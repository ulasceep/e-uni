# Bernoulli Uygulamaları ve Enerji Denklemi

Geçen hafta Bernoulli denklemini türettik ve varsayımlarını tartıştık. Bu hafta denklemi mühendislikte en çok kullanıldığı yerlerde
uyguluyoruz: hız ve debi ölçümü (Pitot tüpü, venturimetre, orifis), tankların boşalması ve sifonlar. Ardından Bernoulli'nin
yetmediği yerlere, yani **pompa, türbin ve sürtünme kayıplarının** bulunduğu sistemlere geçiyor ve **mekanik enerji denklemini**
kuruyoruz. Bu denklem 13. haftada boru sistemlerinin tasarımında temel aracımız olacak.

## 1. Pitot tüpü ve hız ölçümü

### 1.1 Çalışma ilkesi

**Pitot tüpü**, ağzı akışa karşı yönlendirilmiş ince bir tüptür. Tüpün ağzında akışkan durur (durma noktası); tüp bu noktadaki
**durma basıncını** P₀ = P + ρV²/2 ölçer. Akışa paralel bir yüzeydeki küçük bir delik (statik delik) ise **statik basıncı** P ölçer.
İkisi arasındaki fark dinamik basınçtır:

**V = √(2(P₀ − P)/ρ)** {{neden: Durma basıncı bağıntısından akış hızı V değerini çek}}

Durma ve statik basıncı aynı gövdede ölçen düzeneğe **Pitot-statik tüp** (Prandtl tüpü) denir. Uçakların hız göstergeleri bu ilkeyle çalışır.

### 1.2 Örnekler

**Hava hızı:** Bir rüzgâr tünelinde Pitot-statik tüpün iki ucu su manometresine bağlı ve seviye farkı 5 cm. ΔP = ρ_su g h = 1000·9,81·0,05 = 490,5 Pa;
hava yoğunluğu 1,2 kg/m³ ⇒ V = √(2·490,5/1,2) ≈ **28,6 m/s**. {{neden: Manometre seviye farkından basınç farkını hidrostatik bağıntıyla bul ¦ Pitot-statik hız bağıntısında basınç farkı ve hava yoğunluğunu yerine koy}}

**Su borusunda:** Bir borudaki suya bağlı bir piyezometre tüpünde su 0,3 m, akışa karşı yönlendirilmiş Pitot tüpünde 0,5 m yükseliyor.
Fark hız yüküdür: V²/(2g) = 0,2 m ⇒ V = √(2·9,81·0,2) ≈ **1,98 m/s**. {{neden: Pitot ve piyezometre yüksekliklerinin farkını hız yüküne eşitle ¦ Hız yükü bağıntısından akış hızı V değerini çek}}

> 💡 Manometre sıvısı ölçülen akışkandan farklıysa ΔP = (ρ_m − ρ)gh kullanılır. Hava ölçümünde ρ_hava, ρ_m'nin yanında ihmal edilebilir.

## 2. Venturimetre, lüle ve orifis ile debi ölçümü

Kapalı borularda debi, akışı bir daralmadan geçirip daralma öncesi ve sonrası arasındaki basınç farkını ölçerek bulunabilir.
Daralmada hız artar, basınç düşer.

### 2.1 İdeal bağıntı

Kesit 1 (boru, çap D) ve kesit 2 (boğaz, çap d) arasında, aynı yükseklikte, süreklilik ve Bernoulli birlikte yazılırsa:
- V₁A₁ = V₂A₂ ⇒ V₁ = V₂(d/D)² = V₂β², burada **β = d/D** (çap oranı). {{neden: Sıkıştırılamaz akış için süreklilik denklemini yaz ¦ Dairesel kesit alanlarını çaplarla yazıp V₁ hızını çek}}
- P₁ − P₂ = (ρ/2)(V₂² − V₁²) = (ρ/2)V₂²(1 − β⁴). {{neden: Yatay Bernoulli denkleminde V₁ yerine süreklilik ifadesini koyup ortak paranteze al}}

**V₂ = √(2(P₁ − P₂)/(ρ(1 − β⁴)))**,  **V̇_ideal = A₂V₂** {{neden: Basınç farkı bağıntısından V₂ hızını çekip boğaz alanıyla çarp}}

### 2.2 Boşalma katsayısı

