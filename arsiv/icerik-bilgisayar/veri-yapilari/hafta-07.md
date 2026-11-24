# 7. Hafta: Vize Tekrarı

## kolay

? coktan
Aşağıdaki veri yapılarından hangisinde indeksle erişim O(1) dir?
- Tek yönlü bağlı liste
- Çift yönlü bağlı liste
* Dizi
- Bağlı liste ile yığın
- Bağlı liste ile kuyruk
> Dizide adres, başlangıç + indeks × eleman boyutu ile doğrudan hesaplanır.

? coktan
Bir tarayıcının "geri" düğmesi işlevi için en uygun veri yapısı hangisidir?
- Kuyruk
* Yığın
- Hash tablosu
- Heap
- Graf
> En son ziyaret edilen sayfaya dönülür: LIFO → yığın.

? coktan
Bir çağrı merkezinde arayanları geliş sırasıyla yanıtlamak için hangi yapı uygundur?
* Kuyruk
- Yığın
- İkili arama ağacı
- Dizi üzerinde ikili arama
- Özyineleme
> İlk arayan ilk yanıtlanır: FIFO → kuyruk.

? coktan
Hangisi doğrusal (lineer) bir veri yapısı DEĞİLDİR?
- Dizi
- Bağlı liste
- Yığın
- Kuyruk
* Ağaç
> Ağaç hiyerarşik (doğrusal olmayan) bir yapıdır; diğerleri elemanları bir sıra halinde tutar.

? coktan
Sıralı bir dizide arama için en verimli yöntem hangisidir?
- Doğrusal arama
* İkili arama
- Rastgele arama
- Diziyi önce bağlı listeye çevirmek
- Diziyi ters çevirmek
> Sıralı dizide ikili arama O(log n) dir.

? dy
Bağlı listede, konumu (önceki düğümü) bilinen bir yere ekleme O(1) dir; dizide ise ortaya ekleme O(n) dir.
= doğru
> Bağlı listede sadece işaretçiler güncellenir; dizide elemanlar kaydırılır.

? dy
Yığın ve kuyruk yalnızca dizilerle gerçeklenebilir.
= yanlış
> İkisi de bağlı listeyle de gerçeklenebilir; ADT gerçeklemeden bağımsızdır.

? klasik
Bir metin editöründe "geri al" (undo) ve "yinele" (redo) özelliklerini gerçeklemek için hangi veri yapılarını kullanırsınız? Nasıl çalışacağını açıklayınız.
= İki yığın kullanılır: geri-al yığını ve yinele yığını. Her yeni işlem geri-al yığınına push edilir ve yinele yığını temizlenir. Geri alınca geri-al yığınından pop edilen işlem tersine uygulanır ve yinele yığınına push edilir. Yinelemede yinele yığınından pop edilip yeniden uygulanır ve geri-al yığınına push edilir. Puanlama: iki yığın seçimi ve gerekçe (LIFO) (4), işlemlerin akışı (4), yeni işlemde yinele yığınının temizlenmesi (2).
> En son yapılan işlem ilk geri alındığı için LIFO yapı doğal seçimdir.

## orta

? coktan
Sık sık ortadan eleman silinen ve konumları işaretçiyle bilinen büyük bir koleksiyon için hangisi daha uygundur?
- Statik dizi
- Dinamik dizi
* Çift yönlü bağlı liste
- Yığın
- Sıralı dizi
> Düğüm işaretçisi biliniyorsa çift yönlü listede silme O(1) dir.

? coktan
Aşağıdaki işlemlerden hangisi tek yönlü bağlı listede (yalnız head) O(1) DEĞİLDİR?
- Başa ekleme
- Baştan silme
- İlk elemanı okuma
* Son elemanı silme
- Listenin boş olup olmadığını kontrol etme
> Son düğümü silmek için bir önceki düğüme ulaşılmalıdır; bu O(n) dir.

? coktan
Aşağıdaki kodun zaman karmaşıklığı nedir?
```c
for (i = n; i > 0; i = i / 2)
    for (j = 0; j < n; j++)
        t++;
```
- O(n)
* O(n log n)
- O(n²)
- O(log n)
- O(log² n)
> Dış döngü log n kez, iç döngü her seferinde n kez çalışır.

? coktan
Postfix "6 2 / 3 −" ifadesinin değeri nedir?
- −1
* 0
- 1
- 3
- 6
> 6 / 2 = 3, sonra 3 − 3 = 0.

? coktan
Dairesel bir dizi kuyruğu (kapasite 6) için front = 4 ve 3 eleman varsa rear indeksi kaçtır?
- 6
- 7
* 0
- 1
- 3
> Elemanlar 4, 5, 0 indekslerindedir; rear = (4 + 3 − 1) % 6 = 0.

? dy
Özyinelemeli bir fonksiyonun ek alan karmaşıklığı en az çağrı yığınının maksimum derinliği kadardır.
= doğru
> Her etkin çağrı yığında bir çerçeve tutar.

