# 13. Hafta: Gaz Akışkanlı Güç Çevrimleri

## kolay

? coktan
Otto çevriminde ısı girişi hangi koşulda gerçekleşir?
- Sabit basınç
- Sabit sıcaklık
* Sabit hacim
- Sabit entropi
- Sabit entalpi
> Buji ateşlemeli motorlarda yanma çok hızlıdır.

? coktan
Diesel çevriminde ısı girişi hangi koşulda gerçekleşir?
- Sabit hacim
- Sabit sıcaklık
- İzantropik
* Sabit basınç
- Politropik
> Yakıt püskürtülürken piston hareket eder.

? coktan
Soğuk hava standardı varsayımıyla Otto çevriminin verimi neye bağlıdır?
- Yalnızca ısı girişine
- Yalnızca en yüksek sıcaklığa
- Motor hacmine
- Devir sayısına
* Yalnızca sıkıştırma oranına (ve k'ya)
> η = 1 − 1/r^(k−1). {{neden: Soğuk hava standardında Otto çevrimi ısıl verim bağıntısını yaz}}

? coktan
Gaz türbinlerinin ideal çevrimi hangisidir?
* Brayton
- Otto
- Diesel
- Rankine
- Carnot
> Kompresör, yanma odası, türbin.

? coktan
Sıkıştırma oranı 8 olan ideal Otto çevriminin verimi yaklaşık kaçtır (k = 1,4)?
- %44,8
* %56,5
- %60,2
- %68,5
- %87,5
> 1 − 8^(−0,4).

? coktan
Brayton çevriminde geri iş oranı nedir?
- w_net/q_giriş
- w_türbin/w_kompresör
* w_kompresör/w_türbin
- q_çıkış/q_giriş
- P₂/P₁
> Gaz türbinlerinde %40–80 arasındadır.

? dy
Aynı sıkıştırma oranında ideal Otto çevrimi ideal Diesel çevriminden daha verimlidir.
= doğru
> Diesel veriminde 1'den büyük bir düzeltme çarpanı vardır.

? dy
Benzinli motorlarda sıkıştırma oranı istenildiği kadar artırılabilir.
= yanlış
> Vuruntu (erken tutuşma) sınırlar.

? dy
Hava standardı varsayımlarında yanma süreci dışarıdan ısı girişiyle modellenir.
= doğru
> Egzoz da ısı atılmasıyla modellenir.

? dy
İdeal basit (rejeneratörsüz) Brayton çevriminin verimi basınç oranı arttıkça artar.
= doğru
> η = 1 − 1/r_p^((k−1)/k). {{neden: İdeal Brayton çevrimi ısıl verimini basınç oranı cinsinden yaz}}

? klasik
Hava standardı ve soğuk hava standardı varsayımlarını yazınız.
= Hava standardı: (1) çalışma akışkanı kapalı çevrimde dolaşan havadır ve ideal gazdır; (2) tüm süreçler içten tersinirdir; (3) yanma dışarıdan ısı girişiyle, egzoz dışarıya ısı atılmasıyla modellenir. Soğuk hava standardı: ek olarak özgül ısılar oda sıcaklığındaki değerlerinde sabit alınır (c_p = 1,005, c_v = 0,718, k = 1,4). Puanlama: hava standardı 4, soğuk hava 2.
> Bu varsayımlar parametrelerin etkisini incelemeyi kolaylaştırır.

? klasik
Sıkıştırma oranı 8 ve 10 olan ideal Otto çevrimlerinin verimlerini karşılaştırınız (k = 1,4).
= r = 8: η = 1 − 8^(−0,4) ≈ **%56,5**; r = 10: η = 1 − 10^(−0,4) ≈ **%60,2**. Sıkıştırma oranı arttıkça verim artar, ancak artış giderek azalır. Puanlama: her verim 2, yorum 2. {{neden: İlk sıkıştırma oranını Otto verim bağıntısında yerine koy ¦ İkinci sıkıştırma oranını Otto verim bağıntısında yerine koy}}
> Gerçek motorlarda verim bunun çok altındadır.

? klasik
Basınç oranı 8 ve 12 olan ideal Brayton çevrimlerinin verimlerini bulunuz (k = 1,4).
= r_p = 8: η = 1 − 8^(−0,2857) ≈ **%44,8**; r_p = 12: η = 1 − 12^(−0,2857) ≈ **%50,8**. Puanlama: her biri 3. {{neden: İlk basınç oranını Brayton verim bağıntısında yerine koy ¦ İkinci basınç oranını Brayton verim bağıntısında yerine koy}}
> Verim yalnızca basınç oranına bağlıdır.

? klasik
Otto çevriminin dört sürecini sırayla yazıp her süreçteki ısı ve iş etkileşimini belirtiniz.
= 1–2 izantropik sıkıştırma (iş girişi, Q = 0); 2–3 sabit hacimde ısı girişi (W = 0); 3–4 izantropik genleşme (iş çıkışı, Q = 0); 4–1 sabit hacimde ısı atılması (W = 0). Puanlama: her süreç 1,5. {{neden: -}}
> P-v diyagramında iki izantrop ve iki düşey çizgi.

## orta

? coktan
r = 18 ve r_c = 2 olan ideal Diesel çevriminin verimi yaklaşık kaçtır (k = 1,4)?
- %56,5
- %68,5
- %44,8
* %63,2
- %72,0
> η = 1 − (1/18^0,4)·(2^1,4 − 1)/(1,4·1). {{neden: Sıkıştırma ve kesme oranlarını ideal Diesel verim bağıntısına koy}}

? coktan
İdeal Brayton çevriminde T₁ = 300 K, T₃ = 1300 K, r_p = 8 ise net iş yaklaşık kaç kJ/kg'dır?
- 244,7
- 585,3
- 760,3
- 192,0
* 340,6
> w_T − w_K = 585,3 − 244,7. {{neden: Türbin işinden kompresör işini çıkararak net işi bul}}

? coktan
Gaz türbinlerinde kompresör ve türbin verimlerinin çevrim verimine etkisi neden büyüktür?
* Geri iş oranı yüksek olduğu için
- Isı girişi küçük olduğu için
- Çalışma akışkanı sıvı olduğu için
- Basınç oranı düşük olduğu için
- Rejeneratör olduğu için
> Kompresör türbin işinin büyük kısmını tüketir.

? coktan
Rejeneratörlü Brayton çevriminde rejeneratör neyi azaltır?
- Net işi
* Yanma odasında gereken ısı girişini
- Kompresör işini
- Türbin işini
- Basınç oranını
> Egzozun ısısı kompresör çıkışındaki havaya aktarılır.

? dy
Rejenerasyon yalnızca türbin çıkış sıcaklığı kompresör çıkış sıcaklığından yüksekse mümkündür.
= doğru
> Isı yalnızca sıcaktan soğuğa geçer.

? dy
Dizel motorlar, aynı sıkıştırma oranında daha verimli oldukları için benzinli motorlardan daha verimlidir.
= yanlış
> Aynı r'de Otto daha verimlidir; dizeller daha yüksek r kullanabildikleri için pratikte daha verimlidir.

? dy
Ortalama efektif basınç, aynı net işi üretecek sabit basınçtır.
= doğru
> MEP = w_net/(v_maks − v_min). {{neden: Net işi maksimum ve minimum özgül hacim farkına böl}}

? klasik
İdeal bir Otto çevriminde sıkıştırma başlangıcında hava 100 kPa ve 300 K'dedir; r = 8 ve verilen ısı 800 kJ/kg'dır (c_v = 0,718, k = 1,4). (a) T₂ ve P₂'yi, (b) en yüksek sıcaklık ve basıncı, (c) net işi ve verimi bulunuz.
= (a) T₂ = 300·8^0,4 ≈ **689,2 K**; P₂ = 100·8^1,4 ≈ **1838 kPa**. (b) T₃ = 689,2 + 800/0,718 ≈ **1803 K**; P₃ = 1838·1803/689,2 ≈ **4809 kPa**. (c) T₄ = 1803/8^0,4 ≈ 785 K; q_çıkış = 0,718·485 ≈ 348,2; w_net ≈ **451,8 kJ/kg**; η ≈ **%56,5**. Puanlama: (a) 2, (b) 2, (c) 4. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ İzantropik sıkıştırma bağıntısıyla P₂'yi bul ¦ Sabit hacimde ısı girişi enerji dengesinden T₃'ü bul ¦ Sabit hacimde ideal gaz yasasıyla P₃'ü bul ¦ İzantropik genleşme bağıntısıyla T₄'ü bul ¦ Sabit hacimde atılan ısıyı c_v ve sıcaklık farkıyla bul ¦ Verilen ısıdan atılan ısıyı çıkararak net işi bul ¦ Net işi verilen ısıya bölerek verimi bul}}
> Verim formülüyle aynı çıkar.

