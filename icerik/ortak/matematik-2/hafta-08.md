# 8. Hafta: Çok Değişkenli Fonksiyonlar, Limit ve Süreklilik

## kolay

? coktan
f(x, y) = √(9 − x² − y²) fonksiyonunun tanım kümesi nedir?
* x² + y² ≤ 9
- x² + y² < 9
- x² + y² ≥ 9
- |x| ≤ 3
- Tüm düzlem
> Kök içi negatif olamaz.

? coktan
f(x, y) = x² + y² fonksiyonunun seviye eğrileri (k > 0) nelerdir?
- Doğrular
* Orijin merkezli çemberler
- Paraboller
- Hiperboller
- Elipsler
> x² + y² = k. {{neden: Seviye eğrisi tanımı gereği fonksiyonu sabit k değerine eşitle}}

? coktan
lim (x, y)→(1, 2) (x²y + 3)/(x + y) değeri nedir?
- 1
- 2
* 5/3
- 7/3
- Yoktur
> (2 + 3)/3.

? coktan
f(x, y) = ln(x − y²) fonksiyonunun tanım kümesi hangisidir?
- x ≥ y²
- x < y²
- y > x²
* x > y²
- x > 0
> Logaritmanın içi pozitif olmalıdır.

? coktan
xy/(x² + y²) ifadesinin y = mx doğrusu boyunca (0, 0)'a yaklaşırken limiti nedir?
- 0
- 1
- m
- 1/2
* m/(1 + m²)
> mx²/(x²(1 + m²)).

? dy
Bir limitin tüm doğrular boyunca aynı değeri vermesi, limitin var olduğunu kanıtlar.
= yanlış
> x²y/(x⁴ + y²) doğrular boyunca 0, y = x² boyunca 1/2'dir.

? klasik
Aşağıdaki fonksiyonların tanım kümelerini bulup düzlemde tarif ediniz: (a) f = √(9 − x² − y²) (b) g = ln(x − y²) (c) h = √(y − x²)/(x − 1) (d) k = arcsin(x + y).
= (a) x² + y² ≤ 9: merkezi orijin, yarıçapı 3 olan kapalı disk; görüntü [0, 3]. (b) x > y²: x = y² parabolünün sağında kalan açık bölge (parabol hariç). (c) y ≥ x² (y = x² parabolü ve üstü) ve x ≠ 1 (x = 1 doğrusu çıkarılır). (d) −1 ≤ x + y ≤ 1: x + y = −1 ve x + y = 1 doğruları arasındaki şerit (sınırlar dahil). Puanlama: her şık 2,5. {{neden: Kök içi negatif olamaz ve payda sıfır olamaz koşullarını yaz ¦ Ters sinüs tanım aralığı koşulunu uygula}}
> Sınırın dahil olup olmadığı (≤ veya <) çizimde düz/kesikli çizgiyle gösterilir.

? klasik
Aşağıdaki fonksiyonların k = −1, 0, 1, 4 için seviye eğrilerini belirleyip tarif ediniz: (a) f = x² + y² (b) f = y − x² (c) f = xy.
= (a) x² + y² = k: k = −1 boş küme; k = 0 orijin; k = 1 birim çember; k = 4 yarıçapı 2 olan çember. (b) y = x² + k: tepe noktaları (0, k) olan ve yukarı açılan paraboller (k = −1, 0, 1, 4 için dikey kaydırmalar). (c) xy = k: k = 0 koordinat eksenleri; k > 0 I. ve III. bölgede hiperboller; k = −1 II. ve IV. bölgede hiperbol. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Kareler toplamı negatif olamayacağından çözüm yoktur ¦ Kareler toplamı yalnızca iki değişken de sıfırken sıfır olur ¦ Orijin merkezli çember denklemini yorumla ¦ Çember denkleminden yarıçapı karekök alarak belirle ¦ Çarpım sıfırsa çarpanlardan en az biri sıfırdır ¦ Pozitif çarpım aynı işaretli koordinatları gerektirir ¦ Negatif çarpım zıt işaretli koordinatları gerektirir}}
> Seviye eğrileri, fonksiyonun grafiğinin z = k düzlemleriyle kesitlerinin xy-düzlemine izdüşümleridir.

