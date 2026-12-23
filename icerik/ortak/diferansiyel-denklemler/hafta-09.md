# 9. Hafta: Sabit Katsayılı Homojen Denklemler ve Euler-Cauchy

## kolay

? coktan
y'' − 5y' + 6y = 0 denkleminin genel çözümü hangisidir?
* y = c₁e²ˣ + c₂e³ˣ
- y = c₁e⁻²ˣ + c₂e⁻³ˣ
- y = (c₁ + c₂x)e²ˣ
- y = c₁cos 2x + c₂sin 3x
- y = c₁eˣ + c₂e⁶ˣ
> r² − 5r + 6 = (r − 2)(r − 3). {{neden: Karakteristik polinomu çarpanlarına ayırarak kökleri bul}}

? coktan
y'' + 4y' + 4y = 0 denkleminin genel çözümü hangisidir?
- y = c₁e²ˣ + c₂e⁻²ˣ
* y = (c₁ + c₂x)e⁻²ˣ
- y = c₁cos 2x + c₂sin 2x
- y = c₁e⁻²ˣ
- y = (c₁ + c₂x)e²ˣ
> Çift kök r = −2.

? coktan
y'' + 2y' + 5y = 0 denkleminin karakteristik kökleri hangileridir?
- 1 ± 2i
- −1 ± 4i
* −1 ± 2i
- −2 ± i
- 2 ± i
> r = (−2 ± √(4 − 20))/2. {{neden: Karakteristik denkleme ikinci derece kök formülünü uygula}}

? coktan
y'' + 9y = 0 denkleminin genel çözümü hangisidir?
- y = c₁e³ˣ + c₂e⁻³ˣ
- y = c₁cos 9x + c₂sin 9x
- y = (c₁ + c₂x)e³ˣ
* y = c₁cos 3x + c₂sin 3x
- y = c₁cosh 3x + c₂sinh 3x
> r = ±3i. {{neden: Karakteristik denklemden saf sanal kökleri bul}}

? coktan
Euler-Cauchy denklemi ax²y'' + bxy' + cy = 0 için hangi çözüm biçimi denenir?
- y = e^{mx}
- y = ln x
- y = mx
- y = e^{x}xᵐ
* y = xᵐ
> İndis denklemi am(m − 1) + bm + c = 0.

? dy
Karakteristik denklemin karmaşık kökleri α ± iβ ise gerçel genel çözüm e^{αx}(c₁cos βx + c₂sin βx) biçimindedir.
= doğru
> Euler formülünden gerçel ve sanal kısımlar alınır.

? klasik
ay'' + by' + cy = 0 denklemi için karakteristik denklemi türetiniz ve üç kök durumuna (farklı gerçel, çift, karmaşık) karşılık gelen genel çözümleri yazınız.
= y = e^{rx} ⇒ y' = re^{rx}, y'' = r²e^{rx} ⇒ e^{rx}(ar² + br + c) = 0 ⇒ ar² + br + c = 0. Δ > 0: y = c₁e^{r₁x} + c₂e^{r₂x}. Δ = 0: y = (c₁ + c₂x)e^{rx}. Δ < 0 (r = α ± iβ): y = e^{αx}(c₁cos βx + c₂sin βx). Puanlama: türetme 4, üç durum 2 + 2 + 2. {{neden: Sabit katsayılı denklem için üstel çözüm dene ¦ Üstel deneme çözümünün birinci ve ikinci türevlerini al ¦ Türevleri denklemde yerine koyup ortak üstel çarpanı dışarı al ¦ Üstel çarpan sıfır olamayacağından karakteristik denklem elde edilir ¦ Farklı gerçel kökler için üstel çözümleri birleştir ¦ Çift kök durumunda ikinci çözümü x ile çarparak yaz ¦ Karmaşık eşlenik köklerde Euler formülüyle gerçel çözümü yaz}}
> e^{rx} hiçbir zaman sıfır olmadığından karakteristik denklem sağlanmalıdır.

