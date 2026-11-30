# İntegral Teknikleri II

Bu hafta iki konu var. **Basit kesirlere ayırma**, rasyonel fonksiyonların (polinom / polinom) integralini almanın sistematik yoludur.
**Genelleştirilmiş (has olmayan) integraller** ise sınırlardan biri sonsuz olduğunda ya da fonksiyon aralıkta sonsuza gittiğinde
integralin anlamını ve hesabını verir. İkincisi olasılık, sinyal işleme ve fizikte sürekli karşına çıkacak.

## 1. Basit kesirlere ayırma

∫ P(x)/Q(x) dx için:

**Adım 0:** Payın derecesi ≥ paydanın derecesi ise **önce polinom bölmesi** yap.

**Adım 1:** Paydayı çarpanlarına ayır.

**Adım 2:** Çarpan türüne göre kesirleri yaz:

| Paydadaki çarpan | Yazılacak kesirler |
|---|---|
| (x − a) | A/(x − a) |
| (x − a)² | A/(x − a) + B/(x − a)² |
| (x² + bx + c), çarpanlara ayrılmaz | (Ax + B)/(x² + bx + c) |

**Adım 3:** Katsayıları bul (payda eşitle, uygun x değerleri yerine koy ya da katsayıları eşitle).

**Adım 4:** Her kesrin integralini al.

### Örnek 1: farklı doğrusal çarpanlar

∫ 1/(x² − 1) dx: 1/[(x − 1)(x + 1)] = A/(x − 1) + B/(x + 1)

1 = A(x + 1) + B(x − 1). x = 1 ⇒ A = 1/2; x = −1 ⇒ B = −1/2

= (1/2) ln|x − 1| − (1/2) ln|x + 1| + C = **(1/2) ln|(x − 1)/(x + 1)| + C**

### Örnek 2: tekrarlanan çarpan

∫ (x + 3)/(x − 1)² dx: (x + 3)/(x − 1)² = A/(x − 1) + B/(x − 1)²

x + 3 = A(x − 1) + B. x = 1 ⇒ B = 4; x katsayısı ⇒ A = 1

= **ln|x − 1| − 4/(x − 1) + C**

### Örnek 3: indirgenemez ikinci derece çarpan

∫ 1/[x(x² + 1)] dx: 1/[x(x² + 1)] = A/x + (Bx + C)/(x² + 1)

1 = A(x² + 1) + (Bx + C)x. x = 0 ⇒ A = 1; x² katsayısı: A + B = 0 ⇒ B = −1; x katsayısı: C = 0

= ln|x| − (1/2) ln(x² + 1) + C

### Örnek 4: önce bölme

∫ (x² + 1)/(x − 1) dx: x² + 1 = (x − 1)(x + 1) + 2 ⇒ integrand = x + 1 + 2/(x − 1)

= **x²/2 + x + 2 ln|x − 1| + C**

> 💡 Doğrusal çarpanlarda **"kapatma" yöntemi** hızlıdır: A'yı bulmak için (x − a) çarpanını elinle kapat, kalan ifadede x = a koy.

> ⚠️ Payın derecesi paydanınkinden küçük değilse ayırma yanlış sonuç verir. Bölmeyi atlamak en yaygın hatadır.

## 2. Genelleştirilmiş integraller

### Tip 1: sonsuz aralık

**∫ₐ^∞ f(x) dx = lim (t → ∞) ∫ₐᵗ f(x) dx**

Limit sonlu bir sayıysa integral **yakınsak**, değilse (∞ ya da yok) **ıraksak**tır.

### Örnekler

- ∫₁^∞ 1/x² dx = lim (t → ∞) [−1/x]₁ᵗ = lim (1 − 1/t) = **1** ⇒ yakınsak
- ∫₁^∞ 1/x dx = lim (t → ∞) ln t = ∞ ⇒ **ıraksak**
- ∫₀^∞ e^(−x) dx = lim (t → ∞) (1 − e^(−t)) = **1** ⇒ yakınsak
- ∫₋∞^∞ 1/(1 + x²) dx = π/2 − (−π/2) = **π** (iki tarafa ayrı ayrı limit alınır)

### p-integrali (çok önemli)

**∫₁^∞ 1/xᵖ dx** ⇒ **p > 1 ise yakınsak** (değeri 1/(p − 1)), **p ≤ 1 ise ıraksak**.

### Tip 2: sonsuz süreksizlik (integrand aralıkta sonsuza gidiyor)

f, x = b'de sonsuza gidiyorsa: **∫ₐᵇ f(x) dx = lim (t → b⁻) ∫ₐᵗ f(x) dx**

### Örnekler

- ∫₀¹ 1/√x dx = lim (t → 0⁺) [2√x]ₜ¹ = **2** ⇒ yakınsak
- ∫₀¹ 1/x dx = lim (t → 0⁺) (−ln t) = ∞ ⇒ **ıraksak**

**∫₀¹ 1/xᵖ dx** ⇒ **p < 1 ise yakınsak**, **p ≥ 1 ise ıraksak** (Tip 1'in tersi).

> ⚠️ Süreksizlik aralığın **içindeyse** integrali o noktadan ikiye böl; parçalardan biri ıraksaksa integralin tamamı ıraksaktır.
> ∫₋₁¹ 1/x² dx = −2 diye hesaplamak yanlıştır: ∫₀¹ 1/x² dx ıraksak olduğundan integral **ıraksaktır**.

## 3. Karşılaştırma testi

İntegrali doğrudan hesaplayamadığında yakınsaklığı karşılaştırmayla belirleyebilirsin. [a, ∞)'da 0 ≤ f(x) ≤ g(x) ise:

- ∫ g **yakınsak** ⇒ ∫ f de **yakınsak**
- ∫ f **ıraksak** ⇒ ∫ g de **ıraksak**

### Örnek

∫₁^∞ 1/(x² + 1) dx: 1/(x² + 1) ≤ 1/x² ve ∫₁^∞ 1/x² dx yakınsak ⇒ **yakınsak**

∫₁^∞ (1 + e^(−x))/x dx: (1 + e^(−x))/x ≥ 1/x ve ∫₁^∞ 1/x dx ıraksak ⇒ **ıraksak**

> 💡 Büyük x için integrandın **baskın terimine** bak: 1/(x² + 1) ≈ 1/x² (p = 2 > 1, yakınsak), 1/√(x + 5) ≈ 1/x^(1/2) (p = 1/2 ≤ 1, ıraksak).

## Sınavda nasıl çıkar?

- Rasyonel integral: derece kontrolü → çarpanlara ayırma → katsayılar → ln ve arctan'lar.
- "Yakınsak mı, ıraksak mı?" ⇒ önce integralin türünü belirle (sonsuz sınır mı, sonsuz süreksizlik mi), sonra limitle yaz.
- p-integrallerini ezberle: sonsuzda p > 1, sıfırda p < 1 yakınsak.
- Hesaplanamayan integralde karşılaştırma testi; karşılaştırdığın fonksiyonu ve eşitsizliği açıkça yaz.
