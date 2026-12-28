# 11. Hafta: Ekstremum Problemleri ve Lagrange Çarpanları

## kolay

? coktan
f(x, y) = x² + y² − 2x − 6y + 14 fonksiyonunun kritik noktası nedir?
* (1, 3)
- (2, 6)
- (−1, −3)
- (0, 0)
- (3, 1)
> f_x = 2x − 2 = 0, f_y = 2y − 6 = 0. {{neden: Kritik nokta için kısmi türevleri sıfıra eşitle}}

? coktan
Bir kritik noktada D = f_xx f_yy − f_xy² < 0 ise nokta nedir?
- Yerel minimum
* Eyer noktası
- Yerel maksimum
- Mutlak maksimum
- Test sonuç vermez
> İkinci türev testi.

? coktan
Kritik noktada D > 0 ve f_xx < 0 ise sonuç nedir?
- Yerel minimum
- Eyer noktası
* Yerel maksimum
- Mutlak minimum
- Sonuç yok
> Her yönde aşağı bükey.

? coktan
Lagrange çarpanları yönteminde çözülen temel denklem hangisidir?
- ∇f = 0
- ∇g = 0
- f = λg
* ∇f = λ∇g
- ∇f · ∇g = 0
> Gradyanlar paraleldir.

? coktan
x² + y² = 8 çemberi üzerinde f = xy'nin en büyük değeri nedir?
- 2
- 8
- 16
- 2√2
* 4
> (2, 2)'de.

? dy
Kapalı ve sınırlı bir bölgede sürekli bir fonksiyon mutlaka mutlak maksimum ve minimum değer alır.
= doğru
> Ekstremum değer teoremi.

? klasik
f(x, y) = x² + y² − 2x − 6y + 14 fonksiyonunun kritik noktasını bulunuz ve ikinci türev testiyle sınıflandırınız. Sonucu kareye tamamlayarak doğrulayınız.
= f_x = 2x − 2 = 0 ⇒ x = 1; f_y = 2y − 6 = 0 ⇒ y = 3. f_xx = 2, f_yy = 2, f_xy = 0 ⇒ D = 4 > 0, f_xx > 0 ⇒ yerel minimum, f(1, 3) = 1 + 9 − 2 − 18 + 14 = 4. Kareye tamamlama: f = (x − 1)² + (y − 3)² + 4 ≥ 4 ⇒ (1, 3) mutlak minimumdur ✓. Puanlama: kritik nokta 3, test 4, doğrulama 3. {{neden: x'e göre kısmi türevi alıp sıfıra eşitle ¦  ¦ y'ye göre kısmi türevi alıp sıfıra eşitle ¦  ¦ İkinci türev testi için ikinci mertebe kısmi türevleri al ¦ Hessian determinantı D ve f_xx işaretlerini kontrol et ¦ İkinci türev testine göre sınıflandırıp fonksiyon değerini bul ¦ x ve y terimlerini tam kareye tamamla ¦ Kareler negatif olamayacağından en küçük değer bu noktadadır}}
> Yüzey, tepesi (1, 3, 4)'te olan yukarı açılan bir paraboloittir.

? klasik
f(x, y) = x³ + y³ − 3xy fonksiyonunun kritik noktalarını bulunuz ve sınıflandırınız.
= f_x = 3x² − 3y = 0 ⇒ y = x²; f_y = 3y² − 3x = 0 ⇒ x = y². Yerine koyunca x = x⁴ ⇒ x(x³ − 1) = 0 ⇒ x = 0 veya 1 ⇒ (0, 0), (1, 1). f_xx = 6x, f_yy = 6y, f_xy = −3. (0, 0): D = −9 < 0 ⇒ eyer noktası. (1, 1): D = 36 − 9 = 27 > 0, f_xx = 6 > 0 ⇒ yerel minimum, f = −1. Puanlama: kritik noktalar 4, sınıflandırma 3 + 3. {{neden: x'e göre kısmi türevi sıfıra eşitle ¦ Denklemden y'yi x cinsinden çek ¦ y'ye göre kısmi türevi sıfıra eşitle ¦ Denklemden x'i y cinsinden çek ¦ İlk eşitliği ikincide yerine yaz ¦ Terimleri tek tarafta toplayıp x parantezine al ¦ Her çarpanı sıfıra eşitleyip kökleri bul ¦ Her x için karşılık gelen y değerini bul ¦ İkinci mertebe kısmi türevleri al ¦ Noktayı ikinci türevlere yazıp D değerini bul ¦ D negatif olduğundan nokta eyer noktasıdır ¦ Noktayı ikinci türevlere yazıp D ve f_xx işaretine bak ¦ D ve f_xx pozitif olduğundan yerel minimumdur}}
> Fonksiyonun mutlak minimumu yoktur (x → −∞ iken f → −∞).

