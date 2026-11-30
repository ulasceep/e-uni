# İntegral Teknikleri I

Değişken değiştirme her integrali çözmez: ∫ x eˣ dx, ∫ ln x dx, ∫ sin²x dx ya da ∫ √(1 − x²) dx gibi integraller için yeni yöntemlere
ihtiyaç var. Bu hafta üç teknik öğreniyoruz: **kısmi integrasyon**, **trigonometrik integraller** ve **trigonometrik değişken değiştirme**.
Final sınavlarının en çok soru gelen bölümlerinden biridir.

## 1. Kısmi integrasyon

Çarpım kuralının integral karşılığıdır:

**∫ u dv = u v − ∫ v du**

Integrandı iki parçaya ayırırsın: türevini alacağın **u** ve integralini alacağın **dv**.

### u'yu seçmek için LİATE kuralı

Aşağıdaki listede **önce gelen** fonksiyonu u seç:

| Harf | Tür | Örnek |
|---|---|---|
| L | Logaritmik | ln x |
| İ | Ters trigonometrik | arctan x, arcsin x |
| A | Cebirsel (polinom) | x², 3x + 1 |
| T | Trigonometrik | sin x, cos x |
| E | Üstel | eˣ, 2ˣ |

### Örnek 1: ∫ x eˣ dx

u = x (A), dv = eˣ dx (E) ⇒ du = dx, v = eˣ

= x eˣ − ∫ eˣ dx = **x eˣ − eˣ + C = (x − 1)eˣ + C**

### Örnek 2: ∫ ln x dx

Tek fonksiyon gibi görünse de dv = dx alınır: u = ln x, dv = dx ⇒ du = dx/x, v = x

= x ln x − ∫ x · (1/x) dx = **x ln x − x + C**

### Örnek 3: tekrarlı kısmi integrasyon

∫ x² sin x dx: u = x², dv = sin x dx ⇒ = −x² cos x + ∫ 2x cos x dx

∫ 2x cos x dx: u = 2x, dv = cos x dx ⇒ = 2x sin x − ∫ 2 sin x dx = 2x sin x + 2 cos x

Sonuç: **−x² cos x + 2x sin x + 2 cos x + C**

> 💡 Polinom × (sin, cos ya da eˣ) çarpımında, polinomun derecesi kadar kısmi integrasyon gerekir. Her adımda polinomun derecesi bir düşer.

### Örnek 4: döngüsel integral

I = ∫ eˣ sin x dx. İki kez kısmi integrasyon uygulayınca I tekrar ortaya çıkar:

I = eˣ sin x − eˣ cos x − I ⇒ 2I = eˣ(sin x − cos x) ⇒ **I = eˣ(sin x − cos x)/2 + C**

### Belirli integralde kısmi integrasyon

∫ₐᵇ u dv = [u v]ₐᵇ − ∫ₐᵇ v du

Örnek: ∫₀¹ x eˣ dx = [(x − 1)eˣ]₀¹ = 0 − (−1) = **1**

## 2. Trigonometrik integraller

### a) sinᵐx cosⁿx

| Durum | Strateji |
|---|---|
| m tek | Bir sin x'i ayır, kalanları cos cinsinden yaz (sin²x = 1 − cos²x), u = cos x |
| n tek | Bir cos x'i ayır, kalanları sin cinsinden yaz (cos²x = 1 − sin²x), u = sin x |
| m ve n çift | Yarım açı formülleri: sin²x = (1 − cos 2x)/2, cos²x = (1 + cos 2x)/2 |

### Örnek: tek üs

∫ sin³x dx = ∫ (1 − cos²x) sin x dx, u = cos x, du = −sin x dx

= −∫ (1 − u²) du = −u + u³/3 + C = **−cos x + cos³x/3 + C**

### Örnek: çift üs

∫ sin²x dx = ∫ (1 − cos 2x)/2 dx = **x/2 − sin(2x)/4 + C**

∫₀^π sin²x dx = π/2

### b) tanᵐx secⁿx

- n çift ⇒ bir sec²x ayır, kalanı tan cinsinden yaz (sec²x = 1 + tan²x), u = tan x
- m tek ⇒ bir sec x tan x ayır, kalanı sec cinsinden yaz, u = sec x

Örnek: ∫ tan²x dx = ∫ (sec²x − 1) dx = **tan x − x + C**

## 3. Trigonometrik değişken değiştirme

Kök içinde **a² ± x²** ya da **x² − a²** varsa kök, trigonometrik özdeşlikle yok edilir:

| İfade | Dönüşüm | Kullanılan özdeşlik |
|---|---|---|
| √(a² − x²) | x = a sin θ | 1 − sin²θ = cos²θ |
| √(a² + x²) | x = a tan θ | 1 + tan²θ = sec²θ |
| √(x² − a²) | x = a sec θ | sec²θ − 1 = tan²θ |

### Örnek: ∫ dx / √(4 − x²)

x = 2 sin θ, dx = 2 cos θ dθ, √(4 − 4 sin²θ) = 2 cos θ

= ∫ (2 cos θ dθ)/(2 cos θ) = θ + C = **arcsin(x/2) + C**

### Örnek: ∫₀¹ √(1 − x²) dx

x = sin θ, sınırlar 0 → π/2: ∫₀^(π/2) cos²θ dθ = [θ/2 + sin 2θ/4]₀^(π/2) = **π/4**

(Kontrol: bu, yarıçapı 1 olan çeyrek dairenin alanıdır: π/4 ✓)

### Örnek: ∫ dx/(x² + 9)

Doğrudan formül: ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C ⇒ **(1/3) arctan(x/3) + C**

> ⚠️ Sonucu θ cinsinden bırakma: dik üçgen çizerek sin θ, cos θ, tan θ'yı x cinsinden yaz ve **x'e geri dön** (belirsiz integralde).

## Sınavda nasıl çıkar?

- **İki farklı türden fonksiyonun çarpımı** (x eˣ, x sin x, x ln x) ⇒ kısmi integrasyon, LİATE ile u seç.
- **Tek başına ln x veya arctan x** ⇒ kısmi integrasyon, dv = dx.
- **sin/cos kuvvetleri** ⇒ tek üs varsa bir tane ayır; hepsi çiftse yarım açı.
- **√(a² − x²), √(a² + x²), √(x² − a²)** ⇒ trigonometrik değişken değiştirme.
- Her zaman türev alarak kontrol et.
