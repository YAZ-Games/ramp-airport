// Runs the score endpoints against a local Postgres: node tools/test_api.js
// Needs POSTGRES_URL (default postgres://postgres:pw@localhost/ramp) and tools/fixture_run.json from test_replay.py.
process.env.POSTGRES_URL??='postgres://postgres:pw@localhost/ramp';
const assert=require('assert'),fx=require('./fixture_run.json'),{sql}=require('../api/_db');
const call=async(name,body,query={})=>{let code,out;const res={setHeader(){},status(c){code=c;return this},json(o){out=o}};
  await require(`../api/${name}`)({body,query},res);return{code,...out}};
(async()=>{
  await sql`drop table if exists best,runs,players`;
  const a=await call('claim',{name:' Furkan '});assert.equal(a.name,'Furkan');assert.match(a.token,/^[0-9a-f]{64}$/);
  assert.equal((await call('claim',{name:'furkan'})).code,409,'names are unique ignoring case');
  for(const bad of['ab','<script>','x'.repeat(17),42])assert.equal((await call('claim',{name:bad})).code,400,bad);
  const b=await call('claim',{name:'Ayşe_1'});assert.equal(b.code,200,'Turkish letters are fine');
  assert.equal((await call('start',{token:'f'.repeat(64),level:0})).code,401);
  assert.equal((await call('start',{token:a.token,level:20})).code,400);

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

  for(let i=0;i<10;i++)await call('start',{token:a.token,level:0});
  assert.equal((await call('start',{token:a.token,level:0})).code,429,'start is rate limited');
  console.log('api ok');await sql.end();
})().catch(e=>{console.error(e);process.exit(1)});
