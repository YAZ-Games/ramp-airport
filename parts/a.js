{
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),board=$('board'),ov=$('ov'),card=$('card'),ban=$('ban');
const DEST=[['LHR','Londra','London'],['JFK','New York','New York'],['DXB','Dubai','Dubai'],['FRA','Frankfurt','Frankfurt'],['CDG','Paris','Paris'],['NRT','Tokyo','Tokyo'],['AMS','Amsterdam','Amsterdam'],['BER','Berlin','Berlin'],['FCO','Roma','Rome'],['MAD','Madrid','Madrid'],['VIE','Viyana','Vienna'],['DOH','Doha','Doha'],['GYD','Bakü','Baku'],['BCN','Barselona','Barcelona'],['ATH','Atina','Athens'],['ZRH','Zürih','Zurich'],['CPH','Kopenhag','Copenhagen'],['IST','İstanbul','Istanbul'],['ESB','Ankara','Ankara'],['ADB','İzmir','Izmir'],['AYT','Antalya','Antalya']];
const COLS=['#e63946','#2f6fe4','#ef8a00','#139a4b','#8a4fe0','#e2448a','#0a9ea5','#9a6a3a'];
const LUG=['#2a2d34','#2c4268','#6b2530','#46553b','#7a6349','#666b73','#3a3555'];
const F=1,X='S',O='O',BIGCOL='#3d4654';
/* one row per shift: id (Turkish name, also the save key), English name, tree (nested pairs of chutes), desks, v belt px/s,
   gap s between bags, acc s a flight accepts bags, rot flights per chute, odds of suspect / oversize / priority / unreadable-tag bags,
   fault mean s between switch faults, wave s length of a rush cycle (0 = steady flow), tip in Turkish and English */
