# 10. Hafta: DNA Temelli Bilgi Teknolojileri

Modern tıp ve hemşirelik, DNA'yı kesip birleştirebilen, çoğaltabilen ve okuyabilen yöntemlerle köklü biçimde değişmiştir. Hastanelerde uyguladığımız insan insülini, hepatit B aşısı, saatler içinde sonuç veren PCR testleri ve hedefe yönelik kanser ilaçları bu teknolojilerin ürünüdür. Bu hafta DNA temelli araçların çalışma ilkelerini ve hasta bakımına yansımalarını inceleyeceğiz.

---

## Rekombinant DNA Teknolojisinin İlkeleri

Eskiden diyabet hastalarına sığır veya domuz pankreasından elde edilen insülin verilirdi ve alerjik tepkiler sık görülürdü. İnsan insülin geninin bakteriye aktarılmasıyla bakteriler güvenli insan insülini üreten fabrikalara dönüştü. Farklı kaynaklardan alınan DNA parçalarının laboratuvarda kesilip birleştirilerek yeni bir molekül oluşturulmasına **rekombinant DNA teknolojisi (recombinant DNA technology)**, elde edilen moleküle ise **rekombinant DNA** denir. Bir canlının genetik yapısını bu yöntemlerle bilinçli biçimde değiştirmeye **genetik mühendisliği (genetic engineering)** adı verilir.

Bu süreç için iki temel enzim gerekir: DNA'yı kesen "moleküler makas" ve parçaları birleştiren "moleküler yapıştırıcı".

### Restriksiyon Enzimleri (Moleküler Makaslar)

Bakteriler kendilerini enfekte eden virüslere (**bakteriyofaj, bacteriophage**) karşı yabancı DNA'yı kesen **restriksiyon endonükleazları (restriction endonucleases)** üretir. Bakteri kendi DNA'sındaki tanıma dizilerine metil grubu ekleyerek (**metilasyon, methylation**) kendi genomunu kesimden korur.

Her restriksiyon enzimi genellikle 4–8 baz çiftlik özgül bir **tanıma dizisini (recognition sequence)** bulur ve fosfodiester bağlarını kırar. Tip II restriksiyon enzimlerinin tanıdığı diziler çoğunlukla **palindromik dizi (palindromic sequence)** yapısındadır; yani her iki zincir 5'→3' yönünde aynı okunur (Türkçedeki "ey edip adanada pide ye" gibi).

Örneğin *Escherichia coli* kaynaklı **EcoRI** enzimi şu 6 bazlık palindromu keser:

```
5' - G | A A T T C - 3'
3' - C T T A A | G - 5'
```

Kesim iki biçimde gerçekleşir: **yapışkan uç (sticky end)** oluşturan enzimler iki zinciri basamaklı kesip tek zincirli çıkıntı bırakır; **küt uç (blunt end)** oluşturan enzimler ise iki zinciri aynı hizadan düz keser.

| Özellik | Yapışkan Uç (Sticky End) | Küt Uç (Blunt End) |
| --- | --- | --- |
| Kesim biçimi | Basamaklı (kaydırılmış) | Düz (aynı hizadan) |
| Tek zincirli çıkıntı | Vardır (5' veya 3') | Yoktur |
| Kendiliğinden baz eşleşmesi | Hidrojen bağıyla eşleşir | Oluşmaz |
| Ligasyon verimi | Yüksek | Daha düşük |
| Örnek enzimler | EcoRI, BamHI, HindIII | EcoRV, HaeIII, SmaI |

Dört bazın eşit dağıldığı rastgele bir DNA'da n baz çiftlik bir tanıma dizisi ortalama **4ⁿ** baz çiftinde bir görülür:

- 4 bazlık dizi (ör. *HaeIII*): 4⁴ = **256** bç'de bir.
- 6 bazlık dizi (ör. *EcoRI*): 4⁶ = **4.096** bç'de bir.
- 8 bazlık dizi (ör. *NotI*): 4⁸ = **65.536** bç'de bir.

Kesim sonrası parça sayısı DNA'nın biçimine bağlıdır: **doğrusal DNA**'da k kesim noktası **k + 1** parça, **halkasal DNA (plazmit)** üzerinde k kesim noktası (k ≥ 1) **k** parça oluşturur. Düz bir ipi 2 yerden kesince 3, kapalı bir halkayı 2 yerden kesince 2 parça çıkması gibi düşünebilirsin.

### DNA Ligaz (Moleküler Yapıştırıcı)

Aynı enzimle kesilen DNA parçalarının yapışkan uçları hidrojen bağlarıyla geçici olarak tutunur. Kalıcı birleşme için **DNA ligaz (DNA ligase)** (sıkça T4 DNA ligaz), ATP enerjisiyle bir zincirin serbest **3'-OH** ucu ile komşu zincirin **5'-fosfat** ucu arasında kovalent **fosfodiester bağı (phosphodiester bond)** kurar.

