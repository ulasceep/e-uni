# 14. Hafta: Doğrusal Diferansiyel Denklem Sistemleri

## kolay

? coktan
X' = AX sisteminde X = ve^{λt} denendiğinde λ hangi denklemi sağlamalıdır?
* det(A − λI) = 0
- det(A) = λ
- tr(A) = λ
- Av = 0
- A = λ
> Av = λv. {{neden: Deneme çözümünü sisteme koyup üstel çarpanı sadeleştirerek özdeğer denklemini bul}}

? coktan
A = [[1, 2], [2, 1]] matrisinin özdeğerleri hangileridir?
- 1 ve 2
* 3 ve −1
- −3 ve 1
- 2 ve −2
- 1 ve 1
> (1 − λ)² − 4 = 0. {{neden: A matrisinin karakteristik determinant denklemini aç}}

? coktan
y'' + 3y' + 2y = 0 denklemi x₁ = y, x₂ = y' ile sisteme çevrildiğinde katsayı matrisi hangisidir?
- [[0, 1], [2, 3]]
- [[1, 0], [−3, −2]]
* [[0, 1], [−2, −3]]
- [[0, −2], [1, −3]]
- [[−3, −2], [1, 0]]
> x₁' = x₂, x₂' = −2x₁ − 3x₂. {{neden: Tanımlanan değişkenlerle ikinci mertebe denklemi birinci mertebe sisteme çevir}}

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
> x₁ = y, x₂ = y', …, xₙ = y⁽ⁿ⁻¹⁾. {{neden: y ve türevlerini yeni durum değişkenleri olarak tanımla}}

