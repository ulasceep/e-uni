# 13. Hafta: Borularda Akış

## kolay

? coktan
Dairesel borularda mühendislik hesaplarında laminer akış için kabul edilen kritik Reynolds sayısı yaklaşık kaçtır?
- 1
- 500
* 2300
- 40 000
- 500 000
> Re ≲ 2300 laminer, Re ≳ 4000 türbülanslı kabul edilir.

? coktan
Tam gelişmiş laminer boru akışında Re = 1000 ise Darcy sürtünme katsayısı kaçtır?
- 0,016
* 0,064
- 0,032
- 0,64
- 0,0064
> f = 64/Re = 64/1000. {{neden: Laminer boru akışı sürtünme katsayısı bağıntısında Re değerini yaz}}

? coktan
Kenarı a olan kare kesitli bir kanalın hidrolik çapı nedir?
- a/2
* a
- 2a
- 4a
- a/4
> D_h = 4a²/(4a) = a. {{neden: Hidrolik çap tanımında kare kesit alanı ve ıslak çevreyi yaz}}

? coktan
Tam gelişmiş laminer boru akışında maksimum hızın ortalama hıza oranı kaçtır?
- 1
- 1,5
* 2
- 3
- 4
> Parabolik profilde u_maks = 2V.

? coktan
Bir borunun bir depoya boşaldığı çıkışta yerel kayıp katsayısı K kaçtır?
- 0
- 0,05
- 0,5
* 1,0
- 2,0
> Borudaki kinetik enerjinin tamamı depoda harcanır.

? dy
Tam pürüzlü türbülanslı bölgede Darcy sürtünme katsayısı Reynolds sayısından bağımsızdır.
= doğru
> Bu bölgede f yalnızca ε/D'ye bağlıdır.

? dy
Laminer boru akışında sürtünme katsayısı boru pürüzlülüğüne güçlü biçimde bağlıdır.
= yanlış
> Laminer akışta f = 64/Re'dir; pürüzlülükten bağımsızdır.

? dy
Depodan boruya keskin kenarlı bir girişte yerel kayıp katsayısı yaklaşık 0,5'tir.
= doğru
> Yuvarlatılmış girişte bu değer çok küçülür.

? klasik
Su (ν = 1×10⁻⁶ m²/s), iç çapı 3 cm olan bir borudan akıyor. Ortalama hız (a) 0,05 m/s ve (b) 0,5 m/s iken akış rejimini belirleyiniz.
= Re = VD/ν. (a) Re = 0,05·0,03/10⁻⁶ = 1500 < 2300 ⇒ laminer. (b) Re = 0,5·0,03/10⁻⁶ = 15 000 > 4000 ⇒ türbülanslı. Puanlama: her şık 3. {{neden: Kinematik viskozite cinsinden Reynolds sayısı tanımını yaz ¦ İlk hız için Reynolds sayısını bulup kritik değerle karşılaştır ¦  ¦ İkinci hız için Reynolds sayısını bulup türbülans sınırıyla karşılaştır ¦ }}
> Hız on kat artınca Re de on kat artar.

? klasik
Hidrodinamik giriş bölgesini ve tam gelişmiş akışı açıklayınız. Re = 1000 ve D = 1 cm olan laminer akış için giriş uzunluğunu tahmin ediniz.
= Girişte düzgün olan hız profili, duvarda kaymama koşuluyla oluşan sınır tabakası kalınlaştıkça değişir; sınır tabakaları merkezde birleşince profil x ile değişmez, buradan sonrası tam gelişmiş akıştır. L_h ≈ 0,05 Re D = 0,05·1000·0,01 = 0,5 m. Puanlama: açıklama 3, hesap 3. {{neden: Laminer akış hidrodinamik giriş uzunluğu bağıntısında verilenleri yerine koy}}
> Türbülanslı akışta giriş uzunluğu çok daha kısadır (yaklaşık 10D).

? klasik
Çapı 0,1 m, uzunluğu 50 m olan borudan su 2 m/s ortalama hızla akıyor; f = 0,02'dir. Sürtünme kayıp yükünü ve basınç kaybını hesaplayınız.
= h_L = f(L/D)V²/(2g) = 0,02·500·4/19,62 ≈ 2,04 m. ΔP = ρg h_L = f(L/D)ρV²/2 = 0,02·500·1000·2 = 20 000 Pa = 20 kPa. Puanlama: h_L 3, ΔP 3. {{neden: Darcy-Weisbach bağıntısıyla sürtünme kayıp yükünü ve basınç kaybını bul}}
> Darcy–Weisbach denklemi doğrudan uygulanır.

