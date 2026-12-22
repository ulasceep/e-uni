# Diziler ve Toplamlar

Algoritma analizinde bir döngünün kaç kez çalıştığını bulmak hep bir **toplam** hesaplamaktır: iç içe iki döngü 1 + 2 + … + n adım yapar,
ikili arama 2'nin kuvvetleriyle ilerler. Bu hafta aritmetik ve geometrik dizileri, Σ gösterimini, sık kullanılan toplam formüllerini,
teleskopik toplamları ve sonsuz kümelerin "büyüklüğünü" (sayılabilirlik) öğreneceğiz.

## 1. Dizi

**Dizi**, tam sayıların bir alt kümesinden (genelde ℕ) bir kümeye fonksiyondur: a₀, a₁, a₂, … (aₙ: n. terim).

- **Aritmetik dizi**: aₙ = a + n·d (ardışık fark sabit d). 3, 7, 11, 15, … (a = 3, d = 4). {{neden: -}}
- **Geometrik dizi**: aₙ = a·rⁿ (ardışık oran sabit r). 3, 6, 12, 24, … (a = 3, r = 2). {{neden: -}}
- Diğer: aₙ = n², aₙ = n!, Fibonacci (fₙ = fₙ₋₁ + fₙ₋₂ — 10. hafta).

**Örüntü bulma**: 1, 3, 7, 15, 31, … → aₙ = 2ⁿ − 1 (n ≥ 1). 2, 5, 10, 17, 26 → aₙ = n² + 1. {{neden: Terimleri ikinin kuvvetlerinden bir eksik olarak yaz ¦ Terimleri tam karelerden bir fazla olarak yaz}}

## 2. Σ (toplam) gösterimi

Σₖ₌ₘⁿ aₖ = aₘ + aₘ₊₁ + … + aₙ. k: indis (adı önemsiz), m: alt sınır, n: üst sınır. Terim sayısı: n − m + 1.

Kurallar:
- Σ (aₖ + bₖ) = Σ aₖ + Σ bₖ; Σ c·aₖ = c·Σ aₖ. {{neden: Toplam sembolü toplama işlemi üzerine dağılır ¦ Sabit çarpan toplam sembolünün dışına alınır}}
- Σₖ₌₁ⁿ c = n·c. {{neden: Sabit terimi terim sayısı kadar topla}}
- İndis kaydırma: Σₖ₌₁ⁿ aₖ = Σⱼ₌₀ⁿ⁻¹ aⱼ₊₁ (j = k − 1).
- **İç içe toplam**: Σᵢ₌₁³ Σⱼ₌₁⁴ i·j = (Σ i)(Σ j) = 6 · 10 = 60. {{neden: Bağımsız indisli çarpımı iki ayrı toplamın çarpımı olarak ayır}}

> ⚠️ Σ (aₖ · bₖ) ≠ (Σ aₖ)(Σ bₖ). Çarpımın toplamı toplamların çarpımı değildir.

## 3. Sık kullanılan formüller

| Toplam | Kapalı biçim | Örnek |
|---|---|---|
| Σₖ₌₁ⁿ k | n(n + 1)/2 | n = 100 → 5050 |
| Σₖ₌₁ⁿ k² | n(n + 1)(2n + 1)/6 | n = 10 → 385 |
| Σₖ₌₁ⁿ k³ | [n(n + 1)/2]² | n = 10 → 3025 |
| Σₖ₌₀ⁿ rᵏ (r ≠ 1) | (rⁿ⁺¹ − 1)/(r − 1) | r = 2, n = 10 → 2047 |
| Σₖ₌₀^∞ rᵏ (\|r\| < 1) | 1/(1 − r) | r = 1/2 → 2 |
| Σₖ₌₁ⁿ (2k − 1) | n² | ilk 20 tek sayı → 400 |

**Aritmetik toplam**: (terim sayısı) × (ilk + son)/2. 3 + 7 + … + 199: terim sayısı (199 − 3)/4 + 1 = 50, toplam 50 · 202/2 = 5050.

