# 13. Hafta: Alan ve Kütle Atalet Momentleri

## kolay

? coktan
Genişliği 60 mm, yüksekliği 120 mm olan dikdörtgen bir kesitin sentroidinden geçen yatay eksene göre atalet momenti kaç mm⁴'tür?
- 2,16·10⁶
- 34,56·10⁶
* 8,64·10⁶
- 4,32·10⁶
- 0,72·10⁶
> I = bh³/12 = 60·120³/12 = 8,64·10⁶ mm⁴. 2,16·10⁶ değeri, küpün yanlış boyuta (60 mm) uygulanmasıyla çıkar. {{neden: Dikdörtgenin sentroid eksenine göre atalet momenti formülünü uygula}}

? coktan
Alan atalet momentinin SI birimi nedir?
- m²
- m³
* m⁴
- kg·m²
- N·m
> Alan çarpı uzaklığın karesi: m²·m² = m⁴. kg·m² kütle atalet momentinin birimidir.

? coktan
Çapı 80 mm olan dolu dairesel bir kesitin bir çapına göre atalet momenti kaç mm⁴'tür?
- 32,17·10⁶
- 4,02·10⁶
* 2,01·10⁶
- 1,01·10⁶
- 0,50·10⁶
> r = 40 mm. I = πr⁴/4 = π·40⁴/4 = 2,01·10⁶ mm⁴. 4,02·10⁶ polar momenttir. {{neden: Çaptan yarıçapı bul ¦ Dairenin çap eksenine göre atalet momenti formülünü uygula}}

? coktan
Alanı 1500 mm² olan bir kesitin sentroid eksenine göre atalet momenti 2·10⁶ mm⁴'tür. Bu eksene paralel ve 40 mm uzaktaki eksene göre atalet momenti kaç mm⁴'tür?
- 2,06·10⁶
- 2,40·10⁶
* 4,40·10⁶
- 0,40·10⁶
- 6,80·10⁶
> I = I_c + A d² = 2·10⁶ + 1500·40² = 4,40·10⁶ mm⁴. {{neden: Paralel eksen (Steiner) teoremini uygula}}

? coktan
Bir alanın I_x = 3·10⁶ mm⁴ ve I_y = 5·10⁶ mm⁴ ise aynı orijine göre polar atalet momenti kaç mm⁴'tür?
- 2·10⁶
- 4·10⁶
- 15·10⁶
* 8·10⁶
- 5,83·10⁶
> J_O = I_x + I_y = 8·10⁶ mm⁴. {{neden: Polar atalet momentini dik eksen momentlerinin toplamı olarak al}}

? coktan
Bir alanın çarpım atalet momenti I_xy hangi durumda kesinlikle sıfırdır?
- Alan dikdörtgen olduğunda
* x veya y eksenlerinden biri alanın simetri ekseni olduğunda
- Alanın I_x ve I_y değerleri eşit olduğunda
- Eksenler alanın bir köşesinden geçtiğinde
- Alan birinci bölgede olduğunda
> Simetri ekseninin iki yanındaki elemanların x·y katkıları zıt işaretli ve eşittir.

? dy
Bir alanın herhangi bir eksene göre atalet momenti negatif olabilir.
= yanlış
> Uzaklığın karesi kullanıldığından atalet momenti her zaman pozitiftir.

? dy
Birbirine paralel eksenler arasında alanın atalet momenti en küçük değerini sentroidden geçen eksende alır.
= doğru
> I = I_c + A d² ve A d² ≥ 0.

? dy
Çarpım atalet momenti eksenlerin konumuna göre pozitif, negatif ya da sıfır olabilir.
= doğru
> I_xy = ∫ x y dA'da x ve y işaretli büyüklüklerdir.

? klasik
Alan atalet momenti, polar atalet momenti ve atalet yarıçapını tanımlayınız; birimlerini yazınız.
= Alan atalet momenti I_x = ∫ y² dA, I_y = ∫ x² dA; alanın bir eksene göre ikinci momentidir, birimi m⁴. Polar atalet momenti J_O = ∫ r² dA = I_x + I_y; alana dik ve O'dan geçen eksene göredir, birimi m⁴. Atalet yarıçapı k = √(I/A); alanın tamamı eksenden k uzaklıkta toplansaydı aynı I'yı verecek uzaklıktır, birimi m. Puanlama: her tanım 1,5, birimler 0,5.
> Atalet yarıçapı kolonların burkulma hesabında kullanılır.

