# 6. Hafta: Bernoulli, Riccati ve Clairaut Denklemleri

## kolay

? coktan
y' + P(x)y = Q(x)yⁿ biçimindeki Bernoulli denklemini doğrusala indirgeyen dönüşüm hangisidir?
* v = y¹⁻ⁿ
- v = yⁿ
- v = y/x
- v = yⁿ⁻¹
- v = ln y
> v' = (1 − n)y⁻ⁿy'. {{neden: Dönüşümün x'e göre türevini zincir kuralıyla al}}

? coktan
y' + y/x = xy² denkleminde n kaçtır ve hangi dönüşüm kullanılır?
- n = 1, v = y
* n = 2, v = y⁻¹
- n = 2, v = y²
- n = −1, v = y²
- n = 3, v = y⁻²
> v = y¹⁻² = 1/y. {{neden: Bernoulli üssünü dönüşüm formülünde yerine koy}}

? coktan
Clairaut denklemi y = xy' + f(y')'nin genel çözümü hangisidir?
- y = Ceˣ + f(C)
- y = f(x) + C
* y = Cx + f(C)
- y = Cx²
- y = x f(C)
> p' = 0 ⇒ p = C. {{neden: Clairaut türevinden gelen ilk çarpanı sıfıra eşitle ¦ Türevi sıfır olan p fonksiyonunu C sabitine eşitle}}

? coktan
Riccati denklemi y' = q₀ + q₁y + q₂y² için genel çözüm nasıl bulunur?
- Her zaman ayrılabilirdir
- İntegrasyon çarpanıyla doğrudan
- y = vx dönüşümüyle
* Bir özel çözüm y₁ biliniyorsa y = y₁ + 1/v dönüşümüyle doğrusala indirgenir
- Genel çözüm yoktur
> Elde edilen v denklemi doğrusaldır.

? coktan
y = xy' + (y')² denkleminin tekil çözümü hangisidir?
- y = x²
- y = 0
- y = x²/4
- y = −x
* y = −x²/4
> x + 2p = 0 ⇒ p = −x/2. {{neden: Clairaut türevinden gelen ikinci çarpanı sıfıra eşitle ¦ Denklemden p parametresini x cinsinden yalnız bırak}}

? dy
Bernoulli denkleminde n = 1 ise denklem zaten doğrusaldır.
= doğru
> y' + (P − Q)y = 0 olur.

