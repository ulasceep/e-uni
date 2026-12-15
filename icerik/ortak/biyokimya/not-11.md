# 11. Hafta: Genom ve Proteom

Bir insanın karaciğer hücresi ile beyin nöronu bambaşka görevler yapar. Oysa iki hücrenin çekirdeğindeki DNA dizisi neredeyse birebir aynıdır. Peki aynı genetik kitaptan nasıl farklı dokular ve binlerce işlev ortaya çıkar? Bu hafta genom, transkriptom ve proteom kavramlarını, gen ifadesinin basamaklarını, mutasyonları, farmakogenomiği ve genetik bilginin gizliliğini öğreneceğiz.

---

## Genom Kavramı, İnsan Genomu ve İnsan Genom Projesi

Kalıtsal hastalıkları ve ilaç yanıtlarındaki bireysel farkları anlamak için önce hücrenin genetik arşivini tanımalıyız. **Genom** (genome), bir organizmanın veya hücrenin sahip olduğu kalıtsal genetik bilginin tamamıdır. İnsanda genom iki bölmeden oluşur: **çekirdek genomu** (nuclear genome) ve çok daha küçük olan **mitokondriyal genom** (mitochondrial genome, mtDNA).

İnsan çekirdek genomu 23 ciltlik bir ansiklopedi gibidir. Diploit somatik hücrelerde 22 çift vücut kromozomu (**otozom**, autosome) ve 1 çift cinsiyet kromozomu (XX veya XY) olmak üzere toplam 46 kromozom bulunur. Eşey hücreleri (sperm ve oosit) ise haploittir ve 23 kromozom taşır.

İnsan haploit genomunun temel sayısal özellikleri şunlardır:
- **Boyut:** Yaklaşık 3,1 milyar (3,1 × 10⁹) baz çifti. Diploit hücrede yaklaşık 6,2 milyar baz çiftidir.
- **Protein kodlayan gen sayısı:** Yaklaşık 20.000-21.000 gen.
- **Kodlayan oran:** Genomun yalnızca yaklaşık %1,5'i doğrudan protein kodlar.
- **Bireyler arası benzerlik:** İki insanın DNA dizisi yaklaşık %99,9 aynıdır. Kalan %0,1'lik fark hastalık yatkınlığını ve ilaç yanıtlarını etkiler.

> 💡 **Çözümlü Örnek:** Haploit insan genomu 3,1 milyar baz çifti ve bunun %1,5'i protein kodlayan bölge ise, protein kodlayan DNA yaklaşık kaç milyon baz çiftidir?
> - Hesap: 3,1 × 10⁹ × 0,015 = 46,5 × 10⁶ = **46,5 milyon baz çifti**.

### İnsan Genom Projesi (Human Genome Project, HGP)

**İnsan Genom Projesi** (Human Genome Project), insan DNA'sının baz dizisini çıkarmak ve genleri haritalamak amacıyla 1990'da başlatıldı ve temel referans dizisi 2003'te tamamlandı. Proje aynı zamanda genetik verilerin etik, hukuki ve toplumsal (ELSI) etkilerini inceledi.

Proje, bilim dünyasının beklediği 100.000 gen yerine yalnızca 20.000-21.000 protein kodlayan gen olduğunu gösterdi. Buna karşılık insan hücrelerinde yüz binlerce farklı protein biçimi bulunur. Bu fark, tek bir genden **alternatif uç birleştirme** (alternative splicing) ile birden fazla mRNA üretilmesinden ve proteinlerin **translasyon sonrası değişikliklere** (post-translational modifications) uğramasından kaynaklanır. Proje sayesinde kalıtsal hastalıkların (örneğin kistik fibrozis, BRCA1/BRCA2 meme kanseri yatkınlığı) moleküler tanısı ve **kişiselleştirilmiş tıp** (personalized medicine) hızla gelişti.

> ⚠️ **Sık Yapılan Hata:** "Genomun %98,5'i protein kodlamadığı için gereksiz çöp DNA'dır."
> **Doğrusu:** Kodlama yapmayan DNA; gen düzenleyici dizileri, işlevsel kodlama yapmayan RNA genlerini (rRNA, tRNA, miRNA, lncRNA), telomerleri ve sentromerleri içerir.

**Kısaca:** İnsan haploit genomu yaklaşık 3,1 milyar baz çifti ve 20.000-21.000 protein kodlayan genden oluşur; genomun büyük bölümü protein kodlamasa da gen düzenlenmesinde kritik görevler üstlenir.

---

## Gen Yapısı ve Tekrarlı Diziler

Hücrenin hangi proteini ne zaman üreteceğini bilmesi için DNA'da yalnızca şifre değil, kontrol düğmeleri de gerekir. **Gen** (gene), işlevsel bir ürün (bir polipeptit veya kodlama yapmayan işlevsel bir RNA) kodlayan DNA bölgesidir. Ökaryotik genler **bölünmüş gen** (split gene) yapısındadır; yani anlamlı parçalar ara parçalarla kesintiye uğrar.

