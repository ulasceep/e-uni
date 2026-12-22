# Ekstremum Problemleri ve Lagrange Çarpanları

Mühendislikte ve ekonomide sürekli sorulan soru: **en iyisi hangisi?** En az malzemeyle en büyük hacim, en düşük maliyetle en yüksek
üretim… Bu hafta iki değişkenli fonksiyonların **kritik noktalarını**, **ikinci türev (Hessian) testini**, kapalı ve sınırlı bölgelerde
**mutlak ekstremumları** ve kısıtlı optimizasyon için **Lagrange çarpanları** yöntemini öğreniyoruz.

## 1. Yerel ekstremum ve kritik noktalar

f, (a, b)'de yerel ekstremuma sahip ve kısmi türevleri varsa **f_x(a, b) = f_y(a, b) = 0** (yani ∇f = 0).
**Kritik nokta**: ∇f = 0 olan veya kısmi türevlerin olmadığı nokta. Her kritik nokta ekstremum değildir: **eyer noktası**.

## 2. İkinci türev testi

Kritik noktada **D = f_xx f_yy − (f_xy)²** (Hessian determinantı):

| D | f_xx | Sonuç |
|---|---|---|
| > 0 | > 0 | Yerel minimum |
| > 0 | < 0 | Yerel maksimum |
| < 0 | — | Eyer noktası |
| = 0 | — | Test sonuç vermez |

**Örnek**: f = x³ + y³ − 3xy. f_x = 3x² − 3y = 0, f_y = 3y² − 3x = 0 ⇒ y = x² ve x = y² ⇒ x⁴ = x ⇒ (0, 0), (1, 1).
f_xx = 6x, f_yy = 6y, f_xy = −3. {{neden:  ¦ Kritik noktalar için birinci kısmi türevleri sıfıra eşitle ¦ Her iki denklemden birer değişkeni yalnız bırak ¦ İlk eşitliği ikincide yerine koyarak tek değişkenli denklem elde et ¦ Denklemin köklerini bulup karşılık gelen y değerleriyle kritik noktaları yaz ¦ İkinci türev testi için ikinci mertebeden kısmi türevleri al}}
- (0, 0): D = 0 − 9 = −9 < 0 ⇒ **eyer**. {{neden: Kritik noktada diskriminant değerini ikinci türevlerden oluştur ¦ Diskriminant negatif olduğundan nokta eyer noktasıdır}}
- (1, 1): D = 36 − 9 = 27 > 0, f_xx = 6 > 0 ⇒ **yerel minimum**, f = −1. {{neden: Diskriminantı ve f_xx işaretini bu noktada değerlendir ¦ Diskriminant ve f_xx pozitif olduğundan yerel minimum çıkar}}

**Örnek**: f = x⁴ + y⁴ − 4xy + 1 ⇒ (0, 0) eyer; (1, 1) ve (−1, −1) yerel minimum (f = −1). {{neden:  ¦ Kritik noktaları belirleyip ikinci türev testiyle sınıflandır}}

**Örnek**: f = xy(1 − x − y) ⇒ (0, 0), (1, 0), (0, 1) eyer; (1/3, 1/3) yerel maksimum (f = 1/27). {{neden:  ¦ Kısmi türevleri sıfırlayıp kritik noktaları ikinci türev testiyle sınıflandır}}

## 3. Mutlak ekstremum (kapalı ve sınırlı bölge)

**Ekstremum değer teoremi**: sürekli f, kapalı ve sınırlı D bölgesinde mutlak maksimum ve minimum alır.

**Yöntem**:
1. D'nin **içindeki** kritik noktalarda f'yi hesapla.
2. **Sınır** üzerinde f'yi tek değişkene indirip (veya Lagrange ile) ekstremumları bul; köşeleri unutma.
3. En büyük değer mutlak maksimum, en küçüğü mutlak minimum.

