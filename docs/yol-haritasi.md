# Ramp: Airport — yol haritası (Kış Yaması)

Furkan'ın 9 Aralık 2026 listesinin planı. Bu güncellemenin adı **Kış Yaması**. Biten maddeyi işaretle, yayın saatini (TSİ) yaz.

**Sıra (Furkan):** Önce düzeltmeler (Faz 1, 2, 3), sonra multiplayer (Faz 4, 5).
**Nerede:** Claude Code bulut oturumlarında, bu depo üzerinde.
**Kural (Furkan, iOS):** Bundan sonraki her özellik hem web'de hem iOS uygulamasında çalışır ve çevrimdışı davranışı tanımlıdır (`docs/ios.md`'deki tablo).

## Faz 1: küçük düzeltmeler (yayında, 9 Aralık)
- [x] Her vardiya başında 3-2-1 geri sayım.
  - Geri sayım boyunca pano görünür: rakam zemine boyanır, hiçbir çıkışı ya da makası örtmez (30 Aralık'ta düzeltildi). Makaslar, Yavaşlat ve saat kilitlidir.
  - Simülasyon bu sırada adım atmaz.
- [x] Valizler %25 daha seyrek geliyor (`plan()` içinde `L.gap*1.25`).
- [x] Kontuarlar birbirinden daha uzakta (`geo()` içinde `.3`, önceden `.2`).
  - Dikey ekranda yer kalmazsa "Check-in" yazısı gizleniyor.
- [x] Telefon düzeltmeleri:
  - Pano artık taşmıyor.
  - Yakınlaşma kapalı: panoda `touch-action:none`, sayfada `manipulation`.
  - Telefonda üst çubuk ince.
- [x] Kış Yaması teması:
  - Ana sayfada kar, terminal çatısında kar ve yılbaşı ışıkları, başlığın altında "❄ Kış Yaması" yazısı. Panoda hafif kar yağıyor; bu yalnızca görüntü, simülasyon onu görmüyor.
  - Hediye paketleri ve Noel Baba'nın kızağı (`N` çıkışı, `want()` içinde `b.gift`). Kızağı olan seviyede valizlerin %15'i hediye (`GIFT`).
  - Kars kızakla tanıtıyor. 5'ten fazla uçuşu olan seviyelerde (İzmir ve sonrası) bir uçuş kızağa dönüştü. Kızağı olmayan seviyeler eskisiyle aynı rastgele sayıları çekiyor.
- [x] Paylaşım:
  - 1080×1920 hikâye görseli, Web Share ile Instagram ve WhatsApp'a paylaşılıyor.
  - LinkedIn'e linki paylaşıyor, önizleme `og.png`'den geliyor.

## Faz 2: Market (yayında, 9 Aralık, 21:46 TSİ)
- [x] Furkan'ın cevaplarıyla ikinci sürüm (22:19 TSİ): sürpriz her 15'te bir, akıllı makası oyuncu seçiyor, "Nasıl oynanır" Market satırlarıyla güncel.
- [x] **Nerede:** Vardiya sonu kartında (bitirince de, haklar bitince de) bir "Market" düğmesi. Ana menüden de açılıyor.
- [x] **Para:** Ayrı bir **prim** bakiyesi (İngilizcede "bonus").
  - Bitirilen her vardiyanın puanı kadar prim eklenir. Haklar bitince prim yok.
  - Satın alma primden düşer. Kariyer puanı ve sıralama hiç düşmez.
  - Herkes 0 primle başladı; eski puanlar prime çevrilmedi.
- [x] **Sıralama (Furkan'ın kararı):** Eşya kullanılan vardiya sıralamaya sayılmaz, prim yine kazanılır. Tarayıcıdaki "en iyi puan" da değişmez; yıldız ve sıradaki havalimanının kilidi açılır.
- [x] **Yetmeyen eşya:** Silik görünür ve satın alınamaz.
- [x] **Taşınma:** Eşyalar sonraki vardiyalara taşınır. Adetli eşya adedi bitince tükenir.
- [x] **Hile koruması:**
  - Bakiye (`players.prim`) ve envanter (`players.inv`, jsonb) sunucuda. Şema yalnızca sütun ekledi.
  - `start` envanteri tarayıcıya verir. Ayrıca bir kayıt tutmuyor: `finish`, oyuncunun satırını kilitleyip vardiyayı **o anki** envanterle yeniden oynatıyor. Başka yerde harcanmış eşya log'da varsa log reddedilir.
  - Kullanım log'a `[tick,-2,eşya]` olarak girer, `replay()` aynı tick'te uygular.
  - Satın alma tek bir `update ... where prim>=fiyat` ile; aynı anda iki satın alma aynı primi harcayamaz.
  - Haklar bitince de `finish` gönderiliyor, böylece kullanılan eşya düşülüyor. Vardiyayı yarıda bırakınca hiçbir şey gönderilmiyor; o vardiyada kullanılan eşya geri gelir ama o vardiya da hiçbir şey kazandırmaz.
  - Yavaşlatma simülasyonu etkilemez, yalnızca gerçek zamanı uzatır.
- [x] **İsimsiz oyuncular:** Prim ve eşyalar yalnızca tarayıcıda (`localStorage`). İsimli oyuncu sunucuya ulaşamazsa vardiya eşyasız oynanır.
- [x] **Sürpriz eşya:** Art arda her 15 doğru valizde (15, 30, 45, …, sınırsız) bir eşya paketi kazanılır (Furkan, 9 Aralık; önce 10'du).
  - Paket `ITEMS` listesinden simülasyonun `rand()`'ıyla seçilir. Bu, sonraki arıza zamanlarını da değiştirir ama sunucu aynısını üretir.
  - O vardiyada hemen kullanılabilir. Kullanılmayan envantere geçer: `finish`'te replay'in bulduğu son envanter yazılır.
  - Kullanılırsa vardiya sıralamaya sayılmaz.
  - Ekranda "Sürpriz!" yazısı, şeritte kazanılan eşyanın adı ve dört notalı bir ses.
- [x] **Eşyalar ve fiyatlar** (vardiya puanı Sinop'ta ~150, Tokyo'da ~2300):
  - **Yavaşlatma hakkı** 150: +1 Yavaşlat.
  - **Uzun yavaşlatma** 200: o vardiya boyunca Yavaşlat 8 saniye.
  - **Hızlı tamir** 250, 3 adet: kilitli makas anında düzelir. Arıza yokken kullanılamaz.
  - **X-ray bozma** 400: 15 saniye hiçbir valiz şüpheli işaretlenmez, şüpheliler de kendi uçuşuna gider.
  - **Ekstra hak** 500: +1 hak (6. kilit görünür).
  - **Kombo sigortası** 300: sıradaki bir yanlış valiz çarpanı sıfırlamaz. Hak yine gider.
  - **Akıllı makas** 450: oyuncu önce eşyaya, sonra bir makasa dokunur. O makas 15 saniye valizleri kendisi yönlendirir, mavi görünür. Bu dokunuş makası çevirmez; log'a `[tick,-2,'smart',makas]` olarak girer. Arızalı makas seçilemez (dokunuş o zaman normal çalışır) (Furkan, 9 Aralık).
  - **Kontuar molası** 350: 10 saniye kontuarlardan valiz çıkmaz. O valizler hiç gelmez, "% doğru" hesabına da girmez.
  - Süreli eşya (X-ray, akıllı makas, mola) etkisi sürerken ikinci kez kullanılamaz.
  - Elenenler:
    - Etiket okuyucu: Okunmayan etiketleri X-ray zaten ilk makastan önce okuyor.
    - Kalkış erteleme: Doğru gönderilen valiz zaten her zaman uçağına yetişiyor.
- **Vardiyada:** Sahip olunan eşyalar HUD'da tek satır düğme olarak çıkar (telefonda yana kayar). Biten eşyanın düğmesi silik kalır ki pano zıplamasın.
- **Meydan Okuma, Yarış ve Co-op'ta** eşyalar ve sürpriz kapalı (`bare`: Faz 4'te `true`, Faz 5'te `'race'` ve `'coop'`).

## Faz 3: 30 yeni havalimanı (yayında, 9 Aralık, 21:52 TSİ)
- [x] **Toplam:** 50 havalimanı. Yeniler listenin sonuna eklendi, çünkü sunucu en iyi puanı seviye sırasıyla tutuyor. Kayıtlar Türkçe adla tutulduğu için eskiler bozulmadı.
- [x] **Rota:** Tokyo'dan sonra Asya (Seul → Delhi), Orta Doğu (Medine, Cidde), Okyanusya (Perth → Auckland), Amerika (Honolulu → São Paulo), Afrika (Kazablanka → Kahire). Araya Türkiye'den Erzurum, Gaziantep ve Van giriyor. Tur Kahire'de bitiyor.
- [x] **Cidde ve Medine (Furkan'ın ek isteği):**
  - Varış noktalarına JED (Cidde) ve MED (Medine) eklendi. Bu, bütün vardiyaların rastgele dağılımını değiştirdi.
  - Medine küçük ve sakin. Cidde büyük, dört rotasyonlu, hac ve umre için dalgalı.
  - İkisinde de Noel Baba kızağı ve tipi yok.
  - Toplam 50'de kalsın diye plandaki Lima ve Dakar çıktı.
- [x] **Kış:** Kızak, Cidde ve Medine dışında bütün yeni seviyelerde var.
- [x] **Yeni kurallar:**
  - **Canlı hayvan (`A`):** Kafesteki evcil hayvanlar kendi bandına gider, payı `PET`=%12. İlk kez Seul'de çıkıyor.
  - **Hızlanan bant (`fast`):** Her döngünün son 4 saniyesinde bantlar 1,4 kat hızlı akar ve pano turuncu çerçevelenir. İlk kez Hong Kong'da çıkıyor.
  - **Tipi (`storm`):** Döngünün son 8 saniyesinde gelen sade valizlerin etiketi karla kaplanır ("???"). İlk kez Erzurum'da çıkıyor. Yalnızca soğuk yerlerde var: Erzurum, Vancouver, Şikago, New York, Van.
  - 34'ten sonra her çıkıştan dört uçuş kalkıyor. Ağ beş kat derine iniyor (Auckland, Meksiko, Lagos).
- [x] **Çözülebilirlik:** `node tools/test_levels.js`. Otopilot yolu önceden kuruyor ve gri valizin uçuşunu X-ray'den önce bilmiyor. 50 seviye, iki yerleşim, 3 tohum arızalı, 20 tohum arızasız. Her koşu `replay()` ile de karşılaştırılıyor.
- [x] **20'ye göre yazılmış yerler:** 5×10 paylaşım ızgarası, "/50" ve "/150" metinleri, meta description ve README. Seviye listesi masaüstünde 6 sütun, telefonda 3 sütun ve açılınca sıradaki havalimanına kayıyor.

## Faz 4: Mod seçimi, Meydan Okuma, Co-op Yerel (yayında, 9 Aralık, 22:40 TSİ)
- [x] **Mod seçimi:** Ana menüde tek "Oyna" düğmesi var. Altında Kariyer, Meydan Okuma, Gerçek Zamanlı Yarış, Co-op Yerel, Co-op Bulut.
  - Yarış ve Co-op Bulut Faz 5 ile açıldı, "(yakında)" yazısı kalktı.
  - Kariyer, eski "Devam" düğmesi gibi sıradaki havalimanını açar.
- [x] **Meydan Okuma:**
  - Bütün seviyeler açık. Meydan okuma sayısı sınırsız. Seviye listesinde kariyer yıldızları gösterilmiyor.
  - Oyuncu bir vardiyayı bitirince sunucu meydan okumayı açar ve link verir (`?c=` ve 8 harflik kod). Linkle gelen aynı tohumla aynı vardiyayı oynar.
  - Sonuç tablosu meydan okuma başına tutulur (`chscores`). Her oyuncunun en iyi puanı sayılır, ilk 20 gösterilir (Furkan, 9 Aralık 23:28: ilk 20 kalsın). Tekrar denemek serbest.
  - Hayalet rakip: Tarayıcı, meydan okuyanın kaydını vardiya başlamadan sessizce yeniden oynatır ve her valizdeki puanını tick ile not eder. Oynarken HUD'da onun adı ve o tick'teki puanı akar.
  - Market eşyaları ve sürpriz paket kapalı (`bare`). Kariyer puanına, yıldızlara, prime ve sıralamaya hiç dokunmaz.
  - Linkle gelen (ve meydan okumayı açan) önce oynar. Adı yoksa sonuç kartında ad seçer, puan o zaman gönderilir.
  - Sonuçlar sunucuda `replay(..., bare)` ile doğrulanır. Bitmemiş vardiya, eşyalı log ve gerçek süreden hızlı biten vardiya reddedilir.
- [x] **Co-op Yerel:**
  - Aynı cihazda sırayla. 1. oyuncu vardiyayı oynar, 2. oyuncu aynı tohumla aynı vardiyayı oynar, sonra sıradaki havalimanına geçilir.
  - Başlangıç havalimanını oyuncular seçer. Liste Meydan Okuma'daki gibi, bütün havalimanları açık (Furkan, 9 Aralık 23:28).
  - Puanlar ayrı toplanır. Biri bir vardiyada bütün haklarını kaybedince oyun biter. O vardiyanın puanı sayılmaz.
  - Bitişte iki puan, kazanan, "Yeniden yarış" ve "Ana menüye dön" çıkar.
  - Sıralamaya sayılmaz, sunucuya hiçbir şey gitmez. Eşya ve sürpriz kapalı. Mola menüsünde "Baştan başla" yok, yoksa kaybedilen vardiya geri alınabilirdi.

## Faz 5: Odalar, Gerçek Zamanlı Yarış, Co-op Bulut (yayında, 10 Aralık, 00:48 TSİ)
Furkan'ın kararları (9 Aralık 23:28):
- Co-op Bulut her zaman ilk havalimanından (Sinop) başlar, seçim yok.
- Co-op Yerel'de oyuncular başlangıç havalimanını seçer. Meydan Okuma'nın "bütün havalimanları açık" listesi kullanılır.
- Meydan okuma tablosunda ilk 20 kalır.

Yapılanlar:
- [x] **Altyapı:** Supabase Realtime, her oda için bir kanal (`ramp-airport-<kod>`), en fazla 2 kişi. Açık odalar lobi kanalındaki presence'tan listelenir.
  - Kütüphane yok. `parts/room.js` Realtime'ın WebSocket protokolünü (Phoenix kanalları) doğrudan konuşuyor. Sayfada yalnızca "publishable" anahtar var, dışarıdan kod yüklenmiyor.
  - Soket yalnızca oda ekranlarında açık, ana sayfaya dönünce kapanıyor (ücretsiz planda 200 eş zamanlı bağlantı).
  - Yarışta rakip durumu en fazla 300 ms'de bir gider. Co-op log'u hamle varken 100 ms'de, yokken 250 ms'de bir gider.
- [x] **Oda kur:** Herkese açık ya da özel. İkisi de 6 karakterlik kod üretir (I, L, O, 0 ve 1 yok). Özel oda listede çıkmaz.
- [x] **Odaya katıl:** Açık odalar listesinden ya da kodla. Sunucu odaya tek misafir alır. Ad zorunlu değil.
- [x] **Gerçek Zamanlı Yarış:**
  - Havalimanını odayı açan seçer. HUD'da rakibin adı, valizi, hakkı ve puanı canlı akar.
  - Gelen arıza alan tarafın log'una `[tick,-3]` olarak girer, `replay()` aynı tick'te uygular. Adil arıza kuralına uyar ve `rand()` çekmez, havalimanının kendi arızaları kaymaz.
  - İlk bitiren sunucudaki bitiş zamanına göre belirlenir. Biri bütün haklarını kaybedince öbürü o an kazanır. Rakip bitirmeden çıkarsa kalan kazanır.
- [x] **Co-op Bulut:** Aşağıdaki tarif aynen yapıldı.
  - Misafir simülasyonu odayı açanın ekran yerleşimiyle adımlatır, kendi yerleşimiyle çizer. 1. oyuncunun rengi pembe, 2. oyuncununki turkuaz.
  - Yavaşlat ortak. Vardiya bitince odayı açan "Sıradaki vardiya"ya basar. Biri oyundan çıkınca oyun biter.
- [x] **Co-op sıralaması:** `cobest` tablosu. Sıralama kartında "Co-op sıralaması" düğmesi var.
- [x] **Web ve uygulama:** İnternetsizken girişte tek satır ("Bu mod internet ister."). Realtime, `capacitor://localhost` kökenine izin veriyor (WebSocket 101). Yeni tablolar `api/delete.js`'te ve gizlilik sayfasında.
- [x] **Testler:** `test_api.js` (oda, yarış, co-op sırası, sıralama, silme), `test_replay.py` (gelen arızalarla yarış), `test_modes.py` (iki tarayıcı, gerçek Realtime), `test_offline.py` (internetsiz giriş).

İlk tarif:
- **Altyapı:** Supabase Realtime, her oda için bir kanal, en fazla 2 kişi.
  - Furkan Supabase'de Realtime'ı açacak ve proje adresiyle "publishable" anahtarı verecek. Bu anahtar gizli değil.
- **Oda kur:** Herkese açık ya da özel. Özel oda 6 karakterlik bir şifre üretir.
- **Odaya katıl:** Açık odalar listesinden ya da şifreyle.
- **Gerçek Zamanlı Yarış:**
  - İki oyuncu aynı tohumla aynı anda başlar. Rakibin puanı, valizi ve hakları canlı görünür.
  - İlk bitiren +100 puan alır.
  - Art arda 5 valizi doğru gönderen, rakibine arızalı makas yollar.
  - Bütün haklarını kaybeden oyuncu kaybeder.
  - Market eşyaları kapalı.
- **Co-op Bulut (Furkan, 9 Aralık 21:17):** İki oyuncu aynı vardiyayı birlikte oynar.
  - Ortak pano, ortak puan, ortak haklar.
  - **Sıra:** 1. oyuncu bir makas değiştirir, sıra 2. oyuncuya geçer, o bir sonrakini değiştirir. Böyle bir o bir o devam eder. Hangi makasa dokunulacağı serbesttir. Arızalı makası sıfırlamak da bir hamle sayılır.
  - Kimin sırası olduğu ekranda belli olur: oyuncunun adı ve rengi panonun çevresinde görünür.
  - Sırası olmayan oyuncunun dokunuşu yok sayılır.
  - **Senkron:** Odayı kuran tarafın simülasyonu esastır. Misafir, hamlesini odayı kurana gönderir. Odayı kuran, hamleyi kendi tick'inde uygular ve `[tick, makas, oyuncu]` olarak yayınlar. Misafir birkaç tick geriden gelerek her hamleyi tam o tick'te uygular. Böylece iki ekran birebir aynı kalır.
  - **Doğrulama:** Sunucu ortak log'u yeniden oynatır, hamlelerin sırayla geldiğini de kontrol eder.
  - **Co-op sıralaması:** Ayrı ve herkese açık. Satırda iki oyuncunun adı birlikte yazar ("furkan + ayse"). Puan, o ikilinin her havalimanındaki en iyi ortak puanlarının toplamıdır. Sıralamaya girmek için iki oyuncunun da adı olmalı.
  - Market eşyaları kapalı.
- **Doğrulama:** Sonuçlar yine sunucuda yeniden oynatılarak doğrulanır. Gönderilen arızalar da log'a girer.
- **Web ve uygulama:** Yarış ve Co-op Bulut internetsizken girişte tek satırla internet istediğini söyler (Meydan Okuma'daki `chNet` gibi). Oyuncu verisi tutan yeni tablolar `api/delete.js`'e ve gizlilik sayfasına eklenir.
  - Supabase Realtime uygulamada `capacitor://localhost` kökeninden bağlanacak. Realtime'ın bu kökene izin verdiği kontrol edilmeli.

## Hızlı bantlar (Furkan'ın fikri; yayında, 11 Aralık, 23:31 TSİ)
- [x] Bazı seviyelerde ağın bir kolu hep daha hızlı akar (`QUICK`=1,35 kat). Bu bantların kenarı mor, üstündeki çizgiler de daha hızlı kayar.
  - Seviye satırında `storm`'dan sonra isteğe bağlı `quick` sütunu var: ağaçta yol listesi (`'0'` sol, `'1'` sağ, `'01'` sol kolun sağı). O yoldaki bütün bantlar hızlıdır.
  - Melbourne (33) tanıtıyor, ipucu buna göre değişti. Sonra Gaziantep, Los Angeles, Meksiko, São Paulo, Kazablanka, Cape Town, Nairobi ve Kahire.
  - Hızlanma döngüsüyle (`fast`) üst üste biner. Adil arıza kuralı mesafeyi süreye çevirerek sayıyor, yani hızlı bantta bir makas daha erken "yakın" sayılır.
  - Hızlı bandı olmayan seviyeler eskisiyle bit bit aynı: eski fixture aynı puanı veriyor.
  - "Nasıl oynanır"a satır eklendi.

## Rövanş ve hız sınırı (Furkan, 12 Aralık; taslak PR, yayında değil)
- [x] **Rövanş (Yarış ve Meydan Okuma):** Maç bitince sonuç kartında "Rövanş" düğmesi 60 saniye açık kalır, sonra kaybolur. Aynı iki oyuncu art arda en fazla 5 rövanş yapar.
  - Süre ve sayıyı sunucu sayar, kart yalnızca gösterir. Süre son bitişten başlar (`rruns.done_at`, `chscores.at`).
  - **Yarış:** İki taraf da düğmeye basınca aynı odada yeni bir yarış başlar, yeni tohumla. Sunucu yeni odayı `prev` ile eskisine bağlar. İkisi aynı anda isterse ikincisi aynı odayı bulur (`rooms.prev` tekil). Rakip odadan çıkarsa düğme kaybolur.
  - **Meydan Okuma:** Başkasının meydan okumasını bitiren oyuncu aynı havalimanında yeni bir meydan okuma açar. Bu meydan okuma rakibine geri gider. Zincirdeki bir sonraki rövanşı yalnızca diğer oyuncu yapabilir, böylece zincir aynı iki kişide kalır. Süresinde başlanmış bir rövanşı yeniden denemek serbest.
- [x] **Hız sınırı (sunucuda):** Bütün değerler `api/_limits.js`'te.
  - Oda açma kişi başına dakikada 3, saatte 20. Aynı anda en fazla 2 açık oda.
  - "Açık oda" misafir bekleyen odadır. Odayı açan "Vazgeç" deyince oda kapanır. Kimsenin katılmadığı oda 10 dakika sonra sayılmaz.
  - Meydan okuma açma kişi başına saatte 10, günde 30. Yalnızca oluşan meydan okuma sayılır (`challenges.who`). Kaybedilen deneme ve tekrarı hiçbir şey oluşturmaz, sayılmaz. Var olan bir meydan okumayı oynamak da sayılmaz (Furkan, 13 Aralık).
  - Rövanş açma sayılmaz, onun kendi sınırı var (art arda 5).
  - Kişi, anahtarı varsa oyuncu numarası, yoksa IP adresi. IP'nin yalnızca gizli anahtarlı HMAC-SHA256 özeti tutulur (`rooms.who`, `chruns.who`, `challenges.who`). Anahtar Vercel'de `RATE_LIMIT_SALT`, yoksa API açılmaz (Furkan, 13 Aralık).
  - IP özetleri 7 günden eski olunca silinir. Zamanlanmış iş yok, her oda ya da meydan okuma açma isteği temizliyor. En uzun sınır penceresi bir gün, temizlik sınırı etkilemiyor.
  - **Yayından önce:** Furkan Vercel'de Production ve Preview için `RATE_LIMIT_SALT` ekler (uzun, rastgele bir metin).
  - Sınır dolunca 429, `wait` (saniye) ve `Retry-After`. Kart "Biraz bekle" der ve kalan süreyi geri sayar.
- [x] **Testler:** `test_api.js` her sınırı ve rövanşın süresini ve sayısını deniyor. `test_modes.py` iki tarayıcıda rövanşı ve "Biraz bekle" kartını deniyor.

## 1.0'la gelenler: günlük mod, seri, can, başarılar ve Market'te can (Furkan, 27 ve 31 Aralık)
Furkan 27 Aralık'ta bunları bir sonraki güncellemeye bırakmıştı, 31 Aralık'ta hepsinin 1.0'la birlikte çıkmasını istedi.
- [x] **Günün vardiyası:** Herkese aynı havalimanı ve aynı tohum, günde tek deneme, eşya yok. Mardin ile Tokyo arasındaki 16 havalimanı sırayla gelir. Kilitli havalimanı da oynanır, kariyere ve prime dokunmaz. Ad ister.
  - 03.00 TSİ'de (00.00 UTC) yenilenir, saat veritabanının saati.
  - Hakları biten oyuncunun o ana kadarki puanı sayılır. Yarıda bırakan puan almaz, denemesi biter.
  - Sıralama puan, sonra süre, sonra kim önce başladı. Süre, sunucunun gördüğü başlangıç ile bitiş arası, mola da sayılır.
- [x] **Seri ve rozet:** Günün vardiyasını bitirdiğin art arda günler. Kaçan gün seriyi sıfırlar. 3, 7, 30 ve 100 günde rozet, en uzun seriye bakar, bir kez alınınca kalır.
- [x] **Can:** Kariyerde 5 can, 30 dakikada 1. Vardiya başlarken 1 can alınır, bitirince geri verilir. Böylece kaybetmek, bırakmak, baştan başlamak ve uygulamayı kapatmak aynı sonucu verir.
  - Can cihazda durur, adı olan oyuncuda da. Satın alım gelince sunucuya taşınır.
- [ ] **Yayından önce:** Furkan `docs/gunluk.sql`'i Supabase'de PR birleşmeden önce bir kez çalıştırır. Çalışmadan Market ve günün vardiyası hata verir.
- [x] **Günlük giriş hediyesi** (Furkan, 28 Aralık: oyunda kullanılan haklar, seri korundukça ilerler; 31 Aralık: seri girişle uzar): adı olan oyuncu oyuna girince günde bir hediyeyi kendiliğinden alır. Sıra giriş serisine bakar (dünkü hediye + 1): yavaşlatma, uzun yavaşlatma, 2 tamir, kombo sigortası, kontuar molası, X-ray bozma, 7. gün ekstra hak ve akıllı makas. İkinci haftadan sonra iki katı. Eşyalar yalnız kariyerde geçer ve eskisi gibi vardiyayı sıralamadan çıkarır; günün vardiyası ve çok oyunculu modlar eşyasızdır.
- [x] **Ödüllü başarılar ve Market'te can** (Furkan, 31 Aralık):
  - Beş başarı, her birinin üç yıldızı var, her yıldız bir kez prim verir (300, 900, 3000). Hepsi sunucudaki kayıtlardan sayılır, ödül kendiliğinden gelir.
  - Can 300 prim, 5 can doluysa satılmaz. Can cihazda durduğu için sunucu yalnız primi düşer; sipariş numarası (`ord`) cevap kaybolsa da iki kez ödenmesini önler.
  - Ortak kurallar: proje dosyalarında `yaz-games/basari-market/kurallar.md`. Kod: `parts/shop.js`, `parts/market.js`, `api/shop.js`.

## Mobil hazırlık (Furkan, 12 Aralık; can ve günlük mod 1.0'da)
Mobil sürümle gelecek özellikler. Hepsi web'de de çalışır ve çevrimdışı davranışı `docs/ios.md`'deki tabloya yazılır.

### Can
- En çok 5 can.
- Seviye geçilemezse 1 can gider. Geçilirse gitmez.
- 30 dakikada 1 can dolar.
- Her dolumda "Canın yenilendi" bildirimi gelir. 5. dolumda yalnızca "Bütün canların doldu" gelir.
- **iOS:** Yerel zamanlı bildirim (Capacitor Local Notifications). Sunucu yok. Can gidince sıradaki dolumların bildirimleri telefonda kurulur.
- **Web:** Bildirim yok. Ekranda bir sonraki cana kalan süre sayacı var.
- **Saat (Furkan, 13 Aralık):** Çevrimiçiyken sayaç sunucu saatine göre sayar. Çevrimdışında telefonun saatiyle sayar, bağlanınca sunucuyla düzeltilir. Saati ileri almak can kazandırmaz.

### Günlük mod
- Canla oynanmaz. Günde tek deneme.
- Sıralama (Furkan, 13 Aralık): puanı yüksek olan önde. Puan eşitse süresi kısa olan önde. O da eşitse önce oynayan önde.

### Günlük giriş ödülü
- 7 günlük takvim. 7. gün büyük ödül.
- Bir gün kaçarsa seri baştan başlar.

### Satın alım
- Jeton, ekstra can, görünüm (uçak boyası, havalimanı teması) ve reklam kaldırma paketi.
- App Store için Apple geliştirici hesabı 5 Ocak 2027 haftasında açılacak.

### Görsel kimlik (yayında, 27 Aralık, 11:24 TSİ)
Furkan dört yön arasından "Valiz etiketi"ni seçti. Kurallar `docs/kimlik.md`'de.
- [x] Oyun, ana sayfa, kartlar, paylaşım görseli, gizlilik sayfası, uygulama ikonu.
- [x] Seviye listesinde her havalimanı kendi koduyla.
- [x] Rastgele kodlarda ve uçuş kodlarında yasaklı liste (`api/_code.js`). Uçuşlarda Amsterdam'ın yerine Oslo geldi.
- [x] Her havalimanının sabit rengi, resimli "Nasıl oynanır", etiket menüler, yatay telefonda büyük pano.
- [x] Birleştirildi, iki canlı site de yeni görünümde.
- [x] iPad desteği: tam ekran, dik ve yan (Furkan, 27 Aralık).
- [ ] Mağaza ekran görüntüleri ve TestFlight yüklemesi.
- Reddit sürümüne dokunulmadı.

## Sezon 1
- Sezon 1 sıfırlaması mobil sürüm çıkınca yapılacak (aşağıdaki "Sezon 1" bölümü).

### YAZ Games ana sayfası
- yazgames.app. Oyunların web sürümleri burada.

### Açık sorular
- Çevrimdışı ve saati ileri alınmış telefonda yerel bildirim yine erken "Canın yenilendi" der. Bağlanınca düzeltilecek can, bildirimle çelişebilir. Kabul mü?
- 7 günlük takvimin her gününün ödülü ve 7. günün büyük ödülü ne?
- Jeton ne ile kazanılır, ne alır? Fiyatlar ve reklam kaldırma paketinin içeriği ne?
- Canlar, jeton ve satın alımlar adı olmayan oyuncuda yalnızca cihazda mı tutulur?

 web tarafı yayında, 9 Aralık, 23:29 TSİ)
Ayrıntılar `docs/ios.md`'de, Mac'te derleme README'de. Sunucu, uçuş paketi, silme, taşıma ve gizlilik sayfası web'de canlı. Uygulama Xcode'da derlenince aynı sunucuyu kullanır.
- [x] **Tek kaynak:** `build.py` aynı `index.html`'i `www/`'ye de yazar. `npm run ios` derler ve Xcode projesine kopyalar. `tools/test_app.js` uygulama dosyalarının web oyunuyla bayt bayt aynı olduğunu kontrol eder.
- [x] **Capacitor 9, iOS:** `app.yazgames.rampairport`, "Ramp: Airport". Oyun dosyaları uygulamanın içinde. Fontlar depoda, Google Fonts yok. `ios/` depoda.
- [x] **API:** Uygulamada `https://ramp-airport.yazgames.app/api`, web'de göreli. CORS yalnızca `capacitor://localhost`.
- [x] **Uçuş paketi:** Her açık havalimanı ve bir sonraki için 3 tek kullanımlık tohum, oyuncuya bağlı, 7 gün geçerli. İnternetsiz vardiya kayıt olarak bekler, internet gelince gider. Beklerken kendi satırında ✈ görünür, gidince kalkar (Furkan, 27 Aralık).
  - Sunucu tohumun bu oyuncuya ait, kullanılmamış ve süresi geçmemiş olduğunu kontrol eder. Telefonun saatine bakılmaz.
  - Market internetsiz kapalı, internetsiz vardiyada eşya yok. Orada kazanılan sürpriz eşya kayıt kabul edilince eklenir.
  - Meydan Okuma internetsiz girişte "internet ister" der. Co-op Yerel internetsiz çalışır.
- [x] **Hesap silme (App Store 5.1.1(v)):** Ayarlar'da "Adımı ve kayıtlarımı sil", onaylı. Web'de ve uygulamada.
- [x] **Ad taşıma:** Ayarlar'da "Adımı başka cihaza taşı". 8 karakterlik, tek kullanımlık, 10 dakikalık kod.
- [x] **Gizlilik sayfası:** `/gizlilik`, Türkçe ve İngilizce. Hakkında kartından linkli.
- [x] **Görünüm:** Çentik ve ana ekran çubuğu için safe-area. İkon ve açılış ekranı YAZ Games işaretiyle (`tools/icons.py`).
- [x] **Testler:** `tools/test_offline.py` (uçak modu, ✈, ikinci gönderim, kötü tohumlar, CORS, silme, taşıma) ve `tools/test_app.js`. `npm test` hepsini çalıştırır.
- [ ] **Xcode derlemesi ve iPhone'a kurulum:** Furkan'ın Mac'inde, README'deki adımlarla. Bulut oturumu derleyemiyor.
- [ ] **App Store:** Hesap 13 Aralık'ta açıldı. Hazırlık yapıldı (25 Aralık): şifreleme beyanı, arm64, gizlilik bildirimi, ad süzgeci, gizlilik sayfasında iletişim. Kayıt ve yükleme Furkan'da (README, "TestFlight'a yükleme").
  - 1.0 ücretsiz ve satın alımsız. Can ve günlük mod 1.0'da (Furkan, 31 Aralık), satın alımlar şirket kurulunca (Furkan, 27 Aralık).
  - Mağaza ekran görüntüleri henüz çekilmedi.

## Sezon 1
Furkan'ın kararı (9 Aralık 22:06): Sıralama multiplayer modları (Faz 4 ve 5) çıktıktan sonra sıfırlanacak ve "Sezon 1" o zaman başlayacak.
- Furkan, 12 Aralık: Sıfırlama mobil sürüm çıkınca yapılacak.
- Sıfırlama Supabase SQL Editor'da yapılır: `truncate table ach, gifts, daily, days, cobest, rruns, rooms, chscores, chruns, challenges, best, runs, moves, players restart identity;`
  - Market ayrı tablo açmadı. Prim ve envanter `players` tablosunda, onlar da sıfırlanır.
  - Faz 4'ün tabloları (`challenges`, `chruns`, `chscores`) eklendi. Meydan okumalar da sıfırlanır, eski linkler "bulunamadı" der.
  - iOS'un tablosu (`moves`, ad taşıma kodları) eklendi. Uçuş paketi tohumları `runs`'ta durur, onlar da sıfırlanır. Telefonlarda bekleyen kayıtlar sıfırlamadan sonra reddedilir.
  - Faz 5'in tabloları (`rooms`, `rruns`, `cobest`) eklendi. Açık kalmış odalar ve co-op sıralaması da sıfırlanır.

## Açık kararlar (9 Aralık)
- [x] **Adil arıza (yayında, 9 Aralık, 22:08 TSİ):** Arıza, 1,5 saniye içinde valiz gelecek bir makası seçmiyor; uygun makas yoksa erteleniyor. Böylece kaybedilen her valiz oyuncunun kendi hatası oluyor.
  - Makaslar hangi yöne bakarsa baksın ve bant hızlansa bile valizin ulaşabileceği bütün makaslar sayılıyor.
  - Vardiya başına arıza sayısı değişmedi, erteleme yalnızca birkaç tick sürüyor.
  - Otopilot 50 seviyede, iki yerleşimde, arızalı 5000 koşuda sıfır kayıp verdi.
- **Kızak ve hediyeler:** Sezon 1 boyunca kalır. Kar ve ışıklar Ocak sonunda kapanabilir. Kızağın yerine ne geleceğine sonraki yamada karar verilir.
- **Co-op Yerel:** Furkan'ın ilk tarifiyle yapılıyor: önce biri vardiyayı oynar, sonra öbürü. "Bir o bir o" makas istenirse sonra değişir.
