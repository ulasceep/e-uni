# Elektrik Potansiyeli

Pilin üzerindeki "1,5 V", prizdeki "220 V" neyi anlatır? Kuvvet ve alan vektördür; hesaplamak için bileşenler gerekir. **Elektrik
potansiyeli** ise birim yük başına potansiyel enerjidir, bir **skalerdir** ve hesapları büyük ölçüde kolaylaştırır. Bu hafta potansiyel
enerjiyi, potansiyel farkını, noktasal yüklerin ve sürekli dağılımların potansiyelini, **alan ile potansiyel arasındaki ilişkiyi**
(E = −∇V), **eşpotansiyel yüzeyleri** ve iletkenlerin potansiyelini öğreniyoruz.

## 1. Potansiyel enerji ve potansiyel farkı

Elektrik kuvveti **korunumludur** ⇒ potansiyel enerji tanımlanabilir: ΔU = −W_alan. {{neden:  ¦ Korunumlu kuvvetin yaptığı işin ters işaretlisi potansiyel enerji değişimini verir}}

**Potansiyel farkı**: ΔV = V_B − V_A = ΔU/q₀ = −∫_A^B E · dl. Birim **volt (V) = J/C**. {{neden: -}}

- Düzgün alanda: ΔV = −Ed (alan yönünde ilerledikçe potansiyel **düşer**). 12 V'luk levhalar arası 3 mm ⇒ **E = V/d = 4000 V/m**. {{neden:  ¦ Düzgün alan bağıntısında potansiyel farkını levhalar arası uzaklığa böl}}
- Pozitif yük yüksek potansiyelden alçağa, negatif yük alçaktan yükseğe doğru kendiliğinden hareket eder.
- **Elektronvolt**: 1 eV = 1,602 × 10⁻¹⁹ J (bir elektronun 1 V'luk farktan geçerken kazandığı enerji).

**Hızlandırma**: q ΔV = (1/2)mv². Elektron 100 V'tan geçerse v ≈ **5,93 × 10⁶ m/s**; proton 1000 V'tan geçerse v ≈ 4,38 × 10⁵ m/s. {{neden: Kaybedilen elektriksel potansiyel enerjiyi kazanılan kinetik enerjiye eşitle ¦ Elektronun yükünü ve kütlesini enerji eşitliğinde yerine koyup v'yi çek ¦ Protonun yükünü ve kütlesini enerji eşitliğinde yerine koyup v'yi çek}}

## 2. Noktasal yüklerin potansiyeli

Sonsuz uzakta V = 0 alınırsa **V = kq/r** (işaretli!). 5 nC, 10 cm ⇒ **449,5 V**. {{neden:  ¦  ¦ Yük ve uzaklığı noktasal yük potansiyel formülünde yerine koy}}

**Süperpozisyon (skaler toplam)**: V = Σ kqᵢ/rᵢ. {{neden: -}}
- +3 nC (0, 0) ve −2 nC (0,4; 0) için (0,2; 0)'da V = 134,9 − 89,9 = **44,95 V**; (0; 0,3)'te V = 89,9 − 35,96 = 53,9 V. {{neden: Her iki yükün o noktalardaki potansiyellerini skaler olarak topla}}

**Yük sisteminin potansiyel enerjisi** (yükleri sonsuzdan getirmek için gereken iş): **U = Σ (çiftler) kqᵢqⱼ/rᵢⱼ**.
- Kenarı 10 cm eşkenar üçgende +2, +2, −3 nC: U = k(4 − 6 − 6) × 10⁻¹⁸/0,1 ≈ **−7,2 × 10⁻⁷ J** (negatif ⇒ sistem bağlı).
- İki protonun 1 fm'deki potansiyel enerjisi ≈ 1,44 MeV (çekirdek fiziğinin ölçeği).

**Rutherford deneyi**: 5 MeV'lik alfa parçacığının altın çekirdeğine (Z = 79) en yakın yaklaşma uzaklığı
k(2e)(79e)/K ≈ **4,6 × 10⁻¹⁴ m**.

## 3. Sürekli dağılımların potansiyeli

V = ∫ k dq/r (skaler integral; bileşen gerekmez).

| Dağılım | Potansiyel |
|---|---|
| Halka (Q, R), eksende z | V = kQ/√(z² + R²) |
| Disk (σ, R), eksende z | V = (σ/2ε₀)(√(z² + R²) − z) |
| Çubuk (Q, L), eksende uçtan d | V = (kQ/L) ln((L + d)/d) |
| İletken/yalıtkan küre dışı (r ≥ R) | V = kQ/r |
| İletken küre içi | V = kQ/R (sabit) |
| Dolu yalıtkan küre içi | V = kQ(3R² − r²)/(2R³) |

- Halka Q = 10 nC, R = 10 cm, z = 20 cm ⇒ V ≈ 402 V. Çubuk Q = 4 nC, L = 20 cm, d = 10 cm ⇒ V ≈ 197,5 V. {{neden:  ¦ Verileri yüklü halkanın eksenindeki potansiyel formülünde yerine koy ¦ Verileri yüklü çubuğun potansiyel formülünde yerine koy}}

## 4. Alan ve potansiyel ilişkisi

**E = −∇V**: E_x = −∂V/∂x, E_y = −∂V/∂y, E_z = −∂V/∂z. Alan, potansiyelin **en hızlı azaldığı** yöndedir.
V = 3x²y − y³ ⇒ (1, 2)'de ∇V = (12, −9) ⇒ **E = (−12, 9) V/m**. {{neden:  ¦  ¦ V'nin x ve y'ye göre kısmi türevlerini alıp verilen noktayı koy ¦ Gradyanın işaretini ters çevirerek elektrik alan vektörünü yaz}}

Küresel simetride E_r = −dV/dr: V = kQ/r ⇒ E = kQ/r² ✓. {{neden:  ¦ Potansiyelin r'ye göre türevini alıp eksiyle çarparak Coulomb alanını doğrula}}

## 5. Eşpotansiyel yüzeyler ve iletkenler

- Eşpotansiyel yüzey üzerinde yük taşımak **iş gerektirmez**; alan çizgileri eşpotansiyel yüzeylere **diktir**.
- Noktasal yük: eş merkezli küreler. Düzgün alan: alana dik düzlemler.
- **İletken eşpotansiyeldir** (yüzeyi ve içi aynı potansiyelde). R = 10 cm küre 1000 V'ta ise Q = VR/k ≈ 11 nC.
- **Bağlı küreler**: R₁ = 2 cm, R₂ = 6 cm, toplam 8 nC ⇒ Q ∝ R ⇒ Q₁ = 2 nC, Q₂ = 6 nC, ortak V ≈ 899 V. Küçük kürenin yüzeyindeki elektrik alanı daha büyüktür (sivri uç etkisi). {{neden:  ¦ İki kürenin yüzey potansiyellerini eşitleyerek yüklerin yarıçapla orantılı olduğunu gör}}

## Sınavda nasıl çıkar?

- Noktasal yük sistemlerinde potansiyel (skaler toplam) ve potansiyel enerji; bir yükü taşımak için gereken iş.
- Potansiyel farkıyla hızlandırılan parçacığın hızı (eV dönüşümleri).
- Halka, disk, çubuk, küre için potansiyel; V(r) grafikleri.
- E = −∇V ile potansiyelden alan; eşpotansiyel yüzeyler, iletkenlerin potansiyeli.
