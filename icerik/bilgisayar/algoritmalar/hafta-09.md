# 9. Hafta: Dinamik Programlama II

## kolay

? coktan
"ABCBDAB" ve "BDCABA" dizilerinin en uzun ortak alt dizisinin (LCS) uzunluğu nedir?
- 3
* 4
- 5
- 6
- 2
> Örneğin "BCBA" veya "BDAB".

? coktan
m ve n uzunluklu iki dizinin LCS sinin DP çözümünün karmaşıklığı nedir?
- Θ(m + n)
* Θ(m·n)
- Θ(2^(m+n))
- Θ((m + n) log(m + n))
- Θ(m² n²)
> (m + 1)(n + 1) boyutlu tablonun her hücresi O(1) de doldurulur.

? coktan
0/1 sırt çantası probleminde "0/1" ne anlama gelir?
- Ağırlıklar 0 veya 1 dir
* Her eşya ya tamamen alınır ya hiç alınmaz (bölünemez)
- Değerler 0 veya 1 dir
- Çanta kapasitesi 1 dir
- Eşyalar kesirli alınabilir
> Kesirli sırt çantasında ise eşyalar bölünebilir.

? coktan
Düzenleme mesafesi (edit distance) hangi işlemlerin en az sayısını bulur?
- Yalnızca ekleme
* Ekleme, silme ve değiştirme
- Yalnızca takas
- Sıralama
- Ters çevirme
> Bir diziyi diğerine dönüştürmek için gereken en az işlem.

? coktan
"kedi" ile "kedi" arasındaki düzenleme mesafesi kaçtır?
* 0
- 1
- 4
- 2
- 8
> Diziler aynıdır.

? dy
LCS tablosunda X[i] = Y[j] ise c[i][j] = c[i − 1][j − 1] + 1 dir.
= doğru
> Eşleşen karakter ortak alt diziye eklenir.

? dy
0/1 sırt çantası problemi açgözlü olarak (değer/ağırlık oranına göre) her zaman optimal çözülür.
= yanlış
> Bu yalnızca kesirli sırt çantası için doğrudur; 0/1 için DP gerekir.

? klasik
"kitap" ve "katip" kelimeleri arasındaki düzenleme mesafesini DP tablosuyla hesaplayınız (ekleme, silme, değiştirme her biri 1 maliyet).
= D[i][j] = min(D[i−1][j] + 1, D[i][j−1] + 1, D[i−1][j−1] + (X[i] ≠ Y[j])). Kelimeler k-i-t-a-p ve k-a-t-i-p: konum 2 (i↔a) ve konum 4 (a↔i) farklı, diğerleri aynı. Tablo hesaplandığında D[5][5] = 2 bulunur (iki değiştirme). Puanlama: bağıntı (4), tablonun doğru doldurulması (4), sonuç (2).
> Tablonun son hücresi cevabı verir; geri izlenerek işlemler bulunur.

## orta

? coktan
Kapasite W = 5, eşyalar (ağırlık, değer): (1, 1), (3, 4), (4, 5), (2, 3) ise 0/1 sırt çantasının en büyük değeri nedir?
- 6
* 7
- 8
- 9
- 5
> (3, 4) + (2, 3): ağırlık 5, değer 7.

? coktan
0/1 sırt çantası DP sinin karmaşıklığı Θ(nW) dir. Bu neden polinom zaman sayılmaz?
- n üstel olduğu için
* W girdide log W bit ile gösterilir; Θ(nW) girdi boyutuna göre üsteldir (sözde polinom)
- Tablo çok büyük olduğu için
- Problem NP değildir
- Polinom zamandır
> W = 2^b ise süre b ye göre üsteldir.

? coktan
Matris zincir çarpımında A (10×30), B (30×5), C (5×60) için en az skaler çarpma sayısı nedir?
- 27.000
* 4.500
- 9.000
- 18.000
- 1.500
> (AB)C: 10·30·5 + 10·5·60 = 1.500 + 3.000 = 4.500; A(BC): 9.000 + 18.000 = 27.000.

? coktan
Matris zincir çarpımı DP sinin karmaşıklığı nedir?
- Θ(n²)
* Θ(n³)
- Θ(2ⁿ)
- Θ(n log n)
- Θ(n⁴)
> Θ(n²) alt problem, her biri için Θ(n) bölme noktası denenir.

? coktan
LCS tablosunda X[i] ≠ Y[j] ise c[i][j] nasıl hesaplanır?
- c[i−1][j−1] + 1
* max(c[i−1][j], c[i][j−1])
- min(c[i−1][j], c[i][j−1])
- c[i−1][j−1]
- 0
> Ya X in ya da Y nin son karakteri atılır.

? dy
LCS uzunluğunu hesaplamak için yalnızca iki satır saklayarak Θ(min(m, n)) bellek yeterlidir.
= doğru
> Her satır yalnızca bir öncekine bağlıdır; ancak çözümü geri izlemek için ek yöntem (Hirschberg) gerekir.

? dy
En uzun ortak alt dizi ile en uzun ortak alt dize (substring) aynı problemdir.
= yanlış
> Alt dizide karakterler ardışık olmak zorunda değildir; alt dizede ardışık olmalıdır.

