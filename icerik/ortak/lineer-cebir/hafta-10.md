# 10. Hafta: Lineer Dönüşümler

## kolay

? coktan
Aşağıdakilerden hangisi ℝ² → ℝ² lineer dönüşümdür?
* T(x, y) = (2x − y, 3y)
- T(x, y) = (x + 1, y)
- T(x, y) = (x², y)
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
- T(1)
* 0
- 1
- Tanımsız
> T(0) = T(0·0) = 0·T(0) = 0. {{neden: Skaler çarpma lineerlik özelliğini sıfır skaleriyle uygula}}

? coktan
ℝ²'de x eksenine göre yansımanın matrisi nedir?
- [0 1; 1 0]
- [−1 0; 0 1]
- [1 0; 0 0]
* [1 0; 0 −1]
- [0 −1; 1 0]
> (x, y) ↦ (x, −y).

? coktan
Lineer dönüşüm T'nin bire bir olması için gerek ve yeter koşul nedir?
- Im T = W
- dim V = dim W
- T(0) = 0
- T'nin matrisi simetrik
* ker T = {0}
> T(u) = T(v) ⇔ u − v ∈ ker T.

? dy
Türev alma işlemi D(p) = p', P₃'ten P₂'ye lineer bir dönüşümdür.
= doğru
> (p + q)' = p' + q', (cp)' = cp'. {{neden: Türevin toplama ve skaler çarpma kuralları lineerliği sağlar}}

? klasik
Lineer dönüşümü tanımlayınız. (a) T(x, y) = (2x − y, x + 3y)'nin lineer olduğunu gösteriniz. (b) S(x, y) = (x + 1, y)'nin lineer olmadığını gösteriniz.
= T : V → W, T(u + v) = T(u) + T(v) ve T(cu) = cT(u) sağlıyorsa lineerdir. (a) u = (x₁, y₁), v = (x₂, y₂): T(u + v) = (2(x₁ + x₂) − (y₁ + y₂), (x₁ + x₂) + 3(y₁ + y₂)) = (2x₁ − y₁, x₁ + 3y₁) + (2x₂ − y₂, x₂ + 3y₂) = T(u) + T(v); T(cu) = (2cx₁ − cy₁, cx₁ + 3cy₁) = cT(u) ✓. (Ayrıca T(x) = [2 −1; 1 3]x.) (b) S(0, 0) = (1, 0) ≠ 0 ⇒ lineer değil. Puanlama: tanım 2, (a) 5, (b) 3. {{neden:  ¦ Toplama özelliğini bileşenleri ayırarak doğrula ¦ Skaler çarpmayı ortak paranteze alarak doğrula ¦ Dönüşümü matris çarpımı biçiminde ifade et ¦ Sıfır vektörünün görüntüsünü kontrol et ¦ Lineer dönüşüm sıfır vektörünü sıfıra götürmelidir}}
> Öteleme (kaydırma) lineer değildir; afin dönüşümdür.

? klasik
T : ℝ² → ℝ³, T(x, y) = (x + y, x − y, 2x) dönüşümünün standart matrisini yazınız; çekirdeğini ve görüntüsünü bulunuz. T bire bir midir, örten midir?
= A = [1 1; 1 −1; 2 0]. ker T: x + y = 0, x − y = 0 ⇒ x = y = 0 ⇒ ker T = {0} ⇒ bire bir. Im T = span{(1, 1, 2), (1, −1, 0)}, boyut 2 < 3 ⇒ örten değil. Boyut teoremi: 0 + 2 = 2 ✓. Puanlama: matris 2, çekirdek 3, görüntü 3, sonuç 2. {{neden: Standart matrisi katsayılardan yaz ve çekirdek denklemlerini kur ¦ İki denklemi toplayıp çıkararak değişkenleri bul ¦ Yalnızca sıfır vektörü çekirdektedir ¦ Çekirdeği aşikâr olan lineer dönüşüm bire birdir ¦ Görüntü kümesi standart matrisin sütunları tarafından gerilir ¦ Görüntü boyutu değer uzayı boyutundan küçüktür ¦ Çekirdek ve görüntü boyutlarının toplamıyla tanım uzayını doğrula}}
> ℝ² → ℝ³ bir dönüşüm hiçbir zaman örten olamaz (görüntü en fazla 2 boyutlu).

