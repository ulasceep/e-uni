# 7. Hafta: Normal Dağılım

## kolay

? coktan
Z ~ N(0, 1) için P(Z < 1,5) yaklaşık kaçtır?
* 0,9332
- 0,8413
- 0,9772
- 0,0668
- 0,8664
> Tablodan Φ(1,5).

? coktan
X ~ N(50, 10²) ise P(X < 65) kaçtır?
- 0,8413
* 0,9332
- 0,0668
- 0,9772
- 0,6827
> z = 1,5. {{neden: Değeri ortalama ve standart sapmayla standartlaştır}}

? coktan
Normal dağılımda gözlemlerin yaklaşık yüzde kaçı μ ± 2σ aralığındadır?
- %68
- %90
* %95
- %99,7
- %50
> Ampirik kural.

? coktan
Φ(−z) aşağıdakilerden hangisine eşittir?
- −Φ(z)
- Φ(z) − 1
- 1/Φ(z)
* 1 − Φ(z)
- Φ(z)
> Simetri.

? coktan
X ~ N(μ, σ²) ise Z = (X − μ)/σ'nın dağılımı nedir?
- N(μ, 1)
- N(0, σ²)
- U(0, 1)
- N(1, 0)
* N(0, 1)
> Standartlaştırma.

? dy
Normal dağılımda ortalama, medyan ve mod birbirine eşittir.
= doğru
> Simetrik, tek tepeli dağılım.

? klasik
X ~ N(50, 10²) için (a) P(X < 65), (b) P(40 < X < 60), (c) P(X > 72), (d) P(X < 45) olasılıklarını bulunuz.
= (a) z = 1,5 ⇒ 0,9332. (b) Φ(1) − Φ(−1) = 0,8413 − 0,1587 = 0,6826. (c) z = 2,2 ⇒ 1 − 0,9861 = 0,0139. (d) z = −0,5 ⇒ 1 − 0,6915 = 0,3085. Puanlama: her şık 2,5. {{neden: Değeri ortalama ve standart sapmayla standartlaştır ¦ Standart normal tablodan birikimli olasılığı oku ¦ Uç noktaları standartlaştırıp tablo değerlerinin farkını al ¦ Verilen sınırı ortalama ve standart sapmayla standartlaştır ¦ Sağ kuyruk için tablo değerini birden çıkar ¦ Verilen sınırı ortalama ve standart sapmayla standartlaştır ¦ Normal dağılımın simetrisini kullanarak sol kuyruk olasılığını yaz}}
> Her soruda önce z = (x − μ)/σ hesaplanır, sonra tablo okunur.

? klasik
Standart normal Z için (a) P(Z > 1,96), (b) P(−1,2 < Z < 0,8), (c) P(|Z| < 2,58), (d) P(Z > c) = 0,05 olacak c'yi bulunuz.
= (a) 1 − 0,975 = 0,025. (b) Φ(0,8) − Φ(−1,2) = 0,7881 − 0,1151 = 0,6730. (c) 2·0,9951 − 1 = 0,9902 ≈ 0,99. (d) Φ(c) = 0,95 ⇒ c = 1,645. Puanlama: her şık 2,5. {{neden: Sağ kuyruk için standart normal tablo değerini birden çıkar ¦ Üst ve alt sınırların tablo değerlerinin farkını al ¦ Simetrik aralık olasılığı için normal dağılım simetrisini kullan ¦ Sağ kuyruk koşulunu birikimli olasılığa çevir ¦ Standart normal tablodan ters olasılık değerini oku}}
> 1,645; 1,96; 2,58 değerleri güven aralıklarında sürekli kullanılır.

? klasik
Ampullerin ömrü N(800, 40²) saattir. (a) 850 saatten fazla dayanma, (b) 750–850 saat arası dayanma olasılığını, (c) ampullerin %95'inin aştığı ömrü bulunuz.
= (a) z = 1,25 ⇒ 1 − 0,8944 = 0,1056. (b) Φ(1,25) − Φ(−1,25) = 2·0,8944 − 1 = 0,7888. (c) P(X > x) = 0,95 ⇒ z = −1,645 ⇒ x = 800 − 1,645·40 = 734,2 saat. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Verilen ömrü ortalama ve standart sapmayla standartlaştır ¦ Sağ kuyruk için tablo değerini birden çıkar ¦ Simetrik uç noktalar için tablo değerini kullan ¦ İstenen olasılık koşulunu yaz ¦ Sol kuyruk olasılığına karşılık gelen z değerini tablodan oku ¦ Standartlaştırma formülünü tersine çevirip x değerini çöz}}
> Ters problemde önce tablodan z bulunur, sonra x = μ + zσ.

