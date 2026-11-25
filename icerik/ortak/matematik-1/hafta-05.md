# 5. Hafta: Türev Tanımı ve Türev Kuralları

## kolay

? coktan
f(x) = x⁵ fonksiyonunun türevi nedir?
- x⁴
* 5x⁴
- 5x⁵
- 4x⁵
- 5x⁶
> Kuvvet kuralı: (xⁿ)′ = n·xⁿ⁻¹. Üs başa katsayı olarak iner, üs bir azalır: (x⁵)′ = 5x⁴.

? coktan
(7x³ − 4x + 9)′ ifadesinin sonucu nedir?
- 21x² + 5
* 21x² − 4
- 7x² − 4
- 21x³ − 4
- 21x² + 9
> Her terimin türevi ayrı alınır: (7x³)′ = 21x², (−4x)′ = −4, sabitin türevi (9)′ = 0. Sonuç 21x² − 4.

? coktan
f(x) = √x fonksiyonunun türevi nedir?
- √x / 2
* 1 / (2√x)
- 2√x
- 1 / √x
- −1 / (2√x)
> Kökü üslü biçime çevir: √x = x^(1/2). Kuvvet kuralı: (1/2)·x^(−1/2) = 1 / (2√x).

? coktan
(cos x)′ aşağıdakilerden hangisidir?
- sin x
* −sin x
- −cos x
- cos x
- tan x
> Temel türevler: (sin x)′ = cos x, (cos x)′ = −sin x. Kosinüsün türevindeki eksi işareti en sık unutulan noktadır.

? coktan
f(x) = eˣ + ln x ise f′(1) kaçtır?
- e
* e + 1
- 1
- e − 1
- 0
> f′(x) = eˣ + 1/x. x = 1 için f′(1) = e¹ + 1/1 = e + 1.

? coktan
f(x) = x² eğrisine x = 3 noktasında çizilen teğet doğrusunun eğimi kaçtır?
- 9
* 6
- 3
- 2
- 18
> Teğetin eğimi o noktadaki türevdir: f′(x) = 2x ⇒ f′(3) = 6. (9, eğim değil f(3) değeridir.)

? dy
(π²)′ = 2π'dir.
= yanlış
> π² bir sabittir (yaklaşık 9,87); x'e bağlı değildir. Sabitin türevi 0'dır: (π²)′ = 0.

? dy
Bir noktada türevlenebilen fonksiyon o noktada süreklidir.
= doğru
> Türevlenebilirlik sürekliliği gerektirir. Ancak tersi her zaman doğru değildir: |x| fonksiyonu x = 0'da sürekli ama türevlenemez.

## orta

? coktan
(x² · sin x)′ ifadesinin sonucu nedir?
- 2x · cos x
* 2x · sin x + x² · cos x
- 2x · sin x − x² · cos x
- x² · cos x
- 2x · sin x
> Çarpım kuralı: (f·g)′ = f′·g + f·g′. f = x², g = sin x ⇒ 2x·sin x + x²·cos x. (f·g)′ ≠ f′·g′ olduğuna dikkat.

? coktan
f(x) = (x² + 1) / (x − 1) fonksiyonunun türevi nedir?
- (x² + 2x + 1) / (x − 1)²
* (x² − 2x − 1) / (x − 1)²
- (−x² + 2x + 1) / (x − 1)²
- 2x
- (3x² − 2x + 1) / (x − 1)²
> Bölüm kuralı: (f′·g − f·g′) / g² = [2x(x − 1) − (x² + 1)·1] / (x − 1)² = (x² − 2x − 1) / (x − 1)². Paydaki sırayı ters yazmak (−x² + 2x + 1 şıkkı) işareti değiştirir.

? coktan
(1 / x³)′ ifadesinin sonucu nedir?
- −3 / x²
* −3 / x⁴
- 3 / x⁴
- −1 / (3x²)
- 1 / (3x²)
> 1/x³ = x⁻³ ⇒ (x⁻³)′ = −3·x⁻⁴ = −3 / x⁴. Negatif üste bir azaltınca −3, −4 olur.

? coktan
f(x) = x³ − 3x eğrisinin teğetinin yatay (eğimi 0) olduğu noktaların x değerleri nelerdir?
- Yalnız x = 1
* x = 1 ve x = −1
- x = 0
- x = √3 ve x = −√3
- x = 3
> Yatay teğet ⇔ f′(x) = 0. f′(x) = 3x² − 3 = 0 ⇒ x² = 1 ⇒ x = ±1. (±√3, f(x) = 0 olan yerlerdir; teğetle karıştırılmamalı.)

? coktan
f(x) = x² + 3x eğrisine x = 1 noktasında çizilen teğet doğrusunun denklemi nedir?
- y = 5x + 4
* y = 5x − 1
- y = 4x + 1
- y = 5x − 4
- y = 2x + 2
> Nokta: f(1) = 4 ⇒ (1, 4). Eğim: f′(x) = 2x + 3 ⇒ f′(1) = 5. Teğet: y − 4 = 5(x − 1) ⇒ y = 5x − 1.

