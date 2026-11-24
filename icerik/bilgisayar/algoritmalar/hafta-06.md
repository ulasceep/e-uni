# 6. Hafta: Doğrusal Zamanda Sıralama

## kolay

? coktan
Karşılaştırmalı sıralama algoritmalarının en kötü durum alt sınırı nedir?
- Ω(n)
* Ω(n log n)
- Ω(n²)
- Ω(log n)
- Ω(1)
> Karar ağacının n! yaprağı vardır; yüksekliği log(n!) = Θ(n log n).

? coktan
Counting sort hangi durumda doğrusal zamanda çalışır?
- Her zaman
* Anahtarlar 0..k aralığında tam sayılar ve k = O(n) ise
- Anahtarlar ondalıklı sayılarsa
- Dizi sıralıysa
- Anahtarlar metinse
> Karmaşıklık Θ(n + k).

? coktan
Radix sort hangi sırayla basamakları işler (LSD radix)?
* En düşük anlamlı basamaktan en yükseğe
- En yüksek anlamlı basamaktan en düşüğe
- Rastgele
- Yalnızca ilk basamak
- Yalnızca son basamak
> Her basamak için kararlı bir sıralama kullanılır.

? coktan
Radix sort ta her basamak için kullanılan sıralamanın hangi özelliği zorunludur?
- Yerinde olması
* Kararlı olması
- Karşılaştırmalı olması
- Rastgele olması
- Özyinelemeli olması
> Kararlılık önceki basamaklarda elde edilen sırayı korur.

? coktan
Bucket sort hangi varsayımla ortalama Θ(n) sürede çalışır?
- Girdi sıralıdır
* Girdi [0, 1) aralığında düzgün (uniform) dağılmıştır
- Girdi tam sayıdır
- Girdi tekrarsızdır
- Girdi ters sıralıdır
> Her kovaya ortalama sabit sayıda eleman düşer.

? dy
Counting sort karşılaştırma yapmadığı için Ω(n log n) alt sınırına tabi değildir.
= doğru
> Anahtarların değerlerini indeks olarak kullanır.

? dy
Counting sort ondalıklı sayıları doğrudan sıralamak için uygundur.
= yanlış
> Anahtarların küçük bir tam sayı aralığına eşlenmesi gerekir.

? klasik
[2, 5, 3, 0, 2, 3, 0, 3] dizisini counting sort ile sıralayınız (k = 5); sayaç dizisini ve birikimli sayaç dizisini gösteriniz.
= Sayaçlar C[0..5]: [2, 0, 2, 3, 0, 1]. Birikimli: [2, 2, 4, 7, 7, 8]. Sağdan sola yerleştirme (kararlılık için): 3 → konum 7, 0 → 2, 3 → 6, 2 → 4, 0 → 1, 3 → 5, 5 → 8, 2 → 3 (1 tabanlı). Sonuç: [0, 0, 2, 2, 3, 3, 3, 5]. Puanlama: sayaçlar (3), birikimli sayaçlar (3), yerleştirme ve sonuç (4).
> Sağdan sola dolaşmak eşit anahtarların göreli sırasını korur.

## orta

? coktan
n tane d basamaklı sayının, her basamağı 0..k aralığında olmak üzere radix sort ile sıralanma süresi nedir?
- Θ(n log n)
* Θ(d(n + k))
- Θ(n·k·d)
- Θ(n²)
- Θ(d log n)
> Her basamak için counting sort Θ(n + k).

? coktan
3 elemanlı bir diziyi sıralamak için en kötü durumda en az kaç karşılaştırma gerekir?
- 2
* 3
- 4
- 6
- 1
> ⌈log₂ 3!⌉ = ⌈log₂ 6⌉ = 3.

? coktan
0..n³ − 1 aralığındaki n tam sayıyı doğrusal zamanda sıralamak için ne yapılır?
- Counting sort doğrudan (k = n³)
* Sayılar n tabanında yazılır (3 basamak) ve radix sort uygulanır: Θ(3(n + n)) = Θ(n)
- Merge sort
- Bucket sort, n³ kova ile
- Mümkün değildir
> Doğrudan counting sort Θ(n³) olurdu.

? coktan
[170, 45, 75, 90, 802, 24, 2, 66] dizisine LSD radix sort ta birler basamağına göre ilk geçişten sonraki sıra nedir?
* [170, 90, 802, 2, 24, 45, 75, 66]
- [2, 24, 45, 66, 75, 90, 170, 802]
- [802, 2, 24, 45, 66, 170, 75, 90]
- [170, 90, 2, 802, 24, 45, 75, 66]
- [45, 75, 170, 90, 802, 24, 2, 66]
> Birler basamağı: 0 (170, 90), 2 (802, 2), 4 (24), 5 (45, 75), 6 (66); kararlı olduğu için eşitlerde orijinal sıra korunur.

? coktan
Bucket sort un en kötü durum karmaşıklığı (kovalar eklemeli sıralamayla sıralanırsa) nedir?
- Θ(n)
- Θ(n log n)
* Θ(n²)
- Θ(n + k)
- Θ(log n)
> Tüm elemanlar aynı kovaya düşerse eklemeli sıralama Θ(n²) sürer.

