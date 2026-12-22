# Kütle Korunumu ve Bernoulli Denklemi

Bu hafta akışkanlar mekaniğinin en çok kullanılan iki aracını öğreniyoruz. Birincisi **kütlenin korunumu**: bir boruya giren su,
bir yerde birikmiyorsa çıkmak zorundadır. Bu basit ilke, hortumun ucunu sıkıştırdığımızda suyun neden hızlandığını açıklar.
İkincisi **Bernoulli denklemi**: belirli koşullar altında akışkanın basıncı, hızı ve yüksekliği arasındaki dengeyi kuran bağıntı.
Bernoulli denklemi çok güçlü ama çok da kötüye kullanılan bir denklemdir; bu nedenle varsayımlarına özellikle dikkat edeceğiz.

## 1. Debi ve ortalama hız

### 1.1 Kütlesel debi

Bir kesitten birim zamanda geçen kütleye **kütlesel debi** denir. Küçük bir dA alanından geçen kütlesel debi dṁ = ρV_n dA'dır
(V_n: hızın yüzeye dik bileşeni). Tüm kesit için:

**ṁ = ∫_A ρV_n dA**  (kg/s) {{neden: Kesitten geçen birim kütle akısını alan boyunca integre et}}

### 1.2 Ortalama hız ve hacimsel debi

Hız genellikle kesit boyunca değişir (borunun merkezinde büyük, çeperde sıfır). **Ortalama hız**:

**V_ort = (1/A) ∫_A V_n dA** {{neden: Kesite dik hızın alan ortalamasını tanımla}}

Yoğunluk kesit boyunca sabitse ṁ = ρV_ort A olur. **Hacimsel debi**: **V̇ = V_ort A = ṁ/ρ** (m³/s).
Bu derste aksi söylenmedikçe "V" ile ortalama hızı kastedeceğiz. {{neden: Sabit yoğunluğu integral dışına çıkarıp ortalama hız tanımını uygula ¦ }}

**Örnek (bahçe hortumu):** İç çapı 2 cm olan bir hortumla 20 L'lik kova 50 s'de dolduruluyor. V̇ = 0,02/50 = 4×10⁻⁴ m³/s.
Hortumdaki ortalama hız V = V̇/A = 4×10⁻⁴/(π·0,01²) ≈ **1,27 m/s**. Ucuna çapı 8 mm olan bir lüle takılırsa (aynı debide)
çıkış hızı 4×10⁻⁴/(π·0,004²) ≈ **7,96 m/s** olur. {{neden: Kova hacmini dolma süresine bölerek hacimsel debiyi bul ¦ Hacimsel debiyi dairesel kesit alanına böl}}

## 2. Kontrol hacmi için kütle korunumu

Reynolds taşınım teoreminde B = m ve b = 1 alınırsa, sistemin kütlesi değişmediğinden (dm_sis/dt = 0):

**d/dt ∫_KH ρ dV + ∫_KY ρ(V⃗·n⃗) dA = 0** {{neden: Reynolds taşınım teoreminde kütle korunumunu uygulayıp sistem değişimini sıfıra eşitle}}

Sözle: **Kontrol hacmindeki kütlenin değişim hızı = giren kütlesel debi − çıkan kütlesel debi.**

Ayrık giriş ve çıkışlar için:

**dm_KH/dt = Σṁ_giriş − Σṁ_çıkış** {{neden: Ayrık giriş ve çıkışlar için kütle değişim hızını yaz}}

### 2.1 Daimi akış

Daimi akışta kontrol hacmi içindeki kütle değişmez:

**Σṁ_giriş = Σṁ_çıkış** {{neden: Daimi akışta kontrol hacmindeki kütle değişimini sıfırla}}

Tek giriş ve tek çıkışlı akışta: **ρ₁V₁A₁ = ρ₂V₂A₂**.

### 2.2 Sıkıştırılamaz akış

