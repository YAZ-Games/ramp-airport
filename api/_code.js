// Room, challenge and transfer codes: no I/1, L, O/0, because codes get read out and typed.
const crypto=require('crypto');
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// A code with one of these in it is drawn again: rude, hateful or political in Turkish or English, short forms without the vowel too.
// Any new short name or code in the series is checked against it first (docs/kimlik.md).
const BAD=new RegExp('AMC|AMK|AMQ|ANAN|ANAS|ANUS|ASS|CNT|CUM|CUNT|DCK|DDK|DHKP|DKK|FAG|FCK|FET|FGT|FUC|FUK|GAVAT|GAY|GERZ|GTN|GTV|GVT|HTR|KAHPE|KHB|KHP|KKK|KNT|MANYAK|NAZ|NGG|NGR|PCH|PEN[1Y]?S|PKK|PNS|PRN|PUSS|PZV|RAPE|RPE|SAPK|SCK|SEX|SHT|SKC|SKER|SKK|SKM|SKN|SKR|SKS|SKT|STFU|SXX|TASAK|TECAV|TSK|TTS|TWAT|VAJ|VJN|WTF|XXX|YARAK|YARR|YPG|YRK|YRR|69|666|88');
const clean=c=>!BAD.test(c);
const newCode=n=>{for(;;){const c=Array.from({length:n},()=>ABC[crypto.randomInt(ABC.length)]).join('');if(clean(c))return c}};
module.exports={newCode,clean};