| Gen Bileşeni | Konumu | Temel İşlevi |
|---|---|---|
| **Promotör** (promoter) | Genin 5' başlangıcından hemen önce | Transkripsiyon faktörlerinin ve RNA polimeraz II'nin bağlandığı başlama bölgesi (ör. TATA kutusu). |
| **Artırıcı** (enhancer) | Genden uzakta (önde, arkada veya intronda) | Aktivatör proteinleri bağlayarak transkripsiyon hızını artırır. |
| **Susturucu** (silencer) | Genden uzakta veya yakında | Baskılayıcı proteinleri bağlayarak transkripsiyonu azaltır veya durdurur. |
| **Ekzon** (exon) | Gen içinde aralıklı diziler | Olgun mRNA'da kalan dizilerdir; protein kodlayan bölümleri ve UTR'leri taşır. |
| **İntron** (intron) | Ekzonlar arasındaki ara diziler | Ön-mRNA'ya aktarılır ancak olgun mRNA oluşurken çekirdekte kesilip çıkarılır. |
| **5'-UTR ve 3'-UTR** (çevrilmeyen bölgeler) | Olgun mRNA'nın başı ve sonu | Aminoasit kodlamaz; mRNA'nın ribozoma bağlanmasını ve ömrünü düzenler. |

Karıştırılan iki kavramı yan yana koyalım: **Ekzon** olgun mRNA'da kalıp sitoplazmaya çıkan bölgedir; **intron** ise çekirdekte kesilip atılan ara bölgedir.

> 💡 **Akılda Tutma İpucu:** Ekzonun **"ex-"** eki çekirdekten çıkış (**ex**it) ve ifade (**ex**pressed), intronun **"in-"** eki ise çekirdeğin içinde (**in**side) kalış olarak akılda tutulur.

### Tekrarlı Diziler (Repetitive Sequences)

İnsan genomunun neredeyse yarısı **tekrarlı DNA dizilerinden** (repetitive sequences) oluşur ve bunlar iki grupta incelenir:

1. **Ardışık tekrarlar (tandem repeats):** Aynı baz dizisi uç uca tekrarlanır.
   - **Uydu DNA (satellite DNA):** Sentromer ve telomerlerde kromozom yapısını koruyan uzun tekrar bloklarıdır.
   - **Mini uydular (VNTR):** Yaklaşık 10-60 baz çiftlik birimlerin tekrarıdır.
   - **Mikro uydular / kısa ardışık tekrarlar (STR):** 2-6 baz çiftlik kısa birimlerin tekrarıdır. Tekrar sayısı kişiye özgü olduğu için adli tıpta **DNA parmak izi** ve babalık testlerinde kullanılır. Bazı genlerdeki üçlü tekrarların (trinükleotit tekrarları) aşırı artması kalıtsal nörolojik hastalıklara yol açar. Örneğin **Huntington hastalığında** *HTT* genindeki **CAG** tekrarı artar. CAG kodonu glutamini kodladığı için proteinde aşırı uzun bir glutamin zinciri (poliglutamin) oluşur ve sinir hücreleri hasar görür.
2. **Serpiştirilmiş tekrarlar (interspersed repeats):** Genomda farklı yerlere dağılmış, kökeni hareketli genetik elemanlara (**transpozonlar**, transposons) dayanan dizilerdir. İnsanda en yaygın sınıflar **LINE** (uzun) ve **SINE** (kısa, örneğin **Alu** dizileri) aileleridir. Nadiren işlevsel bir genin içine yerleşerek mutasyona yol açabilirler.

**Kısaca:** Ökaryotik genler ekzon, intron ve düzenleyici bölgelerden oluşur; tekrarlı diziler ise kromozom kararlılığı, adli kimliklendirme (STR) ve trinükleotit tekrar hastalıkları açısından önem taşır.

---

## Gen İfadesi: Transkripsiyon, İşlenme, Translasyon ve Genetik Kod

**Gen ifadesi** (gene expression), DNA'daki bilginin işlevsel bir RNA veya proteine dönüştürülmesidir. Örneğin kan şekeri yükselince pankreas beta hücreleri insülin genini ifade ederken, kas hücreleri bu geni kapalı tutar. Ökaryotlarda süreç üç aşamada ilerler.

### 1. Aşama: Transkripsiyon (Yazılım)

**Transkripsiyon** (transcription), DNA kalıbından RNA sentezlenmesidir ve çekirdekte gerçekleşir. Protein kodlayan genlerin mRNA kopyasını **RNA polimeraz II** üretir:

1. **Başlama (initiation):** Transkripsiyon faktörleri promotöre (çoğunlukla **TATA kutusu**) bağlanır, RNA polimeraz II yerleşir ve DNA çift sarmalı açılır.
2. **Uzama (elongation):** RNA polimeraz II, DNA'nın **kalıp (antisense) zincirini 3'→5'** yönünde okur ve yeni RNA'yı **5'→3'** yönünde sentezler. Timin (T) yerine **urasil (U)** kullanılır. Yeni RNA dizisi, DNA'nın diğer zinciri olan **kodlayan (sense) zincir** ile T yerine U gelmesi dışında aynıdır.
3. **Sonlanma (termination):** Gen sonundaki poliadenilasyon sinyalinden sonra sentez biter ve hem ekzonları hem intronları taşıyan **ön-mRNA** (pre-mRNA) ayrılır.

