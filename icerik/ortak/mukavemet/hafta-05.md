# 5. Hafta: Burulma II

## kolay

? coktan
İki ucu ankastre, sabit kesitli bir milin A'dan a, B'den b uzaklıktaki C noktasına T₀ uygulanırsa A'daki tepki torku nedir?
- T₀a/L
* T₀b/L
- T₀/2
- T₀
- T₀a/b
> Kuvvete yakın mesnet daha büyük tork taşır.

? coktan
İnce cidarlı kapalı bir kesitte hangi büyüklük cidar boyunca sabittir?
- Kayma gerilmesi
* Kayma akışı q = τt
- Cidar kalınlığı
- Normal gerilme
- Eğilme momenti
> Bu yüzden en büyük τ en ince bölgededir.

? coktan
Bredt formülünde A_m neyi gösterir?
- Kesitin net malzeme alanı
* Cidar orta çizgisinin çevrelediği alan
- Dış çevrenin çevrelediği alan
- İç boşluğun alanı
- Kutupsal atalet momenti
> τ = T/(2tA_m). {{neden: Bredt kayma gerilmesi bağıntısında A_m orta çizgi alanıdır}}

? coktan
Dikdörtgen kesitli bir çubukta burulmada en büyük kayma gerilmesi nerede oluşur?
- Köşelerde
* Uzun kenarın ortasında
- Kısa kenarın ortasında
- Merkezde
- Kesit boyunca düzgün
> Köşelerde kayma gerilmesi sıfırdır.

? coktan
Elastik–mükemmel plastik dolu dairesel milde plastik tork, akma torkunun kaç katıdır?
- 1
- 1,25
* 4/3
- 1,5
- 2
> T_p = (4/3)T_y. {{neden: Dolu dairesel milde plastik tork ile akma torku arasındaki oran}}

? dy
Dairesel olmayan kesitler burulmada çarpılır, bu nedenle τ = Tρ/J formülü onlara uygulanamaz.
= doğru
> Dairesel mil varsayımları geçerli değildir.

? dy
İnce cidarlı açık kesitler (ör. yarıklı boru), aynı malzemedeki kapalı kesitlere göre burulmada çok daha rijittir.
= yanlış
> Açık kesitler burulmaya karşı çok zayıftır.

? dy
Kademeli millerde omuz köşe yarıçapı büyütüldükçe gerilme yığılma çarpanı azalır.
= doğru
> Keskin köşeler yüksek yığılma oluşturur.

