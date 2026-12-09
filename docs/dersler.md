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
