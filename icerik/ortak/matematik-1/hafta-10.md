# 10. Hafta: Belirsiz İntegral

## kolay

? coktan
∫ x⁴ dx nedir?
- 4x³ + C
* x⁵/5 + C
- x⁵ + C
- x⁴/4 + C
- 5x⁵ + C
> Kuvvet formülü: xⁿ⁺¹/(n + 1) = x⁵/5.

? coktan
∫ (3x² + 2x) dx nedir?
- 6x + 2 + C
* x³ + x² + C
- 3x³ + 2x² + C
- x³ + 2x + C
- x² + x + C
> Her terimin ayrı integrali: 3 · x³/3 + 2 · x²/2 = x³ + x².

? coktan
∫ cos x dx nedir?
- −sin x + C
* sin x + C
- −cos x + C
- cos x + C
- tan x + C
> (sin x)′ = cos x olduğundan ∫ cos x dx = sin x + C.

? coktan
∫ 1/x dx nedir?
- x⁰/0 + C
- −1/x² + C
* ln|x| + C
- 1/x² + C
- eˣ + C
> Kuvvet formülü n = −1'de kullanılamaz; ∫ 1/x dx = ln|x| + C.

? coktan
∫ eˣ dx nedir?
* eˣ + C
- x eˣ⁻¹ + C
- eˣ⁺¹/(x + 1) + C
- ln x + C
- e + C
> eˣ'in türevi kendisi olduğundan integrali de kendisidir.

? coktan
∫ sin x dx nedir?
- cos x + C
* −cos x + C
- −sin x + C
- sin x + C
- sec x + C
> (−cos x)′ = sin x. İşarete dikkat.

? coktan
∫ √x dx nedir?
- (1/2)x^(−1/2) + C
* (2/3)x^(3/2) + C
- (3/2)x^(3/2) + C
- x^(3/2) + C
- 2√x + C
> √x = x^(1/2) ⇒ x^(3/2)/(3/2) = (2/3)x^(3/2).

? dy
∫ 2x dx = x² + C'dir ve C herhangi bir sabittir.
= doğru
> (x² + C)′ = 2x; sabitin türevi sıfır olduğundan sonsuz sayıda ters türev vardır.

? dy
∫ x eˣ dx = (x²/2) · eˣ + C'dir.
= yanlış
> Çarpımın integrali integrallerin çarpımı değildir. Doğru sonuç (kısmi integrasyonla) (x − 1)eˣ + C'dir.

? dy
∫ 1/(1 + x²) dx = arctan x + C'dir.
= doğru
> (arctan x)′ = 1/(1 + x²) olduğundan.

## orta

? coktan
∫ 2x(x² + 1)⁵ dx nedir?
- (x² + 1)⁶ + C
* (x² + 1)⁶/6 + C
- 2(x² + 1)⁶/6 + C
- x²(x² + 1)⁶/6 + C
- 5(x² + 1)⁴ + C
> u = x² + 1, du = 2x dx ⇒ ∫ u⁵ du = u⁶/6.

? coktan
∫ x cos(x²) dx nedir?
- sin(x²) + C
* (1/2) sin(x²) + C
- 2 sin(x²) + C
- −(1/2) sin(x²) + C
- x² sin(x²)/2 + C
> u = x², du = 2x dx ⇒ (1/2)∫ cos u du = (1/2) sin(x²).

? coktan
∫ e^(3x) dx nedir?
- e^(3x) + C
- 3e^(3x) + C
* (1/3)e^(3x) + C
- e^(3x)/(3x) + C
- e^(3x + 1)/(3x + 1) + C
> İç fonksiyon 3x doğrusal ⇒ sonuç 1/3 ile çarpılır.

? coktan
∫ (x² + 1)/x dx (x > 0) nedir?
* x²/2 + ln x + C
- (x³/3 + x)/(x²/2) + C
- x + 1/x + C
- x²/2 − 1/x² + C
- x²/2 + 1/x + C
> Önce böl: x + 1/x. İntegral: x²/2 + ln x + C.

? coktan
∫ tan x dx nedir?
- sec²x + C
* −ln|cos x| + C
- ln|cos x| + C
- ln|sin x| + C
- tan²x/2 + C
> tan x = sin x/cos x; u = cos x, du = −sin x dx ⇒ −∫ du/u = −ln|cos x|.

? coktan
∫ 2x/(x² + 4) dx nedir?
* ln(x² + 4) + C
- 2 ln(x² + 4) + C
- arctan(x/2) + C
- 1/(x² + 4) + C
- ln|x| + C
> Pay paydanın türevi: ∫ f′/f = ln|f|. x² + 4 > 0 olduğundan mutlak değer gerekmez.

? coktan
f′(x) = 6x² − 2 ve f(1) = 5 ise f(x) nedir?
- 2x³ − 2x
* 2x³ − 2x + 5
- 2x³ − 2x + 3
- 6x³ − 2x + 1
- 12x
> f(x) = 2x³ − 2x + C, f(1) = 2 − 2 + C = 5 ⇒ C = 5.

? coktan
∫ 1/x² dx nedir?
- ln(x²) + C
* −1/x + C
- 1/x + C
- −2/x³ + C
- x⁻³/3 + C
> x⁻² ⇒ x⁻¹/(−1) = −1/x.

? dy
∫ cos(5x) dx = 5 sin(5x) + C'dir.
= yanlış
> İç fonksiyon 5x için sonuç 1/5 ile çarpılır: (1/5) sin(5x) + C. Türev alarak kontrol: [(1/5) sin 5x]′ = cos 5x.

