# 3. Hafta: Bağlı Listeler

## kolay

? coktan
Tek yönlü bağlı listede bir düğüm hangi bilgileri içerir?
- Yalnızca veri
* Veri ve bir sonraki düğümün adresi
- Veri, önceki ve sonraki düğümün adresi
- Yalnızca bir sonraki düğümün adresi
- Veri ve dizinin indeksi
> Tek yönlü listede her düğüm verisini ve kendisinden sonraki düğüme işaretçiyi (next) tutar.

? coktan
Tek yönlü bağlı listenin başına eleman eklemenin karmaşıklığı nedir?
* O(1)
- O(log n)
- O(n)
- O(n log n)
- O(n²)
> Yeni düğümün next i eski head e bağlanır ve head yeni düğüm yapılır; liste uzunluğundan bağımsızdır.

? coktan
Bağlı listede k. elemana erişmenin karmaşıklığı nedir?
- O(1)
- O(log n)
* O(k)
- O(k²)
- O(n log n)
> Bağlı listede rastgele erişim yoktur; baştan başlayıp k düğüm ilerlemek gerekir.

? coktan
Tek yönlü listenin son düğümünün next alanı ne gösterir?
- Listenin ilk düğümünü
* NULL (hiçbir şeyi)
- Kendisini
- Bir önceki düğümü
- Rastgele bir adresi
> Sonun işareti next == NULL dır. Dairesel listede ise son düğüm ilk düğümü gösterir.

? coktan
Bağlı listenin diziye göre temel avantajı hangisidir?
- İndeksle O(1) erişim
- Daha az bellek kullanması
* Boyutunun dinamik olması ve bilinen bir konuma O(1) ekleme/silme
- Önbellek dostu olması
- İkili aramaya uygun olması
> Düğümler ayrı ayrı ayrıldığı için boyut serbesttir ve konum biliniyorsa kaydırma gerekmez.

? dy
Çift yönlü bağlı listede her düğüm hem önceki hem sonraki düğüme işaretçi tutar.
= doğru
> prev ve next alanları sayesinde liste iki yönde de dolaşılabilir.

? dy
Bağlı liste elemanları bellekte her zaman ardışık konumlarda bulunur.
= yanlış
> Düğümler bellekte herhangi bir yerde olabilir; aralarındaki bağ işaretçilerle kurulur.

? klasik
Tek yönlü bağlı listenin eleman sayısını bulan bir fonksiyonu yazınız veya algoritmasını adım adım anlatınız.
= sayac = 0, p = head ile başlanır. p NULL olmadığı sürece sayac bir artırılır ve p = p->next yapılır. Döngü bitince sayac döndürülür. Zaman O(n), ek alan O(1). Puanlama: doğru döngü ve durma koşulu (7), karmaşıklık (3).
> Boş liste (head == NULL) durumunda 0 döndürmesi de kontrol edilmelidir.

## orta

? coktan
Tek yönlü listede yalnızca head işaretçisi tutuluyorsa sona eleman eklemenin karmaşıklığı nedir?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> Sona ulaşmak için tüm liste dolaşılmalıdır. Bir tail işaretçisi tutulursa O(1) olur.

? coktan
Çift yönlü listenin tek yönlüye göre temel avantajı nedir?
- Daha az bellek kullanır
- Elemanlara O(1) indeksle erişim sağlar
* Referansı bilinen bir düğümü O(1) de silebilir
- Her zaman sıralı kalır
- Döngü oluşturamaz
> Silinecek düğümün öncekine prev ile ulaşılabildiği için baştan dolaşmaya gerek kalmaz.

? coktan
Tek yönlü listede p işaretçisinin gösterdiği düğümden sonra yeni q düğümü eklemek için doğru sıra hangisidir?
* q->next = p->next; p->next = q;
- p->next = q; q->next = p->next;
- q->next = p; p->next = q;
- p->next = q->next; q->next = p;
- q = p->next; p->next = q;
> Önce q yu listenin devamına bağlamak gerekir; aksi halde p->next değiştiğinde listenin geri kalanı kaybolur.

? coktan
Tek yönlü listede head ve tail işaretçileri tutulsun. Hangi işlem yine de O(n) sürer?
- Başa ekleme
- Sona ekleme
- Baştan silme
* Sondan silme
- İlk elemanı okuma
> Son düğümü silince tail in bir öncekine geçmesi gerekir; öncekini bulmak için baştan dolaşmak gerekir.

? coktan
Dairesel tek yönlü listede yalnızca son düğümü gösteren bir işaretçi (last) tutulursa hangi işlemler O(1) olur?
- Yalnızca başa ekleme
- Yalnızca sona ekleme
* Hem başa hem sona ekleme
- Sondan silme
- k. elemana erişim
> İlk düğüm last->next tir; başa ve sona ekleme ikisi de birkaç işaretçi güncellemesiyle yapılır.

? dy
Bir tek yönlü listede döngü (cycle) olup olmadığını, biri bir diğeri iki adım ilerleyen iki işaretçi ile O(1) ek alanda tespit etmek mümkündür.
= doğru
> Floyd'un kaplumbağa-tavşan algoritmasıdır; döngü varsa hızlı işaretçi yavaşa yetişir.

