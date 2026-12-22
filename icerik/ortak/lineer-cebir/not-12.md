# Özdeğer ve Özvektörler

Bir matris çoğu vektörü hem döndürür hem uzatır. Ama bazı özel vektörler vardır ki matris onları **yalnızca ölçekler** — yönlerini
değiştirmez. Bunlara **özvektör**, ölçek çarpanına **özdeğer** denir. Titreşim frekansları, yapı stabilitesi, Markov zincirlerinin
uzun vadeli durumu, Google'ın PageRank'i, görüntü sıkıştırma ve diferansiyel denklem sistemleri — hepsi özdeğer problemleridir.

## 1. Tanım

A n × n olsun. **Av = λv** ve **v ≠ 0** ise λ **özdeğer**, v ona karşılık gelen **özvektördür**.

- v = 0 özvektör sayılmaz (her λ için A0 = λ0). Ama **λ = 0 özdeğer olabilir** (⇔ A tekil). {{neden: -}}
- Özvektörün her sıfırdan farklı katı da özvektördür.

**Kontrol**: A = [4 1; 2 3], v = (1, 1): Av = (5, 5) = 5v ⇒ λ = 5. {{neden: A matrisini v vektörüyle çarpıp v katı olduğunu gör ¦ Özdeğer tanımından katsayıyı λ olarak oku}}

## 2. Karakteristik denklem

Av = λv ⇔ (A − λI)v = 0. Sıfır olmayan çözüm ⇔ **det(A − λI) = 0** (**karakteristik denklem**).
p(λ) = det(A − λI) n. dereceden **karakteristik polinomdur**. {{neden: Terimleri tek tarafta toplayıp v parantezine al ¦ Homojen sistemde sıfır dışı çözüm için determinantı sıfırla ¦ }}

**Adımlar**: (1) det(A − λI) = 0'ı çöz → özdeğerler. (2) Her λ için (A − λI)v = 0'ın sıfır uzayı → özvektörler. {{neden: -}}

**Örnek**: A = [4 1; 2 3]: det [4 − λ 1; 2 3 − λ] = λ² − 7λ + 10 = (λ − 2)(λ − 5). {{neden: Köşegenden λ çıkarıp determinantı aç ve çarpanlara ayır}}
- λ = 5: A − 5I = [−1 1; 2 −2] ⇒ v = (1, 1). {{neden: Köşegenden λ değerini çıkararak matrisi kur ¦ Homojen sistemin sıfır uzayından özvektörü seç}}
- λ = 2: A − 2I = [2 1; 2 1] ⇒ 2x + y = 0 ⇒ v = (1, −2). {{neden: Köşegenden λ değerini çıkararak matrisi kur ¦ Aynı olan satırlardan tek doğrusal denklemi yaz ¦ Serbest değişkene değer verip özvektörü yaz}}

**2 × 2 kısa yol**: λ² − (tr A)λ + det A = 0. {{neden: İz ve determinantla karakteristik denklemi doğrudan yaz}}

## 3. Öz uzay

λ'ya karşılık gelen **öz uzay** E_λ = N(A − λI) (tüm özvektörler + 0). Alt uzaydır.

**3 × 3 örnek**: A = [2 0 0; 1 2 1; −1 0 1]: p(λ) = (2 − λ)·[(2 − λ)(1 − λ)] ⇒ λ = 1, 2, 2. {{neden: İlk satıra göre kofaktör açılımıyla determinantı al ¦ Çarpanları sıfırlayarak karakteristik polinomun köklerini oku}}
- λ = 1: E₁ = span{(0, −1, 1)}.
- λ = 2: A − 2I = [0 0 0; 1 0 1; −1 0 −1] ⇒ x + z = 0, y serbest ⇒ E₂ = span{(0, 1, 0), (−1, 0, 1)} (2 boyutlu). {{neden: Köşegenden λ değerini çıkararak matrisi kur ¦ Bağımlı satırları eleyip denklemi yaz, serbest değişkenleri belirle ¦ Her serbest değişken için taban vektörü yazıp öz uzayı ger}}

