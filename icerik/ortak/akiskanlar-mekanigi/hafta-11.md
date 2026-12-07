# 11. Hafta: Akışkan Akışının Diferansiyel Analizi

## kolay

? coktan
Sıkıştırılamaz bir akış için diferansiyel süreklilik denklemi hangisidir?
- ∂ρ/∂t = 0
* ∇·V⃗ = 0
- ∇ × V⃗ = 0
- DV⃗/Dt = 0
- ∇P = 0
> ∂u/∂x + ∂v/∂y + ∂w/∂z = 0.

? coktan
Akım fonksiyonu ψ = 3xy (m²/s) olan akışta x yönündeki hız bileşeni u nedir?
- 3y
* 3x
- −3x
- −3y
- 3xy
> u = ∂ψ/∂y = 3x.

? coktan
Couette akışında viskozitesi 0,2 Pa·s olan yağ 1 mm aralıklı levhalar arasındadır; üst levha 2 m/s ile hareket ediyor. Kayma gerilmesi kaç Pa'dır?
- 0,4
- 40
* 400
- 4000
- 200
> τ = μU/h = 0,2·2/0,001.

? coktan
Laminer boru akışında Re = 800 ise Darcy sürtünme katsayısı kaçtır?
- 0,8
* 0,08
- 0,032
- 0,064
- 12,5
> f = 64/Re = 64/800.

? coktan
Hagen–Poiseuille akışında ortalama hızın maksimum hıza oranı kaçtır?
- 2/3
* 1/2
- 1
- 1/3
- 0,82
> Paraboloit profilde V = u_max/2.

? dy
Navier–Stokes denklemleri sıkıştırılamaz Newton tipi akışkanlar için Cauchy denkleminin özel bir hâlidir.
= doğru
> Gerilmeler τ_ij = 2με_ij ile hıza bağlanınca elde edilir.

? dy
Akım fonksiyonunun sabit olduğu eğriler eş basınç eğrileridir.
= yanlış
> ψ = sabit eğrileri akım çizgileridir.

? dy
Hagen–Poiseuille akışında aynı basınç gradyeni altında boru çapı iki katına çıkarsa debi 16 katına çıkar.
= doğru
> V̇ ∝ D⁴.

? klasik
Hız alanı u = 2x + y, v = x − 2y, w = 0 (m/s) ile veriliyor. Bu alanın sıkıştırılamaz bir akışı temsil edip edemeyeceğini denetleyiniz.
= ∂u/∂x + ∂v/∂y = 2 + (−2) = 0 ⇒ süreklilik sağlanır; sıkıştırılamaz akışı temsil edebilir. Puanlama: türevler 3, sonuç 3.
> Sıkıştırılamaz akışta ∇·V⃗ = 0 her an sağlanmalıdır.

? klasik
Akım fonksiyonu ψ = 4x²y (m²/s) ile veriliyor. Hız bileşenlerini bulunuz ve sürekliliği denetleyiniz.
= u = ∂ψ/∂y = 4x², v = −∂ψ/∂x = −8xy. ∂u/∂x + ∂v/∂y = 8x − 8x = 0 ✓ (akım fonksiyonu tanımı gereği). Puanlama: u 2, v 2, denetim 2.
> İşarete dikkat: v = −∂ψ/∂x.

? klasik
Sıkıştırılamaz akış için Navier–Stokes denklemini vektörel biçimde yazınız ve her terimin fiziksel anlamını açıklayınız.
= ρ(∂V⃗/∂t + (V⃗·∇)V⃗) = −∇P + ρg⃗ + μ∇²V⃗. Sol taraf birim hacim başına kütle × ivme (yerel ve taşınım ivmesi). −∇P basınç kuvveti, ρg⃗ yerçekimi kuvveti, μ∇²V⃗ viskoz kuvvettir (momentumun viskoz yayılımı). Puanlama: denklem 2, terimler 4.
> μ = 0 için Euler denklemi elde edilir.