const LV=[
 ['Sinop','Sinop',[F,F],1,78,3.4,28,1,0,0,0,0,0,0,'İki uçuş, tek bant. Her valizi kendi uçuşunun arabasına gönder.','Two flights, one belt. Send each bag to the cart of its flight.'],
 ['Kapadokya','Cappadocia',[F,[F,F]],2,80,3.2,32,1,0,0,0,0,0,0,'İki kontuar, üç uçuş.','Two desks, three flights.'],
 ['Kars','Kars',[[F,F],[F,F]],2,82,3.1,36,1,0,0,0,0,0,0,'Dört uçuş, üç makas.','Four flights, three switches.'],
 ['Trabzon','Trabzon',[[F,F],[F,X]],2,84,3,40,1,.2,0,0,0,0,0,"X-ray'de alarm veren valiz Kontrol odasına gider.",'A bag that sets off the X-ray alarm goes to Security.'],
 ['Mardin','Mardin',[X,[F,[F,F]]],2,85,3,20,2,.14,0,0,0,0,0,'Arabalar tabeladaki saatte kalkar, yerine yeni uçuş gelir.','Carts leave at the time on their sign and a new flight takes the gate.'],
 ['Bodrum','Bodrum',[X,[[F,F],[F,F]]],2,87,2.85,20,2,.13,0,.14,0,0,0,'Altın etiketli öncelikli valiz iki kat puan verir.','Gold-tagged priority bags score double.'],
 ['Dalaman','Dalaman',[[F,[F,F]],[[F,O],X]],2,90,2.65,20,2,.12,.12,.1,0,0,0,'Kayak, sörf, golf: uzun valizler Büyük boy bandına.','Skis, surfboards, golf bags: long items go to the Oversize belt.'],
 ['Adana','Adana',[[[F,F],F],[F,[X,O]]],3,93,2.45,22,2,.12,.1,.1,0,17,0,'Makaslar arıza yapabilir. Kırmızı makasa dokunup sıfırla.','Switches can get stuck. Tap a red switch to reset it.'],
 ['İzmir','Izmir',[[[F,F],[F,O]],[F,[F,X]]],3,96,2.3,22,2,.12,.1,.1,0,15,0,'Yedi çıkış, üç kontuar.','Seven exits, three desks.'],
 ['Antalya','Antalya',[[[F,F],[F,F]],[[F,O],[F,X]]],3,99,2.15,24,2,.12,.1,.12,0,14,0,'Yaz sezonu: sekiz çıkış dolu.','Summer season: all eight exits are busy.'],
 ['Ankara','Ankara',[[[F,X],[F,F]],[[F,F],[O,F]]],3,103,2,18,3,.12,.1,.12,0,13,0,'Akşam yoğunluğu: her çıkıştan üç uçuş kalkar.','Evening rush: three flights leave from every exit.'],
 ['İstanbul','Istanbul',[[[F,F],[F,O]],[[F,X],[F,F]]],3,107,1.9,18,3,.13,.1,.14,0,12,0,'Aktarma merkezi: Türkiye turunun son vardiyası.','The transfer hub: last shift of the Turkey tour.'],
 ['Atina','Athens',[[F,[F,[F,F]]],[X,[F,O]]],3,104,2,20,2,.12,.1,.12,.16,14,0,"Dünya turu başlıyor. Etiketi okunmayan gri valizlerin uçuşu ancak X-ray'de belli olur.",'The world tour begins. A grey bag with an unreadable tag only shows its flight at the X-ray.'],
 ['Viyana','Vienna',[[F,[[F,F],F]],[[F,X],[O,F]]],3,106,1.95,22,2,.12,.1,.12,.15,13,0,'Sekiz çıkış, dört kat makas.','Eight exits, switches four deep.'],
 ['Amsterdam','Amsterdam',[[[F,F],[F,F]],[[O,F],[X,F]]],3,106,2,18,3,.12,.1,.12,.1,13,15,'Aktarma dalgaları: valizler kısa aralıklarla, dalga dalga gelir.','Transfer waves: bags arrive in tight bursts.'],
 ['Frankfurt','Frankfurt',[[[F,[F,F]],F],[[F,X],[F,O]]],3,109,1.9,18,3,.12,.1,.13,.12,12,15,'Dalgalar sıklaşıyor, ağ derinleşiyor.','Waves come faster and the network runs deeper.'],
 ['Paris','Paris',[[[F,F],[X,F]],[[F,[F,F]],O]],3,112,1.85,18,3,.12,.1,.14,.14,11,14,'Okunmayan etiketler artıyor.','More unreadable tags.'],
 ['Londra','London',[[[F,O],[F,F]],[[F,F],[F,X]]],3,115,1.8,18,3,.13,.1,.15,.16,11,14,'Altı uçuş aynı anda açık.','Six flights open at once.'],
 ['Dubai','Dubai',[[F,[[F,F],[F,X]]],[[F,F],[O,F]]],3,118,1.7,18,3,.13,.1,.15,.16,10,13,'Gece aktarmaları: bantlar hiç boş kalmıyor.','Night transfers: the belts never run empty.'],
 ['Tokyo','Tokyo',[[[F,F],[F,X]],[[F,O],[F,F]]],3,122,1.6,18,3,.13,.1,.16,.18,9,12,'Dünyanın en yoğun rampası: son vardiya.',"The world's busiest ramp: the final shift."]
].map(([n,en,tree,desks,v,gap,acc,rot,sus,big,rush,nr,fault,wave,tr,te],k)=>({n,en,tree,desks,v,gap,acc,rot,sus,big,rush,nr,fault,wave,tip:[tr,te],h:330+k*41}));
const DEMO={...LV[9],n:'',v:95,gap:1.5,fault:0};

