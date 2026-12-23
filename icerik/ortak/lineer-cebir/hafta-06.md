# 6. Hafta: Vektör Uzayları ve Alt Uzaylar

## kolay

? coktan
Aşağıdakilerden hangisi ℝ³'ün bir alt uzayıdır?
* {(x, y, z): 2x − y + 3z = 0}
- {(x, y, z): x + y + z = 1}
- {(x, y, z): x ≥ 0}
- {(x, y, z): xyz = 0}
- {(x, y, z): z = x²}
> Orijinden geçen düzlem.

? coktan
Bir kümenin alt uzay olmadığını en hızlı gösteren gözlem hangisidir?
- Sonsuz eleman içermesi
* Sıfır vektörünü içermemesi
- İki boyutlu olması
- Negatif bileşenli vektör içermesi
- Sonlu olması
> Her alt uzay 0'ı içermelidir.

? coktan
P₂ (derecesi en fazla 2 olan polinomlar) için hangisi doğrudur?
- x² + 1 ∉ P₂
- P₂ toplama altında kapalı değildir
* 3 ∈ P₂
- x³ ∈ P₂
- Sıfır polinomu P₂'de değildir
> Sabit polinomlar da derecesi ≤ 2 olanlardandır.

? coktan
Aşağıdakilerden hangisi M₂ₓ₂'nin alt uzayı değildir?
- Simetrik 2 × 2 matrisler
- Üst üçgen 2 × 2 matrisler
- İzi sıfır olan 2 × 2 matrisler
* Tersinir 2 × 2 matrisler
- Köşegen 2 × 2 matrisler
> Sıfır matris tersinir değildir.

? coktan
W₁ ve W₂, V'nin alt uzayları ise hangisi her zaman alt uzaydır?
- W₁ ∪ W₂
- W₁ \ W₂
- V \ W₁
- W₁'in tümleyeni
* W₁ ∩ W₂
> Kesişim kapalılığı korur.

? dy
Ax = b (b ≠ 0) sisteminin çözüm kümesi ℝⁿ'nin bir alt uzayıdır.
= yanlış
> 0 çözüm değildir (A0 = 0 ≠ b).

? klasik
Alt uzay testinin üç koşulunu yazınız. W = {(x, y, z) ∈ ℝ³ : 2x − y + 3z = 0} kümesinin ℝ³'ün alt uzayı olduğunu gösteriniz.
= Koşullar: (i) 0 ∈ W, (ii) u, v ∈ W ⇒ u + v ∈ W, (iii) u ∈ W, c ∈ ℝ ⇒ cu ∈ W. (i) 2·0 − 0 + 3·0 = 0 ✓. (ii) u = (x₁, y₁, z₁), v = (x₂, y₂, z₂) ∈ W: 2(x₁ + x₂) − (y₁ + y₂) + 3(z₁ + z₂) = (2x₁ − y₁ + 3z₁) + (2x₂ − y₂ + 3z₂) = 0 + 0 = 0 ✓. (iii) 2(cx₁) − cy₁ + 3(cz₁) = c·0 = 0 ✓. W alt uzaydır (orijinden geçen düzlem). Puanlama: koşullar 3, her koşulun ispatı 2,33. {{neden:  ¦  ¦ Sıfır vektörünü W koşulunda yerine koy ¦ Terimleri gruplayıp u ve v koşullarını kullan ¦ c çarpanını paranteze alıp u koşulunu kullan}}
> Sağ tarafı sıfır olan lineer denklemlerin çözüm kümeleri her zaman alt uzaydır.

