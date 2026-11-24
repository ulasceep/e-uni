# 12. Hafta: Yineleme Bağıntıları

## kolay

? coktan
a₀ = 2 ve aₙ = aₙ₋₁ + 3 (n ≥ 1) ise a₄ kaçtır?
- 12
* 14
- 11
- 17
- 9
> 2, 5, 8, 11, 14.

? coktan
a₀ = 1 ve aₙ = 2aₙ₋₁ ise aₙ nin kapalı formu nedir?
- 2n
* 2ⁿ
- n²
- 2n + 1
- n!
> Her adımda iki katına çıkar.

? coktan
Fibonacci dizisinin yineleme bağıntısı hangisidir?
- Fₙ = 2Fₙ₋₁
* Fₙ = Fₙ₋₁ + Fₙ₋₂
- Fₙ = Fₙ₋₁ · Fₙ₋₂
- Fₙ = n · Fₙ₋₁
- Fₙ = Fₙ₋₁ + 1
> Her terim kendinden önceki iki terimin toplamıdır.

? coktan
Yıllık %10 faizle bankaya yatırılan 1000 TL için n yıl sonraki tutar Pₙ hangi bağıntıyı sağlar?
- Pₙ = Pₙ₋₁ + 100
* Pₙ = 1,1 · Pₙ₋₁
- Pₙ = 0,1 · Pₙ₋₁
- Pₙ = Pₙ₋₁ + Pₙ₋₂
- Pₙ = 1000 · n
> Bileşik faiz: Pₙ = 1000 · 1,1ⁿ.

? coktan
aₙ = 5aₙ₋₁ − 6aₙ₋₂ bağıntısının karakteristik denklemi nedir?
* r² − 5r + 6 = 0
- r² + 5r − 6 = 0
- r − 5 = 0
- r² − 6 = 0
- 5r − 6 = 0
> aₙ = rⁿ konularak r² = 5r − 6 elde edilir.

? dy
Hanoi kuleleri probleminde hamle sayısı Hₙ = 2Hₙ₋₁ + 1 bağıntısını sağlar.
= doğru
> n − 1 disk iki kez taşınır, en büyük disk bir kez taşınır.

? dy
aₙ = aₙ₋₁ + n² bağıntısı doğrusal homojen bir yineleme bağıntısıdır.
= yanlış
> n² terimi bağıntıyı homojen olmayan yapar.

? klasik
r² − 5r + 6 = 0 karakteristik denklemini kullanarak aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 4 bağıntısını çözünüz.
= Kökler r = 2 ve r = 3. Genel çözüm aₙ = α·2ⁿ + β·3ⁿ. a₀ = α + β = 1, a₁ = 2α + 3β = 4. Çözüm: β = 2, α = −1. aₙ = 2·3ⁿ − 2ⁿ. Kontrol: a₂ = 18 − 4 = 14; bağıntıdan 5·4 − 6·1 = 14. Puanlama: kökler (3), genel çözüm (2), başlangıç koşullarıyla α, β (3), kontrol/sonuç (2).
> Farklı iki kök için çözüm her zaman α·r₁ⁿ + β·r₂ⁿ biçimindedir.

## orta

? coktan
aₙ = 4aₙ₋₁ − 4aₙ₋₂ bağıntısının genel çözümü nedir?
- α·2ⁿ + β·(−2)ⁿ
* (α + βn)·2ⁿ
- α·4ⁿ
- α·2ⁿ + β·4ⁿ
- α + βn
> Karakteristik denklem (r − 2)² = 0; çift kökte n ile çarpılmış terim eklenir.

? coktan
n uzunluğunda, ardışık iki 0 içermeyen bit dizilerinin sayısı aₙ için hangi bağıntı geçerlidir?
- aₙ = 2aₙ₋₁
* aₙ = aₙ₋₁ + aₙ₋₂
- aₙ = aₙ₋₁ + 1
- aₙ = 2aₙ₋₁ − aₙ₋₂
- aₙ = aₙ₋₁ · aₙ₋₂
> Dizi 1 ile bitiyorsa önü aₙ₋₁, 0 ile bitiyorsa sondan önceki 1 olmalı ve önü aₙ₋₂ dir.

? coktan
Önceki sorudaki diziler için a₁ = 2, a₂ = 3 ise a₅ kaçtır?
- 8
* 13
- 21
- 10
- 16
> a₃ = 5, a₄ = 8, a₅ = 13.

? coktan
T(n) = 2T(n/2) + n, T(1) = 1 (n ikinin kuvveti) bağıntısının çözümü nedir?
- n
* n log₂ n + n
- n²
- 2n
- log₂ n
> Açılım: her seviyede toplam n iş, log₂ n seviye, artı yapraklarda n.

? coktan
aₙ = 3aₙ₋₁ + 2 (a₀ = 0) bağıntısının çözümü nedir?
- 3ⁿ
* 3ⁿ − 1
- 2·3ⁿ
- 3ⁿ + 2n
- (3ⁿ − 1)/2
> Sabit özel çözüm p = −1; aₙ = α·3ⁿ − 1, a₀ = 0 ⇒ α = 1.

