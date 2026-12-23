# 14. Hafta: Dış Akış — Sürükleme, Kaldırma ve Sınır Tabakası

## kolay

? coktan
Sürükleme katsayısının tanımı hangisidir?
- C_D = F_D/(ρVA)
* C_D = F_D/(½ρV²A)
- C_D = F_D/(ρgA)
- C_D = ½ρV²A/F_D
- C_D = F_D/(μVD)
> Sürükleme kuvveti dinamik basınç ile referans alan çarpımına bölünür.

? coktan
Sürükleme katsayısı 0,5, referans alanı 1 m² olan bir cisim havada (ρ = 1,2 kg/m³) 10 m/s ile hareket ediyor. Sürükleme kuvveti kaç N'dur?
- 3
- 6
* 30
- 60
- 120
> F_D = ½·1,2·100·0,5·1. {{neden: Verilenleri sürükleme kuvveti bağıntısında yerine koy}}

? coktan
Akışa paralel düz bir levhada laminer sınır tabakasının türbülanslıya geçtiği kritik Reynolds sayısı için mühendislikte genellikle hangi değer alınır?
- 2300
- 4000
- 5×10³
* 5×10⁵
- 5×10⁸
> Re_x,kr ≈ 5×10⁵; 2300 boru akışı içindir.

? coktan
Stokes yasasına göre çok düşük Reynolds sayısında bir küreye etkiyen sürükleme kuvveti hangisidir?
- ½ρV²D²
* 3πμVD
- 6πμV²D
- 24μ/(ρVD)
- πμVD²
> Bu bölgede C_D = 24/Re'dir.

? coktan
Bir kanat profilinde hücum açısı belirli bir değeri aştığında üst yüzeyde akışın ayrılması ve kaldırmanın aniden düşmesine ne ad verilir?
- Sürükleme krizi
* Tutunma kaybı (stall)
- Kavitasyon
- Hidrolik sıçrama
- Su darbesi
> Tutunma kaybından hemen önceki değer C_L,maks'tır.

? dy
Akım çizgisel (aerodinamik) biçimlendirme, akış ayrılmasını geciktirerek basınç sürüklemesini azaltır.
= doğru
> İz bölgesi daralır.

? dy
Stokes akışı bölgesinde bir küreye etkiyen sürükleme kuvveti hızın karesiyle orantılıdır.
= yanlış
> F_D = 3πμVD; sürükleme hızla doğrusal artar.

? dy
Kaldırma kuvveti, serbest akış yönüne dik olan net akışkan kuvveti bileşenidir.
= doğru
> Akış yönündeki bileşen sürüklemedir.

? klasik
Ön alanı 2,0 m², sürükleme katsayısı 0,32 olan bir otomobil durgun havada (ρ = 1,2 kg/m³) 25 m/s hızla gidiyor. Sürükleme kuvvetini ve bunu yenmek için gereken gücü bulunuz.
= F_D = ½ρV²C_D A = ½·1,2·625·0,32·2,0 = 240 N. Ẇ = F_D V = 240·25 = 6000 W = 6 kW. Puanlama: kuvvet 3, güç 3. {{neden: Sürükleme kuvvetini bul, güç için kuvveti hızla çarp}}
> Güç hızın küpüyle artar.

? klasik
Sürtünme sürüklemesi ile basınç sürüklemesini açıklayınız. Akışa paralel ve akışa dik konulmuş ince bir levha için hangisinin baskın olduğunu belirtiniz.
= Sürtünme sürüklemesi duvar kayma gerilmesinin akış yönündeki bileşeninden doğar; yüzey alanı ve viskoziteyle ilişkilidir. Basınç sürüklemesi cismin önü ile arkası arasındaki basınç farkından doğar; akış ayrılması ve iz bölgesiyle ilişkilidir. Akışa paralel levhada sürükleme neredeyse tamamen sürtünmedir; akışa dik levhada ise neredeyse tamamen basınç sürüklemesidir. Puanlama: tanımlar 4, örnekler 2.
> Toplam sürükleme iki bileşenin toplamıdır.

