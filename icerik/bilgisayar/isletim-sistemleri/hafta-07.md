# 7. Hafta: Vize Tekrarı

## kolay

? coktan
Aşağıdakilerden hangisi bir sistem çağrısıdır?
- printf
- strlen
* fork
- malloc
- sqrt
> printf ve malloc kütüphane fonksiyonlarıdır (içeride write, brk/mmap gibi çağrılar kullanabilirler).

? coktan
Bir proses zaman dilimi dolduğunda hangi duruma geçer?
- Bekliyor
* Hazır
- Sonlandı
- Yeni
- Askıda (suspended)
> Kesilen proses hazır kuyruğuna döner.

? coktan
Aynı prosesin thread leri arasında hangisi paylaşılır?
- Program sayacı
- Yazmaçlar
- Yığın
* Heap ve global değişkenler
- Thread kimliği
> Diğerleri her thread e özeldir.

? coktan
Hangisi kesintili (preemptive) bir zamanlama algoritmasıdır?
- FCFS
- Kesintisiz SJF
* Round Robin
- Kesintisiz öncelik
- Hiçbiri
> RR zaman dilimi dolunca prosesi keser.

? coktan
Kritik bölge çözümünde "ilerleme (progress)" koşulu ne demektir?
- Her thread en fazla bir kez girebilir
* Kritik bölgede kimse yoksa ve girmek isteyenler varsa, giriş kararı süresiz ertelenemez ve yalnızca girmek isteyenler bu karara katılır
- Thread ler sırayla girmek zorundadır
- Kritik bölge hızlı olmalıdır
- En yüksek öncelikli thread girer
> Sınırlı bekleme ise bir thread in kaç kez sollanabileceğini sınırlar.

? dy
Bağlam değiştirme sırasında CPU yararlı kullanıcı işi yapmaz.
= doğru
> Bu süre saf ek yüktür.

? dy
SJF algoritmasında açlık (starvation) oluşamaz.
= yanlış
> Sürekli kısa işler gelirse uzun bir iş sonsuza kadar bekleyebilir.

? klasik
Aşağıdaki programın kaç proses oluşturduğunu (başlangıç dahil) ve terminale kaç satır yazdırdığını açıklayınız.
```
int main() {
    int i;
    for (i = 0; i < 2; i++) {
        fork();
        printf("i=%d\n", i);
    }
    return 0;
}
```
= i = 0 turunda fork ile 2 proses olur; ikisi de "i=0" yazar (2 satır). i = 1 turunda bu 2 prosesin her biri fork yapar, 4 proses olur; dördü de "i=1" yazar (4 satır). Toplam 4 proses (başlangıç dahil) ve 6 satır: 2 tane "i=0", 4 tane "i=1". Puanlama: proses sayısı (4), satır sayısı ve dağılımı (4), gerekçe (2).
> Çıktı bir dosyaya yönlendirilirse stdio tamponu fork ile kopyalandığından satır sayısı değişebilir; terminalde satır tamponlu olduğu için 6 satır görülür.

## orta

? coktan
Varış ve CPU süreleri P1 (0, 6), P2 (2, 2), P3 (4, 3) için SRTF ortalama bekleme süresi nedir?
- 2
* 1,67
- 3
- 2,33
- 1
> Gantt: P1 0–2, P2 2–4, P3 4–7 (4 te P1 in kalanı 4, P3 ün 3), P1 7–11. Bekleme: P1 11 − 6 = 5, P2 0, P3 0 → 5 / 3 ≈ 1,67.

? coktan
Amdahl yasasına göre seri kısmı %50 olan bir program sonsuz çekirdekte en fazla kaç kat hızlanır?
- 1,5
* 2
- 4
- 50
- Sonsuz
> 1 / 0,5 = 2.

? coktan
wait() sistem çağrısının işlevi nedir?
- Belirli bir süre uyumak
* Bir çocuk proses sonlanana kadar ebeveyni bekletmek ve çocuğun çıkış durumunu almak
- Bir kilidi beklemek
- G/Ç tamamlanmasını beklemek
- Bir semaforu artırmak
> Zombi proseslerin temizlenmesini sağlar.

? coktan
Kullanıcı düzeyi thread lerin çekirdek düzeyi thread lere göre dezavantajı nedir?
- Oluşturulmaları yavaştır
* Çekirdek onları göremez; bir thread bloklayan çağrı yaparsa (çoka-bir modelde) tüm proses bloke olur
- Daha fazla bellek kullanırlar
- Bağlam değiştirmeleri daha pahalıdır
- Taşınabilir değildir
> Ayrıca çok çekirdekte paralel çalıştırılamazlar.

? coktan
compare_and_swap gibi donanım komutlarının senkronizasyondaki rolü nedir?
- Kesmeleri kapatmak
* Okuma ve koşullu yazmayı tek bölünmez işlemde yaparak kilit ve kilitsiz yapılar kurmayı sağlamak
- Bellek tahsis etmek
- Zamanlayıcıyı ayarlamak
- Proses oluşturmak
> Yazılım çözümleri (Peterson) modern donanımda güvenilir değildir.

? dy
Round Robin zaman dilimi, CPU patlamalarının çoğundan (yaklaşık %80) biraz uzun seçilirse iyi sonuç verir.
= doğru
> Çoğu proses tek dilimde biter, gereksiz bağlam değiştirme azalır.

