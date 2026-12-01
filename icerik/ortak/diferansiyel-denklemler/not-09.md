# Sabit Katsayılı Homojen Denklemler ve Euler-Cauchy Denklemi

Sabit katsayılı doğrusal homojen denklemler, mühendisliğin en çok kullanılan modelidir (serbest titreşim, RLC devresi, kontrol
sistemleri). Çözümleri tamamen bir **cebirsel denklemin (karakteristik denklem)** kökleriyle belirlenir. Bu hafta farklı gerçel, katlı ve
karmaşık kök durumlarını, yüksek mertebeli denklemleri ve değişken katsayılı ama aynı fikirle çözülen **Euler-Cauchy** denklemini işliyoruz.

## 1. Karakteristik denklem

ay'' + by' + cy = 0 (a, b, c sabit). **y = e^{rx}** denenirse e^{rx}(ar² + br + c) = 0 ⇒

**ar² + br + c = 0** (karakteristik / yardımcı denklem).

| Diskriminant Δ = b² − 4ac | Kökler | Genel çözüm |
|---|---|---|
| Δ > 0 | r₁ ≠ r₂ gerçel | y = c₁e^{r₁x} + c₂e^{r₂x} |
| Δ = 0 | r₁ = r₂ = r | y = (c₁ + c₂x)e^{rx} |
| Δ < 0 | r = α ± iβ | y = e^{αx}(c₁cos βx + c₂sin βx) |

**Karmaşık kök gerekçesi**: Euler formülü e^{iβx} = cos βx + i sin βx; gerçel ve sanal kısımların her biri çözümdür.
**Katlı kök gerekçesi**: mertebe düşürme ile y₂ = xe^{rx} (8. hafta).

## 2. Örnekler

**Örnek 1**: y'' − 5y' + 6y = 0 ⇒ r² − 5r + 6 = 0 ⇒ r = 2, 3 ⇒ **y = c₁e²ˣ + c₂e³ˣ**.

**Örnek 2**: y'' + 4y' + 4y = 0 ⇒ (r + 2)² = 0 ⇒ **y = (c₁ + c₂x)e⁻²ˣ**.

**Örnek 3**: y'' + 2y' + 5y = 0 ⇒ r = −1 ± 2i ⇒ **y = e⁻ˣ(c₁cos 2x + c₂sin 2x)**.

**Örnek 4** (BDP): y'' + 4y = 0, y(0) = 1, y'(0) = 4 ⇒ y = c₁cos 2x + c₂sin 2x; c₁ = 1, 2c₂ = 4 ⇒ **y = cos 2x + 2 sin 2x**.

**Örnek 5**: y'' − 6y' + 9y = 0, y(0) = 2, y'(0) = 5 ⇒ y = (c₁ + c₂x)e³ˣ; c₁ = 2; y'(0) = c₂ + 3c₁ = 5 ⇒ c₂ = −1 ⇒
**y = (2 − x)e³ˣ**.

**Örnek 6**: y'' + 2y' + 5y = 0, y(0) = 1, y'(0) = 1 ⇒ c₁ = 1; y'(0) = −c₁ + 2c₂ = 1 ⇒ c₂ = 1 ⇒ **y = e⁻ˣ(cos 2x + sin 2x)**.

## 3. Yüksek mertebeli denklemler

n. dereceden karakteristik polinomun her kökü bir çözüm katkısı yapar:
- Basit gerçel kök r ⇒ e^{rx}.
- m katlı gerçel kök r ⇒ e^{rx}, xe^{rx}, …, x^{m−1}e^{rx}.
- α ± iβ (m katlı) ⇒ x^k e^{αx}cos βx, x^k e^{αx}sin βx (k = 0, …, m − 1).

**Örnekler**:
- y''' − 6y'' + 11y' − 6y = 0 ⇒ (r − 1)(r − 2)(r − 3) ⇒ y = c₁eˣ + c₂e²ˣ + c₃e³ˣ.
- y⁽⁴⁾ − y = 0 ⇒ (r² − 1)(r² + 1) ⇒ y = c₁eˣ + c₂e⁻ˣ + c₃cos x + c₄sin x.
- y''' − 3y'' + 3y' − y = 0 ⇒ (r − 1)³ ⇒ y = (c₁ + c₂x + c₃x²)eˣ.
- y⁽⁴⁾ + 8y'' + 16y = 0 ⇒ (r² + 4)² ⇒ y = (c₁ + c₂x)cos 2x + (c₃ + c₄x)sin 2x.
- y''' + y' = 0 ⇒ r(r² + 1) ⇒ y = c₁ + c₂cos x + c₃sin x.

> 💡 Bir kök tahmin edilip (genelde sabit terimin bölenleri) polinom bölmesiyle derece düşürülür.

## 4. Kökten denkleme

Kökleri verilen denklemi bulmak: kökler 2, −1 ± 3i ⇒ (r − 2)(r² + 2r + 10) = r³ + 6r − 20 ⇒ y''' + 6y' − 20y = 0.

## 5. Euler-Cauchy denklemi

**ax²y'' + bxy' + cy = 0** (x > 0). **y = xᵐ** denenirse:

**am(m − 1) + bm + c = 0** (indis denklemi).

| Kökler | Genel çözüm |
|---|---|
| m₁ ≠ m₂ gerçel | y = c₁x^{m₁} + c₂x^{m₂} |
| m₁ = m₂ = m | y = (c₁ + c₂ ln x)xᵐ |
| m = α ± iβ | y = x^α[c₁cos(β ln x) + c₂sin(β ln x)] |

(Eşdeğer yöntem: **x = eᵗ** dönüşümü sabit katsayılı denkleme çevirir: x dy/dx = dy/dt, x²y'' = d²y/dt² − dy/dt.)

**Örnekler**:
- x²y'' − 2xy' − 4y = 0 ⇒ m(m − 1) − 2m − 4 = m² − 3m − 4 = 0 ⇒ m = 4, −1 ⇒ **y = c₁x⁴ + c₂/x**.
- x²y'' + 3xy' + y = 0 ⇒ m² + 2m + 1 = 0 ⇒ m = −1 (çift) ⇒ **y = (c₁ + c₂ ln x)/x**.
- x²y'' + xy' + 4y = 0 ⇒ m² + 4 = 0 ⇒ m = ±2i ⇒ **y = c₁cos(2 ln x) + c₂sin(2 ln x)**.
- x²y'' − xy' + 5y = 0 ⇒ m² − 2m + 5 = 0 ⇒ m = 1 ± 2i ⇒ **y = x[c₁cos(2 ln x) + c₂sin(2 ln x)]**.

## 6. Fiziksel yorum: serbest titreşim

my'' + cy' + ky = 0: c² − 4mk > 0 aşırı sönümlü (iki üstel), = 0 kritik sönümlü, < 0 eksik sönümlü (salınım).
c = 0 ⇒ basit harmonik hareket, ω₀ = √(k/m).

## Sınavda nasıl çıkar?

- Üç kök durumunda genel çözüm; BDP.
- 3. ve 4. mertebe denklemler (katlı ve karmaşık kökler).
- Kökleri veya bir çözümü verilen denklemi bulma.
- Euler-Cauchy denklemi (veya x = eᵗ dönüşümü).
- Sönüm türünün belirlenmesi.
