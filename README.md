<img src="logo/airport.png" width="160" alt="Ramp: Airport logo">

# Ramp: Airport

A baggage-hall game by YAZ Games. Bags come off the check-in desks; flip the switches so each one reaches its flight's cart before it leaves. 50 airports, from Sinop to Cairo.

Play: https://ramp-airport.yazgames.app

## Fair leaderboard

Players pick a username and climb a career leaderboard (best score per airport, summed). The browser never reports a score:

1. `POST /api/start` gives a one-time random seed for the shift.
2. The game is deterministic: the seed decides every bag, and the simulation runs in fixed 1/60 s steps. The browser records only the player's taps (and screen-layout changes) with the step they happened on.
3. `POST /api/finish` sends that tap log. The server replays the whole shift with the same code (`parts/sim.js`) and stores the score it gets itself.

A seed works once, a log with taps on switches that don't exist is refused, and a shift can't finish faster than real time. What this can't stop is a bot that actually plays.

Challenges (`POST /api/challenge`) work the same way on a shared seed: anyone with the link plays the challenger's shift, sees their score run live from their recorded taps, and lands on that challenge's own board. A challenge seed is public by design, so its board is for fun, not for the career.

## Layout

- `parts/` source: `sim.js` is the shared simulation (browser and server), the rest is the page.
- `index.html`, `game.js` built by `python3 build.py`. Commit them after changing `parts/`.
- `api/` Vercel functions. They need `POSTGRES_URL` (Supabase sets it); tables are created on first use.
- `tools/` tests and a local server.
- `logo/` the logo as a 1024 px picture, exported from `tools/icon.svg`.

## Run locally

```
npm install
POSTGRES_URL=postgres://user:pass@localhost/ramp npm run dev    # http://localhost:3000
npm test    # builds, then the app, level, replay, API, mode and offline tests (needs Playwright)
```

## Mac'te derleme ve iPhone'a kurma

The iOS app (`ios/`, Capacitor) is the same build as the web game. More in `docs/ios.md`.

**Bir kez**
1. App Store'dan Xcode'u kur. Bir kez aç ve ek bileşenleri kurmasına izin ver.
2. Node 24 LTS kur (nodejs.org). Capacitor 9 daha eskisiyle çalışmaz. `node -v` en az 24 demeli.
3. Depoyu indir ve klasörüne gir:
   ```bash
   git clone https://github.com/YAZ-Games/ramp-airport.git
   ```
   ```bash
   cd ramp-airport
   ```
4. Paketleri kur, oyunu derleyip Xcode projesine kopyala, Xcode'u aç:
   ```bash
   npm install
   ```
   ```bash
   npm run ios
   ```
   ```bash
   npx cap open ios
   ```
5. Xcode'da soldan **App** projesini, sonra **App** hedefini seç. **Signing & Capabilities** sekmesinde **Team** olarak kendi Apple hesabını seç (Personal Team). Hesap yoksa Xcode › Settings › Accounts'tan ekle.
   - Bundle Identifier hata verirse sonuna kendine ait bir ek koy, örneğin `app.yazgames.rampairport.furkan`.
6. iPhone'u kabloyla bağla ve telefonda "Bu bilgisayara güven" de.
7. iPhone'da Geliştirici Modu'nu aç: Ayarlar › Gizlilik ve Güvenlik › Geliştirici Modu (Developer Mode). Telefon yeniden başlar, açılınca "Aç" de.
8. Xcode'da üstteki cihaz listesinden iPhone'u seç ve ▶ (Run) düğmesine bas.
9. İlk açılışta iPhone geliştiriciye güvenilmediğini söyler. Ayarlar › Genel › VPN ve Aygıt Yönetimi (VPN & Device Management) › Apple hesabın › Güven. Sonra Xcode'da tekrar ▶.

**Kablosuz kurulum**
- iPhone kabloyla bağlıyken Xcode › Window › Devices and Simulators'ta iPhone'u seç ve **Connect via network** kutusunu işaretle.
- Sonra kablo gerekmez. Mac ile iPhone aynı Wi-Fi'da olunca iPhone cihaz listesinde görünür, ▶ ile kurulur.

**Güncelleme ya da 7 gün dolunca**
- Ücretsiz hesapla imza 7 gün geçerli, sonra uygulama açılmaz. Güncelleme gelince de aynı adımlar:
  ```bash
  git pull
  ```
  ```bash
  npm run ios
  ```
- Sonra Xcode'da ▶. Uygulamayı silme, üstüne kurulur. Adın, ilerlemen ve bekleyen kayıtların kalır.

**TestFlight'a yükleme**
- Xcode 26 ya da üstü gerekir. Apple daha eskisiyle yapılan yüklemeyi kabul etmiyor.
- Önce `git pull` ve `npm run ios`.
- Xcode'da **App** hedefi › **Signing & Capabilities** › **Team**: ücretli geliştirici hesabının takımı (Personal Team değil). Bundle Identifier `app.yazgames.rampairport` kalır.
- Her yüklemede **General** › **Build** sayısını bir artır. Sürüm (1.0) yalnızca yeni mağaza sürümünde değişir.
- Üstteki cihaz listesinden **Any iOS Device (arm64)** seç, sonra **Product** › **Archive**.
- Arşiv penceresinde **Distribute App** › **App Store Connect** › **Upload**. İşlenince Apple e-posta atar ve yapı TestFlight'ta görünür.

**Çökme kayıtları**
- iPhone'da Ayarlar › Gizlilik ve Güvenlik › Analiz ve İyileştirmeler › Analiz Verileri (Analytics Data). Adı `App-` ile başlayan `.ips` dosyaları.
- Mac'te Xcode › Window › Devices and Simulators › iPhone › View Device Logs.
- Uygulama Xcode'dan çalışırken Xcode'un alt konsolu. Sayfanın kendi hataları için iPhone'da Ayarlar › Safari › İleri Düzey › Web Denetçisi'ni aç, Mac'te Safari › Geliştir › iPhone › Ramp: Airport.

© 2026 YAZ Games. All rights reserved. The code is public to read; it is not open-source licensed.
