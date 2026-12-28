# 4. Hafta: Doğrusal Olmayan Denklemler II: Açık Yöntemler

## kolay

? coktan
Newton-Raphson yönteminin iterasyon formülü hangisidir?
- xᵢ₊₁ = (xᵢ + xᵢ₋₁)/2
* xᵢ₊₁ = xᵢ − f(xᵢ)/f′(xᵢ)
- xᵢ₊₁ = xᵢ − f′(xᵢ)/f(xᵢ)
- xᵢ₊₁ = g(xᵢ)
- xᵢ₊₁ = xᵢ + f(xᵢ)·f′(xᵢ)
> Teğetin x eksenini kestiği nokta yeni tahmindir.

? coktan
Sabit nokta iterasyonu xᵢ₊₁ = g(xᵢ)'nin kök çevresinde yakınsaması için yeterli koşul hangisidir?
- g(x) > 0
- |g(x)| < 1
* |g′(x)| < 1
- g′(x) > 1
- g″(x) = 0
> Eᵢ₊₁ = g′(ξ)Eᵢ olduğundan |g′| < 1 ise hata küçülür.

? coktan
f(x) = x² − 5 için x₀ = 2'den başlayan Newton-Raphson yönteminin ilk tahmini x₁ kaçtır?
- 2,236
- 2,5
* 2,25
- 2,2
- 1,75
> x₁ = 2 − (4 − 5)/(2·2) = 2 + 0,25 = 2,25. {{neden: Newton-Raphson formülünde f ve türev değerlerini yerine koy}}

? coktan
Sekant yönteminin yakınsama mertebesi yaklaşık kaçtır?
- 1
- 0,5
* 1,618
- 2
- 3
> Sekant yöntemi süperdoğrusaldır; mertebesi altın oran (1 + √5)/2 ≈ 1,618'dir.

? coktan
f(x) = x² − a denklemine Newton-Raphson uygulandığında elde edilen karekök algoritması hangisidir?
- xᵢ₊₁ = a/xᵢ
- xᵢ₊₁ = xᵢ² − a
* xᵢ₊₁ = (xᵢ + a/xᵢ)/2
- xᵢ₊₁ = (xᵢ − a/xᵢ)/2
- xᵢ₊₁ = 2xᵢ − a
> xᵢ − (xᵢ² − a)/(2xᵢ) = (xᵢ + a/xᵢ)/2. {{neden: Newton-Raphson formülünü yazıp paydaları eşitleyerek sadeleştir}}

? dy
Sekant yönteminde iki başlangıç noktasının kökü aralarında hapsetmesi (f değerlerinin zıt işaretli olması) gerekir.
= yanlış
> Bu koşul regula falsi içindir; sekant yönteminde işaret kontrolü yoktur.

? dy
Newton-Raphson yöntemi basit (tek katlı) bir kökün yakınında karesel yakınsar.
= doğru
> Eᵢ₊₁ ≈ −f″/(2f′)·Eᵢ²; her adımda doğru basamak sayısı yaklaşık iki katına çıkar.

? klasik
√5 değerini f(x) = x² − 5 için Newton-Raphson yöntemiyle x₀ = 2'den başlayarak 3 iterasyonda hesaplayınız (6 ondalık).
= xᵢ₊₁ = (xᵢ + 5/xᵢ)/2. x₁ = (2 + 2,5)/2 = **2,25**; x₂ = (2,25 + 2,222222)/2 = **2,236111**; x₃ = (2,236111 + 2,236025)/2 = **2,236068**. Gerçek değer 2,236068. Puanlama: formül 1, her iterasyon 1,3. {{neden: Karekök için Newton-Raphson yineleme formülünü yaz ¦ Başlangıç tahminini yineleme formülünde yerine koy ¦ Önceki tahmin x₁ değerini formülde yerine koy ¦ Önceki tahmin x₂ değerini formülde yerine koy}}
> Hata 0,014 → 4,3×10⁻⁵ → 4×10⁻¹⁰; karesel yakınsama açıkça görülür.

? klasik
cos x = x denklemini g(x) = cos x ile sabit nokta iterasyonu kullanarak x₀ = 1'den başlayıp 4 iterasyonda çözünüz (radyan, 6 ondalık).
= x₁ = cos 1 = **0,540302**; x₂ = cos 0,540302 = **0,857553**; x₃ = **0,654290**; x₄ = **0,793480**. Gerçek kök 0,739085. Tahminler kökün iki yanında salınmaktadır, çünkü g′(x) = −sin x < 0 ve |g′(0,739)| ≈ 0,67 < 1. Puanlama: her iterasyon 1, yorum 1. {{neden: Başlangıç değerini radyan cinsinden g fonksiyonuna koy ¦ Önceki tahmin x₁ değerini g fonksiyonuna koy ¦ Önceki tahmin x₂ değerinin kosinüsünü al ¦ Önceki tahmin x₃ değerinin kosinüsünü al}}
> Yakınsama doğrusal ve yavaştır; her adımda hata yaklaşık 0,67 ile çarpılır.

