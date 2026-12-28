# Sayısal Türev

Türev, mühendislikte değişim hızını ölçer: konumdan hız ve ivme, sıcaklık dağılımından ısı akısı (Fourier yasası),
konsantrasyondan difüzyon akısı (Fick yasası). Fonksiyonun formülü bilinmiyorsa ya da yalnızca ölçülmüş tablo değerleri
varsa türevi **sayısal** olarak hesaplamak zorundayız. Bu hafta sonlu fark formüllerini Taylor serisinden türetecek,
hata mertebelerini karşılaştıracak, adım seçimindeki kesme–yuvarlama dengesini görecek ve Richardson ekstrapolasyonu ile
doğruluğu artıracağız.

## 1. Taylor serisinden ilk formüller

f(x + h)'nin Taylor açılımı:

f(x + h) = f(x) + hf′(x) + (h²/2)f″(x) + (h³/6)f‴(x) + … {{neden: Fonksiyonu x noktası çevresinde Taylor serisine aç}}

f′(x) çekilirse:

**İleri fark**: f′(x) = [f(x + h) − f(x)]/h − (h/2)f″(ξ) ⇒ hata **O(h)** {{neden: Taylor açılımında f′(x) terimini yalnız bırak ¦ Kesme hatasının h ile birinci dereceden orantılı olduğunu belirle}}

Benzer şekilde f(x − h) açılımından:

**Geri fark**: f′(x) = [f(x) − f(x − h)]/h + (h/2)f″(ξ) ⇒ hata **O(h)** {{neden: Geri yöndeki Taylor açılımında f′(x) terimini yalnız bırak ¦ Kesme hatasının birinci mertebeden olduğunu belirle}}

f(x + h) ve f(x − h) açılımları birbirinden çıkarılırsa çift dereceli terimler yok olur:

**Merkezi fark**: f′(x) = [f(x + h) − f(x − h)]/(2h) − (h²/6)f‴(ξ) ⇒ hata **O(h²)** {{neden: İleri ve geri Taylor açılımlarını çıkarıp f′(x) terimini çek ¦ Çift mertebeli terimlerin sadeleşmesiyle ikinci mertebe hataya ulaş}}

İki açılım toplanırsa tek dereceli terimler yok olur ve ikinci türev elde edilir:

**İkinci türev (merkezi)**: f″(x) = [f(x + h) − 2f(x) + f(x − h)]/h² − (h²/12)f⁽⁴⁾(ξ) ⇒ **O(h²)** {{neden: İleri ve geri Taylor açılımlarını toplayıp f″(x) terimini çek ¦ Kesme hatasının ikinci mertebeden olduğunu belirle}}

**Hata mertebesinin anlamı**: O(h) formülde h yarıya inince hata yaklaşık yarıya, O(h²) formülde dörtte bire, O(h⁴)
formülde on altıda bire iner.

## 2. Çözümlü örnek

f(x) = −0,1x⁴ − 0,15x³ − 0,5x² − 0,25x + 1,2 fonksiyonunun x = 0,5'teki türevi. Gerçek değer:

f′(x) = −0,4x³ − 0,45x² − x − 0,25 ⇒ f′(0,5) = **−0,9125** {{neden: Polinomun analitik birinci türevini al ¦ Karşılaştırma için türevi istenen noktada değerlendir}}

**h = 0,5** için: f(0) = 1,2; f(0,5) = 0,925; f(1) = 0,2. {{neden: -}}

| Formül | Değer | Bağıl hata |
|---|---|---|
| İleri: (0,2 − 0,925)/0,5 | −1,45 | %58,9 |
| Geri: (0,925 − 1,2)/0,5 | −0,55 | %39,7 |
| Merkezi: (0,2 − 1,2)/1 | −1,0 | %9,6 |

**h = 0,25** için: f(0,25) = 1,1035156; f(0,75) = 0,6363281. {{neden: -}}

| Formül | Değer | Bağıl hata |
|---|---|---|
| İleri | −1,1546875 | %26,5 |
| Geri | −0,7140625 | %21,7 |
| Merkezi | −0,934375 | %2,4 |

Gözlemler: h yarıya inince ileri ve geri farkların hatası yaklaşık yarıya inmiştir (O(h)); merkezi farkın hatası
0,0875'ten 0,021875'e, yani tam **dörtte bire** inmiştir (O(h²)).

## 3. Daha yüksek doğruluklu formüller

