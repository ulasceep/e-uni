# 5. Hafta: CPU Zamanlama II

## kolay

? coktan
Round Robin (RR) zamanlamasının temel fikri nedir?
- En kısa işi önce çalıştırmak
* Her prosese sırayla sabit bir zaman dilimi (quantum) vermek; süresi dolan proses kuyruğun sonuna geçer
- En yüksek öncelikliyi çalıştırmak
- Prosesleri bitene kadar çalıştırmak
- Rastgele proses seçmek
> Zaman paylaşımlı sistemler için tasarlanmıştır.

? coktan
RR de zaman dilimi çok büyük seçilirse algoritma neye dönüşür?
* FCFS
- SJF
- Öncelik zamanlaması
- SRTF
- EDF
> Her proses dilimi dolmadan biter.

? coktan
RR de zaman dilimi çok küçük seçilirse ne olur?
- Algoritma SJF ye dönüşür
* Bağlam değiştirme ek yükü artar, CPU zamanının büyük kısmı geçişlere harcanır
- Açlık oluşur
- Prosesler hiç çalışmaz
- Ortalama dönüş süresi her zaman azalır
> Dilim, bağlam değiştirme süresinden çok büyük olmalıdır.

? coktan
Hepsi 0 anında gelen P1 (24), P2 (3), P3 (3) için RR (q = 4) ortalama bekleme süresi nedir?
- 17
* 5,67
- 4
- 7
- 10
> Gantt: P1 0–4, P2 4–7, P3 7–10, P1 10–30. Bekleme: 6, 4, 7 → 17 / 3.

? coktan
Gerçek zamanlı sistemlerde "sert (hard) gerçek zamanlı" ne demektir?
- Görevlerin hızlı çalışması yeterlidir
* Son tarihin (deadline) kaçırılması sistem hatası sayılır
- Son tarihler isteğe bağlıdır
- Yalnızca ortalama yanıt süresi önemlidir
- Zamanlama yapılmaz
> Örnek: hava yastığı kontrolü. Yumuşak gerçek zamanlıda (ör. video) ara sıra kaçırma tolere edilir.

? dy
RR de açlık (starvation) oluşmaz.
= doğru
> Her proses en geç (n − 1)·q süre sonra CPU alır.

? dy
RR, SJF ye göre genellikle daha düşük ortalama dönüş süresi verir.
= yanlış
> RR genellikle daha yüksek ortalama dönüş süresi ama daha iyi yanıt süresi verir.

? klasik
Varış ve CPU süreleri P1 (0, 5), P2 (1, 3), P3 (2, 1), P4 (3, 2), P5 (4, 3) olan prosesler için RR (q = 2) Gantt şemasını çiziniz ve ortalama bekleme süresini hesaplayınız. (Aynı anda kuyruğa giriş durumunda yeni gelen proses, dilimi biten prosesten önce kuyruğa girer.)
= Gantt: P1 0–2, P2 2–4, P3 4–5, P1 5–7, P4 7–9, P5 9–11, P2 11–12, P1 12–13, P5 13–14. Tamamlanma: P1 13, P2 12, P3 5, P4 9, P5 14. Dönüş: 13, 11, 3, 6, 10. Bekleme (dönüş − CPU): P1 8, P2 8, P3 2, P4 4, P5 7 → 29 / 5 = 5,8. Puanlama: kuyruk sırası ve Gantt (6), bekleme süreleri (3), ortalama (1).
> Kuyruk kuralı (yeni gelen önce mi, kesilen önce mi) Gantt şemasını değiştirebilir; sınavda belirtilmelidir.

## orta

? coktan
Hepsi 0 anında gelen P1 (10), P2 (4), P3 (6) için RR (q = 3) ortalama dönüş süresi nedir?
- 14,67
* 16,33
- 9,67
- 20
- 13
> Gantt: P1 0–3, P2 3–6, P3 6–9, P1 9–12, P2 12–13, P3 13–16, P1 16–20. Dönüş: 20, 13, 16.