? dy
Bir diziyi kopyalamadan tersine çevirmek için yığın kullanmak O(1) ek alan gerektirir.
= yanlış
> Yığına n eleman konduğu için O(n) ek alan gerekir; iki işaretçiyle yer değiştirme O(1) ek alan kullanır.

? klasik
Aşağıdaki işlemler için dizi ve tek yönlü bağlı listenin (head ve tail tutulan) zaman karmaşıklıklarını tablo halinde karşılaştırınız: k. elemana erişim, başa ekleme, sona ekleme, baştan silme, sondan silme.
= k. elemana erişim: dizi O(1), liste O(k). Başa ekleme: dizi O(n) (kaydırma), liste O(1). Sona ekleme: dizi amortize O(1) (dinamik dizi), liste O(1) (tail ile). Baştan silme: dizi O(n), liste O(1). Sondan silme: dizi O(1), liste O(n) (öncekini bulmak için). Puanlama: her doğru satır 2 puan.
> Sondan silmenin listede O(n) olması, tail işaretçisinin tek başına yetmediğini gösterir.

## zor

? coktan
Bir yığına 1'den 5'e kadar sayılar sırayla push ediliyor; aralara pop konulabiliyor. Hangi çıkış dizisi ELDE EDİLEMEZ?
- 2 4 5 3 1
- 1 2 3 4 5
- 3 2 5 4 1
* 4 3 5 1 2
- 5 4 3 2 1
> 4, 3, 5 çıktıktan sonra yığında (alttan) 1, 2 kalır; 1 i 2 den önce çıkarmak mümkün değildir.

? coktan
İki yığın ile kuyruk gerçeklemesinde (amortize O(1)) 5 enqueue, ardından 3 dequeue, ardından 2 enqueue ve 4 dequeue yapılıyor. Toplamda kaç eleman giriş yığınından çıkış yığınına aktarılır?
- 5
* 7
- 9
- 10
- 4
> İlk dequeue da 5 eleman aktarılır, 3 ü çıkar (2 kalır). 2 enqueue girişe gider. Sonraki 4 dequeue: 2 si çıkıştan, çıkış boşalınca girişteki 2 aktarılır: toplam 5 + 2 = 7.

? coktan
n elemanlı sırasız bir tek yönlü bağlı listeden tekrarlanan değerleri ek bellek kullanmadan silmenin karmaşıklığı nedir?
- O(n)
- O(n log n)
* O(n²)
- O(log n)
- O(2ⁿ)
> Her düğüm için kalan liste taranır (iki iç içe döngü). Hash tablosuyla O(n) yapılabilir ama ek bellek gerekir.

? coktan
T(n) = T(n − 1) + n, T(1) = 1 bağıntısının çözümü nedir?
- O(n)
- O(n log n)
* O(n²)
- O(2ⁿ)
- O(log n)
> T(n) = 1 + 2 + … + n = n(n + 1)/2.

? coktan
Bir dizinin elemanları yalnızca bir yığın kullanılarak aynı sırada başka bir diziye aktarılmak istenirse ne olur?
- Aynı sıra korunur
* Sıra tersine döner; aynı sırayı korumak için ikinci bir yığın veya kuyruk gerekir
- Elemanlar sıralanır
- Elemanların yarısı kaybolur
- İşlem O(n²) sürer
> Yığın LIFO olduğu için bir kez geçirilen sıra tersine döner.

? dy
Her eleman en fazla bir kez eklenip bir kez çıkarıldığında, iki yığınla kuyruk ve dinamik dizi büyütme aynı amortize analiz mantığıyla O(1) e iner.
= doğru
> İki örnekte de pahalı işlemlerin toplam maliyeti eleman sayısıyla orantılıdır ve işlem sayısına yayılır.

? dy
n elemanlı bir diziyi bağlı listeye dönüştürmek ve sonra listeyi ters çevirmek toplamda O(n²) sürer.
= yanlış
> Dönüştürme O(n) (sona ekleme tail ile), ters çevirme O(n): toplam O(n).

? klasik
Sadece bir yığın kullanarak, bir dizideki her eleman için sağındaki ilk daha büyük elemanı (next greater element) bulan O(n) algoritmayı açıklayınız. Örnek: [4, 5, 2, 25] → [5, 25, 25, −1].
= Dizi soldan sağa dolaşılır; yığında henüz sonucu bulunmamış elemanların indeksleri tutulur. Her yeni eleman x için: yığın boş değil ve a[tepe] < x olduğu sürece tepe çıkarılır ve sonuç[tepe] = x yazılır. Sonra x in indeksi yığına konur. Dolaşma bitince yığında kalanların sonucu −1 dir. Her indeks en fazla bir kez konup bir kez çıkarıldığı için O(n). Örnek: 4 → [0]; 5: 4<5 → sonuç[0]=5, [1]; 2 → [1,2]; 25: 2<25 → sonuç[2]=25, 5<25 → sonuç[1]=25, [3]; son: sonuç[3]=−1. Puanlama: doğru yığın mantığı (5), O(n) gerekçesi (3), örnek üzerinde uygulama (2).
> Bu "monoton yığın" tekniği birçok sınav sorusunun temelidir.
