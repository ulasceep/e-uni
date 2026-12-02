# 10. Hafta: Lineer Dönüşümler

## kolay

? coktan
Aşağıdakilerden hangisi ℝ² → ℝ² lineer dönüşümdür?
- T(x, y) = (x + 1, y)
- T(x, y) = (x², y)
* T(x, y) = (2x − y, 3y)
- T(x, y) = (xy, x)
- T(x, y) = (|x|, y)
> Bileşenler x ve y'nin sabit katsayılı birinci dereceden ifadeleridir.

? coktan
T(x, y) = (x + y, x − y, 2x) dönüşümünün standart matrisi nedir?
- [1 1 2; 1 −1 0]
* [1 1; 1 −1; 2 0]
- [1 1; −1 1; 0 2]
- [2 0; 1 1; 1 −1]
- [1 −1; 1 1; 2 0]
> Sütunlar T(e₁) = (1, 1, 2), T(e₂) = (1, −1, 0).

? coktan
T lineer ise T(0) nedir?
- Herhangi bir vektör
* 0
- T(1)
- 1
- Tanımsız
> T(0) = T(0·0) = 0·T(0) = 0.

? coktan
ℝ²'de x eksenine göre yansımanın matrisi nedir?
- [0 1; 1 0]
* [1 0; 0 −1]
- [−1 0; 0 1]
- [1 0; 0 0]
- [0 −1; 1 0]
> (x, y) ↦ (x, −y).

? coktan
Lineer dönüşüm T'nin bire bir olması için gerek ve yeter koşul nedir?
- Im T = W
* ker T = {0}
- dim V = dim W
- T(0) = 0
- T'nin matrisi simetrik
> T(u) = T(v) ⇔ u − v ∈ ker T.

? dy
Türev alma işlemi D(p) = p', P₃'ten P₂'ye lineer bir dönüşümdür.
= doğru
> (p + q)' = p' + q', (cp)' = cp'.

? klasik
Lineer dönüşümü tanımlayınız. (a) T(x, y) = (2x − y, x + 3y)'nin lineer olduğunu gösteriniz. (b) S(x, y) = (x + 1, y)'nin lineer olmadığını gösteriniz.
= T : V → W, T(u + v) = T(u) + T(v) ve T(cu) = cT(u) sağlıyorsa lineerdir. (a) u = (x₁, y₁), v = (x₂, y₂): T(u + v) = (2(x₁ + x₂) − (y₁ + y₂), (x₁ + x₂) + 3(y₁ + y₂)) = (2x₁ − y₁, x₁ + 3y₁) + (2x₂ − y₂, x₂ + 3y₂) = T(u) + T(v); T(cu) = (2cx₁ − cy₁, cx₁ + 3cy₁) = cT(u) ✓. (Ayrıca T(x) = [2 −1; 1 3]x.) (b) S(0, 0) = (1, 0) ≠ 0 ⇒ lineer değil. Puanlama: tanım 2, (a) 5, (b) 3.
> Öteleme (kaydırma) lineer değildir; afin dönüşümdür.

? klasik
T : ℝ² → ℝ³, T(x, y) = (x + y, x − y, 2x) dönüşümünün standart matrisini yazınız; çekirdeğini ve görüntüsünü bulunuz. T bire bir midir, örten midir?
= A = [1 1; 1 −1; 2 0]. ker T: x + y = 0, x − y = 0 ⇒ x = y = 0 ⇒ ker T = {0} ⇒ bire bir. Im T = span{(1, 1, 2), (1, −1, 0)}, boyut 2 < 3 ⇒ örten değil. Boyut teoremi: 0 + 2 = 2 ✓. Puanlama: matris 2, çekirdek 3, görüntü 3, sonuç 2.
> ℝ² → ℝ³ bir dönüşüm hiçbir zaman örten olamaz (görüntü en fazla 2 boyutlu).

