# Yüksek Mertebeden Doğrusal Denklemler: Temel Teori

Yay-kütle sistemleri, RLC devreleri ve kiriş eğilmesi **ikinci (ve daha yüksek) mertebeden doğrusal** denklemlerle modellenir. Bu hafta,
çözüm yöntemlerinden önce bu denklemlerin **yapısını** öğreniyoruz: süperpozisyon ilkesi, doğrusal bağımsızlık, **Wronskiyen**, temel
çözüm kümesi, genel çözümün yapısı ve bir çözüm biliniyorsa ikincisini bulan **mertebe düşürme** yöntemi.

## 1. n. mertebe doğrusal denklem

aₙ(x)y⁽ⁿ⁾ + aₙ₋₁(x)y⁽ⁿ⁻¹⁾ + … + a₁(x)y' + a₀(x)y = g(x). {{neden: -}}

- g ≡ 0 ⇒ **homojen**; g ≢ 0 ⇒ **homojen olmayan**.
- Standart biçim (2. mertebe): **y'' + P(x)y' + Q(x)y = R(x)**.
- **Varlık-teklik**: P, Q, R bir I aralığında sürekliyse ve x₀ ∈ I ise y(x₀) = y₀, y'(x₀) = y₁ BDP'nin I üzerinde **tek** çözümü vardır.

## 2. Süperpozisyon ilkesi

y₁ ve y₂ **homojen** denklemin çözümleriyse **c₁y₁ + c₂y₂** de çözümdür.
(Homojen olmayan denklemlerde ve doğrusal olmayan denklemlerde geçerli değildir.)

## 3. Doğrusal bağımsızlık ve Wronskiyen

y₁, …, yₙ fonksiyonları bir aralıkta, c₁y₁ + … + cₙyₙ ≡ 0 ancak tüm cᵢ = 0 iken sağlanıyorsa **doğrusal bağımsızdır**.

**Wronskiyen**:

W(y₁, y₂) = | y₁  y₂ ; y₁'  y₂' | = y₁y₂' − y₂y₁'. {{neden: -}}

(n fonksiyon için n × n determinant: satırlar 0, 1, …, n − 1. türevler.)

**Teorem**: y₁, …, yₙ aynı doğrusal homojen denklemin çözümleriyse:
- I'nın bir noktasında W ≠ 0 ⇔ I'nın her noktasında W ≠ 0 ⇔ çözümler doğrusal bağımsız.
- W ≡ 0 ⇔ doğrusal bağımlı.

| Fonksiyonlar | Wronskiyen | Sonuç |
|---|---|---|
| eˣ, e⁻ˣ | −2 | bağımsız |
| sin x, cos x | −1 | bağımsız |
| eˣ, xeˣ | e²ˣ | bağımsız |
| e²ˣ, e³ˣ | e⁵ˣ | bağımsız |
| 1, x, x² | 2 | bağımsız |
| 1 + x, 1 − x, x | 0 | bağımlı: (1 + x) − (1 − x) − 2x = 0 |

> ⚠️ Çözüm olmayan keyfi fonksiyonlar için W ≡ 0 her zaman bağımlılık anlamına gelmez (x² ve x|x| örneği); teorem **çözümler** için geçerlidir.

**Abel formülü**: y'' + P(x)y' + Q(x)y = 0'ın iki çözümünün Wronskiyeni **W = C e^{−∫P dx}**. (W'nin ya hep sıfır ya hiç sıfır
olmadığını açıklar.)

## 4. Temel çözüm kümesi ve genel çözüm

n. mertebe homojen denklemin n doğrusal bağımsız çözümü **temel çözüm kümesidir**; genel çözüm
**y_h = c₁y₁ + … + cₙyₙ**.

**Homojen olmayan**: **y = y_h + y_p** (y_p herhangi bir özel çözüm).