? klasik
W = {(x, y) ∈ ℝ² : x + y = 1} kümesinin ℝ²'nin alt uzayı olmadığını iki farklı yoldan gösteriniz.
= Yol 1: 0 + 0 = 0 ≠ 1 ⇒ (0, 0) ∉ W ⇒ alt uzay değil. Yol 2: u = (1, 0), v = (0, 1) ∈ W, ama u + v = (1, 1): 1 + 1 = 2 ≠ 1 ⇒ toplama altında kapalı değil. (Ya da 2u = (2, 0) ∉ W.) Puanlama: her yol 5. {{neden: Sıfır vektörünü W koşulunda yerine koy ¦ Koşul sağlanmadığından sıfır vektörü kümede değil ¦ Alt uzay sıfır vektörünü içermelidir ¦ W'den seçilen iki vektörün toplamını test et ¦ Toplam vektörü W koşulunu sağlamıyor ¦ Skalerle çarpma kapalılığına karşı örnek ver}}
> Orijinden geçmeyen doğrular ve düzlemler alt uzay değildir (afin kümelerdir).

? klasik
Aşağıdaki kümelerin ℝ²'nin alt uzayı olup olmadığını belirleyiniz; değilse karşı örnek veriniz: (a) {(x, y): y = 3x}, (b) {(x, y): y = x²}, (c) {(x, y): xy = 0}, (d) {(x, y): x ≥ 0, y ≥ 0}.
= (a) Alt uzay: orijinden geçen doğru; (x₁ + x₂, 3x₁ + 3x₂) ∈, (cx, 3cx) ∈. (b) Değil: (1, 1) ∈ ama 2(1, 1) = (2, 2), 2 ≠ 4. (c) Değil: (1, 0), (0, 1) ∈ ama toplam (1, 1): 1·1 ≠ 0. (d) Değil: (1, 1) ∈ ama (−1)(1, 1) = (−1, −1) ∉. Puanlama: her şık 2,5. {{neden: Skalerle çarpma kapalılığına karşı örnek ver ¦ Toplama kapalılığına karşı örnek ver ¦ Negatif skalerle çarpmada kapalılık bozulur}}
> ℝ²'nin alt uzayları yalnızca {0}, orijinden geçen doğrular ve ℝ²'dir.

? klasik
Simetrik 2 × 2 matrislerin kümesi S = {A ∈ M₂ₓ₂ : Aᵀ = A}'nın M₂ₓ₂'nin alt uzayı olduğunu gösteriniz. Tersinir 2 × 2 matrislerin kümesinin neden alt uzay olmadığını açıklayınız.
= S: (i) 0ᵀ = 0 ⇒ 0 ∈ S. (ii) A, B ∈ S ⇒ (A + B)ᵀ = Aᵀ + Bᵀ = A + B ✓. (iii) (cA)ᵀ = cAᵀ = cA ✓. Tersinir matrisler: sıfır matris tersinir değildir ⇒ 0 içermez. Ayrıca I ve −I tersinir ama toplamları 0 tersinir değil. Puanlama: S 6, tersinir 4. {{neden: Sıfır matrisinin devriği kendisine eşittir ¦ Sıfır koşulu sağlandı; toplama kapalılığına geç ¦ Devriğin toplama dağılmasını ve A, B koşulunu kullan ¦ Skalerin devrik dışına çıkma özelliğini kullan ¦  ¦ Sıfır matrisi içermediğinden alt uzay değildir}}
> Determinant koşulları (det ≠ 0, det = 1) genellikle alt uzay vermez; lineer koşullar (iz = 0, Aᵀ = A) verir. {{neden: -}}

? klasik
P₂'nin şu alt kümelerinin alt uzay olup olmadığını inceleyiniz: (a) W₁ = {p : p(1) = 0}, (b) W₂ = {p : p(1) = 1}, (c) W₃ = {p : p(0) = p(2)}.
= (a) Alt uzay: sıfır polinom 0(1) = 0 ✓; (p + q)(1) = 0 + 0 = 0 ✓; (cp)(1) = c·0 = 0 ✓. (b) Değil: sıfır polinom 0(1) = 0 ≠ 1. (c) Alt uzay: 0 ∈ ✓; (p + q)(0) = p(0) + q(0) = p(2) + q(2) = (p + q)(2) ✓; (cp)(0) = cp(0) = cp(2) ✓. Puanlama: (a) 4, (b) 2, (c) 4. {{neden:  ¦ Polinom toplamında değerin toplama dağılmasını kullan ¦ Skaler çarpımda değerin skalerle çarpılmasını kullan ¦ Sıfır polinomu koşulu sağlamadığından alt uzay değil ¦ p ve q koşullarını toplam polinomuna uygula ¦ p koşulunu skaler katına uygula}}
> "= 0" türü ve "iki değer eşit" türü koşullar lineerdir; "= 1" türü değildir.

? klasik
Vektör uzayı aksiyomlarından yararlanarak her u ∈ V için 0·u = 0 ve (−1)·u = −u olduğunu gösteriniz.
= 0·u = (0 + 0)·u = 0·u + 0·u (dağılma). İki tarafa −(0·u) eklenirse 0 = 0·u. Sonra u + (−1)·u = 1·u + (−1)·u = (1 + (−1))·u = 0·u = 0 ⇒ (−1)·u, u'nun toplamaya göre tersidir; ters tek olduğundan (−1)·u = −u. Puanlama: 0·u 5, (−1)·u 5. {{neden: Sıfırı kendisiyle toplam olarak yazıp dağıt ¦ Toplamaya göre tersini ekleyip sadeleştir ¦ Birim skaler, dağılma ve önceki sonucu kullan ¦ }}
> Bu "apaçık" görünen özellikler aksiyomlardan türetilmek zorundadır; değiştirilmiş işlemlerde geçerli olmayabilir.

## orta

? coktan
İzi sıfır olan 2 × 2 matrislerin kümesi için hangisi doğrudur?
* M₂ₓ₂'nin alt uzayıdır
- Sıfır matrisi içermez
- Toplama altında kapalı değildir
- Yalnızca köşegen matrisleri içerir
- Skalerle çarpmada kapalı değildir
> tr(A + B) = tr A + tr B, tr(cA) = c tr A. {{neden: İzin lineerliğinden toplama ve skaler çarpma kapalıdır}}

? coktan
ℝ³'te orijinden geçen iki farklı düzlemin kesişimi nedir?
- Bir nokta (yalnız orijin)
* Orijinden geçen bir doğru
- Bir düzlem
- ℝ³
- Boş küme
> Kesişim bir alt uzaydır; iki farklı düzlem bir doğruda kesişir.

? coktan
Hangisi C[0, 1]'in (sürekli fonksiyonlar) alt uzayıdır?
- {f : f(0) = 1}
- {f : f(x) ≥ 0}
* {f : f(0) = 0}
- {f : ∫₀¹ f(x) dx = 1}
- {f : f(1) = f(0) + 1}
> Lineer homojen koşul.

? coktan
Pozitif gerçek sayılar kümesi ℝ⁺, x ⊕ y = xy ve c ⊙ x = xᶜ işlemleriyle vektör uzayıdır. Bu uzayda sıfır vektörü nedir?
- 0
- e
- −1
* 1
- Yoktur
> x ⊕ 1 = x·1 = x. {{neden: Tanımlanan toplama işleminde etkisiz elemanı kontrol et}}

? coktan
ℝ²'de W₁ = x ekseni, W₂ = y ekseni için W₁ + W₂ nedir?
- x ekseni
- y ekseni
- İki eksenin birleşimi
- {0}
* ℝ²
> Her (a, b) = (a, 0) + (0, b).

? dy
y'' + y = 0 diferansiyel denkleminin tüm çözümlerinin kümesi bir vektör uzayıdır.
= doğru
> Homojen lineer denklemin çözümlerinin toplamı ve skaler katları da çözümdür.

? klasik
W₁ ve W₂, V'nin alt uzayları ise (a) W₁ ∩ W₂'nin alt uzay olduğunu ispatlayınız. (b) W₁ ∪ W₂'nin genellikle alt uzay olmadığını ℝ²'de bir örnekle gösteriniz.
= (a) 0 ∈ W₁ ve 0 ∈ W₂ ⇒ 0 ∈ W₁ ∩ W₂. u, v ∈ W₁ ∩ W₂ ⇒ u + v hem W₁'de hem W₂'de (her biri kapalı) ⇒ u + v ∈ W₁ ∩ W₂. Benzer şekilde cu ∈ W₁ ∩ W₂. (b) W₁ = x ekseni, W₂ = y ekseni: (1, 0) ∈ W₁, (0, 1) ∈ W₂ ama (1, 1) ikisinde de yok ⇒ birleşim toplama altında kapalı değil. Puanlama: (a) 6, (b) 4. {{neden: Her alt uzay sıfır vektörünü içerir ¦ Sıfır kesişimdedir; kesişimden iki vektör al ¦  ¦ İki kümede de olduğundan kesişimdedir ¦ Eksenlerden birer vektör seçip toplamını incele ¦ Toplam ne W₁'de ne W₂'de yer alır}}
> Birleşim yalnızca biri diğerini içeriyorsa alt uzaydır.

? klasik
A m × n bir matris ise N(A) = {x ∈ ℝⁿ : Ax = 0} kümesinin ℝⁿ'nin alt uzayı olduğunu gösteriniz. A = [1 2 −1; 2 4 1] için N(A)'yı bulunuz ve geometrik olarak yorumlayınız.
= (i) A0 = 0 ⇒ 0 ∈ N(A). (ii) Au = 0, Av = 0 ⇒ A(u + v) = 0. (iii) A(cu) = cAu = 0. Hesap: R₂ − 2R₁ ⇒ (0, 0, 3) ⇒ x₃ = 0, x₁ = −2x₂ ⇒ N(A) = {t(−2, 1, 0) : t ∈ ℝ}. Geometrik: ℝ³'te orijinden geçen, (−2, 1, 0) doğrultulu bir doğru. Puanlama: ispat 5, hesap 3, yorum 2. {{neden: Matrisin sıfır vektörüyle çarpımı sıfırdır ¦ Sıfır vektörü sıfır uzayı koşulunu sağlar ¦ N(A)'dan iki vektör al ¦ Matris çarpımının toplama dağılmasını kullan ¦ İkinci satırın ilk elemanını sıfırla ¦ Satır işlemi sonrası yeni ikinci satır ¦ Geriye yerine koyma ile bilinmeyenleri çöz ¦ Serbest değişkeni parametre yaparak çözümü yaz}}
> Sıfır uzayı 9. haftada ayrıntılı işlenecektir.

