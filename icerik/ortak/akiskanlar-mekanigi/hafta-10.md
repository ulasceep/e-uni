# 10. Hafta: Momentum Analizi

## kolay

? coktan
Kütlesel debisi 10 kg/s, hızı 15 m/s olan bir su jeti sabit, düz bir levhaya dik çarpıyor. Levhayı tutmak için gereken kuvvet kaç N'dur?
- 75
* 150
- 300
- 1,5
- 2250
> F = ṁV = 10·15. {{neden: Sabit düz levhaya dik çarpan jet için momentum denklemini uygula}}

? coktan
Laminer, tam gelişmiş boru akışında momentum akısı düzeltme katsayısı β kaçtır?
- 1
- 2
* 4/3
- 1,02
- 3/2
> β = (1/A)∫(u/V)²dA = 4/3. {{neden: Momentum düzeltme katsayısı tanımında parabolik hız profilini integre et}}

? coktan
Kütlesel debisi 5 kg/s, hızı 10 m/s olan bir jet sabit bir kepçe tarafından 180° geri çevriliyor (sürtünmesiz). Kepçeye etkiyen kuvvet kaç N'dur?
- 50
* 100
- 25
- 0
- 500
> F = 2ṁV. {{neden: Jetin yönü tersine döndüğünden momentum değişimini iki kat olarak yaz}}

? coktan
Momentum denkleminde kontrol yüzeyine etkiyen basınç kuvvetleri hangi yöndedir?
- Kontrol hacminden dışa doğru
* Kontrol yüzeyine dik ve kontrol hacmine doğru (içe)
- Akış yönünde
- Yüzeye teğet
- Her zaman düşey
> Basınç bir yüzeyi iter; kuvvet iç normale yöneliktir.

? coktan
Çapı 4 cm, hızı 10 m/s olan bir su jetinin dik çarptığı sabit levhaya uyguladığı kuvvet yaklaşık kaç N'dur?
- 12,6
* 125,7
- 502,7
- 1257
- 62,8
> F = ρAV² = 1000·1,2566×10⁻³·100. {{neden: Kütlesel debi yerine ρAV yazarak jet kuvvetini bul}}

? dy
Momentum denklemi vektörel bir denklemdir ve her koordinat yönü için ayrı yazılır.
= doğru
> Hız ve kuvvet bileşenleri ayrı ayrı dengelenir.

? dy
Momentum denkleminde mutlak basınç yerine gösterge basıncı kullanmak hatalı sonuç verir.
= yanlış
> Atmosfer basıncının kapalı yüzeydeki net etkisi sıfırdır; gösterge basıncı doğru sonuç verir.

? dy
Sürtünmesiz sabit bir kanatçıkta jetin hız büyüklüğü değişmez, yalnızca yönü değişir (kot farkı ihmal).
= doğru
> Atmosferik basınçta Bernoulli hız büyüklüğünün korunduğunu gösterir.

? klasik
Çapı 3 cm, hızı 25 m/s olan bir su jeti sabit düşey bir levhaya dik çarpıyor. Kütlesel debiyi ve levhayı tutmak için gereken kuvveti bulunuz.
= A = π·0,015² ≈ 7,069×10⁻⁴ m²; ṁ = ρAV ≈ 17,67 kg/s; F = ṁV ≈ 441,8 N (jet yönünün tersine). Puanlama: ṁ 3, F 3. {{neden: Dairesel jet kesit alanını yarıçaptan bul ¦ Yoğunluk, alan ve hızı çarparak kütlesel debiyi bul ¦ Doğrusal momentum denkleminden levhayı tutan kuvveti bul}}
> Jet atmosfere açık olduğundan basınç kuvveti yoktur.