? klasik
T : ℝ² → ℝ² lineer dönüşümü için T(1, 1) = (3, 1) ve T(1, −1) = (1, 5) veriliyor. (a) T(4, 2)'yi bulunuz. (b) T'nin standart matrisini bulunuz.
= (a) (4, 2) = a(1, 1) + b(1, −1) ⇒ a + b = 4, a − b = 2 ⇒ a = 3, b = 1. T(4, 2) = 3T(1, 1) + T(1, −1) = (9, 3) + (1, 5) = (10, 8). (b) e₁ = (1/2)(1, 1) + (1/2)(1, −1) ⇒ T(e₁) = (1/2)(3, 1) + (1/2)(1, 5) = (2, 3). e₂ = (1/2)(1, 1) − (1/2)(1, −1) ⇒ T(e₂) = (1/2)(3, 1) − (1/2)(1, 5) = (1, −2). A = [2 1; 3 −2]. Kontrol: A(4, 2) = (8 + 2, 12 − 4) = (10, 8) ✓. Puanlama: (a) 4, (b) 5, kontrol 1. {{neden: Hedef vektörü verilen taban vektörlerinin lineer birleşimi olarak yaz ¦ Vektör bileşenlerini eşitleyerek denklem sistemini kur ¦ Denklemleri taraf tarafa toplayıp çıkararak katsayıları bul ¦ Lineerlik özelliğini kullanarak verilen görüntüleri yerine koy ¦ İlk standart taban vektörünü verilen vektörler cinsinden yaz ¦ Lineerliği kullanarak e₁ görüntüsünü bul ¦ İkinci standart taban vektörünü verilen vektörler cinsinden yaz ¦ Lineerliği kullanarak e₂ görüntüsünü bul ¦ Standart taban görüntülerini sütunlara yazarak matrisi oluştur ¦ Matrisi verilen vektörle çarparak ilk şıkkı doğrula}}
> Lineer dönüşüm, bir tabanın görüntüleriyle tamamen belirlenir.

? klasik
ℝ²'de (a) saat yönünün tersine 90° döndürme, (b) y = x doğrusuna göre yansıma, (c) x eksenine dik izdüşüm, (d) 3 katlı ölçekleme dönüşümlerinin standart matrislerini yazınız ve her birini (2, 1) vektörüne uygulayınız.
= (a) [0 −1; 1 0]: (2, 1) ↦ (−1, 2). (b) [0 1; 1 0]: (2, 1) ↦ (1, 2). (c) [1 0; 0 0]: (2, 1) ↦ (2, 0). (d) [3 0; 0 3]: (2, 1) ↦ (6, 3). Puanlama: her şık 2,5.
> Standart matrisin sütunları e₁ ve e₂'nin görüntüleridir; görselleştirerek yazmak kolaydır.