? klasik
T : ℝ² → ℝ² lineer dönüşümü için T(1, 1) = (3, 1) ve T(1, −1) = (1, 5) veriliyor. (a) T(4, 2)'yi bulunuz. (b) T'nin standart matrisini bulunuz.
= (a) (4, 2) = a(1, 1) + b(1, −1) ⇒ a + b = 4, a − b = 2 ⇒ a = 3, b = 1. T(4, 2) = 3T(1, 1) + T(1, −1) = (9, 3) + (1, 5) = (10, 8). (b) e₁ = (1/2)(1, 1) + (1/2)(1, −1) ⇒ T(e₁) = (1/2)(3, 1) + (1/2)(1, 5) = (2, 3). e₂ = (1/2)(1, 1) − (1/2)(1, −1) ⇒ T(e₂) = (1/2)(3, 1) − (1/2)(1, 5) = (1, −2). A = [2 1; 3 −2]. Kontrol: A(4, 2) = (8 + 2, 12 − 4) = (10, 8) ✓. Puanlama: (a) 4, (b) 5, kontrol 1.
> Lineer dönüşüm, bir tabanın görüntüleriyle tamamen belirlenir.

? klasik
ℝ²'de (a) saat yönünün tersine 90° döndürme, (b) y = x doğrusuna göre yansıma, (c) x eksenine dik izdüşüm, (d) 3 katlı ölçekleme dönüşümlerinin standart matrislerini yazınız ve her birini (2, 1) vektörüne uygulayınız.
= (a) [0 −1; 1 0]: (2, 1) ↦ (−1, 2). (b) [0 1; 1 0]: (2, 1) ↦ (1, 2). (c) [1 0; 0 0]: (2, 1) ↦ (2, 0). (d) [3 0; 0 3]: (2, 1) ↦ (6, 3). Puanlama: her şık 2,5.
> Standart matrisin sütunları e₁ ve e₂'nin görüntüleridir; görselleştirerek yazmak kolaydır.

