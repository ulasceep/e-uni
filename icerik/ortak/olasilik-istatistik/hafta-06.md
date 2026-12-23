# 6. Hafta: Sürekli Rastgele Değişkenler

## kolay

? coktan
f(x) = kx², 0 ≤ x ≤ 3 bir OYF ise k kaçtır?
* 1/9
- 1/3
- 1/27
- 3
- 1/18
> ∫₀³ x² dx = 9. {{neden: Yoğunluk fonksiyonunun integralini bire eşitlemek için x kareyi integre et}}

? coktan
Sürekli bir X için P(X = 2) kaçtır?
- f(2)
* 0
- F(2)
- 1
- Belirlenemez
> Tek noktanın alanı sıfırdır.

? coktan
X ~ U(2, 10) ise E[X] kaçtır?
- 4
- 8
* 6
- 5
- 12
> (a + b)/2.

? coktan
X ~ U(2, 10) ise Var(X) kaçtır?
- 8
- 64
- 4
* 16/3
- 2/3
> (b − a)²/12 = 64/12. {{neden: Sürekli düzgün dağılımın varyans formülünü uygula}}

? coktan
Ortalaması 1000 saat olan üstel dağılımlı ömür için λ kaçtır?
- 1000
- 0,01
- 0,5
- ln 2/1000
* 0,001
> E = 1/λ. {{neden: Üstel dağılımda ortalama ile λ arasındaki ters ilişkiyi kullan}}

? dy
Bir OYF'nin değeri 1'den büyük olabilir.
= doğru
> Örn. U(0; 0,5) için f = 2; yalnızca alan 1 olmalıdır.

? klasik
f(x) = kx², 0 ≤ x ≤ 3 (diğer yerlerde 0) bir OYF'dir. (a) k'yı, (b) P(1 ≤ X ≤ 2)'yi, (c) E[X]'i, (d) Var(X)'i bulunuz.
= (a) ∫₀³ kx² dx = 9k = 1 ⇒ k = 1/9. (b) ∫₁² x²/9 dx = (8 − 1)/27 = 7/27 ≈ 0,259. (c) ∫₀³ x³/9 dx = 81/36 = 9/4. (d) E[X²] = ∫₀³ x⁴/9 dx = 243/45 = 27/5; Var = 27/5 − 81/16 = (432 − 405)/80 = 27/80 ≈ 0,3375. Puanlama: her şık 2,5. {{neden: Toplam olasılık bir olduğundan yoğunluğu tanım aralığında integre et ¦ Denklemden k sabitini çek ¦ Olasılık için yoğunluk fonksiyonunu istenen aralıkta integre et ¦ Beklenen değer tanımına göre x çarpı yoğunluğu integre et ¦ İkinci moment için x kare çarpı yoğunluğu integre et ¦ İkinci momentten beklenen değerin karesini çıkar}}
> Kontrol: E[X] = 2,25 değeri, ağırlığın sağda toplandığı yoğunlukla uyumludur.

? klasik
f(x) = 2x, 0 ≤ x ≤ 1 için F(x)'i parçalı yazınız; P(X ≤ 1/2), E[X], Var(X) ve medyanı bulunuz.
= F(x) = 0 (x < 0); x² (0 ≤ x ≤ 1); 1 (x > 1). P(X ≤ 1/2) = 1/4. E[X] = ∫₀¹ 2x² dx = 2/3. E[X²] = ∫₀¹ 2x³ dx = 1/2 ⇒ Var = 1/2 − 4/9 = 1/18. Medyan: m² = 1/2 ⇒ m = 1/√2 ≈ 0,707. Puanlama: F 3, olasılık 1, E 2, Var 2, medyan 2.
> Medyan (0,707) > ortalama (0,667): sola çarpık yoğunluk.