? klasik
Türev dönüşümü D : P₃ → P₂, D(p) = p' için (a) lineer olduğunu gösteriniz, (b) çekirdeğini ve görüntüsünü bulunuz, (c) boyut teoremini doğrulayınız.
= (a) D(p + q) = (p + q)' = p' + q' = D(p) + D(q); D(cp) = cp' = cD(p). (b) ker D = {p : p' = 0} = sabit polinomlar, taban {1}, boyut 1. Im D: a₀ + a₁x + a₂x² + a₃x³ ↦ a₁ + 2a₂x + 3a₃x²; her P₂ elemanı elde edilir ⇒ Im D = P₂, boyut 3. (c) 1 + 3 = 4 = dim P₃ ✓. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Toplamın türevi kuralıyla toplama lineerliğini göster ¦ Skaler çarpımın türevi kuralıyla homojenliği göster ¦ Türevi sıfır olan polinomları belirle ¦ Genel polinomun türevini alarak katsayıların keyfi seçilebildiğini gör ¦ Her hedef polinom üretilebildiği için görüntü tüm değer uzayıdır ¦ Çekirdek ve görüntü boyutlarını toplayarak boyut teoremini doğrula}}
> D örtendir ama bire bir değildir (sabit farkı kaybolur); bu yüzden belirsiz integralde "+ C" vardır.

? klasik
T(x, y) = (2x + y, x + y) dönüşümünün tersinir olduğunu gösterip ters dönüşümü bulunuz.
= A = [2 1; 1 1], det = 1 ≠ 0 ⇒ tersinir. A⁻¹ = [1 −1; −1 2] ⇒ T⁻¹(x, y) = (x − y, −x + 2y). Kontrol: T(T⁻¹(x, y)) = (2(x − y) + (−x + 2y), (x − y) + (−x + 2y)) = (x, y) ✓. Puanlama: tersinirlik 3, ters 5, kontrol 2. {{neden: Standart matrisi yaz ve determinantını kontrol et ¦ Determinantı sıfırdan farklı kare matris tersinirdir ¦ İki çarpı iki matris ters formülünü uygula ¦ Ters matrisi vektörle çarparak ters dönüşümü yaz ¦ Bileşkenin birim dönüşümü verdiğini doğrula}}
> Ters dönüşümün matrisi ters matristir.

## orta

? coktan
T(x, y, z) = (x + 2y − z, 2x + 4y + z, 3x + 6y) için dim ker T kaçtır?
* 1
- 0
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
- [0 1; 1 0]
* [−1 0; 0 1]
- [0 −1; 1 0]
- I
> R·S = [0 −1; 1 0][0 1; 1 0]. {{neden: Bileşke matrisi için önce uygulanan dönüşümü sağa yaz}}

? coktan
y = 2x doğrusuna dik izdüşümün matrisi nedir?
- [1 2; 2 4]
- (1/5)[4 −2; −2 1]
- (1/3)[1 2; 2 4]
* (1/5)[1 2; 2 4]
- [1 0; 0 2]
> uuᵀ/(uᵀu), u = (1, 2). {{neden: Doğruya dik izdüşüm matrisi formülünü uygula}}

? coktan
T(A) = Aᵀ (M₂ₓ₂ → M₂ₓ₂) için ker T nedir?
- Simetrik matrisler
- Ters simetrik matrisler
- M₂ₓ₂
- Köşegen matrisler
* {0}
> Aᵀ = 0 ⇔ A = 0. {{neden: Transpozu sıfır olan tek matris sıfır matrisidir}}

? dy
dim V = dim W = n ise T : V → W lineer dönüşümünün bire bir olması örten olmasına denktir.
= doğru
> Boyut teoremi: dim ker = 0 ⇔ dim Im = n.

? klasik
T(x, y, z) = (x + 2y − z, 2x + 4y + z, 3x + 6y) dönüşümünün çekirdek ve görüntüsü için birer taban bulunuz; görüntüyü bir düzlem denklemiyle ifade ediniz.
= A = [1 2 −1; 2 4 1; 3 6 0]. İSBB: R₂ − 2R₁ ⇒ (0, 0, 3); R₃ − 3R₁ ⇒ (0, 0, 3) ⇒ R₃ − R₂ ⇒ 0. Öncüler 1. ve 3. sütun. ker: x₃ = 0, x₁ = −2x₂ ⇒ ker T = span{(−2, 1, 0)}. Im T = span{(1, 2, 3), (−1, 1, 0)}. Normal (1, 2, 3) × (−1, 1, 0) = (−3, −3, 3) ∥ (1, 1, −1) ⇒ Im T: x + y − z = 0. Kontrol: (−1, 1, 0): −1 + 1 − 0 = 0 ✓. Puanlama: çekirdek 4, görüntü 4, düzlem 2. {{neden: Dönüşüm katsayılarından standart matrisi oluştur ¦ İkinci satırın ilk elemanını sıfırla ¦ Üçüncü satırın ilk elemanını sıfırla ¦  ¦ Üçüncü satırı ikinci satırla sadeleştir ¦ İndirgenmiş satırlardan çekirdek denklemlerini yaz ¦ Serbest x₂ değişkenine göre çekirdek tabanını yaz ¦ Düzlem normalini taban vektörlerinin vektörel çarpımıyla bul ¦ Orijinden geçen düzlemin denklemini normal vektörle yaz ¦ Taban vektörünün düzlem denklemini sağladığını doğrula}}
> Boyut teoremi: 1 + 2 = 3.

? klasik
T : P₂ → ℝ², T(p) = (p(0), p(1)) dönüşümünün lineer olduğunu gösteriniz; çekirdeğini, görüntüsünü bulunuz ve boyut teoremini doğrulayınız.
= Lineer: (p + q)(0) = p(0) + q(0), (cp)(0) = cp(0); aynı şekilde x = 1'de. p = a + bx + cx²: T(p) = (a, a + b + c). ker: a = 0, b + c = 0 ⇒ p = c(x² − x) ⇒ ker T = span{x² − x}, boyut 1. Im: (a, a + b + c) her (s, t)'yi alır (a = s, b = t − s, c = 0) ⇒ Im T = ℝ², boyut 2. 1 + 2 = 3 = dim P₂ ✓. Puanlama: lineerlik 2, çekirdek 4, görüntü 3, teorem 1. {{neden: Polinom toplama ve skaler çarpma tanımını sıfır noktasında uygula ¦  ¦ Genel polinomun görüntüsünü sıfıra eşitle ¦ Koşulları genel polinomda yerine koy ¦ Çekirdeği tek taban polinomuyla ifade et ¦ Her hedef ikili için uygun polinom katsayıları seç ¦ Tüm değer uzayı elde edildiği için dönüşüm örtendir ¦ Çekirdek ve görüntü boyutlarıyla boyut teoremini doğrula}}
> Çekirdek, hem 0'da hem 1'de sıfır olan polinomlardır: x(x − 1)'in katları.

? klasik
R(θ) döndürme ve S (y = x'e göre yansıma) için (a) R(90°)S ve SR(90°) matrislerini hesaplayıp geometrik anlamlarını yazınız. (b) Bileşkede sıranın neden önemli olduğunu açıklayınız.
= R = [0 −1; 1 0], S = [0 1; 1 0]. (a) RS (önce S, sonra R) = [−1 0; 0 1]: y eksenine göre yansıma. SR (önce R, sonra S) = [1 0; 0 −1]: x eksenine göre yansıma. (b) Bileşke matris çarpımına karşılık gelir ve matris çarpımı değişmeli değildir; (1, 0) örneği: S sonra R: (1, 0) → (0, 1) → (−1, 0); R sonra S: (1, 0) → (0, 1) → (1, 0). Puanlama: (a) 6, (b) 4.
> T₂ ∘ T₁'in matrisi A₂A₁'dir: önce uygulanan sağdadır.

? klasik
u = (1, 2) doğrultusundaki doğruya dik izdüşüm P'nin matrisini bulunuz. (a) P(3, 1)'i hesaplayınız. (b) P² = P olduğunu gösteriniz ve geometrik anlamını yazınız. (c) ker P ve Im P'yi bulunuz.
= P = uuᵀ/(uᵀu) = (1/5)[1 2; 2 4]. (a) P(3, 1) = (1/5)(3 + 2, 6 + 4) = (1, 2). (b) P² = (1/25)[1 + 4  2 + 8; 2 + 8  4 + 16] = (1/25)[5 10; 10 20] = P. İzdüşüm alınmış vektörün yeniden izdüşümü değişmez. (c) Im P = span{(1, 2)} (doğru), ker P = span{(−2, 1)} (dik doğru). Puanlama: matris 2, (a) 2, (b) 3, (c) 3. {{neden: Doğruya dik izdüşüm matrisi formülünü uygula ¦ İzdüşüm matrisini verilen vektörle çarp ¦ Matrisi kendisiyle çarparak idempotent özelliğini doğrula}}
> İzdüşüm matrisleri idempotenttir ve rankları izdüşüm yapılan uzayın boyutudur.

? klasik
T : M₂ₓ₂ → ℝ, T(A) = tr A dönüşümünün lineer olduğunu gösteriniz. Çekirdeğinin boyutunu ve bir tabanını bulunuz.
= tr(A + B) = tr A + tr B, tr(cA) = c tr A ⇒ lineer. Im T = ℝ (tr [t 0; 0 0] = t) ⇒ boyut 1. Boyut teoremi: dim ker T = 4 − 1 = 3. ker T = {[a b; c −a]}: taban {[1 0; 0 −1], [0 1; 0 0], [0 0; 1 0]}. Puanlama: lineerlik 3, boyut 3, taban 4. {{neden: Köşegen toplamının toplama ve skaler çarpma özelliğini kullan ¦ Her iki lineerlik koşulu sağlandı ¦ Her reel sayı için izi o sayı olan matris göster ¦ İzi sıfır olan matrisleri serbest parametrelere ayırarak taban yaz}}
> det fonksiyonu ise lineer değildir: det(2I) = 4 ≠ 2 det I.

## zor

? coktan
dim V = 6, T : V → W ve dim Im T = 4 ise dim ker T kaçtır?
* 2
- 4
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
- −1 veya 1
* 0 veya 1
- Yalnızca 0
- Herhangi bir sayı
> Pv = λv ⇒ λ²v = λv. {{neden: Özdeğer ve özvektör tanımını yaz ¦ İki tarafa P uygula ve P² eşitliğini kullan}}

? coktan
T(p) = xp(x), P₂ → P₃ için hangisi doğrudur?
- Örtendir, bire bir değildir
- İzomorfizmdir
- Lineer değildir
* Bire birdir, örten değildir
- Çekirdeği P₂'dir
> Görüntü sabit terimi sıfır olan polinomlar.

? coktan
İki lineer dönüşüm T₁ : ℝ³ → ℝ², T₂ : ℝ² → ℝ³ için T₁ ∘ T₂ : ℝ² → ℝ² ve T₂ ∘ T₁ : ℝ³ → ℝ³ ise hangisi kesindir?
- T₁ ∘ T₂ tersinir değildir
- İkisi de tersinirdir
- İkisi de tersinir değildir
- T₂ ∘ T₁ = I
* T₂ ∘ T₁ tersinir değildir
> T₂ ∘ T₁'in rankı en fazla 2 < 3.

? dy
Lineer dönüşümün çekirdeği her zaman tanım uzayının bir alt uzayıdır.
= doğru
> T(0) = 0, toplama ve skaler çarpım korunur.

? klasik
Boyut teoremini (dim ker T + dim Im T = dim V) ifade ediniz ve kullanarak gösteriniz: (a) T : ℝ⁵ → ℝ³ hiçbir zaman bire bir değildir. (b) T : ℝ³ → ℝ⁵ hiçbir zaman örten değildir. (c) T : ℝ⁴ → ℝ⁴ bire birse örtendir.
= (a) dim Im T ≤ 3 ⇒ dim ker T ≥ 5 − 3 = 2 > 0 ⇒ bire bir değil. (b) dim Im T ≤ dim V = 3 < 5 ⇒ örten değil. (c) Bire bir ⇒ dim ker = 0 ⇒ dim Im = 4 = dim ℝ⁴ ⇒ örten. Puanlama: ifade 1, (a) 3, (b) 3, (c) 3. {{neden: Görüntü değer uzayının alt uzayı olduğundan boyutunu aşamaz ¦ Boyut teoreminden çekirdek boyutu için alt sınır bul ¦ Çekirdek boyutu sıfırdan büyük olduğu için bire bir değildir ¦ Boyut teoremi gereği görüntü boyutu tanım uzayını aşamaz ¦ Görüntü boyutu değer uzayı boyutuna ulaşamaz ¦  ¦ Bire bir dönüşümün çekirdeği yalnızca sıfırdır ¦ Boyut teoreminden görüntü boyutu değer uzayına eşit çıkar ¦ Görüntü tüm değer uzayına eşit olduğu için örtendir}}
> Sonlu boyutta "eşit boyutlu uzaylar arasında bire bir = örten" sonucu çok kullanışlıdır.

? klasik
T lineer ve {v₁, …, vₖ} kümesi için (a) {T(v₁), …, T(vₖ)} bağımsızsa {v₁, …, vₖ}'nin de bağımsız olduğunu, (b) T bire bir ve {vᵢ} bağımsızsa {T(vᵢ)}'nin bağımsız olduğunu gösteriniz.
= (a) Σcᵢvᵢ = 0 ⇒ T(Σcᵢvᵢ) = ΣcᵢT(vᵢ) = 0 ⇒ {T(vᵢ)} bağımsız olduğundan cᵢ = 0 ⇒ {vᵢ} bağımsız. (b) ΣcᵢT(vᵢ) = 0 ⇒ T(Σcᵢvᵢ) = 0 ⇒ Σcᵢvᵢ ∈ ker T = {0} ⇒ Σcᵢvᵢ = 0 ⇒ cᵢ = 0. Puanlama: (a) 5, (b) 5. {{neden: Lineer bağımsızlık tanımı gereği sıfır birleşimini kur ¦ İki tarafa T uygula ve lineerliği kullan ¦  ¦ Tüm katsayılar sıfır çıktığı için küme bağımsızdır ¦ Görüntü kümesi için sıfır lineer birleşimini kur ¦ Lineerlik özelliğiyle toplamı T içine al ¦ Çekirdek tanımını ve T bire birliğini kullan ¦ Çekirdek yalnızca sıfır vektöründen oluşur ¦ Bağımsız vᵢ kümesinde tüm katsayılar sıfır olmalıdır}}
> Bire bir dönüşümler bağımsızlığı korur; bu yüzden izomorfizmler tabanı tabana götürür.

? klasik
T : P₂ → P₃, T(p) = xp(x) dönüşümünün lineer ve bire bir olduğunu gösteriniz; görüntüsünü bulunuz. T neden örten değildir?
= T(p + q) = x(p + q) = xp + xq; T(cp) = c·xp ⇒ lineer. ker: xp(x) = 0 (sıfır polinom) ⇒ p = 0 ⇒ bire bir. a + bx + cx² ↦ ax + bx² + cx³ ⇒ Im T = span{x, x², x³}, boyut 3. dim P₃ = 4 > 3 ⇒ örten değil (ör. 1 ∉ Im T). Boyut teoremi: 0 + 3 = 3 ✓. Puanlama: lineerlik 2, bire bir 3, görüntü 3, örten değil 2. {{neden: Polinom çarpımının dağılma özelliğiyle toplama lineerliğini göster ¦ Skaler çarpma lineerliğini göster ¦ Çekirdek için görüntüyü sıfır polinoma eşitle ¦ x sıfır polinomu olmadığından p sıfır olmalıdır ¦ Çekirdek aşikâr olduğundan bire birdir, genel görüntüyü yaz ¦ Görüntü polinomlarının tabanını ve boyutunu belirle ¦ Değer uzayının boyutunu görüntü boyutuyla karşılaştır ¦ Görüntü boyutu değer uzayından küçük olduğu için örten değildir ¦ Çekirdek ve görüntü boyut toplamıyla tanım uzayını doğrula}}
> Görüntü, sabit terimi sıfır olan polinomlardır.

? klasik
P bir izdüşüm matrisi (P² = P) olsun. (a) Her v'nin v = Pv + (v − Pv) biçiminde Im P ve ker P'den birer vektörün toplamı olduğunu gösteriniz. (b) Im P ∩ ker P = {0} olduğunu gösteriniz. (c) I − P'nin de izdüşüm olduğunu gösteriniz.
= (a) Pv ∈ Im P açık; P(v − Pv) = Pv − P²v = Pv − Pv = 0 ⇒ v − Pv ∈ ker P. (b) w ∈ Im P ⇒ w = Pu ⇒ Pw = P²u = Pu = w. w ∈ ker P ⇒ Pw = 0 ⇒ w = 0. (c) (I − P)² = I − 2P + P² = I − 2P + P = I − P ✓. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Lineerliği ve P² eşitliğini kullanarak farkın görüntüsünü al ¦ Görüntüsü sıfır olan vektör çekirdeğe aittir ¦ Kesişimden bir w vektörü al ¦ Görüntü kümesi tanımını yaz ¦ İki tarafa P uygula ve P² eşitliğini kullan ¦ Çekirdek tanımını kullan ¦ Pw için elde edilen iki eşitliği birleştir ¦ Kareyi aç ve P² yerine P yaz}}
> Her izdüşüm, uzayı iki tamamlayıcı parçaya (görüntü ⊕ çekirdek) ayırır.

