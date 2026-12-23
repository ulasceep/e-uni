# 1. Hafta: Temel Kavramlar ve Sınıflandırma

## kolay

? coktan
(y'')³ + (y')⁵ + y = x denkleminin mertebesi ve derecesi nedir?
* Mertebe 2, derece 3
- Mertebe 3, derece 2
- Mertebe 5, derece 2
- Mertebe 2, derece 5
- Mertebe 1, derece 5
> En yüksek türev y'' (mertebe 2); onun kuvveti 3.

? coktan
Aşağıdaki denklemlerden hangisi doğrusaldır?
- yy' = x
* y'' + x²y' + (sin x)y = eˣ
- y'' + sin y = 0
- (y')² = y
- y' = y²
> y ve türevleri birinci kuvvette, katsayılar yalnızca x'e bağlı.

? coktan
y' = 2x, y(0) = 3 başlangıç değer probleminin çözümü nedir?
- y = 2x + 3
- y = x² − 3
* y = x² + 3
- y = 3x²
- y = x² + 3x
> y = x² + C, y(0) = C = 3. {{neden: İki tarafın integralini al, sonra başlangıç koşuluyla C sabitini bul}}

? coktan
y = Cx² eğri ailesinin diferansiyel denklemi hangisidir?
- y' = 2y
- xy' = y
- y' = 2Cx
* xy' = 2y
- x²y' = y
> y' = 2Cx ve C = y/x².

? coktan
3. mertebeden bir adi diferansiyel denklemin genel çözümü kaç keyfi sabit içerir?
- 1
- 2
- 6
- 0
* 3
> n. mertebe ⇒ n keyfi sabit.

? dy
∂u/∂t = k ∂²u/∂x² (ısı denklemi) bir adi diferansiyel denklemdir.
= yanlış
> İki bağımsız değişken ve kısmi türevler içerdiğinden kısmi diferansiyel denklemdir.

? klasik
Aşağıdaki denklemlerin mertebe ve derecelerini belirleyiniz, doğrusal olup olmadıklarını gerekçesiyle yazınız: (a) y' + xy = eˣ (b) y''' − 2(y')⁴ = sin x (c) x²y'' + xy' + y = 0 (d) y'' + y·y' = 0.
= (a) Mertebe 1, derece 1, doğrusal (y ve y' birinci kuvvette, katsayılar x'e bağlı). (b) Mertebe 3, derece 1, doğrusal değil ((y')⁴ terimi). (c) Mertebe 2, derece 1, doğrusal (homojen, değişken katsayılı). (d) Mertebe 2, derece 1, doğrusal değil (y·y' çarpımı). Puanlama: her şık 2,5.
> Derece en yüksek mertebeli türevin kuvvetidir; doğrusallık için tüm terimlere bakılır.

? klasik
y = C₁e²ˣ + C₂e⁻ˣ fonksiyonunun y'' − y' − 2y = 0 denkleminin çözümü olduğunu gösteriniz. Bu çözüm genel çözüm müdür? Neden?
= y' = 2C₁e²ˣ − C₂e⁻ˣ, y'' = 4C₁e²ˣ + C₂e⁻ˣ. y'' − y' − 2y = (4 − 2 − 2)C₁e²ˣ + (1 + 1 − 2)C₂e⁻ˣ = 0 ✓. 2. mertebe denklem için iki bağımsız keyfi sabit içerdiğinden (e²ˣ ve e⁻ˣ doğrusal bağımsız) genel çözümdür. Puanlama: türevler 3, yerine koyma 4, genel çözüm yorumu 3. {{neden: Üstel fonksiyonun türev kuralıyla birinci ve ikinci türevi al ¦ Türevleri denklemde yerine koyup benzer terimleri topla}}
> Sabitlerin bağımsız olması önemlidir: C₁e²ˣ + C₂e²ˣ tek sabit gibidir.

? klasik
y'' + 9y = 0 denkleminin genel çözümü y = C₁cos 3x + C₂sin 3x'tir. y(0) = 1, y'(0) = 6 koşullarını sağlayan özel çözümü bulunuz.
= y(0) = C₁ · 1 + C₂ · 0 = C₁ = 1. y' = −3C₁sin 3x + 3C₂cos 3x ⇒ y'(0) = 3C₂ = 6 ⇒ C₂ = 2. Özel çözüm: y = cos 3x + 2 sin 3x. Kontrol: y'' = −9cos 3x − 18 sin 3x = −9y ✓. Puanlama: C₁ 3, türev 2, C₂ 3, kontrol 2. {{neden: Genel çözümde ilk başlangıç koşulunu yerine koy ¦ İkinci koşul için zincir kuralıyla genel çözümün türevini al ¦ Türev ifadesinde ikinci başlangıç koşulunu yerine koy ¦ İki tarafı bölerek C₂ sabitini yalnız bırak ¦ Bulunan C₁ ve C₂ değerlerini genel çözümde yerine yaz ¦ İkinci türevi alıp özgün denklemi sağladığını doğrula}}
> İkinci mertebe BDP için iki başlangıç koşulu gerekir.

? klasik
Aşağıdaki eğri ailelerinin diferansiyel denklemlerini elde ediniz: (a) x² + y² = C² (b) y = Ce^{x²} (c) y = x² + C/x.
= (a) Türev: 2x + 2yy' = 0 ⇒ x + yy' = 0. (b) y' = 2xCe^{x²} = 2xy ⇒ y' = 2xy. (c) y' = 2x − C/x²; C = x(y − x²) ⇒ y' = 2x − (y − x²)/x ⇒ xy' = 2x² − y + x² ⇒ xy' + y = 3x². Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Sabiti yok etmek için iki tarafın x'e göre kapalı türevini al ¦ İki tarafı ortak katsayıya bölerek sadeleştir ¦ Zincir kuralıyla türev al, sonra verilen y ifadesini yerine koy ¦  ¦ Parametreyi yok etmek için denklemin x'e göre türevini al ¦ Özgün denklemden C sabitini yalnız bırak ¦ Bulunan C ifadesini türev denkleminde yerine koy ¦ Paydadan kurtulmak için iki tarafı x ile çarp ¦ Benzer terimleri toplayıp y terimini sola al}}
> Bir parametreli aile birinci mertebe denklem verir.

? klasik
Genel çözüm, özel çözüm ve tekil çözüm kavramlarını tanımlayınız. (y')² = y denkleminin genel çözümünün y = (x + C)²/4 olduğunu gösteriniz ve tekil çözümü belirleyiniz.
= Genel: n keyfi sabitli çözüm ailesi. Özel: sabitlere değer verilerek elde edilen çözüm. Tekil: aileden hiçbir sabit değeriyle elde edilemeyen çözüm. y = (x + C)²/4 ⇒ y' = (x + C)/2 ⇒ (y')² = (x + C)²/4 = y ✓. y = 0 da denklemi sağlar (0 = 0) ve hiçbir C için (x + C)²/4 ≡ 0 olmaz ⇒ y = 0 tekil çözümdür. Puanlama: tanımlar 4, doğrulama 3, tekil çözüm 3. {{neden:  ¦ Zincir kuralıyla x'e göre türev al ¦ Türevin karesini alıp özgün denklemi sağladığını göster ¦  ¦ Tekil çözüm tanımı gereği sonucu belirt}}
> Tekil çözüm, genel çözüm ailesinin zarfıdır (y = 0, parabollerin hepsine teğet).

? klasik
Başlangıç değer problemi ile sınır değer problemi arasındaki farkı açıklayınız. y'' + y = 0 için (a) y(0) = 0, y'(0) = 1 ve (b) y(0) = 0, y(π) = 1 problemlerini inceleyiniz (genel çözüm y = C₁cos x + C₂sin x).
= BDP: tüm koşullar aynı noktada (fonksiyon ve türev); sınır değer: farklı noktalarda. (a) y(0) = C₁ = 0; y'(0) = C₂ = 1 ⇒ y = sin x (tek çözüm). (b) y(0) = C₁ = 0 ⇒ y = C₂sin x; y(π) = C₂ sin π = 0 ≠ 1 ⇒ çözüm yoktur. Puanlama: fark 3, (a) 4, (b) 3. {{neden: Genel çözümde ilk başlangıç koşulunu yerine koy ¦ Türev alıp ikinci başlangıç koşulunu yerine koy ¦ Bulunan sabitleri genel çözümde yerine yaz ¦ Genel çözümde ilk sınır koşulunu yerine koy ¦ C₁ değerini genel çözümde yerine yaz ¦ İkinci sınır koşulunu uygula, çelişki elde et ¦ Çelişki nedeniyle sınır değer probleminin çözümü olmadığını belirt}}
> Sınır değer problemlerinde çözümün varlığı ve tekliği garanti değildir.

## orta

? coktan
√(1 + (y')²) = y'' denkleminin derecesi kaçtır?
* 2
- 1
- 3
- 1/2
- Tanımsız
> Karesi alınınca 1 + (y')² = (y'')²; y'' ikinci kuvvette.

? coktan
y = C₁x + C₂x² eğri ailesinin diferansiyel denklemi hangisidir?
- y'' = 2y
* x²y'' − 2xy' + 2y = 0
- xy'' − y' = 0
- y'' − 2y' + y = 0
- x²y'' + 2xy' − 2y = 0
> İki parametre ⇒ 2. mertebe; yerine koyma ile doğrulanır.

? coktan
y = tan x fonksiyonu aşağıdaki denklemlerden hangisinin çözümüdür?
- y' = 1 − y²
- y' = y
* y' = 1 + y²
- y'' = y
- y' = sec x
> (tan x)' = sec²x = 1 + tan²x. {{neden: Tanjantın türevini al ve trigonometrik özdeşlikle y cinsinden yaz}}

? coktan
y'' + y' − 6y = 0 denkleminin y = e^{rx} biçimindeki çözümleri için r değerleri nelerdir?
- 2 ve 3
- −2 ve 3
- 1 ve −6
* 2 ve −3
- 6 ve −1
> r² + r − 6 = 0 ⇒ (r − 2)(r + 3) = 0. {{neden: Üstel deneme çözümünü yerine koyup karakteristik denklemi yaz ¦ Kökleri bulmak için ifadeyi çarpanlarına ayır}}

? coktan
y'' + sin(y') = 0 denkleminin derecesi için doğru ifade hangisidir?
- 1
- 2
- 0
- Sonsuzdur
* Tanımsızdır (türev bakımından polinom değildir)
> Derece yalnızca türevlerde polinom olan denklemler için tanımlıdır.

? dy
Doğrusal bir diferansiyel denklemde katsayılar bağımsız değişkene bağlı olabilir.
= doğru
> Örneğin x²y'' + xy' + y = 0 doğrusaldır.

? klasik
y = C₁x + C₂x² eğri ailesinin diferansiyel denklemini, parametreleri yok ederek elde ediniz.
= y' = C₁ + 2C₂x, y'' = 2C₂ ⇒ C₂ = y''/2. C₁ = y' − 2C₂x = y' − xy''. y = C₁x + C₂x² = (y' − xy'')x + (y''/2)x² = xy' − x²y'' + x²y''/2 = xy' − x²y''/2. Düzenleme: x²y'' − 2xy' + 2y = 0. Kontrol (y = x²): 2x² − 4x² + 2x² = 0 ✓. Puanlama: türevler 3, yok etme 5, kontrol 2. {{neden: İki sabiti yok etmek için art arda iki kez türev al ¦ İkinci türev denkleminden C₂ sabitini yalnız bırak ¦ C₂ ifadesini birinci türevde yerine koyup C₁'i çek ¦ Bulunan C₁ ve C₂ ifadelerini özgün denklemde yerine koy ¦ Paydayı yok edip tüm terimleri bir tarafa topla ¦ Özel bir aile üyesini yerine koyarak denklemi doğrula}}
> Bu bir Euler-Cauchy denklemidir (9. hafta).

? klasik
y = (C₁ + C₂x)eˣ fonksiyonunun y'' − 2y' + y = 0 denkleminin genel çözümü olduğunu gösteriniz ve y(0) = 1, y'(0) = 3 için özel çözümü bulunuz.
= y' = C₂eˣ + (C₁ + C₂x)eˣ = (C₁ + C₂ + C₂x)eˣ; y'' = (C₁ + 2C₂ + C₂x)eˣ. y'' − 2y' + y = eˣ[(C₁ + 2C₂ + C₂x) − 2(C₁ + C₂ + C₂x) + (C₁ + C₂x)] = 0 ✓. y(0) = C₁ = 1; y'(0) = C₁ + C₂ = 3 ⇒ C₂ = 2 ⇒ y = (1 + 2x)eˣ. Puanlama: doğrulama 5, sabitler 4, sonuç 1. {{neden: Çarpım kuralıyla birinci türevi alıp ortak çarpan parantezine al ¦ Aynı çarpım kuralıyla ikinci türevi al ¦ Türevleri denklemde yerine koyup terimlerin sadeleştiğini göster ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ İkinci başlangıç koşulunu birinci türevde yerine koy ¦ C₁ değerini yerine koyarak C₂ sabitini bul ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Karakteristik kökü çift kat (r = 1) olan denklemin çözümüdür.

? klasik
y'' = 6x, y(0) = 1, y'(0) = 2 başlangıç değer problemini art arda integral alarak çözünüz.
= y' = 3x² + C₁; y'(0) = C₁ = 2 ⇒ y' = 3x² + 2. y = x³ + 2x + C₂; y(0) = C₂ = 1 ⇒ y = x³ + 2x + 1. Kontrol: y'' = 6x ✓. Puanlama: birinci integral 4, ikinci integral 4, kontrol 2. {{neden: İki tarafın x'e göre ilk integralini al ¦ Türevdeki başlangıç koşulunu yerine koyup C₁ sabitini bul ¦ Bulunan C₁ değerini y' ifadesinde yerine yaz ¦ y'ye ulaşmak için tekrar x'e göre integral al ¦ Başlangıç koşulunu yerine koyup C₂ sabitini bul ¦ Bulunan C₂ değerini y ifadesinde yerine yaz ¦ İki kez türev alarak özgün denklemi doğrula}}
> Her integralde bir sabit ortaya çıkar; iki koşulla iki sabit belirlenir.

? klasik
y = e⁻ˣ + x − 1 fonksiyonunun y' + y = x denklemini sağladığını gösteriniz. Ayrıca y = Ce⁻ˣ + x − 1 ailesinin genel çözüm olduğunu ve y(0) = 2 için özel çözümü bulunuz.
= y' = −e⁻ˣ + 1 ⇒ y' + y = −e⁻ˣ + 1 + e⁻ˣ + x − 1 = x ✓. Genel: y' = −Ce⁻ˣ + 1 ⇒ y' + y = x her C için ✓; birinci mertebe denklem için bir sabit ⇒ genel çözüm. y(0) = C − 1 = 2 ⇒ C = 3 ⇒ y = 3e⁻ˣ + x − 1. Puanlama: doğrulama 3, genel çözüm 4, özel çözüm 3. {{neden: Verilen fonksiyonun x'e göre türevini al ¦ y ve y' ifadelerini denklemde yerine koyup sadeleştir ¦ Parametreli ailenin x'e göre türevini al ¦ Aileyi denklemde doğrula ve mertebe ile sabit sayısını karşılaştır ¦ Sabit sayısı mertebeye eşit olduğundan genel çözüm sonucuna var ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözümde yerine yaz}}
> Doğrusal birinci mertebe denklemlerin genel çözümü 5. haftada yöntemle bulunacaktır.

? klasik
y' = x + y denklemi için yön alanını yorumlayınız: izoklinleri belirleyiniz ve (0, 0), (1, 1), (−1, 1) noktalarındaki eğimleri hesaplayınız. Hangi izoklin aynı zamanda bir çözüm eğrisidir?
= İzoklinler: x + y = k doğruları (eğim k). Eğimler: (0, 0) ⇒ 0; (1, 1) ⇒ 2; (−1, 1) ⇒ 0. k = −1 izoklini y = −x − 1 üzerinde eğim −1'dir ve doğrunun kendi eğimi de −1'dir ⇒ y = −x − 1 bir çözümdür (kontrol: y' = −1, x + y = −1 ✓). Puanlama: izoklinler 3, eğimler 3, çözüm izoklini 4. {{neden: Eğimi sabit k değerine eşitleyerek izoklin ailesini yaz ¦  ¦ Noktanın koordinatlarını x + y ifadesinde yerine koy ¦ Noktanın koordinatlarını x + y ifadesinde yerine koy ¦ Doğrunun eğimi yön alanıyla çakıştığından çözüm olduğunu doğrula}}
> Genel çözüm y = Ceˣ − x − 1; C = 0 bu doğrudur. {{neden:  ¦ Sabiti sıfır seçerek özel doğru çözümünü elde et}}

## zor

? coktan
x²y'' − 3xy' + 4y = 0 denkleminin çözümlerinden biri x² ise aşağıdakilerden hangisi de çözümdür?
* x² ln x
- x⁻²
- x³
- e²ˣ
- x ln x
> Euler-Cauchy denkleminde çift kök r = 2 ⇒ x² ve x² ln x. {{neden: Karakteristik denklemden çift katlı kökü belirle ¦ Çift kök durumunda ikinci çözümü ln x çarpanıyla oluştur}}

? coktan
(x − C)² + y² = 1 eğri ailesinin (birim çemberler, merkezleri x ekseninde) diferansiyel denklemi hangisidir?
- y' = −x/y
* y²(1 + (y')²) = 1
- y² + (y')² = 1
- yy' = x − C
- 1 + (y')² = y
> (x − C) = −yy' ⇒ y²(y')² + y² = 1. {{neden: Kapalı türev alıp x − C terimini yalnız bırak ¦ Bulunan ifadeyi özgün çember denkleminde yerine koy}}

? coktan
y' = y² denkleminin genel çözümü y = 1/(C − x) ise y = 0 çözümü için ne söylenir?
- Genel çözümden C = 0 ile elde edilir
- Çözüm değildir
* Genel çözümden hiçbir C ile elde edilemez; ayrı (tekil) bir çözümdür
- Genel çözümün türevidir
- Özel çözümdür
> 1/(C − x) hiçbir C için özdeş olarak 0 olmaz.

? coktan
y = C₁ cos(2x + C₂) eğri ailesinin diferansiyel denklemi hangisidir?
- y' + 2y = 0
- y'' − 4y = 0
- y'' + 2y = 0
* y'' + 4y = 0
- (y')² + 4y² = 0
> İki parametre; y'' = −4y.

? coktan
y'' + y = 0, y(0) = 0, y(π) = 0 sınır değer probleminin kaç çözümü vardır?
- Hiç
- Bir (y = 0)
- İki
- Üç
* Sonsuz (y = C sin x)
> Her C için C sin x koşulları sağlar.

? dy
Birinci mertebe bir denklemin genel çözümü, denklemin tüm çözümlerini her zaman içerir.
= yanlış
> Tekil çözümler genel çözüm ailesinde bulunmayabilir.

? klasik
(x − C)² + y² = 1 eğri ailesinin diferansiyel denklemini elde ediniz ve y = ±1 doğrularının bu denklemin çözümü olup olmadığını inceleyiniz. Bu doğruların aileyle ilişkisini yorumlayınız.
= Türev: 2(x − C) + 2yy' = 0 ⇒ x − C = −yy'. Yerine: y²(y')² + y² = 1 ⇒ y²(1 + (y')²) = 1. y = 1: y' = 0 ⇒ 1 · (1 + 0) = 1 ✓; y = −1 de benzer ✓. Bu doğrular hiçbir C için aileden elde edilemez (çember değil) ⇒ tekil çözümlerdir; tüm çemberlere teğet olan zarf eğrileridir. Puanlama: denklem 5, kontrol 3, yorum 2. {{neden: C sabitini yok etmek için kapalı türev al ¦ İki tarafı sadeleştirip x − C ifadesini çek ¦ Bulunan ifadeyi özgün çember denkleminde yerine koy ¦ Ortak y² çarpanı parantezine al ¦ Sabit fonksiyonun türevini al ¦ Değerleri diferansiyel denklemde yerine koyup doğrula ¦ Aynı doğrulamayı diğer sabit doğru için tekrarla ¦ }}
> Zarf (envelope) her noktada ailenin bir üyesine teğettir.

? klasik
x²y'' − 3xy' + 4y = 0 denkleminin y₁ = x² ve y₂ = x² ln x çözümlerine sahip olduğunu (x > 0) gösteriniz ve y(1) = 2, y'(1) = 3 için özel çözümü bulunuz.
= y₁: y₁' = 2x, y₁'' = 2 ⇒ 2x² − 6x² + 4x² = 0 ✓. y₂: y₂' = 2x ln x + x, y₂'' = 2 ln x + 3 ⇒ x²(2 ln x + 3) − 3x(2x ln x + x) + 4x² ln x = (2 − 6 + 4)x² ln x + (3 − 3)x² = 0 ✓. y = C₁x² + C₂x² ln x; y(1) = C₁ = 2; y' = 2C₁x + C₂(2x ln x + x) ⇒ y'(1) = 2C₁ + C₂ = 3 ⇒ C₂ = −1 ⇒ y = 2x² − x² ln x. Puanlama: y₁ 2, y₂ 4, sabitler 4. {{neden: İlk çözüm adayının birinci ve ikinci türevini al ¦ y₁'i denklemde doğrula, sonra çarpım kuralıyla y₂'nin türevlerini al ¦ y₂ ve türevlerini denklemde yerine koyup benzer terimleri topla ¦ İki bağımsız çözümün doğrusal birleşimiyle genel çözümü yaz ¦ İlk başlangıç koşulunu genel çözümde yerine koy ¦ İkinci koşul için genel çözümün türevini al ¦ İkinci başlangıç koşulunu türevde yerine koy ¦ C₁ değerini yerine koyup C₂ sabitini bul ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> x = 1'de ln 1 = 0 olduğundan hesap sadeleşir.

? klasik
y = C₁cos(2x + C₂) ailesinin diferansiyel denklemini elde ediniz. Aynı denklemin genel çözümünün A cos 2x + B sin 2x biçiminde de yazılabildiğini, A, B'yi C₁ ve C₂ cinsinden ifade ederek gösteriniz.
= y' = −2C₁sin(2x + C₂), y'' = −4C₁cos(2x + C₂) = −4y ⇒ y'' + 4y = 0. cos(2x + C₂) = cos 2x cos C₂ − sin 2x sin C₂ ⇒ y = (C₁cos C₂)cos 2x + (−C₁sin C₂)sin 2x ⇒ A = C₁cos C₂, B = −C₁sin C₂. Puanlama: denklem 4, açılım 4, A ve B 2. {{neden: Zincir kuralıyla iki kez türev alıp y cinsinden yaz ¦ Terimi sola alarak diferansiyel denklemi oluştur ¦ Kosinüs toplam formülünü uygula ¦ C₁ ile çarpıp cos ve sin katsayılarını grupla ¦ İki biçimin katsayılarını karşılıklı eşleştir}}
> Genlik-faz biçimi titreşim problemlerinde kullanılır: C₁ = √(A² + B²).

? klasik
Bir fonksiyonun bir diferansiyel denklemin çözümü olması için tanım aralığının önemini y' = y², y(0) = 1 problemi üzerinden açıklayınız.
= Genel çözüm y = 1/(C − x); y(0) = 1/C = 1 ⇒ C = 1 ⇒ y = 1/(1 − x). Bu fonksiyon x = 1'de tanımsızdır; çözüm yalnızca x = 0'ı içeren (−∞, 1) aralığında geçerlidir. x → 1⁻ için y → ∞ (çözüm sonlu zamanda patlar). Denklemin sağ tarafı her yerde düzgün olduğu hâlde çözümün tanım aralığı sınırlıdır; doğrusal olmayan denklemlerin tipik özelliğidir. Puanlama: çözüm 4, aralık 4, yorum 2. {{neden: Değişkenleri ayırıp integral alarak genel çözümü yaz ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ Denklemden C sabitini bul ¦ Bulunan C değerini genel çözümde yerine yaz ¦ Paydayı sıfır yapan noktayı belirle}}
> Doğrusal denklemlerde çözüm, katsayıların sürekli olduğu tüm aralıkta tanımlıdır (5. hafta).

? klasik
Bir sarkacın denklemi θ'' + (g/L) sin θ = 0'dır. Bu denklemin mertebesini, doğrusal olup olmadığını belirtiniz. Küçük açılar için doğrusallaştırılmış denklemi yazınız ve genel çözümünü verilen y = C₁cos ωt + C₂sin ωt biçiminde ω'yı belirleyerek ifade ediniz.
= Mertebe 2; sin θ terimi nedeniyle doğrusal değildir. Küçük açılar: sin θ ≈ θ ⇒ θ'' + (g/L)θ = 0 (doğrusal, homojen, sabit katsayılı). ω² = g/L ⇒ θ = C₁cos(√(g/L) t) + C₂sin(√(g/L) t); periyot T = 2π√(L/g). Puanlama: sınıflandırma 3, doğrusallaştırma 3, çözüm 4. {{neden: Küçük açı yaklaşımını uygula ¦ Yaklaşımı özgün sarkaç denkleminde yerine koy ¦ Verilen genel çözümle uyumlu açısal frekans karesini tanımla ¦ Bulunan ω değerini genel çözümde yerine yaz ¦ Açısal frekans ile periyot ilişkisini kullan}}
> Mühendislikte doğrusal olmayan denklemler çalışma noktası çevresinde doğrusallaştırılır.

## kolay

? klasik
y = sin 2x ve y = cos 2x fonksiyonlarının y'' + 4y = 0 denkleminin çözümleri olduğunu gösteriniz. y = 3 sin 2x − 5 cos 2x de çözüm müdür? Bu sonucu hangi ilkeyle açıklarsınız?
= (sin 2x)'' = −4 sin 2x ⇒ −4 sin 2x + 4 sin 2x = 0 ✓. (cos 2x)'' = −4 cos 2x ⇒ 0 ✓. y = 3 sin 2x − 5 cos 2x: y'' = −12 sin 2x + 20 cos 2x = −4y ⇒ y'' + 4y = 0 ✓. Süperpozisyon ilkesi: doğrusal homojen bir denklemin çözümlerinin doğrusal birleşimi de çözümdür. Puanlama: ilk iki doğrulama 4, üçüncü 3, ilke 3. {{neden: Zincir kuralıyla iki kez türev al ¦ Türevi özgün denklemde yerine koyup doğrula ¦ Zincir kuralıyla iki kez türev al ¦ Denklemde yerine koyup sıfır elde edildiğini doğrula ¦ Doğrusal birleşimin ikinci türevini alıp y cinsinden yaz ¦ Terimi sola alarak denklemi sağladığını göster}}
> Süperpozisyon doğrusal olmayan denklemlerde geçerli değildir.

? klasik
Aşağıdaki denklemlerin her birinin adi/kısmi, mertebe ve doğrusal/doğrusal olmayan olduğunu belirtiniz: (a) L di/dt + Ri = E(t) (b) m x'' + c x' + k x = F cos ωt (c) dP/dt = rP(1 − P/K) (d) ∂²u/∂t² = c² ∂²u/∂x².
= (a) Adi, 1. mertebe, doğrusal (RL devresi). (b) Adi, 2. mertebe, doğrusal (zorlanmış yay-kütle). (c) Adi, 1. mertebe, doğrusal değil (P² terimi; lojistik büyüme). (d) Kısmi, 2. mertebe, doğrusal (dalga denklemi). Puanlama: her şık 2,5.
> Mühendislik modellerinin büyük kısmı doğrusal denklemlerdir.

## orta

? klasik
y = C₁eˣ + C₂e³ˣ ailesinin diferansiyel denklemini elde ediniz ve y(0) = 2, y'(0) = 4 koşullarını sağlayan üyeyi bulunuz.
= y' = C₁eˣ + 3C₂e³ˣ, y'' = C₁eˣ + 9C₂e³ˣ. Karakteristik denklem kökleri 1 ve 3 olacağından (r − 1)(r − 3) = r² − 4r + 3 ⇒ y'' − 4y' + 3y = 0. Kontrol: C₁(1 − 4 + 3) + C₂(9 − 12 + 3) = 0 ✓. y(0) = C₁ + C₂ = 2, y'(0) = C₁ + 3C₂ = 4 ⇒ C₂ = 1, C₁ = 1 ⇒ y = eˣ + e³ˣ. Puanlama: denklem 5, sabitler 4, sonuç 1. {{neden: Üstel fonksiyonun türev kuralıyla birinci ve ikinci türevi al ¦ Üstel terimlerin üslerinden karakteristik polinomu kur ¦ Karakteristik polinom katsayılarıyla diferansiyel denklemi yaz ¦ Türevleri denklemde yerine koyarak sonucu doğrula ¦ Başlangıç koşullarını y ve y' ifadelerinde yerine koy ¦ İki bilinmeyenli doğrusal denklem sistemini çöz ¦ Bulunan sabitleri genel çözümde yerine yaz}}
> Parametreleri doğrudan yok etmek de aynı denklemi verir.

## zor

? klasik
(y')² − xy' + y = 0 (Clairaut tipi) denkleminin y = Cx − C² genel çözümüne ve y = x²/4 tekil çözümüne sahip olduğunu gösteriniz; tekil çözümün geometrik anlamını açıklayınız.
= y = Cx − C² ⇒ y' = C ⇒ C² − xC + Cx − C² = 0 ✓. y = x²/4 ⇒ y' = x/2 ⇒ x²/4 − x²/2 + x²/4 = 0 ✓. x²/4, hiçbir C için Cx − C² doğrusu değildir ⇒ tekil. Geometrik anlam: her y = Cx − C² doğrusu x = 2C noktasında paraboleye teğettir (y = C², eğim C); parabol doğru ailesinin zarfıdır. Puanlama: genel çözüm 3, tekil çözüm 3, zarf açıklaması 4. {{neden:  ¦ x'e göre türev al ¦ y ve y' ifadelerini özgün denklemde yerine koyup doğrula ¦  ¦ x'e göre türev al ¦ y ve y' ifadelerini özgün denklemde yerine koyup doğrula ¦  ¦ Tekil çözüm tanımı gereği sonucu belirt}}
> Clairaut denklemleri 6. haftada ayrıntılı işlenecektir.
