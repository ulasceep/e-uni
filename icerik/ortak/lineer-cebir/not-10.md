# Lineer Dönüşümler

Matrisleri şimdiye kadar sayı tabloları olarak kullandık. Asıl anlamları şudur: her matris, vektörleri vektörlere götüren bir
**fonksiyondur** ve bu fonksiyon toplamayı ve skalerle çarpmayı korur. Bu tür fonksiyonlara **lineer dönüşüm** denir. Döndürme,
yansıma, izdüşüm, türev, integral — hepsi lineer dönüşümdür. Bu hafta tanımı, örnekleri, **çekirdek ve görüntü** uzaylarını,
**bire bir/örten** olmayı ve **bileşke/ters** dönüşümleri öğreniyoruz.

## 1. Tanım

V ve W vektör uzayları olmak üzere T : V → W, her u, v ∈ V ve c ∈ ℝ için
1. **T(u + v) = T(u) + T(v)** (toplamayı korur),
2. **T(cu) = cT(u)** (skalerle çarpmayı korur)
sağlıyorsa **lineer dönüşümdür**. (Tek koşul: T(cu + dv) = cT(u) + dT(v).)

**Hızlı sonuçlar**: T(0) = 0 (**T(0) ≠ 0 ise lineer değildir**), T(−v) = −T(v), T(Σcᵢvᵢ) = ΣcᵢT(vᵢ).

**Lineer olmayan tipik örnekler**: T(x, y) = (x + 1, y) (öteleme: T(0) ≠ 0), T(x, y) = (x², y), T(x, y) = (xy, x), T(A) = det A.

## 2. Matris dönüşümleri ve standart matris

Her m × n A için **T(x) = Ax** lineerdir. Tersine, **ℝⁿ → ℝᵐ her lineer dönüşüm bir matrisle verilir**:

**Standart matris**: A = [T(e₁) T(e₂) … T(eₙ)] — sütunlar, standart taban vektörlerinin görüntüleri.

**Örnek**: T(x, y) = (x + y, x − y, 2x) ⇒ T(e₁) = (1, 1, 2), T(e₂) = (1, −1, 0) ⇒ A = [1 1; 1 −1; 2 0]. {{neden:  ¦ Standart taban vektörlerinin dönüşüm altındaki görüntülerini bul ¦ Bulunan görüntü vektörlerini standart matrisin sütunları olarak yerleştir}}

**Değerlerden dönüşüm bulma**: T(1, 1) = (3, 1), T(1, −1) = (1, 5) ise (4, 2) = 3(1, 1) + 1(1, −1) ⇒ T(4, 2) = 3(3, 1) + (1, 5) = (10, 8).
Standart matris: A = [3 1; 1 5][1 1; 1 −1]⁻¹ = [2 1; 3 −2].
**Bir lineer dönüşüm, bir tabanın görüntüleriyle tamamen belirlenir.** {{neden: Hedef vektörü görüntüleri bilinen vektörlerin lineer birleşimi olarak yaz ¦ Dönüşümün lineerliğini kullanarak görüntüyü doğrusal birleşimle bul ¦ Görüntü matrisini girdi vektörlerinin matris tersiyle sağdan çarp}}

## 3. Geometrik dönüşümler (ℝ²)

| Dönüşüm | Matris |
|---|---|
| θ açısıyla döndürme | [cos θ −sin θ; sin θ cos θ] |
| x eksenine göre yansıma | [1 0; 0 −1] |
| y = x doğrusuna göre yansıma | [0 1; 1 0] |
| x eksenine izdüşüm | [1 0; 0 0] |
| u doğrultusundaki doğruya izdüşüm | uuᵀ/(uᵀu) |
| k katlı ölçekleme | kI |
| Yatay kayma (shear) | [1 k; 0 1] |

Örnek: y = 2x doğrusuna izdüşüm P = (1/5)[1 2; 2 4]; P(3, 1) = (1, 2). {{neden:  ¦ İzdüşüm matrisini verilen vektörle çarparak görüntüyü bul}}