? klasik
W = {(a, b, c, d) ∈ ℝ⁴ : a + b = 0, c = 2d} kümesinin alt uzay olduğunu gösteriniz ve W'nin her elemanını iki sabit vektörün lineer birleşimi olarak yazınız.
= Koşullar lineer homojen olduğundan: 0 ∈ W; (a₁ + a₂) + (b₁ + b₂) = 0, c₁ + c₂ = 2(d₁ + d₂); ka + kb = 0, kc = 2kd ✓. Genel eleman: b = −a, c = 2d ⇒ (a, −a, 2d, d) = a(1, −1, 0, 0) + d(0, 0, 2, 1). Puanlama: alt uzay ispatı 5, lineer birleşim 5. {{neden: Sıfır ve toplama kapalılığını koşullarda doğrula ¦ Skalerle çarpma kapalılığını koşullarda doğrula ¦ Bağımlı değişkenleri serbest değişkenler cinsinden yaz ¦ Serbest parametreleri ayırarak lineer birleşime dönüştür}}
> Bu iki vektör W'yi "gerer"; 7–8. haftalarda W'nin tabanı olduğunu göreceğiz (boyut 2).

? klasik
Aşağıdakilerin F(ℝ) (tüm gerçek fonksiyonlar) içinde alt uzay olup olmadığını belirleyiniz: (a) çift fonksiyonlar {f : f(−x) = f(x)}, (b) {f : f(x) ≥ 0 her x için}, (c) {f : f türevlenebilir ve f' = 2f}, (d) {f : f(0) = 1}.
= (a) Alt uzay: sıfır fonksiyonu çift; (f + g)(−x) = f(x) + g(x); (cf)(−x) = cf(x). (b) Değil: f = 1 ∈, (−1)f = −1 ∉. (c) Alt uzay: 0' = 0 = 2·0; (f + g)' = 2f + 2g = 2(f + g); (cf)' = 2cf. (Elemanları Ce²ˣ.) (d) Değil: sıfır fonksiyonu 0(0) = 0 ≠ 1. Puanlama: her şık 2,5. {{neden: Çift fonksiyon tanımını toplam fonksiyonuna uygula ¦ Çift fonksiyon tanımını skaler katına uygula ¦ Negatif skalerle çarpmada kapalılık bozulur ¦ Sıfır fonksiyonunun türev koşulunu sağladığını göster ¦ Türevin toplama dağılmasını ve koşulu kullan ¦ Türevin skalerle uyumluluğunu ve koşulu kullan ¦ Sıfır fonksiyonu koşulu sağlamadığından alt uzay değil}}
> Homojen lineer diferansiyel denklemlerin çözüm kümeleri alt uzaydır; Diferansiyel Denklemler dersinde "süperpozisyon ilkesi" budur.

? klasik
ℝ³'te W₁ = {(x, y, z): z = 0} (xy düzlemi) ve W₂ = {(x, y, z): x = 0} (yz düzlemi) veriliyor. W₁ ∩ W₂ ve W₁ + W₂'yi bulunuz.
= W₁ ∩ W₂: z = 0 ve x = 0 ⇒ {(0, y, 0)}: y ekseni (bir doğru). W₁ + W₂: her (a, b, c) = (a, b, 0) + (0, 0, c) ⇒ W₁ + W₂ = ℝ³. Puanlama: kesişim 5, toplam 5. {{neden: Her iki düzlemin denklemini birlikte al ¦ Koşulları sağlayan genel vektörü yaz ¦ Genel vektörü W₁ ve W₂ elemanlarının toplamı yap ¦ Tüm uzay elde edildiğinden toplam ℝ³'tür}}
> Ayrıştırma tek değildir: (a, b, c) = (a, 0, 0) + (0, b, c) de olur; çünkü kesişim {0} değildir.

## zor

? coktan
ℝ² üzerinde olağan toplama ve c ⊙ (x, y) = (cx, 0) skaler çarpımı tanımlanırsa hangi aksiyom bozulur?
* 1 ⊙ u = u
- Toplamanın değişmeliliği
- Sıfır vektörünün varlığı
- c ⊙ (u + v) = c ⊙ u + c ⊙ v
- Toplamaya göre kapalılık
> 1 ⊙ (1, 1) = (1, 0) ≠ (1, 1). {{neden: Birim skaler aksiyomuna karşı örnek ver}}

? coktan
V = ℝ², (x₁, y₁) ⊕ (x₂, y₂) = (x₁ + x₂ + 1, y₁ + y₂) toplamasında sıfır vektörü nedir?
- (0, 0)
* (−1, 0)
- (1, 0)
- (0, −1)
- Yoktur
> (x, y) ⊕ (−1, 0) = (x, y). {{neden: Etkisiz eleman koşulunu sağlayan vektörü doğrula}}

? coktan
W₁, W₂ alt uzayları için W₁ ∪ W₂ hangi durumda alt uzaydır?
- Her zaman
- Hiçbir zaman
* W₁ ⊆ W₂ veya W₂ ⊆ W₁ olduğunda
- W₁ ∩ W₂ = {0} olduğunda
- dim W₁ = dim W₂ olduğunda
> Aksi hâlde farklı elemanların toplamı birleşimin dışına çıkar.

? coktan
Hangisi Mₙₓₙ'nin alt uzayı değildir?
- AB = BA sağlayan A'lar (sabit B için)
- Aᵀ = −A sağlayanlar
- tr A = 0 olanlar
* A² = A sağlayanlar
- Üst üçgen matrisler
> I idempotent ama 2I değil: (2I)² = 4I ≠ 2I.

? coktan
{(x, y, z): x + 2y − z = 0, 3x − y + z = 0} kümesi geometrik olarak nedir?
- Bir düzlem
- Bir nokta
- ℝ³
- Orijinden geçmeyen bir doğru
* Orijinden geçen bir doğru
> İki farklı düzlemin kesişimi; homojen.

? dy
Bir vektör uzayında sıfır vektörü tektir.
= doğru
> 0 ve 0' ikisi de sıfırsa 0 = 0 + 0' = 0'.

? klasik
V = ℝ² üzerinde (x₁, y₁) ⊕ (x₂, y₂) = (x₁ + x₂ + 1, y₁ + y₂) ve c ⊙ (x, y) = (cx + c − 1, cy) işlemleri tanımlanıyor. (a) Sıfır vektörünü ve (x, y)'nin tersini bulunuz. (b) c ⊙ (u ⊕ v) = (c ⊙ u) ⊕ (c ⊙ v) aksiyomunu doğrulayınız. (c) Bu yapının vektör uzayı olmasının nedenini φ(x, y) = (x + 1, y) dönüşümüyle açıklayınız.
= (a) (x, y) ⊕ (a, b) = (x, y) ⇒ x + a + 1 = x ⇒ a = −1, b = 0: sıfır (−1, 0). Ters: x + a + 1 = −1 ⇒ a = −x − 2; ters (−x − 2, −y). (b) Sol: c ⊙ (x₁ + x₂ + 1, y₁ + y₂) = (c(x₁ + x₂ + 1) + c − 1, c(y₁ + y₂)) = (cx₁ + cx₂ + 2c − 1, …). Sağ: (cx₁ + c − 1) + (cx₂ + c − 1) + 1 = cx₁ + cx₂ + 2c − 1 ✓; ikinci bileşenler cy₁ + cy₂ ✓. (c) φ(u ⊕ v) = φ(u) + φ(v) ve φ(c ⊙ u) = cφ(u) olur; yani yapı, ℝ²'nin "kaydırılmış" bir kopyasıdır ve tüm aksiyomlar ℝ²'den aktarılır. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Sıfır vektörü için etkisiz eleman denklemini kur ¦ İlk bileşenleri eşitle ¦ Denklemlerden sıfır vektörünün bileşenlerini bul ¦ Toplamı sıfır vektörüne eşitle ¦ Ters vektörün bileşenlerini çek ¦ Önce toplamayı sonra skaler çarpım tanımını uygula ¦ Skaler çarpımları yeni toplama kuralıyla topla}}
> Vektör uzayı olmak, işlemlerin "olağan" olmasını gerektirmez; aksiyomları sağlaması yeter.

? klasik
ℝ⁺ (pozitif gerçekler) üzerinde x ⊕ y = xy, c ⊙ x = xᶜ işlemleri tanımlanıyor. (a) Sıfır vektörünü ve x'in tersini bulunuz. (b) c ⊙ (x ⊕ y) = (c ⊙ x) ⊕ (c ⊙ y) ve (c + d) ⊙ x = (c ⊙ x) ⊕ (d ⊙ x) aksiyomlarını doğrulayınız. (c) Bu yapının ℝ ile ilişkisini ln fonksiyonuyla açıklayınız.
= (a) x ⊕ e₀ = x ⇒ xe₀ = x ⇒ e₀ = 1 (sıfır vektörü 1). Ters: xy = 1 ⇒ y = 1/x. (b) c ⊙ (xy) = (xy)ᶜ = xᶜyᶜ = (c ⊙ x) ⊕ (c ⊙ y) ✓; (c + d) ⊙ x = xᶜ⁺ᵈ = xᶜxᵈ = (c ⊙ x) ⊕ (d ⊙ x) ✓. (c) ln(xy) = ln x + ln y ve ln(xᶜ) = c ln x: ln, bu yapıyı olağan ℝ'ye taşıyan birebir ve örten lineer dönüşümdür (izomorfizm). Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Sıfır vektörü için etkisiz eleman denklemini kur ¦ Tanımlanan toplama işlemini yerine yaz ¦ Her iki tarafı x'e böl ¦ Toplamı sıfır vektörüne eşitle ¦ Ters elemanı y olarak çek ¦ Üssün çarpıma dağılma kuralını kullan ¦ Üslerin toplamını tabanların çarpımı olarak ayır}}
> Logaritma, çarpmayı toplamaya çeviren bir "vektör uzayı eşlemesi"dir.

