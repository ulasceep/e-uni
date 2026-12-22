# 13. Hafta: İntegral Teknikleri II

## kolay

? coktan
1/[(x − 1)(x + 2)] ifadesini basit kesirlere ayırmak için hangi biçim kullanılır?
- A/(x − 1)(x + 2)
- (Ax + B)/(x − 1) + C/(x + 2)
* A/(x − 1) + B/(x + 2)
- A/(x − 1) + B/(x + 2)²
- Ax + B/(x + 2)
> Farklı doğrusal çarpanların her biri için bir sabit paylı kesir yazılır.

? coktan
∫₁^∞ 1/x² dx kaçtır?
- 0
- ∞
- 1/2
* 1
- 2
> lim (t → ∞) [−1/x]₁ᵗ = lim (1 − 1/t) = 1. {{neden: Üst sınırı limit olarak yazıp integrali al}}

? coktan
∫₁^∞ 1/x dx için aşağıdakilerden hangisi doğrudur?
- Değeri 1'dir
- Değeri 0'dır
- Değeri e'dir
- Değeri ln 2'dir
* Iraksaktır
> lim (t → ∞) ln t = ∞; p-integralinde p = 1 olduğundan ıraksaktır. {{neden: Üst sınırı limit olarak yazıp sonsuza götür ¦ }}

? coktan
∫₀^∞ e^(−x) dx kaçtır?
* 1
- 0
- e
- ∞
- −1
> lim (t → ∞) [−e^(−x)]₀ᵗ = lim (1 − e^(−t)) = 1. {{neden: Üst sınırı limit olarak yazıp integrali al}}

? coktan
∫₁^∞ 1/xᵖ dx integrali hangi p değerleri için yakınsaktır?
- p < 1
* p > 1
- p ≤ 1
- p ≥ 1
- Her p için
> p-integrali sonsuz aralıkta p > 1 için yakınsaktır (değeri 1/(p − 1)).

? coktan
∫₀¹ 1/√x dx kaçtır?
- 1
- 1/2
* 2
- ∞
- 0
> x = 0'da integrand sonsuza gider. lim (t → 0⁺) [2√x]ₜ¹ = 2. {{neden: Alt sınırdaki sonsuz süreksizliği tespit et ¦ Alt sınırı sağdan limit olarak yazıp integrali al}}

? coktan
∫ (x² + 1)/(x − 1) dx integralinde ilk adım ne olmalıdır?
- Basit kesirlere ayırmak
- Kısmi integrasyon uygulamak
- x = sin θ dönüşümü yapmak
* Polinom bölmesi yapmak
- Doğrudan ln|x − 1| yazmak
> Payın derecesi (2) paydanınkinden (1) büyük; önce bölme yapılır: x + 1 + 2/(x − 1).

? dy
∫₀¹ 1/x dx yakınsaktır.
= yanlış
> lim (t → 0⁺) (−ln t) = ∞. Sıfır çevresinde p = 1 olduğundan ıraksaktır. {{neden: Alt sınırı sağdan sıfıra yaklaştırıp limiti incele ¦ }}

? dy
∫₋∞^∞ 1/(1 + x²) dx = π'dir.
= doğru
> [arctan x] sınırlar ±∞ ⇒ π/2 − (−π/2) = π. {{neden: Standart arctan ters türevini yaz ¦ Artı ve eksi sonsuzdaki limit değerlerini çıkar}}

? dy
x² + 4 ifadesi reel sayılarda doğrusal çarpanlara ayrılamaz; bu yüzden ona karşılık gelen basit kesir (Ax + B)/(x² + 4) biçimindedir.
= doğru
> Diskriminant negatif olduğundan (0 − 16 < 0) indirgenemez; payı doğrusal olarak yazılır.

## orta

? coktan
∫ 1/(x² − 1) dx nedir?
- ln|x² − 1| + C
- arctan x + C
- (1/2) ln|(x + 1)/(x − 1)| + C
- ln|x − 1| + ln|x + 1| + C
* (1/2) ln|(x − 1)/(x + 1)| + C
> A = 1/2, B = −1/2 ⇒ (1/2)ln|x − 1| − (1/2)ln|x + 1|. {{neden: Basit kesirlere ayırıp katsayıları bul ¦ Her kesrin logaritmik integralini al}}

