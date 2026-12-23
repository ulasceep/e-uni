# 5. Hafta: Polinom Kökleri ve Doğrusal Olmayan Denklem Sistemleri

## kolay

? coktan
n. dereceden bir polinomu Horner yöntemiyle bir noktada hesaplamak için kaç çarpma gerekir?
- n²
- n(n + 1)/2
* n
- 2n
- n − 1
> İç içe çarpım biçiminde her katsayı için bir çarpma ve bir toplama yapılır: toplam n çarpma.

? coktan
Gerçel katsayılı 5. dereceden bir polinomun en az kaç gerçel kökü vardır?
- 0
* 1
- 2
- 3
- 5
> Karmaşık kökler eşlenik çiftler halinde geldiğinden tek dereceli polinomun en az bir gerçel kökü vardır.

? coktan
p(x) = x³ − 6x² + 11x − 6 polinomu x = 1 köküyle indirgenirse elde edilen ikinci derece polinom hangisidir?
- x² − 6x + 11
- x² + 5x + 6
* x² − 5x + 6
- x² − 7x + 18
- x² − 5x − 6
> Horner: b = [1, −5, 6, 0]; kalan 0 ve bölüm x² − 5x + 6.

? coktan
Doğrusal olmayan bir sistemi Newton-Raphson ile çözerken her iterasyonda hangi matris hesaplanır?
- Birim matris
- Hessian matrisi
* Jacobi matrisi
- Vandermonde matrisi
- Eşlik (companion) matrisi
> Jacobi matrisi, denklemlerin değişkenlere göre birinci kısmi türevlerinden oluşur.

? coktan
Müller yöntemi yeni tahmini bulmak için kaç noktadan geçen hangi eğriyi kullanır?
- İki noktadan geçen doğru
- Bir noktadaki teğet
* Üç noktadan geçen parabol
- Dört noktadan geçen kübik
- Üç noktadan geçen doğru
> Müller yöntemi üç noktadan ikinci derece polinom geçirir ve onun kökünü kullanır.

? dy
Gerçel katsayılı bir polinomun karmaşık kökleri eşlenik çiftler halinde bulunur.
= doğru
> a + bi kök ise a − bi de köktür.

? dy
Polinom indirgemesinde bulunan kökteki küçük hatalar, indirgenmiş polinomun katsayılarını etkilemez.
= yanlış
> Yaklaşık kökle yapılan bölme katsayılara hata taşır; bu yüzden kökler orijinal polinomla cilalanır.

? klasik
p(x) = 2x⁴ − 3x³ + x² − 5x + 7 polinomunun x = 2'deki değerini Horner yöntemiyle hesaplayınız; tablo halinde gösteriniz.
= b₀ = 2; b₁ = −3 + 2·2 = 1; b₂ = 1 + 2·1 = 3; b₃ = −5 + 2·3 = 1; b₄ = 7 + 2·1 = **9**. p(2) = 9. Kontrol: 32 − 24 + 4 − 10 + 7 = 9. Puanlama: her adım 1. {{neden: En yüksek dereceli katsayıyı b₀ olarak al ¦ Sonraki katsayıya x ile önceki b değerinin çarpımını ekle ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Sabit terimle son Horner adımını tamamla ¦ Son Horner değeri polinomun bu noktadaki değeridir ¦ x değerini doğrudan polinomda yerine koyarak doğrula}}
> Ara katsayılar 2, 1, 3, 1, p(x)/(x − 2)'nin bölüm katsayılarıdır.

? klasik
p(x) = x³ − 2x² − 5x + 6 polinomunun x = 3'te kökü olduğunu Horner yöntemiyle gösteriniz ve kalan kökleri bulunuz.
= b₀ = 1; b₁ = −2 + 3 = 1; b₂ = −5 + 3 = −2; b₃ = 6 + 3·(−2) = **0** ⇒ x = 3 köktür. Bölüm q(x) = x² + x − 2 = (x + 2)(x − 1) ⇒ kalan kökler **x = −2** ve **x = 1**. Puanlama: Horner 2, kök gösterimi 1, indirgeme ve kökler 2. {{neden: Baş katsayıyı b₀ olarak al ¦ Horner kuralıyla x çarpımını sonraki katsayıya ekle ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Sabit terimle son Horner adımını tamamla ¦ Kalan sıfır olduğundan bu değer polinomun köküdür ¦ Ara Horner katsayılarıyla bölüm polinomunu yazıp çarpanlarına ayır ¦ Çarpanları sıfıra eşitleyerek diğer kökleri belirle}}
> Kalan sıfırsa denenen değer köktür (kalan teoremi).

