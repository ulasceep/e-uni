# 13. Hafta: Sayısal İntegral

## kolay

? coktan
Tek uygulamalı yamuk kuralı aşağıdakilerden hangisidir?
- (b − a)·f((a + b)/2)
* (b − a)·[f(a) + f(b)]/2
- (b − a)·[f(a) + 4f(m) + f(b)]/6
- (b − a)·[f(b) − f(a)]
- [f(a) + f(b)]/(b − a)
> İki uç noktadan geçen doğrunun altındaki alan; birinci seçenek orta nokta, üçüncü Simpson 1/3 kuralıdır.

? coktan
Bileşik Simpson 1/3 kuralı uygulanabilmesi için alt aralık sayısı n hangi koşulu sağlamalıdır?
- Tek olmalı
* Çift olmalı
- 3'ün katı olmalı
- Asal olmalı
- Herhangi bir sayı olabilir
> Simpson 1/3 her uygulamada iki alt aralık kullanır; tek sayıda aralıkta son üç aralık için 3/8 kuralı eklenir.

? coktan
∫₀² x² dx için tek uygulamalı yamuk kuralı kaç verir?
- 2,6667
- 3
* 4
- 8
- 2
> 2·(0 + 4)/2 = 4. Gerçek değer 8/3 = 2,6667; yamuk dışbükey fonksiyonda fazla tahmin yapar.

? coktan
Simpson 1/3 kuralı hangi dereceye kadar polinomları tam olarak integre eder?
- 1
- 2
* 3
- 4
- 5
> Parabolden türetilmesine rağmen hata terimi f⁽⁴⁾'e bağlıdır; kübikler için tamdır.

? coktan
n noktalı Gauss–Legendre formülü en fazla kaçıncı dereceden polinomları tam integre eder?
- n − 1
- n
- 2n
* 2n − 1
- n²
> n düğüm ve n ağırlık, 2n serbest parametre verir; 0'dan 2n − 1'e kadar tüm kuvvetler için tam olabilir.

? dy
Bileşik yamuk kuralında alt aralık sayısı iki katına çıkarılırsa hata yaklaşık dörtte bire iner.
= doğru
> Bileşik yamuğun hatası O(h²)'dir.

? dy
Gauss–Legendre kuadratürü, yalnızca eşit aralıklı ölçüm tablosu olarak bilinen verilerin integralinde doğrudan kullanılabilir.
= yanlış
> Gauss düğümleri özel noktalardadır; fonksiyonun bu noktalarda hesaplanabilmesi gerekir. Tablo verisinde yamuk ve Simpson kullanılır.

? klasik
∫₀¹ e^x dx integralini bileşik yamuk kuralıyla n = 2 ve n = 4 için hesaplayınız (6 ondalık) ve gerçek değer 1,718282 ile yüzde bağıl hataları bulunuz.
= n = 2, h = 0,5: (0,5/2)[1 + 2·1,648721 + 2,718282] = 0,25·7,015724 = **1,753931** (%2,07).
= n = 4, h = 0,25: (0,25/2)[1 + 2(1,284025 + 1,648721 + 2,117000) + 2,718282] = 0,125·13,817774 = **1,727222** (%0,52). Puanlama: her hesap 2, hatalar 1. {{neden: İki alt aralık için bileşik yamuk kuralını uygulayıp yüzde hatayı bul ¦ Dört alt aralık için bileşik yamuk kuralını uygulayıp yüzde hatayı bul}}
> Hata oranı 0,035649/0,008940 ≈ 4,0; O(h²) doğrulanır.

? klasik
∫₀¹ e^x dx integralini Simpson 1/3 kuralıyla n = 2 için hesaplayınız (6 ondalık) ve yüzde bağıl hatayı bulunuz.
= h = 0,5: (0,5/3)[1 + 4·1,648721 + 2,718282] = (0,5/3)·10,313166 = **1,718861**.
= Hata 1,718861 − 1,718282 = 0,000579 (%0,034). Puanlama: hesap 4, hata 1. {{neden: İki alt aralık için Simpson 1/3 kuralında fonksiyon değerlerini yerine koy ¦ Yaklaşık sonuçtan gerçek değeri çıkararak mutlak ve bağıl hatayı bul}}
> Aynı üç noktayla yamuk %2,07 hata vermişti.