Taylor açılımında daha fazla nokta kullanılırsa hata terimleri sistematik olarak yok edilebilir.

### İleri ve geri O(h²) formüller

Tablonun başında ya da sonunda merkezi fark kullanılamaz. O(h) formülün hata terimindeki f″ yerine ileri fark yaklaşımı
konulursa:

- **İleri O(h²)**: f′(x) ≈ [−f(x + 2h) + 4f(x + h) − 3f(x)]/(2h) {{neden: Üç noktalı ikinci mertebe ileri fark formülünü yaz}}
- **Geri O(h²)**: f′(x) ≈ [3f(x) − 4f(x − h) + f(x − 2h)]/(2h) {{neden: Üç noktalı ikinci mertebe geri fark formülünü yaz}}

### Merkezi O(h⁴) formül

**f′(x) ≈ [−f(x + 2h) + 8f(x + h) − 8f(x − h) + f(x − 2h)]/(12h)** {{neden: Dört noktalı dördüncü mertebe merkezi fark formülünü yaz}}

Aynı örnekte h = 0,25 ile:

| Formül | Değer | Mutlak hata |
|---|---|---|
| İleri O(h²) | −0,859375 | 0,053 |
| Geri O(h²) | −0,878125 | 0,034 |
| Merkezi O(h⁴) | −0,9125 | 0 |

Merkezi O(h⁴) formül sonucu **tam** verir, çünkü hata terimi beşinci türeve bağlıdır ve dördüncü dereceden polinomun
beşinci türevi sıfırdır.

### Formül türetme: belirsiz katsayılar yöntemi

İleri O(h²) formülünü kendimiz türetelim. f′(x) ≈ [a·f(x) + b·f(x + h) + c·f(x + 2h)]/h biçiminde arayalım. Taylor
açılımları:

- f(x + h) = f + hf′ + (h²/2)f″ + … {{neden: Bir adım ilerideki Taylor serisi açılımını yaz}}
- f(x + 2h) = f + 2hf′ + 2h²f″ + … {{neden: İki adım ilerideki Taylor serisi açılımını yaz}}

a·f + b·f(x + h) + c·f(x + 2h) = (a + b + c)f + (b + 2c)hf′ + (b/2 + 2c)h²f″ + … {{neden: Doğrusal bileşimi yazıp aynı türev terimlerini grupla}}

İstediğimiz sonuç yalnızca hf′ olduğundan:

- a + b + c = 0 (f terimi yok olmalı)
- b + 2c = 1 (f′ katsayısı 1 olmalı)
- b/2 + 2c = 0 (f″ terimi yok olmalı)

Üçüncüden b = −4c; ikinciden −4c + 2c = 1 ⇒ c = −1/2, b = 2; birinciden a = −3/2. Sonuç: {{neden: İkinci türev katsayısını sıfırlayan denklemden b değerini çek ¦ Birinci türev katsayısı denkleminde b yerine koy ¦ Denklemden c ve ardından b katsayılarını belirle ¦ Fonksiyon katsayısı toplamının sıfır olmasından a değerini belirle}}

