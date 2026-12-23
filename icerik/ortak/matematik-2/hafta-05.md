# 5. Hafta: Taylor ve Maclaurin Serileri

## kolay

? coktan
eˣ fonksiyonunun Maclaurin serisinde x³ teriminin katsayısı nedir?
* 1/6
- 1/3
- 1/2
- 1/24
- 3
> 1/3!.

? coktan
sin x'in Maclaurin serisi hangisidir?
- Σ (−1)ⁿ x²ⁿ/(2n)!
* Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)!
- Σ xⁿ/n!
- Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)
- Σ x²ⁿ⁺¹/(2n + 1)!
> x − x³/6 + x⁵/120 − …

? coktan
lim (x→0) (sin x − x)/x³ değeri nedir?
- 0
- 1/6
* −1/6
- −1/3
- 1
> sin x − x = −x³/6 + … {{neden: Sinüsün Maclaurin açılımından x terimini çıkarıp baş terimi al}}

? coktan
f(x) = cos 2x'in Maclaurin serisinde x² teriminin katsayısı nedir?
- −1/2
- −1
- −4
* −2
- 2
> 1 − (2x)²/2 + …

? coktan
Σ (n ≥ 0) 1/n! serisinin toplamı nedir?
- 1
- 2
- e − 1
- ∞
* e
> eˣ, x = 1.

? dy
Bir fonksiyonun x = a etrafındaki kuvvet serisi gösterimi varsa bu gösterim tektir ve Taylor serisidir.
= doğru
> cₙ = f⁽ⁿ⁾(a)/n! zorunludur.

? klasik
f(x) = ln x fonksiyonunun a = 1 merkezli Taylor serisini türevleri hesaplayarak bulunuz; ilk dört terimi ve genel terimi yazınız.
= f(1) = 0; f'(x) = 1/x ⇒ 1; f''(x) = −1/x² ⇒ −1; f'''(x) = 2/x³ ⇒ 2; f⁽⁴⁾(x) = −6/x⁴ ⇒ −6; genel f⁽ⁿ⁾(1) = (−1)ⁿ⁺¹(n − 1)!. Seri: (x − 1) − (x − 1)²/2 + (x − 1)³/3 − (x − 1)⁴/4 + … = Σ (n ≥ 1) (−1)ⁿ⁺¹(x − 1)ⁿ/n. Puanlama: türevler 4, terimler 3, genel terim 3. {{neden: Fonksiyonun merkez noktadaki değerini yaz ¦ Birinci türevi al ¦ Merkezde değeri bulup ikinci türevi al ¦ Merkezde değeri bulup üçüncü türevi al ¦ Merkezde değeri bulup dördüncü türevi al ¦ Merkezdeki değerlerden genel türev örüntüsünü çıkar ¦ Türev değerlerini Taylor serisi formülüne yerleştir}}
> Bu, ln(1 + u) serisinde u = x − 1 yazmakla aynı sonucu verir.

? klasik
eˣ, sin x ve cos x fonksiyonlarının Maclaurin serilerini (ilk dört sıfırdan farklı terim ve genel terim) yazınız. Her üçünün de her x için yakınsadığını oran testiyle gösteriniz.
= eˣ = 1 + x + x²/2 + x³/6 + … = Σ xⁿ/n!; oran |x|/(n + 1) → 0. sin x = x − x³/6 + x⁵/120 − x⁷/5040 + … = Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)!; oran x²/((2n + 2)(2n + 3)) → 0. cos x = 1 − x²/2 + x⁴/24 − x⁶/720 + … = Σ (−1)ⁿ x²ⁿ/(2n)!; oran x²/((2n + 1)(2n + 2)) → 0. Üçünde de ρ = 0 < 1 ⇒ R = ∞. Puanlama: üç seri 2'şer, yakınsaklık 4. {{neden: Üstel fonksiyonun Maclaurin serisini yaz ¦ Üstel seriye oran testi uygulayıp sinüs açılımını yaz ¦ Sinüs serisine oran testi uygulayıp kosinüs açılımını yaz ¦ Kosinüs serisine oran testi uygula ¦ Oran limiti her x için sıfır olduğundan yarıçap sonsuzdur}}
> sin tek, cos çift fonksiyon olduğundan yalnızca tek/çift kuvvetler bulunur.

