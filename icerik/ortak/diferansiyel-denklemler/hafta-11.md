# 11. Hafta: Parametrelerin Değişimi Yöntemi ve Titreşimler

## kolay

? coktan
Parametrelerin değişimi yönteminde y_p = u₁y₁ + u₂y₂ için u₁' formülü hangisidir?
* u₁' = −y₂R/W
- u₁' = y₂R/W
- u₁' = y₁R/W
- u₁' = −y₁R/W
- u₁' = R/W
> Cramer kuralından.

? coktan
y'' + y = sec x denkleminde y₁ = cos x, y₂ = sin x ise Wronskiyen kaçtır?
- 0
* 1
- −1
- 2
- sec x
> cos²x + sin²x = 1. {{neden: Wronskiyen determinantını açıp Pisagor özdeşliğini kullan}}

? coktan
Aşağıdaki denklemlerden hangisi için belirsiz katsayılar yöntemi uygulanamaz, parametrelerin değişimi gerekir?
- y'' + y = x²
- y'' + y = e²ˣ
* y'' + y = tan x
- y'' + y = sin 2x
- y'' + y = xeˣ
> tan x'in türevleri sonlu bir aile oluşturmaz.

? coktan
Sönümsüz bir yay-kütle sisteminde (m = 1 kg, k = 4 N/m) doğal açısal frekans kaçtır?
- 4 rad/s
- 1/2 rad/s
- 16 rad/s
* 2 rad/s
- π rad/s
> ω₀ = √(k/m). {{neden: Yay-kütle sisteminin doğal açısal frekans formülünü yaz}}

? coktan
Seri RLC devresinde mekanik sistemdeki kütlenin (m) karşılığı hangisidir?
- R (direnç)
- C (kapasite)
- 1/C
- E (gerilim)
* L (endüktans)
> L q'' ↔ m y''.

? dy
Parametrelerin değişimi uygulanırken R(x), y'' katsayısı 1 olan standart biçimden alınmalıdır.
= doğru
> Formül y'' + Py' + Qy = R için türetilmiştir.

