# 2. Hafta: Değişkenlerine Ayrılabilir Denklemler

## kolay

? coktan
Aşağıdaki denklemlerden hangisi değişkenlerine ayrılabilir değildir?
* y' = x + y
- y' = xy
- y' = eˣ⁻ʸ
- y' = y cos x
- y' = (1 + y²)/(1 + x²)
> x + y, g(x)h(y) çarpımı biçiminde yazılamaz.

? coktan
y' = xy denkleminin genel çözümü nedir?
- y = Ce^{x}
* y = Ce^{x²/2}
- y = Cx²
- y = x²/2 + C
- y = Ce^{-x²/2}
> dy/y = x dx ⇒ ln|y| = x²/2 + C. {{neden: Değişkenleri x ve y taraflarına ayır ¦ İki tarafın ayrı ayrı integralini al}}

? coktan
y' = y cos x, y(0) = 1 başlangıç değer probleminin çözümü nedir?
- y = e^{cos x}
- y = sin x + 1
* y = e^{sin x}
- y = cos x
- y = e^{x}cos x
> ln y = sin x + C, y(0) = 1 ⇒ C = 0. {{neden: Değişkenleri ayırıp iki tarafın integralini al ¦ Başlangıç koşulundan C sabitini bul}}

? coktan
y' = eˣ⁻ʸ denkleminin genel çözümü nedir?
- y = eˣ + C
- y = x + C
- y = Ceˣ
* y = ln(eˣ + C)
- y = ln(Cx)
> eʸdy = eˣdx ⇒ eʸ = eˣ + C. {{neden: Üs farkını bölüme çevirip değişkenleri ayır ¦ İki tarafın integralini al}}

? coktan
y' = 2x(y² + 1) denkleminin genel çözümü hangisidir?
- y = x² + C
- y = arctan(x²) + C
- y = Ce^{x²}
- y = sin(x² + C)
* y = tan(x² + C)
> dy/(1 + y²) = 2x dx ⇒ arctan y = x² + C. {{neden: Değişkenleri ayırarak y terimlerini sola al ¦ İki tarafın integralini al}}

? dy
Değişkenlerine ayırırken h(y) ile bölme yapıldığında h(y) = 0 yapan sabit çözümler kaybolabilir.
= doğru
> Bu çözümler ayrıca kontrol edilmelidir.

? klasik
Değişkenlerine ayrılabilir denklemin tanımını ve çözüm adımlarını yazınız. y' = xy denklemini çözünüz; y = 0 çözümünün genel çözümde bulunup bulunmadığını belirtiniz.
= Tanım: y' = g(x)h(y). Adımlar: dy/h(y) = g(x)dx; integral; y'yi yalnız bırakma; h(y) = 0 kontrolü. y' = xy: dy/y = x dx ⇒ ln|y| = x²/2 + C₁ ⇒ y = Ce^{x²/2} (C = ±e^{C₁}). y = 0, y ile bölerken kaybedilir ama C = 0 alınırsa genel çözümde bulunur. Puanlama: tanım ve adımlar 4, çözüm 4, y = 0 yorumu 2. {{neden:  ¦  ¦ Bölme sırasında kaybolabilecek sabit çözümleri kontrol et ¦ Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ İki tarafın üstelini alıp yeni keyfi sabit tanımla}}
> C'nin işareti serbest bırakılarak mutlak değer kaldırılır.

? klasik
y' = x/y, y(0) = 2 başlangıç değer problemini çözünüz ve çözümün tanım aralığını belirtiniz.
= y dy = x dx ⇒ y²/2 = x²/2 + C ⇒ y² = x² + 2C. y(0) = 2 ⇒ 4 = 2C ⇒ y² = x² + 4. y(0) > 0 olduğundan y = √(x² + 4). x² + 4 > 0 her x için ⇒ tanım aralığı (−∞, ∞). Puanlama: ayırma 3, integral 3, sabit ve kök seçimi 3, aralık 1. {{neden: Değişkenleri ayırarak y'yi sola, x'i sağa al ¦ İki tarafın integralini al ¦ Paydadan kurtulmak için iki tarafı çarp ¦  ¦ Başlangıç koşulunu denklemde yerine koy ¦ Bulunan sabit değerini denklemde yerine yaz ¦ Başlangıç değerinin işaretine göre pozitif karekökü seç ¦ Karekök içinin her yerde pozitif olduğunu belirt ¦ Kök içi tanımsızlık yaratmadığından tüm reel ekseni yaz}}
> Kapalı çözüm y² − x² = 4 bir hiperboldür; üst kol seçilir.