? klasik
80 mm genişliğinde ve 150 mm yüksekliğinde dikdörtgen bir kesitin (a) sentroidinden geçen yatay eksene, (b) alt kenarına göre atalet momentlerini bulunuz.
= (a) I_x' = 80·150³/12 = **22,5·10⁶ mm⁴**. (b) Steiner: I_taban = 22,5·10⁶ + 12 000·75² = **90·10⁶ mm⁴** (= bh³/3). Puanlama: (a) 2, (b) 3. {{neden: Dikdörtgenin sentroid eksenine göre atalet momenti formülünü uygula ¦ Paralel eksen teoremiyle momenti taban eksenine taşı}}
> Taban eksenine göre değer, sentroid eksenine göre değerin dört katıdır.

? klasik
Tabanı 90 mm, yüksekliği 60 mm olan bir üçgenin (a) sentroidinden geçen ve tabana paralel eksene, (b) tabanına göre atalet momentlerini bulunuz.
= (a) I_x' = bh³/36 = 90·60³/36 = **0,54·10⁶ mm⁴**. (b) I_taban = bh³/12 = **1,62·10⁶ mm⁴**. Sağlama: 0,54·10⁶ + 2700·20² = 1,62·10⁶ mm⁴. Puanlama: (a) 2, (b) 2, sağlama 1. {{neden: Üçgenin sentroid eksenine göre atalet momenti formülünü uygula ¦ Üçgenin taban eksenine göre atalet momenti formülünü uygula ¦ Paralel eksen teoremiyle taban momentini doğrula}}
> Üçgenin sentroidi tabandan h/3 = 20 mm yukarıdadır.

? klasik
150 mm yüksekliğinde ve 80 mm genişliğinde dikdörtgen bir kesitin yatay sentroid eksenine göre atalet yarıçapını bulunuz. Sonucun genişlikten bağımsız olmasının nedenini açıklayınız.
= k = √(I/A) = √((bh³/12)/(bh)) = h/√12 = 150/3,464 = **43,3 mm**. b hem payda hem paydada bulunduğu için sadeleşir; yatay eksene göre dağılım yalnızca yüksekliğe bağlıdır. Puanlama: formül 2, sonuç 2, açıklama 1.
> Düşey eksene göre ise k = b/√12 = 23,1 mm olur.

? klasik
Çapı 60 mm olan dolu dairesel bir milin polar atalet momentini ve bir çapına göre atalet momentini bulunuz.
= r = 30 mm. **J = πr⁴/2 = 1,27·10⁶ mm⁴**. Simetriden I_x = I_y = J/2 = **0,636·10⁶ mm⁴**. Puanlama: J 3, I 2. {{neden: Çaptan yarıçapı bul ¦ Dairenin polar atalet momenti formülünü uygula ¦ Simetriden çap ekseni momentini polar momentin yarısı al}}
> Polar moment, millerin burulma hesabında kullanılır.

? klasik
Paralel eksen (Steiner) teoremini yazınız ve dikdörtgenin taban eksenine göre atalet momentinin bh³/3 olduğunu bu teoremle gösteriniz.
= Teorem: I_x = I_x' + A d²; x' sentroidden geçen eksen, x ona paralel ve d uzaklıktaki eksendir. Dikdörtgen için I_x' = bh³/12, A = bh, d = h/2: I_taban = bh³/12 + bh·h²/4 = bh³/12 + 3bh³/12 = **bh³/3**. Puanlama: teorem ve koşulu 2, uygulama 3. {{neden: Dikdörtgen büyüklüklerini paralel eksen teoreminde yerine koyup topla}}
> Teorem, eksenlerden birinin mutlaka sentroidden geçmesini gerektirir.

? klasik
3 kg kütleli, 0,8 m uzunluğunda ince homojen bir çubuğun bir ucundan geçen ve çubuğa dik eksene göre kütle atalet momentini bulunuz.
= Ağırlık merkezine göre I_G = mL²/12 = 3·0,64/12 = 0,16 kg·m². Uca taşıma: I = 0,16 + 3·0,4² = **0,64 kg·m²** (= mL²/3). Puanlama: I_G 2, Steiner 2, sonuç 1. {{neden: İnce çubuğun merkez eksenine göre kütle atalet momentini bul ¦ Paralel eksen teoremiyle momenti çubuk ucuna taşı}}
> Kütle atalet momentinin birimi kg·m²'dir.

## orta

