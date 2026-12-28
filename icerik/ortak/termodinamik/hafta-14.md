# 14. Hafta: Buharlı Güç ve Soğutma Çevrimleri, Final Tekrarı

## kolay

? coktan
Basit ideal Rankine çevriminin bileşenleri hangileridir?
* Pompa, kazan, türbin, kondenser
- Kompresör, yanma odası, türbin, ısı değiştirici
- Kompresör, kondenser, vana, buharlaştırıcı
- Pompa, kompresör, türbin, lüle
- Kazan, vana, kondenser, kompresör
> Su/buhar çevrimi.

? coktan
İdeal buhar sıkıştırmalı soğutma çevriminde basınç düşürme hangi elemanla yapılır?
- Türbin
* Kısılma vanası
- Pompa
- Difüzör
- Kompresör
> h₃ = h₄. {{neden: Kısılma vanasında entalpinin sabit kaldığını belirt}}

? coktan
İdeal Rankine çevriminde pompa işi hangi bağıntıyla bulunur?
- c_p(T₂ − T₁)
- h₃ − h₄
* v₁(P₂ − P₁)
- P₁v₁ ln(P₂/P₁)
- RT ln(P₂/P₁)
> Sıkıştırılamaz sıvı.

? coktan
Buhar sıkıştırmalı soğutma çevriminde COP_R hangisidir?
- (h₂ − h₁)/(h₁ − h₄)
- (h₂ − h₃)/(h₂ − h₁)
- (h₃ − h₄)/(h₂ − h₁)
* (h₁ − h₄)/(h₂ − h₁)
- h₁/h₂
> q_L/w.

? coktan
Rankine çevriminde kondenser basıncını düşürmenin türbin çıkışına etkisi nedir?
- Buhar kızgınlaşır
- Hiçbir etkisi yoktur
- Basınç artar
- Entalpi artar
* Nem (sıvı oranı) artar
> Kuruluk derecesi azalır; kanat erozyonu riski.

? coktan
Buhar santrallerinde geri iş oranı neden çok küçüktür?
* Pompa sıvıyı bastığı için (küçük özgül hacim)
- Türbin verimi çok yüksek olduğu için
- Kazan basıncı düşük olduğu için
- Kondenser kullanıldığı için
- Çalışma akışkanı gaz olduğu için
> w_p = vΔP ve v çok küçüktür.

? dy
Rankine çevriminde kondenser basıncını düşürmek verimi artırır.
= doğru
> Isı daha düşük sıcaklıkta atılır.

? dy
Soğutma çevriminde kısılma vanası yerine türbin kullanmak pratikte yaygındır.
= yanlış
> Kazanılacak iş küçüktür; maliyet ve karmaşıklık nedeniyle vana kullanılır.

? dy
İdeal soğutma çevriminde kompresöre doymuş buhar girer.
= doğru
> Buharlaştırıcı çıkışı doymuş buhardır.

? dy
Soğutma çevriminde buharlaştırıcı ile kondenser sıcaklıkları arasındaki fark arttıkça COP artar.
= yanlış
> Fark arttıkça COP azalır.

? klasik
Basit ideal Rankine çevriminin dört sürecini yazıp her birinde ısı/iş etkileşimini belirtiniz. T-s diyagramında nasıl görünür?
= 1–2 pompada izantropik sıkıştırma (iş girişi); 2–3 kazanda sabit basınçta ısı girişi; 3–4 türbinde izantropik genleşme (iş çıkışı); 4–1 kondenserde sabit basınçta ısı atılması. T-s'de: 1–2 kısa düşey çizgi, 2–3 sıvı ısınması + yatay buharlaşma + kızdırma eğrisi, 3–4 düşey çizgi, 4–1 kubbe altında yatay çizgi. Puanlama: süreçler 4, diyagram 3.
> Çevrelenen alan net iştir.

