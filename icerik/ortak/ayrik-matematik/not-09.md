# Permütasyon ve Kombinasyon

Vizelerin en çok puan taşıyan bölümlerinden biri sayma sorularıdır: komite seçimi, harf dizilimi, bit dizileri, denklemin tam sayı
çözümleri, binom katsayısı. Bu soruların hepsinde ilk iş aynıdır: **sıra önemli mi? tekrar var mı?** Bu hafta permütasyon, kombinasyon,
tekrarlı durumlar, binom teoremi, Pascal üçgeni ve özdeş nesnelerin dağıtımını (yıldız-çubuk) öğreneceğiz.

## 1. Karar tablosu

| | Tekrar yok | Tekrar var |
|---|---|---|
| **Sıra önemli** | P(n, r) = n!/(n − r)! | nʳ |
| **Sıra önemsiz** | C(n, r) = n!/(r!(n − r)!) | C(n + r − 1, r) |

## 2. Permütasyon

n farklı nesneden r tanesinin **sıralı** dizilişi: P(n, r) = n(n − 1)…(n − r + 1).

- 10 kişiden başkan, yardımcı, sayman: P(10, 3) = 720.
- n nesnenin tamamı: n!.
- **Dairesel permütasyon**: n kişi yuvarlak masaya (dönmeler aynı sayılırsa) (n − 1)! biçimde oturur. 7 kişi → 6! = 720.

**Kısıtlı diziliş teknikleri**:
- **Yan yana olsun** → blok yap: 4 matematik, 3 fizik, 2 kimya kitabı, aynı dersin kitapları yan yana: 3! · 4! · 3! · 2! = 1728.
- **Yan yana olmasın** → tümleyen: 6 kişi sıraya, A ile B yan yana olmasın: 6! − 2 · 5! = 720 − 240 = 480.

## 3. Kombinasyon

n farklı nesneden r tanesinin **sırasız** seçimi: C(n, r) = n!/(r!(n − r)!).

Özellikler: C(n, r) = C(n, n − r); C(n, 0) = C(n, n) = 1; P(n, r) = C(n, r) · r!. {{neden:  ¦  ¦ Seçilen elemanların kendi aralarındaki sıralamalarıyla çarp}}

**Örnekler (vize tipi)**:
- 6 erkek, 5 kadından **en az 2 kadın** içeren 4 kişilik komite: C(5,2)C(6,2) + C(5,3)C(6,1) + C(5,4) = 150 + 60 + 5 = **215**.
- 10 kişiden 4 kişilik komite, ama A ve B **birlikte olamaz**: C(10, 4) − C(8, 2) = 210 − 28 = **182**.
- 12 kişiden 5'lik ekip, belirli 5 kişiden **en az biri** olsun: C(12, 5) − C(7, 5) = 792 − 21 = **771**.
- Uzunluğu 10 olan, **tam 3** tane 1 içeren bit dizisi: C(10, 3) = 120; **en az 8** tane 1: C(10,8) + C(10,9) + C(10,10) = 56.
- Izgarada (0,0)'dan (5,3)'e sağ/yukarı adımlarla yol: C(8, 3) = 56; (2,1)'den geçenler: C(3,1) · C(5,2) = 30.

> ⚠️ "En az bir" sorularında C(5,1) · C(11,4) gibi bir çarpım **yanlıştır** (aynı ekip birden çok kez sayılır). Tümleyen kullan.

## 4. Tekrarlı permütasyon (özdeş nesneler)

n nesnede n₁, n₂, …, nₖ tanesi kendi aralarında özdeşse: **n!/(n₁! n₂! … nₖ!)**.

- MISSISSIPPI (M1, I4, S4, P2): 11!/(4! 4! 2!) = 34.650.
- BILGISAYAR (I2, A2, diğerleri tek): 10!/(2! 2!) = 907.200.
- 8 tane 1 ve 2 tane 0 içeren diziler: 10!/(8! 2!) = 45 = C(10, 2). {{neden: Tekrarlı permütasyon formülünü uygula}}

## 5. Tekrarlı kombinasyon — yıldız ve çubuk

n türden, tekrara izin vererek r nesne seçmek: **C(n + r − 1, r)** = C(n + r − 1, n − 1).

