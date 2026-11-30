# Belirsiz İntegral

Şimdiye kadar bir fonksiyonun türevini aldık. Bu hafta **tersini** yapıyoruz: türevi verilen fonksiyonu bulmak.
Bu işleme **ters türev** ya da **belirsiz integral** denir. İntegral, alan, hacim, iş ve olasılık gibi pek çok mühendislik
hesabının temelidir; bu haftaki formüller ve değişken değiştirme yöntemi dönemin sonuna kadar her hafta kullanılacak.

## 1. Ters türev kavramı

F′(x) = f(x) ise **F, f'nin bir ters türevidir**.

f(x) = 2x için F(x) = x², x² + 5, x² − 3 … hepsi ters türevdir, çünkü sabitin türevi sıfırdır. Bu yüzden:

**∫ f(x) dx = F(x) + C**

- ∫ işareti integral, f(x) **integrand**, dx integralin **x'e göre** alındığını gösterir.
- **C** integral sabitidir; belirsiz integralde **asla unutulmaz**.

> 💡 Cevabını kontrol etmenin en kesin yolu: bulduğun sonucun **türevini al**. Integrandı geri elde etmelisin.

## 2. Temel integral formülleri

| İntegral | Sonuç |
|---|---|
| ∫ xⁿ dx (n ≠ −1) | xⁿ⁺¹/(n + 1) + C |
| ∫ 1/x dx | ln\|x\| + C |
| ∫ eˣ dx | eˣ + C |
| ∫ aˣ dx | aˣ / ln a + C |
| ∫ sin x dx | −cos x + C |
| ∫ cos x dx | sin x + C |
| ∫ sec²x dx | tan x + C |
| ∫ csc²x dx | −cot x + C |
| ∫ sec x tan x dx | sec x + C |
| ∫ 1/(1 + x²) dx | arctan x + C |
| ∫ 1/√(1 − x²) dx | arcsin x + C |

**Doğrusallık:** ∫ [a f(x) + b g(x)] dx = a ∫ f dx + b ∫ g dx

### Örnekler

- ∫ (3x² − 4x + 5) dx = x³ − 2x² + 5x + C
- ∫ √x dx = ∫ x^(1/2) dx = (2/3) x^(3/2) + C
- ∫ 1/x³ dx = ∫ x⁻³ dx = x⁻²/(−2) + C = −1/(2x²) + C
- ∫ (x² + 1)/x dx = ∫ (x + 1/x) dx = x²/2 + ln|x| + C

> ⚠️ **Çarpımın ya da bölümün integrali, integrallerin çarpımı/bölümü değildir.** ∫ x · eˣ dx ≠ (x²/2) · eˣ. Önce ifadeyi aç ya da
> uygun yöntemi (değişken değiştirme, kısmi integrasyon) seç.

> ⚠️ ∫ 1/x dx = ln|x|'tir; mutlak değer, x < 0 için de doğru olmasını sağlar. Kuvvet formülü n = −1 için kullanılamaz (paydada 0 çıkar).

## 3. Değişken değiştirme (u-yerine koyma)

Zincir kuralının integral karşılığıdır. Integrandda **bir fonksiyon ve onun türevi** (sabit çarpanı fark etmez) birlikte görünüyorsa kullanılır.

**Adımlar:**

1. İçteki ifadeye u de: u = g(x)
2. du = g′(x) dx yaz
3. İntegrali tamamen u cinsinden yaz (x kalmamalı)
4. u'ya göre integral al
5. u yerine g(x)'i geri koy

### Örnek 1

∫ 2x (x² + 1)⁵ dx: u = x² + 1, du = 2x dx

= ∫ u⁵ du = u⁶/6 + C = **(x² + 1)⁶/6 + C**

### Örnek 2: sabit çarpanı ayarlama

∫ x cos(x²) dx: u = x², du = 2x dx ⇒ x dx = du/2

= (1/2) ∫ cos u du = **(1/2) sin(x²) + C**

### Örnek 3: ln kalıbı

∫ tan x dx = ∫ sin x / cos x dx: u = cos x, du = −sin x dx

= −∫ du/u = −ln|cos x| + C = **ln|sec x| + C**

**Genel kural:** ∫ f′(x)/f(x) dx = **ln|f(x)| + C**

### Örnek 4: doğrusal iç fonksiyon

∫ e^(3x + 1) dx = **(1/3) e^(3x + 1) + C**, ∫ cos(5x) dx = **(1/5) sin(5x) + C**

> 💡 İç fonksiyon ax + b ise sonuç her zaman **1/a** ile çarpılır. Bu kalıp sınavlarda çok sık işe yarar.

## 4. Başlangıç değer problemleri

Türev ve bir noktadaki değer verilip fonksiyon soruluyorsa:

1. İntegral al (C ile).
2. Verilen değeri yerine koyarak C'yi bul.

### Örnek

f′(x) = 6x² − 2, f(1) = 5 ⇒ f(x) = 2x³ − 2x + C. f(1) = 2 − 2 + C = 5 ⇒ C = 5 ⇒ **f(x) = 2x³ − 2x + 5**

### Örnek: hareket problemi

İvme a(t) = 6t, v(0) = 2, s(0) = 1:

- v(t) = ∫ 6t dt = 3t² + C₁, v(0) = 2 ⇒ **v(t) = 3t² + 2**
- s(t) = ∫ (3t² + 2) dt = t³ + 2t + C₂, s(0) = 1 ⇒ **s(t) = t³ + 2t + 1**

> 💡 İkinci türev verilirse **iki kez** integral alınır ve **iki sabit** (C₁, C₂) için iki koşul gerekir.

## Sınavda nasıl çıkar?

- Temel integral: önce ifadeyi aç, kökleri ve kesirleri üslü yaz, sonra formül.
- Değişken değiştirme: "içteki ifadenin türevi dışarıda var mı?" sorusunu sor.
- f′/f kalıbı ⇒ ln|f|.
- Başlangıç değer: C'yi mutlaka bul; cevap tek bir fonksiyon olmalı.
- Her zaman türev alarak kontrol et.
