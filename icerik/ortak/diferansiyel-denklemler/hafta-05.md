# 5. Hafta: Birinci Mertebeden Doğrusal Denklemler

## kolay

? coktan
y' + P(x)y = Q(x) denkleminin integrasyon çarpanı hangisidir?
* e^{∫P dx}
- e^{∫Q dx}
- e^{−∫P dx}
- P(x)
- 1/P(x)
> μ' = μP koşulu.

? coktan
y' + 2y = e⁻ˣ denkleminin genel çözümü hangisidir?
- y = e⁻ˣ + Ce²ˣ
* y = e⁻ˣ + Ce⁻²ˣ
- y = Ce⁻ˣ
- y = −e⁻ˣ + Ce⁻²ˣ
- y = xe⁻ˣ + C
> (e²ˣy)' = eˣ. {{neden: Denklemi integrasyon çarpanıyla çarpıp sol tarafı çarpım türevi yap}}

? coktan
xy' + y = x³ (x > 0) denkleminin integrasyon çarpanı hangisidir (standart biçimde)?
- 1/x
- x²
* x
- eˣ
- ln x
> P = 1/x ⇒ e^{ln x} = x. {{neden: Denklemi x'e bölerek standart biçimdeki P katsayısını bul ¦ P katsayısının üstel integralinden integrasyon çarpanını elde et}}

? coktan
y' − y = x, y(0) = 1 probleminin çözümü hangisidir?
- y = eˣ − x
- y = eˣ + x
- y = 2eˣ + x − 1
* y = 2eˣ − x − 1
- y = e⁻ˣ − x
> y = Ceˣ − x − 1, C = 2. {{neden: Genel çözümü bulup başlangıç koşulundan C sabitini belirle}}

? coktan
y' + y tan x = sec x denkleminin genel çözümü hangisidir?
- y = cos x + C sin x
- y = tan x + C
- y = sec x + C
- y = C sec x
* y = sin x + C cos x
> μ = sec x. {{neden: Tanjant fonksiyonunun üstel integralinden integrasyon çarpanını bul}}

? dy
Doğrusal birinci mertebe bir denklemde P ve Q, x₀'ı içeren bir aralıkta sürekliyse y(x₀) = y₀ BDP'nin o aralıkta tek çözümü vardır.
= doğru
> Doğrusal denklemler için varlık-teklik teoremi.

? klasik
y' + P(x)y = Q(x) denkleminin çözüm formülünü integrasyon çarpanı yöntemiyle türetiniz.
= μ(x) ile çarp: μy' + μPy = μQ. μ' = μP seçilirse (yani μ = e^{∫P dx}) sol taraf (μy)' olur: (μy)' = μy' + μ'y. ⇒ (μy)' = μQ ⇒ μy = ∫ μQ dx + C ⇒ y = e^{−∫P dx}[∫ e^{∫P dx}Q dx + C]. Puanlama: çarpma 2, μ koşulu 4, integral 2, formül 2. {{neden:  ¦ Çarpım kuralı gereği μ için üstel koşulu belirle ¦ Sol tarafı tek türev biçiminde yazarak denklemi sadeleştir ¦ İki tarafın x'e göre integralini al ¦ İki tarafı μ ile bölerek y'yi yalnız bırak}}
> İntegrasyon çarpanındaki sabit alınmaz; çünkü sadeleşir.

? klasik
xy' + y = x³ denklemini (x > 0) çözünüz ve y(1) = 1 için özel çözümü bulunuz.
= Standart biçim: y' + y/x = x². μ = x. (xy)' = x³ ⇒ xy = x⁴/4 + C ⇒ y = x³/4 + C/x. y(1) = 1/4 + C = 1 ⇒ C = 3/4 ⇒ y = x³/4 + 3/(4x). Puanlama: standart biçim 2, μ 2, integral 3, sabit 3. {{neden: Denklemi x'e bölerek doğrusal standart biçime getir ¦ İntegrasyon çarpanını bulup denklemi çarpım türevi biçiminde yaz ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x'e bölerek y genel çözümünü yalnız bırak ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir}}
> Sol taraf zaten (xy)' olduğu için doğrudan integral alınabilirdi.

? klasik
y' + 2xy = x, y(0) = 2 problemini çözünüz.
= μ = e^{x²}. (e^{x²}y)' = xe^{x²} ⇒ e^{x²}y = e^{x²}/2 + C ⇒ y = 1/2 + Ce^{−x²}. y(0) = 1/2 + C = 2 ⇒ C = 3/2 ⇒ y = 1/2 + (3/2)e^{−x²}. Puanlama: μ 2, integral 4, sabit 3, sonuç 1. {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı μ'ye bölerek y'yi yalnız bırak ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir}}
> ∫ xe^{x²} dx = e^{x²}/2. {{neden: Üs için değişken değiştirerek üstel fonksiyonun integralini al}}

? klasik
y' + 3y = 6, y(0) = 0 problemini çözünüz ve x → ∞ iken çözümün davranışını yorumlayınız.
= μ = e³ˣ. (e³ˣy)' = 6e³ˣ ⇒ e³ˣy = 2e³ˣ + C ⇒ y = 2 + Ce⁻³ˣ. y(0) = 0 ⇒ C = −2 ⇒ y = 2(1 − e⁻³ˣ). x → ∞: y → 2 (denge değeri). Puanlama: μ 2, çözüm 4, sabit 2, yorum 2. {{neden: Sabit katsayının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı μ'ye bölerek y'yi yalnız bırak ¦  ¦ Başlangıç koşulunu yerine koyarak C sabitini belirle ¦ Özel çözümü yaz ve üstel terim sıfırlanırken limiti yorumla}}
> Bir kondansatörün dolması aynı biçimdedir: q = CE(1 − e^{−t/RC}).

? klasik
xy' − 2y = x³cos x denklemini çözünüz.
= y' − (2/x)y = x²cos x. μ = e^{−2 ln x} = 1/x². (y/x²)' = cos x ⇒ y/x² = sin x + C ⇒ y = x²sin x + Cx². Puanlama: standart biçim 2, μ 3, integral 3, sonuç 2. {{neden: Denklemi x'e bölüp standart biçimden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x karesiyle çarparak y'yi yalnız bırak}}
> Kontrol: y' = 2x sin x + x²cos x + 2Cx ⇒ xy' − 2y = x³cos x ✓. {{neden: Çözümün türevini çarpım kuralıyla al ¦ Türevi ve çözümü özgün denklemde yerine koyarak doğrula}}

? klasik
y' + y = sin x, y(0) = 1 problemini çözünüz; çözümü geçici ve kalıcı kısımlarına ayırınız.
= μ = eˣ. eˣy = ∫ eˣsin x dx = eˣ(sin x − cos x)/2 + C ⇒ y = (sin x − cos x)/2 + Ce⁻ˣ. y(0) = −1/2 + C = 1 ⇒ C = 3/2. y = (sin x − cos x)/2 + (3/2)e⁻ˣ. Geçici: (3/2)e⁻ˣ (sıfıra gider). Kalıcı: (sin x − cos x)/2 = (√2/2) sin(x − π/4). Puanlama: integral 4, sabit 2, geçici/kalıcı 4. {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ Çarpım türevini integre et ve kısmi integralle sağ tarafı aç ¦ İki tarafı üstel terime bölerek y'yi yalnız bırak ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir ¦ Trigonometrik toplamı genlik ve faz açısıyla tek sinüse çevir}}
> ∫ eˣsin x dx iki kez kısmi integrasyonla bulunur.

## orta

? coktan
(1 + x²)y' + 2xy = 4x³, y(0) = 1 probleminin çözümü hangisidir?
* y = (x⁴ + 1)/(x² + 1)
- y = x⁴ + 1
- y = x² + 1
- y = 4x³/(1 + x²)
- y = (x⁴ − 1)/(x² + 1)
> Sol taraf ((1 + x²)y)'.

? coktan
(x + y²)dy = y dx denklemi hangi değişkene göre doğrusaldır ve genel çözümü nedir?
- y'ye göre; y = x² + C
* x'e göre; x = y² + Cy
- Doğrusal değildir
- x'e göre; x = y + C
- y'ye göre; y = Cx
> dx/dy − x/y = y. {{neden: Denklemi y'ye bölüp düzenleyerek x'e göre doğrusal biçime getir}}

? coktan
xy' + 2y = 4x², y(1) = 2 probleminin çözümünün geçerli olduğu en geniş aralık hangisidir?
- (−∞, ∞)
- (−∞, 0)
* (0, ∞)
- (0, 1)
- [1, ∞)
> P = 2/x, x = 0'da süreksiz; x₀ = 1 > 0. {{neden: Standart biçimdeki P katsayısının süreksiz olduğu noktayı belirle ¦ Başlangıç noktasının bu süreksizlikten büyük olduğunu belirt}}

? coktan
y' − 3y = e³ˣ, y(0) = 2 probleminin çözümü hangisidir?
- y = 3e³ˣ
- y = 2e³ˣ + eˣ
- y = (2x + 1)e³ˣ
* y = (x + 2)e³ˣ
- y = e³ˣ + 1
> (e⁻³ˣy)' = 1. {{neden: Denklemi integrasyon çarpanıyla çarpıp sol tarafı çarpım türevi yap}}

? coktan
y' + y/(x + 1) = 2, y(0) = 1 probleminin çözümü hangisidir?
- y = 2x + 1
- y = (x + 1)²
- y = 1/(x + 1)
- y = 2(x + 1)
* y = x + 1
> μ = x + 1 ⇒ (x + 1)y = (x + 1)². {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ İki tarafı integre edip başlangıç koşuluyla sabiti belirle}}

? dy
y' = √y, y(0) = 0 probleminin tek çözümü y = 0'dır.
= yanlış
> y = x²/4 de çözümdür; ∂f/∂y y = 0'da sürekli olmadığı için teklik garanti edilmez.

? klasik
xy' + 2y = 4x², y(1) = 2 problemini çözünüz ve çözümün tanım aralığını varlık-teklik teoremiyle belirleyiniz.
= Standart: y' + (2/x)y = 4x. μ = x². (x²y)' = 4x³ ⇒ x²y = x⁴ + C ⇒ y = x² + C/x². y(1) = 1 + C = 2 ⇒ C = 1 ⇒ y = x² + 1/x². P = 2/x ve Q = 4x, x = 0 dışında sürekli; x₀ = 1 ∈ (0, ∞) ⇒ çözüm (0, ∞)'da tek. Puanlama: çözüm 6, aralık 4. {{neden: Denklemi x'e bölerek doğrusal standart biçime getir ¦ P katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x karesine bölerek y'yi yalnız bırak ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir ¦ Varlık-teklik için P ve Q katsayılarının sürekliliğini incele ¦ Başlangıç noktasının bulunduğu en geniş sürekli aralığı seç ¦ Varlık-teklik teoremi gereği bu aralıkta tek çözüm olduğunu belirt}}
> Çözüm de x = 0'da tanımsızdır; teorem bu aralığı önceden söyler.

? klasik
(x + y²)dy = y dx denklemini x'e göre doğrusal denklem olarak çözünüz.
= dx/dy = (x + y²)/y = x/y + y ⇒ dx/dy − x/y = y. μ = e^{−∫dy/y} = 1/y. (x/y)' = 1 ⇒ x/y = y + C ⇒ x = y² + Cy. Puanlama: x'e göre yazım 4, μ 2, integral 3, sonuç 1. {{neden: İki tarafı y'ye bölerek x'in y'ye göre türevini yalnız bırak ¦ Terimleri düzenleyip x'e göre doğrusal biçimden μ çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın y'ye göre integralini al ¦ İki tarafı y ile çarparak x'i yalnız bırak}}
> y'ye göre yazıldığında (y' = y/(x + y²)) doğrusal değildir.

? klasik
y' + y = Q(x), y(0) = 0 problemini Q(x) = 1 (0 ≤ x ≤ 1), Q(x) = 0 (x > 1) için çözünüz; çözümün x = 1'de sürekli olduğunu gösteriniz.
= 0 ≤ x ≤ 1: y' + y = 1 ⇒ y = 1 + C₁e⁻ˣ; y(0) = 0 ⇒ C₁ = −1 ⇒ y = 1 − e⁻ˣ; y(1) = 1 − e⁻¹. x > 1: y' + y = 0 ⇒ y = C₂e⁻ˣ; süreklilik: C₂e⁻¹ = 1 − e⁻¹ ⇒ C₂ = e − 1 ⇒ y = (e − 1)e⁻ˣ. Puanlama: birinci aralık 4, ikinci aralık 3, süreklilik 3. {{neden: İlk aralıktaki Q değerini denklemde yerine yaz ¦ Doğrusal denklemi çözerek ilk aralık için genel çözümü bul ¦  ¦ Başlangıç koşulunu yerine koyarak ilk sabiti belirle ¦ Bulunan sabiti ilk aralıktaki çözüme yerleştir ¦ Süreklilik koşulu için sınır noktasındaki y değerini belirle ¦ İkinci aralıktaki Q değerini denklemde yerine yaz ¦ Homojen doğrusal denklemin genel çözümünü yaz ¦ Sınır noktasında sağ ve sol limitleri birbirine eşitle ¦ Süreklilik denkleminden ikinci sabiti yalnız bırak ¦ Bulunan sabiti ikinci aralıktaki çözüme yerleştir}}
> y' x = 1'de süreksizdir (Q'nun sıçraması kadar), ama y süreklidir.

? klasik
y' + y cot x = 2 cos x denklemini (0 < x < π) çözünüz.
= μ = e^{∫cot x dx} = e^{ln sin x} = sin x. (y sin x)' = 2 sin x cos x = sin 2x ⇒ y sin x = sin²x + C (çünkü (sin²x)' = sin 2x) ⇒ y = sin x + C/sin x. Puanlama: μ 3, integral 4, sonuç 3. {{neden: Kotanjantın üstel integralinden μ'yü bulup çarpım türevi biçiminde yaz ¦ İki tarafın x'e göre integralini al ¦ İki tarafı sinüs x'e bölerek y'yi yalnız bırak}}
> −cos 2x/2 + C ile de yazılabilir; sabitler farklı ama aile aynı.

? klasik
y' − (2/x)y = x²eˣ, y(1) = 0 problemini çözünüz.
= μ = e^{−2 ln x} = x⁻². (y/x²)' = eˣ ⇒ y/x² = eˣ + C. y(1) = 0 ⇒ e + C = 0 ⇒ C = −e ⇒ y = x²(eˣ − e). Puanlama: μ 3, integral 3, sabit 3, sonuç 1. {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ve başlangıç koşulunu yaz ¦ Başlangıç noktasını yerine koyarak C için denklem kur ¦ Denklemden C sabitini yalnız bırak ¦ Sabiti yerleştirip iki tarafı x karesiyle çarp}}
> x > 0 aralığında geçerlidir.

? klasik
Doğrusal bir denklemin genel çözümünün "homojen çözüm + özel çözüm" biçiminde olduğunu y' + 2y = 4x örneğiyle gösteriniz.
= Homojen: y' + 2y = 0 ⇒ y_h = Ce⁻²ˣ. Özel çözüm (μ = e²ˣ): e²ˣy = ∫ 4xe²ˣ dx = (2x − 1)e²ˣ + C ⇒ y = 2x − 1 + Ce⁻²ˣ. Özel kısım y_p = 2x − 1 (kontrol: 2 + 2(2x − 1) = 4x ✓), homojen kısım Ce⁻²ˣ. Genel = y_h + y_p. Puanlama: homojen 3, integral 4, ayrıştırma 3. {{neden: Sağ tarafı sıfır yaparak ilişkili homojen denklemi yaz ¦ Homojen denklemin üstel genel çözümünü yaz ¦ İntegrasyon çarpanıyla çarpıp kısmi integralle iki tarafı integre et ¦ İki tarafı üstel terime bölerek genel çözümü yaz ¦ Genel çözümü özel ve homojen kısımlara ayırıp özel çözümü doğrula}}
> Bu yapı yüksek mertebeli doğrusal denklemlerde de geçerlidir (8. hafta).

## zor

? coktan
y' + y/x = sin x / x (x > 0) denkleminin genel çözümü hangisidir?
* y = (C − cos x)/x
- y = sin x + C/x
- y = (C + cos x)/x
- y = x sin x + C
- y = C x − cos x
> (xy)' = sin x. {{neden: Denklemi x ile çarpıp sol tarafı çarpım türevi yap}}

? coktan
y' = 1/(eʸ − x) denklemi için en uygun yöntem hangisidir?
- y'ye göre doğrusal denklem
* x'e göre doğrusal denklem: dx/dy + x = eʸ
- Ayrılabilir denklem
- Homojen denklem
- Tam denklem (doğrudan)
> dx/dy = eʸ − x. {{neden: İki tarafın çarpmaya göre tersini alarak x'in türevini yaz}}

? coktan
y' + P(x)y = 0 denkleminin genel çözümü hangisidir?
- y = Ce^{∫P dx}
- y = C∫P dx
* y = Ce^{−∫P dx}
- y = P(x) + C
- y = C/P(x)
> Ayrılabilir: dy/y = −P dx.

? coktan
y' + ay = b (a > 0, b sabit) denkleminin tüm çözümleri x → ∞ iken hangi değere yaklaşır?
- 0
- a
- a/b
* b/a
- Sonsuz
> y = b/a + Ce^{−ax}. {{neden: Sabit katsayılı doğrusal denklemin genel çözümünü yaz}}

? coktan
y' = 2y + x, y(0) = y₀ problemi için x ∈ ℝ'de çözümün varlığı ve tekliği için hangisi doğrudur?
- Yalnızca x > 0 için
- y₀ = 0 ise çözüm yoktur
- Sonsuz çözüm vardır
- Yalnızca bir aralıkta
* Her y₀ için tüm ℝ'de tek çözüm vardır
> P = −2, Q = x her yerde sürekli.

? dy
Doğrusal bir denklemin çözümünün tanım aralığı, katsayılar sürekli olsa bile sınırlı olabilir (sonlu zamanda patlayabilir).
= yanlış
> Doğrusal denklemlerde çözüm, katsayıların sürekli olduğu tüm aralıkta vardır; patlama doğrusal olmayan denklemlere özgüdür.

? klasik
y' = 1/(eʸ − x) denklemini x'e göre doğrusal denklem olarak çözünüz.
= dx/dy = eʸ − x ⇒ dx/dy + x = eʸ. μ = eʸ. (xeʸ)' = e²ʸ ⇒ xeʸ = e²ʸ/2 + C ⇒ x = eʸ/2 + Ce⁻ʸ. Puanlama: dönüşüm 4, μ 2, integral 3, sonuç 1. {{neden: İki tarafın tersini alarak x'in y'ye göre türevini yaz ¦ x terimini sola alarak x'e göre doğrusal biçime getir ¦ x katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın y'ye göre integralini al ¦ İki tarafı üstel terime bölerek x'i yalnız bırak}}
> Kontrol: dx/dy = eʸ/2 − Ce⁻ʸ; x + dx/dy = eʸ ✓. {{neden: Bulunan x çözümünün y'ye göre türevini al ¦ Türevi ve x'i toplayarak denklemi sağladığını doğrula}}

? klasik
Bir tankta başlangıçta 100 L suda 10 kg tuz vardır. Tanka dakikada 4 L, litresinde 0,5 kg tuz bulunan çözelti girmekte ve karışım dakikada 4 L hızla çıkmaktadır. t anındaki tuz miktarı x(t) için denklemi kurunuz, çözünüz ve uzun süreli değeri bulunuz.
= Giren: 4 · 0,5 = 2 kg/dk. Çıkan: 4 · x/100 = x/25 kg/dk. x' = 2 − x/25 ⇒ x' + x/25 = 2. μ = e^{t/25}. x = 50 + Ce^{−t/25}; x(0) = 10 ⇒ C = −40 ⇒ x(t) = 50 − 40e^{−t/25}. t → ∞: x → 50 kg (= 100 L × 0,5 kg/L). Puanlama: model 4, çözüm 4, limit 2. {{neden: Giriş debisi ile derişimi çarparak giren tuz hızını yaz ¦ Çıkış debisi ile anlık derişimi çarparak çıkan tuz hızını yaz ¦ Net değişim hızını giren eksi çıkan olarak kur ¦ x terimini sola alarak standart doğrusal biçime getir ¦ x katsayısının üstel integralinden integrasyon çarpanını bul ¦ Doğrusal denklemi çözerek genel tuz miktarı ifadesini yaz ¦  ¦ Başlangıç miktarını yerine koyarak C sabitini belirle ¦ Özel çözümü yaz ve uzun süreli denge limitini belirle}}
> Hacim sabit olduğu için çıkış derişimi x/100'dür.

? klasik
y' + y = x·e⁻ˣ ve y' + y = e⁻ˣ denklemlerini çözünüz; sağ taraftaki terim homojen çözüme benzediğinde özel çözümün biçiminin nasıl değiştiğini yorumlayınız.
= μ = eˣ. (a) (eˣy)' = x ⇒ eˣy = x²/2 + C ⇒ y = (x²/2 + C)e⁻ˣ. (b) (eˣy)' = 1 ⇒ y = (x + C)e⁻ˣ. Homojen çözüm Ce⁻ˣ'tir; sağ taraf e⁻ˣ olduğunda özel çözüm xe⁻ˣ (bir x çarpanı), xe⁻ˣ olduğunda (x²/2)e⁻ˣ olur. Bu, belirsiz katsayılar yöntemindeki "rezonans" (n ile çarpma) kuralının birinci mertebe karşılığıdır. Puanlama: (a) 4, (b) 3, yorum 3. {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ İlk denklemi μ ile çarpıp çarpım türevi biçiminde yaz ¦ İki tarafın x'e göre integralini al ¦ İki tarafı üstel terime bölerek y'yi yalnız bırak ¦ İkinci denklemi μ ile çarpıp çarpım türevi biçiminde yaz ¦ İki tarafı integre edip üstel terime bölerek y'yi bul}}
> 10. haftada yüksek mertebeli denklemlerde aynı kural görülecektir.

