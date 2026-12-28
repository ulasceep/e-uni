# Kesikli Dağılımlar

Pek çok mühendislik problemi aynı birkaç "kalıba" uyar: n parçadan kaçı kusurlu (**binom**), ilk arızaya kadar kaç deneme
(**geometrik**), bir saatte kaç çağrı (**Poisson**), sınırlı bir partiden iade etmeden seçim (**hipergeometrik**). Bu hafta
bu dağılımların ne zaman kullanıldığını, OKF'lerini, ortalama ve varyanslarını öğreniyoruz.

## 1. Bernoulli

Tek deney, başarı olasılığı p: X ∈ {0, 1}, P(X = 1) = p. **E = p, Var = p(1 − p)**.

## 2. Binom dağılımı — X ~ B(n, p)

**Koşullar**: n sabit, denemeler bağımsız, her denemede iki sonuç, p sabit. X = başarı sayısı.
**P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ**, k = 0, …, n. **E = np, Var = np(1 − p)**. {{neden: -}}

**Örnek**: Parçaların %20'si kusurlu, 10 parça seçiliyor (bağımsız).
- P(X = 0) = 0,8¹⁰ ≈ 0,1074; P(X = 1) = 10·0,2·0,8⁹ ≈ 0,2684; P(X = 2) ≈ 0,3020. {{neden: Binom formülünde k yerine sıfır koy ¦ Binom formülünde k yerine bir koy ¦ Binom formülünde k yerine iki koy}}
- P(X ≥ 2) = 1 − 0,1074 − 0,2684 ≈ **0,6242**. E = 2, Var = 1,6. {{neden: Tümleyen olay olarak ilk iki olasılığı birden çıkar ¦ Binom ortalama ve varyans formüllerini uygula}}

**Örnek**: 10 soruluk 5 şıklı testte rastgele işaretleyen öğrencinin en az 6 doğru yapması: ≈ 0,0064.

## 3. Geometrik dağılım

X = **ilk başarıya kadar** (dahil) deneme sayısı: **P(X = k) = (1 − p)ᵏ⁻¹ p**, k = 1, 2, …
**E = 1/p, Var = (1 − p)/p²**, **P(X > k) = (1 − p)ᵏ**.
**Belleksizlik**: P(X > s + t | X > s) = P(X > t). {{neden: -}}

p = 0,2: P(X = 3) = 0,8²·0,2 = 0,128; P(X > 4) = 0,8⁴ = 0,4096; E = 5, Var = 20. {{neden: Geometrik olasılık formülünde p ve k değerlerini yerine koy ¦ Geometrik kuyruk olasılığı formülünü kullan ¦ Geometrik dağılımın ortalama ve varyans formüllerini uygula}}

## 4. Hipergeometrik dağılım

N nesnenin K'sı "başarı"; **iade etmeden** n seçiliyor; X = seçilen başarı sayısı.
**P(X = k) = C(K, k) C(N − K, n − k) / C(N, n)**.
**E = nK/N**, **Var = n(K/N)(1 − K/N)(N − n)/(N − 1)** (son çarpan: sonlu anakütle düzeltmesi). {{neden: -}}

Örnek: N = 20, K = 5 kusurlu, n = 4: P(X = 0) ≈ 0,2817, P(X = 1) ≈ 0,4696; E = 1, Var ≈ 0,632.
n, N'ye göre küçükse (n/N < 0,05) binom B(n, K/N) iyi yaklaşımdır. {{neden: Hipergeometrik olasılık formülünde verilen parametreleri yerine koy ¦ Hipergeometrik ortalama ve varyans formüllerini uygula}}

## 5. Poisson dağılımı — X ~ Poisson(λ)

Belirli bir zaman/alan aralığında **nadir ve bağımsız** olayların sayısı (çağrılar, arızalar, yazım hataları).
**P(X = k) = e^(−λ) λᵏ / k!**, k = 0, 1, 2, … **E = Var = λ**. {{neden: -}}

- λ ölçeklenir: saatte 2 çağrı ⇒ 30 dakikada λ = 1. P(X = 0) = e⁻¹ ≈ 0,3679; P(X ≥ 2) = 1 − 2e⁻¹ ≈ 0,2642. {{neden:  ¦ Süre yarıya indiği için λ değerini de yarıya indir ¦ Poisson formülünde k yerine sıfır koy ¦ Tümleyen olay olasılıklarını toplam olasılıktan çıkar}}
- λ = 3: P(0) ≈ 0,0498, P(1) ≈ 0,1494, P(2) ≈ 0,2240 ⇒ P(X ≥ 3) ≈ 0,5768. {{neden: Poisson formülüyle ilk üç değerin olasılıklarını yaz ¦ İlk üç olasılığın toplamını birden çıkar}}

**Binomun Poisson yaklaşımı**: n büyük, p küçük (np orta) ⇒ B(n, p) ≈ Poisson(λ = np).
n = 200, p = 0,01: P(X ≤ 2) binomla 0,6767, Poisson(2) ile 0,6767. {{neden:  ¦ Binom parametrelerinden λ ortalamasını oluşturup Poisson yaklaşımı kur ¦ Aynı olasılığı binom ve Poisson formülleriyle karşılaştır}}

## 6. Hangi dağılım?

| Durum | Dağılım |
|---|---|
| n bağımsız deneme, başarı sayısı | Binom |
| İlk başarıya kadar deneme sayısı | Geometrik |
| Sınırlı partiden iade etmeden seçim | Hipergeometrik |
| Birim zamanda/alanda olay sayısı | Poisson |

- Bağımsız Poisson(λ₁) + Poisson(λ₂) = Poisson(λ₁ + λ₂). {{neden: -}}

## Sınavda nasıl çıkar?

- Doğru dağılımı seçip olasılık hesaplama ("en az", "en çok", tümleyen).
- E ve Var formülleri; Poisson'da λ'yı aralığa göre ölçekleme.
- Binom ↔ Poisson, hipergeometrik ↔ binom yaklaşımları.
- Gerekli deneme sayısı: 1 − (1 − p)ⁿ ≥ hedef.
