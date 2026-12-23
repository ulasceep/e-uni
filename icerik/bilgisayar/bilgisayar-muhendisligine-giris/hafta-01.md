# 1. Hafta: Bilgisayar Mühendisliği ve Çalışma Alanları

## kolay

? coktan
Bir sistemin karmaşık ayrıntılarını gizleyip yalnızca o düzey için gerekli özelliklerini göstermeye ne ad verilir?
* Soyutlama
- Modülerlik
- Paralellik
- Optimizasyon
- Sanallaştırma
> Her katman alttakinin arayüzünü kullanır, ayrıntısını bilmez.

? coktan
Aşağıdakilerden hangisi işlevsel olmayan bir gereksinimdir?
- Kullanıcı şifresini değiştirebilmeli
* Sayfa yanıt süresi 200 ms'yi aşmamalı
- Sistem fatura üretebilmeli
- Yönetici kullanıcı silebilmeli
- Ürün sepete eklenebilmeli
> Performans, güvenilirlik, güvenlik gibi kalite özellikleri işlevsel olmayan gereksinimlerdir.

? coktan
Sistem katmanlarında işletim sisteminin hemen altında yer alan katman hangisidir?
- Uygulama
- Mantık devreleri
* Komut kümesi mimarisi (ISA)
- Transistör
- Programlama dili
> İşletim sistemi işlemcinin komut kümesini kullanır.

? coktan
Bir otomobilin fren denetim birimindeki bilgisayar sistemi hangi alana örnektir?
- Veritabanı sistemleri
- Bulut bilişim
- Web geliştirme
* Gömülü sistemler
- Bilgisayar grafiği
> Belirli bir cihazın içine yerleştirilmiş, özel amaçlı bilgisayar.

? coktan
Mühendislik tasarım sürecinin ilk adımı hangisidir?
- Prototip üretmek
- Test etmek
- Kod yazmak
- Bakım yapmak
* Problemi tanımlayıp gereksinimleri belirlemek
> Neyin yapılacağı bilinmeden nasıl yapılacağı seçilemez.

? dy
Aynı Python programının hem x86 hem ARM işlemcide çalışabilmesi soyutlamanın bir sonucudur.
= doğru
> Programlama dili katmanı alttaki komut kümesi farklarını gizler.

? klasik
Bilgisayar mühendisliği, bilgisayar bilimi ve yazılım mühendisliği disiplinlerinin odak noktalarını karşılaştırınız; her biri için bir örnek problem yazınız.
= Bilgisayar mühendisliği: donanım ve yazılımın birlikte tasarımı (ör. bir gömülü sistemin işlemcisi ve yazılımı). Bilgisayar bilimi: hesaplama kuramı, algoritmalar, programlama dilleri (ör. bir problemin hangi karmaşıklıkta çözülebileceği). Yazılım mühendisliği: büyük yazılımların planlı geliştirilmesi, test ve bakımı (ör. çok kişilik bir ekiple milyonlarca satırlık bir projenin yönetimi). Puanlama: her disiplin 3, genel karşılaştırma 1.
> Disiplinler arasında geçişler vardır; sınırlar keskin değildir.

? klasik
Bilgisayar sistemlerinin soyutlama katmanlarını en üstten en alta doğru sıralayınız ve her katmana bir örnek veriniz.
= Uygulama (tarayıcı) → algoritma/programlama dili (Python, sıralama) → işletim sistemi (Linux) → komut kümesi mimarisi (ARM, x86) → mikromimari (boru hattı, önbellek) → mantık devreleri (toplayıcı, flip-flop) → elektronik devreler (CMOS transistör) → fizik (yarı iletken, elektron). Puanlama: sıralama 5, örnekler 5.
> Her katman alttakine bir arayüz üzerinden erişir.

? klasik
Soyutlama ile arayüz kavramlarını açıklayınız. Bir Python programcısının print("Merhaba") yazdığında hangi alt katman ayrıntılarını bilmek zorunda olmadığını üç örnekle belirtiniz.
= Soyutlama: karmaşık ayrıntıları gizleyip yalnızca gerekli özellikleri sunmak. Arayüz: bir katmanın üst katmana sunduğu işlevlerin tanımı (ne yapıldığı), gerçeklemenin (nasıl yapıldığı) ayrıntılarından bağımsızdır. Programcının bilmek zorunda olmadıkları: (1) karakterlerin bellekte hangi kodla (UTF-8) saklandığı, (2) işletim sisteminin ekrana yazma sistem çağrısı, (3) işlemcinin çalıştırdığı makine komutları veya ekran piksellerinin nasıl yandığı. Puanlama: tanımlar 4, üç örnek 6.
> Soyutlama, karmaşık sistemlerin insanlar tarafından tasarlanabilmesini sağlar.

