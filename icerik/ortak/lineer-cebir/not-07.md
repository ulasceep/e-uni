# Lineer Birleşim, Germe ve Lineer Bağımsızlık

Bir vektör uzayını tanımlamak için içindeki sonsuz vektörün hepsini yazamayız; bunun yerine birkaç "yapı taşı" vektör seçer,
diğerlerini bunların **lineer birleşimi** olarak elde ederiz. Bu hafta bir vektörün verilen vektörlerle **ifade edilip edilemeyeceğini**,
bir kümenin bir uzayı **gerip germediğini** ve kümedeki vektörlerin **gereksiz (bağımlı)** olup olmadığını incelemeyi öğreniyoruz.

## 1. Lineer birleşim

v₁, …, vₖ ∈ V ve c₁, …, cₖ ∈ ℝ için **c₁v₁ + c₂v₂ + … + cₖvₖ** ifadesine **lineer birleşim** denir.

**b'nin v₁, …, vₖ'nin lineer birleşimi olup olmadığı** ⇔ **[v₁ v₂ … vₖ] c = b** sisteminin çözümü olup olmadığı.

**Örnek**: (1, 2, 4), v₁ = (1, 2, 1), v₂ = (2, 1, 0), v₃ = (1, −1, 2)'nin lineer birleşimi midir?
Sistem çözülür: c = (2, −1, 1) ⇒ (1, 2, 4) = 2v₁ − v₂ + v₃ ✓. {{neden: Vektörü lineer birleşim yazıp katsayı sistemini çöz ¦ Bulunan katsayılarla lineer birleşimi açıkça doğrula}}

**Örnek**: (2, 5, 3) = 2(1, 1, 0) + 3(0, 1, 1) ✓; ama (2, 5, 4) bu iki vektörün birleşimi **değildir** (sistem tutarsız).

## 2. Germe (span)

**span{v₁, …, vₖ}** = v₁, …, vₖ'nin tüm lineer birleşimlerinin kümesi.
- Her zaman V'nin bir **alt uzayıdır** ve v₁, …, vₖ'yi içeren en küçük alt uzaydır.
- span{v} (v ≠ 0): orijinden geçen doğru. span{u, v} (paralel değillerse): orijinden geçen düzlem.
- span{v₁, …, vₖ} = V ise bu küme V'yi **gerer** (geren küme).

**ℝⁿ'i germe testi**: [v₁ … vₖ]c = b **her b için** çözülebilir olmalı ⇔ matrisin **her satırında öncü** var (rank = n).
k < n ise ℝⁿ gerilemez. n vektör için: ℝⁿ'i gerer ⇔ **det [v₁ … vₙ] ≠ 0**.

## 3. Lineer bağımsızlık

**c₁v₁ + c₂v₂ + … + cₖvₖ = 0** denkleminin **tek çözümü c₁ = c₂ = … = cₖ = 0** ise küme **lineer bağımsızdır**.
Sıfır olmayan çözüm varsa **lineer bağımlıdır** — en az bir vektör diğerlerinin lineer birleşimidir (gereksizdir).

**Test**: vektörleri sütun yap, **[v₁ … vₖ]c = 0** homojen sistemini çöz:
- Her sütunda öncü (serbest değişken yok) ⇒ **bağımsız**.
- Serbest değişken var ⇒ **bağımlı**; çözüm bağıntıyı verir.
- n vektör ℝⁿ'de: bağımsız ⇔ **det ≠ 0**.

**Örnek**: (1, 2, 3), (2, 5, 7), (1, 3, 4): det = 0 ⇒ bağımlı; sıfır uzayından **u₁ − u₂ + u₃ = 0**. {{neden: Vektörleri matrise yerleştirip determinantın sıfır olduğunu gör ¦ Determinant sıfır olduğundan bağımlıdır ve sıfır uzayından bağıntıyı oku}}

## 4. Hızlı kurallar

- **Sıfır vektörü içeren** küme bağımlıdır (1·0 = 0).
- **İki vektör** bağımlı ⇔ biri diğerinin katı (paralel).
- ℝⁿ'de **n'den fazla** vektör her zaman bağımlıdır (bilinmeyen > denklem ⇒ serbest değişken).
- Bağımsız kümenin alt kümesi bağımsızdır; bağımlı kümeyi içeren küme bağımlıdır.
- Basamak biçimdeki matrisin sıfır olmayan satırları bağımsızdır.

## 5. Polinom, matris ve fonksiyon kümeleri

- **Polinomlar**: katsayıları vektör gibi yaz. 1 + x, x + x², 1 + x² ⇒ sütunlar (1, 1, 0), (0, 1, 1), (1, 0, 1), det = 2 ≠ 0 ⇒ bağımsız.
  1 − x + 2x², 2 + x + x², 1 + 5x − 4x²: det = 0, bağıntı 3p₁ − 2p₂ + p₃ = 0. {{neden:  ¦ Polinomları katsayı vektörlerine çevirip determinantın sıfır olmadığını gör ¦ Determinant sıfırdan farklı olduğundan polinomlar lineer bağımsızdır ¦ Katsayı determinantı sıfır olduğundan bağıntıyı ara}}
- **Matrisler**: aA₁ + bA₂ + cA₃ = 0 matris denklemini eleman eleman yaz.
- **Fonksiyonlar — Wronskiyen**: W(f₁, …, fₙ) = det [f₁ … fₙ; f₁' … fₙ'; …; f₁⁽ⁿ⁻¹⁾ … fₙ⁽ⁿ⁻¹⁾].
  **Bir noktada W ≠ 0 ⇒ bağımsız**. W(eˣ, e²ˣ, e³ˣ) = 2e⁶ˣ ≠ 0; W(1, x, x²) = 2.
  Dikkat: W ≡ 0 her zaman bağımlılık anlamına gelmez (genel fonksiyonlar için); bağımlılığı göstermek için açık bağıntı verin:
  sin²x + cos²x − 1 = 0 ⇒ {sin²x, cos²x, 1} bağımlı. {{neden:  ¦  ¦  ¦ Üstel fonksiyonların türevlerinden oluşan Wronskiyen determinantını aç ¦ Polinomların türevlerinden oluşan üçgen determinantı köşegenden oku ¦  ¦ Sıfırdan farklı katsayılı lineer bağıntı bulunduğundan küme bağımlıdır}}

## Sınavda nasıl çıkar?

- Bir vektörün lineer birleşim olarak yazılması (katsayıları bulma) veya yazılamayacağının gösterilmesi.
- Bir kümenin ℝⁿ'i gerip germediği; span'ın geometrik tanımı (doğru, düzlem).
- Bağımsızlık testi (det, eliminasyon); bağımlıysa bağıntıyı bulma; parametreye göre bağımsızlık.
- Polinom/matris/fonksiyon kümeleri, Wronskiyen; ispatlar (n + 1 vektör bağımlıdır vb.).
