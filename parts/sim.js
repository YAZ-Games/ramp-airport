/* The shift simulation, shared by the game and the score server so both get the same result.
   Nothing here touches the page: sounds, banners and the HUD go through fx, which the game fills in. */
const DEST=[['LHR','Londra','London'],['JFK','New York','New York'],['DXB','Dubai','Dubai'],['FRA','Frankfurt','Frankfurt'],['CDG','Paris','Paris'],['NRT','Tokyo','Tokyo'],['OSL','Oslo','Oslo'],['BER','Berlin','Berlin'],['FCO','Roma','Rome'],['MAD','Madrid','Madrid'],['VIE','Viyana','Vienna'],['DOH','Doha','Doha'],['GYD','Bakü','Baku'],['BCN','Barselona','Barcelona'],['ATH','Atina','Athens'],['ZRH','Zürih','Zurich'],['CPH','Kopenhag','Copenhagen'],['IST','İstanbul','Istanbul'],['ESB','Ankara','Ankara'],['ADB','İzmir','Izmir'],['AYT','Antalya','Antalya'],['JED','Cidde','Jeddah'],['MED','Medine','Medina']];
const COLS=['#E4382B','#2247C9','#FFB000','#D9F06B','#6B1F5C','#FF9EB5','#74C6F0','#17171A'];
// every code keeps one colour in the whole game: one row per colour, in COLS order (tools/test_codes.js)
const TINT=['NRT FCO ADB MQM PEK SYD MEX NBO','IST JFK ATH PVG MEL BOG CAI','DXB MAD ESB BXN HKG AKL GRU','AYT VIE MED SIN GZT VAN','LHR DOH BCN NAV DLM BKK HNL CMN','CDG JED CPH ADA DEL YVR LOS','OSL ZRH GYD NOP KSY SPL ERZ LAX CPT','BER FRA TZX ICN PER ORD JNB'];
const tint=c=>COLS[TINT.findIndex(g=>g.includes(c))];
const LUG=['#2a2d34','#2c4268','#6b2530','#46553b','#7a6349','#666b73','#3a3555'];
const F=1,X='S',O='O',N='N',A='A',GIFT=.15,PET=.12,FAST=4,STORM=8,QUICK=1.35; // N: Santa's sleigh, A: live animals; GIFT, PET: share of those bags where the chute exists
// FAST, STORM: seconds at the end of each L.fast / L.storm cycle when the belts run 1.4x / new plain bags have snowed-over tags
// QUICK: speed of the belts in a level's quick branches (Dec 2026), always on, on top of a speed-up
const win=(t,p,len)=>p>0&&t%p>=p-len;
/* one row per shift: id (Turkish name, also the save key), English name, tree (nested pairs of chutes), desks, v belt px/s,
   gap s between bags, acc s a flight accepts bags, rot flights per chute, odds of suspect / oversize / priority / unreadable-tag bags,
   fault mean s between switch faults, wave s length of a rush cycle (0 = steady flow), tip in Turkish and English,
   then optional fast and storm cycles in s (Faz 3), then optional quick branches: paths into the tree ('0' left, '1' right, '01' ...),
   every belt in those subtrees runs QUICK times faster (Dec 2026) */