Yoğunluk sabitse kütle korunumu hacim korunumuna dönüşür:

**ΣV̇_giriş = ΣV̇_çıkış**, tek giriş-çıkışta **V₁A₁ = V₂A₂**

Dairesel kesitlerde V₂ = V₁(D₁/D₂)². Çap yarıya inerse hız dört katına çıkar.

**Örnek:** Çapı 10 cm olan borudan 2 m/s ile akan su, çapı 5 cm olan bir boruya geçiyor: V₂ = 2·(10/5)² = **8 m/s**.

**Örnek (sıkıştırılabilir):** Kesiti 0,05 m² olan bir kanala hava 1,5 kg/m³ yoğunluk ve 20 m/s hızla giriyor; kesiti 0,04 m²
olan çıkışta yoğunluk 1,2 kg/m³'tür. ρ₁V₁A₁ = ρ₂V₂A₂ ⇒ V₂ = 1,5·20·0,05/(1,2·0,04) ≈ **31,3 m/s**. Burada hacimsel debiler eşit değildir,
yalnızca kütlesel debiler eşittir. {{neden: Daimi akışta giriş ve çıkış kütlesel debilerini eşitle ¦ Eşitlikten çıkış hızı V₂ değerini çek}}

### 2.3 Daimi olmayan akış: tank doldurma

Çapı 1,5 m olan silindirik bir tanka üstten 0,01 m³/s su giriyor; tabandaki 5 cm çaplı borudan su 3 m/s ile çıkıyor.
Çıkış debisi V̇_ç = π·0,025²·3 ≈ 0,00589 m³/s. Kütle denklemi ρA_tank dh/dt = ρ(V̇_g − V̇_ç) ⇒
dh/dt = (0,01 − 0,00589)/(π·0,75²) ≈ **0,00233 m/s** (yaklaşık 2,3 mm/s yükselir). {{neden: Çıkış kesit alanını çıkış hızıyla çarp ¦ Tanktaki kütle değişim hızını giriş ve çıkış debileri farkına eşitle ¦ Yoğunlukları sadeleştirip dh/dt hızını çek}}

## 3. Mekanik enerji ve akış işi

Akan bir akışkan, basınç kuvvetlerine karşı hareket ettiği için **akış işi** (akış enerjisi) taşır: birim kütle başına P/ρ.
Bir akışkanın birim kütlesinin mekanik enerjisi:

**e_mek = P/ρ + V²/2 + gz** {{neden: Akış işi, kinetik ve potansiyel enerji terimlerini topla}}

- P/ρ: akış enerjisi (basınç enerjisi),
- V²/2: kinetik enerji,
- gz: potansiyel enerji.

İdeal (sürtünmesiz) bir akışta, pompa ya da türbin yoksa mekanik enerji korunur. Bernoulli denklemi bunun ifadesidir.

## 4. Bernoulli denkleminin türetilmesi

### 4.1 Akım çizgisi boyunca Newton'un ikinci yasası

Bir akım çizgisi boyunca s koordinatı, akım çizgisine dik doğrultuda n koordinatı tanımlayalım. Akım çizgisi boyunca uzunluğu ds,
kesiti dA olan küçük bir parçacık alalım. Viskoz kuvvetleri ihmal edersek parçacığa yalnızca basınç ve ağırlık etkir. Akım çizgisi
boyunca Newton'un ikinci yasası:

ρ dA ds · a_s = P dA − (P + dP) dA − ρg dA ds sin θ {{neden: Akım çizgisi boyunca net basınç ve ağırlık kuvvetini kütle ile ivmenin çarpımına eşitle}}

Burada sin θ = dz/ds ve daimi akışta a_s = V dV/ds'dir. Sadeleştirilirse:

**dP/ρ + V dV + g dz = 0**  (akım çizgisi boyunca Euler denklemi)

### 4.2 İntegral

Sıkıştırılamaz akışta (ρ sabit) integral alınırsa:

**P/ρ + V²/2 + gz = sabit (akım çizgisi boyunca)**

veya iki nokta arasında: **P₁/ρ + V₁²/2 + gz₁ = P₂/ρ + V₂²/2 + gz₂**

Bu, **Bernoulli denklemidir**.

### 4.3 Varsayımlar

Bernoulli denklemi ancak şu koşullar sağlandığında kullanılabilir:

1. **Daimi akış** (∂/∂t = 0).
2. **Sürtünmesiz akış** (viskoz etkiler ihmal edilebilir). Uzun borular, sınır tabakası içi ve ayrılma bölgeleri bu koşulu sağlamaz.
3. **Sıkıştırılamaz akış** (ρ sabit). Gazlarda yaklaşık Ma < 0,3.
4. **Aynı akım çizgisi** üzerindeki iki nokta. (Akış dönümsüzse sabit tüm akış alanında aynıdır.)
5. **Mil işi yok**: iki nokta arasında pompa, türbin, fan gibi enerji ekleyen ya da çeken bir eleman bulunmamalı.
6. **Isı geçişi yok** (ya da akışkanın iç enerjisini ve yoğunluğunu etkilemeyecek kadar küçük).

> ⚠️ Pompa, türbin, uzun ve sürtünmeli boru, ani genişleme gibi kayıplı elemanlar içeren problemlerde Bernoulli yerine 9. haftada
> göreceğimiz **enerji denklemi** kullanılır.

### 4.4 Akım çizgisine dik doğrultuda

Eğri akım çizgilerinde (eğrilik yarıçapı R) parçacığın merkezcil ivmesi V²/R'dir. Dik doğrultuda Newton yasası:

**∂P/∂n = ρV²/R** (n eğrilik merkezinden dışa doğru, yatay düzlemde)

Yani eğri akım çizgilerinde basınç dışa doğru artar. Örneğin su R = 0,5 m yarıçaplı bir yörüngede 5 m/s ile dönüyorsa basınç
gradyeni 1000·25/0,5 = **50 kPa/m**'dir. Düz ve paralel akım çizgilerinde (R → ∞) basınç akış doğrultusuna dik yönde hidrostatik
olarak değişir; bu, bir borudan atmosfere çıkan serbest jetin basıncının atmosfer basıncına eşit olmasının nedenidir.

## 5. Bernoulli denkleminin yorumları

### 5.1 Basınç biçimi: statik, dinamik ve durma basıncı

Denklem ρ ile çarpılırsa:

**P + ρV²/2 + ρgz = P₀ (sabit)** {{neden: Bernoulli denklemini yoğunlukla çarparak basınç biçiminde yaz}}

- **P: statik basınç**. Akışkanla birlikte hareket eden bir gözlemcinin ölçeceği gerçek termodinamik basınç.
- **ρV²/2: dinamik basınç**. Akışkan izantropik olarak durdurulduğunda oluşan basınç artışı.
- **ρgz: hidrostatik basınç** (referansa bağlı).

Statik ve dinamik basıncın toplamına **durma (toplam) basıncı** denir: **P_durma = P + ρV²/2**. Akışkanın tamamen durduğu nokta
**durma noktasıdır** (örneğin bir cismin burnu).

**Örnek:** 20 m/s hızla akan havanın (ρ = 1,2 kg/m³) dinamik basıncı ½·1,2·20² = **240 Pa**. 3 m/s ile akan suyun statik basıncı
150 kPa ise durma basıncı 150 + ½·1000·9/1000 = **154,5 kPa**'dır.

### 5.2 Yük (yükseklik) biçimi

Denklem g ile bölünürse her terim bir uzunluk olur:

**P/(ρg) + V²/(2g) + z = H (toplam yük)**

- P/(ρg): **basınç yükü**,
- V²/(2g): **hız yükü**,
- z: **kot (yükseklik) yükü**.

### 5.3 Hidrolik eğim çizgisi ve enerji çizgisi

