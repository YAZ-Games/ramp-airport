{
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),board=$('board'),ov=$('ov'),card=$('card'),ban=$('ban');

const TX={tr:{
 title:'Ramp: Airport',sub:'Siyah makaslara dokun, her valizi kendi uçuşunun arabasına gönder.',
 lv:'Seviye',time:'Saat',score:'Puan',combo:'Çarpan',bags:'Valiz',lives:'Hak',next:'Sıradaki',slow:'Yavaşlat',menu:'Menü',snd:'Ses: {0}',on:'açık',off:'kapalı',done:'Bitti',
 keys:'Klavye: <kbd>1</kbd>–<kbd>7</kbd> makasları çevirir, <kbd>Y</kbd> bantları yavaşlatır, <kbd>Boşluk</kbd> ya da <kbd>Esc</kbd> mola verir, <kbd>M</kbd> sesi kapatır.',
 aria:'Ramp: Airport — check-in kontuarları, X-ray, makaslar ve uçuş arabaları',langAria:'EN, switch to English',queueAria:'Sıradaki valizler',
 empty:'Boş',ctrl:'KONTROL',ctrlRoom:'Kontrol odası',bulky:'BÜYÜK',bulkyBelt:'Büyük boy',santa:'Noel Baba',gifts:'Hediye',pets:'Hayvan',petRoom:'Canlı hayvan',winter:'❄ Kış Yaması',srch:'Arama',blk:'Boy',bagsL:'valiz',
 fBreach:'Güvenlik ihlali!',fBig:'Sığmadı!',fBelt:'Yanlış bant!',fFlight:'Yanlış uçak!',fCart:'Araba yok!',
 bGate:'Kapı {0}: {1} {2} açıldı',bFault:'Arıza: {0} numaralı makas kilitlendi, dokunup sıfırla',bSlow:'Bantlar {0} saniye yavaşladı',bFast:'Bantlar birkaç saniye hızlı akacak',bStorm:'Tipi başladı, etiketler karla kaplanıyor',
 introH:'Valizleri uçağa yetiştir',introP:"Valizler kontuardan banda çıkar ve X-ray'den geçer. Siyah makaslara dokunarak her valizi, kodu ve rengi aynı olan uçuşun arabasına gönder.",
 intro1:'Araba tabeladaki saatte kalkar, yerine yeni uçuş gelir',intro2:"X-ray'de alarm veren valiz Kontrol odasına gider",intro3:'5 valiz yanlış giderse vardiya durur',
 lvBtn:'Seviye {0}: {1}',levels:'Seviyeler',
 
 pickH:'Vardiya seç',locked:'Kilitli',lockedAria:'{0}, kilitli',pickInfo:'Toplam puan {0} · Yıldız {1}/{2}. Bir vardiyayı bitirince sıradaki havalimanı açılır.',
 look:'Valiz: {0}',lookReal:'Gerçekçi',lookCol:'Renkli',
 doneH:'{0} vardiyası tamam',starsAria:'{0} yıldız',doneP:'{0} valizden {1} tanesi doğru yere ulaştı (%{2}).',perfect:' Kusursuz vardiya: +50 puan.',
 nextUp:'Sırada {0}:',allDone:'Bütün havalimanları tamam.',allDone2:'Eksik yıldızlar için vardiyaları tekrar oynayabilirsin.',doneScore:'Vardiya puanı {0} · Toplam puan {1}',
 overH:'Vardiya durduruldu',overP:'{0} vardiyasında 5 valiz yanlış yere gitti. {1} valiz yerine ulaşmıştı.',retry:'Tekrar dene',
 hgBase:'Temel',hgBags:'Özel valizler',hgBelt:'Makaslar ve bantlar',hgItem:'Eşyalar ve sıralama',hgTwo:'İki kişi',hgDay:'Günün vardiyası ve canlar',
 pauseH:'Mola',pauseP:'Bantlar durdu. Hazır olduğunda devam et.',resume:'Devam et',quit:'Vardiyayı bırak',restart:'Baştan başla',settings:'Ayarlar',homeStatsH:'<b>{0}</b> puan · <b>{1}</b>/{2} yıldız · sıradaki havalimanı {3}',about:'Hakkında',annItem:'Anons: {0}',
 aboutTag:'Valizim nerede?',aboutLead:'Havalimanında bagaj rampasının ardındaki sır perdesi aralanıyor. Her valizi doğru uçağa yetiştirebilecek misin, yoksa sen de valizleri kaybedenlerden mi olacaksın?',series:'Ramp serisinin ilk oyunu.',fbLine:'Geri bildirimini istediğin yerden bırakmayı unutma.',by:'Tasarım ve geliştirme',ver:'Sürüm',verVal:'8 Aralık 2026',
 fonts:'Yazı tipleri: Sofia Sans Condensed ve Sofia Sans Extra Condensed (SIL Open Font License).',privacy:'İlerlemen ve ayarların bu tarayıcıda saklanır. Sunucuda yalnızca seçtiğin kullanıcı adı, vardiya puanların, serilerin, primin, eşyaların, başarıların, meydan okumalarındaki hamlelerin ve oda puanların tutulur.',
 lb:'Sıralama',share:'Paylaş',shSave:'Görseli indir',shAlt:'Paylaşım görseli',shHint:'Paylaş’a bas, Instagram ya da WhatsApp’ı seç; hikâye ya da durum olarak paylaş. LinkedIn düğmesi oyunun linkini paylaşır.',shHintPc:'Görseli indirip telefonundan hikâye olarak paylaşabilirsin. LinkedIn düğmesi oyunun linkini paylaşır.',shRank:'SIRALAMADA',shPts:'{0} kariyer puanı',shPtsH:'KARİYER PUANI',shSum:'{0}/{2} havalimanı · {1}/{3} yıldız',shTry:'Sen de dene',shAnon:'Bir bagaj görevlisi',lbInfo:'Her havalimanındaki en iyi vardiya puanının toplamı.',lbEmpty:'Henüz kimse yok. İlk sen ol.',lbYou:'{0}: {1}. sıradasın, {2} puan.',lbNone:'{0}: sıralamaya girmek için bir vardiyayı bitir.',lbAnon:'Sıralamaya girmek için bir kullanıcı adı al.',lbName:'Kullanıcı adı al',nameP:'Sıralamada görünecek kullanıcı adını seç.',namePh:'Kullanıcı adı',nameGo:'Başla',nameSkip:'İsimsiz oyna',nameTaken:'Bu ad alınmış, başka bir ad dene.',nameRude:'Bu ad kullanılamaz, başka bir ad dene.',nameBad:'Ad 3–16 karakter olmalı: harf, rakam ya da _ . -',offline:'Sunucuya ulaşılamadı. İsimsiz oynayabilir ya da biraz sonra tekrar deneyebilirsin.',wait:'Yükleniyor…',saving:'Puan sıralamaya gönderiliyor…',saved:'Sıralamaya kaydedildi. Kariyer puanın: {0}.',notSaved:'Bu vardiya sıralamaya kaydedilemedi.',
 feedback:'Öneri ya da hata bildirimi için Reddit:',thanks:'Oynadığın için teşekkürler.',rights:'© 2026 YAZ Games. Tüm hakları saklıdır.',
 aOpen:'Sayın yolcularımız, {0} sefer sayılı {1} uçuşunun bagajları {2} numaralı kapıda yükleniyor.',
 aLast:'Son çağrı. {0} sefer sayılı {1} uçuşunun bagaj yüklemesi {2} numaralı kapıda kapanmak üzere.',
 aBag:'Sayın yolcularımız, lütfen bagajlarınızı gözetimsiz bırakmayınız.',play:'Oyna: Seviye {0} · {1}',cont:'Devam: Seviye {0} · {1}',homeStats:'Toplam puan {0} · Yıldız {1}/{2}',home:'Ana sayfa',langItem:'Dil: Türkçe',help:'Nasıl oynanır',back:'Geri',
 
 
 
 market:'Market',pickSw:'Şimdi akıllı olacak makasa dokun.',shopPrim:'<b>{0}</b> primin var.',shopP:'Bitirdiğin her vardiyanın puanı kadar prim kazanırsın. Eşya kullandığın vardiya sıralamaya sayılmaz ama primini yine alırsın.',shopAnon:'İsimsiz oynadığın için primin ve eşyaların yalnızca bu cihazda duruyor.',
 owned:'Sende {0} tane var',price:'{0} prim',pack:'{0} adet',primPlus:'Prim +{0}',unranked:'Eşya kullandığın için bu vardiya sıralamaya sayılmadı. Primin hesabına geçti.',surprise:'Sürpriz! {0} kazandın.',surpriseF:'Sürpriz!',
 it:{slow:['Yavaşlatma hakkı','Vardiyada bir Yavaşlat hakkı daha.'],long:['Uzun yavaşlatma','Yavaşlat bu vardiya boyunca 5 yerine 8 saniye sürer.'],fix:['Hızlı tamir','Kilitlenen makas beklemeden düzelir.'],xray:['X-ray bozma','15 saniye boyunca hiçbir valiz alarm vermez.'],
  life:['Ekstra hak','Vardiyada bir hak daha.'],ins:['Kombo sigortası','Sıradaki yanlış valiz çarpanı sıfırlamaz.'],smart:['Akıllı makas','Dokunduğun makas 15 saniye boyunca valizleri kendisi yönlendirir.'],brk:['Kontuar molası','Kontuarlar 10 saniye valiz göndermez.']},
 playBtn:'Oyna',career:'Kariyer',chal:'Meydan Okuma',race:'Gerçek Zamanlı Yarış',coop:'Co-op Yerel',coopNet:'Co-op Bulut',
 chPickP:'Bütün havalimanları açık. Bir vardiyayı bitir, sonra linkini paylaş.',chJoinP:'{0} seni {1} vardiyasına çağırıyor. Aynı valizler, aynı arızalar.',chGhost:'Oynarken onun puanı yanında canlı akar. Eşya ve sürpriz yok.',
 chTop:'Sonuçlar',chNameP:'Sonucun tabloya girsin diye bir kullanıcı adı seç.',chYou:'Senin puanın {0}.',chVs:'{0} {1} puan almıştı.',chReady:'Meydan okuman hazır. Linki paylaş, arkadaşların aynı vardiyayı oynasın.',
 chLink:'Linki paylaş',chCopied:'Link kopyalandı.',chText:'Ramp: Airport {0} vardiyasında {1} puan aldım. Geçebilir misin?',chGone:'Bu meydan okuma bulunamadı.',
 coH:'Sıra {0}. oyuncuda',coP:'{0} vardiyası. Önce 1. oyuncu oynar, sonra 2. oyuncu aynı vardiyayı oynar.',coSc:'1. oyuncunun {0}, 2. oyuncunun {1} puanı var.',coLast:'{0}. oyuncu bu vardiyada {1} puan aldı.',coRule:'Biri bir vardiyada bütün haklarını kaybedince oyun biter. Eşya ve sürpriz yok.',
 coGo:'Başla',nameSave:'Kaydet',coEndH:'Oyun bitti',coEndP:'{0}. oyuncu {1} vardiyasında bütün haklarını kaybetti.',coAll:'Bütün havalimanları bitti.',coPl:'{0}. oyuncu',coWin:'Kazanan {0}. oyuncu!',coTie:'Berabere!',coAgain:'Yeniden yarış',coHome:'Ana menüye dön',turn:'Oyuncu',
 noName:'Adın olmadığı için bu vardiya sıralamaya sayılmaz.',noSeed:'Sunucuya ulaşılamadı, bu vardiya sıralamaya sayılmaz.',chNet:'Meydan Okuma internet ister. Bağlanınca tekrar dene.',flyWait:'Kayıt bu cihazda bekliyor. İnternet gelince sıralamaya gidecek.',shopOff:'Market internet ister. Bağlanınca tekrar dene.',lbFly:'✈ Puanın bu cihazda bekliyor. İnternet gelince sıralamaya gidecek.',privLink:'Gizlilik politikası',netErr:'Sunucuya ulaşılamadı. Biraz sonra tekrar dene.',cancel:'Vazgeç',
 delBtn:'Adımı ve kayıtlarımı sil',delP:'{0} adın, sıralamadaki puanların, vardiya kayıtların, meydan okumaların, odaların, primin ve eşyaların sunucudan silinir. Ad başkası tarafından alınabilir hâle gelir. Bu cihazdaki ilerlemen kalır. Bu geri alınamaz.',delGo:'Evet, sil',delDone:'Adın ve kayıtların silindi.',
 moveBtn:'Adımı başka cihaza taşı',moveP:'Diğer cihazda ad ekranında ya da Ayarlar’da “Kodum var”a dokun ve bu kodu yaz. Kod {0} dakika geçerli ve bir kez çalışır.',moveNote:'Kod kullanılınca adın bu cihazdan çıkar.',codeBtn:'Kodum var',codeP:'Adını taşıdığın cihazda gördüğün kodu yaz.',codePh:'Kod',codeGo:'Taşı',codeBad:'Kod yanlış ya da süresi dolmuş.',moved:'{0} adın artık bu cihazda.',
 coPickP:'Bütün havalimanları açık. Başlayacağınız havalimanını seçin.',rcPickP:'Bütün havalimanları açık. Yarışacağınız havalimanını seç.',
 rmNet:'Bu mod internet ister. Bağlanınca tekrar dene.',rcP:'İkiniz aynı vardiyayı aynı anda oynarsınız. Havalimanını odayı açan seçer.',cbP:'İkiniz aynı panoda sırayla birer makas çevirirsiniz. Sinop’tan başlarsınız.',
 rmList:'Açık odalar',rmNone:'Şu an açık oda yok. Bir oda aç ya da kodla katıl.',rmAnon:'Bir oyuncu',rmCode:'Oda kodu',rmJoin:'Katıl',rmPub:'Oda aç',rmPriv:'Özel oda aç',
 rmWaitPub:'Odan açık odalar listesinde. Biri katılınca vardiya başlar.',rmWaitPriv:'Arkadaşın bu kodu yazınca vardiya başlar.',rmJoining:'Odaya bağlanılıyor…',
 rmGone:'Bu oda bulunamadı ya da dolu.',rmNoHost:'Odayı açan oyuncu ayrılmış.',rmLeft:'Diğer oyuncu oyundan çıktı.',rmLost:'Bağlantı koptu.',
 rvL:'{0} · {1} valiz · {2} hak',rcRival:'Rakip',rcYou:'Sen',rcSent:'Art arda 5 doğru yaptın, rakibinin bir makası kilitlendi.',bFaultR:'Rakibin {0} numaralı makasını kilitledi, dokunup sıfırla',
 rcDone:'Rakibin vardiyayı bitirdi.',rcWait:'Rakibin hâlâ oynuyor',rcWin:'Kazandın!',rcLose:'Kaybettin',rcOut:'hakları bitti',rcOn:'oynuyor',rcRule:'İlk bitiren +100 puan alır. Bütün haklarını kaybeden kaybeder.',
 rv:'Rövanş',rvTime:'Rövanş için {0} kaldı.',rvLeft:'Art arda {0} rövanş hakkınız var.',rvOne:'Bu son rövanş hakkınız.',rvAsk:'Rakibin rövanş istiyor.',rvWait:'Rakibinin cevabı bekleniyor.',rvNo:'Rövanşın süresi doldu.',
 waitH:'Biraz bekle',waitP:'Kısa sürede çok açtın. {0} sonra yeniden deneyebilirsin.',waitOk:'Şimdi yeniden deneyebilirsin.',
 turnN:'Sıra',coWait:'Diğer oyuncu bekleniyor…',cbDone:'Bu vardiyada {0} puan aldınız. Toplam puanınız {1}.',cbOver:'Bir vardiyada bütün haklarınız bitti. Toplam puanınız {0}.',cbTot:'Toplam puanınız {0}.',
 cbNext:'Sıradaki vardiya',cbWait:'Odayı açan sıradaki vardiyayı başlatınca devam edersiniz.',cbBoard:'İkinizin de adı olduğu için puanınız co-op sıralamasına sayılır.',cbNoBoard:'Co-op sıralamasına girmek için ikinizin de kullanıcı adı olmalı.',
 coLb:'Co-op sıralaması',coLbInfo:'Bir ikilinin her havalimanındaki en iyi ortak puanlarının toplamı.',
 day:'Günün vardiyası',dayP:'Bugün herkes {0} vardiyasını aynı valizlerle oynuyor. Günde tek denemen var.',dayName:'Oynamak için bir kullanıcı adı seç.',dayNet:'Günün vardiyası internet ister. Bağlanınca tekrar dene.',
 dayWait:'Puanın bu cihazda bekliyor. İnternet gelince sıralamaya gidecek.',dayUsed:'Bugünkü denemeni kullandın.',dayYou:'Bugün {0} puan aldın, {1}. sıradasın.',dayStreak:'<b>{0} gündür</b> üst üste oynuyorsun. En uzun serin {1} gün.',dayNone:'Her gün oyna, günlük serini uzat.',
 dayEmpty:'Bugün henüz oynayan yok. İlk sen ol.',dayNext:'Yeni vardiyaya {0} kaldı.',dayQuit:'Bırakırsan bugünkü denemen biter.',badges:['Stajyer','Rampa görevlisi','Vardiya amiri','Apron şefi'],streakH:' · <b>{0}</b> günlük seri',
 ach:'Başarılar',canHas:'{0}/5 canın var.',canFull:'Dolu',can:['Can','Kariyerde bir deneme hakkı daha.'],achP:'Her yıldız sana prim kazandırır, primini Market’te harcarsın. Rota ve Kusursuz için eşyasız oynaman gerekir.',achNext:'Sıradaki yıldız {0} prim',achAll:'Üç yıldız da senin.',achAnon:'Başarılar ve ödülleri için bir ad seç.',achOff:'Başarılar internet ister. Bağlanınca tekrar dene.',won:'{0} {1} · +{2} prim',
 achs:{shift:['Mesai','Kariyerde {0} vardiya bitir.'],lv:['Rota','{0} havalimanını yıldızla geç.'],full:['Kusursuz','{0} havalimanında üç yıldız al.'],day:['Günlük seri','Günün vardiyasını {0} gün üst üste bitir.'],login:['Giriş serisi','Oyuna {0} gün üst üste gir.']},
 gift:'Günün hediyesi',giftGot:'Bugünkü hediyen: <b>{0}</b>.',giftOne:'Üst üste girdikçe hediyen büyür.',giftDay:'{0} gündür üst üste giriyorsun.',giftNext:'Yarın da gir, <b>{0}</b> senin olsun.',giftUse:'Hediyeleri kariyerde kullanırsın. Eşya kullandığın vardiya sıralamaya sayılmaz.',
 hearts:'Canların',heartNo:'Canın kalmadı',heartAria:'{0} canın var',heartNext:'Sıradaki cana {0} kaldı.',heartFull:'Bütün canların dolu.',heartP:'Kariyerde bir vardiyayı bitiremezsen 1 can gider. Her 30 dakikada 1 can gelir. Diğer modlar can istemez.',heartLost:'1 can gitti, {0} canın kaldı.',heartQuit:'Bırakırsan ya da baştan başlarsan 1 can gider.',heartOne:'Canın yenilendi.',heartAll:'Bütün canların doldu.',bell:'Canım gelince haber ver',
 badge:'BİR YAZ GAMES OYUNU',homeBadge:'BİR YAZ GAMES OYUNUDUR',loading:'YÜKLENİYOR'
},en:{
 title:'Ramp: Airport',sub:'Tap the black switches to send every bag to its own flight.',
 lv:'Level',time:'Time',score:'Score',combo:'Combo',bags:'Bags',lives:'Lives',next:'Next',slow:'Slow',menu:'Menu',snd:'Sound: {0}',on:'on',off:'off',done:'Done',
 keys:'Keys: <kbd>1</kbd>–<kbd>7</kbd> flip switches, <kbd>Y</kbd> slows the belts, <kbd>Space</kbd> or <kbd>Esc</kbd> pauses, <kbd>M</kbd> mutes.',
 aria:'Ramp: Airport — check-in desks, X-ray, switches and flight carts',langAria:'TR, Türkçeye geç',queueAria:'Next bags',
 empty:'Empty',ctrl:'SECURITY',ctrlRoom:'Security',bulky:'XL',bulkyBelt:'Oversize',santa:'Santa',gifts:'Gifts',pets:'Pets',petRoom:'Live animals',winter:'❄ Winter Patch',srch:'Search',blk:'Oversize',bagsL:'bags',
 fBreach:'Security breach!',fBig:'Too big!',fBelt:'Wrong belt!',fFlight:'Wrong plane!',fCart:'No cart!',
 bGate:'Gate {0}: {1} to {2} is open',bFault:'Fault: switch {0} is stuck, tap it to reset',bSlow:'Belts slowed for {0} seconds',bFast:'The belts are running fast for a few seconds',bStorm:'A blizzard is snowing over the tags',
 introH:'Get every bag on its flight',introP:'Bags leave the check-in desks and pass through the X-ray. Tap the black switches to send each bag to the cart with the same code and colour.',
 intro1:'A cart leaves at the time on its sign, then a new flight takes the gate',intro2:'A bag that sets off the X-ray alarm goes to Security',intro3:'Five wrong bags end the shift',
 lvBtn:'Level {0}: {1}',levels:'Levels',
 
 pickH:'Pick a shift',locked:'Locked',lockedAria:'{0}, locked',pickInfo:'Total score {0} · Stars {1}/{2}. Finish a shift to unlock the next airport.',
 look:'Bags: {0}',lookReal:'Realistic',lookCol:'Coloured',
 doneH:'{0} shift complete',starsAria:'{0} stars',doneP:'{1} of {0} bags reached the right place ({2}%).',perfect:' Flawless shift: +50 points.',
 nextUp:'Next up, {0}:',allDone:'Every airport is done.',allDone2:'Replay shifts to collect the stars you missed.',doneScore:'Shift score {0} · Total score {1}',
 overH:'Shift stopped',overP:'Five bags went astray on the {0} shift. {1} bags had made it.',retry:'Try again',
 hgBase:'Basics',hgBags:'Special bags',hgBelt:'Switches and belts',hgItem:'Items and ranking',hgTwo:'Two players',hgDay:'Daily shift and hearts',
 pauseH:'Paused',pauseP:'The belts have stopped. Carry on when you are ready.',resume:'Resume',quit:'Leave the shift',restart:'Restart',settings:'Settings',homeStatsH:'<b>{0}</b> points · <b>{1}</b>/{2} stars · next airport {3}',about:'About',annItem:'Announcements: {0}',
 aboutTag:'Where\u2019s my bag?',aboutLead:'The curtain lifts on what happens behind the baggage ramp. Can you get every bag onto the right plane, or will you be one more reason bags go missing?',series:'The first game in the Ramp series.',fbLine:'Don\u2019t forget to leave your feedback wherever you like.',by:'Design and development',ver:'Version',verVal:'8 December 2026',
 fonts:'Fonts: Sofia Sans Condensed and Sofia Sans Extra Condensed (SIL Open Font License).',privacy:'Your progress and settings stay in this browser. The server keeps only the username you pick, your shift scores, your streaks, your bonus, your items, your achievements, your moves in challenges and your room scores.',
 lb:'Leaderboard',share:'Share',shSave:'Download image',shAlt:'Share image',shHint:'Tap Share, pick Instagram or WhatsApp and post it to your story or status. The LinkedIn button shares the game’s link.',shHintPc:'Download the image and post it to your story from your phone. The LinkedIn button shares the game’s link.',shRank:'LEADERBOARD',shPts:'{0} career points',shPtsH:'CAREER POINTS',shSum:'{0}/{2} airports · {1}/{3} stars',shTry:'Your turn',shAnon:'A baggage handler',lbInfo:'The sum of your best shift score at each airport.',lbEmpty:'Nobody here yet. Be the first.',lbYou:'{0}: you are #{1} with {2} points.',lbNone:'{0}: finish a shift to get on the board.',lbAnon:'Pick a username to get on the leaderboard.',lbName:'Pick a username',nameP:'Pick the username others will see on the leaderboard.',namePh:'Username',nameGo:'Start',nameSkip:'Play without a name',nameTaken:'That name is taken, try another.',nameRude:'That name isn’t allowed, try another.',nameBad:'Use 3–16 letters, digits or _ . -',offline:'Could not reach the server. Play without a name, or try again in a moment.',wait:'Loading…',saving:'Sending your score to the leaderboard…',saved:'Saved to the leaderboard. Career score: {0}.',notSaved:'This shift could not be saved to the leaderboard.',
 feedback:'Ideas or bugs? Reach me on Reddit:',thanks:'Thanks for playing.',rights:'© 2026 YAZ Games. All rights reserved.',
 aOpen:'Ladies and gentlemen, baggage for flight {0} to {1} is now loading at gate {2}.',
 aLast:'Final call. Baggage loading for flight {0} to {1} at gate {2} is about to close.',
 aBag:'Ladies and gentlemen, please do not leave your baggage unattended.',play:'Play: Level {0} · {1}',cont:'Continue: Level {0} · {1}',homeStats:'Total score {0} · Stars {1}/{2}',home:'Home',langItem:'Language: English',help:'How to play',back:'Back',
 
 
 
 market:'Shop',pickSw:'Now tap the switch you want to make smart.',shopPrim:'You have <b>{0}</b> bonus.',shopP:'Every shift you finish adds its score to your bonus. A shift where you use an item stays off the leaderboard, but you still get the bonus.',shopAnon:'You play without a name, so your bonus and items stay on this device only.',
 owned:'You have {0}',price:'{0} bonus',pack:'pack of {0}',primPlus:'Bonus +{0}',unranked:'You used an item, so this shift stays off the leaderboard. Your bonus is in.',surprise:'Surprise! You won {0}.',surpriseF:'Surprise!',
 it:{slow:['Extra slow','One more Slow in the shift.'],long:['Longer slow','Slow lasts 8 seconds instead of 5 for the shift.'],fix:['Quick repair','A stuck switch works again at once.'],xray:['X-ray jam','No bag sets off the alarm for 15 seconds.'],
  life:['Extra life','One more life in the shift.'],ins:['Combo insurance','Your next wrong bag keeps the combo.'],smart:['Smart switch','The switch you tap routes the bags by itself for 15 seconds.'],brk:['Desk break','The desks send no bags for 10 seconds.']},
 playBtn:'Play',career:'Career',chal:'Challenge',race:'Live Race',coop:'Local Co-op',coopNet:'Online Co-op',
 chPickP:'Every airport is open. Finish a shift, then share its link.',chJoinP:'{0} challenges you to the {1} shift. Same bags, same faults.',chGhost:'Their score runs live next to yours. No items, no surprises.',
 chTop:'Results',chNameP:'Pick a username to put your score on the board.',chYou:'Your score is {0}.',chVs:'{0} scored {1}.',chReady:'Your challenge is ready. Share the link and your friends play the same shift.',
 chLink:'Share the link',chCopied:'Link copied.',chText:'I scored {1} on the {0} shift in Ramp: Airport. Can you beat it?',chGone:'This challenge could not be found.',
 coH:"Player {0}'s turn",coP:'The {0} shift. Player 1 plays it first, then player 2 plays the same shift.',coSc:'Player 1 has {0} points and player 2 has {1}.',coLast:'Player {0} scored {1} on this shift.',coRule:'The game ends when someone loses all their lives in a shift. No items, no surprises.',
 coGo:'Start',nameSave:'Save',coEndH:'Game over',coEndP:'Player {0} lost all their lives on the {1} shift.',coAll:'You finished every airport.',coPl:'Player {0}',coWin:'Player {0} wins!',coTie:"It's a tie!",coAgain:'Race again',coHome:'Back to the main menu',turn:'Player',
 noName:'You play without a name, so this shift stays off the leaderboard.',noSeed:'Could not reach the server, so this shift stays off the leaderboard.',chNet:'Challenge needs the internet. Try again once you are online.',flyWait:'Saved on this device. It goes to the leaderboard once you are online.',shopOff:'The shop needs the internet. Try again once you are online.',lbFly:'✈ Your score is waiting on this device. It goes to the leaderboard once you are online.',privLink:'Privacy policy',netErr:'Could not reach the server. Try again in a moment.',cancel:'Cancel',
 delBtn:'Delete my name and records',delP:'Your name {0}, your leaderboard scores, shift records, challenges, rooms, bonus and items are deleted from the server. Anyone can take the name after that. Your progress on this device stays. This cannot be undone.',delGo:'Yes, delete',delDone:'Your name and records are deleted.',
 moveBtn:'Move my name to another device',moveP:'On the other device, tap “I have a code” on the name screen or in Settings and type this code. It works once, for {0} minutes.',moveNote:'Once the code is used, your name leaves this device.',codeBtn:'I have a code',codeP:'Type the code shown on the device your name is on now.',codePh:'Code',codeGo:'Move',codeBad:'That code is wrong or has run out.',moved:'Your name {0} is on this device now.',
 coPickP:'Every airport is open. Pick the one you start from.',rcPickP:'Every airport is open. Pick the one you race at.',
 rmNet:'This mode needs the internet. Try again once you are online.',rcP:'You both play the same shift at the same time. Whoever opens the room picks the airport.',cbP:'You take turns flipping switches on one board. You start at Sinop.',
 rmList:'Open rooms',rmNone:'No open rooms right now. Open one or join with a code.',rmAnon:'A player',rmCode:'Room code',rmJoin:'Join',rmPub:'Open a room',rmPriv:'Open a private room',
 rmWaitPub:'Your room is on the open list. The shift starts when someone joins.',rmWaitPriv:'The shift starts when your friend types this code.',rmJoining:'Joining the room…',
 rmGone:'This room is full or could not be found.',rmNoHost:'The player who opened the room has left.',rmLeft:'The other player left the game.',rmLost:'The connection dropped.',
 rvL:'{0} · {1} bags · {2} lives',rcRival:'Rival',rcYou:'You',rcSent:'Five in a row jammed one of your rival’s switches.',bFaultR:'Your rival jammed switch {0}, tap it to reset',
 rcDone:'Your rival finished the shift.',rcWait:'Your rival is still playing',rcWin:'You win!',rcLose:'You lost',rcOut:'out of lives',rcOn:'playing',rcRule:'The first to finish gets +100. Losing every life loses the race.',
 rv:'Rematch',rvTime:'{0} left to ask for a rematch.',rvLeft:'You two have {0} rematches left in a row.',rvOne:'This is your last rematch in a row.',rvAsk:'Your rival wants a rematch.',rvWait:'Waiting for your rival to answer.',rvNo:'The rematch time is up.',
 waitH:'Wait a little',waitP:'You opened a lot in a short time. You can try again in {0}.',waitOk:'You can try again now.',
 turnN:'Turn',coWait:'Waiting for the other player…',cbDone:'You scored {0} on this shift. Your total is {1}.',cbOver:'You lost every life on a shift. Your total is {0}.',cbTot:'Your total is {0}.',
 cbNext:'Next shift',cbWait:'You carry on when the host starts the next shift.',cbBoard:'You both have names, so your score counts on the co-op board.',cbNoBoard:'You both need a username to get on the co-op board.',
 coLb:'Co-op board',coLbInfo:'The sum of a pair’s best shared score at each airport.',
 day:'Daily shift',dayP:'Today everyone plays the {0} shift with the same bags. You get one try a day.',dayName:'Pick a username to play.',dayNet:'The daily shift needs the internet. Try again once you are online.',
 dayWait:'Your score is waiting on this device. It goes to the board once you are online.',dayUsed:'You have used today’s try.',dayYou:'You scored {0} today, you are #{1}.',dayStreak:'Your streak is <b>{0}</b>. Your longest is {1}.',dayNone:'Play every day to build a streak.',
 dayEmpty:'Nobody has played today yet. Be the first.',dayNext:'Next shift in {0}.',dayQuit:'If you leave, today’s try is over.',badges:['Trainee','Ramp agent','Shift lead','Apron chief'],streakH:' · <b>{0}</b>-day streak',
 ach:'Achievements',canHas:'You have {0} of 5.',canFull:'Full',can:['Heart','One more try in the career.'],achP:'Every star pays bonus to spend in the shop. Route and Flawless only count shifts without items.',achNext:'Next star pays {0} bonus',achAll:'All three stars are yours.',achAnon:'Pick a name to earn achievements and their rewards.',achOff:'Achievements need the internet. Try again once you are online.',won:'{0} {1} · +{2} bonus',
 achs:{shift:['On the job','Finish {0} career shifts.'],lv:['Route','Pass {0} airports with a star.'],full:['Flawless','Get three stars at {0} airports.'],day:['Daily streak','Finish the daily shift {0} days in a row.'],login:['Login streak','Open the game {0} days in a row.']},
 gift:'Daily gift',giftGot:'Today’s gift: <b>{0}</b>.',giftOne:'Your gift grows every day you come back.',giftDay:'You have come back {0} days in a row.',giftNext:'Come back tomorrow for <b>{0}</b>.',giftUse:'Gifts are for the career. A shift where you use an item stays off the leaderboard.',
 hearts:'Your hearts',heartNo:'Out of hearts',heartAria:'You have {0} hearts',heartNext:'Next heart in {0}.',heartFull:'All your hearts are full.',heartP:'A career shift you don’t finish costs 1 heart. You get 1 back every 30 minutes. Other modes need no hearts.',heartLost:'You lost 1 heart, {0} left.',heartQuit:'Leaving or restarting costs 1 heart.',heartOne:'You got a heart back.',heartAll:'All your hearts are full.',bell:'Tell me when I get a heart',
 badge:'A YAZ GAMES GAME',homeBadge:'A YAZ GAMES GAME',loading:'LOADING'
}};
let lang=(()=>{try{const v=localStorage.getItem('lang');if(v==='tr'||v==='en')return v}catch(e){}return''})();
const t=(k,...a)=>(TX[lang][k]??TX.tr[k]??k).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const LOGO='<svg viewBox="0 0 662.70 236.53" role="img" aria-label="YAZ Games" class="lg"><path d="M70.2 150.0V89.8L0.0 0.0H51.2L93.4 54.0L135.4 0.0H186.60L116.80 89.0V150.0ZM309.8 0.0 377.0 150.0H327.20L315.8 123.0H242.20L230.8 150.0H181.20L248.2 0.0ZM300.20 85.8 279.0 35.19 257.8 85.8ZM379.2 150.0V116.6L463.8 36.0H380.0V-0.20H525.40V33.19L441.0 114.0H526.0V150.0Z" fill="#15131C"></path><rect x="550.20" y="0.00" width="112.50" height="48.75" fill="#FFC93C"></rect><rect x="550.20" y="48.75" width="112.50" height="41.25" fill="#FF5B22"></rect><rect x="550.20" y="97.50" width="112.50" height="18.75" fill="#FF5B22"></rect><rect x="550.20" y="123.75" width="112.50" height="13.12" fill="#FF5B22"></rect><rect x="550.20" y="144.38" width="112.50" height="5.62" fill="#FF5B22"></rect><rect x="0.00" y="176.00" width="97.63" height="60.53" fill="#FFC93C"></rect><path d="M50.49 212.56V205.37H68.43V222.90H61.19L60.70 218.91Q60.66 219.00 60.57 219.04Q58.53 221.22 55.42 222.44Q52.31 223.66 48.14 223.66Q44.24 223.66 40.82 222.53Q37.40 221.39 34.78 219.20Q32.16 217.00 30.68 213.76Q29.19 210.52 29.19 206.26Q29.19 202.00 30.68 198.76Q32.16 195.52 34.85 193.32Q37.53 191.12 41.06 189.99Q44.59 188.86 48.67 188.86Q54.31 188.86 58.37 190.55Q62.43 192.23 64.92 195.21Q67.41 198.18 68.12 202.04H57.73Q57.33 200.58 56.07 199.53Q54.80 198.49 52.94 197.94Q51.07 197.38 48.76 197.38Q45.92 197.38 43.86 198.36Q41.79 199.33 40.68 201.29Q39.58 203.24 39.58 206.26Q39.58 209.28 40.80 211.32Q42.02 213.36 44.30 214.38Q46.59 215.40 49.70 215.40Q52.71 215.40 55.07 214.60Q57.15 213.89 58.48 212.56Z" fill="#15131C"></path><rect x="107.09" y="176.00" width="97.63" height="60.53" fill="#FFC93C"></rect><path d="M162.71 189.61 177.63 222.90H166.58L164.05 216.91H147.71L145.18 222.90H134.17L149.04 189.61ZM160.58 208.66 155.88 197.43 151.17 208.66Z" fill="#15131C"></path><rect x="214.19" y="176.00" width="97.63" height="60.53" fill="#FF5B22"></rect><path d="M287.98 189.61V222.90H278.13V198.62L268.14 222.90H257.85L247.81 198.67V222.90H238.01V189.61H253.94L263.0 212.65L272.01 189.61Z" fill="#15131C"></path><rect x="321.28" y="176.00" width="97.63" height="60.53" fill="#FF5B22"></rect><rect x="354.31" y="189.62" width="9.78" height="33.29" fill="#15131C"></rect><rect x="354.31" y="189.62" width="31.56" height="8.32" fill="#15131C"></rect><rect x="354.31" y="202.10" width="27.77" height="8.32" fill="#15131C"></rect><rect x="354.31" y="214.59" width="31.56" height="8.32" fill="#15131C"></rect><rect x="430.49" y="178.12" width="93.39" height="56.29" fill="none" stroke="#15131C" stroke-width="4.24"></rect><path d="M459.69 211.98H470.17Q470.35 213.14 471.30 214.00Q472.26 214.87 473.90 215.34Q475.54 215.80 477.76 215.80Q480.82 215.80 482.53 215.09Q484.24 214.38 484.24 212.92Q484.24 211.90 483.26 211.25Q482.29 210.61 479.40 210.39L473.54 209.90Q466.35 209.37 463.13 206.77Q459.92 204.17 459.92 199.78Q459.92 196.18 462.00 193.76Q464.09 191.34 467.82 190.10Q471.55 188.86 476.61 188.86Q481.49 188.86 485.28 190.24Q489.08 191.61 491.32 194.12Q493.56 196.63 493.78 199.96H483.31Q483.13 198.98 482.31 198.25Q481.49 197.51 479.98 197.12Q478.47 196.72 476.38 196.72Q473.63 196.72 472.01 197.38Q470.39 198.05 470.39 199.38Q470.39 200.36 471.35 200.98Q472.30 201.60 474.87 201.82L481.31 202.35Q486.10 202.71 489.06 203.84Q492.01 204.97 493.34 206.90Q494.67 208.83 494.67 211.76Q494.67 215.31 492.54 218.00Q490.41 220.68 486.57 222.17Q482.73 223.66 477.58 223.66Q472.30 223.66 468.30 222.19Q464.31 220.73 462.05 218.09Q459.78 215.45 459.69 211.98Z" fill="#15131C"></path></svg>';
const AUTHOR='Necati Furkan Koçak',REDDIT='necatifurkankocak',LINKEDIN='furkn',GITHUB='necatifurkankocak'; // REDDIT: username without u/; the About line appears once it is set
const RULES={tr:[
 "Valizler kontuardan çıkıp X-ray'den geçer. Siyah makasa dokununca ok yön değiştirir.",
 'Her valiz, kodu ve rengi aynı olan uçuşun arabasına gider. Araba tabeladaki saatte kalkar, yerine yeni uçuş gelir.',
 "X-ray'de kırmızı yanıp sönen valiz Kontrol odasına gider.",
 "Hediye paketleri Noel Baba'nın kızağına gider.",
 'Uzun valizler (BÜYÜK) Büyük boy bandına gider.',
 'Üstünde 2× yazan öncelikli valiz iki kat puan verir.',
 'Kırmızı makas arızalıdır. Dokun, bir saniyede düzelir.',
 'Gri "???" valizin uçuşu X-ray\'den geçince görünür.',
 'Kafesteki evcil hayvanlar Canlı hayvan bandına gider.',
 'Turuncu çerçeve bantların birkaç saniye hızlı aktığını gösterir.',
 'Mor kenarlı bantlar hep daha hızlı akar.',
 "Tipide gelen valizlerin etiketi karla kaplıdır. Uçuşları X-ray'de belli olur.",
 'Yavaşlat, bantları 5 saniye yarı hıza indirir. Her vardiyada 2 hakkın var.',
 'Art arda 15 valizi doğru gönderince sürpriz bir eşya kazanırsın.',
 'Vardiyada bir eşyayı kullanmak için üst çubuktaki düğmesine dokun.',
 'Akıllı makas için önce eşyaya, sonra makasa dokun.',
 'Bitirdiğin her vardiyanın puanı kadar prim kazanırsın. Primle Market’ten can ve eşya alırsın, kariyer puanın düşmez.',
 'Eşya kullandığın vardiya sıralamaya sayılmaz.',
 'İnternetsiz oynadığın vardiya bu cihazda bekler, sıralamada adının yanında ✈ görünür. İnternet gelince puanın gider, ✈ kalkar.',
 'İnternetsiz vardiyada eşya kullanılmaz. Orada kazandığın sürpriz eşya, kayıt gidince eşyalarına eklenir.',
 'Puan: doğru valiz 10, özel bant 20. Art arda 5 doğruda çarpan artar, kusursuz vardiya +50.',
 '5 valiz yanlış yere giderse vardiya durur.',
 'Meydan Okuma\'da bütün havalimanları açık. Bitirdiğin vardiyanın linkini paylaşabilirsin.',
 'Linkle gelen arkadaşın aynı vardiyayı oynar ve senin puanını canlı görür.',
 'Co-op Yerel\'de iki kişi aynı cihazda, seçtikleri havalimanından başlayıp aynı vardiyayı sırayla oynar.',
 'Co-op\'ta biri bütün haklarını kaybedince oyun biter.',
 'Yarış ve Co-op Bulut için bir oda açar ya da açık bir odaya katılırsın.',
 'Özel odaya 6 harfli koduyla girilir.',
 'Gerçek Zamanlı Yarış\'ta iki kişi aynı vardiyayı aynı anda oynar ve rakibin puanını, valizini ve haklarını görür.',
 'Yarışta art arda 5 valizi doğru gönderince rakibinin bir makası kilitlenir.',
 'Yarışta ilk bitiren +100 puan alır.',
 'Yarışta bütün haklarını kaybeden kaybeder.',
 'Yarış ya da Meydan Okuma bitince 60 saniye boyunca Rövanş düğmesi çıkar.',
 'Aynı iki oyuncu art arda en fazla 5 rövanş yapabilir.',
 'Meydan Okuma\'da rövanş, rakibine aynı havalimanında yeni bir meydan okuma açar.',
 'Saatte en fazla 20 oda ve 10 meydan okuma açabilirsin.',
 'Co-op Bulut\'ta iki kişi aynı panoda, ortak puan ve haklarla, sırayla birer makas çevirir.',
 'Pano, sırası gelen oyuncunun renginde çerçevelenir.',
 'Arızalı makası sıfırlamak da bir hamle sayılır.',
 'Co-op Bulut her zaman Sinop\'tan başlar.',
 'İkinizin de kullanıcı adı varsa puanınız co-op sıralamasına girer.',
 'Meydan Okuma, Yarış ve Co-op\'ta eşya ve sürpriz yok, kariyer sıralamasına da sayılmaz.',
 'Meydan Okuma, Yarış ve Co-op Bulut internet ister, Co-op Yerel internetsiz de oynanır.',
 'Günün vardiyasını herkes aynı valizlerle oynar. Yenisi her gün saat 03.00’te gelir.',
 'Günün vardiyasında tek denemen var ve eşya yok.',
 'Günün vardiyasında hakların biterse o ana kadarki puanın sayılır.',
 'Günün sıralamasında puanlar eşitse kısa sürede bitiren öne geçer. Süre de eşitse önce oynayan öndedir.',
 'Günün vardiyasını her gün bitirirsen günlük serin uzar. Bir gün kaçırırsan baştan başlar.',
 '3, 7, 30 ve 100 günlük serilerde rozet kazanırsın.',
 'Kariyerde 5 canın var. Bitiremediğin ya da yarıda bıraktığın vardiya 1 can götürür.',
 'Her 30 dakikada 1 can gelir. Diğer modlar can istemez.',
 'Oyuna girdiğin her gün bir hediye alırsın. Üst üste girdikçe hediye büyür, bir gün kaçırırsan baştan başlar.',
 'Beş başarının üçer yıldızı var. Her yeni yıldız prim kazandırır.'
],en:[
 'Bags leave the check-in desks and pass through the X-ray. Tap a black switch to flip its arrow.',
 'Each bag goes to the cart with the same code and colour. A cart leaves at the time on its sign, then a new flight takes the gate.',
 'A bag that flashes red at the X-ray goes to Security.',
 "Gift boxes go to Santa's sleigh.",
 'Long bags (XL) go to the Oversize belt.',
 'Priority bags with a 2× sticker score double.',
 'A red switch is stuck. Tap it and it works again a second later.',
 'A grey "???" bag shows its flight once it passes the X-ray.',
 'Pet carriers go to the Live animals belt.',
 'An orange frame means the belts run fast for a few seconds.',
 'Belts with purple edges always run faster.',
 'Bags that come in a blizzard have snowed-over tags. Their flight shows at the X-ray.',
 'Slow halves the belt speed for 5 seconds, twice per shift.',
 'Fifteen right in a row wins a surprise item.',
 'To use an item in a shift, tap its button in the top bar.',
 'For the smart switch, tap the item first and then a switch.',
 'Every shift you finish adds its score to your bonus. Spend it in the shop on hearts and items. Your career score never drops.',
 'A shift where you use an item stays off the leaderboard.',
 'A shift you play offline waits on this device, with ✈ next to your name on the leaderboard. Once you are back online the score is sent and ✈ goes away.',
 'Items stay off in an offline shift. A surprise item you win there joins your items once the shift is sent.',
 'Scoring: 10 per bag, 20 for a special belt. Five right in a row raises the combo, a flawless shift adds 50.',
 'Five wrong bags end the shift.',
 'In Challenge every airport is open. Share the link of a shift you finish.',
 'A friend who opens the link plays the same shift and sees your score live.',
 'In Local Co-op two people on one device take turns playing the same shift, starting from the airport they pick.',
 'In Co-op the game ends when someone loses all their lives.',
 'For Live Race and Online Co-op you open a room or join an open one.',
 'A private room takes its 6-letter code.',
 'In Live Race two people play the same shift at the same time and see each other\'s score, bags and lives.',
 'Five right in a row in a race jams one of your rival\'s switches.',
 'The first to finish a race gets +100.',
 'Losing every life loses the race.',
 'When a race or a challenge ends, a Rematch button stays for 60 seconds.',
 'The same two players can rematch up to 5 times in a row.',
 'In Challenge, a rematch opens a new challenge back at your rival on the same airport.',
 'You can open up to 20 rooms and 10 challenges an hour.',
 'In Online Co-op two people share one board, one score and one set of lives, and take turns flipping a switch.',
 'The board wears the colour of the player whose turn it is.',
 'Resetting a stuck switch counts as a move too.',
 'Online Co-op always starts at Sinop.',
 'If you both have usernames, your score goes on the co-op board.',
 'Challenge, Race and Co-op have no items or surprises and stay off the career leaderboard.',
 'Challenge, Race and Online Co-op need the internet, Local Co-op works offline too.',
 'Everyone plays the daily shift with the same bags. A new one comes every day at midnight UTC.',
 'You get one try at the daily shift, with no items.',
 'If you run out of lives in the daily shift, the points you had still count.',
 'When daily scores are equal, the shorter time wins. If that is equal too, whoever played first is ahead.',
 'Finish the daily shift every day and your streak grows. Miss a day and it starts over.',
 'Streaks of 3, 7, 30 and 100 days earn a badge.',
 'You have 5 hearts in the career. A shift you don’t finish or leave halfway costs 1.',
 'You get 1 heart back every 30 minutes. Other modes need no hearts.',
 'You get a gift every day you open the game. It grows with every day in a row and starts over if you miss one.',
 'There are five achievements with three stars each. Every new star pays bonus.'
]};
const nm=o=>lang==='tr'?o.n:o.en;
const itN=id=>(TX[lang]||TX.tr).it[id][0],itD=id=>(TX[lang]||TX.tr).it[id][1];
const badge=()=>`<p class="small"><span class="yaz">${t('badge')}</span></p>`;

