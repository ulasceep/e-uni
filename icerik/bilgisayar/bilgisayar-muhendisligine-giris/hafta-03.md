# 3. Hafta: Donanımın Temel Bileşenleri

## kolay

? coktan
von Neumann mimarisinin temel özelliği hangisidir?
* Komutların ve verilerin aynı bellekte saklanması (depolanmış program)
- Komut ve veri için ayrı bellekler
- Belleğin olmaması
- Yalnızca analog sinyal kullanılması
- Her komut için ayrı işlemci
> Harvard mimarisinde ayrı bellekler vardır.

? coktan
Bir sonraki çalıştırılacak komutun adresini tutan saklayıcı hangisidir?
- IR (komut saklayıcısı)
* PC (program sayacı)
- MAR
- MDR
- ALU
> Her getirme işleminden sonra artırılır.

? coktan
İşlemcide aritmetik ve mantık işlemlerini yapan birim hangisidir?
- Kontrol birimi
- Önbellek
* ALU
- Veri yolu
- Saat
> Arithmetic Logic Unit.

? coktan
Aşağıdaki bellek türlerinden hangisi en hızlıdır?
- Ana bellek (DRAM)
- SSD
- Sabit disk
* Saklayıcılar
- L3 önbellek
> İşlemcinin içindeki en hızlı bellek.

? coktan
32 bitlik bir adres yolu ile bayt adreslemeli olarak en fazla ne kadar bellek adreslenebilir?
- 32 MiB
- 1 GiB
- 16 GiB
- 64 KiB
* 4 GiB
> 2³² bayt.

? dy
SSD ve sabit disk uçucu olmayan (güç kesilince verisini koruyan) depolama birimleridir.
= doğru
> RAM ve önbellek ise uçucudur.

? klasik
von Neumann mimarisinin beş temel bileşenini yazınız ve her birinin görevini açıklayınız. Depolanmış program kavramını tanımlayınız.
= Giriş birimi (veri/komut alır), çıkış birimi (sonuçları verir), bellek (komut ve verileri saklar), ALU (aritmetik/mantık işlemleri), kontrol birimi (komutları çözüp diğer birimleri yönetir; ALU ile birlikte işlemciyi oluşturur). Depolanmış program: program komutları da veriler gibi ikili sayılar olarak aynı bellekte saklanır ve işlemci tarafından sırayla getirilip yürütülür. Puanlama: bileşenler 6, kavram 4.
> Programı değiştirmek için donanımı değil belleği değiştirmek yeterlidir.

? klasik
Getir-çöz-yürüt döngüsünün adımlarını PC, IR, MAR ve MDR saklayıcılarının rolleriyle açıklayınız.
= Getir: PC'deki adres MAR'a kopyalanır; bellek bu adresteki komutu MDR'ye okur; MDR → IR; PC bir sonraki komutu gösterecek şekilde artırılır. Çöz: kontrol birimi IR'deki komutun işlem kodunu ve işlenenlerini çözer. Yürüt: ALU işlemi yapar veya bellek erişimi (adres MAR'a, veri MDR'ye) yapılır; dallanma komutuysa PC değiştirilir. Döngü tekrarlanır. Puanlama: getir 4, çöz 2, yürüt 4.
> Her komut için bu döngü (ve gerekirse sonucun yazılması) tekrarlanır.

? klasik
Bellek hiyerarşisini en hızlıdan en yavaşa doğru sıralayınız; düzeyler arasında hız, kapasite ve bit başı maliyetin nasıl değiştiğini açıklayınız.
= Saklayıcılar → önbellek (L1, L2, L3; SRAM) → ana bellek (DRAM) → SSD → sabit disk (HDD) (→ bant/bulut arşiv). Aşağı inildikçe erişim süresi artar (ns → ms), kapasite artar (KB → TB) ve bit başı maliyet azalır. Hiyerarşi, sık kullanılan verilerin hızlı-küçük düzeylerde tutulmasıyla sistemin hem hızlı hem büyük kapasiteli görünmesini sağlar. Puanlama: sıralama 4, karşılaştırma 4, amaç 2.
> Bu, yerellik ilkesi sayesinde mümkündür.

