# 12. Hafta: İntegral Teknikleri I

## kolay

? coktan
Kısmi integrasyon formülü aşağıdakilerden hangisidir?
* ∫ u dv = u v − ∫ v du
- ∫ u dv = u v + ∫ v du
- ∫ u dv = u′ v − ∫ v du
- ∫ u dv = ∫ u du · ∫ dv
- ∫ u dv = u v
> Çarpım kuralından gelir: (uv)′ = u′v + uv′ ⇒ ∫ u dv = uv − ∫ v du. {{neden:  ¦ İki tarafın integralini alıp terimleri düzenle}}

? coktan
∫ x eˣ dx nedir?
- x eˣ + C
* (x − 1)eˣ + C
- (x + 1)eˣ + C
- x² eˣ/2 + C
- eˣ + C
> u = x, dv = eˣ dx ⇒ x eˣ − ∫ eˣ dx = (x − 1)eˣ. {{neden: Kısmi integrasyon için u ve dv parçalarını seç ¦ Kısmi integrasyon formülünü uygula ve kalan integrali al}}

? coktan
∫ x eˣ dx integralinde LİATE kuralına göre u ne seçilmelidir?
- eˣ
- x eˣ
* x
- dx
- eˣ dx
> Cebirsel (A) fonksiyon, üstelden (E) önce gelir; u = x seçilir.

? coktan
∫ ln x dx nedir?
- 1/x + C
- x ln x + C
- (ln x)²/2 + C
* x ln x − x + C
- ln x − x + C
> u = ln x, dv = dx ⇒ x ln x − ∫ x · (1/x) dx = x ln x − x. {{neden: Kısmi integrasyon için u ve dv parçalarını seç ¦ Kısmi integrasyon formülünü uygula ve sadeleştir}}

? coktan
sin²x aşağıdaki ifadelerden hangisine eşittir?
- (1 + cos 2x)/2
- 1 − cos 2x
- sin 2x/2
- (cos 2x − 1)/2
* (1 − cos 2x)/2
> Yarım açı formülü: cos 2x = 1 − 2 sin²x ⇒ sin²x = (1 − cos 2x)/2. {{neden:  ¦ Terimi yalnız bırakarak sinüs karesini çek}}

? coktan
∫ dx/√(4 − x²) nedir?
* arcsin(x/2) + C
- arcsin x + C
- 2 arcsin(x/2) + C
- arctan(x/2) + C
- (1/2) arcsin x + C
> ∫ dx/√(a² − x²) = arcsin(x/a) + C, a = 2. {{neden: Standart arcsin integral kalıbını uygula}}

? coktan
√(9 − x²) içeren bir integralde hangi dönüşüm uygundur?
- x = 3 tan θ
* x = 3 sin θ
- x = 3 sec θ
- x = 9 sin θ
- x = sin θ
> √(a² − x²) için x = a sin θ; a = 3. {{neden: Kök içi fark için standart sinüs dönüşümünü seç ¦ Sabit terimin karekökünü belirle}}

? dy
∫ x cos x dx integralinde u = cos x seçmek işi kolaylaştırır.
= yanlış
> LİATE'ye göre cebirsel (x) trigonometrikten önce gelir; u = x seçilmelidir. u = cos x seçilirse integral daha karmaşık hale gelir (x²/2 sin x).

? dy
∫ tan²x dx = tan x − x + C'dir.
= doğru
> tan²x = sec²x − 1 ⇒ ∫ sec²x dx − ∫ dx = tan x − x. {{neden: Pisagor trigonometrik özdeşliğiyle tanjant karesini değiştir ¦ İntegrali iki parçaya ayırıp temel integralleri al}}

? dy
∫₀¹ √(1 − x²) dx = π/4'tür.
= doğru
> Bu, yarıçapı 1 olan çeyrek dairenin alanıdır: π · 1²/4.

## orta

? coktan
∫ x sin x dx nedir?
- x cos x + sin x + C
- −x cos x − sin x + C
* −x cos x + sin x + C
- x sin x + cos x + C
- −x sin x + C
> u = x, dv = sin x dx ⇒ v = −cos x. −x cos x + ∫ cos x dx = −x cos x + sin x. {{neden: Kısmi integrasyon için u ve dv parçalarını seç ¦ Ters türevi bulup kısmi integrasyon formülünü uygula}}

