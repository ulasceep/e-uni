# Temel Kavramlar ve Sınıflandırma

Bir fizik yasası, bir devre denklemi, bir nüfus modeli çoğu zaman bir niceliğin **değişim hızını** (türevini) niceliğin kendisine bağlar:
"soğuma hızı sıcaklık farkıyla orantılıdır", "kuvvet = kütle × ivme". Bu tür bağıntılar **diferansiyel denklemlerdir**. Mühendislik
derslerinin (devre teorisi, kontrol, akışkanlar, titreşim) dili budur. Bu hafta diferansiyel denklemleri sınıflandırmayı, bir
fonksiyonun çözüm olup olmadığını doğrulamayı, genel/özel/tekil çözüm kavramlarını, başlangıç değer problemini ve bir eğri ailesinin
diferansiyel denklemini elde etmeyi öğreneceğiz.

## 1. Tanım ve gösterim

**Diferansiyel denklem**: bilinmeyen bir fonksiyon ile türevlerini içeren denklem.

- y' = 2x, y'' + 4y = 0, dy/dx = y² , ∂²u/∂x² + ∂²u/∂y² = 0. {{neden: -}}
- Gösterim: y' = dy/dx, y'' = d²y/dx², y⁽ⁿ⁾; zamana göre türev için ẋ, ẍ de kullanılır.

## 2. Sınıflandırma

**Adi / kısmi**: Bilinmeyen fonksiyon tek değişkenliyse **adi** (ADD / ODE), birden çok değişkenliyse ve kısmi türev içeriyorsa
**kısmi** (KDD / PDE). Bu derste adi denklemleri inceliyoruz.

**Mertebe**: denklemde geçen **en yüksek türevin mertebesi**.

**Derece**: denklem türevler bakımından polinom biçimine getirildiğinde **en yüksek mertebeli türevin kuvveti**.