? klasik
y' = −2xy², y(0) = 1 problemini çözünüz.
= −dy/y² = 2x dx ⇒ 1/y = x² + C. y(0) = 1 ⇒ C = 1 ⇒ y = 1/(x² + 1). Kontrol: y' = −2x/(x² + 1)² = −2x · y² ✓. Puanlama: ayırma 3, integral 3, sabit 2, kontrol 2. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ Başlangıç koşulundan C sabitini bul ¦ C'yi yerine koyup y'yi yalnız bırak ¦ Türev alarak özgün denklemi sağladığını doğrula}}
> −∫ dy/y² = 1/y. {{neden: Kuvvet kuralıyla ters kare integralini al}}

? klasik
y' = 3x²(1 + y), y(0) = 1 problemini çözünüz.
= dy/(1 + y) = 3x² dx ⇒ ln|1 + y| = x³ + C ⇒ 1 + y = Ke^{x³}. y(0) = 1 ⇒ 2 = K ⇒ y = 2e^{x³} − 1. Puanlama: ayırma 3, integral 3, sabit 3, sonuç 1. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ İki tarafın üstelini alıp yeni sabit tanımla ¦  ¦ Başlangıç koşulunu yerine koyup K sabitini bul ¦ K değerini yerine koyup y'yi yalnız bırak}}
> Bu denklem aynı zamanda doğrusaldır (5. hafta yöntemiyle de çözülür).

? klasik
y' = (1 + y)/x, y(1) = 3 problemini çözünüz.
= dy/(1 + y) = dx/x ⇒ ln|1 + y| = ln|x| + C ⇒ 1 + y = Kx. y(1) = 3 ⇒ 4 = K ⇒ y = 4x − 1. Kontrol: y' = 4, (1 + 4x − 1)/x = 4 ✓. Puanlama: ayırma 3, integral 3, sabit 3, kontrol 1. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ İki tarafın üstelini alıp yeni sabit tanımla ¦  ¦ Başlangıç koşulunu yerine koyup K sabitini bul ¦ K değerini yerine koyup y'yi yalnız bırak ¦ Türev ve özgün denklem değerlerini karşılaştırarak doğrula}}
> ln'li terimler birleştirilip üstel alınarak sabit çarpan biçimine getirilir.

? klasik
Radyoaktif bir maddenin bozunma hızı kalan miktarla orantılıdır (dN/dt = kN). Yarı ömür 10 gün ise k'yı bulunuz; 30 gün sonra başlangıç miktarının ne kadarının kaldığını hesaplayınız.
= Çözüm: N(t) = N₀e^{kt} (ayrılabilir). Yarı ömür: N₀/2 = N₀e^{10k} ⇒ k = −ln 2/10 ≈ −0,0693 gün⁻¹. N(30)/N₀ = e^{−3 ln 2} = 2⁻³ = 1/8 (%12,5). Puanlama: çözüm 3, k 4, oran 3. {{neden: Üstel bozunma denkleminin genel çözümünü yaz ¦ Verilen yarı ömür süresini çözümde yerine koy ¦ N₀'ları sadeleştirip iki tarafın doğal logaritmasını al ¦ Bulunan k ve verilen süreyi oran ifadesinde yerine koy}}
> Her yarı ömürde miktar yarıya iner: 30 gün = 3 yarı ömür.

## orta

? coktan
y' = (y − 1)(y − 2) denkleminin sabit (denge) çözümleri hangileridir?
* y = 1 ve y = 2
- y = 0
- y = −1 ve y = −2
- y = 3
- Sabit çözüm yoktur
> h(y) = 0 olan değerler.

? coktan
y' = x e⁻ʸ, y(0) = 0 probleminin çözümü nedir?
- y = x²/2
* y = ln(x²/2 + 1)
- y = e^{x²/2} − 1
- y = ln(x + 1)
- y = ln(x²)
> eʸdy = x dx ⇒ eʸ = x²/2 + 1. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini alıp başlangıç koşuluyla sabiti bul}}

