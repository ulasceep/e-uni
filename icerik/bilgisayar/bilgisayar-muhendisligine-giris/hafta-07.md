# 7. Hafta: Yazılım Türleri ve İşletim Sistemleri

## kolay

? coktan
Aşağıdakilerden hangisi bir sistem yazılımıdır?
* Aygıt sürücüsü
- Kelime işlemci
- Web tarayıcı
- Muhasebe programı
- Oyun
> Sürücüler donanımı işletim sistemine tanıtır.

? coktan
Kullanıcı programının işletim sistemi çekirdeğinden hizmet istemesine ne ad verilir?
- Kesme vektörü
* Sistem çağrısı
- Bağlam değiştirme
- Sayfa hatası
- Derleme
> open, read, write, fork gibi.

? coktan
G/Ç işleminin bitmesini bekleyen bir süreç hangi durumdadır?
- Hazır
- Çalışıyor
* Bekliyor
- Yeni
- Sonlandı
> G/Ç bitince Hazır durumuna geçer.

? coktan
Aynı sürecin iş parçacıkları aşağıdakilerden hangisini paylaşır?
- Yığın (stack)
- Program sayacı
- Saklayıcılar
* Kod ve veri bölümleri (adres alanı)
- Hiçbirini
> Her iş parçacığının kendi yığını ve saklayıcıları vardır.

? coktan
Ortalama bekleme süresini en aza indiren (kesintisiz) zamanlama algoritması hangisidir?
- FCFS
- Round Robin
- Öncelik
- Rastgele
* SJF
> Kısa işler önce çalışınca toplam bekleme azalır.

? dy
Round Robin'de zaman dilimi çok büyük seçilirse algoritma FCFS gibi davranır.
= doğru
> Her süreç dilimi dolmadan biter.

? klasik
Sistem yazılımı ile uygulama yazılımı arasındaki farkı açıklayınız. Aşağıdakileri sınıflandırınız: Linux, ekran kartı sürücüsü, Excel, GCC derleyicisi, antivirüs, Chrome, UEFI.
= Sistem yazılımı donanımı yönetir ve diğer yazılımlara platform sağlar; uygulama yazılımı kullanıcının belirli bir işini görür. Sistem: Linux (işletim sistemi), ekran kartı sürücüsü, UEFI (ürün yazılımı). Geliştirme aracı: GCC. Yardımcı program: antivirüs. Uygulama: Excel, Chrome. Puanlama: tanım 3, her doğru sınıflandırma 1.
> Geliştirme araçları ve yardımcı programlar bazı kaynaklarda sistem yazılımı altında sınıflandırılır.

? klasik
İşletim sisteminin altı temel görevini birer cümleyle açıklayınız.
= (1) Süreç yönetimi: programların oluşturulması, işlemci zamanının paylaştırılması, sonlandırılması. (2) Bellek yönetimi: süreçlere bellek ayırma, birbirinden koruma, sanal bellek. (3) Dosya yönetimi: dosya ve dizinlerin düzenlenmesi, izinler. (4) G/Ç yönetimi: aygıtlara sürücüler ve kesmelerle erişim. (5) Güvenlik: kullanıcı kimlik doğrulama ve erişim denetimi. (6) Kullanıcı arayüzü: kabuk veya grafik arayüz. Puanlama: her görev yaklaşık 1,7.
> İS, donanımın karmaşıklığını uygulamalardan gizleyen bir soyutlama katmanıdır.