? klasik
∫₁² (1/x) dx = ln 2 integralini tek uygulamalı yamuk ve Simpson 1/3 kuralıyla hesaplayınız (6 ondalık); gerçek değer 0,693147 ile karşılaştırınız.
= Yamuk: 1·(1 + 0,5)/2 = **0,750000** (hata 0,056853).
= Simpson (h = 0,5): (0,5/3)(1 + 4/1,5 + 0,5) = (0,5/3)(4,166667) = **0,694444** (hata 0,001297). Puanlama: her yöntem 2, karşılaştırma 1. {{neden: Uç değerlerle tek uygulamalı yamuk kuralını uygulayıp hatayı bul ¦ Uç ve orta değerlerle Simpson 1/3 kuralını uygulayıp hatayı bul}}
> Simpson aynı fonksiyon değeri sayısına yakın maliyetle çok daha doğrudur.

? klasik
Bir aracın hızı (m/s) t = 0, 2, 4, 6, 8 s için 0, 10, 18, 24, 28 olarak ölçülmüştür. 8 saniyede alınan yolu bileşik yamuk ve bileşik Simpson 1/3 ile hesaplayınız.
= Yamuk (h = 2): (2/2)[0 + 2(10 + 18 + 24) + 28] = 104 + 28 = **132 m**.
= Simpson (n = 4): (2/3)[0 + 4(10 + 24) + 2·18 + 28] = (2/3)(200) = **133,33 m**. Puanlama: her yöntem 2,5. {{neden: Verilen hız değerlerini bileşik yamuk kuralında yerine koy ¦ Verilen hız değerlerini bileşik Simpson 1/3 kuralında yerine koy}}
> Yol, hız–zaman eğrisinin altındaki alandır.

? klasik
Yamuk kuralını, iki noktadan geçen doğrunun integralini alarak türetiniz.
= f₁(x) = f(a) + [(f(b) − f(a))/(b − a)](x − a).
= ∫ₐᵇ f₁ dx = f(a)(b − a) + [(f(b) − f(a))/(b − a)]·(b − a)²/2 = (b − a)[f(a) + f(b)]/2. Puanlama: doğru denklemi 2, integral 3. {{neden: Uç noktalardan geçen doğrunun denklemini yaz ¦ Doğru denkleminin aralık üzerindeki integralini alıp sadeleştir}}
> Geometrik olarak yamuk alanıdır.

? klasik
x = 0, 1, 3, 4 noktalarında f = 1, 2, 3, 2 olarak ölçülmüştür (eşit olmayan aralıklar). İntegrali yamuk kuralıyla hesaplayınız.
= Aralıklar: [0, 1] h = 1: (1 + 2)/2 = 1,5. [1, 3] h = 2: 2·(2 + 3)/2 = 5. [3, 4] h = 1: (3 + 2)/2 = 2,5.
= I ≈ 1,5 + 5 + 2,5 = **9**. Puanlama: her aralık 1,5, toplam 0,5. {{neden: İlk alt aralıkta tek uygulamalı yamuk kuralını uygula ¦ İkinci alt aralıkta tek uygulamalı yamuk kuralını uygula ¦ Üçüncü alt aralıkta tek uygulamalı yamuk kuralını uygula ¦ Alt aralıklardan elde edilen alanları toplayarak integrali bul}}
> Eşit olmayan aralıkta her parçanın kendi genişliği kullanılır.

? klasik
Newton–Cotes formüllerinde "kapalı" ve "açık" formül farkını açıklayınız; her birine bir örnek ve açık formüllerin kullanım alanını yazınız.
= Kapalı formüller aralığın uç noktalarındaki fonksiyon değerlerini kullanır (yamuk, Simpson 1/3, Simpson 3/8).
= Açık formüller uç noktaları kullanmaz (orta nokta kuralı). Uçta fonksiyonun tanımsız olduğu (tekil) integrallerde ve adi diferansiyel denklemlerin çok adımlı çözümünde kullanılır. Puanlama: tanımlar 3, kullanım 2.
> ∫₀¹ dx/√x gibi bir integralde f(0) tanımsız olduğundan kapalı formül uygulanamaz.

## orta

? coktan
∫₀¹ e^x dx için Simpson 3/8 kuralı (h = 1/3) kaç verir? (6 ondalık; e^(1/3) = 1,395612, e^(2/3) = 1,947734)
- 1,718861
* 1,718540
- 1,718282
- 1,753931
- 1,859141
> (3·(1/3)/8)(1 + 3·1,395612 + 3·1,947734 + 2,718282) = 0,125·13,748320 = 1,718540. 1,718861 Simpson 1/3 sonucudur. {{neden: Verilen fonksiyon değerlerini Simpson 3/8 kuralında yerine koy}}