? coktan
y' = x²y², y(0) = 1 probleminin çözümü nedir?
- y = 1/(1 − x³)
- y = x³/3 + 1
* y = 3/(3 − x³)
- y = e^{x³/3}
- y = 1/(1 + x³)
> −1/y = x³/3 + C, C = −1. {{neden: Değişkenleri ayırıp integral al, başlangıç koşuluyla C'yi bul}}

? coktan
y' = (x + y + 1)² denklemini ayrılabilir hâle getiren dönüşüm hangisidir?
- y = vx
- u = y/x
- v = y²
* u = x + y + 1
- u = xy
> u' = 1 + y' = 1 + u². {{neden: Dönüşümün türevini alıp özgün denklemi yerine koy}}

? coktan
Lojistik denklem y' = y(1 − y), y(0) = 1/2 probleminin çözümü nedir?
- y = eˣ/2
- y = 1 − e⁻ˣ/2
- y = 1/(2 − eˣ)
- y = eˣ/(1 + eˣ)²
* y = 1/(1 + e⁻ˣ)
> Kısmi kesirle ln|y/(1 − y)| = x.

? dy
y' = √y denkleminin y = 0 çözümü, genel çözüm y = (x + C)²/4'ten bir C değeri seçilerek elde edilebilir.
= yanlış
> y = 0 tekil çözümdür; hiçbir C için (x + C)²/4 ≡ 0 olmaz. {{neden: -}}

? klasik
y' = (y − 1)(y − 2) denkleminin genel çözümünü kısmi kesirlerle bulunuz; sabit çözümleri belirleyip hangisinin genel çözümden elde edilebildiğini açıklayınız.
= 1/((y − 1)(y − 2)) = 1/(y − 2) − 1/(y − 1). ∫ = ln|(y − 2)/(y − 1)| = x + C ⇒ (y − 2)/(y − 1) = Keˣ ⇒ y = (2 − Keˣ)/(1 − Keˣ). Sabit çözümler: y = 1 ve y = 2. K = 0 ⇒ y = 2 (genel çözümde var). y = 1 hiçbir K ile elde edilemez (K → ∞ limiti) ⇒ kayıp çözüm. Puanlama: kısmi kesir 3, integral ve çözüm 4, sabit çözümler 3. {{neden: İntegrali kolaylaştırmak için kesri basit kesirlere ayır ¦ İki tarafın integralini alıp logaritma fark kuralını uygula ¦ İki tarafın üstelini alıp yeni sabit tanımla ¦ İçler dışlar çarpımıyla y'yi yalnız bırak ¦ Türevi sıfır yapan sabit değerleri belirle ¦ Sabit çözümü denemek için K parametresini sıfır seç ¦ K değerini genel çözümde yerine koy ¦  ¦ Bölme sırasında kaybedilen özel sabit çözümü adlandır}}
> Denge noktalarının kararlılığı: y = 1 kararlı, y = 2 kararsızdır.

? klasik
y' = (x + y + 1)² denklemini uygun bir dönüşümle çözünüz.
= u = x + y + 1 ⇒ u' = 1 + y' = 1 + u². du/(1 + u²) = dx ⇒ arctan u = x + C ⇒ u = tan(x + C) ⇒ y = tan(x + C) − x − 1. Kontrol: y' = sec²(x + C) − 1 = tan²(x + C) = (x + y + 1)² ✓. Puanlama: dönüşüm 3, ayırma ve integral 4, sonuç 2, kontrol 1. {{neden: İfadeyi sadeleştirmek için yeni u değişkeni tanımla ¦ Dönüşümün türevini alıp özgün denklemi yerine koy ¦ Değişkenleri ayırarak u'lu terimleri sola al ¦ İki tarafın integralini al ¦ İki tarafın tanjantını alarak u'yu yalnız bırak ¦ u yerine eski ifadeyi yazıp y'yi çek ¦ Türev alıp trigonometrik özdeşlikle özgün denklemi doğrula}}
> y' = f(ax + by + c) biçimindeki her denklem u = ax + by + c ile ayrılabilire döner.

? klasik
Lojistik denklem y' = y(1 − y), y(0) = 1/2 problemini çözünüz ve t → ∞ iken y'nin limitini bulunuz.
= dy/(y(1 − y)) = dx; 1/(y(1 − y)) = 1/y + 1/(1 − y) ⇒ ln|y/(1 − y)| = x + C. y(0) = 1/2 ⇒ ln 1 = C = 0 ⇒ y/(1 − y) = eˣ ⇒ y = eˣ/(1 + eˣ) = 1/(1 + e⁻ˣ). x → ∞: y → 1 (taşıma kapasitesi). Puanlama: kısmi kesir 3, çözüm 4, limit 3. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İntegral için kesri basit kesirlere ayır ¦ İki tarafın integralini alıp logaritma kuralıyla birleştir ¦ Başlangıç koşulundan C sabitini bul ¦ İki tarafın üstelini al ¦ y'yi yalnız bırak ve sonsuzdaki limiti incele}}
> Sigmoid fonksiyonu yapay sinir ağlarında da kullanılır.

? klasik
y' = sin x / cos y, y(0) = 0 problemini çözünüz.
= cos y dy = sin x dx ⇒ sin y = −cos x + C. y(0) = 0 ⇒ 0 = −1 + C ⇒ C = 1 ⇒ sin y = 1 − cos x ⇒ y = arcsin(1 − cos x) (|1 − cos x| ≤ 1 olduğu aralıkta, ör. |x| ≤ π/2). Puanlama: ayırma 3, integral 3, sabit 2, aralık 2. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ Başlangıç değerlerini denklemde yerine koy ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini denklemde yerine yaz ¦ Ters sinüs alarak y'yi çek ve tanım aralığını belirt}}
> 1 − cos x ∈ [0, 2] olduğundan çözüm yalnızca cos x ≥ 0 olan aralıkta tanımlıdır.

? klasik
y' = (y² − 1)/x denkleminin genel çözümünü bulunuz ve sabit çözümleri belirtiniz.
= dy/(y² − 1) = dx/x. 1/(y² − 1) = (1/2)[1/(y − 1) − 1/(y + 1)] ⇒ (1/2)ln|(y − 1)/(y + 1)| = ln|x| + C ⇒ (y − 1)/(y + 1) = Kx² ⇒ y = (1 + Kx²)/(1 − Kx²). Sabit çözümler: y = 1 (K = 0 ile elde edilir) ve y = −1 (kayıp çözüm). Puanlama: kısmi kesir 3, çözüm 4, sabit çözümler 3. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki kare farkıyla çarpanlara ayırıp basit kesirlere böl ¦ İki tarafın integralini alıp logaritma fark kuralını uygula ¦ İkiyle çarpıp üstel alarak logaritmalardan kurtul ¦ İçler dışlar çarpımıyla y'yi yalnız bırak}}
> Kontrol: K = 0 ⇒ y = 1 ✓. {{neden: Genel çözümde K parametresini sıfır seç ¦ Sabit çözümün elde edildiğini doğrula}}

? klasik
xy' = y ln y denklemini çözünüz (y > 0).
= dy/(y ln y) = dx/x. u = ln y ⇒ du = dy/y ⇒ ∫ du/u = ln|ln y| = ln|x| + C ⇒ ln y = Kx ⇒ y = e^{Kx}. Sabit çözüm: ln y = 0 ⇒ y = 1 (K = 0 ile kapsanır). Kontrol: y' = Ke^{Kx}, xy' = Kxe^{Kx} = y ln y ✓. Puanlama: ayırma 3, yerine koyma integrali 4, sonuç 2, kontrol 1. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ Sol integral için değişken değiştirme tanımla ¦ Tanımlanan u dönüşümünün diferansiyelini al ¦ İki tarafın integralini alıp u yerine ln y yaz ¦ İki tarafın üstelini alıp yeni sabit tanımla ¦ Tekrar üstel alarak y'yi yalnız bırak ¦ Bölmede sıfır olabilecek çarpanı kontrol et ¦ Logaritma denklemini çözüp genel çözümle karşılaştır ¦ Türev alarak özgün denklemi sağladığını doğrula}}
> İç içe logaritma integrali ∫ dy/(y ln y) = ln|ln y|.

## zor

? coktan
y' = 1/(x − y) denkleminin kapalı genel çözümü hangisidir?
* ln|x − y − 1| − y = C
- x + y = C
- ln|x − y| = x + C
- y = x − 1 + Ceˣ
- (x − y)² = 2x + C
> u = x − y dönüşümü.

? coktan
y' = √(1 − y²) denkleminin genel çözümü ve tekil çözümleri hangileridir?
- y = sin x; tekil çözüm yok
* y = sin(x + C); tekil çözümler y = ±1
- y = cos(x + C); tekil çözüm y = 0
- y = arcsin x + C; tekil çözüm y = 1
- y = tan(x + C); tekil çözüm yok
> dy/√(1 − y²) = dx ⇒ arcsin y = x + C. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al}}

