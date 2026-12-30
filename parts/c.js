const F9='"Sofia Sans Extra Condensed",sans-serif';
const pil=(x,y,w,h,r,c)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fillStyle=c;ctx.fill()};
function tx(s,x,y,size,col,al,mw){ctx.font=`900 ${size}px ${F9}`;ctx.fillStyle=col;ctx.textAlign=al||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y+size*.03,mw)}
// a bar code; the bars past `left` are used up. The cart's time left is read from it.
const BW=[3,1,2,1,1,3,1,2,4,1,1,2,3,1,1,1,2,4,1,2,1,3];
function bars(x,y,w,h,left,col,u=1.15){let p=x;for(let i=0;p<x+w-.5;i++){const b=Math.min(BW[i%22]*u,x+w-p);if(i%2===0){ctx.fillStyle=(p-x)/w<left?col:'#D5DAD7';ctx.fillRect(p,y,b,h)}p+=b}}
// the clerk's punch: every flight has its own hole shape, so colour is never the only cue
function punch(k,x,y,r,c){
  ctx.beginPath();ctx.fillStyle=c;const a=r*.42;
  if(k===0)ctx.arc(x,y,r,0,7);
  else if(k===1)ctx.rect(x-r*.9,y-r*.9,r*1.8,r*1.8);
  else if(k===2){ctx.moveTo(x,y-r*1.1);ctx.lineTo(x+r*1.1,y+r*.9);ctx.lineTo(x-r*1.1,y+r*.9)}
  else if(k===3){ctx.moveTo(x,y-r*1.25);ctx.lineTo(x+r*1.25,y);ctx.lineTo(x,y+r*1.25);ctx.lineTo(x-r*1.25,y)}
  else if(k===4){ctx.rect(x-a,y-r*1.1,2*a,r*2.2);ctx.rect(x-r*1.1,y-a,r*2.2,2*a)}
  else if(k===5)ctx.arc(x,y+r*.45,r*1.15,Math.PI,0);
  else if(k===6)ctx.rect(x-r*.5,y-r*1.15,r,r*2.3);
  else for(let i=0;i<10;i++){const q=i%2?r*.52:r*1.3,b=-Math.PI/2+i*Math.PI/5;ctx.lineTo(x+q*Math.cos(b),y+q*Math.sin(b))}
  ctx.closePath();ctx.fill()}
const path=e=>{ctx.beginPath();ctx.moveTo(e.pts[0][0],e.pts[0][1]);for(let k=1;k<e.pts.length;k++)ctx.lineTo(e.pts[k][0],e.pts[k][1])};
const stroke=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
// belts are strips of tag paper; the one the bags take is white, the rest lie in the shade
function belts(es,on){
  if(!on)for(const e of es){path(e);stroke(e.q?'#5E4A8C':DARK,G.belt-4)}
  else{
    for(const e of es)if(e.q){path(e);stroke('#C79BEA',G.belt+10)} // purple edges: a quick belt
    for(const e of es){path(e);stroke(PAPER,G.belt+1)}
    for(const e of es){path(e);ctx.setLineDash([3,3,1,4,2,15]);ctx.lineDashOffset=calm?0:-phase*(e.q||1);stroke('#C3D3CB',G.belt-9);ctx.setLineDash([])}
  }
}
function drawBag(b,x,y){
  const big=b.big,unk=b.nr&&!b.sc,c=big||b.gift||b.pet?GREY:unk?'#C9CDD0':b.f.col,ink=inkOn(c),plain=!b.gift&&!b.pet&&!big&&!unk,w=big?74:b.gift||b.pet?44:64,h=34,l=x-w/2,tp=y-h/2;
  if(P.real&&!big&&!b.gift&&!b.pet){pil(x-9,tp-13,18,12,4,INK);pil(x-5,tp-9,10,8,2,LUG[b.lc]);pil(l-5,tp-7,w+10,h+14,8,LUG[b.lc])} // realistic look: the suitcase behind the tag
  else{pil(x-11,tp-9,22,12,4,INK);pil(x-6,tp-5,12,8,2,PAPER);pil(l-3,tp-3,w+6,h+6,9,INK)} // the handle: a tag that is a suitcase too
  pil(l,tp,w,h,6,c);
  if(plain)punch(COLS.indexOf(c),l+9.500,y,5.500,ink);
  if(b.pet)paw(x,y,9);
  else if(b.gift){ctx.fillStyle=LIME;ctx.fillRect(x-3,tp,6,h);ctx.fillRect(l,y-3,w,6)}
  else tx(big?t('bulky'):unk?'???':b.f.c,x+(plain?8:0),y+1,plain?31:25,ink,'center',w-(plain?20:8));
  if(b.rush){pil(l-9,tp-10,24,18,4,LIME);tx('2×',l+3,tp-1,17,INK)}
  if(b.fl){ctx.beginPath();ctx.rect(l-7,tp-7,w+14,h+14);stroke(Math.floor(S.time*6)%2?RED:PAPER,4);pil(l-15,tp-15,18,18,9,RED);tx('!',l-6,tp-6,17,PAPER)}
}