## 4. Cebirsel ve geometrik katlılık

- **Cebirsel katlılık**: λ'nın karakteristik polinomdaki kök katlılığı.
- **Geometrik katlılık**: dim E_λ.
- **1 ≤ geometrik ≤ cebirsel**.

Örnek: [3 1; 0 3]: λ = 3 cebirsel 2, ama A − 3I = [0 1; 0 0] ⇒ E₃ = span{(1, 0)}, **geometrik 1** (eksik özvektör).
Yukarıdaki 3 × 3 örnekte λ = 2 için ikisi de 2. {{neden: Üst üçgen matriste köşegenden λ okuyup matrisi kur ¦ Sıfır uzayın boyutunu bularak geometrik katlılığı belirle ¦ }}

## 5. İz, determinant ve özel matrisler

Özdeğerler λ₁, …, λₙ (katlılıklarıyla, karmaşık olabilir) ise:
- **λ₁ + λ₂ + … + λₙ = tr A**, {{neden: Özdeğerler toplamı matrisin izine eşittir}}
- **λ₁ · λ₂ · … · λₙ = det A** ⇒ **A tekil ⇔ 0 özdeğer**. {{neden: Özdeğerler çarpımı matrisin determinantına eşittir ¦ Determinantın sıfır olması bir özdeğerin sıfır olmasını gerektirir}}

Kontrol: [4 1; 2 3]: 2 + 5 = 7 = tr, 2·5 = 10 = det ✓.

- **Üçgen (köşegen) matrisin özdeğerleri köşegen elemanlarıdır**.
- **Simetrik gerçek matrisin** özdeğerleri **gerçektir**, farklı özdeğerlere ait özvektörleri **diktir**.
  [2 1 1; 1 2 1; 1 1 2]: λ = 4 (v = (1, 1, 1)), λ = 1 (çift; v ⊥ (1, 1, 1)).
- **Döndürme** [0 −1; 1 0]: λ² + 1 = 0 ⇒ λ = ±i — gerçek özvektör yok (hiçbir vektör yönünü korumaz). {{neden: İz ve determinantla karakteristik denklemi kur ¦ Kökler karmaşık çıktığından gerçek özdeğer bulunmaz}}

## 6. Özdeğerlerin cebiri

Av = λv ise:
- **Aᵏv = λᵏv** (Aᵏ'nın özdeğeri λᵏ),
- A tersinirse **A⁻¹v = (1/λ)v**,
- **(A + cI)v = (λ + c)v**, **(cA)v = cλv**, {{neden: Özdeğer tanımında Av yerine λv yazıp paranteze al}}
- Aᵀ'nin özdeğerleri A'nınkilerle aynıdır (özvektörler farklı olabilir).
- **Farklı özdeğerlere ait özvektörler lineer bağımsızdır.**

**Cayley–Hamilton teoremi**: Her kare matris kendi karakteristik polinomunu sağlar: p(A) = 0.
[4 1; 2 3]: A² − 7A + 10I = 0 ⇒ A⁻¹ = (7I − A)/10. {{neden: Karakteristik polinomda λ yerine A matrisini koy ¦ İki tarafı ters matrisle çarpıp A⁻¹ terimini yalnız bırak}}

## Sınavda nasıl çıkar?

- 2 × 2 ve 3 × 3 özdeğer/özvektör hesabı; öz uzay tabanı.
- Cebirsel/geometrik katlılık karşılaştırması.
- tr ve det ile özdeğer kontrolü; A², A⁻¹, A + cI'nın özdeğerleri.
- İspatlar: farklı özdeğerlerin özvektörleri bağımsızdır; tekil ⇔ 0 özdeğer; Cayley–Hamilton uygulaması.
