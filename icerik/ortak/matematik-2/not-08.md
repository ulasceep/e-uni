# Çok Değişkenli Fonksiyonlar, Limit ve Süreklilik

Bir metal plakadaki sıcaklık T(x, y), bir odadaki basınç P(x, y, z), bir ürünün kârı K(fiyat, reklam) — gerçek hayattaki büyüklükler
çoğu zaman **birden fazla değişkene** bağlıdır. Bu hafta iki ve üç değişkenli fonksiyonların **tanım kümesini**, **seviye eğrilerini**,
**limitini** (ve limitin olmadığını gösterme yollarını) ve **sürekliliği** öğreniyoruz.

## 1. Tanım kümesi ve görüntü

z = f(x, y): ℝ²'nin bir D alt kümesindeki her (x, y)'ye bir gerçel sayı karşılık getirir. Kurallar Matematik I ile aynıdır:
kök içi ≥ 0, payda ≠ 0, logaritma içi > 0.

| Fonksiyon | Tanım kümesi |
|---|---|
| √(9 − x² − y²) | x² + y² ≤ 9 (kapalı disk); görüntü [0, 3] |
| ln(x − y²) | x > y² (parabolün sağı, sınır hariç) |
| √(y − x²)/(x − 1) | y ≥ x² ve x ≠ 1 |
| arcsin(x + y) | −1 ≤ x + y ≤ 1 (iki paralel doğru arası şerit) |
| 1/√(x² + y² + z² − 1) | birim kürenin dışı |

## 2. Grafik, seviye eğrileri ve yüzeyleri

Grafik: z = f(x, y) yüzeyi. **Seviye eğrisi**: f(x, y) = k (haritadaki yükselti eğrileri, hava durumundaki eş basınç eğrileri).

- f = x² + y²: seviye eğrileri merkezli çemberler (k > 0), grafik paraboloit.
- f = √(9 − x² − y²): çemberler, grafik yarım küre.
- f = y − x²: y = x² + k parabolleri.
- f = xy: xy = k hiperbolleri (eyer yüzeyi).
- f = 2x + 3y: paralel doğrular (düzlem).

Üç değişkende **seviye yüzeyi** f(x, y, z) = k: f = x² + y² + z² için iç içe küreler.

Seviye eğrileri sık ise fonksiyon hızlı değişir (dik yamaç).

## 3. Limit

lim (x, y)→(a, b) f(x, y) = L: (x, y), (a, b)'ye **her yoldan** yaklaşırken f, L'ye yaklaşır.

**Polinom ve rasyonel fonksiyonlarda** payda ≠ 0 ise yerine koyma: lim (1, 2) (x²y + 3)/(x + y) = 5/3.
**Sadeleştirme**: lim (2, 2) (x² − y²)/(x − y) = lim (x + y) = 4; lim (1, 1) (x − y)/(√x − √y) = lim (√x + √y) = 2. {{neden: Payı iki kare farkıyla çarpanlarına ayırıp sadeleştir, sonra noktayı yerine koy ¦ Payı kareköklerin iki kare farkı olarak açıp sadeleştir, sonra yerine koy}}

### Limitin olmadığını gösterme (iki yol testi)

Farklı yollardan farklı değerler çıkarsa **limit yoktur**.
- xy/(x² + y²): y = mx ⇒ m/(1 + m²) — m'ye bağlı ⇒ **yok**. {{neden: Orijinden geçen farklı eğimli doğrular boyunca yaklaş ¦ Verilen yolu yerine koyup x karesini sadeleştir ¦ Limit seçilen yola bağlı değiştiğinden limit mevcut değildir}}
- (x² − y²)/(x² + y²): x ekseni (y = 0) ⇒ 1, y ekseni ⇒ −1 ⇒ yok. {{neden:  ¦ x ekseninde limiti al, sonra y eksenini dene ¦ x sıfırken sadeleştirip y ekseni boyunca limiti al ¦ İki yoldaki limitler farklı olduğundan limit mevcut değil}}
- x²y/(x⁴ + y²): her doğru y = mx boyunca 0, ama **y = x² boyunca 1/2** ⇒ yok. {{neden: Doğrular ve parabol boyunca yaklaşarak limitleri karşılaştır ¦ Farklı yollarda farklı değerler çıktığından limit yok}}
  Tüm doğrular boyunca aynı limit çıkması, limitin varlığını **kanıtlamaz**.

### Limitin varlığını gösterme

**Sıkıştırma**: |x²y/(x² + y²)| ≤ |y| (çünkü x² ≤ x² + y²) → 0 ⇒ limit 0. {{neden: Sıkıştırma teoremiyle ifadeyi üstten sınırla ¦ Üst sınır sıfıra gittiğinden limit sıfır çıkar}}

**Kutupsal koordinatlar**: x = r cos θ, y = r sin θ; r → 0 iken ifade θ'dan bağımsız biçimde 0'a gidiyorsa limit 0.
- (x³ + y³)/(x² + y²) = r(cos³θ + sin³θ), |·| ≤ 2r → 0. {{neden: Kutupsal koordinatlara geçip trigonometrik ifadeyi üstten sınırla}}
- xy/√(x² + y²) = r cos θ sin θ → 0. {{neden: Kutupsal dönüşümle r sıfıra giderken limiti al}}
- sin(x² + y²)/(x² + y²) = sin(r²)/r² → 1. {{neden: Kutupsala geçip temel trigonometrik limiti uygula}}
- (x² + y²) ln(x² + y²) = r² ln r² → 0. {{neden: Kutupsal dönüşüm yapıp L'Hôpital kuralıyla limiti al}}

> ⚠️ Kutupsal yöntemde sınır θ'ya bağlı kalmamalıdır: x²y/(x⁴ + y²) kutupsalda r cos²θ sin θ/(r² cos⁴θ + sin²θ) olur; sin θ ≈ 0 iken payda da küçülür, sınırlama yapılamaz.

## 4. Süreklilik

f, (a, b)'de **sürekli** ⇔ lim (x, y)→(a, b) f(x, y) = f(a, b). Polinomlar, rasyonel fonksiyonlar (tanım kümelerinde), sürekli
fonksiyonların toplamı, çarpımı ve bileşkesi süreklidir (e^(xy), sin(x² + y), ln(1 + x² + y²)).

**Parçalı tanımlı örnekler** (f(0, 0) = 0):
- f = xy/(x² + y²): limit yok ⇒ (0, 0)'da **süreksiz**. {{neden: Farklı yollardan yaklaşınca limitin olmadığını gör ¦ Limit olmadığı için süreklilik koşulu bozulur}}
- f = x²y²/(x² + y²): kutupsalda r² cos²θ sin²θ → 0 = f(0, 0) ⇒ **sürekli**. {{neden: Kutupsal koordinatlarla limitin fonksiyon değerine eşitliğini göster ¦ Limit fonksiyon değerine eşit olduğundan süreklidir}}
- f = 3x²y/(x² + y²): |f| ≤ 3|y| → 0 ⇒ sürekli. {{neden: Sıkıştırma teoremiyle orijindeki limitin sıfır olduğunu göster ¦ Limit fonksiyon değerine eşit olduğundan süreklidir}}

## Sınavda nasıl çıkar?

- Tanım kümesini bulma ve çizme; seviye eğrilerini çizme.
- Limit hesabı: yerine koyma, sadeleştirme, sıkıştırma, kutupsal koordinat.
- İki yol testiyle limitin olmadığını gösterme (doğrular ve eğriler).
- Parçalı fonksiyonların sürekliliği.