? klasik
∛10 değerini f(x) = x³ − 10 için Newton-Raphson ile x₀ = 2'den başlayarak 3 iterasyonda hesaplayınız (6 ondalık).
= f′(x) = 3x². x₁ = 2 − (8 − 10)/12 = **2,166667**; x₂ = 2,166667 − 0,171296/14,083333 = **2,154504**; x₃ = 2,154504 − 0,000960/13,925657 = **2,154435**. Gerçek değer 2,154435. Puanlama: türev 1, her iterasyon 1,3. {{neden: Newton-Raphson için f fonksiyonunun türevini al ¦ Başlangıç değerinde f ve f′ ile ilk adımı uygula ¦ Yeni tahmin x₁ için Newton-Raphson adımını tekrarla ¦ Yeni tahmin x₂ için Newton-Raphson adımını tekrarla}}
> Formül xᵢ₊₁ = (2xᵢ + 10/xᵢ²)/3 biçiminde de yazılabilir.

? klasik
f(x) = x² − 5 denklemini sekant yöntemiyle x₋₁ = 2, x₀ = 3 başlangıç değerleriyle 3 iterasyonda çözünüz (6 ondalık).
= f(2) = −1, f(3) = 4. x₁ = 3 − 4(2 − 3)/(−1 − 4) = **2,2**; f = −0,16. x₂ = 2,2 − (−0,16)(3 − 2,2)/(4 + 0,16) = **2,230769**; f = −0,023669. x₃ = 2,230769 − (−0,023669)(2,2 − 2,230769)/(−0,16 + 0,023669) = **2,236111**. Puanlama: her iterasyon 1,5, başlangıç değerleri 0,5. {{neden: İki başlangıç noktasında fonksiyon değerlerini belirle ¦ Başlangıç noktalarıyla sekant formülünü uygula ¦ Yeni tahmin x₁ noktasında fonksiyon değerini belirle ¦ Son iki nokta x₀ ve x₁ ile sekant formülünü uygula ¦ Yeni tahmin x₂ noktasında fonksiyon değerini belirle ¦ Son iki nokta x₁ ve x₂ ile sekant formülünü uygula}}
> Her adımda en eski nokta atılır.

? klasik
Açık ve kapalı kök bulma yöntemlerini başlangıç gereksinimi, yakınsama garantisi ve hız bakımından karşılaştırınız.
= Kapalı yöntemler (ikiye bölme, regula falsi) kökü içeren ve uçlarda işaret değiştiren bir aralık ister; aralık doğruysa her zaman yakınsar; genellikle doğrusal ve yavaştır. Açık yöntemler (sabit nokta, Newton, sekant) bir ya da iki başlangıç noktası ister, işaret koşulu yoktur; yakınsama garantisi yoktur, ıraksayabilir; yakınsadıklarında genellikle çok daha hızlıdır (Newton karesel, sekant 1,618). Puanlama: her ölçüt için karşılaştırma 1,5, sonuç 0,5.
> Pratikte güvenlik için kapalı, hız için açık yöntemleri birleştiren hibrit yöntemler kullanılır.

? klasik
x³ + 4x² − 10 = 0 denklemini x = √(10/(4 + x)) biçiminde yazıp sabit nokta iterasyonunu x₀ = 1,5'ten başlayarak 3 adım uygulayınız (6 ondalık).
= x₁ = √(10/5,5) = **1,348400**; x₂ = √(10/5,348400) = **1,367376**; x₃ = √(10/5,367376) = **1,364957**. Gerçek kök 1,365230. Puanlama: her iterasyon 1,5, sonuç 0,5. {{neden: Başlangıç değerini sabit nokta dönüşümünde yerine koy ¦ Önceki tahmin x₁ değerini dönüşümde yerine koy ¦ Önceki tahmin x₂ değerini dönüşümde yerine koy}}
> g′(x) = −(1/2)√10·(4 + x)^(−3/2) ≈ −0,128 olduğundan hızlı ve salınımlı yakınsar. {{neden: Türev negatif ve mutlak değeri birden küçük olduğundan salınımlı yakınsar}}

