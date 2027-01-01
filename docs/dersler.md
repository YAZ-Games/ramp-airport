# Ramp: Airport — dersler (web sürümü, 8–9 Aralık 2026)

Reddit sürümünden çıkan dersler claude.ai'daki Ramp projesinde (`claude/ramp-dersler.md`). Bu dosya web sürümünü ve sonrasını anlatıyor. Yeni ders öğrendikçe buraya ekle.

## Hile koruması ve belirlenimcilik
- **Puanı tarayıcıdan almıyoruz.** Sunucu tohumu verir, tarayıcı yalnızca dokunuş kaydını gönderir. Sunucu vardiyayı `parts/sim.js` ile baştan oynatır.
  - 5 farklı vardiyada tarayıcı ile sunucunun sonucu birebir tuttu.
  - Pencere boyutunun vardiya ortasında değiştiği durum da buna dahil.
- **Geometri ekrana göre değişiyor**, yani bantların uzunluğu ekran boyutuna bağlı. Bu yüzden ekran düzeni değişiklikleri de log'a giriyor (`[tick,-1,dikey,W,H]`). `replay()` W ve H'yi izin verilen aralıkta mı diye kontrol ediyor.
- **`Math.hypot` kaldırıldı.** Bantlar hep yatay ya da dikey parçalardan oluşuyor, o yüzden uzunluk `|dx|+|dy|` ile hesaplanıyor. Bu her motorda birebir aynı sonucu veriyor.
- **Simülasyonu adımlatmayan şeyler sonucu değiştirmez:** geri sayım, yavaşlatma, mola. Sunucu ayrıca "vardiya gerçek süreden hızlı bitmez" diye kontrol ediyor. Bu kontroller zaten yalnızca bitişi geciktirebiliyor.
- **Sınır:** Oyunu gerçekten oynayan bir botu bu yöntem durduramaz.

## Kod tuzakları
- **Satır ortasına `//` yorum koymak bütün sayfayı bozdu.** Yorum, satırın geri kalanındaki kodu yuttu. Şimdi `build.py` derlemeden sonra `node --check` çalıştırıyor.
- **İki farklı tohum tesadüfen aynı puanı verebiliyor.** Bu yüzden testte "farklı tohum, farklı puan" diye beklenmez. Doğru kontrol: sunucunun sonucu, aynı tohumla yerelde yapılan `replay()` sonucuyla aynı olmalı.
- **Testler `fixture_run.json`'u yeniliyor.** Simülasyon değişince (valiz aralığı, kontuar yeri) eski kayıt yeni kurallarla geçersiz olur. `test_replay.py` önce çalışmalı.
- **Tablolar ilk istekte oluşturuluyor ve bu, sunucu süreci başına bir kez oluyor.** Yerelde tabloları silersen `tools/dev.js`'i yeniden başlat.

## Market (Faz 2, 9 Aralık)
- **postgres.js jsonb'yi kendisi kodluyor.** `${JSON.stringify(x)}::jsonb` yazınca değer iki kez kodlandı ve sütuna bir JSON *metni* yazıldı. Sonraki `inv||...` bunu diziye çevirdi. Doğrusu `${sql.json(x)}`.
- **Simülasyona eklenen her `rand()` çağrısı sonraki bütün rastgele olayları kaydırır.** Sürpriz eşya seçimi arızaların zamanını değiştiriyor. Sunucu aynısını ürettiği için sorun yok, ama eski log'lar yeni kurallarla geçersiz olur.
- **HUD'un yüksekliği değişince pano yeniden boyutlanır** ve log'a yerleşim değişikliği girer. Bu yüzden eşya düğmeleri tek satır ve yana kayıyor, biten eşyanın düğmesi de silik kalıyor.
- **Envanteri `start`'ta saklamaya gerek kalmadı.** `finish` oyuncunun satırını `for update` ile kilitleyip o anki envanterle oynatıyor. Kayıp güncelleme ve aynı eşyayı iki vardiyada harcama böylece kapanıyor.
- **İki dokunuşlu eşya (akıllı makas):** Eşyaya dokunmak yalnızca tarayıcıda bir "seçim" açar. Sonraki makas dokunuşu log'a çevirme olarak değil, `[tick,-2,'smart',makas]` olarak girer. Seçilemeyen makasta (arızalı ya da biri zaten akıllıyken) dokunuş normal çevirmeye döner, oyuncunun dokunuşu boşa gitmez.
- **Sınır:** Yavaşlatma ve vardiyayı yarıda bırakmak sunucuya hiç ulaşmıyor. Yarıda bırakılan vardiyada kullanılan eşya geri gelir, ama o vardiya da prim ya da puan kazandırmaz.

