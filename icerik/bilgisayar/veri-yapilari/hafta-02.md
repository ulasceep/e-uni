# 2. Hafta: Diziler

## kolay

? coktan
Statik bir dizinin en önemli özelliği hangisidir?
- Boyutu çalışma sırasında otomatik büyür
* Elemanları bellekte ardışık yerleşir ve boyutu sabittir
- Elemanları bellekte dağınık durur
- Sadece tam sayı saklayabilir
- Ekleme ve silme her konumda O(1) dir
> Statik dizi bitişik bir bellek bloğudur; bu sayede indeksle O(1) erişim sağlanır ama boyut sabittir.

? coktan
C dilinde `int a[10];` dizisinin son elemanının indeksi kaçtır?
- 10
* 9
- 11
- 1
- 0
> İndeksler 0 dan başlar; 10 elemanlı dizide son indeks 9 dur.

? coktan
Dizinin sonuna eleman eklemek (yer varsa) hangi karmaşıklıktadır?
* O(1)
- O(log n)
- O(n)
- O(n log n)
- O(n²)
> Son dolu konumdan sonraki hücreye doğrudan yazılır, kaydırma gerekmez.

? coktan
Sıralı olmayan bir dizinin başına eleman eklemek neden O(n) dir?
- Dizinin sıralanması gerektiği için
* Mevcut tüm elemanların bir konum sağa kaydırılması gerektiği için
- Bellek tahsisi her zaman O(n) olduğu için
- İndeks hesaplaması O(n) sürdüğü için
- Dizinin ters çevrilmesi gerektiği için
> Başa yer açmak için n elemanın her biri bir sağa taşınır.

? coktan
Başlangıç adresi 1000 olan ve her elemanı 4 bayt olan bir int dizisinde a[5] in adresi nedir?
- 1005
- 1016
* 1020
- 1024
- 1004
> Adres = 1000 + 5 × 4 = 1020.

? dy
Dinamik diziler (ör. C++ vector, Java ArrayList) dolduğunda kapasitelerini büyütebilir.
= doğru
> Doluyken daha büyük bir blok ayrılır ve elemanlar oraya kopyalanır.

? dy
Bir diziden ortadaki elemanı silmek, sonraki elemanlar kaydırılmadan O(1) sürede yapılabilir ve sıra korunur.
= yanlış
> Sıranın korunması için silinen konumdan sonraki elemanların sola kaydırılması gerekir; bu O(n) dir.

? klasik
Bir tam sayı dizisini ek dizi kullanmadan (yerinde) ters çeviren algoritmayı yazınız veya adım adım anlatınız. Zaman ve ek alan karmaşıklığını belirtiniz.
= i = 0, j = n − 1 ile başlanır. i < j olduğu sürece a[i] ile a[j] yer değiştirilir, i bir artırılır, j bir azaltılır. Yaklaşık n/2 değiş-tokuş yapılır: zaman O(n), ek alan O(1) (yalnızca geçici bir değişken). Puanlama: doğru iki işaretçili algoritma (6), karmaşıklıklar (4).
> Döngü i < j iken durmalıdır; i ≤ j de doğru çalışır ancak ortadaki eleman kendisiyle gereksiz yer değiştirir.

## orta

? coktan
Satır öncelikli (row-major) saklanan 10×20 boyutlu bir matriste A[3][7] elemanı, dizinin başından itibaren kaçıncı konumdadır? (0 dan sayılırsa)
- 37
- 73
* 67
- 77
- 107
> Konum = satır × sütun sayısı + sütun = 3 × 20 + 7 = 67.

? coktan
Her doluşta kapasitesi ikiye katlanan, başlangıç kapasitesi 1 olan dinamik diziye 17 eleman eklendiğinde son kapasite kaç olur?
- 17
- 18
* 32
- 34
- 64
> Kapasiteler 1, 2, 4, 8, 16, 32 şeklinde ilerler; 17. eleman için 32 ye büyütülür.

? coktan
Dinamik dizide kapasiteyi ikiye katlamak yerine her doluşta sabit 10 eleman artırırsak n ekleme için toplam maliyet ne olur?
- O(n)
- O(n log n)
* O(n²)
- O(log n)
- O(1)
> Kopyalama maliyetleri 10 + 20 + 30 + … ≈ n²/20 olur; toplam Θ(n²), eleman başına Θ(n).

? coktan
Sıralı bir diziye, sıralamayı bozmadan yeni bir eleman eklemenin en kötü durum karmaşıklığı nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Konum ikili aramayla O(log n) de bulunsa bile, sonraki elemanları kaydırmak O(n) sürer.

? coktan
Sırasız bir diziden, sıranın önemli olmadığı durumda, i. elemanı O(1) de silmenin yolu nedir?
- Tüm elemanları sola kaydırmak
* Son elemanı i. konuma yazıp boyutu bir azaltmak
- Diziyi sıralayıp silmek
- i. konuma -1 yazmak ve boyutu değiştirmemek
- Diziyi baştan oluşturmak
> Sıra önemli değilse son elemanı boşluğa taşımak kaydırma gerektirmez.

? dy
Bir dinamik dizide tek bir ekleme işlemi en kötü durumda O(n) sürebilir.
= doğru
> Kapasite dolduğunda tüm elemanların yeni bloğa kopyalanması gerekir.

? dy
Sütun öncelikli (column-major) saklamada aynı sütundaki ardışık elemanlar bellekte yan yanadır.
= doğru
> Column-major düzende önce bir sütunun tüm elemanları, sonra bir sonraki sütun yerleşir.

