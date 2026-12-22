# Fiziksel Risk Etmenleri I: Gürültü ve Titreşim

Fiziksel risk etmenleri, çalışma ortamında enerji biçiminde bulunan ve çalışanın sağlığını etkileyebilen etmenlerdir: gürültü, titreşim,
termal koşullar, aydınlatma, radyasyon ve basınç. Bu hafta bunlardan sanayide en yaygın olan iki etmeni, **gürültü** ve **titreşimi**
inceleyeceğiz. Gürültüye bağlı işitme kaybı, dünyada en sık görülen meslek hastalıklarından biridir; üstelik **kalıcıdır** ama
**tamamen önlenebilir.** Mühendislik öğrencileri için bu konu ayrıca önemlidir, çünkü gürültü ve titreşim kontrolünün en etkili yolu
makine ve tesis tasarımıdır.

## 1. Sesin fiziksel özellikleri

### 1.1. Ses ve gürültü

**Ses**, bir ortamda (hava, su, katı) yayılan basınç dalgalarıdır. **Gürültü** ise istenmeyen, rahatsız edici veya zararlı sestir.
Aynı ses bir kişi için müzik, başka bir kişi için gürültü olabilir; ancak İSG açısından belirleyici olan sesin **düzeyi** ve **maruziyet
süresidir.**

Sesin temel nitelikleri şunlardır:

- **Frekans (f)**: Saniyedeki titreşim sayısı; birimi hertzdir (Hz). İnsan kulağı yaklaşık 20 Hz ile 20.000 Hz arasındaki sesleri
  duyar. 20 Hz'in altı **infrases**, 20.000 Hz'in üstü **ultrases** olarak adlandırılır. Kulak orta frekanslara (yaklaşık 1000-5000 Hz)
  daha duyarlıdır.
- **Ses basıncı (p)**: Ses dalgasının oluşturduğu basınç değişimi; birimi pascaldır (Pa). İşitilebilen en küçük ses basıncı yaklaşık
  **20 μPa**'dır; acı eşiği bunun milyonlarca katıdır.

### 1.2. Desibel

Ses basıncının aralığı çok geniş olduğu için **logaritmik** bir ölçek olan **desibel (dB)** kullanılır:

**Lp = 20 log₁₀ (p / p₀)**, burada p₀ = 20 μPa referans basınçtır.

Logaritmik ölçeğin pratik sonuçları önemlidir:

- **+3 dB**, ses enerjisinin (şiddetinin) yaklaşık **iki katına** çıkması demektir.
- **+10 dB**, ses enerjisinin **on katına** çıkması demektir ve kulak tarafından yaklaşık iki kat daha yüksek algılanır.
- Ses düzeyleri aritmetik olarak toplanamaz: 85 dB + 85 dB = 170 dB değil, yaklaşık **88 dB**'dir.

### 1.3. Frekans ağırlıklandırma

Kulağın duyarlılığı frekansa göre değiştiği için ölçümlerde **ağırlıklandırma filtreleri** kullanılır:

- **A ağırlıklandırma (dB(A))**: Kulağın orta düzeydeki seslere tepkisini taklit eder; düşük frekansları zayıflatır. Günlük maruziyet
  değerlendirmesinde kullanılır.
- **C ağırlıklandırma (dB(C))**: Daha düz bir tepkidir; **tepe (pik) ses basıncı** gibi ani, yüksek düzeyli seslerin değerlendirilmesinde
  kullanılır.

## 2. Gürültü düzeylerinin hesaplanması

### 2.1. Desibel toplama

Birden fazla kaynağın oluşturduğu toplam ses düzeyi şöyle hesaplanır:

**L_toplam = 10 log₁₀ (10^(L₁/10) + 10^(L₂/10) + …)** {{neden: Ses düzeylerini logaritmik toplam formülüyle birleştir}}

**Örnek 1.** İki makinenin her biri 85 dB(A) gürültü üretmektedir.
L = 10 log (10^8,5 + 10^8,5) = 10 log (2 × 10^8,5) = 85 + 10 log 2 ≈ **88 dB(A)**. {{neden: İki eşit kaynağı desibel toplama formülüne yerleştirip çarpım logaritmasını ayır}}

