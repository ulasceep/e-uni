# 12. Hafta: Entropi II: Katı, Sıvı ve İdeal Gazlar; İzantropik Verimler

## kolay

? coktan
Sıkıştırılamaz bir maddenin entropi değişimi hangi bağıntıyla bulunur?
- c(T₂ − T₁)
* c·ln(T₂/T₁)
- c·ln(P₂/P₁)
- R·ln(T₂/T₁)
- c_p·ln(T₂/T₁) − R·ln(P₂/P₁)
> ds = c dT/T.

? coktan
İdeal gaz için sabit özgül ısılarla entropi değişimi hangisidir?
* c_p ln(T₂/T₁) − R ln(P₂/P₁)
- c_p ln(T₂/T₁) + R ln(P₂/P₁)
- c_v ln(T₂/T₁) − R ln(v₂/v₁)
- c_p(T₂ − T₁)
- R ln(P₂/P₁)
> İkinci biçim: c_v ln(T₂/T₁) + R ln(v₂/v₁).

? coktan
İdeal gazda izantropik süreç için hangisi doğrudur?
- PV = sabit
* Pvᵏ = sabit
- T/P = sabit
- Pv = RT sabit
- T·v = sabit
> Sabit özgül ısılarla.

? coktan
Türbinin izantropik verimi nasıl tanımlanır?
- w_s/w_gerçek
* w_gerçek/w_s
- (h₂s − h₁)/(h₂a − h₁)
- V₂a/V₂s
- T₂/T₁
> Gerçek iş ideal işten küçüktür.

? coktan
Kompresörün izantropik verimi nasıl tanımlanır?
* w_s/w_gerçek
- w_gerçek/w_s
- (h₁ − h₂a)/(h₁ − h₂s)
- T₂s/T₂a
- P₂/P₁
> Gerçek kompresör izantropikten daha fazla iş ister.

? coktan
Hava 100 kPa ve 300 K'den izantropik olarak 800 kPa'ya sıkıştırılıyor (k = 1,4). Son sıcaklık yaklaşık kaç K'dir?
- 300
- 420
* 543
- 2400
- 604
> T₂ = 300·8^(0,4/1,4) ≈ 543 K.

? dy
Tds bağıntıları yalnızca tersinir süreçler için geçerlidir.
= yanlış
> Özellikler arası bağıntılardır; tüm süreçlerde geçerlidir.

? dy
Sıkıştırılamaz bir maddenin izantropik sürecinde sıcaklığı sabittir.
= doğru
> Δs = c ln(T₂/T₁) = 0 ⇒ T₂ = T₁.

? dy
Gerçek bir türbinin çıkış entalpisi, izantropik türbinin çıkış entalpisinden düşüktür.
= yanlış
> Tersinmezlikler nedeniyle h₂a > h₂s.

? dy
Aynı basınç artışı için sıvı pompalamak gaz sıkıştırmaktan çok daha az iş gerektirir.
= doğru
> w = ∫v dP; sıvıların özgül hacmi çok küçüktür.

? klasik
1 kg hava rijit bir tankta 300 K'den 600 K'ye ısıtılıyor (c_v = 0,718). Entropi değişimini bulunuz.
= Δs = c_v ln(T₂/T₁) + R ln(v₂/v₁) = 0,718·ln 2 + 0 ≈ **0,498 kJ/kg·K**. Puanlama: formül 3, sonuç 2.
> Rijit tank: v sabit.

? klasik
Hava 300 K'de izotermal olarak 100 kPa'dan 500 kPa'ya sıkıştırılıyor (R = 0,287). Entropi değişimini bulunuz ve işaretini yorumlayınız.
= Δs = −R ln(P₂/P₁) = −0,287·ln 5 ≈ **−0,462 kJ/kg·K**. Negatif: izotermal sıkıştırmada sistem ısı atar ve entropisi azalır. Puanlama: hesap 3, yorum 2.
> Çevrenin entropisi en az bu kadar artar.

