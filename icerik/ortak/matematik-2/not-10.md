# Yönlü Türev, Gradyan ve Teğet Düzlem

Kısmi türevler yalnızca x ve y eksenleri yönündeki değişimi ölçer. Peki kuzeydoğuya yürürken yükseklik ne hızla değişir? Hangi yönde
en hızlı tırmanırız? Bu hafta **yönlü türevi**, **gradyan vektörünü** ve özelliklerini, **en hızlı artış yönünü**, seviye yüzeylerine
**teğet düzlem** ve **normal doğruyu** öğreniyoruz.

## 1. Gradyan

∇f(x, y) = ⟨f_x, f_y⟩; üç değişkende ∇f = ⟨f_x, f_y, f_z⟩.
f = x²y + 3xy² ⇒ ∇f = ⟨2xy + 3y², x² + 6xy⟩; (1, 2)'de **⟨16, 13⟩**. {{neden:  ¦  ¦  ¦ Kısmi türevlerden gradyanı oluşturup verilen noktada değerlendir}}

## 2. Yönlü türev

u **birim** vektörü yönünde: **D_u f = ∇f · u** = |∇f| cos θ.
- f = x²y + 3xy², (1, 2), u = ⟨3/5, 4/5⟩ ⇒ D_u f = (48 + 52)/5 = **20**. {{neden:  ¦ Gradyan vektörü ile birim yön vektörünün nokta çarpımını al}}
- Yön birim değilse önce normalleştirilir: v = ⟨3, −4⟩ ⇒ u = v/5. {{neden:  ¦ Vektörü kendi uzunluğuna bölerek birim vektör elde et}}
- Açıyla verilirse u = ⟨cos θ, sin θ⟩.

## 3. Gradyanın özellikleri

1. **En hızlı artış yönü** ∇f'dir; en büyük artış hızı **|∇f|**. (1, 2)'de |⟨16, 13⟩| = 5√17 ≈ 20,6.
2. En hızlı azalış yönü −∇f, hız −|∇f|.
3. ∇f'ye **dik** yönlerde D_u f = 0 (değişim yok): ⟨13, −16⟩/√425 gibi.
4. ∇f, **seviye eğrisine/yüzeyine diktir**.

**Örnek**: T(x, y) = 100 − x² − 2y² sıcaklığında (3, 1)'deki bir böcek en hızlı ısınmak için ∇T = ⟨−6, −4⟩ yönünde gitmelidir
(merkeze doğru); ısınma hızı 2√13 ≈ 7,2 °/birim.

**Isı arayan yol**: dx/dt ∝ T_x, dy/dt ∝ T_y. T = 100 − x² − 2y² için dy/dx = 2y/x ⇒ y = Cx²: (3, 1)'den başlayan yol y = x²/9. {{neden: En hızlı artış yönü gradyan doğrultusundadır ¦ T_y ve T_x kısmi türevlerini oranlayarak diferansiyel denklem kur ¦ Değişkenleri ayırıp integral al, başlangıç noktasıyla sabiti belirle}}

## 4. Teğet düzlem ve normal doğru

**F(x, y, z) = k seviye yüzeyi**, P(x₀, y₀, z₀) noktasında: normal ∇F(P).
- Teğet düzlem: F_x(P)(x − x₀) + F_y(P)(y − y₀) + F_z(P)(z − z₀) = 0. {{neden: -}}
- Normal doğru: (x, y, z) = P + t ∇F(P).

**Örnek (elipsoit)**: x²/4 + y² + z²/9 = 3, P(−2, 1, −3): ∇F = ⟨x/2, 2y, 2z/9⟩ = ⟨−1, 2, −2/3⟩
⇒ teğet düzlem **3x − 6y + 2z = −18**; normal doğru x = −2 − t, y = 1 + 2t, z = −3 − (2/3)t. {{neden: Yüzeyin gradyanını alıp verilen noktada normal vektörü elde et ¦ Normal vektör ve noktayla teğet düzlem denklemini yazıp tam sayılara genişlet ¦ Gradyanı doğrultu vektörü alarak noktadan geçen parametrik doğruyu yaz}}

**z = f(x, y) grafiği** için F = f(x, y) − z ⇒ z − z₀ = f_x(x − x₀) + f_y(y − y₀) (9. haftadaki formül).
z = 4 − x² − y², (1, 1, 2): z − 2 = −2(x − 1) − 2(y − 1). {{neden: Açık yüzey denklemini kapalı F biçimine getir ¦ Kapalı yüzeyin teğet düzlem formülünde F'nin kısmi türevlerini yerine koy ¦ Kısmi türevleri verilen noktada alıp teğet düzlem denklemine yaz}}

**İki yüzey arası açı**: normallerin arasındaki açı. x² + y² + z² = 9 ve z = x² + y² − 3, (2, 1, 2):
n₁ = ⟨4, 2, 4⟩, n₂ = ⟨4, 2, −1⟩ ⇒ cos θ = 16/(6√21) = 8√21/63 ≈ 0,58. {{neden: Her iki yüzeyin gradyanını alıp ortak noktada normal vektörleri bul ¦ İki normal vektör arasındaki açının kosinüsünü nokta çarpımla bul}}

**İki yüzeyin kesişim eğrisinin teğeti**: n₁ × n₂ doğrultusundadır.

## 5. Uygulamalar

- Haritada eğim: h(x, y) yükseklik ise suyun akış yönü −∇h.
- Fizikte kuvvet = −∇(potansiyel enerji); elektrik alan E = −∇V.
- Makine öğrenmesinde **gradyan inişi**: hatayı azaltmak için parametreler −∇L yönünde güncellenir.

## Sınavda nasıl çıkar?

- Gradyan ve yönlü türev (yön vektörünü birimleştirerek); açıyla verilen yön.
- En hızlı artış/azalış yönü ve hızı; değişimin sıfır olduğu yönler.
- Seviye yüzeyine teğet düzlem ve normal doğru; grafiğe teğet düzlem.
- İki yüzey arası açı, kesişim eğrisinin teğet doğrusu; sözel (sıcaklık, yükseklik) problemler.
