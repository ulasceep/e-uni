# 9. Hafta: İnterpolasyon I: Lagrange ve Newton Bölünmüş Farklar

## kolay

? coktan
Birbirinden farklı x değerlerine sahip 5 noktadan geçen interpolasyon polinomunun derecesi en fazla kaçtır?
- 3
* 4
- 5
- 6
- 10
> n + 1 nokta için polinom en fazla n. derecedendir: 5 nokta ⇒ derece ≤ 4. {{neden:  ¦ Nokta sayısından bir çıkararak en yüksek dereceyi bul}}

? coktan
Veri aralığının dışındaki bir noktada tahmin yapılmasına ne ad verilir?
- İnterpolasyon
- Regresyon
* Ekstrapolasyon
- Bölünmüş fark
- Diferansiyasyon
> Aralık dışında tahmin ekstrapolasyondur ve hata hızla büyüyebilir.

? coktan
Lagrange temel polinomu Lᵢ(x) için aşağıdakilerden hangisi doğrudur?
- Lᵢ(xᵢ) = 0
* Lᵢ(xᵢ) = 1 ve j ≠ i için Lᵢ(xⱼ) = 0
- Tüm düğümlerde Lᵢ = 1
- ΣLᵢ(x) = 0
- Lᵢ(x) her zaman pozitiftir
> Bu özellik sayesinde ΣLᵢ(x)fᵢ her düğümde tam olarak fᵢ'yi verir.

? coktan
(2; 0,5) ve (4; 0,25) noktaları arasında doğrusal interpolasyonla x = 3'teki değer kaçtır?
- 0,333
* 0,375
- 0,325
- 0,25
- 0,4
> 0,5 + (0,25 − 0,5)/(4 − 2)·(3 − 2) = 0,5 − 0,125 = 0,375 (f = 1/x için gerçek değer 0,3333). {{neden: İki nokta arasında doğrusal interpolasyon formülünü uygula}}

? coktan
Newton bölünmüş farklar biçiminin Lagrange biçimine göre en önemli pratik üstünlüğü hangisidir?
- Daha yüksek dereceli polinom verir
- Noktaların eşit aralıklı olmasını gerektirmez, Lagrange gerektirir
* Yeni bir nokta eklendiğinde önceki katsayılar değişmez, yalnızca bir terim eklenir
- Hata terimi içermez
- Ekstrapolasyonda kesin sonuç verir
> Ayrıca bir sonraki terim mevcut polinomun hatasının tahmini olarak kullanılabilir.

? dy
Aynı veri noktaları için Lagrange ve Newton yöntemleri farklı interpolasyon polinomları verir.
= yanlış
> İnterpolasyon polinomu tektir; iki yöntem aynı polinomu farklı biçimlerde yazar.

? dy
Lagrange temel polinomlarının toplamı her x için 1'e eşittir.
= doğru
> Sabit fonksiyon f = 1 kesin olarak interpole edildiğinden ΣLᵢ(x)·1 = 1 olur.

? klasik
ln 1 = 0 ve ln 4 = 1,386294 değerlerini kullanarak doğrusal interpolasyonla ln 2'yi tahmin ediniz ve gerçek bağıl hatayı bulunuz (ln 2 = 0,693147).
= f₁(2) = 0 + (1,386294 − 0)/(4 − 1)·(2 − 1) = **0,462098**. εₜ = (0,693147 − 0,462098)/0,693147 ≈ **%33,3**. Puanlama: formül 2, tahmin 2, hata 1. {{neden: Verilen iki nokta ile doğrusal interpolasyon formülünü uygula ¦ Gerçek değerle tahmin farkını gerçek değere böl}}
> ln x içbükey olduğundan doğru eğrinin altında kalır ve tahmin düşük çıkar.

? klasik
(0, 1), (1, 3), (2, 7) noktalarından geçen polinomun x = 1,5'teki değerini Lagrange yöntemiyle bulunuz.
= L₀(1,5) = (1,5 − 1)(1,5 − 2)/[(0 − 1)(0 − 2)] = (0,5)(−0,5)/2 = −0,125. L₁(1,5) = (1,5)(−0,5)/[(1)(−1)] = 0,75. L₂(1,5) = (1,5)(0,5)/[(2)(1)] = 0,375. f₂(1,5) = −0,125·1 + 0,75·3 + 0,375·7 = **4,75**. Kontrol: ΣL = 1. Puanlama: her Lᵢ 1, sonuç 1,5, kontrol 0,5. {{neden: İlk düğüm için Lagrange taban polinomunu değerlendir ¦ İkinci düğüm için Lagrange taban polinomunu değerlendir ¦ Üçüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Taban polinomlarını ilgili fonksiyon değerleriyle çarpıp topla ¦ Lagrange ağırlıklarının toplamının bire eşitliğini doğrula}}
> Polinom x² + x + 1'dir: 2,25 + 1,5 + 1 = 4,75.

