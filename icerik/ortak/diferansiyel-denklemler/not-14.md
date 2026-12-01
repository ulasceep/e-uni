# Doğrusal Diferansiyel Denklem Sistemleri

Birden çok niceliğin birbirini etkilediği sistemler (bağlı yaylar, çok çevreli devreler, birbirine bağlı tanklar, av-avcı modelleri)
**diferansiyel denklem sistemleriyle** modellenir. Bu hafta sabit katsayılı doğrusal sistemleri üç yolla çözüyoruz: **yok etme**
(eliminasyon), **özdeğer-özvektör** yöntemi ve **Laplace** dönüşümü. Son bölümde dönemin final tekrar haritası yer alıyor.

## 1. Sistemler ve matris biçimi

x' = a₁₁x + a₁₂y + f₁(t), y' = a₂₁x + a₂₂y + f₂(t) ⇒ **X' = AX + F(t)**, X = (x, y)ᵀ.

**Yüksek mertebeyi sisteme çevirme**: y'' + 3y' + 2y = 0 ⇒ x₁ = y, x₂ = y' ⇒ x₁' = x₂, x₂' = −2x₁ − 3x₂ ⇒ A = [[0, 1], [−2, −3]].

## 2. Yok etme yöntemi

Bir değişkeni yok ederek tek bir yüksek mertebe denklem elde edilir.