? klasik
Mₙₓₙ'de (a) sabit bir B için C(B) = {A : AB = BA} kümesinin alt uzay olduğunu gösteriniz. (b) {A : A² = A} kümesinin alt uzay olmadığını gösteriniz. (c) {A : det A = 0} kümesinin alt uzay olmadığını 2 × 2 örnekle gösteriniz.
= (a) 0B = B0 = 0 ✓; (A₁ + A₂)B = A₁B + A₂B = BA₁ + BA₂ = B(A₁ + A₂) ✓; (cA)B = c(AB) = c(BA) = B(cA) ✓. (b) I² = I ama (2I)² = 4I ≠ 2I ⇒ skalerle çarpmada kapalı değil. (c) A = [1 0; 0 0], B = [0 0; 0 1] tekil, A + B = I tekil değil ⇒ toplamada kapalı değil. Puanlama: (a) 5, (b) 2,5, (c) 2,5. {{neden: Sıfır matrisi B ile değişmelidir ¦ Matris çarpımının dağılma özelliğini ve koşulu kullan ¦ Skalerin matris çarpımından çıkmasını ve koşulu kullan ¦ Birim matris üzerinden karşı örnek ver ¦ Skaler katı koşulu sağlamıyor ¦ Toplamı tersinir olan iki tekil matris seç ¦ Toplam matrisi kümede yer almıyor}}
> Lineer koşullar alt uzay verir; doğrusal olmayan koşullar (A² = A, det A = 0) genelde vermez.