? klasik
Newton-Raphson formülünü birinci mertebe Taylor serisinden türetiniz.
= f(xᵢ₊₁) ≈ f(xᵢ) + f′(xᵢ)(xᵢ₊₁ − xᵢ). Kökte f(xᵢ₊₁) = 0 olması istenir: 0 = f(xᵢ) + f′(xᵢ)(xᵢ₊₁ − xᵢ) ⇒ **xᵢ₊₁ = xᵢ − f(xᵢ)/f′(xᵢ)**. Geometrik olarak bu, xᵢ'deki teğet doğrunun x eksenini kestiği noktadır. Puanlama: Taylor açılımı 2, çözüm 2, yorum 1. {{neden: Fonksiyonun xᵢ çevresinde birinci mertebe Taylor açılımını yaz ¦  ¦ Denklemden xᵢ₊₁ terimini yalnız bırak}}
> İhmal edilen ikinci mertebe terim, yöntemin hata analizinde kullanılır.

## orta

? coktan
f(x) = cos x − x için x₀ = 1'den başlayan Newton-Raphson yönteminin ilk tahmini x₁ kaçtır (6 ondalık)?
- 0,739085
- 0,685073
* 0,750364
- 0,540302
- 0,841471
> f(1) = −0,459698, f′(1) = −sin 1 − 1 = −1,841471; x₁ = 1 − 0,459698/1,841471 = 0,750364. {{neden: Başlangıç noktasında fonksiyon ve türev değerlerini belirle ¦ Değerleri Newton-Raphson formülünde yerine koy}}

? coktan
e^(−x) = x denklemi g(x) = e^(−x) ile sabit nokta iterasyonuyla çözülüyor. Kök r ≈ 0,567 çevresinde yakınsama nasıldır?
- Iraksar
- Monoton ve karesel
- Salınımlı ve karesel
* Salınımlı ve doğrusal (oran ≈ 0,57)
- Monoton ve doğrusal (oran ≈ 0,57)
> g′(r) = −e^(−r) ≈ −0,567: negatif olduğu için salınımlı, |g′| < 1 ve sıfırdan farklı olduğu için doğrusal.

? coktan
f(x) = cos x − x için sekant yöntemi x₋₁ = 0, x₀ = 1 ile başlatılıyor ve x₁ = 0,685073 bulunuyor. x₂ kaçtır (6 ondalık)?
- 0,739085
- 0,739119
* 0,736299
- 0,750364
- 0,712186
> f(1) = −0,459698, f(0,685073) = 0,089299; x₂ = 0,685073 − 0,089299(1 − 0,685073)/(−0,459698 − 0,089299) = 0,736299. {{neden: Son iki tahmin x₀ ve x₁ için fonksiyon değerlerini belirle ¦ Bu iki nokta ve fonksiyon değerleriyle sekant formülünü uygula}}

? coktan
1/7 sayısını bölme yapmadan bulmak için f(x) = 1/x − 7 denklemine Newton-Raphson uygulanıyor. x₀ = 0,1 için x₁ kaçtır?
- 0,142857
- 0,12
* 0,13
- 0,17
- 0,07
> xᵢ₊₁ = xᵢ(2 − 7xᵢ) = 0,1·(2 − 0,7) = 0,13. {{neden: Newton-Raphson formülünü sadeleştirip x₀ değerini yerine koy}}

? coktan
x³ + 4x² − 10 = 0 denkleminin 1,365 civarındaki kökü için aşağıdaki sabit nokta dönüşümlerinden hangisi yakınsar?
- g(x) = x − x³ − 4x² + 10
- g(x) = (10 − 4x²)/x²
- g(x) = 10/x² − 4x
* g(x) = √(10/(4 + x))
- g(x) = x³ + 4x² + x − 10
> √(10/(4 + x)) için |g′(1,365)| ≈ 0,13 < 1. İlk seçenekte g′ = 1 − 3x² − 8x ≈ −15,5 olur ve ıraksar. {{neden: Kök civarında türevin mutlak değeri birden küçük olduğundan yakınsama sağlanır ¦ Türevin mutlak değeri birden büyük olduğundan ilk dönüşüm yakınsamaz}}

? dy
Değiştirilmiş sekant yöntemi tek bir başlangıç noktası ve küçük bir pertürbasyon oranı δ ile çalışır.
= doğru
> Türev [f(x + δx) − f(x)]/(δx) ile yaklaşık alınır; ikinci bir başlangıç noktası gerekmez.

