# 11. Hafta: Heap ve Öncelikli Kuyruk

## kolay

? coktan
Max-heap te en büyük eleman nerededir?
* Kökte
- En sağdaki yaprakta
- En soldaki yaprakta
- Ortadaki düğümde
- Herhangi bir yaprakta
> Max-heap özelliği: her düğüm çocuklarından büyük veya eşittir; dolayısıyla en büyük kök tedir.

? coktan
Heap, hangi tür ikili ağaç şeklindedir?
- Rastgele ikili ağaç
* Tam (complete) ikili ağaç
- Zincir şeklinde ağaç
- İkili arama ağacı
- AVL ağacı
> Son seviye hariç tüm seviyeler doludur ve son seviye soldan doldurulur; bu sayede dizide boşluksuz saklanır.

? coktan
n elemanlı bir heap te en büyük (max-heap) elemanı okumanın karmaşıklığı nedir?
* O(1)
- O(log n)
- O(n)
- O(n log n)
- O(√n)
> Eleman kökte, yani dizinin ilk hücresindedir.

? coktan
Öncelikli kuyruk (priority queue) için en yaygın kullanılan veri yapısı hangisidir?
- Yığın
- Sıralı bağlı liste
* Heap
- Hash tablosu
- Kuyruk
> Heap ekleme ve en öncelikliyi çıkarma işlemlerini O(log n) de yapar.

? coktan
Max-heap ten en büyük elemanı çıkarmanın (extract-max) karmaşıklığı nedir?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(log² n)
> Son eleman köke taşınır ve aşağı süzülür (sift-down); yükseklik kadar adım sürer.

? dy
Heap bir ikili arama ağacıdır; inorder gezinmesi sıralı çıktı verir.
= yanlış
> Heap yalnızca ebeveyn-çocuk arasında sıra garanti eder; kardeşler arasında sıra yoktur.

? dy
Min-heap te her düğüm çocuklarından küçük veya eşittir.
= doğru
> Bu nedenle en küçük eleman köktedir.

? klasik
Max-heap e yeni bir eleman eklemenin adımlarını açıklayınız ve karmaşıklığını belirtiniz.
= Eleman dizinin sonuna (ağacın ilk boş yaprak konumuna) eklenir. Ardından yukarı süzme (sift-up/heapify-up) yapılır: eleman ebeveyninden büyük olduğu sürece ebeveyniyle yer değiştirir. Kök e ulaşınca veya ebeveyn daha büyük olunca durur. En fazla yükseklik kadar yer değiştirme: O(log n). Puanlama: sona ekleme (3), yukarı süzme ve durma koşulu (5), karmaşıklık (2).
> Tam ağaç yapısı korunduğu için yükseklik her zaman ⌊log₂ n⌋ dir.

## orta

? coktan
[90, 70, 80, 30, 50, 60] max-heap ine 85 eklenirse dizi ne olur?
- [90, 70, 80, 30, 50, 60, 85]
* [90, 70, 85, 30, 50, 60, 80]
- [90, 85, 80, 30, 50, 60, 70]
- [85, 90, 80, 30, 50, 60, 70]
- [90, 70, 80, 85, 50, 60, 30]
> 85, indeks 6 ya eklenir; ebeveyni indeks 2 deki 80 dir, 85 > 80 → yer değiştirir; yeni ebeveyni 90, durur.

? coktan
[90, 70, 80, 30, 50, 60] max-heap inden extract-max yapılırsa dizi ne olur?
* [80, 70, 60, 30, 50]
- [70, 80, 60, 30, 50]
- [80, 60, 70, 30, 50]
- [60, 70, 80, 30, 50]
- [80, 70, 50, 30, 60]
> 60 köke taşınır: [60, 70, 80, 30, 50]; büyük çocuk 80 ile yer değiştirir: [80, 70, 60, 30, 50]; 60 ın çocuğu kalmaz.

? coktan
Aşağıdaki dizilerden hangisi bir max-heap tir?
- [10, 20, 15, 30, 40]
* [50, 30, 40, 10, 20, 35]
- [50, 30, 40, 35, 20, 10]
- [40, 50, 30, 10, 20]
- [50, 40, 30, 45, 10]
> Seçilen dizide her ebeveyn çocuklarından büyüktür: 50 ≥ 30, 40; 30 ≥ 10, 20; 40 ≥ 35.

? coktan
n elemanlı bir diziden heap oluşturmanın (aşağıdan yukarı heapify, bottom-up) karmaşıklığı nedir?
* O(n)
- O(log n)
- O(n log n)
- O(n²)
- O(n log² n)
> Düğümlerin çoğu alttadır ve kısa mesafe süzülür; toplam iş Σ h·n/2^(h+1) = O(n).

