// Günün vardiyası (api/daily.js): one shift a day, the same for everyone, one try, with the streak of days in a row and its badges.
let DAY=null,dayErr=false; // the server's last answer, for the day it names
let DY=null; // the daily shift being played: {token,day}
const DAYKEY='ramp-airport-day';
// finished daily shifts the server hasn't answered yet: [{token,day,log}]
let DQ=(()=>{try{const q=JSON.parse(localStorage.getItem(DAYKEY));if(Array.isArray(q))return q}catch(e){}return[]})();
const daySave=()=>{try{localStorage.setItem(DAYKEY,JSON.stringify(DQ))}catch(e){}};
const dayOf=()=>new Date(now()).toISOString().slice(0,10); // the server's day: it turns at 00:00 UTC
const BADGE=[3,7,30,100]; // days in a row; their names are t('badges')
let dayRun=Promise.resolve();
// one at a time: sends what waits, then reads the day
const dayLoad=()=>dayRun=dayRun.then(async()=>{
  try{
    while(DQ.length){const r=await post('daily',DQ[0],8000);if(!r.now&&r.status!==401)throw r;DQ.shift();daySave()}
    const r=await post('daily',ME?{token:ME.token,gift:true}:{},8000); // opening the game takes the day's gift
    if(r.status===401)forget();
    if(!r.now)throw r;
    DAY=r;dayErr=false;P.off=r.now-Date.now();if(ME)SHOP={...SHOP,inv:r.inv};hearts();save();bells();
  }catch(e){dayErr=true}
  if((redraw===dayCard||redraw===giftCard)&&!ov.hidden)redraw();
  // the day's gift greets a named player once, on a quiet home screen, never over a shift or another card
  else if(DAY&&DAY.gift&&DAY.gift.taken&&P.seen!==DAY.day&&redraw===intro&&ov.hidden&&!$('home').classList.contains('go')){giftCard();[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle'),i*90))}
  homeStats();shopLoad();
});
function dayCard(){
  if(DAY&&DAY.day!==dayOf()){DAY=null;dayLoad()}
  const d=DAY,m=d&&d.mine,w=DQ.some(q=>q.day===dayOf()),can=d&&ME&&!d.tried&&!w;
  cdAt=d?performance.now()+864e5-now()%864e5:0;
  show(`<h2>${t('day')}</h2>${!d?`<p>${t(dayErr?w?'dayWait':'dayNet':'wait')}</p>`:`<p>${t('dayP',nm(LV[d.level]))}</p>
  ${!ME?`<p>${t('dayName')}</p>`:w?`<p>${t('dayWait')}</p>`:m?`<p class="dres">${t('dayYou',m.score,m.rank)}</p>`:d.tried?`<p>${t('dayUsed')}</p>`:''}
  ${ME?`<p>${d.streak?t('dayStreak',d.streak,d.best):t('dayNone')}</p>`:''}<ul class="bdg">${BADGE.map((n,k)=>`<li${d.best>=n?' class="on"':''}><b>${n}</b>${TX[lang].badges[k]}</li>`).join('')}</ul>
  <ol class="lb">${d.top.map(p=>`<li${m&&p.rank===m.rank?' class="me"':''}><span>${p.rank}. ${esc(p.name)}</span><b>${p.score} <i>${dur(Math.round(p.secs))}</i></b></li>`).join('')||`<li>${t('dayEmpty')}</li>`}</ol>
  <p class="small">${t('dayNext',cdB())}</p>`}<p class="small" id="net"></p>
  <div class="row">${can?actBtn('dayGo','go',t('playBtn')):d&&!ME?actBtn('name','go',t('lbName')):''}${d&&d.gift&&d.gift.taken?actBtn('gift','alt',t('gift')):''}${actBtn(S.mode==='pause'?'menu':'home','alt',t(S.mode==='pause'?'back':'home'))}</div>`,false,dayCard);
}
function dayGo(){
  const token=ME.token,b=card.querySelector('[data-act=dayGo]'),no=k=>{b.disabled=false;note(t(k))};b.disabled=true;note(t('wait'));
  post('daily',{token,go:true}).then(r=>{
    if(redraw!==dayCard)return;
    if(!r.day){if(r.status===401)forget();dayLoad();return no(r.error==='played'?'dayUsed':'netErr')}
    enter(()=>{CH=CO=null;rmOff();DY={token,day:r.day};playBare(r.level,r.seed,tip(r.level))},r.level);
  },()=>no('netErr'));
}
// a daily shift that ran out of lives counts too, with the points it had
function dayDone(){
  if(S.mode==='done')fanfare();
  DQ.push({...DY,log:S.log});daySave();DY=null;dayCard();dayLoad();
}
// Günlük giriş hediyesi (gift.js): the server hands it out when the game opens; the card shows once a day on the home screen, and from the daily card
const giftTx=n=>giftOf(n).map(([id,k])=>itN(id)+(k>1?' ×'+k:'')).join(' + ');
function giftCard(){
  const g=DAY&&DAY.gift;if(!g)return dayCard();
  P.seen=DAY.day;save();cdAt=0;const w=g.n-1-(g.n-1)%7;
  show(`<h2>${t('gift')}</h2><p>${t('giftGot',giftTx(g.n))} ${t(g.n>1?'giftDay':'giftOne',g.n)}</p>
  <ol class="gft">${GIFTS.map((_,k)=>w+k+1).map(n=>`<li${n===g.n?' class="on" aria-current="true"':n<g.n?' class="was"':''}><b>${n}</b>${giftTx(n)}</li>`).join('')}</ol>
  <p>${t('giftNext',giftTx(g.n+1))}</p><p class="small">${t('giftUse')}</p>
  <div class="row">${DAY.tried?'':actBtn('day','go',t('day'))}${actBtn(S.mode==='pause'?'menu':'home','alt',t(S.mode==='pause'?'back':'home'))}</div>`,false,giftCard);
}
function heartCard(){
  const n=hearts();cdAt=n<HEARTS?performance.now()+heartIn():0;
  show(`<h2>${t(n?'hearts':'heartNo')}</h2><div class="stars hts" aria-label="${t('heartAria',n)}">${'♥'.repeat(n)}<s>${'♥'.repeat(HEARTS-n)}</s></div>
  <p>${n<HEARTS?t('heartNext',cdB()):t('heartFull')}</p><p>${t('heartP')}</p>
  <div class="row">${n?'':actBtn('day','go',t('day'))+actBtn('shop','alt',t('market'))}${LN&&bell==='prompt'&&n<HEARTS?actBtn('bell','alt',t('bell')):''}${actBtn(S.mode==='pause'?'menu':'home','alt',t(S.mode==='pause'?'back':'home'))}</div>`,false,heartCard);
}
const DAILY={gift:()=>hop(giftCard),day:()=>hop(()=>{dayCard();dayLoad()}),dayGo,heart:()=>hop(heartCard),bell:()=>bellAsk().then(()=>{if(redraw===heartCard)heartCard()})};
dayLoad();
addEventListener('online',dayLoad);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)dayLoad()});