? coktan
Geri beslemeli çok seviyeli kuyrukta (MLFQ) CPU yoğun bir proses zamanla ne olur?
- Üst (yüksek öncelikli) kuyruğa çıkar
* Dilimini tamamen kullandıkça alt (düşük öncelikli, büyük dilimli) kuyruklara iner
- Sonlandırılır
- Aynı kuyrukta kalır
- G/Ç kuyruğuna geçer
> G/Ç yoğun, etkileşimli prosesler üst kuyruklarda kalır ve hızlı yanıt alır.

? coktan
Periyotları ve çalışma süreleri T1 (P = 50, C = 20), T2 (P = 100, C = 35) olan görevler için toplam CPU kullanımı nedir?
- 0,55
* 0,75
- 0,85
- 0,4
- 1,1
> 20/50 + 35/100 = 0,4 + 0,35 = 0,75.

? coktan
Hız monotonik (Rate Monotonic, RM) zamanlamada öncelik nasıl atanır?
- Son tarihi en yakın olana dinamik olarak
* Periyodu en kısa olan göreve en yüksek statik öncelik
- Çalışma süresi en uzun olana
- Rastgele
- Varış sırasına göre
> EDF ise önceliği her an en yakın son tarihe göre dinamik olarak belirler.

? coktan
Çok işlemcili zamanlamada işlemci yakınlığı (processor affinity) neden önemlidir?
- Prosesleri eşit dağıtmak için
* Proses aynı çekirdekte kaldığında önbellekteki verileri yeniden kullanır; göç (migration) önbellek kayıplarına yol açar
- Kilitlenmeyi önlemek için
- Zaman dilimini büyütmek için
- Bellek tahsisi için
> Yük dengeleme ile yakınlık arasında bir ödünleşim vardır.

? dy
EDF zamanlaması, toplam CPU kullanımı 1 i aşmadığı sürece periyodik ve kesilebilir görevleri tek işlemcide son tarihleri kaçırmadan zamanlayabilir.
= doğru
> EDF tek işlemcide optimaldir (U ≤ 1).

? dy
RM zamanlamada toplam kullanım 1 den küçükse tüm görevler her zaman zamanlanabilir.
= yanlış
> RM için yeterli koşul U ≤ n(2^(1/n) − 1) dir; 2 görev için ≈ 0,828.

? klasik
Üç kuyruklu bir MLFQ tasarlanmıştır: Q0 (RR, q = 8), Q1 (RR, q = 16), Q2 (FCFS). Yeni prosesler Q0 a girer, dilimini tamamen kullanan proses bir alt kuyruğa iner, üst kuyruk boş değilse alt kuyruk çalışmaz. 0 anında gelen ve G/Ç yapmayan, 30 ms CPU gerektiren tek bir prosesin yolculuğunu açıklayınız. Etkileşimli prosesler neden bu düzende avantajlıdır?
= Proses Q0 da 8 ms çalışır (kalan 22), dilimi tükettiği için Q1 e iner. Q1 de 16 ms çalışır (kalan 6), dilimi tükettiği için Q2 ye iner. Q2 de FCFS ile kalan 6 ms çalışıp biter (toplam 30 ms). Etkileşimli prosesler kısa CPU patlamalarından sonra G/Ç için bloke olur, dilimlerini doldurmadıkları için Q0 da kalır ve en yüksek öncelikle hızlı yanıt alırlar. Uzun CPU işleri alt kuyruklarda büyük dilimlerle daha az bağlam değiştirerek çalışır. Açlığı önlemek için alt kuyruklardaki proseslerin belli aralıklarla üst kuyruğa yükseltilmesi (aging/boost) gerekir. Puanlama: yolculuk (5), etkileşimli prosesler (3), açlık önlemi (2).
> MLFQ, iş süresini önceden bilmeden SJF benzeri davranış elde eder.

## zor

? coktan
Periyot ve çalışma süreleri T1 (P = 4, C = 1), T2 (P = 5, C = 2), T3 (P = 20, C = 5) olan görev kümesi için hangisi doğrudur?
- U > 1, hiçbir algoritma zamanlayamaz
* U = 0,9; EDF ile zamanlanabilir; RM sınırı (≈ 0,780) aşıldığı için RM için kesin yanıt ayrıntılı analiz gerektirir
- U = 0,7; RM ile kesinlikle zamanlanabilir
- U = 1; yalnızca RM zamanlayabilir
- U = 0,5; her algoritma zamanlayabilir
> 1/4 + 2/5 + 5/20 = 0,25 + 0,4 + 0,25 = 0,9.

