# 7. Hafta: Vize Tekrarı

## kolay

? coktan
Aşağıdaki sıralama algoritmalarından hangisinin en kötü durumu Θ(n log n) DEĞİLDİR?
- Merge sort
- Heapsort
* Quicksort
- Introsort
- Bağlı listede merge sort
> Quicksort un en kötü durumu Θ(n²) dir.

? coktan
T(n) = 4T(n/2) + n² bağıntısının çözümü nedir?
- Θ(n²)
* Θ(n² log n)
- Θ(n³)
- Θ(n log n)
- Θ(n⁴)
> n^(log₂ 4) = n² = f(n): Master 2. durum.

? coktan
Hangi fonksiyon Θ(n²) sınıfındadır?
- n log n
- 2ⁿ
* (n² + 1000n)/2
- n³
- √n
> Baskın terim n²/2.

? coktan
Kararlı ve en kötü durumda Θ(n log n) olan karşılaştırmalı sıralama hangisidir?
* Merge sort
- Quicksort
- Heapsort
- Seçmeli sıralama
- Kabuk (shell) sıralaması
> Heapsort kararlı değil, quicksort un en kötüsü Θ(n²).

? coktan
Sırasız bir dizide medyanı bulmanın en iyi en kötü durum karmaşıklığı nedir?
- Θ(n log n)
* Θ(n)
- Θ(log n)
- Θ(n²)
- Θ(1)
> Median of medians algoritması.

? dy
Θ(n log n) bir algoritma, her girdi boyutu için Θ(n²) bir algoritmadan daha hızlıdır.
= yanlış
> Asimptotik üstünlük büyük n içindir; küçük n de sabit çarpanlar baskın olabilir.

? dy
Heapsort yerinde (in-place) çalışır.
= doğru
> Heap dizinin kendisinde kurulur; O(1) ek alan.

? klasik
Bir problem için iki algoritma vardır: A, 100n log₂ n; B, n² adım yapar. Hangi n değerinden itibaren A daha hızlıdır? Yaklaşık olarak bulunuz ve yorumlayınız.
= 100n log₂ n < n² ⇔ 100 log₂ n < n. n = 1000: 100·9,97 ≈ 997 < 1000 → A daha hızlı. n = 900: 100·9,81 = 981 > 900 → B daha hızlı. Eşik yaklaşık n ≈ 1000 (996 civarı). Yorum: küçük girdilerde asimptotik olarak kötü B daha hızlıdır; n büyüdükçe A nın üstünlüğü artar (n = 10⁶ için A ≈ 2·10⁹, B = 10¹² adım). Puanlama: eşitsizliğin kurulması (3), eşik değerinin bulunması (4), yorum (3).
> Pratik sıralama gerçeklemeleri küçük alt dizilerde bu yüzden eklemeli sıralamaya geçer.

## orta

? coktan
Aşağıdaki fonksiyonun çalışma süresi nedir?
```
f(n): if n ≤ 1 return 1
      return f(n/2) + f(n/2)
```
* Θ(n)
- Θ(log n)
- Θ(n log n)
- Θ(n²)
- Θ(2ⁿ)
> T(n) = 2T(n/2) + Θ(1); Master 1. durum → Θ(n). Aynı çağrı iki kez yapıldığı için log n değil n olur.

? coktan
Aşağıdaki döngünün karmaşıklığı nedir?
```
for i = 1 to n:
    for j = 1 to n step i:
        işlem
```
- Θ(n)
* Θ(n log n)
- Θ(n²)
- Θ(n √n)
- Θ(log n)
> İç döngü n/i kez: n·Hₙ = Θ(n log n).

? coktan
n = 1.000.000 elemanlı bir diziyi sıralamak için en uygun seçim hangisidir? (anahtarlar 0..999 arası tam sayılar)
- Kabarcık sıralama
- Eklemeli sıralama
* Counting sort
- Seçmeli sıralama
- Rastgele pivotlu quickselect
> k = 1000 ≪ n; Θ(n + k) doğrusal zaman.

? coktan
Hangi ifade doğrudur?
- Quicksort her zaman merge sort tan yavaştır
* Merge sort en kötü durumda Θ(n log n) garantisi verir ama Θ(n) ek bellek kullanır
- Heapsort kararlıdır
- Counting sort her veri tipinde kullanılabilir
- Eklemeli sıralama en kötü durumda Θ(n log n) dir
> Bellek ve garanti arasında bir ödünleşim vardır.

? coktan
T(n) = T(n − 1) + log n bağıntısının çözümü nedir?
- Θ(log n)
- Θ(n)
* Θ(n log n)
- Θ(log² n)
- Θ(n²)
> Σ log i = log(n!) = Θ(n log n).

