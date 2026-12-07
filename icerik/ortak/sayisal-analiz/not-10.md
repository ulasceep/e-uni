# İnterpolasyon II: Sonlu Farklar ve Spline

Geçen hafta herhangi bir aralıkla verilmiş noktalar için Lagrange ve Newton polinomlarını kurduk. Mühendislik tablolarının
çoğunda ise x değerleri **eşit aralıklıdır** (her 5 derecede bir, her 0,1 saniyede bir…). Bu durumda bölünmüş farklar,
bölme gerektirmeyen **sonlu farklara** dönüşür ve formüller sadeleşir. Haftanın ikinci yarısında yüksek dereceli tek bir
polinomun neden tehlikeli olabileceğini (**Runge olgusu**) görecek ve bunun pratik çözümü olan **parçalı polinomları
(spline)** inceleyeceğiz.

## 1. Sonlu farklar

Eşit aralıklı noktalar xᵢ = x₀ + ih ve fᵢ = f(xᵢ) olsun.

- **İleri fark**: Δfᵢ = fᵢ₊₁ − fᵢ; Δ²fᵢ = Δfᵢ₊₁ − Δfᵢ; Δᵏfᵢ = Δᵏ⁻¹fᵢ₊₁ − Δᵏ⁻¹fᵢ
- **Geri fark**: ∇fᵢ = fᵢ − fᵢ₋₁; ∇ᵏfᵢ = ∇ᵏ⁻¹fᵢ − ∇ᵏ⁻¹fᵢ₋₁
- **Merkezi fark**: δfᵢ = fᵢ₊₁/₂ − fᵢ₋₁/₂

Bölünmüş farklarla ilişki: **f[x₀, …, xₖ] = Δᵏf₀/(k!·hᵏ)**.

### Fark tablosu

e^x değerleri 4 ondalıkla x = 1,0; 1,1; …; 1,4 için:

| x | f | Δf | Δ²f | Δ³f | Δ⁴f |
|---|---|---|---|---|---|
| 1,0 | 2,7183 | 0,2859 | 0,0300 | 0,0033 | 0,0001 |
| 1,1 | 3,0042 | 0,3159 | 0,0333 | 0,0034 | |
| 1,2 | 3,3201 | 0,3492 | 0,0367 | | |
| 1,3 | 3,6693 | 0,3859 | | | |
| 1,4 | 4,0552 | | | | |

İleri farklar tablonun **üst köşegeninde** (her sütunun ilk elemanı), geri farklar **alt köşegeninde** (her sütunun son
elemanı) okunur.

**Farkların davranışı**: n. dereceden polinomun n. farkları sabit, (n + 1). farkları sıfırdır. Örneğin f = x² + 1 için
x = 0…4: f = 1, 2, 5, 10, 17; Δ = 1, 3, 5, 7; Δ² = 2, 2, 2; Δ³ = 0. Gerçek verilerde yüksek mertebe farklar yuvarlama
nedeniyle tam sıfır olmaz; e^x tablosunda Δ⁴f = 0,0001 yalnızca son basamaktaki yuvarlamadır. Farklar küçülmek yerine
büyüyüp işaret değiştirmeye başlarsa veride hata ya da gürültü vardır.

## 2. Newton ileri fark interpolasyon formülü

x = x₀ + sh (s = (x − x₀)/h, genellikle 0 < s < 1) dönüşümüyle:

**f(x) ≈ f₀ + sΔf₀ + [s(s − 1)/2!]Δ²f₀ + [s(s − 1)(s − 2)/3!]Δ³f₀ + …**

Tablonun **başına yakın** noktalarda kullanılır.

**Örnek.** e^1,05: s = (1,05 − 1,0)/0,1 = 0,5.

- f₀ = 2,7183
- sΔf₀ = 0,5·0,2859 = 0,14295 → 2,86125
- s(s − 1)/2·Δ²f₀ = 0,5·(−0,5)/2·0,0300 = −0,00375 → 2,85750
- s(s − 1)(s − 2)/6·Δ³f₀ = 0,5·(−0,5)·(−1,5)/6·0,0033 = 0,000206 → 2,857706
- 4. terim: −0,0000039 → 2,857702

