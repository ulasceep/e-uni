# 14. Hafta: İntegral Uygulamaları ve Final Tekrarı

## kolay

? coktan
y = x ve y = x² eğrileri arasında kalan bölgenin alanı nedir?
- 1/2
- 1/3
- 1
- 5/6
* 1/6
> Kesişim x = 0, 1. (0, 1)'de x ≥ x². ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.

? coktan
İki eğri arasındaki alan formülünde integrand nedir?
* Üstteki fonksiyon − alttaki fonksiyon
- Alttaki − üstteki
- İki fonksiyonun çarpımı
- İki fonksiyonun toplamı
- Üstteki fonksiyonun karesi
> Alan = ∫ (üst − alt) dx; böylece sonuç pozitif çıkar.

? coktan
y = √x, 0 ≤ x ≤ 4 eğrisi altındaki bölge x ekseni etrafında döndürülürse oluşan hacim nedir?
- 4π
* 8π
- 16π
- 2π
- 32π/3
> Disk: π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π · 8 = 8π.

? coktan
Disk yöntemiyle x ekseni etrafında hacim formülü hangisidir?
- V = ∫ₐᵇ f(x) dx
- V = 2π ∫ₐᵇ x f(x) dx
* V = π ∫ₐᵇ [f(x)]² dx
- V = π ∫ₐᵇ f(x) dx
- V = ∫ₐᵇ √(1 + f′²) dx
> Her dilim yarıçapı f(x) olan bir disktir; alanı π f(x)².

? coktan
Yay uzunluğu formülü aşağıdakilerden hangisidir?
- ∫ₐᵇ (1 + f′(x)) dx
- ∫ₐᵇ √(1 + f(x)²) dx
- ∫ₐᵇ [f′(x)]² dx
* ∫ₐᵇ √(1 + [f′(x)]²) dx
- π ∫ₐᵇ f(x)² dx
> Küçük yay parçası ds = √(dx² + dy²) = √(1 + (dy/dx)²) dx.

? coktan
y = 2x doğrusu, x ekseni ve x = 3 arasındaki üçgenin alanı integralle kaçtır?
- 6
- 18
- 3
- 12
* 9
> ∫₀³ 2x dx = [x²]₀³ = 9 (taban 3, yükseklik 6 olan üçgen: 3 · 6/2 = 9).

? coktan
y = x², 0 ≤ x ≤ 1 bölgesi y ekseni etrafında döndürülürse kabuk yöntemine göre hacim nedir?
* π/2
- π/4
- π
- π/3
- 2π
> 2π ∫₀¹ x · x² dx = 2π · 1/4 = π/2.

? dy
∫₀^{2π} sin x dx = 0 olduğundan y = sin x eğrisi ile x ekseni arasındaki [0, 2π] alanı 0'dır.
= yanlış
> İntegral net alandır; x ekseninin altındaki kısım negatif sayılır. Gerçek alan ∫₀^π sin x dx + ∫_π^{2π} |sin x| dx = 2 + 2 = 4'tür.

? dy
Yarıçapı r olan kürenin hacmi, y = √(r² − x²) eğrisinin x ekseni etrafında döndürülmesiyle (4/3)πr³ olarak bulunur.
= doğru
> π ∫₋ᵣʳ (r² − x²) dx = π(2r³ − 2r³/3) = (4/3)πr³.

? dy
Dönme ekseni ile eğri arasında boşluk varsa (bölge iki eğri arasındaysa) pul (halka) yöntemi kullanılır.
= doğru
> Dış yarıçap R ve iç yarıçap r ile V = π ∫ (R² − r²) dx.

## orta

? coktan
y = x² ve y = 2x eğrileri arasında kalan alan nedir?
- 2/3
* 4/3
- 8/3
- 2
- 4
> Kesişim x² = 2x ⇒ x = 0, 2. ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3.

? coktan
y = x ve y = x² arasındaki bölge x ekseni etrafında döndürülürse hacim nedir?
- π/6
- π/15
* 2π/15
- π/3
- 2π/3
> Pul: π ∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15.