? coktan
Bir T kesit, 100 mm × 20 mm yatay başlık (y: 120–140 mm) ve 20 mm × 120 mm düşey gövdeden (y: 0–120 mm) oluşur. Sentroid alttan 91,8 mm yukarıdadır. Sentroid eksenine göre I_x' kaç mm⁴'tür?
- 2,95·10⁶
- 5,67·10⁶
* 8,29·10⁶
- 10,12·10⁶
- 16,15·10⁶
> Başlık: 100·20³/12 + 2000·38,2² = 2,99·10⁶. Gövde: 20·120³/12 + 2400·31,8² = 5,31·10⁶. Toplam 8,29·10⁶ mm⁴. {{neden: Başlığın kendi momentine paralel eksen terimini ekle ¦ Gövdenin kendi momentine paralel eksen terimini ekle}}

? coktan
Dış kenarı 100 mm, iç kenarı 80 mm olan kare kutu kesitin sentroid eksenine göre atalet momenti kaç mm⁴'tür?
- 8,33·10⁶
- 3,41·10⁶
* 4,92·10⁶
- 1,67·10⁶
- 6,15·10⁶
> I = (100⁴ − 80⁴)/12 = 4,92·10⁶ mm⁴. {{neden: Dış karenin atalet momentinden iç boşluğun momentini çıkar}}

? coktan
Simetrik bir I kesit iki adet 100 mm × 10 mm başlık ve 8 mm × 180 mm gövdeden oluşur (toplam yükseklik 200 mm). Yatay sentroid eksenine göre atalet momenti kaç mm⁴'tür?
- 18,05·10⁶
- 3,89·10⁶
* 21,95·10⁶
- 25,84·10⁶
- 36,10·10⁶
> Gövde 8·180³/12 = 3,89·10⁶. Başlıklar 2·(100·10³/12 + 1000·95²) = 18,07·10⁶. Toplam 21,95·10⁶ mm⁴. {{neden: Sentroidi çakışan gövdenin atalet momentini al ¦ İki başlık için paralel eksen teoremini uygulayıp ikiyle çarp}}

? coktan
Dış yarıçapı 40 mm, iç yarıçapı 30 mm olan bir boru ile aynı alanlı dolu dairesel bir kesitin atalet momentlerinin oranı (boru/dolu) kaçtır?
- 1,00
- 1,75
* 3,57
- 2,29
- 7,00
> Boru: π(40⁴ − 30⁴)/4 = 1,374·10⁶. Dolu: r² = 700, I = π·700²/4 = 0,385·10⁶. Oran = 3,57. {{neden: Dış dairenin atalet momentinden iç boşluğun momentini çıkar ¦ Aynı alanı sağlayan yarıçapı bulup dolu daire momentini al}}

? coktan
y = x³ eğrisi, x ekseni ve x = 1 doğrusu arasındaki alanın y eksenine göre atalet momenti (birim⁴) kaçtır?
- 0,0333
- 0,2500
* 0,1667
- 0,2000
- 0,1429
> I_y = ∫₀¹ x²·x³ dx = 1/6 = 0,1667. 0,0333 değeri I_x'tir. {{neden: Düşey şeridin y eksenine göre momentini integre et}}

? coktan
Genişliği 40 mm, yüksekliği 60 mm olan bir dikdörtgenin sol alt köşesi orijindedir. Orijinden geçen x ve y eksenlerine göre çarpım atalet momenti kaç mm⁴'tür?
- 0
- 0,36·10⁶
* 1,44·10⁶
- 2,88·10⁶
- 5,76·10⁶
> Sentroide göre I_x'y' = 0. Steiner: I_xy = 0 + A·d_x·d_y = 2400·20·30 = 1,44·10⁶ mm⁴ (= b²h²/4). {{neden: Simetriden sentroid eksenlerine göre çarpım momentini sıfır al ¦ Paralel eksen teoremiyle çarpım momentini orijine taşı}}

? dy
Kesit alanı değişmeden malzeme eksenden uzaklaştırılırsa o eksene göre atalet momenti artar.
= doğru
> Atalet momenti uzaklığın karesiyle orantılıdır; I profil ve boru bu ilkeyle tasarlanır.

? dy
Steiner teoremi, sentroidden geçmeyen iki paralel eksen arasında I₂ = I₁ + A d² biçiminde doğrudan uygulanabilir.
= yanlış
> Önce sentroid eksenine inilmelidir: I_c = I₁ − A d₁², sonra I₂ = I_c + A d₂².