? klasik
Bir sınavda notlar N(65, 12²). (a) En iyi %10'a giren öğrencinin en düşük notunu, (b) 50'nin altında kalanların oranını, (c) notların ortadaki %50'sinin sınırlarını (Q₁, Q₃) bulunuz.
= (a) z₀,₉₀ = 1,2816 ⇒ 65 + 1,2816·12 ≈ 80,4. (b) z = −1,25 ⇒ 0,1056. (c) z = ±0,6745 ⇒ 65 ± 8,09 ⇒ Q₁ ≈ 56,9, Q₃ ≈ 73,1. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Üst dilim için tablodan kritik z değerini oku ¦ Standartlaştırma formülünü tersine çevirerek nota dön ¦ Verilen notu standartlaştır ¦ Standart normal tablodan sol kuyruk olasılığını oku ¦ Ortadaki yarım dilimin simetrik z sınırlarını tablodan oku ¦ Standart sapmayla çarpıp ortalamaya ekle ve çıkar ¦ Alt ve üst çeyreklikleri yaz}}
> Normal dağılımda IQR ≈ 1,349σ.

? klasik
Civata çapları N(10; 0,02²) mm. Şartname 9,97–10,03 mm. (a) Şartnameye uyan civata oranını, (b) 10 000 civatada beklenen hurda sayısını bulunuz.
= (a) z = ±0,03/0,02 = ±1,5 ⇒ 2·0,9332 − 1 = 0,8664. (b) Hurda oranı 0,1336 ⇒ 10000·0,1336 ≈ 1336 civata. Puanlama: (a) 6, (b) 4. {{neden: Şartname sınırlarını standartlaştır ¦ Simetrik aralık olasılığını standart normal tablodan oku ¦ Uygun ürün oranını birden çıkar ¦ Toplam civata sayısını hurda oranıyla çarp}}
> Hurdayı azaltmak için σ küçültülmelidir (süreç iyileştirme).

? klasik
Bir paketleme makinesi paketleri N(μ, 5²) gram dolduruyor. Paketlerin yalnızca %2'si 500 g'ın altında kalsın isteniyor. μ ne olmalıdır?
= P(X < 500) = 0,02 ⇒ (500 − μ)/5 = z₀,₀₂ = −2,054 ⇒ μ = 500 + 2,054·5 ≈ 510,3 g. Puanlama: denklem 5, tablo 2, sonuç 3. {{neden: İstenen olasılık koşulunu yaz ¦ Sınırı standartlaştırıp tablodaki z değerine eşitle ¦ Denklemden μ ortalamasını çek}}
> Bilinmeyen parametre problemlerinde olasılık koşulu bir z denklemine dönüşür.

## orta

? coktan
X ~ N(70, 9) ve Y ~ N(80, 16) bağımsız ise X + Y'nin standart sapması kaçtır?
* 5
- 7
- 25
- 150
- 1
> √(9 + 16).

? coktan
X ~ N(70, 9) ve Y ~ N(80, 16) bağımsız ise Y − X'in varyansı kaçtır?
- 7
* 25
- 10
- −7
- 5
> Fark da varyansları toplar.

? coktan
B(100; 0,5) için P(X ≤ 55) normal yaklaşımla (süreklilik düzeltmeli) yaklaşık kaçtır?
- 0,8413
- 0,8849
* 0,8643
- 0,9332
- 0,7257
> Φ((55,5 − 50)/5) = Φ(1,1). {{neden: Süreklilik düzeltmesi ekleyip binom parametreleriyle standartlaştır}}

? coktan
Normal dağılımda IQR yaklaşık kaç σ'dır?
- 1
- 2
- 0,67
* 1,35
- 1,96
> Q₃ − Q₁ = 2·0,6745σ. {{neden: Üçüncü ve birinci çeyreklikler arasındaki z farkını σ ile çarp}}

