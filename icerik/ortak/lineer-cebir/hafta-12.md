# 12. Hafta: Özdeğer ve Özvektörler

## kolay

? coktan
A = [4 1; 2 3] matrisinin özdeğerleri nelerdir?
* 2 ve 5
- 1 ve 6
- 3 ve 4
- −2 ve −5
- 7 ve 10
> λ² − 7λ + 10 = 0. {{neden: Karakteristik denklemi iz ve determinant kullanarak yaz}}

? coktan
Üst üçgen [3 5 7; 0 −2 4; 0 0 6] matrisinin özdeğerleri nelerdir?
- 5, 4, 7
* 3, −2, 6
- 3, 5, 7
- 0, 0, 0
- 7, 4, 6
> Üçgen matriste özdeğerler köşegendedir.

? coktan
A tekil (det A = 0) ise aşağıdakilerden hangisi kesindir?
- 1 özdeğerdir
- Tüm özdeğerler sıfırdır
* 0 özdeğerdir
- Özdeğer yoktur
- −1 özdeğerdir
> det A = özdeğerlerin çarpımı.

? coktan
3 × 3 A'nın özdeğerleri 1, 2, 4 ise det A ve tr A nedir?
- det 7, tr 8
- det 8, tr 8
- det 7, tr 7
* det 8, tr 7
- det 1, tr 4
> Çarpım 8, toplam 7.

? coktan
v, A'nın λ = 3'e karşılık gelen özvektörü ise A²v nedir?
- 3v
- 6v
- v
- 0
* 9v
> A²v = λ²v. {{neden: Özvektör eşitliğine soldan bir kez daha A uygula}}

? dy
Sıfır vektörü bir özvektör olarak kabul edilir.
= yanlış
> Tanım gereği özvektör sıfırdan farklıdır.

? klasik
A = [4 1; 2 3] matrisinin özdeğerlerini ve her özdeğere karşılık gelen özvektörleri bulunuz. Sonucu iz ve determinantla kontrol ediniz.
= det(A − λI) = (4 − λ)(3 − λ) − 2 = λ² − 7λ + 10 = (λ − 2)(λ − 5). λ = 5: A − 5I = [−1 1; 2 −2] ⇒ −x + y = 0 ⇒ v = (1, 1). λ = 2: A − 2I = [2 1; 2 1] ⇒ 2x + y = 0 ⇒ v = (1, −2). Kontrol: A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2) ✓. tr: 2 + 5 = 7 ✓, det: 10 ✓. Puanlama: karakteristik denklem 3, özdeğerler 2, özvektörler 4, kontrol 1. {{neden: Karakteristik polinomu açıp çarpanlarına ayır ¦ İlk özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin bağımsız satırından denklemi yaz ¦ Denklemi sağlayan sıfırdan farklı bir özvektör seç ¦ İkinci özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin satırından bileşen denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı bir özvektör seç ¦ Özvektör eşitliğini, iz toplamını ve determinant çarpımını doğrula}}
> Özvektörler tek değildir; her sıfırdan farklı katı da kabul edilir.

? klasik
A = [5 −2; 6 −2] matrisinin özdeğer ve özvektörlerini bulunuz.
= det(A − λI) = (5 − λ)(−2 − λ) + 12 = λ² − 3λ − 10 + 12 = λ² − 3λ + 2 = (λ − 1)(λ − 2). λ = 1: [4 −2; 6 −3] ⇒ 2x − y = 0 ⇒ v = (1, 2). λ = 2: [3 −2; 6 −4] ⇒ 3x − 2y = 0 ⇒ v = (2, 3). Kontrol: A(2, 3) = (10 − 6, 12 − 6) = (4, 6) = 2(2, 3) ✓. Puanlama: karakteristik polinom 3, özdeğerler 2, özvektörler 4, kontrol 1. {{neden: Karakteristik polinomu açıp çarpanlarına ayır ¦ İlk özdeğeri A − λI matrisinde yerine koy ¦ İlk satırı sadeleştirip bileşen denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı bir özvektör seç ¦ İkinci özdeğeri A − λI matrisinde yerine koy ¦ İlk satırdan homojen bileşen denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı bir özvektör seç ¦ Bulunan özvektörü A ile çarpıp doğrula}}
> tr = 3 = 1 + 2, det = −10 + 12 = 2 = 1·2 ✓. {{neden: Özdeğerlerin toplamını ize, çarpımını determinanta eşitleyerek doğrula}}