? coktan
Romberg tablosunda I(h) = 1,753931 ve I(h/2) = 1,727222 (bileşik yamuk) ise O(h⁴) doğruluklu tahmin kaçtır? (6 ondalık)
- 1,740577
- 1,700513
* 1,718319
- 1,718861
- 1,736125
> (4·1,727222 − 1,753931)/3 = (6,908888 − 1,753931)/3 = 1,718319. Bu değer n = 4 bileşik Simpson'a eşittir. {{neden: İki bileşik yamuk tahminini Richardson ekstrapolasyon formülünde birleştir ¦ }}

? coktan
İki noktalı Gauss–Legendre formülünün [−1, 1] aralığındaki düğüm ve ağırlıkları hangisidir?
- x = ±0,5; c = 1
* x = ±0,577350; c = 1
- x = ±0,774597; c = 5/9
- x = ±1; c = 1
- x = 0; c = 2
> ±1/√3 düğümleri ve birim ağırlıklar f = 1, x, x², x³ için tam sonuç verir. ±0,774597 üç noktalı formülün uç düğümleridir.

? coktan
∫₀¹ e^x dx için bileşik yamukla |E| ≤ 10⁻⁴ doğruluk istenmektedir. Hata sınırı (b − a)³M₂/(12n²) kullanılırsa gereken en küçük n kaçtır? (M₂ = e)
- 4
- 24
* 48
- 2265
- 100
> n² ≥ e/(12·10⁻⁴) = 2265,2 ⇒ n ≥ 47,6 ⇒ n = 48. 2265 n²'nin kendisidir. {{neden: Bileşik yamuk hata sınırından n² ifadesini yalnız bırak ¦ İki tarafın karekökünü alarak n için alt sınırı bul ¦ Alt sınırı sağlayan en küçük tam sayıyı seç}}

? coktan
∫₀^π sin x dx = 2 integrali için bileşik Simpson 1/3 kuralı n = 4 ile kaç verir? (4 ondalık)
- 2,0944
- 1,8961
* 2,0046
- 1,9358
- 2,0000
> h = π/4: (π/12)[0 + 4(0,707107 + 0,707107) + 2·1 + 0] = (π/12)·7,656854 = 2,0046. 2,0944 n = 2 Simpson, 1,8961 n = 4 yamuk sonucudur. {{neden: Dört alt aralık için bileşik Simpson 1/3 kuralını uygula ¦ }}

? dy
Simpson 3/8 kuralının hata mertebesi Simpson 1/3 kuralıyla aynıdır; asıl kullanım nedeni tek sayıda alt aralık durumudur.
= doğru
> Her ikisinin de hata terimi h⁵f⁽⁴⁾ mertebesindedir; 3/8 kuralı tek sayıda aralıkta 1/3 ile birleştirilir.

? dy
Romberg integrasyonunun ikinci sütunu (O(h⁴)), aynı noktalar kullanılarak elde edilen bileşik Simpson 1/3 sonucuyla aynıdır.
= doğru
> (4T(h/2) − T(h))/3 cebirsel olarak bileşik Simpson formülüne eşittir.

? klasik
∫₀^0,8 (0,2 + 25x − 200x² + 675x³ − 900x⁴ + 400x⁵) dx için bileşik yamuk kuralını n = 4 ile uygulayınız (4 ondalık). Fonksiyon değerleri: f(0) = 0,2; f(0,2) = 1,288; f(0,4) = 2,456; f(0,6) = 3,464; f(0,8) = 0,232. Gerçek değer 1,640533.
= h = 0,2: I ≈ 0,1·[0,2 + 2(1,288 + 2,456 + 3,464) + 0,232] = 0,1·14,848 = **1,4848**.
= Hata 0,1557 (%9,5). Puanlama: formül 1, hesap 3, hata 1. {{neden: Verilen fonksiyon değerlerini bileşik yamuk kuralında yerine koy}}
> Tek uygulamalı yamuk aynı integral için 0,1728 (%89,5 hata) vermişti.

