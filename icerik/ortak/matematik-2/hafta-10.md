# 10. Hafta: Yönlü Türev, Gradyan ve Teğet Düzlem

## kolay

? coktan
f(x, y) = x²y + 3xy² için ∇f(1, 2) nedir?
* ⟨16, 13⟩
- ⟨13, 16⟩
- ⟨4, 13⟩
- ⟨16, 7⟩
- ⟨2, 12⟩
> f_x = 2xy + 3y² = 16, f_y = x² + 6xy = 13. {{neden: Gradyan bileşenleri için kısmi türevleri alıp noktada değerlendir}}

? coktan
Bir fonksiyonun bir noktada en hızlı arttığı yön hangisidir?
- −∇f
* ∇f
- ∇f'ye dik yön
- x ekseni yönü
- Her yön eşittir
> D_u f = |∇f| cos θ, θ = 0'da en büyük.

? coktan
Yönlü türev D_u f hesaplanırken u vektörü için hangisi gereklidir?
- Herhangi bir vektör olabilir
- ∇f'ye dik olmalıdır
* Birim vektör olmalıdır
- x eksenine paralel olmalıdır
- Uzunluğu 2 olmalıdır
> Aksi hâlde sonuç vektörün uzunluğuyla çarpılır.

? coktan
Gradyan vektörü seviye eğrisine göre nasıldır?
- Paraleldir
- 45° açı yapar
- Teğettir
* Diktir
- İlişkisizdir
> Seviye eğrisi boyunca f değişmez.

? coktan
F(x, y, z) = x² + y² + z² yüzeyinin (1, 2, 2) noktasındaki normal vektörü hangisidir?
- ⟨1, 1, 1⟩
- ⟨1, 4, 4⟩
- ⟨2, 2, 2⟩
- ⟨0, 0, 1⟩
* ⟨2, 4, 4⟩
> ∇F = ⟨2x, 2y, 2z⟩. {{neden: Yüzey normali için gradyan vektörünü kısmi türevlerle oluştur}}

? dy
Bir noktada en büyük yönlü türev değeri |∇f|'dir.
= doğru
> cos θ = 1 iken.

? klasik
f(x, y) = x²y + 3xy² fonksiyonunun (1, 2) noktasında (a) gradyanını, (b) u = ⟨3/5, 4/5⟩ yönündeki yönlü türevini, (c) en büyük artış hızını ve yönünü bulunuz.
= (a) f_x = 2xy + 3y² = 4 + 12 = 16; f_y = x² + 6xy = 1 + 12 = 13 ⇒ ∇f = ⟨16, 13⟩. (b) D_u f = 16 · 3/5 + 13 · 4/5 = (48 + 52)/5 = 20. (c) Yön ∇f = ⟨16, 13⟩ (birim: ⟨16, 13⟩/√425), hız |∇f| = √(256 + 169) = √425 = 5√17 ≈ 20,6. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: x kısmi türevini alıp noktada değerlendir ¦ y kısmi türevini alıp noktada değerlendir ¦ Kısmi türevleri gradyan vektörünün bileşenleri olarak yaz ¦ Gradyan ile birim yön vektörünün iç çarpımını al ¦ En büyük artış için gradyan yönünü ve normunu kullan}}
> (b)'deki değer en büyük değere (20,6) çok yakın çünkü u, ∇f'ye yakın bir yöndür.

? klasik
f(x, y) = x eʸ + cos(xy) fonksiyonunun (2, 0) noktasında v = ⟨3, −4⟩ yönündeki yönlü türevini bulunuz.
= f_x = eʸ − y sin(xy) ⇒ (2, 0): 1; f_y = x eʸ − x sin(xy) ⇒ 2. ∇f = ⟨1, 2⟩. |v| = 5 ⇒ u = ⟨3/5, −4/5⟩. D_u f = 3/5 − 8/5 = −1. Puanlama: türevler 4, birim vektör 3, sonuç 3. {{neden: x değişkenine göre kısmi türev al ¦ f_x türevini noktada değerlendir ve f_y türevini al ¦ f_y değerini noktada bulup gradyan vektörünü oluştur ¦ Yön vektörünü birimleştirmek için normunu bul ¦ Vektörü kendi normuna bölerek birim vektör elde et ¦ Gradyan ile birim vektörün iç çarpımını al}}
> Negatif sonuç, bu yönde fonksiyonun azaldığını gösterir.