? klasik
Bir otobüs durağa tam olarak 15 dakikada bir geliyor. Rastgele bir anda durağa gelen yolcunun bekleme süresi W ~ U(0, 15). (a) 10 dakikadan fazla bekleme, (b) 3 ile 8 dakika arası bekleme olasılığını, (c) E[W] ve σ_W'yi bulunuz.
= f = 1/15. (a) (15 − 10)/15 = 1/3. (b) 5/15 = 1/3. (c) E = 7,5 dk; Var = 225/12 = 18,75 ⇒ σ ≈ 4,33 dk. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Düzgün dağılımda yoğunluk aralık uzunluğunun tersidir ¦ İstenen aralık uzunluğunu toplam aralık uzunluğuna böl ¦ İstenen aralık uzunluğunu toplam aralık uzunluğuna böl ¦ Düzgün dağılımda ortalama uç noktaların aritmetik ortalamasıdır ¦ Düzgün dağılımın varyans formülünü uygula ¦ Standart sapma için varyansın karekökünü al}}
> Düzgün dağılımda olasılık = aralık uzunluğu / toplam uzunluk.

? klasik
Bir elektronik bileşenin ömrü ortalama 1000 saat olan üstel dağılıma uyuyor. (a) 500 saatten fazla dayanma, (b) 1000 saatten önce bozulma olasılığını, (c) medyan ömrü bulunuz.
= λ = 0,001. (a) e^(−0,5) ≈ 0,6065. (b) 1 − e⁻¹ ≈ 0,6321. (c) ln 2/λ ≈ 693,1 saat. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Üstel dağılımda λ değerini ortalamanın tersi olarak al ¦ Üstel sağkalım fonksiyonunu uygula ¦ Üstel birikimli dağılım fonksiyonunu uygula ¦ Üstel dağılımın medyan formülünü kullan}}
> Ortalamadan önce bozulma olasılığı %63'tür; üstel dağılım sağa çarpıktır (medyan < ortalama).

? klasik
Bir dağılım fonksiyonu F(x) = 0 (x < 0); x³/27 (0 ≤ x ≤ 3); 1 (x > 3) olarak veriliyor. (a) OYF'yi, (b) P(X > 2)'yi, (c) medyanı ve 90. yüzdeliği bulunuz.
= (a) f(x) = F'(x) = x²/9, 0 ≤ x ≤ 3. (b) 1 − 8/27 = 19/27 ≈ 0,704. (c) m³/27 = 0,5 ⇒ m = ∛13,5 ≈ 2,381. x₀,₉: x³ = 24,3 ⇒ x ≈ 2,897. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Yoğunluk fonksiyonunu elde etmek için dağılım fonksiyonunun türevini al ¦ Tümleyen kuralıyla dağılım fonksiyonunu birden çıkar ¦ Medyan için dağılım fonksiyonunu yarıma eşitle ¦ Küp kök alıp doksanıncı yüzdelik için yeni denklemi kur ¦ İki tarafın küp kökünü al}}
> Yüzdelikler F(x) = p denklemi çözülerek bulunur.

## orta

? coktan
f(x) = 2x, 0 ≤ x ≤ 1 için E[X] kaçtır?
* 2/3
- 1/2
- 3/4
- 1
- 1/3
> ∫₀¹ 2x² dx.

? coktan
Üstel dağılımda P(X > s + t | X > s) neye eşittir?
- P(X > s)
* P(X > t)
- P(X > s + t)
- e^(−λs)
- 1 − e^(−λt)
> Belleksizlik.

? coktan
Saatte ortalama 5 müşterinin geldiği (Poisson) bir dükkânda iki müşteri arasındaki sürenin 15 dakikadan uzun olma olasılığı yaklaşık kaçtır?
- 0,05
- 0,25
* 0,29
- 0,71
- 0,37
> e^(−5·0,25).

? coktan
f(x) = c(2 − x), 0 ≤ x ≤ 2 ise c kaçtır?
- 1
- 2
- 1/4
* 1/2
- 3/2
> Üçgenin alanı 2c = 1.

? coktan
Ortalaması 2 olan üstel dağılımın 90. yüzdeliği yaklaşık kaçtır?
- 1,39
- 2,20
- 9,00
- 0,21
* 4,61
> −2 ln 0,1.