? klasik
Süreç (process) ile iş parçacığı (thread) arasındaki farkları bellek paylaşımı, oluşturma maliyeti ve hata yalıtımı açısından karşılaştırınız. Bir web tarayıcısının her sekmeyi ayrı süreçte çalıştırmasının nedenini açıklayınız.
= Süreçlerin ayrı adres alanları vardır; iş parçacıkları aynı sürecin kod, veri ve öbeğini paylaşır (kendi yığın ve saklayıcıları vardır). İş parçacığı oluşturmak ve aralarında geçiş yapmak daha ucuzdur. Ancak bir iş parçacığının bellek hatası tüm süreci çökertebilir; süreçler birbirinden yalıtılmıştır. Tarayıcılar sekmeleri ayrı süreçte çalıştırarak bir sekmenin çökmesinin diğerlerini etkilememesini ve güvenlik yalıtımını (bir sitenin diğerinin belleğini okuyamaması) sağlar. Puanlama: üç karşılaştırma 2 + 2 + 2, tarayıcı örneği 4.
> Bedeli daha fazla bellek kullanımıdır.

? klasik
Süreç durum diyagramını (Yeni, Hazır, Çalışıyor, Bekliyor, Sonlandı) çiziniz ve her geçişin hangi olayla gerçekleştiğini yazınız.
= Yeni → Hazır: süreç kabul edilir. Hazır → Çalışıyor: zamanlayıcı işlemciyi verir. Çalışıyor → Hazır: zaman dilimi doldu veya daha öncelikli süreç geldi (kesme). Çalışıyor → Bekliyor: G/Ç veya olay beklemesi. Bekliyor → Hazır: G/Ç tamamlandı. Çalışıyor → Sonlandı: süreç bitti (exit). Puanlama: diyagram 4, geçişler 6.
> Bekliyor → Çalışıyor doğrudan geçiş yoktur; süreç önce Hazır kuyruğuna girer.

? klasik
Üç süreç t = 0'da gelmiştir: P1 = 24, P2 = 3, P3 = 3 ms. FCFS (P1, P2, P3 sırasıyla) ve SJF algoritmaları için Gantt şemalarını çiziniz, her algoritmada ortalama bekleme ve ortalama dönüş süresini hesaplayınız.
= FCFS: P1 0–24, P2 24–27, P3 27–30. Bekleme: 0, 24, 27 ⇒ ort. 17 ms. Dönüş: 24, 27, 30 ⇒ ort. 27 ms. SJF: P2 0–3, P3 3–6, P1 6–30. Bekleme: P1 6, P2 0, P3 3 ⇒ ort. 3 ms. Dönüş: 30, 3, 6 ⇒ ort. 13 ms. Puanlama: Gantt 2 + 2, FCFS ortalamaları 3, SJF ortalamaları 3.
> FCFS'deki büyük fark konvoy etkisidir: kısa işler uzun işin arkasında bekler.

? klasik
Çekirdek (kernel), kabuk (shell) ve sistem çağrısı kavramlarını açıklayınız. Kullanıcı kipi ile çekirdek kipi ayrımının neden gerekli olduğunu bir örnekle belirtiniz.
= Çekirdek: İS'nin donanıma doğrudan erişen, bellek, süreç ve aygıt yönetimini yapan çekirdek bölümü. Kabuk: kullanıcının komutlarını yorumlayıp çekirdeğe ileten program (bash, PowerShell). Sistem çağrısı: kullanıcı programının çekirdekten hizmet istediği arayüz (read, write, fork). Kip ayrımı: kullanıcı programları ayrıcalıklı komutları (doğrudan diske yazma, başka sürecin belleğine erişim) çalıştıramaz; örneğin hatalı bir oyun diski doğrudan biçimlendiremez, isteği çekirdek denetler. Bu, kararlılık ve güvenlik sağlar. Puanlama: üç tanım 2 + 2 + 2, kip ayrımı 4.
> Kip değişimi donanım tarafından (bir durum biti ile) desteklenir.

## orta

? coktan
P1 (varış 0, süre 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) için FCFS ortalama bekleme süresi nedir?
* 8,75
- 7,75
- 6,5
- 10
- 9,25
> Beklemeler 0, 7, 10, 18.