## 4. Diğer uzaylarda örnekler

- **Türev** D : Pₙ → Pₙ₋₁, D(p) = p' (lineer: (p + q)' = p' + q').
- **İntegral** T(f) = ∫₀ˣ f(t) dt, **değer alma** T(p) = p(2), **devrik** T(A) = Aᵀ, **iz** T(A) = tr A: hepsi lineerdir.

## 5. Çekirdek ve görüntü

- **Çekirdek** ker T = {v : T(v) = 0} — V'nin alt uzayı (matris için N(A)).
- **Görüntü** Im T = {T(v)} — W'nin alt uzayı (matris için C(A)).
- **Boyut teoremi**: **dim ker T + dim Im T = dim V** (rank–sıfırlığın genel hâli).

**Örnek**: T(x, y, z) = (x + 2y − z, 2x + 4y + z, 3x + 6y). A'nın rankı 2:
ker T = span{(−2, 1, 0)} (bir doğru), Im T = span{(1, 2, 3), (−1, 1, 0)} = {x + y − z = 0} düzlemi. 1 + 2 = 3 ✓. {{neden:  ¦ Çekirdek ve görüntü boyutlarının toplamını rank-sıfırlık teoremiyle doğrula}}

**Türev** D : P₃ → P₂: ker D = sabitler (boyut 1), Im D = P₂ (boyut 3); 1 + 3 = 4 ✓. {{neden:  ¦ Çekirdek ve görüntü boyutlarının toplamının tanım kümesi boyutunu verdiğini doğrula}}

## 6. Bire bir, örten, izomorfizm

- **Bire bir** (injektif): T(u) = T(v) ⇒ u = v ⇔ **ker T = {0}**. {{neden: -}}
- **Örten** (sürjektif): Im T = W ⇔ dim Im T = dim W. {{neden: -}}
- **İzomorfizm**: bire bir ve örten. dim V = dim W = n ise bire bir ⇔ örten ⇔ izomorfizm.
- Her n boyutlu uzay ℝⁿ'e izomorftur (koordinat dönüşümü v ↦ [v]_B).
- dim V > dim W ⇒ T bire bir olamaz; dim V < dim W ⇒ örten olamaz.

Örnek: T(x, y) = (x + y, x − y, 2x): ker = {0} ⇒ bire bir; ama ℝ² → ℝ³, görüntü 2 boyutlu ⇒ örten değil. {{neden:  ¦ Çekirdek yalnızca sıfır olduğundan bire birdir, görüntü boyutunu karşılaştır ¦ Görüntü boyutu hedef uzayın boyutundan küçük olduğundan örten değildir}}

## 7. Bileşke ve ters dönüşüm

- **(T₂ ∘ T₁)(x) = T₂(T₁(x))**, matrisi **A₂A₁** (sağdan sola!).
  Örnek: önce y = x'e göre yansıma S, sonra 90° döndürme R: RS = [−1 0; 0 1] (y eksenine göre yansıma); SR = [1 0; 0 −1] — **sıra önemli**.
- T tersinir (izomorfizm) ⇔ A tersinir; **T⁻¹'in matrisi A⁻¹**.
  T(x, y) = (2x + y, x + y) ⇒ T⁻¹(x, y) = (x − y, −x + 2y). {{neden:  ¦ Dönüşümün standart matrisinin tersini alarak ters dönüşümü yaz}}

## Sınavda nasıl çıkar?

- Bir fonksiyonun lineer olup olmadığını gösterme (iki koşul veya T(0) ≠ 0 karşı örneği).
- Standart matris bulma; tabandaki değerlerden T'yi bulma.
- Çekirdek ve görüntü tabanları, boyut teoremi; bire bir/örten tartışması.
- Geometrik dönüşüm matrisleri, bileşke ve ters dönüşüm.
