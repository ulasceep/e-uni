# 9. Hafta: Bernoulli Uygulamaları ve Enerji Denklemi

## kolay

? coktan
Büyük, açık bir tankın tabanındaki küçük bir delikten su atmosfere akıyor; su yüzeyi delikten 5 m yukarıdadır. Kayıpsız çıkış hızı yaklaşık kaç m/s'dir (g = 9,81 m/s²)?
- 4,95
- 7,00
* 9,90
- 49,05
- 98,1
> V = √(2gh) = √(98,1).

? coktan
Su taşıyan bir boruda Pitot tüpündeki su seviyesi piyezometre tüpündekinden 0,45 m yüksektir. Akış hızı yaklaşık kaç m/s'dir?
- 0,45
- 2,10
* 2,97
- 4,41
- 8,83
> V²/(2g) = 0,45 ⇒ V = √(2·9,81·0,45).

? coktan
Laminer, tam gelişmiş boru akışında kinetik enerji düzeltme katsayısı α kaçtır?
- 1,00
- 1,05
- 1,33
* 2,00
- 0,50
> Parabolik profil için α = 2.

? coktan
Bir pompa akışkana 6 kW yararlı güç veriyor ve milinden 8 kW güç çekiyor. Pompa verimi nedir?
- 0,60
* 0,75
- 1,33
- 0,48
- 0,80
> η = 6/8.

? coktan
Keskin kenarlı bir orifisin boşalma katsayısı (C_d) için tipik değer hangisidir?
- 0,98
- 1,00
* 0,61
- 0,25
- 1,50
> Jet daralması (vena contracta) nedeniyle C_d ≈ 0,6'dır.

? dy
Pitot tüpü akışa karşı yönlendirildiğinde ağzında durma basıncını ölçer.
= doğru
> Tüpün ağzında akışkan durur.

? dy
Orifis plakasının kalıcı basınç kaybı venturimetreninkinden küçüktür.
= yanlış
> Orifiste ani genişleme ve ayrılma nedeniyle kalıcı kayıp çok daha büyüktür.

? dy
Mekanik enerji denkleminde yük kaybı h_L her zaman pozitiftir.
= doğru
> Sürtünme mekanik enerjiyi geri dönüşümsüz olarak ısıya çevirir.

? klasik
Açık bir tankın tabanındaki küçük bir delik su yüzeyinin 1,8 m altındadır. Kayıpsız çıkış hızını bulunuz ve bu hızın serbest düşmeyle ilişkisini açıklayınız.
= Yüzey ile delik arasında Bernoulli (P₁ = P₂ = P_atm, V₁ ≈ 0): V = √(2gh) = √(2·9,81·1,8) ≈ 5,94 m/s. Bu, 1,8 m yükseklikten sürtünmesiz serbest düşen bir cismin kazanacağı hızla aynıdır; potansiyel enerji kinetik enerjiye dönüşür. Puanlama: Bernoulli 2, sonuç 2, yorum 2.
> Torricelli bağıntısı.

? klasik
Bir rüzgâr tünelinde Pitot-statik tüpe bağlı su manometresinde 3 cm seviye farkı okunuyor. Hava yoğunluğu 1,2 kg/m³ ise hava hızını bulunuz.
= ΔP = ρ_su g h = 1000·9,81·0,03 = 294,3 Pa (hava sütunu ihmal). V = √(2ΔP/ρ_hava) = √(2·294,3/1,2) ≈ 22,1 m/s. Puanlama: ΔP 3, V 3.
> Formülde akışkan (hava) yoğunluğu kullanılır.

? klasik
Bir pompa suyu 15 m yukarıdaki açık bir depoya 0,02 m³/s debiyle basıyor. Borulardaki toplam yük kaybı 2 m, pompa verimi %80'dir. Depo yüzeylerindeki hızları ihmal ederek pompanın mil gücünü bulunuz.
= h_p = Δz + h_L = 15 + 2 = 17 m. Ẇ_u = ρgV̇h_p = 9810·0,02·17 = 3335,4 W. Ẇ_mil = 3335,4/0,8 ≈ 4169 W ≈ 4,17 kW. Puanlama: h_p 2, yararlı güç 2, mil gücü 2.
> Mil gücü yararlı güçten büyüktür.

