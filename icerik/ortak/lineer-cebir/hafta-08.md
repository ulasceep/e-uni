# 8. Hafta: Taban ve Boyut

## kolay

? coktan
P₃'ün (derecesi en fazla 3 olan polinomlar) boyutu kaçtır?
* 4
- 3
- 2
- 6
- Sonsuz
> Taban {1, x, x², x³}.

? coktan
M₂ₓ₃ (2 × 3 matrisler) uzayının boyutu kaçtır?
- 5
* 6
- 3
- 2
- 9
> mn = 6. {{neden: Satır ve sütun sayısını çarp}}

? coktan
Bir kümenin taban olması için gereken iki koşul nedir?
- Sıfır içermesi ve sonlu olması
- Ortogonal olması ve birim uzunlukta olması
* Lineer bağımsız olması ve uzayı germesi
- Uzayı germesi ve sıfır içermesi
- Bağımlı olması ve uzayı germesi
> Taban = bağımsız geren küme.

? coktan
B = {(2, 1), (1, 3)} tabanına göre (7, 11) vektörünün koordinatları nedir?
- (7, 11)
- (3, 2)
- (1, 4)
* (2, 3)
- (4, 1)
> 2(2, 1) + 3(1, 3) = (7, 11). {{neden: Koordinatları taban vektörleriyle çarpıp topla}}

? coktan
dim V = 4 ise V'de 3 vektörlü bir küme için ne kesindir?
- Bağımlıdır
- Bağımsızdır
- Tabandır
- V'yi gerer
* V'yi geremez
> Boyuttan az vektör germeye yetmez.

? dy
Bir vektör uzayının tüm tabanları aynı sayıda vektör içerir.
= doğru
> Bu sayı boyuttur.

? klasik
B = {(1, 1, 0), (0, 1, 1), (1, 0, 1)} kümesinin ℝ³'ün tabanı olduğunu gösteriniz ve v = (3, 5, 4)'ün B'ye göre koordinat vektörünü bulunuz.
= det [1 0 1; 1 1 0; 0 1 1] (sütunlar) = 1(1 − 0) − 0 + 1(1 − 0) = 2 ≠ 0 ⇒ 3 bağımsız vektör ℝ³'te ⇒ taban. c₁(1, 1, 0) + c₂(0, 1, 1) + c₃(1, 0, 1) = (3, 5, 4): c₁ + c₃ = 3, c₁ + c₂ = 5, c₂ + c₃ = 4. Toplam: 2(c₁ + c₂ + c₃) = 12 ⇒ toplam 6 ⇒ c₃ = 1, c₁ = 2, c₂ = 3. [v]_B = (2, 3, 1). Kontrol: (2 + 1, 2 + 3, 3 + 1) = (3, 5, 4) ✓. Puanlama: taban 4, koordinatlar 5, kontrol 1. {{neden: Vektörleri sütun yapıp ilk satıra göre aç ¦ Determinant sıfırdan farklı olduğundan vektörler bağımsız ¦ Boyut kadar bağımsız vektör taban oluşturur ¦ Koordinat denklemini bileşenlere ayır ¦ Üç denklemi taraf tarafa topla ¦ İki tarafı ikiye böl ¦ Her denklemi toplamdan çıkararak katsayıları bul ¦ Katsayıları sıralı koordinat vektörü olarak yaz ¦ Bileşenleri toplayarak sonucu doğrula}}
> n boyutlu uzayda n vektör için bağımsızlık tek başına taban olmaya yeter.

? klasik
W = {(x, y, z, w) ∈ ℝ⁴ : x + y + z + w = 0} alt uzayının bir tabanını ve boyutunu bulunuz.
= x = −y − z − w; serbest y, z, w. (x, y, z, w) = y(−1, 1, 0, 0) + z(−1, 0, 1, 0) + w(−1, 0, 0, 1). Bu üç vektör W'yi gerer ve bağımsızdır (2., 3., 4. bileşenlerde birim desen) ⇒ taban; dim W = 3. Puanlama: çözüm 4, taban 4, boyut 2. {{neden: x'i çekip genel vektörü serbest parametrelere ayır ¦ Tabandaki vektör sayısı boyutu verir}}
> ℝ⁴'te tek bir (sıfır olmayan) lineer denklem boyutu 1 düşürür: 4 − 1 = 3.

