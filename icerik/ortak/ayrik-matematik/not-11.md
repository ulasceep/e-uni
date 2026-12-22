# Bağıntılar ve Özellikleri

Veritabanı tabloları, sosyal ağdaki "takip eder" ilişkisi, "a, b'yi böler", "x ≤ y" — hepsi **bağıntıdır**. Bu hafta bağıntıların
tanımını ve gösterimlerini (küme, matris, yönlü graf), dört temel özelliği (yansıma, simetri, ters simetri, geçişme), bileşkeyi ve
kapanışları (özellikle geçişmeli kapanış, Warshall algoritması) öğreneceğiz. Vizelerde "verilen bağıntının özelliklerini gerekçesiyle
belirleyin" sorusu neredeyse kesin çıkar.

## 1. Tanım ve gösterimler

A'dan B'ye bir **bağıntı** R ⊆ A × B. (a, b) ∈ R yerine **a R b** yazılır. A üzerinde bağıntı: R ⊆ A × A.

- |A| = n ise A üzerindeki bağıntı sayısı: 2^(n²) (A × A'nın her alt kümesi). n = 3 ⇒ 512. {{neden:  ¦ Bağıntı sayısı formülünde n yerine değeri yaz}}
- Her fonksiyon bir bağıntıdır; tersi doğru değildir.

**Örnek**: A = {1, 2, 3, 4}, R = {(a, b) | a, b'yi böler} = {(1,1), (1,2), (1,3), (1,4), (2,2), (2,4), (3,3), (4,4)}.

**Matris gösterimi**: M_R[i][j] = 1 ⇔ (aᵢ, aⱼ) ∈ R.

```
      1 2 3 4
  1 [ 1 1 1 1 ]
  2 [ 0 1 0 1 ]
  3 [ 0 0 1 0 ]
  4 [ 0 0 0 1 ]
```

**Yönlü graf (digraf)**: her eleman bir düğüm, (a, b) ∈ R ise a → b oku; (a, a) için düğümde **döngü** (loop).

## 2. Dört temel özellik (A üzerinde R)

| Özellik | Tanım | Matris | Graf |
|---|---|---|---|
| **Yansıma** | ∀a (a, a) ∈ R | Köşegen tamamen 1 | Her düğümde döngü |
| **Simetri** | (a, b) ∈ R → (b, a) ∈ R | M = Mᵀ | Her ok çift yönlü |
| **Ters simetri** | (a, b) ∈ R ∧ (b, a) ∈ R → a = b | i ≠ j için M[i][j] ve M[j][i] birlikte 1 değil | Farklı düğümler arasında çift yönlü ok yok |
| **Geçişme** | (a, b) ∈ R ∧ (b, c) ∈ R → (a, c) ∈ R | M ⊙ M ≤ M (Boole çarpımı) | a → b → c varsa a → c |

**Örnekler (ℤ üzerinde)**:
- ≤: yansıyan, ters simetrik, geçişmeli (simetrik değil).
- <: yansımasız, ters simetrik (boş yere), geçişmeli.
- =: yansıyan, simetrik, ters simetrik, geçişmeli.
- "a ≡ b (mod 3)": yansıyan, simetrik, geçişmeli (denklik bağıntısı — gelecek hafta).
- "a | b" (ℤ⁺ üzerinde): yansıyan, ters simetrik, geçişmeli.

> ⚠️ **Simetrik ve ters simetrik** birbirinin zıttı değildir: = ikisi birden, {(1,2),(2,1),(1,3)} hiçbiridir.
> ⚠️ **Boş bağıntı** simetrik, ters simetrik ve geçişmelidir (koşullar boş yere doğru); A ≠ ∅ ise yansıyan değildir.
> ⚠️ Yansıma için **her** a için (a, a) gerekir; tek bir eksik bozar.

**Vize tipi örnek**: A = {1, 2, 3, 4}, R = {(1,1), (1,2), (2,1), (2,2), (3,4), (4,1), (4,4)}: {{neden: -}}
- Yansıyan değil: (3, 3) ∉ R.
- Simetrik değil: (3, 4) ∈ R ama (4, 3) ∉ R.
- Ters simetrik değil: (1, 2) ve (2, 1) ∈ R, 1 ≠ 2.
- Geçişmeli değil: (3, 4), (4, 1) ∈ R ama (3, 1) ∉ R.

**Sayılar** (|A| = n): yansıyan 2^(n² − n); simetrik 2^(n(n + 1)/2); ters simetrik 2ⁿ · 3^(n(n − 1)/2); hem yansıyan hem simetrik 2^(n(n − 1)/2).
(n = 3: 64, 64, 216, 8.) {{neden: Köşegen elemanları sabit tutulur, kalan ikililer serbestçe seçilir ¦ Köşegen ve üst üçgen seçimleri alt üçgeni belirler ¦ Köşegen serbest, her farklı çift için üç seçenek var ¦ Köşegen zorunlu, yalnızca üst üçgendeki ikililer serbest seçilir ¦ Formüllerde n yerine verilen eleman sayısını koy}}

## 3. Bağıntılarla işlemler ve bileşke

Bağıntılar küme olduğundan ∪, ∩, −, tümleyen uygulanır. **Ters**: R⁻¹ = {(b, a) | (a, b) ∈ R}. {{neden: Her sıralı ikilideki bileşenlerin yerini değiştir}}

**Bileşke**: R ⊆ A × B, S ⊆ B × C için **S ∘ R** = {(a, c) | ∃b: (a, b) ∈ R ∧ (b, c) ∈ S}. (Önce R, sonra S.)

**Kuvvetler**: R¹ = R, Rⁿ⁺¹ = Rⁿ ∘ R. Rⁿ: "n adımda ulaşılabilir".

Örnek: R = {(1,2), (2,3), (3,4)} ⇒ R² = {(1,3), (2,4)}, R³ = {(1,4)}, R⁴ = ∅. {{neden:  ¦ Ortak ara eleman üzerinden ikilileri art arda bileştir}}

**Matrisle**: M_{S∘R} = M_R ⊙ M_S (Boole çarpımı: toplama yerine OR, çarpma yerine AND).

**Teorem**: R geçişmelidir ⇔ her n ≥ 1 için Rⁿ ⊆ R.

## 4. Kapanışlar

R'yi istenen özelliğe sahip **en küçük** üst bağıntıya genişletmek:

- **Yansımalı kapanış**: R ∪ Δ, Δ = {(a, a) | a ∈ A}. {{neden: Bağıntıya eksik olan tüm köşegen ikililerini ekle}}
- **Simetrik kapanış**: R ∪ R⁻¹.
- **Geçişmeli kapanış**: R* = R ∪ R² ∪ R³ ∪ … ∪ Rⁿ (|A| = n yeterli). Grafta: "a'dan b'ye yol varsa".

Örnek: R = {(1,2), (2,3), (3,4)} ⇒ R* = {(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)}. {{neden:  ¦ R ve tüm pozitif kuvvetlerinin birleşimini al}}

Örnek: R = {(1,2), (2,1), (2,3)} ⇒ R² = {(1,1), (1,3), (2,2)} ⇒ R* = {(1,1), (1,2), (1,3), (2,1), (2,2), (2,3)}. {{neden:  ¦ R bağıntısını kendisiyle bileştirerek iki adımlı yolları bul ¦ R ve kuvvetlerini birleştirerek geçişmeli kapanışı oluştur}}

**Warshall algoritması** (O(n³)):

```c
/* W başlangıçta M_R; sonunda geçişmeli kapanışın matrisi */
for (k = 0; k < n; k++)
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            W[i][j] = W[i][j] || (W[i][k] && W[k][j]);
```

k. adımda "ara düğüm olarak yalnızca ilk k düğümü kullanan yollar" eklenir.

## Sınavda nasıl çıkar?

- Verilen bağıntının (küme, matris veya graf) dört özelliğini **karşı örnekle** gerekçelendirme.
- Bağıntıyı matris ve graf olarak gösterme.
- Bileşke ve kuvvet hesabı (sıraya dikkat).
- Yansımalı / simetrik / geçişmeli kapanış; Warshall adımları.
- Belirli özellikteki bağıntıların sayısı.
