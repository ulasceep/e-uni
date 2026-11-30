# 13. Hafta: İntegral Teknikleri II

## kolay

? coktan
1/[(x − 1)(x + 2)] ifadesini basit kesirlere ayırmak için hangi biçim kullanılır?
* A/(x − 1) + B/(x + 2)
- A/(x − 1)(x + 2)
- (Ax + B)/(x − 1) + C/(x + 2)
- A/(x − 1) + B/(x + 2)²
- Ax + B/(x + 2)
> Farklı doğrusal çarpanların her biri için bir sabit paylı kesir yazılır.

? coktan
∫₁^∞ 1/x² dx kaçtır?
- 0
- ∞
* 1
- 1/2
- 2
> lim (t → ∞) [−1/x]₁ᵗ = lim (1 − 1/t) = 1.

? coktan
∫₁^∞ 1/x dx için aşağıdakilerden hangisi doğrudur?
- Değeri 1'dir
- Değeri 0'dır
* Iraksaktır
- Değeri e'dir
- Değeri ln 2'dir
> lim (t → ∞) ln t = ∞; p-integralinde p = 1 olduğundan ıraksaktır.

? coktan
∫₀^∞ e^(−x) dx kaçtır?
* 1
- 0
- e
- ∞
- −1
> lim (t → ∞) [−e^(−x)]₀ᵗ = lim (1 − e^(−t)) = 1.

? coktan
∫₁^∞ 1/xᵖ dx integrali hangi p değerleri için yakınsaktır?
- p < 1
- p ≤ 1
* p > 1
- p ≥ 1
- Her p için
> p-integrali sonsuz aralıkta p > 1 için yakınsaktır (değeri 1/(p − 1)).

? coktan
∫₀¹ 1/√x dx kaçtır?
- 1
* 2
- 1/2
- ∞
- 0
> x = 0'da integrand sonsuza gider. lim (t → 0⁺) [2√x]ₜ¹ = 2.

? coktan
∫ (x² + 1)/(x − 1) dx integralinde ilk adım ne olmalıdır?
* Polinom bölmesi yapmak
- Basit kesirlere ayırmak
- Kısmi integrasyon uygulamak
- x = sin θ dönüşümü yapmak
- Doğrudan ln|x − 1| yazmak
> Payın derecesi (2) paydanınkinden (1) büyük; önce bölme yapılır: x + 1 + 2/(x − 1).

? dy
∫₀¹ 1/x dx yakınsaktır.
= yanlış
> lim (t → 0⁺) (−ln t) = ∞. Sıfır çevresinde p = 1 olduğundan ıraksaktır.

? dy
∫₋∞^∞ 1/(1 + x²) dx = π'dir.
= doğru
> [arctan x] sınırlar ±∞ ⇒ π/2 − (−π/2) = π.

? dy
x² + 4 ifadesi reel sayılarda doğrusal çarpanlara ayrılamaz; bu yüzden ona karşılık gelen basit kesir (Ax + B)/(x² + 4) biçimindedir.
= doğru
> Diskriminant negatif olduğundan (0 − 16 < 0) indirgenemez; payı doğrusal olarak yazılır.

## orta

? coktan
∫ 1/(x² − 1) dx nedir?
* (1/2) ln|(x − 1)/(x + 1)| + C
- ln|x² − 1| + C
- arctan x + C
- (1/2) ln|(x + 1)/(x − 1)| + C
- ln|x − 1| + ln|x + 1| + C
> A = 1/2, B = −1/2 ⇒ (1/2)ln|x − 1| − (1/2)ln|x + 1|.

? coktan
∫ (x + 3)/(x − 1)² dx nedir?
* ln|x − 1| − 4/(x − 1) + C
- ln|x − 1| + 4/(x − 1) + C
- 4 ln|x − 1| − 1/(x − 1) + C
- ln|x − 1| − 3/(x − 1) + C
- (x + 3) ln|x − 1| + C
> x + 3 = A(x − 1) + B ⇒ A = 1, B = 4. ∫ [1/(x − 1) + 4/(x − 1)²] dx = ln|x − 1| − 4/(x − 1).

? coktan
∫ 3/[(x − 1)(x + 2)] dx nedir?
* ln|x − 1| − ln|x + 2| + C
- 3 ln|x − 1| − 3 ln|x + 2| + C
- ln|x − 1| + ln|x + 2| + C
- (1/3) ln|(x − 1)/(x + 2)| + C
- 3 ln|(x − 1)(x + 2)| + C
> Kapatma: A = 3/(1 + 2) = 1, B = 3/(−2 − 1) = −1.