? dy
Sabit nokta iterasyonunda 0 < g′(r) < 1 ise tahminler kökün iki yanında salınarak yaklaşır.
= yanlış
> g′ pozitifse yaklaşım monotondur (merdiven); salınım g′ negatifken görülür.

? klasik
x³ + 4x² − 10 = 0 denkleminin kökünü Newton-Raphson ile x₀ = 1'den başlayarak 3 iterasyonda bulunuz; her adımda εₐ'yı hesaplayınız (6 ondalık).
= f′ = 3x² + 8x. x₁ = 1 − (−5)/11 = **1,454545** (εₐ %31,25). x₂ = 1,454545 − 1,540195/17,983471 = **1,368900** (%6,26). x₃ = 1,368900 − 0,060720/16,572868 = **1,365237** (%0,268). Gerçek kök 1,365230. Puanlama: türev 1, her iterasyon 1,3. {{neden: Newton-Raphson için f fonksiyonunun türevini al ¦ İlk Newton adımını uygula ve bağıl yaklaşım hatasını belirle ¦ İkinci Newton adımını ve güncel εₐ hatasını belirle ¦ Üçüncü Newton adımını ve güncel εₐ hatasını belirle}}
> Bir sonraki adım 1,365230'u verir; εₐ yaklaşık karesel olarak azalmaktadır.

? klasik
x·e^x − 1 = 0 denklemini Newton-Raphson ile x₀ = 0,5'ten başlayarak 3 iterasyonda çözünüz (6 ondalık).
= f′(x) = (1 + x)e^x. x₀ = 0,5: f = −0,175639, f′ = 2,473082 ⇒ x₁ = **0,571020**. f = 0,010748, f′ = 2,780820 ⇒ x₂ = **0,567156**. f = 0,000034, f′ = 2,763278 ⇒ x₃ = **0,567143**. Puanlama: türev 1, her iterasyon 1,3. {{neden: Çarpım kuralıyla f fonksiyonunun türevini al ¦ Başlangıç noktasında f ve f′ değerlerini belirle ¦ Newton-Raphson formülüyle ilk tahmini güncelle ¦ Yeni tahmin x₁ noktasında f ve f′ değerlerini belirle ¦ Newton-Raphson formülüyle ikinci tahmini güncelle ¦ Yeni tahmin x₂ noktasında f ve f′ değerlerini belirle ¦ Newton-Raphson formülüyle üçüncü tahmini güncelle}}
> Bu denklemin kökü e^(−x) = x denkleminin köküyle aynıdır (x·e^x = 1 ⇔ x = e^(−x)).

? klasik
cos x − x = 0 denklemini sekant yöntemiyle x₋₁ = 0, x₀ = 1 başlangıç değerleriyle 3 iterasyonda çözünüz (6 ondalık) ve aynı başlangıç noktalarıyla regula falsinin ilk tahmininin neden aynı çıktığını açıklayınız.
= f(0) = 1, f(1) = −0,459698. x₁ = **0,685073**; f(x₁) = 0,089299. x₂ = **0,736299**; f(x₂) = 0,004660. x₃ = 0,736299 − 0,004660(0,685073 − 0,736299)/(0,089299 − 0,004660) = **0,739119**. İlk adımda iki yöntem de aynı iki noktadan geçen kirişi kullandığı için sonuç aynıdır; fark, sonraki adımda hangi noktanın tutulduğundadır. Puanlama: iterasyonlar 3, açıklama 2. {{neden: Başlangıç noktalarında fonksiyon değerlerini belirle ¦ Başlangıç noktalarıyla ilk sekant adımını uygula ¦ Yeni tahmin x₁ noktasında fonksiyon değerini belirle ¦ Son iki nokta x₀ ve x₁ ile sekant adımını uygula ¦ Yeni tahmin x₂ noktasında fonksiyon değerini belirle ¦ Son iki nokta x₁ ve x₂ ile sekant formülünü uygula}}
> Bu örnekte regula falsi de 0,736299 verir, çünkü atılan nokta her iki yöntemde de aynıdır; fark sonraki adımlarda ortaya çıkar.

