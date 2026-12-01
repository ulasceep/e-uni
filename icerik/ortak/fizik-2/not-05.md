# Sığa ve Dielektrikler

Fotoğraf makinesinin flaşı, kalp defibrilatörü, telefonunuzun dokunmatik ekranı ve bilgisayar belleği (DRAM) — hepsi **kondansatör**
kullanır. Kondansatör, elektrik yükünü ve enerjisini depolayan iki iletkenden oluşur. Bu hafta **sığayı**, paralel levha, küresel ve
silindirik kondansatörleri, **seri ve paralel bağlamayı**, **depolanan enerjiyi** ve **dielektriklerin** etkisini öğreniyoruz.

## 1. Sığa

Aralarında ΔV potansiyel farkı olan, ±Q yüklü iki iletken: **C = Q/ΔV**. Birim **farad (F) = C/V**; pratikte µF, nF, pF.
Sığa yalnızca **geometriye ve aradaki malzemeye** bağlıdır; Q veya V'ye bağlı değildir.

| Kondansatör | Sığa |
|---|---|
| Paralel levha (alan A, aralık d) | C = ε₀A/d |
| Küresel (iç a, dış b) | C = 4πε₀ab/(b − a) |
| Silindirik (uzunluk L, iç a, dış b) | C = 2πε₀L/ln(b/a) |
| Yalnız küre (R) | C = 4πε₀R |

- A = 0,02 m², d = 1 mm ⇒ C = **177 pF**; 12 V'ta Q = 2,12 nC.
- Küresel a = 5 cm, b = 10 cm ⇒ 11,1 pF. Eş eksenli kablo a = 1 mm, b = 4 mm ⇒ **40,1 pF/m**.
- Dünya'nın sığası (R = 6,37 × 10⁶ m) yalnızca ≈ **709 µF**: farad çok büyük bir birimdir.

## 2. Seri ve paralel bağlama

| Paralel | Seri |
|---|---|
| Aynı V | Aynı Q |
| C_eş = C₁ + C₂ + … | 1/C_eş = 1/C₁ + 1/C₂ + … |
| Q = Q₁ + Q₂ | V = V₁ + V₂ |

**Örnek**: C₁ = 2 µF ve C₂ = 3 µF seri, bunlara C₃ = 4 µF paralel; 10 V: C₁₂ = 6/5 = 1,2 µF ⇒ C_eş = **5,2 µF**.
Seri koldaki yük 12 µC ⇒ V₁ = 6 V, V₂ = 4 V; C₃'te 40 µC.

> 💡 Kondansatör kuralları dirençlerinkinin **tersidir**: kondansatörler paralelde toplanır, dirençler seride.

## 3. Depolanan enerji

Yükleme sırasında yapılan iş: **U = Q²/(2C) = (1/2)CV² = (1/2)QV**.
- 5,2 µF, 10 V ⇒ U = 260 µJ. Defibrilatör 32 µF, 5 kV ⇒ **400 J**.
- **Enerji yoğunluğu** (birim hacim): **u = (1/2)ε₀E²**. E = 10⁶ V/m ⇒ 4,43 J/m³. Enerji alanda depolanır.
- **Levhalar arası kuvvet**: F = Q²/(2ε₀A).

**Yüklü ve yüksüz kondansatörün bağlanması**: C₁ = 3 µF (12 V) ile boş C₂ = 6 µF paralel bağlanırsa yük korunur:
V = 36/9 = 4 V; enerji 216 µJ'den 72 µJ'e düşer — **144 µJ** ısı ve ışıma olarak kaybolur.

## 4. Dielektrikler

Levhalar arasına **dielektrik sabiti κ** olan yalıtkan konunca: **C = κC₀**.
- Malzemenin molekülleri kutuplanır, içte zıt yönlü bir alan oluşur ⇒ alan κ kat azalır.
- κ değerleri: vakum 1, hava 1,0006, kâğıt ≈ 3,7, cam ≈ 5, su ≈ 80. **Delinme alanı**: dielektriğin dayanabileceği en büyük alan.

| Durum | C | V | Q | U |
|---|---|---|---|---|
| Pil bağlı (V sabit) | κ kat | aynı | κ kat | κ kat |
| Pil ayrılmış (Q sabit) | κ kat | 1/κ | aynı | 1/κ |

- Pil ayrılmışken enerji azalır: dielektrik içeri **çekilir** (alan iş yapar).

**Kısmi doldurma**:
- Kalınlığın yarısı dolu (seri): C = (2κ/(κ + 1))C₀; κ = 3 ⇒ **1,5C₀**.
- Alanın yarısı dolu (paralel): C = ((1 + κ)/2)C₀; κ = 3 ⇒ 2C₀.

## Sınavda nasıl çıkar?

- Paralel levha, küresel, silindirik sığa; boyutların sığaya etkisi.
- Seri–paralel karma devrelerde eşdeğer sığa, her kondansatörün yükü ve gerilimi.
- Enerji, enerji yoğunluğu; yüklü kondansatörlerin birbirine bağlanmasıyla enerji kaybı.
- Dielektrik eklemenin etkisi (pil bağlı/ayrık), kısmi doldurma.
