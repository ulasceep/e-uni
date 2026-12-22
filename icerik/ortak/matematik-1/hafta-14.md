# 14. Hafta: İntegral Uygulamaları ve Final Tekrarı

## kolay

? coktan
y = x ve y = x² eğrileri arasında kalan bölgenin alanı nedir?
- 1/2
- 1/3
- 1
- 5/6
* 1/6
> Kesişim x = 0, 1. (0, 1)'de x ≥ x². ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6. {{neden: İki eğriyi eşitleyerek kesişim noktalarını bul ¦ Aralıkta hangi eğrinin üstte olduğunu belirle ¦ Üstteki eğriden alttakini çıkarıp integrali al}}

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
> Disk: π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π · 8 = 8π. {{neden: Disk yöntemi hacim formülünü uygula}}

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
> Küçük yay parçası ds = √(dx² + dy²) = √(1 + (dy/dx)²) dx. {{neden: Pisagor teoremiyle diferansiyel yay uzunluğunu türet}}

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
> 2π ∫₀¹ x · x² dx = 2π · 1/4 = π/2. {{neden: Silindirik kabuk yöntemi hacim formülünü uygula}}

? dy
∫₀^{2π} sin x dx = 0 olduğundan y = sin x eğrisi ile x ekseni arasındaki [0, 2π] alanı 0'dır.
= yanlış
> İntegral net alandır; x ekseninin altındaki kısım negatif sayılır. Gerçek alan ∫₀^π sin x dx + ∫_π^{2π} |sin x| dx = 2 + 2 = 4'tür. {{neden: Negatif bölgenin mutlak değerini alarak integralleri topla}}

? dy
Yarıçapı r olan kürenin hacmi, y = √(r² − x²) eğrisinin x ekseni etrafında döndürülmesiyle (4/3)πr³ olarak bulunur.
= doğru
> π ∫₋ᵣʳ (r² − x²) dx = π(2r³ − 2r³/3) = (4/3)πr³. {{neden: Disk yöntemiyle küre hacmi integralini al}}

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
> Kesişim x² = 2x ⇒ x = 0, 2. ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3. {{neden: İki eğriyi birbirine eşitle ¦ Denklemi çözerek sınırları bul ¦ Üstteki eğriden alttakini çıkarıp integrali al}}

? coktan
y = x ve y = x² arasındaki bölge x ekseni etrafında döndürülürse hacim nedir?
- π/6
- π/15
* 2π/15
- π/3
- 2π/3
> Pul: π ∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15. {{neden: Pul yöntemiyle dış ve iç yarıçap karelerini çıkar}}

? coktan
y = (2/3)x^(3/2) eğrisinin [0, 3] aralığındaki yay uzunluğu nedir?
- 2
- 7/3
- 16/3
* 14/3
- 3
> f′ = √x ⇒ ∫₀³ √(1 + x) dx = (2/3)[(1 + x)^(3/2)]₀³ = (2/3)(8 − 1) = 14/3. {{neden: Eğrinin türevini al ¦ Yay uzunluğu formülünde yerine koyup integrali al}}

? coktan
y = 4 − x² parabolü ile x ekseni arasındaki alan nedir?
- 16/3
- 8
- 64/3
- 16
* 32/3
> Kesişim x = ±2. ∫₋₂² (4 − x²) dx = 2∫₀² (4 − x²) dx = 2(8 − 8/3) = 32/3. {{neden: Eğriyi sıfıra eşitleyerek x kesişimlerini bul ¦ Çift fonksiyon simetrisini kullanıp integrali al}}

? coktan
y = eˣ, x = 0, x = 1 ve x ekseni arasındaki bölge x ekseni etrafında döndürülürse hacim nedir?
* π(e² − 1)/2
- π(e − 1)
- π e²
- π(e² − 1)
- 2π(e − 1)
> π ∫₀¹ e^(2x) dx = π[e^(2x)/2]₀¹ = π(e² − 1)/2. {{neden: Disk yöntemi hacim formülünü uygula}}

? coktan
y = sin x ile x ekseni arasında [0, π] aralığındaki alan nedir?
- 1
* 2
- π
- 0
- π/2
> ∫₀^π sin x dx = [−cos x]₀^π = 2. {{neden: Aralıkta sinüs pozitif olduğundan doğrudan integral al}}

? coktan
y = x³ ile y = x eğrileri arasındaki toplam alan nedir?
- 0
- 1/4
* 1/2
- 1
- 1/8
> Kesişim x = −1, 0, 1. [−1, 0]'da x³ ≥ x, [0, 1]'de x ≥ x³. Her parça 1/4 ⇒ toplam 1/2. {{neden: Kesişim noktalarını ve her aralıkta üstteki eğriyi belirle ¦ Simetriden yararlanarak tek parçanın alanını bul ¦ İki eşit parçayı topla}}

