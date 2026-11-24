# 13. Hafta: Dosya Sistemleri

## kolay

? coktan
Dosya sistemi ne işe yarar?
- CPU zamanlaması yapar
* Verilerin kalıcı depolamada adlandırılmış dosyalar ve dizinler hâlinde düzenlenmesini, saklanmasını ve erişimini sağlar
- Bellek tahsis eder
- Ağ trafiğini yönetir
- Kesmeleri işler
> Dosya, mantıksal bir depolama birimidir.

? coktan
Dosya üst verileri (metadata) arasında hangisi genellikle BULUNMAZ?
- Dosya boyutu
- Erişim izinleri
- Oluşturma/değiştirme zamanı
- Sahibi
* Dosyayı en son okuyan kişinin şifresi
> Üst veriler UNIX te inode da tutulur.

? coktan
Sıralı erişim (sequential access) ne demektir?
* Dosya baştan sona sırayla okunur/yazılır; okuma konumu otomatik ilerler
- Herhangi bir bloğa doğrudan atlanabilir
- Yalnızca son blok okunur
- Dosya indeks ile okunur
- Dosya rastgele karıştırılır
> Doğrudan (rastgele) erişimde herhangi bir blok numarasıyla okunabilir.

? coktan
Bitişik (contiguous) tahsis yönteminin avantajı nedir?
- Dış parçalanma olmaz
* Sıralı ve doğrudan erişim çok hızlıdır; yalnızca başlangıç bloğu ve uzunluk saklanır
- Dosya kolayca büyür
- Bellek gerektirmez
- Hiç disk hareketi gerekmez
> Dezavantajı dış parçalanma ve dosya büyütme zorluğudur.

? coktan
UNIX te inode ne içerir?
- Dosya adını ve içeriğini
* Dosyanın üst verilerini ve veri bloklarının işaretçilerini (dosya adı hariç)
- Yalnızca dosya adını
- Dizin listesini
- Kullanıcı şifrelerini
> Dosya adı dizin girdisinde tutulur ve inode numarasını gösterir.

? dy
Bağlı (linked) tahsis yönteminde dış parçalanma oluşmaz.
= doğru
> Her blok herhangi bir boş bloğa yerleştirilebilir.

? dy
Bağlı tahsiste bir dosyanın i. bloğuna doğrudan erişim O(1) sürede yapılır.
= yanlış
> Baştan itibaren i blok işaretçiyle izlenmelidir: O(i). FAT tablosu bellekteyse bu hızlanır.

? klasik
Bitişik, bağlı ve indeksli dosya tahsis yöntemlerini; dış parçalanma, doğrudan erişim hızı, dosya büyütme ve ek alan (overhead) açısından karşılaştırınız.
= Bitişik: dış parçalanma var; doğrudan erişim çok hızlı (başlangıç + i); büyütme zor (yer yoksa taşıma); ek alan çok az (başlangıç ve uzunluk). Bağlı: dış parçalanma yok; doğrudan erişim yavaş (O(i) işaretçi izleme); büyütme kolay; her blokta işaretçi alanı, bir blok bozulursa zincirin kalanı kaybolur. İndeksli: dış parçalanma yok; doğrudan erişim hızlı (indeks bloğundan); büyütme kolay (indeks dolana kadar, sonra çok seviyeli indeks); ek alan: her dosya için indeks bloğu (küçük dosyalarda israf). Puanlama: her yöntem dört ölçüt (3 × 3), özet (1).
> UNIX inode yapısı, küçük dosyalar için doğrudan işaretçilerle indeksli tahsisi birleştirir.

## orta

? coktan
FAT (File Allocation Table) hangi tahsis yönteminin bir türüdür?
- Bitişik
* Bağlı (sonraki blok işaretçileri ayrı bir tabloda tutulur)
- İndeksli (inode)
- Çok seviyeli indeks
- Hash
> Tablo bellekte önbelleklenirse doğrudan erişim hızlanır.

? coktan
1 TB lık bir diskte 4 KB bloklar için boş alan bit haritası (bitmap) ne kadar yer kaplar?
- 1 MB
- 8 MB
* 32 MB
- 256 MB
- 4 GB
> 2⁴⁰ / 2¹² = 2²⁸ blok → 2²⁸ bit = 2²⁵ bayt = 32 MB.