? dy
Mikroçekirdekte bir aygıt sürücüsü çökerse tüm işletim sistemi mutlaka çöker.
= yanlış
> Sürücü kullanıcı modunda ayrı bir süreç olduğundan yeniden başlatılabilir.

? klasik
Hepsi 0 anında gelen P1 (5), P2 (3), P3 (8), P4 (2) için FCFS (P1, P2, P3, P4 sırası), SJF ve RR (q = 3) algoritmalarının ortalama bekleme sürelerini hesaplayıp karşılaştırınız.
= FCFS: P1 0–5, P2 5–8, P3 8–16, P4 16–18; bekleme 0, 5, 8, 16 → 29 / 4 = 7,25. SJF: P4 0–2, P2 2–5, P1 5–10, P3 10–18; bekleme P1 5, P2 2, P3 10, P4 0 → 17 / 4 = 4,25. RR (q = 3): P1 0–3, P2 3–6, P3 6–9, P4 9–11, P1 11–13, P3 13–18; bekleme P1 13 − 5 = 8, P2 3, P3 18 − 8 = 10, P4 9 → 30 / 4 = 7,5. En iyi SJF (4,25); RR beklemede en kötü ama yanıt süresi daha iyidir. Puanlama: FCFS (3), SJF (3), RR (3), karşılaştırma (1).
> RR de ilk yanıt süreleri: P1 0, P2 3, P3 6, P4 9.

## zor

? coktan
Aşağıdaki program kaç kez "A" yazdırır?
```
int main() {
    fork();
    if (fork() == 0)
        fork();
    printf("A\n");
    return 0;
}
```
- 4
* 6
- 8
- 5
- 3
> İlk fork: 2 proses. Her biri ikinci fork u yapar (4 proses); yalnızca ikinci fork un çocukları (2 tane) bir kez daha fork yapar: 4 + 2 = 6.

? coktan
Tek çekirdekli bir sistemde bağlam değiştirme 1 ms, zaman dilimi 9 ms ise ve tüm prosesler dilimi tamamen kullanıyorsa CPU nun yararlı iş oranı nedir?
- %100
* %90
- %10
- %81
- %50
> 9 / (9 + 1) = 0,9.

? coktan
Paralel kısmı %90 olan bir programın 10 çekirdekteki hızlanması yaklaşık nedir?
- 10
- 9
* 5,26
- 3,57
- 2
> 1 / (0,1 + 0,09) = 1 / 0,19 ≈ 5,26.

? coktan
Hangi senaryoda karşılaştırılan iki zamanlama algoritması kesinlikle aynı Gantt şemasını üretir?
- RR (q = 1) ve FCFS, her girdi için
* Tüm prosesler aynı anda geldiğinde SRTF ve kesintisiz SJF
- Öncelik ve RR, her girdi için
- FCFS ve SJF, her girdi için
- RR ve SJF, her girdi için
> Yeni varış olmadığından SRTF hiçbir zaman kesinti yapmaz.

? coktan
İki thread in ortak bir değişkeni 1000 er kez kilitsiz artırdığı bir programda son değer için ne söylenebilir? (başlangıç 0)
- Her zaman 2000 dir
* 2000 veya daha küçük olabilir; en kötü durumda 2 ye kadar düşebilir
- Her zaman 1000 dir
- 2000 den büyük olabilir
- Her zaman 0 dır
> Bilinen kötü araya girme senaryosuyla sonuç 2 bile olabilir.

? dy
Çok seviyeli geri beslemeli kuyruk (MLFQ), proseslerin CPU patlama sürelerini önceden bilmeye gerek duymadan SJF ye yaklaşan bir davranış sergiler.
= doğru
> Kısa işler üst kuyrukta biter; uzun işler aşağı iner.

? dy
Peterson algoritması üç veya daha fazla thread için değişiklik yapılmadan kullanılabilir.
= yanlış
> İki thread için tasarlanmıştır; n thread için filtre veya fırıncı (bakery) algoritması gerekir.

? klasik
Varış ve CPU süreleri P1 (0, 10), P2 (1, 2), P3 (3, 4), P4 (6, 1) olan prosesler için SRTF ve RR (q = 3; aynı anda yeni gelen önce kuyruğa girer) Gantt şemalarını çiziniz ve ortalama dönüş sürelerini hesaplayınız.
= SRTF (eşitlikte çalışan proses devam eder): P1 0–1, P2 1–3, P3 3–7 (6 da P4 gelir; P3 ün kalanı 1 = P4 ün süresi, P3 devam eder), P4 7–8, P1 8–17. Dönüş: P1 17, P2 2, P3 4, P4 2 → 25 / 4 = 6,25. RR (q = 3): P1 0–3 (1 de P2, 3 te P3 gelir; kuyruk P2, P3, P1), P2 3–5, P3 5–8 (6 da P4 gelir; kuyruk P1, P4, P3), P1 8–11, P4 11–12, P3 12–13, P1 13–17. Dönüş: P1 17, P2 4, P3 10, P4 6 → 37 / 4 = 9,25. Puanlama: SRTF Gantt ve ortalama (5), RR Gantt ve ortalama (5). Eşitlikte P4 ü önce çalıştıran çözüm de (P4 6–7, P3 7–8; ortalama yine 6,25) tam puan alır.
> SRTF ortalama dönüşte belirgin şekilde üstündür; ancak uzun işin (P1) açlığa uğrama riski vardır.