const TX={tr:{
 title:'Ramp: Airport',sub:'Sarı makaslara dokun, her valizi kendi uçuşunun arabasına gönder.',
 lv:'Seviye',time:'Saat',score:'Puan',combo:'Çarpan',bags:'Valiz',lives:'Hak',next:'Sıradaki',slow:'Yavaşlat',menu:'Menü',snd:'Ses: {0}',on:'açık',off:'kapalı',done:'Bitti',
 keys:'Klavye: <kbd>1</kbd>–<kbd>7</kbd> makasları çevirir, <kbd>Y</kbd> bantları yavaşlatır, <kbd>Boşluk</kbd> ya da <kbd>Esc</kbd> mola verir, <kbd>M</kbd> sesi kapatır.',
 aria:'Ramp: Airport — check-in kontuarları, X-ray, makaslar ve uçuş arabaları',langAria:'Switch to English',queueAria:'Sıradaki valizler',
 empty:'Boş',ctrl:'KONTROL',ctrlRoom:'Kontrol odası',bulky:'BÜYÜK',bulkyBelt:'Büyük boy',srch:'Arama',blk:'Boy',bagsL:'valiz',
 fBreach:'Güvenlik ihlali!',fBig:'Sığmadı!',fBelt:'Yanlış bant!',fFlight:'Yanlış uçak!',fCart:'Araba yok!',
 bGate:'Kapı {0}: {1} {2} açıldı',bFault:'Arıza: {0} numaralı makas kilitlendi, dokunup sıfırla',bSlow:'Bantlar 5 saniye yavaşladı',
 introH:'Valizleri uçağa yetiştir',introP:"Valizler kontuardan banda çıkar ve X-ray'den geçer. Sarı makaslara dokunarak her valizi, kodu ve rengi aynı olan uçuşun arabasına gönder.",
 intro1:'Araba tabeladaki saatte kalkar, yerine yeni uçuş gelir',intro2:"X-ray'de alarm veren valiz Kontrol odasına gider",intro3:'5 valiz yanlış giderse vardiya durur',
 lvBtn:'Seviye {0}: {1}',levels:'Seviyeler',
 
 pickH:'Vardiya seç',locked:'Kilitli',lockedAria:'{0}, kilitli',pickInfo:'Toplam puan {0} · Yıldız {1}/{2}. Bir vardiyayı bitirince sıradaki havalimanı açılır.',
 look:'Valiz: {0}',lookReal:'Gerçekçi',lookCol:'Renkli',
 doneH:'{0} vardiyası tamam',starsAria:'{0} yıldız',doneP:'{0} valizden {1} tanesi doğru yere ulaştı (%{2}).',perfect:' Kusursuz vardiya: +50 puan.',
 nextUp:'Sırada {0}:',allDone:'Bütün havalimanları tamam.',allDone2:'Eksik yıldızlar için vardiyaları tekrar oynayabilirsin.',doneScore:'Vardiya puanı {0} · Toplam puan {1}',
 overH:'Vardiya durduruldu',overP:'{0} vardiyasında 5 valiz yanlış yere gitti. {1} valiz yerine ulaşmıştı.',retry:'Tekrar dene',
 pauseH:'Mola',pauseP:'Bantlar durdu. Hazır olduğunda devam et.',resume:'Devam et',quit:'Vardiyayı bırak',restart:'Baştan başla',newGame:'Yeni oyun',contBtn:'Devam',settings:'Ayarlar',homeStatsH:'<b>{0}</b> puan · <b>{1}</b>/{2} yıldız · Sıradaki Havaalanı: {3}',about:'Hakkında',annItem:'Anons: {0}',
 aboutTag:'Valizim nerede?',aboutLead:'Havalimanında bagaj rampasının ardındaki sır perdesi aralanıyor. Her valizi doğru uçağa yetiştirebilecek misin, yoksa sen de valizleri kaybedenlerden mi olacaksın?',series:'Ramp serisinin ilk oyunu.',fbLine:'Geri bildirimini istediğin yerden bırakmayı unutma.',by:'Tasarım ve geliştirme',ver:'Sürüm',verVal:'8 Aralık 2026',
 fonts:'Yazı tipleri: Barlow ve Barlow Condensed (SIL Open Font License).',privacy:'İlerlemen ve ayarların yalnızca bu tarayıcıda saklanır. Kişisel veri toplanmaz.',
 feedback:'Öneri ya da hata bildirimi için Reddit:',thanks:'Oynadığın için teşekkürler.',rights:'© 2026 YAZ Games. Tüm hakları saklıdır.',
 aOpen:'Sayın yolcularımız, {0} sefer sayılı {1} uçuşunun bagajları {2} numaralı kapıda yükleniyor.',
 aLast:'Son çağrı. {0} sefer sayılı {1} uçuşunun bagaj yüklemesi {2} numaralı kapıda kapanmak üzere.',
 aBag:'Sayın yolcularımız, lütfen bagajlarınızı gözetimsiz bırakmayınız.',play:'Oyna: Seviye {0} · {1}',cont:'Devam: Seviye {0} · {1}',homeStats:'Toplam puan {0} · Yıldız {1}/{2}',home:'Ana sayfa',langItem:'Dil: Türkçe',help:'Nasıl oynanır',back:'Geri',
 
 
 
 badge:'BİR YAZ GAMES OYUNU',homeBadge:'BİR YAZ GAMES OYUNUDUR',loading:'YÜKLENİYOR'
},en:{
 title:'Ramp: Airport',sub:'Tap the yellow switches to send every bag to its own flight.',
 lv:'Level',time:'Time',score:'Score',combo:'Combo',bags:'Bags',lives:'Lives',next:'Next',slow:'Slow',menu:'Menu',snd:'Sound: {0}',on:'on',off:'off',done:'Done',
 keys:'Keys: <kbd>1</kbd>–<kbd>7</kbd> flip switches, <kbd>Y</kbd> slows the belts, <kbd>Space</kbd> or <kbd>Esc</kbd> pauses, <kbd>M</kbd> mutes.',
 aria:'Ramp: Airport — check-in desks, X-ray, switches and flight carts',langAria:'Türkçeye geç',queueAria:'Next bags',
 empty:'Empty',ctrl:'SECURITY',ctrlRoom:'Security',bulky:'XL',bulkyBelt:'Oversize',srch:'Search',blk:'Oversize',bagsL:'bags',
 fBreach:'Security breach!',fBig:'Too big!',fBelt:'Wrong belt!',fFlight:'Wrong plane!',fCart:'No cart!',
 bGate:'Gate {0}: {1} to {2} is open',bFault:'Fault: switch {0} is stuck, tap it to reset',bSlow:'Belts slowed for 5 seconds',
 introH:'Get every bag on its flight',introP:'Bags leave the check-in desks and pass through the X-ray. Tap the yellow switches to send each bag to the cart with the same code and colour.',
 intro1:'A cart leaves at the time on its sign, then a new flight takes the gate',intro2:'A bag that sets off the X-ray alarm goes to Security',intro3:'Five wrong bags end the shift',
 lvBtn:'Level {0}: {1}',levels:'Levels',
 
 pickH:'Pick a shift',locked:'Locked',lockedAria:'{0}, locked',pickInfo:'Total score {0} · Stars {1}/{2}. Finish a shift to unlock the next airport.',
 look:'Bags: {0}',lookReal:'Realistic',lookCol:'Coloured',
 doneH:'{0} shift complete',starsAria:'{0} stars',doneP:'{1} of {0} bags reached the right place ({2}%).',perfect:' Flawless shift: +50 points.',
 nextUp:'Next up, {0}:',allDone:'Every airport is done.',allDone2:'Replay shifts to collect the stars you missed.',doneScore:'Shift score {0} · Total score {1}',
 overH:'Shift stopped',overP:'Five bags went astray on the {0} shift. {1} bags had made it.',retry:'Try again',
 pauseH:'Paused',pauseP:'The belts have stopped. Carry on when you are ready.',resume:'Resume',quit:'Leave the shift',restart:'Restart',newGame:'New game',contBtn:'Continue',settings:'Settings',homeStatsH:'<b>{0}</b> points · <b>{1}</b>/{2} stars · Next Airport: {3}',about:'About',annItem:'Announcements: {0}',
 aboutTag:'Where\u2019s my bag?',aboutLead:'The curtain lifts on what happens behind the baggage ramp. Can you get every bag onto the right plane, or will you be one more reason bags go missing?',series:'The first game in the Ramp series.',fbLine:'Don\u2019t forget to leave your feedback wherever you like.',by:'Design and development',ver:'Version',verVal:'8 December 2026',
 fonts:'Fonts: Barlow and Barlow Condensed (SIL Open Font License).',privacy:'Your progress and settings stay in this browser. No personal data is collected.',
 feedback:'Ideas or bugs? Reach me on Reddit:',thanks:'Thanks for playing.',rights:'© 2026 YAZ Games. All rights reserved.',
 aOpen:'Ladies and gentlemen, baggage for flight {0} to {1} is now loading at gate {2}.',
 aLast:'Final call. Baggage loading for flight {0} to {1} at gate {2} is about to close.',
 aBag:'Ladies and gentlemen, please do not leave your baggage unattended.',play:'Play: Level {0} · {1}',cont:'Continue: Level {0} · {1}',homeStats:'Total score {0} · Stars {1}/{2}',home:'Home',langItem:'Language: English',help:'How to play',back:'Back',
 
 
 
 badge:'A YAZ GAMES GAME',homeBadge:'A YAZ GAMES GAME',loading:'LOADING'
}};
let lang=(()=>{try{const v=localStorage.getItem('lang');if(v==='tr'||v==='en')return v}catch(e){}return''})();
const t=(k,...a)=>(TX[lang][k]??TX.tr[k]??k).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const LOGO='<svg viewBox="0 0 662.70 236.53" role="img" aria-label="YAZ Games" class="lg"><path d="M70.2 150.0V89.8L0.0 0.0H51.2L93.4 54.0L135.4 0.0H186.60L116.80 89.0V150.0ZM309.8 0.0 377.0 150.0H327.20L315.8 123.0H242.20L230.8 150.0H181.20L248.2 0.0ZM300.20 85.8 279.0 35.19 257.8 85.8ZM379.2 150.0V116.6L463.8 36.0H380.0V-0.20H525.40V33.19L441.0 114.0H526.0V150.0Z" fill="#15131C"></path><rect x="550.20" y="0.00" width="112.50" height="48.75" fill="#FFC93C"></rect><rect x="550.20" y="48.75" width="112.50" height="41.25" fill="#FF5B22"></rect><rect x="550.20" y="97.50" width="112.50" height="18.75" fill="#FF5B22"></rect><rect x="550.20" y="123.75" width="112.50" height="13.12" fill="#FF5B22"></rect><rect x="550.20" y="144.38" width="112.50" height="5.62" fill="#FF5B22"></rect><rect x="0.00" y="176.00" width="97.63" height="60.53" fill="#FFC93C"></rect><path d="M50.49 212.56V205.37H68.43V222.90H61.19L60.70 218.91Q60.66 219.00 60.57 219.04Q58.53 221.22 55.42 222.44Q52.31 223.66 48.14 223.66Q44.24 223.66 40.82 222.53Q37.40 221.39 34.78 219.20Q32.16 217.00 30.68 213.76Q29.19 210.52 29.19 206.26Q29.19 202.00 30.68 198.76Q32.16 195.52 34.85 193.32Q37.53 191.12 41.06 189.99Q44.59 188.86 48.67 188.86Q54.31 188.86 58.37 190.55Q62.43 192.23 64.92 195.21Q67.41 198.18 68.12 202.04H57.73Q57.33 200.58 56.07 199.53Q54.80 198.49 52.94 197.94Q51.07 197.38 48.76 197.38Q45.92 197.38 43.86 198.36Q41.79 199.33 40.68 201.29Q39.58 203.24 39.58 206.26Q39.58 209.28 40.80 211.32Q42.02 213.36 44.30 214.38Q46.59 215.40 49.70 215.40Q52.71 215.40 55.07 214.60Q57.15 213.89 58.48 212.56Z" fill="#15131C"></path><rect x="107.09" y="176.00" width="97.63" height="60.53" fill="#FFC93C"></rect><path d="M162.71 189.61 177.63 222.90H166.58L164.05 216.91H147.71L145.18 222.90H134.17L149.04 189.61ZM160.58 208.66 155.88 197.43 151.17 208.66Z" fill="#15131C"></path><rect x="214.19" y="176.00" width="97.63" height="60.53" fill="#FF5B22"></rect><path d="M287.98 189.61V222.90H278.13V198.62L268.14 222.90H257.85L247.81 198.67V222.90H238.01V189.61H253.94L263.0 212.65L272.01 189.61Z" fill="#15131C"></path><rect x="321.28" y="176.00" width="97.63" height="60.53" fill="#FF5B22"></rect><rect x="354.31" y="189.62" width="9.78" height="33.29" fill="#15131C"></rect><rect x="354.31" y="189.62" width="31.56" height="8.32" fill="#15131C"></rect><rect x="354.31" y="202.10" width="27.77" height="8.32" fill="#15131C"></rect><rect x="354.31" y="214.59" width="31.56" height="8.32" fill="#15131C"></rect><rect x="430.49" y="178.12" width="93.39" height="56.29" fill="none" stroke="#15131C" stroke-width="4.24"></rect><path d="M459.69 211.98H470.17Q470.35 213.14 471.30 214.00Q472.26 214.87 473.90 215.34Q475.54 215.80 477.76 215.80Q480.82 215.80 482.53 215.09Q484.24 214.38 484.24 212.92Q484.24 211.90 483.26 211.25Q482.29 210.61 479.40 210.39L473.54 209.90Q466.35 209.37 463.13 206.77Q459.92 204.17 459.92 199.78Q459.92 196.18 462.00 193.76Q464.09 191.34 467.82 190.10Q471.55 188.86 476.61 188.86Q481.49 188.86 485.28 190.24Q489.08 191.61 491.32 194.12Q493.56 196.63 493.78 199.96H483.31Q483.13 198.98 482.31 198.25Q481.49 197.51 479.98 197.12Q478.47 196.72 476.38 196.72Q473.63 196.72 472.01 197.38Q470.39 198.05 470.39 199.38Q470.39 200.36 471.35 200.98Q472.30 201.60 474.87 201.82L481.31 202.35Q486.10 202.71 489.06 203.84Q492.01 204.97 493.34 206.90Q494.67 208.83 494.67 211.76Q494.67 215.31 492.54 218.00Q490.41 220.68 486.57 222.17Q482.73 223.66 477.58 223.66Q472.30 223.66 468.30 222.19Q464.31 220.73 462.05 218.09Q459.78 215.45 459.69 211.98Z" fill="#15131C"></path></svg>';
const AUTHOR='Necati Furkan Koçak',REDDIT='necatifurkankocak',LINKEDIN='furkn',GITHUB='necatifurkankocak'; // REDDIT: username without u/; the About line appears once it is set
const RULES={tr:[
 "Valizler kontuardan çıkıp X-ray'den geçer. Sarı makasa dokununca ok yön değiştirir.",
 'Her valiz, kodu ve rengi aynı olan uçuşun arabasına gider. Araba tabeladaki saatte kalkar, yerine yeni uçuş gelir.',
 "X-ray'de kırmızı yanıp sönen valiz Kontrol odasına gider.",
 'Uzun valizler (BÜYÜK) Büyük boy bandına gider.',
 'Altın etiketli öncelikli valiz iki kat puan verir.',
 'Kırmızı makas arızalıdır. Dokun, bir saniyede düzelir.',
 'Gri "???" valizin uçuşu X-ray\'den geçince görünür.',
 'Yavaşlat, bantları 5 saniye yarı hıza indirir. Her vardiyada 2 hakkın var.',
 'Puan: doğru valiz 10, özel bant 20. Art arda 5 doğruda çarpan artar, kusursuz vardiya +50.',
 '5 valiz yanlış yere giderse vardiya durur.'
],en:[
 'Bags leave the check-in desks and pass through the X-ray. Tap a yellow switch to flip its arrow.',
 'Each bag goes to the cart with the same code and colour. A cart leaves at the time on its sign, then a new flight takes the exit.',
 'A bag that flashes red at the X-ray goes to Security.',
 'Long bags (XL) go to the Oversize belt.',
 'Gold-tagged priority bags score double.',
 'A red switch is stuck. Tap it and it works again a second later.',
 'A grey "???" bag shows its flight once it passes the X-ray.',
 'Slow halves the belt speed for 5 seconds, twice per shift.',
 'Scoring: 10 per bag, 20 for Security or Oversize. Five right in a row raises the combo, a flawless shift adds 50.',
 'Five wrong bags end the shift.'
]};
const nm=o=>lang==='tr'?o.n:o.en;
const badge=()=>`<p class="small"><span class="yaz">${t('badge')}</span></p>`;