? klasik
Temel serilerden yararlanarak aşağıdaki fonksiyonların Maclaurin serilerinin ilk dört sıfırdan farklı terimini yazınız: (a) e^(−x²) (b) x² eˣ (c) cos 2x (d) sin²x.
= (a) eᵘ, u = −x²: 1 − x² + x⁴/2 − x⁶/6. (b) x²(1 + x + x²/2 + x³/6) = x² + x³ + x⁴/2 + x⁵/6. (c) 1 − (2x)²/2 + (2x)⁴/24 − (2x)⁶/720 = 1 − 2x² + 2x⁴/3 − 4x⁶/45. (d) sin²x = (1 − cos 2x)/2 = x² − x⁴/3 + 2x⁶/45 − x⁸/315. Puanlama: her şık 2,5. {{neden: Üstel Maclaurin serisinde değişken yerine koy ¦ Üstel serinin ilk terimlerini x karesiyle çarp ¦ Kosinüs Maclaurin serisinde argüman yerine koy ¦ Yarım açı özdeşliğini kullanıp önceki seriyi yerleştir}}
> (d)'deki trigonometrik özdeşlik, iki serinin çarpımını hesaplamaktan çok daha kolaydır.

? klasik
√(1 + x) ve 1/√(1 − x) fonksiyonlarının binom serisini ilk dört terimiyle yazınız. √1,1'i ilk dört terimle hesaplayıp gerçek değerle karşılaştırınız.
= (1 + x)^(1/2): C(1/2, 1) = 1/2, C(1/2, 2) = (1/2)(−1/2)/2 = −1/8, C(1/2, 3) = (1/2)(−1/2)(−3/2)/6 = 1/16 ⇒ 1 + x/2 − x²/8 + x³/16. (1 − x)^(−1/2): 1 + x/2 + 3x²/8 + 5x³/16. √1,1 ≈ 1 + 0,05 − 0,00125 + 0,0000625 = 1,0488125; gerçek 1,0488088 (fark ≈ 3,7 · 10⁻⁶). Puanlama: iki seri 3 + 3, hesap 4. {{neden: Genelleştirilmiş binom katsayılarını formülden çıkar ¦ İki binom serisini yazıp ilkinde uygun x değeriyle yaklaşım yap}}
> Binom serisi |x| < 1'de geçerlidir.

