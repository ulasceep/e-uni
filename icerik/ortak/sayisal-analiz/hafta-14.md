# 14. Hafta: Adi Diferansiyel Denklemlerin Sayısal Çözümü

## kolay

? coktan
dy/dx = f(x, y) için Euler yönteminin formülü hangisidir?
- yᵢ₊₁ = yᵢ + f(xᵢ₊₁, yᵢ₊₁)h
* yᵢ₊₁ = yᵢ + f(xᵢ, yᵢ)h
- yᵢ₊₁ = yᵢ + [f(xᵢ, yᵢ) + f(xᵢ₊₁, yᵢ₊₁)]h/2
- yᵢ₊₁ = yᵢ·f(xᵢ, yᵢ)h
- yᵢ₊₁ = f(xᵢ, yᵢ) + yᵢh
> Euler, aralığın başındaki eğimi tüm aralık boyunca kullanır. Birinci seçenek kapalı (geri) Euler'dir.

? coktan
dy/dx = x + y, y(0) = 1 için Euler yöntemiyle h = 0,1 kullanılarak y(0,1) kaç bulunur?
- 1,11
* 1,1
- 1,0
- 1,2
- 1,1103
> y₁ = 1 + (0 + 1)·0,1 = 1,1. 1,11 Heun, 1,1103 RK4 sonucudur. {{neden: Başlangıç eğimini adımla çarpıp başlangıç değerine ekle}}

? coktan
Euler yönteminin global (birikimli) kesme hatasının mertebesi nedir?
* O(h)
- O(h²)
- O(h³)
- O(h⁴)
- O(1)
> Yerel hata O(h²); yaklaşık 1/h adım boyunca biriktiği için global hata O(h)'dir.

? coktan
Klasik RK4 yönteminde y güncellemesi hangi ağırlıklarla yapılır?
- (k₁ + k₂ + k₃ + k₄)h/4
* (k₁ + 2k₂ + 2k₃ + k₄)h/6
- (k₁ + 4k₂ + k₃)h/6
- (k₁ + 3k₂ + 3k₃ + k₄)h/8
- (k₁ + k₄)h/2
> Ağırlıklar (1, 2, 2, 1)/6 olup Simpson 1/3 kuralına karşılık gelir; (1, 3, 3, 1)/8 ağırlıkları klasik RK4'e değil, Simpson 3/8 kuralına dayanan ayrı bir Runge–Kutta varyantına aittir.

? coktan
y″ + 3y′ + 2y = 0 denklemi Euler ya da RK4 ile çözülmek üzere birinci mertebe sisteme dönüştürülürse kaç denklem elde edilir?
- 1
* 2
- 3
- 4
- 6
> n. mertebe denklem n birinci mertebe denkleme dönüşür: y₁ = y, y₂ = y′; y₁′ = y₂, y₂′ = −3y₂ − 2y₁. {{neden: Fonksiyon ve türevi için yeni durum değişkenleri tanımla ¦ Ana denklemden en yüksek türevi çekip sisteme yaz}}

? dy
Heun yöntemi, başlangıç noktasındaki eğim ile Euler'le tahmin edilen bitiş noktasındaki eğimin ortalamasını kullanır.
= doğru
> Tahmin adımı Euler'dir; düzeltme adımında iki eğimin ortalaması alınır (yamuk kuralı).

? dy
Çok adımlı Adams–Bashforth yöntemleri, başlangıç koşulundan sonra ek bir yönteme ihtiyaç duymadan kendi kendilerine başlayabilir.
= yanlış
> Önceki adımlardaki f değerlerini kullandıkları için ilk adım(lar) RK4 gibi tek adımlı bir yöntemle hesaplanmalıdır.

? klasik
dy/dx = x + y, y(0) = 1 problemini Euler yöntemiyle h = 0,1 alarak x = 0,2'ye kadar çözünüz. Gerçek çözüm y = 2e^x − x − 1 ile yüzde hatayı bulunuz (gerçek y(0,2) = 1,242806).
= y₁ = 1 + 0,1·(0 + 1) = 1,1.
= y₂ = 1,1 + 0,1·(0,1 + 1,1) = **1,22**. Yüzde hata |1,242806 − 1,22|/1,242806 = %1,84. Puanlama: her adım 2, hata 1. {{neden: İlk adımda Euler güncellemesini uygula ¦ Yeni noktadaki eğimle ikinci Euler adımını at ¦ Gerçek değerle farkı gerçek değere oranla}}
> Euler, eğimin artışını görmediği için çözümü eksik tahmin eder.

