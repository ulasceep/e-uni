# İçerik Klasörü

Derslerin müfredatı ve soru havuzu burada, **okunabilir metin dosyaları** olarak durur.
Bir dosyayı düzelttikten sonra:

```bash
npm run icerik:kontrol   # hataları gösterir, veritabanına dokunmaz
npm run icerik:yukle     # doğrular ve veritabanına yükler (DATABASE_URL gerekli)
```

## Klasör yapısı

```
icerik/
  ortak/matematik-1/          ← birden çok bölümde aynı olan ders
    ders.json
    hafta-01.md … hafta-14.md
  bilgisayar/bilgisayar-muhendisligine-giris/
    ders.json
    hafta-01.md … hafta-14.md
```

`ders.json`: hangi derslere uygulanacağı (`dersler`) ve 14 haftalık müfredat.
Ortak derslerde (`icerik/ortak/`) `dersler` listesine ya da `"ortak"` alanına göre bölüm dersleri belirlenir.
İçerik veritabanına **bir kez** yazılır (`ortak-<klasör>`); bütün bölümler bu tek kopyayı okur.
Hangi bölüm dersinin hangi ortak içeriği okuduğu `src/lib/ortakIcerik.json` dosyasındadır;
`npm run build` öncesinde kendiliğinden yenilenir (elle: `node scripts/icerik/ortak-harita.mjs`).

### Sistemde olmayan yeni bir ders

Ders kimliği sitede tanımlı değilse `tanim` eklenir; yükleme sırasında ders kendiliğinden oluşturulur:

```json
{
  "dersler": ["bilgisayar-bilgisayar-aglari"],
  "tanim": { "bolum": "bilgisayar", "kod": "BIL305", "ad": "Bilgisayar Ağları", "sinif": 3, "donem": "Güz" },
  "mufredat": [ … 14 hafta … ]
}
```

Bölüm kimlikleri: `bilgisayar`, `elektrik-elektronik`, `makine`, `endustri`, `insaat`.

### Haftalık ders notu (`not-XX.md`)

Her haftanın konu anlatımı `not-01.md` … `not-14.md` dosyalarına Markdown olarak yazılır (isteğe bağlı).
Desteklenenler: `#`/`##`/`###` başlıklar, **kalın**, *italik*, `kod`, ``` kod blokları, `-` ve `1.` listeler,
`| tablo |` (hücre içinde dikey çizgi için `\|`), `> 💡 ipucu` ve `> ⚠️ uyarı` kutuları, `---` ayraç ve ```` ```tahta ```` (adım adım çözüm, aşağıda). HTML kullanılmaz.
`##` başlıkları sayfanın yanındaki "Bu notta" içindekiler listesine eklenir.

### Görsel eklemek

````
```sekil biyomekanik/h07-ritim.svg 600x420 | Kolun yükselmesinde iki eklemin payı.
Görseli göremeyen öğrenci için en az bir cümlelik anlatım.
kaynak: Çizim: Ad, Lisans | https://…
```
````

Dosya `public/sekil/not/` altında durur; ölçü SVG'nin `viewBox`'ı ile aynıdır, yazılar genişliğin en az %3'ü boyundadır (telefonda okunsun).
Kâğıt iki temada da beyazdır. `kaynak` satırı yalnızca başkasının çizimi kullanılınca yazılır. `npm run icerik:denetle` eksikleri gösterir.

### Formül ve çözüm yazımı (zorunlu)

Formüller düz metin olarak yazılır (`(1 + y²)/(1 + x²)`, `√(x² + 4)`, `e^{x²/2}`, `∫₀¹ x dx`, `[1 2; 3 4]`); site bunları kesir, kök,
üs ve matris olarak kendisi çizer. **Birden çok adımı olan hiçbir çözüm tek paragrafa sıkıştırılmaz**; beyaz tahta bloğuyla yazılır:

````
```tahta Örnek 1
Soru :: y' = xy
Değişkenleri ayır: y'ler solda, x'ler sağda :: dy/y = x dx
İki tarafın integralini al :: ln|y| = x²/2 + C₁
Sonuç: iki tarafı e'nin üssü yap :: y = Ce^{x²/2}
y = 0 da çözümdür; C = 0 yazınca bu formülden çıkar.
```
````

