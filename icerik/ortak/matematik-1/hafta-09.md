# 9. Hafta: Türev Uygulamaları II

## kolay

? coktan
f(x) = x³ fonksiyonunun büküm noktası nedir?
* (0, 0)
- (1, 1)
- (−1, −1)
- Büküm noktası yoktur
- (0, 1)
> f″(x) = 6x; x = 0'da işaret − → + değişir. Büküm noktası (0, 0).

? coktan
f″(x) > 0 olan bir aralıkta grafik için ne söylenebilir?
- Aşağı bükük (∩)
* Yukarı bükük (∪)
- Artandır
- Azalandır
- Doğrusaldır
> İkinci türevin pozitif olması grafiğin yukarı bükük (konveks) olduğunu gösterir.

? coktan
lim (x → 0) (eˣ − 1)/x kaçtır?
- 0
* 1
- e
- ∞
- −1
> 0/0 belirsizliği. L'Hospital: eˣ/1 → 1.

? coktan
f(x) = x² − 4x + 7 fonksiyonu için x = 2 noktasında ne vardır?
* Yerel minimum
- Yerel maksimum
- Büküm noktası
- Ekstremum yok
- Süreksizlik
> f′(2) = 0 ve f″(x) = 2 > 0 ⇒ ikinci türev testine göre yerel minimum.

? coktan
lim (x → ∞) ln x / x kaçtır?
* 0
- 1
- ∞
- e
- Limit yoktur
> ∞/∞. L'Hospital: (1/x)/1 → 0.

? coktan
Çevresi 20 cm olan dikdörtgenlerden alanı en büyük olanın alanı kaç cm²'dir?
- 20
- 24
* 25
- 50
- 100
> 2x + 2y = 20 ⇒ y = 10 − x. A = x(10 − x), A′ = 10 − 2x = 0 ⇒ x = 5 ⇒ kare, alan 25.

? coktan
f(x) = x³ − 3x fonksiyonunun x = −1'deki yerel ekstremumu nedir?
- Yerel minimum −2
* Yerel maksimum 2
- Yerel minimum 2
- Yerel maksimum −2
- Ekstremum yok
> f′(−1) = 0, f″(x) = 6x ⇒ f″(−1) = −6 < 0 ⇒ yerel maksimum, f(−1) = −1 + 3 = 2.

? dy
f″(c) = 0 ise x = c mutlaka bir büküm noktasıdır.
= yanlış
> f(x) = x⁴ için f″(0) = 0 ama f″ işaret değiştirmez (hep ≥ 0); büküm noktası yoktur.

? dy
L'Hospital kuralında pay ve paydanın türevleri ayrı ayrı alınır.
= doğru
> Kural lim f/g = lim f′/g′ şeklindedir; bölüm kuralıyla (f/g)′ alınmaz.

? dy
lim (x → 0) (x + 1)/(x + 2) limitine L'Hospital kuralı uygulanabilir.
= yanlış
> Yerine koyunca 1/2 bulunur; belirsizlik yoktur. Kural yalnızca 0/0 veya ∞/∞ için geçerlidir (uygulanırsa yanlış sonuç 1 çıkar).

## orta

? coktan
f(x) = x³ − 3x² + 2 fonksiyonu hangi aralıkta aşağı bükük (∩)?
* (−∞, 1)
- (1, ∞)
- (0, 2)
- (−∞, 0)
- (2, ∞)
> f″ = 6x − 6 < 0 ⇔ x < 1.

? coktan
lim (x → 0) (x − sin x)/x³ kaçtır?
- 0
- 1
* 1/6
- 1/3
- 1/2
> Üç kez L'Hospital: (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → 1/6.

? coktan
lim (x → 0⁺) x ln x kaçtır?
* 0
- −∞
- 1
- −1
- ∞
> 0 · (−∞). ln x/(1/x) → L'Hospital: (1/x)/(−1/x²) = −x → 0.

? coktan
lim (x → ∞) x²/eˣ kaçtır?
* 0
- 1
- ∞
- 2
- e
> İki kez L'Hospital: 2x/eˣ → 2/eˣ → 0. Üstel fonksiyon her polinomdan hızlı büyür.

? coktan
f(x) = x⁴ − 4x³ fonksiyonunun büküm noktalarının x değerleri hangileridir?
- Yalnızca x = 0
- Yalnızca x = 2
* x = 0 ve x = 2
- x = 0 ve x = 3
- Büküm noktası yoktur
> f″ = 12x² − 24x = 12x(x − 2). İşaret: (−∞,0) +, (0,2) −, (2,∞) +. İki noktada da işaret değişiyor.

? coktan
Kenarı 12 cm olan kare kartonun köşelerinden x cm'lik kareler kesilip üstü açık kutu yapılıyor. Hacmin en büyük olması için x kaç olmalıdır?
- 1
* 2
- 3
- 4
- 6
> V = x(12 − 2x)², V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 (x = 6 kutu oluşturmaz). V(2) = 128.

? coktan
Çarpımları 16 olan iki pozitif sayının toplamı en az kaçtır?
- 16
- 10
* 8
- 17
- 4
> y = 16/x, S = x + 16/x. S′ = 1 − 16/x² = 0 ⇒ x = 4 ⇒ S = 8 (S″ > 0, minimum).

? coktan
lim (x → ∞) (1 + 2/x)ˣ kaçtır?
- 1
- e
* e²
- 2
- ∞
> 1^∞ belirsizliği. ln y = x ln(1 + 2/x) → L'Hospital ile 2 ⇒ y → e².

? dy
f(x) = x/(x² + 1) fonksiyonunun yatay asimptotu y = 0'dır ve fonksiyon tektir.
= doğru
> x → ±∞ iken payın derecesi küçük olduğundan f → 0. f(−x) = −x/(x² + 1) = −f(x) ⇒ tek.

