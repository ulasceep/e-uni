# 4. Hafta: Batık Düzlem Yüzeylere Etkiyen Hidrostatik Kuvvetler

## kolay

? coktan
Genişliği 1 m olan düşey bir duvarın arkasında 4 m derinliğinde su vardır (ρ = 1000 kg/m³, g = 9,81 m/s²). Duvara etkiyen bileşke kuvvet kaç kN'dur?
- 39,24
* 78,48
- 156,96
- 19,62
- 313,92
> F = ρgbh²/2 = 9810·1·16/2 = 78 480 N. {{neden: Düşey dikdörtgen duvar için hidrostatik kuvvet bağıntısını uygula}}

? coktan
Batık bir düzlem yüzeye etkiyen bileşke hidrostatik kuvvetin büyüklüğü neye eşittir?
- Yüzeyin en derin noktasındaki basınç ile alanın çarpımına
- Yüzeyin en sığ noktasındaki basınç ile alanın çarpımına
* Yüzeyin ağırlık merkezindeki basınç ile alanın çarpımına
- Basınç merkezindeki basınç ile alanın çarpımına
- Sıvının toplam ağırlığına
> F_R = P_C·A. {{neden: Ağırlık merkezindeki basınçla yüzey alanını çarp}}

? coktan
Düşey ya da eğik bir düzlem yüzeyde basınç merkezi ağırlık merkezine göre nerededir?
- Üstündedir
* Altındadır
- Daima aynı noktadadır
- Yüzeyin en üst kenarındadır
- Yüzeyin dışındadır
> y_P − y_C = I_xx,C/(y_C A) > 0. {{neden: Basınç merkezi formülündeki ek terimin pozitif olduğunu göster}}

? coktan
Genişliği b, yüksekliği a olan dikdörtgenin ağırlık merkezinden geçen yatay eksene göre alan atalet momenti hangisidir?
- ab²/12
- ba³/3
* ba³/12
- ba³/36
- πa⁴/4
> Dikdörtgen için I_xx,C = ba³/12.

? coktan
Derinliği 2 m olan açık bir tankın yatay tabanının alanı 3 m²'dir. Tabana etkiyen suyun (gösterge) kuvveti kaç kN'dur?
- 19,62
- 29,43
* 58,86
- 117,72
- 6,0
> Yatay yüzeyde basınç üniformdur: F = ρghA = 9810·2·3.

? dy
Aynı alana ve aynı ağırlık merkezi derinliğine sahip iki düzlem yüzeyden biri düşey, diğeri eğik ise ikisine etkiyen bileşke kuvvetin büyüklüğü aynıdır.
= doğru
> F_R = ρg h_C A eğim açısından bağımsızdır.

? dy
Yatay bir yüzeyde basınç merkezi ağırlık merkeziyle çakışır.
= doğru
> Basınç dağılımı üniform olduğundan bileşke ağırlık merkezinden geçer.

? dy
Bir yüzey ne kadar derine batırılırsa basınç merkezi ile ağırlık merkezi arasındaki uzaklık o kadar artar.
= yanlış
> y_P − y_C = I/(y_C A); y_C arttıkça fark azalır.

? klasik
Genişliği 1,5 m, yüksekliği 2 m olan düşey dikdörtgen bir kapağın üst kenarı su yüzeyindedir. Bileşke kuvveti ve basınç merkezinin derinliğini bulunuz (ρ = 1000 kg/m³, g = 9,81 m/s²).
= h_C = 1 m, A = 3 m² ⇒ F = 9810·1·3 = 29 430 N ≈ 29,4 kN. I = 1,5·2³/12 = 1 m⁴; y_P = 1 + 1/(1·3) ≈ 1,333 m (= 2h/3). Puanlama: F 3, y_P 3. {{neden: Kapağın ağırlık merkezi derinliğini ve alanını belirle ¦ Ağırlık merkezindeki basınçla alanı çarpıp kuvveti bul ¦ Dikdörtgen kesitin atalet momentini bul ¦ Basınç merkezi derinliği bağıntısını uygula}}
> Yüzeyden başlayan düşey dikdörtgende basınç merkezi 2h/3 derinliktedir.

