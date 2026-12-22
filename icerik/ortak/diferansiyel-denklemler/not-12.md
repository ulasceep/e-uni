# Laplace Dönüşümü

Laplace dönüşümü, türev içeren bir denklemi **cebirsel bir denkleme** çevirir: türev almak s ile çarpmaya, başlangıç koşulları da
doğrudan denkleme dahil olur. Kontrol sistemleri, devre analizi ve sinyal işlemenin temel aracıdır. Bu hafta tanımı, temel dönüşüm
tablosunu, doğrusallık ve öteleme teoremlerini, türev/integral dönüşümlerini ve **kısmi kesirlerle ters dönüşümü** öğreniyoruz;
gelecek hafta bunları başlangıç değer problemlerine uygulayacağız.

## 1. Tanım

**L{f(t)} = F(s) = ∫₀^∞ e^{−st} f(t) dt** (integral yakınsadığı s değerleri için). {{neden: -}}

**Varlık**: f parçalı sürekli ve **üstel mertebeden** (|f(t)| ≤ Me^{ct}) ise s > c için F(s) vardır.
(e^{t²} üstel mertebeden değildir; Laplace dönüşümü yoktur.)

**Örnek** (tanımdan): L{e^{at}} = ∫₀^∞ e^{−(s−a)t}dt = 1/(s − a) (s > a).
L{1} = 1/s; L{t} = 1/s² (kısmi integrasyon). {{neden: Üstel fonksiyonu Laplace tanım integralinde yerine koyup limitini al ¦ Üstel sonuçta a yerine sıfır koy ¦ }}

## 2. Temel dönüşüm tablosu

| f(t) | F(s) |
|---|---|
| 1 | 1/s |
| tⁿ | n!/sⁿ⁺¹ |
| e^{at} | 1/(s − a) |
| sin bt | b/(s² + b²) |
| cos bt | s/(s² + b²) |
| sinh bt | b/(s² − b²) |
| cosh bt | s/(s² − b²) |
| tⁿe^{at} | n!/(s − a)ⁿ⁺¹ |
| e^{at}sin bt | b/((s − a)² + b²) |
| e^{at}cos bt | (s − a)/((s − a)² + b²) |
| t sin bt | 2bs/(s² + b²)² |
| t cos bt | (s² − b²)/(s² + b²)² |

## 3. Özellikler

- **Doğrusallık**: L{af + bg} = aF + bG. {{neden: -}}
  Örnek: L{3t² − 2e⁻ᵗ + 5 cos 4t} = 6/s³ − 2/(s + 1) + 5s/(s² + 16). {{neden: Doğrusallık özelliğiyle her terimin Laplace dönüşümünü ayrı uygula}}
- **Birinci öteleme (s-ötelemesi)**: **L{e^{at}f(t)} = F(s − a)**. {{neden: -}}
  Örnek: L{e²ᵗcos 3t} = (s − 2)/((s − 2)² + 9); L{t²e⁻³ᵗ} = 2/(s + 3)³. {{neden: Kosinüs dönüşümünde birinci öteleme kuralıyla s kaydırması uygula ¦ Kuvvet dönüşümünde birinci öteleme kuralıyla s kaydırması uygula}}