**Örnek 2.** 90 dB(A) ve 80 dB(A) düzeyindeki iki kaynak: L = 10 log (10^9 + 10^8) = 10 log (1,1 × 10^9) ≈ **90,4 dB(A)**.
10 dB daha düşük kaynak toplam düzeye yalnızca yaklaşık 0,4 dB ekler. Bu nedenle gürültü azaltmada **en gürültülü kaynaktan
başlamak** gerekir: 80 dB'lik makineyi tamamen susturmak toplamı yalnızca 0,4 dB düşürür. {{neden: İki kaynağı desibel toplama formülüne yerleştirip ortak üs parantezine al}}

**Örnek 3.** Aynı düzeyde **n** kaynak varsa: L = L₁ + 10 log n. Örneğin dört adet 88 dB(A) kaynak ≈ 88 + 6 = **94 dB(A)**;
on adet 90 dB(A) kaynak = 90 + 10 = **100 dB(A)**.

### 2.2. Mesafe etkisi

Açık alanda noktasal bir kaynaktan uzaklaştıkça ses düzeyi azalır. Serbest alan koşullarında **mesafe iki katına çıktığında ses düzeyi
yaklaşık 6 dB azalır:** L₂ = L₁ − 20 log (r₂ / r₁). Örneğin 1 m'de 90 dB olan bir kaynak 4 m'de yaklaşık 90 − 20 log 4 ≈ **78 dB**'dir.
Kapalı ortamlarda yansımalar nedeniyle azalma daha az olur.

### 2.3. Günlük gürültü maruziyet düzeyi

Çalışanın maruziyeti, sekiz saatlik bir iş gününe normalize edilmiş **günlük gürültü maruziyet düzeyi** (L_EX,8h) ile ifade edilir.
Tek bir düzeyde T saat maruziyet için:

**L_EX,8h = L_Aeq,T + 10 log₁₀ (T / 8)** {{neden: Maruziyet süresini standart iş gününe oranlayarak eşdeğer düzeyi düzelt}}

Farklı düzeylerde farklı sürelerle maruziyet varsa:

**L_EX,8h = 10 log₁₀ [ (1/8) Σ Tᵢ × 10^(Lᵢ/10) ]** {{neden: Farklı süre ve düzeyleri zaman ağırlıklı enerji ortalamasıyla birleştir}}

Bu hesaplama **eşit enerji ilkesine** dayanır: düzey 3 dB arttığında aynı enerjiye ulaşmak için süre yarıya iner.

**Örnek 4.** Bir çalışan 91 dB(A) gürültüde günde 2 saat çalışmakta, günün geri kalanında gürültüye maruz kalmamaktadır.
L_EX,8h = 91 + 10 log (2/8) = 91 − 6 ≈ **85 dB(A)**. {{neden: Gürültü düzeyi ve süreyi günlük maruziyet formülüne yerleştir}}

**Örnek 5.** Bir çalışan günde 2 saat 90 dB(A), 6 saat 80 dB(A) gürültüde çalışmaktadır.
L_EX,8h = 10 log [(2 × 10^9 + 6 × 10^8) / 8] = 10 log (3,25 × 10^8) ≈ **85,1 dB(A)**. {{neden: İki dönemdeki süre ve düzeyleri çoklu maruziyet formülüne yerleştir}}

**Örnek 6.** 94 dB(A) düzeyindeki bir ortamda, günlük maruziyetin 85 dB(A)'yı aşmaması için izin verilebilecek süre:
T = 8 / 10^((94 − 85)/10) = 8 / 10^0,9 ≈ **1 saat.**

## 3. Gürültünün sağlık etkileri

### 3.1. İşitme sistemi üzerindeki etkiler

- **Geçici eşik kayması**: Yüksek gürültüden sonra işitmenin geçici olarak azalması; dinlenmeyle düzelir. Kulakta dolgunluk ve
  çınlama hissi eşlik edebilir.
- **Kalıcı eşik kayması (gürültüye bağlı işitme kaybı)**: Uzun süreli maruziyet sonucunda iç kulaktaki tüy hücrelerinin hasar görmesiyle
  oluşur. **Geri dönüşsüzdür.** Odyogramda tipik olarak **4000 Hz civarında bir çentik** ile başlar, zamanla konuşma frekanslarına
  yayılır. Kişi başlangıçta fark etmez; fark ettiğinde konuşmayı anlamakta güçlük çekmeye başlar.
- **Akustik travma**: Patlama gibi çok yüksek düzeyli ani bir sesin kulak zarında ve iç kulakta oluşturduğu ani hasar.
- **Kulak çınlaması (tinnitus)**: Kalıcı olabilir ve yaşam kalitesini ciddi biçimde etkiler.

