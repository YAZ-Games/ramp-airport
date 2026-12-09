// POST {token, burn} -> {pack: [{run, level, seed, exp}]}. The flight pack: single-use seeds handed out ahead, so a shift played
// offline can still be ranked later through finish. Each is a run row with pack=true; finish checks it is this player's, unused and under 7 days old.
// burn: seeds the phone started a shift on and dropped. Closing them makes room for new ones.
const crypto=require('crypto'),{api,player}=require('./_db'),{LV}=require('../parts/sim.js');
const PER=3,ID=/^[0-9a-f-]{36}$/;
module.exports=api(async({token,burn},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  return sql.begin(async sql=>{
    await sql`select id from players where id=${p.id} for update`; // two requests at once can't both fill the stock
    const ids=Array.isArray(burn)?burn.filter(b=>typeof b==='string'&&ID.test(b)).slice(0,500):[];
    if(ids.length)await sql`update runs set done_at=now() where player=${p.id} and pack and done_at is null and id in ${sql(ids)}`;
    // open airports come from the player's own finished shifts on the server, never from what the phone says
    const fin=(await sql`select distinct level from runs where player=${p.id} and score>0`).map(r=>r.level);
    const open=new Set([0,...fin,...fin.map(l=>l+1)]);open.add(Math.max(...open)+1); // and the one after, in case it opens offline
    // the stock is refilled at most once a minute
    const[{n}]=await sql`select count(*)::int n from runs where player=${p.id} and pack and started_at>now()-interval '1 minute'`;
    if(!n){
      const have=await sql`select level,count(*)::int n from runs where player=${p.id} and pack and done_at is null and started_at>now()-interval '7 days' group by level`;
      const rows=[...open].filter(l=>LV[l]).flatMap(l=>Array.from({length:Math.max(0,PER-((have.find(h=>h.level===l)||{}).n|0))},()=>({player:p.id,level:l,seed:crypto.randomInt(2**32),pack:true})));
      if(rows.length)await sql`insert into runs ${sql(rows)}`;
    }
    const pack=await sql`select id run,level,seed,started_at+interval '7 days' exp from runs
      where player=${p.id} and pack and done_at is null and started_at>now()-interval '7 days' order by level,started_at`;
    return{pack:pack.map(s=>({...s,seed:Number(s.seed)}))};
  });
});
