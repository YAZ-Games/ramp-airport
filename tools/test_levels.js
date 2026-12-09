// Autopilot: every airport must be finishable without a single wrong bag, in both layouts, on a few seeds.
// The bot flips each switch for the bag closest to it and resets faults at once; its taps then go through replay()
// so the log is also checked the way the server would score it. Usage: node tools/test_levels.js [seeds per level]
const fs=require('fs'),vm=require('vm'),path=require('path'),src=fs.readFileSync(path.join(__dirname,'../parts/sim.js'),'utf8');
const sim=vm.runInNewContext(src+'\n;({LV,S,setup,step,flip,want,geo,fx,replay,DT,g:()=>G,set:v=>{G=v}})',{module:undefined,Math,Array,Object});
const{LV,S,setup,step,flip,want,geo,fx,replay,DT}=sim;
const LAY=[[0,640,480],[1,330,500]]; // the smallest boards: the shortest belts leave the least time
// bare as in replay(); faults: ticks where a rival's fault arrives (bare 'race'). A 'coop' log names whose move each tap was.
function play(li,seed,[pt,W,H],bare=false,faults=[]){
  const L=LV[li],log=[[0,-1,pt,W,H]];
  fx.layout=()=>sim.set(geo(L,!!pt,W,H));S.mode='play';S.score=0;S.lives=5;setup(L,seed,{},bare);
  const tap=n=>{const p=S.turn;if(flip(n))log.push(bare==='coop'?[S.tick,n,p]:[S.tick,n])};
  while(S.mode==='play'){
    if(faults.includes(S.tick)){log.push([S.tick,-3]);S.pend++}
    const G=sim.g();
    if(S.flt&&S.flt.r<0)tap(S.flt.n);
    // each switch serves the bag that will reach it first, so paths are set ahead like a good player would;
    // an unscanned grey bag's flight is unknown, so it claims nothing until the X-ray reads it
    const claim={};
    for(const b of S.bags){
      if(b.nr&&!b.sc)continue;
      const w=want(b),leaf=G.leaves[w?S.sinks.findIndex(g=>g.sp===w):b.f.k],path=[];
      for(let m=leaf;m>0;m=G.nd[m].par)path.unshift(m);
      let d=(1-b.t)*(b.desk>=0?G.desks[b.desk]:G.nd[b.node].edge).len+Math.max(0,b.hold)*L.v;
      for(let m=b.node;G.nd[m].kids;){ // path has no root, so indexOf(0)+1 is its first step
        const next=path[path.indexOf(m)+1];
        if(!claim[m]||d<claim[m].d)claim[m]={d,k:G.nd[m].kids.indexOf(next)};
        d+=G.nd[next].edge.len;m=next;
      }
    }
    for(const n in claim)if(claim[n].k!==S.sw[n])tap(+n);
    step(DT);
  }
  const r={mode:S.mode,wrong:S.wrong,score:S.score,secs:S.tick*DT,log},rep=replay(li,seed,log,{},bare);
  r.replayOk=!!rep&&rep.done===(r.mode==='done')&&rep.score===r.score;
  return r;
}
module.exports={play,LV};
if(require.main===module){
  const N=+process.argv[2]||20;let fails=0;
  LV.forEach((L,li)=>{
    const bad=[];let secs=0;
    for(let s=1;s<=N;s++)for(const lay of LAY){
      const r=play(li,s*7919,lay);secs=Math.max(secs,r.secs);
      if(r.mode!=='done'||r.wrong||!r.replayOk)bad.push(`seed ${s*7919} ${lay[0]?'portrait':'landscape'}: ${r.mode}, ${r.wrong} wrong, replay ${r.replayOk?'ok':'differs'}`);
    }
    fails+=bad.length;console.log(`${bad.length?'FAIL':'ok  '} ${li+1} ${L.n} (${Math.round(secs)} s)${bad.length?'\n  '+bad.join('\n  '):''}`);
  });
  if(fails){console.error(fails+' failed runs');process.exit(1)}
  console.log(`all ${LV.length} airports finished flawlessly in both layouts`);
}