? coktan
∫₀^∞ x e^(−x) dx kaçtır?
* 1
- 0
- 2
- ∞
- 1/2
> Kısmi integrasyon: [−(x + 1)e^(−x)]₀^∞ = 0 − (−1) = 1.

? coktan
∫₁^∞ 1/x³ dx kaçtır?
- 1/3
* 1/2
- 1
- 2
- Iraksak
> p = 3 > 1 ⇒ 1/(p − 1) = 1/2.

? coktan
∫₀^1 1/x^(2/3) dx kaçtır?
- 1/3
- 3/2
* 3
- Iraksak
- 2/3
> p = 2/3 < 1 ⇒ yakınsak. ∫ x^(−2/3) dx = 3x^(1/3) ⇒ [3x^(1/3)]₀¹ = 3.

? coktan
∫₁^∞ 1/(x² + 1) dx için karşılaştırma testine göre ne söylenebilir?
* Yakınsaktır, çünkü 1/(x² + 1) ≤ 1/x² ve ∫₁^∞ 1/x² dx yakınsaktır
- Iraksaktır, çünkü 1/(x² + 1) ≥ 1/x
- Iraksaktır, çünkü pay sabittir
- Yakınsaktır, çünkü 1/(x² + 1) ≥ 1/x²
- Karşılaştırma testi uygulanamaz
> Küçük olan fonksiyon, yakınsak bir integrale sahip büyük fonksiyonla sınırlanmıştır. (Değeri π/4.)

? coktan
∫ x/[(x + 1)(x + 2)] dx nedir?
* 2 ln|x + 2| − ln|x + 1| + C
- ln|x + 1| − 2 ln|x + 2| + C
- ln|x + 1| + ln|x + 2| + C
- 2 ln|x + 1| − ln|x + 2| + C
- x ln|x + 1| + C
> Kapatma: A (x + 1 için) = (−1)/(−1 + 2) = −1, B (x + 2 için) = (−2)/(−2 + 1) = 2.

? dy
∫₋₁¹ 1/x² dx = −2'dir.
= yanlış
> x = 0'da sonsuz süreksizlik var; integral iki parçaya bölünmeli. ∫₀¹ 1/x² dx ıraksak olduğundan integral ıraksaktır (−2 sonucu yanlış uygulamadan gelir).

? klasik
∫ 1/[x(x² + 1)] dx integralini basit kesirlere ayırarak hesaplayınız.
= 1/[x(x² + 1)] = A/x + (Bx + C)/(x² + 1). Payda eşitle: 1 = A(x² + 1) + (Bx + C)x. x = 0 ⇒ A = 1. x² katsayısı: A + B = 0 ⇒ B = −1. x katsayısı: C = 0. İntegral: ∫ [1/x − x/(x² + 1)] dx = ln|x| − (1/2) ln(x² + 1) + C. Puanlama: kesirlerin doğru biçimi 3, katsayılar 3, integraller 3, sonuç 1.
> İndirgenemez ikinci derece çarpanın payı doğrusal (Bx + C) yazılmalıdır; sabit yazmak yanlış sonuç verir.

## zor

? coktan
∫₀^∞ 1/(x² + 4) dx kaçtır?
- π/2
* π/4
- π/8
- 1/2
- Iraksak
> (1/2) arctan(x/2) ⇒ lim (t → ∞) (1/2) arctan(t/2) − 0 = (1/2)(π/2) = π/4.

? coktan
∫ (2x² + 3)/(x(x − 1)²) dx için basit kesir katsayıları A/x + B/(x − 1) + C/(x − 1)² biçiminde hangileridir?
* A = 3, B = −1, C = 5
- A = 3, B = 1, C = 5
- A = −3, B = 5, C = 1
- A = 1, B = 1, C = 3
- A = 3, B = −1, C = −5
> 2x² + 3 = A(x − 1)² + Bx(x − 1) + Cx. x = 0 ⇒ A = 3; x = 1 ⇒ C = 5; x² katsayısı: A + B = 2 ⇒ B = −1.