? klasik
0,2 m × 0,1 m kesitli dikdörtgen bir hava kanalının hidrolik çapını hesaplayınız ve hidrolik çapın neden kullanıldığını açıklayınız.
= D_h = 4A/P = 4·0,02/0,6 ≈ 0,133 m. Dairesel olmayan kesitlerde Re ve Darcy–Weisbach bağıntılarının dairesel boru sonuçlarıyla kullanılabilmesi için eşdeğer bir uzunluk ölçeği gerekir; D_h dairesel boruda D'ye eşittir. Puanlama: hesap 3, açıklama 3.
> Laminer akışta dairesel olmayan kesitlerde f·Re değeri 64'ten farklıdır.

? klasik
Bir tesisattaki yerel kayıp katsayılarının toplamı 2,5'tir ve borudaki ortalama hız 3 m/s'dir. Toplam yerel kayıp yükünü bulunuz.
= h_L,yerel = ΣK V²/(2g) = 2,5·9/19,62 ≈ 1,15 m. Puanlama: bağıntı 3, sonuç 3. {{neden: Toplam yerel kayıp katsayısını hız yüküyle çarparak yerel kaybı bul}}
> Yerel kayıplar hızın karesiyle orantılıdır.

? klasik
Laminer ve türbülanslı boru akışlarının hız profillerini, duvar kayma gerilmelerini ve karışma özelliklerini karşılaştırınız.
= Laminer: parabolik profil, u_maks = 2V; momentum yalnızca moleküler viskoziteyle taşınır; karışma zayıftır; duvar kayma gerilmesi görece düşüktür. Türbülanslı: daha basık (dolgun) profil, merkezde hız ortalamaya yakın, duvara yakın bölgede çok dik hız gradyanı; çalkantılar momentumu etkin taşır, karışma kuvvetlidir; duvar kayma gerilmesi ve kayıplar daha büyüktür. Puanlama: profil 2, kayma gerilmesi 2, karışma 2.
> Türbülanslı akışta duvara çok yakın ince bir viskoz alt tabaka bulunur.

? klasik
Bir pompa suyu 0,01 m³/s debiyle basıyor ve akışkana 25 m yük kazandırıyor. Akışkana verilen gücü ve pompa verimi yüzde 80 ise mil gücünü bulunuz.
= Ẇ = ρgV̇h = 1000·9,81·0,01·25 = 2452,5 W ≈ 2,45 kW. Ẇ_mil = 2452,5/0,8 ≈ 3066 W ≈ 3,07 kW. Puanlama: akışkan gücü 3, mil gücü 3. {{neden: Özgül ağırlık, debi ve pompa yükünü çarparak akışkan gücünü bul ¦ Akışkan gücünü pompa verimine bölerek mil gücünü bul}}
> Verim farkı yatak sürtünmesi ve iç kayıplardan kaynaklanır.

## orta

? coktan
Yoğunluğu 850 kg/m³, viskozitesi 0,05 Pa·s olan yağ, çapı 1 cm, uzunluğu 5 m olan yatay borudan 1 m/s ortalama hızla akıyor. Basınç düşüşü kaç kPa'dır?
- 20
- 40
* 80
- 160
- 320
> Re = 170 (laminer); ΔP = 32μLV/D² = 32·0,05·5·1/10⁻⁴ = 80 000 Pa. {{neden: Reynolds sayısını bularak akışın laminer olduğunu doğrula ¦ Hagen-Poiseuille basınç düşüşü bağıntısında verilenleri yerine koy}}

? coktan
Laminer boru akışında basınç farkı, uzunluk ve viskozite sabit tutulup boru çapı iki katına çıkarılırsa debi kaç katına çıkar?
- 2
- 4
- 8
* 16
- 32
> V̇ = πD⁴ΔP/(128μL). {{neden: Hagen-Poiseuille debi bağıntısında debi çapın dördüncü kuvvetiyle orantılıdır}}

? coktan
Laminer boru akışında debi sabit tutulup boru çapı yarıya indirilirse basınç düşüşü kaç katına çıkar?
- 2
- 4
- 8
* 16
- 32
> ΔP = 128μLV̇/(πD⁴). {{neden: Sabit debide basınç düşüşü çapın dördüncü kuvvetiyle ters orantılıdır}}