? klasik
Kütlesel debisi 20 kg/s, hızı 12 m/s olan bir jet sürtünmesiz sabit bir kanatçık tarafından 90° saptırılıyor. Kanatçığa etkiyen kuvvet bileşenlerini bulunuz.
= Giriş +x, çıkış +y. x: −F_Rx = ṁ(0 − V) ⇒ F_Rx = 240 N; y: F_Ry = ṁ(V − 0) = 240 N. Kanatçığı tutan kuvvet −x yönünde 240 N ve +y yönünde 240 N; jetin kanatçığa uyguladığı kuvvet bunların tersidir. Bileşke ≈ 339 N. Puanlama: x 2, y 2, yön ve bileşke 2. {{neden: Kontrol hacmi için x yönünde doğrusal momentum denklemini yaz ¦ x bileşenindeki tepki kuvveti F_Rx değerini çek}}
> F_x = ṁV(1 − cos θ), F_y = ṁV sin θ. {{neden: Sapma açısı θ için x ve y kuvvet bileşenlerini yaz}}

? klasik
Kontrol hacmi için doğrusal momentum denklemini yazınız ve terimlerinin anlamını açıklayınız.
= ΣF⃗ = d/dt∫_KH ρV⃗ dV + ∫_KY ρV⃗(V⃗_r·n⃗)dA. Sol taraf KH'ye etkiyen hacim (ağırlık) ve yüzey (basınç, viskoz, tepki) kuvvetlerinin toplamıdır. İlk terim KH içindeki momentumun zamanla değişimi, ikinci terim kontrol yüzeyinden net momentum çıkışıdır. Daimi, ayrık giriş-çıkışlı akışta ΣF⃗ = Σβṁ V⃗_ç − Σβṁ V⃗_g. Puanlama: denklem 2, terimler 3, daimi biçim 1. {{neden: Zaman türevini sıfırlayıp giriş ve çıkış akılarını toplam biçiminde yaz}}
> RTT'de b = V⃗ alınarak elde edilir.

? klasik
Çapı 4 cm, hızı 15 m/s olan bir su jeti, jetle aynı yönde 5 m/s ile uzaklaşan bir levhaya dik çarpıyor. Levhaya etkiyen kuvveti ve aktarılan gücü bulunuz.
= Göreli hız V − u = 10 m/s; F = ρA(V − u)² = 1000·1,2566×10⁻³·100 ≈ 125,7 N. Güç Ẇ = F·u ≈ 628 W. Puanlama: göreli hız 2, kuvvet 2, güç 2. {{neden: Hareketli levhaya göre jetin göreli hızını çıkararak bul ¦ Göreli hızla momentum kuvvetini, ardından levha hızıyla çarparak gücü bul}}
> Tek levhada çarpan kütlesel debi ρA(V − u)'dur.

? klasik
Momentum denkleminde neden gösterge basıncı kullanılabildiğini açıklayınız.
= Düzgün bir atmosfer basıncının kapalı bir yüzeye uyguladığı net kuvvet sıfırdır (∮P_atm n⃗ dA = 0). Kontrol yüzeyinin her noktasındaki basınçtan P_atm çıkarılması net kuvveti değiştirmez; dolayısıyla giriş-çıkış kesitlerinde gösterge basıncı kullanmak, atmosfer basıncının diğer yüzeylerdeki etkisini otomatik olarak hesaba katar. Puanlama: kapalı yüzey ilkesi 4, sonuç 2.
> Atmosfere açık jet kesitinde gösterge basıncı sıfırdır.

? klasik
Momentum akısı düzeltme katsayısı β'yı tanımlayınız; laminer ve türbülanslı boru akışı için tipik değerlerini veriniz.
= β = (1/A)∫(u/V_ort)² dA; gerçek momentum akısının ṁV_ort'a oranıdır. Üniform akışta 1, laminer tam gelişmiş boru akışında 4/3, türbülanslı boru akışında yaklaşık 1,01–1,04'tür. Puanlama: tanım 3, değerler 3.
> Türbülanslı akışta genellikle β ≈ 1 alınır.

