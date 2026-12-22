# Kapalı Sistemlerin Enerji Analizi

Bir otomobil motorunda yanma gazları pistonu iter, bir düdüklü tencerede su ısıtılır, bir gaz tüpü güneşte ısınır. Bunların hepsi
**kapalı sistem** problemleridir. Bu hafta hareketli sınır işini hesaplamayı ve birinci yasayı kapalı sistemlere uygulamayı
öğreniyoruz.

## 1. Hareketli sınır işi

Pistonlu silindirdeki gaz genleşirken pistonu iter: **δW_b = P dV** ⇒ **W_b = ∫₁² P dV** (yarı-dengeli süreç). {{neden:  ¦ Diferansiyel sınır işini ilk halden son hale integre et}}
- P-V diyagramında süreç eğrisinin **altındaki alandır**. Genleşmede pozitif (sistem iş yapar), sıkıştırmada negatif.
- İş **yola bağlıdır**: aynı uç hallerde farklı yollar farklı iş verir. **Çevrimde net iş = eğrinin çevrelediği alan.**

### Önemli özel durumlar

| Süreç | Sınır işi |
|---|---|
| Sabit hacim (rijit tank) | W_b = 0 |
| Sabit basınç | W_b = P(V₂ − V₁) = mP(v₂ − v₁) |
| İzotermal ideal gaz (PV = C) | W_b = P₁V₁ ln(V₂/V₁) = mRT ln(V₂/V₁) = mRT ln(P₁/P₂) |
| Politropik PVⁿ = C (n ≠ 1) | W_b = (P₂V₂ − P₁V₁)/(1 − n) (ideal gaz: mR(T₂ − T₁)/(1 − n)) |
| Doğrusal P–V (yaylı piston) | W_b = ((P₁ + P₂)/2)(V₂ − V₁) (yamuk alanı) |

Örnekler:
- 300 kPa'da hacim 0,2 → 0,5 m³ ⇒ W_b = **90 kJ**. {{neden:  ¦ Sabit basıncı hacim değişimiyle çarp}}
- İzotermal sıkıştırma: 100 kPa, 0,4 → 0,1 m³ ⇒ W_b = 40·ln 0,25 ≈ **−55,5 kJ** (iş verilir). {{neden:  ¦ İzotermal sınır işi integralini ilk basınç-hacim çarpımıyla uygula}}
- Politropik n = 1,3: 200 kPa, 0,05 → 0,2 m³ ⇒ P₂ = 200·0,25^1,3 ≈ 33,0 kPa; W_b = (6,60 − 10)/(−0,3) ≈ **11,3 kJ**. {{neden:  ¦ Politropik hal bağıntısıyla son basıncı bul ¦ Politropik sınır işi formülünde basınç-hacim çarpımlarını yerine koy}}
- Yaylı piston: 150 kPa/0,05 m³ → 300 kPa/0,2 m³ ⇒ W_b = 225·0,15 = **33,75 kJ**. {{neden:  ¦ Doğrusal süreçte ortalama basıncı hacim değişimiyle çarp}}

Politropik üs: n = 0 sabit basınç, n = 1 izotermal (ideal gaz), n = k izantropik (ideal gaz), n → ∞ sabit hacim.

## 2. Kapalı sistem enerji dengesi

**Q_net,giriş − W_net,çıkış = ΔU + ΔKE + ΔPE** (durağan sistemde ΔKE = ΔPE = 0).
W, sınır işi ile diğer işleri (elektrik, mil…) içerir: W = W_b + W_diğer.

Çözüm adımları: (1) sistemi ve sınırı çiz, (2) süreci belirle (sabit P, V, T?), (3) halleri tablodan/denklemden bul,
(4) W_b'yi hesapla, (5) enerji dengesini uygula.

## 3. Sabit basınç süreci ve entalpi

Sabit basınçta yarı-dengeli süreçte: Q − W_diğer − P(V₂ − V₁) = U₂ − U₁ ⇒ **Q − W_diğer = H₂ − H₁ = m(h₂ − h₁)**.
Sınır işi entalpinin içine "gömülür". Bu nedenle **sabit basınçlı süreçlerde ısı entalpi değişimidir** (W_diğer yoksa). {{neden: Birinci yasada sınır işini sabit basınç terimiyle aç ¦ Sınır işi terimini karşıya atıp entalpi tanımını kullan}}

Örnek: pistonlu silindirde 2 kg su buharı 400 kPa'da 200 °C'den 300 °C'ye ısıtılıyor
(200 °C: v = 0,53434, u = 2647,2, h = 2860,9; 300 °C: v = 0,65489, u = 2805,1, h = 3067,1).
- W_b = 400·2·(0,65489 − 0,53434) ≈ **96,4 kJ**. {{neden: Sabit basıncı kütle ve özgül hacim farkıyla çarp}}
- ΔU = 2·(2805,1 − 2647,2) ≈ **315,8 kJ**. {{neden: Kütleyi özgül iç enerji değişimiyle çarp}}
- Q = 2·(3067,1 − 2860,9) ≈ **412,4 kJ** (= W_b + ΔU ✓). {{neden: Sabit basınçlı süreçte ısıyı entalpi değişiminden bul}}

## 4. Rijit tank (sabit hacim)

W_b = 0 ⇒ **Q = m(u₂ − u₁)** (başka iş yoksa). v sabit kalır.
Örnek: 0,5 m³ rijit tankta 200 kPa, 250 °C su buharı (v = 1,1989 m³/kg, u = 2731,4 kJ/kg) 100 °C'ye soğutuluyor.
m = 0,5/1,1989 ≈ 0,417 kg; 100 °C'de v_f = 0,001043, v_g = 1,6720 ⇒ x ≈ 0,717; u₂ = 419,06 + 0,717·2087,0 ≈ 1915 kJ/kg;
Q = 0,417·(1915 − 2731,4) ≈ **−340 kJ** (340 kJ ısı atılır). Son basınç = P_doy@100 °C ≈ 101,4 kPa. {{neden: Rijit tankta hacim değişmediğinden sınır işi sıfırdır ¦ Birinci yasada işi sıfırlayıp ısıyı iç enerji değişimine eşitle ¦ Tank hacmini başlangıç özgül hacmine bölerek kütleyi bul ¦ Son sıcaklıkta doymuş su tablosundan özgül hacimleri oku ¦ Sabit kalan özgül hacimle kuruluk derecesini bul ¦ Kuruluk derecesini iç enerji karışım bağıntısında yerine koy ¦ Kütleyi özgül iç enerji farkıyla çarp ¦ Karışım bölgesinde son basıncı doyma tablosundan oku}}

## 5. Çok adımlı süreçler

Her adım için W_b ayrı hesaplanıp toplanır; ısı ise en baştaki ve en sondaki hallerle tek denklemle bulunabilir:
Q_toplam = m(u₃ − u₁) + W_b,toplam.

## Sınavda nasıl çıkar?

- P-V diyagramında alan olarak sınır işi; sabit P, izotermal, politropik, yaylı piston.
- Buhar tablolarıyla pistonlu silindir ve rijit tank enerji dengesi.
- Elektrikli ısıtıcı + ısı kaybı + sınır işi birleşik problemleri.
- Sabit basınçta Q = ΔH sonucunun türetilmesi.
