# Belirsiz Katsayılar Yöntemi

Homojen olmayan sabit katsayılı bir denklem ay'' + by' + cy = g(x)'in genel çözümü **y = y_h + y_p**'dir. Homojen kısmı geçen hafta
çözdük; bu hafta sağ taraf g(x) **polinom, üstel, sinüs/kosinüs veya bunların çarpım/toplamları** olduğunda özel çözüm y_p'yi
"tahmin edip katsayılarını bularak" elde eden **belirsiz katsayılar** yöntemini öğreniyoruz. Vize ve finallerin en çok puanlı
sorularından biri budur; özellikle **rezonans (çakışma) kuralı** sık sorulur.

## 1. Yöntemin adımları

1. Homojen çözümü bul: **y_h** (karakteristik kökler).
2. g(x)'in biçimine göre **y_p tahminini** yaz (tablo).
3. **Çakışma kontrolü**: tahmindeki herhangi bir terim y_h'de varsa tahmini **x ile** (gerekirse x² ile) çarp.
4. y_p'yi denkleme koy, aynı terimlerin katsayılarını eşitle, katsayıları bul.
5. **y = y_h + y_p**; BDP varsa sabitleri **toplam çözüme** uygula.

## 2. Tahmin tablosu

| g(x) | y_p tahmini |
|---|---|
| k (sabit) | A |
| Pₙ(x) (n. derece polinom) | Aₙxⁿ + … + A₁x + A₀ |
| ke^{ax} | Ae^{ax} |
| k cos bx veya k sin bx | A cos bx + B sin bx |
| Pₙ(x)e^{ax} | (Aₙxⁿ + … + A₀)e^{ax} |
| e^{ax}cos bx veya e^{ax}sin bx | e^{ax}(A cos bx + B sin bx) |
| Pₙ(x)e^{ax}cos bx | e^{ax}[(polinom)cos bx + (polinom)sin bx] |

> ⚠️ g yalnızca sin bx içerse bile tahmin **hem cos bx hem sin bx** içermelidir.
> ⚠️ g'de polinom x² ise tahmin **tüm alt dereceleri** içermelidir: Ax² + Bx + C.

**Toplam sağ taraf**: g = g₁ + g₂ ⇒ y_p = y_p1 + y_p2 (her parça ayrı bulunur — süperpozisyon).

## 3. Çakışma (rezonans) kuralı

Tahmindeki bir terim homojen çözümle aynıysa, tahmin **xˢ** ile çarpılır; s, çakışan kökün **katlılığıdır** (s = 1 veya 2).

| Denklem | y_h | g | Tahmin |
|---|---|---|---|
| y'' − 3y' + 2y | c₁eˣ + c₂e²ˣ | e³ˣ | Ae³ˣ |
| y'' − 3y' + 2y | c₁eˣ + c₂e²ˣ | eˣ | **Axeˣ** |
| y'' − 2y' + y | (c₁ + c₂x)eˣ | eˣ | **Ax²eˣ** |
| y'' + y | c₁cos x + c₂sin x | sin 2x | A cos 2x + B sin 2x |
| y'' + y | c₁cos x + c₂sin x | sin x | **x(A cos x + B sin x)** |
| y''' − y' | c₁ + c₂eˣ + c₃e⁻ˣ | 2x + 1 | **x(Ax + B)** |

## 4. Çözülmüş örnekler

**Örnek 1**: y'' − 3y' + 2y = 4x². y_p = Ax² + Bx + C ⇒ 2A − 3(2Ax + B) + 2(Ax² + Bx + C) = 4x².
x²: 2A = 4 ⇒ A = 2; x: −6A + 2B = 0 ⇒ B = 6; sabit: 2A − 3B + 2C = 0 ⇒ C = 7. **y = c₁eˣ + c₂e²ˣ + 2x² + 6x + 7**.

**Örnek 2**: y'' − 3y' + 2y = e³ˣ ⇒ A(9 − 9 + 2) = 1 ⇒ A = 1/2 ⇒ **y_p = e³ˣ/2**.

**Örnek 3** (çakışma): y'' − 3y' + 2y = eˣ ⇒ y_p = Axeˣ; y_p' = A(x + 1)eˣ, y_p'' = A(x + 2)eˣ ⇒
A[(x + 2) − 3(x + 1) + 2x]eˣ = −Aeˣ = eˣ ⇒ A = −1 ⇒ **y_p = −xeˣ**.

**Örnek 4**: y'' + y = sin 2x ⇒ y_p = A cos 2x + B sin 2x ⇒ (−4 + 1)(A cos 2x + B sin 2x) = sin 2x ⇒ A = 0, B = −1/3 ⇒
**y_p = −(1/3) sin 2x**.

**Örnek 5** (rezonans): y'' + y = sin x ⇒ y_p = x(A cos x + B sin x). Yerine koyunca −2A sin x + 2B cos x = sin x ⇒ A = −1/2, B = 0 ⇒
**y_p = −(x/2)cos x** (genliği x ile büyüyen salınım — rezonans).

**Örnek 6**: y'' + 4y = 3 cos 2x ⇒ y_p = x(A cos 2x + B sin 2x) ⇒ 4B cos 2x − 4A sin 2x = 3 cos 2x ⇒ B = 3/4 ⇒ **y_p = (3x/4) sin 2x**.

**Örnek 7** (çift çakışma): y'' − 2y' + y = eˣ ⇒ y_p = Ax²eˣ ⇒ 2Aeˣ = eˣ ⇒ **y_p = (x²/2)eˣ**.

**Örnek 8** (toplam): y'' − y' − 2y = 4x + e⁻ˣ. y_h = c₁e⁻ˣ + c₂e²ˣ.
- 4x için Ax + B: −A − 2(Ax + B) = 4x ⇒ A = −2, B = 1 ⇒ −2x + 1.
- e⁻ˣ için (çakışma) Cxe⁻ˣ: C(−3)e⁻ˣ = e⁻ˣ ⇒ C = −1/3.
**y = c₁e⁻ˣ + c₂e²ˣ − 2x + 1 − (x/3)e⁻ˣ**.

**Örnek 9**: y'' + 2y' + 5y = 10 cos x ⇒ y_p = A cos x + B sin x ⇒ (4A + 2B)cos x + (4B − 2A)sin x = 10 cos x ⇒ A = 2, B = 1 ⇒
**y_p = 2 cos x + sin x**.

**Örnek 10** (BDP): y'' + y = 2eˣ, y(0) = 0, y'(0) = 0 ⇒ y_p = eˣ; y = c₁cos x + c₂sin x + eˣ; c₁ = −1, c₂ = −1 ⇒
**y = eˣ − cos x − sin x**.

> ⚠️ BDP'de sabitler y_h'ye değil **y_h + y_p** toplamına uygulanır.

## 5. Yöntemin sınırları

Belirsiz katsayılar yalnızca **sabit katsayılı** denklemlerde ve g'nin türevleri sonlu bir aileyi oluşturduğunda çalışır.
g = tan x, sec x, ln x, 1/x gibi durumlarda **parametrelerin değişimi** (11. hafta) kullanılır.

## Sınavda nasıl çıkar?

- Verilen g için doğru y_p biçimini yazma (çakışma kontrolüyle) — çoğu zaman katsayıları bulmadan yalnızca biçim istenir.
- Polinom, üstel, trigonometrik sağ taraflı denklemler; toplam sağ taraf.
- BDP.
- Rezonansın fiziksel yorumu.
