# 10. Hafta: Ağırlık Merkezi, Kütle Merkezi ve Sentroid

## kolay

? coktan
Yüksekliği 30 cm olan bir üçgen levhanın sentroidi tabandan kaç cm yukarıdadır?
- 15
* 10
- 20
- 7,5
- 12
> Üçgenin sentroidi tabandan h/3 = 30/3 = 10 cm yukarıdadır.

? coktan
Yarıçapı 0,3 m olan yarım daire biçimli homojen bir levhanın sentroidi çaptan kaç m uzaktadır?
- 0,150
- 0,191
* 0,127
- 0,100
- 0,212
> 4r/(3π) = 4·0,3/(3π) = 0,127 m. 0,191 m değeri yarım daire yayına (2r/π) aittir. {{neden: Yarım daire levha sentroid formülünde yarıçapı yerine koy}}

? coktan
Homojen bir cismin kütle merkezi ile sentroidi hangi koşulda çakışır?
- Cisim simetrik değilse
* Cismin yoğunluğu her noktada aynıysa
- Cisim yalnızca düzlemsel ise
- Cisim üzerinde delik yoksa
- Cisim mesnetlenmişse
> Yoğunluk sabitse ρ sadeleşir ve kütle merkezi yalnızca geometriye bağlı hâle gelir.