? coktan
y = 1/x, 1 ≤ x ≤ 2 eğrisi altındaki bölge x ekseni etrafında döndürülürse hacim nedir?
- π ln 2
- π
- 2π
* π/2
- π/4
> π ∫₁² 1/x² dx = π[−1/x]₁² = π(1 − 1/2) = π/2. {{neden: Disk yöntemi hacim formülünü uygula}}

? dy
Kabuk yönteminde y ekseni etrafında hacim V = 2π ∫ₐᵇ x f(x) dx formülüyle hesaplanır.
= doğru
> x yarıçaplı, f(x) yükseklikli, dx kalınlıklı silindirik kabuğun hacmi 2πx f(x) dx'tir.

? klasik
y = x² + 1 ve y = 3 − x² eğrileri arasında kalan bölgenin alanını bulunuz.
= Kesişim: x² + 1 = 3 − x² ⇒ 2x² = 2 ⇒ x = ±1. Aralıkta (ör. x = 0: 3 > 1) üstteki y = 3 − x². A = ∫₋₁¹ [(3 − x²) − (x² + 1)] dx = ∫₋₁¹ (2 − 2x²) dx = [2x − 2x³/3]₋₁¹ = (2 − 2/3) − (−2 + 2/3) = 8/3. Puanlama: kesişim 3, üst/alt belirleme 2, integral 4, sonuç 1. {{neden: İki eğriyi birbirine eşitle ¦ Benzer terimleri topla ¦ Kesişim noktalarını bul ¦ Test noktasıyla üstteki eğriyi belirle ¦ Üstteki eğriden alttakini çıkarıp integrali al}}
> Simetrik aralıkta çift fonksiyon olduğu fark edilirse 2∫₀¹ ile daha hızlı hesaplanır.

## zor

? coktan
x = y² eğrisi ile y = x − 2 doğrusu arasındaki alan nedir?
- 7/2
- 4
- 5
- 11/2
* 9/2
> y'ye göre: x = y² (sol) ve x = y + 2 (sağ). Kesişim y² = y + 2 ⇒ y = −1, 2. ∫₋₁² (y + 2 − y²) dy = 9/2. {{neden: Eğrileri y cinsinden yazıp sağ ve solu belirle ¦ İki eğriyi birbirine eşitle ¦ İkinci derece denklemi çözüp sınırları bul ¦ Sağdaki eğriden soldakini çıkarıp y integrali al}}

? coktan
y = x² − 2x eğrisi ile x ekseni arasında [0, 3] aralığındaki toplam alan nedir?
* 8/3
- 0
- 4/3
- 2
- 3
> x = 2'de işaret değişir. [0, 2]: ∫ −(x² − 2x) = 4/3. [2, 3]: ∫ (x² − 2x) = 4/3. Toplam 8/3. (Doğrudan ∫₀³ = 0 net alandır.) {{neden: İşaret değişim noktasından ayırıp ayrı ayrı integral al ¦ İki bölgenin alanlarını topla}}

