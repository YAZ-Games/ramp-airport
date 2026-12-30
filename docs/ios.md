# iOS uygulaması

Ramp: Airport'un iPhone ve iPad sürümü. Capacitor 9 ile yapıldı. Mac'te derleme ve telefona kurma adımları README'de ("Mac'te derleme ve iPhone'a kurma").

## Kural
**Her yeni özellik hem web'de hem uygulamada çalışır ve çevrimdışı davranışı tanımlıdır.** Aşağıdaki tabloya bir satır eklenir.
- Oyuncu verisi tutan her yeni tablo `api/delete.js`'e ve gizlilik sayfasına (`gizlilik/index.html`) eklenir.

## Tek kaynak
- Uygulama ayrı bir kopya değil. `python3 build.py` aynı `index.html`'i hem web'e (depo kökü, Vercel) hem `www/`'ye yazar. `www/` Capacitor'un `webDir`'i ve git'e girmez.
- `npm run ios` = `python3 build.py` + `npx cap sync ios`. Oyun dosyaları uygulamanın içine kopyalanır, uzaktan yüklenmez.
- `node tools/test_app.js`: `www/index.html` web'deki `index.html` ile bayt bayt aynı mı, fontlar tam mı, sayfa başka sunucudan bir şey yüklüyor mu. Xcode projesindeki kopya (`ios/App/App/public`) varsa o da aynı olmalı.
- Uygulamaya özel her şey `parts/` içinde, küçük bir kontrolle:
  - `location.protocol==='capacitor:'` ise API adresi `https://ramp-airport.yazgames.app/api/`, web'de `/api/` (`parts/b.js`, `API`).
  - Çentik ve ana ekran çubuğu için `env(safe-area-inset-*)` ve `viewport-fit=cover` (`parts/head.html`). Web'de bunlar 0, bir şey değişmez.
- Fontlar `fonts/` içinde (Sofia Sans Condensed ve Sofia Sans Extra Condensed, OFL). Google Fonts kullanılmıyor.
- Kimlik: `app.yazgames.rampairport`, ad "Ramp: Airport", iOS 16 ve üstü, iPhone ve iPad (`TARGETED_DEVICE_FAMILY = "1,2"`).
- iPad: tam ekran, dört yön, bölünmüş ekran. Dik tutunca telefon düzeni büyütülür, yan tutunca bilgisayar düzeni gelir (`orientation:portrait`, `parts/head.html` ve `parts/geo.js`).
- Sürüm 1.0. Her TestFlight yüklemesinde build sayısı (`CURRENT_PROJECT_VERSION`) bir artar.
- İkon `tools/icon.svg`: yeşil zeminde valiz etiketi (`docs/kimlik.md`). 1024 piksele, saydamlık olmadan aktarılır. Açılış ekranı `python3 tools/icons.py` ile çizilir (YAZ Games işareti, Gece zemin), çünkü ardından gelen yükleme ekranı da öyle.
- Durum çubuğu: arkasında oyunun yeşili bir şerit, yazısı açık renk (`Info.plist`).

## Sunucu
- CORS yalnızca `capacitor://localhost` için açık (`api/_db.js`, `api()`). Başka kökene izin yok.
- Uygulama da web ile aynı API'yi ve aynı veritabanını kullanır. Sıralama ortak.
- Can bildirimleri `@capacitor/local-notifications` ile telefonda kurulur (`parts/heart.js`). Oyun açıkken bildirim çıkmaz (`capacitor.config.json`, `presentationOptions`). İzin ilk açılışta değil, can kartındaki düğmeyle istenir.
- Odalar Supabase Realtime'a doğrudan WebSocket ile bağlanır (`parts/room.js`). Realtime `capacitor://localhost` kökeniyle gelen bağlantıyı kabul ediyor (9 Aralık'ta denendi, 101). Uygulama arka plana geçince soket kopabilir, oda o zaman "Bağlantı koptu." der.

## Uçuş paketi (internetsiz sıralama)
- Adı olan oyuncu internetteyken `POST /api/pack` her açık havalimanı ve bir sonraki için 3 tek kullanımlık tohum alır.
  - Tohumu sunucu üretir, oyuncunun anahtarına bağlar, 7 gün geçerlidir. `runs` tablosunda `pack=true` satırı olarak durur.
  - Hangi havalimanlarının açık olduğuna sunucu kendi kayıtlarından karar verir. Tarayıcının söylediğine bakmaz.
  - Yeni tohum oyuncu başına dakikada en fazla bir kez verilir. Stok her havalimanı için 3'ü geçmez.
- Vardiya başında `start` 2 saniyede cevap vermezse sıradaki paket tohumu kullanılır. Tohum o anda telefonda harcanmış sayılır.
  - Yarıda bırakılan vardiyanın tohumu bir sonraki paket isteğinde sunucuda kapatılır (`burn`).
- Biten her vardiya (internetli de) önce telefondaki kuyruğa (`ramp-airport-fly`) girer ve sırayla `finish`'e gönderilir.
  - Sunucu tohumun bu oyuncuya verildiğini, kullanılmadığını ve süresinin geçmediğini kontrol eder, vardiyayı `sim.js` ile yeniden oynatır.
  - Telefonun saatine bakılmaz. Tohumun verildiği andan bu yana geçen süre, simüle edilen süreden kısa olamaz.
  - Cevap gelmezse kayıt kuyrukta kalır. Cevap gelen kayıt (ret dahil) bir daha gönderilmez. Sunucuda `finish` tek işlemdir, aynı kayıt iki kez sayılmaz.
