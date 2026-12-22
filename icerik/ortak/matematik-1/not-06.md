# Zincir Kuralı ve Kapalı Türev

Geçen hafta temel türev kurallarını öğrendik. Ama sin(x²), e^(3x), √(1 + x³) gibi **iç içe** fonksiyonların türevini almak için
yeni bir araca ihtiyacımız var: **zincir kuralı**. Bu hafta ayrıca y'nin x cinsinden yalnız bırakılamadığı denklemlerde türev almayı
(kapalı türev), ters fonksiyonların türevini, logaritmik türevi ve yüksek mertebeden türevleri göreceğiz.

## 1. Zincir kuralı

y = f(g(x)) bileşke fonksiyonunun türevi:

**[f(g(x))]′ = f′(g(x)) · g′(x)** {{neden: Dış fonksiyonun türevini iç fonksiyonun türeviyle çarp}}

Sözle: **dıştakinin türevi (içi aynen kalır) × içtekinin türevi**.

Leibniz gösterimiyle: u = g(x) ve y = f(u) ise **dy/dx = (dy/du) · (du/dx)**.

### Örnekler

| Fonksiyon | Dış / iç | Türev |
|---|---|---|
| (3x² + 1)⁵ | u⁵ / u = 3x² + 1 | 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴ |
| sin(x²) | sin u / u = x² | cos(x²) · 2x |
| e^(3x) | eᵘ / u = 3x | 3e^(3x) |
| √(1 + x³) | √u / u = 1 + x³ | 3x² / (2√(1 + x³)) |
| ln(cos x) | ln u / u = cos x | (−sin x)/cos x = −tan x |

### Genelleştirilmiş kalıplar

| Kalıp | Türev |
|---|---|
| [u(x)]ⁿ | n · uⁿ⁻¹ · u′ |
| e^(u(x)) | e^u · u′ |
| ln u(x) | u′ / u |
| sin u(x) | cos u · u′ |
| cos u(x) | −sin u · u′ |
| tan u(x) | sec²u · u′ |

> ⚠️ En sık hata: içteki fonksiyonun türevini çarpmayı unutmak. (sin 5x)′ = cos 5x **değil**, **5 cos 5x**'tir.

### Çok katlı zincir

y = sin³(2x) = [sin(2x)]³ üç katmanlıdır: küp → sinüs → 2x. {{neden: -}}

y′ = 3 sin²(2x) · cos(2x) · 2 = **6 sin²(2x) cos(2x)** {{neden: Zincir kuralını dıştan içe uygula ve sabit katsayıları çarp}}

> 💡 Dıştan içe doğru katman katman soy: her katmanın türevini al, içini olduğu gibi bırak, hepsini çarp.

## 2. Kapalı (örtük) türev

x² + y² = 25 gibi denklemlerde y'yi yalnız bırakmak zor ya da imkânsız olabilir. Çözüm: **her iki tarafın x'e göre türevini al**,
y'yi x'in bir fonksiyonu kabul et ve **y içeren her terimde zincir kuralıyla y′ çarpanını ekle**.

### Örnek: çember

