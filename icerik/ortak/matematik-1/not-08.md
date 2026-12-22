# Türev Uygulamaları I

Türevi hesaplamayı öğrendik; şimdi onu **kullanma** zamanı. Bu hafta türevle bir fonksiyonun en büyük ve en küçük değerlerini
bulacak, artan/azalan olduğu aralıkları belirleyecek ve kalkülüsün iki temel teoremini (Rolle ve ortalama değer) göreceğiz.
Bunlar optimizasyon problemlerinin ve eğri çiziminin temelidir.

## 1. Mutlak ve yerel ekstremumlar

- **Mutlak (global) maksimum:** f(c) ≥ f(x), tanım kümesindeki **her** x için.
- **Yerel (bağıl) maksimum:** f(c) ≥ f(x), c'nin **yakınındaki** her x için.
- Minimumlar benzer şekilde tanımlanır. Maksimum ve minimuma birlikte **ekstremum** denir.

**Ekstremum değer teoremi:** f, **[a, b] kapalı aralığında sürekli** ise bu aralıkta mutlak maksimum ve mutlak minimum değerlerini **mutlaka alır**.

### Kritik nokta

c, f'nin tanım kümesinde ve **f′(c) = 0** ya da **f′(c) tanımsız** ise c bir **kritik noktadır**.

**Fermat teoremi:** f, c'de yerel ekstremuma sahip ve f′(c) varsa **f′(c) = 0**'dır. Yani yerel ekstremumlar yalnızca kritik noktalarda olabilir.

> ⚠️ Tersi doğru değildir: f′(c) = 0 olması ekstremum garantisi vermez. f(x) = x³ için f′(0) = 0 ama x = 0'da ekstremum yoktur.

### Kapalı aralık yöntemi (mutlak ekstremum)

1. (a, b) içindeki kritik noktaları bul.
2. f'yi **kritik noktalarda** ve **uç noktalarda** (a ve b) hesapla.
3. En büyük değer mutlak maksimum, en küçük değer mutlak minimumdur.

### Örnek

f(x) = x³ − 3x² + 1, [−1, 4]: {{neden: -}}

- f′(x) = 3x² − 6x = 3x(x − 2) = 0 ⇒ x = 0, x = 2 {{neden: Kritik noktaları bulmak için türevi al, çarpanlarına ayır ve sıfıra eşitle ¦ Her çarpanı sıfır yapan kritik x değerlerini belirle}}
- f(−1) = −3, f(0) = 1, f(2) = −3, f(4) = 17 {{neden: Uç noktaları ve kritik noktaları f fonksiyonunda yerine koy}}
- Mutlak maksimum **17** (x = 4), mutlak minimum **−3** (x = −1 ve x = 2)

## 2. Rolle teoremi

f, [a, b]'de **sürekli**, (a, b)'de **türevlenebilir** ve **f(a) = f(b)** ise, (a, b) içinde **f′(c) = 0** olan en az bir c vardır.

Geometrik anlamı: Uçları aynı yükseklikte olan pürüzsüz bir eğride en az bir **yatay teğet** vardır.

### Örnek

f(x) = x² − 4x, [0, 4]: f(0) = 0 = f(4). f′(c) = 2c − 4 = 0 ⇒ **c = 2** ∈ (0, 4) ✓ {{neden: Rolle teoremi için uç noktalarda f değerlerinin eşitliğini doğrula ¦ Türevi al ve c noktasında sıfıra eşitle ¦ Denklemden c değerini çöz ve açık aralıkta olduğunu doğrula}}

## 3. Ortalama değer teoremi (ODT)

f, [a, b]'de **sürekli** ve (a, b)'de **türevlenebilir** ise, (a, b) içinde

**f′(c) = [f(b) − f(a)] / (b − a)** {{neden: Teğet eğiminin uç noktaların kiriş eğimine eşit olduğunu veren ODT bağıntısı}}

olan en az bir c vardır.

Geometrik anlamı: Uç noktaları birleştiren **kirişe paralel** en az bir teğet vardır. Fiziksel anlamı: Ortalama hızın, yolculuğun bir anında **anlık hıza** eşit olması.

