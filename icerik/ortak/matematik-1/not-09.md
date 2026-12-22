# Türev Uygulamaları II

Geçen hafta birinci türevle artma/azalmayı ve ekstremumları bulduk. Bu hafta **ikinci türevle** eğrinin bükülme yönünü
inceleyecek, bütün bilgileri birleştirip **eğri çizecek**, belirsiz limitler için **L'Hospital kuralını** öğrenecek ve
gerçek hayattaki **optimizasyon** problemlerini çözeceğiz. Finalin en çok puan getiren konularından biridir.

## 1. Konkavlık (bükeylik)

- **f″(x) > 0** olan aralıkta grafik **yukarı bükük (konveks, ∪)**: teğetler grafiğin **altında** kalır.
- **f″(x) < 0** olan aralıkta grafik **aşağı bükük (konkav, ∩)**: teğetler grafiğin **üstünde** kalır.

### Büküm (dönüm) noktası

Grafiğin **bükülme yönünün değiştiği** noktadır: f″ işaret değiştirir ve fonksiyon o noktada süreklidir.

### Örnek

f(x) = x³ − 3x² + 2 ⇒ f′ = 3x² − 6x ⇒ f″ = 6x − 6 {{neden:  ¦ Polinomun her terimine kuvvet kuralıyla türev al ¦ İkinci türev için f′ ifadesine kuvvet kuralı uygula}}

| Aralık | (−∞, 1) | (1, ∞) |
|---|---|---|
| f″ | − | + |
| Grafik | ∩ aşağı bükük | ∪ yukarı bükük |

x = 1'de işaret değişiyor ⇒ büküm noktası **(1, f(1)) = (1, 0)**. {{neden: İkinci türev f″ bu noktada işaret değiştirir ¦ Büküm noktasının ordinatını bulmak için değeri f fonksiyonunda yerine koy}}

> ⚠️ f″(c) = 0 olması büküm noktası garantisi vermez. f(x) = x⁴ için f″(0) = 0 ama f″ hep ≥ 0 olduğundan (işaret değişmiyor) büküm noktası yoktur.

## 2. İkinci türev testi

c kritik nokta ve **f′(c) = 0** ise:

| f″(c) | Sonuç |
|---|---|
| > 0 | yerel **minimum** (∪) |
| < 0 | yerel **maksimum** (∩) |
| = 0 | test **sonuç vermez** ⇒ birinci türev testine dön |

### Örnek

f(x) = x³ − 3x ⇒ f′ = 3x² − 3 = 0 ⇒ x = ±1, f″ = 6x. {{neden:  ¦ Kritik noktalar için f türevini alıp sıfıra eşitle ¦ Denklemi çözüp kritik noktaları ve ikinci türevi belirle}}

- f″(1) = 6 > 0 ⇒ x = 1'de **yerel minimum** f(1) = −2 {{neden: Kritik noktayı ikinci türevde yerine koyup işaretine bak ¦ İkinci türev pozitif olduğundan yerel minimum oluşur, değeri f ile bul}}
- f″(−1) = −6 < 0 ⇒ x = −1'de **yerel maksimum** f(−1) = 2 {{neden: Diğer kritik noktayı ikinci türevde yerine koyup işaretine bak ¦ İkinci türev negatif olduğundan yerel maksimum oluşur, değeri f ile bul}}

## 3. Eğri çizimi

Bir fonksiyonun grafiğini çizmek için şu adımları **sırayla** uygula:

1. **Tanım kümesi**
2. **Eksen kesimleri:** x = 0 ⇒ y kesimi; f(x) = 0 ⇒ x kesimleri {{neden: y ekseni kesimi için x yerine sıfır yaz ¦ x ekseni kesimleri için fonksiyonu sıfıra eşitle ¦ }}
3. **Simetri:** tek/çift mi, periyodik mi?
4. **Asimptotlar:** düşey, yatay, eğik
5. **f′:** kritik noktalar, artan/azalan aralıkları, yerel ekstremumlar
6. **f″:** konkavlık aralıkları, büküm noktaları
7. **Tablo** yap ve grafiği çiz

