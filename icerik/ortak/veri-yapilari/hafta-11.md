# 11. Hafta: Öncelik Kuyrukları ve Heap

## kolay

? coktan
Min-heap'te en küçük eleman nerededir?
* Kökte
- En soldaki yaprakta
- Son elemanda
- Herhangi bir yaprakta
- Dizinin ortasında
> Her düğüm çocuklarından küçük veya eşit olduğu için.

? coktan
İkili heap hangi tür ikili ağaçtır?
- Mükemmel
* Tam (complete)
- Dejenere
- İkili arama ağacı
- AVL
> Son seviye hariç dolu ve son seviye soldan sağa doludur.

? coktan
0'dan indisli dizi gösteriminde indis i'deki düğümün sol çocuğu hangi indistedir?
- 2i
- 2i + 2
* 2i + 1
- i + 1
- (i − 1)/2
> Sağ çocuk 2i + 2, ebeveyn ⌊(i − 1)/2⌋.

? coktan
İkili heap'e eleman eklemenin karmaşıklığı nedir?
- O(1)
- O(n)
- O(n log n)
* O(log n)
- O(√n)
> En fazla ağacın yüksekliği kadar yukarı taşıma yapılır.

? coktan
Min-heap'te en küçük elemana bakmanın (çıkarmadan) karmaşıklığı nedir?
- O(log n)
- O(n)
- O(n log n)
- O(h)
* O(1)
> Kökteki elemandır: h[0].

? coktan
Heap sort'un en kötü durum karmaşıklığı nedir?
* O(n log n)
- O(n)
- O(n²)
- O(log n)
- O(n²) ortalama, O(n log n) en iyi
> Her durumda O(n log n)'dir.

? dy
Heap'in dizi gösteriminde kardeş düğümler arasında belirli bir sıra (küçükten büyüğe) vardır.
= yanlış
> Heap yalnızca ebeveyn-çocuk sırasını garanti eder.

? dy
Max-heap'te her düğüm, çocuklarından büyük veya eşittir.
= doğru
> Bu yüzden en büyük eleman köktedir.

? klasik
Öncelik kuyruğu ADT'sini tanımlayınız ve dört farklı gerçeklemesini (sırasız dizi, sıralı dizi, dengeli BST, ikili heap) ekleme ve en küçüğü çıkarma karmaşıklıkları bakımından karşılaştırınız.
= Elemanların önceliklerine göre çıkarıldığı ADT: ekle, en öncelikliyi çıkar, en öncelikliye bak. Sırasız dizi: ekleme O(1), çıkarma O(n). Sıralı dizi: ekleme O(n), çıkarma O(1). Dengeli BST: ikisi de O(log n). İkili heap: ikisi de O(log n), bakma O(1), dizi tabanlı ve basit. Puanlama: tanım 2, dört gerçekleme 2'şer.
> Heap, basitliği ve sabit çarpanlarının küçüklüğü nedeniyle tercih edilir.

? klasik
Boş bir min-heap'e 10, 4, 15, 20, 3, 8 sırasıyla ekleniyor. Her eklemeden sonra dizinin hâlini yazınız.
= [10] → 4: [4, 10] → 15: [4, 10, 15] → 20: [4, 10, 15, 20] → 3: sona eklenir, 10 ile ve sonra 4 ile yer değiştirir: [3, 4, 15, 20, 10] → 8: sona eklenir, 15 ile yer değiştirir: [3, 4, 8, 20, 10, 15]. Puanlama: her ekleme 1,5, son durum 1.
> Yeni eleman her zaman sona eklenip yukarı taşınır.

? klasik
Min-heap [3, 4, 8, 20, 10, 15]'ten en küçük eleman çıkarılıyor. Adımları ve sonuç diziyi yazınız.
= Kök 3 döndürülür. Son eleman 15 köke taşınır: [15, 4, 8, 20, 10]. Çocuklar 4 ve 8; küçük olan 4 ile yer değiştir: [4, 15, 8, 20, 10]. 15'in çocukları 20 ve 10; küçük olan 10 ile yer değiştir: [4, 10, 8, 20, 15]. Puanlama: kök ve son eleman 3, aşağı taşıma adımları 5, sonuç 2.
> Her adımda daha küçük çocukla yer değiştirilir.