? klasik
x² − 3x + 2 = 0 denkleminin kökleri 1 ve 2'dir. g(x) = (x² + 2)/3 ile sabit nokta iterasyonunu x₀ = 0'dan 3 adım uygulayınız. Bu dönüşümle x = 2 köküne yakınsanabilir mi?
= x₁ = 2/3 = **0,666667**; x₂ = (0,444444 + 2)/3 = **0,814815**; x₃ = **0,887974**. Tahminler x = 1'e yaklaşıyor. g′(x) = 2x/3: g′(1) = 2/3 < 1 ⇒ x = 1 çekicidir; g′(2) = 4/3 > 1 ⇒ x = 2 iticidir (itici sabit nokta), 2'ye çok yakın başlansa bile tahminler uzaklaşır. Puanlama: iterasyonlar 2, analiz 3. {{neden: Başlangıç değerini g dönüşümünde yerine koy ¦ Önceki tahmin x₁ değerini g dönüşümünde yerine koy ¦ Önceki tahmin x₂ değerini g dönüşümünde yerine koy ¦  ¦ Yakınsama ölçütü için g türevini ilk kökte değerlendir ¦ Türevin mutlak değeri birden küçük olduğundan kök çekicidir ¦ Türevi diğer kökte değerlendirerek yakınsama koşulunu sına}}
> Aynı dönüşüm bir kökte yakınsayıp diğerinde ıraksayabilir.

? klasik
1/7 değerini f(x) = 1/x − 7 için Newton-Raphson ile x₀ = 0,1'den başlayarak 4 iterasyonda bulunuz. Yöntemin bölme işlemi gerektirmediğini gösteriniz.
= f′ = −1/x² ⇒ xᵢ₊₁ = xᵢ − (1/xᵢ − 7)/(−1/xᵢ²) = xᵢ + xᵢ − 7xᵢ² = **xᵢ(2 − 7xᵢ)** (yalnızca çarpma ve çıkarma). x₁ = **0,13**; x₂ = 0,13·(2 − 0,91) = **0,1417**; x₃ = 0,1417·(2 − 0,9919) = **0,14284777**; x₄ = **0,14285714**. Puanlama: formül 2, iterasyonlar 3. {{neden: Newton-Raphson için f fonksiyonunun türevini al ¦ Newton formülünde yerine koyup bölmesiz biçime sadeleştir ¦ Başlangıç değerini bölmesiz yineleme formülünde yerine koy ¦ Önceki tahmin x₁ değerini formülde yerine koy ¦ Önceki tahmin x₂ değerini formülde yerine koy ¦ Önceki tahmin x₃ değerini formülde yerine koy}}
> Bazı işlemcilerde bölme işlemi bu tür bir Newton iterasyonuyla gerçekleştirilir.

? klasik
e^(−x) − x = 0 denklemini değiştirilmiş sekant yöntemiyle x₀ = 1 ve δ = 0,01 kullanarak 2 iterasyonda çözünüz (6 ondalık).
= xᵢ₊₁ = xᵢ − δxᵢ f(xᵢ)/[f(xᵢ + δxᵢ) − f(xᵢ)]. x₀ = 1: f(1) = −0,632121; f(1,01) = e^(−1,01) − 1,01 = −0,645781; fark −0,013660 ⇒ x₁ = 1 − 0,01·(−0,632121)/(−0,013660) = **0,537263**. x₁ için δx = 0,005373: aynı işlemle x₂ = **0,567010**. Gerçek kök 0,567143. Puanlama: formül 1, her iterasyon 2. {{neden: Değiştirilmiş sekant yineleme formülünü yaz ¦ Başlangıç noktasında fonksiyon değerini belirle ¦ Pertürbe edilmiş noktada fonksiyon değerini ve farkını belirle ¦ Değiştirilmiş sekant formülünü sırasıyla ilk iki adım için uygula}}
> δ, türev yaklaşımının doğruluğu ile yuvarlama hatası arasında denge kurularak seçilir.

? klasik
Bir yöntemin ardışık hataları 10⁻², 10⁻⁴ ve 10⁻⁸ olarak gözlenmiştir. Yakınsama mertebesini ve asimptotik hata sabitini tahmin ediniz. Hatalar 10⁻², 5×10⁻³, 2,5×10⁻³ olsaydı sonuç ne olurdu?
= |Eᵢ₊₁| ≈ C|Eᵢ|ᵖ. 10⁻⁴ = C·10⁻²ᵖ ve 10⁻⁸ = C·10⁻⁴ᵖ. Oranlanırsa 10⁻⁴ = 10⁻²ᵖ ⇒ **p = 2**, C = 1 (karesel, Newton benzeri). İkinci dizide her adımda hata yarıya iniyor: **p = 1, C = 0,5** (doğrusal, ikiye bölme benzeri). Puanlama: ilk dizi 3, ikinci dizi 2. {{neden: Yakınsama mertebesi ve hata sabiti bağıntısını yaz ¦ Verilen ardışık hata değerlerini bağıntıda yerine koy ¦ C sabitini yok etmek için iki denklemi birbirine böl ¦ Üsleri eşitleyerek p mertebesini ve ardından C sabitini belirle}}
> p, log(Eᵢ₊₁/Eᵢ)/log(Eᵢ/Eᵢ₋₁) ile de tahmin edilebilir.

