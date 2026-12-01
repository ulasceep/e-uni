# 4. Hafta: Tam Diferansiyel Denklemler ve İntegrasyon Çarpanı

## kolay

? coktan
M(x, y)dx + N(x, y)dy = 0 denkleminin tam olması için koşul hangisidir?
- ∂M/∂x = ∂N/∂y
* ∂M/∂y = ∂N/∂x
- M = N
- ∂M/∂x = −∂N/∂y
- M·N = 0
> Karışık türevlerin eşitliğinden gelir.

? coktan
(2xy + 3)dx + (x² + 4y)dy = 0 denkleminin çözümü hangisidir?
* x²y + 3x + 2y² = C
- x²y + 3x = C
- x²y + 2y² = C
- 2xy + 3x + 4y = C
- x² + y² = C
> F = x²y + 3x + g(y), g = 2y².

? coktan
(2x + y)dx + (x + 2y)dy = 0, y(1) = 1 probleminin çözümü hangisidir?
- x² + y² = 2
* x² + xy + y² = 3
- x² + 2xy + y² = 4
- xy = 1
- x² − xy + y² = 1
> F(1, 1) = 1 + 1 + 1 = 3.

? coktan
(M_y − N_x)/N yalnızca x'e bağlıysa integrasyon çarpanı hangisidir?
- μ = exp(∫ (N_x − M_y)/M dy)
* μ = exp(∫ (M_y − N_x)/N dx)
- μ = 1/(Mx + Ny)
- μ = M·N
- μ = x
> μ(x) formülü.

? coktan
y dx − x dy = 0 denklemi için aşağıdakilerden hangisi bir integrasyon çarpanı DEĞİLDİR?
- 1/x²
- 1/y²
- 1/(xy)
* x
- 1/(x² + y²)
> x ile çarpınca xy dx − x² dy: M_y = x, N_x = −2x.

? dy
Bir integrasyon çarpanı varsa tektir.
= yanlış
> Örneğin y dx − x dy = 0 için 1/x², 1/y², 1/(xy) hepsi çarpandır.

? klasik
Tam diferansiyel denklemi tanımlayınız ve tamlık koşulunun neden ∂M/∂y = ∂N/∂x olduğunu açıklayınız. Potansiyel fonksiyonu bulma adımlarını yazınız.
= M dx + N dy = 0, bir F için F_x = M ve F_y = N ise tamdır; çözüm F(x, y) = C. F'nin ikinci türevleri sürekliyse F_xy = F_yx ⇒ M_y = N_x (gerek koşul; basit bağlantılı bölgede yeter koşul). Adımlar: (1) F = ∫ M dx + g(y); (2) F_y = N'den g'(y); (3) g'yi integralle; (4) F = C. Puanlama: tanım 3, koşulun gerekçesi 4, adımlar 3.
> g'(y) yalnızca y'ye bağlı çıkmalıdır; çıkmıyorsa hata vardır.

? klasik
(y cos x + 2xeʸ)dx + (sin x + x²eʸ − 1)dy = 0 denkleminin tam olduğunu gösterip çözünüz.
= M_y = cos x + 2xeʸ, N_x = cos x + 2xeʸ ⇒ tam. F = ∫ M dx = y sin x + x²eʸ + g(y). F_y = sin x + x²eʸ + g'(y) = N ⇒ g'(y) = −1 ⇒ g = −y. Çözüm: y sin x + x²eʸ − y = C. Puanlama: tamlık 3, integral 3, g(y) 3, sonuç 1.
> Kontrol: F_x = y cos x + 2xeʸ = M ✓.

? klasik
(3x² + y)dx + (x + 2y)dy = 0 denklemini çözünüz ve y(0) = 2 için özel çözümü bulunuz.
= M_y = 1 = N_x ⇒ tam. F = x³ + xy + g(y); F_y = x + g' = x + 2y ⇒ g = y². F = x³ + xy + y² = C. y(0) = 2 ⇒ C = 4 ⇒ x³ + xy + y² = 4. Puanlama: tamlık 2, potansiyel 5, sabit 3.
> Kapalı çözüm y için ikinci dereceden denklem olarak çözülebilir.