- **Hidrolik eğim çizgisi (HEÇ):** P/(ρg) + z. Borunun herhangi bir noktasına dik bir piyezometre tüpü takılsaydı suyun yükseleceği seviyedir.
- **Enerji çizgisi (EÇ):** P/(ρg) + V²/(2g) + z = H. Akışa karşı açılmış bir Pitot tüpünde suyun yükseleceği seviyedir.
- İkisi arasındaki düşey uzaklık hız yükü V²/(2g)'dir.
- İdeal (Bernoulli) akışta EÇ yataydır. Gerçek akışta sürtünme nedeniyle akış yönünde düşer; pompa EÇ'yi aniden yükseltir, türbin düşürür.
- HEÇ'nin borunun altına indiği yerde basınç atmosferin altındadır (vakum); kavitasyon açısından kritik bölgelerdir.

## 6. Çözümlü örnekler

### Örnek 1: Daralan ve yükselen boru

Su, çapı 10 cm olan yatay bir kesitte 200 kPa basınç ve 2 m/s hızla akıyor; boru 3 m yükselip çapı 5 cm'ye iniyor. Kayıplar ihmal.
- Kütle korunumu: V₂ = 2·(10/5)² = 8 m/s.
- Bernoulli: P₂ = P₁ + ½ρ(V₁² − V₂²) + ρg(z₁ − z₂) = 200 − ½·1000·(64 − 4)/1000 − 9,81·3 ≈ 200 − 30 − 29,43 = **140,6 kPa**. {{neden: Bernoulli denkleminden P₂ değerini çekip verileri kPa cinsinden yerine koy}}
- Toplam yük: H = 200 000/9810 + 4/19,62 ≈ **20,59 m**; ikinci kesitte 140 570/9810 + 64/19,62 + 3 ≈ 20,59 m (EÇ yatay, kontrol ✓). {{neden: İlk kesitte basınç ve hız yüklerini topla ¦ İkinci kesitte basınç, hız ve kot yüklerini topla}}

### Örnek 2: Düşey su jeti

Bir hortumdan düşey yukarı 10 m/s hızla çıkan su jetinin ulaşacağı yükseklik: jet atmosfere açıktır (P₁ = P₂ = P_atm), tepede V = 0:
h = V²/(2g) = 100/19,62 ≈ **5,1 m**. Gerçekte hava direnci nedeniyle biraz daha az yükselir.

### Örnek 3: Rüzgâr ve çatı

Bir binanın çatısı üzerinden 25 m/s hızla geçen rüzgâr (ρ = 1,2 kg/m³), içerideki durgun havaya göre çatının üst yüzünde
½·1,2·25² = **375 Pa** düşük basınç oluşturur (yaklaşık Bernoulli). 100 m²'lik bir çatıda bu, 37,5 kN'luk yukarı yönlü bir kuvvettir.
Fırtınalarda çatıların uçmasının nedeni budur.

### Örnek 4: Kütle denkleminin yanlış kullanımı

Bir öğrenci, sıkıştırılabilir hava akışında V₁A₁ = V₂A₂ yazarsa Bölüm 2.2'deki sıkıştırılabilir örnekte V₂ = 25 m/s bulur; doğru sonuç 31,3 m/s'dir.
Gazlarda yoğunluk değişiyorsa kütlesel debi ρVA korunur, hacimsel debi korunmaz.

## 7. Bernoulli denkleminin sınırları üzerine

Bernoulli denklemi bir **yaklaşımdır**. Örneğin bir borunun girişi ile 100 m ötesi arasında uygulanırsa sürtünme kayıplarını
göremez ve basıncı olduğundan büyük tahmin eder. Benzer biçimde ani genişlemelerde, vanalarda ve dirseklerde akış ayrılması ve
girdaplar mekanik enerjiyi ısıya dönüştürür. İyi bir kural şudur: **Bernoulli, kısa mesafelerde ve hızlanan akışlarda** (lüle,
daralma, tank çıkışı) iyi sonuç verir; **yavaşlayan akışlarda** (difüzör, genişleme) ve uzun borularda dikkatli olunmalıdır.