### 3.2. İşitme dışı etkiler

- İletişimin bozulması, uyarı seslerinin duyulmaması nedeniyle **kaza riskinde artış**,
- Stres, sinirlilik, yorgunluk, dikkat ve konsantrasyon bozukluğu,
- Kan basıncında artış gibi kardiyovasküler etkiler,
- Uyku bozuklukları.

Bazı kimyasallar (örneğin bazı organik çözücüler) ve titreşimle birlikte maruziyet işitme kaybı riskini artırabilir.

## 4. Gürültü Yönetmeliği

Çalışanların Gürültü ile İlgili Risklerden Korunmalarına Dair Yönetmelik, maruziyet değerlerini şöyle belirler:

| Değer | Günlük maruziyet (L_EX,8h) | Tepe ses basıncı |
|---|---|---|
| Maruziyet sınır değeri | 87 dB(A) | 140 dB(C) (200 Pa) |
| En yüksek (üst) maruziyet eylem değeri | 85 dB(A) | 137 dB(C) (140 Pa) |
| En düşük (alt) maruziyet eylem değeri | 80 dB(A) | 135 dB(C) (112 Pa) |

Önemli kurallar:

- **Maruziyet sınır değerinin** uygulanmasında, çalışanın kullandığı **kulak koruyucunun sağladığı koruma dikkate alınır**; yani
  kulaktaki etkin maruziyet 87 dB(A)'yı hiçbir şekilde aşmamalıdır.
- **Eylem değerlerinde** ise kulak koruyucunun etkisi **dikkate alınmaz**; ortam maruziyeti esas alınır.

Eylem değerleri aşıldığında yapılacaklar özetle şöyledir:

| Durum | İşverenin yükümlülükleri |
|---|---|
| Alt eylem değeri (80 dB(A)) aşıldığında | Kulak koruyucu donanımı çalışanların kullanımına sunmak; çalışanları riskler, ölçüm sonuçları, KKD kullanımı ve sağlık gözetimi konusunda bilgilendirmek ve eğitmek; önleyici amaçlı işitme testi imkânı sağlamak |
| Üst eylem değeri (85 dB(A)) aşıldığında | Teknik ve organizasyonel önlemlerden oluşan bir program hazırlayıp uygulamak; kulak koruyucuların **kullanılmasını sağlamak** ve denetlemek; bu alanları işaretlemek ve gerekiyorsa girişi sınırlamak; sağlık gözetimi (işitme testleri) yapmak |
| Sınır değer (87 dB(A)) aşıldığında | Maruziyeti derhal sınır değerin altına indirecek önlemleri almak, aşılmanın nedenlerini belirlemek ve tekrarını önlemek |

Ayrıca işveren, gürültü düzeylerini **ölçtürmek** ve risk değerlendirmesinde gürültüyü ele almakla yükümlüdür. Ölçümler yetkili
laboratuvarlarca uygun yöntemlerle yapılır.

## 5. Gürültü kontrolü

Gürültü kontrolünde de kontrol hiyerarşisi geçerlidir. Gürültü "kaynak → yayılma yolu → alıcı" zinciriyle ele alınır:

### 5.1. Kaynakta kontrol (en etkili)

- Daha sessiz makine ve yöntem seçimi (satın alma şartnamesine gürültü düzeyi yazılması),
- Darbe yerine pres, perçin yerine kaynak gibi daha sessiz süreçler,
- Düzenli bakım (gevşek parçalar, aşınmış rulmanlar, yağlama),
- Titreşen yüzeylerin sönümlenmesi, makinelerin titreşim yalıtıcıları üzerine oturtulması,
- Fan ve pompa hızlarının düşürülmesi, hava çıkışlarına susturucu takılması.

### 5.2. Yayılma yolunda kontrol

- Makinenin **ses yalıtımlı kabin** içine alınması,
- **Akustik bariyerler** ve paravanlar,
- Duvar ve tavanlarda **ses yutucu** malzemeler (yansımayı azaltır),
- Gürültülü makinelerin diğer çalışma alanlarından uzaklaştırılması.

### 5.3. Alıcıda kontrol

