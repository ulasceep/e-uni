# Akım ve Direnç

Şimdiye kadar durgun yükleri (elektrostatik) inceledik. Bu hafta yükler **hareket ediyor**: **elektrik akımı**, **akım yoğunluğu**,
elektronların **sürüklenme hızı**, **direnç ve özdirenç**, **Ohm yasası**, direncin sıcaklıkla değişimi ve **elektriksel güç**.
Evdeki her cihazın faturası, kabloların kalınlığı ve ısıtıcıların tasarımı bu konuya dayanır.

## 1. Elektrik akımı

**I = dQ/dt**, birim **amper (A) = C/s**. Akımın yönü, **pozitif yüklerin** hareket yönü olarak tanımlanır (metallerde elektronlar
ters yönde hareket eder).
- 1 A ⇒ saniyede 1/e ≈ **6,24 × 10¹⁸ elektron**. {{neden:  ¦ Birim saniyedeki yükü bir elektronun yük büyüklüğüne böl}}
- Değişken akım: Q = ∫ I dt. I(t) = 4 + 2t A ise 0–3 s'de Q = 12 + 9 = **21 C**. {{neden:  ¦ Akım fonksiyonunun verilen zaman aralığındaki belirli integralini al}}

**Akım yoğunluğu**: J = I/A (A/m²); vektörel J = nqv_d.

## 2. Sürüklenme hızı

Serbest elektronlar ~10⁶ m/s'lik rastgele ısıl hızla çarpışarak hareket eder; alan uygulanınca küçük bir ortalama **sürüklenme hızı** v_d kazanır:

**I = n q v_d A** (n: birim hacimdeki serbest elektron sayısı).

Bakır (n = 8,5 × 10²⁸ m⁻³), çap 2 mm, I = 5 A: v_d = I/(neA) ≈ **1,17 × 10⁻⁴ m/s** (≈ 0,1 mm/s); 1 m'yi ≈ 2,4 saatte alır!
Lamba anında yanar çünkü **alan** tel boyunca ışık hızına yakın yayılır; tüm elektronlar aynı anda harekete başlar.

## 3. Direnç, özdirenç ve Ohm yasası

**R = V/I** (ohm, Ω). **Ohm yasası**: ohmik malzemelerde V ∝ I (R sabit). Diyot, ampul teli gibi elemanlar ohmik değildir. {{neden: -}}

**R = ρL/A** (ρ: özdirenç, Ω·m). Mikroskobik biçim: **E = ρJ** (σ = 1/ρ iletkenlik). {{neden: -}}

| Malzeme | ρ (Ω·m, 20 °C) |
|---|---|
| Gümüş | 1,59 × 10⁻⁸ |
| Bakır | 1,68 × 10⁻⁸ |
| Alüminyum | 2,65 × 10⁻⁸ |
| Nikrom | 1,1 × 10⁻⁶ |
| Silisyum (saf) | ~10³ |
| Cam | 10¹⁰ – 10¹⁴ |

- Bakır, L = 10 m, çap 2 mm ⇒ R ≈ **0,053 Ω**. 5 A'de içindeki alan E = ρJ ≈ 0,027 V/m. {{neden:  ¦ Bakırın özdirenci, tel boyu ve kesit alanıyla direnci bul ¦ Akımı kesit alanına bölüp akım yoğunluğunu bul, özdirençle çarp}}
- Tel **iki katı uzunluğa çekilirse** (hacim sabit, A yarıya iner) R **4 katına** çıkar.

**Sıcaklık**: ρ = ρ₀[1 + α(T − T₀)]. Tungsten (α = 4,5 × 10⁻³ /°C) ampul teli 20 °C'de 20 Ω ise 2500 °C'de ≈ **243 Ω**.
Yarı iletkenlerde α negatiftir (ısındıkça direnç azalır). **Süperiletkenler** kritik sıcaklığın altında sıfır direnç gösterir. {{neden:  ¦ Sıcaklık değişimini ve α katsayısını direnç sıcaklık bağıntısında yerine koy}}

## 4. Elektriksel güç

**P = IV = I²R = V²/R** (watt). {{neden: -}}
- 220 V'ta 1000 W ısıtıcı: R = V²/P = **48,4 Ω**, I ≈ 4,55 A. Nikrom (d = 0,5 mm) ile gereken uzunluk L = RA/ρ ≈ **8,6 m**.
- **Enerji** E = Pt; kWh = 3,6 × 10⁶ J. 2 kW × günde 3 saat × 30 gün = 180 kWh; 2,5 TL/kWh ⇒ 450 TL.
- 12 V, 50 Ah akü ≈ 600 Wh = 2,16 MJ.

**İletim hatları**: P_kayıp = I²R. Aynı gücü yüksek gerilimle (düşük akımla) iletmek kaybı azaltır (gerilim 10 kat ⇒ kayıp 100 kat azalır).

## Sınavda nasıl çıkar?

- Akım, yük ve elektron sayısı; değişken akımla yük hesabı.
- Sürüklenme hızı ve neden küçük olduğu.
- R = ρL/A ile boyut değişikliklerinin etkisi; sıcaklıkla direnç.
- Güç, enerji tüketimi ve fatura hesabı; iletim kaybı.
