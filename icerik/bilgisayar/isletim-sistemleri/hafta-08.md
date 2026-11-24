# 8. Hafta: Senkronizasyon II

## kolay

? coktan
Semafor nedir?
- Bir donanım kesmesi
* Yalnızca atomik wait (P) ve signal (V) işlemleriyle erişilen bir tam sayı değişkeni
- Bir dosya türü
- Bir zamanlama algoritması
- Bir bellek bölgesi
> Dijkstra tarafından tanıtılmıştır.

? coktan
wait(S) işlemi ne yapar?
* S yi 1 azaltır; sonuç negatifse (veya S 0 ise) çağıran thread bloke olur
- S yi 1 artırır
- S yi sıfırlar
- Bekleyen bir thread i uyandırır
- Hiçbir şey yapmaz
> signal(S) ise S yi artırır ve gerekirse bekleyen bir thread i uyandırır.

? coktan
İkili semafor (binary semaphore) ne için kullanılır?
- Sayma için
* Karşılıklı dışlama için (mutex gibi)
- Bellek tahsisi için
- Zamanlama için
- Dosya okuma için
> Değeri yalnızca 0 veya 1 olabilir.

? coktan
Sayan semafor (counting semaphore) hangi durumda kullanılır?
- Tek bir kaynağı korumak için
* Birden çok özdeş kaynaktan (ör. N tampon gözü) kaç tanesinin kullanılabilir olduğunu izlemek için
- Yalnızca hata ayıklamak için
- Thread oluşturmak için
- Disk zamanlamak için
> Başlangıç değeri kaynak sayısıdır.

? coktan
Monitör (monitor) nedir?
- Bir donanım bileşeni
* Paylaşılan veriyi ve onu işleyen prosedürleri bir araya getiren, prosedürlerine aynı anda yalnızca bir thread in girebildiği üst düzey senkronizasyon yapısı
- Bir zamanlama kuyruğu
- Bir sayfa tablosu
- Bir dosya sistemi
> Java daki synchronized metotlar monitör kavramına dayanır.

? dy
Bir semaforun başlangıç değeri 0 ise ilk wait çağrısı thread i bloke eder.
= doğru
> Bu, bir olayın gerçekleşmesini beklemek (sıralama) için kullanılır.

? dy
signal işlemi, bekleyen thread olmasa bile semaforun değerini değiştirmez.
= yanlış
> Semaforun değeri artar; daha sonraki bir wait bloke olmadan geçer. Koşul değişkenlerinde ise bekleyen yoksa signal kaybolur.

? klasik
İki thread vardır: T1 içindeki A ifadesi, T2 içindeki B ifadesinden mutlaka önce çalışmalıdır. Bu sıralamayı bir semaforla nasıl sağlarsınız? Semaforun başlangıç değerini ve gerekçesini belirtiniz.
= Semafor S = 0. T1: A; signal(S); T2: wait(S); B. T2 önce çalışırsa wait(S) değeri 0 olduğu için bloke olur; T1 A yı yapıp signal ettiğinde T2 uyanır ve B yi çalıştırır. T1 önce çalışırsa signal S yi 1 yapar; T2 nin wait i bloke olmadan geçer. Her iki durumda A, B den önce gerçekleşir. Başlangıç 0 olmalıdır; 1 olsaydı T2 beklemeden B yi çalıştırabilirdi. Puanlama: kod (4), iki senaryonun açıklanması (4), başlangıç değerinin gerekçesi (2).
> Bu kalıba "sinyalleme" veya "sıralama semaforu" denir.

## orta

? coktan
Sınırlı tamponlu üretici-tüketici probleminde (N göz) kullanılan üç semaforun başlangıç değerleri nedir?
- mutex = 0, bos = 0, dolu = N
* mutex = 1, bos = N, dolu = 0
- mutex = N, bos = 1, dolu = 0
- mutex = 1, bos = 0, dolu = N
- mutex = 0, bos = N, dolu = N
> bos boş göz sayısını, dolu dolu göz sayısını sayar.

? coktan
Üretici kodunda wait(mutex) ile wait(bos) sırası ters yazılırsa (önce mutex) ne olabilir?
- Hiçbir şey değişmez
* Tampon doluyken üretici mutex i tutarak bos için bloke olur; tüketici mutex e giremeyeceği için deadlock oluşur
- Performans artar
- Tüketici iki kez okur
- Tampon taşar
> Önce sayan semafor, sonra mutex beklenmelidir.

? coktan
Monitörde koşul değişkeni üzerinde x.wait() çağrısı ne yapar?
- Monitörü kilitli tutarak bekler
* Çağıran thread i x kuyruğunda askıya alır ve monitörün kilidini serbest bırakır
- x i bir artırır
- Tüm thread leri uyandırır
- Monitörden çıkar ve geri dönmez
> Uyandığında monitöre yeniden girer.

? coktan
Birinci okuyucu-yazıcı probleminde (okuyucu öncelikli) hangi sorun ortaya çıkabilir?
- Okuyucuların açlığı
* Sürekli yeni okuyucu gelirse yazıcıların açlığı
- Deadlock
- Verinin bozulması
- Hiçbiri
> İkinci okuyucu-yazıcı problemi yazıcıya öncelik verir; bu kez okuyucular açlığa uğrayabilir.

? coktan
Yemek yiyen filozoflar probleminde her filozofun önce sol sonra sağ çubuğu alması neye yol açabilir?
- Açlık olmaz
* Hepsi aynı anda sol çubuğu alırsa döngüsel bekleme ve deadlock
- Yalnızca bir filozof yer
- Çubuklar kaybolur
- Performans artar
> Çözümler: asimetrik alma sırası, en fazla 4 filozofun masaya oturması, iki çubuğu birlikte alma.