const LV=[
 ['Sinop','Sinop',[F,F],1,78,3.4,28,1,0,0,0,0,0,0,'İki uçuş, tek bant. Her valizi kendi uçuşunun arabasına gönder.','Two flights, one belt. Send each bag to the cart of its flight.'],
 ['Kapadokya','Cappadocia',[F,[F,F]],2,80,3.2,32,1,0,0,0,0,0,0,'İki kontuar, üç uçuş.','Two desks, three flights.'],
 ['Kars','Kars',[[F,F],[F,N]],2,82,3.1,36,1,0,0,0,0,0,0,"Üç uçuş ve Noel Baba'nın kızağı. Hediye paketleri kızağa gider.","Three flights and Santa's sleigh. Gift boxes go to the sleigh."],
 ['Trabzon','Trabzon',[[F,F],[F,X]],2,84,3,40,1,.2,0,0,0,0,0,"X-ray'de alarm veren valiz Kontrol odasına gider.",'A bag that sets off the X-ray alarm goes to Security.'],
 ['Mardin','Mardin',[X,[F,[F,F]]],2,85,3,20,2,.14,0,0,0,0,0,'Arabalar tabeladaki saatte kalkar, yerine yeni uçuş gelir.','Carts leave at the time on their sign and a new flight takes the gate.'],
 ['Bodrum','Bodrum',[X,[[F,F],[F,F]]],2,87,2.85,20,2,.13,0,.14,0,0,0,'Altın etiketli öncelikli valiz iki kat puan verir.','Gold-tagged priority bags score double.'],
 ['Dalaman','Dalaman',[[F,[F,F]],[[F,O],X]],2,90,2.65,20,2,.12,.12,.1,0,0,0,'Kayak, sörf, golf: uzun valizler Büyük boy bandına.','Skis, surfboards, golf bags: long items go to the Oversize belt.'],
 ['Adana','Adana',[[[F,F],F],[F,[X,O]]],3,93,2.45,22,2,.12,.1,.1,0,17,0,'Makaslar arıza yapabilir. Kırmızı makasa dokunup sıfırla.','Switches can get stuck. Tap a red switch to reset it.'],
 ['İzmir','Izmir',[[[F,N],[F,O]],[F,[F,X]]],3,96,2.3,22,2,.12,.1,.1,0,15,0,'Yedi çıkış, üç kontuar.','Seven exits, three desks.'],
 ['Antalya','Antalya',[[[F,F],[F,N]],[[F,O],[F,X]]],3,99,2.15,24,2,.12,.1,.12,0,14,0,'Yaz sezonu: sekiz çıkış dolu.','Summer season: all eight exits are busy.'],
 ['Ankara','Ankara',[[[F,X],[F,F]],[[F,N],[O,F]]],3,103,2,18,3,.12,.1,.12,0,13,0,'Akşam yoğunluğu: her çıkıştan üç uçuş kalkar.','Evening rush: three flights leave from every exit.'],
 ['İstanbul','Istanbul',[[[F,F],[F,O]],[[F,X],[N,F]]],3,107,1.9,18,3,.13,.1,.14,0,12,0,'Aktarma merkezi: Türkiye turunun son vardiyası.','The transfer hub: last shift of the Turkey tour.'],
 ['Atina','Athens',[[F,[F,[F,N]]],[X,[F,O]]],3,104,2,20,2,.12,.1,.12,.16,14,0,"Dünya turu başlıyor. Etiketi okunmayan gri valizlerin uçuşu ancak X-ray'de belli olur.",'The world tour begins. A grey bag with an unreadable tag only shows its flight at the X-ray.'],
 ['Viyana','Vienna',[[F,[[F,N],F]],[[F,X],[O,F]]],3,106,1.95,22,2,.12,.1,.12,.15,13,0,'Sekiz çıkış, dört kat makas.','Eight exits, switches four deep.'],
 ['Amsterdam','Amsterdam',[[[F,F],[N,F]],[[O,F],[X,F]]],3,106,2,18,3,.12,.1,.12,.1,13,15,'Aktarma dalgaları: valizler kısa aralıklarla, dalga dalga gelir.','Transfer waves: bags arrive in tight bursts.'],
 ['Frankfurt','Frankfurt',[[[F,[F,N]],F],[[F,X],[F,O]]],3,109,1.9,18,3,.12,.1,.13,.12,12,15,'Dalgalar sıklaşıyor, ağ derinleşiyor.','Waves come faster and the network runs deeper.'],
 ['Paris','Paris',[[[F,F],[X,F]],[[F,[N,F]],O]],3,112,1.85,18,3,.12,.1,.14,.14,11,14,'Okunmayan etiketler artıyor.','More unreadable tags.'],
 ['Londra','London',[[[F,O],[F,N]],[[F,F],[F,X]]],3,115,1.8,18,3,.13,.1,.15,.16,11,14,'Altı uçuş aynı anda açık.','Six flights open at once.'],
 ['Dubai','Dubai',[[F,[[F,F],[F,X]]],[[F,N],[O,F]]],3,118,1.7,18,3,.13,.1,.15,.16,10,13,'Gece aktarmaları: bantlar hiç boş kalmıyor.','Night transfers: the belts never run empty.'],
 ['Tokyo','Tokyo',[[[F,F],[F,X]],[[F,O],[N,F]]],3,122,1.6,18,3,.13,.1,.16,.18,9,12,'Dünyanın en yoğun rampalarından biri.',"One of the world's busiest ramps."],
 ['Seul','Seoul',[[[F,F],[F,A]],[[F,X],[N,F]]],3,106,2,20,3,.12,0,.14,.14,13,0,'Kafesteki evcil hayvanlar Canlı hayvan bandına gider.','Pet carriers go to the Live animals belt.'],
 ['Pekin','Beijing',[[F,[F,A]],[[F,X],[O,[F,N]]]],3,110,1.9,20,3,.12,.1,.14,.16,12,15,'Hayvanlar, uzun valizler ve hediyeler aynı vardiyada.','Pets, long bags and gifts in the same shift.'],
 ['Şanghay','Shanghai',[[[F,A],[F,F]],[[O,F],[X,N]]],3,114,1.85,18,3,.13,.1,.15,.16,11,14,'Liman şehrinde aktarma dalgaları yine başladı.','The transfer waves are back in this port city.'],
 ['Hong Kong','Hong Kong',[[F,[[F,A],X]],[[F,N],[O,F]]],3,108,1.95,20,3,.12,.1,.14,.14,12,0,'Bantlar ara ara hızlanır. Pano turuncu çerçevelenince acele et.','Now and then the belts speed up. Hurry when the board gets an orange frame.',20],
 ['Bangkok','Bangkok',[[[F,N],[A,F]],[[F,X],[F,O]]],3,112,1.9,18,3,.13,.1,.15,.16,11,15,'Hızlanan bantlar ve dalgalar bir arada.','Speed-ups and waves together.',18],
 ['Singapur','Singapore',[[F,[[F,X],N]],[[A,F],[O,F]]],3,116,1.85,18,3,.13,.11,.16,.17,11,14,'Gece gündüz açık bir aktarma merkezi.','A transfer hub that never closes.',17],
 ['Delhi','Delhi',[[[F,O],[F,N]],[[F,A],[X,F]]],3,119,1.8,18,3,.14,.11,.16,.18,10,13,'Asya ayağının son durağı.','Last stop of the Asia leg.',16],
 ['Medine','Medina',[[F,[F,A]],[X,[F,O]]],2,104,2.1,22,2,.12,.1,.12,.1,14,0,'Sakin bir havalimanı. Az uçuş var, acele etmeden çalış.','A calm airport with few flights. Take your time.'],
 ['Cidde','Jeddah',[[[F,F],[F,X]],[[F,A],[O,F]]],3,116,1.8,18,4,.13,.11,.16,.16,11,11,"Mekke'ye gelen yolcular buraya iner. Hac ve umre zamanı yolcular dalga dalga gelir.",'Travellers to Mecca land here. In Hajj and Umrah season they arrive in waves.'],
 ['Erzurum','Erzurum',[[[F,N],[F,F]],[[X,O],[F,A]]],3,108,1.95,20,3,.12,.1,.14,.1,12,0,"Yurda dönüş. Tipide etiketler karla kaplanır, valizin uçuşu X-ray'de belli olur.",'Back home for a shift. In a blizzard the tags get snowed over and only show at the X-ray.',0,26],
 ['Perth','Perth',[[F,[[F,N],F]],[[X,F],[A,O]]],3,114,1.9,18,3,.13,.1,.15,.16,11,14,'Okyanusya ayağı başlıyor. Burada aralık yaz demek, ama hediyeler yine gelir.','The Oceania leg begins. December is summer here, but the gifts still come.',18],
 ['Sidney','Sydney',[[[F,F],[F,N]],[[X,[F,A]],O]],3,118,1.85,18,3,.13,.1,.16,.17,10,13,'Hayvan bandı ağın derininde. Makasları erken çevir.','The pet belt sits deep in the network. Flip early.',17],
 ['Melbourne','Melbourne',[[[F,A],[F,X]],[[F,N],[O,F]]],3,121,1.8,18,3,.14,.11,.16,.18,10,13,'Mor kenarlı bantlar daha hızlı akar. Onlardaki makasları erken çevir.','Belts with purple edges run faster. Set their switches early.',16,0,['1']],
 ['Auckland','Auckland',[[F,[F,[F,[N,A]]]],[[X,F],O]],3,116,1.85,18,3,.14,.1,.16,.17,10,13,'Beş kat makas. Şimdiye kadarki en derin ağ.','Switches five deep, the deepest network yet.',16],
 ['Gaziantep','Gaziantep',[[[F,F],[N,F]],[[X,A],[F,O]]],3,122,1.8,18,3,.14,.11,.17,.18,9,12,'Yurda bir dönüş daha, bu kez güneydoğuya.','Another shift back home, this time in the southeast.',15,0,['0']],
 ['Honolulu','Honolulu',[[[F,F],[A,F]],[[N,X],[F,O]]],3,120,1.8,18,4,.13,.11,.16,.17,10,13,'Amerika ayağı başlıyor. Artık her çıkıştan dört uçuş kalkar.','The Americas leg begins. Now four flights leave from every exit.',16],
 ['Vancouver','Vancouver',[[F,[[F,N],[F,A]]],[[X,F],O]],3,120,1.8,18,4,.14,.12,.16,.18,10,13,'Kuzeyde kış sert geçer, tipi sık sık bastırır.','Winter is hard up north, and blizzards come often.',0,22],
 ['Los Angeles','Los Angeles',[[[F,A],[F,O]],[[F,N],[X,F]]],3,124,1.75,18,4,.14,.12,.17,.18,9,12,"Hollywood'un rampasında sahne senin.","Hollywood's ramp, and you're the star.",15,0,['01','10']],
 ['Şikago','Chicago',[[F,[[F,N],X]],[[F,[A,F]],O]],3,122,1.75,18,4,.14,.12,.17,.18,9,12,'Rüzgârlı şehirde aynı gün hem tipi hem hızlanan bantlar var.','In the Windy City the blizzards and the speed-ups come on the same day.',15,22],
 ['New York','New York',[[[F,F],[F,X]],[[N,A],[F,O]]],3,126,1.75,18,4,.15,.12,.18,.2,9,12,'Şehir hiç uyumaz, bantlar da.','The city never sleeps, and neither do the belts.',14,24],
 ['Meksiko','Mexico City',[[F,[F,[A,[F,N]]]],[[X,F],O]],3,120,1.8,18,4,.15,.12,.18,.2,9,12,'Yüksek rakım, derin ağ.','High altitude and a deep network.',14,0,['1']],
 ['Bogota','Bogotá',[[[F,N],[A,X]],[[F,F],[O,F]]],3,126,1.75,18,4,.15,.12,.18,.2,9,11,"And Dağları'nda yoğun bir vardiya.",'A busy shift in the Andes.',14],
 ['São Paulo','São Paulo',[[[F,A],[F,N]],[[F,X],[O,F]]],3,130,1.7,18,4,.15,.12,.19,.22,8,11,'Amerika ayağının en kalabalık rampası.','The busiest ramp of the Americas leg.',13,0,['00','11']],
 ['Van','Van',[[[F,X],[F,N]],[[A,F],[F,O]]],3,126,1.75,18,4,.15,.12,.18,.2,8,11,"Yurda dönüş. Van'da kış uzun sürer, tipi de.",'Back home for a shift. Winter in Van is long, and so are the blizzards.',0,20],
 ['Kazablanka','Casablanca',[[F,[[F,N],[A,F]]],[[X,O],F]],3,128,1.7,18,4,.15,.12,.19,.22,8,11,'Afrika ayağı başlıyor.','The Africa leg begins.',13,0,['0']],
 ['Lagos','Lagos',[[F,[F,[X,[A,N]]]],[[F,O],F]],3,128,1.7,17,4,.16,.12,.2,.22,8,10,'Kalabalık bir şehir, derin bir ağ.','A crowded city and a deep network.',12],
 ['Cape Town','Cape Town',[[[F,A],[X,F]],[[F,N],[F,O]]],3,132,1.65,17,4,.16,.13,.2,.23,8,10,"Ümit Burnu'nda rüzgâr sert, bantlar hızlı.",'Strong winds at the Cape and fast belts.',12,0,['1']],
 ['Johannesburg','Johannesburg',[[F,[[F,X],[A,N]]],[[F,F],O]],3,132,1.65,17,4,.16,.13,.2,.24,8,10,"Afrika'nın en yoğun havalimanı.","Africa's busiest airport.",11],
 ['Nairobi','Nairobi',[[[F,N],[F,A]],[[X,F],[O,F]]],3,134,1.6,17,4,.16,.13,.21,.24,8,10,'Safari çantaları ve hayvan kafesleri.','Safari bags and pet carriers.',11,0,['01','11']],
 ['Kahire','Cairo',[[F,[[F,A],[N,X]]],[[F,O],F]],3,136,1.6,17,4,.17,.13,.22,.25,8,10,'Piramitlerin gölgesinde dünya turunun son vardiyası.','The last shift of the world tour, in the shadow of the pyramids.',10,0,['0']],
].map(([n,en,tree,desks,v,gap,acc,rot,sus,big,rush,nr,fault,wave,tr,te,fast=0,storm=0,quick=[]],k)=>({n,en,tree,desks,v,gap,acc,rot,sus,big,rush,nr,fault,wave,fast,storm,quick,tip:[tr,te],h:330+k*41}));
const DEMO={...LV[9],n:'',v:95,gap:1.5,fault:0};
// market items: id, price in prim, units per pack. The prices are balanced against shift scores (150 at Sinop, about 2300 at Tokyo).
const ITEMS=[['slow',150,1],['long',200,1],['fix',250,3],['xray',400,1],['life',500,1],['ins',300,1],['smart',450,1],['brk',350,1]];
const S={mode:'demo',li:0,L:DEMO,score:0,base:0,lives:5,combo:0,sw:[],sinks:[],plan:[],si:0,bags:[],time:0,min:-1,wrong:0,ok:0,hover:-1,floats:[],scan:{t:0,bad:0},flt:null,ft:0,slow:0,slowN:0,tick:0,log:[],stars:0,muted:false};
const DT=1/60,MAXT=20*60*60,MAXLOG=20000; // fixed step; a replay stops after 20 simulated minutes
// mulberry32: the same seed gives the same shift in every browser and on the server
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rand=Math.random,G=null;
const rnd=n=>rand()*n|0;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const nop=()=>{},fx={surprise:nop,layout:nop,clock:nop,hud:nop,alarm:nop,gate:nop,fixed:nop,fault:nop,deliver:nop,over:nop,done:nop,fast:nop,storm:nop};
function geo(L,pt,W=pt?480:1000,H=pt?740:600){
  const D0=.345,PS=.16,DL=pt||W<800?.8:.83,main=pt?H-24:W-28,cross=pt?W-24:H-36;
  const map=pt?(p,b)=>[12+b*cross,12+p*main]:(p,b)=>[14+p*main,18+b*cross];
  const cnt=t=>Array.isArray(t)?cnt(t[0])+cnt(t[1]):1,dep=t=>Array.isArray(t)?1+Math.max(dep(t[0]),dep(t[1])):0;
  const NL=cnt(L.tree),MD=dep(L.tree),nd=[],leaves=[],sw=[];
  const walk=(t,d,par,path='')=>{
    const i=nd.length,o={par,kids:null,leaf:-1,dist:0,path};nd.push(o);
    if(Array.isArray(t)){sw.push(i);o.p=D0+(DL-D0)*d/MD;o.kids=[walk(t[0],d+1,i,path+0),walk(t[1],d+1,i,path+1)];o.b=(nd[o.kids[0]].b+nd[o.kids[1]].b)/2}
    else{o.leaf=leaves.length;o.p=DL;o.b=(leaves.length+.5)/NL;leaves.push(i)}
    return i};
  walk(L.tree,0,-1);
  const poly=q=>{const pts=q.map(c=>map(c[0],c[1])),seg=[];let len=0;for(let k=1;k<pts.length;k++){const s=Math.abs(pts[k][0]-pts[k-1][0])+Math.abs(pts[k][1]-pts[k-1][1]);seg.push(s);len+=s}return{pts,seg,len}};
  nd.forEach((o,i)=>{[o.x,o.y]=map(o.p,o.b);if(i){const p=nd[o.par];o.edge=poly([[p.p,p.b],[p.p,o.b],[o.p,o.b]]);if(L.quick&&L.quick.some(q=>o.path.startsWith(q)))o.edge.q=QUICK;o.dist=p.dist+o.edge.len}});
  sw.sort((a,b)=>nd[a].p-nd[b].p||nd[a].b-nd[b].b);
  // desks .3 apart (was .2, 9 Dec 2026): a longer walk to the first switch
  const rb=nd[0].b,desks=Array.from({length:L.desks},(_,i)=>{const b=rb+(i-(L.desks-1)/2)*.3;return poly([[.035,b],[.09,b],[.09,rb],[D0,rb]])});
  const deskMax=Math.max(...desks.map(e=>e.len));
  return{W,H,pt,nd,leaves,sw,desks,deskMax,scan:map(PS,rb),scanD:(D0-PS)*main+(pt?24:32),maxPath:deskMax+Math.max(...leaves.map(i=>nd[i].dist)),sp:cross/NL,belt:pt?18:22,sr:pt?15:18,bw:pt?34:40,bh:pt?22:26};
}