? klasik
p(x) = x³ − 6x² + 11x − 6 için p(4) ve p′(4) değerlerini iki Horner geçişiyle hesaplayınız.
= İlk geçiş: b = [1, −2, 3, **6**] ⇒ p(4) = 6. İkinci geçiş (b₀…b₂ ile): c₀ = 1; c₁ = −2 + 4 = 2; c₂ = 3 + 4·2 = **11** ⇒ p′(4) = 11. Kontrol: p′(x) = 3x² − 12x + 11 ⇒ 48 − 48 + 11 = 11. Puanlama: p 2, p′ 2, kontrol 1. {{neden: Polinom katsayılarına Horner şemasını uygula ¦ İlk geçişin son değeri polinomun değerini verir ¦ Türev için bölüm katsayılarının ilkini c₀ olarak al ¦ Bölüm katsayılarına aynı noktada Horner kuralını uygula ¦ İkinci Horner geçişini son katsayıyla tamamla ¦ İkinci geçişin son değeri türev değerini verir ¦ Doğrulama için polinomun analitik türevini al ¦ Noktayı analitik türevde yerine koy}}
> p′(t) = q(t) olduğundan bölüm polinomuna Horner uygulanır.

? klasik
Horner yönteminin doğrudan hesaplamaya göre üstünlüklerini açıklayınız.
= (1) n. dereceden polinom için yalnızca n çarpma ve n toplama yapar; doğrudan hesaplama kuvvetleri ayrı ayrı alırsa yaklaşık n(n + 1)/2 çarpma gerekir. (2) İşlem sayısı azaldığı için yuvarlama hatası daha azdır. (3) Ara değerler sentetik bölmenin bölüm katsayılarını verir; indirgeme ve türev hesabı ek maliyetsiz yapılır. Puanlama: her madde 1,5; ifade 0,5.
> Newton-Raphson ile birlikte kullanıldığında polinom kökleri çok verimli bulunur.

? klasik
u(x, y) = x² + y² − 4 ve v(x, y) = xy − 1 sistemi için Jacobi matrisini yazınız ve (2; 0,5) noktasındaki değerini ve determinantını hesaplayınız.
= J = [[∂u/∂x, ∂u/∂y], [∂v/∂x, ∂v/∂y]] = [[2x, 2y], [y, x]]. (2; 0,5)'te J = [[4, 1], [0,5; 2]]; det J = 4·2 − 1·0,5 = **7,5**. Puanlama: genel J 2, sayısal J 2, det 1. {{neden: u ve v fonksiyonlarının kısmi türevleriyle Jacobi matrisini kur ¦ Verilen nokta koordinatlarını Jacobi matrisinde yerine koy ¦ Köşegen çarpımlarının farkıyla matris determinantını belirle}}
> Determinant sıfırdan farklı olduğundan Newton adımı tanımlıdır.

? klasik
Polinom indirgemesi (deflation) nedir? İndirgemede yuvarlama hatasını azaltmak için hangi önlemler alınır?
= Bulunan bir kök r için p(x) = (x − r)q(x) yazılır; kalan kökler daha düşük dereceli q(x)'ten bulunur. q'nun katsayıları sentetik bölmeden elde edilir. Önlemler: kökleri mutlak değerce küçükten büyüğe bulmak; indirgenmiş polinomdan bulunan kökleri orijinal polinom üzerinde birkaç Newton adımıyla cilalamak. Puanlama: tanım 2, önlemler 3.
> Hatalar her indirgemede biriktiği için cilalama özellikle yüksek dereceli polinomlarda önemlidir.

? klasik
3x⁴ − 2x² + 4x − 1 polinomunun x = −1'deki değerini ve türevini Horner yöntemiyle bulunuz.
= Katsayılar [3, 0, −2, 4, −1]. b: 3; 0 + (−1)·3 = −3; −2 + 3 = 1; 4 − 1 = 3; −1 − 3 = **−4** ⇒ p(−1) = −4. c (b₀…b₃ ile): 3; −3 − 3 = −6; 1 + 6 = 7; 3 − 7 = **−4** ⇒ p′(−1) = −4. Kontrol: p′ = 12x³ − 4x + 4 ⇒ −12 + 4 + 4 = −4. Puanlama: p 2, p′ 2, kontrol 1. {{neden: Eksik x³ terimine sıfır koyup Horner geçişini başlat ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Sabit terimle ilk Horner geçişini tamamla ¦ Son değer p olur; türev için ikinci geçişi başlat ¦ Bölüm katsayılarıyla ikinci Horner geçişini sürdür ¦ İkinci Horner geçişini sürdür ¦ İkinci Horner geçişini tamamla ¦ İkinci geçişin son değeri türev değerini verir ¦ Doğrulama için polinomun analitik türevini al ¦ Noktayı analitik türevde yerine koy}}
> Eksik kuvvetlerin katsayısı (x³ için 0) tabloya mutlaka yazılmalıdır.

## orta

