function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function tx(s,x,y,size,col,wt,al,mw){ctx.font=`${wt||700} ${size}px "Barlow Condensed",Barlow,sans-serif`;ctx.fillStyle=col;ctx.textAlign=al||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y,mw)}
function stripes(x,y,w,h){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle='#ffd200';ctx.fillRect(x,y,w,h);ctx.fillStyle='#111';for(let k=-h;k<w+h;k+=14){ctx.beginPath();ctx.moveTo(x+k,y+h);ctx.lineTo(x+k+7,y+h);ctx.lineTo(x+k+7+h,y);ctx.lineTo(x+k+h,y);ctx.fill()}ctx.restore()}
function belt(e,on){
  ctx.beginPath();ctx.moveTo(e.pts[0][0],e.pts[0][1]);for(let k=1;k<e.pts.length;k++)ctx.lineTo(e.pts[k][0],e.pts[k][1]);
  ctx.setLineDash([]);ctx.strokeStyle=e.q?(on?'#a66bff':'#5b3f8a'):on?'#8d949e':'#4a4e56';ctx.lineWidth=G.belt+6;ctx.stroke(); // purple rails: a quick belt
  ctx.strokeStyle=on?'#1b1d21':'#25272c';ctx.lineWidth=G.belt;ctx.stroke();
  if(on){ctx.setLineDash([2,10]);ctx.lineDashOffset=calm?0:-phase*(e.q||1);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=G.belt-6;ctx.stroke();ctx.setLineDash([])}
}

function drawBag(b,x,y){
  if(b.gift){const s=G.bh*1.05,l=x-s/2,tp=y-s/2;
    rr(l+2,tp+4,s,s,4);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
    rr(l,tp,s,s,4);ctx.fillStyle=b.k===1?'#1f8a4c':'#d62828';ctx.fill();
    ctx.fillStyle='#ffd200';ctx.fillRect(x-2.5,tp,5,s);ctx.fillRect(l,y-2.5,s,5);
    ctx.beginPath();ctx.ellipse(x-5,tp-2,5,3.5,-.5,0,7);ctx.ellipse(x+5,tp-2,5,3.5,.5,0,7);ctx.fill();return}
  // pet carrier: a box with a barred door and a handle
  if(b.pet){const w=G.bw*1.1,h=G.bh*1.05,l=x-w/2,tp=y-h/2;
    rr(l+2,tp+4,w,h,6);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
    ctx.strokeStyle='#0b0c0e';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-7,tp+1);ctx.lineTo(x-7,tp-5);ctx.lineTo(x+7,tp-5);ctx.lineTo(x+7,tp+1);ctx.stroke();
    rr(l,tp,w,h,6);ctx.fillStyle=PETCOL;ctx.fill();
    rr(x-w*.3,tp+4,w*.6,h-8,3);ctx.fillStyle='#10261f';ctx.fill();
    ctx.fillStyle='#e9f2ee';for(const k of[-1,0,1])ctx.fillRect(x+k*w*.15-1,tp+4,2,h-8);
    return}
  const big=b.big,w=G.bw*(big?1.45:1),h=G.bh*(big?.7:1),l=x-w/2,tp=y-h/2,r=big||b.k===1?h/2:5,real=P.real&&!big,unk=b.nr&&!b.sc,code=big?t('bulky'):unk?'???':b.f.c;
  rr(l+2,tp+4,w,h,r);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
  if(!big&&b.k!==1){ctx.strokeStyle='#0b0c0e';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-6,tp+1);ctx.lineTo(x-6,tp-5);ctx.lineTo(x+6,tp-5);ctx.lineTo(x+6,tp+1);ctx.stroke()}
  rr(l,tp,w,h,r);ctx.fillStyle=big?BIGCOL:real?LUG[b.lc]:unk?'#7b808a':b.f.col;ctx.fill();
  ctx.save();rr(l,tp,w,h,r);ctx.clip();ctx.fillStyle='rgba(0,0,0,.22)';
  if(big||b.k===1){ctx.fillRect(l+7,tp,4,h);ctx.fillRect(l+w-11,tp,4,h)}
  else if(b.k===0){ctx.fillRect(l+5,tp,2,h);ctx.fillRect(l+w-7,tp,2,h)}
  else ctx.fillRect(l,tp+h-6,w,6);
  ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(l,tp,w,3);ctx.restore();
  rr(l,tp,w,h,r);ctx.lineWidth=b.rush?2.5:1.5;ctx.strokeStyle=b.rush?'#ffd200':real?'rgba(255,255,255,.4)':'rgba(0,0,0,.5)';ctx.stroke();
  if(real){const tw=w-8,th=15;rr(x-tw/2,y-th/2,tw,th,3);ctx.fillStyle=unk?'#e9e9e4':b.f.col;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#fff';ctx.stroke();tx(code,x,y+1,12,unk?'#111':'#fff',800)}
  else{tx(code,x,y+1,big?12:G.pt?13:15,'#fff',800);ctx.fillStyle=b.rush?'#ffd200':'#f4f4f0';ctx.fillRect(l+w-5,tp-4,6,9)}
  if(b.fl){
    rr(l-3,tp-3,w+6,h+6,r+3);ctx.lineWidth=3;ctx.strokeStyle=Math.floor(S.time*6)%2?'#ff3b30':'#fff';ctx.stroke();
    ctx.beginPath();ctx.arc(l,tp,8,0,7);ctx.fillStyle='#ff3b30';ctx.fill();tx('!',l,tp+1,13,'#fff',800);
  }
}