? klasik
Bir levhadaki sıcaklık T(x, y) = 100 − x² − 2y² (°C) ile verilmektedir. (3, 1) noktasındaki bir böcek en hızlı ısınmak için hangi yönde gitmelidir? Bu yöndeki ısınma hızı nedir? Hangi yönlerde sıcaklık değişmez?
= ∇T = ⟨−2x, −4y⟩ = ⟨−6, −4⟩. En hızlı ısınma yönü ⟨−6, −4⟩ (birim: ⟨−3, −2⟩/√13), hız |∇T| = √52 = 2√13 ≈ 7,21 °C/birim. Değişimin sıfır olduğu yönler ∇T'ye dik: ±⟨2, −3⟩/√13 (eş sıcaklık eğrisinin teğeti). Puanlama: gradyan 3, yön ve hız 4, dik yönler 3. {{neden: Kısmi türevlerle gradyanı alıp noktada değerlendir}}
> Böcek her an gradyan yönünde giderse merkez (0, 0)'daki en sıcak noktaya ulaşır.

? klasik
f(x, y, z) = xyz fonksiyonunun (1, 2, 3) noktasında v = ⟨1, −2, 2⟩ yönündeki yönlü türevini ve bu noktadaki en büyük yönlü türevi bulunuz.
= ∇f = ⟨yz, xz, xy⟩ = ⟨6, 3, 2⟩. |v| = 3 ⇒ u = ⟨1, −2, 2⟩/3. D_u f = (6 − 6 + 4)/3 = 4/3. En büyük: |∇f| = √(36 + 9 + 4) = 7, yön ⟨6, 3, 2⟩/7. Puanlama: gradyan 3, yönlü türev 4, en büyük 3. {{neden: Üç kısmi türevi alıp verilen noktada gradyanı oluştur ¦ Yön vektörünün normunu bul ¦ Yön vektörünü normuna bölerek birim vektör yap ¦ Gradyan ile birim vektörün iç çarpımını al ¦ En büyük yönlü türev için gradyanın normunu ve birim yönünü al}}
> Üç değişkende de formüller aynıdır.

? klasik
x² + y² + z² = 9 küresinin (1, 2, 2) noktasındaki teğet düzleminin ve normal doğrusunun denklemlerini bulunuz.
= F = x² + y² + z², ∇F = ⟨2, 4, 4⟩ (veya ⟨1, 2, 2⟩). Teğet düzlem: 1(x − 1) + 2(y − 2) + 2(z − 2) = 0 ⇒ x + 2y + 2z = 9. Normal doğru: x = 1 + t, y = 2 + 2t, z = 2 + 2t (orijinden geçer: t = −1). Puanlama: normal 3, düzlem 4, doğru 3. {{neden: Seviye yüzeyi tanımlayıp gradyanla normal vektörü bul ¦ Normal vektör ve nokta ile düzlem denklemini kur ¦ Parantezleri açıp sabitleri sağ tarafta topla ¦ Nokta ve normal vektörle doğrunun parametrik denklemini yaz}}
> Kürenin normali her zaman merkezden geçer; teğet düzlem yarıçapa diktir.

? klasik
z = 4 − x² − y² paraboloidinin (1, 1, 2) noktasındaki teğet düzlemini bulunuz ve bu düzlemi kullanarak z(1,1; 0,9) değerini yaklaşık hesaplayınız.
= z_x = −2x = −2, z_y = −2y = −2. Teğet: z − 2 = −2(x − 1) − 2(y − 1) ⇒ z = −2x − 2y + 6. z(1,1; 0,9) ≈ −2,2 − 1,8 + 6 = 2,0; gerçek: 4 − 1,21 − 0,81 = 1,98. Puanlama: türevler 3, düzlem 4, yaklaşım 3. {{neden: Kısmi türevleri alıp verilen noktada değerlendir ¦ Teğet düzlem formülüne nokta ve kısmi türevleri yerleştir ¦ Parantezleri açıp z değişkenini yalnız bırak ¦ Yaklaşım noktasını teğet düzlem denkleminde yerine koy ¦ Gerçek değeri paraboloid denkleminden bul}}
> x ve y'deki değişimler zıt yönde olduğundan doğrusal terimler birbirini götürmüştür.