? klasik
Bernoulli denkleminin v = y¹⁻ⁿ dönüşümüyle doğrusal denkleme indirgendiğini gösteriniz; elde edilen doğrusal denklemi yazınız.
= y' + Py = Qyⁿ ⇒ yⁿ ile bölünürse y⁻ⁿy' + Py¹⁻ⁿ = Q. v = y¹⁻ⁿ ⇒ v' = (1 − n)y⁻ⁿy' ⇒ y⁻ⁿy' = v'/(1 − n). Yerine: v'/(1 − n) + Pv = Q ⇒ v' + (1 − n)Pv = (1 − n)Q (doğrusal). n > 0 ise y = 0 da çözümdür. Puanlama: bölme 2, dönüşüm 4, doğrusal denklem 3, y = 0 1. {{neden:  ¦ Denklemi y'nin n'inci kuvvetine böl ve Bernoulli dönüşümünü tanımla ¦ Zincir kuralıyla v'nin x'e göre türevini al ¦ Türev ifadesinden eski y türevli terimi yalnız bırak ¦ Dönüşüm ifadelerini bölünmüş denklemde yerine koy ¦ İki tarafı sabit katsayıyla çarparak v'ye göre doğrusal biçime getir ¦ Bölme sırasında kaybedilen sıfır çözümünü ayrıca belirt}}
> n = 0 ve n = 1 durumlarında denklem zaten doğrusaldır.

? klasik
y' + y/x = xy² denklemini çözünüz.
= n = 2, v = y⁻¹ ⇒ v' − v/x = −x (1 − n = −1). μ = e^{−ln x} = 1/x ⇒ (v/x)' = −1 ⇒ v/x = −x + C ⇒ v = x(C − x) ⇒ y = 1/(x(C − x)). Ayrıca y = 0 çözümdür. Puanlama: dönüşüm 3, doğrusal denklem 2, çözüm 4, y = 0 1. {{neden: Bernoulli üssünü belirleyip uygun v dönüşümünü yaz ¦ Dönüşüm formülüyle v'ye göre doğrusal denklemi kur ¦ v katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x ile çarparak v'yi yalnız bırak ¦ Dönüşümü geri alarak y'yi x cinsinden yaz ¦ Bölme sırasında kaybolan sıfır çözümünü ekle}}
> Kontrol (C = 2, x = 1): y = 1, y' = −(2 − 2x)/(x(2 − x))² = 0 ⇒ 0 + 1 = 1 ✓. {{neden: Seçilen değerler için çözümü ve türevini değerlendir ¦ Değerleri özgün denklemde yerine koyarak eşitliği doğrula}}

? klasik
y' + y = y², y(0) = 1/2 problemini Bernoulli yöntemiyle çözünüz.
= v = y⁻¹ ⇒ v' − v = −1. μ = e⁻ˣ ⇒ (ve⁻ˣ)' = −e⁻ˣ ⇒ ve⁻ˣ = e⁻ˣ + C ⇒ v = 1 + Ceˣ. v(0) = 1/y(0) = 2 ⇒ C = 1 ⇒ v = 1 + eˣ ⇒ y = 1/(1 + eˣ). Puanlama: dönüşüm 3, çözüm 4, sabit 3. {{neden: Bernoulli denklemi için uygun v dönüşümünü seç ¦ Dönüşümü uygulayarak v'ye göre doğrusal denklemi yaz ¦ v katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı üstel terimle çarparak v'yi yalnız bırak ¦ y başlangıç koşulundan v başlangıç değerini bul ¦ Başlangıç değerini yerine koyarak C sabitini belirle ¦ Bulunan C değerini v ifadesine yerleştir ¦ Dönüşümü geri alarak y özel çözümünü yaz}}
> Bu denklem ayrılabilirdir de: dy/(y² − y) = dx.

? klasik
y = xy' + (y')² Clairaut denkleminin genel ve tekil çözümlerini bulunuz; tekil çözümün genel çözüm ailesinin zarfı olduğunu açıklayınız.
= p = y': y = xp + p². Türev: p = p + xp' + 2pp' ⇒ p'(x + 2p) = 0. p' = 0 ⇒ p = C ⇒ y = Cx + C² (genel). x + 2p = 0 ⇒ p = −x/2 ⇒ y = −x²/2 + x²/4 = −x²/4 (tekil). Her y = Cx + C² doğrusu x = −2C'de parabolle kesişir ve orada eğim −x/2 = C'dir ⇒ teğettir ⇒ parabol zarftır. Puanlama: türev 3, genel çözüm 2, tekil çözüm 3, zarf 2. {{neden: Türev yerine p yazarak Clairaut denklemini yeniden ifade et ¦ İki tarafın x'e göre türevini çarpım ve zincir kuralıyla al ¦ Benzer terimleri sadeleştirip ortak p türevi parantezine al ¦ İlk çarpanı sıfıra eşitleyerek genel çözüm dalını seç ¦ Türevi sıfır olan p'yi C sabiti olarak belirle ¦ Sabiti denklemde yerine koyarak genel doğru ailesini yaz ¦ İkinci çarpanı sıfıra eşitleyerek tekil çözüm dalını seç ¦ Denklemden p'yi x cinsinden yalnız bırak ¦ Bulunan p ifadesini denklemde yerine koyarak tekil çözümü elde et ¦ Kesişim noktasında eğimler eşit olduğundan teğetliği belirt ¦ Ailedeki her doğruya teğet olduğu için zarf sonucunu yaz}}
> Kontrol: y = −x²/4, y' = −x/2 ⇒ x(−x/2) + x²/4 = −x²/4 ✓. {{neden: Tekil çözümün x'e göre türevini al ¦ Çözüm ve türevini özgün denklemde yerine koyarak doğrula}}

