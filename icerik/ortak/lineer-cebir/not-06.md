# Vektör Uzayları ve Alt Uzaylar

Şimdiye kadar vektörleri ℝⁿ'deki sayı listeleri olarak kullandık. Lineer cebirin gücü, aynı kuralların **matrislere, polinomlara,
fonksiyonlara** da uygulanabilmesinden gelir. Bu hafta "toplanabilen ve sayıyla çarpılabilen nesneler" fikrini **vektör uzayı**
tanımıyla soyutluyor, bir kümenin **alt uzay** olup olmadığını test etmeyi öğreniyoruz. Sonraki haftalardaki taban, boyut, rank
kavramlarının hepsi bu tanımın üzerine kurulur.

## 1. ℝⁿ'de vektörler

u = (u₁, …, uₙ), v = (v₁, …, vₙ): **u + v = (u₁ + v₁, …, uₙ + vₙ)**, **cu = (cu₁, …, cuₙ)**.
Geometrik olarak toplama paralelkenar kuralıdır; skalerle çarpma boyu |c| kat değiştirir, c < 0 ise yönü çevirir.

## 2. Vektör uzayı aksiyomları

Bir V kümesi, toplama ve (gerçek) skalerle çarpma işlemleriyle birlikte, her u, v, w ∈ V ve c, d ∈ ℝ için şunları sağlıyorsa
**vektör uzayıdır**:

| # | Aksiyom |
|---|---|
| 1 | u + v ∈ V (toplamaya göre **kapalılık**) |
| 2 | u + v = v + u |
| 3 | (u + v) + w = u + (v + w) |
| 4 | Bir **sıfır vektörü** 0 vardır: u + 0 = u |
| 5 | Her u için −u vardır: u + (−u) = 0 |
| 6 | cu ∈ V (skalerle çarpmaya göre **kapalılık**) |
| 7 | c(u + v) = cu + cv |
| 8 | (c + d)u = cu + du |
| 9 | c(du) = (cd)u |
| 10 | 1·u = u |

Sonuçlar: 0·u = 0, c·0 = 0, (−1)u = −u.

## 3. Önemli örnekler

- **ℝⁿ** (standart işlemlerle).
- **Mₘₓₙ**: tüm m × n matrisler.
- **Pₙ**: derecesi **en fazla n** olan polinomlar (a₀ + a₁x + … + aₙxⁿ). ("Derecesi tam n" olanlar uzay değildir: x² + (−x² + 1) = 1 derece düşer.)
- **C[a, b]**: [a, b]'de sürekli fonksiyonlar; **F(ℝ)**: tüm gerçek fonksiyonlar.
- Homojen diferansiyel denklem y'' + y = 0'ın çözümleri.

**Uzay olmayan örnekler**:
- ℝ² üzerinde (x₁, y₁) ⊕ (x₂, y₂) = (x₁ + x₂ + 1, y₁ + y₂) gibi **değiştirilmiş işlemler** bazı aksiyomları bozabilir (bkz. sorular).
- {(x, y): x ≥ 0} (birinci ve dördüncü bölge): −1 ile çarpınca dışarı çıkar.

## 4. Alt uzay ve alt uzay testi

V vektör uzayının, aynı işlemlerle kendisi de vektör uzayı olan alt kümesine **alt uzay** denir.

**Alt uzay testi**: W ⊆ V, şu üç koşulu sağlıyorsa alt uzaydır:
1. **0 ∈ W** (boş değil; sıfır vektörü içeriyor),
2. u, v ∈ W ⇒ **u + v ∈ W**,
3. u ∈ W, c ∈ ℝ ⇒ **cu ∈ W**.
(2 ve 3 birlikte: cu + dv ∈ W.)

**Hızlı eleme**: sıfır vektörünü içermeyen küme alt uzay **olamaz**. Örnek: x + y = 1 doğrusu.

**Örnekler**:
- ℝ³'te **orijinden geçen** doğrular ve düzlemler alt uzaydır: {(x, y, z): 2x − y + 3z = 0} ✓.
- **Ax = 0'ın çözüm kümesi** (sıfır uzayı) ℝⁿ'nin alt uzayıdır. Ax = b (b ≠ 0) çözüm kümesi **değildir**.
- Simetrik n × n matrisler Mₙₓₙ'nin alt uzayıdır; tersinir matrisler **değildir** (0 tersinir değil; I + (−I) = 0).
- {p ∈ P₂ : p(1) = 0} alt uzaydır; {p ∈ P₂ : p(1) = 1} değildir. {{neden: Sıfır polinomunu içerir ve toplama ile skaler çarpmaya kapalıdır ¦ Sıfır polinomunu içermediğinden alt uzay koşulunu sağlamaz}}
- {(x, y): xy = 0} (iki eksenin birleşimi) alt uzay değildir: (1, 0) + (0, 1) = (1, 1) dışarıda.
- {(x, y): y = x²} değildir: (1, 1) ∈, ama 2·(1, 1) = (2, 2) ∉.

ℝ²'nin alt uzayları yalnızca: {0}, orijinden geçen doğrular, ℝ²'nin kendisi. ℝ³'te ek olarak orijinden geçen düzlemler.

## 5. Alt uzayların kesişimi ve toplamı

- **W₁ ∩ W₂** her zaman alt uzaydır.
- **W₁ ∪ W₂** genellikle **değildir** (iki eksen örneği); yalnızca biri diğerini içeriyorsa alt uzaydır.
- **W₁ + W₂ = {w₁ + w₂}**: her zaman alt uzaydır ve W₁ ile W₂'yi içeren en küçük alt uzaydır.
  ℝ³'te iki farklı düzlem (orijinden geçen) ⇒ kesişim bir doğru, toplam ℝ³. {{neden: -}}

## Sınavda nasıl çıkar?

- Verilen bir kümenin (vektör, matris, polinom, fonksiyon) alt uzay olup olmadığını 3 koşulla gösterme veya karşı örnek verme.
- Değiştirilmiş işlemlerle tanımlanan bir yapının hangi aksiyomları sağladığını inceleme.
- Ax = 0 ve Ax = b çözüm kümelerinin farkı; birleşim/kesişim/toplam soruları.