? klasik
Bir T kesit, 150 mm × 25 mm yatay başlık (y: 175–200 mm) ve 25 mm × 175 mm düşey gövdeden (y: 0–175 mm) oluşur. Sentroidi, yatay sentroid eksenine göre I_x' ve düşey simetri eksenine göre I_y'yi bulunuz.
= Başlık 3750 mm² (y = 187,5), gövde 4375 mm² (y = 87,5). **ȳ = (703 125 + 382 813)/8125 = 133,7 mm**. I_x' = 150·25³/12 + 3750·53,85² + 25·175³/12 + 4375·46,15² = 0,195 + 10,87 + 11,16 + 9,32 = **31,55·10⁶ mm⁴**. I_y = 25·150³/12 + 175·25³/12 = 7,03 + 0,23 = **7,26·10⁶ mm⁴**. Puanlama: sentroid 1, I_x' 3, I_y 1. {{neden: Başlık ve gövdenin alanlarını ve merkez yüksekliklerini belirle ¦ Alan ağırlıklı ortalamadan bileşik sentroidin yüksekliğini bul ¦ Her iki parça için paralel eksen teoremini uygulayıp topla ¦ Simetri ekseni çakıştığından parçaların düşey eksen momentlerini topla}}
> Düşey eksen her iki parçanın da simetri ekseni olduğu için I_y'de Steiner terimi yoktur.

? klasik
Dış ölçüleri 200 mm (genişlik) × 300 mm (yükseklik) olan kutu kesitin cidar kalınlığı her yerde 15 mm'dir. Yatay sentroid eksenine göre atalet momentini ve atalet yarıçapını bulunuz.
= İç boşluk 170 × 270 mm. I = (200·300³ − 170·270³)/12 = 450·10⁶ − 278,8·10⁶ = **171,2·10⁶ mm⁴**. A = 60 000 − 45 900 = 14 100 mm². **k = √(171,2·10⁶/14 100) = 110,2 mm**. Puanlama: I 3, A 1, k 1. {{neden: Dış dikdörtgenin atalet momentinden iç boşluğun momentini çıkar ¦ Dış alandan iç boşluk alanını çıkarıp net alanı bul ¦ Atalet momentinin alana oranının karekökünden atalet yarıçapını bul}}
> Simetrik kutu kesitte dış ve iç dikdörtgenlerin sentroidi çakışır, Steiner terimi gerekmez.

? klasik
120 mm genişliğinde ve 200 mm yüksekliğinde dikdörtgen bir kesitte, merkezi alttan 150 mm yukarıda ve düşey simetri ekseni üzerinde olan 30 mm yarıçaplı bir boşluk vardır. Sentroidi ve yatay sentroid eksenine göre atalet momentini bulunuz.
= Dikdörtgen 24 000 mm² (y = 100), delik −2827 mm² (y = 150). **ȳ = (2 400 000 − 424 115)/21 173 = 93,3 mm**. I_x' = 120·200³/12 + 24 000·6,68² − (π·30⁴/4 + 2827·56,68²) = 80,0·10⁶ + 1,07·10⁶ − 0,64·10⁶ − 9,08·10⁶ = **71,35·10⁶ mm⁴**. Puanlama: sentroid 1,5, Steiner terimleri 2, sonuç 1,5. {{neden: Dikdörtgenin ve çıkarılan deliğin alanıyla merkez yüksekliğini yaz ¦ Delik alanını negatif alarak bileşik sentroid yüksekliğini bul ¦ Taşınmış dikdörtgen momentinden taşınmış delik momentini çıkar}}
> Deliğin hem kendi momenti hem Steiner terimi çıkarılır.

? klasik
y = √x eğrisi, x ekseni ve x = 4 doğrusu arasındaki alanın x ve y eksenlerine göre atalet momentlerini integrasyonla bulunuz.
= Düşey şerit (dx genişliğinde, y yüksekliğinde). I_y = ∫₀⁴ x²·√x dx = (2/7)·4^3,5 = **36,57**. I_x = ∫₀⁴ y³/3 dx = ∫₀⁴ x^1,5/3 dx = (2/5)·32/3 = **4,267**. Alan A = 16/3. Puanlama: şerit seçimi 1, I_y 2, I_x 2. {{neden: Düşey şeridin y eksenine göre atalet momentini integre et ¦ Düşey şeridin taban eksenine göre momentini integre et ¦ Eğri altındaki alanı integre ederek bul}}
> I_x için şeridin tabanına göre atalet momenti (dx·y³/3) kullanılır.