? klasik
y' + P(x)y = Q(x) denkleminin iki farklı çözümü y₁ ve y₂ ise y₁ − y₂'nin homojen denklemi sağladığını gösteriniz. Bu sonucu kullanarak y' + 2y = 4x'in tüm çözümlerinin y = 2x − 1 + Ce⁻²ˣ biçiminde olduğunu açıklayınız.
= y₁' + Py₁ = Q ve y₂' + Py₂ = Q çıkarılırsa (y₁ − y₂)' + P(y₁ − y₂) = 0 ⇒ fark homojen denklemin çözümüdür. Homojen denklemin tüm çözümleri Ce^{−∫P dx}. y_p = 2x − 1 bir çözüm olduğundan (2 + 4x − 2 = 4x ✓), her y çözümü için y − y_p = Ce⁻²ˣ ⇒ y = 2x − 1 + Ce⁻²ˣ. Puanlama: fark ispatı 4, homojen çözüm 3, sonuç 3. {{neden: İki çözümün sağladığı denklemleri taraf tarafa çıkar ¦ Sağ taraf sıfır olduğundan farkın homojen çözümü verdiğini belirt ¦ Özel çözümü doğrulayıp herhangi bir çözümle farkını homojen çözüme eşitle ¦ Özel çözümü sağ tarafa atarak genel çözüm biçimini elde et}}
> Genel çözümün "her çözümü içerdiği" doğrusal denklemlerde bu argümanla kesinleşir.