? klasik
İdeal buhar sıkıştırmalı soğutma çevriminin dört sürecini yazınız. Kısılma vanası neden tersinmez olduğu hâlde kullanılır?
= 1–2 kompresörde izantropik sıkıştırma; 2–3 kondenserde sabit basınçta ısı atma; 3–4 vanada kısılma (h₃ = h₄); 4–1 buharlaştırıcıda sabit basınçta ısı alma. Vana yerine türbin kullanılabilirdi ama sıvının genleşmesinden elde edilecek iş küçük, türbin pahalı ve iki fazlı akışta sorunludur; basit ve ucuz vana tercih edilir. Puanlama: süreçler 4, açıklama 3.
> İdeal çevrimdeki tek tersinmez süreç kısılmadır.

? klasik
10 kPa'daki doymuş sıvı su (v = 0,001010 m³/kg, h₁ = 191,81 kJ/kg) 10 MPa'ya pompalanıyor. İzantropik pompa işini ve pompa çıkış entalpisini bulunuz.
= w_p = 0,001010·(10 000 − 10) ≈ **10,09 kJ/kg**; h₂ = 191,81 + 10,09 ≈ **201,90 kJ/kg**. Puanlama: w 3, h₂ 2. {{neden: Sıkıştırılamaz sıvı için izantropik pompa işini vΔP ile bul ¦ Giriş entalpisine pompa işini ekleyerek h₂'yi bul}}
> Pompa işi türbin işinin yalnızca ≈ %1'idir.

? klasik
R-134a ile çalışan ideal soğutma çevriminde q_L = 143,7 kJ/kg ve w = 36,2 kJ/kg'dır. COP_R ve COP_HP'yi bulunuz. 5 kW soğutma için soğutucu debisini ve kompresör gücünü hesaplayınız.
= COP_R = 143,7/36,2 ≈ **3,97**; COP_HP ≈ **4,97**; ṁ = 5/143,7 ≈ **0,0348 kg/s**; Ẇ = 0,0348·36,2 ≈ **1,26 kW**. Puanlama: COP'lar 2, ṁ 2, Ẇ 2. {{neden: Soğutma etkisini kompresör işine bölerek COP_R'yi bul ¦ Isı pompası için COP_R değerine bir ekle ¦ İstenen soğutma yükünü birim soğutma etkisine böl ¦ Soğutucu debisini birim kompresör işiyle çarp}}
> Ẇ = Q̇_L/COP ile de bulunur.

## orta

