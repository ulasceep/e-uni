# 2. Hafta: Boole Cebri

## kolay

? coktan
Boole cebrinde 1 + 1 işleminin sonucu nedir?
- 0
* 1
- 2
- 10
- Tanımsız
> VEYA işleminde en az bir giriş 1 ise sonuç 1'dir.

? coktan
x + xy ifadesi neye eşittir?
- y
- xy
* x
- x + y
- 1
> Yutma kuralı: x(1 + y) = x.

? coktan
De Morgan kuralına göre (xy)' neye eşittir?
- x'y'
- x + y
- (x + y)'
* x' + y'
- xy'
> Çarpımın tümleyeni, tümleyenlerin toplamıdır.

? coktan
x + x'y ifadesinin sadeleşmiş hâli hangisidir?
- x
- y
- xy
- x'y
* x + y
> (x + x')(x + y) = x + y. {{neden: İkinci dağılma kuralını uygula, x ile x' toplamı bir olur}}

? coktan
x + y + 1 ifadesinin duali hangisidir?
* xy · 0
- x'y'
- (x + y)'
- x' + y' + 0
- xy + 1
> + ↔ ·, 1 ↔ 0; değişkenler tersine çevrilmez.

? dy
Boole cebrinde x + yz = (x + y)(x + z) eşitliği doğrudur.
= doğru
> VEYA'nın VE üzerine dağılması (ikinci dağılma kuralı).

? klasik
Boole cebrinin etkisiz eleman, tümleme, sabit kuvvet, yutan eleman ve dağılma kurallarını her iki (dual) biçimleriyle yazınız.
= Etkisiz: x + 0 = x, x · 1 = x. Tümleme: x + x' = 1, x · x' = 0. Sabit kuvvet: x + x = x, x · x = x. Yutan eleman: x + 1 = 1, x · 0 = 0. Dağılma: x(y + z) = xy + xz, x + yz = (x + y)(x + z). Puanlama: her kural 2. {{neden: -}}
> Her kuralın dual biçimi + ↔ · ve 0 ↔ 1 değiştirilerek elde edilir.

? klasik
x + xy = x ve x(x + y) = x yutma kurallarını aksiyomlarla ispatlayınız; ikincisinin birincinin duali olduğunu belirtiniz.
= x + xy = x · 1 + x · y = x(1 + y) = x · 1 = x. x(x + y) = xx + xy = x + xy = x (birinci kuraldan). Dualite: x + xy = x ifadesinde + ↔ · değiştirilirse x · (x + y) = x elde edilir; dualite ilkesine göre o da doğrudur. Puanlama: birinci ispat 4, ikinci ispat 4, dualite 2. {{neden: Etkisiz eleman, dağılma ve yutan eleman kurallarını sırayla uygula}}
> Her adımda kullanılan kuralın adı yazılmalıdır.

? klasik
x + x'y = x + y eşitliğini (a) doğruluk tablosuyla, (b) cebirsel olarak ispatlayınız.
= (a) (x, y): 00: 0 + 0 = 0, 0; 01: 0 + 1 = 1, 1; 10: 1, 1; 11: 1, 1. Tüm satırlarda eşit. (b) x + x'y = (x + x')(x + y) (ikinci dağılma) = 1 · (x + y) (tümleme) = x + y (etkisiz). ∎ Puanlama: (a) 4, (b) 6. {{neden: Sıfır sıfır girişinde iki tarafın değerini karşılaştır ¦ Kalan giriş kombinasyonlarında iki tarafın eşitliğini kontrol et ¦ }}
> Bu kural sadeleştirmede çok sık kullanılır.