? klasik
x' = x + 2y, y' = 2x + y, x(0) = 1, y(0) = 3 sistemini yok etme yöntemiyle çözünüz.
= Birinciden y = (x' − x)/2 ⇒ y' = (x'' − x')/2. İkinci denklem: (x'' − x')/2 = 2x + (x' − x)/2 ⇒ x'' − 2x' − 3x = 0 ⇒ r = 3, −1 ⇒ x = c₁e³ᵗ + c₂e⁻ᵗ; y = (x' − x)/2 = c₁e³ᵗ − c₂e⁻ᵗ. c₁ + c₂ = 1, c₁ − c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ x = 2e³ᵗ − e⁻ᵗ, y = 2e³ᵗ + e⁻ᵗ. Puanlama: yok etme 4, x 2, y 2, sabitler 2. {{neden: Birinci denklemden y'yi x ve x' cinsinden yalnız bırak ¦ İki tarafın t'ye göre türevini alarak y''yi bul ¦ y ve y' ifadelerini ikinci denklemde yerine koy ¦ Paydadan kurtulup terimleri toplayarak ikinci mertebe denklemi yaz ¦ Karakteristik denklemin köklerini bul ¦ Köklerle x için genel çözümü yaz ¦ Bulunan x'i ve türevini y ifadesinde yerine koy ¦ Başlangıç koşullarını x ve y'de yerine koyarak denklem sistemi kur ¦ Sistemi çözerek c₁ ve c₂ sabitlerini bul ¦ Sabitleri genel çözümde yerine yaz}}
> y, x ve x' cinsinden bulunduğu için ayrı sabit gerekmez.

? klasik
Aynı sistemi (x' = x + 2y, y' = 2x + y) özdeğer-özvektör yöntemiyle çözünüz ve genel çözümü vektör biçiminde yazınız.
= A = [[1, 2], [2, 1]]; det(A − λI) = (1 − λ)² − 4 = 0 ⇒ λ = 3, −1. λ = 3: (A − 3I)v = 0 ⇒ −2v₁ + 2v₂ = 0 ⇒ v₁ = (1, 1). λ = −1: 2v₁ + 2v₂ = 0 ⇒ v₂ = (1, −1). X = c₁(1, 1)e³ᵗ + c₂(1, −1)e⁻ᵗ. Puanlama: özdeğerler 3, özvektörler 4, genel çözüm 3. {{neden: Sistemin katsayı matrisini yaz ¦ A matrisinin karakteristik determinant denklemini kur ¦ Karakteristik denklemin köklerini bularak özdeğerleri belirle ¦ İlk özdeğer için özvektör denklemini kur ¦ Matris çarpımından bileşenler arası ilişkiyi yaz ¦ Oranı sağlayan basit bir özvektör seç ¦ İkinci özdeğer için özvektör bileşen ilişkisini yaz ¦ Oranı sağlayan basit bir özvektör seç ¦ Özdeğer ve özvektörlerin doğrusal bileşimiyle genel çözümü yaz}}
> Simetrik matrislerin özvektörleri birbirine diktir.

? klasik
y'' + 3y' + 2y = 0 denklemini x₁ = y, x₂ = y' ile sisteme çeviriniz; katsayı matrisinin özdeğerlerini bulup bunların denklemin karakteristik kökleriyle aynı olduğunu gösteriniz.
= x₁' = x₂, x₂' = −2x₁ − 3x₂ ⇒ A = [[0, 1], [−2, −3]]. det(A − λI) = −λ(−3 − λ) + 2 = λ² + 3λ + 2 = 0 ⇒ λ = −1, −2. Denklemin karakteristik denklemi r² + 3r + 2 = 0 ⇒ aynı kökler. Puanlama: sistem 3, matris 2, özdeğerler 3, karşılaştırma 2. {{neden: Tanımlanan değişkenlerle denklemi birinci mertebe sisteme çevir ¦ Sistemin katsayı matrisini yaz ¦ A matrisinin karakteristik determinant denklemini aç ¦ Karakteristik denklemi çözerek özdeğerleri bul ¦ Orijinal ikinci mertebe denklemin karakteristik denklemini yaz ¦ İki denklemin aynı olduğunu gözlemleyerek köklerin özdeşliğini göster}}
> Eşlik (companion) matrisinin karakteristik polinomu denklemin polinomudur.

? klasik
A = [[1, 1], [4, 1]] için X' = AX, X(0) = (1, 0) problemini çözünüz.
= det(A − λI) = (1 − λ)² − 4 = 0 ⇒ λ = 3, −1. λ = 3: −2v₁ + v₂ = 0 ⇒ v₁ = (1, 2). λ = −1: 2v₁ + v₂ = 0 ⇒ v₂ = (1, −2). X(0): c₁ + c₂ = 1, 2c₁ − 2c₂ = 0 ⇒ c₁ = c₂ = 1/2. x = (e³ᵗ + e⁻ᵗ)/2, y = e³ᵗ − e⁻ᵗ. Puanlama: özdeğerler 3, özvektörler 3, sabitler 3, sonuç 1. {{neden: A matrisinin karakteristik determinant denklemini kur ¦ Karakteristik denklemi çözerek özdeğerleri bul ¦ İlk özdeğer için özvektör denkleminden bileşen ilişkisini yaz ¦ İlişkiyi sağlayan basit bir özvektör seç ¦ İkinci özdeğer için özvektör denkleminden bileşen ilişkisini yaz ¦ İlişkiyi sağlayan basit bir özvektör seç ¦ Genel çözümde başlangıç koşulunu yerine koy ¦ Denklem sistemini çözerek c₁ ve c₂ sabitlerini bul ¦ Sabitleri genel çözümde yerine koyup bileşenleri ayrı yaz}}
> Kontrol: x' = (3e³ᵗ − e⁻ᵗ)/2 = x + y ✓. {{neden: Bulunan x'in türevini alıp sistemin ilk denklemini sağladığını doğrula}}

? klasik
2 × 2 bir X' = AX sisteminde denge noktasının (orijin) türünü özdeğerlere göre sınıflandırınız; iz ve determinant ile nasıl belirlenebileceğini açıklayınız.
= Gerçel aynı işaretli: negatif ⇒ kararlı düğüm, pozitif ⇒ kararsız düğüm. Zıt işaretli ⇒ eyer. Karmaşık α ± iβ: α < 0 kararlı odak, α > 0 kararsız odak, α = 0 merkez. λ² − Tλ + Δ = 0 (T = tr A, Δ = det A): Δ < 0 ⇒ eyer; Δ > 0 ve T² − 4Δ < 0 ⇒ odak/merkez (T'nin işaretine göre); Δ > 0 ve T² − 4Δ ≥ 0 ⇒ düğüm. Puanlama: sınıflandırma 6, iz-determinant 4. {{neden: İki gerçel özdeğer de negatifse çözümler orijine yaklaşır ¦  ¦ İki gerçel özdeğer de pozitifse çözümler orijinden uzaklaşır ¦ Özdeğerler zıt işaretliyse bir yönde yaklaşır, diğerinde uzaklaşır ¦  ¦ Determinant negatifse özdeğerler gerçel ve zıt işaretlidir ¦  ¦  ¦ Determinant pozitif ve diskriminant negatif değilse özdeğerler aynı işaretli gerçeldir}}
> Asimptotik kararlılık için T < 0 ve Δ > 0 gerekir ve yeterlidir.

## orta

? coktan
A = [[1, −1], [1, 1]] matrisinin özdeğerleri hangileridir?
* 1 ± i
- 1 ve −1
- ±i
- 2 ve 0
- −1 ± i
> (1 − λ)² + 1 = 0. {{neden: A matrisinin karakteristik determinant denklemini aç}}

? coktan
A = [[3, −1], [1, 1]] matrisi için doğru ifade hangisidir?
- İki farklı özdeğeri vardır
* λ = 2 çift katlıdır ve yalnızca bir bağımsız özvektörü vardır
- Özdeğerleri karmaşıktır
- Özdeğerleri 3 ve 1'dir
- Köşegenleştirilebilir
> (3 − λ)(1 − λ) + 1 = (λ − 2)². {{neden: det(A − λI) karakteristik polinomunu açıp tam kare olarak yaz}}

? coktan
x' = y + 1, y' = x, x(0) = y(0) = 0 sistemi Laplace ile çözülürse x(t) nedir?
- cosh t
- eᵗ − 1
* sinh t
- t
- sin t
> X = 1/(s² − 1). {{neden: Sistemin Laplace dönüşümünü al, Y'yi yok et ve X'i yalnız bırak}}

? coktan
A = [[0, 1], [−4, 0]] için denge noktasının türü nedir?
- Eyer
- Kararlı düğüm
- Kararsız odak
* Merkez
- Kararlı odak
> λ = ±2i. {{neden: Karakteristik denklemden saf sanal özdeğerleri bul}}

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
= λ = 1 ± i. λ = 1 + i: (A − λI)v = 0 ⇒ −iv₁ − v₂ = 0; v₁ = 1 seçilirse v₂ = −i ⇒ v = (1, −i) = (1, 0) + i(0, −1). Gerçel çözümler: X₁ = eᵗ[(1, 0)cos t − (0, −1)sin t] = eᵗ(cos t, sin t), X₂ = eᵗ[(1, 0)sin t + (0, −1)cos t] = eᵗ(sin t, −cos t). X(0) = c₁(1, 0) + c₂(0, −1) = (1, 0) ⇒ c₁ = 1, c₂ = 0 ⇒ x = eᵗcos t, y = eᵗsin t. Puanlama: özdeğerler 2, özvektör 3, gerçel çözümler 3, sabitler 2. {{neden: Karmaşık özdeğerlerden biri için özvektör denklemini kur ¦ Matris çarpımından bileşenler arası ilişkiyi yaz ¦ v₁ seçerek v₂ bileşenini belirle ¦ Özvektörü gerçel ve sanal bileşenlerine ayır ¦ Euler formülüyle karmaşık çözümün gerçel ve sanal kısımlarını al ¦ Genel çözümde başlangıç koşulunu yerine koy ¦ Bileşenleri eşitleyerek c₁ ve c₂ sabitlerini bul ¦ Sabitleri genel çözümde yerine yaz}}
> Yörünge dışa açılan bir sarmaldır (kararsız odak).

? klasik
A = [[3, −1], [1, 1]] için X' = AX, X(0) = (1, 2) problemini çözünüz.
= det(A − λI) = (3 − λ)(1 − λ) + 1 = (λ − 2)² ⇒ λ = 2 (çift). (A − 2I)v = 0: [[1, −1], [1, −1]]v = 0 ⇒ v = (1, 1). (A − 2I)w = v ⇒ w₁ − w₂ = 1 ⇒ w = (1, 0). X = c₁(1, 1)e²ᵗ + c₂[(1, 1)t + (1, 0)]e²ᵗ. X(0) = (c₁ + c₂, c₁) = (1, 2) ⇒ c₁ = 2, c₂ = −1 ⇒ x = (1 − t)e²ᵗ, y = (2 − t)e²ᵗ. Puanlama: özdeğer 2, özvektör 2, w 3, sabitler 3. {{neden: det(A − λI) karakteristik polinomunu açıp tam kare olarak yaz ¦ Çift katlı özdeğeri oku ¦ Özdeğer için özvektör denklemini kur ¦ Denklemi sağlayan basit bir özvektör seç ¦ İkinci bağımsız çözüm için genelleştirilmiş özvektör denklemini kur ¦ Matris çarpımından w bileşenleri arasındaki ilişkiyi yaz ¦ İlişkiyi sağlayan basit bir w vektörü seç ¦ Tekrarlı özdeğer için genel çözüm formülünü yaz ¦ Genel çözümde başlangıç koşulunu yerine koy ¦ Bileşenleri eşitleyerek c₁ ve c₂ sabitlerini bul ¦ Sabitleri genel çözümde yerine koyup bileşenleri düzenle}}
> Kontrol: x' = (1 − 2t)e²ᵗ, 3x − y = (3 − 3t − 2 + t)e²ᵗ = (1 − 2t)e²ᵗ ✓. {{neden: Bulunan x'in türevini alıp sistemin ilk denklemini sağladığını doğrula}}

