# 12. Hafta: Laplace Dönüşümü

## kolay

? coktan
L{e^{3t}} nedir?
* 1/(s − 3)
- 1/(s + 3)
- 3/s
- s/(s − 3)
- 1/(s² − 9)
> L{e^{at}} = 1/(s − a).

? coktan
L{t²} nedir?
- 1/s²
* 2/s³
- 2/s²
- 1/s³
- 6/s⁴
> n!/sⁿ⁺¹.

? coktan
L{sin 2t} nedir?
- s/(s² + 4)
- 2/(s² − 4)
* 2/(s² + 4)
- 1/(s² + 4)
- 4/(s² + 4)
> b/(s² + b²).

? coktan
L{f'(t)} hangisidir?
- sF(s)
- F(s) − f(0)
- s²F(s) − f(0)
* sF(s) − f(0)
- F(s)/s
> Türevin dönüşüm kuralı.

? coktan
L⁻¹{1/(s − 2)} nedir?
- e⁻²ᵗ
- 2t
- t²
- sin 2t
* e²ᵗ
> Tablodan.

? dy
Laplace dönüşümü doğrusal bir dönüşümdür: L{af + bg} = aL{f} + bL{g}.
= doğru
> İntegralin doğrusallığından.

? klasik
Laplace dönüşümünün tanımını yazınız ve tanımdan L{1}, L{e^{at}} ve L{t} dönüşümlerini hesaplayınız (gerekli s koşullarıyla).
= L{f} = ∫₀^∞ e^{−st}f(t)dt. L{1} = [−e^{−st}/s]₀^∞ = 1/s (s > 0). L{e^{at}} = ∫₀^∞ e^{−(s−a)t}dt = 1/(s − a) (s > a). L{t}: kısmi integrasyon u = t, dv = e^{−st}dt ⇒ [−te^{−st}/s]₀^∞ + (1/s)∫₀^∞ e^{−st}dt = 0 + 1/s² (s > 0). Puanlama: tanım 1, L{1} 3, L{e^{at}} 3, L{t} 3. {{neden: Laplace dönüşümünün tanım integralini yaz ¦ Üstel fonksiyonun integralini al ve s pozitifken üst sınırı sıfırla ¦ Üstel çarpanları tek tabanda birleştirip integrali s > a koşuluyla al ¦  ¦ Kısmi integrasyonu uygula ve üstel integral için önceki sonucu kullan}}
> s koşulu, integralin yakınsaması için gereklidir.

? klasik
Doğrusallık ve tabloyu kullanarak L{3t² − 2e⁻ᵗ + 5 cos 4t} ve L{4 sin 3t − 2 sinh 2t + 7} dönüşümlerini hesaplayınız.
= (a) 3 · 2/s³ − 2/(s + 1) + 5s/(s² + 16) = 6/s³ − 2/(s + 1) + 5s/(s² + 16). (b) 4 · 3/(s² + 9) − 2 · 2/(s² − 4) + 7/s = 12/(s² + 9) − 4/(s² − 4) + 7/s. Puanlama: (a) 5, (b) 5. {{neden: Doğrusallıkla her terime standart Laplace dönüşüm tablosunu uygula ¦ Doğrusallıkla sinüs, hiperbolik sinüs ve sabit terim dönüşümlerini uygula}}
> sinh için payda s² − b², sin için s² + b².

? klasik
Birinci öteleme teoremini (L{e^{at}f(t)} = F(s − a)) ifade ediniz ve L{e²ᵗcos 3t}, L{t²e⁻³ᵗ}, L{e⁻ᵗsin 3t} dönüşümlerini bulunuz.
= L{e^{at}f(t)} = F(s − a). L{cos 3t} = s/(s² + 9) ⇒ L{e²ᵗcos 3t} = (s − 2)/((s − 2)² + 9). L{t²} = 2/s³ ⇒ L{t²e⁻³ᵗ} = 2/(s + 3)³. L{sin 3t} = 3/(s² + 9) ⇒ L{e⁻ᵗsin 3t} = 3/((s + 1)² + 9). Puanlama: ifade 1, her dönüşüm 3. {{neden: Birinci öteleme teoremini yaz ¦ Kosinüsün temel Laplace dönüşümünü tablodan yaz ¦ Üstel çarpan için s yerine s − a ötelemesini uygula ¦ t²'nin temel Laplace dönüşümünü tablodan yaz ¦ Üstel çarpan için birinci öteleme teoremini uygula ¦ Sinüsün temel Laplace dönüşümünü tablodan yaz ¦ Üstel çarpan için birinci öteleme teoremini uygula}}
> Üstel çarpan s'yi a kadar kaydırır.

? klasik
Aşağıdaki ters dönüşümleri bulunuz: (a) L⁻¹{3/s⁴} (b) L⁻¹{(2s + 3)/(s² + 9)} (c) L⁻¹{5/(s + 1)³}.
= (a) 3/s⁴ = (3/6)(3!/s⁴) ⇒ t³/2. (b) 2 · s/(s² + 9) + 1 · 3/(s² + 9) ⇒ 2 cos 3t + sin 3t. (c) 5/(s + 1)³ = (5/2)(2!/(s + 1)³) ⇒ (5/2)t²e⁻ᵗ. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Faktöriyel katsayısını dengeleyerek ifadeyi tⁿ dönüşüm kalıbına benzet ¦ Ters Laplace dönüşüm tablosundan t³ terimini yaz ¦ Payı parçalayıp kosinüs ve sinüs kalıplarına uygun katsayılarla ayır ¦ Doğrusallıkla her terimin ters dönüşümünü yaz ¦ Faktöriyel katsayısını dengeleyerek ifadeyi ötelenmiş tⁿ kalıbına benzet ¦ Birinci öteleme teoreminin tersini uygulayarak üstel çarpanı ekle}}
> Tablodaki biçimi elde etmek için katsayılar düzenlenir.

? klasik
L⁻¹{1/((s − 1)(s + 2))} ve L⁻¹{(2s + 1)/((s − 1)(s + 2))} ters dönüşümlerini kısmi kesirlerle bulunuz.
= (a) 1/((s − 1)(s + 2)) = A/(s − 1) + B/(s + 2): A = 1/3, B = −1/3 ⇒ (eᵗ − e⁻²ᵗ)/3. (b) Örtme yöntemi: A = (2 · 1 + 1)/(1 + 2) = 1, B = (2(−2) + 1)/(−2 − 1) = 1 ⇒ eᵗ + e⁻²ᵗ. Puanlama: (a) 5, (b) 5. {{neden: Kesri basit kesirlere ayırıp katsayıları belirle ¦ Her basit kesrin ters Laplace dönüşümünü üstel fonksiyon olarak yaz ¦  ¦ Her basit kesrin ters Laplace dönüşümünü üstel fonksiyon olarak yaz}}
> Basit kökler için Heaviside örtme yöntemi hızlıdır.

? klasik
L{f''} = s²F(s) − sf(0) − f'(0) formülünü, L{f'} = sF(s) − f(0) formülünü iki kez uygulayarak türetiniz. f(t) = sin bt için bu formülü kullanarak L{sin bt}'yi bulunuz.
= g = f' ⇒ L{f''} = L{g'} = sG − g(0) = s(sF − f(0)) − f'(0) = s²F − sf(0) − f'(0). f = sin bt: f'' = −b²f, f(0) = 0, f'(0) = b ⇒ −b²F = s²F − 0 − b ⇒ F(s² + b²) = b ⇒ F = b/(s² + b²). Puanlama: türetme 5, uygulama 5. {{neden: İkinci türevi birinci türevin türevi yapmak için yardımcı fonksiyon tanımla ¦ Birinci türev dönüşüm formülünü g ve f'ye art arda uygula ¦ f(t) için ikinci türev ve başlangıç değerlerini belirle ¦ Türetilen ikinci türev dönüşüm formülünde bu değerleri yerine koy ¦ F terimlerini sol tarafta toplayıp ortak çarpan parantezine al ¦ İki tarafı s² + b²'ye bölerek F'yi yalnız bırak}}
> Diferansiyel denklemi sağlayan fonksiyonların dönüşümü bu yolla kolayca bulunur.