? klasik
Venturimetrenin çalışma ilkesini süreklilik ve Bernoulli denklemleriyle açıklayınız.
= Boru daralan boğaza girdiğinde kesit küçülür; süreklilik (V₁A₁ = V₂A₂) gereği hız artar. Bernoulli gereği hız artışı basınç düşüşüyle dengelenir. Giriş ve boğaz arasındaki basınç farkı ölçülerek V₂ = √(2ΔP/(ρ(1 − β⁴))) ve debi V̇ = C_d A₂V₂ bulunur. Genişleyen difüzör basıncın büyük kısmını geri kazandırır. Puanlama: süreklilik 2, Bernoulli 2, debi bağıntısı 2.
> β = d/D çap oranıdır.

? klasik
Bir hidroelektrik santralde net düşü 30 m, debi 1,5 m³/s, türbin verimi %85'tir. Türbinin mil gücünü bulunuz.
= Ẇ = η ρgV̇h = 0,85·9810·1,5·30 ≈ 375 233 W ≈ 375 kW. Puanlama: bağıntı 3, sonuç 3.
> Türbinde verim akışkan gücüyle çarpılır.

? klasik
Mekanik enerji denklemindeki yük kaybı h_L ve kinetik enerji düzeltme katsayısı α'yı tanımlayınız.
= h_L, iki kesit arasında viskoz sürtünme, vana, dirsek, ani kesit değişimi gibi nedenlerle mekanik enerjinin geri dönüşümsüz olarak iç enerjiye dönüşen kısmının yük cinsinden ifadesidir. α = (1/A)∫(u/V_ort)³dA; üniform olmayan hız profilinin taşıdığı gerçek kinetik enerjinin, ortalama hızla hesaplanana oranıdır. Laminerde 2, türbülanslıda yaklaşık 1,05'tir. Puanlama: h_L 3, α 3.
> α = 1 alınması çoğu türbülanslı akışta yeterlidir.

? klasik
Bir sifonun çıkışı kaynak tanktaki su yüzeyinin 2 m altındadır. Kayıpları ihmal ederek çıkış hızını bulunuz ve sifonun pompa olmadan nasıl çalıştığını açıklayınız.
= Yüzey ile çıkış arasında Bernoulli: V = √(2g·2) ≈ 6,26 m/s. Çıkışın serbest yüzeyden aşağıda olması akışkana potansiyel enerji farkı sağlar; boru dolu olduğu sürece tepe noktasında oluşan atmosfer altı basınç sıvıyı yukarı emer ve akış sürer. Puanlama: hız 3, açıklama 3.
> Tepe yüksekliği hızı değil, tepe basıncını etkiler.

## orta

? coktan
Çapı 8 cm olan su borusuna boğaz çapı 4 cm olan venturimetre takılmış; cıvalı diferansiyel manometrede 15 cm seviye farkı var. İdeal debi yaklaşık kaç L/s'dir?
- 6,1
* 7,9
- 9,9
- 31,6
- 4,0
> ΔP ≈ 18 541 Pa; V₂ = √(2ΔP/(ρ·0,9375)) ≈ 6,29 m/s; V̇ = π·0,02²·6,29 ≈ 7,90 L/s.

? coktan
Çapı 0,8 m olan bir tankta su 1,5 m yüksekliğindedir; tabanda 1,5 cm çaplı kayıpsız bir delik var. Tank yaklaşık kaç dakikada boşalır?
- 12,4
* 26,2
- 7,7
- 52,4
- 18,5
> t = (A_t/A_o)√(2/g)√h = 2844·0,4515·1,2247 ≈ 1573 s.

? coktan
Bir sifonun çıkışı serbest yüzeyin 2,5 m altında, tepesi 1 m üstündedir (P_atm = 101,3 kPa). Kayıplar ihmal edilirse tepedeki mutlak basınç yaklaşık kaç kPa'dır?
- 91,5
- 76,8
* 67,0
- 57,2
- 34,3
> P = 101,3 − 9,81·1 − 9,81·2,5 ≈ 67,0 kPa.

