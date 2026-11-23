# 5. Hafta: Kuyruk (Queue)

## kolay

? coktan
Kuyruk veri yapısı hangi prensiple çalışır?
* FIFO (ilk giren ilk çıkar)
- LIFO (son giren ilk çıkar)
- Rastgele çıkış
- En büyük önce
- En küçük önce
> Kuyrukta ilk eklenen eleman ilk çıkarılır.

? coktan
Boş bir kuyruğa sırasıyla 5, 8, 2 eklenip bir dequeue yapılırsa önde hangi eleman kalır?
- 5
* 8
- 2
- Kuyruk boştur
- Tanımsız
> dequeue en öndeki 5 i çıkarır; önde 8 kalır.

? coktan
Aşağıdakilerden hangisi kuyruğun tipik kullanım alanıdır?
- Geri al (undo) işlemi
- Parantez denetimi
* Yazıcıya gönderilen işlerin sırayla basılması
- Fonksiyon çağrı yönetimi
- Postfix değerlendirme
> Yazıcı işleri geliş sırasıyla (FIFO) işlenir; diğerleri yığın kullanır.

? coktan
Kuyruğa eleman ekleme ve çıkarma işlemlerinin adları nelerdir?
- push / pop
* enqueue / dequeue
- insert / find
- add / peek
- put / top
> Kuyrukta ekleme enqueue (arkaya), çıkarma dequeue (önden) olarak adlandırılır.

? coktan
Kuyrukta eleman ekleme hangi uçtan, çıkarma hangi uçtan yapılır?
* Ekleme arkadan (rear), çıkarma önden (front)
- Ekleme önden, çıkarma arkadan
- İkisi de önden
- İkisi de arkadan
- Her ikisi de ortadan
> FIFO için elemanlar arkaya eklenir ve önden alınır.

? dy
Bağlı liste ile gerçeklenen bir kuyrukta head ve tail işaretçileri tutulursa enqueue ve dequeue O(1) dir.
= doğru
> enqueue tail e, dequeue head den yapılır; ikisi de sabit sayıda işaretçi günceller.

? dy
Dairesel kuyruk, dizinin başında boşalan yerleri tekrar kullanabilmek için tasarlanmıştır.
= doğru
> Basit dizi kuyruğunda front ilerledikçe baştaki hücreler boşa gider; dairesel yapıda indeksler mod ile başa döner.

? klasik
Kuyruk ile yığın arasındaki farkı açıklayınız ve her biri için gerçek hayattan birer örnek veriniz.
= Yığın LIFO çalışır: son eklenen ilk çıkar; ekleme ve çıkarma aynı uçtan (tepe) yapılır. Örnek: üst üste konan tabaklar, tarayıcı geri tuşu. Kuyruk FIFO çalışır: ilk eklenen ilk çıkar; ekleme arkadan, çıkarma önden yapılır. Örnek: bankadaki müşteri sırası, yazıcı iş kuyruğu. Puanlama: iki prensip doğru (6), uygun örnekler (4).
> İki yapı da O(1) ekleme/çıkarma sağlar; fark çıkış sırasındadır.

## orta

? coktan
Kapasitesi N olan dizi tabanlı dairesel kuyrukta rear indeksinin bir sonraki konumu nasıl hesaplanır?
- rear + 1
* (rear + 1) % N
- (rear − 1) % N
- rear × 2 % N
- N − rear
> Mod alma, dizinin sonuna gelindiğinde başa dönmeyi sağlar.

? coktan
Kapasitesi 5 olan dairesel kuyrukta front = 3 ve rear = 1 dir (front ilk elemanı, rear son elemanı gösterir ve kuyruk boş değildir). Kuyrukta kaç eleman vardır?
- 1
- 2
- 3
* 4
- 5
> Elemanlar 3, 4, 0, 1 indekslerindedir. Formül: (rear − front + N) % N + 1 = (1 − 3 + 5) % 5 + 1 = 4.

? coktan
Dairesel kuyrukta front == rear koşulu hem boş hem dolu durumda oluşabiliyorsa bu belirsizlik nasıl giderilir?
- Kuyruk kapasitesi iki katına çıkarılır
* Ayrı bir eleman sayacı tutulur ya da dizide bir hücre her zaman boş bırakılır
- front her zaman 0 tutulur
- rear negatif yapılır
- Belirsizlik giderilemez
> Sayaç tutmak ya da (rear + 1) % N == front durumunu "dolu" saymak iki yaygın çözümdür.

? coktan
Bir diziyle gerçeklenen basit (dairesel olmayan) kuyrukta dequeue sırasında tüm elemanlar başa kaydırılırsa dequeue un karmaşıklığı ne olur?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Kalan n − 1 elemanın her biri bir konum sola taşınır.

? coktan
Graf üzerinde genişlik öncelikli arama (BFS) hangi veri yapısını kullanır?
- Yığın
* Kuyruk
- İkili arama ağacı
- Hash tablosu
- Heap
> BFS, düğümleri keşfedildikleri sırayla işlemek için FIFO kuyruğu kullanır.