? coktan
∫ (x + 3)/(x − 1)² dx nedir?
* ln|x − 1| − 4/(x − 1) + C
- ln|x − 1| + 4/(x − 1) + C
- 4 ln|x − 1| − 1/(x − 1) + C
- ln|x − 1| − 3/(x − 1) + C
- (x + 3) ln|x − 1| + C
> x + 3 = A(x − 1) + B ⇒ A = 1, B = 4. ∫ [1/(x − 1) + 4/(x − 1)²] dx = ln|x − 1| − 4/(x − 1). {{neden: Basit kesirlere ayırıp paydaları eşitle ¦ Polinom eşitliğinden katsayıları bul ¦ Her terimin integralini al}}

? coktan
∫ 3/[(x − 1)(x + 2)] dx nedir?
- 3 ln|x − 1| − 3 ln|x + 2| + C
* ln|x − 1| − ln|x + 2| + C
- ln|x − 1| + ln|x + 2| + C
- (1/3) ln|(x − 1)/(x + 2)| + C
- 3 ln|(x − 1)(x + 2)| + C
> Kapatma: A = 3/(1 + 2) = 1, B = 3/(−2 − 1) = −1.

? coktan
∫₀^∞ x e^(−x) dx kaçtır?
- 0
- 2
* 1
- ∞
- 1/2
> Kısmi integrasyon: [−(x + 1)e^(−x)]₀^∞ = 0 − (−1) = 1. {{neden: Kısmi integrasyonla ters türevi bulup sınırları uygula}}

? coktan
∫₁^∞ 1/x³ dx kaçtır?
- 1/3
- 1
- 2
* 1/2
- Iraksak
> p = 3 > 1 ⇒ 1/(p − 1) = 1/2. {{neden: Genelleştirilmiş p-integral testini kontrol et ¦ Yakınsak p-integral değer formülünü uygula}}

? coktan
∫₀^1 1/x^(2/3) dx kaçtır?
- 1/3
- 3/2
- Iraksak
- 2/3
* 3
> p = 2/3 < 1 ⇒ yakınsak. ∫ x^(−2/3) dx = 3x^(1/3) ⇒ [3x^(1/3)]₀¹ = 3. {{neden: Sıfır çevresindeki p-integral koşulunu kontrol et ¦ Koşul sağlandığından yakınsaklığa karar ver ¦ Kuvvet kuralıyla ters türevi bul ¦ Üst ve alt sınırları yerine koy}}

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
- ln|x + 1| − 2 ln|x + 2| + C
* 2 ln|x + 2| − ln|x + 1| + C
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
= 1/[x(x² + 1)] = A/x + (Bx + C)/(x² + 1). Payda eşitle: 1 = A(x² + 1) + (Bx + C)x. x = 0 ⇒ A = 1. x² katsayısı: A + B = 0 ⇒ B = −1. x katsayısı: C = 0. İntegral: ∫ [1/x − x/(x² + 1)] dx = ln|x| − (1/2) ln(x² + 1) + C. Puanlama: kesirlerin doğru biçimi 3, katsayılar 3, integraller 3, sonuç 1. {{neden: Kesri basit kesirler toplamı biçiminde yaz ¦  ¦ Çarpanı sıfırlayan değeri yerine koy ¦ A katsayısını bulup kareli terim katsayılarını eşitle ¦ B katsayısını çöz ve x katsayısını eşitle ¦ Her terimin logaritmik integralini al}}
> İndirgenemez ikinci derece çarpanın payı doğrusal (Bx + C) yazılmalıdır; sabit yazmak yanlış sonuç verir.

## zor

? coktan
∫₀^∞ 1/(x² + 4) dx kaçtır?
- π/2
- π/8
* π/4
- 1/2
- Iraksak
> (1/2) arctan(x/2) ⇒ lim (t → ∞) (1/2) arctan(t/2) − 0 = (1/2)(π/2) = π/4. {{neden: Standart arctan integral kalıbıyla ters türevi bul ¦ Üst sınırı sonsuza götürüp limit al}}

