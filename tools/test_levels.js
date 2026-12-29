// Autopilot: every airport must be finishable without a single wrong bag, in both layouts, on a few seeds.
// The bot flips each switch for the bag closest to it and resets faults at once; its taps then go through replay()
// so the log is also checked the way the server would score it. It also checks that the countdown tag hides nothing. Usage: node tools/test_levels.js [seeds per level]
const fs=require('fs'),vm=require('vm'),path=require('path'),src=['sim','geo'].map(f=>fs.readFileSync(path.join(__dirname,`../parts/${f}.js`),'utf8')).join('');
const sim=vm.runInNewContext(src+'\n;({LV,S,setup,step,flip,want,geo,fx,replay,DT,countAt,g:()=>G,set:v=>{G=v}})',{module:undefined,Math,Array,Object});
const{LV,S,setup,step,flip,want,geo,fx,replay,DT,countAt}=sim;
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
      const e=b.desk>=0?G.desks[b.desk]:G.nd[b.node].edge;let d=(1-b.t)*e.len/(e.q||1)+Math.max(0,b.hold)*L.v; // d in normal-belt px, a quick belt counts shorter
      for(let m=b.node;G.nd[m].kids;){ // path has no root, so indexOf(0)+1 is its first step
        const next=path[path.indexOf(m)+1];
        if(!claim[m]||d<claim[m].d)claim[m]={d,k:G.nd[m].kids.indexOf(next)};
        d+=G.nd[next].edge.len/(G.nd[next].edge.q||1);m=next;
      }
    }
    for(const n in claim)if(claim[n].k!==S.sw[n])tap(+n);
    step(DT);
  }
  const r={mode:S.mode,wrong:S.wrong,score:S.score,secs:S.tick*DT,log},rep=replay(li,seed,log,{},bare);
  r.replayOk=!!rep&&rep.done===(r.mode==='done')&&rep.score===r.score;
  return r;
}
// what the countdown tag would hide on this board: the player reads the carts and sets the switches while it counts (boxes as c.js draws them)
function hidden(L,pt,W,H){
  const g=geo(L,!!pt,W,H),{x,y,h}=countAt(g),u=h/702,out=[],box=(what,l,t,r,b)=>{if(l<x+128*u&&r>x-114*u&&t<y+369*u&&b>y-351*u)out.push(what)};
  g.leaves.forEach((n,k)=>{const o=g.nd[n],a=pt?Math.min(84,g.sp*.88)/2:Math.min(92,g.sp*.84)/2;pt?box('cart '+k,o.x-a,o.y,o.x+a,H-14):box('cart '+k,o.x,o.y-a,W-14,o.y+a)});
  for(const n of g.sw){const o=g.nd[n],r=g.sr;box('switch '+n,o.x-r-5,o.y-r-14,o.x+r*.95+22,o.y+r+5)}
  for(const e of[...g.desks,...g.nd.slice(1).map(o=>o.edge)])for(let i=1;i<e.pts.length;i++){const[a,b]=[e.pts[i-1],e.pts[i]],w=(g.belt+(e.q?10:1))/2;box('belt',Math.min(a[0],b[0])-w,Math.min(a[1],b[1])-w,Math.max(a[0],b[0])+w,Math.max(a[1],b[1])+w)}
  for(const{pts:[[a,b]]}of g.desks)pt?box('desk',a-23,b-32,a+23,b):box('desk',a-34,b-24,a-2,b+24);
  const[a,b]=g.scan,[w,t]=pt?[46,24]:[35,35];box('X-ray',a-w,b-t,a+w,b+t);
  if(h<85||x-114*u<0||x+128*u>W||y-351*u<0||y+369*u>H)out.push('the tag itself is too small or off the board');
  return out;
}
module.exports={play,LV};
if(require.main===module){
  const N=+process.argv[2]||20;let fails=0;
  // quick belts: only the subtrees a level names run faster, and its bags then finish sooner than on the same belts at normal speed
  {const L=LV.find(l=>l.n==='Melbourne'),g=geo(L,false),q=g.nd.filter(o=>o.edge&&o.edge.q);
   if(!q.length||!q.every(o=>o.path.startsWith('1'))||g.nd.some(o=>o.edge&&!o.path.startsWith('1')&&o.edge.q))throw new Error('quick belts in the wrong place');
   const fast=play(LV.indexOf(L),7919,LAY[0]).secs,slow=(L.quick=[],play(LV.indexOf(L),7919,LAY[0]).secs);L.quick=['1'];
   if(!(fast<slow))throw new Error(`a shift with quick belts should end sooner (${fast} vs ${slow})`)}
  LV.forEach((L,li)=>{
    const bad=[];let secs=0;
    for(const lay of[[0,640,480],[0,640,600],[0,1000,480],[0,1000,600],[1,330,500],[1,330,740],[1,480,500],[1,480,740]]){const h=hidden(L,...lay);if(h.length)bad.push(`countdown on ${lay}: hides ${h.join(', ')}`)}
    for(let s=1;s<=N;s++)for(const lay of LAY){
      const r=play(li,s*7919,lay);secs=Math.max(secs,r.secs);
      if(r.mode!=='done'||r.wrong||!r.replayOk)bad.push(`seed ${s*7919} ${lay[0]?'portrait':'landscape'}: ${r.mode}, ${r.wrong} wrong, replay ${r.replayOk?'ok':'differs'}`);
    }
    fails+=bad.length;console.log(`${bad.length?'FAIL':'ok  '} ${li+1} ${L.n} (${Math.round(secs)} s)${bad.length?'\n  '+bad.join('\n  '):''}`);
  });
  if(fails){console.error(fails+' failed runs');process.exit(1)}
  console.log(`all ${LV.length} airports finished flawlessly in both layouts`);
}
