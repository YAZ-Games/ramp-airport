// POST {token} -> {ok}. Deletes the player's name, scores, shifts, flight pack seeds, transfer codes, challenges, rooms and co-op scores. The name is free to take again.
// A new table that keeps a player's data must be added here too. daily, gifts and ach (docs/gunluk.sql) go with the players row: on delete cascade.
const{api,player}=require('./_db');
module.exports=api(async({token},sql)=>{
  const p=await player(sql,token);if(!p)return{status:401,error:'token'};
  await sql.begin(async sql=>{
    // a challenge they opened goes too, with its board and shifts: its ghost is their taps under their name
    const own=sql`select code from challenges where player=${p.id}`;
    await sql`delete from chscores where player=${p.id} or code in (${own})`;await sql`delete from chruns where code in (${own})`;await sql`delete from challenges where player=${p.id}`;
    // rooms they made or joined go with their shifts, and every co-op pair they were in
    const rooms=sql`select code from rooms where host=${p.id} or guest=${p.id}`;
    await sql`delete from rruns where code in (${rooms})`;await sql`delete from rooms where host=${p.id} or guest=${p.id}`;await sql`delete from cobest where a=${p.id} or b=${p.id}`;
    await sql`delete from chruns where who=${'p'+p.id}`; // their shifts on others' challenges, kept for the opening limits
    for(const t of['best','runs','moves'])await sql`delete from ${sql(t)} where player=${p.id}`;
    await sql`delete from players where id=${p.id}`;
  });
  return{ok:true};
});
