# 7. Hafta: Birinci Mertebe Denklemlerin Uygulamaları

## kolay

? coktan
dN/dt = kN modelinde katlanma süresi hangisidir (k > 0)?
* ln 2 / k
- k ln 2
- 2/k
- e^k
- k/2
> N₀e^{kT} = 2N₀ ⇒ T = ln 2/k. {{neden: Üstel büyüme çözümünde nüfusu iki katına eşitle ¦ N₀'ı sadeleştirip doğal logaritmayla T'yi çek}}

? coktan
Newton'un soğuma yasasına göre T(t) ifadesi hangisidir (Tₒ ortam sıcaklığı)?
- T = T₀e^{−kt}
* T = Tₒ + (T₀ − Tₒ)e^{−kt}
- T = Tₒe^{−kt}
- T = T₀ + Tₒe^{−kt}
- T = (T₀ − Tₒ)e^{kt}
> T − Tₒ üstel olarak söner.

? coktan
Seri RC devresinin zaman sabiti nedir?
- R/C
- 1/(RC)
* RC
- C/R
- √(RC)
> q = CE(1 − e^{−t/RC}). {{neden: Dolma denkleminde üssün paydasından zaman sabitini oku}}

? coktan
x² + y² = C çember ailesinin dik yörüngeleri hangileridir?
- Eş merkezli çemberler
- Paraboller
- Hiperboller
* Orijinden geçen doğrular (y = kx)
- Yatay doğrular
> y' = −x/y ⇒ dik: y' = y/x. {{neden: Çember ailesinin türevini alıp eğimi bul ¦ Dik yörünge için eğimin negatif tersini al}}

? coktan
m dv/dt = mg − kv modelinde limit (terminal) hız nedir?
- mg
- k/(mg)
- g/k
- √(mg/k)
* mg/k
> v' = 0 ⇒ v = mg/k. {{neden: Limit hızda ivmeyi sıfıra eşitle ¦ Denklemden v'yi yalnız bırak}}

? dy
Değişen hacimli bir karışım probleminde çıkış derişimi x(t)/V(t) olarak alınır.
= doğru
> Tank iyi karıştırıldığından çıkan çözeltinin derişimi tank içindekine eşittir.