? klasik
Bir program 2 · 10⁹ komut içermekte, ortalama CPI 1,5 ve işlemci frekansı 3 GHz'dir. CPU zamanını ve MIPS değerini hesaplayınız.
= CPU zamanı = I × CPI / f = 2·10⁹ × 1,5 / 3·10⁹ = 1 s. MIPS = f/(CPI · 10⁶) = 3·10⁹/(1,5 · 10⁶) = 2000 MIPS (veya I/(t · 10⁶) = 2·10⁹/10⁶ = 2000). Puanlama: CPU zamanı 5, MIPS 5. {{neden: Verilen değerleri CPU zamanı ve MIPS tanımlarında yerine koy}}
> CPI, komut türlerinin karışımına göre değişir.

? klasik
16, 20, 24 ve 32 bitlik adres yollarıyla bayt adreslemeli olarak adreslenebilecek bellek boyutlarını hesaplayınız (KiB, MiB, GiB cinsinden).
= 16 bit: 2¹⁶ = 65.536 B = 64 KiB. 20 bit: 2²⁰ B = 1 MiB. 24 bit: 2²⁴ B = 16 MiB. 32 bit: 2³² B = 4 GiB. Puanlama: her biri 2,5. {{neden: Adres biti sayısını ikinin üssü yapıp bayt cinsinden birime çevir ¦ Adres sayısını MiB tanımıyla eşleştir ¦ İkinin kuvvetini MiB katı olarak yaz ¦ İkinin kuvvetini GiB katı olarak yaz}}
> 1 KiB = 2¹⁰, 1 MiB = 2²⁰, 1 GiB = 2³⁰ bayt.

? klasik
von Neumann darboğazını açıklayınız. Harvard mimarisinin bu soruna nasıl bir çözüm getirdiğini ve modern işlemcilerde nasıl kullanıldığını belirtiniz.
= Darboğaz: komutlar ve veriler aynı bellekten aynı yol üzerinden taşındığı için işlemci, bellek erişim hızıyla sınırlanır; işlemci çoğu zaman veri beklemektedir. Harvard: komut ve veri için ayrı bellek ve yollar ⇒ aynı anda komut getirip veri okunabilir. Modern işlemciler çekirdek içinde ayrı L1 komut ve L1 veri önbellekleri kullanır (değiştirilmiş Harvard), ana bellek ise ortaktır. Puanlama: darboğaz 4, Harvard 3, modern kullanım 3.
> Önbellekler darboğazın etkisini azaltır.

## orta

? coktan
Önbellekte isabet süresi 1 ns, ıska oranı %5 ve ıska cezası 100 ns ise ortalama bellek erişim süresi nedir?
* 6 ns
- 5 ns
- 100 ns
- 1,05 ns
- 105 ns
> AMAT = 1 + 0,05 × 100. {{neden: İsabet süresine ıska oranı ile ıska cezasının çarpımını ekle}}

? coktan
64 bit genişliğinde ve 100 MHz'de çalışan bir veri yolunun bant genişliği nedir?
- 64 MB/s
* 800 MB/s
- 100 MB/s
- 6400 MB/s
- 6,4 GB/s
> 8 B × 10⁸ /s.

? coktan
7200 devir/dakika dönen bir sabit diskin ortalama dönme gecikmesi yaklaşık kaç ms'dir?
- 8,33
- 7,2
* 4,17
- 1,2
- 0,5
> Yarım tur: 0,5 × 60/7200 s.

? coktan
Programın %40'lık bir kısmı 4 kat hızlandırılırsa Amdahl yasasına göre toplam hızlanma yaklaşık kaçtır?
- 4
- 1,6
- 2,5
* 1,43
- 1,1
> 1/(0,6 + 0,1).

? coktan
İşlemciyi meşgul etmeden G/Ç birimi ile bellek arasında doğrudan veri aktarımı sağlayan yöntem hangisidir?
- Yoklama (polling)
- Kesme
- Önbellek
- Boru hattı
* DMA (doğrudan bellek erişimi)
> İşlemci yalnızca aktarımın başında ve sonunda devreye girer.