**Gauss hilesi**: S = 1 + 2 + … + n; S = n + … + 1; toplayınca 2S = n(n + 1). {{neden:  ¦ Aynı toplamı tersten yaz ¦ Alt alta toplayınca aynı toplamı veren n çift oluşur}}

**Geometrik toplam türetme**: S = 1 + r + … + rⁿ; rS = r + … + rⁿ⁺¹; rS − S = rⁿ⁺¹ − 1. {{neden:  ¦ İki tarafı ortak oran r ile çarp ¦ İki eşitliği çıkarınca ara terimler birbirini götürür}}

**Algoritma bağlantısı**:
```c
for (i = 1; i <= n; i++)
    for (j = 1; j <= i; j++)
        islem();   /* toplam: 1 + 2 + ... + n = n(n+1)/2 → O(n²) */
```

## 4. Teleskopik toplamlar

Σₖ₌₁ⁿ (aₖ − aₖ₋₁) = aₙ − a₀ (ara terimler birbirini götürür).

**Örnek**: Σₖ₌₁ⁿ 1/(k(k + 1)). Kısmi kesirler: 1/(k(k + 1)) = 1/k − 1/(k + 1).
Toplam = (1 − 1/2) + (1/2 − 1/3) + … + (1/n − 1/(n + 1)) = 1 − 1/(n + 1) = n/(n + 1). n = 100 → 100/101. {{neden:  ¦  ¦ Ardışık ara terimler birbirini götürür, ilk ve son terim kalır ¦ Bulunan genel formülde n yerine değeri yaz}}

**Örnek**: Σₖ₌₁ⁿ 1/((2k − 1)(2k + 1)) = (1/2) Σ (1/(2k − 1) − 1/(2k + 1)) = (1/2)(1 − 1/(2n + 1)) = n/(2n + 1). n = 50 → 50/101. {{neden: Kısmi kesirlere ayırıp teleskopik sadeleştirme uygula ¦ Genel formülde n yerine değeri koy}}

## 5. Sayılabilir ve sayılamaz kümeler

- İki kümenin **kardinalitesi eşittir** ⇔ aralarında birebir-örten fonksiyon vardır.
- **Sayılabilir**: sonlu ya da ℕ ile birebir-örten eşlenebilen (elemanları bir liste hâlinde sıralanabilen) küme.
- **ℤ sayılabilirdir**: 0, 1, −1, 2, −2, 3, … sıralaması. f: ℕ → ℤ, n tek ise f(n) = (n + 1)/2, n çift ise f(n) = −n/2
  (f(0) = 0, f(1) = 1, f(2) = −1, f(3) = 2, …) birebir-örtendir.
- **Çift sayılar** sayılabilir: f(n) = 2n. (Öz alt küme ama "aynı büyüklükte" — sonsuz kümelerin şaşırtıcı özelliği.)
- **ℚ⁺ sayılabilirdir**: p/q kesirleri p + q = 2, 3, 4, … sırasıyla köşegen boyunca listelenir (tekrarlar atlanır).
- **ℝ (hatta (0, 1)) sayılamazdır** — **Cantor'un köşegen yöntemi**: liste olsun; n. sayının n. basamağını değiştirerek listede olmayan
  bir sayı kurulur → çelişki.
- Bilgisayar bağlantısı: tüm programlar (sonlu karakter dizileri) sayılabilir; ama ℕ → {0, 1} fonksiyonları sayılamaz ⇒ **hesaplanamayan
  fonksiyonlar vardır**.

## Sınavda nasıl çıkar?

- Dizinin genel terimini bulma; aritmetik/geometrik dizi.
- Σ ifadelerini açma, hesaplama, indis kaydırma; iç içe toplam.
- Formüllerle toplam hesabı; döngü sayısı.
- Teleskopik toplam (kısmi kesirle).
- Bir kümenin sayılabilir olduğunu gösterme; köşegen yöntemi.
