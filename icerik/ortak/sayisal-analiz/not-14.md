# Adi Diferansiyel Denklemlerin Sayısal Çözümü

Mühendislikteki dinamik sistemlerin çoğu **adi diferansiyel denklemlerle (ADD)** modellenir: bir cismin soğuması,
devrede akım, tanktaki seviye, düşen bir cismin hızı, nüfus artışı. Analitik çözüm ancak özel durumlarda bulunabilir.
Bu son haftada **başlangıç değer problemlerini (BDP)** adım adım çözen yöntemleri göreceğiz: Euler, Heun, orta nokta,
dördüncü mertebe Runge–Kutta (RK4), denklem sistemleri ve çok adımlı yöntemlere giriş. Önceki haftalardaki Taylor serisi,
sayısal türev ve integral kavramları burada birleşir.

## 1. Başlangıç değer problemi

**dy/dx = f(x, y), y(x₀) = y₀** {{neden: -}}

Amaç, x₀'dan başlayarak h adımlarıyla y₁ ≈ y(x₁), y₂ ≈ y(x₂), … değerlerini bulmaktır. Tüm tek adımlı yöntemlerin genel
biçimi:

**yᵢ₊₁ = yᵢ + φ·h** {{neden: Bir sonraki değeri eğim φ ve adım h ile ilerlet}}

Burada φ, aralık boyunca **eğimin tahminidir**. Yöntemler bu eğimin nasıl tahmin edildiğine göre ayrılır.

## 2. Euler yöntemi

En basit seçim, aralığın başındaki eğimi kullanmaktır:

**yᵢ₊₁ = yᵢ + f(xᵢ, yᵢ)·h** {{neden: Genel şemada eğim yerine başlangıç noktasındaki türevi koy}}

Geometrik olarak, her adımda başlangıç noktasındaki teğet doğrusu boyunca ilerlenir.

### Çözümlü örnek

dy/dx = −2x³ + 12x² − 20x + 8,5, y(0) = 1, h = 0,5. Analitik çözüm y = −0,5x⁴ + 4x³ − 10x² + 8,5x + 1. {{neden:  ¦ Türevin integralini alıp başlangıç koşuluyla sabiti belirle}}

| x | Euler | Gerçek | Yüzde hata |
|---|---|---|---|
| 0 | 1 | 1 | 0 |
| 0,5 | 1 + 8,5·0,5 = 5,25 | 3,21875 | 63,1 |
| 1,0 | 5,25 + 1,25·0,5 = 5,875 | 3,00000 | 95,8 |
| 1,5 | 5,875 − 1,5·0,5 = 5,125 | 2,21875 | 131,0 |
| 2,0 | 5,125 − 1,25·0,5 = 4,5 | 2,00000 | 125,0 |

f(0) = 8,5; f(0,5) = −0,25 + 3 − 10 + 8,5 = 1,25; f(1) = −2 + 12 − 20 + 8,5 = −1,5; f(1,5) = −6,75 + 27 − 30 + 8,5 = −1,25. {{neden: Başlangıç noktasında türev fonksiyonunu değerlendir ¦ İkinci adım noktasındaki eğimi türev fonksiyonunda değerlendir ¦ Üçüncü adım noktasındaki eğimi türev fonksiyonunda değerlendir ¦ Dördüncü adım noktasındaki eğimi türev fonksiyonunda değerlendir}}

Eğri hızlı değiştiği için h = 0,5 çok büyüktür; hata birikir.

### Euler'in hata analizi

Taylor açılımı: y(xᵢ₊₁) = y(xᵢ) + y′(xᵢ)h + (y″(ξ)/2)h². Euler ilk iki terimi kullanır, dolayısıyla:

- **Yerel kesme hatası** (bir adımda yapılan): Eₐ = (y″/2)h² ⇒ **O(h²)** {{neden: Taylor açılımında ikinci derece terimden yerel hatayı yaz ¦ Hatanın adım büyüklüğünün karesiyle orantılı olduğunu göster}}
- **Global (birikimli) hata**: 1/h kadar adım yapıldığından **O(h)**

Euler bu yüzden **birinci mertebe** bir yöntemdir: h yarıya inince global hata yaklaşık yarıya iner.

**Doğrulama.** dy/dx = y, y(0) = 1 için y(1) = e = 2,718282:

| h | Euler | Hata |
|---|---|---|
| 0,1 | 2,593742 | 0,124540 |
| 0,05 | 2,653298 | 0,064984 |

