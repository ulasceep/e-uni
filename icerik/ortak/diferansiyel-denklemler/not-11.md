# Parametrelerin Değişimi Yöntemi ve Titreşimler

Belirsiz katsayılar yöntemi yalnızca belirli sağ taraflarda (polinom, üstel, sinüs) ve sabit katsayılı denklemlerde çalışır.
**Parametrelerin değişimi (Lagrange yöntemi)** ise homojen çözüm biliniyorsa **her** sağ taraf için (tan x, sec x, ln x, 1/x …) ve
değişken katsayılı denklemlerde de özel çözüm verir. Bu hafta yöntemi türetiyor, uyguluyor ve ikinci mertebe denklemlerin en önemli
uygulaması olan **mekanik ve elektrik titreşimlerini** işliyoruz.

## 1. Yöntem

y'' + P(x)y' + Q(x)y = R(x) (standart biçim!), homojen çözümler y₁, y₂ biliniyor.

**y_p = u₁(x)y₁ + u₂(x)y₂** aranır; ek koşul u₁'y₁ + u₂'y₂ = 0 konunca: {{neden: -}}

u₁'y₁ + u₂'y₂ = 0
u₁'y₁' + u₂'y₂' = R {{neden:  ¦ Özel çözümün ikinci türevini denklemde yerine koyup sistemi tamamla}}

Cramer kuralıyla (W = y₁y₂' − y₂y₁'):

**u₁' = −y₂R/W, u₂' = y₁R/W** {{neden: İki denklemli sistemi Cramer kuralıyla Wronskian cinsinden çöz}}

**y_p = −y₁∫(y₂R/W)dx + y₂∫(y₁R/W)dx**. {{neden: Bulunan türevlerin integralini alıp özel çözüm formülüne yerleştir}}

> ⚠️ R(x), y'' katsayısı 1 olan **standart biçimden** alınmalıdır. x²y'' + … = g ise R = g/x².
> 💡 İntegral sabitleri alınmaz (homojen çözüme katılır).

## 2. Örnekler

**Örnek 1**: y'' + y = tan x. y₁ = cos x, y₂ = sin x, W = 1.
u₁' = −sin x tan x = −sin²x/cos x = cos x − sec x ⇒ u₁ = sin x − ln|sec x + tan x|.
u₂' = cos x tan x = sin x ⇒ u₂ = −cos x.
y_p = cos x(sin x − ln|sec x + tan x|) − sin x cos x = **−cos x ln|sec x + tan x|**. {{neden:  ¦ Parametrelerin değişimi formülüyle u₁ türevini yazıp trigonometrik özdeşlikle ayır ¦ İki tarafın integralini alarak u₁ fonksiyonunu belirle ¦ Parametrelerin değişimi formülüyle u₂ türevini yazıp sadeleştir ¦ İki tarafın integralini alarak u₂ fonksiyonunu belirle ¦ u₁ ve u₂ fonksiyonlarını özel çözümde yerine koyup sadeleştir}}

**Örnek 2**: y'' + y = sec x. u₁' = −sin x sec x = −tan x ⇒ u₁ = ln|cos x|; u₂' = 1 ⇒ u₂ = x.
**y_p = cos x ln|cos x| + x sin x**. {{neden: Parametrelerin değişimi formülüyle u₁ türevini yazıp sadeleştir ¦ Tanjantın integralini alarak u₁ fonksiyonunu belirle ¦ Parametrelerin değişimi formülüyle u₂ türevini yazıp sadeleştir ¦ u₂ türevinin integralini alıp özel çözümde yerine yaz}}

**Örnek 3**: y'' − 2y' + y = eˣ/x (x > 0). y₁ = eˣ, y₂ = xeˣ, W = e²ˣ.
u₁' = −xeˣ(eˣ/x)/e²ˣ = −1 ⇒ u₁ = −x; u₂' = eˣ(eˣ/x)/e²ˣ = 1/x ⇒ u₂ = ln x.
y_p = −xeˣ + xeˣ ln x ⇒ (−xeˣ homojende) **y_p = xeˣ ln x**. {{neden:  ¦ Çift katlı kökten temel çözümleri yazıp Wronskian determinantını çıkar ¦ Parametrelerin değişimi formülüyle u₁ türevini yazıp sadeleştir ¦ Sabit ifadenin integralini alarak u₁ fonksiyonunu belirle ¦ Parametrelerin değişimi formülüyle u₂ türevini yazıp sadeleştir ¦ İki tarafın integralini alarak u₂ fonksiyonunu belirle ¦ u₁ ve u₂ fonksiyonlarını özel çözüm formülünde yerine yaz ¦ Homojen çözümün parçası olan terimi özel çözümden at}}

**Örnek 4**: y'' + 4y = sec 2x. y₁ = cos 2x, y₂ = sin 2x, W = 2.
u₁ = (1/4)ln|cos 2x|, u₂ = x/2 ⇒ **y_p = (1/4)cos 2x ln|cos 2x| + (x/2) sin 2x**. {{neden:  ¦ Temel çözümleri yazıp Wronskian determinantını belirle ¦ Parametrelerin değişimi formüllerinin integralini alarak u₁ ve u₂ fonksiyonlarını belirle ¦ u₁ ve u₂ fonksiyonlarını özel çözümde yerine yaz}}