**Karıştırılan Kavram Çifti: Restriksiyon enzimi / DNA ligaz.** Restriksiyon enzimi belirli palindromik dizilerdeki fosfodiester bağlarını keserken, DNA ligaz ATP kullanarak 3'-OH ve 5'-fosfat uçlarını yeni fosfodiester bağıyla birleştirir.

> 💡 **Akılda tutma:** Restriksiyon enzimi "kısıtlayan makas"tır (*restrict* = kısıtlamak). DNA ligaz ise "bağlayan yapıştırıcı"dır (Latince *ligare* = bağlamak; damar ligasyonu buradan gelir).

> ⚠️ **Sık yapılan hata:** Yapışkan uçlar hidrojen bağı kurduğu için DNA ligaza gerek olmadığını sanmak. Hidrojen bağları zayıftır; kararlı rekombinant DNA için kovalent fosfodiester bağı kuran DNA ligaz şarttır.

**Kısaca:** Rekombinant DNA teknolojisi, restriksiyon enzimlerinin palindromik dizileri kesmesine ve DNA ligazın parçaları fosfodiester bağlarıyla kalıcı olarak birleştirmesine dayanır.

---

## Klonlama Vektörleri, DNA Klonlama Basamakları ve cDNA

Bir geni incelemek veya proteinini üretmek için milyonlarca özdeş kopyasına gerek vardır. Hedef DNA'yı bir taşıyıcı araca yerleştirip canlı bir konak hücrede (çoğunlukla bakteri) çoğaltmaya **DNA klonlama (DNA cloning)**, taşıyıcı DNA molekülüne ise **klonlama vektörü (cloning vector)** denir.

### Klonlama Vektörleri ve Plazmitin Yapısı

En yaygın vektör, bakterilerde ana kromozomdan bağımsız bulunan küçük, halkasal, çift zincirli **plazmit (plasmid)** molekülüdür. Bir klonlama plazmitinde üç öğe zorunludur:

1. **Replikasyon başlangıç noktası (ori, origin of replication):** Plazmitin bakteride kendi başına eşlenmesini sağlar.
2. **Çoklu klonlama bölgesi (MCS, multiple cloning site):** Birden çok restriksiyon enziminin tek kesim noktasının bulunduğu, yabancı genin eklendiği alandır.
3. **Seçici belirteç (selectable marker):** Genellikle antibiyotik direnç genidir (ör. ampisilin direnç geni, `ampR`); plazmit alan bakterileri ayırmaya yarar.

Daha büyük DNA parçaları için kapasitesi yüksek vektörler seçilir (1 kb = 1.000 baz çifti):

| Vektör Türü | Yapısı | Kapasite | Kullanım |
| --- | --- | --- | --- |
| Plazmit | Halkasal bakteri DNA'sı | ~10–15 kb | Rutin klonlama, protein üretimi |
| Bakteriyofaj λ | Bakteri virüsü DNA'sı | ~15–20 kb | Genomik kütüphane |
| Kozmit | Plazmit + faj *cos* uçları | ~35–45 kb | Orta boyutlu gen bölgeleri |
| BAC (Bakteriyel yapay kromozom) | F-plazmit temelli | ~100–300 kb | Büyük genomik parçalar |
| YAC (Maya yapay kromozomu) | Maya kromozomu | ~200–1.000+ kb | Çok büyük DNA parçaları |

### DNA Klonlama Basamakları

1. **Kesim:** Hedef gen ve plazmit aynı restriksiyon enzimiyle (ör. EcoRI) kesilerek uyumlu yapışkan uçlar oluşturulur.
2. **Ligasyon:** Parçalar DNA ligazla birleştirilip **rekombinant plazmit** yapılır. Örneğin 4.200 bç'lik vektöre 1.800 bç'lik gen eklenirse 6.000 bç'lik rekombinant plazmit oluşur.
3. **Transformasyon (Transformation):** Plazmitler konak *E. coli* bakterisine kalsiyum klorür + kısa **ısı şoku (heat shock)** veya elektrik darbesi (**elektroporasyon, electroporation**) ile aktarılır.
4. **Seçim:** Bakteriler ampisilinli agar besi yerine ekilir; yalnızca plazmit alan bakteriler yaşar.
5. **Mavi-beyaz tarama (Blue-white screening):** Bu adım, araya gen almadan kapanan (boş) plazmitleri ayırır. MCS, beta-galaktozidaz enzimini kodlayan **lacZ** geninin içine yerleştirilir. Besi yerine renksiz **X-gal** eklenir; beta-galaktozidaz X-gal'i parçalayınca mavi renkli bir ürün oluşur. Boş plazmitte `lacZ` sağlamdır ve koloni **mavi** olur. Rekombinant plazmitte araya giren gen `lacZ`'yi bozar (**insersiyonel inaktivasyon**), enzim üretilmez ve koloni **beyaz** kalır.
6. **Çoğaltma ve İfade:** Beyaz koloniler çoğaltılır; uygun bakteri promotörü taşıyan **ifade vektörü (expression vector)** kullanılmışsa hedef protein üretilip saflaştırılır.

### cDNA (Tamamlayıcı DNA) ve DNA Kütüphaneleri