**Örnek 1**: x' = x + 2y, y' = 2x + y, x(0) = 1, y(0) = 3.
Birinciden y = (x' − x)/2 ⇒ y' = (x'' − x')/2. İkinciye koy: (x'' − x')/2 = 2x + (x' − x)/2 ⇒ x'' − 2x' − 3x = 0 ⇒ r = 3, −1.
x = c₁e³ᵗ + c₂e⁻ᵗ, y = (x' − x)/2 = c₁e³ᵗ − c₂e⁻ᵗ. x(0) = c₁ + c₂ = 1, y(0) = c₁ − c₂ = 3 ⇒ c₁ = 2, c₂ = −1.
**x = 2e³ᵗ − e⁻ᵗ, y = 2e³ᵗ + e⁻ᵗ**.

## 3. Özdeğer-özvektör yöntemi (X' = AX)

X = **v e^{λt}** denenirse Av = λv ⇒ **det(A − λI) = 0** (karakteristik denklem).

**(a) Farklı gerçel özdeğerler**: X = c₁v₁e^{λ₁t} + c₂v₂e^{λ₂t}.

Örnek 1 yeniden: A = [[1, 2], [2, 1]]; det = (1 − λ)² − 4 = 0 ⇒ λ = 3, −1.
λ = 3: v₁ = (1, 1); λ = −1: v₂ = (1, −1) ⇒ X = c₁(1, 1)e³ᵗ + c₂(1, −1)e⁻ᵗ (aynı sonuç).

**Örnek 2**: A = [[1, 1], [4, 1]], X(0) = (1, 0). λ² − 2λ − 3 = 0 ⇒ λ = 3, −1; v₁ = (1, 2), v₂ = (1, −2).
c₁ + c₂ = 1, 2c₁ − 2c₂ = 0 ⇒ c₁ = c₂ = 1/2 ⇒ **x = (e³ᵗ + e⁻ᵗ)/2, y = e³ᵗ − e⁻ᵗ**.

**(b) Karmaşık özdeğerler** λ = α ± iβ, özvektör v = a + ib: gerçel çözümler
X₁ = e^{αt}(a cos βt − b sin βt), X₂ = e^{αt}(a sin βt + b cos βt).

**Örnek 3**: A = [[1, −1], [1, 1]], X(0) = (1, 0). λ = 1 ± i; λ = 1 + i için v = (i, 1) = (0, 1) + i(1, 0).
Gerçel çözümler: X₁ = eᵗ((0, 1)cos t − (1, 0)sin t) = eᵗ(−sin t, cos t), X₂ = eᵗ(cos t, sin t).
X(0) = c₁(0, 1) + c₂(1, 0) = (1, 0) ⇒ c₂ = 1, c₁ = 0 ⇒ **x = eᵗcos t, y = eᵗsin t** (dışa açılan sarmal).

**(c) Katlı özdeğer, tek özvektör**: λ çift kök, v özvektör ⇒ ikinci çözüm **X₂ = (vt + w)e^{λt}**, (A − λI)w = v
(genelleştirilmiş özvektör).

**Örnek 4**: A = [[3, −1], [1, 1]]; (λ − 2)² = 0, v = (1, 1). (A − 2I)w = v: [[1, −1], [1, −1]]w = (1, 1) ⇒ w = (1, 0).
X = c₁(1, 1)e²ᵗ + c₂[(1, 1)t + (1, 0)]e²ᵗ. X(0) = (1, 2): c₁ + c₂ = 1, c₁ = 2 ⇒ c₂ = −1 ⇒ **x = (1 − t)e²ᵗ, y = (2 − t)e²ᵗ**.

## 4. Denge noktası ve kararlılık (2 × 2)

| Özdeğerler | Denge noktasının türü |
|---|---|
| Gerçel, ikisi negatif | Kararlı düğüm |
| Gerçel, ikisi pozitif | Kararsız düğüm |
| Gerçel, zıt işaretli | Eyer noktası (kararsız) |
| α ± iβ, α < 0 | Kararlı odak (içe sarmal) |
| α ± iβ, α > 0 | Kararsız odak (dışa sarmal) |
| ±iβ | Merkez (kapalı yörüngeler) |

İz T = tr A, determinant Δ = det A: λ² − Tλ + Δ = 0. Δ < 0 ⇒ eyer; Δ > 0, T < 0 ⇒ kararlı.

## 5. Laplace ile sistemler

**Örnek 5**: x' = y + 1, y' = x, x(0) = y(0) = 0. sX = Y + 1/s, sY = X ⇒ X = 1/(s² − 1), Y = 1/(s(s² − 1)) ⇒
**x = sinh t, y = cosh t − 1**.

## 6. Final tekrarı — dönem haritası

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1 | Temel kavramlar | Mertebe, derece, doğrusallık; aileden denklem |
| 2 | Ayrılabilir | dy/h(y) = g dx; kayıp çözümler; u = ax + by |
| 3 | Homojen | y = vx; doğrusal kesirli (öteleme) |
| 4 | Tam ve integrasyon çarpanı | M_y = N_x; μ(x), μ(y) |
| 5 | Doğrusal 1. mertebe | μ = e^{∫P}; varlık-teklik |
| 6 | Bernoulli, Riccati, Clairaut | v = y¹⁻ⁿ; y = y₁ + 1/v; zarf |
| 7 | Uygulamalar | Büyüme, soğuma, karışım, RC/RL, dik yörüngeler |
| 8 | Doğrusal teori | Wronskiyen, Abel, mertebe düşürme |
| 9 | Sabit katsayılı homojen | Üç kök durumu, Euler-Cauchy |
| 10 | Belirsiz katsayılar | Tahmin tablosu, çakışma kuralı |
| 11 | Parametrelerin değişimi | u₁' = −y₂R/W, u₂' = y₁R/W; titreşimler |
| 12–13 | Laplace | Tablo, öteleme, kısmi kesir, u(t − a), δ, konvolüsyon |
| 14 | Sistemler | Yok etme, özdeğer-özvektör |

## Sınavda nasıl çıkar?

- 2 × 2 sistemi yok etme veya özdeğerlerle çözme (BDP).
- Karmaşık ve katlı özdeğer durumları.
- Yüksek mertebe denklemi sisteme çevirme.
- Denge noktasının türünü özdeğerlerle belirleme.
- Laplace ile sistem çözme.