## zor

? coktan
f(x) = x¹⁰ − 1 için Newton-Raphson x₀ = 0,5'ten başlatılırsa x₁ yaklaşık kaç olur?
- 1,0
- 0,55
- 5,165
* 51,65
- −51,65
> f(0,5) = −0,999023, f′(0,5) = 10·0,5⁹ = 0,019531; x₁ = 0,5 + 0,999023/0,019531 ≈ 51,65. Teğet neredeyse yatay olduğu için tahmin uzağa fırlar. {{neden: Başlangıç noktasında fonksiyon ve türev değerlerini belirle ¦ Değerleri Newton-Raphson formülünde yerine koy}}

? coktan
f(x) = (x − 1)²(x − 3) fonksiyonunun x = 1 köküne Newton-Raphson ile yaklaşıldığında yakınsama nasıldır?
- Karesel
- Kübik
* Doğrusal (her adımda hata yaklaşık yarıya iner)
- Süperdoğrusal (mertebe 1,618)
- Iraksar
> x = 1 çift katlı köktür; m katlı kökte Newton doğrusal yakınsar ve oran (m − 1)/m = 1/2'dir.

? coktan
f(x) = (x − 1)²(x − 3) için katlılığı hesaba katan değiştirilmiş Newton formülü xᵢ₊₁ = xᵢ − 2f(xᵢ)/f′(xᵢ), x₀ = 0'dan uygulanırsa x₁ kaçtır?
- 0,428571
- 1,000000
* 0,857143
- 0,995392
- 1,105263
> f(0) = −3, f′(0) = 7; x₁ = 0 − 2·(−3)/7 = 0,857143. {{neden: Başlangıç noktasında fonksiyon ve türev değerlerini belirle ¦ Değerleri değiştirilmiş Newton formülünde yerine koy}}

? coktan
f(x) = x³ − 2x + 2 için Newton-Raphson x₀ = 0'dan başlatılırsa ne olur?
- Hızla bir köke yakınsar
- x₁ = 0 olur ve durur
* Tahminler 0 ve 1 arasında sonsuza dek salınır
- f′(0) = 0 olduğundan sıfıra bölme oluşur
- Yavaşça ıraksar
> x₁ = 0 − 2/(−2) = 1; x₂ = 1 − 1/1 = 0; döngü tekrarlanır. {{neden: Başlangıç noktasında f ve f′ ile Newton adımını uygula ¦ Yeni tahmin x₁ ile Newton adımını uygula ve başa dönüldüğünü gör}}

? coktan
√5 Newton-Raphson ile hesaplanırken bir adımdaki hata Eᵢ = 10⁻³ ise Eᵢ₊₁ yaklaşık ne olur? (Eᵢ₊₁ ≈ |f″/(2f′)|·Eᵢ², kök r = √5)
- 10⁻⁴
- 2,2×10⁻⁴
* 2,2×10⁻⁷
- 10⁻⁶
- 4,5×10⁻⁷
> f = x² − 5: f″/(2f′) = 2/(4r) = 1/(2√5) ≈ 0,2236; Eᵢ₊₁ ≈ 0,2236·10⁻⁶ ≈ 2,2×10⁻⁷. {{neden: Asimptotik hata sabitini birinci ve ikinci türevle belirle ¦ Hata sabitini mevcut hatanın karesiyle çarp}}

? dy
Sekant yöntemi, başlangıç noktaları ne olursa olsun her zaman yakınsar.
= yanlış
> Sekant yönteminde kök hapsedilmez; başlangıç kötü seçilirse ıraksayabilir.

? dy
Sabit nokta iterasyonunda g′(r) = 0 ise yakınsama doğrusaldan daha hızlıdır.
= doğru
> Eᵢ₊₁ = g′(ξ)Eᵢ ifadesinde birinci mertebe katsayı sıfırlanır; hata Eᵢ² ile orantılı hale gelir. Newton yöntemi g(x) = x − f/f′ için g′(r) = 0 olan bir sabit nokta iterasyonudur.