? klasik
f(x) = x³ − 6x² + 9x fonksiyonu için: kritik noktaları, artan/azalan aralıklarını, yerel ekstremumları, konkavlık aralıklarını ve büküm noktasını bulunuz.
= f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3) ⇒ kritik x = 1, x = 3. Artan (−∞, 1) ∪ (3, ∞), azalan (1, 3). f″ = 6x − 12. f″(1) = −6 < 0 ⇒ yerel maks f(1) = 4; f″(3) = 6 > 0 ⇒ yerel min f(3) = 0. f″ < 0 ⇔ x < 2 (aşağı bükük), f″ > 0 ⇔ x > 2 (yukarı bükük). Büküm noktası (2, f(2)) = (2, 2). Puanlama: kritik noktalar 2, artan/azalan 2, ekstremumlar 2, konkavlık 2, büküm noktası 2.
> Eğri çizimi sorularında her adım ayrı puanlanır; tabloyu düzenli kurmak hem hata riskini azaltır hem puanı korur.

## zor

? coktan
lim (x → 0) (1/x − 1/sin x) kaçtır?
* 0
- 1
- −1
- 1/2
- ∞
> ∞ − ∞. Payda eşitle: (sin x − x)/(x sin x) → 0/0. L'Hospital: (cos x − 1)/(sin x + x cos x) → 0/0 → (−sin x)/(2 cos x − x sin x) → 0/2 = 0.

? coktan
lim (x → 0⁺) xˣ kaçtır?
- 0
* 1
- e
- ∞
- Limit yoktur
> 0⁰ belirsizliği. ln y = x ln x → 0 (önceki sonuç) ⇒ y → e⁰ = 1.

? coktan
y = x² parabolü üzerinde (3, 0) noktasına en yakın noktanın x koordinatı nedir?
- 0
* 1
- √3
- 3/2
- 2
> Uzaklığın karesi D = (x − 3)² + x⁴. D′ = 2(x − 3) + 4x³ = 0 ⇒ 2x³ + x − 3 = 0 ⇒ x = 1 (tek reel kök). En yakın nokta (1, 1).

? coktan
Yarıçapı r olan bir küreye içten çizilen en büyük hacimli silindirin yüksekliği nedir?
- r
* 2r/√3
- r√2
- 2r
- r/√3
> Silindirin yarıçapı a, yüksekliği h ⇒ a² + (h/2)² = r². V = π(r² − h²/4)h. V′ = π(r² − 3h²/4) = 0 ⇒ h = 2r/√3.

? coktan
f(x) = x e^(−x²) fonksiyonunun mutlak maksimum değeri nedir?
- 1
* 1/√(2e)
- 1/e
- √2
- 1/2
> f′ = e^(−x²)(1 − 2x²) = 0 ⇒ x = ±1/√2. f(1/√2) = (1/√2)e^(−1/2) = 1/√(2e). x → ±∞ iken f → 0 olduğundan mutlak maksimumdur.

? coktan
lim (x → 0) (eˣ − 1 − x)/x² kaçtır?
- 0
- 1
* 1/2
- 2
- ∞
> İki kez L'Hospital: (eˣ − 1)/(2x) → eˣ/2 → 1/2.

? coktan
f(x) = ax³ + bx² fonksiyonunun (1, 2) noktasında büküm noktası varsa a + b kaçtır?
- 4
* 2
- 6
- −2
- 0
> Nokta eğride: a + b = 2. (Kontrol: f″ = 6ax + 2b, f″(1) = 0 ⇒ 6a + 2b = 0 ⇒ b = −3a ⇒ a − 3a = 2 ⇒ a = −1, b = 3; a + b = 2.)

? dy
Bir fonksiyonun kritik noktasında f″(c) = 0 ise ikinci türev testi sonuç vermez; birinci türev testine bakılmalıdır.
= doğru
> f″(c) = 0 olduğunda c'de maksimum, minimum ya da ikisi de olmayabilir (x⁴, −x⁴, x³ örnekleri).

? klasik
Bir çiftçi nehir kenarında dikdörtgen bir alanı 600 m'lik telle çevirecektir; nehir tarafına tel çekilmeyecektir. Alanın en büyük olması için boyutlar ne olmalıdır ve en büyük alan nedir?
= Nehre dik kenarlar x, nehre paralel kenar y olsun. Kısıt: 2x + y = 600 ⇒ y = 600 − 2x. Alan A(x) = x(600 − 2x) = 600x − 2x², 0 < x < 300. A′(x) = 600 − 4x = 0 ⇒ x = 150. A″ = −4 < 0 ⇒ maksimum. y = 300. Boyutlar 150 m × 300 m, en büyük alan 45 000 m². Puanlama: değişken ve kısıt 3, alan fonksiyonu 2, türev ve kritik nokta 2, maksimum doğrulaması 1, sonuç 2.
> Nehir tarafına tel çekilmediği için kısıtta yalnızca üç kenar vardır; bu ayrıntıyı kaçırmak cevabı değiştirir.

? klasik
lim (x → 0) (cos x)^(1/x²) limitini hesaplayınız.
= 1^∞ belirsizliği. y = (cos x)^(1/x²) ⇒ ln y = ln(cos x)/x². x → 0 iken 0/0 ⇒ L'Hospital: (−sin x/cos x)/(2x) = −tan x/(2x) → −1/2. Dolayısıyla ln y → −1/2 ve y → e^(−1/2) = 1/√e. Puanlama: belirsizliğin tespiti 2, ln alma 2, L'Hospital uygulaması 4, sonuç 2.
> Üslü belirsizliklerde önce logaritmanın limiti bulunur, en sonda e üssüne geri dönülür; bu son adım sık unutulur.