? klasik
Dış yarıçapı 25 mm, iç yarıçapı 15 mm olan içi boş bir milin polar atalet momentini bulunuz. Aynı alanlı dolu milin polar momentiyle karşılaştırınız.
= J = π(25⁴ − 15⁴)/2 = **0,534·10⁶ mm⁴**. Alan π(625 − 225) = 1256,6 mm²; aynı alanlı dolu mil r = 20 mm, J = π·20⁴/2 = 0,251·10⁶ mm⁴. İçi boş mil yaklaşık **2,1 kat** daha büyük polar momente sahiptir. Puanlama: J 3, karşılaştırma 2. {{neden: Dış dairenin polar momentinden iç boşluğun polar momentini çıkar ¦ Halka kesitin net alanını bul ¦ Aynı alanı veren dolu mil yarıçapıyla polar momenti bul}}
> Burulmada malzemenin dışa yakın olması verimlidir.

? klasik
Bir U kesit, 20 mm × 160 mm düşey gövde (x: 0–20, y: 20–180 mm) ile 120 mm × 20 mm'lik iki yatay başlıktan (alt başlık y: 0–20, üst başlık y: 180–200; her ikisi x: 0–120 mm) oluşur. Sentroid (40; 100) mm'dedir. I_x' ve I_y' değerlerini bulunuz.
= I_x' (simetri ekseni y = 100): gövde 20·160³/12 = 6,83·10⁶; başlıklar 2·(120·20³/12 + 2400·90²) = 2·(0,08 + 19,44)·10⁶ = 39,04·10⁶. **I_x' = 45,87·10⁶ mm⁴**. I_y' (x = 40): gövde 160·20³/12 + 3200·30² = 0,107 + 2,88 = 2,987·10⁶; başlıklar 2·(20·120³/12 + 2400·20²) = 2·(2,88 + 0,96)·10⁶ = 7,68·10⁶. **I_y' = 10,67·10⁶ mm⁴**. Puanlama: I_x' 2,5, I_y' 2,5. {{neden: Simetri ekseni çakışan gövdenin yatay atalet momentini al ¦ İki başlık için paralel eksen teoremini uygulayıp ikiyle çarp ¦ Gövde ve başlıkların yatay momentlerini topla ¦ Gövde için düşey sentroid eksenine paralel eksen teoremini uygula ¦ İki başlık için düşey sentroid eksenine paralel eksen teoremini uygula ¦ Gövde ve başlıkların düşey momentlerini topla}}
> Gövde ile başlıkların çakışmaması için gövde 160 mm alınmıştır.

? klasik
Bir sarkaç, O noktasından asılı 2 kg kütleli ve 0,6 m uzunluğunda ince bir çubuk ile merkezi O'dan 0,7 m uzakta bulunan 3 kg kütleli, 0,1 m yarıçaplı ince bir diskten oluşur (disk, sarkacın salınım düzleminde). O'dan geçen ve salınım düzlemine dik eksene göre kütle atalet momentini bulunuz.
= Çubuk: mL²/3 = 2·0,36/3 = **0,24 kg·m²**. Disk: ½·3·0,1² + 3·0,7² = 0,015 + 1,47 = **1,485 kg·m²**. Toplam **I_O = 1,725 kg·m²**. Puanlama: çubuk 2, disk 2, toplam 1. {{neden: Uçtan asılı ince çubuğun kütle atalet momenti formülünü uygula ¦ Diskin merkez momentine paralel eksen terimini ekle ¦ Çubuk ve diskin atalet momentlerini topla}}
> Diskin katkısının büyük kısmı Steiner teriminden gelir.

? klasik
Tabanı 60 mm, yüksekliği 90 mm olan bir üçgenin tepe noktasından geçen ve tabana paralel olan eksene göre atalet momentini bulunuz.
= I_x' = bh³/36 = 60·90³/36 = 1,215·10⁶ mm⁴. Sentroidin tepeye uzaklığı 2h/3 = 60 mm; A = 2700 mm². I_tepe = 1,215·10⁶ + 2700·60² = **10,94·10⁶ mm⁴** (= bh³/4). Puanlama: I_x' 2, Steiner 2, sonuç 1. {{neden: Üçgenin sentroid eksenine göre atalet momenti formülünü uygula ¦ Sentroidin tepe noktasına uzaklığını yaz ¦ Üçgenin alanını bul ¦ Paralel eksen teoremiyle momenti tepe eksenine taşı}}
> Tabana göre değer bh³/12 = 3,65·10⁶ mm⁴ ile karşılaştırınız: malzemenin çoğu tepeden uzakta, tabana yakındır.