? coktan
y = (2/3)x^(3/2) eğrisinin [0, 3] aralığındaki yay uzunluğu nedir?
- 2
- 7/3
- 16/3
* 14/3
- 3
> f′ = √x ⇒ ∫₀³ √(1 + x) dx = (2/3)[(1 + x)^(3/2)]₀³ = (2/3)(8 − 1) = 14/3.

? coktan
y = 4 − x² parabolü ile x ekseni arasındaki alan nedir?
- 16/3
- 8
- 64/3
- 16
* 32/3
> Kesişim x = ±2. ∫₋₂² (4 − x²) dx = 2∫₀² (4 − x²) dx = 2(8 − 8/3) = 32/3.

? coktan
y = eˣ, x = 0, x = 1 ve x ekseni arasındaki bölge x ekseni etrafında döndürülürse hacim nedir?
* π(e² − 1)/2
- π(e − 1)
- π e²
- π(e² − 1)
- 2π(e − 1)
> π ∫₀¹ e^(2x) dx = π[e^(2x)/2]₀¹ = π(e² − 1)/2.

? coktan
y = sin x ile x ekseni arasında [0, π] aralığındaki alan nedir?
- 1
* 2
- π
- 0
- π/2
> ∫₀^π sin x dx = [−cos x]₀^π = 2.

? coktan
y = x³ ile y = x eğrileri arasındaki toplam alan nedir?
- 0
- 1/4
* 1/2
- 1
- 1/8
> Kesişim x = −1, 0, 1. [−1, 0]'da x³ ≥ x, [0, 1]'de x ≥ x³. Her parça 1/4 ⇒ toplam 1/2.

? coktan
y = 1/x, 1 ≤ x ≤ 2 eğrisi altındaki bölge x ekseni etrafında döndürülürse hacim nedir?
- π ln 2
- π
- 2π
* π/2
- π/4
> π ∫₁² 1/x² dx = π[−1/x]₁² = π(1 − 1/2) = π/2.

? dy
Kabuk yönteminde y ekseni etrafında hacim V = 2π ∫ₐᵇ x f(x) dx formülüyle hesaplanır.
= doğru
> x yarıçaplı, f(x) yükseklikli, dx kalınlıklı silindirik kabuğun hacmi 2πx f(x) dx'tir.

? klasik
y = x² + 1 ve y = 3 − x² eğrileri arasında kalan bölgenin alanını bulunuz.
= Kesişim: x² + 1 = 3 − x² ⇒ 2x² = 2 ⇒ x = ±1. Aralıkta (ör. x = 0: 3 > 1) üstteki y = 3 − x². A = ∫₋₁¹ [(3 − x²) − (x² + 1)] dx = ∫₋₁¹ (2 − 2x²) dx = [2x − 2x³/3]₋₁¹ = (2 − 2/3) − (−2 + 2/3) = 8/3. Puanlama: kesişim 3, üst/alt belirleme 2, integral 4, sonuç 1.
> Simetrik aralıkta çift fonksiyon olduğu fark edilirse 2∫₀¹ ile daha hızlı hesaplanır.

## zor

? coktan
x = y² eğrisi ile y = x − 2 doğrusu arasındaki alan nedir?
- 7/2
- 4
- 5
- 11/2
* 9/2
> y'ye göre: x = y² (sol) ve x = y + 2 (sağ). Kesişim y² = y + 2 ⇒ y = −1, 2. ∫₋₁² (y + 2 − y²) dy = 9/2.

? coktan
y = x² − 2x eğrisi ile x ekseni arasında [0, 3] aralığındaki toplam alan nedir?
* 8/3
- 0
- 4/3
- 2
- 3
> x = 2'de işaret değişir. [0, 2]: ∫ −(x² − 2x) = 4/3. [2, 3]: ∫ (x² − 2x) = 4/3. Toplam 8/3. (Doğrudan ∫₀³ = 0 net alandır.)

