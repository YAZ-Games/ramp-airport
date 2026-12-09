// POST {token, level} -> {run, seed, prim, inv}. Each shift is played on a seed the server picked and can use once.
const crypto=require('crypto'),{api,player}=require('./_db'),{LV}=require('../parts/sim.js');
module.exports=api(async({token,level},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  if(!Number.isInteger(level)||!LV[level])return{status:400,error:'level'};
  const[{n}]=await sql`select count(*)::int n from runs where player=${p.id} and not pack and started_at>now()-interval '1 minute'`;
  if(n>=10)return{status:429,error:'busy'};
  const seed=crypto.randomInt(2**32);
  const[r]=await sql`insert into runs(player,level,seed) values(${p.id},${level},${seed}) returning id`;
  return{run:r.id,seed,prim:p.prim,inv:p.inv};
});