? coktan
Bir bakteri kültürü 2 saatte iki katına çıkıyor (dN/dt = kN). Kaç saatte 8 katına çıkar?
- 4
- 8
* 6
- 16
- 3
> 8 = 2³: üç katlanma süresi.

? coktan
dy/dx = (x + 1)(y² + 1)/(xy) gibi bir denklemi ayırdıktan sonra elde edilen integral denklemi hangisidir?
- ∫ y dy = ∫ (x + 1) dx
- ∫ (y² + 1) dy = ∫ x(x + 1) dx
- ∫ dy/y = ∫ dx/x
* ∫ y/(y² + 1) dy = ∫ (x + 1)/x dx
- ∫ y dy/(y² + 1) = ∫ x dx
> y/(y² + 1) dy = (1 + 1/x) dx. {{neden: Değişkenleri ayırıp sağdaki kesri iki terime böl}}

? coktan
y' = ky (k sabit) denkleminde y(0) = 5 ve y(1) = 15 ise y(2) kaçtır?
- 25
- 30
- 75
- 225
* 45
> y = 5·3ˣ. {{neden: Üstel çözümde verilen iki değerle sabitleri belirle}}

? dy
Değişkenlerine ayrılabilir her denklemin çözümü açık biçimde (y = f(x)) yazılabilir.
= yanlış
> Çoğu zaman yalnızca kapalı çözüm G(x, y) = C elde edilir.