? klasik
Bir levhanın ön kenarından 2 m uzaklıkta hava (ν = 1,5×10⁻⁵ m²/s) 3 m/s hızla akıyor. Yerel Reynolds sayısını hesaplayınız ve sınır tabakasının rejimini belirtiniz.
= Re_x = Vx/ν = 3·2/1,5×10⁻⁵ = 4×10⁵ < 5×10⁵ ⇒ sınır tabakası bu noktada hâlâ laminerdir. Puanlama: Re 3, rejim 3. {{neden: Yerel Reynolds sayısını bulup düz levha kritik değeriyle karşılaştır ¦ }}
> Kritik değer serbest akış çalkantısına göre değişebilir.

? klasik
Sınır tabakasını tanımlayınız. Hava (ν = 1,5×10⁻⁵ m²/s) 2 m/s hızla düz bir levha üzerinden akarken ön kenardan 0,5 m uzaklıktaki sınır tabakası kalınlığını bulunuz.
= Sınır tabakası, duvardaki sıfır hızdan serbest akış hızına geçişin olduğu, viskoz etkilerin önemli olduğu ince bölgedir; δ, hızın serbest akış hızının yüzde 99'una ulaştığı uzaklıktır. Re_x = 2·0,5/1,5×10⁻⁵ ≈ 66 700 (laminer). δ = 4,91x/√Re_x = 4,91·0,5/258,2 ≈ 0,0095 m ≈ 9,5 mm. Puanlama: tanım 2, Re 2, δ 2. {{neden: Yerel Reynolds sayısını bulup akış rejimini belirle ¦ Laminer sınır tabakası için Blasius kalınlık bağıntısını uygula}}
> Laminer sınır tabakası √x ile kalınlaşır.

? klasik
Planform alanı 20 m² olan bir kanat, havada (ρ = 1,2 kg/m³) 60 m/s hızla ve C_L = 0,5 ile uçuyor. Kaldırma kuvvetini bulunuz. Düz uçuşta bu kanat en fazla ne kadar ağırlık taşıyabilir?
= F_L = ½ρV²C_L A = ½·1,2·3600·0,5·20 = 21 600 N. Düz uçuşta kaldırma ağırlığa eşit olduğundan bu koşullarda taşınan ağırlık 21 600 N'dur (≈ 2200 kg). Puanlama: kaldırma 4, yorum 2.
> Daha fazla ağırlık için hız veya C_L artırılmalıdır.

? klasik
Limit (son) hızı tanımlayınız ve serbest düşen bir cisme etkiyen kuvvetleri yazarak limit hızın nasıl bulunduğunu açıklayınız.
= Durgun akışkanda düşen cisim hızlandıkça sürükleme artar; ağırlık, sürükleme ve kaldırma (yüzme) kuvvetinin toplamına eşit olduğunda net kuvvet ve ivme sıfırlanır, cisim sabit hızla düşer; bu hız limit hızdır. Denge: W = F_D + F_B. F_D = C_D·½ρV²A yazılarak V çözülür; C_D, Re'ye bağlıysa yinelemeli çözüm gerekir. Puanlama: tanım 2, kuvvet dengesi 2, çözüm yolu 2. {{neden: -}}
> Stokes bölgesinde doğrudan analitik sonuç bulunur.

? klasik
Akış ayrılmasını açıklayınız. Ters basınç gradyanının ayrılmadaki rolünü belirtiniz.
= Cismin arka tarafında akış yavaşlar ve basınç akış yönünde artar (ters basınç gradyanı). Sınır tabakasının duvara yakın, momentumu düşük akışkanı bu basınç artışına karşı ilerleyemez; duvardaki hız gradyanı sıfıra iner, akış yüzeyden kopar. Ayrılmadan sonra cismin arkasında girdaplı, düşük basınçlı bir iz oluşur ve basınç sürüklemesi büyür. Puanlama: ters basınç gradyanı 2, mekanizma 2, sonuç 2.
> Olumlu basınç gradyanında ayrılma olmaz.

## orta

? coktan
Sürükleme katsayısı sabit kabul edilen bir aracın hızı iki katına çıkarılırsa sürüklemeyi yenmek için gereken güç kaç katına çıkar?
- 2
- 4
* 8
- 16
- 1,41
> Ẇ = F_D V ∝ V³. {{neden: Sürükleme kuvveti hızın karesiyle orantılı olduğundan güç küpüyle orantılıdır}}