? coktan
Sabit bağlantı (hard link) ile sembolik bağlantı (symbolic link) arasındaki fark nedir?
* Sabit bağlantı aynı inode u gösteren ek bir dizin girdisidir; sembolik bağlantı hedefin yol adını içeren ayrı bir dosyadır
- Sabit bağlantı farklı dosya sistemleri arasında kullanılabilir, sembolik kullanılamaz
- Sembolik bağlantı silinince hedef dosya da silinir
- İkisi aynıdır
- Sabit bağlantı dizinler için her zaman serbestçe oluşturulabilir
> Hedef silinirse sembolik bağlantı "sarkan" (dangling) hâle gelir; sabit bağlantıda bağlantı sayısı 0 olana kadar veri silinmez.

? coktan
Blok 1 KB ve blok işaretçisi 4 bayt; inode da 12 doğrudan, 1 tekli dolaylı ve 1 çiftli dolaylı işaretçi varsa en büyük dosya boyutu nedir?
- 12 KB
- 268 KB
* 65.804 KB (≈ 64,3 MB)
- 16 GB
- 1 MB
> Blok başına 256 işaretçi: (12 + 256 + 256²) × 1 KB = 65.804 KB.

? coktan
Günlüklemeli (journaling) dosya sistemi neyi sağlar?
- Dosyaları sıkıştırır
* Üst veri değişikliklerini önce günlüğe (log) yazarak çökme sonrası tutarlılığın hızlı geri kazanılmasını
- Dosyaları şifreler
- Disk hızını iki katına çıkarır
- Silinen dosyaları geri getirir
> Çökmeden sonra tüm diski taramak (fsck) yerine günlük yeniden oynatılır.

? dy
Ağaç yapılı dizinlerde aynı ad farklı dizinlerde farklı dosyalar için kullanılabilir.
= doğru
> Dosyalar tam yol adıyla benzersiz olarak tanımlanır.

? dy
Bir dosya silindiğinde veri blokları her zaman hemen sıfırlarla üzerine yazılır.
= yanlış
> Genellikle yalnızca bloklar boş olarak işaretlenir; veriler üzerine yazılana kadar diskte kalır.

? klasik
Blok boyutu 4 KB, blok işaretçisi 4 bayt olan bir UNIX dosya sisteminde inode 12 doğrudan, 1 tekli dolaylı, 1 çiftli dolaylı ve 1 üçlü dolaylı işaretçi içerir. (a) En büyük dosya boyutunu hesaplayınız. (b) 50 KB lık ve 10 MB lık dosyalar için hangi işaretçi seviyelerinin kullanıldığını belirtiniz.
= Blok başına işaretçi: 4096 / 4 = 1024. (a) Bloklar: 12 + 1024 + 1024² + 1024³ = 12 + 1024 + 1.048.576 + 1.073.741.824. Boyut ≈ (2³⁰ + 2²⁰ + 2¹⁰ + 12) × 4 KB ≈ 4 TB (yaklaşık 4,004 TB). (b) Doğrudan bloklar 12 × 4 KB = 48 KB kapsar. 50 KB: 13 blok → 12 doğrudan + tekli dolaylıdan 1 blok. 10 MB = 2560 blok: 12 doğrudan + 1024 tekli dolaylı (toplam 1036, 4144 KB) yetmez; kalan 1524 blok çiftli dolaylıdan gelir. Puanlama: işaretçi sayısı (2), (a) 4, (b) 4.
> Küçük dosyalara hızlı erişim için doğrudan işaretçiler; büyük dosyalar için dolaylı seviyeler kullanılır.

## zor

? coktan
/home/ali/notlar.txt dosyasını (önbellek boş, kök inode bellekte değil) açıp ilk bloğunu okumak için en az kaç disk bloğu okunur? (her dizin tek blok, inode başına bir blok okuma)
- 3
- 5
* 8
- 4
- 10
> Kök inode + kök dizin bloğu, home inode + blok, ali inode + blok, notlar.txt inode + ilk veri bloğu: 8.

