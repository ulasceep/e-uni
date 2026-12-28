# 3. Hafta: Eksenel Yükleme

## kolay

? coktan
Eksenel yüklü bir çubuğun uzaması hangi formülle hesaplanır?
* δ = PL/(AE)
- δ = PA/(LE)
- δ = PE/(AL)
- δ = AE/(PL)
- δ = PL²/(AE)
> Hooke yasası ve σ = P/A, ε = δ/L birleştirilir.

? coktan
Isıl genleşme ile oluşan uzama hangi formülle verilir?
- δ_T = αL/ΔT
* δ_T = αΔTL
- δ_T = EαΔT
- δ_T = α/ΔT
- δ_T = ΔT/(αL)
> α: ısıl genleşme katsayısı.

? coktan
İki ucu ankastre bir çelik çubuk ısıtılırsa çubukta hangi gerilme oluşur?
- Çekme
* Basma
- Kayma
- Gerilme oluşmaz
- Eğilme
> Genleşme engellendiği için çubuk mesnetlere doğru itilir.

? coktan
Statikçe belirsiz bir problemi çözmek için denge denklemlerine ek olarak ne gerekir?
- Daha büyük emniyet katsayısı
* Uygunluk (geometri) koşulu
- Daha fazla mesnet
- Atalet momenti
- Kesme kuvveti diyagramı
> Uygunluk koşulu yerdeğiştirmeler arasındaki ilişkiyi verir.

? coktan
Bir çubuğun eksenel rijitliği (yay sabiti) hangisidir?
- PL
* AE/L
- L/(AE)
- E/A
- PA
> δ = P/k, k = AE/L. {{neden: Uzama formülünü yay yasasıyla karşılaştırıp k sabitini yaz}}

? dy
İki ucu ankastre ve ısıtılan bir çubukta oluşan ısıl gerilme, çubuğun uzunluğundan bağımsızdır.
= doğru
> σ = −EαΔT; L sadeleşir.

? dy
Saint-Venant ilkesine göre gerilme dağılımı, yükün uygulandığı noktanın hemen yanında bile düzgündür.
= yanlış
> Dağılım ancak yükten kesit boyutu kadar uzaklaşınca düzgünleşir.

? dy
Paralel bağlı iki elemandan eksenel rijitliği büyük olan daha fazla yük taşır.
= doğru
> Uzamaları eşit olduğundan P_i ∝ E_iA_i/L_i.

? klasik
2 m uzunluğunda, 500 mm² kesitli çelik çubuk (E = 200 GPa) 50 kN çekme kuvveti taşıyor. Uzamayı ve şekil değiştirmeyi bulunuz.
= δ = PL/(AE) = 50 000·2000/(500·200 000) = **1,0 mm**. ε = δ/L = 1,0/2000 = **5×10⁻⁴**. Kontrol: σ = 100 MPa, ε = 100/200 000 = 5×10⁻⁴ ✓. Puanlama: formül 2, birimler 2, δ 2, ε 1. {{neden: Verilenleri uyumlu birimlerle eksenel uzama formülüne yerleştir ¦ Toplam uzamayı ilk boya böl ¦ Hooke yasasından aynı sonucu doğrula}}
> N, mm ve MPa kullanılırsa sonuç doğrudan mm çıkar.

? klasik
Çelik bir ray (E = 200 GPa, α = 12×10⁻⁶ /°C) iki ucundan tutulmuş olarak döşenmiştir. Sıcaklık 40 °C artarsa raydaki gerilmeyi bulunuz. Bu gerilme neden ray boyuna bağlı değildir?
= Serbest olsa ray αΔTL kadar uzardı; uçlar tutulduğundan mekanik kısalma eşit olmalı: αΔTL + σL/E = 0 ⇒ **σ = −EαΔT** = −200 000·12×10⁻⁶·40 = **−96 MPa (basma)**. Hem ısıl uzama hem engelleyen mekanik kısalma L ile orantılı olduğundan L sadeleşir; gerilme uzunluktan bağımsızdır. Puanlama: uygunluk 2, formül 2, sonuç 2, yorum 1. {{neden: Uygunluk denkleminden çekilen ısıl gerilme formülünü uygula}}
> Rayların burkulmaması için genleşme boşlukları ya da ön germe kullanılır.

