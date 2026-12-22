# Doğrusal Olmayan Denklemler II: Açık Yöntemler

Kapalı yöntemler güvenlidir ama yavaştır ve kök çevresinde işaret değiştiren bir aralık ister. **Açık yöntemler** ise
tek bir başlangıç tahmininden (ya da aralık oluşturmak zorunda olmayan iki tahminden) yola çıkar ve bir formülle yeni
tahmin üretir. Kök yakınında genellikle **çok daha hızlı** yakınsarlar, ancak yakınsama garantileri yoktur: kötü bir
başlangıç noktası ıraksamaya, salınıma ya da başka bir köke gitmeye yol açabilir. Bu hafta sabit nokta iterasyonu,
Newton-Raphson, sekant yöntemi ve katlı kökler konularını işleyeceğiz.

## 1. Sabit nokta iterasyonu

f(x) = 0 denklemi cebirsel olarak **x = g(x)** biçimine getirilir. Bu denklemi sağlayan x'e g'nin **sabit noktası**
denir ve f'nin köküdür. İterasyon:

**xᵢ₊₁ = g(xᵢ)** {{neden: Bir önceki tahmini g fonksiyonuna verip güncelle}}

Aynı denklem birçok farklı g ile yazılabilir. Örneğin x³ − x − 2 = 0:

- x = x³ − 2 ⇒ g₁(x) = x³ − 2 {{neden: Denklemden bir x terimini solda yalnız bırak ¦ Sağ tarafı ilk iterasyon fonksiyonu g₁ olarak tanımla}}
- x = (x + 2)^(1/3) ⇒ g₂(x) = ∛(x + 2) {{neden: Küp terimini yalnız bırakıp her iki tarafın küpkökünü al ¦ Sağ tarafı ikinci iterasyon fonksiyonu g₂ olarak tanımla}}
- x = 2/(x² − 1) ⇒ g₃(x) = 2/(x² − 1) {{neden: Ortak x parantezine alıp çarpanı paydaya geçir ¦ Sağ tarafı üçüncü iterasyon fonksiyonu g₃ olarak tanımla}}

Bunların hepsi aynı köke sahiptir, ama yakınsama davranışları çok farklıdır.

### Çözümlü örnek: e^(−x) = x

g(x) = e^(−x), x₀ = 0. Gerçek kök 0,5671433.

| i | xᵢ | εₐ (%) | εₜ (%) |
|---|---|---|---|
| 1 | 1,000000 | 100 | 76,3 |
| 2 | 0,367879 | 171,8 | 35,1 |
| 3 | 0,692201 | 46,9 | 22,1 |
| 4 | 0,500474 | 38,3 | 11,8 |
| 5 | 0,606244 | 17,4 | 6,89 |
| 6 | 0,545396 | 11,2 | 3,83 |
| 7 | 0,579612 | 5,90 | 2,20 |
| 8 | 0,560115 | 3,48 | 1,24 |
| 9 | 0,571143 | 1,93 | 0,705 |
| 10 | 0,564879 | 1,11 | 0,399 |

İki gözlem: (1) Tahminler kökün iki yanında **salınarak** yaklaşıyor. (2) Her adımda gerçek hata yaklaşık **0,57 ile**
çarpılıyor (ör. 0,705/1,24 ≈ 0,57). Bu sabit oran **doğrusal yakınsamanın** işaretidir.

### Yakınsama koşulu

Kök r ise r = g(r) ve xᵢ₊₁ = g(xᵢ). Çıkararak ve ortalama değer teoremini kullanarak:

xᵢ₊₁ − r = g(xᵢ) − g(r) = g′(ξ)(xᵢ − r) ⇒ **Eᵢ₊₁ = g′(ξ)·Eᵢ** {{neden: Ortalama değer teoremini g fonksiyonuna uygula ¦ Kökten sapmaları hata terimi E biçiminde yaz}}

Buradan:

- **|g′(x)| < 1** (kök çevresinde) ise hata her adımda küçülür, iterasyon **yakınsar**.
- |g′(x)| > 1 ise hata büyür, iterasyon **ıraksar**.
- 0 < g′ < 1 ise yaklaşım **tek yönlü (monoton)**, −1 < g′ < 0 ise **salınımlı**dır.
- |g′(r)| ne kadar küçükse yakınsama o kadar hızlıdır.

e^(−x) örneğinde g′(x) = −e^(−x), g′(0,567) = −0,567: negatif olduğundan salınım, |g′| ≈ 0,57 olduğundan her adımda hata
yaklaşık 0,57 ile çarpılır. Tablo bu öngörüyle birebir uyuşmaktadır.