? klasik
Bir bölgedeki mutlak ekstremumları bulma yöntemini adım adım açıklayınız. Neden yalnızca kritik noktalara bakmak yetmez?
= (1) Bölgenin içindeki kritik noktalar bulunur ve f hesaplanır. (2) Sınır parçaları ayrı ayrı incelenir: her parçada f tek değişkenli fonksiyona indirgenir (veya Lagrange kullanılır), o parçanın kritik noktaları ve uç noktaları (köşeler) bulunur. (3) Tüm aday değerler karşılaştırılır: en büyüğü mutlak maksimum, en küçüğü mutlak minimum. Mutlak ekstremum sınırda da oluşabilir; sınırda gradyan sıfır olmak zorunda değildir (örneğin f = x'in [0, 1] × [0, 1]'deki maksimumu x = 1 sınırındadır, ∇f hiç sıfır olmaz). Puanlama: adımlar 6, gerekçe ve örnek 4.
> Köşe noktaları en sık unutulan adaylardır.

? klasik
x² + y² = 8 çemberi üzerinde f(x, y) = xy fonksiyonunun en büyük ve en küçük değerlerini Lagrange çarpanlarıyla bulunuz.
= ∇f = ⟨y, x⟩, ∇g = ⟨2x, 2y⟩ ⇒ y = 2λx, x = 2λy. Birinci denklemi x ile, ikinciyi y ile çarparsak xy = 2λx² = 2λy² ⇒ x² = y² (λ ≠ 0; λ = 0 ise x = y = 0, kısıtı sağlamaz). Kısıt: 2x² = 8 ⇒ x = ±2, y = ±2. f(2, 2) = f(−2, −2) = 4 (maks.); f(2, −2) = f(−2, 2) = −4 (min.). Puanlama: denklemler 3, çözüm 4, değerler 3. {{neden: Amaç ve kısıt fonksiyonlarının gradyanlarını al ¦ Lagrange koşulundan gradyan bileşenlerini λ ile eşitle ¦  ¦ Sıfırdan farklı λ ile sadeleştir ¦ Elde edilen bağıntıyı çember denklemine yerleştir ¦ Denklemden x ve karşılık gelen y değerlerini çöz ¦ Aynı işaretli noktaları fonksiyona yazıp maksimumu bul ¦ Ters işaretli noktaları fonksiyona yazıp minimumu bul}}
> Kontrol: x = 2√2 cos t, y = 2√2 sin t ⇒ f = 4 sin 2t ∈ [−4, 4]. {{neden: Çemberi kutupsal açıyla parametrik yaz ¦ Parametrik ifadeleri fonksiyona yazıp iki kat açı formülünü kullan}}

? klasik
x + 2y + 3z = 14 düzlemi üzerinde orijine en yakın noktayı Lagrange çarpanlarıyla bulunuz. Sonucu nokta–düzlem uzaklık formülüyle doğrulayınız.
= Uzaklığın karesi f = x² + y² + z² minimize edilir. ∇f = λ∇g: 2x = λ, 2y = 2λ, 2z = 3λ ⇒ x = λ/2, y = λ, z = 3λ/2. Kısıt: λ/2 + 2λ + 9λ/2 = 7λ = 14 ⇒ λ = 2 ⇒ (1, 2, 3), uzaklık √14. Formül: |0 − 14|/√(1 + 4 + 9) = 14/√14 = √14 ✓. Puanlama: kurulum 3, çözüm 4, doğrulama 3. {{neden: Karekökten kurtulmak için uzaklığın karesini amaç fonksiyonu seç ¦ Lagrange koşuluyla amaç ve düzlem gradyanlarını eşitle ¦ Her koordinatı λ cinsinden yalnız bırak ¦ Koordinatları düzlem denkleminde yerine koy ¦  ¦ Noktayı bulup nokta-düzlem uzaklık formülüyle sonucu doğrula}}
> En yakın nokta, orijinden düzleme çizilen dikmenin ayağıdır (normal ⟨1, 2, 3⟩ doğrultusunda).

? klasik
Toplamı 30 olan üç pozitif sayının çarpımı en fazla kaç olabilir? Problemi Lagrange çarpanlarıyla çözünüz.
= f = xyz, g = x + y + z = 30. ∇f = λ∇g ⇒ yz = λ, xz = λ, xy = λ ⇒ yz = xz ⇒ x = y (z ≠ 0); xz = xy ⇒ y = z ⇒ x = y = z = 10 ⇒ en büyük çarpım 1000. Puanlama: kurulum 3, denklemler 4, sonuç 3. {{neden: Çarpımı amaç fonksiyonu, toplamı kısıt denklemi olarak kur ¦ Lagrange çarpanı koşulunu yaz ¦ Gradyanların kısmi türev bileşenlerini eşitle ¦ İlk iki denklemi birbirine eşitle ¦ Sayılar pozitif olduğundan z ile sadeleştir ¦ İkinci ve üçüncü denklemleri birbirine eşitle ¦ Pozitif x ile sadeleştir ¦ Eşit değişkenleri toplam kısıtına yazıp değeri bul ¦ Bulunan değerleri çarpım fonksiyonuna yerleştir}}
> Aritmetik–geometrik ortalama eşitsizliğiyle de xyz ≤ ((x + y + z)/3)³ = 1000.

## orta

