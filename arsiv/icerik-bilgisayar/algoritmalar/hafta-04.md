# 4. Hafta: Böl ve Fethet

## kolay

? coktan
Böl ve fethet yaklaşımının üç adımı hangisidir?
* Böl, fethet (özyinelemeli çöz), birleştir
- Sırala, ara, yazdır
- Başlat, koru, sonlandır
- Seç, sil, ekle
- Oku, işle, yaz
> Problem alt problemlere bölünür, alt problemler çözülür, sonuçlar birleştirilir.

? coktan
Merge sort un birleştirme (merge) adımının karmaşıklığı nedir?
- Θ(1)
- Θ(log n)
* Θ(n)
- Θ(n log n)
- Θ(n²)
> İki sıralı yarı iki işaretçiyle doğrusal zamanda birleştirilir.

? coktan
Merge sort un ek bellek gereksinimi (dizi gerçeklemesi) nedir?
- Θ(1)
- Θ(log n)
* Θ(n)
- Θ(n log n)
- Θ(n²)
> Birleştirme için geçici dizi kullanılır.

? coktan
İkili arama hangi yaklaşımın bir örneğidir?
- Dinamik programlama
* Böl ve fethet (azalt ve fethet)
- Açgözlü
- Kaba kuvvet
- Geri izleme
> Her adımda problem yarı boyutlu tek bir alt probleme indirgenir.

? coktan
Karatsuba algoritması hangi problemi çözer?
- Sıralama
* Büyük tam sayıların çarpımı
- En kısa yol
- Matris tersi
- Arama
> n basamaklı iki sayıyı Θ(n^1,585) sürede çarpar.

? dy
Merge sort un en iyi, ortalama ve en kötü durum karmaşıklığı Θ(n log n) dir.
= doğru
> Bölme her zaman dengeli olduğundan girdi düzeninden etkilenmez.

? dy
Strassen algoritması iki n×n matrisi Θ(n³) ten daha hızlı çarpar.
= doğru
> 8 yerine 7 alt çarpma ile Θ(n^2,81).

? klasik
En büyük toplamlı alt dizi (maximum subarray) problemi için böl ve fethet algoritmasını açıklayınız ve karmaşıklığını bağıntı kurarak bulunuz.
= Dizi ortadan ikiye bölünür. En büyük alt dizi üç yerden birindedir: tamamen sol yarıda (özyinelemeli), tamamen sağ yarıda (özyinelemeli) veya ortayı kesen alt dizi. Ortayı kesen için ortadan sola doğru en büyük sonek toplamı ve ortadan sağa doğru en büyük önek toplamı doğrusal zamanda bulunup toplanır. Üçünün en büyüğü döndürülür. T(n) = 2T(n/2) + Θ(n) = Θ(n log n). Puanlama: üç durum (4), ortayı kesen kısmın Θ(n) hesabı (3), bağıntı ve çözüm (3).
> Kadane algoritması aynı problemi Θ(n) sürede çözer.

## orta

? coktan
[38, 27, 43, 3] dizisine merge sort uygulandığında son birleştirmeden önceki iki yarı nedir?
- [38, 27] ve [43, 3]
* [27, 38] ve [3, 43]
- [3, 27] ve [38, 43]
- [27, 43] ve [3, 38]
- [3, 38] ve [27, 43]
> Her yarı özyinelemeli olarak sıralanmıştır.

? coktan
Uzunlukları m ve n olan iki sıralı diziyi birleştirmede en kötü durumda kaç karşılaştırma yapılır?
- m · n
* m + n − 1
- max(m, n)
- m + n + 1
- log(m + n)
> Her karşılaştırma bir elemanı çıktıya yazar; son eleman karşılaştırmasız yazılır.

? coktan
Karatsuba nın temel fikri hangisidir?
- Sayıları ikili sisteme çevirmek
* (a·10^m + b)(c·10^m + d) çarpımında ac, bd ve (a + b)(c + d) olmak üzere yalnızca 3 çarpma yapmak
- Sayıları sıralamak
- Çarpmayı toplamaya çevirmek
- FFT kullanmak
> ad + bc = (a + b)(c + d) − ac − bd.

? coktan
[−2, 1, −3, 4, −1, 2, 1, −5, 4] dizisinin en büyük toplamlı alt dizisinin toplamı nedir?
- 4
- 5
* 6
- 7
- 3
> [4, −1, 2, 1] = 6.

? coktan
Bir dizideki ters çift sayısını merge sort üzerinden saymanın karmaşıklığı nedir?
- Θ(n²)
* Θ(n log n)
- Θ(n)
- Θ(log n)
- Θ(n² log n)
> Birleştirme sırasında sağdan eleman alındığında soldaki kalan eleman sayısı eklenir.