? klasik
Bir dizinin min-heap olup olmadığını kontrol eden fonksiyonu yazınız. [1, 3, 6, 5, 9, 8] ve [1, 3, 2, 5, 4, 1] için sonuçları veriniz.
=
```c
int minHeapMi(int h[], int n) {
    for (int i = 0; i < n; i++) {
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && h[i] > h[l])
            return 0;
        if (r < n && h[i] > h[r])
            return 0;
    }
    return 1;
}
```
[1, 3, 6, 5, 9, 8] → heap. [1, 3, 2, 5, 4, 1] → değil (indis 2'deki 2, çocuğu indis 5'teki 1'den büyük). Puanlama: fonksiyon 6, iki sonuç 2+2.
> Yalnızca iç düğümleri (i < n/2) kontrol etmek yeterlidir.

? klasik
Min-heap'e ekleme (yukarı taşıma) fonksiyonunu C ile yazınız.
=
```c
void ekle(int h[], int *n, int x) {
    int i = (*n)++;
    h[i] = x;
    while (i > 0 && h[i] < h[(i - 1) / 2]) {
        int p = (i - 1) / 2;
        int t = h[i];
        h[i] = h[p];
        h[p] = t;
        i = p;
    }
}
```
Puanlama: sona ekleme 3, ebeveyn karşılaştırması 4, takas ve ilerleme 3.
> Döngü köke ulaşınca veya ebeveyn daha küçük olunca biter.

? klasik
Heap'in neden dizide saklanabildiğini ve bunun bağlı yapıya göre avantajlarını açıklayınız.
= Heap tam ikili ağaç olduğundan seviye seviye soldan sağa numaralandırıldığında dizide boşluk kalmaz; çocuk ve ebeveyn indisleri formülle (2i + 1, 2i + 2, ⌊(i − 1)/2⌋) hesaplanır. Avantajlar: işaretçi gerekmez (bellek tasarrufu), elemanlar ardışık olduğundan önbellek dostudur, sona ekleme ve son elemanı alma O(1)'dir, malloc/free maliyeti yoktur. Puanlama: neden 4, avantajlar 6.
> Seyrek veya dengesiz ağaçlar dizide çok yer harcar; heap'te bu sorun yoktur.

## orta

? coktan
Boş bir max-heap'e 5, 12, 3, 17, 8, 20, 1 sırasıyla eklenirse son dizi nedir?
- [20, 17, 12, 8, 5, 3, 1]
* [20, 12, 17, 5, 8, 3, 1]
- [20, 12, 17, 8, 5, 3, 1]
- [1, 3, 5, 8, 12, 17, 20]
- [20, 17, 12, 5, 8, 3, 1]
> Her eleman sona eklenip yukarı taşınır.

? coktan
[4, 10, 3, 5, 1] dizisinden build-heap ile max-heap oluşturulursa sonuç nedir?
- [10, 4, 5, 3, 1]
- [10, 5, 4, 3, 1]
* [10, 5, 3, 4, 1]
- [1, 3, 4, 5, 10]
- [10, 4, 3, 5, 1]
> Önce indis 1 (10, çocukları 5 ve 1: değişmez), sonra indis 0 (4 ↔ 10, sonra 4 ↔ 5).

? coktan
n elemanlı bir diziden build-heap (aşağı taşımalarla) yöntemiyle heap oluşturmanın karmaşıklığı nedir?
- O(n log n)
- O(log n)
- O(n²)
* O(n)
- O(1)
> Düğümlerin çoğu yapraklara yakın olduğundan toplam iş doğrusaldır.

? coktan
Heap sort hakkında hangisi doğrudur?
- Kararlıdır
- O(n) ek bellek gerektirir
- En kötü durumda O(n²)'dir
- Yalnızca tam sayılarla çalışır
* Yerindedir (O(1) ek bellek) ve kararlı değildir
> Takaslar eşit elemanların sırasını bozabilir.

? coktan
[20, 12, 17, 5, 8, 3, 1] max-heap'inden en büyük eleman çıkarılırsa yeni dizi nedir?
* [17, 12, 3, 5, 8, 1]
- [17, 12, 1, 5, 8, 3]
- [12, 17, 3, 5, 8, 1]
- [17, 8, 12, 5, 3, 1]
- [1, 12, 17, 5, 8, 3]
> 1 köke gelir, 17 ile, sonra 3 ile yer değiştirir.

? coktan
Python'un heapq modülü varsayılan olarak hangi tür heap kullanır?
- Max-heap
* Min-heap
- İkisi de
- AVL
- Fibonacci heap
> Max-heap için değerler negatif saklanır.

? dy
n elemanı boş bir heap'e tek tek eklemek ile build-heap yöntemi asimptotik olarak aynı maliyettedir.
= yanlış
> Tek tek ekleme O(n log n), build-heap O(n)'dir.

? dy
Heap'te en büyük elemanı (min-heap'te) bulmak için yalnızca yapraklara bakmak yeterlidir.
= doğru
> En büyük eleman bir yaprakta olmalıdır; ama yapraklar n/2 tane olduğundan yine O(n) sürer.