? coktan
Bir alan 4 m × 2 m'lik bir dikdörtgen (x: 0–4 m, y: 0–2 m) ile 2 m × 6 m'lik bir dikdörtgenden (x: 4–6 m, y: 0–6 m) oluşur. Bileşik alanın x̄ koordinatı kaç m'dir?
- 3,0
- 4,2
- 3,5
* 3,8
- 2,2
> A₁ = 8 m² (x = 2), A₂ = 12 m² (x = 5). x̄ = (16 + 60)/20 = 3,8 m. {{neden: Her dikdörtgenin alanını ve orta noktasını yaz ¦ Alanlarla ağırlıklı ortalama alarak x̄'ı bul}}

? coktan
1 m × 2 m'lik dikdörtgen bir alan, 2 m'lik kenarı etrafında tam döndürülüyor. Pappus teoremine göre oluşan cismin hacmi kaç m³'tür?
- 3,14
- 12,57
* 6,28
- 4,00
- 2,00
> V = 2π·ȳ·A = 2π·0,5·2 = 2π = 6,28 m³; bu, 1 m yarıçaplı ve 2 m yüksekliğinde silindirin hacmidir. {{neden: Pappus hacim teoreminde sentroid uzaklığı ve alanı yerine koy}}

? coktan
Bir alanın iki simetri ekseni varsa sentroidi nerededir?
- Eksenlerden birinin ucunda
* İki simetri ekseninin kesişim noktasında
- Alanın en uzak köşesinde
- Eksenlerin dışında herhangi bir noktada
- Belirlenemez; mutlaka integral gerekir
> Sentroid her simetri ekseninin üzerinde olmak zorundadır; iki eksenin ortak noktası tektir.

? dy
Düzgün bir yer çekimi alanında bir cismin ağırlık merkezi ile kütle merkezi aynı noktadır.
= doğru
> g sabitse dW = g dm olur ve g sadeleşir.

? dy
Bir alanın sentroidi her zaman alanın malzemesi üzerinde bulunur.
= yanlış
> L biçimli kesit veya halka gibi şekillerde sentroid boşlukta kalabilir.

? dy
Bir kirişe etkiyen yayılı yükün bileşkesi, yük diyagramının alanına eşittir ve diyagramın sentroidinden geçer.
= doğru
> R = ∫ w dx ve x̄ = ∫ x w dx / ∫ w dx.

? klasik
Ağırlık merkezi, kütle merkezi ve sentroid kavramlarını tanımlayınız ve hangi koşullarda çakıştıklarını açıklayınız.
= Ağırlık merkezi, cismin parçacıklarına etkiyen paralel ağırlık kuvvetlerinin bileşkesinin geçtiği noktadır. Kütle merkezi kütlenin ortalama konumudur. Sentroid yalnızca geometriye bağlı geometrik merkezdir (hacim, alan veya çizgi için). Yer çekimi ivmesi cisim boyunca sabitse ağırlık merkezi ile kütle merkezi çakışır; cisim ayrıca homojense (yoğunluk sabit) her ikisi sentroid ile çakışır. Puanlama: üç tanım 3, iki koşul 2.
> Farklı malzemeli cisimlerde kütle merkezi sentroidden ayrılır.

? klasik
Bir kirişe 4 m boyunca, sol uçta 0 ve sağ uçta 6 kN/m olan doğrusal artan (üçgen) yayılı yük etkiyor. Bileşke kuvvetin büyüklüğünü ve sol uçtan uzaklığını bulunuz.
= R = ½·6·4 = **12 kN**. Bileşke üçgenin sentroidinden geçer; sentroid büyük uçtan L/3, sol (sıfır) uçtan 2L/3 = 2·4/3 = **2,667 m** uzaktadır. Puanlama: büyüklük 2, konum 3.
> Üçgen yükün bileşkesi yükün büyük olduğu uca daha yakındır.

? klasik
Ters T biçimli bir kesit, 300 mm genişliğinde ve 50 mm kalınlığında yatay bir alt başlık ile bunun üstünde ortalanmış, 50 mm kalınlığında ve 250 mm yüksekliğinde düşey bir gövdeden oluşur. Sentroidin alt kenardan yüksekliğini bulunuz.
= Başlık: A = 15 000 mm², y = 25 mm. Gövde: A = 12 500 mm², y = 50 + 125 = 175 mm. ȳ = (15 000·25 + 12 500·175)/27 500 = (375 000 + 2 187 500)/27 500 = **93,2 mm**. Simetriden x̄ kesitin orta ekseni üzerindedir. Puanlama: parçalara ayırma 1, parça sentroidleri 2, sonuç 2. {{neden: Alt başlığın alanını ve sentroid yüksekliğini yaz ¦ Gövdenin alanını ve alt kenardan yüksekliğini yaz ¦ Alanlarla ağırlıklı ortalama alarak ȳ'ı bul}}
> Sentroid, alanı büyük olan başlığa yakındır.

? klasik
Dik kenarları 0,3 m (yatay) ve 0,6 m (düşey) olan bir dik üçgen alan, düşey kenarı etrafında tam döndürülüyor. Oluşan koninin hacmini Pappus teoremiyle bulunuz ve koni formülüyle karşılaştırınız.
= Üçgenin alanı A = ½·0,3·0,6 = 0,09 m²; sentroidinin döndürme eksenine (düşey kenara) uzaklığı 0,3/3 = 0,1 m. V = 2π·0,1·0,09 = **0,0565 m³**. Koni formülü πr²h/3 = π·0,09·0,6/3 = 0,0565 m³ ile aynıdır. Puanlama: alan 1, sentroid uzaklığı 2, hacim 1, karşılaştırma 1. {{neden:  ¦ Pappus hacim teoreminde sentroid uzaklığı ve alanı kullan ¦ }}
> Pappus teoreminde kullanılan uzaklık, sentroidin döndürme eksenine dik uzaklığıdır.

? klasik
İnce homojen bir tel üç düz parçadan oluşur: (0, 0) ile (0; 0,5) m arasında düşey parça, (0, 0) ile (0,8; 0) m arasında yatay parça ve (0,8; 0) ile (0,8; 0,3) m arasında düşey parça. Telin sentroidini bulunuz.
= Parçalar: L₁ = 0,5 m (0; 0,25), L₂ = 0,8 m (0,4; 0), L₃ = 0,3 m (0,8; 0,15). L = 1,6 m. x̄ = (0 + 0,8·0,4 + 0,3·0,8)/1,6 = 0,56/1,6 = **0,35 m**. ȳ = (0,5·0,25 + 0 + 0,3·0,15)/1,6 = 0,17/1,6 = **0,106 m**. Puanlama: parça uzunlukları ve sentroidleri 2, x̄ 1,5, ȳ 1,5. {{neden: Her tel parçasının uzunluğunu ve orta noktasını yaz ¦ Uzunluklarla ağırlıklı ortalama alarak x̄'ı bul ¦ Uzunluklarla ağırlıklı ortalama alarak ȳ'ı bul}}
> Tel için ağırlık olarak uzunluk kullanılır.

? klasik
Yarıçapı 100 mm olan çeyrek daire biçimli bir levhanın alanını ve sentroidinin iki düz kenara uzaklığını bulunuz.
= A = π·100²/4 = **7854 mm²**. Sentroid her iki düz kenardan 4r/(3π) = 400/(3π) = **42,4 mm** uzaktadır. Puanlama: alan 2, sentroid 3. {{neden: Çeyrek daire alan formülünde yarıçapı yerine koy ¦ }}
> Çeyrek daire, açıortayına göre simetrik olduğundan iki koordinat eşittir.

? klasik
Yarıçapı 0,2 m olan yarım daire biçimli bir levha ile aynı yarıçaplı yarım daire biçiminde bükülmüş ince bir telin sentroidlerinin çaptan uzaklıklarını karşılaştırınız.
= Levha (alan): 4r/(3π) = 0,8/(3π) = **0,0849 m**. Tel (yay): 2r/π = 0,4/π = **0,127 m**. Tel sentroidi daha uzaktadır, çünkü telin bütün malzemesi çevrede, levhanın malzemesinin bir kısmı ise çapa yakındır. Puanlama: iki değer 2+2, yorum 1. {{neden: Yarım daire levha sentroid formülünde yarıçapı yerine koy ¦ Yarım daire yay sentroid formülünde yarıçapı yerine koy}}
> Levhanın alanı πr²/2 = 0,0628 m², telin uzunluğu πr = 0,628 m'dir.

## orta

? coktan
Bir L kesit, 100 mm × 20 mm yatay bir kol (x: 0–100, y: 0–20 mm) ile bunun sol ucunun üstüne oturan 20 mm × 80 mm düşey bir koldan (x: 0–20, y: 20–100 mm) oluşur. Sentroidin koordinatları (mm) nedir?
- (50; 50)
- (27,8; 27,8)
* (32,2; 32,2)
- (36,7; 36,7)
- (40,0; 40,0)
> A₁ = 2000 (50; 10), A₂ = 1600 (10; 60). x̄ = (100 000 + 16 000)/3600 = 32,2 mm; simetriden ȳ de 32,2 mm. {{neden: İki dikdörtgen kolun alanını ve sentroidini yaz ¦ Alanlarla ağırlıklı ortalama alarak x̄'ı bul}}

? coktan
200 mm × 100 mm dikdörtgen bir levhanın sol alt köşesi orijindedir. Merkezi (150, 50) mm olan 30 mm yarıçaplı bir delik açılıyor. Levhanın x̄ koordinatı kaç mm'dir?
- 100,0
- 108,2
- 95,4
* 91,8
- 88,1
> A = 20 000 − 2827,4 = 17 172,6 mm². x̄ = (20 000·100 − 2827,4·150)/17 172,6 = 91,8 mm. {{neden: Dikdörtgen alandan dairesel delik alanını çıkar ¦ Deliği negatif alan alarak ağırlıklı ortalamayı yaz}}

? coktan
y = √x eğrisi, x ekseni ve x = 4 m doğrusu arasındaki alanın x̄ koordinatı kaç m'dir?
- 2,0
- 3,0
* 2,4
- 2,7
- 1,6
> A = (2/3)·4^1,5 = 16/3 m². ∫ x·√x dx = (2/5)·4^2,5 = 12,8 m³. x̄ = 12,8/(16/3) = 2,4 m. {{neden: Eğri altındaki alanı integralle bul ¦ Y eksenine göre birinci alan momentini integralle al ¦ Birinci alan momentini toplam alana böl}}

? coktan
Bir levha, 6 m × 4 m'lik bir dikdörtgen (x: 0–6, y: 0–4 m) ve bunun üstüne oturan bir dik üçgenden oluşur. Üçgenin köşeleri (0, 4), (6, 4) ve (0, 7) m'dir. Levhanın ȳ koordinatı kaç m'dir?
- 2,50
- 3,00
- 2,73
* 2,82
- 3,18
> Dikdörtgen 24 m² (y = 2), üçgen 9 m² (y = 4 + 3/3 = 5). ȳ = (48 + 45)/33 = 2,82 m. {{neden: İki parçanın alanını ve sentroid yüksekliğini yaz ¦ Alanlarla ağırlıklı ortalama alarak ȳ'ı bul}}

? coktan
Yarıçapı 0,5 m olan yarım daire biçimli bir yay, çapı etrafında tam döndürülüyor. Oluşan küre yüzeyinin alanı kaç m²'dir?
- 1,571
- 6,283
* 3,142
- 2,094
- 4,935
> A = 2π·(2r/π)·(πr) = 4πr² = 4π·0,25 = 3,142 m². {{neden: Pappus yüzey alanı teoreminde yay uzunluğu ve sentroidi kullan}}

? coktan
5 m uzunluğundaki bir kiriş parçasına sol uçta 2 kN/m, sağ uçta 8 kN/m olan doğrusal değişen yük etkiyor. Bileşke kuvvetin sol uçtan uzaklığı kaç m'dir?
- 2,5
- 3,33
* 3,0
- 2,0
- 3,5
> Dikdörtgen 10 kN (2,5 m) + üçgen 15 kN (3,333 m). R = 25 kN, x̄ = (25 + 50)/25 = 3,0 m. {{neden: Parça bileşkelerini topla ve kuvvetlerle ağırlıklı ortalama al}}

? dy
Bileşik bir alanın sentroidi hesaplanırken delikler negatif alan olarak alınır.
= doğru
> Deliğin alanı ve birinci momenti toplamdan çıkarılır.

? dy
Kolları eşit kalınlıkta olan bir L kesitin sentroidi kesitin malzemesi üzerinde bulunur.
= yanlış
> Örneğin 100 × 20 ve 20 × 80 mm kollu L kesitin sentroidi (32,2; 32,2) mm'dedir; bu nokta her iki kolun dışında kalır.

? klasik
0,4 m genişliğinde ve 0,3 m yüksekliğinde dikdörtgen bir levhanın üst kenarına, çapı bu kenarla çakışan 0,2 m yarıçaplı yarım daire biçimli bir parça eklenmiştir. Referans alt kenar olmak üzere sentroidin yüksekliğini bulunuz.
= Dikdörtgen: A = 0,12 m², y = 0,15 m. Yarım daire: A = π·0,2²/2 = 0,06283 m², y = 0,3 + 4·0,2/(3π) = 0,3849 m. ȳ = (0,12·0,15 + 0,06283·0,3849)/0,18283 = (0,018 + 0,02418)/0,18283 = **0,231 m**. x̄ simetri ekseni üzerindedir. Puanlama: parça değerleri 2, işlem 2, sonuç 1. {{neden: Parça alan ve sentroidleriyle ağırlıklı ortalama alarak ȳ'ı bul}}
> Yarım dairenin sentroidi çaptan ölçülür; buna dikdörtgenin yüksekliği eklenir.

? klasik
y = x doğrusu ile y = x² parabolü arasında, 0 ≤ x ≤ 1 m aralığında kalan alanın sentroidini integrasyonla bulunuz.
= Düşey şerit: dA = (x − x²) dx; şeridin sentroidi y_el = (x + x²)/2. A = 1/2 − 1/3 = 1/6 m². Q_y = ∫ x(x − x²) dx = 1/3 − 1/4 = 1/12 ⇒ x̄ = **0,5 m**. Q_x = ∫ ½(x² − x⁴) dx = ½(1/3 − 1/5) = 1/15 ⇒ ȳ = (1/15)/(1/6) = **0,4 m**. Puanlama: şerit seçimi 1, alan 1, x̄ 1,5, ȳ 1,5. {{neden: Üst ve alt eğri farkıyla diferansiyel alanı yaz ¦ Düşey şeridin orta noktasını al ¦ Diferansiyel alanı sınırlar arasında integre et ¦ Y eksenine göre birinci alan momentini integre et ¦ Q_y değerini toplam alana böl ¦ X eksenine göre birinci alan momentini integre et ¦ Q_x değerini toplam alana böl}}
> İki eğri arasındaki şeritte y_el, alt ve üst eğrinin ortalamasıdır.

? klasik
Dolu homojen bir parça, 0,2 m yarıçaplı ve 0,5 m yüksekliğinde bir silindir ile bunun üst yüzüne oturan aynı yarıçaplı ve 0,3 m yüksekliğinde bir koniden oluşur. Tabandan ölçülen ağırlık merkezi yüksekliğini bulunuz.
= Silindir: V = π·0,04·0,5 = 0,06283 m³, z = 0,25 m. Koni: V = π·0,04·0,3/3 = 0,01257 m³, z = 0,5 + 0,3/4 = 0,575 m. z̄ = (0,06283·0,25 + 0,01257·0,575)/0,07540 = **0,304 m**. Puanlama: hacimler 2, koni sentroidi 1, sonuç 2. {{neden: Hacimlerle ağırlıklı ortalama alarak z̄'ı bul}}
> Koninin sentroidi tabanından h/4 yukarıdadır.

? klasik
Yarıçapı 0,25 m olan bir çeyrek daire diliminin sınırı ince bir telden yapılmıştır: çeyrek yay ile x ve y eksenleri boyunca uzanan iki yarıçap. Telin sentroidini bulunuz.
= Yay: L = π·0,25/2 = 0,3927 m, sentroid (2r/π; 2r/π) = (0,1592; 0,1592). Yatay yarıçap: 0,25 m, (0,125; 0). Düşey yarıçap: 0,25 m, (0; 0,125). L = 0,8927 m. x̄ = (0,3927·0,1592 + 0,25·0,125)/0,8927 = **0,105 m**; simetriden ȳ = **0,105 m**. Puanlama: parçalar 2, işlem 2, simetri 1. {{neden: Parça uzunluklarıyla ağırlıklı ortalama alarak x̄'ı bul ¦ }}
> Yayın sentroidi için alan formülü 4r/(3π) değil, 2r/π kullanılır.

? klasik
Kesiti 40 mm × 60 mm olan dikdörtgen bir halka, kesitin sentroidi eksenden 150 mm uzakta olacak biçimde döndürülerek elde edilmiştir. Halkanın hacmini ve toplam yüzey alanını bulunuz.
= Hacim: V = 2π·0,15·(0,04·0,06) = **2,26·10⁻³ m³**. Yüzey: kesitin çevresi 2(0,04 + 0,06) = 0,2 m; çevrenin sentroidi de 0,15 m uzaktadır. A = 2π·0,15·0,2 = **0,188 m²**. Puanlama: hacim 2,5, yüzey 2,5. {{neden: Pappus hacim teoreminde kesit alanı ve uzaklığı kullan ¦ Pappus yüzey teoreminde kesit çevresi ve uzaklığı kullan}}
> Dikdörtgenin hem alanının hem çevresinin sentroidi kesitin merkezidir.

? klasik
6 m açıklıklı basit mesnetli bir kirişe (A sol uçta sabit mafsal, B sağ uçta kayıcı mesnet) A'da 0, B'de 9 kN/m olan üçgen yayılı yük etkiyor. Bileşkeyi ve mesnet tepkilerini bulunuz.
= R = ½·9·6 = **27 kN**, A'dan 2·6/3 = 4 m uzakta. ΣM_A: 6B − 27·4 = 0 ⇒ **B = 18 kN**. ΣF_y: **A = 9 kN**. Puanlama: bileşke 2, konum 1, tepkiler 2. {{neden: Üçgen yük alanından bileşkeyi ve sentroid konumunu yaz ¦ A tepkisini elemek için A'ya göre moment al ¦ Moment denkleminden B tepkisini yalnız bırak ¦ Düşey kuvvet dengesinden A tepkisini çek}}
> Yükün büyük ucu B tarafında olduğundan B tepkisi daha büyüktür.

? klasik
Bir çubuk uç uca eklenmiş iki eşit boyutlu parçadan oluşur: 0–0,1 m arasında çelik (ρ = 7850 kg/m³) ve 0,1–0,2 m arasında alüminyum (ρ = 2700 kg/m³). Kütle merkezini ve sentroidi bulunuz.
= Hacimler eşit olduğundan kütleler yoğunluklarla orantılıdır. x̄ = (7850·0,05 + 2700·0,15)/(7850 + 2700) = (392,5 + 405)/10 550 = **0,0756 m**. Sentroid geometrik ortadadır: **0,1 m**. Kütle merkezi ağır olan çelik tarafa kaymıştır. Puanlama: kütle merkezi 3, sentroid 1, yorum 1. {{neden: Yoğunluklarla ağırlıklı ortalama alarak kütle merkezini bul}}
> Farklı yoğunluklu parçalarda ağırlık olarak kütle kullanılır.

? klasik
Bir U (kanal) kesit, 20 mm kalınlığında düşey bir gövde (x: 0–20, y: 20–180 mm) ile 120 mm × 20 mm'lik iki yatay başlıktan (x: 0–120; alt başlık y: 0–20, üst başlık y: 180–200 mm) oluşur. Sentroidin konumunu bulunuz.
= Gövde: A = 3200 mm², x = 10. Başlıkların her biri: A = 2400 mm², x = 60. A = 8000 mm². x̄ = (3200·10 + 2·2400·60)/8000 = (32 000 + 288 000)/8000 = **40 mm**. Yatay simetri ekseninden **ȳ = 100 mm**. Puanlama: parçalar 2, x̄ 2, ȳ 1. {{neden: Gövdenin alanını ve x sentroidini yaz ¦ Her bir başlığın alanını ve x sentroidini yaz ¦ Gövde ve iki başlığın alanlarını topla ¦ Alanlarla ağırlıklı ortalama alarak x̄'ı bul ¦ }}
> Gövdeyi başlıklarla çakışmayacak biçimde 160 mm almak alanın iki kez sayılmasını önler.

## zor

? coktan
Simetrik olmayan bir I kesit: alt başlık 150 mm × 20 mm (y: 0–20), gövde 20 mm × 200 mm (y: 20–220), üst başlık 100 mm × 20 mm (y: 220–240). Tüm parçalar düşey eksene göre ortalanmıştır. Sentroidin alttan yüksekliği kaç mm'dir?
- 120,0
* 107,8
- 98,9
- 113,3
- 102,2
> A = 3000 + 4000 + 2000 = 9000 mm². ȳ = (3000·10 + 4000·120 + 2000·230)/9000 = 970 000/9000 = 107,8 mm. {{neden: Üç dikdörtgen parçanın alanlarını topla ¦ Alanlarla ağırlıklı ortalama alarak ȳ'ı bul}}

? coktan
Dış yarıçapı 0,1 m, iç yarıçapı 0,08 m olan kalın cidarlı, homojen bir yarım küre kabuğunun ağırlık merkezi düz yüzden kaç m uzaktadır?
- 0,0375
- 0,0500
* 0,0454
- 0,0338
- 0,0563
> Dolu yarım küreden iç yarım küre çıkarılır: z̄ = (V₁·3r₁/8 − V₂·3r₂/8)/(V₁ − V₂) = 0,0454 m. İnce kabuk sınırı r/2 = 0,05 m'ye yaklaşır.

? coktan
İnce homojen bir tel, 0,2 m yarıçaplı yarım daire yayı ile bu yayın çapını oluşturan 0,4 m'lik düz parçadan oluşan kapalı bir şekildir. Sentroidin düz parçaya uzaklığı kaç m'dir?
- 0,127
- 0,085
* 0,078
- 0,064
- 0,100
> Yay: L = 0,628 m, y = 2r/π = 0,127 m. Düz parça: 0,4 m, y = 0. ȳ = 0,628·0,127/1,028 = 0,078 m. {{neden: Yay ve düz parçanın uzunluk ile sentroidini yaz ¦ Uzunluklarla ağırlıklı ortalama alarak ȳ'ı bul}}


? coktan
Yarıçapı 0,6 m olan çeyrek daire biçimli bir alan, düz kenarlarından biri etrafında tam döndürülüyor. Pappus teoremiyle hesaplanan hacim kaç m³'tür?
- 0,905
- 0,226
* 0,452
- 0,679
- 0,339
> Oluşan cisim yarım küredir. V = 2π·(4r/(3π))·(πr²/4) = (2/3)πr³ = (2/3)π·0,216 = 0,452 m³. 0,905 m³ tam kürenin hacmidir. {{neden: Pappus hacim teoreminde çeyrek daire alanı ve sentroidini kullan}}

? dy
Döndürme ekseni döndürülen alanın içinden geçiyorsa Pappus-Guldinus hacim teoremi doğrudan uygulanamaz.
= doğru
> Eksenin iki yanındaki parçalar aynı hacmi tarar; teorem eksenin alanı kesmemesini gerektirir.

? dy
Yoğunluğu noktadan noktaya değişen bir cismin kütle merkezi her zaman geometrik sentroidi ile çakışır.
= yanlış
> Kütle merkezi yoğun bölgeye doğru kayar; çakışma yalnızca homojen cisimde (ya da özel simetrik dağılımlarda) olur.

? klasik
300 mm × 200 mm dikdörtgen bir levhanın sol alt köşesi orijindedir. Levhada merkezi (80, 100) mm olan 40 mm yarıçaplı dairesel bir delik ve merkezi (230, 150) mm olan 100 mm × 60 mm dikdörtgen bir boşluk vardır. Levhanın sentroidini bulunuz.
= Dikdörtgen: 60 000 mm² (150; 100). Daire: −5026,5 mm² (80; 100). Boşluk: −6000 mm² (230; 150). A = 48 973,5 mm². x̄ = (9 000 000 − 402 124 − 1 380 000)/48 973,5 = **147,4 mm**. ȳ = (6 000 000 − 502 655 − 900 000)/48 973,5 = **93,9 mm**. Puanlama: tablo 2, x̄ 1,5, ȳ 1,5. {{neden: Dikdörtgen alandan delik ve boşluk alanlarını çıkar ¦ Boşlukları negatif alan alarak x̄'ı bul ¦ Boşlukları negatif alan alarak ȳ'ı bul}}
> Sağ üstteki boşluk sentroidi aşağı, soldaki delik ise sağa iter; iki etki x yönünde kısmen birbirini dengeler.

? klasik
y = h(x/b)ⁿ eğrisi, x ekseni ve x = b doğrusu arasındaki alanın sentroidi için genel ifadeleri integrasyonla çıkarınız ve n = 3, b = 2 m, h = 8 m için sayısal değerleri bulunuz.
= Düşey şerit: dA = y dx. A = ∫₀ᵇ h(x/b)ⁿ dx = bh/(n + 1). Q_y = ∫ x·y dx = b²h/(n + 2) ⇒ x̄ = **(n + 1)b/(n + 2)**. Q_x = ∫ (y²/2) dx = bh²/(2(2n + 1)) ⇒ ȳ = **(n + 1)h/(2(2n + 1))**. Sayısal: A = 16/4 = **4 m²**, x̄ = 4·2/5 = **1,6 m**, ȳ = 4·8/14 = **2,286 m**. Puanlama: genel ifadeler 3, sayısal değerler 2. {{neden:  ¦ Diferansiyel alanı sınırlar arasında integre et ¦ Y eksenine göre birinci alan momentini integre et ¦ Q_y ifadesini toplam alan A'ya böl ¦ X eksenine göre birinci alan momentini integre et ¦ Q_x ifadesini toplam alan A'ya böl ¦ Verilen n, b ve h değerlerini yerine koy}}
> n = 2 için x̄ = 3b/4 ve ȳ = 3h/10 olur; tablodaki parabolik dış alan sonuçlarıyla aynıdır.

? klasik
Yüksekliği h ve taban yarıçapı r olan dolu, homojen bir koninin ağırlık merkezinin tepeden uzaklığını integrasyonla bulunuz.
= Tepeden x uzaklıkta, kalınlığı dx olan ince disk seçilir; yarıçapı rx/h, hacmi dV = π(rx/h)² dx. V = ∫₀ʰ π r² x²/h² dx = πr²h/3. ∫ x dV = π r²/h² · h⁴/4 = πr²h²/4. x̄ = (πr²h²/4)/(πr²h/3) = **3h/4** (tepeden), yani tabandan h/4. Puanlama: eleman seçimi 1, hacim 1,5, birinci moment 1,5, sonuç 1. {{neden: Disk hacmini tepe ile taban arasında integre et ¦ Birinci hacim momentini integre et ¦ Birinci hacim momentini toplam hacme böl}}
> Kütlenin çoğu taban tarafında olduğundan ağırlık merkezi tabana yakındır.

? klasik
Yarıçapı r olan dolu, homojen bir yarım kürenin ağırlık merkezinin düz yüzden uzaklığının 3r/8 olduğunu integrasyonla gösteriniz.
= Düz yüzden z yükseklikte, kalınlığı dz olan disk: yarıçap √(r² − z²), dV = π(r² − z²) dz. V = ∫₀ʳ π(r² − z²) dz = 2πr³/3. ∫ z dV = π(r⁴/2 − r⁴/4) = πr⁴/4. z̄ = (πr⁴/4)/(2πr³/3) = **3r/8**. Puanlama: eleman 1, hacim 1,5, moment 1,5, sonuç 1. {{neden: Disk hacmini düz yüzden tepeye integre et ¦ Birinci hacim momentini integre et ¦ Birinci hacim momentini toplam hacme böl}}
> Aynı yolla ince yarım küre kabuğunda sonuç r/2 çıkar.

? klasik
Köşeleri (1, 0), (2, 0) ve (1, 1) m olan üçgen bir alan, y ekseni etrafında tam döndürülüyor. Oluşan cismin hacmini Pappus teoremiyle bulunuz.
= Üçgenin alanı A = ½·1·1 = 0,5 m². Sentroidin x koordinatı (1 + 2 + 1)/3 = 4/3 m; bu, döndürme eksenine uzaklıktır. V = 2π·(4/3)·0,5 = **4,19 m³**. Eksen üçgeni kesmediği için teorem geçerlidir. Puanlama: alan 1, sentroid 2, hacim 1, geçerlilik koşulu 1. {{neden:  ¦ Köşe x koordinatlarının aritmetik ortalamasını al ¦ Pappus hacim teoreminde uzaklık ve alanı yerine koy}}
> Üçgenin sentroidi köşe koordinatlarının ortalamasıdır.

? klasik
8 m açıklıklı basit mesnetli bir kirişte (A: x = 0 sabit mafsal, B: x = 8 m kayıcı mesnet) 0–4 m arasında 3 kN/m düzgün yayılı yük ve 4–8 m arasında x = 4 m'de 0'dan x = 8 m'de 6 kN/m'ye doğrusal artan yük vardır. Mesnet tepkilerini bulunuz.
= Düzgün yük: 12 kN, x = 2 m. Üçgen yük: ½·6·4 = 12 kN, x = 4 + 2·4/3 = 6,667 m. ΣM_A: 8B − 12·2 − 12·6,667 = 0 ⇒ 8B = 104 ⇒ **B = 13 kN**. ΣF_y: **A = 24 − 13 = 11 kN**. Puanlama: bileşkeler 2, konumlar 1, tepkiler 2. {{neden: Yük bileşkeleriyle A'ya göre moment dengesini yaz ¦ Sabit moment terimlerini toplayıp karşıya at ¦ Denklemden B tepkisini yalnız bırak ¦ Düşey kuvvet dengesinden A tepkisini çek}}
> Sağlama: ΣM_B = −8A + 12·6 + 12·1,333 = −88 + 72 + 16 = 0. {{neden: B'ye göre moment alıp sıfır çıktığını doğrula}}

? klasik
400 mm × 200 mm dikdörtgen bir levhanın sol alt köşesi orijindedir. Levhanın yatay orta ekseni (y = 100 mm) üzerinde, merkezi x = d olan 50 mm yarıçaplı bir delik açılacaktır. Levhanın x̄ koordinatının 190 mm olması için d ne olmalıdır?
= A₁ = 80 000 mm² (x = 200), A₂ = π·50² = 7854 mm². x̄ = (80 000·200 − 7854·d)/(80 000 − 7854) = 190 ⇒ 7854·d = 16 000 000 − 190·72 146 = 2 292 260 ⇒ **d = 291,9 mm**. Delik 241,9–341,9 mm arasında kalır, yani levhanın içindedir. Puanlama: denklem 3, çözüm 1, geometrik kontrol 1. {{neden: Dikdörtgenin alanı ile merkezini ve deliğin alanını yaz ¦ Deliği negatif alan alıp hedef x̄ değerine eşitle ¦ Paydayı karşıya çarpıp d'li terimi yalnız bırak ¦ Her iki tarafı delik alanına böl}}
> Sentroidi sola kaydırmak için delik sağ yarıya açılmalıdır.

? klasik
Yarıçapı 0,1 m ve yüksekliği 0,4 m olan dolu bir silindirin üst yüzünden, tabanı üst yüzle çakışan 0,1 m yarıçaplı ve 0,15 m yüksekliğinde konik bir oyuk açılmıştır. Ağırlık merkezinin alt yüzden yüksekliğini bulunuz.
= Silindir: V = π·0,01·0,4 = 0,012566 m³, z = 0,2 m. Oyuk koni: V = π·0,01·0,15/3 = 0,0015708 m³; sentroidi tabanından (z = 0,4) h/4 = 0,0375 m aşağıda, z = 0,3625 m. z̄ = (0,012566·0,2 − 0,0015708·0,3625)/(0,012566 − 0,0015708) = 0,0019439/0,010996 = **0,177 m**. Puanlama: hacimler 2, koni sentroidi 1, sonuç 2. {{neden: Silindir ve oyuk koninin hacimlerini yaz ¦ Oyuğu negatif hacim alarak ağırlıklı ortalamayı yaz}}
> Oyuk üst tarafta olduğundan ağırlık merkezi silindirin ortasından (0,2 m) aşağı iner.