? dy
Önbelleklerin işe yaramasının temel nedeni programların yerellik (locality) özelliğidir.
= doğru
> Zamansal ve uzamsal yerellik.

? klasik
Bir önbellekte isabet süresi 1 ns ve ıska cezası 100 ns'dir. Iska oranı %5 ve %2 için ortalama bellek erişim süresini hesaplayınız; ıska oranındaki azalmanın etkisini yorumlayınız.
= AMAT = isabet + ıska oranı × ceza. %5: 1 + 0,05 × 100 = 6 ns. %2: 1 + 0,02 × 100 = 3 ns. Iska oranı %5'ten %2'ye inince ortalama erişim süresi yarıya iner; ıska cezası çok büyük olduğundan küçük oran değişiklikleri büyük etki yapar. Puanlama: iki hesap 6, yorum 4.
> Önbellek boyutu ve tasarımı ıska oranını belirler.

? klasik
Zamansal ve uzamsal yerellik kavramlarını açıklayınız; aşağıdaki döngüde her birinin nerede görüldüğünü belirtiniz: for (i = 0; i < n; i++) toplam += a[i];
= Zamansal yerellik: yakın zamanda erişilen veriye kısa süre içinde yeniden erişilmesi — "toplam" ve "i" değişkenleri her yinelemede tekrar kullanılır; döngü komutları da tekrar tekrar getirilir. Uzamsal yerellik: erişilen adrese yakın adreslere de erişilmesi — a[0], a[1], a[2] … bellekte ardışıktır; önbelleğe bir blok getirildiğinde sonraki elemanlar da gelir. Puanlama: tanımlar 4, örnekler 3 + 3.
> Dizi elemanlarını sırayla gezmek önbellek dostu bir erişim desenidir.

? klasik
Bir program A işlemcisinde (2 GHz, CPI 2) ve B işlemcisinde (1,5 GHz, CPI 1,2) çalıştırılıyor; program 10⁹ komut içeriyor. Hangi işlemci daha hızlıdır ve kaç kat?
= A: 10⁹ × 2 / 2·10⁹ = 1 s. B: 10⁹ × 1,2 / 1,5·10⁹ = 0,8 s. B daha hızlıdır: 1/0,8 = 1,25 kat. Yalnızca frekansa bakmak yanıltıcıdır; CPI da belirleyicidir. Puanlama: A 3, B 3, karşılaştırma 2, yorum 2.
> "Megahertz efsanesi": yüksek frekans her zaman daha hızlı demek değildir.

? klasik
Bir sabit diskte ortalama arama süresi 9 ms, dönme hızı 7200 dev/dk ve aktarım hızı 100 MB/s'dir. 4 KB'lık bir bloğun ortalama okuma süresini hesaplayınız. Aynı blok bir SSD'den (0,1 ms gecikme, 500 MB/s) okunursa süre ne olur?
= HDD: dönme gecikmesi = 0,5 × 60/7200 s ≈ 4,17 ms; aktarım = 4 KB / 100 MB/s = 0,04 ms. Toplam ≈ 9 + 4,17 + 0,04 = 13,21 ms. SSD: 0,1 ms + 4 KB / 500 MB/s = 0,1 + 0,008 = 0,108 ms. SSD bu işlem için yaklaşık 120 kat hızlıdır. Puanlama: dönme gecikmesi 3, HDD toplam 3, SSD 3, karşılaştırma 1. {{neden: Ortalama dönme gecikmesini yarım tur süresi olarak bul ¦ Blok boyutunu aktarım hızına böl ¦ Arama, dönme ve aktarım sürelerini topla ¦ Erişim gecikmesine blok aktarım süresini ekle}}
> Küçük blok okumalarında HDD süresi mekanik gecikmeler tarafından belirlenir.