? coktan
p(x) = x³ − 2x − 5 için x₀ = 2'den başlayan Newton-Raphson (Horner ile p ve p′) yönteminin ilk tahmini nedir?
- 2,5
- 2,094551
* 2,1
- 2,05
- 1,9
> p(2) = −1, p′(2) = 10 ⇒ x₁ = 2 + 0,1 = 2,1. {{neden: Başlangıç noktasında polinom ve türev değerlerini belirle ¦ Değerleri Newton-Raphson formülünde yerine koy}}

? coktan
f(x) = x³ − 13x − 12 için Müller yöntemi x₀ = 4,5; x₁ = 5,5; x₂ = 5 ile başlatılıyor. Parabolün a katsayısı kaçtır?
- 7,5
- 62,25
* 15
- 69,75
- 48
> δ₀ = (82,875 − 20,625)/1 = 62,25; δ₁ = (48 − 82,875)/(−0,5) = 69,75; a = (69,75 − 62,25)/(−0,5 + 1) = 15. {{neden: İlk iki nokta arasındaki bölünmüş farkı belirle ¦ Son iki nokta arasındaki bölünmüş farkı belirle ¦ Bölünmüş farklardan parabolün a katsayısını belirle}}

? coktan
u = x² + y² − 4, v = xy − 1 sistemi (2; 0,5) başlangıcıyla Newton-Raphson ile çözülüyor. İlk iterasyondan sonra x₁ kaçtır (6 ondalık)?
- 2,066667
- 1,931852
* 1,933333
- 1,950000
- 2,000000
> u = 0,25, v = 0; J = [[4, 1], [0,5; 2]], det = 7,5. Δx = (−0,25·2 + 0·1)/7,5 = −0,066667 ⇒ x₁ = 1,933333. {{neden: Başlangıç noktasında fonksiyonları, Jacobi matrisini ve determinantını belirle ¦ Cramer kuralıyla Δx adımını çöz ¦ Başlangıç değerine Δx adımını ekle}}

? coktan
p(x) = 2x³ − 4x + 3 polinomu için Horner ile p(1,5) kaçtır?
- 2,75
- 4,25
* 3,75
- 0,5
- 9,5
> Katsayılar [2, 0, −4, 3]: b = 2; 3; 0,5; 3 + 1,5·0,5 = 3,75. {{neden: Eksik x² terimine sıfır koyup ara Horner değerlerini belirle ¦ Son Horner adımıyla polinom değerini tamamla}}

? coktan
Müller yönteminin yakınsama mertebesi yaklaşık kaçtır?
- 1
- 1,618
* 1,84
- 2
- 3
> Üç nokta kullanan Müller yöntemi yaklaşık 1,84 mertebesiyle yakınsar; sekanttan hızlı, Newton'dan biraz yavaştır.

? dy
Müller yöntemi gerçel başlangıç değerlerinden karmaşık köklere ulaşabilir.
= doğru
> Parabolün kökü için alınan karekök negatif bir sayının karekökü olabilir; yöntem karmaşık aritmetikle devam eder.

? dy
Çok değişkenli Newton-Raphson yönteminde her iterasyonda Jacobi matrisinin tersi açıkça hesaplanmalıdır.
= yanlış
> J·Δ = −F doğrusal sistemi (ör. Gauss eliminasyonuyla) çözülür; ters matris hesaplamak gereksiz ve daha pahalıdır.

? klasik
p(x) = x³ − 2x − 5 denkleminin kökünü Horner destekli Newton-Raphson ile x₀ = 2'den başlayarak 3 iterasyonda bulunuz (6 ondalık).
= x₀ = 2: b = [1, 2, 2, −1] ⇒ p = −1; c = [1, 4, 10] ⇒ p′ = 10; x₁ = **2,1**. x₁ = 2,1: b = [1; 2,1; 2,41; 0,061]; c = [1; 4,2; 11,23] ⇒ x₂ = 2,1 − 0,061/11,23 = **2,094568**. x₃ = 2,094568 − 0,000186/11,161647 = **2,094551**. Puanlama: her iterasyon 1,5, yöntem 0,5. {{neden: Başlangıç noktasında ilk Horner geçişini uygula ¦ İlk geçişin son değeri p değerini verir ¦ Bölüm katsayılarına ikinci Horner geçişini uygula ¦ İkinci geçişin son değeri p′ değerini verir ¦ Newton-Raphson formülüyle ilk tahmini güncelle ¦ Yeni tahmin x₁ için iki Horner geçişini tekrarla ¦ Elde edilen p ve p′ ile ikinci Newton adımını uygula ¦ Yeni tahmin x₂ için üçüncü Newton adımını uygula}}
> p ve p′ aynı tablo üzerinden ucuzca hesaplanır.

