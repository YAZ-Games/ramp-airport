// Can (♥), the same file in every Ramp game: five hearts for the career, one back every 30 minutes. A shift takes a heart when it
// starts and gives it back when it is passed, so a shift lost, left, restarted or closed costs one.
// It is one number, P.full: the moment every heart is back, on the server's clock. P.off is that clock minus this device's, as last heard
// from the server (daily.js), so moving the device's clock ahead gains nothing once the game is online.
const HEARTS=5,HEAL=30*60e3;
const now=()=>Date.now()+P.off;
const hearts=()=>{P.full=Math.min(P.full,now()+HEARTS*HEAL);return HEARTS-Math.ceil(Math.max(0,P.full-now())/HEAL)};
const heartIn=()=>hearts()<HEARTS?(P.full-now()-1)%HEAL+1:0; // ms until the next one
function heart(d){hearts();P.full=Math.max(P.full,now())+d*HEAL;save();bells()} // 1 takes a heart, -1 gives it back
// iOS app only: a notice on the phone for each heart coming back, set up here with no server. The permission is asked for from the hearts card.
const LN=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;
let bell='',bellQ=Promise.resolve(); // bell: 'prompt' until the player has answered iOS
const bells=()=>{bellQ=bellQ.then(async()=>{
  if(!LN)return;
  bell=(await LN.checkPermissions()).display;
  await LN.cancel({notifications:[1,2,3,4,5].map(id=>({id}))});
  const n=HEARTS-hearts();
  if(bell==='granted'&&n)await LN.schedule({notifications:Array.from({length:n},(_,k)=>({id:k+1,title:t('title'),body:t(k?'heartOne':'heartAll'),schedule:{at:new Date(P.full-P.off-k*HEAL)}}))});
}).catch(()=>{});return bellQ};
const bellAsk=()=>LN.requestPermissions().then(bells,()=>{});