? klasik
f(0) = 0,2; f(0,2) = 1,288; f(0,4) = 2,456; f(0,6) = 3,464; f(0,8) = 0,232 değerleriyle ∫₀^0,8 f(x) dx için bileşik Simpson 1/3 kuralını n = 4 ile uygulayınız (6 ondalık) ve gerçek değer 1,640533'e göre yüzde hatayı bulunuz.
= h = 0,2: (0,2/3)[0,2 + 4(1,288 + 3,464) + 2·2,456 + 0,232] = (0,2/3)(24,352) = **1,623467**.
= Hata 1,640533 − 1,623467 = 0,017067 (%1,04). Puanlama: katsayılar 2, hesap 2, hata 1. {{neden: Verilen fonksiyon değerlerini bileşik Simpson 1/3 kuralında yerine koy ¦ Gerçek değerden yaklaşık sonucu çıkararak mutlak ve yüzde hatayı bul}}
> Aynı beş noktayla yamuk %9,5 hata vermiştir.

? klasik
∫₀¹ e^(−x²) dx integralini bileşik Simpson 1/3 kuralıyla n = 4 için hesaplayınız (6 ondalık). Gerçek değer 0,746824.
= h = 0,25; f(0) = 1; f(0,25) = 0,939413; f(0,5) = 0,778801; f(0,75) = 0,569783; f(1) = 0,367879.
= I ≈ (0,25/3)[1 + 4(0,939413 + 0,569783) + 2·0,778801 + 0,367879] = (0,25/3)(8,962266) = **0,746855**. Hata 3,1×10⁻⁵. Puanlama: değerler 2, hesap 2, hata 1. {{neden: Aralık uzunluğunu alt aralık sayısına bölerek adım uzunluğunu bul ¦ Fonksiyonu ilk düğüm noktasında değerlendir ¦ Fonksiyonu ikinci düğüm noktasında değerlendir ¦ Fonksiyonu üçüncü düğüm noktasında değerlendir ¦ Fonksiyonu dördüncü düğüm noktasında değerlendir ¦ Fonksiyonu son düğüm noktasında değerlendir ¦ Bulunan fonksiyon değerlerini bileşik Simpson 1/3 kuralında yerine koy}}
> Bu integralin analitik bir ifadesi yoktur; hata fonksiyonu erf ile tanımlanır.

? klasik
∫₀¹ e^x dx için iki noktalı Gauss–Legendre formülünü uygulayınız (6 ondalık).
= Dönüşüm: x = 0,5 + 0,5t, dx = 0,5dt. Düğümler t = ±0,577350 ⇒ x = 0,211325 ve 0,788675.
= I ≈ 0,5·[e^0,211325 + e^0,788675] = 0,5·(1,235314 + 2,200479) = **1,717896**. Gerçek 1,718282; hata 3,9×10⁻⁴. Puanlama: dönüşüm 2, düğümler 1, hesap 2. {{neden: İntegral aralığını standart Gauss aralığına doğrusal dönüşümle taşı ¦ İki noktalı Gauss–Legendre düğümlerini belirle ¦ Standart düğümleri doğrusal dönüşümle özgün x aralığına aktar ¦ Dönüştürülmüş noktalardaki fonksiyon değerlerini Gauss–Legendre formülünde topla}}
> Yalnızca iki fonksiyon değeriyle Simpson n = 2'den (üç değer, hata 5,8×10⁻⁴) daha doğru sonuç alınmıştır.

? klasik
∫₁² (1/x) dx için Romberg tablosunu üç satır olarak doldurunuz (bileşik yamuk n = 1, 2, 4: 0,750000; 0,708333; 0,697024). Sonucu ln 2 = 0,693147 ile karşılaştırınız.
= O(h⁴): (4·0,708333 − 0,75)/3 = **0,694444**; (4·0,697024 − 0,708333)/3 = **0,693254**.
= O(h⁶): (16·0,693254 − 0,694444)/15 = **0,693175**. Hata 2,8×10⁻⁵. Puanlama: O(h⁴) sütunu 2, O(h⁶) 2, yorum 1. {{neden: İlk iki yamuk değerinden Richardson ekstrapolasyonuyla O(h⁴) tahminini bul ¦ Son iki yamuk değerinden Richardson ekstrapolasyonuyla O(h⁴) tahminini bul ¦ İki O(h⁴) tahminini birleştirerek O(h⁶) Romberg değerini bul}}
> Yamuğun en iyi değeri (0,697024) 3,9×10⁻³ hatalıydı; Romberg hatayı yüz kattan fazla azaltmıştır.