? coktan
B(n, p) için normal yaklaşım hangi koşulda uygundur?
- n ≥ 5
- p = 0,5
- n ≤ 30
- np ≤ 1
* np ≥ 5 ve n(1 − p) ≥ 5
> Dağılım yeterince simetrik olmalıdır.

? dy
Bağımsız iki normal değişkenin farkının varyansı, varyanslarının farkına eşittir.
= yanlış
> Var(X − Y) = Var(X) + Var(Y). {{neden: Bağımsız değişkenlerin farkında da varyanslar toplanır}}

? klasik
X ~ N(70, 9), Y ~ N(80, 16) bağımsız. (a) P(X + Y > 160), (b) P(Y > X), (c) P(2X > Y + 55) olasılıklarını bulunuz.
= (a) X + Y ~ N(150, 25) ⇒ z = 2 ⇒ 0,0228. (b) Y − X ~ N(10, 25) ⇒ P(Y − X > 0) = 1 − Φ(−2) = 0,9772. (c) 2X − Y ~ N(140 − 80, 4·9 + 16) = N(60, 52) ⇒ P(2X − Y > 55) = 1 − Φ(−5/7,211) = Φ(0,693) ≈ 0,756. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Bağımsız normallerin toplamında ortalamaları ve varyansları topla ¦ Toplam dağılıma göre sınırı standartlaştır ¦ Sağ kuyruk olasılığını standart normal tablodan oku ¦ Ortalamaların farkını, varyansların toplamını al ¦ Sıfır sınırını standartlaştırıp sağ kuyruk olasılığını oku ¦ Doğrusal bileşimde ortalamaları bileştir, katsayı kareleriyle varyansları topla ¦ Sınırı standartlaştırıp simetriyle tablo değerini oku}}
> Var(aX + bY) = a²Var(X) + b²Var(Y) (bağımsız).

? klasik
Bir mil N(20,00; 0,01²) mm, ona takılacak delik N(20,03; 0,02²) mm çapındadır; bağımsız üretiliyorlar. Mil deliğe girebilmesi için boşluk C = D − M > 0 olmalıdır. Montaj başarı olasılığını bulunuz.
= C ~ N(0,03; 0,0001 + 0,0004) = N(0,03; 0,0005), σ ≈ 0,02236. P(C > 0) = 1 − Φ(−0,03/0,02236) = Φ(1,342) ≈ 0,910. Puanlama: dağılım 5, olasılık 5. {{neden: Bağımsız farkta ortalamaları çıkar, varyansları topla ve karekök al ¦ Sıfırı standartlaştırıp simetriyle standart normal tablodan oku}}
> Tolerans analizi: parçaların varyansları montajda toplanır.

? klasik
B(100; 0,5) için P(X ≤ 55)'i normal yaklaşımla süreklilik düzeltmesi yaparak ve yapmayarak hesaplayınız; kesin değer 0,8644 ile karşılaştırınız.
= μ = 50, σ = 5. Düzeltmeli: Φ((55,5 − 50)/5) = Φ(1,1) = 0,8643. Düzeltmesiz: Φ(1) = 0,8413. Kesin 0,8644 ⇒ süreklilik düzeltmesi hatayı 0,023'ten 0,0001'e indirir. Puanlama: μ/σ 2, iki yaklaşım 6, yorum 2. {{neden: Binom dağılımının ortalama ve standart sapma formüllerini uygula ¦ Üst sınıra süreklilik düzeltmesi ekleyip standartlaştır ¦ Süreklilik düzeltmesi olmadan sınırı standartlaştırıp tablodan oku ¦  ¦ }}
> Kesikli değer k, sürekli dağılımda [k − 0,5; k + 0,5] aralığıyla temsil edilir.

? klasik
Bir havayolu 185 koltuklu bir uçuşa 200 bilet satıyor; her yolcu bağımsız olarak 0,9 olasılıkla geliyor. Gelen yolcu sayısının koltuk sayısını aşma olasılığını normal yaklaşımla bulunuz.
= X ~ B(200; 0,9): μ = 180, σ = √18 ≈ 4,243. P(X > 185) = P(X ≥ 186) ≈ 1 − Φ((185,5 − 180)/4,243) = 1 − Φ(1,296) ≈ 0,0974 (kesin binom ≈ 0,093). Puanlama: parametreler 3, düzeltme 3, sonuç 4. {{neden: Binom parametrelerinden ortalama ve standart sapmayı yaz ¦ Süreklilik düzeltmesi uygulayıp sağ kuyruk olasılığını tablodan oku}}
> "> 185" kesikli olarak "≥ 186" demektir; düzeltilmiş sınır 185,5'tir.

