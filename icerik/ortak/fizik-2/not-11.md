# Faraday İndüksiyon Yasası

Ørsted akımın manyetik alan ürettiğini göstermişti. Tersi de doğru mu: manyetik alan akım üretebilir mi? Faraday 1831'de yanıtı buldu:
**değişen manyetik akı emk indükler**. Elektrik santrallerindeki jeneratörler, transformatörler, kablosuz şarj, indüksiyonlu ocaklar ve
kart okuyucular bu ilkeyle çalışır. Bu hafta **manyetik akıyı**, **Faraday ve Lenz yasalarını**, **hareketsel emk'yı**, **indüklenen
elektrik alanını** ve **jeneratörleri** öğreniyoruz.

## 1. Manyetik akı

**Φ_B = ∫ B · dA**; düzgün alan ve düz yüzeyde **Φ_B = BA cos θ** (θ: B ile yüzey normali arasındaki açı). Birim **weber (Wb) = T·m²**.

Kapalı yüzeyde ∮ B · dA = 0 (manyetik tek kutup yoktur; Gauss'un manyetizma yasası).

## 2. Faraday yasası

**ε = −N dΦ_B/dt**

Akı üç yolla değişebilir: **B**'nin büyüklüğü, **alan A** veya **açı θ** değişir.
- N = 200, A = 0,01 m², B 0,1 s'de 0,5 T'den 0'a: |ε| = 200 · 0,01 · 0,5/0,1 = **10 V**; devre direnci 20 Ω ⇒ 0,5 A.
- B(t) = 0,2 + 0,05t² T, N = 50, A = 0,04 m²: ε = NA dB/dt = 50 · 0,04 · 0,1t ⇒ t = 2 s'de **0,4 V**.

## 3. Lenz yasası

İndüklenen akım, **kendisini oluşturan akı değişimine karşı koyacak** yönde akar (eksi işaretin anlamı; enerjinin korunumu).
- Mıknatısın N kutbu halkaya yaklaşırsa, halka yaklaşan tarafında N kutbu oluşturacak şekilde akım akar (iter).
- Mıknatıs uzaklaşırsa halka onu çeker. Bakır boru içine düşen mıknatısın yavaş düşmesi, metal dedektörleri, **girdap akımları** ile frenleme (trenler, atletik aletler) bu yasanın sonucudur.

## 4. Hareketsel emk

B alanında v hızıyla hareket eden L uzunluklu iletken çubukta, yüklere etkiyen qv × B kuvveti uçlar arasında **ε = BLv** oluşturur.

**Raylar üzerinde kayan çubuk** (L = 0,5 m, v = 4 m/s, B = 0,8 T, R = 2 Ω):
ε = 1,6 V, I = 0,8 A; çubuğa etkiyen manyetik kuvvet F = ILB = 0,32 N hareketi **yavaşlatır** (Lenz).
Çubuğu sabit hızla çekmek için gereken güç Fv = 1,28 W = dirençte harcanan güç I²R ✓ (mekanik enerji → elektrik enerjisi → ısı).

**Düşen çubuğun limit hızı**: düşey raylarda kayan çubukta mg = B²L²v/R ⇒ v_L = mgR/(B²L²).
m = 20 g, L = 25 cm, B = 0,5 T, R = 0,1 Ω ⇒ v_L ≈ **1,25 m/s**.

**Dönen çubuk** (bir ucu etrafında, ω): ε = BωL²/2. L = 0,5 m, ω = 100 rad/s, B = 0,4 T ⇒ 5 V (Faraday diski).

## 5. İndüklenen elektrik alanı

Değişen manyetik alan, iletken olmasa bile uzayda **dairesel bir elektrik alanı** indükler: **∮ E · dl = −dΦ_B/dt**.
Bu alan **korunumlu değildir** (potansiyel tanımlanamaz).
- n = 1000 /m'lik selenoid (yarıçap 2 cm), dI/dt = 50 A/s: içeride r = 1 cm'de E = (r/2)µ₀n dI/dt ≈ **3,1 × 10⁻⁴ V/m**;
  dışarıda r = 3 cm'de E = (R²/(2r))µ₀n dI/dt ≈ 4,2 × 10⁻⁴ V/m.

## 6. Jeneratörler

N sarımlı, A alanlı bobin B alanında ω açısal hızıyla dönerse Φ = NBA cos ωt ⇒ **ε = NBAω sin ωt** (alternatif emk).
N = 100, A = 0,02 m², B = 0,5 T, f = 60 Hz ⇒ ε_maks ≈ **377 V** (etkin değer ≈ 267 V).

Elektrik motoru, jeneratörün tersidir; dönen motorda da **zıt emk** indüklenir ve akımı sınırlar.

## Sınavda nasıl çıkar?

- Akı hesabı; B, A veya θ değişiminden indüklenen emk ve akım.
- Lenz yasasıyla akım yönü (mıknatıs yaklaşması/uzaklaşması, değişen akımlı tel yakınındaki halka).
- Raylarda kayan çubuk: emk, akım, kuvvet, güç dengesi, limit hız.
- Dönen bobin (jeneratör), dönen çubuk; indüklenen elektrik alanı.