// a paw print in white
function paw(cx,cy,s){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,cy+s*.3,s*.5,s*.4,0,0,7);ctx.fill();for(const[dx,dy]of[[-.55,-.2],[-.2,-.55],[.2,-.55],[.55,-.2]]){ctx.beginPath();ctx.arc(cx+dx*s,cy+dy*s,s*.2,0,7);ctx.fill()}}
// Santa's sleigh in white: a seat with a high back on a runner that curls up at the front
function sleigh(cx,cy,s){
  ctx.fillStyle='#fff';rr(cx-s,cy-s*.45,s*1.7,s*.75,s*.2);ctx.fill();rr(cx-s,cy-s,s*.5,s*.7,s*.15);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,s*.16);ctx.beginPath();ctx.moveTo(cx-s*1.1,cy+s*.65);ctx.lineTo(cx+s*.85,cy+s*.65);ctx.quadraticCurveTo(cx+s*1.3,cy+s*.65,cx+s*1.2,cy+s*.15);ctx.stroke();
  ctx.lineWidth=Math.max(1.5,s*.1);ctx.beginPath();ctx.moveTo(cx-s*.6,cy+s*.3);ctx.lineTo(cx-s*.6,cy+s*.65);ctx.moveTo(cx+s*.4,cy+s*.3);ctx.lineTo(cx+s*.4,cy+s*.65);ctx.stroke();
}
function drawSink(k){
  const g=S.sinks[k],n=G.nd[G.leaves[k]],P=G.pt;let x,y,w,h;
  if(P){w=Math.min(84,G.sp*.86);h=G.H-10-n.y;x=n.x-w/2;y=n.y}else{h=Math.min(92,G.sp*.84);w=G.W-12-n.x;x=n.x;y=n.y-h/2}
  ctx.setLineDash([7,6]);rr(x,y,w,h,7);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,0,.3)';ctx.stroke();ctx.setLineDash([]);
  let f=g.sp?g:cur(g),off=0;
  if(!g.sp){if(f)off=1-Math.min(1,(S.time-f.start)/.5);else if(f=g.sched.find(o=>S.time>=o.end&&S.time<o.end+.8))off=(S.time-f.end)/.8}
  if(!f){tx(t('empty'),x+w/2,y+h/2,14,'#8b8e96',600);return}
  ctx.save();ctx.translate(P?0:off*(w+30),P?off*(h+30):0);
  ctx.fillStyle='#0b0c0e';
  if(P){for(const yy of[y+14,y+h-26]){ctx.fillRect(x-4,yy,4,12);ctx.fillRect(x+w,yy,4,12)}ctx.fillRect(x+w/2-2,y+h,4,8)}
  else{for(const xx of[x+14,x+w-26]){ctx.fillRect(xx,y-4,12,4);ctx.fillRect(xx,y+h,12,4)}ctx.fillRect(x+w,y+h/2-2,8,4)}
  rr(x,y,w,h,7);ctx.fillStyle='#17191c';ctx.fill();
  const bw=P?w:Math.min(64,w*.42),bh=P?40:h,cx=x+bw/2,cy=y+bh/2,small=P&&w<56;
  ctx.save();rr(x,y,w,h,7);ctx.clip();
  if(g.sp===X)stripes(x,y,bw,bh);else{ctx.fillStyle=g.sp===N?'#c62828':g.sp===A?PETCOL:g.sp?BIGCOL:f.col;ctx.fillRect(x,y,bw,bh)}
  ctx.restore();
  if(g.sp===X){const pw=small?22:Math.min(58,bw-4);ctx.fillStyle='#111';rr(cx-pw/2,cy-10,pw,20,4);ctx.fill();tx(small?'!':t('ctrl'),cx,cy+1,small?16:13,'#ffd200',800,'center',pw-4)}
  else if(g.sp===N)sleigh(cx,cy,Math.min(bw,bh)*.26);
  else if(g.sp===A)paw(cx,cy,Math.min(bw,bh)*.28);
  else tx(g.sp?t('bulky'):f.c,cx,cy+1,g.sp?(small?13:16):P?(small?16:19):(h>=70?25:22),'#fff',800,'center',bw-4);
  const left=g.sp?0:Math.max(0,(f.end-S.time)/(f.end-Math.max(f.start,0))),lastCall=!g.sp&&S.time>f.acc;
  const bar=(bx,by,bl)=>{if(g.sp)return;ctx.fillStyle='#34373d';ctx.fillRect(bx,by,bl,4);ctx.fillStyle=lastCall?(Math.floor(S.time*4)%2?'#ffd200':'#7a6500'):'#e9e9e4';ctx.fillRect(bx,by,bl*left,4)};
  if(P){
    tx(g.sp===X?t('srch'):g.sp===N?t('gifts'):g.sp===A?t('pets'):g.sp?t('blk'):clock(f.end),n.x,y+bh+16,14,'#c9cbd0',600,'center',w-4);bar(x+5,y+bh+28,w-10);
    tx(String(f.cnt),n.x,y+bh+50,22,'#f3f3f1',700);if(h>=bh+86)tx(t('bagsL'),n.x,y+bh+71,13,'#9a9ca2',600);
  }else{
    const lx=x+bw+9,mw=x+w-lx-7;
    ctx.font='600 15px Barlow,sans-serif';ctx.fillStyle='#ececE6';ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.fillText(g.sp?t(g.sp===X?'ctrlRoom':g.sp===N?'santa':g.sp===A?'petRoom':'bulkyBelt'):nm(f),lx,y+h/2-(g.sp?9:h<56?11:13),mw);
    ctx.font='600 13px Barlow,sans-serif';ctx.fillStyle='#a9abb0';
    ctx.fillText(g.sp?f.cnt+' '+t('bagsL'):mw<84?clock(f.end):`${f.no} · ${clock(f.end)}`,lx,y+h/2+(g.sp?10:h<56?5:6),mw);
    bar(lx,y+h-(h<56?8:10),mw);
  }
  let bc='#3a3d44',lw=2;if(g.fl>0){bc=g.fc;lw=4}
  rr(x,y,w,h,7);ctx.lineWidth=lw;ctx.strokeStyle=bc;ctx.stroke();
  ctx.restore();
}

