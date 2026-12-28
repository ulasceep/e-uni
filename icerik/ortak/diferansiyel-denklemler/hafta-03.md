# 3. Hafta: Homojen Denklemler

## kolay

? coktan
f(x, y) = x³ + xy² fonksiyonunun homojenlik derecesi kaçtır?
* 3
- 1
- 2
- Homojen değildir
- 0
> f(tx, ty) = t³f(x, y). {{neden: Değişkenleri t ile ölçekleyip homojenlik tanımını uygula}}

? coktan
Homojen bir birinci mertebe denklemde kullanılan standart dönüşüm hangisidir?
- y = v + x
* y = vx
- y = v/x
- y = e^v
- y = v²x
> y' = v + xv' olur.

? coktan
Aşağıdaki fonksiyonlardan hangisi homojen DEĞİLDİR?
- x² + xy + y²
- √(x² + y²)
* x² + y
- (x + y)/(x − y)
- x³ − 3xy²
> x² (derece 2) ile y (derece 1) aynı dereceden değil.

? coktan
y' = (x + y)/x denkleminin genel çözümü nedir?
- y = x + C
- y = Cx
- y = x² + C
* y = x ln|x| + Cx
- y = ln|x| + C
> xv' = 1 ⇒ v = ln|x| + C. {{neden: Homojen dönüşümü yerine koyup benzer terimleri sadeleştir ¦ Değişkenleri ayırıp iki tarafın integralini al}}

? coktan
y' = y/x + tan(y/x) denkleminin genel çözümü hangisidir?
- tan(y/x) = Cx
- cos(y/x) = Cx
- y = Cx tan x
- y/x = ln|x| + C
* sin(y/x) = Cx
> cot v dv = dx/x ⇒ ln|sin v| = ln|x| + C. {{neden: Homojen dönüşümü uygulayıp değişkenleri ayır ¦ İki tarafın integralini al}}

? dy
M(x, y)dx + N(x, y)dy = 0 denkleminin homojen olması için M ve N'nin aynı dereceden homojen fonksiyonlar olması gerekir.
= doğru
> Bu durumda y' = −M/N yalnızca y/x'e bağlıdır.

? klasik
Homojen fonksiyon ve homojen diferansiyel denklem kavramlarını tanımlayınız. Aşağıdaki fonksiyonların homojen olup olmadığını ve derecelerini belirtiniz: (a) x² + 3xy (b) √(x² + y²) (c) (x − y)/(x + y) (d) x² + 2y.
= f(tx, ty) = tⁿf(x, y) ise n. dereceden homojen. M dx + N dy = 0'da M, N aynı dereceden homojense denklem homojendir (y' = F(y/x)). (a) t²(x² + 3xy) ⇒ derece 2. (b) |t|√(x² + y²) ⇒ derece 1 (t > 0). (c) derece 0. (d) t²x² + 2ty ⇒ homojen değil. Puanlama: tanımlar 4, her şık 1,5. {{neden:  ¦  ¦ Değişkenleri t ile ölçekleyip ortak çarpan parantezine al ¦ t'nin üssünden homojenlik derecesini belirle ¦ Değişkenleri t ile ölçekleyip kök dışına çıkar ¦ Pozitif t için üsten dereceyi belirle ¦ Değişkenleri t ile ölçekle ¦ t kuvvetleri farklı olduğundan homojen olmadığını belirt}}
> 0. dereceden homojen fonksiyonlar yalnızca y/x oranına bağlıdır.

? klasik
y' = (x + y)/x, y(1) = 2 problemini y = vx dönüşümüyle çözünüz.
= y' = 1 + v. v + xv' = 1 + v ⇒ xv' = 1 ⇒ dv = dx/x ⇒ v = ln|x| + C ⇒ y = x ln|x| + Cx. y(1) = 0 + C = 2 ⇒ y = x(ln x + 2). Kontrol: y' = ln x + 3; (x + y)/x = 1 + ln x + 2 ✓. Puanlama: dönüşüm 3, ayırma 3, çözüm 2, kontrol 2. {{neden: Verilen dönüşümü ve türevini özgün denklemde yerine koy ¦ İki taraftan v terimlerini sadeleştir ¦ Değişkenleri ayırarak x'li terimleri sağa al ¦ İki tarafın integralini al ¦ Geri dönüşümle y'yi x cinsinden yaz ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ Bulunan C değerini yerine yazıp ortak paranteze al ¦ Çarpım kuralıyla bulunan çözümün türevini al ¦ Çözümü özgün denklemin sağ tarafında yerine koyup doğrula}}
> Bu denklem doğrusaldır da: y' − y/x = 1 (5. hafta).

? klasik
y' = (x² + y²)/(xy) denklemini çözünüz.
= y' = x/y + y/x = 1/v + v. v + xv' = 1/v + v ⇒ xv' = 1/v ⇒ v dv = dx/x ⇒ v²/2 = ln|x| + C ⇒ y²/(2x²) = ln|x| + C ⇒ y² = 2x² ln|x| + Cx². Puanlama: dönüşüm 3, ayırma 3, integral 2, geri dönüşüm 2. {{neden: Homojen dönüşüm uygula ve türevi yerine yaz ¦ İki taraftan v terimini sadeleştir ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ v yerine y bölü x yaz ¦ y'nin karesini yalnız bırak}}
> Kapalı çözüm de kabul edilir.