? klasik
Aralığı 0,5 mm olan iki paralel levha arasında viskozitesi 0,3 Pa·s olan yağ vardır; üst levha 0,8 m/s ile hareket ederken alt levha durgundur (basınç gradyeni yok). Kayma gerilmesini ve 0,2 m² alanlı levhayı çekmek için gereken kuvveti bulunuz.
= Couette çözümü u = Uy/h ⇒ τ = μU/h = 0,3·0,8/0,0005 = 480 Pa. F = τA = 480·0,2 = 96 N. Puanlama: τ 3, F 3.
> Kayma gerilmesi aralık boyunca sabittir.

? klasik
Çapı 1 cm olan 2 m uzunluğundaki yatay bir boruda viskozitesi 0,05 Pa·s olan bir sıvı 0,2 m/s ortalama hızla laminer akıyor. Basınç düşüşünü bulunuz.
= ΔP = 32μLV/D² = 32·0,05·2·0,2/0,01² = 6400 Pa. Puanlama: bağıntı 3, sonuç 3.
> Laminer olduğu (Re < 2300) kabul edilmiştir.

? klasik
Navier–Stokes denklemlerinin çözümünde kullanılan başlıca sınır koşullarını açıklayınız.
= Kaymama: katı çeperde akışkan hızı çeper hızına eşittir. Geçirimsizlik: geçirimsiz çepere dik hız sıfırdır. Serbest yüzey: basınç atmosferik ve kayma gerilmesi sıfırdır. Simetri: simetri ekseninde normal türevler sıfırdır (du/dr = 0). Giriş/çıkış: bilinen hız ya da basınç. Puanlama: her koşul yaklaşık 1,2.
> Sınır koşulları integral sabitlerini belirler.

? klasik
İki boyutlu sıkıştırılamaz bir akışta u = 3x² (m/s) veriliyor; y = 0 doğrusu üzerinde v = 0'dır. v bileşenini bulunuz.
= ∂v/∂y = −∂u/∂x = −6x ⇒ v = −6xy + f(x). y = 0'da v = 0 ⇒ f(x) = 0 ⇒ v = −6xy. Puanlama: süreklilik 2, integral 2, sınır koşulu 2.
> Kısmi integralde sabit, diğer değişkenin fonksiyonudur.

## orta

? coktan
İki boyutlu bir akışta iki akım çizgisi üzerindeki akım fonksiyonu değerleri 0,2 ve 0,6 m²/s'dir. Aralarından birim genişlik başına geçen debi kaç m²/s'dir?
- 0,2
* 0,4
- 0,6
- 0,8
- 0,12
> q = ψ₂ − ψ₁.

? coktan
Aralığı 2 mm olan iki durgun paralel levha arasında μ = 0,05 Pa·s olan yağ, −dP/dx = 5000 Pa/m gradyenle akıyor. Birim genişlik başına debi yaklaşık kaç m²/s'dir?
- 6,67×10⁻⁴
* 6,67×10⁻⁵
- 1,33×10⁻⁴
- 3,33×10⁻⁵
- 2,00×10⁻⁴
> q = (−dP/dx)h³/(12μ) = 5000·8×10⁻⁹/0,6.

? coktan
Laminer boru akışında aynı basınç farkı altında boru çapı yarıya indirilirse debi nasıl değişir?
- Yarıya iner
- Dörtte birine iner
- Sekizde birine iner
* On altıda birine iner
- Değişmez
> V̇ ∝ D⁴.

? coktan
Çapı 4 cm olan bir boruda μ = 0,1 Pa·s olan sıvı 1 m/s ortalama hızla laminer akıyor. Çeper kayma gerilmesi kaç Pa'dır?
- 2,5
- 10
* 20
- 40
- 80
> τ_w = 8μV/D = 8·0,1·1/0,04.

? coktan
Yarıçapı 1 cm olan bir boruda −dP/dz = 1000 Pa/m, μ = 0,1 Pa·s'dir. Laminer akışta merkezdeki hız kaç m/s'dir?
- 0,125
* 0,25
- 0,50
- 1,00
- 0,0625
> u_max = (−dP/dz)R²/(4μ) = 1000·10⁻⁴/0,4.

