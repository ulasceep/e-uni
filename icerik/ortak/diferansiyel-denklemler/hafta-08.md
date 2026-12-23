# 8. Hafta: Yüksek Mertebeden Doğrusal Denklemler — Temel Teori

## kolay

? coktan
y₁ = eˣ ve y₂ = e⁻ˣ fonksiyonlarının Wronskiyeni nedir?
* −2
- 0
- 2
- e²ˣ
- 1
> eˣ(−e⁻ˣ) − e⁻ˣ(eˣ) = −2. {{neden: Wronskiyen determinant tanımını uygula}}

? coktan
W(sin x, cos x) nedir?
- 1
* −1
- 0
- sin 2x
- cos 2x
> sin x(−sin x) − cos x cos x = −1. {{neden: Wronskiyen determinantını açıp Pisagor özdeşliğini kullan}}

? coktan
Süperpozisyon ilkesi hangi denklemler için geçerlidir?
- Tüm diferansiyel denklemler
- Doğrusal olmayan denklemler
* Doğrusal homojen denklemler
- Yalnızca birinci mertebe denklemler
- Homojen olmayan doğrusal denklemler
> Çözümlerin doğrusal birleşimi yine çözümdür.

? coktan
İkinci mertebe doğrusal homojen bir denklemin genel çözümü kaç doğrusal bağımsız çözüm içerir?
- 1
- 3
- Sonsuz
* 2
- 0
> n. mertebe için n.

? coktan
Homojen olmayan doğrusal bir denklemin genel çözümünün yapısı hangisidir?
- y = y_p
- y = y_h
- y = y_h · y_p
- y = y_h − y_p
* y = y_h + y_p
> Homojen genel çözüm artı herhangi bir özel çözüm.

? dy
Aynı doğrusal homojen denklemin iki çözümünün Wronskiyeni bir noktada sıfırsa, aralığın her noktasında sıfırdır.
= doğru
> Abel formülü: W = Ce^{−∫P dx}.

? klasik
Wronskiyeni tanımlayınız ve aşağıdaki fonksiyon çiftlerinin Wronskiyenlerini hesaplayınız: (a) eˣ, e⁻ˣ (b) sin x, cos x (c) eˣ, xeˣ (d) e²ˣ, e³ˣ.
= W(y₁, y₂) = y₁y₂' − y₂y₁'. (a) eˣ(−e⁻ˣ) − e⁻ˣeˣ = −2. (b) −sin²x − cos²x = −1. (c) eˣ(eˣ + xeˣ) − xeˣeˣ = e²ˣ. (d) e²ˣ · 3e³ˣ − e³ˣ · 2e²ˣ = e⁵ˣ. Hepsi sıfırdan farklı ⇒ her çift doğrusal bağımsız. Puanlama: tanım 2, her şık 2. {{neden:  ¦ İlk çifti Wronskiyen tanımında yerine koy ¦ İkinci çift için Wronskiyen ve Pisagor özdeşliğini kullan ¦ Çarpım türeviyle üçüncü çiftin Wronskiyenini aç ¦ Dördüncü çiftin türevlerini alıp Wronskiyeni yaz ¦  ¦ Sıfırdan farklı Wronskiyen bağımsızlık ölçütünü uygula}}
> Wronskiyen bir çözüm kümesinin temel çözüm kümesi olup olmadığını sınar.

? klasik
y'' − y = 0 denkleminin eˣ ve e⁻ˣ çözümlerine sahip olduğunu gösteriniz; bunların temel çözüm kümesi oluşturduğunu açıklayıp y(0) = 1, y'(0) = 3 BDP'sini çözünüz.
= (eˣ)'' − eˣ = 0, (e⁻ˣ)'' − e⁻ˣ = 0 ✓. W = −2 ≠ 0 ⇒ doğrusal bağımsız ⇒ temel çözüm kümesi; genel çözüm y = c₁eˣ + c₂e⁻ˣ. y(0) = c₁ + c₂ = 1, y'(0) = c₁ − c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ y = 2eˣ − e⁻ˣ. Puanlama: doğrulama 2, Wronskiyen 3, sabitler 4, sonuç 1. {{neden: Fonksiyonların ikinci türevlerini alıp denklemde doğrula ¦ Çiftin Wronskiyenini sıfırdan farklı bul ¦ Wronskiyen ölçütüyle doğrusal bağımsızlığı söyle ¦ Bağımsız çözümlerin doğrusal birleşimiyle genel çözümü yaz ¦ Başlangıç koşullarını genel çözüm ve türevinde uygula ¦ İki bilinmeyenli doğrusal sistemi çöz ¦ Bulunan sabitleri genel çözümde yerine koy}}
> Aynı çözüm cosh ve sinh ile de yazılabilir: y = cosh x + 3 sinh x.