? klasik
İşlevsel ve işlevsel olmayan gereksinimleri tanımlayınız. Bir üniversite ders kayıt sistemi için her türden üçer örnek yazınız.
= İşlevsel: sistemin ne yapması gerektiği. Örnek: öğrenci ders seçebilmeli; danışman onay verebilmeli; sistem ders çakışmasını uyarmalı. İşlevsel olmayan: sistemin nasıl olması gerektiği (kalite özellikleri). Örnek: kayıt döneminde 10.000 eşzamanlı kullanıcıyı desteklemeli; sayfalar 2 saniyede yüklenmeli; kişisel veriler şifreli saklanmalı. Puanlama: tanımlar 4, örnekler 3 + 3.
> İşlevsel olmayan gereksinimler ölçülebilir biçimde yazılmalıdır.

? klasik
Mühendislik tasarım sürecinin adımlarını sırasıyla yazınız ve sürecin neden yinelemeli olduğunu açıklayınız.
= (1) Problem tanımı ve gereksinimler, (2) araştırma ve kavramsal tasarım, (3) seçeneklerin değerlendirilmesi ve seçim, (4) ayrıntılı tasarım ve gerçekleme, (5) test ve doğrulama, (6) bakım ve iyileştirme. Test sonuçları veya kullanıcı geri bildirimi gereksinimlerin karşılanmadığını gösterirse önceki adımlara dönülür; böylece tasarım döngüler hâlinde iyileştirilir. Puanlama: adımlar 6, yineleme açıklaması 4.
> Çevik (agile) yazılım geliştirme bu yinelemeyi kısa döngülerle yapar.

? klasik
Bilgisayar mühendisliğinin dört çalışma alanını seçerek her birinin konusunu ve bir uygulama örneğini yazınız.
= Örnek yanıt: Gömülü sistemler — cihaz içindeki özel amaçlı bilgisayarlar (çamaşır makinesi denetleyicisi). Bilgisayar ağları — bilgisayarlar arası iletişim, protokoller (kablosuz ağ, internet yönlendiricileri). Yapay zekâ — verilerden öğrenen sistemler (yüz tanıma). Bilgi güvenliği — sistemlerin saldırılara karşı korunması (şifreleme, sızma testi). Puanlama: her alan 2,5.
> Diğer geçerli alanlar: bilgisayar mimarisi, işletim sistemleri, veritabanı, robotik, yazılım geliştirme.

## orta

? coktan
Bir tasarımda işlemci hızını artırmak genellikle güç tüketimini de artırır. Bu durum hangi kavramla açıklanır?
* Ödünleşim (trade-off)
- Soyutlama
- Modülerlik
- Kapsülleme
- Yineleme
> Bir özellikte kazanç başka bir özellikte kayıp getirir.

? coktan
Bir sistemin büyük parçalarını, birbirine iyi tanımlı arayüzlerle bağlı bağımsız modüllere ayırmanın en önemli yararı hangisidir?
- Donanım maliyetini her zaman düşürmesi
* Parçaların ayrı ayrı geliştirilip test edilebilmesi ve değiştirilebilmesi
- Programın daha hızlı çalışması
- Hata olasılığını sıfıra indirmesi
- Gereksinim analizini gereksiz kılması
> Böl ve yönet yaklaşımı.

? coktan
FPGA ile özel tasarım tümleşik devre (ASIC) karşılaştırıldığında genellikle hangisi doğrudur?
- FPGA daha hızlı ve az güç tüketir
- İkisi aynıdır
* FPGA daha esnek (yeniden programlanabilir), ASIC daha hızlı ve az güç tüketir
- ASIC yeniden programlanabilir
- FPGA yalnızca yazılımdır
> Esneklik ↔ performans ödünleşimi.