? klasik
√x fonksiyonu için a = 4 merkezli ikinci dereceden Taylor polinomunu bulunuz. √4,1'i yaklaşık hesaplayınız ve Lagrange kalanıyla hatayı sınırlayınız.
= f(4) = 2; f'(x) = 1/(2√x) ⇒ 1/4; f''(x) = −1/(4x^(3/2)) ⇒ −1/32. T₂ = 2 + (x − 4)/4 − (x − 4)²/64. √4,1 ≈ 2 + 0,025 − 0,00015625 = 2,02484375. f'''(x) = 3/(8x^(5/2)); [4; 4,1]'de en büyük değer x = 4'te: 3/(8 · 32) = 3/256. |R₂| ≤ (3/256)(0,1)³/3! ≈ 1,95 · 10⁻⁶. Gerçek hata ≈ 1,9 · 10⁻⁶ ✓. Puanlama: polinom 4, yaklaşık değer 2, hata sınırı 4. {{neden: Fonksiyonun merkez noktadaki değerini yaz ¦ Birinci türevi al ¦ Merkezdeki türev değerini bulup ikinci türevi al ¦ Türev değerlerini ikinci dereceden Taylor polinomuna yerleştir ¦ Taylor polinomunda istenen x değerini yerine koy ¦ Üçüncü türevi alıp aralıktaki en büyük değerini belirle ¦ Lagrange kalan terimi formülüne üst sınırı yerleştir}}
> f''' azalan olduğundan maksimum aralığın sol ucundadır.

? klasik
e^0,1'i üçüncü dereceden Maclaurin polinomuyla hesaplayınız ve Lagrange kalanıyla hata için bir üst sınır bulunuz.
= T₃(0,1) = 1 + 0,1 + 0,005 + 0,000166667 = 1,105166667. R₃ = e^c (0,1)⁴/4!, 0 < c < 0,1 ⇒ e^c < e^0,1 < 1,2 ⇒ |R₃| < 1,2 · 10⁻⁴/24 = 5 · 10⁻⁶. Gerçek e^0,1 = 1,105170918, hata ≈ 4,25 · 10⁻⁶ ✓. Puanlama: polinom değeri 4, hata sınırı 4, karşılaştırma 2. {{neden: Üçüncü dereceden Maclaurin polinomunda x değerini yerine koy ¦ Lagrange kalan terimini dördüncü türevle yaz ¦ Üstel fonksiyon artan olduğundan aralık ucunda üstten sınırla ¦ Üst sınırı kalan formülünde yerine koy ¦ Gerçek değerle farkı alıp sınırın sağlandığını doğrula}}
> Hata sınırında bilinmeyen e^c için kaba bir üst sınır (e^0,1 < 1,2 veya < 3^0,1) yeterlidir.

? klasik
Taylor serilerini kullanarak aşağıdaki limitleri hesaplayınız: (a) lim (eˣ − 1 − x)/x² (b) lim (ln(1 + x) − x)/x² (c) lim (tan x − x)/x³ (tan x = x + x³/3 + … kullanınız).
= (a) eˣ − 1 − x = x²/2 + x³/6 + … ⇒ 1/2. (b) ln(1 + x) − x = −x²/2 + x³/3 − … ⇒ −1/2. (c) tan x − x = x³/3 + … ⇒ 1/3. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Üstel fonksiyonun Maclaurin açılımından ilk iki terimi çıkar ¦ x kareye bölüp x sıfıra giderken limiti al ¦ Logaritma Maclaurin açılımından x terimini çıkar ¦ x kareye bölüp x sıfıra giderken limiti al ¦ Verilen tanjant açılımından x terimini çıkar ¦ x küpe bölüp x sıfıra giderken limiti al}}
> Seri yöntemi, L'Hôpital'i birkaç kez uygulamaktan genellikle daha hızlıdır.

## orta

? coktan
f(x) = x³ e^(x²) için f⁽⁹⁾(0) nedir?
* 60.480
- 9!
- 1/6
- 362.880
- 0
> x⁹ katsayısı 1/3! ⇒ f⁽⁹⁾(0) = 9!/6. {{neden: Üstel seride x küp çarpanıyla dokuzuncu derece katsayısını bul ¦ Maclaurin katsayı formülünden dokuzuncu türevi çek}}

? coktan
lim (x→0) (e^(x²) − cos x)/x² değeri nedir?
- 1/2
* 3/2
- 1
- 2
- 0
> (1 + x²) − (1 − x²/2) = (3/2)x². {{neden: İki fonksiyonun Maclaurin açılımlarını yazıp farkını al}}

? coktan
Σ (n ≥ 0) (−1)ⁿ π²ⁿ/(2n)! serisinin toplamı nedir?
- 0
- 1
* −1
- π
- e^π
> cos π.

? coktan
e'yi Maclaurin polinomuyla 10⁻⁴'ten küçük hatayla hesaplamak için en düşük derece hangisidir (|Rₙ| ≤ 3/(n + 1)!)?
- 5
- 6
- 8
* 7
- 10
> 3/8! ≈ 7,4 · 10⁻⁵. {{neden: Hata sınırını sağlayan en küçük faktöriyeli dene}}

? coktan
1/√(1 − x) binom serisinde x² teriminin katsayısı nedir?
- 1/2
- 1/8
- −1/8
- 5/16
* 3/8
> (−1/2)(−3/2)/2 = 3/8. {{neden: Genelleştirilmiş binom katsayısı formülünü uygula}}

? dy
cos x'in Maclaurin serisi yalnızca x'in çift kuvvetlerini içerir.
= doğru
> cos çift fonksiyondur.

? klasik
cos x fonksiyonunun a = π/3 merkezli ikinci dereceden Taylor polinomunu bulunuz. cos(62°) değerini bu polinomla yaklaşık hesaplayınız.
= f(π/3) = 1/2; f'(π/3) = −sin(π/3) = −√3/2; f''(π/3) = −cos(π/3) = −1/2. T₂ = 1/2 − (√3/2)(x − π/3) − (1/4)(x − π/3)². 62° = π/3 + 2° = π/3 + π/90 ≈ π/3 + 0,034907. cos 62° ≈ 0,5 − 0,866025 · 0,034907 − 0,25 · 0,0012185 ≈ 0,5 − 0,030230 − 0,000305 = 0,469465 (gerçek 0,469472). Puanlama: polinom 5, açı dönüşümü 2, hesap 3. {{neden: Fonksiyonun merkez noktadaki değerini yaz ¦ Birinci türevi alıp merkezde değerlendir ¦ İkinci türevi alıp merkezde değerlendir ¦ Türev değerlerini Taylor polinomu formülüne yerleştir ¦ Derece cinsinden açıyı radyana çevir ¦ Radyan farkını Taylor polinomunda yerine koy}}
> Taylor açılımında açılar mutlaka radyana çevrilmelidir.

? klasik
∫₀¹ (sin x)/x dx integralini Maclaurin serisiyle 10⁻⁴'ten küçük hatayla hesaplayınız.
= (sin x)/x = 1 − x²/3! + x⁴/5! − x⁶/7! + … ⇒ ∫₀¹ = 1 − 1/(3 · 3!) + 1/(5 · 5!) − 1/(7 · 7!) + … = 1 − 1/18 + 1/600 − 1/35280 + … . Alterne: üçüncü terimden sonra ilk atılan 1/35280 ≈ 2,8 · 10⁻⁵ < 10⁻⁴ ⇒ ≈ 1 − 0,055556 + 0,001667 = 0,946111 (gerçek 0,946083). Puanlama: seri 4, terim seçimi 3, sonuç 3. {{neden: Sinüs Maclaurin serisini x ile böl ¦ Seriyi terim terim integralleyip sınırları yerine koy ¦ Hata sınırından küçük ilk terimi belirle ¦ İlk üç terimi toplayarak yaklaşık değeri bul}}
> sin x/x'in ilkeli elementer fonksiyon değildir (sinüs integrali Si(x)).

? klasik
sin 0,2'yi Maclaurin polinomuyla 10⁻⁵'ten küçük hatayla hesaplayınız; hatayı hem alterne seri tahmini hem de Lagrange kalanıyla sınırlayınız.
= sin 0,2 ≈ 0,2 − 0,2³/6 = 0,2 − 0,0013333 = 0,1986667. Alterne seri: ilk atılan terim 0,2⁵/120 ≈ 2,67 · 10⁻⁶ < 10⁻⁵ ✓. Lagrange: T₃ = T₄ olduğundan (x⁴ katsayısı 0) R₄ = f⁽⁵⁾(c) x⁵/5!, |f⁽⁵⁾| = |cos c| ≤ 1 ⇒ |R₄| ≤ 0,2⁵/120 ≈ 2,67 · 10⁻⁶. Gerçek sin 0,2 = 0,1986693; hata ≈ 2,66 · 10⁻⁶. Puanlama: hesap 4, iki hata sınırı 3 + 3. {{neden: Sinüs Maclaurin polinomunun ilk iki terimini kullan ¦ Alterne seri hata sınırını ilk atılan terimle kontrol et ¦ Beşinci türevi üstten sınırlayarak Lagrange kalanını yaz ¦ Üst sınırı kalan formülünde yerine koy ¦ Gerçek değerle farkı alıp tahminle karşılaştır}}
> Çift dereceli terim sıfır olduğu için bir sonraki derecenin kalanı kullanılabilir; bu daha iyi bir sınır verir.

? klasik
Seriler yardımıyla aşağıdaki limitleri hesaplayınız: (a) lim (e^(x²) − cos x)/x² (b) lim (x − sin x)/(x − tan x) (c) lim (cos x − 1 + x²/2)/x⁴.
= (a) e^(x²) = 1 + x² + …, cos x = 1 − x²/2 + … ⇒ (3x²/2)/x² → 3/2. (b) x − sin x = x³/6 − …, x − tan x = −x³/3 − … ⇒ (1/6)/(−1/3) = −1/2. (c) cos x − 1 + x²/2 = x⁴/24 − … ⇒ 1/24. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Paydaki iki fonksiyonun Maclaurin açılımlarını yaz ¦ Farkı x kareye bölüp limiti al ¦ Pay ve payda için Maclaurin açılımlarını kullan ¦ x küpleri sadeleştirip baş katsayıların oranını al ¦ Kosinüs açılımından ilk iki terimi çıkar ¦ x üzeri dörde bölüp limiti al}}
> Payın ve paydanın aynı mertebedeki ilk terimleri limiti belirler.

? klasik
eˣ sin x fonksiyonunun Maclaurin serisinin x⁴'e kadar olan terimlerini iki serinin çarpımıyla bulunuz. Sonucu kullanarak f'''(0)'ı hesaplayınız.
= eˣ = 1 + x + x²/2 + x³/6 + x⁴/24; sin x = x − x³/6 + … . Çarpım: x · (1 + x + x²/2 + x³/6) − (x³/6)(1 + x) + … = x + x² + x³/2 + x⁴/6 − x³/6 − x⁴/6 + … = x + x² + x³/3 + 0 · x⁴ + … . x³ katsayısı 1/3 = f'''(0)/3! ⇒ f'''(0) = 2. Puanlama: çarpım 6, x⁴ katsayısının 0 olduğu 1, f'''(0) 3. {{neden: Üstel fonksiyonun dördüncü dereceye kadar Maclaurin açılımını yaz ¦ Sinüsün Maclaurin açılımını yaz ¦ İki polinomu çarpıp aynı dereceli terimleri topla ve katsayı formülünü yaz ¦ Üçüncü türev değerini eşitlikten çek}}
> Doğrudan türevle kontrol: (eˣ sin x)''' = 2eˣ(cos x − sin x) ⇒ x = 0'da 2 ✓. {{neden: Çarpım kuralıyla üç kez ardışık türev al ¦ Türevde x yerine sıfır koyup sonucu doğrula}}