? klasik
1, x ve x² fonksiyonlarının Wronskiyenini hesaplayınız. Bu fonksiyonlar hangi 3. mertebe denklemin temel çözüm kümesidir?
= W = |1 x x²; 0 1 2x; 0 0 2| = 1 · (1 · 2 − 2x · 0) = 2 ≠ 0 ⇒ bağımsız. y''' = 0 denkleminin genel çözümü c₁ + c₂x + c₃x² ⇒ temel çözüm kümesi. Puanlama: determinant 5, sonuç 2, denklem 3. {{neden: Fonksiyonları ve ilk türevlerini Wronskiyen satırlarına yaz ¦ İkinci türev satırını ekleyip üçgen determinantı aç ¦ Sıfırdan farklı Wronskiyenle bağımsızlığı söyle ¦ Polinomları sağlayan üçüncü mertebe denklemi belirle ¦ }}
> Üst üçgen matrisin determinantı köşegen elemanlarının çarpımıdır.

? klasik
Süperpozisyon ilkesini ifade ve ispat ediniz (y'' + P(x)y' + Q(x)y = 0 için). Bu ilkenin homojen olmayan denklemler için neden geçerli olmadığını gösteriniz.
= y₁, y₂ çözüm ⇒ y = c₁y₁ + c₂y₂: y'' + Py' + Qy = c₁(y₁'' + Py₁' + Qy₁) + c₂(y₂'' + Py₂' + Qy₂) = c₁ · 0 + c₂ · 0 = 0. ∎ Homojen olmayan (= R): c₁R + c₂R = (c₁ + c₂)R ≠ R (genelde); örneğin iki çözümün toplamı 2R verir. Puanlama: ifade 2, ispat 5, karşı örnek 3. {{neden:  ¦ Doğrusal birleşimi denklemde yerine koyup türevin doğrusallığını kullan}}
> Homojen olmayan denklemde iki özel çözümün farkı homojen denklemi sağlar.

? klasik
x²y'' + xy' − y = 0 (x > 0) denkleminin x ve 1/x çözümlerine sahip olduğunu gösteriniz; Wronskiyenlerini bulunuz ve y(1) = 2, y'(1) = 0 BDP'sini çözünüz.
= x: 0 + x − x = 0 ✓. 1/x: x² · 2/x³ + x(−1/x²) − 1/x = 2/x − 1/x − 1/x = 0 ✓. W(x, 1/x) = x(−1/x²) − (1/x)(1) = −2/x ≠ 0 ⇒ bağımsız. y = c₁x + c₂/x; y(1) = c₁ + c₂ = 2; y' = c₁ − c₂/x² ⇒ c₁ − c₂ = 0 ⇒ c₁ = c₂ = 1 ⇒ y = x + 1/x. Puanlama: doğrulama 3, W 2, sabitler 4, sonuç 1. {{neden: x ve türevlerini denklemde yerine koyarak çözümü doğrula ¦ Türevlerini alıp denklemde yerine koyarak ikinci çözümü doğrula ¦ İki çözümün Wronskiyen determinantını açarak sıfırdan farklılığını göster ¦ Wronskiyen sıfırdan farklı olduğundan çözümler doğrusal bağımsızdır ¦ Doğrusal bağımsız çözümlerin doğrusal bileşimiyle genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ İkinci koşulu uygulamak için genel çözümün türevini al ¦ Türev başlangıç koşulunu y' ifadesinde yerine koy ¦ Elde edilen denklem sistemini çözerek c₁ ve c₂'yi bul ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Bu bir Euler-Cauchy denklemidir (9. hafta).

## orta

? coktan
1 + x, 1 − x ve x fonksiyonları için hangisi doğrudur?
* Doğrusal bağımlıdır; Wronskiyenleri 0'dır
- Doğrusal bağımsızdır
- Wronskiyenleri 2'dir
- Bir ikinci mertebe denklemin temel çözüm kümesidir
- Wronskiyen tanımsızdır
> (1 + x) − (1 − x) − 2x = 0. {{neden: Sıfır olmayan katsayılarla doğrusal bileşim sıfır olduğundan bağımlıdır}}

? coktan
y'' + P(x)y' + Q(x)y = 0'ın bir çözümü y₁ biliniyorsa ikinci çözüm hangi formülle bulunur?
- y₂ = y₁ ∫ e^{∫P dx} dx
* y₂ = y₁ ∫ e^{−∫P dx}/y₁² dx
- y₂ = ∫ y₁ dx
- y₂ = y₁²
- y₂ = 1/y₁
> Mertebe düşürme formülü.

? coktan
x²y'' − 3xy' + 4y = 0'ın y₁ = x² çözümü biliniyorsa ikinci çözüm hangisidir?
- x³
- x⁻²
* x² ln x
- x ln x
- eˣ
> y₂ = x² ∫ x³/x⁴ dx. {{neden: Mertebe düşürme formülünde y₁ ve üstel çarpanı yerine koy}}

? coktan
Abel formülüne göre y'' + (1/x)y' + y = 0'ın iki çözümünün Wronskiyeni hangi biçimdedir?
- Cx
- Ceˣ
- Cx²
* C/x
- C
> W = Ce^{−∫dx/x} = C/x. {{neden: Abel formülünde P katsayısını yerine koyup integrali al}}

? coktan
xy'' − (x + 1)y' + y = 0 denkleminin bir çözümü eˣ ise ikinci bağımsız çözüm hangisidir?
- xeˣ
- e⁻ˣ
- x²
- ln x
* x + 1
> Mertebe düşürme: eˣ ∫ xe⁻ˣ dx = −(x + 1).

? dy
İki fonksiyonun Wronskiyeni bir aralıkta özdeş olarak sıfırsa bu fonksiyonlar her zaman doğrusal bağımlıdır.
= yanlış
> x² ve x|x| için W ≡ 0 olduğu hâlde (−1, 1)'de bağımsızdırlar; teorem yalnızca bir denklemin çözümleri için geçerlidir.

? klasik
x²y'' − 3xy' + 4y = 0 (x > 0) denkleminin y₁ = x² çözümünü kullanarak mertebe düşürme ile ikinci çözümü bulunuz ve genel çözümü yazınız.
= Standart biçim: y'' − (3/x)y' + (4/x²)y = 0 ⇒ P = −3/x ⇒ e^{−∫P dx} = e^{3 ln x} = x³. y₂ = y₁ ∫ x³/y₁² dx = x² ∫ x³/x⁴ dx = x² ∫ dx/x = x² ln x. Genel: y = c₁x² + c₂x² ln x. Puanlama: standart biçim 2, P 2, formül 4, genel çözüm 2. {{neden: En yüksek türevin katsayısına bölerek standart biçime getir ¦ Standart biçimdeki y' katsayısını P olarak belirle ¦ P'nin integralini alıp üstel ifadeyi logaritma kuralıyla sadeleştir ¦ Mertebe düşürme formülüyle y₂'yi bulup genel çözümü yaz}}
> W(x², x² ln x) = x³ ≠ 0 (x > 0). {{neden: Wronskiyen sıfırdan farklı olduğundan çözümler doğrusal bağımsızdır}}

? klasik
Mertebe düşürme formülünü türetiniz: y = u(x)y₁ yazıp y'' + Py' + Qy = 0'a yerleştirerek u için denklem elde ediniz.
= y = uy₁, y' = u'y₁ + uy₁', y'' = u''y₁ + 2u'y₁' + uy₁''. Yerine: u(y₁'' + Py₁' + Qy₁) + u''y₁ + u'(2y₁' + Py₁) = 0. İlk parantez 0 ⇒ u''y₁ + u'(2y₁' + Py₁) = 0. w = u' ⇒ w'/w = −2y₁'/y₁ − P ⇒ w = e^{−∫P dx}/y₁² ⇒ u = ∫ e^{−∫P dx}/y₁² dx ⇒ y₂ = y₁u. Puanlama: türevler 3, yerine koyma 3, w denklemi 2, sonuç 2. {{neden: Çarpım kuralıyla y'nin birinci ve ikinci türevlerini al ¦ Türevleri denklemde yerine koyup u ve türevlerine göre grupla ¦ y₁ denklemin çözümü olduğundan ilk parantez sıfırlanır ¦ Sıfırlanan terimi atıp w dönüşümüyle mertebeyi düşür ¦ w için elde edilen denklemin değişkenlerini ayır ¦ İki tarafın integralini alıp üstel alarak w'yi yalnız bırak ¦ w yerine u' yazıp integral alarak u'yu bul ¦ Bulunan u fonksiyonunu y₁ ile çarparak ikinci çözümü yaz}}
> Mertebe "düşürme": u' için birinci mertebe denklem elde edilir.

? klasik
xy'' − (x + 1)y' + y = 0 (x > 0) denkleminin y₁ = eˣ çözümüne sahip olduğunu gösteriniz ve ikinci çözümü bulunuz.
= Kontrol: xeˣ − (x + 1)eˣ + eˣ = 0 ✓. Standart: y'' − ((x + 1)/x)y' + y/x = 0 ⇒ P = −(1 + 1/x) ⇒ e^{−∫P} = e^{x + ln x} = xeˣ. y₂ = eˣ ∫ xeˣ/e²ˣ dx = eˣ ∫ xe⁻ˣ dx = eˣ · (−(x + 1)e⁻ˣ) = −(x + 1). İkinci çözüm x + 1 (sabit çarpan önemsiz). Kontrol: 0 − (x + 1) + x + 1 = 0 ✓. Puanlama: kontrol 2, P 2, integral 4, sonuç 2. {{neden: y₁ ve türevlerini denklemde yerine koyarak çözümü doğrula ¦ Denklemi x'e bölerek standart biçime getir ¦ y' katsayısı P'yi kesri parçalayarak yaz ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülünde kısmi integrasyon uygulayarak y₂'yi bul ¦ Elde edilen ikinci çözümü denklemde yerine koyarak doğrula}}
> Genel çözüm y = c₁eˣ + c₂(x + 1).

? klasik
Abel formülünü (W' = −PW) y'' + Py' + Qy = 0'ın iki çözümü için türetiniz. Bu sonuçtan W'nin ya hep sıfır ya hiç sıfır olmadığı sonucunu çıkarınız.
= W = y₁y₂' − y₂y₁' ⇒ W' = y₁y₂'' − y₂y₁''. y'' = −Py' − Qy konursa W' = y₁(−Py₂' − Qy₂) − y₂(−Py₁' − Qy₁) = −P(y₁y₂' − y₂y₁') = −PW ⇒ W = Ce^{−∫P dx}. Üstel fonksiyon sıfır olmadığından: C = 0 ⇒ W ≡ 0; C ≠ 0 ⇒ W hiçbir yerde sıfır değil. Puanlama: türev 3, yerine koyma 4, sonuç 3. {{neden: İki çözüm için Wronskiyen tanımını yaz ¦ Çarpım kuralıyla türev alınca ortadaki terimler birbirini götürür ¦ Diferansiyel denklemden y'' ifadelerini yerine koyup sadeleştir ¦ Değişkenleri ayırıp integral alarak Abel formülünü elde et ¦  ¦ C sıfırsa Wronskiyen tüm aralıkta özdeş sıfırdır ¦  ¦ C sıfırdan farklıysa Wronskiyen hiçbir noktada sıfırlanmaz}}
> Wronskiyeni hesaplamak için çözümleri bilmek gerekmez; P yeterlidir.

? klasik
y'' − 4y' + 4y = 0'ın y₁ = e²ˣ çözümünden mertebe düşürmeyle ikinci çözümü bulunuz ve y(0) = 1, y'(0) = 5 BDP'sini çözünüz.
= P = −4 ⇒ e^{−∫P} = e⁴ˣ. y₂ = e²ˣ ∫ e⁴ˣ/e⁴ˣ dx = xe²ˣ. y = (c₁ + c₂x)e²ˣ. y(0) = c₁ = 1; y' = (c₂ + 2c₁ + 2c₂x)e²ˣ ⇒ y'(0) = c₂ + 2 = 5 ⇒ c₂ = 3 ⇒ y = (1 + 3x)e²ˣ. Puanlama: mertebe düşürme 4, sabitler 4, sonuç 2. {{neden: Standart biçimdeki y' katsayısını P olarak oku ¦ P'nin integralini alıp üstel çarpanı yaz ¦ Mertebe düşürme formülünde sadeleştirme yapıp integral al ¦ İki çözümü birleştirerek genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ Çarpım kuralıyla genel çözümün türevini al ¦ Türev koşulunu ve c₁ değerini yerine koy ¦ Elde edilen denklemden c₂ sabitini yalnız bırak ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Karakteristik denklemin çift kökü (r = 2) için standart sonuçtur.

? klasik
Bir n. mertebe doğrusal BDP için varlık-teklik teoremini ifade ediniz. (x − 2)y'' + y' + (ln x) y = 0, y(1) = 0, y'(1) = 1 probleminin çözümünün tek olduğu en geniş aralığı bulunuz.
= Teorem: standart biçimde katsayılar ve sağ taraf, x₀'ı içeren açık bir I aralığında sürekliyse BDP'nin I üzerinde tek çözümü vardır. Standart: y'' + y'/(x − 2) + (ln x)/(x − 2) y = 0. Süreksizlikler: x = 2 (payda) ve x ≤ 0 (ln x tanımsız). x₀ = 1 ⇒ I = (0, 2). Puanlama: teorem 4, katsayılar 3, aralık 3. {{neden: En yüksek türevin katsayısına bölerek standart biçime getir ¦  ¦ Başlangıç noktasını veriden oku ¦ Başlangıç noktasını içeren en geniş süreklilik aralığını seç}}
> Teorem çözümü bulmadan aralığı belirler.

## zor

? coktan
(1 − x²)y'' − 2xy' + 2y = 0 denkleminin y₁ = x çözümü verildiğinde ikinci çözüm hangisidir (|x| < 1)?
* (x/2)ln((1 + x)/(1 − x)) − 1
- x²
- 1/x
- arctan x
- √(1 − x²)
> Mertebe düşürme: ∫ dx/(x²(1 − x²)).

? coktan
y'' + P(x)y' + Q(x)y = 0'ın iki çözümünün Wronskiyeni W = x² ise P(x) nedir?
- 2x
* −2/x
- 2/x
- x²
- −x²
> W' = −PW ⇒ 2x = −Px². {{neden: Abel formülünün diferansiyel biçimini yaz ¦ W ve türevini yerine koyarak P için denklem kur}}

? coktan
y₁ = x ve y₂ = x² aynı ikinci mertebe doğrusal homojen denklemin çözümleriyse bu denklem hangisidir?
- y'' = 0
- y'' − 2y' + y = 0
* x²y'' − 2xy' + 2y = 0
- x²y'' + xy' − y = 0
- xy'' − y' = 0
> Wronskiyen x² ⇒ P = −2/x; y₁ = x'ten Q = 2/x². {{neden: Verilen iki çözümün Wronskiyen determinantını al ¦ Abel bağıntısından P katsayısını bul ¦ İlk çözümü standart denklemde yerine koyarak Q'yu bul}}

? coktan
x² ve x|x| fonksiyonları (−1, 1)'de doğrusal bağımsızdır ama Wronskiyenleri özdeş sıfırdır. Bu durum neyi gösterir?
- Wronskiyen teoremi yanlıştır
- Fonksiyonlar bağımlıdır
- Wronskiyen yanlış hesaplanmıştır
* Bu fonksiyonlar (−1, 1)'de sürekli katsayılı aynı ikinci mertebe doğrusal homojen denklemin çözümleri olamaz
- İkisi de y'' = 0'ın çözümüdür
> Teorem yalnızca bir denklemin çözümleri için geçerlidir.

? coktan
Üç fonksiyonun Wronskiyeni W(eˣ, e²ˣ, e³ˣ) nedir?
- 6e⁶ˣ
- e⁶ˣ
- 0
- 12e⁶ˣ
* 2e⁶ˣ
> Vandermonde determinantı: (2 − 1)(3 − 1)(3 − 2)e⁶ˣ = 2e⁶ˣ.

? dy
y₁ = sin x ve y₂ = cos x, y'' + y = 0'ın çözümleri olduğundan Abel formülüne göre Wronskiyenleri sabit olmalıdır.
= doğru
> P = 0 ⇒ W = C; gerçekten W = −1. {{neden: Denklemde y' terimi olmadığından P sıfırdır ¦ Abel formülüne göre P sıfırsa Wronskiyen sabittir ¦ sin x ve cos x'in Wronskiyenini doğrudan doğrula}}

? klasik
(1 − x²)y'' − 2xy' + 2y = 0 (|x| < 1) Legendre denkleminin y₁ = x çözümünü doğrulayınız ve mertebe düşürmeyle ikinci çözümü bulunuz.
= Kontrol: 0 − 2x + 2x = 0 ✓. Standart: P = −2x/(1 − x²) ⇒ −∫P dx = ∫ 2x/(1 − x²) dx = −ln(1 − x²) ⇒ e^{−∫P} = 1/(1 − x²). y₂ = x ∫ dx/(x²(1 − x²)). Kısmi kesir: 1/(x²(1 − x²)) = 1/x² + 1/(1 − x²) ⇒ ∫ = −1/x + (1/2)ln((1 + x)/(1 − x)). y₂ = (x/2)ln((1 + x)/(1 − x)) − 1. Puanlama: kontrol 1, P 3, kısmi kesir 3, sonuç 3. {{neden: y₁ ve türevlerini denklemde yerine koyarak doğrula ¦ Denklemi y'' katsayısına bölerek P'yi belirle ¦ Değişken değiştirme ile P'nin integralini al ¦ Üstel ve logaritma ters işlevleriyle ifadeyi sadeleştir ¦ Mertebe düşürme formülünde y₁ ve üstel çarpanı yerine koy ¦ İntegral içindeki kesri basit kesirlere ayır ¦ Her basit kesrin ayrı ayrı integralini al ¦ İntegral sonucunu x ile çarparak y₂'yi düzenle}}
> Bu, ikinci tür Legendre fonksiyonu Q₁(x)'tir.

? klasik
y₁ = x ve y₂ = x² fonksiyonlarını temel çözüm kümesi olarak kabul eden ikinci mertebe doğrusal homojen denklemi bulunuz (x > 0).
= Abel: W(x, x²) = x · 2x − x² · 1 = x² ⇒ W'/W = 2/x = −P ⇒ P = −2/x. y₁ = x'i yerleştir: 0 + P · 1 + Q · x = 0 ⇒ Q = 2/x². Denklem: y'' − (2/x)y' + (2/x²)y = 0 ⇔ x²y'' − 2xy' + 2y = 0. Kontrol (y = x²): 2x² − 4x² + 2x² = 0 ✓. Puanlama: Wronskiyen 2, P 3, Q 3, kontrol 2. {{neden: İki temel çözümün Wronskiyen determinantını aç ¦ Abel diferansiyel bağıntısında W ve türevini yerine koy ¦ P katsayısını yalnız bırak ¦ İlk çözümü standart denklemde yerine koy ¦ Bulunan P'yi yerleştirip Q'yu yalnız bırak ¦ P ve Q'yu yazıp paydadan kurtararak denklemi düzenle ¦ İkinci çözümü elde edilen denklemde yerine koyarak doğrula}}
> Alternatif: W(y, x, x²) = 0 determinantından denklem doğrudan elde edilir.

? klasik
x²y'' − x(x + 2)y' + (x + 2)y = 0 (x > 0) denkleminin y₁ = x çözümüne sahip olduğunu gösteriniz ve ikinci çözümü bulunuz.
= Kontrol: 0 − x(x + 2) + (x + 2)x = 0 ✓. Standart: P = −(x + 2)/x = −1 − 2/x ⇒ e^{−∫P} = e^{x + 2 ln x} = x²eˣ. y₂ = x ∫ x²eˣ/x² dx = x ∫ eˣ dx = xeˣ. Kontrol: y₂' = (x + 1)eˣ, y₂'' = (x + 2)eˣ ⇒ x²(x + 2)eˣ − x(x + 2)(x + 1)eˣ + (x + 2)xeˣ = (x + 2)xeˣ[x − (x + 1) + 1] = 0 ✓. Puanlama: kontrol 2, P 2, integral 3, doğrulama 3. {{neden: y₁ ve türevlerini denklemde yerine koyarak doğrula ¦ En yüksek türev katsayısına bölerek P'yi belirle ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülünde sadeleştirip integral al ¦ Doğrulama için y₂'nin birinci ve ikinci türevlerini al ¦ Türevleri denklemde yerine koyup ortak çarpan parantezine al}}
> Genel çözüm y = c₁x + c₂xeˣ.

? klasik
W(eˣ, e²ˣ, e³ˣ) Wronskiyenini hesaplayınız ve sonucu Vandermonde determinantıyla ilişkilendiriniz. Bu fonksiyonlar hangi üçüncü mertebe denklemin çözümleridir?
= W = e⁶ˣ · det[1 1 1; 1 2 3; 1 4 9] (her sütundan eʳˣ çarpanı çekilir). det = 1(18 − 12) − 1(9 − 3) + 1(4 − 2) = 6 − 6 + 2 = 2 ⇒ W = 2e⁶ˣ ≠ 0. Vandermonde: Π(rⱼ − rᵢ) = (2 − 1)(3 − 1)(3 − 2) = 2. Denklem: karakteristik polinom (r − 1)(r − 2)(r − 3) = r³ − 6r² + 11r − 6 ⇒ y''' − 6y'' + 11y' − 6y = 0. Puanlama: determinant 4, Vandermonde 2, denklem 4. {{neden:  ¦ İlk satıra göre kofaktör açılımıyla determinantı al ¦ Determinant değerini üstel çarpanla birleştirerek W'yi yaz ¦ Kök farklarının çarpımıyla Vandermonde determinantını doğrula ¦ Üç kökten karakteristik polinomu çarpım olarak aç ¦ Karakteristik polinom katsayılarından diferansiyel denklemi yaz}}
> Farklı r'ler için e^{rᵢx} fonksiyonları her zaman bağımsızdır.

