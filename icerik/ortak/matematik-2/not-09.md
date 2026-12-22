# Kısmi Türevler ve Zincir Kuralı

Bir dağın yamacında doğuya doğru yürürken yükseklik ne kadar hızlı değişir? Kuzeye doğru yürürken? Çok değişkenli fonksiyonda her
değişken yönündeki değişim hızı **kısmi türevle** ölçülür. Bu hafta kısmi türevleri, **yüksek mertebeden kısmi türevleri** (Clairaut),
**tam diferansiyeli** ve **doğrusal yaklaşımı**, **çok değişkenli zincir kuralını** ve **kapalı türevi** öğreniyoruz.

## 1. Kısmi türev

f_x(a, b) = lim (h→0) [f(a + h, b) − f(a, b)]/h: y sabit tutularak x'e göre türev. Benzer şekilde f_y.
Gösterimler: f_x = ∂f/∂x = ∂z/∂x = D₁f. {{neden: -}}

**Hesap**: diğer değişkenler sabit sayı gibi düşünülür.
f = x³y² − 4xy + y³ ⇒ f_x = 3x²y² − 4y, f_y = 2x³y − 4x + 3y².
g = e^(xy) sin y ⇒ g_x = y e^(xy) sin y, g_y = e^(xy)(x sin y + cos y). {{neden:  ¦ Diğer değişkeni sabit tutup her terimin kuvvet türevini al ¦  ¦ x için zincir, y için çarpım kuralıyla kısmi türev al}}

**Geometrik anlam**: f_x(a, b), z = f(x, y) yüzeyinin y = b düzlemiyle kesişen eğrisinin (a, b)'deki eğimidir.

## 2. Yüksek mertebeden kısmi türevler