? klasik
W₁ ve W₂ alt uzayları için W₁ + W₂ = {w₁ + w₂ : w₁ ∈ W₁, w₂ ∈ W₂} tanımlanıyor. (a) W₁ + W₂'nin alt uzay olduğunu, (b) W₁ ve W₂'yi içeren en küçük alt uzay olduğunu gösteriniz.
= (a) 0 = 0 + 0 ∈. (u₁ + u₂) + (v₁ + v₂) = (u₁ + v₁) + (u₂ + v₂), birinci terim W₁'de, ikinci W₂'de ✓. c(u₁ + u₂) = cu₁ + cu₂ ✓. (b) W₁ ⊆ W₁ + W₂ (w₁ = w₁ + 0), benzer şekilde W₂. U, W₁ ve W₂'yi içeren herhangi bir alt uzaysa toplamaya kapalılıktan w₁ + w₂ ∈ U ⇒ W₁ + W₂ ⊆ U. Puanlama: (a) 5, (b) 5. {{neden: Her alt uzay sıfırı içerdiğinden toplam da içerir ¦ Toplamayı yeniden gruplayıp alt uzay kapalılığını kullan ¦ Skaleri dağıtıp alt uzay kapalılığını kullan ¦ Sıfır vektörü ekleyerek kapsama ilişkisini göster ¦ U her toplamı içerdiğinden W₁ + W₂'yi kapsar}}
> Birleşim alt uzay olmadığında "yerine geçen" yapı toplamdır.

