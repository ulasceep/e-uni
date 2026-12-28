# 6. Hafta: Kuyruk (Queue) ve Uygulamaları

## kolay

? coktan
Kuyruk veri yapısı hangi ilkeyle çalışır?
* FIFO (ilk giren ilk çıkar)
- LIFO (son giren ilk çıkar)
- Önceliğe göre
- Rastgele
- Alfabetik
> Elemanlar arkadan eklenir, önden çıkarılır.

? coktan
Boş bir kuyruğa enqueue 5, enqueue 3, dequeue, enqueue 7, enqueue 2, dequeue, enqueue 9 uygulanırsa kuyrukta (önden arkaya) neler kalır?
- 5 3 7
* 7 2 9
- 9 2 7
- 3 7 2 9
- 5 7 9
> dequeue'lar sırasıyla 5 ve 3'ü çıkarır.

? coktan
Yazıcıya gönderilen belgelerin geliş sırasıyla yazdırılması için hangi yapı uygundur?
- Yığın
- İkili arama ağacı
* Kuyruk
- Hash tablosu
- Heap
> İlk gelen ilk yazdırılır.

? coktan
Dairesel kuyrukta arka indisi nasıl ilerletilir (dizi boyutu N)?
- arka = arka + 1
- arka = arka − 1
- arka = N − arka
* arka = (arka + 1) % N
- arka = 0
> Mod işlemi dizinin sonundan başa sarılmayı sağlar.

? coktan
Kuyruğun her iki ucundan ekleme ve çıkarma yapılabilen türüne ne denir?
- Öncelik kuyruğu
- Dairesel liste
- Yığın
- Ağaç
* Deque (çift uçlu kuyruk)
> Double-ended queue.

? coktan
Bağlı liste ile gerçeklenen kuyrukta ön ve arka için hangi seçim her iki işlemi O(1) yapar?
* Ön = listenin başı, arka = listenin sonu (kuyruk işaretçisiyle)
- Ön = listenin sonu, arka = listenin başı
- İkisi de baş
- İkisi de son
- Fark etmez
> Baştan silme ve kuyruk işaretçisiyle sona ekleme O(1)'dir.

? dy
Kuyrukta ekleme ve çıkarma aynı uçtan yapılır.
= yanlış
> Ekleme arkadan, çıkarma önden yapılır.

? dy
Graflarda genişlik öncelikli arama (BFS) kuyruk kullanır.
= doğru
> Keşfedilen düğümler sırayla işlenir.

? klasik
Kuyruk ADT'sinin işlemlerini ve karmaşıklıklarını yazınız; yığın ile kuyruk arasındaki farkı birer günlük hayat örneğiyle açıklayınız.
= enqueue (arkaya ekle), dequeue (önden çıkar), front/peek, bos_mu; hepsi O(1). Yığın LIFO'dur (üst üste tabaklar: son konan ilk alınır), kuyruk FIFO'dur (banka sırası: ilk gelen ilk hizmet alır). Puanlama: işlemler 4, karmaşıklık 2, fark ve örnekler 4.
> Seçim, işlenme sırasının nasıl olması gerektiğine bağlıdır.

? klasik
Basit (dairesel olmayan) dizi tabanlı kuyruğun sorununu açıklayınız; dairesel kuyruğun bu sorunu nasıl çözdüğünü belirtiniz.
= Basit dizide ön ve arka hep ileri gider; dequeue edilen baştaki hücreler bir daha kullanılamaz. Arka dizinin sonuna ulaşınca, başta boş yer olsa bile kuyruk dolu görünür; elemanları kaydırmak ise her dequeue'yu O(n) yapar. Dairesel kuyrukta indisler mod N ile ilerler; arka sona ulaşınca başa sarılıp boşalan hücreleri kullanır, işlemler O(1) kalır. Puanlama: sorun 5, çözüm 5.
> Dizi bir halka gibi düşünülür.

? klasik
Sayaçlı dairesel kuyruğun (on, arka, sayi) C struct'ını ve enqueue/dequeue fonksiyonlarını yazınız.
=
```c
typedef struct {
    int veri[N];
    int on, arka, sayi;
} Kuyruk;
```
baslat: on = 0, arka = −1, sayi = 0.
```c
int enqueue(Kuyruk *k, int x) {
    if (k->sayi == N)
        return 0;
    k->arka = (k->arka + 1) % N;
    k->veri[k->arka] = x;
    k->sayi++;
    return 1;
}
int dequeue(Kuyruk *k, int *x) {
    if (k->sayi == 0)
        return 0;
    *x = k->veri[k->on];
    k->on = (k->on + 1) % N;
    k->sayi--;
    return 1;
}
```
Puanlama: struct ve başlatma 2, enqueue 4, dequeue 4.
> Sayaç, dolu/boş ayrımını kolaylaştırır.