? klasik
x⁴ fonksiyonunun [0, 2] aralığındaki integrali (gerçek 6,4) Simpson 1/3 (h = 1), Simpson 3/8 (h = 2/3) ve iki noktalı Gauss ile hesaplanırsa sonuçlar ne olur? (4 ondalık) Neden hiçbiri tam değildir?
= Simpson 1/3: (1/3)(0 + 4·1 + 16) = **6,6667**. Simpson 3/8: (3·(2/3)/8)(0 + 3·(2/3)⁴ + 3·(4/3)⁴ + 16) = 0,25·26,0741 = **6,5185**. Gauss 2: 1·[(1 − 0,57735)⁴ + (1 + 0,57735)⁴] = **6,2222**.
= Üç formül de en fazla üçüncü dereceye kadar tamdır; x⁴'ün dördüncü türevi 24 ≠ 0 olduğundan hata vardır. Puanlama: her değer 1,5, açıklama 0,5. {{neden: Uç ve orta değerlerle Simpson 1/3 kuralını uygula ¦ Dört eşit aralıklı noktayla Simpson 3/8 kuralını uygula ¦ Aralığı standart aralığa dönüştürüp iki noktalı Gauss kuralını uygula}}
> Simpson formülleri fazla, iki noktalı Gauss eksik tahmin yapmıştır.

? klasik
Orta nokta kuralını (I ≈ (b − a)f((a + b)/2)) ∫₀¹ e^x dx için n = 2 alt aralıkla uygulayınız (6 ondalık) ve aynı n ile yamuk sonucu 1,753931 ile karşılaştırınız.
= h = 0,5; orta noktalar 0,25 ve 0,75: I ≈ 0,5·(1,284025 + 2,117000) = **1,700513**.
= Hatalar: orta nokta −0,017769; yamuk +0,035649. Orta noktanın hatası yamuğunkinin yaklaşık yarısı ve ters işaretlidir. Puanlama: hesap 3, karşılaştırma 2. {{neden: Aralık uzunluğunu alt aralık sayısına bölerek adım uzunluğunu bul ¦ Alt aralıkların orta noktalarındaki fonksiyon değerlerini orta nokta kuralında topla}}
> (2·1,700513 + 1,753931)/3 = 1,718319, yani n = 4 Simpson sonucu elde edilir.

## zor

? coktan
∫₁² (1/x) dx için bileşik Simpson ile |E| ≤ 10⁻⁵ istenmektedir. |E| ≤ (b − a)⁵M₄/(180n⁴) ve M₄ = max|24/x⁵| = 24 ise en küçük uygun n kaçtır?
- 10
- 11
* 12
- 130
- 6
> n⁴ ≥ 24/(180·10⁻⁵) = 13333 ⇒ n ≥ 10,75. Simpson için n çift olmalı ⇒ 12. 11 çiftlik koşulunu, 130 ise yamuk sınırını yansıtır. {{neden: Bileşik Simpson hata sınırından n⁴ ifadesini yalnız bırak ¦ Dördüncü dereceden kök alıp Simpson için çiftlik koşulunu belirt ¦ Koşulu sağlayan en küçük çift tam sayıyı seç}}

? coktan
∫₀^0,8 polinom integrali (gerçek 1,640533) için Romberg tablosunda O(h⁴) değerleri 1,367467 ve 1,623467'dir. O(h⁶) değeri kaçtır?
- 1,595467
* 1,640533
- 1,708800
- 1,623467
- 1,657600
> (16·1,6234667 − 1,3674667)/15 = (25,9754667 − 1,3674667)/15 = 1,640533; beşinci dereceden polinom için tam sonuç. {{neden: İki O(h⁴) Romberg tahminini birleştirerek O(h⁶) değerini elde et}}

? coktan
Üç noktalı Gauss–Legendre formülü ∫₀^0,8 (beşinci dereceden polinom) dx için neden tam sonuç verir?
- Aralık kısa olduğu için
* 3 noktalı Gauss 2·3 − 1 = 5. dereceye kadar tamdır
- Düğümler eşit aralıklı olduğu için
- Ağırlıkların toplamı 2 olduğu için
- Polinom tek fonksiyon olduğu için
> n noktalı Gauss–Legendre 2n − 1 dereceye kadar polinomları tam integre eder.

? coktan
Bileşik yamukla hesaplanan iki değer T(h) = 1,0688 ve T(h/2) = 1,4848 ise T(h/2)'nin hatası için Richardson tabanlı tahmin nedir? (4 ondalık)
- 0,4160
* 0,1387
- 0,1040
- 0,0277
- 0,5547
> E(h/2) ≈ [T(h/2) − T(h)]/3 = 0,4160/3 = 0,1387. Gerçek hata 0,1557; tahmin mertebe olarak doğrudur. {{neden: İki bileşik yamuk tahmininin farkıyla Richardson hata kestirimini uygula}}

