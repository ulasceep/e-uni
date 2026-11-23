# 14. Hafta: Sıralama Algoritmaları

## kolay

? coktan
Kabarcık sıralamanın (bubble sort) en kötü durum karmaşıklığı nedir?
- O(n)
- O(n log n)
* O(n²)
- O(log n)
- O(n³)
> Her geçişte komşular karşılaştırılır; n geçiş ve her biri O(n): O(n²).

? coktan
Merge sort un en kötü durum karmaşıklığı nedir?
- O(n)
* O(n log n)
- O(n²)
- O(log n)
- O(n² log n)
> Dizi her seviyede ikiye bölünür (log n seviye) ve her seviyede birleştirme O(n) dir.

? coktan
Seçmeli sıralama (selection sort) her adımda ne yapar?
- Komşu elemanları karşılaştırıp değiştirir
* Sıralanmamış kısımdaki en küçük elemanı bulup başa koyar
- Elemanı sıralı kısımda doğru yere ekler
- Diziyi ikiye bölüp birleştirir
- Pivot etrafında bölümler
> Her adımda kalan kısmın minimumu seçilir.

? coktan
Hangisi böl ve fethet (divide and conquer) yaklaşımını kullanan bir sıralama algoritmasıdır?
- Kabarcık sıralama
- Seçmeli sıralama
- Eklemeli sıralama
* Merge sort
- Sayma sıralaması
> Merge sort diziyi böler, parçaları özyinelemeli sıralar ve birleştirir.

? coktan
Neredeyse sıralı bir dizi için hangisi en hızlı çalışır?
- Seçmeli sıralama
* Eklemeli sıralama (insertion sort)
- Heap sort
- Merge sort
- Rastgele pivotlu quick sort
> Eklemeli sıralama sıralı diziye yakın girdilerde O(n) e yaklaşır.

? dy
Kararlı (stable) bir sıralama algoritması eşit anahtarlı elemanların göreli sırasını korur.
= doğru
> Örneğin merge sort ve eklemeli sıralama kararlıdır.

? dy
Quick sort un en kötü durum karmaşıklığı O(n log n) dir.
= yanlış
> Pivot sürekli en küçük veya en büyük seçilirse bölümler dengesiz olur ve O(n²) e düşer.

? klasik
Eklemeli sıralama algoritmasını [5, 2, 4, 6, 1] dizisi üzerinde adım adım uygulayınız.
= Başlangıç [5, 2, 4, 6, 1]. i=1 (2): 5 sağa kayar → [2, 5, 4, 6, 1]. i=2 (4): 5 sağa kayar → [2, 4, 5, 6, 1]. i=3 (6): yerinde → [2, 4, 5, 6, 1]. i=4 (1): 6, 5, 4, 2 sağa kayar → [1, 2, 4, 5, 6]. Puanlama: her doğru adım 2 puan, sonuç 2 puan.
> Her adımda sol taraf sıralıdır; yeni eleman bu sıralı kısma uygun yere yerleştirilir.

## orta

? coktan
Merge sort un ek alan karmaşıklığı (dizi üzerinde, standart gerçekleme) nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Birleştirme sırasında geçici bir dizi gerekir.

? coktan
Quick sort un ortalama durum karmaşıklığı nedir?
- O(n)
* O(n log n)
- O(n²)
- O(log n)
- O(n log² n)
> Rastgele pivotla bölümler ortalamada dengelidir; beklenen derinlik O(log n) dir.

? coktan
[3, 8, 2, 5, 1, 4, 7, 6] dizisinde son eleman (6) pivot seçilerek Lomuto bölümlemesi yapılırsa pivot hangi indekse yerleşir? (0 tabanlı)
- 3
- 4
* 5
- 6
- 7
> Pivottan küçük elemanlar 3, 2, 5, 1, 4 (5 tane) olduğundan pivot 5. indekse yerleşir.

? coktan
Aşağıdaki sıralama algoritmalarından hangisi kararlı DEĞİLDİR?
- Merge sort
- Eklemeli sıralama
- Kabarcık sıralama
* Seçmeli sıralama (standart dizi gerçeklemesi)
- Sayma sıralaması
> Minimum ile baştaki eleman yer değiştirirken eşit elemanların sırası bozulabilir.

? coktan
Karşılaştırma tabanlı herhangi bir sıralama algoritmasının en kötü durumda yapması gereken karşılaştırma sayısının alt sınırı nedir?
- Ω(n)
* Ω(n log n)
- Ω(n²)
- Ω(log n)
- Ω(1)
> Karar ağacının n! yaprağı olmalıdır; yüksekliği log(n!) = Θ(n log n).

? dy
Sayma sıralaması (counting sort), anahtarlar 0..k aralığındaysa O(n + k) sürede çalışır ve karşılaştırma yapmaz.
= doğru
> Bu yüzden karşılaştırma tabanlı alt sınırdan etkilenmez; k = O(n) ise doğrusal zamandır.

