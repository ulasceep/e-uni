# Sayısal İntegral

Belirli integral, mühendislikte toplam miktarı ölçer: hız eğrisinin altından alınan yol, kuvvet–yer değiştirme
eğrisinden iş, debi ölçümlerinden toplam akış, kesit eğrisinden alan ve moment. İntegralin analitik olarak alınamadığı
(örneğin e^(−x²)) ya da fonksiyonun yalnızca ölçülmüş tablo değerleriyle bilindiği durumlarda **sayısal integral**
(kuadratür) kullanılır. Temel fikir basittir: fonksiyonu integrali kolay alınan bir polinomla yaklaşıkla, polinomun
integralini al.

## 1. Newton–Cotes formülleri

Eşit aralıklı noktalardan geçen interpolasyon polinomunun (9. hafta) integrali alınarak elde edilen formüllere
**Newton–Cotes** formülleri denir.

- **Kapalı** formüller aralığın uç noktalarını kullanır (yamuk, Simpson).
- **Açık** formüller uç noktaları kullanmaz (orta nokta kuralı); uçta tekillik olan integrallerde ve diferansiyel
  denklem çözümünde işe yarar.

| Polinom derecesi | Formül | Nokta sayısı |
|---|---|---|
| 1 | Yamuk | 2 |
| 2 | Simpson 1/3 | 3 |
| 3 | Simpson 3/8 | 4 |

## 2. Yamuk kuralı

İki noktadan geçen doğrunun altındaki alan:

**I ≈ (b − a)·[f(a) + f(b)]/2** {{neden: Aralık genişliğini uç değerlerin ortalamasıyla çarparak yamuk alanını yaz}}

Hata: **Eₜ = −[(b − a)³/12]·f″(ξ)**. Doğrusal fonksiyonlar için tamdır.

### Çözümlü örnek (tek uygulama)

f(x) = 0,2 + 25x − 200x² + 675x³ − 900x⁴ + 400x⁵, [0; 0,8]. Analitik değer **1,640533**. {{neden: -}}

f(0) = 0,2; f(0,8) = 0,232 ⇒ I ≈ 0,8·(0,2 + 0,232)/2 = **0,1728**. Hata 1,4677 (%89,5). Fonksiyon aralık içinde büyük
değerler aldığı için tek doğru çok kötü bir yaklaşımdır. {{neden: Fonksiyonu alt sınır noktasında değerlendir ¦ Fonksiyonu üst sınır noktasında değerlendir ¦ Uç değerleri tek yamuk kuralı formülünde yerine koy}}

Hata tahmini: f″'nin aralıktaki ortalaması [f′(0,8) − f′(0)]/0,8 = −60 ⇒ Eₐ ≈ −(0,8³/12)(−60) = 2,56. Mertebe olarak
gerçek hatayla uyumludur (ortalama f″ kullanıldığı için kaba bir tahmindir). {{neden:  ¦ Ortalama ikinci türevi yamuk kuralı hata formülüne yerleştir}}

### Yamuk kuralının türetilmesi

(a, f(a)) ve (b, f(b)) noktalarından geçen doğru f₁(x) = f(a) + [(f(b) − f(a))/(b − a)](x − a)'dır. İntegrali:

∫ₐᵇ f₁(x)dx = f(a)(b − a) + [(f(b) − f(a))/(b − a)]·(b − a)²/2 = (b − a)·[f(a) + f(b)]/2 {{neden: İki noktadan geçen doğrunun integralini alıp sadeleştir}}

Geometrik olarak bu, paralel kenarları f(a) ve f(b), yüksekliği (b − a) olan yamuğun alanıdır. Hata terimi, interpolasyon
hata formülünün (9. hafta) integrali alınarak bulunur.

### Orta nokta kuralı (açık formül)

Uç noktalar yerine aralığın ortasındaki değer kullanılır: I ≈ (b − a)·f((a + b)/2). Hatası **Eₜ = +[(b − a)³/24]f″(ξ)**,
yani yamuğun hatasının yaklaşık **yarısı kadar ve ters işaretlidir**. ∫₀¹ e^x dx = 1,718282 için n = 2 (h = 0,5):