? klasik
P₂'de B = {1, 1 + x, 1 + x + x²} kümesinin taban olduğunu gösteriniz ve p(x) = 2 + 3x + 5x²'nin B'ye göre koordinatlarını bulunuz.
= Katsayı sütunları (1, 0, 0), (1, 1, 0), (1, 1, 1): üst üçgen, det = 1 ≠ 0 ⇒ bağımsız; dim P₂ = 3 ⇒ taban. a + b(1 + x) + c(1 + x + x²) = 2 + 3x + 5x² ⇒ x²: c = 5; x: b + c = 3 ⇒ b = −2; sabit: a + b + c = 2 ⇒ a = −1. [p]_B = (−1, −2, 5). Kontrol: −1 − 2 − 2x + 5 + 5x + 5x² = 2 + 3x + 5x² ✓. Puanlama: taban 4, koordinatlar 5, kontrol 1. {{neden: Üst üçgen matrisin köşegen çarpımından determinantı al ¦ Determinant sıfırdan farklı olduğundan polinomlar bağımsız ¦ Boyut kadar bağımsız eleman taban oluşturur ¦ Polinomu taban elemanlarının lineer birleşimine eşitle ¦ x² katsayılarını eşitle ¦ x katsayılarını eşitle ¦ c değerini yerine koyup b'yi bul ¦ Sabit terimleri eşitle ¦ b ve c'yi yerine koyup a'yı bul ¦ Katsayıları koordinat vektörü olarak sırala ¦ Birleşimi açarak polinomu doğrula}}
> Üçgen yapılı tabanlarda koordinatlar geri yerine koymayla hızlıca bulunur.

? klasik
Aşağıdaki uzayların boyutlarını ve birer tabanını yazınız: (a) 2 × 2 simetrik matrisler, (b) 2 × 2 köşegen matrisler, (c) 3 × 3 üst üçgen matrisler.
= (a) [a b; b c] = a[1 0; 0 0] + b[0 1; 1 0] + c[0 0; 0 1] ⇒ boyut 3. (b) [a 0; 0 d] = a[1 0; 0 0] + d[0 0; 0 1] ⇒ boyut 2. (c) Köşegen ve üstündeki 6 eleman serbest: taban E₁₁, E₁₂, E₁₃, E₂₂, E₂₃, E₃₃ ⇒ boyut 6. Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Genel simetrik matrisi serbest parametrelere ayır ¦ Bağımsız taban matrislerini say ¦ Genel köşegen matrisi serbest parametrelere ayır ¦ Bağımsız taban matrislerini say ¦ Her serbest konum için standart birim matrisi al ¦ Tabandaki matris sayısını yaz}}
> Boyut = serbest seçilebilen eleman sayısı.

? klasik
Taban tanımını yazıp "tek gösterim teoremini" ispatlayınız: B = {v₁, …, vₙ} taban ise her v ∈ V tek bir şekilde vᵢ'lerin lineer birleşimi olarak yazılır.
= Taban: bağımsız ve geren küme. Varlık: B gerdiği için v = Σcᵢvᵢ biçiminde yazılabilir. Teklik: v = Σcᵢvᵢ = Σdᵢvᵢ ⇒ Σ(cᵢ − dᵢ)vᵢ = 0. Bağımsızlıktan cᵢ − dᵢ = 0 ⇒ cᵢ = dᵢ. Puanlama: tanım 2, varlık 3, teklik 5. {{neden:  ¦ Aynı vektör için iki farklı gösterim varsay ¦ İki gösterimi birbirinden çıkar ¦ Taban bağımsız olduğundan her katsayı sıfırdır ¦ Katsayıların eşitliğinden gösterim tektir}}
> Koordinat vektörünün iyi tanımlı olması bu teoreme dayanır.

? klasik
dim V = n olsun. Aşağıdaki ifadelerin doğru/yanlış olduğunu gerekçelendiriniz: (a) n + 1 vektörlü her küme bağımlıdır. (b) n − 1 vektörlü bir küme V'yi gerebilir. (c) V'yi geren n vektör bir tabandır. (d) V'de n bağımsız vektör V'yi gerer.
= (a) Doğru: bir tabandan fazla vektör bağımsız olamaz. (b) Yanlış: geren küme en az n vektör içermeli. (c) Doğru: geren kümeden taban seçilebilir; taban n vektör içereceğinden hiçbir vektör atılamaz ⇒ kümenin kendisi tabandır. (d) Doğru: bağımsız küme tabana genişletilebilir; taban n vektörlü olduğundan genişletmeye gerek kalmaz ⇒ gerer. Puanlama: her şık 2,5.
> "Tam n vektör: bağımsızlık ⇔ germe" en kullanışlı sonuçtur.