? klasik
Newton-Raphson yönteminin karesel yakınsadığını, yani Eᵢ₊₁ ≈ −[f″(r)/(2f′(r))]Eᵢ² olduğunu Taylor serisini kullanarak gösteriniz.
= Kök r için Taylor: 0 = f(r) = f(xᵢ) + f′(xᵢ)(r − xᵢ) + f″(ξ)(r − xᵢ)²/2. Newton tanımından f(xᵢ) = f′(xᵢ)(xᵢ − xᵢ₊₁). Yerine konursa 0 = f′(xᵢ)(r − xᵢ₊₁) + f″(ξ)(r − xᵢ)²/2. Eᵢ = r − xᵢ ile: **Eᵢ₊₁ = −f″(ξ)/(2f′(xᵢ))·Eᵢ²**. Yakınsamada xᵢ, ξ → r: Eᵢ₊₁ ≈ −f″(r)/(2f′(r))·Eᵢ². Puanlama: Taylor 2, yerine koyma 2, sonuç 1. {{neden: Kök r noktasını xᵢ çevresinde kalan terimli Taylor ile aç ¦ Newton formülünden f(xᵢ) terimini çek ¦ f(xᵢ) ifadesini Taylor açılımına koyup ortak terimleri birleştir ¦ Hata tanımını yerleştirip Eᵢ₊₁ terimini yalnız bırak ¦ Yakınsama limitinde xᵢ ve ξ yerine kök r yaz}}
> Formül f′(r) ≠ 0 (basit kök) varsayımı altında geçerlidir.

? klasik
x³ − x − 2 = 0 için g₁(x) = x³ − 2 ve g₂(x) = ∛(x + 2) sabit nokta dönüşümlerini, kök r ≈ 1,5214 çevresinde |g′| ölçütüyle karşılaştırınız. Her biri için x₀ = 1,5'ten iki iterasyon yapınız.
= g₁′ = 3x² ⇒ g₁′(1,52) ≈ 6,94 > 1, **ıraksar**: x₁ = 1,375; x₂ = 0,599609 (uzaklaşıyor). g₂′ = (1/3)(x + 2)^(−2/3) ⇒ g₂′(1,52) ≈ 0,144 < 1, **yakınsar** (monoton): x₁ = 1,518294; x₂ = 1,520935. Hata her adımda yaklaşık 0,14 ile çarpılır. Puanlama: türevler 2, iterasyonlar 2, yorum 1. {{neden: İlk dönüşümün yakınsama testi için türevini al ¦ Türev birden büyük olduğundan ıraksar; ilk iterasyonu g₁ ile yap ¦ Önceki tahmini g₁ fonksiyonunda yerine koy ¦ İkinci dönüşümün yakınsama testi için türevini al ¦ Türev birden küçük olduğundan yakınsar; ilk iterasyonu g₂ ile yap ¦ Önceki tahmini g₂ fonksiyonunda yerine koy}}
> Aynı denklemin farklı yazılışları tamamen farklı davranış gösterebilir.

? klasik
f(x) = (x − 1)²(x − 3) için katlılığın bilinmediği durumda kullanılan değiştirilmiş Newton formülünü yazınız ve x₀ = 0'dan iki iterasyon yapınız (6 ondalık).
= u = f/f′ fonksiyonuna Newton uygulanırsa xᵢ₊₁ = xᵢ − f f′/[(f′)² − f f″]. f′ = 2(x − 1)(x − 3) + (x − 1)², f″ = 2(x − 3) + 4(x − 1). x₀ = 0: f = −3, f′ = 7, f″ = −10 ⇒ x₁ = 0 − (−21)/(49 − 30) = **1,105263**. x₂ = **1,003082**. Karesel yakınsama geri gelmiştir (sonraki adım 1,000002). Puanlama: formül 2, türevler 1, iterasyonlar 2. {{neden:  ¦ Çarpım kuralıyla birinci ve ikinci türevleri al ¦ Başlangıç noktasında f, f′ ve f″ değerlerini belirle ¦ Değerleri değiştirilmiş Newton formülünde yerine koy ¦ Aynı formülü yeni tahmin x₁ için tekrarla}}
> Bedel: her adımda f″ de hesaplanmalıdır.

? klasik
Newton-Raphson yönteminin başarısız olabileceği en az dört durumu açıklayınız; her biri için bir örnek veriniz.
= (1) f′ ≈ 0: teğet yatay, tahmin uzağa fırlar (x¹⁰ − 1, x₀ = 0,5 ⇒ x₁ = 51,65). (2) Salınım: x³ − 2x + 2, x₀ = 0 ⇒ 0, 1, 0, 1… (3) Iraksama: arctan x, x₀ = 1,5 ⇒ −1,694; 2,321; −5,114… (4) Yerel ekstremum yakınından başlayıp başka bir köke atlama. (5) Katlı kökte yakınsamanın doğrusala düşmesi ((x − 1)²(x − 3)). (6) Türevin analitik olarak bulunamaması. Puanlama: her durum ve örnek 1,25 (en çok 5). {{neden: -}}
> Önlem: iterasyon sınırı, f′ kontrolü, iyi başlangıç (grafik ya da ikiye bölme ile) ve hibrit yöntemler.