Hata oranı 1,92 ≈ 2: birinci mertebe doğrulanır.

### Kararlılık

dy/dx = −λy (λ > 0) denkleminin gerçek çözümü sönümlenir. Euler ile yᵢ₊₁ = (1 − λh)yᵢ olur. Sayısal çözümün de
sönümlenmesi için |1 − λh| < 1, yani **h < 2/λ** gerekir. {{neden:  ¦ Euler formülünde f yerine −λy yazıp yᵢ parantezine al}}

λ = 2 için (dy/dx = −2y, y(0) = 1):

- h = 0,5: çarpan 0 ⇒ 1, 0, 0, … (kararlı ama kaba) {{neden: Verilen h değerini kararlılık çarpanında yerine koy ¦ Her adımda önceki değeri çarpanla çarparak diziyi oluştur}}
- h = 1: çarpan −1 ⇒ 1, −1, 1, −1 (salınım, sönmez) {{neden: Verilen h değerini kararlılık çarpanında yerine koy ¦ Çarpanla ardışık çarparak işaret değiştiren diziyi oluştur}}
- h = 1,2: çarpan −1,4 ⇒ 1, −1,4, 1,96, −2,744 (**patlar**) {{neden: Verilen h değerini kararlılık çarpanında yerine koy ¦ Mutlak değeri birden büyük çarpanla dizinin büyüdüğünü göster}}

Hızlı sönümlenen bileşenler içeren (**katı / stiff**) sistemlerde açık yöntemler çok küçük adım ister; bu durumda kapalı
(implicit) yöntemler kullanılır.

## 3. Heun yöntemi (tahmin–düzeltme)

Euler'in zayıflığı, aralık boyunca eğimin değişmesini hesaba katmamasıdır. Heun yöntemi başlangıç ve bitişteki
eğimlerin **ortalamasını** alır:

1. **Tahmin (predictor)**: y⁰ᵢ₊₁ = yᵢ + f(xᵢ, yᵢ)h {{neden: Euler adımıyla uç noktadaki y değerini ön tahmin et}}
2. **Düzeltme (corrector)**: yᵢ₊₁ = yᵢ + [f(xᵢ, yᵢ) + f(xᵢ₊₁, y⁰ᵢ₊₁)]/2 · h {{neden: Başlangıç ve tahmin edilen uç eğimlerin ortalamasıyla güncelle}}

Bu, 13. haftadaki **yamuk kuralının** diferansiyel denkleme uygulanmasıdır. Yerel hata O(h³), global hata **O(h²)**.

### Örnek

dy/dt = 4e^(0,8t) − 0,5y, y(0) = 2, h = 1. Gerçek y(1) = 6,194631. {{neden: -}}

- k₁ = f(0, 2) = 4 − 1 = 3 {{neden: Başlangıç koşulunu türev fonksiyonunda yerine koy}}
- Tahmin: y⁰ = 2 + 3·1 = 5
- k₂ = f(1, 5) = 4e^0,8 − 2,5 = 8,902164 − 2,5 = 6,402164 {{neden: Euler tahminiyle bulunan uç noktada eğimi değerlendir}}
- Düzeltme: y₁ = 2 + (3 + 6,402164)/2 = **6,701082** (hata %8,2) {{neden: İki eğimin ortalamasıyla düzeltilmiş y₁ değerini bul}}

Euler aynı adımda 5 (hata %19,3) verir. Düzeltme adımı tekrarlanarak (iteratif Heun) sonuç biraz daha iyileştirilebilir.

## 4. Orta nokta (geliştirilmiş poligon) yöntemi

Eğim aralığın **ortasında** tahmin edilir:

1. yᵢ₊₁/₂ = yᵢ + f(xᵢ, yᵢ)·h/2 {{neden: Yarım adım Euler ile orta noktadaki y değerini tahmin et}}
2. yᵢ₊₁ = yᵢ + f(xᵢ₊₁/₂, yᵢ₊₁/₂)·h {{neden: Orta noktadaki eğimi tam adım boyunca kullan}}

Bu, orta nokta integral kuralına karşılık gelir ve global hatası yine **O(h²)**'dir.

Polinom örneğinde (h = 0,5): Heun y(0,5) = 3,4375, orta nokta y(0,5) = 3,109375 verir (gerçek 3,21875). Euler'in 5,25'ine
göre ikisi de büyük gelişmedir.

## 5. Runge–Kutta yöntemleri