? coktan
Zaman dilimi 10 ms, bağlam değiştirme süresi 1 ms olan RR sisteminde ek yük yaklaşık yüzde kaçtır?
- 1
* 9,1
- 10
- 11
- 50
> 1 / (10 + 1).

? coktan
Sayfa boyutu 1 KiB olan bir sistemde mantıksal adres 2500'ün sayfa numarası ve uzaklığı nedir?
- 2 ve 500
- 3 ve 452
* 2 ve 452
- 2 ve 476
- 1 ve 1476
> 2500 = 2 · 1024 + 452. {{neden: Mantıksal adresi sayfa boyutuna bölerek bölüm ve kalanı bul}}

? coktan
Bir C programında art arda üç kez `fork()` çağrılırsa toplam kaç süreç olur?
- 3
- 4
- 6
* 8
- 7
> Her fork süreç sayısını ikiye katlar.

? coktan
Öncelik tabanlı zamanlamada düşük öncelikli süreçlerin hiç çalışamaması sorununa ve çözümüne ne ad verilir?
- Kilitlenme – zaman aşımı
- Thrashing – sayfalama
- Konvoy – FCFS
- Yarış – kilit
* Açlık – yaşlandırma
> Bekleyen süreçlerin önceliği zamanla artırılır.

? dy
Kesintili (preemptive) bir zamanlayıcı, çalışan süreci kendi isteği olmadan işlemciden alabilir.
= doğru
> SRTF ve RR kesintilidir.

? klasik
Dört sürecin varış ve işlem süreleri: P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) ms. FCFS ve kesintisiz SJF için Gantt şemalarını çiziniz; her sürecin bekleme süresini ve ortalama bekleme süresini bulunuz.
= FCFS: P1 0–8, P2 8–12, P3 12–21, P4 21–26. Bekleme = başlangıç − varış: P1 0, P2 7, P3 10, P4 18 ⇒ ort. 35/4 = 8,75 ms. SJF (kesintisiz): t = 0'da yalnızca P1 var ⇒ P1 0–8; t = 8'de kuyruk P2 (4), P3 (9), P4 (5) ⇒ P2 8–12, P4 12–17, P3 17–26. Bekleme: P1 0, P2 7, P3 15, P4 9 ⇒ ort. 31/4 = 7,75 ms. Puanlama: her Gantt 3, her ortalama 2. {{neden: Süreçleri varış sırasıyla çalıştırıp başlangıçtan varışı çıkar ¦  ¦ Dört sürecin bekleme sürelerini toplayıp süreç sayısına böl ¦  ¦ P1 bitince o ana dek gelen süreçleri kuyruğa al ¦ Kuyruktakileri işlem süresine göre çalıştırıp başlangıçtan varış sürelerini çıkar ¦  ¦ Bekleme sürelerini toplayıp süreç sayısına böl}}
> Kesintisiz SJF, P1 uzun olmasına rağmen ilk geldiği ve tek olduğu için onu başlatır.