? klasik
Bir sınavda notların %10'u 40'ın altında, %5'i 80'in üstündedir; notlar normal dağılımlı varsayılıyor. μ ve σ'yı bulunuz.
= (40 − μ)/σ = z₀,₁₀ = −1,2816; (80 − μ)/σ = z₀,₉₅ = 1,6449. Çıkarınca 40/σ = 2,9265 ⇒ σ ≈ 13,67; μ = 40 + 1,2816·13,67 ≈ 57,5. Puanlama: iki denklem 4, σ 3, μ 3. {{neden: Alt yüzdelik sınırını standartlaştırıp tablo değerine eşitle ¦ Üst yüzdelik sınırını standartlaştırıp tablo değerine eşitle ¦ İki denklemi taraf tarafa çıkararak μ bilinmeyenini yok et ¦ Denklemden σ değerini çek ¦ Bulunan σ değerini ilk denklemde yerine koyup μ değerini çöz}}
> İki yüzdelik bilgisi iki bilinmeyeni belirler.

? klasik
Her biri N(5; 0,2²) kg olan bağımsız 4 paket bir kutuya konuyor. Kutunun toplam ağırlığının 20,5 kg'ı aşma olasılığını bulunuz. Tek paketin 5,5 kg'ı aşma olasılığıyla karşılaştırınız.
= T ~ N(20; 4·0,04) = N(20; 0,16), σ_T = 0,4. P(T > 20,5) = 1 − Φ(1,25) = 0,1056. Tek paket: P(X > 5,5) = 1 − Φ(2,5) = 0,0062. Toplamın standart sapması 4 kat değil 2 kat (√4) artar. Puanlama: dağılım 4, iki olasılık 4, yorum 2. {{neden: Bağımsız dört paketin ortalamalarını ve varyanslarını topla ¦ Toplam ağırlık sınırını standartlaştırıp sağ kuyruk olasılığını oku ¦ Tek paket sınırını standartlaştırıp sağ kuyruk olasılığını oku}}
> T = 4X (aynı paketin 4 katı) ile karıştırılmamalı: o durumda σ = 0,8 olurdu.

## zor

? coktan
X ~ N(μ, σ²) için P(X > μ + 1,645σ) kaçtır?
* 0,05
- 0,10
- 0,025
- 0,01
- 0,95
> Tek kuyruk %5.

? coktan
Yüzde 10'u 40'ın altında, yüzde 5'i 80'in üstünde olan normal dağılımın ortalaması yaklaşık kaçtır?
- 55
* 57,5
- 60
- 62,5
- 52,4
> İki z denkleminin çözümü.

? coktan
B(400; 0,1) için P(30 ≤ X ≤ 50) normal yaklaşımla yaklaşık kaçtır?
- 0,82
- 0,86
* 0,92
- 0,95
- 0,99
> Φ(10,5/6) − Φ(−10,5/6) = 2Φ(1,75) − 1. {{neden: Süreklilik düzeltmesiyle sınırları standartlaştırıp simetriyi kullan}}

? coktan
X ~ N(0, σ²) ise E[|X|] nedir?
- 0
- σ
- σ²
* σ√(2/π)
- σ/2
> Yarım normal dağılımın ortalaması ≈ 0,798σ.

? coktan
X ~ N(10, 4) ise Y = 3 − 2X'in dağılımı nedir?
- N(−17, 8)
- N(17, 16)
- N(−17, −8)
- N(23, 16)
* N(−17, 16)
> E = 3 − 20, Var = 4·4. {{neden: Doğrusal dönüşümde ortalama aynen dönüşür, varyans katsayının karesiyle çarpılır}}

? dy
Bir rastgele değişkenin ortalaması μ ve varyansı σ² ise P(|X − μ| ≥ 2σ) ≤ 0,25 eşitsizliği her dağılım için doğrudur.
= doğru
> Chebyshev eşitsizliği: ≤ 1/k².