? coktan
Düz levha üzerindeki laminer sınır tabakasının kalınlığı ön kenardan x = 0,1 m'de 2 mm ise, akış laminer kaldığı sürece x = 0,4 m'de kalınlık kaç mm olur?
- 2
* 4
- 8
- 16
- 2,83
> δ ∝ √x; uzaklık 4 kat ⇒ kalınlık 2 kat.

? coktan
Çapı 0,1 mm, yoğunluğu 2500 kg/m³ olan cam bir küre suda (ρ = 1000 kg/m³, μ = 1×10⁻³ Pa·s) çökeliyor. Stokes yasasına göre limit hızı yaklaşık kaç mm/s'dir?
- 0,82
- 4,1
* 8,2
- 13,6
- 82
> V = (ρ_s − ρ)gD²/(18μ) ≈ 8,2×10⁻³ m/s. {{neden: Küre için Stokes limit hız bağıntısında verileri yerine koy}}

? coktan
Kütlesi 1000 kg, kanat alanı 15 m² olan bir uçakta C_L,maks = 1,6'dır. Deniz seviyesinde (ρ = 1,2 kg/m³) tutunma kaybı hızı yaklaşık kaç m/s'dir?
- 13,0
- 18,5
* 26,1
- 36,9
- 52,2
> V_min = √(2W/(ρC_L,maks A)) = √(19 620/28,8).

? coktan
Golf topundaki çukurcukların sürüklemeyi azaltmasının temel nedeni nedir?
- Topun yüzey alanını azaltmaları
- Sınır tabakasını laminer tutmaları
* Sınır tabakasını türbülanslı yapıp ayrılmayı geciktirmeleri
- Topun ağırlığını azaltmaları
- Kaldırma kuvvetini sıfırlamaları
> Ayrılma arkaya kayar, iz daralır, basınç sürüklemesi azalır.

? dy
Türbülanslı sınır tabakası, ters basınç gradyanına karşı laminer sınır tabakasından daha dayanıklıdır.
= doğru
> Karışma, duvara yakın bölgeye daha fazla momentum taşır.

? dy
Laminer sınır tabakası, türbülanslı sınır tabakasına göre akış ayrılmasına karşı daha dirençlidir.
= yanlış
> Laminer tabaka daha erken ayrılır.

? dy
Akış ayrılmasına neden olan temel etken ters (akış yönünde artan) basınç gradyanıdır.
= doğru
> Momentumu düşük duvar yakını akışkanı basınç artışını yenemez.

? klasik
1,5 m uzunluğunda, 1 m genişliğinde ince bir levhanın her iki yüzünden hava (ρ = 1,2 kg/m³, ν = 1,5×10⁻⁵ m²/s) 4 m/s hızla akıyor. Rejimi belirleyiniz ve toplam sürtünme sürüklemesini bulunuz.
= Re_L = 4·1,5/1,5×10⁻⁵ = 4×10⁵ < 5×10⁵ ⇒ laminer. C_f = 1,328/√(4×10⁵) ≈ 0,00210. Bir yüz: F = C_f·½ρV²bL = 0,00210·½·1,2·16·1,5 ≈ 0,0302 N; iki yüz ≈ 0,060 N. Puanlama: rejim 2, C_f 2, kuvvet 2. {{neden: Levha sonundaki Reynolds sayısını bulup kritik değerle karşılaştır ¦  ¦ Tamamen laminer düz levha için ortalama sürtünme katsayısını bul ¦ Tek yüz sürükleme kuvvetini bulup iki yüz için ikiyle çarp}}
> Sürtünme sürüklemesi havada çok küçüktür.

? klasik
5 m uzunluğunda, 3 m genişliğinde düz bir yüzey, suda (ρ = 1000 kg/m³, ν = 1×10⁻⁶ m²/s) 2 m/s hızla çekiliyor (tek yüz ıslak). Sınır tabakasının tamamen türbülanslı olduğunu kabul ederek sürtünme sürüklemesini bulunuz.
= Re_L = 2·5/10⁻⁶ = 10⁷. C_f ≈ 0,074/Re_L^(1/5) = 0,074/25,12 ≈ 0,00295. F_D = C_f·½ρV²·bL = 0,00295·½·1000·4·15 ≈ 88,4 N. Puanlama: Re 2, C_f 2, kuvvet 2. {{neden: Levha uzunluğuna göre Reynolds sayısını bul ¦ Tamamen türbülanslı düz levha sürtünme katsayısı bağıntısını uygula ¦ Islak alan ve sürtünme katsayısıyla sürükleme kuvvetini bul}}
> Gemi sürtünme direncinin hesabı bu tür bağıntılara dayanır.

