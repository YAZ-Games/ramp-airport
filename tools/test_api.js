// Runs the score endpoints against a local Postgres: node tools/test_api.js
// Needs POSTGRES_URL (default postgres://postgres:pw@localhost/ramp) and tools/fixture_run.json from test_replay.py.
process.env.POSTGRES_URL??='postgres://postgres:pw@localhost/ramp';process.env.RATE_LIMIT_SALT??='test';
const assert=require('assert'),fx=require('./fixture_run.json'),{sql}=require('../api/_db');
let hdr; // the last reply's headers
const call=async(name,body,query={},headers={},method='POST')=>{let code,out;hdr={};const res={setHeader(k,v){hdr[k.toLowerCase()]=v},status(c){code=c;return this},json(o){out=o},end(){}};
  await require(`../api/${name}`)({body,query,headers,method},res);return{code,...out}};
(async()=>{
  await sql`drop table if exists ach,gifts,daily,days,cobest,rruns,rooms,chscores,chruns,challenges,best,runs,moves,players`;
  const a=await call('claim',{name:' Furkan '});assert.equal(a.name,'Furkan');assert.match(a.token,/^[0-9a-f]{64}$/);
  // docs/gunluk.sql runs before the release: until then the daily shift and the Market only answer an error
  assert.equal((await call('daily',{})).code,500);
  await sql.unsafe(require('fs').readFileSync(require('path').join(__dirname,'../docs/gunluk.sql'),'utf8'));
  assert.equal((await call('claim',{name:'furkan'})).code,409,'names are unique ignoring case');
  for(const bad of['ab','<script>','x'.repeat(17),42])assert.equal((await call('claim',{name:bad})).code,400,bad);
  for(const bad of['Orospu1','F.U.C.K','y4rr4k','SİKTİR','ass','sik_ben','nazi','Nazi_88','a55','4ss','Ahmet_4ss','0rospu_1'])assert.equal((await call('claim',{name:bad})).error,'rude',bad);
  for(const ok of['Işık','sikke','Gökhan','assist','Amasya','Nazım','Nazire','Nazif','Ahmet_45','Mert.55','Can_1907'])assert.equal((await call('claim',{name:ok})).code,200,ok);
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
  let m;const life=[fx.log[0],[0,-2,'life'],...fx.log.slice(1)];
  m=await call('shop',{token:c.token});assert.deepEqual([m.code,m.prim,m.inv],[200,0,{}]);
  assert.equal((await run(life)).error,'log','an item the player does not have');
  m=await run(fx.log);assert.deepEqual([m.ranked,m.prim,m.total],[true,fx.score,fx.score],'a shift earns its score as prim');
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
  // her one career shift ran the fixture's taps on another seed, so it may not have finished
  assert.equal(((await call('top',{},{me:'Ayşe_1'})).me||{total:0}).total,g.done?g.score:0,'a challenge never counts for the career');
  assert.equal((await call('challenge',{run:(await call('challenge',{code:d.code})).run,log:play(LI,h.seed,[0,640,480],'race',[60]).log,token:a.token})).error,'log','a rival fault only in a race');

  {
  // Gerçek Zamanlı Yarış: the guest plays the host's seed; a player who loses every life loses, else the higher score with +100 for the first to finish
  const ago=code=>sql`update rruns set started_at=now()-interval '5 minutes' where code=${code}`,lost=lay=>[[0,-1,...lay]]; // no taps: bags pile up on one cart
  const room=async(host,guest)=>{const h=await call('room',{mode:'race',level:LI,token:host&&host.token});const j=await call('room',{code:h.code.toLowerCase(),token:guest&&guest.token});await ago(h.code);return[h,j]};
  let[h,j]=await room(a,b);
  assert.match(h.code,/^[A-HJKMNP-Z2-9]{6}$/);assert.deepEqual([j.mode,j.level,j.seed,j.host],['race',LI,h.seed,'Furkan']);assert.notEqual(j.run,h.run);
  assert.equal((await call('room',{code:h.code})).code,404,'two players to a room');
  const fast=play(LI,h.seed,[0,640,480],'race',[200,1500]);assert.equal(fast.log.filter(e=>e[1]===-3).length,2);
  let r=await call('room',{run:h.run,log:fast.log});assert.equal(r.race.win,null,'the guest is still playing');
  assert.deepEqual(r.race.rows,[{name:'Furkan',score:fast.score+100,done:true,first:true},{name:'Ayşe_1',score:0,done:null,first:false}]);
  r=await call('room',{run:j.run,log:play(LI,h.seed,[1,330,500],'race').log});
  assert.deepEqual([r.race.rows[1].name,r.race.rows[1].first],['Ayşe_1',false]);assert.equal(r.race.win,r.race.rows[0].score>=r.race.rows[1].score?(r.race.rows[0].score===r.race.rows[1].score?-1:0):1);
  assert.equal((await call('room',{run:j.run,log:fast.log})).code,404,'a run is used once');
  assert.deepEqual({...(await call('room',{run:j.run})).race,rv:0},{...r.race,rv:0}); // rv is a clock, it may tick in between
  [h,j]=await room(null,null);
  r=await call('room',{run:j.run,log:lost([1,330,500])});assert.deepEqual([r.race.rows[1].done,r.race.win],[false,0],'the one who lost every life loses, even before the other finishes');
  r=await call('room',{run:h.run,log:lost([0,640,480])});assert.equal(r.race.rows[0].name,null);assert.ok([0,1,-1].includes(r.race.win),'both lost: the higher score');
  [h,j]=await room(a,null);
  assert.equal((await call('room',{run:h.run,log:[...fast.log,[1,999]]})).error,'log');
  assert.equal((await call('room',{mode:'race',level:50})).code,400);assert.equal((await call('room',{mode:'solo',level:0})).code,400);
  assert.equal((await call('room',{code:'nope'})).code,404);assert.equal((await call('room',{run:'x'})).code,400);

  // Co-op Bulut: one shared shift, moves take turns (the host first); the server opens the next airport after a done shift
  const co=await call('room',{mode:'coop',level:30,token:b.token});assert.equal(co.level,0,'co-op always starts at Sinop');
  const cj=await call('room',{code:co.code,token:a.token});assert.deepEqual([cj.mode,cj.run,cj.host,cj.seed],['coop',undefined,'Ayşe_1',co.seed]);
  await ago(co.code);
  const mv=play(0,co.seed,[0,640,480],'coop');assert.equal(mv.mode,'done');
  assert.equal((await call('room',{run:co.run,next:true})).code,404,'no next shift before this one is done');
  const swapped=mv.log.map(e=>e.length===3&&e[1]>=0?[e[0],e[1],1-e[2]]:e);
  const c2=await call('room',{mode:'coop',token:b.token});await call('room',{code:c2.code});await ago(c2.code);
  assert.equal((await call('room',{run:c2.run,log:swapped})).error,'log','moves out of turn');
  assert.deepEqual(await call('room',{run:co.run,log:mv.log}),{code:200,score:mv.score,done:true});
  const nx=await call('room',{run:co.run,next:true});assert.equal(nx.level,1);assert.notEqual(nx.run,co.run);
  assert.equal((await call('room',{run:co.run,next:true})).code,404,'one next shift per done one');
  let t=await call('top',{},{coop:'1'});
  assert.deepEqual(t.top,[{a:'Furkan',b:'Ayşe_1',total:mv.score}],'one row per pair, whoever hosted');
  assert.deepEqual((await call('top',{},{me:'Furkan'})).me.total,fx.score,'rooms never count for the career');
  }

  {
  // limits (_limits.js): a person is a player when they send a token, otherwise an IP; a refusal is 429 with the wait in seconds and Retry-After
  const L=require('../api/_limits'),{ipKey}=require('../api/_db'),ip=n=>({'x-forwarded-for':`10.0.0.${n}, 10.9.9.9`}),near=(w,s)=>w>s-5&&w<=s;
  const open=(n,tok)=>call('room',{mode:'race',level:0,token:tok},{},ip(n)),shut=(n,code,tok)=>call('room',{code,close:true,token:tok},{},ip(n));
  // rooms: two waiting at once; a closed room or one nobody joined for openMins stops counting
  const x=await open(1);await open(1);let z=await open(1);
  assert.deepEqual([z.code,z.error],[429,'busy'],'two rooms waiting at once');assert.ok(near(z.wait,L.room.openMins*60),z.wait);assert.equal(hdr['retry-after'],String(z.wait));
  assert.ok((await open(2)).run,'another IP is another person');
  await shut(2,x.code);assert.equal((await open(1)).code,429,'only who opened a room can close it');
  await shut(1,x.code);assert.equal((await call('room',{code:x.code})).code,404,'a closed room takes nobody');
  z=await open(1);assert.ok(z.run,'closing one made room');await shut(1,z.code);
  // rooms: three a minute, closed or not
  z=await open(1);assert.deepEqual([z.code,z.error],[429,'busy'],'three a minute');assert.ok(near(z.wait,60),z.wait);
  await sql`update rooms set created_at=now()-interval '2 minutes' where who=${ipKey('10.0.0.1')}`;
  assert.ok((await open(1)).run,'the minute has passed');assert.equal((await open(1)).code,429,'and two are waiting again');
  await sql`update rooms set created_at=now()-interval '11 minutes' where who=${ipKey('10.0.0.1')}`;
  assert.ok((await open(1)).run,'a room nobody joined stops counting after openMins');
  // rooms: twenty an hour, counted by the player wherever they connect from
  const pl=await call('claim',{name:'limits'}),[{id}]=await sql`select id from players where name='limits'`;
  await sql`insert into rooms(code,mode,level,who,joined,created_at) select 'LM'||g,'race',0,${'p'+id},true,now()-interval '30 minutes' from generate_series(1,${L.room.perHour}) g`;
  z=await open(3,pl.token);assert.deepEqual([z.code,z.error],[429,'busy'],'twenty an hour');assert.ok(near(z.wait,1800),z.wait);
  assert.equal((await open(4,pl.token)).code,429,'a player is the same person on another IP');
  assert.ok((await open(4)).run,'without the token it is the IP');
  // challenges: ten created an hour, thirty a day. Starting one creates nothing, so a lost try and its retries don't count, nor does playing an existing one.
  const ch=(n,tok)=>call('challenge',{level:0,token:tok},{},ip(n)),w5=ipKey('10.0.0.5');
  const made=(person,n,age)=>sql`insert into challenges(code,level,seed,player,log,who,created_at) select 'lm'||md5(random()::text),0,1,${id},'[]',${person},now()-${age}::interval from generate_series(1,${n})`;
  const st=await ch(5);await sql`update chruns set started_at=now()-interval '5 minutes' where id=${st.run}`;
  const mk=await call('challenge',{run:st.run,log:play(0,st.seed,[0,640,480],true).log,token:b.token},{},ip(5));
  assert.deepEqual((await sql`select who from challenges where code=${mk.code}`)[0].who,w5,'counted as whoever started it, here the IP');
  await made(w5,L.challenge.perHour-1,'10 minutes');
  z=await ch(5);assert.deepEqual([z.code,z.error],[429,'busy'],'ten an hour');assert.ok(near(z.wait,3000),z.wait);
  assert.equal((await call('challenge',{code:d.code},{},ip(5))).code,200,'playing a challenge is not opening one');
  await sql`update challenges set created_at=now()-interval '2 hours' where who=${w5}`;
  for(let i=0;i<2*L.challenge.perHour;i++)assert.ok((await ch(5)).run,'tries that create nothing do not count');
  await made(w5,L.challenge.perDay-L.challenge.perHour,'3 hours');
  z=await ch(5);assert.deepEqual([z.code,z.error],[429,'busy'],'thirty a day');assert.ok(near(z.wait,86400-3*3600),z.wait);
  await made('p'+id,L.challenge.perHour,'1 minute');
  assert.equal((await ch(7,pl.token)).code,429,'a named player is counted by name');assert.ok((await ch(7)).run);
  // IP digests: keyed with RATE_LIMIT_SALT, gone after 7 days; without the key the server refuses to start
  assert.equal(ipKey('10.0.0.5'),'ip:'+require('crypto').createHmac('sha256','test').update('10.0.0.5').digest('hex'));
  const w8=ipKey('10.0.0.8');
  await sql`insert into rooms(code,mode,level,who,joined,created_at) values('OLD8D1','race',0,${w8},true,now()-interval '8 days'),('NEW6D1','race',0,${w8},true,now()-interval '6 days'),('PLR8D1','race',0,${'p'+id},true,now()-interval '8 days')`;
  await sql`insert into chruns(level,seed,who,started_at) values(0,1,${w8},now()-interval '8 days')`;await made(w8,1,'8 days');
  await open(9);
  assert.deepEqual((await sql`select code,who from rooms where code in ('OLD8D1','NEW6D1','PLR8D1') order by code`).map(r=>r.who),[w8,null,'p'+id],'only IP digests older than 7 days go');
  assert.equal((await sql`select count(*)::int n from chruns where who=${w8}`)[0].n+(await sql`select count(*)::int n from challenges where who=${w8}`)[0].n,0);
  const r=require('child_process').spawnSync(process.execPath,['-e',"require('./api/_db')"],{cwd:require('path').join(__dirname,'..'),env:{...process.env,RATE_LIMIT_SALT:''},encoding:'utf8'});
  assert.ok(r.status!==0&&r.stderr.includes('RATE_LIMIT_SALT'),'no key, no server');
  }

  {
  // Rematch, race: once a race is decided, either side asks within rematch.secs of the last finish; both get the same new race, max in a row
  const RE=require('../api/_limits').rematch,ago=code=>sql`update rruns set started_at=now()-interval '5 minutes' where code=${code}`,lost=lay=>[[0,-1,...lay]];
  const h=await call('room',{mode:'race',level:LI,token:a.token}),j=await call('room',{code:h.code,token:b.token});await ago(h.code);
  await call('room',{run:h.run,log:play(LI,h.seed,[0,640,480],'race').log}); // finished: the guest may still win
  assert.deepEqual(await call('room',{run:j.run,rematch:true}),{code:409,status:409,error:'on'},'not before the race is decided');
  let r=(await call('room',{run:j.run,log:lost([1,330,500])})).race;
  assert.equal(r.left,RE.max);assert.ok(r.rv>RE.secs-5&&r.rv<=RE.secs,r.rv);
  let m0=await call('room',{run:h.run,rematch:true}),m1=await call('room',{run:j.run,rematch:true});
  assert.ok(m0.run);assert.deepEqual([m1.code,m1.seed,m1.level],[m0.code,m0.seed,LI],'both sides get the same rematch');assert.notEqual(m0.run,m1.run);
  assert.deepEqual((await call('room',{run:h.run,rematch:true})).run,m0.run,'asking again finds it');
  const[{host,guest,rematch}]=await sql`select host,guest,rematch from rooms where code=${m0.code}`;const[ids]=await sql`select (select id from players where name='Furkan') a,(select id from players where name='Ayşe_1') b`;
  assert.deepEqual([host,guest,rematch].map(Number),[ids.a,ids.b,1].map(Number),'the same two players, one more in a row');
  // the window: rematch.secs after the last finish
  let runs=[m0.run,m1.run],code=m0.code;
  const finish=async()=>{await ago(code);await call('room',{run:runs[0],log:lost([0,640,480])});return(await call('room',{run:runs[1],log:lost([1,330,500])})).race};
  r=await finish();assert.equal(r.left,RE.max-1);
  await sql`update rruns set done_at=now()-${RE.secs+1}::int*interval '1 second' where code=${code}`;
  assert.deepEqual([(await call('room',{run:runs[0]})).race.rv,(await call('room',{run:runs[0],rematch:true})).error],[0,'late'],'the window has closed');
  await sql`update rruns set done_at=now() where code=${code}`;
  // the count: max rematches in a row, then no more
  for(let k=2;k<=RE.max;k++){const n0=await call('room',{run:runs[0],rematch:true}),n1=await call('room',{run:runs[1],rematch:true});runs=[n0.run,n1.run];code=n0.code;r=await finish();assert.equal(r.left,RE.max-k)}
  assert.deepEqual((await call('room',{run:runs[1],rematch:true})).error,'max','five rematches in a row');
  assert.equal((await call('room',{run:runs[0]})).race.left,0);

  // Rematch, Meydan Okuma: a new challenge back at the challenger on the same airport, in the window after a finish, between the same two
  const c3=await call('claim',{name:'third'}),cago=run=>sql`update chruns set started_at=now()-interval '5 minutes' where id=${run}`;
  const fin=async(tok,q)=>{const s=await call('challenge',q);await cago(s.run);const pl=play(s.level??LI,s.seed,[0,640,480],true);return call('challenge',{run:s.run,log:pl.log,token:tok})};
  const own=await fin(a.token,{level:LI,token:a.token});assert.equal(own.again,null,'not on your own challenge');
  const bb=await fin(b.token,{code:own.code});assert.deepEqual(bb.again,{left:RE.max,secs:RE.secs});
  const rb=await fin(b.token,{code:own.code,rematch:true,token:b.token});assert.equal(rb.code===own.code,false);
  const[{prev,rematch:n1}]=await sql`select prev,rematch from challenges where code=${rb.code}`;assert.deepEqual([prev,n1],[own.code,1],'a rematch is a new challenge in the chain');
  const ac=await fin(a.token,{code:rb.code});assert.deepEqual(ac.again,{left:RE.max-1,secs:RE.secs},'the challenger answers');
  const cc=await fin(c3.token,{code:rb.code});assert.equal(cc.again,null,'the chain stays between the same two');
  assert.deepEqual((await call('challenge',{code:rb.code,rematch:true,token:c3.token})).error,'max');
  assert.equal((await call('challenge',{code:rb.code,rematch:true})).code,401);
  await sql`update chscores set at=now()-${RE.secs+1}::int*interval '1 second' where code=${rb.code}`;
  assert.equal((await call('challenge',{code:rb.code,rematch:true,token:a.token})).error,'late','the window has closed');
  await sql`update chscores set at=now() where code=${rb.code}`;
  assert.equal((await call('challenge',{code:rb.code,rematch:true,token:a.token})).code,200);
  await sql`update chscores set at=now()-interval '1 hour' where code=${rb.code}`;
  assert.equal((await call('challenge',{code:rb.code,rematch:true,token:a.token})).code,200,'a retry of a rematch started in time');
  await sql`update challenges set rematch=${RE.max} where code=${rb.code}`;
  assert.equal((await call('challenge',{code:rb.code,rematch:true,token:a.token})).error,'max','five rematches in a row');
  assert.equal((await fin(a.token,{code:rb.code})).again,null);
  }

  {
  // flight pack: seeds handed out ahead, so a shift played offline is ranked once it is sent
  const d=await call('claim',{name:'pilot'}),[{id:did}]=await sql`select id from players where name='pilot'`;
  const ago=(id,t)=>sql`update runs set started_at=now()-${t}::interval where id=${id}`,age=()=>sql`update runs set started_at=started_at-interval '2 minutes' where player=${did}`;
  let k=await call('pack',{token:d.token});
  assert.deepEqual(k.pack.map(s=>s.level),[0,0,0,1,1,1],'three seeds for the first airport and three for the next');
  assert.ok(k.pack.every(s=>/^[0-9a-f-]{36}$/.test(s.run)&&Number.isInteger(s.seed)&&Date.parse(s.exp)>Date.now()+6.9*864e5),'seeds run out in 7 days');
  await age();assert.equal((await call('pack',{token:d.token})).pack.length,6,'the stock is not filled past three');
  assert.equal((await call('pack',{token:'f'.repeat(64)})).code,401);
  const[s0,s1,s2]=k.pack;
  await sql`update runs set seed=${fx.seed} where id in ${sql([s0.run,s1.run,s2.run])}`;
  await ago(s0.run,'0 seconds');assert.equal((await call('finish',{token:d.token,run:s0.run,log:fx.log})).error,'fast','a seed handed out a moment ago cannot carry a whole shift');
  assert.equal((await call('finish',{token:a.token,run:s1.run,log:fx.log})).code,404,"another player's seed is refused");
  await ago(s1.run,'1 hour');
  m=await call('finish',{token:d.token,run:s1.run,log:fx.log});
  assert.deepEqual([m.code,m.done,m.score,m.ranked,m.total],[200,true,fx.score,true,fx.score],'the owner can still use it, and it counts');
  assert.equal((await call('finish',{token:d.token,run:s1.run,log:fx.log})).code,404,'the same shift is not counted twice');
  await ago(s2.run,'8 days');assert.equal((await call('finish',{token:d.token,run:s2.run,log:fx.log})).code,404,'an expired seed is refused');
  assert.deepEqual((await call('top',{},{me:'pilot'})).top.find(p=>p.name==='pilot'),{name:'pilot',total:fx.score,stars:fx.stars},'on the leaderboard like any other score');
  // the server opens airports from its own records: a finished Sinop opens the next two; a dropped seed (burn) makes room
  k=await call('pack',{token:d.token,level:49});
  assert.deepEqual(k.pack.map(s=>s.level),[1,1,1],'refilled at most once a minute');
  const s3=k.pack[0].run;await age();k=await call('pack',{token:d.token,burn:[s3,'nope']});
  assert.ok(!k.pack.some(s=>s.run===s3),'a burnt seed is closed');
  assert.deepEqual(k.pack.map(s=>s.level).sort(),[0,0,0,1,1,1,2,2,2]);
  assert.equal((await call('finish',{token:d.token,run:s3,log:fx.log})).code,404,'and cannot be sent');

  // deleting a name takes its scores, shifts and seeds with it, and the name can be taken again
  assert.equal((await call('delete',{token:'f'.repeat(64)})).code,401);
  // with a challenge of their own that someone else played, and a score on someone else's challenge
  const[{code:fc}]=await sql`select code from challenges limit 1`;
  await sql`insert into challenges(code,level,seed,player,log) values('pilotch',0,1,${did},'[]')`;
  await sql`insert into chscores(code,player,score) select 'pilotch',id,5 from players where name='Furkan'`;
  await sql`insert into chscores(code,player,score) values(${fc},${did},5)`;await sql`insert into chruns(code,level,seed) values('pilotch',0,1)`;
  // with a room and a co-op pair of their own, the room joined by someone else
  await sql`insert into rooms(code,mode,level,host,joined) values('PLTRM1','coop',1,${did},true)`;await sql`insert into rruns(code,side,level,seed) values('PLTRM1',0,0,1)`;
  await sql`insert into cobest(a,b,level,score) select id,${did},0,9 from players where name='Furkan'`;
  assert.equal((await call('delete',{token:d.token})).ok,true);
  assert.deepEqual((await sql`select (select count(*) from rooms where code='PLTRM1')+(select count(*) from rruns where code='PLTRM1')+(select count(*) from cobest where b=${did}) n`)[0].n,'0','rooms and co-op pairs go too');
  assert.deepEqual((await sql`select (select count(*) from challenges where code='pilotch')+(select count(*) from chruns where code='pilotch')+(select count(*) from chscores where code='pilotch' or player=${did}) n`)[0].n,'0');
  assert.equal((await sql`select count(*)::int n from chscores where code=${fc}`)[0].n,2,"other players' scores on other challenges stay");
  assert.equal((await call('pack',{token:d.token})).code,401);
  assert.deepEqual((await sql`select (select count(*) from runs where player=${did})+(select count(*) from best where player=${did})+(select count(*) from players where id=${did}) n`)[0].n,'0');
  assert.ok(!(await call('top',{})).top.some(p=>p.name==='pilot'));
  assert.equal((await call('claim',{name:'Pilot'})).code,200,'the name is free again');

  // moving a name: a short single-use code, the old device's key stops working
  const e=await call('claim',{name:'mover'}),mv=await call('move',{token:e.token});
  assert.match(mv.code,/^[A-HJKMNP-Z2-9]{8}$/);assert.equal(mv.min,10);
  assert.equal((await call('move',{code:'x'})).code,400);
  assert.equal((await call('move',{code:'AAAAAAAA'})).code,404);
  const got=await call('move',{code:mv.code.toLowerCase().replace(/^(....)/,'$1-')});
  assert.equal(got.name,'mover');assert.match(got.token,/^[0-9a-f]{64}$/);assert.notEqual(got.token,e.token);
  assert.equal((await call('move',{code:mv.code})).code,404,'a code works once');
  assert.equal((await call('shop',{token:e.token})).code,401,"the old device's key stops working");
  assert.equal((await call('shop',{token:got.token})).code,200);
  const mv2=await call('move',{token:got.token});await sql`update moves set exp=now()-interval '1 second'`;
  assert.equal((await call('move',{code:mv2.code})).code,404,'a code runs out');
  await call('move',{token:got.token});assert.equal((await sql`select count(*)::int n from moves`)[0].n,1,'one live code per name');
  assert.equal((await call('delete',{token:got.token})).ok,true,'a name with a code can be deleted');

  // CORS: only the iOS app's page may call from another origin
  await call('top',{},{},{origin:'capacitor://localhost'},'GET');assert.equal(hdr['access-control-allow-origin'],'capacitor://localhost');
  await call('top',{},{},{origin:'https://example.com'},'GET');assert.equal(hdr['access-control-allow-origin'],undefined);
  assert.equal((await call('finish',{},{},{origin:'capacitor://localhost'},'OPTIONS')).code,204);
  assert.deepEqual([hdr['access-control-allow-origin'],hdr['access-control-allow-headers'],hdr.vary],['capacitor://localhost','content-type','Origin']);
  assert.equal((await call('finish',{},{},{origin:'https://example.com'},'OPTIONS')).code,204);assert.equal(hdr['access-control-allow-origin'],undefined);
  }

  for(let i=0;i<10;i++)await call('start',{token:a.token,level:0});
  assert.equal((await call('start',{token:a.token,level:0})).code,429,'start is rate limited');
  assert.ok((await call('pack',{token:a.token})).pack.length,'the pack does not care');

  // the daily shift
  const u=[];for(const n of['gun_a','gun_b','gun_c'])u.push(await call('claim',{name:n}));
  let y=await call('daily',{});
  assert.deepEqual([y.code,y.top,y.mine,y.tried,y.streak,y.best],[200,[],null,false,0,0],'anyone can look');
  assert(Math.abs(y.now-Date.now())<5000&&y.day===new Date(y.now).toISOString().slice(0,10)&&require('../parts/sim.js').LV[y.level],'the clock, the day and a level');
  assert.equal((await call('daily',{go:true})).code,401,'playing needs a name');
  const g1=await call('daily',{token:u[0].token,go:true}),g2=await call('daily',{token:u[1].token,go:true});
  assert.deepEqual([g1.seed,g1.level,g1.day],[g2.seed,g2.level,g2.day],'the same shift for everyone');assert.equal(g1.level,y.level);
  assert.equal((await call('daily',{token:u[0].token,go:true})).seed,g1.seed,'a start whose answer got lost can ask again');
  const back=(k,secs)=>sql`update daily set started_at=now()-${secs}::int*interval '1 second' where player=(select id from players where name=${k})`;
  await back('gun_a',900);
  assert.equal((await call('daily',{token:u[0].token,go:true})).error,'played','one try');
  y=await call('daily',{token:u[0].token});assert.deepEqual([y.tried,y.mine],[true,null]);
  const dl=[[0,-1,1,400,700]],pts=require('../parts/sim.js').replay(g1.level,g1.seed,dl,{},true).score;
  y=await call('daily',{token:u[0].token,day:g1.day,log:dl});
  assert.deepEqual([y.mine.score,y.mine.rank,y.streak,y.best],[pts,1,1,1],'the server replays the shift');
  const secs=y.mine.secs;y=await call('daily',{token:u[0].token,day:g1.day,log:[]});assert.deepEqual([y.mine.score,y.mine.secs],[pts,secs],'sent twice, counted once');
  // equal scores: the shorter time is ahead; faster than the shift itself doesn't count
  await back('gun_b',800);y=await call('daily',{token:u[1].token,day:g1.day,log:dl});assert.deepEqual(y.top.map(r=>r.name),['gun_b','gun_a']);
  await call('daily',{token:u[2].token,go:true});y=await call('daily',{token:u[2].token,day:g1.day,log:dl});
  assert.deepEqual([y.mine,y.tried,y.streak,y.top.length],[null,true,0,2],'too fast');
  // the streak: yesterday and the two days before, then a gap
  const past=async(k,...ds)=>{for(const d of ds){await sql`insert into days select ${g1.day}::date-${d}::int,0,1 on conflict do nothing`;
    await sql`insert into daily(day,player,done_at,score) select ${g1.day}::date-${d}::int,id,now(),5 from players where name=${k}`}};
  await past('gun_a',1,2,3,5,6,7,8,9);y=await call('daily',{token:u[0].token});assert.deepEqual([y.streak,y.best],[4,5]);
  await past('gun_c',1,2);y=await call('daily',{token:u[2].token});assert.deepEqual([y.streak,y.best],[2,2],'today is not over, so the streak is alive');
  await sql`delete from daily where day=${g1.day}::date-1`;y=await call('daily',{token:u[2].token});assert.deepEqual([y.streak,y.best],[0,1],'a missed day ends it');
  // the login gift: one a day, bigger with every day in a row the player came back, back to the first after a missed day
  const{GIFTS,giftOf}=require('../parts/gift.js');for(const g of GIFTS)for(const[id]of g)assert(require('../parts/sim.js').ITEMS.map(i=>i[0]).includes(id),id);
  assert.deepEqual([giftOf(1),giftOf(8)],[[['slow',1]],[['slow',2]]]);
  assert.equal((await call('daily',{gift:true})).code,401);assert.equal((await call('daily',{})).gift,null,'a gift needs a name');
  const hg=await call('claim',{name:'hediye'}),gift=()=>call('daily',{token:hg.token,gift:true}),day=async()=>(await call('daily',{token:hg.token})).gift;
  assert.deepEqual(await day(),{n:1,taken:false});
  const two=await Promise.all([gift(),gift()]);assert.deepEqual(two.map(r=>r.gift),[{n:1,taken:true},{n:1,taken:true}]);
  assert.deepEqual((await call('daily',{token:hg.token})).inv,{slow:1},'asked twice, handed out once');
  const came=(...ds)=>sql`delete from gifts where player=(select id from players where name='hediye')`.then(()=>Promise.all(ds.map(([d,n])=>
    sql`insert into gifts select ${g1.day}::date-${d}::int,id,${n}::int from players where name='hediye'`)));
  await came([1,6]);assert.deepEqual(await day(),{n:7,taken:false},'coming back is enough, no daily shift needed');
  const g7=await gift();assert.equal(g7.gift.n,7);for(const[id,k]of giftOf(7))assert.equal(g7.inv[id],k+(id==='slow'?1:0));assert.equal(g7.inv.slow,1,'the first gift is still there');
  await came([2,6]);assert.equal((await day()).n,1,'a missed day starts over');
  assert.equal((await call('delete',{token:hg.token})).ok,true);
  // Market and achievements: every star is paid once in prim, from what the server already keeps
  const{HEART,REW}=require('../parts/shop.js'),mk=await call('claim',{name:'basari'}),shop=(more={})=>call('shop',{token:mk.token,...more});
  const id=sql`(select id from players where name='basari')`;
  assert.deepEqual(await shop(),{code:200,prim:0,inv:{},ord:null,ach:{shift:0,lv:0,full:0,day:0,login:0},won:[]});
  await sql`insert into runs(player,level,seed,done_at,score) select ${id},0,1,now(),case when k<=10 then 5 else 0 end from generate_series(1,12) k`;
  await sql`insert into best select ${id},k,5,case when k<13 then 3 else 1 end from generate_series(0,24) k`;
  await sql`insert into gifts select ${g1.day}::date-k,${id},8-k from generate_series(1,7) k`;await past('basari',1,2,3,5);
  const both=await Promise.all([shop(),shop()]),paid=5*REW[0]+2*REW[1]; // shift 1, lv 2, full 1, day 1, login 2 stars
  assert.deepEqual(both.flatMap(r=>r.won).map(String).sort(),['day,1','full,1','login,1','login,2','lv,1','lv,2','shift,1'],'asked twice at once, paid once');
  let k=await shop();assert.deepEqual([k.prim,k.won,k.ach],[paid,[],{shift:10,lv:25,full:13,day:3,login:7}]);
  // a heart: one order costs once however often it is asked, and a new one costs again
  assert.equal((await shop({buy:'heart'})).error,'item','a heart needs an order number');
  k=await shop({buy:'heart',ord:'siparis-1'});assert.deepEqual([k.prim,k.ord],[paid-HEART,'siparis-1']);
  k=await shop({buy:'heart',ord:'siparis-1'});assert.deepEqual([k.code,k.prim],[200,paid-HEART]);
  assert.deepEqual((await Promise.all(['siparis-2','siparis-2'].map(ord=>shop({buy:'heart',ord})))).map(r=>r.prim).sort(),[paid-2*HEART,paid-2*HEART]);
  await sql`update players set prim=1 where name='basari'`;assert.deepEqual([(await shop({buy:'slow'})).code,(await shop({buy:'heart',ord:'siparis-3'})).error],[402,'prim']);
  assert.equal((await call('delete',{token:mk.token})).ok,true);assert.equal((await sql`select count(*)::int n from ach`)[0].n,0,'gone with the name');
  // deleting the name takes its daily shifts too, in the released version of delete.js as well (on delete cascade)
  assert.equal((await call('delete',{token:u[0].token})).ok,true);
  assert.deepEqual((await call('daily',{})).top.map(r=>r.name),['gun_b']);

  console.log('api ok');await sql.end();
})().catch(e=>{console.error(e);process.exit(1)});