? klasik
Statikçe belirsiz eksenel problemlerin çözüm adımlarını yazınız; her adımı kısaca açıklayınız.
= (1) **Serbest cisim diyagramı ve denge denklemleri**: bilinmeyen kuvvetler (mesnet tepkileri, eleman kuvvetleri) arasında denklemler yazılır; bilinmeyen sayısı denklem sayısından fazladır. (2) **Uygunluk (geometri) koşulu**: yapının şekil değiştirdikten sonra da bütünlüğünü koruması için yerdeğiştirmeler arasındaki ilişki yazılır (ör. toplam uzama sıfır, paralel elemanların uzamaları eşit, rijit kirişte benzer üçgenler). (3) **Kuvvet–yerdeğiştirme bağıntıları**: δ = NL/(AE) (+ αΔTL) ile uygunluk koşulu kuvvetler cinsinden yazılır. (4) **Çözüm**: denge ve uygunluk denklemleri birlikte çözülür; ardından gerilmeler bulunur. Puanlama: her adım 1,75.
> Fazladan bilinmeyen sayısı kadar uygunluk koşulu gerekir.

? klasik
Saint-Venant ilkesini ve gerilme yığılması kavramını açıklayınız. Gerilme yığılması sünek ve gevrek malzemelerde nasıl farklı önem taşır?
= **Saint-Venant ilkesi**: yükün uygulama biçiminin gerilme dağılımına etkisi yalnız yük bölgesinin yakınında hissedilir; kesitin en büyük boyutu kadar uzaklaşınca dağılım düzgünleşir ve σ = P/A kullanılabilir. **Gerilme yığılması**: delik, çentik, kanal, ani kesit değişimi gibi süreksizliklerin çevresinde yerel gerilmenin ortalamadan büyük olması; σ_max = Kσ_ort. **Sünek** malzemede statik yük altında yığılma noktası akar, gerilme komşu bölgelere dağılır ⇒ taşıma kapasitesi pek düşmez. **Gevrek** malzemede akma olmadığı için yığılma doğrudan kırılmayı başlatır; ayrıca **yorulmada** sünek malzemelerde de çatlak bu noktalarda başlar. Puanlama: Saint-Venant 2, yığılma 2, sünek/gevrek 3.
> Tasarımda köşeler yuvarlatılır, delikler yüksek gerilme bölgelerinden uzak tutulur.

## orta

? coktan
Kademeli bir çelik çubukta (E = 200 GPa) 400 mm'lik kısım 30 mm, 600 mm'lik kısım 20 mm çaplıdır ve 40 kN çekme kuvveti taşır. Toplam uzama yaklaşık kaçtır?
- 0,11 mm
- 0,38 mm
* 0,50 mm
- 0,76 mm
- 1,0 mm
> δ = (P/E)(L₁/A₁ + L₂/A₂) = 0,2·(0,566 + 1,910). {{neden: İki kademenin eksenel uzamalarını topla}}

? coktan
İki ucu ankastre 500 mm'lik çubukta A'dan 300 mm uzaklıktaki C noktasına 50 kN eksenel yük uygulanıyor. A mesnet tepkisi kaçtır?
- 10 kN
* 20 kN
- 25 kN
- 30 kN
- 50 kN
> R_A = Pb/L = 50·200/500. {{neden: İki ucu ankastre çubukta mesnet tepkisi formülünü uygula}}

? coktan
300 mm'lik Al çubuk (α = 23×10⁻⁶ /°C) ile rijit duvar arasında 0,2 mm boşluk vardır. Boşluk yaklaşık kaç °C sıcaklık artışında kapanır?
- 9 °C
- 15 °C
* 29 °C
- 58 °C
- 87 °C
> ΔT = 0,2/(23×10⁻⁶·300). {{neden: Isıl uzamayı boşluğa eşitleyip ΔT değerini çek}}

? coktan
Genişliği 60 mm, kalınlığı 10 mm, ortasında 12 mm delik bulunan levha 30 kN çekiliyor. K = 2,4 (net kesite göre) ise en büyük gerilme kaçtır?
- 50 MPa
- 62,5 MPa
- 120 MPa
* 150 MPa
- 300 MPa
> σ_net = 30 000/480 = 62,5 MPa; σ_max = 2,4·62,5. {{neden: Yükü delik çıkarılmış net kesit alanına böl ¦ Net gerilmeyi gerilme yığılması katsayısıyla çarp}}