? coktan
∫₀¹ x^(−1/2) dx = 2 integrali için aşağıdakilerden hangisi doğrudan uygulanabilir?
- Tek uygulamalı yamuk kuralı
- Bileşik Simpson 1/3
- Simpson 3/8
* Gauss–Legendre kuadratürü
- Romberg (yamuk tabanlı)
> x = 0'da integrand tanımsızdır; uç noktaları kullanmayan açık formüller (Gauss, orta nokta) uygulanabilir. Yakınsama yine de yavaştır; x = t² dönüşümü daha iyidir.

? dy
n noktalı Gauss–Legendre formülünün tam integre ettiği polinom derecesi, n + 1 noktalı kapalı Newton–Cotes formülününkinden hiçbir zaman düşük değildir.
= doğru
> n noktalı Gauss 2n − 1 dereceye kadar tamdır; Newton–Cotes ile aynı dereceye ulaşmak için yaklaşık 2n nokta gerekir.

? dy
Romberg integrasyonu, integrandın aralık içinde süreksiz türevlere sahip olduğu durumlarda da her sütunda iki mertebe kazandırır.
= yanlış
> Romberg, yamuk hatasının h², h⁴, … biçiminde açılmasına (yeterli düzgünlüğe) dayanır; türevler süreksizse bu açılım geçersiz olur ve kazanç kaybolur.

? klasik
∫₀¹ e^x dx için Romberg tablosunu üç satır olarak oluşturunuz (bileşik yamuk n = 1, 2, 4: 1,859141; 1,753931; 1,727222). Son değerin hatasını bulunuz.
= O(h⁴): (4·1,753931 − 1,859141)/3 = **1,718861**; (4·1,727222 − 1,753931)/3 = **1,718319**.
= O(h⁶): (16·1,718319 − 1,718861)/15 = **1,718283**. Gerçek 1,718282 ⇒ hata yaklaşık 1×10⁻⁶. Puanlama: O(h⁴) 2, O(h⁶) 2, hata 1. {{neden: İlk iki yamuk değerinden Richardson ekstrapolasyonuyla O(h⁴) tahminini bul ¦ Son iki yamuk değerinden Richardson ekstrapolasyonuyla O(h⁴) tahminini bul ¦ İki O(h⁴) tahminini birleştirerek O(h⁶) Romberg değerini bul ¦  ¦ Son Romberg değeri ile gerçek değer arasındaki farkı bul}}
> Beş fonksiyon değeriyle altı anlamlı basamak doğruluk elde edilmiştir.

? klasik
İki noktalı Gauss–Legendre formülünü, c₀f(x₀) + c₁f(x₁) ifadesinin [−1, 1]'de f = 1, x, x², x³ için tam olması koşulundan türetiniz.
= Koşullar: c₀ + c₁ = 2; c₀x₀ + c₁x₁ = 0; c₀x₀² + c₁x₁² = 2/3; c₀x₀³ + c₁x₁³ = 0.
= Simetri varsayımıyla x₁ = −x₀, c₀ = c₁ ⇒ ikinci ve dördüncü denklem kendiliğinden sağlanır; birinciden c₀ = c₁ = 1; üçüncüden 2x₀² = 2/3 ⇒ x₀ = ±1/√3.
= Formül: ∫₋₁¹ f dx ≈ f(−1/√3) + f(1/√3). Puanlama: denklemler 2, çözüm 2, sonuç 1. {{neden: Sabit fonksiyon için tam entegrasyon koşulunu yaz ¦ Doğrusal fonksiyon için tam entegrasyon koşulunu yaz ¦ İkinci derece terim için tam entegrasyon koşulunu yaz ¦ Üçüncü derece terim için tam entegrasyon koşulunu yaz ¦ Aralık simetrisinden düğüm ve ağırlık simetrisini varsay ¦ Simetriyle sadeleşen ilk denklemden ağırlıkları belirle ¦ Bulunan ağırlıkları üçüncü denklemde yerine koy ¦ İki tarafın karekökünü alarak Gauss düğümlerini elde et ¦ Bulunan ağırlık ve düğümlerle iki noktalı Gauss–Legendre formülünü yaz}}
> Dört bilinmeyen dört koşulla belirlenir; bu yüzden formül üçüncü dereceye kadar tamdır.