f_xx, f_yy, f_xy = (f_x)_y, f_yx. Yukarıdaki f için: f_xx = 6xy², f_yy = 2x³ + 6y, f_xy = f_yx = 6x²y − 4. {{neden:  ¦ İlk kısmi türevlerin tekrar x ve y'ye göre türevini al}}

**Clairaut (Schwarz) teoremi**: f_xy ve f_yx bir noktanın komşuluğunda sürekli ise **f_xy = f_yx**.

**Kısmi diferansiyel denklemler**:
- **Laplace**: u_xx + u_yy = 0. u = ln(x² + y²) ve u = eˣ sin y bu denklemi sağlar (harmonik fonksiyonlar). {{neden:  ¦ İkinci kısmi türevleri alıp toplamın sıfırlandığını doğrula}}
- **Isı**: u_t = k u_xx. u = e^(−t) sin x (k = 1) sağlar. {{neden:  ¦ u_t ve u_xx türevlerini alıp eşitliği doğrula}}
- **Dalga**: u_tt = c² u_xx. u = sin(x − ct) sağlar. {{neden:  ¦ Zincir kuralıyla u_tt ve u_xx alıp eşitliği doğrula}}

## 3. Tam diferansiyel ve doğrusal yaklaşım

**Teğet düzlem** (z = f(x, y), (a, b)'de): z − f(a, b) = f_x(a, b)(x − a) + f_y(a, b)(y − b).
z = x² + y², (1, 2): z − 5 = 2(x − 1) + 4(y − 2). {{neden:  ¦ Kısmi türevleri ve fonksiyon değerini noktada bulup teğet düzlem formülüne yaz}}

**Doğrusal yaklaşım**: f(x, y) ≈ L(x, y) = f(a, b) + f_x(a, b)(x − a) + f_y(a, b)(y − b).
√(x² + y²) için (3, 4): f = 5, f_x = 3/5, f_y = 4/5 ⇒ √(3,02² + 3,97²) ≈ 5 + 0,6 · 0,02 + 0,8 · (−0,03) = **4,988** (gerçek 4,98812). {{neden:  ¦ Seçilen referans noktasında fonksiyon değerini ve kısmi türevleri al ¦ Değerleri ve koordinat farklarını doğrusal yaklaşım formülünde yerine koy}}

**Tam diferansiyel**: dz = f_x dx + f_y dy. Δz ≈ dz.
Silindir V = πr²h, r = 10, h = 25, dr = dh = 0,1 cm: dV = 2πrh dr + πr² dh = 50π + 10π = **60π ≈ 188,5 cm³** (gerçek ΔV ≈ 189,9).
**Bağıl hata**: dV/V = 2 dr/r + dh/h. {{neden:  ¦  ¦ Hacmin kısmi türevlerini tam diferansiyel formülünde yerine koy ¦ Tam diferansiyel ifadesini silindir hacmine bölerek sadeleştir}}

**Türevlenebilirlik**: f_x, f_y'nin var olması yetmez. f_x ve f_y (a, b) civarında sürekli ise f orada türevlenebilirdir (ve süreklidir).
Örnek: xy/(x² + y²), f(0, 0) = 0 için f_x(0, 0) = f_y(0, 0) = 0 ama fonksiyon orijinde süreksizdir! {{neden: -}}

## 4. Zincir kuralı

**Durum 1**: z = f(x, y), x = x(t), y = y(t) ⇒ **dz/dt = f_x dx/dt + f_y dy/dt**.
z = x²y, x = cos t, y = sin t ⇒ dz/dt = 2xy(−sin t) + x² cos t = cos t(1 − 3 sin²t); t = π/4'te −√2/4. {{neden:  ¦ Çok değişkenli zincir kuralıyla t'ye göre türev yaz ¦  ¦ Kısmi ve parametrik türevleri zincir kuralında yerine koyup sadeleştir ¦ Bulunan türev ifadesinde verilen t değerini yerine yaz}}

**Durum 2**: z = f(x, y), x = x(s, t), y = y(s, t) ⇒ ∂z/∂s = f_x ∂x/∂s + f_y ∂y/∂s, ∂z/∂t = f_x ∂x/∂t + f_y ∂y/∂t.
z = eˣ sin y, x = st², y = s²t ⇒ ∂z/∂s = eˣ sin y · t² + eˣ cos y · 2st; (s, t) = (1, 2): 4e⁴(sin 2 + cos 2). {{neden:  ¦ Çok değişkenli zincir kuralını her ara değişken üzerinden toplayarak yaz ¦  ¦ Kısmi türevleri alıp s değişkenine göre zincir kuralında yerine koy ¦ Verilen s ve t değerlerinden x ile y değerlerini bulup türevde yerine koy}}

**Ağaç diyagramı**: bağımlı değişkenden bağımsız değişkenlere giden her yol bir çarpım terimidir; terimler toplanır.

## 5. Kapalı fonksiyonların türevi

F(x, y) = 0 ⇒ **dy/dx = −F_x/F_y**. x²y + y³ = 10, (1, 2): F_x = 2xy = 4, F_y = x² + 3y² = 13 ⇒ dy/dx = −4/13. {{neden:  ¦ Kapalı fonksiyon türev formülünü zincir kuralından yaz ¦ F_x ve F_y kısmi türevlerini verilen noktada değerlendir ¦ Elde edilen kısmi türevleri kapalı türev formülüne yerleştir}}

F(x, y, z) = 0 ⇒ **∂z/∂x = −F_x/F_z**, **∂z/∂y = −F_y/F_z**.
x³ + y³ + z³ + 6xyz = 1 ⇒ ∂z/∂x = −(3x² + 6yz)/(3z² + 6xy) = −(x² + 2yz)/(z² + 2xy). {{neden:  ¦ Üç değişkenli kapalı fonksiyon türev formüllerini yaz ¦  ¦ F_x ve F_z türevlerini oranlayıp ortak çarpanla sadeleştir}}

## Sınavda nasıl çıkar?

- Kısmi türevler, ikinci mertebe türevler, Clairaut doğrulaması; bir fonksiyonun Laplace/ısı/dalga denklemini sağladığını gösterme.
- Teğet düzlem, doğrusal yaklaşım ile sayısal hesap; tam diferansiyelle hata tahmini.
- Zincir kuralı (ağaç diyagramı), kapalı türev.
- Tanımla kısmi türev (parçalı fonksiyonlarda orijinde).
