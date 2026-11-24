# 8. Hafta: Matematiksel Tümevarım

## kolay

? coktan
Matematiksel tümevarımla bir P(n) önermesini tüm n ≥ 1 için ispatlarken hangi iki adım gereklidir?
- P(1) ve P(2) nin doğruluğu
* Taban durum P(1) ve her k ≥ 1 için P(k) → P(k + 1)
- P(n) nin birkaç örnek için doğruluğu
- P(n) → P(n − 1)
- Yalnızca P(k) → P(k + 1)
> Taban durum başlangıcı, tümevarım adımı zinciri sağlar.

? coktan
1 + 2 + … + n toplamının formülü nedir?
- n²
* n(n + 1)/2
- n(n − 1)/2
- 2ⁿ − 1
- (n + 1)²/2
> Gauss toplam formülü.

? coktan
Tümevarım adımında yapılan varsayıma (P(k) nin doğru olduğu) ne ad verilir?
- Taban durum
* Tümevarım hipotezi
- Karşıt ters
- Sonuç
- Çelişki
> P(k) varsayılır ve P(k + 1) türetilir.

? coktan
1 + 3 + 5 + … + (2n − 1) toplamı neye eşittir?
- 2n
- n(n + 1)
* n²
- 2ⁿ
- (2n − 1)²
> İlk n tek sayının toplamı n² dir.

? coktan
2⁰ + 2¹ + … + 2ⁿ toplamı neye eşittir?
- 2ⁿ
* 2ⁿ⁺¹ − 1
- 2ⁿ − 1
- n · 2ⁿ
- 2ⁿ⁺¹
> Geometrik seri: (2ⁿ⁺¹ − 1)/(2 − 1).

? dy
Taban durumu atlanan bir tümevarım "ispatı" geçersizdir.
= doğru
> Tümevarım adımı tek başına hiçbir şeyi kanıtlamaz; zincirin bir başlangıcı olmalıdır.

? dy
Güçlü tümevarımda P(k + 1) ispatlanırken yalnızca P(k) varsayılabilir.
= yanlış
> Güçlü tümevarımda P(1), P(2), …, P(k) nin hepsi varsayılabilir.

? klasik
1 + 2 + … + n = n(n + 1)/2 formülünü tümevarımla ispatlayınız.
= Taban: n = 1 için sol 1, sağ 1·2/2 = 1. Hipotez: 1 + … + k = k(k + 1)/2 olsun. Adım: 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2; bu P(k + 1) dir. Sonuç: formül tüm n ≥ 1 için doğrudur. Puanlama: taban (2), hipotez (2), cebirsel adım (5), sonuç (1).
> Adımda hipotezin açıkça kullanıldığı yer belirtilmelidir.

## orta

? coktan
2ⁿ > n² eşitsizliği hangi n değerinden itibaren tüm n için doğrudur?
- n ≥ 1
- n ≥ 3
* n ≥ 5
- n ≥ 2
- Hiçbir zaman
> n = 4 için 16 = 16 (eşit), n = 5 için 32 > 25; taban n = 5 alınır.

? coktan
1² + 2² + … + n² toplamının formülü nedir?
- n²(n + 1)/2
* n(n + 1)(2n + 1)/6
- (n(n + 1)/2)²
- n³/3
- n(n + 1)/2
> n = 2 için 5 = 2·3·5/6.

? coktan
n³ − n nin her n ≥ 1 için 6 ya bölündüğünün tümevarım adımında kullanılan ifade hangisidir?
* (k + 1)³ − (k + 1) = (k³ − k) + 3k(k + 1)
- (k + 1)³ − (k + 1) = k³ + 1
- (k + 1)³ = k³ + 3
- k³ − k = 6
- 3k(k + 1) tek tir
> k³ − k hipotez gereği 6 ya bölünür; 3k(k + 1) de 6 ya bölünür çünkü k(k + 1) çifttir.

? coktan
Aşağıdaki "ispat"taki hata nedir? "Tüm atlar aynı renktir. Taban: 1 at tek renktir. Adım: k + 1 atlık bir grupta ilk k at ve son k at aynı renktir; ortak atlar sayesinde hepsi aynı renktir."
- Taban durum yanlıştır
* k = 1 den 2 ye geçişte ilk 1 at ile son 1 atın ortak elemanı yoktur; adım k = 1 için geçersizdir
- Tümevarım hipotezi kullanılmamıştır
- Önerme doğrudur
- Güçlü tümevarım kullanılmalıydı
> Adımın tüm k ≥ taban için geçerli olması gerekir.

? coktan
Her n ≥ 1 için 3ⁿ − 1 sayısı hangi sayıya her zaman bölünür?
- 3
* 2
- 4
- 8
- 6
> 3ⁿ tek olduğundan 3ⁿ − 1 çifttir; tümevarımla: 3ᵏ⁺¹ − 1 = 3(3ᵏ − 1) + 2.

