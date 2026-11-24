# 14. Hafta: Yığın Depolama ve G/Ç

## kolay

? coktan
Sabit disk erişim süresinin bileşenleri nelerdir?
* Arama (seek) süresi, dönme gecikmesi (rotational latency) ve aktarım süresi
- Yalnızca aktarım süresi
- CPU süresi ve bellek süresi
- Önbellek süresi ve TLB süresi
- Derleme ve bağlama süresi
> Arama süresi genellikle en büyük bileşendir; disk zamanlama onu azaltmayı hedefler.

? coktan
7200 RPM bir diskin ortalama dönme gecikmesi yaklaşık nedir?
- 8,33 ms
* 4,17 ms
- 1 ms
- 7,2 ms
- 0,5 ms
> Bir tur 60/7200 s = 8,33 ms; ortalama yarım tur.

? coktan
SSTF (en kısa arama süresi önce) disk zamanlamasının sakıncası nedir?
- Her zaman en uzun hareketi yapar
* Kafaya uzak istekler açlığa uğrayabilir
- Uygulanması imkânsızdır
- FCFS ile aynıdır
- Diski bozar
> Sürekli kafaya yakın istekler gelirse uzak istek beklemeye devam eder.

? coktan
RAID 1 hangi tekniği kullanır?
- Şeritleme (striping), yedeklilik yok
* Yansıtma (mirroring)
- Dağıtılmış eşlik (parity)
- Çift eşlik
- Sıkıştırma
> Her veri iki diske yazılır; kapasitenin yarısı kullanılabilir.

? coktan
DMA kullanılmasının amacı nedir?
- Kesmeleri ortadan kaldırmak
* Aygıt ile bellek arasındaki büyük veri aktarımlarını CPU yu meşgul etmeden yapmak
- Diski hızlandırmak
- Sayfa hatalarını azaltmak
- CPU frekansını artırmak
> CPU aktarımı başlatır; DMA denetleyicisi bitince kesme üretir.

? dy
SSD lerde arama süresi ve dönme gecikmesi olmadığından disk kafa zamanlama algoritmalarının önemi azdır.
= doğru
> SSD ler için genellikle basit FCFS (NOOP) veya birleştirme yapan zamanlayıcılar kullanılır.

? dy
RAID 0, disklerden biri bozulduğunda veriyi korur.
= yanlış
> RAID 0 yalnızca şeritleme yapar; yedeklilik yoktur, bir disk bozulursa veri kaybolur.

? klasik
Kafa 53. silindirde, silindirler 0–199 dur. İstek kuyruğu (geliş sırasıyla): 98, 183, 37, 122, 14, 124, 65, 67. FCFS ve SSTF algoritmaları için hizmet sırasını ve toplam kafa hareketini bulunuz.
= FCFS: 53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67. Hareket: 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 silindir. SSTF: 53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183. Hareket: 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 silindir. Puanlama: FCFS sıra ve toplam (5), SSTF sıra ve toplam (5).
> SSTF, FCFS ye göre hareketi neredeyse üçte bire indirir ama optimal değildir.

## orta

? coktan
Kafa 53 te ve 0 yönüne hareket ediyorken (silindirler 0–199) kuyruk 98, 183, 37, 122, 14, 124, 65, 67 için SCAN algoritmasının toplam kafa hareketi nedir?
- 208
* 236
- 299
- 382
- 640
> 53 → 37 → 14 → 0 (uç) → 65 → … → 183: 53 + 183 = 236.

? coktan
Aynı kuyruk (98, 183, 37, 122, 14, 124, 65, 67), kafa 53 te ve 0 yönüne hareket ediyorken LOOK algoritmasının toplam hareketi nedir?
* 208
- 236
- 299
- 322
- 640
> 53 → 37 → 14 (uca gitmeden döner) → 65 → … → 183: 39 + 169 = 208.

? coktan
C-SCAN algoritmasının SCAN a göre avantajı nedir?
- Daha az toplam hareket yapar
* Silindirlere daha düzgün (eşit) bekleme süresi sağlar; kafa tek yönde hizmet verip başa döner
- Açlığa neden olur
- Uçlara hiç gitmez
- Rastgele hizmet verir
> SCAN da ortadaki silindirler uçlardakilerden daha sık hizmet alır.

? coktan
4 diskli RAID 5 dizisinde kullanılabilir kapasite oranı nedir?
- %50
* %75
- %100
- %25
- %66
> (n − 1)/n: bir diskin kapasitesi dağıtılmış eşlik için kullanılır.

? coktan
Yoklama (polling) yerine kesme güdümlü G/Ç ne zaman daha verimlidir?
- Aygıt çok hızlı ve hemen hazır olduğunda
* Aygıtın hazır olması uzun sürdüğünde; CPU beklemek yerine başka işlere geçebilir
- Hiçbir zaman
- Yalnızca tek kullanıcılı sistemlerde
- Yalnızca DMA yoksa
> Çok hızlı aygıtlarda yoklama, kesme ek yükünden daha ucuz olabilir.

? dy
RAID 5, tek bir disk arızasında veriyi eşlik bilgisinden yeniden oluşturabilir.
= doğru
> İki disk aynı anda bozulursa RAID 5 veri kaybeder; RAID 6 iki arızaya dayanır.

