# 10. Hafta: İnterpolasyon II: Sonlu Farklar ve Spline

## kolay

? coktan
Eşit aralıklı bir tabloda ileri fark operatörü Δfᵢ nasıl tanımlanır?
- fᵢ − fᵢ₋₁
* fᵢ₊₁ − fᵢ
- fᵢ₊₁ − fᵢ₋₁
- (fᵢ₊₁ − fᵢ)/h
- fᵢ₊₁/₂ − fᵢ₋₁/₂
> İleri fark bir sonraki değerden şimdiki değerin çıkarılmasıdır; fᵢ − fᵢ₋₁ geri farktır, son seçenek merkezi farktır.

? coktan
f değerleri x = 0, 1, 2, 3, 4 için 1, 2, 5, 10, 17 olarak verilmiştir. İkinci ileri farklar (Δ²f) hangi değerde sabittir?
- 1
* 2
- 3
- 4
- 0
> Δf = 1, 3, 5, 7 ve Δ²f = 2, 2, 2. Veri x² + 1 polinomundan geldiği için ikinci farklar sabittir.

? coktan
Newton ileri fark formülünde kullanılan s değişkeni nasıl tanımlanır? (x₀ tablonun ilk noktası, h adım)
- s = x − x₀
- s = (x − xₙ)/h
* s = (x − x₀)/h
- s = h/(x − x₀)
- s = (x + x₀)/h
> s, x'in x₀'dan kaç adım uzakta olduğunu gösterir; (x − xₙ)/h geri fark formülünde kullanılır.

? coktan
Kübik spline'da iç düğümlerde aşağıdakilerden hangileri süreklidir?
- Yalnızca fonksiyon değeri
- Fonksiyon ve birinci türev
* Fonksiyon, birinci türev ve ikinci türev
- Fonksiyon, birinci, ikinci ve üçüncü türev
- Yalnızca ikinci türev
> Kübik spline f, f′ ve f″ sürekliliğini sağlar; üçüncü türev de sürekli olsaydı tüm parçalar aynı kübik olurdu.

? coktan
Doğal (natural) kübik spline'ın uç koşulu aşağıdakilerden hangisidir?
- Uçlarda birinci türev sıfırdır
* Uçlarda ikinci türev sıfırdır
- Uçlarda fonksiyon değeri sıfırdır
- Uçlarda üçüncü türev sıfırdır
- İlk ve son parça aynı kübiktir
> Doğal spline'da S″(x₀) = S″(xₙ) = 0 alınır; son seçenek not-a-knot koşuludur.

? dy
Üçüncü dereceden bir polinomun eşit aralıklı değer tablosunda dördüncü farklar (yuvarlama hatası yoksa) sıfırdır.
= doğru
> n. dereceden polinomun n. farkları sabit, (n + 1). farkları sıfırdır.

? dy
Doğrusal spline, veri noktalarında birinci türevi sürekli olan bir eğri verir.
= yanlış
> Doğrusal spline'da her aralığın eğimi farklıdır; düğümlerde köşe oluşur, birinci türev süreksizdir.

? klasik
f(x) = x³ için x = 0, 1, 2, 3, 4 değerlerini kullanarak ileri fark tablosunu (Δ, Δ², Δ³, Δ⁴) kurunuz ve sonucu yorumlayınız.
= f = 0, 1, 8, 27, 64. Δ: 1, 7, 19, 37. Δ²: 6, 12, 18. Δ³: 6, 6. Δ⁴: 0.
= Üçüncü farklar sabit (6 = 3!·1·h³, h = 1), dördüncü fark sıfırdır; veri üçüncü dereceden bir polinomdur. Puanlama: tablo 4, yorum 1.
> n. dereceden axⁿ polinomu için Δⁿf = n!·a·hⁿ sabittir.