? klasik
Bir akvaryumun yatay tabanı 0,5 m²'dir ve su derinliği 0,6 m'dir. Tabana etkiyen suyun kuvvetini ve etki noktasını bulunuz.
= Taban yatay, basınç üniform: P = ρgh = 9810·0,6 = 5886 Pa; F = PA = 5886·0,5 = 2943 N. Etki noktası tabanın ağırlık merkezidir. Puanlama: basınç 2, kuvvet 2, etki noktası 2. {{neden: Yatay tabandaki üniform hidrostatik basıncı bul ¦ Basıncı taban alanıyla çarpıp bileşke kuvveti bul}}
> Yatay yüzeyde y_P = y_C.

? klasik
Basınç merkezinin neden ağırlık merkezinin altında bulunduğunu fiziksel olarak açıklayınız.
= Basınç derinlikle doğrusal artar; yüzeyin alt kısımlarına etkiyen basınçlar üst kısımlarına etkiyenlerden büyüktür. Bileşke kuvvetin etki noktası, kuvvetlerin ağırlıklı ortalama konumu olduğundan daha büyük basınçların bulunduğu alt tarafa kayar. Matematiksel olarak y_P − y_C = I_xx,C/(y_C A) > 0'dır. Puanlama: fiziksel açıklama 4, formül 2.
> Yatay yüzeyde basınç üniform olduğundan fark sıfırdır.

? klasik
Genişliği 5 m olan düşey bir duvarın arkasında 3 m derinliğinde su vardır. Basınç prizması yöntemiyle bileşke kuvveti ve etki noktasını bulunuz.
= Basınç tabanda ρgh = 9810·3 = 29 430 Pa; üçgen prizma hacmi F = (1/2)·29 430·3·5 = 220 725 N ≈ 220,7 kN. Etki çizgisi prizmanın ağırlık merkezinden, tabandan h/3 = 1 m yukarıdan geçer. Puanlama: prizma 2, kuvvet 2, etki noktası 2. {{neden: Duvar tabanındaki en büyük hidrostatik basıncı bul ¦ Üçgen basınç prizmasının hacminden bileşke kuvveti bul}}
> Kuvvet = prizma hacmi.

? klasik
Bir tankın düşey duvarındaki çapı 0,6 m olan dairesel kapağın merkezi su yüzeyinden 2 m derindedir. Kuvveti ve basınç merkezini bulunuz.
= A = π·0,3² ≈ 0,2827 m²; F = 9810·2·0,2827 ≈ 5547 N. I_xx,C = π·0,3⁴/4 ≈ 0,00636 m⁴; y_P = 2 + 0,00636/(2·0,2827) ≈ 2,011 m. Puanlama: F 3, y_P 3. {{neden: Dairesel kapağın alanını bul ¦ Bileşke kuvveti ve dairenin atalet momentini bul ¦ Basınç merkezi derinliği bağıntısını uygula}}
> Basınç merkezi ağırlık merkezinin yaklaşık 1,1 cm altındadır.

? klasik
Bileşke kuvvet formülü F_R = ρg h_C A'nın hangi durumda kullanılabileceğini, hangi durumda yüzey basıncının ayrıca eklenmesi gerektiğini açıklayınız.
= Kapağın iki yüzüne de atmosfer basıncı etkiyorsa (örneğin bir yanda açık kaptaki su, diğer yanda hava) P_atm etkileri birbirini götürür ve F_R = ρg h_C A kullanılır. Sıvı yüzeyi kapalı bir tankta basınçlandırılmışsa ya da kapağın diğer yüzünde farklı basınç varsa F_R = (P₀ − P_dış + ρg h_C)A yazılır. Puanlama: birinci durum 3, ikinci durum 3.
> Basınçlı tankta yüzey basıncı eşdeğer sıvı yüksekliğine çevrilebilir.

