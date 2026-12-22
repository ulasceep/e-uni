# Basınç ve Akışkan Statiği

Bir dalgıcın kulaklarında hissettiği baskı, bir barajın dibindeki büyük yük, bir lastiğin içindeki hava ve tansiyon aletinin
gösterdiği değer aynı büyüklükle ilgilidir: **basınç**. Bu hafta durgun bir akışkanda basıncın nasıl dağıldığını, derinlikle
neden arttığını, mutlak ve gösterge basıncı arasındaki farkı ve basıncı ölçmek için kullanılan barometre ile manometreleri
inceliyoruz. Manometre problemleri sınavların vazgeçilmez sorularıdır; burada öğreneceğimiz "adım adım ilerleme" yöntemi
en karmaşık manometrede bile işe yarar.

## 1. Basınç kavramı

**Basınç**, bir akışkanın birim alana uyguladığı normal (dik) kuvvettir: **P = F / A**. Birimi **Pa = N/m²**'dir.
Uygulamada kPa ve MPa, ayrıca bar (1 bar = 100 kPa) ve atm (1 atm = 101,325 kPa) kullanılır.

Katılardaki normal gerilmenin akışkanlardaki karşılığı basınçtır. Ancak önemli bir fark vardır: durgun akışkanda kayma gerilmesi
olmadığından basınç **yönden bağımsızdır**.

### 1.1 Bir noktada basınç: Pascal'ın yasası

Durgun bir akışkandan küçük bir üçgen prizma (kama) şeklinde eleman ayıralım. Elemanın x, z yüzeylerine ve eğik yüzeyine etkiyen
basınç kuvvetleri ile ağırlığı arasında kuvvet dengesi yazılır. Eleman boyutları sıfıra götürüldüğünde ağırlık terimi (hacimle
orantılı) yüzey kuvvetlerinden (alanla orantılı) daha hızlı sıfıra gider ve sonuçta **P_x = P_z = P_n** elde edilir.

Sonuç: **Durgun bir akışkanın bir noktasındaki basınç her yönde aynıdır.** Basınç vektör değil, skaler bir büyüklüktür;
basınç kuvveti ise yüzeye dik etkiyen bir vektördür.

### 1.2 Mutlak, gösterge ve vakum basıncı

- **Mutlak basınç (P_mutlak):** Mutlak vakuma (sıfır basınç) göre ölçülen gerçek basınç.
- **Gösterge (efektif) basıncı (P_gösterge):** Yerel atmosfer basıncına göre ölçülen basınç: **P_gösterge = P_mutlak − P_atm**.
- **Vakum basıncı (P_vakum):** Atmosfer basıncının altındaki basınçlar için: **P_vakum = P_atm − P_mutlak**.

Lastik basınç ölçerleri ve çoğu manometre gösterge basıncını okur. Termodinamik bağıntılarda ve ideal gaz denkleminde mutlak
basınç kullanılır.

**Örnek:** Atmosfer basıncı 100 kPa olan bir yerde bir vakum ölçer 30 kPa okuyorsa mutlak basınç 100 − 30 = **70 kPa**'dır.

## 2. Hidrostatik temel denklem

Durgun bir akışkandan dx, dy, dz boyutlarında küçük bir dikdörtgen eleman alalım; z ekseni düşey yukarı yönde olsun. Elemana
etkiyen kuvvetler yalnızca yüzeylerdeki basınç kuvvetleri ve ağırlıktır. Yatay yönlerde başka kuvvet olmadığından basınç yatay
olarak değişmez: ∂P/∂x = ∂P/∂y = 0. Düşey yönde:

P·dx dy − (P + (∂P/∂z)dz)·dx dy − ρg·dx dy dz = 0 ⇒ {{neden: Akışkan elemanına etkiyen düşey basınç ve ağırlık kuvvetlerini dengele}}

**dP/dz = −ρg = −γ** {{neden: Denge denklemini eleman hacmine bölüp sadeleştir}}

Eksi işareti, yukarı çıktıkça basıncın azaldığını gösterir. Sabit yoğunluklu bir akışkanda (sıvılar) integral alınırsa:

**P₂ − P₁ = −ρg(z₂ − z₁)**  ya da serbest yüzeyden h derinlikte  **P = P₀ + ρgh**

Burada P₀ serbest yüzeydeki basınçtır (açık kapta P_atm). Gösterge basıncı ise doğrudan **P_gösterge = ρgh**'dir.