? klasik
(kx²y + y³)dx + (x³ + 3xy²)dy = 0 denkleminin tam olması için k ne olmalıdır? Bu k için denklemi çözünüz.
= M_y = kx² + 3y², N_x = 3x² + 3y² ⇒ k = 3. F = ∫ (3x²y + y³)dx = x³y + xy³ + g(y); F_y = x³ + 3xy² + g' ⇒ g' = 0. Çözüm: x³y + xy³ = C. Puanlama: k 4, potansiyel 4, sonuç 2.
> Bilinmeyen katsayılı tamlık soruları vizelerde sık sorulur.

? klasik
(2xy² + 2y)dx + (2x²y + 2x)dy = 0, y(1) = 1 problemini çözünüz.
= M_y = 4xy + 2 = N_x ⇒ tam. F = x²y² + 2xy + g(y); F_y = 2x²y + 2x + g' ⇒ g' = 0. F = x²y² + 2xy = C. y(1) = 1 ⇒ C = 3 ⇒ (xy)² + 2xy − 3 = 0 ⇒ (xy + 3)(xy − 1) = 0 ⇒ xy = 1 (başlangıç koşuluna uyan) ⇒ y = 1/x. Puanlama: tamlık 2, potansiyel 3, sabit 2, açık çözüm 3.
> Kapalı çözümü çarpanlarına ayırmak açık çözümü verir.

? klasik
Aşağıdaki diferansiyel ifadelerin hangi fonksiyonun diferansiyeli olduğunu yazınız: (a) x dy + y dx (b) (x dy − y dx)/x² (c) (x dx + y dy)/(x² + y²) (d) (x dy − y dx)/(x² + y²).
= (a) d(xy). (b) d(y/x). (c) d((1/2)ln(x² + y²)). (d) d(arctan(y/x)). Puanlama: her şık 2,5.
> Bu tanınan diferansiyeller gruplama yöntemiyle integrasyon çarpanı bulmayı sağlar.

## orta

? coktan
(3xy + y²)dx + (x² + xy)dy = 0 denklemi için integrasyon çarpanı hangisidir?
* μ = x
- μ = y
- μ = 1/x
- μ = xy
- μ = eˣ
> (M_y − N_x)/N = 1/x.

? coktan
y dx + (2x − yeʸ)dy = 0 denklemi için integrasyon çarpanı hangisidir?
- μ = x
* μ = y
- μ = 1/y
- μ = eʸ
- μ = 1/x²
> (N_x − M_y)/M = (2 − 1)/y = 1/y.

? coktan
x dy − y dx = (x² + y²)dx denkleminin genel çözümü hangisidir?
- y = x tan x + C
* y = x tan(x + C)
- arctan y = x + C
- y = Cx
- x² + y² = C
> (x dy − y dx)/(x² + y²) = d(arctan(y/x)) = dx.

? coktan
(xy − 1)dx + (x² − xy)dy = 0 denklemi için μ(x) hangisidir?
- x
- x²
* 1/x
- 1/x²
- eˣ
> (M_y − N_x)/N = (x − 2x + y)/(x(x − y)) = −1/x.

? coktan
y² dx + (xy + 1)dy = 0 denklemi için integrasyon çarpanı hangisidir?
- μ = y
* μ = 1/y
- μ = x
- μ = 1/x
- μ = y²
> (N_x − M_y)/M = (y − 2y)/y² = −1/y.

? dy
M dx + N dy = 0 homojen ve Mx + Ny ≠ 0 ise 1/(Mx + Ny) bir integrasyon çarpanıdır.
= doğru
> Homojen denklemler için standart çarpan.

? klasik
(3xy + y²)dx + (x² + xy)dy = 0 denkleminin tam olmadığını gösteriniz; uygun integrasyon çarpanını bulup çözünüz.
= M_y = 3x + 2y, N_x = 2x + y ⇒ tam değil. (M_y − N_x)/N = (x + y)/(x(x + y)) = 1/x ⇒ μ = e^{∫dx/x} = x. Çarpınca: (3x²y + xy²)dx + (x³ + x²y)dy = 0; M_y = 3x² + 2xy = N_x ✓. F = x³y + x²y²/2 + g(y); F_y = x³ + x²y ⇒ g' = 0. Çözüm: x³y + x²y²/2 = C. Puanlama: tamlık kontrolü 2, μ 3, yeni tamlık 1, potansiyel 4.
> x + y = 0 ve x = 0 doğruları ayrıca incelenebilir (bölme yapılan ifadeler).

