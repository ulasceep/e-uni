# 4. Hafta: Tek Taraflı Limitler ve Süreklilik

## kolay

? coktan
f(x) = x + 2 (x < 1) ve f(x) = 4x − 1 (x ≥ 1) için lim (x → 1⁻) f(x) kaçtır?
- 1
* 3
- 2
- 4
- Limit yoktur
> Soldan yaklaşırken x < 1 parçası kullanılır: 1 + 2 = 3.

? coktan
lim (x → 0⁺) |x|/x kaçtır?
- −1
- 0
* 1
- ∞
- Limit yoktur
> x > 0 iken |x| = x olduğundan oran 1'dir.

? coktan
lim (x → ∞) (5x² + 1)/(2x² − 3) kaçtır?
- 0
- 5
- −1/3
* 5/2
- ∞
> Dereceler eşit; baş katsayılar oranı 5/2.

? coktan
lim (x → ∞) (3x + 1)/(x² + 4) kaçtır?
- 3
- 1/4
- ∞
- 3/4
* 0
> Pay derecesi (1) paydanınkinden (2) küçük ⇒ limit 0.

? coktan
f(x) = 1/(x − 2) fonksiyonunun düşey asimptotu nedir?
* x = 2
- x = 0
- x = −2
- y = 0
- y = 2
> Payda x = 2'de sıfır, pay 1 (sıfır değil) ⇒ düşey asimptot x = 2.

? coktan
lim (x → 3⁺) 1/(x − 3) nedir?
- −∞
* +∞
- 0
- 1/3
- 3
> x 3'ten biraz büyükken x − 3 küçük pozitif bir sayıdır; 1/(küçük pozitif) → +∞.

? coktan
Bir f fonksiyonunun x = a'da sürekli olması için aşağıdakilerden hangisi gerekli DEĞİLDİR?
- f(a) tanımlı olmalı
- lim (x → a) f(x) var olmalı
* f, x = a'da türevlenebilir olmalı
- lim (x → a) f(x) = f(a) olmalı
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
- 5
- 7
* 3
- −1
> Soldan limit 4 + k, sağdan limit ve f(2) = 7. 4 + k = 7 ⇒ k = 3.

? coktan
lim (x → −∞) (2x³ − x)/(5 − x³) kaçtır?
- 2
- 0
- −∞
- 2/5
* −2
> Dereceler eşit (3); baş katsayılar 2/(−1) = −2.

? coktan
lim (x → ∞) (√(x² + 6x) − x) kaçtır?
* 3
- 0
- 6
- ∞
- 1
> Eşlenik: 6x/(√(x² + 6x) + x) = 6/(√(1 + 6/x) + 1) → 6/2 = 3.

? coktan
f(x) = (x² − 9)/(x² − 3x) fonksiyonunun x = 3'teki süreksizliği hangi türdendir?
- Sıçrama süreksizliği
* Kaldırılabilir süreksizlik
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
- 2
- 0
- 3
* 1
- Limit yoktur
> x 2'den küçük ve 2'ye yakınken (ör. 1,999) ⌊x⌋ = 1'dir.

? coktan
f(x) = x³ − 4x + 1 denkleminin kökü için ara değer teoremine göre aşağıdaki aralıklardan hangisinde kesinlikle bir kök vardır?
- (2, 3)
- (3, 4)
- (−1, 0)
- (4, 5)
* (0, 1)
> f(0) = 1 > 0, f(1) = −2 < 0. Polinom sürekli ve işaret değişiyor ⇒ (0, 1)'de kök var. Diğer aralıklarda uç değerler aynı işaretlidir.

? coktan
f(x) = (2x² + 3)/(x − 1) fonksiyonunun eğik asimptotu nedir?
* y = 2x + 2
- y = 2x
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
- x = 3 düşey asimptot, x = −3'te delik vardır
* x = −3 düşey asimptot, x = 3'te kaldırılabilir süreksizlik vardır
- Yatay asimptotu y = 0'dır
- Fonksiyon her yerde süreklidir
> (x − 3)(x + 2)/[(x − 3)(x + 3)] = (x + 2)/(x + 3). x = 3 sadeleşir (delik), x = −3 düşey asimptottur. Yatay asimptot y = 1.

