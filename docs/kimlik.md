# Ramp serisi: görsel kimlik (Valiz etiketi)

Furkan 27 Aralık 2026'da seçti. Fikir tek cümle: **her oyun, o işte gerçekten kullanılan bir belgeye benzer.** Airport valiz etiketi, Port konteyner kapısı. Ekrandaki her şey o belgenin üstüne basılmış gibi durur.

## Oyunların kâğıdı
Her oyunun tek bir zemin rengi ve tek bir belgesi var. Yeni oyun başka bir oyunun zeminini kullanmaz.

| Oyun | Belge | Zemin | Üstündeki yazı |
|---|---|---|---|
| Airport | valiz etiketi | `#0B7A55` yeşil | beyaz |
| Port | konteyner kapısı | `#F2672A` turuncu | siyah |
| Gate | biniş kartı | `#2247C9` mavi | beyaz |
| Dock | palet etiketi | `#74C6F0` açık mavi | siyah |
| Tower | uçuş şeridi | `#FFB000` kehribar | siyah |
| Hub | koli etiketi | `#FF9EB5` pembe | siyah |

## Ortak renkler
| Renk | Değer | Nerede |
|---|---|---|
| Mürekkep | `#17171A` | yazı, makas, düğme, vinç |
| Kâğıt | `#FFFFFF` | bant, HUD, kart |
| Uyarı kırmızısı | `#E4382B` | arıza, tehlikeli yük, kaybedilen |
| Fosforlu | `#D9F06B` | sıradaki, kazanılan puan, üstüne gelinen düğme |
| Gri | `#5B6068` | uçuşu olmayan özel yükler |
| Mor bant | `#5E4A8C` | hızlı bandın kenarı. Furkan'ın kararı (13 Aralık), değişmez |

Uçuş renkleri (Airport, `COLS`): `#E4382B` `#2247C9` `#FFB000` `#D9F06B` `#6B1F5C` `#FF9EB5` `#74C6F0` `#17171A`. Her rengin bir delik biçimi var, renk tek başına bilgi taşımaz. Yazı rengini `inkOn()` seçer. Yeni renk eklenirse kırmızı-yeşil renk körlüğünde ayrışması ölçülür (bugün en yakın çift pembe ile açık mavi).

**Her kodun rengi sabittir** (`TINT`, `parts/sim.js`). İstanbul her vardiyada mavi, Antalya her vardiyada fosforlu. Yeni kod eklenince bir gruba yazılır, Airport'ta `tools/test_codes.js` eksik ya da çift yazılanı yakalar. Port'ta renk aynı zamanda boşaltma sırasıdır: sarı, siyah, mavi.

## Yazı
- **Sofia Sans Extra Condensed 900:** kodlar, başlıklar, düğmeler. Kod her zaman ekrandaki en büyük yazıdır.
- **Sofia Sans Condensed 400 ve 700:** açıklamalar.
- İkisi de SIL OFL, `fonts/` içinde. Başka sunucudan font yüklenmez.

## Kodlar ve kısaltmalar
- **Oyun adı kısaltılmaz.** İkonda adın tamamı yazar: AIRPORT için AIR, sonra PORT, GATE, DOCK, TOWER, HUB. Ünlüsü atılmış kısaltma kullanılmaz, Türkçede ve İngilizcede kötü okunabiliyor (Furkan, 27 Aralık: Dock'un kısaltması müstehcen duruyordu).
- **Ekranda görünen her kod önce okunur.** Yasaklı liste Airport deposunda `api/_code.js`, sınaması `tools/test_codes.js`. Rastgele üretilen oda, meydan okuma ve taşıma kodları da aynı listeden geçer.
- Amsterdam'ın gerçek kodu AMS Türkçede kötü okunduğu için kullanılmaz: uçuşlarda yerine Oslo (OSL), seviye listesinde Schiphol'ün kısaltması SPL var.

## Biçim
- Barkod tek süs: düğmenin sağında, HUD'un altında, kart başlığının altında, bantta. Çubuk genişlikleri `BW` dizisinden gelir.
- Köşeler düğmede 10, kartta 18 piksel. Gölge ve renk geçişi yok, yalnızca düz renk.
- Ana sayfada oyunun belgesi ekranın yarısını kaplar ve hafifçe sallanır. `prefers-reduced-motion` açıksa durur.
- Liste kutuları da birer etiket: üstte renkli bantta kod, altta sıra, ad ve yıldızlar.
- Menü satırları da etiket: solda ad, sağda barkod. Ayarlarda barkodun yerini o anki değer alır.
- "Nasıl oynanır"da her kuralın solunda oyundaki hâlinin küçük bir resmi durur.
- İkon: zemin rengi, belgenin kendisi, üstünde oyunun adı. Kaynağı `tools/icon.svg`, 1024 piksel, saydamlık yok.
- **Başla'ya basınca kapaktaki belge panoya iner:** okuyucu çizgi geçer, kod seviyenin koduna döner, geri kalan her şey düşer, belge panonun ortasına gelir ve ilk yükün yerine küçülerek iner. Ortadaki yeri `labelAt()`, hareketi `fromHome()`, panodaki hâli `dropTag()`. `prefers-reduced-motion` açıksa hareket yok.
- **Geri sayım zemine dev rakamla boyanır, hiçbir çıkışı, makası ya da bandı örtmez** (Furkan'ın iki şartı: çıkışlar görünsün, sayı uzaktan belli olsun). O saniyeler çıkışları görüp makasları planlamak için var, bu yüzden her şey rakamın üstüne çizilir. Rengi `#66B780`: zeminden de beyaz banttan da en az 2:1 ayrılır. Airport'ta sırayı `tools/test_levels.js` sınar.
- Geri sayım bitince oyun zemininde seviyenin kodu dev harflerle, zeminden bir ton açık boyanır.
- Yükleme ekranı YAZ Games'in kendi ekranı olarak kalır, oyunun renklerine boyanmaz.
