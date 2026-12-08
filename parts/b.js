/* Builds the whole shift up front: flights per chute with open/accept/close times, then the bag list.
   A flight stops receiving new bags T seconds before its cart leaves, T being the longest trip in either layout,
   so a correctly routed bag always makes its flight. */
function plan(L){
  const kinds=[];(function fl(t){Array.isArray(t)?(fl(t[0]),fl(t[1])):kinds.push(t)})(L.tree);
  const T=Math.max(geo(L,false).maxPath,geo(L,true).maxPath)/L.v+1.5;
  const sinks=kinds.map(k=>({sp:k===F?0:k,sched:[],cnt:0,fl:0,fc:'',last:undefined}));
  const fs=sinks.filter(g=>!g.sp);
  shuffle(fs.slice()).forEach((g,i)=>{let s=-1;for(let r=0;r<L.rot;r++){const acc=Math.max(s,0)+L.acc*(r?1:.55+.45*(i+1)/fs.length);g.sched.push({k:sinks.indexOf(g),start:s,acc,end:acc+T,no:'YZ'+(100+rnd(900)),cnt:0});s=acc+T+3}});
  const all=fs.flatMap(g=>g.sched).sort((a,b)=>a.start-b.start),ds=shuffle(DEST.filter(d=>d[1]!==L.n));
  all.forEach((f,i)=>{
    const g=sinks[f.k],pv=g.sched[g.sched.indexOf(f)-1],used=all.filter(o=>o.col&&o.end>f.start).map(o=>o.col);
    if(pv)used.push(pv.col);
    const free=COLS.filter(c=>!used.includes(c)),pool=free.length?free:COLS;
    f.col=pool[rnd(pool.length)];[f.c,f.n,f.en]=ds[i%ds.length];
  });
  const hasX=kinds.includes(X),hasO=kinds.includes(O),tEnd=Math.max(...all.map(f=>f.acc)),bags=[];
  for(let t=1.2;t<=tEnd;t+=L.gap*(!L.wave?1:t%L.wave<L.wave*.4?.6:1.25)){
    const open=all.filter(f=>f.start<=t&&t<=f.acc);if(!open.length)continue;
    const big=hasO&&rand()<L.big;
    bags.push({t,f:open[rnd(open.length)],big,sus:!big&&hasX&&rand()<L.sus,rush:!big&&rand()<L.rush,nr:!big&&rand()<L.nr,desk:rnd(L.desks),k:rnd(3),lc:rnd(LUG.length)});
  }
  return{sinks,bags,all};
}
const cur=g=>g.sched.find(f=>S.time>=f.start&&S.time<f.end);

function setup(L){
  S.L=L;const pl=plan(L);S.sinks=pl.sinks;S.plan=pl.bags;S.si=0;S.time=0;S.min=-1;S.bags=[];S.wrong=0;S.ok=0;S.combo=0;S.floats=[];S.scan={t:0,bad:0};S.flt=null;S.ft=L.fault;S.slow=0;S.slowN=2;
  fit(true);S.sw=G.nd.map(()=>rnd(2));
}

function beep(f,d,type){
  if(P.muted)return;
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}
}