? klasik
lim (x, y)→(0, 0) xy/(x² + y²) limitinin olmadığını gösteriniz. f(x, y) = xy/(x² + y²), f(0, 0) = 0 fonksiyonu orijinde sürekli midir?
= y = mx boyunca f = mx²/(x² + m²x²) = m/(1 + m²): m = 0 (x ekseni) ⇒ 0, m = 1 ⇒ 1/2. Farklı yollardan farklı değerler ⇒ limit yoktur. Limit olmadığı için f orijinde süreksizdir (diğer noktalarda rasyonel fonksiyon olarak süreklidir). Puanlama: iki yol 5, sonuç 2, süreklilik 3. {{neden: Orijinden geçen doğrular boyunca fonksiyonu sadeleştir ¦ İlk eğimi yerine koyup ikinci bir doğru eğimi seç ¦ Seçilen eğimi sadeleşmiş ifadede yerine koy ¦ Limitin varlığı tüm yollardan aynı değere yaklaşmayı gerektirir}}
> Fonksiyonun orijinde tanımlı olması sürekliliği sağlamaz; limitin var olup f(0, 0)'a eşit olması gerekir.

? klasik
lim (x, y)→(0, 0) x²y/(x² + y²) limitini sıkıştırma teoremiyle bulunuz. Sonucu kutupsal koordinatlarla doğrulayınız.
= x² ≤ x² + y² ⇒ 0 ≤ |x²y/(x² + y²)| ≤ |y| → 0 ⇒ limit 0. Kutupsal: x²y/(x² + y²) = r³cos²θ sin θ/r² = r cos²θ sin θ; |·| ≤ r → 0 (θ'dan bağımsız) ⇒ 0. Puanlama: sıkıştırma 5, kutupsal 5. {{neden: Kareler negatif olmadığı için üst sınır eşitsizliği kur ¦ Sıkıştırma teoremi için mutlak değeri üstten sınırla ¦ Kutupsal koordinatlara geçip trigonometrik çarpanları üstten sınırla ¦ Sınır r sıfıra giderken sıkıştırma teoremini uygula}}
> Payın toplam derecesi (3) paydanınkinden (2) büyük olduğunda limit genellikle 0'dır.

? klasik
Aşağıdaki limitleri hesaplayınız: (a) lim (2, 2) (x² − y²)/(x − y) (b) lim (1, 1) (x − y)/(√x − √y) (c) lim (0, 0) sin(x² + y²)/(x² + y²) (d) lim (0, 0) e^(−1/(x² + y²)).
= (a) (x − y)(x + y)/(x − y) = x + y → 4 (x ≠ y). (b) (x − y) = (√x − √y)(√x + √y) ⇒ √x + √y → 2. (c) u = x² + y² → 0⁺: sin u/u → 1. (d) u = x² + y² → 0⁺: −1/u → −∞ ⇒ e^(−∞) = 0. Puanlama: her şık 2,5. {{neden: İki kare farkıyla çarpanlara ayırıp sadeleştir, sonra yerine koy ¦ Payı köklü iki kare farkı biçiminde çarpanlara ayır ¦ Ortak çarpanı sadeleştirip limit noktasını yerine koy ¦ Değişken değiştirerek temel trigonometrik limiti kullan ¦ Değişken değiştirip sıfıra sağdan yaklaşırken üssün davranışını incele ¦ Üstel fonksiyonun eksi sonsuzdaki limitini kullan}}
> Tek bir ifadeye (u = x² + y²) indirgenen limitler tek değişkenli limit gibi hesaplanır.

? klasik
(x² − y²)/(x² + y²) ifadesinin (0, 0)'da limitinin olmadığını gösteriniz. Aynı ifadenin (1, 0) noktasındaki limitini bulunuz.
= x ekseni (y = 0): x²/x² = 1; y ekseni (x = 0): −y²/y² = −1 ⇒ farklı ⇒ (0, 0)'da limit yok. (1, 0)'da payda 1 ≠ 0 ⇒ yerine koyma: (1 − 0)/(1 + 0) = 1. Puanlama: iki yol 6, ikinci limit 4. {{neden: İlk yol olarak x eksenini seçip sadeleştir ¦ İkinci yol olarak y eksenini seçip sadeleştir ¦ İki yoldan elde edilen limit değerlerini karşılaştır ¦ Farklı yollardan farklı değerler çıktığı için limit yoktur ¦ Paydanın bu noktada sıfır olmadığını kontrol et ¦ Rasyonel fonksiyon sürekli olduğundan noktayı doğrudan yerine koy}}
> Paydanın sıfır olmadığı noktalarda rasyonel fonksiyon süreklidir.

? klasik
Bir metal levha üzerindeki sıcaklık T(x, y) = 100/(1 + x² + 2y²) (°C) ile veriliyor. (a) T'nin tanım kümesi ve görüntü kümesi nedir? (b) T = 50 ve T = 20 eş sıcaklık eğrilerinin denklemlerini bulup tanımlayınız. (c) Levhada en sıcak nokta neresidir?
= (a) Payda her zaman ≥ 1 ⇒ tanım kümesi tüm düzlem; 0 < T ≤ 100 ⇒ görüntü (0, 100]. (b) T = 50 ⇒ 1 + x² + 2y² = 2 ⇒ x² + 2y² = 1: yarı eksenleri 1 ve 1/√2 olan elips. T = 20 ⇒ x² + 2y² = 4 ⇒ x²/4 + y²/2 = 1: yarı eksenleri 2 ve √2 olan elips. (c) Payda en küçük (1) iken: (0, 0), T = 100 °C. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Kare terimler negatif olmadığı için paydanın alt sınırını belirle ¦ Payda hiç sıfır olmadığından tanım kümesini ve değer aralığını yaz ¦  ¦ İstenen sıcaklık değerini fonksiyon denklemine eşitle ¦ Paydayı yalnız bırakmak için içler dışlar çarpımı yap ¦ Sabit terimi çıkarıp elipsin standart biçiminden yarı eksenleri oku ¦ Diğer eş sıcaklık değerini fonksiyona eşitle ¦ Paydayı çekip sabit terimi karşıya at ¦ Elipsin standart biçimine getirmek için iki tarafı sabite böl ¦ Kesrin en büyük olması için paydanın en küçük değerini al}}
> Eş sıcaklık eğrileri (izotermler) iç içe elipslerdir; y yönünde sıcaklık daha hızlı düşer.