? dy
Sürekli X için P(a ≤ X ≤ b) ile P(a < X < b) birbirine eşittir.
= doğru
> Uç noktaların olasılığı sıfırdır.

? klasik
f(x) = c(2 − x), 0 ≤ x ≤ 2 OYF'si için c'yi, E[X]'i, Var(X)'i, P(X > 1)'i ve medyanı bulunuz.
= ∫₀² (2 − x) dx = 2 ⇒ c = 1/2. E[X] = ∫₀² x(2 − x)/2 dx = (1/2)(4 − 8/3) = 2/3. E[X²] = (1/2)∫₀² (2x² − x³) dx = (1/2)(16/3 − 4) = 2/3 ⇒ Var = 2/3 − 4/9 = 2/9. P(X > 1) = (1/2)∫₁² (2 − x) dx = 1/4. Medyan: F(m) = m − m²/4 = 1/2 ⇒ m² − 4m + 2 = 0 ⇒ m = 2 − √2 ≈ 0,586. Puanlama: c 2, E 2, Var 2, olasılık 2, medyan 2.
> Diğer kök 2 + √2 tanım aralığının dışındadır.

? klasik
Bir bileşenin ömrü üstel, ortalama 5 yıl. Üretici, garanti süresi içinde bileşenlerin yalnızca %10'unun bozulmasını istiyor. Garanti süresi ne olmalıdır? Bileşen garanti süresini sorunsuz atlatırsa sonraki 5 yılda bozulma olasılığı nedir?
= λ = 0,2. F(t) = 1 − e^(−0,2t) = 0,1 ⇒ t = −5 ln 0,9 ≈ 0,527 yıl (≈ 6,3 ay). Belleksizlik ⇒ P(bozulma 5 yılda) = 1 − e⁻¹ ≈ 0,632 (garanti dönemi önemsiz). Puanlama: denklem 4, garanti 3, ikinci kısım 3. {{neden: Ortalama ömrün tersiyle λ parametresini belirle ¦ Bozulma olasılığını yüzde ona eşitleyerek denklemi kur ¦ Üstel terimi yalnız bırakıp doğal logaritma al ¦  ¦ Üstel dağılım fonksiyonunu yalnızca sonraki süre için uygula}}
> Üstel model, "aşınmayan" bileşenler için uygundur; mekanik parçalar için genellikle uygun değildir.

? klasik
X ~ U(a, b) için E[X] = (a + b)/2 ve Var(X) = (b − a)²/12 formüllerini integral ile türetiniz.
= E[X] = ∫ₐᵇ x/(b − a) dx = (b² − a²)/(2(b − a)) = (a + b)/2. E[X²] = (b³ − a³)/(3(b − a)) = (a² + ab + b²)/3. Var = (a² + ab + b²)/3 − (a + b)²/4 = (4a² + 4ab + 4b² − 3a² − 6ab − 3b²)/12 = (a² − 2ab + b²)/12 = (b − a)²/12. Puanlama: E 3, E[X²] 3, Var 4.
> Örnek: yuvarlama hatası U(−0,5; 0,5) ⇒ σ = 1/√12 ≈ 0,289. {{neden:  ¦ Düzgün dağılımın varyans formülünün karekökünü al}}

? klasik
f(x) = 6x(1 − x), 0 ≤ x ≤ 1 (bir oranın dağılımı) için geçerli OYF olduğunu gösteriniz; E[X], Var(X) ve P(X < 1/3)'ü bulunuz.
= ∫₀¹ (6x − 6x²) dx = 3 − 2 = 1 ✓, f ≥ 0 ✓. Simetri ⇒ E[X] = 1/2. E[X²] = ∫₀¹ (6x³ − 6x⁴) dx = 3/2 − 6/5 = 3/10 ⇒ Var = 3/10 − 1/4 = 1/20. P(X < 1/3) = [3x² − 2x³]₀^(1/3) = 1/3 − 2/27 = 7/27 ≈ 0,259. Puanlama: geçerlilik 2, E 2, Var 3, olasılık 3.
> Bu, Beta(2, 2) dağılımıdır.