? klasik
Kütlesi 80 kg olan bir paraşütçü için paraşüt kapalıyken C_D A ≈ 0,7 m², açıkken C_D A ≈ 30 m²'dir (ρ = 1,2 kg/m³). Her iki durumdaki limit hızları bulunuz.
= V = √(2mg/(ρC_D A)). Kapalı: √(2·80·9,81/(1,2·0,7)) ≈ 43,2 m/s. Açık: √(1569,6/(1,2·30)) ≈ 6,6 m/s. Puanlama: bağıntı 2, her durum 2. {{neden: Ağırlığı sürükleme kuvvetine eşitleyip limit hız V'yi çek ¦ Kapalı paraşüt C_D A değerini limit hız bağıntısına koy ¦ Açık paraşüt C_D A değerini limit hız bağıntısına koy}}
> Hava yoğunluğu yükseklikle değişir; burada sabit alınmıştır.

? klasik
Çapı 10 cm, yüksekliği 10 m olan bir direğe 10 m/s hızında düzgün rüzgâr (ρ = 1,2 kg/m³, ν = 1,5×10⁻⁵ m²/s) esiyor. Reynolds sayısını bulunuz, C_D = 1,2 alarak sürükleme kuvvetini ve tabandaki eğilme momentini hesaplayınız.
= Re = 10·0,1/1,5×10⁻⁵ ≈ 6,7×10⁴ (C_D ≈ 1,2 bölgesi). F_D = ½·1,2·100·1,2·(0,1·10) = 72 N. Kuvvet orta yükseklikte etkir: M = 72·5 = 360 N·m. Puanlama: Re 1, kuvvet 3, moment 2. {{neden: Silindir çapıyla Reynolds sayısını bulup sürükleme katsayısı bölgesini doğrula ¦ İzdüşüm alanıyla sürükleme kuvvetini, orta yükseklikle taban momentini bul}}
> Gerçekte rüzgâr hızı yükseklikle artar.

? klasik
Çapı 20 μm, yoğunluğu 2000 kg/m³ olan bir toz parçacığı durgun havada (ρ = 1,2 kg/m³, μ = 1,8×10⁻⁵ Pa·s) çökeliyor. Limit hızını, Stokes yasasının geçerliliğini ve 2 m yükseklikten düşme süresini bulunuz (havanın kaldırma kuvvetini ihmal ediniz).
= V = ρ_s gD²/(18μ) = 2000·9,81·(2×10⁻⁵)²/(18·1,8×10⁻⁵) ≈ 0,0242 m/s. Re = 1,2·0,0242·2×10⁻⁵/1,8×10⁻⁵ ≈ 0,032 < 1 ⇒ geçerli. t ≈ 2/0,0242 ≈ 83 s (hızlanma süresi ihmal). Puanlama: hız 3, Re 2, süre 1. {{neden: Kaldırma kuvvetini ihmal ederek Stokes limit hız bağıntısını uygula ¦ Bulunan hızla parçacık Reynolds sayısını denetle ¦ Reynolds sayısı birden küçük olduğundan Stokes yasası geçerlidir ¦ Sabit hız kabulüyle yüksekliği limit hıza bölerek süreyi bul}}
> Küçük parçacıkların havada uzun süre asılı kalmasının nedeni budur.

? klasik
Bir bisikletçinin C_D A değeri 0,35 m²'dir (ρ = 1,0 kg/m³ alınız). Durgun havada 10 m/s ile giderken sürükleme kuvvetini ve gücünü bulunuz. 5 m/s karşıdan rüzgâr varken aynı yer hızında gerekli güç ne olur?
= Durgun: F = ½·1,0·100·0,35 = 21 N; Ẇ = 21·10 = 210 W. Karşı rüzgâr: bağıl hız 15 m/s, F = ½·1,0·225·0,35 = 47,25 N; güç = F·V_yer = 47,25·10 ≈ 473 W. Puanlama: durgun 2, kuvvet 2, güç 2. {{neden: Durgun havada bisiklet hızıyla sürükleme kuvvetini bul ¦ Durgun hava gücünü bul, karşı rüzgârda bağıl hızla yeni kuvveti belirle ¦ Gerekli gücü sürükleme kuvvetiyle yer hızını çarparak bul}}
> Sürükleme bağıl hıza, harcanan güç yere göre hıza bağlıdır.

? klasik
Kanat alanı 30 m² olan bir uçak deniz seviyesinde (ρ = 1,2 kg/m³) 70 m/s hızla ve C_L = 0,8 ile uçuyor. Kaldırma kuvvetini bulunuz. Uçağın ağırlığı 70 000 N ve C_L,maks = 1,5 ise en düşük uçuş hızını hesaplayınız ve kanatçıkların (flap) bu hızı nasıl etkilediğini açıklayınız.
= F_L = ½·1,2·4900·0,8·30 = 70 560 N. V_min = √(2W/(ρC_L,maks A)) = √(140 000/54) ≈ 50,9 m/s. Kanatçıklar açıldığında C_L,maks artar; V_min ∝ 1/√C_L,maks olduğundan en düşük hız azalır, iniş ve kalkış daha düşük hızda yapılabilir. Puanlama: kaldırma 2, V_min 2, yorum 2. {{neden: Kaldırma kuvvetini bul, ağırlık dengesinden en düşük uçuş hızını çek}}
> Bu uçak 70 m/s'de ağırlığını yaklaşık olarak dengeler.

## zor

? coktan
Tamamen laminer sınır tabakalı düz bir levhada (hız sabit) levha uzunluğu iki katına çıkarılırsa toplam sürtünme sürüklemesi kaç katına çıkar?
- 1
* 1,41
- 2
- 2,83
- 4
> F ∝ C_f L ∝ L/√L = √L. {{neden: Laminer sürtünme katsayısı √L ile ters orantılı olduğundan kuvvet √L ile orantılıdır}}

? coktan
Stokes bölgesinde çökelen bir kürenin çapı iki katına çıkarılırsa (yoğunluklar aynı) limit hız kaç katına çıkar?
- 1,41
- 2
* 4
- 8
- 16
> V ∝ D².

? coktan
Bir aracın C_D değeri 0,35'ten 0,30'a düşürülürse, aynı hızda sürükleme gücü yüzde kaç azalır?
- 5
- 10
* 14,3
- 16,7
- 30
> (0,35 − 0,30)/0,35 ≈ 0,143. {{neden: Güç C_D ile doğru orantılı olduğundan bağıl azalmayı C_D'den bul}}

? coktan
Ağırlığı 50 000 N, kanat alanı 25 m² olan bir uçak, yoğunluğu 0,9 kg/m³ olan havada 80 m/s ile düz uçuş yapıyor. Gerekli kaldırma katsayısı yaklaşık kaçtır?
- 0,35
- 0,52
* 0,69
- 1,39
- 2,08
> C_L = 2W/(ρV²A) = 100 000/(0,9·6400·25). {{neden: Düz uçuşta kaldırma kuvvetini ağırlığa eşitleyip C_L'yi çek}}

? coktan
Hava (ν = 1,5×10⁻⁵ m²/s) düz bir levha üzerinden 10 m/s ile akıyor. Laminer sınır tabakasının türbülanslıya geçtiği uzaklık yaklaşık kaç m'dir (Re_kr = 5×10⁵)?
- 0,075
- 0,375
* 0,75
- 1,5
- 7,5
> x_kr = Re_kr ν/V = 5×10⁵·1,5×10⁻⁵/10. {{neden: Yerel Reynolds sayısı tanımından geçiş uzaklığı x_kr'yi çek}}

? dy
Küre ve silindirde sürükleme krizi sırasında Reynolds sayısı artarken sürükleme katsayısı aniden düşer.
= doğru
> Sınır tabakası türbülanslı olur, ayrılma gecikir.

? dy
Stokes bölgesinde küre için sürükleme katsayısı C_D = 24/Re'dir.
= doğru
> F_D = 3πμVD'nin boyutsuz biçimidir.

? dy
Akışa paralel konulan ince bir düz levhaya etkiyen sürüklemenin büyük kısmı basınç sürüklemesidir.
= yanlış
> Paralel levhada sürükleme neredeyse tamamen sürtünmeden kaynaklanır.

? klasik
Düşen bilye viskozimetresinde çapı 2 mm, yoğunluğu 7800 kg/m³ olan çelik bilye, yoğunluğu 900 kg/m³ olan yağda 0,01 m/s sabit hızla düşüyor. Yağın viskozitesini bulunuz ve yöntemin geçerliliğini denetleyiniz.
= Kuvvet dengesi: ağırlık − kaldırma = Stokes sürüklemesi ⇒ (ρ_s − ρ)g(πD³/6) = 3πμVD ⇒ μ = (ρ_s − ρ)gD²/(18V) = 6900·9,81·4×10⁻⁶/0,18 ≈ 1,50 Pa·s. Re = ρVD/μ = 900·0,01·0,002/1,50 ≈ 0,012 ≪ 1 ⇒ Stokes yasası geçerli. Tüp duvarı etkisi ve bilyenin limit hıza ulaşmış olması ayrıca sağlanmalıdır. Puanlama: denge 2, μ 2, denetim 2. {{neden:  ¦ Küre hacmiyle net ağırlığı yazıp Stokes sürüklemesine eşitle ¦ Denge denkleminden viskozite μ'yü çekip verileri yerine koy ¦ Bulunan viskoziteyle Reynolds sayısını denetle ¦ }}
> Re büyük çıksaydı sonuç güvenilmez olurdu.

? klasik
3 m uzunluğunda, 1 m genişliğinde levha üzerinden hava (ρ = 1,2 kg/m³, ν = 1,5×10⁻⁵ m²/s) 10 m/s ile akıyor. Geçiş noktasını bulunuz. Karma sınır tabakası için C_f = 0,074/Re_L^(1/5) − 1742/Re_L bağıntısıyla tek yüzdeki sürtünme kuvvetini hesaplayınız ve tamamen türbülanslı kabulle karşılaştırınız.
= x_kr = 5×10⁵·1,5×10⁻⁵/10 = 0,75 m. Re_L = 10·3/1,5×10⁻⁵ = 2×10⁶. Tamamen türbülanslı C_f = 0,074/(2×10⁶)^0,2 ≈ 0,00406; karma: 0,00406 − 1742/(2×10⁶) ≈ 0,00319. F = 0,00319·½·1,2·100·3 ≈ 0,575 N (tamamen türbülanslı kabulle ≈ 0,732 N). Laminer bölge hesaba katılmazsa sürükleme yaklaşık yüzde 27 fazla bulunur. Puanlama: x_kr 1, Re 1, C_f 2, kuvvet ve karşılaştırma 2. {{neden: Kritik Reynolds tanımından geçiş uzaklığını ve levha sonu Re_L'yi bul ¦ Türbülanslı düz levha sürtünme katsayısı bağıntısını uygula ¦ Verilen karma sınır tabakası bağıntısıyla laminer düzeltmesini çıkar ¦ Karma sürtünme katsayısıyla tek yüzdeki sürükleme kuvvetini bul}}
> Laminer bölgenin sürtünmesi türbülanslı bölgeden düşüktür.

? klasik
Kütlesi 1500 kg, kanat alanı 16 m² olan bir uçakta C_L,maks = 1,8'dir (ρ = 1,2 kg/m³). (a) Tutunma kaybı hızını, (b) 1,2 katı alınan kalkış hızını, (c) 60 m/s seyirde gerekli C_L'yi ve (d) bu hızda C_D = 0,03 ise sürükleme gücünü bulunuz.
= W = 14 715 N. (a) V_min = √(2·14 715/(1,2·1,8·16)) ≈ 29,2 m/s. (b) ≈ 35,0 m/s. (c) C_L = 2W/(ρV²A) = 29 430/(1,2·3600·16) ≈ 0,43. (d) F_D = ½·1,2·3600·0,03·16 ≈ 1037 N; Ẇ = 1037·60 ≈ 62,2 kW. Puanlama: her şık 1,5. {{neden: Uçağın ağırlığını kütleyle yerçekimi ivmesini çarparak bul ¦ Ağırlığı en büyük kaldırma kuvvetine eşitleyip tutunma kaybı hızını çek ¦ Seyir hızında kaldırma kuvvetini ağırlığa eşitleyip C_L'yi çek ¦ Seyir hızı ve C_D ile sürükleme kuvvetini bul ¦ Sürükleme gücünü bulmak için sürükleme kuvvetini seyir hızıyla çarp}}
> Seyirde C_L tutunma kaybı değerinin çok altındadır.

? klasik
Küre için sürükleme katsayısının Reynolds sayısıyla değişimini çok düşük Re'den sürükleme krizi sonrasına kadar niteliksel olarak açıklayınız; her bölgede baskın sürükleme türünü belirtiniz.
= Re ≲ 1: sürünme akışı, ayrılma yok, C_D = 24/Re; sürükleme büyük ölçüde viskoz (sürtünme ve viskoz basınç). Re arttıkça arka tarafta ayrılma ve girdaplar başlar; C_D azalarak yaklaşık 10³–2×10⁵ aralığında ≈ 0,47 civarında neredeyse sabitleşir; laminer sınır tabakası erken ayrılır, geniş iz, basınç sürüklemesi baskın. Re ≈ 2×10⁵–3×10⁵: sınır tabakası türbülanslı olur, ayrılma arkaya kayar, iz daralır, C_D aniden 0,1–0,2 aralığına düşer (sürükleme krizi). Daha yüksek Re'de C_D yeniden yavaşça artar. Puanlama: Stokes bölgesi 2, sabit C_D bölgesi 2, kriz 2.
> Pürüzlülük krizi daha düşük Re'ye kaydırır.

? klasik
Bir otomobil ön alanı 2,2 m², C_D = 0,30 ile durgun havada (ρ = 1,2 kg/m³) 30 m/s'den 40 m/s'ye hızlanırsa sürükleme gücü ne kadar artar? Motor ve aktarma verimi toplam yüzde 25 ise yalnızca sürüklemeyi yenmek için yakıttan çekilmesi gereken güç her iki hızda nedir?
= 30 m/s: F = ½·1,2·900·0,30·2,2 = 356,4 N, Ẇ ≈ 10,69 kW. 40 m/s: F = ½·1,2·1600·0,30·2,2 = 633,6 N, Ẇ ≈ 25,34 kW. Artış ≈ 14,65 kW (oran (4/3)³ ≈ 2,37). Yakıt gücü: 10,69/0,25 ≈ 42,8 kW ve 25,34/0,25 ≈ 101,4 kW. Puanlama: iki güç 3, artış 1, yakıt gücü 2. {{neden: İlk hızda sürükleme kuvvetini bul, güç için hızla çarp ¦ İkinci hızda sürükleme kuvvetini bul, güç için hızla çarp ¦ İki hızdaki sürükleme güçlerinin farkını al ¦ Yakıt gücünü bulmak için her iki sürükleme gücünü toplam verime böl}}
> Sürükleme gücünün V³ ile artması yüksek hızda tüketimi belirler.

? klasik
Düz levha üzerinde laminer ve türbülanslı sınır tabakalarını kalınlık artışı, hız profili ve duvar kayma gerilmesi açısından karşılaştırınız. 20 m/s havada (ν = 1,5×10⁻⁵ m²/s) 2 m uzunluğundaki levhanın sonunda tamamen türbülanslı kabulle δ'yı bulunuz ve aynı noktada akış laminer kalsaydı δ ne olurdu, hesaplayınız.
= Laminer: δ ∝ x^0,5, daha az dolgun profil, düşük duvar kayma gerilmesi. Türbülanslı: δ ∝ x^0,8, daha hızlı kalınlaşır; profil dolgun, duvar yakınında dik gradyan, kayma gerilmesi büyük. Re = 20·2/1,5×10⁻⁵ ≈ 2,67×10⁶. Türbülanslı δ ≈ 0,38·2/(2,67×10⁶)^0,2 ≈ 0,039 m. Laminer varsayımıyla δ = 4,91·2/√(2,67×10⁶) ≈ 0,0060 m. Türbülanslı tabaka yaklaşık 6,5 kat kalındır. Puanlama: karşılaştırma 3, iki hesap 3. {{neden: Levha sonundaki Reynolds sayısını hız, uzunluk ve kinematik viskoziteden bul}}
> Laminer değer burada yalnızca karşılaştırma içindir; bu Re'de akış gerçekte türbülanslıdır.
