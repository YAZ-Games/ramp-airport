// Meydan Okuma. Play first, name after: a shift starts without a token and only its finish needs one.
// POST {level} -> {run, seed}: the first shift of a new challenge.
// POST {code} -> {run, seed, level, name, log, top}: a shift of a challenge, with the challenger's taps for the ghost.
// POST {run, log, token} -> {code, score, top}: replays the shift with no items or surprise packs. The first finish of a
// new run creates the challenge with that log as its ghost. Never touches the career (best, prim, items).
const crypto=require('crypto'),{api,player}=require('./_db'),{LV,replay}=require('../parts/sim.js');
const ABC='abcdefghjkmnpqrstuvwxyz23456789'; // no 0/o, 1/l/i: codes get read out and typed
const newCode=()=>Array.from(crypto.randomBytes(8),b=>ABC[b%ABC.length]).join('');
const top=(sql,code)=>sql`select p.name,s.score from chscores s join players p on p.id=s.player where s.code=${code} order by s.score desc,p.id limit 20`;
module.exports=api(async({level,code,run,log,token},sql)=>{
  if(run!==undefined){
    if(typeof run!=='string'||!/^[0-9a-f-]{36}$/.test(run))return{status:400,error:'run'};
    // the name is checked before the run is closed, so a player can still claim one and send again
    const p=await player(sql,token);if(!p)return{status:401,error:'token'};
    const[r]=await sql`update chruns set done_at=now() where id=${run} and done_at is null
      returning code,level,seed,extract(epoch from done_at-started_at)::float8 secs`;
    if(!r)return{status:404,error:'run'};
    const out=replay(r.level,Number(r.seed),log,{},true);
    if(!out)return{status:400,error:'log'};
    if(!out.done)return{status:400,error:'over'};
    if(out.secs>r.secs+1)return{status:400,error:'fast'};
    let c=r.code;
    if(!c){c=newCode();await sql`insert into challenges(code,level,seed,player,log) values(${c},${r.level},${r.seed},${p.id},${sql.json(log)})`}
    await sql`insert into chscores(code,player,score) values(${c},${p.id},${out.score})
      on conflict(code,player) do update set score=greatest(chscores.score,excluded.score)`;
    return{code:c,score:out.score,top:await top(sql,c)};
  }
  if(code!==undefined){
    const[c]=typeof code==='string'?await sql`select c.level,c.seed,c.log,p.name from challenges c join players p on p.id=c.player where c.code=${code}`:[];
    if(!c)return{status:404,error:'code'};
    const[r]=await sql`insert into chruns(code,level,seed) values(${code},${c.level},${c.seed}) returning id`;
    return{run:r.id,seed:Number(c.seed),level:c.level,name:c.name,log:c.log,top:await top(sql,code)};
  }
  if(!Number.isInteger(level)||!LV[level])return{status:400,error:'level'};
  const seed=crypto.randomInt(2**32);
  const[r]=await sql`insert into chruns(level,seed) values(${level},${seed}) returning id`;
  return{run:r.id,seed};
});
