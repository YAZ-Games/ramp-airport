// Moving a name to another device. POST {token} -> {code, min}: a short single-use code, good for 10 minutes.
// POST {code} -> {name, token}: the new device gets a fresh key and the old key stops working. The key itself never shows on screen.
const crypto=require('crypto'),{api,player,hash}=require('./_db');
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',LEN=8,MIN=10; // no I/1, L, O/0: codes get read off one screen and typed on another
module.exports=api(async({token,code},sql)=>{
  if(code!==undefined){
    const c=typeof code==='string'?code.toUpperCase().replace(/[^A-Z0-9]/g,''):'';
    if(c.length!==LEN)return{status:400,error:'code'};
    // the delete is what makes a code single-use, even when two devices send it at once
    const[m]=await sql`delete from moves where code=${c} and exp>now() returning player`;
    if(!m)return{status:404,error:'code'};
    const t=crypto.randomBytes(32).toString('hex');
    const[p]=await sql`update players set token=${hash(t)} where id=${m.player} returning name`;
    return{name:p.name,token:t};
  }
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  const c=Array.from({length:LEN},()=>ABC[crypto.randomInt(ABC.length)]).join('');
  await sql`delete from moves where player=${p.id}`; // one live code per name
  await sql`insert into moves(code,player,exp) values(${c},${p.id},now()+${MIN+' minutes'}::interval)`;
  return{code:c,min:MIN};
});