f′(x) ≈ [−3f(x) + 4f(x + h) − f(x + 2h)]/(2h) {{neden: Bulunan katsayıları doğrusal bileşime yerleştirip h'ye böl}}

Kalan ilk terim h³f‴ mertebesindedir; h'ye bölününce hata **O(h²)** olur. Bu yöntemle her nokta kümesi için formül
üretilebilir: k nokta ile genellikle k − 1 Taylor terimi yok edilir.

### e^x ile yakınsama hızı

f(x) = e^x, x = 1 (gerçek f′ = f″ = 2,718282):

| h | İleri O(h) | Merkezi O(h²) | f″ merkezi O(h²) |
|---|---|---|---|
| 0,1 | 2,858842 | 2,722815 | 2,720548 |
| 0,05 | 2,787386 | 2,719415 | 2,718848 |
| Hata oranı | 0,1406/0,0691 ≈ 2,0 | 0,004533/0,001133 ≈ 4,0 | 0,002266/0,000566 ≈ 4,0 |

Hata oranları formüllerin mertebelerini doğrudan doğrular. Sınavda bir formülün mertebesini deneysel olarak göstermek
için bu yöntem kullanılabilir.

### Formül özeti

| Türev | Formül | Hata |
|---|---|---|
| f′ ileri | (f₁ − f₀)/h | O(h) |
| f′ geri | (f₀ − f₋₁)/h | O(h) |
| f′ merkezi | (f₁ − f₋₁)/(2h) | O(h²) |
| f′ ileri | (−f₂ + 4f₁ − 3f₀)/(2h) | O(h²) |
| f′ geri | (3f₀ − 4f₋₁ + f₋₂)/(2h) | O(h²) |
| f′ merkezi | (−f₂ + 8f₁ − 8f₋₁ + f₋₂)/(12h) | O(h⁴) |
| f″ merkezi | (f₁ − 2f₀ + f₋₁)/h² | O(h²) |
| f″ ileri | (f₂ − 2f₁ + f₀)/h² | O(h) |

Burada fₖ = f(x + kh). Her formülde katsayıların toplamı sıfırdır (sabit fonksiyonun türevi sıfır olmalıdır); bu, ezber
kontrolü için kullanışlıdır.

### İkinci türev örneği

Aynı fonksiyonda f″(0,5) = −1,2(0,25) − 0,9(0,5) − 1 = −1,75. Merkezi formül: {{neden: Analitik ikinci türevi istenen noktada değerlendir}}

- h = 0,5: (0,2 − 2·0,925 + 1,2)/0,25 = **−1,80** {{neden: Büyük adım için merkezi ikinci türev formülünü uygula}}
- h = 0,25: (0,6363281 − 1,85 + 1,1035156)/0,0625 = **−1,7625** {{neden: Küçük adım için merkezi ikinci türev formülünü uygula}}

Hata 0,05'ten 0,0125'e, yani dörtte bire inmiştir (O(h²)).

## 4. Adım seçimi: kesme ve yuvarlama hatası

Kesme hatası h küçüldükçe azalır; peki h'yi istediğimiz kadar küçültebilir miyiz? Hayır. Fonksiyon değerleri sonlu
duyarlılıkla (makine epsilonu ya da ölçüm duyarlılığı ε) bilinir. Merkezi farkta pay f(x + h) − f(x − h) iki yakın sayının
farkıdır (1. haftadaki **anlamlı basamak kaybı**) ve bu fark 2h'ye bölünür:

**Toplam hata ≈ ε/h + (h²/6)·|f‴|**

İlk terim h küçüldükçe **büyür**, ikinci terim **küçülür**. Toplamı en küçük yapan adım:

**h_opt = (3ε/|f‴|)^(1/3)** {{neden: Toplam hatayı en küçükleyen optimum adım aralığı formülünü yaz}}

Çift duyarlıkta ε ≈ 2,2×10⁻¹⁶ ve |f‴| ≈ 1 için h_opt ≈ 9×10⁻⁶ civarındadır. İleri farkta (hata ≈ 2ε/h + (h/2)|f″|)
optimum h ≈ 2√(ε/|f″|) ≈ 3×10⁻⁸ olur. {{neden: -}}

**Tablo verisiyle gösterim.** e^x değerleri 4 ondalığa yuvarlanmış olsun; x = 1'de merkezi farkla türev:

| h | Tahmin | Gerçek 2,718282 ile fark |
|---|---|---|
| 0,1 | 2,7230 | 0,0047 |
| 0,01 | 2,7200 | 0,0017 |
| 0,001 | 2,7000 | 0,0183 |
| 0,0001 | 3,0000 | 0,2817 |

h = 0,01'den sonra sonuç **kötüleşir**: değerlerdeki ±0,00005 yuvarlama, 2h'ye bölününce büyür. Ölçülmüş verilerde bu
sorun daha da ciddidir: gürültülü veride türev almak gürültüyü **büyütür**. Bu yüzden gürültülü veriye önce düzgün bir
eğri (11. hafta, regresyon) uydurulur, sonra o eğrinin türevi alınır.

## 5. Richardson ekstrapolasyonu

Hata mertebesi bilinen bir formülü iki farklı adımla uygulayıp sonuçları birleştirerek daha yüksek mertebe elde
edilebilir. D(h) hatası O(h²) olan bir tahmin ise:

D = D(h) + Ch² + O(h⁴), D = D(h/2) + C(h/2)² + O(h⁴) {{neden: Hata açılımını h ve yarı adım için ayrı ayrı yaz}}

C'yi yok edersek:

**D ≈ (4D(h/2) − D(h))/3 = D(h/2) + [D(h/2) − D(h)]/3**  ⇒ hata **O(h⁴)** {{neden: İkinci denklemi dörtle çarpıp ilkini çıkararak Ch² terimini yok et ¦ Başat hata terimi yok edilince dördüncü mertebe doğruluğa geç}}

Genel olarak hata O(hᵖ) ise: D ≈ (2ᵖD(h/2) − D(h))/(2ᵖ − 1). O(h) ileri fark için p = 1: D ≈ 2D(h/2) − D(h). {{neden:  ¦ Genel Richardson formülünde p yerine bir koy}}

**Örnek 1.** Polinom örneğinde merkezi farklar D(0,5) = −1,0, D(0,25) = −0,934375:

D ≈ (4(−0,934375) − (−1,0))/3 = (−3,7375 + 1)/3 = **−0,9125** (tam değer). {{neden: İki farklı adımdaki merkezi fark tahminlerini Richardson formülünde birleştir}}

**Örnek 2.** e^x, x = 1: D(0,1) = 2,7228146, D(0,05) = 2,7194146: {{neden: -}}

D ≈ (4·2,7194146 − 2,7228146)/3 = **2,7182813**; gerçek 2,7182818. Hata 1,1×10⁻³'ten 5×10⁻⁷'ye inmiştir. {{neden: İki tahmini Richardson ekstrapolasyonuyla birleştirip gerçek değerle karşılaştır}}

Richardson ekstrapolasyonu gelecek hafta **Romberg integrasyonunun** temelini oluşturacaktır.

## 6. Eşit aralıklı olmayan veri

Ölçüm noktaları eşit aralıklı değilse, üç noktadan geçen Lagrange polinomunun (9. hafta) türevi alınır:

f′(x) ≈ f₀(2x − x₁ − x₂)/((x₀ − x₁)(x₀ − x₂)) + f₁(2x − x₀ − x₂)/((x₁ − x₀)(x₁ − x₂)) + f₂(2x − x₀ − x₁)/((x₂ − x₀)(x₂ − x₁)) {{neden: Üç noktalı Lagrange interpolasyon polinomunun türevini al}}

Bu formül herhangi bir x'te (yalnızca düğümlerde değil) kullanılabilir ve hatası O(h²) düzeyindedir.

**Örnek.** Toprakta derinlik z = 0; 1,25; 3,75 m için sıcaklık T = 13,5; 12; 10 °C. Yüzeydeki (z = 0) gradyan: {{neden: -}}

- 1. terim: 13,5·(0 − 1,25 − 3,75)/((0 − 1,25)(0 − 3,75)) = 13,5·(−5)/4,6875 = −14,4 {{neden: Eşit aralıklı olmayan türev formülünün birinci terimini değerlendir}}
- 2. terim: 12·(0 − 0 − 3,75)/((1,25)(−2,5)) = 12·(−3,75)/(−3,125) = 14,4 {{neden: Eşit aralıklı olmayan türev formülünün ikinci terimini değerlendir}}
- 3. terim: 10·(0 − 0 − 1,25)/((3,75)(2,5)) = 10·(−1,25)/9,375 = −1,3333 {{neden: Eşit aralıklı olmayan türev formülünün üçüncü terimini değerlendir}}

dT/dz ≈ **−1,3333 °C/m**. Isı akısı q = −k·dT/dz ile hesaplanabilir. {{neden: Üç terimi toplayarak yüzeydeki sıcaklık gradyanını elde et ¦ }}

**Kontrol örneği.** f = x² + x + 1 verisi x = 0, 1, 3 noktalarında (f = 1, 3, 13) verilirse formül x = 1'de tam 3,
x = 0'da tam 1 verir; çünkü veri ikinci dereceden polinomdur.

## 7. Uygulama: konumdan hız ve ivme

Serbest düşmede konum s (m), t = 0, 1, 2, 3, 4 s için 0; 4,9; 19,6; 44,1; 78,4 olsun.

- t = 2'de hız (merkezi): (44,1 − 4,9)/2 = **19,6 m/s**
- t = 2'de ivme: (44,1 − 2·19,6 + 4,9)/1 = **9,8 m/s²**
- t = 0'da hız (ileri O(h²)): (−19,6 + 4·4,9 − 0)/2 = **0**
- t = 4'te hız (geri O(h²)): (3·78,4 − 4·44,1 + 19,6)/2 = **39,2 m/s**

Veri s = 4,9t² polinomundan geldiği için O(h²) formüller burada tam sonuç verir.

## 8. Kısmi türevler

Çok değişkenli fonksiyonlarda her değişken için aynı formüller, diğer değişkenler sabit tutularak uygulanır:

- ∂f/∂x ≈ [f(x + h, y) − f(x − h, y)]/(2h) {{neden: y sabitken x yönünde merkezi fark formülünü uygula}}
- ∂f/∂y ≈ [f(x, y + k) − f(x, y − k)]/(2k) {{neden: x sabitken y yönünde merkezi fark formülünü uygula}}
- ∂²f/∂x∂y ≈ [f(x + h, y + k) − f(x + h, y − k) − f(x − h, y + k) + f(x − h, y − k)]/(4hk) {{neden: Her iki değişkende merkezi fark uygulayarak karma kısmi türevi yaz}}

**Örnek.** f(x, y) = x²y + y³, (1, 2) noktasında h = k = 0,1:

- ∂f/∂x ≈ [(1,21·2 + 8) − (0,81·2 + 8)]/0,2 = (2,42 − 1,62)/0,2 = **4,0** (gerçek 2xy = 4; f, x'e göre ikinci dereceden olduğu için tam)
- ∂f/∂y ≈ [(2,1 + 9,261) − (1,9 + 6,859)]/0,2 = 2,602/0,2 = **13,01** (gerçek x² + 3y² = 13; hata (k²/6)·6 = 0,01) {{neden: y yönündeki merkezi fark formülünde fonksiyon değerlerini yerine koy}}

Bu yaklaşımlar 5. haftadaki Newton–Raphson sistemlerinde Jacobi matrisini sayısal olarak kurmak için de kullanılır.
8. haftadaki Liebmann yöntemindeki beş noktalı Laplace şablonu da aslında x ve y yönündeki iki ikinci türev formülünün
toplamıdır.

## 9. Pratikte formül seçimi

| Durum | Önerilen yaklaşım |
|---|---|
| Fonksiyon formülü var, iç nokta | Merkezi fark; gerekirse Richardson |
| Tablo verisi, iç nokta | Merkezi O(h²), yeterli nokta varsa O(h⁴) |
| Tablonun ilk noktası | İleri O(h²) (üç nokta) |
| Tablonun son noktası | Geri O(h²) (üç nokta) |
| Eşit olmayan aralık | Lagrange polinomunun türevi |
| Gürültülü ölçüm | Önce regresyon ya da düzgünleştirme, sonra türev |

**Sınır noktalarına dikkat.** Bir tablonun ilk ve son noktasında yalnızca O(h) formül kullanılırsa, iç noktalardaki
O(h²) doğruluk sınırlarda kaybolur. Bu yüzden sınırlarda da üç noktalı O(h²) formüller tercih edilir; böylece tüm tablo
boyunca aynı mertebe korunur.

**Türev ile integral arasındaki fark.** Sayısal integral (gelecek hafta) bir toplama işlemidir ve verideki rastgele
hataları ortalayarak **sönümler**. Sayısal türev ise farka dayanır ve hataları **büyütür**. Bu yüzden integral sayısal
olarak "iyi huylu", türev "kötü huylu" bir işlem olarak bilinir. Ölçüm verisinden türev alınacaksa veri toplama aşamasında
duyarlılığın yüksek tutulması ve adımın çok küçük seçilmemesi gerekir.

## Özet

- İleri/geri fark O(h), merkezi fark O(h²); ikinci türev merkezi formülü O(h²).
- Daha fazla nokta kullanan formüller: ileri/geri O(h²), merkezi O(h⁴).
- Katsayıların toplamı sıfırdır; formül ezberinde kontrol aracıdır.
- h çok küçülürse yuvarlama hatası baskın olur: toplam hata ≈ ε/h + Ch²; optimum h vardır.
- Gürültülü veride türev gürültüyü büyütür; önce regresyonla düzgünleştirmek gerekir.
- Richardson: O(h²) formül için D ≈ (4D(h/2) − D(h))/3 ⇒ O(h⁴). {{neden: -}}
- Eşit olmayan aralıkta Lagrange polinomunun türevi kullanılır.

## Sınavda nasıl çıkar?

- Verilen fonksiyon ya da tabloda ileri, geri, merkezi farkla türev ve hata yüzdesi hesabı.
- Taylor serisinden bir formül türetip hata mertebesini gösterme.
- Richardson ekstrapolasyonuyla iki tahmini birleştirme.
- Adım küçüldükçe hatanın önce azalıp sonra artmasını açıklama.