- Çalışanlar için ses yalıtımlı **kontrol odaları**,
- Maruziyet süresinin sınırlandırılması ve **rotasyon** (idari önlem),
- **Kulak koruyucular** (son çare): kulak tıkaçları ve kulaklıklar (manşonlar). Koruyucunun gürültü azaltma değeri (ör. SNR) ile
  ortamın gürültü düzeyi birlikte değerlendirilir; aşırı koruma da iletişimi ve uyarı seslerini engelleyebileceği için uygun değildir.

> ⚠️ Kulak koruyucunun etkinliği kullanım süresine çok bağlıdır. Gürültülü ortamda vardiyanın kısa bir bölümünde bile koruyucunun
> çıkarılması, eşit enerji ilkesi gereği etkin korumayı büyük ölçüde düşürür.

### 5.4. İşitme koruma programı

Etkili bir işitme koruma programı şu bileşenleri içerir: gürültü ölçümü ve haritalama, mühendislik önlemleri, gürültülü alanların
işaretlenmesi, uygun kulak koruyucu seçimi ve eğitimi, işe giriş ve periyodik **odyometrik** testler, kayıtların tutulması ve programın
düzenli gözden geçirilmesi.

### 5.5. Gürültü ölçümü

Gürültü riskinin doğru değerlendirilmesi güvenilir ölçüme dayanır. Başlıca ölçüm araçları şunlardır:

- **Ses düzeyi ölçer (sonometre)**: Belirli bir noktadaki anlık veya eşdeğer ses düzeyini ölçer. Ortam gürültü haritasının
  çıkarılmasında ve kaynakların belirlenmesinde kullanılır. Ölçüm, çalışanın kulak hizasında ve tipik çalışma konumunda yapılır.
- **Kişisel gürültü dozimetresi**: Çalışanın üzerine takılır ve vardiya boyunca maruz kaldığı gürültüyü kaydeder. Çalışanın farklı
  ortamlarda dolaştığı işlerde (bakım, depo, saha işleri) en doğru maruziyet bilgisini verir.
- **Oktav bandı analizörü**: Gürültünün frekans bileşenlerini gösterir; uygun kabin, bariyer ve kulak koruyucu seçiminde yararlıdır.

Ölçüm planlanırken vardiyanın tipik bir gününü temsil eden süre seçilmeli, makinelerin farklı çalışma modları (rölanti, tam yük)
dikkate alınmalı, ölçüm cihazlarının kalibrasyonu kontrol edilmelidir. Ölçüm sonuçları risk değerlendirmesine, işitme koruma
programına ve işyeri hekiminin sağlık gözetimi planına girdi oluşturur. Ölçümler, önlemler alındıktan sonra etkinliğin doğrulanması
için ve süreçte önemli bir değişiklik olduğunda tekrarlanır.

**Örnek 6b.** Bir bakım teknisyeni vardiyası boyunca kompresör dairesi, atölye ve ofis arasında dolaşmaktadır. Sabit noktalardaki
sonometre ölçümleri sırasıyla 96, 84 ve 60 dB(A)'dır. Teknisyenin her alanda ne kadar kaldığı günden güne değiştiği için en doğru
değerlendirme kişisel dozimetreyle yapılır; dozimetre sonuçları birkaç farklı günde tekrarlanarak temsil edici bir L_EX,8h elde
edilir.

## 6. Titreşim

### 6.1. Tanım ve türleri

**Titreşim**, bir cismin denge konumu etrafındaki salınım hareketidir. İSG açısından iki tür titreşim önemlidir:

- **El-kol titreşimi**: El ile kullanılan titreşimli aletlerden (pnömatik kırıcı, darbeli matkap, taşlama makinesi, motorlu testere,
  beton vibratörü) el ve kola iletilen titreşim.
- **Bütün vücut titreşimi**: Oturulan veya ayakta durulan yüzeyden (iş makinesi koltuğu, forklift, kamyon, traktör, titreşen platform)
  tüm vücuda iletilen titreşim.

Titreşim büyüklüğü **ivme** (m/s²) ile ifade edilir. Günlük maruziyet, sekiz saatlik referans süreye normalize edilmiş **A(8)** değeri
ile değerlendirilir:

**A(8) = a × √(T / 8)** {{neden: Titreşim ivmesini maruziyet süresinin iş gününe oranının kareköküyle ölçeklendir}}

Burada a, frekans ağırlıklı titreşim ivmesi (m/s²), T günlük maruziyet süresidir (saat).

### 6.2. Sağlık etkileri