? klasik
f(x) = x³ − 13x − 12 için Müller yönteminin bir iterasyonunu x₀ = 4,5; x₁ = 5,5; x₂ = 5 ile yapınız (6 ondalık).
= f(4,5) = 20,625; f(5,5) = 82,875; f(5) = 48. h₀ = 1, h₁ = −0,5; δ₀ = 62,25, δ₁ = 69,75. a = 15; b = 15·(−0,5) + 69,75 = 62,25; c = 48. √(b² − 4ac) = √(3875,0625 − 2880) = √995,0625 ≈ 31,5446. b > 0 olduğundan payda 62,25 + 31,5446 = 93,7946. x₃ = 5 − 2·48/93,7946 = **3,976487**. Gerçek kök 4. Puanlama: fonksiyon değerleri 1, h ve δ 1, a, b, c 1,5, x₃ 1,5. {{neden: İlk başlangıç noktasında fonksiyon değerini belirle ¦ İkinci başlangıç noktasında fonksiyon değerini belirle ¦ Üçüncü başlangıç noktasında fonksiyon değerini belirle ¦ Ardışık noktalar arasındaki adım farklarını belirle ¦ İki aralık için bölünmüş farkları belirle ¦ Bölünmüş farklardan parabolün a katsayısını belirle ¦ a, h₁ ve δ₁ ile b katsayısını belirle ¦ Son noktanın fonksiyon değerini c olarak al ¦ Parabol kök formülü için diskriminantın karekökünü al ¦ Paydayı büyütmek için b ile aynı işareti seç ¦ Müller kök güncelleme formülünü uygula}}
> Paydanın büyük seçilmesi yakın kökü verir ve yuvarlama hatasını azaltır.

? klasik
u = x² + xy − 10 = 0, v = y + 3xy² − 57 = 0 sistemini (1,5; 3,5) başlangıcıyla Newton-Raphson yönteminin bir iterasyonuyla çözünüz (6 ondalık).
= u = −2,5, v = 1,625. ∂u/∂x = 2x + y = 6,5; ∂u/∂y = x = 1,5; ∂v/∂x = 3y² = 36,75; ∂v/∂y = 1 + 6xy = 32,5. det J = 211,25 − 55,125 = 156,125. Δx = (−u·32,5 + v·1,5)/156,125 = (81,25 + 2,4375)/156,125 = 0,536029; Δy = (−v·6,5 + u·36,75)/156,125 = (−10,5625 − 91,875)/156,125 = −0,656125. (x₁, y₁) = **(2,036029; 2,843875)**. Puanlama: fonksiyonlar 1, Jacobi 1,5, det 0,5, Δ'lar 1,5, sonuç 0,5. {{neden: Başlangıç noktasında u ve v değerlerini belirle ¦ u fonksiyonunun x değişkenine göre kısmi türevini değerlendir ¦ u fonksiyonunun y değişkenine göre kısmi türevini değerlendir ¦ v fonksiyonunun x değişkenine göre kısmi türevini değerlendir ¦ v fonksiyonunun y değişkenine göre kısmi türevini değerlendir ¦ Kısmi türevlerle Jacobi matrisinin determinantını belirle ¦ Cramer kuralıyla Δx düzeltmesini çöz ¦ Cramer kuralıyla Δy düzeltmesini çöz ¦ Başlangıç koordinatlarına Δx ve Δy ekle}}
> Gerçek çözüm (2, 3)'tür; sonraki iterasyonlar karesel yakınsar.

? klasik
u = x² + y² − 4 = 0, v = xy − 1 = 0 sistemini (2; 0,5) başlangıcıyla Newton-Raphson ile 2 iterasyonda çözünüz (6 ondalık).
= 1. iterasyon: u = 0,25, v = 0; J = [[4, 1], [0,5, 2]], det = 7,5; Δx = (−0,25·2 + 0·1)/7,5 = −0,066667; Δy = (−0·4 + 0,25·0,5)/7,5 = 0,016667 ⇒ (**1,933333; 0,516667**). 2. iterasyon: u = 0,004722, v = −0,001111; J = [[3,866667; 1,033333], [0,516667; 1,933333]], det = 6,941667; Δx = −0,001481, Δy = 0,000970 ⇒ (**1,931853; 0,517637**). Gerçek çözüm (1,931852; 0,517638). Puanlama: her iterasyon 2,5. {{neden: Başlangıç noktasında u ve v değerlerini belirle ¦ Jacobi matrisini ve determinantını değerlendir ¦ Cramer kuralıyla Δx düzeltmesini çöz ¦ Cramer kuralıyla Δy düzeltmesini çöz ¦ Başlangıç noktasına Δx ve Δy ekle ¦ Yeni noktada fonksiyonları, Jacobi matrisini ve determinantını güncelle ¦ İkinci adım için Cramer kuralıyla Δx ve Δy çöz ¦ Önceki tahmine yeni düzeltmeleri ekle}}
> Çemberle hiperbolün birinci bölgedeki kesişimidir.