**Örnek 5** (değişken katsayılı): x²y'' − 2xy' + 2y = x³ (x > 0). y₁ = x, y₂ = x², W = x². Standart: R = x³/x² = x.
u₁' = −x² · x/x² = −x ⇒ u₁ = −x²/2; u₂' = x · x/x² = 1 ⇒ u₂ = x.
y_p = −x³/2 + x³ = **x³/2**. {{neden:  ¦ Euler-Cauchy temel çözümlerini yazıp Wronskian determinantını belirle ¦ Denklemi baş katsayıya bölerek standart R fonksiyonunu ve u₁ türevini yaz ¦ İki tarafın integralini alarak u₁ fonksiyonunu belirle ¦ Parametrelerin değişimi formülüyle u₂ türevini yazıp sadeleştir ¦ İki tarafın integralini alarak u₂ fonksiyonunu belirle ¦ u₁ ve u₂ fonksiyonlarını özel çözümde yerine koyup sadeleştir}}

**Örnek 6**: y'' + 3y' + 2y = 1/(1 + eˣ). y₁ = e⁻ˣ, y₂ = e⁻²ˣ, W = −e⁻³ˣ.
u₁' = eˣ/(1 + eˣ) ⇒ u₁ = ln(1 + eˣ); u₂' = −e²ˣ/(1 + eˣ) ⇒ u₂ = −eˣ + ln(1 + eˣ).
**y_p = (e⁻ˣ + e⁻²ˣ)ln(1 + eˣ) − e⁻ˣ** (son terim homojen çözüme katılabilir). {{neden:  ¦ Temel üstel çözümleri yazıp Wronskian determinantını belirle ¦ Parametrelerin değişimi formülüyle u₁ türevini yazıp sadeleştir ¦ Değişken dönüşümüyle integral alarak u₁ fonksiyonunu belirle ¦ Parametrelerin değişimi formülüyle u₂ türevini yazıp sadeleştir ¦ Polinom bölmesiyle ayırıp integral alarak u₂ fonksiyonunu belirle ¦ u₁ ve u₂ fonksiyonlarını özel çözümde yerine koyup düzenle}}

## 3. Yöntem karşılaştırması

| | Belirsiz katsayılar | Parametrelerin değişimi |
|---|---|---|
| Katsayılar | Yalnızca sabit | Sabit veya değişken (y₁, y₂ biliniyorsa) |
| Sağ taraf | Polinom, üstel, sin/cos ve çarpımları | Herhangi (integrallenebilir) |
| Hesap | Cebirsel | İntegral gerektirir |

## 4. Mekanik titreşimler

**m y'' + c y' + k y = F(t)** (m kütle, c sönüm, k yay sabiti).

- **Serbest, sönümsüz** (c = 0, F = 0): y = A cos(ω₀t − φ), **ω₀ = √(k/m)**, periyot T = 2π/ω₀.
- **Serbest, sönümlü**: karakteristik denklem mr² + cr + k = 0; Δ = c² − 4mk: {{neden:  ¦ Köklerin türünü belirlemek için diskriminantı yaz}}
  - Δ > 0 aşırı sönümlü (salınım yok), Δ = 0 kritik sönümlü (c_kr = 2√(mk)), Δ < 0 eksik sönümlü (azalan salınım,
    yarı-frekans μ = √(4mk − c²)/(2m)).
- **Zorlanmış**: F(t) = F₀cos ωt. Sönümsüz ve ω = ω₀ ⇒ **rezonans** (genlik t ile büyür). Sönümlü ⇒ kalıcı salınım {{neden: -}}
  y_k = (F₀/√((k − mω²)² + c²ω²)) cos(ωt − δ). {{neden: -}}

**Örnek**: m = 1 kg, k = 4 N/m, c = 0: ω₀ = 2 rad/s, T = π s. y(0) = 0,1 m, y'(0) = 0 ⇒ y = 0,1 cos 2t. {{neden:  ¦ Doğal frekans ve başlangıç koşullarını harmonik harekette yerine yaz}}

## 5. Elektrik titreşimleri (RLC)

**L q'' + R q' + q/C = E(t)** — mekanik sistemin birebir karşılığı: L ↔ m, R ↔ c, 1/C ↔ k, E ↔ F.
- Doğal frekans ω₀ = 1/√(LC); kritik direnç R_kr = 2√(L/C). {{neden: -}}
- **Örnek**: L = 1 H, R = 2 Ω, C = 0,2 F, E = 0: q'' + 2q' + 5q = 0 ⇒ r = −1 ± 2i ⇒ q = e⁻ᵗ(c₁cos 2t + c₂sin 2t) (eksik sönümlü). {{neden: Verilen devre değerlerini RLC yük denkleminde yerine yaz ¦ Karakteristik denklemden karmaşık eşlenik kökleri çıkar ¦ Karmaşık köklerden sönümlü salınım çözümünü yaz}}

## Sınavda nasıl çıkar?

- Parametrelerin değişimiyle tan x, sec x, eˣ/x, ln x gibi sağ taraflar.
- Değişken katsayılı (Euler-Cauchy) denklemde, y₁, y₂ verilip özel çözüm.
- Yay-kütle / RLC modelini kurma, sönüm türünü belirleme, periyot/frekans hesaplama.
- Rezonans koşulu.