? klasik
Bir ağırlık barajına etkiyen başlıca kuvvetleri sayınız ve barajın hangi iki güvenlik ölçütüne göre denetlendiğini açıklayınız.
= Kuvvetler: memba yüzüne etkiyen yatay hidrostatik kuvvet, barajın kendi ağırlığı, taban altına sızan suyun yukarı doğru basıncı (kaldırma), tabandaki tepki ve sürtünme kuvvetleri. Denetimler: devrilme güvenliği (topuk etrafında düzeltici momentin devirici momente oranı) ve kayma güvenliği (taban sürtünmesinin yatay kuvvete oranı). Puanlama: kuvvetler 3, ölçütler 3.
> Hidrostatik kuvvet tabandan h/3 yükseklikte etkir.

## orta

? coktan
Uzunluğu 3 m, genişliği 1 m olan dikdörtgen bir kapak yatayla 45° açı yapmaktadır; üst kenarı 1 m derindedir. Bileşke kuvvet yaklaşık kaç kN'dur?
- 29,4
- 44,1
* 60,6
- 85,8
- 41,6
> y_C = 1/sin 45° + 1,5 ≈ 2,914 m, h_C ≈ 2,061 m; F = 9810·2,061·3 ≈ 60,6 kN. {{neden: Eğik kapak boyunca ağırlık merkezi konumunu ve derinliğini bul ¦ Ağırlık merkezindeki basınçla kapak alanını çarp}}

? coktan
Yüksekliği 2 m olan düşey dikdörtgen bir kapağın üst kenarı 2 m derindedir. Basınç merkezinin derinliği yaklaşık kaç m'dir?
- 3,000
* 3,111
- 3,333
- 2,667
- 4,000
> y_C = 3 m; y_P = 3 + (b·8/12)/(3·2b) = 3 + 0,111. {{neden: Kapağın ağırlık merkezi derinliğini belirle ¦ Dikdörtgen atalet momentiyle basınç merkezi bağıntısını uygula}}

? coktan
Düşey duvardaki üçgen kapağın tepesi su yüzeyinde, yatay tabanı (3 m) 3 m derinliktedir. Bileşke kuvvet kaç kN'dur?
- 44,1
* 88,3
- 132,4
- 66,2
- 29,4
> Ağırlık merkezi tepeden 2h/3 = 2 m derinde; A = 4,5 m²; F = 9810·2·4,5 = 88 290 N. {{neden: Üçgenin ağırlık merkezi derinliğini belirle ¦ Üçgen kapağın alanını bul ¦ Ağırlık merkezindeki basınçla alanı çarpıp kuvveti bul}}

? coktan
Düşey memba yüzlü bir barajda su derinliği 6 m'dir. Birim genişlik için devirme momenti (tabana göre) yaklaşık kaç kN·m/m'dir?
- 176,6
- 529,7
* 353,2
- 1059
- 117,7
> F = 9810·36/2 = 176,6 kN/m; kol 6/3 = 2 m; M ≈ 353,2 kN·m/m. {{neden: Birim genişlik için hidrostatik kuvveti bul ¦ Üçgen basınç dağılımının tabandan moment kolunu belirle ¦ Kuvveti moment koluyla çarpıp devirme momentini bul}}

? coktan
Kapalı bir tankta su yüzeyindeki hava basıncı 20 kPa (gösterge) iken düşey duvardaki 1 m × 1 m kare kapağın ağırlık merkezi 2 m derindedir. Kapağa etkiyen kuvvet yaklaşık kaç kN'dur (diğer yüz atmosfere açık)?
- 19,6
- 20,0
* 39,6
- 59,2
- 29,8
> F = (P₀ + ρgh_C)A = (20 000 + 19 620)·1 ≈ 39,6 kN. {{neden: Yüzey basıncı ile hidrostatik basıncı toplayıp alanla çarp}}

? dy
Kapalı bir tankta yüzey basıncı arttıkça düşey bir kapaktaki basınç merkezi ağırlık merkezine yaklaşır.
= doğru
> Dağılım daha üniform hâle gelir; hayali serbest yüzey yükselir ve y_C büyür.