## orta

? coktan
lim (x, y)→(0, 0) (x³ + y³)/(x² + y²) değeri nedir?
* 0
- 1
- 1/2
- ∞
- Yoktur
> Kutupsalda r(cos³θ + sin³θ) → 0.

? coktan
x²y/(x⁴ + y²) ifadesinin y = x² eğrisi boyunca (0, 0)'a yaklaşırken limiti nedir?
- 0
* 1/2
- 1
- 2
- ∞
> x⁴/(2x⁴).

? coktan
f(x, y) = x²y²/(x² + y²), f(0, 0) = 0 fonksiyonu için hangisi doğrudur?
- Orijinde süreksizdir; limit yok
- Orijinde limit 1'dir
* Orijinde süreklidir
- Orijinde tanımsızdır
- Yalnızca x ekseni boyunca süreklidir
> Kutupsalda r² cos²θ sin²θ → 0.

? coktan
f(x, y, z) = x² + y² + z² fonksiyonunun f = 4 seviye yüzeyi nedir?
- Düzlem
- Silindir
- Koni
* Yarıçapı 2 olan küre
- Paraboloit
> x² + y² + z² = 4. {{neden: Orijin merkezli küre denkleminden yarıçapı karekök alarak bul}}

? coktan
lim (x, y)→(0, 0) xy/√(x² + y²) değeri nedir?
- 1
- 1/2
- Yoktur
- ∞
* 0
> r cos θ sin θ → 0.