// a paw print in white
function paw(cx,cy,s){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,cy+s*.3,s*.5,s*.4,0,0,7);ctx.fill();for(const[dx,dy]of[[-.55,-.2],[-.2,-.55],[.2,-.55],[.55,-.2]]){ctx.beginPath();ctx.arc(cx+dx*s,cy+dy*s,s*.2,0,7);ctx.fill()}}
// Santa's sleigh in white: a seat with a high back on a runner that curls up at the front
function sleigh(cx,cy,s){
  pil(cx-s,cy-s*.45,s*1.7,s*.75,s*.2,'#fff');pil(cx-s,cy-s,s*.5,s*.7,s*.15,'#fff');
  ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,s*.16);ctx.beginPath();ctx.moveTo(cx-s*1.1,cy+s*.65);ctx.lineTo(cx+s*.85,cy+s*.65);ctx.quadraticCurveTo(cx+s*1.3,cy+s*.65,cx+s*1.2,cy+s*.15);ctx.stroke();
  ctx.lineWidth=Math.max(1.5,s*.1);ctx.beginPath();ctx.moveTo(cx-s*.6,cy+s*.3);ctx.lineTo(cx-s*.6,cy+s*.65);ctx.moveTo(cx+s*.4,cy+s*.3);ctx.lineTo(cx+s*.4,cy+s*.65);ctx.stroke();
}
// a gate is a long tag hanging from the belt: code on top, departure time, bar code, bags in, punch
function drawSink(k){
  const g=S.sinks[k],n=G.nd[G.leaves[k]],P=G.pt;let x,y,w,h;
  if(P){w=Math.min(84,G.sp*.88);h=G.H-14-n.y;x=n.x-w/2;y=n.y}else{h=Math.min(92,G.sp*.84);w=G.W-14-n.x;x=n.x;y=n.y-h/2}
  pil(x,y,w,h,8,'rgba(255,255,255,.14)');
  let f=g.sp?g:cur(g),off=0;
  if(!g.sp){if(f)off=1-Math.min(1,(S.time-f.start)/.5);else if(f=g.sched.find(o=>S.time>=o.end&&S.time<o.end+.8))off=(S.time-f.end)/.8}
  if(!f){tx(t('empty'),x+w/2,y+h/2,18,PAPER,'center',w-6);return}
  ctx.save();ctx.translate(P?0:off*(w+30),P?off*(h+30):0);
  const c=g.sp?GREY:f.col,ink=inkOn(c),bw=P?w:Math.min(64,w*.42),low=P&&h<106,bh=low?34:P?42:h,cx=x+bw/2,cy=y+bh/2,small=P&&w<56;
  pil(x,y,w,h,8,PAPER);
  if(g.fl>0){ctx.beginPath();ctx.rect(x-1,y-1,w+2,h+2);stroke(g.fc,5)}
  pil(x,y,bw,bh,P?[8,8,0,0]:[8,0,0,8],c);
  if(g.sp===N)sleigh(cx,cy,Math.min(bw,bh)*.26);
  else if(g.sp===A)paw(cx,cy,Math.min(bw,bh)*.28);
  else tx(g.sp===X?small?'!':t('ctrl'):g.sp?t('bulky'):f.c,cx,cy+1,g.sp?small?g.sp===X?27:18:20:P?small?23:29:h>=70?38:h<48?24:30,ink,'center',bw-6);
  const left=g.sp?0:Math.max(0,(f.end-S.time)/(f.end-Math.max(f.start,0))),last=!g.sp&&S.time>f.acc,bar=(bx,by,bl,bt)=>{if(!g.sp)bars(bx,by,bl,bt,left,last&&Math.floor(S.time*4)%2?RED:INK)};
  if(P){
    tx(g.sp===X?t('srch'):g.sp===N?t('gifts'):g.sp===A?t('pets'):g.sp?t('blk'):clock(f.end),n.x,y+bh+(low?13:15),17.5,INK,'center',w-6);if(!low)bar(x+7,y+bh+24,w-14,10); // a short phone has no room for the bar code
    tx(String(f.cnt),n.x,y+bh+(low?(h-bh)/2+11:50),low?26:29,INK);if(!g.sp&&h>bh+80)punch(COLS.indexOf(c),n.x,y+h-13,5.5,INK);
  }else{
    const lx=x+bw+9,mw=x+w-lx-7,tight=h<56;
    tx(g.sp?t(g.sp===X?'ctrlRoom':g.sp===N?'santa':g.sp===A?'petRoom':'bulkyBelt'):nm(f),lx,y+h*(tight?.27:.24),tight?18:22,INK,'left',mw-(g.sp?0:18));
    tx(g.sp?f.cnt+' '+t('bagsL'):mw<84?clock(f.end):`${f.no} · ${clock(f.end)}`,lx,y+h*(tight?.6:.52),tight?15:18,'#4B4B52','left',mw);
    bar(lx,y+h-(tight?9:16),mw,tight?5:9);
    if(!g.sp)punch(COLS.indexOf(c),x+w-13,y+h*(tight?.27:.24),4.5,INK);
  }
  ctx.restore();
}