? dy
Hₙ = 2Hₙ₋₁ + 1, H₁ = 1 bağıntısının çözümü Hₙ = 2ⁿ − 1 dir.
= doğru
> H₁ = 1, H₂ = 3, H₃ = 7; tümevarımla doğrulanır.

? dy
Master teoremine göre T(n) = 4T(n/2) + n bağıntısının çözümü Θ(n log n) dir.
= yanlış
> n^(log₂ 4) = n² baskındır: Θ(n²).

? klasik
Bir merdiven 1 veya 2 basamak atlanarak çıkılmaktadır. n basamaklı merdivenin kaç farklı şekilde çıkılabileceğini (sₙ) veren yineleme bağıntısını kurunuz ve s₆ yı bulunuz.
= Son adım 1 basamaksa önceki n − 1 basamak sₙ₋₁ şekilde, 2 basamaksa n − 2 basamak sₙ₋₂ şekilde çıkılır: sₙ = sₙ₋₁ + sₙ₋₂. s₁ = 1, s₂ = 2. s₃ = 3, s₄ = 5, s₅ = 8, s₆ = 13. Puanlama: son adıma göre ayırma (4), doğru başlangıç değerleri (2), s₆ hesabı (4).
> Sonuç Fibonacci dizisidir: sₙ = Fₙ₊₁.

## zor

? coktan
aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 2, a₁ = 7 ise kapalı form nedir?
- 2ⁿ⁺¹
* 3·2ⁿ − (−1)ⁿ
- 2ⁿ + 5n
- 3·2ⁿ + (−1)ⁿ
- 7ⁿ
> Kökler 2 ve −1: α + β = 2, 2α − β = 7 ⇒ α = 3, β = −1.

? coktan
Düzlemde genel konumdaki (ikisi paralel değil, üçü aynı noktadan geçmeyen) n doğrunun düzlemi ayırdığı bölge sayısı Rₙ için bağıntı nedir?
- Rₙ = 2Rₙ₋₁
* Rₙ = Rₙ₋₁ + n
- Rₙ = Rₙ₋₁ + 2
- Rₙ = Rₙ₋₁ + n − 1
- Rₙ = n²
> n. doğru önceki n − 1 doğruyu keser ve n parçaya ayrılır; her parça bir bölgeyi ikiye böler. Rₙ = 1 + n(n+1)/2.

? coktan
T(n) = T(n − 1) + T(n − 2) + 1, T(0) = T(1) = 1 bağıntısında T(5) kaçtır?
- 8
* 15
- 13
- 9
- 21
> T(2) = 3, T(3) = 5, T(4) = 9, T(5) = 15 (naif Fibonacci çağrı sayısı).

? coktan
Karakteristik kökleri 1, 1, 2 olan üçüncü dereceden doğrusal homojen bir yinelemenin genel çözümü nedir?
- α + β·2ⁿ
* α + βn + γ·2ⁿ
- α + β + γ·2ⁿ
- (α + βn)·2ⁿ
- α·n² + β·2ⁿ
> Çift kök 1 için α + βn, tek kök 2 için γ·2ⁿ.

? coktan
aₙ = 2aₙ₋₁ + 2ⁿ (a₀ = 0) bağıntısının çözümü nedir?
- 2ⁿ
* n·2ⁿ
- (n + 1)·2ⁿ
- 4ⁿ
- n²·2ⁿ
> Özel çözüm karakteristik kökle çakıştığı için n·2ⁿ denenir; aₙ = n·2ⁿ başlangıç koşulunu da sağlar.

? dy
Her doğrusal homojen sabit katsayılı yineleme bağıntısının çözümü karakteristik kökler cinsinden yazılabilir.
= doğru
> Kökler (katlılıklarıyla birlikte) çözüm uzayının bir tabanını verir.

? dy
aₙ = aₙ₋₁ · aₙ₋₂ bağıntısı doğrusal bir yinelemedir.
= yanlış
> Önceki terimlerin çarpımı içerdiği için doğrusal değildir (logaritma alınarak doğrusala dönüştürülebilir).

? klasik
Kare biçiminde 2×n bir tahta 1×2 domino taşlarıyla kaç farklı şekilde döşenir? Yineleme bağıntısını gerekçesiyle kurunuz ve n = 6 için hesaplayınız.
= Tahtanın en sol sütunu ya dikey bir dominoyla kapanır (kalan 2×(n−1): dₙ₋₁ yol), ya da iki yatay dominoyla ilk iki sütun kapanır (kalan 2×(n−2): dₙ₋₂ yol). dₙ = dₙ₋₁ + dₙ₋₂, d₁ = 1, d₂ = 2. d₃ = 3, d₄ = 5, d₅ = 8, d₆ = 13. Puanlama: sol kenara göre durum ayırımı (4), bağıntı ve başlangıç değerleri (3), d₆ (3).
> Tek bir yatay domino konulursa altındaki hücre de yatay dominoyla kapanmak zorundadır; bu yüzden iki yatay birlikte düşünülür.