? klasik
T : ℝ³ → ℝ³ lineer dönüşümü T(1, 0, 0) = (1, 1, 0), T(1, 1, 0) = (0, 1, 1), T(1, 1, 1) = (1, 0, 1) ile veriliyor. T'nin standart matrisini bulunuz ve T(2, 3, 4)'ü hesaplayınız.
= e₁ = (1, 0, 0) ⇒ T(e₁) = (1, 1, 0). e₂ = (1, 1, 0) − (1, 0, 0) ⇒ T(e₂) = (0, 1, 1) − (1, 1, 0) = (−1, 0, 1). e₃ = (1, 1, 1) − (1, 1, 0) ⇒ T(e₃) = (1, 0, 1) − (0, 1, 1) = (1, −1, 0). A = [1 −1 1; 1 0 −1; 0 1 0]. T(2, 3, 4) = (2 − 3 + 4, 2 + 0 − 4, 0 + 3 + 0) = (3, −2, 3). Puanlama: e'lerin yazımı 3, matris 4, değer 3. {{neden:  ¦ Verilen ilk değer doğrudan T(e₁) görüntüsüdür ¦ İkinci standart taban vektörünü verilen vektörlerin farkıyla yaz ¦ Lineerlik gereği karşılık gelen görüntülerin farkını al ¦ Üçüncü standart taban vektörünü verilen vektörlerin farkıyla yaz ¦ Lineerlik gereği karşılık gelen görüntülerin farkını al ¦ Standart taban görüntülerini sütunlara yazarak matrisi oluştur ¦ Standart matrisi verilen vektörle çarp}}
> Kontrol: A(1, 1, 1) = (1, 0, 1) ✓.