Heun ve orta nokta, **ikinci mertebe Runge–Kutta** ailesinin üyeleridir. Genel fikir: aralık içinde birkaç noktada eğim
hesaplayıp ağırlıklı ortalamasını almak; ağırlıklar Taylor serisinin belirli bir mertebeye kadar terimlerini eşleyecek
şekilde seçilir.

### İkinci mertebe RK ailesi

Genel ikinci mertebe biçim:

yᵢ₊₁ = yᵢ + (a₁k₁ + a₂k₂)h, k₁ = f(xᵢ, yᵢ), k₂ = f(xᵢ + p₁h, yᵢ + q₁₁k₁h) {{neden: İki eğimin ağırlıklı toplamıyla genel ikinci mertebe şemayı yaz}}

k₂ birinci mertebe Taylor ile açılıp y'nin ikinci mertebe Taylor açılımıyla karşılaştırılırsa üç koşul çıkar:

- a₁ + a₂ = 1 {{neden: Taylor açılımıyla eşleştirmeden ağırlık toplamı koşulunu yaz}}
- a₂p₁ = 1/2 {{neden: Taylor açılımında x türevi terimini eşleştir}}
- a₂q₁₁ = 1/2 {{neden: Taylor açılımında y türevi terimini eşleştir}}

Dört bilinmeyen, üç denklem olduğundan bir parametre serbesttir:

| Seçim | Yöntem |
|---|---|
| a₂ = 1/2 ⇒ a₁ = 1/2, p₁ = q₁₁ = 1 | Heun (tek düzeltmeli) |
| a₂ = 1 ⇒ a₁ = 0, p₁ = q₁₁ = 1/2 | Orta nokta |
| a₂ = 2/3 ⇒ a₁ = 1/3, p₁ = q₁₁ = 3/4 | Ralston (hata sınırını en küçük yapan seçim) |

Hepsi aynı mertebededir (global O(h²)); farkları hata sabitindedir.

### Klasik dördüncü mertebe Runge–Kutta (RK4)

- k₁ = f(xᵢ, yᵢ) {{neden: Aralığın başlangıç noktasındaki eğimi yaz}}
- k₂ = f(xᵢ + h/2, yᵢ + k₁h/2) {{neden: Başlangıç eğimiyle orta noktada ilk eğimi değerlendir}}
- k₃ = f(xᵢ + h/2, yᵢ + k₂h/2) {{neden: Güncellenmiş eğimle orta noktada ikinci eğimi değerlendir}}
- k₄ = f(xᵢ + h, yᵢ + k₃h) {{neden: Orta nokta eğimiyle uç noktadaki eğimi değerlendir}}

**yᵢ₊₁ = yᵢ + (h/6)(k₁ + 2k₂ + 2k₃ + k₄)** {{neden: Dört eğimin ağırlıklı ortalamasıyla sonraki adımı güncelle}}

Yerel hata O(h⁵), global hata **O(h⁴)**. Ağırlıklar (1, 2, 2, 1)/6, Simpson 1/3 kuralının (1, 4, 1)/6 ağırlıklarına
karşılık gelir (orta nokta iki kez tahmin edilir).

### Örnek 1

dy/dt = 4e^(0,8t) − 0,5y, y(0) = 2, h = 1: {{neden: -}}

- k₁ = f(0, 2) = 3 {{neden: Başlangıç koşulunu türev denkleminde yerine koy}}
- k₂ = f(0,5; 2 + 1,5) = 4e^0,4 − 0,5·3,5 = 5,967299 − 1,75 = 4,217299 {{neden: k₁ ile orta noktaya ilerleyip eğimi değerlendir}}
- k₃ = f(0,5; 2 + 2,108649) = 5,967299 − 0,5·4,108649 = 3,912974 {{neden: k₂ ile orta noktayı güncelleyip eğimi değerlendir}}
- k₄ = f(1; 2 + 3,912974) = 8,902164 − 0,5·5,912974 = 5,945677 {{neden: k₃ ile uç noktaya ilerleyip eğimi değerlendir}}
- y₁ = 2 + (1/6)(3 + 8,434598 + 7,825948 + 5,945677) = **6,201037** {{neden: RK4 ağırlıklı ortalama formülünde eğimleri yerine koy}}

Gerçek 6,194631; hata yalnızca %0,10. Tek adımda ve h = 1 gibi büyük bir adımla.

### Örnek 2

dy/dx = y, y(0) = 1, h = 0,1: {{neden: -}}

