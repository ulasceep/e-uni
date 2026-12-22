# 6. Hafta: Zincir Kuralı ve Kapalı Türev

## kolay

? coktan
f(x) = (2x + 1)³ fonksiyonunun türevi nedir?
- 3(2x + 1)²
- 2(2x + 1)³
- 3(2x + 1)
* 6(2x + 1)²
- 6(2x + 1)³
> Zincir kuralı: 3(2x + 1)² · (2x + 1)′ = 3(2x + 1)² · 2 = 6(2x + 1)². {{neden: Zincir kuralıyla önce dış kuvvetin, sonra iç ifadenin türevini çarp}}

? coktan
(sin 5x)′ aşağıdakilerden hangisidir?
- cos 5x
- −5 cos 5x
- 5 sin 5x
- cos x
* 5 cos 5x
> Dıştakinin türevi cos 5x, içtekinin türevi 5. Çarpım 5 cos 5x.

? coktan
y = e^(4x) ise y′ nedir?
* 4e^(4x)
- e^(4x)
- 4x e^(4x − 1)
- e^(4x)/4
- 4e^x
> (e^u)′ = e^u · u′ = e^(4x) · 4. {{neden: Üstel fonksiyona zincir kuralını uygula}}

? coktan
y = ln(x² + 1) ise y′ nedir?
- 1/(x² + 1)
* 2x/(x² + 1)
- 2x
- 2x ln(x² + 1)
- x/(x² + 1)
> (ln u)′ = u′/u = 2x/(x² + 1). {{neden: Doğal logaritmaya zincir kuralını uygula}}

? coktan
x² + y² = 25 çemberi için dy/dx nedir?
- x/y
- −y/x
* −x/y
- 2x
- y/x
> Kapalı türev: 2x + 2y y′ = 0 ⇒ y′ = −x/y. {{neden: Denklemin iki tarafının x'e göre kapalı türevini al ¦ Türev ifadesi y′'yi denklemde yalnız bırak}}

? coktan
(arctan x)′ aşağıdakilerden hangisidir?
- 1/√(1 − x²)
- −1/(1 + x²)
- sec² x
* 1/(1 + x²)
- 1/(1 − x²)
> Ters trigonometrik türev formülü: (arctan x)′ = 1/(1 + x²).

? coktan
f(x) = x⁴ ise f″(x) nedir?
- 4x³
- 24x
- 12x³
- 4x²
* 12x²
> f′ = 4x³, f″ = 12x². {{neden: Kuvvet kuralını iki kez art arda uygula}}

? dy
(cos 3x)′ = −3 sin 3x'tir.
= doğru
> Dıştakinin türevi −sin 3x, içtekinin türevi 3. Çarpım −3 sin 3x.

? dy
x³ + y³ = 6 denkleminde kapalı türev alırken y³ teriminin türevi 3y²'dir.
= yanlış
> y, x'in fonksiyonu olduğundan zincir kuralı uygulanır: (y³)′ = 3y² · y′. y′ çarpanı unutulmamalıdır.

? dy
(eˣ)⁽¹⁰⁰⁾ = eˣ'tir.
= doğru
> eˣ'in türevi kendisidir; kaç kez türev alınırsa alınsın sonuç eˣ'tir.

## orta

? coktan
y = √(1 + x³) ise y′ nedir?
* 3x²/(2√(1 + x³))
- 1/(2√(1 + x³))
- 3x²√(1 + x³)
- 3x²/√(1 + x³)
- x³/(2√(1 + x³))
> (√u)′ = u′/(2√u), u = 1 + x³, u′ = 3x². {{neden: Karekök fonksiyonuna zincir kuralını uygula}}

? coktan
y = sin²(3x) ise y′ nedir?
- 2 sin 3x
* 6 sin 3x cos 3x
- 6 sin 3x
- 2 sin 3x cos 3x
- 3 cos² 3x
> Üç katman: kare → sinüs → 3x. 2 sin 3x · cos 3x · 3 = 6 sin 3x cos 3x (= 3 sin 6x).