? coktan
(x · eˣ)′ ifadesinin sonucu nedir?
- eˣ
* eˣ(x + 1)
- x · eˣ
- eˣ(x − 1)
- x · eˣ⁻¹
> Çarpım kuralı: (x)′·eˣ + x·(eˣ)′ = eˣ + x·eˣ = eˣ(x + 1).

? dy
|x| fonksiyonu x = 0 noktasında hem sürekli hem türevlenebilirdir.
= yanlış
> |x| x = 0'da süreklidir ama sağdan türev +1, soldan türev −1 olduğundan türev yoktur (grafikte köşe noktası).

? dy
Bölüm kuralı (f / g)′ = (f·g′ − f′·g) / g² şeklindedir.
= yanlış
> Doğrusu (f / g)′ = (f′·g − f·g′) / g². Paydaki terimlerin sırası ters yazılırsa sonucun işareti değişir.

## zor

? coktan
f(x) = (x³ − 2x) · eˣ ise f′(0) kaçtır?
- 0
* −2
- 2
- −1
- 1
> Çarpım kuralı: f′(x) = (3x² − 2)·eˣ + (x³ − 2x)·eˣ. x = 0 için f′(0) = (−2)·1 + 0·1 = −2.

? coktan
y = (2x + 1) / (x² + 3) eğrisinin x = 1 noktasındaki teğet doğrusunun denklemi nedir?
- y = x/8 + 3/4
* y = x/8 + 5/8
- y = −x/8 + 7/8
- y = x/4 + 1/2
- y = 8x − 29/4
> Nokta: y(1) = 3/4. Bölüm kuralı: y′ = [2(x² + 3) − (2x + 1)·2x] / (x² + 3)² = (−2x² − 2x + 6) / (x² + 3)². Eğim y′(1) = 2/16 = 1/8. Teğet: y − 3/4 = (1/8)(x − 1) ⇒ y = x/8 + 5/8.

? coktan
f(x) = 1/x için lim (h → 0) [f(x + h) − f(x)] / h limitinin sonucu nedir?
- 1 / x²
* −1 / x²
- −1 / x
- ln x
- 0
> [1/(x + h) − 1/x] / h = [x − (x + h)] / [h·x(x + h)] = −h / [h·x(x + h)] = −1 / [x(x + h)]. h → 0 ⇒ −1/x². Bu, (x⁻¹)′ = −x⁻² sonucunun tanımdan bulunuşudur.

? coktan
f(x) = x · ln x ise f′(e) kaçtır?
- 1
* 2
- e
- 1/e
- e + 1
> f′(x) = 1·ln x + x·(1/x) = ln x + 1. f′(e) = ln e + 1 = 1 + 1 = 2.

? coktan
f(x) = tan x ise f′(π/4) kaçtır?
- 1
* 2
- √2
- 1/2
- 0
> (tan x)′ = 1 / cos² x. cos(π/4) = √2/2 ⇒ cos²(π/4) = 1/2 ⇒ f′(π/4) = 1 / (1/2) = 2. (Ya da 1 + tan²(π/4) = 1 + 1 = 2.)

? dy
(eˣ)′ = x · eˣ⁻¹ eşitliği doğrudur.
= yanlış
> Kuvvet kuralı yalnızca taban değişken, üs sabit olduğunda (xⁿ) geçerlidir. eˣ üstel fonksiyondur ve türevi kendisidir: (eˣ)′ = eˣ.

? klasik
f(x) = x² fonksiyonunun türevini limit tanımını kullanarak bulunuz. Ardından eğrinin x = −2 noktasındaki teğet doğrusunun denklemini yazınız.
= Tanım: f′(x) = lim (h → 0) [(x + h)² − x²] / h = lim (h → 0) (2xh + h²) / h = lim (h → 0) (2x + h) = 2x. Nokta: f(−2) = 4 ⇒ (−2, 4). Eğim: f′(−2) = −4. Teğet: y − 4 = −4(x + 2) ⇒ y = −4x − 4. Puanlama: limit tanımı ve sadeleştirme 5, nokta ve eğim 3, teğet denklemi 2.
> Tanımla türev sorularında (x + h)² açılımı ve h'nin sadeleştirilmesi adım adım gösterilmelidir; doğrudan kuvvet kuralı yazmak tam puan almaz.

? klasik
f(x) = (x² − 1) / (x² + 1) fonksiyonunun türevini bulunuz ve eğrinin yatay teğete sahip olduğu noktayı belirleyiniz.
= Bölüm kuralı: f′(x) = [2x(x² + 1) − (x² − 1)·2x] / (x² + 1)² = (2x³ + 2x − 2x³ + 2x) / (x² + 1)² = 4x / (x² + 1)². Yatay teğet için f′(x) = 0 ⇒ 4x = 0 ⇒ x = 0 (payda hiçbir zaman sıfır olmaz). f(0) = −1 olduğundan nokta (0, −1)'dir. Puanlama: türev 6, f′ = 0 çözümü 2, nokta 2.
> Yatay teğet ⇔ türev sıfır. Rasyonel ifadede yalnızca pay sıfırlanır; paydanın sıfır olmadığı kontrol edilmelidir.