? klasik
e^x değerleri 4 ondalıkla f(1,0) = 2,7183; f(1,1) = 3,0042; f(1,2) = 3,3201 olarak verilmiştir. Δf₀, Δf₁ ve Δ²f₀ değerlerini bulunuz. Δ²f₀/h² oranı hangi büyüklüğe yaklaşır?
= Δf₀ = 3,0042 − 2,7183 = 0,2859; Δf₁ = 3,3201 − 3,0042 = 0,3159; Δ²f₀ = 0,3159 − 0,2859 = 0,0300.
= Δ²f₀/h² = 0,0300/0,01 = 3,00 olup ikinci türeve (orta noktada e^1,1 = 3,0042) yaklaşır. Puanlama: farklar 3, yorum 2.
> İkinci fark bölü h², ikinci türevin sonlu fark yaklaşımıdır (12. haftada ayrıntılı işlenecek).

? klasik
(3; 2,5), (4,5; 1), (7; 2,5), (9; 0,5) verisi için doğrusal spline ile x = 5 ve x = 8'deki değerleri bulunuz.
= x = 5, [4,5; 7] aralığında: 1 + (2,5 − 1)/(7 − 4,5)·(5 − 4,5) = 1 + 0,6·0,5 = **1,3**.
= x = 8, [7; 9] aralığında: 2,5 + (0,5 − 2,5)/2·(8 − 7) = 2,5 − 1 = **1,5**. Puanlama: aralık seçimi 1, her değer 2.
> Doğrusal spline'da her aralık yalnızca kendi iki uç noktasıyla hesaplanır.

? klasik
√x değerleri 4 ondalıkla x = 1, 2, 3, 4, 5 için 1; 1,4142; 1,7321; 2,0000; 2,2361 olarak verilmiştir. Son nokta (x = 5) için geri farkları ∇f, ∇²f, ∇³f ve ∇⁴f bulunuz.
= Birinci farklar: 0,4142; 0,3179; 0,2679; 0,2361. İkinci: −0,0963; −0,0500; −0,0318. Üçüncü: 0,0463; 0,0182. Dördüncü: −0,0281.
= Geri farklar her sütunun son elemanıdır: ∇f₅ = 0,2361; ∇²f₅ = −0,0318; ∇³f₅ = 0,0182; ∇⁴f₅ = −0,0281. Puanlama: tablo 3, doğru köşegen 2.
> Geri farklar fark tablosunun alt köşegeninden okunur.

