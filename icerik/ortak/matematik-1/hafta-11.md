# 11. Hafta: Belirli İntegral

## kolay

? coktan
∫₀² x² dx kaçtır?
- 2
- 4
- 4/3
* 8/3
- 8
> [x³/3]₀² = 8/3 − 0 = 8/3. {{neden: Kuvvet kuralıyla ters türev alıp sınırları yerine koy}}

? coktan
∫₀^π sin x dx kaçtır?
- 0
- 1
- −2
- π
* 2
> [−cos x]₀^π = −cos π + cos 0 = 1 + 1 = 2. {{neden: Sinüsün ters türevini alıp sınır farkını yaz}}

? coktan
∫₁^e (1/x) dx kaçtır?
* 1
- e
- 0
- e − 1
- 1/e
> [ln x]₁^e = ln e − ln 1 = 1. {{neden: Logaritma ters türevini alıp sınır değerlerini çıkar}}

? coktan
∫₂² (x³ + 5) dx kaçtır?
- 13
* 0
- 26
- 8
- Hesaplanamaz
> Alt ve üst sınır aynı ise integral sıfırdır.

? coktan
∫₀³ f(x) dx = 7 ise ∫₃⁰ f(x) dx kaçtır?
- 7
- 0
* −7
- 1/7
- 21
> Sınırların yeri değişince işaret değişir.

? coktan
∫₀¹ (2x + 1) dx kaçtır?
- 1
- 3
- 3/2
* 2
- 0
> [x² + x]₀¹ = 1 + 1 = 2. {{neden: Terim terim ters türev alıp sınırları uygula}}

? coktan
d/dx ∫₀ˣ (t² + 1) dt aşağıdakilerden hangisidir?
- x³/3 + x
- 2x
- t² + 1
- 0
* x² + 1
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
> Aralık bölme özelliği: ∫₀³ = ∫₀¹ + ∫₁³ = 2 + 5 = 7. {{neden: -}}

## orta