- Bileşik orta nokta: 0,5·(e^0,25 + e^0,75) = 0,5·(1,284025 + 2,117000) = **1,700513** (hata −0,0178) {{neden: Alt aralıkların orta noktalarındaki fonksiyon değerlerini toplayıp h ile çarp}}
- Bileşik yamuk: **1,753931** (hata +0,0357)

Bu ters işaretli hata ilişkisi, iki tahminin ağırlıklı ortalamasının ((2·orta + yamuk)/3) Simpson kuralını vermesinin
nedenidir.

### Bileşik yamuk kuralı

Aralık n eşit parçaya (h = (b − a)/n) bölünür ve her parçaya yamuk uygulanır:

**I ≈ (h/2)·[f₀ + 2(f₁ + f₂ + … + fₙ₋₁) + fₙ]** {{neden: Tüm alt aralıklardaki yamuk alanlarını toplayarak bileşik kuralı yaz}}

Hata: **Eₐ ≈ −[(b − a)h²/12]·f̄″** ⇒ **O(h²)**: n iki katına çıkınca hata yaklaşık dörtte bire iner. {{neden: Bileşik yamuk kuralının kesme hatası ifadesini yaz ¦ }}

Aynı polinom için:

| n | h | I | Gerçek hata |
|---|---|---|---|
| 1 | 0,8 | 0,1728 | 1,4677 |
| 2 | 0,4 | 1,0688 | 0,5717 |
| 4 | 0,2 | 1,4848 | 0,1557 |
| 8 | 0,1 | 1,6008 | 0,0397 |

n = 4 için değerler f(0) = 0,2; f(0,2) = 1,288; f(0,4) = 2,456; f(0,6) = 3,464; f(0,8) = 0,232: {{neden: -}}

I ≈ (0,2/2)·[0,2 + 2(1,288 + 2,456 + 3,464) + 0,232] = 0,1·14,848 = **1,4848** {{neden: İç noktaları ikiyle ağırlıklandırıp bileşik yamuk kuralını uygula}}

Son satırlarda hata oranı 0,1557/0,0397 ≈ 3,9 olup O(h²) davranışını doğrular.

## 3. Simpson 1/3 kuralı

Üç noktadan (a, orta nokta, b) geçen paraboliğin integrali, h = (b − a)/2:

**I ≈ (h/3)·[f₀ + 4f₁ + f₂]** {{neden: Üç noktadan geçen parabolün integralinden Simpson bir bölü üç kuralını yaz}}

Hata: **Eₜ = −(h⁵/90)·f⁽⁴⁾(ξ)**. İkinci dereceden polinomdan türetildiği halde **üçüncü dereceden polinomlar için de
tamdır** (simetri nedeniyle bir mertebe kazanılır).

Örnek (n = 2, h = 0,4): I ≈ (0,4/3)(0,2 + 4·2,456 + 0,232) = **1,367467**; hata 0,2731 (%16,6). Aynı nokta sayısındaki
yamuktan (1,0688) çok daha iyidir. {{neden: Uç ve orta nokta değerlerini Simpson formülünde yerine koy}}

### Bileşik Simpson 1/3

n **çift** olmalıdır:

**I ≈ (h/3)·[f₀ + 4(f₁ + f₃ + … + fₙ₋₁) + 2(f₂ + f₄ + … + fₙ₋₂) + fₙ]** {{neden: Tek indisli terimleri dörtle, çift iç terimleri ikiyle ağırlıklandır}}

Hata: **Eₐ ≈ −[(b − a)h⁴/180]·f̄⁽⁴⁾** ⇒ **O(h⁴)**. {{neden: Bileşik Simpson kuralının kesme hatası formülünü yaz ¦ Hatanın adım aralığının dördüncü kuvvetiyle orantılı olduğunu belirt}}

Örnek (n = 4, h = 0,2):

I ≈ (0,2/3)[0,2 + 4(1,288 + 3,464) + 2(2,456) + 0,232] = (0,2/3)(24,352) = **1,623467**; hata 0,01707 (%1,04). {{neden: Beş düğüm değerini bileşik Simpson formülünde yerine koy}}

## 4. Simpson 3/8 kuralı

Dört noktadan geçen kübiğin integrali, h = (b − a)/3:

**I ≈ (3h/8)·[f₀ + 3f₁ + 3f₂ + f₃]** {{neden: Dört noktadan geçen kübik polinomun integralini yaz}}