- k₁ = 1; k₂ = 1 + 0,05 = 1,05; k₃ = 1 + 0,0525 = 1,0525; k₄ = 1 + 0,10525 = 1,10525 {{neden: Başlangıç değerini türev denkleminde yerine koy ¦ k₁ ile yarım adım ilerleyip eğimi yaz ¦ k₂ ile yarım adım ilerleyip eğimi yaz ¦ k₃ ile tam adım ilerleyip eğimi yaz}}
- y₁ = 1 + (0,1/6)(1 + 2,1 + 2,105 + 1,10525) = **1,1051708** {{neden: RK4 formülünde dört eğimin ağırlıklı ortalamasını al}}

Gerçek e^0,1 = 1,1051709. Euler 1,1 ve Heun 1,105 vermiştir.

### Yöntemlerin karşılaştırması

dy/dx = y, y(0) = 1, y(1) = e = 2,718282: {{neden: -}}

| Yöntem | Mertebe | h = 0,1 hata | h = 0,05 hata | Adım başına f hesabı |
|---|---|---|---|---|
| Euler | 1 | 1,2×10⁻¹ | 6,5×10⁻² | 1 |
| Heun | 2 | 4,2×10⁻³ | 1,1×10⁻³ | 2 |
| RK4 | 4 | 2,1×10⁻⁶ | 1,4×10⁻⁷ | 4 |

h yarıya inince Euler hatası 2, Heun 4, RK4 yaklaşık 16 kat azalır. Aynı doğruluk için RK4 çok daha az toplam hesap gerektirir.

## 6. Denklem sistemleri ve yüksek mertebeli denklemler

Birden fazla bağımlı değişken varsa her denkleme aynı yöntem **eşzamanlı** uygulanır:

dy₁/dx = f₁(x, y₁, y₂), dy₂/dx = f₂(x, y₁, y₂) {{neden: -}}

RK4'te önce tüm denklemler için k₁'ler, sonra hepsi için k₂'ler… hesaplanır; çünkü her k, tüm değişkenlerin ara
değerlerine bağlıdır.

**Yüksek mertebeli denklem → birinci mertebe sistem.** n. mertebe denklem, n birinci mertebe denkleme dönüştürülür.
Örneğin y″ + y = 0, y(0) = 0, y′(0) = 1 (çözüm sin x):

y₁ = y, y₂ = y′ ⇒ y₁′ = y₂, y₂′ = −y₁; y₁(0) = 0, y₂(0) = 1. {{neden: Yüksek mertebeli denklemi indirgemek için durum değişkenlerini tanımla ¦ Değişken dönüşümünü kullanarak birinci mertebe sistemi yaz ¦ Başlangıç koşullarını yeni değişkenler cinsinden yaz}}

Euler, h = 0,1:

| x | y₁ | y₂ |
|---|---|---|
| 0 | 0 | 1 |
| 0,1 | 0 + 0,1·1 = 0,1 | 1 + 0,1·(−0) = 1 |
| 0,2 | 0,1 + 0,1·1 = 0,2 | 1 − 0,1·0,1 = 0,99 |

Gerçek sin 0,2 = 0,198669, cos 0,2 = 0,980067. Heun ile tek adımda y₁(0,1) = 0,1, y₂(0,1) = 0,995 bulunur
(gerçek 0,099833 ve 0,995004).

## 7. Uygulama: Newton soğuma yasası

dT/dt = −0,1(T − 20), T(0) = 90 °C, t dakika. Analitik T = 20 + 70e^(−0,1t); T(1) = 83,338619. {{neden:  ¦ Değişkenlere ayırıp integral alarak analitik çözümü yaz ¦ Analitik çözümde t yerine birim zamanı koy}}

| Yöntem | T(1), h = 1 |
|---|---|
| Euler | 90 − 7 = 83,0 |
| Heun | 90 + (−7 − 6,3)/2 = 83,35 |
| RK4 | 83,338625 |

RK4 ile k'ler: −7; −6,65; −6,6675; −6,33325.

Büyük adım (h = 5) ile Euler: T(5) = 90 − 35 = 55, T(10) = 37,5; gerçek T(10) = 45,75. Adım h = 2/0,1 = 20'yi aşarsa
Euler çözümü kararsız olur. {{neden: Euler formülünü iki kez ardışık uygula ¦ }}

### Doğrusal olmayan örnek: düşen cisim

Hava direnci hızın karesiyle orantılıysa dv/dt = g − (c/m)v². g = 9,81 m/s², c = 0,25 kg/m, m = 68,1 kg, v(0) = 0.
Analitik çözüm v = √(gm/c)·tanh(√(gc/m)·t). Euler, h = 2 s: {{neden: -}}

