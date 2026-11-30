# 11. Hafta: Belirli İntegral

## kolay

? coktan
∫₀² x² dx kaçtır?
- 2
- 4
* 8/3
- 4/3
- 8
> [x³/3]₀² = 8/3 − 0 = 8/3.

? coktan
∫₀^π sin x dx kaçtır?
- 0
- 1
* 2
- −2
- π
> [−cos x]₀^π = −cos π + cos 0 = 1 + 1 = 2.

? coktan
∫₁^e (1/x) dx kaçtır?
* 1
- e
- 0
- e − 1
- 1/e
> [ln x]₁^e = ln e − ln 1 = 1.

? coktan
∫₂² (x³ + 5) dx kaçtır?
* 0
- 13
- 26
- 8
- Hesaplanamaz
> Alt ve üst sınır aynı ise integral sıfırdır.

? coktan
∫₀³ f(x) dx = 7 ise ∫₃⁰ f(x) dx kaçtır?
- 7
* −7
- 0
- 1/7
- 21
> Sınırların yeri değişince işaret değişir.

? coktan
∫₀¹ (2x + 1) dx kaçtır?
- 1
* 2
- 3
- 3/2
- 0
> [x² + x]₀¹ = 1 + 1 = 2.

? coktan
d/dx ∫₀ˣ (t² + 1) dt aşağıdakilerden hangisidir?
* x² + 1
- x³/3 + x
- 2x
- t² + 1
- 0
> Analizin temel teoreminin birinci kısmı: F′(x) = f(x) = x² + 1.

? dy
∫₋₂² x³ dx = 0'dır.
= doğru
> x³ tek fonksiyondur; simetrik aralıktaki integrali sıfırdır (artı ve eksi alanlar birbirini götürür).

? dy
Belirli integralin sonucu her zaman pozitiftir.
= yanlış
> Belirli integral net (işaretli) alandır; fonksiyon x ekseninin altında kalıyorsa sonuç negatif olabilir. Örnek: ∫₀¹ (−x) dx = −1/2.

? dy
∫₀¹ f(x) dx = 2 ve ∫₁³ f(x) dx = 5 ise ∫₀³ f(x) dx = 7'dir.
= doğru
> Aralık bölme özelliği: ∫₀³ = ∫₀¹ + ∫₁³ = 2 + 5 = 7.

## orta

? coktan
∫₀¹ 2x(x² + 1)³ dx kaçtır?
- 4
* 15/4
- 16/4
- 3
- 1/4
> u = x² + 1; sınırlar 1 → 2. ∫₁² u³ du = [u⁴/4]₁² = 4 − 1/4 = 15/4.

? coktan
f(x) = x², [0, 2] aralığında n = 4 alt aralık ve sağ uç noktalarla Riemann toplamı kaçtır?
- 2,25
- 2,67
* 3,75
- 4
- 1,75
> Δx = 0,5. Sağ uçlar 0,5; 1; 1,5; 2 ⇒ f değerleri 0,25; 1; 2,25; 4. Toplam 7,5 · 0,5 = 3,75.

? coktan
f(x) = x² fonksiyonunun [0, 3] aralığındaki ortalama değeri nedir?
- 9
* 3
- 9/2
- 1
- 27
> (1/3)∫₀³ x² dx = (1/3)(9) = 3.

? coktan
d/dx ∫₁^(x²) sin t dt aşağıdakilerden hangisidir?
- sin(x²)
* 2x sin(x²)
- −cos(x²)
- 2x cos(x²)
- sin(2x)
> ATT + zincir kuralı: f(g(x)) · g′(x) = sin(x²) · 2x.

? coktan
∫₀^(π/2) cos x dx kaçtır?
* 1
- 0
- −1
- π/2
- 2
> [sin x]₀^(π/2) = 1 − 0 = 1.

? coktan
∫₋₁¹ (x⁴ + x³) dx kaçtır?
- 0
* 2/5
- 1/5
- 4/5
- 9/20
> x³ tek ⇒ katkısı 0. x⁴ çift ⇒ 2∫₀¹ x⁴ dx = 2/5.

? coktan
∫₀¹ eˣ dx kaçtır?
- e
* e − 1
- 1
- e + 1
- 1/e
> [eˣ]₀¹ = e − 1.

? coktan
∫₀⁴ |x − 2| dx kaçtır?
- 0
- 2
* 4
- 8
- 6
> İki üçgen: [0, 2]'de alan 2, [2, 4]'te alan 2. Toplam 4.

? dy
F(x) = ∫ₓ⁵ eᵗ² dt ise F′(x) = eˣ²'dir.
= yanlış
> Değişken alt sınırda: F(x) = −∫₅ˣ eᵗ² dt ⇒ F′(x) = −eˣ².