? klasik
(1, 2), (2, 3), (4, 11) noktaları için bölünmüş farklar tablosunu kurunuz ve Newton interpolasyon polinomunu yazınız.
= f[x₁, x₀] = (3 − 2)/1 = 1; f[x₂, x₁] = (11 − 3)/2 = 4; f[x₂, x₁, x₀] = (4 − 1)/(4 − 1) = 1. **f₂(x) = 2 + 1·(x − 1) + 1·(x − 1)(x − 2)**. Açılırsa x² − 2x + 3. Puanlama: tablo 3, polinom 2. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ Birinci farklardan ikinci bölünmüş farkı oluştur ¦ Bölünmüş fark katsayılarıyla Newton interpolasyon polinomunu yaz}}
> Katsayılar tablonun ilk satırıdır: 2, 1, 1.

? klasik
Bölünmüş farkların tanımını yazınız ve f[x₀, x₁] = f[x₁, x₀] olduğunu gösteriniz.
= f[xᵢ] = f(xᵢ); f[xᵢ, xⱼ] = (f[xᵢ] − f[xⱼ])/(xᵢ − xⱼ); yüksek mertebeler özyinelemeli: f[xₙ, …, x₀] = (f[xₙ, …, x₁] − f[xₙ₋₁, …, x₀])/(xₙ − x₀). Simetri: f[x₁, x₀] = (f₁ − f₀)/(x₁ − x₀) = (f₀ − f₁)/(x₀ − x₁) = f[x₀, x₁]. Genel olarak bölünmüş farklar argümanların sırasından bağımsızdır. Puanlama: tanım 3, gösterim 2. {{neden: Sıfırıncı mertebe bölünmüş farkı fonksiyon değeri olarak tanımla ¦ Birinci bölünmüş farkı iki nokta eğimi olarak yaz ¦  ¦ Pay ve paydayı eksiyle çarparak sıranın önemsizliğini göster}}
> Bu yüzden Newton tablosunda noktalar herhangi bir sırada olabilir.

? klasik
Lagrange interpolasyon polinomunun genel formülünü yazınız ve her bir terimin anlamını açıklayınız.
= fₙ(x) = Σᵢ₌₀ⁿ Lᵢ(x)f(xᵢ), Lᵢ(x) = Πⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ). Lᵢ(x), i. düğümde 1, diğer düğümlerde 0 olan n. dereceden temel polinomdur; böylece toplam her düğümde f(xᵢ)'yi verir. f(xᵢ) ağırlıkları, Lᵢ(x) ise x'e bağlı katsayılardır. Puanlama: formül 2, Lᵢ'nin özelliği 2, yorum 1.
> Payda sabit, pay x'e bağlıdır.

? klasik
Sıcaklığa bağlı yoğunluk tablosu 300 K: 0,616; 400 K: 0,525 kg/m³'tür. 350 K ve 380 K için doğrusal interpolasyonla yoğunluğu tahmin ediniz.
= Eğim = (0,525 − 0,616)/100 = −0,00091 kg/(m³K). 350 K: 0,616 − 0,00091·50 = **0,5705**. 380 K: 0,616 − 0,00091·80 = **0,5432 kg/m³**. Puanlama: eğim 1, her tahmin 2. {{neden: Başlangıç değerine eğim çarpı sıcaklık artışını ekle ¦ Başlangıç değerine eğim çarpı sıcaklık artışını ekle}}
> Daha fazla nokta varsa karesel interpolasyonla eğrilik hesaba katılabilir.