**Örnek**: f = x² − 2xy + 2y, D = [0, 3] × [0, 2].
İç: (1, 1), f = 1. Sınırlar: y = 0 ⇒ x² ∈ [0, 9]; x = 3 ⇒ 9 − 4y ∈ [1, 9]; y = 2 ⇒ (x − 2)² ∈ [0, 4]; x = 0 ⇒ 2y ∈ [0, 4].
⇒ **Maksimum 9** (3, 0)'da; **minimum 0** (0, 0) ve (2, 2)'de. {{neden:  ¦ Birinci kısmi türevleri sıfırlayarak iç kritik noktayı ve değerini bul ¦  ¦ Alt kenarda fonksiyonun değer aralığını bul, sonra sağ kenara geç ¦ Sağ kenardaki doğrusal fonksiyonun aralığını bul, sonra üst kenara geç ¦ Üst kenarda tam kareye tamamlayıp aralığı bul, sonra sol kenara geç ¦ Sol kenarda fonksiyonun alabileceği değer aralığını belirle ¦ İç nokta ve tüm sınır değerlerini karşılaştırarak mutlak ekstremumları seç}}

**Örnek (disk)**: f = x² + y² − 2x, x² + y² ≤ 4. İç: (1, 0), f = −1. Sınır x = 2cos t, y = 2 sin t: f = 4 − 4 cos t ∈ [0, 8].
⇒ maksimum 8 (−2, 0)'da, minimum −1 (1, 0)'da. {{neden:  ¦ Kısmi türevleri sıfırlayarak diskin içindeki kritik noktayı bul ¦ Çember sınırını parametrize edip fonksiyonda yerine koyarak değer aralığını bul ¦ İç nokta ve sınır değerlerini karşılaştırarak mutlak ekstremumları belirle}}

## 4. Lagrange çarpanları

g(x, y) = k kısıtı altında f'nin ekstremumları: **∇f = λ∇g** ve **g = k** denklemleri çözülür.
Geometrik anlam: ekstremum noktasında f'nin seviye eğrisi kısıt eğrisine **teğettir** (gradyanlar paraleldir).

**Örnek**: x² + y² = 8 çemberinde f = xy. y = 2λx, x = 2λy ⇒ x² = y² ⇒ (±2, ±2).
f(2, 2) = f(−2, −2) = **4 (maks.)**, f(2, −2) = f(−2, 2) = **−4 (min.)**. {{neden:  ¦ Lagrange çarpanı koşuluyla gradyanları orantılı olarak eşitle ¦ İki denklemden λ çarpanını yok et ¦ Elde edilen bağıntıyı çember kısıtında yerine koy ¦ Aday noktalarda fonksiyonu değerlendirip maksimum ve minimumu seç}}

**Örnek (üç değişken)**: x + 2y + 3z = 14 düzleminde orijine en yakın nokta: f = x² + y² + z², 2x = λ, 2y = 2λ, 2z = 3λ
⇒ (x, y, z) = (λ/2, λ, 3λ/2), 14 = 7λ ⇒ λ = 2 ⇒ **(1, 2, 3)**, uzaklık √14 (nokta–düzlem formülüyle aynı). {{neden: Uzaklığın karesini amaç fonksiyonu seçip Lagrange çarpanı denklemlerini yaz ¦ Değişkenleri λ cinsinden yazıp kısıt düzleminde yerine koy ¦ Tek değişkenli doğrusal denklemden λ değerini çöz ¦ Bulunan λ ile koordinatları yazıp noktanın orijine uzaklığını bul}}

**Örnek (kutu)**: üstü açık kutunun yüzey alanı xy + 2xz + 2yz = 12 m² iken en büyük hacim V = xyz: çözüm **x = y = 2, z = 1, V = 4 m³**.

**İki kısıt**: ∇f = λ∇g + μ∇h, g = k₁, h = k₂. {{neden: İki kısıt için iki çarpanlı Lagrange sistemini kur}}

> ⚠️ Lagrange yöntemi yalnızca aday noktaları verir; maksimum mu minimum mu olduğu, adaylardaki f değerleri karşılaştırılarak (kısıt kümesi kapalı ve sınırlıysa) belirlenir.

## Sınavda nasıl çıkar?

- Kritik noktaları bulup ikinci türev testiyle sınıflandırma (yerel min/maks, eyer).
- Dikdörtgen, üçgen veya disk bölgede mutlak ekstremum.
- Lagrange ile kısıtlı ekstremum: çember/elips üzerinde, düzleme en yakın nokta, en büyük hacimli kutu.
- Uygulama: maliyet, kâr, malzeme optimizasyonu.