? klasik
Türev dönüşümü D : P₃ → P₂, D(p) = p' için (a) lineer olduğunu gösteriniz, (b) çekirdeğini ve görüntüsünü bulunuz, (c) boyut teoremini doğrulayınız.
= (a) D(p + q) = (p + q)' = p' + q' = D(p) + D(q); D(cp) = cp' = cD(p). (b) ker D = {p : p' = 0} = sabit polinomlar, taban {1}, boyut 1. Im D: a₀ + a₁x + a₂x² + a₃x³ ↦ a₁ + 2a₂x + 3a₃x²; her P₂ elemanı elde edilir ⇒ Im D = P₂, boyut 3. (c) 1 + 3 = 4 = dim P₃ ✓. Puanlama: (a) 3, (b) 5, (c) 2.
> D örtendir ama bire bir değildir (sabit farkı kaybolur); bu yüzden belirsiz integralde "+ C" vardır.

? klasik
T(x, y) = (2x + y, x + y) dönüşümünün tersinir olduğunu gösterip ters dönüşümü bulunuz.
= A = [2 1; 1 1], det = 1 ≠ 0 ⇒ tersinir. A⁻¹ = [1 −1; −1 2] ⇒ T⁻¹(x, y) = (x − y, −x + 2y). Kontrol: T(T⁻¹(x, y)) = (2(x − y) + (−x + 2y), (x − y) + (−x + 2y)) = (x, y) ✓. Puanlama: tersinirlik 3, ters 5, kontrol 2.
> Ters dönüşümün matrisi ters matristir.

## orta

? coktan
T(x, y, z) = (x + 2y − z, 2x + 4y + z, 3x + 6y) için dim ker T kaçtır?
- 0
* 1
- 2
- 3
- 4
> Matrisin rankı 2; 3 − 2 = 1.

? coktan
T : ℝ⁵ → ℝ³ lineer dönüşümü için ne kesindir?
- Bire birdir
* Bire bir değildir
- Örtendir
- Örten değildir
- İzomorfizmdir
> dim ker T ≥ 5 − 3 = 2.

? coktan
Önce y = x doğrusuna göre yansıma, sonra 90° döndürme uygulanırsa bileşkenin matrisi nedir?
- [1 0; 0 −1]
* [−1 0; 0 1]
- [0 1; 1 0]
- [0 −1; 1 0]
- I
> R·S = [0 −1; 1 0][0 1; 1 0].

? coktan
y = 2x doğrusuna dik izdüşümün matrisi nedir?
- [1 2; 2 4]
* (1/5)[1 2; 2 4]
- (1/5)[4 −2; −2 1]
- (1/3)[1 2; 2 4]
- [1 0; 0 2]
> uuᵀ/(uᵀu), u = (1, 2).

? coktan
T(A) = Aᵀ (M₂ₓ₂ → M₂ₓ₂) için ker T nedir?
- Simetrik matrisler
* {0}
- Ters simetrik matrisler
- M₂ₓ₂
- Köşegen matrisler
> Aᵀ = 0 ⇔ A = 0.

? dy
dim V = dim W = n ise T : V → W lineer dönüşümünün bire bir olması örten olmasına denktir.
= doğru
> Boyut teoremi: dim ker = 0 ⇔ dim Im = n.

? klasik
T(x, y, z) = (x + 2y − z, 2x + 4y + z, 3x + 6y) dönüşümünün çekirdek ve görüntüsü için birer taban bulunuz; görüntüyü bir düzlem denklemiyle ifade ediniz.
= A = [1 2 −1; 2 4 1; 3 6 0]. İSBB: R₂ − 2R₁ ⇒ (0, 0, 3); R₃ − 3R₁ ⇒ (0, 0, 3) ⇒ R₃ − R₂ ⇒ 0. Öncüler 1. ve 3. sütun. ker: x₃ = 0, x₁ = −2x₂ ⇒ ker T = span{(−2, 1, 0)}. Im T = span{(1, 2, 3), (−1, 1, 0)}. Normal (1, 2, 3) × (−1, 1, 0) = (−3, −3, 3) ∥ (1, 1, −1) ⇒ Im T: x + y − z = 0. Kontrol: (−1, 1, 0): −1 + 1 − 0 = 0 ✓. Puanlama: çekirdek 4, görüntü 4, düzlem 2.
> Boyut teoremi: 1 + 2 = 3.

? klasik
T : P₂ → ℝ², T(p) = (p(0), p(1)) dönüşümünün lineer olduğunu gösteriniz; çekirdeğini, görüntüsünü bulunuz ve boyut teoremini doğrulayınız.
= Lineer: (p + q)(0) = p(0) + q(0), (cp)(0) = cp(0); aynı şekilde x = 1'de. p = a + bx + cx²: T(p) = (a, a + b + c). ker: a = 0, b + c = 0 ⇒ p = c(x² − x) ⇒ ker T = span{x² − x}, boyut 1. Im: (a, a + b + c) her (s, t)'yi alır (a = s, b = t − s, c = 0) ⇒ Im T = ℝ², boyut 2. 1 + 2 = 3 = dim P₂ ✓. Puanlama: lineerlik 2, çekirdek 4, görüntü 3, teorem 1.
> Çekirdek, hem 0'da hem 1'de sıfır olan polinomlardır: x(x − 1)'in katları.

? klasik
R(θ) döndürme ve S (y = x'e göre yansıma) için (a) R(90°)S ve SR(90°) matrislerini hesaplayıp geometrik anlamlarını yazınız. (b) Bileşkede sıranın neden önemli olduğunu açıklayınız.
= R = [0 −1; 1 0], S = [0 1; 1 0]. (a) RS (önce S, sonra R) = [−1 0; 0 1]: y eksenine göre yansıma. SR (önce R, sonra S) = [1 0; 0 −1]: x eksenine göre yansıma. (b) Bileşke matris çarpımına karşılık gelir ve matris çarpımı değişmeli değildir; (1, 0) örneği: S sonra R: (1, 0) → (0, 1) → (−1, 0); R sonra S: (1, 0) → (0, 1) → (1, 0). Puanlama: (a) 6, (b) 4.
> T₂ ∘ T₁'in matrisi A₂A₁'dir: önce uygulanan sağdadır.

? klasik
u = (1, 2) doğrultusundaki doğruya dik izdüşüm P'nin matrisini bulunuz. (a) P(3, 1)'i hesaplayınız. (b) P² = P olduğunu gösteriniz ve geometrik anlamını yazınız. (c) ker P ve Im P'yi bulunuz.
= P = uuᵀ/(uᵀu) = (1/5)[1 2; 2 4]. (a) P(3, 1) = (1/5)(3 + 2, 6 + 4) = (1, 2). (b) P² = (1/25)[1 + 4  2 + 8; 2 + 8  4 + 16] = (1/25)[5 10; 10 20] = P. İzdüşüm alınmış vektörün yeniden izdüşümü değişmez. (c) Im P = span{(1, 2)} (doğru), ker P = span{(−2, 1)} (dik doğru). Puanlama: matris 2, (a) 2, (b) 3, (c) 3.
> İzdüşüm matrisleri idempotenttir ve rankları izdüşüm yapılan uzayın boyutudur.

? klasik
T : M₂ₓ₂ → ℝ, T(A) = tr A dönüşümünün lineer olduğunu gösteriniz. Çekirdeğinin boyutunu ve bir tabanını bulunuz.
= tr(A + B) = tr A + tr B, tr(cA) = c tr A ⇒ lineer. Im T = ℝ (tr [t 0; 0 0] = t) ⇒ boyut 1. Boyut teoremi: dim ker T = 4 − 1 = 3. ker T = {[a b; c −a]}: taban {[1 0; 0 −1], [0 1; 0 0], [0 0; 1 0]}. Puanlama: lineerlik 3, boyut 3, taban 4.
> det fonksiyonu ise lineer değildir: det(2I) = 4 ≠ 2 det I.

## zor

? coktan
dim V = 6, T : V → W ve dim Im T = 4 ise dim ker T kaçtır?
- 4
* 2
- 6
- 10
- 0
> 6 − 4.

? coktan
Hangi koşulda T : ℝⁿ → ℝᵐ (T(x) = Ax) örtendir?
- rank A = n
* rank A = m
- m > n
- A kare
- det A = 0
> Görüntü = C(A), boyutu m olmalı.

? coktan
P² = P olan bir izdüşüm matrisinin özdeğerleri hangileri olabilir?
- Yalnızca 1
* 0 veya 1
- −1 veya 1
- Yalnızca 0
- Herhangi bir sayı
> Pv = λv ⇒ λ²v = λv.

? coktan
T(p) = xp(x), P₂ → P₃ için hangisi doğrudur?
- Örtendir, bire bir değildir
* Bire birdir, örten değildir
- İzomorfizmdir
- Lineer değildir
- Çekirdeği P₂'dir
> Görüntü sabit terimi sıfır olan polinomlar.

? coktan
İki lineer dönüşüm T₁ : ℝ³ → ℝ², T₂ : ℝ² → ℝ³ için T₁ ∘ T₂ : ℝ² → ℝ² ve T₂ ∘ T₁ : ℝ³ → ℝ³ ise hangisi kesindir?
- T₁ ∘ T₂ tersinir değildir
* T₂ ∘ T₁ tersinir değildir
- İkisi de tersinirdir
- İkisi de tersinir değildir
- T₂ ∘ T₁ = I
> T₂ ∘ T₁'in rankı en fazla 2 < 3.

? dy
Lineer dönüşümün çekirdeği her zaman tanım uzayının bir alt uzayıdır.
= doğru
> T(0) = 0, toplama ve skaler çarpım korunur.

? klasik
Boyut teoremini (dim ker T + dim Im T = dim V) ifade ediniz ve kullanarak gösteriniz: (a) T : ℝ⁵ → ℝ³ hiçbir zaman bire bir değildir. (b) T : ℝ³ → ℝ⁵ hiçbir zaman örten değildir. (c) T : ℝ⁴ → ℝ⁴ bire birse örtendir.
= (a) dim Im T ≤ 3 ⇒ dim ker T ≥ 5 − 3 = 2 > 0 ⇒ bire bir değil. (b) dim Im T ≤ dim V = 3 < 5 ⇒ örten değil. (c) Bire bir ⇒ dim ker = 0 ⇒ dim Im = 4 = dim ℝ⁴ ⇒ örten. Puanlama: ifade 1, (a) 3, (b) 3, (c) 3.
> Sonlu boyutta "eşit boyutlu uzaylar arasında bire bir = örten" sonucu çok kullanışlıdır.

? klasik
T lineer ve {v₁, …, vₖ} kümesi için (a) {T(v₁), …, T(vₖ)} bağımsızsa {v₁, …, vₖ}'nin de bağımsız olduğunu, (b) T bire bir ve {vᵢ} bağımsızsa {T(vᵢ)}'nin bağımsız olduğunu gösteriniz.
= (a) Σcᵢvᵢ = 0 ⇒ T(Σcᵢvᵢ) = ΣcᵢT(vᵢ) = 0 ⇒ {T(vᵢ)} bağımsız olduğundan cᵢ = 0 ⇒ {vᵢ} bağımsız. (b) ΣcᵢT(vᵢ) = 0 ⇒ T(Σcᵢvᵢ) = 0 ⇒ Σcᵢvᵢ ∈ ker T = {0} ⇒ Σcᵢvᵢ = 0 ⇒ cᵢ = 0. Puanlama: (a) 5, (b) 5.
> Bire bir dönüşümler bağımsızlığı korur; bu yüzden izomorfizmler tabanı tabana götürür.

? klasik
T : P₂ → P₃, T(p) = xp(x) dönüşümünün lineer ve bire bir olduğunu gösteriniz; görüntüsünü bulunuz. T neden örten değildir?
= T(p + q) = x(p + q) = xp + xq; T(cp) = c·xp ⇒ lineer. ker: xp(x) = 0 (sıfır polinom) ⇒ p = 0 ⇒ bire bir. a + bx + cx² ↦ ax + bx² + cx³ ⇒ Im T = span{x, x², x³}, boyut 3. dim P₃ = 4 > 3 ⇒ örten değil (ör. 1 ∉ Im T). Boyut teoremi: 0 + 3 = 3 ✓. Puanlama: lineerlik 2, bire bir 3, görüntü 3, örten değil 2.
> Görüntü, sabit terimi sıfır olan polinomlardır.

? klasik
P bir izdüşüm matrisi (P² = P) olsun. (a) Her v'nin v = Pv + (v − Pv) biçiminde Im P ve ker P'den birer vektörün toplamı olduğunu gösteriniz. (b) Im P ∩ ker P = {0} olduğunu gösteriniz. (c) I − P'nin de izdüşüm olduğunu gösteriniz.
= (a) Pv ∈ Im P açık; P(v − Pv) = Pv − P²v = Pv − Pv = 0 ⇒ v − Pv ∈ ker P. (b) w ∈ Im P ⇒ w = Pu ⇒ Pw = P²u = Pu = w. w ∈ ker P ⇒ Pw = 0 ⇒ w = 0. (c) (I − P)² = I − 2P + P² = I − 2P + P = I − P ✓. Puanlama: (a) 4, (b) 3, (c) 3.
> Her izdüşüm, uzayı iki tamamlayıcı parçaya (görüntü ⊕ çekirdek) ayırır.

? klasik
T : ℝ³ → ℝ³ lineer dönüşümü T(1, 0, 0) = (1, 1, 0), T(1, 1, 0) = (0, 1, 1), T(1, 1, 1) = (1, 0, 1) ile veriliyor. T'nin standart matrisini bulunuz ve T(2, 3, 4)'ü hesaplayınız.
= e₁ = (1, 0, 0) ⇒ T(e₁) = (1, 1, 0). e₂ = (1, 1, 0) − (1, 0, 0) ⇒ T(e₂) = (0, 1, 1) − (1, 1, 0) = (−1, 0, 1). e₃ = (1, 1, 1) − (1, 1, 0) ⇒ T(e₃) = (1, 0, 1) − (0, 1, 1) = (1, −1, 0). A = [1 −1 1; 1 0 −1; 0 1 0]. T(2, 3, 4) = (2 − 3 + 4, 2 + 0 − 4, 0 + 3 + 0) = (3, −2, 3). Puanlama: e'lerin yazımı 3, matris 4, değer 3.
> Kontrol: A(1, 1, 1) = (1, 0, 1) ✓.

## kolay

? klasik
Çekirdek ve görüntü kavramlarını tanımlayınız. T(x, y) = (x − y, 2x − 2y) dönüşümü için ker T ve Im T'yi bulup geometrik olarak yorumlayınız.
= ker T = {v : T(v) = 0}; Im T = {T(v) : v ∈ V}. x − y = 0 ⇒ ker T = span{(1, 1)} (y = x doğrusu). T(x, y) = (x − y)(1, 2) ⇒ Im T = span{(1, 2)} (y = 2x doğrusu). T, ℝ²'yi bir doğruya "ezer"; y = x doğrusundaki tüm vektörler sıfıra gider. 1 + 1 = 2 ✓. Puanlama: tanımlar 2, çekirdek 3, görüntü 3, yorum 2.
> Matrisi [1 −1; 2 −2], rankı 1.

## kolay

? klasik
Aşağıdaki fonksiyonların lineer olup olmadığını belirleyiniz; değilse karşı örnek veriniz: (a) T(x, y) = (3x, x + y), (b) T(x, y) = (x², y), (c) T(A) = det A (M₂ₓ₂ → ℝ), (d) T(A) = Aᵀ + A (M₂ₓ₂ → M₂ₓ₂).
= (a) Lineer: [3 0; 1 1] matrisiyle çarpım. (b) Değil: T(2·(1, 0)) = (4, 0) ≠ 2T(1, 0) = (2, 0). (c) Değil: det(2I) = 4 ≠ 2·det I = 2. (d) Lineer: (A + B)ᵀ + (A + B) = (Aᵀ + A) + (Bᵀ + B), (cA)ᵀ + cA = c(Aᵀ + A). Puanlama: her şık 2,5.
> Karşı örnek her zaman somut sayılarla verilmelidir.

## orta

? klasik
T : ℝ³ → ℝ², T(x, y, z) = (x + y + z, x − z) dönüşümünün standart matrisini yazınız; çekirdek ve görüntüsünü bulunuz. T örten midir?
= A = [1 1 1; 1 0 −1]. ker: x + y + z = 0, x − z = 0 ⇒ x = z, y = −2z ⇒ ker T = span{(1, −2, 1)}, boyut 1. Boyut teoremi: dim Im = 3 − 1 = 2 = dim ℝ² ⇒ Im T = ℝ², T örtendir (bire bir değildir). Kontrol: A(1, −2, 1) = (1 − 2 + 1, 1 − 1) = (0, 0) ✓. Puanlama: matris 2, çekirdek 4, görüntü ve örtenlik 3, kontrol 1.
> ℝ³ → ℝ² dönüşüm örten olabilir ama bire bir olamaz.

## zor

? klasik
V = ℝ³ ve T(v) = a × v (a = (1, 2, 3) sabit, × vektörel çarpım) dönüşümünün lineer olduğunu gösteriniz. Standart matrisini, çekirdeğini ve rankını bulunuz.
= Vektörel çarpım her argümanda lineerdir: a × (u + v) = a × u + a × v, a × (cv) = c(a × v). T(e₁) = a × e₁ = (0, 3, −2), T(e₂) = (−3, 0, 1), T(e₃) = (2, −1, 0) ⇒ A = [0 −3 2; 3 0 −1; −2 1 0] (ters simetrik). ker T = {v : a × v = 0} = a'ya paralel vektörler = span{(1, 2, 3)}, boyut 1 ⇒ rank 2. Kontrol: A(1, 2, 3) = (−6 + 6, 3 − 3, −2 + 2) = 0 ✓. Puanlama: lineerlik 2, matris 4, çekirdek 3, rank 1.
> Ters simetrik 3 × 3 matrisler tam olarak bu "vektörel çarpım" dönüşümleridir; det = 0 olması 3 × 3 ters simetrik matrislerin tekil olmasıyla uyumludur.