? coktan
Sanal dosya sistemi (VFS) katmanının amacı nedir?
- Dosyaları sıkıştırmak
* Farklı dosya sistemi türlerine (ext4, NFS, FAT) ortak bir arayüzle erişim sağlamak
- Belleği sanallaştırmak
- Diski bölümlemek
- Yedekleme yapmak
> open, read, write çağrıları VFS nesneleri üzerinden ilgili dosya sistemine yönlendirilir.

? coktan
Bir dosya silme işlemi (dizin girdisini kaldır, inode u boşalt, blokları boş listeye ekle) ortasında sistem çökerse günlükleme olmadan ne olabilir?
- Hiçbir şey olmaz
* Tutarsızlık: inode veya bloklar ne kullanımda ne boş listede kalır (sızıntı) ya da tersine kullanımda olan bloklar boş görünür
- Disk fiziksel olarak bozulur
- Tüm dosyalar silinir
- İşletim sistemi açılmaz hâle gelir
> fsck bu tutarsızlıkları tarayarak düzeltmeye çalışır.

? coktan
Log-yapılı (log-structured) dosya sistemlerinin temel fikri nedir?
- Verileri rastgele yerlere yazmak
* Tüm değişiklikleri diskin sonuna sıralı olarak eklemek; böylece yazmaları hızlandırmak ve eski segmentleri temizleyici ile geri kazanmak
- Yalnızca okuma yapmak
- Üst verileri hiç yazmamak
- Dosyaları bitişik saklamak
> SSD ler için de uygun bir tasarımdır.

? coktan
Açık dosya tablosunda proses başına ve sistem genelinde ayrı tablolar tutulmasının nedeni nedir?
- Güvenlik gerektirmez
* Prosese özel bilgiler (dosya konumu, erişim modu) proses tablosunda; dosyaya özgü ortak bilgiler (inode kopyası, açık sayısı) sistem tablosunda tutulur
- Tek tablo yeterlidir, iki tablo performansı düşürür
- Yalnızca ağ dosyaları için gerekir
- Dosya adlarını saklamak için
> Açık sayısı 0 olunca sistem tablosundaki girdi kaldırılır.

? dy
Sabit bağlantı sayısı (link count) 0 olan ama hâlâ bir proses tarafından açık tutulan dosyanın blokları, dosya kapatılana kadar serbest bırakılmaz.
= doğru
> UNIX te geçici dosyalar bu yöntemle oluşturulabilir.

? dy
Kopyala-yaz (copy-on-write) dosya sistemleri (ör. ZFS, Btrfs) güncellemeleri yerinde (in-place) yapar.
= yanlış
> Değişen bloklar yeni konumlara yazılır, işaretçiler atomik olarak güncellenir; bu da anlık görüntüleri (snapshot) kolaylaştırır.

? klasik
Bir dosya sisteminde 100 blokluk bir dosya vardır; dosya kontrol bloğu (ve indeks bloğu) bellekte, veri blokları ise disktedir. Bitişik, bağlı (yalnız ileri işaretçili, son blok işaretçisi bellekte) ve indeksli tahsis için aşağıdaki işlemler kaç disk G/Ç gerektirir? (a) Başa bir blok ekleme, (b) ortaya (51. konuma) bir blok ekleme, (c) sona bir blok ekleme. Bitişik tahsiste yalnızca sonda boş yer olduğunu varsayınız.
= Bitişik: (a) tüm 100 blok bir kaydırılır (100 okuma + 100 yazma) + yeni blok yazımı = 201. (b) son 50 blok kaydırılır (50 + 50) + 1 = 101. (c) 1 yazma. Bağlı: (a) yeni blok yazılır (işaretçisi eski ilk bloğu gösterir) = 1. (b) 50. bloğa kadar okunur (50 okuma), yeni blok yazılır, 50. bloğun işaretçisi güncellenir: 50 + 1 + 1 = 52. (c) son blok okunur, yeni blok yazılır, son bloğun işaretçisi güncellenip geri yazılır: 1 + 1 + 1 = 3. İndeksli: her durumda yalnızca yeni veri bloğu yazılır, indeks bellekte güncellenir: 1. Puanlama: bitişik (4), bağlı (4), indeksli (2).
> Bu tür sorular tahsis yöntemlerinin farklı iş yüklerindeki maliyetini gösterir.