? klasik
İki kollu bir fıskiyenin her kolu 0,15 m uzunluğundadır ve her kolun ucundaki teğet lüleden 0,3 kg/s su 20 m/s göreli hızla çıkıyor. Fıskiye dönmesin diye tutulursa gereken torku bulunuz.
= Her lüle T = ṁ r V = 0,3·0,15·20 = 0,9 N·m; iki lüle için T = 1,8 N·m. Puanlama: bağıntı 3, sonuç 3. {{neden: Tek lülenin oluşturduğu torku açısal momentum denkleminden yaz ¦ İki özdeş kol olduğundan tek kol torkunu ikiyle çarp}}
> Açısal momentum denklemi: T = Σṁ r V_t.

## orta

? coktan
Çapı 10 cm olan yatay bir 180° dönüş dirseğinde su 3 m/s ile akıyor; giriş ve çıkış gösterge basınçları 150 kPa'dır. Dirseği tutan kuvvet yaklaşık kaç N'dur?
- 1178
- 1249
* 2498
- 141
- 2356
> F = 2(PA + ṁV) = 2(1178,1 + 70,7) ≈ 2498 N. {{neden: Giriş ve çıkış basınç ile momentum kuvvetlerini toplayarak tutma kuvvetini bul}}

? coktan
Çapı 6 cm olan bir hortumun ucuna çapı 2 cm olan lüle takılmış; atmosfere 0,01 m³/s su çıkıyor. Lüleyi hortuma bağlayan elemana etkiyen kuvvet yaklaşık kaç N'dur?
- 283
- 1415
* 1132
- 500
- 318
> P₁ ≈ 500 kPa; F = ṁ(V₂ − V₁) − P₁A₁ ≈ 282,9 − 1414,6 ≈ −1132 N. {{neden: Süreklilik ve Bernoulli denklemlerinden giriş gösterge basıncını bul ¦ x yönünde momentum denkleminden bağlantı kuvvetini çek}}

? coktan
Kütlesel debisi 10 kg/s, hızı 20 m/s olan bir jet sürtünmesiz bir kanatçıkla 120° saptırılıyor. Kanatçığa etkiyen bileşke kuvvet yaklaşık kaç N'dur?
- 200
- 300
* 346
- 400
- 173
> F_x = ṁV(1 − cos 120°) = 300 N, F_y = ṁV sin 120° ≈ 173 N. {{neden: Sapma açısı için momentum denkleminden x ve y kuvvet bileşenlerini bul}}

? coktan
Bir Pelton çarkında (jetin tamamı yakalanıyor, 180° saptırma) güç kepçe hızı u hangi değerde iken en büyüktür?
- u = V
- u = V/3
* u = V/2
- u = 2V/3
- u = 0
> Ẇ = 2ṁ(V − u)u; türev sıfırlanırsa u = V/2. {{neden: Kepçe kuvvetini kepçe hızı u ile çarparak gücü yaz ¦ Gücün u değişkenine göre türevini sıfıra eşitleyerek optimum hızı bul}}

? coktan
Bir jet motoruna 50 kg/s hava 200 m/s ile giriyor ve 550 m/s ile çıkıyor (yakıt kütlesi ve basınç farkı ihmal). İtki yaklaşık kaç kN'dur?
- 10,0
* 17,5
- 27,5
- 37,5
- 7,5
> F = ṁ(V_ç − V_g) = 50·350. {{neden: Çıkış ve giriş hızları farkını kütlesel debiyle çarparak itkiyi bul}}

? dy
Tek bir hareketli levhaya çarpan jetin kütlesel debisi ρA(V − u)'dur.
= doğru
> Levha uzaklaştıkça jetin bir kısmı henüz levhaya ulaşmamış olur.

? dy
Boru dirseklerinde genellikle momentum akısı terimleri basınç kuvvetlerinden çok daha büyüktür.
= yanlış
> Tipik su şebekesi basınçlarında basınç kuvvetleri genellikle baskındır.