? klasik
f(x, y) = ln(x² + y²) fonksiyonunun (1, 1) noktasındaki gradyanını bulunuz. Gradyanın bu noktadaki seviye eğrisine dik olduğunu gösteriniz.
= f_x = 2x/(x² + y²) = 1, f_y = 2y/(x² + y²) = 1 ⇒ ∇f = ⟨1, 1⟩, |∇f| = √2. Seviye eğrisi ln(x² + y²) = ln 2 ⇒ x² + y² = 2 çemberi; (1, 1)'deki teğeti ⟨−1, 1⟩ yönündedir (yarıçapa dik). ⟨1, 1⟩ · ⟨−1, 1⟩ = 0 ⇒ dik ✓. Puanlama: gradyan 4, seviye eğrisi 3, diklik 3. {{neden: Logaritmanın kısmi türevlerini alıp noktada değerlendir ¦ Kısmi türevlerle gradyanı ve normunu yaz ¦ Fonksiyonu verilen noktadaki değerine eşitle ¦ Logaritmayı kaldırıp çemberin teğet yönünü yarıçapa dik seç ¦ Gradyan ile teğet vektörünün iç çarpımını al ¦ İç çarpım sıfır olduğu için iki vektör diktir}}
> Radyal simetrik fonksiyonlarda gradyan yarıçap doğrultusundadır.

## orta

? coktan
f(x, y) = x eʸ + cos(xy) için (2, 0)'da ⟨3, −4⟩ yönündeki yönlü türev nedir?
* −1
- 1
- 5
- −5
- 11/5
> ∇f = ⟨1, 2⟩, u = ⟨3, −4⟩/5. {{neden: Gradyanı ve birim yön vektörünü iç çarpım için hazırla}}

? coktan
T = 100 − x² − 2y² için (3, 1)'deki en büyük ısınma hızı nedir?
- √13
* 2√13
- 52
- 10
- 6
> |⟨−6, −4⟩|.

? coktan
x²/4 + y² + z²/9 = 3 elipsoidinin (−2, 1, −3) noktasındaki teğet düzlemi hangisidir?
- −x + 2y − z = 7
- 3x − 6y + 2z = 18
* 3x − 6y + 2z = −18
- x + y + z = −4
- −2x + y − 3z = 3
> ∇F = ⟨−1, 2, −2/3⟩. {{neden: Teğet düzlemin normal vektörü için yüzey gradyanını noktada bul}}

? coktan
f = xyz için (1, 2, 3)'teki en büyük yönlü türev nedir?
- 6
- 11
- √14
* 7
- 4/3
> |⟨6, 3, 2⟩|.

? coktan
f(x, y) = x² + 2y² için (2, 1)'de hangi yönde yönlü türev 0'dır?
- ⟨1, 1⟩/√2
- ⟨2, 1⟩/√5
- ⟨1, 0⟩
- ⟨0, 1⟩
* ⟨1, −1⟩/√2
> ∇f = ⟨4, 4⟩'e dik yön.

? dy
∇f(P) = 0 ise P noktasında tüm yönlü türevler sıfırdır.
= doğru
> D_u f = ∇f · u = 0. {{neden: Yönlü türev formülünde sıfır gradyanın iç çarpımı sıfırdır}}

? klasik
x²/4 + y² + z²/9 = 3 elipsoidinin (−2, 1, −3) noktasındaki teğet düzleminin ve normal doğrusunun denklemlerini bulunuz.
= Kontrol: 1 + 1 + 1 = 3 ✓. ∇F = ⟨x/2, 2y, 2z/9⟩ = ⟨−1, 2, −2/3⟩. Teğet: −(x + 2) + 2(y − 1) − (2/3)(z + 3) = 0; 3 ile çarpınca −3x − 6 + 6y − 6 − 2z − 6 = 0 ⇒ 3x − 6y + 2z = −18. Normal doğru: x = −2 − t, y = 1 + 2t, z = −3 − (2/3)t (veya doğrultu ⟨−3, 6, −2⟩). Puanlama: gradyan 3, düzlem 4, doğru 3. {{neden: Noktanın elipsoit üzerinde olduğunu yerine koyarak doğrula ¦ Kısmi türevlerle normal vektörü noktada bul ¦ Normal vektör ve nokta ile teğet düzlem denklemini kur ¦ Kesirden kurtulmak için denklemi genişletip parantezleri aç ¦ Benzer sabitleri toplayıp işaretleri düzenle ¦ Nokta ve normal vektörle parametrik doğru denklemini yaz}}
> Normalin katlarıyla çalışmak (⟨−3, 6, −2⟩) kesirlerden kurtarır.

