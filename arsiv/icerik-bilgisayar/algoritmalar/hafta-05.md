# 5. Hafta: Quicksort ve Seçme

## kolay

? coktan
Quicksort un temel adımı hangisidir?
- Diziyi ikiye bölüp birleştirmek
* Bir pivot seçip diziyi pivottan küçükler ve büyükler olarak bölümlemek
- En küçük elemanı seçip başa koymak
- Komşuları karşılaştırıp yer değiştirmek
- Heap oluşturmak
> Pivot bölümleme sonrası kesin yerine yerleşir.

? coktan
Quicksort un en kötü durum karmaşıklığı nedir?
- Θ(n)
- Θ(n log n)
* Θ(n²)
- Θ(log n)
- Θ(n³)
> Pivot sürekli en küçük veya en büyük seçilirse bölümler n − 1 ve 0 boyutlu olur.

? coktan
Son elemanı pivot seçen quicksort için hangi girdi en kötü durumu üretir?
* Zaten sıralı dizi
- Rastgele dizi
- Tüm elemanları farklı rastgele dizi
- Yarısı sıralı dizi
- Tek elemanlı dizi
> Her bölümleme dengesizdir: T(n) = T(n − 1) + Θ(n).

? coktan
Rastgeleleştirilmiş quicksort un beklenen çalışma süresi nedir?
- Θ(n²)
* Θ(n log n)
- Θ(n)
- Θ(log n)
- Θ(n² log n)
> Beklenen süre her girdi için geçerlidir.

? coktan
Quicksort yerinde (in-place) çalışır mı?
* Evet; ek dizi gerekmez, yalnızca özyineleme yığını kullanılır
- Hayır; Θ(n) ek dizi gerekir
- Yalnızca bağlı listelerde
- Yalnızca sıralı dizilerde
- Hayır; Θ(n²) bellek gerekir
> Ortalama yığın derinliği Θ(log n) dir.

? dy
Quicksort kararlı (stable) bir sıralama algoritmasıdır.
= yanlış
> Bölümleme sırasında uzak yer değiştirmeler eşit elemanların sırasını bozabilir.

? dy
Bölümleme işlemi Θ(n) sürede yapılır.
= doğru
> Her eleman pivotla bir kez karşılaştırılır.

? klasik
[7, 2, 1, 6, 8, 5, 3, 4] dizisine son eleman (4) pivot olacak şekilde Lomuto bölümlemesini uygulayınız; her adımı ve sonucu gösteriniz.
= i = −1. j = 0: 7 > 4. j = 1: 2 ≤ 4 → i = 0, takas(0,1) → [2, 7, 1, 6, 8, 5, 3, 4]. j = 2: 1 ≤ 4 → i = 1, takas(1,2) → [2, 1, 7, 6, 8, 5, 3, 4]. j = 3, 4, 5: 6, 8, 5 > 4. j = 6: 3 ≤ 4 → i = 2, takas(2,6) → [2, 1, 3, 6, 8, 5, 7, 4]. Son: takas(i+1 = 3, 7) → [2, 1, 3, 4, 8, 5, 7, 6]; pivot indeks 3 te. Puanlama: i ve j mantığı (4), ara adımlar (4), son durum (2).
> Pivotun solundakiler ≤ 4, sağındakiler > 4 tür.

## orta

? coktan
Quicksort her bölümlemede diziyi 1/10 ve 9/10 oranında bölerse karmaşıklık nedir?
- Θ(n²)
* Θ(n log n)
- Θ(n)
- Θ(n log² n)
- Θ(n^1,5)
> Sabit oranlı her bölme log derinlik verir: log_(10/9) n seviye, her seviye ≤ n iş.

? coktan
Quickselect (k. en küçük elemanı bulma) algoritmasının beklenen karmaşıklığı nedir?
* Θ(n)
- Θ(n log n)
- Θ(k log n)
- Θ(n²)
- Θ(log n)
> Yalnızca bir bölümde devam edildiği için beklenen n + n/2 + … = O(n).

? coktan
Hoare bölümlemesinin Lomuto ya göre avantajı nedir?
- Pivotu her zaman ortaya yerleştirir
* Ortalamada daha az yer değiştirme yapar ve eşit elemanlarda daha dengeli bölebilir
- Kararlıdır
- Ek bellek kullanır
- Daha az karşılaştırma garanti eder
> Lomuto tüm elemanları eşit dizide Θ(n²) e düşer; Hoare dengeli böler.

? coktan
Üçün medyanı (median-of-three) pivot seçiminin amacı nedir?
- En kötü durumu tamamen ortadan kaldırmak
* İlk, orta ve son elemanın medyanını pivot seçerek sıralı/ters sıralı girdilerde dengesiz bölmeyi önlemek
- Kararlılık sağlamak
- Bellek kullanımını azaltmak
- Paralel çalıştırmak
> Kötü durum hâlâ mümkündür ama yaygın girdilerde oluşmaz.