? klasik
x' = y + 1, y' = x, x(0) = y(0) = 0 sistemini Laplace dönüşümüyle çözünüz.
= sX = Y + 1/s, sY = X ⇒ Y = X/s ⇒ sX − X/s = 1/s ⇒ X(s² − 1) = 1 ⇒ X = 1/(s² − 1), Y = 1/(s(s² − 1)). x = sinh t. Y = −1/s + (1/2)/(s − 1) + (1/2)/(s + 1) ⇒ y = cosh t − 1. Puanlama: dönüşüm 3, cebir 3, ters dönüşümler 4. {{neden: Sıfır başlangıç koşullarıyla her iki denklemin Laplace dönüşümünü al ¦ İkinci denklemden Y'yi X cinsinden çek ¦ Y ifadesini birinci denklemde yerine koy ¦ İki tarafı s ile çarpıp X parantezine al ¦ X'i yalnız bırakıp Y ifadesinde yerine koy ¦ X'in ters Laplace dönüşümünü al ve Y'yi basit kesirlere ayır ¦ Y'nin ters Laplace dönüşümünü al ve üstel terimleri birleştir}}
> Kontrol: y' = sinh t = x ✓; x' = cosh t = y + 1 ✓. {{neden: Bulunan y'nin türevini alıp ikinci denklemi doğrula ¦ Bulunan x'in türevini alıp birinci denklemi doğrula}}

? klasik
A = [[0, 1], [−2, −3]] sistemi için X(0) = (1, 0) başlangıç koşuluyla çözümü bulunuz ve denge noktasının türünü belirleyiniz.
= λ² + 3λ + 2 = 0 ⇒ λ = −1, −2. λ = −1: (A + I)v = 0 ⇒ v₁ + v₂ = 0 ⇒ v = (1, −1). λ = −2: 2v₁ + v₂ = 0 ⇒ v = (1, −2). X(0): c₁ + c₂ = 1, −c₁ − 2c₂ = 0 ⇒ c₂ = −1, c₁ = 2 ⇒ x = 2e⁻ᵗ − e⁻²ᵗ, y = −2e⁻ᵗ + 2e⁻²ᵗ. İki özdeğer negatif ⇒ kararlı düğüm. Puanlama: özdeğerler 2, özvektörler 3, sabitler 3, tür 2. {{neden: A matrisinin karakteristik denklemini kur ¦ Karakteristik polinomu çarpanlarına ayırarak özdeğerleri bul ¦ İlk özdeğer için özvektör denklemini yaz ¦ Matris çarpımından satır denklemini çıkar ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ İkinci özdeğer için satır denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ Genel çözümde başlangıç koşulunu yerine koy ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ Sabitleri genel çözümde yerine koyup bileşenleri yaz ¦  ¦ Negatif gerçel özdeğerler kararlı düğüm verir}}
> x, y'' + 3y' + 2y = 0'ın y(0) = 1, y'(0) = 0 çözümüdür.

? klasik
İki tank birbirine bağlıdır: her biri 100 L sudan oluşur. Tank 1'den tank 2'ye ve tank 2'den tank 1'e dakikada 10 L akış vardır (dış giriş-çıkış yok). Başlangıçta tank 1'de 20 kg, tank 2'de 0 kg tuz vardır. Sistemi kurup çözünüz; uzun süreli dağılımı bulunuz.
= x₁' = −x₁/10 + x₂/10, x₂' = x₁/10 − x₂/10. A = (1/10)[[−1, 1], [1, −1]]; λ = 0, −1/5. λ = 0: v = (1, 1); λ = −1/5: v = (1, −1). X = c₁(1, 1) + c₂(1, −1)e^{−t/5}. X(0) = (20, 0) ⇒ c₁ = c₂ = 10 ⇒ x₁ = 10 + 10e^{−t/5}, x₂ = 10 − 10e^{−t/5}. t → ∞: her tankta 10 kg (toplam korunur). Puanlama: model 3, özdeğerler 2, çözüm 3, limit 2. {{neden: Her tank için giriş eksi çıkış tuz hızını yaz ¦ Sistemi katsayı matrisi biçiminde yaz ¦ Katsayı matrisinin karakteristik denkleminden özdeğerleri bul ¦ İlk özdeğere karşılık gelen özvektörü bul ¦ İkinci özdeğere karşılık gelen özvektörü bul ¦ Özdeğer ve özvektörlerle genel çözümü yaz ¦  ¦ Başlangıç koşulunu genel çözümde yerine koyup sabitleri bul ¦ Sabitleri yerine koy ve sonsuzda üstel terimi sıfırla}}
> λ = 0 özdeğeri korunan bir niceliğe (toplam tuz) karşılık gelir.

## zor

? coktan
A = [[−1, 2], [−2, −1]] için denge noktasının türü nedir?
* Kararlı odak
- Kararsız odak
- Merkez
- Eyer
- Kararlı düğüm
> λ = −1 ± 2i. {{neden: Karakteristik denklemden negatif gerçel kısımlı karmaşık özdeğerleri bul}}

? coktan
X' = AX sisteminin T = tr A = 4, Δ = det A = 5 ise denge noktası hangi türdendir?
- Kararlı odak
* Kararsız odak
- Eyer
- Merkez
- Kararlı düğüm
> λ² − 4λ + 5 = 0 ⇒ λ = 2 ± i. {{neden: İz ve determinantla karakteristik denklemi kur ¦ Diskriminantla pozitif gerçel kısımlı karmaşık kökleri bul}}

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
> X' = 0 ⇒ AX = −F. {{neden: Sabit denge çözümünde türevi sıfıra eşitle ¦ F vektörünü denklemin karşı tarafına geçir}}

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
= λ = −1 ± 2i. λ = −1 + 2i: (A − λI)v = 0 ⇒ −2iv₁ + 2v₂ = 0 ⇒ v = (1, i) = (1, 0) + i(0, 1). Gerçel çözümler: X₁ = e⁻ᵗ[(1, 0)cos 2t − (0, 1)sin 2t] = e⁻ᵗ(cos 2t, −sin 2t), X₂ = e⁻ᵗ[(1, 0)sin 2t + (0, 1)cos 2t] = e⁻ᵗ(sin 2t, cos 2t). X(0) = c₁(1, 0) + c₂(0, 1) = (0, 1) ⇒ c₁ = 0, c₂ = 1 ⇒ x = e⁻ᵗsin 2t, y = e⁻ᵗcos 2t. Yörünge orijine doğru içe sarılan sarmal (kararlı odak). Puanlama: özdeğerler 2, özvektör 3, çözüm 3, yorum 2. {{neden: Katsayı matrisinin karmaşık eşlenik özdeğerlerini bul ¦ Karmaşık özdeğer için özvektör denklemini kur ¦ Matris çarpımından ilk satır denklemini yaz ¦ Özvektörü seçip gerçel ve sanal kısımlarına ayır ¦ Euler formülüyle karmaşık çözümün gerçel ve sanal kısımlarını al ¦ Genel çözümde başlangıç koşulunu yerine koy ¦ Bileşenleri eşitleyerek sabitleri belirle ¦ Sabitleri genel çözümde yerine koyup bileşenleri yaz}}
> Kontrol: x' = e⁻ᵗ(−sin 2t + 2 cos 2t) = −x + 2y ✓. {{neden: Çarpım kuralıyla türev alıp ilk denklemi doğrula}}

? klasik
x' = 3x − 2y, y' = 2x − 2y sistemini özdeğer yöntemiyle çözünüz ve denge noktasının türünü belirleyiniz.
= A = [[3, −2], [2, −2]]; det(A − λI) = (3 − λ)(−2 − λ) + 4 = λ² − λ − 2 = 0 ⇒ λ = 2, −1. λ = 2: v₁ − 2v₂ = 0 ⇒ v = (2, 1). λ = −1: 4v₁ − 2v₂ = 0 ⇒ v = (1, 2). X = c₁(2, 1)e²ᵗ + c₂(1, 2)e⁻ᵗ. Zıt işaretli özdeğerler ⇒ eyer noktası (kararsız). Puanlama: özdeğerler 3, özvektörler 4, genel çözüm 2, tür 1. {{neden: Sistemin katsayı matrisini yaz ¦ Determinantı açarak karakteristik denklemi kur ¦ Karakteristik polinomu çarpanlarına ayırıp özdeğerleri bul ¦ İlk özdeğer için özvektör denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ İkinci özdeğer için özvektör denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ Özdeğer ve özvektörlerle genel çözümü oluştur ¦  ¦ Zıt işaretli gerçel özdeğerler eyer noktası verir}}
> Eyerde (1, 2) yönündeki çözümler orijine yaklaşır, diğerleri uzaklaşır.

? klasik
X' = AX + F sisteminde A = [[1, 2], [2, 1]] ve F = (−3, −3) sabit vektörüdür. Denge çözümünü bulunuz ve genel çözümü yazınız.
= Denge: AX = −F = (3, 3) ⇒ x + 2y = 3, 2x + y = 3 ⇒ x = y = 1. Genel: X = (1, 1) + c₁(1, 1)e³ᵗ + c₂(1, −1)e⁻ᵗ (homojen kısım Örnek 1). Puanlama: denge 4, homojen çözüm 3, genel çözüm 3. {{neden: Denge çözümünde türevi sıfırlayıp F'yi karşıya at ¦ Matris çarpımını doğrusal denklem sistemine aç ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ Özel denge çözümüyle homojen genel çözümü topla}}
> Sabit zorlamada özel çözüm denge noktasıdır: X_p = −A⁻¹F.

? klasik
Bağlı iki tankta tank 1'e dakikada 4 L temiz su girmekte, tank 1'den tank 2'ye 4 L/dk akmakta ve tank 2'den dışarı 4 L/dk çıkmaktadır (her tank 50 L). Başlangıçta x₁(0) = 25 kg, x₂(0) = 0 kg tuz vardır. Sistemi kurup x₁ ve x₂'yi bulunuz.
= x₁' = −4x₁/50 = −0,08x₁; x₂' = 0,08x₁ − 0,08x₂. x₁ = 25e^{−0,08t}. x₂' + 0,08x₂ = 2e^{−0,08t} ⇒ (çakışma) x₂ = 2te^{−0,08t} + Ce^{−0,08t}; x₂(0) = 0 ⇒ C = 0 ⇒ x₂ = 2te^{−0,08t}. (Matris yöntemi: λ = −0,08 çift katlı.) x₂'nin en büyük değeri t = 12,5 dk'da 25e⁻¹ ≈ 9,2 kg. Puanlama: model 3, x₁ 2, x₂ 3, maksimum 2. {{neden: Temiz su girdiğinden tank birdeki tuz çıkış hızını yaz ¦ Tank iki için giriş eksi çıkış tuz hızını yaz ¦ Ayrılabilir ilk denklemi başlangıç koşuluyla çöz ¦ Bulunan x₁'i ikinci denklemde yerine koyup düzenle ¦ İntegral çarpanı veya belirsiz katsayılarla genel çözümü bul ¦  ¦ Başlangıç koşulunu çözümde yerine koyup C'yi bul ¦ Bulunan C değerini genel çözümde yerine yaz}}
> Üçgen sistemlerde denklemler sırayla çözülebilir.

? klasik
Final tekrarı: y'' − 2y' + y = eᵗ/t (t > 0) denklemini (a) sisteme çevirip yorumlayınız, (b) uygun bir yöntemle çözünüz; neden belirsiz katsayılar yönteminin kullanılamadığını belirtiniz.
= (a) x₁ = y, x₂ = y': x₁' = x₂, x₂' = −x₁ + 2x₂ + eᵗ/t; A = [[0, 1], [−1, 2]], özdeğer λ = 1 (çift). (b) Parametrelerin değişimi: y₁ = eᵗ, y₂ = teᵗ, W = e²ᵗ; u₁' = −teᵗ(eᵗ/t)/e²ᵗ = −1, u₂' = 1/t ⇒ y_p = −teᵗ + teᵗ ln t ⇒ y = (c₁ + c₂t)eᵗ + teᵗ ln t. eᵗ/t'nin türevleri sonlu bir aile oluşturmadığından belirsiz katsayılar uygulanamaz. Puanlama: (a) 3, (b) 5, açıklama 2. {{neden: Durum değişkenlerini tanımlayıp denklemi birinci mertebe sisteme çevir ¦ Katsayı matrisini yaz ve karakteristik denklemden özdeğeri bul ¦ Çift kökten temel çözümleri ve Wronskian determinantını yaz ¦ Parametrelerin değişimi formüllerini uygulayıp sadeleştir ¦ İntegralle u₁ ve u₂'yi bulup özel çözümü kur}}
> Dönem boyunca öğrenilen yöntemlerin seçimi, sağ tarafın biçimine bağlıdır.

## kolay

? klasik
x' = y, y' = −4x, x(0) = 1, y(0) = 0 sistemini yok etme yöntemiyle çözünüz ve denge noktasının türünü belirtiniz.
= x'' = y' = −4x ⇒ x'' + 4x = 0 ⇒ x = c₁cos 2t + c₂sin 2t; y = x' = −2c₁sin 2t + 2c₂cos 2t. x(0) = c₁ = 1, y(0) = 2c₂ = 0 ⇒ x = cos 2t, y = −2 sin 2t. Özdeğerler ±2i ⇒ merkez (yörüngeler x² + y²/4 = 1 elipsi). Puanlama: yok etme 3, çözüm 4, tür 3. {{neden: İlk denklemin türevini alıp y' ifadesini yerine koy ¦ Terimleri tek tarafa toplayıp homojen denklemi yaz ¦ Sanal karakteristik köklerle x genel çözümünü yaz ¦ İlk denklemden y'yi x'in türevini alarak bul ¦ Başlangıç koşullarını yerine koyup sabitleri belirle ¦ Bulunan sabitleri genel çözümlerde yerine yaz ¦  ¦ Sıfır gerçel kısımlı sanal özdeğerler merkez verir}}
> Sönümsüz yay-kütle sisteminin faz düzlemi gösterimidir.

? klasik
Yüksek mertebeli y''' − 6y'' + 11y' − 6y = 0 denklemini birinci mertebe bir sisteme çeviriniz ve katsayı matrisini yazınız.
= x₁ = y, x₂ = y', x₃ = y''. x₁' = x₂, x₂' = x₃, x₃' = 6x₁ − 11x₂ + 6x₃. A = [[0, 1, 0], [0, 0, 1], [6, −11, 6]]. Karakteristik polinomu −(λ³ − 6λ² + 11λ − 6) = −(λ − 1)(λ − 2)(λ − 3) ⇒ özdeğerler 1, 2, 3 (denklemin karakteristik kökleri). Puanlama: değişkenler 3, sistem 3, matris 2, özdeğerler 2. {{neden: Yüksek mertebeli türevler için durum değişkenleri tanımla ¦ Her değişkenin türevini ana denklemden yararlanarak yaz ¦ Sistemin katsayı matrisini eşlik matrisi olarak yaz ¦ Karakteristik polinomu kurup çarpanlarına ayır ¦ Çarpanları sıfırlayarak özdeğerleri oku}}
> Eşlik matrisinin son satırı denklemin katsayılarının ters işaretlileridir.

## orta

? klasik
x' = 4x − y, y' = 2x + y, x(0) = 1, y(0) = 3 sistemini özdeğer yöntemiyle çözünüz.
= A = [[4, −1], [2, 1]]; det(A − λI) = (4 − λ)(1 − λ) + 2 = λ² − 5λ + 6 = 0 ⇒ λ = 2, 3. λ = 2: 2v₁ − v₂ = 0 ⇒ v = (1, 2). λ = 3: v₁ − v₂ = 0 ⇒ v = (1, 1). X = c₁(1, 2)e²ᵗ + c₂(1, 1)e³ᵗ. X(0): c₁ + c₂ = 1, 2c₁ + c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ x = 2e²ᵗ − e³ᵗ, y = 4e²ᵗ − e³ᵗ. Puanlama: özdeğerler 3, özvektörler 3, sabitler 3, sonuç 1. {{neden: Sistemin katsayı matrisini yaz ¦ Determinantı açarak karakteristik denklemi kur ¦ Karakteristik polinomu çarpanlarına ayırıp özdeğerleri bul ¦ İlk özdeğer için özvektör denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ İkinci özdeğer için özvektör denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektör seç ¦ Özdeğer ve özvektörlerle genel çözümü oluştur ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ Sabitleri genel çözümde yerine koyup bileşenleri yaz}}
> İki pozitif özdeğer: kararsız düğüm.

? klasik
x' = 2x − y, y' = x, x(0) = 1, y(0) = 0 sistemini Laplace dönüşümüyle çözünüz.
= sX − 1 = 2X − Y, sY = X ⇒ Y = X/s ⇒ (s − 2)X + X/s = 1 ⇒ X(s² − 2s + 1)/s = 1 ⇒ X = s/(s − 1)², Y = 1/(s − 1)². s/(s − 1)² = 1/(s − 1) + 1/(s − 1)² ⇒ x = eᵗ + teᵗ, y = teᵗ. Puanlama: dönüşüm 3, cebir 3, ters dönüşüm 4. {{neden: Başlangıç koşullarıyla her iki denklemin Laplace dönüşümünü al ¦ İkinci denklemden Y'yi X cinsinden çek ¦ Y ifadesini birinci denklemde yerine koyup düzenle ¦ Payda eşitleyip X ortak parantezine al ¦ X'i yalnız bırakıp Y ifadesinde yerine koy ¦ X ifadesini basit kesirlere ayır ¦ Öteleme özelliğiyle ters Laplace dönüşümlerini al}}
> Katsayı matrisinin çift özdeğeri (λ = 1) Laplace'ta (s − 1)² paydası olarak görünür.

## zor

? klasik
x' = x + y, y' = −x + y sisteminin genel çözümünü bulunuz; kutupsal koordinatlarda (r, θ) r' = r ve θ' = −1 olduğunu göstererek yörüngeleri yorumlayınız.
= A = [[1, 1], [−1, 1]]; λ = 1 ± i. Genel çözüm: x = eᵗ(c₁cos t + c₂sin t), y = eᵗ(−c₁sin t + c₂cos t). r² = x² + y² ⇒ rr' = xx' + yy' = x(x + y) + y(−x + y) = x² + y² ⇒ r' = r. θ = arctan(y/x) ⇒ r²θ' = xy' − yx' = x(−x + y) − y(x + y) = −(x² + y²) ⇒ θ' = −1. Yörüngeler: r = r₀eᵗ, θ = θ₀ − t ⇒ saat yönünde dışa açılan logaritmik sarmallar (kararsız odak). Puanlama: genel çözüm 4, r' 2, θ' 2, yorum 2. {{neden: Sistemin katsayı matrisini yaz ¦ Karmaşık özdeğerleri bulup gerçel genel çözümü yaz ¦ Kutupsal yarıçap bağıntısını yaz ¦ İki tarafın türevini alıp sistem denklemlerini yerine koy ¦ Her iki tarafı r'ye böl ve açı bağıntısını yaz ¦ Açının türevini alıp sistem denklemlerini yerine koy ¦ Her iki tarafı r² ile böl ¦ Ayrılabilir r' ve θ' denklemlerinin integralini al ¦ Yarıçap büyüyüp açı azaldığından sarmallar dışa açılır}}
> Kutupsal koordinat dönüşümü, karmaşık özdeğerli sistemlerin geometrisini açıkça gösterir.
