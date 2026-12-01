# 14. Hafta: Doğrusal Diferansiyel Denklem Sistemleri

## kolay

? coktan
X' = AX sisteminde X = ve^{λt} denendiğinde λ hangi denklemi sağlamalıdır?
* det(A − λI) = 0
- det(A) = λ
- tr(A) = λ
- Av = 0
- A = λ
> Av = λv.

? coktan
A = [[1, 2], [2, 1]] matrisinin özdeğerleri hangileridir?
- 1 ve 2
* 3 ve −1
- −3 ve 1
- 2 ve −2
- 1 ve 1
> (1 − λ)² − 4 = 0.

? coktan
y'' + 3y' + 2y = 0 denklemi x₁ = y, x₂ = y' ile sisteme çevrildiğinde katsayı matrisi hangisidir?
- [[0, 1], [2, 3]]
- [[1, 0], [−3, −2]]
* [[0, 1], [−2, −3]]
- [[0, −2], [1, −3]]
- [[−3, −2], [1, 0]]
> x₁' = x₂, x₂' = −2x₁ − 3x₂.

? coktan
Bir 2 × 2 sistemin özdeğerleri zıt işaretli gerçel sayılarsa denge noktası hangi türdendir?
- Kararlı düğüm
- Merkez
- Kararlı odak
* Eyer noktası
- Kararsız düğüm
> Bir yönde yaklaşır, diğer yönde uzaklaşır.

? coktan
Özdeğerler λ = 1 ± i ise çözümler nasıl davranır?
- Sönen salınım
- Salınımsız büyüme
- Sabit genlikli salınım
- Sıfıra yaklaşma
* Genliği büyüyen salınım (dışa sarmal)
> eᵗ çarpanı büyür, ±i salınım verir.

? dy
n. mertebe bir doğrusal diferansiyel denklem her zaman n bilinmeyenli birinci mertebe bir sisteme dönüştürülebilir.
= doğru
> x₁ = y, x₂ = y', …, xₙ = y⁽ⁿ⁻¹⁾.