// the series look (docs/kimlik.md): green stock, white paper, black ink. GREY: the special loads
const GREEN='#0B7A55',DARK='#075C41',PAPER='#FFFFFF',INK='#17171A',RED='#E4382B',LIME='#D9F06B',SKY='#74C6F0',GREY='#5B6068';
const lum=c=>{const n=parseInt(c.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const inkOn=c=>(lum(c)+.05)/(lum(INK)+.05)>1.05/(lum(c)+.05)?INK:PAPER; // the ink that reads better on a colour
const coarse=matchMedia('(pointer:coarse)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let scale=1,phase=0,last=0,banT=0,AC=null,redraw=null;
const OLD=['Sinop','Kapadokya','Trabzon','Bodrum','Dalaman','Adana','İzmir','Antalya','Ankara','İstanbul'];
let P={st:{},best:{},real:false,lang:'',muted:false,ann:true,prim:0,inv:{},ord:'',seen:'',full:0,off:0};
function load(q){
  if(!q||!q.st||!q.best||typeof q.st!=='object'||typeof q.best!=='object')return;
  if(Array.isArray(q.st))OLD.forEach((n,i)=>{P.st[n]=q.st[i];P.best[n]=q.best[i]}); // saved by the 10-level version, which keyed progress by index
  else P={st:q.st,best:q.best,real:!!q.real,lang:q.lang==='tr'||q.lang==='en'?q.lang:'',muted:!!q.muted,ann:q.ann!==false,prim:Math.max(0,q.prim|0),inv:q.inv&&typeof q.inv==='object'?q.inv:{},ord:String(q.ord||''),seen:String(q.seen||''),full:+q.full||0,off:+q.off||0};
}
// saves moved from the old 'bagaj-seviye' key when the game was renamed
try{load(JSON.parse(localStorage.getItem('ramp-airport')||localStorage.getItem('bagaj-seviye')))}catch(e){}
// leaderboard identity: the name and the secret token /api/claim gave this browser
const MEKEY='ramp-airport-player';
let ME=(()=>{try{const m=JSON.parse(localStorage.getItem(MEKEY));if(m&&m.name&&m.token)return m}catch(e){}return null})();
const save=()=>{try{localStorage.setItem('ramp-airport',JSON.stringify(P))}catch(e){}};
const stars=i=>Math.max(0,Math.min(3,P.st[LV[i].n]|0));
const best=i=>Math.max(0,+P.best[LV[i].n]||0);
const total=()=>LV.reduce((a,l,k)=>a+best(k),0);
const nextLv=()=>{const i=LV.findIndex((l,k)=>!stars(k));return i<0?0:i};
const starHtml=n=>'★'.repeat(n)+'<s>'+'★'.repeat(3-n)+'</s>';
const clock=t=>{const m=S.L.h+Math.floor(t);return String(m/60%24|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};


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
function fit(force){
  // the board is laid out at real pixel size so labels stay readable; it only scales on very wide or very narrow screens
  const w=board.clientWidth||800,cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  const maxH=innerHeight-(board.getBoundingClientRect().top+scrollY)-24-$('keys').offsetHeight-parseFloat(getComputedStyle(document.body).paddingBottom); // 24: the page's bottom padding; the key hints below the board; then the iPhone home bar (safe area)
  const portrait=w<640||maxH>w; // a phone, or a tablet held upright
  // the board takes the shape of the space it has: more board units on a short phone, fewer and larger ones on a tablet
  const pw=cl(w,330,480),H=portrait?cl(maxH*Math.min(1,pw/w),500,740):cl(maxH,480,600),W=portrait?pw:cl(w*H/maxH,640,1000);
  if(force||!G||G.pt!==portrait||G.W!==W||G.H!==H){G=geo(S.L,portrait,W,H);if(S.mode==='play'||S.mode==='pause')S.log.push([S.tick,-1,+portrait,W,H])}
  const s=Math.min(w/W,maxH/H),cw=W*s,ch=H*s;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  document.documentElement.style.overflow=ch>0?'hidden':''; // it all fits: the page holds still. A window too short for the board still scrolls
  const dpr=Math.min(2,devicePixelRatio||1);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);scale=cv.width/G.W;
}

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
// Günlük giriş hediyesi: one gift of items a day. n counts the days in a row, so the gift grows while the daily streak lives and starts over with it.
// Shared by the game and api/daily.js. From the second week on every gift is double.
const GIFTS=[[['slow',1]],[['long',1]],[['fix',2]],[['ins',1]],[['brk',1]],[['xray',1]],[['life',1],['smart',1]]];
const giftOf=n=>GIFTS[(n-1)%7].map(([id,k])=>[id,n>7?k*2:k]); // [[item, how many]]
if(typeof module!=='undefined')module.exports={GIFTS,giftOf};
// Market and Başarılar: prices and rewards in prim, shared by the game (market.js) and api/shop.js. U is about a seventh of a good shift's score;
// every Ramp game has its own U and the same rules (yaz-games/basari-market/kurallar.md). The items' own prices are in ITEMS (sim.js).
const U=150,HEART=2*U,REW=[2*U,6*U,20*U]; // REW: what the 1st, 2nd and 3rd star of an achievement pays
const quarter=[13,25,50]; // a quarter, half and all of the 50 airports
const ACH=[['shift',[10,50,200]],['lv',quarter],['full',quarter],['day',[3,7,30]],['login',[3,7,30]]]; // what each of the three stars takes
if(typeof module!=='undefined')module.exports={U,HEART,REW,ACH};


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
const PRICE=ITEMS; // Market (market.js) sells the sim's items
const wide=(html,btns,again)=>show(html+`<div class="row">${btns}</div>`,true,again);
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
    +[['levels','levels'],['shop','market'],['ach','ach'],['lb','lb'],['help','help'],['settings','settings'],['about','about']].map(([a,k])=>actBtn(a,hb,t(k))).join('');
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
  post('start',{token:ME.token,level:i},2000).then(r=>{if(r.status===401)forget();if(!r.run)return off();S.run=r.run;SHOP={...SHOP,prim:r.prim,inv:r.inv};go(r.seed,r.inv)},off);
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
  fetch(API+'top'+(ME?'?me='+encodeURIComponent(ME.name)+(w?'&w=1':''):'')).then(r=>r.ok?r.json():Promise.reject()).then(d=>{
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
 [5,'hgDay',[[43,'1',tint('IST'),PAPER],...[44,45,46].map(k=>[k]),[47,'7',LIME,INK],[48,'★',INK,LIME],[51,'×2',PAPER,INK,'l'],[52,'★',LIME,INK],[49,'♥',RED,PAPER],[50,'+♥',PAPER,RED,'l']]]];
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
  else if(MARKET[a])MARKET[a]();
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
const F9='"Sofia Sans Extra Condensed",sans-serif';
const pil=(x,y,w,h,r,c)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fillStyle=c;ctx.fill()};
function tx(s,x,y,size,col,al,mw){ctx.font=`900 ${size}px ${F9}`;ctx.fillStyle=col;ctx.textAlign=al||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y+size*.03,mw)}
// a bar code; the bars past `left` are used up. The cart's time left is read from it.
const BW=[3,1,2,1,1,3,1,2,4,1,1,2,3,1,1,1,2,4,1,2,1,3];
function bars(x,y,w,h,left,col,u=1.15){let p=x;for(let i=0;p<x+w-.5;i++){const b=Math.min(BW[i%22]*u,x+w-p);if(i%2===0){ctx.fillStyle=(p-x)/w<left?col:'#D5DAD7';ctx.fillRect(p,y,b,h)}p+=b}}
// the clerk's punch: every flight has its own hole shape, so colour is never the only cue
function punch(k,x,y,r,c){
  ctx.beginPath();ctx.fillStyle=c;const a=r*.42;
  if(k===0)ctx.arc(x,y,r,0,7);
  else if(k===1)ctx.rect(x-r*.9,y-r*.9,r*1.8,r*1.8);
  else if(k===2){ctx.moveTo(x,y-r*1.1);ctx.lineTo(x+r*1.1,y+r*.9);ctx.lineTo(x-r*1.1,y+r*.9)}
  else if(k===3){ctx.moveTo(x,y-r*1.25);ctx.lineTo(x+r*1.25,y);ctx.lineTo(x,y+r*1.25);ctx.lineTo(x-r*1.25,y)}
  else if(k===4){ctx.rect(x-a,y-r*1.1,2*a,r*2.2);ctx.rect(x-r*1.1,y-a,r*2.2,2*a)}
  else if(k===5)ctx.arc(x,y+r*.45,r*1.15,Math.PI,0);
  else if(k===6)ctx.rect(x-r*.5,y-r*1.15,r,r*2.3);
  else for(let i=0;i<10;i++){const q=i%2?r*.52:r*1.3,b=-Math.PI/2+i*Math.PI/5;ctx.lineTo(x+q*Math.cos(b),y+q*Math.sin(b))}
  ctx.closePath();ctx.fill()}
const path=e=>{ctx.beginPath();ctx.moveTo(e.pts[0][0],e.pts[0][1]);for(let k=1;k<e.pts.length;k++)ctx.lineTo(e.pts[k][0],e.pts[k][1])};
const stroke=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
// belts are strips of tag paper; the one the bags take is white, the rest lie in the shade
function belts(es,on){
  if(!on)for(const e of es){path(e);stroke(e.q?'#5E4A8C':DARK,G.belt-4)}
  else{
    for(const e of es)if(e.q){path(e);stroke('#C79BEA',G.belt+10)} // purple edges: a quick belt
    for(const e of es){path(e);stroke(PAPER,G.belt+1)}
    for(const e of es){path(e);ctx.setLineDash([3,3,1,4,2,15]);ctx.lineDashOffset=calm?0:-phase*(e.q||1);stroke('#C3D3CB',G.belt-9);ctx.setLineDash([])}
  }
}
function drawBag(b,x,y){
  const big=b.big,unk=b.nr&&!b.sc,c=big||b.gift||b.pet?GREY:unk?'#C9CDD0':b.f.col,ink=inkOn(c),plain=!b.gift&&!b.pet&&!big&&!unk,w=big?74:b.gift||b.pet?44:64,h=34,l=x-w/2,tp=y-h/2;
  if(P.real&&!big&&!b.gift&&!b.pet){pil(x-9,tp-13,18,12,4,INK);pil(x-5,tp-9,10,8,2,LUG[b.lc]);pil(l-5,tp-7,w+10,h+14,8,LUG[b.lc])} // realistic look: the suitcase behind the tag
  else{pil(x-11,tp-9,22,12,4,INK);pil(x-6,tp-5,12,8,2,PAPER);pil(l-3,tp-3,w+6,h+6,9,INK)} // the handle: a tag that is a suitcase too
  pil(l,tp,w,h,6,c);
  if(plain)punch(COLS.indexOf(c),l+9.500,y,5.500,ink);
  if(b.pet)paw(x,y,9);
  else if(b.gift){ctx.fillStyle=LIME;ctx.fillRect(x-3,tp,6,h);ctx.fillRect(l,y-3,w,6)}
  else tx(big?t('bulky'):unk?'???':b.f.c,x+(plain?8:0),y+1,plain?31:25,ink,'center',w-(plain?20:8));
  if(b.rush){pil(l-9,tp-10,24,18,4,LIME);tx('2×',l+3,tp-1,17,INK)}
  if(b.fl){ctx.beginPath();ctx.rect(l-7,tp-7,w+14,h+14);stroke(Math.floor(S.time*6)%2?RED:PAPER,4);pil(l-15,tp-15,18,18,9,RED);tx('!',l-6,tp-6,17,PAPER)}
}

// a paw print in white
function paw(cx,cy,s){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,cy+s*.3,s*.5,s*.4,0,0,7);ctx.fill();for(const[dx,dy]of[[-.55,-.2],[-.2,-.55],[.2,-.55],[.55,-.2]]){ctx.beginPath();ctx.arc(cx+dx*s,cy+dy*s,s*.2,0,7);ctx.fill()}}
// Santa's sleigh in white: a seat with a high back on a runner that curls up at the front
function sleigh(cx,cy,s){
  pil(cx-s,cy-s*.45,s*1.7,s*.75,s*.2,'#fff');pil(cx-s,cy-s,s*.5,s*.7,s*.15,'#fff');
  ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,s*.16);ctx.beginPath();ctx.moveTo(cx-s*1.1,cy+s*.65);ctx.lineTo(cx+s*.85,cy+s*.65);ctx.quadraticCurveTo(cx+s*1.3,cy+s*.65,cx+s*1.2,cy+s*.15);ctx.stroke();
  ctx.lineWidth=Math.max(1.5,s*.1);ctx.beginPath();ctx.moveTo(cx-s*.6,cy+s*.3);ctx.lineTo(cx-s*.6,cy+s*.65);ctx.moveTo(cx+s*.4,cy+s*.3);ctx.lineTo(cx+s*.4,cy+s*.65);ctx.stroke();
}
// a gate is a long tag hanging from the belt: code on top, departure time, bar code, bags in, punch
function drawSink(k){
  const g=S.sinks[k],n=G.nd[G.leaves[k]],P=G.pt;let x,y,w,h;
  if(P){w=Math.min(84,G.sp*.88);h=G.H-14-n.y;x=n.x-w/2;y=n.y}else{h=Math.min(92,G.sp*.84);w=G.W-14-n.x;x=n.x;y=n.y-h/2}
  pil(x,y,w,h,8,'rgba(255,255,255,.14)');
  let f=g.sp?g:cur(g),off=0;
  if(!g.sp){if(f)off=1-Math.min(1,(S.time-f.start)/.5);else if(f=g.sched.find(o=>S.time>=o.end&&S.time<o.end+.8))off=(S.time-f.end)/.8}
  if(!f){tx(t('empty'),x+w/2,y+h/2,18,PAPER,'center',w-6);return}
  ctx.save();ctx.translate(P?0:off*(w+30),P?off*(h+30):0);
  const c=g.sp?GREY:f.col,ink=inkOn(c),bw=P?w:Math.min(64,w*.42),low=P&&h<106,bh=low?34:P?42:h,cx=x+bw/2,cy=y+bh/2,small=P&&w<56;
  pil(x,y,w,h,8,PAPER);
  if(g.fl>0){ctx.beginPath();ctx.rect(x-1,y-1,w+2,h+2);stroke(g.fc,5)}
  pil(x,y,bw,bh,P?[8,8,0,0]:[8,0,0,8],c);
  if(g.sp===N)sleigh(cx,cy,Math.min(bw,bh)*.26);
  else if(g.sp===A)paw(cx,cy,Math.min(bw,bh)*.28);
  else tx(g.sp===X?small?'!':t('ctrl'):g.sp?t('bulky'):f.c,cx,cy+1,g.sp?small?g.sp===X?27:18:20:P?small?23:29:h>=70?38:h<48?24:30,ink,'center',bw-6);
  const left=g.sp?0:Math.max(0,(f.end-S.time)/(f.end-Math.max(f.start,0))),last=!g.sp&&S.time>f.acc,bar=(bx,by,bl,bt)=>{if(!g.sp)bars(bx,by,bl,bt,left,last&&Math.floor(S.time*4)%2?RED:INK)};
  if(P){
    tx(g.sp===X?t('srch'):g.sp===N?t('gifts'):g.sp===A?t('pets'):g.sp?t('blk'):clock(f.end),n.x,y+bh+(low?13:15),17.5,INK,'center',w-6);if(!low)bar(x+7,y+bh+24,w-14,10); // a short phone has no room for the bar code
    tx(String(f.cnt),n.x,y+bh+(low?(h-bh)/2+11:50),low?26:29,INK);if(!g.sp&&h>bh+80)punch(COLS.indexOf(c),n.x,y+h-13,5.5,INK);
  }else{
    const lx=x+bw+9,mw=x+w-lx-7,tight=h<56;
    tx(g.sp?t(g.sp===X?'ctrlRoom':g.sp===N?'santa':g.sp===A?'petRoom':'bulkyBelt'):nm(f),lx,y+h*(tight?.27:.24),tight?18:22,INK,'left',mw-(g.sp?0:18));
    tx(g.sp?f.cnt+' '+t('bagsL'):mw<84?clock(f.end):`${f.no} · ${clock(f.end)}`,lx,y+h*(tight?.6:.52),tight?15:18,'#4B4B52','left',mw);
    bar(lx,y+h-(tight?9:16),mw,tight?5:9);
    if(!g.sp)punch(COLS.indexOf(c),x+w-13,y+h*(tight?.27:.24),4.5,INK);
  }
  ctx.restore();
}