> ⚠️ **Sık Yapılan Hata:** Transkripsiyonda kalıp zincirin 5'→3' okunduğunu sanmak.
> **Doğrusu:** Yeni RNA her zaman **5'→3'** sentezlenir; antiparalel eşleşme nedeniyle **kalıp zincir 3'→5'** okunur.

### 2. Aşama: RNA İşlenmesi (Post-Transkripsiyonel Modifikasyon)

Ön-mRNA sitoplazmaya çıkmadan önce çekirdekte üç işlemden geçerek **olgun mRNA** olur:

1. **5' başlık (5' capping):** 5' uca **7-metilguanozin** takılır; mRNA'yı yıkımdan korur ve ribozoma bağlanmayı kolaylaştırır.
2. **3' poli(A) kuyruğu:** 3' uca yaklaşık 100-250 adenin eklenir; mRNA'nın çekirdekten çıkışını ve kararlılığını destekler.
3. **Uç birleştirme (splicing):** Küçük nükleer RNA ve proteinlerden oluşan **spliseozom** (spliceosome), intronları kesip atar ve ekzonları birleştirir.

**Alternatif uç birleştirme** (alternative splicing) ile aynı ön-mRNA'daki ekzonlar farklı dokularda değişik kombinasyonlarla birleştirilir. Örneğin tiroit C hücreleri aynı genden **kalsitonin** hormonunu üretirken, sinir hücreleri farklı ekzon seçimiyle **CGRP** nöropeptidini üretir. Bu mekanizma yaklaşık 20.000 genden çok daha fazla çeşitlilikte protein üretilmesini sağlar.

### Genetik Kod (Genetic Code) ve Özellikleri

RNA'daki 4 baz (A, U, G, C), 20 standart aminoasidi şifrelemek için üçlü gruplar hâlinde okunur (ikili olsaydı 4² = 16 yetmezdi; üçlü olunca **4³ = 64** kombinasyon oluşur). mRNA üzerindeki her üçlü baza **kodon** (codon) denir:
- **61 anlamlı kodon:** 20 aminoasidi kodlar. **AUG** hem **başlama kodonudur** hem de **metiyonin (Met)** kodlar.
- **3 durdurma (stop / nonsense) kodonu:** **UAA, UAG, UGA**. Aminoasit kodlamaz, translasyonu bitirir.

Genetik kodun beş temel özelliği vardır:
1. **Üçlüdür (triplet):** Her aminoasit üç nükleotitle kodlanır.
2. **Dejeneredir / yedeklidir (degenerate):** Metiyonin (AUG) ve triptofan (UGG) dışındaki aminoasitlerin birden fazla kodonu vardır. Kodonun üçüncü bazındaki esnek eşleşmeye **yalpalama (wobble)** denir; bu durum üçüncü baz mutasyonlarının zararını azaltır.
3. **Kesindir / belirsiz değildir (unambiguous):** Her anlamlı kodon yalnızca tek bir aminoasidi kodlar.
4. **Örtüşmez ve virgülsüzdür (non-overlapping, commaless):** AUG'den itibaren bazlar atlanmadan 3'er 3'er okunur; bu düzene **okuma çerçevesi** (reading frame) denir.
5. **Neredeyse evrenseldir (nearly universal):** Bakterilerden insana aynıdır (bu sayede rekombinant insan insülini bakteride üretilir). İstisna **mitokondriyal DNA**'dır; insan mitokondrisinde örneğin UGA durdurma değil triptofan kodlar.

> 💡 **Akılda Tutma İpucu:** Durdurma kodonlarını (**UAA, UAG, UGA**) "Uykun Artık Açılmasın, Uykun Artık Gelsin, Uyku Geldi Artık" biçiminde aklında tut.

### 3. Aşama: Translasyon (Çeviri)

**Translasyon** (translation), mRNA kodonlarının sitoplazmadaki serbest ribozomlarda veya kaba endoplazmik retikulum ribozomlarında polipeptide çevrilmesidir. Önce **aminoaçil-tRNA sentetaz** enzimleri ATP harcayarak her aminoasidi doğru tRNA'ya bağlar. Ribozomda üç cep vardır: **A** (yeni tRNA girişi), **P** (uzayan peptit zinciri) ve **E** (boş tRNA çıkışı).

1. **Başlama:** Küçük alt birim (40S) mRNA'daki ilk **AUG** kodonunu bulur, başlatıcı Met-tRNA **P bölgesine** yerleşir ve büyük alt birim (60S) eklenerek **80S** ribozom kurulur.
2. **Uzama:** Uygun aminoaçil-tRNA GTP harcanarak **A bölgesine** girer. Büyük alt birimdeki rRNA'nın (ribozim) **peptidil transferaz** etkinliği peptit bağını kurar. Ribozom 5'→3' yönünde bir kodon kayar (**translokasyon**); boş tRNA E bölgesinden çıkar.
3. **Sonlanma:** A bölgesine durdurma kodonu (UAA, UAG, UGA) gelince **salıverme faktörü** (release factor) bağlanır ve polipeptit serbest kalır.

