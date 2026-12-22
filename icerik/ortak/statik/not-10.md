# Ağırlık Merkezi, Kütle Merkezi ve Sentroid

Şimdiye kadar cisimlerin ağırlığını tek bir tekil kuvvet olarak gösterdik ve bu kuvveti "ağırlık merkezinden" geçirdik. Bu hafta o noktanın nasıl bulunduğunu öğreniyoruz. Ağırlık merkezi, kütle merkezi ve sentroid kavramları statikte yalnızca ağırlığı yerleştirmek için değil, yayılı yüklerin bileşkesini bulmak, kesitlerin eğilme davranışını incelemek (13. hafta) ve dönel cisimlerin hacim ile yüzey alanını hesaplamak için de kullanılır.

## 1. Üç kavram ve aralarındaki fark

Bir cisim sonsuz sayıda küçük parçacıktan oluşur. Her parçacığa bir ağırlık etkir; bu ağırlıklar birbirine paralel kuvvetlerdir. 5. haftada öğrendiğimiz gibi paralel kuvvetler tek bir bileşke kuvvete indirgenebilir. Bu bileşkenin geçtiği noktaya **ağırlık merkezi (G)** denir.

- **Ağırlık merkezi**: Cismin toplam ağırlığının etki ettiği nokta. Konumu, ağırlık dağılımına bağlıdır.
- **Kütle merkezi**: Kütlenin ortalama konumu. Yer çekimi ivmesi cisim boyunca sabit kabul edilirse (mühendislik yapılarının hepsinde bu kabul geçerlidir) ağırlık merkezi ile kütle merkezi çakışır.
- **Sentroid (geometrik merkez)**: Yalnızca geometriye bağlı noktadır; hacim, alan ya da çizgi için tanımlanır. Cisim **homojen** ise (yoğunluk her yerde aynıysa) kütle merkezi ile sentroid çakışır.

Kısacası: düzgün yer çekimi alanında ağırlık merkezi = kütle merkezi; homojen cisimde bunlar ayrıca sentroid ile aynı noktadır. Farklı malzemelerden yapılmış bir parçada (örneğin yarısı çelik, yarısı alüminyum bir çubukta) kütle merkezi ağır malzemeye doğru kayar ve sentroidden ayrılır.

> 💡 Sentroid bir "geometri" kavramı, kütle merkezi bir "malzeme" kavramıdır. Soruda yoğunluk farkı yoksa ikisini aynı nokta olarak kullanabilirsiniz.

## 2. Tanım bağıntıları

Bir koordinat eksenine göre ağırlık merkezinin x koordinatı, ağırlıkların o eksene göre momentlerinin toplamının toplam ağırlığa bölümüdür:

```
x̄ = ∫ x dW / ∫ dW      ȳ = ∫ y dW / ∫ dW      z̄ = ∫ z dW / ∫ dW
```

Homojen cisim için dW = ρ g dV olduğundan ρg sadeleşir ve hacim sentroidi elde edilir:

```
x̄ = ∫ x dV / V        (hacim)
x̄ = ∫ x dA / A        (alan, ince levha)
x̄ = ∫ x dL / L        (çizgi, ince tel)
```

Burada x, küçük elemanın (dV, dA veya dL) **kendi sentroidinin** koordinatıdır. Pay kısmındaki ∫ x dA ifadesine alanın y eksenine göre **birinci momenti** (statik moment) denir ve Q_y ile gösterilir. Benzer şekilde Q_x = ∫ y dA = ȳ·A olur.

> ⚠️ Birinci moment işaretli bir büyüklüktür. Sentroidden geçen bir eksene göre birinci moment sıfırdır. Bu özellik, sentroidi bulduktan sonra sonucu sınamak için kullanılabilir.

## 3. Simetri kuralları

Hesaba başlamadan önce simetriye bakmak işi çok kısaltır:

- Alanın bir simetri ekseni varsa sentroid bu eksen üzerindedir.
- İki simetri ekseni varsa sentroid bu eksenlerin kesişimindedir (dikdörtgen, daire, I kesit gibi).
- Bir merkeze göre simetrik (nokta simetrik) şekillerde sentroid o merkezdedir.