? dy
Sıralı bir bağlı listede ikili arama O(log n) sürede yapılabilir.
= yanlış
> Ortadaki düğüme erişmek O(n) sürdüğü için bağlı listede ikili arama O(log n) vermez.

? klasik
Tek yönlü bir bağlı listeyi yerinde (yeni düğüm oluşturmadan) ters çeviren algoritmayı yazınız ve karmaşıklığını belirtiniz.
= onceki = NULL, simdiki = head ile başlanır. simdiki NULL olmadığı sürece: sonraki = simdiki->next; simdiki->next = onceki; onceki = simdiki; simdiki = sonraki. Döngü bitince head = onceki yapılır. Zaman O(n), ek alan O(1). Puanlama: üç işaretçinin doğru kullanımı (6), head güncellemesi (2), karmaşıklık (2).
> sonraki işaretçisini bağlantıyı koparmadan önce saklamak kritik adımdır.

## zor

? coktan
Tek yönlü bir listenin ortadaki düğümünü tek geçişte bulmak için hangi yöntem kullanılır?
- Listeyi diziye kopyalamak
* Biri bir, diğeri iki adım ilerleyen iki işaretçi
- Listeyi ters çevirmek
- Özyinelemeyle sondan saymak
- Listeyi sıralamak
> Hızlı işaretçi sona ulaştığında yavaş işaretçi ortadadır.

? coktan
Tek yönlü listede sadece silinecek düğümün işaretçisi p verilmiş (head yok) ve p son düğüm değil. Düğümü O(1) de "silmenin" yolu nedir?
- Mümkün değildir
- p yi NULL yapmak
* p->next in verisini p ye kopyalayıp p->next düğümünü silmek
- p->next i p ye bağlamak
- p nin verisini 0 yapmak
> Önceki düğüme ulaşamadığımız için sonraki düğümün içeriği p ye taşınır ve sonraki düğüm atlanır.

? coktan
Uzunlukları m ve n olan iki sıralı bağlı listeyi tek bir sıralı listede birleştirmenin karmaşıklığı nedir?
- O(m·n)
* O(m + n)
- O((m + n) log(m + n))
- O(max(m, n)²)
- O(log m + log n)
> İki işaretçiyle her adımda küçük olan düğüm sonuç listesine bağlanır; her düğüm bir kez işlenir.

? coktan
Floyd döngü tespitinde yavaş ve hızlı işaretçi karşılaştıktan sonra döngünün başlangıç düğümünü bulmak için ne yapılır?
- Hızlı işaretçi bir adım geri alınır
* İşaretçilerden biri head e alınır, ikisi de birer adım ilerletilir; karşılaştıkları düğüm döngünün başıdır
- Döngü uzunluğu kadar head den ilerlenir
- Yavaş işaretçi head e alınır ve hızlı iki adım ilerlemeye devam eder
- Karşılaşma noktası zaten döngünün başıdır
> Head ile döngü başı arasındaki mesafe, karşılaşma noktası ile döngü başı arasındaki mesafeye (döngü uzunluğu modunda) eşittir.

? coktan
Çift yönlü listede p düğümünü silmek için hangi işaretçi güncellemeleri gerekir? (p ne baş ne son düğüm)
- p->prev = p->next;
* p->prev->next = p->next; p->next->prev = p->prev;
- p->next->next = p->prev;
- p->prev->prev = p->next; p->next->next = p->prev;
- p->next = NULL; p->prev = NULL;
> Komşu düğümler birbirine bağlanır; ardından p belleği serbest bırakılabilir.

? dy
Sentinel (bekçi/kukla) baş düğüm kullanmak, boş liste ve başa ekleme gibi özel durumları ortadan kaldırarak kodu sadeleştirir.
= doğru
> Liste hiçbir zaman gerçekten boş olmadığı için head in NULL olup olmadığı ayrıca kontrol edilmez.

? dy
İki tek yönlü listenin kesişip kesişmediği (ortak bir düğüme sahip olup olmadığı) ancak O(m·n) sürede belirlenebilir.
= yanlış
> Her iki listenin son düğümleri karşılaştırılarak O(m + n) de belirlenebilir; kesişen listelerin sonu ortaktır.

? klasik
Tek yönlü bir listede döngü olup olmadığını O(n) zaman ve O(1) ek alanla tespit eden algoritmayı açıklayınız ve döngü varsa iki işaretçinin neden mutlaka karşılaşacağını gerekçelendiriniz.
= Floyd algoritması: yavas = hizli = head. hizli ve hizli->next NULL değilken yavas bir, hizli iki adım ilerler; eşit olurlarsa döngü vardır, hizli NULL a ulaşırsa yoktur. Gerekçe: iki işaretçi de döngüye girdikten sonra hızlı olan her adımda yavaşa bir düğüm yaklaşır (aradaki mesafe döngü uzunluğu modunda birer azalır), bu yüzden en fazla döngü uzunluğu kadar adımda karşılaşırlar; atlama yapamazlar. Toplam adım O(n), ek alan iki işaretçi: O(1). Puanlama: algoritma ve durma koşulları (5), karşılaşma gerekçesi (3), karmaşıklık (2).
> Hızlı işaretçinin iki adım ilerlemeden önce hizli->next in NULL olmadığını kontrol etmek, döngüsüz listede hatayı önler.