Gerçek debi, sürtünme ve akış daralması (vena contracta) nedeniyle ideal değerden küçüktür:

**V̇ = C_d·A₂·√(2(P₁ − P₂)/(ρ(1 − β⁴)))** {{neden: Gerçek debi için ideal debiyi boşalma katsayısıyla çarp}}

- **Venturimetre:** Yumuşak daralma ve uzun, yavaş genişleyen difüzör. C_d ≈ 0,95–0,99, kalıcı basınç kaybı küçük.
- **Akış lülesi:** C_d ≈ 0,96–0,99; venturiden kısa, kaybı daha fazla.
- **Orifis plakası:** Delikli ince plaka. Ucuz ve kolay takılır, ancak C_d ≈ 0,6 civarında ve kalıcı basınç kaybı büyüktür.

### 2.3 Örnek: Venturimetre

Su taşıyan, çapı 10 cm olan bir boruya boğaz çapı 5 cm olan venturimetre takılmış; iki uca bağlı cıvalı diferansiyel manometrede
seviye farkı 10 cm.
- ΔP = (ρ_Hg − ρ_su)gh = 12 600·9,81·0,1 ≈ 12 361 Pa. {{neden: Fark manometresi bağıntısıyla basınç farkını bul}}
- β = 0,5 ⇒ 1 − β⁴ = 0,9375. {{neden:  ¦ Çap oranı terimini debi bağıntısı için hazırla}}
- V₂ = √(2·12 361/(1000·0,9375)) ≈ 5,14 m/s. {{neden: Venturi boğaz hızı bağıntısında verileri yerine koy}}
- V̇_ideal = π·0,025²·5,14 ≈ **0,01008 m³/s** (≈ 10,1 L/s). C_d = 0,98 ile V̇ ≈ **9,88 L/s**. {{neden: Boğaz kesit alanını ideal boğaz hızıyla çarp ¦ İdeal debiyi boşalma katsayısıyla çarparak gerçek debiyi bul}}

## 3. Tank boşalması ve Torricelli bağıntısı

### 3.1 Çıkış hızı

Büyük, açık bir tankın tabanındaki küçük bir delikten su atmosfere akıyor. Serbest yüzey (1) ile delik çıkışı (2) arasında
Bernoulli: P₁ = P₂ = P_atm, V₁ ≈ 0 (yüzey alanı büyük), z₁ − z₂ = h:

**V₂ = √(2gh)** (Torricelli bağıntısı)

Bu hız, h yüksekliğinden serbest düşen bir cismin kazanacağı hızla aynıdır. Örneğin h = 4 m ⇒ V = **8,86 m/s**. {{neden:  ¦ Torricelli bağıntısında yüksekliği yerine koy}}

Gerçek ağızlarda jet, delikten çıktıktan sonra daralır (vena contracta) ve sürtünme vardır; debi V̇ = C_d·A_o·√(2gh) ile hesaplanır.
Keskin kenarlı bir delik için C_d ≈ 0,61'dir. Örneğin 5 cm çaplı keskin kenarlı bir delik, 3 m yük altında
V̇ = 0,61·π·0,025²·√(2·9,81·3) ≈ **9,19 L/s** su verir.

### 3.2 Boşalma süresi

Yüzey alanı A_t olan bir tank, alanı A_o olan bir delikten boşalıyor. Kütle korunumu ve yarı-daimi (her an Torricelli geçerli) kabulle:

−A_t dh/dt = A_o√(2gh) {{neden: Tanktaki hacim azalma hızını Torricelli çıkış debisine eşitle}}

Değişkenlere ayırıp integral alınırsa h₁ seviyesinden h₂ seviyesine inme süresi:

**t = (A_t/A_o)·√(2/g)·(√h₁ − √h₂)** {{neden: Değişkenleri ayırıp iki yükseklik arasında integral al}}

**Örnek:** Çapı 1 m olan silindirik bir tankta su 2 m yüksekliğindedir; tabanda 2 cm çaplı bir delik var (kayıpsız).
A_t/A_o = (1/0,02)² = 2500. t = 2500·√(2/9,81)·√2 ≈ **1596 s ≈ 26,6 dakika**. {{neden: Tank ve delik alan oranını çapların karesinden bul ¦ Boşalma süresi bağıntısında son yüksekliği sıfır alarak verileri yerine koy}}

