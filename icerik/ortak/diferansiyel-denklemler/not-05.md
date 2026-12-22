# Birinci Mertebeden Doğrusal Denklemler

Mühendislikte en sık karşılaşılan birinci mertebe model **doğrusal** denklemdir: RC/RL devreleri, karışım problemleri, Newton'un soğuma
yasası, ilaç dozajı… Bu denklemlerin her zaman işleyen tek bir yöntemi vardır: **integrasyon çarpanı e^∫P dx**. Bu hafta standart biçimi,
yöntemin türetilmesini, genel ve özel çözümleri, süreksiz katsayıları ve varlık-teklik teoremini işliyoruz.

## 1. Standart biçim

**y' + P(x)y = Q(x)** {{neden: -}}

- a(x)y' + b(x)y = c(x) ⇒ a(x)'e bölünerek standart biçime getirilir (a(x) ≠ 0 olan aralıkta). {{neden: -}}
- Q(x) = 0 ⇒ homojen (ayrılabilir de); Q(x) ≠ 0 ⇒ homojen olmayan. {{neden: -}}

## 2. Yöntem: integrasyon çarpanı

1. Standart biçimi yaz, **P(x)**'i belirle.
2. **μ(x) = e^{∫P(x)dx}** (integral sabiti alınmaz).
3. Her iki tarafı μ ile çarp: sol taraf **(μy)'** olur.
4. **μy = ∫ μQ dx + C** ⇒ **y = (1/μ)[∫ μQ dx + C]**. {{neden:  ¦ İki tarafı μ ile bölerek y değişkenini yalnız bırak}}