## orta

? coktan
{(x, y, z) : x − 2y + z = 0} düzleminin boyutu kaçtır?
* 2
- 1
- 3
- 0
- 4
> Tek denklem, 3 − 1 = 2.

? coktan
{p ∈ P₃ : p(1) = 0} alt uzayının boyutu kaçtır?
- 2
* 3
- 4
- 1
- 0
> Tek lineer koşul: 4 − 1.

? coktan
{(1, 1, 0), (1, 0, 1)} kümesini ℝ³'ün tabanına genişletmek için hangi vektör eklenebilir?
- (2, 1, 1)
- (0, 1, −1)
* (0, 0, 1)
- (3, 2, 1)
- (1, 1, 0)
> Diğerleri ilk iki vektörün birleşimidir; (0, 0, 1) ile det = −1.

? coktan
A 3 × 5 bir matris ve Ax = 0'ın çözümünde 2 serbest değişken varsa N(A)'nın boyutu kaçtır?
- 3
- 5
- 1
* 2
- 0
> Boyut = serbest değişken sayısı.

? coktan
dim V = 5 ve W ⊆ V, dim W = 5 ise ne söylenir?
- W ⊊ V
- W = {0}
- dim(V/W) = 5
- W bağımlıdır
* W = V
> Aynı boyutlu alt uzay tüm uzaydır.

? dy
ℝ³'ün her alt uzayının boyutu 0, 1, 2 veya 3'tür.
= doğru
> Orijin, doğru, düzlem, ℝ³.

? klasik
v₁ = (1, 2, 0, 1), v₂ = (2, 4, 1, 3), v₃ = (3, 6, 1, 4), v₄ = (1, 2, 1, 2) vektörlerinin gerdiği alt uzayın bir tabanını ve boyutunu bulunuz. Atılan vektörleri tabandakiler cinsinden yazınız.
= Sütun matrisinin İSBB'si (sütunlar v₁…v₄): [1 0 1 −1; 0 1 1 1; 0 0 0 0; 0 0 0 0]. Öncüler 1. ve 2. sütun ⇒ taban {v₁, v₂}, boyut 2. Bağıntılar: v₃ = v₁ + v₂, v₄ = −v₁ + v₂. Kontrol: (1 + 2, 2 + 4, 0 + 1, 1 + 3) = (3, 6, 1, 4) ✓; (−1 + 2, −2 + 4, 0 + 1, −1 + 3) = (1, 2, 1, 2) ✓. Puanlama: İSBB 4, taban/boyut 3, bağıntılar 3. {{neden: Vektörleri sütun yapıp indirgenmiş basamak biçimine getir ¦  ¦ Öncü sütunları taban al; diğerlerini İSBB'den oku ¦ v₃ bağıntısını bileşenlerle doğrula ¦ v₄ bağıntısını bileşenlerle doğrula}}
> Öncü sütunlara karşılık gelen özgün vektörler seçilir, İSBB'deki sütunlar değil.