? klasik
Hava 100 kPa ve 300 K'den izantropik olarak 800 kPa'ya sıkıştırılıyor (k = 1,4, c_p = 1,005). Son sıcaklığı ve birim kütle başına sıkıştırma işini (sürekli akış) bulunuz.
= T₂s = 300·8^(0,2857) ≈ **543,4 K**; w_s = c_p(T₂s − T₁) ≈ 1,005·243,4 ≈ **244,7 kJ/kg**. Puanlama: T₂ 3, w 3.
> Adyabatik kompresör: w = Δh.

? klasik
Bir pompa 15 kPa'daki doymuş sıvı suyu (v = 0,001014 m³/kg) 3 MPa'ya basıyor. İzantropik pompa işini ve izantropik verim 0,85 ise gerçek işi bulunuz.
= w_s = v(P₂ − P₁) = 0,001014·(3000 − 15) ≈ **3,03 kJ/kg**; w_a = 3,03/0,85 ≈ **3,56 kJ/kg**. Puanlama: w_s 3, w_a 2.
> Rankine çevrimlerinde pompa işi türbin işinin %1'inden azdır.

? klasik
Türbin, kompresör ve lüle için izantropik verim tanımlarını yazınız. Neden türbinde gerçek iş paydadır da kompresörde paydadır?
= η_T = w_a/w_s = (h₁ − h₂a)/(h₁ − h₂s); η_K = w_s/w_a = (h₂s − h₁)/(h₂a − h₁); η_N = V₂a²/V₂s² = (h₁ − h₂a)/(h₁ − h₂s). Verim 1'den küçük olacak şekilde tanımlanır: türbin gerçekte ideal işten az üretir (gerçek pay), kompresör gerçekte ideal işten fazla tüketir (gerçek payda). Puanlama: tanımlar 4, açıklama 3.
> Karşılaştırma aynı giriş hali ve aynı çıkış basıncında yapılır.

## orta

? coktan
1 kg 80 °C su ile 1 kg 20 °C su yalıtılmış kapta karışıyor (c = 4,18). Toplam entropi üretimi yaklaşık kaç kJ/K'dir?
- 0
* 0,036
- 0,371
- 0,407
- −0,036
> 4,18[ln(323,15/353,15) + ln(323,15/293,15)] ≈ 0,036.

? coktan
Bir kompresörde izantropik iş 244,7 kJ/kg, verim 0,80'dir. Gerçek iş yaklaşık kaç kJ/kg'dır?
- 195,8
- 244,7
* 305,8
- 440,5
- 204,0
> w_a = w_s/η.

? coktan
Hava lüleye 400 K'de ihmal edilebilir hızla girip izantropik olarak genleştiğinde 465 m/s hıza ulaşıyor. Lüle verimi 0,92 ise gerçek çıkış hızı yaklaşık kaç m/s'dir?
- 428
* 446
- 465
- 505
- 394
> V₂a = √0,92·465 ≈ 446 m/s.

? coktan
Hava 100 kPa, 300 K'den 600 kPa, 550 K'ye sıkıştırılıyor (c_p = 1,005, R = 0,287). Entropi değişimi yaklaşık kaç kJ/kg·K'dir?
- −0,095
- 0
* +0,095
- +0,609
- −0,514
> 1,005 ln(550/300) − 0,287 ln 6 ≈ 0,609 − 0,514.

? dy
Kompresörde tersinmezlikler çıkış sıcaklığını izantropik duruma göre yükseltir.
= doğru
> Sürtünme ısısı akışkanı ısıtır.

? dy
Lüle verimi genellikle türbin ve kompresör verimlerinden düşüktür.
= yanlış
> Lüleler genellikle %90'ın üstünde verime sahiptir.

? dy
h-s diyagramında gerçek türbin çıkış hali, izantropik çıkış halinin sağında (daha yüksek entropide) bulunur.
= doğru
> Adyabatik tersinmez süreçte entropi artar.