? klasik
Özdeğer ve özvektör tanımlarını yazınız. Özdeğerlerin neden det(A − λI) = 0 denkleminin kökleri olduğunu açıklayınız.
= Av = λv, v ≠ 0 ⇒ λ özdeğer, v özvektör. Av = λv ⇔ (A − λI)v = 0. Bu homojen sistemin sıfırdan farklı çözümü olması için A − λI tekil olmalı ⇔ det(A − λI) = 0. Puanlama: tanımlar 4, açıklama 6. {{neden: Özdeğer ve özvektör tanım denklemini yaz ¦  ¦ Terimleri tek tarafta toplayıp v parantezine al}}
> Bu nedenle özdeğerler, A − λI'yı tekil yapan λ değerleridir.

? klasik
A = [1 2 0; 2 1 0; 0 0 3] matrisinin özdeğerlerini ve öz uzaylarının tabanlarını bulunuz.
= Blok yapı: det(A − λI) = [(1 − λ)² − 4](3 − λ) = (λ − 3)(λ + 1)(3 − λ) ⇒ λ = −1, 3, 3. λ = −1: A + I = [2 2 0; 2 2 0; 0 0 4] ⇒ x + y = 0, z = 0 ⇒ E₋₁ = span{(1, −1, 0)}. λ = 3: A − 3I = [−2 2 0; 2 −2 0; 0 0 0] ⇒ x = y, z serbest ⇒ E₃ = span{(1, 1, 0), (0, 0, 1)}. Puanlama: karakteristik polinom 3, özdeğerler 2, öz uzaylar 5. {{neden: Blok köşegen determinantını iki blok determinantının çarpımı olarak aç ¦ Çarpanları sıfıra eşitleyerek özdeğerleri bul ¦ İlk özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin satırlarından bileşen denklemlerini yaz ¦ Çözüm kümesini tek taban vektörünün gerdiği uzay yap ¦ İkinci özdeğeri A − λI matrisinde yerine koy ¦ Tek bağımsız satırdan ilişkiyi yazıp serbest değişkeni belirle ¦ İki serbest değişkene karşılık gelen taban vektörlerini yaz}}
> Simetrik matris: farklı özdeğerlerin özvektörleri diktir: (1, −1, 0)·(1, 1, 0) = 0 ✓.

? klasik
Döndürme matrisi R = [0 −1; 1 0]'ın (90°) gerçek özdeğeri olmadığını gösteriniz; bunu geometrik olarak yorumlayınız. Karmaşık özdeğerleri bulunuz.
= det(R − λI) = λ² + 1 = 0 ⇒ gerçek kök yok; λ = ±i. Geometrik: 90° döndürme hiçbir sıfırdan farklı vektörün yönünü korumaz; bu yüzden gerçek özvektör yoktur. Puanlama: karakteristik denklem 4, yorum 3, karmaşık kökler 3. {{neden: Döndürme matrisinin karakteristik denklemini kur ¦ Kare negatif olamayacağından gerçek kök olmadığını ve karmaşık kökleri yaz}}
> Karmaşık özdeğerler dönme hareketini temsil eder (titreşim, salınım).

? klasik
A tersinir ve Av = λv (v ≠ 0) ise (a) λ ≠ 0 olduğunu, (b) A⁻¹v = (1/λ)v olduğunu, (c) (A + 3I)v = (λ + 3)v olduğunu gösteriniz.
= (a) λ = 0 olsaydı Av = 0 ⇒ v = A⁻¹0 = 0, çelişki. (b) Av = λv ⇒ A⁻¹ ile soldan çarp: v = λA⁻¹v ⇒ A⁻¹v = (1/λ)v. (c) (A + 3I)v = Av + 3v = λv + 3v = (λ + 3)v. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Olmayana ergi için özdeğeri sıfır varsay ¦ İki tarafı soldan A⁻¹ ile çarpıp çelişki çıkar ¦ Özvektör tanımından başla ¦  ¦ İki tarafı sıfırdan farklı λ'ya böl ¦ Matrisi dağıtıp Av yerine λv yaz ve v parantezine al}}
> Özvektörler aynı kalır, özdeğerler fonksiyona göre dönüşür.