? klasik
Önceki sorudaki süreçler (P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5)) için SRTF (kalan süresi en kısa olan önce, kesintili) algoritmasının Gantt şemasını çiziniz; ortalama bekleme ve ortalama dönüş süresini hesaplayınız.
= t = 0: P1 başlar. t = 1: P2 (4) < P1 kalan (7) ⇒ P2 keser, 1–5. t = 5: kalanlar P1 7, P3 9, P4 5 ⇒ P4 5–10. t = 10: P1 10–17. P3 17–26. Bitişler: P1 17, P2 5, P3 26, P4 10. Dönüş: 17, 4, 24, 7 ⇒ ort. 52/4 = 13 ms. Bekleme = dönüş − süre: 9, 0, 15, 2 ⇒ ort. 26/4 = 6,5 ms. Puanlama: Gantt 4, dönüş 3, bekleme 3. {{neden:  ¦ Yeni gelen P2'nin süresini P1'in kalan süresiyle karşılaştır ¦ Daha kısa olan P2'yi bitirip kalan süreleri güncelle ¦ Kalan süresi en kısa süreçleri sırayla çalıştır ¦ Son süreci bitirip bitiş zamanından varış zamanını çıkar ¦  ¦ Dönüş sürelerini toplayıp süreç sayısına böl ¦ Her sürecin dönüş süresinden kendi işlem süresini çıkar ¦  ¦ Bekleme sürelerini toplayıp süreç sayısına böl}}
> SRTF ortalama beklemede kesintisiz SJF'den (7,75) daha iyidir.

? klasik
Üç süreç t = 0'da gelmiştir: P1 = 24, P2 = 3, P3 = 3 ms. Round Robin (q = 4 ms) için Gantt şemasını çiziniz; ortalama bekleme süresini bulup FCFS (17 ms) ve SJF (3 ms) ile karşılaştırınız. RR'nin avantajı nedir?
= P1 0–4, P2 4–7, P3 7–10, P1 10–14, 14–18, …, 26–30 (P1 tek kaldığı için kesintisiz devam eder). Bitişler: P1 30, P2 7, P3 10. Bekleme: P1 30 − 24 = 6, P2 7 − 3 = 4, P3 10 − 3 = 7 ⇒ ort. 17/3 ≈ 5,67 ms. FCFS'den çok iyi, SJF'den kötüdür. Avantajı: yanıt süresi kısadır (her süreç en geç 2q içinde çalışmaya başlar) ve süreleri önceden bilmek gerekmez; etkileşimli sistemler için uygundur. Puanlama: Gantt 4, ortalama 3, karşılaştırma ve avantaj 3. {{neden: Varışlar sıfır olduğundan bitiş süresinden işlem süresini çıkar ¦  ¦ Üç sürecin bekleme sürelerini toplayıp üçe böl}}
> q çok küçük seçilirse bağlam değiştirme ek yükü artar.

? klasik
Beş süreç t = 0'da gelmiştir (işlem süresi, öncelik; küçük sayı yüksek öncelik): P1 (10, 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2). Kesintisiz öncelik ve SJF zamanlama için Gantt şemalarını çiziniz ve ortalama bekleme sürelerini bulunuz.
= Öncelik: P2 0–1, P5 1–6, P1 6–16, P3 16–18, P4 18–19. Bekleme: P1 6, P2 0, P3 16, P4 18, P5 1 ⇒ 41/5 = 8,2 ms. SJF: P2 0–1, P4 1–2, P3 2–4, P5 4–9, P1 9–19 (P2 ile P4 eşit sürede; varış/sıra ile P2 önce). Bekleme: P1 9, P2 0, P3 2, P4 1, P5 4 ⇒ 16/5 = 3,2 ms. Puanlama: her Gantt 3, her ortalama 2. {{neden: Süreçleri öncelik sırasıyla dizip başlangıç anlarını bekleme al ¦ Beş sürecin bekleme sürelerini toplayıp beşe böl ¦ SJF şemasındaki başlangıç anlarını bekleme süresi olarak yaz ¦ Bekleme sürelerini toplayıp süreç sayısına böl}}
> Öncelik, sistemin ihtiyacını (ör. gerçek zamanlı işler) yansıtır; ortalama bekleme açısından en iyi olmak zorunda değildir.

? klasik
32 bitlik mantıksal adres ve 4 KiB sayfa boyutu kullanan bir sistemde (a) sayfa sayısını, (b) adresin kaç bitinin sayfa numarası, kaç bitinin uzaklık olduğunu, (c) her girdi 4 bayt ise sayfa tablosunun boyutunu bulunuz. (d) 0x00003A7F adresi 3 numaralı sayfadadır ve bu sayfa 7 numaralı çerçevededir; fiziksel adresi bulunuz.
= (a) 2³² / 2¹² = 2²⁰ = 1.048.576 sayfa. (b) Uzaklık 12 bit (4 KiB = 2¹²), sayfa numarası 20 bit. (c) 2²⁰ · 4 B = 4 MiB. (d) 0x3A7F: sayfa = 0x3 (üst 20 bit), uzaklık = 0xA7F; fiziksel = 7 · 4096 + 0xA7F = 0x7A7F (= 31.359). Puanlama: (a) 2, (b) 2, (c) 3, (d) 3. {{neden: Toplam mantıksal adres alanını sayfa boyutuna böl ¦ Sayfa sayısını girdi boyutuyla çarp ¦ Sayfa numarasını çerçeve numarasıyla değiştirip uzaklığı ekle}}
> Onaltılıda sayfa boyutu 2¹² ise son üç basamak uzaklıktır; çeviri yalnızca sayfa kısmını değiştirir.

? klasik
Bir sistemde her süreç zamanının %80'ini G/Ç bekleyerek geçirmektedir. Bellekte aynı anda 1, 2 ve 4 süreç bulunduğunda yaklaşık işlemci kullanımını hesaplayınız. Çoklu programlamanın faydasını ve sınırını yorumlayınız.
= Kullanım ≈ 1 − pⁿ, p = 0,8. n = 1: 0,2 (%20). n = 2: 1 − 0,64 = 0,36 (%36). n = 4: 1 − 0,4096 = 0,59 (%59). Süreç sayısı arttıkça işlemcinin boş kalma olasılığı azalır; ancak her süreç bellek ister, bellek yetmeyince sayfa hataları artar (thrashing) ve kullanım düşer. Puanlama: üç hesap 2 + 2 + 2, yorum 4. {{neden: Tüm süreçlerin aynı anda G/Ç bekleme olasılığını birden çıkar ¦ Süreç sayısını kullanım formülüne yerleştir ¦ Süreç sayısını kullanım formülüne yerleştir ¦ Süreç sayısını kullanım formülüne yerleştir}}
> Bu basit model süreçlerin bağımsız beklediğini varsayar.

## zor

? coktan
P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) için SRTF ortalama bekleme süresi nedir?
* 6,5
- 7,75
- 8,75
- 5,25
- 4,25
> Beklemeler 9, 0, 15, 2.

? coktan
Hepsi t = 0'da gelen P1 = 24, P2 = 3, P3 = 3 için RR (q = 4) ortalama bekleme süresi nedir?
- 3
* 5,67
- 4,67
- 6,33
- 17
> Beklemeler 6, 4, 7.

? coktan
Aşağıdakilerden hangisi mikroçekirdek mimarisinin bir özelliğidir?
- Tüm sürücüler çekirdek kipinde çalışır
- Sistem çağrısı yoktur
* Dosya sistemi ve sürücüler kullanıcı kipinde ayrı süreçlerdir; mesajlaşma ek yükü vardır
- Yalnızca tek kullanıcılı sistemlerde kullanılır
- Monolitikten her zaman hızlıdır
> Güvenilirlik artar, hız bedeli ödenir.

? coktan
Sayfa hatalarının o kadar sık olması ki sistemin zamanının çoğunu sayfa taşımaya harcamasına ne denir?
- Konvoy etkisi
- Açlık
- Kilitlenme
* Thrashing
- Parçalanma
> Çoklu programlama düzeyi düşürülerek çözülür.

? coktan
Bir C programında `for (i = 0; i < 3; i++) fork();` döngüsü çalışınca toplam kaç süreç olur ve kaç "Merhaba" yazdırılır (döngüden sonra bir printf var)?
- 3 süreç, 3 kez
- 4 süreç, 4 kez
- 6 süreç, 6 kez
- 7 süreç, 8 kez
* 8 süreç, 8 kez
> 2³ süreç; her biri printf'i bir kez çalıştırır.

? dy
SJF algoritmasında bir sürecin işlem süresi genellikle önceki işlem sürelerinin üstel ortalamasıyla tahmin edilir.
= doğru
> τₙ₊₁ = α tₙ + (1 − α) τₙ. {{neden: Son gerçek süre ile önceki tahmini ağırlıklı ortala}}

? klasik
SJF'de bir sürecin bir sonraki işlemci kullanım süresi τₙ₊₁ = α · tₙ + (1 − α) · τₙ formülüyle tahmin edilmektedir (tₙ: son gerçek süre). α = 0,5 ve başlangıç tahmini τ₀ = 10 ms iken gerçek süreler sırasıyla 6, 4, 6, 4 ms gelmiştir. Her adımdaki tahmini hesaplayınız; α = 0 ve α = 1 seçimlerinin anlamını açıklayınız.
= τ₁ = 0,5 · 6 + 0,5 · 10 = 8; τ₂ = 0,5 · 4 + 0,5 · 8 = 6; τ₃ = 0,5 · 6 + 0,5 · 6 = 6; τ₄ = 0,5 · 4 + 0,5 · 6 = 5 ms. α = 0: τ hiç güncellenmez, geçmiş ölçümler yok sayılır (hep 10). α = 1: yalnızca son ölçüm kullanılır (τₙ₊₁ = tₙ), geçmiş unutulur. Puanlama: dört tahmin 6, α yorumları 4. {{neden: İlk gerçek süre ve başlangıç tahminini formüle yerleştir ¦ İkinci gerçek süre ile önceki tahmini formüle yerleştir ¦ Üçüncü gerçek süre ile önceki tahmini formüle yerleştir ¦ Dördüncü gerçek süre ile önceki tahmini formüle yerleştir ¦ }}
> Ara değerler, eski ölçümlerin etkisinin üstel olarak azalmasını sağlar.

? klasik
P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) süreçleri için Round Robin (q = 4) Gantt şemasını çiziniz ve ortalama bekleme süresini bulunuz. (Aynı anda kuyruğa giren yeni süreç, dilimi dolan süreçten önce kuyruğa eklenir.) Sonucu SRTF (6,5 ms) ile karşılaştırınız.
= P1 0–4 (kuyruk: P2, P3, P4, P1), P2 4–8 (bitti), P3 8–12, P4 12–16, P1 16–20 (bitti), P3 20–24, P4 24–25 (bitti), P3 25–26 (bitti). Bitişler: P1 20, P2 8, P3 26, P4 25. Dönüş: 20, 7, 24, 22. Bekleme: 12, 3, 15, 17 ⇒ ort. 47/4 = 11,75 ms. RR ortalama beklemede SRTF'den çok kötüdür ama süreleri bilmeyi gerektirmez ve her süreci kısa aralıklarla çalıştırarak adil davranır. Puanlama: Gantt 5, bekleme 3, karşılaştırma 2. {{neden: Bitişten varışı çıkarıp dönüşü, dönüşten işlem süresini çıkarıp beklemeyi bul ¦  ¦ Dört sürecin bekleme sürelerini toplayıp dörde böl}}
> RR'de bekleme hesabı için bekleme = bitiş − varış − süre formülü en güvenli yoldur.