? klasik
5 kg demir (c = 0,45) 300 °C'den yalıtılmış bir kapta 20 °C'deki 20 kg suya (c = 4,18) atılıyor; son sıcaklık 27,34 °C'dir. Demirin, suyun entropi değişimini ve toplam entropi üretimini bulunuz.
= ΔS_demir = 5·0,45·ln(300,49/573,15) ≈ **−1,453 kJ/K**; ΔS_su = 20·4,18·ln(300,49/293,15) ≈ **+2,067 kJ/K**; S_üretim ≈ **0,614 kJ/K**. Puanlama: her biri 2, sonuç 1.
> Sıcaklıklar K cinsinden kullanılmalıdır.

? klasik
Bir hava kompresörü 100 kPa, 300 K'deki havayı 800 kPa'ya sıkıştırıyor; izantropik verimi 0,80'dir (k = 1,4, c_p = 1,005). (a) İzantropik çıkış sıcaklığını, (b) gerçek işi, (c) gerçek çıkış sıcaklığını bulunuz.
= (a) T₂s ≈ **543,4 K**. (b) w_s ≈ 244,7 kJ/kg ⇒ w_a = 244,7/0,8 ≈ **305,8 kJ/kg**. (c) T₂a = 300 + 305,8/1,005 ≈ **604,3 K**. Puanlama: (a) 2, (b) 3, (c) 2.
> Gerçek çıkış sıcaklığı 61 K daha yüksek.

? klasik
Buhar türbinine 2 MPa, 400 °C'de (h₁ = 3248,4 kJ/kg) giren buhar 15 kPa'ya genleşiyor; izantropik iş 937,2 kJ/kg, izantropik verim 0,85'tir (15 kPa: h_f = 225,94, h_fg = 2372,3). Gerçek işi, gerçek çıkış entalpisini ve kuruluk derecesini bulunuz.
= w_a = 0,85·937,2 ≈ **796,6 kJ/kg**; h₂a = 3248,4 − 796,6 ≈ **2451,8 kJ/kg**; x₂a = (2451,8 − 225,94)/2372,3 ≈ **0,938**. Puanlama: w 2, h 2, x 3.
> Gerçek çıkış daha kurudur (izantropikte 0,879).

? klasik
Bir gaz türbinine hava 1200 K ve 800 kPa'da girip 100 kPa'ya genleşiyor; izantropik verim 0,88'dir (k = 1,4, c_p = 1,005). İzantropik ve gerçek çıkış sıcaklıklarını, gerçek işi bulunuz.
= T₂s = 1200·(1/8)^0,2857 ≈ **662,5 K**; T₂a = 1200 − 0,88·(1200 − 662,5) ≈ **727,0 K**; w_a = 1,005·(1200 − 727,0) ≈ **475,4 kJ/kg**. Puanlama: T₂s 2, T₂a 3, w 2.
> Sabit c_p ile η_T = (T₁ − T₂a)/(T₁ − T₂s).

? klasik
Hava adyabatik bir lüleye 300 kPa ve 400 K'de ihmal edilebilir hızla girip 100 kPa'ya genleşiyor; lüle verimi 0,92'dir (k = 1,4, c_p = 1,005). İzantropik ve gerçek çıkış hızlarını, gerçek çıkış sıcaklığını bulunuz.
= T₂s = 400·(1/3)^0,2857 ≈ 292,2 K; V₂s = √(2·1005·107,8) ≈ **465 m/s**; V₂a = √0,92·465 ≈ **446 m/s**; T₂a = 400 − 0,92·107,8 ≈ **300,9 K**. Puanlama: T₂s 2, V₂s 2, V₂a 2, T₂a 1.
> η_N = V₂a²/V₂s².

## zor

? coktan
Bir hava kompresörüne 100 kPa, 300 K'de giren hava 800 kPa, 600 K'de çıkıyor (T₂s = 543,4 K, sabit c_p). İzantropik verim yaklaşık kaçtır?
- 0,72
* 0,81
- 0,88
- 0,91
- 0,91'den büyük
> η = (543,4 − 300)/(600 − 300).