? coktan
xy + y² = 7 denklemi için dy/dx nedir?
- −y/(2y)
- y/(x + 2y)
* −y/(x + 2y)
- −x/(x + 2y)
- −(x + y)/(2y)
> Türev: (y + x y′) + 2y y′ = 0 ⇒ y′(x + 2y) = −y ⇒ y′ = −y/(x + 2y). {{neden: Çarpım ve kapalı türev kurallarıyla iki tarafın türevini al ¦ y′ içeren terimleri ortak paranteze al ¦ Parantez ifadesine bölerek y′'yi yalnız bırak}}

? coktan
x² + y² = 25 çemberine (3, 4) noktasında çizilen teğetin eğimi nedir?
- 3/4
- −4/3
- 4/3
* −3/4
- −1
> y′ = −x/y = −3/4. {{neden: Çemberin kapalı türevinde verilen noktanın koordinatlarını yerine koy}}

? coktan
y = ln(cos x) ise y′ nedir?
- 1/cos x
- sin x/cos x
- tan x
- −cot x
* −tan x
> (ln u)′ = u′/u = (−sin x)/cos x = −tan x. {{neden: Logaritmaya zincir kuralını uygulayıp trigonometrik oranı yaz}}

? coktan
f(x) = x³ + x ise (f⁻¹)′(2) kaçtır?
* 1/4
- 1/2
- 4
- 1/13
- 13
> f(a) = 2 ⇒ a³ + a = 2 ⇒ a = 1. f′(x) = 3x² + 1 ⇒ f′(1) = 4. (f⁻¹)′(2) = 1/f′(1) = 1/4. {{neden: Ters fonksiyon türevi için karşılık gelen a noktasını ara ¦ Fonksiyon kuralında a değerini yerine yaz ¦ Denklemi sağlayan a değerini belirle ¦ Kuvvet kuralıyla fonksiyonun türevini al ¦ Bulunan a değerini türevde yerine koy ¦ Ters fonksiyonun türev formülünü uygula}}

? coktan
y = 2ˣ ise y′ nedir?
- x · 2ˣ⁻¹
* 2ˣ ln 2
- 2ˣ
- 2ˣ / ln 2
- 2ˣ⁺¹
> 2ˣ = e^(x ln 2) ⇒ türev e^(x ln 2) · ln 2 = 2ˣ ln 2. {{neden: Üstel ifadeyi e tabanına çevir ¦ Üstel fonksiyona zincir kuralını uygulayıp eski biçimine dön}}

? coktan
(arcsin 2x)′ aşağıdakilerden hangisidir?
- 1/√(1 − 4x²)
- 2/√(1 − x²)
* 2/√(1 − 4x²)
- 2/(1 + 4x²)
- −2/√(1 − 4x²)
> (arcsin u)′ = u′/√(1 − u²), u = 2x ⇒ 2/√(1 − 4x²). {{neden: Ters sinüs için zincir kuralı formülünü yaz ¦ İç fonksiyonu ve türevini formülde yerine koy}}

? dy
(sin x)⁽²⁷⁾ = −cos x'tir.
= doğru
> sin x'in türevleri dört adımda bir tekrar eder. 27 = 4·6 + 3 ⇒ üçüncü türevle aynı: −cos x. {{neden: Türev derecesini periyot olan dörde bölüp kalanı belirle ¦ Kalan üç olduğundan sinüsün üçüncü türevini yaz}}

? klasik
x³ + xy + y³ = 3 eğrisine (1, 1) noktasında çizilen teğet doğrusunun denklemini bulunuz.
= Önce nokta eğri üzerinde mi: 1 + 1 + 1 = 3 ✓. Kapalı türev: 3x² + (y + x y′) + 3y² y′ = 0 ⇒ y′ = −(3x² + y)/(x + 3y²). (1, 1)'de y′ = −(3 + 1)/(1 + 3) = −1. Teğet: y − 1 = −1(x − 1) ⇒ y = −x + 2. Puanlama: kapalı türev 4 (xy için çarpım kuralı dahil), eğim 3, doğru denklemi 3. {{neden:  ¦ xy teriminde çarpım kuralıyla iki tarafın kapalı türevini al ¦ y′ terimlerini toplayıp yalnız bırak ¦ Verilen noktanın koordinatlarını türevde yerine koy ¦ Nokta ve eğimle teğet doğrusunun denklemini kur ¦ Parantezi açıp y değişkenini yalnız bırak}}
> xy teriminde çarpım kuralı (y + x y′) kullanılmalıdır; ardından y′ içeren terimler bir tarafta toplanır.

## zor

? coktan
y = xˣ (x > 0) ise y′ nedir?
- x · xˣ⁻¹
- xˣ ln x
- xˣ⁻¹ (x + ln x)
* xˣ (ln x + 1)
- ln x + 1
> Logaritmik türev: ln y = x ln x ⇒ y′/y = ln x + 1 ⇒ y′ = xˣ(ln x + 1). {{neden: İki tarafın doğal logaritmasını alıp üssü başa indir ¦ Sol tarafta kapalı, sağ tarafta çarpım türevi al ¦ İki tarafı y ile çarpıp başlangıç ifadesini yerine yaz}}

? coktan
y = sin(cos(x²)) ise y′ nedir?
- 2x sin(x²) cos(cos(x²))
- cos(cos(x²))
- −sin(x²) cos(cos(x²))
- −2x cos(x²) sin(cos(x²))
* −2x sin(x²) cos(cos(x²))
> Üç katman: cos(cos x²) · (−sin x²) · 2x = −2x sin(x²) cos(cos(x²)). {{neden: Zincir kuralını dıştan içe üç katmana sırayla uygula}}

? coktan
x² + y² = 25 için y″ (ikinci türev) aşağıdakilerden hangisidir?
* −25/y³
- −1/y
- −x/y²
- 25/y³
- −(x + y)/y²
> y′ = −x/y. y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(x² + y²)/y³ = −25/y³. {{neden: Çember denkleminden kapalı türevle birinci türevi yaz ¦ Bölüm kuralıyla ikinci türevi al, y′ ve çember denklemini yerine koy}}

? coktan
f(x) = e^(2x) için f⁽ⁿ⁾(0) aşağıdakilerden hangisidir?
- 2
* 2ⁿ
- n
- 2n
- n!
> Her türev 2 ile çarpar: f⁽ⁿ⁾(x) = 2ⁿ e^(2x) ⇒ f⁽ⁿ⁾(0) = 2ⁿ. {{neden: Zincir kuralını n kez yineleyerek genel türevi yaz ¦ Genel türev ifadesinde x yerine sıfır koy}}

? coktan
f(x) = (x² + 1)/(x − 1)² fonksiyonu için logaritmik türevle f′(x)/f(x) nedir?
- 2x/(x² + 1) + 2/(x − 1)
- 2x/(x² + 1) − 1/(x − 1)
* 2x/(x² + 1) − 2/(x − 1)
- (2x − 2)/(x² + 1)
- 2x/[(x² + 1)(x − 1)]
> ln f = ln(x² + 1) − 2 ln(x − 1) ⇒ f′/f = 2x/(x² + 1) − 2/(x − 1). {{neden: İki tarafın logaritmasını alıp bölüm ve kuvvet özelliklerini uygula ¦ Her terimin x'e göre türevini al}}

? coktan
g(x) = f(3x²) ve f′(12) = 5 ise g′(2) kaçtır?
- 5
- 30
- 12
* 60
- 120
> Zincir kuralı: g′(x) = f′(3x²) · 6x ⇒ g′(2) = f′(12) · 12 = 5 · 12 = 60. {{neden: Zincir kuralıyla dış türev ile iç türevi çarp ¦ Verilen x ve f′ değerlerini yerine koy}}

? coktan
eʸ = x + y denklemiyle tanımlı eğri için dy/dx aşağıdakilerden hangisidir?
- eʸ
- 1/eʸ
- (1 + y)/eʸ
- eʸ − 1
* 1/(eʸ − 1)
> Türev: eʸ y′ = 1 + y′ ⇒ y′(eʸ − 1) = 1 ⇒ y′ = 1/(eʸ − 1). {{neden: İki tarafın x'e göre kapalı türevini al ¦ y′ içeren terimleri sol tarafta ortak paranteze al ¦ Parantez ifadesine bölerek y′'yi yalnız bırak}}

? dy
f(x) = arctan x + arctan(1/x) fonksiyonunun türevi (x > 0) sıfırdır.
= doğru
> (arctan(1/x))′ = [1/(1 + 1/x²)] · (−1/x²) = −1/(x² + 1). Toplam türev 1/(1 + x²) − 1/(1 + x²) = 0. (Gerçekten x > 0'da toplam π/2'dir.) {{neden: İkinci terime zincir kuralını uygulayıp paydayı sadeleştir ¦ İki terimin türevlerini toplayarak sıfır olduğunu göster ¦ }}

? klasik
y = (sin x)^x (0 < x < π) fonksiyonunun türevini logaritmik türev yöntemiyle bulunuz.
= ln y = x ln(sin x). Kapalı türev: y′/y = ln(sin x) + x · (cos x/sin x) = ln(sin x) + x cot x. Buradan y′ = (sin x)^x [ln(sin x) + x cot x]. Puanlama: ln alma 2, çarpım kuralı 3, ln(sin x)'in türevi (zincir kuralı) 3, son ifade 2. {{neden: İki tarafın doğal logaritmasını alıp üssü başa indir ¦ Kapalı ve çarpım türevi al, ardından y ile çarp}}
> Değişken hem tabanda hem üste ise ne kuvvet kuralı ne de üstel kural tek başına işe yarar; logaritma alınmalıdır.

? klasik
f(x) = x⁵ + 2x + 1 fonksiyonunun tersi g = f⁻¹ olmak üzere g′(4) değerini bulunuz. f'nin tersinin var olduğunu kısaca gerekçelendiriniz.
= f′(x) = 5x⁴ + 2 > 0 olduğundan f her yerde artandır, dolayısıyla birebirdir ve tersi vardır. g(4) = a ⇔ f(a) = 4 ⇒ a⁵ + 2a + 1 = 4 ⇒ a = 1 (1 + 2 + 1 = 4). g′(4) = 1/f′(1) = 1/(5 + 2) = 1/7. Puanlama: tersin varlığı 2, g(4) = 1'in bulunması 3, formülün uygulanması 3, sonuç 2. {{neden: Ters fonksiyon tanımından karşılık gelen a değerini yaz ¦ Fonksiyon kuralında a değerini yerine koy ¦ Denklemi sağlayan a kökünü belirle ¦ Ters fonksiyonun türev formülünde f′ değerini yerine koy}}
> Ters fonksiyonun türevinde en kritik adım, f(a) = x denklemini sağlayan a'yı bulmaktır; formül f′(a)'yı ister, f′(x)'i değil.

## kolay

? klasik
y = (3x² − 1)⁴ fonksiyonunun türevini zincir kuralıyla bulunuz.
= Dış: u⁴, iç: u = 3x² − 1. y′ = 4(3x² − 1)³ · 6x = 24x(3x² − 1)³. Puanlama: dış türev 4, iç türev 3, sonuç 3. {{neden: Zincir kuralı için dış ve iç fonksiyonları ayır ¦ Dış türev ile iç türevi çarpıp düzenle}}
> Zincir kuralı: dıştakinin türevi (içi aynen) × içtekinin türevi.

? klasik
y = e^(x² + 1) fonksiyonunun türevini bulunuz.
= y′ = e^(x² + 1) · 2x. Puanlama: üstel türev 5, iç türev 3, sonuç 2.
> (e^u)′ = e^u · u′. {{neden: Üstel fonksiyon için zincir kuralı formülünü yaz}}

? klasik
y = ln(5x − 2) fonksiyonunun türevini bulunuz ve tanım kümesini yazınız.
= Tanım: 5x − 2 > 0 ⇒ x > 2/5. y′ = 5/(5x − 2). Puanlama: tanım 3, türev 7. {{neden: Logaritma içi pozitif olmalı koşulunu yaz ¦ Eşitsizliği çöz ve logaritma zincir kuralıyla türevi al}}
> (ln u)′ = u′/u. {{neden: Doğal logaritma için zincir kuralı formülünü yaz}}

? klasik
y = cos(4x) + sin²x fonksiyonunun türevini bulunuz.
= (cos 4x)′ = −4 sin 4x; (sin²x)′ = 2 sin x cos x = sin 2x. y′ = −4 sin 4x + sin 2x. Puanlama: ilk terim 5, ikinci terim 5. {{neden: Kosinüse zincir kuralını uygula ¦ Zincir kuralıyla türev al ve iki kat açı özdeşliğini kullan ¦ İki terimin türevlerini birleştir}}
> sin²x = (sin x)² olarak düşünülür: dış kare, iç sin x.

? klasik
x² + y² = 100 çemberi için dy/dx'i kapalı türevle bulunuz ve (6, 8) noktasındaki teğetin eğimini hesaplayınız.
= 2x + 2y y′ = 0 ⇒ y′ = −x/y. (6, 8)'de y′ = −6/8 = −3/4. Puanlama: kapalı türev 6, eğim 4. {{neden: İki tarafın x'e göre kapalı türevini al ¦ Denklemden y′ ifadesini yalnız bırak ¦ Verilen noktanın koordinatlarını türevde yerine koy}}
> Kapalı türevde y'nin her teriminde zincir kuralıyla y′ çarpanı oluşur.

? klasik
y = arctan(3x) fonksiyonunun türevini bulunuz.
= (arctan u)′ = u′/(1 + u²) ⇒ y′ = 3/(1 + 9x²). Puanlama: formül 4, iç türev 3, sonuç 3. {{neden: Ters tanjant için zincir kuralı formülünü yaz ¦ İç fonksiyonu ve türevini formülde yerine koy}}
> Ters trigonometrik fonksiyonlarda da zincir kuralı iç türevi ekler.

## orta

? klasik
xy + y³ = 10 eğrisi için dy/dx'i bulunuz ve (2, 2)'nin eğri üzerinde olup olmadığını kontrol edip bu noktadaki eğimi hesaplayınız.
= Kontrol: 2·2 + 8 = 12 ≠ 10 ⇒ (2, 2) eğri üzerinde değildir. Kapalı türev: y + x y′ + 3y² y′ = 0 ⇒ y′ = −y/(x + 3y²). Eğri üzerindeki bir nokta, örneğin (9, 1): 9 + 1 = 10 ✓, eğim −1/(9 + 3) = −1/12. Puanlama: kapalı türev 5, nokta kontrolü 3, uygun noktada eğim 2. {{neden: Verilen koordinatları eğri denkleminde yerine koy ¦ Eşitlik sağlanmadığından noktanın eğri üzerinde olmadığını çıkar ¦ Çarpım ve kapalı türev kurallarıyla iki tarafın türevini al ¦ y′ terimlerini ortak paranteze alıp yalnız bırak ¦ Denklemi sağlayan bir nokta seçip türevde yerine koy}}
> Eğim hesaplamadan önce noktanın eğri üzerinde olduğu mutlaka kontrol edilmelidir.

? klasik
f(x) = x³ + 2x + 1 fonksiyonunun tersinin x = 4'teki türevini bulunuz.
= f(a) = 4 ⇒ a³ + 2a + 1 = 4 ⇒ a = 1. f′(x) = 3x² + 2 ⇒ f′(1) = 5. (f⁻¹)′(4) = 1/5. Puanlama: a'nın bulunması 4, f′(1) 3, sonuç 3. {{neden: Ters fonksiyon türevi için karşılık gelen a noktasını ara ¦ Fonksiyon kuralında a değerini yerine yaz ¦ Denklemi sağlayan a değerini belirle ¦ Kuvvet kuralıyla fonksiyonun türevini al ¦ Bulunan a değerini türevde yerine koy ¦ Ters fonksiyonun türev formülünü uygula}}
> (f⁻¹)′(b) = 1/f′(a), f(a) = b. {{neden: Ters fonksiyonun türev formülünü yaz}}

? klasik
y = x^(sin x) (x > 0) fonksiyonunun türevini logaritmik türevle bulunuz.
= ln y = sin x · ln x ⇒ y′/y = cos x · ln x + sin x/x ⇒ y′ = x^(sin x)(cos x ln x + sin x/x). Puanlama: ln alma 3, çarpım kuralı 4, son ifade 3. {{neden: İki tarafın doğal logaritmasını alıp üssü başa indir ¦ Sağda çarpım kuralıyla iki tarafın x'e göre türevini al ¦ İki tarafı y ile çarpıp y ifadesini yerine yaz}}
> Değişken hem tabanda hem üste ise logaritmik türev zorunludur.

? klasik
y = sin³(2x) fonksiyonunun türevini bulunuz.
= Üç katman: küp → sin → 2x. y′ = 3 sin²(2x) · cos(2x) · 2 = 6 sin²(2x) cos(2x). Puanlama: her katman 3, sonuç 1. {{neden: Zincir kuralını dıştan içe uygulayıp katsayıları çarp}}
> Çok katmanlı fonksiyonlarda dıştan içe her katmanın türevi çarpılır.

? klasik
y = √(x² + 9) eğrisine x = 4 noktasında çizilen teğetin denklemini bulunuz.
= y(4) = 5. y′ = x/√(x² + 9) ⇒ y′(4) = 4/5. Teğet: y − 5 = (4/5)(x − 4) ⇒ y = (4/5)x + 9/5. Puanlama: nokta 2, türev 4, doğru 4. {{neden: Verilen apsis değerini fonksiyonda yerine koyup ordinatı bul ¦ Karekök ve zincir kuralıyla fonksiyonun türevini al ¦ Teğet eğimi için türevde verilen x değerini yerine koy ¦ Nokta-eğim biçiminde teğet doğrusunun denklemini yaz ¦ Parantezi açıp y'yi yalnız bırak}}
> (√u)′ = u′/(2√u). {{neden: Karekök fonksiyonunun zincir kuralı biçimindeki türev formülü}}

? klasik
x² − xy + y² = 3 eğrisinin (1, −1) noktasındaki teğetinin denklemini bulunuz.
= Kontrol: 1 + 1 + 1 = 3 ✓. Türev: 2x − (y + x y′) + 2y y′ = 0 ⇒ y′(2y − x) = y − 2x ⇒ y′ = (y − 2x)/(2y − x). (1, −1): (−1 − 2)/(−2 − 1) = 1. Teğet y + 1 = x − 1 ⇒ y = x − 2. Puanlama: nokta kontrolü 1, kapalı türev 5, eğim 2, doğru 2. {{neden: Verilen noktanın eğri denklemini sağladığını doğrula ¦ Çarpım ve zincir kuralıyla kapalı türev al ¦ y′ içeren terimleri solda toplayıp ortak paranteze al ¦ y′ katsayısına bölerek türevi yalnız bırak ¦ Eğimi bulmak için verilen noktanın koordinatlarını yerine koy ¦ Nokta-eğim biçiminde teğet doğrusunun denklemini yaz ¦ Sabit terimi karşıya atıp y'yi yalnız bırak}}
> xy terimi çarpım kuralı gerektirir: (xy)′ = y + x y′.

## zor

? klasik
x² + y² = 25 için ikinci türev y″'yü x ve y cinsinden bulup sadeleştiriniz.
= y′ = −x/y. y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(y² + x²)/y³ = −25/y³. Puanlama: birinci türev 2, ikinci türev kurulumu 4, y′'nün yerine konması 2, sadeleştirme 2. {{neden: Kapalı türev alıp y′ ifadesini yalnız bırak ¦ Bölüm kuralıyla ikinci türevi al, y′ ve çember denklemini yerine koy}}
> İkinci türevde y′ yerine bulunan ifade konur ve eğri denklemiyle sadeleştirilir.

? klasik
y = (x² + 1)³ (2x − 1)⁴ / √(x + 3) fonksiyonunun türevini logaritmik türev yöntemiyle bulunuz (x > 1/2).
= ln y = 3 ln(x² + 1) + 4 ln(2x − 1) − (1/2) ln(x + 3). y′/y = 6x/(x² + 1) + 8/(2x − 1) − 1/(2(x + 3)). y′ = y · [6x/(x² + 1) + 8/(2x − 1) − 1/(2(x + 3))]. Puanlama: logaritma açılımı 4, terimlerin türevi 4, sonuç 2. {{neden: İki tarafın doğal logaritmasını alıp çarpım, bölüm ve üs özelliklerini uygula ¦ Her terime zincir kuralıyla logaritma türevini uygula ¦ İki tarafı y ile çarparak y′ ifadesini yalnız bırak}}
> Çok çarpanlı ifadelerde logaritmik türev, çarpım ve bölüm kurallarını tekrar tekrar uygulamaktan çok daha kısadır.

? klasik
eˣʸ = x + y eğrisi için dy/dx'i bulunuz ve (0, 1) noktasındaki eğimi hesaplayınız.
= Kontrol: e⁰ = 1 = 0 + 1 ✓. Türev: eˣʸ(y + x y′) = 1 + y′ ⇒ y′(x eˣʸ − 1) = 1 − y eˣʸ ⇒ y′ = (1 − y eˣʸ)/(x eˣʸ − 1). (0, 1): (1 − 1)/(0 − 1) = 0. Puanlama: nokta 1, kapalı türev 5, sadeleştirme 2, eğim 2. {{neden: Verilen noktanın eğri üzerinde olduğunu doğrula ¦ Üstel fonksiyonda zincir ve çarpım kuralıyla kapalı türev al ¦ y′ içeren terimleri solda toplayıp ortak paranteze al ¦ y′ katsayısına bölerek türevi yalnız bırak ¦ Eğimi bulmak için verilen noktanın koordinatlarını yerine koy}}
> Üstteki çarpım için zincir ve çarpım kuralları birlikte uygulanır.

? klasik
f(x) = sin x için f⁽ⁿ⁾(x) genel formülünü bulunuz ve f⁽¹⁰³⁾(0) değerini hesaplayınız.
= Türevler dört adımda tekrar eder: sin, cos, −sin, −cos. Genel: f⁽ⁿ⁾(x) = sin(x + nπ/2). 103 = 4·25 + 3 ⇒ f⁽¹⁰³⁾ = −cos x ⇒ f⁽¹⁰³⁾(0) = −1. Puanlama: periyodiklik 3, genel formül 3, kalan hesabı 2, sonuç 2. {{neden: Her türevdeki faz kaymasını genel n mertebesi için yaz ¦ Periyot döngüsündeki yerini bulmak için mertebeyi dörde böl ¦ Kalan sayıya karşılık gelen üçüncü türev ifadesini seç ¦ Bulunan türev ifadesinde x yerine sıfır koy}}
> Periyodik türevlerde n'nin 4'e bölümünden kalan yeterlidir.

? klasik
g(x) = f(x²) · f(x) ve f(1) = 2, f′(1) = 3 ise g′(1) değerini bulunuz.
= g′(x) = f′(x²) · 2x · f(x) + f(x²) · f′(x). x = 1: f′(1) · 2 · f(1) + f(1) · f′(1) = 3 · 2 · 2 + 2 · 3 = 12 + 6 = 18. Puanlama: çarpım kuralı 3, zincir kuralı 3, yerine koyma 2, sonuç 2. {{neden: Çarpım kuralını ve ilk çarpan için zincir kuralını uygula ¦ Verilen x, f ve f′ değerlerini türev ifadesinde yerine koy}}
> Soyut fonksiyonlu türev sorularında kurallar aynen uygulanır, değerler en sonda yerine konur.