## zor

? coktan
Eşit kollu bir L kesit, 80 mm × 10 mm yatay kol (x: 0–80, y: 0–10) ve 10 mm × 70 mm düşey koldan (x: 0–10, y: 10–80) oluşur; sentroid (23,67; 23,67) mm'dedir. Sentroid eksenlerine göre çarpım atalet momenti kaç mm⁴'tür?
- +0,523·10⁶
- 0
* −0,523·10⁶
- −0,890·10⁶
- −1,045·10⁶
> Yatay kol: 800·16,33·(−18,67) = −0,244·10⁶; düşey kol: 700·(−18,67)·21,33 = −0,279·10⁶. Toplam −0,523·10⁶ mm⁴. {{neden: Yatay kolun çarpım momentini paralel eksen teoremiyle bul ¦ Düşey kolun çarpım momentini paralel eksen teoremiyle bul}}

? coktan
Yarıçapı 60 mm olan yarım daire biçimli bir alanın, sentroidinden geçen ve çapa paralel eksene göre atalet momenti kaç mm⁴'tür?
- 5,09·10⁶
- 2,54·10⁶
* 1,42·10⁶
- 0,71·10⁶
- 3,67·10⁶
> I_x' = πr⁴/8 − (πr²/2)(4r/(3π))² = 0,1098r⁴ = 1,42·10⁶ mm⁴. 5,09·10⁶ çapa göre değerdir. {{neden: Çap momentinden paralel eksen terimini çıkarıp sentroide taşı}}

? coktan
Kenarı 100 mm olan kare bir kesitin köşegenine göre atalet momenti kaç mm⁴'tür?
- 4,17·10⁶
- 16,67·10⁶
* 8,33·10⁶
- 11,79·10⁶
- 5,89·10⁶
> Karede I_x' = I_y' ve I_x'y' = 0 olduğundan sentroidden geçen her eksen için I aynıdır: a⁴/12 = 8,33·10⁶ mm⁴.

? coktan
Alanları eşit olan dolu kare ve dolu daire kesitlerin sentroid eksenlerine göre atalet momentlerinin oranı (kare/daire) kaçtır?
- 0,785
- 1,000
* 1,047
- 1,273
- 0,955
> a² = πr² ⇒ (a⁴/12)/(πr⁴/4) = π²r⁴/12 · 4/(πr⁴) = π/3 = 1,047. {{neden: Kare ve dairenin alanlarını eşitle ¦ Alan eşitliğini kullanarak atalet momentlerinin oranını sadeleştir}}

? dy
Asal atalet eksenlerine göre çarpım atalet momenti sıfırdır.
= doğru
> Asal eksenler, I_xy = 0 olan ve I'nın en büyük/en küçük değerleri aldığı eksenlerdir.

? dy
Bir kesitin x ve y eksenlerine göre atalet momentleri eşitse bu eksenler her zaman asal eksendir.
= yanlış
> Eşit kollu L kesitte I_x = I_y'dir ama I_xy ≠ 0'dır; asal eksenler 45° dönmüştür.

? klasik
Simetrik olmayan bir I kesit: alt başlık 150 mm × 20 mm (y: 0–20), gövde 20 mm × 200 mm (y: 20–220), üst başlık 100 mm × 20 mm (y: 220–240). Sentroidi ve yatay sentroid eksenine göre atalet momentini bulunuz.
= A = 9000 mm²; **ȳ = 107,8 mm** (alttan). Alt başlık: 0,1·10⁶ + 3000·97,78² = 28,78·10⁶. Gövde: 13,33·10⁶ + 4000·12,22² = 13,93·10⁶. Üst başlık: 0,067·10⁶ + 2000·122,22² = 29,94·10⁶. **I_x' = 72,66·10⁶ mm⁴**. Puanlama: sentroid 1, üç parça 3, toplam 1. {{neden: Üç dikdörtgen parçanın alanlarını topla ¦ Alan ağırlıklı ortalamadan bileşik sentroid yüksekliğini bul ¦ Alt başlık için paralel eksen teoremini uygula ¦ Gövde için paralel eksen teoremini uygula ¦ Üst başlık için paralel eksen teoremini uygula ¦ Üç parçanın taşınmış atalet momentlerini topla}}
> Kendi momentleri küçük olan başlıklar, Steiner terimleri sayesinde toplamın çoğunu oluşturur.