? dy
Euler türbomakine denklemine göre çarkın uyguladığı tork, akışkanın açısal momentumundaki (r V_t) değişimle orantılıdır.
= doğru
> T = ṁ(r₂V_t2 − r₁V_t1). {{neden: Euler türbomakine denkleminde açısal momentum değişimini yaz}}

? klasik
Çapı 10 cm olan yatay bir 180° dönüş dirseğinden su 3 m/s ortalama hızla geçiyor. Giriş ve çıkış gösterge basınçları 150 kPa'dır (kayıplar ihmal). Dirseği yerinde tutmak için gereken kuvveti bulunuz.
= A ≈ 7,854×10⁻³ m², ṁ ≈ 23,56 kg/s. Giriş +x, çıkış −x. F_R + P₁A + P₂A = ṁ(−V − V) ⇒ F_R = −2ṁV − 2PA = −2·70,7 − 2·1178,1 ≈ −2498 N. Dirseği tutmak için akış girişinin tersi yönünde ≈ 2,5 kN gerekir. Puanlama: debi 1, basınç kuvvetleri 2, momentum 2, sonuç 1.
> Her iki uçta basınç kuvveti dirseğe doğru etkir.

? klasik
Çapı 6 cm olan bir hortumun ucuna çapı 2 cm olan lüle takılmıştır; lüleden atmosfere 0,01 m³/s su çıkıyor. Kayıpları ihmal ederek girişteki gösterge basıncını ve lüle bağlantısına etkiyen kuvveti bulunuz.
= V₁ = 0,01/(π·0,03²) ≈ 3,54 m/s; V₂ = 0,01/(π·0,01²) ≈ 31,8 m/s. P₁ = ½ρ(V₂² − V₁²) ≈ 500,4 kPa. x: F_R + P₁A₁ = ṁ(V₂ − V₁) ⇒ F_R = 10·28,29 − 500 352·2,827×10⁻³ ≈ 282,9 − 1414,6 ≈ −1132 N. Bağlantı yaklaşık 1,13 kN çekme taşır (su lüleyi ileri iter). Puanlama: hızlar 1, P₁ 2, momentum 2, yorum 1. {{neden: Debiyi giriş kesit alanına bölerek V₁ hızını bul ¦ Debiyi çıkış kesit alanına bölerek V₂ hızını bul ¦ Bernoulli ile P₁ basıncını bulup x yönü momentum denklemini yaz}}
> Basınç kuvveti momentum değişiminden büyüktür.

? klasik
Kütlesel debisi 10 kg/s, hızı 20 m/s olan bir su jeti sürtünmesiz sabit bir kanatçıkla 120° saptırılıyor. Kanatçığa etkiyen kuvvetin bileşenlerini, büyüklüğünü ve yönünü bulunuz.
= F_x = ṁV(1 − cos 120°) = 200·1,5 = 300 N; F_y = ṁV sin 120° ≈ 173,2 N. Bileşke ≈ 346,4 N; jet yönüyle arctan(173,2/300) ≈ 30° açı yapar. Puanlama: bileşenler 2+2, bileşke ve yön 2. {{neden: Sapma açısıyla x yönündeki kuvvet bileşenini bul ¦ y bileşenini bulup Pisagor bağıntısıyla bileşke kuvveti bul ¦ Bileşenlerin oranının ters tanjantıyla kuvvet yönünü bul}}
> θ büyüdükçe F_x artar; 180°'de 2ṁV olur.