? dy
Semaforla çözümlerde wait ve signal çağrılarının yerlerinin karıştırılması (ör. signal; kritik bölge; wait) karşılıklı dışlamayı bozabilir.
= doğru
> Birden çok thread aynı anda kritik bölgeye girebilir.

? dy
Signal-and-continue (Mesa) monitörlerinde, uyanan thread koşulun hâlâ doğru olduğunu varsayabilir; bu yüzden wait if ile kontrol edilebilir.
= yanlış
> Uyanan thread çalışana kadar koşul değişebilir; bu yüzden koşul while döngüsüyle yeniden kontrol edilmelidir.

? klasik
N gözlü sınırlı tampon için üretici ve tüketici kodlarını semaforlarla (mutex, bos, dolu) yazınız ve her semaforun görevini açıklayınız.
= Başlangıç: mutex = 1, bos = N, dolu = 0. Üretici: while (1) { oge = uret(); wait(bos); wait(mutex); tampona_ekle(oge); signal(mutex); signal(dolu); } Tüketici: while (1) { wait(dolu); wait(mutex); oge = tampondan_al(); signal(mutex); signal(bos); tuket(oge); } Görevler: mutex tampon üzerindeki karşılıklı dışlamayı sağlar; bos, tampon doluyken üreticinin beklemesini; dolu, tampon boşken tüketicinin beklemesini sağlar. Puanlama: başlangıç değerleri (2), üretici (3), tüketici (3), açıklama (2).
> uret() ve tuket() kritik bölge dışında tutulmalıdır; aksi hâlde eşzamanlılık gereksiz yere düşer.

## zor

? coktan
Değeri 3 ile başlayan bir sayan semaforda 5 thread sırayla wait çağırırsa (hiç signal yokken) kaç thread bloke olur?
- 0
* 2
- 3
- 5
- 1
> İlk 3 thread geçer, kalan 2 si bekler.

? coktan
Birinci okuyucu-yazıcı çözümünde okuyucu sayısını tutan okuyucu_sayisi değişkeninin ayrı bir mutex ile korunmasının nedeni nedir?
- Yazıcıların sayıyı değiştirmesi
* Birden çok okuyucu aynı anda sayacı güncellediği için yarış durumu oluşmasını önlemek; ilk okuyucunun yazma kilidini alıp sonuncunun bırakmasını doğru belirlemek
- Okuyucuları sıraya koymak
- Deadlock u önlemek için gerekmez
- Performans için
> okuyucu_sayisi == 1 olduğunda rw_mutex beklenir, 0 olduğunda bırakılır.

? coktan
Öncelik kalıtımı (priority inheritance) protokolü ne yapar?
- Düşük öncelikli görevi sonlandırır
* Yüksek öncelikli bir görevin beklediği kilidi tutan düşük öncelikli göreve, kilidi bırakana kadar geçici olarak yüksek öncelik verir
- Tüm görevlere eşit öncelik verir
- Kilitleri kaldırır
- Görevleri farklı çekirdeklere dağıtır
> Öncelik terselmesini sınırlar.

? coktan
Semafor ile monitör karşılaştırıldığında hangisi doğrudur?
* Monitörde karşılıklı dışlama otomatik sağlanır; semaforlarda programcı wait/signal ı doğru yerlere koymak zorundadır
- Semaforlar daha güvenlidir
- Monitörler koşul beklemeyi desteklemez
- Semaforla monitör uygulanamaz
- Monitör yalnızca donanımda bulunur
> Monitör, semaforlarla uygulanabilir; ifade gücü eşdeğerdir.

? coktan
Yemek yiyen filozoflarda "çift numaralı filozof önce sağ, tek numaralı önce sol çubuğu alır" çözümü hangi deadlock koşulunu bozar?
- Karşılıklı dışlama
- Tut ve bekle
- Kesintisizlik
* Döngüsel bekleme
- Hiçbiri
> Asimetrik sıra, tüm filozofların aynı yönde beklediği döngüyü engeller.

? dy
Bir semaforun negatif değerinin mutlak değeri, (wait te azaltıp sonra bloke olan uygulamalarda) o semaforda bekleyen thread sayısını gösterir.
= doğru
> Klasik ders kitabı uygulamasında değer önce azaltılır, sonra negatifse bloke olunur.

? dy
Koşul değişkenindeki signal, semafordaki signal gibi bekleyen yoksa "hatırlanır".
= yanlış
> Koşul değişkeninin değeri yoktur; bekleyen yoksa signal etkisiz kalır.

? klasik
Birinci okuyucu-yazıcı problemi (okuyuculara öncelik) için okuyucu ve yazıcı kodlarını semaforlarla yazınız; bu çözümün hangi grubu açlığa uğratabileceğini açıklayınız.
= Paylaşılan: semaphore rw_mutex = 1, mutex = 1; int okuyucu_sayisi = 0. Yazıcı: wait(rw_mutex); yaz(); signal(rw_mutex). Okuyucu: wait(mutex); okuyucu_sayisi++; if (okuyucu_sayisi == 1) wait(rw_mutex); signal(mutex); oku(); wait(mutex); okuyucu_sayisi−−; if (okuyucu_sayisi == 0) signal(rw_mutex); signal(mutex). Açıklama: ilk okuyucu yazıcıları engeller, son okuyucu serbest bırakır; okuyucular birlikte okuyabilir. En az bir okuyucu okurken yeni okuyucular beklemeden katıldığı için sürekli okuyucu geldiğinde okuyucu_sayisi hiç 0 olmaz ve yazıcılar açlığa uğrar. Puanlama: yazıcı (2), okuyucu (5), açlık açıklaması (3).
> Adil çözümler için yazıcı geldiğinde yeni okuyucuları durduran ek bir "sıra" semaforu kullanılır.