## orta

? coktan
[3 1; 0 3] matrisinde λ = 3'ün geometrik katlılığı kaçtır?
* 1
- 0
- 2
- 3
- 6
> A − 3I = [0 1; 0 0], sıfır uzayı 1 boyutlu.

? coktan
[2 1 1; 1 2 1; 1 1 2] matrisinin en büyük özdeğeri ve özvektörü nedir?
- 2, (1, 0, 0)
* 4, (1, 1, 1)
- 3, (1, 1, 0)
- 1, (1, −1, 0)
- 6, (1, 2, 1)
> Satır toplamları 4 ⇒ A(1, 1, 1) = 4(1, 1, 1). {{neden: Her satırdaki elemanların toplamının eşit olduğunu gör ¦ Birlerden oluşan vektörle çarpımda satır toplamlarının geldiğini kullan}}

? coktan
A'nın özdeğerleri 2 ve −3 ise A² + A'nın özdeğerleri nelerdir?
- 4 ve 9
- 2 ve −3
* 6 ve 6
- 6 ve −6
- 4 ve −3
> λ² + λ: 4 + 2 = 6, 9 − 3 = 6. {{neden: Her özdeğeri aynı matris polinomunda yerine koy}}

? coktan
Cayley–Hamilton teoremine göre A = [4 1; 2 3] için hangisi doğrudur?
- A² = 7A + 10I
- A² = I
- A² + 7A + 10I = 0
* A² − 7A + 10I = 0
- A² − 10A + 7I = 0
> p(λ) = λ² − 7λ + 10. {{neden: İz ve determinantla karakteristik polinomu yaz}}

? coktan
A ve Aᵀ için hangisi her zaman doğrudur?
- Aynı özvektörlere sahiptir
- Özdeğerleri ters işaretlidir
- Özdeğerleri terstir
- Hiçbir ilişki yoktur
* Aynı özdeğerlere sahiptir
> det(Aᵀ − λI) = det(A − λI)ᵀ. {{neden: Transpozun determinantı değiştirmediğinden karakteristik polinomların eşitliğini çıkar}}

? dy
Farklı özdeğerlere karşılık gelen özvektörler her zaman lineer bağımsızdır.
= doğru
> Klasik teorem; köşegenleştirmenin temelidir.

? klasik
A = [2 0 0; 1 2 1; −1 0 1] matrisinin özdeğerlerini, öz uzay tabanlarını ve her özdeğerin cebirsel ve geometrik katlılığını bulunuz.
= 1. satır boyunca: det(A − λI) = (2 − λ)·det[2 − λ 1; 0 1 − λ] = (2 − λ)²(1 − λ) ⇒ λ = 2 (cebirsel 2), λ = 1 (cebirsel 1). λ = 1: A − I = [1 0 0; 1 1 1; −1 0 0] ⇒ x = 0, y + z = 0 ⇒ E₁ = span{(0, −1, 1)}, geometrik 1. λ = 2: A − 2I = [0 0 0; 1 0 1; −1 0 −1] ⇒ x + z = 0, y serbest ⇒ E₂ = span{(0, 1, 0), (−1, 0, 1)}, geometrik 2. Puanlama: karakteristik polinom 3, E₁ 2, E₂ 3, katlılıklar 2. {{neden: İlk satırdan kofaktör açılımıyla karakteristik polinomu bul ¦ Kökleri ve polinomdaki üslerinden cebirsel katlılıkları oku ¦ İlk özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin satırlarından bileşen denklemlerini çıkar ¦ Tek serbest değişkenden öz uzay tabanını ve boyutunu yaz ¦ İkinci özdeğeri A − λI matrisinde yerine koy ¦ Bağımsız satırdan denklemi yazıp serbest değişkeni belirle ¦ İki serbest değişkenden öz uzay tabanını ve boyutunu yaz}}
> Her özdeğerde geometrik = cebirsel olduğundan bu matris köşegenleştirilebilir (13. hafta).

