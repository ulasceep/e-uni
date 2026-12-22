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
- 3x³ + 2x² + C
* x³ + x² + C
- x³ + 2x + C
- x² + x + C
> Her terimin ayrı integrali: 3 · x³/3 + 2 · x²/2 = x³ + x².

? coktan
∫ cos x dx nedir?
- −sin x + C
- −cos x + C
- cos x + C
* sin x + C
- tan x + C
> (sin x)′ = cos x olduğundan ∫ cos x dx = sin x + C.

? coktan
∫ 1/x dx nedir?
- x⁰/0 + C
- −1/x² + C
- 1/x² + C
- eˣ + C
* ln|x| + C
> Kuvvet formülü n = −1'de kullanılamaz; ∫ 1/x dx = ln|x| + C. {{neden:  ¦ Doğal logaritmanın ters türev kuralını uygula}}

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
- (3/2)x^(3/2) + C
* (2/3)x^(3/2) + C
- x^(3/2) + C
- 2√x + C
> √x = x^(1/2) ⇒ x^(3/2)/(3/2) = (2/3)x^(3/2). {{neden: Kökü rasyonel üs biçiminde yaz ¦ Kuvvet kuralıyla integrali al}}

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
- 2(x² + 1)⁶/6 + C
- x²(x² + 1)⁶/6 + C
* (x² + 1)⁶/6 + C
- 5(x² + 1)⁴ + C
> u = x² + 1, du = 2x dx ⇒ ∫ u⁵ du = u⁶/6. {{neden: İç ifadeye u diyerek değişken değiştir ¦ Kuvvet kuralıyla u'ya göre integral al}}

? coktan
∫ x cos(x²) dx nedir?
- sin(x²) + C
- 2 sin(x²) + C
- −(1/2) sin(x²) + C
- x² sin(x²)/2 + C
* (1/2) sin(x²) + C
> u = x², du = 2x dx ⇒ (1/2)∫ cos u du = (1/2) sin(x²). {{neden: İç ifadeye u diyerek değişken değiştir ¦ Sabiti dışarı alıp kosinüsün integralini al ve geri dön}}

? coktan
∫ e^(3x) dx nedir?
* (1/3)e^(3x) + C
- e^(3x) + C
- 3e^(3x) + C
- e^(3x)/(3x) + C
- e^(3x + 1)/(3x + 1) + C
> İç fonksiyon 3x doğrusal ⇒ sonuç 1/3 ile çarpılır.

? coktan
∫ (x² + 1)/x dx (x > 0) nedir?
- (x³/3 + x)/(x²/2) + C
* x²/2 + ln x + C
- x + 1/x + C
- x²/2 − 1/x² + C
- x²/2 + 1/x + C
> Önce böl: x + 1/x. İntegral: x²/2 + ln x + C.

? coktan
∫ tan x dx nedir?
- sec²x + C
- ln|cos x| + C
* −ln|cos x| + C
- ln|sin x| + C
- tan²x/2 + C
> tan x = sin x/cos x; u = cos x, du = −sin x dx ⇒ −∫ du/u = −ln|cos x|. {{neden: Tanjantı sinüs ve kosinüs oranıyla yaz ¦ Paydaya u diyerek değişken değiştir ¦ Logaritma integralini alıp x değişkenine geri dön}}

? coktan
∫ 2x/(x² + 4) dx nedir?
- 2 ln(x² + 4) + C
- arctan(x/2) + C
- 1/(x² + 4) + C
* ln(x² + 4) + C
- ln|x| + C
> Pay paydanın türevi: ∫ f′/f = ln|f|. x² + 4 > 0 olduğundan mutlak değer gerekmez. {{neden: -}}

? coktan
f′(x) = 6x² − 2 ve f(1) = 5 ise f(x) nedir?
- 2x³ − 2x
- 2x³ − 2x + 3
- 6x³ − 2x + 1
- 12x
* 2x³ − 2x + 5
> f(x) = 2x³ − 2x + C, f(1) = 2 − 2 + C = 5 ⇒ C = 5. {{neden: İntegral alıp başlangıç koşulunu yerine koy ¦ İntegral sabitini denklemden çek}}

? coktan
∫ 1/x² dx nedir?
* −1/x + C
- ln(x²) + C
- 1/x + C
- −2/x³ + C
- x⁻³/3 + C
> x⁻² ⇒ x⁻¹/(−1) = −1/x. {{neden: Kesri negatif üs biçiminde yaz ¦ Kuvvet kuralıyla integrali al}}

? dy
∫ cos(5x) dx = 5 sin(5x) + C'dir.
= yanlış
> İç fonksiyon 5x için sonuç 1/5 ile çarpılır: (1/5) sin(5x) + C. Türev alarak kontrol: [(1/5) sin 5x]′ = cos 5x.

? klasik
Bir cismin ivmesi a(t) = 6t − 4 (m/s²), başlangıç hızı v(0) = 3 m/s ve başlangıç konumu s(0) = 2 m'dir. Hız ve konum fonksiyonlarını bulunuz; t = 2 s'deki konumu hesaplayınız.
= v(t) = ∫ (6t − 4) dt = 3t² − 4t + C₁; v(0) = 3 ⇒ C₁ = 3 ⇒ v(t) = 3t² − 4t + 3. s(t) = ∫ (3t² − 4t + 3) dt = t³ − 2t² + 3t + C₂; s(0) = 2 ⇒ C₂ = 2 ⇒ s(t) = t³ − 2t² + 3t + 2. s(2) = 8 − 8 + 6 + 2 = 8 m. Puanlama: hız integrali ve C₁ 4, konum integrali ve C₂ 4, s(2) 2. {{neden: Hız için ivmenin integralini al ¦  ¦ Başlangıç hızıyla ilk sabiti belirle ¦ Bulunan sabiti hız ifadesine yerleştir ¦ Konum için hızın integralini al ¦  ¦ Başlangıç konumuyla ikinci sabiti belirle ¦ Bulunan sabiti konum ifadesine yerleştir ¦ İstenen zamanı konum fonksiyonunda yerine koy}}
> Her integral adımında yeni bir sabit çıkar; her biri ayrı başlangıç koşuluyla bulunur.

## zor

? coktan
∫ eˣ/(1 + e^(2x)) dx nedir?
- ln(1 + e^(2x)) + C
* arctan(eˣ) + C
- arcsin(eˣ) + C
- (1/2) ln(1 + e^(2x)) + C
- eˣ arctan x + C
> u = eˣ, du = eˣ dx ⇒ ∫ du/(1 + u²) = arctan u = arctan(eˣ). {{neden: Üstel ifadeye u diyerek değişken değiştir ¦ Arktanjant integral kuralını uygulayıp x'e geri dön}}

? coktan
∫ (ln x)/x dx nedir?
- ln(ln x) + C
- ln x + C
* (ln x)²/2 + C
- 1/x² + C
- x ln x − x + C
> u = ln x, du = dx/x ⇒ ∫ u du = u²/2. {{neden: Logaritmaya u diyerek değişken değiştir ¦ Kuvvet kuralıyla u'ya göre integral al}}

? coktan
∫ sin³x cos x dx nedir?
- cos⁴x/4 + C
- −sin⁴x/4 + C
- sin²x/2 + C
* sin⁴x/4 + C
- 3 sin²x cos²x + C
> u = sin x, du = cos x dx ⇒ ∫ u³ du = u⁴/4. {{neden: Sinüse u diyerek değişken değiştir ¦ Kuvvet kuralıyla u'ya göre integral al}}

? coktan
∫ x√(x − 1) dx nedir?
- (2/3)x(x − 1)^(3/2) + C
- (x²/2)(2/3)(x − 1)^(3/2) + C
- (2/5)(x − 1)^(5/2) + C
- (2/3)(x − 1)^(3/2) + C
* (2/5)(x − 1)^(5/2) + (2/3)(x − 1)^(3/2) + C
> u = x − 1 ⇒ x = u + 1. ∫ (u + 1)u^(1/2) du = ∫ (u^(3/2) + u^(1/2)) du = (2/5)u^(5/2) + (2/3)u^(3/2). {{neden: Kök içine u diyerek değişken değiştir ¦ Öndeki x çarpanını u cinsinden yaz ¦ Çarpımı dağıtıp kuvvet kuralıyla terim terim integral al}}

? coktan
f″(x) = 12x, f′(0) = 1 ve f(0) = 2 ise f(1) kaçtır?
* 5
- 3
- 4
- 6
- 7
> f′ = 6x² + C₁, C₁ = 1 ⇒ f′ = 6x² + 1. f = 2x³ + x + C₂, C₂ = 2 ⇒ f(1) = 2 + 1 + 2 = 5. {{neden: İntegral alıp ilk başlangıç koşulunu kullan ¦ Bulunan sabiti birinci türeve yerleştir ¦ Tekrar integral alıp ikinci başlangıç koşulunu kullan ¦ İstenen noktayı fonksiyonda yerine koy}}

? coktan
∫ 1/(x ln x) dx (x > 1) nedir?
- ln x + C
* ln(ln x) + C
- 1/ln x + C
- (ln x)²/2 + C
- x ln x + C
> u = ln x, du = dx/x ⇒ ∫ du/u = ln|u| = ln(ln x) (x > 1 için ln x > 0). {{neden: Logaritmaya u diyerek değişken değiştir ¦ Logaritma kuralını uygulayıp x'e geri dön}}

? coktan
∫ sec²(3x) dx nedir?
- tan(3x) + C
- 3 tan(3x) + C
* (1/3) tan(3x) + C
- sec(3x) tan(3x) + C
- (1/3) sec³(3x) + C
> (tan u)′ = sec²u ve iç fonksiyon 3x ⇒ 1/3 çarpanı. {{neden: Ters türev kuralını ve iç katsayıyı belirle ¦ Zincir kuralını dengelemek için iç türeve böl}}

? dy
F ve G aynı fonksiyonun iki ters türevi ise F − G sabittir.
= doğru
> (F − G)′ = f − f = 0. Türevi her yerde sıfır olan fonksiyon (bir aralıkta) sabittir.

? klasik
∫ x/√(1 − x²) dx ve ∫ 1/√(1 − x²) dx integrallerini hesaplayınız; iki integralin neden farklı yöntemle çözüldüğünü açıklayınız.
= Birincisi: u = 1 − x², du = −2x dx ⇒ x dx = −du/2. ∫ (−1/2) u^(−1/2) du = −u^(1/2) + C = −√(1 − x²) + C. İkincisi temel formüldür: ∫ 1/√(1 − x²) dx = arcsin x + C. Fark: birincide paydaki x, kök içindeki 1 − x²'nin türevinin (sabit çarpan hariç) bir parçasıdır, bu yüzden değişken değiştirme işe yarar. İkincide payda x yoktur; ifade doğrudan arcsin'in türevidir. Puanlama: birinci integral 4, ikinci integral 3, açıklama 3. {{neden: Kök içine u diyerek değişken değiştir ¦ Paydaki diferansiyel ifadeyi du cinsinden yalnız bırak}}
> Benzer görünen iki integralin yöntemini paydaki ifade belirler: iç fonksiyonun türevi varsa u-yerine koyma, yoksa tablo formülü.

? klasik
Bir eğrinin her noktasındaki teğet eğimi 3x² − 2x ile veriliyor ve eğri (1, 4) noktasından geçiyor. Eğrinin denklemini bulunuz ve x = 2'deki y değerini hesaplayınız.
= Eğim y′ = 3x² − 2x ⇒ y = x³ − x² + C. (1, 4): 1 − 1 + C = 4 ⇒ C = 4. Eğri y = x³ − x² + 4. x = 2: y = 8 − 4 + 4 = 8. Puanlama: integral 4, C'nin bulunması 3, denklem 1, y(2) 2. {{neden:  ¦ İntegral alıp verilen noktayı denklemde yerine koy ¦ İntegral sabitini denklemden çek ¦ Bulunan sabiti eğri denklemine yerleştir ¦ İstenen x değerini denklemde yerine koy}}
> "Teğet eğimi" türev demektir; eğriyi bulmak için integral alınır, verilen nokta C'yi belirler.

## kolay

? klasik
∫ (6x² − 4x + 3) dx integralini hesaplayınız ve sonucunuzu türev alarak kontrol ediniz.
= ∫ = 2x³ − 2x² + 3x + C. Kontrol: (2x³ − 2x² + 3x + C)′ = 6x² − 4x + 3 ✓. Puanlama: integral 6, C 2, kontrol 2.
> Belirsiz integralde C sabiti unutulmamalıdır.

? klasik
∫ (√x + 1/x²) dx integralini hesaplayınız.
= ∫ x^(1/2) dx + ∫ x⁻² dx = (2/3)x^(3/2) − 1/x + C. Puanlama: üslü yazım 3, her terim 3, sonuç 1. {{neden: Terimleri üslü yazıp kuvvet kuralıyla ayrı ayrı integral al}}
> Kök ve kesirleri önce üslü biçime çevir.

? klasik
∫ (3 cos x − 2 sin x) dx integralini hesaplayınız.
= 3 sin x + 2 cos x + C. Puanlama: her terim 4, C 2.
> ∫ sin x dx = −cos x olduğundan −2 sin x'in integrali +2 cos x'tir.

? klasik
∫ e^(5x) dx ve ∫ 1/(2x + 1) dx integrallerini hesaplayınız.
= ∫ e^(5x) dx = (1/5)e^(5x) + C. ∫ dx/(2x + 1) = (1/2) ln|2x + 1| + C. Puanlama: her integral 5.
> İç fonksiyon ax + b ise sonuç 1/a ile çarpılır.

? klasik
f′(x) = 4x − 3 ve f(2) = 5 ise f(x) fonksiyonunu bulunuz.
= f(x) = 2x² − 3x + C; f(2) = 8 − 6 + C = 5 ⇒ C = 3 ⇒ f(x) = 2x² − 3x + 3. Puanlama: integral 4, C'nin bulunması 4, sonuç 2. {{neden: Türevden fonksiyona geçmek için integral al ¦ Verilen başlangıç koşulunu yerine koy ¦ İntegral sabitini denklemden çek ¦ Bulunan sabiti fonksiyona yerleştir}}
> Başlangıç değeri C'yi tek bir sayıya sabitler.

? klasik
∫ (x² + 2x)/x dx integralini hesaplayınız (x ≠ 0).
= Böl: x + 2 ⇒ ∫ (x + 2) dx = x²/2 + 2x + C. Puanlama: sadeleştirme 4, integral 4, C 2. {{neden: Her terimi paydadaki x'e bölerek sadeleştir ¦ Kuvvet kuralıyla terim terim integral al}}
> Pay tek terimli paydaya bölünebiliyorsa önce bölmek integrali basitleştirir.

## orta

? klasik
∫ x(x² + 3)⁴ dx integralini değişken değiştirme yöntemiyle hesaplayınız.
= u = x² + 3, du = 2x dx ⇒ x dx = du/2. ∫ (1/2)u⁴ du = u⁵/10 + C = (x² + 3)⁵/10 + C. Puanlama: u seçimi 3, du 2, integral 3, geri dönüş 2. {{neden: Parantez içine u diyerek değişken değiştir ¦ Kalan diferansiyel çarpımı du cinsinden yaz ¦ Kuvvet kuralıyla integral alıp x değişkenine geri dön}}
> Sabit çarpan eksikse du'yu ona göre düzenle.

? klasik
∫ sin x cos x dx integralini iki farklı yerine koymayla hesaplayınız ve sonuçların neden farklı göründüğünü açıklayınız.
= u = sin x ⇒ sin²x/2 + C₁. u = cos x ⇒ −cos²x/2 + C₂. sin²x/2 = (1 − cos²x)/2 = 1/2 − cos²x/2: iki sonuç yalnızca sabit kadar farklıdır (C₁ = C₂ − 1/2). İkisi de doğrudur. Puanlama: iki çözüm 6, açıklama 4. {{neden: İlk yöntemde sinüse u diyerek değişken değiştir ¦ Kuvvet kuralıyla integral alıp x'e geri dön ¦ İkinci yöntemde kosinüse u diyerek değişken değiştir ¦ Eksi işaretine dikkat ederek integral al ve geri dön ¦ Pisagor özdeşliğiyle iki sonucun sabit kadar farklı olduğunu göster}}
> Ters türevler birbirinden yalnızca bir sabit kadar farklı olabilir.

? klasik
∫ 3x²/(x³ + 1) dx integralini hesaplayınız.
= Pay paydanın türevi: ∫ f′/f dx = ln|x³ + 1| + C. Puanlama: kalıbın tanınması 5, sonuç 5.
> ∫ f′(x)/f(x) dx = ln|f(x)| + C. {{neden: Pay paydanın türevi olduğundan logaritma kuralını uygula}}

? klasik
∫ cos(3x) e^(sin 3x) dx integralini hesaplayınız.
= u = sin 3x, du = 3 cos 3x dx ⇒ (1/3)∫ eᵘ du = (1/3)e^(sin 3x) + C. Puanlama: u seçimi 4, katsayı 3, sonuç 3. {{neden: Üs ifadesine u diyerek değişken değiştir ¦ Üstel integral kuralını uygulayıp x'e geri dön}}
> Üsteki ifadenin türevi dışarıdaysa u = üs seçilir.

? klasik
Bir cismin hızı v(t) = 3t² − 2t (m/s) ve t = 0'da konumu s(0) = 4 m'dir. s(t) fonksiyonunu ve t = 3 s'deki konumu bulunuz.
= s(t) = t³ − t² + C; s(0) = 4 ⇒ C = 4 ⇒ s(t) = t³ − t² + 4. s(3) = 27 − 9 + 4 = 22 m. Puanlama: integral 4, C 3, s(3) 3. {{neden: Konum için hızın integralini al ¦  ¦ Başlangıç koşulundan sabiti belirle ¦ Bulunan sabiti konum fonksiyonuna yerleştir ¦ İstenen zamanı konum fonksiyonunda yerine koy}}
> Konum, hızın integralidir; başlangıç konumu sabiti belirler.

? klasik
∫ 1/(x² + 16) dx integralini hesaplayınız.
= ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C ⇒ (1/4) arctan(x/4) + C. Puanlama: formül 5, a = 4 2, sonuç 3. {{neden: Standart arktanjant integral formülünü kullan ¦ Sabit a değerini formülde yerine koy}}
> Türev alarak kontrol: [(1/4) arctan(x/4)]′ = (1/4) · (1/4)/(1 + x²/16) = 1/(x² + 16). {{neden: Zincir kuralıyla türev alıp integralin içini doğrula}}

## zor

? klasik
∫ x/√(x + 1) dx integralini hesaplayınız.
= u = x + 1 ⇒ x = u − 1, dx = du. ∫ (u − 1)/√u du = ∫ (u^(1/2) − u^(−1/2)) du = (2/3)u^(3/2) − 2u^(1/2) + C = (2/3)(x + 1)^(3/2) − 2√(x + 1) + C. Puanlama: dönüşüm 3, x'in u cinsinden yazılması 3, integral 3, sonuç 1. {{neden: Kök içine u diyerek değişken değiştir ¦ Paydaki x'i ve diferansiyeli u cinsinden yaz ¦ Kesri ayırıp kuvvet kuralıyla integral al ve x'e geri dön}}
> Payda x kalırsa onu da u cinsinden ifade etmek gerekir.

? klasik
∫ tan³x sec²x dx integralini hesaplayınız.
= u = tan x, du = sec²x dx ⇒ ∫ u³ du = tan⁴x/4 + C. Puanlama: u seçimi 5, integral 3, sonuç 2. {{neden: Tanjanta u diyerek değişken değiştir ¦ Kuvvet kuralıyla integral alıp x'e geri dön}}
> sec²x, tan x'in türevidir.

? klasik
f″(x) = 6x + 2, f′(1) = 5 ve f(0) = −1 ise f(x)'i bulunuz.
= f′ = 3x² + 2x + C₁; f′(1) = 5 ⇒ C₁ = 0 ⇒ f′ = 3x² + 2x. f = x³ + x² + C₂; f(0) = −1 ⇒ C₂ = −1 ⇒ f(x) = x³ + x² − 1. Puanlama: ilk integral ve C₁ 5, ikinci integral ve C₂ 5. {{neden: İkinci türevin integralini alarak birinci türevi yaz ¦  ¦ İlk koşulu yerine koyarak sabiti belirle ¦ Bulunan sabiti birinci türeve yerleştir ¦ Tekrar integral alarak f fonksiyonunu yaz ¦  ¦ İkinci koşulu yerine koyarak sabiti belirle ¦ Bulunan sabiti fonksiyona yerleştir}}
> İkinci türev verilince iki integral ve iki sabit gerekir.

? klasik
∫ eˣ/(eˣ + 1)² dx integralini hesaplayınız.
= u = eˣ + 1, du = eˣ dx ⇒ ∫ u⁻² du = −1/u + C = −1/(eˣ + 1) + C. Puanlama: u seçimi 4, integral 4, sonuç 2. {{neden: Paydadaki tabana u diyerek değişken değiştir ¦ Kuvvet kuralıyla integral alıp x'e geri dön}}
> Paydadaki ifadenin türevi payda görünüyorsa u = payda seçilir.

? klasik
∫ (2x + 3)/(x² + 3x + 7) dx ve ∫ 1/(x² + 2x + 5) dx integrallerini hesaplayınız.
= Birincisi: pay paydanın türevi ⇒ ln(x² + 3x + 7) + C (payda her zaman pozitif). İkincisi: kareye tamamla x² + 2x + 5 = (x + 1)² + 4 ⇒ (1/2) arctan((x + 1)/2) + C. Puanlama: birinci 4, kareye tamamlama 3, ikinci 3. {{neden:  ¦ Logaritma kuralını uygula ¦ Arktanjant formuna getirmek için paydayı kareye tamamla ¦ Standart arktanjant integral formülünü uygula}}
> Pay paydanın türevi değilse ve payda çarpanlara ayrılmıyorsa kareye tamamlanır.