? klasik
İnterpolasyon polinomunun tekliğini ve katsayıların doğrudan (Vandermonde sistemiyle) bulunmasının sakıncasını açıklayınız.
= n + 1 farklı noktadan geçen iki n. derece polinom p ve q olsaydı, p − q en fazla n. derece olup n + 1 farklı kökü olurdu; bu ancak p − q ≡ 0 ise mümkündür ⇒ polinom tektir. Katsayılar a₀ + a₁xᵢ + … + aₙxᵢⁿ = fᵢ sisteminden bulunabilir, ancak bu Vandermonde matrisi yüksek derecelerde çok kötü koşulludur; yuvarlama hataları katsayıları bozar. Lagrange ve Newton biçimleri bu sistemi çözmeden polinomu verir. Puanlama: teklik 3, sakınca 2.
> Kötü koşul 7. haftadaki Hilbert matrisi örneğine benzer.

## orta

? coktan
x = 0, 1, 3, 4 ve f = 1, 3, 31, 69 verileri için Newton bölünmüş farklar tablosunda üçüncü mertebe fark f[x₃, x₂, x₁, x₀] kaçtır?
- 4
- 8
* 1
- 2
- 0
> 1. farklar 2, 14, 38; 2. farklar (14 − 2)/3 = 4, (38 − 14)/3 = 8; 3. fark (8 − 4)/4 = 1.

? coktan
x₀ = 1, x₁ = 4, x₂ = 6 noktalarında ln x değerleri (0; 1,386294; 1,791759) ile karesel Newton interpolasyonu yapılırsa ln 2 için hangi tahmin bulunur?
- 0,462098
* 0,565844
- 0,628769
- 0,693147
- 0,513971
> b₂ = −0,051873; f₂(2) = 0,462098 − 0,051873·(1)(−2) = 0,565844. {{neden: Üç noktadan ikinci bölünmüş fark katsayısını al ¦ Doğrusal tahmine karesel Newton düzeltme terimini ekle}}

? coktan
x = 1, 4, 9 noktalarında √x değerleri 1, 2, 3'tür. Karesel interpolasyonla √5 için hangi değer elde edilir?
- 2,236068
- 2,333333
* 2,266667
- 2,2
- 2,25
> Farklar: 1/3, 1/5; ikinci fark (0,2 − 0,3333)/8 = −0,016667. f₂(5) = 1 + (4)/3 − 0,016667·(4)(1) = 2,266667. {{neden: Birinci ve ikinci bölünmüş farkları sırayla çıkar ¦ Katsayıları karesel Newton interpolasyon polinomuna yerleştir}}

? coktan
Eşit aralık h ile doğrusal interpolasyonun hata sınırı |R₁| ≤ (h²/8)max|f″|'dir. sin x tablosu h = 0,1 aralıkla verilmişse en büyük hata kaçtır?
- 0,1
- 0,01
* 0,00125
- 0,0025
- 0,000125
> max|f″| = max|sin x| ≤ 1 ⇒ 0,01/8 = 0,00125. {{neden: İkinci türevin aralıktaki en büyük mutlak değerini sınırla ¦ Adım boyu ve türev sınırını hata formülüne yerleştir}}

? coktan
(0, 0), (π/6; 0,5), (π/2; 1) noktalarından geçen karesel polinomla sin(π/4) tahmini kaçtır?
- 0,7071
- 0,75
* 0,6875
- 0,625
- 0,6667
> Lagrange katsayıları L = (−0,25; 1,125; 0,125); 1,125·0,5 + 0,125·1 = 0,6875 (gerçek 0,7071).

? dy
Newton bölünmüş farklar yönteminde x değerlerinin artan sırada ve eşit aralıklı olması zorunludur.
= yanlış
> Bölünmüş farklar herhangi bir sıradaki ve aralıktaki farklı noktalar için tanımlıdır.

? dy
İnterpolasyon hatası, tahmin noktası düğümlerden uzaklaştıkça (x − x₀)…(x − xₙ) çarpımı nedeniyle genellikle büyür.
= doğru
> Bu yüzden x'e en yakın düğümler seçilmeli ve ekstrapolasyondan kaçınılmalıdır.