? klasik
y'' + y = 0 denkleminin y₁ = cos x ve y₂ = sin x çözümleri için W'yi hesaplayınız. y₃ = 2 cos x − 3 sin x ve y₄ = cos x + sin x da çözüm müdür? {y₃, y₄} temel çözüm kümesi midir?
= W(cos, sin) = cos²x + sin²x = 1. y₃, y₄ süperpozisyonla çözümdür. W(y₃, y₄) = det(katsayı matrisi) · W(y₁, y₂) = det[2 −3; 1 1] · 1 = (2 + 3) = 5 ≠ 0 ⇒ temel çözüm kümesidir. Puanlama: W 2, çözüm olma 2, katsayı determinantı 4, sonuç 2. {{neden: Wronskiyen tanımını ve doğrusal homojen denklemde süperpozisyonu kullan ¦ Katsayı matrisinin determinantıyla eski Wronskiyeni çarparak yeni Wronskiyeni bul ¦ Wronskiyen sıfırdan farklı olduğundan temel çözüm kümesi oluşturur}}
> W(ay₁ + by₂, cy₁ + dy₂) = (ad − bc)W(y₁, y₂).

? klasik
x²y'' + xy' + (x² − 1/4)y = 0 (Bessel, ν = 1/2) denkleminin y₁ = sin x/√x çözümüne sahip olduğu bilinmektedir. Mertebe düşürme ile ikinci çözümü bulunuz (x > 0).
= Standart: P = 1/x ⇒ e^{−∫P} = 1/x. y₁² = sin²x/x. y₂ = y₁ ∫ (1/x)/(sin²x/x) dx = y₁ ∫ csc²x dx = y₁(−cot x) = −(sin x/√x)(cos x/sin x) = −cos x/√x. İkinci çözüm cos x/√x. Genel: y = (c₁ sin x + c₂ cos x)/√x. Puanlama: P 2, formül 3, integral 3, sonuç 2. {{neden: Denklemi y'' katsayısına bölerek P'yi belirle ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülü için y₁'in karesini al ¦ Formülde yerine koyup sadeleştir ve csc²x integralini al ¦ İki çözümü birleştirerek genel çözümü yaz}}
> Bessel fonksiyonları J₁/₂ ve J₋₁/₂ temel fonksiyonlarla ifade edilebilen nadir durumlardır.