? coktan
Heap sort un zaman ve ek alan karmaşıklığı nedir?
- O(n²) zaman, O(1) alan
* O(n log n) zaman, O(1) ek alan
- O(n log n) zaman, O(n) ek alan
- O(n) zaman, O(n) ek alan
- O(n log n) zaman, O(log n) ek alan
> Heap oluşturma O(n), n kez extract-max O(n log n); dizi yerinde sıralanır.

? dy
Heap sort kararlı (stable) bir sıralama algoritmasıdır.
= yanlış
> Kök ile son eleman arasındaki uzak yer değiştirmeler eşit anahtarların göreli sırasını bozabilir.

? dy
Min-heap te en büyük eleman mutlaka yapraklardan birindedir.
= doğru
> İç düğümlerin her biri en az bir çocuğundan küçük veya eşittir; en büyük değer bir yaprakta bulunmak zorundadır.

? klasik
[4, 10, 3, 5, 1] dizisini aşağıdan yukarı heapify yöntemiyle max-heap e dönüştürünüz; her adımı gösteriniz.
= Son iç düğüm indeks ⌊5/2⌋ − 1 = 1 (değer 10). i=1: çocukları 5 ve 1; 10 en büyük, değişiklik yok. i=0: 4 ün çocukları 10 ve 3; 10 ile yer değiştirir → [10, 4, 3, 5, 1]; 4 şimdi indeks 1 de, çocukları 5 ve 1; 5 ile yer değiştirir → [10, 5, 3, 4, 1]. Sonuç: [10, 5, 3, 4, 1]. Puanlama: doğru başlangıç indeksi (2), her süzme adımı (6), doğru sonuç (2).
> Heapify sondan başa doğru, yalnızca iç düğümler için yapılır.

## zor

? coktan
k sıralı listeyi (toplam n eleman) tek bir sıralı listede birleştirmek için min-heap kullanan algoritmanın karmaşıklığı nedir?
- O(nk)
* O(n log k)
- O(n log n)
- O(k log n)
- O(n + k)
> Heap te her listeden bir eleman (k eleman) bulunur; n kez çıkarma-ekleme O(log k) sürer.

? coktan
Bir max-heap te ikinci en büyük eleman nerede olabilir?
- Yalnızca kökte
* Kökün çocuklarından birinde
- Herhangi bir yaprakta
- Son seviyede
- İkinci seviyenin dışında herhangi bir yerde
> İkinci en büyük eleman yalnızca kökten küçük olabilir; kökün çocuğu olmasa onu engelleyen bir ebeveyn olurdu.

? coktan
n elemanlı sırasız bir diziden en büyük k elemanı bulmak için boyutu k olan min-heap kullanılırsa karmaşıklık ne olur?
- O(nk)
* O(n log k)
- O(k log n)
- O(n log n)
- O(n + k²)
> Her eleman heap in kökü (k elemanın en küçüğü) ile karşılaştırılır; daha büyükse kök değiştirilip aşağı süzülür.

? coktan
d-ary heap te (her düğümün d çocuğu) extract-min işleminin karmaşıklığı nedir?
- O(log n)
- O(log_d n)
* O(d log_d n)
- O(d n)
- O(n / d)
> Yükseklik log_d n dir ve her seviyede d çocuk arasından en küçüğü bulunur.

? coktan
Heap te keyfi bir elemanın (konumu biliniyor) önceliğini azaltmak (min-heap de decrease-key) hangi karmaşıklıktadır?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> Anahtar küçülünce eleman yukarı süzülür; yükseklik kadar adım sürer. Dijkstra algoritmasında kullanılır.

? dy
Aşağıdan yukarı heap oluşturma O(n) olsa da, n elemanı tek tek ekleyerek heap oluşturma en kötü durumda Θ(n log n) dir.
= doğru
> Artan sırada eklenen elemanların her biri köke kadar süzülür; toplam Σ log i = Θ(n log n).

? dy
Bir max-heap in dizi gösteriminde elemanlar azalan sırada dizilidir.
= yanlış
> Örneğin [10, 5, 9, 1, 2, 8] geçerli bir max-heap tir ama azalan sırada değildir.

? klasik
Bir veri akışından sürekli sayı gelmektedir. Her yeni sayıdan sonra o ana kadarki medyanı O(log n) sürede verebilecek bir yapı tasarlayınız.
= İki heap kullanılır: küçük yarıyı tutan bir max-heap (L) ve büyük yarıyı tutan bir min-heap (R). Yeni sayı x, L boşsa veya x ≤ L.max ise L ye, değilse R ye eklenir. Ardından boyutlar dengelenir: |L| − |R| > 1 ise L nin kökü R ye, |R| > |L| ise R nin kökü L ye taşınır. Medyan: boyutlar eşitse (L.max + R.min)/2, değilse L.max. Ekleme ve dengeleme O(log n), medyan okuma O(1). Puanlama: iki heap fikri (4), ekleme ve dengeleme kuralı (4), medyanın hesaplanması (2).
> Bu yapı "iki heap ile çalışan medyan" olarak bilinir ve sık sorulan bir mülakat sorusudur.