İnsan genleri kodlayıcı **ekzon (exon)** ve kodlamayan **intron (intron)** dizileri içerir. İnsan hücresi mRNA'yı işlerken intronları **RNA kırpılması (splicing)** ile çıkarır; bakterilerde ise bu mekanizma yoktur. İntronlu insan genomik DNA'sı bakteriye verilirse işlevsiz protein oluşur.

Çözüm için hedef proteini üreten dokunun olgun mRNA'sı alınır (ör. insülin için pankreas beta hücreleri). **Ters transkriptaz (reverse transcriptase)** ile mRNA'dan tek zincirli DNA sentezlenir; mRNA uzaklaştırılıp DNA polimerazla ikinci zincir tamamlanır. Bu intron içermeyen çift zincirli kopyaya **tamamlayıcı DNA (cDNA, complementary DNA)** denir. Örneğin 12.000 bç'lik bir genin 300, 450, 250 ve 500 bç'lik dört ekzonu varsa (intronlar 10.500 bç), cDNA yalnızca **1.500 bç** uzunluğundadır ve bakteride eksiksiz protein ürettirir.

Bir canlının DNA parçalarının vektörlerde saklandığı koleksiyonlara **DNA kütüphanesi (DNA library)** denir:

| Özellik | Genomik DNA Kütüphanesi | cDNA Kütüphanesi |
| --- | --- | --- |
| Başlangıç materyali | Tüm kromozomal DNA | Belirli dokunun olgun mRNA'sı |
| İntron ve promotörler | İçerir | İçermez (yalnızca ekzonlar) |
| Doku özgüllüğü | Yoktur (her dokuda aynı) | Vardır (yalnızca aktif genler) |
| Bakteride insan proteini üretimi | Uygun değildir | Uygundur |

**Karıştırılan Kavram Çifti: Genomik DNA / cDNA.** Genomik DNA intronları içeren doğal kromozom DNA'sıdır; cDNA ise olgun mRNA'dan ters transkripsiyonla elde edilen intron içermeyen kodlayıcı kopyadır.

> 💡 **Akılda tutma:** Mavi-beyaz taramada **"Beyaz = Başarılı"** kuralını unutma. cDNA'yı ise "reklamları (intronları) kesilmiş film kaydı" gibi düşün.

> ⚠️ **Sık yapılan hata:** Deri hücresinden cDNA kütüphanesi yapıp insülin genini bulabileceğini sanmak. Deri hücresinde insülin geni kapalıdır (mRNA üretilmez); insülin cDNA'sı yalnızca pankreas beta hücrelerinden elde edilir.

**Kısaca:** DNA klonlamada hedef gen ori, MCS ve seçici belirteç taşıyan plazmite yerleştirilip bakteride çoğaltılır; bakteride insan proteini üretmek için intron içermeyen cDNA kullanılır.

---

## Polimeraz Zincir Reaksiyonu (PCR) ve Türevleri

Bir boğaz sürüntüsünde yalnızca birkaç yüz virüs parçacığı bulunabilir. Bu kadar az DNA'yı canlı hücre olmadan tek tüpte saatler içinde milyarlarca kopyaya çıkaran yönteme **polimeraz zincir reaksiyonu (PCR, polymerase chain reaction)** denir. PCR, laboratuvarın "moleküler fotokopi makinesi"dir.

### PCR'nin Bileşenleri ve Üç Basamaklı Döngüsü

Bir PCR tüpünde beş bileşen bulunur:

1. **Kalıp DNA (template DNA):** Çoğaltılacak hedef bölgeyi içeren DNA.
2. **İki özgül primer:** Hedef bölgenin iki ucuna bağlanan ileri (forward) ve geri (reverse) primerler (~18–25 nükleotit). Polimerazın ihtiyaç duyduğu serbest 3'-OH ucunu sağlarlar.
3. **Dört dNTP:** dATP, dTTP, dGTP ve dCTP (yeni zincirin yapı taşları).
4. **Taq DNA polimeraz:** Sıcak su kaynağında yaşayan *Thermus aquaticus* bakterisinden elde edilen, ısıya dayanıklı enzim.
5. **Mg²⁺ içeren tampon:** Uygun pH'ı sağlar. Mg²⁺ enzimin kofaktörüdür.

Normal polimerazlar 95 °C'de denatüre olur, Taq polimeraz ise bu sıcaklığa dayanır.

Tepkime **termal döngüleyici (thermal cycler)** cihazında üç basamaklı döngüyle (genellikle 25–35 kez) tekrarlanır:

1. **Denatürasyon (Denaturation — 94–95 °C):** Bazlar arasındaki hidrojen bağları kopar; çift zincirli DNA iki tek zincire ayrılır (fosfodiester bağları sağlam kalır).
2. **Bağlanma / Tavlama (Annealing — 50–65 °C):** Sıcaklık düşer; primerler kalıp DNA'daki tamamlayıcı dizilere hidrojen bağlarıyla tutunur.
3. **Uzama (Extension — ~72 °C):** Taq polimeraz, primerlerin 3'-OH ucundan başlayarak **5'→3' yönünde** yeni tamamlayıcı zincirleri sentezler.