? coktan
y = x² ve y = 4 arasındaki bölge y ekseni etrafında döndürülürse oluşan hacim nedir?
- 4π
* 8π
- 16π
- 32π/3
- 64π/5
> Kabuk: 2π ∫₀² x(4 − x²) dx = 2π(8 − 4) = 8π. (Disk/y'ye göre: π∫₀⁴ y dy = 8π.) {{neden: Kabuk yöntemiyle y ekseni etrafında hacmi kur ¦ Alternatif olarak y eksenine göre disk yöntemiyle doğrula}}

? coktan
y = ln(cos x) eğrisinin [0, π/4] aralığındaki yay uzunluğu nedir?
- √2
- π/4
* ln(1 + √2)
- ln 2
- 1
> f′ = −tan x ⇒ √(1 + tan²x) = sec x. ∫₀^{π/4} sec x dx = [ln|sec x + tan x|]₀^{π/4} = ln(√2 + 1). {{neden: Zincir kuralıyla eğrinin türevini al ¦ Trigonometrik özdeşlikle sadeleştirip yay uzunluğu integralini al}}

? coktan
y = x, y = 0 ve x = 1 ile sınırlı bölge x = 2 doğrusu etrafında döndürülürse hacim nedir?
- π/3
- 2π/3
- π
* 4π/3
- 5π/3
> Kabuk: yarıçap 2 − x, yükseklik x. V = 2π ∫₀¹ (2 − x)x dx = 2π(1 − 1/3) = 4π/3. {{neden: Dönme eksenine uzaklığı yarıçap alıp kabuk integrali kur}}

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
> [0, √3]'te f ≤ 0. ∫₀^{√3} (3x − x³) dx = 3 · 3/2 − 9/4 = 9/4. {{neden: Eğri negatif olduğundan ters işaretli integral al}}

? dy
y = √x ve y = x arasındaki bölgenin x ekseni etrafında dönmesiyle oluşan hacim π/6'dır.
= doğru
> Pul: R = √x, r = x (0 ≤ x ≤ 1). π ∫₀¹ (x − x²) dx = π(1/2 − 1/3) = π/6. {{neden: Pul yöntemi için dış ve iç yarıçapları belirle ¦ Pul hacim formülünü uygula}}

? klasik
y = 2x − x² eğrisi ile x ekseni arasındaki bölge (a) x ekseni etrafında, (b) y ekseni etrafında döndürülüyor. Her iki hacmi bulunuz.
= Kesişim 2x − x² = 0 ⇒ x = 0, 2. (a) Disk: V = π ∫₀² (2x − x²)² dx = π ∫₀² (4x² − 4x³ + x⁴) dx = π(32/3 − 16 + 32/5) = 16π/15. (b) Kabuk: V = 2π ∫₀² x(2x − x²) dx = 2π ∫₀² (2x² − x³) dx = 2π(16/3 − 4) = 8π/3. Puanlama: kesişim 2, (a) kurulum 2 + hesap 2, (b) kurulum 2 + hesap 2. {{neden: Eğriyi sıfıra eşitle ¦ Kesişim noktalarını bul ¦ Disk yöntemiyle kareyi açıp integrali al ¦ Kabuk yöntemiyle hacim integralini al}}
> Aynı bölge farklı eksenlerde döndürüldüğünde farklı hacimler çıkar; eksene göre yöntem seçmek işi çok kolaylaştırır.

? klasik
y = x² ve y = √x eğrileri arasındaki bölgenin alanını ve bu bölgenin x ekseni etrafında dönmesiyle oluşan cismin hacmini bulunuz.
= Kesişim x² = √x ⇒ x = 0, 1. (0, 1)'de √x ≥ x². Alan: ∫₀¹ (√x − x²) dx = 2/3 − 1/3 = 1/3. Hacim (pul, R = √x, r = x²): π ∫₀¹ (x − x⁴) dx = π(1/2 − 1/5) = 3π/10. Puanlama: kesişim 2, alan 4, hacim kurulumu 2, hacim sonucu 2. {{neden: İki eğriyi birbirine eşitle ¦ Kesişim noktalarını bul ¦ Aralıkta üstteki eğriyi belirle ¦ Üstteki eğriden alttakini çıkarıp alan integralini al ¦ Pul yöntemiyle hacim integralini al}}
> Pul yönteminde kareler ayrı ayrı alınır: π(R² − r²), π(R − r)² değil.

## kolay

? klasik
y = x² eğrisi, x ekseni ve x = 3 doğrusu arasında kalan bölgenin alanını bulunuz.
= A = ∫₀³ x² dx = [x³/3]₀³ = 9. Puanlama: integral kurulumu 4, hesap 4, sonuç 2. {{neden: Belirli integral kurup kuvvet kuralıyla alanı bul}}
> Eğri x ekseninin üstündeyse alan doğrudan belirli integraldir.

? klasik
y = 4 − x² parabolü ile x ekseni arasında kalan bölgenin alanını bulunuz.
= Kesişim x = ±2. A = ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 32/3. Puanlama: kesişim 3, integral 5, sonuç 2. {{neden: Parabolü sıfıra eşitleyerek sınırları bul ¦ Belirli integrali alıp sınırları yerine koy}}
> Önce eğrinin x eksenini kestiği noktalar bulunur.

? klasik
y = x ve y = x³ eğrileri arasında [0, 1] aralığındaki alanı bulunuz.
= (0, 1)'de x ≥ x³ (ör. x = 1/2: 1/2 > 1/8). A = ∫₀¹ (x − x³) dx = 1/2 − 1/4 = 1/4. Puanlama: üst/alt belirleme 4, integral 4, sonuç 2. {{neden: Test noktasıyla aralıkta üstteki eğriyi belirle ¦ Üstteki eğriden alttakini çıkarıp integrali al}}
> Üstteki fonksiyonu bir test noktasıyla belirle.

? klasik
y = x, 0 ≤ x ≤ 2 doğrusu x ekseni etrafında döndürülüyor. Oluşan koninin hacmini disk yöntemiyle bulunuz ve koni formülüyle kontrol ediniz.
= V = π∫₀² x² dx = 8π/3. Koni: yarıçap 2, yükseklik 2 ⇒ (1/3)π · 4 · 2 = 8π/3 ✓. Puanlama: disk kurulumu 4, hesap 4, kontrol 2. {{neden: Disk yöntemiyle hacim integralini al ¦ Oluşan koninin yarıçap ve yüksekliğini belirle ¦ Geometrik koni hacim formülüyle sonucu doğrula}}
> Bilinen geometrik cisimlerle kontrol hataları yakalar.

? klasik
y = √x, 0 ≤ x ≤ 9 eğrisi x ekseni etrafında döndürülüyor. Hacmi bulunuz.
= V = π∫₀⁹ x dx = π · 81/2 = 81π/2. Puanlama: kurulum 4, hesap 4, sonuç 2. {{neden: Disk yöntemiyle hacim integralini al}}
> Disk yönteminde f(x)² alınır: (√x)² = x.

? klasik
y = x²/2 eğrisinin [0, 1] aralığındaki yay uzunluğu için integral ifadesini yazınız.
= f′(x) = x ⇒ L = ∫₀¹ √(1 + x²) dx. Puanlama: türev 4, formül 4, integral 2. {{neden: Eğrinin türevini al ¦ Türevi yay uzunluğu formülünde yerine koy}}
> Yay uzunluğu formülü: ∫ √(1 + f′²) dx.

## orta

? klasik
y = x² ve y = x + 2 eğrileri arasında kalan bölgenin alanını bulunuz.
= Kesişim x² = x + 2 ⇒ x = −1, 2. Üstteki y = x + 2. A = ∫₋₁² (x + 2 − x²) dx = [x²/2 + 2x − x³/3]₋₁² = (2 + 4 − 8/3) − (1/2 − 2 + 1/3) = 10/3 + 7/6 = 9/2. Puanlama: kesişim 3, üst/alt 2, integral 4, sonuç 1. {{neden: İki eğriyi birbirine eşitle ¦ Denklemi çözerek sınırları bul ¦ Aralıkta üstteki eğriyi belirle ¦ Üstteki eğriden alttakini çıkarıp integrali al}}
> Kesişim noktaları integralin sınırlarıdır.

? klasik
y = x² ve y = 2x arasındaki bölge x ekseni etrafında döndürülüyor. Hacmi pul yöntemiyle bulunuz.
= Kesişim x = 0, 2; R = 2x, r = x². V = π∫₀² (4x² − x⁴) dx = π(32/3 − 32/5) = 64π/15. Puanlama: R ve r 3, kurulum 3, hesap 4. {{neden: İki eğriyi eşitleyerek sınırları bul ¦ Dış ve iç yarıçapları belirle ¦ Pul yöntemiyle hacim integralini al}}
> Pul yönteminde R² − r² kullanılır, (R − r)² değil.

? klasik
y = 2x − x² eğrisi ile x ekseni arasındaki bölge y ekseni etrafında döndürülüyor. Hacmi kabuk yöntemiyle bulunuz.
= V = 2π∫₀² x(2x − x²) dx = 2π[2x³/3 − x⁴/4]₀² = 2π(16/3 − 4) = 8π/3. Puanlama: kurulum 4, hesap 4, sonuç 2. {{neden: Kabuk yöntemiyle hacim integralini kur ve al}}
> Y ekseni etrafında dönmede kabuk yöntemi x cinsinden çalışmayı sağlar.

? klasik
y = (2/3)(x − 1)^(3/2) eğrisinin [1, 4] aralığındaki yay uzunluğunu bulunuz.
= f′ = √(x − 1) ⇒ √(1 + f′²) = √x. L = ∫₁⁴ √x dx = (2/3)[x^(3/2)]₁⁴ = (2/3)(8 − 1) = 14/3. Puanlama: türev 3, sadeleştirme 3, integral 4. {{neden: Kuvvet ve zincir kuralıyla eğrinin türevini al ¦ Yay uzunluğu karekök ifadesini sadeleştir ¦ Belirli integrali al}}
> Yay uzunluğu sorularında kök içi genellikle tam kareye ya da basit ifadeye dönüşür.

? klasik
y = sin x ile y = cos x arasında [0, π/4] aralığındaki alanı bulunuz.
= Bu aralıkta cos x ≥ sin x. A = ∫₀^(π/4) (cos x − sin x) dx = [sin x + cos x]₀^(π/4) = √2 − 1. Puanlama: üst/alt 3, integral 5, sonuç 2. {{neden: Üstteki eğriyi belirleyip farkın integralini al}}
> π/4'te iki eğri kesişir; aralık bu noktaya kadardır.

? klasik
y = 1/x, x = 1, x = 3 ve x ekseni arasındaki bölgenin alanını ve bu bölgenin x ekseni etrafında dönmesiyle oluşan hacmi bulunuz.
= A = ∫₁³ dx/x = ln 3. V = π∫₁³ dx/x² = π[−1/x]₁³ = π(1 − 1/3) = 2π/3. Puanlama: alan 5, hacim 5. {{neden: Eğri altındaki alan için logaritmik integrali al ¦ Disk yöntemiyle hacim integralini al}}
> Aynı bölge için alan ve hacim formülleri farklıdır: f ve πf².

## zor

? klasik
x = y² ve x = 2 − y² eğrileri arasındaki bölgenin alanını bulunuz.
= Kesişim y² = 2 − y² ⇒ y = ±1. y'ye göre: sağdaki x = 2 − y², soldaki x = y². A = ∫₋₁¹ (2 − 2y²) dy = [2y − 2y³/3]₋₁¹ = 8/3. Puanlama: kesişim 2, y'ye göre kurulum 4, hesap 4. {{neden: İki eğriyi birbirine eşitle ¦ Sınırları bulup sağ ve sol eğrileri belirle ¦ Sağdaki eğriden soldakini çıkarıp y integrali al}}
> x = h(y) biçimli eğrilerde y'ye göre integral almak daha kolaydır.

? klasik
Yarıçapı r ve yüksekliği h olan dik dairesel koninin hacmini integralle türetiniz.
= Koni, y = (r/h)x doğrusunun 0 ≤ x ≤ h aralığında x ekseni etrafında dönmesidir. V = π∫₀ʰ (r²/h²)x² dx = π(r²/h²)(h³/3) = πr²h/3. Puanlama: doğru denklemi 3, kurulum 3, hesap 4. {{neden: Koniyi oluşturan doğru denklemini ve aralığı yaz ¦ Disk yöntemiyle hacim integralini al}}
> Geometrik formüller integralle türetilebilir.

? klasik
y = x² ve y = 4 arasındaki bölge y = 4 doğrusu etrafında döndürülüyor. Oluşan cismin hacmini bulunuz.
= Disk yarıçapı 4 − x² (dönme ekseni y = 4). V = π∫₋₂² (4 − x²)² dx = 2π∫₀² (16 − 8x² + x⁴) dx = 2π(32 − 64/3 + 32/5) = 2π · 256/15 = 512π/15. Puanlama: yarıçap 3, kurulum 3, hesap 4. {{neden: Eğri ile dönme ekseni arasındaki uzaklığı yarıçap al ¦ Simetriden yararlanarak disk yöntemi integralini al}}
> Dönme ekseni x ekseni değilse yarıçap eksene olan uzaklıktır.

? klasik
y = cosh x = (eˣ + e^(−x))/2 eğrisinin [0, ln 2] aralığındaki yay uzunluğunu bulunuz.
= f′ = sinh x ⇒ √(1 + sinh²x) = cosh x. L = ∫₀^(ln 2) cosh x dx = sinh(ln 2) = (2 − 1/2)/2 = 3/4. Puanlama: türev 3, özdeşlik 3, integral 4. {{neden: Yay uzunluğu formülü için f fonksiyonunun türevini al ¦ Hiperbolik özdeşlikle kökü sadeleştir, yay uzunluğu integralini alıp sınırları yerleştir}}
> cosh²x − sinh²x = 1 özdeşliği kökü yok eder.

? klasik
y = x³ − 4x eğrisi ile x ekseni arasında [−2, 2] aralığındaki toplam alanı bulunuz; ∫₋₂² (x³ − 4x) dx değeriyle karşılaştırınız.
= Kökler −2, 0, 2. [−2, 0]'da f ≥ 0, [0, 2]'de f ≤ 0. Her parça ∫₀² (4x − x³) dx = 8 − 4 = 4 ⇒ toplam alan 8. Net integral 0 (tek fonksiyon). Puanlama: işaret analizi 3, parçalar 4, karşılaştırma 3. {{neden: İşaret değişim köklerini belirle, simetriden yararlanıp bir parçanın alan integralini al ¦ Parçaların alanlarını topla; simetrik aralıkta tek fonksiyonun net integrali sıfırlanır}}
> Alan her zaman pozitiftir; net integral ise işaretli alanların toplamıdır.