? coktan
f = x³ + y³ − 3xy'nin (1, 1) noktası için hangisi doğrudur?
* Yerel minimum, f = −1
- Eyer noktası
- Yerel maksimum, f = 1
- Kritik nokta değildir
- Test sonuç vermez
> D = 27 > 0, f_xx = 6 > 0. {{neden: D ve f_xx pozitif olduğundan yerel minimumdur}}

? coktan
x + 2y + 3z = 14 düzlemi üzerinde orijine en yakın nokta hangisidir?
- (14, 0, 0)
* (1, 2, 3)
- (2, 3, 2)
- (1, 1, 1)
- (0, 7, 0)
> Lagrange ile λ = 2.

? coktan
f = xy(1 − x − y)'nin (1/3, 1/3) noktası için hangisi doğrudur?
- Eyer noktası
- Yerel minimum
* Yerel maksimum, f = 1/27
- Kritik nokta değildir
- Mutlak minimum
> D = 1/3 > 0, f_xx = −2/3 < 0. {{neden: D pozitif ve f_xx negatif olduğundan yerel maksimumdur}}

? coktan
f = x² − 2xy + 2y'nin [0, 3] × [0, 2] dikdörtgenindeki mutlak maksimum değeri nedir?
- 1
- 4
- 6
* 9
- 12
> (3, 0)'da 9.

? coktan
f(x, y) = x⁴ + y⁴ için (0, 0)'da ikinci türev testi ne verir ve nokta nedir?
- D > 0, minimum
- D < 0, eyer
- D > 0, maksimum
- D = 0, eyer
* D = 0 (sonuç yok); ama nokta mutlak minimumdur
> f_xx = f_yy = f_xy = 0; f ≥ 0 = f(0, 0). {{neden: Tüm ikinci türevler sıfır olduğundan D sıfırdır ¦ Çift kuvvetler negatif olamayacağından mutlak minimumdur}}

? dy
∇f = 0 olan her nokta yerel ekstremum noktasıdır.
= yanlış
> Eyer noktalarında da ∇f = 0'dır.

? klasik
f(x, y) = x⁴ + y⁴ − 4xy + 1 fonksiyonunun kritik noktalarını bulup sınıflandırınız.
= f_x = 4x³ − 4y = 0 ⇒ y = x³; f_y = 4y³ − 4x = 0 ⇒ x = y³ ⇒ x = x⁹ ⇒ x(x⁸ − 1) = 0 ⇒ x = 0, ±1 ⇒ (0, 0), (1, 1), (−1, −1). f_xx = 12x², f_yy = 12y², f_xy = −4. (0, 0): D = −16 ⇒ eyer (f = 1). (1, 1) ve (−1, −1): D = 144 − 16 = 128 > 0, f_xx = 12 > 0 ⇒ yerel minimum, f = 1 + 1 − 4 + 1 = −1. Puanlama: kritik noktalar 4, sınıflandırma 6. {{neden: x'e göre kısmi türevi sıfıra eşitle ¦ Denklemden y'yi yalnız bırak ¦ y'ye göre kısmi türevi sıfıra eşitle ¦ Denklemden x'i yalnız bırak ¦ İlk eşitliği ikinci denklemde yerine koy ¦ Terimleri tek tarafa toplayıp x parantezine al ¦ Çarpanları sıfıra eşitleyip gerçek kökleri bul ¦ Her x kökü için y değerini bul ¦ İkinci mertebe kısmi türevleri al ¦ Noktayı ikinci türevlere yazıp D değerini bul ¦ D negatif olduğundan eyer noktasıdır ¦ Noktaları ikinci türevlere yazıp D ve f_xx işaretine bak ¦ D ve f_xx pozitif olduğundan yerel minimumdur}}
> x⁸ = 1'in gerçel kökleri yalnızca ±1'dir.

? klasik
f(x, y) = x² − 2xy + 2y fonksiyonunun 0 ≤ x ≤ 3, 0 ≤ y ≤ 2 dikdörtgenindeki mutlak maksimum ve minimum değerlerini bulunuz.
= İç: f_x = 2x − 2y = 0, f_y = −2x + 2 = 0 ⇒ (1, 1), f = 1. Sınırlar: y = 0: f = x², [0, 3] ⇒ 0 ile 9. x = 3: f = 9 − 6y + 2y = 9 − 4y, [0, 2] ⇒ 9 ile 1. y = 2: f = x² − 4x + 4 = (x − 2)² ⇒ x = 2'de 0, x = 0'da 4. x = 0: f = 2y ⇒ 0 ile 4. Adaylar: 1, 0, 9, 1, 4. Mutlak maksimum 9 (3, 0)'da; mutlak minimum 0 (0, 0) ve (2, 2)'de. Puanlama: iç nokta 2, dört sınır 6, sonuç 2. {{neden: İç kritik nokta için kısmi türevleri sıfıra eşitle ¦ Sistemi çözüp fonksiyon değerini bul ¦ Alt kenarı fonksiyona yazıp tek değişkene indirge ¦ Alt kenardaki uç değerleri bul ve sağ kenarı yaz ¦ Sağ kenar uç değerlerini bul ve üst kenarı yaz ¦ Üst kenarda parabolün en küçük ve en büyük değerini bul ¦ Sol kenarı fonksiyona yazıp tek değişkene indirge}}
> Sınırın bir kenarının içinde bile kritik nokta (2, 2) çıkabilir.