? coktan
∫₀¹ 2x(x² + 1)³ dx kaçtır?
* 15/4
- 4
- 16/4
- 3
- 1/4
> u = x² + 1; sınırlar 1 → 2. ∫₁² u³ du = [u⁴/4]₁² = 4 − 1/4 = 15/4. {{neden: Değişken değiştirip integral sınırlarını u'ya göre güncelle ¦ Yeni sınırlarla kuvvet kuralını uygula}}

? coktan
f(x) = x², [0, 2] aralığında n = 4 alt aralık ve sağ uç noktalarla Riemann toplamı kaçtır?
- 2,25
* 3,75
- 2,67
- 4
- 1,75
> Δx = 0,5. Sağ uçlar 0,5; 1; 1,5; 2 ⇒ f değerleri 0,25; 1; 2,25; 4. Toplam 7,5 · 0,5 = 3,75. {{neden: Aralık uzunluğunu alt aralık sayısına böl ¦ Her alt aralığın sağ uç noktasını belirle ¦ Uç noktaların görüntülerini toplayıp Δx ile çarp}}

? coktan
f(x) = x² fonksiyonunun [0, 3] aralığındaki ortalama değeri nedir?
- 9
- 9/2
* 3
- 1
- 27
> (1/3)∫₀³ x² dx = (1/3)(9) = 3. {{neden: Ortalama değer formülünü uygulayıp belirli integrali al}}

? coktan
d/dx ∫₁^(x²) sin t dt aşağıdakilerden hangisidir?
- sin(x²)
- −cos(x²)
- 2x cos(x²)
* 2x sin(x²)
- sin(2x)
> ATT + zincir kuralı: f(g(x)) · g′(x) = sin(x²) · 2x.

? coktan
∫₀^(π/2) cos x dx kaçtır?
- 0
- −1
- π/2
- 2
* 1
> [sin x]₀^(π/2) = 1 − 0 = 1. {{neden: Kosinüsün ters türevini alıp sınır farkını yaz}}

? coktan
∫₋₁¹ (x⁴ + x³) dx kaçtır?
* 2/5
- 0
- 1/5
- 4/5
- 9/20
> x³ tek ⇒ katkısı 0. x⁴ çift ⇒ 2∫₀¹ x⁴ dx = 2/5. {{neden:  ¦ Simetrik aralıkta tek terim sıfırlanır ¦ Çift fonksiyon simetrisini kullanıp yarı aralıkta integral al}}

? coktan
∫₀¹ eˣ dx kaçtır?
- e
* e − 1
- 1
- e + 1
- 1/e
> [eˣ]₀¹ = e − 1. {{neden: Üstel fonksiyonun ters türevini alıp sınırları uygula}}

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
> Değişken alt sınırda: F(x) = −∫₅ˣ eᵗ² dt ⇒ F′(x) = −eˣ². {{neden: Sınırları yer değiştirirken integralin işaretini tersine çevir ¦ Analizin temel teoremiyle türev al}}

? klasik
∫₀² (3x² − 2x + 1) dx integralini hesaplayınız ve fonksiyonun bu aralıktaki ortalama değerini bulunuz.
= Ters türev F(x) = x³ − x² + x. ∫₀² = F(2) − F(0) = (8 − 4 + 2) − 0 = 6. Ortalama değer = (1/(2 − 0)) · 6 = 3. Puanlama: ters türev 4, sınırların uygulanması 3, ortalama değer 3. {{neden: Ters türevi alıp analizin temel teoremini uygula ¦ İntegral değerini aralık uzunluğuna böl}}
> Ortalama değer integralin aralık uzunluğuna bölümüdür; aralık uzunluğu (b − a) unutulmamalıdır.

## zor

? coktan
lim (n → ∞) (1/n) Σᵢ₌₁ⁿ (i/n)² limiti hangi integrale eşittir ve değeri nedir?
- ∫₀¹ x dx = 1/2
- ∫₀² x² dx = 8/3
- ∫₁² x² dx = 7/3
* ∫₀¹ x² dx = 1/3
- ∫₀¹ x³ dx = 1/4
> Δx = 1/n, xᵢ = i/n ∈ [0, 1], f(x) = x². Riemann toplamının limiti ∫₀¹ x² dx = 1/3. {{neden: Riemann toplamından aralık, adım ve fonksiyonu oku ¦ Limiti belirli integrale çevirip kuvvet kuralını uygula}}

? coktan
∫₁^e (ln x)/x dx kaçtır?
- 1
- e
- 0
- 2
* 1/2
> u = ln x, sınırlar 0 → 1. ∫₀¹ u du = 1/2. {{neden: Logaritmaya u deyip sınırları dönüştür ¦ Yeni sınırlarla kuvvet kuralını uygula}}

? coktan
F(x) = ∫₀^(x³) √(1 + t) dt ise F′(2) kaçtır?
* 36
- 3
- 12
- 6
- 24
> F′(x) = √(1 + x³) · 3x². x = 2: √9 · 12 = 36. {{neden: Analizin temel teoremiyle zincir kuralını birlikte uygula ¦ İstenen noktayı türev ifadesinde yerine koy}}

? coktan
∫₀^π |cos x| dx kaçtır?
- 0
* 2
- 1
- π
- −2
> [0, π/2]'de cos ≥ 0 ⇒ 1; [π/2, π]'de cos ≤ 0 ⇒ |…| integrali 1. Toplam 2. {{neden: Mutlak değeri açmak için kosinüsün işaretini incele ¦ İlk parçanın integralini al ve ikinci parçanın işaretini belirle ¦ Negatif parçayı işaret değiştirip integre ederek topla}}

? coktan
∫₀^(π/4) tan x sec²x dx kaçtır?
- 1
- √2/2
* 1/2
- 0
- 2
> u = tan x, sınırlar 0 → 1. ∫₀¹ u du = 1/2. {{neden: Tanjanta u deyip sınırları dönüştür ¦ Yeni sınırlarla kuvvet kuralını uygula}}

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
- x = 4
- Yerel minimum yoktur
* x = 2
> g′(x) = x² − 4 = 0 ⇒ x = ±2. g″(x) = 2x ⇒ g″(2) = 4 > 0 (min), g″(−2) < 0 (maks). {{neden: Analizin temel teoremiyle türevi alıp sıfıra eşitle ¦ Kritik noktaları denklemden belirle ¦ Sınıflandırma için ikinci türevi al ¦ İkinci türevin işaretine göre minimum ve maksimumu ayır}}

? dy
f, [a, b]'de sürekli ise (1/(b − a))∫ₐᵇ f(x) dx = f(c) olacak şekilde bir c ∈ [a, b] vardır.
= doğru
> İntegraller için ortalama değer teoremidir; sürekli fonksiyon ortalama değerini aralıkta bir yerde alır.

? klasik
∫₀¹ x√(1 − x²) dx integralini belirli integralde değişken değiştirme yöntemiyle hesaplayınız.
= u = 1 − x², du = −2x dx ⇒ x dx = −du/2. Sınırlar: x = 0 ⇒ u = 1; x = 1 ⇒ u = 0. ∫₁⁰ √u (−du/2) = (1/2)∫₀¹ u^(1/2) du = (1/2)[(2/3)u^(3/2)]₀¹ = 1/3. Puanlama: dönüşüm 3, sınırların dönüştürülmesi 3, integral 2, sonuç 2. {{neden: Kök içine u diyerek değişken değiştir ¦ Kalan diferansiyel çarpımı du cinsinden yaz ¦  ¦ Alt sınırı dönüşüm denkleminde yerine koy ¦  ¦ Üst sınırı dönüşüm denkleminde yerine koy ¦ Eksiyle sınırları çevirip kuvvet kuralıyla integrali al}}
> Eksi işareti sınırları ters çevirmek için kullanılır: −∫₁⁰ = ∫₀¹.

? klasik
Riemann toplamının limitini kullanarak ∫₀¹ x dx değerini hesaplayınız (sağ uç noktalarla).
= Δx = 1/n, xᵢ = i/n. Rₙ = Σᵢ₌₁ⁿ (i/n)(1/n) = (1/n²) Σ i = (1/n²) · n(n + 1)/2 = (n + 1)/(2n). n → ∞ iken (n + 1)/(2n) → 1/2. Dolayısıyla ∫₀¹ x dx = 1/2 (ATT ile kontrol: [x²/2]₀¹ = 1/2). Puanlama: Δx ve noktalar 2, toplamın yazılması 2, toplam formülü 3, limit 3. {{neden: Aralığı n eşit parçaya bölüp sağ uçları yaz ¦ Toplam formülünü uygulayıp sonsuzdaki limiti al ¦ Riemann limitini integral değeriyle eşleştirip ters türevle doğrula}}
> Σ i = n(n + 1)/2 formülü Riemann limiti sorularının anahtarıdır.

## kolay

? klasik
∫₁³ (2x + 1) dx integralini hesaplayınız.
= [x² + x]₁³ = (9 + 3) − (1 + 1) = 10. Puanlama: ters türev 4, sınırlar 4, sonuç 2. {{neden: Ters türev alıp üst ve alt sınır değerlerini çıkar}}
> Belirli integral: üst sınırdaki değer eksi alt sınırdaki değer.

? klasik
∫₀^(π/2) sin x dx integralini hesaplayınız ve geometrik anlamını yazınız.
= [−cos x]₀^(π/2) = 0 − (−1) = 1. sin x bu aralıkta pozitif olduğundan sonuç, eğri ile x ekseni arasındaki alandır. Puanlama: hesap 6, yorum 4.
> Fonksiyon pozitifse belirli integral alandır.

? klasik
∫₀¹ eˣ dx + ∫₁² eˣ dx toplamını tek bir integral olarak yazıp hesaplayınız.
= Aralık birleştirme: ∫₀² eˣ dx = e² − 1. Puanlama: özellik 4, hesap 4, sonuç 2.
> ∫ₐᵇ + ∫ᵦᶜ = ∫ₐᶜ. {{neden: Ardışık aralıkları birleştirme özelliğini kullan}}

? klasik
F(x) = ∫₂ˣ (t³ + 1) dt ise F′(x) ve F(2) değerlerini bulunuz.
= ATT-1: F′(x) = x³ + 1. F(2) = ∫₂² … = 0. Puanlama: F′ 6, F(2) 4. {{neden: Analizin temel teoremiyle üst sınırı yerine yaz ¦ Alt ve üst sınır eşit olduğundan integral sıfırdır}}
> Alt ve üst sınır aynı olan integral sıfırdır.

? klasik
∫₋₂² x⁵ dx integralini hesaplamadan değerini bulunuz; gerekçenizi yazınız.
= x⁵ tek fonksiyondur (f(−x) = −f(x)) ve aralık simetriktir ⇒ integral 0. Puanlama: tek fonksiyon gerekçesi 6, sonuç 4. {{neden:  ¦ Simetrik aralıkta tek fonksiyonun integrali sıfırdır}}
> Simetrik aralıkta tek fonksiyonun integrali sıfırdır.

? klasik
f(x) = 2x fonksiyonunun [0, 4] aralığındaki ortalama değerini bulunuz.
= f_ort = (1/4)∫₀⁴ 2x dx = (1/4)[x²]₀⁴ = 16/4 = 4. Puanlama: formül 4, integral 4, sonuç 2. {{neden: Ortalama değer formülünü uygulayıp belirli integrali al}}
> Ortalama değer integralin aralık uzunluğuna bölümüdür.

## orta

? klasik
∫₀² x(x² + 1)² dx integralini sınırları dönüştürerek hesaplayınız.
= u = x² + 1, du = 2x dx; x = 0 ⇒ u = 1, x = 2 ⇒ u = 5. (1/2)∫₁⁵ u² du = (1/6)[u³]₁⁵ = (125 − 1)/6 = 62/3. Puanlama: dönüşüm 3, sınırlar 3, integral 3, sonuç 1. {{neden: Parantez içine u diyerek değişken değiştir ¦  ¦ Alt sınırı u cinsinden belirle ¦ Üst sınırı u cinsinden belirle ¦ Yeni sınırlarla kuvvet kuralını uygula}}
> Sınırları u'ya dönüştürünce x'e geri dönmeye gerek kalmaz.

? klasik
d/dx ∫₀^(x²) cos t dt ifadesini hesaplayınız.
= ATT ve zincir kuralı: cos(x²) · 2x = 2x cos(x²). Puanlama: ATT 5, zincir kuralı 4, sonuç 1.
> Üst sınır x'in fonksiyonuysa f(g(x)) · g′(x).

? klasik
∫₋₁² |x| dx integralini hesaplayınız.
= ∫₋₁⁰ (−x) dx + ∫₀² x dx = 1/2 + 2 = 5/2. Puanlama: bölme 4, iki integral 4, sonuç 2. {{neden: Mutlak değeri sıfır noktasında parçalayıp ayrı ayrı integre et}}
> Mutlak değerli integralde içinin sıfır olduğu noktadan bölünür.

? klasik
f(x) = x² fonksiyonu için [0, 1] aralığında n = 4 eşit parça ve sol uç noktalarla Riemann toplamını hesaplayınız; gerçek değerle karşılaştırınız.
= Δx = 1/4, noktalar 0, 1/4, 1/2, 3/4. L₄ = (1/4)(0 + 1/16 + 1/4 + 9/16) = (1/4)(14/16) = 7/32 ≈ 0,219. Gerçek değer 1/3 ≈ 0,333; artan fonksiyonda sol uçlar eksik tahmin eder. Puanlama: Δx ve noktalar 3, toplam 4, karşılaştırma 3. {{neden: Aralığı bölüp her parçanın sol ucunu belirle ¦ Sol uç noktalarının f değerlerini toplayıp Δx ile çarp}}
> Artan fonksiyonda sol uç toplamı alt tahmin, sağ uç toplamı üst tahmindir.

? klasik
∫₁⁴ (√x − 1/√x) dx integralini hesaplayınız.
= ∫ (x^(1/2) − x^(−1/2)) dx = (2/3)x^(3/2) − 2x^(1/2). [·]₁⁴ = (16/3 − 4) − (2/3 − 2) = 4/3 + 4/3 = 8/3. Puanlama: ters türev 4, sınırlar 4, sonuç 2. {{neden: Kökleri üslü yazıp kuvvet kuralıyla ters türev al ¦ Üst ve alt sınırları ters türevde yerine koyup çıkar}}
> Üslü yazım ters türevi doğrudan verir.

? klasik
g(x) = ∫₀ˣ (t² − 1) dt fonksiyonunun kritik noktalarını ve türlerini bulunuz.
= g′(x) = x² − 1 = 0 ⇒ x = ±1. g″(x) = 2x: g″(1) = 2 > 0 ⇒ yerel min; g″(−1) = −2 < 0 ⇒ yerel maks. Puanlama: ATT 3, kritik noktalar 3, sınıflandırma 4. {{neden: Analizin temel teoremiyle türevi alıp sıfıra eşitle ¦ Kritik noktaları denklemden belirle ¦ İkinci türevi al ve ilk kritik noktada değerlendir ¦ İlk noktayı yerel minimum belirle ve diğer noktada işarete bak ¦ İkinci türev negatif olduğundan yerel maksimumdur}}
> İntegralle tanımlı fonksiyonun türevi, integrandın kendisidir.

## zor

? klasik
lim (n → ∞) (1/n) Σᵢ₌₁ⁿ (i/n)³ limitini belirli integral olarak yazıp hesaplayınız.
= Δx = 1/n, xᵢ = i/n ∈ [0, 1], f(x) = x³ ⇒ ∫₀¹ x³ dx = 1/4. Puanlama: integrale çevirme 6, hesap 4. {{neden: Riemann toplamından aralık, adım ve fonksiyonu oku ¦ Belirli integrali kuvvet kuralıyla al}}
> (1/n)Σ f(i/n) biçimindeki limitler ∫₀¹ f(x) dx'tir.

? klasik
∫₀^√π x sin(x²) dx integralini hesaplayınız.
= u = x², du = 2x dx; sınırlar 0 → π. (1/2)∫₀^π sin u du = (1/2)[−cos u]₀^π = (1/2)(1 + 1) = 1. Puanlama: dönüşüm 4, sınırlar 3, sonuç 3. {{neden: İç ifadeye u deyip sınırları dönüştürerek integral al}}
> Üst sınır √π seçildiği için u'nun sınırı tam π olur.

? klasik
F(x) = ∫ₓ^(2x) (1/t) dt (x > 0) fonksiyonunun sabit olduğunu gösteriniz ve değerini bulunuz.
= F′(x) = (1/(2x)) · 2 − 1/x = 0 ⇒ F sabit. F(x) = ln(2x) − ln x = ln 2. Puanlama: türev (iki sınır) 5, sabitlik 2, değer 3. {{neden: İki sınır için temel teorem ve zincir kuralını uygula ¦ Türevi her yerde sıfır olan fonksiyon sabittir ¦ Belirli integrali doğrudan alıp logaritma kuralıyla sadeleştir}}
> Değişken iki sınırda da varsa: f(üst)·üst′ − f(alt)·alt′.

? klasik
∫₀² f(x) dx = 5 ve ∫₀² g(x) dx = −1 ise ∫₀² [3f(x) − 2g(x) + 4] dx değerini bulunuz.
= Doğrusallık: 3 · 5 − 2 · (−1) + ∫₀² 4 dx = 15 + 2 + 8 = 25. Puanlama: doğrusallık 5, sabitin integrali 3, sonuç 2. {{neden: İntegralin doğrusallığını ve sabit fonksiyonun integralini uygula}}
> Sabitin integrali sabit × aralık uzunluğudur.

? klasik
∫₀¹ x e^(x²) dx integralini hesaplayınız ve sonucu yaklaşık olarak veriniz.
= u = x², du = 2x dx; sınırlar 0 → 1. (1/2)∫₀¹ eᵘ du = (e − 1)/2 ≈ 0,859. Puanlama: dönüşüm 4, integral 4, sonuç 2. {{neden: Üs kısmına değişken değiştirme uygula ve sınırları dönüştür ¦ Dönüştürülen integrali al ve sınırları yerine koy}}
> e^(x²) tek başına temel fonksiyonlarla integre edilemez; x çarpanı değişken değiştirmeyi mümkün kılar.