? klasik
Saatte ortalama 5 müşteri Poisson sürecine göre geliyor. (a) Ardışık iki müşteri arasındaki sürenin dağılımını ve ortalamasını yazınız. (b) Bu sürenin 15 dakikadan uzun, (c) 6 dakikadan kısa olma olasılığını bulunuz.
= (a) T ~ Üstel(λ = 5/saat), E[T] = 1/5 saat = 12 dakika. (b) P(T > 0,25) = e^(−1,25) ≈ 0,2865. (c) P(T < 0,1) = 1 − e^(−0,5) ≈ 0,3935. Puanlama: (a) 4, (b) 3, (c) 3.
> Poisson sayımı ↔ üstel bekleme: "0,25 saatte hiç müşteri yok" olayının olasılığı da e^(−1,25)'tir.

? klasik
Üçgensel yoğunluk: f(x) = x (0 ≤ x ≤ 1), f(x) = 2 − x (1 < x ≤ 2). OYF olduğunu doğrulayınız; F(x)'i yazınız ve P(X < 1,5), P(0,5 < X < 1,5)'i bulunuz.
= Alan: 1/2 + 1/2 = 1 ✓. F(x) = x²/2 (0 ≤ x ≤ 1); 1 − (2 − x)²/2 (1 < x ≤ 2). P(X < 1,5) = 1 − 0,25/2 = 0,875. P(0,5 < X < 1,5) = 0,875 − 0,125 = 0,75. Puanlama: doğrulama 2, F 4, iki olasılık 4. {{neden: İki üçgenin alanlarını toplayarak toplam olasılığı doğrula ¦ İlk aralıkta yoğunluk fonksiyonunun integralini al ¦ İkinci aralıkta yoğunluğu integre edip önceki birikimli değere ekle ¦ İkinci parçadaki dağılım fonksiyonunda değeri yerine koy ¦ Üst ve alt sınırdaki dağılım fonksiyonu değerlerinin farkını al}}
> İki bağımsız U(0, 1) değişkeninin toplamı bu dağılıma uyar.

## zor

? coktan
f(x) = 3/x⁴, x ≥ 1 için E[X] kaçtır?
* 3/2
- 1
- 2
- 3
- Sonsuz
> ∫₁^∞ 3/x³ dx.

? coktan
X ~ U(0, 1) ise Y = −ln X'in dağılımı nedir?
- U(0, 1)
* Üstel(1)
- Normal
- Üstel(2)
- Poisson(1)
> P(Y > y) = P(X < e^(−y)) = e^(−y). {{neden: Dönüşümü tersine çevirip düzgün dağılım olasılığını yaz}}

? coktan
Ortalaması 100'er saat olan iki bağımsız üstel bileşen seri bağlıysa sistem ömrünün ortalaması kaç saattir?
- 200
- 100
* 50
- 150
- 25
> Minimum, oranlar toplamıyla üsteldir: λ = 0,02.

? coktan
F(x) = 1 − 1/x², x ≥ 1 ise medyan nedir?
- 1
- 2
- 1,5
* √2
- 4
> 1/m² = 1/2. {{neden: Dağılım fonksiyonunu yarıma eşitleyip düzenle}}

? coktan
Üstel dağılımda σ/μ (değişim katsayısı) kaçtır?
- 0
- 1/2
- 2
- λ
* 1
> σ = μ = 1/λ. {{neden: Üstel dağılımda standart sapma ortalamaya eşittir}}

? dy
Her sürekli dağılımın beklenen değeri sonludur.
= yanlış
> f(x) = 1/x², x ≥ 1 için E[X] = ∫ 1/x dx ıraksar.