? klasik
f(x, y) = x² + y² − 2x fonksiyonunun x² + y² ≤ 4 diskindeki mutlak ekstremumlarını bulunuz.
= İç: f_x = 2x − 2 = 0, f_y = 2y = 0 ⇒ (1, 0), f = −1 (disk içinde). Sınır: x = 2 cos t, y = 2 sin t ⇒ f = 4 − 4 cos t ⇒ t = 0 (2, 0)'da 0, t = π (−2, 0)'da 8. Mutlak maksimum 8 (−2, 0)'da; mutlak minimum −1 (1, 0)'da. Puanlama: iç 3, sınır parametrizasyonu 4, sonuç 3. {{neden: İç kritik nokta için kısmi türevleri sıfıra eşitle ¦ Sistemi çözüp noktanın diskte olduğunu kontrol et ¦ Sınır çemberini kutupsal açıyla parametrik yaz ¦ Parametrik ifadeleri fonksiyona yazıp Pisagor özdeşliğini kullan ¦ Kosinüsün uç değerlerinden sınır ekstremumlarını bul}}
> Sınır, Lagrange ile de incelenebilir: 2x − 2 = 2λx, 2y = 2λy.

? klasik
f(x, y) = xy(1 − x − y) fonksiyonunun kritik noktalarını bulup sınıflandırınız.
= f = xy − x²y − xy². f_x = y − 2xy − y² = y(1 − 2x − y) = 0; f_y = x(1 − x − 2y) = 0. Durumlar: y = 0, x = 0 ⇒ (0, 0); y = 0, 1 − x = 0 ⇒ (1, 0); x = 0, 1 − y = 0 ⇒ (0, 1); 1 − 2x − y = 0 ve 1 − x − 2y = 0 ⇒ (1/3, 1/3). f_xx = −2y, f_yy = −2x, f_xy = 1 − 2x − 2y. (0, 0): D = −1 eyer. (1, 0): f_xy = −1, D = −1 eyer. (0, 1): D = −1 eyer. (1/3, 1/3): f_xx = −2/3, f_yy = −2/3, f_xy = −1/3 ⇒ D = 4/9 − 1/9 = 1/3 > 0, f_xx < 0 ⇒ yerel maksimum, f = 1/27. Puanlama: kritik noktalar 4, sınıflandırma 6. {{neden: Türev almayı kolaylaştırmak için parantezi aç ¦ x'e göre türev alıp çarpanlara ayır ve sıfıra eşitle ¦ y'ye göre türev alıp çarpanlara ayır ve sıfıra eşitle ¦ İlk çarpanları sıfır yapan durumu al ¦ İlk noktayı yazıp diğer çarpan eşleşmesini al ¦ İkinci noktayı yazıp üçüncü çarpan eşleşmesini al ¦ Üçüncü noktayı yazıp iki doğrusal çarpanı sıfıra eşitle ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ İkinci mertebe kısmi türevleri al ¦ Noktayı yerine koyup D negatif olduğu için sınıflandır ¦ Noktayı yerine koyup D negatif olduğu için sınıflandır ¦ Noktayı yerine koyup D negatif olduğu için sınıflandır ¦ Kritik noktayı ikinci türev ifadelerinde yerine yaz ¦ Hessian determinantı D ve f_xx işaretine bak ¦ D pozitif ve f_xx negatif olduğundan yerel maksimumdur}}
> Üç eyer noktası üçgen bölgenin köşeleridir; maksimum içinde, ağırlık merkezindedir.

? klasik
Üstü açık dikdörtgen bir kutunun yüzey alanı 12 m² olacaktır. En büyük hacimli kutunun boyutlarını Lagrange çarpanlarıyla bulunuz.
= V = xyz, g = xy + 2xz + 2yz = 12. ∇V = λ∇g: yz = λ(y + 2z), xz = λ(x + 2z), xy = λ(2x + 2y). İlk ikisini x ve y ile çarpıp eşitlersek xyz = λ(xy + 2xz) = λ(xy + 2yz) ⇒ xz = yz ⇒ x = y. İkinci ve üçüncüden: λ(xy + 2yz) = λ(2xz + 2yz) ⇒ xy = 2xz ⇒ y = 2z. x = y = 2z ⇒ 4z² + 4z² + 4z² = 12 ⇒ z = 1 ⇒ x = y = 2, z = 1, V = 4 m³. Puanlama: kurulum 3, oran bulma 4, sonuç 3. {{neden: Hacmi amaç, üstü açık yüzey alanını kısıt olarak yaz ¦ Lagrange koşulundan kısmi türevleri λ ile eşitle ¦  ¦ Ortak terimleri ve sıfırdan farklı λ çarpanını sadeleştir ¦ Pozitif z ile sadeleştir, son iki denklemi y ve z ile çarpıp eşitle ¦ Ortak terimleri ve λ çarpanını sadeleştir ¦ Pozitif x ile sadeleştir ¦ Bulunan oranları tek eşitlikte birleştir ¦ x ve y ifadelerini yüzey alanı kısıtına yaz ¦ Denklemi z için çözüp pozitif kökü al ¦ Diğer boyutları ve en büyük hacmi bul}}
> Optimum kutuda taban kare ve yükseklik taban kenarının yarısıdır.