? coktan
∫₂^∞ 1/(x ln² x) dx kaçtır?
* 1/ln 2
- ln 2
- 1
- Iraksak
- 1/2
> u = ln x ⇒ ∫_{ln 2}^∞ du/u² = [−1/u]_{ln 2}^∞ = 1/ln 2.

? coktan
∫₂^∞ 1/(x ln x) dx için aşağıdakilerden hangisi doğrudur?
- 1/ln 2'dir
- ln 2'dir
* Iraksaktır
- 0'dır
- 1'dir
> u = ln x ⇒ ∫_{ln 2}^∞ du/u = lim ln u = ∞. (Bir önceki sorudaki ln² ile karşılaştır: küçük fark yakınsaklığı değiştirir.)

? coktan
∫₁^∞ 1/√(x³ + 1) dx için aşağıdakilerden hangisi doğrudur?
* Yakınsaktır, çünkü 1/√(x³ + 1) ≤ 1/x^(3/2) ve p = 3/2 > 1
- Iraksaktır, çünkü 1/√(x³ + 1) ≥ 1/x
- Değeri 2/3'tür
- Iraksaktır, çünkü p = 1/2
- Karşılaştırma testi uygulanamaz
> Büyük x için integrand ≈ 1/x^(3/2); p > 1 olduğundan yakınsak.

? coktan
∫ (x³ + x)/(x² − 1) dx nedir?
* x²/2 + ln|x² − 1| + C
- x²/2 + ln|x − 1| + C
- x²/2 − ln|x² − 1| + C
- x + 2 ln|x² − 1| + C
- x²/2 + (1/2) ln|x² − 1| + C
> Bölme: x³ + x = x(x² − 1) + 2x ⇒ integrand x + 2x/(x² − 1). İntegral x²/2 + ln|x² − 1|.

? coktan
∫₀^3 1/(x − 1)^(2/3) dx kaçtır?
* 3 + 3∛2
- 3∛2
- 3
- Iraksak
- 3∛2 − 3
> x = 1'de süreksizlik; iki parçaya böl. ∫ (x − 1)^(−2/3) dx = 3(x − 1)^(1/3). [0, 1]: 0 − 3(−1) = 3. [1, 3]: 3∛2 − 0. Toplam 3 + 3∛2 (p = 2/3 < 1, iki parça da yakınsak).

? dy
∫₁^∞ sin²x/x² dx yakınsaktır.
= doğru
> 0 ≤ sin²x/x² ≤ 1/x² ve ∫₁^∞ 1/x² dx yakınsak; karşılaştırma testiyle yakınsak.

? klasik
∫₀^∞ x e^(−x²) dx genelleştirilmiş integralini hesaplayınız; yakınsak olup olmadığını belirtiniz.
= Tanım: lim (t → ∞) ∫₀ᵗ x e^(−x²) dx. u = x², du = 2x dx ⇒ ∫ x e^(−x²) dx = −(1/2)e^(−x²). [−(1/2)e^(−x²)]₀ᵗ = −(1/2)e^(−t²) + 1/2. t → ∞ iken e^(−t²) → 0 ⇒ limit 1/2. İntegral yakınsaktır ve değeri 1/2'dir. Puanlama: limit tanımıyla yazma 3, değişken değiştirme 3, limit hesabı 3, sonuç 1.
> Genelleştirilmiş integralde sonsuz sınır doğrudan yerine konmaz; önce t ile yazılır, sonra limit alınır.

? klasik
p'nin hangi değerleri için ∫₁^∞ 1/xᵖ dx yakınsaktır? İspatlayınız ve yakınsak olduğunda değerini bulunuz.
= p ≠ 1 için: ∫₁ᵗ x^(−p) dx = [x^(1−p)/(1 − p)]₁ᵗ = (t^(1−p) − 1)/(1 − p). p > 1 ise 1 − p < 0, t^(1−p) → 0 ⇒ limit −1/(1 − p) = 1/(p − 1): yakınsak. p < 1 ise t^(1−p) → ∞ ⇒ ıraksak. p = 1 için ∫₁ᵗ dx/x = ln t → ∞ ⇒ ıraksak. Sonuç: yalnızca p > 1 için yakınsak ve değeri 1/(p − 1). Puanlama: p ≠ 1 integrali 3, p > 1 ve p < 1 durumları 4, p = 1 durumu 2, sonuç 1.
> p = 1 durumu ayrı incelenmelidir; kuvvet formülü bu durumda paydada sıfır verir.