? dy
Basınç prizması yöntemi yalnızca kuvvetin büyüklüğünü verir, etki noktasını vermez.
= yanlış
> Etki çizgisi prizmanın ağırlık merkezinden geçer.

? dy
Simetri ekseni düşey olan bir kapakta basınç merkezi bu simetri ekseni üzerindedir.
= doğru
> Simetrik yüzeyde I_xy,C = 0 ⇒ x_P = x_C. {{neden: Simetri nedeniyle çarpım atalet momentinin sıfır olduğunu yaz ¦ Yatay basınç merkezi bağıntısından eşitliği çıkar}}

? klasik
Genişliği 1,2 m, yüksekliği 2 m olan düşey bir kapak üst kenarından menteşelidir; menteşe su yüzeyinin 0,5 m altındadır. Kapağı kapalı tutmak için alt kenara uygulanması gereken yatay kuvveti bulunuz (kapak ağırlığı ihmal).
= h_C = 1,5 m, A = 2,4 m²; F = 9810·1,5·2,4 = 35 316 N. I = 1,2·2³/12 = 0,8 m⁴; y_P = 1,5 + 0,8/(1,5·2,4) ≈ 1,722 m. Menteşeye göre kol 1,722 − 0,5 = 1,222 m. Moment: F_alt·2 = 35 316·1,222 ⇒ F_alt ≈ 21 582 N ≈ 21,6 kN. Puanlama: F 2, y_P 2, moment dengesi 2. {{neden: Kapağın ağırlık merkezi derinliğini ve alanını belirle ¦ Bileşke kuvveti ve dikdörtgenin atalet momentini bul ¦ Basınç merkezini, moment kolunu ve menteşe moment dengesini yaz ¦ Moment denkleminden alt kenardaki kuvveti çek}}
> Menteşeye göre moment alınarak menteşe tepkisi denklemden çıkarılır.

? klasik
Uzunluğu 3 m, genişliği 1 m olan dikdörtgen kapak yatayla 45° açı yapıyor; üst kenarı 1 m derinde ve menteşelidir. Bileşke kuvveti ve basınç merkezinin menteşeye uzaklığını bulunuz.
= y_üst = 1/sin 45° ≈ 1,414 m; y_C = 1,414 + 1,5 = 2,914 m; h_C = 2,914·sin 45° ≈ 2,061 m. F = 9810·2,061·3 ≈ 60,6 kN. I = 1·3³/12 = 2,25 m⁴; y_P = 2,914 + 2,25/(2,914·3) ≈ 3,172 m. Menteşeden uzaklık 3,172 − 1,414 ≈ 1,757 m. Puanlama: geometri 2, F 2, y_P ve uzaklık 2. {{neden: Üst kenarın eğik yüzey boyunca su yüzeyine uzaklığını bul ¦ Kapak boyunun yarısını ekleyip ağırlık merkezi konumunu bul ¦ Ağırlık merkezi derinliğini ve bileşke kuvveti bul ¦ Dikdörtgen kapağın atalet momentini bul ¦ Basınç merkezini bulup üst kenardan farkıyla menteşe uzaklığını bul}}
> Basınç merkezi formülünde eğik koordinat y kullanılır.

? klasik
Genişliği 2 m olan düşey bir kanal kapağının bir tarafında 3 m, diğer tarafında 1 m su vardır (kapak tabandan en az 3 m yüksekliğe kadar uzanıyor). Net kuvveti ve tabandan etki yüksekliğini bulunuz.
= F₁ = 9810·2·3²/2 = 88 290 N (tabandan 1 m); F₂ = 9810·2·1²/2 = 9810 N (tabandan 1/3 m). Net F = 78 480 N. Moment: (88 290·1 − 9810·0,333)/78 480 ≈ (88 290 − 3270)/78 480 ≈ 1,083 m. Puanlama: iki kuvvet 2, net 2, etki noktası 2. {{neden: Derin taraftaki hidrostatik kuvveti ve etki yüksekliğini bul ¦ Sığ taraftaki hidrostatik kuvveti ve etki yüksekliğini bul ¦ Net kuvveti bulup tabana göre moment dengesinden etki yüksekliğini çek}}
> Net kuvvetin etki noktası momentler farkından bulunur.