? klasik
x²/4 + y² = 1 elipsi üzerinde f(x, y) = x + y fonksiyonunun en büyük ve en küçük değerlerini bulunuz.
= ∇f = ⟨1, 1⟩ = λ⟨x/2, 2y⟩ ⇒ x = 2/λ, y = 1/(2λ) ⇒ x = 4y. Elipse: 16y²/4 + y² = 5y² = 1 ⇒ y = ±1/√5, x = ±4/√5. f = 5/√5 = √5 (maks.) ve −√5 (min.). Puanlama: denklemler 3, çözüm 4, değerler 3. {{neden: Lagrange koşuluyla amaç ve elips gradyanlarını eşitle ¦ Bileşen eşitliklerinden x ve y'yi λ cinsinden çek ¦ İki ifadeyi oranlayarak λ çarpanını yok et ¦ Bulunan x ifadesini elips denkleminde yerine koy ¦ Denklemden y'yi çözüp karşılık gelen x değerini bul ¦ Bulunan noktaları amaç fonksiyonuna yazıp uç değerleri bul}}
> Kontrol: x = 2 cos t, y = sin t ⇒ f = 2 cos t + sin t, genliği √5. {{neden: Elipsi trigonometrik olarak parametrik yaz ¦ Parametrik ifadeleri fonksiyona yazıp harmonik genliği bul}}

## zor

? coktan
Toplamı 30 olan üç pozitif sayının çarpımının en büyük değeri nedir?
* 1000
- 900
- 1250
- 750
- 2700
> 10 · 10 · 10.

? coktan
Üstü açık kutu, yüzey alanı 12 m²; en büyük hacim nedir?
- 2 m³
* 4 m³
- 8 m³
- 6 m³
- 3 m³
> 2 × 2 × 1.

? coktan
f = 2x³ + xy² + 5x² + y² fonksiyonunun (−5/3, 0) kritik noktası için hangisi doğrudur?
- Yerel minimum
- Eyer noktası
* Yerel maksimum
- Test sonuç vermez
- Kritik nokta değildir
> f_xx = −10, f_yy = 2x + 2 = −4/3, D = 40/3 > 0. {{neden: D pozitif ve f_xx negatif olduğundan yerel maksimumdur}}

