# 2. Hafta: Prosesler

## kolay

? coktan
Proses (süreç) nedir?
- Diskte duran bir program dosyası
* Çalışmakta olan bir program: kod, veri, yığın, heap ve CPU durumuyla birlikte
- Bir donanım birimi
- Bir dosya sistemi
- Bir kullanıcı hesabı
> Program pasif, proses aktif bir varlıktır.

? coktan
Proses kontrol bloğu (PCB) neyi saklar?
- Yalnızca programın kaynak kodunu
* Proses durumu, program sayacı, yazmaçlar, bellek bilgileri, açık dosyalar ve zamanlama bilgilerini
- Yalnızca kullanıcı adını
- Yalnızca dosya adlarını
- Diskin içeriğini
> Bağlam değiştirmede PCB ye kaydedilir ve PCB den yüklenir.

? coktan
Hangisi standart beş durumlu proses modelindeki bir durum değildir?
- Yeni (new)
- Hazır (ready)
- Çalışıyor (running)
- Bekliyor (waiting)
* Derleniyor (compiling)
> Beşinci durum sonlandı (terminated) dır.

? coktan
UNIX te yeni bir proses oluşturan sistem çağrısı hangisidir?
* fork()
- exec()
- wait()
- exit()
- open()
> fork çağıran prosesin bir kopyasını oluşturur.

? coktan
fork() çağrısının çocuk proseste döndürdüğü değer nedir?
- Çocuğun PID si
* 0
- −1
- Ebeveynin PID si
- 1
> Ebeveyne çocuğun PID si döner; hata durumunda −1.

? dy
Çalışan bir proses G/Ç isteği yaptığında bekliyor (waiting) durumuna geçer.
= doğru
> G/Ç tamamlanınca hazır durumuna geçer.

? dy
Bekliyor durumundaki bir proses doğrudan çalışıyor durumuna geçer.
= yanlış
> Önce hazır kuyruğuna girer; CPU yu zamanlayıcı verir.

? klasik
Beş durumlu proses modelini çiziniz; her durum geçişini (yeni→hazır, hazır→çalışıyor, çalışıyor→hazır, çalışıyor→bekliyor, bekliyor→hazır, çalışıyor→sonlandı) neden oluştuğuyla açıklayınız.
= Yeni→Hazır: proses oluşturulup kabul edildi. Hazır→Çalışıyor: zamanlayıcı prosesi seçti (dispatch). Çalışıyor→Hazır: zaman dilimi doldu veya daha öncelikli proses geldi (kesinti). Çalışıyor→Bekliyor: G/Ç veya bir olay bekleniyor. Bekliyor→Hazır: beklenen G/Ç/olay tamamlandı. Çalışıyor→Sonlandı: proses exit çağırdı veya öldürüldü. Puanlama: diyagram (2), her geçiş ve nedeni (6 × 1 = 6), bekliyor→çalışıyor geçişinin olmadığının belirtilmesi (2).
> Bir anda tek çekirdekte yalnızca bir proses çalışıyor durumundadır.

## orta

? coktan
Aşağıdaki program kaç kez "merhaba" yazdırır?
```
int main() {
    fork();
    fork();
    fork();
    printf("merhaba\n");
    return 0;
}
```
- 3
- 6
* 8
- 4
- 9
> Her fork proses sayısını ikiye katlar: 2³ = 8.

? coktan
exec() ailesi sistem çağrıları ne yapar?
- Yeni bir proses oluşturur
* Çağıran prosesin bellek görüntüsünü yeni bir programla değiştirir; PID aynı kalır
- Prosesi sonlandırır
- Çocuğu bekler
- Dosya açar
> Başarılı exec çağrısından sonraki satırlar çalışmaz.

? coktan
Zombi proses nedir?
- Sonsuz döngüdeki proses
* Sonlanmış ama ebeveyni henüz wait() ile çıkış durumunu almamış proses
- Ebeveyni ölmüş, çalışmaya devam eden proses
- Bellekte olmayan proses
- Kilitlenmiş proses
> Ebeveyni önce ölen proses ise yetim (orphan) olur ve init/systemd tarafından sahiplenilir.

? coktan
Bağlam değiştirme (context switch) sırasında ne olur?
- Program yeniden derlenir
* Çalışan prosesin durumu PCB sine kaydedilir ve seçilen prosesin durumu PCB sinden yüklenir
- Bellek tamamen silinir
- Tüm prosesler sonlandırılır
- Disk biçimlendirilir
> Bu süre yararlı iş yapılmayan ek yüktür.

? coktan
Paylaşılan bellek (shared memory) ile mesaj aktarımı (message passing) arasındaki fark nedir?
* Paylaşılan bellekte kurulumdan sonra veri çekirdek müdahalesi olmadan değiştirilir; mesaj aktarımında her mesaj çekirdek üzerinden geçer
- Mesaj aktarımı her zaman daha hızlıdır
- Paylaşılan bellek senkronizasyon gerektirmez
- Mesaj aktarımı yalnızca aynı makinede çalışır
- Aralarında fark yoktur
> Paylaşılan bellek hızlıdır ama erişimin senkronize edilmesi gerekir.

? dy
fork() ile oluşturulan çocuk proses, ebeveynin açık dosya tanımlayıcılarını devralır.
= doğru
> Dosya tanımlayıcı tablosu kopyalanır; aynı açık dosya girdilerini gösterirler.