### Üstel Çoğalma ve Kopya Sayısı Hesabı

Her döngüde hedef DNA ikiye katlanır. Başlangıçta N₀ çift zincirli kalıp varsa n döngü sonunda ideal (%100 verimli) toplam kopya sayısı şöyledir:

**N = N₀ × 2ⁿ** {{neden: -}}

*(Yalnızca hedef uzunluğundaki tam çift zincirli parçalar ilk kez 3. döngüde oluşur; 20–30 döngü sonunda erken fazlalıklı kopyalar ihmal edilecek kadar az olduğundan N = N₀ × 2ⁿ kullanılır.)*

- **Çözümlü Örnek 1:** N₀ = 1 kopya DNA için 20 döngüde N = 1 × 2²⁰ = **1.048.576** kopya (~1 milyon), 30 döngüde N = 1 × 2³⁰ = **1.073.741.824** kopya (>1 milyar) oluşur.
- **Çözümlü Örnek 2:** N₀ = 10 kopya DNA için 10 döngüde N = 10 × 2¹⁰ = 10 × 1.024 = **10.240** kopya elde edilir.

### Ters Transkripsiyon PCR (RT-PCR) ve Gerçek Zamanlı PCR (qPCR)

Standart PCR yalnızca DNA'yı çoğaltır. SARS-CoV-2, HIV, hepatit C gibi **RNA virüsleri** ya da hücresel **mRNA** için iki türev kullanılır:

- **Ters transkripsiyon PCR (RT-PCR):** Önce **ters transkriptaz** ile RNA'dan **cDNA** yapılır, ardından bu cDNA standart PCR ile çoğaltılır.
- **Gerçek zamanlı / Kantitatif PCR (qPCR):** Çift zincirli DNA'ya bağlanınca parlayan boya (**SYBR Green**) ya da hedefe özgü floresan prob (**TaqMan**) sayesinde DNA artışı her döngüde anlık ölçülür. RNA hedefleri için ikisi birleştirilerek **RT-qPCR** uygulanır.

qPCR raporundaki **Ct değeri (eşik döngüsü, cycle threshold)**, floresan sinyalin pozitif eşiği geçtiği döngü sayısıdır. Örnekte başlangıç DNA/RNA yükü ne kadar **fazlaysa** eşiğe o kadar **erken (düşük Ct)** ulaşılır; yani **Ct değeri ile viral yük ters orantılıdır**. Bu ilişki doğrusal değil logaritmiktir: Ct 1 döngü azaldığında yük yaklaşık 2 katına çıkar. %100 verimde ΔCt döngü farkı **2^(ΔCt)** kat miktar farkı verir.

- **Çözümlü Örnek 3:** RT-qPCR'de (%100 verim) Hasta A'nın Ct = 22, Hasta B'nin Ct = 25 bulunmuştur. Ct'si küçük olan **Hasta A'nın viral yükü daha yüksektir**. Fark ΔCt = 25 − 22 = 3 olduğundan Hasta A'da 2³ = **8 kat** daha fazla viral RNA vardır.

| Özellik | Klasik PCR | RT-PCR | qPCR / RT-qPCR |
| --- | --- | --- | --- |
| Başlangıç kalıbı | DNA | RNA (önce cDNA olur) | DNA (qPCR) / RNA (RT-qPCR) |
| Ölçüm zamanı | İşlem bitiminde (jelde) | İşlem bitiminde (jelde) | Her döngüde anlık (floresan) |
| Bilgi türü | Nitel (var / yok) | Nitel (var / yok) | Nicel (viral yük, Ct) |

**Karıştırılan Kavram Çifti: RT-PCR / qPCR.** RT-PCR'deki "RT" ters transkripsiyonu (RNA→cDNA) gösterir; gerçek zamanlı nicel ölçüm **qPCR**'dir; ikisi birlikte **RT-qPCR** adını alır.

> 💡 **Akılda tutma:** Sıcaklıklar: **95 °C = Ayır**, **55–60 °C = Tutun**, **72 °C = Yaz**. Ct için kural: **"Küçük Ct = Çok kopya."**

> ⚠️ **Sık yapılan hata:** Düşük Ct değerini düşük viral yük sanmak; oysa düşük Ct (ör. 18) yüksek viral yüktür. Ayrıca PCR aşırı duyarlı olduğundan steril olmayan örnek alımı kolayca **yalancı pozitif** sonuç verir.

**Kısaca:** PCR, denatürasyon, bağlanma ve uzamayı Taq polimerazla tekrarlayarak DNA'yı N = N₀ × 2ⁿ kuralıyla çoğaltır; RT-PCR RNA'yı cDNA'ya çevirir, qPCR ise Ct üzerinden nicel ölçüm yapar.

---

## Jel Elektroforezi ve Blotlama Teknikleri

PCR ürününün boyutunu görmek veya binlerce molekül arasından tek bir geni, RNA'yı ya da proteini ayırt etmek için jel elektroforezi ve blotlama kullanılır.

### Agaroz Jel Elektroforezi

