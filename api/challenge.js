// Meydan Okuma. Play first, name after: a shift starts without a token and only its finish needs one.
// POST {level, token?} -> {run, seed}: the first shift of a new challenge. Limited per person by the challenges they created (_limits.js,
//   429 with wait in seconds): a lost try and its retry create nothing, so they don't count.
// POST {code, rematch:true, token} -> {run, seed, level}: a rematch, a new challenge back at the challenger, within the window after
//   the player's finish there. A chain of rematches stays between the same two players and has a limit. It is not an opening.
// POST {code} -> {run, seed, level, name, log, top}: a shift of a challenge, with the challenger's taps for the ghost.
// POST {run, log, token} -> {code, score, top, again}: again is {left, secs} when the player may answer with a rematch. replays the shift with no items or surprise packs. The first finish of a
// new run creates the challenge with that log as its ghost. Never touches the career (best, prim, items).
const crypto=require('crypto'),{api,player,who,wait,busy}=require('./_db'),{LV,replay}=require('../parts/sim.js'),{challenge:LIM,rematch:RE}=require('./_limits');
const ABC='abcdefghjkmnpqrstuvwxyz23456789'; // no 0/o, 1/l/i: codes get read out and typed
const newCode=()=>Array.from(crypto.randomBytes(8),b=>ABC[b%ABC.length]).join('');
const top=(sql,code)=>sql`select p.name,s.score from chscores s join players p on p.id=s.player where s.code=${code} order by s.score desc,p.id limit 20`;
// rematches p has left on challenge c: never on their own, and the next in a chain only by the one it answered
const left=async(sql,c,p)=>{
  const[x]=await sql`select c.player,c.rematch,(select player from challenges where code=c.prev) back from challenges c where c.code=${c}`;
  return x&&Number(x.player)!==Number(p.id)&&(x.back==null||Number(x.back)===Number(p.id))?Math.max(0,RE.max-x.rematch):0;
};
module.exports=api(async({level,code,run,log,rematch,token},sql,req,res)=>{
  if(run!==undefined){
    if(typeof run!=='string'||!/^[0-9a-f-]{36}$/.test(run))return{status:400,error:'run'};
    // the name is checked before the run is closed, so a player can still claim one and send again
    const p=await player(sql,token);if(!p)return{status:401,error:'token'};
    const[r]=await sql`update chruns set done_at=now() where id=${run} and done_at is null
      returning code,level,seed,prev,who,extract(epoch from done_at-started_at)::float8 secs`;
    if(!r)return{status:404,error:'run'};
    const out=replay(r.level,Number(r.seed),log,{},true);
    if(!out)return{status:400,error:'log'};
    if(!out.done)return{status:400,error:'over'};
    if(out.secs>r.secs+1)return{status:400,error:'fast'};
    let c=r.code;
    if(!c){c=newCode();await sql`insert into challenges(code,level,seed,player,log,prev,who,rematch)
      values(${c},${r.level},${r.seed},${p.id},${sql.json(log)},${r.prev},${r.who},coalesce((select rematch+1 from challenges where code=${r.prev}),0))`}
    await sql`insert into chscores(code,player,score) values(${c},${p.id},${out.score})
      on conflict(code,player) do update set score=greatest(chscores.score,excluded.score),at=now()`;
    const n=await left(sql,c,p);
    return{code:c,score:out.score,top:await top(sql,c),again:n?{left:n,secs:RE.secs}:null};
  }
  if(code!==undefined&&rematch){
    const p=await player(sql,token);if(!p)return{status:401,error:'token'};
    if(typeof code!=='string'||!await left(sql,code,p))return{status:403,error:'max'};
    // a retry of a rematch they started in time is fine after the window
    const me=who(req,p),[s]=await sql`select c.level from chscores s join challenges c on c.code=s.code where s.code=${code} and s.player=${p.id}
      and (s.at>now()-${RE.secs}::int*interval '1 second' or exists(select 1 from chruns where prev=${code} and who=${me}))`;
    if(!s)return{status:410,error:'late'};
    const seed=crypto.randomInt(2**32),[r]=await sql`insert into chruns(level,seed,prev,who) values(${s.level},${seed},${code},${me}) returning id`;
    return{run:r.id,seed,level:s.level};
  }
  if(code!==undefined){
    const[c]=typeof code==='string'?await sql`select c.level,c.seed,c.log,p.name from challenges c join players p on p.id=c.player where c.code=${code}`:[];
    if(!c)return{status:404,error:'code'};
    const[r]=await sql`insert into chruns(code,level,seed) values(${code},${c.level},${c.seed}) returning id`;
    return{run:r.id,seed:Number(c.seed),level:c.level,name:c.name,log:c.log,top:await top(sql,code)};
  }
  if(!Number.isInteger(level)||!LV[level])return{status:400,error:'level'};
  // counted as the person who started it: a nameless player who names themself after is counted by IP for that one
  const me=who(req,await player(sql,token)),w=await wait(sql,'challenges','created_at',me,[[LIM.perHour,3600],[LIM.perDay,86400]]);
  if(w)return busy(res,w);
  const seed=crypto.randomInt(2**32);
  const[r]=await sql`insert into chruns(level,seed,who) values(${level},${seed},${me}) returning id`;
  return{run:r.id,seed};
});