- 3 çeşit simitten 5 simit: C(7, 5) = 21.
- **x₁ + x₂ + … + xₙ = r denkleminin negatif olmayan tam sayı çözümleri**: C(n + r − 1, n − 1).
  - x + y + z = 10, x, y, z ≥ 0: C(12, 2) = 66. {{neden: Negatif olmayan çözümler için yıldız-çubuk formülünü uygula}}
  - x + y + z = 10, x, y, z ≥ 1: önce her birine 1 ver → x' + y' + z' = 7: C(9, 2) = 36.
  - x + y + z = 10, x ≥ 2, y ≥ 1: x' + y' + z = 7: C(9, 2) = 36. {{neden: Alt sınırları çıkarıp değişken değiştirerek yıldız-çubuk uygula}}
  - x₁ + … + x₄ = 20, xᵢ ≥ 1: C(19, 3) = 969. {{neden: Her değişkenden bir eksilterek yıldız-çubuk formülünü uygula}}
- **Üst sınır** varsa (xᵢ ≤ k) içerme-dışlama: sınırı aşanları (xᵢ ≥ k + 1) çıkar.
  x + y + z = 10, 0 ≤ x ≤ 3: 66 − (x ≥ 4: x' + y + z = 6 → C(8, 2) = 28) = 38. {{neden: Tüm çözümlerden üst sınırı aşan durumları çıkar}}

**Dağıtım özeti** (r nesne, n kutu):

| Nesneler | Kutular | Sayı |
|---|---|---|
| Farklı | Farklı | nʳ |
| Özdeş | Farklı | C(n + r − 1, n − 1) |
| Özdeş, her kutu ≥ 1 | Farklı | C(r − 1, n − 1) |
| Farklı, her kutu ≥ 1 | Farklı | örten fonksiyon sayısı (5. hafta) |

## 6. Binom teoremi

(x + y)ⁿ = Σₖ₌₀ⁿ C(n, k) xⁿ⁻ᵏ yᵏ. {{neden: -}}

- (x + 2y)⁷'de x⁴y³ katsayısı: C(7, 3) · 2³ = 280.
- (2x − 1)⁶'da x³ katsayısı: C(6, 3) · 2³ · (−1)³ = −160.
- (x + 1/x²)⁹'da sabit terim: genel terim C(9, k) x⁹⁻ᵏ x⁻²ᵏ, 9 − 3k = 0 ⇒ k = 3 ⇒ C(9, 3) = 84. {{neden: Binom genel teriminde x üssünü sıfıra eşitle ¦ Üs denkleminden k değerini çöz ¦ Bulunan k değerini kombinasyonda yerine yaz}}

**Sonuçlar**: Σ C(n, k) = 2ⁿ (x = y = 1); Σ (−1)ᵏ C(n, k) = 0 (n ≥ 1). {{neden: Binom açılımında x ve y yerine bir yaz ¦ Binom açılımında x yerine bir, y yerine eksi bir yaz}}

## 7. Pascal üçgeni

**Pascal özdeşliği**: C(n + 1, k) = C(n, k − 1) + C(n, k). {{neden: -}}

Kombinatoryal ispat: n + 1 kişiden k kişi seç; belirli bir A kişisi ya seçilir (kalan n'den k − 1: C(n, k − 1)) ya seçilmez (C(n, k)).

```
            1
          1   1
        1   2   1
      1   3   3   1
    1   4   6   4   1
  1   5  10  10   5   1
```

Diğer özdeşlikler: **Vandermonde** C(m + n, r) = Σ C(m, k) C(n, r − k); **hokey sopası** Σᵢ₌ᵣⁿ C(i, r) = C(n + 1, r + 1). {{neden: -}}

## Sınavda nasıl çıkar?

- Komite soruları ("en az", "en fazla", "birlikte olamaz").
- Özdeş harfli kelime dizilimi; yan yana olma / olmama kısıtları; dairesel diziliş.
- Denklemin tam sayı çözüm sayısı (alt ve üst sınırlı).
- Binom açılımında belirli terimin katsayısı; sabit terim.
- Bir özdeşliği cebirsel ve kombinatoryal olarak ispatlama.
