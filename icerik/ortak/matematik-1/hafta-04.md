# 4. Hafta: Tek Taraflı Limitler ve Süreklilik

## kolay

? coktan
f(x) = x + 2 (x < 1) ve f(x) = 4x − 1 (x ≥ 1) için lim (x → 1⁻) f(x) kaçtır?
- 1
- 2
* 3
- 4
- Limit yoktur
> Soldan yaklaşırken x < 1 parçası kullanılır: 1 + 2 = 3.

? coktan
lim (x → 0⁺) |x|/x kaçtır?
* 1
- −1
- 0
- ∞
- Limit yoktur
> x > 0 iken |x| = x olduğundan oran 1'dir.

? coktan
lim (x → ∞) (5x² + 1)/(2x² − 3) kaçtır?
- 0
- 5
* 5/2
- −1/3
- ∞
> Dereceler eşit; baş katsayılar oranı 5/2.

? coktan
lim (x → ∞) (3x + 1)/(x² + 4) kaçtır?
* 0
- 3
- 1/4
- ∞
- 3/4
> Pay derecesi (1) paydanınkinden (2) küçük ⇒ limit 0.

? coktan
f(x) = 1/(x − 2) fonksiyonunun düşey asimptotu nedir?
- x = 0
* x = 2
- x = −2
- y = 0
- y = 2
> Payda x = 2'de sıfır, pay 1 (sıfır değil) ⇒ düşey asimptot x = 2.

? coktan
lim (x → 3⁺) 1/(x − 3) nedir?
* +∞
- −∞
- 0
- 1/3
- 3
> x 3'ten biraz büyükken x − 3 küçük pozitif bir sayıdır; 1/(küçük pozitif) → +∞.