? klasik
Kapasite 6, eşyalar (ağırlık, değer): A(2, 3), B(3, 4), C(4, 5), D(5, 6). 0/1 sırt çantasının DP bağıntısını yazınız, tabloyu kapasiteye göre doldurarak en büyük değeri ve seçilen eşyaları bulunuz.
= K[i][w] = max(K[i−1][w], v_i + K[i−1][w − w_i]) (w_i ≤ w ise). Eşyalarla sırayla: yalnız A: w ≥ 2 için 3. A,B: w=5 → 7 (A+B), w=6 → 7. A,B,C: w=6 → max(7, 5 + K[2][2] = 5 + 3 = 8) = 8 (A + C). A,B,C,D: w=6 → max(8, 6 + K[3][1] = 6) = 8. En büyük değer 8: A ve C (ağırlık 6). Puanlama: bağıntı (3), tablo (4), değer ve eşyalar (3).
> A + B (7) ve D (6) seçeneklerinden A + C daha iyidir; açgözlü oran yöntemi (A: 1,5; B: 1,33; C: 1,25) A + B yi seçip yanılırdı.

## zor

? coktan
İki dizinin LCS si ile en kısa ortak üst dizi (SCS) uzunluğu arasındaki ilişki nedir?
* |SCS| = m + n − |LCS|
- |SCS| = |LCS|
- |SCS| = m · n − |LCS|
- |SCS| = max(m, n)
- |SCS| = m + n + |LCS|
> Ortak kısım bir kez yazılır.

? coktan
Bir dizinin en uzun palindromik alt dizisi nasıl bulunabilir?
- Diziyi sıralayarak
* Dizi ile tersinin LCS si alınarak (veya aralık DP siyle Θ(n²))
- Açgözlü olarak
- İkili aramayla
- Hash ile Θ(n)
> Palindrom, tersinden okununca aynı olan alt dizidir.

? coktan
Optimal ikili arama ağacı (anahtarların erişim olasılıkları verildiğinde) problemi hangi yöntemle çözülür ve karmaşıklığı nedir?
- Açgözlü, Θ(n log n)
* Aralık DP si, Θ(n³) (Knuth optimizasyonuyla Θ(n²))
- Böl ve fethet, Θ(n log n)
- BFS, Θ(n)
- Rastgele, Θ(n)
> Matris zincir çarpımına benzer biçimde her alt aralık için kök denenir.

? coktan
Bir kümenin elemanlarının toplamı S olan bir alt kümeye sahip olup olmadığını (subset sum) bulan DP nin karmaşıklığı nedir?
- Θ(n)
* Θ(n·S) (sözde polinom)
- Θ(2ⁿ) dan daha iyisi yoktur
- Θ(n log S)
- Θ(S)
> Problem NP-tamdır; DP S ye bağlı sözde polinom süre verir.

? coktan
Floyd-Warshall algoritması hangi tür bir DP örneğidir?
- Aralık DP si
* Ara düğüm kümesini adım adım genişleten DP: d_k[i][j] = min(d_{k−1}[i][j], d_{k−1}[i][k] + d_{k−1}[k][j])
- Bitmask DP si
- Ağaç DP si
- DP değildir
> Θ(n³) sürede tüm çiftler en kısa yolları bulur.

? dy
Gezgin satıcı problemi için Held-Karp DP algoritması Θ(n²·2ⁿ) sürede çalışır ve kaba kuvvetten (Θ(n!)) çok daha hızlıdır.
= doğru
> Alt küme ve son şehir durumları tutulur (bitmask DP).

? dy
Düzenleme mesafesi bir metrik değildir çünkü üçgen eşitsizliğini sağlamaz.
= yanlış
> Levenshtein mesafesi bir metriktir: sıfırlık, simetri ve üçgen eşitsizliğini sağlar.

? klasik
A (5×10), B (10×3), C (3×12), D (12×5) matrislerinin çarpımı için en az skaler çarpma sayısını DP ile bulunuz ve optimal parantezlemeyi belirtiniz.
= Boyutlar p = [5, 10, 3, 12, 5]. m[1,2] = 5·10·3 = 150; m[2,3] = 10·3·12 = 360; m[3,4] = 3·12·5 = 180. m[1,3] = min(m[1,1] + m[2,3] + 5·10·12 = 0 + 360 + 600 = 960, m[1,2] + m[3,3] + 5·3·12 = 150 + 180 = 330) = 330. m[2,4] = min(0 + 180 + 10·3·5 = 330, 360 + 0 + 10·12·5 = 960) = 330. m[1,4] = min(k=1: 0 + 330 + 5·10·5 = 580; k=2: 150 + 180 + 5·3·5 = 405; k=3: 330 + 0 + 5·12·5 = 630) = 405. Optimal: (AB)(CD), 405 çarpma. Puanlama: bağıntı (2), ara değerler (5), sonuç ve parantezleme (3).
> Parantezleme sırası sonucu değiştirmez ama işlem maliyetini büyük ölçüde değiştirir.
