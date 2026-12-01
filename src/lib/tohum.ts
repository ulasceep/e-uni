import type { Bolum, Ders, Fakulte } from "./tipler";
import { alanlar, katalogBolumleri } from "./katalog";
import kataloglar from "./bolumKataloglari.json";

// Fakülte yerine puan türüne göre alanlar; bölümler YÖK Atlas kataloğundan gelir (bkz. scripts/katalog/olustur.py)
export const fakulteler: Fakulte[] = alanlar;
export const bolumler: Bolum[] = katalogBolumleri;

const d = (
  bolumId: string, id: string, kod: string, ad: string, sinif: number, donem: "Güz" | "Bahar", konuBasliklari: string[],
): Ders => ({ id, bolumId, kod, ad, sinif, donem, konuBasliklari });

// Ortak 1. sınıf dersleri her mühendislik bölümüne eklenir (14 haftalık dönemin konu başlıkları)
const ortak = (b: string, k: string): Ders[] => [
  d(b, `${b}-matematik-1`, `${k}101`, "Matematik I (Calculus I)", 1, "Güz",
    ["Sayılar, eşitsizlikler ve fonksiyonlar", "Temel fonksiyonlar", "Limit", "Tek taraflı limitler ve süreklilik", "Türev tanımı ve türev kuralları", "Zincir kuralı ve kapalı türev", "Ters fonksiyonların türevi", "Türev uygulamaları: ekstremum ve grafik çizimi", "Türev uygulamaları: optimizasyon ve L'Hôpital kuralı", "Belirsiz integral", "Belirli integral ve analizin temel teoremi", "İntegral teknikleri I (değişken değiştirme, kısmi integrasyon)", "İntegral teknikleri II (kısmi kesirler, trigonometrik integraller)", "İntegral uygulamaları (alan, hacim, yay uzunluğu)"]),
  d(b, `${b}-fizik-1`, "FIZ101", "Fizik I (Mekanik)", 1, "Güz",
    ["Ölçme, birimler ve vektörler", "Tek boyutta hareket", "İki ve üç boyutta hareket", "Newton'un hareket yasaları", "Newton yasalarının uygulamaları: sürtünme ve dairesel hareket", "İş ve kinetik enerji", "Potansiyel enerji ve enerjinin korunumu", "Doğrusal momentum ve çarpışmalar", "Dönme kinematiği", "Dönme dinamiği ve tork", "Açısal momentum", "Statik denge ve esneklik", "Kütle çekimi", "Basit harmonik hareket"]),
  d(b, `${b}-matematik-2`, `${k}102`, "Matematik II (Calculus II)", 1, "Bahar",
    ["Diziler", "Sonsuz seriler ve yakınsaklık testleri", "Alterne seriler ve mutlak yakınsaklık", "Kuvvet serileri", "Taylor ve Maclaurin serileri", "Parametrik denklemler ve kutupsal koordinatlar", "Uzayda vektörler, doğru ve düzlem", "Çok değişkenli fonksiyonlar, limit ve süreklilik", "Kısmi türevler ve zincir kuralı", "Yönlü türev, gradyan ve teğet düzlem", "Ekstremum problemleri ve Lagrange çarpanları", "İki katlı integraller", "Kutupsal koordinatlarda iki katlı integral", "Üç katlı integraller"]),
  d(b, `${b}-lineer-cebir`, `${k}104`, "Lineer Cebir", 1, "Bahar",
    ["Lineer denklem sistemleri ve Gauss eliminasyonu", "Matrisler ve matris işlemleri", "Ters matris ve elementer matrisler", "Determinant ve özellikleri", "Cramer kuralı", "Vektör uzayları ve alt uzaylar", "Lineer bağımsızlık", "Taban ve boyut", "Satır, sütun ve sıfır uzayı; rank", "Lineer dönüşümler", "Lineer dönüşümün matrisi ve taban değişimi", "Özdeğer ve özvektörler", "Köşegenleştirme", "İç çarpım uzayları ve Gram-Schmidt yöntemi"]),
];