**Agaroz jel elektroforezi (agarose gel electrophoresis)**, DNA parçalarını elektrik alanında uzunluklarına göre ayırır. DNA'nın fosfat grupları nötr/hafif bazik pH'ta **negatif (−) yüklüdür**:

1. **Yükleme:** Gözenekli agaroz jelin negatif uç (**katot, −**) kuyucuklarına DNA örnekleri ve bilinen uzunluklarda standart bantlar içeren **DNA merdiveni (DNA ladder)** yüklenir.
2. **Göç ve ayrılma:** Elektrik akımı verilince DNA katottan (−) **anoda (+)** göç eder. **Küçük parçalar** jel gözeneklerinden hızlı geçip anoda yakın (alta), **büyük parçalar** yavaş ilerleyip kuyucuğa yakın (üste) kalır.
3. **Görselleştirme:** Floresan boyalarla (ör. **etidyum bromür** veya daha güvenli **SYBR Safe**) UV/mavi ışık altında bantlar görülür ve DNA merdiveniyle boyutları okunur.

- **Çözümlü Örnek 4:** 6.000 bç'lik halkasal plazmit 1.000, 2.500 ve 5.000. bç'den kesilirse **3 parça** çıkar: 2.500 − 1.000 = **1.500 bç**, 5.000 − 2.500 = **2.500 bç** ve (6.000 − 5.000) + 1.000 = **2.000 bç**. Kuyucuktan anoda doğru bant sırası: **2.500 → 2.000 → 1.500 bç**.

### Blotlama Teknikleri (Southern, Northern ve Western Blot)

**Blotlama (blotting)**, jelde ayrılan moleküllerin **nitroselüloz veya naylon membrana** aktarılıp özgül işaretli bir yakalayıcıyla saptanmasıdır:

1. **Southern blot (DNA):** Mucidi Edwin Southern'ın adını taşır. Kesilip jelde ayrılan DNA denatüre edilerek membrana aktarılır ve işaretli tamamlayıcı **nükleik asit probu (probe)** ile **hibridizasyon (hybridization)** yapılır. Gen delesyonları ve **RFLP (restriksiyon parçası uzunluk polimorfizmi)** analizinde kullanılır.
2. **Northern blot (RNA):** İzole edilen **mRNA** jelde ayrılıp membrana aktarılır ve işaretli nükleik asit probuyla hibridize edilir. Bir genin belirli dokudaki ifade (transkripsiyon) düzeyini gösterir.
3. **Western blot / İmmünoblot (Protein):** Proteinler **SDS-PAGE** (sodyum dodesil sülfat–poliakrilamid jel elektroforezi) ile molekül kütlesine göre ayrılıp membrana aktarılır. Nükleik asit probu yerine hedef proteine özgü **birincil antikor** ve işaretli **ikincil antikor** kullanılır. Protein varlığını kanıtlamak ve bazı enfeksiyonları doğrulamak (ör. Lyme hastalığı) için kullanılır. HIV tanısında eskiden doğrulama testiydi. Güncel algoritmalarda bu görevi **HIV-1/HIV-2 ayırt edici antikor testleri** ve gerektiğinde **HIV RNA testi** üstlenmiştir.

| Özellik | Southern Blot | Northern Blot | Western Blot |
| --- | --- | --- | --- |
| Hedef molekül | DNA | RNA (mRNA) | Protein |
| Ayırma jeli | Agaroz jel | Denatüre edici agaroz jel | SDS-PAGE |
| Tanıma aracı | İşaretli DNA/RNA probu | İşaretli DNA/RNA probu | Özgül antikor |
| Mekanizma | Hibridizasyon | Hibridizasyon | Antijen-antikor bağlanması |

> 💡 **Akılda tutma:** **SNOW DROP** kısaltması: **S**outhern → **D**NA, **N**orthern → **R**NA, **O** → **O** (boş), **W**estern → **P**rotein. Jel için kural: **"Küçük koşar, büyük kalır."**

> ⚠️ **Sık yapılan hata:** Üç blotlamanın da hibridizasyonla çalıştığını sanmak. Southern ve Northern nükleik asit probu kullanırken, **Western blot protein hedefler ve antikor kullanır**.

**Kısaca:** Agaroz jelde negatif yüklü DNA anoda göç eder ve küçük parçalar hızlı ilerler; Southern DNA'yı, Northern RNA'yı probla, Western proteini antikorla saptar.

---

## DNA Dizileme ve Genom Düzenleme (CRISPR-Cas9)

Bir hastada kalıtsal meme kanseri riski oluşturan *BRCA1* mutasyonunu kesinleştirmek için DNA harf harf okunur (**DNA dizileme**); hatalı geni hücre içinde düzeltmek içinse **CRISPR-Cas9** kullanılır.

### DNA Dizileme: Sanger Yöntemi ve Yeni Nesil Dizileme (NGS)