Gerçek değer e^1,05 = 2,857651; fark 5×10⁻⁵ olup tablo değerlerindeki 4 ondalık yuvarlamayla uyumludur (daha fazla terim
eklemek sonucu iyileştirmez, çünkü veri zaten bu kadar doğrudur).

## 3. Newton geri fark interpolasyon formülü

Tablonun **sonuna yakın** noktalar için xₙ'den geriye doğru çalışılır, s = (x − xₙ)/h (genellikle −1 < s < 0):

**f(x) ≈ fₙ + s∇fₙ + [s(s + 1)/2!]∇²fₙ + [s(s + 1)(s + 2)/3!]∇³fₙ + …**

**Örnek.** e^1,35: s = (1,35 − 1,4)/0,1 = −0,5. Geri farklar (alt köşegen): ∇f = 0,3859; ∇² = 0,0367; ∇³ = 0,0034; ∇⁴ = 0,0001.

- 4,0552 + (−0,5)(0,3859) = 3,86225
- + (−0,5)(0,5)/2·0,0367 = −0,0045875 → 3,8576625
- + (−0,5)(0,5)(1,5)/6·0,0034 = −0,0002125 → 3,85745
- + 4. terim ≈ −0,000004 → 3,857446

Gerçek değer 3,857426. İleri formül tablonun sonunda kullanılsaydı yüksek mertebe farklar yetersiz kalırdı; geri formül
x'e en yakın düğümleri kullanır.

## 4. Merkezi farklar: Stirling formülü

Tahmin noktası tablonun ortasındaysa, x₀'ı x'e en yakın düğüm seçip her iki yandaki farkların ortalamasını kullanmak
daha dengelidir. **Stirling formülü** (s = (x − x₀)/h, −0,5 < s < 0,5):

**f(x) ≈ f₀ + s·(Δf₀ + Δf₋₁)/2 + (s²/2!)·Δ²f₋₁ + [s(s² − 1)/3!]·(Δ³f₋₁ + Δ³f₋₂)/2 + …**

**Örnek.** e^1,22, x₀ = 1,2, s = 0,2:

- Ortalama birinci fark: (0,3492 + 0,3159)/2 = 0,33255 → 3,3201 + 0,2·0,33255 = 3,38661
- Δ²f₋₁ = f(1,3) − 2f(1,2) + f(1,1) = 0,0333 → + 0,02·0,0333 = 0,000666 → 3,387276
- Ortalama üçüncü fark (0,0034 + 0,0033)/2 = 0,00335; katsayı 0,2·(0,04 − 1)/6 = −0,032 → −0,000107 → 3,387169

Gerçek değer 3,387188. Merkezi formülde katsayılar küçük kaldığı için terimler hızla küçülür.

## 5. Kesme hatası ve fark tablosunda hata yayılımı

Newton ileri formülünü n. fark terimiyle kestiğimizde hata (9. haftadaki hata formülünün s cinsinden yazılışı):

**Rₙ = [s(s − 1)…(s − n)/(n + 1)!]·hⁿ⁺¹·f⁽ⁿ⁺¹⁾(ξ)**

e^1,05 için ikinci derecede kesersek: s(s − 1)(s − 2)/6 = 0,0625; h³ = 0,001; f‴ = e^ξ, ξ ∈ [1,0; 1,2]. Hata
0,0625·0,001·e^ξ, yani yaklaşık 0,00017 ile 0,00021 arasındadır. Gerçekten ikinci derece tahmin 2,85750 ile gerçek
değer 2,857651 arasındaki fark 0,00015 civarındadır (aradaki küçük sapma tablodaki 4 ondalık yuvarlamadan gelir).

### Tek bir hatalı değer nasıl yayılır?