? klasik
y' = 1 + x² − 2xy + y² Riccati denkleminin y₁ = x özel çözümüne sahip olduğunu gösteriniz ve genel çözümü bulunuz.
= y₁' = 1; sağ taraf 1 + x² − 2x² + x² = 1 ✓. q₀ = 1 + x², q₁ = −2x, q₂ = 1. y = x + 1/v ⇒ v' = −(q₁ + 2q₂y₁)v − q₂ = −(−2x + 2x)v − 1 = −1 ⇒ v = C − x ⇒ y = x + 1/(C − x). Puanlama: özel çözüm 2, dönüşüm 3, v denklemi 3, sonuç 2. {{neden: Özel çözümün türevini al ¦ Özel çözümü sağ tarafta yerine koyarak denklemi sağladığını doğrula ¦ Riccati denkleminin katsayı fonksiyonlarını belirle ¦ Bilinen özel çözümü kullanarak Riccati dönüşümünü yaz ¦ Dönüşümle elde edilen doğrusal v denklemini sadeleştir ¦ İki tarafın x'e göre integralini alarak v'yi bul ¦ Bulunan v ifadesini dönüşümde yerine koyarak y'yi yaz}}
> y' = 1 + (x − y)² olarak da yazılabilir; u = x − y ile ayrılabilir hâle gelir. {{neden: Sağ taraftaki terimleri tam kare biçiminde grupla ¦ İç ifade için yeni değişken tanımlayarak denklemi ayrılabilir yap}}

? klasik
xy' + y = x²y², y(1) = 1 problemini çözünüz ve çözümün tanım aralığını belirleyiniz.
= y' + y/x = xy² (n = 2). v = 1/y ⇒ v' − v/x = −x ⇒ v = x(C − x) ⇒ y = 1/(x(C − x)). y(1) = 1 ⇒ 1/(C − 1) = 1 ⇒ C = 2 ⇒ y = 1/(x(2 − x)). Payda x = 0 ve x = 2'de sıfır ⇒ x₀ = 1'i içeren aralık (0, 2). Puanlama: dönüşüm 3, çözüm 3, sabit 2, aralık 2. {{neden: Denklemi x'e bölerek standart Bernoulli biçimine getir ¦ Bernoulli üssüne uygun v dönüşümünü tanımla ¦ Dönüşümü uygulayarak v'ye göre doğrusal denklemi yaz ¦ Doğrusal denklemi çözerek v genel ifadesini bul ¦ Dönüşümü geri alarak y genel çözümünü yaz ¦  ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir ¦ Çözümün tanımsız olduğu payda köklerini belirle ¦ Başlangıç noktasını içeren en geniş sürekli aralığı seç}}
> Doğrusal olmayan denklemlerde tanım aralığı çözümden belirlenir.

## orta

? coktan
y' + y = xy³ denklemi için v = y⁻² dönüşümüyle elde edilen doğrusal denklem hangisidir?
* v' − 2v = −2x
- v' + 2v = 2x
- v' − v = x
- v' + v = −x
- v' − 2v = 2x
> 1 − n = −2: v' + (−2)(1)v = (−2)x. {{neden: Bernoulli indirgeme formülünde üs ve katsayıları yerine koy}}

? coktan
y' − y = eˣ√y denklemi için uygun dönüşüm hangisidir?
- v = y²
* v = y^{1/2}
- v = y⁻¹
- v = y^{3/2}
- v = ln y
> n = 1/2 ⇒ v = y^{1/2}. {{neden: Karekök ifadesinden Bernoulli üssü n değerini belirle ¦ Üs değerini Bernoulli dönüşüm formülünde yerine koy}}

? coktan
y = xy' + 1/y' Clairaut denkleminin tekil çözümü hangisidir?
- y = 2x
- y = 1/x
* y² = 4x
- y = x²
- xy = 1
> x = 1/p² ve y = 2/p ⇒ y² = 4x. {{neden: Clairaut tekil koşulundan x ve y'yi p cinsinden yaz ¦ İki ifadeden p parametresini yok ederek kapalı denklemi bul}}

? coktan
y' = y² − 2/x² Riccati denkleminin bir özel çözümü hangisidir?
- y = x
- y = −2/x
- y = x²
* y = 1/x
- y = 2/x
> y₁' = −1/x² ve y₁² − 2/x² = −1/x².

? coktan
Lojistik denklem P' = rP(1 − P/K) hangi türdendir?
- Doğrusal
- Riccati, özel çözümü bilinmeyen
- Clairaut
- Tam
* Bernoulli (n = 2) ve aynı zamanda ayrılabilir
> P' − rP = −(r/K)P². {{neden: Parantezi açıp P terimini sola alarak Bernoulli biçimine getir}}

? dy
Clairaut denkleminin tekil çözümü, genel çözüm ailesinden bir C değeri seçilerek elde edilir.
= yanlış
> Tekil çözüm doğru ailesinin zarfıdır; hiçbir C ile elde edilmez.

? klasik
y' + y = xy³ denklemini çözünüz.
= n = 3, v = y⁻² ⇒ v' − 2v = −2x. μ = e⁻²ˣ ⇒ (ve⁻²ˣ)' = −2xe⁻²ˣ. ∫ −2xe⁻²ˣ dx = xe⁻²ˣ + e⁻²ˣ/2 (kısmi integral). ve⁻²ˣ = (x + 1/2)e⁻²ˣ + C ⇒ v = x + 1/2 + Ce²ˣ ⇒ 1/y² = x + 1/2 + Ce²ˣ. Ayrıca y = 0. Puanlama: dönüşüm 3, μ 2, kısmi integral 3, sonuç 2. {{neden: Bernoulli üssünü belirleyip uygun v dönüşümünü yaz ¦ Dönüşümü uygulayarak v'ye göre doğrusal denklemi kur ¦ v katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ Sağ tarafı kısmi integralle integre edip eşitliği yaz ¦ İki tarafı üstel terimle çarparak v'yi yalnız bırak ¦ v yerine dönüşüm ifadesini yazarak kapalı çözümü elde et ¦ Bölme sırasında kaybolan sıfır çözümünü ekle}}
> Kontrol (türev alma): −2y⁻³y' = 1 + 2Ce²ˣ = 1 + 2(1/y² − x − 1/2) ⇒ y' = −y + xy³ ✓. {{neden: Kapalı çözümün türevini alıp C üstel terimini çözümden çek ¦ Terimleri düzenleyip özgün denklemin sağlandığını doğrula}}

? klasik
y' − y = eˣ√y denklemini çözünüz.
= n = 1/2 ⇒ v = y^{1/2}, 1 − n = 1/2 ⇒ v' − v/2 = eˣ/2. μ = e^{−x/2} ⇒ (ve^{−x/2})' = e^{x/2}/2 ⇒ ve^{−x/2} = e^{x/2} + C ⇒ v = eˣ + Ce^{x/2} ⇒ y = (eˣ + Ce^{x/2})². Ayrıca y = 0. Puanlama: dönüşüm 3, doğrusal denklem 2, çözüm 4, y = 0 1. {{neden: Karekökten Bernoulli üssü n değerini belirle ¦ Üsse uygun v dönüşümünü ve katsayı çarpanını yaz ¦ Dönüşümü uygulayarak v'ye göre doğrusal denklemi kur ¦ v katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı üstel terimle çarparak v'yi yalnız bırak ¦ İki tarafın karesini alarak y'yi x cinsinden yaz ¦ Bölme sırasında kaybolan sıfır çözümünü ekle}}
> n kesirli de olabilir.

? klasik
y' = y² − 2/x² Riccati denkleminin y₁ = 1/x özel çözümünü kullanarak genel çözümünü bulunuz.
= Kontrol: y₁' = −1/x² = 1/x² − 2/x² ✓. q₁ = 0, q₂ = 1. y = 1/x + 1/v ⇒ v' = −(0 + 2/x)v − 1 ⇒ v' + (2/x)v = −1. μ = x² ⇒ (x²v)' = −x² ⇒ x²v = −x³/3 + C ⇒ v = (3C − x³)/(3x²) ⇒ y = 1/x + 3x²/(3C − x³). Puanlama: kontrol 2, dönüşüm 3, doğrusal çözüm 3, sonuç 2. {{neden: Özel çözümü denklemde yerine koyup doğrula ¦ Riccati katsayılarını denklemden oku ¦ Riccati dönüşümünü özel çözümle kur ¦ Dönüşümü uygulayarak v için doğrusal denklem yaz ¦ v terimini sol tarafa alarak standart biçime getir ¦ İntegral çarpanını katsayının integralinden bul ¦ Denklemi integral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ v'yi yalnız bırakıp kesri düzenle ¦ v ifadesini dönüşümde yerine koyup y'yi yaz}}
> K = 3C yazılarak y = 1/x + 3x²/(K − x³).

? klasik
y = xy' + 1/y' Clairaut denkleminin genel ve tekil çözümlerini bulunuz.
= p = y': y = xp + 1/p. Türev: p = p + xp' − p'/p² ⇒ p'(x − 1/p²) = 0. Genel: p = C ⇒ y = Cx + 1/C. Tekil: x = 1/p² ⇒ p = ±1/√x ⇒ y = x(±1/√x) ± √x = ±2√x ⇒ y² = 4x. Puanlama: türev 3, genel 2, tekil 4, sonuç 1. {{neden: Türevi p ile adlandırıp denklemi yeniden yaz ¦ İki tarafın x'e göre türevini al ¦ p terimlerini sadeleştirip p' parantezine al ¦ Birinci çarpanı sıfırlayıp p'nin sabit olduğunu gör ¦ Sabit p değerini Clairaut denkleminde yerine koy ¦ İkinci çarpanı sıfırlayıp x'i p cinsinden yaz ¦ Denklemden p'yi x cinsinden çek ¦ p ifadesini başlangıç denkleminde yerine koy ¦ İki tarafın karesini alıp kökten kurtul}}
> Kontrol (y = 2√x): y' = 1/√x ⇒ x/√x + √x = 2√x ✓. {{neden: Tekil çözümün x'e göre türevini al ¦ Türevi Clairaut denkleminde yerine koyup doğrula}}

? klasik
Bir nüfus P(t) lojistik modele P' = 0,1P − 0,0001P² uymaktadır (P(0) = 100). Denklemi Bernoulli yöntemiyle çözünüz ve taşıma kapasitesini bulunuz.
= v = 1/P ⇒ v' + 0,1v = 0,0001. μ = e^{0,1t} ⇒ v = 0,001 + Ce^{−0,1t}. v(0) = 0,01 ⇒ C = 0,009 ⇒ P = 1/(0,001 + 0,009e^{−0,1t}) = 1000/(1 + 9e^{−0,1t}). t → ∞: P → 1000 (taşıma kapasitesi K = r/(r/K) = 0,1/0,0001). Puanlama: dönüşüm 3, çözüm 4, K 3. {{neden: Bernoulli dönüşümünü tanımla ¦ Dönüşümü uygulayıp doğrusal denkleme geçir ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çözüp v'yi yalnız bırak ¦ Başlangıç koşulunu v cinsinden yaz ¦ Başlangıç koşulunu yerine koyup C sabitini belirle ¦ v'nin tersini alıp P'yi ve sonsuzdaki limiti bul}}
> Nüfusun 500'e ulaştığı an: 9e^{−0,1t} = 1 ⇒ t = 10 ln 9 ≈ 22 (büküm noktası). {{neden: P ifadesini yarı kapasiteye eşitleyip üstel terimi çek ¦ İki tarafın doğal logaritmasını alıp t'yi çek}}

? klasik
y' = y² − xy + 1 Riccati denkleminin y₁ = x özel çözümüne sahip olduğunu gösteriniz ve y = x + u dönüşümüyle u için elde edilen Bernoulli denklemini yazınız.
= y₁' = 1; sağ taraf x² − x² + 1 = 1 ✓. y = x + u ⇒ 1 + u' = (x + u)² − x(x + u) + 1 = x² + 2xu + u² − x² − xu + 1 ⇒ u' = xu + u². Bu n = 2 olan Bernoulli denklemidir: u' − xu = u². (v = 1/u ⇒ v' + xv = −1; çözümü hata fonksiyonu içerir.) Puanlama: kontrol 3, dönüşüm 4, Bernoulli biçimi 3. {{neden: Özel çözümün türevini al ¦ Özel çözümü sağ tarafta yerine koyup doğrula ¦ Özel çözümle öteleme dönüşümü tanımla ¦ Dönüşümü denklemde yerine koyup parantezleri aç ¦ Benzer terimleri sadeleştir ¦ u terimini sola alıp standart Bernoulli biçimine getir ¦ }}
> Riccati → Bernoulli → doğrusal zinciri her zaman çalışır; ama integraller kapalı biçimde çıkmayabilir.

## zor

? coktan
y' + y tan x = y³ sec x denklemi için v = y⁻² dönüşümüyle elde edilen denklem hangisidir?
* v' − 2v tan x = −2 sec x
- v' + 2v tan x = 2 sec x
- v' − v tan x = −sec x
- v' + v sec x = tan x
- v' − 2v sec x = −2 tan x
> 1 − n = −2. {{neden: Bernoulli dönüşüm üssünü n değerinden bul}}

? coktan
y = xy' − (y')³ Clairaut denkleminin tekil çözümü hangisidir?
- y = x³
* 27y² = 4x³
- y² = 4x
- y = −x²/4
- 4y³ = 27x²
> x = 3p², y = 2p³ ⇒ y² = 4p⁶ = 4(x/3)³. {{neden: Tekil çözümün parametrik denklemlerini yaz ¦ p parametresini yok edip y ile x'i bağla}}

? coktan
Riccati denkleminin iki özel çözümü y₁ ve y₂ biliniyorsa genel çözüm hakkında ne söylenebilir?
- Yine bir doğrusal denklem çözülmelidir
- Genel çözüm yoktur
* Genel çözüm yalnızca tek bir integral (∫q₂(y₁ − y₂)dx) hesaplanarak bulunur
- y = y₁ + y₂'dir
- y = y₁y₂'dir
> (y − y₁)/(y − y₂) = C exp(∫q₂(y₂ − y₁)dx). {{neden: İki özel çözümlü Riccati genel çözüm formülünü yaz}}

? coktan
Bernoulli denkleminde n < 0 iken y = 0 için ne söylenir?
- Her zaman çözümdür
- Tek çözümdür
- Genel çözümde bulunur
* Genellikle çözüm değildir (yⁿ, y = 0'da tanımsız)
- Tekil çözümdür
> yⁿ = 1/y^|n| y = 0'da tanımsızdır.

? coktan
xy' − y = x³y² denklemi standart Bernoulli biçiminde (y' + P(x)y = Q(x)yⁿ) yazılınca P(x) nedir?
- P = 1/x
- P = x
- P = −x
- P = x²
* P = −1/x
> y' − y/x = x²y². {{neden: İki tarafı x'e bölerek y' katsayısını bir yap}}

? dy
Riccati denklemi q₂(x) ≡ 0 ise doğrusal bir denklemdir.
= doğru
> y' = q₀ + q₁y. {{neden: Karesel terimi sıfırlayıp kalan doğrusal denklemi yaz}}

? klasik
xy' − y = x³y² denklemini çözünüz.
= y' − y/x = x²y² (n = 2). v = 1/y ⇒ v' + v/x = −x². μ = x ⇒ (xv)' = −x³ ⇒ xv = −x⁴/4 + C ⇒ v = (4C − x⁴)/(4x) ⇒ y = 4x/(K − x⁴) (K = 4C). Ayrıca y = 0. Kontrol: y = 4x/(K − x⁴) ⇒ x y' − y = x³y² (doğrulanabilir). Puanlama: standart biçim 2, dönüşüm 3, çözüm 4, y = 0 1. {{neden: İki tarafı x'e bölerek standart Bernoulli biçimine getir ¦ Bernoulli dönüşümünü tanımla ¦ Dönüşümü uygulayıp v için doğrusal denklem yaz ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi biçiminde yaz ¦ İki tarafın x'e göre integralini al ¦ x'e bölüp v'yi tek kesirde topla ¦ v'nin tersini alıp sabiti yeniden adlandır ¦ Dönüşümde elenen sıfır çözümünü ekle ¦  ¦ Bulunan çözümü başlangıç denkleminde yerine koy}}
> Kontrol K = 1, x = 0,5: y = 2/(1 − 0,0625) ≈ 2,1333; sağ ve sol taraf sayısal olarak eşit çıkar.

? klasik
y = xy' − (y')³ Clairaut denkleminin genel ve tekil çözümlerini bulunuz.
= p = y': y = xp − p³. Türev: p = p + xp' − 3p²p' ⇒ p'(x − 3p²) = 0. Genel: y = Cx − C³. Tekil: x = 3p², y = 3p³ − p³ = 2p³ ⇒ y² = 4p⁶ = 4(x/3)³ ⇒ 27y² = 4x³. Puanlama: türev 3, genel 2, parametrik tekil 3, kartezyen 2. {{neden: Türevi p ile adlandırıp denklemi yeniden yaz ¦ İki tarafın x'e göre türevini al ¦ p terimlerini sadeleştirip p' parantezine al ¦ Sabit p değerini Clairaut denkleminde yerine koy ¦ İkinci çarpanı sıfırlayıp x ve y'yi p cinsinden yaz ¦ p parametresini yok etmek için y'nin karesini al ¦ Paydadan kurtulup kartezyen denklemi düzenle}}
> Parametrik biçimden p yok edilerek kartezyen zarf elde edilir.

? klasik
Riccati denkleminin iki özel çözümü y₁ ve y₂ biliniyorsa w = (y − y₁)/(y − y₂) ifadesinin w'/w = q₂(y₁ − y₂) denklemini sağladığını gösteriniz. y' = y² − 1 için y₁ = 1, y₂ = −1 ile genel çözümü bulunuz.
= (y − y₁)' = q₁(y − y₁) + q₂(y² − y₁²) = (y − y₁)[q₁ + q₂(y + y₁)]. Benzer şekilde (y − y₂)' = (y − y₂)[q₁ + q₂(y + y₂)]. Logaritmik türevler çıkarılırsa w'/w = (y − y₁)'/(y − y₁) − (y − y₂)'/(y − y₂) = q₂(y + y₁) − q₂(y + y₂) = q₂(y₁ − y₂) ⇒ w = C exp(∫q₂(y₁ − y₂)dx). y' = y² − 1: q₂ = 1, y₁ − y₂ = 2 ⇒ (y − 1)/(y + 1) = Ce²ˣ ⇒ y = (1 + Ce²ˣ)/(1 − Ce²ˣ). Puanlama: türetme 6, uygulama 4. {{neden: İki Riccati denklemini çıkarıp iki kare farkıyla çarpanlara ayır ¦ Aynı fark işlemini ikinci özel çözümle tekrarla ¦ Bölümün logaritmik türevini yazıp ortak terimleri sadeleştir ¦ İki tarafın integralini alıp üstel fonksiyona geç ¦ Verilen denklemden q₂ katsayısını ve özel çözümlerin farkını yaz ¦ Değerleri genel w formülünde yerine koy ¦ Denklemden y'yi yalnız bırak}}
> Örnek ayrılabilir olarak da çözülebilir; sonuçlar aynıdır.

? klasik
y' + y tan x = y³ sec x denklemini çözünüz.
= n = 3: v = y⁻² ⇒ v' − 2v tan x = −2 sec x. μ = e^{−2∫tan x dx} = e^{2 ln|cos x|} = cos²x. (v cos²x)' = −2 sec x cos²x = −2 cos x ⇒ v cos²x = −2 sin x + C ⇒ 1/y² = (C − 2 sin x)/cos²x ⇒ y² = cos²x/(C − 2 sin x). Puanlama: dönüşüm 3, μ 3, integral 2, sonuç 2. {{neden: Bernoulli dönüşümünü tanımla ¦ Doğrusal denkleme geçirip integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ v yerine dönüşüm ifadesini yazıp yalnız bırak ¦ İki tarafın çarpmaya göre tersini al}}
> ∫ tan x dx = −ln|cos x|. {{neden: Tanjantın temel integral formülünü hatırla}}

? klasik
Bir kimyasal tepkimede madde miktarı x(t), x' = kx(a − x) denklemine uyuyor. Bunu Bernoulli denklemi olarak çözünüz (x(0) = x₀) ve t → ∞ limitini bulunuz.
= x' − kax = −kx² (n = 2). v = 1/x ⇒ v' + kav = k. μ = e^{kat} ⇒ v = 1/a + Ce^{−kat}. v(0) = 1/x₀ ⇒ C = 1/x₀ − 1/a ⇒ x(t) = 1/(1/a + (1/x₀ − 1/a)e^{−kat}) = ax₀/(x₀ + (a − x₀)e^{−kat}). t → ∞: x → a (x₀ > 0). Puanlama: Bernoulli biçimi 2, çözüm 4, sabit 2, limit 2. {{neden: Parantezi açıp standart Bernoulli biçimine getir ¦ Bernoulli dönüşümünü tanımla ¦ Doğrusal denkleme geçirip integral çarpanını bul ¦ Doğrusal denklemi çözüp v'yi yalnız bırak ¦ Başlangıç koşulunu v cinsinden yaz ¦ Başlangıç koşulunu yerine koyup C sabitini çek ¦ v'nin tersini alıp x'i ve sonsuzdaki limiti bul}}
> Lojistik denklemin kimyasal bir yorumu (otokatalitik tepkime).

? klasik
y' = (y/x) + x/y (x > 0) denklemini hem homojen denklem hem de Bernoulli denklemi olarak çözünüz ve sonuçları karşılaştırınız.
= Homojen: v + xv' = v + 1/v ⇒ v dv = dx/x ⇒ v²/2 = ln x + C ⇒ y² = 2x² ln x + 2Cx². Bernoulli (n = −1): y' − y/x = x y⁻¹ ⇒ w = y² ⇒ w' − (2/x)w = 2x ⇒ μ = 1/x² ⇒ (w/x²)' = 2/x ⇒ w/x² = 2 ln x + K ⇒ y² = 2x² ln x + Kx². İki yöntem aynı sonucu verir (K = 2C). Puanlama: homojen 4, Bernoulli 4, karşılaştırma 2. {{neden: Homojen dönüşümü denklemde yerine koy ¦ v terimlerini sadeleştirip değişkenleri ayır ¦ İki tarafın integralini al ¦ v yerine y/x yazıp y karesini yalnız bırak ¦ y terimini sola alıp standart Bernoulli biçimine getir ¦ Bernoulli dönüşümünü tanımla ¦ Dönüşümü uygulayıp w için doğrusal denklem yaz ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ w yerine y karesini yazıp x karesiyle çarp ¦ }}
> Bir denklem birden fazla türe girebilir; en kısa yol seçilir.

## kolay

? klasik
y' − 2y/x = −x²y² denklemini (x > 0) çözünüz.
= n = 2, v = 1/y ⇒ v' + (2/x)v = x². μ = x² ⇒ (x²v)' = x⁴ ⇒ x²v = x⁵/5 + C ⇒ v = (x⁵ + 5C)/(5x²) ⇒ y = 5x²/(x⁵ + K) (K = 5C). Ayrıca y = 0. Puanlama: dönüşüm 3, μ 2, integral 3, sonuç 2. {{neden: Bernoulli dönüşümünü tanımla ¦ Dönüşümü uygulayıp v için doğrusal denklem yaz ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ v'yi yalnız bırakıp tek kesirde topla ¦ v'nin tersini alıp sabiti yeniden adlandır ¦ Dönüşümde elenen sıfır çözümünü ekle}}
> 1 − n = −1 olduğundan P ve Q'nun işaretleri değişir.

## orta

? klasik
2xyy' = y² − x² denklemini (x > 0) Bernoulli denklemi olarak çözünüz.
= y' = y/(2x) − x/(2y) ⇒ y' − y/(2x) = −(x/2)y⁻¹ (n = −1). v = y² ⇒ v' − v/x = −x. μ = 1/x ⇒ (v/x)' = −1 ⇒ v/x = −x + C ⇒ y² = Cx − x² ⇒ x² + y² = Cx (merkezi x ekseninde, y eksenine orijinde teğet çemberler). Puanlama: Bernoulli biçimi 3, dönüşüm 2, çözüm 3, geometrik yorum 2. {{neden: İki tarafı y' katsayısına bölerek türevi yalnız bırak ¦ y terimini sola alıp standart Bernoulli biçimine getir ¦ Bernoulli dönüşümünü tanımla ¦ Dönüşümü uygulayıp v için doğrusal denklem yaz ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ v yerine y karesini yazıp x ile çarp ¦ Karesel terimleri sola toplayıp çember biçimine getir}}
> Aynı denklem homojendir de; y = vx ile aynı sonuç çıkar.