? klasik
İki ucu ankastre, sabit kesitli bir milde A'dan 0,4 m, B'den 0,6 m uzaklıktaki C noktasına 3 kN·m tork uygulanıyor. Mesnet torklarını bulunuz.
= Denge: T_A + T_B = 3. Uygunluk: C'nin dönmesi AC ve CB'den aynı ⇒ T_A·0,4/(GJ) = T_B·0,6/(GJ) ⇒ T_A = 1,5T_B. Çözüm: 2,5T_B = 3 ⇒ **T_B = 1,2 kN·m**, **T_A = 1,8 kN·m**. Puanlama: denge 2, uygunluk 3, sonuç 2. {{neden: İki mesnet torkunun toplamını uygulanan torka eşitle ¦  ¦ İki parçanın burulma açılarını birbirine eşitle ¦ Ortak GJ terimlerini sadeleştirip T_A'yı T_B cinsinden yaz ¦ T_A ifadesini denge denkleminde yerine koy ¦ Önce T_B'yi, ardından oranla T_A'yı bul}}
> Genel çözüm T_A = T₀b/L, T_B = T₀a/L.

? klasik
İnce cidarlı kapalı kesitler için Bredt formüllerini yazınız; kayma akışı kavramını açıklayınız.
= İnce cidarlı kapalı kesitte kayma gerilmesi cidar kalınlığı boyunca düzgün kabul edilir ve cidar orta çizgisine teğettir. Cidardan alınan küçük bir elemanın boyuna dengesinden **q = τt** çarpımının cidar boyunca **sabit** olduğu çıkar (kayma akışı, birim uzunluk başına kuvvet, N/mm). Kesitteki moment toplamından **T = 2qA_m** ⇒ **q = T/(2A_m)**, **τ = T/(2tA_m)**. Dönme açısı **φ = (TL/(4A_m²G))∮ds/t**. Puanlama: varsayımlar 1, q sabitliği 2, τ formülü 2, φ formülü 2. {{neden:  ¦ Moment bağıntısından kayma akışı q ve gerilme τ'yu çek ¦ Kapalı ince cidarlı kesit için Bredt dönme açısı bağıntısını yaz}}
> A_m, cidar orta çizgisinin çevrelediği alandır.

? klasik
Kademeli bir mildeki gerilme yığılmasının nedenini açıklayınız. Yorulmaya çalışan millerde neden özellikle önemlidir ve nasıl azaltılır?
= Kesit ani değiştiğinde (omuz, kama yuvası, delik) gerilme akış çizgileri bu bölgede sıklaşır ve yerel gerilme, Tc/J ile hesaplanan nominal değerin **K katına** çıkar. Statik yükte sünek malzeme yerel akarak gerilmeyi dağıtabilir; ancak **yorulmada** (tekrarlı yük) yerel yüksek gerilme çatlak başlangıç noktası olur ve ömrü belirgin kısaltır. Azaltma: **büyük köşe yarıçapı**, kademeli geçiş (D/d oranını küçültmek), kama yuvası uçlarını yuvarlatmak, yüzeyi parlatmak, bilyeli dövme ile basma artık gerilmesi. Puanlama: neden 2, yorulma önemi 2, yöntemler 3.
> Mil kırılmalarının çoğu omuz ve kama yuvalarından başlar.

? klasik
Elastik–mükemmel plastik bir malzemeden yapılmış dolu dairesel milde akma torkunu ve plastik torku tanımlayınız; T_p/T_y oranının 4/3 olduğunu gösteriniz.
= **Akma torku T_y**: dış yüzey kayma gerilmesinin τ_y'ye ulaştığı tork: T_y = τ_yJ/c = **πc³τ_y/2**. **Plastik tork T_p**: tüm kesitte τ = τ_y olduğunda: T_p = ∫₀ᶜ τ_y·ρ·2πρ dρ = 2πτ_yc³/3. Oran: T_p/T_y = (2πc³τ_y/3)/(πc³τ_y/2) = **4/3**. Yani tam plastikleşme, ilk akmadan %33 daha fazla tork gerektirir. Puanlama: T_y 2, T_p integrali 3, oran 2. {{neden: Sabit akma gerilmesinin momentini kesit boyunca integre et ¦ Plastik torku akma torkuna bölüp ortak terimleri sadeleştir}}
> İçi boş ince borularda bu oran 1'e yaklaşır.

## orta

? coktan
Orta çizgisi 100 mm × 60 mm, kalınlığı 4 mm kapalı dikdörtgen kesit 2 kN·m torka maruzdur. Kayma gerilmesi yaklaşık kaçtır?
- 20,8 MPa
* 41,7 MPa
- 83,3 MPa
- 166,7 MPa
- 8,3 MPa
> τ = T/(2tA_m) = 2×10⁶/(2·4·6000). {{neden: Bredt formülünde tork, cidar kalınlığı ve orta çizgi alanını yerine koy}}

? coktan
60 mm × 30 mm dikdörtgen kesitli çubuk (c₁ = 0,246) 500 N·m torka maruzdur. En büyük kayma gerilmesi yaklaşık kaçtır?
- 18,8 MPa
* 37,6 MPa
- 56,4 MPa
- 75,3 MPa
- 112 MPa
> τ = T/(c₁ab²). {{neden: Dikdörtgen kesit burulması için en büyük kayma gerilmesi formülünü yaz}}

? coktan
d = 40 mm, τ_y = 150 MPa olan dolu milin akma torku yaklaşık kaçtır?
- 0,94 kN·m
* 1,88 kN·m
- 2,51 kN·m
- 3,77 kN·m
- 7,54 kN·m
> T_y = πc³τ_y/2 = π·20³·150/2. {{neden: Dolu dairesel milin akma torku formülünde yarıçap ve τ_y'yi yerine koy}}

? coktan
Çelik çekirdek ve Al borudan oluşan kompozit milde tork nasıl paylaşılır?
- Alanlarla orantılı
- Eşit
* Burulma rijitlikleri GJ ile orantılı
- Kutupsal atalet momentleriyle ters orantılı
- Yalnız dış eleman taşır
> İki eleman aynı açıyla döner.

? dy
İnce cidarlı kapalı bir kesitte cidar kalınlığı değişiyorsa en büyük kayma gerilmesi en kalın bölgede oluşur.
= yanlış
> q sabit olduğundan τ = q/t en ince bölgede en büyüktür.

? dy
Plastik bölgeye girmiş bir mil yükten kurtarıldığında içinde artık gerilmeler ve kalıcı dönme kalır.
= doğru
> Geri dönüş elastiktir; plastik kısım geri dönmez.

? klasik
Bir kompozit mil, 40 mm çaplı çelik çekirdek (G = 80 GPa) ve buna kaynaklı dış çapı 60 mm olan alüminyum borudan (G = 28 GPa) oluşur. Mil 3 kN·m tork taşıyor. Her malzemenin taşıdığı torku ve en büyük kayma gerilmelerini bulunuz.
= J_s = π·40⁴/32 = 251 327 mm⁴, J_a = π(60⁴ − 40⁴)/32 = 1,021×10⁶ mm⁴. G_sJ_s = 2,011×10¹⁰, G_aJ_a = 2,859×10¹⁰ N·mm². Aynı dönme ⇒ T_s = 3·2,011/(2,011 + 2,859) ≈ **1,24 kN·m**, T_a ≈ **1,76 kN·m**. τ_s,max = 1,239×10⁶·20/251 327 ≈ **98,6 MPa** (çekirdek yüzeyi), τ_a,max = 1,761×10⁶·30/1,021×10⁶ ≈ **51,8 MPa** (boru dışı). Puanlama: J'ler 1, uygunluk 2, torklar 2, gerilmeler 2. {{neden: Çelik çekirdek ve alüminyum borunun kutupsal atalet momentlerini yaz ¦ Her iki malzemenin burulma rijitliğini G ile J'yi çarparak bul ¦ Kaynaklı iki parça eşit açıyla döndüğünden tork rijitlikle orantılı paylaşılır ¦ Toplam torku burulma rijitlikleri oranında iki malzemeye paylaştır ¦ Her parçanın kendi torku ve dış yarıçapıyla en büyük kayma gerilmesini bul}}
> Ara yüzde (ρ = 20 mm) şekil değiştirme ortaktır ama gerilmeler G oranında sıçrar.

? klasik
İki ucu ankastre bir milin AC kısmı 50 mm çaplı ve 0,5 m, CB kısmı 40 mm çaplı ve 0,5 m'dir (G = 80 GPa). C'ye 4 kN·m tork uygulanıyor. Mesnet torklarını, en büyük gerilmeleri ve C'nin dönme açısını bulunuz.
= J₁ = π·50⁴/32 = 613 592 mm⁴, J₂ = π·40⁴/32 = 251 327 mm⁴. Uygunluk: T_A·L/(GJ₁) = T_B·L/(GJ₂) ⇒ T_A/T_B = J₁/J₂ = 2,441. Denge T_A + T_B = 4 ⇒ **T_B ≈ 1,16 kN·m**, **T_A ≈ 2,84 kN·m**. τ_AC = 2,838×10⁶·25/613 592 ≈ **115,6 MPa**, τ_CB = 1,162×10⁶·20/251 327 ≈ **92,5 MPa**. φ_C = T_A·500/(80 000·613 592) ≈ **0,0289 rad ≈ 1,66°**. Puanlama: uygunluk 2, torklar 2, gerilmeler 2, açı 1. {{neden: İki mil parçasının kutupsal atalet momentlerini yaz ¦ C noktasının iki yandan dönme açılarını birbirine eşitle ¦ Eşit boy L ve G'yi sadeleştirip mesnet torkları oranını bul ¦ Mesnet torklarının toplamını uygulanan torka eşitle ¦ Oran ve denge denklemini birlikte çözerek mesnet torklarını bul ¦ Her parçada kendi torku ve yarıçapıyla en büyük kayma gerilmesini bul ¦ AC parçasının burulma açısıyla C noktasının dönmesini bul}}
> Rijitliği büyük olan kısım daha çok tork taşır.

? klasik
Orta çizgi boyutları 100 mm × 60 mm ve cidar kalınlığı 4 mm olan çelik kutu kesitli kiriş (G = 80 GPa, L = 1 m) 2 kN·m torka maruzdur. Kayma akışını, kayma gerilmesini ve dönme açısını bulunuz.
= A_m = 100·60 = 6000 mm². q = T/(2A_m) = 2×10⁶/12 000 ≈ **166,7 N/mm**. τ = q/t ≈ **41,7 MPa**. ∮ds/t = 2(100 + 60)/4 = 80. φ = TL∮ds/t/(4A_m²G) = 2×10⁶·1000·80/(4·36×10⁶·80 000) ≈ **0,0139 rad ≈ 0,80°**. Puanlama: A_m 1, q 2, τ 2, φ 2. {{neden: Cidar orta çizgisinin çevrelediği dikdörtgen alanını bul ¦ Bredt bağıntısıyla kesitteki sabit kayma akışını bul ¦ Kayma akışını cidar kalınlığına bölerek kayma gerilmesini bul ¦ Sabit kalınlık için orta çizgi çevresini cidar kalınlığına böl ¦ Bredt dönme açısı formülüyle toplam dönmeyi bul}}
> Aynı malzemeyle yapılan U (açık) profil çok daha fazla dönerdi.

? klasik
Dış çapı 100 mm, iç çapı 90 mm olan ince cidarlı boru 5 kN·m tork taşıyor. Kayma gerilmesini hem kesin burulma formülüyle hem Bredt formülüyle hesaplayıp karşılaştırınız.
= Kesin: J = π(100⁴ − 90⁴)/32 ≈ 3,376×10⁶ mm⁴ ⇒ τ_max = 5×10⁶·50/3,376×10⁶ ≈ **74,0 MPa** (dış yüzey). Bredt: orta yarıçap R_m = 47,5 mm, A_m = πR_m² ≈ 7088 mm², t = 5 mm ⇒ τ = 5×10⁶/(2·5·7088) ≈ **70,5 MPa** (ortalama). Fark ≈ %5; Bredt **ortalama** gerilmeyi verir, cidar inceldikçe kesin değere yaklaşır. Puanlama: kesin 3, Bredt 3, yorum 1. {{neden: İçi boş dairenin kesin kutupsal atalet momentini yaz ¦ Dış yarıçapı kullanarak kesin en büyük kayma gerilmesini bul ¦ Ortalama yarıçaptan orta çizgi alanını ve cidar kalınlığını belirle ¦ Bredt bağıntısıyla cidar boyunca ortalama kayma gerilmesini bul}}
> t/R ≈ 0,1 için yaklaşım mühendislik açısından yeterlidir.

? klasik
60 mm × 30 mm dikdörtgen kesitli çelik çubuk (G = 80 GPa, L = 1 m) 500 N·m torka maruzdur (a/b = 2 için c₁ = 0,246, c₂ = 0,229). En büyük kayma gerilmesini ve dönme açısını bulunuz. Aynı alanlı dolu dairesel milin gerilmesiyle karşılaştırınız.
= τ_max = T/(c₁ab²) = 500 000/(0,246·60·900) ≈ **37,6 MPa**. φ = TL/(c₂ab³G) = 500 000·1000/(0,229·60·27 000·80 000) ≈ **0,0168 rad**. Eşit alan: πd²/4 = 1800 ⇒ d ≈ 47,9 mm ⇒ τ = 16T/(πd³) = 16·500 000/(π·109 800) ≈ **23,2 MPa**. Dairesel kesit burulmada daha verimlidir (aynı alanla ~%38 daha düşük gerilme). Puanlama: τ 2, φ 2, eşdeğer daire 2, yorum 1. {{neden: Dikdörtgen kesit burulma formülüyle en büyük kayma gerilmesini bul ¦ Dikdörtgen kesit için burulma dönme açısını bul ¦ Daire alanını dikdörtgen kesit alanına eşitle ¦ Alan eşitliğinden eşdeğer dairesel çapı çek ¦ Eşdeğer dolu dairesel mildeki en büyük kayma gerilmesini bul}}
> Dairesel kesit burulma için en uygun dolu kesittir.

? klasik
Kama yuvalı bir milde (d = 30 mm) 200 N·m tork iletilmektedir; gerilme yığılma çarpanı K = 1,5'tir. Nominal ve en büyük kayma gerilmelerini bulunuz. Malzemenin yorulma kayma dayanımı 70 MPa ise mil güvenli midir?
= τ_nom = 16T/(πd³) = 16·200 000/(π·27 000) ≈ **37,7 MPa**. τ_max = Kτ_nom = 1,5·37,7 ≈ **56,6 MPa**. 56,6 < 70 MPa ⇒ **güvenli**, emniyet katsayısı ≈ 1,24 (düşük; köşe yarıçapını artırmak önerilir). Puanlama: nominal 3, K uygulaması 2, yorum 2. {{neden: Dolu mil formülüyle nominal kayma gerilmesini bul ¦ Nominal gerilmeyi gerilme yığılma çarpanı K ile çarp ¦ En büyük gerilmeyi yorulma kayma dayanımıyla karşılaştır ¦ Dayanımı en büyük gerilmeye bölerek emniyet katsayısını yorumla}}
> Yorulmada gerilme yığılması mutlaka hesaba katılır.

? klasik
d = 40 mm'lik dolu çelik milde τ_y = 150 MPa'dır (elastik–mükemmel plastik). Akma torkunu ve plastik torku bulunuz. Mile 2,2 kN·m tork uygulanırsa elastik çekirdeğin yarıçapını bulunuz.
= c = 20 mm. T_y = πc³τ_y/2 = π·8000·150/2 ≈ **1,885 kN·m**. T_p = (4/3)T_y ≈ **2,513 kN·m**. Kısmi plastik durumda T = (4/3)T_y[1 − ρ_y³/(4c³)] ⇒ 2,2 = 2,513[1 − ρ_y³/(4·8000)] ⇒ ρ_y³/32 000 = 1 − 0,8754 = 0,1246 ⇒ ρ_y³ ≈ 3987 ⇒ **ρ_y ≈ 15,9 mm**. Puanlama: T_y 2, T_p 1, formül 2, ρ_y 2. {{neden: Çapın yarısını alarak dış yarıçapı bul ¦ Dolu dairesel milin akma torku formülünü uygula ¦ Akma torkunu plastik oranla çarparak plastik torku bul ¦  ¦ Verilen torku, plastik torku ve dış yarıçapı denklemde yerine koy ¦ İki tarafı plastik torka bölüp elastik çekirdek terimini yalnız bırak ¦ İçler dışlar çarpımıyla ρ_y'nin küpünü bul ¦ Küp kökü alarak elastik çekirdek yarıçapını bul}}
> ρ_y → 0 iken tork T_p'ye yaklaşır.

## zor

? coktan
Çelik çekirdek (GJ = 2,01×10¹⁰ N·mm²) ve Al boru (GJ = 2,86×10¹⁰ N·mm²) 3 kN·m taşıyor. Çeliğin taşıdığı tork yaklaşık kaçtır?
- 0,76 kN·m
* 1,24 kN·m
- 1,50 kN·m
- 1,76 kN·m
- 2,24 kN·m
> T_s = 3·2,01/(2,01 + 2,86). {{neden: Aynı dönme koşulundan toplam torku burulma rijitliği oranıyla çeliğe paylaştır}}

? coktan
Bir ince cidarlı dairesel tüp yarıklanırsa (açık kesit) burulma rijitliği nasıl değişir?
- Biraz artar
- Değişmez
- Yarıya iner
* Çok büyük ölçüde azalır (yüzlerce kat)
- Sonsuz olur
> Açık kesitin burulma sabiti ≈ st³/3, kapalı kesitinki ≈ 4A_m²t/s.

? coktan
d = 40 mm, τ_y = 150 MPa milde 2,2 kN·m torkta elastik çekirdek yarıçapı yaklaşık kaçtır?
- 10 mm
- 13 mm
* 16 mm
- 18 mm
- 20 mm
> T = (4/3)T_y[1 − ρ_y³/(4c³)]. {{neden: Kısmi plastik burulma torkunu elastik çekirdek yarıçapı ρ_y cinsinden yaz}}

? klasik
Ortalama yarıçapı R = 50 mm, cidar kalınlığı t = 2 mm, uzunluğu L = 1 m olan ince cidarlı dairesel tüp (G = 80 GPa) kapalı ve boyuna yarıklı (açık) iki durumda T = 50 N·m torka maruzdur. Kapalı tüpte τ ve φ'yi Bredt ile, açık tüpte τ_max = 3T/(st²) ve φ = 3TL/(st³G) ile (s: orta çizgi çevresi) hesaplayıp karşılaştırınız.
= s = 2πR = 314,2 mm, A_m = πR² = 7854 mm². **Kapalı**: τ = T/(2tA_m) = 50 000/(2·2·7854) ≈ **1,59 MPa**; φ = TLs/(4A_m²Gt) = 50 000·1000·314,2/(4·7854²·80 000·2) ≈ **0,0004 rad**. **Açık**: τ = 3·50 000/(314,2·4) ≈ **119,4 MPa**; φ = 3·50 000·1000/(314,2·8·80 000) ≈ **0,746 rad (≈ 43°)**. Açık tüp ~75 kat daha büyük gerilme ve ~1900 kat daha büyük dönme gösterir. Puanlama: kapalı 3, açık 3, karşılaştırma 1. {{neden: Orta çizgi çevresini ve çevrelediği alanı bul ¦ Kapalı tüpte kayma gerilmesini Bredt formülüyle bul ¦ Kapalı tüpte dönme açısını Bredt formülüyle bul ¦ Yarıklı açık tüpte verilen gerilme formülünü uygula ¦ Yarıklı açık tüpte verilen dönme açısı formülünü uygula}}
> Burulmaya çalışan elemanlarda kapalı kesit seçilmelidir.

? klasik
Bir milin AB kısmı içi boş (d_o = 60, d_i = 40 mm, 0,8 m), BC kısmı dolu (d = 50 mm, 0,6 m) ve her iki ucu (A, C) ankastredir; G = 80 GPa. B'ye 5 kN·m tork uygulanıyor. Mesnet torklarını, her kısmın en büyük gerilmesini ve B'nin dönmesini bulunuz.
= J_AB = π(60⁴ − 40⁴)/32 = 1,021×10⁶ mm⁴; J_BC = 613 592 mm⁴. Rijitlikler: k_AB = GJ_AB/0,8 m, k_BC = GJ_BC/0,6 m ⇒ J/L oranları: 1,021×10⁶/800 = 1276,3; 613 592/600 = 1022,7. T_A = 5·1276,3/(1276,3 + 1022,7) ≈ **2,78 kN·m**, T_C ≈ **2,22 kN·m**. τ_AB = 2,776×10⁶·30/1,021×10⁶ ≈ **81,6 MPa**, τ_BC = 2,224×10⁶·25/613 592 ≈ **90,6 MPa**. φ_B = 2,776×10⁶·800/(80 000·1,021×10⁶) ≈ **0,0272 rad ≈ 1,56°**. Puanlama: rijitlikler 2, torklar 2, gerilmeler 2, açı 1. {{neden: İçi boş AB kısmının kutupsal atalet momentini yaz ¦ Dolu BC kısmının kutupsal atalet momentini yaz ¦ Her iki kısmın burulma rijitliğini tanımla ¦ G ortak olduğundan AB kısmının J/L oranını bul ¦ BC kısmının J/L oranını bul ¦ Toplam torku burulma rijitlikleri oranında iki mesnete paylaştır ¦ Her kısımda kendi torku ve dış yarıçapıyla en büyük gerilmeyi bul ¦ AB kısmının burulma açısıyla B noktasının dönmesini bul}}
> Rijitlik oranıyla paylaşım, eksenel hiperstatik problemlerle aynı mantıktır.

? klasik
Bir burulma çubuğu (torsion bar) dolu çelikten (G = 80 GPa, τ_em = 400 MPa) yapılacak ve 1,2 m uzunluğunda olacaktır. Çubuk 600 N·m torkta 20° dönmelidir. Gerekli çapı bulunuz ve gerilmeyi kontrol ediniz.
= φ = 20° = 0,349 rad. φ = TL/(GJ) ⇒ J = TL/(Gφ) = 600 000·1200/(80 000·0,349) ≈ 25 788 mm⁴ ⇒ d = (32J/π)^(1/4) = (262 680)^(1/4) ≈ **22,6 mm**. Gerilme: τ = 16T/(πd³) = 16·600 000/(π·11 560) ≈ **264 MPa** < 400 MPa ✓. Puanlama: φ radyan 1, J 2, d 2, gerilme kontrolü 2. {{neden: İstenen dönme açısını radyana çevir ¦ Burulma dönme açısı bağıntısını yaz ¦ Bağıntıdan gerekli kutupsal atalet momentini çek ¦ Dolu dairenin J formülünden çapı dördüncü kökle çek ¦ Bulunan çapla kayma gerilmesini bulup emniyetli gerilmeyle karşılaştır}}
> Taşıt süspansiyonlarında burulma çubukları yay olarak kullanılır.

? klasik
Kalınlığı değişken, ince cidarlı kapalı bir kesitin üst ve alt cidarları 6 mm, yan cidarları 3 mm kalınlıktadır; orta çizgi boyutları 200 mm (yatay) × 100 mm (düşey). Kesit 10 kN·m tork taşıyor. Her cidardaki kayma gerilmesini ve L = 2 m, G = 80 GPa için dönme açısını bulunuz.
= A_m = 200·100 = 20 000 mm². q = T/(2A_m) = 10×10⁶/40 000 = **250 N/mm**. τ_üst/alt = 250/6 ≈ **41,7 MPa**, τ_yan = 250/3 ≈ **83,3 MPa** (en büyük, ince cidarda). ∮ds/t = 2·200/6 + 2·100/3 = 66,67 + 66,67 = 133,3. φ = TL∮ds/t/(4A_m²G) = 10×10⁶·2000·133,3/(4·4×10⁸·80 000) ≈ **0,0208 rad ≈ 1,19°**. Puanlama: A_m ve q 2, iki gerilme 2, ∮ds/t 1, φ 2. {{neden: Orta çizginin çevrelediği dikdörtgen alanını bul ¦ Sabit kayma akışını bul ve her cidar kalınlığına böl ¦ Her kenar uzunluğunu kendi kalınlığına bölerek çevre integralini topla ¦ Bredt dönme açısı formülüyle toplam dönmeyi bul}}
> Kayma akışı sabit kaldığı için ince cidar belirleyicidir.

? klasik
Elastik–mükemmel plastik bir milde (d = 40 mm, τ_y = 150 MPa, G = 80 GPa) tork plastik torkun %95'ine çıkarılıp sonra tamamen kaldırılıyor. Yükten sonra dış yüzeyde kalan artık kayma gerilmesini bulunuz.
= T_p = 2,513 kN·m ⇒ T = 0,95·2,513 ≈ 2,388 kN·m. Yüklü durumda dış yüzey (plastik bölgede) τ = τ_y = **150 MPa**. Boşaltma elastik: Δτ = −Tc/J = −2,388×10⁶·20/251 327 ≈ −190,0 MPa. Artık gerilme dış yüzeyde: 150 − 190,0 ≈ **−40 MPa** (ters yönde). |−40| < τ_y olduğundan ters akma olmaz. Puanlama: T 1, yüklü gerilme 1, elastik boşaltma 3, artık gerilme 2. {{neden: Dolu milin plastik torkunu yaz ¦ Plastik torkun yüzde doksan beşini alarak uygulanan torku bul ¦  ¦ Ters yönde elastik tork uygulayarak boşaltma gerilme değişimini bul ¦ Yüklü gerilme ile elastik boşaltma değişimini topla ¦ }}
> Artık gerilmeler milin bir sonraki yüklemede davranışını değiştirir.

? klasik
Bir dişli mil tasarımında 15 kW gücün 300 dev/dk'da iletilmesi gerekiyor. Mil üzerinde K = 1,7'lik bir kama yuvası bulunacak ve malzemenin emniyetli kayma gerilmesi 55 MPa'dır. Gerekli dolu mil çapını bulunuz; kama yuvası olmasaydı çap ne olurdu?
= ω = 2π·300/60 = 31,42 rad/s; T = 15 000/31,42 ≈ **477,5 N·m**. Kama yuvalı: K·16T/(πd³) ≤ 55 ⇒ d³ ≥ 1,7·16·477 500/(π·55) ≈ 75 170 ⇒ **d ≈ 42,2 mm** ⇒ 45 mm seçilebilir. Yuvasız: d³ ≥ 44 220 ⇒ **d ≈ 35,4 mm**. Gerilme yığılması çapı yaklaşık %19 artırdı. Puanlama: T 2, yuvalı çap 2, yuvasız çap 2, yorum 1. {{neden: Devir sayısını açısal hıza çevir ¦ Gücü açısal hıza bölerek iletilen torku bul ¦ Gerilme yığılma çarpanlı kayma gerilmesini emniyetli sınırla kısıtla ¦ Eşitsizlikten çapın küpünü yalnız bırak ¦ Küp kökü alarak en küçük çapı bul ¦ Standart üst çapa yuvarla ¦ K çarpanını kaldırarak yuvasız durum için çapın küpünü bul ¦ Küp kökü alarak yuvasız mil çapını bul}}
> K'yı azaltan tasarım detayları malzemeden tasarruf sağlar.

? klasik
Kare kesitli (a = b = 40 mm) bir çelik çubuk (c₁ = 0,208, c₂ = 0,1406, G = 80 GPa, L = 0,8 m) ile aynı alanlı dolu dairesel çubuğu 400 N·m torkta karşılaştırınız: en büyük gerilmeleri ve dönme açılarını bulunuz.
= Kare: τ = T/(c₁a³) = 400 000/(0,208·64 000) ≈ **30,0 MPa**; φ = TL/(c₂a⁴G) = 400 000·800/(0,1406·2,56×10⁶·80 000) ≈ **0,0111 rad**. Daire: πd²/4 = 1600 ⇒ d ≈ 45,1 mm; J = πd⁴/32 ≈ 407 500 mm⁴; τ = T(d/2)/J ≈ 400 000·22,57/407 500 ≈ **22,2 MPa**; φ = 400 000·800/(80 000·407 500) ≈ **0,0098 rad**. Daire ~%26 daha düşük gerilme ve ~%12 daha az dönme verir. Puanlama: kare 3, daire 3, yorum 1. {{neden: Kare kesit burulma formülüyle en büyük kayma gerilmesini bul ¦ Kare kesit için burulma dönme açısını bul ¦ Daire alanını kare kesit alanına eşitle ¦ Alan eşitliğinden eşdeğer dairesel çapı çek ¦ Eşdeğer dairesel kesitin kutupsal atalet momentini yaz ¦ Dairesel milde en büyük kayma gerilmesini bul ¦ Dairesel milde burulma dönme açısını bul}}
> Kare kesitin köşeleri burulmaya neredeyse katkı vermez.

? klasik
Dairesel olmayan kesitlerin burulmasında neden çarpılma oluştuğunu açıklayınız. Mühendislikte burulmaya maruz elemanlar için hangi kesit tipleri tercih edilir?
= Dairesel kesitte eksenel simetri nedeniyle her yarıçap aynı biçimde davranır, kesit düzlem kalır. Dairesel olmayan kesitte ise kayma gerilmesi dış yüzeyde yüzeye **teğet** olmak zorundadır (serbest yüzeyde dik kayma bileşeni sıfır); örneğin dikdörtgenin köşelerinde iki dik yüzeyin serbest olması τ'nun sıfır olmasını gerektirir. Bu uyumluluk için kesit noktaları eksen doğrultusunda farklı miktarlarda yer değiştirir ⇒ **çarpılma (warping)**. Bu nedenle τ = Tρ/J geçersizdir. Tercih: **dolu ya da içi boş dairesel** kesitler ve **ince cidarlı kapalı** kesitler (kutu, boru); ince **açık** kesitlerden (I, U, L) kaçınılır ya da burulmaları engellenir. Puanlama: çarpılma nedeni 3, sonuç 1, kesit tercihi 3. {{neden:  ¦ Kesit düzlem kalmadığından dairesel burulma formülü kullanılamaz}}
> Çarpılması engellenen açık kesitlerde ek normal gerilmeler oluşur.

? klasik
İki ucu ankastre, uzunluğu L olan sabit kesitli bir mile boyunca düzgün yayılı burulma momenti t etkiyor. Mesnet torklarını ve en büyük iç torku bulunuz.
= Simetriden T_A = T_B ve denge: T_A + T_B = tL ⇒ **T_A = T_B = tL/2**. A'dan x uzaklıkta iç tork T(x) = tL/2 − tx; uçlarda en büyük |T| = **tL/2**, ortada sıfır. Uygunluk kontrolü: ∫₀ᴸ T(x)dx/(GJ) = (1/(GJ))[tLx/2 − tx²/2]₀ᴸ = 0 ✓ (iki uç arasında göreli dönme sıfır). Puanlama: simetri ve denge 3, T(x) 2, uygunluk kontrolü 2. {{neden: Simetriden eşit mesnet torklarının toplamını yayılı torka eşitle ¦ Toplam yayılı torku iki mesnete eşit böl ¦ Kesim yaparak mesnet torkundan x boyundaki yayılı torku çıkar ¦ T(x) ifadesini uçlarda ve ortada değerlendir}}
> Simetri, hiperstatik problemlerde uygunluk denklemi yerine kullanılabilir.