? coktan
Tam pürüzlü türbülanslı bölgede çalışan bir boruda ortalama hız iki katına çıkarılırsa sürtünme kayıp yükü kaç katına çıkar?
- 1
- 2
- 2,83
* 4
- 8
> f sabit olduğundan h_L ∝ V².

? coktan
Paralel bağlı iki borunun uzunlukları ve sürtünme katsayıları eşit, çapları D₁ = 2D₂'dir. V̇₁/V̇₂ oranı yaklaşık kaçtır?
- 2
- 4
* 5,66
- 8
- 32
> Eşit kayıp koşulundan V̇ ∝ D^2,5.

? dy
Paralel bağlı borularda her koldaki kayıp yükü aynıdır.
= doğru
> Kollar aynı iki düğüm noktasını bağlar.

? dy
Seri bağlı borularda toplam debi, her borudaki debilerin toplamıdır.
= yanlış
> Seride her borudan aynı debi geçer; toplanan büyüklük kayıp yüküdür.

? dy
Moody diyagramında, verilen bir ε/D için Reynolds sayısı çok büyüdükçe sürtünme katsayısı eğrisi yataylaşır.
= doğru
> Bu, tam pürüzlü bölgedir.

? klasik
Gliserin (ρ = 1260 kg/m³, μ = 1,5 Pa·s), çapı 3 cm, uzunluğu 8 m olan yatay borudan 0,6 m/s ortalama hızla akıyor. Akış rejimini, sürtünme katsayısını, basınç düşüşünü ve akışı sürdürmek için gereken gücü bulunuz.
= Re = ρVD/μ = 1260·0,6·0,03/1,5 ≈ 15,1 ⇒ laminer. f = 64/Re ≈ 4,23. ΔP = 32μLV/D² = 32·1,5·8·0,6/0,0009 = 256 000 Pa = 256 kPa. V̇ = (π·0,03²/4)·0,6 ≈ 4,24×10⁻⁴ m³/s; Ẇ = V̇ΔP ≈ 109 W. Puanlama: Re 1, f 1, ΔP 2, güç 2. {{neden: Verilen değerlerle boru akışı Reynolds sayısını bul ¦ Reynolds sayısı kritik değerden küçük olduğundan laminer akışa karar ver ¦ Laminer sürtünme katsayısı bağıntısından f değerini bul ¦ Hagen-Poiseuille bağıntısından basınç düşüşünü bul ¦ Kesit alanı ile ortalama hızı çarparak hacimsel debiyi bul ¦ Debi ile basınç düşüşünü çarparak gerekli gücü bul}}
> Çok viskoz sıvılarda laminer akış yaygındır.

? klasik
Su, çapı 0,15 m, uzunluğu 200 m olan dökme demir borudan (ε = 0,26 mm) 1,5 m/s hızla akıyor. Sürtünme katsayısını Haaland bağıntısıyla bulunuz ve kayıp yükünü hesaplayınız (ν = 1×10⁻⁶ m²/s).
= Re = 1,5·0,15/10⁻⁶ = 225 000; ε/D ≈ 0,00173. Haaland: 1/√f = −1,8 log₁₀[(0,00173/3,7)^1,11 + 6,9/225 000] ⇒ f ≈ 0,0234 (Colebrook ile de ≈ 0,0234). h_L = 0,0234·(200/0,15)·(1,5²/19,62) ≈ 3,58 m. Puanlama: Re ve ε/D 2, f 2, h_L 2. {{neden: Reynolds sayısını hız, çap ve kinematik viskoziteyle bul ¦ Bağıl pürüzlülüğü pürüzlülük yüksekliğini çapa bölerek bul ¦ Bağıl pürüzlülük ve Re değerlerini Haaland bağıntısına yerleştir ¦ Sürtünme katsayısı f değerini denklemden çek ¦ Darcy–Weisbach bağıntısıyla sürtünme kayıp yükünü bul}}
> Haaland bağıntısı yineleme gerektirmez.