? dy
Düzlemsel Poiseuille akışında birim genişlik başına debi levhalar arası aralığın küpüyle orantılıdır.
= doğru
> q = (−dP/dx)h³/(12μ).

? dy
Laminer boru akışında sürtünme katsayısı çeper pürüzlülüğüne güçlü biçimde bağlıdır.
= yanlış
> f = 64/Re; pürüzlülükten bağımsızdır.

? dy
Navier–Stokes denklemlerinde μ = 0 alınırsa Euler denklemi elde edilir.
= doğru
> Viskoz terim kaybolur.

? klasik
Navier–Stokes denklemlerini sadeleştirerek Couette akışı (alt levha durgun, üst levha U hızında, aralık h, basınç gradyeni yok) için hız profilini türetiniz. Kabullerinizi yazınız.
= Kabuller: daimi, sıkıştırılamaz, sonsuz levhalar (paralel akış, v = w = 0, u = u(y)), tam gelişmiş, dP/dx = 0, yerçekimi x yönünde değil. Süreklilik ∂u/∂x = 0 sağlanır. x-momentum: 0 = μ d²u/dy² ⇒ u = C₁y + C₂. u(0) = 0 ⇒ C₂ = 0; u(h) = U ⇒ C₁ = U/h. u = Uy/h, τ = μU/h. Puanlama: kabuller 2, sadeleştirme 2, sınır koşulları ve sonuç 2.
> Taşınım terimi u∂u/∂x = 0 olduğundan denklem doğrusal hâle gelir.

? klasik
Aralığı 2 mm olan iki durgun paralel levha arasında μ = 0,05 Pa·s olan yağ −dP/dx = 5000 Pa/m basınç gradyeniyle akıyor. Maksimum hızı, ortalama hızı ve birim genişlik başına debiyi bulunuz.
= u_max = (−dP/dx)h²/(8μ) = 5000·4×10⁻⁶/0,4 = 0,05 m/s. V = (2/3)u_max ≈ 0,0333 m/s. q = Vh ≈ 6,67×10⁻⁵ m²/s (= (−dP/dx)h³/(12μ)). Puanlama: u_max 2, V 2, q 2.
> Profil paraboliktir.

? klasik
Viskozitesi 0,15 Pa·s, yoğunluğu 900 kg/m³ olan yağ, çapı 3 cm olan yatay boruda 2×10⁻⁴ m³/s debiyle akıyor. Ortalama hızı, Reynolds sayısını, birim uzunluk başına basınç düşüşünü ve çeper kayma gerilmesini bulunuz.
= V = 2×10⁻⁴/(π·0,015²) ≈ 0,283 m/s. Re = 900·0,283·0,03/0,15 ≈ 50,9 (laminer). ΔP/L = 32μV/D² = 32·0,15·0,283/0,0009 ≈ 1509 Pa/m. τ_w = 8μV/D ≈ 11,3 Pa. Puanlama: V 1, Re 1, ΔP/L 2, τ_w 2.
> Laminer olduğu için Hagen–Poiseuille geçerlidir.

? klasik
Silindirik koordinatlarda u_r = C/r, u_θ = 0, u_z = 0 hız alanının (C sabit) sıkıştırılamaz sürekliliği sağladığını gösteriniz ve bu akışın fiziksel anlamını belirtiniz.
= (1/r)∂(r u_r)/∂r = (1/r)∂(C)/∂r = 0; diğer terimler sıfır ⇒ süreklilik sağlanır (r ≠ 0). Bu, merkezdeki bir çizgisel kaynaktan (C > 0) radyal olarak yayılan akıştır; birim uzunluk başına debi 2πC'dir ve hız yarıçapla ters orantılı azalır. Puanlama: denetim 3, yorum 3.
> r = 0 tekil noktadır.

