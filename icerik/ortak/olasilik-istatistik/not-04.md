# Kesikli Rastgele Değişkenler

Olasılık sorularının çoğu bir **sayı** ile ilgilenir: kusurlu parça sayısı, bir saatte gelen istek sayısı, bir oyunda kazanılan
para. **Rastgele değişken**, deneyin her sonucuna bir sayı atayan fonksiyondur. Bu hafta kesikli rastgele değişkenlerin
**olasılık kütle fonksiyonunu**, **dağılım fonksiyonunu**, **beklenen değerini** ve **varyansını** öğreniyoruz.

## 1. Rastgele değişken

X: S → ℝ. Değerleri sayılabilir (sonlu veya 0, 1, 2, …) ise **kesikli**.
Örnek: üç para atışında X = tura sayısı ∈ {0, 1, 2, 3}.

## 2. Olasılık kütle fonksiyonu (OKF)

**p(x) = P(X = x)**. Koşullar: **p(x) ≥ 0** ve **Σ p(x) = 1**.

Üç para: p(0) = 1/8, p(1) = 3/8, p(2) = 3/8, p(3) = 1/8.

**Sabit bulma**: p(x) = cx, x = 1, 2, 3, 4 ⇒ c(1 + 2 + 3 + 4) = 1 ⇒ **c = 1/10**.

## 3. Birikimli dağılım fonksiyonu (DF)

**F(x) = P(X ≤ x) = Σ_{t ≤ x} p(t)**. Basamak fonksiyonudur; azalmaz, F(−∞) = 0, F(∞) = 1, sağdan süreklidir.
- P(a < X ≤ b) = F(b) − F(a).
- p(x) = F'nin x'teki sıçraması.

Örnek (bir partideki kusur sayısı): p(0) = 0,50, p(1) = 0,30, p(2) = 0,15, p(3) = 0,05 ⇒
F: 0,50 (0 ≤ x < 1), 0,80 (1 ≤ x < 2), 0,95 (2 ≤ x < 3), 1 (x ≥ 3).

## 4. Beklenen değer

**E[X] = μ = Σ x p(x)** — uzun vadede ortalama değer (ağırlık merkezi).
- Kusur örneği: E[X] = 0 + 0,30 + 0,30 + 0,15 = **0,75**.
- **E[g(X)] = Σ g(x) p(x)**. Örn. E[X²] = 0,30 + 0,60 + 0,45 = 1,35.
- **Doğrusallık**: E[aX + b] = aE[X] + b. Genel olarak E[g(X)] ≠ g(E[X]).

**Oyun**: zar atılır, 6 gelirse 10 TL kazanılır, aksi hâlde 2 TL kaybedilir. E = 10/6 − 10/6 = **0** ⇒ adil oyun.

## 5. Varyans ve standart sapma

**Var(X) = σ² = E[(X − μ)²] = E[X²] − (E[X])²**.
- Kusur örneği: 1,35 − 0,75² = 1,35 − 0,5625 = **0,7875**, σ ≈ 0,887.
- **Var(aX + b) = a² Var(X)**; sabitin varyansı 0'dır.
- Örnek: Y = 2X + 3 ⇒ E[Y] = 4,5, Var(Y) = 4·0,7875 = 3,15.

## 6. Önemli örnekler

- **Tek zar**: E = 3,5, Var = 35/12.
- **İki zarın toplamı**: E = 7, Var = 35/6.
- **İki zarın büyüğü**: p(k) = (2k − 1)/36 ⇒ E = 161/36 ≈ 4,47.
- **Kutudan 2 top** (5K, 3M), X = kırmızı sayısı: p = 3/28, 15/28, 10/28 ⇒ E = 5/4.

## Sınavda nasıl çıkar?

- OKF'de bilinmeyen sabiti bulma; DF'yi yazma ve DF'den olasılık okuma.
- E[X], E[X²], Var(X), σ; doğrusal dönüşümler.
- Oyun/sigorta/kâr problemlerinde beklenen değer ile karar verme.