function drawScan(){
  const[x,y]=G.scan,P=G.pt,w=P?92:70,h=P?48:70,l=x-w/2,tp=y-h/2;
  pil(l,tp,w,h,9,INK);tx('X-RAY',x,y-4,24,PAPER);ctx.fillStyle=S.scan.t>0&&!S.scan.bad?LIME:RED;ctx.fillRect(l+9,tp+h-14,w-18,6);
}

function drawDesks(){
  const P=G.pt;G.desks.forEach((e,i)=>{const[x,y]=e.pts[0],w=P?46:32,h=P?30:48,l=P?x-23:x-34,tp=P?Math.max(3,y-32):y-24;pil(l,tp,w,h,7,INK);tx(String(i+1),l+w/2,tp+h/2+1,24,PAPER)});
}

// Kış Yaması: flakes in board fractions, drifting with Math.random (the simulation never sees them)
const SNOW=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*1.8,v:.0004+Math.random()*.0007,d:Math.random()*6}));
function drawSnow(){
  ctx.fillStyle='rgba(255,255,255,.45)';
  for(const f of SNOW){
    if(!calm&&S.mode!=='pause'){f.y+=f.v;f.x+=Math.sin(f.d+=.02)*.0005;if(f.y>1){f.y=0;f.x=Math.random()}}
    ctx.beginPath();ctx.arc(f.x*G.W,f.y*G.H,f.r,0,7);ctx.fill();
  }
}
function arrow(x,y,r,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(r*.72,0);ctx.lineTo(-r*.32,-r*.58);ctx.lineTo(-r*.08,0);ctx.lineTo(-r*.32,r*.58);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.restore()}
// the suitcase tag from the home screen (viewBox units) drops onto the first counter while the board prints
function dropTag(){
  const r=cv.getBoundingClientRect(),u=G.W/r.width,a=labelAt(),d=G.desks[0].pts[0],k=1-((S.cd-2.65)/.35)**2,mix=(p,q)=>p+(q-p)*k,s=mix(a.h*u,34)/702;
  ctx.save();ctx.translate(mix((a.x-r.left)*u,d[0]),mix((a.y-r.top)*u,d[1]));ctx.scale(s,s);
  pil(-100,-333,228,702,[34,34,22,22],'rgba(23,23,26,.3)');pil(-114,-351,228,702,[34,34,22,22],PAPER);pil(-114,-351,228,72,[34,34,0,0],'#DDE3E0');
  ctx.fillStyle=LIME;ctx.fillRect(-114,-259,228,178);tx(CODE[S.li],0,-173,164,INK,'center',210);
  tx(String(Math.ceil(S.cd)),0,90,360,INK);bars(-98,281,196,48,1,INK,3);ctx.restore();
}
function draw(){
  if(!G)return;
  ctx.setTransform(scale,0,0,scale,0,0);
  const{W,H}=G;
  ctx.fillStyle=GREEN;ctx.fillRect(0,0,W,H);
  // the countdown is painted on the apron, as big as it gets: everything is drawn over it, so it hides no cart, switch or belt (Furkan)
  if(S.mode!=='demo'&&S.cd>0)tx(String(Math.ceil(S.cd)),W/2,H*.53,G.pt?Math.min(W*1.9,H*1.15):H*1.25,'#66B780');
  // then the airport's code, the way a stand is marked
  else if(S.mode!=='demo'){ctx.save();ctx.translate(W/2,H/2);if(G.pt)ctx.rotate(-Math.PI/2);tx(CODE[S.li],0,0,G.pt?Math.min(W*1.1,H*.72):Math.min(H*1.15,W*.72),'#0F8660');ctx.restore()}
  drawSnow();
  // the shift starts like a label leaving the printer
  const pr=S.mode==='demo'||calm?1:Math.min(1,(3-S.cd)/.35);ctx.save();if(pr<1){ctx.beginPath();ctx.rect(0,0,G.pt?W:W*pr,G.pt?H*pr:H);ctx.clip()}
  if(S.bare==='coop'&&S.mode!=='demo'){ctx.beginPath();ctx.rect(6,6,W-12,H-12);stroke(PC[S.turn],6)} // Co-op Bulut: the board wears the colour of whoever's turn it is, under the belts and desks
  ctx.lineJoin='round';ctx.lineCap='butt';
  const ed=G.nd.map((o,i)=>i).filter(i=>i),es=on=>ed.filter(i=>active(i)===on).map(i=>G.nd[i].edge);
  belts(es(false),false);belts([...G.desks,...es(true)],true);
  drawDesks();
  // bags pass under the X-ray and the carts, but over the switches: the code is what the player reads there, the belts already show the way
  const over=S.bags.filter(b=>{const p=at(edgeOf(b),Math.max(0,b.t)),low=G.nd[b.node].leaf>=0?b.t>.5:Math.abs(p[0]-G.scan[0])+Math.abs(p[1]-G.scan[1])<90;if(low)drawBag(b,p[0],p[1]);return!low});
  for(let k=0;k<G.leaves.length;k++)drawSink(k);
  drawScan();
  G.sw.forEach((n,i)=>{
    const o=G.nd[n],x=o.x,y=o.y,r=G.sr,bad=S.flt&&S.flt.n===n,smart=S.sm>0&&n===S.smN;
    pil(x-r-5,y-r-5,2*r+10,2*r+10,r+5,S.hover===n?LIME:PAPER);
    pil(x-r,y-r,2*r,2*r,r,bad?RED:smart?LIME:INK);
    if(bad){tx('!',x,y+1,30,PAPER);if(S.flt.r>=0){ctx.beginPath();ctx.arc(x,y,r+4,-Math.PI/2,-Math.PI/2+S.flt.r*2*Math.PI);stroke(INK,4)}}
    else{const q=G.nd[o.kids[S.sw[n]]];arrow(x,y,r,Math.atan2(G.pt?0:Math.sign(q.y-y),G.pt?Math.sign(q.x-x):0),smart?INK:PAPER)}
    if(!coarse&&S.mode!=='demo'){pil(x+r*.95,y-r-14,22,20,5,INK);tx(String(i+1),x+r*.95+11,y-r-3.5,18,PAPER)}
  });
  for(const b of over){const p=at(edgeOf(b),Math.max(0,b.t));drawBag(b,p[0],p[1])}
  ctx.restore();
  for(const f of S.floats){
    const n=f.k>=0&&G.nd[G.leaves[f.k]],fx=Math.max(60,Math.min(W-60,n?G.pt?n.x:n.x+40:f.x)),fy=(n?G.pt?n.y-20:n.y-2:f.y)-f.t*22; // a chute's float sits by its cart
    ctx.globalAlpha=Math.min(1,2.2-f.t*2.2);ctx.font='900 27px '+F9;const w=ctx.measureText(f.s).width+20,l=Math.max(4,Math.min(W-w-4,fx-w/2));
    pil(l-2.5,fy-18.5,w+5,37,9,INK);pil(l,fy-16,w,32,7,f.c);tx(f.s,l+w/2,fy+1,27,inkOn(f.c));ctx.globalAlpha=1}
  if(S.fast&&S.mode!=='demo'){ctx.beginPath();ctx.rect(3,3,W-6,H-6);stroke('#FF8A00',6)}
  if(S.slow>0){ctx.beginPath();ctx.rect(9,9,W-18,H-18);stroke(SKY,6)}
  if(S.mode!=='demo'&&!calm&&S.cd>2.65)dropTag();
}