? coktan
Bir f fonksiyonunun x = a'da sürekli olması için aşağıdakilerden hangisi gerekli DEĞİLDİR?
- f(a) tanımlı olmalı
- lim (x → a) f(x) var olmalı
- lim (x → a) f(x) = f(a) olmalı
* f, x = a'da türevlenebilir olmalı
- Sağdan ve soldan limitler eşit olmalı
> Süreklilik için türevlenebilirlik gerekmez (ör. |x| sürekli ama x = 0'da türevlenemez). Diğer üçü süreklilik tanımının parçasıdır.

? dy
lim (x → a⁺) f(x) = lim (x → a⁻) f(x) ise lim (x → a) f(x) vardır ve bu ortak değere eşittir.
= doğru
> İki taraflı limit, tek taraflı limitler var ve eşitse vardır.

? dy
Her polinom fonksiyon tüm reel sayılarda süreklidir.
= doğru
> Polinomlar her noktada tanımlıdır ve limitleri yerine koyarak bulunur; bu yüzden her yerde süreklidirler.

? dy
f(x) = 1/x fonksiyonu için f(−1) < 0 ve f(1) > 0 olduğundan ara değer teoremine göre (−1, 1) aralığında bir kökü vardır.
= yanlış
> Ara değer teoremi süreklilik ister. 1/x, x = 0'da süreksizdir ve hiçbir kökü yoktur.

## orta

? coktan
f(x) = x² + k (x < 2) ve f(x) = 3x + 1 (x ≥ 2) fonksiyonunun x = 2'de sürekli olması için k kaç olmalıdır?
- 1
* 3
- 5
- 7
- −1
> Soldan limit 4 + k, sağdan limit ve f(2) = 7. 4 + k = 7 ⇒ k = 3.

? coktan
lim (x → −∞) (2x³ − x)/(5 − x³) kaçtır?
- 2
* −2
- 0
- −∞
- 2/5
> Dereceler eşit (3); baş katsayılar 2/(−1) = −2.

? coktan
lim (x → ∞) (√(x² + 6x) − x) kaçtır?
- 0
- 6
* 3
- ∞
- 1
> Eşlenik: 6x/(√(x² + 6x) + x) = 6/(√(1 + 6/x) + 1) → 6/2 = 3.

? coktan
f(x) = (x² − 9)/(x² − 3x) fonksiyonunun x = 3'teki süreksizliği hangi türdendir?
* Kaldırılabilir süreksizlik
- Sıçrama süreksizliği
- Sonsuz süreksizlik
- Salınım süreksizliği
- Fonksiyon x = 3'te süreklidir
> (x − 3)(x + 3)/[x(x − 3)] = (x + 3)/x. x = 3'te limit 2 var ama f(3) tanımsız ⇒ kaldırılabilir.

? coktan
f(x) = (3x² − 2x)/(x² + 1) fonksiyonunun yatay asimptotu nedir?
- y = 0
- y = −2
* y = 3
- y = 1
- Yatay asimptot yoktur
> x → ±∞ iken baş katsayılar oranı 3/1 = 3. Payda hiç sıfır olmadığı için düşey asimptot da yoktur.

? coktan
lim (x → 2⁻) ⌊x⌋ (taban fonksiyonu) kaçtır?
* 1
- 2
- 0
- 3
- Limit yoktur
> x 2'den küçük ve 2'ye yakınken (ör. 1,999) ⌊x⌋ = 1'dir.

? coktan
f(x) = x³ − 4x + 1 denkleminin kökü için ara değer teoremine göre aşağıdaki aralıklardan hangisinde kesinlikle bir kök vardır?
- (2, 3)
* (0, 1)
- (3, 4)
- (−1, 0)
- (4, 5)
> f(0) = 1 > 0, f(1) = −2 < 0. Polinom sürekli ve işaret değişiyor ⇒ (0, 1)'de kök var. Diğer aralıklarda uç değerler aynı işaretlidir.

? coktan
f(x) = (2x² + 3)/(x − 1) fonksiyonunun eğik asimptotu nedir?
- y = 2x
* y = 2x + 2
- y = 2x − 2
- y = x + 2
- y = 2x + 5
> 2x² + 3 = (x − 1)(2x + 2) + 5 ⇒ f(x) = 2x + 2 + 5/(x − 1). Son terim 0'a gider.

? dy
lim (x → 0) 1/x² = +∞ olduğundan bu limit vardır ve değeri sonsuzdur.
= yanlış
> ∞ bir reel sayı değildir. "Limit +∞" yazımı fonksiyonun sınırsız büyüdüğünü anlatır; matematiksel olarak limit (sonlu bir değer olarak) yoktur.

? klasik
f(x) = (x + 1) (x < 0), f(x) = a (x = 0), f(x) = (x² + b) (x > 0) fonksiyonu x = 0'da sürekli olsun. a ve b'yi bulunuz.
= Soldan limit: lim (x → 0⁻) (x + 1) = 1. Sağdan limit: lim (x → 0⁺) (x² + b) = b. Limitin var olması için b = 1. Süreklilik için f(0) = limit ⇒ a = 1. Sonuç a = 1, b = 1. Puanlama: soldan limit 2, sağdan limit 2, limit varlık koşulu 3, f(0) koşulu 3.
> Sürekliliğin üç şartını sırayla uygula: tek taraflı limitler eşit olmalı, sonra bu değer fonksiyonun değerine eşit olmalı.

## zor

? coktan
lim (x → −∞) (√(x² + 1))/(2x) kaçtır?
- 1/2
* −1/2
- 0
- −∞
- 2
> x < 0 iken √(x²) = |x| = −x: √(x² + 1) = −x√(1 + 1/x²). Oran −√(1 + 1/x²)/2 → −1/2.

? coktan
f(x) = (x² − x − 6)/(x² − 9) fonksiyonu için aşağıdakilerden hangisi doğrudur?
- x = 3 ve x = −3 düşey asimptottur
* x = −3 düşey asimptot, x = 3'te kaldırılabilir süreksizlik vardır
- x = 3 düşey asimptot, x = −3'te delik vardır
- Yatay asimptotu y = 0'dır
- Fonksiyon her yerde süreklidir
> (x − 3)(x + 2)/[(x − 3)(x + 3)] = (x + 2)/(x + 3). x = 3 sadeleşir (delik), x = −3 düşey asimptottur. Yatay asimptot y = 1.

? coktan
lim (x → ∞) (√(4x² + x) − 2x) kaçtır?
- 0
* 1/4
- 1/2
- 1
- ∞
> Eşlenik: x/(√(4x² + x) + 2x) = 1/(√(4 + 1/x) + 2) → 1/(2 + 2) = 1/4.

? coktan
f(x) = (ax + 3) (x ≤ 1) ve f(x) = (x² + bx) (x > 1) fonksiyonu sürekli ve f(2) = 6 ise a + b kaçtır?
- 2
- 1
* 0
- 3
- −2
> f(2) ikinci parçadan hesaplanır: 4 + 2b = 6 ⇒ b = 1. Süreklilik (x = 1): a + 3 = 1 + b = 2 ⇒ a = −1. a + b = −1 + 1 = 0.

? coktan
lim (x → 1) (x − 1)/|x − 1| için aşağıdakilerden hangisi doğrudur?
- Limit 1'dir
- Limit −1'dir
- Limit 0'dır
* Limit yoktur
- Limit +∞'dur
> Sağdan |x − 1| = x − 1 ⇒ oran 1; soldan |x − 1| = −(x − 1) ⇒ oran −1. Tek taraflı limitler farklı.

? coktan
f(x) = x/(x² − 4) fonksiyonunun kaç tane asimptotu (düşey + yatay + eğik) vardır?
- 1
- 2
* 3
- 4
- 0
> Düşey: x = 2 ve x = −2 (pay sıfır değil). Yatay: pay derecesi küçük ⇒ y = 0. Toplam 3.

? coktan
g(x) = cos x − x denklemi için aşağıdakilerden hangisi kesinlikle doğrudur?
* (0, π/2) aralığında en az bir kökü vardır
- (π/2, π) aralığında bir kökü vardır
- Hiç kökü yoktur
- (−π/2, 0) aralığında bir kökü vardır
- x = 0 bir köküdür
> g(0) = 1 > 0, g(π/2) = −π/2 < 0, g sürekli ⇒ ADT'ye göre (0, π/2)'de kök vardır. (−π/2, 0)'da g pozitiftir, (π/2, π)'de negatiftir.

? dy
f fonksiyonu [a, b]'de sürekli ve f(a)·f(b) < 0 ise f'nin (a, b)'de tam olarak bir kökü vardır.
= yanlış
> Ara değer teoremi en az bir kök garanti eder; birden fazla kök olabilir (ör. x³ − x, [−2, 2]'de üç kök).

? klasik
x⁵ + 2x − 1 = 0 denkleminin (0, 1) aralığında bir kökü olduğunu kanıtlayınız. Kullandığınız teoremin şartlarını açıkça belirtiniz.
= f(x) = x⁵ + 2x − 1 polinom olduğundan tüm ℝ'de, dolayısıyla [0, 1]'de süreklidir. f(0) = −1 < 0 ve f(1) = 1 + 2 − 1 = 2 > 0. 0 sayısı f(0) ile f(1) arasındadır. Ara değer teoremine göre (0, 1)'de f(c) = 0 olacak şekilde en az bir c vardır. Puanlama: süreklilik gerekçesi 3, uç değerlerin hesabı 3, teoremin doğru uygulanması ve sonuç 4.
> Kanıt sorularında iki şart açıkça yazılmalıdır: kapalı aralıkta süreklilik ve uç değerlerin zıt işaretli olması.