x³ − x − 2 için kök r ≈ 1,5214'te:

- g₁′(x) = 3x² ⇒ g₁′(1,52) ≈ 6,94 > 1: **ıraksar**. x₀ = 1,5'ten: 1,375; 0,5996; −1,7844; −7,6819… {{neden: Yakınsama testi için g₁ fonksiyonunun türevini al ¦ Türevin mutlak değeri birden büyük olduğu için ıraksar ¦ Başlangıç değerinden g₁ iterasyonlarını sırayla uygula}}
- g₂′(x) = (1/3)(x + 2)^(−2/3) ⇒ g₂′(1,52) ≈ 0,144 < 1: **hızlı yakınsar**. x₀ = 1,5'ten: 1,518294; 1,520935; 1,521316; {{neden: Yakınsama testi için g₂ fonksiyonunun türevini al ¦ Türevin mutlak değeri birden küçük olduğu için yakınsar ¦ Başlangıç değerinden g₂ iterasyonlarını sırayla uygula}}
  1,521370; 1,521378.

Grafik yorumu: y = x doğrusu ile y = g(x) eğrisinin kesişimi aranır. Örümcek ağı (cobweb) diyagramında eğri y = x'ten
daha yatıksa (|eğim| < 1) adımlar kesişime doğru sarmal ya da merdiven şeklinde yaklaşır.

## 2. Newton-Raphson yöntemi

En yaygın kullanılan kök bulma yöntemidir. xᵢ noktasında fonksiyona **teğet** çizilir ve teğetin x eksenini kestiği
nokta yeni tahmin olur. Teğetin eğimi:

f′(xᵢ) = (f(xᵢ) − 0)/(xᵢ − xᵢ₊₁) ⇒ **xᵢ₊₁ = xᵢ − f(xᵢ)/f′(xᵢ)** {{neden: Teğet doğrusunun eğimini f′(xᵢ) ile eşleştir ¦ Eğim eşitliğinden yeni tahmin xᵢ₊₁ değerini çek}}

Aynı formül Taylor serisinden de çıkar: f(xᵢ₊₁) ≈ f(xᵢ) + f′(xᵢ)(xᵢ₊₁ − xᵢ) = 0. {{neden: Birinci derece Taylor yaklaşımını sıfıra eşitle}}

### Çözümlü örnek: e^(−x) − x = 0, x₀ = 0

f′(x) = −e^(−x) − 1. {{neden: Newton-Raphson adımı için f fonksiyonunun türevini al}}

| i | xᵢ | f(xᵢ) | f′(xᵢ) | xᵢ₊₁ | εₜ (%) |
|---|---|---|---|---|---|
| 0 | 0 | 1 | −2 | 0,5 | 11,8 |
| 1 | 0,5 | 0,106531 | −1,606531 | 0,566311 | 0,147 |
| 2 | 0,566311 | 0,001305 | −1,567616 | 0,567143 | 2,2×10⁻⁵ |
| 3 | 0,567143 | 2×10⁻⁷ | −1,567143 | 0,567143 | 4,9×10⁻¹³ |

Gerçek hatanın üsleri dikkat çekicidir: %11,8 → %0,147 → %2,2×10⁻⁵ → %4,9×10⁻¹³. Her adımda doğru basamak sayısı yaklaşık
**iki katına** çıkıyor. Sabit nokta iterasyonu 10 adımda ancak %0,4 hataya inebilmişti.

### Karesel yakınsama

Taylor serisi ikinci mertebe terimle yazılıp kök r'de değerlendirilirse:

**Eᵢ₊₁ ≈ −[f″(r)/(2f′(r))]·Eᵢ²** {{neden: Taylor açılımıyla Newton-Raphson hata ilişkisini yaz}}

Hata bir önceki hatanın **karesiyle** orantılıdır: Newton-Raphson **karesel (ikinci mertebe)** yakınsar. Örnekte
f″(r)/(2f′(r)) = e^(−r)/(2(−e^(−r) − 1)) ≈ 0,567/(2·(−1,567)) ≈ −0,181; E₁ = 0,0671 ⇒ E₂ ≈ 0,181·0,0671² ≈ 0,00082,
gerçekte E₂ = 0,000832. Uyum mükemmeldir. {{neden: Kök değerinde birinci ve ikinci türev oranını değerlendir ¦  ¦ Karesel yakınsama formülüyle sonraki hatayı kestir}}

### Karekök algoritması

