# 9. Hafta: Kısmi Türevler ve Zincir Kuralı

## kolay

? coktan
f(x, y) = x³y² − 4xy + y³ için f_x nedir?
* 3x²y² − 4y
- 2x³y − 4x + 3y²
- 3x²y² − 4x
- 6xy²
- 3x² − 4
> y sabit tutulur.

? coktan
f(x, y) = e^(xy) için f_y nedir?
- y e^(xy)
* x e^(xy)
- e^(xy)
- xy e^(xy)
- e^x
> Zincir kuralı: (xy)'nin y'ye göre türevi x.

? coktan
Clairaut teoremine göre, karışık kısmi türevler sürekli ise hangisi doğrudur?
- f_xx = f_yy
* f_xy = f_yx
- f_x = f_y
- f_xy = 0
- f_xx + f_yy = 0
> Türev alma sırası önemli değildir.

? coktan
z = x² + y² yüzeyinin (1, 2, 5) noktasındaki teğet düzleminin denklemi nedir?
- z = 2x + 4y
* z = 2x + 4y − 5
- z = x + 2y + 5
- z − 5 = x + 2y
- z = 2x + 4y + 5
> z − 5 = 2(x − 1) + 4(y − 2).

? coktan
z = f(x, y), x = x(t), y = y(t) için dz/dt hangisidir?
- f_x + f_y
* f_x dx/dt + f_y dy/dt
- f_x dy/dt + f_y dx/dt
- (f_x)(f_y) dx/dt
- f_xy dt
> Çok değişkenli zincir kuralı.

? dy
z = f(x, y) fonksiyonu için f_x(a, b), y = b düzlemiyle kesit eğrisinin (a, b)'deki eğimidir.
= doğru
> y sabit tutulduğunda yalnızca x değişir.

? klasik
f(x, y) = x³y² − 4xy + y³ fonksiyonunun birinci ve ikinci mertebeden tüm kısmi türevlerini bulunuz; f_xy = f_yx olduğunu doğrulayınız.
= f_x = 3x²y² − 4y; f_y = 2x³y − 4x + 3y². f_xx = 6xy²; f_yy = 2x³ + 6y; f_xy = ∂(3x²y² − 4y)/∂y = 6x²y − 4; f_yx = ∂(2x³y − 4x + 3y²)/∂x = 6x²y − 4 ⇒ eşit ✓. Puanlama: birinci türevler 3, f_xx ve f_yy 3, karışık türevler 4.
> Polinomlarda karışık türevler her zaman eşittir (Clairaut).

? klasik
g(x, y) = e^(xy) sin y ve h(x, y) = ln(x² + y²) fonksiyonlarının birinci mertebeden kısmi türevlerini bulunuz.
= g_x = y e^(xy) sin y; g_y = x e^(xy) sin y + e^(xy) cos y = e^(xy)(x sin y + cos y). h_x = 2x/(x² + y²); h_y = 2y/(x² + y²). Puanlama: g 5, h 5.
> g_y için çarpım kuralı gerekir: hem e^(xy) hem sin y, y'ye bağlıdır.

? klasik
z = x² + y² yüzeyinin (1, 2, 5) noktasındaki teğet düzleminin denklemini bulunuz. Bu düzlemi kullanarak (1,1; 1,9) noktasındaki z değerini yaklaşık hesaplayınız ve gerçek değerle karşılaştırınız.
= z_x = 2x = 2, z_y = 2y = 4 ⇒ z − 5 = 2(x − 1) + 4(y − 2) ⇒ z = 2x + 4y − 5. Yaklaşık: z ≈ 2(1,1) + 4(1,9) − 5 = 2,2 + 7,6 − 5 = 4,8. Gerçek: 1,21 + 3,61 = 4,82; hata 0,02. Puanlama: türevler 2, düzlem 4, yaklaşık değer 2, karşılaştırma 2.
> Teğet düzlem, noktaya yakın yerlerde yüzeyin en iyi doğrusal yaklaşımıdır.

? klasik
f(x, y) = √(x² + y²) fonksiyonunun (3, 4) noktasındaki doğrusal yaklaşımını bulunuz ve √(3,02² + 3,97²) değerini yaklaşık hesaplayınız.
= f(3, 4) = 5; f_x = x/√(x² + y²) = 3/5; f_y = y/√(x² + y²) = 4/5. L(x, y) = 5 + (3/5)(x − 3) + (4/5)(y − 4). L(3,02; 3,97) = 5 + 0,6 · 0,02 + 0,8 · (−0,03) = 5 + 0,012 − 0,024 = 4,988 (gerçek ≈ 4,98812). Puanlama: türevler 4, L 3, hesap 3.
> Hesap makinesi olmadan kök değerlerini tahmin etmenin pratik yoludur.