? klasik
A = [1 2 −1 3; 2 4 1 0] için N(A) = {x : Ax = 0} sıfır uzayının bir tabanını ve boyutunu bulunuz.
= R₂ − 2R₁ ⇒ [0 0 3 −6] ⇒ x₃ = 2x₄. R₁: x₁ = −2x₂ + x₃ − 3x₄ = −2x₂ − x₄. Serbest x₂ = s, x₄ = t: x = s(−2, 1, 0, 0) + t(−1, 0, 2, 1). Taban {(−2, 1, 0, 0), (−1, 0, 2, 1)}, boyut 2. Kontrol: A(−1, 0, 2, 1) = (−1 − 2 + 3, −2 + 2 + 0) = (0, 0) ✓. Puanlama: eliminasyon 3, taban 5, kontrol 2. {{neden: İkinci satırın ilk elemanını sıfırla ¦ Satır işlemi sonrası yeni ikinci satır ¦ İkinci satır denkleminden x₃'ü çek ¦ İlk satırda x₃'ü yerine koyup x₁'i bul ¦ Serbest değişkenleri parametre yapıp vektörlere ayır ¦ Parametre vektörlerini taban al ve A ile çarp}}
> dim N(A) = sütun sayısı − öncü sayısı = 4 − 2.

? klasik
P₃'te W = {p : p(1) = 0} alt uzayının boyutunu bulunuz ve {x − 1, x² − 1, x³ − 1} kümesinin W'nin tabanı olduğunu gösteriniz.
= p = a₀ + a₁x + a₂x² + a₃x³, p(1) = a₀ + a₁ + a₂ + a₃ = 0: bir lineer koşul ⇒ dim W = 4 − 1 = 3. Üç polinom W'dedir (x = 1'de sıfır). Bağımsızlık: a(x − 1) + b(x² − 1) + c(x³ − 1) = 0 ⇒ x³: c = 0, x²: b = 0, x: a = 0 ⇒ bağımsız. dim W = 3 ve 3 bağımsız eleman ⇒ taban. Puanlama: boyut 3, üyelik 2, bağımsızlık 3, sonuç 2. {{neden: Polinom koşulunu katsayılar cinsinden yaz ¦ Uzayın boyutundan bağımsız koşul sayısını çıkar ¦  ¦ Lineer bağımsızlık denklemini kur ¦ Polinom derecelerine göre katsayıları sıfıra eşitle ¦ Tüm katsayılar sıfır olduğundan bağımsızdır ¦  ¦ Boyut kadar bağımsız eleman taban oluşturur}}
> Her p ∈ W, (x − 1) çarpanını içerir; taban bunu yansıtır.

? klasik
{(1, 1, 0), (1, 0, 1)} kümesini ℝ³'ün bir tabanına genişletiniz ve neden eklenen vektörün işe yaradığını gösteriniz. (1, 2, −1) vektörü neden uygun değildir?
= Aday (0, 0, 1): det [1 1 0; 1 0 0; 0 1 1] (sütunlar) = 1(0 − 0) − 1(1 − 0) + 0 = −1 ≠ 0 ⇒ taban. (1, 2, −1) = 2(1, 1, 0) − (1, 0, 1) ⇒ span içinde, eklenirse küme bağımlı olur. Puanlama: genişletme 5, gerekçe 2, uygun olmayan vektör 3. {{neden: Standart vektör ekleyip determinantı ilk satırdan aç ¦ Determinant sıfırdan farklı olduğundan taban oluşturur ¦ Verilen vektörü ilk ikisinin birleşimi olarak yaz ¦ }}
> Eklenecek vektör mevcut span'ın dışında olmalıdır (7. haftadaki teorem).

? klasik
ℝ³'te U = {(x, y, z) : x + y + z = 0} ve W = span{(1, 1, 1), (1, 0, 0)} alt uzayları veriliyor. dim U, dim W ve dim(U ∩ W)'yu bulunuz.
= U: tek denklem ⇒ dim 2. W: (1, 1, 1) ve (1, 0, 0) paralel değil ⇒ dim 2. U ∩ W: a(1, 1, 1) + b(1, 0, 0) = (a + b, a, a), U'da olması için 3a + b = 0 ⇒ b = −3a ⇒ (−2a, a, a) = a(−2, 1, 1) ⇒ dim(U ∩ W) = 1. (Kontrol: dim(U + W) = 2 + 2 − 1 = 3 = ℝ³.) Puanlama: dim U 2, dim W 2, kesişim 6. {{neden:  ¦ Tek homojen denklem boyutu bir azaltır ¦ W'nin genel vektörünü U denkleminde yerine koy ¦ b'yi a cinsinden çek ¦ b'yi genel vektörde yerine koyup a parantezine al ¦ Kesişim tek vektörle gerildiğinden boyut birdir ¦ Boyut formülüyle sonucu doğrula}}
> İki farklı düzlemin kesişimi bir doğrudur.

## zor

? coktan
U, W ⊆ ℝ⁵, dim U = 3, dim W = 4 ise dim(U ∩ W) en az kaçtır?
* 2
- 0
- 1
- 3
- 4
> dim(U + W) ≤ 5 ⇒ 3 + 4 − dim(U ∩ W) ≤ 5. {{neden: Toplam alt uzay ℝ⁵ içinde olduğundan boyutu sınırlı ¦ Boyut formülünü eşitsizlikte yerine yaz}}