? coktan
∫ sin³x dx nedir?
- cos x − cos³x/3 + C
- sin⁴x/4 + C
- −cos³x/3 + C
* −cos x + cos³x/3 + C
- 3 sin²x cos x + C
> sin³x = (1 − cos²x) sin x; u = cos x ⇒ −∫ (1 − u²) du = −u + u³/3. {{neden: Tek kuvveti ayırıp Pisagor özdeşliğini kullan ¦ Kosinüs terimine değişken değiştirme uygula ¦ Polinom integralini al}}

? coktan
∫ sin²x dx nedir?
- sin³x/3 + C
- x/2 + sin(2x)/4 + C
- −cos²x/2 + C
- x − sin(2x)/2 + C
* x/2 − sin(2x)/4 + C
> sin²x = (1 − cos 2x)/2 ⇒ x/2 − sin(2x)/4. {{neden: Yarım açı özdeşliğiyle kuvveti düşür ¦ Terim terim integral al}}

? coktan
∫₀¹ x eˣ dx kaçtır?
* 1
- e
- e − 1
- 0
- 2
> [(x − 1)eˣ]₀¹ = 0 − (−1) = 1. {{neden: Ters türevde üst ve alt sınırları yerine koy}}

? coktan
∫ x ln x dx nedir?
- x² ln x + C
* (x²/2) ln x − x²/4 + C
- (x²/2) ln x + x²/4 + C
- x ln x − x + C
- ln x/2 + C
> u = ln x, dv = x dx ⇒ (x²/2) ln x − ∫ (x²/2)(1/x) dx = (x²/2) ln x − x²/4. {{neden: Kısmi integrasyon için logaritmayı u seç ¦ Kısmi integrasyon formülünü uygula ve sadeleştir}}

? coktan
∫ dx/(x² + 9) nedir?
- arctan(x/3) + C
- 3 arctan(x/3) + C
* (1/3) arctan(x/3) + C
- (1/9) arctan x + C
- ln(x² + 9) + C
> ∫ dx/(x² + a²) = (1/a) arctan(x/a); a = 3. {{neden: Standart arctan integral kalıbını kullan ¦ Sabit terimin karekökünü belirle}}

? coktan
∫ cos³x dx nedir?
- cos⁴x/4 + C
- −sin x + sin³x/3 + C
- sin³x/3 + C
* sin x − sin³x/3 + C
- 3 cos²x sin x + C
> cos³x = (1 − sin²x) cos x; u = sin x ⇒ ∫ (1 − u²) du = u − u³/3. {{neden: Tek kuvveti ayırıp Pisagor özdeşliğini kullan ¦ Sinüs terimine değişken değiştirme uygula ¦ Polinom integralini al}}

? coktan
∫₀^π sin²x dx kaçtır?
- π
- 0
- 1
- 2
* π/2
> [x/2 − sin(2x)/4]₀^π = π/2. {{neden: Yarım açıdan gelen ters türevde sınırları yerine koy}}

? dy
∫ arctan x dx integrali u = arctan x, dv = dx seçilerek kısmi integrasyonla çözülür.
= doğru
> LİATE'de ters trigonometrik en önde gelenlerdendir. Sonuç x arctan x − (1/2) ln(1 + x²) + C.

? klasik
∫ x² eˣ dx integralini kısmi integrasyonla hesaplayınız.
= u = x², dv = eˣ dx ⇒ du = 2x dx, v = eˣ: x² eˣ − ∫ 2x eˣ dx. İkinci integral için u = 2x, dv = eˣ dx: ∫ 2x eˣ dx = 2x eˣ − 2eˣ. Sonuç: x² eˣ − 2x eˣ + 2eˣ + C = eˣ(x² − 2x + 2) + C. Kontrol: türev eˣ(x² − 2x + 2) + eˣ(2x − 2) = x² eˣ ✓. Puanlama: ilk kısmi integrasyon 4, ikinci kısmi integrasyon 4, sonuç ve kontrol 2. {{neden: İlk kısmi integrasyon için u ve dv seç ¦ Türev ile ters türevi bulup formülü uygula ¦ Kalan integrale tekrar kısmi integrasyon uygula ¦ Parçaları birleştirip türev alarak doğrula}}
> Polinomun derecesi kadar (burada 2) kısmi integrasyon gerekir; işaretleri her adımda dikkatle taşı.

## zor