? klasik
Aşağıdaki sayısal serilerin toplamlarını Maclaurin serilerini tanıyarak bulunuz: (a) Σ (n ≥ 0) 2ⁿ/n! (b) Σ (n ≥ 0) (−1)ⁿ/(2n + 1)! (c) Σ (n ≥ 1) (−1)ⁿ⁺¹/(n · 2ⁿ) (d) Σ (n ≥ 0) (−1)ⁿ/(3ⁿ(2n + 1)) · (1/√3).
= (a) eˣ, x = 2 ⇒ e². (b) sin x, x = 1 ⇒ sin 1 ≈ 0,8415. (c) ln(1 + x), x = 1/2 ⇒ ln(3/2). (d) arctan x = Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1), x = 1/√3: x²ⁿ⁺¹ = (1/√3)(1/3)ⁿ ⇒ toplam arctan(1/√3) = π/6. Puanlama: her şık 2,5. {{neden: Üstel fonksiyonun Maclaurin serisini tanı ¦ Tanınan seride x değerini yerine koy ¦ Sinüsün Maclaurin serisini tanı ¦ Tanınan seride x değerini yerine koy ¦ Logaritma Maclaurin serisini tanı ¦ Tanınan seride x değerini yerine koy ¦ Arktanjant serisini tanıyıp üsleri uygun x değerine göre düzenle ¦ Tanınan seride x değerini yerine koy}}
> Serinin genel terimini tanıdık bir serinin genel terimiyle karşılaştırın: faktöriyel → e, sin, cos; n veya 2n + 1 paydası → ln, arctan.