? dy
Farklı iki yol boyunca farklı limit değerleri bulunursa, fonksiyonun o noktada limiti yoktur.
= doğru
> Limit varsa her yoldan aynı değere gitmelidir.

? klasik
x²y/(x⁴ + y²) ifadesinin (0, 0)'da tüm y = mx doğruları boyunca limitinin 0 olduğunu, ancak limitin olmadığını gösteriniz.
= y = mx: x² · mx/(x⁴ + m²x²) = mx/(x² + m²) → 0 (m ≠ 0); m = 0 ise ifade 0; x = 0 (y ekseni) boyunca da 0. y = x² boyunca: x⁴/(x⁴ + x⁴) = 1/2. Doğrular boyunca 0, parabol boyunca 1/2 ⇒ limit yoktur. Puanlama: doğrular 4, parabol 4, sonuç 2. {{neden: Doğru denklemini yerine koyup x kare ile sadeleştir ¦ Sıfır eğimli doğru olan x eksenini ayrıca kontrol et ¦ Dikey eksen boyunca ifadenin değerini kontrol et ¦ Pay ve paydanın derecesini eşitleyen parabol yolunu dene ¦  ¦ Farklı yollardan farklı limit değerleri elde edildi}}
> Doğru yol yetmiyorsa payın ve paydanın terimlerini aynı mertebeye getiren eğri (burada y = x²) denenir.

? klasik
Aşağıdaki limitleri kutupsal koordinatlarla inceleyiniz: (a) lim (x³ + y³)/(x² + y²) (b) lim xy/√(x² + y²) (c) lim (x² + y²) ln(x² + y²) (hepsi (0, 0)'da).
= (a) r(cos³θ + sin³θ), |cos³θ + sin³θ| ≤ 2 ⇒ |·| ≤ 2r → 0 ⇒ 0. (b) r² cos θ sin θ/r = r cos θ sin θ, |·| ≤ r → 0 ⇒ 0. (c) r² ln r² = 2r² ln r → 0 (L'Hôpital: ln r/(1/r²) → (1/r)/(−2/r³) = −r²/2 → 0) ⇒ 0. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Kutupsal koordinatlara geçip trigonometrik toplamı üstten sınırla ¦ Açılardan bağımsız üst sınırın sıfıra gittiğini göster ¦ Sıkıştırma teoremiyle limitin sıfır olduğunu sonuçlandır ¦ Kutupsal dönüşümle r çarpanını sadeleştirip sıkıştırma teoremini uygula ¦  ¦ Kutupsala geçip sıfır çarpı sonsuz belirsizliğine L'Hôpital uygula ¦ }}
> Kutupsal yöntemde ifade "r → 0 olan bir çarpan × sınırlı bir θ fonksiyonu" biçimine getirilmelidir.

? klasik
xy²/(x² + y⁴) ifadesinin (0, 0)'da limitinin olup olmadığını inceleyiniz.
= y = mx: m²x³/(x² + m⁴x⁴) = m²x/(1 + m⁴x²) → 0. x = 0: 0. x = y² boyunca: y⁴/(y⁴ + y⁴) = 1/2 ⇒ farklı ⇒ limit yoktur. Puanlama: doğrular 4, eğri 4, sonuç 2. {{neden: Orijinden geçen doğruları yerine koyup x kare ile sadeleştir ¦ Dikey eksen boyunca ifadenin değerini kontrol et ¦ Pay ve paydanın derecesini eşitleyen parabol yolunu seç ¦ Doğrular ve parabol boyunca çıkan değerleri karşılaştır ¦ Yoldan bağımsız tek bir değer oluşmadığından limit yoktur}}
> Paydada x² ve y⁴ aynı mertebeye x = y² ile gelir.