Bir fᵢ değerinde ε kadar hata varsa, k. fark sütununda bu hata binom katsayılarıyla ve işaret değiştirerek dağılır:

| Sütun | Hatanın görüntüsü |
|---|---|
| Δ | ε, −ε |
| Δ² | ε, −2ε, ε |
| Δ³ | ε, −3ε, 3ε, −ε |

**Örnek.** x² + 1'in x = 0…4 değerleri 1, 2, 5, 10, 17 olmalıyken 10 yerine 11 yazılmış olsun:

- Δ: 1, 3, 6, 6
- Δ²: 2, 3, 0 (sabit 2 olmalıydı; sapmalar 0, +1, −2)
- Δ³: 1, −3 (sıfır olmalıydı)

Δ³ sütunundaki 1, −3 deseni ε = 1 ile (1, −3, 3, −1) dizisinin ilk iki terimidir ve hatanın x = 3 değerinde olduğunu
gösterir. Bu yöntem el ile hazırlanmış tablolarda yazım hatası bulmak için klasik bir araçtır.

### Hangi formül nerede?

| Tahmin noktası | Önerilen formül |
|---|---|
| Tablonun başı | Newton ileri fark |
| Tablonun sonu | Newton geri fark |
| Tablonun ortası | Merkezi fark formülleri (Stirling, Bessel) ya da x'e yakın düğümlerle ileri fark |

## 6. Runge olgusu: yüksek derece her zaman iyi değildir

Daha çok nokta, daha yüksek dereceli polinom ve daha iyi sonuç vermeli gibi görünür. Ancak bu **eşit aralıklı** düğümlerde
genellikle doğru değildir. Klasik örnek **Runge fonksiyonu**:

f(x) = 1/(1 + 25x²), −1 ≤ x ≤ 1

Eşit aralıklı düğümlerle interpolasyonun en büyük hatası:

| Derece n | Düğüm sayısı | En büyük hata |
|---|---|---|
| 5 | 6 | 0,433 |
| 10 | 11 | 1,916 |

n = 10 için x = 0,9'da polinom 1,579 verirken gerçek değer 0,047'dir. Polinom aralığın uçlarına yakın şiddetle salınır ve
derece arttıkça salınım **büyür**. Nedeni, hata formülündeki Π(x − xᵢ) çarpımının eşit aralıklı düğümlerde uçlara yakın
çok büyümesi ve f'nin yüksek türevlerinin hızla artmasıdır.

Çözümler:

1. **Chebyshev düğümleri**: Düğümleri uçlarda sıklaştırmak (xₖ = cos((2k + 1)π/(2n + 2))). n = 10 için en büyük hata
   0,109'a iner. Ancak tablo verisinde düğümleri seçme şansımız genellikle yoktur.
2. **Parçalı (spline) interpolasyon**: Her alt aralıkta düşük dereceli polinom kullanmak. Pratikte en çok kullanılan
   çözüm budur.

## 7. Spline interpolasyon

Spline, veri noktaları arasındaki her alt aralıkta ayrı bir düşük dereceli polinom kullanır ve bu parçaları düğümlerde
belirli düzgünlük koşullarıyla birleştirir. Adını, teknik çizimde noktalardan geçirilen esnek çubuktan alır.

### Doğrusal spline

Ardışık noktalar düz çizgilerle birleştirilir:

S(x) = fᵢ + [(fᵢ₊₁ − fᵢ)/(xᵢ₊₁ − xᵢ)](x − xᵢ), xᵢ ≤ x ≤ xᵢ₊₁

Basit ve kararlıdır, ancak düğümlerde **eğim süreksizdir** (köşeli). Örnek: (3; 2,5), (4,5; 1), (7; 2,5), (9; 0,5)
verisinde x = 5: 1 + (2,5 − 1)/2,5·0,5 = **1,3**.

### Karesel spline