Örneğin simetrik bir T kesitinde sentroid düşey simetri ekseni üzerindedir; yalnızca ȳ hesaplanır.

## 4. Sık kullanılan şekillerin sentroidleri

Aşağıdaki değerler integrasyonla elde edilir ve bileşik cisim hesaplarında hazır kullanılır.

| Şekil | Alan / uzunluk / hacim | Sentroid konumu |
|---|---|---|
| Dikdörtgen (b × h) | b·h | tabandan h/2 |
| Üçgen (taban b, yükseklik h) | b·h/2 | tabandan h/3 |
| Yarım daire alanı (yarıçap r) | πr²/2 | çaptan 4r/(3π) |
| Çeyrek daire alanı | πr²/4 | her iki kenardan 4r/(3π) |
| Yarım daire yayı (tel) | πr | çaptan 2r/π |
| Çeyrek daire yayı | πr/2 | her iki yarıçaptan 2r/π |
| Parabolik dış alan y = kx², 0 ≤ x ≤ a | ah/3 | x̄ = 3a/4, ȳ = 3h/10 |
| Koni (dolu) | πr²h/3 | tabandan h/4 |
| Yarım küre (dolu) | 2πr³/3 | düz yüzden 3r/8 |
| Yarım küre kabuğu (ince) | 2πr² | düz yüzden r/2 |

> 💡 Üçgende sentroid tabandan h/3, tepeden 2h/3 uzaklıktadır. Yarım dairede 4r/(3π) ≈ 0,424r; yarım daire yayında 2r/π ≈ 0,637r. Yay, alandan daha uzakta kalır çünkü tel malzemesinin tamamı çevrededir.

## 5. İntegrasyonla sentroid bulma

İntegrasyonda en önemli karar, **diferansiyel elemanın seçimidir**. Alan için genellikle ince düşey ya da yatay şerit seçilir. Düşey şerit için:

- dA = y dx (y, eğrinin o x'teki yüksekliği)
- Şeridin sentroidi: x_el = x, y_el = y/2

Bu durumda:

```
x̄ = ∫ x·y dx / ∫ y dx         ȳ = ∫ (y/2)·y dx / ∫ y dx
```

### Çözümlü örnek 1: Parabol altındaki alan

y = x² eğrisi, x ekseni ve x = 2 m doğrusu arasındaki alanın sentroidini bulalım. (Alan, orijinden başlayıp x = 2'de y = 4 m yüksekliğe ulaşan eğrinin altında kalan bölgedir.)

Düşey şerit: dA = x² dx.

- A = ∫₀² x² dx = 8/3 = 2,667 m² {{neden: Parabol denkleminin sınırlar arasında belirli integralini alarak A alanını bul}}
- Q_y = ∫₀² x·x² dx = x⁴/4 |₀² = 4 m³ ⇒ x̄ = 4/(8/3) = **1,5 m** {{neden: Düşey şerit alanını x uzaklığıyla çarpıp integre ederek Q_y statik momentini bul ¦ Q_y statik momentini toplam A alanına bölerek x̄ koordinatını bul}}
- Q_x = ∫₀² (x²/2)·x² dx = x⁵/10 |₀² = 3,2 m³ ⇒ ȳ = 3,2/(8/3) = **1,2 m** {{neden: Düşey şeridin orta yüksekliğini alanıyla çarpıp integre ederek Q_x momentini bul ¦ Q_x statik momentini toplam A alanına bölerek ȳ koordinatını bul}}

Sağlama: Tablodaki formül x̄ = 3a/4 = 3·2/4 = 1,5 m ve ȳ = 3h/10 = 3·4/10 = 1,2 m verir. {{neden: -}}

Yorum: Alanın büyük kısmı sağ tarafta toplandığı için x̄, aralığın ortasından (1 m) sağa kaymıştır; aynı nedenle ȳ, en büyük yüksekliğin (4 m) yarısından küçüktür.

### Çizgi ve hacim integralleri

Bir tel için dL = √(1 + (dy/dx)²) dx yazılır. Dönel bir hacim için ise ince disk seçilir: dV = π y² dx ve diskin sentroidi eksen üzerinde x'tedir. Bu yolla dolu koninin sentroidinin tepeden 3h/4 (tabandan h/4) olduğu gösterilir: tepeden x uzaklıktaki diskin yarıçapı rx/h olduğundan

```
x̄ = ∫₀ʰ x·π(rx/h)² dx / ∫₀ʰ π(rx/h)² dx = (h⁴/4)/(h³/3) = 3h/4
```

## 6. Bileşik cisimler

Gerçek parçalar çoğunlukla dikdörtgen, üçgen, daire gibi basit şekillerin birleşimidir. Bu durumda integral, toplam hâline gelir:

```
x̄ = Σ xᵢ Aᵢ / Σ Aᵢ         ȳ = Σ yᵢ Aᵢ / Σ Aᵢ
```

Adımlar:

1. Cismi bilinen şekillere ayırın; bir referans eksen takımı seçin.
2. Her parçanın alanını (hacmini, uzunluğunu) ve sentroid koordinatlarını yazın.
3. **Delik ve boşlukları negatif alan** olarak alın.
4. Bir tablo kurun: Aᵢ, xᵢ, yᵢ, xᵢAᵢ, yᵢAᵢ.
5. Toplamları bölün.

> ⚠️ Parça sentroidlerini her zaman **aynı referans eksenlere** göre yazın. Bir parçanın sentroidini kendi köşesinden, diğerininkini genel orijinden ölçmek en sık yapılan hatadır.

### Çözümlü örnek 2: T kesit

Bir T kesit, 200 mm genişliğinde ve 20 mm kalınlığında yatay bir başlık ile bunun altında ortalanmış, 20 mm kalınlığında ve 180 mm yüksekliğinde düşey bir gövdeden oluşur. Toplam yükseklik 200 mm'dir. Referans ekseni gövdenin alt ucundan geçen yatay eksen olsun.

| Parça | A (mm²) | y (mm) | y·A (mm³) |
|---|---|---|---|
| Gövde 20 × 180 | 3600 | 90 | 324 000 |
| Başlık 200 × 20 | 4000 | 190 | 760 000 |
| Toplam | 7600 | | 1 084 000 |

ȳ = 1 084 000 / 7600 = **142,6 mm** (alttan). Simetriden x̄ kesitin orta ekseni üzerindedir.

Sentroid, başlığa yakındır çünkü alanın yarıdan fazlası başlıktadır.

### Çözümlü örnek 3: Delikli levha

120 mm × 80 mm dikdörtgen bir levhanın sol alt köşesi orijindedir (uzun kenar x ekseni boyunca). Levhada merkezi (90, 50) mm noktasında olan 20 mm yarıçaplı dairesel bir delik açılmıştır.

| Parça | A (mm²) | x (mm) | y (mm) |
|---|---|---|---|
| Dikdörtgen | 9600 | 60 | 40 |
| Delik | −1256,6 | 90 | 50 |
| Toplam | 8343,4 | | |

- x̄ = (9600·60 − 1256,6·90)/8343,4 = (576 000 − 113 097)/8343,4 = **55,5 mm** {{neden: Delik alanının momentini levhadan çıkarıp net alana bölerek x̄ koordinatını bul}}
- ȳ = (9600·40 − 1256,6·50)/8343,4 = (384 000 − 62 832)/8343,4 = **38,5 mm** {{neden: Delik alanının x ekseni momentini levhadan çıkarıp net alana bölerek ȳ koordinatını bul}}

Delik sağ üst bölgede olduğu için sentroid levhanın merkezinden (60, 40) sol alta doğru kaymıştır. Bu, sonucu sezgisel olarak sınamanın iyi bir yoludur.

### Çözümlü örnek 4: Bükülmüş tel

İnce, homojen bir tel orijinde bükülmüştür: bir kolu x ekseni boyunca 0,6 m, diğer kolu y ekseni boyunca 0,4 m uzanır.

- L = 0,6 + 0,4 = 1,0 m {{neden: İki doğru parçanın uzunluklarını toplayarak toplam tel uzunluğunu bul}}
- x̄ = (0,6·0,3 + 0,4·0)/1,0 = **0,18 m** {{neden: Parça uzunluklarıyla orta nokta x koordinatlarını çarpıp toplam uzunluğa böl}}
- ȳ = (0,6·0 + 0,4·0,2)/1,0 = **0,08 m** {{neden: Parça uzunluklarıyla orta nokta y koordinatlarını çarpıp toplam uzunluğa böl}}

Sentroid (0,18; 0,08) noktasında, yani telin üzerinde değil, iki kol arasındaki boşluktadır. Bu, sentroidin malzeme üzerinde olmak zorunda olmadığını gösterir.

### Çözümlü örnek 5: Silindir ve yarım küre

Dolu, homojen bir parça 0,1 m yarıçaplı ve 0,3 m yüksekliğinde bir silindir ile bunun üst yüzüne oturan aynı yarıçaplı bir yarım küreden oluşur. z ekseni simetri ekseni, z = 0 silindirin tabanıdır.

| Parça | V (m³) | z (m) |
|---|---|---|
| Silindir | π·0,1²·0,3 = 0,009425 | 0,15 |
| Yarım küre | 2π·0,1³/3 = 0,002094 | 0,3 + 3·0,1/8 = 0,3375 |
| Toplam | 0,011519 | |

z̄ = (0,009425·0,15 + 0,002094·0,3375)/0,011519 = **0,184 m**. {{neden: Silindir ve yarım küre hacimlerini kendi z̄ merkezleriyle çarpıp toplam hacme böl}}

## 7. Pappus-Guldinus teoremleri

Bir düzlem eğrisi ya da düzlem alanı, kendi düzlemindeki ve kendisini kesmeyen bir eksen etrafında döndürülürse dönel bir yüzey ya da dönel bir cisim oluşur. Pappus-Guldinus teoremleri bunların alanını ve hacmini sentroid yardımıyla verir:

- **Teorem 1 (yüzey alanı)**: A = θ · ȳ · L. Tam dönüş için A = 2π ȳ L. Burada L döndürülen eğrinin uzunluğu, ȳ eğrinin sentroidinin eksene uzaklığıdır.
- **Teorem 2 (hacim)**: V = θ · ȳ · A. Tam dönüş için V = 2π ȳ A. Burada A döndürülen alan, ȳ alanın sentroidinin eksene uzaklığıdır.

Kısaca: üretilen büyüklük = (sentroidin aldığı yol) × (döndürülen büyüklük).

> ⚠️ Teorem yalnızca döndürme ekseni eğriyi ya da alanı **kesmiyorsa** geçerlidir. Eksen alanın içinden geçerse eksenin iki yanındaki parçalar aynı hacmi iki kez tarar ve sonuç yanlış olur.

### Çözümlü örnek 6: Simit (torus)

Yarıçapı r = 0,05 m olan bir daire, merkezi eksenden R = 0,2 m uzakta olacak biçimde tam döndürülüyor.

- Hacim: V = 2π·R·(πr²) = 2π·0,2·π·0,05² = **0,00987 m³** {{neden: Pappus-Guldinus teoremiyle kesit alanını merkezinin döndüğü çevreyle çarp}}
- Yüzey: A = 2π·R·(2πr) = 2π·0,2·2π·0,05 = **0,395 m²** {{neden: Pappus-Guldinus teoremiyle kesit çevresini merkezinin döndüğü yol uzunluğuyla çarp}}

### Çözümlü örnek 7: Koni hacmi ile sağlama

Dik kenarları r = 0,3 m (yatay) ve h = 0,6 m (düşey) olan bir dik üçgen, düşey kenarı etrafında döndürülürse bir koni oluşur. Üçgenin alanı 0,09 m², sentroidinin eksene uzaklığı r/3 = 0,1 m'dir.

V = 2π·0,1·0,09 = **0,0565 m³**. Bu, πr²h/3 = π·0,09·0,6/3 = 0,0565 m³ formülüyle aynıdır. {{neden: Pappus-Guldinus teoremiyle üçgen alanını ağırlık merkezinin dönüş çevresiyle çarp ¦ Standart koni hacim formülüyle aynı sonucu elde ederek doğrula}}

## 8. Yayılı yükler ve sentroid

Bir kirişe etkiyen yayılı yük w(x) (N/m) ile tanımlanır. 5. haftada gördüğümüz gibi:

- Bileşke kuvvetin büyüklüğü yük diyagramının **alanıdır**: R = ∫ w dx.
- Bileşke, yük diyagramının **sentroidinden** geçer: x̄ = ∫ x w dx / ∫ w dx.

Böylece yayılı yük problemi bir alan sentroidi problemine dönüşür. Dikdörtgen yük ortadan, üçgen yük büyük uçtan L/3 (küçük uçtan 2L/3) uzaklıktan etki eder. Yamuk yük, bir dikdörtgen ve bir üçgene ayrılır.

### Çözümlü örnek 8: Doğrusal artan yük

Bir kiriş parçasına w(x) = 4 + 2x (kN/m, x metre) yayılı yükü 0 ≤ x ≤ 3 m aralığında etkiyor. Yük x = 0'da 4 kN/m, x = 3 m'de 10 kN/m'dir.

- R = ∫₀³ (4 + 2x) dx = 12 + 9 = **21 kN** {{neden: Yayılı yük fonksiyonunu kiriş boyunca integre ederek R bileşke kuvvetini bul}}
- ∫₀³ x(4 + 2x) dx = 2·9 + (2/3)·27 = 18 + 18 = 36 kN·m {{neden: Yayılı yükü x koluyla çarpıp integre ederek toplam yük momentini bul}}
- x̄ = 36/21 = **1,714 m** {{neden: Toplam yük momentini R bileşke kuvvetine bölerek etki noktasını bul}}

Parçalara ayırarak sağlama: dikdörtgen 4·3 = 12 kN (x = 1,5 m), üçgen ½·6·3 = 9 kN (x = 2 m). x̄ = (12·1,5 + 9·2)/21 = 36/21 = 1,714 m. {{neden: Yamuk yükü dikdörtgen ve üçgen parçalara ayırarak alan ve merkezlerini yaz ¦ İki parçanın moment toplamını bileşke yüke bölerek x̄ değerini doğrula}}

## 9. Farklı malzemeli cisimlerde kütle merkezi

Parçalar farklı yoğunluklardaysa alan ya da hacim yerine **kütleler** ağırlık olarak kullanılır:

```
x̄ = Σ xᵢ mᵢ / Σ mᵢ ,   mᵢ = ρᵢ Vᵢ
```

Örneğin aynı boyutlu bir çelik (ρ = 7850 kg/m³) ve bir alüminyum (ρ = 2700 kg/m³) blok uç uca eklenirse kütle merkezi geometrik orta noktadan çelik tarafa kayar.

## 10. Sık yapılan hatalar

- Delikleri pozitif alan olarak almak ya da hiç hesaba katmamak.
- Üçgen sentroidini tepeden h/3 almak (doğrusu tabandan h/3).
- Yarım daire alanı ile yarım daire yayı formüllerini karıştırmak: 4r/(3π) ile 2r/π farklıdır.
- İntegrasyonda şeridin sentroidini (y/2) yerine eğrinin yüksekliğini (y) kullanmak.
- Pappus teoreminde sentroidin eksene uzaklığı yerine alanın kendi boyutunu kullanmak.
- Birimleri karıştırmak: alan mm², birinci moment mm³; sonucu tekrar mm olarak kontrol etmek gerekir.

## Özet

- Ağırlık merkezi toplam ağırlığın etki noktasıdır; düzgün yer çekiminde kütle merkezi ile, homojen cisimde ayrıca sentroid ile çakışır.
- Sentroid, birinci momentin toplam büyüklüğe bölünmesiyle bulunur: x̄ = ∫ x dA / A. Çizgi ve hacim için de aynı yapı geçerlidir.
- Simetri eksenleri sentroidi doğrudan konumlandırır; hesaba başlamadan önce kontrol edin.
- İntegrasyonda uygun diferansiyel eleman (şerit, disk) seçilir ve elemanın kendi sentroidi kullanılır.
- Bileşik cisimlerde toplam formülü kullanılır; delikler negatif alandır; tüm koordinatlar aynı eksenlere göre yazılır.
- Pappus-Guldinus: dönel yüzey alanı 2π ȳ L, dönel hacim 2π ȳ A; eksen döndürülen geometriyi kesmemelidir.
- Yayılı yükün bileşkesi yük diyagramının alanına eşittir ve sentroidinden geçer.
- Farklı yoğunluklu parçalarda alan yerine kütle ağırlık olarak kullanılır.