? klasik
Eşit olmayan kollu bir L kesit, 100 mm × 10 mm yatay kol (x: 0–100, y: 0–10) ve 10 mm × 70 mm düşey koldan (x: 0–10, y: 10–80) oluşur. Sentroidi, I_x', I_y', I_x'y' değerlerini, asal atalet momentlerini ve asal eksen doğrultusunu bulunuz.
= A = 1700 mm²; **x̄ = 31,47 mm, ȳ = 21,47 mm**. **I_x' = 0,953·10⁶, I_y' = 1,673·10⁶, I_x'y' = −0,741·10⁶ mm⁴**. Ortalama 1,313·10⁶; R = √(0,36² + 0,741²)·10⁶ = 0,824·10⁶. **I_maks = 2,137·10⁶, I_min = 0,489·10⁶ mm⁴**. tan 2θ_p = −2I_x'y'/(I_x' − I_y') = 1,482/(−0,72) ⇒ I_maks ekseni x' ekseninden saatin tersi yönünde **57,9°**, I_min ekseni −32,1°'dedir. Puanlama: sentroid 1, üç moment 2, asal momentler 1, doğrultu 1. {{neden: İki dikdörtgen kolun alanlarını topla ¦ Alan ağırlıklı ortalamadan sentroid koordinatlarını bul ¦ Parçalara paralel eksen teoremi uygulayarak sentroid momentlerini bul ¦ Mohr çemberinin merkezini ve yarıçapı R değerini bul ¦ Ortalama değere R ekleyip çıkararak asal momentleri bul ¦ Asal eksen açısı için tanjant bağıntısını yaz ¦ İşaretlere göre asal eksenlerin yönelim açılarını belirle}}
> Sağlama: I_maks + I_min = I_x' + I_y' = 2,626·10⁶ mm⁴. {{neden: Asal momentler toplamının eksen momentleri toplamına eşitliğini doğrula}}

? klasik
Bir üçgenin (taban b, yükseklik h) tabanına göre atalet momentinin bh³/12 olduğunu integrasyonla gösteriniz.
= Tabandan y yükseklikte, dy kalınlığında yatay şerit seçilir. Benzer üçgenlerden şerit genişliği b(h − y)/h; dA = b(h − y)/h dy. I_taban = ∫₀ʰ y²·b(h − y)/h dy = (b/h)(h⁴/3 − h⁴/4) = **bh³/12**. Puanlama: şerit seçimi 1, genişlik ifadesi 2, integral 2. {{neden: Yatay şeridin diferansiyel alanını benzer üçgenlerden yaz ¦ Diferansiyel alanın tabana göre momentini integre et}}
> Steiner ile sentroid eksenine taşınırsa bh³/12 − (bh/2)(h/3)² = bh³/36 bulunur.

? klasik
Yarıçapı 100 mm olan yarım daire biçimli bir alanın çapına göre atalet momentini ve sentroidinden geçen, çapa paralel eksene göre atalet momentini bulunuz.
= Çapa göre: I = πr⁴/8 = **39,27·10⁶ mm⁴**. Sentroid çaptan 4r/(3π) = 42,44 mm uzakta, A = πr²/2 = 15 708 mm². Steiner: I_x' = 39,27·10⁶ − 15 708·42,44² = 39,27·10⁶ − 28,29·10⁶ = **10,98·10⁶ mm⁴**. Puanlama: çap ekseni 2, Steiner ile taşıma 3. {{neden: Yarım dairenin çap eksenine göre atalet momenti formülünü uygula ¦ Yarım dairenin sentroid uzaklığını ve alanını yaz ¦ Çap momentinden paralel eksen terimini çıkarıp sentroide taşı}}
> Burada A d² çıkarılır, çünkü bilinen değer sentroidden geçmeyen eksene aittir.

? klasik
Simetrik bir I kesitte gövde 10 mm × 200 mm, başlıkların genişliği 120 mm'dir; başlıklar gövdenin üstüne ve altına eklenir. Kesitin yatay sentroid eksenine göre atalet momentinin 60·10⁶ mm⁴ olması için başlık kalınlığı t ne olmalıdır?
= Gövde: 10·200³/12 = 6,67·10⁶ mm⁴. Başlıklar: 2[120t³/12 + 120t(100 + t/2)²]. Denklem: 6,67·10⁶ + 2[10t³ + 120t(100 + t/2)²] = 60·10⁶. Sayısal çözüm (deneme ya da Newton yöntemi): **t ≈ 18,6 mm**. Toplam yükseklik 237 mm olur. Puanlama: gövde 1, başlık ifadesi 2, denklem çözümü 2. {{neden: Gövdenin sentroid eksenine göre atalet momentini bul ¦ İki başlığın atalet momentini t cinsinden paralel eksenle yaz ¦ Gövde ve başlık momentlerinin toplamını hedef değere eşitle}}
> t ≪ 100 mm kabulüyle 2·120t·100² ≈ 53,3·10⁶ ⇒ t ≈ 22 mm ilk tahmini verir; t/2 terimi hesaba katılınca değer düşer. {{neden: Küçük t terimlerini ihmal edip yaklaşık denklemi kur ¦ Yaklaşık denklemden başlangıç tahminini bul}}