? coktan
∫ (2x² + 3)/(x(x − 1)²) dx için basit kesir katsayıları A/x + B/(x − 1) + C/(x − 1)² biçiminde hangileridir?
- A = 3, B = 1, C = 5
- A = −3, B = 5, C = 1
- A = 1, B = 1, C = 3
* A = 3, B = −1, C = 5
- A = 3, B = −1, C = −5
> 2x² + 3 = A(x − 1)² + Bx(x − 1) + Cx. x = 0 ⇒ A = 3; x = 1 ⇒ C = 5; x² katsayısı: A + B = 2 ⇒ B = −1. {{neden: Basit kesirlerde payda eşitleyip payları eşitle ¦ Sıfırlayan ilk değeri yerine koy ¦ İlk katsayıyı elde et ¦ Sıfırlayan diğer değeri yerine koy ¦ C katsayısını elde et ¦ Kareli terimlerin katsayılarını eşitle ¦ A değerini kullanarak B katsayısını bul}}

? coktan
∫₂^∞ 1/(x ln² x) dx kaçtır?
- ln 2
- 1
- Iraksak
- 1/2
* 1/ln 2
> u = ln x ⇒ ∫_{ln 2}^∞ du/u² = [−1/u]_{ln 2}^∞ = 1/ln 2. {{neden: Logaritmaya değişken değiştirme uygula ¦ Sınırları dönüştürüp genelleştirilmiş integrali al}}

? coktan
∫₂^∞ 1/(x ln x) dx için aşağıdakilerden hangisi doğrudur?
* Iraksaktır
- 1/ln 2'dir
- ln 2'dir
- 0'dır
- 1'dir
> u = ln x ⇒ ∫_{ln 2}^∞ du/u = lim ln u = ∞. (Bir önceki sorudaki ln² ile karşılaştır: küçük fark yakınsaklığı değiştirir.) {{neden: Logaritmaya değişken değiştirme uygula ¦ Dönüştürülen integralin limitini sonsuz bul}}

? coktan
∫₁^∞ 1/√(x³ + 1) dx için aşağıdakilerden hangisi doğrudur?
- Iraksaktır, çünkü 1/√(x³ + 1) ≥ 1/x
* Yakınsaktır, çünkü 1/√(x³ + 1) ≤ 1/x^(3/2) ve p = 3/2 > 1
- Değeri 2/3'tür
- Iraksaktır, çünkü p = 1/2
- Karşılaştırma testi uygulanamaz
> Büyük x için integrand ≈ 1/x^(3/2); p > 1 olduğundan yakınsak.

? coktan
∫ (x³ + x)/(x² − 1) dx nedir?
- x²/2 + ln|x − 1| + C
- x²/2 − ln|x² − 1| + C
* x²/2 + ln|x² − 1| + C
- x + 2 ln|x² − 1| + C
- x²/2 + (1/2) ln|x² − 1| + C
> Bölme: x³ + x = x(x² − 1) + 2x ⇒ integrand x + 2x/(x² − 1). İntegral x²/2 + ln|x² − 1|. {{neden: Polinom bölmesiyle payın derecesini düşür ¦ Bölüm ve kalanı kesir toplamı olarak yaz ¦ Terim terim integral al}}

? coktan
∫₀^3 1/(x − 1)^(2/3) dx kaçtır?
- 3∛2
- 3
- Iraksak
* 3 + 3∛2
- 3∛2 − 3
> x = 1'de süreksizlik; iki parçaya böl. ∫ (x − 1)^(−2/3) dx = 3(x − 1)^(1/3). [0, 1]: 0 − 3(−1) = 3. [1, 3]: 3∛2 − 0. Toplam 3 + 3∛2 (p = 2/3 < 1, iki parça da yakınsak). {{neden:  ¦ Ters türevi bulup iki parçada sınırları uygula ¦ İki parçanın değerlerini topla}}

? dy
∫₁^∞ sin²x/x² dx yakınsaktır.
= doğru
> 0 ≤ sin²x/x² ≤ 1/x² ve ∫₁^∞ 1/x² dx yakınsak; karşılaştırma testiyle yakınsak.

? klasik
∫₀^∞ x e^(−x²) dx genelleştirilmiş integralini hesaplayınız; yakınsak olup olmadığını belirtiniz.
= Tanım: lim (t → ∞) ∫₀ᵗ x e^(−x²) dx. u = x², du = 2x dx ⇒ ∫ x e^(−x²) dx = −(1/2)e^(−x²). [−(1/2)e^(−x²)]₀ᵗ = −(1/2)e^(−t²) + 1/2. t → ∞ iken e^(−t²) → 0 ⇒ limit 1/2. İntegral yakınsaktır ve değeri 1/2'dir. Puanlama: limit tanımıyla yazma 3, değişken değiştirme 3, limit hesabı 3, sonuç 1. {{neden:  ¦ Üs kısmına değişken değiştirme uygula ¦ Ters türevi bul ¦ Sınırları uygula ve sonsuzdaki limiti incele ¦ Limit sonlu olduğundan yakınsaklık sonucunu yaz}}
> Genelleştirilmiş integralde sonsuz sınır doğrudan yerine konmaz; önce t ile yazılır, sonra limit alınır.