? klasik
A = [3 1; 0 3] için özdeğerleri, öz uzayı ve katlılıkları bulunuz. Bu matrisin "eksik" olmasının anlamını açıklayınız.
= Üst üçgen ⇒ λ = 3 (cebirsel 2). A − 3I = [0 1; 0 0] ⇒ y = 0, x serbest ⇒ E₃ = span{(1, 0)}, geometrik 1. Anlam: ℝ² için iki bağımsız özvektör bulunamaz; özvektörlerden oluşan bir taban yoktur ⇒ matris köşegenleştirilemez. Puanlama: özdeğer 2, öz uzay 4, katlılıklar 2, yorum 2. {{neden: Matrisin üst üçgen yapıda olduğunu belirle ¦ Köşegen elemanlardan özdeğeri ve cebirsel katlılığını oku ¦ Özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin tek sıfır olmayan satırından denklemi yaz ¦ Serbest değişkenden öz uzay tabanını ve boyutunu yaz ¦ Geometrik katlılık cebirsel katlılıktan küçük olduğundan sonucu çıkar}}
> Kayma (shear) dönüşümleri bu türdendir.

? klasik
Cayley–Hamilton teoremini A = [4 1; 2 3] için doğrulayınız ve bu teoremi kullanarak A⁻¹ ve A³'ü A ile I cinsinden yazınız.
= p(λ) = λ² − 7λ + 10. A² = [16 + 2  4 + 3; 8 + 6  2 + 9] = [18 7; 14 11]. A² − 7A + 10I = [18 − 28 + 10  7 − 7; 14 − 14  11 − 21 + 10] = 0 ✓. A(A − 7I) = −10I ⇒ A⁻¹ = (7I − A)/10 = (1/10)[3 −1; −2 4]. A³ = A·A² = A(7A − 10I) = 7A² − 10A = 7(7A − 10I) − 10A = 39A − 70I. Puanlama: doğrulama 3, A⁻¹ 4, A³ 3. {{neden: İz ve determinantla karakteristik polinomu yaz ¦ A matrisini kendisiyle çarp ¦ Karakteristik polinomda A'yı yerine koyup sıfır çıktığını doğrula ¦ Sabit terimi karşıya atıp sol tarafı A parantezine al ¦ Birim matris eşitliğinden A'nın tersini çek ¦ A² yerine karakteristik eşitlikten gelen ifadeyi iki kez koy}}
> Kontrol: (1/10)[3 −1; −2 4] = (1/det A)[3 −1; −2 4] ✓ (det A = 10).

? klasik
İki şehir arasındaki göç modeli T = [0,9 0,2; 0,1 0,8] (sütun toplamları 1) ile veriliyor. (a) λ = 1'in özdeğer olduğunu gösterip özvektörünü bulunuz. (b) Diğer özdeğeri bulunuz. (c) Toplam nüfus 1000 ise uzun vadeli dağılımı bulunuz.
= (a) T − I = [−0,1 0,2; 0,1 −0,2] ⇒ −x + 2y = 0 ⇒ v = (2, 1). (b) tr = 1,7 = 1 + λ₂ ⇒ λ₂ = 0,7. (c) Tᵏx₀ = c₁(2, 1) + c₂(0,7)ᵏv₂ ⇒ ikinci terim sönümlenir; dağılım (2, 1) yönünde, toplam 1000 ⇒ (2000/3, 1000/3) ≈ (667, 333). Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Özdeğer bir için T − I matrisini oluştur ¦ Homojen sistemin satırından bileşen denklemini yaz ¦ Denklemi sağlayan sıfırdan farklı özvektörü seç ¦ Özdeğerler toplamının ize eşitliğini kullan ¦ İz eşitliğinden ikinci özdeğeri çek ¦ Başlangıç vektörünü özvektör tabanında açıp k kez uygula ¦ Mutlak değeri birden küçük özdeğerin kuvveti sıfıra gider ¦ Özvektörü bileşen toplamı bin olacak biçimde ölçekle}}
> Sütun toplamı 1 olan (stokastik) matrislerin her zaman λ = 1 özdeğeri vardır.