**Sanger (dideoksi / zincir sonlandırma) dizileme:** Tepkimeye kalıp DNA, primer, DNA polimeraz ve normal dNTP'lerin yanında az miktarda **dideoksiribonükleozit trifosfat (ddNTP)** eklenir. **ddNTP'de hem 2' hem 3' karbonunda –OH grubu yoktur.** Polimeraz zincire bir ddNTP eklediğinde serbest 3'-OH kalmadığı için yeni fosfodiester bağı kurulamaz ve sentez durur (**zincir sonlanması**). Dört ddNTP farklı floresan boyalarla işaretlenir; oluşan parçalar **kapiler elektroforez (capillary electrophoresis)** ile tek baz farkla ayrılır ve lazerin okuduğu renkli **kromatogramdan** dizi çıkarılır. Yaklaşık 700–1.000 bazlık tek gen okuması ve mutasyon doğrulamada altın standarttır.

**Yeni nesil dizileme (NGS, next-generation sequencing):** Milyonlarca kısa DNA parçasını aynı anda okuyan **kitlesel paralel dizileme (massively parallel sequencing)** yöntemidir. Günler içinde protein kodlayan tüm bölgeler (**tüm ekzom dizileme — WES**) veya tüm genom (**tüm genom dizileme — WGS**) düşük maliyetle taranır; kanser gen panelleri ve nadir hastalık tanısında kullanılır.

| Özellik | Sanger Dizileme | Yeni Nesil Dizileme (NGS) |
| --- | --- | --- |
| Temel ilke | ddNTP ile zincir sonlandırma | Kitlesel paralel dizileme |
| Verim | Tek / az sayıda parça | Milyonlarca parça aynı anda |
| Baz başına maliyet | Görece yüksek | Çok düşük |
| Klinik kullanım | Tek mutasyon doğrulama | Kanser panelleri, WES / WGS |

### Genom Düzenleme: CRISPR-Cas9

**CRISPR-Cas9**, bakterilerin virüslere karşı doğal bağışıklık sisteminden uyarlanan hedefli bir **genom düzenleme (genome editing)** aracıdır:

1. **Rehber RNA (gRNA / sgRNA):** Hedef DNA'ya tamamlayıcı ~20 nükleotitlik dizisiyle adresi baz eşleşmesiyle bulur.
2. **Cas9 endonükleazı:** Hedefin hemen yanında kısa bir **PAM dizisi** (protospacer adjacent motif; Cas9'un kesim yapabilmek için tanıması gereken komşu dizi, ör. `5'-NGG-3'`) varsa DNA'nın her iki zincirini keserek **çift zincir kırığı (DSB)** açar.

Hücre kırığı iki onarım yoluyla kapatır:

- **Homolog olmayan uç birleştirme (NHEJ):** Kalıpsız, hızlı ama hataya açıktır; küçük ekleme/silmeler (**indel**) bırakarak hedef geni susturur (**gen nakavtı / knockout**).
- **Homolojiye dayalı onarım (HDR):** Ortama doğru **kalıp DNA (donor template)** verildiğinde kırığı hatasız onarır ve mutasyonu kesin düzeltir.

Etik açıdan iki tür düzenleme kesin biçimde birbirinden ayrılır:

- **Somatik hücre düzenlemesi:** Yalnızca tedavi edilen bireyi etkiler. Orak hücre hastalığı ve beta-talasemi için onaylanan ilk CRISPR tedavisi (exa-cel) bu gruptadır. Bu tedavi hatalı beta-globin genini düzeltmez. Bunun yerine NHEJ ile, fetal hemoglobini baskılayan *BCL11A* geninin düzenleyici bölgesini bozar ve fetal hemoglobin üretimini yeniden başlatır.
- **Eşey hattı düzenlemesi (germline editing):** Embriyo veya gamet düzeyinde yapılır ve gelecek nesillere geçer. Güvenlik ve etik gerekçelerle klinik uygulaması kabul edilmez; birçok ülkede yasayla yasaktır.

**Karıştırılan Kavram Çifti: NHEJ / HDR.** NHEJ kalıpsız ve hataya açık onarımla geni sustururken, HDR verilen kalıp DNA ile diziyi kesin düzeltir.

> 💡 **Akılda tutma:** Sanger'daki **ddNTP** arkasında kancası (3'-OH) olmayan "son tren vagonu"dur. CRISPR'da **gRNA navigasyon**, **Cas9 makas**tır.

> ⚠️ **Sık yapılan hata:** CRISPR-Cas9'un yalnızca hedeflenen noktayı kestiğini sanmak. Benzer dizilerde **hedef dışı kesim (off-target etki)** oluşabileceğinden klinik güvenlilik taraması zorunludur.

**Kısaca:** Sanger dizileme 3'-OH içermeyen ddNTP'lerle zincir sonlandırmasına, NGS paralel okumaya dayanır; CRISPR-Cas9 gRNA ve Cas9 ile çift zincir kırığı açıp NHEJ veya HDR ile genomu düzenler.

---

## Tıpta Uygulamalar ve Hemşirelik Yaklaşımı

DNA teknolojileri doğrudan hasta başındaki ilaçlara, aşılara, tanı testlerine ve hemşirelik bakımına yansır.

### Başlıca Tıbbi Uygulamalar