function at(e,t){
  let s=t*e.len;
  for(let k=0;k<e.seg.length;k++){
    if(s<=e.seg[k]||k===e.seg.length-1){const a=e.pts[k],b=e.pts[k+1],f=e.seg[k]?Math.min(1,s/e.seg[k]):0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
    s-=e.seg[k];
  }
  return e.pts[e.pts.length-1];
}
const edgeOf=b=>b.desk>=0?G.desks[b.desk]:G.nd[b.node].edge;
const active=i=>{const p=G.nd[G.nd[i].par];return p.kids[S.sw[G.nd[i].par]]===i};
const want=b=>b.fl?X:b.big?O:0;

function route(n,b){
  const w=want(b),k=w?S.sinks.findIndex(g=>g.sp===w):b.f.k;let m=G.leaves[k];
  while(m>0&&G.nd[m].par!==n)m=G.nd[m].par;
  if(m>0)S.sw[n]=G.nd[n].kids.indexOf(m);
}

function step(dt){
  const L=S.L,play=S.mode==='play';S.time+=dt;phase+=dt*L.v*.6;
  const m=Math.floor(S.time);if(m!==S.min){S.min=m;$('hCl').textContent=clock(S.time)}
  while(S.si<S.plan.length&&S.plan[S.si].t<=S.time){const q=S.plan[S.si++];S.bags.push({f:q.f,sus:q.sus,big:q.big,rush:q.rush,nr:q.nr,lc:q.lc,k:q.k,desk:q.desk,node:0,t:0,fl:0,sc:0,hold:(G.deskMax-G.desks[q.desk].len)/L.v});hud()}
  for(let i=S.bags.length-1;i>=0;i--){
    const b=S.bags[i];if(b.hold>0){b.hold-=dt;continue}
    let e=edgeOf(b);b.t+=dt*L.v/e.len;
    if(b.desk>=0&&!b.sc&&(1-b.t)*e.len<=G.scanD){b.sc=1;b.fl=b.sus?1:0;S.scan={t:.7,bad:b.sus};if(b.sus&&play){beep(980,.09,'square');setTimeout(()=>beep(980,.09,'square'),130)}}
    while(b.t>=1){
      const over=(b.t-1)*e.len,n=b.node,o=G.nd[n];
      if(o.kids){if(S.mode==='demo')route(n,b);b.desk=-1;b.node=o.kids[S.sw[n]];e=G.nd[b.node].edge;b.t=over/e.len}
      else{S.bags.splice(i,1);deliver(b,o.leaf);break}
    }
  }
  S.sinks.forEach((g,k)=>{
    if(g.fl>0)g.fl-=dt;if(g.sp)return;
    const c=cur(g);if(c===g.last)return;
    if(play){if(c&&c.start>0){banner(t('bGate',k+1,c.no,nm(c)));if(S.annLast>15)announce('aOpen',c.no,nm(c),k+1);else beep(880,.12)}else if(!c)beep(330,.15)}
    g.last=c;
  });
  if(play){S.annLast+=dt;if((S.annNext-=dt)<=0){S.annNext=35+Math.random()*25;ambient()}}
  if(play&&L.fault){
    if(S.flt){if(S.flt.r>=0&&(S.flt.r+=dt)>=1){S.flt=null;beep(700,.1)}}
    else if((S.ft-=dt)<=0){S.ft=L.fault*(.7+rand()*.6);const n=G.sw[rnd(G.sw.length)];S.flt={n,r:-1};banner(t('bFault',G.sw.indexOf(n)+1));beep(200,.25,'sawtooth')}
  }
  if(S.scan.t>0)S.scan.t-=dt;
  S.floats=S.floats.filter(f=>(f.t+=dt)<1);
  if(S.si>=S.plan.length&&!S.bags.length){if(S.mode==='play')levelDone();else if(S.mode==='demo')setup(DEMO)}
}

function deliver(b,k){
  const g=S.sinks[k],n=G.nd[G.leaves[k]],fx=G.pt?n.x:n.x+40,fy=G.pt?n.y+20:n.y-2,f=g.sp?null:cur(g),w=want(b);
  const ok=w?g.sp===w:!g.sp&&f===b.f;
  if(S.mode==='demo'){if(ok)(f||g).cnt++;g.fl=.35;g.fc='#3ddc84';return}
  if(S.mode!=='play')return;
  if(ok){
    S.combo++;S.ok++;(f||g).cnt++;const p=(w?20:10)*(b.rush?2:1)*(1+Math.floor(S.combo/5));
    S.score+=p;g.fl=.45;g.fc='#3ddc84';S.floats.push({x:fx,y:fy,s:'+'+p,c:b.rush?'#ffd200':'#5cf29b',t:0});beep(620+Math.min(S.combo,10)*40,.12);
  }else{
    S.combo=0;S.wrong++;S.lives--;g.fl=.6;g.fc='#ff4d4d';
    S.floats.push({x:fx,y:fy,s:t(b.fl?'fBreach':b.big?'fBig':g.sp?'fBelt':f?'fFlight':'fCart'),c:'#ff7a7a',t:0});beep(150,.3,'sawtooth');
    if(S.lives<=0)gameOver();
  }
  hud();
}

function banner(s,sec){ban.textContent=s;ban.classList.remove('old');banT=sec||4}
function show(html,wide,again){redraw=again||null;document.body.classList.toggle('home',S.mode==='demo');ban.classList.add('old');banT=0;card.className=wide?'card wide':'card';card.innerHTML=html;ov.hidden=false;const b=card.querySelector('button:not(:disabled)');if(b)b.focus({preventScroll:true})}
const lvBtn=(i,cls)=>`<button class="${cls}" data-lv="${i}" type="button">${t('lvBtn',i+1,nm(LV[i]))}</button>`;
const actBtn=(act,cls,label)=>`<button class="${cls}" data-act="${act}" type="button">${label}</button>`;

function levelDone(){
  S.mode='done';const L=S.L,tot=S.plan.length,perfect=S.wrong===0,st=perfect?3:S.wrong<=2?2:1;
  if(perfect)S.score+=50;
  const head=h=>`<h2>${h}</h2><div class="stars" aria-label="${t('starsAria',st)}">${starHtml(st)}</div><p>${t('doneP',tot,S.ok,Math.round(S.ok/tot*100))}${perfect?t('perfect'):''}</p>`;
  beep(523,.12);setTimeout(()=>beep(784,.2),130);
  const i=S.li,nx=LV[i+1];
  P.st[L.n]=Math.max(stars(i),st);P.best[L.n]=Math.max(best(i),S.score);save();hud();
  show(`${head(t('doneH',nm(L)))}
  <p>${nx?`<b>${t('nextUp',nm(nx))}</b> ${nx.tip[lang==='tr'?0:1]}`:`<b>${t('allDone')}</b> ${t('allDone2')}`}</p>
  <div class="row">${nx?lvBtn(i+1,'go'):''}${actBtn('levels','alt',t('levels'))}</div>
  <p class="small">${t('doneScore',S.score,total())}</p>${nx?'':badge()}`);
}
function gameOver(){S.mode='over';gameOverCard()}
function gameOverCard(){
  show(`<h2>${t('overH')}</h2><p>${t('overP',nm(S.L),S.ok)}</p>
  <div class="row"><button class="go" data-lv="${S.li}" type="button">${t('retry')}</button>${actBtn('levels','alt',t('levels'))}</div>`,false,gameOverCard);
}
// home: a full-screen airport scene; sub-screens (levels, help, settings, about) open as cards above it
function intro(){
  redraw=intro;ov.hidden=true;document.body.classList.add('home');$('home').classList.remove('go');
  const i=nextLv(),st=LV.reduce((a,l,k)=>a+stars(k),0),hb='hb2';
  $('hStats').innerHTML=st?t('homeStatsH',total(),st,LV.length*3,`${i+1} · ${nm(LV[i])}`):t('sub');
  // one main button: New game for a first-time player, Continue once any shift is done
  $('hNav').innerHTML=`<button class="go" data-lv="${st?i:0}" type="button">${t(st?'contBtn':'newGame')}</button>`
    +[['levels','levels'],['help','help'],['settings','settings'],['about','about']].map(([a,k])=>actBtn(a,hb,t(k))).join('');
  $('hBadge').textContent=t('homeBadge');$('hLang').textContent=lang==='tr'?'EN':'TR';$('hLang').setAttribute('aria-label',t('langAria'));
  const f=$('hNav').querySelector('button');if(f)f.focus({preventScroll:true});
}
// on the home screen Settings takes the place of the menu buttons; in a shift it is a card
function settingsCard(){
  if(S.mode==='demo'){intro();redraw=settingsCard;$('hNav').innerHTML=(OPTS()+actBtn('intro','go',t('back'))).replaceAll('class="alt"','class="hb2"');return}
  show(`<div class="mc"><h2>${t('settings')}</h2><div class="mstack">${OPTS()}${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div></div>`,false,settingsCard)}
// from the home screen, starting a shift first zooms the camera into the belt loader
// short YAZ loading bar between screens; the screen swaps under it halfway
function hop(go){
  if(calm)return go();
  const h=$('hop');h.hidden=false;// display:none→grid restarts the cell animation

  h.classList.remove('out');setTimeout(go,300);setTimeout(()=>h.classList.add('out'),560);setTimeout(()=>{h.hidden=true},720);
}
function fromHome(go){
  const h=$('home');
  if(!document.body.classList.contains('home')||calm||h.classList.contains('go'))return go();
  const r=$('ramp').getBoundingClientRect(),sc=h.querySelector('.scene').getBoundingClientRect();
  h.querySelector('.scene').style.transformOrigin=`${r.left+r.width*.62-sc.left}px ${r.top+r.height*.35-sc.top}px`;
  hush();chime();h.classList.add('go');setTimeout(go,950);
}
function levels(){
  const nx=nextLv(),open=k=>k===0||stars(k-1)>0||stars(k)>0,tot=LV.reduce((a,l,k)=>a+stars(k),0);
  show(`<h2>${t('pickH')}</h2><div class="lvs">${LV.map((l,k)=>`<button class="lvb${k===nx&&open(k)?' next':''}" data-lv="${k}" type="button"${open(k)?'':` disabled aria-label="${t('lockedAria',nm(l))}"`}><b>${k+1}</b><span>${nm(l)}</span>${open(k)?'<i>'+starHtml(stars(k))+'</i>':`<i class="lk"><svg class="lki" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="1" y="6" width="10" height="8" rx="1.5" fill="currentColor"/></svg></i>`}</button>`).join('')}</div>
  <p class="small">${t('pickInfo',total(),tot,LV.length*3)}</p>
  <div class="row">${actBtn('home','alt',t('home'))}<button class="alt" data-act="real" type="button" aria-pressed="${P.real}">${t('look',t(P.real?'lookReal':'lookCol'))}</button></div>`,true,levels);
}
function launch(L){
  S.score=0;S.lives=5;S.mode='play';document.body.classList.remove('home');S.annLast=99;S.annNext=14+Math.random()*10;setup(L);ov.hidden=true;hud();
}
function begin(i){
  S.li=i;S.base=total()-best(i);launch(LV[i]);
  banner(`${nm(LV[i])}: ${LV[i].tip[lang==='tr'?0:1]}`,6);
}
// one menu for pausing, leaving the shift and the settings; opens from the HUD at any time
const OPTS=()=>`${actBtn('lang','alt',t('langItem'))}<button class="alt" data-act="snd" type="button" aria-pressed="${!P.muted}">${t('snd',t(P.muted?'off':'on'))}</button><button class="alt" data-act="ann" type="button" aria-pressed="${P.ann}">${t('annItem',t(P.ann?'on':'off'))}</button><button class="alt" data-act="real" type="button" aria-pressed="${P.real}">${t('look',t(P.real?'lookReal':'lookCol'))}</button>`;
// pause menu: one stacked list in Furkan's order; toggles live in Settings
function menuCard(){
  const paused=S.mode==='pause';
  show(`<div class="mc"><h2>${t(paused?'pauseH':'menu')}</h2>${paused?`<p>${t('pauseP')}</p>`:''}
  <div class="mstack">${paused?actBtn('resume','go',t('resume'))+`<button class="alt" data-lv="${S.li}" type="button">${t('restart')}</button>`:''}${actBtn('levels',paused?'alt':'go',t(paused?'quit':'levels'))}${actBtn('home','alt',t('home'))}${actBtn('help','alt',t('help'))}${actBtn('settings','alt',t('settings'))}${actBtn('about','alt',t('about'))}</div>
  <p class="mbadge"><span class="yaz">${t('homeBadge')}</span></p></div>`,false,menuCard);
}
function helpCard(){show(`<h2>${t('help')}</h2><ul>${RULES[lang].map(r=>`<li>${r}</li>`).join('')}</ul><div class="row">${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div>`,true,helpCard)}
function aboutCard(){show(`<h2>${t('about')}</h2><p class="atag"><b>Ramp: Airport</b><br>${t('aboutTag')}</p><p>${t('aboutLead')}</p><p>${t('series')}</p>
  <dl class="about"><dt>${t('by')}</dt><dd>${AUTHOR}</dd>${REDDIT?`<dt>Reddit</dt><dd><a href="https://www.reddit.com/user/${REDDIT}" target="_blank" rel="noopener">u/${REDDIT}</a></dd>`:''}${LINKEDIN?`<dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/${LINKEDIN}/" target="_blank" rel="noopener">linkedin.com/in/${LINKEDIN}</a></dd>`:''}${GITHUB?`<dt>GitHub</dt><dd><a href="https://github.com/${GITHUB}" target="_blank" rel="noopener">github.com/${GITHUB}</a></dd>`:''}<dt>YAZ Games</dt><dd><a href="https://github.com/YAZ-Games" target="_blank" rel="noopener">github.com/YAZ-Games</a></dd></dl>
  <p class="small">${t('privacy')}</p><p class="small">${t('thanks')} ${t('fbLine')}</p><p class="small">${t('rights')}</p>
  <div class="row">${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div><div class="alogo">${LOGO}</div>`,false,aboutCard)}
const onScreen=()=>redraw&&(!ov.hidden||document.body.classList.contains('home'));
function toggleMute(){P.muted=!P.muted;save();if(P.muted)hush();if(onScreen())redraw()}
// airport announcements: a three-note chime, then the line read aloud in the game's language when the device has such a voice
const tts=window.speechSynthesis;
function hush(){try{tts&&tts.cancel()}catch(e){}}
function chime(){[784,659,523].forEach((f,i)=>setTimeout(()=>beep(f,.9),i*420))}
function announce(key,...a){
  if(P.muted||!P.ann||S.mode!=='play')return;
  S.annLast=0;chime();
  const v=tts&&tts.getVoices().find(x=>x.lang.toLowerCase().startsWith(lang));
  if(!v)return;
  setTimeout(()=>{if(S.mode!=='play'||P.muted)return;try{const u=new SpeechSynthesisUtterance(t(key,...a));u.voice=v;u.lang=v.lang;u.rate=.95;u.volume=.8;tts.cancel();tts.speak(u)}catch(e){}},1400);
}
function ambient(){
  const open=S.sinks.map((g,k)=>[cur(g),k]).filter(([f])=>f&&f.start<=S.time),late=open.filter(([f])=>S.time>f.acc-6);
  if(late.length){const [f,k]=late[0];announce('aLast',f.no,nm(f),k+1)}
  else if(open.length&&Math.random()<.6){const [f,k]=open[Math.random()*open.length|0];announce('aOpen',f.no,nm(f),k+1)}
  else announce('aBag');
}
function pause(){
  if(S.mode==='play'){S.mode='pause';hush();menuCard()}
  else if(S.mode==='pause'){S.mode='play';ov.hidden=true}
}
function slowDown(){
  if(S.mode!=='play'||!S.slowN||S.slow>0)return;
  S.slowN--;S.slow=5;banner(t('bSlow'));beep(260,.2);hud();
}

const onAct=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  beep(440,.05);
  const a=b.dataset.act;
  if(b.dataset.lv){const i=+b.dataset.lv;document.body.classList.contains('home')?fromHome(()=>begin(i)):hop(()=>begin(i))}
  else if(a==='levels')hop(levels);
  else if(a==='real'){P.real=!P.real;save();if(redraw)redraw()}
  else if(a==='snd')toggleMute();
  else if(a==='ann'){P.ann=!P.ann;save();if(!P.ann)hush();if(redraw)redraw()}
  else if(a==='about')hop(aboutCard);
  else if(a==='settings')hop(settingsCard);
  else if(a==='lang')toggleLang();
  else if(a==='home')hop(goHome);
  else if(a==='intro')hop(intro);
  else if(a==='help')hop(helpCard);
  else if(a==='menu')hop(menuCard);
  else if(a==='resume')pause();
};
card.addEventListener('click',onAct);$('home').addEventListener('click',onAct);
$('bPause').addEventListener('click',()=>{if(S.mode==='play'||S.mode==='pause')pause();else if(redraw===menuCard||redraw===helpCard)intro();else menuCard()});
$('bSlow').addEventListener('click',slowDown);
// back to the start card; a running shift is dropped, like leaving it
function goHome(){hush();S.mode='demo';S.lives=5;S.combo=0;setup(DEMO);hud();intro()}
function toggleLang(){lang=lang==='tr'?'en':'tr';try{localStorage.setItem('lang',lang)}catch(e){}applyLang();if(onScreen())redraw()}
$('bLang').addEventListener('click',toggleLang);

function applyLang(){
  document.documentElement.lang=lang;document.title=t('title');
  document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});
  $('keys').innerHTML=t('keys');cv.setAttribute('aria-label',t('aria'));$('hQw').setAttribute('aria-label',t('queueAria'));
  $('bLang').textContent=lang==='tr'?'EN':'TR';$('bLang').setAttribute('aria-label',t('langAria'));
  hud();
}
function hud(){
  const demo=S.mode==='demo',i=demo?nextLv():S.li;
  $('hLv').textContent=`${i+1} · ${nm(LV[i])}`;
  $('hSc').textContent=demo?total():S.base+S.score;
  $('hCb').textContent='×'+(1+Math.floor(S.combo/5));
  $('hBg').textContent=demo?'0':`${S.si}/${S.plan.length}`;
  $('hLf').innerHTML=[0,1,2,3,4].map(k=>`<i class="${k<S.lives?'':'off'}"></i>`).join('');
  $('hQ').innerHTML=demo?'':(S.plan.slice(S.si,S.si+3).map(q=>`<span class="chip" data-c="${q.big?BIGCOL:q.nr?'#7b808a':q.f.col}">${q.big?t('bulky'):q.nr?'???':q.f.c}</span>`).join('')||`<span class="qlab">${t('done')}</span>`);
  // set through the style object, which works even where a strict content policy ignores inline style attributes
  for(const c of $('hQ').querySelectorAll('.chip'))c.style.background=c.dataset.c;
  $('bSlow').textContent=`${t('slow')} ×${demo?2:S.slowN}`;$('bSlow').disabled=S.mode!=='play'||!S.slowN||S.slow>0;
}

function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*G.W,(e.clientY-r.top)/r.height*G.H]}
function hit(p){let best=-1,bd=G.sr+18/Math.min(1,cv.clientWidth/G.W);for(const n of G.sw){const d=Math.hypot(G.nd[n].x-p[0],G.nd[n].y-p[1]);if(d<bd){bd=d;best=n}}return best}
function toggle(n){
  const f=S.flt;
  if(f&&f.n===n){if(f.r<0){f.r=0;beep(300,.08,'square')}return}
  S.sw[n]^=1;beep(520,.04,'square');
}
cv.addEventListener('pointerdown',e=>{if(S.mode!=='play')return;const n=hit(pos(e));if(n>=0){toggle(n);e.preventDefault()}});
cv.addEventListener('pointermove',e=>{const n=S.mode==='play'?hit(pos(e)):-1;S.hover=n;cv.style.cursor=n>=0?'pointer':'default'});
cv.addEventListener('pointerleave',()=>{S.hover=-1});
// leaving the tab or the window pauses the shift instead of letting bags pile up
addEventListener('blur',()=>{if(S.mode==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.mode==='play')pause()});
addEventListener('keydown',e=>{
  if(e.target.closest&&e.target.closest('button')&&(e.key===' '||e.key==='Enter'))return;
  const k=e.key.toLowerCase();
  if(k===' '||k==='p'||k==='escape'){if(S.mode==='play'||S.mode==='pause'){e.preventDefault();pause()}}
  else if(k==='m')toggleMute();
  else if(k==='y')slowDown();
  else if(S.mode==='play'&&/^[1-9]$/.test(k)){const n=G.sw[+k-1];if(n!==undefined)toggle(n)}
});

/* drawing */
