# 6. Hafta: Senkronizasyon I

## kolay

? coktan
Yarış durumu (race condition) nedir?
- İki prosesin aynı hızda çalışması
* Birden çok thread in paylaşılan veriye eşzamanlı erişmesi sonucu sonucun yürütme sırasına bağlı olması
- Bir prosesin diğerini sonlandırması
- CPU nun aşırı ısınması
- Zamanlayıcının hatası
> Sonuç her çalıştırmada farklı olabilir.

? coktan
Kritik bölge (critical section) nedir?
* Paylaşılan kaynaklara erişen ve aynı anda yalnızca bir thread in yürütmesi gereken kod parçası
- Programın en yavaş kısmı
- Çekirdek kodunun tamamı
- Bir donanım bileşeni
- Kesme işleyicisi
> Giriş bölümü, kritik bölge, çıkış bölümü ve kalan bölüm olarak yapılandırılır.

? coktan
Kritik bölge probleminin bir çözümünde aşağıdakilerden hangisi gerekli üç koşuldan biri DEĞİLDİR?
- Karşılıklı dışlama (mutual exclusion)
- İlerleme (progress)
- Sınırlı bekleme (bounded waiting)
* En yüksek önceliğe sahip thread in her zaman önce girmesi
- Hiçbiri; dördü de gereklidir
> Öncelik bir gereklilik değildir.

? coktan
sayac++ ifadesi neden atomik değildir?
- Derleyici bunu siler
* Makine düzeyinde oku, artır, yaz şeklinde birden çok komuta ayrılır ve arada kesilebilir
- Tam sayılar atomik değildir
- Yalnızca 64 bit sistemlerde atomiktir
- Bellek yetersizdir
> İki thread aynı değeri okuyup aynı değeri yazarsa bir artış kaybolur.

? coktan
Mutex kilidiyle kritik bölge nasıl korunur?
- Kritik bölgeden sonra kilit alınır
* Kritik bölgeden önce acquire (lock), sonra release (unlock) çağrılır
- Kilit yalnızca bir kez alınır, hiç bırakılmaz
- Her satır için ayrı kilit kullanılır
- Kilit yalnızca okuma için kullanılır
> Kilidi alamayan thread bekler.

? dy
Tek işlemcili bir sistemde kritik bölge sırasında kesmeleri kapatmak karşılıklı dışlama sağlar.
= doğru
> Ancak kullanıcı programına bu yetki verilemez ve çok işlemcide işe yaramaz.

? dy
Spinlock, kilit serbest olana kadar thread i uyutur ve CPU harcamaz.
= yanlış
> Spinlock döngüde sürekli kontrol ederek (meşgul bekleme) CPU harcar.

? klasik
İki thread aynı global sayac değişkenini (başlangıç 0) birer kez artırmaktadır: her biri "yazmaç = sayac; yazmaç = yazmaç + 1; sayac = yazmaç" adımlarını yürütür. Sonucun 1 çıktığı bir yürütme sırası gösteriniz ve bu sorunun nasıl önleneceğini açıklayınız.
= Sıra: T1: y1 = sayac (0); T2: y2 = sayac (0); T1: y1 = 1; T2: y2 = 1; T1: sayac = 1; T2: sayac = 1. Sonuç 1 dir; beklenen 2. Bir artış kaybolmuştur (yarış durumu). Önleme: artırma işlemi kritik bölge yapılır ve mutex ile korunur (lock; sayac++; unlock) veya donanımın atomik komutu (ör. fetch-and-add, atomic_fetch_add) kullanılır. Puanlama: geçerli araya girme sırası (5), kaybolan güncellemenin açıklanması (2), çözüm (3).
> Bu tür hatalar nadir ortaya çıktığı için test ile bulunması zordur.

## orta

? coktan
Peterson çözümünde kullanılan paylaşılan değişkenler nelerdir?
- Yalnızca bir kilit değişkeni
* flag[2] (girmek isteme) dizisi ve turn (sıra) değişkeni
- Bir semafor
- Bir kuyruk
- Bir sayaç ve bir yığın
> Thread i: flag[i] = true; turn = j; while (flag[j] && turn == j);

? coktan
Yalnızca "turn" değişkeniyle sırayla girme (strict alternation) çözümü hangi koşulu ihlal eder?
- Karşılıklı dışlama
* İlerleme: diğer thread kritik bölgeye girmek istemese bile sıra ona geçtiği için bu thread bekler
- Hiçbir koşulu ihlal etmez
- Yalnızca sınırlı bekleme
- Atomiklik
> Bir thread çok daha sık girmek isterse gereksiz yere bloke olur.

? coktan
test_and_set komutu ne yapar?
* Bir bellek konumunun eski değerini döndürür ve onu atomik olarak true yapar
- İki değişkeni takas eder
- Bir değişkeni sıfırlar
- Bir sayacı artırır
- Kilidi serbest bırakır
> while (test_and_set(&kilit)); ile spinlock elde edilir.

? coktan
compare_and_swap(&deger, beklenen, yeni) ne yapar?
- Her zaman deger i yeni yapar
* deger == beklenen ise atomik olarak deger i yeni yapar; her durumda eski değeri döndürür
- deger i beklenen ile karşılaştırıp yalnızca sonucu yazdırır
- İki değişkeni sıralar
- Kilidi bırakır
> Kilitsiz (lock-free) veri yapılarının temelidir.

? coktan
Spinlock hangi durumda uyutan (bloklayan) kilitten daha verimlidir?
- Tek çekirdekli sistemlerde uzun kritik bölgelerde
* Çok çekirdekli sistemlerde kilidin çok kısa süre tutulduğu durumlarda
- Kilit saatlerce tutulduğunda
- G/Ç beklenen kritik bölgelerde
- Hiçbir durumda
> Uyutma iki bağlam değiştirme gerektirir; kısa beklemede dönmek daha ucuzdur.