? klasik
f(x, y) = 3x²y/(x² + y²) ((x, y) ≠ (0, 0)), f(0, 0) = c fonksiyonunun orijinde sürekli olması için c ne olmalıdır? Aynı soruyu g(x, y) = (x² − y²)/(x² + y²), g(0, 0) = c için yanıtlayınız.
= f: |3x²y/(x² + y²)| ≤ 3|y| → 0 ⇒ limit 0 ⇒ c = 0 seçilirse sürekli. g: x ekseninde 1, y ekseninde −1 ⇒ limit yok ⇒ hiçbir c değeri için sürekli yapılamaz (giderilemez süreksizlik). Puanlama: f 5, g 5. {{neden: Sıkıştırma teoremiyle mutlak değeri y cinsinden üstten sınırla ¦  ¦ Süreklilik için c değerini limite eşitle; g için iki ekseni dene ¦ Farklı eksenlerden farklı değerler çıktığı için limit yoktur ¦ Limit yoksa fonksiyon değeri nasıl seçilirse seçilsin süreklilik sağlanmaz}}
> Limit varsa süreksizlik "giderilebilir"dir; c yeniden tanımlanarak sürekli yapılır.

? klasik
lim (x, y, z)→(0, 0, 0) xyz/(x² + y² + z²) limitini küresel koordinatlarla veya bir eşitsizlikle bulunuz. Ayrıca lim (x² + y² − z²)/(x² + y² + z²)'nin olmadığını gösteriniz.
= ρ² = x² + y² + z²; |x|, |y|, |z| ≤ ρ ⇒ |xyz| ≤ ρ³ ⇒ |xyz/ρ²| ≤ ρ → 0 ⇒ limit 0. İkinci: x ekseni boyunca (y = z = 0) 1; z ekseni boyunca (x = y = 0) −1 ⇒ limit yok. Puanlama: birinci 6, ikinci 4. {{neden: Orijine uzaklığı temsil eden küresel yarıçapı tanımla ¦ Her koordinatın mutlak değerini yarıçapla üstten sınırla ¦ Üç koordinatın eşitsizliklerini taraf tarafa çarp ¦ İki tarafı paydaya bölüp sıkıştırma teoremini uygula ¦ İkinci ifade için x ekseni boyunca limiti belirle ¦ İkinci yol olarak z ekseni boyunca limiti belirle ¦ İki eksenden farklı değerler çıktığı için limit yoktur}}
> Üç değişkende de iki yol testi ve sıkıştırma aynı şekilde kullanılır.

? klasik
Bir üretim fonksiyonu Q(L, K) = 10 L^(1/2) K^(1/2) (L: işgücü, K: sermaye) ile verilmektedir. (a) Q = 100 eş üretim eğrisinin (izokuant) denklemini bulunuz ve L = 25 için gerekli K'yı hesaplayınız. (b) L ve K iki katına çıkarılırsa üretim nasıl değişir? (c) Fonksiyonun tanım kümesini ekonomik anlamıyla belirtiniz.
= (a) 10√(LK) = 100 ⇒ LK = 100 ⇒ K = 100/L (hiperbol); L = 25 ⇒ K = 4. (b) Q(2L, 2K) = 10√(4LK) = 2 · 10√(LK) = 2Q ⇒ üretim iki katına çıkar (ölçeğe göre sabit getiri). (c) Matematiksel olarak LK ≥ 0; ekonomik anlamda L ≥ 0, K ≥ 0 (birinci bölge). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Verilen üretim düzeyini üretim fonksiyonuna eşitle ¦ İki tarafı katsayıya bölüp karesini al ¦ İzokuant denklemi için K değişkenini yalnız bırak ¦  ¦ Verilen L değerini izokuant denkleminde yerine koy ¦ Girdilerin iki katını fonksiyona yazıp çarpanı kök dışına çıkar ¦  ¦ Karekök içinin negatif olmaması koşulunu yaz ¦ İşgücü ve sermaye negatif olamayacağından tanım kümesini kısıtla}}
> Cobb–Douglas üretim fonksiyonunun seviye eğrileri hiperbol benzeri eğrilerdir.