### Örnek

f(x) = x³, [0, 3]: kiriş eğimi = (27 − 0)/3 = 9. f′(c) = 3c² = 9 ⇒ c = √3 (≈ 1,73 ∈ (0, 3)) ✓ {{neden: Uç nokta değerlerini ODT formülünün sağ tarafında yerine koy ¦ Kuvvet kuralıyla türevi al ve kiriş eğimine eşitle ¦ Aralık içinde kalan pozitif c kökünü seç ve doğrula}}

> 💡 Rolle teoremi, ODT'nin f(a) = f(b) olduğu özel halidir (kiriş eğimi 0).

### ODT'nin önemli sonuçları

- (a, b)'de **f′(x) = 0** ise f orada **sabittir**.
- (a, b)'de **f′(x) = g′(x)** ise f ve g arasında yalnızca **sabit fark** vardır: f = g + C.

## 4. Artan ve azalan fonksiyonlar

Bir aralıkta:

- **f′(x) > 0** ⇒ f **artandır**
- **f′(x) < 0** ⇒ f **azalandır**

### Örnek

f(x) = x³ − 12x ⇒ f′(x) = 3x² − 12 = 3(x − 2)(x + 2) {{neden:  ¦ Türevi al, ortak çarpan ve iki kare farkıyla çarpanlara ayır}}

| Aralık | (−∞, −2) | (−2, 2) | (2, ∞) |
|---|---|---|---|
| f′ işareti | + | − | + |
| f | artan ↗ | azalan ↘ | artan ↗ |

## 5. Birinci türev testi

c kritik nokta olsun. c'den geçerken f′'nin işareti:

| Değişim | Sonuç |
|---|---|
| + → − | yerel **maksimum** |
| − → + | yerel **minimum** |
| değişmiyor | ekstremum **yok** |

Yukarıdaki örnekte: x = −2'de + → − ⇒ **yerel maksimum** f(−2) = 16; x = 2'de − → + ⇒ **yerel minimum** f(2) = −16. {{neden: Türevin işareti artıdan eksiye döndüğünden fonksiyon artanlıktan azalanlığa geçer ¦ Birinci türev testiyle yerel maksimumu saptayıp x değerini f'de yerine koy ¦ Türevin işareti eksiden artıya döndüğünden fonksiyon azalanlıktan artanlığa geçer ¦ Birinci türev testiyle yerel minimumu saptayıp x değerini f'de yerine koy}}

### Örnek: türevin tanımsız olduğu kritik nokta

f(x) = x^(2/3) ⇒ f′(x) = 2/(3x^(1/3)). x = 0'da f′ tanımsız (kritik nokta). x < 0'da f′ < 0, x > 0'da f′ > 0 ⇒ x = 0'da **yerel (ve mutlak) minimum**. {{neden:  ¦ Kuvvet kuralıyla türevi al ve negatif üssü paydaya yaz ¦ Payda sıfır olduğundan türev tanımsızdır; tanım gereği kritik noktadır ¦ Sıfırın solunda ve sağında küpkökün işaretine göre f′ işaretini incele ¦ Türev eksiden artıya döndüğünden birinci türev testiyle minimuma karar ver}}

> ⚠️ Kritik noktaları ararken yalnızca f′ = 0'ı değil, **f′'nin tanımsız olduğu** noktaları da kontrol et (sivri uçlar, köşeler).

## Sınavda nasıl çıkar?

- **Mutlak ekstremum [a, b]'de:** kritik noktalar + uç noktalar, hepsinde f'yi hesapla, karşılaştır.
- **Artan/azalan aralıkları:** f′'yi çarpanlarına ayır, işaret tablosu yap.
- **Yerel ekstremum:** işaret tablosunda + → − (maks) ve − → + (min) geçişlerine bak.
- **Rolle/ODT sorusu:** önce şartları kontrol et (süreklilik, türevlenebilirlik, Rolle için f(a) = f(b)), sonra c'yi bul ve aralıkta olduğunu göster.
- **Kanıt sorusu** ("en fazla bir kökü vardır"): Rolle ile çelişki kur: iki kök olsaydı arada f′ = 0 olurdu.