## Bulut oturumunda testler
- Python'daki Playwright, kurulu tarayıcıyla aynı sürüm olmalı: `pip install playwright==1.63.0` (Node'daki sürüm). Yoksa tarayıcıyı bulamıyor.
- Yerel Postgres kapalı geliyor: `service postgresql start`, sonra `postgres` kullanıcısına `pw` şifresi ve `ramp` veritabanı.

## Telefon
- **Taşma:** Pano yalnızca genişliğe göre ölçekleniyordu, yükseklik hesaba katılmıyordu. Şimdi ikisine birden sığıyor (`s=Math.min(w/W,maxH/H)`).
- **Yer kazanmak için:**
  - Vardiya sırasında telefonda sarı başlık gizleniyor.
  - Üst çubuk inceltildi.
  - 360×640'ta panonun alanı yaklaşık iki katına çıktı.
- **Yakınlaşma:**
  - Panoda `touch-action:none` var. İki parmakla iki makasa basmak artık yakınlaştırma sayılmıyor.
  - Sayfada `touch-action:manipulation` var. Çift dokunmayla yakınlaşma yok.
  - Kartlarda iki parmakla büyütme bilerek açık bırakıldı (erişilebilirlik).
- **Kaydırma:** Alta yaslı (`flex-end`) bir menü taştığında üst kısmı kaydırılamıyordu. `justify-content:safe flex-end` ile çözüldü.
- **Sınır:** Yatay telefonda pano küçük kalıyor. Oyun en iyi dikey oynanıyor.

## Kimlik, alan adı, altyapı
- **Ad anahtarı adrese bağlı.** Kullanıcı adının anahtarı `localStorage`'da duruyor ve her alan adının kendi deposu var. Bu yüzden tek adres kullanılıyor (`ramp-airport.yazgames.app`); diğerleri ona yönlenmeli.
- **Vercel:**
  - Proje RunSite takımında, çünkü yeni takım ayrı bir Pro ücreti istiyordu.
  - `yazgames.app` Vercel'den alındı. DNS Vercel'de kalıyor; Cloudflare'i araya koymak önerilmez.
- **Supabase:**
  - Ücretsiz "YAZ Games" organizasyonunda. Pro organizasyonda her proje ayda 10 $.
  - Data API kapalı. Bağlantı Transaction pooler adresiyle.
  - `postgres.js` için iki ayar gerekiyor: adresin sonundaki sorgu ayarları (`supa=` gibi) siliniyor, `prepare:false` veriliyor.
  - Ücretsiz plan 7 gün hiç kullanılmazsa duraklıyor.
- **Bulut çalışma alanı vercel.app'e `curl` ile ulaşamıyor.** Canlıyı yalnızca GET isteğiyle (WebFetch) okuyabiliyor. WebFetch aynı adresi 15 dakika önbellekte tutuyor; adrese bir sorgu ekleyerek bu aşılır.

## Paylaşım
- **Instagram ve WhatsApp hikâyesi** yalnızca telefonda, Web Share ile görsel dosyası paylaşarak oluyor. Bilgisayarda görsel indiriliyor.
- **LinkedIn'in paylaşım linki** yalnızca adres alıyor. Önizleme sayfadaki `og:` etiketlerinden geliyor.

## Hackathon
- **Kural:** Devpost'ta son teslimden sonra gönderi değiştirilemiyor. Jüri 16 Aralık'a kadar değerlendiriyor.
- Reddit sürümü 17 Aralık'a kadar dondurulmuş durumda.

## Metinler (Furkan)
- **Kurul metni yapay zekâ diline çekti.** Founder kurulu LinkedIn postunu 9/10'a çıkarırken metni "Claude dili"ne çevirdi: noktalı virgüller, "X: Y" kalıpları, cilalı kapanışlar. Furkan bunu reddetti.
- **Kural:** Yayımlanacak metin sade ve konuşur gibi yazılır. Kurul yalnızca içerik için kullanılır, metnin dilini o belirlemez.