? klasik
Chebyshev eşitsizliği P(|X − μ| ≥ kσ) ≤ 1/k² ile normal dağılımı karşılaştırınız: k = 2 ve k = 3 için Chebyshev üst sınırlarını ve normal dağılım için gerçek olasılıkları yazınız. Chebyshev neden "kaba" bir sınırdır?
= k = 2: Chebyshev ≤ 0,25; normal 2(1 − 0,9772) = 0,0455. k = 3: Chebyshev ≤ 1/9 ≈ 0,111; normal 2(1 − 0,99865) = 0,0027. Chebyshev dağılım şekli hakkında hiçbir varsayım yapmaz (yalnızca μ ve σ); bu yüzden her dağılım için geçerli ama genellikle gerçek değerden çok büyüktür. Puanlama: dört değer 8, yorum 2. {{neden: Chebyshev eşitsizliğinde k değerini yerine koy ¦ Normal dağılımda iki kuyruk olasılığını tablodan oku ¦ Chebyshev eşitsizliğinde k değerini yerine koy ¦ Normal dağılımda iki kuyruk olasılığını tablodan oku}}
> Dağılım normalse çok daha keskin olasılıklar elde edilir.

? klasik
X ~ N(μ, σ²) ise Y = aX + b'nin de normal olduğunu ve Y ~ N(aμ + b, a²σ²) olduğunu, a > 0 için DF yoluyla gösteriniz. Bunun standartlaştırmayı nasıl haklı kıldığını açıklayınız.
= P(Y ≤ y) = P(X ≤ (y − b)/a) = Φ(((y − b)/a − μ)/σ) = Φ((y − (aμ + b))/(aσ)) ⇒ bu, N(aμ + b, (aσ)²)'nin DF'sidir. a = 1/σ, b = −μ/σ seçilirse Z = (X − μ)/σ ~ N(0, 1): her normal olasılık tek bir standart tablodan okunabilir. Puanlama: DF dönüşümü 6, sonuç 2, standartlaştırma yorumu 2. {{neden: Y yerine doğrusal ifadeyi yazıp X değişkenini standartlaştır ve düzenle ¦ }}
> a < 0 için benzer işlem 1 − Φ ile yapılır ve aynı sonucu verir.

? klasik
Bir kafede siparişin hazırlanma süresi N(4, 1²) dakika, kasada ödeme süresi bağımsız olarak N(1,5; 0,5²) dakikadır. (a) Toplam sürenin 7 dakikayı aşma olasılığını, (b) toplam sürenin %95'inin altında kaldığı süreyi bulunuz. (c) Hazırlanma süresinin ödeme süresinin 3 katından fazla olma olasılığını bulunuz.
= (a) T ~ N(5,5; 1,25), σ ≈ 1,118 ⇒ z = 1,342 ⇒ 1 − 0,9101 ≈ 0,090. (b) 5,5 + 1,645·1,118 ≈ 7,34 dakika. (c) H − 3Ö ~ N(4 − 4,5; 1 + 9·0,25) = N(−0,5; 3,25), σ ≈ 1,803 ⇒ P(> 0) = 1 − Φ(0,277) ≈ 0,391. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Bağımsız sürelerin ortalamalarını ve varyanslarını topla ¦ Toplam süre sınırını standartlaştır ¦ Sağ kuyruk için tablo değerini birden çıkar ¦ Doksan beşinci yüzdelik z değerini kullanarak süreye dön ¦ Doğrusal bileşimin ortalamasını ve varyansını bağımsızlıkla yaz ¦ Sıfır sınırını standartlaştırıp sağ kuyruk olasılığını oku}}
> Katsayılar varyansa karesiyle girer: 9·0,25 = 2,25.

? klasik
B(400; 0,1) için P(30 ≤ X ≤ 50)'yi süreklilik düzeltmeli normal yaklaşımla hesaplayınız ve kesin değer ≈ 0,9207 ile karşılaştırınız. Neden Poisson yaklaşımı burada daha az uygundur?
= μ = 40, σ = √36 = 6. P(29,5 ≤ X ≤ 50,5) ≈ Φ(10,5/6) − Φ(−10,5/6) = 2Φ(1,75) − 1 = 2·0,9599 − 1 = 0,9199. Kesin 0,9207; fark ≈ 0,001. Poisson(40) varyansı 40 olur (gerçek 36); p = 0,1 "küçük" sayılmaz, normal yaklaşım daha isabetlidir. Puanlama: parametreler 2, hesap 5, yorum 3. {{neden: Binom dağılımının ortalama ve standart sapma formüllerini uygula ¦ Süreklilik düzeltmesiyle sınırları standartlaştırıp simetriyle tablodan oku}}
> np ve n(1 − p) ikisi de büyükse normal yaklaşım tercih edilir.

