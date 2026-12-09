// Runs the score endpoints against a local Postgres: node tools/test_api.js
// Needs POSTGRES_URL (default postgres://postgres:pw@localhost/ramp) and tools/fixture_run.json from test_replay.py.
process.env.POSTGRES_URL??='postgres://postgres:pw@localhost/ramp';
const assert=require('assert'),fx=require('./fixture_run.json'),{sql}=require('../api/_db');
const call=async(name,body,query={})=>{let code,out;const res={setHeader(){},status(c){code=c;return this},json(o){out=o}};
  await require(`../api/${name}`)({body,query},res);return{code,...out}};
(async()=>{
  await sql`drop table if exists chscores,chruns,challenges,best,runs,players`;
  const a=await call('claim',{name:' Furkan '});assert.equal(a.name,'Furkan');assert.match(a.token,/^[0-9a-f]{64}$/);
  assert.equal((await call('claim',{name:'furkan'})).code,409,'names are unique ignoring case');
  for(const bad of['ab','<script>','x'.repeat(17),42])assert.equal((await call('claim',{name:bad})).code,400,bad);
  const b=await call('claim',{name:'Ayşe_1'});assert.equal(b.code,200,'Turkish letters are fine');
  assert.equal((await call('start',{token:'f'.repeat(64),level:0})).code,401);
  assert.equal((await call('start',{token:a.token,level:50})).code,400);

  // a finish right after the start is faster than the shift itself: refused, and the run is used up
  let s=await call('start',{token:a.token,level:fx.li});assert.equal(s.code,200);
  assert.equal((await call('finish',{token:a.token,run:s.run,log:fx.log})).error,'fast');
  assert.equal((await call('finish',{token:a.token,run:s.run,log:fx.log})).code,404,'a seed is used once');

  // the recorded shift, on its own seed and with enough real time behind it, scores exactly what the browser showed
  s=await call('start',{token:a.token,level:fx.li});
  await sql`update runs set seed=${fx.seed},started_at=now()-interval '2 minutes' where id=${s.run}`;
  assert.equal((await call('finish',{token:b.token,run:s.run,log:fx.log})).code,404,'only the owner can finish a run');
  const f=await call('finish',{token:a.token,run:s.run,log:fx.log});
  assert.deepEqual([f.code,f.done,f.score,f.stars,f.total],[200,true,fx.score,fx.stars,fx.score]);

  // the same taps on a different seed give a different result, and a tap on a missing switch is refused
  s=await call('start',{token:b.token,level:fx.li});await sql`update runs set started_at=now()-interval '2 minutes' where id=${s.run}`;
  // the server plays the run's own seed, not the one the log was recorded on (scores can still coincide, so compare with a local replay)
  const g=await call('finish',{token:b.token,run:s.run,log:fx.log}),[{seed}]=await sql`select seed from runs where id=${s.run}`;
  assert.equal(g.code,200);assert.equal(g.score,require('../parts/sim.js').replay(fx.li,Number(seed),fx.log).score);
  s=await call('start',{token:b.token,level:fx.li});await sql`update runs set started_at=now()-interval '2 minutes' where id=${s.run}`;
  assert.equal((await call('finish',{token:b.token,run:s.run,log:[...fx.log,[1,999]]})).error,'log');
  assert.equal((await call('finish',{token:b.token,run:'x',log:fx.log})).code,400);

  const t=await call('top',{},{me:'FURKAN'});
  assert.deepEqual(t.top[0],{name:'Furkan',total:fx.score,stars:fx.stars});assert.deepEqual(t.me,{rank:1,total:fx.score});
  assert.equal((await call('top',{},{me:'nobody'})).me,null);

  // market: prim comes from finished shifts, a buy needs enough of it, and a shift that used an item earns prim but isn't ranked
  const c=await call('claim',{name:'market'}),run=async log=>{const s=await call('start',{token:c.token,level:fx.li});
    await sql`update runs set seed=${fx.seed},started_at=now()-interval '2 minutes' where id=${s.run}`;return call('finish',{token:c.token,run:s.run,log})};
  const life=[fx.log[0],[0,-2,'life'],...fx.log.slice(1)];
  assert.deepEqual(await call('shop',{token:c.token}),{code:200,prim:0,inv:{}});
  assert.equal((await run(life)).error,'log','an item the player does not have');
  let m=await run(fx.log);assert.deepEqual([m.ranked,m.prim,m.total],[true,fx.score,fx.score],'a shift earns its score as prim');
  assert.equal((await call('shop',{token:c.token,buy:'life'})).code,402,'not enough prim');
  assert.equal((await call('shop',{token:c.token,buy:'toString'})).code,400);
  await sql`update players set prim=1000 where name='market'`;
  m=await call('shop',{token:c.token,buy:'fix'});assert.deepEqual([m.prim,m.inv.fix],[750,3],'a repair pack has three');
  m=await call('shop',{token:c.token,buy:'life'});assert.deepEqual([m.prim,m.inv.fix,m.inv.life],[250,3,1]);
  m=await run(life);
  assert.deepEqual([m.code,m.score,m.ranked,m.prim,m.total,m.inv.life,m.inv.fix],[200,fx.score,false,250+fx.score,fx.score,0,3]);
  assert.equal((await call('start',{token:c.token,level:fx.li})).inv.life,0,'start hands out what is left');
  assert.equal((await call('shop',{token:'f'.repeat(64)})).code,401);

  // Meydan Okuma: play first, name after; every shift is replayed on the challenge's own seed with no items or surprise packs
  const{play}=require('./test_levels.js'),LI=7; // Adana has faults: a surprise pack would move them, so a non-bare replay would differ
  const ago=run=>sql`update chruns set started_at=now()-interval '5 minutes' where id=${run}`;
  let h=await call('challenge',{level:LI});assert.equal(h.code,200);await ago(h.run);
  const mine=play(LI,h.seed,[0,640,480],true);assert.equal(mine.mode,'done');
  assert.equal((await call('challenge',{run:h.run,log:mine.log,token:'f'.repeat(64)})).code,401,'a name is needed to finish');
  let d=await call('challenge',{run:h.run,log:mine.log,token:a.token});
  assert.equal(d.score,mine.score,'the run was still open after the refused finish');assert.match(d.code,/^[a-z2-9]{8}$/);
  assert.deepEqual(d.top,[{name:'Furkan',score:mine.score}]);
  assert.equal((await call('challenge',{run:h.run,log:mine.log,token:a.token})).code,404,'a run is used once');
  const j=await call('challenge',{code:d.code});
  assert.deepEqual([j.seed,j.level,j.name,j.log],[h.seed,LI,'Furkan',mine.log],'a link plays the same shift and brings the ghost');
  const theirs=play(LI,j.seed,[1,330,500],true);await ago(j.run);
  assert.equal((await call('challenge',{run:j.run,log:theirs.log,token:b.token})).top.length,2);
  const again=await call('challenge',{code:d.code});await ago(again.run);
  assert.equal((await call('challenge',{run:again.run,log:[theirs.log[0]],token:b.token})).error,'over');
  const z=await call('challenge',{code:d.code});await ago(z.run);
  assert.equal((await call('challenge',{run:z.run,log:[theirs.log[0],[0,-2,'life'],...theirs.log.slice(1)],token:b.token})).error,'log','no items in a challenge');
  const fresh=await call('challenge',{code:d.code});
  assert.equal((await call('challenge',{run:fresh.run,log:theirs.log,token:b.token})).error,'fast');
  assert.equal((await call('challenge',{code:'nope'})).code,404);assert.equal((await call('challenge',{code:7})).code,404);
  assert.equal((await call('challenge',{level:50})).code,400);
  assert.deepEqual((await call('top',{},{me:'Ayşe_1'})).me.total,g.score,'a challenge never counts for the career');

  for(let i=0;i<10;i++)await call('start',{token:a.token,level:0});
  assert.equal((await call('start',{token:a.token,level:0})).code,429,'start is rate limited');
  console.log('api ok');await sql.end();
})().catch(e=>{console.error(e);process.exit(1)});