? coktan
Bir uçağın Pitot-statik tüpü 3 kPa dinamik basınç ölçüyor; hava yoğunluğu 0,9 kg/m³'tür. Uçağın hava hızı yaklaşık kaç m/s'dir?
- 57,7
- 70,7
* 81,6
- 115,5
- 66,7
> V = √(2·3000/0,9).

? coktan
Bir barajda kot farkı 80 m, debi 3 m³/s, cebri borudaki yük kaybı 6 m, türbin verimi %88'dir. Türbin mil gücü yaklaşık kaç MW'tır?
- 2,07
* 1,92
- 2,35
- 1,75
- 2,18
> Ẇ = 0,88·9810·3·74 ≈ 1,92 MW.

? dy
Bir tankın boşalma süresinin yarısında su seviyesi başlangıç seviyesinin yarısına iner.
= yanlış
> Süre √h ile orantılıdır; seviye yarıya inene kadar geçen süre toplam sürenin yaklaşık %29'udur.

? dy
Sifonun tepe noktası serbest yüzeyden ne kadar yükseğe çıkarılırsa tepe basıncı o kadar düşer.
= doğru
> P_tepe = P_atm − ρg z_t − ρV²/2.

? dy
Venturimetrede (1 − β⁴) terimi, boru kesitindeki yaklaşım hızını hesaba katar.
= doğru
> V₁ = β²V₂ ihmal edilmediğinde bu çarpan ortaya çıkar.

? klasik
Çapı 8 cm olan bir su borusuna boğaz çapı 4 cm olan venturimetre takılmıştır. Uçlara bağlı cıvalı diferansiyel manometrede seviye farkı 15 cm'dir. İdeal debiyi ve C_d = 0,98 için gerçek debiyi bulunuz.
= ΔP = (13 600 − 1000)·9,81·0,15 ≈ 18 541 Pa. β = 0,5 ⇒ 1 − β⁴ = 0,9375. V₂ = √(2·18 541/(1000·0,9375)) ≈ 6,29 m/s. V̇_ideal = π·0,02²·6,29 ≈ 7,90×10⁻³ m³/s; V̇ = 0,98·7,90 ≈ 7,75 L/s. Puanlama: ΔP 2, V₂ 2, debiler 2.
> Manometre okuması boru eğiminden bağımsızdır.

? klasik
Çapı 0,8 m olan bir tankta su 1,5 m yüksekliğindedir; tabandaki 1,5 cm çaplı delikten (kayıpsız) boşalıyor. Boşalma süresi bağıntısını kullanarak tamamen boşalma süresini ve seviyenin 1,5 m'den 0,75 m'ye inme süresini bulunuz.
= A_t/A_o = (0,8/0,015)² ≈ 2844. t = (A_t/A_o)√(2/g)(√h₁ − √h₂). Tam boşalma: 2844·0,4515·1,2247 ≈ 1573 s ≈ 26,2 dk. 1,5 → 0,75 m: 2844·0,4515·(1,2247 − 0,8660) ≈ 461 s ≈ 7,7 dk. Puanlama: bağıntı 2, iki süre 2+2.
> İlk yarı hacim çok daha hızlı boşalır.

? klasik
Bir sifonun çıkışı kaynak tanktaki serbest yüzeyin 2,5 m altında, tepe noktası serbest yüzeyin 1 m üstündedir. Kayıpları ihmal ederek çıkış hızını ve tepedeki mutlak basıncı bulunuz (P_atm = 101,3 kPa, su).
= V = √(2·9,81·2,5) ≈ 7,00 m/s; V²/2 = 24,5 J/kg. Tepe: P = P_atm − ρg z_t − ρV²/2 = 101,3 − 9,81 − 24,5 ≈ 67,0 kPa (mutlak). Puanlama: hız 3, basınç 3.
> Tepedeki hız borunun çapı sabitse çıkıştaki hızla aynıdır.