> 💡 **Çözümlü Örnekler:**
> 1. 150 aminoasitlik bir polipeptit için mRNA açık okuma çerçevesi durdurma kodonu hariç `150 × 3 = 450 nükleotit`, durdurma kodonu dahil `(150 + 1) × 3 = 453 nükleotit` (151 kodon) uzunluğundadır.
> 2. Kalıp DNA `3'-TAC CGA ATG CCT ACT-5'` ise mRNA `5'-AUG GCU UAC GGA UGA-3'` olur. Kodonlar: Met-Ala-Tyr-Gly-Durdurma; sonuçta **4 aminoasitlik** tetrapeptit üretilir.

**Klinik Bağlantı:** Tetrasiklinler, makrolidler ve aminoglikozitler, bakteri ribozomu (70S) ile insan sitoplazmik ribozomu (80S) arasındaki farktan yararlanarak bakteriyel translasyonu durdurur.

Karıştırılan iki kavramı yan yana koyalım: **Transkripsiyon** çekirdekte DNA'dan RNA üretilmesidir; **translasyon** ise sitoplazmada mRNA'dan protein sentezlenmesidir.

**Kısaca:** Gen ifadesi çekirdekte transkripsiyon ve uç birleştirmeyle başlar, sitoplazmada üçlü ve dejenere genetik kod kullanılarak ribozomlarda translasyonla proteine dönüşür.

---

## Genetik Çeşitlilik: Mutasyonlar ve Tek Nükleotit Polimorfizmleri (SNP)

DNA kopyalama hataları, UV ışınları veya kimyasal etkenler DNA dizisinde kalıcı değişikliklere yol açabilir. Bu değişikliklere **mutasyon** (mutation) denir. **Somatik mutasyon** vücut hücrelerinde oluşur, kansere yol açabilir ancak çocuklara geçmez. **Germ hattı (eşey hücresi) mutasyonu** ise üreme hücrelerindedir ve sonraki kuşaklara kalıtılır.

### Mutasyon Türleri ve Protein Üzerindeki Etkileri

Yukarıdaki `5'-AUG GCU UAC GGA UGA-3'` (Met-Ala-Tyr-Gly-Durdurma) mRNA dizisi üzerinden başlıca mutasyon türlerini karşılaştıralım:

| Mutasyon Türü | Değişiklik | Örnek | Protein Üzerindeki Etkisi | Klinik Örnek |
|---|---|---|---|---|
| **Sessiz (sinonim)** | Tek baz değişir | `UAC` → `UAU` (Tyr → Tyr) | Aminoasit değişmez; protein normaldir. | Zararsız kodlama varyantları |
| **Yanlış anlamlı (missense)** | Tek baz değişir | `GCU` (Ala) → `CCU` (Pro) | Tek aminoasit değişir; işlev bozulabilir. | **Orak hücre anemisi** (β-globinde GAG → GUG; Glu → Val) |
| **Anlamsız (nonsense)** | Tek baz değişir, durdurma kodonu oluşur | `UAC` (Tyr) → `UAG` (Durdurma) | Translasyon erken biter; kısa ve işlevsiz protein (Met-Ala). | Bazı **β-talasemi** ve **Duchenne kas distrofisi** olguları |
| **Çerçeve kayması (frameshift)** | 3'ün katı olmayan sayıda baz eklenir/silinir | AUG sonrası `+C`: `AUG CGC UUA...` | Mutasyon sonrası tüm kodonlar bozulur; çok ağır hasar. | Bazı Tay-Sachs ve BRCA1 mutasyonları |
| **Çerçeve içi (in-frame)** | 3'ün katı baz eklenir/silinir | 3 baz silinmesi | Çerçeve kaymaz; 1 veya birkaç aminoasit eksilir. | Kistik fibrozis **ΔF508** (508. Phe kaybı) |
| **Uç birleştirme bölgesi** | İntron-ekzon sınırı bozulur | Sınır baz değişimi | İntron kesilemez veya ekzon atlanır. | Bazı β-talasemi türleri |

Büyük kromozomal değişiklikler de hastalığa neden olur. Örneğin **kronik miyeloid lösemide** 9. ve 22. kromozomlar arasındaki yer değiştirme (**translokasyon**, t(9;22)) **Philadelphia kromozomu** ve sürekli aktif **BCR-ABL** tirozin kinazını oluşturur; bu enzim imatinib ile hedeflenir.

> ⚠️ **Sık Yapılan Hata:** "Bir genden 3 baz silinmesi çerçeve kayması mutasyonudur."
> **Doğrusu:** 3'ün katı baz eklenmesi/silinmesi okuma çerçevesini bozmaz; çerçeve kayması **3'ün katı olmayan** (1, 2, 4...) baz değişiklikleriyle olur.