? klasik
Kapalı bir tankta yüzeydeki hava basıncı 20 kPa (gösterge) iken düşey duvardaki 1 m × 1 m kare kapağın üst kenarı su yüzeyinin 1,5 m altındadır. Kuvveti ve basınç merkezinin gerçek derinliğini bulunuz.
= h_C = 2 m; F = (20 000 + 9810·2)·1 = 39 620 N. Hayali yüzey 20 000/9810 ≈ 2,039 m yukarıda ⇒ y_C' = 4,039 m; y_P' = 4,039 + (1/12)/(4,039·1) ≈ 4,059 m; gerçek derinlik ≈ 4,059 − 2,039 ≈ 2,021 m. Puanlama: F 2, hayali yüzey 2, y_P 2. {{neden: Kare kapağın ağırlık merkezi derinliğini belirle ¦ Bileşke kuvveti ve yüzey basıncına eşdeğer hayali su yüksekliğini bul ¦ Hayali serbest yüzeye göre ağırlık merkezi derinliğini bul ¦ Hayali yüzeye göre basınç merkezi derinliğini bul ¦ Hayali yüksekliği çıkarıp gerçek derinliği bul}}
> Yüzey basıncı olmasaydı y_P = 2 + 0,0417 ≈ 2,042 m olurdu. {{neden: -}}

? klasik
Düşey bir duvardaki üçgen kapağın tepesi su yüzeyinde, yatay tabanı 3 m genişliğinde ve 3 m derinliktedir. Bileşke kuvveti ve basınç merkezinin derinliğini bulunuz.
= Ağırlık merkezi tepeden 2 m derinde; A = 3·3/2 = 4,5 m². F = 9810·2·4,5 = 88 290 N. I_xx,C = bh³/36 = 3·27/36 = 2,25 m⁴; y_P = 2 + 2,25/(2·4,5) = 2,25 m. Puanlama: ağırlık merkezi 2, F 2, y_P 2. {{neden: Üçgen kapağın ağırlık merkezi derinliğini ve alanını bul ¦ Bileşke kuvveti ve üçgenin atalet momentini bul ¦ Basınç merkezi derinliği bağıntısını uygula}}
> Üçgenin ağırlık merkezi tabandan h/3 uzaklıktadır.

? klasik
Bir otomobil göle düşmüş, kapısının üst kenarı 4 m derinde kalmıştır. Kapı 1 m genişliğinde ve 1,2 m yüksekliğindedir. Kapıya etkiyen kuvveti ve basınç merkezinin derinliğini bulunuz; sonucu yorumlayınız.
= h_C = 4,6 m, A = 1,2 m²; F = 9810·4,6·1,2 ≈ 54,2 kN. I = 1·1,2³/12 = 0,144 m⁴; y_P = 4,6 + 0,144/(4,6·1,2) ≈ 4,626 m. Yorum: kuvvet yaklaşık 5,5 ton ağırlığa eşdeğerdir; kapı içeriden itilerek açılamaz, iç ve dış basınç eşitlenmeden kaçış zordur. Puanlama: F 2, y_P 2, yorum 2. {{neden: Kapının ağırlık merkezi derinliğini ve alanını belirle ¦ Ağırlık merkezindeki basınçla alanı çarpıp kuvveti bul ¦ Dikdörtgen kapının atalet momentini bul}}
> Derinlik büyük olduğundan basınç merkezi ağırlık merkezine çok yakındır.

? klasik
Batık düzlem bir yüzey için F_R = (P₀ + ρg h_C)A bağıntısını integralle türetiniz.
= dF = P dA = (P₀ + ρg y sin θ)dA. F_R = P₀A + ρg sin θ ∫y dA. Alanın birinci momenti ∫y dA = y_C A; h_C = y_C sin θ ⇒ F_R = (P₀ + ρg h_C)A = P_C A. Puanlama: diferansiyel kuvvet 2, birinci moment 2, sonuç 2. {{neden: Yüzeydeki sonsuz küçük alana etkiyen diferansiyel kuvveti yaz ¦ Tüm yüzey boyunca integre ederek sabitleri dışarı al ¦ Alanın birinci momenti tanımını kullan ¦ Eğik uzaklığı düşey derinliğe dönüştür ¦ Bileşke kuvveti ağırlık merkezi basıncı cinsinden yaz}}
> Ağırlık merkezindeki basınç ortalama basınçtır.