? klasik
x³ − x − 2 = 0 için x₋₁ = 1, x₀ = 2 başlangıçlarıyla sekant yönteminin ilk üç tahminini hesaplayınız. Üçüncü tahminin, aynı başlangıçla çalışan regula falsinin üçüncü tahmininden (1,504019) neden farklı olduğunu açıklayınız.
= f(1) = −2, f(2) = 4. x₁ = 2 − 4(1 − 2)/(−2 − 4) = **1,333333**, f = −0,962963. x₂ = **1,462687** (noktalar 2 ve 1,333333), f = −0,333339. x₃: sekant en eski noktayı (2) atar ve 1,333333 ile 1,462687'yi kullanır ⇒ **1,531169**. Regula falsi işaret kontrolü yapar; 1,462687'de f < 0 olduğundan f > 0 olan b = 2'yi tutar ve kiriş (1,462687; 2) üzerinden 1,504019 verir. Sekant tahmini köke (1,521380) daha yakındır ama iki noktası kökü hapsetmez. Puanlama: iterasyonlar 3, açıklama 2. {{neden: Başlangıç noktalarında fonksiyon değerlerini belirle ¦ Sekant formülüyle ilk tahmini ve fonksiyon değerini belirle}}
> Sekantın hızı ile regula falsinin güvenliği arasındaki fark tam olarak bu nokta seçiminden doğar.

? klasik
Fonksiyon türevinin hesaplanması, fonksiyonun kendisi kadar maliyetli olsun. Etkinlik indeksi E = p^(1/w) (p: mertebe, w: adım başına fonksiyon değerlendirmesi) ile Newton ve sekant yöntemlerini karşılaştırınız.
= Newton: p = 2, w = 2 (f ve f′) ⇒ E = 2^(1/2) ≈ **1,414**. Sekant: p ≈ 1,618, w = 1 ⇒ E ≈ **1,618**. Aynı maliyette sekant daha etkindir; adım başı daha az doğruluk kazansa da birim maliyet başına kazancı daha yüksektir. Türev ucuzsa (ör. f′ hesabı f'nin yan ürünüyse) Newton avantajlı olur. Puanlama: iki hesap 2+2, yorum 1. {{neden: Newton yönteminin mertebesini ve adım başı maliyetini belirle ¦ Değerleri etkinlik indeksi formülünde yerine koy ¦ Sekant yönteminin mertebesini ve adım başı maliyetini belirle ¦ Değerleri etkinlik indeksi formülünde yerine koy}}
> Pratik seçim, türevin elde edilme kolaylığına ve maliyetine bağlıdır.

? klasik
e^(−x) = x denklemi g(x) = e^(−x) ile çözüldüğünde 8. ve 9. iterasyonlardaki gerçek bağıl hatalar %1,24 ve %0,705'tir. g′(r)'yi kullanarak 10. iterasyonun hatasını tahmin ediniz ve gerçek değer (%0,399) ile karşılaştırınız. %0,01'in altına inmek için yaklaşık kaç iterasyon daha gerekir?
= Eᵢ₊₁ ≈ g′(r)Eᵢ, g′(r) = −e^(−0,567143) = −0,567143 ⇒ |E₁₀| ≈ 0,567·0,705 ≈ **%0,400** (gerçek %0,399, uyumlu). 0,399·0,567ⁿ < 0,01 ⇒ n > ln(0,01/0,399)/ln 0,567 ≈ 3,686/0,567 ≈ **6,5** ⇒ yaklaşık 7 iterasyon daha (toplam ≈ 17). Puanlama: g′ 1, tahmin 2, iterasyon sayısı 2. {{neden: Sabit nokta hata bağıntısı için kökteki g′ değerini belirle ¦ Dokuzuncu iterasyon hatasını g′(r) büyüklüğüyle çarp ¦ Hatanın hedef sınırın altına inmesi için eşitsizliği kur ¦ İki tarafın logaritmasını alıp n sayısını yalnız bırak ¦ Adım sayısı tam sayı olduğundan sonucu yukarı yuvarla}}
> Newton-Raphson aynı doğruluğa x₀ = 0'dan 3 adımda ulaşır.