Türetme: μ' = μP ise (μy)' = μy' + μ'y = μ(y' + Py) = μQ. {{neden: -}}

Genel çözüm yapısı: **y = Ce^{−∫P dx} (homojen çözüm) + y_p (özel çözüm)**.

## 3. Örnekler

**Örnek 1**: y' + 2y = e⁻ˣ. μ = e²ˣ. (e²ˣy)' = eˣ ⇒ e²ˣy = eˣ + C ⇒ **y = e⁻ˣ + Ce⁻²ˣ**. {{neden:  ¦ P katsayısından integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x değişkenine göre integralini al ¦ İki tarafı μ ile bölerek y değişkenini yalnız bırak}}

**Örnek 2**: xy' + y = x³ (x > 0) ⇒ y' + y/x = x². μ = e^{ln x} = x. (xy)' = x³ ⇒ xy = x⁴/4 + C ⇒ **y = x³/4 + C/x**. {{neden:  ¦ Standart biçim için denklemi x ile böl ¦ İntegrasyon çarpanını bulup sol tarafı çarpım türevi yap ¦ İki tarafın x değişkenine göre integralini al ¦ İki tarafı x ile bölerek y değişkenini yalnız bırak}}

**Örnek 3**: xy' − 2y = x³cos x ⇒ y' − (2/x)y = x²cos x. μ = e^{−2 ln x} = x⁻². (y/x²)' = cos x ⇒ y/x² = sin x + C ⇒
**y = x²(sin x + C)**. {{neden:  ¦ Standart biçime getirip integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ İki tarafın x değişkenine göre integralini al ¦ y değişkenini yalnız bırakmak için paydadan kurtul}}

**Örnek 4**: y' + y tan x = sec x. μ = e^{∫tan x dx} = e^{−ln|cos x|} = sec x. (y sec x)' = sec²x ⇒ y sec x = tan x + C ⇒
**y = sin x + C cos x**. {{neden: İntegrasyon çarpanını bulup sol tarafı çarpım türevi yap ¦ İki tarafın x değişkenine göre integralini al ¦ İki tarafı kosinüs ile çarpıp y değişkenini yalnız bırak}}

**Örnek 5** (BDP): y' − y = x, y(0) = 1. μ = e⁻ˣ. (e⁻ˣy)' = xe⁻ˣ ⇒ e⁻ˣy = −(x + 1)e⁻ˣ + C ⇒ y = −x − 1 + Ceˣ; y(0) = 1 ⇒ C = 2 ⇒
**y = 2eˣ − x − 1**. {{neden:  ¦ P katsayısından integrasyon çarpanını bul ¦ Denklemi μ ile çarpıp sol tarafı çarpım türevi yap ¦ Sağ tarafa kısmi integrasyon uygulayarak integral al ¦ İki tarafı üstel ifadeyle çarpıp y değişkenini yalnız bırak ¦  ¦ Başlangıç koşulunu genel çözümde yerine koyup C sabitini bul ¦ Bulunan C değerini genel çözümde yerine yaz}}

**Örnek 6**: y' + 2xy = x, y(0) = 2. μ = e^{x²}. (e^{x²}y)' = xe^{x²} ⇒ e^{x²}y = e^{x²}/2 + C ⇒ y = 1/2 + Ce^{−x²}; C = 3/2 ⇒
**y = 1/2 + (3/2)e^{−x²}**. {{neden:  ¦ İntegral çarpanını P katsayısının integralinden bul ¦ Denklemi integral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın x'e göre integralini al ¦ y'yi yalnız bırakmak için iki tarafı integral çarpanına böl ¦ Başlangıç koşulunu genel çözümde yerine koyup sabiti belirle ¦ Bulunan C değerini genel çözümde yerine yaz}}

**Örnek 7**: y' + y = sin x, y(0) = 1. μ = eˣ. ∫eˣsin x dx = eˣ(sin x − cos x)/2 ⇒ y = (sin x − cos x)/2 + Ce⁻ˣ; y(0) = 1 ⇒ C = 3/2 ⇒
**y = (sin x − cos x)/2 + (3/2)e⁻ˣ**. (Uzun sürede geçici terim e⁻ˣ söner; **kalıcı çözüm** (sin x − cos x)/2.) {{neden:  ¦ İntegral çarpanını y katsayısının integralinden bul ¦ Sağ tarafın integralini iki kez kısmi integrasyonla al ¦ İntegral çarpanına bölerek genel çözümü yaz ¦  ¦ Başlangıç koşulundan C sabitini çöz ¦ Bulunan C değerini genel çözümde yerine yaz}}

**Örnek 8**: (1 + x²)y' + 2xy = 4x³, y(0) = 1. Sol taraf zaten ((1 + x²)y)' ⇒ (1 + x²)y = x⁴ + C; C = 1 ⇒ **y = (x⁴ + 1)/(x² + 1)**. {{neden:  ¦  ¦ İki tarafın x'e göre integralini al ¦ Başlangıç koşulunu yerine koyup C sabitini bul ¦ C değerini yazıp y'yi yalnız bırak}}

> 💡 Sol taraf zaten bir çarpımın türevi mi diye bakmak işi çok kısaltır.

## 4. x'e göre doğrusal denklemler

Bazı denklemler y'ye göre değil **x'e göre** doğrusaldır: dx/dy + P(y)x = Q(y).
Örnek: (x + y²)dy = y dx ⇒ dx/dy − x/y = y ⇒ μ = 1/y ⇒ (x/y)' = 1 ⇒ x/y = y + C ⇒ **x = y² + Cy**. {{neden:  ¦ x'e göre doğrusal standart biçime getir ¦ y'ye bağlı integral çarpanını P katsayısından bul ¦ İntegral çarpanıyla çarpıp sol tarafı çarpım türevi yaz ¦ İki tarafın y'ye göre integralini al ¦ İki tarafı y ile çarpıp x'i yalnız bırak}}

## 5. Süreksiz katsayılar ve parçalı çözüm

Q(x) parçalı tanımlıysa her aralıkta ayrı çözülür, sınırda **süreklilik** koşulu ile sabitler eşlenir.
Örnek: y' + y = Q(x), Q = 1 (0 ≤ x ≤ 1), Q = 0 (x > 1), y(0) = 0:
- 0 ≤ x ≤ 1: y = 1 − e⁻ˣ; y(1) = 1 − e⁻¹. {{neden:  ¦ Süreklilik koşulu için sınır noktasındaki değeri bul}}
- x > 1: y = Ce⁻ˣ; süreklilik Ce⁻¹ = 1 − e⁻¹ ⇒ C = e − 1 ⇒ y = (e − 1)e⁻ˣ. {{neden:  ¦ İki parçanın sınır noktasındaki değerlerini eşitle ¦ Eşitlikten C sabitini yalnız bırak ¦ Bulunan C değerini bu aralıktaki çözümde yerine yaz}}

## 6. Varlık ve teklik teoremi

y' + P(x)y = Q(x), y(x₀) = y₀: P ve Q, x₀'ı içeren açık bir I aralığında **sürekliyse**, BDP'nin **tüm I üzerinde** tanımlı **tek** bir
çözümü vardır.
- Örnek: xy' + 2y = 4x², y(1) = 2 ⇒ y' + (2/x)y = 4x; P = 2/x, x = 0'da süreksiz ⇒ çözüm (0, ∞) üzerinde tek: **y = x² + 1/x²**. {{neden:  ¦ Denklemi x'e bölerek standart doğrusal biçime getir ¦ Katsayı P'nin süreksiz olduğu noktayı belirle ¦ İntegral çarpanı ve başlangıç koşuluyla tek çözümü yaz}}

Doğrusal olmayan y' = f(x, y) için (Picard): f ve ∂f/∂y, (x₀, y₀) çevresinde sürekliyse bir aralıkta tek çözüm vardır.
(y' = √y, y(0) = 0: ∂f/∂y = 1/(2√y) y = 0'da sürekli değil ⇒ teklik bozulur: y = 0 ve y = x²/4.)

## 7. Uygulama ön bakışı (7. hafta)

- RC devresi: R q' + q/C = E ⇒ q = CE(1 − e^{−t/RC}). {{neden:  ¦ Birinci mertebe doğrusal denklemi integral çarpanıyla çöz}}
- Newton soğuma: T' = −k(T − T_ortam).
- Karışım: x' = (giren tuz/dk) − (çıkan tuz/dk).

## Sınavda nasıl çıkar?

- Standart biçim + integrasyon çarpanı ile genel çözüm; BDP.
- Çözümün tanım aralığını varlık-teklik teoremiyle belirleme.
- x'e göre doğrusal denklem; parçalı Q(x).
- Geçici ve kalıcı çözümün yorumu.
