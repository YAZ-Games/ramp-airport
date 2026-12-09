// POST {token} -> {prim, inv}. POST {token, buy} buys one pack and returns the same. Prim only comes from replayed shifts (finish).
const{api,player}=require('./_db'),{ITEMS}=require('../parts/sim.js');
module.exports=api(async({token,buy},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  if(buy===undefined)return{prim:p.prim,inv:p.inv};
  const it=ITEMS.find(i=>i[0]===buy);if(!it)return{status:400,error:'item'};
  // one statement, so two buys at once can't spend the same prim
  const[r]=await sql`update players set prim=prim-${it[1]},inv=inv||jsonb_build_object(${buy}::text,coalesce((inv->>${buy}::text)::int,0)+${it[2]}::int)
    where id=${p.id} and prim>=${it[1]} returning prim,inv`;
  return r||{status:402,error:'prim'};
});