? klasik
[9, 5, 2, 7, 1, 8] dizisinden build-heap yöntemiyle min-heap oluşturunuz; her aşağı taşıma adımını gösteriniz.
= n = 6, son iç düğüm indis 2. i = 2 (2): çocuğu 8 (indis 5) ⇒ değişmez. i = 1 (5): çocukları 7, 1 ⇒ 1 ile yer değiştir: [9, 1, 2, 7, 5, 8]. i = 0 (9): çocukları 1, 2 ⇒ 1 ile yer değiştir: [1, 9, 2, 7, 5, 8]; 9'un çocukları 7, 5 ⇒ 5 ile yer değiştir: [1, 5, 2, 7, 9, 8]. Puanlama: başlangıç indisi 2, üç adım 6, sonuç 2. {{neden: Aşağı taşımaya başlamak için son iç düğüm indisini bul ¦ Bu düğümü çocuğuyla karşılaştır ¦ Ebeveyn çocuktan küçük olduğundan yer değiştirme yapma ¦ Bu düğümü iki çocuğuyla karşılaştır ¦ Daha küçük olan çocukla yer değiştir ¦ Kök düğümü iki çocuğuyla karşılaştır ¦ En küçük çocukla yer değiştirip yeni konumda çocukları kontrol et ¦ Daha küçük çocukla yer değiştirerek aşağı taşımayı bitir}}
> Aşağı taşıma, alt ağaçlar zaten heap olduğunda doğru çalışır; bu yüzden aşağıdan yukarı gidilir.

? klasik
Heap sort algoritmasını açıklayınız ve [4, 10, 3, 5, 1] dizisini artan sırada sıralayınız (her takastan sonra diziyi gösteriniz).
= 1) Max-heap oluştur: [10, 5, 3, 4, 1]. 2) Kökü sondakiyle takas et, boyutu azalt, kökte aşağı taşı. [1, 5, 3, 4 | 10] → [5, 4, 3, 1 | 10]. [1, 4, 3 | 5, 10] → [4, 1, 3 | 5, 10]. [3, 1 | 4, 5, 10]. [1 | 3, 4, 5, 10]. Sonuç [1, 3, 4, 5, 10]. Puanlama: algoritma 3, heap oluşturma 2, adımlar 4, sonuç 1.
> Artan sıra için max-heap, azalan sıra için min-heap kullanılır.