## kolay

? klasik
Çekirdek ve görüntü kavramlarını tanımlayınız. T(x, y) = (x − y, 2x − 2y) dönüşümü için ker T ve Im T'yi bulup geometrik olarak yorumlayınız.
= ker T = {v : T(v) = 0}; Im T = {T(v) : v ∈ V}. x − y = 0 ⇒ ker T = span{(1, 1)} (y = x doğrusu). T(x, y) = (x − y)(1, 2) ⇒ Im T = span{(1, 2)} (y = 2x doğrusu). T, ℝ²'yi bir doğruya "ezer"; y = x doğrusundaki tüm vektörler sıfıra gider. 1 + 1 = 2 ✓. Puanlama: tanımlar 2, çekirdek 3, görüntü 3, yorum 2. {{neden: Çekirdek tanımını yaz: sıfıra giden vektörler kümesi ¦ Görüntü tanımını yaz: dönüşümün aldığı tüm değerler ¦ Dönüşüm bileşenlerini sıfıra eşitle ¦ Çözüm kümesini tek vektörün gerdiği uzay olarak yaz ¦ Görüntüyü ortak çarpan parantezine al ¦ Sabit vektörün katları olarak görüntü uzayını yaz ¦ Boyut teoremiyle çekirdek ve görüntü boyutlarını topla}}
> Matrisi [1 −1; 2 −2], rankı 1.