? klasik
Bir nüfus 10 yılda 1000'den 3000'e çıkmaktadır (dN/dt = kN). k'yı bulunuz; nüfusun 10.000'e ulaşacağı zamanı ve katlanma süresini hesaplayınız.
= N = 1000e^{kt}; 3000 = 1000e^{10k} ⇒ k = ln 3/10 ≈ 0,1099 yıl⁻¹. 10.000 = 1000e^{kt} ⇒ t = ln 10/k = 10 ln 10/ln 3 ≈ 20,96 yıl. Katlanma süresi: ln 2/k = 10 ln 2/ln 3 ≈ 6,31 yıl. Puanlama: k 4, zaman 3, katlanma 3. {{neden: Üstel büyüme modelini başlangıç nüfusuyla yaz ¦ Verilen on yıllık nüfus değerini yerine koy ¦ Doğal logaritma alarak k büyüme sabitini çek ¦ Hedef nüfusu modelde yerine koy ¦ Doğal logaritmayla t'yi çekip k değerini yaz ¦ Katlanma süresi formülünde k değerini yerine koy}}
> Üstel modelde eşit zaman aralıklarında nüfus aynı oranda artar.

? klasik
100 °C'lik bir cisim 20 °C'lik bir odaya konuyor ve 10 dakika sonra 60 °C oluyor. Newton'un soğuma yasasıyla k'yı bulunuz; cismin 30 °C'ye düşeceği zamanı hesaplayınız.
= T − 20 = 80e^{−kt}. T(10) = 60 ⇒ 40 = 80e^{−10k} ⇒ k = ln 2/10. T = 30 ⇒ 10 = 80e^{−kt} ⇒ e^{−kt} = 1/8 ⇒ kt = 3 ln 2 ⇒ t = 30 dk. Puanlama: model 2, k 4, zaman 4. {{neden: Newton soğuma çözümünü başlangıç sıcaklığıyla yaz ¦  ¦ Verilen sıcaklık değerini modelde yerine koy ¦ Doğal logaritma alarak k soğuma sabitini çek ¦  ¦ Hedef sıcaklığı modelde yerine koy ¦ Üstel terimi yalnız bırak ¦ İki tarafın doğal logaritmasını al ¦ k değerini yerine koyup t'yi çek}}
> Sıcaklık farkı her 10 dakikada yarıya iner.

? klasik
Karbon-14'ün yarı ömrü 5730 yıldır. Bir fosilde canlı dokudaki C-14 miktarının %30'u kalmıştır. Fosilin yaşını hesaplayınız.
= N = N₀e^{kt}, k = −ln 2/5730. N/N₀ = 0,3 ⇒ t = ln 0,3/k = 5730 · ln(1/0,3)/ln 2 ≈ 5730 · 1,204/0,693 ≈ 9953 yıl. Puanlama: k 4, denklem 3, sonuç 3. {{neden: Üstel bozunma modelini ve yarı ömürden k sabitini yaz ¦ Kalan madde oranını yaz ¦ Oranı modelde yerine koyup logaritmayla t'yi çek}}
> Kalan oran yarıdan az olduğundan yaş bir yarı ömürden fazladır (yaklaşık 1,74 yarı ömür).

? klasik
Seri bir RC devresinde R = 100 Ω, C = 0,001 F ve E = 10 V'tur; t = 0'da kondansatör boştur. Yük q(t)'yi ve akım i(t)'yi bulunuz; zaman sabitini belirtiniz.
= R q' + q/C = E ⇒ 100q' + 1000q = 10 ⇒ q' + 10q = 0,1. μ = e^{10t} ⇒ q = 0,01 + Ke^{−10t}; q(0) = 0 ⇒ K = −0,01 ⇒ q(t) = 0,01(1 − e^{−10t}) C. i = q' = 0,1e^{−10t} A. τ = RC = 0,1 s. Puanlama: model 2, q 4, i 2, τ 2. {{neden: Kirchhoff gerilim yasasıyla RC devre denklemini kur ¦ Verilen R, C ve E değerlerini yerine koy ¦ q' katsayısına bölerek standart doğrusal biçime getir ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çözüp genel q ifadesini yaz ¦  ¦ Başlangıç koşulunu yerine koyup K sabitini bul ¦ K'yı yerine koy, türevle akımı ve RC ile zaman sabitini bul}}
> Son yük CE = 0,01 C; başlangıç akımı E/R = 0,1 A. {{neden: -}}

? klasik
10 kg kütleli bir cisim durgun hâlden düşmektedir; hava direnci 2v N'dur (g = 9,8 m/s²). Hızı v(t)'yi, limit hızı ve konumu x(t)'yi (x(0) = 0) bulunuz.
= 10v' = 98 − 2v ⇒ v' + v/5 = 9,8. v = 49 + Ke^{−t/5}; v(0) = 0 ⇒ K = −49 ⇒ v(t) = 49(1 − e^{−t/5}) m/s. Limit hız 49 m/s. x(t) = ∫₀ᵗ v = 49t + 245(e^{−t/5} − 1) m. Puanlama: model 2, v 4, limit 2, x 2. {{neden: Newton'un ikinci yasasıyla hareket denklemini kur ¦ Kütleye bölüp v terimini sola alarak standart biçime getir ¦ Doğrusal denklemi çözüp genel hız ifadesini yaz ¦  ¦ Başlangıç hızını yerine koyup K sabitini bul ¦ K sabitini genel hız ifadesinde yerine koy ¦ Hızın sıfırdan t'ye integralini alarak konumu bul}}
> mg/k = 98/2 = 49. {{neden: Limit hız formülünde verilenleri yerine koy}}

? klasik
y = Cx² parabol ailesinin dik yörüngelerini bulunuz.
= y' = 2Cx, C = y/x² ⇒ y' = 2y/x. Dik yörüngeler: y' = −x/(2y) ⇒ 2y dy = −x dx ⇒ y² = −x²/2 + K ⇒ x² + 2y² = K' (elips ailesi). Puanlama: ailenin denklemi 4, dik eğim 2, çözüm 4. {{neden: Ailenin türevini al ve C'yi başlangıç denkleminden çek ¦ C'yi türevde yerine koyup ailenin diferansiyel denklemini bul ¦ Dik yörünge için eğimin negatif tersini al ¦ Değişkenleri ayır ¦ İki tarafın integralini al ¦ Terimleri sola toplayıp kesirden kurtul}}
> Dik yörüngeler, eğimlerin çarpımının −1 olması koşulundan elde edilir.

## orta

? coktan
100 L suda 10 kg tuz bulunan bir tanka dakikada 4 L, litresinde 0,5 kg tuz içeren çözelti giriyor ve karışım dakikada 4 L çıkıyor. Doğru model hangisidir?
* x' = 2 − x/25
- x' = 2 − 4x
- x' = 0,5 − x/100
- x' = 2 + x/25
- x' = 4 − x/100
> Giriş 2 kg/dk, çıkış 4 · x/100.

? coktan
y = Ceˣ eğri ailesinin dik yörüngeleri hangileridir?
- y = Ce⁻ˣ
* y² = −2x + K
- y = −x + K
- x² + y² = K
- xy = K
> y' = y ⇒ dik: y' = −1/y. {{neden: Üstel ailenin türevini alıp C'yi yok et ¦ Dik yörünge için eğimin negatif tersini al}}

? coktan
Seri RL devresinde L = 2 H, R = 10 Ω, E = 40 V, i(0) = 0 ise akımın son değeri nedir?
- 20 A
- 10 A
* 4 A
- 2 A
- 0,25 A
> E/R = 4 A. {{neden: Sürekli hâlde akımı Ohm yasasından bul}}

? coktan
Bir maddenin yarı ömrü 10 gün ise 30 gün sonra başlangıç miktarının ne kadarı kalır?
- 1/3
- 1/4
- 1/6
* 1/8
- 1/30
> 30 gün = 3 yarı ömür.

? coktan
L = R = 1 olan seri RL devresine E = sin t uygulanıyor (i(0) = 0). Kalıcı (sürekli hâl) akım hangisidir?
- sin t
- (sin t + cos t)/2
- e⁻ᵗ/2
- cos t
* (sin t − cos t)/2
> Geçici terim e⁻ᵗ/2 söner.

? dy
Karışım probleminde giriş ve çıkış hızları eşitse tanktaki madde miktarı her zaman sabit kalır.
= yanlış
> Hacim sabit kalır, ama derişim giriş derişimine doğru değişir.

? klasik
100 L suda 10 kg tuz bulunan bir tanka dakikada 3 L, litresinde 0,2 kg tuz bulunan çözelti girmekte, iyi karıştırılan çözelti dakikada 2 L çıkmaktadır. x(t)'yi bulunuz ve 50. dakikadaki tuz miktarını hesaplayınız.
= V(t) = 100 + t. x' = 3(0,2) − 2x/(100 + t) ⇒ x' + 2x/(100 + t) = 0,6. μ = (100 + t)² ⇒ ((100 + t)²x)' = 0,6(100 + t)² ⇒ (100 + t)²x = 0,2(100 + t)³ + C. x(0) = 10 ⇒ 10⁴ · 10 = 0,2 · 10⁶ + C ⇒ C = −10⁵. x(t) = 0,2(100 + t) − 10⁵/(100 + t)². x(50) = 30 − 10⁵/22500 ≈ 30 − 4,44 = 25,56 kg. Puanlama: hacim 2, model 2, çözüm 4, hesap 2. {{neden: Hacmi yazıp giriş eksi çıkış hızıyla modeli kur ¦ x terimini sola alıp standart doğrusal biçime getir ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanıyla çarpıp çarpım türevi yaz ¦ İki tarafın integralini alıp başlangıç koşulunu yaz ¦ Başlangıç koşulunu denklemde yerine koy ¦ Denklemden C sabitini çek ¦ C'yi yerine koyup x'i yalnız bırak ¦ İstenen süreyi çözümde yerine koy}}
> Uzun sürede derişim 0,2 kg/L'ye yaklaşır.

? klasik
Seri RL devresinde L = R = 1 ve E(t) = sin t, i(0) = 0'dır. i(t)'yi bulunuz; geçici ve kalıcı akımı ayırınız, kalıcı akımın genliğini ve faz farkını belirtiniz.
= i' + i = sin t. μ = eᵗ ⇒ eᵗi = ∫ eᵗsin t dt = eᵗ(sin t − cos t)/2 + K ⇒ i = (sin t − cos t)/2 + Ke⁻ᵗ; i(0) = 0 ⇒ −1/2 + K = 0 ⇒ K = 1/2. i(t) = (sin t − cos t)/2 + e⁻ᵗ/2. Geçici: e⁻ᵗ/2. Kalıcı: (√2/2) sin(t − π/4): genlik √2/2, akım gerilimden π/4 geride. Puanlama: çözüm 5, ayrıştırma 2, genlik/faz 3. {{neden: RL denklemini verilerle yazıp integral çarpanını bul ¦ İntegral çarpanıyla çarpıp kısmi integrasyon uygula ¦ Üstel çarpana bölerek i'yi yalnız bırak ¦  ¦ Başlangıç koşulunu çözümde yerine koy ¦ Denklemden K sabitini çek ¦ K sabitini genel akım ifadesinde yerine koy ¦ Sönen terimi ayırıp trigonometrik kısmı tek sinüste birleştir}}
> Endüktif devrelerde akım gerilimin gerisinde kalır.

? klasik
x² + y² = Cx çember ailesinin (y eksenine orijinde teğet çemberler) dik yörüngelerini bulunuz.
= Türev: 2x + 2yy' = C = (x² + y²)/x ⇒ 2yy' = (x² + y²)/x − 2x = (y² − x²)/x ⇒ y' = (y² − x²)/(2xy). Dik: y' = 2xy/(x² − y²) (homojen). y = vx: v + xv' = 2v/(1 − v²) ⇒ xv' = (v + v³)/(1 − v²) ⇒ (1 − v²)dv/(v(1 + v²)) = dx/x. (1 − v²)/(v(1 + v²)) = 1/v − 2v/(1 + v²) ⇒ ln|v| − ln(1 + v²) = ln|x| + c ⇒ v/(1 + v²) = Kx. v = y/x konursa v/(1 + v²) = xy/(x² + y²) ⇒ xy/(x² + y²) = Kx ⇒ y = K(x² + y²) ⇒ x² + y² = Dy (x eksenine orijinde teğet çemberler). Puanlama: ailenin denklemi 3, dik denklem 2, çözüm 5. {{neden: Kapalı türev al ve C'yi başlangıç denkleminden yaz ¦ Türevli terimi yalnız bırakıp payda eşitle ¦ y' katsayısına bölerek ailenin eğimini bul ¦ Dik yörünge için eğimin negatif tersini al ¦ Homojen dönüşümü dik denkleme uygula ¦ v'yi sağa alıp payda eşitle ¦ Değişkenleri ayır ¦ Sol tarafı basit kesirlere ayır ¦ İki tarafın integralini al ¦ Logaritma özellikleriyle birleştirip üstel fonksiyona geç ¦ v yerine y/x yazıp kesri sadeleştir ¦ Sadeleşen ifadeyi önceki eşitlikte yerine koy ¦ x'i sadeleştirip paydadan kurtul ¦ K'ya bölüp sabiti yeniden adlandır}}
> İki çember ailesi birbirini her noktada dik keser.

? klasik
Bir kondansatör (C = 0,01 F) R = 50 Ω üzerinden boşalmaktadır (kaynak yok, q(0) = 2 C). q(t)'yi bulunuz; yükün başlangıcın %1'ine düştüğü zamanı hesaplayınız.
= Rq' + q/C = 0 ⇒ 50q' + 100q = 0 ⇒ q' = −2q ⇒ q = 2e^{−2t}. τ = RC = 0,5 s. 0,01 · 2 = 2e^{−2t} ⇒ t = ln 100/2 ≈ 2,30 s (≈ 4,6τ). Puanlama: model 3, çözüm 3, zaman 4. {{neden: Kaynaksız RC devresi için Kirchhoff denklemini kur ¦ Verilen R ve C değerlerini yerine koy ¦ q' terimini yalnız bırak ¦ Üstel çözümü başlangıç yüküyle yaz ¦ Zaman sabitini bul ve yükü hedef değere eşitle ¦ Doğal logaritma alarak t'yi çek}}
> Boşalma da üstel bozunma modelidir.

? klasik
Bir göl başlangıçta 10⁶ m³ temiz su içermektedir. Göle günde 10⁴ m³, m³ başına 0,01 kg kirletici içeren su girmekte ve aynı hızda su çıkmaktadır. Kirletici miktarı x(t) için modeli kurup çözünüz; kirlilik derişiminin 0,005 kg/m³'e ulaşması kaç gün sürer?
= V = 10⁶ sabit. x' = 10⁴ · 0,01 − 10⁴ · x/10⁶ = 100 − 0,01x. x(0) = 0 ⇒ x = 10⁴(1 − e^{−0,01t}). Derişim c = x/10⁶ = 0,01(1 − e^{−0,01t}). c = 0,005 ⇒ e^{−0,01t} = 1/2 ⇒ t = 100 ln 2 ≈ 69,3 gün. Puanlama: model 4, çözüm 3, zaman 3. {{neden:  ¦ Giriş eksi çıkış hızıyla kirletici denklemini kur ¦  ¦ Doğrusal denklemi başlangıç koşuluyla çöz ¦ Kirletici miktarını hacme bölerek derişimi yaz ¦  ¦ Hedef derişimi yerine koyup üstel terimi çek ¦ Doğal logaritma alarak t'yi çek}}
> Uzun sürede derişim giriş derişimine (0,01 kg/m³) yaklaşır.

? klasik
Bir yatırımda para yıllık %5 sürekli bileşik faizle büyümekte ve ayrıca yılda sürekli olarak 1000 TL çekilmektedir: A' = 0,05A − 1000. A(0) = 30.000 TL ise A(t)'yi bulunuz. Para hiç tükenmeden sabit kalması için başlangıç tutarı ne olmalıdır?
= A' − 0,05A = −1000 ⇒ A = 20.000 + Ke^{0,05t}; A(0) = 30.000 ⇒ K = 10.000 ⇒ A(t) = 20.000 + 10.000e^{0,05t} (sürekli büyür). Sabit kalması için A' = 0 ⇒ A = 1000/0,05 = 20.000 TL (denge). Puanlama: model 2, çözüm 4, denge 4. {{neden: A terimini sola alıp standart doğrusal biçime getir ¦ Doğrusal denklemi çözüp genel A ifadesini yaz ¦  ¦ Başlangıç tutarını yerine koyup K sabitini bul ¦ K sabitini genel ifadede yerine koy ¦ Denge durumu için türevi sıfıra eşitle ¦ Denge denkleminden A'yı yalnız bırak}}
> A(0) < 20.000 olsaydı para sonlu sürede tükenirdi.

## zor

? coktan
Torricelli yasasına göre tabanında delik olan silindirik bir tanktaki su yüksekliği h için model dh/dt = −k√h ise tank boşalma süresi neye orantılıdır (h(0) = h₀)?
* √h₀
- h₀
- h₀²
- ln h₀
- 1/h₀
> 2√h = 2√h₀ − kt ⇒ T = 2√h₀/k. {{neden: Değişkenleri ayırıp integral al ve başlangıç koşulunu uygula ¦ Boşalma anı için h'yi sıfırlayıp T'yi çek}}

? coktan
Sabit hacimli bir karışım probleminde x' = a − bx (a, b > 0) ise uzun süreli miktar nedir?
- a
* a/b
- b
- b/a
- 0
> Denge noktası x = a/b.

? coktan
y = C/x (xy = C hiperbolleri) ailesinin dik yörüngeleri hangileridir?
- xy = K
- x² + y² = K
* x² − y² = K
- y = Kx
- y = Kx²
> y' = −y/x ⇒ dik: y' = x/y. {{neden: Hiperbol ailesinin türevini alıp C'yi yok et ¦ Dik yörünge için eğimin negatif tersini al}}

? coktan
Bir cisim limit hızının %90'ına ulaşmak için ne kadar süre gerekir (v = v_∞(1 − e^{−t/τ}))?
- τ
- 2τ
- 10τ
* τ ln 10
- τ/10
> e^{−t/τ} = 0,1. {{neden: Hız oranını hedef yüzdeye eşitleyip üstel terimi çek}}

? coktan
Nüfus modeli P' = kP yerine P' = kP − h (sabit hasat h) alınırsa ne olur?
- Nüfus her zaman artar
- Nüfus her zaman azalır
- Model çözülemez
- Denge yoktur
* Denge P = h/k'dır; başlangıç bunun altındaysa nüfus tükenir
> P = h/k + (P₀ − h/k)e^{kt}. {{neden: Doğrusal denklemi başlangıç koşuluyla çöz}}

? dy
Dik yörüngeler bulunurken ailenin diferansiyel denklemindeki y' yerine −1/y' yazılır.
= doğru
> Dik iki doğrunun eğimleri çarpımı −1'dir.

? klasik
Silindirik bir tankın tabanındaki delikten su akmaktadır; yükseklik dh/dt = −k√h modeline uyar. Su 4 m'den 1 m'ye 1 saatte iniyor. Tank kaç saatte tamamen boşalır?
= dh/√h = −k dt ⇒ 2√h = 2√h₀ − kt. h₀ = 4: 2√h = 4 − kt. h(1) = 1 ⇒ 2 = 4 − k ⇒ k = 2. Boşalma: h = 0 ⇒ 0 = 4 − 2T ⇒ T = 2 saat. Puanlama: ayırma 3, k 3, süre 4. {{neden: Değişkenleri ayır ¦ İki tarafın integralini alıp başlangıç koşulunu uygula ¦ Başlangıç yüksekliğini yerine koy ¦  ¦ Verilen yükseklik ve zamanı denklemde yerine koy ¦ Denklemden k sabitini çek ¦  ¦ h ve k değerlerini denklemde yerine koy ¦ Denklemden T süresini çek}}
> Doğrusal olmayan bozunma (√h) sonlu sürede sıfıra ulaşır; üstel modelde bu olmaz.

? klasik
Bir cisim m = 1 kg, hava direnci kv² (k = 0,1) ile durgun hâlden düşüyor (g = 10 m/s²). Modeli kurunuz, limit hızı bulunuz ve v(t)'yi elde ediniz.
= v' = 10 − 0,1v² (ayrılabilir, Riccati). Limit hız: 10 = 0,1v² ⇒ v_∞ = 10 m/s. dv/(100 − v²) = 0,1 dt ⇒ (1/20)ln|(10 + v)/(10 − v)| = 0,1t ⇒ (10 + v)/(10 − v) = e^{2t} ⇒ v(t) = 10(e^{2t} − 1)/(e^{2t} + 1) = 10 tanh t. Puanlama: model 2, limit hız 2, kısmi kesir 3, sonuç 3. {{neden: Newton'un ikinci yasasıyla hareket denklemini kur ¦ Limit hızda ivmeyi sıfıra eşitle ¦ Denklemden pozitif limit hızı çek ¦ Değişkenleri ayır ¦ Basit kesirlere ayırıp integral al ve başlangıç koşulunu uygula ¦ Logaritmayı kaldırıp üstel biçime geç ¦ v'yi yalnız bırakıp hiperbolik tanjantla yaz}}
> Karesel direnç modelinde hız tanh fonksiyonuyla limite yaklaşır.

? klasik
xy = C hiperbol ailesinin dik yörüngelerini bulunuz ve geometrik olarak yorumlayınız.
= y = C/x ⇒ y' = −C/x² = −y/x. Dik: y' = x/y ⇒ y dy = x dx ⇒ y² − x² = K (asimptotları y = ±x olan hiperbol ailesi). İki hiperbol ailesi (xy = C ve x² − y² = K) her noktada birbirini dik keser; akışkanlar mekaniğinde akım çizgileri ve eşpotansiyel eğriler olarak görülür. Puanlama: ailenin denklemi 3, dik denklem 2, çözüm 3, yorum 2. {{neden: Aile denkleminden y'yi çek ¦ Türev al ve C'yi başlangıç denkleminden yok et ¦ Dik yörünge için eğimin negatif tersini al ¦ Değişkenleri ayır ¦ İki tarafın integralini alıp sabiti düzenle}}
> z² karmaşık fonksiyonunun gerçel ve sanal kısımları x² − y² ve 2xy'dir.

? klasik
P' = kP − h modelinde (k = 0,05 yıl⁻¹, h = 50 birey/yıl) başlangıç nüfusu P₀ = 800 ise P(t)'yi bulunuz. Nüfus ne zaman tükenir? P₀ = 1200 olsaydı ne olurdu?
= P' − 0,05P = −50 ⇒ P = 1000 + (P₀ − 1000)e^{0,05t}. P₀ = 800 ⇒ P = 1000 − 200e^{0,05t}; P = 0 ⇒ e^{0,05t} = 5 ⇒ t = 20 ln 5 ≈ 32,2 yıl. P₀ = 1200 ⇒ P = 1000 + 200e^{0,05t}: sürekli büyür. Denge P = 1000 kararsızdır. Puanlama: çözüm 4, tükenme 3, karşılaştırma 3. {{neden: Verilen katsayıları yazıp standart doğrusal biçime getir ¦ Doğrusal denklemi başlangıç koşuluyla çöz ¦  ¦ Başlangıç nüfusunu genel çözümde yerine koy ¦  ¦ Nüfusu sıfırlayıp üstel terimi yalnız bırak ¦ Doğal logaritma alarak t'yi çek ¦  ¦ İkinci başlangıç nüfusunu çözümde yerine koy ¦ }}
> Hasat modelleri, avcılık ve balıkçılık kotalarının belirlenmesinde kullanılır.

? klasik
Bir oda 30 °C'den başlayarak, dış sıcaklık Tₒ(t) = 20 + 5 sin(πt/12) (t saat) ile değişirken T' = −0,5(T − Tₒ(t)) modeline uymaktadır. Bu denklemin türünü belirleyiniz ve çözüm yöntemini adım adım açıklayınız (integrali hesaplamanız gerekmez, kalıcı çözümün biçimini yazınız).
= T' + 0,5T = 0,5Tₒ(t) = 10 + 2,5 sin(πt/12): birinci mertebe doğrusal denklem. μ = e^{0,5t}. T = e^{−0,5t}[∫ e^{0,5t}(10 + 2,5 sin(πt/12))dt + C]. Kalıcı çözüm biçimi: T_k = 20 + A sin(πt/12) + B cos(πt/12) (A, B kısmi integral veya belirsiz katsayılarla bulunur); geçici kısım Ce^{−0,5t} söner. Oda sıcaklığı dış sıcaklığı genliği azalmış ve gecikmeli olarak izler. Puanlama: tür 2, μ 2, genel formül 3, kalıcı biçim ve yorum 3. {{neden: Dış sıcaklığı yerine koyup standart doğrusal biçime getir ¦ Doğrusal denklemin integral çarpanını bul ¦ İntegral çarpanı yöntemiyle genel çözümü yaz}}
> T' + aT = b sin ωt (a = 0,5, b = 2,5, ω = π/12) için A = ab/(a² + ω²) ≈ 3,92 ve B = −bω/(a² + ω²) ≈ −2,05. {{neden: Belirsiz katsayılar formüllerinde parametreleri yerine koy}}

? klasik
Bir tankta 200 L su ve 40 kg tuz vardır. Tanka dakikada 5 L temiz su girmekte, karışım dakikada 5 L çıkmaktadır. Tuz miktarının 10 kg'a inmesi için geçen süreyi bulunuz. Çıkış hızı dakikada 10 L (giriş 5 L) olsaydı model ne olurdu?
= Sabit hacim: x' = −5x/200 = −x/40 ⇒ x = 40e^{−t/40}; 10 = 40e^{−t/40} ⇒ t = 40 ln 4 ≈ 55,5 dk. İkinci durum: V = 200 − 5t (t < 40), x' = −10x/(200 − 5t) ⇒ ayrılabilir: dx/x = −10 dt/(200 − 5t) ⇒ ln x = 2 ln(200 − 5t) + c ⇒ x = 40((200 − 5t)/200)² (tank 40 dk'da boşalır). Puanlama: ilk model 3, süre 3, ikinci model 4. {{neden: Temiz su girişinde yalnız çıkış hızıyla modeli kur ¦ Üstel azalma çözümünü başlangıç tuz miktarıyla yaz ¦ Hedef tuz miktarını çözümde yerine koy ¦ Doğal logaritma alarak t'yi çek ¦ Değişen hacmi yazıp çıkış hızıyla modeli kur ¦ Değişkenleri ayır ¦ İki tarafın integralini al ¦ Üstel fonksiyona geçip başlangıç koşuluyla sabiti belirle}}
> Hacim değişirken çözüm yalnızca V(t) > 0 aralığında geçerlidir.

## kolay

? klasik
y = Cx³ eğri ailesinin dik yörüngelerini bulunuz.
= y' = 3Cx² ve C = y/x³ ⇒ y' = 3y/x. Dik yörüngeler: y' = −x/(3y) ⇒ 3y dy = −x dx ⇒ (3/2)y² = −x²/2 + K ⇒ x² + 3y² = K' (elipsler). Puanlama: ailenin denklemi 4, dik eğim 2, çözüm 4. {{neden: Ailenin türevini al ve C'yi başlangıç denkleminden çek ¦ C'yi türevde yerine koyup ailenin diferansiyel denklemini bul ¦ Dik yörünge için eğimin negatif tersini al ¦ Değişkenleri ayır ¦ İki tarafın integralini al ¦ Terimleri sola toplayıp kesirden kurtul}}
> y = Cxⁿ ailesinin dik yörüngeleri x² + ny² = K elipsleridir.

## orta

? klasik
Bir RC devresinde kondansatörün dolma eğrisi q = CE(1 − e^{−t/τ}) biçimindedir. t = τ, 3τ ve 5τ anlarında yükün son değerinin yüzde kaçına ulaşıldığını hesaplayınız ve mühendislikte "5τ kuralı"nın anlamını açıklayınız.
= q/(CE) = 1 − e^{−t/τ}. t = τ: 1 − e⁻¹ ≈ %63,2. t = 3τ: 1 − e⁻³ ≈ %95,0. t = 5τ: 1 − e⁻⁵ ≈ %99,3. 5τ kuralı: 5 zaman sabiti sonunda geçici olay pratikte bitmiş (%99'un üzeri) sayılır ve devre sürekli hâle ulaşmış kabul edilir. Puanlama: üç değer 6, yorum 4. {{neden: Yükü son değere bölerek doluluk oranını yaz ¦ Bir zaman sabitini oran formülünde yerine koy ¦ Üç zaman sabitini oran formülünde yerine koy ¦ Beş zaman sabitini oran formülünde yerine koy}}
> Aynı oranlar RL devresi ve soğuma problemleri için de geçerlidir.