? dy
Deque (çift uçlu kuyruk) veri yapısında her iki uçtan da ekleme ve çıkarma yapılabilir.
= doğru
> Deque hem yığın hem kuyruk gibi kullanılabilir.

? dy
Öncelikli kuyrukta elemanlar her zaman ekleme sırasıyla çıkarılır.
= yanlış
> Öncelikli kuyrukta en yüksek (veya en düşük) öncelikli eleman önce çıkar; ekleme sırası belirleyici değildir.

? klasik
Kapasitesi 4 olan boş bir dairesel kuyrukta (front = 0, rear = −1, sayac = 0) şu işlemler sırayla yapılıyor: enqueue(A), enqueue(B), enqueue(C), dequeue, enqueue(D), enqueue(E), dequeue. Her işlemden sonra front, rear ve dizinin içeriğini gösteriniz.
= enqueue(A): rear=0, [A,_,_,_], front=0. enqueue(B): rear=1, [A,B,_,_]. enqueue(C): rear=2, [A,B,C,_]. dequeue → A, front=1. enqueue(D): rear=3, [_,B,C,D]. enqueue(E): rear=(3+1)%4=0, [E,B,C,D] (dolu, sayac=4). dequeue → B, front=2. Son durum: front=2, rear=0, kuyruk sırası C, D, E. Puanlama: mod ile başa dönüş (4), doğru front/rear değerleri (4), son sıra (2).
> E nin dizinin 0. hücresine yazılması dairesel yapının özüdür.

## zor

? coktan
İki yığın kullanarak kuyruk gerçeklenir (giriş yığını ve çıkış yığını; çıkış boşken giriş yığınındaki her şey çıkışa aktarılır). n işlemlik herhangi bir dizi için dequeue un amortize maliyeti nedir?
* O(1)
- O(log n)
- O(n)
- O(√n)
- O(n²)
> Her eleman en fazla bir kez girişe, bir kez çıkışa aktarılır ve bir kez çıkar; toplam O(n), işlem başına O(1).

? coktan
İki yığınla kuyruk gerçeklemesinde tek bir dequeue işleminin en kötü durum maliyeti nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Çıkış yığını boşken giriş yığınındaki n eleman aktarılır; amortize O(1) olsa da tek işlem O(n) sürebilir.

? coktan
Kayan pencere (sliding window) maksimumu probleminde, n elemanlı dizide her k uzunluklu pencerenin en büyük elemanını bulmak için deque kullanan algoritmanın karmaşıklığı nedir?
- O(nk)
- O(n log k)
* O(n)
- O(k log n)
- O(n²)
> Deque de azalan sırada indeksler tutulur; her indeks en fazla bir kez eklenip bir kez çıkarılır.

? coktan
Kapasitesi N olan, bir hücreyi boş bırakarak dolu/boş ayrımı yapan dairesel kuyrukta en fazla kaç eleman saklanabilir?
- N
* N − 1
- N + 1
- N / 2
- 2N
> Dolu koşulu (rear + 1) % N == front olduğu için bir hücre daima boş kalır.

? coktan
Bir kuyruktaki elemanları yalnızca bir yığın (ve kuyruk işlemleri) kullanarak ters çevirmenin karmaşıklığı nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Tüm elemanlar kuyruktan çıkarılıp yığına konur, sonra yığından çıkarılıp kuyruğa eklenir: 2n işlem.

? dy
İki kuyruk kullanarak hem push hem pop işlemleri O(1) olan bir yığın gerçeklemek mümkündür.
= yanlış
> İki kuyrukla yığında push veya pop dan biri O(n) olur; son elemana ulaşmak için diğerleri aktarılmalıdır.

? dy
Çok iş parçacıklı sistemlerde üretici-tüketici problemi genellikle sınırlı (bounded) bir dairesel kuyruk ile çözülür.
= doğru
> Sabit boyutlu dairesel tampon, üreticinin eklediği ve tüketicinin çıkardığı ortak alandır.

? klasik
İki yığın kullanarak bir kuyruğu gerçekleyiniz. enqueue ve dequeue işlemlerini açıklayınız ve n işlem için toplam maliyetin O(n) olduğunu gösteriniz.
= Giriş (G) ve çıkış (Ç) yığınları tutulur. enqueue(x): G.push(x). dequeue: Ç boşsa G boşalana kadar G.pop() edilip Ç.push() yapılır (sıra tersine döner, en eski eleman Ç nin tepesine gelir); sonra Ç.pop() döndürülür. Analiz: her eleman en fazla bir kez G ye konur, bir kez G den alınıp Ç ye aktarılır ve bir kez Ç den çıkar; yani eleman başına en fazla 4 yığın işlemi. n işlemde toplam O(n), işlem başına amortize O(1). Puanlama: doğru gerçekleme (5), aktarmanın yalnızca Ç boşken yapılması (2), amortize analiz (3).
> Ç boş değilken aktarma yapılırsa FIFO sırası bozulur.