? dy
Güçlü tümevarım, sıradan (zayıf) tümevarımdan daha fazla önermeyi ispatlayabilir.
= yanlış
> İkisi mantıksal olarak denktir; güçlü tümevarım bazı ispatları kolaylaştırır.

? dy
Fibonacci sayıları (F₁ = F₂ = 1) için Fₙ < 2ⁿ eşitsizliği güçlü tümevarımla kolayca ispatlanır.
= doğru
> Fₖ₊₁ = Fₖ + Fₖ₋₁ < 2ᵏ + 2ᵏ⁻¹ < 2ᵏ⁺¹; iki önceki değer kullanıldığı için güçlü tümevarım gerekir.

? klasik
Her n ≥ 1 için 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 olduğunu tümevarımla ispatlayınız.
= Taban: n = 1: sol 1, sağ 2¹ − 1 = 1. Hipotez: 1 + 2 + … + 2ᵏ⁻¹ = 2ᵏ − 1. Adım: 1 + … + 2ᵏ⁻¹ + 2ᵏ = (2ᵏ − 1) + 2ᵏ = 2 · 2ᵏ − 1 = 2ᵏ⁺¹ − 1. Sonuç: tüm n ≥ 1 için doğru. Puanlama: taban (2), hipotez (2), adım (5), sonuç (1).
> Bu özdeşlik n bitlik bir sayının en büyük değerinin 2ⁿ − 1 olmasının nedenidir.

## zor

? coktan
Her n ≥ 12 tutarının yalnızca 4 ve 5 TL lik pullarla ödenebildiğinin güçlü tümevarım ispatında kaç taban durum gerekir?
- 1
- 2
* 4 (12, 13, 14, 15)
- 5
- 12
> Adım P(k − 3) ten P(k + 1) e 4 TL ekler; bu yüzden ardışık 4 taban durum gerekir.

? coktan
Tümevarımla n! > 2ⁿ eşitsizliği hangi taban değerinden itibaren ispatlanır?
- n = 1
- n = 2
- n = 3
* n = 4
- n = 5
> 3! = 6 < 8, 4! = 24 > 16. Adım: (k + 1)! = (k + 1)k! > 2 · 2ᵏ (k + 1 > 2 iken).

? coktan
Aritmetiğin temel teoremindeki "her n ≥ 2 asal sayıların çarpımı olarak yazılabilir" ifadesinin ispatında neden güçlü tümevarım kullanılır?
- Taban durum yoktur
* k + 1 asal değilse a · b olarak yazılır ve a, b < k + 1 için hipotez gerekir; bunlar k olmayabilir
- Zayıf tümevarım burada geçersizdir
- Asal sayılar sonsuzdur
- Fonksiyonlar bire birdir
> Hipotezin k den küçük tüm değerler için kullanılması gerekir.

? coktan
Aşağıdaki fonksiyon için f(n) nin kapalı formu nedir? f(1) = 1, f(n) = f(n − 1) + 2n − 1 (n ≥ 2)
- 2n − 1
* n²
- n(n + 1)/2
- 2ⁿ − 1
- n² − 1
> f(n) = 1 + 3 + … + (2n − 1) = n²; tümevarımla doğrulanır.

? coktan
Her n ≥ 1 için 7ⁿ − 2ⁿ hangi sayıya bölünür?
- 2
- 7
* 5
- 9
- 14
> 7ᵏ⁺¹ − 2ᵏ⁺¹ = 7(7ᵏ − 2ᵏ) + 5 · 2ᵏ; iki terim de 5 e bölünür. (Genel olarak a − b, aⁿ − bⁿ yi böler.)

? dy
İyi sıralama ilkesi (doğal sayıların her boş olmayan alt kümesinin en küçük elemanı vardır) tümevarım ilkesine denktir.
= doğru
> Biri diğerinden türetilebilir; bazı ispatlar en küçük karşı örnek varsayımıyla yapılır.

? dy
Tümevarım adımında P(k + 1) i ispatlarken P(k + 1) i varsayıp P(k) ye ulaşmak geçerli bir yöntemdir.
= yanlış
> Yön ters çevrilmiştir; P(k) varsayılıp P(k + 1) türetilmelidir.

? klasik
Her n ≥ 1 için 1³ + 2³ + … + n³ = (n(n + 1)/2)² olduğunu tümevarımla ispatlayınız.
= Taban: n = 1: 1 = (1·2/2)² = 1. Hipotez: Σ_{i=1}^{k} i³ = (k(k + 1)/2)². Adım: Σ_{i=1}^{k+1} i³ = k²(k + 1)²/4 + (k + 1)³ = (k + 1)²[k²/4 + (k + 1)] = (k + 1)²(k² + 4k + 4)/4 = (k + 1)²(k + 2)²/4 = ((k + 1)(k + 2)/2)². Puanlama: taban (2), hipotez (1), (k + 1)² ortak çarpanı (3), k² + 4k + 4 = (k + 2)² (3), sonuç (1).
> Sonuç, küplerin toplamının ilk n sayının toplamının karesine eşit olduğunu söyler.