- **El-kol titreşimi**: Parmaklarda damar bozuklukları (**titreşime bağlı beyaz parmak hastalığı**, Raynaud fenomeni benzeri tablolar),
  his kaybı ve uyuşma gibi sinir hasarları, kavrama gücünde azalma, kas, eklem ve kemik bozuklukları. Soğuk ortam belirtileri artırır.
- **Bütün vücut titreşimi**: Bel ağrısı ve omurga rahatsızlıkları başta olmak üzere kas-iskelet sistemi sorunları; uzun süreli
  maruziyette sindirim sistemi ve dolaşım sorunları; yorgunluk ve dikkat azalması.

### 6.3. Titreşim Yönetmeliği değerleri

Çalışanların Titreşimle İlgili Risklerden Korunmalarına Dair Yönetmelik'e göre sekiz saatlik referans süre için:

| Titreşim türü | Maruziyet eylem değeri | Maruziyet sınır değeri |
|---|---|---|
| El-kol titreşimi | 2,5 m/s² | 5 m/s² |
| Bütün vücut titreşimi | 0,5 m/s² | 1,15 m/s² |

Eylem değeri aşıldığında işveren, titreşim maruziyetini ve bundan kaynaklanan riskleri en aza indirmek için teknik ve organizasyonel
önlemlerden oluşan bir program hazırlar ve uygular; çalışanları bilgilendirir, eğitir ve sağlık gözetimine tabi tutar. Sınır değer
hiçbir şekilde aşılmamalıdır.

**Örnek 7.** Titreşim ivmesi 5 m/s² olan bir kırıcıyla günde 2 saat çalışılıyor:
A(8) = 5 × √(2/8) = 5 × 0,5 = **2,5 m/s²** → eylem değerine eşit; önlem programı gereklidir. {{neden: İvme ve süreyi günlük titreşim maruziyet formülüne yerleştirip eylem değeriyle karşılaştır}}

**Örnek 8.** 8 m/s² ivmeli bir aletle günde 1 saat çalışma: A(8) = 8 × √(1/8) ≈ **2,83 m/s²** → eylem değeri aşılmıştır.

**Örnek 9.** 4 m/s² ivmeli bir aletle eylem değerini aşmamak için izin verilen süre: T = 8 × (2,5/4)² ≈ **3,1 saat**; sınır değeri
aşmamak için ise ivme 5 m/s²'nin altında olduğundan tam vardiya çalışılsa bile sınır aşılmaz.

### 6.4. Titreşim kontrolü

- Daha düşük titreşimli alet ve makine seçimi; işin titreşimli alet gerektirmeyen bir yöntemle yapılması,
- Titreşim sönümleyici tutamaklar, süspansiyonlu koltuklar,
- Aletlerin düzenli bakımı (körelmiş uçlar titreşimi artırır),
- Maruziyet süresinin sınırlandırılması ve rotasyon,
- Ellerin sıcak tutulması (soğukta eldiven), kavrama kuvvetinin azaltılması,
- İş makinelerinde zemin bakımı, hız ve lastik basıncı kontrolü,
- Sağlık gözetimi ve erken belirtilerin bildirilmesi için eğitim.

Titreşim önleyici olarak pazarlanan eldivenlerin etkinliği sınırlıdır ve frekansa bağlıdır; tek başına yeterli bir önlem değildir.

## Özet

- Desibel logaritmik bir ölçektir: +3 dB enerjinin iki katı, +10 dB on katıdır. Kaynakların toplamı L = 10 log Σ 10^(Lᵢ/10) ile
  hesaplanır; iki eşit kaynak +3 dB, n eşit kaynak +10 log n dB ekler.
- Günlük maruziyet L_EX,8h = L + 10 log (T/8); eşit enerji ilkesinde düzey 3 dB artınca süre yarıya iner.
- Gürültüye bağlı işitme kaybı kalıcıdır, 4000 Hz çentiğiyle başlar ve önlenebilir.
- Gürültü Yönetmeliği: alt eylem 80 dB(A), üst eylem 85 dB(A), sınır 87 dB(A); tepe değerleri 135, 137, 140 dB(C). Sınır değerde kulak
  koruyucunun etkisi hesaba katılır, eylem değerlerinde katılmaz.
- Gürültü kontrolü kaynak, yayılma yolu ve alıcı sırasıyla yapılır; kulak koruyucu son çaredir.
- Titreşim: el-kol eylem 2,5, sınır 5 m/s²; bütün vücut eylem 0,5, sınır 1,15 m/s². A(8) = a √(T/8).