? klasik
Bir süreçte ölçümler N(μ, σ²); şartname μ ± 0,05 mm. Ürünlerin %95'inin şartnameye uyması için σ en fazla ne olmalıdır? %99,73 (6σ süreç yeterliliği değil, ±3σ) için σ ne olmalıdır?
= %95: 1,96σ ≤ 0,05 ⇒ σ ≤ 0,0255 mm. %99,73: 3σ ≤ 0,05 ⇒ σ ≤ 0,0167 mm. Puanlama: %95 5, %99,73 5. {{neden: Merkezi olasılık için kritik z değerini toleransla ilişkilendir ¦ İlk eşitsizlikten σ değerini çekip ikinci eşitsizliği kur ¦ İkinci eşitsizlikten σ üst sınırını çek}}
> Süreç yeterlilik indeksi Cp = (ÜSL − ASL)/(6σ); Cp = 1 ikinci duruma karşılık gelir.

## kolay

? klasik
Normal dağılımın özelliklerini (şekil, simetri, parametrelerin anlamı, ampirik kural) yazınız. N(100, 15²) için %68, %95 ve %99,7'lik aralıkları veriniz.
= Çan biçimli, tek tepeli, μ etrafında simetrik; ortalama = medyan = mod = μ; σ yayılımı belirler (büküm noktaları μ ± σ); toplam alan 1, kuyruklar sonsuza uzanır. N(100, 15²): %68 → 85–115; %95 → 70–130; %99,7 → 55–145. Puanlama: özellikler 4, üç aralık 6.
> Ampirik kural hızlı tahmin içindir; kesin değerler z tablosundan alınır.

## orta

? klasik
X ~ N(100, 15²) için P(90 < X < 120) olasılığını ve X'in 99. yüzdeliğini bulunuz.
= z₁ = (90 − 100)/15 = −0,667, z₂ = (120 − 100)/15 = 1,333. Φ(1,333) − Φ(−0,667) ≈ 0,9088 − 0,2525 = 0,6563. 99. yüzdelik: z₀,₉₉ = 2,326 ⇒ 100 + 2,326·15 ≈ 134,9. Puanlama: z değerleri 3, olasılık 4, yüzdelik 3. {{neden: Aralığın iki uç noktasını standartlaştır ¦ Standart normal tablo değerlerinin farkını al ¦ Tablodan doksan dokuzuncu yüzdelik z değerini oku ¦ Standartlaştırma formülünü tersine çevirerek X değerine dön}}
> Tablo kesirli z için ara değerle (enterpolasyon) okunabilir.

? klasik
Bir çağrı merkezinde günlük çağrı sayısı B(n = 1500; p = 0,05) ile modelleniyor (μ = 75, σ ≈ 8,44). Normal yaklaşımla günde 90'dan fazla çağrı gelme olasılığını hesaplayınız; ek personel gerektirecek eşiği (%1 olasılıkla aşılan değer) bulunuz.
= σ = √(1500·0,05·0,95) = √71,25 ≈ 8,44. P(X > 90) = P(X ≥ 91) ≈ 1 − Φ((90,5 − 75)/8,44) = 1 − Φ(1,836) ≈ 0,033. Eşik: 75 + 2,326·8,44 ≈ 94,6 ⇒ yaklaşık 95 çağrı. Puanlama: σ 2, olasılık 4, eşik 4. {{neden: Binom standart sapma formülünü uygula ¦ Süreklilik düzeltmesi uygulayıp sağ kuyruk olasılığını tablodan oku ¦ Üst yüzde birlik z değeriyle eşik değerine dön ¦ Çağrı sayısı tam olduğundan yukarı yuvarla}}
> Kapasite planlamasında yüksek yüzdelikler kullanılır.