? coktan
n × n tersinir bir matrisin sütunları için hangisi doğrudur?
- ℝⁿ'in bir alt uzayını gerer ama tabanı değildir
* ℝⁿ'in bir tabanıdır
- Bağımlıdır
- Ortonormaldir
- n − 1 boyutlu uzayı gerer
> Tersinir ⇔ sütunlar bağımsız ve gerer.

? coktan
Tüm polinomların uzayı P için hangisi doğrudur?
- dim P = 1
- dim P = n
* P sonsuz boyutludur
- P'nin tabanı yoktur
- P, ℝ³'e eşittir
> {1, x, x², …} sonlu olmayan bir tabandır.

? coktan
n × n simetrik matrislerin uzayının boyutu nedir?
- n²
- n(n − 1)/2
- 2n
* n(n + 1)/2
- n
> Köşegen ve üstü serbest.

? coktan
B = {1, 1 + x, 1 + x + x²} tabanına göre koordinatları (1, 1, 1) olan polinom hangisidir?
- 1 + x + x²
- 1 + 2x + 3x²
- 3 + x + x²
- 2 + 2x + x²
* 3 + 2x + x²
> 1 + (1 + x) + (1 + x + x²).

? dy
ℝ⁴'te 4 vektörden oluşan bağımsız bir küme ℝ⁴'ün tabanıdır.
= doğru
> Tam boyut kadar bağımsız vektör tabandır.

