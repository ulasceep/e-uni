# Ek Matris, Cramer Kuralı ve Determinant Uygulamaları

Geçen hafta determinantı hesaplamayı öğrendik. Bu hafta determinantı **kullanıyoruz**: kofaktörlerden **ek (adjoint) matrisi** kurup
**ters matrisi formülle** yazıyoruz, lineer sistemleri **Cramer kuralıyla** çözüyoruz, **parametreli sistemleri** determinantla tartışıyoruz
ve determinantı **alan/hacim** ve **doğru/düzlem denklemleri** için kullanıyoruz.

## 1. Kofaktör matrisi ve ek matris

- **Kofaktör matrisi** C = [Cᵢⱼ], Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ.
- **Ek (adjoint) matris**: **adj(A) = Cᵀ** (kofaktör matrisinin **devriği**!).
- Temel eşitlik: **A · adj(A) = adj(A) · A = det(A) · I**. {{neden: -}}
- Buradan: det A ≠ 0 ise **A⁻¹ = adj(A) / det A**.

**2 × 2**: adj [a b; c d] = [d −b; −c a] — geçen haftaların 2 × 2 ters formülü tam olarak budur.

**3 × 3 örnek**: A = [1 1 1; 1 −1 2; 2 1 −1], det A = 7.
Kofaktörler: C₁₁ = (1 − 2) = −1, C₁₂ = −(−1 − 4) = 5, C₁₃ = (1 + 2) = 3, C₂₁ = −(−1 − 1) = 2, C₂₂ = (−1 − 2) = −3, C₂₃ = −(1 − 2) = 1,
C₃₁ = (2 + 1) = 3, C₃₂ = −(2 − 1) = −1, C₃₃ = (−1 − 1) = −2.
adj A = Cᵀ = **[−1 2 3; 5 −3 −1; 3 1 −2]**, A⁻¹ = adj A / 7. {{neden:  ¦ Her konumun işaretli alt determinantını alarak kofaktörleri belirle ¦ Kofaktör matrisinin devriğini alıp determinanta bölerek tersi bul}}

Özellikler (n × n): det(adj A) = (det A)ⁿ⁻¹, adj(AB) = adj(B)adj(A).

## 2. Cramer kuralı

det A ≠ 0 ise Ax = b'nin tek çözümü:

**xᵢ = det(Aᵢ) / det(A)**, Aᵢ: A'nın **i. sütunu b ile değiştirilmiş** hâli.

**Örnek**: x + y + z = 6, x − y + 2z = 5, 2x + y − z = 1. det A = 7.
det A₁ = det [6 1 1; 5 −1 2; 1 1 −1] = 7, det A₂ = 14, det A₃ = 21 ⇒ **(x, y, z) = (1, 2, 3)**. {{neden:  ¦ Katsayı matrisinin determinantını bularak tek çözüm olduğunu doğrula ¦ Her sütunu sırayla sabit vektörle değiştirip yeni determinantları bul ¦ Cramer kuralı gereği her determinantı katsayı determinantına böl}}

**2 × 2 örnek**: 3x − 2y = 4, 5x + 4y = 20: det = 22, x = (16 + 40)/22 = 28/11, y = (60 − 20)/22 = 20/11. {{neden: Cramer kuralını katsayı ve değiştirilmiş sütun determinantlarına uygula}}

**Ne zaman kullanılır?** 2 × 2 ve 3 × 3 sistemlerde, özellikle **tek bir bilinmeyen** isteniyorsa veya katsayılar **parametre** içeriyorsa.
Büyük sistemlerde Gauss eliminasyonu çok daha verimlidir (Cramer n + 1 determinant gerektirir).
**det A = 0 ise Cramer uygulanamaz** (sistem ya çözümsüz ya sonsuz çözümlüdür; eliminasyonla incelenir).

## 3. Parametreli sistemlerin tartışılması

1. Katsayı determinantını parametreye göre hesapla.
2. det ≠ 0 ⇒ **tek çözüm** (Cramer ile yazılabilir).
3. det = 0 yapan her değer için sistemi **eliminasyonla** ayrıca incele: tutarsızsa çözüm yok, tutarlıysa sonsuz çözüm.

**Örnek**: x + 2y − z = 1, 2x − y + z = 2, 3x + y + kz = c. det = −5k.
k ≠ 0 ⇒ tek çözüm. k = 0: R₁ + R₂ = 3x + y = 3 ⇒ c = 3 ise sonsuz çözüm, c ≠ 3 ise çözüm yok. {{neden: Verilen sistemin katsayı matrisinden determinantı k cinsinden ifade et ¦ Determinantın sıfır olmadığı durumu ayır ¦ Determinant sıfır olmadığından sistemin tek çözümü vardır ¦ Parametre sıfırken ilk iki denklemi toplayıp üçüncüyle karşılaştır ¦ Üçüncü denklemin sabitini karşılaştırarak tutarlılık koşulunu belirle}}

**Homojen sistem** Ax = 0: aşikâr olmayan çözüm ⇔ **det A = 0**.

## 4. Geometrik uygulamalar

- **Üçgen alanı** (köşeler (x₁, y₁), (x₂, y₂), (x₃, y₃)): **Alan = (1/2) |det [x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1]|**.
  Determinant 0 ⇒ üç nokta **doğrusaldır**. {{neden: -}}
- **İki noktadan geçen doğru**: det [x y 1; x₁ y₁ 1; x₂ y₂ 1] = 0. {{neden: -}}
- **Paralelyüz hacmi** = |det [u; v; w]|; **dört yüzlü (tetrahedron) hacmi** = (1/6)|det|.
  Köşeler O, (1, 0, 0), (0, 2, 0), (1, 1, 3) ⇒ hacim = |6|/6 = 1. {{neden:  ¦ Köşe vektörlerinin determinantının mutlak değerini altıya bölerek hacmi bul}}
- **Vektörel çarpım**: u × v = det [i j k; u₁ u₂ u₃; v₁ v₂ v₃] (biçimsel determinant).

## Sınavda nasıl çıkar?

- 3 × 3 ek matris ve onunla ters bulma (devriği almayı unutmayın!).
- Cramer kuralıyla 2 × 2 / 3 × 3 çözüm veya tek bilinmeyen (ör. yalnızca z).
- Parametreye göre tek / sonsuz / çözümsüz tartışması.
- Alan, doğrusallık, doğru denklemi, hacim; A·adj A = det A·I ile ispatlar.
