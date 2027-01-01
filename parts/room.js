// Odalar (Faz 5): Gerçek Zamanlı Yarış and Co-op Bulut. The two pages talk over Supabase Realtime, spoken straight on a WebSocket
// (Phoenix channels), so the game loads no library. api/room.js hands out the seeds and replays the shifts.
const RT='wss://fbiclnctzehljwutfpnf.supabase.co/realtime/v1/websocket?apikey=sb_publishable_6-lRZa3ctQfliUjzvTrn6w_sR-HJZW0&vsn=1.0.0'; // a publishable key: made for pages, it opens public channels only
const KEY=Math.random().toString(36).slice(2),PC=['#ff4fa3','#33d6c8']; // this page's presence key; player 1's and player 2's colours in Co-op Bulut
let ws=null,wsRef=0,hb=0,LOB=null,RM=null,rmMode='race',rmPub=true,rmList=[],rmEr='';
const CHS={};
// closes the socket: the free plan counts open connections (200), so nothing stays open outside the rooms
function rmOff(){
  if(RM&&!RM.side&&!RM.n)post('room',{code:RM.code,close:true,token:ME&&ME.token}).catch(()=>{}); // a host who never started: the room stops counting as open
  for(const k in CHS)delete CHS[k];clearInterval(hb);if(ws){ws.onclose=null;ws.close();ws=null}RM=LOB=null}
