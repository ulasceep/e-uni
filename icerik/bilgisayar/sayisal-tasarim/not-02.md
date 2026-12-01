# Boole Cebri

Sayısal devreler yalnızca iki değerle (0 ve 1) çalışır; bu değerler üzerindeki işlemlerin matematiği **Boole cebri**dir. Bir ifadeyi
cebirsel olarak sadeleştirmek, devrede daha az kapı, daha az maliyet ve daha az gecikme demektir. Bu hafta Boole cebrinin aksiyomlarını,
temel teoremlerini, De Morgan kurallarını, dualite ilkesini ve vizelerin klasik sorusu olan **cebirsel sadeleştirmeyi** işliyoruz.

## 1. Temel işlemler ve gösterim

| İşlem | Gösterim | Kural |
|---|---|---|
| VE (AND) | x · y veya xy | Yalnızca 1 · 1 = 1 |
| VEYA (OR) | x + y | Yalnızca 0 + 0 = 0 |
| DEĞİL (NOT) | x' veya x̄ | 0' = 1, 1' = 0 |

**İşlem önceliği**: parantez → DEĞİL → VE → VEYA. xy' + z = (x · (y')) + z.

> ⚠️ Boole cebrinde "+" toplama değildir: 1 + 1 = 1.

## 2. Aksiyomlar ve temel teoremler

Her kuralın iki biçimi vardır: biri diğerinin **duali**dir (+ ↔ ·, 0 ↔ 1 değiştirilir, değişkenler aynen kalır).

| Kural | (a) | (b) — dual |
|---|---|---|
| Etkisiz eleman | x + 0 = x | x · 1 = x |
| Tümleme | x + x' = 1 | x · x' = 0 |
| Sabit kuvvet (idempotent) | x + x = x | x · x = x |
| Yutan eleman | x + 1 = 1 | x · 0 = 0 |
| Çift tümleme | (x')' = x | |
| Değişme | x + y = y + x | xy = yx |
| Birleşme | x + (y + z) = (x + y) + z | x(yz) = (xy)z |
| Dağılma | x(y + z) = xy + xz | **x + yz = (x + y)(x + z)** |
| **Yutma** | x + xy = x | x(x + y) = x |
| **De Morgan** | (x + y)' = x'y' | (xy)' = x' + y' |
| Sadeleştirme | x + x'y = x + y | x(x' + y) = xy |
| Birleştirme | xy + xy' = x | (x + y)(x + y') = x |
| **Uzlaşma (consensus)** | xy + x'z + yz = xy + x'z | (x + y)(x' + z)(y + z) = (x + y)(x' + z) |

> ⚠️ İkinci dağılma kuralı (x + yz = (x + y)(x + z)) sıradan cebirde yanlıştır ama Boole cebrinde doğrudur.

**İspat yolları**: (1) doğruluk tablosu (tüm girişleri dene), (2) aksiyomlarla cebirsel türetme.

Örnek (sadeleştirme kuralının ispatı): x + x'y = (x + x')(x + y) (dağılma) = 1 · (x + y) = x + y.

Örnek (uzlaşma): xy + x'z + yz = xy + x'z + yz(x + x') = xy + x'z + xyz + x'yz = xy(1 + z) + x'z(1 + y) = xy + x'z.

## 3. De Morgan ve tümleyen fonksiyon

Genel De Morgan: (x₁ + x₂ + … + xₙ)' = x₁'x₂'…xₙ'; (x₁x₂…xₙ)' = x₁' + x₂' + … + xₙ'.

**Tümleyen almanın kısa yolu**: dualini al ve her değişkeni tersle (+ ↔ ·, x ↔ x').

Örnek: F = x'yz' + x'y'z ⇒ F' = (x + y' + z)(x + y + z').
Sadeleştirince: F' = x + (y' + z)(y + z') = x + y'z' + yz.

> ⚠️ Tümleyen alırken parantezleri korumak gerekir: (x'yz')' = x + y' + z — bir çarpım terimi bir toplam olur.

## 4. Dualite ilkesi

Bir Boole özdeşliği doğruysa **duali de doğrudur**. Örnek: x + xy = x doğru ⇒ x(x + y) = x doğru.

> ⚠️ Dual, tümleyen değildir: x + y'nin duali xy, tümleyeni x'y'.

## 5. Cebirsel sadeleştirme (vize tipi)

Hedef: en az terim ve en az literal (değişken görünümü). Strateji: ortak çarpan parantezine al, yutma / sadeleştirme / birleştirme /
uzlaşma kurallarını ara.

**Örnek 1**: F = AB + A(B + C) + B(B + C)
= AB + AB + AC + BB + BC = AB + AC + B + BC (x + x = x, BB = B)
= B(A + 1 + C) + AC = **B + AC**.

**Örnek 2**: F = xyz + x'y + xyz' = xy(z + z') + x'y = xy + x'y = **y**.

**Örnek 3**: F = x'y'z + x'yz + xy' = x'z(y' + y) + xy' = **x'z + xy'**.

**Örnek 4**: F = A + A'B + A'B'C = (A + B) + A'B'C (sadeleştirme) = A + B + B'C (A + A'X = A + X) = **A + B + C**.

**Örnek 5**: F = (A + B)(A + C) = A + BC (ikinci dağılma).

**Örnek 6**: F = ((AB)' + C)' = (AB)'' · C' = **ABC'** (De Morgan).

**Örnek 7**: F = (x + y)(x' + z)(y + z) = **(x + y)(x' + z)** (uzlaşma duali).

**Örnek 8**: F = xy + x'z + yz' = xy + yz' + x'z. Uzlaşmadan (x'z ve yz' terimleriyle x'y eklenebilir) xy + x'y = y ⇒ y + x'z + yz' =
y + x'z ⇒ **y + x'z**.

**Literal sayısı**: Örnek 1'de 7 literal (AB, A, B, C, B, B, C) → 3 literal (B, A, C).

## 6. Doğruluk tablosuyla doğrulama

Her sadeleştirme sonucu birkaç girişle kontrol edilmelidir. Örnek 1 için A = 1, B = 0, C = 1: AB + A(B + C) + B(B + C) = 0 + 1 + 0 = 1;
B + AC = 0 + 1 = 1 ✓.

## Sınavda nasıl çıkar?

- Bir özdeşliği cebirsel veya doğruluk tablosuyla ispatlama.
- İfadeyi en az literale sadeleştirme (adımlarda kullanılan kuralın adıyla).
- Tümleyen fonksiyon bulma (De Morgan); dual yazma.
- Uzlaşma teoremini tanıyıp kullanma.