? klasik
U ve W, V'nin sonlu boyutlu alt uzayları olmak üzere dim(U + W) = dim U + dim W − dim(U ∩ W) formülünü kullanarak: ℝ⁵'te dim U = 3, dim W = 4 ise dim(U ∩ W) için alt ve üst sınır bulunuz; her sınıra ulaşan durumu yorumlayınız.
= U + W ⊆ ℝ⁵ ⇒ dim(U + W) ≤ 5 ⇒ dim(U ∩ W) ≥ 3 + 4 − 5 = 2. Ayrıca U ∩ W ⊆ U ⇒ dim(U ∩ W) ≤ 3. Yani 2 ≤ dim(U ∩ W) ≤ 3. Alt sınır 2: U + W = ℝ⁵ (alt uzaylar "genel konumda"). Üst sınır 3: U ⊆ W (U ∩ W = U). Puanlama: alt sınır 5, üst sınır 3, yorum 2. {{neden: İki alt uzayın toplamı yine ℝ⁵ içindedir ¦ Alt uzay boyutu kapsayan uzayın boyutunu aşamaz ¦ Boyut formülünü yazıp kesişim boyutunu çek ¦ Kesişim her iki alt uzayın alt kümesidir ¦ Kesişim boyutu U'nun boyutunu aşamaz ¦ Eşitlik durumunda U tamamen W içindedir}}
> Bu formül, kümelerdeki |A ∪ B| = |A| + |B| − |A ∩ B| formülünün lineer cebirdeki karşılığıdır.

? klasik
n × n simetrik matrislerin boyutunun n(n + 1)/2, ters simetrik matrislerin boyutunun n(n − 1)/2 olduğunu gösteriniz. Bu iki boyutun toplamını yorumlayınız.
= Simetrik: aᵢⱼ = aⱼᵢ ⇒ köşegen (n) ve üstündeki (n(n − 1)/2) elemanlar serbest ⇒ n + n(n − 1)/2 = n(n + 1)/2. Ters simetrik: köşegen 0, yalnızca üstündeki elemanlar serbest ⇒ n(n − 1)/2. Toplam n² = dim Mₙₓₙ: her matris tek bir şekilde simetrik + ters simetrik olarak yazılır (2. hafta), iki alt uzayın kesişimi {0} ve toplamı Mₙₓₙ'dir. Puanlama: simetrik 4, ters simetrik 3, yorum 3. {{neden: Simetrik matris tanımını yaz ¦ Üst üçgen seçilince alt üçgen simetriden belirlenir ¦ Serbest eleman sayılarını toplayıp payda eşitle}}
> Kesişim {0} olduğunda toplamın boyutu boyutların toplamıdır (doğrudan toplam).

? klasik
Bağımsız bir kümenin her zaman bir tabana genişletilebileceğini ve geren bir kümeden her zaman bir taban seçilebileceğini (sonlu boyutlu V için) açıklayınız; her birinde kullanılan önceki teoremleri belirtiniz.
= Genişletme: S bağımsız ve V'yi germiyorsa, span S dışında bir v vardır; S ∪ {v} bağımsızdır (7. hafta teoremi). Bu işlem en fazla dim V adımda durur (ℝⁿ'de n'den fazla bağımsız vektör olmaz) ve son küme gerer ⇒ taban. İndirgeme: S geriyor ve bağımlıysa bir vektör diğerlerinin birleşimidir; onu atmak span'ı değiştirmez. Bağımsız olana kadar tekrarla ⇒ taban. Puanlama: genişletme 5, indirgeme 5.
> İki işlem de sonunda aynı sayıda vektöre ulaşır: dim V.

? klasik
V = {f(x) = a cos x + b sin x + c : a, b, c ∈ ℝ} uzayının boyutunu bulunuz. Sonra B = {1, cos x, sin x} tabanına göre f(x) = 2 cos²(x/2) − 3 sin x fonksiyonunun koordinatlarını bulunuz.
= {1, cos x, sin x} V'yi gerer. Bağımsızlık: a cos x + b sin x + c = 0 her x için ⇒ x = 0: a + c = 0; x = π: −a + c = 0 ⇒ a = c = 0; x = π/2: b = 0 ⇒ bağımsız ⇒ dim V = 3. 2 cos²(x/2) = 1 + cos x ⇒ f = 1 + cos x − 3 sin x ⇒ [f]_B = (1, 1, −3). Puanlama: boyut 5, koordinatlar 5. {{neden: Lineer bağımsızlık tanımı gereği sıfır birleşimini yaz ¦ Özel değer seçerek katsayılar arasında denklem kur ¦ Başka bir özel değerle ikinci denklemi elde et ¦ İki denklemi toplayıp çıkararak a ve c katsayılarını bul ¦ Kalan katsayıyı bulmak için yeni değer koy ¦ Tüm katsayılar sıfır çıktığı için bağımsız ¦ Taban elemanlarının sayısı uzayın boyutunu verir ¦ Yarım açı trigonometrik özdeşliğini uygula ¦ Özdeşliği fonksiyonda yerine yazarak taban cinsinden ifade et ¦ Taban vektörlerinin katsayılarını sırayla koordinat vektörüne yaz}}
> Fonksiyon uzaylarında bağımsızlık, uygun noktalarda değer vererek gösterilebilir.

? klasik
A m × n matris, rankı (öncü sayısı) r olsun. (a) N(A)'nın boyutunun n − r olduğunu açıklayınız. (b) 5 × 7'lik bir matrisin sıfır uzayının boyutu en az kaçtır? (c) Ax = 0'ın yalnızca aşikâr çözümü olan 7 × 5 matris var mıdır?
= (a) İSBB'de r öncü değişken ve n − r serbest değişken var; her serbest değişkene 1, diğerlerine 0 verilerek elde edilen n − r çözüm bağımsızdır ve N(A)'yı gerer ⇒ dim N(A) = n − r. (b) r ≤ 5 ⇒ dim N(A) ≥ 7 − 5 = 2. (c) Evet: r = 5 (her sütunda öncü) olabilir; örneğin üst 5 × 5'i I₅, alttaki 2 satırı 0 olan matris ⇒ dim N(A) = 0. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Sıfır uzayının boyutu serbest değişken sayısına eşittir ¦ Rank satır sayısını aşamaz ¦ Rank sınırını sıfır uzayı boyut formülünde kullan ¦ Serbest değişken kalmadığı için sıfır uzayı boyutu sıfırdır}}
> Bu, gelecek haftanın rank–sıfırlık teoreminin özüdür.

## kolay

? klasik
Koordinat vektörü kavramını açıklayınız. ℝ²'de B = {(1, 1), (1, −1)} tabanına göre (a) (4, 2)'nin koordinatlarını, (b) koordinatları (3, −1) olan vektörü bulunuz.
= Koordinat vektörü: sıralı B tabanına göre v = c₁v₁ + c₂v₂ ise [v]_B = (c₁, c₂). (a) c₁ + c₂ = 4, c₁ − c₂ = 2 ⇒ c₁ = 3, c₂ = 1 ⇒ [(4, 2)]_B = (3, 1). (b) 3(1, 1) − (1, −1) = (2, 4). Puanlama: tanım 2, (a) 5, (b) 3. {{neden:  ¦ Vektörü taban elemanlarının lineer birleşimine eşitle ¦ İki bilinmeyenli denklem sistemini taraf tarafa toplayarak çöz ¦ Bulunan katsayıları sırayla koordinat vektörü olarak yaz ¦ Koordinatları karşılık gelen taban vektörleriyle çarpıp topla}}
> Aynı vektörün koordinatları tabana göre değişir; taban değiştirme 11. haftada işlenecek.

## kolay

? klasik
Boyut kavramını tanımlayınız. ℝ³'te (a) orijinden geçen bir doğrunun, (b) orijinden geçen bir düzlemin, (c) {0}'ın boyutunu birer taban örneğiyle yazınız.
= Boyut: bir tabandaki vektör sayısı (tüm tabanlar için aynıdır). (a) {t(1, 2, 3)} doğrusu: taban {(1, 2, 3)}, boyut 1. (b) x − y + z = 0 düzlemi: taban {(1, 1, 0), (0, 1, 1)}, boyut 2. (c) {0}: taban boş küme, boyut 0. Puanlama: tanım 2, her şık 2,67.
> {0}'ın tabanı boş kümedir; sıfır vektörü hiçbir zaman bir tabanda yer almaz.

## orta

? klasik
2 × 2 matrislerde B = {[1 0; 0 0], [1 1; 0 0], [1 1; 1 0], [1 1; 1 1]} kümesinin M₂ₓ₂'nin tabanı olduğunu gösteriniz ve A = [3 5; 2 4]'ün koordinatlarını bulunuz.
= Matrisleri (a₁₁, a₁₂, a₂₁, a₂₂) vektörleri olarak yaz: (1, 0, 0, 0), (1, 1, 0, 0), (1, 1, 1, 0), (1, 1, 1, 1): üçgen yapı, det = 1 ⇒ bağımsız, dim M₂ₓ₂ = 4 ⇒ taban. c₁B₁ + c₂B₂ + c₃B₃ + c₄B₄ = A: a₂₂: c₄ = 4; a₂₁: c₃ + c₄ = 2 ⇒ c₃ = −2; a₁₂: c₂ + c₃ + c₄ = 5 ⇒ c₂ = 3; a₁₁: c₁ + c₂ + c₃ + c₄ = 3 ⇒ c₁ = −2. [A]_B = (−2, 3, −2, 4). Puanlama: taban 4, koordinatlar 5, kontrol 1. {{neden: Üçgen matrisin determinantı köşegen elemanlarının çarpımıdır ¦ Determinant sıfırdan farklı olduğu için vektörler bağımsız ¦ Uzayın boyutu kadar bağımsız vektör taban oluşturur ¦ Matrislerin sağ alt bileşenlerini birbirine eşitle ¦ Sol alt bileşenleri birbirine eşitle ¦ Bulunan c₄ değerini denklemde yerine koy ¦ Sağ üst bileşenleri birbirine eşitle ¦ Önceki katsayıları yerine koyarak c₂ değerini çek ¦ Sol üst bileşenleri birbirine eşitle ¦ Diğer katsayıları yerine koyarak c₁ değerini çek ¦ Bulunan katsayıları sırayla koordinat vektörüne yaz}}
> Kontrol: −2 + 3 − 2 + 4 = 3 ✓ (sol üst eleman).

## zor

? klasik
V sonlu boyutlu ve W ⊆ V alt uzay olsun. dim W = dim V ise W = V olduğunu ispatlayınız. Bu sonuç sonsuz boyutlu uzaylarda neden geçerli değildir? (İpucu: P ve xP = {xp(x)}.)
= dim W = dim V = n. W'nin bir tabanı n bağımsız vektördür; bunlar V'de de bağımsızdır ve V'de n bağımsız vektör V'yi gerer ⇒ V = span(taban) ⊆ W ⇒ W = V. Sonsuz boyutta: xP = {xp(x) : p ∈ P} (sabit terimi 0 olan polinomlar) P'nin öz alt uzayıdır (1 ∉ xP), ama ikisi de sonsuz boyutludur ve p ↦ xp birebir eşlemesiyle "aynı büyüklüktedir". Puanlama: ispat 6, sonsuz boyut örneği 4.
> Sonlu boyut sayesinde "boyut eşitliği ⇒ uzay eşitliği" kullanışlı bir araçtır.