## zor

? coktan
Yüksekliği 1,2 m olan düşey dikdörtgen bir kapağın alt kenarı kanal tabanındadır ve kapak, alt kenarından 0,45 m yukarıdaki yatay bir mil etrafında dönebilir. Su derinliği (tabandan) hangi değeri aştığında kapak kendiliğinden açılır?
- 1,2 m
- 1,6 m
* 1,4 m
- 1,8 m
- 0,9 m
> y_P = h_C + a²/(12h_C) mil derinliğine (H − 0,45) eşitlenir: a²/(12h_C) = 0,15 ⇒ h_C = 0,8 m ⇒ H = 1,4 m. {{neden: Açılma sınırında basınç merkezini mil derinliğine eşitle ¦ Denklemden ağırlık merkezi derinliğini çöz ¦ Kapak yüksekliğinin yarısını ekleyip toplam su derinliğini bul}}

? coktan
Yarıçapı 1 m olan yarım daire biçimli düşey bir kapağın çapı su yüzeyinde ve yatay, yarım daire aşağı doğrudur. Kapağa etkiyen kuvvet yaklaşık kaç kN'dur?
- 15,4
- 4,90
* 6,54
- 9,81
- 13,1
> h_C = 4R/(3π); F = ρg·(4R/3π)·(πR²/2) = (2/3)ρgR³ = 6540 N. {{neden: Yarım dairenin ağırlık merkezi derinliğini yaz ¦ Ağırlık merkezi basıncıyla yarım daire alanını çarp}}

? coktan
Düşey bir levha 2 m ile 5 m derinlikler arasında uzanıyor, genişliği 1 m'dir. Basınç merkezinin derinliği yaklaşık kaç m'dir?
- 3,500
- 4,000
* 3,714
- 3,571
- 4,333
> h_C = 3,5 m, I = 1·3³/12 = 2,25 m⁴; y_P = 3,5 + 2,25/(3,5·3) ≈ 3,714 m. {{neden: Levhanın ağırlık merkezi derinliğini ve atalet momentini bul ¦ Basınç merkezi derinliği bağıntısını uygula}}

? coktan
Yarıçapı 1 m olan, çapı su yüzeyinde bulunan yarım daire biçimli düşey kapakta basınç merkezinin derinliği kaç m'dir?
- 0,424
- 0,500
* 0,589
- 0,667
- 0,750
> I_O = πR⁴/8 (çap eksenine göre); y_P = I_O/(y_C A) = (π/8)/((4/3π)(π/2)) = 3π/16 ≈ 0,589 m. {{neden: Yarım dairenin çap eksenine göre atalet momentini yaz ¦ Atalet momentini alanın birinci momentine bölerek derinliği bul}}

? coktan
Yüksekliği 3 m, genişliği 1 m olan düşey bir kapak üst kenarından menteşelidir ve menteşe sol taraftaki su yüzeyi seviyesindedir (sol taraf 3 m su). Sağ tarafta 1,5 m su vardır. Kapağı tutmak için alt kenara gereken yatay kuvvet yaklaşık kaç kN'dur?
- 44,1
- 29,4
* 20,2
- 11,0
- 33,1
> Sol: 44,1 kN, menteşeden 2 m; sağ: 11,04 kN, menteşeden 2,5 m. Net moment ≈ 60,7 kN·m ⇒ F = 60,7/3 ≈ 20,2 kN.

? dy
Kendiliğinden açılan bir düşey kapakta su seviyesi yükseldikçe basınç merkezi yukarı doğru (ağırlık merkezine doğru) kayar.
= doğru
> y_P − y_C = I/(y_C A) azaldığı için basınç merkezi ağırlık merkezine yaklaşır.