? klasik
dy/dx = −2x³ + 12x² − 20x + 8,5, y(0) = 1 için Euler yöntemiyle h = 0,5 ile y(0,5) ve y(1)'i hesaplayınız. Gerçek değerler 3,21875 ve 3,0'dır; yüzde hataları bulunuz.
= f(0) = 8,5 ⇒ y(0,5) = 1 + 8,5·0,5 = **5,25** (%63,1).
= f(0,5) = −0,25 + 3 − 10 + 8,5 = 1,25 ⇒ y(1) = 5,25 + 0,625 = **5,875** (%95,8). Puanlama: her adım 2, hatalar 1. {{neden: Başlangıç noktasındaki türevi bul ¦ İlk Euler adımını at ve yüzde hatayı bul ¦ Yeni noktadaki türevi bul ¦ İkinci Euler adımını at ve yüzde hatayı bul}}
> Adım çok büyük olduğu için hata hızla birikir.

? klasik
Newton soğuma yasası dT/dt = −0,1(T − 20), T(0) = 90 °C. Euler yöntemiyle h = 1 dk alarak T(1) ve T(2)'yi hesaplayınız; analitik çözüm T = 20 + 70e^(−0,1t) ile karşılaştırınız (2 ondalık).
= T(1) = 90 − 0,1·70·1 = **83,00**; T(2) = 83 − 0,1·63 = **76,70**.
= Gerçek: T(1) = 83,34; T(2) = 77,31. Euler soğumayı hızlı tahmin eder (eğim başta en büyük). Puanlama: adımlar 3, karşılaştırma 2. {{neden: Başlangıç soğuma hızıyla ilk Euler adımını at ¦ Yeni sıcaklıktaki eğimle ikinci Euler adımını at ¦ Analitik çözümde ilk zamanı yerine koy ¦ Analitik çözümde ikinci zamanı yerine koy}}
> Her adımda eğim, aralığın başındaki sıcaklık farkıyla hesaplanır.

? klasik
Euler yönteminin yerel kesme hatasının O(h²), global hatasının O(h) olduğunu Taylor serisi ile açıklayınız.
= y(xᵢ₊₁) = y(xᵢ) + y′(xᵢ)h + y″(ξ)h²/2. Euler ilk iki terimi kullanır; bir adımdaki hata y″h²/2 ⇒ yerel O(h²).
= [a, b] aralığında n = (b − a)/h adım vardır; hatalar biriktiğinde toplam ≈ n·O(h²) = O(h). Puanlama: yerel 2,5, global 2,5. {{neden: Fonksiyonu kalan terimiyle Taylor serisine aç ¦  ¦ Kalan terimden yerel hata mertebesini belirle ¦  ¦ Adım sayısıyla yerel hatayı çarparak global hatayı bul}}
> Bu nedenle Euler birinci mertebe bir yöntemdir.

? klasik
y″ + y = 0, y(0) = 0, y′(0) = 1 denklemini birinci mertebe sisteme dönüştürünüz ve Euler yöntemiyle h = 0,1 alarak y(0,2)'yi hesaplayınız.
= y₁ = y, y₂ = y′: y₁′ = y₂, y₂′ = −y₁; y₁(0) = 0, y₂(0) = 1.
= x = 0,1: y₁ = 0 + 0,1·1 = 0,1; y₂ = 1 + 0,1·0 = 1. x = 0,2: y₁ = 0,1 + 0,1·1 = **0,2**; y₂ = 1 − 0,1·0,1 = 0,99.
= Gerçek y = sin 0,2 = 0,198669. Puanlama: dönüşüm 2, adımlar 3. {{neden: İkinci mertebe denklemi birinci mertebe sisteme dönüştür ¦ Başlangıç koşullarını yeni değişkenlerle yaz ¦ İlk Euler adımında y₁ değerini güncelle ¦ İlk Euler adımında y₂ değerini güncelle ¦ İkinci Euler adımında y₁ değerini güncelle ¦ İkinci Euler adımında y₂ değerini güncelle ¦ Analitik çözümü son noktada değerlendir}}
> Sistemde her iki değişken aynı adımda, eski değerler kullanılarak güncellenir.

