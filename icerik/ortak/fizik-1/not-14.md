# Basit Harmonik Hareket ve Final Tekrarı

Saat sarkacı, araba amortisörü, titreşen köprü, gitar teli, atomların kristal içindeki titreşimi… Hepsinin temelinde **basit harmonik hareket
(BHH)** vardır. Bu son haftada yay–kütle sistemini ve sarkaçları çözecek, BHH'de enerjiyi inceleyecek, sönümlü ve zorlanmış salınımlara kısaca
değineceğiz. En sonda dönem boyunca öğrendiklerimizi **final tekrarı** olarak tek sayfada topluyoruz.

## 1. Basit harmonik hareketin koşulu

Geri çağırıcı kuvvet denge noktasından uzaklıkla **doğru orantılı** ve **zıt yönlüyse** hareket BHH'dir:

**F = −k x** ⇒ m d²x/dt² = −k x ⇒ **d²x/dt² = −ω² x**, ω = √(k/m) {{neden: Geri çağırıcı kuvveti Hooke yasasıyla yaz ¦ Newton'un ikinci yasasında ivmeyi konumun ikinci türeviyle yaz ¦ İki tarafı m kütlesine böl ve açısal frekansı tanımla}}

Çözüm:

**x(t) = A cos(ωt + φ)** {{neden: Diferansiyel denklemin genel konum çözümünü kosinüs fonksiyonuyla yaz}}

| Büyüklük | Anlamı |
|---|---|
| A (genlik) | Denge noktasından en büyük uzaklık |
| ω (açısal frekans) | rad/s |
| φ (faz sabiti) | Başlangıç konumunu belirler |
| T = 2π/ω | Periyot (s) |
| f = 1/T = ω/2π | Frekans (Hz) |

- Hız: v(t) = −Aω sin(ωt + φ) ⇒ **v_max = Aω** (denge noktasında) {{neden: Konum fonksiyonunun zamana göre türevini zincir kuralıyla al ¦ Sinüsün en büyük mutlak değerini alarak maksimum hızı yaz}}
- İvme: a(t) = −Aω² cos(ωt + φ) = **−ω² x** ⇒ **a_max = Aω²** (uç noktalarda) {{neden: Hızın zamana göre türevini al ve konum ifadesini yerine koy ¦ Kosinüsün en büyük mutlak değerini alarak maksimum ivmeyi yaz}}
- Herhangi bir konumdaki hız: **v = ω √(A² − x²)**

> ⚠️ Periyot **genliğe bağlı değildir**. Büyük genlikle salınan yay, küçük genliklisiyle aynı sürede bir tur atar (sadece daha hızlı gider).

### Başlangıç koşullarından A ve φ

x(0) = x₀, v(0) = v₀ ise: **A = √(x₀² + (v₀/ω)²)**, **tan φ = −v₀/(ω x₀)**

## 2. Yay–kütle sistemi

**ω = √(k/m)**, **T = 2π √(m/k)** {{neden: Açısal frekans tanımından periyot bağıntısını çıkar}}

- Kütle 4 katına çıkarsa periyot 2 katına çıkar.
- **Düşey** yay–kütle: yerçekimi yalnızca denge noktasını kaydırır (mg = k·Δl); periyot yine 2π√(m/k).
- Yayların birleşimi: **seri** 1/k = 1/k₁ + 1/k₂ (daha yumuşak), **paralel** k = k₁ + k₂ (daha sert).

### Örnek

k = 200 N/m, m = 2 kg ⇒ ω = 10 rad/s, T ≈ **0,628 s**, f ≈ 1,59 Hz. {{neden:  ¦ Verilen k ve m değerlerini açısal frekans, periyot ve frekans bağıntılarında yerine koy}}

## 3. BHH'de enerji

**E = ½ k A² = ½ m v_max²** (sabit)

- Konumda: U = ½ k x², K = ½ k (A² − x²)
- x = A/2'de: U = E/4, K = 3E/4.
- K ve U sürekli birbirine dönüşür; ikisinin toplamı değişmez.

## 4. Sarkaçlar

### Basit sarkaç (küçük açılar, θ ≲ 15°)

Geri çağırıcı kuvvet −mg sin θ ≈ −mg θ ⇒ **T = 2π √(L/g)** {{neden: Küçük açılar için sin θ yerine radyan cinsinden θ yaklaşımını kullan ¦ Etkin yay sabitini yerine koyarak basit harmonik periyot bağıntısını yaz}}

- **Kütleye ve (küçük) genliğe bağlı değildir.**
- T = 2 s için L ≈ 0,99 m ("saniye sarkacı").
- Ay'da (g/6) periyot √6 ≈ 2,45 kat uzar.
- Yukarı a ivmeyle hızlanan asansörde g yerine (g + a) kullanılır.

### Fiziksel sarkaç

Askı noktasından d uzaklıkta kütle merkezi olan katı cisim:

**T = 2π √(I / (m g d))** (I: askı noktasına göre eylemsizlik momenti)

- Ucundan asılı çubuk (I = ⅓mL², d = L/2): T = 2π √(2L/(3g))
- Kenarından asılı disk (I = 3/2 mR², d = R): T = 2π √(3R/(2g))

## 5. Sönümlü ve zorlanmış salınımlar

- **Sönümlü**: sürtünme/direnç (F = −bv) genliği üstel olarak azaltır: **A(t) = A₀ e^(−bt/2m)**; enerji e^(−bt/m) ile azalır.
  Amortisörler sistemi hızlıca durduracak şekilde (kritik sönüm) tasarlanır.
- **Zorlanmış**: dışarıdan periyodik kuvvet uygulanır. Kuvvetin frekansı sistemin doğal frekansına (ω₀ = √(k/m)) eşitse genlik çok büyür:
  **rezonans**. Salıncağı doğru anda itmek, köprülerin rüzgârla titreşmesi, radyonun istasyon seçmesi rezonans örnekleridir.

## 6. Final tekrarı: dönemin özeti

| Konu | Anahtar bağıntılar |
|---|---|
| Vektörler, birimler | Bileşenler, skaler/vektörel çarpım |
| Kinematik | v = v₀ + at, x = x₀ + v₀t + ½at², v² = v₀² + 2aΔx; eğik atış: yatay sabit hız, düşey g |
| Çembersel hareket | a_r = v²/r = ω²r |
| Newton yasaları | ΣF = ma; sürtünme f ≤ μsN, f = μkN |
| İş–enerji | W = F·d, W_net = ΔK; K + U korunur (korunumlu kuvvetler) |
| Momentum | p = mv; çarpışmalarda Σp korunur; esneklikte K da korunur |
| Dönme | v = rω, I = Σmr², τ = Iα, K = ½Iω², yuvarlanma |
| Açısal momentum | L = Iω, τ = dL/dt; dış tork yoksa I₁ω₁ = I₂ω₂ |
| Statik denge | ΣF = 0, Στ = 0; ΔL = FL/(AY) |
| Kütle çekimi | F = Gm₁m₂/r², U = −GMm/r, v_y = √(GM/r), v_k = √(2GM/R) |
| BHH | ω = √(k/m), T = 2π√(L/g), E = ½kA² |

> 💡 Finalde soru tipini önce tanıyın: **kuvvet** mi (Newton), **hız–yükseklik** mi (enerji), **çarpışma** mı (momentum), **dönme** mi (τ = Iα, L),
> **denge** mi (ΣF = 0, Στ = 0), **salınım** mı (BHH). Birçok soru iki yöntemi birleştirir: örneğin çarpışma (momentum) + yay sıkışması (enerji).

## Sınavda nasıl çıkar?

- T, f, ω dönüşümleri; T = 2π√(m/k), T = 2π√(L/g).
- x(t) ifadesinden A, ω, φ okuma; v_max = Aω, a_max = Aω².
- Enerji: belirli bir x'te hız; E = ½kA².
- Sarkaç: Ay'da, asansörde; fiziksel sarkaç I ile.
- Karma problem: çarpışma sonrası yay–kütle salınımı.