? klasik
Akım fonksiyonu ψ = x² − y² (m²/s) ile veriliyor. Hız bileşenlerini bulunuz, akışın dönümlü olup olmadığını belirleyiniz ve (1, 0) ile (2, 1) noktalarından geçen akım çizgileri arasındaki birim genişlik debisini hesaplayınız.
= u = ∂ψ/∂y = −2y, v = −∂ψ/∂x = −2x. ζ = ∂v/∂x − ∂u/∂y = −2 − (−2) = 0 ⇒ dönümsüz. ψ(1, 0) = 1, ψ(2, 1) = 4 − 1 = 3 ⇒ q = 2 m²/s. Puanlama: hızlar 2, vortisite 2, debi 2.
> Bu alan 45° döndürülmüş bir durma noktası akışıdır.

? klasik
Hagen–Poiseuille sonucunu (ΔP = 32μLV/D²) Darcy–Weisbach biçimine (ΔP = f(L/D)ρV²/2) eşitleyerek laminer boru akışında f = 64/Re olduğunu gösteriniz.
= 32μLV/D² = f(L/D)ρV²/2 ⇒ f = 64μ/(ρVD) = 64/Re. Puanlama: eşitleme 3, sadeleştirme 2, sonuç 1.
> Laminer akışta f yalnızca Re'ye bağlıdır.

? klasik
Hız alanı V⃗ = (2x, 2y, 0) (m/s) olan bir akışın sıkıştırılamaz olup olamayacağını denetleyiniz. Aynı akış sıkıştırılabilir bir gazın daimi akışı ise yoğunluk alanı ρ(x, y) hangi denklemi sağlamalıdır? ρ = ρ₀/(x²+y²) önerisini sınayınız.
= ∇·V⃗ = 2 + 2 = 4 s⁻¹ ≠ 0 ⇒ sıkıştırılamaz akışı temsil edemez. Daimi sıkıştırılabilir akış: ∇·(ρV⃗) = ∂(2xρ)/∂x + ∂(2yρ)/∂y = 0. ρ = ρ₀/(x²+y²) için: 2xρ = 2ρ₀x/(x²+y²) ⇒ ∂/∂x = 2ρ₀(y² − x²)/(x²+y²)²; benzer biçimde ∂(2yρ)/∂y = 2ρ₀(x² − y²)/(x²+y²)². Toplam sıfır ⇒ öneri sürekliliği sağlar (orijin hariç). Puanlama: diverjans 2, sıkıştırılabilir denklem 2, sınama 2.
> Yoğunluk, akışın yayıldığı yönde azalmalıdır.

## zor

? coktan
Aralığı 2 mm olan levhalardan üstteki 1 m/s ile hareket ederken aradaki yağın (μ = 0,5 Pa·s) net debisinin sıfır olması için gereken basınç gradyeni dP/dx kaç Pa/m'dir?
- −750 000
* 750 000
- 375 000
- 250 000
- 1 500 000
> q = Uh/2 − (dP/dx)h³/(12μ) = 0 ⇒ dP/dx = 6μU/h² = 750 000 Pa/m (akış yönünde artan basınç).

? coktan
30° eğimli bir düzlemden aşağı akan 2 mm kalınlığındaki yağ filmi (ρ = 900 kg/m³, μ = 0,5 Pa·s) için birim genişlik başına debi yaklaşık kaç m²/s'dir?
- 1,18×10⁻⁵
* 2,35×10⁻⁵
- 4,71×10⁻⁵
- 7,06×10⁻⁵
- 3,53×10⁻⁵
> q = ρg sin θ h³/(3μ) = 900·9,81·0,5·8×10⁻⁹/1,5.

? coktan
Akım fonksiyonu silindirik koordinatlarda ψ = Kθ (K > 0) olan akış nedir?
- Serbest girdap
- Katı cisim dönmesi
* Çizgisel kaynak
- Düzgün akış
- Durma noktası akışı
> u_r = (1/r)∂ψ/∂θ = K/r, u_θ = −∂ψ/∂r = 0.