? dy
Kendi ağırlığıyla asılı sabit kesitli bir çubuğun toplam uzaması γL²/(2E)'dir.
= doğru
> N(x) = γAx, δ = ∫γx dx/E. {{neden: Alt kısmın ağırlığını iç kuvvet alıp boyunca integralle}}

? dy
Kompozit (çelik çubuk + alüminyum boru) bir kolon rijit levhalarla sıkıştırılırsa iki malzemede gerilme eşit olur.
= yanlış
> Şekil değiştirmeler eşittir; gerilmeler E'lerle orantılıdır (σ = Eε).

? klasik
Kesit alanı 500 mm² olan çelik çubuk (E = 200 GPa) üç bölgeden oluşur: AB (1 m) bölgesinde iç kuvvet +60 kN, BC (1,5 m) bölgesinde −20 kN, CD (0,5 m) bölgesinde +40 kN'dur. Toplam uzamayı ve her bölgedeki gerilmeyi bulunuz.
= Gerilmeler: σ_AB = 60 000/500 = **120 MPa** (çekme), σ_BC = **−40 MPa** (basma), σ_CD = **80 MPa** (çekme). δ = Σ N_iL_i/(AE) = (60 000·1000 − 20 000·1500 + 40 000·500)/(500·200 000) = (6×10⁷ − 3×10⁷ + 2×10⁷)/10⁸ = **0,5 mm** (uzama). Puanlama: üç gerilme 3, toplama ve işaretler 3, sonuç 1. {{neden: Her bölgedeki iç kuvveti kesit alanına böl ¦ Üç bölgenin işaretli uzamalarını ortak paydada topla}}
> Basma bölgesi toplam uzamayı azaltır.

? klasik
İki ucundan ankastre, toplam boyu 500 mm, kesiti 500 mm² olan çelik çubuğun (E = 200 GPa) A ucundan 300 mm uzaklıktaki C noktasına 50 kN eksenel kuvvet uygulanıyor. Mesnet tepkilerini, AC ve CB bölgelerindeki gerilmeleri ve C noktasının yerdeğiştirmesini bulunuz.
= Denge: R_A + R_B = 50 kN. Uygunluk: δ_AC + δ_CB = 0. AC çekmede (N = R_A), CB basmada (N = −R_B): R_A·300 = R_B·200. Çözüm: **R_A = 20 kN, R_B = 30 kN**. σ_AC = 20 000/500 = **40 MPa** (çekme), σ_CB = **−60 MPa** (basma). δ_C = R_A·a/(AE) = 20 000·300/(500·200 000) = **0,06 mm** (B yönüne). Puanlama: denge 1, uygunluk 2, tepkiler 2, gerilmeler 1, δ_C 1. {{neden: Yatay eksenel kuvvet dengesini yaz ¦ İki uç sabit olduğundan toplam uzamayı sıfıra eşitle ¦ Uzamaları iç kuvvetlerle yazıp sabit AE çarpanını sadeleştir ¦ Denge ve uygunluk denklemlerini birlikte çöz ¦ İç kuvvetleri kesit alanına bölerek gerilmeleri bul ¦ AC bölgesinin uzamasından C noktasının yerdeğiştirmesini bul}}
> Kuvvete yakın olan mesnet daha çok yük taşır.

? klasik
Rijit iki levha arasında, uzunluğu 250 mm olan 20 mm çaplı çelik çubuk (E = 200 GPa) ve dış çapı 40 mm, iç çapı 25 mm olan alüminyum boru (E = 70 GPa) birlikte 100 kN ile sıkıştırılıyor. Her elemanın taşıdığı kuvveti, gerilmeleri ve kısalmayı bulunuz.
= A_s = π·10² = 314,2 mm², A_a = π(40² − 25²)/4 = 765,8 mm². Denge: P_s + P_a = 100 kN. Uygunluk: δ_s = δ_a ⇒ P_s/(E_sA_s) = P_a/(E_aA_a). E_sA_s = 6,283×10⁷ N, E_aA_a = 5,360×10⁷ N, toplam 1,164×10⁸ N. **P_s ≈ 54,0 kN**, **P_a ≈ 46,0 kN**. σ_s = −54 000/314,2 ≈ **−171,8 MPa**, σ_a = −46 000/765,8 ≈ **−60,1 MPa**. Kısalma δ = PL/(ΣEA) = 100 000·250/1,164×10⁸ ≈ **0,215 mm**. Puanlama: denge ve uygunluk 2, kuvvetler 2, gerilmeler 2, δ 1. {{neden: Çelik çubuk ve alüminyum borunun kesit alanlarını bul ¦ Toplam yükü iki elemanın kuvvetleri toplamına eşitle ¦ Levhalar rijit olduğundan iki kısalmayı eşitle ¦ Uzama formülünü yazıp ortak L boyunu sadeleştir ¦ Yükü elemanların EA rijitlikleriyle orantılı paylaştır ¦ Basma kuvvetlerini kendi kesit alanlarına böl ¦ Toplam yükü boyla çarpıp EA toplamına böl}}
> Gerilme oranı σ_s/σ_a = E_s/E_a ≈ 2,86.