? coktan
RR de zaman dilimi q, bağlam değiştirme süresi s ise CPU nun yararlı iş oranı (tüm prosesler dilimi tamamen kullanırsa) nedir?
- s / (q + s)
* q / (q + s)
- q / s
- 1 − q
- s / q
> q = 10 ms, s = 1 ms için ≈ %91.

? coktan
Öncelik terselmesi (priority inversion) nedir?
* Yüksek öncelikli bir görevin, düşük öncelikli görevin tuttuğu kaynağı beklerken orta öncelikli görevler yüzünden süresiz gecikmesi
- Önceliklerin ters sırayla atanması
- Düşük öncelikli görevin hiç çalışmaması
- RR nin FCFS ye dönüşmesi
- Kuyrukların yer değiştirmesi
> Çözüm: öncelik kalıtımı (priority inheritance). Mars Pathfinder olayıyla bilinir.

? coktan
Linux CFS (Completely Fair Scheduler) bir sonraki çalışacak görevi nasıl seçer?
- Sabit öncelik kuyruğundan
* Sanal çalışma süresi (vruntime) en küçük olan görevi, kırmızı-siyah ağaçtan seçer
- Rastgele
- En uzun bekleyeni FIFO ile
- En kısa CPU patlaması tahminine göre
> nice değeri vruntime ın artış hızını etkiler.

? coktan
Çok çekirdekli sistemlerde "itme (push) göçü" ve "çekme (pull) göçü" neyi amaçlar?
- Bellek sayfalarını taşımayı
* Yük dengelemeyi: aşırı yüklü çekirdekten görev itmek veya boş çekirdeğin görev çekmesi
- Kesmeleri dağıtmayı
- Önbelleği temizlemeyi
- Thread oluşturmayı
> Ortak bir hazır kuyruğu yerine çekirdek başına kuyruk kullanıldığında gereklidir.

? dy
RM zamanlama, statik öncelikli algoritmalar arasında optimaldir: bir görev kümesi herhangi bir statik öncelik atamasıyla zamanlanabiliyorsa RM ile de zamanlanabilir.
= doğru
> Liu ve Layland (1973) sonucu.

? dy
RR zaman dilimini küçültmek ortalama dönüş süresini her zaman azaltır.
= yanlış
> Dönüş süresi dilimle tekdüze değişmez; çok küçük dilim bağlam değiştirme ve gecikmelerle dönüşü artırabilir.

? klasik
İki periyodik görev: T1 (P = 50, C = 25), T2 (P = 80, C = 35); son tarihler periyot sonudur. (a) Toplam kullanımı hesaplayınız. (b) RM ile 0–80 aralığında zamanlamayı çizip son tarih kaçırılıp kaçırılmadığını belirleyiniz. (c) EDF ile aynı aralığı değerlendiriniz.
= (a) U = 25/50 + 35/80 = 0,5 + 0,4375 = 0,9375 (RM sınırı 0,828 aşıldı, EDF ≤ 1 sağlandı). (b) RM: T1 daha yüksek öncelikli. 0–25 T1, 25–50 T2 (25 birim, kalan 10), 50 de T1 in 2. örneği gelir ve T2 yi keser: 50–75 T1, 75–80 T2 (5 birim, kalan 5). t = 80 de T2 nin son tarihi dolar ama 5 birim eksiktir: son tarih kaçırılır. (c) EDF: 0–25 T1 (son tarih 50 < 80), 25–60 T2: 50 de gelen T1 in son tarihi 100 > 80 olduğundan T2 kesilmez ve 60 ta biter (son tarih 80 içinde). 60–85 T1 (son tarih 100). Son tarih kaçırılmaz. Puanlama: (a) 2, (b) 5, (c) 3.
> Bu örnek EDF nin RM den daha yüksek kullanım oranlarını zamanlayabildiğini gösterir.