? coktan
lim (x → ∞) (√(4x² + x) − 2x) kaçtır?
- 0
- 1/2
- 1
* 1/4
- ∞
> Eşlenik: x/(√(4x² + x) + 2x) = 1/(√(4 + 1/x) + 2) → 1/(2 + 2) = 1/4.

? coktan
f(x) = (ax + 3) (x ≤ 1) ve f(x) = (x² + bx) (x > 1) fonksiyonu sürekli ve f(2) = 6 ise a + b kaçtır?
- 2
- 1
- 3
- −2
* 0
> f(2) ikinci parçadan hesaplanır: 4 + 2b = 6 ⇒ b = 1. Süreklilik (x = 1): a + 3 = 1 + b = 2 ⇒ a = −1. a + b = −1 + 1 = 0.

? coktan
lim (x → 1) (x − 1)/|x − 1| için aşağıdakilerden hangisi doğrudur?
* Limit yoktur
- Limit 1'dir
- Limit −1'dir
- Limit 0'dır
- Limit +∞'dur
> Sağdan |x − 1| = x − 1 ⇒ oran 1; soldan |x − 1| = −(x − 1) ⇒ oran −1. Tek taraflı limitler farklı.

? coktan
f(x) = x/(x² − 4) fonksiyonunun kaç tane asimptotu (düşey + yatay + eğik) vardır?
- 1
* 3
- 2
- 4
- 0
> Düşey: x = 2 ve x = −2 (pay sıfır değil). Yatay: pay derecesi küçük ⇒ y = 0. Toplam 3.

? coktan
g(x) = cos x − x denklemi için aşağıdakilerden hangisi kesinlikle doğrudur?
- (π/2, π) aralığında bir kökü vardır
- Hiç kökü yoktur
* (0, π/2) aralığında en az bir kökü vardır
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

## kolay

? klasik
f(x) = 2x − 1 (x < 3) ve f(x) = x + 2 (x ≥ 3) fonksiyonu için sağdan ve soldan limitleri hesaplayınız; lim (x → 3) f(x) var mıdır?
= Soldan: lim (x → 3⁻) (2x − 1) = 5. Sağdan: lim (x → 3⁺) (x + 2) = 5. Eşit olduklarından limit vardır ve 5'tir. Puanlama: soldan 3, sağdan 3, sonuç 4.
> İki taraflı limit, tek taraflı limitler eşit olduğunda vardır.

? klasik
lim (x → 0) |x|/x limitinin var olup olmadığını tek taraflı limitlerle gösteriniz.
= x > 0: |x|/x = 1 ⇒ sağdan limit 1. x < 0: |x|/x = −1 ⇒ soldan limit −1. Farklı olduklarından limit yoktur. Puanlama: sağdan 3, soldan 3, sonuç 4.
> Mutlak değerin içi sıfır olan noktada iki taraf mutlaka ayrı incelenir.

? klasik
lim (x → ∞) (4x³ − x + 2)/(2x³ + 5x²) limitini hesaplayınız.
= Pay ve paydayı x³'e böl: (4 − 1/x² + 2/x³)/(2 + 5/x) → 4/2 = 2. Puanlama: bölme 4, limitler 3, sonuç 3.
> Dereceler eşitse sonsuzdaki limit baş katsayıların oranıdır.

? klasik
f(x) = (x + 1)/(x − 2) fonksiyonunun düşey ve yatay asimptotlarını bulunuz.
= x = 2'de payda 0, pay 3 ≠ 0 ⇒ düşey asimptot x = 2. x → ±∞ iken f → 1 ⇒ yatay asimptot y = 1. Puanlama: düşey 5, yatay 5.
> Düşey asimptot paydanın sıfırları (pay sıfır değilken), yatay asimptot sonsuzdaki limittir.

? klasik
lim (x → 2⁻) 1/(x − 2) ve lim (x → 2⁺) 1/(x − 2) limitlerini bulunuz.
= x < 2 için x − 2 küçük negatif ⇒ −∞. x > 2 için küçük pozitif ⇒ +∞. Puanlama: her taraf 4, işaret gerekçesi 2.
> Sayı/0 durumunda işaret, paydanın o taraftaki işaretinden belirlenir.