? klasik
∫₀¹ e^(−x²) dx için üç noktalı Gauss–Legendre formülünü uygulayınız (6 ondalık; düğümler 0, ±0,774597; ağırlıklar 8/9, 5/9).
= x = 0,5 + 0,5t: düğümler x = 0,5; 0,5 ± 0,387298 = 0,112702 ve 0,887298.
= f(0,5) = 0,778801; f(0,112702) = 0,987379; f(0,887298) = 0,455073.
= I ≈ 0,5·[(8/9)·0,778801 + (5/9)(0,987379 + 0,455073)] = 0,5·(0,692268 + 0,801362) = **0,746815**. Puanlama: dönüşüm 1, değerler 2, hesap 2. {{neden: Doğrusal dönüşümle merkez Gauss düğümünü özgün aralığa taşı ¦ Doğrusal dönüşümle simetrik Gauss düğümlerini özgün aralığa taşı ¦ Fonksiyonu merkez düğüm noktasında değerlendir ¦ Fonksiyonu sol düğüm noktasında değerlendir ¦ Fonksiyonu sağ düğüm noktasında değerlendir ¦ Ağırlıklı fonksiyon değerlerini ölçek faktörüyle çarparak integrali bul}}
> Gerçek değer 0,746824; yalnızca üç fonksiyon değeriyle hata 1×10⁻⁵ düzeyindedir.

? klasik
Hız verisi (m/s) t = 0, 2, 4, 6, 8, 10 s için 0, 10, 18, 24, 28, 30'dur (5 aralık). Yolu (a) bileşik yamuk, (b) ilk iki aralığa Simpson 1/3 ve son üç aralığa Simpson 3/8 uygulayarak hesaplayınız. Neden doğrudan bileşik Simpson 1/3 kullanılamaz?
= (a) (2/2)[0 + 2(10 + 18 + 24 + 28) + 30] = **190 m**.
= (b) (2/3)(0 + 4·10 + 18) = 38,667; (3·2/8)(18 + 3·24 + 3·28 + 30) = 0,75·204 = 153 ⇒ **191,67 m**.
= Aralık sayısı 5 (tek) olduğundan Simpson 1/3 tek başına uygulanamaz; 3/8 kuralı üç aralığı kapatır. Puanlama: (a) 2, (b) 2, açıklama 1. {{neden: Bileşik yamuk kuralını tüm aralığa uygula ¦ İlk iki aralığa Simpson kuralını uygula ¦ Son üç aralığa üç sekizlik Simpson kuralını uygula ¦ İki alt aralıktan bulunan yolları topla}}
> Alternatif olarak ilk üç aralığa 3/8, son ikisine 1/3 de uygulanabilir.

? klasik
Bileşik yamuk ve bileşik Simpson için hata sınırlarını kullanarak ∫₁² (1/x) dx integralinde |E| ≤ 10⁻⁵ için gereken n değerlerini bulunuz ve fonksiyon değerlendirme sayılarını karşılaştırınız.
= Yamuk: f″ = 2/x³, M₂ = 2. n² ≥ 2/(12·10⁻⁵) = 16667 ⇒ n ≥ 129,1 ⇒ **n = 130** (131 fonksiyon değeri).
= Simpson: f⁽⁴⁾ = 24/x⁵, M₄ = 24. n⁴ ≥ 24/(180·10⁻⁵) = 13333 ⇒ n ≥ 10,75 ⇒ **n = 12** (13 fonksiyon değeri).
= Simpson yaklaşık 10 kat daha az hesapla aynı doğruluğu sağlar. Puanlama: her n 2, yorum 1. {{neden: İkinci türevi al ve aralıktaki en büyük mutlak değerini bul ¦ Yamuk hata sınırından n karesini çek ¦ İki tarafın karekökünü al ¦ Üst tam sayıya yuvarla ¦ Dördüncü türevi al ve aralıktaki en büyük mutlak değerini bul ¦ Simpson hata sınırından dördüncü kuvveti çek ¦ İki tarafın dördüncü kökünü al ¦ Simpson çift aralık gerektirdiğinden üst çift tam sayıya yuvarla}}
> Hata sınırları en kötü durumu verir; gerçek hata genellikle daha küçüktür.

