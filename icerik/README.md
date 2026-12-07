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
`| tablo |` (hücre içinde dikey çizgi için `\|`), `> 💡 ipucu` ve `> ⚠️ uyarı` kutuları, `---` ayraç. HTML kullanılmaz.
`##` başlıkları sayfanın yanındaki "Bu notta" içindekiler listesine eklenir.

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