? klasik
Bir Pelton çarkına çapı 10 cm, hızı 50 m/s olan bir su jeti çarpıyor; kepçeler jeti 180° çeviriyor ve jetin tamamı yakalanıyor. Kepçe hızı 25 m/s iken kuvveti ve gücü bulunuz; bu gücü jetin kinetik enerji gücüyle karşılaştırınız.
= ṁ = 1000·π·0,05²·50 ≈ 392,7 kg/s. F = 2ṁ(V − u) = 2·392,7·25 ≈ 19 635 N. Ẇ = F u ≈ 490,9 kW. Jet gücü ½ṁV² = 0,5·392,7·2500 ≈ 490,9 kW; ideal durumda u = V/2'de tüm kinetik enerji çarka aktarılır. Puanlama: ṁ 1, F 2, güç 2, karşılaştırma 1. {{neden: Yoğunluk, jet alanı ve hızdan kütlesel debiyi bul ¦ Göreli hızla kepçe kuvvetini, kepçe hızıyla çarparak gücü bul ¦ Jetin kinetik enerji akısından toplam jet gücünü bul}}
> Gerçek Pelton verimleri sürtünme ve 180°'den küçük saptırma nedeniyle daha düşüktür.

? klasik
Bir jet motoruna 50 kg/s hava 200 m/s ile giriyor; yanmaya 1 kg/s yakıt ekleniyor ve gazlar 550 m/s ile atılıyor. Çıkış basıncını atmosferik kabul ederek net itkiyi bulunuz.
= F = ṁ_ç V_ç − ṁ_g V_g = 51·550 − 50·200 = 28 050 − 10 000 = 18 050 N ≈ 18,1 kN. Puanlama: kütle dengesi 2, momentum 3, sonuç 1. {{neden: Yakıt kütlesini çıkış debisine ekleyerek momentum denkleminden itkiyi bul}}
> Yakıt motora uçağın hızıyla taşındığından girişte momentum taşımaz kabul edilir.

? klasik
Kütlesel debisi 20 kg/s, hızı 15 m/s olan yatay bir su jeti, jetle 30° açı yapan sabit, sürtünmesiz eğik bir levhaya çarpıyor. Levhaya dik kuvveti ve levha boyunca ayrılan iki koldaki debileri bulunuz.
= Levhaya dik yönde momentum: F_n = ṁV sin 30° = 20·15·0,5 = 150 N. Levha boyunca kuvvet olmadığından (sürtünmesiz) ve hız büyüklükleri korunduğundan: ṁ₁ − ṁ₂ = ṁ cos 30°, ṁ₁ + ṁ₂ = ṁ ⇒ ṁ₁ = ṁ(1 + cos 30°)/2 ≈ 18,66 kg/s, ṁ₂ ≈ 1,34 kg/s. Puanlama: dik kuvvet 3, debiler 3. {{neden: Levha boyunca momentum ve kütle korunumu denklemlerini birlikte çöz}}
> Daha çok su, jetin yöneldiği taraftaki kola akar.

? klasik
Bir santrifüj pompa çarkına su teğetsel hız bileşeni olmadan girer (V_t1 = 0) ve r₂ = 0,15 m yarıçapında V_t2 = 15 m/s teğetsel hızla çıkar. Debi 10 kg/s, açısal hız 150 rad/s ise mil torkunu ve gücünü bulunuz.
= T = ṁ(r₂V_t2 − r₁V_t1) = 10·0,15·15 = 22,5 N·m. Ẇ = ωT = 150·22,5 = 3375 W. Puanlama: Euler denklemi 3, tork 1,5, güç 1,5. {{neden: Euler türbomakine denklemini kullanarak mil torkunu bul ¦ Açısal hız ile mil torkunu çarparak mil gücünü bul}}
> Bu güç ideal (kayıpsız) pompa gücüdür.

## zor

? coktan
Yatay düzlemde 90° dönen redüksiyonlu bir dirsekten 0,03 m³/s su geçiyor. Giriş çapı 10 cm, gösterge basıncı 150 kPa; çıkış çapı 7 cm. Kayıplar ihmal. Dirseği tutan kuvvetin büyüklüğü yaklaşık kaç N'dur?
- 1293
- 722
* 1481
- 2015
- 1178
> V₁ ≈ 3,82, V₂ ≈ 7,80 m/s, P₂ ≈ 126,9 kPa; F_x ≈ −1293 N, F_y ≈ 722 N. {{neden: Süreklilikle hızları, Bernoulli denklemiyle çıkış basıncı P₂ değerini bul ¦ x ve y yönlerinde momentum denklemlerinden tepki bileşenlerini bul}}