? klasik
Kuyruğun dört gerçek hayat veya bilgisayar bilimi uygulamasını yazınız.
= Yazıcı kuyruğu; işletim sisteminde süreç zamanlama (round-robin); BFS ile graf gezinme; klavye/ağ tamponları (buffer); çağrı merkezi bekleme hattı; banka simülasyonu. Puanlama: her uygulama 2,5.
> Ortak nokta: işlerin geliş sırasıyla adil biçimde işlenmesi.

? klasik
Bağlı liste ile kuyruğun enqueue fonksiyonunu yazınız; boş kuyruk durumunu ele alınız.
=
```c
void enqueue(Kuyruk *k, int x) {
    Dugum *d = yeni(x);
    if (k->arka)
        k->arka->sonraki = d;
    else
        k->on = d;
    k->arka = d;
}
```
Kuyruk boşken hem on hem arka yeni düğümü göstermelidir. Puanlama: düğüm oluşturma 2, boş durum 4, arka güncelleme 4.
> Kuyruk işaretçisi sayesinde sona ekleme O(1)'dir.

? klasik
Boş bir kuyruğa enqueue(4), enqueue(8), dequeue(), enqueue(1), front(), enqueue(6), dequeue(), dequeue() uygulanıyor. Dönen değerleri ve sonunda kuyruğun içeriğini yazınız.
= [4] → [4 8] → dequeue: 4, [8] → [8 1] → front: 8 → [8 1 6] → dequeue: 8 → dequeue: 1 → son: [6]. Puanlama: dönen değerler 6, son durum 4.
> front kuyruğu değiştirmez.

## orta

? coktan
N = 5 sayaçlı dairesel kuyruğa 10, 20, 30, 40 eklenip iki dequeue yapılıyor, ardından 50, 60, 70 ekleniyor. Son durumda on ve arka indisleri nedir (on = 0, arka = −1 başlangıç)?
- on = 0, arka = 4
* on = 2, arka = 1
- on = 2, arka = 6
- on = 1, arka = 2
- on = 3, arka = 0
> İki dequeue on'u 2 yapar; arka 3'ten sonra 4, 0, 1'e sarılır.

? coktan
N = 5 elemanlı, eleman sayısını `sayi` ile tutan dairesel kuyrukta sayi = 5 iken bir enqueue daha yapılırsa ne olur?
- Eleman 2. indise yazılır
- En eski eleman silinir
* Kuyruk dolu olduğu için eklenmez
- Dizi büyür
- arka −1 olur
> sayi == N dolu koşuludur.

? coktan
Bir hücre boş bırakılan dairesel kuyrukta (sayaçsız) "dolu" koşulu hangisidir (arka bir sonraki boş yeri gösterir)?
- arka == on
- arka == N − 1
- on == 0
* (arka + 1) % N == on
- arka == −1
> on == arka ise boştur; arkanın bir sonrası on ise doludur.

? coktan
Bağlı liste kuyruğunda son eleman dequeue edilirken arka işaretçisi güncellenmezse ne olur?
- Hiçbir şey
- on otomatik NULL olmaz
- Kuyruk iki kat büyür
- Derleme hatası
* arka serbest bırakılmış düğümü gösterir; sonraki enqueue'da geçersiz belleğe yazılır
> Son eleman çıkınca hem on hem arka NULL olmalıdır.

? coktan
A(5), B(2), C(4) süreçleri round-robin ile (quantum = 3) çalıştırılıyor. Hangi sırayla biterler?
* B, A, C
- A, B, C
- B, C, A
- C, B, A
- A, C, B
> B 5'te, A 10'da, C 11'de biter.

? coktan
İki yığınla kuyruk gerçeklendiğinde dequeue'nun amortize karmaşıklığı nedir?
- O(n)
* O(1)
- O(log n)
- O(n²)
- O(1), en kötü durumda da
> Her eleman bir kez aktarılır; tek bir dequeue en kötü O(n) olabilir.

? dy
Sayaçsız dairesel kuyrukta on == (arka + 1) % N koşulu hem boş hem dolu kuyrukta sağlanabileceğinden ek bir yöntem gerekir.
= doğru
> Sayaç, bayrak veya bir boş hücre bırakma kullanılır.

? dy
Deque hem yığın hem kuyruk olarak kullanılabilir.
= doğru
> Tek uçtan ekle/çıkar yığın, karşı uçlardan kuyruk davranışı verir.