? klasik
F = xyz + x'y + xyz' ifadesini sadeleştiriniz; her adımda kullanılan kuralı belirtiniz.
= xyz + xyz' = xy(z + z') (dağılma) = xy · 1 (tümleme) = xy. F = xy + x'y = y(x + x') (dağılma) = y (tümleme, etkisiz). F = y. Kontrol: x = 0, y = 1, z = 0: 0 + 1 + 0 = 1 ✓. Puanlama: ilk birleştirme 4, ikinci 4, kontrol 2. {{neden:  ¦  ¦ Örnek giriş değerleriyle sadeleştirilmiş ifadeyi doğrula}}
> Bir değişkeni ve tümleyenini içeren eş terimler birleşir: xy + xy' = x.

? klasik
F = AB + A(B + C) + B(B + C) ifadesini en az literale sadeleştiriniz.
= Açma: AB + AB + AC + BB + BC. AB + AB = AB (sabit kuvvet), BB = B. F = AB + AC + B + BC. B + AB + BC = B(1 + A + C) = B (yutma). F = B + AC. Literal sayısı 7'den 3'e indi. Puanlama: açma 3, sadeleştirme 5, sonuç 2. {{neden: Aynı terimleri sabit kuvvet kuralıyla teke indir ¦ B ortak çarpanına alıp yutma kuralını uygula ¦ Kalan terimleri birleştirerek sonucu yaz}}
> Kontrol: A = 1, B = 0, C = 1: sol 1, sağ 1 ✓.