? klasik
G/Ç birimleriyle iletişimde yoklama (polling), kesme (interrupt) ve DMA yöntemlerini karşılaştırınız; her biri için uygun bir kullanım örneği veriniz.
= Yoklama: işlemci aygıtın durumunu sürekli sorgular; basit ama işlemci zamanını boşa harcar (ör. çok basit mikrodenetleyicide düğme okuma). Kesme: aygıt hazır olduğunda işlemciye sinyal gönderir, işlemci o ana kadar başka iş yapar (ör. klavye tuşuna basılması). DMA: büyük veri blokları işlemci kullanılmadan doğrudan bellek-aygıt arasında aktarılır, sonunda kesme üretilir (ör. diskten dosya okuma, ağ kartı). Puanlama: her yöntem 3, genel karşılaştırma 1.
> Modern sistemler kesme ve DMA'yı birlikte kullanır.

## zor

? coktan
Bir programın %80'i paralelleştirilebiliyor ve 8 çekirdek kullanılıyor. Amdahl yasasına göre en fazla hızlanma nedir?
* 3,33
- 8
- 6,4
- 5
- 2
> 1/(0,2 + 0,8/8) = 1/0,3. {{neden: Seri ve paralel payları Amdahl yasasında yerine koy}}

? coktan
İki düzeyli önbellekte L1 isabet süresi 2 ns ve ıska oranı %10, L2 isabet süresi 10 ns ve ıska oranı %5, ana bellek cezası 100 ns ise AMAT nedir?
- 2,5 ns
* 3,5 ns
- 12 ns
- 7 ns
- 4,5 ns
> 2 + 0,1 × (10 + 0,05 × 100) = 2 + 1,5. {{neden: İki düzeyli AMAT formülünde verilen süre ve oranları yerine koy}}

? coktan
Programın paralelleştirilebilen kısmı p = 0,9 ise çekirdek sayısı sonsuza gittiğinde hızlanma en fazla kaç olur?
- Sonsuz
- 90
* 10
- 9
- 1,9
> 1/(1 − p).

? coktan
32 bitlik veri yolu 66 MHz'de çalışıyor ve her aktarım 2 saat çevrimi sürüyorsa bant genişliği nedir?
- 264 MB/s
- 66 MB/s
- 528 MB/s
* 132 MB/s
- 33 MB/s
> 4 B × 33·10⁶ aktarım/s.

? coktan
CPI'si 1,5 olan bir işlemcide bir derleyici optimizasyonu komut sayısını %20 azaltıyor ama CPI'yi 1,8'e çıkarıyor. Yeni çalışma süresi eskisinin yüzde kaçıdır (frekans aynı)?
- %80
- %120
- %100
- %72
* %96
> 0,8 × 1,8 / 1,5 = 0,96. {{neden: Komut sayısı oranıyla CPI oranını çarp}}

? dy
Amdahl yasasına göre çekirdek sayısı artırıldıkça hızlanma sınırsız olarak artar.
= yanlış
> Seri kısım (1 − p) hızlanmayı 1/(1 − p) ile sınırlar.

? klasik
Amdahl yasasını ifade ediniz. Bir programın %80'i paralelleştirilebiliyorsa 2, 8 ve sonsuz çekirdek için hızlanmaları hesaplayınız; sonucu yorumlayınız.
= S = 1/((1 − p) + p/n). p = 0,8: n = 2 ⇒ 1/(0,2 + 0,4) ≈ 1,67; n = 8 ⇒ 1/(0,2 + 0,1) ≈ 3,33; n → ∞ ⇒ 1/0,2 = 5. Yorum: seri kısım (%20) hızlanmayı 5 katla sınırlar; çekirdek sayısını artırmanın getirisi giderek azalır. Puanlama: ifade 2, üç hesap 6, yorum 2. {{neden: Amdahl yasasının hızlanma formülünü yaz ¦  ¦ Verilen p ve n değerlerini formülde yerine koy ¦  ¦ Yeni n değerini formülde yerine koy; sonsuz çekirdek sınırına geç ¦ n sonsuza giderken paralel terimi sıfırla}}
> Paralel programlamada seri kısmı küçültmek kritik önemdedir.

