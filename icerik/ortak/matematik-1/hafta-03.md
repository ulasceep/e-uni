# 3. Hafta: Limit

## kolay

? coktan
lim (x → 2) (x² + 3x − 1) kaçtır?
- 7
- 11
- 5
- 10
* 9
> Polinom süreklidir, doğrudan yerine koy: 4 + 6 − 1 = 9.

? coktan
lim (x → 4) (x² − 16)/(x − 4) kaçtır?
* 8
- 0
- 4
- 16
- Limit yoktur
> 0/0 belirsizliği. (x − 4)(x + 4)/(x − 4) = x + 4 ⇒ 4 + 4 = 8. {{neden: Payı iki kare farkıyla çarpanlarına ayırıp ortak çarpanı sadeleştir ¦ Sadeleşen ifadede limit noktasını yerine yaz}}

? coktan
lim (x → 0) sin(3x)/x kaçtır?
- 1
* 3
- 0
- 1/3
- ∞
> sin(ax)/x → a kalıbı: 3 · [sin(3x)/(3x)] → 3 · 1 = 3.

? coktan
lim (x → 1) (2x + 1)/(x + 2) kaçtır?
- 3
- 1/2
* 1
- 0
- 2/3
> Payda x = 1'de sıfır değil, doğrudan yerine koy: 3/3 = 1.

? coktan
lim (x → 0) (1 − cos x)/x kaçtır?
- 1
- 1/2
- −1
* 0
- ∞
> Temel trigonometrik limitlerden biridir: (1 − cos x)/x → 0.

? coktan
lim (x → −1) (x² − 1)/(x + 1) kaçtır?
- 0
- 2
- −1
- Limit yoktur
* −2
> (x − 1)(x + 1)/(x + 1) = x − 1 ⇒ −1 − 1 = −2. {{neden: Payı iki kare farkıyla çarpanlarına ayırıp ortak çarpanı sadeleştir ¦ Sadeleşen ifadede limit noktasını yerine yaz}}

? coktan
lim (x → 9) √x kaçtır?
* 3
- 81
- 9
- −3
- ±3
> Karekök fonksiyonu x > 0'da süreklidir: √9 = 3 (karekök negatif değer vermez).

? dy
f(a) tanımsız olsa bile lim (x → a) f(x) var olabilir.
= doğru
> Limit, fonksiyonun a'daki değerine değil a'nın çevresindeki davranışına bakar. Örnek: (x² − 1)/(x − 1), x = 1'de tanımsızdır ama limiti 2'dir.

? dy
Bir limiti hesaplarken yerine koyunca 0/0 çıkarsa limitin değeri 0'dır.
= yanlış
> 0/0 bir belirsizliktir, sonuç değildir. İfade sadeleştirilip tekrar hesaplanmalıdır.

? dy
lim (x → 0) x² sin(1/x) = 0'dır.
= doğru
> −x² ≤ x² sin(1/x) ≤ x² ve iki sınır da 0'a gider; sandviç teoremine göre limit 0'dır.

## orta

? coktan
lim (x → 0) (√(x + 9) − 3)/x kaçtır?
- 0
* 1/6
- 1/3
- 3
- 6
> Eşlenikle çarp: [(x + 9) − 9] / [x(√(x + 9) + 3)] = 1/(√(x + 9) + 3) → 1/6. {{neden: Payı eşleniğiyle çarpıp x çarpanını sadeleştir, sonra limit al}}

? coktan
lim (x → 2) (x³ − 8)/(x² − 4) kaçtır?
- 2
- 4
* 3
- 12
- 0
> x³ − 8 = (x − 2)(x² + 2x + 4), x² − 4 = (x − 2)(x + 2). Sadeleşince (x² + 2x + 4)/(x + 2) → 12/4 = 3. {{neden: Payı küp farkı, paydayı iki kare farkıyla çarpanlarına ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine yaz}}

