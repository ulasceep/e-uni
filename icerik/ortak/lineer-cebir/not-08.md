# Taban ve Boyut

Geçen hafta iki ayrı soru sorduk: Küme uzayı **geriyor mu?** Küme **bağımsız mı?** Bu ikisini birden sağlayan kümeye **taban** denir:
uzayın her elemanını **tek bir şekilde** ifade etmeye yetecek kadar vektör, fazlası değil. Tabandaki vektör sayısı **boyuttur** ve
uzayın "kaç serbest yönü olduğunu" söyler. Bu hafta taban bulmayı, boyutu hesaplamayı ve **koordinat vektörlerini** öğreniyoruz.

## 1. Taban

V'nin {v₁, …, vₙ} alt kümesi **taban**dır ⇔
1. **lineer bağımsızdır**, ve
2. **V'yi gerer**.

**Tek gösterim teoremi**: B taban ise her v ∈ V **tek bir şekilde** v = c₁v₁ + … + cₙvₙ olarak yazılır.
(İki farklı gösterim olsaydı farkları sıfırın aşikâr olmayan bir birleşimi olurdu ⇒ bağımlılık.)

## 2. Standart tabanlar

| Uzay | Standart taban | Boyut |
|---|---|---|
| ℝⁿ | e₁ = (1, 0, …, 0), …, eₙ | n |
| Pₙ | 1, x, x², …, xⁿ | **n + 1** |
| Mₘₓₙ | Eᵢⱼ (yalnız (i, j) elemanı 1) | mn |
| {0} | ∅ | 0 |

Sonsuz boyutlu uzaylar da vardır: tüm polinomlar P, C[a, b].

## 3. Boyut

**Teorem**: Bir uzayın tüm tabanları **aynı sayıda** vektör içerir. Bu sayı **dim V**'dir.

Sonuçlar (dim V = n):
- n'den fazla vektör ⇒ **bağımlı**; n'den az vektör ⇒ V'yi **geremez**.
- **Tam n vektör** için: bağımsız ⇔ gerer ⇔ taban (**ikisinden birini kontrol etmek yeter**).
- W ⊆ V alt uzay ⇒ dim W ≤ dim V; eşitlik ⇔ W = V. {{neden: -}}

**ℝⁿ'de n vektör taban mı?** ⇔ **det [v₁ … vₙ] ≠ 0**.
Örnek: (1, 1, 0), (0, 1, 1), (1, 0, 1): det = 2 ⇒ ℝ³'ün tabanı. {{neden:  ¦ Vektörleri matrise yerleştirip determinantın sıfırdan farklı olduğunu gör ¦ Boyut kadar bağımsız vektör uzay için taban oluşturur}}

## 4. Taban bulma yöntemleri

**(a) Bir kümenin gerdiği uzay için**: vektörleri **satır** olarak yaz, satır basamak biçime getir; sıfır olmayan satırlar tabandır
(veya vektörleri **sütun** yaz; **öncü sütunlara karşılık gelen özgün vektörler** tabandır).
Örnek: (1, 2, 0, 1), (2, 4, 1, 3), (3, 6, 1, 4), (1, 2, 1, 2): v₃ = v₁ + v₂, v₄ = v₂ − v₁ ⇒ taban {v₁, v₂}, boyut 2. {{neden: Son iki vektörün ilk ikisinin lineer birleşimi olduğunu belirle ¦ Bağımlı vektörleri çıkarınca kalan bağımsız vektörler tabanı verir}}

**(b) Denklemlerle verilen alt uzay için**: homojen sistemi çöz, **serbest değişkenlere sırayla 1 (diğerlerine 0)** ver.
Örnek: W = {(x, y, z, w): x + y + z + w = 0} ⇒ x = −y − z − w ⇒ taban (−1, 1, 0, 0), (−1, 0, 1, 0), (−1, 0, 0, 1); **dim W = 3**.
Genel kural: **boyut = serbest değişken sayısı**. {{neden:  ¦ Denklemden temel değişkeni serbest değişkenler cinsinden yalnız bırak ¦ Serbest değişkenlere sırayla bir ve sıfır vererek taban vektörlerini yaz}}

**(c) Bağımsız kümeyi tabana genişletme**: {(1, 1, 0), (1, 0, 1)}'e eklenecek vektörü, det ≠ 0 olacak şekilde seç: (0, 0, 1) ⇒ det = −1 ✓.
(Standart taban vektörlerinden uygun olanı denemek pratiktir.) {{neden:  ¦ Oluşan matrisin determinantı sıfır olmadığından seçim tabanı tamamlar}}

**(d) Geren kümeyi tabana indirgeme**: bağımlı (gereksiz) vektörleri çıkar.

## 5. Koordinat vektörü

B = {v₁, …, vₙ} **sıralı** taban, v = c₁v₁ + … + cₙvₙ ise **[v]_B = (c₁, …, cₙ)**.
Bulmak için [v₁ … vₙ]c = v sistemini çöz. {{neden: -}}

- ℝ²: B = {(2, 1), (1, 3)}, v = (7, 11) ⇒ [v]_B = **(2, 3)** (2(2, 1) + 3(1, 3) = (7, 11)). {{neden:  ¦ Vektörü taban elemanlarının lineer birleşimi olarak yazıp katsayıları oku}}
- ℝ³: B = {(1, 1, 0), (0, 1, 1), (1, 0, 1)}, v = (3, 5, 4) ⇒ [v]_B = **(2, 3, 1)**. {{neden:  ¦ Taban vektörleriyle kurulan lineer sistemi çözerek koordinatları bul}}
- P₂: B = {1, 1 + x, 1 + x + x²}, p = 2 + 3x + 5x² ⇒ [p]_B = **(−1, −2, 5)**. {{neden:  ¦ Polinomu taban polinomlarının lineer birleşimi yazıp katsayıları eşitle}}

Koordinatlar sayesinde **her n boyutlu uzay ℝⁿ gibi davranır**: polinom/matris problemleri ℝⁿ'deki sistemlere dönüşür.

## 6. Alt uzay boyutları — örnekler

- 2 × 2 simetrik matrisler: [a b; b c] ⇒ boyut 3. 3 × 3 üst üçgen matrisler: boyut 6. İzi 0 olan 2 × 2 matrisler: boyut 3.
- {p ∈ P₃ : p(1) = 0}: a₀ + a₁ + a₂ + a₃ = 0 ⇒ boyut 3, taban {x − 1, x² − 1, x³ − 1}. {{neden: Koşulu genel polinomun katsayıları cinsinden denklem olarak yaz ¦ Bir katsayıyı diğerleri cinsinden yazıp serbest katsayılarla tabanı oluştur}}
- ℝ³'ün alt uzayları boyuta göre: 0 (orijin), 1 (doğru), 2 (düzlem), 3 (ℝ³).

## Sınavda nasıl çıkar?

- Bir kümenin taban olup olmadığını gösterme (bağımsızlık + germe; n vektörde det).
- Denklemle verilen alt uzayın (ℝⁿ, Pₙ, matrisler) tabanını ve boyutunu bulma.
- Geren kümeden taban seçme; bağımsız kümeyi tabana genişletme.
- Koordinat vektörü hesaplama; boyut teoremleriyle doğru/yanlış soruları.