function drawScan(){
  const[x,y]=G.scan,P=G.pt,a=P?24:32,c=P?32:30,w=P?c*2:a*2,h=P?a*2:c*2,l=x-w/2,t=y-h/2,m=G.belt/2+3;
  rr(l+3,t+5,w,h,6);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
  rr(l,t,w,h,6);ctx.fillStyle='#c3c8d0';ctx.fill();
  rr(l+5,t+5,w-10,h-10,4);ctx.fillStyle='#9ba2ac';ctx.fill();
  ctx.fillStyle='#121316';
  if(P){ctx.fillRect(x-m,t,m*2,5);ctx.fillRect(x-m,t+h-5,m*2,5)}else{ctx.fillRect(l,y-m,5,m*2);ctx.fillRect(l+w-5,y-m,5,m*2)}
  tx('X-RAY',x,y+1,13,'#15171a',800);
  ctx.beginPath();ctx.arc(l+w-11,t+11,5,0,7);ctx.fillStyle=S.scan.t>0?(S.scan.bad?'#ff3b30':'#3ddc84'):'#3f6b50';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#15171a';ctx.stroke();
}

function drawDesks(){
  const P=G.pt,ps=G.desks.map(e=>e.pts[0]);
  ps.forEach(([x,y],i)=>{
    const l=P?x-24:x-34,t=P?y-30:y-24,w=P?48:30,h=P?26:48;
    rr(l+2,t+3,w,h,5);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
    rr(l,t,w,h,5);ctx.fillStyle='#d9dbd6';ctx.fill();
    ctx.fillStyle='#ffd200';if(P)ctx.fillRect(l,t,w,5);else ctx.fillRect(l,t,5,h);
    tx(String(i+1),l+w/2+(P?0:2),t+h/2+(P?3:1),17,'#15171a',800);
  });
  // portrait: the label goes beside the desk row, on the roomier side; with three wide-set desks there's no room, and the numbered desks speak for themselves
  if(P){const right=G.W-ps[ps.length-1][0]>ps[0][0],room=(right?G.W-ps[ps.length-1][0]:ps[0][0])-24-14;if(room>=62)tx('Check-in',right?G.W-14:14,22,15,'#ffd200',700,right?'right':'left')}
  else tx('Check-in',14,ps[0][1]-38,15,'#ffd200',700,'left');
}

