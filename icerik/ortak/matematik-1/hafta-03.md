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
> 0/0 belirsizliği. (x − 4)(x + 4)/(x − 4) = x + 4 ⇒ 4 + 4 = 8.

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
> (x − 1)(x + 1)/(x + 1) = x − 1 ⇒ −1 − 1 = −2.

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
> Eşlenikle çarp: [(x + 9) − 9] / [x(√(x + 9) + 3)] = 1/(√(x + 9) + 3) → 1/6.

? coktan
lim (x → 2) (x³ − 8)/(x² − 4) kaçtır?
- 2
- 4
* 3
- 12
- 0
> x³ − 8 = (x − 2)(x² + 2x + 4), x² − 4 = (x − 2)(x + 2). Sadeleşince (x² + 2x + 4)/(x + 2) → 12/4 = 3.

? coktan
lim (x → 0) sin(4x)/sin(2x) kaçtır?
- 1
- 4
- 1/2
* 2
- 0
> sin(ax)/sin(bx) → a/b = 4/2 = 2.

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
> (4 + 4h + h² − 4)/h = 4 + h → 4. (Bu limit aslında x² fonksiyonunun x = 2'deki türevidir.)

? coktan
lim (x → 1) (x² + x − 2)/(x² − 1) kaçtır?
- 1
- 2/3
- 0
* 3/2
- 3
> (x + 2)(x − 1)/[(x − 1)(x + 1)] = (x + 2)/(x + 1) → 3/2.

? dy
lim (x → ∞) sin x / x = 1'dir.
= yanlış
> sin x/x → 1 yalnızca x → 0 için geçerlidir. x → ∞ iken |sin x/x| ≤ 1/x → 0 olduğundan limit 0'dır.

? klasik
lim (x → 0) (√(1 + x) − √(1 − x))/x limitini hesaplayınız. Kullandığınız yöntemi açıklayınız.
= Yerine koyunca 0/0 belirsizliği çıkar. Pay ve paydayı eşlenik √(1 + x) + √(1 − x) ile çarp: pay (1 + x) − (1 − x) = 2x olur. İfade 2x / [x(√(1 + x) + √(1 − x))] = 2/(√(1 + x) + √(1 − x)). x → 0 iken 2/(1 + 1) = 1. Sonuç 1. Puanlama: belirsizliği görme 2, eşlenikle çarpma 4, sadeleştirme 2, sonuç 2.
> İki kökün farkı görünce eşlenikle (iki kökün toplamıyla) çarp; kareler farkı kökleri yok eder.

## zor

? coktan
lim (x → 0) (√(x² + 4) − 2)/x² kaçtır?
- 1/2
- 1/8
- 0
- 4
* 1/4
> Eşlenik: [(x² + 4) − 4]/[x²(√(x² + 4) + 2)] = 1/(√(x² + 4) + 2) → 1/4.

? coktan
lim (x → 0) (x sin x)/(1 − cos x) kaçtır?
* 2
- 1
- 1/2
- 0
- ∞
> x sin x/(1 − cos x) = (sin x/x) · x²/(1 − cos x). İlk çarpan → 1, ikinci → 1/(1/2) = 2. Sonuç 2.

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
> Payda sıfıra gittiği için pay da sıfır olmalı: 4 − 2a + 6 = 0 ⇒ a = 5. Pay (x − 2)(x − 3) ⇒ limit x − 3 → −1.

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
> t = x − π ⇒ sin x = sin(t + π) = −sin t. lim (t → 0) −sin t/t = −1.

? dy
lim (x → 0) sin(1/x) limiti yoktur.
= doğru
> x sıfıra yaklaştıkça 1/x sonsuza gider ve sin(1/x) −1 ile 1 arasında durmadan salınır; tek bir değere yaklaşmaz.

? klasik
lim (x → 0) (1 − cos 2x)/(x sin x) limitini hesaplayınız.
= Yerine koyunca 0/0. 1 − cos 2x = 2 sin²x özdeşliğini kullan: ifade 2 sin²x/(x sin x) = 2 sin x/x olur (x ≠ 0, sin x ≠ 0). x → 0 iken sin x/x → 1 ⇒ limit 2. Alternatif: (1 − cos 2x)/(2x)² → 1/2 olduğundan pay ≈ 2x², payda ≈ x² ⇒ 2. Puanlama: belirsizlik 2, özdeşlik 4, temel limitin kullanımı 2, sonuç 2.
> cos 2x = 1 − 2 sin²x özdeşliği, (1 − cos) içeren limitleri sin x/x kalıbına çevirmenin en hızlı yoludur.

? klasik
g(x) ≤ f(x) ≤ h(x) olmak üzere g(x) = 1 − x² ve h(x) = 1 + x² olsun. lim (x → 0) f(x) değerini bulunuz ve hangi teoremi kullandığınızı açıklayınız. Ayrıca f(x) = 1 + x² sin(1/x) fonksiyonunun bu koşulu sağladığını gösteriniz.
= Sıkıştırma (sandviç) teoremi: lim (x → 0) g(x) = 1 ve lim (x → 0) h(x) = 1 olduğundan arada kalan f için de lim (x → 0) f(x) = 1. f(x) = 1 + x² sin(1/x) için: −1 ≤ sin(1/x) ≤ 1 ⇒ −x² ≤ x² sin(1/x) ≤ x² ⇒ 1 − x² ≤ f(x) ≤ 1 + x². Koşul sağlanır. Puanlama: teoremin adı ve koşulları 3, limit değeri 3, örneğin gösterilmesi 4.
> Sandviç teoreminde iki sınır fonksiyonun limitleri aynı olmalıdır; aksi halde teorem sonuç vermez.