? klasik
(x² + y²)dx − 2xy dy = 0 denklemini çözünüz; y(1) = 2 için özel çözümü bulunuz.
= y' = (x² + y²)/(2xy) = (1 + v²)/(2v). xv' = (1 + v²)/(2v) − v = (1 − v²)/(2v) ⇒ 2v dv/(1 − v²) = dx/x ⇒ −ln|1 − v²| = ln|x| + C ⇒ x(1 − v²) = K ⇒ x − y²/x = K ⇒ x² − y² = Kx. y(1) = 2 ⇒ 1 − 4 = K ⇒ K = −3 ⇒ y² = x² + 3x. Puanlama: dönüşüm 3, ayırma ve integral 4, sabit 3. {{neden: y' değerini çek ve homojen dönüşüm uygula ¦ v terimini karşıya atıp payda eşitle ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ Logaritmaları birleştirip üstel fonksiyon uygula ¦ v yerine y bölü x yazıp dağıt ¦ İki tarafı x ile çarp ¦  ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ K sabitini belirle ¦ K değerini yazıp y'nin karesini çek}}
> Çözüm eğrileri x eksenine teğet geçen çemberlere benzer bir aile değil, hiperbollerdir.

? klasik
y' = y/x + e^{−y/x} denklemini çözünüz ve y(1) = 0 için özel çözümü bulunuz.
= v + xv' = v + e^{−v} ⇒ xv' = e^{−v} ⇒ eᵛ dv = dx/x ⇒ eᵛ = ln|x| + C ⇒ e^{y/x} = ln|x| + C. y(1) = 0 ⇒ 1 = 0 + C ⇒ C = 1 ⇒ y = x ln(1 + ln x) (x > 1/e). Puanlama: dönüşüm 3, ayırma ve integral 3, sabit 2, açık çözüm 2. {{neden: Homojen dönüşüm uygula ve türevi yaz ¦ İki taraftan v terimini sadeleştir ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ v yerine y bölü x yaz ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ C sabitini belirle ¦ Logaritma alıp y'yi yalnız bırak}}
> 1 + ln x > 0 olmalıdır: x > e⁻¹.

? klasik
y' = (y² + 2xy)/x², y(1) = 1 problemini çözünüz.
= y' = v² + 2v. v + xv' = v² + 2v ⇒ xv' = v² + v ⇒ dv/(v(v + 1)) = dx/x. Kısmi kesir: 1/v − 1/(v + 1) ⇒ ln|v/(v + 1)| = ln|x| + C ⇒ v/(v + 1) = Kx. y(1) = 1 ⇒ v = 1 ⇒ 1/2 = K. v = Kx(v + 1) ⇒ v(1 − x/2) = x/2 ⇒ v = x/(2 − x) ⇒ y = x²/(2 − x). Puanlama: dönüşüm 2, kısmi kesir 3, sabit 2, açık çözüm 3. {{neden: Denklemi homojen dönüşümle v cinsinden yaz ¦ y' türevini v cinsinden yerine koy ¦ v terimini sağ tarafa geçir ¦ v ve x değişkenlerini ayır ¦  ¦ İki tarafın integralini alıp logaritmaları birleştir ¦ İki tarafa üstel fonksiyon uygula ¦  ¦ Başlangıç koşulundan v değerini bul ¦ Başlangıç değerleriyle K sabitini bul ¦ K değerini yazıp v terimlerini topla ¦ v değişkenini yalnız bırak ¦ y için v ile x'i çarp}}
> Denklem x = 0'da, çözüm x = 2'de tanımsızdır; x₀ = 1'i içeren aralık (0, 2). {{neden: Denklemin ve çözümün tanımsız olduğu noktaları belirle ¦ Bu noktalar arasında kalan ve başlangıç noktasını içeren aralığı seç}}

## orta

? coktan
y' = (x + y − 3)/(x − y − 1) denkleminde homojen denkleme dönüşüm için kullanılan öteleme hangisidir?
* x = X + 2, y = Y + 1
- x = X + 1, y = Y + 2
- x = X − 2, y = Y − 1
- x = X + 3, y = Y + 1
- u = x + y
> x + y = 3 ve x − y = 1 doğrularının kesişimi (2, 1).

? coktan
y' = (x + y + 1)/(2x + 2y − 1) denklemi için uygun dönüşüm hangisidir?
- x = X + h, y = Y + k ötelemesi
* u = x + y
- y = vx
- v = y²
- x = uy
> Doğrular paralel (katsayılar orantılı).

? coktan
y' = (y − x)/(y + x) denkleminin kapalı genel çözümü hangisidir?
- x² + y² = C
- arctan(y/x) = ln x + C
* (1/2)ln(x² + y²) + arctan(y/x) = C
- ln(x² + y²) − arctan(y/x) = C
- y = Cx
> Kutupsal koordinatlarda r = Ce^{−θ}: logaritmik sarmal.

? coktan
y' = (x² + y²)/(2xy) denkleminin genel çözümü hangisidir?
- x² + y² = Cx
- y² = Cx²
- xy = C
* x² − y² = Cx
- x² − y² = C
> x(1 − v²) = C. {{neden: Homojen dönüşümle ayırıp integral sonrası düzenle}}

? coktan
y' = (y + √(x² + y²))/x (x > 0) denkleminin genel çözümü hangisidir?
- y = Cx
- x² + y² = C
- y − √(x² + y²) = Cx
- √(x² + y²) = Cx
* y + √(x² + y²) = Cx²
> dv/√(1 + v²) = dx/x. {{neden: Homojen dönüşüm uygulayıp değişkenleri ayır}}

? dy
Bir homojen denklemi y = vx ile çözerken elde edilen ayrılabilir denklem her zaman dv/(F(v) − v) = dx/x biçimindedir.
= doğru
> v + xv' = F(v) düzenlenirse bu biçim elde edilir.

? klasik
y' = (y − x)/(y + x) denklemini çözünüz ve çözüm eğrilerini kutupsal koordinatlarda yorumlayınız.
= v + xv' = (v − 1)/(v + 1) ⇒ xv' = −(1 + v²)/(v + 1) ⇒ (v + 1)dv/(1 + v²) = −dx/x. ∫ = (1/2)ln(1 + v²) + arctan v = −ln|x| + C ⇒ (1/2)ln(x² + y²) + arctan(y/x) = C. Kutupsal: r = √(x² + y²), θ = arctan(y/x) ⇒ ln r + θ = C ⇒ r = Ke^{−θ} (logaritmik sarmal). Puanlama: dönüşüm 2, integral 4, sonuç 2, yorum 2. {{neden: Homojen dönüşüm uygula ve türevi yaz ¦ v terimini karşıya atıp payda eşitle ¦ v ve x değişkenlerini ayır ¦ Kesri ikiye bölüp iki tarafın integralini al ¦ v yerine y bölü x yazıp logaritmaları birleştir ¦ Kutupsal koordinat tanımlarını yerine yaz ¦ Üstel fonksiyon uygulayıp r'yi yalnız bırak}}
> ∫ v/(1 + v²) dv = (1/2)ln(1 + v²), ∫ dv/(1 + v²) = arctan v. {{neden: Birinci integralde değişken değiştirme, ikincide arctan kuralı}}

? klasik
y' = (x + y − 3)/(x − y − 1) denklemini öteleme yöntemiyle çözünüz.
= Kesişim: x + y = 3, x − y = 1 ⇒ (2, 1). x = X + 2, y = Y + 1 ⇒ dY/dX = (X + Y)/(X − Y). Y = vX: v + Xv' = (1 + v)/(1 − v) ⇒ Xv' = (1 + v²)/(1 − v) ⇒ (1 − v)dv/(1 + v²) = dX/X ⇒ arctan v − (1/2)ln(1 + v²) = ln|X| + C ⇒ arctan(Y/X) = ln√(X² + Y²) + C ⇒ arctan((y − 1)/(x − 2)) = (1/2)ln((x − 2)² + (y − 1)²) + C. Puanlama: kesişim 2, öteleme 2, homojen çözüm 4, geri dönüşüm 2. {{neden:  ¦ Doğrusal denklem sistemini çöz ¦ Kesişim noktasına göre eksen ötelemesi tanımla ¦ Öteleme dönüşümünü yazıp homojen denklem elde et ¦ Homojen dönüşüm uygula ve türevi yaz ¦ v terimini karşıya atıp payda eşitle ¦ v ve X değişkenlerini ayır ¦ Kesri ikiye bölüp iki tarafın integralini al ¦ v yerine Y bölü X yazıp logaritmaları birleştir ¦ X ve Y yerine özgün değişkenleri yaz}}
> Öteleme, doğruların kesişim noktasını orijine taşır.

? klasik
y' = (x + y + 1)/(2x + 2y − 1) denklemini çözünüz.
= Paralel doğrular ⇒ u = x + y ⇒ u' = 1 + y' = 1 + (u + 1)/(2u − 1) = (3u)/(2u − 1). (2u − 1)du/(3u) = dx ⇒ (2/3 − 1/(3u))du = dx ⇒ (2/3)u − (1/3)ln|u| = x + C ⇒ 2(x + y) − ln|x + y| = 3x + C' ⇒ 2y − x − ln|x + y| = C'. Puanlama: dönüşüm 3, ayırma 3, integral 2, sonuç 2. {{neden:  ¦ Paralel doğrular için doğrusal dönüşüm tanımla ¦ Türev alıp y' ifadesini u cinsinden yaz ¦ u ve x değişkenlerini ayır ¦ Kesri ayrı terimlere böl ¦ İki tarafın integralini al ¦ u yerine özgün ifadeyi yazıp kesirden kurtul ¦ Benzer terimleri bir tarafta topla}}
> Paralel durumda öteleme yapılamaz (kesişim noktası yok).

? klasik
y' = y/x + tan(y/x) denklemini çözünüz ve y(1) = π/2 için özel çözümü bulunuz.
= xv' = tan v ⇒ (cos v/sin v)dv = dx/x ⇒ ln|sin v| = ln|x| + C ⇒ sin(y/x) = Kx. y(1) = π/2 ⇒ sin(π/2) = 1 = K ⇒ sin(y/x) = x ⇒ y = x arcsin x (|x| ≤ 1). Puanlama: ayırma 4, integral 2, sabit 2, açık çözüm 2. {{neden: Homojen dönüşüm uygulayıp v terimini sadeleştir ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ Üstel fonksiyon uygulayıp v yerine geri dön ¦  ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ K değerini genel çözümde yerine yaz ¦ Ters sinüs alıp y'yi yalnız bırak}}
> arcsin'in tanım aralığı çözüm aralığını sınırlar.

? klasik
y' = (y + √(x² + y²))/x (x > 0) denklemini çözünüz ve y(1) = 0 için çözümün bir parabol olduğunu gösteriniz.
= v + xv' = v + √(1 + v²) ⇒ dv/√(1 + v²) = dx/x ⇒ ln(v + √(1 + v²)) = ln x + C ⇒ v + √(1 + v²) = Kx ⇒ y + √(x² + y²) = Kx². y(1) = 0 ⇒ 1 = K ⇒ √(x² + y²) = x² − y ⇒ x² + y² = x⁴ − 2x²y + y² ⇒ x² = x⁴ − 2x²y ⇒ 1 = x² − 2y ⇒ y = (x² − 1)/2 (parabol). Puanlama: dönüşüm 2, integral 3, sabit 2, parabol 3. {{neden: Homojen dönüşüm uygula ve türevi yaz ¦ v terimini sadeleştirip değişkenleri ayır ¦ İki tarafın integralini al ¦ İki tarafa üstel fonksiyon uygula ¦ v yerine y bölü x yazıp x ile çarp ¦  ¦ Başlangıç koşulunu yazıp K sabitini bul ¦ K değerini yazıp karekökü yalnız bırak ¦ İki tarafın karesini al ¦ İki taraftan y'nin karesini sadeleştir ¦ İki tarafı x'in karesine böl ¦ y değişkenini yalnız bırak}}
> ∫ dv/√(1 + v²) = arsinh v = ln(v + √(1 + v²)).

? klasik
y = vx dönüşümünün neden işe yaradığını genel olarak gösteriniz: M(x, y) ve N(x, y) n. dereceden homojense M dx + N dy = 0 denkleminin ayrılabilir bir denkleme dönüştüğünü kanıtlayınız.
= Homojenlik: M(x, vx) = xⁿM(1, v), N(x, vx) = xⁿN(1, v). dy = v dx + x dv. Denklem: xⁿM(1, v)dx + xⁿN(1, v)(v dx + x dv) = 0 ⇒ xⁿ ile bölünür: [M(1, v) + vN(1, v)]dx + xN(1, v)dv = 0 ⇒ dx/x + N(1, v)dv/[M(1, v) + vN(1, v)] = 0 ⇒ ayrılabilir. ∎ Puanlama: homojenlik kullanımı 4, dönüşüm 3, ayırma 3. {{neden:  ¦ y için çarpım kuralıyla diferansiyel al ¦ Homojen ifadeleri ve dy'yi denklemde yerine yaz ¦ dx ve dv terimlerini grupla ¦ x ve v değişkenlerini ayır ¦ }}
> M(1, v) + vN(1, v) = 0 olan v değerleri y = vx doğru çözümlerini verir.

## zor

? coktan
y' = (2x + y − 1)/(x − 2y + 3) denkleminde öteleme noktası (h, k) nedir?
* (−1/5, 7/5)
- (1, 1)
- (1, −1)
- (0, 1)
- (−1, 7)
> 2h + k = 1 ve h − 2k = −3.

? coktan
x²y' = x² + xy + y² denkleminin genel çözümü hangisidir?
- y = x tan(x + C)
* y = x tan(ln|x| + C)
- y = tan(ln x) + C
- arctan(y/x) = x + C
- y = x ln|x| + Cx
> xv' = 1 + v² ⇒ arctan v = ln|x| + C. {{neden: Homojen dönüşüm uygulayıp v terimini sadeleştir ¦ Değişkenleri ayırıp iki tarafın integralini al}}

? coktan
Homojen bir denklemde M(1, v) + vN(1, v) = 0 olan bir v₀ değeri varsa ne anlama gelir?
- Çözüm yoktur
- Denklem tam denklemdir
* y = v₀x doğrusu bir çözümdür (ayırırken kaybolabilir)
- Denklem doğrusaldır
- v₀ = 0 olmalıdır
> dv/(F(v) − v) ifadesinde payda sıfırdır.

? coktan
y' = (y/x)² + y/x denkleminde y = vx sonrası elde edilen ayrılabilir denklem hangisidir?
- dv/v = dx/x
- dv/(v² + v) = dx/x
- v dv = dx/x
* dv/v² = dx/x
- dv = dx/x
> xv' = v². {{neden: Homojen dönüşüm uygulayıp v terimini sadeleştir}}

? coktan
(x − y)dx + (x + y)dy = 0 denkleminin genel çözümü hangisidir?
- x² + y² = C
- arctan(y/x) = ln x
- x² − 2xy − y² = C
- xy = C
* ln(x² + y²) + 2 arctan(y/x) = C
> y' = (y − x)/(x + y): Örnek 6 ile aynı denklem.

? dy
y' = (x + 2y + 1)/(2x + 4y − 3) denklemi öteleme (x = X + h, y = Y + k) ile homojen hâle getirilebilir.
= yanlış
> Doğrular paraleldir (1·4 − 2·2 = 0); u = x + 2y dönüşümü kullanılır. {{neden: -}}

? klasik
x²y' = x² + xy + y² denklemini çözünüz ve y(1) = 0 için özel çözümü bulunuz.
= y' = 1 + v + v². v + xv' = 1 + v + v² ⇒ xv' = 1 + v² ⇒ dv/(1 + v²) = dx/x ⇒ arctan v = ln|x| + C ⇒ y = x tan(ln|x| + C). y(1) = 0 ⇒ tan C = 0 ⇒ C = 0 ⇒ y = x tan(ln x) (x > 0, |ln x| < π/2 ⇒ e^{−π/2} < x < e^{π/2}). Puanlama: dönüşüm 2, integral 3, sabit 2, aralık 3. {{neden: İki tarafı x'in karesine bölüp homojen dönüşüm uygula ¦ y' türevini v cinsinden yerine yaz ¦ İki taraftan v terimini sadeleştir ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ Tanjant alıp y'yi yalnız bırak ¦  ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ C sabitini belirle ¦ C değerini yazıp tanım aralığını belirle}}
> Tanım aralığı tan'ın tekilliklerinden belirlenir.

? klasik
y' = (2x + y − 1)/(x − 2y + 3) denklemini çözünüz.
= Kesişim: 2h + k = 1, h − 2k = −3 ⇒ h = −1/5, k = 7/5. x = X + h, y = Y + k ⇒ dY/dX = (2X + Y)/(X − 2Y) = (2 + v)/(1 − 2v). Xv' = (2 + v)/(1 − 2v) − v = (2 + 2v²)/(1 − 2v) ⇒ (1 − 2v)dv/(2(1 + v²)) = dX/X ⇒ (1/2)arctan v − (1/2)ln(1 + v²) = ln|X| + C ⇒ arctan(Y/X) − ln(X² + Y²) = C' (ln(1 + v²) + 2ln|X| = ln(X² + Y²)). Geri: arctan((y − 7/5)/(x + 1/5)) − ln((x + 1/5)² + (y − 7/5)²) = C'. Puanlama: kesişim 2, homojen denklem 2, integral 4, geri dönüşüm 2. {{neden:  ¦ Doğrusal denklem sistemini çöz ¦ Eksen öteleme dönüşümünü tanımla ¦ Öteleme sonrası homojen dönüşüm uygula ¦ v terimini karşıya atıp payda eşitle ¦ v ve X değişkenlerini ayır ¦ Kesri ikiye bölüp iki tarafın integralini al ¦ v yerine Y bölü X yazıp logaritmaları birleştir ¦ X ve Y yerine özgün değişkenleri yaz}}
> Kesirli kesişim noktalarında hesap dikkat ister; sonuç kapalı biçimde bırakılır.

? klasik
y' = (x + 2y + 1)/(2x + 4y − 3) denklemini çözünüz.
= Paralel doğrular ⇒ u = x + 2y ⇒ u' = 1 + 2y' = 1 + 2(u + 1)/(2u − 3) = (4u − 1)/(2u − 3). (2u − 3)du/(4u − 1) = dx. (2u − 3)/(4u − 1) = 1/2 − (5/2)/(4u − 1) ⇒ ∫ = u/2 − (5/8)ln|4u − 1| = x + C ⇒ (x + 2y)/2 − (5/8)ln|4x + 8y − 1| = x + C ⇒ 4(x + 2y) − 5 ln|4x + 8y − 1| = 8x + C' ⇒ 8y − 4x − 5 ln|4x + 8y − 1| = C'. Puanlama: dönüşüm 3, polinom bölmesi 3, integral 2, sonuç 2. {{neden:  ¦ Paralel doğrular için doğrusal dönüşüm tanımla ¦ Türev alıp y' ifadesini u cinsinden yaz ¦ u ve x değişkenlerini ayır ¦ Polinom bölmesiyle kesri basit terimlere ayır ¦ İki tarafın integralini al ¦ u yerine özgün ifadeyi geri yaz ¦ Paydalardan kurtulmak için iki tarafı ortak paydayla çarp ¦ Benzer terimleri bir tarafta topla}}
> Ayırırken 4u − 1 ile bölündü: 4x + 8y = 1 doğrusu da bir çözümdür (u = 1/4 sabit ⇒ u' = 0 ve sağ taraf da 0; kontrol: y' = −1/2 = (5/4)/(−5/2)).

? klasik
Bir eğrinin her noktasındaki teğetinin y eksenini kestiği noktanın orijine uzaklığı, değme noktasının orijine uzaklığına eşittir. Bu eğri ailesinin diferansiyel denklemini kurunuz ve çözünüz (x > 0).
= (x, y) noktasındaki teğet: Y − y = y'(X − x); X = 0 ⇒ Y = y − xy'. Koşul: |y − xy'| = √(x² + y²) ⇒ y − xy' = √(x² + y²) (bir işaret seçimi) ⇒ y' = (y − √(x² + y²))/x (homojen). v + xv' = v − √(1 + v²) ⇒ dv/√(1 + v²) = −dx/x ⇒ ln(v + √(1 + v²)) = −ln x + C ⇒ y + √(x² + y²) = K ⇒ √(x² + y²) = K − y ⇒ x² = K² − 2Ky ⇒ y = (K² − x²)/(2K): parabol ailesi. Puanlama: geometrik model 4, homojen denklem 2, çözüm 4. {{neden:  ¦ y ekseni kesişim koşulunu yaz ¦ Teğet denkleminde X yerine sıfır yaz ¦ Orijine uzaklık eşitliğini denklem olarak yaz ¦  ¦ y' türevini yalnız bırak ¦ Homojen dönüşüm uygula ve türevi yaz ¦ v terimini sadeleştirip değişkenleri ayır ¦ İki tarafın integralini al ¦ Üstel fonksiyon uygulayıp v yerine geri dön ¦ Karekök ifadesini yalnız bırak ¦ İki tarafın karesini alıp y'nin karesini sadeleştir ¦ y değişkenini yalnız bırak}}
> Odakları orijinde olan paraboller: yansıma özelliğinin diferansiyel denklem karşılığı.

? klasik
Homojen denklemlerde bazen y = vx yerine x = uy dönüşümü daha kolay integral verir. y² dx + (x² − xy − y²) dy = 0 denklemini x = uy dönüşümüyle çözünüz.
= x = uy ⇒ dx = u dy + y du. y²(u dy + y du) + (u²y² − uy² − y²)dy = 0 ⇒ y²[(u + u² − u − 1)dy + y du] = 0 ⇒ (u² − 1)dy + y du = 0 ⇒ du/(u² − 1) = −dy/y ⇒ (1/2)ln|(u − 1)/(u + 1)| = −ln|y| + C ⇒ (u − 1)/(u + 1) = K/y² ⇒ (x − y)/(x + y) = K/y² ⇒ y²(x − y) = K(x + y). Puanlama: dönüşüm 3, sadeleştirme 3, integral 2, sonuç 2. {{neden: Homojen dönüşüm tanımla ¦ Çarpım kuralıyla x'in diferansiyelini al ¦ x ve dx ifadelerini denklemde yerine yaz ¦ Ortak çarpan parantezine alıp terimleri grupla ¦ Ortak çarpanı ve zıt terimleri sadeleştir ¦ u ve y değişkenlerini ayır ¦ Kısmi kesirle iki tarafın integralini al ¦ Logaritma katsayısını düzenleyip üstel fonksiyon uygula ¦ u yerine x bölü y yazıp sadeleştir ¦ İçler dışlar çarpımı yap}}
> x'in y'ye göre ifadesi daha basit integral verdiğinde x = uy tercih edilir.

## kolay

? klasik
y' = (x + y)/(x − y) denklemini çözünüz.
= v + xv' = (1 + v)/(1 − v) ⇒ xv' = (1 + v²)/(1 − v) ⇒ (1 − v)dv/(1 + v²) = dx/x ⇒ arctan v − (1/2)ln(1 + v²) = ln|x| + C ⇒ arctan(y/x) = (1/2)ln(x² + y²) + C. Puanlama: dönüşüm 3, ayırma 3, integral 3, sonuç 1. {{neden: Homojen dönüşüm uygula ve türevi yaz ¦ v terimini karşıya atıp payda eşitle ¦ v ve x değişkenlerini ayır ¦ Kesri ikiye bölüp iki tarafın integralini al ¦ v yerine y bölü x yazıp logaritmaları birleştir}}
> Kutupsal biçimde θ = ln r + C: logaritmik sarmal.

## orta

? klasik
xy' = y + x cos²(y/x) denklemini çözünüz ve y(1) = π/4 için özel çözümü bulunuz.
= y' = v + cos²v ⇒ xv' = cos²v ⇒ sec²v dv = dx/x ⇒ tan v = ln|x| + C ⇒ tan(y/x) = ln|x| + C. y(1) = π/4 ⇒ tan(π/4) = 1 = C ⇒ y = x arctan(1 + ln x). Puanlama: dönüşüm 3, ayırma ve integral 4, sabit 2, açık çözüm 1. {{neden: İki tarafı x'e bölüp homojen dönüşüm uygula ¦ y' yerine dönüşümü yazıp v terimini sadeleştir ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ v yerine y bölü x yaz ¦ Başlangıç koşulunu yazıp C sabitini bul ¦ C değerini yazıp y'yi yalnız bırak}}
> cos v = 0 olan v = π/2 + kπ için y = (π/2 + kπ)x doğruları da çözümdür.

## zor

? klasik
2xy y' = x² + 3y² denklemini çözünüz ve çözüm eğrilerinin hangi aileyi oluşturduğunu belirtiniz.
= y' = (1 + 3v²)/(2v). xv' = (1 + 3v²)/(2v) − v = (1 + v²)/(2v) ⇒ 2v dv/(1 + v²) = dx/x ⇒ ln(1 + v²) = ln|x| + C ⇒ 1 + v² = Kx ⇒ (x² + y²)/x² = Kx ⇒ x² + y² = Kx³. Kontrol: türev 2x + 2yy' = 3Kx² = 3(x² + y²)/x ⇒ 2xyy' = x² + 3y² ✓. Puanlama: dönüşüm 3, integral 3, sonuç 2, kontrol 2. {{neden: y' türevini çekip homojen dönüşüm uygula ¦ v terimini karşıya atıp payda eşitle ¦ v ve x değişkenlerini ayır ¦ İki tarafın integralini al ¦ İki tarafa üstel fonksiyon uygula ¦ v yerine y bölü x yazıp payda eşitle ¦ İki tarafı x'in karesiyle çarp ¦ Kapalı türev alıp K değerini yerine yaz ¦ İki tarafı x ile çarpıp düzenle}}
> Bu bir Bernoulli denklemi olarak da çözülebilir (6. hafta).