## 50 havalimanı (Faz 3, 9 Aralık)
- **Yeni seviyeler sona eklenir.** Sunucu `best` tablosunda seviyeyi sıra numarasıyla tutuyor. Araya seviye koymak, sıralamadaki puanları başka havalimanlarına kaydırır.
- **Yeni kural eski vardiyaların rastgele sayılarını değiştirmemeli.** Yeni `rand()` çağrısı yalnızca kural varken yapılıyor (`hasA&&rand()`). Hız çarpanı 1 iken `dt*L.v*1` aynı sonucu veriyor.
- **`DEST` ya da `rand()` çeken her değişiklik bütün vardiyaları değiştirir.** Cidde ve Medine eklenince de, Market'in sürpriz eşyası gelince de öyle oldu. `fixture_run.json` yenilenir, test seed'leri başka arızalara denk gelir.
- **Arıza şansı vardı, artık yok.** Makas, valiz gelmeden 1 saniyeden az önce kilitlenince en iyi oyuncu da o valizi kaybediyordu. Koşuların yaklaşık %0,6'sı, Kahire'de %5'i böyleydi. Adil arıza kuralından (22:08 TSİ) sonra 5000 arızalı koşuda sıfır kayıp kaldı. `test_levels.js` artık her hatayı test hatası sayıyor.
- **"Ulaşabilir" hesabı makas yönüne bakmamalı.** Oyuncu valizi 1,5 saniye içinde başka bir dala çevirebilir. Bu yüzden valizin önündeki bütün alt ağaç en yüksek hızla (1,4 kat) taranıyor.
- **İyi otopilot yolu önceden kurar.** Yalnızca en yakın valize bakan bot, arıza yüzünden eski seviyelerde %1 hata yapıyordu. Her makası ona ilk varacak valize göre çevirince hata yalnızca arıza şansına indi.
- **Otopilot Node'da `vm` ile koşuyor.** `sim.js`'in sonuna küçük bir ifade ekleniyor (`G` için bir getter). Böylece sim.js'e test için yeni bir export eklemek gerekmiyor. 50 seviye 12 saniyede bitiyor.
- **Python Playwright, Node'unkiyle aynı sürüm olmalı.** Yoksa `/opt/pw-browsers` içindeki tarayıcıyı bulamıyor. `pip install playwright==<node sürümü>` ve `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`.
- **Kutsal şehirlerde kızak yok.** Cidde ve Medine'de Noel Baba kızağı ve tipi kullanılmadı, ipuçları sade tutuldu.

## Meydan Okuma ve Co-op Yerel (Faz 4, 9 Aralık)
- **Hayalet rakip için ikinci bir simülasyon gerekmedi.** `sim.js` tek bir global `S` ve `G` kullanıyor, iki vardiya aynı anda koşamaz. Tarayıcı, vardiya başlamadan meydan okuyanın kaydını `replay()` ile bir kez oynatıyor ve her valizden sonra `[tick, puan]` yazıyor. Oynarken o tick'e kadarki son puan gösteriliyor.
  - Bu sırada `fx`'teki bütün olaylar susturuluyor, yoksa hayaletin sesleri, şeritleri ve bitiş kartı ekrana çıkar. Sonra `fx` geri yükleniyor.
  - `replay()` `fx.layout`'u kendisi değiştiriyor ve geri koymuyor. Sunucuda fark etmiyor, tarayıcıda `fx` kopyalanıp geri yüklenmezse pano bozulur.
