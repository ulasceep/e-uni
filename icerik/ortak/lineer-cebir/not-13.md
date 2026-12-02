# Köşegenleştirme

Geçen hafta özvektörlerin matrisin "doğal yönleri" olduğunu gördük. Eğer bu yönlerden **bir taban** kurabilirsek, o tabanda matris
**köşegen** olur: her yönde yalnızca bir ölçekleme. Bu, **matris kuvvetlerini**, **yinelemeli dizileri**, **Markov zincirlerini** ve
**diferansiyel denklem sistemlerini** çözmeyi son derece kolaylaştırır. Bu hafta köşegenleştirmenin koşulunu, yöntemini, simetrik
matrislerin **dik köşegenleştirilmesini** ve uygulamalarını öğreniyoruz.

## 1. Tanım ve koşul

A n × n, **A = PDP⁻¹** (D köşegen, P tersinir) biçiminde yazılabiliyorsa **köşegenleştirilebilir**dir (A, bir köşegen matrise benzerdir).

**Teorem**: A köşegenleştirilebilir ⇔ A'nın **n tane lineer bağımsız özvektörü** vardır.
O zaman **P'nin sütunları özvektörler**, **D'nin köşegeni karşılık gelen özdeğerlerdir** (aynı sırada!).

**Yeterli koşul**: **n farklı özdeğer** ⇒ köşegenleştirilebilir.
**Genel ölçüt**: her özdeğer için **geometrik katlılık = cebirsel katlılık**.

## 2. Yöntem

1. Karakteristik denklemi çöz → özdeğerler.
2. Her öz uzayın tabanını bul.
3. Toplam n bağımsız özvektör varsa: P = [v₁ … vₙ], D = diag(λ₁, …, λₙ). Yoksa köşegenleştirilemez.
4. Kontrol: **AP = PD** (P⁻¹ hesaplamadan).

**Örnek**: A = [4 1; 2 3]: λ = 5, v = (1, 1); λ = 2, v = (1, −2).
P = [1 1; 1 −2], D = diag(5, 2). Kontrol: AP = [5 2; 5 −4] = PD ✓.

**3 × 3 örnek**: A = [2 0 0; 1 2 1; −1 0 1]: λ = 1 (E₁ = span{(0, −1, 1)}), λ = 2 çift (E₂ = span{(0, 1, 0), (−1, 0, 1)}).
3 bağımsız özvektör ⇒ P = [0 0 −1; −1 1 0; 1 0 1], D = diag(1, 2, 2).

**Köşegenleştirilemez örnekler**: [3 1; 0 3]; [1 1 0; 0 1 0; 0 0 2] (λ = 1 cebirsel 2, geometrik 1).

## 3. Matris kuvvetleri

A = PDP⁻¹ ⇒ **Aᵏ = PDᵏP⁻¹**, Dᵏ = diag(λ₁ᵏ, …, λₙᵏ).

A = [4 1; 2 3]: P⁻¹ = (1/3)[2 1; 1 −1] ⇒
**Aⁿ = (1/3)[2·5ⁿ + 2ⁿ  5ⁿ − 2ⁿ; 2·5ⁿ − 2ⁿ⁺¹  5ⁿ + 2ⁿ⁺¹]**. n = 5: [2094 1031; 2062 1063].

Aynı fikirle polinom ve fonksiyonlar: p(A) = P p(D) P⁻¹, **eᴬ = P e^D P⁻¹** (diferansiyel denklem sistemlerinde x(t) = e^{At}x₀).

## 4. Simetrik matrisler: dik köşegenleştirme (spektral teorem)

**A gerçek simetrik (Aᵀ = A) ise**:
- tüm özdeğerler gerçektir,
- farklı özdeğerlere ait özvektörler diktir,
- A her zaman köşegenleştirilebilir ve **A = QDQᵀ** yazılabilir; Q **ortogonaldir** (QᵀQ = I, sütunları ortonormal özvektörler).

**Örnek**: A = [3 1; 1 3]: λ = 4, v = (1, 1); λ = 2, v = (1, −1). Birim yap:
Q = (1/√2)[1 1; 1 −1], A = Q diag(4, 2) Qᵀ.
Çift özdeğerde öz uzay içinde Gram–Schmidt ile ortonormal taban seçilir (14. hafta).

Uygulama: **kuadratik formlar** 3x² + 2xy + 3y² = xᵀAx, dönme ile 4u² + 2v²'ye dönüşür (elipsin eksenleri özvektörler).

## 5. Uygulamalar

**Yinelemeli diziler**: aₙ₊₁ = aₙ + 2aₙ₋₁, a₀ = a₁ = 1. (aₙ₊₁, aₙ) = [1 2; 1 0](aₙ, aₙ₋₁); özdeğerler 2 ve −1 ⇒
**aₙ = (2ⁿ⁺¹ + (−1)ⁿ)/3** (1, 1, 3, 5, 11, 21, 43, …).
Fibonacci: [1 1; 1 0], özdeğerler (1 ± √5)/2 ⇒ Binet formülü; büyüme oranı altın oran ≈ 1,618.

**Markov zincirleri**: T = [0,9 0,2; 0,1 0,8], özdeğerler 1 ve 0,7 ⇒ Tᵏx₀ → (λ = 1 özvektörü yönünde) kararlı dağılım.
Baskın özdeğer uzun vadeli davranışı belirler.

## Sınavda nasıl çıkar?

- Bir matrisin köşegenleştirilebilir olup olmadığını katlılıklarla gösterme; P ve D'yi bulma.
- Aⁿ formülü veya A¹⁰ gibi büyük kuvvetler.
- Simetrik matrisin ortogonal köşegenleştirilmesi.
- Yinelemeli dizi, Markov kararlı durumu, parametreye göre köşegenleştirilebilirlik.