Önemli sonuçlar:
- Basınç yalnızca derinliğe bağlıdır; kabın şekline bağlı değildir. Aynı sıvı içinde aynı yatay düzlemdeki noktalar aynı basınçtadır (sürekli aynı akışkanla bağlantılı olmak şartıyla).
- Bu durum **hidrostatik paradoks** olarak bilinir: tabanları eşit, şekilleri farklı kaplarda sıvı yüksekliği aynıysa taban basınçları da aynıdır.
- Basınç **yükseklik** olarak da ifade edilebilir: **h = P/(ρg)** (basınç yükü). Örneğin 98,1 kPa ≈ 10 m su sütunu.

**Örnek:** Açık bir su deposunda (ρ = 1000 kg/m³) 10 m derinlikteki gösterge basıncı P = ρgh = 1000·9,81·10 = **98,1 kPa**;
atmosfer basıncı 101,325 kPa ise mutlak basınç ≈ **199,4 kPa** olur.

**Örnek (dalgıç):** Deniz suyunda (ρ = 1025 kg/m³) 30 m derinlikte gösterge basıncı 1025·9,81·30 ≈ **301,7 kPa**; mutlak basınç
≈ 403 kPa'dır. Yani dalgıç yüzeydekinin yaklaşık dört katı basınca maruz kalır.

### 2.1 Katmanlı akışkanlar

Birbirine karışmayan birden fazla sıvı üst üste duruyorsa her katman için ρgh ayrı hesaplanıp toplanır:

**P_taban = P₀ + ρ₁gh₁ + ρ₂gh₂ + …** {{neden: Üst yüzey basıncına her katmanın hidrostatik basıncını ekle}}

### 2.2 Gazlarda basınç değişimi

Gazların yoğunluğu küçük olduğundan birkaç metre yükseklik farkında basınç değişimi ihmal edilebilir; bir tanktaki gaz basıncı
her yerde aynı kabul edilir. Ancak atmosfer gibi büyük yükseklik farklarında yoğunluğun değişimi dikkate alınmalıdır.
İdeal gaz ρ = P/(RT) ile dP/dz = −Pg/(RT) olur. **İzotermal** atmosfer kabulüyle:

**P = P₀·exp(−gz/(RT))** {{neden: İzotermal ideal gazda hidrostatik denklemin integralini al}}

**Örnek:** Deniz seviyesinde 101,325 kPa ve T = 288 K sabit kabulüyle 1000 m yükseklikte P = 101,325·exp(−9,81·1000/(287·288)) ≈ **90,0 kPa**.
Gerçek atmosferde sıcaklık yükseklikle azaldığından (troposferde yaklaşık 6,5 K/km) standart atmosfer tabloları kullanılır.

## 3. Pascal ilkesi ve hidrolik kaldıraç

Kapalı bir kaptaki durgun akışkanın bir noktasına uygulanan basınç artışı akışkanın her noktasına aynen iletilir. Hidrolik
kaldıraç (kriko, hidrolik fren, pres) bu ilkeye dayanır: iki piston aynı yükseklikte ise P₁ = P₂ ⇒ F₁/A₁ = F₂/A₂ ⇒

**F₂ / F₁ = A₂ / A₁** {{neden: İki pistondaki basınçları Pascal ilkesiyle eşitle}}

Alan oranına **ideal mekanik kazanç** denir. Kuvvet artar ama büyük piston daha az yol alır; iş (F·s) korunur.

**Örnek:** Küçük piston çapı 2 cm, büyük piston çapı 10 cm olan bir krikoda küçük pistona 400 N uygulanırsa
F₂ = 400·(10/2)² = **10 000 N** kaldırılabilir.

## 4. Barometre ve atmosfer basıncı

**Barometre** atmosfer basıncını ölçer. Torricelli barometresinde bir ucu kapalı, cıvayla doldurulmuş tüp cıva kabına ters çevrilir.
Tüpün üstünde neredeyse vakum oluşur (cıvanın buhar basıncı çok küçüktür). Kaptaki serbest yüzeyden h yüksekliğindeki sütun için:

**P_atm = ρgh** {{neden: Atmosfer basıncını sıvı sütununun hidrostatik basıncına eşitle}}

- 760 mm cıva sütunu (ρ = 13 600 kg/m³): P_atm = 13 600·9,81·0,76 ≈ **101,4 kPa**. Standart atmosfer 760 mmHg = 101,325 kPa'dır. {{neden: Cıva yüksekliğini metreye çevirip hidrostatik basınç formülüne koy}}
- Su barometresi yapılsaydı gereken sütun h = 101 325/(1000·9,81) ≈ **10,3 m** olurdu. Cıvanın tercih edilme nedeni yüksek yoğunluğudur. {{neden: Atmosfer basıncını suyun özgül ağırlığına böl}}
- Tüp kesit alanı sonucu etkilemez; yalnızca kılcal etkileri azaltmak için yeterince geniş olmalıdır.