? klasik
Önceki Otto çevrimi için (v₁ = 0,861 m³/kg, r = 8, w_net = 451,8 kJ/kg) ortalama efektif basıncı bulunuz.
= v₂ = 0,861/8 ≈ 0,1076 m³/kg; MEP = 451,8/(0,861 − 0,1076) ≈ **600 kPa**. Puanlama: v₂ 2, MEP 4. {{neden: Maksimum özgül hacmi sıkıştırma oranına bölerek v₂'yi bul ¦ Net işi özgül hacim farkına bölerek MEP'i bul}}
> v₁ = RT₁/P₁ = 0,287·300/100. {{neden: İdeal gaz durum denkleminden giriş özgül hacmi v₁'i bul}}

? klasik
İdeal bir Diesel çevriminde r = 18, r_c = 2, T₁ = 300 K'dir (c_p = 1,005, c_v = 0,718, k = 1,4). T₂, T₃, T₄'ü, ısı girişini, net işi ve verimi bulunuz.
= T₂ = 300·18^0,4 ≈ **953,3 K**; T₃ = 2T₂ ≈ **1906,6 K**; T₄ = T₃(r_c/r)^0,4 ≈ **791,7 K**; q_giriş = 1,005·953,3 ≈ 958,1; q_çıkış = 0,718·491,7 ≈ 353,0; w_net ≈ **605,0 kJ/kg**; η ≈ **%63,2**. Puanlama: sıcaklıklar 3, ısılar 2, w ve η 2. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ Sabit basınçta ısı girişinde kesme oranı tanımından T₃'ü bul ¦ İzantropik genleşme bağıntısıyla T₄'ü bul ¦ Sabit basınçta ısı girişini c_p ile bul ¦ Sabit hacimde atılan ısıyı c_v ile bul ¦ Giren ısıdan çıkan ısıyı çıkararak net işi bul ¦ Net işi giren ısıya bölerek verimi bul}}
> Formülle de aynı verim bulunur.