? klasik
x = 0, 1, 3, 4 ve f = 1, 3, 31, 69 verileri için bölünmüş farklar tablosunu kurunuz, Newton polinomunu yazınız ve f(2)'yi tahmin ediniz.
= 1. farklar: (3 − 1)/1 = 2; (31 − 3)/2 = 14; (69 − 31)/1 = 38. 2. farklar: (14 − 2)/3 = 4; (38 − 14)/3 = 8. 3. fark: (8 − 4)/4 = 1. f₃(x) = 1 + 2x + 4x(x − 1) + 1·x(x − 1)(x − 3). f₃(2) = 1 + 4 + 8 + 2·1·(−1) = **11**. Puanlama: tablo 2,5, polinom 1, tahmin 1,5. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Ortadaki iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ İlk iki birinci farktan ikinci farkı oluştur ¦ Son iki birinci farktan ikinci farkı oluştur ¦ İkinci farklardan üçüncü bölünmüş farkı oluştur ¦ Üst köşegen katsayılarıyla kübik Newton polinomunu yaz ¦ Oluşturulan polinomda x değerini yerine koy}}
> Veri f(x) = x³ + x + 1'den alınmıştır; f(2) = 11 kesindir, çünkü kübik polinom 4 noktayla tam interpole edilir.

? klasik
x = −1, 0, 2, 3 ve f = 4, 1, 1, 16 verileri için Lagrange yöntemiyle f(1)'i hesaplayınız.
= L₀(1) = (1 − 0)(1 − 2)(1 − 3)/[(−1)(−3)(−4)] = 2/(−12) = −1/6. L₁(1) = (2)(−1)(−2)/[(1)(−2)(−3)] = 4/6 = 2/3. L₂(1) = (2)(1)(−2)/[(3)(2)(−1)] = −4/(−6) = 2/3. L₃(1) = (2)(1)(−1)/[(4)(3)(1)] = −2/12 = −1/6. f(1) = −4/6 + 2/3 + 2/3 − 16/6 = −0,6667 + 0,6667 + 0,6667 − 2,6667 = **−2**. Puanlama: her Lᵢ 1, sonuç 1. {{neden: Birinci düğüm için Lagrange taban polinomunu değerlendir ¦ İkinci düğüm için Lagrange taban polinomunu değerlendir ¦ Üçüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Dördüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Taban polinomlarını karşılık gelen fonksiyon değerleriyle çarpıp topla}}
> Polinom x³ − 4x + 1'dir; f(1) = −2.

? klasik
x = 1, 3, 4, 6 ve f = 2, 5, 4, 10 verileri için Newton bölünmüş farklarla kübik polinomu kurunuz ve f(5)'i tahmin ediniz.
= 1. farklar: 3/2 = 1,5; −1/1 = −1; 6/2 = 3. 2. farklar: (−1 − 1,5)/3 = −0,833333; (3 + 1)/3 = 1,333333. 3. fark: (1,333333 + 0,833333)/5 = 0,433333. f₃(5) = 2 + 1,5·4 − 0,833333·4·2 + 0,433333·4·2·1 = 2 + 6 − 6,666667 + 3,466667 = **4,8**. Puanlama: tablo 3, değerlendirme 2. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Ortadaki iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ İlk iki birinci farktan ikinci farkı oluştur ¦ Son iki birinci farktan ikinci farkı oluştur ¦ İkinci farklardan üçüncü bölünmüş farkı oluştur ¦ Kübik Newton polinomunda aranan x değerini yerine koy}}
> Kısmi toplamlar 2, 8, 1,333, 4,8: tek tek terimler büyük olsa da toplam düzgündür.

? klasik
e^x değerleri x = 0; 0,5; 1 için 1; 1,648721; 2,718282'dir. Karesel interpolasyonla e^0,25'i tahmin ediniz ve gerçek değer 1,284025 ile karşılaştırınız.
= f[x₁, x₀] = 0,648721/0,5 = 1,297443; f[x₂, x₁] = 1,069561/0,5 = 2,139121; f[x₂, x₁, x₀] = (2,139121 − 1,297443)/1 = 0,841679. f₂(0,25) = 1 + 1,297443·0,25 + 0,841679·0,25·(−0,25) = 1 + 0,324361 − 0,052605 = **1,271756**. Hata 0,012269 (%0,96). Puanlama: tablo 2, değerlendirme 2, karşılaştırma 1. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ Birinci farklardan ikinci bölünmüş farkı oluştur ¦ Katsayıları karesel Newton polinomuna yerleştirip değerlendir}}
> Hata formülü: e^ξ/6·|0,25·(−0,25)·(−0,75)| ≤ 2,718/6·0,0469 ≈ 0,0212 sınırı içindedir. {{neden: Üçüncü türevi aralık uç değeriyle sınırlayıp hata üst sınırını bul}}