Dikkat: süre √h ile orantılıdır; tankın ilk yarısı son yarısından çok daha hızlı boşalır. 2 m'den 1 m'ye inmek yaklaşık 7,8 dakika,
1 m'den 0'a inmek yaklaşık 18,8 dakika sürer.

## 4. Sifonlar

**Sifon**, sıvıyı bir kaptan, kabın kenarından daha yükseğe çıkan bir borudan geçirerek daha alçaktaki bir noktaya aktaran düzenektir.
Pompa gerekmez; itici güç çıkışın serbest yüzeyden aşağıda olmasıdır.

Serbest yüzey (1) ile çıkış (3) arasında Bernoulli: V₃ = √(2g·Δz), Δz çıkışın serbest yüzeyden derinliğidir.
Sifonun tepe noktası (2), serbest yüzeyden z_t kadar yukarıdaysa, (1) ile (2) arasında Bernoulli:

**P₂ = P_atm − ρg z_t − ρV²/2** {{neden: Serbest yüzey ile tepe noktası arasında Bernoulli yazıp P₂ değerini çek}}

Tepedeki basınç atmosferin altındadır. P₂ buhar basıncına düşerse sıvı buharlaşır, sifon "kırılır".

**Örnek:** Çıkış serbest yüzeyin 3 m altında, sifonun tepesi serbest yüzeyin 1,5 m üstündedir (su, P_atm = 101,325 kPa).
- V = √(2·9,81·3) ≈ **7,67 m/s**. {{neden: Çıkış hızını Torricelli bağıntısıyla bul}}
- P₂ = 101,325 − 9,81·1,5 − ½·7,67²·1 ≈ 101,3 − 14,7 − 29,4 ≈ **57,2 kPa** (mutlak). {{neden: Tepe basıncı bağıntısında verileri kPa cinsinden yerine koy}}
- P₂ = P_v = 2,34 kPa koşulundan tepe yüksekliğinin üst sınırı: z_t = (101 325 − 2340)/(1000·9,81) − 3 ≈ **7,09 m**. {{neden: Kavitasyon sınırında tepe basıncını buhar basıncına eşitleyip z_t değerini çek}}
  (Gerçekte sürtünme ve çözünmüş gazların açığa çıkması nedeniyle sınır daha düşüktür.)

## 5. Mekanik enerji denklemi

### 5.1 Neden gerekli?

Gerçek sistemlerde:
- Pompa, fan ve kompresörler akışkana **mekanik enerji ekler**.
- Türbinler akışkandan **mekanik enerji çeker**.
- Viskoz sürtünme, vanalar, dirsekler ve ani kesit değişimleri mekanik enerjinin bir kısmını **geri dönüşümsüz biçimde ısıya** (iç enerjiye) çevirir. Buna **yük kaybı** (h_L) denir.

### 5.2 Denklem

Termodinamiğin birinci yasasının daimi, tek giriş-çıkışlı bir kontrol hacmine uygulanmasından ve mekanik olmayan terimlerin
(iç enerji artışı ve ısı geçişi) kayıp olarak toplanmasından, yük biçiminde:

**P₁/(ρg) + α₁V₁²/(2g) + z₁ + h_pompa,u = P₂/(ρg) + α₂V₂²/(2g) + z₂ + h_türbin,e + h_L** {{neden: Yük biçimindeki Bernoulli denklemine pompa, türbin ve kayıp terimlerini ekle}}

- **h_pompa,u = Ẇ_pompa,u/(ṁg)**: pompanın akışkana verdiği yararlı yük.
- **h_türbin,e = Ẇ_türbin,e/(ṁg)**: türbinin akışkandan çektiği yük.
- **h_L**: 1 ile 2 arasındaki toplam yük kaybı (13. haftada hesaplanacak).
- **α: kinetik enerji düzeltme katsayısı.**

Pompa, türbin ve kayıp yoksa ve α = 1 ise denklem Bernoulli'ye indirgenir.

### 5.3 Kinetik enerji düzeltme katsayısı

Ortalama hızla hesaplanan kinetik enerji, gerçek (üniform olmayan) profilin taşıdığı kinetik enerjiden küçüktür. Düzeltme:

**α = (1/A)∫(u/V_ort)³ dA** {{neden: Gerçek kinetik enerji akısının ortalama hızlı akıya oranını yaz}}

- Üniform profil: α = 1.
- Laminer tam gelişmiş boru akışı (parabolik profil): **α = 2**.
- Türbülanslı tam gelişmiş boru akışı: **α ≈ 1,04–1,11**; çoğu hesapta α ≈ 1 alınır. {{neden: -}}

### 5.4 Verimler

- **Pompa verimi:** η_pompa = Ẇ_pompa,u / Ẇ_mil = ρgV̇h_pompa,u / Ẇ_mil. {{neden: Akışkana aktarılan yararlı gücü mil gücüne oranla}}
- **Türbin verimi:** η_türbin = Ẇ_mil / (ρgV̇h_türbin,e). {{neden: Elde edilen mil gücünü akışkandan çekilen güce oranla}}
- **Motor verimi:** η_motor = Ẇ_mil / Ẇ_elektrik; **jeneratör verimi:** η_jen = Ẇ_elektrik / Ẇ_mil. {{neden: -}}
- **Toplam verim**: çarpım. Örneğin η_pompa-motor = η_pompa·η_motor.

### 5.5 Örnek: Pompa gücü

Bir pompa suyu alt depodan 20 m yukarıdaki üst depoya 0,05 m³/s debiyle basıyor. İki deponun serbest yüzeyleri atmosfere açık
ve hızları ihmal edilebilir; borulardaki toplam yük kaybı 3 m, pompa verimi %75.
- Enerji denklemi (1: alt yüzey, 2: üst yüzey): h_pompa,u = (z₂ − z₁) + h_L = 20 + 3 = **23 m**. {{neden: İki serbest yüzeyde basınç ve hızları sıfırlayıp pompa yükünü çek}}
- Yararlı güç: ρgV̇h = 9810·0,05·23 ≈ 11,28 kW. {{neden: Yararlı pompa gücü bağıntısında verileri yerine koy}}
- Mil gücü: Ẇ_mil = 11,28/0,75 ≈ **15,04 kW**.

### 5.6 Örnek: Hidroelektrik türbin

Bir barajda su yüzeyi ile kuyruk suyu arasındaki kot farkı 50 m, debi 2 m³/s, cebri borudaki yük kaybı 5 m, türbin verimi %90.
- Türbine aktarılan yük: h_türbin,e = 50 − 5 = 45 m. {{neden: Enerji denklemine göre toplam düşüden kayıp yükü çıkar}}
- Mil gücü: Ẇ = η·ρgV̇h = 0,9·9810·2·45 ≈ **795 kW**. {{neden: Akışkandan çekilen gücü türbin verimiyle çarp}}
- Jeneratör verimi %95 olsaydı elektrik gücü ≈ 755 kW olurdu.

## 6. Enerji çizgisi ile yorum

Enerji denklemi, geçen hafta tanımladığımız enerji çizgisini (EÇ) gerçek sistemlere genişletir:
- Sürtünmeli boru boyunca EÇ sürekli düşer; eğimi birim uzunluk başına yük kaybıdır.
- Pompada EÇ h_pompa,u kadar aniden yükselir; türbinde h_türbin,e kadar düşer.
- Ani genişleme, vana gibi elemanlarda EÇ'de basamak şeklinde düşüşler görülür.
- Borunun bir tanka atmosfere açık çıkışında, boru çıkışındaki kinetik enerji tankta dağılır (kayıp olur).

## 7. Sık yapılan hatalar

- Torricelli'de tank yüzeyindeki hızı her zaman sıfır almak: tank kesiti delik kesitine yakınsa V₁ ihmal edilemez; süreklilikle birlikte çözülür.
- Venturide (1 − β⁴) çarpanını unutmak: ideal debi küçük β için ihmal edilebilir, β = 0,5'te etkisi yaklaşık %3'tür.
- Manometre sıvısı ile ölçülen akışkan farklıyken ΔP = ρ_m g h yazmak; doğrusu (ρ_m − ρ)gh'dir.
- Pompa gücünde verimi ters kullanmak: mil gücü yararlı güçten **büyüktür** (bölünür); türbin mil gücü akışkan gücünden **küçüktür** (çarpılır).
- Yük kaybını yanlış tarafa yazmak: h_L her zaman denklemin çıkış (sağ) tarafındadır.