? klasik
A = [2 1 1; 1 2 1; 1 1 2] matrisinin özdeğerlerini, A − I'nın rankından yararlanarak bulunuz.
= A − I = [1 1 1; 1 1 1; 1 1 1], rank 1 ⇒ dim N(A − I) = 2 ⇒ λ = 1 en az 2 katlı. tr A = 6 = 1 + 1 + λ₃ ⇒ λ₃ = 4. Kontrol: A(1, 1, 1) = (4, 4, 4) ✓. det A = 1·1·4 = 4 (doğrudan: 2(4 − 1) − 1(2 − 1) + 1(1 − 2) = 6 − 1 − 1 = 4 ✓). E₁ = {x + y + z = 0}. Puanlama: rank argümanı 4, iz 3, kontroller 3. {{neden: Tüm satırlar aynı olduğundan A − I rankını belirle ¦ Boyut teoremiyle sıfır uzayı boyutunu bul ¦ Geometrik katlılık cebirsel katlılıktan küçük eşit olduğundan çıkar ¦ Özdeğerler toplamını matrisin izine eşitle ¦ İz denkleminden üçüncü özdeğeri çek ¦ Birlerden oluşan vektörle çarpıp büyük özdeğeri doğrula ¦ Özdeğerler çarpımını doğrudan determinantla karşılaştır ¦ A − I matrisinin sıfır uzayı denklemini yaz}}
> Karakteristik polinomu açmadan, yapıdan özdeğer bulmak sınavda büyük zaman kazandırır.

## zor

