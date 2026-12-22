# Sonsuz Seriler ve Yakınsaklık Testleri

Sonsuz sayıda sayıyı toplamak mümkün müdür? 1/2 + 1/4 + 1/8 + … = 1 iken 1 + 1/2 + 1/3 + … sonsuza gider. Bu hafta serinin
tanımını, **geometrik** ve **teleskopik** serilerin toplamını, **n. terim testini**, **integral testini**, **p-serilerini** ve pozitif
terimli seriler için **karşılaştırma, limit karşılaştırma, oran ve kök testlerini** öğreniyoruz.

## 1. Seri ve kısmi toplamlar

Σ aₙ serisinin **kısmi toplamları** Sₙ = a₁ + … + aₙ. lim Sₙ = S (sonlu) ise seri **yakınsak**, toplamı S; aksi hâlde **ıraksak**.

**Geometrik seri**: Σ (n = 0'dan) a rⁿ = a/(1 − r), |r| < 1; |r| ≥ 1 ise ıraksak. {{neden:  ¦ Genel terim sıfıra gitmediğinden seri yakınsamaz}}
- Σ (n ≥ 1) 3 (2/5)ⁿ = (6/5)/(1 − 2/5) = **2** (ilk terim / (1 − oran)). {{neden: İlk terim ve ortak oranı belirleyip geometrik seri formülünü uygula}}
- 0,272727… = 27/100 + 27/10⁴ + … = (27/100)/(1 − 1/100) = 27/99 = 3/11. {{neden: Devirli ondalığı geometrik seri olarak yazıp toplam formülünü uygula}}

**Teleskopik seri**: terimler kısmi kesirlerle birbirini götürür.
Σ 1/(n(n + 1)) = Σ (1/n − 1/(n + 1)) ⇒ Sₙ = 1 − 1/(n + 1) → **1**.
Σ 1/(n(n + 2)) = (1/2) Σ (1/n − 1/(n + 2)) ⇒ (1/2)(1 + 1/2) = **3/4**.
Σ ln((n + 1)/n) = ln(n + 1) → ∞ ⇒ ıraksak (terimler 0'a gitse de!). {{neden: Genel terimi basit kesirlere ayır ¦ Ardışık terimleri sadeleştirip kısmi toplamın limitini al ¦ Genel terimi basit kesirlere ayır ¦ Ara terimler sadeleşince kalan başlangıç terimlerinin toplamını al ¦ Logaritmanın bölüm özelliğini kullanıp teleskopik toplamın limitini al ¦ Kısmi toplamlar dizisi sonsuza gittiğinden seri ıraksaktır}}

Özellikler: yakınsak serilerde toplam ve sabitle çarpım terim terim yapılır; sonlu sayıda terimi değiştirmek yakınsaklığı değiştirmez (toplamı değiştirir).

## 2. n. terim (ıraksaklık) testi

Σ aₙ yakınsak ⇒ aₙ → 0. **Kontrapozitif**: aₙ ↛ 0 ise seri ıraksaktır.
Σ n/(2n + 1): terimler 1/2'ye gider ⇒ ıraksak.

> ⚠️ aₙ → 0 yakınsaklığı **garanti etmez**: harmonik seri Σ 1/n ıraksaktır.

## 3. İntegral testi ve p-serileri

f(x) sürekli, pozitif ve azalan, aₙ = f(n) ise Σ aₙ ile ∫₁^∞ f(x) dx birlikte yakınsar veya ıraksar.

- Σ 1/(n ln n): ∫ dx/(x ln x) = ln(ln x) → ∞ ⇒ ıraksak. Σ 1/(n ln² n): ∫₂^∞ = 1/ln 2 ⇒ yakınsak. {{neden: Karşılık gelen genelleştirilmiş integrali değişken değiştirerek değerlendir ¦ İntegral ıraksak olduğundan integral testiyle seri de ıraksaktır ¦ Karşılık gelen genelleştirilmiş integrali değişken değiştirerek değerlendir ¦ İntegral yakınsak olduğundan integral testiyle seri de yakınsaktır}}
- **p-serisi**: Σ 1/nᵖ yakınsak ⇔ **p > 1**. (Σ 1/n² = π²/6; Σ 1/√n ıraksak.) {{neden:  ¦ Üs p değerini birle karşılaştırarak yakınsaklığı belirle}}
- **Kalan tahmini**: Rₙ = S − Sₙ için ∫ₙ₊₁^∞ f ≤ Rₙ ≤ ∫ₙ^∞ f. Σ 1/n²'de R₁₀ ∈ [1/11, 1/10].

## 4. Karşılaştırma testleri (pozitif terimli)

**Doğrudan karşılaştırma**: 0 ≤ aₙ ≤ bₙ. Σ bₙ yakınsak ⇒ Σ aₙ yakınsak; Σ aₙ ıraksak ⇒ Σ bₙ ıraksak.
Σ sin²n/n² ≤ Σ 1/n² ⇒ yakınsak. Σ ln n / n ≥ Σ 1/n (n ≥ 3) ⇒ ıraksak. {{neden:  ¦  ¦ Büyük seri yakınsaksa küçük seri de yakınsaktır ¦ Küçük seri ıraksaksa büyük seri de ıraksaktır ¦ Paydaki kareyi üstten sınırlayarak p-serisiyle karşılaştır ¦ Karşılaştırılan p-serisi yakınsak olduğu için doğrudan karşılaştırma uygula ¦ Logaritmayı alttan sınırlayarak harmonik seriyle karşılaştır ¦ Harmonik seri ıraksak olduğu için doğrudan karşılaştırma uygula}}

**Limit karşılaştırma**: aₙ, bₙ > 0 ve lim aₙ/bₙ = c, 0 < c < ∞ ise ikisi birlikte yakınsar/ıraksar.
Karşılaştırılacak bₙ, aₙ'nin **baskın terimleri** alınarak seçilir:
- Σ (2n + 1)/(n³ + 5) ~ 2/n² ⇒ yakınsak. Σ n/(n² + 1) ~ 1/n ⇒ ıraksak. Σ 1/√(n³ + 1) ~ 1/n^(3/2) ⇒ yakınsak.
- Σ sin(1/n) ~ 1/n ⇒ ıraksak; Σ (1 − cos(1/n)) ~ 1/(2n²) ⇒ yakınsak.

## 5. Oran ve kök testleri

ρ = lim |aₙ₊₁/aₙ| (oran) veya ρ = lim |aₙ|^(1/n) (kök):
**ρ < 1 yakınsak**, **ρ > 1 (veya ∞) ıraksak**, **ρ = 1 test sonuç vermez**. {{neden: -}}

- Oran: faktöriyel ve üsteller için. Σ 3ⁿ/n!: ρ = lim 3/(n + 1) = 0 ⇒ yakınsak. Σ n!/nⁿ: ρ = 1/e ⇒ yakınsak. Σ n²/3ⁿ: ρ = 1/3. {{neden: Ardışık terimlerin oranını sadeleştirip limitini al ¦ Oran limiti birden küçük olduğundan seri yakınsaktır ¦ Ardışık terimlerin oranını düzenleyip temel e limitini uygula ¦ Oran limiti birden küçük olduğundan seri yakınsaktır ¦ Ardışık terimlerin oranının limitini al}}
- Kök: n. kuvvetli ifadeler için. Σ (n/(2n + 1))ⁿ: ρ = 1/2 ⇒ yakınsak. Σ (1 + 1/n)^(−n²): ρ = 1/e ⇒ yakınsak. {{neden: Genel terimin n dereceden kökünün limitini al ¦ Kök limiti birden küçük olduğundan seri yakınsaktır ¦ Genel terimin n dereceden kökünü alıp temel e limitini uygula ¦ Kök limiti birden küçük olduğundan seri yakınsaktır}}
- p-serilerinde (Σ 1/n, Σ 1/n²) oran ve kök testi ρ = 1 verir: işe yaramaz.

## 6. Hangi test?

| Serinin görünümü | Önerilen test |
|---|---|
| aₙ ↛ 0 belli | n. terim testi |
| a rⁿ | Geometrik seri |
| Kısmi kesre ayrılabilen | Teleskopik |
| 1/nᵖ, rasyonel/köklü | p-serisi, limit karşılaştırma |
| n!, aⁿ içeren | Oran testi |
| (…)ⁿ biçimi | Kök testi |
| f(n) kolay integrallenebilir (ln n içeren) | İntegral testi |

## Sınavda nasıl çıkar?

- Geometrik ve teleskopik serilerin toplamı; devirli ondalığı kesre çevirme.
- Verilen seriler için test seçip yakınsaklık kararı (gerekçeli).
- p-serisi ve integral testi; kalan tahmini.
- "aₙ → 0 ise seri yakınsar mı?" türü kavram soruları.