## 8. Ek çözümlü örnekler

### Örnek A: Orifisle tank boşaltma süresi

Çapı 2 m olan silindirik bir tankın tabanında çapı 5 cm olan bir orifis vardır (C_d = 0,62). Su seviyesi 3 m'den 1 m'ye ne kadar sürede iner?

Kütle korunumu: −A_t dh/dt = C_d A_o √(2gh). İntegral alınırsa

t = (A_t/(C_d A_o))·√(2/g)·(√h₁ − √h₂) {{neden: Gerçek boşalma süresi için delik alanını boşalma katsayısıyla çarp}}

A_t/(C_d A_o) = (2/0,05)²/0,62 ≈ 2581; √(2/9,81) ≈ 0,4515; √3 − 1 ≈ 0,732. {{neden: Alan oranını çapların karesinden bulup C_d değerine böl ¦ Karekök içindeki yerçekimi teriminde g değerini yerine koy ¦ İlk ve son yüksekliklerin karekökleri farkını al}}

t ≈ 2581·0,4515·0,732 ≈ **853 s ≈ 14,2 dk** {{neden: Bulunan üç çarpanı çarpıp sonucu dakikaya çevir}}

Seviye düştükçe çıkış hızı azaldığından boşalma giderek yavaşlar; son metreler en uzun süreyi alır.

### Örnek B: Sifonun en yüksek noktası

Bir sifon, su yüzeyinden 2 m aşağıda atmosfere boşalıyor. Kayıplar ihmal edilirse çıkış hızı V = √(2g·2) ≈ 6,26 m/s'dir. Sifonun tepe noktası su yüzeyinden z kadar yukarıdaysa, yüzey ile tepe arasında Bernoulli:

P_atm/(ρg) = P_tepe/(ρg) + z + V²/(2g) {{neden: Serbest yüzey ile sifon tepesi arasında Bernoulli denklemini yük cinsinden yaz}}

