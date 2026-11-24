# 8. Hafta: Dinamik Programlama I

## kolay

? coktan
Dinamik programlamanın (DP) uygulanabilmesi için problemde hangi iki özellik bulunmalıdır?
- Açgözlü seçim ve sıralılık
* Örtüşen alt problemler ve optimal alt yapı
- Böl ve fethet ve rastgelelik
- Doğrusallık ve simetri
- Sonlu durum ve kararlılık
> Optimal çözüm alt problemlerin optimal çözümlerinden oluşur ve aynı alt problemler tekrar tekrar ortaya çıkar.

? coktan
Memoization nedir?
* Özyinelemeli çözümde hesaplanan alt problem sonuçlarını saklayıp tekrar hesaplamamak
- Tabloyu aşağıdan yukarı doldurmak
- Sonuçları silmek
- Rastgele örnekleme
- Problemi sıralamak
> Yukarıdan aşağı (top-down) DP dir.

? coktan
Naif özyinelemeli Fibonacci ile DP Fibonacci nin karmaşıklıkları nedir?
- İkisi de Θ(n)
* Üstel ve Θ(n)
- Θ(n²) ve Θ(n)
- Θ(n) ve Θ(log n)
- Üstel ve üstel
> DP her alt problemi bir kez çözer.

? coktan
Aşağıdan yukarı (bottom-up) DP yaklaşımında ne yapılır?
- Problem özyinelemeyle en büyükten başlanarak çözülür
* Tablo en küçük alt problemlerden başlanarak sırayla doldurulur
- Yalnızca son sonuç saklanır
- Rastgele alt problemler çözülür
- Alt problemler sıralanır
> Özyineleme kullanılmaz; her hücre bağımlı olduğu hücrelerden sonra hesaplanır.

? coktan
1, 3, 4 TL lik madeni paralarla 6 TL yi en az kaç parayla ödersiniz?
- 3
* 2
- 4
- 1
- 6
> 3 + 3 = 6. Açgözlü yöntem 4 + 1 + 1 (3 para) verirdi.

? dy
Her DP problemi açgözlü (greedy) bir algoritmayla da optimal çözülebilir.
= yanlış
> Örneğin {1, 3, 4} madeni paralarla 6 TL problemi açgözlü yöntemle optimal çözülemez.

? dy
DP de çözümün kendisini (sadece değerini değil) elde etmek için genellikle seçimler ayrı bir tabloda saklanıp geri izlenir.
= doğru
> Örneğin çubuk kesmede hangi ilk parçanın seçildiği saklanır.

? klasik
Bir merdivenin n basamağı 1, 2 veya 3 basamak atlanarak çıkılabiliyor. Farklı çıkış yollarının sayısını veren DP bağıntısını kurunuz ve n = 5 için tablo doldurarak hesaplayınız.
= Y(n) = Y(n − 1) + Y(n − 2) + Y(n − 3), Y(0) = 1, Y(<0) = 0. Tablo: Y(0) = 1, Y(1) = 1, Y(2) = 2, Y(3) = 4, Y(4) = 7, Y(5) = 13. Puanlama: son adıma göre bağıntı (4), başlangıç değerleri (2), tablo ve sonuç (4).
> Θ(n) zaman ve yalnızca son üç değeri tutarak Θ(1) alan yeterlidir.

## orta

? coktan
Çubuk kesme probleminde fiyatlar p = [1, 5, 8, 9] (uzunluk 1..4) ise 4 uzunluğundaki çubuğun en yüksek geliri nedir?
- 9
* 10
- 8
- 11
- 4
> 2 + 2 kesimi: 5 + 5 = 10.

? coktan
Çubuk kesme probleminin DP çözümünün karmaşıklığı nedir?
- Θ(n)
* Θ(n²)
- Θ(2ⁿ)
- Θ(n log n)
- Θ(n³)
> Her uzunluk j için j olası ilk parça denenir: Σ j = Θ(n²).

? coktan
Madeni para değişimi (en az para) için DP bağıntısı hangisidir? (D: para değerleri)
* M(x) = 1 + min_{d ∈ D, d ≤ x} M(x − d), M(0) = 0
- M(x) = M(x − 1) + 1
- M(x) = max_{d} M(x − d)
- M(x) = Σ_{d} M(x − d)
- M(x) = x / max(D)
> Her olası son para denenir.

? coktan
1, 2 ve 5 TL lik madeni paralarla 5 TL kaç farklı şekilde ödenebilir? (sıra önemsiz)
- 3
* 4
- 5
- 6
- 2
> {5}, {2,2,1}, {2,1,1,1}, {1,1,1,1,1}.

? coktan
DP de memoization ile tablo yönteminin (bottom-up) farkı hangisidir?
- Memoization her zaman daha hızlıdır
* Memoization yalnızca gerekli alt problemleri çözer ama özyineleme maliyeti vardır; tablo yöntemi tüm alt problemleri sırayla çözer
- Tablo yöntemi özyineleme kullanır
- Memoization Θ(1) bellek kullanır
- Aralarında karmaşıklık farkı her zaman vardır
> Asimptotik karmaşıklık genellikle aynıdır.