? klasik
p(x) = x³ − 7x² + 14x − 8 (kökler 1, 2, 4) için Newton-Raphson x₀ = 1,5'ten başlatılıyor. İlk adımı Horner ile hesaplayınız ve sonucu yorumlayınız.
= Horner: b = [1; −5,5; 5,75; 0,625] ⇒ p(1,5) = 0,625; c = [1; −4; −0,25] ⇒ p′(1,5) = −0,25. x₁ = 1,5 − 0,625/(−0,25) = **4,0**. Yöntem 1,5'e en yakın kökler 1 ve 2 iken uzaktaki x = 4 köküne atlamıştır, çünkü 1,5 bir yerel ekstremuma yakındır ve p′ küçüktür. Puanlama: Horner 2, x₁ 1, yorum 2. {{neden: Başlangıç noktasında ilk Horner geçişini uygula ¦ Son değer p olur; bölüm katsayılarıyla ikinci geçişi uygula ¦ İkinci geçişin son değeri türevi verir ¦ Değerleri Newton-Raphson formülünde yerine koy}}
> Hangi köke gidileceği başlangıç noktasının türevin küçük olduğu bölgelere yakınlığına çok duyarlıdır.

? klasik
p(x) = 2x³ − 4x + 3 polinomunun gerçel kökünü Horner destekli Newton ile x₀ = −2'den başlayarak 3 iterasyonda bulunuz (6 ondalık). Diğer köklerin niteliği hakkında ne söylenebilir?
= x₀ = −2: p = −5, p′ = 20 ⇒ x₁ = **−1,75**. p(−1,75) = −0,71875, p′ = 14,375 ⇒ x₂ = **−1,7**. p(−1,7) = −0,026, p′ = 13,34 ⇒ x₃ = **−1,698051**. İndirgenmiş ikinci derece polinomun diskriminantı negatiftir; kalan iki kök karmaşık eşleniktir (≈ 0,849 ± 0,403i). Puanlama: iterasyonlar 3, kök niteliği 2. {{neden: Başlangıç noktasında Horner ile p ve p′ değerlerini belirle ¦ Newton-Raphson formülüyle ilk tahmini güncelle ¦ Yeni tahmin x₁ için p ve p′ değerlerini belirle ¦ Newton-Raphson formülüyle ikinci tahmini güncelle ¦ Yeni tahmin x₂ için p ve p′ değerlerini belirle ¦ Newton-Raphson formülüyle üçüncü tahmini güncelle}}
> Kübik polinom tek gerçel köke sahip olabilir.

? klasik
x = √(10 − xy), y = √((57 − y)/(3x)) sabit nokta dönüşümünü (1,5; 3,5) başlangıcıyla, her adımda güncel x'i kullanarak iki iterasyon uygulayınız (4 ondalık).
= 1. adım: x = √(10 − 1,5·3,5) = √4,75 = **2,1794**; y = √((57 − 3,5)/(3·2,1794)) = √8,1826 = **2,8605**. 2. adım: x = √(10 − 2,1794·2,8605) = **1,9405**; y = √((57 − 2,8605)/(3·1,9405)) = **3,0496**. Tahminler (2, 3) çözümüne salınarak yaklaşmaktadır. Puanlama: her adım 2, yorum 1. {{neden: Başlangıç değerlerini x dönüşümünde yerine koy ¦ Güncel x ve eski y değerlerini y dönüşümüne koy ¦ İlk adım sonuçlarını x dönüşümünde yerine koy ¦ Güncel x ve önceki y değerlerini y dönüşümüne koy}}
> Aynı sistem için x = (10 − x²)/y, y = 57 − 3xy² dönüşümü ilk adımda (2,214; −24,375) vererek ıraksar.

## zor

? coktan
x² − y − 1 = 0, x − y² + 1 = 0 sistemi (1,5; 1,5) başlangıcıyla Newton-Raphson ile çözülüyor. İlk iterasyonun sonucu hangisidir?
- (1,5; 1,5)
- (1,618; 1,618)
* (1,625; 1,625)
- (1,375; 1,375)
- (1,625; 1,5)
> u = −0,25, v = 0,25; J = [[3, −1], [1, −3]], det = −8. J·Δ = −F = [0,25; −0,25] sistemi 3Δx − Δy = 0,25 ve Δx − 3Δy = −0,25 olup çözümü Δx = Δy = 0,125. {{neden: Başlangıç noktasında u ve v değerlerini belirle ¦ Jacobi matrisini ve determinantını değerlendir ¦ Doğrusal Newton sistemini kurup Δx ve Δy değerlerini çöz}}

? coktan
f(x) = x³ − 2x − 5 için Müller yöntemi x₀ = 1, x₁ = 3, x₂ = 2 ile başlatılıyor. x₃ kaçtır (6 ondalık)?
- 2,094551
- 2,100000
* 2,086800
- 2,058824
- 1,913200
> f(1) = −6, f(3) = 16, f(2) = −1; δ₀ = 11, δ₁ = 17, a = 6, b = 11, c = −1; x₃ = 2 − 2(−1)/(11 + √145) = 2,086800. {{neden: Üç başlangıç noktasında fonksiyon değerlerini belirle ¦ Bölünmüş farklardan parabol katsayıları a, b, c değerlerini belirle ¦ Paydayı büyüten işaretle Müller formülünü uygula}}