? klasik
x' = x + 2y, y' = 2x + y, x(0) = 1, y(0) = 3 sistemini yok etme yöntemiyle çözünüz.
= Birinciden y = (x' − x)/2 ⇒ y' = (x'' − x')/2. İkinci denklem: (x'' − x')/2 = 2x + (x' − x)/2 ⇒ x'' − 2x' − 3x = 0 ⇒ r = 3, −1 ⇒ x = c₁e³ᵗ + c₂e⁻ᵗ; y = (x' − x)/2 = c₁e³ᵗ − c₂e⁻ᵗ. c₁ + c₂ = 1, c₁ − c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ x = 2e³ᵗ − e⁻ᵗ, y = 2e³ᵗ + e⁻ᵗ. Puanlama: yok etme 4, x 2, y 2, sabitler 2.
> y, x ve x' cinsinden bulunduğu için ayrı sabit gerekmez.

? klasik
Aynı sistemi (x' = x + 2y, y' = 2x + y) özdeğer-özvektör yöntemiyle çözünüz ve genel çözümü vektör biçiminde yazınız.
= A = [[1, 2], [2, 1]]; det(A − λI) = (1 − λ)² − 4 = 0 ⇒ λ = 3, −1. λ = 3: (A − 3I)v = 0 ⇒ −2v₁ + 2v₂ = 0 ⇒ v₁ = (1, 1). λ = −1: 2v₁ + 2v₂ = 0 ⇒ v₂ = (1, −1). X = c₁(1, 1)e³ᵗ + c₂(1, −1)e⁻ᵗ. Puanlama: özdeğerler 3, özvektörler 4, genel çözüm 3.
> Simetrik matrislerin özvektörleri birbirine diktir.

? klasik
y'' + 3y' + 2y = 0 denklemini x₁ = y, x₂ = y' ile sisteme çeviriniz; katsayı matrisinin özdeğerlerini bulup bunların denklemin karakteristik kökleriyle aynı olduğunu gösteriniz.
= x₁' = x₂, x₂' = −2x₁ − 3x₂ ⇒ A = [[0, 1], [−2, −3]]. det(A − λI) = −λ(−3 − λ) + 2 = λ² + 3λ + 2 = 0 ⇒ λ = −1, −2. Denklemin karakteristik denklemi r² + 3r + 2 = 0 ⇒ aynı kökler. Puanlama: sistem 3, matris 2, özdeğerler 3, karşılaştırma 2.
> Eşlik (companion) matrisinin karakteristik polinomu denklemin polinomudur.

? klasik
A = [[1, 1], [4, 1]] için X' = AX, X(0) = (1, 0) problemini çözünüz.
= det(A − λI) = (1 − λ)² − 4 = 0 ⇒ λ = 3, −1. λ = 3: −2v₁ + v₂ = 0 ⇒ v₁ = (1, 2). λ = −1: 2v₁ + v₂ = 0 ⇒ v₂ = (1, −2). X(0): c₁ + c₂ = 1, 2c₁ − 2c₂ = 0 ⇒ c₁ = c₂ = 1/2. x = (e³ᵗ + e⁻ᵗ)/2, y = e³ᵗ − e⁻ᵗ. Puanlama: özdeğerler 3, özvektörler 3, sabitler 3, sonuç 1.
> Kontrol: x' = (3e³ᵗ − e⁻ᵗ)/2 = x + y ✓.

? klasik
2 × 2 bir X' = AX sisteminde denge noktasının (orijin) türünü özdeğerlere göre sınıflandırınız; iz ve determinant ile nasıl belirlenebileceğini açıklayınız.
= Gerçel aynı işaretli: negatif ⇒ kararlı düğüm, pozitif ⇒ kararsız düğüm. Zıt işaretli ⇒ eyer. Karmaşık α ± iβ: α < 0 kararlı odak, α > 0 kararsız odak, α = 0 merkez. λ² − Tλ + Δ = 0 (T = tr A, Δ = det A): Δ < 0 ⇒ eyer; Δ > 0 ve T² − 4Δ < 0 ⇒ odak/merkez (T'nin işaretine göre); Δ > 0 ve T² − 4Δ ≥ 0 ⇒ düğüm. Puanlama: sınıflandırma 6, iz-determinant 4.
> Kararlılık için T < 0 ve Δ > 0 gerekir ve yeterlidir.

## orta

? coktan
A = [[1, −1], [1, 1]] matrisinin özdeğerleri hangileridir?
* 1 ± i
- 1 ve −1
- ±i
- 2 ve 0
- −1 ± i
> (1 − λ)² + 1 = 0.

? coktan
A = [[3, −1], [1, 1]] matrisi için doğru ifade hangisidir?
- İki farklı özdeğeri vardır
* λ = 2 çift katlıdır ve yalnızca bir bağımsız özvektörü vardır
- Özdeğerleri karmaşıktır
- Özdeğerleri 3 ve 1'dir
- Köşegenleştirilebilir
> (3 − λ)(1 − λ) + 1 = (λ − 2)².

? coktan
x' = y + 1, y' = x, x(0) = y(0) = 0 sistemi Laplace ile çözülürse x(t) nedir?
- cosh t
- eᵗ − 1
* sinh t
- t
- sin t
> X = 1/(s² − 1).

? coktan
A = [[0, 1], [−4, 0]] için denge noktasının türü nedir?
- Eyer
- Kararlı düğüm
- Kararsız odak
* Merkez
- Kararlı odak
> λ = ±2i.

? coktan
Katlı özdeğer λ ve tek özvektör v için ikinci bağımsız çözüm hangisidir?
- ve^{λt}t²
- we^{λt}, Aw = 0
- ve^{2λt}
- tve^{λt}
* (vt + w)e^{λt}, (A − λI)w = v
> Genelleştirilmiş özvektör w gerekir.

? dy
X' = AX sisteminde A'nın tüm özdeğerlerinin gerçel kısmı negatifse her çözüm t → ∞ iken sıfıra gider.
= doğru
> Asimptotik kararlılık koşulu.

? klasik
A = [[1, −1], [1, 1]] için X' = AX, X(0) = (1, 0) problemini çözünüz.
= λ = 1 ± i. λ = 1 + i: (A − λI)v = 0 ⇒ −iv₁ − v₂ = 0; v₁ = 1 seçilirse v₂ = −i ⇒ v = (1, −i) = (1, 0) + i(0, −1). Gerçel çözümler: X₁ = eᵗ[(1, 0)cos t − (0, −1)sin t] = eᵗ(cos t, sin t), X₂ = eᵗ[(1, 0)sin t + (0, −1)cos t] = eᵗ(sin t, −cos t). X(0) = c₁(1, 0) + c₂(0, −1) = (1, 0) ⇒ c₁ = 1, c₂ = 0 ⇒ x = eᵗcos t, y = eᵗsin t. Puanlama: özdeğerler 2, özvektör 3, gerçel çözümler 3, sabitler 2.
> Yörünge dışa açılan bir sarmaldır (kararsız odak).

? klasik
A = [[3, −1], [1, 1]] için X' = AX, X(0) = (1, 2) problemini çözünüz.
= det(A − λI) = (3 − λ)(1 − λ) + 1 = (λ − 2)² ⇒ λ = 2 (çift). (A − 2I)v = 0: [[1, −1], [1, −1]]v = 0 ⇒ v = (1, 1). (A − 2I)w = v ⇒ w₁ − w₂ = 1 ⇒ w = (1, 0). X = c₁(1, 1)e²ᵗ + c₂[(1, 1)t + (1, 0)]e²ᵗ. X(0) = (c₁ + c₂, c₁) = (1, 2) ⇒ c₁ = 2, c₂ = −1 ⇒ x = (1 − t)e²ᵗ, y = (2 − t)e²ᵗ. Puanlama: özdeğer 2, özvektör 2, w 3, sabitler 3.
> Kontrol: x' = (1 − 2t)e²ᵗ, 3x − y = (3 − 3t − 2 + t)e²ᵗ = (1 − 2t)e²ᵗ ✓.

? klasik
x' = y + 1, y' = x, x(0) = y(0) = 0 sistemini Laplace dönüşümüyle çözünüz.
= sX = Y + 1/s, sY = X ⇒ Y = X/s ⇒ sX − X/s = 1/s ⇒ X(s² − 1) = 1 ⇒ X = 1/(s² − 1), Y = 1/(s(s² − 1)). x = sinh t. Y = −1/s + (1/2)/(s − 1) + (1/2)/(s + 1) ⇒ y = cosh t − 1. Puanlama: dönüşüm 3, cebir 3, ters dönüşümler 4.
> Kontrol: y' = sinh t = x ✓; x' = cosh t = y + 1 ✓.

? klasik
A = [[0, 1], [−2, −3]] sistemi için X(0) = (1, 0) başlangıç koşuluyla çözümü bulunuz ve denge noktasının türünü belirleyiniz.
= λ² + 3λ + 2 = 0 ⇒ λ = −1, −2. λ = −1: (A + I)v = 0 ⇒ v₁ + v₂ = 0 ⇒ v = (1, −1). λ = −2: 2v₁ + v₂ = 0 ⇒ v = (1, −2). X(0): c₁ + c₂ = 1, −c₁ − 2c₂ = 0 ⇒ c₂ = −1, c₁ = 2 ⇒ x = 2e⁻ᵗ − e⁻²ᵗ, y = −2e⁻ᵗ + 2e⁻²ᵗ. İki özdeğer negatif ⇒ kararlı düğüm. Puanlama: özdeğerler 2, özvektörler 3, sabitler 3, tür 2.
> x, y'' + 3y' + 2y = 0'ın y(0) = 1, y'(0) = 0 çözümüdür.

? klasik
İki tank birbirine bağlıdır: her biri 100 L sudan oluşur. Tank 1'den tank 2'ye ve tank 2'den tank 1'e dakikada 10 L akış vardır (dış giriş-çıkış yok). Başlangıçta tank 1'de 20 kg, tank 2'de 0 kg tuz vardır. Sistemi kurup çözünüz; uzun süreli dağılımı bulunuz.
= x₁' = −x₁/10 + x₂/10, x₂' = x₁/10 − x₂/10. A = (1/10)[[−1, 1], [1, −1]]; λ = 0, −1/5. λ = 0: v = (1, 1); λ = −1/5: v = (1, −1). X = c₁(1, 1) + c₂(1, −1)e^{−t/5}. X(0) = (20, 0) ⇒ c₁ = c₂ = 10 ⇒ x₁ = 10 + 10e^{−t/5}, x₂ = 10 − 10e^{−t/5}. t → ∞: her tankta 10 kg (toplam korunur). Puanlama: model 3, özdeğerler 2, çözüm 3, limit 2.
> λ = 0 özdeğeri korunan bir niceliğe (toplam tuz) karşılık gelir.

## zor

? coktan
A = [[−1, 2], [−2, −1]] için denge noktasının türü nedir?
* Kararlı odak
- Kararsız odak
- Merkez
- Eyer
- Kararlı düğüm
> λ = −1 ± 2i.

? coktan
X' = AX sisteminin T = tr A = 4, Δ = det A = 5 ise denge noktası hangi türdendir?
- Kararlı odak
* Kararsız odak
- Eyer
- Merkez
- Kararlı düğüm
> λ² − 4λ + 5 = 0 ⇒ λ = 2 ± i.

? coktan
x'' + 3x − y = 0, y'' − 2x + 2y = 0 (bağlı yaylar) sistemi birinci mertebe sisteme çevrilirse kaç bilinmeyen olur?
- 2
- 3
* 4
- 6
- 8
> x, x', y, y'.

? coktan
X' = AX + F(t) sisteminde F sabit vektör ve A tersinirse sabit (denge) çözüm hangisidir?
- X = A⁻¹F
- X = F
- X = AF
* X = −A⁻¹F
- X = 0
> X' = 0 ⇒ AX = −F.

? coktan
A = [[2, 0], [0, 2]] için X' = AX'in genel çözümü hangisidir?
- c₁(1, 0)e²ᵗ + c₂[(1, 0)t + (0, 1)]e²ᵗ
- c(1, 1)e²ᵗ
- (c₁ + c₂t)e²ᵗ(1, 1)
- c₁e²ᵗ + c₂te²ᵗ
* c₁(1, 0)e²ᵗ + c₂(0, 1)e²ᵗ
> Çift özdeğer ama iki bağımsız özvektör var.

? dy
Özdeğerleri ±iβ olan bir 2 × 2 sistemin yörüngeleri orijin etrafında kapalı eğrilerdir.
= doğru
> Merkez: sönümsüz salınım.

? klasik
A = [[−1, 2], [−2, −1]] için X' = AX, X(0) = (0, 1) problemini çözünüz ve yörüngenin davranışını yorumlayınız.
= λ = −1 ± 2i. λ = −1 + 2i: (A − λI)v = 0 ⇒ −2iv₁ + 2v₂ = 0 ⇒ v = (1, i) = (1, 0) + i(0, 1). Gerçel çözümler: X₁ = e⁻ᵗ[(1, 0)cos 2t − (0, 1)sin 2t] = e⁻ᵗ(cos 2t, −sin 2t), X₂ = e⁻ᵗ[(1, 0)sin 2t + (0, 1)cos 2t] = e⁻ᵗ(sin 2t, cos 2t). X(0) = c₁(1, 0) + c₂(0, 1) = (0, 1) ⇒ c₁ = 0, c₂ = 1 ⇒ x = e⁻ᵗsin 2t, y = e⁻ᵗcos 2t. Yörünge orijine doğru içe sarılan sarmal (kararlı odak). Puanlama: özdeğerler 2, özvektör 3, çözüm 3, yorum 2.
> Kontrol: x' = e⁻ᵗ(−sin 2t + 2 cos 2t) = −x + 2y ✓.

? klasik
x' = 3x − 2y, y' = 2x − 2y sistemini özdeğer yöntemiyle çözünüz ve denge noktasının türünü belirleyiniz.
= A = [[3, −2], [2, −2]]; det(A − λI) = (3 − λ)(−2 − λ) + 4 = λ² − λ − 2 = 0 ⇒ λ = 2, −1. λ = 2: v₁ − 2v₂ = 0 ⇒ v = (2, 1). λ = −1: 4v₁ − 2v₂ = 0 ⇒ v = (1, 2). X = c₁(2, 1)e²ᵗ + c₂(1, 2)e⁻ᵗ. Zıt işaretli özdeğerler ⇒ eyer noktası (kararsız). Puanlama: özdeğerler 3, özvektörler 4, genel çözüm 2, tür 1.
> Eyerde (1, 2) yönündeki çözümler orijine yaklaşır, diğerleri uzaklaşır.

? klasik
X' = AX + F sisteminde A = [[1, 2], [2, 1]] ve F = (−3, −3) sabit vektörüdür. Denge çözümünü bulunuz ve genel çözümü yazınız.
= Denge: AX = −F = (3, 3) ⇒ x + 2y = 3, 2x + y = 3 ⇒ x = y = 1. Genel: X = (1, 1) + c₁(1, 1)e³ᵗ + c₂(1, −1)e⁻ᵗ (homojen kısım Örnek 1). Puanlama: denge 4, homojen çözüm 3, genel çözüm 3.
> Sabit zorlamada özel çözüm denge noktasıdır: X_p = −A⁻¹F.

? klasik
Bağlı iki tankta tank 1'e dakikada 4 L temiz su girmekte, tank 1'den tank 2'ye 4 L/dk akmakta ve tank 2'den dışarı 4 L/dk çıkmaktadır (her tank 50 L). Başlangıçta x₁(0) = 25 kg, x₂(0) = 0 kg tuz vardır. Sistemi kurup x₁ ve x₂'yi bulunuz.
= x₁' = −4x₁/50 = −0,08x₁; x₂' = 0,08x₁ − 0,08x₂. x₁ = 25e^{−0,08t}. x₂' + 0,08x₂ = 2e^{−0,08t} ⇒ (çakışma) x₂ = 2te^{−0,08t} + Ce^{−0,08t}; x₂(0) = 0 ⇒ C = 0 ⇒ x₂ = 2te^{−0,08t}. (Matris yöntemi: λ = −0,08 çift katlı.) x₂'nin en büyük değeri t = 12,5 dk'da 25e⁻¹ ≈ 9,2 kg. Puanlama: model 3, x₁ 2, x₂ 3, maksimum 2.
> Üçgen sistemlerde denklemler sırayla çözülebilir.

? klasik
Final tekrarı: y'' − 2y' + y = eᵗ/t (t > 0) denklemini (a) sisteme çevirip yorumlayınız, (b) uygun bir yöntemle çözünüz; neden belirsiz katsayılar yönteminin kullanılamadığını belirtiniz.
= (a) x₁ = y, x₂ = y': x₁' = x₂, x₂' = −x₁ + 2x₂ + eᵗ/t; A = [[0, 1], [−1, 2]], özdeğer λ = 1 (çift). (b) Parametrelerin değişimi: y₁ = eᵗ, y₂ = teᵗ, W = e²ᵗ; u₁' = −teᵗ(eᵗ/t)/e²ᵗ = −1, u₂' = 1/t ⇒ y_p = −teᵗ + teᵗ ln t ⇒ y = (c₁ + c₂t)eᵗ + teᵗ ln t. eᵗ/t'nin türevleri sonlu bir aile oluşturmadığından belirsiz katsayılar uygulanamaz. Puanlama: (a) 3, (b) 5, açıklama 2.
> Dönem boyunca öğrenilen yöntemlerin seçimi, sağ tarafın biçimine bağlıdır.

## kolay

? klasik
x' = y, y' = −4x, x(0) = 1, y(0) = 0 sistemini yok etme yöntemiyle çözünüz ve denge noktasının türünü belirtiniz.
= x'' = y' = −4x ⇒ x'' + 4x = 0 ⇒ x = c₁cos 2t + c₂sin 2t; y = x' = −2c₁sin 2t + 2c₂cos 2t. x(0) = c₁ = 1, y(0) = 2c₂ = 0 ⇒ x = cos 2t, y = −2 sin 2t. Özdeğerler ±2i ⇒ merkez (yörüngeler x² + y²/4 = 1 elipsi). Puanlama: yok etme 3, çözüm 4, tür 3.
> Sönümsüz yay-kütle sisteminin faz düzlemi gösterimidir.

? klasik
Yüksek mertebeli y''' − 6y'' + 11y' − 6y = 0 denklemini birinci mertebe bir sisteme çeviriniz ve katsayı matrisini yazınız.
= x₁ = y, x₂ = y', x₃ = y''. x₁' = x₂, x₂' = x₃, x₃' = 6x₁ − 11x₂ + 6x₃. A = [[0, 1, 0], [0, 0, 1], [6, −11, 6]]. Karakteristik polinomu −(λ³ − 6λ² + 11λ − 6) = −(λ − 1)(λ − 2)(λ − 3) ⇒ özdeğerler 1, 2, 3 (denklemin karakteristik kökleri). Puanlama: değişkenler 3, sistem 3, matris 2, özdeğerler 2.
> Eşlik matrisinin son satırı denklemin katsayılarının ters işaretlileridir.

## orta

? klasik
x' = 4x − y, y' = 2x + y, x(0) = 1, y(0) = 3 sistemini özdeğer yöntemiyle çözünüz.
= A = [[4, −1], [2, 1]]; det(A − λI) = (4 − λ)(1 − λ) + 2 = λ² − 5λ + 6 = 0 ⇒ λ = 2, 3. λ = 2: 2v₁ − v₂ = 0 ⇒ v = (1, 2). λ = 3: v₁ − v₂ = 0 ⇒ v = (1, 1). X = c₁(1, 2)e²ᵗ + c₂(1, 1)e³ᵗ. X(0): c₁ + c₂ = 1, 2c₁ + c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ x = 2e²ᵗ − e³ᵗ, y = 4e²ᵗ − e³ᵗ. Puanlama: özdeğerler 3, özvektörler 3, sabitler 3, sonuç 1.
> İki pozitif özdeğer: kararsız düğüm.

? klasik
x' = 2x − y, y' = x, x(0) = 1, y(0) = 0 sistemini Laplace dönüşümüyle çözünüz.
= sX − 1 = 2X − Y, sY = X ⇒ Y = X/s ⇒ (s − 2)X + X/s = 1 ⇒ X(s² − 2s + 1)/s = 1 ⇒ X = s/(s − 1)², Y = 1/(s − 1)². s/(s − 1)² = 1/(s − 1) + 1/(s − 1)² ⇒ x = eᵗ + teᵗ, y = teᵗ. Puanlama: dönüşüm 3, cebir 3, ters dönüşüm 4.
> Katsayı matrisinin çift özdeğeri (λ = 1) Laplace'ta (s − 1)² paydası olarak görünür.

## zor

? klasik
x' = x + y, y' = −x + y sisteminin genel çözümünü bulunuz; kutupsal koordinatlarda (r, θ) r' = r ve θ' = −1 olduğunu göstererek yörüngeleri yorumlayınız.
= A = [[1, 1], [−1, 1]]; λ = 1 ± i. Genel çözüm: x = eᵗ(c₁cos t + c₂sin t), y = eᵗ(−c₁sin t + c₂cos t). r² = x² + y² ⇒ rr' = xx' + yy' = x(x + y) + y(−x + y) = x² + y² ⇒ r' = r. θ = arctan(y/x) ⇒ r²θ' = xy' − yx' = x(−x + y) − y(x + y) = −(x² + y²) ⇒ θ' = −1. Yörüngeler: r = r₀eᵗ, θ = θ₀ − t ⇒ saat yönünde dışa açılan logaritmik sarmallar (kararsız odak). Puanlama: genel çözüm 4, r' 2, θ' 2, yorum 2.
> Kutupsal koordinat dönüşümü, karmaşık özdeğerli sistemlerin geometrisini açıkça gösterir.