? dy
Heap sort ve merge sort un ikisi de en kötü durumda O(n log n) dir, fakat yalnızca merge sort yerinde (O(1) ek alan) çalışır.
= yanlış
> Tam tersi: heap sort yerinde çalışır; merge sort dizide O(n) ek alan kullanır.

? klasik
Merge sort algoritmasını [38, 27, 43, 3, 9, 82, 10] dizisine uygulayınız; bölme ve birleştirme adımlarını gösteriniz.
= Bölme: [38, 27, 43, 3] ve [9, 82, 10] → [38, 27], [43, 3], [9, 82], [10] → tek elemanlılar. Birleştirme: [27, 38], [3, 43], [9, 82], [10] → [3, 27, 38, 43] ve [9, 10, 82] → [3, 9, 10, 27, 38, 43, 82]. Puanlama: bölme adımları (3), ara birleştirmeler (5), sonuç (2).
> Birleştirme iki sıralı diziyi iki işaretçiyle doğrusal zamanda birleştirir.

## zor

? coktan
Quick sort için en kötü durumu (O(n²)) pratikte önlemenin en yaygın yolu hangisidir?
- Her zaman ilk elemanı pivot seçmek
* Pivotu rastgele ya da "üçün medyanı" ile seçmek
- Diziyi önce ters çevirmek
- Özyinelemeyi kaldırmak
- Sadece küçük dizilerde kullanmak
> Rastgele pivotla en kötü durum belirli bir girdiyle tetiklenemez; beklenen süre O(n log n) olur.

? coktan
Quick sort ta çağrı yığını derinliğini en kötü durumda bile O(log n) ile sınırlamak için ne yapılır?
- Pivot hep ortadan seçilir
* Önce küçük bölüm özyinelemeyle işlenir, büyük bölüm için döngü (kuyruk çağrısı eleme) kullanılır
- İki özyinelemeli çağrı birlikte yapılır
- Merge sort a geçilir
- Dizi kopyalanır
> Her özyinelemeli çağrı en fazla yarı boyutta bir bölüme yapıldığından derinlik log n yi aşmaz.

? coktan
Radix sort (LSD), d basamaklı ve tabanı b olan n sayı için ne kadar sürer?
- O(n log n)
* O(d · (n + b))
- O(n · b^d)
- O(n²)
- O(d log n)
> Her basamak için kararlı bir sayma sıralaması O(n + b) sürer; d basamak vardır.

? coktan
n elemanlı sırasız bir dizide k. en küçük elemanı (ortalama durumda) bulan Quickselect algoritmasının beklenen karmaşıklığı nedir?
* O(n)
- O(n log n)
- O(k log n)
- O(n²)
- O(log n)
> Her adımda sadece bir bölümde devam edilir: n + n/2 + n/4 + … = O(n) beklenen.

? coktan
Eklemeli sıralamanın yaptığı yer değiştirme (kaydırma) sayısı, dizideki hangi büyüklüğe eşittir?
- Dizinin uzunluğuna
* Ters çift (inversion) sayısına: i < j ve a[i] > a[j] olan çiftler
- Dizideki en büyük elemana
- Benzersiz eleman sayısına
- log n e
> Her kaydırma tam olarak bir ters çifti düzeltir.

? dy
Merge sort bağlı listeler üzerinde O(1) ek alanla (özyineleme yığını hariç) uygulanabilir.
= doğru
> Bağlı listede birleştirme düğümleri yeniden bağlayarak yapılır; ek dizi gerekmez.

? dy
Eleman sayısı az olduğunda (ör. n ≤ 16) birçok pratik sıralama gerçeklemesi quick sort veya merge sort tan eklemeli sıralamaya geçer.
= doğru
> Küçük n için eklemeli sıralamanın düşük sabit maliyeti avantaj sağlar (ör. Timsort, introsort).

? klasik
Merge sort ile n elemanlı bir dizideki ters çift (inversion) sayısını O(n log n) sürede sayan algoritmayı açıklayınız.
= Merge sort a sayaç eklenir: ters çift sayısı = sol yarıdaki ters çiftler + sağ yarıdaki ters çiftler + iki yarı arasındaki ters çiftler. Birleştirme sırasında sağ yarıdan bir eleman (b) sonuca alındığında, sol yarıda henüz alınmamış kalan tüm elemanlar b den büyüktür; bu yüzden sayaca (sol yarıda kalan eleman sayısı) eklenir. Birleştirme hâlâ O(n) olduğu için T(n) = 2T(n/2) + O(n) = O(n log n). Örnek: [2, 4, 1, 3, 5] için ters çiftler (2,1), (4,1), (4,3): 3. Puanlama: bölme ve toplama mantığı (3), birleştirmede sayma kuralı (5), karmaşıklık (2).
> Kaba kuvvet çözümü tüm çiftleri kontrol eder ve O(n²) sürer.