// Kış Yaması: flakes in board fractions, drifting with Math.random (the simulation never sees them)
const SNOW=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*1.8,v:.0004+Math.random()*.0007,d:Math.random()*6}));
function drawSnow(){
  ctx.fillStyle='rgba(255,255,255,.55)';
  for(const f of SNOW){
    if(!calm&&S.mode!=='pause'){f.y+=f.v;f.x+=Math.sin(f.d+=.02)*.0005;if(f.y>1){f.y=0;f.x=Math.random()}}
    ctx.beginPath();ctx.arc(f.x*G.W,f.y*G.H,f.r,0,7);ctx.fill();
  }
}
function draw(){
  if(!G)return;
  ctx.setTransform(scale,0,0,scale,0,0);
  const{W,H}=G,lf=G.nd[G.leaves[0]];
  ctx.fillStyle='#2f3237';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,.04)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=40;x<W;x+=40){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=40;y<H;y+=40){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
  ctx.fillStyle='#202226';if(G.pt)ctx.fillRect(0,lf.y-10,W,H);else ctx.fillRect(lf.x-10,0,W,H);
  ctx.fillStyle='rgba(255,210,0,.55)';if(G.pt)ctx.fillRect(0,lf.y-10,W,2);else ctx.fillRect(lf.x-10,0,2,H);
  if(S.bare==='coop'&&S.mode!=='demo'){ctx.lineWidth=6;ctx.strokeStyle=PC[S.turn];ctx.strokeRect(6,6,W-12,H-12)} // Co-op Bulut: the board wears the colour of whoever's turn it is, under the belts and desks
  ctx.lineJoin='round';ctx.lineCap='butt';
  G.desks.forEach(e=>belt(e,true));
  G.nd.map((o,i)=>i).filter(i=>i).sort((a,b)=>active(a)-active(b)).forEach(i=>belt(G.nd[i].edge,active(i)));
  drawDesks();
  for(let k=0;k<G.leaves.length;k++)drawSink(k);
  for(const b of S.bags){const p=at(edgeOf(b),Math.max(0,b.t));drawBag(b,p[0],p[1])}
  drawScan();
  G.sw.forEach((n,i)=>{
    const o=G.nd[n],x=o.x,y=o.y,r=G.sr,bad=S.flt&&S.flt.n===n;
    ctx.beginPath();ctx.arc(x,y+3,r,0,7);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=bad?'#ff3b30':S.sm>0&&n===S.smN?'#4da3ff':'#ffd200';ctx.fill();
    ctx.lineWidth=3;ctx.strokeStyle=S.hover===n||(bad&&Math.floor(S.time*5)%2)?'#fff':'#111';ctx.stroke();
    if(bad){tx('!',x,y+1,22,'#fff',800);if(S.flt.r>=0){ctx.beginPath();ctx.arc(x,y,r+5,-Math.PI/2,-Math.PI/2+S.flt.r*2*Math.PI);ctx.lineWidth=4;ctx.strokeStyle='#fff';ctx.stroke()}}
    else{
      const q=G.nd[o.kids[S.sw[n]]],dx=G.pt?Math.sign(q.x-x):0,dy=G.pt?0:Math.sign(q.y-y);
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));ctx.beginPath();ctx.moveTo(r*.66,0);ctx.lineTo(-r*.3,-r*.52);ctx.lineTo(-r*.08,0);ctx.lineTo(-r*.3,r*.52);ctx.closePath();ctx.fillStyle='#111';ctx.fill();ctx.restore();
    }
    if(!coarse&&S.mode!=='demo'){const kx=x+r*.9,ky=y-r*.9;ctx.beginPath();ctx.arc(kx,ky,8,0,7);ctx.fillStyle='#111';ctx.fill();tx(String(i+1),kx,ky+1,12,'#fff',700)}
  });
  for(const f of S.floats){
    const n=f.k>=0&&G.nd[G.leaves[f.k]],fx=Math.max(60,Math.min(W-60,n?G.pt?n.x:n.x+40:f.x)),fy=(n?G.pt?n.y+20:n.y-2:f.y)-f.t*34; // a chute's float sits by its cart
    ctx.globalAlpha=1-f.t;ctx.font='800 22px "Barlow Condensed",sans-serif';ctx.lineWidth=4;ctx.strokeStyle='#111';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText(f.s,fx,fy);tx(f.s,fx,fy,22,f.c,800);ctx.globalAlpha=1}
  drawSnow();
  if(S.fast&&S.mode!=='demo'){ctx.lineWidth=6;ctx.strokeStyle='rgba(255,140,0,.9)';ctx.strokeRect(3,3,W-6,H-6)}
  if(S.slow>0){ctx.lineWidth=6;ctx.strokeStyle='rgba(77,163,255,.8)';ctx.strokeRect(9,9,W-18,H-18)}
  if(S.mode!=='demo'&&S.cd>0){ctx.fillStyle='rgba(10,12,18,.45)';ctx.fillRect(0,0,W,H);tx(String(Math.ceil(S.cd)),W/2,H/2,Math.min(W,H)*.32,'#ffd200',800)}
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
