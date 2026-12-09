// Odalar (Faz 5): Gerçek Zamanlı Yarış and Co-op Bulut. The two pages talk over Supabase Realtime; this server only hands out
// the seeds and replays the shifts, with no items or surprise packs (replay's 'race' and 'coop'). A name is optional.
// POST {mode, level, token} -> {code, run, seed, level}: a new room. A race is one shift at the airport the host picks; co-op starts at Sinop.
// POST {code, token} -> {mode, level, seed, host, run}: the second player joins, once. In a race they get a run of their own on the same seed.
// POST {run, log} -> race: {race}, both results so far. Co-op (the host's run): {score, done}; a done shift opens the next airport and,
//   when both players have names, counts for the pair's best there (cobest).
// POST {run} -> {race}. POST {run, next:true} -> {run, seed, level}: co-op's next shift, only after a done one.
const crypto=require('crypto'),{api,player}=require('./_db'),{LV,replay}=require('../parts/sim.js');
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',ID=/^[0-9a-f-]{36}$/; // no I/1, L, O/0: a private room's code gets read out and typed
const newCode=()=>Array.from({length:6},()=>ABC[crypto.randomInt(ABC.length)]).join('');
// who won a race: a player who lost every life loses, otherwise the higher score (the first to finish has +100). null: not decided yet
const verdict=([a,b])=>{
  if(!a||!b)return null;
  const la=a.done===false,lb=b.done===false;
  if(la!==lb)return la?1:0;
  return la||a.done&&b.done?(a.score===b.score?-1:a.score>b.score?0:1):null;
};
const race=async(sql,code)=>{
  const rows=await sql`select r.side,r.score,r.done,r.done_at,p.name from rruns r join rooms m on m.code=r.code
    left join players p on p.id=(case when r.side=0 then m.host else m.guest end) where r.code=${code} order by r.side`;
  const first=rows.filter(r=>r.done).sort((a,b)=>a.done_at-b.done_at)[0];
  const out=rows.map(r=>({name:r.name,score:(r.score|0)+(r===first?100:0),done:r.done,first:r===first}));
  return{rows:out,win:verdict(out)};
};
module.exports=api(async({mode,level,code,run,log,next,token},sql)=>{
  if(mode!==undefined){
    const li=mode==='coop'?0:level;
    if(mode!=='race'&&mode!=='coop')return{status:400,error:'mode'};
    if(!Number.isInteger(li)||!LV[li])return{status:400,error:'level'};
    const p=await player(sql,token),c=newCode(),seed=crypto.randomInt(2**32);
    await sql`insert into rooms(code,mode,level,host) values(${c},${mode},${li},${p?p.id:null})`;
    const[r]=await sql`insert into rruns(code,side,level,seed) values(${c},0,${li},${seed}) returning id`;
    return{code:c,run:r.id,seed,level:li};
  }
  if(code!==undefined){
    const c=typeof code==='string'?code.toUpperCase().replace(/[^A-Z0-9]/g,''):'',p=await player(sql,token);
    // the update is what lets only one player in, even when two join at once
    const[m]=c.length===6?await sql`update rooms set joined=true,guest=${p?p.id:null} where code=${c} and not joined returning mode,level,host`:[];
    if(!m)return{status:404,error:'room'};
    const[h]=await sql`select r.seed,p.name from rruns r left join players p on p.id=${m.host} where r.code=${c} and r.side=0`;
    const out={mode:m.mode,level:m.level,seed:Number(h.seed),host:h.name};
    if(m.mode==='race')out.run=(await sql`insert into rruns(code,side,level,seed) values(${c},1,${m.level},${h.seed}) returning id`)[0].id;
    return out;
  }
  if(typeof run!=='string'||!ID.test(run))return{status:400,error:'run'};
  if(next){
    const[o]=await sql`select r.code,r.done,m.level,m.mode,(select count(*)::int from rruns x where x.code=r.code and x.started_at>r.started_at) later
      from rruns r join rooms m on m.code=r.code where r.id=${run} and r.side=0`;
    if(!o||o.mode!=='coop'||!o.done||o.later)return{status:404,error:'run'};
    if(!LV[o.level])return{status:400,error:'end'};
    const seed=crypto.randomInt(2**32),[r]=await sql`insert into rruns(code,side,level,seed) values(${o.code},0,${o.level},${seed}) returning id`;
    return{run:r.id,seed,level:o.level};
  }
  if(log===undefined){
    const[r]=await sql`select code from rruns where id=${run}`;
    return r?{race:await race(sql,r.code)}:{status:404,error:'run'};
  }
  // closing the run before replaying makes every seed single-use, even when two sends race
  const[r]=await sql`update rruns set done_at=now() where id=${run} and done_at is null
    returning code,level,seed,extract(epoch from done_at-started_at)::float8 secs`;
  if(!r)return{status:404,error:'run'};
  const[m]=await sql`select mode,host,guest from rooms where code=${r.code}`;
  const out=replay(r.level,Number(r.seed),log,{},m.mode);
  if(!out)return{status:400,error:'log'};
  if(out.secs>r.secs+1)return{status:400,error:'fast'};
  await sql`update rruns set score=${out.score},done=${out.done} where id=${run}`;
  if(m.mode==='race')return{race:await race(sql,r.code)};
  if(out.done){
    await sql`update rooms set level=${r.level+1} where code=${r.code} and level=${r.level}`;
    // a pair is kept once, whoever hosted: the smaller player id first
    const[a,b]=[m.host,m.guest].map(Number).sort((x,y)=>x-y);
    if(a&&b&&a!==b)await sql`insert into cobest(a,b,level,score) values(${a},${b},${r.level},${out.score})
      on conflict(a,b,level) do update set score=greatest(cobest.score,excluded.score)`;
  }
  return{score:out.score,done:out.done};
});