? klasik
y'' + 4y = 0, y(0) = 1, y'(0) = 4 başlangıç değer problemini çözünüz ve çözümü genlik-faz biçiminde (A sin(2x + φ)) yazınız.
= r = ±2i ⇒ y = c₁cos 2x + c₂sin 2x. y(0) = c₁ = 1; y'(0) = 2c₂ = 4 ⇒ c₂ = 2 ⇒ y = cos 2x + 2 sin 2x. Genlik A = √(1 + 4) = √5; tan φ = 1/2 ⇒ y = √5 sin(2x + φ), φ = arctan(1/2) ≈ 0,464 rad. Puanlama: genel çözüm 3, sabitler 4, genlik-faz 3. {{neden: Karakteristik denklemin sanal köklerini bul ¦ Saf sanal kökler için trigonometrik genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Türev alıp ikinci başlangıç koşulunu yerine koy ¦ Elde edilen eşitlikten c₂ sabitini bul ¦ Bulunan sabitleri genel çözümde yerine yaz ¦ Katsayıların kareleri toplamının kareköküyle genliği bul ¦ Kosinüs ve sinüs katsayılarının oranından faz açısının tanjantını yaz ¦ Genlik ve faz açısını yerine koyarak sonucu yaz}}
> A sin(2x + φ) = A sin φ cos 2x + A cos φ sin 2x ⇒ A sin φ = 1, A cos φ = 2. {{neden: Sinüs toplam formülünü aç ¦ Kosinüs ve sinüs katsayılarını çözümle eşleştir}}