const coarse=matchMedia('(pointer:coarse)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let G=null,scale=1,phase=0,last=0,banT=0,AC=null,redraw=null;
const rand=Math.random;
const S={mode:'demo',li:0,L:DEMO,score:0,base:0,lives:5,combo:0,sw:[],sinks:[],plan:[],si:0,bags:[],time:0,min:-1,wrong:0,ok:0,hover:-1,floats:[],scan:{t:0,bad:0},flt:null,ft:0,slow:0,slowN:0,muted:false};
const OLD=['Sinop','Kapadokya','Trabzon','Bodrum','Dalaman','Adana','İzmir','Antalya','Ankara','İstanbul'];
let P={st:{},best:{},real:false,lang:'',muted:false,ann:true};
function load(q){
  if(!q||!q.st||!q.best||typeof q.st!=='object'||typeof q.best!=='object')return;
  if(Array.isArray(q.st))OLD.forEach((n,i)=>{P.st[n]=q.st[i];P.best[n]=q.best[i]}); // saved by the 10-level version, which keyed progress by index
  else P={st:q.st,best:q.best,real:!!q.real,lang:q.lang==='tr'||q.lang==='en'?q.lang:'',muted:!!q.muted,ann:q.ann!==false};
}
// saves moved from the old 'bagaj-seviye' key when the game was renamed
try{load(JSON.parse(localStorage.getItem('ramp-airport')||localStorage.getItem('bagaj-seviye')))}catch(e){}
const save=()=>{try{localStorage.setItem('ramp-airport',JSON.stringify(P))}catch(e){}};
const stars=i=>Math.max(0,Math.min(3,P.st[LV[i].n]|0));
const best=i=>Math.max(0,+P.best[LV[i].n]||0);
const total=()=>LV.reduce((a,l,k)=>a+best(k),0);
const nextLv=()=>{const i=LV.findIndex((l,k)=>!stars(k));return i<0?0:i};
const starHtml=n=>'★'.repeat(n)+'<s>'+'★'.repeat(3-n)+'</s>';
const rnd=n=>rand()*n|0;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clock=t=>{const m=S.L.h+Math.floor(t);return String(m/60%24|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};