? coktan
lim (x → 0) sin(4x)/sin(2x) kaçtır?
- 1
- 4
- 1/2
* 2
- 0
> sin(ax)/sin(bx) → a/b = 4/2 = 2. {{neden: Temel sinüs limiti kuralıyla katsayıların oranını al}}

? coktan
lim (x → 0) tan(3x)/(2x) kaçtır?
- 2/3
- 1
- 3
- 6
* 3/2
> tan(3x)/(3x) → 1 olduğundan sonuç 3/2.

? coktan
lim (x → 3) (1/x − 1/3)/(x − 3) kaçtır?
* −1/9
- 1/9
- −1/3
- 0
- 3
> Payda eşitle: (3 − x)/(3x) / (x − 3) = −1/(3x) → −1/9.

? coktan
lim (x → 0) (1 − cos x)/x² kaçtır?
- 0
* 1/2
- 1
- 2
- ∞
> (1 + cos x) ile çarp: sin²x/[x²(1 + cos x)] → 1 · 1/2 = 1/2.

? coktan
lim (h → 0) [(2 + h)² − 4]/h kaçtır?
- 2
- 0
* 4
- 8
- 1
> (4 + 4h + h² − 4)/h = 4 + h → 4. (Bu limit aslında x² fonksiyonunun x = 2'deki türevidir.) {{neden: Tam kareyi aç, sabitleri götürüp h ile sadeleştir ve limit al ¦ }}

? coktan
lim (x → 1) (x² + x − 2)/(x² − 1) kaçtır?
- 1
- 2/3
- 0
* 3/2
- 3
> (x + 2)(x − 1)/[(x − 1)(x + 1)] = (x + 2)/(x + 1) → 3/2. {{neden: Pay ve paydayı çarpanlarına ayırıp sadeleştir, sonra limit noktasını yaz}}

? dy
lim (x → ∞) sin x / x = 1'dir.
= yanlış
> sin x/x → 1 yalnızca x → 0 için geçerlidir. x → ∞ iken |sin x/x| ≤ 1/x → 0 olduğundan limit 0'dır.

? klasik
lim (x → 0) (√(1 + x) − √(1 − x))/x limitini hesaplayınız. Kullandığınız yöntemi açıklayınız.
= Yerine koyunca 0/0 belirsizliği çıkar. Pay ve paydayı eşlenik √(1 + x) + √(1 − x) ile çarp: pay (1 + x) − (1 − x) = 2x olur. İfade 2x / [x(√(1 + x) + √(1 − x))] = 2/(√(1 + x) + √(1 − x)). x → 0 iken 2/(1 + 1) = 1. Sonuç 1. Puanlama: belirsizliği görme 2, eşlenikle çarpma 4, sadeleştirme 2, sonuç 2. {{neden: Ortak x çarpanını sadeleştirip limit noktasını yerine yaz}}
> İki kökün farkı görünce eşlenikle (iki kökün toplamıyla) çarp; kareler farkı kökleri yok eder.

## zor

? coktan
lim (x → 0) (√(x² + 4) − 2)/x² kaçtır?
- 1/2
- 1/8
- 0
- 4
* 1/4
> Eşlenik: [(x² + 4) − 4]/[x²(√(x² + 4) + 2)] = 1/(√(x² + 4) + 2) → 1/4. {{neden: Payın eşleniğiyle çarp, x² çarpanını sadeleştir ve limit al}}

? coktan
lim (x → 0) (x sin x)/(1 − cos x) kaçtır?
* 2
- 1
- 1/2
- 0
- ∞
> x sin x/(1 − cos x) = (sin x/x) · x²/(1 − cos x). İlk çarpan → 1, ikinci → 1/(1/2) = 2. Sonuç 2. {{neden: Temel limitleri kullanabilmek için ifadeyi x ile çarpıp böl ¦ Bilinen trigonometrik temel limit değerlerini yerine yaz}}

? coktan
lim (x → 1) (∛x − 1)/(x − 1) kaçtır?
- 1
* 1/3
- 3
- 0
- 2/3
> t = ∛x dersek x = t³ ve t → 1: (t − 1)/(t³ − 1) = 1/(t² + t + 1) → 1/3.

? coktan
lim (x → 0) sin²(3x)/(x tan(2x)) kaçtır?
- 3/2
- 9
* 9/2
- 3
- 0
> sin²(3x)/x² → 9 ve x tan(2x)/x² = tan(2x)/x → 2. Oran 9/2.

? coktan
f(x) = (x² − ax + 6)/(x − 2) fonksiyonunun x → 2 iken limitinin sonlu olması için a kaç olmalı ve limit kaçtır?
- a = 3, limit 0
- a = 5, limit 1
- a = 6, limit 2
* a = 5, limit −1
- a = 4, limit −2
> Payda sıfıra gittiği için pay da sıfır olmalı: 4 − 2a + 6 = 0 ⇒ a = 5. Pay (x − 2)(x − 3) ⇒ limit x − 3 → −1. {{neden: Pay ifadesinde x yerine limit noktasını yazıp sıfıra eşitle ¦ Denklemden a katsayısını yalnız bırak ¦ Bulunan a değerini yazıp payı çarpanlarına ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine yaz}}

? coktan
lim (x → 0) x · cos(1/x) kaçtır?
- 1
- −1
- Limit yoktur
- ∞
* 0
> −|x| ≤ x cos(1/x) ≤ |x| ve iki taraf da 0'a gider; sandviç teoremiyle limit 0'dır.

? coktan
lim (x → π) sin x/(x − π) kaçtır?
* −1
- 1
- 0
- π
- Limit yoktur
> t = x − π ⇒ sin x = sin(t + π) = −sin t. lim (t → 0) −sin t/t = −1. {{neden: Limiti sıfıra taşımak için değişken değiştir ¦ İndirgeme formülünü ve temel sinüs limitini uygula}}

? dy
lim (x → 0) sin(1/x) limiti yoktur.
= doğru
> x sıfıra yaklaştıkça 1/x sonsuza gider ve sin(1/x) −1 ile 1 arasında durmadan salınır; tek bir değere yaklaşmaz.

? klasik
lim (x → 0) (1 − cos 2x)/(x sin x) limitini hesaplayınız.
= Yerine koyunca 0/0. 1 − cos 2x = 2 sin²x özdeşliğini kullan: ifade 2 sin²x/(x sin x) = 2 sin x/x olur (x ≠ 0, sin x ≠ 0). x → 0 iken sin x/x → 1 ⇒ limit 2. Alternatif: (1 − cos 2x)/(2x)² → 1/2 olduğundan pay ≈ 2x², payda ≈ x² ⇒ 2. Puanlama: belirsizlik 2, özdeşlik 4, temel limitin kullanımı 2, sonuç 2. {{neden:  ¦ Temel limit sonucunu yaz; alternatif olarak küçük açı yaklaşımı kullan ¦ Yaklaşık pay ve paydayı oranla}}
> cos 2x = 1 − 2 sin²x özdeşliği, (1 − cos) içeren limitleri sin x/x kalıbına çevirmenin en hızlı yoludur.

? klasik
g(x) ≤ f(x) ≤ h(x) olmak üzere g(x) = 1 − x² ve h(x) = 1 + x² olsun. lim (x → 0) f(x) değerini bulunuz ve hangi teoremi kullandığınızı açıklayınız. Ayrıca f(x) = 1 + x² sin(1/x) fonksiyonunun bu koşulu sağladığını gösteriniz.
= Sıkıştırma (sandviç) teoremi: lim (x → 0) g(x) = 1 ve lim (x → 0) h(x) = 1 olduğundan arada kalan f için de lim (x → 0) f(x) = 1. f(x) = 1 + x² sin(1/x) için: −1 ≤ sin(1/x) ≤ 1 ⇒ −x² ≤ x² sin(1/x) ≤ x² ⇒ 1 − x² ≤ f(x) ≤ 1 + x². Koşul sağlanır. Puanlama: teoremin adı ve koşulları 3, limit değeri 3, örneğin gösterilmesi 4. {{neden: Sinüs fonksiyonunun sınırlılık özelliğini yaz ¦ Eşitsizliği negatif olmayan x² ile çarp ¦ Eşitsizliğin her tarafına sabit terimi ekle}}
> Sandviç teoreminde iki sınır fonksiyonun limitleri aynı olmalıdır; aksi halde teorem sonuç vermez.

## kolay

? klasik
lim (x → 3) (x² + 2x − 15)/(x − 3) limitini hesaplayınız.
= Yerine koyunca 0/0. Pay (x − 3)(x + 5) ⇒ ifade x + 5 (x ≠ 3) ⇒ limit 8. Puanlama: belirsizlik 2, çarpanlara ayırma 5, sonuç 3.
> 0/0 çıkan rasyonel limitlerde pay ve payda ortak çarpanı (x − a) taşır.

? klasik
lim (x → 0) sin(6x)/(2x) limitini hesaplayınız ve kullandığınız temel limiti yazınız.
= sin(6x)/(2x) = 3 · sin(6x)/(6x). lim (u → 0) sin u/u = 1 ⇒ limit 3. Puanlama: temel limit 3, düzenleme 4, sonuç 3. {{neden: Paydayı sinüsün içi gibi yapmak için ifadeyi düzenle ¦ Temel sinüs limitini uygula ¦ Katsayı ile temel limit değerini çarp}}
> Paydayı sinüsün içiyle aynı yapmak için sabit çarpanla düzenle.

? klasik
lim (x → 2) (3x² − x + 1) limitini limit kurallarını belirterek hesaplayınız.
= Polinom süreklidir; toplam, sabitle çarpım ve kuvvet kurallarıyla doğrudan yerine koyma: 3 · 4 − 2 + 1 = 11. Puanlama: kural/gerekçe 4, hesap 6.
> Polinom ve tanım kümesindeki rasyonel fonksiyonlarda limit doğrudan yerine koymayla bulunur.

? klasik
lim (x → 0) (√(x + 16) − 4)/x limitini eşlenik yöntemiyle hesaplayınız.
= Eşlenik (√(x + 16) + 4) ile çarp: (x + 16 − 16)/[x(√(x + 16) + 4)] = 1/(√(x + 16) + 4) → 1/8. Puanlama: eşlenik 4, sadeleştirme 3, sonuç 3. {{neden: Eşlenik çarpımından sonra x çarpanını sadeleştirip limit al}}
> Kareler farkı (a − b)(a + b) = a² − b² kökü ortadan kaldırır.

? klasik
lim (x → 1) (x³ − 1)/(x − 1) limitini hesaplayınız.
= x³ − 1 = (x − 1)(x² + x + 1) ⇒ limit 1 + 1 + 1 = 3. Puanlama: küp farkı 5, sadeleştirme 2, sonuç 3. {{neden: Payı küp farkı özdeşliğiyle çarpanlarına ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine yaz}}
> a³ − b³ = (a − b)(a² + ab + b²) özdeşliği sık kullanılır.

? klasik
lim (x → 0) x² cos(3/x) limitini sandviç teoremiyle hesaplayınız.
= −1 ≤ cos(3/x) ≤ 1 ⇒ −x² ≤ x² cos(3/x) ≤ x². lim −x² = lim x² = 0 ⇒ limit 0. Puanlama: sınırlama 4, iki tarafın limiti 3, sonuç ve teorem adı 3. {{neden: Kosinüs fonksiyonunun sınırlılık özelliğini yaz ¦ Eşitsizliği negatif olmayan x² ile çarp ¦ Alt ve üst sınır fonksiyonlarının sıfırdaki limitini al ¦ Sandviç teoremine göre aradaki fonksiyonun limiti de aynıdır}}
> Sınırlı bir ifadeyi sıfıra giden bir çarpanla çarpmak limiti sıfır yapar.

## orta

? klasik
lim (x → 0) (1 − cos 3x)/x² limitini hesaplayınız.
= (1 − cos u)/u² → 1/2 ve u = 3x: (1 − cos 3x)/x² = 9 · (1 − cos 3x)/(3x)² → 9/2. Puanlama: temel limit 4, düzenleme 3, sonuç 3. {{neden: Paydayı u² biçimine uyarlayıp temel kosinüs limitini uygula}}
> (1 − cos x)/x² → 1/2 kalıbında iç ifadenin karesi paydada olmalıdır.

? klasik
lim (x → 4) (√x − 2)/(x − 4) limitini iki farklı yöntemle hesaplayınız.
= Yöntem 1 (eşlenik): (x − 4)/[(x − 4)(√x + 2)] = 1/(√x + 2) → 1/4. Yöntem 2 (çarpanlar): x − 4 = (√x − 2)(√x + 2) ⇒ 1/(√x + 2) → 1/4. Puanlama: her yöntem 5. {{neden: Payı eşleniğiyle çarp, ortak çarpanı sadeleştirip limit al ¦ Paydayı iki kare farkı biçiminde çarpanlarına ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine yaz}}
> x − a ifadesi (√x − √a)(√x + √a) olarak yazılabilir.

? klasik
lim (x → 0) tan(2x)/sin(5x) limitini hesaplayınız.
= tan(2x)/sin(5x) = [tan(2x)/(2x)] · [(5x)/sin(5x)] · (2/5) → 1 · 1 · 2/5 = 2/5. Puanlama: düzenleme 5, temel limitler 3, sonuç 2. {{neden: İfadeyi temel tanjant ve sinüs limitlerine ayırıp katsayıları oranla}}
> tan u/u → 1 ve u/sin u → 1 kalıplarına benzetmek için pay ve paydayı uygun çarpanlarla düzenle.

? klasik
lim (x → 1) [1/(x − 1) − 2/(x² − 1)] limitini hesaplayınız.
= Payda eşitle: [(x + 1) − 2]/(x² − 1) = (x − 1)/[(x − 1)(x + 1)] = 1/(x + 1) → 1/2. Puanlama: payda eşitleme 4, sadeleştirme 3, sonuç 3. {{neden: Ortak paydada birleştir, payı ve paydayı sadeleştirip limit al}}
> ∞ − ∞ türündeki kesir farklarında önce payda eşitlenir.

? klasik
lim (h → 0) [√(9 + h) − 3]/h limitini hesaplayınız ve bu limitin hangi fonksiyonun hangi noktadaki türevi olduğunu belirtiniz.
= Eşlenik: h/[h(√(9 + h) + 3)] = 1/(√(9 + h) + 3) → 1/6. Bu, f(x) = √x fonksiyonunun x = 9'daki türevidir: f′(9) = 1/(2√9) = 1/6. Puanlama: hesap 6, türev yorumu 4. {{neden: Payı eşleniğiyle çarp, h çarpanını sadeleştirip limit al ¦ }}
> [f(a + h) − f(a)]/h biçimindeki limitler türevin tanımıdır.

? klasik
f(x) = (x² − ax + 8)/(x − 4) için lim (x → 4) f(x) sonlu olsun. a'yı ve limiti bulunuz.
= Payda 0'a gittiği için pay da 0 olmalı: 16 − 4a + 8 = 0 ⇒ a = 6. Pay x² − 6x + 8 = (x − 2)(x − 4) ⇒ limit 4 − 2 = 2. Puanlama: koşul 4, a 2, çarpanlar 2, limit 2. {{neden: Pay ifadesinde x yerine limit noktasını yazıp sıfıra eşitle ¦ Denklemden a değerini yalnız bırak ¦ Bulunan a değerini koyup payı çarpanlarına ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine yaz}}
> Sonlu limit için payda sıfıra giderken pay da sıfıra gitmek zorundadır.

## zor

? klasik
lim (x → 0) (x − sin x)/x³ limitini L'Hospital kuralı kullanmadan, sin x ≈ x − x³/6 yaklaşımının nedenini tartışarak tahmin ediniz; sonra L'Hospital kuralıyla doğrulayınız.
= Küçük x için sin x ≈ x − x³/6 (Taylor açılımının ilk iki terimi) ⇒ x − sin x ≈ x³/6 ⇒ oran → 1/6. L'Hospital (3 kez, her adımda 0/0): (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → 1/6. Puanlama: yaklaşım ve tahmin 4, L'Hospital adımları 4, sonuç 2. {{neden:  ¦ Taylor yaklaşımını paydaki fark ifadesinde yerine yaz ¦ Belirsizlik sürdükçe pay ve paydanın ayrı ayrı türevini al}}
> Bu limit, sin x ile x arasındaki farkın x³ mertebesinde olduğunu gösterir.

? klasik
lim (x → 0) (√(1 + x) − √(1 − x))/(√(4 + x) − 2) limitini hesaplayınız.
= Pay: eşlenikle 2x/(√(1 + x) + √(1 − x)) → 2x/2 = x ölçeğinde. Payda: eşlenikle x/(√(4 + x) + 2) → x/4 ölçeğinde. Oran = [2/(√(1 + x) + √(1 − x))] · [(√(4 + x) + 2)/1] → (2/2) · 4 = 4. Puanlama: pay eşleniği 3, payda eşleniği 3, birleştirme 2, sonuç 2. {{neden: Payı eşleniğiyle çarpıp sadeleştir ¦ Paydayı eşleniğiyle çarpıp sadeleştir ¦ Ortak x çarpanlarını sadeleştirip limit noktasını yerine yaz}}
> Pay ve paydada ayrı ayrı kök varsa her birini kendi eşleniğiyle çarp.

? klasik
lim (x → π/4) (sin x − cos x)/(x − π/4) limitini hesaplayınız.
= sin x − cos x = √2 sin(x − π/4). t = x − π/4 ⇒ √2 sin t/t → √2. Puanlama: özdeşlik 4, değişken değiştirme 3, sonuç 3. {{neden: Sinüs fark formülüyle ifadeyi tek sinüse dönüştür ¦ Limiti sıfıra taşımak için değişken değiştir ¦ Temel sinüs limitini uygula}}
> a sin x + b cos x biçimindeki ifadeler R sin(x + φ) olarak yazılabilir.

? klasik
x ≠ 0 için 1 − x²/4 ≤ u(x) ≤ 1 + x²/2 olduğu biliniyor. lim (x → 0) u(x) değerini bulunuz; sonucu hangi teoremle elde ettiğinizi ve teoremin şartlarını yazınız.
= lim (x → 0)(1 − x²/4) = 1 ve lim (x → 0)(1 + x²/2) = 1. Sıkıştırma teoremi: g ≤ u ≤ h, 0'ın bir komşuluğunda sağlanıyor ve lim g = lim h = 1 ⇒ lim u = 1. Puanlama: iki sınırın limiti 4, teorem adı ve şartları 4, sonuç 2. {{neden: Alt ve üst sınır fonksiyonlarının sıfırdaki limitlerini al ¦  ¦ Sıkıştırma teoremi gereği aradaki fonksiyonun limiti de aynıdır}}
> Sınır fonksiyonlarının limitleri eşit olmazsa teorem bir sonuç vermez.

? klasik
lim (x → 0) (eˣ − 1)/x = 1 olduğu biliniyor. Bunu kullanarak lim (x → 0) (e^(3x) − e^(x))/x limitini hesaplayınız.
= (e^(3x) − eˣ)/x = (e^(3x) − 1)/x − (eˣ − 1)/x = 3 · (e^(3x) − 1)/(3x) − (eˣ − 1)/x → 3 − 1 = 2. Puanlama: ifadeyi ayırma 4, temel limitin uygulanması 4, sonuç 2. {{neden: Paya sabit ekleyip çıkar, verilen temel limiti uygula}}
> Bilinen bir limite ulaşmak için ±1 ekleyip çıkarmak etkili bir yöntemdir.