? klasik
N = 5 sayaçlı dairesel kuyrukta şu işlemleri izleyiniz ve her adımda on, arka, sayi değerlerini yazınız: enqueue 10, 20, 30, 40; dequeue; dequeue; enqueue 50, 60, 70.
= Başlangıç (0, −1, 0). 10: (0, 0, 1); 20: (0, 1, 2); 30: (0, 2, 3); 40: (0, 3, 4). dequeue 10: (1, 3, 3); dequeue 20: (2, 3, 2). 50: (2, 4, 3); 60: (2, 0, 4); 70: (2, 1, 5). Önden arkaya: 30, 40, 50, 60, 70. Puanlama: adımlar 8, son durum 2.
> 60 ve 70, dizinin başındaki boşalmış hücrelere yazılır.

? klasik
Bağlı liste ile kuyruğun dequeue fonksiyonunu yazınız; boş kuyruk ve son elemanın çıkarılması durumlarını ele alınız.
=
```c
int dequeue(Kuyruk *k, int *x) {
    if (!k->on)
        return 0;
    Dugum *d = k->on;
    *x = d->veri;
    k->on = d->sonraki;
    if (!k->on)
        k->arka = NULL;
    free(d);
    return 1;
}
```
Puanlama: boş kontrol 2, on güncelleme 3, arka NULL 3, free 2.
> Son eleman çıkınca arka da NULL yapılmalıdır.

? klasik
İki yığın kullanarak kuyruk gerçekleyiniz (enqueue ve dequeue sözde kodu) ve 1, 2, 3 eklenip bir dequeue, sonra 4 eklenip iki dequeue yapıldığında çıkan değerleri bulunuz.
= enqueue(x): G.push(x). dequeue(): Ç boşsa G'dekileri Ç'ye aktar; Ç.pop(). 1, 2, 3 → G; dequeue: aktar, Ç = [3 2 1], çıkan 1. 4 → G = [4]. dequeue: Ç'den 2. dequeue: Ç'den 3. Çıkanlar 1, 2, 3 (FIFO korunur). Puanlama: algoritma 5, izleme 4, sonuç 1.
> Aktarım yalnızca Ç boşken yapılır; yoksa 4, 2 ve 3'ten önce çıkardı.

? klasik
Round-robin zamanlamasını kuyrukla simüle eden algoritmayı açıklayınız. A(5), B(2), C(4) süreçleri ve quantum = 3 için her sürecin bitiş zamanını bulunuz.
= Kuyruktan süreç alınır, min(quantum, kalan) kadar çalıştırılır; süre biterse tamamlandı, kalırsa kuyruğun sonuna eklenir. t = 0: A 3 çalışır (kalan 2), t = 3; B 2 çalışır biter, t = 5; C 3 çalışır (kalan 1), t = 8; A 2 çalışır biter, t = 10; C 1 çalışır biter, t = 11. Bitişler: B 5, A 10, C 11. Puanlama: algoritma 4, izleme 4, sonuç 2. {{neden: İlk süreci quantum kadar çalıştırıp kuyruğun sonuna ekle ¦ Kalan süresi quantumdan küçük olan süreci tamamla ¦ Sıradaki süreci quantum kadar çalıştırıp kuyruğun sonuna ekle ¦ Kuyruktan tekrar gelen sürecin kalan süresini tamamla ¦ Son sürecin kalan süresini tamamla}}
> Round-robin her sürece adil pay verir.

? klasik
Dairesel kuyrukta dolu/boş ayrımı için üç yöntemi karşılaştırınız: sayaç, bir hücre boş bırakma, bayrak.
= Sayaç: sayi alanı tutulur; dolu sayi == N, boş sayi == 0; tüm hücreler kullanılır, ek bir tam sayı alanı gerekir. Bir hücre boş bırakma: kapasite N − 1'dir; dolu (arka + 1) % N == on, boş on == arka; ek alan yok ama bir hücre harcanır. Bayrak: dolu/boş bilgisi bir boolean'da tutulur; on == arka durumunda bayrağa bakılır. Puanlama: her yöntem 3, karşılaştırma 1.
> En yaygın ve anlaşılır yöntem sayaçtır.

## zor

? coktan
Bir hücre boş bırakılan N = 8'lik dairesel kuyrukta en fazla kaç eleman tutulabilir?
- 8
- 6
* 7
- 9
- 4
> Dolu ile boşu ayırt etmek için bir hücre kullanılmaz.