? klasik
Bir dosya sunucusunda 1 GiB RAM ve 4 KiB sayfa vardır. (a) Fiziksel bellekte kaç çerçeve vardır? (b) Bellek erişimi 100 ns, sayfa hatası servis süresi 8 ms'dir. Sayfa hatası olasılığı p iken etkin erişim süresini veren formülü yazınız ve p = 0,001 için hesaplayınız. (c) Etkin erişim süresinin 110 ns'yi aşmaması için p en fazla ne olmalıdır?
= (a) 2³⁰ / 2¹² = 2¹⁸ = 262.144 çerçeve. (b) EAT = (1 − p) · 100 ns + p · 8.000.000 ns. p = 0,001: 0,999 · 100 + 8000 = 99,9 + 8000 = 8099,9 ns ≈ 8,1 µs (yaklaşık 81 kat yavaş). (c) 100 + p(8.000.000 − 100) ≤ 110 ⇒ p ≤ 10 / 7.999.900 ≈ 1,25 · 10⁻⁶ (yaklaşık 800.000 erişimde 1 hata). Puanlama: (a) 2, (b) 4, (c) 4. {{neden: Fiziksel bellek boyutunu sayfa boyutuna böl ¦ Normal erişim ve sayfa hatası sürelerini olasılıklarıyla ağırlıklandır ¦ Verilen hata olasılığını etkin erişim formülüne yerleştir ¦ Etkin erişim süresini üst sınırla eşitsizliğe koy ¦ Eşitsizlikte p değerini yalnız bırak}}
> Disk ile bellek arasındaki 10⁵ kat hız farkı, sayfa hatalarının ne kadar nadir olması gerektiğini gösterir.