function drawScan(){
  const[x,y]=G.scan,P=G.pt,w=P?92:70,h=P?48:70,l=x-w/2,tp=y-h/2;
  pil(l,tp,w,h,9,INK);tx('X-RAY',x,y-4,24,PAPER);ctx.fillStyle=S.scan.t>0&&!S.scan.bad?LIME:RED;ctx.fillRect(l+9,tp+h-14,w-18,6);
}

function drawDesks(){
  const P=G.pt;G.desks.forEach((e,i)=>{const[x,y]=e.pts[0],w=P?46:32,h=P?30:48,l=P?x-23:x-34,tp=P?Math.max(3,y-32):y-24;pil(l,tp,w,h,7,INK);tx(String(i+1),l+w/2,tp+h/2+1,24,PAPER)});
}

// Kış Yaması: flakes in board fractions, drifting with Math.random (the simulation never sees them)
const SNOW=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*1.8,v:.0004+Math.random()*.0007,d:Math.random()*6}));
function drawSnow(){
  ctx.fillStyle='rgba(255,255,255,.45)';
  for(const f of SNOW){
    if(!calm&&S.mode!=='pause'){f.y+=f.v;f.x+=Math.sin(f.d+=.02)*.0005;if(f.y>1){f.y=0;f.x=Math.random()}}
    ctx.beginPath();ctx.arc(f.x*G.W,f.y*G.H,f.r,0,7);ctx.fill();
  }
}
function arrow(x,y,r,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(r*.72,0);ctx.lineTo(-r*.32,-r*.58);ctx.lineTo(-r*.08,0);ctx.lineTo(-r*.32,r*.58);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.restore()}
// the suitcase tag from the home screen (viewBox units) drops onto the first counter while the board prints
function dropTag(){
  const r=cv.getBoundingClientRect(),u=G.W/r.width,a=labelAt(),d=G.desks[0].pts[0],k=1-((S.cd-2.65)/.35)**2,mix=(p,q)=>p+(q-p)*k,s=mix(a.h*u,34)/702;
  ctx.save();ctx.translate(mix((a.x-r.left)*u,d[0]),mix((a.y-r.top)*u,d[1]));ctx.scale(s,s);
  pil(-100,-333,228,702,[34,34,22,22],'rgba(23,23,26,.3)');pil(-114,-351,228,702,[34,34,22,22],PAPER);pil(-114,-351,228,72,[34,34,0,0],'#DDE3E0');
  ctx.fillStyle=LIME;ctx.fillRect(-114,-259,228,178);tx(CODE[S.li],0,-173,164,INK,'center',210);
  tx(String(Math.ceil(S.cd)),0,90,360,INK);bars(-98,281,196,48,1,INK,3);ctx.restore();
}
function draw(){
  if(!G)return;
  ctx.setTransform(scale,0,0,scale,0,0);
  const{W,H}=G;
  ctx.fillStyle=GREEN;ctx.fillRect(0,0,W,H);
  // the countdown is painted on the apron, as big as it gets: everything is drawn over it, so it hides no cart, switch or belt (Furkan)
  if(S.mode!=='demo'&&S.cd>0)tx(String(Math.ceil(S.cd)),W/2,H*.53,G.pt?Math.min(W*1.9,H*1.15):H*1.25,'#66B780');
  // then the airport's code, the way a stand is marked
  else if(S.mode!=='demo'){ctx.save();ctx.translate(W/2,H/2);if(G.pt)ctx.rotate(-Math.PI/2);tx(CODE[S.li],0,0,G.pt?Math.min(W*1.1,H*.72):Math.min(H*1.15,W*.72),'#0F8660');ctx.restore()}
  drawSnow();
  // the shift starts like a label leaving the printer
  const pr=S.mode==='demo'||calm?1:Math.min(1,(3-S.cd)/.35);ctx.save();if(pr<1){ctx.beginPath();ctx.rect(0,0,G.pt?W:W*pr,G.pt?H*pr:H);ctx.clip()}
  if(S.bare==='coop'&&S.mode!=='demo'){ctx.beginPath();ctx.rect(6,6,W-12,H-12);stroke(PC[S.turn],6)} // Co-op Bulut: the board wears the colour of whoever's turn it is, under the belts and desks
  ctx.lineJoin='round';ctx.lineCap='butt';
  const ed=G.nd.map((o,i)=>i).filter(i=>i),es=on=>ed.filter(i=>active(i)===on).map(i=>G.nd[i].edge);
  belts(es(false),false);belts([...G.desks,...es(true)],true);
  drawDesks();
  // bags pass under the X-ray and the carts, but over the switches: the code is what the player reads there, the belts already show the way
  const over=S.bags.filter(b=>{const p=at(edgeOf(b),Math.max(0,b.t)),low=G.nd[b.node].leaf>=0?b.t>.5:Math.abs(p[0]-G.scan[0])+Math.abs(p[1]-G.scan[1])<90;if(low)drawBag(b,p[0],p[1]);return!low});
  for(let k=0;k<G.leaves.length;k++)drawSink(k);
  drawScan();
  G.sw.forEach((n,i)=>{
    const o=G.nd[n],x=o.x,y=o.y,r=G.sr,bad=S.flt&&S.flt.n===n,smart=S.sm>0&&n===S.smN;
    pil(x-r-5,y-r-5,2*r+10,2*r+10,r+5,S.hover===n?LIME:PAPER);
    pil(x-r,y-r,2*r,2*r,r,bad?RED:smart?LIME:INK);
    if(bad){tx('!',x,y+1,30,PAPER);if(S.flt.r>=0){ctx.beginPath();ctx.arc(x,y,r+4,-Math.PI/2,-Math.PI/2+S.flt.r*2*Math.PI);stroke(INK,4)}}
    else{const q=G.nd[o.kids[S.sw[n]]];arrow(x,y,r,Math.atan2(G.pt?0:Math.sign(q.y-y),G.pt?Math.sign(q.x-x):0),smart?INK:PAPER)}
    if(!coarse&&S.mode!=='demo'){pil(x+r*.95,y-r-14,22,20,5,INK);tx(String(i+1),x+r*.95+11,y-r-3.5,18,PAPER)}
  });
  for(const b of over){const p=at(edgeOf(b),Math.max(0,b.t));drawBag(b,p[0],p[1])}
  ctx.restore();
  for(const f of S.floats){
    const n=f.k>=0&&G.nd[G.leaves[f.k]],fx=Math.max(60,Math.min(W-60,n?G.pt?n.x:n.x+40:f.x)),fy=(n?G.pt?n.y-20:n.y-2:f.y)-f.t*22; // a chute's float sits by its cart
    ctx.globalAlpha=Math.min(1,2.2-f.t*2.2);ctx.font='900 27px '+F9;const w=ctx.measureText(f.s).width+20,l=Math.max(4,Math.min(W-w-4,fx-w/2));
    pil(l-2.5,fy-18.5,w+5,37,9,INK);pil(l,fy-16,w,32,7,f.c);tx(f.s,l+w/2,fy+1,27,inkOn(f.c));ctx.globalAlpha=1}
  if(S.fast&&S.mode!=='demo'){ctx.beginPath();ctx.rect(3,3,W-6,H-6);stroke('#FF8A00',6)}
  if(S.slow>0){ctx.beginPath();ctx.rect(9,9,W-18,H-18);stroke(SKY,6)}
  if(S.mode!=='demo'&&!calm&&S.cd>2.65)dropTag();
}