? klasik
Üstel dağılımın belleksiz olduğunu gösteriniz. Bir sunucunun bir arızaya kadarki çalışma süresi ortalama 200 saat olan üsteldir. Sunucu 300 saattir çalışıyorsa önümüzdeki 100 saatte arızalanma olasılığı nedir? Bu sonuç mekanik parçalar için neden gerçekçi olmayabilir?
= P(X > s + t | X > s) = e^(−λ(s+t))/e^(−λs) = e^(−λt) = P(X > t). λ = 1/200: P(arıza 100 saatte) = 1 − e^(−0,5) ≈ 0,3935 (geçmiş 300 saat önemsiz). Mekanik parçalar aşınır; arıza oranı zamanla artar, belleksizlik varsayımı bozulur (Weibull gibi modeller kullanılır). Puanlama: ispat 4, hesap 3, yorum 3. {{neden: Koşullu olasılık tanımını uygulayıp üstel ifadeleri sadeleştir ¦ Belleksizlik nedeniyle yalnızca sonraki süre için üstel dağılımı uygula}}
> Sürekli dağılımlar içinde belleksiz olan tek dağılım üsteldir.

? klasik
f(x) = 2/x³, x ≥ 1 (Pareto tipi) için F(x)'i, P(X > 3)'ü, E[X]'i ve medyanı bulunuz. Var(X) neden sonsuzdur?
= F(x) = ∫₁ˣ 2t⁻³ dt = 1 − 1/x². P(X > 3) = 1/9. E[X] = ∫₁^∞ 2/x² dx = 2. Medyan: 1/m² = 1/2 ⇒ m = √2 ≈ 1,414. E[X²] = ∫₁^∞ 2/x dx = ∞ ⇒ Var sonsuz (kuyruk çok kalın). Puanlama: F 2, olasılık 2, E 2, medyan 2, varyans 2.
> Gelir dağılımları ve dosya boyutları gibi "kalın kuyruklu" veriler bu tür modellerle açıklanır.

? klasik
İki bağımsız bileşenin ömürleri T₁ ~ Üstel(λ₁), T₂ ~ Üstel(λ₂). Seri sistemin ömrü T = min(T₁, T₂)'nin Üstel(λ₁ + λ₂) olduğunu gösteriniz. Ortalamaları 100 ve 200 saat ise sistemin 50 saatten fazla çalışma olasılığını ve ortalama ömrünü bulunuz.
= P(T > t) = P(T₁ > t)P(T₂ > t) = e^(−λ₁t)e^(−λ₂t) = e^(−(λ₁+λ₂)t) ⇒ Üstel(λ₁ + λ₂). λ = 0,01 + 0,005 = 0,015. P(T > 50) = e^(−0,75) ≈ 0,4724. E[T] = 1/0,015 ≈ 66,7 saat. Puanlama: ispat 4, λ 2, olasılık 2, ortalama 2.
> Seri sistem en zayıf halkasından daha kısa ömürlüdür.

? klasik
X ~ U(0, 1) ve Y = −2 ln X olsun. P(Y ≤ y)'yi hesaplayarak Y'nin dağılımını bulunuz ve E[Y]'yi yazınız. Bu dönüşüm bilgisayar benzetiminde nasıl kullanılır?
= P(Y ≤ y) = P(−2 ln X ≤ y) = P(X ≥ e^(−y/2)) = 1 − e^(−y/2), y ≥ 0 ⇒ Y ~ Üstel(λ = 1/2), E[Y] = 2. Kullanım (ters dönüşüm yöntemi): bilgisayar U(0, 1) sayılar üretir; X = −(1/λ) ln U dönüşümüyle istenen ortalamada üstel rastgele sayılar elde edilir. Puanlama: DF 5, dağılım/E 2, yorum 3.
> Genel kural: X = F⁻¹(U), F dağılımına sahiptir.

? klasik
Bir rastgele değişkenin OYF'si f(x) = (3/4)(1 − x²), −1 ≤ x ≤ 1. P(X ≤ 0,5), E[X] ve Var(X)'i bulunuz.
= F(x) = (3/4)(x − x³/3) + 1/2. P(X ≤ 0,5) = (3/4)(0,5 − 0,04167) + 0,5 = 0,34375 + 0,5 = 0,84375. Simetri ⇒ E[X] = 0. E[X²] = (3/4)∫₋₁¹ (x² − x⁴) dx = (3/4)(2/3 − 2/5) = (3/4)(4/15) = 1/5 ⇒ Var = 1/5. Puanlama: F 3, olasılık 3, E 1, Var 3.
> Simetrik yoğunlukta tek fonksiyonların integrali sıfırdır.

