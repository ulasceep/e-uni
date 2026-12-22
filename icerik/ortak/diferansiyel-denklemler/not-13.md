# Laplace Dönüşümü ile Başlangıç Değer Problemleri

Laplace dönüşümünün asıl gücü: başlangıç değer problemini **tek adımda** çözmek (homojen + özel çözüm ayrımı olmadan, sabitler
otomatik belirlenir) ve **süreksiz** (anahtar açma/kapama) veya **darbe** (çekiç vuruşu, ani gerilim) girişli sistemleri kolayca ele
almaktır. Bu hafta BDP çözüm adımlarını, birim basamak fonksiyonunu ve ikinci öteleme teoremini, Dirac delta fonksiyonunu ve
**konvolüsyon** teoremini işliyoruz.

## 1. BDP çözüm adımları

1. Denklemin iki tarafının Laplace dönüşümünü al (türev formülleri ile başlangıç koşulları yerine konur).
2. **Y(s)**'yi cebirsel olarak çöz.
3. Kısmi kesirlerle **y(t) = L⁻¹{Y(s)}**.

**Örnek 1**: y'' − 3y' + 2y = 0, y(0) = 2, y'(0) = 1.
s²Y − 2s − 1 − 3(sY − 2) + 2Y = 0 ⇒ Y(s² − 3s + 2) = 2s − 5 ⇒ Y = (2s − 5)/((s − 1)(s − 2)) = 3/(s − 1) − 1/(s − 2) ⇒
**y = 3eᵗ − e²ᵗ**. {{neden:  ¦ İki tarafın Laplace dönüşümünü alıp başlangıç koşullarını yerleştir ¦ Y terimlerini solda toplayıp diğer terimleri sağa geçir ¦ Y'yi yalnız bırak, paydayı çarpanlarına ayırıp basit kesirlere böl ¦ Her basit kesrin ters Laplace dönüşümünü al}}

**Örnek 2**: y' + y = e³ᵗ, y(0) = 0. sY + Y = 1/(s − 3) ⇒ Y = 1/((s + 1)(s − 3)) = (1/4)[1/(s − 3) − 1/(s + 1)] ⇒
**y = (e³ᵗ − e⁻ᵗ)/4**. {{neden:  ¦ Laplace dönüşümü al ve başlangıç koşulunu yerine koy ¦ Y'yi yalnız bırakıp ifadeyi basit kesirlere ayır ¦ Terim terim ters Laplace dönüşümü al}}

**Örnek 3**: y'' + 4y = 2 sin t, y(0) = 1, y'(0) = 0.
s²Y − s + 4Y = 2/(s² + 1) ⇒ Y = s/(s² + 4) + 2/((s² + 1)(s² + 4)).
2/((s² + 1)(s² + 4)) = (2/3)[1/(s² + 1) − 1/(s² + 4)] ⇒ **y = cos 2t + (2/3)sin t − (1/3)sin 2t**. {{neden:  ¦ Laplace dönüşümü alıp başlangıç koşullarını yerine koy ¦ Y terimlerini toplayıp katsayısına bölerek Y'yi yalnız bırak ¦ İkinci kesri basit kesirlere ayır ¦ Sinüs ve kosinüs tablolarıyla ters Laplace dönüşümü al}}

**Örnek 4**: y'' + 2y' + 2y = 1, y(0) = y'(0) = 0. Y = 1/(s(s² + 2s + 2)) ⇒ **y = 1/2 − (1/2)e⁻ᵗ(cos t + sin t)**. {{neden:  ¦ Sıfır başlangıç koşullarıyla Laplace dönüşümü alıp Y'yi yalnız bırak ¦ Basit kesirlere ayır, paydayı tam kareye tamamlayıp ters dönüşüm al}}

## 2. Birim basamak (Heaviside) fonksiyonu

**u(t − a) = 0 (t < a), 1 (t ≥ a)**. L{u(t − a)} = e^{−as}/s. {{neden:  ¦ a noktasından sonsuza Laplace dönüşüm integralini al}}

Parçalı fonksiyonları yazmak: f(t) = g₁ (0 ≤ t < a), g₂ (t ≥ a) ⇒ **f = g₁ + (g₂ − g₁)u(t − a)**.
Kutu (darbe genişliği) fonksiyonu: u(t − a) − u(t − b). {{neden:  ¦ a noktasında g₁'i kapatıp g₂'yi açacak basamak ekle}}

**İkinci öteleme (t-ötelemesi) teoremi**: **L{f(t − a)u(t − a)} = e^{−as}F(s)**; tersi **L⁻¹{e^{−as}F(s)} = f(t − a)u(t − a)**. {{neden: -}}

- L{(t − 2)²u(t − 2)} = 2e^{−2s}/s³. {{neden: İkinci öteleme teoremini kuvvet fonksiyonunun dönüşümüne uygula}}
- L{t·u(t − 1)}: t = (t − 1) + 1 ⇒ e^{−s}(1/s² + 1/s). {{neden: İkinci öteleme teoremi için t'yi kaydırılmış biçimde yaz ¦ İkinci öteleme teoremini her terime uygula}}
- L⁻¹{e^{−πs}/(s² + 1)} = sin(t − π)u(t − π) = −sin t · u(t − π). {{neden: İkinci öteleme teoremiyle ters dönüşüm al, trigonometrik özdeşlikle sadeleştir}}
- L⁻¹{e^{−2s}/(s(s + 1))} = (1 − e^{−(t−2)})u(t − 2). {{neden: Kesri basit kesirlere ayırıp ikinci öteleme teoremiyle ters dönüşüm al}}

**Örnek 5** (süreksiz giriş): y' + y = u(t − 1), y(0) = 0. Y = e^{−s}/(s(s + 1)) ⇒ **y = (1 − e^{−(t−1)})u(t − 1)**. {{neden:  ¦ Laplace dönüşümü alıp Y'yi yalnız bırak ¦ Basit kesirlere ayırıp ikinci öteleme teoremiyle ters dönüşüm al}}

**Örnek 6** (sınırlı süreli kuvvet): y'' + y = f(t), f = 1 (0 ≤ t < π), 0 (t ≥ π), y(0) = y'(0) = 0.
f = 1 − u(t − π) ⇒ Y = (1 − e^{−πs})/(s(s² + 1)) ⇒ y = (1 − cos t) − (1 − cos(t − π))u(t − π)
= **1 − cos t (t < π), −2 cos t (t ≥ π)**. {{neden:  ¦ Parçalı girişi birim basamak fonksiyonuyla tek ifadede yaz ¦ Sıfır başlangıç koşullarıyla Laplace dönüşümü alıp Y'yi yalnız bırak ¦ Ters dönüşüm alıp ikinci öteleme ve kosinüs özdeşliğiyle parçalı yaz}}

## 3. Dirac delta fonksiyonu

δ(t − a): t = a'da sonsuz büyük, alanı 1 olan ideal darbe; **∫ f(t)δ(t − a)dt = f(a)**. **L{δ(t − a)} = e^{−as}**, L{δ(t)} = 1. {{neden: Dirac delta fonksiyonunun süzme özelliği ¦ Süzme özelliğini Laplace integraline uygula}}

**Örnek 7**: y'' + y = δ(t − π), y(0) = y'(0) = 0 ⇒ Y = e^{−πs}/(s² + 1) ⇒ **y = −sin t · u(t − π)**.
(Sistem t = π'de vurulana kadar durgun; sonra salınır.) {{neden:  ¦ Laplace dönüşümü alıp Y'yi yalnız bırak ¦ İkinci öteleme teoremiyle ters dönüşüm al ve sadeleştir}}

**Örnek 8**: y'' + 4y = δ(t − 2), y(0) = 1, y'(0) = 0 ⇒ Y = s/(s² + 4) + e^{−2s}/(s² + 4) ⇒
**y = cos 2t + (1/2)sin(2(t − 2))u(t − 2)**. {{neden:  ¦ Başlangıç koşullarıyla Laplace dönüşümü alıp Y'yi yalnız bırak ¦ İlk terimi doğrudan, ikinciyi öteleme teoremiyle ters dönüştür}}

## 4. Konvolüsyon

**(f * g)(t) = ∫₀ᵗ f(τ)g(t − τ)dτ**. **Teorem: L{f * g} = F(s)G(s)**. (Değişmeli: f * g = g * f.) {{neden: -}}

- L⁻¹{1/(s²(s − 1))} = t * eᵗ = ∫₀ᵗ τe^{t−τ}dτ = **eᵗ − t − 1**. {{neden: Çarpımı konvolüsyon teoremiyle integrale çevirip kısmi integrasyonla çöz}}
- L⁻¹{1/(s² + 1)²} = sin t * sin t = **(sin t − t cos t)/2**. {{neden: Konvolüsyon teoremini uygulayıp trigonometrik çarpım formülüyle integral al}}

**İntegral denklemler** (Volterra): y(t) = t + ∫₀ᵗ sin(t − τ)y(τ)dτ ⇒ Y = 1/s² + Y/(s² + 1) ⇒ Y = (s² + 1)/s⁴ ⇒
**y = t + t³/6**. {{neden:  ¦ Konvolüsyon teoremiyle iki tarafın Laplace dönüşümünü al ¦ Y terimlerini toplayıp Y'yi yalnız bırak ¦ Kesri iki terime bölüp ters Laplace dönüşümü al}}

**Transfer fonksiyonu**: ay'' + by' + cy = g(t), sıfır başlangıç koşullarıyla Y = G(s)/(as² + bs + c) = H(s)G(s);
**y = h * g**, h(t) = L⁻¹{H} birim darbe yanıtıdır. {{neden: Laplace dönüşümüyle çıkışı transfer fonksiyonu ve girişin çarpımı olarak yaz ¦ Konvolüsyon teoremiyle zaman domenine geç}}

## Sınavda nasıl çıkar?

- Laplace ile 2. mertebe BDP (sabit katsayılı, polinom/üstel/trigonometrik sağ taraf).
- Parçalı tanımlı kaynakları u(t − a) ile yazıp çözme.
- δ(t − a) girişli problemler.
- Konvolüsyonla ters dönüşüm; integral denklem.