### Örnek: f(x) = x / (x² + 1)

1. Tanım kümesi ℝ (payda hiç sıfır olmaz)
2. Kesimler: (0, 0)
3. f(−x) = −f(x) ⇒ **tek** (orijine simetrik) {{neden: Simetri testi için fonksiyonda x yerine ters işaretlisini yaz ¦ Tek fonksiyon tanımı sağlandığı için grafik orijine simetriktir}}
4. x → ±∞ ⇒ f → 0 ⇒ yatay asimptot **y = 0**; düşey yok {{neden: Yatay asimptot için sonsuzdaki limit davranışını incele ¦ Paydanın derecesi paydan büyük olduğundan limit sıfıra gider ¦ Sonlu limit yatay asimptot verir, payda sıfır olmadığından düşey asimptot yok}}
5. f′ = (1 − x²)/(x² + 1)² ⇒ x = ±1. (−1, 1)'de artan, dışında azalan. Maks (1, 1/2), min (−1, −1/2) {{neden: Bölümün türevi kuralını uygulayarak birinci türevi al ¦ Kritik noktalar için türevin payını sıfıra eşitle}}
6. f″ = 2x(x² − 3)/(x² + 1)³ ⇒ büküm noktaları x = 0, ±√3 {{neden: Birinci türeve bölüm kuralı uygulayıp ortak çarpanları sadeleştir ¦ İkinci türevin payını sıfıra eşitleyip işaret değiştiren kökleri al}}

## 4. L'Hospital kuralı

lim f(x)/g(x) limiti **0/0** ya da **∞/∞** belirsizliğindeyse:

**lim f(x)/g(x) = lim f′(x)/g′(x)** (sağdaki limit varsa)

### Örnekler