? coktan
Lagrange çarpanı λ'nın ekonomik/fiziksel yorumu nedir?
- Fonksiyonun en büyük değeridir
- Kısıt fonksiyonunun gradyanıdır
- Her zaman 1'dir
* Kısıt sabiti k bir birim artınca optimum değerin yaklaşık değişim miktarıdır
- Hessian determinantıdır
> d(f*)/dk = λ. {{neden: Optimum değerin kısıt sabitine göre türevi λ'yı verir}}

? coktan
x² + y² + z² = 3 küresi üzerinde f = x + y + z'nin en büyük değeri nedir?
- 1
- √3
- 9
- 3√3
* 3
> (1, 1, 1)'de.

? dy
İkinci türev testinde D = 0 çıkarsa nokta mutlaka eyer noktasıdır.
= yanlış
> x⁴ + y⁴'te minimum, x⁴ − y⁴'te eyer, −x⁴ − y⁴'te maksimum vardır.

? klasik
f(x, y) = 2x³ + xy² + 5x² + y² fonksiyonunun tüm kritik noktalarını bulup sınıflandırınız.
= f_x = 6x² + y² + 10x = 0; f_y = 2xy + 2y = 2y(x + 1) = 0. y = 0 ⇒ 6x² + 10x = 0 ⇒ x = 0 veya −5/3. x = −1 ⇒ 6 + y² − 10 = 0 ⇒ y = ±2. Noktalar: (0, 0), (−5/3, 0), (−1, 2), (−1, −2). f_xx = 12x + 10, f_yy = 2x + 2, f_xy = 2y. (0, 0): 10 · 2 − 0 = 20 > 0, f_xx > 0 ⇒ yerel minimum (f = 0). (−5/3, 0): f_xx = −10, f_yy = −4/3, D = 40/3 > 0 ⇒ yerel maksimum (f = 125/27). (−1, ±2): f_xx = −2, f_yy = 0, f_xy = ±4 ⇒ D = −16 < 0 ⇒ eyer (f = 3). Puanlama: kritik noktalar 4, sınıflandırma 6. {{neden: x'e göre kısmi türevi sıfıra eşitle ¦ y'ye göre türevi çarpanlara ayırıp sıfıra eşitle ¦ İkinci denklemin ilk çarpanını sıfıra eşitle ¦ İlk denklemde y yerine sıfır yaz ¦ x parantezine alıp kökleri bul ¦ İkinci denklemin diğer çarpanını sıfıra eşitle ¦ İlk denklemde x değerini yerine koy ¦ Denklemi y için çöz ¦ İkinci mertebe kısmi türevleri al ¦ Noktayı ikinci türevlere yazıp D ve f_xx işaretine bak ¦ D ve f_xx pozitif olduğundan yerel minimumdur ¦ Noktayı ikinci türevlere yazıp D değerini bul ¦ D pozitif ve f_xx negatif olduğundan yerel maksimumdur ¦ Noktaları ikinci türev ifadelerinde yerine koy ¦ Hessian determinantı D değerini bul ¦ D negatif olduğundan eyer noktasıdır}}
> Kritik noktaları bulurken çarpanlara ayrılan denklemin her durumu ayrı incelenmelidir.

? klasik
(3, 1, −1) noktasına x² + y² + z² = 4 küresi üzerindeki en yakın ve en uzak noktaları Lagrange çarpanlarıyla bulunuz.
= f = (x − 3)² + (y − 1)² + (z + 1)². ∇f = λ∇g: 2(x − 3) = 2λx, 2(y − 1) = 2λy, 2(z + 1) = 2λz ⇒ x = 3/(1 − λ), y = 1/(1 − λ), z = −1/(1 − λ) ⇒ nokta, ⟨3, 1, −1⟩ doğrultusundadır. Küre: (9 + 1 + 1)/(1 − λ)² = 4 ⇒ 1 − λ = ±√11/2 ⇒ noktalar ±(2/√11)(3, 1, −1). En yakın: (6/√11, 2/√11, −2/√11), uzaklık √11 − 2 ≈ 1,317. En uzak: (−6/√11, −2/√11, 2/√11), uzaklık √11 + 2 ≈ 5,317. Puanlama: kurulum 3, çözüm 4, iki nokta 3. {{neden: Karekökten kurtulmak için uzaklığın karesini amaç fonksiyonu seç ¦ Lagrange koşuluyla amaç ve küre gradyanlarını eşitle ¦ Her denklemden koordinatları λ cinsinden çek ¦ Koordinatların ortak oranından yön doğrultusunu belirle ¦ Koordinat ifadelerini küre denkleminde yerine koy ¦ Denklemden ortak çarpanı karekök alarak çöz ¦ Bulunan çarpanı koordinat ifadelerine yerleştir ¦ Artı işaretli noktadan en kısa uzaklığı bul ¦ Eksi işaretli noktadan en büyük uzaklığı bul}}
> Geometrik olarak: en yakın ve en uzak noktalar, verilen noktayı küre merkezine bağlayan doğrunun küreyi kestiği noktalardır.

? klasik
f(x, y, z) = xyz fonksiyonunun x + y + z = 6 ve x − y + z = 2 kısıtları altındaki ekstremum adaylarını iki Lagrange çarpanıyla bulunuz.
= ∇f = λ∇g + μ∇h: yz = λ + μ, xz = λ − μ, xy = λ + μ. Birinci ve üçüncüden yz = xy ⇒ y(z − x) = 0. Kısıtlardan: toplayınca 2x + 2z = 8 ⇒ x + z = 4; çıkarınca 2y = 4 ⇒ y = 2 ⇒ z = x. x + z = 4 ⇒ x = z = 2 ⇒ aday (2, 2, 2), f = 8. Kısıt kümesi bir doğrudur (x = t, y = 2, z = 4 − t) ⇒ f = 2t(4 − t), t = 2'de maksimum 8; minimum yoktur (t → ±∞'da f → −∞). Puanlama: kurulum 3, çözüm 4, doğrulama ve yorum 3. {{neden: İki kısıtlı Lagrange koşulunu kurup eşit sağ tarafları eşitle ¦ Terimleri tek tarafa toplayıp y parantezine al ¦ İki kısıt denklemini taraf tarafa toplayıp y'yi yok et ¦ İki tarafı sadeleştir ¦ Kısıt denklemlerini çıkarıp x ve z'yi yok et ¦  ¦ y sıfır olmadığından diğer çarpanı sıfıra eşitle ¦ Eşitliği toplam denkleminde yerine koy ¦ Bulunan noktayı amaç fonksiyonunda yerine yaz ¦ Kesişim doğrusunu t parametresiyle yaz ¦ Parametrik ifadeyi fonksiyona yazıp parabolün davranışını incele}}
> İki kısıtın kesişimi doğru gibi sınırsız bir küme olduğunda mutlak ekstremumlardan biri bulunmayabilir; burada 8 mutlak maksimumdur, minimum yoktur.

? klasik
Bir firma iki ürün üretmektedir; kârı K(x, y) = 4x + 6y − x² − y² + xy (bin TL) ile verilir. (a) Kısıtsız en büyük kârı bulunuz. (b) Üretim kapasitesi x + y = 8 ile sınırlıysa en büyük kârı Lagrange ile bulunuz ve λ'yı yorumlayınız.
= (a) K_x = 4 − 2x + y = 0, K_y = 6 − 2y + x = 0 ⇒ x = 14/3, y = 16/3. K_xx = −2, K_yy = −2, K_xy = 1 ⇒ D = 3 > 0 ⇒ maksimum, K = 76/3 ≈ 25,33. (b) 4 − 2x + y = λ, 6 − 2y + x = λ ⇒ 4 − 2x + y = 6 − 2y + x ⇒ 3y − 3x = 2 ⇒ y = x + 2/3; x + y = 8 ⇒ x = 11/3, y = 13/3. K = 4(11/3) + 6(13/3) − (121 + 169)/9 + 143/9 = 44/3 + 26 − 147/9 = (132 + 234 − 147)/9 = 219/9 ≈ 24,33. λ = 4 − 22/3 + 13/3 = 1: kapasite bir birim (yüz birim) artırılırsa kâr yaklaşık 1 bin TL artar (kısıtsız optimum x + y = 10'dadır). Puanlama: (a) 4, (b) 4, λ yorumu 2. {{neden: Kısıtsız kritik nokta için kısmi türevleri sıfıra eşitle ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ İkinci türev testi için ikinci mertebe türevleri al ¦ Hessian determinantı D değerini bul ¦ D pozitif ve K_xx negatif olduğundan maksimumdur ¦ Kapasite kısıtı için Lagrange denklemlerini yaz ¦ İki denklemi λ üzerinden birbirine eşitle ¦ Değişkenleri bir tarafta topla ¦ Denklemden y'yi x cinsinden çek ¦ Kapasite kısıt denklemini yaz ¦ y ifadesini kısıtta yerine koyup çöz ¦ Bulunan noktayı kâr fonksiyonunda yerine koy}}
> λ'ya ekonomide "gölge fiyat" denir.