- **Sürpriz paket `rand()` çektiği için `bare` vardiya başka arızalar üretir.** Arızasız Sinop'ta fark görünmüyor. Test bu yüzden Adana'da: aynı log `bare` olmadan oynatılınca 10 tohumun 10'unda sonuç değişti.
- **Meydan okumanın tohumu herkese açık.** Linki olan herkes aynı vardiyayı istediği kadar deneyebilir ve otopilotla mükemmel bir log hesaplayabilir. Bu yüzden meydan okuma tablosu kariyere hiç dokunmuyor. Sunucu yine her sonucu yeniden oynatıyor ve "gerçek süreden hızlı biten vardiya"yı reddediyor.
- **Önce oyna, sonra ad ver.** Vardiya token'sız başlıyor (`chruns`), yalnızca bitirmek token istiyor. Sunucu token'ı vardiyayı kapatmadan önce kontrol ediyor; ad seçemeyen oyuncu ad alıp aynı vardiyayı yeniden gönderebiliyor.
- **Aynı `id` iki yerde.** Linkle gelen isimsiz oyuncuda ana ekrandaki ad formu ile sonuç kartındaki ad formu aynı anda DOM'daydı. Ad artık gönderilen formun kendi kutusundan okunuyor, form ve kutunun `id`'si yok.
- **`parts/` dosyaları tek bir blokta birleşiyor.** `b.js`'te `board` adlı bir fonksiyon `a.js`'teki pano elemanıyla çakıştı. `build.py`'deki `node --check` bunu yayından önce yakaladı.
- **8 kat hızlı test botu sunucunun süre kontrolüne takılıyor.** `test_modes.py`, `/api/challenge`'a giden bitiş isteğini Playwright'ta yakalayıp önce o vardiyanın başlangıcını veritabanında geri alıyor. Oyunun koduna test için kapı açmak gerekmedi.
- **Kaybetmeyi şansa bırakan test bir gün geçmez.** Co-op'ta oyunun bitişini rastgele dokunuşlarla 5 hak kaybettirerek test etmek bir koşuda tutmadı. Şimdi o vardiyada tek hak bırakılıyor, ilk yanlış valiz oyunu bitiriyor.

## iOS uygulaması (Capacitor, 9 Aralık)
- **Capacitor 9'un komut satırı Node 24 istiyor.** Bulut oturumunda Node 22 var. `npx -y -p node@24 -- node node_modules/@capacitor/cli/bin/capacitor sync ios` ile çalıştırıldı. Mac'e Node 24 LTS kurulmalı.
- **`cap add ios` Linux'ta da çalışıyor.** Xcode projesi, SPM paketi ve `public/` kopyası Mac olmadan üretiliyor. Derleme ve imza yalnızca Mac'te.
- **Paket tohumu ayrı tablo değil, `runs`'ta `pack=true` satırı.** Böylece internetsiz vardiya da internetli vardiyayla aynı `finish` yolundan geçiyor. `started_at` tohumun verildiği an, mevcut "gerçek süreden hızlı" kontrolü telefon saatine bakmadan tohumun yaşını ölçüyor.
- **`finish` tek işlem olmalı.** Yarıda kesilen gönderim geri alınıyor ve tohum tekrar kullanılabiliyor. Bitmiş vardiya ikinci kez gelince 404 alıyor, böylece aynı kayıt iki kez sayılmıyor.
- **İnternetsiz kazanılan sürpriz eşya, kayıt gidince eklenmeli.** `finish` vardiyayı oyuncunun o anki eşyalarıyla yeniden oynatıyor, böylece kazanç var olanın üstüne ekleniyor, üzerine yazmıyor.
- **İnternetli vardiya da kuyruğa giriyor.** Vardiya sonunda bağlantı koparsa kayıt telefonda kalıyor ve sonra gidiyor. Ayrı bir "internetsiz" yol yazmak gerekmedi.
- **Yarıda bırakılan vardiyanın tohumu yakılmalı.** Yoksa oyuncu kötü giden vardiyayı bırakıp aynı tohumu tekrar deneyebilirdi. Tohum telefonda vardiya başlarken harcanıyor ve bir sonraki paket isteğinde sunucuda kapatılıyor.
- **Paket sırası rastgele çıkıyordu.** Aynı anda verilen tohumların zamanı aynı, uuid sırası rastgele. Sıralama `level,started_at` ile yapılıyor.
- **`parts/` tek blokta birleştiği için `page.evaluate` global adları göremiyor.** Testte gereken her şey `window.T` üzerinden açılıyor (`FL`, `t`, `hop`).
- **`hop()` ekranı yarım saniye sonra değiştiriyor.** Testte kart metni hemen okunmamalı, `wait_for_function` ile beklenmeli.
- **Faz 4 paralel indi.** `b.js`, `a.js`, `test_api.js` ve `package.json` çakıştı. `index.html` ve `game.js` elle birleştirilmedi, `build.py` ile yeniden üretildi. Meydan okuma tabloları `players`'a bağlı, silme işlemi onları da kapsamak zorunda kaldı.
- **Bulut oturumu canlı siteye artık hiç ulaşamıyor.** `curl` de WebFetch de `ramp-airport.yazgames.app` adını çözemedi (ENOTFOUND). Yayını GitHub'daki commit durumundan doğrulamak mümkün: `gh api repos/YAZ-Games/ramp-airport/commits/<sha>/status`, "Vercel | success".