? coktan
y = x² ve y = 4 arasındaki bölge y ekseni etrafında döndürülürse oluşan hacim nedir?
- 4π
* 8π
- 16π
- 32π/3
- 64π/5
> Kabuk: 2π ∫₀² x(4 − x²) dx = 2π(8 − 4) = 8π. (Disk/y'ye göre: π∫₀⁴ y dy = 8π.)

? coktan
y = ln(cos x) eğrisinin [0, π/4] aralığındaki yay uzunluğu nedir?
- √2
- π/4
* ln(1 + √2)
- ln 2
- 1
> f′ = −tan x ⇒ √(1 + tan²x) = sec x. ∫₀^{π/4} sec x dx = [ln|sec x + tan x|]₀^{π/4} = ln(√2 + 1).

? coktan
y = x, y = 0 ve x = 1 ile sınırlı bölge x = 2 doğrusu etrafında döndürülürse hacim nedir?
- π/3
- 2π/3
- π
* 4π/3
- 5π/3
> Kabuk: yarıçap 2 − x, yükseklik x. V = 2π ∫₀¹ (2 − x)x dx = 2π(1 − 1/3) = 4π/3.

? coktan
y = 1/x, x ≥ 1 eğrisi x ekseni etrafında döndürülerek oluşan sonsuz "Gabriel borusu"nun hacmi için ne söylenebilir?
- Hacim sonsuzdur
- Hacim 2π'dir
- Hacim π/2'dir
- Hacim tanımsızdır
* Hacim π'dir (sonludur)
> π ∫₁^∞ 1/x² dx = π · 1 = π. (Yüzey alanı ise sonsuzdur; ünlü bir paradokstur.)

? coktan
f(x) = x³ − 3x eğrisi ile x ekseni arasında [0, √3] aralığındaki alan nedir?
* 9/4
- 0
- 3/4
- 3
- 9/2
> [0, √3]'te f ≤ 0. ∫₀^{√3} (3x − x³) dx = 3 · 3/2 − 9/4 = 9/4.

? dy
y = √x ve y = x arasındaki bölgenin x ekseni etrafında dönmesiyle oluşan hacim π/6'dır.
= doğru
> Pul: R = √x, r = x (0 ≤ x ≤ 1). π ∫₀¹ (x − x²) dx = π(1/2 − 1/3) = π/6.

? klasik
y = 2x − x² eğrisi ile x ekseni arasındaki bölge (a) x ekseni etrafında, (b) y ekseni etrafında döndürülüyor. Her iki hacmi bulunuz.
= Kesişim 2x − x² = 0 ⇒ x = 0, 2. (a) Disk: V = π ∫₀² (2x − x²)² dx = π ∫₀² (4x² − 4x³ + x⁴) dx = π(32/3 − 16 + 32/5) = 16π/15. (b) Kabuk: V = 2π ∫₀² x(2x − x²) dx = 2π ∫₀² (2x² − x³) dx = 2π(16/3 − 4) = 8π/3. Puanlama: kesişim 2, (a) kurulum 2 + hesap 2, (b) kurulum 2 + hesap 2.
> Aynı bölge farklı eksenlerde döndürüldüğünde farklı hacimler çıkar; eksene göre yöntem seçmek işi çok kolaylaştırır.

? klasik
y = x² ve y = √x eğrileri arasındaki bölgenin alanını ve bu bölgenin x ekseni etrafında dönmesiyle oluşan cismin hacmini bulunuz.
= Kesişim x² = √x ⇒ x = 0, 1. (0, 1)'de √x ≥ x². Alan: ∫₀¹ (√x − x²) dx = 2/3 − 1/3 = 1/3. Hacim (pul, R = √x, r = x²): π ∫₀¹ (x − x⁴) dx = π(1/2 − 1/5) = 3π/10. Puanlama: kesişim 2, alan 4, hacim kurulumu 2, hacim sonucu 2.
> Pul yönteminde kareler ayrı ayrı alınır: π(R² − r²), π(R − r)² değil.