? klasik
Bir RL devresinde L = 2 H, R = 10 Ω ve kaynak gerilimi E = 40 V'tur (t = 0'da i = 0). L di/dt + Ri = E denklemini çözünüz; zaman sabitini ve akımın son değerinin %95'ine ulaşma süresini bulunuz.
= 2i' + 10i = 40 ⇒ i' + 5i = 20. μ = e⁵ᵗ ⇒ i = 4 + Ce⁻⁵ᵗ; i(0) = 0 ⇒ C = −4 ⇒ i(t) = 4(1 − e⁻⁵ᵗ) A. Zaman sabiti τ = L/R = 0,2 s. %95: 1 − e⁻⁵ᵗ = 0,95 ⇒ e⁻⁵ᵗ = 0,05 ⇒ t = ln 20 / 5 ≈ 0,599 s (≈ 3τ). Puanlama: denklem 2, çözüm 4, τ 2, süre 2. {{neden: Verilen devre elemanlarını RL diferansiyel denkleminde yerine yaz ¦ İki tarafı endüktansa bölerek standart doğrusal biçime getir ¦ i katsayısının üstel integralinden integrasyon çarpanını bul ¦ Doğrusal denklemi çözerek genel akım ifadesini yaz ¦  ¦ Başlangıç akımını yerine koyarak C sabitini belirle ¦ Özel çözümü ve zaman sabitini yazıp hedef oran denklemini kur ¦ Üstel terimi denklemde yalnız bırak ¦ İki tarafın doğal logaritmasını alarak t süresini çek}}
> Mühendislikte "3τ sonra yaklaşık %95, 5τ sonra yaklaşık %99" kuralı kullanılır.