? coktan
Bir hava kompresöründe 100 kPa, 300 K'den 800 kPa, 604,3 K'ye adyabatik sıkıştırmada entropi üretimi yaklaşık kaç kJ/kg·K'dir?
- 0
* 0,107
- 0,597
- 0,704
- −0,107
> 1,005 ln(604,3/300) − 0,287 ln 8 ≈ 0,704 − 0,597.

? coktan
Sıvılarda pompa işini azaltmanın en etkili yolu hangisidir?
- Sıvıyı ısıtıp pompalamak
* Sıvıyı mümkün olduğunca soğuk (küçük v) pompalamak
- Basınç oranını artırmak
- Akışkanı buharlaştırıp sıkıştırmak
- Pompayı hızlandırmak
> w = v ΔP; v küçükse iş azdır.

? dy
Sabit c_p kabulüyle türbin verimi (T₁ − T₂a)/(T₁ − T₂s) şeklinde yazılabilir.
= doğru
> Δh = c_pΔT.

? dy
Adyabatik bir kompresörde gerçek çıkış entropisi giriş entropisinden küçük olabilir.
= yanlış
> Adyabatik süreçte s₂ ≥ s₁.

? klasik
Bir hava kompresörüne 100 kPa ve 300 K'de giren hava 800 kPa ve 600 K'de çıkıyor (k = 1,4, c_p = 1,005, R = 0,287). (a) İzantropik verimi, (b) adyabatik kabulle entropi üretimini bulunuz.
= (a) T₂s ≈ 543,4 K ⇒ η_K = (543,4 − 300)/(600 − 300) ≈ **0,811**. (b) s_üretim = Δs = 1,005 ln(600/300) − 0,287 ln 8 ≈ 0,697 − 0,597 ≈ **0,100 kJ/kg·K**. Puanlama: (a) 4, (b) 3.
> Ölçülen sıcaklıklarla verim belirlenir.

? klasik
1 kg 80 °C su ile 1 kg 20 °C su yalıtılmış bir kapta karışıyor (c = 4,18). Son sıcaklığı, her kütlenin entropi değişimini ve toplam entropi üretimini bulunuz.
= T_son = 50 °C. ΔS_sıcak = 4,18 ln(323,15/353,15) ≈ **−0,371 kJ/K**; ΔS_soğuk = 4,18 ln(323,15/293,15) ≈ **+0,407 kJ/K**; S_üretim ≈ **0,036 kJ/K**. Puanlama: T 1, her ΔS 2, toplam 2.
> Karışma tersinmez bir süreçtir.

? klasik
2 kg bakır blok (c = 0,385) 200 °C'den 15 °C'deki bir göle atılıyor. Bakırın, gölün entropi değişimini ve toplam entropi üretimini bulunuz.
= ΔS_bakır = 2·0,385·ln(288,15/473,15) ≈ **−0,382 kJ/K**; Q = 2·0,385·185 = 142,45 kJ; ΔS_göl = 142,45/288,15 ≈ **+0,494 kJ/K**; S_üretim ≈ **0,112 kJ/K**. Puanlama: bakır 2, göl 3, toplam 2.
> Göl ısıl depo kabul edilir.

? klasik
Tds bağıntılarından başlayarak ideal gaz için sabit özgül ısılarla izantropik bağıntı T₂/T₁ = (P₂/P₁)^((k−1)/k)'yı türetiniz.
= T ds = dh − v dP; ideal gaz: dh = c_p dT, v = RT/P ⇒ ds = c_p dT/T − R dP/P. İzantropik: 0 = c_p ln(T₂/T₁) − R ln(P₂/P₁) ⇒ ln(T₂/T₁) = (R/c_p) ln(P₂/P₁); R/c_p = (c_p − c_v)/c_p = (k − 1)/k ⇒ T₂/T₁ = (P₂/P₁)^((k−1)/k). Puanlama: ds ifadesi 3, integral 2, k dönüşümü 2.
> Diğer iki bağıntı ideal gaz denklemiyle elde edilir.