? klasik
Çelikten (ρ = 7850 kg/m³) bir volan, dış yarıçapı 0,3 m ve kalınlığı 0,05 m olan bir disktir; ortasında 0,05 m yarıçaplı bir mil deliği vardır. Volanın kütlesini, kendi eksenine göre kütle atalet momentini ve atalet yarıçapını bulunuz.
= m = ρπ(R² − r²)t = 7850·π·(0,09 − 0,0025)·0,05 = **107,9 kg**. Halka disk için I = ½m(R² + r²) = ½·107,9·0,0925 = **4,99 kg·m²**. k = √(I/m) = **0,215 m**. Puanlama: kütle 2, I 2, k 1. {{neden: Yoğunluğu halka diskin hacmiyle çarparak kütleyi bul ¦ Halka disk atalet momenti formülüne kütleyi ve yarıçapları yaz ¦ Atalet yarıçapı tanımını uygula}}
> Dolu diskten deliğin atalet momenti çıkarılarak da aynı sonuç bulunur.

? klasik
300 mm genişliğinde ve 100 mm yüksekliğinde dikdörtgen bir levha kesitinde, yatay sentroid ekseni üzerinde ve düşey eksenden ±90 mm uzakta iki adet 20 mm yarıçaplı delik vardır. Düşey sentroid eksenine göre atalet momentini bulunuz.
= Dikdörtgen: 100·300³/12 = 225·10⁶ mm⁴. Her delik: π·20⁴/4 + π·20²·90² = 0,126·10⁶ + 10,18·10⁶ = 10,30·10⁶. **I_y = 225·10⁶ − 2·10,30·10⁶ = 204,4·10⁶ mm⁴**. Simetriden sentroid değişmez. Puanlama: dikdörtgen 1, delik Steiner 2, sonuç 2. {{neden: Dikdörtgenin kendi düşey sentroid eksenine göre atalet momentini yaz ¦ Dairenin kendi atalet momentine paralel eksen terimini ekle ¦ Dikdörtgenden iki deliğin atalet momentlerini çıkar}}
> Delikler simetrik olduğu için sentroid levhanın merkezinde kalır.

? klasik
Bir Z kesit: düşey gövde 10 mm × 160 mm (x: −5–5, y: −80–80), üst başlık 70 mm × 10 mm (x: −5–65, y: 80–90), alt başlık 70 mm × 10 mm (x: −65–5, y: −90–−80). Sentroid orijindedir. I_x, I_y, I_xy ve asal momentleri bulunuz.
= I_x = 10·160³/12 + 2(70·10³/12 + 700·85²) = 3,41·10⁶ + 10,13·10⁶ = **13,54·10⁶ mm⁴**. I_y = 160·10³/12 + 2(10·70³/12 + 700·30²) = 0,013·10⁶ + 1,83·10⁶ = **1,845·10⁶ mm⁴**. I_xy = 700·30·85 + 700·(−30)·(−85) = **3,57·10⁶ mm⁴**. Ortalama 7,69·10⁶, R = √(5,85² + 3,57²)·10⁶ = 6,85·10⁶. **I_maks = 14,54·10⁶, I_min = 0,84·10⁶ mm⁴**; I_maks ekseni x ekseninden saat yönünde 15,7°. Puanlama: I_x 1, I_y 1, I_xy 1, asal değerler 1, doğrultu 1. {{neden: Gövdeye iki başlığın paralel eksen teoremli I_x katkısını ekle ¦ Gövdeye iki başlığın paralel eksen teoremli I_y katkısını ekle ¦ İki başlık için paralel eksen teoremiyle çarpım momentini topla ¦ Mohr çemberinin merkezini ve yarıçapını bul ¦ Ortalama değere Mohr çemberi yarıçapını ekleyip çıkararak asal momentleri bul}}
> Z kesit nokta simetriktir; sentroid simetri merkezindedir ama hiçbir eksen simetri ekseni değildir.
