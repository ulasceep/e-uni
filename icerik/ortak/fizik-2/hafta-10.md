# 10. Hafta: Biot–Savart ve Ampère Yasaları

## kolay

? coktan
10 A akım taşıyan sonsuz uzun düz telin 5 cm uzaktaki manyetik alanı nedir?
* 40 µT
- 4 µT
- 400 µT
- 0,4 µT
- 20 µT
> µ₀I/(2πd).

? coktan
Aynı yönde akım taşıyan iki paralel tel arasında nasıl bir kuvvet vardır?
- İtme
* Çekme
- Kuvvet yoktur
- Tellere paralel
- Akımların büyüklüğüne göre değişir
> Aynı yönlü akımlar çeker.

? coktan
İdeal bir selenoidin içindeki manyetik alan hangi ifadeyle verilir?
- µ₀I/(2πr)
- µ₀I/(2R)
* µ₀nI
- µ₀NI/(2πr)
- 0
> n: birim uzunluktaki sarım sayısı.

? coktan
Ampère yasasının ifadesi hangisidir?
- ∮ E · dA = Q/ε₀
- ∮ B · dA = 0
- ∮ E · dl = 0
* ∮ B · dl = µ₀I_iç
- F = qv × B
> Kapalı yoldaki çizgi integrali.

? coktan
Sonsuz düz telin manyetik alan çizgilerinin biçimi nedir?
- Telden çıkan radyal doğrular
- Tele paralel doğrular
- Spiraller
- Elipsler
* Teli çevreleyen eş merkezli çemberler
> Sağ el kuralı.

? dy
Toroidin dışındaki manyetik alan (ideal durumda) sıfırdır.
= doğru
> Dış çember yol, net sıfır akımı çevreler.

? klasik
Biot–Savart yasasını yazınız. R yarıçaplı, I akımı taşıyan çember biçimli bir halkanın merkezindeki alanın B = µ₀I/(2R) olduğunu gösteriniz. R = 10 cm, I = 5 A için tek sarım ve 50 sarım durumlarında alanı hesaplayınız.
= dB = (µ₀/4π) I dl × r̂/r². Merkezde her dl, r̂'ye diktir ve uzaklık R'dir; tüm katkılar aynı yöndedir (halka düzlemine dik): B = (µ₀I/(4πR²)) ∮ dl = (µ₀I/(4πR²)) · 2πR = µ₀I/(2R). Sayısal: 4π × 10⁻⁷ · 5/(0,2) ≈ 31,4 µT; 50 sarım ≈ 1,57 mT. Puanlama: yasa 2, türetme 5, sayısal 3. {{neden: Türetilen halka formülünde verileri yerine koyup sarım sayısıyla çarp}}
> Sarım sayısı alanı doğrudan çarpar.

? klasik
Sonsuz uzun düz bir telin manyetik alanını Ampère yasasıyla bulunuz. 10 A akım taşıyan telden 5 cm ve 20 cm uzaktaki alanları hesaplayınız.
= Tel etrafında r yarıçaplı çember yol: simetriden B yol boyunca sabit ve yola teğet ⇒ ∮ B · dl = B · 2πr = µ₀I ⇒ B = µ₀I/(2πr). 5 cm: 4π × 10⁻⁷ · 10/(2π · 0,05) = 40 µT; 20 cm: 10 µT. Puanlama: yol seçimi 3, türetme 3, sayısal 4. {{neden: Ampère yasasında sabit B'yi integral dışına çıkarıp çember çevresiyle çarp ¦ Denklemden manyetik alan B'yi yalnız bırak ¦ Verilen iki uzaklığı türetilen alan formülünde yerine koy}}
> Alan uzaklıkla ters orantılıdır.