? klasik
f(x, y) = x² + 2y² fonksiyonunun x² + y² ≤ 1 diskindeki mutlak ekstremumlarını hem iç nokta analiziyle hem de sınırda Lagrange çarpanlarıyla bulunuz.
= İç: ∇f = ⟨2x, 4y⟩ = 0 ⇒ (0, 0), f = 0. Sınır (x² + y² = 1): 2x = 2λx, 4y = 2λy ⇒ x(1 − λ) = 0, y(2 − λ) = 0. λ = 1 ⇒ y = 0, x = ±1 ⇒ f = 1. λ = 2 ⇒ x = 0, y = ±1 ⇒ f = 2. Karşılaştırma: mutlak minimum 0 (0, 0)'da; mutlak maksimum 2 (0, ±1)'de. Puanlama: iç 2, Lagrange 6, sonuç 2. {{neden: İç kritik nokta için gradyanı sıfıra eşitle ¦ Kritik noktayı ve fonksiyon değerini bul ¦ Sınır çemberinde Lagrange denklemlerini kur ¦ Terimleri tek tarafa toplayıp çarpanlara ayır ¦ İlk denklemden ikinci çarpanı sıfır yapan durumu al ¦ İkinci denklemden y'yi, çemberden x'i bul ¦ Bulunan noktaları fonksiyonda yerine yaz ¦ İkinci denklemden diğer çarpanı sıfır yapan durumu al ¦ İlk denklemden x'i, çemberden y'yi bul ¦ Bulunan noktaları fonksiyonda yerine yaz}}
> Sınırda (±1, 0) noktaları sınır üzerindeki minimumlardır, mutlak minimum ise içtedir.

