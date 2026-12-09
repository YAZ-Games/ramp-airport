// POST {token, run, log} -> {done, score, stars, total, ranked, prim, inv}. The score is replayed here from the taps; the browser never sends one.
// run is a seed from start, or from the flight pack (pack.js) for a shift played offline and sent later.
const{api,player}=require('./_db'),{replay}=require('../parts/sim.js');
module.exports=api(async({token,run,log},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  if(typeof run!=='string'||!/^[0-9a-f-]{36}$/.test(run))return{status:400,error:'run'};
  // one transaction: a send cut off halfway leaves the seed unused, so the phone can send it again; a finished one is never counted twice
  return sql.begin(async sql=>{
    // closing the run before replaying makes every seed single-use, even when two finishes race
    const[r]=await sql`update runs set done_at=now() where id=${run} and player=${p.id} and done_at is null and (not pack or started_at>now()-interval '7 days')
      returning level,seed,pack,extract(epoch from done_at-started_at)::float8 secs`;
    if(!r)return{status:404,error:'run'};
    // the row lock keeps the items honest: a buy or another finish waits, and an item spent elsewhere can't be used again
    const[{inv}]=await sql`select inv from players where id=${p.id} for update`;
    const out=replay(r.level,Number(r.seed),log,inv);
    if(!out)return{status:400,error:'log'};
    // pauses and slow motion only make a shift longer, so it can't take less real time than simulated time.
    // For a pack seed the clock starts when the seed was handed out: the phone's own clock is never asked.
    if(out.secs>r.secs+1)return{status:400,error:'fast'};
    const ranked=!out.used; // a shift that used an item earns prim but stays off the leaderboard
    await sql`update runs set score=${out.done?out.score:0} where id=${run}`;
    if(out.done&&ranked)await sql`insert into best(player,level,score,stars,pack) values(${p.id},${r.level},${out.score},${out.stars},${r.pack})
      on conflict(player,level) do update set score=greatest(best.score,excluded.score),stars=greatest(best.stars,excluded.stars),
      pack=case when excluded.score>best.score then excluded.pack else best.pack end`;
    // replayed on the items held now, so what the shift won (surprise packs) is added to them rather than written over them
    const[w]=await sql`update players set prim=prim+${out.done?out.score:0},inv=${sql.json(out.have)} where id=${p.id} returning prim,inv`;
    const[{total}]=await sql`select coalesce(sum(score),0)::int total from best where player=${p.id}`;
    return{done:out.done,score:out.score,stars:out.stars,total,ranked,prim:w.prim,inv:w.inv};
  });
});
