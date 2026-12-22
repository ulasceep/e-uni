# Denklik ve Sıralama Bağıntıları

Geçen hafta bağıntıların özelliklerini gördük. İki özellik kombinasyonu özellikle önemlidir: **yansıyan + simetrik + geçişmeli** olan
**denklik bağıntıları** nesneleri "aynı sayılanlar" sınıflarına ayırır (mod aritmetiği, hash kovaları); **yansıyan + ters simetrik +
geçişmeli** olan **kısmi sıralamalar** ise öncelik/bağımlılık yapısını verir (derslerin ön koşulları, görev zamanlaması, dosya
klasörleri). Bu hafta ikisini de ayrıntılı işliyoruz.

## 1. Denklik bağıntısı

R, A üzerinde **yansıyan, simetrik ve geçişmeli** ise **denklik bağıntısıdır**. a R b yerine a ~ b yazılır.

Örnekler:
- ℤ'de a ≡ b (mod n) ⇔ n | (a − b).
- Dizgilerde "aynı uzunlukta olmak".
- İnsanlarda "aynı doğum yılına sahip olmak".
- Değil: ≤ (simetrik değil), "arkadaştır" (geçişmeli değil), |a − b| ≤ 1 (geçişmeli değil: 1 ~ 2, 2 ~ 3 ama 1 ≁ 3).

**İspat şablonu (mod n)**:
- Yansıma: a − a = 0 = n · 0.
- Simetri: a − b = nk ⇒ b − a = n(−k). {{neden: Bölünebilme tanımını a ve b farkı için yaz ¦ Eşitliğin iki tarafını eksi ile çarp}}
- Geçişme: a − b = nk, b − c = nm ⇒ a − c = n(k + m). {{neden: İki denkliği bölünebilme tanımıyla denklem olarak yaz ¦ İki denklemi taraf tarafa toplayıp b terimini yok et}}

## 2. Denklik sınıfları ve bölümlemeler

**Denklik sınıfı**: [a] = {x ∈ A | x ~ a}. a, sınıfın **temsilcisi**dir.

**Teorem**: a ~ b ⇔ [a] = [b] ⇔ [a] ∩ [b] ≠ ∅. (İki sınıf ya aynıdır ya ayrıktır.)

**Bölümleme**: A'nın boş olmayan, ikişer ikişer ayrık ve birleşimi A olan alt kümeler ailesi.

**Temel teorem**: A üzerindeki denklik bağıntıları ile A'nın bölümlemeleri arasında birebir eşleme vardır.
- Denklik → bölümleme: sınıflar.
- Bölümleme → denklik: "aynı parçada olmak".

Örnek: A = {1, 2, 3, 4, 5, 6}, bölümleme {{1, 2}, {3}, {4, 5, 6}} ⇒ R = {(1,1), (1,2), (2,1), (2,2), (3,3), (4,4), (4,5), (4,6),
(5,4), (5,5), (5,6), (6,4), (6,5), (6,6)}: 2² + 1² + 3² = 14 çift. {{neden:  ¦ Her bloğun kendisiyle kartezyen çarpımını alıp birleştir}}

**Sayma**: n elemanlı kümenin bölümleme (= denklik bağıntısı) sayısı **Bell sayısı** Bₙ: 1, 1, 2, 5, 15, 52, 203 (B₀ … B₆).
3 elemanlı küme: {abc}, {a}{bc}, {b}{ac}, {c}{ab}, {a}{b}{c} ⇒ 5. {{neden: Kümenin tüm olası ayrık bölümlemelerini listele ¦ Listelenen bölümlemeleri sayarak Bell sayısını bul}}

## 3. Modüler denklik

a ≡ b (mod n) ⇔ a ve b'nin n'ye bölümünden kalanlar aynı.

- mod 3 sınıfları: [0] = {…, −3, 0, 3, 6, …}, [1] = {…, −2, 1, 4, …}, [2] = {…, −1, 2, 5, …}. ℤ₃ = {[0], [1], [2]}. {{neden: Aynı kalanı veren tam sayıları denklik sınıflarında topla ¦ Tüm denklik sınıflarını bölüm kümesi olarak yaz}}
- −17 mod 5 = 3 (çünkü −17 = 5 · (−4) + 3). Kalan her zaman 0 ≤ r < n. {{neden: Bölme algoritmasını negatif sayıya pozitif kalanla uygula ¦ }}