/* Builds the whole shift up front: flights per chute with open/accept/close times, then the bag list.
   A flight stops receiving new bags T seconds before its cart leaves, T being the longest trip in either layout,
   so a correctly routed bag always makes its flight. */
function plan(L){
  const kinds=[];(function fl(t){Array.isArray(t)?(fl(t[0]),fl(t[1])):kinds.push(t)})(L.tree);
  const T=Math.max(geo(L,false).maxPath,geo(L,true).maxPath)/L.v+1.5;
  const sinks=kinds.map(k=>({sp:k===F?0:k,sched:[],cnt:0,fl:0,fc:'',last:undefined}));
  const fs=sinks.filter(g=>!g.sp);
  shuffle(fs.slice()).forEach((g,i)=>{let s=-1;for(let r=0;r<L.rot;r++){const acc=Math.max(s,0)+L.acc*(r?1:.55+.45*(i+1)/fs.length);g.sched.push({k:sinks.indexOf(g),start:s,acc,end:acc+T,no:'YZ'+(100+rnd(900)),cnt:0});s=acc+T+3}});
  const all=fs.flatMap(g=>g.sched).sort((a,b)=>a.start-b.start),ds=shuffle(DEST.filter(d=>d[1]!==(L.n==='Amsterdam'?'Oslo':L.n))); // Oslo took Amsterdam's place in DEST: left out there too, a seed keeps giving the same shift
  all.forEach((f,i)=>{
    const g=sinks[f.k],pv=g.sched[g.sched.indexOf(f)-1],used=all.filter(o=>o.col&&o.end>f.start).map(o=>o.col);
    if(pv)used.push(pv.col);
    rand(); // the colour used to be drawn here: the draw stays, so old seeds and logs still give the same shift
    const nx=ds.map((_,k)=>ds[(i+k)%ds.length]);
    [f.c,f.n,f.en]=nx.find(d=>!used.includes(tint(d[0])))||nx[0];f.col=tint(f.c);
  });
  const hasX=kinds.includes(X),hasO=kinds.includes(O),hasN=kinds.includes(N),hasA=kinds.includes(A),tEnd=Math.max(...all.map(f=>f.acc)),bags=[];
  for(let t=1.2;t<=tEnd;t+=L.gap*1.25*(!L.wave?1:t%L.wave<L.wave*.4?.6:1.25)){ // 1.25: bags 25% further apart (9 Dec 2026)
    const open=all.filter(f=>f.start<=t&&t<=f.acc);if(!open.length)continue;
    const big=hasO&&rand()<L.big,gift=!big&&hasN&&rand()<GIFT,pet=!big&&!gift&&hasA&&rand()<PET,plain=!big&&!gift&&!pet;
    bags.push({t,f:open[rnd(open.length)],big,gift,pet,sus:plain&&hasX&&rand()<L.sus,rush:plain&&rand()<L.rush,nr:plain&&(rand()<L.nr||win(t,L.storm,STORM)),desk:rnd(L.desks),k:rnd(3),lc:rnd(LUG.length)});
  }
  return{sinks,bags,all};
}
const cur=g=>g.sched.find(f=>S.time>=f.start&&S.time<f.end);