? coktan
İki kollu bir fıskiyede (r = 0,2 m, her lüleden 0,5 kg/s, göreli jet hızı 25,46 m/s) yatak sürtünme torku 0,5 N·m'dir. Fıskiyenin daimi dönme hızı yaklaşık kaç rad/s'dir?
- 127,3
* 114,8
- 102,3
- 63,7
- 25,5
> 2ṁr(V − ωr) = 0,5 ⇒ V − 0,2ω = 2,5 ⇒ ω ≈ 114,8 rad/s. {{neden: Fıskiyenin ürettiği torku yatak sürtünme torkuna eşitle ¦ Bilinenleri yerine koyarak mutlak teğetsel hız ifadesini sadeleştir ¦ Açısal hız ω değerini yalnız bırak}}

? coktan
Tek bir hareketli kanatçık jeti 180° çeviriyor. Kanatçığa aktarılan güç kanatçık hızı u hangi değerdeyken en büyüktür?
- u = V/2
* u = V/3
- u = V
- u = 2V/3
- u = V/4
> Ẇ = 2ρA(V − u)²u; türev: (V − u)(V − 3u) = 0 ⇒ u = V/3. {{neden: Tek kanatçıkta çarpan debi ve göreli hızla gücü yaz ¦ Gücün u değişkenine göre türevini alıp çarpanlarına ayır ¦ Fiziksel olarak anlamlı kökü seçerek optimum hızı bul}}

? coktan
Bir arabanın üzerindeki açık tankın yan duvarında, su yüzeyinin 2 m altında 3 cm çaplı yatay bir delik açılıyor. Jetin arabaya uyguladığı itki yaklaşık kaç N'dur?
- 13,9
* 27,7
- 55,5
- 4,4
- 6,3
> F = ρAV² = ρA·2gh = 1000·7,069×10⁻⁴·39,24. {{neden: Torricelli çıkış hızını momentum kuvveti ifadesinde yerine koy}}

? coktan
Bir roket motorundan 10 kg/s yanma gazı rokete göre 2000 m/s hızla atılıyor; çıkış basıncı atmosferiktir. İtki kaç kN'dur?
- 2
- 10
* 20
- 40
- 200
> F = ṁV_ç = 10·2000 = 20 000 N. {{neden: Atmosferik çıkışta kütlesel debi ile çıkış hızını çarparak itkiyi bul}}

? dy
Açık bir tankın duvarındaki delikten çıkan jetin tanka uyguladığı tepki kuvveti, deliğin alanındaki hidrostatik basınç kuvvetinin (ρghA) iki katıdır.
= doğru
> F = ρAV² = ρA(2gh) = 2ρghA. {{neden: Jet momentum kuvvetinde Torricelli hızını yerine yaz}}

? dy
Fıskiye sürtünmesiz serbestçe dönerken lülelerden çıkan suyun mutlak teğetsel hızı sıfırdır.
= doğru
> Tork sıfır olduğundan çıkıştaki açısal momentum sıfırdır: V − ωr = 0.

? dy
Laminer boru akışında ortalama hız kullanılarak hesaplanan momentum akısı gerçek değerden büyüktür.
= yanlış
> Gerçek momentum akısı β = 4/3 katıdır; ortalama hızla hesaplanan değer küçüktür.