## zor

? coktan
lim (x, y)→(0, 0) (x² + y²) ln(x² + y²) değeri nedir?
* 0
- −∞
- 1
- Yoktur
- −1
> r² ln r² → 0.

? coktan
xy²/(x² + y⁴) ifadesinin x = y² boyunca limiti nedir?
- 0
* 1/2
- 1
- 2
- Yoktur
> y⁴/(2y⁴).

? coktan
f(x, y) = (x² − y²)/(x² + y²) için hangisi doğrudur?
- Orijinde limit 0'dır
- c = 0 seçilirse orijinde süreklidir
* Orijindeki süreksizlik giderilemez
- Orijinde limit 1'dir
- Tüm düzlemde süreklidir
> Limit yoktur.

? coktan
f(x, y) = (x⁴ − y⁴)/(x² + y²) için lim (x, y)→(0, 0) f nedir?
- 1
- −1
- Yoktur
* 0
- 2
> x² − y² olarak sadeleşir.

? coktan
lim (x, y)→(0, 0) (sin x · sin y)/(x² + y²) için hangisi doğrudur?
- 0'dır
- 1'dir
- 1/2'dir
- ∞'dur
* Yoktur (y = x boyunca 1/2, y = 0 boyunca 0)
> sin x sin y ≈ xy. {{neden: Küçük açı yaklaşımıyla sinüsleri kendi değişkenleriyle değiştir}}

? dy
f(x, y), x'e göre ve y'ye göre ayrı ayrı sürekli (diğeri sabitken) ise f(x, y) iki değişkenli fonksiyon olarak süreklidir.
= yanlış
> xy/(x² + y²) her eksen boyunca sürekli ama orijinde süreksizdir.

? klasik
f(x, y) = (sin x · sin y)/(x² + y²) ifadesinin (0, 0)'da limitinin olmadığını gösteriniz. g(x, y) = (sin x · sin y)/√(x² + y²) için limit var mıdır?
= y = 0: sin x · 0 = 0 ⇒ 0. y = x: sin²x/(2x²) → 1/2 ⇒ farklı ⇒ f için limit yok. g: |sin x| ≤ |x|, |sin y| ≤ |y| ⇒ |g| ≤ |xy|/√(x² + y²) ≤ (1/2)(x² + y²)/√(x² + y²) = (1/2)√(x² + y²) → 0 ⇒ limit 0 (|xy| ≤ (x² + y²)/2 eşitsizliği kullanıldı). Puanlama: f 5, g 5. {{neden: İlk yol olarak x eksenini yerine koy ¦ İkinci yolda temel sinüs limitini kullan ¦ İki yoldan çıkan sonuçları karşılaştır ¦ Sinüs için temel mutlak değer eşitsizliğini yaz ¦ Üst sınır eşitsizliklerini birleştirip köklü paydayla sadeleştir ¦ }}
> |sin u| ≤ |u| eşitsizliği trigonometrik limitlerde sıkıştırma için kullanılır.

