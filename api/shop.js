// POST {token} -> {prim, inv, ord, ach: {shift, lv, full, day, login}, won: [[id, star]]}. Hands out the stars earned since the last call: won, paid in prim, each once.
// POST {token, buy} buys one pack of an item and returns the same; 402 when the prim is short. POST {token, buy:'heart', ord} buys a heart: hearts live on
//   the device, so the server only takes the prim. ord is the device's order number; the same order asked again costs nothing more.
// Prim only comes from replayed shifts (finish) and from here. The counts come from what the server already keeps; the browser sends none.
const{api,player}=require('./_db'),{HEART,REW,ACH}=require('../parts/shop.js'),{ITEMS:PRICE}=require('../parts/sim.js');
module.exports=api(async({token,buy,ord},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  const[ach]=await sql`select
    (select count(*) from runs where player=${p.id} and score>0)::int shift,
    (select count(*) from best where player=${p.id} and stars>0)::int lv,
    (select count(*) from best where player=${p.id} and stars=3)::int "full",
    (select coalesce(max(n),0) from(select count(*) n from(select day-(row_number() over(order by day))::int g from daily where player=${p.id} and score is not null) d group by g) r)::int "day",
    (select coalesce(max(n),0) from gifts where player=${p.id})::int login`;
  const due=ACH.flatMap(([id,at])=>at.flatMap((x,k)=>ach[id]>=x?[{player:p.id,ach:id,star:k+1}]:[]));
  // the first insert of a star pays it, in the same transaction, so two calls at once can't pay it twice
  const won=due.length?await sql.begin(async sql=>{
    const w=await sql`insert into ach ${sql(due)} on conflict do nothing returning ach,star`,sum=w.reduce((a,r)=>a+REW[r.star-1],0);
    if(sum)await sql`update players set prim=prim+${sum} where id=${p.id}`;
    return w.map(r=>[r.ach,r.star]);
  }):[];
  if(buy!==undefined){
    const it=buy==='heart'?null:PRICE.find(i=>i[0]===buy);
    if(it===undefined||!it&&!(typeof ord==='string'&&/^[\w-]{8,40}$/.test(ord)))return{status:400,error:'item'};
    // one statement each, so two buys at once can't spend the same prim
    const[r]=it?await sql`update players set prim=prim-${it[1]},inv=inv||jsonb_build_object(${buy}::text,coalesce((inv->>${buy}::text)::int,0)+${it[2]}::int)
        where id=${p.id} and prim>=${it[1]} returning ord`
      :await sql`update players set prim=prim-${HEART},ord=${ord} where id=${p.id} and prim>=${HEART} and ord is distinct from ${ord} returning ord`;
    // no row: the prim is short, or this heart's order was already paid
    if(!r&&(it||!(await sql`select 1 from players where id=${p.id} and ord=${ord}`).length))return{status:402,error:'prim'};
  }
  const[w]=await sql`select prim,inv,ord from players where id=${p.id}`;
  return{...w,ach,won};
});
