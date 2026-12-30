// Günün vardiyası: every player gets the same airport and seed for the day, and one try. The day turns at 00:00 UTC, 03:00 in Turkey, on the database's clock.
// POST {token?} -> {now, day, level, top: [{name,rank,score,secs}] x20, mine, tried, streak, best, gift, inv}. now sets the page's clock (hearts, countdowns).
// POST {token, go:true} -> {day, level, seed}: starts the one try, 409 when it is used up.
// POST {token, day, log} -> the first reply again, after replaying the shift with no items. It may come late, from a phone that was offline when
//   the shift ended. Sending it twice changes nothing. A shift that ran out of lives counts with the points it had.
// POST {token, gift:true} -> the first reply again, after handing out the day's login gift (parts/gift.js), once a day; the game sends it whenever it opens.
//   gift: {n, taken}, n is how many days in a row the player came back, today included. inv: the items the player has.
// Equal scores: the shorter time from start to finish by the server's clock is ahead (pauses count), then whoever started first.
// The tables come from docs/gunluk.sql, run by hand before the release: the previews share the live database, so _db.js doesn't create them.
// shortcut: a second name can look at the day's shift first; needs real accounts to stop.
const crypto=require('crypto'),{api,player}=require('./_db'),{replay}=require('../parts/sim.js'),{giftOf}=require('../parts/gift.js');
const FROM=4,COUNT=16,STEP=7; // Mardin to Tokyo, each once in 16 days
const RETRY=20; // seconds in which a start whose answer got lost can be asked again
const today=async sql=>{
  const get=()=>sql`select n.now,d.day::text,d.level,d.seed from (select now() now) n left join days d on d.day=(n.now at time zone 'utc')::date`;
  let[d]=await get();
  if(!d.day){
    await sql`insert into days(day,level,seed) values((${d.now}::timestamptz at time zone 'utc')::date,${FROM+Math.floor(d.now/864e5)*STEP%COUNT},${crypto.randomInt(2**32)}) on conflict do nothing`;
    [d]=await get();
  }
  return d;
};
module.exports=api(async({token,go,day,log,gift},sql)=>{
  const p=await player(sql,token);if(!p&&(token||go||log||gift))return{status:401,error:'token'};
  if(log!==undefined)await sql.begin(async sql=>{
    // closing the try before replaying makes it count once, even when two sends race
    const[r]=await sql`update daily t set done_at=now() from days d where d.day=t.day and t.day::text=${String(day)} and t.player=${p.id} and t.done_at is null
      returning d.level,d.seed,extract(epoch from t.done_at-t.started_at)::float8 secs`;
    const out=r&&replay(r.level,Number(r.seed),log,{},true);
    // pauses and slow motion only make a shift longer, so it can't take less real time than simulated time
    if(out&&out.secs<=r.secs+1)await sql`update daily set score=${out.score} where day::text=${String(day)} and player=${p.id}`;
  });
  const d=await today(sql);
  if(go){
    const[n]=await sql`insert into daily(day,player) values(${d.day},${p.id}) on conflict do nothing returning day`;
    const[again]=n?[n]:await sql`select day from daily where day=${d.day} and player=${p.id} and done_at is null and started_at>now()-${RETRY}::int*interval '1 second'`;
    return again?{day:d.day,level:d.level,seed:Number(d.seed)}:{status:409,error:'played'};
  }
  const id=p?p.id:0;
  const rows=await sql`with r as(select player,score,extract(epoch from done_at-started_at)::float8 secs,
      (row_number() over(order by score desc,done_at-started_at,started_at))::int rank from daily where day=${d.day} and score is not null)
    select n.name,r.rank,r.score,r.secs,r.player=${id} me from r join players n on n.id=r.player where r.rank<=20 or r.player=${id} order by r.rank`;
  const[{tried}]=await sql`select exists(select 1 from daily where day=${d.day} and player=${id}) tried`;
  // days in a row: a run of days shares day minus row number. Today still counts as open, so a run that ended yesterday is alive.
  const[s]=await sql`with g as(select day,day-(row_number() over(order by day))::int g from daily where player=${id} and score is not null),
      r as(select count(*)::int n,max(day) last from g group by g)
    select coalesce(max(n) filter(where last>=${d.day}::date-1),0) streak,coalesce(max(n),0) best from r`;
  // the gift's own streak: yesterday's gift plus one. The first insert of the day hands it out, so two at once can't take it twice.
  const[{next}]=await sql`select coalesce((select n from gifts where day=${d.day}::date-1 and player=${id}),0)+1 next`;
  if(gift)await sql.begin(async sql=>{
    const[g]=await sql`insert into gifts(day,player,n) values(${d.day},${id},${next}) on conflict do nothing returning n`;
    if(g)for(const[id,k]of giftOf(g.n))await sql`update players set inv=inv||jsonb_build_object(${id}::text,coalesce((inv->>${id}::text)::int,0)+${k}::int) where id=${p.id}`;
  });
  const[g]=await sql`select n from gifts where day=${d.day} and player=${id}`,[w]=await sql`select inv from players where id=${id}`;
  return{now:+d.now,day:d.day,level:d.level,top:rows.filter(r=>r.rank<=20).map(({me,...r})=>r),mine:rows.find(r=>r.me)||null,tried,streak:s.streak,best:s.best,gift:p?{n:g?g.n:next,taken:!!g}:null,inv:w?w.inv:{}};
});