? klasik
Yatay düzlemde 90° dönen redüksiyonlu bir dirsekten 0,03 m³/s su geçiyor. Giriş: çap 10 cm, gösterge basıncı 150 kPa, akış +x. Çıkış: çap 7 cm, akış +y. Kayıpları ve ağırlığı ihmal ederek dirseği tutan kuvvetin bileşenlerini ve büyüklüğünü bulunuz.
= V₁ = 0,03/(π·0,05²) ≈ 3,82 m/s; V₂ = 0,03/(π·0,035²) ≈ 7,80 m/s; ṁ = 30 kg/s. P₂ = 150 000 − ½·1000·(7,80² − 3,82²) ≈ 126,9 kPa. x: F_Rx + P₁A₁ = −ṁV₁ ⇒ F_Rx = −114,6 − 1178,1 ≈ −1293 N. y: F_Ry − P₂A₂ = ṁV₂ ⇒ F_Ry = 233,9 + 488,4 ≈ 722 N. |F_R| ≈ 1481 N. Puanlama: hızlar ve P₂ 2, x 2, y 1, bileşke 1. {{neden: Debiyi giriş alanına bölerek V₁ hızını bul ¦ Debiyi çıkış alanına bölerek V₂ hızını bul ¦ Yoğunluk ile hacimsel debiyi çarparak kütlesel debiyi bul ¦ Bernoulli ile P₂ basıncını bulup x yönü momentum denklemini yaz ¦ F_Rx değerini çekip y yönü momentum denklemini yaz ¦ F_Ry değerini çekip Pisagor bağıntısıyla bileşke kuvveti bul}}
> Basınç kuvvetleri ve momentum terimleri aynı yönde katkı verir.

? klasik
İki kollu bir fıskiyenin kol uzunluğu 0,2 m'dir; her kolun ucunda 5 mm çaplı teğet lüleden 0,5 L/s su çıkıyor. (a) Fıskiye tutulursa torku, (b) sürtünmesiz serbest dönme hızını, (c) yatak sürtünme torku 0,5 N·m ise daimi dönme hızını bulunuz.
= Göreli jet hızı V = 0,0005/(π·0,0025²) ≈ 25,46 m/s. (a) T = 2ṁrV = 2·0,5·0,2·25,46 ≈ 5,09 N·m. (b) Mutlak teğetsel hız V − ωr = 0 ⇒ ω = 25,46/0,2 ≈ 127,3 rad/s. (c) 2ṁr(V − ωr) = 0,5 ⇒ 0,2(25,46 − 0,2ω) = 0,5 ⇒ ω ≈ 114,8 rad/s. Puanlama: her şık 2. {{neden: Tek lülenin debisini lüle alanına bölerek göreli hızı bul ¦ Dönmeyen fıskiye için iki kolun toplam torkunu yaz ¦ Sürtünmesiz serbest dönmede net torku sıfıra eşitle ¦ Açısal hız ω değerini yalnız bırak ¦ Üretilen torku yatak sürtünme torkuna eşitle ¦ Verilen değerleri tork dengesi denkleminde yerine koy ¦ Daimi açısal hız ω değerini çek}}
> Dönen kontrol hacminde mutlak hızlar kullanılır.

? klasik
Laminer boru akışında u = U_max(1 − r²/R²) profili için β = 4/3 olduğunu gösteriniz.
= V_ort = U_max/2 ⇒ u/V_ort = 2(1 − r²/R²). β = (1/(πR²))∫₀ᴿ 4(1 − r²/R²)² 2πr dr. η = r²/R²: β = 4∫₀¹(1 − η)² dη = 4·(1/3) = 4/3. Puanlama: oran 2, integral 3, sonuç 1. {{neden: Parabolik laminer profilde ortalama hızı maksimum hız cinsinden yaz ¦ Yerel hızı ortalama hıza bölerek boyutsuz profili yaz ¦ Momentum katsayısı tanımında değişken dönüşümü yaparak integrali çöz}}
> α = 2 ile karşılaştırınız: kinetik enerji hızın küpüyle, momentum karesiyle orantılıdır.