Barometreyle yükseklik ölçülebilir: bir binanın tabanında 755 mmHg, çatısında 720 mmHg okunuyorsa ve hava yoğunluğu 1,18 kg/m³
ise ρ_hava·g·H = ρ_Hg·g·Δh ⇒ H = (0,035·13 600)/1,18 ≈ **403 m**. {{neden: Hava ve cıva sütunu basınç eşitliğinden g'leri sadeleştirip H'yi çek}}

## 5. Manometreler

### 5.1 Temel ilke ve adım adım yöntem

**Manometre**, bir veya birkaç akışkan sütunuyla basınç ölçen cihazdır. Çözümde şu kural kullanılır:

**Bir noktadan başlanır; aynı akışkan içinde aşağı inildikçe ρgh eklenir, yukarı çıkıldıkça ρgh çıkarılır; bitiş noktasına
ulaşıldığında basınç oraya eşitlenir.**

P₁ + ρ₁gh₁ − ρ₂gh₂ + ρ₃gh₃ − … = P_son {{neden: Aşağı inerken basınç ekle, yukarı çıkarken çıkar}}

Dikkat edilecek noktalar:
- Aynı akışkan içinde aynı yatay seviyedeki noktalar aynı basınçtadır; farklı akışkanlarda bu geçerli değildir.
- Gaz sütunlarının katkısı genellikle ihmal edilir (ρ_gaz çok küçük).
- Akışkan arayüzlerinde yükseklikler dikkatle okunmalıdır.

### 5.2 Basit U-borulu manometre

Bir tanktaki gaz basıncını ölçmek için U-borunun bir kolu tanka bağlanır, diğer kolu atmosfere açıktır. Manometre sıvısının
yoğunluğu ρ ve iki kol arasındaki seviye farkı h ise:

**P_gaz = P_atm + ρgh** {{neden: Aynı seviyedeki basınçları eşitleyip gaz basıncını yaz}}

**Örnek:** Manometre sıvısının bağıl yoğunluğu 0,9, seviye farkı 40 cm, atmosfer basıncı 98 kPa ise
P = 98 + 900·9,81·0,4/1000 ≈ **101,5 kPa** (mutlak).

### 5.3 Çok akışkanlı manometre

Bir su borusundaki A noktası manometreye bağlı olsun. A'dan başlayarak suyun içinde h_w = 0,3 m aşağı, cıva içinde h_Hg = 0,25 m yukarı,
yağ (SG = 0,85) içinde h_yağ = 0,4 m yukarı çıkılıp atmosfere açık uca ulaşılıyor (P_atm = 100 kPa):

P_A + ρ_w g h_w − ρ_Hg g h_Hg − ρ_yağ g h_yağ = P_atm {{neden: A noktasından atmosfere kadar manometre boyunca basınçları topla}}