? klasik
f(x, y) = x² + 2y² fonksiyonunun (2, 1)'deki gradyanını bulunuz. Bu noktada (a) yönlü türevin en büyük, (b) en küçük, (c) sıfır olduğu birim vektörleri ve değerleri belirtiniz. (d) θ = 60° açısı yönündeki yönlü türevi hesaplayınız.
= ∇f = ⟨2x, 4y⟩ = ⟨4, 4⟩, |∇f| = 4√2. (a) u = ⟨1, 1⟩/√2, D = 4√2. (b) u = −⟨1, 1⟩/√2, D = −4√2. (c) u = ±⟨1, −1⟩/√2, D = 0. (d) u = ⟨1/2, √3/2⟩ ⇒ D = 2 + 2√3 ≈ 5,46. Puanlama: gradyan 2, (a) 2, (b) 2, (c) 2, (d) 2. {{neden: Kısmi türevlerle gradyanı noktada bulup normunu al ¦ En büyük yönlü türev için gradyan yönünü ve normunu al ¦ En küçük yönlü türev için gradyanın ters yönünü al ¦ Sıfır türev için gradyana dik birim vektörleri seç ¦ Verilen açının kosinüs ve sinüsüyle birim vektörü oluştur ¦ Gradyan ile bu birim vektörün iç çarpımını al}}
> (d)'nin değeri en büyük değerden (≈ 5,66) küçüktür; 60° yönü gradyanla 15° açı yapar.

? klasik
x² + y² + z² = 9 küresi ile z = x² + y² − 3 paraboloidi (2, 1, 2) noktasında kesişmektedir. Bu noktada yüzeyler arasındaki açıyı bulunuz ve kesişim eğrisinin teğet doğrusunun denklemini yazınız.
= Kontrol: 4 + 1 + 4 = 9 ✓; 4 + 1 − 3 = 2 ✓. n₁ = ∇(x² + y² + z²) = ⟨4, 2, 4⟩; n₂ = ∇(x² + y² − z) = ⟨4, 2, −1⟩. cos θ = (16 + 4 − 4)/(6 · √21) = 16/(6√21) ≈ 0,582 ⇒ θ ≈ 54,4°. Teğet doğrultu n₁ × n₂ = ⟨2 · (−1) − 4 · 2, 4 · 4 − 4 · (−1), 4 · 2 − 2 · 4⟩ = ⟨−10, 20, 0⟩ ∥ ⟨−1, 2, 0⟩. Doğru: x = 2 − t, y = 1 + 2t, z = 2. Puanlama: normaller 3, açı 3, teğet doğru 4. {{neden: Noktanın küre üzerinde olduğunu yerine koyarak doğrula ¦ Noktanın paraboloid üzerinde olduğunu doğrula ¦ İlk yüzeyin normalini gradyanla noktada bul ¦ İkinci yüzeyi kapalı yazıp gradyanla normalini bul ¦ İki normal vektör arasında iç çarpım açı formülünü uygula ¦ Ters kosinüs ile iki yüzey arasındaki açıyı bul ¦ İki normale dik kesişim teğeti için vektörel çarpım al ¦ Nokta ve sadeleşmiş doğrultu vektörüyle parametrik doğruyu yaz}}
> Kesişim eğrisi her iki yüzeyde de yer aldığından teğeti iki normale de diktir.