? klasik
Başlangıç değer problemi ile sınır değer problemi arasındaki farkı açıklayınız. Bu haftaki yöntemler hangisi için doğrudan uygundur?
= Başlangıç değer probleminde tüm koşullar aynı noktada (x₀'da) verilir: y(x₀) ve gerekiyorsa y′(x₀). Çözüm bu noktadan adım adım ilerletilir.
= Sınır değer probleminde koşullar farklı noktalarda verilir (örneğin y(0) ve y(L)). Euler, Heun, RK4 gibi adım yöntemleri başlangıç değer problemleri için doğrudan uygundur; sınır değer problemleri atış (shooting) ya da sonlu fark yöntemleriyle çözülür. Puanlama: tanımlar 3, uygunluk 2.
> Atış yönteminde eksik başlangıç koşulu tahmin edilip BDP çözülür ve uç koşul sağlanana kadar düzeltilir.

? klasik
dy/dx = y, y(0) = 1 için Euler yöntemiyle h = 0,1 alarak y(0,3)'ü hesaplayınız (4 ondalık) ve e^0,3 = 1,3499 ile karşılaştırınız.
= y₁ = 1,1; y₂ = 1,21; y₃ = **1,3310**.
= Hata 0,0189 (%1,40). Euler bu denklemde yᵢ = (1 + h)ⁱ verir; (1 + h)^(1/h) → e olduğundan h → 0'da doğru sonuca yakınsar. Puanlama: adımlar 3, karşılaştırma 2. {{neden: İlk Euler adımını uygula ¦ İkinci Euler adımını uygula ¦ Üçüncü Euler adımını uygula ¦  ¦ }}
> Euler çözümü her zaman gerçek üstelin altında kalır.

## orta

? coktan
dy/dx = x + y, y(0) = 1 için Heun yöntemiyle (tek düzeltme) h = 0,1 kullanılarak y(0,1) kaç bulunur?
- 1,1
* 1,11
- 1,105
- 1,1103
- 1,12
> k₁ = 1, tahmin y⁰ = 1,1, k₂ = f(0,1; 1,1) = 1,2; y₁ = 1 + 0,1·(1 + 1,2)/2 = 1,11. {{neden: Başlangıç eğimi, Euler tahmini ve bitiş eğimini bul ¦ İki eğimin ortalamasıyla Heun düzeltmesini uygula}}

? coktan
dy/dt = 4e^(0,8t) − 0,5y, y(0) = 2 için Heun yöntemi (tek düzeltme) h = 1 ile y(1) kaç verir? (4 ondalık; e^0,8 = 2,225541)
- 5,0000
* 6,7011
- 6,2010
- 6,1946
- 7,4511
> k₁ = 3, y⁰ = 5, k₂ = 8,902164 − 2,5 = 6,402164; y₁ = 2 + (3 + 6,402164)/2 = 6,7011. 6,1946 gerçek değer, 6,2010 RK4'tür. {{neden: Başlangıç eğimi, Euler tahmini ve bitiş eğimini bul ¦ İki eğimin ortalamasıyla Heun düzeltmesini uygula}}

? coktan
dy/dx = −λy (λ > 0) denklemi Euler ile çözülürken sayısal çözümün sönümlenmesi için adım hangi koşulu sağlamalıdır?
- h < 1/λ
* h < 2/λ
- h < λ/2
- h > 2/λ
- Her h için kararlıdır
> yᵢ₊₁ = (1 − λh)yᵢ; |1 − λh| < 1 ⇒ 0 < h < 2/λ. h < 1/λ salınımsız sönüm koşuludur. {{neden: Denklemi Euler güncelleme formülüne yerleştir ¦ Çözümün sönümlenmesi için büyüme çarpanını mutlak değerce sınırla ¦ Mutlak değer eşitsizliğini h için çöz ¦ }}

? coktan
Global hatası O(h⁴) olan bir yöntemde adım h yarıya indirilirse global hata yaklaşık ne olur?
- Yarıya iner
- Dörtte bire iner
- Sekizde bire iner
* On altıda bire iner
- Değişmez
> (1/2)⁴ = 1/16. dy/dx = y örneğinde RK4 hatası 2,1×10⁻⁶'dan 1,4×10⁻⁷'ye iner. {{neden: Adım oranının dördüncü kuvvetini al ¦ }}

? coktan
İkinci mertebe Runge–Kutta ailesinde a₂ = 1 seçildiğinde (a₁ = 0, p₁ = q₁₁ = 1/2) hangi yöntem elde edilir?
- Heun
* Orta nokta yöntemi
- Ralston
- Euler
- RK4
> yᵢ₊₁ = yᵢ + f(xᵢ + h/2, yᵢ + k₁h/2)h; Heun a₂ = 1/2, Ralston a₂ = 2/3 seçimidir. {{neden: Verilen parametreleri genel ikinci mertebe RK formülüne yerleştir ¦ }}

? dy
RK4 yöntemi her adımda fonksiyonu dört kez hesaplar, buna rağmen aynı doğruluğa ulaşmak için toplam işlem genellikle Euler'den çok daha azdır.
= doğru
> Euler'de 10⁻⁶ doğruluk için adım sayısı çok büyük olur; RK4'ün O(h⁴) hatası büyük adımlara izin verir.

? dy
Bir denklem sistemine RK4 uygulanırken önce birinci denklemin dört k değeri tamamen hesaplanır, sonra ikinci denkleme geçilir.
= yanlış
> k'ler tüm değişkenlerin ara değerlerine bağlıdır; önce tüm denklemler için k₁, sonra tüm denklemler için k₂ … hesaplanmalıdır.

? klasik
dy/dx = y, y(0) = 1 için RK4 ile h = 0,1 kullanarak bir adım atınız (7 ondalık) ve e^0,1 = 1,1051709 ile karşılaştırınız.
= k₁ = 1; k₂ = f(0,05; 1,05) = 1,05; k₃ = f(0,05; 1,0525) = 1,0525; k₄ = f(0,1; 1,10525) = 1,10525.
= y₁ = 1 + (0,1/6)(1 + 2,1 + 2,105 + 1,10525) = 1 + (0,1/6)(6,31025) = **1,1051708**. Hata yaklaşık 8×10⁻⁸. Puanlama: k'ler 3, sonuç 1, karşılaştırma 1. {{neden: Başlangıç noktasındaki eğimi bul ¦ k₁ ile orta noktadaki ilk eğimi bul ¦ k₂ ile orta noktadaki ikinci eğimi bul ¦ k₃ ile adım sonundaki eğimi bul ¦ Dört eğimin ağırlıklı ortalamasıyla RK4 güncellemesini yap}}
> Aynı adımla Euler 1,1 (hata 5×10⁻³) verir.

? klasik
dy/dx = x + y, y(0) = 1 için Heun yöntemiyle h = 0,1 alarak y(0,2)'yi hesaplayınız (5 ondalık) ve gerçek değer 1,242806 ile karşılaştırınız.
= Adım 1: k₁ = 1; y⁰ = 1,1; k₂ = 1,2 ⇒ y₁ = 1,11.
= Adım 2: k₁ = 0,1 + 1,11 = 1,21; y⁰ = 1,231; k₂ = 0,2 + 1,231 = 1,431 ⇒ y₂ = 1,11 + 0,1·(1,21 + 1,431)/2 = **1,24205**.
= Hata 0,00076 (%0,06); Euler %1,84 hata vermişti. Puanlama: her adım 2, karşılaştırma 1. {{neden: İlk adımın başlangıç eğimini bul ¦ Euler yöntemiyle ilk adım tahminini bul ¦ Tahmin noktasındaki eğimi bul ¦ İki eğimin ortalamasıyla ilk adımı düzelt ¦ İkinci adımın başlangıç eğimini bul ¦ Euler yöntemiyle ikinci adım tahminini bul ¦ İkinci tahmin noktasındaki eğimi bul ¦ İki eğimin ortalamasıyla ikinci adımı düzelt}}
> Heun ikinci mertebedir; hata Euler'e göre belirgin biçimde küçüktür.

? klasik
dy/dx = −2x³ + 12x² − 20x + 8,5, y(0) = 1 için h = 0,5 ile Heun ve orta nokta yöntemlerinden birer adım atınız; gerçek y(0,5) = 3,21875 ile karşılaştırınız.
= Heun: k₁ = f(0) = 8,5; k₂ = f(0,5) = 1,25 (f yalnızca x'e bağlı); y = 1 + (8,5 + 1,25)/2·0,5 = **3,4375** (%6,8).
= Orta nokta: f(0,25) = −0,03125 + 0,75 − 5 + 8,5 = 4,21875; y = 1 + 4,21875·0,5 = **3,109375** (%3,4). Puanlama: her yöntem 2, karşılaştırma 1. {{neden: Başlangıç noktasındaki eğimi bul ¦ Bitiş noktasındaki eğimi doğrudan x ile bul ¦ İki eğimin ortalamasıyla Heun sonucunu ve hatasını bul ¦ Aralığın orta noktasındaki eğimi bul ¦ Orta nokta eğimiyle adımı at ve hatayı bul}}
> f yalnızca x'e bağlı olduğunda Heun yamuk, orta nokta ise orta nokta integral kuralıdır.

? klasik
dy/dx = −2y, y(0) = 1 denklemini Euler ile h = 0,5, h = 1 ve h = 1,2 için üç adım çözünüz. Sonuçları gerçek çözüm e^(−2x) ile karşılaştırıp kararlılığı yorumlayınız.
= Çarpan (1 − 2h). h = 0,5: 0 ⇒ 1, 0, 0, 0. h = 1: −1 ⇒ 1, −1, 1, −1. h = 1,2: −1,4 ⇒ 1, −1,4; 1,96; −2,744.
= Gerçek çözüm monoton sönümlenir. h = 0,5 kararlı ama kaba; h = 1 kararlılık sınırında (salınım sönmez); h = 1,2 kararsız (büyüyerek salınır). Kararlılık koşulu h < 2/λ = 1. Puanlama: hesaplar 3, yorum 2. {{neden: İlk adım boyu için Euler büyüme çarpanını bul ¦ İlk diziyi üret ve ikinci adımın çarpanını bul ¦ İkinci diziyi üret ve üçüncü adımın çarpanını bul ¦ Üçüncü çarpanı ardışık uygulayarak diziyi üret ¦  ¦  ¦  ¦ }}
> Kararsızlık kesme hatasından farklıdır: adım küçültülmeden giderilemez.

? klasik
İki adımlı Adams–Bashforth yöntemiyle dy/dx = y, y(0) = 1 için y(0,2)'yi hesaplayınız (h = 0,1; y₁ = 1,105171 RK4'ten alınmıştır; 6 ondalık).
= yᵢ₊₁ = yᵢ + (h/2)[3fᵢ − fᵢ₋₁] ⇒ y₂ = 1,105171 + 0,05(3·1,105171 − 1) = 1,105171 + 0,05·2,315513 = **1,220947**.
= Gerçek e^0,2 = 1,221403; hata 4,6×10⁻⁴. Puanlama: formül 2, hesap 2, karşılaştırma 1. {{neden: İki adımlı Adams–Bashforth formülünü yaz ¦ Önceki iki noktanın değerlerini formüle yerleştir ¦ Gerçek değerle farkı alarak mutlak hatayı bul}}
> Her adımda yalnızca bir yeni f hesabı yapılır; maliyet açısından verimlidir.

? klasik
dy/dx = xy, y(0) = 1 için Euler ve Heun yöntemleriyle h = 0,5 alarak y(1)'i hesaplayınız (6 ondalık); gerçek çözüm e^(x²/2) ile karşılaştırınız (e^0,5 = 1,648721).
= Euler: y(0,5) = 1 + 0·1·0,5 = 1; y(1) = 1 + 0,5·1·0,5 = **1,25** (%24,2).
= Heun: Adım 1: k₁ = 0, y⁰ = 1, k₂ = 0,5 ⇒ y = 1,125. Adım 2: k₁ = 0,5625, y⁰ = 1,40625, k₂ = 1,40625 ⇒ y = 1,125 + 0,25·(0,5625 + 1,40625) = **1,617188** (%1,9). Puanlama: Euler 2, Heun 2, karşılaştırma 1. {{neden: Başlangıç eğimiyle ilk Euler adımını at ¦ Yeni eğimle ikinci Euler adımını at ve hatayı bul ¦ İlk adımda başlangıç eğimi, tahmin ve bitiş eğimini bul ¦ İki eğimin ortalamasıyla ilk Heun adımını düzelt ¦ İkinci adımda başlangıç eğimi, tahmin ve bitiş eğimini bul ¦ İki eğimin ortalamasıyla ikinci Heun adımını düzelt}}
> Başlangıçta eğim sıfır olduğu için Euler ilk adımda hiç ilerlemez.

? klasik
Ralston yönteminde a₂ = 2/3 seçilmiştir. İkinci mertebe RK koşulları (a₁ + a₂ = 1, a₂p₁ = 1/2, a₂q₁₁ = 1/2) yardımıyla diğer parametreleri bulup yöntemin formülünü yazınız.
= a₁ = 1 − 2/3 = 1/3; p₁ = q₁₁ = (1/2)/(2/3) = 3/4.
= Formül: k₁ = f(xᵢ, yᵢ); k₂ = f(xᵢ + 3h/4, yᵢ + 3k₁h/4); yᵢ₊₁ = yᵢ + (k₁/3 + 2k₂/3)h. Puanlama: parametreler 3, formül 2. {{neden: Toplam koşulundan a₁ parametresini çek ¦ Diğer iki koşuldan p₁ ve q₁₁ parametrelerini çek ¦ Başlangıç eğimi ifadesini yaz ¦ Bulunan parametrelerle ikinci eğim ifadesini yaz ¦ Ağırlıkları yerine koyarak Ralston güncellemesini yaz}}
> Ralston seçimi, ikinci mertebe RK yöntemleri arasında kesme hatası sınırını en küçük yapandır.

## zor

? coktan
dy/dt = 4e^(0,8t) − 0,5y, y(0) = 2 için RK4 ile h = 1 adımında k₁ = 3, k₂ = 4,217299, k₃ = 3,912974, k₄ = 5,945677 bulunmuştur. y(1) kaçtır? (4 ondalık)
- 6,7011
* 6,2010
- 6,1946
- 6,2690
- 4,5126
> y₁ = 2 + (1/6)(3 + 8,434598 + 7,825948 + 5,945677) = 2 + 25,206223/6 = 6,2010. 6,2690 dört eğimin eşit ağırlıklı ortalaması, 6,1946 gerçek değerdir. {{neden: Verilen eğimleri RK4 ağırlıklı ortalama formülüne yerleştir}}

? coktan
dy/dx = y için RK4 ile h = 0,5 kullanılarak iki adımda y(1) = 2,717346 bulunmuştur. Aynı problemde h = 0,25 kullanılırsa hatanın yaklaşık ne olması beklenir? (gerçek e = 2,718282)
- 4,7×10⁻⁴
- 2,3×10⁻⁴
* 5,9×10⁻⁵
- 9,4×10⁻⁴
- 1,5×10⁻⁵
> h = 0,5'te hata 9,36×10⁻⁴; O(h⁴) için 16'ya bölünür ⇒ yaklaşık 5,9×10⁻⁵. {{neden: Gerçek değerle farkı al ve adım yarılanınca hata oranını belirle ¦ İlk hatayı hata oranına böl}}

? coktan
dy/dx = −50(y − cos x) gibi hızlı sönümlenen bileşen içeren bir denklem açık Euler ile çözülürken adım h = 0,05 seçilmiştir. Ne beklenir?
- Kararlı ve doğru çözüm
* Kararsız, büyüyerek salınan çözüm
- Tam çözüm
- Yalnızca ilk adımda hata
- Yavaş ama kararlı yakınsama
> λ = 50 için kararlılık sınırı h < 2/50 = 0,04; h = 0,05 bu sınırı aşar (çarpan 1 − 2,5 = −1,5). Bu tür katı denklemlerde kapalı yöntemler tercih edilir. {{neden: Açık Euler kararlılık koşulunu verilen katsayıya uygula ¦ }}

? coktan
Bir sistemde y₁′ = y₂, y₂′ = −y₁, y₁(0) = 0, y₂(0) = 1. Heun yöntemiyle h = 0,1 tek adımda (y₁, y₂) kaç bulunur?
- (0,1; 1)
* (0,1; 0,995)
- (0,0998; 0,995)
- (0,1; 0,99)
- (0,105; 1)
> k₁ = (1, 0); tahmin (0,1; 1); k₂ = (1; −0,1). y₁ = 0 + 0,1·(1 + 1)/2 = 0,1; y₂ = 1 + 0,1·(0 − 0,1)/2 = 0,995. (0,1; 1) Euler sonucudur. {{neden: Sistem için başlangıç eğimi, Euler tahmini ve bitiş eğimini bul ¦ İki eğimin ortalamasıyla y₁ bileşenini güncelle ¦ İki eğimin ortalamasıyla y₂ bileşenini güncelle}}

? coktan
p. mertebe bir yöntemle h ve h/2 adımlarıyla y(h) ve y(h/2) bulunmuştur. Richardson fikriyle y(h/2)'nin hatası için tahmin hangisidir?
- y(h/2) − y(h)
* [y(h/2) − y(h)]/(2ᵖ − 1)
- [y(h/2) − y(h)]/2ᵖ
- 2ᵖ[y(h/2) − y(h)]
- [y(h) − y(h/2)]/(2ᵖ + 1)
> Hata ≈ Chᵖ varsayımıyla iki denklem çözülünce y − y(h/2) ≈ [y(h/2) − y(h)]/(2ᵖ − 1) elde edilir.

? dy
Heun ve orta nokta yöntemlerinin global hata mertebeleri aynıdır, ancak belirli bir problem için verdikleri sonuçlar farklı olabilir.
= doğru
> İkisi de ikinci mertebedir (O(h²)); hata sabitleri farklıdır. Polinom örneğinde y(0,5) için 3,4375 ve 3,109375 bulunur.

? dy
Euler yönteminde adım küçültüldükçe yuvarlama hatası hiç önem kazanmaz, çünkü her adımda yalnızca bir toplama yapılır.
= yanlış
> Adım sayısı 1/h ile arttığı için birikimli yuvarlama hatası büyür; çok küçük h'de toplam hata yeniden artabilir.

? klasik
dy/dt = 4e^(0,8t) − 0,5y, y(0) = 2 problemi için RK4 ile h = 1 alarak y(1)'i hesaplayınız (6 ondalık). Tüm k değerlerini gösteriniz. Gerçek değer 6,194631.
= k₁ = f(0, 2) = 4 − 1 = 3.
= k₂ = f(0,5; 2 + 0,5·3 = 3,5) = 4e^0,4 − 1,75 = 5,967299 − 1,75 = 4,217299.
= k₃ = f(0,5; 2 + 0,5·4,217299 = 4,108649) = 5,967299 − 2,054325 = 3,912974.
= k₄ = f(1; 2 + 3,912974 = 5,912974) = 8,902164 − 2,956487 = 5,945677.
= y₁ = 2 + (3 + 2·4,217299 + 2·3,912974 + 5,945677)/6 = **6,201037**; hata %0,10. Puanlama: her k 1, sonuç 1. {{neden: Başlangıç noktasındaki eğimi bul ¦ k₁ ile orta noktadaki ilk eğimi bul ¦ k₂ ile orta noktadaki ikinci eğimi bul ¦ k₃ ile adım sonundaki eğimi bul ¦ Dört eğimin ağırlıklı ortalamasıyla RK4 sonucunu ve hatasını bul}}
> Aynı adımla Euler %19,3, Heun %8,2 hata vermişti.

? klasik
dy/dx = xy, y(0) = 1 için RK4 ile h = 0,5 alarak y(0,5)'i hesaplayınız (7 ondalık). Gerçek e^0,125 = 1,1331485.
= k₁ = f(0, 1) = 0.
= k₂ = f(0,25; 1 + 0) = 0,25.
= k₃ = f(0,25; 1 + 0,25·0,25 = 1,0625) = 0,265625.
= k₄ = f(0,5; 1 + 0,5·0,265625 = 1,1328125) = 0,5664063.
= y₁ = 1 + (0,5/6)(0 + 0,5 + 0,53125 + 0,5664063) = 1 + (0,5/6)(1,5976563) = **1,1331380**; hata 1,0×10⁻⁵. Puanlama: k'ler 3, sonuç 1, hata 1. {{neden: Başlangıç noktasındaki eğimi bul ¦ k₁ ile orta noktadaki ilk eğimi bul ¦ k₂ ile orta noktadaki ikinci eğimi bul ¦ k₃ ile adım sonundaki eğimi bul ¦ Dört eğimin ağırlıklı ortalamasıyla RK4 sonucunu ve hatasını bul}}
> Heun aynı adımda 1,125 (hata 8×10⁻³) vermiştir.

? klasik
dy/dx = x + y, y(0) = 1 için RK4 ile h = 0,2 kullanarak tek adımda y(0,2)'yi bulunuz (6 ondalık) ve h = 0,1 ile iki adımlık Heun sonucu (1,24205) ile karşılaştırınız. Gerçek 1,242806.
= k₁ = 0 + 1 = 1; k₂ = f(0,1; 1,1) = 1,2; k₃ = f(0,1; 1,12) = 1,22; k₄ = f(0,2; 1,244) = 1,444.
= y = 1 + (0,2/6)(1 + 2,4 + 2,44 + 1,444) = 1 + (0,2/6)(7,284) = **1,242800**; hata 5,5×10⁻⁶.
= Heun iki adımda 4 f hesabıyla 7,6×10⁻⁴ hata verirken RK4 aynı sayıda f hesabıyla yaklaşık 140 kat daha doğrudur. Puanlama: k'ler 2, sonuç 1, karşılaştırma 2. {{neden: Başlangıç noktasındaki eğimi bul ¦ k₁ ile orta noktadaki ilk eğimi bul ¦ k₂ ile orta noktadaki ikinci eğimi bul ¦ k₃ ile adım sonundaki eğimi bul ¦ Dört eğimin ağırlıklı ortalamasıyla RK4 sonucunu ve hatasını bul}}
> Eşit hesap maliyetinde yüksek mertebeli yöntem avantajlıdır.

? klasik
Hava dirençli düşüş dv/dt = 9,81 − (0,25/68,1)v², v(0) = 0. Euler ile h = 2 s alarak v(2) ve v(4)'ü hesaplayınız (2 ondalık). Analitik değerler 18,73 ve 33,11 m/s'dir; hatanın işaretini açıklayınız.
= c/m = 0,003671. v(2) = 0 + 9,81·2 = **19,62**.
= v(4) = 19,62 + (9,81 − 0,003671·384,94)·2 = 19,62 + (9,81 − 1,4132)·2 = **36,41**.
= Euler hızı fazla tahmin eder: ivme hız arttıkça azalır, ancak Euler aralık boyunca başlangıçtaki (en büyük) ivmeyi kullanır. Puanlama: adımlar 3, yorum 2. {{neden: Hava direnci katsayısını kütleye böl ¦ Başlangıç ivmesiyle ilk Euler adımını at ¦ Yeni hızdaki ivmeyle ikinci Euler adımını at}}
> Hata %4,8'den %10,0'a çıkmıştır; adım küçültülmeli ya da Heun/RK4 kullanılmalıdır.

? klasik
y″ + 3y′ + 2y = 0, y(0) = 1, y′(0) = 0 denklemini sisteme dönüştürüp Euler ile h = 0,1 alarak y(0,2) ve y′(0,2)'yi hesaplayınız (4 ondalık). Gerçek çözüm y = 2e^(−x) − e^(−2x).
= y₁ = y, y₂ = y′: y₁′ = y₂, y₂′ = −2y₁ − 3y₂; y₁(0) = 1, y₂(0) = 0.
= x = 0,1: y₁ = 1 + 0,1·0 = 1; y₂ = 0 + 0,1·(−2) = −0,2.
= x = 0,2: y₁ = 1 + 0,1·(−0,2) = **0,98**; y₂ = −0,2 + 0,1·(−2 + 0,6) = **−0,34**.
= Gerçek: y(0,2) = 2e^(−0,2) − e^(−0,4) = 1,6375 − 0,6703 = 0,9671; y′(0,2) = −2e^(−0,2) + 2e^(−0,4) = −0,2968. Puanlama: dönüşüm 1, adımlar 3, karşılaştırma 1. {{neden: İkinci mertebe denklemi birinci mertebe sisteme dönüştür ¦ Başlangıç koşullarını yeni değişkenlerle yaz ¦ İlk Euler adımında y₁ değerini güncelle ¦ İlk Euler adımında y₂ değerini güncelle ¦ İkinci Euler adımında y₁ değerini güncelle ¦ İkinci Euler adımında y₂ değerini güncelle ¦ Analitik çözümü son noktada değerlendir ¦ Analitik çözümün türevini son noktada değerlendir}}
> Euler ilk adımda y'yi hiç değiştirmez, çünkü başlangıç eğimi sıfırdır.

? klasik
Bir öğrenci dy/dx = y, y(0) = 1 için Euler yöntemiyle h = 0,1 ve h = 0,05 kullanarak y(1) için 2,593742 ve 2,653298 buluyor. (a) Hata oranından mertebeyi doğrulayınız. (b) Richardson ile iyileştirilmiş tahmini bulunuz (6 ondalık).
= (a) Hatalar: 0,124540 ve 0,064984; oran 1,92 ≈ 2 ⇒ birinci mertebe.
= (b) p = 1: y ≈ y(h/2) + [y(h/2) − y(h)]/(2 − 1) = 2·2,653298 − 2,593742 = **2,712854**. Hata 0,005428; yaklaşık 12 kat iyileşme. Puanlama: (a) 2, (b) 3. {{neden: Gerçek değerle farkları al ve hata oranını bul ¦ Adım yarılanınca hata da yarılandığından mertebeyi belirle ¦ Birinci mertebe için Richardson ekstrapolasyonu uygula}}
> Richardson ile birinci mertebe yöntemden ikinci mertebe doğruluk elde edilir.

? klasik
RK4 ağırlıklarının (1, 2, 2, 1)/6 ile Simpson 1/3 kuralı arasındaki ilişkiyi, f yalnızca x'e bağlıyken (dy/dx = f(x)) göstererek açıklayınız.
= f yalnızca x'e bağlıysa k₁ = f(xᵢ), k₂ = k₃ = f(xᵢ + h/2), k₄ = f(xᵢ + h).
= yᵢ₊₁ − yᵢ = (h/6)[f(xᵢ) + 4f(xᵢ + h/2) + f(xᵢ + h)]; bu, [xᵢ, xᵢ + h] aralığında yarım adımla (h/2) uygulanan Simpson 1/3 kuralıdır: ((h/2)/3)[f₀ + 4f₁ + f₂].
= Benzer şekilde Heun yamuk kuralına, orta nokta yöntemi orta nokta kuralına indirgenir. Puanlama: k'lerin sadeleşmesi 2, Simpson eşitliği 2, genelleme 1. {{neden: Eğimlerdeki y bağımlılığını kaldırarak orta nokta eğimlerini eşitle ¦ Sadeleşen eğimleri RK4 güncelleme formülüne yerleştir}}
> ADD çözümü, integrand y'ye de bağlı olduğunda sayısal integralin genellemesi olarak görülebilir.

? klasik
dy/dx = x + y, y(0) = 1 için Euler, Heun ve RK4 yöntemlerini maliyet ve doğruluk açısından karşılaştırınız: x = 0,2'ye h = 0,1 ile Euler (1,22), h = 0,1 ile Heun (1,24205) ve h = 0,2 ile RK4 (1,242800). Gerçek 1,242806.
= Euler: 2 f hesabı, hata 2,3×10⁻². Heun: 4 f hesabı, hata 7,6×10⁻⁴. RK4: 4 f hesabı, hata 5,5×10⁻⁶.
= Aynı maliyetteki Heun'a göre RK4 yaklaşık 140 kat daha doğrudur. Euler'le RK4 doğruluğuna ulaşmak için (hata ∝ h) adımın yaklaşık 4000 kat küçültülmesi gerekirdi. Puanlama: hatalar 3, yorum 2.
> Genel amaçlı çözücülerin RK4 ya da benzeri yüksek mertebeli yöntemlere dayanmasının nedeni budur.