? klasik
x = 1, 4, 6 (ln değerleri 0; 1,386294; 1,791759) ile kurulan karesel polinomun ln 2 tahmininin (0,565844) hatasını, ek nokta x₃ = 5 (ln 5 = 1,609438) kullanarak tahmin ediniz ve gerçek hatayla karşılaştırınız.
= f[x₃, x₂, x₁] = (0,182322 − 0,202733)/(5 − 4) = −0,020411; f[x₃, x₂, x₁, x₀] = (−0,020411 + 0,051873)/(5 − 1) = 0,0078655. R₂ ≈ 0,0078655·(2 − 1)(2 − 4)(2 − 6) = 0,0078655·8 = **0,062924**. Gerçek hata: 0,693147 − 0,565844 = **0,127303**. Tahmin hatanın mertebesini doğru vermiş, büyüklüğünü yaklaşık yarı olarak öngörmüştür. Puanlama: farklar 2, tahmin 2, karşılaştırma 1. {{neden: Ek noktayla yeni ikinci bölünmüş farkı oluştur ¦ Üçüncü bölünmüş farkı hata katsayısı olarak bul ¦ Üçüncü farkı düğüm farkları çarpımıyla çarpıp hatayı tahmin et ¦ Gerçek değerden karesel interpolasyon tahminini çıkar}}
> Tahmin edilen hata eklenince kübik sonuç 0,628769 elde edilir.

? klasik
log₁₀8 = 0,903090, log₁₀9 = 0,954243 ve log₁₀11 = 1,041393 değerlerinden karesel interpolasyonla log₁₀10'u tahmin ediniz.
= f[9, 8] = 0,051153; f[11, 9] = 0,087150/2 = 0,043575; f[11, 9, 8] = (0,043575 − 0,051153)/3 = −0,002526. f₂(10) = 0,903090 + 0,051153·2 − 0,002526·2·1 = 0,903090 + 0,102306 − 0,005052 = **1,000344**. Gerçek değer 1; hata 3,4×10⁻⁴. Puanlama: tablo 2, değerlendirme 2, karşılaştırma 1. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ Birinci farklardan ikinci bölünmüş farkı oluştur ¦ Katsayıları karesel Newton polinomunda yerine koy}}
> Doğrusal (8-9 arası ekstrapolasyon değil, 9-11 interpolasyonu) 0,997818 verirdi; karesel çok daha iyidir.