## 8. Ek çözümlü örnekler

### Örnek 5: Bahçe hortumu ve kova

10 litrelik bir kova, çapı 2 cm olan bir hortumla 50 saniyede doluyor. Hortumun ucundaki lülenin çıkış çapı 0,8 cm'dir.

V̇ = 0,01/50 = 2×10⁻⁴ m³/s {{neden: Hacmi dolma süresine bölerek hacimsel debiyi bul}}

Hortumdaki ortalama hız V = V̇/A = 2×10⁻⁴/(π·0,02²/4) ≈ **0,64 m/s**, lüle çıkışındaki hız ≈ 2×10⁻⁴/(π·0,008²/4) ≈ **3,98 m/s**. Kütle korunumu gereği debi her kesitte aynıdır; kesit küçüldükçe hız artar. Lüle kovanın dolma süresini kısaltmaz (debi musluk ve hortum kayıplarıyla belirlenir); yalnızca jetin daha uzağa gitmesini sağlar. {{neden: Hacimsel debiyi her iki dairesel kesit alanına ayrı ayrı böl}}

### Örnek 6: Aynı anda dolan ve boşalan tank

Çapı 1 m olan silindirik bir tanka 0,01 m³/s su girerken alttaki bir vanadan 0,004 m³/s su çıkıyor. Kontrol hacmi için kütle korunumu:

ρA (dh/dt) = ρV̇_giriş − ρV̇_çıkış ⇒ dh/dt = (0,01 − 0,004)/(π·1²/4) ≈ **7,64×10⁻³ m/s** {{neden: Tanktaki kütle değişim hızını net kütlesel debiye eşitle ¦ Yoğunlukları sadeleştirip net debiyi tank kesit alanına böl}}

Su seviyesi dakikada yaklaşık 0,46 m yükselir. Çıkış debisi su seviyesine bağlı olsaydı (Torricelli) dh/dt sabit olmaz, seviye bir denge değerine yaklaşırdı.

### Örnek 7: Hava kanalında daralma

Havanın (ρ = 1,2 kg/m³) aktığı yatay bir kanalda kesit alanı 4 kat azalmaktadır (A₁/A₂ = 4). İki kesit arasındaki basınç farkı 500 Pa ölçülüyor. Sürtünmesiz ve sıkıştırılamaz akış kabulüyle Bernoulli ve süreklilik:

P₁ − P₂ = ½ρ(V₂² − V₁²), V₁ = V₂/4 ⇒ 500 = ½·1,2·V₂²(1 − 1/16) {{neden: Bernoulli ve süreklilik denklemlerini yatay kanal için yaz ¦ V₁ ifadesini ve bilinen değerleri basınç farkı denkleminde yerine koy}}

V₂ ≈ **29,8 m/s**, V₁ ≈ **7,45 m/s**. Ma ≈ 29,8/343 ≈ 0,09 < 0,3 olduğundan sıkıştırılamaz kabulü uygundur. {{neden: Denklemden V₂ değerini çekip süreklilikten V₁ değerini bul ¦ En büyük hızı ses hızına bölerek Mach sayısını denetle}}

### Örnek 8: Araç camından uzatılan el

Araç 25 m/s (90 km/sa) hızla giderken avuç içine etkiyen en büyük basınç artışı yaklaşık durma basıncıdır:

P_durma − P = ½ρV² = ½·1,2·25² = **375 Pa** {{neden: Durma ve statik basınç farkını dinamik basınca eşitle}}

Avuç yüzeyi yaklaşık 0,01 m² ise bu, birkaç newtonluk bir kuvvete karşılık gelir; gerçek kuvvet elin arkasındaki ayrılmış akış bölgesindeki düşük basınç nedeniyle biraz daha büyüktür.