// Üniversitelerin ortak zorunlu dersleri (YÖK): Türk Dili ve Atatürk İlkeleri ve İnkılap Tarihi
const universiteOrtak = (b: string): Ders[] => [
  d(b, `${b}-turk-dili-1`, "TDL101", "Türk Dili I", 1, "Güz",
    ["Dilin tanımı ve özellikleri", "Dil ve kültür ilişkisi", "Dünya dilleri ve Türkçenin yeri", "Türk dilinin tarihî gelişimi", "Türkçenin bugünkü durumu ve yayılma alanları", "Ses bilgisi: ünlüler ve ünsüzler", "Ses olayları", "Hece yapısı ve vurgu", "Yazım kuralları", "Noktalama işaretleri", "Şekil bilgisi: kök ve ekler", "Yapım ekleri", "Çekim ekleri", "Kelime türleri"]),
  d(b, `${b}-ataturk-ilkeleri-1`, "AIT101", "Atatürk İlkeleri ve İnkılap Tarihi I", 1, "Güz",
    ["Temel kavramlar: inkılap, ihtilal, ıslahat", "Osmanlı Devleti'nin çöküş nedenleri", "Islahat hareketleri: Tanzimat ve Islahat Fermanı", "I. ve II. Meşrutiyet dönemleri", "Trablusgarp ve Balkan Savaşları", "Birinci Dünya Savaşı", "Mondros Ateşkesi ve işgaller", "Millî Mücadele'de cemiyetler", "Mustafa Kemal'in Samsun'a çıkışı ve genelgeler", "Erzurum ve Sivas kongreleri", "Son Osmanlı Mebusan Meclisi ve Misak-ı Millî", "TBMM'nin açılışı", "Sevr Antlaşması", "Doğu ve Güney cepheleri"]),
  d(b, `${b}-turk-dili-2`, "TDL102", "Türk Dili II", 1, "Bahar",
    ["Cümle bilgisi: cümlenin öğeleri", "Cümle türleri", "Anlatım bozuklukları", "Kompozisyon ve plan", "Paragraf yapısı", "Anlatım biçimleri", "Düşünceyi geliştirme yolları", "Yazılı anlatım türleri: makale, deneme, fıkra", "Eleştiri, inceleme ve özet", "Resmî yazışmalar: dilekçe ve özgeçmiş", "Rapor yazımı", "Bilimsel yazım ve kaynak gösterme", "Sözlü anlatım: konuşma ve sunum", "Tartışma, panel ve münazara"]),
  d(b, `${b}-ataturk-ilkeleri-2`, "AIT102", "Atatürk İlkeleri ve İnkılap Tarihi II", 1, "Bahar",
    ["Batı Cephesi: İnönü muharebeleri", "Sakarya Meydan Muharebesi", "Büyük Taarruz ve Mudanya Ateşkesi", "Lozan Barış Antlaşması", "Saltanatın kaldırılması ve Cumhuriyet'in ilanı", "Halifeliğin kaldırılması", "Hukuk alanındaki inkılaplar", "Eğitim ve kültür alanındaki inkılaplar", "Toplumsal hayattaki inkılaplar", "Ekonomi alanındaki gelişmeler", "Çok partili hayata geçiş denemeleri", "Atatürk dönemi Türk dış politikası", "Atatürk ilkeleri", "Atatürk'ün ölümü ve sonrası Türkiye"]),
];