? klasik
A ucundan mafsallı yatay rijit bir kiriş, A'dan 1 m (B) ve 2 m (C) uzaklıklarda özdeş düşey çelik çubuklarla (A = 100 mm², L = 1,5 m, E = 200 GPa) asılmıştır. C ucuna 30 kN düşey yük etkiyor. Çubuk kuvvetlerini ve gerilmelerini bulunuz.
= Denge (A'ya göre moment): F_B·1 + F_C·2 = 30·2 = 60. Uygunluk: kiriş rijit ve A'dan döner ⇒ δ_C/2 = δ_B/1 ⇒ δ_C = 2δ_B; özdeş çubuklar ⇒ F_C = 2F_B. Yerine: F_B + 4F_B = 60 ⇒ **F_B = 12 kN, F_C = 24 kN**. σ_B = 12 000/100 = **120 MPa**, σ_C = **240 MPa** (çekme). Puanlama: moment 2, uygunluk 2, kuvvetler 2, gerilmeler 1. {{neden: A mafsalına göre moment dengesini kur ¦  ¦ Üçgen benzerliğinden çubuk uzamalarını ilişkilendir ¦  ¦ Özdeş çubuklarda kuvveti uzamayla orantılı yaz ¦ F_C ifadesini moment denkleminde yerine koy ¦ Denklemden F_B ve ardından F_C kuvvetini bul ¦ Çubuk kuvvetlerini kesit alanına böl}}
> C çubuğu daha çok uzamak zorunda olduğundan daha büyük kuvvet taşır.

? klasik
300 mm uzunluğundaki alüminyum çubuk (E = 70 GPa, α = 23×10⁻⁶ /°C) bir ucundan ankastre, diğer ucuyla rijit bir duvar arasında 0,2 mm boşluk vardır. Sıcaklık 80 °C artarsa çubuktaki gerilmeyi bulunuz.
= Serbest uzama δ_T = αΔTL = 23×10⁻⁶·80·300 = **0,552 mm** > 0,2 mm ⇒ boşluk kapanır ve duvar 0,552 − 0,2 = 0,352 mm'lik uzamayı engeller. Mekanik kısalma: σL/E = 0,352 ⇒ σ = 70 000·0,352/300 ≈ **82,1 MPa (basma)**. Puanlama: serbest uzama 2, boşluk kontrolü 2, engellenen uzama 1, gerilme 2. {{neden: Duvar yokmuş gibi ısıl uzamayı bulup boşlukla karşılaştır ¦ Serbest uzamadan boşluğu çıkarıp engellenen miktarı bul ¦ Mekanik kısalmayı engellenen ısıl uzamaya eşitle ¦ Denklemden σ basma gerilmesini çek}}
> Boşluk, ısıl gerilmeyi azaltmanın yaygın yoludur.

? klasik
Kendi ağırlığı altında düşey asılı, sabit kesitli bir çubuğun uzamasını integral ile türetiniz. 100 m uzunluğunda çelik çubuk için (γ = 77 kN/m³, E = 200 GPa) uzamayı hesaplayınız.
= Alt uçtan x uzaklıktaki kesitte iç kuvvet N(x) = γAx (altındaki kısmın ağırlığı). dδ = N(x)dx/(AE) = γx dx/E ⇒ **δ = ∫₀ᴸ γx dx/E = γL²/(2E)**. Bu, toplam ağırlık W = γAL ile δ = WL/(2AE) demektir (ağırlığın yarısı uçta etkiyormuş gibi). Sayısal: δ = 77 000·100²/(2·200×10⁹) = 7,7×10⁸/4×10¹¹ ≈ 1,925×10⁻³ m ≈ **1,9 mm**. Puanlama: N(x) 2, integral 3, sayısal 2. {{neden: Diferansiyel eleman uzamasına N(x) ifadesini yerleştirip A terimini sadeleştir ¦ Çubuk boyunca sıfırdan L'ye integral al ¦ Verilenleri SI birimleriyle formüle yerleştir}}
> Asansör halatı ve derin kuyu borusu hesaplarında kullanılır.

? klasik
Bimetal termostat şeridinin çalışma ilkesini ısıl gerilme kavramıyla açıklayınız. Pirinç (α = 19×10⁻⁶) ve çelik (α = 12×10⁻⁶) birbirine kaynaklı iki şerit 50 °C ısıtılırsa şerit hangi yöne eğilir?
= İki farklı metal boylu boyunca birbirine bağlanmıştır. Isıtılınca her biri kendi α'sına göre farklı **serbest uzama** ister; bağlantı nedeniyle uzamaları eşit olmak zorundadır ⇒ genleşmesi büyük olan (pirinç) **basmaya**, küçük olan (çelik) **çekmeye** girer. Bu eksenel kuvvetler şeridin kalınlık ekseninden kaçık olduğu için **eğilme momenti** oluşturur ve şerit **pirinç dışta (dış bükey tarafta), çelik içte** kalacak biçimde eğilir. Serbest uzama farkı: (19 − 12)×10⁻⁶·50 = 3,5×10⁻⁴. Bu eğrilik termostatlarda kontağı açıp kapatır. Puanlama: ilke 3, gerilme türleri 2, eğilme yönü 2.
> Aynı ilke elektronik kartlarda lehim bağlantılarının ısıl yorulmasına da yol açar.

## zor

? coktan
Çelik çubuk ve Al boru birlikte 100 kN ile sıkıştırılıyor (E_sA_s = 6,28×10⁷ N, E_aA_a = 5,36×10⁷ N). Çeliğin taşıdığı yük yaklaşık kaçtır?
- 36 kN
- 46 kN
- 50 kN
* 54 kN
- 64 kN
> P_s = 100·6,28/(6,28 + 5,36). {{neden: Toplam yükü EA rijitlikleriyle orantılı paylaştır}}

? coktan
Rijit bir kiriş A'dan mafsallı, B (1 m) ve C (2 m) noktalarında özdeş çubuklarla asılı; C'ye 30 kN yük var. C çubuğundaki kuvvet kaçtır?
- 12 kN
- 15 kN
- 20 kN
* 24 kN
- 30 kN
> F_C = 2F_B, F_B + 2F_C = 60 ⇒ F_C = 24 kN. {{neden: Benzerlikten uygunluk koşulunu ve A'ya göre momenti yaz ¦ İki denklemden F_C kuvvetini çöz}}

? coktan
100 m uzunluğunda kendi ağırlığıyla asılı çelik çubuğun (γ = 77 kN/m³, E = 200 GPa) uzaması yaklaşık kaçtır?
- 0,19 mm
* 1,9 mm
- 3,9 mm
- 19 mm
- 38 mm
> δ = γL²/(2E). {{neden: Kendi ağırlığıyla asılı çubuk uzama formülünü yaz}}

? klasik
Bakır bir çubuk (A = 300 mm², E = 120 GPa, α = 17×10⁻⁶ /°C) ile çelik bir çubuk (A = 300 mm², E = 200 GPa, α = 12×10⁻⁶ /°C) uç uca birleştirilmiş ve bu sistem iki rijit duvar arasına yerleştirilmiştir. Bakır 400 mm, çelik 300 mm uzunluğundadır. Sıcaklık 50 °C artarsa çubuklardaki kuvveti ve gerilmeyi bulunuz.
= Serbest uzama: δ_T = 17×10⁻⁶·50·400 + 12×10⁻⁶·50·300 = 0,34 + 0,18 = **0,52 mm**. Duvarlar bunu engeller; seri elemanlarda kuvvet aynı (F): F(L_c/(A E_c) + L_s/(A E_s)) = 0,52 ⇒ F[400/(300·120 000) + 300/(300·200 000)] = F(1,111×10⁻⁵ + 5,0×10⁻⁶) = F·1,611×10⁻⁵ = 0,52 ⇒ **F ≈ 32,3 kN (basma)**. σ = −32 300/300 ≈ **−107,6 MPa** (her iki çubukta, alanlar eşit). Puanlama: serbest uzama 2, uygunluk 2, F 2, σ 1. {{neden: Bakır ve çeliğin serbest ısıl uzamalarını topla ¦ İki çubuğun toplam mekanik kısalmasını serbest uzamaya eşitle ¦ Verilen boyut ve modülleri parantez içine yerleştir ¦ Denklemden F basma kuvvetini çek ¦ Basma kuvvetini ortak kesit alanına böl}}
> Seri elemanlarda kuvvet, paralel elemanlarda şekil değiştirme ortaktır.

? klasik
Çelik bir cıvata (A_c = 200 mm², E = 200 GPa) alüminyum bir manşonun (A_m = 400 mm², E = 70 GPa) içinden geçirilip somun parmakla sıkılmış (gerilmesiz) ve ardından somun çeyrek tur döndürülmüştür. Vida adımı 1,5 mm, boylar L = 200 mm'dir. Cıvata ve manşondaki kuvvetleri bulunuz.
= Somun çeyrek turda 1,5/4 = **0,375 mm** ilerler. Bu, cıvatanın uzaması ile manşonun kısalmasının toplamına eşittir (uygunluk): δ_c + δ_m = 0,375. Denge: cıvata çekme kuvveti = manşon basma kuvveti = F. F·200/(200·200 000) + F·200/(400·70 000) = 0,375 ⇒ F(5,0×10⁻⁶ + 7,143×10⁻⁶) = 0,375 ⇒ F = 0,375/1,2143×10⁻⁵ ≈ **30,9 kN**. σ_c = 30 900/200 ≈ **154 MPa** (çekme), σ_m = −30 900/400 ≈ **−77 MPa** (basma). Puanlama: ilerleme 1, uygunluk 2, denge 1, F 2, gerilmeler 1. {{neden: Cıvata uzaması ile manşon kısalmasını somun ilerlemesine eşitle ¦ Ortak F parantezine alıp katsayıları topla ¦ Denklemden F kuvvetini çek ¦ F kuvvetini cıvata ve manşon alanlarına böl}}
> Montaj (ön germe) gerilmeleri bu yolla hesaplanır.

? klasik
Çelik cıvata (A = 200 mm², E = 200 GPa) alüminyum manşonun (A = 400 mm², E = 70 GPa) içinden geçirilip sıkılmıştır; boylar L = 200 mm, cıvatadaki ön çekme kuvveti 30,9 kN'dur. Sistem daha sonra 60 °C ısıtılıyor (α_çelik = 12×10⁻⁶, α_Al = 23×10⁻⁶ /°C). Ek kuvveti bulup sıcaklık sonrası cıvata kuvvetini hesaplayınız.
= Al manşon çeliğe göre daha çok genleşmek ister; serbest genleşme farkı: (23 − 12)×10⁻⁶·60·200 = **0,132 mm**. Bu fark, cıvatanın ek uzaması ile manşonun ek kısalmasıyla karşılanır ⇒ ek kuvvet ΔF = 0,132/1,2143×10⁻⁵ ≈ **10,9 kN** (cıvatada ek çekme, manşonda ek basma). Toplam cıvata kuvveti ≈ 30,9 + 10,9 = **41,8 kN** (σ_c ≈ 209 MPa). Puanlama: genleşme farkı 2, uygunluk 2, ΔF 2, toplam 1. {{neden: Genleşme farkını cıvata ve manşonun toplam esnekliğine böl ¦ İlk montaj kuvvetine ısıl ek kuvveti ekle}}
> Isıtma, farklı α'lı birleştirmelerde ön gerilmeyi değiştirir.

? klasik
Kesit alanı lineer değişen (konik) olmayan, fakat eksenel yükü sürtünme nedeniyle boyunca düzgün yayılı olarak azalan bir kazık düşünülüyor: üst uçta P, alt uçta sıfır. Kazık uzunluğu L, AE sabit. Kazığın toplam kısalmasını bulunuz ve tüm P'nin uçta etkidiği durumla karşılaştırınız.
= Sürtünme düzgün yayılı ⇒ üstten x derinlikte iç kuvvet N(x) = P(1 − x/L) (basma). δ = ∫₀ᴸ N(x)dx/(AE) = (P/(AE))∫₀ᴸ(1 − x/L)dx = (P/(AE))·(L/2) = **PL/(2AE)**. Tüm yük kazık boyunca taşınsaydı (uç taşıyıcı kazık) δ = PL/(AE) olurdu ⇒ sürtünme kazığı **yarı kadar** kısalır. Puanlama: N(x) 3, integral 3, karşılaştırma 1. {{neden:  ¦ Derinlikle doğrusal azalan iç kuvvet dağılımını yaz ¦ İç kuvveti kazık boyunca integralle ¦ }}
> Değişken iç kuvvette uzama, N(x) diyagramının alanının AE'ye bölümüdür.

? klasik
Üç özdeş, düşey, eşit aralıklı çubukla (her biri A, E, L) asılmış rijit yatay bir kiriş, ortasından değil sol çubuğun hizasından P yükü taşımaktadır (sol çubuk x = 0, orta x = a, sağ x = 2a). Çubuk kuvvetlerini bulunuz.
= Rijit kiriş ötelenir ve döner ⇒ uzamalar doğrusal: δ₂ = (δ₁ + δ₃)/2; özdeş çubuklar ⇒ **F₂ = (F₁ + F₃)/2** (uygunluk). Denge: F₁ + F₂ + F₃ = P; sol uca göre moment: F₂a + F₃·2a = 0·P ⇒ F₂ + 2F₃ = 0. Çözüm: F₁ + F₃ = 2F₂ ⇒ 3F₂ = P ⇒ **F₂ = P/3**; F₃ = −F₂/2 = **−P/6** (basma, kiriş sağ uçta yukarı itilmek ister); F₁ = 2F₂ − F₃ = 2P/3 + P/6 = **5P/6**. Kontrol: 5P/6 + P/3 − P/6 = P ✓. Puanlama: uygunluk 2, denge 2, çözüm 2, işaret yorumu 1. {{neden:  ¦ Eşit aralıklı çubuklarda orta uzamayı uçların ortalaması yaz ¦ Özdeş çubuklarda uzama yerine kuvvet yaz ¦ Düşey kuvvet dengesini kur ¦ Sol uca göre moment dengesini yaz ¦ Ortak a mesafesini sadeleştir ¦ Uygunluk denkleminde F₁ ve F₃ toplamını çek ¦ Bu toplamı düşey denge denkleminde yerine koy ¦ Denklemden F₂ kuvvetini çek ¦ F₂ ve F₃ değerlerini uygunluk denklemine yerleştir ¦ Üç kuvvetin toplamının P verdiğini doğrula}}
> Basmaya giren çubuk ayrıca burkulma açısından kontrol edilmelidir.

? klasik
Bir beton kolon (E_b = 25 GPa), içine yerleştirilmiş toplam 2000 mm² kesitli çelik donatıyla (E_s = 200 GPa) güçlendirilmiştir. Kolon kesiti 300 mm × 300 mm'dir ve 1200 kN eksenel yük taşır. Beton ve çelikteki gerilmeleri bulunuz.
= A_b = 300·300 − 2000 = 88 000 mm². Uygunluk: ε_b = ε_s ⇒ σ_s = (E_s/E_b)σ_b = nσ_b, n = 8. Denge: σ_bA_b + σ_sA_s = P ⇒ σ_b(88 000 + 8·2000) = 1 200 000 ⇒ σ_b = 1 200 000/104 000 ≈ **11,5 MPa** (basma); σ_s = 8·11,5 ≈ **92,3 MPa** (basma). Çelik, alanın %2,2'si olmasına karşın yükün ~%15'ini taşır. Puanlama: alanlar 1, uygunluk 2, denge 2, gerilmeler 2. {{neden: Toplam kolon alanından çelik donatı alanını çıkar ¦ Beton ve çeliğin birim kısalmalarını eşitle ¦ Hooke yasasıyla gerilmeleri modül oranıyla ilişkilendir ¦ Beton ve çelik kuvvetleri toplamını dış yüke eşitle ¦ σ_s ifadesini ve alanları denge denklemine yerleştir ¦ Denklemden beton gerilmesini çek ¦ Beton gerilmesini modül oranıyla çarp}}
> Dönüştürülmüş kesit yöntemi (8. hafta) aynı mantığa dayanır.

? klasik
İki ucu ankastre, kademeli bir çubuğun AB kısmı alüminyumdan (L = 300 mm, A = 600 mm², E = 70 GPa, α = 23×10⁻⁶), BC kısmı çelikten (L = 200 mm, A = 300 mm², E = 200 GPa, α = 12×10⁻⁶) yapılmıştır. Sıcaklık 40 °C artarsa mesnet tepkisini ve her kısımdaki gerilmeyi bulunuz.
= Serbest uzama: 23×10⁻⁶·40·300 + 12×10⁻⁶·40·200 = 0,276 + 0,096 = **0,372 mm**. Engellenmiş: R[300/(600·70 000) + 200/(300·200 000)] = R(7,143×10⁻⁶ + 3,333×10⁻⁶) = R·1,0476×10⁻⁵ = 0,372 ⇒ **R ≈ 35,5 kN** (basma). σ_Al = −35 500/600 ≈ **−59,2 MPa**, σ_çelik = −35 500/300 ≈ **−118,4 MPa**. Puanlama: serbest uzama 2, uygunluk 2, R 2, gerilmeler 1. {{neden: Alüminyum ve çeliğin serbest ısıl uzamalarını topla ¦ İki kısmın mekanik kısalmaları toplamını serbest uzamaya eşitle ¦ Denklemden R mesnet tepkisini çek ¦ Basma tepkisini her kısmın kendi alanına böl}}
> Seri bağlı kısımlarda kuvvet aynı, gerilmeler alanlarla ters orantılıdır.

? klasik
Kademeli bir çelik çubuk (E = 200 GPa) 400 mm uzunluğunda 30 mm çaplı ve 600 mm uzunluğunda 20 mm çaplı iki kısımdan oluşur; serbest ucuna 40 kN çekme kuvveti uygulanıyor. Her kısımdaki gerilmeyi ve toplam uzamayı bulunuz.
= A₁ = π·15² = 706,9 mm², A₂ = π·10² = 314,2 mm². σ₁ = 40 000/706,9 ≈ **56,6 MPa**, σ₂ = 40 000/314,2 ≈ **127,3 MPa**. δ = (P/E)(L₁/A₁ + L₂/A₂) = (40 000/200 000)(400/706,9 + 600/314,2) = 0,2·(0,566 + 1,910) ≈ **0,495 mm**. Puanlama: alanlar 1, gerilmeler 2, uzama formülü 2, sonuç 2. {{neden: İki kademenin dairesel kesit alanlarını yarıçaplardan bul ¦ Çekme kuvvetini her kademenin kesit alanına böl ¦ İki kademenin eksenel uzamalarını ortak P/E parantezinde topla}}
> İnce kısım uzamanın büyük bölümünü oluşturur.

? klasik
Bir sıcaklık değişiminde iki ucu ankastre çelik çubuktaki basma gerilmesinin 120 MPa'yı geçmemesi isteniyor (E = 200 GPa, α = 12×10⁻⁶ /°C). İzin verilen en büyük sıcaklık artışını bulunuz. Çubuk montajda 0,5 mm boşlukla yerleştirilseydi (L = 2 m) bu sınır kaç °C olurdu?
= Tam engellenmiş: |σ| = EαΔT ≤ 120 ⇒ ΔT ≤ 120/(200 000·12×10⁻⁶) = **50 °C**. Boşluklu: önce boşluk kapanır: ΔT₀ = 0,5/(12×10⁻⁶·2000) ≈ 20,8 °C; sonra gerilme oluşur: Eα(ΔT − 20,8) ≤ 120 ⇒ ΔT ≤ 20,8 + 50 = **70,8 °C**. Puanlama: tam engellenmiş 3, boşluk kapanma 2, toplam sınır 2. {{neden: Isıl basma gerilmesini izin verilen sınırla kısıtla ¦ Eşitsizlikten izin verilen sıcaklık artışını çek ¦ Serbest ısıl uzamayı boşluğa eşitleyip ΔT₀ değerini bul ¦ Boşluk kapandıktan sonraki sıcaklık artışıyla gerilmeyi sınırla ¦ Boşluk kapatma sıcaklığına tam engellenmiş sınırı ekle}}
> Genleşme boşluğu izin verilen sıcaklık aralığını büyütür.