### Örnek 9: Basınçlı tanktan boşalma

Kapalı bir tankta su yüzeyinin üstündeki hava 50 kPa gösterge basıncındadır ve tabandaki çapı 2 cm olan delik su yüzeyinden 2 m aşağıdadır. Yüzey (1) ile jet (2) arasında Bernoulli, V₁ ≈ 0:

P₁,g/ρ + g h = V₂²/2 ⇒ V₂ = √(2(50 000/1000 + 9,81·2)) ≈ **11,8 m/s** {{neden: Serbest yüzey ile çıkış arasında Bernoulli denklemini yaz ¦ Denklemden V₂ hızını çekip verileri yerine koy}}

V̇ = (π·0,02²/4)·11,8 ≈ **3,71×10⁻³ m³/s**. Tank havası atmosfere açık olsaydı V₂ = √(2g·2) ≈ 6,26 m/s olurdu; hava basıncı çıkış hızını neredeyse iki katına çıkarmıştır.

### Örnek 10: İki akımın karışması

Bir karışım bataryasına 0,2 kg/s sıcak su ve 0,5 kg/s soğuk su giriyor ve karışım çapı 2 cm olan tek bir borudan çıkıyor. Daimi akışta kütle korunumu ṁ_çıkış = 0,2 + 0,5 = 0,7 kg/s verir. Yoğunluk 1000 kg/m³ alınırsa {{neden: -}}

V_çıkış = ṁ/(ρA) = 0,7/(1000·π·0,02²/4) ≈ **2,23 m/s** {{neden: Kütlesel debiyi yoğunluk ve çıkış kesit alanı çarpımına böl}}

Karışımda kütle korunur; ancak sıcaklık ve enerji dengesi ayrı bir denklemle (enerji korunumu) incelenir.

## 9. Sık yapılan hatalar

- Debiyi hesaplarken kesit alanı yerine çapı ya da yarıçapı karıştırmak (A = πD²/4).
- Bernoulli denklemini farklı akım çizgilerindeki noktalar arasında, dönümlü akışta, ya da pompa ve türbin bulunan bölümler boyunca kullanmak.
- Gösterge ve mutlak basınçları aynı denklemde karıştırmak; iki tarafta aynı referans kullanılmalıdır.
- Büyük bir depo yüzeyinde hızı sıfır kabul etmeyi unutmak ya da küçük bir kesitte bu kabulü yanlışlıkla yapmak.
- Gazlarda Ma > 0,3 iken sıkıştırılamaz Bernoulli kullanmak.

## Özet

- ṁ = ρV_ort A, V̇ = V_ort A. Kontrol hacmi için dm_KH/dt = Σṁ_g − Σṁ_ç; daimi akışta Σṁ_g = Σṁ_ç; sıkıştırılamazda V₁A₁ = V₂A₂. {{neden: -}}
- Akım çizgisi boyunca Euler: dP/ρ + VdV + gdz = 0. Sıkıştırılamazda P/ρ + V²/2 + gz = sabit. {{neden: -}}
- Varsayımlar: daimi, sürtünmesiz, sıkıştırılamaz, aynı akım çizgisi, mil işi ve ısı geçişi yok.
- Durma basıncı P + ρV²/2; yük biçimi P/ρg + V²/2g + z = H.
- HEÇ = P/ρg + z, EÇ = HEÇ + V²/2g; ideal akışta EÇ yataydır.
- Eğri akım çizgisinde ∂P/∂n = ρV²/R; serbest jetin basıncı atmosferiktir.

## Sınavda nasıl çıkar?

- Çap değişimli borularda hız ve basınç hesabı, kot farkıyla birlikte.
- Tank dolum/boşalım hızında kütle denklemi.
- Bernoulli varsayımlarının sayılması ve uygulanabilirliğin tartışılması.
- Durma basıncı, dinamik basınç, düşey jet yüksekliği.
- HEÇ ve EÇ çizimi.