const elleGirilen: Ders[] = [
  // ================= Bilgisayar Mühendisliği =================
  // Türkiye'deki bilgisayar mühendisliği programlarının ortak çekirdeği (8 yarıyıl). Üniversiteye göre dersin
  // yarıyılı ve kodu değişebilir; konu başlıkları 14 haftalık bir dönemi kapsar (vize/final haftaları hariç).
  // Not: mevcut ders kimlikleri (ör. "veri-yapilari") değiştirilmez; sınavlar, istekler ve Kampüs bunlara bağlıdır.
  ...ortak("bilgisayar", "MAT"),
  ...universiteOrtak("bilgisayar"),
  // ---- 1. sınıf ----
  d("bilgisayar", "programlamaya-giris", "BIL101", "Programlamaya Giriş (C)", 1, "Güz",
    ["Algoritma kavramı ve akış diyagramları", "Programlama ortamı ve ilk program", "Değişkenler, veri tipleri ve operatörler", "Girdi-çıktı işlemleri", "Koşul yapıları (if, switch)", "Döngüler (for, while, do-while)", "Fonksiyonlar", "Özyinelemeli fonksiyonlar", "Diziler", "Çok boyutlu diziler", "Karakter dizileri (string)", "İşaretçiler (pointer)", "Yapılar (struct)", "Dosya işlemleri"]),
  // Aynı dersin Python ile okutulduğu okullar için ayrı seçenek; öğrenci okulunun diline göre seçer
  d("bilgisayar", "programlamaya-giris-python", "BIL101", "Programlamaya Giriş (Python)", 1, "Güz",
    ["Algoritma kavramı ve akış diyagramları", "Python ortamı ve ilk program", "Değişkenler, veri tipleri ve operatörler", "Girdi-çıktı ve string biçimlendirme", "Koşul yapıları (if, elif, else)", "Döngüler (while, for, range)", "Fonksiyonlar", "Özyinelemeli fonksiyonlar", "Listeler", "Demetler, kümeler ve sözlükler", "String işlemleri", "Liste üreteçleri ve iç içe listeler", "Modüller ve hata yönetimi", "Dosya işlemleri"]),
  d("bilgisayar", "bilgisayar-muhendisligine-giris", "BIL103", "Bilgisayar Mühendisliğine Giriş", 1, "Güz",
    ["Bilgisayar mühendisliği nedir, çalışma alanları", "Bilgisayarın tarihçesi", "Bilgisayar donanımının temel bileşenleri", "Sayı sistemleri ve dönüşümler", "Verinin temsili: tam sayılar, kayan nokta, karakterler", "Mantık kapıları ve Boole cebrine giriş", "Yazılım türleri ve işletim sistemlerine giriş", "Algoritma ve problem çözme", "Programlama dillerine genel bakış", "Bilgisayar ağları ve internete giriş", "Veritabanlarına giriş", "Bilgi güvenliğine giriş", "Yapay zekâ ve güncel teknolojiler", "Mühendislik etiği ve meslek hayatı"]),
  d("bilgisayar", "ileri-programlama", "BIL102", "İleri Programlama", 1, "Bahar",
    ["İşaretçiler ve bellek adresleme", "Dinamik bellek yönetimi (malloc, free)", "İşaretçi aritmetiği ve diziler", "Fonksiyon işaretçileri", "Yapılar ve birlikler", "Bağlı listelere giriş", "Özyineleme ve geri izleme", "Arama algoritmaları", "Temel sıralama algoritmaları", "Metin ve ikili dosya işlemleri", "Komut satırı argümanları", "Önişlemci ve çok dosyalı programlar", "Hata ayıklama ve test", "Modüler programlama ve kodlama standartları"]),
  d("bilgisayar", "bilgisayar-fizik-2", "FIZ102", "Fizik II (Elektrik ve Manyetizma)", 1, "Bahar",
    ["Elektrik yükü ve Coulomb yasası", "Elektrik alanı", "Gauss yasası", "Elektrik potansiyeli", "Sığa ve dielektrikler", "Akım ve direnç", "Doğru akım devreleri ve Kirchhoff kuralları", "RC devreleri", "Manyetik alan ve manyetik kuvvet", "Akımın oluşturduğu manyetik alan: Biot-Savart ve Ampère yasaları", "Faraday indüksiyon yasası", "İndüktans ve RL devreleri", "Alternatif akım devreleri", "Maxwell denklemleri ve elektromanyetik dalgalar"]),
  // ---- 2. sınıf ----
  d("bilgisayar", "veri-yapilari", "BIL203", "Veri Yapıları", 2, "Güz",
    ["Algoritma analizi ve Big-O gösterimi", "Diziler ve soyut veri tipleri", "Tek yönlü bağlı listeler", "Çift yönlü ve dairesel bağlı listeler", "Yığın (stack) ve uygulamaları", "Kuyruk (queue) ve uygulamaları", "Özyineleme", "Ağaçlar ve ikili ağaçlar", "İkili arama ağaçları", "Dengeli ağaçlar: AVL ağaçları", "Öncelik kuyrukları ve yığın (heap)", "Hash tabloları ve çakışma çözümü", "Graflar ve gösterimleri; BFS ve DFS", "Sıralama algoritmaları"]),
  d("bilgisayar", "ayrik-matematik", "BIL201", "Ayrık Matematik", 2, "Güz",
    ["Önermeler mantığı", "Yüklem mantığı ve niceleyiciler", "İspat yöntemleri", "Kümeler ve küme işlemleri", "Fonksiyonlar", "Diziler ve toplamlar", "Matematiksel tümevarım", "Sayma prensipleri ve güvercin yuvası ilkesi", "Permütasyon ve kombinasyon", "Yineleme bağıntıları", "Bağıntılar ve özellikleri", "Denklik ve sıralama bağıntıları", "Graf teorisine giriş", "Ağaçlar"]),
  d("bilgisayar", "sayisal-tasarim", "BIL205", "Sayısal Tasarım (Lojik Devreler)", 2, "Güz",
    ["Sayı sistemleri ve kodlar", "Boole cebri", "Mantık kapıları", "Boole fonksiyonlarının kanonik biçimleri", "Karnaugh haritaları ile sadeleştirme", "NAND ve NOR ile gerçekleme", "Kombinasyonel devre tasarımı", "Toplayıcılar, çıkarıcılar ve karşılaştırıcılar", "Kod çözücüler, kodlayıcılar ve çoklayıcılar", "Tutucular (latch) ve flip-floplar", "Senkron ardışıl devre analizi", "Durum diyagramları ve ardışıl devre tasarımı", "Saklayıcılar (register) ve sayıcılar", "Bellek birimleri ve programlanabilir mantık"]),
  d("bilgisayar", "bilgisayar-diferansiyel-denklemler", "MAT201", "Diferansiyel Denklemler", 2, "Güz",
    ["Temel kavramlar ve sınıflandırma", "Değişkenlerine ayrılabilir denklemler", "Homojen denklemler", "Tam diferansiyel denklemler ve integrasyon çarpanı", "Birinci mertebeden lineer denklemler", "Bernoulli ve Riccati denklemleri", "Birinci mertebe denklemlerin uygulamaları", "Yüksek mertebeden lineer denklemler: temel teori", "Sabit katsayılı homojen denklemler", "Belirsiz katsayılar yöntemi", "Parametrelerin değişimi yöntemi", "Laplace dönüşümü", "Laplace dönüşümü ile başlangıç değer problemleri", "Lineer diferansiyel denklem sistemleri"]),
  d("bilgisayar", "elektrik-elektronik-devreleri", "BIL207", "Elektrik ve Elektronik Devreleri", 2, "Güz",
    ["Temel devre kavramları ve birimler", "Ohm ve Kirchhoff yasaları", "Seri ve paralel devreler", "Düğüm gerilimleri yöntemi", "Çevre akımları yöntemi", "Thevenin ve Norton eşdeğerleri", "Süperpozisyon ve maksimum güç aktarımı", "Kondansatör ve bobin", "Birinci dereceden RC ve RL devreleri", "Alternatif akım ve fazörler", "Yarı iletkenler ve diyotlar", "Transistörler (BJT, MOSFET)", "İşlemsel yükselteçler", "Sayısal devrelere geçiş: anahtar olarak transistör"]),
  d("bilgisayar", "nesneye-yonelik", "BIL204", "Nesneye Yönelik Programlama", 2, "Bahar",
    ["Nesneye yönelik programlamaya giriş", "Sınıf ve nesne", "Yapıcı ve yıkıcı metotlar", "Kapsülleme ve erişim belirleyiciler", "Statik üyeler", "Kalıtım", "Çok biçimlilik ve metot geçersiz kılma", "Soyut sınıflar", "Arayüzler", "İstisna yönetimi", "Generic yapılar", "Koleksiyonlar", "Dosya ve akış işlemleri", "Tasarım desenlerine giriş"]),
  d("bilgisayar", "bilgisayar-organizasyonu", "BIL202", "Bilgisayar Organizasyonu", 2, "Bahar",
    ["Bilgisayar sistemlerinin genel yapısı", "Performans ölçütleri", "Verinin temsili ve bilgisayar aritmetiği", "Komut kümesi mimarisi", "Adresleme kipleri", "Assembly diline giriş", "Prosedür çağrıları ve yığın", "Aritmetik mantık birimi (ALU) tasarımı", "Tek çevrimli veri yolu ve denetim birimi", "Çok çevrimli veri yolu", "Boru hattı (pipelining)", "Bellek hiyerarşisi", "Önbellek (cache)", "Giriş-çıkış sistemleri ve kesmeler"]),
  d("bilgisayar", "bilgisayar-olasilik-istatistik", "MAT202", "Olasılık ve İstatistik", 2, "Bahar",
    ["Tanımlayıcı istatistik", "Olasılığa giriş ve aksiyomlar", "Koşullu olasılık ve bağımsızlık", "Bayes teoremi", "Kesikli rastgele değişkenler", "Binom, Poisson ve geometrik dağılımlar", "Sürekli rastgele değişkenler", "Normal, üstel ve düzgün dağılım", "Beklenen değer ve varyans", "Ortak dağılımlar ve kovaryans", "Örnekleme dağılımları ve merkezî limit teoremi", "Nokta ve aralık tahmini", "Hipotez testleri", "Basit doğrusal regresyon ve korelasyon"]),
  d("bilgisayar", "bilgisayar-sayisal-analiz", "MAT204", "Sayısal Analiz", 2, "Bahar",
    ["Hata analizi ve kayan nokta aritmetiği", "Denklem köklerini bulma: ikiye bölme yöntemi", "Newton-Raphson ve kiriş yöntemleri", "Sabit nokta iterasyonu", "Lineer sistemler: Gauss eliminasyonu ve LU ayrışımı", "İteratif yöntemler: Jacobi ve Gauss-Seidel", "İnterpolasyon: Lagrange", "Newton bölünmüş farklar interpolasyonu", "Eğri uydurma ve en küçük kareler", "Sayısal türev", "Sayısal integral: yamuk ve Simpson kuralları", "Adi diferansiyel denklemler: Euler yöntemi", "Runge-Kutta yöntemleri", "Özdeğer hesabı: kuvvet yöntemi"]),
  // ---- 3. sınıf ----
  d("bilgisayar", "algoritmalar", "BIL301", "Algoritma Analizi", 3, "Güz",
    ["Algoritma tasarımına giriş", "Asimptotik notasyon", "Yineleme bağıntılarının çözümü", "Master teoremi", "Böl ve fethet: birleştirme ve hızlı sıralama", "Doğrusal zamanlı sıralama ve sıra istatistikleri", "Dinamik programlama", "Açgözlü algoritmalar", "Amortize analiz", "Graf algoritmaları: BFS, DFS ve topolojik sıralama", "Minimum yayılan ağaç: Kruskal ve Prim", "En kısa yol: Dijkstra ve Bellman-Ford", "Maksimum akış", "NP-tamlık"]),
  d("bilgisayar", "isletim-sistemleri", "BIL303", "İşletim Sistemleri", 3, "Güz",
    ["İşletim sistemlerine giriş ve yapısı", "Sistem çağrıları", "Prosesler", "Thread'ler ve çok iş parçacıklı programlama", "CPU zamanlama", "Proses senkronizasyonu", "Senkronizasyon araçları: semafor ve monitör", "Klasik senkronizasyon problemleri", "Kilitlenme (deadlock)", "Ana bellek yönetimi", "Sayfalama ve segmentasyon", "Sanal bellek", "Dosya sistemleri", "Disk zamanlama ve giriş-çıkış yönetimi"]),
  d("bilgisayar", "bicimsel-diller", "BIL305", "Biçimsel Diller ve Otomata Teorisi", 3, "Güz",
    ["Temel kavramlar: alfabe, dizgi ve dil", "Deterministik sonlu otomatlar (DFA)", "Deterministik olmayan sonlu otomatlar (NFA)", "NFA'dan DFA'ya dönüşüm", "Düzenli ifadeler", "Düzenli diller ve kapanış özellikleri", "Düzenli diller için pompalama önsavı", "DFA küçültme", "Bağlamdan bağımsız gramerler", "Türetme ağaçları ve belirsizlik", "Chomsky normal formu", "Yığıtlı otomatlar (PDA)", "Turing makineleri", "Karar verilebilirlik"]),
  d("bilgisayar", "mikroislemciler", "BIL307", "Mikroişlemciler", 3, "Güz",
    ["Mikroişlemci ve mikrodenetleyici kavramları", "Mikroişlemci mimarisi", "Saklayıcılar ve bellek organizasyonu", "Adresleme kipleri", "Komut kümesi", "Assembly programlama", "Program akış denetimi ve alt programlar", "Yığın kullanımı", "Kesmeler (interrupt)", "Giriş-çıkış arabirimleri", "Zamanlayıcılar ve sayıcılar", "Seri haberleşme (UART, SPI, I2C)", "Analog-sayısal dönüştürücüler", "Mikrodenetleyici ile uygulama geliştirme"]),
  d("bilgisayar", "veritabani", "BIL304", "Veritabanı Yönetim Sistemleri", 3, "Bahar",
    ["Veritabanı sistemlerine giriş", "Varlık-ilişki (ER) modeli", "İlişkisel model", "ER modelinden ilişkisel şemaya dönüşüm", "İlişkisel cebir", "SQL: veri tanımlama", "SQL: sorgular, birleştirme ve alt sorgular", "SQL: gruplama ve kümeleme fonksiyonları", "Görünümler, tetikleyiciler ve saklı yordamlar", "Fonksiyonel bağımlılıklar", "Normalizasyon (1NF, 2NF, 3NF, BCNF)", "İndeksleme ve dosya yapıları", "İşlemler (transaction) ve ACID", "Eşzamanlılık denetimi ve kurtarma"]),
  d("bilgisayar", "bilgisayar-aglari", "BIL302", "Bilgisayar Ağları", 3, "Bahar",
    ["Bilgisayar ağlarına giriş ve internet", "Katmanlı mimari: OSI ve TCP/IP", "Uygulama katmanı: HTTP, DNS, e-posta", "Soket programlama", "Taşıma katmanı: UDP", "TCP ve güvenilir veri aktarımı", "Tıkanıklık denetimi", "Ağ katmanı: IP adresleme ve alt ağlar", "Yönlendirme algoritmaları", "Yönlendirme protokolleri", "Bağlantı katmanı ve hata denetimi", "Ethernet, anahtarlar ve VLAN", "Kablosuz ve mobil ağlar", "Ağ güvenliğine giriş"]),
  d("bilgisayar", "yazilim-muhendisligi", "BIL306", "Yazılım Mühendisliği", 3, "Bahar",
    ["Yazılım mühendisliğine giriş", "Yazılım süreç modelleri", "Çevik yöntemler: Scrum", "Gereksinim mühendisliği", "Sistem modelleme ve UML", "Kullanım senaryosu diyagramları", "Sınıf ve sıralama diyagramları", "Mimari tasarım", "Tasarım desenleri", "Gerçekleştirim ve sürüm kontrolü", "Yazılım testi", "Yazılım kalitesi ve ölçütleri", "Yazılım bakımı ve evrimi", "Proje yönetimi ve maliyet tahmini"]),
  d("bilgisayar", "bilgisayar-mimarisi", "BIL308", "Bilgisayar Mimarisi", 3, "Bahar",
    ["Bilgisayar mimarisinin temelleri ve performans", "Komut kümesi tasarımı: RISC ve CISC", "Boru hattı ve boru hattı tehlikeleri", "Veri ve denetim tehlikelerinin çözümü", "Dallanma öngörüsü", "Komut düzeyinde paralellik", "Sırasız yürütme ve yeniden adlandırma", "Süperskalar ve VLIW işlemciler", "Önbellek tasarımı ve performansı", "Sanal bellek ve TLB", "Çok çekirdekli işlemciler", "Önbellek tutarlılığı", "Veri düzeyinde paralellik: vektör ve GPU", "Depolama ve giriş-çıkış sistemleri"]),
  // ---- 4. sınıf (zorunlu ve yaygın seçmeli dersler) ----
  d("bilgisayar", "yapay-zeka", "BIL401", "Yapay Zekâ", 4, "Güz",
    ["Yapay zekâya giriş ve akıllı etmenler", "Problem çözme ve durum uzayı", "Bilgisiz arama yöntemleri", "Sezgisel arama: A* algoritması", "Yerel arama ve genetik algoritmalar", "Oyun ağaçları: minimax ve alfa-beta budama", "Kısıt sağlama problemleri", "Önermeler mantığı ile çıkarım", "Birinci dereceden mantık", "Belirsizlik altında akıl yürütme", "Bayes ağları", "Makine öğrenmesine giriş", "Yapay sinir ağları", "Pekiştirmeli öğrenme"]),
  d("bilgisayar", "derleyici-tasarimi", "BIL403", "Derleyici Tasarımı", 4, "Güz",
    ["Derleyicilere giriş ve derleme aşamaları", "Sözcüksel analiz", "Düzenli ifadeler ve sonlu otomatlarla tarayıcı", "Sözdizimsel analize giriş", "Yukarıdan aşağıya ayrıştırma: LL(1)", "Aşağıdan yukarıya ayrıştırma: LR", "SLR ve LALR ayrıştırıcıları", "Anlamsal analiz", "Sembol tabloları", "Tip denetimi", "Ara kod üretimi", "Çalışma zamanı ortamı", "Kod üretimi", "Kod iyileştirme (optimizasyon)"]),
  d("bilgisayar", "bilgi-guvenligi", "BIL405", "Bilgi Güvenliği ve Kriptografi", 4, "Güz",
    ["Bilgi güvenliğinin temel kavramları", "Klasik şifreleme yöntemleri", "Simetrik şifreleme: blok ve akış şifreleri", "AES ve şifreleme kipleri", "Sayılar teorisine giriş", "Açık anahtarlı kriptografi: RSA", "Diffie-Hellman anahtar değişimi", "Özet (hash) fonksiyonları", "Mesaj doğrulama kodları ve dijital imzalar", "Açık anahtar altyapısı ve sertifikalar", "Kimlik doğrulama ve erişim denetimi", "Ağ güvenliği: TLS, güvenlik duvarları", "Yazılım güvenliği ve yaygın zafiyetler", "Web uygulama güvenliği"]),
  d("bilgisayar", "makine-ogrenmesi", "BIL407", "Makine Öğrenmesi", 4, "Güz",
    ["Makine öğrenmesine giriş", "Veri ön işleme ve öznitelikler", "Doğrusal regresyon", "Gradyan iniş", "Lojistik regresyon", "k-en yakın komşu", "Karar ağaçları", "Naive Bayes", "Destek vektör makineleri", "Topluluk yöntemleri: bagging ve boosting", "Model değerlendirme ve çapraz doğrulama", "Kümeleme: k-ortalamalar", "Boyut indirgeme: PCA", "Yapay sinir ağları ve derin öğrenmeye giriş"]),
  d("bilgisayar", "web-programlama", "BIL402", "Web Programlama", 4, "Bahar",
    ["Web'in çalışma mantığı ve HTTP", "HTML", "CSS ve duyarlı tasarım", "JavaScript temelleri", "DOM ve olay yönetimi", "Asenkron programlama ve Fetch API", "Ön yüz çatıları", "Sunucu tarafı programlamaya giriş", "Yönlendirme ve şablonlar", "REST API tasarımı", "Veritabanı bağlantısı", "Oturum yönetimi ve kimlik doğrulama", "Web güvenliği (XSS, CSRF, SQL enjeksiyonu)", "Dağıtım (deployment) ve performans"]),
  d("bilgisayar", "bilgisayar-grafigi", "BIL404", "Bilgisayar Grafiği", 4, "Bahar",
    ["Bilgisayar grafiğine giriş", "Grafik donanımı ve grafik boru hattı", "Çizgi ve çember çizme algoritmaları", "Çokgen doldurma", "İki boyutlu dönüşümler", "Homojen koordinatlar", "Üç boyutlu dönüşümler", "Görüntüleme ve izdüşümler", "Kırpma algoritmaları", "Gizli yüzey kaldırma", "Aydınlatma modelleri", "Gölgelendirme ve doku kaplama", "Eğriler ve yüzeyler", "OpenGL ile programlama"]),
  d("bilgisayar", "goruntu-isleme", "BIL406", "Görüntü İşleme", 4, "Bahar",
    ["Sayısal görüntü işlemeye giriş", "Görüntü oluşumu, örnekleme ve nicemleme", "Piksel ilişkileri", "Yoğunluk dönüşümleri", "Histogram işlemleri", "Uzamsal filtreleme", "Frekans alanında filtreleme ve Fourier dönüşümü", "Görüntü onarma", "Renkli görüntü işleme", "Morfolojik işlemler", "Kenar bulma", "Görüntü bölütleme", "Öznitelik çıkarma", "Görüntü sıkıştırma"]),
  d("bilgisayar", "dagitik-sistemler", "BIL408", "Dağıtık Sistemler", 4, "Bahar",
    ["Dağıtık sistemlere giriş", "Dağıtık sistem mimarileri", "Prosesler ve sanallaştırma", "İletişim: RPC ve mesajlaşma", "İsimlendirme", "Saat eşzamanlama", "Mantıksal saatler", "Karşılıklı dışlama ve seçim algoritmaları", "Tutarlılık modelleri", "Kopyalama (replikasyon)", "Hata toleransı", "Uzlaşma algoritmaları", "Dağıtık dosya sistemleri", "Bulut bilişim ve mikroservisler"]),
  d("bilgisayar", "mobil-programlama", "BIL410", "Mobil Uygulama Geliştirme", 4, "Bahar",
    ["Mobil platformlar ve geliştirme ortamları", "Uygulama yaşam döngüsü", "Kullanıcı arayüzü bileşenleri", "Yerleşim (layout) tasarımı", "Olay yönetimi", "Ekranlar arası geçiş", "Listeler ve adaptörler", "Veri saklama: yerel dosyalar ve tercihler", "Yerel veritabanı", "Ağ istekleri ve REST API kullanımı", "Arka plan işlemleri ve bildirimler", "Sensörler ve konum servisleri", "Çapraz platform geliştirme", "Uygulamanın test edilmesi ve yayınlanması"]),
  d("bilgisayar", "veri-madenciligi", "BIL412", "Veri Madenciliği", 4, "Bahar",
    ["Veri madenciliğine giriş ve süreç", "Veri ön işleme", "Veri ambarı ve OLAP", "Birliktelik kuralları: Apriori", "FP-Growth algoritması", "Sınıflandırma: karar ağaçları", "Bayes sınıflandırıcılar", "Kural tabanlı sınıflandırma", "Sınıflandırıcıların değerlendirilmesi", "Kümeleme: bölümleyici yöntemler", "Hiyerarşik kümeleme", "Yoğunluk tabanlı kümeleme: DBSCAN", "Aykırı değer analizi", "Metin madenciliği"]),

  ...ortak("elektrik-elektronik", "MAT"),
  d("elektrik-elektronik", "devre-analizi-1", "EEM201", "Devre Analizi I", 2, "Güz",
    ["Temel kavramlar", "Ohm ve Kirchhoff yasaları", "Düğüm gerilimleri", "Çevre akımları", "Thevenin-Norton", "Süperpozisyon", "Kondansatör ve bobin", "RC ve RL devreleri", "RLC devreleri"]),
  d("elektrik-elektronik", "elektronik-1", "EEM203", "Elektronik I", 2, "Güz",
    ["Yarı iletkenler", "Diyotlar", "Diyot uygulamaları", "BJT", "BJT kutuplama", "FET", "Küçük sinyal analizi", "Yükselteçler"]),
  d("elektrik-elektronik", "sinyaller-sistemler", "EEM204", "Sinyaller ve Sistemler", 2, "Bahar",
    ["Sinyal türleri", "Sistem özellikleri", "LTI sistemler", "Konvolüsyon", "Fourier serisi", "Fourier dönüşümü", "Laplace dönüşümü", "Örnekleme"]),
  d("elektrik-elektronik", "elektromanyetik", "EEM301", "Elektromanyetik Alan Teorisi", 3, "Güz",
    ["Vektör analizi", "Coulomb yasası", "Gauss yasası", "Elektrik potansiyel", "Dielektrikler", "Manyetostatik", "Biot-Savart", "Maxwell denklemleri"]),

  ...ortak("makine", "MAT"),
  d("makine", "statik", "MAK201", "Statik", 2, "Güz",
    ["Kuvvet sistemleri", "Moment", "Denge", "Kafes sistemler", "Çerçeveler", "Sürtünme", "Ağırlık merkezi", "Atalet momenti"]),
  d("makine", "dinamik", "MAK202", "Dinamik", 2, "Bahar",
    ["Parçacık kinematiği", "Parçacık kinetiği", "İş-enerji", "İmpuls-momentum", "Rijit cisim kinematiği", "Rijit cisim kinetiği"]),
  d("makine", "termodinamik-1", "MAK203", "Termodinamik I", 2, "Güz",
    ["Temel kavramlar", "Saf maddeler", "Enerji ve iş", "Birinci yasa - kapalı sistem", "Birinci yasa - açık sistem", "İkinci yasa", "Entropi", "Çevrimler"]),
  d("makine", "mukavemet", "MAK204", "Mukavemet", 2, "Bahar",
    ["Gerilme", "Şekil değiştirme", "Eksenel yükleme", "Burulma", "Eğilme", "Kesme", "Gerilme dönüşümü", "Burkulma"]),

  ...ortak("endustri", "MAT"),
  d("endustri", "olasilik", "END201", "Olasılık", 2, "Güz",
    ["Olasılık aksiyomları", "Koşullu olasılık", "Bayes teoremi", "Rastgele değişkenler", "Kesikli dağılımlar", "Sürekli dağılımlar", "Beklenen değer", "Ortak dağılımlar"]),
  d("endustri", "yoneylem-1", "END301", "Yöneylem Araştırması I", 3, "Güz",
    ["Modelleme", "Grafik çözüm", "Simpleks yöntemi", "İki aşamalı yöntem", "Dualite", "Duyarlılık analizi", "Ulaştırma problemi", "Atama problemi"]),
  d("endustri", "uretim-planlama", "END302", "Üretim Planlama ve Kontrol", 3, "Bahar",
    ["Talep tahmini", "Toplu planlama", "MRP", "Stok kontrol", "EOQ modelleri", "Çizelgeleme", "Kapasite planlama"]),

  ...ortak("insaat", "MAT"),
  d("insaat", "yapi-statigi", "INS301", "Yapı Statiği I", 3, "Güz",
    ["İzostatik sistemler", "Kesit tesirleri", "Kafes sistemler", "Üç mafsallı sistemler", "Tesir çizgileri", "Virtüel iş", "Deplasman hesabı"]),
  d("insaat", "zemin-mekanigi", "INS302", "Zemin Mekaniği", 3, "Bahar",
    ["Zemin özellikleri", "Sınıflandırma", "Kompaksiyon", "Permeabilite", "Efektif gerilme", "Konsolidasyon", "Kayma direnci"]),
  d("insaat", "akiskanlar-mekanigi", "INS204", "Akışkanlar Mekaniği", 2, "Bahar",
    ["Akışkan özellikleri", "Hidrostatik", "Kaldırma kuvveti", "Akışkan kinematiği", "Bernoulli", "Momentum denklemi", "Boyut analizi", "Boru akımları"]),
];