- Puan telefonda beklerken oyuncunun kendi adının yanında sıralamada ✈ görünür. İnternet yoksa yalnız kendi satırı çıkar. Puan sunucuya ulaşınca açık sıralama yenilenir, ✈ kalkar. Bunu başka oyuncular görmez.
- Kod: `parts/net.js` (istemci), `api/pack.js`, `api/finish.js`.

## Çevrimdışı davranış
| Özellik | İnternetsiz |
|---|---|
| Kariyer, adı olan oyuncu | Paket tohumu varsa vardiya sıralamaya sayılır, kayıt internet gelince gider. Tohum yoksa oynanır, sayılmaz. Vardiya başındaki satır bunu söyler. |
| Kariyer, isimsiz | Her zamanki gibi oynanır, sıralamaya sayılmaz. |
| Market | Kapalı ("Market internet ister"). İnternetsiz vardiyada eşya düğmeleri görünmez. |
| Başarılar | "Başarılar internet ister" der. Yıldızlar sunucudaki kayıtlardan sayıldığı için internetsiz vardiya da kayıt gidince sayılır. |
| Giriş hediyesi | Gelmez, internetsiz geçen gün giriş sayılmaz. |
| Sürpriz eşya | İnternetsiz vardiyada kazanılırsa kayıt kabul edilince eşyalara eklenir, var olanların üstüne yazılmaz. |
| Meydan Okuma | Girişte "internet ister" der. |
| Co-op Yerel | Çalışır, sunucu gerekmez. |
| Gerçek Zamanlı Yarış, Co-op Bulut | Girişte "Bu mod internet ister." der. Oyun sırasında bağlantı koparsa yarışçı kendi vardiyasını bitirir ve sonuç HTTP ile gider. Co-op o an biter. |
| Rövanş (Yarış, Meydan Okuma) | Sunucu ister. Yarışta bağlantı koparsa rakip gider ve düğme kaybolur. Meydan Okuma'da istek gitmezse "internet ister" der. |
| Oda ve meydan okuma açma sınırı | Sunucuda sayılır. İnternetsiz zaten açılamaz. Sınır dolunca "Biraz bekle" kartı kalan süreyi sayar, sayaç telefonun saatiyle değil sunucunun verdiği saniyeyle başlar. |
| Günün vardiyası | Başlamak internet ister. Vardiya sırasında bağlantı koparsa puan telefonda bekler ve internet gelince gider, günü ve serisi kaybolmaz. |
| Can | Çalışır, telefonun saatiyle sayar. Bağlanınca sunucunun saatine döner, saati ileri almak can kazandırmaz. Bildirimler telefonda kurulur, internet gerekmez. |
| Sıralama | "Sunucuya ulaşılamadı" der. |
| Ad alma, silme, taşıma | Sunucu ister, "Sunucuya ulaşılamadı" der. |

## Hesap silme (App Store kuralı 5.1.1(v))
- Ayarlar'da "Adımı ve kayıtlarımı sil". Onay ister. Web'de ve uygulamada aynı.
- Silinenler: ad, sıralama puanları, vardiya kayıtları, günün vardiyasındaki kayıtlar, paket tohumları, taşıma kodları, meydan okuma puanları. Oyuncunun açtığı meydan okumalar da tablolarıyla birlikte silinir. Ad yeniden alınabilir.
- `api/delete.js`. Yeni tablo eklenince buraya da eklenir.

## Adı başka cihaza taşıma
- Ayarlar'da "Adımı başka cihaza taşı". Sunucu 8 karakterlik, tek kullanımlık, 10 dakika geçerli bir kod üretir (`api/move.js`, `moves` tablosu).
- Diğer cihazda ad ekranında ya da Ayarlar'da "Kodum var". Kod kullanılınca sunucu yeni bir anahtar üretir, eski cihaz adı bırakır. Gizli anahtar hiçbir zaman ekranda görünmez.

## Gizlilik
- `/gizlilik` (Türkçe ve İngilizce). Hakkında kartından linkli. Uygulama bu sayfayı tarayıcıda açar.
- Veriler Supabase'de, Frankfurt'ta. Sunucu Vercel'de, Frankfurt'ta (`vercel.json`, `fra1`).

## App Store
- `Info.plist`: `ITSAppUsesNonExemptEncryption` false (yalnızca HTTPS), gereken işlemci `arm64`.
- `ios/App/App/PrivacyInfo.xcprivacy`: izleme yok. Toplanan veri User ID ve Gameplay Content, kullanıcıya bağlı, yalnızca uygulamanın çalışması için. App Store Connect'teki gizlilik etiketi bununla aynı olmalı. Capacitor'ın kendi paketi de boş bir gizlilik bildirimi getiriyor.
- Kullanıcı adları herkese açık olduğu için (App Store kuralı 1.2) `api/claim.js` küfür ve hakaret içeren adları `rude` hatasıyla reddeder. Var olan adlara dokunulmadı.
- Gizlilik sayfasında veri sorumlusu ve iletişim adresi (iletisim@yazgames.app) yazıyor. Destek adresi https://yazgames.app.

## Bilinmeyenler ve riskler
- Xcode derlemesi bulut oturumunda yapılamıyor (Linux). İlk derleme Furkan'ın Mac'inde.
- iOS, cihazda yer azalınca web verisini silebilir. O zaman ad ve bekleyen kayıtlar gider. Ad taşıma kodu bunun yedeği değil, önceden alınması gerekir.
- Ücretsiz Apple hesabıyla imza 7 gün geçerli. Ücretli hesap 13 Aralık 2026'da açıldı, TestFlight yapıları 90 gün geçerli.