## kolay

? klasik
y₁ = e²ˣ ve y₂ = e³ˣ fonksiyonlarının y'' − 5y' + 6y = 0 denkleminin çözümleri olduğunu gösteriniz; Wronskiyenlerini hesaplayıp genel çözümü yazınız ve y(0) = 0, y'(0) = 1 BDP'sini çözünüz.
= (e²ˣ)'' − 5(e²ˣ)' + 6e²ˣ = (4 − 10 + 6)e²ˣ = 0 ✓; (9 − 15 + 6)e³ˣ = 0 ✓. W = e²ˣ · 3e³ˣ − e³ˣ · 2e²ˣ = e⁵ˣ ≠ 0. y = c₁e²ˣ + c₂e³ˣ; c₁ + c₂ = 0, 2c₁ + 3c₂ = 1 ⇒ c₂ = 1, c₁ = −1 ⇒ y = e³ˣ − e²ˣ. Puanlama: doğrulama 3, W 2, sabitler 4, sonuç 1. {{neden: İlk fonksiyonun türevlerini denklemde yerine koyarak doğrula ¦ İkinci fonksiyonun türevlerini denklemde yerine koyarak doğrula ¦ Wronskiyen determinantını açarak doğrusal bağımsızlığı göster ¦ Bağımsız çözümlerden genel çözümü oluştur ¦ Başlangıç koşullarını y ve y' ifadelerinde yerine koy ¦ İki bilinmeyenli doğrusal denklem sistemini çöz ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Abel ile kontrol: P = −5 ⇒ W = Ce⁵ˣ ✓. {{neden: Denklemdeki y' katsayısını P olarak oku ¦ Abel formülüyle Wronskiyenin üstel biçimini doğrula}}

## orta

? klasik
D = d/dx operatör gösterimiyle y'' − 3y' + 2y = 0 denklemini çarpanlarına ayırınız ve (D − 1)(D − 2)y = 0 biçiminden iki çözümü elde ediniz. (D − 1)(D − 2) = (D − 2)(D − 1) eşitliğinin anlamını açıklayınız.
= D² − 3D + 2 = (D − 1)(D − 2). (D − 2)y = 0 ⇒ y = e²ˣ, (D − 1)y = 0 ⇒ y = eˣ; her biri çarpım operatörünü de sıfırlar (sabit katsayılı operatörler değişmeli olduğundan). Genel: y = c₁eˣ + c₂e²ˣ. Değişmelilik: (D − 1)(D − 2)y = (D − 2)(D − 1)y = y'' − 3y' + 2y; sabit katsayılı operatörlerin sırası önemsizdir (değişken katsayılarda geçerli değil). Puanlama: çarpanlara ayırma 3, çözümler 4, değişmelilik 3. {{neden: Diferansiyel operatör polinomunu çarpanlarına ayır ¦ İkinci çarpanı sıfırlayan birinci mertebe denklemi yaz ¦ İlk çözümü yazıp diğer çarpan için denklemi kur}}
> Operatör yöntemi sabit katsayılı denklemlerin karakteristik denklem yöntemine eşdeğerdir.

## zor

? klasik
y'' + P(x)y' + Q(x)y = 0 denkleminin herhangi iki çözümünün Wronskiyeni W(x) = C/x olsun ve y₁ = x bir çözüm olsun. P(x), Q(x) ve ikinci çözümü bulunuz (x > 0).
= Abel: W = Ce^{−∫P} = C/x ⇒ −∫P = −ln x ⇒ P = 1/x. y₁ = x: 0 + (1/x)(1) + Qx = 0 ⇒ Q = −1/x². Denklem: x²y'' + xy' − y = 0. Mertebe düşürme: y₂ = x ∫ (1/x)/x² dx = x ∫ x⁻³ dx = x(−1/(2x²)) = −1/(2x) ⇒ y₂ = 1/x. Puanlama: P 3, Q 3, y₂ 4. {{neden: Verilen Wronskiyeni Abel formülüne eşitle ¦ İki tarafın doğal logaritmasını al ¦ İki tarafın x'e göre türevini alarak P'yi bul ¦ Verilen çözümü ve P'yi standart denklemde yerine koy ¦ Elde edilen denklemden Q'yu yalnız bırak ¦ P ve Q'yu yazıp paydadan kurtar ¦ Mertebe düşürme formülünde yerine koyup kuvvet integralini al ¦ Homojen denklemde sabit çarpanı atarak sade çözümü yaz}}
> Kontrol: W(x, 1/x) = −2/x ∝ 1/x ✓.