? klasik
Bir fonksiyonun x = a'da sürekli olması için gereken üç şartı yazınız ve f(x) = x² + 1'in x = 2'de sürekli olduğunu gösteriniz.
= Şartlar: (1) f(a) tanımlı, (2) lim (x → a) f(x) var, (3) lim = f(a). f(2) = 5; polinom olduğundan lim (x → 2) f(x) = 5; ikisi eşit ⇒ süreklidir. Puanlama: üç şart 6, örnek 4.
> Süreklilik tanımının üç parçası da sınavda ayrı ayrı yazılmalıdır.

## orta

? klasik
f(x) = kx² (x ≤ 2) ve f(x) = 3x + 2 (x > 2) fonksiyonunun her yerde sürekli olması için k ne olmalıdır?
= x = 2'de: soldan ve f(2) = 4k, sağdan 3 · 2 + 2 = 8 ⇒ 4k = 8 ⇒ k = 2. Diğer noktalarda polinom parçalar zaten süreklidir. Puanlama: sınır noktası koşulu 5, çözüm 3, diğer noktalar gerekçesi 2.
> Parçalı fonksiyonda süreklilik yalnızca parçaların birleştiği noktalarda kontrol edilir.

? klasik
lim (x → ∞) (√(x² + 3x) − x) limitini hesaplayınız.
= Eşlenik: 3x/(√(x² + 3x) + x) = 3/(√(1 + 3/x) + 1) → 3/2. Puanlama: eşlenik 4, x'e bölme 4, sonuç 2.
> ∞ − ∞ köklü belirsizliklerde eşlenikle çarpmak ifadeyi ∞/∞ türüne çevirir.

? klasik
f(x) = (x² − 4)/(x − 2) (x ≠ 2), f(2) = 3 fonksiyonu x = 2'de sürekli midir? Değilse süreksizliğin türünü belirtiniz ve f(2)'yi nasıl tanımlamak gerektiğini söyleyiniz.
= lim (x → 2) (x + 2) = 4 ≠ f(2) = 3 ⇒ sürekli değil. Limit var ama fonksiyon değerine eşit değil ⇒ kaldırılabilir süreksizlik. f(2) = 4 tanımlanırsa sürekli olur. Puanlama: limit 3, sonuç 3, tür 2, düzeltme 2.
> Kaldırılabilir süreksizlik, fonksiyon değeri yeniden tanımlanarak giderilebilir.

? klasik
f(x) = (2x² + x − 1)/(x + 3) fonksiyonunun eğik asimptotunu bulunuz.
= Polinom bölmesi: 2x² + x − 1 = (x + 3)(2x − 5) + 14 ⇒ f(x) = 2x − 5 + 14/(x + 3). x → ±∞ iken son terim 0 ⇒ eğik asimptot y = 2x − 5. Puanlama: bölme 6, asimptot 4.
> Pay derecesi paydanınkinden tam bir fazlaysa eğik asimptot vardır.

? klasik
x³ − 3x + 1 = 0 denkleminin (1, 2) aralığında bir kökü olduğunu ara değer teoremiyle gösteriniz.
= f(x) = x³ − 3x + 1 polinom ⇒ [1, 2]'de sürekli. f(1) = −1 < 0, f(2) = 8 − 6 + 1 = 3 > 0. ADT'ye göre (1, 2)'de f(c) = 0 olan c vardır. Puanlama: süreklilik 3, uç değerler 4, sonuç 3.
> İşaret değişimi ve kapalı aralıkta süreklilik birlikte kök varlığını garanti eder.

? klasik
lim (x → −∞) (3x + 1)/√(x² + 4) limitini hesaplayınız.
= x < 0 ⇒ √(x² + 4) = |x|√(1 + 4/x²) = −x√(1 + 4/x²). Oran (3x + 1)/(−x√(1 + 4/x²)) = (3 + 1/x)/(−√(1 + 4/x²)) → −3. Puanlama: |x| = −x gözlemi 5, sadeleştirme 3, sonuç 2.
> x → −∞ iken kökten x çıkarılırken işaret değişir.