## kolay

? klasik
Aşağıdaki fonksiyonların lineer olup olmadığını belirleyiniz; değilse karşı örnek veriniz: (a) T(x, y) = (3x, x + y), (b) T(x, y) = (x², y), (c) T(A) = det A (M₂ₓ₂ → ℝ), (d) T(A) = Aᵀ + A (M₂ₓ₂ → M₂ₓ₂).
= (a) Lineer: [3 0; 1 1] matrisiyle çarpım. (b) Değil: T(2·(1, 0)) = (4, 0) ≠ 2T(1, 0) = (2, 0). (c) Değil: det(2I) = 4 ≠ 2·det I = 2. (d) Lineer: (A + B)ᵀ + (A + B) = (Aᵀ + A) + (Bᵀ + B), (cA)ᵀ + cA = c(Aᵀ + A). Puanlama: her şık 2,5. {{neden: Skalerle çarpma özelliğini bozan karşı örnek ver ¦ Determinantın homojen olmadığını birim matrisle göster ¦ Transpozun toplama ve skaler çarpmaya dağıldığını kullan}}
> Karşı örnek her zaman somut sayılarla verilmelidir.

## orta

? klasik
T : ℝ³ → ℝ², T(x, y, z) = (x + y + z, x − z) dönüşümünün standart matrisini yazınız; çekirdek ve görüntüsünü bulunuz. T örten midir?
= A = [1 1 1; 1 0 −1]. ker: x + y + z = 0, x − z = 0 ⇒ x = z, y = −2z ⇒ ker T = span{(1, −2, 1)}, boyut 1. Boyut teoremi: dim Im = 3 − 1 = 2 = dim ℝ² ⇒ Im T = ℝ², T örtendir (bire bir değildir). Kontrol: A(1, −2, 1) = (1 − 2 + 1, 1 − 1) = (0, 0) ✓. Puanlama: matris 2, çekirdek 4, görüntü ve örtenlik 3, kontrol 1. {{neden: Katsayıları satırlara yazıp çekirdek denklemlerini kur ¦ İkinci denklemden x'i bulup ilkinde yerine koy ¦ Serbest değişken z cinsinden çekirdek tabanını yaz ¦ Tanım uzayı boyutundan çekirdek boyutunu çıkar ¦ Görüntü boyutu hedef uzayla eşit olduğundan örtenliği çıkar ¦ Taban vektörünün sıfıra gittiğini matris çarpımıyla doğrula}}
> ℝ³ → ℝ² dönüşüm örten olabilir ama bire bir olamaz.

## zor

? klasik
V = ℝ³ ve T(v) = a × v (a = (1, 2, 3) sabit, × vektörel çarpım) dönüşümünün lineer olduğunu gösteriniz. Standart matrisini, çekirdeğini ve rankını bulunuz.
= Vektörel çarpım her argümanda lineerdir: a × (u + v) = a × u + a × v, a × (cv) = c(a × v). T(e₁) = a × e₁ = (0, 3, −2), T(e₂) = (−3, 0, 1), T(e₃) = (2, −1, 0) ⇒ A = [0 −3 2; 3 0 −1; −2 1 0] (ters simetrik). ker T = {v : a × v = 0} = a'ya paralel vektörler = span{(1, 2, 3)}, boyut 1 ⇒ rank 2. Kontrol: A(1, 2, 3) = (−6 + 6, 3 − 3, −2 + 2) = 0 ✓. Puanlama: lineerlik 2, matris 4, çekirdek 3, rank 1. {{neden:  ¦ Standart taban vektörlerinin görüntülerini vektörel çarpımla bul ¦ Görüntüleri sütunlara yazıp a'ya paralel vektörlerden çekirdeği bul ¦ Boyut teoreminden rankı bulup çekirdek vektörünü doğrula}}
> Ters simetrik 3 × 3 matrisler tam olarak bu "vektörel çarpım" dönüşümleridir; det = 0 olması 3 × 3 ters simetrik matrislerin tekil olmasıyla uyumludur.