? dy
Karar ağacı modelinde n elemanın en büyüğünü bulmak için n − 1 karşılaştırma hem yeterli hem gereklidir.
= doğru
> En büyük olmayan her eleman en az bir karşılaştırmayı kaybetmelidir.

? dy
Radix sort her zaman quicksort tan daha hızlıdır.
= yanlış
> Basamak sayısı ve sabit çarpanlar büyükse veya veri tam sayıya kolay eşlenemiyorsa quicksort pratikte daha hızlı olabilir.

? klasik
Karşılaştırmalı sıralama için Ω(n log n) alt sınırının karar ağacı argümanını açıklayınız.
= Herhangi bir karşılaştırmalı sıralama algoritması, verilen n için bir karar ağacıyla modellenir: iç düğümler karşılaştırmalar, yapraklar çıktı permütasyonlarıdır. Algoritma doğru olduğu için n! farklı girdi düzeninin her biri ayrı bir yaprağa ulaşmalıdır; dolayısıyla en az n! yaprak vardır. Yüksekliği h olan ikili ağacın en fazla 2^h yaprağı olduğundan 2^h ≥ n! ⇒ h ≥ log₂(n!) = Θ(n log n). En kötü durum karşılaştırma sayısı h olduğundan Ω(n log n). Puanlama: karar ağacı modeli (3), n! yaprak gerekçesi (3), 2^h ≥ n! (2), log(n!) = Θ(n log n) (2).
> Bu sınır heapsort ve merge sort un asimptotik olarak en iyi olduğunu gösterir.

## zor

? coktan
n elemanlı bir dizinin zaten sıralı olup olmadığını belirlemek için karar ağacı alt sınırı nedir?
- Ω(n log n)
* Ω(n) (n − 1 karşılaştırma)
- Ω(log n)
- Ω(1)
- Ω(n²)
> Çıktı yalnızca evet/hayır olduğu için n! yaprak argümanı uygulanmaz; her komşu çift kontrol edilmelidir.

? coktan
Karşılaştırmalı modelde n eleman için en kötü durumda gereken minimum karşılaştırma sayısı n = 5 için nedir?
- 6
* 7
- 8
- 10
- 5
> ⌈log₂ 120⌉ = 7 ve 7 karşılaştırmalı bir algoritma mevcuttur.

? coktan
Kararlı olmayan bir sıralamayı kararlı hale getirmenin genel yolu nedir?
- Tekrar çalıştırmak
* Her elemana orijinal indeksini ikinci anahtar olarak eklemek
- Sırayı ters çevirmek
- Pivotu değiştirmek
- Yalnızca tam sayılarda mümkündür
> Eşit anahtarlarda indeks karşılaştırılır; ek Θ(n) alan gerekir.

? coktan
Değerleri 0..k aralığında olan n sayı için "a..b aralığında kaç sayı var?" sorularını O(1) de yanıtlamak için hangi ön işleme yapılır?
- Merge sort
* Counting sort taki birikimli sayaç dizisi: cevap C[b] − C[a − 1]
- Heap oluşturma
- İkili arama ağacı
- Hash tablosu
> Ön işleme Θ(n + k), her sorgu Θ(1).

? coktan
Radix sort ta n tane b bitlik sayı için taban 2^r seçilirse karmaşıklık Θ((b/r)(n + 2^r)) dir. En iyi r seçimi yaklaşık nedir (b > log n)?
- r = 1
* r = log₂ n
- r = b
- r = n
- r = √b
> r = log n ile Θ(bn/log n) elde edilir; daha büyük r de 2^r terimi baskın olur.

? dy
Ortalama durumda bile karşılaştırmalı sıralamanın alt sınırı Ω(n log n) dir.
= doğru
> Karar ağacındaki ortalama yaprak derinliği de en az log(n!) dir.

? dy
Counting sort un yer kullanımı k den bağımsızdır.
= yanlış
> Sayaç dizisi için Θ(k) ek alan gerekir; toplam Θ(n + k).

? klasik
[0,78; 0,17; 0,39; 0,26; 0,72; 0,94; 0,21; 0,12; 0,23; 0,68] dizisini 10 kovalı bucket sort ile sıralayınız; kovaları gösteriniz.
= Kova indeksi ⌊10·x⌋. Kova 1: 0,17; 0,12 → sırala: 0,12; 0,17. Kova 2: 0,26; 0,21; 0,23 → 0,21; 0,23; 0,26. Kova 3: 0,39. Kova 6: 0,68. Kova 7: 0,78; 0,72 → 0,72; 0,78. Kova 9: 0,94. Birleştirme: 0,12; 0,17; 0,21; 0,23; 0,26; 0,39; 0,68; 0,72; 0,78; 0,94. Puanlama: kova atamaları (4), kova içi sıralama (3), birleştirme (3).
> Düzgün dağılımda her kovanın beklenen eleman sayısı sabit olduğundan toplam beklenen süre Θ(n) dir.