? klasik
Bir pompanın emme ağzında basınç −20 kPa (gösterge), boru çapı 10 cm; basma ağzında basınç 300 kPa (gösterge), boru çapı 6 cm'dir. Basma ağzı emme ağzından 0,5 m yüksektedir; debi 0,02 m³/s'dir. Pompanın yararlı yükünü, yararlı gücünü ve %80 verimle mil gücünü bulunuz.
= V₁ = 0,02/(π·0,05²) ≈ 2,55 m/s; V₂ = 0,02/(π·0,03²) ≈ 7,07 m/s. h_p = (P₂ − P₁)/(ρg) + (V₂² − V₁²)/(2g) + Δz = 320 000/9810 + (50,04 − 6,48)/19,62 + 0,5 ≈ 32,62 + 2,22 + 0,5 ≈ 35,3 m. Ẇ_u = 9810·0,02·35,34 ≈ 6,93 kW; Ẇ_mil ≈ 8,67 kW. Puanlama: hızlar 1, h_p 3, güçler 2.
> Pompa içi kayıplar verime dahildir.

? klasik
Kinetik enerji düzeltme katsayısının fiziksel anlamını açıklayınız. 1 m/s ortalama hızla laminer akan suyun çıkış kesitindeki kinetik enerji yükünü α = 1 ve gerçek α ile hesaplayıp karşılaştırınız.
= Hız profili üniform değilse, kinetik enerji akısı hızın küpüyle orantılı olduğundan ortalama hızla hesaplanan değerden büyüktür; α bu farkı düzeltir. Laminerde α = 2: αV²/(2g) = 2·1/19,62 ≈ 0,102 m; α = 1 ile 0,051 m. Gerçek değer iki katıdır; α = 1 almak %50 hata verir. Puanlama: açıklama 3, hesaplar 3.
> Türbülanslı akışta hata yalnızca birkaç yüzdedir.

? klasik
Bir uçağın Pitot-statik sistemi 3 kPa dinamik basınç ölçüyor. Uçuş irtifasında hava yoğunluğu 0,9 kg/m³ ise gerçek hava hızını bulunuz. Gösterge, deniz seviyesi yoğunluğuna (1,225 kg/m³) göre kalibre edilmişse ne okur?
= Gerçek: V = √(2·3000/0,9) ≈ 81,6 m/s. Gösterge: V_g = √(2·3000/1,225) ≈ 70,0 m/s. Gösterge hızı (eşdeğer hava hızı) irtifada gerçek hızdan küçüktür. Puanlama: gerçek hız 3, gösterge hızı 2, yorum 1.
> Pilotlar bu nedenle gösterge hızı ile gerçek hız arasında düzeltme yapar.

? klasik
Bir barajda su yüzeyi ile kuyruk suyu arasındaki kot farkı 50 m, debi 2 m³/s, cebri borudaki yük kaybı 5 m'dir. Türbin verimi %90, jeneratör verimi %95'tir. Türbin mil gücünü ve elektrik gücünü bulunuz.
= h_t = 50 − 5 = 45 m. Ẇ_mil = 0,90·9810·2·45 ≈ 794,6 kW. Ẇ_e = 0,95·794,6 ≈ 754,9 kW. Toplam verim (brüt düşüye göre) 754,9/(9810·2·50/1000) ≈ 0,77. Puanlama: net düşü 2, mil gücü 2, elektrik 1, toplam verim 1.
> Brüt düşüdeki güç 981 kW'tır.

## zor

? coktan
Kesit alanı çıkış ağzının yalnızca iki katı olan bir kaptan su boşalıyor (A_o/A_t = 0,5); su yüksekliği 2 m'dir. Kayıpsız çıkış hızı yaklaşık kaç m/s'dir?
- 6,26
* 7,23
- 8,86
- 12,53
- 5,42
> Süreklilik ve Bernoulli: V₂ = √(2gh/(1 − (A₂/A₁)²)) = √(39,24/0,75).

? coktan
Bir sifonun çıkışı serbest yüzeyin 4 m altındadır. P_atm = 101,325 kPa, P_v = 2,34 kPa ise kayıpsız durumda tepe noktası serbest yüzeyden en fazla kaç m yukarıda olabilir?
- 10,09
- 7,09
* 6,09
- 4,00
- 14,09
> z_t = (P_atm − P_v)/(ρg) − V²/(2g) = 10,09 − 4.

