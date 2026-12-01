# Kuvvet Serileri

Şimdiye kadar sabit terimli serileri inceledik. **Kuvvet serisi** ise terimleri x'e bağlı, "sonsuz dereceli bir polinom"dur:
Σ cₙ(x − a)ⁿ. Bu hafta kuvvet serilerinin **yakınsaklık yarıçapını ve aralığını**, **uç noktaların** incelenmesini, kuvvet serilerinin
**türev ve integralini** ve fonksiyonları geometrik seri yardımıyla kuvvet serisi olarak yazmayı öğreniyoruz.

## 1. Tanım

a merkezli kuvvet serisi: Σ (n = 0'dan ∞'a) cₙ(x − a)ⁿ = c₀ + c₁(x − a) + c₂(x − a)² + …

Her x için ayrı bir sayı serisidir; seri x = a'da her zaman yakınsar (toplam c₀).

## 2. Yakınsaklık yarıçapı ve aralığı

**Teorem**: Her kuvvet serisi için şu üç durumdan biri geçerlidir:
1. Yalnızca x = a'da yakınsar (R = 0).
2. Her x için yakınsar (R = ∞).
3. Bir R > 0 vardır: |x − a| < R'de **mutlak** yakınsar, |x − a| > R'de ıraksar; |x − a| = R'de (uç noktalarda) her şey olabilir.

**R'yi bulma (oran testi)**: lim |aₙ₊₁/aₙ| = L|x − a| < 1 ⇒ |x − a| < 1/L. Pratikte R = lim |cₙ/cₙ₊₁| (varsa).

**Uç noktalar ayrıca incelenir** (p-serisi, alterne seri testi vb. ile).

| Seri | R | Aralık |
|---|---|---|
| Σ xⁿ | 1 | (−1, 1) |
| Σ xⁿ/n | 1 | [−1, 1) |
| Σ xⁿ/n² | 1 | [−1, 1] |
| Σ (−1)ⁿ xⁿ/√n | 1 | (−1, 1] |
| Σ xⁿ/n! | ∞ | (−∞, ∞) |
| Σ n! xⁿ | 0 | yalnızca {0} |

**Örnek**: Σ (x − 2)ⁿ/(n 3ⁿ). Oran: |x − 2|/3 · n/(n + 1) → |x − 2|/3 < 1 ⇒ −1 < x < 5, R = 3.
x = 5: Σ 1/n ıraksak. x = −1: Σ (−1)ⁿ/n koşullu yakınsak ⇒ **[−1, 5)**.

**Örnek**: Σ x²ⁿ/9ⁿ = Σ (x²/9)ⁿ: x²/9 < 1 ⇒ |x| < 3; x = ±3'te Σ 1 ıraksak ⇒ (−3, 3).

## 3. Türev ve integral

f(x) = Σ cₙ(x − a)ⁿ, yarıçap R > 0 ise f, (a − R, a + R)'de türevlenebilir ve

- f'(x) = Σ n cₙ (x − a)ⁿ⁻¹
- ∫ f(x) dx = C + Σ cₙ (x − a)ⁿ⁺¹/(n + 1)

**Yarıçap değişmez**; uç noktalardaki davranış değişebilir (yeniden incelenir).

## 4. Fonksiyonların kuvvet serisi gösterimi

Temel: **1/(1 − u) = Σ uⁿ, |u| < 1**. u yerine uygun ifade yazılır:

| Fonksiyon | Seri | Geçerlilik |
|---|---|---|
| 1/(1 + x²) | Σ (−1)ⁿ x²ⁿ | |x| < 1 |
| 1/(2 − x) = (1/2) · 1/(1 − x/2) | Σ xⁿ/2ⁿ⁺¹ | |x| < 2 |
| 1/(3 + x) | Σ (−1)ⁿ xⁿ/3ⁿ⁺¹ | |x| < 3 |
| x/(1 + 4x²) | Σ (−1)ⁿ 4ⁿ x²ⁿ⁺¹ | |x| < 1/2 |
| x³/(1 − 2x) | Σ 2ⁿ xⁿ⁺³ | |x| < 1/2 |

**Türevle**: d/dx [1/(1 − x)] = 1/(1 − x)² = Σ n xⁿ⁻¹ = Σ (n + 1)xⁿ.
**İntegralle**:
- ln(1 + x) = ∫₀ˣ dt/(1 + t) = Σ (−1)ⁿ⁺¹ xⁿ/n = x − x²/2 + x³/3 − …, (−1, 1].
- arctan x = ∫₀ˣ dt/(1 + t²) = Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1), [−1, 1]. x = 1 ⇒ π/4 = 1 − 1/3 + 1/5 − …
- −ln(1 − x) = Σ xⁿ/n ⇒ x = 1/2: Σ 1/(n 2ⁿ) = ln 2.

**Seri toplamı bulma**: Σ n/3ⁿ = x/(1 − x)² (x = 1/3) = (1/3)/(4/9) = **3/4**.

**Yaklaşık integral**: ∫₀^0,5 dx/(1 + x⁴) = Σ (−1)ⁿ (0,5)^(4n + 1)/(4n + 1) ≈ 0,5 − 0,00625 + 0,000217 = 0,49397 (hata ≤ 0,5¹³/13 ≈ 9,4 · 10⁻⁶).

## Sınavda nasıl çıkar?

- Yakınsaklık yarıçapı ve aralığı (uç noktalar dahil, gerekçeli).
- Geometrik seriden yerine koyma, türev ve integralle açılım bulma.
- Kuvvet serisi yardımıyla sayısal seri toplamı veya belirli integralin yaklaşık değeri.