? coktan
Aşağıdakilerden hangisi mikromimari katmanının bir konusudur?
- Python sözdizimi
- Dosya sistemi
- TCP protokolü
* Önbellek ve boru hattı tasarımı
- Transistörün fiziksel yapısı
> Mikromimari, komut kümesinin donanımda nasıl gerçekleneceğidir.

? coktan
"Sistem yılda en fazla 5 dakika erişilemez olabilir" ifadesi hangi tür gereksinimdir?
- İşlevsel gereksinim
- Kullanıcı arayüzü gereksinimi
- Veri gereksinimi
- Gereksinim değildir
* İşlevsel olmayan gereksinim (erişilebilirlik/güvenilirlik)
> Yaklaşık %99,999 erişilebilirlik hedefidir.

? dy
Bir katmanın arayüzü değişmeden gerçeklemesi değiştirilirse üst katmanların da yeniden yazılması gerekir.
= yanlış
> Arayüz korunduğu sürece üst katmanlar etkilenmez; soyutlamanın amacı budur.

? klasik
Ödünleşim (trade-off) kavramını açıklayınız ve bilgisayar sistemlerinden üç örnek veriniz.
= Ödünleşim: bir tasarım özelliğinde kazanç sağlarken başka bir özellikten vazgeçmek. Örnekler: (1) işlemci saat frekansı ↑ ⇒ hız ↑ ama güç tüketimi ve ısı ↑. (2) Önbellek boyutu ↑ ⇒ erişim hızı ↑ ama maliyet ve yonga alanı ↑. (3) Veri sıkıştırma ⇒ depolama ↓ ama işlem süresi ↑. (Diğer: güvenlik ↔ kullanım kolaylığı, esneklik ↔ performans.) Puanlama: tanım 4, her örnek 2.
> Mühendislik kararları çoğu zaman en iyi değil, gereksinimlere en uygun dengeyi seçmektir.

? klasik
Bir akıllı saat tasarlanacaktır. Bu sistemi donanım ve yazılım bileşenlerine ayırarak hangi bilgisayar mühendisliği alanlarının bilgisine ihtiyaç duyulduğunu açıklayınız.
= Donanım: düşük güçlü işlemci ve bellek (bilgisayar mimarisi), algılayıcılar (nabız, ivmeölçer) ve pil yönetimi (gömülü sistemler, elektronik). Yazılım: gerçek zamanlı işletim sistemi (işletim sistemleri), Bluetooth ile telefona bağlantı (ağlar), adım sayma ve nabız analizi algoritmaları (algoritmalar, yapay zekâ), sağlık verilerinin korunması (bilgi güvenliği). Önemli ödünleşim: pil ömrü ↔ işlem gücü. Puanlama: donanım 4, yazılım 4, ödünleşim 2.
> Gerçek ürünler birçok alanın birlikte kullanılmasını gerektirir.

? klasik
Modülerlik ilkesini açıklayınız. Bir e-ticaret sitesini en az dört modüle ayırınız ve modüller arasındaki iki arayüzü tanımlayınız.
= Modülerlik: sistemi iyi tanımlı arayüzlerle bağlanan, bağımsız geliştirilebilen ve test edilebilen parçalara bölmek. Modüller: kullanıcı yönetimi, ürün kataloğu, sepet, ödeme, sipariş/kargo. Arayüz örnekleri: sepet → ödeme: "toplam tutar ve ürün listesiyle ödeme başlat, onay/ret döndür"; sipariş → kargo: "adres ve paket bilgisiyle gönderi oluştur, takip numarası döndür". Puanlama: tanım 3, modüller 4, arayüzler 3.
> Arayüzler değişmediği sürece modüller birbirinden bağımsız geliştirilebilir.

? klasik
"Ölçemediğin şeyi iyileştiremezsin" ilkesini bilgisayar mühendisliği bağlamında açıklayınız. Bir web sitesinin performansını değerlendirmek için kullanılabilecek üç ölçülebilir büyüklük öneriniz.
= Mühendislikte iyileştirme, sayısal ölçümle başlar; "hızlı/yavaş" gibi nitel ifadeler karşılaştırma yapmayı ve hedef koymayı engeller. Ölçütler: (1) sayfa yüklenme süresi (ms), (2) saniyede karşılanan istek sayısı (iş hacmi), (3) hata oranı (%) veya sunucu kaynak kullanımı (CPU %, bellek MB). Puanlama: açıklama 4, ölçütler 6.
> Ölçüm sonuçları gereksinimlerdeki hedeflerle karşılaştırılır.