f(x) = x² − a için Newton formülü: xᵢ₊₁ = xᵢ − (xᵢ² − a)/(2xᵢ) = **(xᵢ + a/xᵢ)/2**. Bu, Babil yöntemi olarak bilinen
eski karekök algoritmasıdır. √5 için x₀ = 2: 2,25 → 2,236111 → 2,2360680 (gerçek 2,2360680). Üç adımda 8 basamak. {{neden: Newton formülünde f ve f′ yerine koyup sadeleştir}}

### Newton-Raphson'un tuzakları

1. **f′(xᵢ) ≈ 0**: Teğet neredeyse yataydır, yeni tahmin çok uzağa fırlar. f(x) = x¹⁰ − 1, x₀ = 0,5 için f′(0,5) = 0,0195
   ve x₁ = 51,65 olur. Sonraki adımlar her seferinde yalnızca %10 kadar geri gelir (46,49; 41,84; 37,65…); köke ulaşmak
   onlarca iterasyon sürer.
2. **Salınım (döngü)**: f(x) = x³ − 2x + 2, x₀ = 0 için x₁ = 1, x₂ = 0, x₃ = 1… Yöntem iki nokta arasında sonsuza dek döner.
3. **Iraksama**: f(x) = arctan x, x₀ = 1,5: −1,694 → 2,321 → −5,114… Başlangıç kökten yeterince uzaksa tahminler giderek
   uzaklaşır.
4. **Başka köke atlama**: Yerel minimum ya da maksimum yakınındaki bir başlangıç, tahmini uzak bir köke gönderebilir.
5. **Türev gereksinimi**: f′'nin analitik ifadesi her zaman kolay elde edilemez.

Bu yüzden iyi bir Newton programı: iterasyon sınırı koyar, f′ = 0 durumunu kontrol eder, mümkünse grafikle iyi bir
başlangıç noktası seçer ya da birkaç ikiye bölme adımıyla başlar (hibrit yöntem).

## 3. Sekant yöntemi

Türev bulmak zor ya da pahalıysa f′(xᵢ), son iki noktadan geçen **kirişin eğimiyle** yaklaşık hesaplanır:

f′(xᵢ) ≈ [f(xᵢ₋₁) − f(xᵢ)]/(xᵢ₋₁ − xᵢ) {{neden: Türevi geri sonlu fark yaklaşımıyla değiştir}}

Newton formülüne konursa:

**xᵢ₊₁ = xᵢ − f(xᵢ)(xᵢ₋₁ − xᵢ)/(f(xᵢ₋₁) − f(xᵢ))** {{neden: Türev yaklaşımını Newton-Raphson formülünde yerine koy}}

Formül regula falsiyle aynı görünür, ama önemli bir fark vardır: sekant yönteminde iki noktanın **kökü hapsetmesi
gerekmez** ve her adımda **en eski nokta atılır** (işaret kontrolü yoktur). Bu yüzden genellikle daha hızlıdır, ancak
ıraksayabilir.

### Çözümlü örnek: e^(−x) − x = 0, x₋₁ = 0, x₀ = 1

| i | xᵢ₋₁ | xᵢ | f(xᵢ₋₁) | f(xᵢ) | xᵢ₊₁ | εₜ (%) |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | −0,632121 | 0,612700 | 8,03 |
| 2 | 1 | 0,612700 | −0,632121 | −0,070814 | 0,563838 | 0,583 |
| 3 | 0,612700 | 0,563838 | −0,070814 | 0,005182 | 0,567170 | 0,00477 |
| 4 | 0,563838 | 0,567170 | 0,005182 | −0,000042 | 0,567143 | 2,9×10⁻⁶ |

İkinci adımda iki noktanın (1 ve 0,6127) fonksiyon değerleri aynı işaretlidir; regula falsi bunu yapamazdı. Sekant
yönteminin yakınsama mertebesi **altın oran ≈ 1,618**'dir (**süperdoğrusal**): Newton'dan biraz yavaş, ama her adımda
yalnızca **bir** yeni fonksiyon değeri gerektirir (Newton f ve f′ için iki değer ister). Fonksiyon hesabı pahalıysa
sekant toplamda daha ucuz olabilir.

### Değiştirilmiş sekant yöntemi

İki başlangıç noktası yerine, küçük bir bağıl pertürbasyon δ ile türev yaklaşık alınır:

**xᵢ₊₁ = xᵢ − δxᵢ·f(xᵢ)/[f(xᵢ + δxᵢ) − f(xᵢ)]** {{neden: Küçük δxᵢ pertürbasyonuyla ileri fark türevini yerine koy}}