? klasik
Dual ile tümleyen arasındaki farkı açıklayınız. F = x + yz' için duali ve tümleyeni yazınız.
= Dual: + ↔ ·, 0 ↔ 1 değiştirilir, değişkenler aynen kalır. Tümleyen: dual alınır ve ayrıca her değişken terslenir; F'nin tersini verir. F = x + yz' ⇒ dual: x(y + z'); tümleyen: x'(y' + z). Kontrol: x = 0, y = 1, z = 0 ⇒ F = 1, F' = 1 · (0 + 0) = 0 ✓. Puanlama: fark 4, dual 3, tümleyen 3. {{neden:  ¦ Dualde işleçleri değiştir, tümleyende ayrıca değişkenleri tersle ¦ Doğrulama için örnek giriş değerleri seç ¦ Seçilen girişte F ve F' değerlerinin ters olduğunu kontrol et}}
> Dual bir fonksiyonun tersi değildir; dualite yalnızca özdeşliklerin doğruluğunu taşır.

## orta

? coktan
F = x'y'z + x'yz + xy' ifadesinin sadeleşmiş hâli hangisidir?
- x'z + y
* x'z + xy'
- z + xy'
- x' + y'
- x'y + xz
> x'z(y' + y) + xy'.

? coktan
(x + y)(x' + z)(y + z) ifadesi neye eşittir?
- (x + y)(y + z)
- xz + x'y
* (x + y)(x' + z)
- x + z
- y + z
> Uzlaşma teoreminin dual biçimi.

? coktan
F = x'yz' + x'y'z fonksiyonunun tümleyeni hangisidir?
- xy'z + xyz'
- x' + yz
- x + y + z
* x + y'z' + yz
- (x + y)(x + z)
> (x + y' + z)(x + y + z') = x + (y' + z)(y + z'). {{neden: De Morgan kuralıyla tümleyeni al, ikinci dağılma kuralıyla x'i ayır}}

? coktan
A + A'B + A'B'C ifadesi neye eşittir?
- A
- A + B
- ABC
- A + BC
* A + B + C
> İki kez A + A'X = A + X kuralı.

? coktan
((AB)' + C)' ifadesinin sadeleşmiş hâli hangisidir?
* ABC'
- A' + B' + C
- A'B'C
- AB + C'
- (A + B)C'
> De Morgan: (AB)'' · C' = ABC'.

? dy
Bir Boole özdeşliği doğruysa onun tümleyeni de her zaman bir özdeşliktir; ancak duali doğru olmayabilir.
= yanlış
> Dualite ilkesi: doğru bir özdeşliğin duali de doğrudur.

? klasik
Uzlaşma teoremini xy + x'z + yz = xy + x'z cebirsel olarak ispatlayınız ve dual biçimini yazınız.
= yz = yz · 1 = yz(x + x') = xyz + x'yz. xy + x'z + xyz + x'yz = xy(1 + z) + x'z(1 + y) = xy + x'z. ∎ Dual: (x + y)(x' + z)(y + z) = (x + y)(x' + z). Puanlama: tümleme ile açma 3, gruplama 4, dual 3. {{neden: yz terimini etkisiz eleman ve tümleme kuralıyla genişlet ¦ Ortak çarpanlara ayırıp yutan elemanla sadeleştir, sonra dualini yaz}}
> Uzlaşma terimi (yz), x ve x' içeren iki terimden x silinerek elde edilir ve gereksizdir.

? klasik
F = x'yz' + x'y'z fonksiyonunun tümleyenini De Morgan kurallarıyla bulunuz ve sadeleştiriniz.
= F' = (x'yz')' · (x'y'z)' = (x + y' + z)(x + y + z'). Ortak x: = x + (y' + z)(y + z') (ikinci dağılma). (y' + z)(y + z') = y'y + y'z' + yz + zz' = y'z' + yz. F' = x + y'z' + yz. Kontrol: x = 0, y = 1, z = 0: F = 1, F' = 0 + 0 + 0 = 0 ✓. Puanlama: De Morgan 4, sadeleştirme 4, kontrol 2. {{neden: De Morgan kurallarını önce toplama sonra çarpımlara uygula ¦ Parantezleri çarpıp zıt tümleyenli çarpımları sıfırla ¦ Sadeleşen kısmı ortak x terimiyle birleştir ¦ Örnek girişte F ile F' değerlerinin zıt olduğunu doğrula}}
> y'z' + yz, y ⊙ z (XNOR) fonksiyonudur.

? klasik
F = A + A'B + A'B'C ifadesini sadeleştiriniz.
= A + A'B = A + B (sadeleştirme kuralı x + x'y = x + y). F = A + B + A'B'C. A + A'B'C = A + B'C (aynı kural, X = B'C). F = A + B + B'C = A + (B + B'C) = A + B + C. Puanlama: her adım 3, sonuç 1. {{neden:  ¦ Sadeleşen kısmı ifadede yerine yaz ¦  ¦ B ve B'C toplamına aynı sadeleştirme kuralını uygula}}
> Kontrol: A = B = 0, C = 1: sol 0 + 0 + 1 = 1, sağ 1 ✓.

? klasik
F = (A + B)(A + C) ve G = (A' + B)(A + B) ifadelerini sadeleştiriniz.
= F = AA + AC + AB + BC = A + AC + AB + BC = A(1 + C + B) + BC = A + BC (veya doğrudan ikinci dağılma kuralı). G = A'A + A'B + AB + BB = 0 + B(A' + A) + B = B + B = B (veya birleştirme kuralının duali: (x + y)(x' + y) = y). Puanlama: F 5, G 5. {{neden: Parantezleri açıp sabit kuvvet ve yutma kurallarını uygula ¦ Parantezleri açıp tümleme ve sabit kuvvet kurallarını uygula}}
> (x + y)(x + y') = x kuralının bir benzeridir.

? klasik
F = (x + y)(x' + z)(y + z) ifadesini, uzlaşma teoremini kullanmadan açarak sadeleştiriniz ve sonucu uzlaşmayla karşılaştırınız.
= Önce ilk iki çarpan: (x + y)(x' + z) = xx' + xz + x'y + yz = xz + x'y + yz = xz + x'y (yz, xz ile x'y'nin uzlaşma terimidir). Sonra (xz + x'y)(y + z) = xyz + xz + x'y + x'yz = xz(y + 1) + x'y(1 + z) = xz + x'y. Uzlaşma duali ise doğrudan (x + y)(x' + z) verir; bu da açılınca xz + x'y olur ⇒ iki yol aynı fonksiyonu verir. Puanlama: ilk çarpım 4, ikinci çarpım 4, karşılaştırma 2. {{neden: İlk sonucu üçüncü çarpanla açıp ortak çarpanlarla sadeleştir ¦ }}
> Uzlaşma teoremi, uzun açma işlemlerini tek adıma indirir.

? klasik
Doğruluk tablosu kullanarak (x + y)' = x'y' ve (xy)' = x' + y' De Morgan kurallarını doğrulayınız.
= (x, y): 00: (0)' = 1, 1·1 = 1; (0)' = 1, 1 + 1 = 1. 01: (1)' = 0, 1·0 = 0; (0)' = 1, 1 + 0 = 1. 10: 0, 0; 1, 1. 11: 0, 0; (1)' = 0, 0 + 0 = 0. Her satırda iki taraf eşittir. Puanlama: birinci kural 5, ikinci kural 5. {{neden: Sıfır sıfır girişinde birinci De Morgan kuralını kontrol et ¦ Sıfır sıfır girişinde ikinci De Morgan kuralını kontrol et ¦ Sıfır bir girişinde birinci De Morgan kuralını kontrol et ¦ Sıfır bir girişinde ikinci De Morgan kuralını kontrol et ¦ Kalan girişlerde her iki kuralın eşitliğini kontrol et}}
> De Morgan kuralları NAND ve NOR dönüşümlerinin temelidir (6. hafta).

## zor

? coktan
xy + x'z + yz' ifadesinin en sade hâli hangisidir?
- xy + x'z
* y + x'z
- x + z
- y + z
- xy + z
> Uzlaşma ile x'y eklenir: xy + x'y = y.

? coktan
Aşağıdakilerden hangisi bir Boole özdeşliği DEĞİLDİR?
- x + x'y = x + y
- xy + x'z + yz = xy + x'z
* x + y = x + x'y + y'
- (x + y)(x + y') = x
- x(x' + y) = xy
> x = 0, y = 1: sol 1, sağ 0 + 1 + 0 = 1; x = 0, y = 0: sol 0, sağ 1 ⇒ eşit değil. {{neden: İlk test girişinde iki tarafın değerini karşılaştır ¦ Karşı örnek girişinde iki tarafın farklı çıktığını gör ¦ Tek karşı örnek özdeşliği çürütmeye yeter}}

? coktan
(A + B)'(A' + B')' ifadesinin değeri nedir?
- 1
- A'B'
- AB
* 0
- A ⊕ B
> A'B' · AB = 0. {{neden: De Morgan kurallarını uygula, tümleyenlerin çarpımı sıfır verir}}

? coktan
F = AB + A'C + BC' ifadesinde kaç literal vardır ve en sade hâli kaç literal içerir?
- 6 ve 4
- 5 ve 3
- 6 ve 2
- 4 ve 3
* 6 ve 3
> B + A'C: 3 literal.

? coktan
n değişkenli kaç farklı Boole fonksiyonu vardır?
* 2^(2ⁿ)
- 2ⁿ
- n²
- n!
- 2n
> Doğruluk tablosunda 2ⁿ satır, her satır 0 veya 1.

? dy
x ⊕ y = xy' + x'y ve x ⊕ y'nin tümleyeni xy + x'y'dür.
= doğru
> XOR'un tümleyeni XNOR'dur.

? klasik
F = xy + x'z + yz' ifadesini en sade hâline getiriniz; kullandığınız teoremleri belirtiniz.
= Uzlaşma: x'z ve yz' terimlerinin uzlaşma terimi x'y'dir (z silinir); eklenebilir: F = xy + x'z + yz' + x'y. xy + x'y = y(x + x') = y. F = y + x'z + yz' = y + x'z (yutma: y + yz' = y). Sonuç: F = y + x'z. Kontrol: x = 0, y = 0, z = 1: sol 0 + 1 + 0 = 1, sağ 0 + 1 = 1 ✓; x = 1, y = 0, z = 1: sol 0, sağ 0 ✓. Puanlama: uzlaşma terimi 4, sadeleştirme 4, kontrol 2. {{neden: Ortak y çarpanıyla sadeleştirip yutma kuralını uygula ¦  ¦ İlk örnek girişte orijinal ve sade ifadeyi karşılaştır ¦ İkinci örnek girişte eşitliği doğrula}}
> Uzlaşma terimini bilerek eklemek, sadeleştirmenin önünü açabilir.

? klasik
F = x'y'z + x'yz + xy'z + xyz' + xyz fonksiyonunu cebirsel olarak sadeleştiriniz.
= x'y'z + x'yz = x'z. xy'z + xyz = xz. x'z + xz = z. F = z + xyz' = z + xy (x + x'y = x + y kuralı: z + z'(xy) = z + xy). F = z + xy. Kontrol: (x, y, z) = (1, 1, 0): sol 1 (xyz'), sağ 1 ✓; (0, 1, 0): sol 0, sağ 0 ✓. Puanlama: gruplamalar 5, son adım 3, kontrol 2. {{neden: Ortak x'z çarpanına alıp tümleme kuralını kullan ¦ Ortak xz çarpanına alıp tümleme kuralını kullan ¦ Ortak z çarpanıyla birleştirip sadeleştirme kuralını uygula ¦  ¦ Örnek girişlerde orijinal ve sade ifadenin eşitliğini doğrula}}
> Bu fonksiyon Σm(1, 3, 5, 6, 7)'dir; K-map ile de aynı sonuç bulunur (5. hafta).

? klasik
Bir Boole ifadesinin XOR ile yazılabildiğini gösteriniz: F = A'B + AB' + A'B'C + ABC fonksiyonunu ⊕ cinsinden yazınız.
= A'B + AB' = A ⊕ B. A'B'C + ABC = C(A'B' + AB) = C(A ⊕ B)'. F = (A ⊕ B) + C(A ⊕ B)' = (A ⊕ B) + C (x + x'y = x + y). F = (A ⊕ B) + C. Kontrol: A = B = 0, C = 1: sol 1, sağ 1 ✓; A = B = 1, C = 0: sol 0, sağ 0 ✓. Puanlama: XOR tanıma 3, XNOR tanıma 3, sadeleştirme 2, kontrol 2. {{neden: İlk iki terimi XOR, kalanları C ortak çarpanıyla XNOR yaz ¦ Sadeleştirme kuralını XOR terimine uygula ¦ İlk örnek girişte orijinal ve sade ifadeyi doğrula ¦ İkinci örnek girişte eşitliği doğrula}}
> XOR içeren ifadelerde x + x'y kuralı X = A ⊕ B alınarak uygulanır.

? klasik
"F = x + y = x + x'y + y'" iddiasını doğruluk tablosuyla inceleyiniz; yanlışsa hatayı gösteriniz.
= x + x'y = x + y olduğundan sağ taraf x + y + y' = x + 1 = 1'dir. Sol taraf x + y ise x = y = 0'da 0'dır. x = y = 0: sol 0, sağ 1 ⇒ eşit değildir. Hata: y' teriminin eklenmesi fonksiyonu sabit 1 yapar. Puanlama: sağ tarafın sadeleştirilmesi 4, karşı örnek 4, açıklama 2. {{neden:  ¦  ¦ Karşı örnek girişinde iki tarafın değerini karşılaştır ¦ Farklı sonuç çıktığı için iddia yanlıştır}}
> Bir özdeşliği çürütmek için tek bir giriş kombinasyonu yeterlidir.

? klasik
Üç değişkenli çoğunluk fonksiyonu M(x, y, z) en az iki giriş 1 olduğunda 1 olur. Doğruluk tablosundan çarpımların toplamı biçiminde yazıp cebirsel olarak xy + xz + yz biçimine sadeleştiriniz.
= 1 olan satırlar: 011, 101, 110, 111 ⇒ M = x'yz + xy'z + xyz' + xyz. xyz terimi üç kez kullanılabilir (x + x = x): (x'yz + xyz) + (xy'z + xyz) + (xyz' + xyz) = yz + xz + xy. M = xy + xz + yz. Puanlama: tablo ve SOP 4, xyz'nin çoğaltılması 3, sonuç 3. {{neden: En az iki girişi bir olan satırları belirle ¦ Minterimleri yaz, xyz terimini çoğaltıp ikili gruplarla sadeleştir ¦ Sadeleşen terimleri düzenli sırayla yaz}}
> Çoğunluk fonksiyonu tam toplayıcının elde çıkışıdır (8. hafta).

? klasik
n değişkenli Boole fonksiyonlarının sayısını açıklayınız. 2 değişkenli 16 fonksiyondan AND, OR, XOR, NAND, NOR, XNOR'un doğruluk tablosu çıkışlarını (00, 01, 10, 11 sırasıyla) yazınız.
= n değişkenli doğruluk tablosunda 2ⁿ satır vardır; her satırın çıkışı 0 veya 1 ⇒ 2^(2ⁿ) fonksiyon; n = 2 ⇒ 16. AND: 0001; OR: 0111; XOR: 0110; NAND: 1110; NOR: 1000; XNOR: 1001. Puanlama: sayı 4, her fonksiyon 1. {{neden: Her satır için iki seçenek olduğundan üs al ¦ İki değişken için n yerine iki koy ¦ Her kapının dört satırlık doğruluk çıkışını sırala}}
> NAND ve NOR, tümleyenleri olan AND ve OR çıkışlarının tersidir.

? klasik
F = (A + B' + C)(A + B + C')(A' + B + C) toplamların çarpımı ifadesini dual yöntemle (veya açarak) sadeleştiriniz.
= İlk iki çarpan: (A + B' + C)(A + B + C') = A + (B' + C)(B + C') = A + B'C' + BC. Üçüncü çarpanla: (A + B'C' + BC)(A' + B + C) = AB + AC + B'C'A' + BC + BC = AB + AC + A'B'C' + BC (B'C'B = 0, B'C'C = 0, BCA' + BCB + BCC = BC(A' + 1) = BC). AB + AC + BC + A'B'C'. Kontrol (A, B, C) = (0, 0, 0): orijinal (1)(1)(1) = 1, sonuç 1 ✓; (0, 1, 0): (0)… = 0, sonuç 0 ✓; (1, 0, 0): (1)(1)(0) = 0, sonuç 0 ✓. Puanlama: ilk çarpım 4, ikinci çarpım 4, kontrol 2. {{neden: Ortak A terimini ayırıp ikinci dağılma kuralını uygula ¦ Üçüncü çarpanla açıp çelişen terimleri sıfırla ve BC'yi sadeleştir ¦ İlk test girişinde orijinal ve sade ifadeyi karşılaştır ¦ İkinci test girişinde eşitliği doğrula ¦ Üçüncü test girişinde eşitliği doğrula}}
> Sonuç: çoğunluk fonksiyonu + A'B'C' (tüm girişler 0).

## orta

? klasik
F = A'B'C + A'BC + AB'C fonksiyonunu sadeleştiriniz ve sonucu doğruluk tablosuyla kontrol ediniz.
= A'B'C + A'BC = A'C(B' + B) = A'C. F = A'C + AB'C = C(A' + AB') = C(A' + B') (x' + xy = x' + y kuralı). F = C(A' + B') = A'C + B'C. Kontrol: F yalnızca 001, 011, 101 girişlerinde 1'dir; C(A' + B') de C = 1 ve AB ≠ 11 iken 1, yani aynı üç satır ✓. Puanlama: ilk birleştirme 3, ikinci adım 4, kontrol 3. {{neden: Ortak A'C çarpanına alıp tümleme kuralını uygula ¦ Ortak C çarpanına alıp sadeleştirme kuralını uygula ¦ C'yi parantez içine dağıtarak SOP biçimini yaz}}
> C(A' + B') = C(AB)': "C = 1 ve A ile B ikisi birden 1 değil".
