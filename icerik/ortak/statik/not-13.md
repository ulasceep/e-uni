# Alan ve Kütle Atalet Momentleri

10. haftada bir alanın **birinci momentini** (∫ y dA) kullanarak sentroidi bulmuştuk. Bu hafta **ikinci momenti**, yani ∫ y² dA ifadesini inceliyoruz. Bu büyüklüğe **alan atalet momenti** denir. Statikte doğrudan bir kuvvet hesabında kullanılmasa da mukavemet derslerinin temelini oluşturur: bir kirişin eğilmeye karşı direnci, bir kolonun burkulma yükü ve bir milin burulma rijitliği hep atalet momentine bağlıdır. Haftanın sonunda dinamikte dönme hareketini belirleyen **kütle atalet momentine** de kısaca giriş yapacağız.

## 1. Neden ikinci moment?

Bir kiriş eğildiğinde kesitin bir tarafı çekmeye, diğer tarafı basınca çalışır. Gerilme, tarafsız eksenden uzaklıkla doğru orantılı artar: σ = k·y. Küçük bir alan parçası dA'daki kuvvet σ dA = k·y dA olur; bu kuvvetin tarafsız eksene göre momenti k·y² dA'dır. Bütün kesit üzerinde toplanınca iç moment k·∫ y² dA olur. Bu nedenle ∫ y² dA, kesitin eğilmeye karşı "direncini" ölçer.

Aynı alan, eksenden **uzağa** yerleştirildiğinde atalet momenti çok artar. I profillerin başlıklarının gövdeden uzakta, geniş tutulmasının nedeni budur.

## 2. Tanımlar

Bir düzlem alanın x ve y eksenlerine göre atalet momentleri:

```
I_x = ∫ y² dA        I_y = ∫ x² dA
```

Birimi uzunluğun dördüncü kuvvetidir (m⁴ veya mm⁴). Atalet momenti **her zaman pozitiftir**, çünkü uzaklığın karesi alınır.

**Polar atalet momenti** (alana dik ve O noktasından geçen z eksenine göre):

```
J_O = ∫ r² dA = I_x + I_y
```

Polar moment, dairesel millerin burulma hesabında kullanılır.

**Atalet yarıçapı (jirasyon yarıçapı)**: Alanın tamamı eksenden k uzaklıkta ince bir şeride toplansaydı aynı atalet momentini verecek uzaklıktır:

```
k_x = √(I_x / A)       k_y = √(I_y / A)       k_O = √(J_O / A)
```

Atalet yarıçapı, kolonların burkulma hesabında narinlik oranını belirlemek için kullanılır.

## 3. İntegrasyonla atalet momenti

### Dikdörtgen

Genişliği b, yüksekliği h olan bir dikdörtgenin sentroidinden geçen yatay x' eksenine göre atalet momentini bulmak için eksene paralel, dy kalınlığında yatay bir şerit seçilir: dA = b dy.

```
I_x' = ∫ y² b dy  (−h/2 ile h/2 arası) = b h³ / 12
```

Taban kenarına göre ise sınırlar 0 ile h olur ve I_taban = b h³/3 bulunur.

> 💡 bh³/12 formülünde **küp, eğilme eksenine dik olan boyuta** aittir. Yatay eksene göre yükseklik h'nin küpü alınır. 100 mm × 200 mm'lik dikdörtgen kesit dik konumdayken I = 100·200³/12 = 66,7·10⁶ mm⁴, yatırıldığında I = 200·100³/12 = 16,7·10⁶ mm⁴ olur; aynı alan dik konumda dört kat daha rijittir.

### Daire ve polar moment

Yarıçapı R olan bir dairenin merkezine göre polar momenti için, merkezden r uzaklıkta dr kalınlığında ince bir halka seçilir: dA = 2πr dr. Halkanın bütün noktaları merkezden aynı r uzaklığındadır:

```
J_O = ∫₀ᴿ r²·2πr dr = π R⁴ / 2
```

Daire her çapına göre simetrik olduğundan I_x = I_y ve J_O = I_x + I_y bağıntısından I_x = I_y = πR⁴/4 bulunur. Bu örnek, uygun elemanı seçmenin (burada halka) integrali ne kadar kolaylaştırdığını gösterir.