? klasik
Bir dağın yüksekliği h(x, y) = 1000 − 0,01x² − 0,02y² (m) ile verilmektedir (x doğu, y kuzey, metre). (100, 50) noktasında duran bir yürüyüşçü için (a) doğuya, (b) kuzeydoğuya yürürken yüksekliğin değişim hızını bulunuz. (c) En dik çıkış yönü ve eğimi nedir? (d) Yağmur suyu hangi yönde akar?
= ∇h = ⟨−0,02x, −0,04y⟩ = ⟨−2, −2⟩. (a) u = ⟨1, 0⟩ ⇒ −2 m/m (iniş). (b) u = ⟨1, 1⟩/√2 ⇒ −4/√2 = −2√2 ≈ −2,83 m/m. (c) Yön ∇h = ⟨−2, −2⟩, yani güneybatı (zirveye doğru); eğim |∇h| = 2√2 ≈ 2,83 m/m. (d) Su en hızlı iniş yönünde akar: −∇h = ⟨2, 2⟩ (kuzeydoğu). Puanlama: gradyan 2, (a) 2, (b) 2, (c) 2, (d) 2. {{neden: Yüksekliğin kısmi türevleriyle gradyanı noktada bul ¦ Doğu yönünü birim vektör olarak yaz ¦ Gradyan ile doğu birim vektörünün iç çarpımını al ¦ Kuzeydoğu yönünü birim vektör olarak yaz ¦ Gradyan ile kuzeydoğu birim vektörünün iç çarpımını al ¦ En dik çıkış için gradyan vektörünün yönünü seç ¦ En dik çıkış eğimi için gradyanın normunu al}}
> Gerçek haritalarda ölçek gereği eğimler çok daha küçüktür; burada sayılar kolaylık için seçilmiştir.

? klasik
f(x, y) fonksiyonunun P noktasında ⟨1, 0⟩ yönündeki yönlü türevi 3, ⟨0, 1⟩ yönündeki yönlü türevi −4'tür. (a) ∇f(P)'yi bulunuz. (b) ⟨3, 4⟩ yönündeki yönlü türevi hesaplayınız. (c) Yönlü türevin 5 olduğu bir yön var mıdır? 6 olabilir mi?
= (a) D₍₁,₀₎f = f_x = 3, D₍₀,₁₎f = f_y = −4 ⇒ ∇f = ⟨3, −4⟩. (b) u = ⟨3/5, 4/5⟩ ⇒ (9 − 16)/5 = −7/5. (c) |∇f| = 5 en büyük değerdir: u = ⟨3, −4⟩/5 yönünde tam 5'tir; 6 olamaz çünkü D_u f ≤ |∇f| = 5. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Eksen yönlerindeki yönlü türevleri kısmi türevlere eşitle ¦ Kısmi türevlerle gradyan vektörünü oluştur ¦ Verilen yön vektörünü normuna bölerek birimleştir ¦ Gradyan ile birim yön vektörünün iç çarpımını al ¦ En büyük yönlü türev gradyanın normuna ve yönüne eşittir ¦ }}
> İki bağımsız yöndeki yönlü türevler gradyanı tamamen belirler.