P_A = 100 − 1000·9,81·0,3/1000 + 13 600·9,81·0,25/1000 + 850·9,81·0,4/1000 ≈ 100 − 2,94 + 33,35 + 3,34 ≈ **133,7 kPa** {{neden: P_A'yı yalnız bırak, terimleri kilopaskala çevirip topla}}

### 5.4 Diferansiyel manometre

İki nokta arasındaki basınç farkını ölçer. Örneğin su taşıyan bir borunun iki kesiti arasına bağlanmış cıvalı U-boru,
seviye farkı h ve iki nokta aynı yükseklikte ise:

**P₁ − P₂ = (ρ_Hg − ρ_su)·g·h** {{neden: İki nokta arasındaki manometre denklemini sadeleştir}}

**Örnek:** h = 20 cm ⇒ P₁ − P₂ = (13 600 − 1000)·9,81·0,2 ≈ **24,7 kPa**. {{neden:  ¦ Yüksekliği metreye çevirip diferansiyel manometre formülüne koy}}

> ⚠️ Diferansiyel manometrede borudaki akışkanın sütun katkısını ihmal etmek en yaygın hatadır. Sonuçtaki (ρ_m − ρ_akışkan)
> terimi bu katkıdan gelir. Ölçülen akışkan gaz ise ρ_akışkan ihmal edilebilir.

### 5.5 Eğik manometre

Küçük basınç farklarını ölçmek için manometre kolu yatayla θ açısı yapacak şekilde eğilir. Kol boyunca okunan uzunluk L ise
düşey yükseklik h = L·sin θ'dır. Böylece küçük bir h, daha uzun ve daha kolay okunan bir L'ye dönüşür; okuma hassasiyeti 1/sin θ kat artar.

**Örnek:** 30° eğik bir su manometresinde L = 20 cm okunuyorsa h = 0,2·sin 30° = 0,1 m ve ΔP = 1000·9,81·0,1 ≈ **981 Pa**.

## 6. Diğer basınç ölçüm cihazları

- **Bourdon tüpü:** Eğri, yassı bir metal tüp basınç altında düzleşmeye çalışır; ucuna bağlı ibre gösterge basıncını gösterir. Sanayide en yaygın mekanik göstergedir.
- **Basınç dönüştürücüler (transdüserler):** Basıncı elektrik sinyaline çevirir. Gerinim ölçerli (strain gauge) ve **piezoelektrik** tipler vardır. Piezoelektrik dönüştürücüler hızlı basınç değişimlerini ölçmede kullanılır.
- **Ölü ağırlık test cihazı:** Bilinen ağırlıkların piston üzerine uyguladığı basınçla diğer cihazları kalibre etmek için kullanılır.

## 7. Çözümlü örnek: tank ve manometre

Kapalı bir tankın üst kısmında basınçlı hava, altında 2 m derinliğinde su vardır. Tankın tabanındaki gösterge 50 kPa okuyor.
Üstteki havanın gösterge basıncı nedir? Taban basıncı P_taban = P_hava + ρgh ⇒ P_hava = 50 − 1000·9,81·2/1000 = 50 − 19,62 = **30,38 kPa** (gösterge). {{neden:  ¦ Taban basıncından su sütununun kilopaskal basıncını çıkar}}

Aynı tanktaki havaya bağlı cıvalı açık bir U-boru manometrede (hava sütununun katkısı ihmal) seviye farkı ne olur?
h = P_hava/(ρ_Hg g) = 30 380/(13 600·9,81) ≈ **0,228 m**.

## 8. Ek çözümlü örnekler

### Örnek 1: Kot farkı olan diferansiyel manometre

Su taşıyan iki boru (A ve B) arasına cıvalı bir U-boru bağlanmıştır. B borusu A'dan 0,5 m yüksektedir. A'dan su içinde 0,4 m
aşağı inildiğinde cıva arayüzüne ulaşılıyor; diğer koldaki cıva yüzeyi bu arayüzden 0,2 m yukarıdadır.

Çözüm adımları:
1. Diğer koldaki cıva yüzeyi A'nın 0,4 − 0,2 = 0,2 m altındadır. Buradan B'ye kadar su içinde 0,2 + 0,5 = 0,7 m çıkılır. {{neden: -}}
2. Denklem: P_A + ρ_w g(0,4) − ρ_Hg g(0,2) − ρ_w g(0,7) = P_B. {{neden: A'dan B'ye inerken ekle, çıkarken çıkar}}
3. P_A − P_B = ρ_Hg g(0,2) + ρ_w g(0,3) = 26 683 + 2943 ≈ **29,6 kPa**. {{neden: P_B'yi sola, su terimlerini birleştirip sağa al}}

Bu örnekte borular aynı seviyede olsaydı sonuç (ρ_Hg − ρ_w)g(0,2) ≈ 24,7 kPa olurdu. Kot farkının ihmal edilmesi yaklaşık
5 kPa'lık bir hata doğururdu.

### Örnek 2: Katmanlı tank ve piyezometreler

Kapalı bir tankta en üstte gösterge basıncı 25 kPa olan hava, altında 1 m yağ (SG = 0,8), en altta 2 m su vardır.

- Yağ–su arayüzündeki basınç: 25 000 + 800·9,81·1 = **32 848 Pa**.
- Taban basıncı: 32 848 + 1000·9,81·2 = **52 468 Pa**.
- Tabana bağlı açık bir piyezometre tüpünde su, tabandan h = 52 468/(1000·9,81) ≈ **5,35 m** yükselir.

**Piyezometre**, bir noktadaki basıncı o noktadaki akışkanın açık bir tüpte yükseldiği sütun olarak gösteren en basit basınç
ölçerdir. Yalnızca sıvılarda ve görece küçük gösterge basınçlarında kullanılabilir; gazlarda kullanılamaz, çünkü gaz tüpten kaçar.

### Örnek 3: Sıcaklığı yükseklikle değişen atmosfer

Troposferde (yaklaşık 11 km'ye kadar) sıcaklık doğrusal olarak azalır: T = T₀ − Bz (T₀ = 288,15 K, B = 0,0065 K/m).
Hidrostatik denklem ideal gaz bağıntısıyla birleştirilirse:

dP/P = −(g/R)·dz/(T₀ − Bz) ⇒ **P = P₀(1 − Bz/T₀)^(g/RB)** {{neden: Değişkenleri ayırıp sıcaklığı yükseklik fonksiyonu olarak yaz ¦ İki tarafın integralini alıp üstel biçimde düzenle}}

Hava için g/(RB) = 9,81/(287·0,0065) ≈ 5,26. 5000 m'de P ≈ 101,325·(0,8872)^5,26 ≈ **54,0 kPa** bulunur. Aynı yükseklik için
izotermal (288 K) model 56,0 kPa verir. Fark, soğuyan havanın daha yoğun olması ve basıncın daha hızlı düşmesinden kaynaklanır. {{neden: Hava sabitlerini yerine koyarak üs katsayısını bul ¦ Yüksekliği ve üs katsayısını basınç bağıntısında yerine koy}}

### Örnek 4: Değişken yoğunluklu sıvı

Bir güneş havuzunda tuz derişimi derinlikle arttığından yoğunluk ρ = ρ₀(1 + ah) biçiminde değişir. Bu durumda ρgh kullanılamaz;
dP/dh = ρg ifadesinin integrali alınır: P = ρ₀g(h + ah²/2). ρ₀ = 1000 kg/m³, a = 0,02 m⁻¹ için 5 m derinlikte
P ≈ **51,5 kPa** (sabit yoğunlukla 49,1 kPa).

### Örnek 5: Okyanus tabanındaki basınç

Deniz suyunun yoğunluğu 1025 kg/m³ ve sabit kabul edilsin. 1000 m derinlikteki gösterge basıncı

P_g = ρgh = 1025·9,81·1000 ≈ **10,06 MPa** {{neden: Deniz suyu yoğunluğu ve derinliği hidrostatik formüle yerleştir}}

Mutlak basınç, 101,325 kPa atmosfer basıncı eklenerek ≈ **10,16 MPa** bulunur. Her 10 m derinlik yaklaşık bir atmosfer ekler; bu nedenle derin deniz araçlarının gövdeleri çok dayanıklı yapılır. Gerçekte suyun sıkıştırılabilirliği yoğunluğu derinlikle biraz artırır; ancak bu etki bu derinlikte yüzde birin altındadır.

## 9. Basınç ölçümünde dikkat edilecekler

- Manometre problemlerinde sona kadar sembolik ilerleyip sayıları en sonda yerleştirmek hem hata riskini azaltır hem de değerlendirmeyi kolaylaştırır.
- Atmosfer basıncı verilmemişse sonucu gösterge basıncı olarak vermek uygundur.
- Kılcal etkilerin okuma hatasını önlemek için manometre tüplerinin çapı birkaç milimetreden büyük seçilir.
- Yoğunluğu çok büyük manometre sıvısı (cıva) büyük basınç farkları için, yoğunluğu küçük sıvılar (su, alkol) ve eğik tüpler küçük farklar için uygundur.

## Özet

- Basınç P = F/A, skalerdir; durgun akışkanda bir noktada her yönde eşittir.
- P_gösterge = P_mutlak − P_atm; P_vakum = P_atm − P_mutlak. {{neden: -}}
- Hidrostatik denklem dP/dz = −ρg; sıvıda P = P₀ + ρgh. Basınç kabın şekline bağlı değildir. {{neden: -}}
- Atmosferde izotermal kabulle P = P₀ exp(−gz/RT).
- Hidrolik kaldıraçta F₂/F₁ = A₂/A₁.
- Barometrede P_atm = ρ_Hg g h; 760 mmHg ≈ 101,3 kPa, su sütunu ≈ 10,3 m.
- Manometrede aşağı inerken +ρgh, yukarı çıkarken −ρgh; diferansiyel manometrede ΔP = (ρ_m − ρ)gh; eğik manometrede h = L sin θ.

## Sınavda nasıl çıkar?

- Çok akışkanlı manometrelerde bir noktanın basıncını ya da iki nokta arasındaki farkı bulma.
- Gösterge/mutlak/vakum dönüşümleri ve barometre ile yükseklik hesabı.
- Hidrolik kriko kuvvet oranı.
- Katmanlı sıvılarla dolu tankta taban basıncı.
- Hidrostatik denklemin türetilmesi ve basıncın yönden bağımsızlığının açıklanması.