? coktan
Düşey duvarlı, açık bir tankın yan duvarında su yüzeyinin 2 m altında küçük bir delik var; delik yerden 3 m yüksektedir. Jet yere delikten yatayda yaklaşık kaç m uzakta düşer?
- 2,45
* 4,90
- 6,00
- 3,46
- 9,80
> V = √(2gh), t = √(2y/g) ⇒ x = 2√(hy) = 2√6.

? coktan
Verimi %90 olan bir elektrik motoru, verimi %75 olan bir pompayı çalıştırıyor; motor şebekeden 20 kW çekiyor. Debi 0,05 m³/s ise pompanın suya verdiği yük yaklaşık kaç m'dir?
- 30,6
* 27,5
- 36,7
- 40,8
- 22,9
> Ẇ_u = 20·0,9·0,75 = 13,5 kW; h = 13 500/(9810·0,05) ≈ 27,5 m.

? coktan
Kayıplı bir sifonda çıkış serbest yüzeyin 4 m altında, toplam yük kaybı 1 m'dir ve kaybın 0,5 m'si tepe noktasından önce oluşmaktadır. Tepe noktası serbest yüzeyin 2 m üstündeyse tepedeki mutlak basınç yaklaşık kaç kPa'dır (P_atm = 101,325 kPa)?
- 52,3
* 47,4
- 42,4
- 62,1
- 33,6
> V²/(2g) = 3 m; P_tepe/ρg = 10,33 − 2 − 3 − 0,5 ⇒ P ≈ 47,4 kPa.

? dy
Açık bir tankın yan duvarındaki deliklerden çıkan jetlerin yerden en uzağa ulaşanı, tank yüksekliğinin ortasındaki delikten çıkandır (tank yerde duruyor).
= doğru
> x = 2√(h(H − h)) en büyük değerini h = H/2'de alır ve x_max = H olur.

? dy
Eğik bir boruya takılmış venturimetrede, cıvalı diferansiyel manometrenin okuması aynı debi için boru yatay olduğundaki okumadan farklıdır.
= yanlış
> Manometre okuması piyezometrik yük farkını ölçer; kot farkının etkisi kendiliğinden düşer.

? dy
Bir tankın boşalma süresi, boşalma katsayısı C_d ile ters orantılıdır.
= doğru
> t = (A_t/(C_d A_o))√(2/g)(√h₁ − √h₂).

? klasik
Kesit alanı A_t olan açık bir tank, alanı A_o ve boşalma katsayısı C_d olan bir delikten boşalıyor. h₁'den h₂'ye inme süresinin t = (A_t/(C_d A_o))√(2/g)(√h₁ − √h₂) olduğunu türetiniz. Çapı 1,2 m olan tankta su 3 m yüksekliğindedir; 3 cm çaplı delik için C_d = 0,6 ise boşalma süresini bulunuz.
= Kütle korunumu: −A_t dh/dt = C_d A_o√(2gh). Ayırma: −dh/√h = (C_d A_o/A_t)√(2g) dt. İntegral: 2(√h₁ − √h₂) = (C_d A_o/A_t)√(2g) t ⇒ t = (A_t/(C_d A_o))·√(2/g)(√h₁ − √h₂). Sayısal: A_t/A_o = (1,2/0,03)² = 1600; t = (1600/0,6)·0,4515·√3 ≈ 2085 s ≈ 34,8 dk. Puanlama: türetme 3, sayısal 3.
> Yarı-daimi kabul: her an Torricelli geçerli sayılır.

? klasik
Laminer boru akışında u = U_max(1 − r²/R²) profili için kinetik enerji düzeltme katsayısının α = 2 olduğunu gösteriniz.
= V_ort = U_max/2 ⇒ u/V_ort = 2(1 − r²/R²). α = (1/(πR²))∫₀ᴿ 8(1 − r²/R²)³ 2πr dr. η = r²/R² dönüşümüyle 2r dr = R² dη: α = 8∫₀¹(1 − η)³ dη = 8·(1/4) = 2. Puanlama: oran 2, integral kurulumu 2, sonuç 2.
> Türbülanslı akışta profil basık olduğundan α 1'e yakındır.