? klasik
Tek bir kanatçık jeti 180° çeviriyor ve jet yönünde u hızıyla hareket ediyor. Aktarılan gücün Ẇ = 2ρA(V − u)²u olduğunu gösterip en büyük güç için u'yu bulunuz. Çapı 5 cm, hızı 30 m/s olan su jeti için bu durumdaki kuvveti ve gücü hesaplayınız.
= Hareketli KH'de göreli hız V − u, çarpan debi ρA(V − u); 180° çevirmede göreli hız tersine döner: F = 2ρA(V − u)², Ẇ = Fu. dẆ/du = 2ρA[(V − u)² − 2u(V − u)] = 0 ⇒ u = V/3. Sayısal: u = 10 m/s, A ≈ 1,963×10⁻³ m², F = 2·1000·1,963×10⁻³·20² ≈ 1571 N, Ẇ ≈ 15,7 kW. Puanlama: türetme 2, optimum 2, sayısal 2. {{neden: En büyük güç için güç ifadesinin u türevini sıfıra eşitle ¦ Türev denkleminden optimum kanatçık hızı u değerini çek ¦ Optimum hızı ve jet alanını belirleyip kuvvet ile gücü bul}}
> Çark (art arda kanatçık) durumunda optimum u = V/2'dir.

? klasik
Tekerlekli bir arabanın üzerindeki açık tankın yan duvarında, su yüzeyinin 2 m altında 3 cm çaplı yatay bir delik açılıyor. Jetin arabaya uyguladığı itkiyi bulunuz ve bunun deliğin kapalıyken deliğe etkiyen hidrostatik kuvvetle ilişkisini açıklayınız.
= V = √(2gh) ≈ 6,26 m/s; A ≈ 7,069×10⁻⁴ m². F = ρAV² = ρA·2gh ≈ 1000·7,069×10⁻⁴·39,24 ≈ 27,7 N. Hidrostatik kuvvet ρghA ≈ 13,9 N; itki bunun iki katıdır. Delik açıldığında, deliğin karşısındaki duvarın çevresinde de hız oluştuğu ve basınç düştüğü için net kuvvet ρghA'dan büyük olur. Puanlama: hız 1, itki 3, ilişki 2. {{neden: Torricelli yasasıyla delikten çıkış hızını bul ¦ Deliğin çapından dairesel kesit alanını bul ¦ Momentum itkisini bulup hidrostatik kuvvetle karşılaştır}}
> Vena contracta etkisi gerçek itkiyi biraz değiştirir.

? klasik
Bir boru hattındaki dirseğin neden beton ankraj bloğuyla sabitlendiğini, momentum denklemiyle açıklayınız. Hangi terimlerin baskın olduğunu bir sayısal örnek (Q = 0,05 m³/s, giriş çapı 15 cm, gösterge basıncı 200 kPa, çıkış çapı 10 cm, yatay 90°) üzerinden gösteriniz.
= Dirsekte akış yön değiştirir; momentum denklemi F⃗_R = ṁ(V⃗₂ − V⃗₁) − P₁A₁n⃗₁' − P₂A₂n⃗₂' tepki kuvveti gerektirir. Örnekte V₁ ≈ 2,83, V₂ ≈ 6,37 m/s, P₂ ≈ 183,7 kPa; x: F_Rx = −141,5 − 3534 ≈ −3676 N; y: F_Ry = 318 + 1443 ≈ 1761 N; |F| ≈ 4,08 kN. Basınç kuvvetleri (3534 ve 1443 N) momentum terimlerinden (141 ve 318 N) çok büyüktür; bu kuvvet karşılanmazsa bağlantılar açılır. Puanlama: açıklama 2, hesap 3, yorum 1. {{neden: Süreklilikle hızları, Bernoulli denklemiyle çıkış basıncı P₂ değerini bul ¦ x yönünde momentum denkleminden F_Rx bileşenini bul ¦ y yönünde momentum denkleminden F_Ry bileşenini bul ¦ Bileşenlerden Pisagor bağıntısıyla bileşke kuvveti bul}}
> Basınç arttıkça ankraj kuvveti doğrudan artar.