**Örnek**: y'' − y = 0'ın çözümleri eˣ, e⁻ˣ (W = −2 ≠ 0) ⇒ y = c₁eˣ + c₂e⁻ˣ. BDP y(0) = 1, y'(0) = 3:
c₁ + c₂ = 1, c₁ − c₂ = 3 ⇒ c₁ = 2, c₂ = −1 ⇒ **y = 2eˣ − e⁻ˣ**. {{neden:  ¦ Doğrusal bağımsız çözümlerin doğrusal bileşimini genel çözüm olarak yaz ¦ Başlangıç koşullarını çözüm ve türevinde yerine koy ¦ İki bilinmeyenli doğrusal denklem sistemini çöz ¦ Bulunan sabitleri genel çözümde yerine yaz}}

## 5. Mertebe düşürme (reduction of order)

y'' + P(x)y' + Q(x)y = 0'ın bir çözümü **y₁** biliniyorsa, **y₂ = u(x)y₁** aranır. Yerine koyunca u' için birinci mertebe denklem
çıkar; sonuç formülü:

**y₂ = y₁ ∫ e^{−∫P dx} / y₁² dx**. {{neden: -}}

**Örnek 1**: x²y'' − 3xy' + 4y = 0 (x > 0), y₁ = x². Standart: P = −3/x ⇒ e^{−∫P} = x³.
y₂ = x² ∫ x³/x⁴ dx = x² ∫ dx/x = **x² ln x**. {{neden:  ¦ Baş katsayıya bölerek P fonksiyonunu belirle ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülünde yerine koyup integrali al}}

**Örnek 2**: xy'' − (x + 1)y' + y = 0, y₁ = eˣ. P = −(x + 1)/x ⇒ e^{−∫P} = e^{x + ln x} = xeˣ.
y₂ = eˣ ∫ xeˣ/e²ˣ dx = eˣ ∫ xe⁻ˣ dx = eˣ(−(x + 1)e⁻ˣ) = −(x + 1) ⇒ **y₂ = x + 1** (işaret önemsiz). {{neden:  ¦ Denklemi x'e bölerek P fonksiyonunu belirle ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülünü uygulayıp kısmi integrasyonla çöz ¦ Homojen denklemde sabit çarpanı atarak sade yaz}}

**Örnek 3** (Legendre, n = 1): (1 − x²)y'' − 2xy' + 2y = 0, y₁ = x. P = −2x/(1 − x²) ⇒ e^{−∫P} = 1/(1 − x²).
y₂ = x ∫ dx/(x²(1 − x²)) = x[−1/x + (1/2)ln((1 + x)/(1 − x))] = **(x/2)ln((1 + x)/(1 − x)) − 1** (|x| < 1). {{neden: Baş katsayıya bölerek P fonksiyonunu belirle ¦ P'nin integralini alıp üstel ifadeyi sadeleştir ¦ Mertebe düşürme formülünde basit kesirlere ayırarak integrali al}}

**Örnek 4**: y'' − 4y' + 4y = 0, y₁ = e²ˣ. P = −4 ⇒ e^{4x}; y₂ = e²ˣ ∫ e⁴ˣ/e⁴ˣ dx = **xe²ˣ**. (Çakışık kök — 9. hafta.) {{neden:  ¦ Standart biçimdeki y' katsayısını P olarak oku ¦ P'nin integralini alıp üstel çarpanı yaz ¦ Mertebe düşürme formülünde yerine koyup integrali al}}

## 6. Diferansiyel operatör gösterimi

D = d/dx: y'' − 3y' + 2y = (D² − 3D + 2)y = (D − 1)(D − 2)y. Sabit katsayılı operatörler çarpanlarına ayrılabilir ve sıraları
değiştirilebilir (değişebilirlik). L[y] = 0 doğrusal operatör denklemidir: L[c₁y₁ + c₂y₂] = c₁L[y₁] + c₂L[y₂].

## Sınavda nasıl çıkar?

- Wronskiyen hesaplama, doğrusal bağımsızlık kararı.
- Verilen çözümlerden genel çözüm ve BDP.
- Mertebe düşürme formülüyle ikinci çözüm.
- Abel formülü; süperpozisyonun koşulları.