### Tek Nükleotit Polimorfizmleri (SNP)

Toplumun **en az %1'inde** görülen tek bazlık yaygın DNA varyasyonlarına **tek nükleotit polimorfizmi** (Single Nucleotide Polymorphism, **SNP**) denir. Karıştırılan iki kavramı yan yana koyalım: **Mutasyon** genellikle nadir (<%1) ve hastalık yapıcı değişiklikleri ifade ederken, **polimorfizm (SNP)** toplumda sık (≥%1) görülen, tek başına çoğunlukla hastalık yapmayan ancak hastalık yatkınlığını ve ilaç yanıtını etkileyen varyanttır. **Genom boyu ilişkilendirme çalışmaları (GWAS)**, SNP profillerini inceleyerek diyabet, hipertansiyon ve ilaç yan etkileriyle ilişkili gen bölgelerini saptar.

**Kısaca:** Mutasyonlar proteinde sessiz, yanlış anlamlı, anlamsız veya çerçeve kayması sonuçları doğurur; toplumda %1 ve üzeri sıklıkta bulunan tek baz farklılıkları ise SNP'dir.

---

## Transkriptom, Proteom, Proteomik Yöntemler ve Translasyon Sonrası Değişiklikler

DNA analizi kalıtsal potansiyeli gösterir; ancak hücrenin o an ne yaptığını ve hangi hastalığın aktif olduğunu anlamak için RNA ve protein düzeyine bakmak gerekir.
- **Transkriptom (transcriptome):** Belirli bir hücre veya dokuda **belirli bir anda** bulunan tüm RNA moleküllerinin toplamıdır.
- **Proteom (proteome):** Belirli bir hücre, doku veya vücut sıvısında **belirli bir anda** bulunan tüm proteinlerin (izoformlar ve değişmiş biçimler dahil) toplamıdır.

Bir tırtıl ile kelebeğin **genomu** tamamen aynıdır; ancak **transkriptomları** ve **proteomları** bambaşkadır. Hastane benzetmesiyle genom tüm tedavi kılavuzu, transkriptom o gün yazılan istemler, proteom ise o an uygulanan ilaçlardır.

| Özellik | Genom | Transkriptom | Proteom |
|---|---|---|---|
| **Molekül** | DNA | RNA (mRNA, miRNA vb.) | Proteinler ve translasyon sonrası değişmiş (PTM) biçimleri |
| **Dinamiklik** | Sabit (somatik hücrelerde aynı) | Dinamik (doku ve uyarıya göre değişir) | Çok dinamik (anlık duruma göre değişir) |
| **Karmaşıklık** | ~20.000-21.000 protein kodlayan gen | Alternatif uç birleştirmeyle >100.000 RNA | PTM'lerle yüz binlerce protein biçimi |
| **Yöntem** | Yeni nesil DNA dizileme (NGS), PCR | RNA-seq, mikrodizi | 2D-PAGE, kütle spektrometrisi, ELISA |

> ⚠️ **Sık Yapılan Hata:** "mRNA düzeyi yüksekse o proteinin etkinliği de mutlaka aynı oranda yüksektir."
> **Doğrusu:** Çeviri hızı, protein yıkımı ve translasyon sonrası değişiklikler nedeniyle mRNA ile protein etkinliği her zaman birebir örtüşmez.

### Translasyon Sonrası Değişiklikler (Post-Translational Modifications, PTM)

Ribozomdan çıkan polipeptitler işlev kazanmak için kimyasal düzenlemelerden geçer:
1. **Fosforilasyon (phosphorylation):** Kinazlar serin, treonin veya tirozin kalıntılarına fosfat ekler; fosfatazlar çıkarır. Enzim ve sinyal yolaklarının hızlı aç-kapa anahtarıdır.
2. **Glikozilasyon (glycosylation):** Karbonhidrat zinciri eklenmesidir (N-bağlı veya O-bağlı); zar proteinleri, antikorlar ve eritropoietin (EPO) için gereklidir.
3. **Proteolitik kesim (proteolytic cleavage):** Öncül proteinlerin kesilerek etkinleşmesidir. Pankreasta **preproinsülin → proinsülin → insülin + C-peptit** dönüşümü buna örnektir. Pankreas her insülin molekülüyle birlikte eşit miktarda C-peptit salar; dışarıdan verilen insülin ise C-peptit içermez. Bu nedenle kandaki **C-peptit** düzeyi, hastanın kendi pankreasının (endojen) insülin üretimini gösterir.
4. **Ubikitinasyon (ubiquitination):** Hasarlı veya gereksiz proteinlere ubikitin etiketi takılarak **proteazomda** (proteasome) yıkıma gönderilmesidir.
5. **Diğer PTM'ler:** Histonlarda **asetilasyon/metilasyon**; kolajende C vitaminine bağımlı **hidroksilasyon**; K vitaminine bağımlı pıhtılaşma faktörlerinde (II, VII, IX, X) **γ-karboksilasyon**. Bunlara ek olarak protein yapısını sağlamlaştıran **disülfit bağı** oluşumu da bir PTM'dir (ör. insülinin A ve B zincirleri arasında).