Hata: **Eₜ = −(3h⁵/80)·f⁽⁴⁾(ξ)**. Doğruluğu Simpson 1/3 ile aynı mertebededir; asıl kullanımı **tek sayıda aralık**
olduğunda devreye girmesidir.

Örnek (h = 0,8/3): f(0,26667) = 1,432724; f(0,53333) = 3,487177 ⇒ I ≈ (3·0,26667/8)(0,2 + 3·1,432724 + 3·3,487177 + 0,232)
= **1,519170**. {{neden: Fonksiyonu birinci iç düğümde değerlendir ¦ Fonksiyonu ikinci iç düğümde değerlendir ¦ Dört nokta değerini Simpson üç bölü sekiz kuralında yerine koy}}

**Tek sayıda aralık.** n = 5 (h = 0,16) ise ilk iki aralığa Simpson 1/3, son üç aralığa Simpson 3/8 uygulanır:

f = 0,2; 1,296919; 1,743393; 3,186015; 3,181929; 0,232 {{neden: -}}

I ≈ (0,16/3)(0,2 + 4·1,296919 + 1,743393) + (3·0,16/8)(1,743393 + 3·3,186015 + 3·3,181929 + 0,232) = **1,645077** {{neden: İlk iki aralığa bir bölü üç, son üç aralığa üç bölü sekiz uygula}}

Hata yaklaşık %0,28'dir.

### Tablo verisinin integrali

Bir aracın hızı (m/s) t = 0, 2, 4, 6, 8, 10 s için 0, 10, 18, 24, 28, 30 olarak ölçülmüş olsun. Alınan yol:

- Bileşik yamuk (n = 5): (2/2)[0 + 2(10 + 18 + 24 + 28) + 30] = **190 m**
- Simpson 1/3 (ilk 2 aralık) + Simpson 3/8 (son 3 aralık): (2/3)(0 + 40 + 18) + (6/8)(18 + 72 + 84 + 30) = 38,667 + 153 = **191,67 m** {{neden: -}}

Gerçek fonksiyon bilinmediğinden hangisinin daha doğru olduğunu kesin bilemeyiz; ancak veri düzgün bir eğriyse Simpson
tahmini genellikle daha güvenilirdir.

### Eşit olmayan aralıklar

Ölçümler eşit aralıklı değilse her aralığa ayrı yamuk uygulanır:

I ≈ Σ (xᵢ₊₁ − xᵢ)·(fᵢ + fᵢ₊₁)/2 {{neden: Her alt aralığın genişliğiyle ortalama yüksekliğini çarpıp topla}}

Örnek: x = 0, 1, 3, 4 ve f = 1, 2, 3, 2 ⇒ I ≈ 1·1,5 + 2·2,5 + 1·2,5 = **9**. Ardışık iki aralık eşitse o kısma
Simpson 1/3, üç aralık eşitse Simpson 3/8 uygulanarak doğruluk artırılabilir. {{neden:  ¦ Farklı genişlikteki üç yamuğun alanlarını topla}}

## 5. Gerekli alt aralık sayısının belirlenmesi

Hata üst sınırlarından istenen doğruluk için n bulunabilir:

- Bileşik yamuk: |E| ≤ (b − a)³·M₂/(12n²), M₂ = max|f″|
- Bileşik Simpson: |E| ≤ (b − a)⁵·M₄/(180n⁴), M₄ = max|f⁽⁴⁾|

**Örnek.** ∫₀¹ e^x dx, |E| ≤ 10⁻⁴. M₂ = M₄ = e. {{neden:  ¦ Aralıktaki en büyük ikinci ve dördüncü türev sınırını belirle}}

- Yamuk: n² ≥ e/(12·10⁻⁴) = 2265 ⇒ n ≥ 47,6 ⇒ **n = 48** {{neden: Yamuk hata sınırından n² için alt sınırı yaz ¦ İki tarafın karekökünü al ¦ Alt aralık sayısı tam olacağından yukarı yuvarla}}
- Simpson: n⁴ ≥ e/(180·10⁻⁴) = 151 ⇒ n ≥ 3,51 ⇒ **n = 4** (çift olmalı) {{neden: Simpson hata sınırından n⁴ için alt sınırı yaz ¦ İki tarafın dördüncü dereceden kökünü al ¦ Simpson kuralı için en küçük çift tam sayıya yuvarla}}