// ================= Araştırmayla üretilen bölüm katalogları =================
// scripts/katalog-ders (üniversitelerin resmi Bologna ders planları ve haftalık konuları) → src/lib/bolumKataloglari.json.
// Ortak dersler (Matematik, Fizik I, Lineer Cebir, Türk Dili, Atatürk İlkeleri) yukarıdaki ortak tanımlardan gelir.
type KatalogDersi = { ortak: string } | Omit<Ders, "bolumId">;
const uretilen: Ders[] = (kataloglar as { bolum: string; dersler: KatalogDersi[] }[]).flatMap(({ bolum, dersler: liste }) => {
  const hazir = new Map([...ortak(bolum, "MAT"), ...universiteOrtak(bolum)].map((d) => [d.id.slice(bolum.length + 1), d]));
  const ortakIdler = new Set(["turk-dili-1", "ataturk-ilkeleri-1", "turk-dili-2", "ataturk-ilkeleri-2"]);
  for (const d of liste) if ("ortak" in d) ortakIdler.add(d.ortak);
  return [
    ...[...ortakIdler].flatMap((s) => (hazir.has(s) ? [hazir.get(s)!] : [])),
    ...liste.flatMap((d) => ("ortak" in d ? [] : [{ ...d, bolumId: bolum }])),
  ];
});
const uretilenBolumler = new Set(uretilen.map((d) => d.bolumId));

// Kataloğu üretilen bölümün eski, elle girilmiş birkaç dersi katalogla değiştirilir (Bilgisayar Mühendisliği elle bakılır)
export const dersler: Ders[] = [...elleGirilen.filter((d) => !uretilenBolumler.has(d.bolumId)), ...uretilen];