? klasik
Orta nokta kuralı ile yamuk kuralının hatalarının yaklaşık −1/2 oranında olduğunu kullanarak, (2M + T)/3 birleşiminin tek aralıkta Simpson 1/3 kuralına eşit olduğunu gösteriniz.
= Tek aralıkta M = (b − a)f(m), T = (b − a)[f(a) + f(b)]/2, m = (a + b)/2.
= (2M + T)/3 = (b − a)[2f(m) + (f(a) + f(b))/2]/3 = (b − a)[f(a) + 4f(m) + f(b)]/6.
= h = (b − a)/2 ile (h/3)[f(a) + 4f(m) + f(b)] = Simpson 1/3. Ağırlıklar hataları yok edecek biçimde seçildiği için (E_M ≈ −E_T/2 ⇒ 2E_M + E_T ≈ 0) birleşim daha yüksek mertebelidir. Puanlama: cebir 3, yorum 2. {{neden: Orta nokta ve yamuk kurallarının tanımlarını yaz ¦ Ağırlıklı ortalamada paydaları eşitleyip düzenle ¦ Yarım aralık adımını yerleştirerek Simpson biçimini elde et}}
> Bu, farklı formüllerin hatalarını birbirine karşı kullanmanın bir başka örneğidir.

? klasik
∫₀^π sin x dx = 2 için bileşik yamuk n = 2 ve n = 4 sonuçları 1,570796 ve 1,896119'dur. Romberg ile O(h⁴) tahmini bulunuz ve iki noktalı Gauss sonucu (1,935820) ile karşılaştırınız. Hangi yöntem daha az fonksiyon değeri kullanmıştır?
= O(h⁴): (4·1,896119 − 1,570796)/3 = (7,584476 − 1,570796)/3 = **2,004560** (hata 0,00456).
= Gauss 2 nokta: hata 0,064. Romberg sonucu 5 fonksiyon değeri, Gauss 2 değer kullanmıştır. Gauss 3 nokta ile karşılaştırma daha adil olurdu.
= Sonuç: Romberg daha doğru ama daha maliyetli; fonksiyon değerlendirmesi pahalıysa Gauss tercih edilir. Puanlama: Romberg 2, karşılaştırma 2, yorum 1. {{neden: İki yamuk sonucuna Romberg ekstrapolasyonu uygula}}
> Yöntem seçiminde doğruluk ile fonksiyon değerlendirme sayısı birlikte düşünülmelidir.

? klasik
∫₀^0,8 polinom integrali (beşinci dereceden, gerçek 1,640533) için iki noktalı Gauss–Legendre formülünü uygulayınız (6 ondalık). Fonksiyon: f(x) = 0,2 + 25x − 200x² + 675x³ − 900x⁴ + 400x⁵.
= x = 0,4 + 0,4t; düğümler x = 0,4 ∓ 0,4/√3 = 0,169060 ve 0,630940.
= f(0,169060) = 1,291851; f(0,630940) = 3,264593.
= I ≈ 0,4·(1,291851 + 3,264593) = **1,822578**. Hata −0,182 (%11,1). Puanlama: dönüşüm 2, değerler 2, sonuç 1. {{neden: İntegral aralığını standart Gauss aralığına doğrusal dönüştür ¦ Standart Gauss düğümlerini dönüşümle x eksenine taşı ¦ Polinomu ilk Gauss düğümünde değerlendir ¦ Polinomu ikinci Gauss düğümünde değerlendir ¦ Düğüm değerlerini toplayıp dönüşüm katsayısıyla çarp}}
> İki noktalı Gauss üçüncü dereceye kadar tamdır; beşinci dereceden polinom için hata kaçınılmazdır, üç nokta tam sonuç verir.

? klasik
Bileşik yamuk kuralının hata ifadesini Eₐ ≈ −[(b − a)h²/12]f̄″ biçiminde, tek uygulama hatasından (−h³f″/12) yola çıkarak türetiniz ve mertebesinin neden O(h²) olduğunu açıklayınız.
= Her alt aralıkta hata −(h³/12)f″(ξᵢ). n alt aralık toplanınca Eₐ = −(h³/12)Σf″(ξᵢ) = −(h³/12)·n·f̄″ (f̄″: ortalama).
= n = (b − a)/h yerine konursa Eₐ = −[(b − a)h²/12]f̄″. Tek aralığın hatası h³ ile orantılıyken aralık sayısı 1/h ile arttığı için toplam hata h² ile orantılıdır. Puanlama: toplama 2, yerine koyma 2, yorum 1.
> Aynı mantıkla Simpson'ın tek uygulama hatası h⁵ iken bileşik hata h⁴ olur.
