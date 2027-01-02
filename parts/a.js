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


