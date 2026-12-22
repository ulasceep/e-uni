# Gazlar

Gazlar mühendislikte her yerdedir: motorlarda yanma gazları, basınçlı tanklar, hava yastıkları, solunum cihazları,
kimyasal reaktörler. Gazların davranışı şaşırtıcı derecede basit yasalarla tanımlanır. Bu hafta **basıncı**, gaz yasalarını,
**ideal gaz denklemini**, **Dalton kısmi basınçlar yasasını**, **gaz stokiyometrisini**, **kinetik molekül kuramını** ve
**gerçek gazları** öğreniyoruz.

## 1. Basınç

**P = F/A**. Birimler ve dönüşümler: {{neden: -}}
- 1 atm = 760 mmHg = 760 torr = 101 325 Pa = 1,01325 bar.
- Atmosfer basıncı barometreyle, kapalı kaptaki gaz basıncı ise manometreyle ölçülür.

## 2. Basit gaz yasaları

- **Boyle (n, T sabit)**: **P₁V₁ = P₂V₂**. Basınç iki katına çıkınca hacim yarıya iner. {{neden: -}}
- **Charles (n, P sabit)**: **V₁/T₁ = V₂/T₂**. T **kelvin** cinsinden olmalıdır. {{neden: -}}
  Örnek: 1,50 L gaz 25 °C'den 100 °C'ye ısıtılırsa V₂ = 1,50 × 373,15/298,15 = **1,88 L** olur. {{neden: Sıcaklıkları kelvine çevirip Charles yasasında yerine koy}}
- **Gay-Lussac (n, V sabit)**: **P₁/T₁ = P₂/T₂**. {{neden: -}}
  Örnek: 15 °C'de 2,20 atm olan lastik basıncı 45 °C'de **2,43 atm** olur.
- **Avogadro (P, T sabit)**: **V ∝ n**. Aynı koşullarda eşit hacimlerde eşit sayıda molekül bulunur.
- **Birleşik yasa**: **P₁V₁/T₁ = P₂V₂/T₂**. {{neden: -}}
  Örnek: 25 °C ve 750 mmHg'de 500 mL gaz, STP'de **452 mL** olur.

## 3. İdeal gaz denklemi

**PV = nRT**. R değeri birimlere göre seçilir: {{neden: -}}
- **R = 0,08206 L·atm/(mol·K)** {{neden: -}}
- **R = 8,314 J/(mol·K)** {{neden: -}}

**STP (0 °C, 1 atm)** koşullarında 1 mol ideal gaz **22,4 L** kaplar.

**Örnek:** 25 °C ve 2,00 atm'de 10,0 L helyum için
n = PV/RT = 20,0/(0,08206 × 298,15) = **0,818 mol**, yani **3,27 g**. {{neden: İdeal gaz denkleminden molü çek, helyumun mol kütlesiyle çarp}}

**Mol kütlesi ve yoğunluk:**
- **M = mRT/(PV)** {{neden: İdeal gaz denkleminde n yerine kütle bölü M yazıp M'yi çek}}
- **d = PM/(RT)** {{neden: İdeal gaz denkleminde kütle bölü hacim yerine yoğunluk yazıp d'yi çek}}
- Örnek: STP'de yoğunluğu 1,25 g/L olan bir gaz için M = 1,25 × 22,4 = **28,0 g/mol** (N₂ veya CO olabilir).

## 4. Dalton kısmi basınçlar yasası

**P_toplam = P_A + P_B + …**, ve **P_A = x_A·P_toplam** (x_A: mol kesri).

**Örnek:** 10,0 L kapta 27 °C'de 2,00 g H₂ (0,992 mol) ve 8,00 g He (2,00 mol) var.
- Toplam basınç: P = 2,99 × 0,08206 × 300,15/10,0 = **7,37 atm**. {{neden: Toplam mol sayısını ideal gaz denkleminde yerine koy}}
- H₂'nin mol kesri x = 0,332, kısmi basıncı **2,44 atm**.

**Su üstünde toplanan gaz:** gaz su buharıyla doygundur, dolayısıyla **P_gaz = P_toplam − P_su**.
Su buharı basıncı 25 °C'de 23,8 mmHg'dir.

## 5. Gaz stokiyometrisi

Gaz hacmi → (PV = nRT) → mol → (katsayılar) → istenen madde.

**Örnek (hava yastığı):** 2NaN₃ → 2Na + 3N₂ tepkimesiyle 25 °C ve 1,00 atm'de 65,0 L N₂ elde ediliyor.
- n(N₂) = 2,66 mol. {{neden: -}}
- n(NaN₃) = (2/3) × 2,66 = 1,77 mol, yani **115 g**.

**Aynı T ve P'de gazlar arasında:** hacim oranı = mol oranı = katsayı oranı.
Örnek: 1 L CH₄ yanarken 2 L O₂ tüketir.

## 6. Kinetik molekül kuramı

**Varsayımlar:**
- Moleküllerin hacmi ihmal edilir.
- Moleküller arasında çekim kuvveti yoktur.
- Çarpışmalar esnektir.
- Ortalama kinetik enerji mutlak sıcaklıkla orantılıdır: **E_k = (3/2)RT** (mol başına).

**Kök-ortalama-kare hızı:** **u_rms = √(3RT/M)**. Burada R = 8,314 J/(mol·K) ve M kg/mol cinsindendir.
Örnek: 25 °C'de N₂ için u_rms ≈ **515 m/s**. {{neden:  ¦  ¦ Sıcaklığı kelvine, N₂ mol kütlesini kg/mol birimine çevirip formülde yaz}}

**Graham yasası (efüzyon):** **r₁/r₂ = √(M₂/M₁)**. {{neden: -}}
- H₂, O₂'den √(32,00/2,016) ≈ **4 kat** hızlı efüze olur.
- H₂'nin 0,355 katı hızla efüze olan bir gaz için M = 2,016/0,355² = **16,0 g/mol** (CH₄).

## 7. Gerçek gazlar

Yüksek basınç ve düşük sıcaklıkta ideallikten sapma olur: moleküllerin hacmi ve aralarındaki çekim kuvvetleri önem kazanır.

**Van der Waals denklemi:** **(P + an²/V²)(V − nb) = nRT**. {{neden: -}}
- a terimi çekim kuvvetlerini düzeltir.
- b terimi moleküllerin hacmini düzeltir.

**Örnek:** 1,00 mol CO₂, 0,500 L'de ve 300 K'de (a = 3,59 L²·atm/mol², b = 0,0427 L/mol):
- İdeal gaz: **49,2 atm**.
- Van der Waals: 24,62/0,4573 − 14,36 = **39,5 atm**. Çekim kuvvetleri basıncı düşürür.

## Sınavda nasıl çıkar?

- Gaz yasalarıyla durum değişimi (kelvine dikkat).
- PV = nRT ile mol, kütle, mol kütlesi, yoğunluk.
- Kısmi basınç, mol kesri; su üstünde gaz toplama.
- Gaz hacmi içeren stokiyometri; u_rms ve Graham yasası; ideallikten sapma.