## zor

? klasik
f(x) = (x² − x − 2)/|x − 2| fonksiyonu için x = 2'deki sağdan ve soldan limitleri bulunuz; süreksizliğin türünü belirtiniz.
= Pay (x − 2)(x + 1). x > 2: |x − 2| = x − 2 ⇒ f = x + 1 → 3. x < 2: |x − 2| = −(x − 2) ⇒ f = −(x + 1) → −3. Tek taraflı limitler sonlu ama farklı ⇒ sıçrama süreksizliği. Puanlama: çarpanlar 2, sağdan 3, soldan 3, tür 2.
> Mutlak değer ve sadeleşen çarpan birlikteyse sıçrama süreksizliği oluşur.

? klasik
f(x) = (ax + b) (x < 1), f(1) = 3, f(x) = (x² + bx + a) (x > 1) fonksiyonunun x = 1'de sürekli olması için a ve b'yi bulunuz.
= Soldan: a + b = 3. Sağdan: 1 + b + a = 3 ⇒ a + b = 2. İki koşul çelişir (3 ≠ 2) ⇒ hiçbir a, b için sürekli olamaz. Puanlama: soldan koşul 3, sağdan koşul 3, çelişkinin fark edilmesi ve sonuç 4.
> Her parametre sorusunun çözümü olmak zorunda değildir; çelişki de geçerli bir sonuçtur.

? klasik
f(x) = x/(x² − 1) fonksiyonunun tüm asimptotlarını bulunuz ve x = 1 civarındaki tek taraflı limitlerin işaretlerini belirleyiniz.
= Payda (x − 1)(x + 1) ⇒ x = ±1'de pay sıfır değil ⇒ düşey asimptotlar x = 1 ve x = −1. Pay derecesi küçük ⇒ yatay asimptot y = 0. x → 1⁺: pay ≈ 1 > 0, payda küçük pozitif ⇒ +∞; x → 1⁻: payda küçük negatif ⇒ −∞. Puanlama: düşey asimptotlar 3, yatay 2, tek taraflı limitler 5.
> İşaret analizi, grafiğin asimptot yakınındaki davranışını çizmek için gereklidir.

? klasik
cos x = x denkleminin [0, 1] aralığında bir çözümü olduğunu gösteriniz.
= g(x) = cos x − x süreklidir (sürekli fonksiyonların farkı). g(0) = 1 > 0, g(1) = cos 1 − 1 < 0 (cos 1 < 1). ADT'ye göre (0, 1)'de g(c) = 0, yani cos c = c olan c vardır. Puanlama: yardımcı fonksiyon 3, süreklilik 2, işaretler 3, sonuç 2.
> Denklemi f(x) = 0 biçimine getirmek ADT'yi uygulanabilir kılar.

? klasik
lim (x → ∞) (√(4x² + x) − 2x) ve lim (x → −∞) (√(4x² + x) + 2x) limitlerini hesaplayınız.
= x → ∞: eşlenik ⇒ x/(√(4x² + x) + 2x) = 1/(√(4 + 1/x) + 2) → 1/4. x → −∞: eşlenik ⇒ (4x² + x − 4x²)/(√(4x² + x) − 2x) = x/(−x√(4 + 1/x) − 2x) = 1/(−√(4 + 1/x) − 2) → −1/4. Puanlama: her limit 5.
> Negatif sonsuzda √(x²) = −x olduğu için paydada iki terim aynı işaretli toplanır.

? klasik
f(x) = 1/(1 + e^(1/x)) fonksiyonu için x = 0'daki sağdan ve soldan limitleri bulunuz ve süreksizliğin türünü belirleyiniz.
= x → 0⁺: 1/x → +∞, e^(1/x) → ∞ ⇒ f → 0. x → 0⁻: 1/x → −∞, e^(1/x) → 0 ⇒ f → 1. Tek taraflı limitler sonlu ve farklı ⇒ sıçrama süreksizliği. Puanlama: sağdan 4, soldan 4, tür 2.
> e^(1/x) ifadesi sıfırın iki yanında çok farklı davrandığı için tek taraflı limitler mutlaka ayrı incelenir.
