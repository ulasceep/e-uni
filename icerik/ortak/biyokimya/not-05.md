# Enzim Kinetiği

Enzim kinetiği, enzimle katalizlenen tepkimelerin **hızını** ve bu hızı etkileyen etkenleri inceler. Kinetik kavramlar yalnızca laboratuvar ilgi alanı değildir: bir ilacın enzimi nasıl baskıladığı, zehirlenmelerde neden belirli bir panzehir verildiği, bir hastanın ilaca neden farklı yanıt verdiği bu kavramlarla açıklanır. Bu hafta tepkime hızını etkileyen etkenleri, Michaelis-Menten eşitliğini, Km ve Vmax kavramlarını, çift ters grafiği ve enzim inhibisyonunu işliyoruz.

## 1. Tepkime hızı ve başlangıç hızı

- **Tepkime hızı (v)**: birim zamanda oluşan ürün ya da tüketilen substrat miktarıdır (ör. µmol/dakika).
- Tepkime ilerledikçe substrat azalır, ürün birikir ve geri tepkime başlar; bu nedenle hız ölçümleri tepkimenin başında, substratın çok az bir kısmı tüketilmişken yapılır. Bu hıza **başlangıç hızı (v₀)** denir.

## 2. Tepkime hızını etkileyen etkenler

### Enzim derişimi

Substrat yeterli (doygun) miktarda olduğunda tepkime hızı **enzim derişimiyle doğru orantılı** olarak artar. Enzim miktarını iki katına çıkarmak hızı iki katına çıkarır.

### Substrat derişimi

Enzim derişimi sabitken substrat derişimi artırıldığında:

- **Düşük [S]**: hız substrat derişimiyle **hemen hemen doğru orantılı** artar (birinci derece kinetiğe yakın).
- **Yüksek [S]**: enzim moleküllerinin aktif bölgelerinin hepsi dolar (**doygunluk**), hız artık substrata bağlı olmaz ve en yüksek değerine, **Vmax**'a yaklaşır (sıfırıncı derece kinetik).
- Grafik (v₀'a karşı [S]) **hiperbolik** bir eğridir.

> 💡 Benzetme: Bir gişede çalışan memurlar enzim, sıradaki müşteriler substrattır. Müşteri azken her yeni müşteri hemen hizmet alır (hız artar). Tüm gişeler doluyken yeni gelen müşteriler beklemek zorundadır; hizmet hızı en yüksek değerinde sabitlenir.

### Sıcaklık

- Sıcaklık arttıkça moleküllerin kinetik enerjisi ve çarpışma sıklığı artar; tepkime hızı belli bir noktaya kadar yükselir.
- Belli bir sıcaklığın üzerinde enzimin üç boyutlu yapısı bozulur (**denatürasyon**) ve hız hızla düşer.
- Hızın en yüksek olduğu sıcaklığa **optimum sıcaklık** denir. İnsan enzimlerinin çoğu için bu değer vücut sıcaklığına yakındır. Grafik çan biçimine benzer ancak yüksek sıcaklık tarafında daha dik düşer.

> 💡 Hipotermide enzim tepkimeleri yavaşlar; metabolizma ve ilaç yıkımı azalır. Çok yüksek ateş ise enzimlerin ve diğer proteinlerin yapısını bozabilir.

### pH

- Her enzimin en etkin çalıştığı bir **optimum pH**'ı vardır. pH değişince aktif bölgedeki ve yapıyı koruyan yan zincirlerin yükü değişir; substrat bağlanması ve kataliz bozulur. Aşırı pH denatürasyona yol açar.

| Enzim | Çalıştığı ortam | Yaklaşık optimum pH |
|---|---|---|
| Pepsin | Mide | Yaklaşık 2 (asidik) |
| Tükürük amilazı | Ağız | Nötre yakın |
| Tripsin | İnce bağırsak | Yaklaşık 8 (hafif bazik) |
| Alkalen fosfataz | Çeşitli dokular | Bazik |
| Lizozomal enzimler (asit hidrolazlar) | Lizozom içi | Yaklaşık 5 (asidik) |

> 💡 Lizozomal enzimlerin asidik pH'ta çalışması bir güvenlik önlemidir: lizozom zarı yırtılıp enzimler nötr pH'taki sitozole kaçarsa etkinlikleri belirgin azalır.

## 3. Michaelis-Menten eşitliği

Michaelis ve Menten, enzim tepkimesini iki basamakla modellemiştir:

**E + S ⇌ ES → E + P**

Birinci basamakta enzim ile substrat hızla ve geri dönüşümlü olarak ES kompleksini oluşturur (hız sabitleri k₁ ve k₋₁). İkinci basamakta ES kompleksi ürüne dönüşür ve enzim serbest kalır (hız sabiti k₂). Hızı sınırlayan basamak genellikle ikinci basamaktır.

**Michaelis-Menten eşitliği**:

**v₀ = Vmax · [S] / (Km + [S])**

Eşitliğin geçerli olduğu temel varsayımlar: başlangıç hızı ölçülür (ürün birikimi ve geri tepkime ihmal edilir); substrat derişimi enzim derişiminden çok büyüktür; ES kompleksinin derişimi kısa sürede sabitlenir (kararlı durum).

### Km (Michaelis sabiti)

- **Km, tepkime hızının Vmax'ın yarısına ulaştığı substrat derişimidir.** Birimi derişim birimidir (ör. mM).
  - Eşitlikte [S] = Km yazılırsa: v₀ = Vmax · Km / (2 Km) = **Vmax / 2**.
- Km = (k₋₁ + k₂) / k₁ olarak tanımlanır. k₂, k₋₁'e göre çok küçük olduğunda Km yaklaşık olarak ES kompleksinin ayrışma sabitine eşittir ve **enzimin substrata ilgisinin ters ölçüsü** olarak yorumlanabilir:
  - **Düşük Km**: az substratla yarı doygunluğa ulaşılır → **substrata ilgi yüksek**.
  - **Yüksek Km**: yarı doygunluk için çok substrat gerekir → **substrata ilgi düşük**.
- Km enzim derişimine bağlı değildir; enzime, substrata ve ortam koşullarına (sıcaklık, pH) özgüdür.

### Vmax (en yüksek hız)

- Enzimin tüm aktif bölgeleri substratla dolu olduğunda ulaşılan en yüksek hızdır.
- **Vmax = kcat · [E]toplam**; yani enzim derişimiyle doğru orantılıdır.

### Michaelis-Menten eşitliğiyle çözümlü örnekler

Bir enzim için Vmax = 100 µmol/dk ve Km = 2 mM olsun.

| [S] | [S]'nin Km cinsinden değeri | v₀ = 100 · [S]/(2 + [S]) | Vmax'ın yüzdesi |
|---|---|---|---|
| 2 mM | 1 Km | 100 · 2/4 = **50** | %50 |
| 6 mM | 3 Km | 100 · 6/8 = **75** | %75 |
| 8 mM | 4 Km | 100 · 8/10 = **80** | %80 |
| 18 mM | 9 Km | 100 · 18/20 = **90** | %90 |

> 💡 Hızlı kural: [S] = Km → %50; [S] = 3 Km → %75; [S] = 4 Km → %80; [S] = 9 Km → %90. Formül: kesir = [S]/(Km + [S]).

> ⚠️ Vmax'ın %90'ına ulaşmak için substrat derişimini Km'nin iki katına çıkarmak yetmez; [S] = 2 Km iken hız Vmax'ın yalnızca 2/3'üdür (yaklaşık %67). Hiperbolik eğride doygunluğa yaklaşmak giderek daha fazla substrat gerektirir.

### Klinik örnek: heksokinaz ve glukokinaz

Glukozu fosforilleyen iki izoenzim Km değerleri bakımından çok farklıdır:

| Özellik | Heksokinaz (çoğu doku, ör. beyin, kas) | Glukokinaz (karaciğer, pankreas β-hücresi) |
|---|---|---|
| Glukoz için Km | Çok düşük (0,1 mM civarı veya altı) | Yüksek (yaklaşık 10 mM) |
| Normal kan glukozunda (yaklaşık 5 mM) | Neredeyse doymuş, hep çalışır | Kan glukozu yükseldikçe hızı artar |
| Ürünüyle (glukoz-6-fosfat) baskılanma | Baskılanır | Baskılanmaz |
| İşlevsel anlamı | Kan glukozu düşükken bile beyin glukoz kullanabilir | Karaciğer, glukozu ancak bol olduğunda (yemek sonrası) tutar; β-hücresi glukoz düzeyini "algılar" |

Bu örnek, Km değerinin fizyolojide nasıl anlam kazandığını gösterir.

### Allosterik enzimler Michaelis-Menten kinetiğine uymaz

Birden çok alt birimli allosterik enzimlerde bir aktif bölgeye substrat bağlanması diğer alt birimlerin substrata ilgisini değiştirebilir. Bu enzimlerin hız-substrat eğrisi hiperbolik değil **sigmoidaldir** (hemoglobinin oksijen bağlama eğrisine benzer). Yarı en yüksek hızı veren substrat derişimi için Km yerine **K₀,₅** simgesi kullanılır. Sigmoidal eğrinin dik bölümünde substrat derişimindeki küçük bir değişiklik hızda büyük değişikliğe yol açar; bu da allosterik enzimleri metabolik yolların "ayar düğmesi" yapar. Allosterik aktivatörler eğriyi sola (daha düşük K₀,₅), inhibitörler sağa kaydırır.

### Klinik uygulama: doygunluk ve ilaç atılımı

İlaçları yıkan enzimler de Michaelis-Menten kinetiğine uyar. İlaç derişimi enzimin Km'sinden çok düşükken yıkım hızı ilaç derişimiyle orantılıdır (birinci derece kinetik): her birim zamanda ilacın sabit bir **oranı** atılır. Bazı ilaç ve maddelerde (ör. **fenitoin** ve olağan derişimlerdeki **etanol**) yıkım enzimleri tedavi edici ya da sık karşılaşılan derişimlerde **doymaya** yaklaşır; bu durumda birim zamanda sabit bir **miktar** atılır (sıfırıncı derece kinetiğe yakın). Doymuş bir enzim sistemi daha hızlı çalışamayacağından, dozdaki küçük bir artış kan düzeyinde orantısız büyük bir yükselmeye ve toksisiteye yol açabilir. Bu nedenle bu tür ilaçlarda doz değişikliklerinden sonra hastanın yan etkiler bakımından izlenmesi ve hekimin istemine göre kan düzeyi ölçümleri önemlidir.

## 4. Dönüşüm sayısı ve katalitik etkinlik

- **kcat (dönüşüm sayısı, turnover number)**: bir enzim molekülünün (aktif bölgenin) **birim zamanda** (genellikle saniyede), enzim doymuşken ürüne dönüştürdüğü substrat molekülü sayısıdır. **kcat = Vmax / [E]toplam**.
  - Örnek: [E] = 0,003 µmol, Vmax = 0,6 µmol/s ise kcat = 0,6 / 0,003 = **200 s⁻¹**: her enzim molekülü saniyede 200 substrat molekülünü dönüştürür.
  - Bazı enzimlerin kcat değeri çok yüksektir: karbonik anhidraz saniyede yüz binlerce, katalaz on milyonlarca molekül dönüştürebilir.
- **kcat/Km (özgüllük sabiti, katalitik etkinlik)**: enzimin düşük substrat derişiminde ne kadar etkin çalıştığını gösterir; farklı enzimleri veya bir enzimin farklı substratlarını karşılaştırmada kullanılır. Bu değerin üst sınırı, substratın enzime difüzyonla ulaşma hızıyla belirlenir; bu sınıra yaklaşmış enzimlere "katalitik olarak kusursuza yakın" enzimler denir.

## 5. Lineweaver-Burk (çift ters) grafiği

Michaelis-Menten eğrisi hiperbolik olduğu için grafikten Vmax'ı doğru okumak zordur (eğri Vmax'a ancak çok yüksek [S]'de yaklaşır). Eşitliğin iki yanının tersi alınarak doğrusal bir biçim elde edilir:

**1/v₀ = (Km / Vmax) · (1/[S]) + 1/Vmax**

1/v₀ değerleri 1/[S] değerlerine karşı çizildiğinde bir doğru elde edilir:

| Grafik öğesi | Değer |
|---|---|
| y eksenini kestiği nokta | **1/Vmax** |
| x eksenini kestiği nokta | **−1/Km** |
| Eğim | **Km / Vmax** |

**Çözümlü örnek**: Bir enzim için çift ters grafiğinde doğru y eksenini 0,02 dk/µmol'de, x eksenini −0,25 mM⁻¹'de kesiyor. Vmax = 1/0,02 = **50 µmol/dk**; Km = 1/0,25 = **4 mM**. {{neden: y ekseni kesişiminin çarpmaya göre tersini alarak Vmax değerini bul ¦ x ekseni kesişiminin eksi tersini alarak Km değerini bul}}

> ⚠️ x ekseninin kesildiği nokta **negatiftir** (−1/Km). Km'yi bulurken işaret dikkate alınmaz: Km = 1/|kesişim|.

## 6. Enzim inhibisyonu

Enzimin etkinliğini azaltan maddelere **inhibitör** denir. İlaçların büyük bölümü ve birçok zehir enzim inhibitörü olarak etki eder.

### a) Geri dönüşümlü inhibisyon

İnhibitör enzime **kovalent olmayan** bağlarla bağlanır; ortamdan uzaklaştırılınca enzim etkinliği geri gelir.

**Yarışmalı (kompetitif) inhibisyon**
- İnhibitör yapıca **substrata benzer** ve **aktif bölgeye** bağlanmak için substratla yarışır. Enzim aynı anda ya substratı ya inhibitörü bağlar.
- **Km artar** (görünür Km; aynı hıza ulaşmak için daha fazla substrat gerekir), **Vmax değişmez**.
- **Yüksek substrat derişimi inhibisyonu yenebilir.**
- Çift ters grafikte doğrular **y ekseninde kesişir** (1/Vmax aynı).
- Görünür Km: Km(görünür) = Km · (1 + [I]/Ki). Örnek: Km = 2 mM, [I] = 10 µM, Ki = 5 µM ise Km(görünür) = 2 · (1 + 2) = **6 mM**. Bu durumda [S] = 2 mM'de hız, inhibitörsüz Vmax/2 yerine Vmax · 2/(6 + 2) = **Vmax/4**'e düşer.

**Yarışmasız (nonkompetitif) inhibisyon**
- İnhibitör **aktif bölgeden farklı bir yere** bağlanır; enzime ve enzim-substrat kompleksine eşit ilgiyle bağlanabilir.
- **Vmax azalır**, **Km değişmez** (saf yarışmasız inhibisyonda).
- Substrat derişimini artırmak inhibisyonu **yenemez**, çünkü inhibitör substratla aynı yer için yarışmaz.
- Çift ters grafikte doğrular **x ekseninde kesişir** (−1/Km aynı).

**Unkompetitif (yarı yarışmalı) inhibisyon**
- İnhibitör yalnızca **enzim-substrat kompleksine (ES)** bağlanır.
- **Hem Vmax hem Km aynı oranda azalır**.
- Çift ters grafikte doğrular **birbirine paraleldir** (eğim Km/Vmax değişmez).

**Karışık inhibisyon**: inhibitör hem serbest enzime hem ES kompleksine, farklı ilgilerle bağlanır; Vmax azalır, Km artabilir veya azalabilir. Saf yarışmasız inhibisyon karışık inhibisyonun özel bir durumudur.

| İnhibisyon türü | Bağlandığı yer | Km | Vmax | Yüksek [S] ile yenilebilir mi? | Çift ters grafikte |
|---|---|---|---|---|---|
| **Yarışmalı** | Serbest enzimin aktif bölgesi | ↑ | Değişmez | **Evet** | y ekseninde kesişir |
| **Yarışmasız (saf)** | Aktif bölge dışı; E ve ES | Değişmez | ↓ | Hayır | x ekseninde kesişir |
| **Unkompetitif** | Yalnızca ES kompleksi | ↓ | ↓ | Hayır | Paralel doğrular |

> 💡 Akılda tutma: **Yarışmalı → "Km yükselir, Vmax yerinde kalır"**; substrat yarışı kazanabilir. **Yarışmasız → "Vmax düşer, Km yerinde kalır"**; enzim sayısı azalmış gibi davranır.

### b) Geri dönüşümsüz inhibisyon

İnhibitör enzime **kovalent olarak** bağlanır veya onu kalıcı olarak değiştirir; etkinlik ancak **yeni enzim sentezlendiğinde** geri gelir.

| İnhibitör | Hedef enzim | Sonuç |
|---|---|---|
| **Organofosfatlar** (bazı tarım ilaçları, sinir gazları) | Asetilkolinesterazın aktif bölgesindeki serin | Asetilkolin birikir; kolinerjik kriz |
| **Aspirin (asetilsalisilik asit)** | Siklooksijenaz (COX); serini asetiller | Prostaglandin ve tromboksan sentezi azalır; trombosit üzerindeki etkisi trombositin ömrü boyunca sürer |
| **Penisilin** | Bakterinin hücre duvarı sentezindeki transpeptidaz | Hücre duvarı oluşamaz |
| **5-florourasil** (kanser ilacı) | Timidilat sentaz ("intihar inhibitörü": enzim kendi katalizi sırasında inhibitörü etkin biçime çevirir ve onunla kalıcı bağlanır) | DNA sentezi için timin yapılamaz |
| **Kurşun** | Hem sentezindeki enzimler (–SH gruplarına bağlanır) | Hem sentezi bozulur, anemi |

> 💡 Aspirin trombositlerde COX'u kalıcı olarak baskılar; çekirdeği olmayan trombosit yeni enzim yapamaz. Bu nedenle etkisi, yeni trombositler oluşana kadar (trombosit ömrü yaklaşık 7-10 gün) sürer. Ameliyat öncesi aspirin kullanımının sorgulanmasının nedeni budur.

## 7. Enzim inhibitörü ilaçlar

| İlaç | Hedef enzim | İnhibisyon türü / mekanizma | Kullanım |
|---|---|---|---|
| **Statinler** (atorvastatin vb.) | HMG-KoA redüktaz | Yarışmalı | Kolesterol sentezini azaltma |
| **Metotreksat** | Dihidrofolat redüktaz | Yarışmalı (folata benzer) | Bazı kanserler, romatoid artrit |
| **ACE inhibitörleri** (kaptopril, enalapril) | Anjiyotensin dönüştürücü enzim | Yarışmalı | Hipertansiyon, kalp yetmezliği |
| **Sülfonamidler** | Bakteride dihidropteroat sentaz | Yarışmalı (PABA'ya benzer) | Antibakteriyel |
| **Allopurinol** | Ksantin oksidaz | Hipoksantine benzer; metaboliti enzime çok sıkı bağlanır | Gut, ürik asit düşürme |
| **Etanol / fomepizol** | Alkol dehidrogenaz | Yarışmalı | Metanol ve etilen glikol zehirlenmesinde toksik metabolit oluşumunu önleme |
| **Neostigmin** | Asetilkolinesteraz | Geri dönüşümlü | Miyastenia gravis, kas gevşeticinin etkisini geri çevirme |

**Metanol zehirlenmesi örneği**: Metanol alkol dehidrogenaz ile formaldehite, sonra formik aside dönüşür; formik asit metabolik asidoz ve görme sinirinde hasar yapar. Fomepizol veya etanol, alkol dehidrogenazın aktif bölgesi için metanolle yarışır; metanol toksik ürünlere dönüşmeden böbrek ve gerekirse hemodiyalizle atılır. Bu, yarışmalı inhibisyonun yüksek inhibitör derişimiyle substratın "yarışı kaybetmesi" esasına dayanan klinik bir uygulamasıdır.

## 8. Klinik bağlantı ve hemşirelik açısından önemi

### Vaka: Organofosfat zehirlenmesi

Tarlada ilaçlama yapan 40 yaşında bir çiftçi; terleme, aşırı tükürük salgısı, kusma, ishal, gözbebeklerinde küçülme (miyozis), bradikardi, solunum yollarında salgı artışı ve kas seğirmeleriyle getiriliyor.

- Organofosfatlar asetilkolinesterazı geri dönüşümsüz biçimde baskılar; sinapslarda asetilkolin yıkılamaz ve birikir. Muskarinik (salgı artışı, miyozis, bradikardi, bronkore) ve nikotinik (kas seğirmesi, güçsüzlük) bulgular ortaya çıkar.
- Tedavide **atropin** muskarinik reseptörleri bloke ederek salgıları ve bradikardiyi azaltır; **pralidoksim** gibi oksimler, enzime bağlı fosfat grubunu ayırarak enzimi yeniden etkinleştirmeye çalışır. Fosfat-enzim bağı zamanla daha da kararlı hâle geldiğinden ("yaşlanma") oksimlerin erken verilmesi önemlidir.
- Olası hemşirelik tanıları (NANDA-I): **Etkisiz Hava Yolu Temizliği** (bronşiyal salgı artışı); **Bozulmuş Gaz Değişimi**; **Sıvı Volüm Eksikliği Riski** (kusma, ishal, terleme).
- Girişimler ve gerekçeleri:
  - Hava yolunun açık tutulması, gerektiğinde aspirasyon ve istemle oksijen: salgı artışı ve solunum kası güçsüzlüğü solunum yetmezliğine yol açabilir.
  - Dekontaminasyon: kirli giysilerin çıkarılması ve derinin su ve sabunla yıkanması; bu sırada personel **eldiven ve koruyucu ekipman** kullanmalıdır (madde deriden emilir).
  - İstem edilen atropin ve oksim tedavisinin uygulanması; kalp hızı, solunum salgıları, gözbebekleri ve bilinç düzeyinin yakından izlenmesi.
  - Hastanın ve ailenin tarım ilacı kullanımında koruyucu önlemler konusunda eğitilmesi.

### Hasta eğitimi: aspirin ve cerrahi

Planlı bir girişim öncesi hastaya aspirin ve diğer antitrombosit ilaç kullanımının sorulması gerekir. Aspirinin etkisi ilaç kesildikten sonra da günlerce sürer; ilacın kesilip kesilmeyeceğine ve zamanına **hekim** karar verir. Hemşire hastaya ilacı kendi kendine kesmemesini, ancak kullandığı tüm ilaçları ekibe bildirmesini öğretir.

## Özet

- Başlangıç hızı ölçülür. Hız, enzim derişimiyle doğru orantılıdır; substrat derişimiyle hiperbolik biçimde artar ve doygunlukta Vmax'a yaklaşır.
- Sıcaklık ve pH'ın her enzim için bir optimumu vardır; aşırı değerler denatürasyona yol açar. Pepsin asidik, tripsin hafif bazik ortamda çalışır.
- Michaelis-Menten eşitliği: v₀ = Vmax[S]/(Km + [S]). Km, hızın Vmax'ın yarısı olduğu substrat derişimidir; düşük Km yüksek ilgi demektir.
- Vmax = kcat[E]; kcat bir enzim molekülünün saniyede dönüştürdüğü substrat sayısıdır; kcat/Km katalitik etkinliği gösterir.
- Çift ters grafikte y kesişimi 1/Vmax, x kesişimi −1/Km, eğim Km/Vmax'tır.
- Yarışmalı inhibisyonda Km artar, Vmax değişmez, yüksek substratla yenilir. Saf yarışmasız inhibisyonda Vmax azalır, Km değişmez. Unkompetitif inhibisyonda ikisi de azalır.
- Geri dönüşümsüz inhibitörler enzime kovalent bağlanır: organofosfatlar, aspirin, penisilin, 5-florourasil.
- Statinler, metotreksat, ACE inhibitörleri, sülfonamidler ve fomepizol enzim inhibitörü ilaçlara örnektir.

## Sınavda çıkabilecek anahtar noktalar

- Michaelis-Menten eşitliği ile hız hesabı; [S] = Km, 3 Km, 9 Km gibi durumlarda hızın Vmax'a oranı.
- Km ve Vmax'ın tanımı ve yorumlanması; heksokinaz-glukokinaz karşılaştırması.
- kcat hesabı ve anlamı.
- Çift ters grafiğinden Km ve Vmax okuma.
- İnhibisyon türlerinin Km, Vmax ve grafik üzerindeki etkilerinin karşılaştırılması.
- Geri dönüşümsüz inhibitör örnekleri; aspirinin trombosit üzerindeki kalıcı etkisi.
- Enzim inhibitörü ilaçların hedef enzimleri; metanol zehirlenmesinde fomepizol/etanolün mantığı.
- Organofosfat zehirlenmesinin biyokimyası, bulguları ve hemşirelik girişimleri.