? dy
Peterson çözümü modern işlemcilerde bellek bariyerleri olmadan doğru çalışmayabilir.
= doğru
> İşlemci ve derleyici bağımsız okuma/yazmaları yeniden sıralayabilir.

? dy
Atomik değişkenler (ör. atomic_int) tüm yarış durumu problemlerini çözer.
= yanlış
> Yalnızca tek değişken üzerindeki işlemleri atomik yapar; birden çok değişkenin tutarlı güncellenmesi için kilit gerekir.

? klasik
Peterson algoritmasını iki thread için yazınız ve karşılıklı dışlama koşulunu sağladığını gösteriniz.
= Paylaşılan: bool flag[2] = {false, false}; int turn. Thread i (j = 1 − i): flag[i] = true; turn = j; while (flag[j] && turn == j) ; /* kritik bölge */ flag[i] = false. Karşılıklı dışlama: İki thread aynı anda kritik bölgede olsun. O zaman flag[0] = flag[1] = true dur. Thread 0 girdiyse turn == 1 değildir veya flag[1] false tur; thread 1 girdiyse turn == 0 değildir. flag ler true olduğundan thread 0 için turn = 0, thread 1 için turn = 1 olmalıdır; turn tek değişken olduğundan bu imkânsızdır. Puanlama: algoritma (4), ispat (4), ilerleme/sınırlı bekleme hakkında kısa not (2): bir thread en fazla bir kez diğerinin girişini bekler.
> turn = j satırı "kibarlık" ilkesidir: son yazan bekler.

## zor

? coktan
Aşağıdaki kilit uygulamasındaki hata nedir?
```
int kilit = 0;
void al()   { while (kilit == 1) ; kilit = 1; }
void birak() { kilit = 0; }
```
- Hata yoktur
* Kontrol ve atama atomik değildir; iki thread aynı anda kilit = 0 görüp ikisi birden girebilir
- Sonsuz döngüye girer
- birak yanlıştır
- Derleme hatası verir
> Bu yüzden test_and_set veya CAS gibi atomik komutlar gerekir.

? coktan
CAS ile atomik artırma nasıl yazılır?
* do { eski = x; } while (compare_and_swap(&x, eski, eski + 1) != eski);
- x = compare_and_swap(&x, 0, 1);
- while (x) x++;
- compare_and_swap(&x, x, x + 1); bir kez çağrılır, döngü gerekmez
- x++ ; compare_and_swap(&x, 1, 0);
> Başka bir thread araya girerse CAS başarısız olur ve döngü tekrarlanır.

? coktan
ABA problemi neyle ilgilidir?
- Kilit sırası hatasıyla
* CAS ın, değerin A dan B ye ve tekrar A ya değiştiğini fark edememesiyle
- Önceliklerin ters dönmesiyle
- Deadlock ile
- Sayfa değiştirmeyle
> Çözüm: sürüm sayacı (etiketli işaretçi) kullanmak.

? coktan
Bir kilidin sınırlı bekleme koşulunu sağlaması için test_and_set tabanlı çözüme ne eklenir?
- Hiçbir şey; zaten sağlar
* waiting[n] dizisi: çıkan thread kilidi döngüsel sırayla bekleyen bir sonraki thread e doğrudan devreder
- Daha uzun bir döngü
- Kesmeleri kapatma
- Rastgele bekleme
> Böylece her thread en fazla n − 1 tur bekler.

? coktan
Bellek bariyeri (memory barrier/fence) ne sağlar?
- Belleği temizler
* Bariyerden önceki bellek işlemlerinin, sonrakilerden önce tamamlanmış ve diğer işlemcilere görünür olmasını
- Önbelleği kapatır
- Kesmeleri engeller
- Sayfa tablosunu günceller
> Yeniden sıralamaya izin veren bellek modellerinde senkronizasyon için gereklidir.

? dy
Kesmeleri kapatarak karşılıklı dışlama sağlamak çok işlemcili sistemlerde yetersizdir, çünkü diğer işlemciler aynı veriye erişmeye devam edebilir.
= doğru
> Ayrıca tüm işlemcilere mesaj göndermek pahalıdır.

? dy
Meşgul bekleme (busy waiting) yapan bir kilit tek çekirdekli sistemde her zaman en verimli yöntemdir.
= yanlış
> Tek çekirdekte kilit sahibi çalışamadığı için dönen thread tüm dilimini boşa harcar.

? klasik
test_and_set komutunu kullanarak bir spinlock un al ve bırak fonksiyonlarını yazınız. Bu çözüm kritik bölge probleminin hangi koşullarını sağlar, hangisini sağlamaz? Açıklayınız.
= bool kilit = false; void al() { while (test_and_set(&kilit)) ; } void birak() { kilit = false; }. test_and_set atomik olduğundan yalnızca bir thread false değerini görüp kilidi alabilir: karşılıklı dışlama sağlanır. Kilit serbestse giriş isteyen thread hemen girer: ilerleme sağlanır. Sınırlı bekleme sağlanmaz: kilit bırakıldığında hangi bekleyen thread in alacağı belirsizdir; şanssız bir thread sürekli kaybedebilir (açlık). Çözüm: waiting dizisi ile döngüsel devretme veya bilet (ticket) kilidi. Puanlama: kod (4), karşılıklı dışlama ve ilerleme (3), sınırlı bekleme eksikliği ve çözüm (3).
> Bilet kilidi FIFO sırası sağlayarak adaleti garanti eder.
