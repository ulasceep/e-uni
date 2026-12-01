# Bilgisayar Mühendisliği ve Çalışma Alanları

Telefonunuzdaki uygulamadan bir uçağın otomatik pilotuna, bir bankanın veritabanından yapay zekâ modellerine kadar her yerde bilgisayar
sistemleri var. **Bilgisayar mühendisliği**, bu sistemlerin donanımını ve yazılımını birlikte tasarlayan, geliştiren ve doğrulayan
mühendislik dalıdır. Bu ilk hafta mesleğin kapsamını, komşu disiplinlerle farkını, sistem katmanlarını, **soyutlama** kavramını ve
mühendislik tasarım sürecini öğreniyoruz. Bu kavramlar dönem boyunca her konuda karşımıza çıkacak.

## 1. Komşu disiplinler

| Disiplin | Odağı | Örnek soru |
|---|---|---|
| **Bilgisayar mühendisliği** | Donanım + yazılım + bunların birlikte çalışması | "Bu gömülü sistemin işlemcisini ve yazılımını nasıl tasarlarım?" |
| **Bilgisayar bilimi** | Hesaplamanın kuramı, algoritmalar, programlama | "Bu problem hangi karmaşıklıkta çözülebilir?" |
| **Yazılım mühendisliği** | Büyük yazılımların sistematik geliştirilmesi | "1 milyon satırlık bir projeyi nasıl yönetir, test ederim?" |
| **Elektrik-elektronik müh.** | Devreler, sinyaller, enerji, haberleşme | "Bu yükseltecin frekans yanıtı nedir?" |
| **Bilişim sistemleri** | Kurumlarda bilgi teknolojisinin kullanımı | "Hastanenin kayıt sistemini nasıl kurarım?" |

Sınırlar keskin değildir; bilgisayar mühendisi hem bir mikroişlemcinin mantık tasarımını hem de üzerinde çalışan işletim sistemini
anlayabilmelidir.

## 2. Başlıca çalışma alanları

- **Bilgisayar mimarisi ve sayısal tasarım**: işlemci, bellek, FPGA tasarımı.
- **Gömülü sistemler**: otomobil, beyaz eşya, tıbbi cihaz içindeki bilgisayarlar.
- **İşletim sistemleri ve sistem yazılımı**: çekirdek, sürücüler, derleyiciler.
- **Bilgisayar ağları**: internet altyapısı, kablosuz ağlar, protokoller.
- **Yazılım geliştirme**: web, mobil, masaüstü, oyun.
- **Veri bilimi ve yapay zekâ**: makine öğrenmesi, görüntü işleme, doğal dil işleme.
- **Bilgi güvenliği**: şifreleme, sızma testi, güvenli yazılım.
- **Veritabanı ve büyük veri**: veri modelleme, dağıtık sistemler.
- **Robotik ve kontrol**: algılayıcılar, eyleyiciler, gerçek zamanlı denetim.

## 3. Sistem katmanları ve soyutlama

**Soyutlama**: bir sistemin karmaşık ayrıntılarını gizleyip yalnızca o düzey için gerekli özellikleri göstermek. Her katman alttakinin
ayrıntılarını bilmeden onun sunduğu **arayüzü** kullanır.

| Katman (yukarıdan aşağı) | Örnek |
|---|---|
| Uygulama | Tarayıcı, oyun |
| Algoritma / programlama dili | Python, C, sıralama algoritması |
| İşletim sistemi | Linux, Windows |
| Komut kümesi mimarisi (ISA) | x86, ARM, RISC-V |
| Mikromimari | Boru hattı, önbellek |
| Mantık devreleri | Toplayıcı, çoklayıcı, flip-flop |
| Elektronik devreler | Transistör (CMOS) |
| Fizik | Elektronlar, yarı iletkenler |

Örnek: bir Python programcısı `print("Merhaba")` yazarken ekrandaki piksellerin nasıl yandığını, karakterin nasıl kodlandığını veya
işlemcinin hangi komutları çalıştırdığını bilmek zorunda değildir — bu, soyutlamanın gücüdür.

> 💡 **Arayüz** (ne yapılır) ile **gerçekleme** (nasıl yapılır) ayrımı: aynı arayüz farklı gerçeklemelerle sağlanabilir (aynı Python
> kodu hem x86 hem ARM işlemcide çalışır).

## 4. Mühendislik tasarım süreci

1. **Problemin tanımı ve gereksinimler**: ne yapılacak? İşlevsel (ör. "kullanıcı giriş yapabilmeli") ve işlevsel olmayan (ör. "yanıt
   süresi < 200 ms", "pil ömrü > 10 saat") gereksinimler.
2. **Araştırma ve kavramsal tasarım**: olası çözümler.
3. **Değerlendirme ve seçim**: maliyet, performans, güvenilirlik, güç tüketimi **ödünleşimleri** (trade-off).
4. **Ayrıntılı tasarım ve gerçekleme**: prototip, kodlama.
5. **Test ve doğrulama**: gereksinimler karşılanıyor mu?
6. **Bakım ve iyileştirme**: geri bildirime göre yeni sürüm (yinelemeli süreç).

**Ödünleşim örnekleri**: hız ↔ güç tüketimi, bellek ↔ hız (önbellek), maliyet ↔ güvenilirlik (yedekli sistem), esneklik ↔ performans
(FPGA ↔ özel tasarım tümleşik devre).

## 5. Mühendislik yaklaşımı

- **Ölçme**: "hızlı" yerine "100 ms"; tahminleri sayıyla yapmak.
- **Modelleme**: gerçek sistemin basitleştirilmiş matematiksel/bilgisayar modeli.
- **Modülerlik**: büyük sistemi bağımsız parçalara bölmek (böl ve yönet).
- **Doğrulama**: test, simülasyon, biçimsel yöntemler.

## Sınavda nasıl çıkar?

- Bilgisayar mühendisliğinin komşu disiplinlerden farkı.
- Sistem katmanlarını sıralama, soyutlama ve arayüz kavramları.
- Tasarım sürecinin adımları; işlevsel ve işlevsel olmayan gereksinimler.
- Ödünleşim (trade-off) örnekleri.