? klasik
Parametrelerin değişimi yöntemini türetiniz: y_p = u₁y₁ + u₂y₂ varsayımı ve u₁'y₁ + u₂'y₂ = 0 ek koşuluyla u₁' ve u₂' formüllerini elde ediniz.
= y_p' = u₁y₁' + u₂y₂' + (u₁'y₁ + u₂'y₂) = u₁y₁' + u₂y₂' (ek koşul). y_p'' = u₁y₁'' + u₂y₂'' + u₁'y₁' + u₂'y₂'. Yerine konunca: u₁(y₁'' + Py₁' + Qy₁) + u₂(…) + u₁'y₁' + u₂'y₂' = R ⇒ u₁'y₁' + u₂'y₂' = R. Sistem: u₁'y₁ + u₂'y₂ = 0, u₁'y₁' + u₂'y₂' = R ⇒ Cramer: u₁' = −y₂R/W, u₂' = y₁R/W. Puanlama: türevler 4, sistem 3, çözüm 3. {{neden: Çarpım kuralıyla türev al ve ek koşuldan parantezi sıfırla ¦ Çarpım kuralıyla y_p' ifadesinin türevini alıp y_p'' oluştur ¦ Türevleri denklemde yerine koyup u₁ ve u₂ parantezine al ¦ y₁ ve y₂ homojen çözüm olduğundan parantezleri sıfırla, sistemi yaz ¦ Cramer kuralıyla u₁' ve u₂' ifadelerini Wronskiyen cinsinden çöz}}
> Ek koşul, u'' terimlerinin oluşmasını engeller.

? klasik
y'' + y = sec x denklemini parametrelerin değişimiyle çözünüz (−π/2 < x < π/2).
= y₁ = cos x, y₂ = sin x, W = 1. u₁' = −sin x sec x = −tan x ⇒ u₁ = ln|cos x|. u₂' = cos x sec x = 1 ⇒ u₂ = x. y_p = cos x ln|cos x| + x sin x. Genel: y = c₁cos x + c₂sin x + cos x ln|cos x| + x sin x. Puanlama: y₁, y₂, W 2, u₁ 3, u₂ 3, sonuç 2. {{neden: Homojen temel çözümleri yaz ve Wronskiyen determinantını bul ¦ Parametrelerin değişimi formülünde y₂, R ve W değerlerini yerine koy ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde y₁, R ve W değerlerini yerine koy ¦ u₂' integralini al, y_p'yi oluşturup homojen çözümle topla}}
> ∫ −tan x dx = ln|cos x|. {{neden: Kosinüse değişken değiştirme yaparak tanjant integralini al}}

? klasik
y'' + y = tan x denklemini parametrelerin değişimiyle çözünüz.
= W = 1. u₁' = −sin x tan x = −sin²x/cos x = −(1 − cos²x)/cos x = cos x − sec x ⇒ u₁ = sin x − ln|sec x + tan x|. u₂' = cos x tan x = sin x ⇒ u₂ = −cos x. y_p = cos x(sin x − ln|sec x + tan x|) + sin x(−cos x) = −cos x ln|sec x + tan x|. y = c₁cos x + c₂sin x − cos x ln|sec x + tan x|. Puanlama: u₁ 4, u₂ 2, sadeleştirme 3, sonuç 1. {{neden: Kosinüs ve sinüs temel çözümlerinin Wronskiyenini bul ¦ Formülde yerine koy, Pisagor özdeşliğiyle ifadeyi iki terime ayır ¦ Ayrılan terimlerin integralini alarak u₁'i bul ¦ İkinci parametre formülünde yerine koyup trigonometrik sadeleştirme yap ¦ u₂' integralini al, y_p'de yerine koyup zıt terimleri götür ¦ Homojen ve özel çözümü toplayarak genel çözümü yaz}}
> ∫ sec x dx = ln|sec x + tan x|. {{neden: Sekant fonksiyonunun standart integral formülünü kullan}}

? klasik
x²y'' − 2xy' + 2y = x³ (x > 0) denkleminin homojen çözümlerinin x ve x² olduğu bilindiğine göre özel çözümü parametrelerin değişimiyle bulunuz.
= Standart biçim: y'' − (2/x)y' + (2/x²)y = x ⇒ R = x. W(x, x²) = x². u₁' = −x² · x/x² = −x ⇒ u₁ = −x²/2. u₂' = x · x/x² = 1 ⇒ u₂ = x. y_p = −x³/2 + x³ = x³/2. Genel: y = c₁x + c₂x² + x³/2. Puanlama: standart biçim 3, W 2, u'lar 3, sonuç 2. {{neden: Denklemin tüm terimlerini x² ile bölerek baş katsayıyı bir yap ¦ Standart biçimden R'yi oku ve temel çözümlerin Wronskiyenini bul ¦ Parametrelerin değişimi formülünde y₂, R ve W'yi yerine koy ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde y₁, R ve W'yi yerine koy ¦ u₂' integralini al ve y_p'de yerine koyup sadeleştir ¦ Homojen ve özel çözümü toplayarak genel çözümü yaz}}
> R = x³ alınsaydı yanlış sonuç çıkardı.

? klasik
Bir yay-kütle sisteminde m = 1 kg, k = 4 N/m, sönüm yoktur. y(0) = 0,1 m, y'(0) = 0 ise y(t)'yi, periyodu ve genliği bulunuz.
= y'' + 4y = 0 ⇒ y = c₁cos 2t + c₂sin 2t; y(0) = c₁ = 0,1; y'(0) = 2c₂ = 0 ⇒ y = 0,1 cos 2t. Periyot T = 2π/2 = π s; genlik 0,1 m. Puanlama: denklem 2, çözüm 4, periyot 2, genlik 2. {{neden: Verilen m ve k değerlerini yay-kütle denkleminde yerine koy ¦ Karakteristik köklerden genel salınım çözümünü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Genel çözümün türevinde ikinci başlangıç koşulunu uygula ¦ Bulunan c₁ ve c₂ değerlerini çözümde yerine yaz ¦ Açısal frekanstan periyodu, kosinüs katsayısından genliği oku}}
> Basit harmonik harekette periyot genlikten bağımsızdır.

? klasik
Seri RLC devresinde L = 1 H, R = 2 Ω, C = 0,2 F ve kaynak yokken (E = 0) yük denklemini kurunuz, sönüm türünü belirleyiniz ve kritik sönüm için gereken direnci hesaplayınız.
= Lq'' + Rq' + q/C = 0 ⇒ q'' + 2q' + 5q = 0. r = −1 ± 2i ⇒ eksik sönümlü: q = e⁻ᵗ(c₁cos 2t + c₂sin 2t). Kritik: R² = 4L/C ⇒ R_kr = 2√(L/C) = 2√5 ≈ 4,47 Ω. Puanlama: denklem 3, sönüm türü 3, R_kr 4. {{neden: Kaynaksız seri RLC devresinin yük denklemini yaz ¦ Verilen L, R ve C değerlerini denklemde yerine koy ¦ Karakteristik denklemin karmaşık köklerini bul ¦ Karmaşık kökler nedeniyle eksik sönümü belirleyip çözümü yaz ¦ Kritik sönüm için karakteristik diskriminantı sıfıra eşitle ¦ Denklemden R_kr'yi çekip verilen değerleri yerine koy}}
> R > R_kr aşırı sönümlü, R < R_kr salınımlıdır.

## orta

? coktan
y'' − 2y' + y = eˣ/x (x > 0) denkleminin özel çözümü hangisidir (homojen terimler atılmış)?
* xeˣ ln x
- eˣ ln x
- x²eˣ
- eˣ/x
- xeˣ
> u₁ = −x, u₂ = ln x. {{neden: Parametrelerin değişimiyle bulunan u₁' ve u₂' ifadelerinin integralini al}}

? coktan
y'' + 4y = sec 2x denkleminin özel çözümü hangisidir?
- (x/2) cos 2x
* (x/2) sin 2x + (1/4) cos 2x ln|cos 2x|
- (1/2) sin 2x ln|cos 2x|
- x sin 2x
- (1/4) cos 2x
> W = 2, u₁ = (1/4)ln|cos 2x|, u₂ = x/2. {{neden: Wronskiyeni bul ve parametrelerin değişimi integrallerinden u₁, u₂'yi çıkar}}

? coktan
my'' + cy' + ky = 0 sisteminde kritik sönüm katsayısı hangisidir?
- √(mk)
- 4mk
* 2√(mk)
- k/m
- m/k
> c² = 4mk. {{neden: Kritik sönüm için karakteristik denklemin diskriminantını sıfıra eşitle}}

? coktan
x²y'' + xy' − y = x (x > 0) denkleminde y₁ = x, y₂ = 1/x verildiğinde parametrelerin değişimi için R(x) nedir?
- x
- x²
- 1
* 1/x
- 1/x²
> Standart biçim: x²'ye bölünür.

? coktan
y'' + y = csc x denkleminin özel çözümü hangisidir (0 < x < π)?
- x sin x + cos x ln sin x
- x cos x − sin x ln sin x
- cos x ln sin x
- −x sin x
* −x cos x + sin x ln(sin x)
> u₁' = −1, u₂' = cot x. {{neden: Parametrelerin değişimi formüllerinde y₁, y₂, R ve W'yi yerine koy}}

? dy
Sönümsüz bir sistem doğal frekansına eşit frekansla zorlanırsa genlik zamanla doğrusal olarak artar.
= doğru
> Rezonans: y_p ∝ t sin ω₀t.

? klasik
y'' − 2y' + y = eˣ/x (x > 0) denklemini çözünüz.
= y_h = (c₁ + c₂x)eˣ; y₁ = eˣ, y₂ = xeˣ, W = e²ˣ. u₁' = −xeˣ(eˣ/x)/e²ˣ = −1 ⇒ u₁ = −x. u₂' = eˣ(eˣ/x)/e²ˣ = 1/x ⇒ u₂ = ln x. y_p = −xeˣ + xeˣ ln x. −xeˣ homojen çözüme katılır ⇒ y = (c₁ + c₂x)eˣ + xeˣ ln x. Puanlama: W 2, u₁ 3, u₂ 3, sonuç 2. {{neden: Çift karakteristik kökten homojen çözümü yaz ¦ Temel çözümleri seç ve Wronskiyen determinantını bul ¦ Parametrelerin değişimi formülünde yerine koyup sadeleştir ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde yerine koyup üstel terimleri sadeleştir ¦ u₂' integralini al, y_p'yi oluşturup homojenle çakışan terimi ayır ¦ Homojen ve kalan özel çözümü toplayarak genel çözümü yaz}}
> eˣ/x için belirsiz katsayılar yöntemi kullanılamaz.

? klasik
y'' + 4y = sec 2x denklemini (|x| < π/4) çözünüz.
= y₁ = cos 2x, y₂ = sin 2x, W = 2. u₁' = −sin 2x sec 2x/2 = −(1/2)tan 2x ⇒ u₁ = (1/4)ln|cos 2x|. u₂' = cos 2x sec 2x/2 = 1/2 ⇒ u₂ = x/2. y_p = (1/4)cos 2x ln|cos 2x| + (x/2)sin 2x. y = c₁cos 2x + c₂sin 2x + y_p. Puanlama: W 2, u₁ 3, u₂ 2, sonuç 3. {{neden: Homojen temel çözümleri yaz ve Wronskiyen determinantını bul ¦ Parametrelerin değişimi formülünde yerine koyup trigonometrik sadeleştirme yap ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde yerine koyup kosinüs ile sekantı sadeleştir ¦ u₂' ifadesinin integralini al ¦ Bulunan u₁ ve u₂ ifadelerini y_p formülünde yerine yaz ¦ Homojen ve özel çözümü toplayarak genel çözümü yaz}}
> ∫ tan 2x dx = −(1/2)ln|cos 2x|. {{neden: Değişken değiştirme yöntemiyle tanjant integralini al}}

? klasik
y'' + y = csc x (0 < x < π) denklemini çözünüz.
= W = 1. u₁' = −sin x csc x = −1 ⇒ u₁ = −x. u₂' = cos x csc x = cot x ⇒ u₂ = ln(sin x). y_p = −x cos x + sin x ln(sin x). y = c₁cos x + c₂sin x − x cos x + sin x ln(sin x). Puanlama: u₁ 3, u₂ 4, sonuç 3. {{neden: Kosinüs ve sinüs temel çözümlerinin Wronskiyenini bul ¦ İlk parametre formülünde yerine koyup sinüs ile kosekantı sadeleştir ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde yerine koyup kotanjant biçimine getir ¦ u₂' ifadesinin integralini al ¦ Bulunan u₁ ve u₂ ifadelerini y_p formülünde yerine yaz ¦ Homojen ve özel çözümü toplayarak genel çözümü yaz}}
> Kontrol türev alınarak yapılabilir.

? klasik
x²y'' + xy' − y = x (x > 0) denkleminin homojen çözümleri x ve 1/x'tir. Özel çözümü bulunuz.
= Standart: R = x/x² = 1/x. W(x, 1/x) = x(−1/x²) − (1/x)(1) = −2/x. u₁' = −(1/x)(1/x)/(−2/x) = 1/(2x) ⇒ u₁ = (1/2)ln x. u₂' = x(1/x)/(−2/x) = −x/2 ⇒ u₂ = −x²/4. y_p = (x/2)ln x − x/4. −x/4 homojene katılır ⇒ y = c₁x + c₂/x + (x/2)ln x. Puanlama: R 2, W 2, u'lar 4, sonuç 2. {{neden: Denklemi x² ile bölerek standart biçimdeki R terimini bul ¦ Temel çözümlerin Wronskiyen determinantını açıp sadeleştir ¦ İlk parametre formülünde y₂, R ve W'yi yerine koy ¦ u₁' integralini al, ikinci parametre formülünden u₂' ifadesini bul ¦ u₂' ifadesinin integralini al ¦ u₁ ve u₂ ifadelerini y_p formülünde yerine koyup sadeleştir ¦  ¦ Homojen ve kalan özel çözümü toplayarak genel çözümü yaz}}
> Kontrol: y = (x ln x)/2 ⇒ x²/(2x) + x(ln x + 1)/2 − (x ln x)/2 = x ✓. {{neden:  ¦ Türevleri denklemde yerine koyup sağ tarafa eşitliğini doğrula}}

? klasik
Seri RLC devresinde L = 1 H, R = 2 Ω, C = 0,2 F ve sabit kaynak E = 10 V vardır; q(0) = 0, q'(0) = 0. Yük q(t)'yi bulunuz ve son (kararlı) yükü belirtiniz.
= q'' + 2q' + 5q = 10. q_p = 2 (sabit). q_h = e⁻ᵗ(c₁cos 2t + c₂sin 2t). q(0) = c₁ + 2 = 0 ⇒ c₁ = −2. q'(0) = −c₁ + 2c₂ = 0 ⇒ c₂ = −1. q(t) = 2 − e⁻ᵗ(2 cos 2t + sin 2t). Son yük CE = 2 C. Puanlama: model 2, q_p 2, sabitler 4, son yük 2. {{neden: Verilen L, R, C ve E değerlerini devre denklemine yaz ¦ Sabit sağ taraf için sabit özel çözüm bul ¦ Karmaşık karakteristik köklerden homojen çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Denklemden c₁ sabitini çek ¦ Genel çözümün türevinde ikinci başlangıç koşulunu uygula ¦ c₁ değerini yerine koyup c₂ sabitini çek ¦ Bulunan sabitleri genel çözümde yerine yaz ¦ Üstel terim sıfıra giderken kararlı yük değerini belirle}}
> Kondansatör salınımlarla son yüke yaklaşır (eksik sönüm).

? klasik
Bir yay-kütle sisteminde m = 1, c = 2, k = 5 ve zorlayıcı kuvvet F(t) = 10 cos t'dir. Kalıcı çözümü bulunuz ve genliğini hesaplayınız.
= y'' + 2y' + 5y = 10 cos t (10. hafta Örnek 9) ⇒ y_p = 2 cos t + sin t. Genlik √(4 + 1) = √5 ≈ 2,24. Genel formülle: F₀/√((k − mω²)² + c²ω²) = 10/√(16 + 4) = 10/√20 = √5 ✓. Puanlama: y_p 5, genlik 3, formülle kontrol 2. {{neden: Verilen m, c, k ve F değerlerini hareket denklemine yaz ¦ Önceki çözümden y_p'yi al ve katsayıların kareleri toplamının kökünden genliği bul ¦ Parametreleri genel genlik formülünde yerine koyup sonucu doğrula}}
> Geçici çözüm e⁻ᵗ ile söner; kalıcı çözüm zorlayıcı frekansta salınır.

## zor

? coktan
y'' + 3y' + 2y = 1/(1 + eˣ) denkleminde y₁ = e⁻ˣ, y₂ = e⁻²ˣ için u₁ hangisidir?
* ln(1 + eˣ)
- eˣ − ln(1 + eˣ)
- −ln(1 + eˣ)
- e⁻ˣ ln(1 + eˣ)
- x − ln(1 + eˣ)
> W = −e⁻³ˣ; u₁' = eˣ/(1 + eˣ). {{neden: Temel çözümlerin Wronskiyen determinantını bul ¦ Parametrelerin değişimi formülünde y₂, R ve W'yi yerine koy}}

? coktan
Sönümlü zorlanmış titreşimde kalıcı genliğin en büyük olduğu zorlama frekansı (c² < 2mk için) hangisidir?
- ω₀
* √(ω₀² − c²/(2m²))
- ω₀/2
- 2ω₀
- c/(2m)
> Genliğin paydası ω'ya göre türevlenip sıfıra eşitlenir.

? coktan
y'' + 2y' + y = e⁻ˣ ln x (x > 0) denkleminin özel çözümü hangisidir?
- e⁻ˣ ln x
- xe⁻ˣ ln x
* (x²e⁻ˣ/4)(2 ln x − 3)
- x²e⁻ˣ ln x
- e⁻ˣ(x ln x − x)
> y₁ = e⁻ˣ, y₂ = xe⁻ˣ, W = e⁻²ˣ. {{neden: Çift kökten temel çözümleri yaz ve Wronskiyeni bul}}

? coktan
Bir LC devresi (R = 0) doğal frekansına eşit frekansta E = E₀ sin ω₀t ile sürülürse akım için ne söylenebilir?
- Sabit kalır
- Söner
- Sıfır olur
* Genliği zamanla doğrusal artar (rezonans)
- Frekansı iki katına çıkar
> Sönümsüz rezonans.

? coktan
Parametrelerin değişimi yönteminde u₁ ve u₂'nin integrallerine eklenen sabitler için ne söylenir?
- Özel çözümü değiştirir
- Sıfır olmak zorundadır
- Başlangıç koşulundan belirlenir ve gereklidir
- Wronskiyene eşittir
* Homojen çözüme katıldıkları için ihmal edilebilir
> c₁y₁ + c₂y₂ terimleri ekler.

? dy
Parametrelerin değişimi yöntemi, homojen denklemin temel çözüm kümesi bilinmeden uygulanabilir.
= yanlış
> y₁ ve y₂ bilinmelidir; Wronskiyen ve formüller bunlara dayanır.

? klasik
y'' + 3y' + 2y = 1/(1 + eˣ) denklemini parametrelerin değişimiyle çözünüz.
= y₁ = e⁻ˣ, y₂ = e⁻²ˣ, W = e⁻ˣ(−2e⁻²ˣ) − e⁻²ˣ(−e⁻ˣ) = −e⁻³ˣ. u₁' = −e⁻²ˣ R/W = e^{x}/(1 + eˣ) ⇒ u₁ = ln(1 + eˣ). u₂' = e⁻ˣR/W = −e²ˣ/(1 + eˣ) = −eˣ + eˣ/(1 + eˣ) ⇒ u₂ = −eˣ + ln(1 + eˣ). y_p = e⁻ˣ ln(1 + eˣ) + e⁻²ˣ(−eˣ + ln(1 + eˣ)) = (e⁻ˣ + e⁻²ˣ)ln(1 + eˣ) − e⁻ˣ. y = c₁e⁻ˣ + c₂e⁻²ˣ + (e⁻ˣ + e⁻²ˣ)ln(1 + eˣ). Puanlama: W 2, u₁ 3, u₂ 3, sonuç 2. {{neden: Homojen temel çözümleri yaz ve Wronskiyen determinantını aç ¦ İlk parametre formülünde y₂, R ve W'yi yerine koyup sadeleştir ¦ Paydanın türevi pay kısmında olduğundan logaritmik integrali al ¦ İkinci parametre formülünde yerine koyup polinom bölmesiyle ayır ¦ Ayrılan terimlerin integralini alarak u₂'yi bul ¦ u₁ ve u₂'yi y_p formülünde yerine koyup ortak paranteze al ¦ Homojenle çakışan terimi sabite katıp genel çözümü yaz}}
> e²ˣ/(1 + eˣ) = eˣ − eˣ/(1 + eˣ) polinom bölmesi.

? klasik
y'' + 2y' + y = e⁻ˣ ln x (x > 0) denklemini çözünüz.
= y₁ = e⁻ˣ, y₂ = xe⁻ˣ, W = e⁻²ˣ. u₁' = −xe⁻ˣ · e⁻ˣ ln x / e⁻²ˣ = −x ln x ⇒ u₁ = −(x²/2)ln x + x²/4. u₂' = ln x ⇒ u₂ = x ln x − x. y_p = e⁻ˣ[−(x²/2)ln x + x²/4 + x² ln x − x²] = e⁻ˣ[(x²/2)ln x − (3/4)x²] = (x²e⁻ˣ/4)(2 ln x − 3). Genel çözüm y = (c₁ + c₂x)e⁻ˣ + (x²e⁻ˣ/4)(2 ln x − 3). Puanlama: W 2, u₁ 3, u₂ 2, sadeleştirme 3. {{neden: Çift kökten temel çözümleri yaz ve Wronskiyeni bul ¦ İlk parametre formülünde yerine koyup üstel terimleri sadeleştir ¦ Kısmi integrasyon uygulayarak u₁' ifadesinin integralini al ¦ İkinci parametre formülünde yerine koyup sadeleştir ¦ Kısmi integrasyonla u₂'yi bul, y_p'de yerine koyup benzer terimleri topla ¦ Homojen çözümle özel çözümü topla}}
> ∫ x ln x dx = (x²/2)ln x − x²/4. {{neden: Kısmi integrasyon kuralıyla logaritmalı çarpımın integralini al}}

? klasik
my'' + cy' + ky = F₀cos ωt sisteminin kalıcı çözümünün genliğinin G(ω) = F₀/√((k − mω²)² + c²ω²) olduğunu gösteriniz.
= y_p = A cos ωt + B sin ωt. Yerine konunca: cos ωt: (k − mω²)A + cωB = F₀; sin ωt: (k − mω²)B − cωA = 0. Çözüm: A = F₀(k − mω²)/D, B = F₀cω/D, D = (k − mω²)² + c²ω². Genlik √(A² + B²) = F₀√((k − mω²)² + c²ω²)/D = F₀/√D. ∎ Puanlama: tahmin 2, denklem sistemi 4, çözüm 2, genlik 2. {{neden: Zorlayıcı terim için trigonometrik özel çözüm tahmini yaz ¦ Türevleri denklemde yerine koyup kosinüs katsayılarını eşitle ¦ Denklemdeki sinüs katsayılarını sıfıra eşitle ¦ İki bilinmeyenli doğrusal sistemi çözerek A ve B'yi bul ¦ A ve B ifadelerini genlik formülünde yerine koyup sadeleştir}}
> c = 0 ve ω = √(k/m) ⇒ D = 0: rezonans. {{neden: Sönümsüz ve doğal frekansla eşit zorlama durumunu al ¦ Payda sıfırlandığından genliğin sonsuza gittiği rezonans durumunu gör}}

? klasik
Bir yay-kütle sisteminde m = 1, k = 9 ve sönüm yoktur; sistem F(t) = 6 cos 3t ile zorlanıyor (y(0) = 0, y'(0) = 0). y(t)'yi bulunuz ve fiziksel olarak yorumlayınız.
= y'' + 9y = 6 cos 3t; ω = ω₀ = 3 ⇒ rezonans: y_p = t(A cos 3t + B sin 3t) ⇒ 6B cos 3t − 6A sin 3t = 6 cos 3t ⇒ B = 1, A = 0 ⇒ y_p = t sin 3t. y = c₁cos 3t + c₂sin 3t + t sin 3t; y(0) = 0 ⇒ c₁ = 0; y'(0) = 3c₂ = 0 ⇒ c₂ = 0 ⇒ y = t sin 3t. Genlik t ile sınırsız büyür; gerçek sistemde yay kopar veya doğrusal model geçerliliğini yitirir. Puanlama: rezonans tespiti 3, y_p 4, BDP 2, yorum 1. {{neden: Verilen m, k ve F değerlerini hareket denklemine yaz ¦ Zorlayıcı frekansın doğal frekansa eşit olduğunu belirle ¦ Rezonans nedeniyle trigonometrik tahmini t ile çarp ¦ y_p'nin ikinci türevini alıp denklemde yerine koy ¦ Kosinüs ve sinüs katsayılarını eşitleyerek A ve B'yi bul ¦ Bulunan katsayıları y_p ifadesinde yerine yaz ¦ Homojen ve özel çözümü toplayarak genel çözümü yaz ¦  ¦ İlk başlangıç koşulunu genel çözümde yerine koyup c₁'i bul ¦ Genel çözümün türevinde ikinci başlangıç koşulunu uygula ¦ Denklemden c₂ sabitini çek ¦ Sıfır çıkan sabitleri genel çözümde yerine yaz}}
> Aynı sonuç parametrelerin değişimiyle de bulunur.

? klasik
y'' − y = 2/(eˣ + e⁻ˣ) = sech x denkleminin özel çözümünü parametrelerin değişimiyle bulunuz.
= y₁ = eˣ, y₂ = e⁻ˣ, W = −2. R = 2/(eˣ + e⁻ˣ). u₁' = −e⁻ˣR/(−2) = e⁻ˣ/(eˣ + e⁻ˣ) = 1/(e²ˣ + 1) ⇒ u₁ = x − (1/2)ln(e²ˣ + 1). u₂' = eˣR/(−2) = −eˣ/(eˣ + e⁻ˣ) = −e²ˣ/(e²ˣ + 1) ⇒ u₂ = −(1/2)ln(e²ˣ + 1). y_p = eˣ[x − (1/2)ln(e²ˣ + 1)] − (1/2)e⁻ˣ ln(e²ˣ + 1). Puanlama: W 2, u₁ 4, u₂ 3, sonuç 1. {{neden: Homojen temel çözümleri yaz ve Wronskiyen determinantını bul ¦  ¦ İlk parametre formülünde yerine koyup pay ve paydayı eˣ ile çarp ¦ Kesri iki terime ayırıp integralini al ¦ İkinci parametre formülünde yerine koyup pay ve paydayı eˣ ile çarp ¦ Değişken değiştirme ile logaritmik integrali al ¦ Bulunan u₁ ve u₂ ifadelerini y_p formülünde yerine yaz}}
> 1/(e²ˣ + 1) = 1 − e²ˣ/(e²ˣ + 1). {{neden: Paya e²ˣ ekleyip çıkararak kesri integrallenebilir biçime ayır}}

? klasik
Bir LC devresinde L = 1 H, C = 0,25 F'tır ve kaynak E(t) = sin ωt'dir. Hangi ω değerinde rezonans olur? ω = 1 için kalıcı yük çözümünü bulunuz.
= q'' + 4q = sin ωt; ω₀ = 1/√(LC) = 2 ⇒ ω = 2'de rezonans. ω = 1: q_p = A sin t ⇒ (−1 + 4)A = 1 ⇒ A = 1/3 ⇒ q_p = (1/3)sin t. Puanlama: ω₀ 4, q_p 5, yorum 1. {{neden: Verilen L, C ve E değerlerini devre denklemine yaz ¦ LC devresinin doğal açısal frekans formülünü uygula ¦ Zorlayıcı frekans doğal frekansa eşitken rezonans oluşacağını belirt ¦ Çakışma olmadığından sinüs biçiminde özel çözüm tahmini seç ¦ q_p ve ikinci türevini denklemde yerine koyup katsayıları eşitle ¦ Denklemden A sabitini çek ¦ Bulunan A değerini q_p ifadesinde yerine yaz}}
> Rezonans frekansında devre radyo alıcılarındaki gibi seçici davranır.

## kolay

? klasik
y'' − 5y' + 6y = eˣ denkleminin özel çözümünü hem belirsiz katsayılarla hem parametrelerin değişimiyle bulup sonuçları karşılaştırınız.
= Belirsiz katsayılar: y_p = Aeˣ ⇒ A(1 − 5 + 6) = 1 ⇒ A = 1/2. Parametrelerin değişimi: y₁ = e²ˣ, y₂ = e³ˣ, W = e⁵ˣ. u₁' = −e³ˣeˣ/e⁵ˣ = −e⁻ˣ ⇒ u₁ = e⁻ˣ; u₂' = e²ˣeˣ/e⁵ˣ = e⁻²ˣ ⇒ u₂ = −e⁻²ˣ/2. y_p = e⁻ˣe²ˣ − (1/2)e⁻²ˣe³ˣ = eˣ − eˣ/2 = eˣ/2. İki yöntem aynı sonucu verir. Puanlama: belirsiz katsayılar 3, parametrelerin değişimi 5, karşılaştırma 2. {{neden: Çakışma olmadığından üstel özel çözüm tahmini seç ¦ y_p ve türevlerini denklemde yerine koyup eˣ katsayılarını eşitle ¦ Denklemden A sabitini çek ¦ Homojen temel çözümleri yaz ve Wronskiyen determinantını bul ¦ İlk parametre formülünde yerine koyup üsleri sadeleştir ¦ u₁' ifadesinin integralini al ¦ İkinci parametre formülünde yerine koyup üsleri sadeleştir ¦ u₂' ifadesinin integralini al ¦ u₁ ve u₂'yi y_p formülünde yerine koyup benzer terimleri topla}}
> Uygulanabildiğinde belirsiz katsayılar daha kısadır.

## zor

? klasik
x²y'' − 3xy' + 4y = x² ln x (x > 0) denkleminin homojen çözümleri x² ve x² ln x'tir. Özel çözümü bulunuz.
= Standart biçim: R = ln x. W(x², x² ln x) = x²(2x ln x + x) − x² ln x · 2x = x³. u₁' = −x² ln x · ln x/x³ = −(ln x)²/x ⇒ u₁ = −(ln x)³/3. u₂' = x² ln x/x³ = ln x/x ⇒ u₂ = (ln x)²/2. y_p = −(x²/3)(ln x)³ + (x²/2)(ln x)³ = (x²/6)(ln x)³. Genel: y = (c₁ + c₂ ln x)x² + (x²/6)(ln x)³. Puanlama: R 2, W 2, u'lar 4, sonuç 2. {{neden: Denklemi x²'ye bölerek standart biçime getir ve Wronskian determinantını aç ¦ Parametrelerin değişimi formülünde y₂, R ve W'yi yerine koyup sadeleştir ¦ u₁' ifadesini ln x değişken değiştirmesiyle integre et ¦ Parametrelerin değişimi formülünde y₁, R ve W'yi yerine koyup sadeleştir ¦ u₂' ifadesini ln x değişken değiştirmesiyle integre et ¦ y_p için u₁y₁ ile u₂y₂ çarpımlarını toplayıp benzer terimleri birleştir ¦ Homojen çözüm ile özel çözümü toplayarak genel çözümü yaz}}
> u = ln x yerine koymasıyla integraller ∫ u² du ve ∫ u du olur.
