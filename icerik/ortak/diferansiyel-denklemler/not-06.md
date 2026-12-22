# Bernoulli, Riccati ve Clairaut Denklemleri

Doğrusal olmayan bazı birinci mertebe denklemler uygun bir dönüşümle doğrusal denkleme indirgenebilir. Bu hafta üç önemli türü
öğreniyoruz: **Bernoulli** (v = y¹⁻ⁿ ile doğrusala), **Riccati** (bir özel çözüm biliniyorsa doğrusala) ve **Clairaut** (genel çözüm doğru
ailesi, tekil çözüm zarf). Vizelerde Bernoulli neredeyse her zaman, Riccati ve Clairaut sıkça çıkar.

## 1. Bernoulli denklemi

**y' + P(x)y = Q(x)yⁿ** (n ≠ 0, 1; n = 0 veya 1 ise zaten doğrusaldır).

**Yöntem**:
1. yⁿ'e böl: y⁻ⁿy' + P y¹⁻ⁿ = Q.
2. **v = y¹⁻ⁿ** ⇒ v' = (1 − n)y⁻ⁿy'. {{neden: Bernoulli dönüşümünü tanımla ¦ Dönüşümün x'e göre türevini zincir kuralıyla al}}
3. Doğrusal denklem: **v' + (1 − n)P v = (1 − n)Q**.
4. Çöz, sonra y = v^{1/(1−n)}.
5. n > 0 ise **y = 0** da çözümdür (bölerken kaybolur).

**Örnek 1**: y' + y/x = xy² (n = 2). v = y⁻¹ ⇒ v' − v/x = −x. μ = 1/x ⇒ (v/x)' = −1 ⇒ v/x = −x + C ⇒ v = x(C − x) ⇒
**y = 1/(x(C − x))**. {{neden:  ¦ Bernoulli dönüşümünü seç ¦ Dönüşümü yerine koyup v'ye göre doğrusal denklem kur ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x ile çarpıp v'yi yalnız bırak ¦ v yerine y cinsinden ifadeyi koyup y'yi çek}}

**Örnek 2**: y' + y = y², y(0) = 1/2. v = y⁻¹ ⇒ v' − v = −1 ⇒ v = 1 + Ceˣ; v(0) = 2 ⇒ C = 1 ⇒ **y = 1/(1 + eˣ)**. {{neden:  ¦ Bernoulli dönüşümünü seç ¦ Dönüşümü uygulayıp v'ye göre doğrusal denklem elde et ¦ Doğrusal denklemin genel çözümünü yaz ¦ y için verilen başlangıç koşulunu v'ye çevir ¦ Başlangıç koşulundan C sabitini bul ¦ C değerini koyup v'den y'ye geri dön}}

**Örnek 3**: y' + y = xy³ (n = 3). v = y⁻² ⇒ v' − 2v = −2x. μ = e⁻²ˣ ⇒ (ve⁻²ˣ)' = −2xe⁻²ˣ ⇒ ve⁻²ˣ = (x + 1/2)e⁻²ˣ + C ⇒
**1/y² = x + 1/2 + Ce²ˣ**. {{neden:  ¦ Bernoulli dönüşümünü seç ¦ Dönüşümü uygulayıp v'ye göre doğrusal denklem elde et ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın integralini sağda kısmi integrasyonla al ¦ İntegral çarpanına bölüp v yerine y cinsinden ifadeyi yaz}}

**Örnek 4**: y' − y = eˣ√y (n = 1/2). v = y^{1/2} ⇒ v' − v/2 = eˣ/2. μ = e^{−x/2} ⇒ (ve^{−x/2})' = e^{x/2}/2 ⇒ ve^{−x/2} = e^{x/2} + C ⇒
v = eˣ + Ce^{x/2} ⇒ **y = (eˣ + Ce^{x/2})²**. {{neden:  ¦ Bernoulli dönüşümünü seç ¦ Dönüşümü uygulayıp v'ye göre doğrusal denklem elde et ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ İntegral çarpanına bölerek v'yi yalnız bırak ¦ v'nin karesini alarak y'ye geri dön}}

**Örnek 5**: xy' + y = x²y², y(1) = 1. Standart: y' + y/x = xy² ⇒ Örnek 1 ⇒ y = 1/(x(C − x)); y(1) = 1 ⇒ C = 2 ⇒
**y = 1/(x(2 − x))**. {{neden:  ¦ İki tarafı x'e bölerek standart Bernoulli biçimine getir ¦ Aynı denklemin önceki örnekteki genel çözümünü kullan ¦  ¦  ¦ Başlangıç koşulundan C sabitini bul ¦ Bulunan C değerini genel çözümde yerine yaz}}

> 💡 Uygulama: lojistik büyüme y' = ry − (r/K)y² bir Bernoulli denklemidir (n = 2).

## 2. Riccati denklemi

**y' = q₀(x) + q₁(x)y + q₂(x)y²**. {{neden: -}}

Genel çözüm formülü yoktur; ama **bir özel çözüm y₁ biliniyorsa**:

**y = y₁ + 1/v** dönüşümüyle **v' = −(q₁ + 2q₂y₁)v − q₂** (doğrusal) elde edilir.

(Alternatif: y = y₁ + u ⇒ u için n = 2 Bernoulli denklemi.)

**Örnek 6**: y' = 1 + x² − 2xy + y², y₁ = x (kontrol: 1 = 1 + x² − 2x² + x² ✓).
q₁ = −2x, q₂ = 1 ⇒ v' = −(−2x + 2x)v − 1 = −1 ⇒ v = C − x ⇒ **y = x + 1/(C − x)**. {{neden:  ¦ Riccati katsayılarını denklemden oku ¦ Riccati dönüşümünün verdiği doğrusal denklemi yaz ¦ İki tarafın x'e göre integralini al ¦ Özel çözüm ve v ile genel çözümü yaz}}

**Örnek 7**: y' = y² − 2/x², y₁ = 1/x (kontrol: −1/x² = 1/x² − 2/x² ✓). q₁ = 0, q₂ = 1 ⇒ v' = −(2/x)v − 1 ⇒ (x²v)' = −x² ⇒
x²v = −x³/3 + C ⇒ **y = 1/x + 3x²/(3C − x³)**. {{neden:  ¦ Riccati katsayılarını denklemden oku ¦ Riccati dönüşümünün verdiği doğrusal denklemi yaz ¦ İntegral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ v'yi çekip özel çözümle genel çözümü oluştur}}

> 💡 Özel çözüm genellikle y = ax + b, y = a/x, y = eᵃˣ gibi basit biçimler denenerek bulunur.

## 3. Clairaut denklemi

**y = xy' + f(y')** (p = y' ile y = xp + f(p)). {{neden: -}}

x'e göre türev: p = p + xp' + f'(p)p' ⇒ **p'(x + f'(p)) = 0**. {{neden: Çarpım ve zincir kurallarıyla iki tarafın türevini al ¦ p terimlerini sadeleştirip ortak çarpan parantezine al}}
- **p' = 0** ⇒ p = C ⇒ **genel çözüm: y = Cx + f(C)** (doğru ailesi). {{neden: Çarpımın ilk çarpanını sıfıra eşitle ¦ Türevi sıfır olan p'yi sabit olarak al ¦ Sabit p değerini Clairaut denkleminde yerine yaz}}
- **x + f'(p) = 0** ⇒ p parametresiyle **tekil çözüm**: x = −f'(p), y = xp + f(p) (doğru ailesinin **zarfı**). {{neden: Çarpımın ikinci çarpanını sıfıra eşitle ¦ x'i p cinsinden çekip denklemle birlikte parametrik yaz}}

**Örnek 8**: y = xy' + (y')². Genel: **y = Cx + C²**. Tekil: x + 2p = 0 ⇒ p = −x/2 ⇒ y = −x²/2 + x²/4 = **−x²/4**. {{neden:  ¦ Clairaut denkleminde y' yerine C sabitini koy ¦ f(p) fonksiyonunun türevini alıp tekil çözüm koşulunu yaz ¦ Koşuldan p'yi x cinsinden çek ¦ p ifadesini Clairaut denkleminde yerine koyup sadeleştir}}

**Örnek 9**: y = xy' + 1/y'. Genel: **y = Cx + 1/C**. Tekil: x − 1/p² = 0 ⇒ p = ±1/√x ⇒ y = ±2√x ⇒ **y² = 4x**. {{neden:  ¦ Clairaut denkleminde y' yerine C sabitini koy ¦ f(p) fonksiyonunun türevini alıp tekil çözüm koşulunu yaz ¦ Koşuldan p'yi x cinsinden çöz ¦ p ifadesini Clairaut denkleminde yerine koy ¦ Kökten kurtulmak için iki tarafın karesini al}}

## 4. Diğer indirgenebilen tipler (kısa)

- **y' = f(ax + by + c)**: u = ax + by + c (2. hafta). {{neden: -}}
- **Lagrange (d'Alembert)**: y = x g(y') + f(y') — p parametresiyle x'e göre doğrusal denkleme döner.
- **x'e göre Bernoulli**: dx/dy + P(y)x = Q(y)xⁿ. {{neden: -}}

## Sınavda nasıl çıkar?

- Bernoulli denklemini tanıma, v = y¹⁻ⁿ ile doğrusala indirgeme, BDP.
- Riccati: verilen (veya tahmin edilen) özel çözümle genel çözüm.
- Clairaut: genel ve tekil çözüm, zarf yorumu.
