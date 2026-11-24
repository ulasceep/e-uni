# 1. Hafta: Algoritma Analizine Giriş

## kolay

? coktan
Algoritma analizinde RAM modelinin temel varsayımı nedir?
- Bellek erişimi her zaman en pahalı işlemdir
* Temel işlemler (aritmetik, karşılaştırma, atama, bellek erişimi) sabit zaman alır
- Algoritmalar paralel çalışır
- Önbellek davranışı hesaba katılır
- Her işlem O(log n) sürer
> Bu basitleştirme, makineden bağımsız işlem sayımını mümkün kılar.

? coktan
Eklemeli sıralamanın (insertion sort) en iyi durum karmaşıklığı nedir?
* Θ(n)
- Θ(log n)
- Θ(n log n)
- Θ(n²)
- Θ(1)
> Dizi zaten sıralıysa her eleman yalnızca bir karşılaştırma yapar.

? coktan
Eklemeli sıralamanın en kötü durumu hangi girdide oluşur?
- Sıralı dizi
* Ters sıralı dizi
- Tüm elemanları eşit dizi
- Rastgele dizi
- Tek elemanlı dizi
> Her yeni eleman sıralı kısmın en başına kadar kaydırılır: Θ(n²).

? coktan
Algoritmaların karşılaştırılmasında genellikle hangi durum esas alınır?
- En iyi durum
* En kötü durum
- Yalnızca n = 1 durumu
- Derleyici durumu
- Bellek durumu
> En kötü durum, her girdi için garanti edilen bir üst sınır verir.

? coktan
Döngü değişmezi (loop invariant) ile doğruluk ispatının üç adımı hangileridir?
- Tanım, örnek, sonuç
* Başlatma, koruma, sonlanma
- Taban, adım, çelişki
- Girdi, işlem, çıktı
- Böl, fethet, birleştir
> Değişmez döngü başında doğrudur, her adımda korunur ve döngü bitince doğruluğu verir.

? dy
Bir algoritmanın en iyi durum süresi, her girdi için çalışma süresinin alt sınırıdır.
= doğru
> Hiçbir girdi en iyi durumdan daha hızlı çalışmaz.

? dy
Ortalama durum analizi, girdilerin olasılık dağılımı hakkında bir varsayım gerektirmez.
= yanlış
> Ortalama, girdilerin dağılımına göre (genellikle eşit olasılıklı) alınan beklenen değerdir.

? klasik
Eklemeli sıralamanın sözde kodunu yazınız; dış döngü için döngü değişmezini belirtiniz ve en kötü durum karmaşıklığını hesaplayınız.
= for j = 2 to n: anahtar = A[j]; i = j − 1; while i > 0 and A[i] > anahtar: A[i + 1] = A[i]; i = i − 1; A[i + 1] = anahtar. Değişmez: her j iterasyonunun başında A[1..j−1], orijinal A[1..j−1] in elemanlarından oluşur ve sıralıdır. En kötü durum (ters sıralı): iç döngü j − 1 kez çalışır; Σ_{j=2}^{n} (j − 1) = n(n − 1)/2 = Θ(n²). Puanlama: sözde kod (4), değişmez (3), en kötü durum hesabı (3).
> Sonlanmada j = n + 1 olduğundan değişmez tüm dizinin sıralı olduğunu verir.

## orta

? coktan
Aşağıdaki döngüde `x = x + 1` deyimi kaç kez çalışır?
```
for i = 1 to n:
    for j = i to n:
        x = x + 1
```
- n²
* n(n + 1)/2
- n(n − 1)/2
- n log n
- 2n
> i için n − i + 1 kez: Σ (n − i + 1) = n + (n − 1) + … + 1.

? coktan
Doğrusal aramada aranan eleman dizide kesinlikle bulunuyorsa ve her konumda eşit olasılıklıysa ortalama karşılaştırma sayısı nedir?
- n
* (n + 1)/2
- n/4
- log n
- 1
> (1 + 2 + … + n)/n = (n + 1)/2.

? coktan
Eklemeli sıralamanın yaptığı kaydırma sayısı neye eşittir?
- n − 1
* Dizideki ters çift (inversion) sayısına
- log n e
- Dizideki en büyük elemana
- n²
> Her kaydırma tam olarak bir ters çifti giderir.

? coktan
İkili aramada döngü değişmezi hangisidir?
* Aranan eleman dizide varsa, A[sol..sag] aralığındadır
- sol her zaman sag tan büyüktür
- Orta eleman her zaman aranan elemandır
- Dizi her adımda sıralanır
- sag − sol sabittir
> Değişmez başlangıçta tüm dizi için doğrudur ve her adımda korunur.

? coktan
Seçmeli sıralamanın (selection sort) yer değiştirme (swap) sayısı en kötü durumda nedir?
- Θ(1)
* Θ(n)
- Θ(n log n)
- Θ(n²)
- Θ(log n)
> Her geçişte en fazla bir takas yapılır; karşılaştırma sayısı ise Θ(n²) dir.

