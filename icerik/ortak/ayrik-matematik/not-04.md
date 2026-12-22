# Kümeler ve Küme İşlemleri

Küme, matematiğin ve bilgisayar biliminin en temel yapı taşıdır: veritabanı sorguları (SQL'de UNION, INTERSECT, EXCEPT), Python'daki `set`
tipi, bit maskeleri ve olasılık hesapları hep küme işlemleridir. Bu hafta küme gösterimlerini, alt küme ve kuvvet kümesini, kartezyen
çarpımı, küme işlemlerini, küme özdeşliklerini ve **içerme-dışlama ilkesini** öğreneceğiz.

## 1. Küme ve gösterimler

**Küme**: iyi tanımlanmış, birbirinden farklı nesnelerin topluluğu. Sıra ve tekrar önemsizdir: {1, 2, 3} = {3, 1, 2} = {1, 1, 2, 3}. {{neden: -}}

- **Liste yöntemi**: A = {1, 2, 3, 4}. {{neden: -}}
- **Ortak özellik yöntemi**: A = {x ∈ ℤ | 1 ≤ x ≤ 4}. {{neden: -}}
- **Özel kümeler**: ℕ (doğal), ℤ (tam), ℚ (rasyonel), ℝ (gerçek) sayılar; **∅** boş küme.
- **Eleman**: 2 ∈ A, 5 ∉ A. **Eleman sayısı (kardinalite)**: |A| = 4.

> ⚠️ ∅ ≠ {∅}. ∅'nin elemanı yoktur (|∅| = 0); {∅} ise bir elemanlı kümedir (|{∅}| = 1).

## 2. Alt küme ve eşitlik

- **A ⊆ B**: A'nın her elemanı B'de: ∀x (x ∈ A → x ∈ B).
- **A ⊂ B (öz alt küme)**: A ⊆ B ve A ≠ B.
- **A = B** ⇔ A ⊆ B ve B ⊆ A (küme eşitliği bu iki yönle ispatlanır).
- Her küme için ∅ ⊆ A ve A ⊆ A.

> ⚠️ ∈ ile ⊆ farklıdır: A = {1, {2}} için 1 ∈ A, {2} ∈ A, {1} ⊆ A, ama 2 ∉ A ve {2} ⊆ A yanlıştır (çünkü 2 ∉ A).

## 3. Kuvvet kümesi ve kartezyen çarpım

**Kuvvet kümesi** P(A): A'nın tüm alt kümelerinin kümesi. |A| = n ⇒ |P(A)| = 2ⁿ. {{neden:  ¦ Her eleman için alt kümede olma veya olmama seçimi vardır}}

P({a, b}) = {∅, {a}, {b}, {a, b}} (4 eleman). P(∅) = {∅} (1 eleman). {{neden: Kümenin tüm alt kümelerini listele ¦ Boş kümenin tek alt kümesi kendisidir}}

**Kartezyen çarpım**: A × B = {(a, b) | a ∈ A, b ∈ B}. **Sıralı ikililer**: (a, b) ≠ (b, a) (a ≠ b ise). {{neden: -}}

- A = {1, 2}, B = {x, y, z} ⇒ A × B = {(1,x), (1,y), (1,z), (2,x), (2,y), (2,z)}; |A × B| = |A| · |B| = 6. {{neden:  ¦ A ve B elemanlarından tüm sıralı ikilileri oluştur ¦ Eleman sayılarını çarp}}
- Genelde A × B ≠ B × A. A × ∅ = ∅.

## 4. Küme işlemleri

U evrensel küme olsun.

| İşlem | Tanım | Python |
|---|---|---|
| Birleşim A ∪ B | {x \| x ∈ A ∨ x ∈ B} | `A \| B` |
| Kesişim A ∩ B | {x \| x ∈ A ∧ x ∈ B} | `A & B` |
| Fark A − B | {x \| x ∈ A ∧ x ∉ B} | `A - B` |
| Tümleyen A' (Aᶜ) | {x ∈ U \| x ∉ A} | `U - A` |
| Simetrik fark A △ B | (A − B) ∪ (B − A) | `A ^ B` |

Örnek: U = {1, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}:
A ∪ B = {1, …, 7}, A ∩ B = {4, 5}, A − B = {1, 2, 3}, B − A = {6, 7}, A △ B = {1, 2, 3, 6, 7}, A' = {6, 7, 8, 9, 10}. {{neden:  ¦ Birleşim, kesişim, fark, simetrik fark ve tümleyen tanımlarını uygula}}

- A ∩ B = ∅ ise A ve B **ayrık**tır.
- Bilgisayarda küme ↔ **bit dizisi**: U = {1..5}, A = {1, 3, 4} → 10110. ∪ = OR, ∩ = AND, tümleyen = NOT.

## 5. Küme özdeşlikleri

Önermeler mantığındaki eşdeğerliklerin aynısıdır (∪ ↔ ∨, ∩ ↔ ∧, ' ↔ ¬).

| Özdeşlik | Biçim |
|---|---|
| Etkisiz eleman | A ∪ ∅ = A, A ∩ U = A |
| Yutan eleman | A ∪ U = U, A ∩ ∅ = ∅ |
| Tümleme | A ∪ A' = U, A ∩ A' = ∅, (A')' = A |
| Değişme, birleşme | A ∪ B = B ∪ A, (A ∪ B) ∪ C = A ∪ (B ∪ C) |
| Dağılma | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) |
| **De Morgan** | (A ∪ B)' = A' ∩ B', (A ∩ B)' = A' ∪ B' |
| Yutma | A ∪ (A ∩ B) = A, A ∩ (A ∪ B) = A |
| Fark | A − B = A ∩ B' |

**İspat yolları**: (1) eleman ispatı (her iki yönde ⊆), (2) üyelik tablosu (doğruluk tablosu gibi), (3) bilinen özdeşliklerle dönüştürme.

Örnek (eleman ispatı, De Morgan): x ∈ (A ∪ B)' ⇔ x ∉ A ∪ B ⇔ ¬(x ∈ A ∨ x ∈ B) ⇔ x ∉ A ∧ x ∉ B ⇔ x ∈ A' ∩ B'. ∎

## 6. İçerme-dışlama ilkesi

**İki küme**: |A ∪ B| = |A| + |B| − |A ∩ B|. {{neden: İki kez sayılan kesişimi toplamdan çıkar}}

**Üç küme**: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. {{neden: İkili kesişimleri çıkarıp üçlü kesişimi geri ekle}}

**Örnek 1**: 1–100 arasında 2 veya 3'e bölünen sayı: |A₂| = 50, |A₃| = 33, |A₆| = 16 ⇒ 50 + 33 − 16 = **67**. {{neden: Her kümenin eleman sayısını tam bölme ile bul ¦ İki küme için içerme-dışlama ilkesini uygula}}

**Örnek 2**: 1–100 arasında 2, 3 veya 5'e bölünen sayı: 50 + 33 + 20 − 16 − 10 − 6 + 3 = **74**. Hiçbirine bölünmeyen: 100 − 74 = 26. {{neden: Üç küme için içerme-dışlama ilkesini uygula ¦ Evrensel kümeden birleşimin eleman sayısını çıkar}}

**Örnek 3**: 40 öğrencilik sınıfta 25'i Python, 18'i C biliyor, 7'si ikisini de biliyor. En az birini bilen 25 + 18 − 7 = 36,
hiçbirini bilmeyen 4 öğrenci.

> 💡 "a'ya bölünen sayısı" = ⌊n/a⌋; "a ve b'ye bölünen" = ⌊n/ekok(a, b)⌋.

## Sınavda nasıl çıkar?

- ∈ / ⊆ ayrımı, ∅ ve {∅} soruları.
- Kuvvet kümesini yazma, eleman sayısı (2ⁿ); kartezyen çarpım.
- Verilen kümelerle ∪, ∩, −, △, tümleyen hesabı.
- Özdeşliği eleman ispatı veya özdeşliklerle kanıtlama.
- İçerme-dışlama ile sayma problemleri (bölünebilme, anket).
