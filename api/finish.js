// POST {token, run, log} -> {done, score, stars, total}. The score is replayed here from the taps; the browser never sends one.
const{api,player}=require('./_db'),{replay}=require('../parts/sim.js');
module.exports=api(async({token,run,log},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  if(typeof run!=='string'||!/^[0-9a-f-]{36}$/.test(run))return{status:400,error:'run'};
  // closing the run before replaying makes every seed single-use, even when two finishes race
  const[r]=await sql`update runs set done_at=now() where id=${run} and player=${p.id} and done_at is null
    returning level,seed,extract(epoch from done_at-started_at)::float8 secs`;
  if(!r)return{status:404,error:'run'};
  const out=replay(r.level,Number(r.seed),log);
  if(!out)return{status:400,error:'log'};
  // pauses and slow motion only make a shift longer, so it can't take less real time than simulated time
  if(out.secs>r.secs+1)return{status:400,error:'fast'};
  await sql`update runs set score=${out.done?out.score:0} where id=${run}`;
  if(out.done)await sql`insert into best(player,level,score,stars) values(${p.id},${r.level},${out.score},${out.stars})
    on conflict(player,level) do update set score=greatest(best.score,excluded.score),stars=greatest(best.stars,excluded.stars)`;
  const[{total}]=await sql`select coalesce(sum(score),0)::int total from best where player=${p.id}`;
  return{done:out.done,score:out.score,stars:out.stars,total};
});