## zor

? coktan
Bir işletim sistemi yeni bir işlemci ailesine taşınırken uygulamaların yeniden derlenmeden çalışması isteniyor. Bunu sağlamanın en doğrudan yolu hangisidir?
* İşlemciler arası aynı komut kümesi mimarisini (veya bir öykünücü katmanını) korumak
- Uygulamaların kaynak kodunu değiştirmek
- Mantık kapılarını değiştirmek
- Transistör teknolojisini değiştirmek
- Ağ protokolünü değiştirmek
> Makine kodu ISA'ya bağlıdır.

? coktan
Bir tıbbi cihazın yazılımında hatanın sonucu hayati olabilir. Tasarım sürecinin hangi adımı bu tür sistemlerde özellikle ağırlık kazanır?
- Pazarlama
* Doğrulama ve test (biçimsel yöntemler dahil)
- Kullanıcı arayüzü renkleri
- Prototip maliyeti
- Dağıtım
> Güvenlik açısından kritik sistemler kapsamlı doğrulama gerektirir.

? coktan
Bir sistemin erişilebilirliği %99,9 olarak hedefleniyor. Yılda (365 gün) en fazla kaç saat kesinti olabilir?
- 0,876 saat
- 87,6 saat
* 8,76 saat
- 3,65 saat
- 1 saat
> 8760 saat × 0,001.

? coktan
Aşağıdakilerden hangisi bir katmanın gerçeklemesinin değişip arayüzünün korunduğu örnektir?
- Python 2'den Python 3'e geçişte print ifadesinin fonksiyon olması
- Bir web sitesinin adres değiştirmesi
- IPv4'ten IPv6'ya geçiş
* Aynı ARM komut kümesini çalıştıran daha hızlı yeni bir işlemci çekirdeği
- Yeni bir programlama dili öğrenmek
> Yazılım değişmeden daha hızlı çalışır.

? coktan
Bir işlemcide performansı %20 artıran ama güç tüketimini %50 artıran bir değişiklik, performans/güç oranını nasıl etkiler?
- %20 artırır
- Değiştirmez
- %50 azaltır
- %30 artırır
* Yaklaşık %20 azaltır (1,2/1,5 = 0,8)
> Mobil cihazlarda performans/watt kritik bir ölçüttür.

? dy
Bir tasarımda tüm gereksinimleri aynı anda en iyi düzeyde sağlamak her zaman mümkündür.
= yanlış
> Gereksinimler çoğu zaman çelişir; ödünleşim yapılması gerekir.

? klasik
Bir sistemin erişilebilirlik hedefi %99,99'dur. Yılda (365 gün) izin verilen en uzun toplam kesinti süresini dakika cinsinden hesaplayınız. %99,9 ve %99,999 için de hesaplayıp sonuçları yorumlayınız.
= Yıl = 365 × 24 × 60 = 525.600 dk. %99,9: 0,001 × 525.600 = 525,6 dk (≈ 8,76 saat). %99,99: 52,56 dk. %99,999: 5,256 dk. Her "9" eklendiğinde izin verilen kesinti 10 kat azalır; bunu sağlamak için yedekli donanım, otomatik devralma gibi pahalı önlemler gerekir (ödünleşim: erişilebilirlik ↔ maliyet). Puanlama: yıl dakikası 2, üç hesap 6, yorum 2.
> Bankacılık ve telekomünikasyon sistemlerinde "beş dokuz" hedeflenir.

? klasik
Bir işlemci tasarımında A seçeneği 2 GHz'de 4 W, B seçeneği 2,5 GHz'de 7 W güç tüketmektedir. Performansın frekansla doğru orantılı olduğunu varsayarak performans/watt oranlarını karşılaştırınız. Hangi seçenek pille çalışan bir telefon, hangisi masaüstü bilgisayar için uygundur?
= Performans ∝ frekans: A: 2/4 = 0,5 GHz/W; B: 2,5/7 ≈ 0,357 GHz/W. A, watt başına %40 daha fazla performans sunar ⇒ pil ömrünün önemli olduğu telefon için uygundur. B, mutlak performansta %25 daha hızlıdır ⇒ güç sınırının gevşek olduğu masaüstü için uygundur. Puanlama: oranlar 4, karşılaştırma 2, seçim ve gerekçe 4. {{neden: A için frekansı güce bölerek verimliliği bul ¦ B için frekansı güce bölerek verimliliği bul ¦ A ve B verimlilik oranlarını birbirine bölerek karşılaştır ¦  ¦ B ve A saat frekanslarını oranlayarak hız farkını bul ¦ }}
> Gerçekte güç tüketimi frekansla doğrusal değil, daha hızlı artar (gerilimin karesiyle).