### Proteomik Yöntemler ve Biyobelirteçler

**Proteomik** (proteomics), proteinleri topluca analiz eder:
1. **İki boyutlu jel elektroforezi (2D-PAGE):** Proteinleri birinci boyutta **izoelektrik noktasına (pI)** (izoelektrik odaklama), ikinci boyutta **molekül kütlesine (SDS-PAGE)** göre ayırır.
2. **Kütle spektrometrisi (Mass Spectrometry, MS; ör. MALDI-TOF, LC-MS/MS):** Peptitlerin **kütle/yük (m/z)** oranını yüksek duyarlılıkla ölçerek proteinin kimliğini ve PTM'lerini belirler.
3. **Antikor temelli yöntemler (ELISA, Western blot) ve protein mikrodizileri:** Hasta örneklerinde hedef proteinleri hızla ve nicel olarak saptar.

**Klinik Bağlantı:** Proteomik yöntemler, hastalık tanısında ve izleminde kullanılan **biyobelirteçlerin** (biomarkers) keşfini sağlar. Miyokart enfarktüsünde **kardiyak troponin**, kalp yetmezliğinde **BNP/NT-proBNP**, prostat izleminde **PSA** ve enflamasyonda **CRP** klinikte sık izlenen protein biyobelirteçleridir.

**Kısaca:** Genom sabitken transkriptom ve proteom dinamiktir; PTM'ler protein işlevini belirler ve 2D-PAGE ile kütle spektrometrisi gibi proteomik yöntemler biyobelirteç analizini mümkün kılar.

---

## Epigenetik, Mitokondriyal Genom ve Kişiselleştirilmiş Tıp (Farmakogenomik)

Tek yumurta ikizlerinin DNA dizisi aynı olduğu hâlde yaşamlarının ilerleyen dönemlerinde farklı hastalıklara yakalanabilmeleri, genlerin çevreyle etkileşimini gösteren **epigenetik** mekanizmalarla açıklanır.

### Epigenetik (Epigenetics)

**Epigenetik**, DNA baz dizisi değişmeden gen ifadesinde ortaya çıkan, hücre bölünmesiyle aktarılabilen ve **geri dönüşümlü** düzenlemelerdir. Üç ana mekanizması vardır:
1. **DNA metilasyonu:** Promotördeki **CpG adacıklarına** (sitozin-guanin çiftlerinin yoğun bulunduğu bölgeler) metil (-CH₃) eklenmesi transkripsiyon faktörlerini engeller ve gen ifadesini **baskılar (susturur)**.
2. **Histon modifikasyonları:** **Histon asetiltransferaz (HAT)** enziminin eklediği asetil grupları kromatini gevşetir (**ökromatin**) ve gen ifadesini **artırır**. **Histon deasetilaz (HDAC)** ise asetilleri çıkarıp kromatini sıkılaştırır (**heterokromatin**) ve ifadeyi **baskılar**. Histon metilasyonu konuma göre artırıcı veya baskılayıcı olabilir.
3. **Kodlama yapmayan RNA'lar:** **miRNA**'lar mRNA'ya bağlanarak translasyonu durdurur veya mRNA'yı yıkar; **lncRNA**'lar kromatin yapısını düzenler.

> 💡 **Akılda Tutma İpucu:** **A**setilasyon kromatini **A**çar ve ifadeyi **A**rtır (üç A kuralı); promotör DNA **M**etilasyonu ise geni **M**ühürler.

Karıştırılan iki kavramı yan yana koyalım: **Genetik değişiklik** DNA baz dizisini değiştirir; **epigenetik değişiklik** baz dizisini değiştirmeden genin okunmasını geri dönüşümlü düzenler.

**Klinik Bağlantı:** Beslenme (folat, B12), sigara ve stres epigenetik işaretleri etkiler. Kanserlerde tümör baskılayıcı genlerin promotör hipermetilasyonla susturulması yaygındır; bu nedenle bazı hematolojik kanserlerde DNA metilasyonunu azaltan (azasitidin) veya HDAC inhibitörü epigenetik ilaçlar kullanılır.

### Mitokondriyal Genom (mtDNA)

Mitokondrilerin kendine ait **16.569 baz çifti** uzunluğunda, **halkasal**, çift zincirli bir DNA'sı (**mtDNA**) vardır. Toplam **37 gen** (13 oksidatif fosforilasyon alt birimi, 22 tRNA, 2 rRNA) içerir.

| Özellik | Çekirdek DNA'sı | Mitokondriyal DNA (mtDNA) |
|---|---|---|
| **Yapı ve boyut** | Doğrusal, ~3,1 milyar bç (haploit) | Halkasal, ~16.569 bç |
| **Histon ve intron** | Histonlu, bol intronlu | Histonsuz, intronsuz (genler sıkı paketlenmiş) |
| **Kalıtım** | Anne ve babadan (Mendel) | Yalnızca anneden (**anasal / maternal**) |
| **Mutasyon hızı** | Düşük (etkin onarım) | Yüksek (reaktif oksijen türleri, zayıf onarım) |