? klasik
e^x fonksiyonu [0, 1] aralığında h = 0,1 aralıklı tabloyla veriliyor. Doğrusal interpolasyonun en büyük hatasını sınırlayınız. Hatanın 10⁻⁶'nın altında kalması için h ne olmalıdır?
= |R₁| ≤ (h²/8)·max|f″| = (h²/8)·e¹. h = 0,1: 0,01·2,718282/8 ≈ **3,40×10⁻³**. 10⁻⁶ için h² ≤ 8×10⁻⁶/2,718282 ⇒ h ≤ √(2,943×10⁻⁶) ≈ **1,72×10⁻³**. Puanlama: sınır formülü 1, h = 0,1 hesabı 2, gereken h 2. {{neden: Aralıktaki en büyük ikinci türevi hata sınırına yaz ¦ Verilen adım boyunu hata sınırı formülüne yerleştir ¦ Hata sınırını hedef değerle sınırlayıp h²'yi yalnız bırak ¦ İki tarafın karekökünü alarak en büyük adım boyunu bul}}
> Doğrusal interpolasyonda hata h² ile azalır; h'yi 10 kat küçültmek hatayı 100 kat azaltır.

## zor

? coktan
x = 1, 2, 3, 4, 5 ve f = 1, 8, 27, 64, 125 verileri için dördüncü mertebe bölünmüş fark kaçtır?
- 1
- 6
* 0
- 24
- 0,25
> Veri x³'ten gelir; üçüncü farklar sabit (1), dördüncü fark 0'dır. n. derece polinomun (n + 1). bölünmüş farkı sıfırdır.

? coktan
f[x₀, …, xₙ] bölünmüş farkı ile f'nin türevi arasındaki ilişki hangisidir (ξ uygun bir nokta)?
- f[x₀, …, xₙ] = f⁽ⁿ⁾(ξ)
* f[x₀, …, xₙ] = f⁽ⁿ⁾(ξ)/n!
- f[x₀, …, xₙ] = f⁽ⁿ⁺¹⁾(ξ)/(n + 1)!
- f[x₀, …, xₙ] = n!·f⁽ⁿ⁾(ξ)
- f[x₀, …, xₙ] = f′(ξ)ⁿ
> Bu ilişki, x³ verisinde 3. farkın 3!/3! = 1 çıkmasını açıklar.

? coktan
Lagrange biçiminde, aynı düğümlerde (x₀, …, xₙ) farklı veri kümeleri (f değerleri) için tek bir x noktasında interpolasyon yapılacaktır. En verimli yaklaşım hangisidir?
- Her veri kümesi için bölünmüş farklar tablosunu yeniden kurmak
* Lᵢ(x) değerlerini bir kez hesaplayıp her veri kümesi için ΣLᵢfᵢ toplamını almak
- Her veri kümesi için Vandermonde sistemini çözmek
- Doğrusal interpolasyona geçmek
- Spline kullanmak
> Lᵢ(x) yalnızca düğümlere ve x'e bağlıdır; her yeni veri kümesi için yalnızca n + 1 çarpma ve toplama gerekir.

? coktan
f(x) = 1/x için x = 2; 2,5; 4 düğümleriyle karesel interpolasyon x = 3'te 0,325 vermektedir. Hata formülü R₂ = f‴(ξ)/3!·(x − x₀)(x − x₁)(x − x₂) ile hatanın işareti ve gerçek hata nedir?
- Pozitif; 0,0417
* Pozitif; 0,00833
- Negatif; −0,00833
- Negatif; −0,0417
- Sıfır
> f‴ = −6/x⁴ < 0 ve (1)(0,5)(−1) = −0,5 < 0 ⇒ R₂ > 0. Gerçek hata 1/3 − 0,325 = 0,00833. {{neden: Üçüncü türev ile düğüm farkları çarpımının işaretlerini belirle ¦ İki negatif çarpımdan işareti belirleyip gerçek değerden tahmini çıkar}}

? coktan
Dört düğümlü Newton tablosu kurulmuştur. Beşinci bir nokta eklendiğinde kaç yeni bölünmüş fark hesaplanmalıdır?
- 1
- 10
* 4
- 5
- 15
> Yeni satır için 1., 2., 3. ve 4. mertebe farkların birer tanesi (toplam 4) hesaplanır; f değeri zaten verilidir.

? dy
n. dereceden bir polinomdan alınmış n + 2 veri noktasının (n + 1). mertebe bölünmüş farkı sıfırdır.
= doğru
> f[x₀, …, xₙ₊₁] = f⁽ⁿ⁺¹⁾(ξ)/(n + 1)! ve n. derece polinomun (n + 1). türevi sıfırdır.

? dy
Ekstrapolasyonda interpolasyon polinomunun derecesini artırmak tahmini her zaman iyileştirir.
= yanlış
> Aralık dışında (x − x₀)…(x − xₙ) çarpımı hızla büyür; yüksek derece genellikle ekstrapolasyonu daha da kötüleştirir.

? klasik
İnterpolasyon hata formülünü kullanarak, eşit aralıklı doğrusal interpolasyonda |R₁| ≤ (h²/8)·max|f″| olduğunu gösteriniz.
= R₁(x) = f″(ξ)/2·(x − x₀)(x − x₁). g(x) = (x − x₀)(x − x₁) aralıkta negatif, en büyük mutlak değerini orta noktada x = x₀ + h/2'de alır: |g| = (h/2)(h/2) = h²/4. Dolayısıyla |R₁| ≤ max|f″|/2·h²/4 = **(h²/8)·max|f″|**. Puanlama: hata formülü 1, ekstremum bulma 3, sonuç 1. {{neden: Orta noktadaki en büyük çarpım değerini hata formülüne yerleştir}}
> g′(x) = 2x − x₀ − x₁ = 0 ⇒ x = (x₀ + x₁)/2. {{neden: Ekstremum için g(x) türevini sıfıra eşitle ¦ Denklemden kritik orta noktayı çek}}

? klasik
x = 1, 4, 6, 5 noktalarında ln x değerleri kullanılarak kübik Lagrange interpolasyonuyla ln 2'yi hesaplayınız. Lᵢ(2) değerlerini ayrı ayrı veriniz.
= L₀ = (2 − 4)(2 − 6)(2 − 5)/[(1 − 4)(1 − 6)(1 − 5)] = (−24)/(−60) = **0,4**. L₁ = (1)(−4)(−3)/[(3)(−2)(−1)] = 12/6 = **2**. L₂ = (1)(−2)(−3)/[(5)(2)(1)] = 6/10 = **0,6**. L₃ = (1)(−2)(−4)/[(4)(1)(−1)] = 8/(−4) = **−2**. ΣL = 1 ✓. f₃(2) = 0 + 2·1,386294 + 0,6·1,791759 − 2·1,609438 = **0,628769**. Gerçek hata %9,3. Puanlama: Lᵢ'ler 3, sonuç 1, kontrol 1. {{neden: Birinci düğüm için Lagrange taban polinomunu değerlendir ¦ İkinci düğüm için Lagrange taban polinomunu değerlendir ¦ Üçüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Dördüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Lagrange ağırlıklarının toplamının bire eşitliğini doğrula ¦ Taban polinomlarını ilgili fonksiyon değerleriyle çarpıp topla}}
> Newton biçimi aynı sonucu verir; negatif ağırlık (L₃ = −2) x'in bazı düğümlerden uzak olmasından kaynaklanır.

? klasik
f(x) = 1/x için x₀ = 2, x₁ = 2,5, x₂ = 4 düğümleriyle karesel interpolasyon yapınız; x = 3'teki değeri hesaplayıp hata formülüyle hata sınırlarını bulunuz ve gerçek hatayla karşılaştırınız.
= Farklar: (0,4 − 0,5)/0,5 = −0,2; (0,25 − 0,4)/1,5 = −0,1; (−0,1 + 0,2)/2 = 0,05. f₂(3) = 0,5 − 0,2·1 + 0,05·1·0,5 = **0,325**. Hata R₂ = f‴(ξ)/6·(1)(0,5)(−1), f‴ = −6/x⁴ ⇒ R₂ = (1/ξ⁴)·0,5. ξ ∈ [2, 4]: 0,5/256 ≈ 0,00195 ≤ R₂ ≤ 0,5/16 = 0,03125. Gerçek hata 1/3 − 0,325 = **0,00833**; sınırlar arasındadır. Puanlama: interpolasyon 2, sınırlar 2, karşılaştırma 1. {{neden: İlk iki nokta için birinci bölünmüş farkı al ¦ Son iki nokta için birinci bölünmüş farkı al ¦ Birinci farklardan ikinci bölünmüş farkı oluştur ¦ Karesel Newton polinomunda aranan x değerini yerine koy ¦ Karesel interpolasyon hata formülüne üçüncü türevi yaz ¦ ξ uç değerlerini yerleştirerek hata alt ve üst sınırlarını bul ¦ Gerçek değerle tahmin farkını bulup sınırlarla karşılaştır}}
> ξ bilinmediğinden hata ancak aralık olarak verilebilir.

? klasik
x = 1, 2, 3, 4, 5 ve f = 1, 8, 27, 64, 125 verisi için bölünmüş farklar tablosunu kurunuz ve f(2,5)'i hesaplayınız. Sonucu yorumlayınız.
= 1. farklar: 7, 19, 37, 61. 2. farklar: 6, 9, 12. 3. farklar: 1, 1. 4. fark: 0. f(2,5) = 1 + 7·1,5 + 6·1,5·0,5 + 1·1,5·0,5·(−0,5) + 0 = 1 + 10,5 + 4,5 − 0,375 = **15,625**. Veri x³'ten geldiği için 3. farklar sabit, 4. fark sıfırdır ve sonuç kesindir (2,5³ = 15,625). Puanlama: tablo 3, değer 1, yorum 1. {{neden: Bölünmüş farklar tablosunu kurup Newton polinomunu değerlendir}}
> Farkların sabitleştiği mertebe, verinin hangi derece polinomla iyi temsil edildiğini gösterir.

? klasik
Bir gazın yoğunluğu 300 K: 0,616; 400 K: 0,525; 500 K: 0,457 kg/m³'tür. Karesel interpolasyonla 350 K ve 450 K'deki yoğunlukları bulunuz ve doğrusal interpolasyondan farkı yorumlayınız.
= Farklar: −0,00091; −0,00068; (−0,00068 + 0,00091)/200 = 1,15×10⁻⁶. 350 K: 0,616 − 0,00091·50 + 1,15×10⁻⁶·50·(−50) = 0,5705 − 0,002875 = **0,567625**. 450 K: 0,616 − 0,00091·150 + 1,15×10⁻⁶·150·50 = 0,4795 + 0,008625 = **0,488125**. Doğrusal (komşu iki nokta): 350 K'de 0,5705; 450 K'de 0,491. Karesel düzeltme yaklaşık ±0,003'tür (%0,5); tablonun eğriliğini (yoğunluk-sıcaklık ilişkisinin doğrusal olmamasını) yansıtır. Puanlama: tablo 1, iki tahmin 2+1, yorum 1. {{neden: Birinci ve ikinci bölünmüş farkları sırayla çıkar ¦ Karesel Newton polinomunu ilk sıcaklık değerinde değerlendir ¦ Karesel Newton polinomunu ikinci sıcaklık değerinde değerlendir}}
> 450 K için doğrusal: 0,525 + (0,457 − 0,525)/100·50 = 0,491.

? klasik
(0, 0), (π/6; 0,5), (π/2; 1) noktalarından geçen karesel polinomla sin(π/4)'ü hesaplayınız. Hata formülüyle bir üst sınır bulup gerçek hatayla karşılaştırınız.
= Lagrange: L₀ = (π/4 − π/6)(π/4 − π/2)/[(0 − π/6)(0 − π/2)] = −0,25; L₁ = (π/4)(−π/4)/[(π/6)(−π/3)] = 1,125; L₂ = (π/4)(π/12)/[(π/2)(π/3)] = 0,125. f₂ = 1,125·0,5 + 0,125·1 = **0,6875**. Hata sınırı: |f‴| = |cos| ≤ 1 ⇒ |R₂| ≤ (1/6)·|π/4·π/12·(−π/4)| = (1/6)·0,16149 ≈ **0,0269**. Gerçek hata 0,707107 − 0,6875 = **0,0196** < 0,0269. Puanlama: Lᵢ 2, değer 1, sınır 1, karşılaştırma 1. {{neden: Birinci düğüm için Lagrange taban polinomunu değerlendir ¦ İkinci düğüm için Lagrange taban polinomunu değerlendir ¦ Üçüncü düğüm için Lagrange taban polinomunu değerlendir ¦ Taban polinomlarını ilgili sinüs değerleriyle çarpıp topla ¦ Üçüncü türevin mutlak değerini üstten sınırla ¦ Türev sınırını ve düğüm farklarını hata formülüne yerleştir ¦ Gerçek değerle tahmin farkını üst sınırla karşılaştır}}
> π/4·π/12·π/4 = π³/192 ≈ 0,16149. {{neden: Düğüm farklarının mutlak değer çarpımını sadeleştir}}

? klasik
İnterpolasyon polinomunu f değeri verilip x aranan (ters interpolasyon) problemlerde nasıl kullanabileceğinizi açıklayınız. 1/x tablosundan (x = 2; 2,5; 4) kurulan f₂(x) = 0,05x² − 0,425x + 1,15 için f₂(x) = 0,3'ü sağlayan x'i bulunuz.
= Yol 1: fₙ(x) = c denklemi kök bulma yöntemiyle çözülür. Yol 2: x ile f'nin rolleri değiştirilerek x = g(f) interpole edilir (f monoton ise). Hesap: 0,05x² − 0,425x + 0,85 = 0 ⇒ x² − 8,5x + 17 = 0 ⇒ x = [8,5 ± √(72,25 − 68)]/2 = (8,5 ± 2,0616)/2 ⇒ x = **3,2192** (aralık içindeki kök; diğeri 5,2808 aralık dışında). Gerçek 1/0,3 = 3,3333. Puanlama: açıklama 2, denklem 1, çözüm 2. {{neden: Polinomu hedef değere eşitleyip terimleri bir tarafta topla ¦ Baş katsayıya bölerek ikinci derece denklemi sadeleştir ¦ İkinci derece denklem kök formülünü uygula ¦ Veri aralığı içinde kalan kökü seç ¦ Karşılaştırma için fonksiyonun tersinden gerçek x değerini al}}
> Karesel modelin hatası ters interpolasyonda da sonuca yansır; aralık içi kök seçilmelidir.