? dy
Ağırlık barajlarında taban altına sızan suyun yukarı doğru basıncı devrilme güvenliğini artırır.
= yanlış
> Kaldırma basıncı barajın etkin ağırlığını azaltır; devrilme ve kayma güvenliğini düşürür.

? dy
Simetrik olmayan bir düzlem yüzeyde basınç merkezinin yatay konumu çarpım atalet momenti I_xy,C ile bulunur.
= doğru
> x_P = x_C + I_xy,C/(y_C A). {{neden: -}}

? klasik
Yüksekliği a = 1,2 m olan düşey dikdörtgen bir kapağın alt kenarı kanal tabanındadır; kapak alt kenarın d = 0,45 m yukarısındaki yatay bir mil etrafında dönebilir. Kapağın kendiliğinden açılacağı su derinliğini (tabandan H) türetiniz ve hesaplayınız.
= Kapak açılır: basınç merkezi mile ulaştığında. h_C = H − a/2, y_P = h_C + a²/(12 h_C) (düşey dikdörtgen: I/(y_C A) = a²/(12h_C)). Mil derinliği H − d. Koşul: h_C + a²/(12h_C) = H − d = h_C + a/2 − d ⇒ h_C = a²/(12(a/2 − d)) = 1,44/(12·0,15) = 0,8 m ⇒ H = 0,8 + 0,6 = 1,4 m. Puanlama: koşul 2, türetme 2, sonuç 2. {{neden: Ağırlık merkezi derinliğini ve dikdörtgen için basınç merkezini yaz ¦ Basınç merkezini mil derinliğine eşitleyip açılma koşulunu kur ¦ Koşul denkleminden ağırlık merkezi derinliğini çöz ¦ Kapak yüksekliğinin yarısını ekleyip toplam su derinliğini bul}}
> H bu değeri aşınca basınç merkezi milin üstüne çıkar ve moment yön değiştirir.

? klasik
Yarıçapı R olan yarım daire biçimli düşey bir kapağın çapı su yüzeyinde yatay durmaktadır. Kuvvetin (2/3)ρgR³ ve basınç merkezi derinliğinin 3πR/16 olduğunu gösteriniz; R = 1 m için hesaplayınız.
= y_C = 4R/(3π), A = πR²/2 ⇒ F = ρg·(4R/3π)·(πR²/2) = (2/3)ρgR³. Çap eksenine göre I_O = πR⁴/8 ⇒ y_P = I_O/(y_C A) = (πR⁴/8)/((2/3)R³) = 3πR/16. R = 1 m: F = (2/3)·9810 = 6540 N, y_P ≈ 0,589 m. Puanlama: F türetme 2, y_P türetme 2, sayısal 2. {{neden: Yarım dairenin ağırlık merkezi derinliğini ve alanını yaz ¦ Ağırlık merkezi basıncıyla alanı çarpıp kuvveti türet ¦ Çap eksenine göre atalet momentini yaz ¦ Atalet momentini birinci momente bölerek basınç merkezini türet ¦ Verilen yarıçap için kuvvet ve derinliği sayısal olarak bul}}
> I_O doğrudan kullanıldığından paralel eksen teoremine gerek kalmaz.

? klasik
Dikdörtgen kesitli bir beton barajın yüksekliği 6 m, taban genişliği 4 m, beton yoğunluğu 2400 kg/m³'tür. Memba yüzü düşeydir ve su derinliği 5 m'dir. Taban kaldırma basıncını ihmal ederek birim genişlik için devrilmeye ve kaymaya karşı güvenlik katsayılarını bulunuz (taban sürtünme katsayısı 0,5).
= Su kuvveti F = 9810·25/2 = 122 625 N/m, tabandan 5/3 m'de; devirici moment 204 375 N·m/m. Ağırlık W = 2400·9,81·6·4 = 565 056 N/m, mansap topuğuna kol 2 m; düzeltici moment 1 130 112 N·m/m. Devrilme GK = 1 130 112/204 375 ≈ 5,53. Kayma GK = 0,5·565 056/122 625 ≈ 2,30. Puanlama: su kuvveti 1, momentler 2, devrilme 1,5, kayma 1,5. {{neden: Su kuvvetini ve tabana göre devirici momenti bul ¦ Baraj ağırlığını ve mansap topuğuna göre düzeltici momenti bul ¦ Düzeltici momenti devirici momente bölerek devrilme güvenliğini bul ¦ Sürtünme direncini su kuvvetine bölerek kayma güvenliğini bul}}
> Kaldırma basıncı dikkate alınsaydı her iki katsayı da azalırdı.