- **Rekombinant ilaçlar:** **Rekombinant insan insülini** (1982'de onaylanan ilk rekombinant insan ilacı; hayvan insülinine bağlı alerjileri azalttı), **eritropoetin (EPO)** (kronik böbrek hastalığında anemi), **büyüme hormonu (somatropin)**, **pıhtılaşma faktörleri (Faktör VIII ve IX)** (hemofilide kan kaynaklı enfeksiyon riskini önler), **doku plazminojen aktivatörü (tPA / alteplaz)** ve **monoklonal antikorlar (mAb)**.
- **Rekombinant ve mRNA aşıları:** **Hepatit B aşısı** (maya hücrelerinde üretilen rekombinant HBsAg) ve **HPV aşısı** canlı virüs içermeyen alt birim aşılarıdır. **mRNA aşıları** koruyucu **lipit nanopartikül (LNP)** içinde antijen mRNA'sı taşır; sitoplazmada ribozomlar antijeni üretir ve bağışıklık gelişir. mRNA çekirdeğe girmez, insan DNA'sına eklenmez ve hızla parçalanır.
- **Moleküler tanı ve farmakogenomik:** Tüberküloz (*M. tuberculosis*) ve ilaç direnci PCR'ı, HIV/HBV/HCV qPCR viral yük takibi, lösemide *BCR-ABL* izlemi ve kalıtsal kanser panelleri. **Farmakogenomik (pharmacogenomics)** bireyin ilaç metabolizması genlerine göre en uygun ilaç ve dozu seçer.
- **Adli tıp (STR analizi):** **Kısa ardışık tekrarlar (STR, short tandem repeats)**, genomun çoğunlukla kodlamayan bölgelerinde 2–6 bazlık dizilerin art arda tekrarlanmasıyla oluşur. Birden çok STR bölgesindeki tekrar sayıları birlikte değerlendirildiğinde, tek yumurta ikizleri dışında kişiye özgü bir profil elde edilir. Bu bölgeler PCR ile çoğaltılır, kapiler elektroforezle ölçülür; böylece babalık testi ve kimliklendirme yapılır.
- **Gen tedavisi:** **Ex vivo gen tedavisinde** hastanın hücreleri dışarıda genetik olarak düzenlenip geri verilir (ör. CAR-T hücre tedavisi, orak hücre kök hücre tedavisi). **In vivo gen tedavisinde** işlevsel gen zararsızlaştırılmış viral vektörle (ör. **adeno-ilişkili virüs, AAV**) doğrudan hastaya uygulanır (ör. spinal müsküler atrofi — SMA).

**Karıştırılan Kavram Çifti: Ex vivo / In vivo gen tedavisi.** Ex vivo yaklaşımda hücreler laboratuvarda değiştirilip hastaya geri verilir; in vivo yaklaşımda genetik taşıyıcı doğrudan hastanın vücuduna verilir.

### Klinik Vaka ve Hemşirelik Uygulamaları

**Vaka:** Kronik böbrek hastalığı ve tip 1 diyabeti olan 54 yaşındaki hasta ateş ve öksürükle acile başvuruyor. Evde rekombinant insülin ve haftalık EPO kullanıyor. Hekim RT-qPCR solunum virüsü paneli istiyor; hasta "DNA'mı değiştirir" korkusuyla mRNA aşısı yaptırmadığını söylüyor.

Hemşirenin başlıca sorumlulukları şunlardır:

1. **Rekombinant protein ilaç yönetimi:** İnsülin, EPO, Faktör VIII ve mAb'ler protein yapılıdır. Açılmamış ürünler **soğuk zincirde (2–8 °C)** saklanır, asla **dondurulmaz** ve sertçe **çalkalanmaz**, çünkü protein denatürasyonu ilacı etkisizleştirir. Kullanımdaki insülin kalemi, üreticinin belirttiği süre boyunca oda sıcaklığında tutulabilir. Subkutan uygulamalarda bölge rotasyonu yapılır. Monoklonal antikor infüzyonlarında alerjik tepki ve anafilaksi izlenir.
2. **Moleküler tanı örneği ve RNaz kontrolü:** PCR/RT-qPCR sürüntü veya kan örneği alınırken steril malzeme ve eldivenle dış DNA/RNA kontaminasyonu önlenir. RNA, ortamdaki **RNaz** enzimleriyle hızla parçalandığından örnek uygun taşıma besiyerine alınıp soğuk zincirle hızla gönderilir.
3. **Adli olgularda delil zinciri (chain of custody):** Biyolojik örnekler kontamine edilmeden ayrı paketlenir, kimlik-saat etiketlenir ve imza karşılığı teslim edilir.
4. **Genetik mahremiyet ve hasta eğitimi:** Genetik veriler hasta ve akrabaları için hassastır; bilgilendirilmiş onam ve gizlilik korunur.

**Öncelikli Hemşirelik Tanıları (NANDA-I) ve Girişimleri:**

- **Bilgi eksikliği (rekombinant ilaç saklama ve mRNA aşısı mekanizması hakkında):** İnsülin ve EPO'yu dondurmadan ve çalkalamadan saklama öğretilir; mRNA aşısının sitoplazmada çalışıp DNA'yı değiştirmediği açıklanır. *(Gerekçe: Doğru saklama etkinliği korur; kanıta dayalı eğitim aşı tereddüdünü azaltır.)*
- **Anksiyete (moleküler test ve biyoteknolojik tedavi kaygısı ile ilişkili):** Hastanın kaygıları dinlenir, RT-qPCR işleminin kısa sürdüğü ve sonuçların gizli kalacağı belirtilir. *(Gerekçe: Açık bilgilendirme belirsizliği azaltır.)*
- **Alerjik yanıt riski (biyoteknolojik protein ilaç uygulamasına bağlı):** İlk dozlarda döküntü, dispne ve hipotansiyon izlenir; acil müdahale donanımı hazır bulundurulur. *(Gerekçe: Protein ilaçlar aşırı duyarlılık tepkisini tetikleyebilir.)*

> ⚠️ **Sık yapılan hata:** Rekombinant protein ilaçları çalkalamak veya dondurmak (proteini denatüre eder). Ayrıca mRNA aşılarının insan DNA'sını değiştirdiği inancı yanlıştır; mRNA çekirdeğe geçmez.

**Kısaca:** DNA teknolojileri rekombinant ilaçlar, aşılar, moleküler tanı, STR analizi ve gen tedavisiyle kliniğin merkezindedir; hemşire soğuk zincir, kontaminasyon önleme, delil zinciri ve hasta eğitiminden sorumludur.

---

## Özet

- **Rekombinant DNA**, **restriksiyon enzimleri** (palindromik diziden kesen makas) ve **DNA ligaz** (ATP ile fosfodiester bağı kuran yapıştırıcı) ile oluşturulur; n bazlık dizi ortalama **4ⁿ** bç'de bir görülür. Doğrusal DNA'da k kesim **k + 1**, halkasal plazmitte **k** parça verir.
- **Klonlama plazmiti** ori, MCS ve seçici belirteç taşır; mavi-beyaz taramada rekombinant koloniler `lacZ` bozulduğu için **beyaz** görünür.
- **cDNA**, olgun mRNA'dan **ters transkriptazla** sentezlenen intron içermeyen DNA'dır; bakterilerde RNA kırpılması olmadığından insan proteini üretimi için zorunludur.
- **PCR**, denatürasyon (~95 °C), bağlanma (~50–65 °C) ve uzama (~72 °C) döngüleriyle Taq polimeraz kullanarak DNA'yı **N = N₀ × 2ⁿ** kuralıyla çoğaltır. **RT-PCR** RNA'yı cDNA'ya çevirir; **qPCR** Ct değeriyle nicel ölçüm yapar (düşük Ct = yüksek yük, kat farkı = 2^(ΔCt)).
- **Agaroz jelde** negatif yüklü DNA anoda (+) göç eder; küçük parçalar hızlı ilerler. **Blotlama (SNOW DROP):** **Southern** DNA'yı, **Northern** RNA'yı probla; **Western** proteini antikorla saptar.
- **Sanger** 3'-OH'suz **ddNTP** ile zincir sonlandırmasına, **NGS** paralel okumaya dayanır. **CRISPR-Cas9**, gRNA ve Cas9 ile çift zincir kırığı açar; kırık **NHEJ** (susturma) veya kalıplı **HDR** (düzeltme) ile onarılır.
- Klinik uygulamalar rekombinant ilaçlar, alt birim/mRNA aşıları, moleküler tanı, STR analizi ve ex vivo / in vivo gen tedavisidir.

---

## Sınavda dikkat

- **PCR kopya hesabı:** N = N₀ × 2ⁿ. 2¹⁰ = 1.024, 2²⁰ = 1.048.576 (~1 milyon), 2³⁰ = 1.073.741.824 (>1 milyar). {{neden: -}}
- **Ct ters orantısı:** Küçük Ct = yüksek viral/DNA yükü; 3 döngü fark 2³ = 8 kat, 4 döngü fark 2⁴ = 16 kat demektir.
- **Kesim ve jel kuralı:** Halkasal plazmitte k kesim = k parça; doğrusal DNA'da k + 1 parça. Jelde büyük parça kuyucuğa, küçük parça anoda (alta) yakındır.
- **SNOW DROP:** Southern = DNA (prob), Northern = RNA (prob), Western = Protein (antikor).
- **cDNA gerekçesi:** Bakterilerde intron çıkaran RNA kırpılması yoktur; bu yüzden insan proteini için cDNA kullanılır.
- **Sanger ve CRISPR:** ddNTP'de 3'-OH olmadığı için sentez durur. NHEJ hataya açık susturma, HDR kalıplı kesin düzeltmedir. Eşey hattı düzenlemesi klinikte kabul edilmez ve birçok ülkede yasayla yasaktır.
- **Hemşirelik tuzakları:** Rekombinant protein ilaçlar dondurulmaz ve çalkalanmaz; RNA (RT-qPCR) örnekleri RNaz'a karşı soğuk zincirde hızla gönderilir; mRNA aşıları DNA'yı değiştirmez.