let acc=0;
function loop(t){
  let dt=Math.min(.05,(t-last)/1000||0);last=t;
  const run=()=>S.mode==='play'||S.mode==='demo';
  if(S.mode==='play'&&S.slow>0){S.slow-=dt;dt*=.45;if(S.slow<=0)hud()}
  if(run()){
    // the countdown runs on the real clock and never steps the simulation, so replays don't see it
    if(S.mode==='play'&&S.cd>0){const n=Math.ceil(S.cd);S.cd-=dt;if(Math.ceil(S.cd)<n)beep(S.cd>0?660:990,.12)}
    else{
      phase+=dt*S.L.v*.6*(S.fast?1.4:1);
      // whole fixed steps only, so the server can replay the shift tick for tick
      if(RM&&RM.side&&S.bare==='coop')follow(dt);else for(acc+=dt;acc>=DT&&run();acc-=DT)step(DT);
      if(CH&&CH.tl&&S.mode!=='demo'){const g=CH.gi;while(CH.gi<CH.tl.length&&CH.tl[CH.gi][0]<=S.tick)CH.gi++;if(CH.gi!==g)hud()}
      if(S.mode==='play'){S.annLast+=dt;if((S.annNext-=dt)<=0){S.annNext=35+Math.random()*25;ambient()}}
    }
    rmTick();
    if(banT>0){banT-=dt;if(banT<=0)ban.classList.add('old')}
  }
  cdTick();
  if(!document.body.classList.contains('home'))draw();requestAnimationFrame(loop);
}

const ro=new ResizeObserver(()=>fit(false));ro.observe(board);ro.observe(document.querySelector('.hud'));
addEventListener('resize',()=>fit(false));
window.claude?.hot?.snapshot?.(()=>P);
const start=d=>{load(d);lang=lang||P.lang||((navigator.language||'').toLowerCase().startsWith('tr')?'tr':'en');setup(DEMO);applyLang();intro();requestAnimationFrame(loop);
  // a challenge link (?c=code) goes straight to the challenge: play first, name after
  const code=new URLSearchParams(location.search).get('c');if(code){history.replaceState(null,'',location.pathname);chJoin(code)}setTimeout(()=>{const sp=$('splash');sp.classList.add('out');setTimeout(()=>sp.remove(),450)},calm?200:1350)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
