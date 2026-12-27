// Hearts (parts/heart.js) on a fake clock, with a stand-in for the phone's notifications: node tools/test_heart.js
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const MIN=60e3;let T=1e12,set=[],perm='granted';
const LocalNotifications={checkPermissions:async()=>({display:perm}),requestPermissions:async()=>{perm='granted'},cancel:async({notifications:l})=>{set=set.filter(n=>!l.some(c=>c.id===n.id))},schedule:async({notifications:l})=>{set.push(...l)}};
class D extends Date{static now(){return T}}
const P={full:0,off:0},ctx={P,Date:D,Math,Array,Promise,save(){},t:(k,n)=>k,window:{Capacitor:{Plugins:{LocalNotifications}}}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../parts/heart.js'),'utf8')+';this.H={hearts,heart,heartIn,bells,bellAsk}',ctx);
const{hearts,heart,heartIn,bells,bellAsk}=ctx.H,at=()=>set.map(n=>[(n.schedule.at-T)/MIN,n.body]).sort((a,b)=>a[0]-b[0]);
(async()=>{
  assert.equal(hearts(),5,'a new player has five');assert.equal(heartIn(),0);
  heart(1);assert.deepEqual([hearts(),heartIn()/MIN],[4,30]);
  T+=5*MIN;heart(-1);assert.deepEqual([hearts(),heartIn()],[5,0],'a passed shift gives it back');
  for(let k=0;k<3;k++)heart(1);
  assert.equal(hearts(),2);await bells();
  assert.deepEqual(at(),[[30,'heartOne'],[60,'heartOne'],[90,'heartAll']],'one notice per heart, the last one says all are back');
  T+=31*MIN;assert.deepEqual([hearts(),heartIn()/MIN],[3,29]);
  heart(-1);await bells();assert.deepEqual(at(),[[29,'heartAll']],'the old notices are gone');
  for(let k=0;k<9;k++)heart(1);assert.equal(hearts(),0);assert(heartIn()<=30*MIN);
  // the device's clock moved ahead offline fills the hearts, and the server's clock takes them back
  T+=24*60*MIN;assert.equal(hearts(),5);heart(1);P.off=-24*60*MIN;assert.equal(hearts(),0,'nothing gained');
  T+=30*MIN;assert.equal(hearts(),1,'and never more than two and a half hours to wait');
  P.off=0;P.full=0;perm='prompt';heart(1);await bells();assert.deepEqual(set,[],'no notice without permission');
  await bellAsk();assert.deepEqual(at(),[[30,'heartAll']],'allowed: the waiting ones are set');
  console.log('hearts ok');
})().catch(e=>{console.error(e);process.exit(1)});
