# Ramp: Airport — yol haritası (Kış Yaması)

Furkan'ın 9 Aralık 2026 listesinin planı. Bu güncellemenin adı **Kış Yaması**. Biten maddeyi işaretle, yayın saatini (TSİ) yaz.

**Sıra (Furkan):** Önce düzeltmeler (Faz 1, 2, 3), sonra multiplayer (Faz 4, 5).
**Nerede:** Claude Code bulut oturumlarında, bu depo üzerinde.

## Faz 1: küçük düzeltmeler (yayında, 9 Aralık)
- [x] Her vardiya başında 3-2-1 geri sayım.
  - Geri sayım boyunca pano görünür. Makaslar, Yavaşlat ve saat kilitlidir.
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

## Faz 2: Market
- **Nerede:** Vardiya sonu kartında bir "Market" düğmesi. Ana menüden de açılabilir.
- **Para:** Ayrı bir **prim** bakiyesi.
  - Bitirilen her vardiyanın puanı kadar prim eklenir.
  - Satın alma primden düşer.
  - Kariyer puanı ve sıralama hiç düşmez.
- **Sıralama (Furkan'ın kararı):** Eşya kullanılan vardiyalar kariyer sıralamasına sayılmaz. Prim yine kazanılır.
- **Yetmeyen eşya:** Silik görünür ve satın alınamaz.
- **Taşınma:** Satın alınan eşyalar sonraki vardiyalara taşınır. Adetli eşya, adedi bitince tükenir.
- **Hile koruması:**
  - Bakiye ve envanter sunucuda tutulur.
  - `start` vardiyaya götürülen eşyaları kaydeder.
  - Eşya kullanımları log'a olay olarak girer, `replay()` bunları aynı tick'te uygular.
  - Yavaşlatma simülasyonu etkilemez; yalnızca gerçek zamanı uzatır.
- **İsimsiz oyuncular:** Market yalnızca kendi tarayıcılarında çalışır. Zaten sıralamaya girmiyorlar.
- **Sürpriz eşya (Furkan, 9 Aralık 21:28):** Bir vardiyada art arda 10 valiz doğru gidince sürpriz bir eşya kazanılır. 20'de, 30'da da kazanılır.
  - Eşya, market listesinden simülasyonun kendi `rand()`'ıyla seçilir. Böylece sunucu aynı eşyayı aynı anda yeniden üretir.
  - Kazanılan eşya o vardiyada hemen kullanılabilir. Kullanılmayan eşya envantere geçer. Sunucu bunu `finish`'te vardiyayı yeniden oynatarak bulur; tarayıcının söylediğine güvenmez.
  - Kullanılırsa o vardiya, satın alınan eşyalar gibi sıralamaya sayılmaz. Kullanılmazsa sayılır.
  - Kazanılınca ekranda kısa bir "Sürpriz!" bildirimi çıkar ve bir ses çalar.
  - Meydan Okuma, Yarış ve Co-op'ta eşyalar kapalı olduğu için sürpriz de yok.
- **Eşyalar (fiyatları oturum dengeler):**
  - **Yavaşlatma hakkı:** +1 hak.
  - **Yavaşlatma süresi uzatma:** 5 saniyeden 8 saniyeye.
  - **Hızlı makas tamiri:** 3 adet. Arızalı makas anında düzelir.
  - **X-ray bozma:** Belli bir süre boyunca hiçbir valiz şüpheli işaretlenmez. Hepsi kontrolsüz geçer.
  - **Ekstra hak:** +1 can.
  - **Kombo sigortası:** Bir yanlış valiz çarpanı sıfırlamaz.
  - **Akıllı makas:** Bir makas 15 saniye boyunca gelen valize göre kendini doğru yöne çevirir.
  - **Kontuar molası:** Kontuarlar 10 saniye valiz göndermez.
  - Elenenler:
    - Etiket okuyucu: Okunmayan etiketleri X-ray zaten ilk makastan önce okuyor.
    - Kalkış erteleme: Doğru gönderilen valiz zaten her zaman uçağına yetişiyor.

## Faz 3: 30 yeni havalimanı
- **Toplam:** 50 havalimanı.
- **Rota:** Dünya turu Tokyo'dan sonra devam eder: Asya, Okyanusya, Amerika, Afrika. Araya Türkiye'den havalimanları da girebilir.
- **Kış:** Hediye ve kızak kuralı yeni seviyelerde de kullanılır.
- **Zorluk:** Yavaş yavaş artar. Mevcut kuralların daha zor karışımlarına 2–3 yeni kural eklenir. Kurallar market eşyalarıyla dengelenir.
- **Çözülebilirlik:** Otomatik bir test (otopilot) her seviyenin iki yerleşimde de hatasız bitirilebildiğini doğrular.
- **20'ye göre yazılmış yerler güncellenecek:**
  - paylaşım görselinin ızgarası (şu an 5×4),
  - "/20" ve "/60" metinleri,
  - `meta description`,
  - seviye listesi ekranı.

## Faz 4: Mod seçimi, Meydan Okuma, Co-op Yerel
- **Mod seçimi:** Ana menüde "Oyna" altında Kariyer, Meydan Okuma, Gerçek Zamanlı Yarış, Co-op Yerel, Co-op Bulut.
- **Meydan Okuma:**
  - Bütün seviyeler açık. Meydan okuma sayısı sınırsız.
  - Oyuncu istediği seviyede oynar ve link paylaşır. Linkle gelen kişi aynı tohumla aynı vardiyayı oynar.
  - Sonuç tablosu meydan okuma başına tutulur.
  - Oynarken meydan okuyanın puanı onun gerçek hamleleriyle canlı akar (hayalet rakip).
  - Market eşyaları kapalı. Kariyer sıralamasına sayılmaz.
  - Linkle gelen kişi önce oynar, adını sonra verir.
- **Co-op Yerel:** (Furkan'ın ilk tarifi; Co-op Bulut gibi "bir o bir o" yapılıp yapılmayacağı soruldu)
  - Aynı cihazda sırayla oynanır. 1. oyuncu vardiyayı oynar, sonra 2. oyuncu aynı vardiyayı oynar, sonra sıradaki havalimanına geçilir.
  - Puanlar ayrı toplanır. Biri bir vardiyada bütün haklarını kaybedince oyun biter.
  - Bitişte iki puan, "Yeniden yarış" ve "Ana menüye dön" çıkar.
  - Sıralamaya sayılmaz.

## Faz 5: Odalar, Gerçek Zamanlı Yarış, Co-op Bulut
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

## Sezon 1
Faz 2 ve 3 bitince sıralama sıfırlanır ve "Sezon 1" başlar. Sıfırlama Supabase SQL Editor'da yapılır:
`truncate table best, runs, players restart identity;` (market tabloları da eklenir)