Simpson aynı doğruluğu on kat daha az fonksiyon değerlendirmesiyle sağlar.

## 6. Romberg integrasyonu

Bileşik yamuğun hatası h'nin **çift kuvvetleri** biçiminde açılır (Euler–Maclaurin): E = c₁h² + c₂h⁴ + c₃h⁶ + …
Bu nedenle geçen haftaki **Richardson ekstrapolasyonu** art arda uygulanabilir:

**I_{j,k} = [4^(k−1)·I_{j+1,k−1} − I_{j,k−1}]/(4^(k−1) − 1)** {{neden: Richardson ekstrapolasyonu ile bir üst doğruluk sütununu kur}}

- k = 2: (4·I(h/2) − I(h))/3 ⇒ O(h⁴) (bu, Simpson 1/3'e eşittir) {{neden: Genel Romberg formülünde ilk ekstrapolasyonu uygula ¦ }}
- k = 3: (16·I − I)/15 ⇒ O(h⁶) {{neden: Genel Romberg formülünde bir üst ekstrapolasyonu uygula ¦ Hata mertebesi iki derece daha iyileşir}}
- k = 4: (64·I − I)/63 ⇒ O(h⁸) {{neden: Genel Romberg formülünde dördüncü sütun katsayılarını yaz ¦ Hata mertebesi iki derece daha iyileşir}}

**Örnek** (polinom, [0; 0,8]):

| n | Yamuk O(h²) | O(h⁴) | O(h⁶) |
|---|---|---|---|
| 1 | 0,1728 | | |
| 2 | 1,0688 | 1,367467 | |
| 4 | 1,4848 | 1,623467 | **1,640533** |

O(h⁴) sütunu: (4·1,0688 − 0,1728)/3 = 1,367467; (4·1,4848 − 1,0688)/3 = 1,623467.
O(h⁶): (16·1,6234667 − 1,3674667)/15 = **1,640533**, yani analitik değer. Yalnızca 5 fonksiyon değeriyle tam sonuç
elde edildi. {{neden: İlk iki yamuk tahminine Romberg ekstrapolasyonu uygula ¦ Sonraki iki yamuk tahminine aynı ekstrapolasyonu uygula ¦ İki O(h⁴) tahminini birleştirerek üst sütuna geç}}

Durdurma ölçütü: köşegendeki ardışık iki değerin bağıl farkı istenen toleransın altına inince durulur.

## 7. Gauss kuadratürü

Newton–Cotes formülleri **eşit aralıklı** noktaları kullanır. Noktaların yerini de serbest bırakırsak aynı sayıda
noktayla daha yüksek doğruluk elde ederiz. n noktalı **Gauss–Legendre** formülü 2n − 1 dereceye kadar polinomları
tam integre eder.

[−1, 1] aralığında:

| Nokta | Düğümler xᵢ | Ağırlıklar cᵢ | Tam olduğu derece |
|---|---|---|---|
| 2 | ±1/√3 = ±0,577350 | 1, 1 | 3 |
| 3 | 0; ±√0,6 = ±0,774597 | 8/9; 5/9, 5/9 | 5 |

**Aralık dönüşümü.** [a, b] için x = (b + a)/2 + [(b − a)/2]·t, dx = [(b − a)/2]dt:

**∫ₐᵇ f(x)dx ≈ [(b − a)/2]·Σcᵢ·f((b + a)/2 + [(b − a)/2]tᵢ)** {{neden: Genel aralığı standart aralığa doğrusal dönüşümle taşı}}

**İki noktalı türetme.** c₀f(x₀) + c₁f(x₁) formülünün f = 1, x, x², x³ için tam olması istenir:

- c₀ + c₁ = 2 {{neden: Sabit fonksiyonun integralini tam verecek ağırlık koşulunu yaz}}
- c₀x₀ + c₁x₁ = 0 {{neden: Birinci derece terimin integralini tam verecek koşulu yaz}}
- c₀x₀² + c₁x₁² = 2/3 {{neden: İkinci derece terimin integralini tam verecek koşulu yaz}}
- c₀x₀³ + c₁x₁³ = 0 {{neden: Üçüncü derece terimin integralini tam verecek koşulu yaz}}

Çözüm: c₀ = c₁ = 1, x₀ = −1/√3, x₁ = 1/√3. {{neden: Dört denklemli sistemi çözerek ağırlık ve düğümleri bul}}

**Örnek.** Polinom için [0; 0,8]: x = 0,4 + 0,4t.

- 2 nokta: 0,4·[f(0,4 − 0,4/√3) + f(0,4 + 0,4/√3)] = **1,822578** (hata %11)
- 3 nokta: **1,640533** (tam, çünkü 5. derece polinom 3 noktalı Gauss ile tam integre edilir)

**Örnek.** ∫₀¹ e^(−x²) dx = 0,746824 (analitik ifadesi yoktur; hata fonksiyonuyla ifade edilir):

| Yöntem | Fonksiyon değeri sayısı | Sonuç |
|---|---|---|
| Yamuk n = 4 | 5 | 0,742984 |
| Simpson n = 4 | 5 | 0,746855 |
| Romberg O(h⁶) | 5 | 0,746834 |
| Gauss 2 nokta | 2 | 0,746595 |
| Gauss 3 nokta | 3 | 0,746815 |

Gauss formülleri fonksiyonun formülü bilindiğinde çok verimlidir; ancak tablo verisinde kullanılamaz, çünkü düğümler
özel noktalardadır.

## 8. Uygulamada dikkat edilecekler

- **Uçta tekillik**: ∫₀¹ dx/√x gibi integrallerde f(0) tanımsızdır; kapalı formüller kullanılamaz. Açık formüller
  (orta nokta, Gauss) ya da değişken dönüşümü (x = t²) kullanılır.
- **Sonsuz aralık**: ∫₁^∞ f(x)dx için x = 1/t dönüşümüyle aralık [0, 1]'e taşınır.
- **Salınımlı ya da hızlı değişen fonksiyonlar**: Sabit h yerine, hatanın büyük olduğu bölgelerde aralığı otomatik
  küçülten **uyarlamalı (adaptif) kuadratür** kullanılır. Her alt aralıkta iki farklı tahmin (örneğin h ve h/2 ile
  Simpson) karşılaştırılır; fark toleranstan büyükse aralık ikiye bölünür.
- **Ölçüm verisi**: Gauss ve Romberg için fonksiyon istenen noktalarda hesaplanabilmelidir; tablo verisinde bileşik
  yamuk ve Simpson kullanılır.

### Bileşik Simpson için algoritma

1. n çift mi kontrol et; değilse son üç aralık için 3/8 kuralını planla.
2. h = (b − a)/n; toplam = f(a) + f(b).
3. Tek indisli noktalar için toplam += 4f(xᵢ); çift indisli iç noktalar için toplam += 2f(xᵢ).
4. I = h·toplam/3.

## 9. Yöntem karşılaştırması

| Yöntem | Hata mertebesi | Tam olduğu derece | Koşul |
|---|---|---|---|
| Bileşik yamuk | O(h²) | 1 | Her n |
| Bileşik Simpson 1/3 | O(h⁴) | 3 | n çift |
| Simpson 3/8 | O(h⁴) | 3 | n, 3'ün katı |
| Romberg | O(h²ᵏ) | artan | Fonksiyon gerekli |
| Gauss–Legendre n nokta | — | 2n − 1 | Fonksiyon gerekli |

## Özet

- Yamuk: (b − a)(f(a) + f(b))/2; bileşik hata O(h²).
- Simpson 1/3: (h/3)(f₀ + 4f₁ + f₂); n çift; bileşik hata O(h⁴); kübiklerde tam.
- Simpson 3/8: (3h/8)(f₀ + 3f₁ + 3f₂ + f₃); tek sayıda aralıkta 1/3 ile birlikte kullanılır.
- Hata sınırlarından gerekli n hesaplanır.
- Romberg: yamuk + art arda Richardson; (4ᵏ⁻¹I₂ − I₁)/(4ᵏ⁻¹ − 1).
- Gauss–Legendre: n nokta ile 2n − 1 dereceye kadar tam; [a, b] dönüşümü gerekir.

## Sınavda nasıl çıkar?

- Verilen fonksiyon ya da tabloda bileşik yamuk ve Simpson hesabı, yüzde hata.
- İstenen doğruluk için gereken alt aralık sayısı.
- Romberg tablosu doldurma.
- İki ya da üç noktalı Gauss–Legendre ile aralık dönüşümü yapıp integral hesabı.