? klasik
Yerde duran, yüksekliği H olan açık bir tankın yan duvarında, su yüzeyinden h derinlikte küçük bir delik açılıyor. Jetin yere düştüğü yatay uzaklığı h ve H cinsinden bulunuz; en büyük uzaklığı veren h'yi belirleyiniz. H = 5 m, h = 2 m için uzaklığı hesaplayınız.
= Çıkış hızı yatay V = √(2gh). Delik yerden y = H − h yüksekte; düşüş süresi t = √(2y/g). x = Vt = 2√(h(H − h)). dx/dh = 0 ⇒ H − 2h = 0 ⇒ h = H/2, x_max = H. Sayısal: y = 3 m, x = 2√(2·3) ≈ 4,90 m. Puanlama: ifade 3, optimum 2, sayısal 1.
> Kayıplar ve vena contracta etkisi ihmal edilmiştir.

? klasik
Bir sifonun çıkışı serbest yüzeyin 4 m altında, tepe noktası 2 m üstündedir. Toplam yük kaybı 1 m'dir ve bunun 0,5 m'si tepe noktasından önce oluşur. Çıkış hızını ve tepedeki mutlak basıncı bulunuz (P_atm = 101,325 kPa, su). Kavitasyon riski var mıdır (P_v = 2,34 kPa)?
= Yüzey–çıkış enerji denklemi: 4 = V²/(2g) + 1 ⇒ V²/(2g) = 3 m, V ≈ 7,67 m/s. Yüzey–tepe: P_tepe/(ρg) = P_atm/(ρg) − 2 − 3 − 0,5 ⇒ P_tepe = 101,325 − 9,81·5,5 ≈ 47,4 kPa. P_tepe ≫ P_v, kavitasyon beklenmez. Puanlama: hız 2, tepe basıncı 3, yorum 1.
> Kayıp, tepe basıncını kayıpsız duruma göre düşürür.

? klasik
Bir pompa, atmosfere açık bir depodan aldığı suyu 25 m yukarıdaki atmosfere açık başka bir depoya basıyor. Boru hattındaki toplam yük kaybı debiye bağlı olarak h_L = 800V̇² (h_L metre, V̇ m³/s) ile veriliyor; debi 0,05 m³/s. Pompa verimi %72, motor verimi %92 ise pompanın yükünü, mil gücünü ve şebekeden çekilen elektrik gücünü bulunuz.
= h_L = 800·0,0025 = 2 m. h_p = 25 + 2 = 27 m. Ẇ_u = 9810·0,05·27 ≈ 13 244 W. Ẇ_mil = 13 244/0,72 ≈ 18 394 W ≈ 18,4 kW. Ẇ_e = 18 394/0,92 ≈ 19 993 W ≈ 20,0 kW. Puanlama: h_L ve h_p 2, mil gücü 2, elektrik 2.
> Verimler zincir hâlinde bölünür.

? klasik
Eğik bir boruya takılmış bir venturimetrenin giriş ve boğaz uçları cıvalı bir diferansiyel manometreye bağlıdır. Manometre okumasının (h) boru eğiminden bağımsız olarak (ρ_m − ρ)gh = (P₁ + ρgz₁) − (P₂ + ρgz₂) olduğunu gösteriniz ve bunun debi hesabındaki önemini belirtiniz.
= Manometre denklemi: P₁ + ρg(z₁ − z_a) − ρ_m g h − ρg(z_a + h − z₂) = P₂ (z_a: alt cıva yüzeyi). Düzenlenirse (P₁ + ρgz₁) − (P₂ + ρgz₂) = (ρ_m − ρ)gh. Bernoulli: (P₁ + ρgz₁) − (P₂ + ρgz₂) = (ρ/2)(V₂² − V₁²). Dolayısıyla V₂ = √(2(ρ_m − ρ)gh/(ρ(1 − β⁴))): debi bağıntısı eğimden bağımsızdır, aynı kalibrasyon her konumda kullanılabilir. Puanlama: manometre denklemi 3, Bernoulli ile birleştirme 2, yorum 1.
> Manometre piyezometrik basınç farkını ölçer.