? klasik
p'nin hangi değerleri için ∫₁^∞ 1/xᵖ dx yakınsaktır? İspatlayınız ve yakınsak olduğunda değerini bulunuz.
= p ≠ 1 için: ∫₁ᵗ x^(−p) dx = [x^(1−p)/(1 − p)]₁ᵗ = (t^(1−p) − 1)/(1 − p). p > 1 ise 1 − p < 0, t^(1−p) → 0 ⇒ limit −1/(1 − p) = 1/(p − 1): yakınsak. p < 1 ise t^(1−p) → ∞ ⇒ ıraksak. p = 1 için ∫₁ᵗ dx/x = ln t → ∞ ⇒ ıraksak. Sonuç: yalnızca p > 1 için yakınsak ve değeri 1/(p − 1). Puanlama: p ≠ 1 integrali 3, p > 1 ve p < 1 durumları 4, p = 1 durumu 2, sonuç 1. {{neden: Kuvvet kuralıyla belirli integrali t cinsinden yaz ¦ Negatif üs durumunda sonsuzdaki limiti incele ¦ Sonlu limit bulunduğundan yakınsaklık değerini yaz ¦ Pozitif kuvvette t büyürken limiti incele ¦ Limit sonsuz olduğundan ıraksaklığa karar ver ¦ Logaritmik integralin sonsuzdaki limitini incele ¦ Limit sonsuz olduğundan ıraksaklığa karar ver ¦ }}
> p = 1 durumu ayrı incelenmelidir; kuvvet formülü bu durumda paydada sıfır verir.

## kolay

? klasik
∫ 5/((x − 2)(x + 3)) dx integralini basit kesirlere ayırarak hesaplayınız.
= 5/((x − 2)(x + 3)) = A/(x − 2) + B/(x + 3). Kapatma: A = 5/5 = 1, B = 5/(−5) = −1. ∫ = ln|x − 2| − ln|x + 3| + C = ln|(x − 2)/(x + 3)| + C. Puanlama: ayırma 4, katsayılar 3, sonuç 3. {{neden: Paydayı çarpanlarına göre basit kesirlere ayır ¦ Kapatma yöntemiyle katsayıları bul ¦ Logaritmik integralleri alıp tek logaritmada birleştir}}
> Farklı doğrusal çarpanlarda kapatma yöntemi hızlıdır.

? klasik
∫₁^∞ 1/x⁴ dx genelleştirilmiş integralini hesaplayınız.
= lim (t → ∞) [−1/(3x³)]₁ᵗ = lim (1/3 − 1/(3t³)) = 1/3 ⇒ yakınsak. Puanlama: limit yazımı 4, ters türev 3, sonuç 3. {{neden: Üst sınırı limit olarak yazıp ters türevi uygula ¦ Limit sonlu olduğundan yakınsaklığa karar ver}}
> p = 4 > 1 olduğundan yakınsak, değeri 1/(p − 1) = 1/3.

? klasik
∫₀^∞ e^(−2x) dx integralini hesaplayınız.
= lim (t → ∞) [−e^(−2x)/2]₀ᵗ = 0 + 1/2 = 1/2. Puanlama: limit 4, ters türev 3, sonuç 3. {{neden: Üst sınırı limit olarak yazıp integrali al}}
> Negatif üslü üstel fonksiyon sonsuzda sıfıra gider.

? klasik
∫₀¹ 1/x^(1/3) dx integralinin yakınsak olup olmadığını belirleyip değerini bulunuz.
= x = 0'da sonsuz süreksizlik; p = 1/3 < 1 ⇒ yakınsak. lim (t → 0⁺) [(3/2)x^(2/3)]ₜ¹ = 3/2. Puanlama: tür tespiti 3, limit 4, sonuç 3. {{neden: Alt sınırdaki sonsuz süreksizliği belirt ¦ Sıfır çevresindeki p-integral koşulunu kontrol et ¦ Koşul sağlandığından yakınsaklığa karar ver ¦ Alt sınırı sağdan limit olarak yazıp integrali al}}
> Sıfır çevresinde p < 1 yakınsaktır.