let acc=0;
function loop(t){
  let dt=Math.min(.05,(t-last)/1000||0);last=t;
  const run=()=>S.mode==='play'||S.mode==='demo';
  if(S.mode==='play'&&S.slow>0){S.slow-=dt;dt*=.45;if(S.slow<=0)hud()}
  if(run()){
    // the countdown runs on the real clock and never steps the simulation, so replays don't see it
    if(S.mode==='play'&&S.cd>0){const n=Math.ceil(S.cd);S.cd-=dt;if(Math.ceil(S.cd)<n)beep(S.cd>0?660:990,.12)}
    else{
      phase+=dt*S.L.v*.6*(S.fast?1.4:1);
      // whole fixed steps only, so the server can replay the shift tick for tick
      if(RM&&RM.side&&S.bare==='coop')follow(dt);else for(acc+=dt;acc>=DT&&run();acc-=DT)step(DT);
      if(CH&&CH.tl&&S.mode!=='demo'){const g=CH.gi;while(CH.gi<CH.tl.length&&CH.tl[CH.gi][0]<=S.tick)CH.gi++;if(CH.gi!==g)hud()}
      if(S.mode==='play'){S.annLast+=dt;if((S.annNext-=dt)<=0){S.annNext=35+Math.random()*25;ambient()}}
    }
    rmTick();
    if(banT>0){banT-=dt;if(banT<=0)ban.classList.add('old')}
  }
  cdTick();
  if(!document.body.classList.contains('home'))draw();requestAnimationFrame(loop);
}

const ro=new ResizeObserver(()=>fit(false));ro.observe(board);ro.observe(document.querySelector('.hud'));
addEventListener('resize',()=>fit(false));
window.claude?.hot?.snapshot?.(()=>P);
const start=d=>{load(d);lang=lang||P.lang||((navigator.language||'').toLowerCase().startsWith('tr')?'tr':'en');setup(DEMO);applyLang();intro();requestAnimationFrame(loop);
  // a challenge link (?c=code) goes straight to the challenge: play first, name after
  const code=new URLSearchParams(location.search).get('c');if(code){history.replaceState(null,'',location.pathname);chJoin(code)}setTimeout(()=>{const sp=$('splash');sp.classList.add('out');setTimeout(()=>sp.remove(),450)},calm?200:1350)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