? klasik
y dx + (2x − yeʸ)dy = 0 denklemini çözünüz.
= M_y = 1, N_x = 2 ⇒ tam değil. (N_x − M_y)/M = 1/y ⇒ μ(y) = e^{∫dy/y} = y. y²dx + (2xy − y²eʸ)dy = 0; M_y = 2y = N_x ✓. F = xy² + g(y); F_y = 2xy + g' = 2xy − y²eʸ ⇒ g' = −y²eʸ ⇒ g = −(y² − 2y + 2)eʸ (kısmi integrasyon). Çözüm: xy² − (y² − 2y + 2)eʸ = C. Puanlama: μ 3, tamlık 1, potansiyel 3, kısmi integral 3.
> ∫ y²eʸ dy = (y² − 2y + 2)eʸ.

? klasik
(x² + y² + x)dx + xy dy = 0 denklemini integrasyon çarpanıyla çözünüz.
= M_y = 2y, N_x = y ⇒ (M_y − N_x)/N = y/(xy) = 1/x ⇒ μ = x. (x³ + xy² + x²)dx + x²y dy = 0; M_y = 2xy = N_x ✓. F = x⁴/4 + x²y²/2 + x³/3 + g(y); F_y = x²y ⇒ g' = 0. Çözüm: x⁴/4 + x²y²/2 + x³/3 = C (veya 3x⁴ + 6x²y² + 4x³ = C'). Puanlama: μ 4, potansiyel 4, sonuç 2.
> Kontrol: F_x = x³ + xy² + x² ✓.

? klasik
x dy − y dx = (x² + y²)dx denklemini tanınan diferansiyel yardımıyla çözünüz ve y(1) = 0 için özel çözümü bulunuz.
= Her iki tarafı x² + y²'ye bölünce: (x dy − y dx)/(x² + y²) = dx ⇒ d(arctan(y/x)) = dx ⇒ arctan(y/x) = x + C ⇒ y = x tan(x + C). y(1) = 0 ⇒ tan(1 + C) = 0 ⇒ C = −1 ⇒ y = x tan(x − 1). Puanlama: gruplama 4, integral 2, açık çözüm 2, sabit 2.
> 1/(x² + y²) burada integrasyon çarpanı rolündedir.

? klasik
(xy − 1)dx + (x² − xy)dy = 0 denklemini çözünüz.
= M_y = x, N_x = 2x − y ⇒ (M_y − N_x)/N = (y − x)/(x(x − y)) = −1/x ⇒ μ = e^{−ln x} = 1/x. (y − 1/x)dx + (x − y)dy = 0; M_y = 1 = N_x ✓. F = xy − ln|x| + g(y); F_y = x + g' = x − y ⇒ g = −y²/2. Çözüm: xy − y²/2 − ln|x| = C. Puanlama: μ 4, potansiyel 4, sonuç 2.
> Bu denklem homojen değildir (−1 terimi), dolayısıyla y = vx işe yaramaz.

? klasik
(eˣ sin y − 2y sin x)dx + (eˣ cos y + 2 cos x)dy = 0, y(0) = π/2 problemini çözünüz.
= M_y = eˣ cos y − 2 sin x, N_x = eˣ cos y − 2 sin x ⇒ tam. F = eˣ sin y + 2y cos x + g(y); F_y = eˣ cos y + 2 cos x + g' ⇒ g' = 0. F = eˣ sin y + 2y cos x = C. y(0) = π/2 ⇒ 1 + π = C ⇒ eˣ sin y + 2y cos x = 1 + π. Puanlama: tamlık 3, potansiyel 4, sabit 3.
> ∫ −2y sin x dx = 2y cos x.

## zor

? coktan
(2y² + 3x)dx + 2xy dy = 0 denklemi için integrasyon çarpanı hangisidir?
* μ = x
- μ = y
- μ = x²
- μ = 1/x
- μ = xy
> (M_y − N_x)/N = (4y − 2y)/(2xy) = 1/x.

? coktan
(y + xy²)dx − x dy = 0 denklemi için uygun integrasyon çarpanı hangisidir?
- 1/x²
* 1/y²
- 1/(xy)
- x
- y
> 1/y² ile (1/y + x)dx − x/y² dy: d(x/y) + x dx = 0.