| t (s) | Euler | Gerçek |
|---|---|---|
| 0 | 0 | 0 |
| 2 | 0 + 9,81·2 = 19,62 | 18,73 |
| 4 | 19,62 + (9,81 − 0,003671·19,62²)·2 = 36,41 | 33,11 |
| 6 | 46,30 | 42,08 |

Euler, eğimin aralık boyunca azaldığını görmediği için hızı sürekli fazla tahmin eder. Doğrusal olmayan denklemlerde de
yöntemlerin uygulanışı aynıdır; yalnızca f(x, y) daha karmaşıktır.

## 8. Adım büyüklüğünün seçimi

- Doğruluk: global hata ≈ C·hᵖ; istenen doğruluk ve yöntem mertebesi p'den h tahmin edilir.
- Kararlılık: açık yöntemlerde h, sistemin en hızlı sönümlenen bileşeniyle sınırlıdır (Euler için h < 2/λ).
- Pratik kontrol: hesap h ve h/2 ile tekrarlanır; sonuçlar farkı tolerans içindeyse kabul edilir. Bu, 12. haftadaki
  Richardson fikrinin ADD'ye uygulanmasıdır: p. mertebe yöntemde y(h/2)'nin hatası ≈ [y(h/2) − y(h)]/(2ᵖ − 1).

## 9. Çok adımlı yöntemlere giriş

Tek adımlı yöntemler yalnızca yᵢ'yi kullanır ve ara noktalarda f'yi yeniden hesaplar. **Çok adımlı** yöntemler önceki
adımlarda zaten hesaplanmış f değerlerini kullanarak her adımda yalnızca bir yeni f hesabı yapar.

**İki adımlı Adams–Bashforth (açık)**:

**yᵢ₊₁ = yᵢ + (h/2)[3f(xᵢ, yᵢ) − f(xᵢ₋₁, yᵢ₋₁)]** {{neden: Son iki adımın eğimleriyle doğrusal ekstrapolasyon uygula}}

Global hata O(h²). Başlamak için y₁ başka bir yöntemle (genellikle RK4) bulunmalıdır; yöntem **kendi kendine
başlayamaz**.

Örnek: dy/dx = y, h = 0,1, y₀ = 1, y₁ = e^0,1 = 1,105171 (RK4'ten):

y₂ = 1,105171 + 0,05(3·1,105171 − 1) = **1,220947** (gerçek 1,221403). {{neden: İki adımlı Adams-Bashforth formülünde önceki değerleri yerine koy}}

**Adams–Moulton** gibi kapalı formüller yᵢ₊₁'i her iki tarafta içerir; açık formülle tahmin, kapalı formülle düzeltme
yapılan **tahmin–düzeltme** çiftleri (örneğin Adams–Bashforth–Moulton) pratikte yaygındır. Değişken adımlı yöntemler
(Runge–Kutta–Fehlberg gibi gömülü çiftler) hatayı her adımda tahmin edip h'yi otomatik ayarlar.

## Özet

- BDP: dy/dx = f(x, y), y(x₀) = y₀; tüm tek adımlı yöntemler yᵢ₊₁ = yᵢ + φh biçimindedir. {{neden: -}}
- Euler: φ = f(xᵢ, yᵢ); yerel O(h²), global O(h); kararlılık için h < 2/λ. {{neden: -}}
- Heun: başlangıç ve tahmin edilen bitiş eğimlerinin ortalaması; orta nokta: aralık ortasındaki eğim; ikisi de O(h²).
- RK4: (h/6)(k₁ + 2k₂ + 2k₃ + k₄); global O(h⁴); en yaygın genel amaçlı yöntem.
- Sistemlerde k'ler tüm denklemler için eşzamanlı hesaplanır; n. mertebe denklem n birinci mertebe denkleme dönüştürülür.
- Çok adımlı yöntemler önceki f değerlerini yeniden kullanır ama başlatıcı yöntem gerektirir.

## Sınavda nasıl çıkar?

- Euler, Heun ya da RK4 ile bir ya da iki adım hesap, gerçek çözümle yüzde hata.
- Yerel ve global hata mertebelerini açıklama; h yarıya inince hatanın değişimi.
- İkinci mertebe denklemi sisteme dönüştürüp Euler ile çözme.
- Euler kararlılık sınırı (h < 2/λ) ve katı sistemler üzerine yorum.