// a channel: h.msg gets the other page's broadcasts, h.who the other members' presence after every change, h.fail a lost connection
function chan(name,meta,h){
  if(!ws){
    ws=new WebSocket(RT);ws.onmessage=e=>{try{const m=JSON.parse(e.data),c=CHS[m.topic];if(c)c.on(m)}catch(x){console.error(x)}};
    ws.onopen=()=>{hb=setInterval(()=>ws&&ws.send('{"topic":"phoenix","event":"heartbeat","payload":{},"ref":"0"}'),25000)};
    ws.onclose=()=>{ws=null;clearInterval(hb);for(const k in CHS){const c=CHS[k];delete CHS[k];c.h.fail()}};
  }
  const topic='realtime:ramp-airport-'+name,jr=String(++wsRef),w=ws,mem={};
  const out=(event,payload,ref=String(++wsRef))=>{if(w.readyState===1)w.send(JSON.stringify({topic,event,payload,ref,join_ref:jr}))};
  const c=CHS[topic]={h,
    on(m){
      if(m.event==='phx_reply'&&m.ref===jr){if(m.payload.status!=='ok'){delete CHS[topic];return h.fail()}c.ok=1;if(meta)c.track(meta)}
      else if(m.event==='presence_state'||m.event==='presence_diff'){
        // a late joiner can get an empty state and the others as joins: both are merged into one list
        const d=m.event==='presence_state'?{joins:m.payload}:m.payload;for(const k in d.leaves)delete mem[k];Object.assign(mem,d.joins);
        if(h.who)h.who(Object.keys(mem).filter(k=>k!==KEY).map(k=>mem[k].metas[0]))}
      else if(m.event==='broadcast'){if(h.msg&&m.payload&&m.payload.payload)h.msg(m.payload.payload)}
      else if(m.event==='phx_error'||m.event==='phx_close'){delete CHS[topic];h.fail()}
    },
    track(m){meta=m;if(c.ok)out('presence',{type:'presence',event:'track',payload:m})},
    send:p=>out('broadcast',{type:'broadcast',event:'m',payload:p}),
    leave(){out('phx_leave',{});delete CHS[topic]}};
  const join=()=>out('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:KEY,enabled:true},postgres_changes:[],private:false}},jr);
  w.readyState===1?join():w.addEventListener('open',join);
  return c;
}

// the rooms screen of a mode: the open rooms (their hosts' presence in the lobby channel), a code box and two ways to open a room
const rmT=()=>t(rmMode==='race'?'race':'coopNet');
function rooms(mode){
  rmMode=mode;
  if(!navigator.onLine)return chErr('rmNet',rmT());
  rmOff();rmEr='';rmList=[];
  LOB=chan('lobby',null,{who:l=>{rmList=l;rmRows()},fail:()=>{rmEr='netErr';rmRows()}});
  roomsCard();
}
function roomsCard(){
  show(`<h2>${rmT()}</h2><p>${t(rmMode==='race'?'rcP':'cbP')}</p><p><b>${t('rmList')}</b></p><ol class="lb" id="rml"></ol>
  <form class="row"><input id="rc" class="cin" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${t('rmCode')}" placeholder="${t('rmCode')}"><button class="go" data-act="rmJoin" type="submit">${t('rmJoin')}</button></form>
  <div class="row">${actBtn('rmPub','go',t('rmPub'))}${actBtn('rmPriv','alt',t('rmPriv'))}${actBtn('home','alt',t('home'))}</div>`,true,roomsCard);
  rmRows();
}
function rmRows(){
  const e=$('rml'),l=rmList.filter(m=>m&&m.m===rmMode&&/^[A-Z0-9]{6}$/.test(m.c));if(!e||redraw!==roomsCard)return;
  e.innerHTML=l.map(m=>`<li><span>${esc(m.n||t('rmAnon'))}${m.m==='race'&&Number.isInteger(m.l)&&LV[m.l]?' · '+nm(LV[m.l]):''}</span><button class="go" data-rj="${m.c}" type="button">${t('rmJoin')}</button></li>`).join('')||`<li>${t(rmEr||'rmNone')}</li>`;
}
function rmErr(k){
  const m=rmMode;rmOff();
  show(`<h2>${rmT()}</h2><p>${t(k)}</p><div class="row">${actBtn(m==='race'?'race':'coopNet','go',t('back'))}${actBtn('home','alt',t('home'))}</div>`);
}
const rmWait=k=>show(`<h2>${rmT()}</h2><p>${t(k)}</p><div class="row">${actBtn('home','alt',t('cancel'))}</div>`);
const myName=()=>ME?ME.name:'';
// the host: a race at the airport they picked, co-op at Sinop. A public room shows in the lobby until someone joins.
function rmMake(li){
  rmWait('wait');
  post('room',{mode:rmMode,level:li,token:ME&&ME.token}).then(r=>{
    if(r.status===429)return waitCard(r.wait,rmMode==='race'?'race':'coopNet');
    if(!r.code)return rmErr('netErr');
    RM={mode:rmMode,side:0,code:r.code,run:r.run,li:r.level,seed:r.seed,total:0,n:0};
    if(rmPub&&LOB)LOB.track({c:r.code,m:rmMode,n:myName(),l:r.level});
    rmChan();rmHostCard();
  },()=>rmErr('netErr'));
}
function rmHostCard(){show(`<h2>${rmT()}</h2><p class="code">${RM.code}</p><p>${t(rmPub?'rmWaitPub':'rmWaitPriv')}</p><p class="small">${RM.mode==='race'?tip(RM.li):t('cbP')}</p><div class="row">${actBtn('home','alt',t('cancel'))}</div>`,false,rmHostCard)}
function rmJoin(v){
  const c=String(v).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length!==6)return rmErr('rmGone');
  rmWait('rmJoining');
  post('room',{code:c,token:ME&&ME.token}).then(r=>{
    if(!r.mode)return rmErr(r.error==='room'?'rmGone':'netErr');
    if(LOB){LOB.leave();LOB=null}
    rmMode=r.mode;RM={mode:r.mode,side:1,code:c,run:r.run,li:r.level,seed:r.seed,rn:r.host||'',total:0,n:0};
    rmChan();RM.wait=setTimeout(()=>{if(RM&&!RM.n)rmErr('rmNoHost')},10000); // the host starts the shift as soon as they see the guest
  },()=>rmErr('netErr'));
}
function rmChan(){
  RM.ch=chan(RM.code,{s:RM.side,n:myName()},{msg:rmMsg,fail:()=>rmGone(1),who:l=>{
    const o=l.find(m=>m&&m.s===1-RM.side);
    if(o){RM.rn=String(o.n||'');if(!RM.on){RM.on=1;if(!RM.side)rmGo()}}else if(RM.on){RM.on=0;rmGone()}}});
}
function rmGo(){if(LOB){LOB.leave();LOB=null}RM.ch.send({e:'go',li:RM.li,seed:RM.seed});rmPlay()}
function rmPlay(){
  clearTimeout(RM.wait);RM.n++;
  Object.assign(RM,{live:0,q:[],qi:0,ht:0,G:null,seen:performance.now(),rv:null,ls:'',at:0,rend:0,res:null,last:null,ok:0,note:'',err:0,ag:0,ao:0,rvSet:0,rvErr:0});
  enter(()=>{if(!RM)return;playBare(RM.li,RM.seed,tip(RM.li),RM.mode);Object.assign(RM,{live:1,sent:0,st:-1,tu:-1})},RM.li);
}
// the other player left (or this page lost its connection): before the start that ends the room, in a race the one still in wins
function rmGone(lost){
  if(!RM||RM.mode==='race'&&RM.rend){if(RM&&redraw===rcCard)rcCard();return} // a rival who has finished may go, the rematch goes with them
  if(!RM.n)return rmErr(lost?'rmLost':'rmNoHost');
  const live=S.mode==='play'||S.mode==='pause';
  if(RM.mode==='race'){if(lost)return void banner(t('rmLost'));RM.left=1;if(live)S.mode='end';return rcCard()}
  RM.gone=lost?'rmLost':'rmLeft';if(live)S.mode='end';cbCard();
}
function rmMsg(m){
  if(!RM)return;
  const live=RM.live&&(S.mode==='play'||S.mode==='pause'),co=RM.mode==='coop';
  if(m.e==='go'&&RM.side&&(co||!RM.n)){if(co&&Number.isInteger(m.li)&&LV[m.li]){RM.li=m.li;RM.seed=m.seed>>>0}rmPlay()} // a race guest keeps the seed the server gave
  else if(m.e==='s'&&!co){RM.rv={s:m.s|0,b:m.b|0,l:m.l|0};hud()}
  else if(m.e==='f'&&!co&&live){S.log.push([S.tick,-3]);S.pend++} // the rival's five in a row: a stuck switch here, logged for the replay
  else if(m.e==='rv'&&!co&&!live){RM.ao=1;rvGo()}
  else if(m.e==='end'&&!co){RM.rend=1;post('room',{run:RM.run}).then(rcRes,()=>{})}
  else if(m.e==='end'&&RM.side){RM.last={over:!!m.over,sc:m.sc|0};RM.total=m.tot|0;if(live)S.mode='end';cbCard()}
  else if(m.e==='tap'&&!RM.side&&live&&S.cd<=0&&S.turn===1&&G.sw.includes(m.n)){if(flip(m.n))S.log.push([S.tick,m.n,1])}
  else if(m.e==='m'&&RM.side&&Number.isInteger(m.i)&&Array.isArray(m.m)&&m.m.every(e=>Array.isArray(e)&&Number.isInteger(e[0])&&Number.isInteger(e[1]))){
    if(m.i>RM.q.length)return RM.ch.send({e:'re',i:RM.q.length}); // a gap: ask the host to send again from there
    RM.q.push(...m.m.slice(RM.q.length-m.i));RM.ht=Math.max(RM.ht,m.t|0);RM.seen=performance.now();
  }
  else if(m.e==='re'&&!RM.side&&Number.isInteger(m.i))RM.sent=Math.min(RM.sent,m.i);
  else if(m.e==='slow'&&co)slowDown(RM.side); // the host passes a guest's Slow on, the guest only applies it
}
// every frame: a race sends this side's score a few times a second, the co-op host its log and clock
function rmTick(){
  if(!RM||!RM.ch||!RM.live)return;
  const now=performance.now(),live=S.mode==='play'||S.mode==='pause';
  if(RM.mode==='race'){const s=`${S.score},${S.ok},${S.lives}`;if(live&&s!==RM.ls&&now-RM.at>300){RM.ch.send({e:'s',s:S.score,b:S.ok,l:S.lives});RM.ls=s;RM.at=now}return}
  if(S.turn!==RM.tu){RM.tu=S.turn;hud()}
  const more=RM.sent<S.log.length;
  if(!RM.side&&(more||RM.st!==S.tick)&&now-RM.at>(more?100:250))cbSend(now);
}
function cbSend(now){RM.ch.send({e:'m',i:RM.sent,m:S.log.slice(RM.sent),t:S.tick});RM.sent=S.log.length;RM.st=S.tick;RM.at=now}
// Co-op Bulut, the guest: its copy of the shift runs only as far as the host's clock, on the host's layout, applying each move on its tick.
// It draws on its own layout; the simulation only ever sees the host's.
function follow(dt){
  const lag=RM.ht-S.tick;
  acc+=lag>180?(lag-30)*DT:dt*(lag>30?1.25:1); // far behind (a hidden tab): jump; a little behind: catch up
  for(;acc>=DT&&S.tick<RM.ht&&S.mode==='play';acc-=DT){
    for(let e;(e=RM.q[RM.qi])&&e[0]<=S.tick;RM.qi++){if(e[1]===-1)RM.G=geo(S.L,!!e[2],e[3],e[4]);else flip(e[1])}
    const g=G;G=RM.G;step(DT);G=g;
  }
  if(S.tick>=RM.ht)acc=0;
  if(performance.now()-RM.seen>1500&&banT<=0)banner(t('coWait'),1);
}
// a shift's end: a race sends the log and shows both results; the co-op host sends it and moves the room on, the guest waits for the host's word
function rmEnd(){
  if(RM.mode==='race'){
    rcCard();if(RM.ch)RM.ch.send({e:'s',s:S.score,b:S.ok,l:S.lives});
    post('room',{run:RM.run,log:S.log}).then(r=>{if(!RM)return;if(!r.race){RM.err=1;return rcCard()}rcRes(r);if(RM.ch)RM.ch.send({e:'end'})},()=>{if(RM){RM.err=1;rcCard()}});
    return;
  }
  if(RM.side)return;
  const over=S.mode==='over';if(RM.ch)cbSend(0);
  RM.last={over,sc:S.score};if(!over){RM.total+=S.score;RM.note='saving'}
  if(RM.ch)RM.ch.send({e:'end',over,sc:S.score,tot:RM.total});
  cbCard();
  if(!over)post('room',{run:RM.run,log:S.log}).then(r=>{RM.ok=r.done;RM.note=r.done?'':'notSaved'},()=>{RM.note='notSaved'}).then(()=>{if(RM&&redraw===cbCard)cbCard()});
}
function rcRes(r){
  if(!RM||!r||!r.race)return;
  RM.res=r.race;const live=S.mode==='play'||S.mode==='pause',o=RM.res.rows[1-RM.side];
  if(r.race.win!=null&&!RM.rvSet){RM.rvSet=1;cdAt=performance.now()+r.race.rv*1000} // the rematch window, as the server counts it
  if(live&&RM.res.win===RM.side){S.mode='end';hush()} // the rival lost every life: the race is won here and now
  if(!live||S.mode==='end')rcCard();else if(o&&o.done)banner(t('rcDone'),4);
}
function rcCard(){
  const r=RM.res,me=RM.side,w=RM.left?me:r?r.win:null,rv=r&&r.win!=null&&!RM.left&&RM.on&&r.left>0&&!RM.rvErr&&cdAt>performance.now();
  const row=(x,k)=>{const mine=k===me;return`<li${mine?' class="me"':''}><span>${mine?t('rcYou'):esc(x.name||RM.rn||t('rcRival'))}${x.first?' · +100':''}${x.done===false?' · '+t('rcOut'):x.done==null&&!mine&&!RM.left?' · '+t('rcOn'):''}</span><b>${x.done!=null?x.score:mine?S.score:RM.rv?RM.rv.s:0}</b></li>`};
  show(`<h2>${t(w==null?'rcWait':w<0?'coTie':w===me?'rcWin':'rcLose')}</h2>${RM.left?`<p>${t('rmLeft')}</p>`:''}
  ${r?`<ol class="lb">${r.rows.map(row).join('')}</ol>`:''}<p class="small">${t(RM.err?'notSaved':r||RM.left?'rcRule':'saving')}</p>
  ${rv?`<p>${RM.ag?t('rvWait')+' ':RM.ao?t('rvAsk')+' ':''}${t('rvTime',cdB())} ${rvLeft(r.left)}</p>`:RM.rvErr?`<p>${t('rvNo')}</p>`:''}
  <div class="row">${rv&&!RM.ag?actBtn('rv','go',t('rv')):''}${actBtn('home',rv?'alt':'go',t('home'))}</div>`,false,rcCard);
}
// a rematch once both have asked: each side gets its own run of the new race from the server, then both start
function rvGo(){
  if(!RM.ag||!RM.ao)return rcCard();
  const no=()=>{if(RM){RM.rvErr=1;rcCard()}};
  post('room',{run:RM.run,rematch:true}).then(r=>{if(!RM)return;if(!r.run)return no();Object.assign(RM,{run:r.run,seed:r.seed,li:r.level});rmPlay()},no);
}
function cbCard(){
  const l=RM.last,end=RM.gone||!l||l.over||RM.li>=LV.length-1,host=!RM.side;
  show(`<h2>${end?t('coEndH'):t('doneH',nm(LV[RM.li]))}</h2>${RM.gone?`<p>${t(RM.gone)}</p>`:''}
  <p>${!l?t('cbTot',RM.total):l.over?t('cbOver',RM.total):t('cbDone',l.sc,RM.total)+(RM.li>=LV.length-1?' '+t('coAll'):'')}</p>
  ${!end&&!host?`<p>${t('cbWait')}</p>`:''}<p class="small">${t(RM.note||(ME&&RM.rn?'cbBoard':'cbNoBoard'))}</p>
  <div class="row">${host&&!end&&RM.ok?actBtn('cbNext','go',t('cbNext')):''}${actBtn('home',end?'go':'alt',t('home'))}</div>`,false,cbCard);
}
function cbNext(){
  RM.ok=0;RM.note='wait';cbCard();
  post('room',{run:RM.run,next:true}).then(r=>{if(!r.run){RM.note='netErr';return cbCard()}Object.assign(RM,{run:r.run,seed:r.seed,li:r.level});RM.ch.send({e:'go',li:RM.li,seed:RM.seed});rmPlay()},()=>{RM.note='netErr';cbCard()});
}
// the co-op board: pairs, each with the sum of their best shared score at every airport
function coLbCard(){
  show(`<h2>${t('coLb')}</h2><p>${t('coLbInfo')}</p><ol class="lb" id="lbl"><li>${t('wait')}</li></ol><div class="row">${actBtn('lb','go',t('back'))}</div>`,false,coLbCard);
  fetch(API+'top?coop=1').then(r=>r.ok?r.json():Promise.reject()).then(d=>{if($('lbl'))$('lbl').innerHTML=d.top.map((p,k)=>`<li><span>${k+1}. ${esc(p.a)} + ${esc(p.b)}</span><b>${p.total}</b></li>`).join('')||`<li>${t('lbEmpty')}</li>`},()=>{if($('lbl'))$('lbl').innerHTML=`<li>${t('netErr')}</li>`});
}
const ROOM={rv:()=>{RM.ag=1;RM.ch.send({e:'rv'});rvGo()},race:()=>hop(()=>rooms('race')),coopNet:()=>hop(()=>rooms('coop')),rmJoin:()=>rmJoin($('rc').value),cbNext,coLb:()=>hop(coLbCard),
  rmPub:()=>{rmPub=true;rmMode==='race'?hop(()=>levels('rc')):rmMake(0)},rmPriv:()=>{rmPub=false;rmMode==='race'?hop(()=>levels('rc')):rmMake(0)}};