? dy
T(n) = 2T(n/4) + √n bağıntısının çözümü Θ(√n log n) dir.
= doğru
> n^(log₄ 2) = n^(1/2) = f(n): Master 2. durum.

? dy
Merge sort un özyineleme derinliği Θ(n) dir.
= yanlış
> Her seviyede boyut yarıya indiğinden derinlik Θ(log n) dir.

? klasik
Aşağıdaki bağıntıları çözünüz ve kullandığınız yöntemi belirtiniz: (a) T(n) = 3T(n/3) + n, (b) T(n) = T(n/2) + n, (c) T(n) = T(n − 2) + 1.
= (a) a = 3, b = 3, n^(log₃ 3) = n = f(n): Master 2. durum → Θ(n log n). (b) a = 1, b = 2, n^0 = 1, f(n) = n polinom olarak büyük; düzenlilik: f(n/2) = n/2 ≤ (1/2)n → 3. durum → Θ(n). (c) Master uygulanmaz; açılım: n/2 adım → Θ(n). Puanlama: (a) 3, (b) 4 (düzenlilik dahil), (c) 3.
> (b) bağıntısı quickselect in iyi durumuna karşılık gelir.

## zor

? coktan
Aşağıdaki algoritmanın karmaşıklığı nedir?
```
f(n): if n ≤ 1 return
      for i = 1 to n: işlem
      f(n/2); f(n/2); f(n/2)
```
- Θ(n log n)
* Θ(n^(log₂ 3))
- Θ(n²)
- Θ(n)
- Θ(3ⁿ)
> T(n) = 3T(n/2) + n → Master 1. durum.

? coktan
Sıralı bir dizide bir x değerinin kaç kez geçtiğini bulmanın en iyi karmaşıklığı nedir?
- Θ(n)
* Θ(log n)
- Θ(1)
- Θ(n log n)
- Θ(√n)
> İki ikili arama ile ilk ve son konum bulunur; fark + 1 cevaptır.

? coktan
Bir dizinin k-sıralı olduğu (her eleman doğru konumundan en fazla k uzakta) biliniyorsa, en hızlı karşılaştırmalı sıralama ne kadar sürer?
- Θ(n log n)
* Θ(n log k)
- Θ(nk)
- Θ(n)
- Θ(k log n)
> Boyutu k + 1 olan bir min-heap ile kayan pencere kullanılır.

? coktan
f(n) = n^(1 + 1/log n) için Θ ifadesi nedir?
- Θ(n log n)
* Θ(n)
- Θ(n²)
- Θ(n^1,5)
- Θ(log n)
> n^(1/log₂ n) = 2^(log₂ n / log₂ n) = 2; yani f(n) = 2n.

? coktan
Hangi bağıntının çözümü Θ(n log² n) dir?
- T(n) = 2T(n/2) + n
* T(n) = 2T(n/2) + n log n
- T(n) = 4T(n/2) + n
- T(n) = T(n/2) + n log n
- T(n) = 2T(n/2) + log n
> Her seviyede yaklaşık n log n iş ve log n seviye.

? dy
Karşılaştırmalı modelde, n elemanlı sırasız bir dizide x in olup olmadığını belirlemek için en kötü durumda Ω(n) karşılaştırma gerekir.
= doğru
> Kontrol edilmeyen bir eleman x olabilir; her eleman incelenmelidir.

? dy
Merge sort ve quicksort un ikisi de böl ve fethet algoritmasıdır, ancak merge sort işi bölme adımında, quicksort ise birleştirme adımında yapar.
= yanlış
> Tam tersi: quicksort işi bölümlemede (bölme), merge sort ise birleştirmede yapar.

? klasik
Sıralı ve farklı elemanlardan oluşan bir dizi bilinmeyen bir noktadan döndürülmüştür (ör. [15, 18, 2, 3, 6, 12]). En küçük elemanı O(log n) sürede bulan algoritmayı açıklayınız.
= İkili arama varyantı: sol = 0, sag = n − 1. A[sol] < A[sag] ise dizi döndürülmemiştir, A[sol] en küçüktür. Aksi halde orta hesaplanır: A[orta] > A[sag] ise minimum sağ yarıdadır (sol = orta + 1); değilse minimum orta dahil sol yarıdadır (sag = orta). sol == sag olunca A[sol] cevaptır. Örnek: [15,18,2,3,6,12]: orta = 2 (2), 2 ≤ 12 → sag = 2; orta = 1 (18), 18 > 2 → sol = 2 → cevap 2. Her adımda aralık yarıya iner: O(log n). Puanlama: karar kuralı (5), sonlanma (2), örnek (1), karmaşıklık (2).
> Elemanlar tekrar edebiliyorsa en kötü durumda O(n) gerekir.