## kolay

? klasik
Hava 100 kPa ve 300 K'den 600 kPa ve 550 K'ye sıkıştırılıyor (c_p = 1,005, R = 0,287). Entropi değişimini bulunuz.
= Δs = 1,005·ln(550/300) − 0,287·ln 6 ≈ 0,609 − 0,514 ≈ **+0,095 kJ/kg·K**. Puanlama: formül 2, terimler 2, sonuç 1.
> Sıcaklık terimi entropiyi artırır, basınç terimi azaltır.

? klasik
Pistonlu bir silindirde hava 1 MPa ve 600 K'den tersinir adyabatik olarak 100 kPa'ya genleşiyor (k = 1,4, c_v = 0,718). Son sıcaklığı ve birim kütle başına sınır işini bulunuz.
= T₂ = 600·(0,1)^0,2857 ≈ **310,8 K**; w = c_v(T₁ − T₂) = 0,718·289,2 ≈ **207,7 kJ/kg**. Puanlama: T₂ 3, w 3.
> Kapalı sistem, adyabatik: w = −Δu.

## orta

? klasik
Helyum (k = 1,667, c_p = 5,1926) 100 kPa ve 300 K'den izantropik olarak 500 kPa'ya sıkıştırılıyor. Son sıcaklığı ve sürekli akış sıkıştırma işini bulunuz.
= T₂ = 300·5^(0,667/1,667) = 300·5^0,4 ≈ **571,1 K**; w = 5,1926·271,1 ≈ **1408 kJ/kg**. Puanlama: T₂ 3, w 3.
> Tek atomlu gazlarda sıcaklık artışı daha büyüktür.

? klasik
100 kPa ve 300 K'deki 1 kg (a) suyun (v = 0,001 m³/kg), (b) havanın (k = 1,4, c_p = 1,005) izantropik olarak 1 MPa'ya basılması için gereken sürekli akış işlerini karşılaştırınız.
= (a) w = vΔP = 0,001·900 = **0,9 kJ/kg**. (b) T₂ = 300·10^0,2857 ≈ 579,2 K; w = 1,005·279,2 ≈ **280,6 kJ/kg** (≈ 310 kat). Puanlama: (a) 3, (b) 3, yorum 1.
> w = ∫v dP: büyük özgül hacim büyük iş demektir.

## zor

? klasik
Bir buhar türbinine buhar 3 MPa ve 400 °C'de (h₁ = 3231,7 kJ/kg, s₁ = 6,9234 kJ/kg·K) girip 50 kPa'da doymuş buhar olarak (h₂a = 2645,2 kJ/kg) çıkıyor (50 kPa: s_f = 1,0912, s_fg = 6,5018; h_f = 340,54, h_fg = 2304,7). İzantropik çıkış halini ve türbinin izantropik verimini bulunuz.
= x₂s = (6,9234 − 1,0912)/6,5018 ≈ 0,897; h₂s = 340,54 + 0,897·2304,7 ≈ 2407,8 kJ/kg. η_T = (3231,7 − 2645,2)/(3231,7 − 2407,8) ≈ 586,5/823,9 ≈ **0,712**. Puanlama: x₂s 2, h₂s 2, η 3.
> Gerçek çıkış izantropiğe göre daha kurudur.

? klasik
Bir gaz türbinine hava 1200 K'de giriyor, izantropik çıkış sıcaklığı 662,5 K olacak bir basınca genleşiyor; ölçülen çıkış sıcaklığı 750 K'dir (sabit c_p = 1,005). Türbin verimini ve izantropik işe göre kaybedilen işi bulunuz.
= η_T = (1200 − 750)/(1200 − 662,5) ≈ **0,837**; w_s ≈ 540,2, w_a ≈ 452,3 kJ/kg ⇒ kayıp ≈ **87,9 kJ/kg**. Puanlama: η 4, kayıp 3.
> Kayıp işin bir kısmı çıkışta daha sıcak gaz olarak bulunur.