? dy
Eklemeli sıralamada rastgele bir permütasyonun beklenen ters çift sayısı n(n − 1)/4 tür; bu yüzden ortalama durumu da Θ(n²) dir.
= doğru
> Her çift 1/2 olasılıkla terstir; C(n, 2)/2 = n(n − 1)/4.

? dy
Bir algoritmanın en kötü durumu Θ(n²) ise, her girdide Ω(n²) sürer.
= yanlış
> En kötü durum yalnızca bazı girdiler için geçerlidir; diğer girdilerde daha hızlı olabilir (ör. eklemeli sıralama sıralı girdide Θ(n)).

? klasik
Bir dizideki en büyük elemanı bulan algoritma için döngü değişmezini yazınız ve başlatma, koruma, sonlanma adımlarıyla doğruluğunu gösteriniz.
= Algoritma: enb = A[1]; for i = 2 to n: if A[i] > enb then enb = A[i]. Değişmez: i. iterasyonun başında enb, A[1..i−1] in en büyük elemanıdır. Başlatma: i = 2 iken enb = A[1], A[1..1] in en büyüğüdür. Koruma: A[i] > enb ise enb = A[i] olur, değilse değişmez; her iki durumda da enb = max(A[1..i]). Sonlanma: i = n + 1 de enb = max(A[1..n]). Puanlama: değişmez (3), başlatma (2), koruma (3), sonlanma (2).
> Döngü değişmezi, tümevarım ispatının döngülere uyarlanmış halidir.

## zor

? coktan
Aşağıdaki algoritmanın zaman karmaşıklığı nedir?
```
i = n
while i > 1:
    for j = 1 to i: işlem
    i = ⌊i / 3⌋
```
- Θ(log n)
* Θ(n)
- Θ(n log n)
- Θ(n²)
- Θ(n log₃ n)
> n + n/3 + n/9 + … ≤ 3n/2 (geometrik seri).

? coktan
Bir dizinin sıralı olup olmadığını kontrol eden herhangi bir algoritmanın en kötü durumda en az kaç karşılaştırma yapması gerekir?
- 1
- log n
* n − 1
- n log n
- n²
> Herhangi bir komşu çift kontrol edilmezse, o çift ters çevrilmiş bir dizi algoritmayı yanıltır.

? coktan
Aşağıdaki iç içe döngünün karmaşıklığı nedir?
```
for i = 1 to n:
    j = 1
    while j < i:
        j = 2 * j
```
- Θ(n)
* Θ(n log n)
- Θ(n²)
- Θ(log² n)
- Θ(log n)
> İç döngü log i kez çalışır; Σ log i = log(n!) = Θ(n log n).

? coktan
Ortalama durum ile beklenen çalışma süresi (randomize algoritmalar) arasındaki fark nedir?
- Fark yoktur
* Ortalama durum girdinin rastgele olduğunu varsayar; beklenen süre ise algoritmanın kendi rastgele seçimleri üzerinden, her girdi için hesaplanır
- Beklenen süre her zaman en kötü durumdur
- Ortalama durum yalnızca sıralama için tanımlıdır
- Beklenen süre deterministik algoritmalar içindir
> Rastgele pivotlu quicksort un beklenen süresi her girdi için O(n log n) dir.

? coktan
n elemanlı bir dizide en küçük ve en büyük elemanı birlikte bulmak için gereken en az karşılaştırma sayısı yaklaşık nedir?
- 2n − 2
* 3⌈n/2⌉ − 2
- n − 1
- n log n
- n/2
> Elemanlar çiftler halinde karşılaştırılır; her çift için 3 karşılaştırma yeterlidir.

? dy
Bir algoritmanın en kötü durumu O(n log n) ise, en iyi durumu da en fazla O(n log n) dir.
= doğru
> En iyi durum, en kötü durumdan daha yavaş olamaz.

? dy
Döngü değişmezi ispatında "sonlanma" adımı yalnızca döngünün sonsuza kadar çalışmadığını göstermek demektir.
= yanlış
> Sonlanma adımında, döngü bittiğinde değişmezin algoritmanın doğruluğunu nasıl verdiği gösterilir; döngünün bitmesi ayrıca gösterilir.

? klasik
Kabarcık sıralamanın bir sürümü, bir geçişte hiç takas yapılmazsa durmaktadır. Bu sürümün en iyi ve en kötü durum karmaşıklığını gerekçesiyle bulunuz ve sayısal olarak hangi girdilerde oluştuğunu belirtiniz.
= En iyi durum: dizi zaten sıralıysa ilk geçişte n − 1 karşılaştırma yapılır, takas olmaz ve algoritma durur: Θ(n). En kötü durum: ters sıralı dizide her geçişte en büyük kalan eleman sona taşınır; n − 1 geçiş ve toplam (n − 1) + (n − 2) + … + 1 = n(n − 1)/2 karşılaştırma ve takas: Θ(n²). Puanlama: en iyi durum ve girdisi (4), en kötü durum ve girdisi (4), toplam formülü (2).
> Bayrak (flag) eklemek en kötü durumu iyileştirmez, yalnızca neredeyse sıralı girdileri hızlandırır.