### Eğri altındaki alan

y = x² eğrisi, x ekseni ve x = 2 doğrusu arasındaki alanın eksenlere göre atalet momentleri:

- I_y için düşey şerit uygundur: şeridin bütün noktaları y ekseninden aynı x uzaklığındadır. dA = y dx = x² dx ⇒ I_y = ∫₀² x²·x² dx = 32/5 = **6,4** (birim⁴). {{neden: Düşey şeridin alan elemanında y yerine eğri denklemini koy ¦ I_y tanımında y eksenine uzaklığın karesiyle dA çarpımının integralini al}}
- I_x için düşey şeritte noktaların y uzaklıkları farklıdır. Şeridin kendisi, tabanı x ekseninde olan dx genişliğinde ve y yüksekliğinde bir dikdörtgendir; tabanına göre atalet momenti dx·y³/3'tür. I_x = ∫₀² (x²)³/3 dx = 2⁷/21 = **6,10** (birim⁴). {{neden: Şeridin tabana göre atalet momentinde y yerine eğri denklemini koyup integralini al}}

Alan A = 8/3 olduğundan k_y = √(6,4/2,667) = 1,55 ve k_x = √(6,10/2,667) = 1,51 bulunur. {{neden: Atalet yarıçapı tanımı gereği her atalet momentini alana bölüp karekökünü al}}

### Sık kullanılan sonuçlar

| Şekil | Sentroid eksenine göre | Diğer |
|---|---|---|
| Dikdörtgen (b × h) | I_x' = bh³/12 | I_taban = bh³/3 |
| Üçgen (taban b, yükseklik h) | I_x' = bh³/36 | I_taban = bh³/12 |
| Daire (yarıçap r) | I_x' = I_y' = πr⁴/4 | J_O = πr⁴/2 |
| Halka (dış R, iç r) | I = π(R⁴ − r⁴)/4 | J_O = π(R⁴ − r⁴)/2 |
| Yarım daire | I_çap = πr⁴/8 | I_x' = (π/8 − 8/(9π)) r⁴ ≈ 0,1098 r⁴ |
| Çeyrek daire | I_kenar = πr⁴/16 | |

## 4. Paralel eksen teoremi (Steiner)

Bir alanın sentroidinden geçen x' eksenine göre atalet momenti I_x' biliniyorsa, buna paralel ve d uzaklıktaki herhangi bir x eksenine göre atalet momenti:

```
I_x = I_x' + A d²
```

Polar moment için de aynı yapı geçerlidir: J_O = J_C + A d².

Teoremden çıkan önemli sonuç: **Paralel eksenler ailesinde atalet momenti en küçük değerini sentroidden geçen eksende alır.** Teorem yalnızca biri sentroidden geçen iki paralel eksen arasında uygulanır; sentroidden geçmeyen iki eksen arasında doğrudan geçiş yapılmaz, önce sentroide inilir.

Sağlama: Dikdörtgen için I_taban = bh³/12 + bh·(h/2)² = bh³/12 + bh³/4 = bh³/3. {{neden: Ağırlık merkezinden tabana uzaklık için paralel eksen teoremini uygula}}

> ⚠️ En sık hata, Steiner terimini çıkarmak gereken yerde eklemek ya da sentroidden geçmeyen bir eksenden başlayarak A d² eklemektir. Önce sentroide göre değeri bulun, sonra istenen eksene taşıyın.

## 5. Bileşik alanlar

Kesitler çoğunlukla dikdörtgen, daire gibi basit parçalardan oluşur. Adımlar:

1. Bileşik alanın sentroidini bulun (10. hafta).
2. Her parçanın **kendi sentroid eksenine** göre atalet momentini yazın.
3. Her parçayı Steiner ile bileşik sentroid eksenine taşıyın: I = I_parça + A_parça·d².
4. Toplayın; delikleri ve boşlukları çıkarın.

### Çözümlü örnek 1: T kesit

10. haftadaki T kesit: 200 mm × 20 mm başlık (y: 180–200 mm) ve 20 mm × 180 mm gövde (y: 0–180 mm). Sentroid alttan ȳ = 142,6 mm'deydi.