? klasik
Aşağıdaki C kodunun kaç süreç oluşturduğunu ve ekrana kaç satır yazdırıldığını gerekçesiyle bulunuz:
```c
int main(void) {
    fork();
    fork();
    printf("A\n");
    fork();
    printf("B\n");
    return 0;
}
```
= İlk iki fork'tan sonra 2² = 4 süreç ⇒ "A" 4 kez yazılır. Üçüncü fork her birini ikiye katlar ⇒ 8 süreç ⇒ "B" 8 kez yazılır. Toplam 8 süreç (7 yeni), 12 satır. Puanlama: süreç sayısı 4, A sayısı 3, B sayısı 3. {{neden: Her fork çağrısı mevcut süreç sayısını ikiye katlar ¦ Mevcut tüm süreçler aynı yazdırma satırını çalıştırır ¦  ¦ Önceki süreç sayısını ikiyle çarp ¦ Oluşan tüm süreçler ikinci yazdırma satırını çalıştırır}}
> Çıktının sırası zamanlayıcıya bağlıdır ve her çalıştırmada değişebilir.

? klasik
Bir işletim sisteminde Round Robin zaman dilimi seçilecektir. Bağlam değiştirme 0,5 ms sürmektedir. q = 2, 10 ve 100 ms için işlemcinin yararlı iş oranını hesaplayınız (süreçler dilimi tam kullansın). Etkileşimli bir sistemde 10 süreç varken her sürecin en kötü durumda kaç ms içinde yeniden çalışacağını her q için bulunuz ve uygun q'yu öneriniz.
= Yararlı oran = q / (q + 0,5): q = 2 ⇒ %80; q = 10 ⇒ %95,2; q = 100 ⇒ %99,5. En kötü yeniden çalışma süresi ≈ 9 · (q + 0,5) (diğer 9 süreç birer dilim ve geçiş): q = 2 ⇒ 22,5 ms; q = 10 ⇒ 94,5 ms; q = 100 ⇒ 904,5 ms. q = 100 ms'de kullanıcı ~1 s gecikme hisseder; q = 2 ms'de ek yük %20'dir. q = 10 ms iyi bir dengedir (%95 verim, ~0,1 s yanıt). Puanlama: oranlar 4, gecikmeler 4, öneri 2. {{neden: Zaman dilimini dilim ve bağlam değiştirme toplamına böl ¦ İlk zaman dilimi için yararlı iş oranını bul ¦ İkinci zaman dilimi için yararlı iş oranını bul ¦ Diğer süreçlerin toplam dilim ve geçiş süresini bul ¦ İkinci zaman dilimi için en kötü gecikmeyi bul ¦ Üçüncü zaman dilimi için en kötü gecikmeyi bul ¦  ¦  ¦ }}
> Pratikte q genellikle 10–100 ms aralığında seçilir.