? dy
fork() sonrasında ebeveyn ve çocuk aynı global değişkeni değiştirirse birbirlerinin değişikliğini görürler.
= yanlış
> Ayrı adres alanları vardır (copy-on-write); değişiklikler birbirini etkilemez.

? klasik
Aşağıdaki programın çıktısını ve x in her prosesteki son değerini açıklayınız.
```
int x = 5;
int main() {
    pid_t p = fork();
    if (p == 0) {
        x = x + 10;
        printf("cocuk: %d\n", x);
    } else {
        wait(NULL);
        x = x - 2;
        printf("ebeveyn: %d\n", x);
    }
    return 0;
}
```
= fork sonrası iki ayrı adres alanı vardır. Çocuk x i 15 yapar ve "cocuk: 15" yazar. Ebeveyn wait ile çocuğun bitmesini bekler, sonra kendi x ini (hâlâ 5) 3 yapar ve "ebeveyn: 3" yazar. wait sayesinde çıktı sırası kesindir: önce "cocuk: 15", sonra "ebeveyn: 3". Puanlama: ayrı adres alanları (4), değerler (3), wait in sırayı belirlemesi (3).
> wait olmasaydı iki satırın sırası zamanlamaya bağlı olurdu.

## zor

? coktan
Aşağıdaki program kaç kez "X" yazdırır?
```
int main() {
    if (fork() && fork())
        fork();
    printf("X\n");
    return 0;
}
```
- 3
- 5
* 4
- 6
- 8
> İlk fork un çocuğu 0 alır, && kısa devreyle durur. Ebeveyn ikinci fork u yapar; bu çocuk da 0 alır ve durur. Yalnızca ebeveynde koşul doğrudur ve üçüncü fork yapılır: ebeveyn + 3 çocuk = 4 proses.

? coktan
Copy-on-write (yazınca kopyala) fork un performansını nasıl artırır?
- Belleği sıkıştırarak
* Sayfalar başlangıçta ebeveyn ve çocuk arasında salt okunur paylaşılır; yalnızca yazılan sayfa kopyalanır
- Çocuğu diske yazarak
- Ebeveyni durdurarak
- exec i atlayarak
> fork ardından hemen exec yapılırsa hemen hiç kopyalama yapılmaz.

? coktan
Bir pipe (boru) ile ilgili hangisi doğrudur?
- İki yönlü ve sınırsız kapasitelidir
* Tek yönlüdür; boşsa okuyan, doluysa yazan bloke olur; tüm yazma uçları kapanınca okuma EOF (0) döndürür
- Yalnızca ilgisiz prosesler arasında kullanılır
- Veriler diske yazılır
- Okuma hiçbir zaman bloke olmaz
> Adlı borular (FIFO) ilgisiz prosesler arasında da kullanılabilir.

? coktan
Uzun dönemli (job) zamanlayıcının görevi nedir?
- Her milisaniyede çalışacak prosesi seçmek
* Hangi işlerin sisteme (belleğe) alınacağını belirleyerek çoklu programlama derecesini kontrol etmek
- Sayfa değiştirmek
- Disk kafasını hareket ettirmek
- Kesmeleri işlemek
> Kısa dönemli zamanlayıcı ise hazır kuyruğundan CPU ya proses seçer.

? coktan
for (i = 0; i < n; i++) fork(); döngüsünün sonunda toplam kaç proses vardır (başlangıç prosesi dahil)?
- n
- n + 1
* 2ⁿ
- 2ⁿ − 1
- n²
> Her turda var olan tüm prosesler bir kez fork yapar.

? dy
Ebeveyn proses wait() çağırmadan önce sonlanırsa çocuk proses yetim (orphan) olur ve init (veya systemd) tarafından sahiplenilir.
= doğru
> init yetim proseslerin çıkış durumlarını toplar.

? dy
Bağlam değiştirme süresi donanımdan bağımsızdır ve tüm sistemlerde aynıdır.
= yanlış
> Yazmaç sayısı, bellek hızı ve donanım desteğine (ör. birden çok yazmaç kümesi) bağlıdır.

? klasik
Ebeveyn prosesin bir pipe üzerinden çocuk prosese "merhaba" mesajını gönderdiği bir C programının iskeletini yazınız (pipe, fork, close, write, read kullanınız) ve kullanılmayan uçların neden kapatılması gerektiğini açıklayınız.
= int fd[2]; pipe(fd); pid_t p = fork(); if (p == 0) { close(fd[1]); char buf[32]; int n = read(fd[0], buf, sizeof buf − 1); buf[n] = '\0'; printf("%s\n", buf); close(fd[0]); } else { close(fd[0]); write(fd[1], "merhaba", 7); close(fd[1]); wait(NULL); }. Açıklama: fd[0] okuma, fd[1] yazma ucudur. Çocuk yazma ucunu kapatmazsa, tüm yazma uçları kapanmadığı için okuma hiçbir zaman EOF görmez ve döngüyle okuyan çocuk sonsuza kadar bekleyebilir. Ebeveynin okuma ucunu kapatması da kaynak sızıntısını önler ve okuyucu kalmadığında yazmanın SIGPIPE ile hata vermesini sağlar. Puanlama: pipe-fork sırası (2), doğru uçların kullanımı (3), read/write (2), kapatma gerekçesi (3).
> pipe fork tan önce oluşturulmalıdır ki çocuk tanımlayıcıları devralsın.