| Parça | A (mm²) | I_kendi (mm⁴) | d (mm) | A d² (mm⁴) |
|---|---|---|---|---|
| Başlık | 4000 | 200·20³/12 = 133 333 | 190 − 142,6 = 47,4 | 8 975 061 |
| Gövde | 3600 | 20·180³/12 = 9 720 000 | 142,6 − 90 = 52,6 | 9 972 307 |

I_x' = 133 333 + 8 975 061 + 9 720 000 + 9 972 307 = **28,8·10⁶ mm⁴**. {{neden: İki parçanın kendi atalet momentleri ile paralel eksen terimlerini topla}}

Düşey simetri eksenine göre: I_y = 20·200³/12 + 180·20³/12 = 13,33·10⁶ + 0,12·10⁶ = **13,45·10⁶ mm⁴**. {{neden: İki parçanın ağırlık merkezi simetri ekseninde olduğundan paralel eksen terimi eklemeden topla}}

Atalet yarıçapları: k_x = √(28,8·10⁶/7600) = 61,6 mm; k_y = 42,1 mm. {{neden: I_x' değerini toplam alana bölüp karekökünü al ¦ I_y değerini toplam alana bölüp karekökünü al}}

### Çözümlü örnek 2: Simetrik I kesit

Bir I kesit iki adet 150 mm × 20 mm başlık ve 10 mm kalınlığında, 260 mm yüksekliğinde bir gövdeden oluşur; toplam yükseklik 300 mm'dir. Simetriden sentroid ortadadır (alttan 150 mm).

- Gövde: 10·260³/12 = 14,65·10⁶ mm⁴.
- Her başlık: 150·20³/12 = 0,1·10⁶ mm⁴ ve A d² = 3000·140² = 58,8·10⁶ mm⁴. {{neden: Başlığın kendi atalet momentini ve kesit merkezine göre paralel eksen terimini yaz}}
- I_x' = 14,65 + 2·(0,1 + 58,8) = **132,4·10⁶ mm⁴**. {{neden: Gövde atalet momentine simetrik iki başlığın toplam katkısını ekle}}

Toplam alanın yalnızca yüzde 70'i başlıklarda olduğu hâlde atalet momentinin yaklaşık yüzde 89'u başlıklardan gelir. Bu, malzemeyi eksenden uzağa koymanın etkisini açıkça gösterir.

Alternatif yol: Dış dikdörtgen 150 × 300'den, gövdenin iki yanındaki 70 × 260'lık boşluklar çıkarılır: I = 150·300³/12 − 2·70·260³/12 = 337,5·10⁶ − 205,1·10⁶ = 132,4·10⁶ mm⁴.

### Çözümlü örnek 3: Boru kesit

Dış yarıçapı 50 mm, iç yarıçapı 40 mm olan bir boru:

- I = π(50⁴ − 40⁴)/4 = **2,90·10⁶ mm⁴** {{neden: Dış dairenin atalet momentinden iç boşluğun atalet momentini çıkar}}
- J = 2I = **5,80·10⁶ mm⁴** {{neden: Dairesel simetride I_x ve I_y eşit olduğundan polar momenti iki kat al}}
- k = √(I/A) = √((R² + r²)/4) = **32,0 mm** {{neden: I ve A ifadelerinde ortak terimleri sadeleştirip karekök al}}

Aynı alanlı dolu bir milin yarıçapı √(50² − 40²) = 30 mm olur ve I = π·30⁴/4 = 0,64·10⁶ mm⁴ verir. Boru, aynı malzeme miktarıyla yaklaşık 4,5 kat daha rijittir.

### Çözümlü örnek 4: Delikli dikdörtgen kesit

200 mm genişliğinde ve 300 mm yüksekliğinde dikdörtgen bir kesitte, merkezi alt kenardan 225 mm yukarıda ve düşey simetri ekseni üzerinde olan 50 mm yarıçaplı dairesel bir boşluk vardır.

Sentroid (alttan): Dikdörtgen 60 000 mm² (y = 150), delik −7854 mm² (y = 225). ȳ = (9 000 000 − 1 767 146)/52 146 = **138,7 mm**. {{neden: Delik alanını negatif alarak parçaların alan ve ağırlık merkezlerini listele ¦ Alan momentleri farkını net alana bölerek ȳ koordinatını belirle}}

| Parça | I_kendi (mm⁴) | d (mm) | A d² (mm⁴) |
|---|---|---|---|
| Dikdörtgen | 200·300³/12 = 450,0·10⁶ | 11,3 | 7,66·10⁶ |
| Delik (çıkarılır) | π·50⁴/4 = 4,91·10⁶ | 86,3 | 58,49·10⁶ |

I_x' = (450,0 + 7,66) − (4,91 + 58,49) = **394,3·10⁶ mm⁴**. {{neden: Dikdörtgenin taşınmış atalet momentinden deliğin taşınmış atalet momentini çıkar}}

Deliğin hem kendi atalet momenti hem de Steiner terimi çıkarılır. Delik sentroidden uzakta olduğu için kaybın çoğu Steiner teriminden gelir. Aynı delik sentroidin üzerinde olsaydı yalnızca 4,91·10⁶ mm⁴ kaybedilirdi. Mühendislikte kesitlere açılan tesisat delikleri bu nedenle tarafsız eksene yakın yerleştirilir.

### Üçgen için sağlama

Steiner teoremi tablodaki değerlerin tutarlılığını sınamak için de kullanılabilir. Üçgenin sentroid eksenine göre momenti bh³/36, sentroidin tabana uzaklığı h/3 ve alanı bh/2'dir:

```
I_taban = bh³/36 + (bh/2)(h/3)² = bh³/36 + bh³/18 = bh³/12
```

Tepeden geçen ve tabana paralel eksen için uzaklık 2h/3'tür: I_tepe = bh³/36 + (bh/2)(4h²/9) = bh³/4.

## 6. Çarpım atalet momenti ve asal eksenler

**Çarpım atalet momenti**:

```
I_xy = ∫ x y dA
```

Pozitif, negatif ya da sıfır olabilir. Eksenlerden biri alanın **simetri ekseni ise I_xy = 0**'dır. Paralel eksen teoremi: I_xy = I_x'y' + A·d_x·d_y (d_x, d_y işaretli uzaklıklardır).

Eksen takımı döndürüldüğünde I_x, I_y ve I_xy değişir. Atalet momentinin en büyük ve en küçük olduğu eksenlere **asal eksenler**, bu değerlere **asal atalet momentleri** denir:

```
I_maks,min = (I_x + I_y)/2 ± √(((I_x − I_y)/2)² + I_xy²)
tan 2θ_p = −2 I_xy / (I_x − I_y)
```

Asal eksenlerde çarpım atalet momenti sıfırdır.

### Çözümlü örnek 5: Eşit kollu L kesit

Bir L kesit, 120 mm × 20 mm yatay kol (x: 0–120, y: 0–20) ile bunun sol ucunun üstüne oturan 20 mm × 100 mm düşey koldan (x: 0–20, y: 20–120) oluşur. A = 4400 mm²; sentroid (37,3; 37,3) mm.

- I_x' = I_y' = **5,67·10⁶ mm⁴**. {{neden: Kollar eşit olduğundan iki eksene göre atalet momentleri eşittir}}
- Yatay kol: A d_x d_y = 2400·(60 − 37,3)·(10 − 37,3) = −1,49·10⁶; düşey kol: 2000·(10 − 37,3)·(70 − 37,3) = −1,78·10⁶. Parçaların kendi I_xy'leri simetri nedeniyle sıfırdır. **I_xy = −3,27·10⁶ mm⁴**. {{neden: Yatay kolun çarpım atalet momenti için paralel eksen terimini yaz ¦ Düşey kolun çarpım atalet momenti için paralel eksen terimini yaz ¦ İki kolun paralel eksen katkılarını topla}}
- I_x = I_y olduğundan 2θ_p = 90°, θ_p = **45°**. Asal momentler: 5,67 ± 3,27 ⇒ **I_maks = 8,95·10⁶ mm⁴**, **I_min = 2,40·10⁶ mm⁴**. {{neden: Asal eksen formülünde payda sıfır olduğundan 2θ_p dik açıdır; ikiye böl ¦ I_x ve I_y eşit olduğundan ortalama değere I_xy büyüklüğünü ekleyip çıkar ¦ Artı ve eksi durumları ayırarak en büyük ve en küçük asal momentleri yaz}}

Eşit kollu L kesit y = x doğrusuna göre simetriktir; bu simetri ekseni ve ona dik eksen asal eksenlerdir.

## 7. Kütle atalet momentine giriş

Dinamikte bir cismin dönmeye karşı direnci **kütle atalet momenti** ile ölçülür:

```
I = ∫ r² dm         (birimi kg·m²)
```

Burada r, dm kütle elemanının dönme eksenine dik uzaklığıdır. Alan atalet momentindeki bütün fikirler burada da geçerlidir: paralel eksen teoremi I = I_G + m d², atalet yarıçapı k = √(I/m).

| Cisim | Ağırlık merkezinden geçen eksen |
|---|---|
| İnce çubuk (uzunluk L), çubuğa dik eksen | mL²/12 (uçtan: mL²/3) |
| İnce disk / dolu silindir, kendi ekseni | mr²/2 |
| İnce halka, kendi ekseni | mr² |
| Dolu küre | 2mr²/5 |

### Çözümlü örnek 6: Çubuk ve disk

- 5 kg kütleli, 1,2 m uzunluğunda ince bir çubuğun ortasından geçen dik eksene göre I = 5·1,2²/12 = **0,60 kg·m²**; ucundan geçen eksene göre I = 0,6 + 5·0,6² = **2,40 kg·m²**.
- 8 kg kütleli, 0,15 m yarıçaplı bir diskin kendi eksenine göre I = ½·8·0,15² = **0,09 kg·m²**; bu eksene paralel ve 0,3 m uzaktaki bir eksene göre I = 0,09 + 8·0,3² = **0,81 kg·m²**.

Bu değerlerin atalet yarıçapları da yorumlanabilir: Çubuğun ucundan geçen eksene göre k = √(2,4/5) = 0,693 m, diskin kaydırılmış eksenine göre k = √(0,81/8) = 0,318 m bulunur. Atalet yarıçapı, kütlenin tamamı eksenden k uzaklıkta tek bir noktaya toplansaydı aynı dönme direncini verecek uzaklıktır. Bu nedenle makine kataloglarında volan ve rotorlar için çoğu zaman kütle ile birlikte atalet yarıçapı verilir.

## 8. Sık yapılan hatalar

- bh³/12 formülünde küpü yanlış boyuta uygulamak.
- Steiner teoremini sentroidden geçmeyen bir eksenden başlatmak.
- Bileşik kesitte her parçanın kendi atalet momentini unutup yalnızca A d² terimlerini toplamak (ince başlıklarda küçük olabilir ama gövdede büyüktür).
- Delikleri çıkarmayı unutmak ya da deliğin A d² terimini eklemek.
- Atalet momentinin birimini mm³ yazmak (doğrusu mm⁴).
- Çarpım atalet momentinde d_x ve d_y'nin işaretlerini dikkate almamak.

## Özet

- Alan atalet momenti I_x = ∫ y² dA, I_y = ∫ x² dA; birimi uzunluk⁴'tür ve her zaman pozitiftir.
- Polar moment J_O = I_x + I_y; atalet yarıçapı k = √(I/A). {{neden: -}}
- Dikdörtgen için sentroid ekseninde bh³/12, tabanda bh³/3; daire için πr⁴/4.
- Paralel eksen teoremi I = I_c + A d²; en küçük değer sentroid eksenindedir.
- Bileşik kesitlerde önce sentroid bulunur, sonra her parça Steiner ile taşınır ve toplanır; delikler çıkarılır.
- Malzemeyi eksenden uzaklaştırmak atalet momentini çok artırır (I profil, boru).
- Çarpım atalet momenti simetri ekseninde sıfırdır; asal eksenlerde I_xy = 0 ve atalet momentleri en büyük/en küçük değerini alır.
- Kütle atalet momenti I = ∫ r² dm, dinamikte dönme direncini verir; Steiner teoremi I = I_G + m d² biçiminde geçerlidir.