? dy
Merge sort kararlı (stable) bir sıralama algoritmasıdır.
= doğru
> Eşit elemanlarda soldaki önce alınırsa (≤) göreli sıra korunur.

? dy
Böl ve fethet algoritmalarında alt problemlerin örtüşmesi verimliliği artırır.
= yanlış
> Örtüşen alt problemler tekrar tekrar çözülür; bu durumda dinamik programlama daha uygundur.

? klasik
n boyutlu sıralı bir dizide, A[i] = i koşulunu sağlayan bir indeks (sabit nokta) bulan O(log n) algoritmayı açıklayınız (elemanlar farklı tam sayılardır).
= İkili arama: orta = (sol + sag)/2. A[orta] = orta ise bulundu. A[orta] > orta ise sabit nokta sağda olamaz: elemanlar farklı tam sayılar olduğundan A[j] ≥ A[orta] + (j − orta) > j her j > orta için; sag = orta − 1. A[orta] < orta ise benzer şekilde sola bakılmaz, sol = orta + 1. T(n) = T(n/2) + O(1) = O(log n). Puanlama: ikili arama yapısı (4), yön kararının gerekçesi (4), karmaşıklık (2).
> Farklılık koşulu kaldırılırsa (tekrar eden değerler) en kötü durumda O(n) gerekir.

## zor

? coktan
Strassen algoritmasında iki 2×2 blok matrisin çarpımı için kaç blok çarpma kullanılır?
- 8
* 7
- 6
- 4
- 9
> 7 çarpma ve 18 toplama/çıkarma.

? coktan
En yakın nokta çifti (closest pair) probleminin böl ve fethet çözümünün karmaşıklığı nedir?
- Θ(n²)
* Θ(n log n)
- Θ(n)
- Θ(n log² n) dan daha iyi yapılamaz
- Θ(log n)
> Noktalar önceden sıralanır; şerit içinde her nokta en fazla sabit sayıda komşuyla karşılaştırılır.

? coktan
Merge sort ta özyineleme küçük alt dizilerde (ör. n ≤ 16) eklemeli sıralamaya geçerek optimize edilirse asimptotik karmaşıklık ne olur?
* Değişmez: Θ(n log n)
- Θ(n)
- Θ(n²)
- Θ(n log log n)
- Θ(n²/16)
> Yalnızca sabit çarpan iyileşir; k boyutlu n/k parça için Θ(nk + n log(n/k)), k sabit.

? coktan
İki sıralı dizinin (her biri n elemanlı) birleşiminin medyanı hangi karmaşıklıkta bulunabilir?
- Θ(n)
- Θ(n log n)
* Θ(log n)
- Θ(1)
- Θ(n²)
> Her adımda iki dizinin medyanları karşılaştırılıp yarıları elenir.

? coktan
n bitlik iki sayıyı çarparken, sayıları 3 parçaya bölen Toom-3 algoritması 9 yerine 5 çarpma yaparsa karmaşıklığı nedir?
- Θ(n^1,585)
* Θ(n^(log₃ 5)) ≈ Θ(n^1,465)
- Θ(n²)
- Θ(n log n)
- Θ(n^(5/3))
> T(n) = 5T(n/3) + Θ(n).

? dy
Böl ve fethet algoritması her zaman alt problemleri eşit boyutta bölmek zorundadır.
= yanlış
> Örneğin quicksort dengesiz bölebilir; T(n/3) + T(2n/3) gibi dengesiz bölmeler de geçerlidir.

? dy
Merge sort, bağlı liste üzerinde ek dizi kullanmadan uygulanabilir.
= doğru
> Bağlı listede birleştirme işaretçilerle yapılır.

? klasik
Bir dizide çoğunluk elemanı (n/2 den fazla kez geçen eleman) varsa bulan böl ve fethet algoritmasını tasarlayınız ve karmaşıklığını bulunuz.
= Dizi ikiye bölünür; her yarının çoğunluk adayı özyinelemeli bulunur. Tüm dizinin çoğunluk elemanı varsa, yarılardan en az birinin çoğunluk elemanıdır (her iki yarıda da ≤ yarı kez geçseydi toplamda ≤ n/2 olurdu). Birleştirmede iki adayın tüm aralıktaki tekrar sayıları O(n) sürede sayılır ve > n/2 olan döndürülür. T(n) = 2T(n/2) + Θ(n) = Θ(n log n). Puanlama: bölme ve aday mantığı (3), doğruluk gerekçesi (3), birleştirme (2), karmaşıklık (2).
> Boyer-Moore oylama algoritması aynı problemi Θ(n) zaman ve O(1) alanla çözer.