? coktan
İdeal Rankine çevriminde h₁ = 384,44, h₂ = 387,47, h₃ = 3116,1, h₄ = 2403,0 kJ/kg'dır. Isıl verim yaklaşık kaçtır?
- %22,9
* %26,0
- %33,4
- %40,2
- %77,0
> w_net = 713,1 − 3,03 = 710,1; q_giriş = 2728,6. {{neden: Türbin işinden pompa işini çıkararak net işi bul ¦ Kazan çıkış ve giriş entalpilerinin farkından q_giriş'i bul}}

? coktan
R-134a çevriminde h₁ = 239,18, h₂ = 275,39, h₃ = h₄ = 95,50 kJ/kg'dır. COP_R yaklaşık kaçtır?
- 2,64
- 4,97
* 3,97
- 6,60
- 1,25
> (239,18 − 95,50)/(275,39 − 239,18).

? coktan
Rankine çevriminde buharı daha fazla kızdırmanın etkisi hangisidir?
- Verim azalır, nem artar
- Pompa işi artar
- Kondenser basıncı artar
* Verim artar, türbin çıkışındaki nem azalır
- Hiçbir etkisi olmaz
> Isı daha yüksek ortalama sıcaklıkta alınır.

? coktan
Soğutma çevriminde kısılma sonrası (h₄ = 95,50 kJ/kg) 0,14 MPa'da kuruluk derecesi 0,323'tür. Bu ne anlama gelir?
- Akışkanın %32,3'ü sıvıdır
- Hacmin %32,3'ü buhardır
- Akışkan kızgın buhardır
- Akışkan tamamen sıvıdır
* Akışkanın kütlece %32,3'ü buhardır
> x = m_buhar/m_toplam. {{neden: Kuruluk derecesini buhar kütlesinin toplam kütleye oranı olarak yaz}}

? dy
Kazan basıncını artırmak Rankine verimini artırır ama türbin çıkışındaki nemi de artırır.
= doğru
> Bu nedenle ara ısıtma kullanılır.

? dy
İdeal Rankine çevriminde türbin çıkışındaki hal her zaman doymuş karışımdır.
= yanlış
> Yeterli kızdırmada kızgın buhar da olabilir (örneğin 3 MPa, 600 °C, 75 kPa).

? dy
Isı pompası, soğutma makinesiyle aynı çevrimle çalışır; yalnızca amaç farklıdır.
= doğru
> Amaç sıcak ortama ısı vermektir.

? klasik
Basit ideal Rankine çevriminde kazan 3 MPa ve 350 °C (h₃ = 3116,1 kJ/kg, s₃ = 6,7449 kJ/kg·K), kondenser 75 kPa'dır (h_f = 384,44, h_fg = 2277,9; s_f = 1,2132, s_fg = 6,2425; v_f = 0,001037 m³/kg). (a) Pompa işini, (b) türbin çıkış kuruluk derecesini ve işini, (c) ısıl verimi bulunuz.
= (a) w_p = 0,001037·(3000 − 75) ≈ **3,03 kJ/kg**; h₂ ≈ 387,47. (b) x₄ = (6,7449 − 1,2132)/6,2425 ≈ **0,886**; h₄ ≈ 384,44 + 0,886·2277,9 ≈ 2403,0; w_t ≈ **713,1 kJ/kg**. (c) q_giriş = 3116,1 − 387,47 ≈ 2728,6; w_net ≈ 710,1; η ≈ **%26,0**. Puanlama: (a) 2, (b) 3, (c) 3. {{neden: Sıkıştırılamaz sıvı için izantropik pompa işini vΔP ile bul ¦ Giriş entalpisine pompa işini ekleyerek h₂'yi bul ¦ İzantropik türbin çıkışında s₃ ile kuruluk derecesi x₄'ü bul ¦ Kuruluk derecesini kullanarak türbin çıkış entalpisi h₄'ü bul ¦ Türbin giriş ve çıkış entalpilerinin farkından w_t'yi bul ¦ Kazan çıkış ve giriş entalpilerinin farkından q_giriş'i bul ¦ Türbin işinden pompa işini çıkararak net işi bul ¦ Net işi ısı girişine bölerek ısıl verimi bul}}
> Geri iş oranı ≈ %0,4.

? klasik
Kazanı 3 MPa ve 350 °C'de çalışan ideal Rankine çevriminde kondenser basıncı 75 kPa'dan 10 kPa'ya düşürülüyor (h_f = 191,81, h_fg = 2392,1; s_f = 0,6492, s_fg = 7,4996; v_f = 0,001010). Yeni türbin çıkış kuruluğunu ve verimi bulup karşılaştırınız (h₃ = 3116,1, s₃ = 6,7449).
= w_p ≈ 0,001010·2990 ≈ 3,02; h₂ ≈ 194,83. x₄ = (6,7449 − 0,6492)/7,4996 ≈ **0,813**; h₄ ≈ 191,81 + 0,813·2392,1 ≈ 2136,1; w_t ≈ 980,0; q_giriş ≈ 2921,3; η ≈ 977,0/2921,3 ≈ **%33,4** (75 kPa'da %26,0). Nem %11,4'ten %18,7'ye çıkar. Puanlama: x₄ 2, h₄ ve w 2, η 2, yorum 1. {{neden: Sıkıştırılamaz sıvı için izantropik pompa işini vΔP ile bul ¦ Giriş entalpisine pompa işini ekleyerek h₂'yi bul ¦ İzantropik türbin çıkışında yeni kuruluk derecesi x₄'ü bul ¦ Kuruluk derecesini kullanarak yeni çıkış entalpisi h₄'ü bul ¦ Türbin giriş ve çıkış entalpilerinin farkından w_t'yi bul ¦ Kazan çıkış ve giriş entalpilerinin farkından q_giriş'i bul ¦ Net işi ısı girişine bölerek yeni ısıl verimi bul}}
> Verim artar, nem sorunu büyür.

? klasik
R-134a ile çalışan ideal soğutma çevriminde buharlaştırıcı 0,14 MPa (T = −18,8 °C), kondenser 0,8 MPa'dır (T = 31,3 °C). h₁ = 239,18 (doymuş buhar), h₂ = 275,39, h₃ = 95,50 kJ/kg'dır. (a) COP_R'yi, (b) aynı sıcaklıklar arasındaki Carnot COP'unu bulup karşılaştırınız.
= (a) q_L = 239,18 − 95,50 = 143,68; w = 36,21 ⇒ COP_R ≈ **3,97**. (b) COP_tr = 254,39/(304,48 − 254,39) ≈ **5,08**. Gerçek ideal çevrim Carnot'un ≈ %78'i; fark kısılmanın tersinmezliği ve kondenserdeki kızgın buhardan ısı atılmasından kaynaklanır. Puanlama: (a) 3, (b) 2, yorum 2. {{neden: Kısılma sabit entalpili olduğundan h₁ ile h₃ farkından q_L'yi bul ¦ Kompresör çıkış ve giriş entalpilerinin farkından işi bul ¦ Birim soğutma etkisini kompresör işine bölerek COP_R'yi bul ¦ Sıcaklıkları Kelvin'e çevirip Carnot soğutucu COP bağıntısını uygula}}
> T₂ ≈ 39 °C > T_kondenser. {{neden: Kompresör çıkışındaki kızgın buhar sıcaklığını kondenser sıcaklığıyla karşılaştır}}

? klasik
İdeal Rankine çevriminde net iş 1275,4 kJ/kg, atılan ısı 1897,9 kJ/kg'dır. 100 MW net güç için (a) buhar debisini, (b) kondenserde atılan ısıl gücü, (c) soğutma suyu 10 °C ısınıyorsa su debisini bulunuz (c = 4,18).
= (a) ṁ = 100 000/1275,4 ≈ **78,4 kg/s**. (b) Q̇_çıkış = 78,4·1897,9 ≈ **148,8 MW**. (c) ṁ_su = 148 800/(4,18·10) ≈ **3560 kg/s**. Puanlama: (a) 2, (b) 2, (c) 3. {{neden: Net gücü kW birimine çevirip özgül net işe bölerek kütle debisini bul ¦ Kütle debisini özgül atılan ısıyla çarpıp MW cinsinden yaz ¦ Atılan ısıl gücü suyun özgül ısısı ve sıcaklık artışına böl}}
> Atılan ısı üretilen gücün ≈ 1,5 katı.

## zor

? coktan
10 MPa, 500 °C, 10 kPa ideal Rankine çevriminin verimi ≈ %40,2'dir. Türbin ve pompa izantropik verimleri 0,85 olursa verim yaklaşık kaç olur?
* %34,1
- %40,2
- %26,0
- %45,0
- %29,1
> w_t,a = 0,85·1285,4 ≈ 1092,6; w_p,a ≈ 11,87; q_giriş ≈ 3171,4 ⇒ ≈ %34,1. {{neden: İzantropik türbin işini türbin verimiyle çarpıp gerçek işi bul ¦ İzantropik pompa işini pompa verimine bölerek gerçek pompa işini bul ¦ Gerçek pompa çıkış entalpisiyle kazana verilen özgül ısıyı yenile ¦ Gerçek net işi yeni ısı girişine bölerek ısıl verimi bul}}

? coktan
Soğutma çevriminde kondenser basıncı 0,8 MPa'dan 1 MPa'ya çıkarılırsa (buharlaştırıcı 0,14 MPa) COP nasıl değişir?
- Yaklaşık 3,97'den 5,17'ye çıkar
* Yaklaşık 3,97'den 3,21'e düşer
- Değişmez
- Sıfır olur
- Yaklaşık 4,97'ye çıkar
> Sıcaklık farkı büyür; kompresör işi artar, q_L azalır.

? coktan
R-134a'lı ideal soğutma çevriminde buharlaştırıcı basıncı 0,14 MPa'dan 0,2 MPa'ya çıkarılıyor (kondenser 0,8 MPa). Yeni durumda q_L ≈ 149,0 ve w ≈ 28,8 kJ/kg ise COP yaklaşık ne olur?
- 3,21
- 3,97
* 5,17
- 6,17
- 2,50
> q_L ≈ 149,0, w ≈ 28,8 kJ/kg. {{neden: Yeni buharlaştırıcı basıncındaki entalpi değerleriyle çekilen ısıyı ve işi bul}}

? dy
Gerçek Rankine çevriminde türbin tersinmezlikleri türbin çıkışındaki buharı daha kuru yapar.
= doğru
> h₄a > h₄s; aynı basınçta daha yüksek kuruluk.

? dy
İdeal soğutma çevriminin COP'u, aynı sıcaklıklar arasındaki Carnot COP'una eşittir.
= yanlış
> Kısılma tersinmezdir ve ısı kızgın buhardan da atılır; COP daha düşüktür.

? klasik
İdeal Rankine çevriminde kazan 10 MPa ve 500 °C (h₃ = 3375,1 kJ/kg), kondenser 10 kPa'dır (h₁ = 191,81 kJ/kg). İzantropik değerler: w_p,s = 10,09 kJ/kg, h₄s = 2089,7 kJ/kg. Türbin ve pompanın izantropik verimleri 0,85 ise (a) gerçek türbin ve pompa işlerini, (b) ısı girişini, (c) ısıl verimi bulunuz.
= (a) w_t,a = 0,85·(3375,1 − 2089,7) ≈ **1092,6 kJ/kg**; w_p,a = 10,09/0,85 ≈ **11,87 kJ/kg**. (b) h₂a = 191,81 + 11,87 = 203,68; q_giriş = 3375,1 − 203,68 ≈ **3171,4 kJ/kg**. (c) η = (1092,6 − 11,87)/3171,4 ≈ **%34,1** (ideal %40,2). Puanlama: (a) 3, (b) 2, (c) 2. {{neden: İzantropik türbin entalpi düşüşünü türbin izantropik verimiyle çarp ¦ İzantropik pompa işini pompa izantropik verimine böl ¦ Kondenser çıkış entalpisine gerçek pompa işini ekle ¦ Kazan çıkış entalpisinden gerçek pompa çıkış entalpisini çıkar ¦ Gerçek net işi ısı girişine bölerek ısıl verimi bul}}
> Türbin verimi çevrim verimini doğrudan etkiler.

? klasik
R-134a soğutma çevriminde buharlaştırıcı 0,14 MPa'da tutuluyor. Kondenser 0,8 MPa iken COP = 3,97, 1 MPa iken 3,21'dir. Buharlaştırıcı 0,2 MPa'ya, kondenser 0,8 MPa'ya ayarlanınca COP = 5,17'dir. Bu sonuçları yorumlayarak bir buzdolabını veya klimayı verimli kullanma önerileri yazınız.
= Kondenser basıncı (sıcaklığı) arttıkça COP düşer; buharlaştırıcı basıncı (sıcaklığı) arttıkça COP artar: iki sıcaklık arasındaki fark küçüldükçe daha az iş gerekir. Öneriler: buzdolabının arkasındaki kondenserin havalandırılması ve tozdan arındırılması, sıcak kaynaklardan uzak tutulması; termostatı gereğinden soğuk ayarlamamak; klimada iç ortam ayarını çok düşük tutmamak, dış ünitenin gölgede ve iyi havalanan yerde olması. Puanlama: yorum 4, öneriler 3.
> COP_tr = T_L/(T_H − T_L) ile uyumludur.

? klasik
Final tekrarı: Bir hava kompresörü 100 kPa, 300 K'deki havayı 800 kPa'ya sıkıştırıyor (k = 1,4, c_p = 1,005, R = 0,287); izantropik verim 0,80, debi 0,5 kg/s'dir. Sıkıştırılmış hava sonra bir ısı değiştiricide sabit basınçta 300 K'ye soğutuluyor ve ısı 300 K'deki çevreye atılıyor. (a) Kompresör gücünü, (b) soğutucuda atılan ısıyı, (c) kompresörde ve soğutucuda üretilen entropiyi bulunuz.
= T₂s ≈ 543,4 K; w_a = 244,7/0,8 ≈ 305,8 kJ/kg; T₂a ≈ 604,3 K. (a) Ẇ = 0,5·305,8 ≈ **152,9 kW**. (b) Q̇ = 0,5·1,005·(604,3 − 300) ≈ **152,9 kW** (verilen işin tamamı ısı olarak atılır). (c) Kompresör: ṁΔs = 0,5·[1,005 ln(604,3/300) − 0,287 ln 8] ≈ 0,5·0,107 ≈ **0,0535 kW/K**. Soğutucu: hava Δs = 0,5·1,005·ln(300/604,3) ≈ −0,3519; çevre +152,9/300 ≈ +0,5097 ⇒ **0,158 kW/K**. Puanlama: (a) 3, (b) 2, (c) 3. {{neden: İdeal gaz izantropik bağıntısıyla sıkıştırma sonu sıcaklığını bul ¦ İzantropik sıkıştırma işini kompresör izantropik verimine böl ¦ Gerçek işten c_p kullanarak kompresör gerçek çıkış sıcaklığını bul ¦ Kütle debisini gerçek özgül kompresör işiyle çarp ¦ Sabit basınçta soğutma için kütle debisi, c_p ve sıcaklık farkını çarp ¦ Adyabatik kompresörde ideal gaz entropi değişimi formülünü debiyle çarp ¦ Sabit basınçta soğuyan havanın entropi değişim hızını yaz ¦ Çevreye atılan ısıl gücü çevre sıcaklığına bölerek çevrenin entropi değişim hızını bul ¦ Hava ve çevrenin entropi değişimlerini toplayıp soğutucudaki entropi üretimini bul}}
> Her iki cihazda da S_üretim > 0.

? klasik
Final tekrarı: Bir Carnot ısı makinesi 1000 K'deki kaynaktan 600 kJ ısı alıp 300 K'deki çevreye ısı atıyor ve ürettiği işin tamamıyla 300 K'deki çevreden 270 K'deki soğuk bir depodan ısı çeken bir buzdolabını (COP = 4) çalıştırıyor. (a) Makinenin işini, (b) buzdolabının soğuk depodan çektiği ısıyı, (c) buzdolabının tersinir olup olmadığını, (d) sistemin toplam entropi üretimini bulunuz.
= (a) η = 0,70 ⇒ W = **420 kJ** (Q_L,makine = 180 kJ). (b) Q_L = 4·420 = **1680 kJ**; Q_H,buzdolabı = 2100 kJ. (c) COP_tr = 270/30 = 9 > 4 ⇒ **tersinmez** (mümkün). (d) S_üretim = −600/1000 + 180/300 − 1680/270 + 2100/300 = −0,6 + 0,6 − 6,222 + 7,0 ≈ **0,778 kJ/K** (tamamı buzdolabından). Puanlama: (a) 2, (b) 2, (c) 2, (d) 2. {{neden: Carnot verimini kaynak ve çevre sıcaklıklarıyla bul ¦ Alınan ısıyı Carnot verimiyle çarpıp işi, farktan atılan ısıyı bul ¦ Buzdolabı COP tanımıyla çekilen ısıyı, enerji dengesiyle atılan ısıyı bul ¦ Tersinir buzdolabı COP değerini mutlak sıcaklıklarla bulup verilenle karşılaştır ¦ Gerçek COP tersinir sınırdan küçük olduğu için çevrim tersinmez ¦ Tüm ısı depolarının entropi değişimlerini işaretlerine dikkat ederek topla}}
> Carnot makinesi entropi üretmez; tersinmezlik buzdolabındadır.

## kolay

? klasik
Final tekrarı: 0,1 m³'lük bir tankın göstergesi 250 kPa okuyor; atmosfer basıncı 98 kPa, sıcaklık 25 °C'dir. Tanktaki havanın mutlak basıncını ve kütlesini bulunuz (R = 0,287).
= P = 250 + 98 = **348 kPa**; m = 348·0,1/(0,287·298,15) ≈ **0,407 kg**. Puanlama: basınç 2, kütle 3. {{neden: Gösterge basıncına atmosfer basıncını ekleyip mutlak basıncı bul ¦ Sıcaklığı Kelvin'e çevirip ideal gaz yasasından kütleyi çek}}
> İdeal gaz denkleminde mutlak basınç ve K kullanılır.

? klasik
Final tekrarı: İdeal bir Otto çevriminin veriminin %60 olması için sıkıştırma oranı ne olmalıdır (k = 1,4)?
= 1 − r^(−0,4) = 0,6 ⇒ r^(−0,4) = 0,4 ⇒ r = 0,4^(−2,5) ≈ **9,88**. Puanlama: denklem 3, çözüm 3. {{neden: İdeal Otto verimi denkleminde verilen verim ve k değerini yerleştir ¦ Üslü terimi yalnız bırak ¦ İki tarafın ters üssünü alarak sıkıştırma oranı r'yi çöz}}
> Bu oran benzinli motorların vuruntu sınırına yakındır.

## orta

? klasik
3 MPa'lık kazanda buhar 350 °C yerine 600 °C'ye kızdırılıyor; kondenser 75 kPa (h₂ = 387,47 kJ/kg, w_p = 3,03 kJ/kg). 3 MPa, 600 °C'de h₃ = 3682,8 kJ/kg; izantropik türbin çıkışında h₄ = 2682,6 kJ/kg (kızgın buhar). Verimi bulup 350 °C durumuyla (%26,0) karşılaştırınız.
= w_t = 3682,8 − 2682,6 = 1000,2; w_net ≈ 997,2 kJ/kg; q_giriş = 3682,8 − 387,47 ≈ 3295,3; η ≈ **%30,3**. Kızdırma verimi ≈ 4,3 puan artırdı ve türbin çıkışında nem kalmadı. Puanlama: işler 2, q 2, η 2, yorum 1. {{neden: Türbin giriş ve çıkış entalpilerinin farkından türbin işini bul ¦ Türbin işinden pompa işini çıkarıp net işi bul ¦ Kazan çıkış ve giriş entalpilerinin farkından ısı girişini bul ¦ Özgül net işi özgül ısı girişine bölerek verimi bul}}
> Isı daha yüksek ortalama sıcaklıkta alınır.

? klasik
Final tekrarı: Pistonlu bir silindirde 200 kPa'da 1 kg doymuş su buharı, 25 °C'deki çevreye ısı vererek sabit basınçta doymuş sıvıya yoğuşuyor (200 kPa: h_fg = 2201,5 kJ/kg, s_fg = 5,5967 kJ/kg·K). Atılan ısıyı, buharın ve çevrenin entropi değişimlerini ve toplam entropi üretimini bulunuz.
= Q = −m·h_fg = **−2201,5 kJ**; ΔS_sis = −5,5967 kJ/K; ΔS_çevre = 2201,5/298,15 ≈ **+7,384 kJ/K**; S_üretim ≈ **1,787 kJ/K**. Puanlama: Q 2, ΔS'ler 3, S_üretim 2. {{neden: Sabit basınçta yoğuşma ısısını buharlaşma entalpisiyle eksi işaretli yaz ¦ Yoğuşmada entropi azaldığı için s_fg değerini eksi işaretli al ¦ Çevreye geçen ısıyı Kelvin cinsinden çevre sıcaklığına böl ¦ Sistem ve çevrenin entropi değişimlerini topla}}
> Sabit basınçta Q = ΔH.

? klasik
R-134a ile çalışan ideal ısı pompasında (h₁ = 239,18, h₂ = 275,39, h₃ = 95,50 kJ/kg) bir eve 10 kW ısı verilecektir. Soğutucu debisini, kompresör gücünü ve COP_HP'yi bulunuz.
= q_H = 275,39 − 95,50 = 179,89 kJ/kg; ṁ = 10/179,89 ≈ **0,0556 kg/s**; Ẇ = 0,0556·36,21 ≈ **2,01 kW**; COP_HP = 10/2,01 ≈ **4,97**. Puanlama: q_H 1, ṁ 2, Ẇ 2, COP 2. {{neden: Kondenser giriş ve çıkış entalpilerinin farkından birim ısıyı bul ¦ İstenen ısıtma gücünü birim kondenser ısısına böl ¦ Kütle debisini kompresördeki entalpi artışıyla çarp ¦ Verilen ısıtma gücünü kompresör gücüne böl}}
> Isı pompası için kondenserden verilen ısı esastır.

## zor

? klasik
Final tekrarı: Hava adyabatik bir lüleye 300 kPa ve 400 K'de ihmal edilebilir hızla girip 100 kPa'da 300,9 K ile çıkıyor (c_p = 1,005, R = 0,287). (a) Çıkış hızını, (b) birim kütle başına entropi üretimini bulunuz ve lülenin tersinir olmadığını gösteriniz.
= (a) V₂ = √(2·1005·99,1) ≈ **446 m/s**. (b) s_üretim = Δs = 1,005 ln(300,9/400) − 0,287 ln(1/3) ≈ −0,2862 + 0,3153 ≈ **0,029 kJ/kg·K** > 0 ⇒ tersinmez (izantropik olsaydı 0 olurdu). Puanlama: (a) 3, (b) 4. {{neden: Adyabatik lüle enerji dengesinde c_p'yi J birimine çevirip hızı çek ¦ Adyabatik akışta ideal gaz entropi değişimi formülünü uygula ¦ Entropi üretimi sıfırdan büyük olduğu için lüle tersinmez}}
> Adyabatik cihazda Δs = s_üretim.

? klasik
Final tekrarı: 2 kg hava rijit, yalıtılmış bir tankta elektrikli ısıtıcıyla 300 K'den 400 K'ye ısıtılıyor (c_v = 0,718). Verilen elektrik enerjisini ve entropi üretimini bulunuz. Aynı sıcaklık artışı 400 K'den büyük bir depodan ısı geçişiyle yapılsaydı entropi üretimi nasıl değişirdi?
= W_e = mc_vΔT = 2·0,718·100 = **143,6 kJ**; tank adyabatik ⇒ S_üretim = ΔS = 2·0,718·ln(4/3) ≈ **0,413 kJ/K**. Depodan ısıyla: S_üretim = 0,413 − 143,6/T_depo (T_depo ≥ 400 K ⇒ ≤ 0,359 ⇒ S_üretim ≥ 0,054 kJ/K); daha küçük olur, çünkü yüksek nitelikli elektrik işi yerine ısı kullanılır. Puanlama: W 2, S_üretim 3, karşılaştırma 2. {{neden: Rijit ve yalıtılmış tankta enerji dengesinden elektrik işini iç enerji değişimine eşitle ¦ Sabit hacimli ideal gaz entropi değişimini adyabatik entropi üretimine eşitle}}
> İşi doğrudan ısıya çevirmek en tersinmez yoldur.

? klasik
Final tekrarı: Gaz türbini (Brayton) ve buhar türbini (Rankine) çevrimlerini geri iş oranı, ısı alma ve atma sıcaklıkları açısından karşılaştırınız. Kombine çevrim santrallerinin neden daha verimli olduğunu açıklayınız.
= Brayton: geri iş oranı yüksek (%40–80, gaz sıkıştırılır); ısıyı çok yüksek sıcaklıkta alır (≈ 1300–1600 K) ama egzozu da yüksek sıcaklıkta (≈ 700–900 K) atar. Rankine: geri iş oranı çok küçük (%1'in altında, sıvı pompalanır); en yüksek sıcaklık malzemeyle ≈ 870 K'de sınırlıdır ama ısıyı çevre sıcaklığına yakın (≈ 320 K) atar. Kombine çevrimde gaz türbininin sıcak egzozu buhar kazanında (atık ısı kazanı) Rankine çevrimini besler; ısı yüksek sıcaklıkta alınıp düşük sıcaklıkta atıldığından toplam verim ≈ %55–60'a çıkar (η = η₁ + (1 − η₁)η₂). Puanlama: karşılaştırma 4, kombine çevrim 3.
> Seri ısı makineleri mantığı (9. hafta).
