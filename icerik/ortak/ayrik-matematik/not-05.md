# Fonksiyonlar

Fonksiyon kavramı programlamadaki fonksiyonların, hash fonksiyonlarının, şifrelemenin (birebir olmalı!) ve veri yapısı eşlemelerinin
matematiksel temelidir. Bu hafta fonksiyonun tanımını, birebir/örten/birebir-örten olmayı, ters ve bileşke fonksiyonu, taban/tavan
fonksiyonlarını ve sonlu kümeler arasında fonksiyon saymayı öğreneceğiz.

## 1. Tanım

A'dan B'ye bir **fonksiyon** f: A → B, A'nın **her** elemanını B'nin **tam bir** elemanına eşler.

- A: **tanım kümesi**, B: **değer kümesi** (ortak değer kümesi), f(A) = {f(a) | a ∈ A}: **görüntü kümesi** (f(A) ⊆ B).
- f(a) = b ise b, a'nın **görüntüsü**; a, b'nin bir **ön görüntüsü**dür.

Fonksiyon olmama nedenleri: (1) tanım kümesinde eşlenmeyen eleman var, (2) bir eleman iki farklı elemana eşleniyor.

Örnek: A = {1, 2, 3}, B = {a, b, c, d}. {{neden: -}}
- f = {(1, a), (2, b), (3, a)} — fonksiyondur; görüntü kümesi {a, b}.
- g = {(1, a), (2, b)} — fonksiyon değildir (3 eşlenmemiş).
- h = {(1, a), (1, b), (2, c), (3, d)} — fonksiyon değildir (1 iki yere gidiyor).

## 2. Birebir, örten, birebir-örten

| Özellik | Tanım | Sezgi |
|---|---|---|
| **Birebir (injective)** | f(a₁) = f(a₂) ⇒ a₁ = a₂ | Farklı elemanlar farklı yere gider |
| **Örten (surjective)** | ∀b ∈ B ∃a ∈ A, f(a) = b | B'de boşta eleman kalmaz; f(A) = B |
| **Birebir-örten (bijective)** | Hem birebir hem örten | Tam eşleşme |

Sonlu kümelerde:
- f birebir ⇒ |A| ≤ |B|. f örten ⇒ |A| ≥ |B|. f birebir-örten ⇒ |A| = |B|. {{neden:  ¦ Her eleman farklı görüntüye gittiği için değer kümesi en az tanım kümesi kadardır ¦ Değer kümesinin her elemanı örtüldüğü için tanım kümesi en az değer kümesi kadardır ¦ Hem birebir hem örten olduğundan iki kümenin eleman sayıları eşittir}}
- |A| = |B| ise f birebir ⇔ f örten.

Örnekler:
- f: ℤ → ℤ, f(x) = x + 3: birebir-örten (ters: x − 3).
- f: ℤ → ℤ, f(x) = 2x: birebir, örten değil (tek sayılar görüntü değil).
- f: ℝ → ℝ, f(x) = x²: birebir değil (f(2) = f(−2)), örten değil (negatifler).
- f: ℝ → [0, ∞), f(x) = x²: örten, birebir değil. f: [0, ∞) → [0, ∞), f(x) = x²: birebir-örten.

**İspat şablonu**:
- Birebir: f(a₁) = f(a₂) varsay, a₁ = a₂'ye ulaş. Değilse: f(a₁) = f(a₂) olan a₁ ≠ a₂ göster. {{neden: -}}
- Örten: rastgele b ∈ B al, f(a) = b'yi sağlayan a'yı bul (ve a ∈ A olduğunu kontrol et).

## 3. Ters fonksiyon ve bileşke

- f birebir-örten ise **ters** f⁻¹: B → A, f⁻¹(b) = a ⇔ f(a) = b. Yalnızca birebir-örten fonksiyonların tersi vardır.
- f(x) = 3x − 2 (ℝ → ℝ): y = 3x − 2 ⇒ x = (y + 2)/3 ⇒ f⁻¹(x) = (x + 2)/3. {{neden: Görüntüye y adını ver ¦ Denklemde x değişkenini yalnız bırak ¦ x ile y yer değiştirerek ters fonksiyonu yaz}}