? klasik
Açık bir depodaki su yüzeyi, depodan çıkan ve ucu atmosfere açık yatay bir borunun çıkışından 5 m yüksektedir. Boru çapı 3 cm, uzunluğu 10 m, f = 0,02, giriş keskin kenarlı (K = 0,5)'dır. Çıkış hızını ve debiyi bulunuz; kayıpsız durumla karşılaştırınız.
= Enerji denklemi: 5 = (1 + 0,5 + fL/D)V²/(2g), fL/D = 0,02·10/0,03 ≈ 6,67. V = √(2·9,81·5/8,17) ≈ 3,47 m/s. V̇ = (π·0,03²/4)·3,47 ≈ 2,45×10⁻³ m³/s ≈ 2,45 L/s. Kayıpsız: V = √(2g·5) ≈ 9,90 m/s; kayıplar hızı yaklaşık üçte bire düşürmüştür. Puanlama: denklem 2, hız 2, debi 1, karşılaştırma 1. {{neden: Depo yüzeyiyle çıkış arasında giriş ve sürtünme kayıplı enerji dengesi kur ¦ Sürtünme terimini enerji denklemine koyup çıkış hızı V'yi çek ¦ Hacimsel debiyi boru kesit alanıyla çıkış hızını çarparak bul}}
> Serbest jet çıkışında kinetik enerji terimi (katsayı 1) hesaba girer.

? klasik
Tam gelişmiş laminer boru akışında duvar kayma gerilmesinin τ_w = 8μV/D olduğunu kullanarak f = 64/Re bağıntısını elde ediniz.
= Uzunluğu L olan akışkan silindirinde kuvvet dengesi: ΔP·πD²/4 = τ_w·πDL ⇒ ΔP = 4τ_w L/D. τ_w = 8μV/D yazılırsa ΔP = 32μLV/D². Darcy–Weisbach: ΔP = f(L/D)ρV²/2. Eşitlenirse f = 64μ/(ρVD) = 64/Re. Puanlama: kuvvet dengesi 2, ΔP 2, eşitleme 2. {{neden: Basınç kuvvetini duvar kayma kuvvetine eşitle ¦ Ortak çarpanları sadeleştirip basınç düşüşü ΔP'yi yalnız bırak ¦  ¦ Sürtünme kaynaklı basınç düşüşünü Darcy–Weisbach bağıntısıyla yaz ¦ İki ΔP ifadesini eşitleyip f'yi çek, Reynolds tanımını uygula}}
> Genel olarak f = 8τ_w/(ρV²) ilişkisi her rejimde geçerlidir.

? klasik
Laminer boru akışında hız profili u(r) = 2V(1 − r²/R²)'dir. (a) r = R/2'deki hızı V cinsinden bulunuz. (b) Yerel hızın ortalama hıza eşit olduğu radyal konumu bulunuz.
= (a) u = 2V(1 − 1/4) = 1,5V. (b) 2V(1 − r²/R²) = V ⇒ r²/R² = 1/2 ⇒ r = R/√2 ≈ 0,707R. Puanlama: (a) 3, (b) 3. {{neden: Verilen radyal konumu hız profili bağıntısında yerine koy ¦ Yerel hız ifadesini ortalama hız V'ye eşitle ¦ İki tarafı V'ye bölüp r²/R² oranını yalnız bırak ¦ İki tarafın karekökünü alıp radyal konum r'yi çek}}
> Pitot tüpüyle ortalama hız ölçümünde bu konum önemlidir.

? klasik
İki boru seri bağlıdır: 1. boru D = 0,1 m, L = 50 m; 2. boru D = 0,05 m, L = 30 m. Su debisi 0,01 m³/s ve her iki boruda f = 0,02'dir. Toplam sürtünme kaybını bulunuz (yerel kayıpları ihmal ediniz).
= V₁ = 0,01/(π·0,1²/4) ≈ 1,27 m/s; h_L1 = 0,02·500·1,27²/19,62 ≈ 0,83 m. V₂ ≈ 5,09 m/s; h_L2 = 0,02·600·5,09²/19,62 ≈ 15,86 m. Toplam ≈ 16,7 m. Puanlama: hızlar 2, kayıplar 3, toplam 1. {{neden: İlk borudaki hızı debiyi kesit alanına bölerek bul ¦ İlk boruda Darcy–Weisbach kaybını ve ikinci boru hızını bul ¦ İkinci boru kaybını bul, seri bağlantıda kayıpları topla}}
> Küçük çaplı boru, kısa olmasına rağmen kaybın büyük kısmını oluşturur.

? klasik
İç çapı 6 cm olan bir boru, iç çapı 10 cm olan bir borunun içine eş eksenli yerleştirilmiştir. Halka bölgeden hava (ν = 1,5×10⁻⁵ m²/s) 3 m/s ortalama hızla akmaktadır. Hidrolik çapı ve Reynolds sayısını bulunuz, rejimi belirtiniz.
= D_h = 4A/P = 4·(π/4)(D_d² − D_i²)/[π(D_d + D_i)] = D_d − D_i = 0,04 m. Re = VD_h/ν = 3·0,04/1,5×10⁻⁵ = 8000 ⇒ türbülanslı. Puanlama: D_h türetme 3, Re ve rejim 3. {{neden: Halka kesitte hidrolik çapı sadeleştir, ardından Reynolds sayısını bul ¦ Reynolds sayısı boru akışı kritik sınırını aştığından akış türbülanslıdır}}
> Isı değiştiricilerinde halka akışı yaygındır.

## zor

? coktan
Uzunlukları 100 m, çapları 0,08 m ve 0,04 m olan iki boru paralel bağlıdır ve toplam su debisi 0,03 m³/s'dir. Her iki boruda f = 0,02 ise büyük borudan geçen debi yaklaşık kaç m³/s'dir?
- 0,015
- 0,020
- 0,024
* 0,0255
- 0,0285
> V̇₁/V̇₂ = 2^2,5 ≈ 5,66 ⇒ V̇₁ = 0,03·5,66/6,66. {{neden: Paralel kollarda kayıp yükleri eşit olduğundan debi oranını çap oranından bul ¦ Toplam debiyi kolların debi oranına göre paylaştır}}

? coktan
Re = 10⁵ ve ε/D = 0,001 için Colebrook denkleminden elde edilen Darcy sürtünme katsayısı yaklaşık kaçtır?
- 0,0064
- 0,0180
* 0,0222
- 0,0300
- 0,0450
> Yineleme ile f ≈ 0,0222 bulunur.

? coktan
Laminer boru akışında basınç farkı ve viskozite sabitken hem boru uzunluğu hem boru çapı iki katına çıkarılırsa debi kaç katına çıkar?
- 2
- 4
* 8
- 16
- 32
> V̇ ∝ D⁴/L = 16/2. {{neden: Hagen–Poiseuille bağıntısına göre debi çapın dördüncü kuvvetiyle doğru, uzunlukla ters orantılıdır}}

? coktan
Pürüzsüz borularda Blasius bağıntısı (f = 0,316 Re^(−1/4)) geçerliyse, debi iki katına çıkarıldığında kayıp yükü kaç katına çıkar?
- 2
- 2,83
* 3,36
- 4
- 6,73
> h_L ∝ fV² ∝ V^1,75 ⇒ 2^1,75 ≈ 3,36. {{neden: Darcy–Weisbach bağıntısında Blasius sürtünme katsayısını hız cinsinden yerine koy ¦ Debi iki katına çıkınca hız da iki katına çıkar, orantıyı uygula}}

? coktan
Pompa eğrisi h_p = 40 − 1000V̇², sistem eğrisi h_s = 10 + 2000V̇² (h metre, V̇ m³/s) ise çalışma noktasındaki debi ve yük nedir?
- 0,05 m³/s, 15 m
- 0,10 m³/s, 20 m
* 0,10 m³/s, 30 m
- 0,20 m³/s, 30 m
- 0,14 m³/s, 20 m
> 40 − 1000V̇² = 10 + 2000V̇² ⇒ V̇² = 0,01. {{neden: Çalışma noktası için pompa eğrisini sistem eğrisine eşitle ¦ Benzer terimleri toplayıp V̇² değerini yalnız bırak}}

? dy
Bir vananın kısılması sistem eğrisini dikleştirir ve çalışma noktasını daha düşük debiye kaydırır.
= doğru
> Vana kısılınca ΣK ve dolayısıyla c büyür.

? dy
Tam pürüzlü türbülanslı akışta kayıp yükü hızın karesiyle orantılıdır.
= doğru
> f sabit olduğundan h_L ∝ V².

? dy
Laminer boru akışının giriş bölgesinde duvar kayma gerilmesi, tam gelişmiş bölgedekinden küçüktür.
= yanlış
> Girişte sınır tabakası ince, hız gradyanı büyüktür; kayma gerilmesi daha yüksektir.

? klasik
Su, alt depodan 15 m yukarıdaki üst depoya, çapı 8 cm, uzunluğu 150 m olan ticari çelik boruyla (ε = 0,046 mm) 0,015 m³/s debiyle basılacaktır. Yerel kayıp katsayılarının toplamı 4'tür. Gerekli pompa yükünü ve pompa verimi yüzde 70 ise mil gücünü bulunuz (ν = 1×10⁻⁶ m²/s).
= V = 0,015/(π·0,08²/4) ≈ 2,98 m/s; Re ≈ 238 700; ε/D = 0,000575. Colebrook: f ≈ 0,0189. h_L = (0,0189·150/0,08 + 4)·2,98²/19,62 ≈ (35,5 + 4)·0,454 ≈ 17,9 m. h_p = 15 + 17,9 ≈ 32,9 m. Ẇ = 1000·9,81·0,015·32,9 ≈ 4,84 kW; Ẇ_mil ≈ 4,84/0,7 ≈ 6,92 kW. Puanlama: V ve Re 1, f 2, h_L 1, h_p 1, güç 1. {{neden: Ortalama hızı debiyi boru kesit alanına bölerek bul ¦ Reynolds sayısını hız, çap ve kinematik viskoziteden bul ¦ Bağıl pürüzlülüğü pürüzlülük yüksekliğini çapa bölerek bul ¦ Re ve bağıl pürüzlülükle Colebrook denkleminden f değerini bul ¦ Toplam kaybı, gerekli pompa yükünü ve hidrolik gücü sırayla bul ¦ Mil gücünü bulmak için hidrolik gücü pompa verimine böl}}
> Pompa seçimi bu yük ve debiye göre üretici eğrilerinden yapılır.

? klasik
Bir önceki tesisatta sistem eğrisi h_s = 15 + 79 640V̇² olarak yazılabilir (f sabit kabul ediliyor). Tesisata yük eğrisi h_p = 50 − 8000V̇² olan bir pompa bağlanırsa çalışma noktasını bulunuz ve istenen 0,015 m³/s debinin sağlanıp sağlanmadığını yorumlayınız.
= 50 − 8000V̇² = 15 + 79 640V̇² ⇒ V̇² = 35/87 640 ⇒ V̇ ≈ 0,0200 m³/s; h ≈ 50 − 8000·0,0004 ≈ 46,8 m. Debi istenenden büyüktür; pompa yeterlidir, hatta fazladır. Debiyi 0,015 m³/s'e indirmek için vana kısılabilir (enerji kaybı) ya da devir düşürülebilir. f'nin debiyle hafif değişmesi sonucu biraz etkiler. Puanlama: denklem 2, çalışma noktası 2, yorum 2. {{neden: Çalışma noktası için pompa yükünü sistem yüküne eşitle ¦ Terimleri düzenleyip V̇² ifadesini yalnız bırak ¦ Karekök alarak çalışma noktasındaki debiyi bul}}
> Çalışma noktası iki eğrinin kesişimidir.

? klasik
Toplam 0,05 m³/s su debisi iki paralel kola ayrılmaktadır: 1. kol D = 0,1 m, L = 200 m; 2. kol D = 0,08 m, L = 150 m. Her iki kolda f = 0,02 alarak debi dağılımını ve kayıp yükünü bulunuz (yerel kayıpları ihmal ediniz).
= h_L = f(L/D)·8V̇²/(π²gD⁴) her kolda eşit ⇒ V̇ ∝ √(D⁵/L). k₁ = √(0,1⁵/200) ≈ 2,236×10⁻⁴, k₂ = √(0,08⁵/150) ≈ 1,478×10⁻⁴. V̇₁ = 0,05·k₁/(k₁ + k₂) ≈ 0,0301 m³/s, V̇₂ ≈ 0,0199 m³/s. V₁ ≈ 3,83 m/s; h_L = 0,02·2000·3,83²/19,62 ≈ 29,9 m (2. kol ile aynı). Puanlama: oran 2, debiler 2, kayıp 2. {{neden: Darcy–Weisbach kaybını debi cinsinden yaz, paralel kollarda eşitle ¦ Sabit çarpanları atıp debinin çap ve uzunlukla orantısını çıkar ¦ Her kolun geometrik akış katsayısını boyutlarından bul ¦ Toplam debiyi kolların k katsayılarıyla orantılı dağıt ¦ Birinci koldaki hızı debiyi kesit alanına bölerek bul ¦ Birinci kolda Darcy–Weisbach bağıntısıyla kayıp yükünü bul}}
> Kayıplar eşitlendiğinde iki kolda da aynı değer elde edilmelidir.

? klasik
0,02 m³/s su, 300 m uzunluğundaki bir borudan en fazla 10 m kayıp yüküyle taşınacaktır. f = 0,02 kabul ederek gerekli boru çapını bulunuz; Reynolds sayısını hesaplayarak bu kabulün nasıl denetleneceğini açıklayınız.
= h_L = f(L/D)V²/(2g), V = 4V̇/(πD²) ⇒ D⁵ = 8fLV̇²/(π²g h_L) = 8·0,02·300·0,0004/(π²·9,81·10) ⇒ D ≈ 0,115 m. V ≈ 1,94 m/s; Re ≈ 222 000. Denetim: bu Re ve seçilecek borunun ε/D değeriyle Colebrook'tan f hesaplanır; 0,02'den farklıysa yeni f ile D yeniden bulunur. Sonra bir üst standart çap seçilir. Puanlama: bağıntı 2, D 2, denetim 2. {{neden: Darcy–Weisbach kayıp yüküyle süreklilikten gelen hız bağıntısını yaz ¦ Hızı kayıp yükü denklemine koyup D⁵ ifadesini çek ¦ Beşinci dereceden kök alıp çapı, ardından ortalama hızı bul ¦ Bulunan hız ve çapla denetim için Reynolds sayısını belirle}}
> Çap bulma problemleri yinelemelidir.

? klasik
Ticari çelik boruda (ε = 0,045 mm, D = 0,1 m, L = 100 m) izin verilen kayıp yükü 5 m'dir. Colebrook denklemiyle yineleyerek suyun debisini bulunuz (ν = 1×10⁻⁶ m²/s).
= V = √(2gh_L D/(fL)). f = 0,02 ⇒ V ≈ 2,21 m/s, Re ≈ 221 000, f ≈ 0,0184. f = 0,0184 ⇒ V ≈ 2,31 m/s, Re ≈ 231 000, f ≈ 0,0183. Yakınsama: V ≈ 2,31 m/s, V̇ = (π·0,1²/4)·2,31 ≈ 0,0182 m³/s. Puanlama: kurulum 2, yineleme 3, sonuç 1. {{neden: Darcy–Weisbach bağıntısından ortalama hız V'yi çek ¦ Yinelemeye başlamak için ilk sürtünme katsayısı tahmini seç ¦ Tahmini f ile hızı, Re'yi ve Colebrook'tan yeni f'yi bul ¦ Güncellenen sürtünme katsayısıyla ikinci yineleme adımına geç ¦ Yeni f ile hızı, Re'yi ve Colebrook değerini güncelle ¦ f yakınsadığı için son hızı kesit alanıyla çarpıp debiyi bul}}
> Debi bulma problemlerinde Re başta bilinmez.

? klasik
Yatay bir boruda tam gelişmiş laminer akış için kuvvet dengesinden başlayarak hız profilini ve Hagen–Poiseuille bağıntısını türetiniz.
= Yarıçapı r, uzunluğu L olan akışkan silindirinde: ΔP·πr² = τ·2πrL ⇒ τ = (ΔP/L)(r/2). τ = −μ du/dr ⇒ du/dr = −(ΔP/(2μL))r ⇒ u = (ΔP/(4μL))(R² − r²) (u(R) = 0). V̇ = ∫₀^R u·2πr dr = πR⁴ΔP/(8μL) = πD⁴ΔP/(128μL). V = V̇/(πR²) = R²ΔP/(8μL) ⇒ u_maks = 2V. Puanlama: kuvvet dengesi 2, profil 2, debi 2. {{neden: Akışkan silindirinde basınç kuvvetini yan yüzey kayma kuvvetine eşitle ¦ Ortak çarpanları sadeleştirip kayma gerilmesi τ'yu yalnız bırak ¦ Newton viskozite yasasını radyal hız gradyanıyla yaz ¦ İki τ ifadesini eşitleyip hız türevini yalnız bırak ¦ r'ye göre integral al, duvarda kaymama koşuluyla sabiti bul ¦ Hız profilini halka kesit üzerinden integre ederek debiyi bul ¦ Ortalama hızı bulmak için debiyi boru kesit alanına böl ¦ Merkezdeki en büyük hızı ortalama hızla karşılaştır}}
> Sonuç Navier–Stokes denkleminin tam çözümüyle aynıdır.