? klasik
Paralel iki uzun tel 5 cm arayla 10 A ve 20 A akımları taşımaktadır. (a) Birim uzunluk başına kuvveti bulunuz. (b) Akımlar aynı yönde ve zıt yönde iken kuvvetin türü nedir? (c) 20 A'lik telin 10 A'lik telde oluşturduğu alanı ve bu alanın 1 m'lik tele uyguladığı kuvveti hesaplayarak sonucu doğrulayınız.
= (a) F/L = µ₀I₁I₂/(2πd) = 2 × 10⁻⁷ · 200/0,05 = 8 × 10⁻⁴ N/m. (b) Aynı yönde çekme, zıt yönde itme. (c) B₂ = µ₀ · 20/(2π · 0,05) = 80 µT; F = I₁LB₂ = 10 · 1 · 8 × 10⁻⁵ = 8 × 10⁻⁴ N ✓. Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Paralel iki tel arasındaki birim uzunluk kuvveti formülünü uygula ¦ Uzun düz tel formülüyle ikinci telin oluşturduğu alanı bul ¦ İlk tele etkiyen manyetik kuvvet formülüyle sonucu doğrula}}
> İki tele etkiyen kuvvetler eşit ve zıttır (Newton'un 3. yasası).

? klasik
Birim uzunlukta n = 1000 sarım olan uzun bir selenoidden 2 A akım geçmektedir. (a) İçerideki alanı Ampère yasasıyla türetip hesaplayınız. (b) Selenoidin uzunluğu 40 cm ise toplam sarım sayısı nedir? (c) İçeriye manyetik geçirgenliği yüksek bir demir çekirdek konunca alan neden büyük ölçüde artar?
= (a) Dikdörtgen yol: içerideki kenar (L) boyunca B, dışarıda ≈ 0, dik kenarlarda B · dl = 0 ⇒ BL = µ₀(nL)I ⇒ B = µ₀nI = 4π × 10⁻⁷ · 1000 · 2 ≈ 2,51 mT. (b) N = nL = 400. (c) Demir çekirdekteki atomik manyetik momentler dış alanla hizalanır ve alanı yüzlerce–binlerce kat güçlendirir (ferromanyetizma); elektromıknatıslar bu yüzden çekirdekli yapılır. Puanlama: (a) 5, (b) 2, (c) 3. {{neden:  ¦ Ampère yasasında kapalı yol integralini sarılan toplam akıma eşitle ¦ İki taraftan L'yi sadeleştirip verilenleri yerine koy ¦ Birim uzunluktaki sarım sayısını selenoid uzunluğuyla çarp}}
> Selenoid içindeki alan, yarıçaptan ve iç noktanın konumundan bağımsızdır (ideal durumda).

? klasik
Yarıçapı 5 cm olan yarım çember biçimli bir tel ile iki düz uzantıdan oluşan bir iletkenden 4 A akım geçmektedir; düz kısımlar yarım çemberin merkezinden geçen doğru üzerindedir. Merkezdeki manyetik alanı bulunuz.
= Düz kısımlar merkezden geçen doğru üzerinde: dl ∥ r̂ ⇒ dl × r̂ = 0, katkı yok. Yarım çember (θ = π): B = µ₀Iθ/(4πR) = µ₀I/(4R) = 4π × 10⁻⁷ · 4/(0,2) ≈ 2,51 × 10⁻⁵ T = 25,1 µT, yarım çember düzlemine dik (yön sağ el kuralıyla). Puanlama: düz kısımlar 4, yay katkısı 6. {{neden:  ¦ Paralel vektörlerin vektörel çarpımı sıfır olduğundan Biot–Savart katkısı olmaz}}
> Merkezden geçen doğrultudaki akımlar o noktada alan oluşturmaz.

? klasik
Ortalama yarıçapı 10 cm olan, 500 sarımlı bir toroidden 3 A akım geçmektedir. Toroidin içindeki alanı Ampère yasasıyla bulunuz. Toroidin içindeki alanın neden sabit olmadığını açıklayınız.
= Toroid içinde r yarıçaplı çember yol: ∮ B · dl = B · 2πr = µ₀NI ⇒ B = µ₀NI/(2πr) = 4π × 10⁻⁷ · 500 · 3/(2π · 0,1) = 3 × 10⁻³ T. B ∝ 1/r: toroidin iç kenarında (küçük r) alan dış kenarına göre daha büyüktür; kesit yarıçapı ortalama yarıçaptan çok küçükse yaklaşık sabit kabul edilir. Puanlama: türetme 5, sayısal 3, yorum 2. {{neden: Simetriden B'yi integral dışına çıkarıp Ampère yasasını tüm sarımlara uygula}}
> Toroid, alanı tamamen içinde tutan "kapalı selenoid"dir.

## orta

? coktan
R = 10 cm, I = 5 A'lik halkanın ekseninde merkezden 10 cm uzakta alan yaklaşık nedir?
* 11,1 µT
- 31,4 µT
- 15,7 µT
- 22,2 µT
- 5,6 µT
> µ₀IR²/(2(z² + R²)^(3/2)).

? coktan
Zıt yönde 10'ar A taşıyan, aralarında 10 cm olan iki paralel telin tam ortasındaki alan nedir?
- 0
* 80 µT
- 40 µT
- 20 µT
- 160 µT
> Ortada iki alan aynı yönde toplanır.

? coktan
Yarıçapı a olan kalın bir telde akım düzgün dağılmışsa telin içinde (r < a) alan nasıl değişir?
- Sabittir
- 1/r ile azalır
* r ile doğrusal artar
- r² ile artar
- Sıfırdır
> B = µ₀Ir/(2πa²). {{neden: Kalın tel içindeki alan r ile doğru orantılıdır}}

? coktan
Kenarı a olan kare halkanın merkezindeki alan hangisidir?
- µ₀I/(2a)
- µ₀I/(πa)
- 4µ₀I/(πa)
* 2√2 µ₀I/(πa)
- √2 µ₀I/(πa)
> Dört kenarın her biri µ₀I√2/(2πa) katkı verir.

? coktan
Helmholtz bobinlerinin temel özelliği nedir?
- Alanı sıfırlarlar
- Alanı yalnızca dışarıda oluştururlar
- Alternatif akımla çalışmazlar
- Tek sarımlıdırlar
* Merkezleri arasında oldukça düzgün bir alan oluştururlar
> Aralık yarıçapa eşitken ikinci türev sıfırlanır.

? dy
Ampère yasası her akım dağılımı için geçerlidir ama manyetik alanı hesaplamak için yalnızca yüksek simetrili durumlarda kullanışlıdır.
= doğru
> Gauss yasasıyla benzer bir durumdur.

? klasik
R yarıçaplı, I akımı taşıyan bir halkanın ekseni üzerinde, merkezden z uzaklıktaki alanın B = µ₀IR²/(2(z² + R²)^(3/2)) olduğunu Biot–Savart yasasıyla gösteriniz. R = 10 cm, I = 5 A, z = 10 cm için hesaplayınız. z ≫ R'de alanın 1/z³ ile azaldığını gösteriniz.
= Her dl ile r⃗ (uzunluk √(z² + R²)) diktir ⇒ dB = µ₀I dl/(4π(z² + R²)). Eksene dik bileşenler simetriyle sadeleşir; eksen bileşeni dB · R/√(z² + R²). B = µ₀IR · 2πR/(4π(z² + R²)^(3/2)) = µ₀IR²/(2(z² + R²)^(3/2)). Sayısal: 4π × 10⁻⁷ · 5 · 0,01/(2 · 0,02^(3/2)) ≈ 1,11 × 10⁻⁵ T. z ≫ R: B ≈ µ₀IR²/(2z³) = µ₀µ/(2πz³) (µ = IπR²): dipol alanı. Puanlama: türetme 5, sayısal 3, limit 2. {{neden:  ¦ Dik açı koşuluyla Biot–Savart yasasının büyüklüğünü yaz ¦ Eksen bileşenini çember çevresi boyunca toplayıp sadeleştir ¦ Verilenleri yerine koy; uzak limitte R²'yi ihmal edip dipol momentini yaz}}
> Elektrik dipolünün alanıyla (2kp/r³) aynı biçimdedir.

? klasik
Kenar uzunluğu a = 20 cm olan kare bir halkadan I = 5 A akım geçmektedir. Sonlu düz tel formülü B = (µ₀I/(4πd))(sin θ₂ − sin θ₁)'i kullanarak merkezdeki alanı bulunuz ve aynı çevre uzunluğundaki çember halkanın merkez alanıyla karşılaştırınız.
= Her kenarın merkeze uzaklığı d = a/2, kenar uçları ±45° görür: B_kenar = (µ₀I/(4π · a/2))(sin 45° + sin 45°) = √2 µ₀I/(2πa). Dört kenar aynı yönde: B = 2√2 µ₀I/(πa) = 2√2 · 4π × 10⁻⁷ · 5/(π · 0,2) ≈ 2,83 × 10⁻⁵ T. Aynı çevre (0,8 m) ⇒ çember R = 0,8/(2π) ≈ 0,127 m ⇒ B = µ₀I/(2R) ≈ 2,47 × 10⁻⁵ T. Kare biraz daha büyük alan verir. Puanlama: tek kenar 4, toplam 3, karşılaştırma 3. {{neden: Tek kenar alanını dörtle çarpıp verilenleri yerine koy ¦ Aynı çevre uzunluğundan çemberin yarıçapını çek ¦ Çember halka merkez alanı formülünü uygulayıp kareyle karşılaştır}}
> Kenarın orta noktası merkeze en yakın nokta olduğu için kare daha güçlü alan üretir.

? klasik
Yarıçapı a = 2 mm olan kalın bir telde I = 10 A akım düzgün dağılmıştır. Ampère yasasıyla (a) r = 1 mm, (b) r = 2 mm, (c) r = 5 mm'deki alanları bulunuz. B(r) grafiğini tarif ediniz.
= (a) r < a: I_iç = I r²/a² ⇒ B = µ₀Ir/(2πa²) = 4π × 10⁻⁷ · 10 · 10⁻³/(2π · 4 × 10⁻⁶) = 0,5 mT. (b) r = a: µ₀I/(2πa) = 1 mT (en büyük). (c) r > a: µ₀I/(2πr) = 0,4 mT. Grafik: merkezde 0, yüzeye kadar doğrusal artış, sonra 1/r ile azalış. Puanlama: (a) 4, (b) 2, (c) 2, grafik 2. {{neden: Düzgün akım yoğunluğundan r yarıçapı içindeki akımı alan oranıyla yaz ¦ Ampère yasasından iç bölge alanını çekip verileri yerine koy ¦ Yüzeyde tüm akım sarıldığından düz tel formülünü uygula ¦ Dış bölgede tüm akım sarıldığından düz tel formülünü uygula}}
> Dolu yüklü kürenin elektrik alanına (Gauss) çok benzer bir davranış.

? klasik
Paralel iki uzun tel (aralarındaki uzaklık 10 cm) aynı yönde I₁ = 10 A ve I₂ = 30 A akım taşımaktadır. (a) Tellerin arasında manyetik alanın sıfır olduğu noktayı, (b) tellerin ortasındaki alanı bulunuz.
= (a) Aynı yönlü akımlarda alanlar teller arasında zıt yönlüdür. x, I₁'den uzaklık: µ₀I₁/(2πx) = µ₀I₂/(2π(0,1 − x)) ⇒ 10(0,1 − x) = 30x ⇒ x = 0,025 m = 2,5 cm (zayıf akıma yakın). (b) Ortada (x = 5 cm): B₁ = 40 µT, B₂ = 120 µT, zıt yönde ⇒ 80 µT, I₂'nin alanı yönünde. Puanlama: (a) 6, (b) 4. {{neden: İki taraftan ortak sabitleri sadeleştirip içler dışlar çarpımı yap ¦ Doğrusal denklemden x uzaklığını çek ¦ Orta noktada her iki telin alanını ayrı ayrı yaz ¦ Zıt yönlü iki alanın farkını al}}
> Zıt yönlü akımlarda alanın sıfır olduğu nokta tellerin dışındadır.

? klasik
Eş eksenli bir kabloda iç iletkenin yarıçapı a, dış iletken kabuğun iç ve dış yarıçapları b ve c'dir. İç iletken +I, dış iletken −I akımı taşır (akımlar düzgün dağılmış). Dört bölgede (r < a, a < r < b, b < r < c, r > c) manyetik alanı Ampère yasasıyla bulunuz.
= r < a: B = µ₀Ir/(2πa²). a < r < b: B = µ₀I/(2πr). b < r < c: I_iç = I − I(r² − b²)/(c² − b²) ⇒ B = (µ₀I/(2πr))(c² − r²)/(c² − b²). r > c: I_iç = 0 ⇒ B = 0. Puanlama: dört bölge 2,5'er. {{neden: İç iletkende alan oranıyla sarılan akımı alıp Ampère yasasını uygula ¦ Yalnızca iç iletken akımı sarıldığından Ampère yasasını uygula ¦ İç akımdan dış kabuğun r içine düşen akım payını çıkar ¦ Sarılan net akımı Ampère yasasına koyup payda eşitle ¦ Eşit ve zıt akımlar birbirini götürdüğünden net akım sıfırdır ¦ Ampère yasasından dış bölgede manyetik alan sıfır çıkar}}
> Dış alanın sıfır olması kablonun çevresindeki cihazlara manyetik girişim yapmamasını sağlar.

? klasik
Dünya'nın manyetik alanının yatay bileşeni 2 × 10⁻⁵ T ve kuzeye yönlüdür. Düşey, uzun bir telden yukarı yönde akım geçmektedir. (a) Telden 1 cm uzakta, telin hangi tarafında toplam yatay alan sıfır olur? (b) Bunun için gereken akım nedir?
= (a) x doğu, y kuzey, z yukarı olsun. Telin bir noktadaki alanı ẑ × r̂ yönündedir (r̂: telden noktaya). Telin doğusundaki noktada ẑ × x̂ = ŷ (kuzey), batısındaki noktada ẑ × (−x̂) = −ŷ (güney). Kuzeye yönlü Dünya alanını yok etmek için telin alanı güneye bakmalı ⇒ nokta telin batısındadır. (b) µ₀I/(2πr) = 2 × 10⁻⁵ ⇒ I = 2 × 10⁻⁵ · 2π · 0,01/(4π × 10⁻⁷) = 1 A. Puanlama: (a) yön analizi 5, (b) 5. {{neden: Dünya alanıyla zıt yönü veren konumu seç ¦ Telin oluşturduğu alanı Dünya'nın yatay alanına eşitle ¦ Denklemden akım I'yı yalnız bırakıp verileri yerine koy}}
> Sağ el kuralını harita yönlerine uygularken yukarıdan bakış açısını sabit tutmak hatayı önler.

## zor

? coktan
Paralel teller (10 cm arayla) aynı yönde 10 A ve 30 A taşıyorsa alanın sıfır olduğu nokta 10 A'lik telden ne kadar uzaktadır?
* 2,5 cm
- 5 cm
- 7,5 cm
- 3,3 cm
- 15 cm (dışarıda)
> 10/x = 30/(0,1 − x). {{neden: İki telin zıt yönlü alan büyüklüklerini eşitleyip ortak çarpanları sadeleştir}}

? coktan
N = 100, I = 1 A, R = 15 cm Helmholtz bobinlerinin merkezindeki alan yaklaşık nedir?
- 0,42 mT
* 0,60 mT
- 0,84 mT
- 1,2 mT
- 0,30 mT
> (4/5)^(3/2) µ₀NI/R.

? coktan
Eş eksenli kabloda dış iletkenin dışındaki (r > c) alan nedir?
- µ₀I/(2πr)
- 2µ₀I/(2πr)
* 0
- µ₀I/(2πc)
- Sonsuz
> Net akım sıfır.

? coktan
Kalın telde (yarıçap a) alanın, yüzeydeki değerinin yarısına eşit olduğu iki konum hangileridir?
- a/4 ve 4a
- a/√2 ve √2a
- a/3 ve 3a
* a/2 ve 2a
- Yalnızca a/2
> İçeride r/a = 1/2, dışarıda a/r = 1/2.

? coktan
Paralel iki tel arasındaki kuvvet, akımlardan biri iki katına çıkıp aralık da iki katına çıkarılırsa nasıl değişir?
- Dört katına çıkar
- İki katına çıkar
- Yarıya iner
- Dörtte birine iner
* Değişmez
> F ∝ I₁I₂/d.

? dy
Biot–Savart yasasına göre, akım elemanının kendi doğrultusu üzerindeki noktalarda oluşturduğu manyetik alan sıfırdır.
= doğru
> dl × r̂ = 0. {{neden: Akım elemanı ile konum vektörü paralel olduğundan vektörel çarpım sıfırlanır}}

? klasik
Helmholtz bobinleri, aralarındaki uzaklık yarıçapa (R) eşit olan iki özdeş N sarımlı halkadan oluşur ve aynı yönde I akımı taşır. Orta noktadaki alanın B = (4/5)^(3/2) µ₀NI/R olduğunu halka ekseni formülüyle gösteriniz. N = 100, I = 1 A, R = 15 cm için hesaplayınız.
= Orta nokta her halkadan z = R/2 uzaklıkta: her biri B₁ = µ₀NIR²/(2(R²/4 + R²)^(3/2)) = µ₀NIR²/(2(5R²/4)^(3/2)) = µ₀NI/(2R) · (4/5)^(3/2). İki halka aynı yönde: B = (4/5)^(3/2) µ₀NI/R. Sayısal: 0,7155 · 4π × 10⁻⁷ · 100/0,15 ≈ 0,60 mT. Puanlama: tek halka 5, toplam 2, sayısal 3. {{neden: Özdeş iki halkanın aynı yönlü alanlarını topla ¦ Verilen sarım, akım ve yarıçapı formülde yerine koy}}
> Bu aralıkta alanın eksen boyunca ikinci türevi sıfırdır; orta bölgede alan çok düzgündür.

? klasik
Biot–Savart yasasıyla, d uzaklıktaki bir noktaya göre θ₁ ve θ₂ açılarıyla görülen sonlu düz bir tel parçasının alanının B = (µ₀I/(4πd))(sin θ₂ − sin θ₁) olduğunu gösteriniz. Tel sonsuz uzun olduğunda formülün µ₀I/(2πd) verdiğini gösteriniz.
= Tel x ekseninde, nokta (0, d)'de. dl = dx, |dl × r̂| = dx · d/r, r = √(x² + d²). dB = (µ₀I/4π) d dx/(x² + d²)^(3/2). x = d tan θ ⇒ dx = d sec²θ dθ, (x² + d²)^(3/2) = d³ sec³θ ⇒ dB = (µ₀I/(4πd)) cos θ dθ ⇒ B = (µ₀I/(4πd))(sin θ₂ − sin θ₁). Sonsuz tel: θ₁ = −90°, θ₂ = +90° ⇒ B = µ₀I/(2πd) ✓. Puanlama: kurulum 3, dönüşüm 4, limit 3. {{neden: Dik üçgen geometrisinden uzunluk elemanı ve sinüs oranını yaz ¦ Geometrik ifadeleri Biot–Savart yasasında yerine koy ¦ İntegrali sadeleştirmek için trigonometrik değişken değiştirme yap ¦ Değişken değiştirmenin diferansiyelini ve payda özdeşliğini yaz ¦ Yeni ifadeleri yerine koyup sec θ terimlerini sadeleştir ¦ Kosinüsün integralini verilen açı sınırları arasında al ¦  ¦ Sınır açılarını sinüs farkında yerine koyup sadeleştir}}
> Açılar, noktadan tele çizilen dikmeye göre ölçülür.

? klasik
Uzun düz bir telden I₁ = 20 A geçmektedir. Telle aynı düzlemde, kenarları 10 cm ve 20 cm olan dikdörtgen bir halka (I₂ = 5 A) bulunmaktadır; halkanın 20 cm'lik kenarları tele paraleldir ve yakın kenar telden 5 cm uzaktadır. Halkaya etkiyen net kuvveti bulunuz (yakın kenardaki akım I₁ ile aynı yönde).
= Paralel kenarlar: yakın kenar (d = 0,05 m, aynı yönlü akım, çekme): F₁ = µ₀I₁I₂L/(2πd) = 2 × 10⁻⁷ · 100 · 0,2/0,05 = 8 × 10⁻⁵ N (tele doğru). Uzak kenar (d = 0,15 m, zıt yönlü, itme): F₂ = 2 × 10⁻⁷ · 100 · 0,2/0,15 ≈ 2,67 × 10⁻⁵ N (telden uzağa). Dik kenarlara etkiyen kuvvetler eşit ve zıttır. Net: 8 × 10⁻⁵ − 2,67 × 10⁻⁵ ≈ 5,33 × 10⁻⁵ N, tele doğru. Puanlama: iki paralel kenar 3 + 3, dik kenarlar 2, net 2.
> Düzgün olmayan alanda kapalı halkaya net kuvvet etkiyebilir.

? klasik
İki uzun paralel tel aralarında d = 4 cm olacak biçimde yatay düzlemdedir; üstteki tel serbest, alttaki tel sabittir ve aynı düşey düzlemdedir. Üstteki telin birim uzunluk kütlesi 5 g/m'dir. Her iki telden aynı I akımı geçerse, üstteki telin havada asılı kalması için akımın yönü ve büyüklüğü ne olmalıdır?
= Üstteki tel yukarı itilmeli ⇒ akımlar zıt yönlü. F/L = µ₀I²/(2πd) = (m/L)g ⇒ I² = (m/L)g · 2πd/µ₀ = 0,005 · 9,8 · 2π · 0,04/(4π × 10⁻⁷) = 0,049 · 0,04/(2 × 10⁻⁷) = 9800 ⇒ I ≈ 99 A. Puanlama: yön 3, denklem 4, sayısal 3. {{neden: Ağırlığı dengelemek için manyetik kuvvet yukarı yönlü olmalıdır ¦ Paralel teller zıt yönlü akımlarda birbirini iter ¦ Birim uzunluk başına manyetik itme kuvvetini ağırlığa eşitle ¦ Denklemden I²'yi yalnız bırakıp verilenleri yerine koy ¦ İki tarafın karekökünü alıp akımı bul}}
> Bu denge düşey yönde kararlıdır: tel aşağı inerse itme artar, yukarı çıkarsa azalır.

? klasik
Selenoid içindeki alanın B = µ₀nI olduğunu bilerek, uzunluğu L = 50 cm, yarıçapı r = 2 cm ve N = 1000 sarımlı bir selenoidin (a) içindeki alanını (I = 2 A), (b) içindeki manyetik enerji yoğunluğunu (u = B²/(2µ₀)) ve toplam manyetik enerjisini bulunuz.
= (a) n = 2000 /m ⇒ B = 4π × 10⁻⁷ · 2000 · 2 ≈ 5,03 mT. (b) u = (5,03 × 10⁻³)²/(2 · 4π × 10⁻⁷) ≈ 10,05 J/m³; hacim πr²L = π · 4 × 10⁻⁴ · 0,5 ≈ 6,28 × 10⁻⁴ m³ ⇒ U ≈ 6,3 × 10⁻³ J. Puanlama: (a) 3, (b) enerji yoğunluğu 3, toplam 4. {{neden: Birim uzunluktaki sarım sayısını N ve L oranından bul ¦ Selenoid içindeki manyetik alan formülünde verileri yerine koy ¦ Manyetik enerji yoğunluğu formülüne bulunan B değerini yerleştir ¦ Silindir hacim formülüyle selenoidin iç hacmini bul ¦ Enerji yoğunluğunu selenoid hacmiyle çarparak toplam enerjiye geç}}
> Manyetik enerji, 12. haftada indüktansla (U = LI²/2) yeniden hesaplanacaktır.

## kolay

? klasik
10 A akım taşıyan uzun düz bir telden 2 cm uzakta bir elektron, tele paralel ve akımla aynı yönde 10⁶ m/s hızla hareket etmektedir. (a) Elektronun bulunduğu yerdeki manyetik alanı, (b) elektrona etkiyen kuvvetin büyüklüğünü ve yönünü (tele doğru mu, telden uzağa mı) bulunuz.
= (a) B = µ₀I/(2πd) = 4π × 10⁻⁷ · 10/(2π · 0,02) = 10⁻⁴ T. (b) F = evB = 1,602 × 10⁻¹⁹ · 10⁶ · 10⁻⁴ ≈ 1,6 × 10⁻¹⁷ N. Akımla aynı yönde hareket eden elektron, akıma zıt yönlü bir "geleneksel akım" gibidir; zıt yönlü akımlar iter ⇒ kuvvet telden uzağa doğrudur. Puanlama: (a) 4, (b) büyüklük 3, yön 3. {{neden: Uzun düz telin manyetik alan formülüne verileri yerleştir ¦ Zıt yönlü akımların birbirini itmesi kuralından yönü belirle}}
> Yönü F = qv × B ile doğrudan hesaplamak da aynı sonucu verir (q < 0'a dikkat).

## orta

? klasik
Biri x ekseni boyunca (+x yönünde 5 A), diğeri y ekseni boyunca (+y yönünde 10 A) akım taşıyan iki uzun tel orijinde birbirini kesmektedir (yalıtılmış). xy-düzlemindeki (3 cm, 4 cm) noktasında toplam manyetik alanı bulunuz.
= x telinin alanı: d = 4 cm ⇒ B₁ = µ₀ · 5/(2π · 0,04) = 25 µT; yön x̂ × ŷ = +ẑ (nokta telin +y tarafında). y telinin alanı: d = 3 cm ⇒ B₂ = µ₀ · 10/(2π · 0,03) ≈ 66,7 µT; yön ŷ × x̂ = −ẑ. Toplam ≈ 41,7 µT, −z yönünde. Puanlama: iki alan büyüklüğü 4, yönler 4, toplam 2. {{neden: Noktanın x eksenindeki tele dik uzaklığını y koordinatından al ¦ Düz telin manyetik alan formülünü x teline uygula ¦ Sağ el kuralıyla x telinin alan yönünü ve y teline uzaklığı bul ¦ Düz telin manyetik alan formülünü y teline uygula ¦ Sağ el kuralıyla y telinin oluşturduğu alanın yönünü belirle}}
> Her tel için alan yönü, akım yönü ile telden noktaya çizilen dikme vektörünün vektörel çarpımıyla bulunur.

## zor

? klasik
Yarıçapları a = 5 cm ve b = 10 cm olan iki eş merkezli çeyrek çember yay, iki radyal düz tel parçasıyla birleştirilerek kapalı bir halka oluşturulmuştur; halkadan I = 10 A akım geçmektedir. Ortak merkezdeki manyetik alanı bulunuz.
= Radyal düz parçalar merkezden geçen doğrultudadır ⇒ katkı yok. Her yay: B = µ₀Iθ/(4πR), θ = π/2 ⇒ µ₀I/(8R). Yaylarda akım zıt yönde dolaştığı için alanlar zıttır: B = (µ₀I/8)(1/a − 1/b) = (4π × 10⁻⁷ · 10/8)(20 − 10) ≈ 1,57 × 10⁻⁵ T, küçük yayın oluşturduğu alan yönünde. Puanlama: radyal parçalar 2, yay formülü 4, toplam ve yön 4. {{neden:  ¦ Biot-Savart yasasında akım ile konum vektörü paralel olduğundan alan sıfır ¦ Çember yayı manyetik alan formülünde çeyrek çember açısını kullan ¦ Açı değerini yerine koyup katsayıları sadeleştir}}
> Yakın (küçük yarıçaplı) yay daha güçlü alan ürettiği için net alanın yönünü o belirler.