Döllenmede zigotun mitokondrileri yalnızca oositten gelir. Bu nedenle mtDNA mutasyonları **yalnızca anneden** tüm çocuklara (kız ve erkek) geçebilir; hasta babadan çocuklara geçmez. Aynı hücrede normal ve mutant mtDNA'nın bir arada bulunmasına **heteroplazmi** (heteroplasmy) denir. Mutant mtDNA oranı belirli bir eşiği aşınca en çok enerji tüketen organlarda (beyin, kas, kalp, optik sinir) belirti çıkar (örneğin **Leber kalıtsal optik nöropatisi — LHON** ve **MELAS** sendromu). Oosit oluşurken mutant mtDNA her çocuğa farklı oranda dağıldığı için aynı mutasyonu taşıyan anne ve çocuklarında belirtilerin şiddeti farklı olabilir.

### Kişiselleştirilmiş Tıp ve Farmakogenomik

**Kişiselleştirilmiş tıp**, hastanın genetik ve çevresel profiline göre en uygun tedaviyi seçmeyi amaçlar. **Farmakogenetik** tek genin, **farmakogenomik** ise tüm genomun ilaçların **farmakokinetik** (emilim, dağılım, metabolizma, atılım) ve **farmakodinamik** (hedef yanıtı) süreçlerine etkisini inceler.

Klinikte yerleşik başlıca farmakogenomik örnekler şunlardır:
1. **CYP2D6 ve Kodein:** Kodein bir **ön ilaçtır** (prodrug) ve **CYP2D6** ile etkin **morfine** dönüşür. *Zayıf metabolize edicilerde* ağrı kesici etki görülmez; *ultra hızlı metabolize edicilerde* hızla yüksek morfin oluşarak **solunum depresyonu** ve zehirlenme gelişir.
2. **CYP2C19 ve Klopidogrel:** Ön ilaç olan klopidogrelin etkinleşmesi için **CYP2C19** gerekir. İşlev kaybı varyantı olan koroner stent hastalarında antitrombosit etki yetersiz kalabilir ve **stent trombozu** riski artar.
3. **CYP2C9, VKORC1 ve Varfarin:** Varfarinin yıkımından **CYP2C9**, hedef enziminden **VKORC1** sorumludur. Duyarlılık varyantları taşıyan hastalarda standart doz **INR**'yi aşırı yükselterek **kanama** riski oluşturur; genetik bilgi güvenli doz ayarlamasına katkı sağlar.
4. **`HLA-B*5701` ve Abakavir:** HIV ilacı abakavir, `HLA-B*5701` taşıyıcılarında ağır aşırı duyarlılık reaksiyonu yaptığından tedavi öncesi genetik tarama önerilir.
5. **HER2 (ERBB2) ve Trastuzumab:** HER2 aşırı ifadesi olan meme kanserinde hedefe yönelik monoklonal antikor trastuzumab etkilidir.

### Hemşirelik Yaklaşımı ve Genetik Bilginin Gizliliği

Genetik veri yaşam boyu değişmez, biyolojik akrabaları da ilgilendirir ve yetkisiz paylaşım hâlinde **genetik ayrımcılık** riski taşır. Hemşirelik bakımında dört etik ilke esastır:
1. **Bilgilendirilmiş onam:** Test öncesi amaç, sonuçların anlamı ve veri güvenliği sade dille anlatılıp yazılı onam alınmalıdır.
2. **Gizlilik ve mahremiyet:** Genetik sonuçlar hassas kişisel sağlık verisidir; hastanın açık izni olmadan akrabaları dahil üçüncü kişilerle paylaşılamaz.
3. **Özerklik ve bilmeme hakkı:** Yetişkin birey testi reddedebilir veya sonucu öğrenmemeyi seçebilir.
4. **Genetik danışmanlığa yönlendirme:** Kalıtsal hastalık riski olan hasta ve aileler tıbbi genetik uzmanına yönlendirilmelidir.

> 💡 **Klinik Vaka ve Hemşirelik Bakımı:** Mekanik kalp kapağı nedeniyle yeni **varfarin** başlanan 64 yaşındaki hastada *CYP2C9* düşük etkinlik varyantı saptanmıştır. Hasta "Genlerim bozukmuş, kanamam olursa ne yapacağım?" diye kaygılanmaktadır.
> - **Kanama Riski** (*CYP2C9* varyantına bağlı varfarin birikimi ile ilişkili): INR/PT düzeylerini düzenli izle; diş eti kanaması, ekimoz, hematüri ve melena yönünden değerlendir, anormal bulguyu hekime bildir. *Gerekçe:* Yavaş ilaç yıkımı kanama riskini artırır; erken saptama ağır hemorajiyi önler.
> - **Bilgi Eksikliği** (farmakogenomik test ve varfarin yönetimi hakkında): Bu varyantın bir hastalık olmadığını, ilacın daha yavaş yıkıldığını anlat; K vitamini içeren besinlerde ani değişiklikten kaçınmasını ve hekime danışmadan ek ilaç almamasını öğret. *Gerekçe:* Bilinçli hasta doz dalgalanmalarını ve etkileşimleri önler.
> - **Anksiyete** (genetik sonuçların yanlış yorumlanması ile ilişkili): Hastayı aktif dinle, genetik verilerinin gizli korunacağını vurgula ve isterse genetik danışmanlığa yönlendir. *Gerekçe:* Terapötik iletişim ve gizlilik güvencesi kaygıyı azaltır.