? coktan
Sayaçlı dairesel kuyrukta on = 3, sayi = 4, N = 5 ise arka indisi kaçtır?
- 7
- 2
- 0
* 1
- 4
> arka = (on + sayi − 1) % N = 6 % 5 = 1.

? coktan
Kuyruktaki elemanları yalnızca bir yığın yardımıyla ters çevirmek için ne yapılır?
- Kuyruk iki kez dequeue edilir
- Yığına gerek yoktur
- Elemanlar önce sıralanır
- Kuyruk dairesel yapılır
* Tüm elemanlar dequeue edilip yığına push edilir, sonra yığından pop edilip kuyruğa enqueue edilir
> Yığın sırayı tersine çevirir.

? coktan
Bir kuyrukta k'inci elemana (önden) erişmenin karmaşıklığı nedir (yalnızca ADT işlemleri kullanılarak)?
* O(k)
- O(1)
- O(log k)
- O(n²)
- O(1), amortize
> İlk k − 1 eleman çıkarılıp (gerekirse geri eklenerek) ulaşılır.

? coktan
Python'da kuyruk için `list.pop(0)` yerine `collections.deque.popleft()` kullanılmasının nedeni nedir?
- deque daha az bellek kullanır
* list.pop(0) tüm elemanları kaydırdığı için O(n), popleft O(1)'dir
- list kuyruk desteklemez
- deque sıralı tutar
- Fark yoktur
> Liste dinamik dizidir; baştan silme kaydırma gerektirir.

? coktan
Üretici-tüketici probleminde (bir iş parçacığı veri üretir, diğeri tüketir) aradaki tampon için hangi yapı kullanılır?
- Yığın
- İkili ağaç
* Sınırlı (dairesel) kuyruk
- Hash tablosu
- Sıralı dizi
> Veriler üretildikleri sırayla tüketilir; tampon dolunca üretici bekler.

? dy
Sayaçsız ve bir hücresi boş bırakılmayan dairesel kuyrukta on == arka koşulu tek başına kuyruğun boş mu dolu mu olduğunu belirleyemez.
= doğru
> Bu belirsizlik nedeniyle ek yöntemlerden biri gerekir.

? klasik
Bir hücre boş bırakma yöntemiyle (sayaçsız) dairesel kuyruğu gerçekleyiniz: on, arka (arka bir sonraki boş yeri gösterir), enqueue, dequeue ve eleman sayısı fonksiyonu.
= Başlangıç on = arka = 0. bos: on == arka. dolu: (arka + 1) % N == on. enqueue: if (dolu) return 0; veri[arka] = x; arka = (arka + 1) % N. dequeue: if (bos) return 0; *x = veri[on]; on = (on + 1) % N. sayi = (arka − on + N) % N. Puanlama: koşullar 3, enqueue 2, dequeue 2, sayı formülü 3.
> +N, arka < on olduğunda negatif sonuç çıkmasını önler.

? klasik
Yalnızca kuyruk işlemleri (enqueue, dequeue, boyut) kullanarak bir yığın (push, pop) gerçekleyiniz. push ve pop'un karmaşıklıklarını belirtiniz.
= Tek kuyrukla: push(x): enqueue(x); ardından önceki boyut kadar kez dequeue edip tekrar enqueue et (x öne gelir). pop: dequeue. push O(n), pop O(1). (Alternatif: push O(1), pop O(n).) Puanlama: push 5, pop 2, karmaşıklıklar 3.
> Bu tasarım, bir ADT'nin diğeriyle nasıl taklit edilebileceğini gösterir.

? klasik
Bir bankada müşteriler 0, 1, 2, 5 ve 6. dakikalarda geliyor; tek gişede her müşterinin işlemi 3 dakika sürüyor. Kuyruk simülasyonu yaparak her müşterinin bekleme süresini ve ortalama bekleme süresini bulunuz.
= Gişe boşalma zamanı s = 0. M1 gelir 0, başlar 0, bekleme 0, s = 3. M2 gelir 1, başlar 3, bekleme 2, s = 6. M3 gelir 2, başlar 6, bekleme 4, s = 9. M4 gelir 5, başlar 9, bekleme 4, s = 12. M5 gelir 6, başlar 12, bekleme 6, s = 15. Ortalama (0 + 2 + 4 + 4 + 6) / 5 = 3,2 dakika. Puanlama: her müşteri 1,5, ortalama 2,5. {{neden:  ¦ İlk müşteriyi hemen başlatıp işlem süresini ekle ¦ Gişe boşalınca başlat, bekleme ve yeni bitişi güncelle ¦ Önceki bitişte başlat, bekleme ve yeni bitişi güncelle ¦ Önceki bitişte başlat, bekleme ve yeni bitişi güncelle ¦ Önceki bitişte başlat, bekleme ve yeni bitişi güncelle ¦ Tüm bekleme sürelerini toplayıp müşteri sayısına böl}}
> Başlama zamanı = max(geliş, gişenin boşalma zamanı).