? klasik
Bir bilgisayarda FAT32 dosya sistemi kullanılmaktadır ve kullanıcı 6 GB'lık bir video dosyasını USB belleğe kopyalayamamaktadır. Nedenini açıklayınız ve iki çözüm öneriniz. Ayrıca mutlak ve göreli yol kavramlarını /home/ayse/belgeler/odev.txt dosyasına, çalışma dizini /home/ayse/resimler iken erişim örneğiyle açıklayınız.
= FAT32'de dosya boyutu alanı 32 bittir ⇒ en büyük dosya 2³² − 1 B ≈ 4 GiB; 6 GB dosya sığmaz. Çözümler: belleği exFAT veya NTFS ile biçimlendirmek; dosyayı parçalara bölmek (sıkıştırıcıyla). Mutlak yol kökten başlar: /home/ayse/belgeler/odev.txt. Göreli yol çalışma dizinine göredir: ../belgeler/odev.txt (.. üst dizin). Puanlama: neden 4, çözümler 2, yollar 4. {{neden:  ¦ İşaretsiz otuz iki bitlik en büyük bayt sınırını belirle}}
> Dosya sisteminin sınırları, onu tasarlarken seçilen alan bit sayılarından gelir (5. hafta).

## orta

? klasik
Bellekte sırasıyla 100, 500, 200, 300 ve 600 KB'lık boş alanlar (delikler) vardır. Sırayla 212, 417, 112 ve 426 KB'lık süreçler yerleştirilecektir. İlk uyan (first-fit), en iyi uyan (best-fit) ve en kötü uyan (worst-fit) yöntemleriyle her sürecin nereye yerleştiğini bulunuz; hangi yöntemin bu örnekte en iyi sonuç verdiğini belirtiniz.
= İlk uyan: 212 → 500 (288 kalır), 417 → 600 (183 kalır), 112 → 288'lik kalan (176 kalır), 426 → sığacak delik yok, bekler. En iyi uyan: 212 → 300 (88), 417 → 500 (83), 112 → 200 (88), 426 → 600 (174) ⇒ hepsi yerleşir. En kötü uyan: 212 → 600 (388), 417 → 500 (83), 112 → 388 (276), 426 → bekler. Bu örnekte en iyi uyan tüm süreçleri yerleştirdiği için en iyisidir. Puanlama: her yöntem 3, sonuç 1.
> Geriye kalan küçük kullanılamayan boşluklar dış parçalanmadır; sayfalama bu sorunu ortadan kaldırır.