? klasik
Bir tasarım sürecinde gereksinimlerin "ölçülebilir ve doğrulanabilir" yazılması neden önemlidir? "Sistem hızlı olmalı" ve "Sistem kullanıcı dostu olmalı" gereksinimlerini ölçülebilir biçimde yeniden yazınız.
= Ölçülemeyen gereksinimler test edilemez; tasarımın başarılı olup olmadığına karar verilemez ve taraflar arasında anlaşmazlık doğar. Yeniden yazım: "İstemlerin %95'i 300 ms içinde yanıtlanmalı (1000 eşzamanlı kullanıcıda)." "Yeni bir kullanıcı eğitim almadan ders kaydını 3 dakikada tamamlayabilmeli; kullanıcı testlerinde memnuniyet puanı 5 üzerinden en az 4 olmalı." Puanlama: gerekçe 4, iki gereksinim 3 + 3.
> Ölçülebilirlik, test aşamasında kabul ölçütü olarak kullanılır.

? klasik
"Bilgisayar mühendisi yalnızca kod yazar" yargısını sistem katmanları kavramıyla eleştiriniz. Bir hatanın (ör. bir oyunun belirli bir bilgisayarda yavaş çalışması) farklı katmanlarda nasıl kaynaklanabileceğini üç örnekle gösteriniz.
= Bilgisayar mühendisi tüm katmanların etkileşimini anlamalıdır; sorun bir katmanda görünse de kaynağı başka katmanda olabilir. Örnekler: (1) Algoritma katmanı: verimsiz O(n²) çarpışma kontrolü. (2) İşletim sistemi katmanı: sürücü (driver) hatası veya arka planda kaynak tüketen süreçler. (3) Mikromimari/donanım katmanı: verinin önbelleğe sığmaması nedeniyle sık bellek erişimi veya aşırı ısınma nedeniyle işlemcinin frekans düşürmesi. Puanlama: eleştiri 4, üç örnek 6.
> Performans sorunlarını çözmek için ölçüm (profiling) ile darboğaz katmanı bulunur.

? klasik
Moore'un eski bir gözlemine göre bir yongadaki transistör sayısı yaklaşık iki yılda bir iki katına çıkar. Yeni bir projenin 6 yıl süreceği ve ürünün o zaman satışa çıkacağı düşünülürse bugün 10 milyar transistörlü yongalar varken ürünün piyasaya çıktığında rakip yongaların yaklaşık kaç transistöre sahip olacağını tahmin ediniz. Bu tahminin tasarım kararlarına etkisini yorumlayınız.
= 6 yıl / 2 = 3 katlanma ⇒ 10 × 2³ = 80 milyar transistör. Yorum: uzun süreli projelerde tasarım hedefleri bugünün değil, ürünün çıkacağı zamanın teknolojisine göre belirlenmelidir; aksi hâlde ürün piyasaya çıktığında eskimiş olur. (Not: son yıllarda bu artış hızı yavaşlamaktadır.) Puanlama: hesap 5, yorum 5. {{neden: Proje süresini katlanma periyoduna böl ¦ Başlangıç değerini her katlanmada ikiyle çarp}}
> Moore yasası doğa yasası değil, sektörel bir gözlem ve hedeftir (2. hafta).

## kolay

? klasik
Arayüz (interface) ile gerçekleme (implementation) arasındaki farkı bir günlük hayat örneği ve bir bilgisayar örneğiyle açıklayınız.
= Arayüz: bir bileşenin dışarıya ne sunduğu (nasıl kullanıldığı); gerçekleme: bu hizmetin içeride nasıl sağlandığı. Günlük hayat: arabanın direksiyonu, pedalları arayüzdür; motorun benzinli veya elektrikli olması gerçeklemedir, sürücü aynı biçimde kullanır. Bilgisayar: bir sıralama fonksiyonunun sort(liste) çağrısı arayüzdür; içinde birleştirmeli veya hızlı sıralama kullanılması gerçeklemedir. Puanlama: tanımlar 4, iki örnek 3 + 3.
> Arayüz korunursa gerçekleme değiştirilebilir.