## orta

? coktan
L{t sin t} nedir?
* 2s/(s² + 1)²
- 1/(s² + 1)²
- s/(s² + 1)²
- (s² − 1)/(s² + 1)²
- 2/(s² + 1)²
> L{tf} = −F'(s). {{neden: t ile çarpma özelliğini kullan: F'nin s'ye göre türevinin eksilisini al}}

? coktan
L⁻¹{(s + 1)/(s² + 2s + 5)} nedir?
- e⁻ᵗsin 2t
* e⁻ᵗcos 2t
- eᵗcos 2t
- e⁻ᵗcos t
- cos 2t
> (s + 1)/((s + 1)² + 4).

? coktan
L⁻¹{1/(s²(s + 1))} nedir?
- t + e⁻ᵗ
- t² − e⁻ᵗ
* t − 1 + e⁻ᵗ
- 1 − e⁻ᵗ
- t e⁻ᵗ
> 1/s² − 1/s + 1/(s + 1).

? coktan
L{∫₀ᵗ sin 2τ dτ} nedir?
- 2/(s² + 4)
- 2s/(s² + 4)
- 1/(s² + 4)
* 2/(s(s² + 4))
- s/(s² + 4)²
> İntegralin dönüşümü F(s)/s.

? coktan
F(s) = (3s + 2)/(s² + 2s + 5) ise başlangıç değeri f(0⁺) nedir?
- 0
- 2
- 2/5
- Tanımsız
* 3
> lim_{s→∞} sF(s) = 3. {{neden: Başlangıç değer teoremini uygula: sF(s)'in sonsuzdaki limitini al}}

? dy
e^{t²} fonksiyonunun Laplace dönüşümü vardır.
= yanlış
> e^{t²} üstel mertebeden değildir; integral hiçbir s için yakınsamaz.

? klasik
L{tⁿf(t)} = (−1)ⁿ dⁿF/dsⁿ özelliğini kullanarak L{t sin t}, L{t cos 2t} ve L{t²sin t} dönüşümlerini bulunuz.
= L{sin t} = 1/(s² + 1) ⇒ L{t sin t} = −d/ds = 2s/(s² + 1)². L{cos 2t} = s/(s² + 4) ⇒ L{t cos 2t} = −[(s² + 4) − 2s²]/(s² + 4)² = (s² − 4)/(s² + 4)². L{t²sin t} = d²/ds²[1/(s² + 1)] = d/ds[−2s/(s² + 1)²] = (6s² − 2)/(s² + 1)³. Puanlama: her dönüşüm yaklaşık 3,3. {{neden: Sinüsün temel Laplace dönüşümünü tablodan yaz ¦ t ile çarpma özelliğini uygula: dönüşümün s'ye göre türevinin eksilisini al ¦ Kosinüsün temel Laplace dönüşümünü tablodan yaz ¦ Bölüm türevi kuralıyla dönüşümün s'ye göre türevinin eksilisini al ¦ t² ile çarpma özelliğini uygula: dönüşümün s'ye göre ikinci türevini al}}
> Bölüm kuralının dikkatli uygulanması gerekir.

? klasik
L⁻¹{(3s − 2)/(s² − 4s + 13)} ters dönüşümünü kareye tamamlama yöntemiyle bulunuz.
= s² − 4s + 13 = (s − 2)² + 9. Pay: 3s − 2 = 3(s − 2) + 4. F = 3(s − 2)/((s − 2)² + 9) + (4/3) · 3/((s − 2)² + 9) ⇒ f(t) = e²ᵗ(3 cos 3t + (4/3)sin 3t). Puanlama: kareye tamamlama 3, payın düzenlenmesi 3, öteleme 3, sonuç 1. {{neden: Paydadaki ikinci derece ifadeyi tam kareye tamamla ¦ Payı paydadaki ötelenmiş terim cinsinden düzenle ¦ Kesri ötelenmiş kosinüs ve sinüs kalıplarına ayır ¦ Birinci öteleme teoreminin tersiyle üstel çarpanlı ters dönüşümü yaz}}
> Pay her zaman (s − a) ve sabit parçalarına ayrılır.

? klasik
L⁻¹{1/(s(s² + 4))} ters dönüşümünü (a) kısmi kesirlerle, (b) integral özelliğiyle bulunuz.
= (a) 1/(s(s² + 4)) = A/s + (Bs + C)/(s² + 4): A = 1/4, B = −1/4, C = 0 ⇒ (1/4)(1 − cos 2t). (b) L⁻¹{1/(s² + 4)} = (1/2)sin 2t ⇒ 1/s ile bölmek integral almaktır: ∫₀ᵗ (1/2)sin 2τ dτ = (1/4)(1 − cos 2t). Puanlama: (a) 5, (b) 5. {{neden: Kesri doğrusal ve ikinci derece paydalı kısmi kesirlere ayır ¦ Her terimin ters Laplace dönüşümünü tablodan yaz ¦ s² + 4 paydalı terimin ters dönüşümünü tablodan yaz ¦ }}
> (1 − cos 2t)/4 = sin²t/2. {{neden: Yarım açı trigonometrik özdeşliğiyle ifadeyi sadeleştir}}

? klasik
L⁻¹{(s² + 1)/(s(s² − 1))} ters dönüşümünü bulunuz ve sonucu hiperbolik fonksiyonla yazınız.
= (s² + 1)/(s(s − 1)(s + 1)) = A/s + B/(s − 1) + C/(s + 1): A = 1/(−1) = −1, B = 2/(1 · 2) = 1, C = 2/((−1)(−2)) = 1 ⇒ −1 + eᵗ + e⁻ᵗ = 2 cosh t − 1. Puanlama: kısmi kesir 6, ters dönüşüm 3, cosh 1. {{neden: Paydayı çarpanlarına ayırıp örtme yöntemiyle kısmi kesir katsayılarını bul ¦ Ters dönüşümü al ve üstel terimleri cosh tanımıyla birleştir}}
> Örtme yöntemi: (s − a) çarpanı örtülüp s = a konur.

? klasik
L⁻¹{1/((s + 1)(s² + 1))} ters dönüşümünü bulunuz.
= 1/((s + 1)(s² + 1)) = A/(s + 1) + (Bs + C)/(s² + 1). A = 1/((−1)² + 1) = 1/2. 1 = A(s² + 1) + (Bs + C)(s + 1): s² katsayısı 0 = A + B ⇒ B = −1/2; sabit 1 = A + C ⇒ C = 1/2. f(t) = (1/2)e⁻ᵗ − (1/2)cos t + (1/2)sin t. Puanlama: A 3, B ve C 4, sonuç 3. {{neden: Kesri doğrusal ve ikinci derece çarpanlara göre kısmi kesirlere ayır ¦ Örtme yöntemiyle A katsayısını s kökünde değerlendirerek bul ¦ Paydaları eşitleyip s² terimlerinin katsayılarını karşılaştır ¦ A değerini yerine koyarak B'yi yalnız bırak ¦ Payda eşitliğinde sabit terimleri karşılaştır ¦ A değerini yerine koyarak C'yi yalnız bırak ¦ Her kısmi kesrin ters Laplace dönüşümünü tablodan yaz}}
> Kontrol: f(0) = 1/2 − 1/2 = 0 = lim sF(s) (s → ∞) ✓. {{neden: Başlangıç değer teoremiyle f(0) değerini limit üzerinden doğrula}}

? klasik
Son değer teoremini (lim_{t→∞} f(t) = lim_{s→0} sF(s)) ifade ediniz; F(s) = 2/(s(s + 2)) için son değeri bulup ters dönüşümle doğrulayınız. Teoremin F(s) = 1/(s² + 1) için neden uygulanamadığını açıklayınız.
= sF(s) = 2/(s + 2) → 1 (s → 0). Ters dönüşüm: 2/(s(s + 2)) = 1/s − 1/(s + 2) ⇒ f = 1 − e⁻²ᵗ → 1 ✓. 1/(s² + 1) ⇒ f = sin t; limiti yoktur. Teorem, sF(s)'in kutupları sol yarı düzlemde olmalıdır koşulunu gerektirir; ±i kutupları sanal eksendedir. Puanlama: teorem 2, hesap 3, doğrulama 3, koşul 2. {{neden: Son değer teoremini uygula: sF(s)'in sıfırdaki limitini al ¦ Kesri basit kesirlere ayır ¦ Ters dönüşümü al ve t sonsuza giderken limitini doğrula ¦  ¦ Ters dönüşüm periyodik sinüs olduğundan sonsuzda limiti yoktur}}
> sF(s) → 0 bulunsa bile limitin varlığı ayrıca kontrol edilmelidir.

## zor

? coktan
L{sin t / t} nedir?
* arctan(1/s)
- 1/s
- ln(s² + 1)
- 1/(s² + 1)
- π/2 − s
> L{f/t} = ∫ₛ^∞ du/(u² + 1) = π/2 − arctan s. {{neden: t'ye bölme özelliğini uygula: F(u)'yu s'den sonsuza integre et}}

? coktan
L{cos²t} nedir?
- s/(s² + 1)²
* (s² + 2)/(s(s² + 4))
- 1/(s² + 4)
- (s² + 4)/(s(s² + 2))
- s/(s² + 4) + 1/s
> cos²t = (1 + cos 2t)/2. {{neden: Kareli kosinüsü doğrusal terime çevirmek için yarım açı özdeşliğini kullan}}

? coktan
L⁻¹{s/((s² + 1)(s² + 4))} nedir?
- (cos t − cos 2t)
- (sin t − sin 2t)/3
* (cos t − cos 2t)/3
- (cos 2t − cos t)/3
- cos t cos 2t
> s/((s² + 1)(s² + 4)) = (1/3)[s/(s² + 1) − s/(s² + 4)]. {{neden: İfadeyi kosinüs ters dönüşüm kalıplarına uygun kısmi kesirlere ayır}}

? coktan
L{e⁻²ᵗt³} nedir?
- 3/(s + 2)⁴
- 6/(s − 2)⁴
- 1/(s + 2)³
* 6/(s + 2)⁴
- 6/(s + 2)³
> 3!/(s + 2)⁴.

? coktan
L{sin 3t cos 3t} nedir?
- 3/(s² + 9)
- 6/(s² + 36)
- s/(s² + 36)
- 9/(s² + 9)²
* 3/(s² + 36)
> sin 3t cos 3t = (1/2)sin 6t. {{neden: Çarpımı tek sinüse indirmek için iki kat açı özdeşliğini kullan}}

? dy
Parçalı sürekli ve üstel mertebeden her fonksiyonun Laplace dönüşümü s → ∞ iken sıfıra gider.
= doğru
> Bu özellik, örneğin F(s) = s'nin bir sıradan fonksiyonun dönüşümü olamayacağını gösterir.

? klasik
L{sin t/t} dönüşümünü L{f(t)/t} = ∫ₛ^∞ F(u)du özelliğiyle bulunuz ve buradan ∫₀^∞ (sin t/t) dt integralinin değerini elde ediniz.
= F(u) = 1/(u² + 1) ⇒ ∫ₛ^∞ du/(u² + 1) = π/2 − arctan s = arctan(1/s). s → 0⁺: ∫₀^∞ (sin t/t)e^{−0·t}dt = π/2. Puanlama: özellik 3, integral 4, sonuç 3. {{neden: sin t'nin Laplace dönüşümünü u değişkeniyle yaz ¦ t'ye bölme integralini al ve s sıfıra yaklaşırken limit değerini bul}}
> Laplace dönüşümü bazı zor belirli integrallerin hesabında da kullanılır.

? klasik
L{cos²t} ve L{sin 3t cos 3t} dönüşümlerini trigonometrik özdeşliklerle bulunuz.
= cos²t = (1 + cos 2t)/2 ⇒ L = (1/2)(1/s + s/(s² + 4)) = (s² + 4 + s²)/(2s(s² + 4)) = (s² + 2)/(s(s² + 4)). sin 3t cos 3t = (1/2)sin 6t ⇒ L = (1/2)(6/(s² + 36)) = 3/(s² + 36). Puanlama: her biri 5. {{neden: Yarım açı özdeşliğiyle cos²t'yi doğrusal biçime çevir ¦ Doğrusallıkla Laplace dönüşümünü al ve paydaları eşitle ¦ İki kat açı özdeşliğiyle çarpımı tek sinüse indir ¦ Sabit çarpanı dışarı alıp sinüsün Laplace dönüşümünü uygula}}
> Çarpım hâlindeki trigonometrik fonksiyonlar önce toplama dönüştürülür.

? klasik
L⁻¹{s/((s² + 1)(s² + 4))} ters dönüşümünü bulunuz.
= s/((s² + 1)(s² + 4)) = As/(s² + 1) + Bs/(s² + 4) (s² = u koyarak: 1/((u + 1)(u + 4)) = (1/3)/(u + 1) − (1/3)/(u + 4)) ⇒ A = 1/3, B = −1/3. f(t) = (cos t − cos 2t)/3. Puanlama: ayrıştırma 6, ters dönüşüm 3, sonuç 1. {{neden: s² yerine u değişkeni koyarak ifadeyi kısmi kesirlere ayır ¦ Ayrıştırmadan A ve B katsayılarını oku ¦ Her terimin ters Laplace dönüşümünü kosinüs olarak yaz}}
> Yalnızca s² içeren paydalarda u = s² ile kısmi kesir hızlanır.

? klasik
f(t), f'' + 4f = 0, f(0) = 1, f'(0) = 0 denklemini sağlıyor. Laplace dönüşümünü kullanarak F(s)'i bulunuz ve f(t)'yi belirleyiniz.
= L: s²F − s · 1 − 0 + 4F = 0 ⇒ F(s² + 4) = s ⇒ F = s/(s² + 4) ⇒ f = cos 2t. Puanlama: türev dönüşümü 4, F 3, ters dönüşüm 3. {{neden: Denklemin iki tarafının Laplace dönüşümünü al ve başlangıç koşullarını koy ¦ F terimlerini sol tarafta toplayıp ortak çarpan parantezine al ¦ İki tarafı s² + 4'e bölerek F'yi yalnız bırak ¦ Ters Laplace dönüşüm tablosundan kosinüs çözümünü yaz}}
> Bu, gelecek haftanın BDP çözüm yönteminin ilk örneğidir.

? klasik
F(s) = (s + 3)/(s² + 4s + 8) için ters dönüşümü bulunuz ve başlangıç değer teoremiyle f(0)'ı kontrol ediniz.
= s² + 4s + 8 = (s + 2)² + 4. s + 3 = (s + 2) + 1 ⇒ F = (s + 2)/((s + 2)² + 4) + (1/2) · 2/((s + 2)² + 4) ⇒ f = e⁻²ᵗ(cos 2t + (1/2)sin 2t). f(0) = 1; lim_{s→∞} sF(s) = lim s(s + 3)/(s² + 4s + 8) = 1 ✓. Puanlama: kareye tamamlama 3, ters dönüşüm 4, kontrol 3. {{neden: Paydayı tam kareye tamamla ¦ Payı paydadaki ötelenmiş s terimine göre düzenle ¦ Kesri ötelenmiş kosinüs ve sinüs kalıplarına ayır ¦ Birinci öteleme teoreminin tersiyle ters dönüşümü yaz ¦ Bulunan çözümde t yerine sıfır koy ¦ Başlangıç değer teoremiyle sF(s)'in sonsuzdaki limitini alıp doğrula}}
> Başlangıç değer teoremi kısmi kesir hatalarını yakalamak için iyi bir kontroldür.

? klasik
Periyodik bir fonksiyonun Laplace dönüşümü L{f} = (1/(1 − e^{−sT}))∫₀ᵀ e^{−st}f(t)dt formülüyle verilir. Periyodu 2 olan kare dalga f(t) = 1 (0 ≤ t < 1), f(t) = 0 (1 ≤ t < 2) için L{f}'yi bulunuz.
= ∫₀² e^{−st}f dt = ∫₀¹ e^{−st}dt = (1 − e^{−s})/s. L{f} = (1 − e^{−s})/(s(1 − e^{−2s})) = (1 − e^{−s})/(s(1 − e^{−s})(1 + e^{−s})) = 1/(s(1 + e^{−s})). Puanlama: formül 2, integral 4, sadeleştirme 4. {{neden: Parçalı fonksiyonun sıfır olduğu aralığı atıp tek periyot integralini al ¦ Periyodik dönüşüm formülüne koyup iki kare farkıyla sadeleştir}}
> 1 − e^{−2s} = (1 − e^{−s})(1 + e^{−s}). {{neden: Paydadaki ifadeyi iki kare farkı özdeşliğiyle çarpanlarına ayır}}

## kolay

? klasik
L⁻¹{(s − 1)/(s²(s + 1))} ters dönüşümünü kısmi kesirlerle bulunuz.
= (s − 1)/(s²(s + 1)) = A/s + B/s² + C/(s + 1). C = (−1 − 1)/1 = −2 (örtme). B = (0 − 1)/(0 + 1) = −1 (s² örtülüp s = 0). s − 1 = As(s + 1) + B(s + 1) + Cs²: s² katsayısı 0 = A + C ⇒ A = 2. f(t) = 2 − t − 2e⁻ᵗ. Puanlama: B ve C 4, A 3, sonuç 3. {{neden: Tekrarlı s kökünü dikkate alarak kısmi kesir ayrıştırmasını yaz ¦  ¦  ¦ Paydaları eşitleyip s² katsayılarını karşılaştır ¦ C değerini yerine koyarak A'yı yalnız bırak ¦ Her kısmi kesrin ters Laplace dönüşümünü tablodan yaz}}
> Katlı kökte en yüksek kuvvetin katsayısı örtmeyle, diğerleri katsayı eşitlemeyle bulunur.

## orta

? klasik
L{e⁻ᵗcosh 2t} dönüşümünü iki yoldan bulunuz: (a) cosh'un üstel tanımıyla, (b) birinci öteleme teoremiyle.
= (a) e⁻ᵗcosh 2t = (eᵗ + e⁻³ᵗ)/2 ⇒ (1/2)[1/(s − 1) + 1/(s + 3)] = (s + 1)/((s − 1)(s + 3)). (b) L{cosh 2t} = s/(s² − 4) ⇒ s → s + 1: (s + 1)/((s + 1)² − 4) = (s + 1)/(s² + 2s − 3) = (s + 1)/((s − 1)(s + 3)). İki sonuç aynıdır. Puanlama: (a) 4, (b) 4, karşılaştırma 2. {{neden: cosh tanımındaki üstelleri yazıp e⁻ᵗ ile çarp ¦ Her üstelin Laplace dönüşümünü al ve paydaları eşitle ¦ Hiperbolik kosinüsün temel Laplace dönüşümünü tablodan yaz ¦ Birinci öteleme teoremini uygulayıp paydayı çarpanlarına ayır}}
> (s + 1)² − 4 = (s + 1 − 2)(s + 1 + 2). {{neden: Paydayı iki kare farkı özdeşliğiyle çarpanlarına ayır}}