? klasik
Dinamik bir dizide eleman sayısı kapasitenin dörtte birine düştüğünde kapasiteyi yarıya indirmek, yarıya düştüğünde yarıya indirmekten neden daha iyidir? Açıklayınız.
= Yarı dolulukta küçültme yapılırsa, kapasite sınırında art arda ekle-sil işlemleri her seferinde büyütme ve küçültmeyi (her biri O(n) kopyalama) tetikleyebilir; bu "thrashing" amortize maliyeti O(n) e çıkarır. Dörtte bire düşünce yarıya küçültmek, küçültmeden sonra dizinin yarı dolu kalmasını sağlar; yeni bir yeniden boyutlandırma için en az n/4 işlem gerekir ve amortize maliyet O(1) kalır. Puanlama: salınım sorununun açıklanması (5), dörtte bir kuralının bunu nasıl önlediği ve amortize O(1) (5).
> Büyütme ve küçültme eşikleri arasında boşluk bırakmak, ardışık pahalı işlemleri önler.

## zor

? coktan
Kapasitesi her doluşta 3 katına çıkan bir dinamik diziye (başlangıç kapasitesi 1) n eleman eklendiğinde, kopyalanan toplam eleman sayısı için en sıkı üst sınır hangisidir?
- n
* 1,5n
- 2n
- 3n
- n log₃ n
> Kopyalamalar 1 + 3 + 9 + … + 3^k toplamıdır ve 3^k < n iken bu toplam (3^(k+1) − 1)/2 < 3n/2 olur.

? coktan
Bir dizideki tüm tekrarlanan elemanları bulmak için hash tablosu kullanılmazsa ve dizi önce sıralanırsa, toplam karmaşıklık en iyi ne olur?
- O(n)
* O(n log n)
- O(n²)
- O(log n)
- O(n² log n)
> Karşılaştırmalı sıralama O(n log n), ardından komşu elemanları karşılaştırmak O(n) dir.

? coktan
n×n bir matrisin satır öncelikli saklandığını düşünün. Aşağıdaki iki döngüden hangisi önbellek (cache) açısından daha verimlidir ve neden?
```c
// (1)
for (i = 0; i < n; i++) for (j = 0; j < n; j++) t += A[i][j];
// (2)
for (j = 0; j < n; j++) for (i = 0; i < n; i++) t += A[i][j];
```
* (1), çünkü bellekte ardışık elemanlara sırayla erişir
- (2), çünkü sütunlar bellekte ardışıktır
- İkisi de aynıdır, karmaşıklık O(n²)
- (2), çünkü dış döngü daha az döner
- (1), çünkü daha az karşılaştırma yapar
> Asimptotik karmaşıklık aynıdır; ancak (1) bellekteki sırayı izlediği için önbellek isabeti çok daha yüksektir.

? coktan
Kapasite ikiye katlanarak büyüyen ve doluluk 1/4 e düşünce yarıya küçülen bir dinamik dizide, rastgele bir ekle/sil dizisi için amortize maliyet nedir?
* O(1)
- O(log n)
- O(n)
- O(√n)
- Ekle O(1), sil O(n)
> Her yeniden boyutlandırmadan sonra bir sonrakine kadar Ω(n) ucuz işlem gerekir; potansiyel yöntemiyle amortize O(1) gösterilir.

? coktan
Sırasız bir dizide hem en küçük hem en büyük elemanı bulmak için gereken minimum karşılaştırma sayısı yaklaşık kaçtır?
- n − 1
* 3n/2
- 2n − 2
- n log n
- n²/2
> Elemanlar ikişer işlenir: önce kendi aralarında, sonra küçüğü min ile büyüğü max ile karşılaştırılır; her çift için 3 karşılaştırma ≈ 3n/2.

? dy
Seyrek (çoğu elemanı sıfır olan) bir matrisi yalnızca sıfır olmayan elemanların (satır, sütun, değer) üçlüleriyle saklamak, bellekten tasarruf sağlayabilir.
= doğru
> k sıfır olmayan eleman için O(k) alan yeterlidir; n×m tam matris O(nm) gerektirir.

? dy
Dinamik dizide büyütme oranını 2 yerine 1,5 seçmek, amortize ekleme maliyetini O(1) olmaktan çıkarır.
= yanlış
> 1 den büyük herhangi sabit bir çarpanla büyütme amortize O(1) verir; sadece sabit çarpan ve bellek israfı değişir.

? klasik
n elemanlı bir diziyi k konum sağa döndüren (örn. [1,2,3,4,5], k = 2 → [4,5,1,2,3]) O(n) zamanlı ve O(1) ek alanlı bir algoritma veriniz ve doğruluğunu açıklayınız.
= Üç ters çevirme yöntemi: önce k = k mod n alınır. 1) Tüm dizi ters çevrilir. 2) İlk k eleman ters çevrilir. 3) Kalan n − k eleman ters çevrilir. Örnek: [1,2,3,4,5] → [5,4,3,2,1] → [4,5,3,2,1] → [4,5,1,2,3]. Tüm ters çevirme son k elemanı başa getirir ama her iki parça kendi içinde ters kalır; parçaları ayrı ayrı ters çevirmek sırayı düzeltir. Her eleman sabit sayıda taşınır: O(n) zaman, O(1) ek alan. Puanlama: doğru algoritma (5), k mod n (1), doğruluk gerekçesi (2), karmaşıklık (2).
> Döngüsel kaydırma (juggling) algoritması da O(n)/O(1) çözümdür ve tam puan alır.