- lim (x → 0) (eˣ − 1)/x → 0/0 ⇒ lim eˣ/1 = **1** {{neden: Doğrudan yerine koyunca sıfır bölü sıfır belirsizliği çıkar ¦ L'Hospital kuralıyla pay ve paydanın ayrı ayrı türevini al}}
- lim (x → ∞) x²/eˣ → ∞/∞ ⇒ lim 2x/eˣ → ∞/∞ ⇒ lim 2/eˣ = **0** (kural tekrar uygulanabilir) {{neden: Sonsuza giderken sonsuz bölü sonsuz belirsizliği oluşur ¦ L'Hospital kuralı uygula, belirsizlik hâlâ sürer ¦ L'Hospital kuralını bir kez daha uygulayıp limiti al}}
- lim (x → 0) (x − sin x)/x³ → 0/0 ⇒ (1 − cos x)/(3x²) ⇒ sin x/(6x) ⇒ **1/6**

> ⚠️ **Bölüm kuralı değildir!** Pay ve paydanın türevleri **ayrı ayrı** alınır: f′/g′, (f/g)′ değil.
> Ayrıca belirsizlik yoksa kural uygulanamaz: lim (x → 0) (x + 1)/(x + 2) = 1/2'dir; türev alırsan yanlış olarak 1 bulursun.

### Diğer belirsizlikleri 0/0 ya da ∞/∞'a çevirme

| Belirsizlik | Dönüşüm |
|---|---|
| 0 · ∞ | f · g = f / (1/g) |
| ∞ − ∞ | Payda eşitle ya da ortak çarpan parantezine al |
| 1^∞, 0⁰, ∞⁰ | y = fᵍ ⇒ ln y = g · ln f, önce ln y'nin limitini bul |

### Örnek: 0 · ∞

lim (x → 0⁺) x ln x = lim ln x / (1/x) → −∞/∞ ⇒ lim (1/x)/(−1/x²) = lim (−x) = **0** {{neden: Çarpımı kesre çevirerek L'Hospital uygulanabilir belirsizlik biçimine getir ¦ Pay ve paydanın türevini alıp kesri sadeleştirerek limite geç}}

### Örnek: 1^∞

lim (x → ∞) (1 + 1/x)ˣ: ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x) → 0/0 ⇒ L'Hospital ⇒ 1. Dolayısıyla y → **e**. {{neden: Üssü indirmek için doğal logaritma al ve kesir biçiminde yaz ¦ Pay ve paydanın ayrı ayrı türevini alıp sadeleştir ¦ Logaritmanın limitinden y değerine geçmek için üstel fonksiyonu uygula}}

## 5. Optimizasyon problemleri

**Adımlar:**

1. Şekil çiz, değişkenleri adlandır.
2. **Maksimize/minimize edilecek büyüklüğü** formülle yaz.
3. **Kısıt** denklemiyle tek değişkene indir.
4. Değişkenin **anlamlı aralığını** belirle (uzunluk > 0 gibi).
5. Türev al, sıfıra eşitle, kritik noktayı bul.
6. Maksimum/minimum olduğunu doğrula (ikinci türev ya da uç değerler).
7. **Sorunun sorduğu** büyüklüğü hesapla.

### Örnek: en büyük alan

Çevresi 40 m olan dikdörtgenin en büyük alanı?

- Kenarlar x ve y: 2x + 2y = 40 ⇒ y = 20 − x {{neden: Dikdörtgenin çevre kısıtını kenarlar cinsinden yaz ¦ Tek değişkene geçmek için y değişkenini yalnız bırak}}
- Alan A(x) = x(20 − x) = 20x − x², 0 < x < 20 {{neden: Alan formülünde y yerine eşdeğerini yazıp tanım aralığını belirle}}
- A′(x) = 20 − 2x = 0 ⇒ x = 10, A″ = −2 < 0 ⇒ maksimum {{neden: Kritik nokta için alan fonksiyonunun türevini sıfıra eşitle ¦ Denklemden x değerini bul ve ikinci türevin işaretine bak ¦ İkinci türev negatif olduğundan kritik nokta maksimum verir}}
- y = 10 ⇒ **kare**, alan **100 m²** {{neden: Bulunan x değerini çevre bağıntısında yerine koy ¦ Kenarlar eşit çıktığı için şekil karedir, kenarları çarpıp alanı bul}}

### Örnek: üstü açık kutu

Kenarı 12 cm olan kare kartonun köşelerinden x cm'lik kareler kesilip kenarlar katlanıyor. Hacim en fazla kaç olur?

- V(x) = x(12 − 2x)², 0 < x < 6 {{neden: Kutu hacmini yükseklik ile taban alanı çarpımı olarak yaz}}
- V′(x) = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 (x = 6 aralık dışında) {{neden: Çarpım ve zincir kurallarıyla türev al, ortak paranteze alıp sıfıra eşitle ¦ Çarpanları sıfırlayan köklerden yalnızca tanım aralığındaki geçerli değeri seç}}
- V(2) = 2 · 8² = **128 cm³** {{neden: En büyük hacim için kritik x değerini V fonksiyonunda yerine koy}}

> 💡 Optimizasyonda puanın yarısı **doğru fonksiyonu kurmaktan** gelir. Türev almadan önce formülü ve kısıtı açıkça yaz.

## Sınavda nasıl çıkar?

- Konkavlık/büküm: f″'nin işaret tablosu.
- İkinci türev testi: f′ = 0 olan noktada f″'nin işareti.
- Eğri çizimi: 7 adımı sırayla yaz; her adım puanlanır.
- L'Hospital: önce belirsizliği **göster**, sonra pay ve paydanın türevini ayrı ayrı al.
- Optimizasyon: fonksiyon + kısıt + aralık + türev + doğrulama + cevap.