## zor

? klasik
Bir süreç sayfalara şu sırayla başvurmaktadır: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2. Bellekte 3 çerçeve vardır ve başlangıçta boştur. FIFO, LRU (en uzun süredir kullanılmayan) ve OPT (en uzun süre kullanılmayacak olan) sayfa değiştirme algoritmaları için sayfa hatası sayılarını bulunuz.
= FIFO: 7, 0, 1 (3 hata) → 2 gelir 7 çıkar → 0 isabet → 3 gelir 0 çıkar → 0 gelir 1 çıkar → 4 gelir 2 çıkar → 2 gelir 3 çıkar → 3 gelir 0 çıkar → 0 gelir 4 çıkar → 3 isabet → 2 isabet ⇒ 10 hata. LRU: 7, 0, 1 (3) → 2 (7 çıkar) → 0 isabet → 3 (1 çıkar) → 0 isabet → 4 (2 çıkar) → 2 (3 çıkar) → 3 (0 çıkar) → 0 (4 çıkar) → 3 isabet → 2 isabet ⇒ 9 hata. OPT: 7, 0, 1 (3) → 2 (7 çıkar, bir daha kullanılmıyor) → 0 isabet → 3 (1 çıkar) → 0 isabet → 4 (0 çıkar; 2 ve 3 daha yakın) → 2, 3 isabet → 0 (4 çıkar) → 3, 2 isabet ⇒ 7 hata. Puanlama: FIFO 4, LRU 3, OPT 3.
> OPT geleceği bilmeyi gerektirdiği için uygulanamaz; diğer algoritmaları karşılaştırmada alt sınır olarak kullanılır.