? coktan
∫ eˣ sin x dx nedir?
* eˣ(sin x − cos x)/2 + C
- eˣ cos x + C
- eˣ(sin x + cos x)/2 + C
- −eˣ cos x + C
- eˣ(sin x − cos x) + C
> İki kez kısmi integrasyon: I = eˣ sin x − eˣ cos x − I ⇒ I = eˣ(sin x − cos x)/2. {{neden:  ¦ İntegral terimini sol tarafa toplayıp böl}}

? coktan
∫ x² sin x dx nedir?
- x² cos x − 2x sin x − 2 cos x + C
* −x² cos x + 2x sin x + 2 cos x + C
- −x² cos x + 2x sin x − 2 cos x + C
- −x² cos x + 2 cos x + C
- x² sin x + 2x cos x + C
> u = x²: −x² cos x + ∫ 2x cos x dx; ikinci adım 2x sin x + 2 cos x.

? coktan
∫ arctan x dx nedir?
- 1/(1 + x²) + C
- x arctan x + (1/2) ln(1 + x²) + C
* x arctan x − (1/2) ln(1 + x²) + C
- arctan²x/2 + C
- x arctan x − ln(1 + x²) + C
> u = arctan x, dv = dx ⇒ x arctan x − ∫ x/(1 + x²) dx = x arctan x − (1/2) ln(1 + x²). {{neden: Kısmi integrasyon için ters tanjantı u seç ¦ Formülü uygula ve kesirli integrali logaritmayla al}}

? coktan
∫ sin²x cos²x dx nedir?
- x/4 − sin(4x)/16 + C
- sin³x cos³x/9 + C
- x/8 + sin(4x)/32 + C
* x/8 − sin(4x)/32 + C
- sin²(2x)/8 + C
> sin x cos x = sin 2x/2 ⇒ sin²x cos²x = sin²(2x)/4 = (1 − cos 4x)/8. İntegral x/8 − sin(4x)/32. {{neden: İki kat açı özdeşliğini uygula ¦ Kare alıp yarım açı özdeşliğiyle kuvveti düşür ¦ Terim terim integral al}}

? coktan
∫ dx/(x²√(x² + 4)) integralinde x = 2 tan θ dönüşümü yapılırsa sonuç aşağıdakilerden hangisidir?
- √(x² + 4)/(4x) + C
- −√(x² + 4)/x + C
- (1/2) arctan(x/2) + C
- −x/(4√(x² + 4)) + C
* −√(x² + 4)/(4x) + C
> dx = 2 sec²θ dθ, √(x² + 4) = 2 sec θ: ∫ 2 sec²θ/(4 tan²θ · 2 sec θ) dθ = (1/4)∫ cos θ/sin²θ dθ = −1/(4 sin θ). sin θ = x/√(x² + 4) ⇒ −√(x² + 4)/(4x). {{neden: Dönüşümü yerine koyup sadeleştir ve integrali al ¦ Dik üçgenden sinüs değerini x cinsinden yaz ¦ Eski değişkene geri dön}}

? coktan
∫₁^e ln x dx kaçtır?
* 1
- e
- e − 1
- 0
- e − 2
> [x ln x − x]₁^e = (e − e) − (0 − 1) = 1. {{neden: Logaritmanın ters türevinde sınırları yerine koy}}

? coktan
∫ sec³x dx için aşağıdaki ifadelerden hangisi doğrudur?
- sec⁴x/4 + C
* (1/2)(sec x tan x + ln|sec x + tan x|) + C
- tan x sec x + C
- (1/2) sec²x tan x + C
- ln|sec x + tan x| + C
> u = sec x, dv = sec²x dx ile kısmi integrasyon ve tan²x = sec²x − 1 kullanılınca integral döngüsel olarak kendine döner; sonuç (1/2)(sec x tan x + ln|sec x + tan x|).

? dy
∫ x eˣ dx integrali u = eˣ, dv = x dx seçilerek daha kolay çözülür.
= yanlış
> Bu seçimle ∫ (x²/2) eˣ dx çıkar ve polinomun derecesi artar; integral zorlaşır. Doğru seçim u = x'tir.