x² + y² = 25 ⇒ 2x + 2y · y′ = 0 ⇒ **y′ = −x / y** {{neden:  ¦ İki tarafın x'e göre türevini al; y için zincir kuralını uygula ¦ Terimleri düzenleyip y′ ifadesini yalnız bırak ve sadeleştir}}

(3, 4) noktasında teğet eğimi: y′ = −3/4.

### Örnek: çarpım içeren terim

x³ + xy + y³ = 3 {{neden: -}}

Türev: 3x² + (1 · y + x · y′) + 3y² · y′ = 0

y′(x + 3y²) = −3x² − y ⇒ **y′ = −(3x² + y) / (x + 3y²)** {{neden: y′ içeren terimleri solda toplayıp y′ ortak parantezine al ¦ İki tarafı y′ katsayısına bölerek y′ ifadesini yalnız bırak}}

> ⚠️ xy teriminde **çarpım kuralı** gerekir: (xy)′ = y + x y′. Bunu x · y′ diye yazmak çok yaygın bir hatadır.

## 3. Ters fonksiyonların türevi

f'nin tersi f⁻¹ ise ve f′(f⁻¹(x)) ≠ 0 ise:

**(f⁻¹)′(x) = 1 / f′(f⁻¹(x))** {{neden: Ters fonksiyonun türevi ilgili noktadaki f′ değerinin çarpmaya göre tersidir}}

Yani ters fonksiyonun bir noktadaki eğimi, asıl fonksiyonun karşılık gelen noktadaki eğiminin **tersidir**.

### Örnek

f(x) = x³ + x ise (f⁻¹)′(2) nedir?

1. f⁻¹(2) = a ⇒ f(a) = 2 ⇒ a³ + a = 2 ⇒ **a = 1** {{neden: Aranan ters fonksiyon değerine a adını ver ¦ Ters fonksiyon tanımıyla eşitliği f cinsinden yaz ¦ Verilen f fonksiyonunda x yerine a yaz ¦ Denklemi sağlayan tek gerçek kökü gözlemle belirle}}
2. f′(x) = 3x² + 1 ⇒ f′(1) = 4 {{neden: Kuvvet kuralıyla f fonksiyonunun türevini al ¦ Bulunan a değerini f′ türevinde yerine koy}}
3. (f⁻¹)′(2) = **1/4** {{neden: Ters fonksiyon türev formülünde f′ değerini yerine koy}}

### Ters trigonometrik fonksiyonların türevleri

| Fonksiyon | Türev |
|---|---|
| arcsin x | 1 / √(1 − x²) |
| arccos x | −1 / √(1 − x²) |
| arctan x | 1 / (1 + x²) |

Zincir kuralıyla: (arctan(2x))′ = 2 / (1 + 4x²).

## 4. Logaritmik türev

Çok sayıda çarpım/bölüm içeren ya da **değişkenin hem tabanda hem üste** olduğu (xˣ gibi) fonksiyonlarda:

1. Her iki tarafın **ln**'ini al.
2. Logaritma kurallarıyla aç.
3. Kapalı türev al: (ln y)′ = y′/y.
4. y′'yu yalnız bırak.

### Örnek: y = xˣ (x > 0)

ln y = x ln x ⇒ y′/y = ln x + x · (1/x) = ln x + 1 ⇒ **y′ = xˣ (ln x + 1)** {{neden: Üssü aşağı indirmek için iki tarafın doğal logaritmasını al ¦ Solda zincir, sağda çarpım kuralıyla iki tarafın türevini alıp sadeleştir ¦ İki tarafı y ile çarp ve y yerine başlangıç ifadesini yaz}}

> ⚠️ xˣ'in türevi x · xˣ⁻¹ **değildir** (kuvvet kuralı yalnızca üs sabitken geçerli) ve xˣ ln x de **değildir** (üstel kural yalnızca taban sabitken geçerli).

### Örnek: (aˣ)′

aˣ = e^(x ln a) ⇒ (aˣ)′ = aˣ ln a. Örneğin (2ˣ)′ = 2ˣ ln 2. {{neden: Logaritma özdeşliğiyle üstel ifadeyi e tabanında yeniden yaz ¦ Zincir kuralıyla türev alıp e tabanlı ifadeyi eski biçimine döndür}}

## 5. Yüksek mertebeden türevler

f″ = (f′)′, f‴ = (f″)′, … f⁽ⁿ⁾. {{neden: Her yüksek mertebeden türev bir önceki türevin türevi alınarak bulunur}}

| f(x) | f⁽ⁿ⁾(x) |
|---|---|
| e^(ax) | aⁿ e^(ax) |
| sin x | dört adımda bir tekrar: cos x, −sin x, −cos x, sin x |
| xⁿ (n doğal sayı) | n! (n. türev), sonrası 0 |
| 1/x | (−1)ⁿ n! / xⁿ⁺¹ |

### Örnek

(sin x)⁽²⁷⁾: 27 = 4 · 6 + 3 ⇒ üçüncü türevle aynı ⇒ **−cos x**. {{neden: Sinüs türevleri döngüsel olduğundan mertebeyi döngü uzunluğuna bölerek kalanı belirle ¦ Bölmeden kalan mertebe döngüdeki eşdeğer türevi belirler ¦ Sinüsün art arda türevlerini alarak üçüncü türevi yaz}}

### Kapalı türevde ikinci türev

x² + y² = 25 için y′ = −x/y. Bir kez daha türev al:

y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(y² + x²)/y³ = **−25/y³** {{neden: Bölüm kuralıyla türev al, y′ yerine yaz, payda eşitle ve çember denklemini kullan}}

## Sınavda nasıl çıkar?

- Zincir kuralı: katmanları belirle, dıştan içe türev al, çarp.
- Kapalı türev: her y teriminin yanına y′ ekle; xy gibi terimlerde çarpım kuralını unutma; sonra y′ ortak paranteze al.
- Teğet sorusu: kapalı türevle eğimi bul, noktayı yerine koy, y − y₁ = m(x − x₁).
- Ters fonksiyon türevi: önce f⁻¹(x)'i, yani f(a) = x yapan a'yı bul.
- xˣ, (sin x)^(cos x) gibi ifadelerde: logaritmik türev.
