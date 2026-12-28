# Yazılım Türleri ve İşletim Sistemleri

Bilgisayarı açtığınızda donanımla sizin aranızda duran, aynı anda onlarca programı çalıştırırken her birine işlemci zamanı ve bellek
dağıtan yazılım **işletim sistemidir** (İS). Bu hafta yazılım türlerini, İS'nin görevlerini, süreç ve iş parçacığı kavramlarını,
**süreç zamanlama algoritmalarını** (sayısal hesaplarıyla), bellek ve dosya yönetiminin temellerini öğreniyoruz.

## 1. Yazılım türleri

| Tür | Örnekler |
|---|---|
| **Sistem yazılımı** | İşletim sistemi, aygıt sürücüleri, BIOS/UEFI (ürün yazılımı) |
| **Yardımcı programlar** | Dosya sıkıştırıcı, antivirüs, disk birleştirici |
| **Geliştirme araçları** | Derleyici, yorumlayıcı, hata ayıklayıcı, IDE |
| **Uygulama yazılımı** | Kelime işlemci, tarayıcı, oyun, muhasebe programı |

Lisans açısından: tescilli (ticari), ücretsiz (freeware), deneme (shareware), **açık kaynak** (kaynak kodu erişilebilir).

## 2. İşletim sisteminin görevleri

1. **Süreç yönetimi**: oluşturma, zamanlama, sonlandırma, eşzamanlama.
2. **Bellek yönetimi**: bellek tahsisi, koruma, sanal bellek.
3. **Dosya sistemi yönetimi**: dizinler, izinler, disk alanı.
4. **G/Ç ve aygıt yönetimi**: sürücüler, kesmeler, tamponlama.
5. **Güvenlik ve koruma**: kullanıcı hesapları, erişim denetimi.
6. **Kullanıcı arayüzü**: komut satırı (kabuk) veya grafik arayüz.

**Çekirdek (kernel)**: İS'nin donanıma doğrudan erişen, ayrıcalıklı **çekirdek kipinde** çalışan bölümü. Uygulamalar **kullanıcı
kipinde** çalışır ve çekirdekten hizmeti **sistem çağrısı** (ör. `open`, `read`, `write`, `fork`) ile ister.
**Kabuk (shell)**: kullanıcı komutlarını yorumlayan program (bash, PowerShell).

Çekirdek yapıları: **tek parça (monolitik)** (Linux; hızlı, büyük), **mikroçekirdek** (yalnızca temel hizmetler çekirdekte; güvenilir,
mesajlaşma maliyeti), **karma** (Windows, macOS).

## 3. Süreç ve iş parçacığı

**Süreç (process)**: çalışmakta olan program; kendi adres alanı (kod, veri, yığın, öbek), açık dosyaları ve **süreç denetim bloğu
(PCB)** vardır. **İş parçacığı (thread)**: süreç içindeki yürütme birimi; aynı sürecin iş parçacıkları belleği **paylaşır**, kendi
yığın ve saklayıcıları vardır ⇒ oluşturma ve geçiş daha ucuzdur.

**Süreç durumları**: Yeni → **Hazır** ⇄ **Çalışıyor** → Sonlandı; Çalışıyor → **Bekliyor** (G/Ç) → Hazır.

**Bağlam değiştirme (context switch)**: işlemci bir süreçten diğerine geçerken PCB kaydedilir/yüklenir; bu süre boşa harcanır.
Zaman dilimi q = 10 ms, geçiş 1 ms ise ek yük = 1/11 ≈ **%9,1**.

`fork()` çağrısı sürecin kopyasını oluşturur: art arda 3 `fork()` ⇒ 2³ = **8 süreç** (7 yeni). {{neden:  ¦ Her çağrı mevcut süreç sayısını ikiye katlar}}

## 4. Süreç zamanlama (CPU scheduling)

Ölçütler: **bekleme süresi** (hazır kuyrukta geçen), **dönüş süresi** (bitiş − varış), **yanıt süresi** (ilk çalışma − varış),
**verim** (birim zamanda biten iş), **işlemci kullanımı**.

Dönüş süresi = bitiş − varış; **bekleme = dönüş − işlem süresi**.