? coktan
Gerçel katsayılı bir polinomdan Bairstow yöntemiyle hangi tür çarpan ayrılır?
- (x − r) doğrusal çarpan
* x² − rx − s ikinci derece çarpan
- (x − r)² tam kare çarpan
- Kübik çarpan
- Karmaşık katsayılı doğrusal çarpan
> İkinci derece çarpanlar, karmaşık eşlenik kök çiftlerini gerçel aritmetikle verir; r ve s iki değişkenli Newton ile bulunur.

? coktan
x + y − 3 = 0, x² + y² − 9 = 0 sistemi (1, 5) başlangıcıyla Newton-Raphson ile çözülüyor. İlk iterasyon sonucu hangisidir?
- (0; 3)
- (1,625; 1,375)
* (−0,625; 3,625)
- (−1,625; 6,375)
- (0,5; 2,5)
> u = 3, v = 17; J = [[1, 1], [2, 10]], det = 8; Δx = (−3·10 + 17·1)/8 = −1,625; Δy = (−17·1 + 3·2)/8 = −1,375. {{neden: Başlangıç noktasında u ve v değerlerini belirle ¦ Jacobi matrisini ve determinantını değerlendir ¦ Cramer kuralıyla Δx düzeltmesini çöz ¦ Cramer kuralıyla Δy düzeltmesini çöz}}

? coktan
Aşağıdakilerden hangisi polinom indirgemesinde yuvarlama hatasının büyümesini azaltmak için önerilir?
- Kökleri mutlak değerce büyükten küçüğe bulmak
- İndirgenmiş polinomu daha az anlamlı basamakla saklamak
* İndirgenmiş polinomdan bulunan kökleri orijinal polinomla Newton adımlarıyla cilalamak
- Her kökten sonra polinomu normalize etmeden devam etmek
- İndirgemeyi her zaman ikinci derece çarpanlarla yapmak
> Cilalama, birikmiş katsayı hatalarının etkisini ortadan kaldırır; ayrıca küçük köklerden başlamak önerilir.

? dy
Jacobi matrisinin determinantı çözüm civarında sıfıra yaklaşıyorsa çok değişkenli Newton yöntemi zorlanır.
= doğru
> Tek değişkendeki f′ ≈ 0 durumunun karşılığıdır; doğrusal sistem kötü koşullu olur ve adımlar büyür.

? dy
Çok değişkenli sabit nokta iterasyonunun yakınsaması, denklemlerin hangi biçimde x = g(x) olarak yazıldığından bağımsızdır.
= yanlış
> Örnekte bir dönüşüm (2, 3)'e yakınsarken diğeri ilk adımda ıraksamaktadır.

? klasik
p(x) = (x − t)q(x) + bₙ ilişkisinden yararlanarak p′(t) = q(t) olduğunu gösteriniz ve bunun Horner yöntemiyle türev hesabındaki önemini açıklayınız.
= Türev alınırsa p′(x) = q(x) + (x − t)q′(x). x = t'de ikinci terim sıfırdır ⇒ **p′(t) = q(t)**. q'nun katsayıları ilk Horner geçişinin ara değerleri (b₀, …, bₙ₋₁) olduğundan, bu katsayılara aynı t ile ikinci kez Horner uygulamak p′(t)'yi verir. Böylece Newton için gereken p ve p′, türev polinomunu ayrıca kurmadan, toplam yaklaşık 2n çarpmayla bulunur. Puanlama: türetme 3, önem 2. {{neden: Çarpım kuralıyla p(x) ifadesinin türevini al ¦ }}
> Aynı fikir yüksek türevler için de tekrarlanabilir.

? klasik
x² − y − 1 = 0 ve x − y² + 1 = 0 sistemini (1,5; 1,5) başlangıcıyla Newton-Raphson ile 2 iterasyonda çözünüz. Çözümün özel bir sayıya karşılık geldiğini gösteriniz.
= J = [[2x, −1], [1, −2y]]. 1. iterasyon: u = −0,25, v = 0,25, J = [[3, −1], [1, −3]], det = −8. J·Δ = [0,25; −0,25] ⇒ Δx = Δy = 0,125 ⇒ (**1,625; 1,625**). 2. iterasyon: u = 0,015625, v = −0,015625, J = [[3,25; −1], [1; −3,25]] ⇒ Δx = Δy = −0,006944 ⇒ (**1,618056; 1,618056**). x = y alınırsa x² − x − 1 = 0 ⇒ x = (1 + √5)/2 = **1,618034** (altın oran). Puanlama: iterasyonlar 3, özel çözüm 2. {{neden: Kısmi türevlerle genel Jacobi matrisini yaz ¦ Başlangıç noktasında fonksiyonları, J matrisini ve determinantını değerlendir ¦ Newton doğrusal denklem sistemini kur ¦ Simetrik doğrusal sistemi çöz ¦ Başlangıç noktasına Δx ve Δy ekle ¦ Yeni noktada fonksiyonları ve Jacobi matrisini güncelle ¦ İkinci adım için doğrusal sistemi çöz ¦ Önceki tahmine yeni düzeltmeleri ekle ¦ Simetri gereği iki değişkeni eşitleyip tek denkleme indirge ¦ İkinci derece denklemin pozitif kökünü diskriminantla çöz}}
> Simetrik sistemde x = y doğrusu üzerinde kalınmıştır.