? klasik
∫ (x + 1)/(x² + 2x) dx integralini hesaplayınız.
= Pay, paydanın türevinin yarısıdır: (x² + 2x)′ = 2x + 2 ⇒ ∫ = (1/2) ln|x² + 2x| + C. Puanlama: kalıp 6, sonuç 4. {{neden:  ¦ Paydanın türevi kalıbıyla logaritmik integrali al}}
> Basit kesirlere ayırmadan önce f′/f kalıbını kontrol et.

? klasik
∫₁^∞ 1/√x dx integralinin yakınsaklığını inceleyiniz.
= lim (t → ∞) [2√x]₁ᵗ = lim (2√t − 2) = ∞ ⇒ ıraksak (p = 1/2 ≤ 1). Puanlama: limit 5, sonuç 5. {{neden: Üst sınırı limit olarak yazıp ters türevi uygula ¦ Limit sonsuz olduğundan ıraksaklığa karar ver}}
> Sonsuz aralıkta p ≤ 1 ıraksaktır.

## orta

? klasik
∫ (2x + 1)/(x² − 1) dx integralini hesaplayınız.
= (2x + 1)/((x − 1)(x + 1)) = A/(x − 1) + B/(x + 1). A = 3/2, B = (−1)/(−2) = 1/2. ∫ = (3/2) ln|x − 1| + (1/2) ln|x + 1| + C. Puanlama: ayırma 3, katsayılar 4, sonuç 3. {{neden: Paydayı çarpanlarına ayırıp basit kesirlere böl ¦ Kapatma yöntemiyle katsayıları bul ¦ Her kesrin logaritmik integralini al}}
> Kapatma: A için x = 1, B için x = −1 koy.

? klasik
∫ x²/(x − 1) dx integralini hesaplayınız.
= Bölme: x² = (x − 1)(x + 1) + 1 ⇒ x + 1 + 1/(x − 1). ∫ = x²/2 + x + ln|x − 1| + C. Puanlama: bölme 5, integral 3, sonuç 2. {{neden: Polinom bölmesiyle payın derecesini düşür ¦ Bölüm ve kalanı kesir toplamı olarak yaz ¦ Terim terim integral al}}
> Pay derecesi büyük ya da eşitse önce polinom bölmesi yapılır.

? klasik
∫ (3x + 5)/(x + 1)² dx integralini hesaplayınız.
= 3x + 5 = A(x + 1) + B ⇒ A = 3, B = 2. ∫ [3/(x + 1) + 2/(x + 1)²] dx = 3 ln|x + 1| − 2/(x + 1) + C. Puanlama: ayırma biçimi 3, katsayılar 3, sonuç 4. {{neden: Tekrarlı çarpan için basit kesirlerde payda eşitle ¦ Polinom eşitliğinden katsayıları bul ¦ Her terimin integralini al}}
> Tekrarlanan çarpanda her kuvvet için ayrı kesir yazılır.

? klasik
∫₀^∞ 1/(1 + x²) dx integralini hesaplayınız.
= lim (t → ∞) arctan t − arctan 0 = π/2. Puanlama: limit 5, sonuç 5.
> arctan sonsuzda π/2'ye yaklaşır.