? klasik
Min-heap'te aşağı taşıma (sift-down) fonksiyonunu C ile yazınız; neden daha küçük çocukla yer değiştirilmesi gerektiğini açıklayınız.
=
```c
void asagi(int h[], int n, int i) {
    while (1) {
        int l = 2 * i + 1, r = 2 * i + 2, k = i;
        if (l < n && h[l] < h[k])
            k = l;
        if (r < n && h[r] < h[k])
            k = r;
        if (k == i)
            break;
        int t = h[i];
        h[i] = h[k];
        h[k] = t;
        i = k;
    }
}
```
Daha büyük çocukla yer değiştirilirse yukarı çıkan değer diğer çocuktan büyük olabilir ve heap özelliği bozulur. Puanlama: fonksiyon 6, açıklama 4.
> Örnek: 15'in çocukları 4 ve 8 iken 8 ile yer değiştirmek 8'i 4'ün ebeveyni yapar (8 > 4).

? klasik
Build-heap'in neden O(n log n) değil O(n) olduğunu açıklayınız.
= Yüksekliği h olan düğümler en fazla h adım aşağı iner; h yüksekliğindeki düğüm sayısı en fazla ⌈n/2^(h+1)⌉'dir. Toplam iş Σ h · n/2^(h+1) = n · Σ h/2^(h+1) ≤ n (seri yakınsar). Düğümlerin yarısı yapraktır ve hiç inmez; çeyreği en fazla 1 adım iner… Pahalı aşağı taşımalar yalnızca kök civarındaki az sayıda düğümde olur. Puanlama: gözlem 4, toplam 4, sonuç 2.
> Tek tek eklemede ise düğümlerin çoğu (yapraklar) en uzun yolu yukarı çıkabilir.

? klasik
Max-heap [20, 12, 17, 5, 8, 3, 1]'den en büyük eleman çıkarılıyor. Adımları ve sonucu yazınız; ardından 15 eklenince sonucu bulunuz.
= Çıkarma: 20 döner; 1 köke: [1, 12, 17, 5, 8, 3]; büyük çocuk 17 ile: [17, 12, 1, 5, 8, 3]; 1'in çocuğu 3 ile: [17, 12, 3, 5, 8, 1]. Ekleme 15: sona [17, 12, 3, 5, 8, 1, 15]; ebeveyn 3 ile: [17, 12, 15, 5, 8, 1, 3]; ebeveyn 17 > 15 ⇒ dur. Puanlama: çıkarma 5, ekleme 5.
> Max-heap'te aşağı taşırken daha büyük çocuk seçilir.

? klasik
Bir sayı akışında en büyük k elemanı (ör. k = 3) bulmak için min-heap'in nasıl kullanılacağını açıklayınız; karmaşıklığını yazınız. [5, 1, 9, 3, 7, 6, 2] için sonucu veriniz.
= Boyutu k olan bir min-heap tutulur. Her yeni sayı: heap k'den küçükse eklenir; değilse ve sayı kökten (k büyüğün en küçüğü) büyükse kök çıkarılıp sayı eklenir. Sonda heap en büyük k elemanı içerir. Her işlem O(log k) ⇒ toplam O(n log k), bellek O(k). Örnek: en büyük 3 eleman 9, 7, 6. Puanlama: yöntem 5, karmaşıklık 3, sonuç 2.
> Max-heap kullanılsaydı tüm elemanları saklamak gerekirdi (O(n) bellek).

## zor

? coktan
n = 10 elemanlı bir heap'in yüksekliği kaçtır?
- 2
- 4
* 3
- 10
- 5
> ⌊log₂10⌋ = 3. {{neden: Tam ikili ağaç yükseklik formülünde n değerini yerine koy}}

? coktan
Min-heap'te herhangi bir anahtarın değeri azaltıldığında (decrease-key) hangi işlem uygulanır?
- Aşağı taşıma
- Build-heap
- Dönme
* Yukarı taşıma
- Hiçbir işlem
> Değer küçüldüğü için ebeveyninden küçük olabilir.

? coktan
Heap'te rastgele bir elemanı (indisi bilinen) silmenin karmaşıklığı nedir?
- O(1)
- O(n)
- O(n log n)
- O(√n)
* O(log n)
> Son eleman o konuma taşınır ve gerekirse yukarı ya da aşağı taşıma yapılır.