Her aralıkta ikinci derece polinom; düğümlerde birinci türev de süreklidir. n aralık için 3n bilinmeyen vardır: 2n
koşul (her parça iki uç noktasından geçer), n − 1 koşul (iç düğümlerde türev sürekliliği) ve bir ek koşul (genellikle ilk
parçanın ikinci türevinin sıfır olması, yani ilk parçanın doğru olması) gerekir. Ek koşulun keyfi olması bir sakıncadır.

### Kübik spline

Her aralıkta üçüncü derece polinom; düğümlerde **fonksiyon, birinci ve ikinci türev süreklidir**. Göz için tamamen
düzgün bir eğri verir ve pratikte en çok kullanılan spline'dır.

n aralık için 4n bilinmeyen vardır. Koşullar: 2n (noktalardan geçme) + (n − 1) (birinci türev sürekliliği) + (n − 1)
(ikinci türev sürekliliği) = 4n − 2. Eksik iki koşul **uç koşullarıdır**:

- **Doğal (natural) spline**: uçlarda ikinci türev sıfır: S″(x₀) = S″(xₙ) = 0.
- **Sıkıştırılmış (clamped) spline**: uçlarda birinci türevler belirtilir.
- **Not-a-knot**: ilk iki ve son iki parçanın aynı kübik olması.

### Doğal kübik spline denklemleri

Bilinmeyen olarak düğümlerdeki ikinci türevler Mᵢ = S″(xᵢ) seçilirse, hᵢ = xᵢ₊₁ − xᵢ ile her iç düğüm için:

**hᵢ₋₁Mᵢ₋₁ + 2(hᵢ₋₁ + hᵢ)Mᵢ + hᵢMᵢ₊₁ = 6·(f[xᵢ, xᵢ₊₁] − f[xᵢ₋₁, xᵢ])**

Doğal spline'da M₀ = Mₙ = 0. Bu, **üç köşegenli** bir sistemdir ve Thomas algoritmasıyla (7. hafta) çok hızlı çözülür.
Mᵢ'ler bulunduktan sonra [xᵢ, xᵢ₊₁] aralığında:

**S(x) = Mᵢ(xᵢ₊₁ − x)³/(6hᵢ) + Mᵢ₊₁(x − xᵢ)³/(6hᵢ) + (fᵢ/hᵢ − Mᵢhᵢ/6)(xᵢ₊₁ − x) + (fᵢ₊₁/hᵢ − Mᵢ₊₁hᵢ/6)(x − xᵢ)**

### Çözümlü örnek

Veri: (0, 1), (1, 2), (2, 0), (3, 1); h = 1, doğal spline (M₀ = M₃ = 0).

İç düğüm denklemleri:

- i = 1: 1·M₀ + 4M₁ + 1·M₂ = 6[(0 − 2) − (2 − 1)] = 6(−3) = −18 ⇒ 4M₁ + M₂ = −18
- i = 2: M₁ + 4M₂ + M₃ = 6[(1 − 0) − (0 − 2)] = 6(3) = 18 ⇒ M₁ + 4M₂ = 18

Çözüm: M₁ = **−6**, M₂ = **6**.

x = 0,5 (birinci aralık, M₀ = 0, M₁ = −6):

S(0,5) = 0 + (−6)(0,5)³/6 + (1 − 0)(0,5) + (2 − (−6)/6)(0,5) = −0,125 + 0,5 + 1,5 = **1,875**

Aynı yolla S(1,5) = **1,0**, S(2,5) = **0,125** bulunur. Eğri düğümlerde birinci ve ikinci türevleriyle sürekli biçimde
birleşir.

### İkinci örnek: üç nokta, tek iç düğüm

Veri (0, 0), (1, 1), (2, 0); h = 1. Tek bilinmeyen M₁:

4M₁ = 6[(0 − 1) − (1 − 0)] = −12 ⇒ M₁ = −3

Birinci aralıkta S(x) = −3x³/6 + (0 − 0)(1 − x) + (1 + 3/6)x = −0,5x³ + 1,5x. Buradan:

- S(0,5) = −0,0625 + 0,75 = **0,6875**; simetri nedeniyle S(1,5) = 0,6875
- S′(0) = 1,5; S′(1) = −1,5 + 1,5 = 0 (tepe noktası)
- S″(x) = −3x, yani S″(0) = 0 (doğal koşul), S″(1) = −3

### Sıkıştırılmış (clamped) spline

Uçlardaki eğimler f′(x₀) ve f′(xₙ) biliniyorsa ilk ve son denklem şöyle değişir:

- 2h₀M₀ + h₀M₁ = 6(f[x₀, x₁] − f′(x₀))
- hₙ₋₁Mₙ₋₁ + 2hₙ₋₁Mₙ = 6(f′(xₙ) − f[xₙ₋₁, xₙ])

Aynı üç nokta için f′(0) = 1, f′(2) = −1 verilirse:

- 2M₀ + M₁ = 6(1 − 1) = 0
- M₀ + 4M₁ + M₂ = −12
- M₁ + 2M₂ = 6(−1 − (−1)) = 0

Çözüm M₀ = 2, M₁ = −4, M₂ = 2 ve S(0,5) = **0,625**. Uç eğimleri doğru biliniyorsa sıkıştırılmış spline genellikle
doğal spline'dan daha doğrudur; doğal koşul, gerçek fonksiyonun uçlarda eğriliği sıfır değilse uçlara yakın hata
yaratır.

### Algoritma

1. hᵢ = xᵢ₊₁ − xᵢ ve birinci bölünmüş farkları hesapla.
2. İç düğümler için üç köşegenli sistemi kur (doğal: M₀ = Mₙ = 0).
3. Sistemi Thomas algoritmasıyla çöz.
4. İstenen x'in hangi aralıkta olduğunu bul ve S(x) formülünü uygula.

Kitaplarda sık kullanılan (3; 2,5), (4,5; 1), (7; 2,5), (9; 0,5) verisi için doğal kübik spline x = 5'te yaklaşık
**1,1029** verir; doğrusal spline ise 1,3 vermişti.

### Spline'ın avantajları

- Her parça düşük dereceli olduğundan Runge tipi salınım olmaz.
- Bir veri noktasının değişmesi eğriyi yalnızca yakın çevresinde (yaklaşık olarak) etkiler.
- Sistem üç köşegenli olduğundan maliyet n ile doğrusal büyür.
- Kübik spline, noktalardan geçen ve ∫(S″)²dx "bükülme enerjisini" en küçük yapan eğridir; esnek çubuk benzetmesinin
  matematiksel karşılığıdır.

## Özet

- Eşit aralıkta sonlu farklar: Δfᵢ = fᵢ₊₁ − fᵢ, ∇fᵢ = fᵢ − fᵢ₋₁; f[x₀, …, xₖ] = Δᵏf₀/(k!hᵏ).
- **Newton ileri**: f ≈ f₀ + sΔf₀ + s(s − 1)/2!·Δ²f₀ + …, s = (x − x₀)/h; tablo başında.
- **Newton geri**: f ≈ fₙ + s∇fₙ + s(s + 1)/2!·∇²fₙ + …, s = (x − xₙ)/h; tablo sonunda.
- Polinom verisinde n. farklar sabittir; düzensiz farklar veri hatasına işaret eder.
- **Runge olgusu**: eşit aralıklı düğümlerde yüksek dereceli interpolasyon uçlarda salınır; çözüm Chebyshev düğümleri ya da spline.
- **Kübik spline**: her aralıkta kübik; f, f′, f″ sürekli; doğal uç koşulu M₀ = Mₙ = 0; Mᵢ'ler üç köşegenli sistemden.

## Sınavda nasıl çıkar?

- İleri/geri fark tablosu kurma ve Newton ileri ya da geri formülüyle tahmin.
- Fark tablosundan verinin polinom derecesini ya da hatalı bir değeri bulma.
- Doğal kübik spline için Mᵢ denklemlerini kurup çözme ve bir noktada değer hesaplama.
- Runge olgusu ve spline'ın üstünlüğü üzerine kavram soruları.
