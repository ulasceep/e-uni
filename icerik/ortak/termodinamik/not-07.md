# Kontrol Hacimleri I: Kütle ve Enerji

Türbin, kompresör, lüle, pompa… Mühendislikteki cihazların çoğunda akışkan **sürekli akar**. Bu hafta kontrol hacimleri için
**kütlenin korunumunu** ve **enerjinin korunumunu** yazıyor, sürekli akışlı cihazların ilk grubunu (lüleler, difüzörler,
türbinler, kompresörler) analiz ediyoruz.

## 1. Kütlenin korunumu

**Kütlesel debi**: **ṁ = ρVA** (kg/s); V kesitteki ortalama hız. **Hacimsel debi**: **V̇ = VA = ṁv** (m³/s). {{neden: -}}
- Genel: ṁ_giriş − ṁ_çıkış = dm_KH/dt.
- **Sürekli akış**: **Σṁ_giriş = Σṁ_çıkış**. Tek giriş-çıkış: **ρ₁V₁A₁ = ρ₂V₂A₂**. {{neden:  ¦ Kütlesel debi tanımını tek giriş ve çıkış için eşitle}}
- Sıkıştırılamaz akışkan: V̇₁ = V̇₂ (hacimsel debi korunur); gazlarda hacimsel debi **korunmaz**.

Örnek: D = 5 cm boruda su 2 m/s ⇒ ṁ = 1000·π·0,025²·2 ≈ **3,93 kg/s**. {{neden:  ¦ Yarıçaptan kesit alanını yazıp yoğunluk ve hızla çarp}}

## 2. Akış işi ve akan akışkanın enerjisi

Akışkanı kontrol hacmine itmek için gereken iş: **akış işi = Pv** (birim kütle başına).
Akan akışkanın toplam enerjisi: θ = Pv + e = **h + V²/2 + gz**. Entalpi, iç enerji ile akış işini birlikte taşır.

## 3. Sürekli akış enerji denklemi

**Q̇ − Ẇ = Σṁ_çıkış(h + V²/2 + gz) − Σṁ_giriş(h + V²/2 + gz)**
Tek giriş-çıkış: **q − w = (h₂ − h₁) + (V₂² − V₁²)/2 + g(z₂ − z₁)** (birim kütle). {{neden:  ¦ Sürekli akış enerji denklemini kütlesel debiye böl}}

Birim tuzağı: **V²/2 m²/s² cinsindendir; kJ/kg için 1000'e bölünür** (1 kJ/kg = 1000 m²/s²). 45 m/s'lik hız ≈ 1 kJ/kg.

## 4. Lüleler ve difüzörler

- **Lüle**: hızı artırır (basınç düşer). **Difüzör**: hızı azaltır (basınç artar).
- Genellikle q ≈ 0, w = 0, Δpe ≈ 0 ⇒ **h₁ + V₁²/2 = h₂ + V₂²/2**. {{neden:  ¦ İhmal edilen terimleri sıfırlayıp giriş ve çıkış toplam enerjilerini eşitle}}
- İdeal gaz: **T₂ = T₁ − (V₂² − V₁²)/(2c_p)** (c_p J/kg·K ile).

Örnek (lüle): hava 300 kPa, 200 °C, 30 m/s girer; 100 kPa'da 180 m/s çıkar. T₂ = 473,15 − (180² − 30²)/2010 ≈ **457,5 K**
(184,3 °C). Alan oranı A₁/A₂ = ρ₂V₂/(ρ₁V₁) = (0,7616·180)/(2,209·30) ≈ **2,07**. {{neden: Lüle enerji denkleminde entalpi farkını c_pΔT yazıp T₂ değerini çek ¦ Süreklilik denkleminden kesit alanları oranını yoğunluk ve hızlarla yaz}}

Örnek (difüzör): hava 10 °C, 200 m/s girer, ihmal edilebilir hızla çıkar ⇒ T₂ = 283,15 + 200²/2010 ≈ **303,1 K** (≈ 29,9 °C). {{neden:  ¦ Difüzör enerji denkleminde çıkış hızını sıfırlayıp T₂ sıcaklığını çek}}

## 5. Türbinler

Akışkan kanatları döndürerek **iş üretir**. Genellikle q ≈ 0 (iyi yalıtılmış), Δke ve Δpe çoğunlukla küçüktür.
**w_çıkış = h₁ − h₂** (+ kinetik enerji değişimi gerekirse).

Örnek (buhar türbini): giriş 2 MPa, 400 °C (h₁ = 3248,3 kJ/kg); çıkış 15 kPa, x = 0,90 (h_f = 225,94, h_fg = 2372,3 ⇒
h₂ = 2361,0). w = **887,3 kJ/kg**; 5 MW için ṁ = 5000/887,3 ≈ **5,64 kg/s**. Hızlar 50 ve 180 m/s ise Δke = −14,95 kJ/kg ⇒
w ≈ 872,3 kJ/kg (≈ %1,7 fark). {{neden:  ¦ Kuruluk derecesiyle çıkış entalpisini ıslak buhar bağıntısından bul ¦ Adyabatik türbinde giriş ve çıkış entalpilerinin farkını al ¦ Toplam gücü birim kütle başına işe bölerek debiyi bul ¦ Giriş ve çıkış hızlarından kinetik enerji değişimini kilojule çevir ¦ Kinetik enerji değişimini entalpi farkına ekleyerek işi güncelle}}

## 6. Kompresörler, pompalar ve fanlar

Akışkana **iş verilerek** basıncı artırılır (kompresör: gaz; pompa: sıvı; fan: küçük basınç artışı, büyük debi).
**w_giriş = (h₂ − h₁) + q_kayıp**. {{neden: Sürekli akış enerji denkleminden akışkana verilen işi yalnız bırak}}

Örnek: 0,5 kg/s hava 100 kPa, 300 K'den 600 kPa, 500 K'ye sıkıştırılıyor; ısı kaybı 5 kW ⇒
Ẇ = 0,5·1,005·200 + 5 = **105,5 kW**.

## Sınavda nasıl çıkar?

- ṁ = ρVA, sıkıştırılamaz/sıkıştırılabilir akışta debi ilişkileri.
- Lüle/difüzör: çıkış hızı, sıcaklığı, alan oranı.
- Türbin/kompresör: güç, debi, ısı kaybı; buhar tablosu veya ideal gaz ile.
- Kinetik enerji teriminin önemi ve birim dönüşümü.