? klasik
∫₀² (3x² − 2x + 1) dx integralini hesaplayınız ve fonksiyonun bu aralıktaki ortalama değerini bulunuz.
= Ters türev F(x) = x³ − x² + x. ∫₀² = F(2) − F(0) = (8 − 4 + 2) − 0 = 6. Ortalama değer = (1/(2 − 0)) · 6 = 3. Puanlama: ters türev 4, sınırların uygulanması 3, ortalama değer 3.
> Ortalama değer integralin aralık uzunluğuna bölümüdür; aralık uzunluğu (b − a) unutulmamalıdır.

## zor

? coktan
lim (n → ∞) (1/n) Σᵢ₌₁ⁿ (i/n)² limiti hangi integrale eşittir ve değeri nedir?
- ∫₀¹ x dx = 1/2
* ∫₀¹ x² dx = 1/3
- ∫₀² x² dx = 8/3
- ∫₁² x² dx = 7/3
- ∫₀¹ x³ dx = 1/4
> Δx = 1/n, xᵢ = i/n ∈ [0, 1], f(x) = x². Riemann toplamının limiti ∫₀¹ x² dx = 1/3.

? coktan
∫₁^e (ln x)/x dx kaçtır?
* 1/2
- 1
- e
- 0
- 2
> u = ln x, sınırlar 0 → 1. ∫₀¹ u du = 1/2.

? coktan
F(x) = ∫₀^(x³) √(1 + t) dt ise F′(2) kaçtır?
- 3
- 12
* 36
- 6
- 24
> F′(x) = √(1 + x³) · 3x². x = 2: √9 · 12 = 36.

? coktan
∫₀^π |cos x| dx kaçtır?
- 0
- 1
* 2
- π
- −2
> [0, π/2]'de cos ≥ 0 ⇒ 1; [π/2, π]'de cos ≤ 0 ⇒ |…| integrali 1. Toplam 2.

? coktan
∫₀^(π/4) tan x sec²x dx kaçtır?
* 1/2
- 1
- √2/2
- 0
- 2
> u = tan x, sınırlar 0 → 1. ∫₀¹ u du = 1/2.

? coktan
∫₋₁¹ 1/x² dx için aşağıdakilerden hangisi doğrudur?
- Değeri −2'dir
- Değeri 2'dir
- Değeri 0'dır
* Analizin temel teoremi doğrudan uygulanamaz, çünkü integrand x = 0'da süreksizdir
- Değeri 1'dir
> [−1/x]₋₁¹ = −2 bulunur ama bu yanlıştır: 1/x² pozitif olduğu halde negatif sonuç çıkması hatayı gösterir. x = 0'da sonsuz süreksizlik vardır (integral ıraksaktır; 13. hafta).

? coktan
g(x) = ∫₀ˣ (t² − 4) dt fonksiyonu hangi x değerinde yerel minimuma sahiptir?
- x = 0
- x = −2
* x = 2
- x = 4
- Yerel minimum yoktur
> g′(x) = x² − 4 = 0 ⇒ x = ±2. g″(x) = 2x ⇒ g″(2) = 4 > 0 (min), g″(−2) < 0 (maks).

? dy
f, [a, b]'de sürekli ise (1/(b − a))∫ₐᵇ f(x) dx = f(c) olacak şekilde bir c ∈ [a, b] vardır.
= doğru
> İntegraller için ortalama değer teoremidir; sürekli fonksiyon ortalama değerini aralıkta bir yerde alır.

? klasik
∫₀¹ x√(1 − x²) dx integralini belirli integralde değişken değiştirme yöntemiyle hesaplayınız.
= u = 1 − x², du = −2x dx ⇒ x dx = −du/2. Sınırlar: x = 0 ⇒ u = 1; x = 1 ⇒ u = 0. ∫₁⁰ √u (−du/2) = (1/2)∫₀¹ u^(1/2) du = (1/2)[(2/3)u^(3/2)]₀¹ = 1/3. Puanlama: dönüşüm 3, sınırların dönüştürülmesi 3, integral 2, sonuç 2.
> Eksi işareti sınırları ters çevirmek için kullanılır: −∫₁⁰ = ∫₀¹.

? klasik
Riemann toplamının limitini kullanarak ∫₀¹ x dx değerini hesaplayınız (sağ uç noktalarla).
= Δx = 1/n, xᵢ = i/n. Rₙ = Σᵢ₌₁ⁿ (i/n)(1/n) = (1/n²) Σ i = (1/n²) · n(n + 1)/2 = (n + 1)/(2n). n → ∞ iken (n + 1)/(2n) → 1/2. Dolayısıyla ∫₀¹ x dx = 1/2 (ATT ile kontrol: [x²/2]₀¹ = 1/2). Puanlama: Δx ve noktalar 2, toplamın yazılması 2, toplam formülü 3, limit 3.
> Σ i = n(n + 1)/2 formülü Riemann limiti sorularının anahtarıdır.