? coktan
Aynı debiyle laminer akış taşıyan bir borunun çapı iki katına çıkarılırsa pompalama gücü nasıl değişir?
- Yarıya iner
- Dörtte birine iner
- Sekizde birine iner
* On altıda birine iner
- Değişmez
> ΔP = 128μLV̇/(πD⁴); V̇ sabitken ΔP ve güç D⁴ ile ters orantılıdır.

? coktan
Düşey bir boruda yukarı doğru laminer akışta Hagen–Poiseuille çözümünde basınç gradyeni yerine hangi büyüklük kullanılır?
- Yalnızca −dP/dz
- −dP/dz + ρg
* −d(P + ρgz)/dz
- ρg
- dP/dz + ρg/2
> Yerçekimi ile birlikte piyezometrik basınç gradyeni akışı sürer.

? dy
Couette–Poiseuille birleşik akışında akış yönünde artan bir basınç (ters basınç gradyeni) hareketli levha yakınındaki akışı yavaşlatarak levhanın diğer yanında ters akışa yol açabilir.
= doğru
> Yeterince büyük ters gradyende hız profili sabit levha yakınında negatif olur.

? dy
Eğik düzlemde akan bir sıvı filminde en büyük hız çeperdedir.
= yanlış
> Çeperde kaymama koşulu gereği hız sıfırdır; en büyük hız serbest yüzeydedir.

? dy
Navier–Stokes denklemlerinin genel analitik çözümünün bulunamamasının temel nedeni taşınım ivmesi teriminin doğrusal olmamasıdır.
= doğru
> (V⃗·∇)V⃗ terimi hızın çarpımlarını içerir.

? klasik
Aralığı h olan paralel levhalardan alttaki durgun, üstteki U hızındadır ve akış yönünde sabit dP/dx basınç gradyeni vardır. Hız profilini u(y) = Uy/h + (1/(2μ))(dP/dx)(y² − hy) olarak türetiniz. Net debinin sıfır olması için dP/dx'i bulunuz; μ = 0,5 Pa·s, U = 1 m/s, h = 2 mm için hesaplayınız.
= x-momentum: μ d²u/dy² = dP/dx ⇒ u = (dP/dx)y²/(2μ) + C₁y + C₂. u(0) = 0 ⇒ C₂ = 0; u(h) = U ⇒ C₁ = U/h − (dP/dx)h/(2μ). Sonuç: u = Uy/h + (dP/dx)(y² − hy)/(2μ). q = ∫₀ʰ u dy = Uh/2 − (dP/dx)h³/(12μ). q = 0 ⇒ dP/dx = 6μU/h² = 6·0,5·1/(4×10⁻⁶) = 750 000 Pa/m. Puanlama: türetme 3, debi 2, sayısal 1.
> Kaymalı yatak ve vida pompası analizlerinin temelidir.

? klasik
Yatayla θ açısı yapan bir düzlem üzerinden h kalınlığında sıvı filmi daimi ve laminer olarak akıyor. Hız profilini ve birim genişlik başına debiyi türetiniz. ρ = 900 kg/m³, μ = 0,5 Pa·s, θ = 30°, h = 2 mm için yüzey hızını ve debiyi bulunuz.
= Eğim yönünde x, çepere dik y. Basınç x yönünde değişmez (serbest yüzey atmosferik). x-momentum: 0 = ρg sin θ + μ d²u/dy². Sınır koşulları: u(0) = 0, serbest yüzeyde τ = μ du/dy = 0 (y = h). Çözüm: u = (ρg sin θ/(2μ))(2hy − y²). Yüzey hızı u(h) = ρg sin θ h²/(2μ) ≈ 900·9,81·0,5·4×10⁻⁶/1 ≈ 0,0177 m/s. q = ρg sin θ h³/(3μ) ≈ 2,35×10⁻⁵ m²/s. Puanlama: denklem 2, sınır koşulları 2, sayısal 2.
> Ortalama hız yüzey hızının 2/3'üdür.