? klasik
4 veri noktasından geçen kübik spline için kaç bilinmeyen vardır? Bu bilinmeyenleri belirleyen koşulları sayıları ile birlikte listeleyiniz.
= 4 nokta ⇒ 3 aralık; her aralıkta 4 katsayı ⇒ 12 bilinmeyen.
= Koşullar: noktalardan geçme 2·3 = 6; iç düğümlerde (2 adet) birinci türev sürekliliği 2, ikinci türev sürekliliği 2; toplam 10. Eksik 2 koşul uç koşullarıdır (doğal spline'da iki uçta S″ = 0). Puanlama: bilinmeyen sayısı 2, koşul dökümü 3.
> n aralık için 4n bilinmeyen, 4n − 2 düzgünlük ve geçiş koşulu vardır; kalan iki koşul uç koşullarıdır.

? klasik
f(x) = x² + 1 tablosu x = 0, 1, 2, 3, 4 için 1, 2, 5, 10, 17 değerlerini içerir. Newton ileri fark formülüyle f(2,5)'i x₀ = 0'dan başlayarak hesaplayınız ve sonucun neden tam olduğunu açıklayınız.
= h = 1, s = 2,5; Δf₀ = 1, Δ²f₀ = 2, Δ³f₀ = 0.
= f ≈ 1 + 2,5·1 + (2,5·1,5/2)·2 = 1 + 2,5 + 3,75 = **7,25**. Gerçek değer 2,5² + 1 = 7,25. Veri ikinci dereceden polinom olduğu için üçüncü ve sonraki farklar sıfırdır, formül tamdır. Puanlama: hesap 3, açıklama 2.
> Formül x₀'dan uzak bir noktada kullanılmış olsa da polinom verisinde kesme hatası yoktur.

? klasik
Runge olgusunu kısaca açıklayınız. f(x) = 1/(1 + 25x²) fonksiyonu için eşit aralıklı düğümlerle derece 5'ten 10'a çıkıldığında en büyük interpolasyon hatası nasıl değişir?
= Runge olgusu: eşit aralıklı düğümlerde yüksek dereceli interpolasyon polinomunun aralığın uçlarına yakın şiddetli salınım yapması ve derece arttıkça hatanın büyümesidir.
= [−1, 1] aralığında en büyük hata n = 5 için yaklaşık 0,43, n = 10 için yaklaşık 1,92'dir; yani hata artar. Çözüm: Chebyshev düğümleri ya da parçalı (spline) interpolasyon. Puanlama: tanım 2, sayısal karşılaştırma 2, çözüm 1.
> Daha fazla eşit aralıklı nokta her zaman daha iyi yaklaşım demek değildir.

## orta

? coktan
e^x tablosu (h = 0,1): f(1,0) = 2,7183; Δf₀ = 0,2859. Newton ileri formülünün yalnızca ilk iki terimiyle (doğrusal) e^1,05 tahmini 4 ondalığa yuvarlanmış olarak kaçtır?
- 2,8575
* 2,8613
- 2,8577
- 3,0042
- 2,7469
> s = 0,5: 2,7183 + 0,5·0,2859 = 2,86125 ≈ 2,8613. 2,8575 üç terimli (karesel) sonuçtur.

? coktan
Eşit aralıklı tabloda h = 0,1 ve Δ²f₀ = 0,0300 ise ikinci bölünmüş fark f[x₀, x₁, x₂] kaçtır?
- 0,15
- 3,0
* 1,5
- 0,015
- 0,3
> f[x₀, x₁, x₂] = Δ²f₀/(2!·h²) = 0,03/(2·0,01) = 1,5. 3,0 seçeneği 2! bölmesi unutulduğunda elde edilir.

? coktan
f(x) = x³ tablosu x = 0, 1, 2, 3, 4 ile verilmiştir (f = 0, 1, 8, 27, 64). Newton ileri fark formülü ile x₀ = 0'dan f(1,5) kaç bulunur?
- 3,0
- 3,5
* 3,375
- 4,5
- 2,25
> Δf₀ = 1, Δ²f₀ = 6, Δ³f₀ = 6, s = 1,5: 0 + 1,5 + 1,5·0,5/2·6 + 1,5·0,5·(−0,5)/6·6 = 1,5 + 2,25 − 0,375 = 3,375 = 1,5³.

? coktan
(0, 0), (1, 1), (2, 0) noktalarından geçen doğal kübik spline'da M₁ = S″(1) kaçtır?
- −6
* −3
- −12
- 3
- −1,5
> h = 1: 4M₁ = 6[(0 − 1) − (1 − 0)] = −12 ⇒ M₁ = −3. −12 sağ tarafın kendisidir, −6 ise 2 ile bölme hatasıdır.

? coktan
Eşit aralıklı düğümlerle Runge fonksiyonu 1/(1 + 25x²) interpole edilirken polinom derecesi artırıldığında aşağıdakilerden hangisi gözlenir?
- Hata her yerde düzgün biçimde azalır
* Aralığın uçlarına yakın salınımlar büyür ve en büyük hata artar
- Hata yalnızca x = 0 civarında büyür
- Polinom f'ye düzgün yakınsar ama yavaşça
- Polinom derecesi düğüm sayısından bağımsızdır
> n = 5'te en büyük hata ≈ 0,43 iken n = 10'da ≈ 1,92'dir; salınım uçlarda yoğunlaşır.

? dy
Doğal kübik spline'da iç düğümlerdeki ikinci türevler için kurulan denklem sistemi üç köşegenlidir.
= doğru
> Her denklem yalnızca Mᵢ₋₁, Mᵢ ve Mᵢ₊₁ içerir; sistem Thomas algoritmasıyla çözülür.

? dy
Newton geri fark formülünde tablonun son noktasından önceki bir x için s = (x − xₙ)/h pozitif bir sayıdır.
= yanlış
> x < xₙ olduğundan s negatiftir (genellikle −1 < s < 0).

? klasik
e^x tablosu (4 ondalık): x = 1,0; 1,1; 1,2; 1,3; 1,4 için 2,7183; 3,0042; 3,3201; 3,6693; 4,0552. Newton geri fark formülüyle e^1,35'i dört fark terimini kullanarak hesaplayınız (sonucu 4 ondalığa yuvarlayınız).
= Geri farklar: ∇f = 0,3859; ∇² = 0,0367; ∇³ = 0,0034; ∇⁴ = 0,0001; s = (1,35 − 1,4)/0,1 = −0,5.
= 4,0552 − 0,19295 = 3,86225; + (−0,5)(0,5)/2·0,0367 = −0,0045875 → 3,8576625; + (−0,5)(0,5)(1,5)/6·0,0034 = −0,0002125 → 3,85745; + 4. terim ≈ −0,000004 → 3,857446 ≈ **3,8574** (gerçek 3,857426). Puanlama: farklar 1, s 1, terimler 3.
> Tablo sonuna yakın tahminde geri formül, x'e en yakın düğümleri kullandığı için tercih edilir.

? klasik
sin x değerleri (4 ondalık) 30°, 35°, 40°, 45° için 0,5000; 0,5736; 0,6428; 0,7071'dir. Newton ileri fark formülüyle sin 32°'yi hesaplayınız (sonucu 4 ondalığa yuvarlayınız).
= Δ: 0,0736; 0,0692; 0,0643. Δ²: −0,0044; −0,0049. Δ³: −0,0005. h = 5°, s = 2/5 = 0,4.
= 0,5 + 0,4·0,0736 = 0,52944; + 0,4·(−0,6)/2·(−0,0044) = +0,000528 → 0,529968; + 0,4·(−0,6)(−1,6)/6·(−0,0005) = −0,000032 → 0,529936 ≈ **0,5299** (gerçek 0,529919). Puanlama: tablo 2, hesap 3.
> s hesabında açılar derece cinsinden aynı birimde kalmalıdır.

? klasik
(1, 2), (2, 3), (3, 5) noktaları için doğal kübik spline kurunuz: M₁'i bulunuz ve S(1,5) ile S(2,5) değerlerini hesaplayınız.
= h = 1; f[x₀, x₁] = 1, f[x₁, x₂] = 2. 4M₁ = 6(2 − 1) = 6 ⇒ M₁ = 1,5; M₀ = M₂ = 0.
= [1, 2]: S(1,5) = 1,5·(0,5)³/6 + 2·0,5 + (3 − 1,5/6)·0,5 = 0,03125 + 1 + 1,375 = **2,40625**.
= [2, 3]: S(2,5) = 1,5·(0,5)³/6 + (3 − 0,25)·0,5 + 5·0,5 = 0,03125 + 1,375 + 2,5 = **3,90625**. Puanlama: M₁ 2, her değer 1,5.
> Spline formülü S(x) = Mᵢ(xᵢ₊₁ − x)³/(6h) + Mᵢ₊₁(x − xᵢ)³/(6h) + (fᵢ/h − Mᵢh/6)(xᵢ₊₁ − x) + (fᵢ₊₁/h − Mᵢ₊₁h/6)(x − xᵢ).

? klasik
x² + 1'in x = 0…4 değerleri bir tabloda 1, 2, 5, 11, 17 olarak yazılmıştır. Fark tablosu yardımıyla hatalı değeri bulup düzeltiniz.
= Δ: 1, 3, 6, 6. Δ²: 2, 3, 0. Δ³: 1, −3.
= İkinci dereceden veri için Δ³ sıfır olmalıydı. Tek bir ε hatası Δ³ sütununda ε, −3ε, 3ε, −ε desenini oluşturur; 1, −3 ⇒ ε = 1 ve hata dördüncü değerdedir (x = 3). Doğru değer 11 − 1 = **10**. Puanlama: tablo 2, desen yorumu 2, düzeltme 1.
> Hata, yüksek mertebe farklarda binom katsayılarıyla büyüyerek görünür.

? klasik
(0, 0), (1, 1), (2, 8), (3, 27) noktaları (x³ verisi) için doğal kübik spline ile S(1,5)'i hesaplayınız ve gerçek değerle karşılaştırınız.
= Birinci bölünmüş farklar: 1, 7, 19. Denklemler: 4M₁ + M₂ = 6(7 − 1) = 36; M₁ + 4M₂ = 6(19 − 7) = 72 ⇒ M₁ = 4,8; M₂ = 16,8.
= [1, 2]: S(1,5) = 4,8·0,125/6 + 16,8·0,125/6 + (1 − 0,8)·0,5 + (8 − 2,8)·0,5 = 0,1 + 0,35 + 0,1 + 2,6 = **3,15**. Gerçek 1,5³ = 3,375.
= Fark, doğal uç koşulunun (S″(0) = 0, S″(3) = 0) gerçek f″(3) = 18 ile uyuşmamasından kaynaklanır. Puanlama: sistem 2, çözüm 1, değer 1, yorum 1.
> Doğal spline kübik veriyi bile tam vermez; uç türevleri bilinseydi sıkıştırılmış spline tam sonuç verirdi.

? klasik
(0, 1), (1, 2), (2, 0) verisi için karesel spline kurulacaktır. Ek koşul olarak ilk parçanın doğrusal olduğu (a₁ = 0) kabul edilsin. S(1,5) değerini bulunuz.
= İlk parça: S₁(x) = 1 + x (iki noktadan geçen doğru); S₁′(1) = 1.
= İkinci parça: S₂(x) = 2 + 1·(x − 1) + a₂(x − 1)². x = 2'de 2 + 1 + a₂ = 0 ⇒ a₂ = −3.
= S(1,5) = 2 + 0,5 − 3·0,25 = **1,75**. Puanlama: ilk parça 1, süreklilik 2, değer 2.
> Karesel spline'da iç düğümde birinci türev sürekliliği zorunludur; ek koşulun keyfi olması yöntemin zayıf yanıdır.

? klasik
e^x tablosu (4 ondalık, x = 1,0…1,4, h = 0,1) ve ileri farklar Δf₀ = 0,2859, Δ²f₀ = 0,0300, Δ³f₀ = 0,0033, Δ⁴f₀ = 0,0001 verilmiştir. Newton ileri formülüyle e^1,03'ü hesaplayınız (sonuç 4 ondalık).
= s = 0,3. 2,7183 + 0,3·0,2859 = 2,80407; + 0,3·(−0,7)/2·0,03 = −0,00315 → 2,80092; + 0,3·(−0,7)(−1,7)/6·0,0033 = +0,000196 → 2,801116; + 4. terim ≈ −0,000004 → 2,801112 ≈ **2,8011**.
= Gerçek değer 2,801066; fark tablodaki yuvarlama düzeyindedir. Puanlama: s 1, terimler 3, sonuç 1.
> Tablo başına yakın tahminde ileri formül uygundur.

## zor

? coktan
(0, 0), (1, 1), (2, 0) noktaları için uç eğimleri f′(0) = 1 ve f′(2) = −1 olan sıkıştırılmış (clamped) kübik spline'da M₁ = S″(1) kaçtır?
- −3
* −4
- −6
- −2
- 2
> 2M₀ + M₁ = 0, M₀ + 4M₁ + M₂ = −12, M₁ + 2M₂ = 0 ⇒ M₀ = M₂ = −M₁/2 ⇒ 3M₁ = −12 ⇒ M₁ = −4. −3 doğal spline sonucudur.

? coktan
Eşit aralıklı bir tabloda tek bir fᵢ değeri ε kadar hatalıdır. Bu hata dördüncü fark sütununda hangi desenle görünür?
- ε, −3ε, 3ε, −ε
* ε, −4ε, 6ε, −4ε, ε
- ε, 4ε, 6ε, 4ε, ε
- 4ε, −4ε
- ε, −2ε, ε
> k. fark sütununda hata (1 − E⁻¹)ᵏ binom katsayılarıyla, işaret değiştirerek yayılır: k = 4 için 1, −4, 6, −4, 1.

? coktan
f(x) = 2x³ fonksiyonu h = 0,1 adımla tablolanıyor. Üçüncü ileri farkların sabit değeri kaçtır?
- 0,006
* 0,012
- 0,0012
- 0,12
- 0,002
> Δⁿ(axⁿ) = n!·a·hⁿ = 3!·2·0,001 = 0,012. 0,006 a = 2 çarpanını, 0,002 ise 3! çarpanını unutmaktır.

? coktan
(3; 2,5), (4,5; 1), (7; 2,5), (9; 0,5) verisi için doğal kübik spline x = 5'te yaklaşık kaç verir? (4 ondalık)
- 1,3000
* 1,1029
- 1,0215
- 1,2440
- 0,9871
> Doğal spline sistemi çözülünce M(4,5) ≈ 1,6791, M(7) ≈ −1,5331 ve S(5) ≈ 1,1029. 1,3000 doğrusal spline değeridir.

? coktan
(0, 1), (1, 3), (3, 2) verisi için doğal kübik spline'da M₁ kaçtır? (Aralıklar eşit değildir: h₀ = 1, h₁ = 2.)
- −3,75
- −5
* −2,5
- −2,25
- −1,25
> h₀M₀ + 2(h₀ + h₁)M₁ + h₁M₂ = 6(f[x₁, x₂] − f[x₀, x₁]) ⇒ 6M₁ = 6(−0,5 − 2) = −15 ⇒ M₁ = −2,5. −3,75 köşegende 2 çarpanını unutmaktan (4M₁ = −15) gelir.

? dy
Runge fonksiyonu için Chebyshev düğümleri kullanıldığında, eşit aralıklı düğümlerin aksine, derece 5'ten 10'a çıkarıldığında en büyük interpolasyon hatası azalır.
= doğru
> Chebyshev düğümleriyle en büyük hata yaklaşık 0,56'dan 0,11'e iner; eşit aralıklıda 0,43'ten 1,92'ye çıkar.

? dy
Gerçek fonksiyonun uçlardaki eğriliği sıfırdan farklı olsa bile, doğal kübik spline uçlara yakın bölgede doğru uç eğimleriyle kurulmuş sıkıştırılmış spline kadar doğrudur.
= yanlış
> Doğal koşul S″ = 0 gerçek eğriliğe uymadığında uçlara yakın ek hata doğar; doğru eğimlerle kurulan sıkıştırılmış spline genellikle daha doğrudur.

? klasik
sin x tablosu (4 ondalık): 30°, 35°, 40°, 45° için 0,5000; 0,5736; 0,6428; 0,7071. Newton geri fark formülüyle sin 43°'yi hesaplayınız (sonuç 4 ondalık) ve ileri formül yerine neden geri formülün seçildiğini açıklayınız.
= Geri farklar: ∇f = 0,0643; ∇² = −0,0049; ∇³ = −0,0005; s = (43 − 45)/5 = −0,4.
= 0,7071 + (−0,4)(0,0643) = 0,68138; + (−0,4)(0,6)/2·(−0,0049) = +0,000588 → 0,681968; + (−0,4)(0,6)(1,6)/6·(−0,0005) = +0,000032 → 0,682000 ≈ **0,6820** (gerçek 0,681998).
= 43° tablonun sonuna yakındır; geri formül en yakın düğümlerden başlar ve |s| küçük kalır. Puanlama: farklar 1, hesap 3, gerekçe 1.
> Katsayılar s(s + 1)/2! ve s(s + 1)(s + 2)/3! şeklindedir.

? klasik
e^x tablosu (4 ondalık, x = 1,0…1,4) için Stirling merkezi fark formülüyle e^1,18'i hesaplayınız (x₀ = 1,2; sonuç 4 ondalık). Farklar: Δf₋₁ = 0,3159, Δf₀ = 0,3492, Δ²f₋₁ = 0,0333, Δ³f₋₂ = 0,0033, Δ³f₋₁ = 0,0034.
= s = (1,18 − 1,2)/0,1 = −0,2.
= 3,3201 + (−0,2)·(0,3159 + 0,3492)/2 = 3,3201 − 0,06651 = 3,25359; + (0,04/2)·0,0333 = +0,000666 → 3,254256; + [−0,2·(0,04 − 1)/6]·0,00335 = 0,032·0,00335 = +0,000107 → 3,254363 ≈ **3,2544** (gerçek 3,254374). Puanlama: s 1, terimler 3, sonuç 1.
> Merkezi formül tablonun ortasındaki noktalarda küçük katsayılarla hızlı yakınsar.

? klasik
e^1,03 için Newton ileri formülü (x₀ = 1,0, h = 0,1) ikinci fark teriminde kesiliyor. Kesme hatası formülü Rₙ = s(s − 1)…(s − n)/(n + 1)!·hⁿ⁺¹·f⁽ⁿ⁺¹⁾(ξ) ile hatanın alt ve üst sınırlarını bulunuz (ξ ∈ [1,0; 1,2]) ve karesel tahmin 2,80092 ile karşılaştırınız (gerçek değer 2,801066).
= n = 2, s = 0,3: s(s − 1)(s − 2)/3! = 0,3·(−0,7)·(−1,7)/6 = 0,0595; h³ = 0,001; f‴ = e^ξ.
= Alt sınır 0,0595·0,001·e^1,0 ≈ 1,617×10⁻⁴; üst sınır 0,0595·0,001·e^1,2 ≈ 1,975×10⁻⁴.
= Gerçek fark 2,801066 − 2,80092 = 1,46×10⁻⁴; sınırlara yakındır, küçük sapma tablo değerlerinin 4 ondalık yuvarlamasından gelir. Puanlama: katsayı 2, sınırlar 2, yorum 1.
> Kesme hatası işareti pozitif olduğundan karesel tahmin gerçek değerin altında kalır.

? klasik
(0, 0), (1, 1), (2, 0) noktaları için uç eğimleri f′(0) = 0 ve f′(2) = 0 olan sıkıştırılmış kübik spline'ı kurunuz; M₀, M₁, M₂ ve S(0,5)'i bulunuz.
= Denklemler: 2M₀ + M₁ = 6(1 − 0) = 6; M₀ + 4M₁ + M₂ = 6(−1 − 1) = −12; M₁ + 2M₂ = 6(0 − (−1)) = 6.
= Simetriden M₀ = M₂: 2M₀ + M₁ = 6 ve 2M₀ + 4M₁ = −12 ⇒ 3M₁ = −18 ⇒ M₁ = −6, M₀ = M₂ = 6.
= S(0,5) = 6·0,125/6 + (−6)·0,125/6 + (0 − 1)·0,5 + (1 + 1)·0,5 = 0,125 − 0,125 − 0,5 + 1 = **0,5**. Puanlama: sistem 2, çözüm 2, değer 1.
> Yatay uç eğimleri eğriyi düğümler arasında daha "düz" başlatır; doğal spline aynı noktada 0,6875 vermişti.

? klasik
[−1, 1] aralığında 3 düğümlü (n = 2) Chebyshev düğümlerini xₖ = cos((2k + 1)π/(2n + 2)) formülüyle hesaplayınız (4 ondalık). Chebyshev düğümlerinin Runge olgusunu nasıl hafiflettiğini açıklayınız.
= k = 0: cos(π/6) = 0,8660; k = 1: cos(π/2) = 0; k = 2: cos(5π/6) = −0,8660.
= Düğümler uçlarda sıklaşır; böylece hata formülündeki Π(x − xᵢ) çarpımının en büyük değeri en aza iner (2⁻ⁿ düzeyine). Eşit aralıklıda bu çarpım uçlara yakın çok büyür ve salınıma yol açar. Runge fonksiyonu için n = 10'da en büyük hata 1,92'den yaklaşık 0,11'e iner. Puanlama: düğümler 2, açıklama 3.
> Düğüm seçme özgürlüğü yoksa (ölçüm tablosu gibi) çözüm spline'dır.

? klasik
x³ değerleri x = 0…5 için 0, 1, 8, 28, 64, 125 olarak yazılmıştır. Δ³ ve Δ⁴ sütunlarını hesaplayınız; hatalı değeri ve hatanın büyüklüğünü bulunuz.
= Δ: 1, 7, 20, 36, 61. Δ²: 6, 13, 16, 25. Δ³: 7, 3, 9. Δ⁴: −4, 6.
= Kübik veride Δ³ = 6 sabit, Δ⁴ = 0 olmalıydı. Δ³'teki sapmalar +1, −3, +3; Δ⁴'tekiler −4, 6. Bu, ε = 1 için binom desenleridir (1, −3, 3, −1 ve 1, −4, 6, −4, 1) ve hata x = 3 değerindedir: 28 yerine **27** olmalıdır. Puanlama: tablo 2, desen 2, düzeltme 1.
> Hatanın yeri, desendeki en büyük katsayıların konumundan da okunabilir.

? klasik
Eşit aralıklı olmayan (0, 1), (1, 3), (3, 2) verisi için doğal kübik spline'ı kurunuz; M₁'i bulunuz ve S(2)'yi hesaplayınız (4 ondalık).
= h₀ = 1, h₁ = 2; f[x₀, x₁] = 2, f[x₁, x₂] = −0,5. 1·M₀ + 2(1 + 2)M₁ + 2·M₂ = 6(−0,5 − 2) ⇒ 6M₁ = −15 ⇒ M₁ = −2,5.
= [1, 3] aralığında, x = 2: S = M₁(3 − 2)³/(6·2) + 0 + (3/2 − (−2,5)(2)/6)(3 − 2) + (2/2 − 0)(2 − 1) = −2,5/12 + (1,5 + 0,8333) + 1 = −0,2083 + 2,3333 + 1 = **3,1250**. Puanlama: sistem 2, M₁ 1, değer 2.
> Eşit olmayan aralıkta katsayılarda hᵢ'ler ayrı ayrı yer alır; h = 1 kısayolu kullanılamaz.

? klasik
Doğal kübik spline ile tek bir yüksek dereceli interpolasyon polinomunu; (a) Runge tipi salınım, (b) bir veri noktası değiştiğinde etkilenen bölge, (c) hesap maliyeti açısından karşılaştırınız.
= (a) Spline her aralıkta kübik olduğundan derece artmaz ve Runge salınımı oluşmaz; yüksek dereceli polinom eşit aralıklı düğümlerde uçlarda salınır.
= (b) Spline'da bir değerin değişmesi Mᵢ'leri etkiler ama etki uzaklaştıkça hızla söner (yaklaşık yerel); polinomda değişiklik tüm aralıktaki eğriyi değiştirir.
= (c) Spline için üç köşegenli sistem O(n) işlemle çözülür; Newton/Lagrange katsayıları O(n²) işlem ister. Puanlama: her madde 1,5, genel yorum 0,5.
> Kübik spline ayrıca ∫(S″)²dx bükülme enerjisini en küçük yapan interpolant olma özelliğine sahiptir.

? klasik
e^x tablosu (h = 0,1) için Δ²f₀ = 0,0300 ve Δ³f₀ = 0,0033 verilmiştir. (a) Δ²f₀/h² ve (b) Δ³f₀/h³ değerlerini hesaplayıp hangi türevlere ve hangi x civarına karşılık geldiklerini yorumlayınız; 4 ondalık tablo değerlerinin bu yaklaşımları nasıl sınırladığını açıklayınız.
= (a) 0,0300/0,01 = 3,00 ≈ f″(1,1) = e^1,1 = 3,0042. (b) 0,0033/0,001 = 3,3 ≈ f‴(1,15) = e^1,15 ≈ 3,158.
= Tablo değerlerinde yuvarlama hatası ±0,00005 kadardır; Δ³ sütununa bu hata 8 katına kadar yayılabilir (±0,0004), h³ = 0,001'e bölününce ±0,4 belirsizlik oluşur. Bu nedenle üçüncü türev tahmini kaba, ikinci türev tahmini daha güvenilirdir. Puanlama: hesaplar 2, eşleştirme 1, yuvarlama yorumu 2.
> Yüksek mertebe farklarda yuvarlama hatası büyür; sayısal türevde adım seçimi bu yüzden önemlidir (12. hafta).
