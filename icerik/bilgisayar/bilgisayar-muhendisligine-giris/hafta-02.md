# 2. Hafta: Bilgisayarın Tarihçesi

## kolay

? coktan
Analitik Makine'yi tasarlayan ve modern bilgisayarın kavramsal atası olarak kabul edilen kişi kimdir?
* Charles Babbage
- Blaise Pascal
- Alan Turing
- John von Neumann
- Herman Hollerith
> 1837'de tasarlandı; aritmetik birim, bellek ve delikli kartla programlama içeriyordu.

? coktan
Analitik Makine için yazdığı algoritma nedeniyle ilk programcı olarak anılan kişi kimdir?
- Grace Hopper
* Ada Lovelace
- George Boole
- Konrad Zuse
- Claude Shannon
> 1843 tarihli notlarında Bernoulli sayılarını hesaplayan algoritma yer alır.

? coktan
Birinci kuşak elektronik bilgisayarların temel anahtarlama elemanı hangisidir?
- Transistör
- Tümleşik devre
* Vakum tüpü
- Mikroişlemci
- Röle
> ENIAC yaklaşık 18.000 vakum tüpü içeriyordu.

? coktan
İlk ticari mikroişlemci olarak bilinen Intel 4004 hangi yıl piyasaya çıkmıştır?
- 1958
- 1965
- 1981
* 1971
- 1947
> 4 bitlik, yaklaşık 2300 transistörlü bir işlemcidir.

? coktan
Moore yasası neyi ifade eder?
- İşlemci hızının her yıl iki katına çıkmasını
- Bellek fiyatının yarıya inmesini
- İnternet kullanıcılarının her yıl iki katına çıkmasını
- Yazılım boyutunun her yıl iki katına çıkmasını
* Bir yongadaki transistör sayısının yaklaşık iki yılda bir iki katına çıkmasını
> 1965'te ortaya atıldı, 1975'te iki yıl olarak güncellendi.

? dy
Jacquard dokuma tezgâhı, desenleri delikli kartlarla "programlayarak" Babbage'ı etkilemiştir.
= doğru
> Delikli kart fikri Analitik Makine'de program girişi olarak kullanıldı.

? klasik
Bilgisayar kuşaklarını sırasıyla yazınız; her kuşağın temel teknolojisini ve bu teknolojinin bir öncekine göre sağladığı iki avantajı belirtiniz.
= 1. kuşak: vakum tüpü (elektronik hız; röleye göre çok daha hızlı anahtarlama). 2. kuşak: transistör (tüpe göre küçük, az güç, daha güvenilir). 3. kuşak: tümleşik devre (çok sayıda transistör tek yongada ⇒ küçülme, ucuzlama). 4. kuşak: mikroişlemci (tüm işlemci tek yongada ⇒ kişisel bilgisayar, düşük maliyet). 5. kuşak (tartışmalı): paralel işlem ve yapay zekâ odaklı sistemler. Puanlama: her kuşak 2.
> Kuşakların yıl sınırları kaynaklara göre birkaç yıl değişebilir.

? klasik
Babbage'ın Analitik Makine tasarımındaki bileşenleri modern bilgisayar bileşenleriyle eşleştiriniz.
= Mill (değirmen): aritmetik-mantık birimi / işlemci. Store (depo): bellek. Delikli kartlar (işlem kartları): program girişi. Delikli kartlar (değişken kartları) ve okuyucu: veri girişi. Yazıcı/zımba: çıkış birimi. Koşullu dallanma ve döngü desteği: program kontrol akışı. Puanlama: her eşleştirme yaklaşık 2.
> Makine o dönemin teknolojisiyle tamamlanamadı ama kavramsal olarak bugünkü mimariye çok yakındı.

? klasik
Fark yöntemini açıklayınız. p(x) = x² + x + 41 için x = 0, 1, 2, 3, 4 değerlerini, birinci ve ikinci farkları hesaplayınız; p(5)'i yalnızca toplama yaparak bulunuz.
= Fark yöntemi: n. dereceden bir polinomun eşit aralıklı değerlerinin n. farkı sabittir; tablo yalnızca toplamayla sürdürülebilir. Değerler: 41, 43, 47, 53, 61. Birinci farklar: 2, 4, 6, 8. İkinci farklar: 2, 2, 2 (sabit). p(5): yeni birinci fark 8 + 2 = 10 ⇒ p(5) = 61 + 10 = 71 (kontrol: 25 + 5 + 41 = 71 ✓). Puanlama: açıklama 3, tablo 4, p(5) 3.
> Babbage'ın Fark Makinesi bu yöntemle logaritma ve trigonometri tablolarını hatasız üretmeyi amaçlıyordu.