? klasik
Bir kümenin vektör uzayı olmadığını göstermek için tek bir aksiyomun bozulduğunu göstermek yeter. Aşağıdaki yapılarda bozulan bir aksiyomu belirtiniz: (a) Tam sayı bileşenli vektörler ℤ² (olağan işlemlerle), (b) derecesi tam 2 olan polinomlar, (c) ℝ² üzerinde (x₁, y₁) ⊕ (x₂, y₂) = (x₁x₂, y₁y₂), olağan skaler çarpım.
= (a) Skalerle çarpmada kapalı değil: (1/2)(1, 0) = (1/2, 0) ∉ ℤ². (b) Toplamada kapalı değil: (x² + x) + (−x² + 1) = x + 1 (derece 1); ayrıca sıfır polinomu içermez. (c) Dağılma bozulur: (c + d)u ≠ cu ⊕ du; örnek (1 + 1)·(1, 1) = (2, 2), ama 1·(1, 1) ⊕ 1·(1, 1) = (1, 1). (Ayrıca (0, 0)'ın tersi yoktur.) Puanlama: (a) 3, (b) 3, (c) 4. {{neden:  ¦ İki tarafı aynı vektörle karşılaştır}}
> Karşı örnek somut sayılarla verilmelidir.

## kolay

? klasik
Vektör uzayı kavramının neden "soyut" tanımlandığını; ℝⁿ, matrisler, polinomlar ve fonksiyonlar örnekleri üzerinden açıklayınız. Her birinde "toplama" ve "skalerle çarpma"nın ne olduğunu yazınız.
= Aynı cebirsel kurallar (toplama, skalerle çarpma ve 10 aksiyom) farklı nesnelerde geçerli olduğu için, bir kez ispatlanan sonuç (taban, boyut, lineer dönüşüm…) hepsine uygulanır. ℝⁿ: bileşen bileşen toplama/çarpma. Mₘₓₙ: eleman eleman. Pₙ: aynı dereceli katsayıların toplanması, katsayıların sayıyla çarpılması. F(ℝ): (f + g)(x) = f(x) + g(x), (cf)(x) = cf(x). Puanlama: açıklama 4, her örnek 1,5.
> Örneğin "Ax = 0'ın çözümleri" ile "y'' + y = 0'ın çözümleri" aynı yapıdadır.

## orta

? klasik
İzi sıfır olan 2 × 2 matrislerin kümesi W = {A ∈ M₂ₓ₂ : tr A = 0}'ın alt uzay olduğunu gösteriniz ve W'nin her elemanını üç sabit matrisin lineer birleşimi olarak yazınız.
= 0 matrisin izi 0 ✓; tr(A + B) = tr A + tr B = 0 ✓; tr(cA) = c·tr A = 0 ✓. Genel eleman [a b; c −a] = a[1 0; 0 −1] + b[0 1; 0 0] + c[0 0; 1 0]. Puanlama: alt uzay 5, lineer birleşim 5. {{neden: Sıfır koşulu ve izin toplama dağılmasını kullan ¦ Skalerin iz dışına çıkmasını kullan ¦ İz sıfır koşuluyla köşegeni yazıp bileşenlere ayır}}
> Bu üç matris W'nin tabanıdır; dim W = 3 (8. hafta).

? klasik
W = {(x, y, z) : x + 2y − z = 0 ve 3x − y + z = 0} kümesinin alt uzay olduğunu belirtip açıkça bulunuz; geometrik olarak yorumlayınız.
= İki homojen lineer denklemin çözüm kümesi, yani bir sıfır uzayıdır ⇒ alt uzay. Çözüm: ikinci denklemi birinciye ekle: 4x + y = 0 ⇒ y = −4x; z = x + 2y = −7x. W = {t(1, −4, −7)}. Kontrol: 1 − 8 + 7 = 0 ✓, 3 + 4 − 7 = 0 ✓. Geometrik: orijinden geçen iki düzlemin kesişim doğrusu. Puanlama: gerekçe 3, çözüm 5, yorum 2. {{neden: Sıfır uzayı her zaman alt uzaydır ¦ z değişkenini yok et ¦ y'yi x cinsinden çek ¦ İlk denklemde y'yi yerine koyup z'yi bul ¦ x'i parametre seçerek çözüm kümesini yaz ¦ Bulunan vektörü iki denklemde doğrula}}
> Doğrultu vektörü, düzlemlerin normal vektörlerinin vektörel çarpımıdır: (1, 2, −1) × (3, −1, 1) = (1, −4, −7).

## zor

? klasik
V bir vektör uzayı, v ∈ V sabit ve v ≠ 0 olsun. (a) {cv : c ∈ ℝ} kümesinin alt uzay olduğunu gösteriniz. (b) {v + cw : c ∈ ℝ} (w ≠ 0 sabit) kümesinin hangi koşulda alt uzay olduğunu belirleyiniz.
= (a) 0 = 0·v ∈; c₁v + c₂v = (c₁ + c₂)v ∈; k(cv) = (kc)v ∈ ✓. (b) Alt uzay ⇔ 0'ı içerir ⇔ v + cw = 0 olan bir c var ⇔ v, w'nin bir katıdır (v = −cw). Bu durumda küme {cw} doğrusu ile aynıdır ve (a)'dan alt uzaydır. Aksi hâlde orijinden geçmeyen bir "doğru"dur ve alt uzay değildir. Puanlama: (a) 4, (b) 6. {{neden: Sıfır skalerini seçerek sıfır vektörünü elde et ¦ Skaler dağılma kuralıyla toplamı v'nin katı yap ¦ Skaler birleşme kuralıyla çarpımı v'nin katı yap}}
> Alt uzayı "orijinden geçen" düz yapılar olarak düşünmek sezgiyi güçlendirir.