? klasik
x² + y² = 4 ve e^x + y = 1 sistemini (1; −1,7) başlangıcıyla Newton-Raphson yönteminin bir iterasyonuyla çözünüz (5 ondalık).
= u = 1 + 2,89 − 4 = −0,11; v = e¹ − 1,7 − 1 = 0,018282. J = [[2x, 2y], [e^x, 1]] = [[2; −3,4], [2,718282; 1]]; det = 2 + 9,242159 = 11,242159. Δx = (−u·1 + v·(−3,4))/det = (0,11 − 0,062158)/11,242159 = 0,00426; Δy = (−v·2 + u·2,718282)/det = (−0,036564 − 0,299011)/11,242159 = −0,02985. (x₁, y₁) = **(1,00426; −1,72985)**. Gerçek çözüm (1,00417; −1,72964). Puanlama: fonksiyonlar 1, J ve det 1,5, Δ'lar 2, sonuç 0,5. {{neden: Başlangıç noktasında ilk denklemi değerlendir ¦ Başlangıç noktasında ikinci denklemi değerlendir ¦ Kısmi türevlerle Jacobi matrisini kurup başlangıç noktasında değerlendir ¦ Köşegen çarpımlarının farkıyla determinantı belirle ¦ Cramer kuralıyla Δx düzeltmesini çöz ¦ Cramer kuralıyla Δy düzeltmesini çöz ¦ Başlangıç koordinatlarına Δx ve Δy ekle}}
> Çemberle üstel eğrinin dördüncü bölgedeki kesişimidir.

? klasik
x + y − 3 = 0 ve x² + y² − 9 = 0 sistemini (1, 5) başlangıcıyla Newton-Raphson ile 2 iterasyon ilerletiniz ve yöntemin hangi çözüme gittiğini belirtiniz.
= 1. iterasyon: u = 3, v = 17; J = [[1, 1], [2, 10]], det = 8; Δx = (−3·10 + 17·1)/8 = −1,625; Δy = (−17·1 + 3·2)/8 = −1,375 ⇒ (**−0,625; 3,625**). 2. iterasyon: u = 0, v = 4,53125; J = [[1, 1], [−1,25; 7,25]], det = 8,5; Δx = (0 + 4,53125)/8,5 = 0,533088; Δy = −0,533088 ⇒ (**−0,091912; 3,091912**). Sistemin çözümleri (0, 3) ve (3, 0)'dır; yöntem **(0, 3)**'e gitmektedir. Puanlama: her iterasyon 2, yorum 1. {{neden: Başlangıç noktasında u ve v değerlerini belirle ¦ Jacobi matrisini ve determinantını değerlendir ¦ Cramer kuralıyla Δx düzeltmesini çöz ¦ Cramer kuralıyla Δy düzeltmesini çöz ¦ Başlangıç noktasına Δx ve Δy ekle ¦ Yeni noktada fonksiyonları, J matrisini ve determinantını güncelle ¦ İkinci adım için Cramer kuralıyla Δx çöz ¦ İlk denklem sağlandığından Δy değeri Δx ile zıt işaretlidir ¦ Önceki tahmine yeni düzeltmeleri ekle}}
> Doğrusal denklem ilk adımdan sonra tam sağlanır (u = 0); Newton doğrusal denklemleri tek adımda çözer.

? klasik
Bairstow yönteminin temel fikrini, polinom köklerini bulmadaki avantajını ve kullanılan iterasyon türünü açıklayınız.
= p(x), x² − rx − s ikinci derece çarpanına bölünür; bölümün kalanı b₁(x − r) + b₀ biçimindedir. r ve s, b₁ = b₀ = 0 olacak biçimde ayarlanır; b₁ ve b₀, r ile s'nin doğrusal olmayan fonksiyonlarıdır ve **iki değişkenli Newton-Raphson** ile çözülür (kısmi türevler sentetik bölmeye benzer ikinci bir tabloyla bulunur). Bulunan çarpanın kökleri ikinci derece formülüyle hesaplanır, polinom indirgenir ve işlem tekrarlanır. Avantaj: karmaşık eşlenik kökler gerçel aritmetikle bulunur. Puanlama: fikir 2, iterasyon türü 2, avantaj 1.
> Müller yöntemi ise karmaşık kökleri karmaşık aritmetikle doğrudan bulur.