Tepede basınç buhar basıncının (20 °C'de yaklaşık 2,34 kPa) altına düşerse su kaynar ve akış kesilir. P_atm = 101,325 kPa ile:

z_maks = (101 325 − 2340)/(1000·9,81) − 2 ≈ **8,09 m** {{neden: Tepe basıncını buhar basıncına eşitleyip en büyük yüksekliği çek}}

Gerçekte kayıplar ve suda çözünmüş havanın açığa çıkması nedeniyle güvenli yükseklik bundan belirgin biçimde düşüktür.

### Örnek C: Cıva manometreli venturimetre

Su akan bir venturimetrede giriş çapı 10 cm, boğaz çapı 5 cm'dir. Diferansiyel cıva manometresinde (ρ_Hg = 13 600 kg/m³) seviye farkı 20 cm'dir. İdeal debi:

ΔP = (ρ_Hg − ρ)g Δh = 12 600·9,81·0,2 ≈ 24 721 Pa {{neden: Fark manometresi bağıntısında yoğunluk farkı ve seviye farkını yerine koy}}

V₂ = √(2ΔP/(ρ(1 − β⁴))), β = 0,5 ⇒ V₂ = √(49 442/937,5) ≈ 7,26 m/s {{neden: Venturi ideal boğaz hızı bağıntısını ve çap oranını yaz ¦ Basınç farkı ve çap oranı terimini bağıntıda yerine koy}}

V̇_ideal = (π·0,05²/4)·7,26 ≈ **0,0143 m³/s** {{neden: Boğaz kesit alanını ideal boğaz hızıyla çarp}}

Venturimetrelerde boşalma katsayısı genellikle 0,95'in üzerindedir; gerçek debi bu değerin biraz altındadır. Manometre bağlantı borularındaki suyun etkisi (ρ_Hg − ρ) farkıyla zaten hesaba katılmıştır; manometre okuması kot farkından bağımsızdır.

### Örnek D: Uçakta Pitot-statik tüp

Bir uçağın Pitot-statik tüpü 1500 Pa basınç farkı ölçüyor; uçuş yüksekliğinde hava yoğunluğu 0,9 kg/m³'tür.

V = √(2ΔP/ρ) = √(2·1500/0,9) ≈ **57,7 m/s** {{neden: Pitot-statik hız bağıntısında basınç farkı ve yoğunluğu yerine koy}}

Gösterge deniz seviyesi yoğunluğuyla (1,225 kg/m³) ayarlıysa aynı basınç farkı için yaklaşık 49,5 m/s gösterir; bu "gösterilen hava hızı" ile gerçek hız arasındaki farkın kaynağıdır.

### Örnek E: Yüksekteki depoyu dolduran pompa

Bir pompa 0,02 m³/s suyu 30 m yüksekteki bir depoya basıyor; hattaki toplam kayıp yükü 4 m'dir ve pompa verimi yüzde 75'tir. Enerji denklemi iki açık yüzey arasında h_pompa = Δz + h_L = 34 m verir.

Ẇ_akışkan = ρgV̇h_pompa = 1000·9,81·0,02·34 ≈ 6,67 kW, Ẇ_mil = 6,67/0,75 ≈ **8,89 kW** {{neden: Akışkan gücünü bulup pompa verimine bölerek mil gücünü elde et}}

### Örnek F: Yan delikten çıkan jetin menzili

Bir su tankının yan duvarında, su yüzeyinden 1 m aşağıda küçük bir delik vardır; delik zeminden 2 m yüksektedir. Torricelli bağıntısıyla çıkış hızı V = √(2g·1) ≈ 4,43 m/s'dir. Jet yatay çıkar ve serbest düşme hareketi yapar: düşme süresi t = √(2·2/g), yatay menzil

x = V t = √(2gh)·√(2y/g) = 2√(hy) = 2√(1·2) ≈ **2,83 m** {{neden: Torricelli çıkış hızını serbest düşme süresiyle çarp}}

Sonuç g'den bağımsızdır. Gerçek menzil, delikteki kayıplar ve jetin daralması nedeniyle biraz daha kısadır.

### Örnek G: Hortumla sifonlama

Bir akvaryumdan, iç çapı 1,5 cm olan bir hortumla su boşaltılıyor; hortum çıkışı su yüzeyinden 1,5 m aşağıdadır. Kayıplar ihmal edilirse V = √(2g·1,5) ≈ 5,42 m/s ve V̇ = (π·0,015²/4)·5,42 ≈ **0,96 L/s** bulunur. Hortumun tepe noktasının yüksekliği debiyi etkilemez; yalnızca tepe basıncını ve dolayısıyla sifonun çalışıp çalışmayacağını belirler.

> 💡 Bu örneklerin hepsinde aynı yol izlenir: önce iki nokta seçilir (biri genellikle basıncı ve hızı bilinen bir serbest yüzeydir), sonra Bernoulli ya da enerji denklemi yazılır, gerekirse süreklilik denklemiyle hızlar birbirine bağlanır. Sonuç bulunduktan sonra varsayımların (sürtünmesiz, daimi, sıkıştırılamaz akış) geçerliliği mutlaka yorumlanmalıdır.

## Özet

- Pitot-statik tüp: V = √(2(P₀ − P)/ρ).
- Venturi/orifis: V̇ = C_d A₂√(2ΔP/(ρ(1 − β⁴))); venturi C_d ≈ 0,98, orifis ≈ 0,61. {{neden: -}}
- Torricelli V = √(2gh); boşalma süresi t = (A_t/A_o)√(2/g)(√h₁ − √h₂). {{neden: -}}
- Sifonda tepe basıncı P_atm − ρgz_t − ρV²/2; buhar basıncı sınır koyar.
- Enerji denklemi: P₁/ρg + α₁V₁²/2g + z₁ + h_p = P₂/ρg + α₂V₂²/2g + z₂ + h_t + h_L. {{neden: -}}
- α laminerde 2, türbülanslıda ≈ 1,05. Pompa: Ẇ_mil = ρgV̇h_p/η; türbin: Ẇ = ηρgV̇h_t.

## Sınavda nasıl çıkar?

- Pitot-statik tüp ve manometre ile hız ölçümü.
- Venturimetre ile debi hesabı (diferansiyel manometreli).
- Tank boşalma süresi, delikli tanklar, basınçlı tanktan çıkış.
- Sifonda hız, tepe basıncı ve en büyük tepe yüksekliği.
- Pompa ve türbin gücü; verim zinciri; yük kaybıyla enerji denklemi.