**Kısaca:** Epigenetik mekanizmalar DNA dizisini değiştirmeden gen ifadesini düzenler; mtDNA yalnızca anneden kalıtılır; farmakogenomik güvenli ilaç kullanımını desteklerken genetik gizlilik hemşirenin temel etik sorumluluğudur.

---

## Özet

- **Genom** tüm DNA bilgisidir; insan haploit genomu ~3,1 milyar baz çifti ve ~20.000-21.000 protein kodlayan gen (~%1,5) içerir.
- Ökaryotik genler **ekzon**, **intron** ve düzenleyici bölgelerden (promotör, artırıcı, susturucu) oluşur; tekrarlı diziler (STR, LINE/SINE) adli tıp ve trinükleotit tekrar hastalıklarında (Huntington — CAG) önemlidir.
- **Gen ifadesi** çekirdekte transkripsiyon (RNA polimeraz II) ve RNA işlenmesiyle (5' başlık, poli(A), uç birleştirme ve alternatif uç birleştirme) başlar; sitoplazmada ribozomlarda translasyonla biter.
- **Genetik kod** üçlü (64 kodon: 61 anlamlı + 3 durdurma: UAA, UAG, UGA; başlama: AUG), dejenere, kesin, örtüşmeyen ve neredeyse evrenseldir.
- **Mutasyonlar** sessiz, yanlış anlamlı, anlamsız veya çerçeve kayması etkileri oluşturur; toplumda ≥%1 sıklıktaki tek baz varyantları **SNP**'dir.
- **Transkriptom** (tüm RNA) ve **proteom** (tüm proteinler) dinamiktir; **PTM'ler** (fosforilasyon, glikozilasyon, proteolitik kesim, ubikitinasyon) ve **proteomik** (2D-PAGE, MS, ELISA) klinik biyobelirteçlerin temelidir.
- **Epigenetik** (DNA metilasyonu baskılar, histon asetilasyonu artırır) geri dönüşümlüdür; **mtDNA** (16.569 bç, 37 gen) yalnızca anneden kalıtılır.
- **Farmakogenomik** (kodein-CYP2D6, klopidogrel-CYP2C19, varfarin-CYP2C9/VKORC1, abakavir-`HLA-B*5701`) kişiselleştirilmiş ilaç güvenliği sağlar; genetik gizlilik ve onam korunmalıdır.

---

## Sınavda Dikkat

- **Temel sayılar:** Haploit genom ~3,1 milyar bç; ~20.000-21.000 gen (~%1,5); 64 kodon (61 anlamlı + 3 durdurma: **UAA, UAG, UGA**); başlama **AUG (Met)**; mtDNA ~16.569 bç ve **37 gen** (13 protein, 22 tRNA, 2 rRNA).
- **Yönler:** Transkripsiyonda DNA kalıbı **3'→5'** okunur, RNA **5'→3'** sentezlenir.
- **Ekzon vs İntron:** Olgun mRNA'da kalan **ekzon**, spliseozomla kesilen **intron**dur.
- **Kodon hesabı:** *n* aminoasitlik protein için kodlama bölgesi durdurma hariç **3n**, durdurma dahil **3(n + 1)** nükleotittir. *k*. kodonda anlamsız mutasyon oluşursa **k − 1** aminoasit sentezlenir.
- **3'ün katı kuralı:** 3'ün katı olmayan baz eklenmesi/silinmesi **çerçeve kayması** yapar; 3 baz silinmesi (ΔF508) çerçeveyi kaydırmaz.
- **SNP eşiği:** Toplumda en az **%1** sıklıktaki tek baz farklılığı.
- **Proteomik:** 2D-PAGE = 1. boyut **pI**, 2. boyut **molekül kütlesi**; kütle spektrometrisi = **kütle/yük (m/z)**.
- **Epigenetik:** DNA metilasyonu **baskılar**; histon asetilasyonu (HAT) **artırır**; HDAC **baskılar**.
- **mtDNA:** Hasta anneden tüm çocuklara geçebilir; hasta babadan çocuklara **geçmez**.
- **Farmakogenomik:** Kodein → **CYP2D6**; Klopidogrel → **CYP2C19**; Varfarin → **CYP2C9 / VKORC1**; Abakavir → **`HLA-B*5701`**.
- **Gizlilik:** Hastanın açık izni olmadan genetik sonuç akrabalar dahil kimseyle paylaşılamaz.