// bare: a shift with no items and no surprise packs. true for Meydan Okuma and Co-op Yerel, 'race' and 'coop' for the rooms (Faz 5)
function setup(L,seed=Math.random()*2**32,inv={},bare=false){
  rand=seeded(seed>>>0);
  S.L=L;const pl=plan(L);S.sinks=pl.sinks;S.plan=pl.bags;S.si=0;S.time=0;S.min=-1;S.bags=[];S.wrong=0;S.ok=0;S.combo=0;S.floats=[];S.scan={t:0,bad:0};S.flt=null;S.ft=L.fault;S.slow=0;S.slowN=2;S.slowLen=5;S.fast=false;S.storm=false;S.tick=0;S.log=[];S.stars=0;
  S.have=Object.fromEntries(ITEMS.map(([k])=>[k,Math.max(0,inv&&inv[k]|0)]));S.used=0;S.bare=bare;S.pend=0;S.turn=0;S.xr=0;S.sm=0;S.smN=-1;S.brk=0;S.ins=0;S.skip=0;
  fx.layout();S.sw=G.nd.map(()=>rnd(2));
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
const want=b=>b.fl?X:b.big?O:b.gift?N:b.pet?A:0;

function route(n,b){
  const w=want(b),k=w?S.sinks.findIndex(g=>g.sp===w):b.f.k;let m=G.leaves[k];
  while(m>0&&G.nd[m].par!==n)m=G.nd[m].par;
  if(m>0)S.sw[n]=G.nd[n].kids.indexOf(m);
}

function step(dt){
  const L=S.L,play=S.mode==='play';S.time+=dt;S.tick++;
  const m=Math.floor(S.time);if(m!==S.min){S.min=m;fx.clock()}
  const sp=win(S.time,L.fast,FAST)?1.4:1,st=win(S.time,L.storm,STORM);
  if(S.fast!==sp>1){S.fast=sp>1;if(play)fx.fast()}
  if(S.storm!==st){S.storm=st;if(play)fx.storm()}
  while(S.si<S.plan.length&&S.plan[S.si].t<=S.time){const q=S.plan[S.si++];if(S.brk>0){S.skip++;continue}S.bags.push({f:q.f,sus:q.sus,big:q.big,gift:q.gift,pet:q.pet,rush:q.rush,nr:q.nr,lc:q.lc,k:q.k,desk:q.desk,node:0,t:0,fl:0,sc:0,hold:(G.deskMax-G.desks[q.desk].len)/L.v});fx.hud()}
  for(let i=S.bags.length-1;i>=0;i--){
    const b=S.bags[i];if(b.hold>0){b.hold-=dt;continue}
    let e=edgeOf(b);b.t+=dt*L.v*sp*(e.q||1)/e.len; // sp and q are 1 off a speed-up and a quick belt, which keeps old shifts bit for bit
    if(b.desk>=0&&!b.sc&&(1-b.t)*e.len<=G.scanD){b.sc=1;b.fl=b.sus&&!(S.xr>0)?1:0;S.scan={t:.7,bad:b.fl};if(b.fl&&play)fx.alarm()}
    while(b.t>=1){
      const over=(b.t-1)*e.len,n=b.node,o=G.nd[n];
      if(o.kids){if(S.mode==='demo'||S.sm>0&&n===S.smN&&!(S.flt&&S.flt.n===n))route(n,b);b.desk=-1;b.node=o.kids[S.sw[n]];const q0=e.q||1;e=G.nd[b.node].edge;b.t=over/q0*(e.q||1)/e.len}
      else{S.bags.splice(i,1);deliver(b,o.leaf);break}
    }
  }
  S.sinks.forEach((g,k)=>{
    if(g.fl>0)g.fl-=dt;if(g.sp)return;
    const c=cur(g);if(c===g.last)return;
    if(play)fx.gate(c,k);
    g.last=c;
  });
  if(play&&(L.fault||S.pend||S.flt)){
    if(S.flt){if(S.flt.r>=0&&(S.flt.r+=dt)>=1){S.flt=null;fx.fixed()}}
    else if(L.fault&&(S.ft-=dt)<=0||S.pend){
      // fair faults: never a switch any bag could reach within 1.5 s whichever way the switches point or a speed-up starts; with none free, wait a tick
      const R=L.v*1.4*1.5,near=new Set(),reach=(m,d)=>{if(d>=R||!G.nd[m].kids)return;near.add(m);for(const c of G.nd[m].kids)reach(c,d+G.nd[c].edge.len/(G.nd[c].edge.q||1))};
      for(const b of S.bags)reach(b.node,(1-b.t)*edgeOf(b).len/(edgeOf(b).q||1)+Math.max(0,b.hold)*L.v); // distances in normal-belt px, so quick belts count shorter
      const free=G.sw.filter(n=>!near.has(n));
      // a fault the rival sent (S.pend, Gerçek Zamanlı Yarış) waits behind the airport's own and draws no rand(), so the shift's own events stay put
      if(free.length){const own=L.fault&&S.ft<=0;if(own)S.ft=L.fault*(.7+rand()*.6);else S.pend--;const n=free[own?rnd(free.length):S.tick%free.length];S.flt={n,r:-1};fx.fault(n,!own)}
    }
  }
  if(S.scan.t>0)S.scan.t-=dt;
  if(S.xr>0)S.xr-=dt;if(S.sm>0)S.sm-=dt;if(S.brk>0)S.brk-=dt;
  S.floats=S.floats.filter(f=>(f.t+=dt)<1);
  if(S.si>=S.plan.length&&!S.bags.length){if(play)finish();else if(S.mode==='demo')setup(DEMO)}
}

function deliver(b,k){
  const g=S.sinks[k],f=g.sp?null:cur(g),w=want(b),ok=w?g.sp===w:!g.sp&&f===b.f;
  if(S.mode==='demo'){if(ok)(f||g).cnt++;g.fl=.35;g.fc='#D9F06B';return}
  if(S.mode!=='play')return;
  let p=0;
  if(ok){S.combo++;S.ok++;
    // surprise: every 15 right in a row wins a market pack, drawn with the shift's own rand() so a replay draws the same one
    if(S.combo%15===0&&!S.bare){const[id,,n]=ITEMS[rnd(ITEMS.length)];S.have[id]+=n;fx.surprise(id)}
    (f||g).cnt++;p=(w?20:10)*(b.rush?2:1)*(1+Math.floor(S.combo/5));S.score+=p;g.fl=.45;g.fc='#D9F06B'}
  else{if(S.ins)S.ins=0;else S.combo=0;S.wrong++;S.lives--;g.fl=.6;g.fc='#E4382B'}
  fx.deliver(b,k,p,f);
  if(S.lives<=0){S.mode='over';fx.over()}
}
function finish(){S.mode='done';S.stars=!S.wrong?3:S.wrong<=2?2:1;if(!S.wrong)S.score+=50;fx.done()}
// a tap on a stuck switch starts its reset instead of flipping it; returns 0 when the tap did nothing. In Co-op Bulut every move passes the turn.
function flip(n){
  const f=S.flt;let r=2;
  if(f&&f.n===n){if(f.r>=0)return 0;f.r=0;r=1}else S.sw[n]^=1;
  if(S.bare==='coop')S.turn^=1;
  return r;
}

// a market item from S.have; returns 0 when it can't be used right now. Slow and long only change real time, outside the simulation.
// smart goes on switch n, the one the player tapped after the item
const TIMED={xray:'xr',brk:'brk'},SECS={xray:15,brk:10};
function use(id,n){
  if(!ITEMS.some(i=>i[0]===id)||!(S.have[id]>0))return 0;
  if(TIMED[id]){if(S[TIMED[id]]>0)return 0;S[TIMED[id]]=SECS[id]}
  else if(id==='smart'){if(S.sm>0||!G.sw.includes(n)||S.flt&&S.flt.n===n)return 0;S.sm=15;S.smN=n}
  else if(id==='fix'){if(!S.flt)return 0;S.flt=null;fx.fixed()}
  else if(id==='ins'){if(S.ins)return 0;S.ins=1}
  else if(id==='long'){if(S.slowLen>5)return 0;S.slowLen=8}
  else if(id==='life')S.lives++;
  else S.slowN++;
  S.have[id]--;S.used++;return 1;
}

// The server's score comes from here: the shift is played again from its seed and the recorded taps.
// log: [tick,switch] taps, [tick,-1,portrait,W,H] layouts and [tick,-2,item] item uses ([tick,-2,'smart',switch] for the smart switch); the first entry is the starting layout.
// inv: the player's items going in, bare: no items or surprise packs. have: what is left after the shift, surprise packs included.
// bare 'race' also takes [tick,-3], a fault the rival sent. bare 'coop' moves are [tick,switch,player] and take turns, the room's host (0) first.
function replay(li,seed,log,inv,bare){
  const L=LV[li];let k=0,last=0;
  const lay=e=>{const[,,pt,W,H]=e;if(!(pt===0?W>=640&&W<=1000&&H>=480&&H<=600:pt===1&&W>=330&&W<=480&&H>=500&&H<=740))throw 0;G=geo(L,!!pt,W,H)};
  if(!L||!Array.isArray(log)||!log.length||log.length>MAXLOG)return null;
  for(const e of log){if(!Array.isArray(e)||!Number.isInteger(e[0])||!Number.isInteger(e[1])||e[0]<last||e[0]>MAXT)return null;last=e[0]}
  if(log[0][0]!==0||log[0][1]!==-1)return null;
  try{
    fx.layout=()=>lay(log[k++]);S.mode='play';S.score=0;S.lives=5;setup(L,seed,inv,bare);
    while(S.mode==='play'&&S.tick<MAXT){
      for(;k<log.length&&log[k][0]===S.tick;k++){const e=log[k];if(e[1]===-1)lay(e);else if(e[1]===-2){if(!use(e[2],e[3]))return null}else if(e[1]===-3){if(bare!=='race')return null;S.pend++}else if(!G.sw.includes(e[1])||bare==='coop'&&e[2]!==S.turn||!flip(e[1]))return null}
      step(DT);
    }
  }catch(e){return null}
  return{done:S.mode==='done',score:S.score,stars:S.stars,secs:S.tick*DT,used:S.used,have:S.have};
}
if(typeof module!=='undefined')module.exports={LV,ITEMS,replay,DT};