e^(−x) − x için x₀ = 1, δ = 0,01: 0,537263 → 0,567010 → 0,567143. δ çok büyükse türev yaklaşımı kötüleşir, çok küçükse
yakın sayıların çıkarılmasından yuvarlama hatası büyür.

## 4. Yakınsama mertebesi

Bir yöntemin **yakınsama mertebesi p** ve **asimptotik hata sabiti C**:

**|Eᵢ₊₁| ≈ C·|Eᵢ|ᵖ** {{neden: Yakınsama mertebesi p için asimptotik hata ilişkisini yaz}}

| Yöntem | Mertebe p | Not |
|---|---|---|
| İkiye bölme | 1 (C = 1/2) | Aralık yarılanır |
| Regula falsi | 1 (genelde) | Bir uç takılırsa |
| Sabit nokta | 1 (C = \|g′(r)\|) | g′(r) = 0 ise daha yüksek |
| Sekant | ≈ 1,618 | Süperdoğrusal |
| Newton-Raphson | 2 | Basit kökte |

Doğrusal yakınsamada her adım sabit sayıda doğru basamak ekler; karesel yakınsamada doğru basamak sayısı her adımda
yaklaşık **ikiye katlanır**.

## 5. Katlı kökler

f(x) = (x − 1)²(x − 3) fonksiyonunun x = 1'de **çift katlı** kökü vardır: burada hem f hem f′ sıfırdır. Sonuçları:

1. Fonksiyon işaret değiştirmediğinden kapalı yöntemler kullanılamaz.
2. Kök yakınında f′ → 0 olduğundan Newton ve sekantta sıfıra bölme tehlikesi doğar (f de sıfıra gittiği için pratikte
   önce f'nin sıfır olup olmadığı kontrol edilir).
3. Newton-Raphson **yalnızca doğrusal** yakınsar. x₀ = 0'dan: 0,428571; 0,685714; 0,832865; 0,913330; 0,955783… Hata her
   adımda kabaca yarıya iner (m katlı kökte oran (m − 1)/m).

**Değiştirilmiş Newton yöntemleri**:

- Kökün katlılığı m biliniyorsa: **xᵢ₊₁ = xᵢ − m·f(xᵢ)/f′(xᵢ)**. Örnekte m = 2 ile x₀ = 0'dan: 0,857143; 0,995392; {{neden: Karesel yakınsamayı korumak için adımı katlılık m ile çarp ¦ Değiştirilmiş Newton formülünü başlangıç noktasından uygula}}
  0,999995. Karesel yakınsama geri gelir.
- m bilinmiyorsa u(x) = f(x)/f′(x) fonksiyonu tanımlanır; u'nun tüm kökleri basittir ve f ile aynıdır. Newton u'ya
  uygulanırsa:
  **xᵢ₊₁ = xᵢ − f(xᵢ)f′(xᵢ)/([f′(xᵢ)]² − f(xᵢ)f″(xᵢ))** {{neden: Newton-Raphson yöntemini f/f′ oranına uygula}}

## 6. Yöntemlerin karşılaştırılması

| | İkiye bölme | Regula falsi | Sabit nokta | Newton | Sekant |
|---|---|---|---|---|---|
| Başlangıç | Aralık | Aralık | 1 nokta | 1 nokta | 2 nokta |
| Yakınsama garantisi | Var | Var | \|g′\| < 1 ise | Yok | Yok |
| Mertebe | 1 | 1 | 1 | 2 | 1,618 |
| Türev | Gerekmez | Gerekmez | Gerekmez | Gerekir | Gerekmez |
| Adım başı f hesabı | 1 | 1 | 1 (g) | 2 (f, f′) | 1 |

Pratik yazılımlar (ör. Brent yöntemi) bu yöntemleri birleştirir: kök bir aralıkta tutulur, mümkün olduğunda hızlı adım
(sekant ya da ters karesel interpolasyon) atılır, hızlı adım aralık dışına düşerse ikiye bölmeye dönülür.

## 7. Ek çözümlü örnek: x³ − x − 2 = 0, Newton-Raphson

x₀ = 1,5; f′(x) = 3x² − 1. {{neden:  ¦ Newton-Raphson adımı için polinomun türevini al}}

| i | xᵢ | f(xᵢ) | f′(xᵢ) | xᵢ₊₁ | εₐ (%) |
|---|---|---|---|---|---|
| 0 | 1,5 | −0,125 | 5,75 | 1,52173913 | 1,43 |
| 1 | 1,52173913 | 0,00213693 | 5,94706994 | 1,52137981 | 0,0236 |
| 2 | 1,52137981 | 5,9×10⁻⁷ | 5,94378954 | 1,52137971 | 6,5×10⁻⁶ |

Üç adımda 9 anlamlı basamak elde edilmiştir. Aynı kök için ikiye bölme 7 adımda ancak %0,5 düzeyine inebilmişti (3. hafta).

## 8. Mühendislik uygulaması: Colebrook denklemi

Borulardaki türbülanslı akışta Darcy sürtünme katsayısı f, Colebrook denklemiyle verilir:

1/√f = −2·log₁₀( (ε/D)/3,7 + 2,51/(Re·√f) ) {{neden: -}}

f her iki tarafta da göründüğü için kapalı çözüm yoktur. x = 1/√f değişkeni tanımlanırsa denklem doğrudan bir sabit
nokta biçimine dönüşür:

**x = g(x) = −2·log₁₀( (ε/D)/3,7 + 2,51x/Re )** {{neden: Sabit nokta iterasyonu için ters karekök yerine x yaz}}

Re = 10⁵ ve bağıl pürüzlülük ε/D = 10⁻⁴ için x₀ = 5 ile başlayalım:

| i | xᵢ | f = 1/xᵢ² |
|---|---|---|
| 1 | 7,633306 | 0,017162 |
| 2 | 7,320608 | 0,018660 |
| 3 | 7,352365 | 0,018499 |
| 4 | 7,349086 | 0,018515 |
| 5 | 7,349424 | 0,018514 |

Beş adımda sürtünme katsayısı f ≈ **0,01851** olarak dört anlamlı basamakla bulunur. Yakınsamanın hızlı olmasının nedeni
g′(x)'in kök civarında küçük olmasıdır: g′(x) = −(2/ln 10)·(2,51/Re)/((ε/D)/3,7 + 2,51x/Re) ≈ −0,097. Negatif işaret,
tabloda görülen salınımı (7,63 → 7,32 → 7,35 → …) açıklar; her adımda hata yaklaşık 10'da birine iner.

Bu örnek önemli bir pratik dersi de içerir: sabit nokta iterasyonu genellikle yavaş olarak bilinse de, denklem
fiziksel yapısına uygun biçimde yeniden yazıldığında |g′| çok küçük olabilir ve yöntem son derece verimli çalışır. Aynı
denklem Newton-Raphson ile de çözülebilir, ancak türevin alınması daha zahmetlidir. Mühendislik yazılımlarında
Colebrook denklemi için genellikle birkaç sabit nokta adımı ya da açık bir yaklaşık formülden (ör. Haaland ya da
Swamee-Jain) elde edilen başlangıç tahmini ile Newton adımı kullanılır.

## Özet

- **Sabit nokta**: x = g(x), xᵢ₊₁ = g(xᵢ); kök çevresinde **|g′| < 1** ise yakınsar, hata oranı |g′(r)|; g′ < 0 salınım, {{neden: -}}
  g′ > 0 monoton yaklaşım.
- **Newton-Raphson**: xᵢ₊₁ = xᵢ − f(xᵢ)/f′(xᵢ); basit kökte **karesel** yakınsar: Eᵢ₊₁ ≈ −f″/(2f′)·Eᵢ². f′ ≈ 0, salınım, {{neden: -}}
  ıraksama ve türev gereksinimi zayıf yanlarıdır.
- **Sekant**: türev yerine son iki noktanın kirişi; mertebe ≈ 1,618; adım başına tek f hesabı; kökün hapsedilmesi gerekmez.
- **Değiştirilmiş sekant**: f′ ≈ [f(x + δx) − f(x)]/(δx). {{neden: -}}
- **Katlı kökte** Newton doğrusala düşer; m biliniyorsa x − m·f/f′, bilinmiyorsa u = f/f′ ile düzeltilir.
- Açık yöntemler hızlı ama garantisizdir; kapalı yöntemler yavaş ama güvenlidir; pratikte hibrit yöntemler kullanılır.

## Sınavda nasıl çıkar?

- Newton-Raphson ya da sekant ile 3-4 iterasyonluk tablo; εₐ hesabı.
- Verilen g(x) dönüşümlerinden hangisinin yakınsayacağını |g′| ile belirleme ve sabit nokta iterasyonu.
- Newton formülünün geometrik ya da Taylor serisiyle türetilmesi; karekök/ters alma algoritmaları.
- Yakınsama mertebelerinin karşılaştırılması; Newton'un başarısız olduğu durumların açıklanması; katlı kök düzeltmesi.