? klasik
∫₀^∞ x e^(−x) dx integralini hesaplayınız.
= Kısmi integrasyon: ∫ x e^(−x) dx = −(x + 1)e^(−x). lim (t → ∞) [−(x + 1)e^(−x)]₀ᵗ = 0 + 1 = 1 (L'Hospital ile (t + 1)/eᵗ → 0). Puanlama: kısmi integrasyon 4, limit 4, sonuç 2. {{neden:  ¦ Üst sınırı limit olarak yazıp sınırları uygula}}
> Polinom × e^(−x) sonsuzda sıfıra gider.

? klasik
∫₁^∞ 1/(x² + x) dx integralini hesaplayınız.
= 1/(x(x + 1)) = 1/x − 1/(x + 1). ∫₁ᵗ = [ln(x/(x + 1))]₁ᵗ = ln(t/(t + 1)) − ln(1/2) → 0 + ln 2 = ln 2. Puanlama: ayırma 3, ters türev 3, limit 4. {{neden: Paydayı çarpanlarına ayırıp basit kesirlere böl ¦ Logaritmik ters türevi birleştirip sonsuzda limit al}}
> İki ıraksak terimin farkı yakınsak olabilir; ln'leri birleştirerek limit alınır.

## zor

? klasik
∫ 1/(x(x² + 4)) dx integralini hesaplayınız.
= 1/(x(x² + 4)) = A/x + (Bx + C)/(x² + 4). x = 0 ⇒ A = 1/4. x² katsayısı: A + B = 0 ⇒ B = −1/4; x katsayısı: C = 0. ∫ = (1/4) ln|x| − (1/8) ln(x² + 4) + C. Puanlama: biçim 3, katsayılar 4, sonuç 3. {{neden: Kesri basit kesirler toplamı biçiminde yaz ¦ Payda eşitleyip sıfırlayan değeri koy ¦ A katsayısını bulup kareli katsayıları eşitle ¦ B katsayısını çöz ¦ Birinci derece terim katsayısından C katsayısını bul ¦ Her terimin logaritmik integralini al}}
> İndirgenemez ikinci derece çarpanın payı Bx + C biçimindedir.

? klasik
∫₀² 1/(x − 1)² dx integralinin yakınsak olup olmadığını inceleyiniz.
= x = 1'de sonsuz süreksizlik ⇒ ∫₀¹ + ∫₁². ∫₀¹: lim (t → 1⁻) [−1/(x − 1)]₀ᵗ = lim (−1/(t − 1) − 1) = +∞ ⇒ ıraksak. Dolayısıyla integral ıraksaktır (yanlış hesapla [−1/(x − 1)]₀² = −2 bulunur). Puanlama: süreksizliğin fark edilmesi 4, bölme 2, limit 3, sonuç 1. {{neden: Aralık içindeki sonsuz süreksizliği tespit et ¦ İntegrali süreksizlik noktasından iki parçaya böl ¦ İlk parçada soldan limit alarak integrali incele ¦ Parçalardan biri sonsuz olduğundan ıraksaklığa karar ver ¦ }}
> Aralık içindeki süreksizlik gözden kaçarsa anlamsız (negatif) bir sonuç çıkar.

? klasik
∫₂^∞ 1/(x (ln x)²) dx integralini hesaplayınız.
= u = ln x, du = dx/x; sınırlar ln 2 → ∞. ∫ du/u² = [−1/u]_{ln 2}^∞ = 1/ln 2 ≈ 1,443. Puanlama: dönüşüm 4, limit 4, sonuç 2. {{neden: Logaritmaya değişken değiştirme uygula ve sınırları dönüştür ¦ Kuvvet kuralıyla ters türevi alıp sınırları uygula}}
> ln x'in kuvveti 1'den büyükse integral yakınsaktır.

? klasik
∫₁^∞ (sin²x)/x² dx integralinin yakınsak olduğunu karşılaştırma testiyle gösteriniz.
= 0 ≤ sin²x ≤ 1 ⇒ 0 ≤ sin²x/x² ≤ 1/x². ∫₁^∞ 1/x² dx = 1 yakınsak ⇒ karşılaştırma testine göre ∫₁^∞ sin²x/x² dx de yakınsaktır. Puanlama: eşitsizlik 4, karşılaştırılan integral 3, sonuç 3. {{neden: Sinüs karesinin alt ve üst sınırlarını yaz ¦ Eşitsizliği paydaya bölerek üst fonksiyonu kur ¦ Üstteki p-integralin yakınsak olduğunu belirt ¦ }}
> Karşılaştırma testinde fonksiyonun negatif olmaması şarttır.

? klasik
∫ (x³ + 2x)/(x² + 1) dx integralini hesaplayınız.
= Bölme: x³ + 2x = x(x² + 1) + x ⇒ x + x/(x² + 1). ∫ = x²/2 + (1/2) ln(x² + 1) + C. Puanlama: bölme 4, ikinci integral 4, sonuç 2. {{neden: Polinom bölmesiyle payın derecesini düşür ¦ Bölüm ve kalanı kesir toplamı olarak yaz ¦ Terim terim integral al}}
> Bölmeden sonra kalan kesir çoğu zaman f′/f kalıbına uyar.