? klasik
y'' − 6y' + 9y = 0, y(0) = 2, y'(0) = 5 problemini çözünüz.
= r² − 6r + 9 = (r − 3)² ⇒ y = (c₁ + c₂x)e³ˣ. y(0) = c₁ = 2. y' = (c₂ + 3c₁ + 3c₂x)e³ˣ ⇒ y'(0) = c₂ + 6 = 5 ⇒ c₂ = −1 ⇒ y = (2 − x)e³ˣ. Puanlama: kök 2, genel çözüm 2, sabitler 4, sonuç 2. {{neden: Karakteristik polinomu tam kare olarak yaz ¦ Çift kök için genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Çarpım kuralıyla genel çözümün türevini al ¦ Türev koşulunu ve c₁ değerini yerine koy ¦ Elde edilen denklemden c₂'yi yalnız bırak ¦ Sabitleri genel çözümde yerine yaz}}
> Çözüm x = 2'de sıfırdan geçer.

? klasik
y'' + 2y' + 5y = 0, y(0) = 1, y'(0) = 1 problemini çözünüz.
= r = −1 ± 2i ⇒ y = e⁻ˣ(c₁cos 2x + c₂sin 2x). y(0) = c₁ = 1. y' = e⁻ˣ[(−c₁ + 2c₂)cos 2x + (−c₂ − 2c₁)sin 2x] ⇒ y'(0) = −c₁ + 2c₂ = 1 ⇒ c₂ = 1 ⇒ y = e⁻ˣ(cos 2x + sin 2x). Puanlama: kökler 2, türev 3, sabitler 3, sonuç 2. {{neden: Karakteristik denklemden karmaşık eşlenik kökleri bul ¦ Karmaşık kökler için gerçel genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Çarpım kuralıyla türev alıp kosinüs ve sinüs terimlerini grupla ¦ Türev başlangıç koşulunu yerine koy ¦ c₁ değerini yerleştirip c₂'yi bul ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Sönümlü salınım: genlik e⁻ˣ ile azalır.

? klasik
y'' − 2y' − 3y = 0, y(0) = 0, y'(0) = 4 problemini çözünüz.
= r² − 2r − 3 = (r − 3)(r + 1) ⇒ y = c₁e³ˣ + c₂e⁻ˣ. c₁ + c₂ = 0, 3c₁ − c₂ = 4 ⇒ c₁ = 1, c₂ = −1 ⇒ y = e³ˣ − e⁻ˣ. Puanlama: kökler 3, genel çözüm 2, sabitler 4, sonuç 1. {{neden: Karakteristik polinomu çarpanlarına ayır ¦ Farklı gerçel köklerden genel çözümü yaz ¦ Başlangıç koşullarını y ve y' ifadelerinde yerine koy ¦ İki denklemi taraf tarafa toplayarak sabitleri bul ¦ Sabitleri genel çözümde yerine yaz}}
> Kontrol: y'' = 9e³ˣ − e⁻ˣ, −2y' = −6e³ˣ − 2e⁻ˣ, −3y = −3e³ˣ + 3e⁻ˣ ⇒ toplam 0 ✓. {{neden: Çözümün türevlerini alıp denklem katsayılarıyla çarp ¦ Benzer üstel terimleri toplayarak denklemi sağladığını doğrula}}

? klasik
x²y'' − 2xy' − 4y = 0 (x > 0) Euler-Cauchy denklemini çözünüz.
= y = xᵐ ⇒ m(m − 1) − 2m − 4 = 0 ⇒ m² − 3m − 4 = 0 ⇒ (m − 4)(m + 1) = 0 ⇒ m = 4, −1 ⇒ y = c₁x⁴ + c₂x⁻¹. Puanlama: indis denklemi 4, kökler 3, genel çözüm 3. {{neden: Euler-Cauchy denklemi için kuvvet biçiminde çözüm dene ¦ Türevleri yerine koyup ortak xᵐ çarpanını sadeleştir ¦ Parantezi açıp benzer terimleri topla ¦ İndis polinomunu çarpanlarına ayır ¦ Çarpanları sıfırlayan kökleri oku ¦ Farklı gerçel kökler için genel çözümü yaz}}
> x = eᵗ dönüşümüyle y_tt − 3y_t − 4y = 0 elde edilir; aynı kökler.

## orta

? coktan
y''' − 3y'' + 3y' − y = 0 denkleminin genel çözümü hangisidir?
* y = (c₁ + c₂x + c₃x²)eˣ
- y = c₁eˣ + c₂e²ˣ + c₃e³ˣ
- y = (c₁ + c₂x)eˣ + c₃e⁻ˣ
- y = c₁ + c₂eˣ + c₃e⁻ˣ
- y = c₁eˣ
> (r − 1)³ = 0: üç katlı kök.

? coktan
y⁽⁴⁾ − y = 0 denkleminin genel çözümü hangisidir?
- y = c₁eˣ + c₂e⁻ˣ
* y = c₁eˣ + c₂e⁻ˣ + c₃cos x + c₄sin x
- y = (c₁ + c₂x)eˣ + (c₃ + c₄x)e⁻ˣ
- y = c₁cos x + c₂sin x
- y = c₁ + c₂x + c₃x² + c₄x³
> r⁴ − 1 = (r − 1)(r + 1)(r² + 1). {{neden: Karakteristik polinomu iki kare farkıyla çarpanlarına ayır}}

? coktan
x²y'' + 3xy' + y = 0 (x > 0) denkleminin genel çözümü hangisidir?
- y = c₁x + c₂x³
- y = c₁/x + c₂/x²
* y = (c₁ + c₂ln x)/x
- y = c₁cos(ln x) + c₂sin(ln x)
- y = (c₁ + c₂x)eˣ
> m² + 2m + 1 = 0 ⇒ m = −1 (çift). {{neden: Euler-Cauchy indis denklemini düzenle ¦ Tam kare ifadeden çift kökü oku}}

? coktan
Karakteristik denklemin kökleri 2 ve −1 ± 3i olan üçüncü mertebe denklem hangisidir?
- y''' − 6y' − 20y = 0
- y''' + 2y'' + 10y' = 0
- y''' − 2y'' + 10y' − 20y = 0
* y''' + 6y' − 20y = 0
- y''' + 6y'' − 20y = 0
> (r − 2)(r² + 2r + 10) = r³ + 6r − 20. {{neden: Köklerin çarpanlarını birleştirip karakteristik polinomu aç}}

? coktan
y⁽⁴⁾ + 8y'' + 16y = 0 denkleminin genel çözümü hangisidir?
- y = c₁cos 2x + c₂sin 2x
- y = c₁cos 4x + c₂sin 4x + c₃ + c₄x
- y = (c₁ + c₂x)e²ˣ + (c₃ + c₄x)e⁻²ˣ
- y = c₁cos 2x + c₂sin 2x + c₃cos 4x + c₄sin 4x
* y = (c₁ + c₂x)cos 2x + (c₃ + c₄x)sin 2x
> (r² + 4)² = 0: ±2i çift katlı.

? dy
Euler-Cauchy denklemi x = eᵗ dönüşümüyle sabit katsayılı bir denkleme dönüşür.
= doğru
> x dy/dx = dy/dt, x²y'' = y_tt − y_t. {{neden: Zincir kuralıyla x türevlerini t türevlerine dönüştür}}

? klasik
y''' − 6y'' + 11y' − 6y = 0 denkleminin genel çözümünü, karakteristik polinomun bir kökünü tahmin edip polinom bölmesi yaparak bulunuz.
= p(r) = r³ − 6r² + 11r − 6. p(1) = 1 − 6 + 11 − 6 = 0 ⇒ r = 1 kök. Bölme: p(r) = (r − 1)(r² − 5r + 6) = (r − 1)(r − 2)(r − 3). Genel çözüm: y = c₁eˣ + c₂e²ˣ + c₃e³ˣ. Puanlama: kök tahmini 3, bölme 4, genel çözüm 3. {{neden: Diferansiyel denklemden karakteristik polinomu yaz ¦ Katsayılar toplamını kontrol ederek bir kök dene ¦  ¦ Polinom bölmesi yapıp kalan ikinci derece ifadeyi çarpanlara ayır ¦ Farklı gerçel köklerden genel çözümü yaz}}
> Tam sayı kök adayları sabit terimin (−6) bölenleridir.

? klasik
y''' − y'' − 4y' + 4y = 0 denklemini çözünüz.
= p(r) = r³ − r² − 4r + 4 = r²(r − 1) − 4(r − 1) = (r − 1)(r² − 4) = (r − 1)(r − 2)(r + 2). y = c₁eˣ + c₂e²ˣ + c₃e⁻²ˣ. Puanlama: gruplama 5, kökler 3, genel çözüm 2. {{neden: Karakteristik polinomu gruplama ve iki kare farkıyla çarpanlara ayır ¦ Bulunan farklı gerçel köklerle genel çözümü yaz}}
> Gruplama ile çarpanlara ayırma, kök tahminine göre daha hızlıdır.

? klasik
y'' + 9y = 0, y(π/6) = 1, y'(π/6) = 3 problemini çözünüz.
= y = c₁cos 3x + c₂sin 3x. x = π/6: cos(π/2) = 0, sin(π/2) = 1 ⇒ y(π/6) = c₂ = 1. y' = −3c₁sin 3x + 3c₂cos 3x ⇒ y'(π/6) = −3c₁ = 3 ⇒ c₁ = −1 ⇒ y = sin 3x − cos 3x. Puanlama: genel çözüm 2, y koşulu 3, y' koşulu 3, sonuç 2. {{neden: Saf sanal karakteristik köklerden genel çözümü yaz ¦ Başlangıç noktasında trigonometrik değerleri belirle ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Zincir kuralıyla genel çözümün türevini al ¦ Türev başlangıç koşulunu yerine koy ¦ Elde edilen eşitlikten c₁ sabitini bul ¦ Sabitleri genel çözümde yerine yaz}}
> Başlangıç noktası x₀ ≠ 0 olduğunda trigonometrik değerler dikkatle hesaplanmalıdır.

? klasik
x²y'' + xy' + 4y = 0 (x > 0) ve x²y'' − xy' + 5y = 0 Euler-Cauchy denklemlerini çözünüz.
= (a) m(m − 1) + m + 4 = m² + 4 = 0 ⇒ m = ±2i ⇒ y = c₁cos(2 ln x) + c₂sin(2 ln x). (b) m(m − 1) − m + 5 = m² − 2m + 5 = 0 ⇒ m = 1 ± 2i ⇒ y = x[c₁cos(2 ln x) + c₂sin(2 ln x)]. Puanlama: (a) 5, (b) 5. {{neden: Euler-Cauchy indis denklemini kurup sadeleştir ¦ İndis denkleminin saf sanal köklerini bul ¦ Saf sanal kökler için Euler-Cauchy genel çözümünü yaz ¦ İkinci denklemin indis denklemini kurup sadeleştir ¦ İkinci derece kök formülüyle karmaşık kökleri bul ¦ Karmaşık kökler için Euler-Cauchy genel çözümünü yaz}}
> x^{α+iβ} = x^α e^{iβ ln x}. {{neden: Karmaşık üssü Euler formülüne hazırlamak için üstel biçime çevir}}

? klasik
x²y'' − 3xy' + 3y = 0, y(1) = 0, y'(1) = 2 problemini çözünüz.
= m(m − 1) − 3m + 3 = m² − 4m + 3 = 0 ⇒ m = 1, 3 ⇒ y = c₁x + c₂x³. y(1) = c₁ + c₂ = 0; y'(1) = c₁ + 3c₂ = 2 ⇒ c₂ = 1, c₁ = −1 ⇒ y = x³ − x. Puanlama: indis denklemi 3, kökler 2, sabitler 4, sonuç 1. {{neden: Euler-Cauchy indis denklemini kurup sadeleştir ¦ Çarpanlara ayırarak indis köklerini bul ¦ Farklı gerçel kökler için genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Türev alıp ikinci başlangıç koşulunu yerine koy ¦ İki bilinmeyenli denklem sistemini çöz ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Kontrol: x²(6x) − 3x(3x² − 1) + 3(x³ − x) = 6x³ − 9x³ + 3x + 3x³ − 3x = 0 ✓. {{neden: Çözüm ve türevlerini denklemde yerine koyarak doğrula}}

? klasik
Bir yay-kütle sisteminde my'' + cy' + ky = 0 (m = 1, k = 4). c = 5, c = 4 ve c = 2 için sönüm türünü belirleyip genel çözümleri yazınız.
= Karakteristik: r² + cr + 4 = 0, Δ = c² − 16. c = 5: Δ = 9 > 0 ⇒ r = −1, −4 ⇒ aşırı sönümlü, y = c₁e⁻ᵗ + c₂e⁻⁴ᵗ. c = 4: Δ = 0 ⇒ r = −2 ⇒ kritik sönümlü, y = (c₁ + c₂t)e⁻²ᵗ. c = 2: Δ = −12 ⇒ r = −1 ± i√3 ⇒ eksik sönümlü, y = e⁻ᵗ(c₁cos √3t + c₂sin √3t). Puanlama: her durum 3, sınıflandırma 1. {{neden: Verilen m ve k ile karakteristik denklemi ve diskriminantı yaz ¦ İlk c değerini diskriminantta yerine koy ¦ Pozitif diskriminanttan iki farklı gerçel kök bul ¦ Farklı gerçel kökler aşırı sönümü verir; genel çözümü yaz ¦ İkinci c değerini diskriminantta yerine koy ¦ Sıfır diskriminanttan çift kökü bul ¦ Çift kök kritik sönümü verir; genel çözümü yaz ¦ Üçüncü c değerini diskriminantta yerine koy ¦ Negatif diskriminanttan karmaşık eşlenik kökleri bul ¦ Karmaşık kökler eksik sönümü verir; genel çözümü yaz}}
> Kritik sönüm, salınım olmadan dengeye en hızlı dönüşü sağlar (araç amortisörleri).

## zor

? coktan
y''' + 8y = 0 denkleminin genel çözümü hangisidir?
* y = c₁e⁻²ˣ + eˣ(c₂cos √3x + c₃sin √3x)
- y = c₁e⁻²ˣ + c₂cos 2x + c₃sin 2x
- y = c₁e²ˣ + e⁻ˣ(c₂cos √3x + c₃sin √3x)
- y = (c₁ + c₂x + c₃x²)e⁻²ˣ
- y = c₁e⁻²ˣ + c₂e²ˣ + c₃
> r³ + 8 = (r + 2)(r² − 2r + 4). {{neden: Karakteristik polinomu küpler toplamı özdeşliğiyle çarpanlara ayır}}

? coktan
Genel çözümü y = c₁ + c₂x + c₃e²ˣ olan en düşük mertebeli sabit katsayılı homojen denklem hangisidir?
- y'' − 2y' = 0
* y''' − 2y'' = 0
- y''' + 2y'' = 0
- y''' − 2y' = 0
- y'' − 4y = 0
> Kökler 0 (çift) ve 2: r²(r − 2).

? coktan
y'' + 6y' + 13y = 0, y(0) = 2, y'(0) = −2 probleminin çözümü hangisidir?
- y = 2e⁻³ˣcos 2x
- y = e⁻³ˣ(2cos 2x − sin 2x)
* y = 2e⁻³ˣ(cos 2x + sin 2x)
- y = 2e³ˣ(cos 2x + sin 2x)
- y = 2e⁻²ˣcos 3x
> r = −3 ± 2i; −3c₁ + 2c₂ = −2 ⇒ c₂ = 2. {{neden: Karakteristik denklemin karmaşık köklerini bul ¦ Türev başlangıç koşulunu y' ifadesinde yerine koy ¦ İlk koşuldan gelen c₁ değerini yerleştirip c₂'yi bul}}

? coktan
x³y''' + 2x²y'' − xy' + y = 0 denkleminde y = xᵐ için indis denklemi hangisidir?
- m³ + 2m² − m + 1 = 0
- m(m − 1)(m − 2) − m + 1 = 0
- m³ − m + 1 = 0
* m(m − 1)(m − 2) + 2m(m − 1) − m + 1 = 0
- (m − 1)³ = 0
> x³y''' → m(m − 1)(m − 2)xᵐ.

? coktan
y'' + ω²y = 0 (ω > 0) denkleminin çözümlerinin periyodu nedir?
- ω
- 1/ω
- πω
- 2πω
* 2π/ω
> cos ωx'in periyodu.

? dy
y''' + y' = 0 denkleminin genel çözümü y = c₁ + c₂cos x + c₃sin x'tir.
= doğru
> r(r² + 1) = 0 ⇒ r = 0, ±i. {{neden: Karakteristik denklemi ortak r çarpanına al ¦ Her çarpanı sıfırlayarak kökleri bul}}

? klasik
y''' + 8y = 0 denkleminin genel çözümünü bulunuz.
= r³ + 8 = 0 ⇒ (r + 2)(r² − 2r + 4) = 0 ⇒ r = −2; r = (2 ± √(4 − 16))/2 = 1 ± i√3. y = c₁e⁻²ˣ + eˣ(c₂cos √3x + c₃sin √3x). Puanlama: çarpanlara ayırma 4, karmaşık kökler 3, genel çözüm 3. {{neden: Denklemden karakteristik denklemi yaz ¦ Küpler toplamı özdeşliğiyle çarpanlarına ayır ¦ Birinci çarpandan gerçel kökü bul ¦ İkinci derece çarpana kök formülünü uygula ¦ Gerçel ve karmaşık köklerden genel çözümü oluştur}}
> a³ + b³ = (a + b)(a² − ab + b²). {{neden: Kullanılan küpler toplamı çarpanlara ayırma özdeşliği}}

? klasik
Genel çözümü y = c₁eˣ + c₂xeˣ + c₃e⁻²ˣ olan en düşük mertebeli sabit katsayılı homojen denklemi bulunuz.
= Kökler: 1 (çift), −2 ⇒ (r − 1)²(r + 2) = (r² − 2r + 1)(r + 2) = r³ − 3r + 2. Denklem: y''' − 3y' + 2y = 0. Puanlama: kökler 4, polinom 4, denklem 2. {{neden: Genel çözümdeki üstel ve x çarpanlarından kökleri oku ¦ Köklerin katlılıklarına göre karakteristik polinomu aç ¦ Polinom katsayılarından homojen diferansiyel denklemi yaz}}
> Kontrol: r = 1 ⇒ 1 − 3 + 2 = 0 ✓; r = −2 ⇒ −8 + 6 + 2 = 0 ✓. {{neden:  ¦ İlk kökü karakteristik polinomda yerine koyarak doğrula ¦  ¦ İkinci kökü karakteristik polinomda yerine koyarak doğrula}}

? klasik
x²y'' − 3xy' + 4y = 0 (x > 0) Euler-Cauchy denklemini x = eᵗ dönüşümüyle sabit katsayılı denkleme çevirerek çözünüz.
= x = eᵗ ⇒ t = ln x; dy/dx = (1/x)y_t, d²y/dx² = (1/x²)(y_tt − y_t). Yerine: (y_tt − y_t) − 3y_t + 4y = 0 ⇒ y_tt − 4y_t + 4y = 0 ⇒ (r − 2)² = 0 ⇒ y = (c₁ + c₂t)e²ᵗ = (c₁ + c₂ ln x)x². Puanlama: türev dönüşümleri 4, sabit katsayılı denklem 3, geri dönüşüm 3. {{neden: Euler-Cauchy için standart üstel dönüşümü tanımla ¦ Geri dönüşüm için t'yi x cinsinden yaz ¦ Zincir kuralıyla x türevlerini t türevlerine çevir ¦ Türev dönüşümlerini denklemde yerine koy ¦ Benzer terimleri toplayarak sabit katsayılı denklemi düzenle ¦ Karakteristik polinomu tam kare olarak yaz ¦ Çift kök çözümünü yazıp t yerine ln x koy}}
> 8. haftada mertebe düşürmeyle bulunan x² ln x çözümü burada da çıktı.

? klasik
y'' + 2y' + 2y = 0 denkleminin çözümünü y(0) = 1, y'(0) = −1 için bulunuz ve çözümün sıfırdan geçtiği noktaları belirleyiniz.
= r = −1 ± i ⇒ y = e⁻ˣ(c₁cos x + c₂sin x). y(0) = c₁ = 1. y'(0) = −c₁ + c₂ = −1 ⇒ c₂ = 0 ⇒ y = e⁻ˣcos x. Sıfırlar: cos x = 0 ⇒ x = π/2 + kπ (k ∈ ℤ). Puanlama: kökler 2, sabitler 4, sıfırlar 4. {{neden: Karakteristik denklemin karmaşık köklerini bul ¦ Karmaşık kökler için genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Türev alıp ikinci başlangıç koşulunu yerine koy ¦ c₁ değerini yerleştirip c₂'yi bul ¦ Sabitleri yerine yaz; üstel sıfırlanmadığından kosinüsü sıfıra eşitle ¦ Kosinüsün tüm sıfır noktalarını genel biçimde yaz}}
> Sönümlü salınımda sıfır geçişleri arasındaki süre π/β'dır (β = 1).

? klasik
4. mertebe y⁽⁴⁾ − 2y''' + 2y'' − 2y' + y = 0 denkleminin genel çözümünü bulunuz (ipucu: r = 1 köktür).
= p(r) = r⁴ − 2r³ + 2r² − 2r + 1. p(1) = 1 − 2 + 2 − 2 + 1 = 0. Bölme: p(r) = (r − 1)(r³ − r² + r − 1) = (r − 1)(r²(r − 1) + (r − 1)) = (r − 1)²(r² + 1). Kökler: 1 (çift), ±i. y = (c₁ + c₂x)eˣ + c₃cos x + c₄sin x. Puanlama: bölme 4, çarpanlar 3, genel çözüm 3. {{neden: Denklemden dördüncü derece karakteristik polinomu yaz ¦ İpucundaki kökü polinomda yerine koyarak doğrula ¦ Polinom bölmesi yapıp kalan kübik ifadeyi gruplayarak çarpanlara ayır ¦ Çift gerçel ve saf sanal köklerden genel çözümü yaz}}
> Bölüm polinomunda tekrar r = 1 kökü olup olmadığı kontrol edilmelidir.

? klasik
Bir LC devresinde (direnç yok) L q'' + q/C = 0 (L = 0,5 H, C = 0,02 F), q(0) = 0,1 C, q'(0) = 0 başlangıç koşullarıyla yükü ve akımı bulunuz; salınım frekansını hesaplayınız.
= q'' + q/(LC) = 0 ⇒ ω² = 1/(LC) = 1/0,01 = 100 ⇒ ω = 10 rad/s. q = c₁cos 10t + c₂sin 10t; q(0) = 0,1 ⇒ c₁ = 0,1; q'(0) = 10c₂ = 0 ⇒ c₂ = 0. q(t) = 0,1 cos 10t C; i(t) = q' = −sin 10t A. Frekans f = ω/(2π) ≈ 1,59 Hz, periyot T = 2π/10 ≈ 0,628 s. Puanlama: ω 3, q 4, i 2, frekans 1. {{neden: Denklemi L'ye bölerek standart salınım biçimine getir ¦ Verilen L ve C değerleriyle açısal frekansın karesini bul ¦ Pozitif karekök alarak açısal frekansı bul ¦ Basit harmonik salınım için genel çözümü yaz ¦  ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Türev alıp ikinci başlangıç koşulunu yerine koy ¦ Elde edilen eşitlikten c₂ sabitini bul ¦ Sabitleri genel çözümde yerine yaz ¦ Yükün türeviyle akımı, ω bağıntılarıyla frekans ve periyodu bul}}
> Dirençsiz LC devresi basit harmonik hareketin elektriksel karşılığıdır.

## orta

? klasik
y = e²ˣ sin x fonksiyonunu çözüm olarak kabul eden en düşük mertebeli, gerçel ve sabit katsayılı homojen doğrusal denklemi bulunuz ve genel çözümünü yazınız.
= e²ˣ sin x, karakteristik kökleri 2 ± i olan denklemden gelir (gerçel katsayılı olduğu için eşlenik kök de bulunur). (r − 2 − i)(r − 2 + i) = (r − 2)² + 1 = r² − 4r + 5 ⇒ y'' − 4y' + 5y = 0. Genel çözüm: y = e²ˣ(c₁cos x + c₂sin x). Puanlama: kökler 4, polinom 3, denklem ve genel çözüm 3. {{neden: Eşlenik kök çarpanlarını iki kare farkıyla aç ¦ Karakteristik polinom katsayılarından diferansiyel denklemi yaz ¦ Karmaşık eşlenik kökler için genel çözümü yaz}}
> Gerçel katsayılı polinomlarda karmaşık kökler eşlenik çiftler hâlinde bulunur.

## zor

? klasik
x³y''' + 2x²y'' − xy' + y = 0 (x > 0) üçüncü mertebe Euler-Cauchy denklemini çözünüz.
= y = xᵐ: m(m − 1)(m − 2) + 2m(m − 1) − m + 1 = m³ − m² − m + 1 = m²(m − 1) − (m − 1) = (m − 1)²(m + 1) = 0 ⇒ m = 1 (çift), m = −1. y = (c₁ + c₂ ln x)x + c₃x⁻¹. Kontrol (y = x ln x): y' = ln x + 1, y'' = 1/x, y''' = −1/x² ⇒ −x + 2x − x ln x − x + x ln x = 0 ✓. Puanlama: indis denklemi 4, çarpanlara ayırma 3, genel çözüm 2, kontrol 1. {{neden: Euler-Cauchy indis denklemini kurup gruplayarak çarpanlara ayır ¦ Çarpanlardan katlılığıyla birlikte indis köklerini oku ¦ Çift ve tekil gerçel kökler için genel çözümü yaz ¦ Doğrulama için logaritmalı çözümün ardışık türevlerini al ¦ Türevleri denklemde yerine koyarak sıfırlandığını doğrula}}
> Euler-Cauchy denklemlerinde katlı kökler ln x çarpanları getirir.