? klasik
y' = 1/(x − y) denklemini u = x − y dönüşümüyle çözünüz.
= u = x − y ⇒ u' = 1 − y' = 1 − 1/u = (u − 1)/u. u du/(u − 1) = dx ⇒ [1 + 1/(u − 1)] du = dx ⇒ u + ln|u − 1| = x + C. Geri dönüşüm: x − y + ln|x − y − 1| = x + C ⇒ ln|x − y − 1| − y = C. Ayrıca u − 1 = 0, yani y = x − 1 doğrusu da çözümdür (kontrol: y' = 1 = 1/(x − (x − 1)) ✓; kayıp çözüm). Puanlama: dönüşüm 3, ayırma 3, integral ve geri dönüşüm 3, kayıp çözüm 1. {{neden: Verilen dönüşüm değişkenini yaz ¦ Türev alıp özgün denklemi yerine koy ve payda eşitle ¦ Değişkenleri ayırarak u'lu terimleri sola al ¦ İntegral için kesri polinom bölmesiyle ayır ¦ İki tarafın integralini alıp u yerine eski ifadeyi yaz ¦ İki taraftan x'i sadeleştir ve kayıp çözümü kontrol et}}
> Bu denklem, x'in y'ye göre doğrusal denklemi olarak da çözülebilir: dx/dy = x − y.

? klasik
y' = √(1 − y²) denkleminin genel çözümünü bulunuz; y = 1 ve y = −1'in çözüm olup olmadığını ve genel çözümle ilişkisini inceleyiniz.
= dy/√(1 − y²) = dx ⇒ arcsin y = x + C ⇒ y = sin(x + C), ancak y' = cos(x + C) ≥ 0 olması gerektiğinden x + C ∈ [−π/2, π/2]. y = ±1: y' = 0 ve √(1 − 1) = 0 ⇒ ikisi de çözümdür. Hiçbir C için sin(x + C) ≡ ±1 olmaz ⇒ tekil çözümler; çözüm eğrileri y = sin(x + C) bu doğrulara teğet olarak ulaşır. Puanlama: genel çözüm 4, kısıt 2, tekil çözümler 4. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ Sinüs alarak y'yi çek ve karekök işaret kısıtını belirt ¦ Sabit adayları özgün denklemde yerine koy ¦ Eşitlik sağlandığından çözüm olduklarını belirt ¦ }}
> Bu örnek, çözümlerin tekliğinin y = ±1'de bozulduğunu gösterir (√ fonksiyonu Lipschitz değil).

? klasik
Bir ilacın kandaki miktarı her saat %20 oranında azalmaktadır (sürekli model dA/dt = kA). (a) k'yı bulunuz, (b) miktarın başlangıcın %10'unun altına düşmesi için geçen süreyi hesaplayınız.
= "Her saat %20 azalır" ⇒ A(1) = 0,8A₀ ⇒ e^k = 0,8 ⇒ k = ln 0,8 ≈ −0,2231 saat⁻¹. (b) A(t) = 0,1A₀ ⇒ e^{kt} = 0,1 ⇒ t = ln 0,1 / ln 0,8 ≈ (−2,3026)/(−0,2231) ≈ 10,32 saat. Puanlama: k 4, denklem 3, süre 3. {{neden:  ¦ Bir saat sonunda kalan miktarı oranla ifade et ¦ Üstel modelde yerine koyup A₀'ları sadeleştir ¦ İki tarafın doğal logaritmasını alarak k'yı bul ¦ İstenen kalan miktar koşulunu denklem olarak yaz ¦ Üstel modelde yerine koyup A₀'ları sadeleştir ¦ İki tarafın doğal logaritmasını alıp k değerine böl}}
> Bozunma oranının yorumu (sürekli mi kesikli mi) sonucu etkiler; burada saatlik oran sürekli modele uyarlanmıştır.

? klasik
dy/dx = (x + 1)(y² + 1)/(xy) denklemini çözünüz.
= y dy/(y² + 1) = (x + 1)/x dx = (1 + 1/x) dx. ∫ y/(y² + 1) dy = (1/2) ln(y² + 1). Sağ: x + ln|x| + C. (1/2) ln(y² + 1) = x + ln|x| + C ⇒ y² + 1 = Kx²e^{2x} ⇒ y² = Kx²e^{2x} − 1 (K > 0). Puanlama: ayırma 3, sol integral 3, sağ integral 2, sonuç 2. {{neden: Değişkenleri ayırıp sağdaki kesri iki terime böl ¦ Değişken değiştirmeyle sol tarafın integralini al ¦ Sağ tarafın integralini alıp iki tarafı eşitle ¦ İkiyle çarpıp üstel alarak logaritmalardan kurtul ¦ Sabit terimi sağa alarak y²'yi yalnız bırak}}
> Kontrol için türev alınıp denklemde yerine konulabilir.

? klasik
y' = ky modelinde y(0) = 5 ve y(1) = 15 verilmiştir. k'yı ve y(t)'yi bulunuz; y(2)'yi ve y'nin 100'ü aştığı zamanı hesaplayınız.
= y = 5e^{kt}; 15 = 5e^k ⇒ e^k = 3 ⇒ k = ln 3. y(t) = 5 · 3ᵗ. y(2) = 45. 5 · 3ᵗ > 100 ⇒ 3ᵗ > 20 ⇒ t > ln 20 / ln 3 ≈ 2,727. Puanlama: k 3, y(t) 2, y(2) 2, süre 3. {{neden: Üstel modelde başlangıç değerini yerine koy ¦ İkinci verilen değeri çözümde yerine koy ¦ İki tarafı bölerek üstel terimi yalnız bırak ¦ İki tarafın doğal logaritmasını al ¦ Bulunan k değerini üstel çözümde yerine yaz ¦ İstenen zaman değerini fonksiyonda yerine koy ¦ Verilen eşik koşulunu eşitsizlik olarak yaz ¦ İki tarafı bölerek üstel terimi yalnız bırak ¦ İki tarafın doğal logaritmasını alıp t'yi çek}}
> Üstel modellerde e^k büyüme çarpanıdır.

? klasik
y' = (2x + y − 1)/(2x + y + 1) denklemini uygun dönüşümle ayrılabilir hâle getirip çözünüz.
= u = 2x + y ⇒ u' = 2 + y' = 2 + (u − 1)/(u + 1) = (3u + 1)/(u + 1). (u + 1)du/(3u + 1) = dx. (u + 1)/(3u + 1) = 1/3 + (2/3)/(3u + 1) ⇒ ∫ = u/3 + (2/9)ln|3u + 1| = x + C. Geri: (2x + y)/3 + (2/9)ln|6x + 3y + 1| = x + C ⇒ 3y − 3x + 2 ln|6x + 3y + 1| = C' (9 ile çarpıp düzenleyerek). Puanlama: dönüşüm 3, ayırma 2, integral 3, sonuç 2. {{neden: Ortak doğrusal ifadeyi yeni u değişkeni olarak tanımla ¦ Türev alıp özgün denklemi yerine koy ve payda eşitle ¦ Değişkenleri ayırarak u'lu terimleri sola al ¦ İntegral için kesri polinom bölmesiyle ayır ¦ İki tarafın integralini alıp u yerine eski ifadeyi yaz ¦ }}
> Kesirdeki pay ve paydanın x, y katsayıları orantılıysa u = ax + by dönüşümü kullanılır (3. hafta: orantılı değilse öteleme).

## kolay

? klasik
(1 + x)dy − y dx = 0 denklemini çözünüz ve y(0) = 2 için özel çözümü bulunuz.
= dy/y = dx/(1 + x) ⇒ ln|y| = ln|1 + x| + C ⇒ y = K(1 + x). y(0) = K = 2 ⇒ y = 2(1 + x) = 2 + 2x. Kontrol: (1 + x) · 2 − (2 + 2x) = 0 ✓. Puanlama: ayırma 3, integral 3, sabit 3, kontrol 1. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al ¦ İki tarafın üstelini alıp yeni sabit tanımla ¦ Başlangıç koşulunu yerine koyup K sabitini bul ¦ Bulunan K değerini genel çözümde yerine yaz ¦ y ve y' ifadelerini özgün denklemde yerine koyup doğrula}}
> Diferansiyel biçim M dx + N dy = 0 ayırma için düzenlenir.

## orta

? klasik
y' = (1 + y²)/(1 + x²) denkleminin genel çözümünü bulunuz ve tanjant toplam formülüyle y'yi x cinsinden cebirsel bir ifadeye dönüştürünüz.
= dy/(1 + y²) = dx/(1 + x²) ⇒ arctan y = arctan x + C. tan alınırsa y = tan(arctan x + C) = (x + tan C)/(1 − x tan C). k = tan C ile y = (x + k)/(1 − kx). Kontrol (k = 0): y = x ⇒ y' = 1 = (1 + x²)/(1 + x²) ✓. Puanlama: integral 4, tanjant formülü 4, kontrol 2. {{neden: Değişkenleri ayırarak y'li terimleri sola al ¦ İki tarafın integralini al, sonra tanjant toplam formülünü uygula ¦ Keyfi sabiti k olarak yeniden adlandır ¦ Doğrulama için k parametresine özel değer ver ¦ Türev alıp özgün denklemi sağladığını doğrula}}
> tan(a + b) = (tan a + tan b)/(1 − tan a tan b). {{neden: Tanjant toplam özdeşliğini yaz}}