? coktan
A nilpotent (Aᵏ = 0) ise özdeğerleri nelerdir?
* Yalnızca 0
- Yalnızca 1
- ±1
- Herhangi bir sayı
- Gerçek değil
> λᵏ = 0. {{neden: Aᵏv ifadesini hem sıfıra hem λᵏv'ye eşitle}}

? coktan
A ortogonal (AᵀA = I) ve λ gerçek özdeğer ise λ nedir?
- 0
* 1 veya −1
- Herhangi bir pozitif sayı
- 2
- Yalnızca 1
> ‖Av‖ = ‖v‖ ⇒ |λ| = 1. {{neden: Ortogonal matrisin vektör uzunluğunu koruduğunu kullan ¦ Av yerine λv yazıp sıfırdan farklı normu sadeleştir}}

? coktan
A ve B n × n ise AB ve BA için hangisi doğrudur?
- Aynı özvektörlere sahiptir
- AB = BA
* Aynı özdeğerlere sahiptir
- Özdeğerleri terstir
- İzleri farklıdır
> Karakteristik polinomları aynıdır.

? coktan
3 × 3 A'nın özdeğerleri 1, 2, 3 ise det(A² − I) kaçtır?
- 6
- 24
- 36
* 0
- 48
> A² − I'nın özdeğerleri 0, 3, 8.

? coktan
Gerçek 3 × 3 bir matrisin kaç tane gerçek özdeğeri olmak zorundadır (katlılık sayılarak en az)?
- 0
- 2
- 3
- Belirlenemez
* 1
> Tek dereceli gerçek polinomun en az bir gerçek kökü vardır.

? dy
Gerçek simetrik matrislerin tüm özdeğerleri gerçektir.
= doğru
> Spektral teoremin ilk kısmı.

? klasik
λ₁ ≠ λ₂ özdeğerlerine karşılık gelen v₁, v₂ özvektörlerinin lineer bağımsız olduğunu ispatlayınız.
= c₁v₁ + c₂v₂ = 0 (1) olsun. A uygula: c₁λ₁v₁ + c₂λ₂v₂ = 0 (2). (1)'i λ₂ ile çarpıp (2)'den çıkar: c₁(λ₁ − λ₂)v₁ = 0. λ₁ ≠ λ₂ ve v₁ ≠ 0 ⇒ c₁ = 0. (1)'den c₂v₂ = 0 ⇒ c₂ = 0. Puanlama: kurulum 3, eliminasyon 5, sonuç 2. {{neden: Lineer bağımsızlık tanımı için sıfır bileşimi kur ¦ Eşitliğin iki tarafına A uygulayıp Av yerine λv yaz ¦ v₂ terimini yok etmek için iki denklemi birleştir ¦  ¦ Çarpım sıfır olduğu için ilk katsayıyı sıfır çıkar ¦ İlk katsayıyı ilk denklemde yerine koy ¦ v₂ sıfırdan farklı olduğundan ikinci katsayıyı sıfır çıkar}}
> Aynı fikir tümevarımla k farklı özdeğere genelleşir.

? klasik
(a) A'nın özdeğerlerinin toplamının tr A, çarpımının det A olduğunu 2 × 2 için gösteriniz. (b) 3 × 3 A'nın özdeğerleri 1, 2, 3 ise det(A² − I), tr(A⁻¹) ve det(A + I) değerlerini bulunuz.
= (a) A = [a b; c d]: det(A − λI) = λ² − (a + d)λ + (ad − bc). Vieta: λ₁ + λ₂ = a + d = tr A, λ₁λ₂ = ad − bc = det A. (b) A² − I'nın özdeğerleri λ² − 1: 0, 3, 8 ⇒ det = 0. A⁻¹'in özdeğerleri 1, 1/2, 1/3 ⇒ tr = 11/6. A + I: 2, 3, 4 ⇒ det = 24. Puanlama: (a) 4, (b) her biri 2. {{neden: Genel iki çarpı iki matrisin karakteristik polinomunu aç ¦ Kökler toplamı ve çarpımı formüllerini katsayılara uygula ¦ Her özdeğeri polinom ifadesinde yerine koy ¦ Özdeğerler çarpımında sıfır bulunduğundan determinantı yaz ¦ Ters matrisin özdeğerleri olarak çarpmaya göre tersleri al ¦ Ters matrisin özdeğerlerini toplayarak izi bul ¦ Her özdeğere bir ekleyerek A + I özdeğerlerini bul ¦ A + I özdeğerlerini çarparak determinantı bul}}
> Matris fonksiyonlarının özdeğerleri, özdeğerlerin fonksiyonlarıdır.

? klasik
A ortogonal (AᵀA = I) ve gerçek bir özdeğeri λ ise |λ| = 1 olduğunu gösteriniz. 3 × 3 bir döndürme matrisinin neden λ = 1 özdeğerine sahip olduğunu fiziksel olarak açıklayınız.
= Av = λv ⇒ ‖Av‖² = (Av)ᵀ(Av) = vᵀAᵀAv = vᵀv = ‖v‖². Ayrıca ‖Av‖² = λ²‖v‖² ⇒ λ² = 1 ⇒ |λ| = 1. 3 × 3 döndürme: bir eksen etrafında dönüş, eksen üzerindeki vektörler sabit kalır ⇒ Av = v ⇒ λ = 1 ve özvektör dönme eksenidir. Puanlama: ispat 6, fiziksel yorum 4. {{neden: Özvektör tanımından başla ¦ Norm karesini iç çarpımla açıp AᵀA yerine I yaz ¦ Av yerine λv koyup skalerin karesini dışarı çıkar ¦ İki norm ifadesini eşitleyip sıfırdan farklı norm karesini sadeleştir ¦ İki tarafın karekökünü al ¦ Dönme eksenindeki vektörün sabit kalmasını denklemle yaz ¦ Sabit kalan vektörün özdeğerinin bir olduğunu yorumla}}
> Euler'in döndürme teoremi: her 3 boyutlu dönme bir eksen etrafındadır.

? klasik
A = [4 0 1; 2 3 2; 1 0 4] matrisinin özdeğer ve özvektörlerini bulunuz.
= 2. sütun boyunca: det(A − λI) = (3 − λ)·det[4 − λ 1; 1 4 − λ] = (3 − λ)[(4 − λ)² − 1] = (3 − λ)(3 − λ)(5 − λ) ⇒ λ = 3 (çift), 5. λ = 5: A − 5I = [−1 0 1; 2 −2 2; 1 0 −1] ⇒ x = z, −2y + 2x + 2z = 0 ⇒ y = 2x ⇒ v = (1, 2, 1). λ = 3: A − 3I = [1 0 1; 2 0 2; 1 0 1] ⇒ x + z = 0, y serbest ⇒ E₃ = span{(0, 1, 0), (−1, 0, 1)}. Kontrol: A(1, 2, 1) = (5, 10, 5) ✓. Puanlama: karakteristik polinom 3, özdeğerler 1, özvektörler 5, kontrol 1. {{neden: İkinci sütundan kofaktör açılımı yapıp iki kare farkıyla ayır ¦ Çarpanları sıfıra eşitleyerek özdeğerleri oku ¦ İlk özdeğeri A − λI matrisinde yerine koy ¦ Homojen sistemin satırlarından bileşen denklemlerini yaz ¦ İlk eşitliği ikinci denklemde yerine koy ¦ Serbest değişkene değer verip özvektörü yaz ¦ İkinci özdeğeri A − λI matrisinde yerine koy ¦ Tek bağımsız satırdan denklemi yazıp serbest değişkeni belirle ¦ İki serbest değişkene karşılık gelen taban vektörlerini yaz ¦ Özvektörü A ile çarpıp özdeğer katını doğrula}}
> tr = 11 = 3 + 3 + 5 ✓; det = 45 = 3·3·5. {{neden: Köşegen toplamını özdeğerler toplamıyla karşılaştır ¦ Determinantı özdeğerler çarpımıyla karşılaştır}}

? klasik
A ve B n × n matrisler olsun. (a) AB ve BA'nın aynı özdeğerlere sahip olduğunu, A tersinir varsayımıyla (BA = A⁻¹(AB)A) gösteriniz. (b) A = [1 0; 0 0], B = [0 1; 0 0] için AB ve BA'yı hesaplayıp özdeğerlerini karşılaştırınız; özvektörlerin aynı olup olmadığını inceleyiniz.
= (a) BA = A⁻¹(AB)A ⇒ AB ve BA benzer ⇒ aynı karakteristik polinom ⇒ aynı özdeğerler. (b) AB = [0 1; 0 0], BA = [0 0; 0 0]. İkisinin de özdeğerleri 0, 0 (aynı). Ama BA = 0'ın öz uzayı ℝ² (her vektör), AB'ninki span{(1, 0)} ⇒ özvektörler/öz uzaylar farklı; ayrıca benzer de değiller (A tekil). Puanlama: (a) 4, (b) 6. {{neden: A tersinir olduğundan benzerlik eşitliğini doğrudan yaz ¦ Benzerlik tanımı gereği iki çarpımın benzer olduğunu çıkar ¦ Benzer matrislerin karakteristik polinomları eşittir ¦ Eşit karakteristik polinomların kökleri de aynıdır ¦ Verilen A ve B matrislerini iki sırada çarp}}
> AB ve BA'nın özdeğerleri A tekil olsa bile aynıdır (genel ispat süreklilik veya blok matrislerle yapılır).

## kolay

? klasik
Bir vektörün verilen matrisin özvektörü olup olmadığını nasıl kontrol edersiniz? A = [1 2; 3 2] için (a) v = (2, 3), (b) w = (1, 1), (c) u = (1, −1) vektörlerini inceleyiniz.
= Av hesaplanır; Av = λv biçimindeyse özvektördür. (a) A(2, 3) = (2 + 6, 6 + 6) = (8, 12) = 4(2, 3) ⇒ özvektör, λ = 4. (b) A(1, 1) = (3, 5); (1, 1)'in katı değil ⇒ özvektör değil. (c) A(1, −1) = (1 − 2, 3 − 2) = (−1, 1) = −1·(1, −1) ⇒ özvektör, λ = −1. Puanlama: yöntem 1, (a) 3, (b) 3, (c) 3. {{neden:  ¦ Matrisi vektörle çarpıp vektörün katı biçiminde yaz ¦ Çarpım vektörün katı çıktığından özvektör ve özdeğeri belirle ¦ Matrisi vektörle çarpıp bileşen oranlarının farklı olduğunu gör ¦ Katı olmadığından özvektör olmadığını çıkar ¦ Matrisi vektörle çarpıp vektörün katı biçiminde yaz ¦ Çarpım vektörün katı çıktığından özvektör ve özdeğeri belirle}}
> Kontrol: tr A = 3 = 4 + (−1) ✓, det A = −4 = 4·(−1) ✓.

## kolay

? klasik
Üçgen bir matrisin özdeğerlerinin köşegen elemanları olduğunu gösteriniz. A = [2 7 −1; 0 5 3; 0 0 2] için özdeğerleri, cebirsel katlılıkları ve det A ile tr A'yı yazınız.
= A − λI de üçgendir; determinantı köşegen çarpımıdır: (a₁₁ − λ)(a₂₂ − λ)⋯(aₙₙ − λ) ⇒ kökler köşegen elemanlar. Örnek: (2 − λ)²(5 − λ) ⇒ λ = 2 (cebirsel 2), λ = 5 (cebirsel 1). det A = 2·5·2 = 20, tr A = 9. Puanlama: ispat 4, özdeğerler 3, det ve iz 3. {{neden:  ¦ Her çarpanı sıfıra eşitleyerek özdeğerleri çıkar ¦ Verilen üçgen matrisin köşegen elemanlarından karakteristik polinomu yaz ¦ Kökleri ve üslerinden cebirsel katlılıkları oku ¦ Özdeğerleri çarpıp determinantı, toplayıp izi bul}}
> Gauss eliminasyonu özdeğerleri korumaz; yalnızca başlangıçta üçgen olan matrislerde bu kısa yol geçerlidir.

## orta

? klasik
A'nın özdeğerleri 2 ve −1, karşılık gelen özvektörleri v₁ = (1, 1) ve v₂ = (1, −2) ise A'yı bulunuz. x = (3, 0) için A⁵x'i özvektörlerle hesaplayınız.
= A = PDP⁻¹, P = [1 1; 1 −2], D = diag(2, −1), P⁻¹ = (1/(−3))[−2 −1; −1 1] = (1/3)[2 1; 1 −1]. A = [2 −1; 2 2]·(1/3)[2 1; 1 −1] = (1/3)[3 3; 6 0] = [1 1; 2 0]. x = (3, 0) = 2v₁ + v₂ (2 + 1 = 3, 2 − 2 = 0). A⁵x = 2·2⁵v₁ + (−1)⁵v₂ = 64(1, 1) − (1, −2) = (63, 66). Puanlama: A 5, ayrıştırma 2, A⁵x 3. {{neden: Özvektörleri P'ye, özdeğerleri D'ye yazıp P⁻¹'i bul ¦ Önce PD'yi sonra P⁻¹'i çarparak A'yı oluştur ¦ Verilen x vektörünü özvektörlerin lineer bileşimi olarak yaz ¦ Her özvektörü kendi özdeğerinin beşinci kuvvetiyle çarp}}
> Kontrol: A(1, 1) = (2, 2) ✓, A(1, −2) = (−1, 2) ✓.

## zor

? klasik
Gerçek simetrik 2 × 2 bir A = [a b; b c] matrisinin özdeğerlerinin her zaman gerçek olduğunu diskriminant yardımıyla gösteriniz. Özdeğerler hangi durumda eşittir?
= det(A − λI) = λ² − (a + c)λ + (ac − b²). Diskriminant Δ = (a + c)² − 4(ac − b²) = a² + 2ac + c² − 4ac + 4b² = (a − c)² + 4b² ≥ 0 ⇒ özdeğerler gerçek. Eşitlik ⇔ Δ = 0 ⇔ a = c ve b = 0 ⇔ A = aI. Puanlama: karakteristik polinom 3, diskriminant 5, eşitlik durumu 2. {{neden: Simetrik matrisin karakteristik polinomunu aç ¦ Diskriminantı açıp tam kareler toplamı biçiminde yaz ¦ Diskriminant negatif olmadığından köklerin gerçek olduğunu çıkar ¦ İki karenin toplamı sıfırken her terimi sıfıra eşitle}}
> Genel n × n için ispat karmaşık iç çarpımla yapılır (spektral teorem).