? klasik
İdeal bir Brayton çevriminde T₁ = 300 K, T₃ = 1300 K, r_p = 8'dir (c_p = 1,005, k = 1,4). Kompresör ve türbin işlerini, net işi, geri iş oranını ve verimi bulunuz. 100 MW net güç için hava debisi nedir?
= T₂ ≈ 543,4 K, T₄ ≈ 717,7 K; w_K ≈ **244,7**, w_T ≈ **585,3**, w_net ≈ **340,6 kJ/kg**; r_bw ≈ **0,418**; q_giriş ≈ 760,3 ⇒ η ≈ **%44,8**; ṁ = 100 000/340,6 ≈ **294 kg/s**. Puanlama: işler 3, r_bw 1, η 2, ṁ 1. {{neden: İzantropik sıkıştırma ve genleşme bağıntılarıyla T₂ ve T₄'ü bul ¦ Sabit c_p ile işleri, farklarıyla net işi bul ¦ Kompresör işini türbin işine bölerek geri iş oranını bul ¦ Sabit c_p ile yanma odası sıcaklık artışını çarp ¦ Net işi ısı girişine bölerek verimi bul ¦ İstenen net gücü birim net işe bölerek debiyi bul}}
> Gaz türbinleri çok büyük hava debileri ister.

? klasik
İdeal Brayton çevriminde T₁ = 300 K, T₃ = 1300 K, r_p = 8, w_K = 244,7 ve w_T = 585,3 kJ/kg'dır (c_p = 1,005 kJ/kg·K). Kompresör verimi 0,80, türbin verimi 0,85 ise gerçek kompresör ve türbin işlerini, net işi ve verimi bulunuz.
= w_K,a = 244,7/0,8 ≈ **305,8**; w_T,a = 0,85·585,3 ≈ **497,5**; w_net ≈ **191,7 kJ/kg**; T₂a = 300 + 305,8/1,005 ≈ 604,3 K; q_giriş = 1,005·(1300 − 604,3) ≈ 699,2; η ≈ **%27,4**. Puanlama: işler 3, q 2, η 2. {{neden: İzantropik kompresör işini verime bölerek gerçek işi bul ¦ İzantropik türbin işini verimle çarparak gerçek işi bul ¦ Gerçek türbin işinden gerçek kompresör işini çıkar ¦ Gerçek kompresör işinden gerçek çıkış sıcaklığı T₂a'yı bul ¦ Sabit c_p ile yanma odasındaki gerçek sıcaklık artışını çarp ¦ Gerçek net işi gerçek ısı girişine böl}}
> İdealde %44,8 olan verim %27,4'e düştü.

## zor

? coktan
T₁ = 300 K, T₃ = 1300 K olan ideal Brayton çevriminde net işi en büyük yapan basınç oranı yaklaşık kaçtır (k = 1,4)?
- 4,3
- 8,0
* 13,0
- 18,8
- 30,0
> r_p,opt = (T₃/T₁)^(k/(2(k−1))) = (4,333)^1,75 ≈ 13. {{neden: Maksimum net iş veren optimum basınç oranı bağıntısını uygula}}

? coktan
İdeal rejeneratörlü Brayton çevriminde T₁ = 300 K, T₃ = 1300 K, r_p = 8 ise verim yaklaşık kaçtır?
- %44,8
- %76,9
- %35,6
* %58,2
- %27,4
> η = 1 − (300/1300)·8^0,2857. {{neden: İdeal rejeneratörlü Brayton verim bağıntısında verileri yerine koy}}

? coktan
r = 16 olan ideal Diesel çevriminde T₁ = 300 K ve q_giriş = 1000 kJ/kg ise kesme oranı yaklaşık kaçtır?
- 1,5
- 2,5
- 3,0
- 1,1
* 2,09
> T₂ ≈ 909,4 K; T₃ = T₂ + 1000/1,005 ≈ 1904,5 K; r_c = T₃/T₂ ≈ 2,09. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ Sabit basınçta ısı girişinden T₃'ü bul ¦ Sabit basınçta kesme oranını sıcaklıklar oranıyla bul}}

? dy
İdeal rejeneratörlü Brayton çevriminin verimi basınç oranı arttıkça azalır.
= doğru
> η = 1 − (T₁/T₃)r_p^((k−1)/k). {{neden: İdeal rejeneratörlü Brayton verim bağıntısını yaz}}

? dy
Brayton çevriminde net iş, basınç oranı arttıkça sürekli artar.
= yanlış
> Belirli bir optimum basınç oranında en büyük değerini alır.

? klasik
İdeal bir Brayton çevriminde T₁ = 300 K ve T₃ = 1300 K'dir (k = 1,4, c_p = 1,005). (a) Net işi en büyük yapan basınç oranını, (b) bu durumda T₂, T₄ ve net işi bulunuz.
= (a) r_p,opt = (T₃/T₁)^(k/(2(k−1))) = (1300/300)^1,75 ≈ **13,0**. (b) T₂ = T₄ = √(T₁T₃) ≈ **624,5 K**; w_net = c_p[(T₃ − T₄) − (T₂ − T₁)] ≈ 1,005·(675,5 − 324,5) ≈ **352,8 kJ/kg**. Puanlama: (a) 3, (b) 4. {{neden: Maksimum net iş için optimum basınç oranı bağıntısını uygula ¦ Optimum basınç oranında T₂ ve T₄'ün geometrik ortalama olduğunu kullan ¦ Türbin ve kompresör sıcaklık farklarından net işi bul}}
> Optimumda T₂ = T₄ olur; rejenerasyon artık yarar sağlamaz.

? klasik
Gerçek Brayton çevriminde (T₁ = 300 K, T₃ = 1300 K, r_p = 8, η_K = 0,80, η_T = 0,85) T₂a = 604,3 K, T₄a = 805,0 K ve w_net = 191,7 kJ/kg'dır. Etkinliği 0,80 olan bir rejeneratör eklenirse (a) yanma odasına giren havanın sıcaklığını, (b) ısı girişini, (c) verimi bulunuz.
= (a) T₅ = T₂a + 0,8(T₄a − T₂a) = 604,3 + 0,8·200,7 ≈ **764,9 K**. (b) q_giriş = 1,005·(1300 − 764,9) ≈ **537,8 kJ/kg**. (c) η = 191,7/537,8 ≈ **%35,6** (rejeneratörsüz %27,4). Puanlama: (a) 3, (b) 2, (c) 2. {{neden: Rejeneratör etkinliği tanımından yanma odası giriş sıcaklığı T₅'i bul ¦ Sabit c_p ile yeni yanma odası sıcaklık artışını çarp ¦ Net işi azalan ısı girişine bölerek yeni verimi bul}}
> Net iş değişmez, yakıt azalır.

? klasik
Sıkıştırma oranı 9,5 olan ideal bir Otto çevriminde sıkıştırma başlangıcında T₁ = 290 K, en yüksek sıcaklık 1800 K'dir (c_v = 0,718, k = 1,4). Isı girişini, verimi ve net işi bulunuz.
= T₂ = 290·9,5^0,4 ≈ 713,7 K; q_giriş = 0,718·(1800 − 713,7) ≈ **780,0 kJ/kg**; η = 1 − 9,5^(−0,4) ≈ **%59,4**; w_net ≈ 0,594·780 ≈ **463 kJ/kg**. Puanlama: T₂ 2, q 2, η 2, w 1. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ Sabit hacimde ısı girişini c_v ve sıcaklık farkıyla bul ¦ Sıkıştırma oranıyla ideal Otto verimini bul ¦ Isı girişini verimle çarparak net işi bul}}
> En yüksek sıcaklık malzeme ve emisyonlarla sınırlıdır.

? klasik
Aynı sıkıştırma oranında Otto ve Diesel çevrimlerinin verimlerini karşılaştırınız. Dizel motorların pratikte neden daha verimli olduğunu açıklayınız.
= η_Diesel = 1 − (1/r^(k−1))·[(r_cᵏ − 1)/(k(r_c − 1))]; köşeli parantez r_c > 1 için 1'den büyük ⇒ aynı r'de Otto daha verimlidir (örneğin r = 18: Otto %68,5, Diesel r_c = 2 ile %63,2). Ancak dizel motorlarda yalnızca hava sıkıştırıldığından vuruntu yoktur; r = 14–22 kullanılabilir (benzinlide 8–12). Daha yüksek r, daha yüksek verim sağlar. Puanlama: formül karşılaştırması 4, pratik açıklama 3. {{neden: İdeal Diesel çevrimi ısıl verim bağıntısını yaz ¦ }}
> Ayrıca dizel yakıtı litre başına daha fazla enerji içerir.

## kolay

? klasik
Dört zamanlı bir motorun toplam silindir hacmi (strok hacmi) 2 L, ortalama efektif basıncı 600 kPa'dır. Motor 3000 dev/dk'da çalışıyorsa net gücünü bulunuz (dört zamanlıda her iki devirde bir çevrim).
= Çevrim başına iş = MEP·V_strok = 600·0,002 = 1,2 kJ; çevrim sayısı = 3000/60/2 = 25 çevrim/s; Ẇ = 1,2·25 = **30 kW**. Puanlama: çevrim işi 2, çevrim sayısı 2, güç 2. {{neden: Ortalama efektif basıncı m³ cinsinden strok hacmiyle çarp ¦ Dakikadaki devri saniyeye çevirip dört zamanlı olduğundan ikiye böl ¦ Çevrim başına işi saniyedeki çevrim sayısıyla çarp}}
> MEP motorları karşılaştırmak için kullanılır.

? klasik
İdeal bir Brayton çevrimiyle 100 MW net güç üreten bir santralde hava debisi 293,6 kg/s, ısı girişi 760,3 kJ/kg'dır. Yakıtın ısıl değeri 50 000 kJ/kg ise yakıt tüketimini bulunuz.
= Q̇_giriş = 293,6·760,3 ≈ 223 200 kW ≈ **223,2 MW**; ṁ_yakıt = 223 200/50 000 ≈ **4,46 kg/s**. Puanlama: Q̇ 3, yakıt 3. {{neden: Hava debisini birim ısı girişiyle çarparak toplam ısıyı bul ¦ Toplam ısı girişini yakıtın ısıl değerine böl}}
> Verim = 100/223,2 ≈ %44,8 ✓.

## orta

? klasik
İdeal bir Brayton çevriminde T₁ = 300 K, T₃ = 1400 K ve r_p = 12'dir (c_p = 1,005, k = 1,4). Kompresör ve türbin işlerini, net işi, geri iş oranını ve verimi bulunuz.
= T₂ = 300·12^0,2857 ≈ 610,2 K; T₄ = 1400/12^0,2857 ≈ 688,3 K; w_K ≈ **311,7**, w_T ≈ **715,2**, w_net ≈ **403,5 kJ/kg**; r_bw ≈ **0,436**; η ≈ **%50,8**. Puanlama: sıcaklıklar 2, işler 3, r_bw ve η 2. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ İzantropik genleşme bağıntısıyla T₄'ü bul ¦ Sabit c_p ile kompresör, türbin ve net işleri bul ¦ Kompresör işini türbin işine bölerek geri iş oranını bul ¦ Net işi ısı girişine bölerek verimi bul}}
> Daha yüksek T₃ net işi artırır.

? klasik
r_p = 8 olan ideal Brayton çevriminde (T₁ = 300 K) türbin giriş sıcaklığı 1300 K yerine 1000 K olsaydı net iş ve geri iş oranı ne olurdu? (c_p = 1,005, k = 1,4; w_K = 244,7 kJ/kg)
= T₄ = 1000/8^0,2857 ≈ 552,0 K; w_T = 1,005·448,0 ≈ 450,2 kJ/kg; w_net ≈ **205,5 kJ/kg** (1300 K'de 340,6); r_bw ≈ **0,543** (1300 K'de 0,418). Verim aynı kalır (%44,8). Puanlama: T₄ 2, w_net 2, r_bw 2, yorum 1. {{neden: Yeni türbin giriş sıcaklığıyla izantropik çıkış sıcaklığı T₄'ü bul ¦ Sabit c_p ile yeni türbin sıcaklık düşüşünü çarp ¦ Yeni türbin işinden kompresör işini çıkararak net işi bul ¦ Kompresör işini yeni türbin işine bölerek r_bw'yi bul}}
> T₃ düşerse aynı güç için daha büyük motor gerekir.

? klasik
r = 16 olan ideal bir Diesel çevriminde T₁ = 300 K ve ısı girişi 1000 kJ/kg'dır (c_p = 1,005, c_v = 0,718, k = 1,4). Kesme oranını ve verimi bulunuz.
= T₂ = 300·16^0,4 ≈ 909,4 K; T₃ = 909,4 + 1000/1,005 ≈ 1904,5 K; r_c ≈ **2,09**; T₄ = T₃(r_c/16)^0,4 ≈ 844,4 K; q_çıkış = 0,718·544,4 ≈ 390,8; η ≈ **%60,9**. Puanlama: T₂ ve T₃ 2, r_c 2, η 3. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ Sabit basınçta ısı girişi bağıntısından T₃'ü bul ¦ Kesme oranını T₃ bölü T₂ olarak bul ¦ İzantropik genleşme bağıntısıyla T₄'ü bul ¦ Sabit hacimde atılan ısıyı c_v ile bul ¦ Net işi giren ısıya bölerek verimi bul}}
> r_c büyüdükçe Diesel verimi düşer.

## zor

? klasik
Gerçek bir gaz türbininde (η_K = 0,80, η_T = 0,85, T₁ = 300 K, T₃ = 1300 K, r_p = 8) net iş 191,7 kJ/kg'dır. 50 MW net güç için hava debisini bulunuz ve ideal çevrimle (w_net = 340,6 kJ/kg) karşılaştırınız.
= Gerçek: ṁ = 50 000/191,7 ≈ **261 kg/s**; ideal: 50 000/340,6 ≈ **147 kg/s**. Tersinmezlikler aynı güç için ≈ 1,78 kat daha fazla hava (daha büyük makine) gerektirir. Puanlama: gerçek 3, ideal 2, yorum 2. {{neden: İstenen gücü gerçek birim net işe böl ¦ İstenen gücü ideal birim net işe böl}}
> Yüksek geri iş oranı bileşen verimlerini kritik yapar.

? klasik
T₁ = 300 K, T₃ = 1300 K olan bir Brayton çevriminde basınç oranı 20'ye çıkarılıyor. T₂ ve T₄'ü bulup rejeneratör kullanmanın mümkün olup olmadığını değerlendiriniz (k = 1,4).
= T₂ = 300·20^0,2857 ≈ **706 K**; T₄ = 1300/20^0,2857 ≈ **552 K**. T₄ < T₂ ⇒ türbin çıkışı kompresör çıkışından soğuktur; rejeneratör havayı ısıtamaz, tersine soğuturdu ⇒ **rejenerasyon uygun değil**. Puanlama: T₂ 2, T₄ 2, değerlendirme 3. {{neden: İzantropik sıkıştırma bağıntısıyla T₂'yi bul ¦ İzantropik genleşme bağıntısıyla T₄'ü bul ¦ Türbin ve kompresör çıkış sıcaklıklarını karşılaştır ¦ Türbin çıkışı daha soğuk olduğundan rejeneratörün ısıtamayacağını belirt}}
> Rejenerasyon düşük basınç oranlı çevrimlerde etkilidir.