? klasik
∫₀² √(4 − x²) dx integralini trigonometrik değişken değiştirme ile hesaplayınız ve sonucu geometrik olarak yorumlayınız.
= x = 2 sin θ, dx = 2 cos θ dθ, √(4 − 4 sin²θ) = 2 cos θ (θ ∈ [0, π/2]'de cos θ ≥ 0). Sınırlar: x = 0 ⇒ θ = 0; x = 2 ⇒ θ = π/2. İntegral ∫₀^(π/2) 4 cos²θ dθ = 4 ∫₀^(π/2) (1 + cos 2θ)/2 dθ = 2[θ + sin 2θ/2]₀^(π/2) = 2 · π/2 = π. Geometrik anlam: y = √(4 − x²) yarıçapı 2 olan çemberin üst yarısıdır; [0, 2] aralığındaki alan çeyrek dairedir: π · 2²/4 = π ✓. Puanlama: dönüşüm 3, sınırlar 2, yarım açı ve integral 3, geometrik yorum 2. {{neden: Trigonometrik dönüşümü ve kök sadeleştirmesini yap ¦  ¦ Alt x sınırından açı sınırını bul ¦  ¦ Üst x sınırından açı sınırını bul ¦ Çeyrek daire alan formülüyle sonucu doğrula}}
> Kök içi a² − x² ise sonucu çember alanıyla kontrol etmek hızlı ve güvenilir bir doğrulamadır.

? klasik
∫ e^(2x) cos x dx integralini hesaplayınız.
= I = ∫ e^(2x) cos x dx. u = e^(2x), dv = cos x dx: I = e^(2x) sin x − 2∫ e^(2x) sin x dx. J = ∫ e^(2x) sin x dx için u = e^(2x), dv = sin x dx: J = −e^(2x) cos x + 2I. Yerine koy: I = e^(2x) sin x − 2(−e^(2x) cos x + 2I) = e^(2x) sin x + 2e^(2x) cos x − 4I ⇒ 5I = e^(2x)(sin x + 2 cos x) ⇒ I = e^(2x)(sin x + 2 cos x)/5 + C. Puanlama: ilk kısmi integrasyon 3, ikinci kısmi integrasyon 3, döngüyü çözme 3, sonuç 1. {{neden: İntegrale bir ad ver ¦ İlk kısmi integrasyonu uygula ¦ Kalan integrale ikinci kısmi integrasyonu uygula ¦ İkinci ifadeyi ilk denklemde yerine yaz ¦ Aynı integral terimlerini sol tarafta topla ¦ Katsayıya bölerek integrali yalnız bırak}}
> Döngüsel integrallerde iki adımda aynı türden u (burada hep üstel) seçilmelidir; aksi halde başa dönülür.

## kolay

? klasik
∫ x cos x dx integralini kısmi integrasyonla hesaplayınız.
= u = x, dv = cos x dx ⇒ du = dx, v = sin x. ∫ = x sin x − ∫ sin x dx = x sin x + cos x + C. Puanlama: u, dv seçimi 3, formül 3, sonuç 4. {{neden: Kısmi integrasyon için u ve dv seç ¦ Türev ve ters türevi bulup formülü uygula}}
> LİATE: cebirsel (x) trigonometrikten önce gelir.

? klasik
∫ x e^(2x) dx integralini hesaplayınız.
= u = x, dv = e^(2x) dx ⇒ v = e^(2x)/2. ∫ = x e^(2x)/2 − ∫ e^(2x)/2 dx = x e^(2x)/2 − e^(2x)/4 + C = e^(2x)(2x − 1)/4 + C. Puanlama: seçim 3, v 2, sonuç 5. {{neden: Kısmi integrasyon için u ve dv seç ¦ Üstel terimin ters türevini bul ¦ Kısmi integrasyon formülünü uygula ve ortak paranteze al}}
> dv'nin integralini alırken iç fonksiyonun katsayısını unutma.

? klasik
∫ cos²x dx integralini yarım açı formülüyle hesaplayınız.
= cos²x = (1 + cos 2x)/2 ⇒ ∫ = x/2 + sin(2x)/4 + C. Puanlama: formül 4, integral 4, sonuç 2. {{neden: Yarım açı özdeşliğiyle kuvveti düşür ¦ Terim terim integral al}}
> Çift kuvvetli sin/cos integrallerinde yarım açı formülü kullanılır.

? klasik
∫ ln(2x) dx integralini hesaplayınız (x > 0).
= u = ln(2x), dv = dx ⇒ du = dx/x, v = x. ∫ = x ln(2x) − ∫ dx = x ln(2x) − x + C. Puanlama: seçim 4, du 2, sonuç 4. {{neden: Kısmi integrasyon için logaritmayı u seç ¦ Türev ve ters türevi bulup formülü uygula}}
> (ln 2x)′ = 2/(2x) = 1/x. {{neden: Zincir kuralıyla logaritmanın türevini al}}

? klasik
∫ sin x cos²x dx integralini hesaplayınız.
= u = cos x, du = −sin x dx ⇒ −∫ u² du = −cos³x/3 + C. Puanlama: u seçimi 5, integral 3, sonuç 2. {{neden: Kosinüs terimine değişken değiştirme uygula ¦ Kuvvet kuralıyla integrali alıp eski değişkene dön}}
> Tek kuvvetli sin varsa u = cos x seçilir.

? klasik
∫ dx/√(9 − x²) integralini hesaplayınız ve hangi trigonometrik dönüşüme karşılık geldiğini belirtiniz.
= x = 3 sin θ ⇒ dx = 3 cos θ dθ, √(9 − x²) = 3 cos θ ⇒ ∫ dθ = θ + C = arcsin(x/3) + C. Puanlama: dönüşüm 4, sadeleştirme 3, sonuç 3. {{neden: Kök içi fark için sinüs dönüşümü seç ¦ Diferansiyeli al ve kökü özdeşlikle sadeleştir ¦ İntegrali alıp ters sinüsle eski değişkene dön}}
> √(a² − x²) ⇒ x = a sin θ. {{neden:  ¦ Bu kök kalıbı için uygun sinüs dönüşümünü yaz}}

## orta

? klasik
∫ x² ln x dx integralini hesaplayınız.
= u = ln x, dv = x² dx ⇒ du = dx/x, v = x³/3. ∫ = (x³/3) ln x − ∫ (x³/3)(1/x) dx = (x³/3) ln x − x³/9 + C. Puanlama: LİATE seçimi 3, formül 3, sonuç 4. {{neden: LİATE kuralıyla logaritmayı u seç ¦ Türev ve ters türevi bul ¦ Kısmi integrasyon formülünü uygula ve sadeleştir}}
> Logaritma her zaman u seçilir.

? klasik
∫₀^π x sin x dx integralini hesaplayınız.
= ∫ x sin x dx = −x cos x + sin x. [·]₀^π = (−π cos π + 0) − 0 = π. Puanlama: ters türev 5, sınırlar 3, sonuç 2. {{neden: Kısmi integrasyonla ters türevi bulup sınırları uygula}}
> Belirli integralde kısmi integrasyonun uv terimi de sınırlarla hesaplanır.

? klasik
∫ cos³x dx integralini hesaplayınız.
= cos³x = (1 − sin²x) cos x; u = sin x ⇒ ∫ (1 − u²) du = sin x − sin³x/3 + C. Puanlama: ayırma 4, u 3, sonuç 3. {{neden: Tek kuvveti ayırıp Pisagor özdeşliğini kullan ¦ Sinüs terimine değişken değiştirme uygula ¦ Polinom integralini alıp eski değişkene dön}}
> Tek kuvvetli cos'tan bir tane ayır, kalanı sin cinsinden yaz.

? klasik
∫ x arctan x dx integralini hesaplayınız.
= u = arctan x, dv = x dx ⇒ v = x²/2. ∫ = (x²/2) arctan x − (1/2)∫ x²/(1 + x²) dx = (x²/2) arctan x − (1/2)∫ (1 − 1/(1 + x²)) dx = (x²/2) arctan x − x/2 + (1/2) arctan x + C. Puanlama: seçim 2, ilk adım 3, kesir ayırma 3, sonuç 2. {{neden: Kısmi integrasyon için ters tanjantı u seç ¦ Polinom teriminin ters türevini bul ¦ Formülü uygula ve kesri ayırarak integrali al}}
> x²/(1 + x²) = 1 − 1/(1 + x²) dönüşümü integrali basitleştirir.

? klasik
∫ dx/(x² + 6x + 13) integralini hesaplayınız.
= Kareye tamamla: (x + 3)² + 4 ⇒ (1/2) arctan((x + 3)/2) + C. Puanlama: kareye tamamlama 4, formül 4, sonuç 2.
> Payda çarpanlara ayrılmıyorsa kareye tamamla ve arctan formülünü kullan.

? klasik
∫ tan²x sec²x dx ve ∫ tan²x dx integrallerini hesaplayınız.
= Birincisi: u = tan x ⇒ tan³x/3 + C. İkincisi: tan²x = sec²x − 1 ⇒ tan x − x + C. Puanlama: her integral 5. {{neden: Tanjanta değişken değiştirme uygula ¦ Kuvvet kuralıyla integrali al ve diğerinde özdeşlik kullan ¦ Temel integralleri al}}
> sec² çarpanı varsa u = tan x; yoksa tan² = sec² − 1 özdeşliği. {{neden: -}}

## zor

? klasik
∫ e^x cos x dx integralini kısmi integrasyonla hesaplayınız.
= I = ∫ eˣ cos x dx. u = eˣ, dv = cos x dx: I = eˣ sin x − ∫ eˣ sin x dx. J = ∫ eˣ sin x dx = −eˣ cos x + I. ⇒ I = eˣ sin x + eˣ cos x − I ⇒ I = eˣ(sin x + cos x)/2 + C. Puanlama: iki kısmi integrasyon 6, döngünün çözümü 4. {{neden: İntegrale bir ad ver ¦ İlk kısmi integrasyonu uygula ¦ Kalan integrale ikinci kısmi integrasyonu uygula ¦ İkinci ifadeyi ilk denklemde yerine koy ¦ İntegral terimini sol tarafa toplayıp böl}}
> Döngüsel integralde iki adımda da aynı tür (üstel) u seçilmelidir.

? klasik
∫ x² e^(−x) dx integralini hesaplayınız.
= u = x², dv = e^(−x) dx ⇒ −x² e^(−x) + ∫ 2x e^(−x) dx. ∫ 2x e^(−x) dx = −2x e^(−x) − 2e^(−x). Toplam: −e^(−x)(x² + 2x + 2) + C. Puanlama: ilk adım 4, ikinci adım 4, sonuç 2. {{neden: İlk kısmi integrasyon için u ve dv seç ¦ Kısmi integrasyon formülünü uygula ¦ Kalan integrale tekrar kısmi integrasyon uygula ¦ Parçaları birleştirip ortak paranteze al}}
> Polinomun derecesi kadar kısmi integrasyon gerekir.

? klasik
∫ √(4 − x²) dx integralini (belirsiz) trigonometrik değişken değiştirmeyle hesaplayınız.
= x = 2 sin θ ⇒ dx = 2 cos θ dθ ⇒ ∫ 4 cos²θ dθ = 2θ + sin 2θ + C = 2θ + 2 sin θ cos θ + C. Geri dönüş: θ = arcsin(x/2), sin θ = x/2, cos θ = √(4 − x²)/2 ⇒ 2 arcsin(x/2) + (x/2)√(4 − x²) + C. Puanlama: dönüşüm 3, integral 3, geri dönüş 4. {{neden: Kök içi fark için sinüs dönüşümü seç ¦ Dönüşümün diferansiyelini al ¦ İntegrali al ve dik üçgenle bileşenleri çıkar ¦ Eski değişkene geri dön}}
> θ'dan x'e dönerken dik üçgen çizmek kenarları bulmayı kolaylaştırır.

? klasik
∫ sin⁴x dx integralini hesaplayınız.
= sin⁴x = [(1 − cos 2x)/2]² = (1 − 2 cos 2x + cos²2x)/4 = (1 − 2 cos 2x + (1 + cos 4x)/2)/4 = 3/8 − cos 2x/2 + cos 4x/8. ∫ = 3x/8 − sin 2x/4 + sin 4x/32 + C. Puanlama: ilk yarım açı 3, ikinci yarım açı 3, integral 4. {{neden: Yarım açı özdeşliğini art arda iki kez uygula ¦ Terim terim integral al}}
> Yüksek çift kuvvetlerde yarım açı formülü tekrar tekrar uygulanır.

? klasik
∫ dx/(x²√(x² − 9)) (x > 3) integralini x = 3 sec θ dönüşümüyle hesaplayınız.
= dx = 3 sec θ tan θ dθ, √(x² − 9) = 3 tan θ. ∫ 3 sec θ tan θ dθ/(9 sec²θ · 3 tan θ) = (1/9)∫ cos θ dθ = sin θ/9 + C. sec θ = x/3 ⇒ sin θ = √(x² − 9)/x ⇒ sonuç √(x² − 9)/(9x) + C. Puanlama: dönüşüm 3, sadeleştirme 3, integral 2, geri dönüş 2. {{neden: Dönüşümü yerine koyup sadeleştir ve integrali al ¦ Dik üçgenden sinüs değerini x cinsinden yaz ¦ Eski değişkene geri dön}}
> √(x² − a²) ⇒ x = a sec θ; sonuçta sin θ dik üçgenden bulunur. {{neden: -}}