? dy
RAID, yedeklemenin (backup) yerini tamamen tutar.
= yanlış
> RAID donanım arızasına karşı korur; yanlışlıkla silme, yazılım hatası veya fidye yazılımına karşı korumaz.

? klasik
Kafa 53. silindirde ve yüksek numaralara doğru hareket etmektedir (silindirler 0–199). Kuyruk: 98, 183, 37, 122, 14, 124, 65, 67. SCAN, C-SCAN (dönüş hareketi sayılır), LOOK ve C-LOOK için toplam kafa hareketini hesaplayınız.
= SCAN: 53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 (uç) → 37 → 14: (199 − 53) + (199 − 14) = 146 + 185 = 331. C-SCAN: 53 → … → 183 → 199 → 0 (dönüş) → 14 → 37: 146 + 199 + 37 = 382. LOOK: 53 → … → 183 → 37 → 14: (183 − 53) + (183 − 14) = 130 + 169 = 299. C-LOOK: 53 → … → 183 → 14 → 37: 130 + 169 + 23 = 322. Puanlama: her algoritma (4 × 2,5).
> Dönüş hareketinin sayılıp sayılmayacağı sınavda belirtilmelidir; sayılmazsa C-SCAN 183 olur.

## zor

? coktan
Bir diskte ortalama arama 5 ms, 10.000 RPM ve aktarım hızı 100 MB/s ise 4 KB lık rastgele bir bloğun ortalama erişim süresi yaklaşık nedir?
- 5 ms
* 8,04 ms
- 11 ms
- 3 ms
- 0,04 ms
> Dönme: 60/10.000/2 = 3 ms; aktarım: 4 KB/100 MB/s ≈ 0,04 ms. 5 + 3 + 0,04 ≈ 8,04 ms.

? coktan
RAID 10 (1+0) ile RAID 5 arasındaki temel ödünleşim nedir?
* RAID 10 daha yüksek yazma performansı ve hızlı yeniden oluşturma sağlar ama kapasitenin yarısını kullanır; RAID 5 daha verimli kapasite kullanır ama küçük yazmalarda eşlik güncelleme maliyeti vardır
- RAID 5 her açıdan üstündür
- RAID 10 yedeklilik sağlamaz
- RAID 5 yansıtma kullanır
- Aralarında fark yoktur
> RAID 5 te küçük bir yazma: eski veri ve eşlik okunur, yeni veri ve eşlik yazılır (4 G/Ç).

? coktan
RAID 5 te eşlik bilgisi nasıl hesaplanır?
- Verilerin toplamı olarak
* Aynı şeritteki veri bloklarının XOR u olarak
- Verilerin ortalaması olarak
- CRC olarak
- Hash olarak
> Bozulan blok, kalan blokların XOR u ile yeniden oluşturulur.

? coktan
G/Ç alt sistemindeki tamponlama (buffering) hangi amaçla kullanılır?
- Diski şifrelemek
* Üretici ve tüketici arasındaki hız farkını dengelemek, farklı aktarım boyutlarına uyum sağlamak ve kopyalama semantiğini desteklemek
- Kesmeleri kapatmak
- Sayfa tablosunu küçültmek
- Deadlock u önlemek
> Çift tamponlama ile biri doldurulurken diğeri boşaltılır.

? coktan
Spooling (ör. yazıcı kuyruğu) ne sağlar?
- Yazıcıyı hızlandırır
* Paylaşılamayan bir aygıta gönderilen çıktıları diskte kuyruklayarak birden çok prosesin aygıtı karışmadan kullanmasını
- Bellek tasarrufu
- Ağ güvenliği
- Disk şeritlemesi
> Çıktılar sırayla tek tek aygıta gönderilir.

? dy
Disk zamanlamada SSTF, toplam kafa hareketi bakımından her zaman optimal sonuç verir.
= yanlış
> Açgözlüdür; bazı kuyruklarda SCAN veya başka bir sıra daha az toplam hareket sağlar.

? dy
Bir aygıt sürücüsü, çekirdeğin geri kalanına aygıtın ayrıntılarını gizleyen standart bir arayüz sunar.
= doğru
> Böylece yeni aygıtlar çekirdek değiştirilmeden eklenebilir.

? klasik
4 diskli bir RAID 5 dizisinde (D0–D3) bir şeritte veri blokları A = 1011, B = 0110, C = 1100 ve eşlik P bulunmaktadır. (a) P yi hesaplayınız. (b) B nin bulunduğu disk bozulursa B nasıl yeniden oluşturulur? (c) A 0011 olarak güncellenirse yeni eşliği yalnızca eski A, yeni A ve eski P kullanarak bulunuz.
= (a) P = A ⊕ B ⊕ C = 1011 ⊕ 0110 = 1101; 1101 ⊕ 1100 = 0001. P = 0001. (b) B = A ⊕ C ⊕ P = 1011 ⊕ 1100 = 0111; 0111 ⊕ 0001 = 0110 = B. (c) P_yeni = P_eski ⊕ A_eski ⊕ A_yeni = 0001 ⊕ 1011 ⊕ 0011 = 1010 ⊕ 0011 = 1001. Doğrulama: 0011 ⊕ 0110 ⊕ 1100 = 0101 ⊕ 1100 = 1001. Puanlama: (a) 3, (b) 3, (c) 4.
> (c) deki yöntem küçük yazmalarda tüm şeridi okumayı önler (okuma-değiştir-yaz).