**Bileşke**: g: A → B, f: B → C için (f ∘ g)(x) = f(g(x)). **Önce g**, sonra f.

- f(x) = 2x + 3, g(x) = 3x + 2 ⇒ (f ∘ g)(x) = 2(3x + 2) + 3 = 6x + 7; (g ∘ f)(x) = 3(2x + 3) + 2 = 6x + 11. {{neden:  ¦ f içinde x yerine g(x) yazıp düzenle ¦ g içinde x yerine f(x) yazıp düzenle}}
- Genelde f ∘ g ≠ g ∘ f. Bileşke birleşmelidir: f ∘ (g ∘ h) = (f ∘ g) ∘ h.
- f ∘ f⁻¹ = f⁻¹ ∘ f = birim fonksiyon. (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹. {{neden:  ¦ Bileşkenin tersinde fonksiyonların sırası tersine döner}}
- f ve g birebir ⇒ f ∘ g birebir; f ve g örten ⇒ f ∘ g örten.

## 4. Taban ve tavan fonksiyonları

- **Taban** ⌊x⌋: x'ten küçük veya eşit en büyük tam sayı. ⌊3,7⌋ = 3, ⌊−3,7⌋ = −4, ⌊5⌋ = 5.
- **Tavan** ⌈x⌉: x'ten büyük veya eşit en küçük tam sayı. ⌈3,2⌉ = 4, ⌈−3,2⌉ = −3, ⌈5⌉ = 5.
- Özellikler: ⌊x⌋ ≤ x < ⌊x⌋ + 1; ⌈x⌉ − 1 < x ≤ ⌈x⌉; ⌊x + n⌋ = ⌊x⌋ + n (n tam); ⌊−x⌋ = −⌈x⌉. {{neden: -}}
- Uygulama: **n bayt veri 8 baytlık bloklara** bölünürse ⌈n/8⌉ blok gerekir (1000 bayt → 125 blok, 100 bayt → 13 blok). C'de pozitif tam sayılarla a / b = ⌊a/b⌋.

> ⚠️ Python'da `int(-3.7)` = −3 (sıfıra doğru keser), `math.floor(-3.7)` = −4. Negatif sayılarda farklıdır.

## 5. Fonksiyon sayma

|A| = m, |B| = n olsun.

| Tür | Sayı | Örnek (m = 3, n = 4) |
|---|---|---|
| Tüm fonksiyonlar A → B | nᵐ | 4³ = 64 |
| Birebir fonksiyonlar (m ≤ n) | n · (n − 1) · … · (n − m + 1) = P(n, m) | 4 · 3 · 2 = 24 |
| Birebir-örten (m = n) | n! | — |
| Örten fonksiyonlar | içerme-dışlama ile | — |

**Örten sayısı** (m elemandan n elemana): Σₖ₌₀ⁿ (−1)ᵏ · C(n, k) · (n − k)ᵐ.
Örnek: 4 → 3: 3⁴ − 3 · 2⁴ + 3 · 1⁴ − 0 = 81 − 48 + 3 = **36**. 5 → 3: 243 − 96 + 3 = **150**. {{neden: Örten fonksiyon sayısı formülünde değerleri yerine koy ¦ Aynı formülü bu eleman sayıları için uygula}}

## Sınavda nasıl çıkar?

- Verilen bağıntının fonksiyon olup olmadığı; görüntü kümesi.
- Birebir/örten ispatı veya karşı örnek (tanım ve değer kümesine dikkat!).
- Ters fonksiyon ve bileşke hesabı; f ∘ g ≠ g ∘ f.
- Taban/tavan değerleri ve blok/paket sayısı problemleri.
- Fonksiyon, birebir fonksiyon ve örten fonksiyon sayısı.
