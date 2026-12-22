# Akışkanların Özellikleri

Bir akışkanın nasıl davrandığını onun **özellikleri** belirler: ne kadar ağır olduğu (yoğunluk), akmaya ne kadar direnç
gösterdiği (viskozite), basınçla ne kadar sıkıştığı (hacimsel elastisite modülü), yüzeyinin nasıl gerildiği (yüzey gerilimi)
ve hangi basınçta kaynamaya başladığı (buhar basıncı). Bu hafta bu özellikleri tanımlıyor, aralarındaki ilişkileri kuruyor ve
mühendislik hesaplarında nasıl kullanıldıklarını örneklerle görüyoruz.

## 1. Yoğunluk, özgül ağırlık ve bağıl yoğunluk

**Yoğunluk** birim hacmin kütlesidir: **ρ = m / V** (kg/m³). Tersi **özgül hacimdir**: v = 1/ρ (m³/kg). {{neden: -}}

**Özgül ağırlık** birim hacmin ağırlığıdır: **γ = ρg** (N/m³).

**Bağıl yoğunluk** (özgül gravite, SG), bir maddenin yoğunluğunun belirli bir sıcaklıktaki suyun yoğunluğuna oranıdır:
**SG = ρ / ρ_su** (genellikle ρ_su = 1000 kg/m³ alınır). Boyutsuzdur.

| Madde (yaklaşık, 20 °C) | ρ (kg/m³) | SG |
|---|---|---|
| Hava (1 atm) | 1,20 | 0,0012 |
| Su | 998 (hesaplarda 1000) | 1,0 |
| Deniz suyu | 1025 | 1,025 |
| Benzin | 680–740 | 0,68–0,74 |
| Motor yağı | ≈ 880 | ≈ 0,88 |
| Gliserin | 1260 | 1,26 |
| Cıva | 13 600 | 13,6 |

Sıvıların yoğunluğu basınçla çok az, sıcaklıkla biraz daha fazla değişir. Gazların yoğunluğu ise basınç ve sıcaklıkla güçlü biçimde değişir.

**Örnek:** 5 L hacmindeki bir sıvının kütlesi 4,5 kg ise ρ = 4,5/0,005 = **900 kg/m³**; γ = 900·9,81 = **8829 N/m³**; SG = **0,9**. {{neden: Litreyi metreküpe çevirip kütleyi hacme böl ¦ Yoğunluğu yerçekimi ivmesiyle çarpıp özgül ağırlığı bul ¦ Sıvı yoğunluğunu suyun yoğunluğuna oranla}}

## 2. İdeal gaz denklemi

Düşük basınç ve yüksek sıcaklıkta gazlar **ideal gaz** gibi davranır:

**P = ρRT**  ya da  **PV = mRT**

- P mutlak basınç, T mutlak sıcaklık (K), R gazın özel gaz sabitidir: R = R_u / M (R_u = 8,314 kJ/kmol·K).
- Hava için **R = 0,287 kJ/kg·K = 287 J/kg·K**. {{neden: -}}

**Örnek:** 200 kPa ve 300 K'deki havanın yoğunluğu ρ = P/(RT) = 200/(0,287·300) ≈ **2,32 kg/m³**. {{neden: İdeal gaz denkleminden ρ'yu çekip verilenleri yerine koy}}

