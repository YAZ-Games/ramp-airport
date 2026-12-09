// GET ?me=<name> -> {top: [{name,total,stars,pack}] x50, me: {rank,total}|null}. Career total = best score per airport, summed.
// pack: one of those best scores came from a shift played offline (shown with ✈).
const{api}=require('./_db');
// GET ?coop=1 -> {top: [{a,b,total}] x50}: the co-op board, each pair's best shared score per airport, summed.
module.exports=api(async(_,sql,req,res)=>{
  res.setHeader('Cache-Control','public, s-maxage=10');
  if(req.query.coop)return{top:await sql`select pa.name a,pb.name b,sum(c.score)::int total from cobest c join players pa on pa.id=c.a join players pb on pb.id=c.b
    group by c.a,c.b,pa.name,pb.name order by total desc,c.a,c.b limit 50`};
  const me=String(req.query.me||'').slice(0,16);
  const top=await sql`select p.name,sum(b.score)::int total,sum(b.stars)::int stars,bool_or(b.pack) pack from best b join players p on p.id=b.player
    group by p.id order by total desc,p.id limit 50`;
  const[m]=me?await sql`with t as(select player,sum(score) total from best group by player)
    select (select count(*)+1 from t where t.total>mine.total)::int rank,mine.total::int total
    from t mine join players p on p.id=mine.player where lower(p.name)=lower(${me})`:[];
  return{top,me:m||null};
});