? klasik
Müller yönteminde x₃ = x₂ − 2c/(b ± √(b² − 4ac)) formülünde paydadaki işaretin neden b ile aynı seçildiğini açıklayınız. f(x) = x³ − 2x − 5 için x₀ = 1, x₁ = 3, x₂ = 2 ile bir iterasyon yapınız (6 ondalık).
= Payda mutlak değerce büyük seçilirse (1) parabolün x₂'ye yakın olan kökü alınır, (2) b ile √(b² − 4ac)'nin yakın değerlerde birbirinden çıkarılması önlenir ve yuvarlama hatası azalır. Hesap: f(1) = −6, f(3) = 16, f(2) = −1; h₀ = 2, h₁ = −1; δ₀ = 11, δ₁ = 17; a = (17 − 11)/(−1 + 2) = 6; b = 6·(−1) + 17 = 11; c = −1. √(121 + 24) = √145 = 12,041595. x₃ = 2 − 2(−1)/(11 + 12,041595) = 2 + 0,086800 = **2,086800**. Puanlama: açıklama 2, hesap 3. {{neden: Üç başlangıç noktasında fonksiyon değerlerini belirle ¦ Ardışık noktalar arasındaki adım farklarını belirle ¦ İki aralık için bölünmüş farkları belirle ¦ Bölünmüş farklardan parabolün a katsayısını belirle ¦ a, h₁ ve δ₁ ile b katsayısını belirle ¦ Son noktanın fonksiyon değerini c olarak al ¦ Kök formülü için diskriminantın karekökünü al ¦ Paydayı büyüten işaretle Müller formülünü uygula}}
> İkinci iterasyon 2,094493 verir; gerçek kök 2,094551.

? klasik
Çok değişkenli Newton-Raphson ile sabit nokta iterasyonunu maliyet, yakınsama hızı ve güvenilirlik bakımından karşılaştırınız. Jacobi matrisi analitik olarak bulunamıyorsa ne yapılır?
= Newton: her adımda n² kısmi türev ve n×n doğrusal sistem çözümü (≈ n³/3 işlem) gerektirir; iyi başlangıçla karesel yakınsar; başlangıca duyarlıdır, det J ≈ 0 ise zorlanır. Sabit nokta: adım başına yalnızca n fonksiyon değerlendirmesi; en iyi durumda doğrusal yakınsar; yakınsama dönüşüme çok bağlıdır ve koşul (Σ|∂gᵢ/∂xⱼ| < 1) sağlanması zordur. Jacobi bulunamıyorsa: kısmi türevler sonlu farklarla ∂fᵢ/∂xⱼ ≈ [fᵢ(x + hⱼeⱼ) − fᵢ(x)]/hⱼ biçiminde yaklaşık alınır ya da Jacobi'yi her adımda güncelleyen Broyden (çok değişkenli sekant) yöntemi kullanılır. Puanlama: karşılaştırma 3, alternatif 2.
> Büyük sistemlerde Jacobi matrisi seyrek olabilir; bu yapı çözüm maliyetini büyük ölçüde azaltır.

? klasik
p(x) = x³ − 6x² + 11x − 6 polinomunun bir kökü x ≈ 0,999 olarak bulunmuş ve bu değerle indirgeme yapılmıştır. İndirgenmiş polinomun katsayılarını hesaplayınız (6 ondalık); kalanın sıfırdan farklı olmasını yorumlayınız.
= Horner (t = 0,999): b₀ = 1; b₁ = −6 + 0,999 = −5,001; b₂ = 11 + 0,999·(−5,001) = 11 − 4,995999 = 6,004001; b₃ = −6 + 0,999·6,004001 = −6 + 5,997997 = **−0,002003**. İndirgenmiş polinom x² − 5,001x + 6,004001 (gerçek: x² − 5x + 6). Kalan sıfır değildir, çünkü 0,999 tam kök değildir; ihmal edildiğinde kalan bilgisi kaybolur ve indirgenmiş polinomun kökleri 2 ve 3 yerine ≈ 2,0020 ve ≈ 2,9990 olur. Bu yüzden bu kökler orijinal polinom üzerinde Newton ile cilalanmalıdır. Puanlama: katsayılar 3, yorum 2. {{neden: Baş katsayıyı b₀ olarak al ¦ Sonraki katsayıya t ile önceki b çarpımını ekle ¦ Horner kuralını sonraki katsayıyla sürdür ¦ Sabit terimle son Horner adımını tamamlayıp kalanı belirle}}
> İndirgeme hatası sonraki köklere taşınır ve yüksek dereceli polinomlarda birikerek büyüyebilir.