- **tⁿ ile çarpma**: L{tⁿf(t)} = (−1)ⁿ dⁿF/dsⁿ. Örnek: L{t sin t} = −d/ds[1/(s² + 1)] = 2s/(s² + 1)². {{neden:  ¦ Sinüs dönüşümünün s değişkenine göre türevini alıp eksiyle çarp}}
- **Türevin dönüşümü**:
  **L{f'} = sF(s) − f(0)**,
  **L{f''} = s²F(s) − sf(0) − f'(0)**,
  L{f⁽ⁿ⁾} = sⁿF − sⁿ⁻¹f(0) − … − f⁽ⁿ⁻¹⁾(0). {{neden: -}}
- **İntegralin dönüşümü**: L{∫₀ᵗ f(τ)dτ} = F(s)/s. {{neden: -}}
- **t ile bölme**: L{f(t)/t} = ∫ₛ^∞ F(u)du. {{neden: -}}
- **Başlangıç ve son değer**: f(0⁺) = lim_{s→∞} sF(s); f(∞) = lim_{s→0} sF(s) (limit varsa). {{neden: -}}

## 4. Ters Laplace dönüşümü

L⁻¹{F(s)} = f(t). Tablo + doğrusallık + öteleme + **kısmi kesirler**.

**Örnekler**:
- L⁻¹{3/s⁴} = 3 · t³/3! = **t³/2**. {{neden: Kuvvet kuralının tersini faktöriyel çarpanıyla uygula}}
- L⁻¹{(2s + 3)/(s² + 9)} = 2 cos 3t + (3/3)sin 3t = **2 cos 3t + sin 3t**. {{neden: Payı iki kesre ayırıp kosinüs ve sinüs ters dönüşümlerini uygula}}
- L⁻¹{5/(s + 1)³} = 5 · t²e⁻ᵗ/2! = **(5/2)t²e⁻ᵗ**. {{neden: Birinci öteleme kuralının tersini üstel çarpanla uygula}}

**Kısmi kesirler**:
- 1/((s − 1)(s + 2)) = (1/3)/(s − 1) − (1/3)/(s + 2) ⇒ **(eᵗ − e⁻²ᵗ)/3**. {{neden: Kesri basit kesirlere ayır ¦ Her basit kesre üstel ters Laplace dönüşümünü uygula}}
- 1/(s²(s + 1)) = 1/s² − 1/s + 1/(s + 1) ⇒ **t − 1 + e⁻ᵗ**. {{neden: Kesri basit kesirlere ayır ¦ Her terime tablodan ters Laplace dönüşümünü uygula}}
- 1/(s(s² + 4)) = (1/4)/s − (1/4)s/(s² + 4) ⇒ **(1 − cos 2t)/4**. {{neden: Kesri basit kesirlere ayır ¦ Sabit ve kosinüs ters Laplace dönüşümlerini uygula}}
- (s² + 1)/(s(s² − 1)) = −1/s + 1/(s − 1) + 1/(s + 1) ⇒ **eᵗ + e⁻ᵗ − 1**. {{neden: Paydayı iki kare farkıyla açıp basit kesirlere ayır ¦ Her basit kesre sabit ve üstel ters dönüşümleri uygula}}

**Kareye tamamlama** (karmaşık kökler):
- (s + 1)/(s² + 2s + 5) = (s + 1)/((s + 1)² + 4) ⇒ **e⁻ᵗcos 2t**. {{neden: Paydayı tam kareye tamamla ¦ İlk öteleme teoremi ve kosinüs ters dönüşümünü uygula}}
- (3s − 2)/(s² − 4s + 13) = [3(s − 2) + 4]/((s − 2)² + 9) ⇒ **e²ᵗ(3 cos 3t + (4/3)sin 3t)**. {{neden: Paydayı tam kareye tamamla, payı kaydırılmış terime göre düzenle ¦ Kesri ayırıp ilk öteleme teoremiyle ters Laplace dönüşümü al}}

> 💡 Payı (s − a) ve sabit olarak ayırmak, öteleme teoremini doğrudan uygulamayı sağlar.

## 5. Heaviside örtme (cover-up) yöntemi

Basit kökler için: F = P(s)/((s − a)(s − b)…) ⇒ (s − a) teriminin katsayısı = [P(s)/((s − b)…)]_{s=a}.
Örnek: (2s + 1)/((s − 1)(s + 2)): A = (2 + 1)/(1 + 2) = 1, B = (−4 + 1)/(−2 − 1) = 1 ⇒ eᵗ + e⁻²ᵗ. {{neden:  ¦ Paydadaki ilgili çarpanı kapatıp o kökü yerine koy ¦ Örtme yöntemiyle basit kesir katsayılarını bul ¦ Her basit kesrin üstel ters Laplace dönüşümünü al}}

## Sınavda nasıl çıkar?

- Tanımdan L{e^{at}}, L{t}, L{sin bt} hesaplama.
- Tablo, doğrusallık ve öteleme ile dönüşüm.
- Kısmi kesir ve kareye tamamlamayla ters dönüşüm.
- tⁿ ile çarpma, türev ve integral özellikleri.