? coktan
Quicksort ta tüm elemanlar eşitse ve Lomuto bölümlemesi kullanılırsa karmaşıklık nedir?
- Θ(n)
- Θ(n log n)
* Θ(n²)
- Θ(log n)
- Θ(1)
> Tüm elemanlar ≤ pivot olduğundan bölüm hep n − 1, 0 olur. Üç yollu bölümleme bunu Θ(n) e indirir.

? dy
Median of medians (BFPRT) algoritması k. en küçük elemanı en kötü durumda Θ(n) sürede bulur.
= doğru
> Elemanlar 5 li gruplara ayrılır; medyanların medyanı iyi bir pivot garantiler.

? dy
Rastgele pivot seçimi, quicksort un en kötü durum karmaşıklığını Θ(n log n) e indirir.
= yanlış
> En kötü durum hâlâ Θ(n²) dir; ancak beklenen süre her girdi için Θ(n log n) olur.

? klasik
Quicksort un en kötü durum bağıntısını yazıp çözünüz. Ardından her bölümlemenin tam ortadan böldüğü en iyi durum bağıntısını yazıp çözünüz.
= En kötü: T(n) = T(n − 1) + T(0) + Θ(n) = T(n − 1) + Θ(n) ⇒ T(n) = Θ(n + (n − 1) + … + 1) = Θ(n²). En iyi: T(n) = 2T(n/2) + Θ(n) ⇒ Master 2. durum, T(n) = Θ(n log n). Puanlama: en kötü bağıntı ve çözüm (5), en iyi bağıntı ve çözüm (5).
> Ortalama durum en iyiye çok yakındır: yaklaşık 1,39 n log₂ n karşılaştırma.

## zor

? coktan
Rastgeleleştirilmiş quicksort ta i. ve j. en küçük elemanların (i < j) karşılaştırılma olasılığı nedir?
- 1/n
* 2/(j − i + 1)
- 1/(j − i)
- 1/2
- 2/n
> Karşılaştırılmaları için zᵢ..zⱼ arasından ilk seçilen pivotun zᵢ veya zⱼ olması gerekir.

? coktan
Önceki sonuçtan rastgele quicksort un beklenen karşılaştırma sayısı nasıl bulunur?
* Σᵢ Σⱼ>ᵢ 2/(j − i + 1) = O(n log n) (harmonik toplam)
- n²/2
- n log n / 2 kesin olarak
- 2n
- Hesaplanamaz
> Toplam, yaklaşık 2n ln n ≈ 1,39 n log₂ n dir.

? coktan
Median of medians algoritmasında elemanlar 5 yerine 3 lü gruplara ayrılırsa ne olur?
- Daha hızlı, yine Θ(n)
* Doğrusal zaman garantisi kaybolur; bağıntı T(n) = T(n/3) + T(2n/3) + Θ(n) = Θ(n log n) olur
- Θ(n²) olur
- Algoritma yanlış sonuç verir
- Fark olmaz
> 5 li gruplarda alt problemlerin toplam oranı 1/5 + 7/10 < 1 dir; 3 lü gruplarda 1/3 + 2/3 = 1 olur.

? coktan
Quicksort un özyineleme yığın derinliğini en kötü durumda O(log n) ile sınırlamak için ne yapılır?
- Pivot hep ortadan seçilir
* Küçük bölüm özyinelemeyle, büyük bölüm döngüyle (kuyruk çağrısı elemesi) işlenir
- İki bölüm de döngüyle işlenir
- Merge sort a geçilir
- Rastgele pivot seçilir
> Her özyinelemeli çağrı en fazla yarı boyutlu bir bölüme yapılır.

? coktan
Introsort (C++ std::sort) nasıl çalışır?
- Yalnızca merge sort kullanır
* Quicksort ile başlar; özyineleme derinliği 2 log n yi aşarsa heapsort a geçer, küçük parçalarda eklemeli sıralama kullanır
- Yalnızca heapsort kullanır
- Radix sort tır
- Rastgele algoritma seçer
> Böylece en kötü durum Θ(n log n) garanti edilir.

? dy
Quickselect in en kötü durumu Θ(n²) dir.
= doğru
> Pivot sürekli en uç eleman seçilirse her adımda yalnızca bir eleman elenir.

? dy
Üç yollu bölümleme (Dutch national flag) çok sayıda tekrarlı eleman içeren dizilerde quicksort u hızlandırır.
= doğru
> Pivota eşit elemanlar ortada toplanır ve tekrar özyinelemeye girmez.

? klasik
[3, 6, 2, 8, 5, 1, 9, 7, 4] dizisinde 4. en küçük elemanı quickselect ile bulunuz (her adımda son elemanı pivot alarak Lomuto bölümlemesi kullanınız).
= Pivot 4: ≤ 4 olanlar 3, 2, 1 → bölümleme sonrası [3, 2, 1, 4, 5, 6, 9, 7, 8] (sağ taraf düzeni değişebilir), pivot indeks 3 (0 tabanlı). Aranan 4. en küçük, 0 tabanlı indeks 3 tür; pivot indeksi 3 = aranan indeks → cevap 4. Puanlama: doğru bölümleme ve pivot konumu (5), indeks karşılaştırması (3), sonuç (2).
> Pivot hedef indeksin solunda kalsaydı yalnızca sağ bölümde devam edilirdi.