? dy
Fibonacci sayısını Θ(n) zaman ve Θ(1) ek bellekle hesaplamak mümkündür.
= doğru
> Yalnızca son iki değer saklanır.

? dy
Madeni para problemi tüm para sistemlerinde açgözlü yöntemle optimal çözülür.
= yanlış
> Yalnızca "kanonik" sistemlerde (ör. 1, 5, 10, 25) optimaldir.

? klasik
p = [1, 5, 8, 9, 10] fiyatlarıyla (uzunluk 1..5) çubuk kesme problemi için r(0..5) tablosunu doldurunuz ve 5 uzunluğu için optimal kesimi bulunuz.
= r(j) = max_{1≤i≤j} (p_i + r(j − i)). r(0) = 0. r(1) = 1. r(2) = max(1 + 1, 5) = 5. r(3) = max(1 + 5, 5 + 1, 8) = 8. r(4) = max(1 + 8, 5 + 5, 8 + 1, 9) = 10. r(5) = max(1 + 10, 5 + 8, 8 + 5, 9 + 1, 10) = 13. Optimal kesim: 2 + 3 (5 + 8 = 13). Puanlama: bağıntı (3), tablo değerleri (5), kesimin geri izlenmesi (2).
> Seçimler s(j) dizisinde tutulursa kesim s(5) = 2, s(3) = 3 ile geri izlenir.

## zor

? coktan
En uzun artan alt dizinin (LIS) uzunluğunu bulan klasik DP nin karmaşıklığı nedir ve daha iyisi mümkün müdür?
- Θ(n), daha iyisi yok
* Θ(n²); sabır sıralaması (ikili aramalı) yöntemiyle Θ(n log n) mümkündür
- Θ(2ⁿ), daha iyisi yok
- Θ(n log n), daha iyisi Θ(n)
- Θ(n³)
> Her uzunluk için en küçük son eleman tutulup ikili arama ile güncellenir.

? coktan
[10, 9, 2, 5, 3, 7, 101, 18] dizisinin en uzun artan alt dizisinin uzunluğu nedir?
- 3
* 4
- 5
- 6
- 2
> Örneğin 2, 3, 7, 18.

? coktan
n×m bir ızgarada sol üstten sağ alta yalnızca sağa ve aşağı hareketle kaç farklı yol vardır?
- n·m
* C(n + m − 2, n − 1)
- 2^(n+m)
- (n + m)!
- n + m
> Toplam n + m − 2 hamlenin n − 1 i aşağıdır; DP ile de Y(i,j) = Y(i−1,j) + Y(i,j−1) bulunur.

? coktan
Memoization ile çözülen bir DP de alt problem sayısı S ve her alt problemin çözümü (alt çağrılar hariç) O(t) ise toplam süre nedir?
- O(S + t)
* O(S·t)
- O(S^t)
- O(t)
- O(S log t)
> Her alt problem bir kez çözülür.

? coktan
Hangi problem DP ile değil de doğrudan açgözlü yöntemle optimal çözülebilir?
- 0/1 sırt çantası
- En uzun ortak alt dizi
* Etkinlik seçimi (en çok örtüşmeyen aralık)
- Matris zincir çarpımı
- Düzenleme mesafesi
> En erken biten etkinliği seçmek optimaldir.

? dy
DP, alt problemlerin bağımlılık grafında döngü olmamasını (DAG olmasını) gerektirir.
= doğru
> Tablo doldurma sırası bu DAG ın topolojik sırasıdır.

? dy
Memoization, alt problemleri örtüşmeyen böl ve fethet algoritmalarını (ör. merge sort) asimptotik olarak hızlandırır.
= yanlış
> Her alt problem zaten bir kez çözüldüğü için kazanç yoktur.

? klasik
Bir dizide komşu iki eleman birlikte seçilemeyecek şekilde seçilen elemanların en büyük toplamını (house robber) bulan DP çözümünü yazınız ve [2, 7, 9, 3, 1] için uygulayınız.
= B(i) = max(B(i − 1), B(i − 2) + A[i]), B(−1) = 0, B(0) = A[0]. [2,7,9,3,1]: B(0) = 2, B(1) = max(2, 7) = 7, B(2) = max(7, 2 + 9) = 11, B(3) = max(11, 7 + 3) = 11, B(4) = max(11, 11 + 1) = 12. Cevap 12 (2 + 9 + 1). Θ(n) zaman, Θ(1) alan. Puanlama: bağıntı ve gerekçesi (4), başlangıç değerleri (2), tablo (3), cevap (1).
> i. elemanı seçmek i − 1 i yasaklar; bu yüzden i − 2 ye bakılır.
