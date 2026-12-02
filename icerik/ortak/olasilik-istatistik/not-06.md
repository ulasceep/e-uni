# Sürekli Rastgele Değişkenler

Uzunluk, süre, sıcaklık, gerilme gibi büyüklükler bir aralıktaki **her değeri** alabilir. Bu durumda tek bir noktanın olasılığı
sıfırdır; olasılık **alan** olarak hesaplanır. Bu hafta **olasılık yoğunluk fonksiyonu (OYF)**, **dağılım fonksiyonu**,
integral ile **beklenen değer ve varyans**, **yüzdelikler** ve iki temel dağılımı — **düzgün** ve **üstel** — öğreniyoruz.

## 1. Olasılık yoğunluk fonksiyonu

**P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx**. Koşullar: **f(x) ≥ 0**, **∫ f(x) dx = 1** (tüm doğru üzerinde).
- **P(X = a) = 0** ⇒ P(a ≤ X ≤ b) = P(a < X < b) (≤ / < farkı yoktur).
- f(x) bir olasılık değildir; 1'den büyük olabilir.

**Örnek**: f(x) = kx², 0 ≤ x ≤ 3. ∫₀³ kx² dx = 9k = 1 ⇒ **k = 1/9**. P(1 ≤ X ≤ 2) = (8 − 1)/27 = **7/27**.

## 2. Dağılım fonksiyonu

**F(x) = P(X ≤ x) = ∫₋∞ˣ f(t) dt**; **f(x) = F'(x)**. P(a < X ≤ b) = F(b) − F(a).
Örnek: F(x) = x³/27 (0 ≤ x ≤ 3), x < 0 için 0, x > 3 için 1.

**Yüzdelik**: F(xₚ) = p. **Medyan** F(m) = 1/2: m³/27 = 1/2 ⇒ m = 3/∛2 ≈ **2,381**.

## 3. Beklenen değer ve varyans

**E[X] = ∫ x f(x) dx**, **E[g(X)] = ∫ g(x) f(x) dx**, **Var(X) = E[X²] − (E[X])²**.
Örnek (k = 1/9): E[X] = ∫₀³ x³/9 dx = **9/4**; E[X²] = ∫₀³ x⁴/9 dx = 27/5; Var = 27/5 − 81/16 = **27/80**.
Doğrusallık kuralları (E[aX + b], Var(aX + b)) aynen geçerlidir.

## 4. Düzgün dağılım — X ~ U(a, b)

f(x) = 1/(b − a), a ≤ x ≤ b. F(x) = (x − a)/(b − a).
**E = (a + b)/2, Var = (b − a)²/12**.
Örnek U(2, 10): P(X > 7) = 3/8; E = 6; Var = 64/12 = 16/3.
Kullanım: yuvarlama hatası, rastgele varış anı, rastgele sayı üreteçleri.

## 5. Üstel dağılım — X ~ Üstel(λ)

f(x) = λe^(−λx), x ≥ 0. **F(x) = 1 − e^(−λx)**, **P(X > x) = e^(−λx)**.
**E = 1/λ, Var = 1/λ²**, medyan = ln 2/λ.
- Poisson sürecinde (birim zamanda λ olay) **olaylar arası süre** üsteldir.
- **Belleksizlik**: P(X > s + t | X > s) = P(X > t) — "yaşlanmayan" parçalar (elektronik bileşenler).

**Örnek**: ortalama ömür 1000 saat (λ = 0,001): P(T > 500) = e^(−0,5) ≈ **0,6065**;
P(T > 1500 | T > 1000) = P(T > 500) ≈ 0,6065; medyan ≈ 693 saat.
**Örnek**: saatte 5 müşteri ⇒ iki müşteri arasında 15 dakikadan uzun süre: e^(−5·0,25) = e^(−1,25) ≈ **0,2865**.

## Sınavda nasıl çıkar?

- OYF'de sabit bulma, olasılığı integralle hesaplama.
- F(x)'i parçalı yazma, F'den f ve olasılık; medyan/yüzdelik.
- E[X], Var(X) integralleri.
- Düzgün ve üstel dağılım uygulamaları; belleksizlik; Poisson–üstel bağlantısı.
