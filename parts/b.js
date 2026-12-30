

function beep(f,d,type){
  if(P.muted)return;
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}
}




function banner(s,sec){ban.textContent=s;ban.classList.remove('old');banT=sec||4}
function show(html,wide,again){redraw=again||null;document.body.classList.toggle('home',S.mode==='demo');ban.classList.add('old');banT=0;card.className=wide?'card wide':'card';card.innerHTML=html;ov.hidden=false;const b=card.querySelector('button:not(:disabled)');if(b)b.focus({preventScroll:true})}
const lvBtn=(i,cls)=>`<button class="${cls}" data-lv="${i}" type="button">${t('lvBtn',i+1,nm(LV[i]))}</button>`;
const actBtn=(act,cls,label)=>`<button class="${cls}" data-act="${act}" type="button">${label}</button>`;

function levelDone(){
  const L=S.L,tot=S.plan.length-S.skip,perfect=S.wrong===0,st=S.stars;
  const head=h=>`<h2>${h}</h2><div class="stars" aria-label="${t('starsAria',st)}">${starHtml(st)}</div><p>${t('doneP',tot,S.ok,Math.round(S.ok/tot*100))}${perfect?t('perfect'):''}</p>`;
  beep(523,.12);setTimeout(()=>beep(784,.2),130);
  const i=S.li,nx=LV[i+1];
  heart(-1);P.st[L.n]=Math.max(stars(i),st);if(!S.used)P.best[L.n]=Math.max(best(i),S.score);save();hud();
  show(`${head(t('doneH',nm(L)))}
  <p>${nx?`<b>${t('nextUp',nm(nx))}</b> ${nx.tip[lang==='tr'?0:1]}`:`<b>${t('allDone')}</b> ${t('allDone2')}`}</p>
  <div class="row">${nx?lvBtn(i+1,'go'):''}${actBtn('levels','alt',t('levels'))}${actBtn('shop','alt',t('market'))}${actBtn('share','alt',t('share'))}${actBtn('home','alt',t('home'))}</div>
  <p class="small">${t('doneScore',S.score,total())} · ${t('primPlus',S.score)}</p><p class="small" id="net">${S.loc?'':t(S.run||S.fly?'saving':'notSaved')}</p>${nx?'':badge()}`);
  settle();
}
// prim and items: the server settles a named player's shift by replaying it (through the send queue, net.js), a nameless player's stay in this browser
function settle(){
  const run=S.run||S.fly&&S.fly.run,done=S.mode==='done';S.run=S.fly=null;
  if(S.loc){P.prim+=done?S.score:0;P.inv={...S.have};save()}
  else if(run)queue(run,S.log,done&&!S.used);
}
// a nameless player's wallet is in this browser; a named one's comes from the server (null until it answers)
let SHOP=null,shopErr=false;
const wallet=()=>ME?SHOP:{prim:P.prim,inv:P.inv};
function shopCard(){
  const w=wallet();
  show(`<h2>${t('market')}</h2><p>${w?t('shopPrim',w.prim):t(shopErr?'shopOff':'wait')}</p>${w?`<div class="shop">${ITEMS.map(([id,pr,n])=>{const no=w.prim<pr;return`<div class="it${no?' poor':''}"><div><b>${itN(id)}</b><span>${itD(id)}</span><i>${t('owned',w.inv[id]|0)}</i></div><button class="go" data-buy="${id}" type="button"${no?' disabled':''}>${t('price',pr)}${n>1?' · '+t('pack',n):''}</button></div>`}).join('')}</div>`:''}
  <p class="small">${t('shopP')}${ME?'':' '+t('shopAnon')}</p><div class="row">${actBtn(S.mode==='demo'?'intro':'levels','alt',t('back'))}</div>`,true,shopCard);
}
function openShop(){shopErr=false;shopCard();if(ME)post('shop',{token:ME.token}).then(r=>{if(r.inv)SHOP=r;else shopErr=true},()=>{shopErr=true}).then(()=>{if(redraw===shopCard)shopCard()})}
function buy(id){
  const[,pr,n]=ITEMS.find(i=>i[0]===id),ok=()=>{beep(784,.15);if(redraw===shopCard)shopCard()};
  if(!ME){if(P.prim<pr)return;P.prim-=pr;P.inv[id]=(P.inv[id]|0)+n;save();return ok()}
  post('shop',{token:ME.token,buy:id}).then(r=>{if(r.inv){SHOP=r;ok()}},()=>{});
}
// Sharing: a story-sized picture of the player's career for Instagram and WhatsApp, and the game's link for LinkedIn
const GAME='https://ramp-airport.yazgames.app';
const API=(location.protocol==='capacitor:'?GAME:'')+'/api/'; // the iOS app's page is capacitor://localhost; the web game asks its own site
let shot=null;
const shFile=()=>new File([shot],'ramp-airport.png',{type:'image/png'});
const canFiles=()=>{try{return!!navigator.canShare&&navigator.canShare({files:[new File([''],'x.png',{type:'image/png'})]})}catch(e){return false}};
function shareCard(){
  shot=null;
  show(`<h2>${t('share')}</h2><img id="shImg" class="shimg" alt="${t('shAlt')}"><p class="small">${t(canFiles()?'shHint':'shHintPc')}</p>
  <div class="row">${canFiles()?actBtn('shGo','go',t('share')):''}${actBtn('shSave',canFiles()?'alt':'go',t('shSave'))}${actBtn('shIn','alt','LinkedIn')}${actBtn('lb','alt',t('back'))}</div>`,false,shareCard);
  // the rank comes from the server; without a name or a connection the picture shows the career total instead
  (ME?fetch(API+'top?me='+encodeURIComponent(ME.name)).then(r=>r.json()).then(d=>d.me,()=>null):Promise.resolve(null))
    .then(drawShare).then(bl=>{shot=bl;if($('shImg'))$('shImg').src=URL.createObjectURL(bl)});
}
// 1080x1920: the size Instagram and WhatsApp stories use
async function drawShare(me){
  const W=1080,c=document.createElement('canvas');c.width=W;c.height=1920;const g=c.getContext('2d');
  await Promise.all([document.fonts.load('900 64px "Sofia Sans Extra Condensed"')]).catch(()=>{});
  // maxWidth squeezes long text (a long name, or a fallback font if ours hasn't loaded) instead of cutting it
  const txt=(s,x,y,px,col,mw=W-180)=>{g.font=`900 ${px}px "Sofia Sans Extra Condensed",sans-serif`;g.fillStyle=col;g.fillText(s,x,y,mw)};
  const num=n=>n.toLocaleString(lang==='tr'?'tr-TR':'en-US');
  // the picture is a bag tag: the white strip with a bar code, the rank in the flight-code place
  const box=(x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  g.textAlign='center';g.fillStyle=GREEN;g.fillRect(0,0,W,1920);
  box(40,40,W-80,1840,48,PAPER);box(40,40,W-80,270,[48,48,0,0],RED);
  txt('RAMP: AIRPORT',W/2,215,190,PAPER);txt(t('homeBadge'),W/2,278,46,PAPER);
  txt(ME?ME.name:t('shAnon'),W/2,430,96,INK);
  if(me){txt(t('shRank'),W/2,510,54,'#4B4B52');txt('#'+me.rank,W/2,800,340,INK);txt(t('shPts',num(me.total)),W/2,900,76,INK)}
  else{txt(t('shPtsH'),W/2,510,54,'#4B4B52');txt(num(total()),W/2,800,300,INK)}
  // one tile per airport, brighter with more stars
  const cw=180,ch=58,gap=7,x0=(W-5*cw-4*gap)/2;let sum=0,done=0;
  LV.forEach((L,i)=>{
    const s=stars(i),x=x0+i%5*(cw+gap),y=950+(i/5|0)*(ch+gap),col=['#E3E8E5','#D9F06B','#74C6F0',GREEN][s];sum+=s;done+=s>0;
    box(x,y,cw,ch,8,col);txt(nm(L),x+cw/2,y+28,31,inkOn(col),cw-12);txt('★'.repeat(s)+'☆'.repeat(3-s),x+cw/2,y+51,20,inkOn(col));
  });
  for(let p=90,i=0;p<W-90;i++){const b=Math.min(BW[i%22]*7,W-90-p);if(i%2===0){g.fillStyle=INK;g.fillRect(p,1625,b,90)}p+=b}
  txt(t('shSum',done,sum,LV.length,LV.length*3),W/2,1770,48,INK);
  txt(t('shTry')+' '+GAME.slice(8),W/2,1835,48,INK);
  return new Promise(r=>c.toBlob(r,'image/png'));
}
function shareGo(){if(shot)navigator.share({files:[shFile()]}).catch(()=>{})}
function shareSave(){if(!shot)return;const l=document.createElement('a');l.href=URL.createObjectURL(shot);l.download='ramp-airport.png';l.click()}
const note=s=>{const e=$('net');if(e)e.textContent=s};
function gameOverCard(){
  show(`<h2>${t('overH')}</h2><p>${t('overP',nm(S.L),S.ok)}</p><p>${t('heartLost',hearts())}</p>
  <div class="row"><button class="go" data-lv="${S.li}" type="button">${t('retry')}</button>${actBtn('levels','alt',t('levels'))}${actBtn('shop','alt',t('market'))}${actBtn('home','alt',t('home'))}</div>`,false,gameOverCard);
}
// home: a full-screen airport scene; sub-screens (levels, help, settings, about) open as cards above it
function homeStats(){
  $('hHeart').textContent='♥ '+hearts();$('hHeart').setAttribute('aria-label',t('heartAria',hearts()));
  if(!ME&&!anon)return; // the name form has these lines
  const i=nextLv(),st=LV.reduce((a,l,k)=>a+stars(k),0),d=ME&&DAY&&DAY.streak;
  $('hStats').innerHTML=(st?t('homeStatsH',total(),st,LV.length*3,`${i+1} · ${nm(LV[i])}`):t('sub'))+(d?t('streakH',d):'');
}
function intro(){
  rmOff();redraw=intro;ov.hidden=true;document.body.classList.add('home');land();
  const hb='hb2';homeStats();
  $('hNav').innerHTML=actBtn('modes','go',t('playBtn'))
    +[['levels','levels'],['shop','market'],['lb','lb'],['help','help'],['settings','settings'],['about','about']].map(([a,k])=>actBtn(a,hb,t(k))).join('');
  if(!ME&&!anon){
    $('hStats').innerHTML=nameMsg?t(nameMsg):`<b class="what">${t('sub')}</b>${t('nameP')}`;
    $('hNav').innerHTML=nameForm(t('nameGo'),actBtn('anon','hb2',t('nameSkip'))+actBtn('code','hb2',t('codeBtn')));
  }
  $('hBadge').textContent=t('homeBadge');$('hLang').textContent=lang==='tr'?'EN':'TR';$('hLang').setAttribute('aria-label',t('langAria'));
  const f=$('hNav').querySelector(coarse?'button':'input,button');if(f)f.focus({preventScroll:true});
}
const nameForm=(go,more='')=>`<form class="nf"><input class="hin" maxlength="16" autocomplete="nickname" spellcheck="false" aria-label="${t('namePh')}" placeholder="${t('namePh')}" value="${esc(nameVal)}"><button class="go" data-act="claim" type="submit">${go}</button>${more}</form>`;
// Play opens the modes in place of the menu buttons
function modesCard(){
  intro();redraw=modesCard;
  $('hNav').innerHTML=`<button class="go" data-lv="${nextLv()}" type="button">${t('career')}</button>${['day','chal','race','coop','coopNet'].map(k=>actBtn(k,'hb2',t(k))).join('')}${actBtn('intro','hb2',t('back'))}`;
  $('hNav').querySelector('button').focus({preventScroll:true});
}
// on the home screen Settings takes the place of the menu buttons; in a shift it is a card
function settingsCard(){
  if(S.mode==='demo'){intro();redraw=settingsCard;$('hNav').innerHTML=(OPTS()+ACC()+actBtn('intro','go',t('back'))).replaceAll('class="alt"','class="hb2"');return}
  show(`<div class="mc"><h2>${t('settings')}</h2><div class="mstack">${OPTS()}${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div></div>`,false,settingsCard)}
// short YAZ loading bar between screens; the screen swaps under it halfway
function hop(go){
  if(calm)return go();
  const h=$('hop');h.hidden=false;// display:none→grid restarts the cell animation

  h.classList.remove('out');setTimeout(go,300);setTimeout(()=>h.classList.add('out'),560);setTimeout(()=>{h.hidden=true},720);
}
// where the home screen's label flies, in screen pixels: the board picks it up there (dropTag), so nothing jumps
const labelAt=()=>({x:innerWidth/2,y:innerHeight*.62,h:innerHeight*.48});
let FX=[];
// a wide code is squeezed to the same width the board's tag gives it
function label(c){const e=$('ramp').firstElementChild;e.removeAttribute('textLength');e.textContent=c;if(e.getComputedTextLength()>210){e.setAttribute('textLength',210);e.setAttribute('lengthAdjust','spacingAndGlyphs')}}
const land=()=>{FX.forEach(a=>a.cancel());FX=[];$('home').classList.remove('go');label('AYT')};
// from the home screen, starting a shift scans the suitcase tag, and the tag drops onto the board
function fromHome(go,i){
  const h=$('home');
  if(!document.body.classList.contains('home')||calm||h.classList.contains('go'))return go();
  const a=labelAt(),m=h.querySelector('.scene').getScreenCTM(),fly=(q,to,o)=>{const e=h.querySelector(q);FX.push(e.animate([{transform:getComputedStyle(e).transform},{transform:to}],{fill:'both',...o}))};
  hush();chime();ov.hidden=true;
  fly('.sway','none',{duration:300});
  fly('.tg',`translate(${(a.x-m.e)/m.a-600}px,${(a.y-m.f)/m.a-381}px) scale(${a.h/702/m.a})`,{delay:220,duration:560,easing:'cubic-bezier(.5,0,.2,1)'});
  h.classList.add('go');setTimeout(label,170,CODE[i]);setTimeout(go,800);
}
// the airports: the career's, or all of them open for Meydan Okuma (ch), Co-op Yerel (co) and a race room (rc)
// the code on each airport's tag in the list, in LV order (tools/test_codes.js checks them)
const CODE='NOP NAV KSY TZX MQM BXN DLM ADA ADB AYT ESB IST ATH VIE SPL FRA CDG LHR DXB NRT ICN PEK PVG HKG BKK SIN DEL MED JED ERZ PER SYD MEL AKL GZT HNL YVR LAX ORD JFK MEX BOG GRU VAN CMN LOS CPT JNB NBO CAI'.split(' ');
function levels(ch){
  const nx=nextLv(),open=k=>ch||k===0||stars(k-1)>0||stars(k)>0,tot=LV.reduce((a,l,k)=>a+stars(k),0);
  show(`<h2>${t(ch?{ch:'chal',co:'coop',rc:'race'}[ch]:'pickH')}</h2><div class="lvs">${LV.map((l,k)=>`<button class="lvb${!ch&&k===nx&&open(k)?' next':''}" data-${ch||'lv'}="${k}" type="button"${open(k)?'':` disabled aria-label="${t('lockedAria',nm(l))}"`}><b style="background:${tint(CODE[k])};color:${inkOn(tint(CODE[k]))}">${CODE[k]}</b><span>${k+1} ${nm(l)}</span>${ch?'':open(k)?'<i>'+starHtml(stars(k))+'</i>':`<i class="lk"><svg class="lki" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="1" y="6" width="10" height="8" rx="1.5" fill="currentColor"/></svg></i>`}</button>`).join('')}</div>
  <p class="small">${ch?t(ch+'PickP'):t('pickInfo',total(),tot,LV.length*3)}</p>
  <div class="row">${actBtn('home','alt',t('home'))}<button class="alt" data-act="real" type="button" aria-pressed="${P.real}">${t('look',t(P.real?'lookReal':'lookCol'))}</button></div>`,true,()=>levels(ch));
  card.classList.add('lvcard');const n=card.querySelector('.lvb.next');if(n){n.focus({preventScroll:true});n.scrollIntoView({block:'center'})}
}
function launch(L,seed,inv,bare){
  redraw=null;cdAt=0; // no countdown or late answer may open the last card over the shift
  S.score=0;S.lives=5;S.mode='play';S.cd=3;document.body.classList.remove('home');S.annLast=99;S.annNext=14+Math.random()*10;setup(L,seed,inv,bare);shown.clear();pick=false;fx.clock();ov.hidden=true;hud();
}
function begin(i){
  CH=CO=DY=null;rmOff();S.li=i;S.base=total()-best(i);S.run=S.fly=null;S.loc=!ME;
  const go=(seed,inv)=>{
    heart(1);launch(LV[i],seed,inv);if(S.run||S.fly)return banner(tip(i),6);
    // a shift that can't be ranked says so first, then gives the tip
    banner(t(ME?'noSeed':'noName'),3);setTimeout(()=>{if(S.mode==='play'&&S.li===i&&!CH&&!CO)banner(tip(i),6)},3000);
  };
  if(!ME)return go(undefined,P.inv);
  // no answer in 2 s: the flight pack's next seed for this airport, played without items and ranked once it is sent; with none left it isn't ranked
  const off=()=>{S.fly=flySeed(i);go(S.fly?S.fly.seed:undefined,{})};
  post('start',{token:ME.token,level:i},2000).then(r=>{if(r.status===401)forget();if(!r.run)return off();S.run=r.run;SHOP={prim:r.prim,inv:r.inv};go(r.seed,r.inv)},off);
}
// Meydan Okuma, Co-op and the rooms: no items, no surprise packs, nothing for the career, the stars or the prim
let CH=null,CO=null;
const tip=i=>`${nm(LV[i])}: ${LV[i].tip[lang==='tr'?0:1]}`;
function playBare(i,seed,line,bare=true){cdAt=0;S.li=i;S.base=CO?CO.sc[CO.p]:RM?RM.total:0;S.run=null;S.loc=false;launch(LV[i],seed,{},bare);banner(line,6)}
const fanfare=()=>{beep(523,.12);setTimeout(()=>beep(784,.2),130)};
const chBoard=top=>top&&top.length?`<p><b>${t('chTop')}</b></p><ol class="lb">${top.map((p,k)=>`<li${ME&&p.name.toLowerCase()===ME.name.toLowerCase()?' class="me"':''}><span>${k+1}. ${esc(p.name)}</span><b>${p.score}</b></li>`).join('')}</ol>`:'';
const chLevels=()=>levels('ch');
// every try needs a run of its own: the server closes a run once it is finished. A challenge's run also brings the ghost and the board.
// CH.rm: the challenge this new one answers as a rematch
function chFetch(then){
  const tk=ME&&ME.token;
  post('challenge',CH.code?{code:CH.code}:CH.rm?{code:CH.rm,rematch:true,token:tk}:{level:CH.level,token:tk}).then(r=>{
    if(r.status===429)return waitCard(r.wait,'chal');
    if(!r.run)return chErr(r.error==='code'?'chGone':CH.rm?'rvNo':'chNet');Object.assign(CH,r);then()},()=>chErr('chNet'));
}
// a countdown shown in <b id="cd">: the limit's wait, or the rematch button's time. The card redraws when it runs out.
let cdAt=0;
const cdLeft=()=>Math.max(0,Math.ceil((cdAt-performance.now())/1000));
const dur=s=>{const h=s/3600|0,m=s/60%60|0,x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const cdB=()=>`<b id="cd">${dur(cdLeft())}</b>`;
function cdTick(){
  if(!cdAt)return;
  const e=$('cd'),s=cdLeft();
  if(!s){cdAt=0;if(e&&redraw)redraw()}else if(e&&e.textContent!==dur(s))e.textContent=dur(s);
}
// the server said too many openings: how long to wait, and back to where the player came from
function waitCard(s,back){
  cdAt=performance.now()+s*1000;
  const c=()=>show(`<h2>${t('waitH')}</h2><p>${cdAt?t('waitP',cdB()):t('waitOk')}</p><div class="row">${actBtn(back,'go',t('back'))}${actBtn('home','alt',t('home'))}</div>`,false,c);
  c();
}
const rvLeft=n=>t(n===1?'rvOne':'rvLeft',n);
function chErr(k,h=t('chal')){show(`<h2>${h}</h2><p>${t(k)}</p><div class="row">${actBtn('home','go',t('home'))}</div>`)}
function chJoin(code){CO=null;CH={code};show(`<h2>${t('chal')}</h2><p>${t('wait')}</p>`);chFetch(chCard)}
function chCard(){
  show(`<h2>${t('chal')}</h2><p>${t('chJoinP',esc(CH.name),nm(LV[CH.level]))}</p><p class="small">${t('chGhost')}</p>${chBoard(CH.top)}
  <div class="row">${actBtn('chGo','go',t('playBtn'))}${actBtn('home','alt',t('home'))}</div>`,false,chCard);
}
// the challenger's shift replayed in silence: [tick, score] after each of their bags, so their score runs next to yours
function ghost(li,seed,log){
  const keep={...fx},tl=[];
  for(const k in fx)fx[k]=nop;
  fx.deliver=fx.done=()=>tl.push([S.tick,S.score]);
  replay(li,seed,log,{},true);Object.assign(fx,keep);return tl;
}
function chPlay(){
  CO=null;if(CH.log&&!CH.tl)CH.tl=ghost(CH.level,CH.seed,CH.log);
  CH.gi=0;CH.res=null;playBare(CH.level,CH.seed,tip(CH.level));
}
function chDone(){fanfare();CH.lg=S.log;ME?chSend():chResult()}
function chSend(){
  CH.err='';chResult();
  post('challenge',{run:CH.run,log:CH.lg,token:ME.token}).then(r=>{
    if(r.top){Object.assign(CH,{code:r.code,top:r.top,res:r});cdAt=r.again?performance.now()+r.again.secs*1000:0}else{if(r.status===401)forget();CH.err='notSaved'}
  },()=>{CH.err='notSaved'}).then(()=>{if(redraw===chResult)chResult()});
}
// play first, name after: a player without a name picks one here, and the score goes out once it is taken
function chResult(){
  const url=CH.code&&GAME+'/?c='+CH.code,tl=CH.tl||[],rv=CH.res&&CH.res.again&&cdAt>performance.now();
  show(`<h2>${t('doneH',nm(LV[CH.level]))}</h2><div class="stars" aria-label="${t('starsAria',S.stars)}">${starHtml(S.stars)}</div>
  <p>${t('chYou',S.score)}${CH.name?' '+t('chVs',esc(CH.name),tl.length?tl[tl.length-1][1]:0):''}</p>
  ${!ME?`<p>${t(nameMsg||'chNameP')}</p>${nameForm(t('nameSave'))}`:!CH.res?`<p class="small">${t(CH.err||'saving')}</p>`:CH.name?'':`<p>${t('chReady')}</p><p class="small"><a href="${url}">${url}</a></p>`}
  ${chBoard(CH.res&&CH.top)}${rv?`<p>${t('rvTime',cdB())} ${rvLeft(CH.res.again.left)}</p>`:''}<p class="small" id="net"></p>
  <div class="row">${rv?actBtn('chRv','go',t('rv')):''}${CH.res?actBtn('chLink',rv?'alt':'go',t('chLink')):''}${actBtn('chAgain','alt',t('retry'))}${actBtn('home','alt',t('home'))}</div>`,false,chResult);
}
function chShare(){
  const url=GAME+'/?c='+CH.code,text=t('chText',nm(LV[CH.level]),S.score);
  if(navigator.share)navigator.share({text,url}).catch(()=>{});
  else navigator.clipboard.writeText(url).then(()=>note(t('chCopied')),()=>{});
}
function chOver(){show(`<h2>${t('overH')}</h2><p>${t('overP',nm(S.L),S.ok)}</p><div class="row">${actBtn('chAgain','go',t('retry'))}${actBtn('home','alt',t('home'))}</div>`,false,chOver)}
// Co-op Yerel: player 1 plays a shift, player 2 plays the same one, then both move on to the next airport. They pick where to start.
function coStart(li){CH=null;CO={li,p:0,sc:[0,0],last:null,lost:-1};coCard()}
function coCard(){
  show(`<h2>${t('coH',CO.p+1)}</h2>${CO.last?`<p>${t('coLast',CO.last[0]+1,CO.last[1])}</p>`:''}<p>${t('coP',nm(LV[CO.li]))}</p><p class="small">${t('coSc',...CO.sc)} ${t('coRule')}</p>
  <div class="row">${actBtn('coGo','go',t('coGo'))}${actBtn('home','alt',t('coHome'))}</div>`,false,coCard);
}
function coPlay(){if(!CO.p)CO.seed=Math.random()*2**32>>>0;playBare(CO.li,CO.seed,`${t('coPl',CO.p+1)} · ${tip(CO.li)}`)}
function coDone(){
  fanfare();CO.sc[CO.p]+=S.score;CO.last=[CO.p,S.score];
  CO.p=1-CO.p;if(!CO.p)CO.li++;
  CO.li<LV.length?coCard():coEnd();
}
function coEnd(){
  const[a,b]=CO.sc;
  show(`<h2>${t('coEndH')}</h2><p>${CO.lost<0?t('coAll'):t('coEndP',CO.lost+1,nm(LV[CO.li]))}</p>
  <ol class="lb"><li><span>${t('coPl',1)}</span><b>${a}</b></li><li><span>${t('coPl',2)}</span><b>${b}</b></li></ol><p><b>${a===b?t('coTie'):t('coWin',a>b?1:2)}</b></p>
  <div class="row">${actBtn('coop','go',t('coAgain'))}${actBtn('home','alt',t('coHome'))}</div>`,false,coEnd);
}
const post=(path,body,ms=5000)=>fetch(API+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(ms)}).then(r=>r.json());
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function forget(){ME=null;try{localStorage.removeItem(MEKEY)}catch(e){}flyClear()}
let anon=false,nameMsg='',nameVal='';
// the name box is read from the form that was sent: the home screen and a challenge's result card can both show one
function claim(box){
  const v=box.value.trim();nameVal=v;
  if(!/^[\p{L}\p{N}_.-]{3,16}$/u.test(v)){nameMsg='nameBad';return redraw()}
  post('claim',{name:v}).then(r=>{
    if(!r.token){nameMsg=r.error==='taken'?'nameTaken':r.error==='rude'?'nameRude':'nameBad';return redraw()}
    setMe(r);nameMsg='';redraw===chResult?chSend():hop(()=>{intro();dayLoad()}); // the form is on a challenge's result card or on the home screen
  },()=>{nameMsg='offline';redraw()});
}
// ✈: a score still waits on this device; it goes once the server has it (net.js opens this card again then)
function lbCard(){
  const w=!!ME&&FL.q.some(q=>q.pts);
  show(`<h2>${t('lb')}</h2><p>${t('lbInfo')}</p><ol class="lb" id="lbl"><li>${t('wait')}</li></ol><p class="small" id="lbMe">${ME?'':t('lbAnon')}</p>
  <div class="row">${ME?'':actBtn('name','go',t('lbName'))}${actBtn('share',ME?'go':'alt',t('share'))}${actBtn('coLb','alt',t('coLb'))}${actBtn('intro','alt',t('back'))}</div>`,false,lbCard);
  const l=$('lbl'),y=$('lbMe');
  if(w){l.insertAdjacentHTML('afterend',`<p class="small">${t('lbFly')}</p>`);sync()}
  // &w keeps the list read while waiting out of the server's 10 s cache for the one read after sending
  fetch(API+'top'+(ME?'?me='+encodeURIComponent(ME.name)+(w?'&w=1':''):'')).then(r=>r.json()).then(d=>{
    l.innerHTML=d.top.map((p,k)=>{const me=ME&&p.name.toLowerCase()===ME.name.toLowerCase();return`<li${me?' class="me"':''}><span>${k+1}. ${esc(p.name)}${me&&w?' ✈':''}</span><b>${p.total}</b></li>`}).join('')||`<li>${t('lbEmpty')}</li>`;
    if(ME)y.textContent=d.me?t('lbYou',ME.name,d.me.rank,d.me.total):t('lbNone',ME.name);
  },()=>{l.innerHTML=(w?`<li class="me"><span>${esc(ME.name)} ✈</span><b>${total()}</b></li>`:'')+`<li>${t('netErr')}</li>`});
}
// one menu for pausing, leaving the shift and the settings; opens from the HUD at any time
const kv=s=>s.replace(/^(.*?:) (.*)$/,'<span>$1</span> <b>$2</b>'); // "Sound: on" as a row with its value on the right
const OPTS=()=>`${actBtn('lang','alt',kv(t('langItem')))}<button class="alt" data-act="snd" type="button" aria-pressed="${!P.muted}">${kv(t('snd',t(P.muted?'off':'on')))}</button><button class="alt" data-act="ann" type="button" aria-pressed="${P.ann}">${kv(t('annItem',t(P.ann?'on':'off')))}</button><button class="alt" data-act="real" type="button" aria-pressed="${P.real}">${kv(t('look',t(P.real?'lookReal':'lookCol')))}</button>`;
// pause menu: one stacked list in Furkan's order; toggles live in Settings
function menuCard(){
  const paused=S.mode==='pause';
  show(`<div class="mc"><h2>${t(paused?'pauseH':'menu')}</h2>${paused?`<p>${t('pauseP')}${DY?' '+t('dayQuit'):CH||CO||RM?'':' '+t('heartQuit')}</p>`:''}
  <div class="mstack">${paused?actBtn('resume','go',t('resume'))+(CO||RM||DY?'':CH?actBtn('chAgain','alt',t('restart')):`<button class="alt" data-lv="${S.li}" type="button">${t('restart')}</button>`):''}${actBtn(paused&&(CH||CO||RM||DY)?'home':'levels',paused?'alt':'go',t(paused?'quit':'levels'))}${actBtn('home','alt',t('home'))}${actBtn('help','alt',t('help'))}${actBtn('settings','alt',t('settings'))}${actBtn('about','alt',t('about'))}</div>
  <p class="mbadge"><span class="yaz">${t('homeBadge')}</span></p></div>`,false,menuCard);
}
// the rules in groups, the first ones open; each picture is the thing as it looks on the board: [rule's place in RULES, text, background, ink, shape]
const ARW='<svg viewBox="-10 -10 20 20" width="22"><path d="M8-0L-4-7-1 0-4 7z" fill="currentColor"/></svg>';
const HELP=()=>[[0,'hgBase',[[0,ARW,INK,PAPER,'o'],[1,'IST',tint('IST'),PAPER],[2,'X-RAY',INK,PAPER,'x'],[20,'+10',LIME,INK],[21,'5',RED,PAPER]]],
 [1,'hgBags',[[3,'✚',GREY,LIME],[4,t('bulky'),GREY,PAPER],[8,'🐾',GREY,PAPER,'e'],[5,'2×',PAPER,INK,'l'],[7,'???','#C9CDD0',INK],[11,'❄',PAPER,INK,'l']]],
 [2,'hgBelt',[[6,'!',RED,PAPER,'o'],[9,'',PAPER,INK,'f'],[10,'',PAPER,INK,'q'],[12,'½',SKY,INK]]],
 [3,'hgItem',[[13,'15',LIME,INK],[14,'1',tint('IST'),PAPER],[15,ARW,LIME,INK,'o'],[16,'+',tint('DXB'),INK],[17,'0',GREY,PAPER],[18,'✈',SKY,INK],[19,'✈',SKY,INK]]],
 [4,'hgTwo',RULES[lang].map((_,k)=>[k]).slice(22,43)],
 [5,'hgDay',[[43,'1',tint('IST'),PAPER],...[44,45,46].map(k=>[k]),[47,'7',LIME,INK],[48,'★',INK,LIME],[49,'♥',RED,PAPER],[50,'+♥',PAPER,RED,'l']]]];
function helpCard(){show(`<h2>${t('help')}</h2>${HELP().map(([k,h,rs])=>`<details${k<2?' open':''}><summary>${t(h)}</summary><ul class="hp">${rs.map(([i,s,c,f,x=''])=>`<li>${c?`<i class="ri ${x}" style="background:${c};color:${f}" aria-hidden="true">${s}</i>`:''}<span>${RULES[lang][i]}</span></li>`).join('')}</ul></details>`).join('')}<div class="row">${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div>`,true,helpCard)}
function aboutCard(){show(`<h2>${t('about')}</h2><p class="atag"><b>Ramp: Airport</b><br>${t('aboutTag')}</p><p>${t('aboutLead')}</p><p>${t('series')}</p>
  <dl class="about"><dt>${t('by')}</dt><dd>${AUTHOR}</dd>${REDDIT?`<dt>Reddit</dt><dd><a href="https://www.reddit.com/user/${REDDIT}" target="_blank" rel="noopener">u/${REDDIT}</a></dd>`:''}${LINKEDIN?`<dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/${LINKEDIN}/" target="_blank" rel="noopener">linkedin.com/in/${LINKEDIN}</a></dd>`:''}${GITHUB?`<dt>GitHub</dt><dd><a href="https://github.com/${GITHUB}" target="_blank" rel="noopener">github.com/${GITHUB}</a></dd>`:''}<dt>YAZ Games</dt><dd><a href="https://github.com/YAZ-Games" target="_blank" rel="noopener">github.com/YAZ-Games</a></dd></dl>
  <p class="small">${t('privacy')} <a href="${GAME}/gizlilik" target="_blank" rel="noopener">${t('privLink')}</a></p><p class="small">${t('thanks')} ${t('fbLine')}</p><p class="small">${t('rights')}</p>
  <div class="alogo">${LOGO}</div><div class="row">${actBtn(S.mode==='demo'?'intro':'menu','go',t('back'))}</div>`,false,aboutCard)}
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
function slowDown(go){
  if(S.mode!=='play'||S.cd>0||!S.slowN||S.slow>0)return;
  if(S.bare==='coop'&&RM&&RM.ch&&!go){RM.ch.send({e:'slow'});if(RM.side)return} // the pair shares Slow: the guest asks the host, the host tells the guest
  S.slowN--;S.slow=S.slowLen;banner(t('bSlow',S.slowLen));beep(260,.2);hud();
}

const onAct=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  beep(440,.05);
  const a=b.dataset.act;
  if(b.dataset.buy)buy(b.dataset.buy);
  else if(b.dataset.lv){const i=+b.dataset.lv;hearts()?enter(()=>begin(i),i):hop(heartCard)}
  else if(b.dataset.ch){CO=null;CH={level:+b.dataset.ch};hop(()=>chFetch(chPlay))}
  else if(b.dataset.co)hop(()=>coStart(+b.dataset.co));
  else if(b.dataset.rc)rmMake(+b.dataset.rc);
  else if(b.dataset.rj)rmJoin(b.dataset.rj);
  else if(a==='modes')modesCard();
  else if(a==='chal')hop(navigator.onLine?chLevels:()=>chErr('chNet'));
  else if(a==='chGo')enter(chPlay,CH.level);
  else if(a==='chAgain')hop(()=>chFetch(chPlay));
  else if(a==='chLink')chShare();
  else if(a==='chRv'){CH={level:CH.level,rm:CH.code};hop(()=>chFetch(chPlay))}
  else if(a==='coop')hop(()=>levels('co'));
  else if(a==='coGo')enter(coPlay,CO.li);
  else if(a==='levels')hop(levels);
  else if(a==='real'){P.real=!P.real;save();if(redraw)redraw()}
  else if(a==='snd')toggleMute();
  else if(a==='ann'){P.ann=!P.ann;save();if(!P.ann)hush();if(redraw)redraw()}
  else if(a==='about')hop(aboutCard);
  else if(a==='lb')hop(lbCard);
  else if(a==='shop')hop(openShop);
  else if(a==='share')hop(shareCard);
  else if(a==='shGo')shareGo();
  else if(a==='shSave')shareSave();
  else if(a==='shIn')open('https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(GAME),'_blank','noopener');
  else if(a==='claim')claim(b.form.querySelector('input'));
  else if(a==='anon'){anon=true;hop(intro)}
  else if(a==='name'){anon=false;nameMsg='';hop(intro)}
  else if(a==='settings')hop(settingsCard);
  else if(a==='lang')toggleLang();
  else if(a==='home')hop(goHome);
  else if(a==='intro')hop(intro);
  else if(a==='help')hop(helpCard);
  else if(a==='menu')hop(menuCard);
  else if(a==='resume')pause();
  else if(DAILY[a])DAILY[a]();
  else if(NET[a])NET[a]();
  else if(ROOM[a])ROOM[a]();
};
const enter=(go,i)=>document.body.classList.contains('home')?fromHome(go,i):hop(go);
card.addEventListener('click',onAct);card.addEventListener('submit',e=>e.preventDefault());$('home').addEventListener('click',onAct);
$('home').addEventListener('submit',e=>e.preventDefault()); // Enter in the name field clicks Start
$('bPause').addEventListener('click',()=>{if(S.mode==='play'||S.mode==='pause')pause();else if(redraw===menuCard||redraw===helpCard)intro();else menuCard()});
$('bSlow').addEventListener('click',()=>slowDown());
// market items in a shift: logged like taps, so the server's replay applies them on the same tick
// the smart switch takes two taps: the item, then the switch, and that switch tap doesn't flip it
let pick=false;
function useItem(id,n){
  if(id==='smart'&&n===undefined){pick=true;banner(t('pickSw'));return beep(660,.08)}
  if(S.mode!=='play'||S.cd>0||!use(id,n))return beep(150,.1);
  S.log.push(n===undefined?[S.tick,-2,id]:[S.tick,-2,id,n]);banner(itD(id));beep(880,.12,'triangle');hud();return 1;
}
$('hIt').addEventListener('click',e=>{const b=e.target.closest('button');if(b)useItem(b.dataset.it)});
// back to the start card; a running shift is dropped, like leaving it
function goHome(){CH=CO=DY=null;hush();shown.clear();S.mode='demo';S.lives=5;S.combo=0;setup(DEMO);hud();intro()}
function toggleLang(){lang=lang==='tr'?'en':'tr';try{localStorage.setItem('lang',lang)}catch(e){}applyLang();if(onScreen())redraw()}
$('bLang').addEventListener('click',toggleLang);

function applyLang(){
  document.documentElement.lang=lang;document.title=t('title');
  document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});
  $('keys').innerHTML=t('keys');cv.setAttribute('aria-label',t('aria'));$('hQw').setAttribute('aria-label',t('queueAria'));
  $('bLang').textContent=lang==='tr'?'EN':'TR';$('bLang').setAttribute('aria-label',t('langAria'));
  hud();
}
const shown=new Set();let itHtml='';
function hud(){
  const demo=S.mode==='demo',i=demo?nextLv():S.li;
  $('hLv').textContent=`${i+1} · ${nm(LV[i])}`;
  $('hSc').textContent=demo?total():S.base+S.score;
  $('hCb').textContent='×'+(1+Math.floor(S.combo/5));
  $('hBg').textContent=demo?'0':`${S.si}/${S.plan.length}`;
  const rv=!demo&&(CO||CH&&CH.tl||RM),co=S.bare==='coop'&&RM,v=RM&&RM.rv||{s:0,b:0,l:5};$('hRvW').hidden=!rv;
  if(rv){$('hRvL').textContent=co?t('turnN'):RM?t('rvL',RM.rn||t('rcRival'),v.b,v.l):CO?t('turn'):CH.name;$('hRv').textContent=co?(S.turn===RM.side?t('rcYou'):RM.rn||t('coPl',S.turn+1)):RM?v.s:CO?CO.p+1:CH.gi?CH.tl[CH.gi-1][1]:0;$('hRv').style.color=co?PC[S.turn]:''}
  $('hLf').innerHTML=Array.from({length:Math.max(5,S.lives)},(_,k)=>k).map(k=>`<i class="${k<S.lives?'':'off'}"></i>`).join('');
  $('hQ').innerHTML=demo?'':(S.plan.slice(S.si,S.si+3).map(q=>`<span class="chip" data-c="${q.gift||q.pet||q.big?GREY:q.nr?'#C9CDD0':q.f.col}">${q.gift?'🎁':q.pet?'🐾':q.big?t('bulky'):q.nr?'???':q.f.c}</span>`).join('')||`<span class="qlab">${t('done')}</span>`);
  // set through the style object, which works even where a strict content policy ignores inline style attributes
  for(const c of $('hQ').querySelectorAll('.chip')){c.style.background=c.dataset.c;c.style.color=inkOn(c.dataset.c)}
  $('bSlow').textContent=`${t('slow')} ×${demo?2:S.slowN}`;$('bSlow').disabled=S.mode!=='play'||!S.slowN||S.slow>0;
  // an item's button stays once it has shown up in the shift, so the board doesn't jump when the last one is used
  for(const[k]of ITEMS)if(S.have[k]>0&&!S.fly)shown.add(k); // an offline shift has no items, not even a surprise pack won in it
  // a shift that can win a surprise pack keeps the row from the start, so a pack won mid-shift doesn't shrink the board
  const h=ITEMS.filter(([k])=>shown.has(k)).map(([k])=>`<button class="ghost" data-it="${k}" type="button"${S.have[k]>0?'':' disabled'}>${itN(k)} ×${S.have[k]}</button>`).join('')||(demo||S.bare||S.fly?'':'<i class="itph"></i>');
  if(h!==itHtml)$('hIt').innerHTML=itHtml=h;
}

function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*G.W,(e.clientY-r.top)/r.height*G.H]}
function hit(p){let best=-1,bd=G.sr+18/Math.min(1,cv.clientWidth/G.W);for(const n of G.sw){const d=Math.hypot(G.nd[n].x-p[0],G.nd[n].y-p[1]);if(d<bd){bd=d;best=n}}return best}
function toggle(n){
  if(S.cd>0)return; // no switching during the countdown
  if(S.bare==='coop'){if(S.turn!==RM.side)return beep(150,.1);if(RM.side)return void(RM.ch&&RM.ch.send({e:'tap',n}),beep(520,.04,'square'))}
  if(pick){pick=false;if(useItem('smart',n))return} // a switch the smart item can't take (stuck, or one already running) just flips
  const r=flip(n);if(!r)return;
  S.log.push(S.bare==='coop'?[S.tick,n,0]:[S.tick,n]);r===1?beep(300,.08,'square'):beep(520,.04,'square');
}
cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false}); // iOS opens its magnifier on a quick second press, even where nothing can be selected
cv.addEventListener('pointerdown',e=>{if(S.mode!=='play')return;const n=hit(pos(e));if(n>=0){toggle(n);e.preventDefault()}});
cv.addEventListener('pointermove',e=>{const n=S.mode==='play'?hit(pos(e)):-1;S.hover=n;cv.style.cursor=n>=0?'pointer':'default'});
cv.addEventListener('pointerleave',()=>{S.hover=-1});
// leaving the tab or the window pauses the shift instead of letting bags pile up
addEventListener('blur',()=>{if(S.mode==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.mode==='play')pause()});
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return; // typing a name, not playing
  if(e.target.closest&&e.target.closest('button')&&(e.key===' '||e.key==='Enter'))return;
  const k=e.key.toLowerCase();
  if(k===' '||k==='p'||k==='escape'){if(S.mode==='play'||S.mode==='pause'){e.preventDefault();pause()}}
  else if(k==='m')toggleMute();
  else if(k==='y')slowDown();
  else if(S.mode==='play'&&/^[1-9]$/.test(k)){const n=G.sw[+k-1];if(n!==undefined)toggle(n)}
});

/* drawing */

// what the simulation's events look and sound like on this page
Object.assign(fx,{
  layout:()=>fit(true),clock:()=>{$('hCl').textContent=clock(S.time)},hud,done:()=>{hud();CH?chDone():CO?coDone():RM?rmEnd():DY?dayDone():levelDone()}, // hud: the +50 of a flawless shift
  over:()=>{if(CH)chOver();else if(CO){CO.lost=CO.p;coEnd()}else if(RM)rmEnd();else if(DY)dayDone();else{settle();gameOverCard()}},
  surprise:id=>{banner(t('surprise',itN(id)),5);S.floats.push({x:G.W/2,y:G.H*.45,s:t('surpriseF'),c:LIME,t:0});[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle'),i*90));hud()},fixed:()=>beep(700,.1),
  alarm:()=>{beep(980,.09,'square');setTimeout(()=>beep(980,.09,'square'),130)},
  gate:(c,k)=>{if(c&&c.start>0){banner(t('bGate',k+1,c.no,nm(c)));if(S.annLast>15)announce('aOpen',c.no,nm(c),k+1);else beep(880,.12)}else if(!c)beep(330,.15)},
  fault:(n,r)=>{banner(t(r?'bFaultR':'bFault',G.sw.indexOf(n)+1));beep(200,.25,'sawtooth')},
  fast:()=>{if(S.fast){banner(t('bFast'),3);beep(880,.08,'square')}},storm:()=>{if(S.storm)banner(t('bStorm'))},
  deliver:(b,k,p,f)=>{
    const g=S.sinks[k];
    if(p){S.floats.push({k,s:'+'+p,c:LIME,t:0});beep(620+Math.min(S.combo,10)*40,.12)}
    else{S.floats.push({k,s:t(b.fl?'fBreach':b.big?'fBig':g.sp?'fBelt':f?'fFlight':'fCart'),c:RED,t:0});beep(150,.3,'sawtooth')}
    // Gerçek Zamanlı Yarış: every five in a row jams one of the rival's switches
    if(p&&!(S.combo%5)&&RM&&RM.ch&&S.bare==='race'){RM.ch.send({e:'f'});banner(t('rcSent'),3)}
    hud();
  }});