? coktan
Bir denklemde μ = xᵃyᵇ biçimli integrasyon çarpanı aranırken a ve b nasıl bulunur?
- a = b alınır
* Çarpılmış denklemin tamlık koşulunda xᵐyⁿ terimlerinin katsayıları eşitlenerek a ve b bulunur
- a = 1, b = 0 alınır
- Çarpan aranmaz
- Denklem homojen olduğundan μ = 1
> Doğrusal denklem sistemi elde edilir.

? coktan
y(1 + xy)dx + x(1 − xy)dy = 0 denklemi y f(xy)dx + x g(xy)dy = 0 biçimindedir. Hangi çarpan kullanılır?
- 1/(Mx + Ny)
* 1/(Mx − Ny) = 1/(2x²y²)
- 1/x
- 1/y
- xy
> Mx − Ny = xy(1 + xy) − xy(1 − xy) = 2x²y².

? coktan
Bir denklemin integrasyon çarpanı μ ise μ·g(F) (F potansiyel fonksiyon, g keyfi) için hangisi doğrudur?
- Asla çarpan değildir
* O da bir integrasyon çarpanıdır
- Yalnızca g sabitse çarpandır
- Denklemi tam olmaktan çıkarır
- Çözümü değiştirir
> μ g(F)·(M dx + N dy) = g(F) dF = d(G(F)).

? dy
Tam bir denklemin her iki tarafı sıfırdan farklı bir sabitle çarpılırsa yine tam kalır.
= doğru
> Sabit çarpan kısmi türev koşulunu bozmaz.

? klasik
(y + xy²)dx − x dy = 0 denklemini uygun bir integrasyon çarpanı (gruplama yöntemiyle) bularak çözünüz.
= Düzenleme: y dx − x dy + xy² dx = 0. 1/y² ile çarp: (y dx − x dy)/y² + x dx = 0 ⇒ d(x/y) + d(x²/2) = 0 ⇒ x/y + x²/2 = C ⇒ y = 2x/(2C − x²). Ayrıca y = 0 çözümdür (1/y² ile çarparken kaybedildi). Kontrol: M = y + xy², N = −x; μ = 1/y²: (1/y + x)dx − (x/y²)dy; M_y = −1/y², N_x = −1/y² ✓. Puanlama: gruplama 4, integral 3, açık çözüm 2, kayıp çözüm 1.
> (N_x − M_y)/M = (−1 − 1 − 2xy)/(y(1 + xy)) = −2/y ⇒ μ(y) = 1/y² (formülle de bulunur).

? klasik
y(1 + xy)dx + x(1 − xy)dy = 0 denklemini μ = 1/(Mx − Ny) çarpanıyla çözünüz.
= Mx − Ny = xy(1 + xy) − xy(1 − xy) = 2x²y² ⇒ μ = 1/(2x²y²). Çarpınca: (1 + xy)/(2x²y) dx + (1 − xy)/(2xy²) dy = 0 ⇒ [1/(2x²y) + 1/(2x)]dx + [1/(2xy²) − 1/(2y)]dy = 0. Gruplama: (1/2)[(y dx + x dy)/(x²y²)] + (1/2)(dx/x − dy/y) = 0 ⇒ −(1/2)d(1/(xy)) + (1/2)d(ln|x/y|) = 0 ⇒ ln|x/y| − 1/(xy) = C. Puanlama: çarpan 3, düzenleme 3, gruplama 3, sonuç 1.
> d(1/(xy)) = −(y dx + x dy)/(x²y²).

? klasik
(2y² + 3x)dx + 2xy dy = 0 denklemini çözünüz ve y(1) = 1 için özel çözümü bulunuz.
= M_y = 4y, N_x = 2y ⇒ (M_y − N_x)/N = 2y/(2xy) = 1/x ⇒ μ = x. (2xy² + 3x²)dx + 2x²y dy = 0; M_y = 4xy = N_x ✓. F = x²y² + x³ + g(y); F_y = 2x²y ⇒ g' = 0. x²y² + x³ = C; y(1) = 1 ⇒ C = 2 ⇒ x²y² + x³ = 2 ⇒ y = √((2 − x³)/x²) = √(2 − x³)/x (y > 0). Puanlama: μ 3, potansiyel 4, sabit 2, açık çözüm 1.
> Tanım aralığı: 0 < x < ∛2.