**Örnek (lastik basıncı):** 0,025 m³ hacimli bir lastikte gösterge basıncı 210 kPa, atmosfer basıncı 100 kPa, sıcaklık 25 °C'dir.
Lastik güneşte 50 °C'ye ısınıyor ve hacmi sabit kalıyor. Mutlak basınç 310 kPa'dır. V ve m sabit olduğundan P₂/P₁ = T₂/T₁:
P₂ = 310·323/298 ≈ 336 kPa (mutlak) ⇒ gösterge basıncı ≈ **236 kPa**. Lastikteki hava kütlesi m = PV/(RT) = 310·0,025/(0,287·298) ≈ 0,0906 kg. {{neden: Sıcaklıkları Kelvine çevirip ideal gaz oranından P₂'yi çek ¦ Mutlak basınçtan atmosfer basıncını çıkar ¦ İdeal gaz denkleminden ilk durum verileriyle kütleyi çek}}

> ⚠️ İdeal gaz denkleminde **mutlak basınç** ve **Kelvin** sıcaklık kullanılır. Gösterge basıncı ya da °C kullanmak en sık yapılan hatadır.

## 3. Viskozite

### 3.1 Newton'un viskozite yasası

İki paralel levha arasında ince bir akışkan tabakası düşünelim. Alttaki levha sabit, üstteki levha F kuvvetiyle sabit V hızında
çekiliyor. Kaymama koşulu nedeniyle akışkan alt levhada durur, üst levhada V hızıyla hareket eder; aradaki hız profili
doğrusaldır: u(y) = V·y/h.

Akışkan elemanının şekil değiştirme hızı **du/dy** ile ölçülür. **Newton tipi akışkanlarda** kayma gerilmesi şekil
değiştirme hızıyla doğru orantılıdır:

**τ = μ · du/dy** {{neden: Kayma gerilmesini viskozite ve hız gradyanı çarpımıyla yaz}}

Orantı katsayısı **μ dinamik (mutlak) viskozitedir**; birimi **Pa·s = kg/(m·s)** (eski birim: 1 poise = 0,1 Pa·s).
Su, hava, benzin ve yağların çoğu Newton tipi akışkandır.

Doğrusal profilde du/dy = V/h olduğundan levhayı çekmek için gereken kuvvet:

**F = τA = μ·A·V / h** {{neden: Doğrusal hız profilinde kayma gerilmesini alanla çarp}}

**Örnek:** Alanı 0,5 m² olan bir levha, kalınlığı 2 mm olan yağ tabakası (μ = 0,8 Pa·s) üzerinde 2 m/s hızla çekiliyor.
τ = 0,8·2/0,002 = **800 Pa**; F = 800·0,5 = **400 N**. {{neden: Kalınlığı metreye çevirip Newton viskozite yasasını uygula ¦ Kayma gerilmesini levha alanıyla çarpıp kuvveti bul}}

### 3.2 Kinematik viskozite

Dinamik viskozitenin yoğunluğa oranına **kinematik viskozite** denir: **ν = μ / ρ** (m²/s). Eski birim: 1 stokes = 10⁻⁴ m²/s.
20 °C su için μ ≈ 1,0×10⁻³ Pa·s, ν ≈ 1,0×10⁻⁶ m²/s; hava için μ ≈ 1,8×10⁻⁵ Pa·s, ν ≈ 1,5×10⁻⁵ m²/s. {{neden: -}}

İlginç bir sonuç: havanın dinamik viskozitesi sudan çok küçük olmasına rağmen kinematik viskozitesi daha büyüktür, çünkü yoğunluğu çok küçüktür.

### 3.3 Viskozitenin sıcaklıkla değişimi

- **Sıvılarda** viskozite sıcaklık arttıkça **azalır**. Moleküller arası çekim kuvvetleri zayıflar. Soğuk motor yağının ağır akması bundandır.
- **Gazlarda** viskozite sıcaklık arttıkça **artar**. Gazlarda viskozite moleküllerin katmanlar arasında momentum taşımasından kaynaklanır; sıcaklık arttıkça moleküler hareket ve dolayısıyla momentum taşınımı artar.
- Basıncın viskoziteye etkisi (çok yüksek basınçlar dışında) ihmal edilebilir.

### 3.4 Dönen silindirli viskozimetre

Yarıçapı R, boyu L olan bir iç silindir, ince bir ℓ aralığıyla dış silindirin içinde ω açısal hızıyla dönüyor. Aralık ince
olduğundan hız profili doğrusal kabul edilir: τ = μ·ωR/ℓ. Tork T = τ·(2πRL)·R olur:

**T = 2πR³ωLμ / ℓ** {{neden: Silindir yüzeyindeki viskoz kuvveti yarıçapla çarpıp torku yaz}}

Ölçülen tork ve hızdan viskozite hesaplanabilir: μ = Tℓ/(2πR³ωL).

**Örnek:** R = 5 cm, L = 30 cm, ℓ = 1 mm, n = 300 dev/dk, μ = 0,1 Pa·s.
ω = 2π·300/60 ≈ 31,42 rad/s; T = 2π·0,05³·31,42·0,3·0,1/0,001 ≈ **0,740 N·m**; harcanan güç Ẇ = Tω ≈ **23,3 W**. {{neden:  ¦ Devir sayısını radyan bölü saniyeye çevir ¦ Uzunlukları metreye çevirip viskozimetre tork formülüne yerleştir ¦ Torku açısal hızla çarpıp mekanik gücü bul}}

### 3.5 Eğik düzlemde yağ filmi üzerinde kayan blok

Kütlesi 15 kg olan bir blok, 20° eğimli bir yüzeyde 0,4 mm kalınlığında yağ filmi (μ = 0,4 Pa·s) üzerinde kayıyor; temas
alanı 0,2 m × 0,2 m. Blok sabit hıza (limit hıza) ulaştığında ağırlığın eğim yönündeki bileşeni viskoz kuvvete eşit olur:

mg·sin 20° = μ·A·V/h ⇒ 15·9,81·0,342 ≈ 50,3 N = 0,4·0,04·V/0,0004 ⇒ **V ≈ 1,26 m/s**. {{neden: Ağırlığın eğik düzlem bileşenini viskoz kuvvete eşitle ¦ Verilen değerleri SI birimlerinde yerine koy ¦ Denklemden sabit kayma hızı V'yi yalnız bırak}}

## 4. Newton tipi olmayan akışkanlar

Kayma gerilmesi ile şekil değiştirme hızı arasındaki ilişki doğrusal değilse akışkan **Newton tipi olmayan** akışkandır.
Bu akışkanlarda **görünür viskozite** η = τ / (du/dy) şekil değiştirme hızına bağlıdır.

| Tür | Davranış | Örnek |
|---|---|---|
| Kayma ile incelen (psödoplastik) | Kayma hızı arttıkça görünür viskozite azalır | Boya, kan, polimer çözeltileri, ketçap |
| Kayma ile kalınlaşan (dilatant) | Kayma hızı arttıkça görünür viskozite artar | Mısır nişastası–su karışımı, ıslak kum |
| Bingham plastiği | Akmak için eşik (akma) gerilmesi gerekir, sonra doğrusal davranır | Diş macunu, mayonez, çamur |

Kuvvet yasası (power-law) modeli: **τ = K (du/dy)ⁿ**. n < 1 kayma ile incelen, n = 1 Newton tipi (K = μ), n > 1 kayma ile kalınlaşan.
Örneğin K = 2 Pa·sⁿ, n = 0,5 ve du/dy = 100 s⁻¹ için τ = 2·100^0,5 = 20 Pa, görünür viskozite η = 20/100 = 0,2 Pa·s'dir.

## 5. Sıkıştırılabilirlik ve ses hızı

### 5.1 Hacimsel elastisite modülü

Akışkanın basınç değişimine karşı hacim (yoğunluk) değişimi **hacimsel elastisite modülü** (sıkıştırılabilirlik katsayısı) κ ile ölçülür:

**κ = −v (∂P/∂v)_T = ρ (∂P/∂ρ)_T** ⇒ yaklaşık olarak **ΔP ≈ −κ·ΔV/V = κ·Δρ/ρ** {{neden: Hacimsel elastisite modülünü sabit sıcaklık türeviyle tanımla ¦ Küçük değişimler için diferansiyelleri sonlu farklarla değiştir}}

κ basınç birimindedir. Büyük κ, sıkıştırılması zor bir akışkan demektir. Su için κ ≈ 2,2×10⁹ Pa (2,2 GPa) mertebesindedir.

**Örnek:** Suyun hacmini %1 azaltmak için gereken basınç artışı ΔP = 2,2×10⁹·0,01 = **22 MPa** (yaklaşık 220 atm). Bu sonuç
sıvıların neden pratikte sıkıştırılamaz kabul edildiğini gösterir. Tersinden: 10 MPa basınç artışı suyun hacmini yalnızca
10×10⁶/2,2×10⁹ ≈ %0,45 azaltır.

İdeal gazda izotermal süreçte κ = P, izantropik süreçte κ = kP'dir (k = c_p/c_v, hava için 1,4).

**Hacimsel genleşme katsayısı** β = −(1/ρ)(∂ρ/∂T)_P, yoğunluğun sıcaklıkla değişimini ölçer. İdeal gazda β = 1/T
(örneğin 300 K'de β ≈ 0,00333 K⁻¹). Doğal taşınımın kaynağı bu yoğunluk farkıdır.

### 5.2 Ses hızı

Küçük bir basınç dalgasının akışkan içinde yayılma hızı **ses hızıdır**: c² = (∂P/∂ρ)_s.
- İdeal gaz: **c = √(kRT)**. Hava, 300 K: c = √(1,4·287·300) ≈ **347 m/s**.
- Sıvılar: **c = √(κ/ρ)**. Su: c = √(2,2×10⁹/1000) ≈ **1483 m/s**. {{neden:  ¦ Suyun elastisite modülü ve yoğunluğunu yerine koy}}

Ses hızı gazlarda yalnızca sıcaklığa bağlıdır; 250 K'deki havada c ≈ 317 m/s'dir. Mach sayısı Ma = V/c bu hızla tanımlanır.

## 6. Yüzey gerilimi ve kılcallık

### 6.1 Yüzey gerilimi

Bir sıvının yüzeyindeki moleküller içerideki moleküller gibi her yönden çekilmez; net olarak içe doğru çekilirler. Bu nedenle
yüzey gerilmiş bir zar gibi davranır. **Yüzey gerilimi** σ_s, bu zarın birim uzunluk başına çekme kuvvetidir (N/m).
20 °C su–hava arayüzü için σ_s ≈ 0,073 N/m, cıva için ≈ 0,44 N/m'dir. Yüzey gerilimi sıcaklık arttıkça azalır.

Eğri bir arayüzün iki tarafı arasında basınç farkı oluşur:
- Küresel **damla** (tek yüzey): **ΔP = 2σ_s / R**
- **Sabun köpüğü** (iki yüzey, içte ve dışta): **ΔP = 4σ_s / R**
- Silindirik sıvı jeti: ΔP = σ_s / R

**Örnek:** 0,2 mm çaplı bir su damlasında (R = 0,1 mm) ΔP = 2·0,073/0,0001 = **1460 Pa**. Küçük damlalarda iç basınç belirgin biçimde artar.

### 6.2 Kılcal etki

Sıvının bir katı yüzeyle yaptığı **temas açısı** (ıslatma açısı) φ, sıvının yüzeyi ıslatıp ıslatmadığını gösterir:
- φ < 90°: sıvı yüzeyi **ıslatır** (su–temiz cam, φ ≈ 0°); ince bir tüpte sıvı yükselir.
- φ > 90°: sıvı yüzeyi **ıslatmaz** (cıva–cam, φ ≈ 130–140°); ince bir tüpte sıvı alçalır.

Yarıçapı R olan bir kılcal tüpte yükselen sıvı sütununun ağırlığı yüzey gerilimi kuvvetinin düşey bileşeniyle dengelenir:
ρg(πR²h) = 2πRσ_s cos φ ⇒

**h = 2σ_s cos φ / (ρgR)** {{neden: Yüzey gerilimi kuvvetini sıvı sütunu ağırlığına eşitleyip h'yi çek}}

**Örnek:** Çapı 1 mm olan temiz bir cam tüp suya daldırılıyor (σ_s = 0,073 N/m, φ = 0°).
h = 2·0,073/(1000·9,81·0,0005) ≈ **0,0298 m ≈ 3,0 cm**. Çap yarıya inerse yükseklik iki katına çıkar (≈ 6,0 cm). {{neden: Yarıçapı metreye çevirip kılcal yükselme formülüne yerleştir}}

**Örnek:** Aynı tüp cıvaya daldırılırsa (σ_s = 0,44 N/m, φ = 140°, ρ = 13 600 kg/m³):
h = 2·0,44·cos 140°/(13 600·9,81·0,0005) ≈ **−0,0101 m**; cıva yaklaşık 1 cm alçalır. {{neden:  ¦ Cıva verilerini kılcal yükselme formülünde yerine koy}}

> 💡 Kılcal etki manometre ve barometre okumalarında hata kaynağıdır. Bu nedenle ölçüm tüpleri yeterince geniş seçilir.

## 7. Buhar basıncı ve kavitasyon

Saf bir maddenin verilen sıcaklıkta sıvı ve buhar fazlarının dengede bulunduğu basınca **doyma basıncı** ya da **buhar basıncı** (P_v) denir.
Su için yaklaşık değerler: 20 °C'de 2,34 kPa, 25 °C'de 3,17 kPa, 50 °C'de 12,35 kPa, 100 °C'de 101,3 kPa.

Akan bir sıvıda yerel mutlak basınç buhar basıncının altına düşerse sıvı yerel olarak kaynar ve buhar kabarcıkları oluşur.
Bu kabarcıklar daha yüksek basınçlı bölgeye taşındığında aniden çöker. Bu olaya **kavitasyon** denir. Sonuçları:
- Pompa çarkı ve pervane yüzeylerinde aşınma (çukurcuklanma),
- Gürültü ve titreşim,
- Pompa veriminde ve debisinde düşüş.

**Örnek:** 20 °C su pompalayan bir pompanın girişinde mutlak basınç 2 kPa'ya düşüyorsa, bu değer P_v = 2,34 kPa'dan küçük
olduğundan **kavitasyon** oluşur. Bunu önlemek için pompa daha alçağa yerleştirilir, emme borusu kısaltılır ya da genişletilir.

## 8. Ek çözümlü örnekler

### Örnek A: İki yüzlü yağ filmi

Bir levha, iki sabit levha arasında; bir tarafta 1 mm, diğer tarafta 2 mm kalınlığında yağ (μ = 0,5 Pa·s) bulunacak şekilde
1 m/s hızla çekiliyor. Levhanın alanı 0,5 m². Her iki yüzeydeki viskoz kuvvetler toplanır:
F = μAV/h₁ + μAV/h₂ = 0,5·0,5·1/0,001 + 0,5·0,5·1/0,002 = 250 + 125 = **375 N**. {{neden: Kalınlıkları metreye çevirip iki yüzeyin kuvvetlerini topla}}

### Örnek B: Kaymalı yatakta sürtünme gücü

Çapı 5 cm, boyu 10 cm olan bir mil, radyal boşluğu 0,1 mm olan kaymalı yatakta 1800 dev/dk ile dönüyor; yağın viskozitesi 0,08 Pa·s.
ω = 188,5 rad/s; çevresel hız V = ωR ≈ 4,71 m/s; τ = μV/c ≈ 0,08·4,71/0,0001 ≈ 3770 Pa;
kuvvet F = τ·πDL ≈ 59,2 N; tork T = F·R ≈ 1,48 N·m; kayıp güç Ẇ = Tω ≈ **279 W**. {{neden: Devir sayısını radyan bölü saniyeye çevir ¦ Açısal hızı mil yarıçapıyla çarp ¦ Boşluğu metreye çevirip kayma gerilmesini bul ¦ Kayma gerilmesini silindir yan alanıyla çarp ¦ Viskoz kuvveti mil yarıçapıyla çarp ¦ Torku açısal hızla çarp}}

### Örnek C: Özelliklerin birlikte kullanılması

Bir hidrolik sistemde 40 °C'deki yağın bağıl yoğunluğu 0,87, kinematik viskozitesi 4×10⁻⁵ m²/s olarak veriliyor. Dinamik
viskoziteyi bulmak için önce yoğunluk hesaplanır: ρ = 0,87·1000 = 870 kg/m³. Ardından μ = ρν = 870·4×10⁻⁵ = **0,0348 Pa·s**.
Aynı yağ 1 mm aralıklı iki levha arasında 0,5 m/s göreli hızla kesiliyorsa τ = μV/h = 0,0348·0,5/0,001 = **17,4 Pa** olur.
Bu örnek, tablolarda kinematik viskozite verildiğinde kuvvet hesabı için mutlaka dinamik viskoziteye geçmek gerektiğini gösterir.

### Örnek D: Damla ve sabun köpüğü içindeki basınç

Yarıçapı 0,5 mm olan bir su damlasının (σ_s = 0,073 N/m) içindeki basınç, dışındaki basınçtan ne kadar fazladır? Damlanın tek bir yüzeyi vardır; yarım damlaya kuvvet dengesi uygulanırsa ΔP·πR² = σ_s·2πR, yani

ΔP = 2σ_s/R = 2·0,073/0,0005 = **292 Pa** {{neden: Damla basınç farkı formülünde yarıçapı metreye çevirip yerleştir}}

Sabun köpüğünde ise iç ve dış olmak üzere iki yüzey bulunur; bu nedenle ΔP = 4σ_s/R olur. σ_s = 0,025 N/m ve R = 2 cm için ΔP = 4·0,025/0,02 = **5 Pa**. Küçük damlalarda basınç farkının büyük olması, çok küçük kabarcıkların ve sis damlacıklarının davranışını açıklar.

## 9. Sık yapılan hatalar

- **Gösterge ve mutlak basıncı karıştırmak.** İdeal gaz denklemi ve buhar basıncı karşılaştırması mutlak basınçla yapılır.
- **°C ile hesap yapmak.** P = ρRT ve c = √(kRT) bağıntılarında sıcaklık Kelvin olmalıdır.
- **Çap ile yarıçapı karıştırmak.** Kılcal yükselme ve damla basıncı formüllerinde R yarıçaptır; çap verildiğinde ikiye bölmeyi unutmayın.
- **μ ile ν'yü karıştırmak.** Kayma gerilmesi ve kuvvet hesabında dinamik viskozite μ, Reynolds sayısında ise ν = μ/ρ kullanılabilir.
- **mm'yi m'ye çevirmemek.** Film kalınlığı 2 mm ise h = 0,002 m'dir; bu hata sonucu bin kat değiştirir.
- **Köpükte tek yüzey almak.** Sabun köpüğünün iki serbest yüzeyi vardır, ΔP = 4σ_s/R'dir.

## Özet

- ρ = m/V, γ = ρg, SG = ρ/ρ_su; ideal gazda P = ρRT (mutlak P ve T). {{neden: -}}
- Newton tipi akışkanda τ = μ du/dy; ince filmde F = μAV/h. Kinematik viskozite ν = μ/ρ. {{neden: -}}
- Sıvıların viskozitesi sıcaklıkla azalır, gazlarınki artar.
- Newton tipi olmayan akışkanlar: kayma ile incelen, kalınlaşan, Bingham plastiği; τ = K(du/dy)ⁿ.
- κ ≈ ΔP/(Δρ/ρ); su için çok büyüktür. Ses hızı: gazda √(kRT), sıvıda √(κ/ρ).
- Damlada ΔP = 2σ_s/R, köpükte 4σ_s/R; kılcal yükselme h = 2σ_s cos φ/(ρgR). {{neden: -}}
- Yerel basınç buhar basıncının altına inerse kavitasyon oluşur.

## Sınavda nasıl çıkar?

- Yağ filmi üzerinde levha/blok çekme, viskozimetre torku, yatak kayıp gücü.
- Kılcal yükselme ve damla iç basıncı.
- İdeal gaz ile yoğunluk ve lastik basıncı hesabı.
- Hacimsel elastisite modülüyle sıkıştırma basıncı, ses hızı.
- Kavitasyon koşulunun buhar basıncıyla değerlendirilmesi.