? klasik
En küçük kareler yöntemi: (0, 1), (1, 3), (2, 4) noktalarına y = mx + b doğrusunu, hata kareleri toplamı E(m, b) = Σ(yᵢ − mxᵢ − b)²'yi en küçük yapacak şekilde uydurunuz. Kritik noktanın minimum olduğunu ikinci türev testiyle gösteriniz.
= E = (1 − b)² + (3 − m − b)² + (4 − 2m − b)². E_m = −2(3 − m − b) − 4(4 − 2m − b) = 0 ⇒ 10m + 6b = 22 ⇒ 5m + 3b = 11. E_b = −2(1 − b) − 2(3 − m − b) − 2(4 − 2m − b) = 0 ⇒ 6m + 6b = 16 ⇒ 3m + 3b = 8. Çıkarınca 2m = 3 ⇒ m = 3/2, b = 8/3 − 3/2 = 7/6. E_mm = 10, E_bb = 6, E_mb = 6 ⇒ D = 60 − 36 = 24 > 0, E_mm > 0 ⇒ minimum. Doğru: y = 1,5x + 7/6. Puanlama: kısmi türevler 4, çözüm 3, test 3. {{neden: Üç noktayı hata kareleri toplamı formülüne yaz ¦ m'ye göre kısmi türevi zincir kuralıyla alıp sıfıra eşitle ¦ Parantezleri açıp benzer terimleri topla ¦ Denklemin iki tarafını sadeleştir ¦ b'ye göre kısmi türevi zincir kuralıyla alıp sıfıra eşitle ¦ Parantezleri açıp benzer terimleri topla ¦ Denklemin iki tarafını sadeleştir ¦ İki denklemi çıkarıp b değişkenini yok et ¦ m değerini bulup denklemde yerine yazarak b'yi çöz ¦ İkinci mertebe kısmi türevleri al ¦ Hessian determinantı D ve E_mm işaretine bak ¦ D ve E_mm pozitif olduğundan minimumdur ¦ Bulunan m ve b değerlerini doğru denklemine yaz}}
> Bu, istatistik ve makine öğrenmesinde kullanılan doğrusal regresyonun matematiksel temelidir.

## orta

? klasik
f(x, y) = x² + y² − x − y fonksiyonunun x ≥ 0, y ≥ 0, x + y ≤ 2 üçgen bölgesindeki mutlak maksimum ve minimum değerlerini bulunuz.
= İç: f_x = 2x − 1 = 0, f_y = 2y − 1 = 0 ⇒ (1/2, 1/2), f = −1/2. Kenar y = 0 (0 ≤ x ≤ 2): f = x² − x ⇒ x = 1/2'de −1/4; uçlarda f(0, 0) = 0, f(2, 0) = 2. Kenar x = 0: simetrik ⇒ (0, 1/2)'de −1/4, (0, 2)'de 2. Kenar x + y = 2 (y = 2 − x): f = x² + (2 − x)² − 2 = 2(x − 1)² ⇒ (1, 1)'de 0, uçlarda 2. Adaylar: −1/2, −1/4, 0, 2. Mutlak maksimum 2, (2, 0) ve (0, 2)'de; mutlak minimum −1/2, (1/2, 1/2)'de. Puanlama: iç 2, üç kenar 6, sonuç 2. {{neden: İç kritik nokta için kısmi türevleri sıfıra eşitle ¦ Noktayı çözüp fonksiyon değerini bul ¦ Alt kenarı fonksiyona yazıp tek değişkene indirge ¦ Parabolün tepe noktasındaki değeri bul ¦ Kenarın köşe noktalarındaki fonksiyon değerlerini bul ¦ Fonksiyon x ve y'de simetrik olduğundan değerler aynıdır ¦ Simetrik değerleri yaz ve hipotenüs kenarını fonksiyona yerleştir}}
> Üçgen bölgelerde her kenar ayrı parametrize edilir; köşeler üç kenarın uçlarıdır.

## zor

? klasik
Hacmi 27 m³ olan kapalı dikdörtgen bir deponun yüzey alanını en küçük yapan boyutları Lagrange çarpanlarıyla bulunuz. Taban malzemesinin m² fiyatı diğer yüzlerin iki katı olsaydı (üst ve yanlar 1 birim, taban 2 birim) en ucuz deponun boyutları ne olurdu?
= (a) S = 2(xy + xz + yz), g = xyz = 27. 2(y + z) = λyz, 2(x + z) = λxz, 2(x + y) = λxy. İlk ikisinden x(y + z) = y(x + z) ⇒ xz = yz ⇒ x = y; benzer şekilde y = z ⇒ küp: x = y = z = 3 m, S = 54 m². (b) Maliyet C = 2xy (taban) + xy (üst) + 2xz + 2yz = 3xy + 2xz + 2yz. ∇C = λ∇g: 3y + 2z = λyz, 3x + 2z = λxz, 2x + 2y = λxy. İlk ikisinden x = y. Birinci ile üçüncüden: x(3y + 2z) = z(2x + 2y) ⇒ x = y için 3x² + 2xz = 4xz ⇒ 3x = 2z ⇒ z = 3x/2. x · x · 3x/2 = 27 ⇒ x³ = 18 ⇒ x = y = 18^(1/3) ≈ 2,62 m, z ≈ 3,93 m. Puanlama: (a) 5, (b) 5. {{neden: Yüzey alanını amaç, hacmi kısıt fonksiyonu olarak yaz ¦ Lagrange koşuluyla amaç ve kısıt gradyanlarını eşitle ¦ İlk denklemi x, ikinciyi y ile çarpıp eşitle ¦ Parantezleri açıp ortak xy terimini sadeleştir ¦ Pozitif z ile sadeleştir ¦ Son iki denklemden aynı yolla eşitliği kur ¦ Eşit boyutları hacim kısıtına yazıp alanı bul ¦ Yüzey alanlarını birim fiyatlarla çarpıp maliyet fonksiyonunu kur ¦ Maliyet ve hacim için Lagrange denklemlerini yaz ¦ İlk ikisinden x ve y'yi eşitle, birinciyle üçüncüyü x ve z'yle çarpıp eşitle ¦ y yerine x yazıp parantezleri aç ¦ Benzer terimleri toplayıp pozitif x ile sadeleştir ¦ Denklemden z'yi x cinsinden çek ¦ Boyutları hacim kısıt denkleminde yerine koy ¦ Sabitleri sadeleştirip küp terimini yalnız bırak ¦ Küp kök alıp diğer boyutları bul}}
> Taban pahalılaşınca optimum depo daha dar ve daha yüksek olur.
