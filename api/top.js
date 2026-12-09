// GET ?me=<name> -> {top: [{name,total,stars,pack}] x50, me: {rank,total}|null}. Career total = best score per airport, summed.
// pack: one of those best scores came from a shift played offline (shown with ✈).
const{api}=require('./_db');
module.exports=api(async(_,sql,req,res)=>{
  const me=String(req.query.me||'').slice(0,16);
  const top=await sql`select p.name,sum(b.score)::int total,sum(b.stars)::int stars,bool_or(b.pack) pack from best b join players p on p.id=b.player
    group by p.id order by total desc,p.id limit 50`;
  const[m]=me?await sql`with t as(select player,sum(score) total from best group by player)
    select (select count(*)+1 from t where t.total>mine.total)::int rank,mine.total::int total
    from t mine join players p on p.id=mine.player where lower(p.name)=lower(${me})`:[];
  res.setHeader('Cache-Control','public, s-maxage=10');
  return{top,me:m||null};
});