## zor

? coktan
lim (x→0) (x − sin x)/(x − tan x) değeri nedir?
* −1/2
- 1/2
- 1
- −1
- 0
> (x³/6)/(−x³/3).

? coktan
f(x) = 1/(1 + x²) için f⁽¹⁰⁾(0) nedir?
- 10!
* −10!
- 0
- 1
- −1
> x¹⁰ katsayısı (−1)⁵ = −1.

? coktan
ln x'in a = 2 merkezli Taylor serisinin yakınsaklık yarıçapı nedir?
- 1
- e
* 2
- ∞
- 1/2
> ln x = ln 2 + ln(1 + (x − 2)/2) ⇒ |x − 2| < 2. {{neden: ln x'i merkeze göre düzenle ve logaritma çarpım kuralını uygula ¦ Logaritma Maclaurin serisinin yakınsaklık koşulunu uygula}}

? coktan
f(x) = sin(x²) için f⁽⁶⁾(0) nedir?
- 1
- −1/6
- 120
* −120
- 0
> x⁶ katsayısı −1/3! ⇒ f⁽⁶⁾(0) = −6!/6. {{neden: sin(x²) Maclaurin açılımında x⁶ teriminin katsayısını oku ¦ Taylor katsayı formülünden altıncı türevi çek}}

? coktan
eˣ'in 4. dereceden Maclaurin polinomuyla e^0,5 hesaplanırsa Lagrange hata sınırı yaklaşık nedir (e^c < 2 alınız)?
- 10⁻²
- 10⁻⁶
- 2,6 · 10⁻³
- 10⁻⁸
* 5,2 · 10⁻⁴
> 2 · 0,5⁵/5! = 2/3840 ≈ 5,2 · 10⁻⁴. {{neden: Lagrange kalan formülünde verilen üst sınırı yerine koy}}

? dy
Bir fonksiyonun Taylor serisi yakınsaksa, toplamı her zaman o fonksiyona eşittir.
= yanlış
> f(x) = e^(−1/x²) (f(0) = 0) için Maclaurin serisi her yerde 0'dır ama f ≠ 0.

? klasik
f(x) = 1/(1 + x²) için f⁽¹⁰⁾(0) ve f⁽¹¹⁾(0) değerlerini, g(x) = sin(x²) için g⁽⁶⁾(0) ve g⁽¹⁰⁾(0) değerlerini kuvvet serilerinden bulunuz.
= f = Σ (−1)ⁿ x²ⁿ: x¹⁰ katsayısı (n = 5) −1 ⇒ f⁽¹⁰⁾(0) = −10! = −3.628.800; x¹¹ terimi yok ⇒ f⁽¹¹⁾(0) = 0. g = Σ (−1)ⁿ x⁴ⁿ⁺²/(2n + 1)!: x⁶ (n = 1) katsayısı −1/6 ⇒ g⁽⁶⁾(0) = −720/6 = −120; x¹⁰ (n = 2) katsayısı 1/120 ⇒ g⁽¹⁰⁾(0) = 10!/120 = 30.240. Puanlama: her değer 2,5. {{neden: Geometrik seri açılımında x¹⁰ teriminin katsayısını oku ¦ Taylor katsayı formülünden onuncu türevi bul, tek kuvvet olmadığına dikkat et ¦ Eksik terimin türevi sıfır olur ¦ sin(x²) Maclaurin serisinde x⁶ katsayısını oku ¦ Taylor katsayı formülünden altıncı türevi çek ¦ Aynı seride x¹⁰ teriminin katsayısını oku ¦ Taylor katsayı formülünden onuncu türevi çek}}
> Yüksek mertebeden türevleri doğrudan hesaplamak yerine katsayı · n! kullanılır.

? klasik
e sayısını Maclaurin polinomuyla 10⁻⁶'dan küçük hatayla hesaplamak için gereken en küçük dereceyi Lagrange kalanıyla bulunuz (e < 3 kullanınız). e'nin irrasyonel olduğunun ispatında bu kalan teriminin nasıl kullanıldığını kısaca açıklayınız.
= |Rₙ(1)| = e^c/(n + 1)! < 3/(n + 1)! < 10⁻⁶ ⇔ (n + 1)! > 3 · 10⁶. 9! = 362.880 (yetmez), 10! = 3.628.800 ✓ ⇒ n + 1 = 10 ⇒ n = 9. İrrasyonellik: e = p/q olsaydı, q! · (e − T_q(1)) bir tam sayı olurdu; ama 0 < q!·R_q < 3/(q + 1) < 1 (q ≥ 2 için) olduğundan 0 ile 1 arasında bir tam sayı bulunması gerekir; çelişki. Puanlama: derece 6, irrasyonellik fikri 4. {{neden: Lagrange kalanına verilen üst sınırı koyup eşitsizliği düzenle ¦ Eşitsizliği sağlayan en küçük faktöriyeli dene ¦ Koşulu sağlayan ilk faktöriyel indisini belirle ¦ İndisten polinom derecesini çek ¦ Çelişki için e'yi rasyonel varsayıp kalanı q! ile çarp}}
> T₉(1) = 2,7182815…, e = 2,7182818… {{neden: Polinom yaklaşımını gerçek e değeriyle karşılaştır}}

? klasik
y'' + y = 0, y(0) = 1, y'(0) = 0 başlangıç değer problemini y = Σ cₙxⁿ kuvvet serisiyle çözünüz. Katsayılar arasındaki bağıntıyı bulup çözümü tanıyınız.
= y'' = Σ (n + 2)(n + 1)cₙ₊₂ xⁿ. y'' + y = 0 ⇒ (n + 2)(n + 1)cₙ₊₂ + cₙ = 0 ⇒ cₙ₊₂ = −cₙ/((n + 1)(n + 2)). c₀ = y(0) = 1, c₁ = y'(0) = 0 ⇒ tek katsayılar 0; c₂ = −1/2, c₄ = 1/24, c₆ = −1/720 ⇒ c₂ₖ = (−1)ᵏ/(2k)!. y = Σ (−1)ᵏ x²ᵏ/(2k)! = cos x. Puanlama: bağıntı 4, katsayılar 3, çözüm 3. {{neden: Kuvvet serisinin ikinci türevini alıp indisi kaydır ¦  ¦ Aynı dereceli x terimlerinin katsayılarını sıfıra eşitle ¦ İndirgeme bağıntısını oluşturmak için yüksek indisli terimi yalnız bırak ¦ Başlangıç koşullarını seride yerine koy ¦ İndirgeme bağıntısını ardışık uygulayarak ilk katsayıları bul ¦ Çift indisli katsayılar için genel kuralı yaz ¦ Bulunan seriyi cos x Maclaurin açılımı olarak tanı}}
> Diferansiyel denklemler dersinde bu yöntem değişken katsayılı denklemlere genellenir.

? klasik
Sarkaç periyodu T = 4√(L/g) ∫₀^(π/2) dθ/√(1 − k² sin²θ) (k = sin(θ₀/2)) ile verilir. Binom serisini (1 − u)^(−1/2) = 1 + u/2 + 3u²/8 + … kullanarak ve ∫₀^(π/2) sin²θ dθ = π/4, ∫₀^(π/2) sin⁴θ dθ = 3π/16 bilgisiyle T ≈ 2π√(L/g)(1 + k²/4 + 9k⁴/64) olduğunu gösteriniz. θ₀ = 60° için düzeltme yüzdesini hesaplayınız.
= 1/√(1 − k² sin²θ) = 1 + (k²/2) sin²θ + (3k⁴/8) sin⁴θ + … . İntegral: π/2 + (k²/2)(π/4) + (3k⁴/8)(3π/16) = (π/2)(1 + k²/4 + 9k⁴/64). T = 4√(L/g) · (π/2)(…) = 2π√(L/g)(1 + k²/4 + 9k⁴/64). θ₀ = 60° ⇒ k = sin 30° = 0,5 ⇒ 1 + 0,0625 + 0,00879 ≈ 1,0713 ⇒ küçük açı yaklaşımına göre yaklaşık %7,1 daha uzun periyot (tam değer ≈ %7,3). Puanlama: açılım 3, integral 4, sayısal 3. {{neden: Verilen binom açılımını integrant üzerine uygula ¦ Verilen trigonometrik integralleri terim terim yerine koy ¦ İntegral sonucunu periyot katsayısıyla çarp ¦  ¦ Verilen açıyı k tanımında yerine koy ¦ Bulunan k değerini düzeltme çarpanında yerine koy}}
> Küçük açılarda (k → 0) T = 2π√(L/g) bilinen formülü elde edilir.

? klasik
f(x) = e^(−1/x²) (x ≠ 0), f(0) = 0 fonksiyonunun her mertebeden türevinin x = 0'da 0 olduğu bilinmektedir. Bu fonksiyonun Maclaurin serisini yazınız ve fonksiyona eşit olup olmadığını tartışınız. Bir fonksiyonun Taylor serisinin fonksiyona eşit olması için hangi koşulun sağlanması gerektiğini (kalan terim) açıklayınız.
= Tüm katsayılar f⁽ⁿ⁾(0)/n! = 0 ⇒ Maclaurin serisi 0 + 0x + … = 0; her x için yakınsar ama x ≠ 0'da f(x) = e^(−1/x²) > 0 olduğundan seri fonksiyona eşit değildir (yalnızca x = 0'da eşittir). Taylor serisinin f'ye eşit olması için x'te lim (n→∞) Rₙ(x) = 0 olmalıdır (f = Tₙ + Rₙ). eˣ, sin x, cos x için |Rₙ| ≤ M|x|ⁿ⁺¹/(n + 1)! → 0 olduğundan eşitlik her x'te geçerlidir. Puanlama: seri 3, tartışma 3, koşul 4. {{neden: Sıfır türevleri Taylor katsayı formülünde yerine koy ¦ Sıfır katsayılarla Maclaurin serisini oluştur}}
> Kuvvet serisiyle ifade edilebilen fonksiyonlara analitik fonksiyon denir; her sonsuz türevlenebilir fonksiyon analitik değildir.

? klasik
Taylor polinomu kullanarak ∫₀^0,5 e^(−x²) dx integralini 10⁻⁴'ten küçük hatayla hesaplayınız ve sonucu olasılık açısından yorumlayınız: standart normal dağılımda P(0 ≤ Z ≤ z) = (1/√(2π)) ∫₀^z e^(−t²/2) dt.
= e^(−x²) = 1 − x² + x⁴/2 − x⁶/6 + … ⇒ ∫₀^0,5 = 0,5 − 0,5³/3 + 0,5⁵/10 − 0,5⁷/42 + … = 0,5 − 0,0416667 + 0,003125 − 0,000186 + … . Alterne: dördüncü terim 1,86 · 10⁻⁴ > 10⁻⁴, beşinci terim 0,5⁹/216 ≈ 9 · 10⁻⁶ < 10⁻⁴ ⇒ ilk dört terim: ≈ 0,461272 (gerçek 0,461281). Yorum: t = √2 x dönüşümüyle ∫₀^0,5 e^(−x²) dx = (1/√2) ∫₀^(0,5√2) e^(−t²/2) dt ⇒ P(0 ≤ Z ≤ 0,7071) = (√2/√(2π)) · 0,46128 = 0,46128/√π ≈ 0,2602. Puanlama: seri ve terim sayısı 6, yorum 4. {{neden: eˣ Maclaurin serisinde x yerine −x² yaz ¦ Seriyi terim terim integre edip sınırları yerine koy ¦ Alterne seri hata sınırı için terim büyüklüklerini karşılaştır ¦ Hata sınırını sağlayan ilk dört terimi topla ¦ Değişken dönüşümüyle integrali standart normal biçimine getir ¦ İntegral sonucunu normal dağılım olasılık formülünde yerine koy}}
> Normal dağılım tabloları bu tür seri hesaplarıyla oluşturulmuştur.

## orta

? klasik
cos x'i yaklaşık olarak 1 − x²/2 ile hesaplamak isteyen bir mühendis, mutlak hatanın 10⁻³'ü aşmaması için |x| ne kadar küçük olmalıdır? Bu yaklaşımla cos(0,3)'ü hesaplayıp hatayı gerçek değerle karşılaştırınız.
= cos x = 1 − x²/2 + x⁴/24 − … alterne seridir; |hata| ≤ x⁴/24 (T₂ = T₃ olduğundan Lagrange ile de |R₃| ≤ x⁴/4! bulunur). x⁴/24 ≤ 10⁻³ ⇔ x⁴ ≤ 0,024 ⇔ |x| ≤ 0,024^(1/4) ≈ 0,3936 rad (≈ 22,6°). cos 0,3 ≈ 1 − 0,045 = 0,955; gerçek cos 0,3 ≈ 0,955336; hata ≈ 3,4 · 10⁻⁴ ≤ 0,3⁴/24 ≈ 3,4 · 10⁻⁴ ✓. Puanlama: hata ifadesi 3, |x| sınırı 4, hesap ve karşılaştırma 3. {{neden: cos x Maclaurin serisini yaz ¦ Alterne seri kalan kuralıyla mutlak hata sınırını yaz ¦ Hata sınırını verilen toleranstan küçük tutup x'i çek ¦ Yaklaşım polinomunda verilen x değerini yerine koy ¦  ¦ Gerçek hatanın teorik hata sınırını aşmadığını doğrula}}
> Mühendislikteki "küçük açı yaklaşımları" (sin x ≈ x, cos x ≈ 1 − x²/2) Taylor polinomlarıdır.