## kolay

? klasik
Kesikli ve sürekli rastgele değişkenleri karşılaştırınız: olasılık nasıl hesaplanır, tek bir noktanın olasılığı nedir, E[X] nasıl tanımlanır? Birer mühendislik örneği veriniz.
= Kesikli: OKF p(x), P(X ∈ A) = Σ p(x); P(X = a) sıfırdan büyük olabilir; E[X] = Σ x p(x). Örnek: bir partideki kusurlu sayısı. Sürekli: OYF f(x), P(a ≤ X ≤ b) = ∫ f dx; P(X = a) = 0; E[X] = ∫ x f(x) dx. Örnek: bir milin çapı, sunucu yanıt süresi. Her ikisinde F(x) = P(X ≤ x). Puanlama: olasılık 3, nokta 2, E 3, örnekler 2.
> Sürekli durumda toplamlar integrale, OKF yoğunluğa dönüşür.

## orta

? klasik
Bir ölçüm cihazının okuma hatası X ~ U(−0,5; 0,5) mm'dir. (a) |X| > 0,3 olma olasılığını, (b) E[X], Var(X) ve σ'yı, (c) E[X²]'yi bulunuz.
= f = 1 (aralık uzunluğu 1). (a) P(X < −0,3) + P(X > 0,3) = 0,2 + 0,2 = 0,4. (b) E = 0, Var = 1/12 ≈ 0,0833, σ ≈ 0,289 mm. (c) E[X²] = Var + 0² = 1/12. Puanlama: (a) 3, (b) 5, (c) 2. {{neden:  ¦ İki kuyruk aralığının uzunluklarını topla ¦ Simetrik düzgün dağılımın ortalama, varyans ve standart sapma formüllerini uygula ¦ Varyans formülünden ikinci momenti çek}}
> Yuvarlama ve nicemleme hatalarının standart modelidir.

? klasik
X ~ Üstel(λ) için E[X] = 1/λ ve Var(X) = 1/λ² olduğunu kısmi integrasyonla gösteriniz (∫₀^∞ xⁿ e^(−λx) dx = n!/λⁿ⁺¹ kullanılabilir).
= E[X] = ∫₀^∞ x λe^(−λx) dx = λ·1!/λ² = 1/λ. (Kısmi integrasyon: u = x, dv = λe^(−λx)dx ⇒ [−xe^(−λx)]₀^∞ + ∫₀^∞ e^(−λx) dx = 0 + 1/λ.) E[X²] = λ·2!/λ³ = 2/λ². Var = 2/λ² − 1/λ² = 1/λ². Puanlama: E 4, E[X²] 4, Var 2.
> Üstel dağılımda standart sapma ortalamaya eşittir.

## zor

? klasik
Bir kalite mühendisi parçaların çapını X (mm) olarak modelliyor: f(x) = k(x − 9)(11 − x), 9 ≤ x ≤ 11. (a) k'yı bulunuz. (b) Tolerans 9,5 ≤ X ≤ 10,5 ise toleransa uyan parçaların oranını bulunuz. (c) E[X]'i yazınız.
= u = x − 10 ⇒ f = k(1 − u²), −1 ≤ u ≤ 1. ∫₋₁¹ (1 − u²) du = 4/3 ⇒ k = 3/4. (b) (3/4)∫₋₀,₅^₀,₅ (1 − u²) du = (3/4)(1 − 2·0,125/3) = (3/4)(1 − 1/12) = (3/4)(11/12) = 11/16 = 0,6875. (c) Simetri ⇒ E[X] = 10 mm. Puanlama: (a) 4, (b) 4, (c) 2.
> Değişken kaydırma (u = x − 10) integrali simetrik hâle getirerek hesabı kısaltır.
