// Offline play for a named player, the same on the web and in the iOS app. The server hands out single-use seeds ahead
// (the flight pack, api/pack.js): a shift whose start gets no answer in 2 s plays the next seed for its airport.
// Every finished shift, online or offline, waits in FL.q until finish has answered it, oldest first.
const FLY='ramp-airport-fly';
let FL=(()=>{try{const f=JSON.parse(localStorage.getItem(FLY));if(f&&Array.isArray(f.pack)&&Array.isArray(f.q)&&Array.isArray(f.burn))return f}catch(e){}return{pack:[],q:[],burn:[]}})();
const flySave=()=>{try{localStorage.setItem(FLY,JSON.stringify(FL))}catch(e){}};
function flyClear(){FL={pack:[],q:[],burn:[]};flySave()}
// the next seed for airport i, the one that runs out first; it is spent from here on, so a shift left halfway burns it
function flySeed(i){
  const s=FL.pack.filter(s=>s.level===i&&Date.parse(s.exp)>Date.now()).sort((a,b)=>Date.parse(a.exp)-Date.parse(b.exp))[0];
  if(s){FL.pack=FL.pack.filter(x=>x!==s);FL.burn.push(s.run);flySave()}
  return s||null;
}
let cardRun=null; // the shift whose end card is open, so its line can say how the send went
// pts: the shift brings a leaderboard score (finished, no item used)
function queue(run,log,pts){FL.burn=FL.burn.filter(r=>r!==run);FL.q.push({run,log,pts});flySave();cardRun=run;sync()}
// sends the queue in order: an answer settles a shift for good (a refusal too, so nothing is counted twice); no answer keeps it for next time
let busy=0;
async function sync(){
  if(busy)return void(busy=2);busy=1;let sent=0;
  try{
    for(let q;ME&&(q=FL.q[0]);){
      const r=await post('finish',{token:ME.token,run:q.run,log:q.log}).catch(()=>null);
      if(!r||r.status>=500){if(q.run===cardRun)note(t('flyWait'));break}
      if(q.run===cardRun)note(r.total==null?t('notSaved'):r.ranked?t('saved',r.total):t('unranked'));
      if(r.status===401){forget();break}
      FL.q.shift();flySave();sent=1;if(r.inv)SHOP={...SHOP,prim:r.prim,inv:r.inv};
    }
    if(ME)await refill();
  }finally{const again=busy===2;busy=0;if(sent){shopLoad();if(redraw===lbCard)lbCard()}if(again)sync()}
}
// tops up the pack; which airports are open is the server's call. A seed in a shift being played now isn't burnt.
async function refill(){
  const live=(S.mode==='play'||S.mode==='pause')&&S.fly&&S.fly.run,burn=FL.burn.filter(r=>r!==live);
  const r=await post('pack',{token:ME.token,burn}).catch(()=>null);
  if(r&&r.status===401)return forget();
  if(!r||!r.pack)return;
  FL.burn=FL.burn.filter(b=>!burn.includes(b));
  FL.pack=r.pack.filter(s=>!FL.burn.includes(s.run)&&!FL.q.some(q=>q.run===s.run));flySave();
}
function setMe(r){SHOP=null;ME={name:r.name,token:r.token};try{localStorage.setItem(MEKEY,JSON.stringify(ME))}catch(e){}flyClear();sync()}

// Settings: deleting the name (App Store rule 5.1.1(v)) and moving it to another device with a short code. Both need the server.
const ACC=()=>ME?actBtn('move','alt',t('moveBtn'))+actBtn('del','alt',t('delBtn')):actBtn('code','alt',t('codeBtn'));
function delCard(){show(`<h2>${t('delBtn')}</h2><p>${t('delP',esc(ME.name))}</p><div class="row">${actBtn('delGo','go',t('delGo'))}${actBtn('settings','alt',t('cancel'))}</div><p class="small" id="net"></p>`,false,delCard)}
function delGo(){
  note(t('wait'));
  // 401: the name is already gone from the server (deleted or moved elsewhere), so this device lets go of it too
  post('delete',{token:ME.token}).then(r=>{if(!r.ok&&r.status!==401)return note(t('netErr'));forget();SHOP=null;anon=false;
    show(`<h2>${t('delBtn')}</h2><p>${t('delDone')}</p><div class="row">${actBtn('intro','go',t('home'))}</div>`)},()=>note(t('netErr')));
}
let moveCode=null;
function moveCard(){
  const c=moveCode;
  show(`<h2>${t('moveBtn')}</h2>${c?`<p class="code">${c.code.slice(0,4)} ${c.code.slice(4)}</p><p>${t('moveP',c.min)}</p><p class="small">${t('moveNote')}</p>`:`<p id="net">${t('wait')}</p>`}
  <div class="row">${actBtn('settings',c?'go':'alt',t(c?'done':'back'))}</div>`,false,moveCard);
}
function moveGo(){
  moveCode=null;moveCard();sync(); // shifts still waiting here go out before the key changes hands
  post('move',{token:ME.token}).then(r=>{if(r.status===401)forget();if(!r.code)return note(t('netErr'));moveCode=r;if(redraw===moveCard)moveCard()},()=>note(t('netErr')));
}
let codeMsg='',codeVal='';
function codeCard(){
  show(`<h2>${t('codeBtn')}</h2><p>${t(codeMsg||'codeP')}</p><form class="row"><input id="mc" class="cin" maxlength="9" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" aria-label="${t('codePh')}" placeholder="${t('codePh')}" value="${esc(codeVal)}"><button class="go" data-act="codeGo" type="submit">${t('codeGo')}</button>${actBtn('intro','alt',t('back'))}</form>`,false,codeCard);
}
function codeGo(){
  codeVal=$('mc').value;
  post('move',{code:codeVal}).then(r=>{if(!r.token){codeMsg='codeBad';return codeCard()}
    codeMsg=codeVal='';anon=false;setMe(r);show(`<h2>${t('codeBtn')}</h2><p>${t('moved',esc(r.name))}</p><div class="row">${actBtn('intro','go',t('home'))}</div>`)},()=>{codeMsg='netErr';codeCard()});
}
const NET={del:()=>hop(delCard),delGo,move:()=>hop(moveGo),code:()=>hop(codeCard),codeGo};

// back online, back in the app, or just opened: send what waits and top up the pack
addEventListener('online',sync);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
sync();
