# Ortak Dağılımlar, Kovaryans ve Korelasyon

Gerçek sistemlerde değişkenler tek başına değildir: bir parçanın uzunluğu ile ağırlığı, sıcaklık ile enerji tüketimi, bir
hisse ile endeks birlikte değişir. Bu hafta iki rastgele değişkenin **ortak dağılımını**, **marjinal** ve **koşullu**
dağılımları, **bağımsızlığı** ve birlikte değişimin ölçüleri olan **kovaryans** ile **korelasyonu** öğreniyoruz.

## 1. Ortak olasılık tablosu (kesikli)

p(x, y) = P(X = x, Y = y), Σₓ Σᵧ p(x, y) = 1. {{neden: -}}

**Örnek**:

| | Y = 0 | Y = 1 | p_X(x) |
|---|---|---|---|
| X = 0 | 0,1 | 0,2 | 0,3 |
| X = 1 | 0,2 | 0,1 | 0,3 |
| X = 2 | 0,3 | 0,1 | 0,4 |
| p_Y(y) | 0,6 | 0,4 | 1 |

**Marjinal dağılımlar**: satır ve sütun toplamları. p_X(x) = Σᵧ p(x, y).

## 2. Koşullu dağılım

p(x | y) = p(x, y)/p_Y(y). Örnek: P(X = 0 | Y = 1) = 0,2/0,4 = 0,5; P(X = 1 | Y = 1) = P(X = 2 | Y = 1) = 0,25.
**Koşullu beklenen değer**: E[X | Y = 1] = 0·0,5 + 1·0,25 + 2·0,25 = 0,75 (E[X] = 1,1 ile karşılaştırın).

## 3. Bağımsızlık

X ve Y bağımsız ⇔ **tüm (x, y) için p(x, y) = p_X(x) p_Y(y)** (sürekli: f(x, y) = f_X(x) f_Y(y)).
Tablodaki örnek: p(0, 0) = 0,1 ≠ 0,3·0,6 = 0,18 ⇒ **bağımlı**. Tek bir hücre bile bozuyorsa bağımsız değildir. {{neden:  ¦ Ortak olasılığı marjinal olasılıkların çarpımıyla karşılaştır ¦ Eşitlik bozulduğu için değişkenler bağımlıdır}}

## 4. Sürekli ortak dağılım

P((X, Y) ∈ A) = ∬_A f(x, y) dA, ∬ f = 1, f_X(x) = ∫ f(x, y) dy. {{neden: -}}

**Örnek 1**: f(x, y) = x + y, 0 ≤ x, y ≤ 1. f_X(x) = x + 1/2, E[X] = 7/12. P(X + Y < 1) = 1/3.
f(x, y) ≠ f_X(x) f_Y(y) ⇒ bağımlı.

**Örnek 2**: f(x, y) = 2, 0 < y < x < 1 (üçgen). f_X(x) = 2x, f_Y(y) = 2(1 − y). Bölge dikdörtgen değil ⇒ bağımlı
(destek bölgesi dikdörtgen değilse bağımsızlık olamaz). {{neden:  ¦ Marjinal yoğunlukları bulmak için diğer değişkene göre integre et ¦  ¦ }}

## 5. Kovaryans ve korelasyon

**Cov(X, Y) = E[(X − μ_X)(Y − μ_Y)] = E[XY] − E[X]E[Y]**.
- Pozitif: birlikte artma eğilimi; negatif: biri artarken diğeri azalır.
- Cov(X, X) = Var(X); Cov(aX + b, cY + d) = ac Cov(X, Y). {{neden:  ¦ Toplamsal sabitler kovaryansı etkilemez, katsayılar çarpım olarak çıkar}}

**Korelasyon katsayısı**: **ρ = Cov(X, Y)/(σ_X σ_Y)**, −1 ≤ ρ ≤ 1, birimsiz. |ρ| = 1 ⇔ Y = aX + b (tam doğrusal). {{neden: -}}

Tablodaki örnek: E[X] = 1,1, E[Y] = 0,4, E[XY] = 1·1·0,1 + 2·1·0,1 = 0,3 ⇒ Cov = 0,3 − 0,44 = **−0,14**.
Var(X) = 0,69, Var(Y) = 0,24 ⇒ ρ = −0,14/√(0,69·0,24) ≈ **−0,344**.

**Uyarı**: bağımsız ⇒ Cov = 0, ama **Cov = 0 bağımsızlığı gerektirmez** (ör. X ∈ {−1, 0, 1} eş olasılıklı, Y = X²: Cov = 0 ama Y, X'in fonksiyonu).

## 6. Toplamın beklenen değeri ve varyansı

- **E[X + Y] = E[X] + E[Y]** (her zaman).
- **Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)**; Var(X − Y) = Var(X) + Var(Y) − 2Cov(X, Y). {{neden: -}}
- Bağımsızsa Var(X ± Y) = Var(X) + Var(Y).
- Genel: Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab Cov(X, Y). {{neden: -}}

Tablodaki örnek: Var(X + Y) = 0,69 + 0,24 − 0,28 = 0,65. {{neden: Varyansları ve iki kat kovaryansı toplam formülünde yerine koy}}

**Portföy örneği**: iki yatırımın getirileri σ₁ = σ₂ = 10, ρ = −0,5; yarı yarıya yatırım:
Var = 0,25·100 + 0,25·100 + 2·0,25·(−50) = 25 ⇒ σ = 5 (çeşitlendirme riski azaltır). {{neden:  ¦ Doğrusal birleşim varyans formülünde ağırlıkları ve kovaryansı yerine koy ¦ Standart sapma için varyansın karekökünü al}}

## Sınavda nasıl çıkar?

- Tablodan marjinal, koşullu olasılık ve koşullu beklenen değer.
- Bağımsızlık kontrolü (kesikli ve sürekli).
- E[XY], Cov, ρ hesabı; Var(aX + bY).
- Sürekli ortak yoğunlukta sabit bulma, marjinal, bölge olasılığı (çift katlı integral).