? klasik
Alan Turing'in bilgisayar bilimine iki temel katkısını açıklayınız.
= (1) Turing makinesi (1936): şerit, okuma-yazma kafası, sonlu durumlar ve geçiş kurallarından oluşan soyut hesaplama modeli; algoritma kavramını biçimsel olarak tanımladı ve bazı problemlerin (durma problemi) algoritmayla çözülemeyeceğini gösterdi. (2) Turing testi (1950): bir makinenin insan gibi düşünüp düşünmediğini davranışından değerlendirmeyi öneren ölçüt; yapay zekâ tartışmasının başlangıcı. (Ayrıca II. Dünya Savaşı'nda Enigma şifresinin çözülmesine katkıları.) Puanlama: her katkı 5.
> Turing makinesi bugünkü her bilgisayarın hesaplama gücünü modelleyen kuramsal referanstır.

? klasik
Transistörün icadının (1947) bilgisayar tasarımına etkilerini vakum tüpleriyle karşılaştırarak açıklayınız.
= Vakum tüpleri büyük, çok güç tüketen, ısınan ve sık bozulan elemanlardı (ENIAC odalar dolusu ve yaklaşık 150 kW). Transistör: çok daha küçük, az güç tüketen, ısınmayan ve uzun ömürlü bir anahtardı. Sonuç: bilgisayarlar küçüldü, güvenilirliği arttı, maliyeti düştü; ikinci kuşak bilgisayarlar ve daha sonra tümleşik devreler (çok sayıda transistör tek yongada) mümkün oldu. Puanlama: tüp dezavantajları 3, transistör avantajları 4, sonuçlar 3.
> Transistörün mucitleri (Bardeen, Brattain, Shockley) 1956'da Nobel Fizik Ödülü aldı.

? klasik
George Boole ve Claude Shannon'ın çalışmaları arasındaki ilişkiyi açıklayınız; bu ilişkinin sayısal devre tasarımına etkisini belirtiniz.
= Boole (1854) mantıksal önermeleri doğru/yanlış değerli değişkenlerle cebirsel olarak ifade etti (Boole cebri). Shannon (1937) bu cebrin açık/kapalı anahtarlardan oluşan elektrik devrelerini tanımlamak ve sadeleştirmek için kullanılabileceğini gösterdi. Böylece mantık devreleri matematiksel olarak tasarlanıp sadeleştirilebilir hâle geldi; tüm sayısal bilgisayar tasarımının temeli oldu. Puanlama: Boole 3, Shannon 4, etki 3.
> Boole cebri 6. haftada ve Sayısal Tasarım dersinde ayrıntılı işlenir.

## orta

? coktan
Depolanmış program (stored-program) kavramını 1945 tarihli EDVAC raporunda tanımlayan kişi kimdir?
* John von Neumann
- Alan Turing
- Charles Babbage
- Claude Shannon
- Herman Hollerith
> Program ve verinin aynı bellekte saklanması.

? coktan
1890 ABD nüfus sayımında delikli kartlarla verileri işleyen makineyi geliştiren ve şirketi IBM'in temeli olan kişi kimdir?
- Joseph Jacquard
* Herman Hollerith
- Thomas Watson
- Konrad Zuse
- Howard Aiken
> Nüfus sayımı sonuçlarının hesaplanma süresi büyük ölçüde kısaldı.

? coktan
Türkiye'ye 1960 yılında gelen ilk bilgisayar hangisidir ve hangi kuruma kurulmuştur?
- IBM PC, ODTÜ
- ENIAC, İTÜ
* IBM 650, Karayolları Genel Müdürlüğü
- Zuse Z3, Devlet İstatistik Enstitüsü
- UNIVAC, Türkiye Cumhuriyet Merkez Bankası
> Karayolu projelerinin hesapları için kullanıldı.

? coktan
World Wide Web (WWW) kim tarafından ve nerede geliştirilmiştir?
- Vint Cerf, ARPA
- Bill Gates, Microsoft
- Steve Jobs, Apple
* Tim Berners-Lee, CERN
- Linus Torvalds, Helsinki Üniversitesi
> 1989–1991 yılları arasında HTML, HTTP ve URL kavramlarıyla geliştirildi.

? coktan
Bir Turing makinesi ikili sayıya 1 ekliyor: kafa en sağ bitten başlar; 1 okursa 0 yazıp sola gider, 0 veya boşluk okursa 1 yazıp durur. 1011 girişi için çıktı nedir?
- 1010
- 1111
- 10000
- 0100
* 1100
> Sağdaki iki 1 sıfırlanır, üçüncü bitteki 0 bir olur.

? dy
Moore yasası, fiziksel bir doğa yasası olduğu için sonsuza kadar geçerli olacaktır.
= yanlış
> Sektörel bir gözlemdir; atom boyutlarına yaklaşıldıkça yavaşlamıştır.

? klasik
Intel 4004 (1971) yaklaşık 2300 transistör içeriyordu. Moore yasasına (iki yılda bir iki katına çıkma) göre 2021'deki bir yongada yaklaşık kaç transistör olması beklenir? 1 milyar transistöre hangi yıl ulaşılmış olmalıdır?
= 2021 − 1971 = 50 yıl ⇒ 25 katlanma ⇒ 2300 · 2²⁵ = 2300 · 33.554.432 ≈ 7,7 · 10¹⁰ (yaklaşık 77 milyar). 10⁹ = 2300 · 2^{t/2} ⇒ t = 2 log₂(10⁹/2300) ≈ 2 · 18,73 ≈ 37,5 yıl ⇒ yaklaşık 2008. Puanlama: katlanma sayısı 2, hesap 4, ikinci hesap 4. {{neden: İki yıl arasındaki farkı al ¦ Geçen süreyi iki yıllık katlanma periyoduna böl ¦ Başlangıç sayısını katlanma sayısı kadar ikiyle çarp ¦ Hedef transistör sayısını üstel büyüme denklemine eşitle ¦ İki tabanında logaritma alarak t süresini çek ¦ Bulunan süreyi başlangıç yılına ekle}}
> Gerçek yongaların sayıları bu tahminlerle aynı mertebededir.

? klasik
Bir Turing makinesinin bileşenlerini (şerit, kafa, durum, geçiş fonksiyonu) açıklayınız. İkili sayıya 1 ekleyen makinenin 111 girişi için adımlarını izleyiniz.
= Şerit: hücrelere bölünmüş sonsuz bellek. Kafa: bir hücreyi okur/yazar, sağa veya sola hareket eder. Durum: makinenin o anki iç durumu (sonlu küme). Geçiş fonksiyonu: (durum, okunan simge) → (yazılacak simge, hareket, yeni durum). 111: en sağ 1 → 0 yaz, sola (011); ortadaki 1 → 0, sola (001); soldaki 1 → 0, sola (000); boşluk → 1 yaz, dur ⇒ 1000. Puanlama: bileşenler 5, izleme 5.
> 7 + 1 = 8: elde zinciri en sola kadar yayıldı.

? klasik
p(x) = x³ fonksiyonu için x = 0'dan 5'e kadar değerleri ve birinci, ikinci, üçüncü farkları hesaplayınız. Hangi fark sabit çıkar ve neden?
= Değerler: 0, 1, 8, 27, 64, 125. Birinci farklar: 1, 7, 19, 37, 61. İkinci farklar: 6, 12, 18, 24. Üçüncü farklar: 6, 6, 6 (sabit). n. dereceden polinomun n. farkı sabittir: n! · aₙ · hⁿ = 3! · 1 · 1 = 6. Puanlama: değerler 2, farklar 6, açıklama 2.
> Fark Makinesi 7. dereceye kadar polinomları hesaplayacak şekilde tasarlanmıştı.

? klasik
Depolanmış program kavramının (von Neumann) önemini, ENIAC gibi ilk bilgisayarların programlanma biçimiyle karşılaştırarak açıklayınız.
= ENIAC başlangıçta kablolar ve anahtarlar elle yeniden düzenlenerek programlanıyordu; bir programı değiştirmek günler sürebiliyordu. Depolanmış program kavramında komutlar da veri gibi bellekte sayılarla saklanır; programı değiştirmek belleğe yeni komutlar yüklemekten ibarettir. Sonuçlar: genel amaçlı, hızla yeniden programlanabilen bilgisayarlar; derleyiciler (programı veri olarak işleyen programlar) ve işletim sistemleri mümkün oldu. Puanlama: ENIAC 3, kavram 4, sonuçlar 3.
> Bugünkü bilgisayarların neredeyse tamamı bu mimariye dayanır (3. hafta).

? klasik
Leibniz'in ikili sayı sistemine ilgisi ile modern bilgisayarların ikili sistemi kullanması arasındaki bağlantıyı açıklayınız. Elektronik devrelerde neden onlu yerine ikili sistem tercih edilir?
= Leibniz 17. yüzyılda yalnızca 0 ve 1 ile tüm sayıların ifade edilebileceğini inceledi. Elektronik devrelerde iki durumu (açık/kapalı, yüksek/düşük gerilim) güvenilir biçimde ayırt etmek on farklı gerilim düzeyini ayırt etmekten çok daha kolay ve gürültüye dayanıklıdır; ayrıca Boole cebriyle doğrudan uyumludur ve aritmetik devreler (toplayıcı) basitleşir. Puanlama: Leibniz 3, gürültü/güvenilirlik 4, Boole uyumu 3.
> İkili sistemde bir basamak bit olarak adlandırılır (4. hafta).

## zor

? coktan
Turing'in 1936'da gösterdiği "durma problemi" sonucu neyi ifade eder?
* Herhangi bir programın herhangi bir girişle durup durmayacağına her durumda karar veren genel bir algoritmanın olamayacağını
- Her programın sonlu sürede durduğunu
- Bilgisayarların sonsuz belleğe ihtiyaç duyduğunu
- Turing makinesinin gerçek bilgisayarlardan güçlü olduğunu
- Programların derlenmesi gerektiğini
> Hesaplanabilirliğin sınırları vardır.

? coktan
Bir yongada 2010'da 2 milyar transistör varsa, Moore yasasına göre 2022'de yaklaşık kaç transistör olması beklenir?
- 24 milyar
* 128 milyar
- 64 milyar
- 12 milyar
- 4 milyar
> 12 yıl = 6 katlanma ⇒ 2 · 2⁶ = 128 milyar. {{neden: Geçen süreyi iki yıllık periyoda böl ¦ Başlangıç değerini katlanma sayısı kadar ikiyle çarp}}

? coktan
q(x) = 2x² − 3x + 1 için x = 0, 1, 2, 3 değerlerinin ikinci farkı nedir?
- 2
- 3
* 4
- 1
- 6
> 2! · a = 2 · 2 = 4. {{neden: İkinci dereceden polinomda sabit ikinci fark kuralını uygula}}

? coktan
Church–Turing tezi neyi öne sürer?
- Turing makinesinin her problemi çözebileceğini
- Kuantum bilgisayarların Turing makinesinden güçlü olduğunu
- Her algoritmanın polinom zamanda çalıştığını
* Etkin olarak hesaplanabilen her fonksiyonun bir Turing makinesiyle hesaplanabileceğini
- Bilgisayarların düşünebildiğini
> İspatlanmış bir teorem değil, yaygın kabul gören bir tezdir.

? coktan
ENIAC yaklaşık 150 kW güç tüketiyordu. Günde 10 saat çalıştığında 30 günde tüketilen enerji kaç kWh'tir?
- 1500
- 4500
- 150
- 15.000
* 45.000
> 150 × 10 × 30.

? dy
Hollerith'in delikli kart makinesi bir depolanmış program bilgisayarıdır.
= yanlış
> Hollerith makinesi kart okuyup sayan bir tabulatördür; program bellekte saklanmaz.

? klasik
Moore yasasına göre transistör sayısı iki yılda bir iki katına çıkıyorsa, yıllık büyüme oranını yüzde olarak bulunuz. 10 yılda transistör sayısı kaç katına çıkar?
= Yıllık çarpan r: r² = 2 ⇒ r = √2 ≈ 1,414 ⇒ yıllık yaklaşık %41,4 artış. 10 yılda: 2^{10/2} = 2⁵ = 32 kat. Puanlama: yıllık çarpan 5, yüzde 2, 10 yıl 3. {{neden: İki yılda iki katına çıkma koşulunu r ile yaz ¦ İki tarafın karekökünü al ¦ Çarpandan biri çıkarıp yüzdeye çevir ¦ Süreyi katlanma periyoduna bölüp ikinin üssü yap}}
> Üstel büyümenin gücü: 20 yılda yaklaşık 1000 kat (2¹⁰).

? klasik
Fark yöntemini kullanarak q(x) = 2x² − 3x + 1 için x = 0, 1, 2, 3 değerlerinden başlayıp yalnızca toplama ile q(4), q(5) ve q(6)'yı bulunuz.
= Değerler: 1, 0, 3, 10. Birinci farklar: −1, 3, 7. İkinci fark: 4 (sabit). q(4): yeni birinci fark 7 + 4 = 11 ⇒ 10 + 11 = 21. q(5): 11 + 4 = 15 ⇒ 21 + 15 = 36. q(6): 15 + 4 = 19 ⇒ 36 + 19 = 55. Kontrol: q(6) = 72 − 18 + 1 = 55 ✓. Puanlama: başlangıç tablosu 3, üç değer 6, kontrol 1. {{neden: Önceki değere yeni birinci farkı ekle; sonraki farkı sabit farkla artır ¦ Yeni birinci farkı ekleyip sonraki birinci farkı güncelle ¦ Son birinci farkı önceki polinom değerine ekle ¦ Polinom tanımında doğrudan yerine koyarak sonucu doğrula}}
> Çarpma kullanmadan polinom tablosu üretmek mekanik makineler için büyük kolaylıktı.

? klasik
Durma problemini açıklayınız ve bunun yazılım mühendisliği açısından bir sonucunu (ör. bir derleyicinin yapamayacağı bir analiz) örnekle belirtiniz.
= Durma problemi: verilen bir programın verilen bir girişle sonlu adımda durup durmayacağına her program için doğru karar veren genel bir algoritma yoktur (Turing, 1936; çelişki ile ispat). Sonuç: hiçbir derleyici veya statik analiz aracı, her programın sonsuz döngüye girip girmeyeceğini kesin olarak tespit edemez; araçlar ancak bazı durumlarda uyarı verebilir veya yaklaşık sonuç üretebilir. Puanlama: tanım 4, ispat fikri 2, sonuç ve örnek 4.
> Bu, bazı problemlerin daha hızlı bilgisayarlarla bile çözülemeyeceğini gösterir.

? klasik
Bilgisayar tarihinde "donanım gelişmesi" ile "kuramsal gelişme" arasındaki ilişkiyi iki örnek üzerinden tartışınız (biri kuramın donanımdan önce geldiği, biri donanımın yeni bir alanı mümkün kıldığı örnek).
= Kuram önce: Boole cebri (1854) ve Turing makinesi (1936), elektronik bilgisayarlardan önce geliştirildi; Shannon (1937) Boole cebrini anahtarlama devrelerine uyguladığında sayısal tasarımın matematiksel temeli hazırdı. Donanım önce: mikroişlemci ve ucuz bellek (1970'ler), kişisel bilgisayarı ve grafik arayüzleri; GPU'ların hesaplama gücü (2010'lar) derin öğrenmenin pratikte uygulanmasını mümkün kıldı (sinir ağı fikri çok daha eskiydi). Puanlama: her örnek 4, genel tartışma 2.
> Kuram ve teknoloji birbirini besleyerek ilerler.

? klasik
ENIAC (1945–46) yaklaşık 18.000 vakum tüpü içeriyordu ve her tüpün ortalama arızasız çalışma süresi 50.000 saat varsayılsın. Tüplerin bağımsız ve aynı hızda arızalandığını kabul ederek bilgisayarın ortalama kaç saatte bir tüp arızası nedeniyle duracağını tahmin ediniz.
= Bileşen sayısı N, her birinin arıza oranı λ = 1/50.000 saat⁻¹ ⇒ sistemin arıza oranı Nλ = 18.000/50.000 = 0,36 saat⁻¹ ⇒ ortalama arızasız süre ≈ 1/0,36 ≈ 2,8 saat. Yorum: çok sayıda bileşen içeren sistemlerde bileşen güvenilirliği kritik hâle gelir; transistör ve tümleşik devre bu sorunu büyük ölçüde çözdü. Puanlama: arıza oranı 4, süre 4, yorum 2. {{neden: Tek tüp arıza oranını ortalama arızasız sürenin tersi olarak yaz ¦ Tek tüp arıza oranını bileşen sayısıyla çarp ¦ Sistemin arıza oranının çarpmaya göre tersini al}}
> Gerçekte tüpler açma-kapama sırasında daha sık bozulduğu için ENIAC sürekli açık tutulurdu.

## kolay

? klasik
İnternet ile World Wide Web (WWW) arasındaki farkı tarihsel gelişimleriyle birlikte açıklayınız.
= İnternet: bilgisayar ağlarını birbirine bağlayan küresel altyapı ve protokoller (atası ARPANET, 1969; 1983'te TCP/IP'ye geçiş). WWW: internet üzerinde çalışan, birbirine bağlantılarla (hiper metin) bağlı belgeler sistemi; Tim Berners-Lee tarafından CERN'de 1989–1991'de HTML, HTTP ve URL ile geliştirildi. Web, internetin kullandığı hizmetlerden biridir (e-posta, dosya aktarımı da internet hizmetleridir). Puanlama: internet 4, WWW 4, ilişki 2.
> Web'den önce de internet vardı; web interneti geniş kitlelere açtı.

? klasik
Pascal'ın ve Leibniz'in mekanik hesap makinelerini yapabildikleri işlemler açısından karşılaştırınız; bu makinelerin Babbage'ın Analitik Makinesi'nden temel farkını belirtiniz.
= Pascaline (1642): toplama ve çıkarma (dişli çarklarla elde aktarımı). Leibniz'in makinesi (1670'ler): toplama-çıkarmanın yanında çarpma ve bölme (tekrarlı toplama mekanizmasıyla). Her ikisi de sabit işlevli hesap makineleridir. Analitik Makine ise delikli kartlarla verilen bir işlem dizisini (program) yürütebilecek, koşullu dallanma ve bellek içeren genel amaçlı (programlanabilir) bir tasarımdı. Puanlama: Pascal 3, Leibniz 3, fark 4.
> Programlanabilirlik, hesap makinesini bilgisayardan ayıran temel özelliktir.

## orta

? klasik
Bir Turing makinesi ikili bir sayının tüm bitlerini tersler (0 → 1, 1 → 0): kafa en soldan başlar, her hücrede biti tersleyip sağa gider, boşluk okuyunca durur. 10110 girişi için adımları ve çıktıyı yazınız; makinenin kaç adımda durduğunu belirtiniz.
= Adımlar: 1 → 0 (sağa), 0 → 1, 1 → 0, 1 → 0, 0 → 1, boşluk ⇒ dur. Çıktı: 01001. n bitlik giriş için n tersleme + 1 durma okuması ⇒ 5 + 1 = 6 adım. Puanlama: adımlar 5, çıktı 3, adım sayısı 2. {{neden: Kafa her hücrede biti tersleyip bir adım sağa ilerler ¦ Boşluk okunduğu için makine çalışmayı sonlandırır ¦ Her bit için bir tersleme ve boşluk için bir okuma say ¦ Giriş uzunluğunu formülde yerine koy}}
> Bu, 1'e tümleyen alma işleminin Turing makinesi gerçeklemesidir (5. hafta).

## zor

? klasik
Bir işlemci 1971'de 740 kHz'de çalışıyordu. Saat frekansının da her iki yılda bir iki katına çıktığını varsayarsak 2005'te kaç GHz olması beklenirdi? Gerçekte 2005 civarında frekans artışı yaklaşık 3–4 GHz'de durmuştur; bunun nedenini açıklayınız.
= 2005 − 1971 = 34 yıl ⇒ 17 katlanma ⇒ 740 kHz · 2¹⁷ = 740 · 131.072 kHz ≈ 9,7 · 10⁷ kHz ≈ 97 GHz. Gerçekte ~3–4 GHz'de durmasının nedeni güç ve ısı duvarıdır (power wall): dinamik güç ∝ C·V²·f; frekans artışı ısıyı soğutulamayacak düzeye çıkarır. Sektör bunun yerine çok çekirdekli işlemcilere yöneldi. Puanlama: hesap 5, neden 3, çözüm 2. {{neden: İki yıl arasındaki toplam süreyi bul ¦ Geçen süreyi iki yıllık katlanma periyoduna böl ¦ Başlangıç frekansını katlanma sayısı kadar ikiyle çarpıp birimi dönüştür}}
> Transistör sayısı artmaya devam etti ama frekans artışı durdu.