? klasik
z = x²y, x = cos t, y = sin t için dz/dt'yi zincir kuralıyla bulunuz. Sonucu z'yi t cinsinden yazıp doğrudan türev alarak doğrulayınız ve t = π/4'teki değerini hesaplayınız.
= Zincir: dz/dt = z_x x' + z_y y' = 2xy(−sin t) + x²(cos t) = −2 cos t sin²t + cos³t = cos t(cos²t − 2 sin²t) = cos t(1 − 3 sin²t). Doğrudan: z = cos²t sin t ⇒ z' = −2 cos t sin t · sin t + cos²t cos t = aynı sonuç ✓. t = π/4: (√2/2)(1 − 3/2) = −√2/4. Puanlama: zincir kuralı 5, doğrulama 3, sayısal değer 2.
> İki yol aynı sonucu verir; zincir kuralı z'nin açık ifadesi karmaşık olduğunda zamandan kazandırır.

? klasik
x²y + y³ = 10 eğrisi için kapalı türev formülü dy/dx = −F_x/F_y'yi kullanarak (1, 2) noktasındaki eğimi bulunuz ve teğet doğrusunun denklemini yazınız.
= F(x, y) = x²y + y³ − 10. Nokta kontrolü: 2 + 8 − 10 = 0 ✓. F_x = 2xy = 4; F_y = x² + 3y² = 13. dy/dx = −4/13. Teğet: y − 2 = −(4/13)(x − 1). Puanlama: kontrol 1, kısmi türevler 4, eğim 3, teğet 2.
> Tek değişkenli kapalı türevle (her iki tarafın x'e göre türevi) aynı sonuç elde edilir.

? klasik
u(x, y) = eˣ sin y ve v(x, y) = ln(x² + y²) fonksiyonlarının Laplace denklemini (u_xx + u_yy = 0) sağladığını gösteriniz.
= u: u_xx = eˣ sin y, u_yy = −eˣ sin y ⇒ toplam 0 ✓. v: v_x = 2x/(x² + y²) ⇒ v_xx = [2(x² + y²) − 2x · 2x]/(x² + y²)² = 2(y² − x²)/(x² + y²)². Benzer şekilde v_yy = 2(x² − y²)/(x² + y²)² ⇒ toplam 0 ✓ ((x, y) ≠ (0, 0)). Puanlama: u 4, v 6.
> Laplace denklemini sağlayan fonksiyonlara harmonik denir; durağan sıcaklık ve elektrik potansiyeli bu denklemi sağlar.

## orta

? coktan
f(x, y) = x² + 3xy − y² fonksiyonunun (1, 2)'deki doğrusal yaklaşımıyla f(1,05; 1,9) yaklaşık kaçtır?
- 3,0
- 3,3
* 3,5
- 3,7
- 4,0
> 3 + 8(0,05) + (−1)(−0,1) = 3,5.

? coktan
x³ + y³ + z³ + 6xyz = 1 yüzeyi için ∂z/∂x nedir?
* −(x² + 2yz)/(z² + 2xy)
- −(y² + 2xz)/(z² + 2xy)
- (x² + 2yz)/(z² + 2xy)
- −(z² + 2xy)/(x² + 2yz)
- −3x²/(3z²)
> −F_x/F_z, ortak çarpan 3 sadeleşir.

? coktan
Silindirin hacmi V = πr²h; r = 10 ve h = 25 cm iken r ve h'nin her biri 0,1 cm artarsa tam diferansiyele göre hacimdeki yaklaşık artış nedir?
- 10π
- 50π
* 60π
- 100π
- 25π
> dV = 2πrh dr + πr² dh = 50π + 10π.

? coktan
u = sin(x − ct) fonksiyonu hangi denklemi sağlar?
- u_t = c u_xx
* u_tt = c² u_xx
- u_xx + u_tt = 0
- u_t = −u_x
- u_tt = −c² u_xx
> Dalga denklemi.

? coktan
z = eˣ sin y, x = st², y = s²t için (s, t) = (1, 2)'de ∂z/∂s nedir?
- 4e⁴ sin 2
* 4e⁴(sin 2 + cos 2)
- e⁴(sin 2 + cos 2)
- 4e⁴ cos 2
- 2e⁴(sin 2 + 2cos 2)
> z_x · t² + z_y · 2st.

? dy
f_x ve f_y'nin bir noktada var olması, f'nin o noktada sürekli olduğunu garanti eder.
= yanlış
> xy/(x² + y²), f(0, 0) = 0 için f_x(0, 0) = f_y(0, 0) = 0 ama f süreksizdir.

? klasik
z = eˣ sin y, x = st², y = s²t için ∂z/∂s ve ∂z/∂t'yi zincir kuralıyla bulunuz; ağaç diyagramını tarif ediniz. (s, t) = (1, 2)'deki ∂z/∂s değerini hesaplayınız.
= Ağaç: z → x, y; x → s, t; y → s, t. ∂z/∂s = z_x x_s + z_y y_s = eˣ sin y · t² + eˣ cos y · 2st. ∂z/∂t = eˣ sin y · 2st + eˣ cos y · s². (1, 2): x = 4, y = 2 ⇒ ∂z/∂s = e⁴ sin 2 · 4 + e⁴ cos 2 · 4 = 4e⁴(sin 2 + cos 2) ≈ 4 · 54,6 · (0,909 − 0,416) ≈ 107,7. Puanlama: ağaç 2, iki türev 3 + 3, sayısal 2.
> Ağaçtaki her yol (z → x → s gibi) bir çarpım terimi verir.

? klasik
x³ + y³ + z³ + 6xyz = 1 denklemi z'yi x ve y'nin kapalı fonksiyonu olarak tanımlamaktadır. ∂z/∂x ve ∂z/∂y'yi bulunuz.
= F = x³ + y³ + z³ + 6xyz − 1. F_x = 3x² + 6yz, F_y = 3y² + 6xz, F_z = 3z² + 6xy. ∂z/∂x = −F_x/F_z = −(x² + 2yz)/(z² + 2xy); ∂z/∂y = −F_y/F_z = −(y² + 2xz)/(z² + 2xy) (z² + 2xy ≠ 0). Puanlama: kısmi türevler 4, iki formül 3 + 3.
> Formül, F(x, y, z(x, y)) = 0'ın x'e göre türevinden gelir: F_x + F_z z_x = 0.

? klasik
Bir silindirin yarıçapı r = 10 cm, yüksekliği h = 25 cm olarak ölçülmüştür; her ölçümde en fazla 0,1 cm hata vardır. Hacimdeki en büyük hatayı tam diferansiyelle tahmin ediniz. Bağıl hatayı hesaplayınız ve gerçek değişimle karşılaştırınız.
= V = πr²h = 2500π. dV = 2πrh dr + πr² dh = 2π · 10 · 25 · 0,1 + π · 100 · 0,1 = 50π + 10π = 60π ≈ 188,5 cm³. Bağıl: dV/V = 2(dr/r) + dh/h = 2(0,01) + 0,004 = 0,024 = %2,4. Gerçek ΔV = π(10,1² · 25,1 − 2500) ≈ 189,9 cm³ (yakın). Puanlama: dV 5, bağıl hata 3, karşılaştırma 2.
> Yarıçaptaki hata kare nedeniyle iki kat etki eder; yarıçap daha dikkatli ölçülmelidir.

? klasik
İdeal gaz için P = nRT/V'dir. Sıcaklık %1 artarken hacim %2 azalırsa basınçtaki yaklaşık yüzde değişimi logaritmik diferansiyelle bulunuz.
= ln P = ln(nR) + ln T − ln V ⇒ dP/P = dT/T − dV/V = 0,01 − (−0,02) = 0,03 ⇒ basınç yaklaşık %3 artar. Puanlama: logaritmik türev 5, hesap 3, yorum 2.
> Çarpım ve bölüm biçimindeki formüllerde bağıl hatalar logaritmayla kolayca toplanır.

? klasik
Bir levhadaki sıcaklık T(x, y) = x²y + 3y² ile verilmektedir. Bir böcek x = 2 + t, y = 1 − t yolu boyunca ilerlemektedir. t = 0 anında böceğin hissettiği sıcaklığın değişim hızını zincir kuralıyla bulunuz.
= t = 0'da (2, 1). T_x = 2xy = 4, T_y = x² + 6y = 4 + 6 = 10. dx/dt = 1, dy/dt = −1 ⇒ dT/dt = 4 · 1 + 10 · (−1) = −6 (°/birim zaman); böcek soğuyan bir yöne ilerlemektedir. Puanlama: türevler 4, zincir 4, yorum 2.
> Bu değer, gelecek haftanın konusu olan yönlü türevle doğrudan ilişkilidir.

? klasik
f(x, y) = x³ + xy² fonksiyonunun 3. dereceden homojen olduğunu gösteriniz ve Euler teoremini (x f_x + y f_y = n f) doğrulayınız.
= f(tx, ty) = t³x³ + tx · t²y² = t³(x³ + xy²) = t³ f ⇒ n = 3. f_x = 3x² + y², f_y = 2xy. x f_x + y f_y = 3x³ + xy² + 2xy² = 3x³ + 3xy² = 3f ✓. Puanlama: homojenlik 4, türevler 3, doğrulama 3.
> Euler teoremi ekonomide (ölçeğe göre getiri) ve termodinamikte kullanılır.

## zor

? coktan
xy + e^(xz) + z² = 2 yüzeyi üzerindeki (0, 1, 1) noktasında ∂z/∂x nedir?
- 1
* −1
- 0
- 2
- −2
> F_x = y + z e^(xz) = 2, F_z = x e^(xz) + 2z = 2.

? coktan
w = √(x² + y² + z²) için w_xx + w_yy + w_zz nedir?
- 0
- 1/w
* 2/w
- 3/w
- w
> Her terim (w² − x²)/w³; toplam 2w²/w³.

? coktan
f(x, y) = xy/(x² + y²), f(0, 0) = 0 için f_x(0, 0) nedir?
* 0
- 1
- 1/2
- Yoktur
- ∞
> f(h, 0) = 0 ⇒ türev 0.

? coktan
z = f(x, y), x = r cos θ, y = r sin θ için ∂z/∂θ hangisidir?
- f_x cos θ + f_y sin θ
* −f_x r sin θ + f_y r cos θ
- f_x r cos θ + f_y r sin θ
- −f_x sin θ + f_y cos θ
- r(f_x + f_y)
> x_θ = −r sin θ, y_θ = r cos θ.

? coktan
u = e^(−kt) sin(ax) fonksiyonunun u_t = u_xx ısı denklemini sağlaması için k ile a arasındaki ilişki nedir?
- k = a
* k = a²
- k = −a²
- k = 2a
- k = 1/a
> u_t = −k u, u_xx = −a² u.

? dy
f_x ve f_y bir noktanın komşuluğunda sürekli ise f o noktada türevlenebilirdir.
= doğru
> Türevlenebilirlik için yeterli koşuldur.

? klasik
f(x, y) = xy/(x² + y²), f(0, 0) = 0 fonksiyonunun f_x(0, 0) ve f_y(0, 0) kısmi türevlerini tanımdan hesaplayınız. Bu fonksiyonun orijinde süreksiz olduğunu hatırlayarak, kısmi türevlerin varlığı ile süreklilik arasındaki ilişkiyi yorumlayınız.
= f_x(0, 0) = lim (h→0) [f(h, 0) − f(0, 0)]/h = lim (0 − 0)/h = 0; benzer şekilde f_y(0, 0) = 0. Fakat y = x boyunca f = 1/2 olduğundan limit 0 değildir; f orijinde süreksizdir. Kısmi türevler yalnızca eksenler boyunca davranışı ölçer; diğer yönlerden yaklaşım hakkında bilgi vermez. Bu yüzden iki değişkende kısmi türevlerin varlığı sürekliliği (ve türevlenebilirliği) garanti etmez. Puanlama: iki türev 3 + 3, yorum 4.
> Tek değişkendeki "türevlenebilir ⇒ sürekli" sonucu, kısmi türevler için geçerli değildir.

? klasik
z = f(x, y), x = r cos θ, y = r sin θ olmak üzere (∂z/∂r)² + (1/r²)(∂z/∂θ)² = (∂z/∂x)² + (∂z/∂y)² eşitliğini zincir kuralıyla gösteriniz.
= ∂z/∂r = f_x cos θ + f_y sin θ; ∂z/∂θ = −f_x r sin θ + f_y r cos θ ⇒ (1/r)∂z/∂θ = −f_x sin θ + f_y cos θ. Kareler toplamı: f_x²(cos²θ + sin²θ) + f_y²(sin²θ + cos²θ) + 2f_x f_y(cos θ sin θ − sin θ cos θ) = f_x² + f_y² ✓. Puanlama: iki türev 4, kareler toplamı 6.
> Bu ifade gradyan vektörünün uzunluğunun karesidir; koordinat sisteminden bağımsızdır.

? klasik
w = √(x² + y² + z²) (orijin dışında) için w_xx + w_yy + w_zz'yi hesaplayınız. 1/w fonksiyonunun üç boyutlu Laplace denklemini sağladığını gösteriniz.
= w_x = x/w, w_xx = (w − x · x/w)/w² = (w² − x²)/w³. Simetriyle w_yy = (w² − y²)/w³, w_zz = (w² − z²)/w³. Toplam = (3w² − w²)/w³ = 2/w. g = 1/w: g_x = −x/w³, g_xx = −1/w³ + 3x²/w⁵ ⇒ toplam −3/w³ + 3(x² + y² + z²)/w⁵ = −3/w³ + 3/w³ = 0 ✓. Puanlama: w 5, 1/w 5.
> 1/r, noktasal yük ve kütlenin potansiyelidir (Coulomb ve Newton).

? klasik
u(x, t) = e^(−kt) sin(ax) fonksiyonu ısı denklemi u_t = α² u_xx'i sağlıyor. k, a ve α arasındaki ilişkiyi bulunuz. a = π, α² = 0,01 için sıcaklık genliğinin yarıya inme süresini hesaplayınız.
= u_t = −k u, u_xx = −a² u ⇒ −k u = −α² a² u ⇒ k = α²a². a = π, α² = 0,01 ⇒ k = 0,01π² ≈ 0,0987. Yarıya inme: e^(−kt) = 1/2 ⇒ t = ln 2/k ≈ 0,6931/0,0987 ≈ 7,02 birim zaman. Puanlama: türevler 3, ilişki 3, süre 4.
> a büyüdükçe (kısa dalga boylu sıcaklık dalgalanmaları) sönüm çok hızlanır.

? klasik
u(x, t) = f(x − ct) + g(x + ct) (f, g iki kez türevlenebilir) fonksiyonunun dalga denklemi u_tt = c² u_xx'i sağladığını zincir kuralıyla gösteriniz.
= ξ = x − ct, η = x + ct. u_x = f'(ξ) + g'(η), u_xx = f''(ξ) + g''(η). u_t = −c f'(ξ) + c g'(η), u_tt = c² f''(ξ) + c² g''(η) = c²(f'' + g'') = c² u_xx ✓. Puanlama: u_x ve u_xx 4, u_t ve u_tt 4, sonuç 2.
> f ve g sırasıyla sağa ve sola c hızıyla ilerleyen dalgalardır (d'Alembert çözümü).

? klasik
xy + e^(xz) + z² = 2 yüzeyi (0, 1, 1) noktasının yakınında z'yi x ve y'nin fonksiyonu olarak tanımlamaktadır. ∂z/∂x ve ∂z/∂y'yi bu noktada hesaplayınız ve z(0,1; 0,9) değerini doğrusal yaklaşımla tahmin ediniz.
= Kontrol: 0 + 1 + 1 = 2 ✓. F_x = y + z e^(xz) = 1 + 1 = 2; F_y = x = 0; F_z = x e^(xz) + 2z = 2. ∂z/∂x = −2/2 = −1; ∂z/∂y = 0. z ≈ 1 + (−1)(0,1) + 0 · (−0,1) = 0,9. Puanlama: kontrol 1, kısmi türevler 3, kapalı türevler 3, yaklaşım 3.
> F_z ≠ 0 koşulu, kapalı fonksiyon teoremine göre z'nin yerel olarak tanımlı olmasını garanti eder.

? klasik
Bir dikdörtgenin kenarları x = 20 cm ve y = 30 cm olarak ölçülmüştür. Ölçümler %0,5 bağıl hatalıdır. (a) Alan A = xy ve köşegen D = √(x² + y²) için mutlak hataları tam diferansiyelle bulunuz. (b) Alan için bağıl hatayı bulup yorumlayınız.
= (a) |dx| = 0,1, |dy| = 0,15. dA = y dx + x dy ⇒ en kötü durumda 30 · 0,1 + 20 · 0,15 = 6 cm² (A = 600). D = √1300 ≈ 36,06; dD = (x dx + y dy)/D = (2 + 4,5)/36,06 ≈ 0,18 cm. (b) dA/A = dx/x + dy/y = 0,005 + 0,005 = %1: çarpımda bağıl hatalar toplanır. Puanlama: dA 3, dD 4, bağıl hata 3.
> Köşegenin bağıl hatası (≈ %0,5) kenarlarınkiyle aynıdır; çünkü D birinci dereceden homojendir.