- Her satır tek adımdır: `ne yapıldığı ve nedeni :: formül`. Adım atlanmaz; öğrenci bir satırdan ötekine nasıl geçildiğini görmelidir.
- `Soru ::` verilen denklem ya da veriler, `Sonuç ::` vurgulanan son satırdır. `::` olmayan satır düz açıklamadır.
- Pay ya da payda birden çok terimse parantez kullanılır: `1/(2x)`. `1/2x` ve `sin x/2` belirsizdir, yazılmaz.
- `{{neden: 1. adım ¦ 2. adım}}`: tahta bloğu dışındaki işlemlerin (paragraf, liste maddesi, `=` ve `>` satırları) adım açıklamalarıdır; metnin
  en sonunda durur, site her birini kendi adımının üstüne yazar. Elle sayılmaz: `node --no-warnings scripts/neon/neden.mjs 4 <dosya>` ekler.
  Sayısı adım sayısını tutmazsa hiçbiri görünmez; `npm run icerik:denetle` uyuşmayanları (ve bozuk tablo, italiğe dönen kod gibi hataları) gösterir.
- Her soru tek başına çözülebilir yazılır: sınav soruları karışık seçtiği için "yukarıdaki", "önceki sorudaki" denmez, veri köke yazılır. Kod, `=` altında bile kod bloğuna girer.
  Metni sonradan değiştirirseniz bu bölümü silip komutu yeniden çalıştırın (adım sayısı tutmazsa açıklamalar gösterilmez, test de uyarır).
- `{{neden: -}}`: bakıldı, metin kendini zaten açıklıyor demektir; ekranda görünmez.
- Tahta aydınlık temada beyaz zemin siyah yazı, karanlık temada siyah zemin beyaz yazıdır; renk yazılmaz, site ayarlar.
- Tek kısa formül cümle içinde kalabilir. Soru açıklaması (`>`) ve örnek cevapta (`=`) adımlar ` ⇒ ` ile ayrılır; site bunları alt alta dizer.

### Kısmi yayın (bazı haftaları hazır ders)

Normalde 14 haftanın tamamı (her zorlukta 8 soru) hazır olmayan ders yüklenmez. `ders.json`'a `"kismi": true` eklenirse
müfredatın tamamı ve **soruları hazır olan haftalar** yayınlanır; diğer haftalar öğrenciye "Sorular yakında" olarak görünür,
testte seçilemez ve çalışma planında yalnızca konu görevi olarak yer alır. Haftalar tamamlandıkça dosyaları ekleyip
tekrar "İçeriği eşitle"ye basmak yeterlidir.

### Haftaya video eklemek (isteğe bağlı)

Müfredatta herhangi bir haftaya `videolar` listesi eklenebilir. YouTube (liste dışı olabilir), Google Drive
(paylaşım: "bağlantıya sahip olan herkes"), Vimeo veya doğrudan .mp4 adresi desteklenir:

```json
{ "hafta": 3, "baslik": "…", "altKonular": […], "ogrenmeHedefleri": […],
  "videolar": [{ "baslik": "Bağlı listeler · konu anlatımı", "url": "https://youtu.be/XXXXXXXX" }] }
```

### Siteye yükleme

Dosyalar GitHub'a gönderildikten sonra Vercel siteyi yeniden yayınlar. Ardından **Yönetim → İçerik → İçeriği eşitle**
düğmesi tamamlanmış (hatasız, 14 haftası dolu) dersleri veritabanına yazar. Yarım dersler atlanır ve nedeni gösterilir.

## Soru dosyası (`hafta-XX.md`)

Her hafta üç bölümden oluşur: `## kolay`, `## orta`, `## zor` (her birinde hedef 8 soru). Tamamlanmış her derste toplam en az 30 klasik soru bulunmalıdır.
Her soru `? tip` satırıyla başlar.

```
# 4. Hafta: Yığın (Stack)

## kolay

? coktan
Yığın veri yapısı hangi prensiple çalışır?
- FIFO (ilk giren ilk çıkar)
* LIFO (son giren ilk çıkar)
- Öncelik sırası
- Rastgele erişim
- Sıralı erişim
> Yığında son eklenen eleman ilk çıkarılır.

? dy
Yığında ekleme ve çıkarma aynı uçtan yapılır.
= doğru
> Her iki işlem de tepe (top) üzerinden yapılır.

? klasik
Yığının bir dizi ile nasıl gerçekleneceğini açıklayınız.
= Bir dizi ve tepe indeksi tutulur. push: top++ ve dizi[top] = x …
> Taşma (overflow) ve boşluk (underflow) kontrolleri de anlatılmalıdır.
```

Kurallar:
- **Çoktan seçmeli:** tam 5 şık; yanlışlar `-`, doğru olan `*` ile başlar.
- **Doğru/Yanlış:** `= doğru` veya `= yanlış`.
- **Klasik:** `=` ile başlayan satır(lar) örnek cevap ve puanlama ölçütüdür.
- `>` ile başlayan satır(lar) öğrenciye sonuçta gösterilen açıklamadır (zorunlu).
- Soru metninde kod gerekiyorsa üç ters tırnakla (```) blok açılabilir.
- Soruların sırasını değiştirmek soru kimliklerini değiştirir; düzeltme yaparken yerinde düzeltin.