? klasik
Yüksekliği 3 m, genişliği 1 m olan düşey bir kapak üst kenarından menteşelidir. Sol tarafta su yüzeyi menteşe seviyesindedir (3 m su), sağ tarafta 1,5 m su vardır. Kapağı kapalı tutmak için alt kenara uygulanacak yatay kuvveti bulunuz.
= Sol: F₁ = 9810·3²/2 = 44 145 N, menteşeden 2 m aşağıda. Sağ: F₂ = 9810·1,5²/2 ≈ 11 036 N, tabandan 0,5 m yukarıda, yani menteşeden 2,5 m aşağıda. Menteşeye göre net moment: 44 145·2 − 11 036·2,5 ≈ 60 699 N·m. F_alt = 60 699/3 ≈ 20 233 N ≈ 20,2 kN (sağdan sola doğru). Puanlama: iki kuvvet 2, kollar 2, moment dengesi 2. {{neden: Sol taraftaki su kuvvetini ve menteşeden uzaklığını bul ¦ Sağ taraftaki su kuvvetini ve menteşeden uzaklığını bul ¦ Menteşeye göre net döndürme momentini bul ¦ Net momenti kapak boyuna bölerek alt kenar kuvvetini bul}}
> Kuvvetlerin etki noktaları ayrı ayrı bulunmalıdır.

? klasik
Düşey bir levha 2 m ile 5 m derinlikleri arasında uzanmaktadır, genişliği 1 m'dir. Basınç prizmasını dikdörtgen ve üçgen parçalara ayırarak bileşke kuvveti ve etki derinliğini bulunuz; sonucu y_P formülüyle doğrulayınız.
= Dikdörtgen parça: 9810·2·3·1 = 58 860 N, levha üst kenarından 1,5 m. Üçgen parça: (1/2)·9810·3·3·1 = 44 145 N, üst kenardan 2 m. Toplam F = 103 005 N. Etki: (58 860·1,5 + 44 145·2)/103 005 ≈ 1,714 m (üst kenardan) ⇒ derinlik 3,714 m. Formül: h_C = 3,5, I = 2,25 ⇒ y_P = 3,5 + 2,25/10,5 ≈ 3,714 m ✓. Puanlama: parçalar 2, birleştirme 2, doğrulama 2. {{neden: Üst kenar derinliğini ekleyip formül için büyüklükleri yaz ¦ Basınç merkezi formülüyle sonucu doğrula}}
> İki yöntem aynı sonucu verir.

? klasik
Basınç merkezi için y_P = y_C + I_xx,C/(y_C A) bağıntısını türetiniz (yüzey basıncı sıfır, gösterge).
= Bileşke kuvvetin O eksenine göre momenti dağılı kuvvetlerin momentine eşittir: y_P F_R = ∫y P dA = ρg sin θ ∫y² dA = ρg sin θ I_xx,O. F_R = ρg sin θ y_C A ⇒ y_P = I_xx,O/(y_C A). Paralel eksen teoremi I_xx,O = I_xx,C + y_C² A ⇒ y_P = y_C + I_xx,C/(y_C A). Puanlama: moment eşitliği 2, F_R yerine koyma 2, paralel eksen 2. {{neden: Bileşke kuvvet ifadesini yaz ¦ Moment eşitliğinde bileşke kuvveti yerine koyup sadeleştir ¦ Paralel eksen teoremini yaz ¦ Atalet momentini yerine koyup basınç merkezi bağıntısına ulaş}}
> Yüzey basıncı varsa hayali serbest yüzey kullanılır.