? klasik
Bir mobil uygulama geliştirme projesinde "test ve doğrulama" adımında yapılabilecek üç farklı test türünü açıklayınız.
= (1) Birim testi: tek bir fonksiyonun/modülün beklenen çıktıyı verip vermediği. (2) Bütünleştirme (entegrasyon) testi: modüllerin birlikte doğru çalışıp çalışmadığı (ör. giriş modülü ile sunucu). (3) Kullanıcı kabul testi: gerçek kullanıcıların gereksinimlerin karşılandığını onaylaması. (Diğer: performans testi, güvenlik testi.) Puanlama: her test türü yaklaşık 3,3.
> Testler gereksinimlerden türetilir.

## orta

? klasik
Bir şirket müşterilerine 7/24 hizmet veren bir sunucu sistemi kurmak istiyor. "Yüksek erişilebilirlik" gereksinimi ile "düşük maliyet" gereksinimi arasındaki ödünleşimi açıklayınız ve iki farklı tasarım seçeneği öneriniz.
= Erişilebilirliği artırmak yedekli bileşenler (ikinci sunucu, yedek güç, farklı veri merkezleri) gerektirir ve maliyeti artırır. Seçenek 1: tek sunucu + günlük yedekleme — ucuz, ama arızada saatlerce kesinti. Seçenek 2: iki veri merkezinde aktif-yedek sunucular, otomatik devralma (failover) — pahalı, ama kesinti dakikalar veya saniyeler mertebesinde. Seçim, kesintinin işletmeye maliyetiyle karşılaştırılarak yapılır. Puanlama: ödünleşim 4, seçenekler 3 + 3.
> Kesinti maliyeti ölçülebilir hâle getirilirse karar kolaylaşır.

## zor

? klasik
Bir sensör ağı tasarımında her düğüm 2 AA pille (toplam enerji yaklaşık 20.000 J) çalışmaktadır. Düğüm etkin hâlde 50 mW, uyku hâlinde 0,05 mW harcamaktadır. Düğüm zamanın %1'inde etkin ise pil ömrünü gün cinsinden hesaplayınız. Etkin süre %10 olsaydı ne olurdu?
= Ortalama güç (%1): 0,01 · 50 + 0,99 · 0,05 = 0,5 + 0,0495 = 0,5495 mW. Ömür: 20.000 J / 0,5495·10⁻³ W ≈ 3,64·10⁷ s ≈ 421 gün. %10: 0,1 · 50 + 0,9 · 0,05 = 5,045 mW ⇒ ≈ 3,96·10⁶ s ≈ 45,9 gün. Etkin süreyi 10 kat artırmak ömrü yaklaşık 9 kat kısaltır. Puanlama: ortalama güç 4, iki ömür hesabı 4, yorum 2. {{neden: Etkin ve uyku güçlerini süre oranlarıyla ağırlıklandırıp topla ¦ Toplam enerjiyi ortalama güce bölüp güne çevir; yeni oranla gücü yenile ¦ Toplam enerjiyi yeni ortalama güce bölüp güne çevir}}
> Gömülü sistemlerde "çoğu zaman uyu" stratejisi pil ömrünü belirler.

? klasik
Bir işlemcinin üç farklı tasarım seçeneği karşılaştırılıyor: A (fiyat 100 $, performans 50 birim), B (150 $, 90 birim), C (300 $, 130 birim). Performans/fiyat oranlarını hesaplayınız ve (a) bütçesi 160 $ olan, (b) en yüksek performansı isteyen bir kullanıcı için seçimi gerekçelendiriniz.
= A: 0,50; B: 0,60; C: 0,433 birim/$. (a) Bütçe 160 $: A ve B mümkün; B hem daha yüksek performans hem daha iyi oran ⇒ B. (b) En yüksek performans: C (130), ama oranı en düşük; ek 150 $ ile B'ye göre yalnızca %44 performans artışı sağlar. Puanlama: oranlar 4, (a) 3, (b) 3.
> Mühendislik kararı, hedefe göre farklı ölçütlerle verilir.