? klasik
Silindirik koordinatlarda z-momentum denklemini sadeleştirerek Hagen–Poiseuille hız profilini türetiniz; ortalama hızı ve debiyi bulunuz.
= Kabuller: daimi, sıkıştırılamaz, tam gelişmiş, u_r = u_θ = 0, u_z = u(r), yatay boru. z-momentum: 0 = −dP/dz + μ(1/r)d/dr(r du/dr). dP/dz sabit. İntegral: r du/dr = (dP/dz)r²/(2μ) + C₁; merkezde sonlu türev ⇒ C₁ = 0. u = (dP/dz)r²/(4μ) + C₂; u(R) = 0 ⇒ u = (−dP/dz)(R² − r²)/(4μ). V̇ = ∫₀ᴿ u 2πr dr = πR⁴(−dP/dz)/(8μ); V = V̇/(πR²) = (−dP/dz)R²/(8μ) = u_max/2. Puanlama: sadeleştirme 2, integral ve sınır koşulları 2, V̇ ve V 2.
> ΔP = 32μLV/D² bu sonuçtan elde edilir.

? klasik
Aralığı h olan iki durgun paralel levha arasındaki basınç sürücülü akış için hız profilini Navier–Stokes'tan türetiniz ve birim genişlik debisinin q = (−dP/dx)h³/(12μ) olduğunu gösteriniz.
= y = 0 merkezde. x-momentum: 0 = −dP/dx + μ d²u/dy². u = (dP/dx)y²/(2μ) + C₁y + C₂. Simetri (du/dy = 0, y = 0) ⇒ C₁ = 0; u(h/2) = 0 ⇒ C₂ = −(dP/dx)h²/(8μ). u = (−dP/dx)(h²/4 − y²)/(2μ). q = ∫ u dy (−h/2'den h/2'ye) = (−dP/dx)/(2μ)·(h³/4 − h³/12) = (−dP/dx)h³/(12μ). Puanlama: sadeleştirme 2, sınır koşulları 2, integral 2.
> Ortalama hız u_max'ın 2/3'üdür.

? klasik
Çapı D, uzunluğu L olan bir borudan laminer akışla sabit bir V̇ debisi taşınıyor. Pompalama gücünün Ẇ = 128μLV̇²/(πD⁴) olduğunu gösteriniz. Boru çapı iki katına çıkarılırsa güç nasıl değişir? Bu sonucu mühendislik açısından yorumlayınız.
= ΔP = 32μLV/D², V = 4V̇/(πD²) ⇒ ΔP = 128μLV̇/(πD⁴). Ẇ = V̇ΔP = 128μLV̇²/(πD⁴). D iki katına çıkarsa Ẇ 16'da birine iner. Yorum: daha büyük boru ilk yatırımı artırır ama işletme (pompa enerjisi) maliyetini çok azaltır; optimum çap ilk yatırım ile işletme maliyetinin dengesinden seçilir. Puanlama: türetme 3, oran 1, yorum 2.
> Türbülanslı akışta bağımlılık yaklaşık D⁻⁵'tir.

? klasik
Düşey bir boruda (z yukarı) sıvı yukarı doğru laminer akıyor. Navier–Stokes z bileşenini yerçekimi ile birlikte yazarak hız profilinin Hagen–Poiseuille biçiminde kaldığını, ancak sürücü gradyenin −d(P + ρgz)/dz olduğunu gösteriniz. μ = 0,1 Pa·s, ρ = 1000 kg/m³, R = 1 cm için ortalama hızın 0,1 m/s olabilmesi için gereken dP/dz'yi bulunuz.
= z-momentum: 0 = −dP/dz − ρg + μ(1/r)d/dr(r du/dr) = −d(P + ρgz)/dz + μ(1/r)d/dr(r du/dr). Yatay borudaki çözümle aynı: V = (−d(P + ρgz)/dz)R²/(8μ). Gerekli piyezometrik gradyen: −d(P + ρgz)/dz = 8μV/R² = 8·0,1·0,1/10⁻⁴ = 800 Pa/m. dP/dz = −800 − ρg = −800 − 9810 = −10 610 Pa/m. Puanlama: denklem 2, benzerlik 2, sayısal 2.
> Basıncın büyük kısmı sütun ağırlığını taşımaya harcanır.