? klasik
Bir cismin ivmesi a(t) = 6t − 4 (m/s²), başlangıç hızı v(0) = 3 m/s ve başlangıç konumu s(0) = 2 m'dir. Hız ve konum fonksiyonlarını bulunuz; t = 2 s'deki konumu hesaplayınız.
= v(t) = ∫ (6t − 4) dt = 3t² − 4t + C₁; v(0) = 3 ⇒ C₁ = 3 ⇒ v(t) = 3t² − 4t + 3. s(t) = ∫ (3t² − 4t + 3) dt = t³ − 2t² + 3t + C₂; s(0) = 2 ⇒ C₂ = 2 ⇒ s(t) = t³ − 2t² + 3t + 2. s(2) = 8 − 8 + 6 + 2 = 8 m. Puanlama: hız integrali ve C₁ 4, konum integrali ve C₂ 4, s(2) 2.
> Her integral adımında yeni bir sabit çıkar; her biri ayrı başlangıç koşuluyla bulunur.

## zor

? coktan
∫ eˣ/(1 + e^(2x)) dx nedir?
- ln(1 + e^(2x)) + C
* arctan(eˣ) + C
- arcsin(eˣ) + C
- (1/2) ln(1 + e^(2x)) + C
- eˣ arctan x + C
> u = eˣ, du = eˣ dx ⇒ ∫ du/(1 + u²) = arctan u = arctan(eˣ).

? coktan
∫ (ln x)/x dx nedir?
- ln(ln x) + C
* (ln x)²/2 + C
- ln x + C
- 1/x² + C
- x ln x − x + C
> u = ln x, du = dx/x ⇒ ∫ u du = u²/2.

? coktan
∫ sin³x cos x dx nedir?
* sin⁴x/4 + C
- cos⁴x/4 + C
- −sin⁴x/4 + C
- sin²x/2 + C
- 3 sin²x cos²x + C
> u = sin x, du = cos x dx ⇒ ∫ u³ du = u⁴/4.

? coktan
∫ x√(x − 1) dx nedir?
* (2/5)(x − 1)^(5/2) + (2/3)(x − 1)^(3/2) + C
- (2/3)x(x − 1)^(3/2) + C
- (x²/2)(2/3)(x − 1)^(3/2) + C
- (2/5)(x − 1)^(5/2) + C
- (2/3)(x − 1)^(3/2) + C
> u = x − 1 ⇒ x = u + 1. ∫ (u + 1)u^(1/2) du = ∫ (u^(3/2) + u^(1/2)) du = (2/5)u^(5/2) + (2/3)u^(3/2).

? coktan
f″(x) = 12x, f′(0) = 1 ve f(0) = 2 ise f(1) kaçtır?
- 3
- 4
* 5
- 6
- 7
> f′ = 6x² + C₁, C₁ = 1 ⇒ f′ = 6x² + 1. f = 2x³ + x + C₂, C₂ = 2 ⇒ f(1) = 2 + 1 + 2 = 5.

? coktan
∫ 1/(x ln x) dx (x > 1) nedir?
- ln x + C
* ln(ln x) + C
- 1/ln x + C
- (ln x)²/2 + C
- x ln x + C
> u = ln x, du = dx/x ⇒ ∫ du/u = ln|u| = ln(ln x) (x > 1 için ln x > 0).

? coktan
∫ sec²(3x) dx nedir?
- tan(3x) + C
- 3 tan(3x) + C
* (1/3) tan(3x) + C
- sec(3x) tan(3x) + C
- (1/3) sec³(3x) + C
> (tan u)′ = sec²u ve iç fonksiyon 3x ⇒ 1/3 çarpanı.

? dy
F ve G aynı fonksiyonun iki ters türevi ise F − G sabittir.
= doğru
> (F − G)′ = f − f = 0. Türevi her yerde sıfır olan fonksiyon (bir aralıkta) sabittir.

? klasik
∫ x/√(1 − x²) dx ve ∫ 1/√(1 − x²) dx integrallerini hesaplayınız; iki integralin neden farklı yöntemle çözüldüğünü açıklayınız.
= Birincisi: u = 1 − x², du = −2x dx ⇒ x dx = −du/2. ∫ (−1/2) u^(−1/2) du = −u^(1/2) + C = −√(1 − x²) + C. İkincisi temel formüldür: ∫ 1/√(1 − x²) dx = arcsin x + C. Fark: birincide paydaki x, kök içindeki 1 − x²'nin türevinin (sabit çarpan hariç) bir parçasıdır, bu yüzden değişken değiştirme işe yarar. İkincide payda x yoktur; ifade doğrudan arcsin'in türevidir. Puanlama: birinci integral 4, ikinci integral 3, açıklama 3.
> Benzer görünen iki integralin yöntemini paydaki ifade belirler: iç fonksiyonun türevi varsa u-yerine koyma, yoksa tablo formülü.

? klasik
Bir eğrinin her noktasındaki teğet eğimi 3x² − 2x ile veriliyor ve eğri (1, 4) noktasından geçiyor. Eğrinin denklemini bulunuz ve x = 2'deki y değerini hesaplayınız.
= Eğim y′ = 3x² − 2x ⇒ y = x³ − x² + C. (1, 4): 1 − 1 + C = 4 ⇒ C = 4. Eğri y = x³ − x² + 4. x = 2: y = 8 − 4 + 4 = 8. Puanlama: integral 4, C'nin bulunması 3, denklem 1, y(2) 2.
> "Teğet eğimi" türev demektir; eğriyi bulmak için integral alınır, verilen nokta C'yi belirler.