? klasik
Deque'yu çift yönlü bağlı liste ile gerçeklemek için gereken dört işlemi (push_front, push_back, pop_front, pop_back) ve karmaşıklıklarını açıklayınız. Neden tek yönlü listeyle bu dört işlemin hepsi O(1) olamaz?
= Baş ve son işaretçileri tutulur; push_front/pop_front baş üzerinde, push_back/pop_back son üzerinde çalışır; çift yönlü bağlantılar sayesinde hepsi O(1). Tek yönlü listede pop_back için sondan önceki düğümü bulmak gerekir (O(n)). Puanlama: dört işlem 6, tek yönlü sorun 4.
> Dairesel dizi de deque için kullanılabilir (iki indis, iki yönde sarılma).

? klasik
Bir string'in palindrom olup olmadığını aynı anda bir yığın ve bir kuyruk kullanarak kontrol eden algoritmayı açıklayınız; "kayak" için adımları gösteriniz.
= Her karakter hem yığına push hem kuyruğa enqueue edilir. Sonra n kez: yığından pop (sondan başa) ve kuyruktan dequeue (baştan sona) yapılıp karşılaştırılır; hepsi eşitse palindromdur. "kayak": yığından k, a, y, a, k; kuyruktan k, a, y, a, k ⇒ hepsi eşit ⇒ palindrom. Puanlama: algoritma 5, adımlar 4, sonuç 1.
> Yığın tersini, kuyruk aslını verir.

? klasik
Kuyruktaki ilk k elemanı ters çevirip geri kalanların sırasını koruyan algoritmayı (yardımcı yığınla) yazınız. [1, 2, 3, 4, 5] ve k = 3 için sonucu veriniz.
= 1) k eleman dequeue edilip yığına push edilir. 2) Yığından pop edilip kuyruğa enqueue edilir (ters sırada arkaya eklenir). 3) Kalan n − k eleman dequeue edilip tekrar enqueue edilir (öne alınır). [1 2 3 4 5] → yığın [1 2 3], kuyruk [4 5] → kuyruk [4 5 3 2 1] → 4 ve 5 arkaya: [3 2 1 4 5]. Puanlama: üç adım 6, izleme 3, sonuç 1.
> Yığın ile kuyruğun birlikte kullanımı, sınavlarda sık görülen bir sorudur.

## kolay

? klasik
Bağlı liste tabanlı ve dairesel dizi tabanlı kuyruğu kapasite, bellek kullanımı ve işlem hızı açısından karşılaştırınız.
= Dairesel dizi: kapasite sabittir (dolunca eklenemez veya yeniden boyutlandırma gerekir); eleman başına ek yük yoktur, bellek ardışık ve önbellek dostudur; işlemler O(1). Bağlı liste: kapasite yalnızca belleğe bağlıdır; her düğümde işaretçi ek yükü ve malloc/free maliyeti vardır; işlemler O(1). Puanlama: kapasite 3, bellek 4, hız 3.
> Üst sınırı belli tamponlarda dairesel dizi, sınırsız büyüyebilen kuyruklarda bağlı liste tercih edilir.

? klasik
Boş bir deque'ya sırasıyla push_back(1), push_back(2), push_front(0), pop_back(), pop_front() uygulanıyor. Her çıkarma işleminin döndürdüğü değeri ve son durumu yazınız.
= push_back 1 → [1]; push_back 2 → [1 2]; push_front 0 → [0 1 2]; pop_back → 2, [0 1]; pop_front → 0, [1]. Puanlama: ara durumlar 4, dönen değerler 4, son durum 2.
> Deque iki uçta da ekleme/çıkarmaya izin verir.

## orta

? klasik
Sayaçlı dairesel kuyrukta on ve sayi biliniyorsa arka indisini veren formülü yazınız; on = 3, sayi = 4, N = 5 için arka'yı ve kuyruktaki elemanların indislerini (önden arkaya) bulunuz.
= arka = (on + sayi − 1) % N = (3 + 4 − 1) % 5 = 1. İndisler: 3, 4, 0, 1. Puanlama: formül 4, arka 3, indisler 3.
> Kuyrukta i'nci elemanın (0'dan) indisi (on + i) % N'dir.