? klasik
y' + (2/x)y = (cos x)/x² denklemini (x > 0) çözünüz ve y(π) = 0 için özel çözümü bulunuz.
= μ = x². (x²y)' = cos x ⇒ x²y = sin x + C ⇒ y = (sin x + C)/x². y(π) = (0 + C)/π² = 0 ⇒ C = 0 ⇒ y = sin x / x². Puanlama: μ 3, integral 3, sabit 3, sonuç 1. {{neden: y katsayısının üstel integralinden integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x'e göre integralini al ¦ İki tarafı x karesine bölerek y'yi yalnız bırak ¦ Başlangıç koşulunu genel çözümde yerine yaz ¦ Denklemden C sabitini yalnız bırak ¦ Bulunan C değerini genel çözüme yerleştir}}
> Kontrol: y' = cos x/x² − 2 sin x/x³; y' + 2y/x = cos x/x² ✓. {{neden: Bölüm kuralıyla çözümün türevini al ¦ Türevi ve çözümü özgün denklemde yerine koyarak doğrula}}

## kolay

? klasik
xy' + y = x ln x denklemini (x > 0) çözünüz.
= Sol taraf (xy)' ⇒ (xy)' = x ln x ⇒ xy = ∫ x ln x dx = (x²/2)ln x − x²/4 + C ⇒ y = (x/2)ln x − x/4 + C/x. Puanlama: çarpım türevini tanıma 3, kısmi integral 5, sonuç 2. {{neden: Sol tarafın çarpım kuralı açılımı olduğunu fark et ¦ Sol tarafı tek çarpım türevi olarak yaz ¦ İki tarafı integre et ve sağda kısmi integral uygula ¦ İki tarafı x'e bölerek y'yi yalnız bırak}}
> ∫ x ln x dx: u = ln x, dv = x dx. {{neden: Kısmi integral için u ve dv seçimlerini belirle}}

## orta

? klasik
Newton'un soğuma yasası T' = −k(T − 20) ile 90 °C'deki bir çay 10 dakikada 70 °C'ye düşüyor. k'yı bulunuz ve 30. dakikadaki sıcaklığı hesaplayınız.
= Doğrusal (ve ayrılabilir): T − 20 = 70e^{−kt}. T(10) = 70 ⇒ 50 = 70e^{−10k} ⇒ k = ln(7/5)/10 ≈ 0,03365 dk⁻¹. T(30) = 20 + 70(5/7)³ = 20 + 70 · 125/343 ≈ 20 + 25,51 = 45,5 °C. Puanlama: çözüm 3, k 4, T(30) 3. {{neden: Denklemi çözüp başlangıç sıcaklığını kullanarak genel ifadeyi yaz ¦  ¦ Onuncu dakika verisini çözümde yerine koy ¦ İki tarafın doğal logaritmasını alarak k sabitini çek ¦ Otuzuncu dakika için zamanı yerine koyup sıcaklığı bul}}
> e^{−30k} = (e^{−10k})³ = (5/7)³. {{neden: Üs kuralıyla otuzuncu dakika üstelini onuncu dakika üstelinin küpü olarak yaz}}
