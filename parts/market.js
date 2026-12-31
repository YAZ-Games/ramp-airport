// Market and Başarılar (yaz-games/basari-market/kurallar.md): the wallet, the two cards and the strip that announces a new star.
// The same file in Airport and Port. PRICE, HEART, ACH and REW are in shop.js; wide() opens a card with its buttons, in b.js.
// A nameless player's prim and items are in P, on this device; a named player's come from the server and are null until it answers.
let SHOP=null,shopErr=false;
const wallet=()=>ME?SHOP&&SHOP.prim!=null?SHOP:null:{prim:P.prim,inv:P.inv};
const cardBack=()=>actBtn(S.mode==='demo'?'intro':S.mode==='pause'?'menu':'levels','alt',t('back'));
// every call to the shop also hands out the stars earned since the last one
const shop=body=>{const token=ME.token;return post('shop',{token,...body},8000).then(r=>{
  if(!ME||ME.token!==token)throw{};
  if(r.status===401)forget();
  if(!r.inv)throw r;
  SHOP=r;shopErr=false;
  // the heart bought on this device is added once, here, even when the answer to the buy itself got lost
  if(P.ord&&r.ord===P.ord){P.ord='';heart(-1);homeStats()}
  won.push(...r.won);toast();
})};
const shopDraw=()=>{if((redraw===shopCard||redraw===achCard)&&!ov.hidden)redraw()};
const shopLoad=()=>ME?shop({}).catch(()=>{shopErr=true}).then(shopDraw):Promise.resolve();
const ware=(name,what,has,btn)=>`<div class="it"><div><b>${name}</b><span>${what}</span><i>${has}</i></div>${btn}</div>`;
function shopCard(){
  const w=wallet(),n=hearts();
  const row=(id,name,what,has,pr,k,no)=>ware(name,what,has,`<button class="go" data-buy="${id}" type="button"${no||w.prim<pr?' disabled':''}>${no||t('price',pr)+(k>1?' · '+t('pack',k):'')}</button>`);
  wide(`<h2>${t('market')}</h2><p>${w?t('shopPrim',w.prim):t(shopErr?'shopOff':'wait')}</p>${w?`<div class="shop">${row('heart',...TX[lang].can,t('canHas',n),HEART,1,n<HEARTS?'':t('canFull'))
    +PRICE.map(([id,pr,k])=>row(id,itN(id),itD(id),t('owned',w.inv[id]|0),pr,k,'')).join('')}</div>`:''}
  <p class="small" id="net"></p><p class="small">${t('shopP')}${ME?'':' '+t('shopAnon')}</p>`,cardBack(),shopCard);
}
function buy(id){
  const can=id==='heart',[,pr,k]=PRICE.find(i=>i[0]===id)||[id,HEART,1],ok=()=>{beep(784,.15);shopDraw()};
  if(can&&hearts()>=HEARTS)return shopDraw();
  if(!ME){
    if(P.prim<pr)return;
    P.prim-=pr;if(can)heart(-1);else P.inv[id]=(P.inv[id]|0)+k;
    save();return ok();
  }
  // a heart's order number is kept until the server has answered it, so asking again never costs twice
  if(can&&!P.ord){P.ord=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);save()}
  shop(can?{buy:id,ord:P.ord}:{buy:id}).then(ok,r=>{if(r.status===402){P.ord='';save()}else if(redraw===shopCard)note(t('netErr'))});
}
function achCard(){
  const a=ME&&SHOP&&SHOP.ach;
  wide(`<h2>${t('ach')}</h2><p>${t(!ME?'achAnon':a?'achP':shopErr?'achOff':'wait')}</p>${!ME||a?`<div class="shop">${ACH.map(([id,at])=>{
    const n=a?a[id]:0,k=at.filter(x=>n>=x).length,[name,what]=TX[lang].achs[id],x=at[Math.min(k,2)];
    return ware(name,what.replace('{0}',x),k<3?t('achNext',REW[k]):t('achAll'),`<div class="ast"><b class="stars" aria-label="${t('starsAria',k)}">${starHtml(k)}</b><span>${Math.min(n,x)}/${x}</span></div>`)}).join('')}</div>`:''}`,
    (ME?actBtn('shop','go',t('market')):actBtn('name','go',t('lbName')))+cardBack(),achCard);
}
// new stars show one at a time at the top of the screen, never over a shift
let won=[],toastT=0;
function toast(){
  if(toastT||!won.length)return;
  const e=$('toast'),wait=S.mode==='play'||S.mode==='pause';
  if(!wait){const[id,k]=won.shift();e.textContent=t('won',TX[lang].achs[id][0],'★'.repeat(k),REW[k-1]);e.hidden=false;[659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.14,'triangle'),i*90))}
  toastT=setTimeout(()=>{toastT=0;e.hidden=true;toast()},wait?1000:3500);
}
const MARKET={shop:()=>hop(()=>{shopCard();shopLoad()}),ach:()=>hop(()=>{achCard();shopLoad()})};