**Aritmetik**: a ≡ b ve c ≡ d (mod n) ⇒ a + c ≡ b + d, a · c ≡ b · d, aᵏ ≡ bᵏ (mod n).

Uygulamalar:
- 7¹⁰⁰ mod 5: 7 ≡ 2, 2⁴ = 16 ≡ 1 ⇒ 2¹⁰⁰ = (2⁴)²⁵ ≡ 1. {{neden: Tabanı modüle göre indirge ve bire denk kuvvet bul ¦ Üssü dördün katı şeklinde ayırıp denkliği yerine koy}}
- 3²⁰²⁶ mod 7: 3⁶ ≡ 1 (Fermat), 2026 = 6 · 337 + 4 ⇒ 3⁴ = 81 ≡ 4. {{neden: Fermat küçük teoremini uygula ve üssü modül eksi bire böl ¦ Bire denk kısmı atıp kalan kuvveti modülde indirge}}
- 9'a bölünebilme: 10 ≡ 1 (mod 9) ⇒ sayı ≡ rakamları toplamı (mod 9).
- Hash: h(k) = k mod m aynı kovaya düşen anahtarlar bir denklik sınıfıdır.

## 4. Kısmi sıralama

R, A üzerinde **yansıyan, ters simetrik ve geçişmeli** ise **kısmi sıralamadır**; (A, R) bir **poset** (kısmi sıralı küme). ≼ ile gösterilir.

Örnekler: (ℤ, ≤), (ℤ⁺, |), (P(S), ⊆).

- a ile b **karşılaştırılabilir** ⇔ a ≼ b veya b ≼ a. (ℤ⁺, |)'de 2 ile 3 karşılaştırılamaz.
- Her iki eleman karşılaştırılabilirse **tam (doğrusal) sıralama**: (ℤ, ≤). | ve ⊆ tam değildir.
- **Sözlük (leksikografik) sıralama**: (a₁, a₂) ≺ (b₁, b₂) ⇔ a₁ < b₁ veya (a₁ = b₁ ve a₂ < b₂). Sözlükteki kelime sırası.

## 5. Hasse diyagramı

Poset'in sade çizimi:
1. Yansıma döngülerini sil.
2. Geçişmeyle elde edilen okları sil (yalnızca **doğrudan örtme** ilişkisi kalsın: a ≺ b ve arada c yok).
3. Okları kaldır; küçükler aşağıda, büyükler yukarıda.

**Örnek**: ({1, 2, 3, 4, 6, 12}, |) kenarları: 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12.

```
        12
       /  \
      4    6
       \  / \
        2    3
         \  /
          1
```

## 6. Özel elemanlar

| Kavram | Tanım | ({2, 3, 4, 6, 8, 12}, \|) |
|---|---|---|
| **Maksimal** | Kendinden büyük eleman yok | 8, 12 |
| **Minimal** | Kendinden küçük eleman yok | 2, 3 |
| **En büyük** | Her elemandan büyük (tek) | Yok |
| **En küçük** | Her elemandan küçük (tek) | Yok |

- Bir alt küme S için **üst sınır**: S'nin her elemanından büyük-eşit eleman. **En küçük üst sınır (sup, lub)**: üst sınırların en küçüğü.
- **Alt sınır**, **en büyük alt sınır (inf, glb)** benzer.
- (ℤ⁺, |)'de {a, b}'nin lub'ı **ekok(a, b)**, glb'si **ebob(a, b)**: {4, 6} için lub = 12, glb = 2.
- (P(S), ⊆)'de lub = A ∪ B, glb = A ∩ B.
- Her iki elemanlı alt kümenin lub ve glb'si varsa poset bir **kafes (lattice)**tir.

**Topolojik sıralama**: kısmi sıralamayı bozmayan bir tam sıralama bulmak (ön koşullu ders planı, derleme sırası). Her adımda
bir minimal eleman alınıp çıkarılır.

## Sınavda nasıl çıkar?

- Bir bağıntının denklik bağıntısı olduğunu ispat edip sınıflarını bulma.
- Bölümlemeden bağıntı yazma; Bell sayısıyla sayma.
- Mod aritmetiği ile büyük kuvvetlerin kalanı.
- Kısmi sıralama ispatı, Hasse diyagramı çizme.
- Maksimal/minimal, en büyük/en küçük, üst/alt sınır, lub/glb; topolojik sıralama.