| Denklem | Mertebe | Derece |
|---|---|---|
| y' + xy = eˣ | 1 | 1 |
| (y'')³ + (y')⁵ + y = x | 2 | 3 |
| y''' − 2(y')⁴ = sin x | 3 | 1 |
| √(1 + (y')²) = y'' | 2 | 2 (kare alınınca 1 + (y')² = (y'')²) |
| y'' + sin(y') = 0 | 2 | tanımsız (türev bakımından polinom değil) |

**Doğrusal / doğrusal olmayan**: n. mertebe denklem

aₙ(x)y⁽ⁿ⁾ + … + a₁(x)y' + a₀(x)y = g(x) {{neden: -}}

biçimindeyse **doğrusaldır**: y ve türevleri **birinci kuvvette**, birbirleriyle çarpılmamış, katsayılar yalnızca x'e bağlı.
- Doğrusal: y'' + x²y' + (sin x)y = eˣ.
- Doğrusal değil: yy' = x (çarpım), y'' + sin y = 0 (sarkaç; sin y), (y')² = y (kare).
- g(x) = 0 ise **homojen** doğrusal denklem.

## 3. Çözüm kavramı

Bir I aralığında tanımlı φ(x) fonksiyonu, denklemde y yerine konulduğunda denklemi **özdeş olarak** sağlıyorsa çözümdür.

**Örnek**: y = C₁e²ˣ + C₂e⁻ˣ, y'' − y' − 2y = 0'ın çözümü mü?
y' = 2C₁e²ˣ − C₂e⁻ˣ, y'' = 4C₁e²ˣ + C₂e⁻ˣ ⇒ y'' − y' − 2y = (4 − 2 − 2)C₁e²ˣ + (1 + 1 − 2)C₂e⁻ˣ = 0 ✓. {{neden:  ¦ Verilen ifadenin birinci ve ikinci türevini al ¦ Türevleri denklemde yerine koyup benzer terimleri topla}}

- **Genel çözüm**: n. mertebe denklem için n keyfi sabit içeren çözüm ailesi.
- **Özel çözüm**: sabitlere belirli değerler verilerek elde edilen çözüm.
- **Tekil çözüm**: genel çözümden hiçbir sabit değeriyle elde edilemeyen çözüm.
  Örnek: (y')² = y'nin genel çözümü y = (x + C)²/4; ama **y = 0** da çözümdür ve bu aileden elde edilemez (tekil çözüm).
- **Açık (explicit) çözüm** y = φ(x); **kapalı (implicit) çözüm** G(x, y) = 0 (ör. x² + y² = C, x + yy' = 0'ın çözümüdür).

## 4. Başlangıç değer problemi (BDP)

n. mertebe denklem + n koşul aynı noktada: y(x₀) = y₀, y'(x₀) = y₁, …, y⁽ⁿ⁻¹⁾(x₀) = yₙ₋₁.

**Örnek**: y' = 2x, y(0) = 3 ⇒ y = x² + C, 3 = C ⇒ **y = x² + 3**. {{neden:  ¦ İki tarafın integralini al ve başlangıç koşulunu yerine koy ¦ Bulunan C değerini genel çözümde yerine yaz}}

**Örnek**: y'' + 9y = 0, y(0) = 1, y'(0) = 6. Genel çözüm y = C₁cos 3x + C₂sin 3x.
y(0) = C₁ = 1; y' = −3C₁sin 3x + 3C₂cos 3x ⇒ y'(0) = 3C₂ = 6 ⇒ C₂ = 2. **y = cos 3x + 2 sin 3x**. {{neden:  ¦  ¦ Genel çözümde ilk başlangıç koşulunu yerine koy ¦ İkinci koşulu kullanmak için genel çözümün türevini al ¦ Türev ifadesinde ikinci başlangıç koşulunu yerine koy ¦ Denklemden C₂ sabitini yalnız bırak ¦ Bulunan sabitleri genel çözümde yerine yaz}}

**Sınır değer problemi**: koşullar farklı noktalarda (y(0) = 0, y(π) = 0); çözüm olmayabilir veya sonsuz olabilir.

## 5. Eğri ailesinden diferansiyel denklem elde etme

n parametreli bir eğri ailesinden n kez türev alınıp parametreler yok edilir ⇒ **n. mertebe** denklem.

- y = Cx² ⇒ y' = 2Cx; C = y/x² ⇒ y' = 2y/x ⇒ **xy' = 2y**. {{neden:  ¦ x değişkenine göre türev al ¦ İlk denklemden C sabitini yalnız bırak ¦ C ifadesini türev denkleminde yerine koy ¦ Paydadan kurtulmak için iki tarafı x ile çarp}}
- x² + y² = C² (merkezi orijinde çemberler) ⇒ 2x + 2yy' = 0 ⇒ **x + yy' = 0**. {{neden:  ¦ Kapalı türev alarak C sabitini yok et ¦ Ortak çarpanı sadeleştir}}
- y = Ce^{x²} ⇒ y' = 2xCe^{x²} ⇒ **y' = 2xy**. {{neden:  ¦ Zincir kuralıyla x değişkenine göre türev al ¦ İlk denklemden yararlanarak üstel terim yerine y yaz}}
- y = C₁e²ˣ + C₂e⁻ˣ (2 parametre) ⇒ 2. mertebe: **y'' − y' − 2y = 0**. {{neden:  ¦ İki kez türev alıp sabitleri yok et}}
- y = x² + C/x ⇒ y' = 2x − C/x²; C = x(y − x²) ⇒ y' = 2x − (y − x²)/x ⇒ **xy' + y = 3x²**. {{neden:  ¦ x değişkenine göre türev al ¦ İlk denklemden C sabitini yalnız bırak ¦ C ifadesini türev denkleminde yerine koy ¦ İki tarafı x ile çarpıp benzer terimleri topla}}

## 6. Yön alanı (eğim alanı)

y' = f(x, y) denkleminde her (x, y) noktasında çözüm eğrisinin eğimi f(x, y)'dir. Kısa çizgilerle çizilen bu alan, çözümleri
denklem çözülmeden önce gösterir. **İzoklinler**: f(x, y) = k eğrileri (eğimin sabit olduğu yerler).
Örnek: y' = x + y için izoklin x + y = k doğrularıdır. {{neden: -}}

## Sınavda nasıl çıkar?

- Mertebe, derece, doğrusallık belirleme (tablo halinde birkaç denklem).
- Verilen fonksiyonun çözüm olduğunu gösterme; sabitleri BDP ile bulma.
- Eğri ailesinin diferansiyel denklemini elde etme.
- Genel, özel ve tekil çözüm ayrımı.
