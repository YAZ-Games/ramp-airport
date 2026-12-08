// POST {name} -> {name, token}. The first to take a name keeps it; the token is the only key to it.
const crypto=require('crypto'),{api,hash}=require('./_db');
module.exports=api(async({name},sql)=>{
  name=typeof name==='string'?name.trim():'';
  if(!/^[\p{L}\p{N}_.-]{3,16}$/u.test(name))return{status:400,error:'name'};
  const token=crypto.randomBytes(32).toString('hex');
  const[p]=await sql`insert into players(name,token) values(${name},${hash(token)}) on conflict do nothing returning name`;
  return p?{name:p.name,token}:{status:409,error:'taken'};
});