| Algoritma | Kural | Not |
|---|---|---|
| **FCFS** (ilk gelen) | Varış sırası | Basit; uzun iş kısa işleri bekletir (konvoy etkisi) |
| **SJF** (en kısa iş) | En kısa işlem süresi | Ortalama beklemeyi en aza indirir; süreyi bilmek gerekir |
| **SRTF** | SJF'nin kesintili hâli: kalan süresi en kısa | Yeni kısa iş gelince keser |
| **Öncelik** | Öncelik değeri | Açlık (starvation) riski ⇒ yaşlandırma (aging) |
| **Round Robin (RR)** | Her sürece q kadar sırayla | Etkileşimli sistemler; q büyükse FCFS'ye yaklaşır |

**Örnek 1** (hepsi t = 0'da): P1 = 24, P2 = 3, P3 = 3.
- FCFS (P1, P2, P3): beklemeler 0, 24, 27 ⇒ ortalama **17**.
- SJF (P2, P3, P1): 0, 3, 6 ⇒ ortalama **3**.
- RR (q = 4): P1 0–4, P2 4–7, P3 7–10, P1 10–30 ⇒ beklemeler P1 6, P2 4, P3 7 ⇒ ortalama **5,67**. {{neden: Her sürece zaman dilimi kadar sırayla işlemci ver ¦ Her sürecin toplam bekleme süresini zaman çizelgesinden topla ¦ Üç sürecin bekleme sürelerinin aritmetik ortalamasını al}}

**Örnek 2** (varış, süre): P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5).
- FCFS: 0–8 P1, 8–12 P2, 12–21 P3, 21–26 P4 ⇒ beklemeler 0, 7, 10, 18 ⇒ **8,75**.
- SJF (kesintisiz): P1 0–8, P2 8–12, P4 12–17, P3 17–26 ⇒ 0, 7, 15, 9 ⇒ **7,75**.
- SRTF: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26 ⇒ P1 9, P2 0, P3 15, P4 2 ⇒ **6,5**.

## 5. Bellek yönetimi

- **Sanal bellek**: her süreç kendi büyük adres uzayını görür; kullanılmayan kısımlar diskte tutulur.
- **Sayfalama (paging)**: mantıksal bellek eşit boyutlu **sayfalara**, fiziksel bellek **çerçevelere** bölünür; **sayfa tablosu** eşleme yapar.
  Mantıksal adres = (sayfa no, uzaklık). Sayfa 1 KiB, adres 2500 ⇒ sayfa 2, uzaklık 452; sayfa 2 → çerçeve 5 ⇒ fiziksel 5 · 1024 + 452 = **5572**. {{neden:  ¦ Adresi sayfa boyutuna bölerek bölümle sayfayı, kalanla uzaklığı belirle ¦ Çerçeve numarasını sayfa boyutuyla çarpıp uzaklığı ekle}}
- 32 bit adres, 4 KiB sayfa ⇒ 2²⁰ sayfa; girdi 4 B ⇒ sayfa tablosu **4 MiB**.
- **Sayfa hatası**: istenen sayfa bellekte değilse diskten getirilir (yavaş). Çok sık olursa **thrashing**.
- **Sayfa değiştirme**: çerçeveler doluysa **FIFO** en eski geleni, **LRU** en uzun süredir kullanılmayanı, **OPT** en uzun süre kullanılmayacak olanı çıkarır (OPT uygulanamaz, alt sınırdır).
- **Boş alana yerleştirme**: **ilk uyan** sığan ilk boşluğu, **en iyi uyan** sığan en küçüğünü, **en kötü uyan** en büyüğünü seçer. Arada kalan küçük boşluklar **dış parçalanmadır**.
- **Çoklu programlama** ile işlemci kullanımı: her süreç zamanın p kesrinde G/Ç bekliyorsa n süreçle kullanım ≈ **1 − pⁿ**
  (p = 0,8, n = 4 ⇒ %59).

## 6. Dosya yönetimi

- Dosya = adlandırılmış veri; öznitelikler: ad, boyut, sahip, izinler, zaman damgaları.
- Hiyerarşik dizin yapısı; mutlak (/home/ali/odev.txt) ve göreli yol.
- Dosya sistemleri: FAT32 (tek dosya ≤ 4 GiB), NTFS, ext4, APFS.
- Disk alanı tahsisi: bitişik, bağlı liste, indeksli.

## Sınavda nasıl çıkar?

- Sistem/uygulama yazılımı ayrımı, İS'nin görevleri, çekirdek/kabuk/sistem çağrısı.
- Süreç–iş parçacığı farkı, süreç durum diyagramı.
- FCFS, SJF, SRTF, öncelik, RR için Gantt şeması ve ortalama bekleme/dönüş süresi.
- Sayfalamada adres çevirme, sayfa tablosu boyutu.