? klasik
T(x, y) = 100 − x² − 2y² sıcaklık alanında (3, 1)'den başlayan bir böcek her an sıcaklığın en hızlı arttığı yönde hareket etmektedir. Böceğin izlediği yolun denklemini bulunuz.
= Hareket yönü ∇T = ⟨−2x, −4y⟩ ⇒ dx/dt = −2kx, dy/dt = −4ky ⇒ dy/dx = 2y/x ⇒ dy/y = 2 dx/x ⇒ ln|y| = 2 ln|x| + C ⇒ y = Cx². (3, 1) ⇒ C = 1/9 ⇒ y = x²/9 (x 3'ten 0'a giderken böcek (0, 0)'a yaklaşır). Puanlama: diferansiyel denklem 4, çözüm 4, başlangıç koşulu 2. {{neden: En hızlı ısınma yönü için sıcaklığın gradyanını al ¦ Hız vektörünü gradyanla orantılı olacak şekilde yaz ¦ Zaman parametresini yok etmek için bileşenleri oranla ¦ Ayrılabilir diferansiyel denklemde değişkenleri iki tarafa ayır ¦ İki tarafın belirsiz integralini al ¦ Logaritma kuralları ve üstel fonksiyonla y değişkenini yalnız bırak ¦  ¦ Başlangıç noktasını yerine koyup integral sabitini belirle ¦ Bulunan sabiti genel çözüme yerleştir}}
> Bu yollar seviye eğrilerine (elipslere) her noktada diktir (dik yörüngeler).

? klasik
xy + yz + zx = 11 yüzeyinin (1, 2, 3) noktasındaki teğet düzlemini ve normal doğrusunu bulunuz. Teğet düzlemin eksenleri kestiği noktaları belirleyiniz.
= Kontrol: 2 + 6 + 3 = 11 ✓. ∇F = ⟨y + z, x + z, x + y⟩ = ⟨5, 4, 3⟩. Teğet: 5(x − 1) + 4(y − 2) + 3(z − 3) = 0 ⇒ 5x + 4y + 3z = 22. Normal doğru: x = 1 + 5t, y = 2 + 4t, z = 3 + 3t. Eksen kesimleri: x = 22/5, y = 22/4 = 11/2, z = 22/3. Puanlama: gradyan 3, düzlem 3, doğru 2, kesimler 2. {{neden: Noktanın yüzey üzerinde olduğunu yerine koyarak doğrula ¦ Kısmi türevlerle normal vektörü noktada bul ¦ Normal vektör ve nokta ile teğet düzlem denklemini kur ¦ Parantezleri açıp sabitleri sağ tarafta topla ¦ Nokta ve normal vektörle parametrik doğru denklemini yaz ¦ Her eksen için diğer iki değişkeni sıfır yapıp çöz}}
> Eksen kesimleri düzlemi çizmek için en kolay üç noktadır.

## zor

? coktan
x² + y² + z² = 9 ve z = x² + y² − 3 yüzeyleri arasındaki (2, 1, 2)'deki açının kosinüsü nedir?
* 8√21/63
- 1/2
- 16/21
- 2/3
- 0
> 16/(6√21).

? coktan
f(x, y) = x² − y²'nin (1, 1) noktasından geçen seviye eğrisi ile ∇f için hangisi doğrudur?
- Seviye eğrisi x = y doğrusudur ve ∇f ona paraleldir
* Seviye eğrisi x² − y² = 0'dır ve ∇f = ⟨2, −2⟩ eğrinin teğetine diktir
- ∇f = 0'dır
- Seviye eğrisi çemberdir
- ∇f = ⟨2, 2⟩
> (1, 1) x² = y² üzerinde; teğet ⟨1, 1⟩.

? coktan
z = f(x, y) yüzeyinin bir noktadaki teğet düzlemi yatay ise hangisi doğrudur?
- f_x = f_y = 1
- f = 0
* ∇f = 0
- f_xx = 0
- Yüzey düzlemdir
> Normal ⟨f_x, f_y, −1⟩ = ⟨0, 0, −1⟩.

? coktan
Elektrik potansiyeli V(x, y, z) = 1/√(x² + y² + z²) ise E = −∇V alanı (1, 0, 0)'da nedir?
- ⟨−1, 0, 0⟩
- ⟨0, 0, 0⟩
- ⟨1/2, 0, 0⟩
* ⟨1, 0, 0⟩
- ⟨1, 1, 1⟩
> ∇V = −⟨x, y, z⟩/r³. {{neden: Potansiyelin gradyanını zincir kuralıyla alıp negatifini E için hazırla}}

? coktan
f(x, y) = √(x² + y²)'nin (0, 0)'da yönlü türevi için, D_u f = lim (h → 0⁺) [f(hu) − f(0, 0)]/h tanımıyla, hangisi doğrudur?
- Tüm yönlerde 0'dır
- Hiçbir yönde yoktur
- Gradyan ⟨1, 1⟩'dir
- Gradyan ⟨0, 0⟩'dır
* Her yönde 1'dir ama gradyan yoktur (f orada türevlenemez)
> D_u f = lim (f(hu) − 0)/h = 1 (h → 0⁺ tanımıyla); f_x(0, 0) ise yoktur. {{neden: Orijinde yönlü türevi doğrudan limit tanımından incele}}

? dy
Bir yüzeyin z = f(x, y) grafiği için normal vektör ⟨f_x, f_y, −1⟩ olarak alınabilir.
= doğru
> F = f(x, y) − z'nin gradyanı.

? klasik
Yönlü türev formülü D_u f = ∇f · u'yu, g(h) = f(x₀ + ha, y₀ + hb) (u = ⟨a, b⟩ birim) fonksiyonuna zincir kuralı uygulayarak türetiniz. Ardından D_u f'nin en büyük değerinin |∇f| olduğunu ve bu değerin u = ∇f/|∇f| yönünde alındığını gösteriniz.
= D_u f = g'(0). Zincir kuralı: g'(h) = f_x · a + f_y · b (x = x₀ + ha, y = y₀ + hb) ⇒ g'(0) = f_x(x₀, y₀)a + f_y(x₀, y₀)b = ∇f · u. ∇f · u = |∇f||u| cos θ = |∇f| cos θ (|u| = 1); en büyük değer cos θ = 1, yani θ = 0 ⇒ u, ∇f ile aynı yönde: u = ∇f/|∇f|, değer |∇f|. Puanlama: türetme 5, maksimum 5.
> Aynı mantıkla en küçük değer −|∇f| ve sıfır değer ∇f'ye dik yönlerde alınır.

? klasik
x² + y² = 5 silindiri ile x + y + z = 6 düzleminin kesişim eğrisinin (1, 2, 3) noktasındaki teğet doğrusunun parametrik denklemini bulunuz. Ayrıca bu noktada silindirin teğet düzlemini yazınız.
= n₁ = ∇(x² + y²) = ⟨2x, 2y, 0⟩ = ⟨2, 4, 0⟩; n₂ = ⟨1, 1, 1⟩. Teğet doğrultu n₁ × n₂ = ⟨4 · 1 − 0 · 1, 0 · 1 − 2 · 1, 2 · 1 − 4 · 1⟩ = ⟨4, −2, −2⟩ ∥ ⟨2, −1, −1⟩. Doğru: x = 1 + 2t, y = 2 − t, z = 3 − t. Silindirin teğet düzlemi: 2(x − 1) + 4(y − 2) = 0 ⇒ x + 2y = 5 (z'den bağımsız, dikey düzlem). Puanlama: normaller 3, teğet doğru 4, düzlem 3. {{neden: Silindirin normal vektörünü gradyanla bulup noktayı yerine koy ¦ Düzlemin normal vektörünü katsayılardan oku ¦ İki normalin vektörel çarpımıyla teğet doğrultuyu bul ve sadeleştir ¦ Nokta ve doğrultuyla doğruyu, normalle teğet düzlemi yaz ¦ Düzlem denklemini açıp sadeleştir}}
> Kontrol: doğrultu ⟨2, −1, −1⟩ · n₂ = 0 ve · n₁ = 4 − 4 = 0 ✓.

? klasik
x² + 2y² + 3z² = 21 elipsoidinin hangi noktalarında teğet düzlem x + 4y + 6z = 30 düzlemine paraleldir? Bu noktalardaki teğet düzlemlerin denklemlerini yazınız.
= ∇F = ⟨2x, 4y, 6z⟩ ∥ ⟨1, 4, 6⟩ ⇒ 2x = λ, 4y = 4λ, 6z = 6λ ⇒ x = λ/2, y = λ, z = λ. Elipsoide yaz: λ²/4 + 2λ² + 3λ² = 21 ⇒ (21/4)λ² = 21 ⇒ λ = ±2 ⇒ noktalar (1, 2, 2) ve (−1, −2, −2). Teğet düzlemler: x + 4y + 6z = 1 + 8 + 12 = 21 ve x + 4y + 6z = −21. Puanlama: paralellik koşulu 3, λ 3, noktalar 2, düzlemler 2. {{neden: Elipsoidin gradyanını düzlemin normal vektörüne paralel yap ¦ Paralellik koşulundan bileşenleri λ çarpanıyla eşitle ¦ Değişkenleri λ cinsinden yazıp elipsoid denklemine yerleştir ¦ Benzer terimleri topla ¦ İki tarafı sadeleştirip karekök al ¦ Bulunan λ değerlerini koordinat ifadelerinde yerine koy ¦ Noktaları paralel düzlem denklemine yazıp sabit terimleri bul}}
> Verilen düzlem (= 30) elipsoidi kesmez; teğet düzlemler ±21 düzeyindedir.

? klasik
Elektrik potansiyeli V(x, y, z) = 5x² − 3xy + xyz (volt) ile verilmektedir. (a) P(3, 4, 5) noktasında v = ⟨1, 1, −1⟩ yönündeki değişim hızını bulunuz. (b) V'nin P'de en hızlı arttığı yön ve bu yöndeki hız nedir? (c) Elektrik alanı E = −∇V'yi P'de hesaplayınız.
= ∇V = ⟨10x − 3y + yz, −3x + xz, xy⟩ = ⟨30 − 12 + 20, −9 + 15, 12⟩ = ⟨38, 6, 12⟩. (a) u = ⟨1, 1, −1⟩/√3 ⇒ (38 + 6 − 12)/√3 = 32/√3 ≈ 18,48 V/birim. (b) Yön ⟨38, 6, 12⟩, hız √(1444 + 36 + 144) = √1624 = 2√406 ≈ 40,3. (c) E = ⟨−38, −6, −12⟩. Puanlama: gradyan 3, (a) 3, (b) 2, (c) 2. {{neden: Potansiyelin kısmi türevlerini alıp P noktasını yerine koy ¦ Yön vektörünü boyuna bölerek birim vektör yap ¦ Gradyan ile birim vektörün iç çarpımıyla yönlü türevi bul ¦ En hızlı artış yönü gradyandır, hızı gradyanın büyüklüğüdür ¦ Elektrik alanı için gradyanın ters işaretlisini al}}
> Elektrik alanı potansiyelin en hızlı azaldığı yönü gösterir.

? klasik
f(x, y) = x² − xy + y² fonksiyonunun (1, −1) noktasında, (a) en hızlı artış yönünü ve hızını, (b) değerinin hiç değişmediği yönleri bulunuz. (c) Bu noktadan geçen seviye eğrisinin denklemini yazınız ve (b)'deki yönlerin bu eğriye teğet olduğunu doğrulayınız.
= ∇f = ⟨2x − y, −x + 2y⟩ = ⟨3, −3⟩. (a) Yön ⟨1, −1⟩/√2, hız 3√2 ≈ 4,24. (b) ∇f'ye dik: ±⟨1, 1⟩/√2. (c) f(1, −1) = 1 + 1 + 1 = 3 ⇒ x² − xy + y² = 3 (elips). Kapalı türev: (2x − y) + (−x + 2y)y' = 0 ⇒ y' = −(2x − y)/(2y − x) = −3/(−3) = 1 ⇒ teğet doğrultu ⟨1, 1⟩ ✓. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Kısmi türevlerle gradyanı bulup verilen noktayı yerine koy ¦ Gradyanı birim vektöre çevir, hızı büyüklüğü olarak al ¦ Seviye eğrisinin sabitini bulmak için noktayı fonksiyona yaz ¦ Fonksiyonu bulunan sabite eşitleyip seviye eğrisini yaz ¦ Seviye eğrisinin x'e göre kapalı türevini al ¦ Türevden y' ifadesini çekip noktayı yerine koy ¦ Eğimden teğet vektörü yazıp gradyana dik olduğunu doğrula}}
> Değişimin sıfır olduğu yön her zaman seviye eğrisinin teğetidir.

? klasik
Bir fabrikanın kârı K(x, y) = 4x + 6y − x² − y² + xy (bin TL; x, y iki ürünün üretim miktarı, yüz birim) ile modellenmektedir. Şu an üretim (2, 3)'tedir. (a) Kârı en hızlı artırmak için üretim hangi oranlarda değiştirilmelidir? (b) Yalnızca x artırılırsa kâr hangi hızla değişir? (c) ∇K = 0 olan noktayı bulup yorumlayınız.
= ∇K = ⟨4 − 2x + y, 6 − 2y + x⟩ = ⟨4 − 4 + 3, 6 − 6 + 2⟩ = ⟨3, 2⟩. (a) x ve y, 3 : 2 oranında artırılmalıdır (birim yön ⟨3, 2⟩/√13); artış hızı √13 ≈ 3,6 bin TL/birim. (b) K_x = 3 bin TL/yüz birim. (c) 4 − 2x + y = 0 ve 6 + x − 2y = 0 ⇒ y = 2x − 4 ⇒ 6 + x − 4x + 8 = 0 ⇒ x = 14/3, y = 16/3. Bu noktada her yönde yönlü türev 0'dır; gelecek hafta göreceğimiz ikinci türev testiyle bunun en büyük kâr noktası olduğu gösterilir (K_xx = −2 < 0, D = 4 − 1 = 3 > 0). Puanlama: gradyan 2, (a) 3, (b) 2, (c) 3. {{neden: Kâr fonksiyonunun kısmi türevlerini alıp mevcut üretim noktasını yaz ¦ En hızlı artış hızı için gradyanın büyüklüğünü al ¦ Yalnızca x değiştiğinden gradyanın ilk bileşenini oku ¦ Kritik nokta için her iki kısmi türevi sıfıra eşitle ¦ İlk denklemden y değişkenini yalnız bırak ¦ Bulunan y ifadesini ikinci denklemde yerine koy ¦ Denklemden x'i çözüp y değerini bul}}
> Gradyan inişi/çıkışı, optimizasyon algoritmalarının temelidir.