? klasik
μ(x) formülünü türetiniz: μ(x)M dx + μ(x)N dy = 0 denkleminin tam olması koşulundan μ'nün sağlaması gereken denklemi elde ediniz.
= Tamlık: ∂(μM)/∂y = ∂(μN)/∂x ⇒ μM_y = μ'N + μN_x (μ yalnızca x'e bağlı) ⇒ μ'/μ = (M_y − N_x)/N. Sağ taraf yalnızca x'e bağlıysa ln μ = ∫ (M_y − N_x)/N dx ⇒ μ = exp(∫ (M_y − N_x)/N dx). Benzer şekilde μ(y) için μ'/μ = (N_x − M_y)/M. ∎ Puanlama: tamlık koşulu 3, türetme 5, sonuç 2.
> Oran iki değişkene de bağlıysa yalnızca x'e (veya y'ye) bağlı çarpan yoktur.

? klasik
(4xy + 3y² − x)dx + x(x + 2y)dy = 0 denklemi için μ = xⁿ biçiminde bir çarpan bulunuz ve denklemi çözünüz.
= M_y = 4x + 6y, N_x = 2x + 2y ⇒ (M_y − N_x)/N = (2x + 4y)/(x(x + 2y)) = 2/x ⇒ μ = x². (4x³y + 3x²y² − x³)dx + (x⁴ + 2x³y)dy = 0. F = x⁴y + x³y² − x⁴/4 + g(y); F_y = x⁴ + 2x³y + g' ⇒ g' = 0. Çözüm: x⁴y + x³y² − x⁴/4 = C. Puanlama: oran 3, μ 2, potansiyel 4, sonuç 1.
> Kontrol: F_x = 4x³y + 3x²y² − x³ ✓.

? klasik
Homojen bir denklem olan (x² + y²)dx − 2xy dy = 0'ı μ = 1/(Mx + Ny) çarpanıyla tam hâle getirip çözünüz; 3. haftadaki y = vx çözümüyle karşılaştırınız.
= Mx + Ny = x(x² + y²) − 2xy² = x³ − xy² = x(x² − y²) ⇒ μ = 1/(x(x² − y²)). Çarpılmış denklem: (x² + y²)/(x(x² − y²)) dx − 2y/(x² − y²) dy = 0. (x² + y²)/(x(x² − y²)) = −1/x + 2x/(x² − y²) (kısmi kesir) ⇒ −dx/x + [2x dx − 2y dy]/(x² − y²) = 0 ⇒ −ln|x| + ln|x² − y²| = C ⇒ x² − y² = Kx. Bu, y = vx yöntemiyle bulunan sonuçla aynıdır. Puanlama: çarpan 3, düzenleme 4, sonuç 2, karşılaştırma 1.
> 2x dx − 2y dy = d(x² − y²).

## kolay

? klasik
(2x + y cos(xy))dx + (x cos(xy) − 2y)dy = 0 denkleminin tam olduğunu gösterip çözünüz.
= M_y = cos(xy) − xy sin(xy), N_x = cos(xy) − xy sin(xy) ⇒ tam. F = ∫ M dx = x² + sin(xy) + g(y); F_y = x cos(xy) + g' = x cos(xy) − 2y ⇒ g = −y². Çözüm: x² + sin(xy) − y² = C. Puanlama: tamlık 4, potansiyel 4, sonuç 2.
> ∫ y cos(xy) dx = sin(xy).

## orta

? klasik
y² dx + (xy + 1)dy = 0 denkleminin tam olmadığını gösterip uygun integrasyon çarpanıyla çözünüz.
= M_y = 2y, N_x = y ⇒ tam değil. (N_x − M_y)/M = (y − 2y)/y² = −1/y ⇒ μ(y) = e^{−ln y} = 1/y. y dx + (x + 1/y)dy = 0; M_y = 1 = N_x ✓. F = xy + g(y); F_y = x + g' = x + 1/y ⇒ g = ln|y|. Çözüm: xy + ln|y| = C. Ayrıca y = 0 çözümdür. Puanlama: tamlık kontrolü 2, μ 4, potansiyel 3, kayıp çözüm 1.
> (M_y − N_x)/N = y/(xy + 1) yalnızca x'e bağlı olmadığından μ(x) yoktur.