? coktan
Heap'te belirli bir değeri aramanın (indisi bilinmiyorsa) karmaşıklığı nedir?
* O(n)
- O(1)
- O(log n)
- O(n log n)
- O(h)
> Heap arama için düzenlenmemiştir; tüm elemanlar taranabilir.

? coktan
[2, 4, 3, 8, 5, 7] dizisi için doğru ifade hangisidir?
- Bir max-heap'tir
* Bir min-heap'tir
- Heap değildir
- Sıralı olduğu için heap'tir
- İkili arama ağacıdır
> Her ebeveyn çocuklarından küçüktür: 2 ≤ 4, 3; 4 ≤ 8, 5; 3 ≤ 7. {{neden: Kök düğümün her iki çocuğundan küçük olduğunu kontrol et ¦ İkinci düğümün çocuklarından küçük olduğunu kontrol et ¦ Üçüncü düğümün çocuğundan küçük olduğunu kontrol et}}

? coktan
Bir veri akışının ortancasını (medyan) her yeni elemanda O(log n)'de güncellemek için hangi yapı kullanılır?
- Tek bir min-heap
- Sıralı dizi
* Bir max-heap (küçük yarı) ve bir min-heap (büyük yarı)
- Yığın
- Hash tablosu
> İki heap'in kökleri ortancayı verir; boyutlar dengeli tutulur.

? dy
Elemanları farklı bir dizide heap sort'un en iyi durumu (ör. zaten sıralı dizi) O(n)'dir.
= yanlış
> Çıkarma adımları her durumda O(n log n) sürer.

? klasik
Dijkstra en kısa yol algoritmasında öncelik kuyruğunun rolünü açıklayınız; heap kullanılmasının algoritmanın karmaşıklığını nasıl etkilediğini belirtiniz (V düğüm, E kenar).
= Dijkstra her adımda henüz kesinleşmemiş düğümler arasından en küçük uzaklığa sahip olanı seçer; öncelik kuyruğu bu seçimi verimli yapar ve uzaklık güncellemelerinde decrease-key kullanılır. Basit dizi ile her seçim O(V) ⇒ O(V²). İkili heap ile her seçim ve güncelleme O(log V) ⇒ O((V + E) log V). Seyrek graflarda heap çok daha hızlıdır. Puanlama: rol 4, iki karmaşıklık 4, yorum 2.
> Fibonacci heap ile teorik olarak O(E + V log V) elde edilir.

? klasik
Heap sort ile birleştirmeli sıralamayı (merge sort) zaman, ek bellek ve kararlılık açısından karşılaştırınız.
= İkisi de en kötü durumda O(n log n). Ek bellek: heap sort O(1) (yerinde), merge sort dizilerde O(n). Kararlılık: merge sort kararlıdır, heap sort değildir. Pratikte heap sort önbellek açısından daha az dostudur (uzak indislere atlar); merge sort bağlı listelerde ve dış sıralamada tercih edilir. Puanlama: zaman 2, bellek 3, kararlılık 3, pratik yorum 2.
> Hiçbir sıralama algoritması tüm ölçütlerde en iyi değildir.

? klasik
Bir max-heap'te k'inci en büyük elemanı bulmak için iki yöntemi karşılaştırınız: (a) k kez çıkarma, (b) n elemanlı diziden boyutu k olan min-heap kullanma.
= (a) Max-heap oluşturma O(n) + k çıkarma O(k log n) ⇒ O(n + k log n); heap değiştirilir. (b) İlk k eleman min-heap; kalan n − k eleman için köken büyükse yer değiştir ⇒ O(n log k), bellek O(k); sonuç kökteki eleman. k küçükse ikisi de hızlıdır; (b) akış verisinde (tüm veri bellekte değilken) uygundur. Puanlama: (a) 4, (b) 4, karşılaştırma 2.
> Quickselect ortalama O(n)'de aynı işi yapar.