## Odalar (Faz 5, 10 Aralık)
- **Realtime'a kütüphanesiz bağlanmak kısa sürdü.** WebSocket adresi `/realtime/v1/websocket?apikey=...&vsn=1.0.0`. Mesajlar `{topic, event, payload, ref, join_ref}`. Önce `phx_join`, cevap gelince `presence` ile `track`. Bağlantı 25 saniyede bir `heartbeat` ister.
- **Geç katılana `presence_state` boş gelebiliyor.** Odadakiler hemen ardından `presence_diff` içinde `joins` olarak geliyor. İkisi tek listede birleştirilmeli, yoksa misafir odayı açanı hiç görmez.
- **Simülasyon ekran yerleşimine bağlı, bu yüzden co-op misafiri iki geometri kullanıyor.** Adımlarken odayı açanınkini (log'daki `[tick,-1,...]`), çizerken kendininkini. Kayan "+10" yazıları bu yüzden nokta değil çıkış numarası tutuyor, yeri çizerken hesaplanıyor.
- **Rakibin yolladığı arıza `rand()` çekmemeli.** Çekseydi havalimanının kendi arızaları ve bütün sonraki olaylar kayardı. Hangi makasın kilitleneceği tick'ten seçiliyor, arıza yine adil arıza kuralına uyuyor.
- **Yarışı erken kazanan log göndermemeli.** `replay()` log bitince vardiyayı dokunuşsuz sonuna kadar oynatıyor. Yarım log haklarını bitirir ve sunucu "ikisi de kaybetti" der.
- **Bitirmiş rakibin odadan çıkması kazanma sayılmamalı.** Önce `end` mesajı geliyor, sonra presence'tan çıkış. Aynı bağlantıda sıra korunuyor, bu yüzden `end` görülmüşse çıkış yok sayılıyor.
- **Oyuna geçiş animasyonu sırasında eski log gidiyordu.** Odayı açan `go` gönderdikten sonra yarım saniye eski vardiyanın log'u yayınlanabiliyordu. Log ancak yeni vardiya başladıktan sonra gönderiliyor (`RM.live`).
- **Bulut oturumunda Supabase'e çıkış izni gerekti.** Ortama `fbiclnctzehljwutfpnf.supabase.co` eklendi. Chromium proxy'yi kendisi kullanmıyor, testte `HTTPS_PROXY` verilmeli, `localhost` hariç.
- **`test_api.js`'teki bir satır kırılgandı.** Ayşe'nin rastgele tohumlu kariyer vardiyası bitmeyince sıralamada yoktu ve test düşüyordu. Artık bitmediyse sıfır bekliyor.
- **Bilinen sınır:** Kanallar herkese açık. Kodu bilen üçüncü biri kanala girip mesaj atabilir, örneğin yarışta sahte arıza yollayabilir. Bu yalnızca oyunu bozar, sunucudaki puanı değiştirmez, çünkü her log yine yeniden oynatılıyor. Gerçek çözüm Supabase'de giriş ve özel kanal ister.

## Hızlı bantlar (11 Aralık)
- **Hız, bandın kendisinde.** `edge.q` yalnızca hızlı bantta var. Adım `dt*L.v*sp*(e.q||1)/e.len`, yani hızlı bandı olmayan seviyede çarpan 1 kalıyor ve eski vardiyalar aynı sonucu veriyor.
- **Bir banttan ötekine geçerken artan yol hıza göre çevrilir.** Yoksa hızlı banttan normal banda geçen valiz bir tick'te fazladan ilerler.
- **Mesafe yerine süre.** Adil arıza ve otopilot, banda kalan yolu `len/q` olarak sayıyor. İkisi de "kim önce varır" sorusunu soruyor, cevabı süre veriyor.
- **Renk seçimi:** Turuncu hızlanma döngüsünün çerçevesi, sarı makaslar, kırmızı arıza. Hızlı bantlara mor kaldı. Mor aynı zamanda uçuş renklerinden biri, karışırsa değiştirilecek.

## Rövanş ve hız sınırı (12 Aralık)
- **postgres.js `bigint`'i metin olarak veriyor.** `players.id` JavaScript'te `'1'`, `Number(x)!==p.id` hep doğru çıktı ve oyuncu kendi meydan okumasına rövanş yapabiliyordu. Karşılaştırmadan önce ikisi de `Number()`.
- **`test_api.js`'in `call()`'u cevabın `code` alanını HTTP durumuyla karıştırıyor.** Oda ve meydan okuma cevaplarında `code` oda kodu. Başarı `run` alanıyla kontrol ediliyor, 429 ise `code` ile.
- **"Aynı anda açık oda" sınırı odanın kapanmasını ister.** Odalar veritabanında hiç kapanmıyordu. Odayı açan vazgeçince `close` gidiyor, tarayıcı kapanırsa oda 10 dakika sonra sayılmıyor.
- **Sınırın bekleme süresi tek sorguda.** Pencere içindeki en yeni N. kaydın zamanı + pencere − şimdi. O kayıt yoksa sınır dolmamış.
- **Sonuç kartının geri sayımı oyun döngüsünde.** Döngü vardiya dışında simülasyonu adımlatmıyor ama `cdTick()` her karede çalışıyor, süre bitince kart düğmesiz yeniden çiziliyor.
- **Düz SHA-256 IP özeti gizlilik sağlamıyor.** IPv4'te 4 milyar adres var, hepsi denenip özet geri çözülebilir. Özet artık gizli anahtarlı HMAC, anahtar yoksa `_db.js` yüklenirken hata veriyor.
- **Temizlik için zamanlanmış iş gerekmedi.** Her açma isteği 7 günden eski IP özetlerini siliyor. İstek gelmezse yeni özet de yazılmıyor.
- **"Açma" sayımı oluşan kayda bakmalı.** İlk sürüm her yeni denemeyi sayıyordu, kaybedip tekrar deneyen oyuncu saatlik hakkını bitiriyordu.

## Görsel kimlik (27 Aralık)
- **Ünlüsü atılmış kısaltma tehlikeli.** Dock'un üç harfli kısaltması müstehcen okunuyordu. İkonlarda artık oyunun adı var, kodlar `api/_code.js`'teki listeden geçiyor.
- **Uçuş listesinin uzunluğu ve sırası değişmemeli.** `DEST` tohumla karılıyor. Uzunluk değişirse aynı tohum başka vardiya verir. Amsterdam bu yüzden silinmedi, yerine Oslo kondu.
- **CSS'te `data:` adresi `test_app.js`'i düşürüyor.** Barkod bu yüzden `linear-gradient` ile çiziliyor.
- **Canvas yazı ölçüsü fonta bağlı.** Yeni font daha dar, kısa telefonda etiketin sayısı taşıyordu. 360×640 her değişiklikte görülmeli.
- **Renk vardiyaya değil koda bağlı.** Renk eskiden zar atılarak seçiliyordu. Artık sabit, ama zar yine atılıyor (`rand()` boşa çağrılıyor), yoksa aynı tohum başka vardiya verirdi. Ana daldaki sürümle 50 seviyede 400 vardiya karşılaştırıldı, hepsi aynı.
- **Valiz, makasın üstünden geçer.** Makas valizin kodunu tam karar anında örtüyordu. Yolu zaten beyaz bant gösteriyor. X-ray'in ve arabanın altından geçmeye devam ediyor.
- **Kare hızı ölçümü:** 390×844, işlemci 6 kat yavaşlatılmış, ekran kartsız. `main` 27 kare, bu dal 37 kare.
- **Eski kayıtlar yeni sürümde aynı sonucu veriyor.** `main` ile bu dalda aynı 300 kayıt yeniden oynatıldı, puanlar aynı. Oslo'nun Amsterdam'ın yerine geçmesi çevrimdışı kayıtları bozmuyor.
- **`test_offline.py` ana sayfaya vardiyayı bitirerek dönmeli.** Yalnızca `intro()` çağrılınca arkada süren vardiya bitip kartını sonraki ekranın üstüne açıyordu.
- **Kart düğmeleri yazısına göre genişlemeli.** `flex:1` dört düğmeyi eşit ve dar yapıp yazıyı kesiyordu, satır da alta geçmiyordu. `flex:1 1 auto` ile sığmayan düğme alt satıra iniyor. Yeni düğme eklenince Türkçe ve İngilizce 360 piksel genişlikte görülmeli.
- **✈ sunucunun değil telefonun bilgisi.** Sunucu "bu puan internetsiz oynandı" diye saklayınca simge hiç gitmiyordu. Artık telefondaki kuyruğa bakılıyor. `best.pack` sütunu veritabanında duruyor ama kullanılmıyor.
- **iPad dik tutulunca geniş ama uzundur.** Yalnız genişliğe bakan kural (`max-width:700px`) onu bilgisayar sanıyordu. Yöne de bakılıyor. Tahta kendi oranını boş yere uyduruyor (`fit`), oranlar sunucunun kabul ettiği sınırlarda kalıyor (`sim.js`, `lay`).

## Geri sayım (30 Aralık)
- **Yeni görünüm eski bir şartı bozdu.** Geri sayım çıkışları görüp hazırlanmak içindi. 27 Aralık'ta kapaktaki etiket geri sayıma dönüşünce panonun ortasını kapladı, İstanbul'da sekiz çıkışın dördü görünmüyordu.
- **Küçültmek çözüm olmadı.** Etiket köşeye çekilince çıkışlar açıldı ama sayı belli olmadı. Üstte duran bir şey ya örtüyor ya küçük kalıyor. Rakam zemine, her şeyin altına boyanınca hem dev hem engelsiz oldu.
- **Şart yalnız belgede durursa unutuluyor.** `test_levels.js` artık rakamın bantlardan önce çizildiğini sınıyor.

## Sabit ekran (31 Aralık)
- **Yan duran telefonda Menü'ye basılmıyordu.** Boş eşya satırı bütün satırı istiyor, tek satırlık üst çubukta göstergeleri üst üste bindirip Menü'nün üstünü kapatıyordu. Eşyalar artık kalan yere sığıyor, sığmayan yana kayıyor.
- **Öbür oyunlarda sayfa vardiya sırasında kayıyordu** (Furkan, iPhone). Burada tahta zaten sığıyordu. Sayfa yine de kilitlendi, Safari'de lastik gibi esnemesin.
- **Basılı tutunca yazı seçiliyordu.** `html`'deki `user-select:none` seçmeyi ve uzun basınca çıkan büyüteci kapatıyor, ad kutusu seçilebiliyor. Bir dokunup hemen basılı tutunca çıkan büyüteç iOS'un kendi hatası, WebKit'te 3 Kasım 2026'da düzeldi. O sürüm gelene kadar tahtada `touchstart` engelleniyor.
- **Pencereler esnemiyor.** Uygulamada ana sayfa zaten esnemez (Capacitor `scrollView.bounces=false`), ama içinde kayan her kutu iOS'ta ayrı bir kaydırıcıdır ve lastik gibi esner. `overscroll-behavior:none` bunu iOS 16'dan beri kapatıyor. Alçak yatay ekranda listede açık kaldı, yoksa listenin sonunda pencere kaymaz.
- **Sonuç ve sıralama penceresi 4 piksel kayıyordu.** En alttaki düğme satırı pencerenin 22 piksellik payına göre taşıyor, telefonda pay 18.
- **`isTextInteractionEnabled` kapatılmaz.** Büyüteci uygulama tarafında kapatır ama ad kutusuna da yazı yazdırmaz.

## Ekran kontrolü (1 Ocak)
- **Yazı, Ayarlar'da ve yan duran telefonda sığmıyordu.** Ana ekranın düğmeleri tek satırlıktır, uzun ad taşar ya da yanındaki değerin altına girer. Yeni bir düğme ya da metin eklenince TR ve EN olarak dar telefonda (375 piksel) ve yan duran telefonda da bakılmalı.
- **Sunucu hata verince sıralama "Yükleniyor…"da kalıyordu.** `fetch` 500 cevabını hata saymaz, `r.ok`'a bakmak gerekir.