? klasik
İki düzeyli bir önbellek sisteminde L1: isabet 2 ns, ıska oranı %10; L2: isabet 10 ns, ıska oranı %5 (L1'de ıskalayan erişimler içinde); ana bellek erişimi 100 ns'dir. Ortalama bellek erişim süresini hesaplayınız. L2 olmasaydı (L1 ıskası doğrudan 100 ns) AMAT ne olurdu?
= L1 ıska cezası = L2 isabet + L2 ıska oranı × bellek = 10 + 0,05 × 100 = 15 ns. AMAT = 2 + 0,1 × 15 = 3,5 ns. L2 olmadan: 2 + 0,1 × 100 = 12 ns. L2 ortalama erişim süresini yaklaşık 3,4 kat iyileştirir. Puanlama: L1 ceza 4, AMAT 3, L2'siz durum 2, yorum 1. {{neden:  ¦ L1 isabet süresine ıska oranı ile cezanın çarpımını ekle ¦ Iska cezası yerine doğrudan ana bellek süresini koy}}
> Çok düzeyli önbellekler her düzeyde ıska cezasını azaltır.

? klasik
Bir derleyici optimizasyonu komut sayısını %20 azaltırken ortalama CPI'yi 1,5'ten 1,8'e çıkarmaktadır. Saat frekansı aynı kaldığına göre optimizasyon programı hızlandırır mı? Yeni sürenin eski süreye oranını hesaplayınız.
= Oran = (I_yeni × CPI_yeni)/(I_eski × CPI_eski) = (0,8 × 1,8)/(1 × 1,5) = 1,44/1,5 = 0,96. Program %4 hızlanır (az da olsa). Yorum: komut sayısındaki azalma, CPI artışının etkisinden biraz fazladır; tek bir ölçüte bakarak karar verilmemelidir. Puanlama: formül 3, hesap 4, yorum 3. {{neden: Frekans sabit olduğundan yeni ve eski çevrim sayılarını oranla}}
> CPU zamanı denkleminin üç çarpanı birlikte değerlendirilmelidir.

? klasik
Bir işlemci 3 GHz'de çalışıyor ve bir komutun bellekten getirilmesi 60 ns sürüyor. Önbellek olmasaydı her komut getirmede işlemcinin kaç saat çevrimi beklemek zorunda kalacağını hesaplayınız; bu sonucu von Neumann darboğazıyla ilişkilendiriniz.
= Saat periyodu: 1/3 GHz ≈ 0,333 ns. 60 ns / 0,333 ns = 180 çevrim. İşlemci her bellek erişiminde 180 çevrim boşta kalırdı; bu, işlemci ile bellek hızı arasındaki farkın (bellek duvarı) ve tek yol üzerinden komut/veri aktarımının (von Neumann darboğazı) etkisini gösterir. Önbellekler, sık kullanılan komut ve verileri 1–4 çevrimde sunarak bu bekleme süresini büyük ölçüde azaltır. Puanlama: periyot 2, çevrim sayısı 4, yorum 4. {{neden: Saat frekansının çarpmaya göre tersini al ¦ Bellek erişim süresini saat periyoduna böl}}
> İşlemci hızları bellek hızlarından çok daha hızlı arttığı için bu fark yıllar içinde büyümüştür.

? klasik
Basit bir makinede 100 adresinde 7, 101 adresinde 5 bulunmaktadır. LOAD R1, 100; LOAD R2, 101; ADD R1, R2 (R1 ← R1 + R2); STORE R1, 102 komutları sırayla yürütülmektedir. Her komuttan sonra R1, R2 ve 102 adresindeki değeri yazınız; kaç bellek erişimi (komut getirme dahil) yapıldığını hesaplayınız.
= LOAD R1, 100: R1 = 7. LOAD R2, 101: R2 = 5. ADD: R1 = 12. STORE R1, 102: bellek[102] = 12. Bellek erişimleri: 4 komut getirme + 2 veri okuma (LOAD) + 1 veri yazma (STORE) = 7. Puanlama: değerler 6, erişim sayısı 4.
> ADD komutu yalnızca saklayıcılar üzerinde çalıştığı için veri erişimi gerektirmez.

## kolay

? klasik
Saat frekansı ile saat periyodu arasındaki ilişkiyi yazınız. 2,5 GHz ve 500 MHz işlemcilerin saat periyotlarını ns cinsinden hesaplayınız.
= T = 1/f. 2,5 GHz: 1/(2,5·10⁹) = 0,4 ns. 500 MHz: 1/(5·10⁸) = 2 ns. Frekans arttıkça periyot kısalır; her saat çevriminde işlemci bir adım (veya boru hattının bir aşamasını) ilerletir. Puanlama: ilişki 2, iki hesap 3 + 3, yorum 2. {{neden:  ¦ Frekansı Hz cinsine çevirip tersini al ¦ Frekansı Hz cinsine çevirip tersini al}}
> 1 GHz = 10⁹ Hz; 1 ns = 10⁻⁹ s. {{neden: -}}

? klasik
RAM ve ROM'u kullanım amacı, uçuculuk ve yazılabilirlik açısından karşılaştırınız; bilgisayar açılırken ROM'un (veya flash belleğin) rolünü açıklayınız.
= RAM: çalışan programlar ve veriler için okuma-yazma belleği; uçucudur (güç kesilince silinir). ROM: kalıcı (uçucu olmayan), normalde yalnızca okunan bellek; günümüzde çoğunlukla yeniden yazılabilir flash kullanılır. Açılışta işlemci, BIOS/UEFI gibi ilk yükleme (firmware) yazılımını ROM/flash'tan çalıştırır; bu yazılım donanımı sınar ve işletim sistemini diskten RAM'e yükler. Puanlama: karşılaştırma 6, açılış rolü 4.
> RAM boşken çalıştırılacak ilk kodun kalıcı bir bellekte olması gerekir.

## orta

? klasik
5 aşamalı bir boru hattına (pipeline) sahip işlemcide her aşama 1 saat çevrimi sürmektedir. 100 komutun boru hattısız ve boru hatlı çalıştırılması kaç çevrim sürer? Hızlanmayı hesaplayınız (bağımlılık ve bekleme olmadığı varsayılsın).
= Boru hattısız: her komut 5 çevrim ⇒ 100 × 5 = 500 çevrim. Boru hatlı: ilk komut 5 çevrimde tamamlanır, sonraki her komut 1 çevrimde biter ⇒ 5 + 99 = 104 çevrim. Hızlanma: 500/104 ≈ 4,81 (komut sayısı arttıkça 5'e yaklaşır). Puanlama: boru hattısız 3, boru hatlı 4, hızlanma 3. {{neden:  ¦ Komut sayısını bir komutun çevrim süresiyle çarp ¦ İlk komutun süresine kalan komutların birer çevrimini ekle ¦ Boru hattısız süreyi boru hatlı süreye böl}}
> Boru hattı, çamaşırhane benzetmesiyle anlatılır: yıkama, kurutma, ütüleme aynı anda farklı yüklerde yapılır.

## zor

? klasik
Bir bilgisayarın ana belleği 8 adet bellek yongasından oluşmaktadır; her yonga 1 Gibit (2³⁰ bit) kapasitelidir ve 8 bit genişliğinde veri sağlar. Toplam bellek kapasitesini GiB cinsinden bulunuz. Bu bellek modülünün veri yolu genişliği kaç bittir ve bayt adreslemeli olarak kaç adres biti gerekir?
= Toplam: 8 × 2³⁰ bit = 2³³ bit = 2³⁰ bayt = 1 GiB. Veri yolu genişliği: 8 yonga × 8 bit = 64 bit (yongalar paralel çalışır). Adres: 1 GiB = 2³⁰ bayt ⇒ 30 adres biti. Puanlama: kapasite 4, veri yolu 3, adres biti 3. {{neden: Yonga sayısını kapasiteyle çarpıp sekize bölerek bayta çevir ¦ Toplam bayt sayısını ikinin kuvveti olarak yaz ¦ İkinin üssünü gereken adres biti sayısı olarak al}}
> Bellek modülleri (DIMM) genellikle 64 bit veri yolu sağlayacak şekilde tasarlanır.