? klasik
f(x, y) = (x⁴ − y⁴)/(x² + y²) (≠ orijin), f(0, 0) = 0 ve g(x, y) = (x² + y²)/(|x| + |y|), g(0, 0) = 0 fonksiyonlarının orijinde sürekliliğini inceleyiniz.
= f = (x² − y²)(x² + y²)/(x² + y²) = x² − y² → 0 = f(0, 0) ⇒ sürekli. g: x² + y² ≤ (|x| + |y|)² ⇒ 0 ≤ g ≤ |x| + |y| → 0 = g(0, 0) ⇒ sürekli. Puanlama: f 5, g 5. {{neden: Payı iki kare farkıyla ayırıp sadeleştir, limiti fonksiyon değeriyle karşılaştır ¦ Limit fonksiyon değerine eşit; g için kareler toplamını üstten sınırla ¦ Paydaya bölerek sıkıştırma teoremini uygula ve değerle karşılaştır ¦ Orijindeki limit fonksiyon değerine eşit olduğu için süreklidir}}
> Çarpanlara ayırma ile payda sadeleşiyorsa limit genellikle yerine koymayla bulunur.

? klasik
f(x, y) = (x²y)/(x⁴ + y²) fonksiyonu için (a) y = mx doğruları, (b) y = kx² parabolleri boyunca (0, 0)'daki limiti hesaplayınız. Parabollerden elde edilen değerler kümesini bulunuz ve sonucu yorumlayınız.
= (a) mx/(x² + m²) → 0 (her m için). (b) y = kx²: kx⁴/(x⁴ + k²x⁴) = k/(1 + k²). k ∈ ℝ için k/(1 + k²) değer kümesi [−1/2, 1/2] (k = 1'de 1/2, k = −1'de −1/2, k = 0'da 0). Sonsuz sayıda farklı limit değeri ⇒ limit kesinlikle yoktur; ayrıca f bu bölgede [−1/2, 1/2] aralığındaki her değeri orijin yakınında alır. Puanlama: (a) 3, (b) 4, değer kümesi ve yorum 3. {{neden: Doğru denklemini yerine koyup sadeleştirerek x sıfıra giderken limiti al ¦ Parabolü yerine koyup sadeleştir; ekstremumlarla değer kümesini belirle}}
> k/(1 + k²)'nin en büyük değeri türevle k = 1'de bulunur.

? klasik
lim (x, y)→(0, 0) (x² sin²y)/(x² + 2y²) limitini bulunuz. Ayrıca h(x, y) = (x² + y²)/(√(x² + y² + 1) − 1) ifadesinin (0, 0)'daki limitini hesaplayınız.
= (1) |sin y| ≤ |y| ve x² ≤ x² + 2y² ⇒ 0 ≤ x² sin²y/(x² + 2y²) ≤ sin²y ≤ y² → 0 ⇒ 0. (2) u = x² + y² → 0⁺: u/(√(u + 1) − 1) = u(√(u + 1) + 1)/(u + 1 − 1) = √(u + 1) + 1 → 2. Puanlama: (1) 5, (2) 5. {{neden: Sıkıştırma teoremi için sinüs ve rasyonel terim eşitsizliklerini yaz ¦ Eşitsizlikleri birleştirip üst sınırın sıfıra gittiğini göster ¦ Değişken değiştirip paydayı eşleniğiyle çarparak sadeleştir}}
> Kökler içeren ifadelerde eşlenikle çarpma tek değişkendeki gibidir.

? klasik
Bir haritada yükseklik h(x, y) = 500 − 2x² − y² (m) ile verilmektedir. (a) h = 300 ve h = 100 seviye eğrilerini bulunuz. (b) Bu iki seviye eğrisinin x ekseni ve y ekseni boyunca aralarındaki mesafeleri karşılaştırınız; hangi yönde yamaç daha diktir? (c) Tepe noktası ve yüksekliği nedir?
= (a) 2x² + y² = 200 ⇒ x²/100 + y²/200 = 1 (yarı eksenler 10 ve 10√2 ≈ 14,14); 2x² + y² = 400 ⇒ x²/200 + y²/400 = 1 (yarı eksenler 14,14 ve 20). (b) x ekseninde: 14,14 − 10 = 4,14 birim; y ekseninde: 20 − 14,14 = 5,86 birim. Aynı 200 m yükseklik farkı x yönünde daha kısa mesafede alındığı için x yönünde yamaç daha diktir. (c) Tepe (0, 0), h = 500 m. Puanlama: (a) 4, (b) 4, (c) 2. {{neden: Verilen yükseklik değerini fonksiyon denklemine eşitleyip düzenle ¦ Standart elips denklemine getirmek için iki tarafı sabite böl ¦ İkinci yükseklik değerini denklemde yerine koyup düzenle ¦ Standart elips biçimine getirip yarı eksen uzunluklarını oku ¦ İki elipsin x yarı eksenleri arasındaki farkı al ¦ İki elipsin y yarı eksenleri arasındaki farkı al ¦ Negatif kare terimler sıfırken yüksekliğin en büyük değerini belirle}}
> Seviye eğrilerinin sıklaştığı yerde eğim büyüktür; bu fikir 10. haftada gradyanla nicel hâle gelir.

? klasik
f(x, y) = { (x³ − xy²)/(x² + y²), (x, y) ≠ (0, 0); 0, (x, y) = (0, 0) } fonksiyonunun orijinde sürekli olduğunu gösteriniz. Ayrıca bu fonksiyonun hangi noktalarda süreksiz olduğunu belirtiniz.
= Kutupsal: (r³cos³θ − r³ cos θ sin²θ)/r² = r cos θ (cos²θ − sin²θ) = r cos θ cos 2θ; |·| ≤ r → 0 = f(0, 0) ⇒ orijinde sürekli. Diğer noktalarda payda ≠ 0 olan bir rasyonel fonksiyon olduğundan süreklidir ⇒ f tüm düzlemde süreklidir, süreksizlik noktası yoktur. Puanlama: kutupsal sınır 6, sonuç 4. {{neden: Kutupsal koordinatlara geçip sadeleştir ve çift açı özdeşliğini kullan ¦ Trigonometrik çarpanları üstten sınırlayıp limiti fonksiyon değeriyle karşılaştır ¦  ¦ Orijin dışında payda sıfır olmadığından sürekliliği tüm düzleme genelle}}
> Payın toplam derecesi (3) paydanın derecesinden (2) büyük olduğu için sınırlama yapılabildi.

## orta

? klasik
Aşağıdaki fonksiyonların sürekli olduğu en geniş kümeyi belirleyiniz: (a) f = e^(xy) sin(x + y) (b) g = ln(1 − x² − y²) (c) h = (x + y)/(x − y) (d) k = √(x + y) · cos(xy).
= (a) Sürekli fonksiyonların bileşkesi ve çarpımı ⇒ tüm ℝ². (b) ln içi pozitif olmalı: x² + y² < 1 ⇒ açık birim diskte sürekli. (c) Rasyonel fonksiyon; payda sıfır olmamalı ⇒ y = x doğrusu dışındaki tüm noktalarda sürekli. (d) √(x + y) için x + y ≥ 0 (sınır dahil, kök tek yönlü sürekli), cos(xy) her yerde sürekli ⇒ x + y ≥ 0 yarı düzleminde sürekli. Puanlama: her şık 2,5. {{neden:  ¦ Süreklilik korunduğundan en geniş küme tüm düzlemdir ¦ Logaritmanın tanım koşulunu eşitsizlik olarak yaz ¦ Eşitsizliğin belirttiği geometrik bölgeyi adlandır ¦  ¦ Paydayı sıfır yapan doğruyu düzlemden çıkar ¦ Karekök içinin negatif olmaması koşulundan bölgeyi belirle}}
> Temel fonksiyonlar tanım kümelerinde süreklidir; süreklilik kümesi çoğu zaman tanım kümesiyle aynıdır.