? klasik
Bir hastanenin acil servisinde hastalar (ad, aciliyet 1–5) geliyor; en yüksek aciliyetli hasta önce muayene edilmeli, eşit aciliyette önce gelen önce. Bu sistemi heap ile nasıl tasarlarsınız? Heap'in kararlı olmamasından doğan sorunu nasıl çözersiniz?
= Max-heap'te öncelik anahtarı (aciliyet, −geliş_sırası) çifti olarak tutulur: önce aciliyet büyük olan, eşitse geliş numarası küçük olan önce çıkar. Heap kararlı olmadığından yalnızca aciliyet kullanılsaydı eşit aciliyetli hastaların sırası bozulabilirdi; geliş sayacı eklenerek her anahtar benzersiz ve sıra deterministik olur. Ekleme ve çıkarma O(log n). Puanlama: anahtar tasarımı 4, kararlılık sorunu ve çözümü 4, karmaşıklık 2.
> Bileşik anahtar, öncelik kuyruklarında FIFO davranışını korumanın standart yoludur.

? klasik
Huffman kodlamasında min-heap'in nasıl kullanıldığını açıklayınız. Frekansları a:5, b:9, c:12, d:13 olan karakterler için ağacın oluşum adımlarını gösteriniz.
= Her karakter frekansıyla bir düğüm olarak min-heap'e eklenir. Heap'te tek düğüm kalana kadar: en küçük iki düğüm çıkarılır, frekansları toplamı olan yeni bir düğümün çocukları yapılır ve heap'e eklenir. Adımlar: {5, 9, 12, 13} → 5 + 9 = 14 → {12, 13, 14} → 12 + 13 = 25 → {14, 25} → 14 + 25 = 39 (kök). Sık geçen karakterler köke yakın olur, daha kısa kod alır. Puanlama: yöntem 4, adımlar 5, yorum 1. {{neden: Her adımda en küçük iki frekansı birleştirip heap'e geri ekle}}
> n karakter için O(n log n).

## kolay

? klasik
0'dan indisli heap dizisinde indis 5'teki düğümün ebeveynini ve çocuklarını bulunuz. 10 elemanlı bir heap'te yaprak düğümler hangi indislerdedir?
= Ebeveyn ⌊(5 − 1)/2⌋ = 2; çocuklar 2·5 + 1 = 11 ve 12 (10 elemanlı heap'te yoktur, yani indis 5 yapraktır). 10 elemanlı heap'te iç düğümler 0–4, yapraklar 5–9 indislerindedir (⌊n/2⌋ = 5'ten itibaren). Puanlama: ebeveyn 2, çocuklar 3, yapraklar 5.
> Yapraklar dizinin ikinci yarısını oluşturur.

? klasik
Min-heap ile ikili arama ağacının (BST) farkını sıralama özelliği, en küçük elemanı bulma ve belirli bir değeri arama açısından açıklayınız.
= Sıralama: BST'de sol < kök < sağ (tüm alt ağaç); min-heap'te yalnızca ebeveyn ≤ çocuklar, kardeşler arasında sıra yok. En küçük: heap'te kökte, O(1); BST'de en soldaki düğüm, O(h). Değer arama: BST'de O(h); heap'te O(n). Heap öncelik kuyruğu, BST sıralı arama için uygundur. Puanlama: sıralama özelliği 4, en küçük 3, arama 3.
> Heap tam ağaç olduğundan yüksekliği her zaman ⌊log₂n⌋'dir; BST'nin yüksekliği ekleme sırasına bağlıdır.

## orta

? klasik
Boş bir min-heap'e 7, 2, 9, 4 eklenip ardından iki kez en küçük çıkarılıyor. Her adımdan sonra diziyi ve çıkarılan değerleri yazınız.
= 7: [7]; 2: [2, 7]; 9: [2, 7, 9]; 4: sona → 7 ile yer değiştir → [2, 4, 9, 7]. Çıkar: 2 döner; 7 köke: [7, 4, 9] → 4 ile: [4, 7, 9]. Çıkar: 4 döner; 9 köke: [9, 7] → 7 ile: [7, 9]. Çıkarılanlar 2, 4. Puanlama: eklemeler 4, çıkarmalar 4, sonuç 2.
> Ardışık çıkarmalar elemanları artan sırada verir; heap sort'un temeli budur.
