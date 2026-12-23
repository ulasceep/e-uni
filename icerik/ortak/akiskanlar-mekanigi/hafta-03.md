# 3. Hafta: Basınç ve Akışkan Statiği

## kolay

? coktan
Açık bir su deposunda (ρ = 1000 kg/m³, g = 9,81 m/s²) 5 m derinlikteki gösterge basıncı kaç kPa'dır?
- 5
- 9,81
* 49,05
- 98,1
- 150,4
> P = ρgh = 1000·9,81·5 = 49 050 Pa. {{neden: Hidrostatik basınç bağıntısını uygula}}

? coktan
Atmosfer basıncı 100 kPa olan bir yerde gösterge basıncı 250 kPa okunuyor. Mutlak basınç kaç kPa'dır?
- 150
- 250
* 350
- 2,5
- 100
> P_mutlak = P_gösterge + P_atm. {{neden: Mutlak basınç ile gösterge basıncı arasındaki ilişkiyi yaz}}

? coktan
Atmosfer basıncı 95 kPa olan bir yerde vakum ölçer 40 kPa gösteriyor. Mutlak basınç kaç kPa'dır?
- 135
* 55
- 40
- 95
- −40
> P_mutlak = P_atm − P_vakum = 95 − 40 = 55 kPa. {{neden: Atmosfer basıncından vakum basıncını çıkar}}

? coktan
Bir hidrolik krikoda büyük pistonun alanı küçük pistonun 20 katıdır. Küçük pistona 300 N uygulanırsa büyük piston (aynı seviyede) kaç N kaldırır?
- 15
- 300
- 1500
* 6000
- 12 000
> F₂ = F₁·A₂/A₁ = 300·20. {{neden: Pascal ilkesiyle büyük pistondaki kuvveti oranla}}

? coktan
Durgun bir akışkanın bir noktasındaki basınç için hangisi doğrudur?
- Yalnızca düşey yönde etkir
- Yatay yönde sıfırdır
* Her yönde aynı büyüklüktedir
- Yalnızca kabın tabanına etkir
- Akışkanın hızına bağlıdır
> Pascal yasası: durgun akışkanda basınç yönden bağımsızdır.

? dy
Durgun bir sıvıda aynı yatay düzlemde bulunan ve aynı sıvıyla bağlantılı iki noktanın basıncı eşittir.
= doğru
> Hidrostatikte basınç yalnızca düşey konuma bağlıdır.

? dy
Kaptaki sıvı yüksekliği aynı kalmak şartıyla kabın şekli genişledikçe taban basıncı artar.
= yanlış
> Taban basıncı yalnızca derinliğe bağlıdır (hidrostatik paradoks).

? dy
Barometrede cıva kullanılmasının temel nedeni yoğunluğunun büyük olması sayesinde kısa bir sütunun yeterli olmasıdır.
= doğru
> Su barometresi için yaklaşık 10,3 m sütun gerekirdi.

? klasik
Atmosfer basıncının 101 kPa olduğu bir yerde açık bir su havuzunda 8 m derinlikteki gösterge ve mutlak basınçları bulunuz (ρ = 1000 kg/m³, g = 9,81 m/s²).
= P_gösterge = ρgh = 1000·9,81·8 = 78 480 Pa ≈ 78,5 kPa; P_mutlak = 78,48 + 101 ≈ 179,5 kPa. Puanlama: gösterge 3, mutlak 3. {{neden: Hidrostatik bağıntıyla gösterge basıncını bul ¦ Gösterge basıncına atmosfer basıncını ekleyip mutlak basıncı bul}}
> Açık kapta yüzey basıncı atmosfer basıncıdır.

? klasik
Bir cıvalı barometre 740 mm okumaktadır (ρ_Hg = 13 600 kg/m³, g = 9,81 m/s²). Atmosfer basıncını kPa cinsinden bulunuz.
= P_atm = ρgh = 13 600·9,81·0,74 ≈ 98 728 Pa ≈ 98,7 kPa. Puanlama: bağıntı 3, sonuç 3. {{neden: Barometre sütun yüksekliğini hidrostatik basınç bağıntısına koy}}
> Tüpün üst kısmındaki basınç sıfır kabul edilir.

? klasik
Bir tankta 2 m su (ρ = 1000 kg/m³) üzerinde 1,5 m yağ (SG = 0,8) bulunmaktadır; tank atmosfere açıktır. Tank tabanındaki gösterge basıncını bulunuz.
= P = ρ_yağ g h_yağ + ρ_su g h_su = 800·9,81·1,5 + 1000·9,81·2 = 11 772 + 19 620 = 31 392 Pa ≈ 31,4 kPa. Puanlama: her katman 2, toplam 2. {{neden: Yağ ve su katmanlarının hidrostatik basınçlarını topla}}
> Katmanların ρgh katkıları toplanır.

? klasik
Bir gaz tankına bağlı, bir ucu atmosfere açık U-borulu su manometresinde seviye farkı 25 cm'dir. Atmosfer basıncı 100 kPa ise tanktaki gazın mutlak basıncını bulunuz.
= P_gaz = P_atm + ρgh = 100 + 1000·9,81·0,25/1000 ≈ 102,45 kPa. Puanlama: bağıntı 3, sonuç 3. {{neden: Atmosfer basıncına su sütunu basıncını ekle}}
> Gaz sütununun katkısı ihmal edilir.

? klasik
Mutlak, gösterge ve vakum basıncını tanımlayınız ve aralarındaki ilişkileri yazınız.
= Mutlak basınç mutlak vakuma göre ölçülen gerçek basınçtır. Gösterge basıncı yerel atmosfer basıncına göre ölçülür: P_gösterge = P_mutlak − P_atm. Vakum basıncı atmosferin altındaki basınçlar için P_vakum = P_atm − P_mutlak'tır. Puanlama: her tanım 2.
> Hesaplarda (özellikle ideal gaz) mutlak basınç kullanılır.

? klasik
Küçük pistonun çapı 3 cm, büyük pistonun çapı 15 cm olan bir krikoda küçük pistona 200 N uygulanıyor. Pistonlar aynı seviyede kabul edilerek kaldırılabilecek yükü bulunuz. Küçük piston 25 cm itildiğinde büyük piston ne kadar yükselir?
= F₂ = F₁(D₂/D₁)² = 200·(15/3)² = 5000 N. Sıvı hacmi korunur: A₁s₁ = A₂s₂ ⇒ s₂ = 25·(3/15)² = 1 cm. Puanlama: kuvvet 3, yol 3. {{neden: Pascal ilkesiyle kuvveti bul ve hacim korunumunu yaz ¦ Hacim korunumu denkleminden büyük pistonun yolunu çek}}
> Kuvvet kazanılırken yol kaybedilir; iş korunur.

? klasik
300 kPa'lık bir gösterge basıncını su sütunu ve cıva sütunu yüksekliği (basınç yükü) olarak ifade ediniz (ρ_su = 1000, ρ_Hg = 13 600 kg/m³).
= h_su = P/(ρ_su g) = 300 000/(1000·9,81) ≈ 30,6 m; h_Hg = 300 000/(13 600·9,81) ≈ 2,25 m. Puanlama: her biri 3. {{neden: Basıncı suyun özgül ağırlığına bölerek basınç yükünü bul ¦ Basıncı cıvanın özgül ağırlığına bölerek basınç yükünü bul}}
> Basınç yükü akışkan cinsine bağlıdır.

## orta

? coktan
Su taşıyan bir borunun iki noktası arasına bağlı cıvalı diferansiyel manometrede seviye farkı 15 cm'dir. Noktalar aynı yükseklikte ise basınç farkı yaklaşık kaç kPa'dır?
- 20,0
- 1,47
* 18,5
- 13,3
- 21,5
> ΔP = (ρ_Hg − ρ_su)gh = 12 600·9,81·0,15 ≈ 18 541 Pa. {{neden: Cıvalı diferansiyel manometre bağıntısını uygula}}

? coktan
Yatayla 20° açı yapan eğik bir manometrede yağ (SG = 0,8) kol boyunca 25 cm ilerliyor. Ölçülen basınç farkı yaklaşık kaç Pa'dır?
- 1962
- 1844
* 671
- 335
- 2452
> ΔP = ρgL sin θ = 800·9,81·0,25·sin 20° ≈ 671 Pa. {{neden: Eğik manometrede düşey yüksekliği sinüsle ifade edip basıncı bul}}

? coktan
Deniz seviyesinde 101,325 kPa ve sabit T = 288 K kabulüyle 2000 m yükseklikte atmosfer basıncı yaklaşık kaç kPa'dır (R = 287 J/kg·K)?
- 81,7
* 79,9
- 90,0
- 71,0
- 77,8
> P = P₀ exp(−gz/RT) = 101,325·exp(−9,81·2000/(287·288)) ≈ 79,9 kPa. {{neden: İzotermal atmosfer basınç bağıntısına verilenleri koy}}

? coktan
Bir binanın tabanında barometre 760 mmHg, çatısında 740 mmHg okuyor. Hava yoğunluğu 1,2 kg/m³ ise binanın yüksekliği yaklaşık kaç m'dir?
- 113
- 200
* 227
- 340
- 453
> H = ρ_Hg Δh/ρ_hava = 13 600·0,02/1,2 ≈ 227 m. {{neden: Cıva sütunu farkını hava sütunu basıncına eşitleyip yüksekliği çek}}

? coktan
Deniz suyunda (ρ = 1025 kg/m³) gösterge basıncının 1 MPa olduğu derinlik yaklaşık kaç m'dir?
- 10,2
- 97,6
* 99,5
- 102
- 1000
> h = P/(ρg) = 10⁶/(1025·9,81) ≈ 99,5 m. {{neden: Hidrostatik basınç bağıntısından derinliği yalnız bırak}}

? dy
Diferansiyel manometrede borudaki akışkanın yoğunluğu manometre sıvısının yoğunluğuna yaklaştıkça aynı basınç farkı için okunan seviye farkı büyür.
= doğru
> h = ΔP/((ρ_m − ρ)g); payda küçüldükçe h büyür.

? dy
Eğik manometrede eğim açısı küçüldükçe aynı basınç farkı için kol boyunca okunan uzunluk kısalır.
= yanlış
> L = h/sin θ; açı küçüldükçe L uzar ve hassasiyet artar.

? dy
Birkaç metrelik bir gaz tankında basıncın yükseklikle değişimi genellikle ihmal edilir.
= doğru
> Gazın yoğunluğu küçük olduğundan ρgh terimi ihmal edilebilir.

? klasik
Yağ (SG = 0,88) taşıyan bir borudaki A noktası cıvalı bir U-boruya bağlıdır. A'dan başlayarak yağ içinde 0,2 m aşağı inilip cıva içinde 0,35 m yukarı çıkılarak atmosfere açık uca ulaşılıyor. A noktasının gösterge basıncını bulunuz.
= P_A + ρ_yağ g(0,2) − ρ_Hg g(0,35) = 0 (gösterge) ⇒ P_A = 13 600·9,81·0,35 − 880·9,81·0,2 = 46 696 − 1726,6 ≈ 44 969 Pa ≈ 45,0 kPa. Puanlama: denklem 3, sayısal sonuç 3. {{neden: A noktasından açık uca hidrostatik basınç dengesini yaz ¦ Denklemden A noktasının gösterge basıncını çek}}
> Aşağı inerken +ρgh, yukarı çıkarken −ρgh.

? klasik
Kapalı bir tankta 3 m derinliğinde su ve üzerinde basınçlı hava vardır. Tank tabanındaki gösterge 60 kPa okuyor. Havanın gösterge basıncını bulunuz.
= P_taban = P_hava + ρgh ⇒ P_hava = 60 − 1000·9,81·3/1000 = 60 − 29,43 = 30,57 kPa (gösterge). Puanlama: bağıntı 3, sonuç 3. {{neden: Taban basıncını hava ve su basınçlarının toplamı olarak yaz ¦ Taban basıncından su sütunu basıncını çıkar}}
> Yüzey basıncı tüm sıvıya iletilir.

? klasik
Su taşıyan A ve B borularına bağlı cıvalı bir diferansiyel manometrede, B borusu A'dan 0,5 m yüksektedir. A'dan su içinde 0,4 m aşağı inilip cıva arayüzüne ulaşılıyor; cıva diğer kolda 0,2 m yukarıdadır ve bu koldan su içinde B'ye çıkılıyor. P_A − P_B'yi bulunuz.
= Cıvanın üst seviyesi A'dan 0,2 m aşağıda; B'ye kadar su içinde 0,2 + 0,5 = 0,7 m çıkılır. P_A + ρ_w g(0,4) − ρ_Hg g(0,2) − ρ_w g(0,7) = P_B ⇒ P_A − P_B = 13 600·9,81·0,2 + 1000·9,81·0,3 ≈ 26 683 + 2943 ≈ 29 626 Pa ≈ 29,6 kPa. Puanlama: geometri 2, denklem 2, sonuç 2. {{neden: A borusundan B borusuna manometre basınç dengesini yaz ¦ Terimleri düzenleyip iki boru arasındaki basınç farkını bul}}
> Kot farkı sonucu doğrudan etkiler.

? klasik
Eğik manometrenin neden kullanıldığını açıklayınız. 30° eğimli bir su manometresinde kol boyunca 20 cm okunduğunda ölçülen basınç farkını bulunuz.
= Küçük basınç farklarında düşey seviye farkı çok küçük olup okuma hatası büyüktür. Eğik kolda h = L sin θ olduğundan aynı h daha uzun bir L'ye karşılık gelir, okuma hassasiyeti 1/sin θ kat artar. ΔP = ρgL sin θ = 1000·9,81·0,2·0,5 ≈ 981 Pa. Puanlama: açıklama 3, hesap 3. {{neden: Eğik manometre basınç farkı bağıntısına verilenleri koy}}
> 30°'de hassasiyet iki katına çıkar.

? klasik
Durgun bir akışkanda dx, dy, dz boyutlarındaki bir eleman için kuvvet dengesini yazarak hidrostatik denklem dP/dz = −ρg'yi türetiniz.
= Yatayda yalnızca basınç kuvvetleri var ⇒ ∂P/∂x = ∂P/∂y = 0. Düşeyde (z yukarı): P dx dy − (P + (∂P/∂z)dz)dx dy − ρg dx dy dz = 0 ⇒ ∂P/∂z = −ρg. P yalnızca z'ye bağlı olduğundan dP/dz = −ρg. Puanlama: yatay denge 2, düşey denge 3, sonuç 1. {{neden: Yatay doğrultuda kütle kuvveti olmadığını belirt ¦ Yatay kuvvet dengesinden basınç türevlerinin sıfır olduğunu çıkar ¦ Düşey doğrultuda basınç ve ağırlık kuvvetlerini dengele ¦ Eleman hacmine bölerek düşey basınç gradyanını bul ¦ }}
> Eksi işareti yukarı çıktıkça basıncın azaldığını gösterir.

? klasik
İzotermal atmosfer kabulüyle P = P₀ exp(−gz/RT) bağıntısını türetiniz. P₀ = 101,325 kPa, T = 288 K için 3000 m yükseklikteki basıncı bulunuz (R = 287 J/kg·K).
= dP/dz = −ρg ve ρ = P/(RT) ⇒ dP/P = −(g/RT)dz. İntegral: ln(P/P₀) = −gz/(RT) ⇒ P = P₀ exp(−gz/RT). Sayısal: P = 101,325·exp(−9,81·3000/(287·288)) ≈ 71,0 kPa. Puanlama: türetme 4, sonuç 2. {{neden: Hidrostatik denklemi ve ideal gaz yoğunluk bağıntısını yaz ¦ Yoğunluğu yerine koyup değişkenleri basınç ve yükseklik olarak ayır ¦ İki tarafın belirli integralini al ¦ Logaritmadan kurtulup üstel biçime geç ¦ Verilen sayısal değerleri türetilen bağıntıya koy}}
> Gerçek atmosferde sıcaklık yükseklikle değiştiğinden sonuç yaklaşıktır.

? klasik
Bir araç kaldırıcıda 20 kN'luk araç çapı 30 cm olan büyük piston üzerindedir. Çapı 3 cm olan küçük piston, büyük pistondan 1,2 m yüksekte bulunuyor. Hidrolik yağ SG = 0,9'dur. Dengeyi sağlamak için küçük pistona uygulanması gereken kuvveti bulunuz ve yükseklik farkı ihmal edilseydi bulunacak değerle karşılaştırınız.
= A₂ = π·0,3²/4 ≈ 0,07069 m², P₂ = 20 000/0,07069 ≈ 282,9 kPa. Küçük piston 1,2 m yukarıda: P₁ = P₂ − ρgh = 282 942 − 900·9,81·1,2 ≈ 272 347 Pa. A₁ = π·0,03²/4 ≈ 7,069×10⁻⁴ m² ⇒ F₁ ≈ 192,5 N. Yükseklik ihmal edilirse F₁ = 20 000/100 = 200 N. Puanlama: P₂ 2, kot düzeltmesi 2, F₁ ve karşılaştırma 2. {{neden: Büyük piston alanını ve altındaki sıvı basıncını bul ¦ Kot farkı kadar hidrostatik basıncı çıkarıp küçük piston basıncını bul ¦ Küçük pistonun kesit alanını bul ¦ Küçük piston kuvvetini bulup kot ihmaliyle karşılaştır}}
> Yükseklik farkı yaklaşık %4 fark yaratır.

## zor

? coktan
Tatlı su (ρ = 1000 kg/m³) ve deniz suyu (ρ = 1035 kg/m³) taşıyan iki boru, cıvalı ve hava bölmeli bir çift U-boruyla bağlıdır. Tatlı su borusundan su içinde 0,6 m aşağı inilip cıva içinde 0,1 m yukarı çıkılıyor, hava bölmesinden (ihmal) geçilip deniz suyu içinde 0,4 m aşağı inilerek deniz suyu borusuna ulaşılıyor. P_tatlı − P_deniz yaklaşık kaç kPa'dır?
- −3,39
- 13,3
* 3,39
- 9,89
- 1,02
> P₁ + ρ_w g(0,6) − ρ_Hg g(0,1) + ρ_s g(0,4) = P₂ ⇒ P₁ − P₂ = −5886 + 13 342 − 4061 ≈ 3394 Pa. {{neden: Tatlı su borusundan deniz suyu borusuna basınç dengesini yaz ¦ Terimleri düzenleyip iki boru arasındaki basınç farkını bul}}

? coktan
İki su borusu arasına bağlı ters U-borunun üst kısmında yağ (SG = 0,8) vardır; borular aynı seviyededir ve su–yağ arayüzleri arasındaki seviye farkı 30 cm'dir. Basınç farkı kaç Pa'dır?
- 2354
- 2943
* 588,6
- 294
- 5297
> ΔP = (ρ_su − ρ_yağ)gh = 200·9,81·0,3 ≈ 588,6 Pa. {{neden: Ters U-boru manometresi için basınç farkı bağıntısını uygula}}

? coktan
Troposferde sıcaklık T = T₀ − Bz ile azalıyor (T₀ = 288,15 K, B = 0,0065 K/m). Deniz seviyesinde 101,325 kPa ise 5000 m'de basınç yaklaşık kaç kPa'dır?
- 56,0
* 54,0
- 61,6
- 49,2
- 70,1
> P = P₀(1 − Bz/T₀)^(g/RB), g/(RB) ≈ 5,26 ⇒ P ≈ 54,0 kPa. {{neden: Doğrusal sıcaklık profilli atmosfer bağıntısında üssü bul ¦ Verilen irtifa değerini bağıntıda yerine koy}}

? coktan
Bir güneş havuzunda tuzlu suyun yoğunluğu derinlikle ρ = ρ₀(1 + ah) biçiminde artıyor (ρ₀ = 1000 kg/m³, a = 0,02 m⁻¹). 5 m derinlikteki gösterge basıncı yaklaşık kaç kPa'dır?
- 49,1
* 51,5
- 54,0
- 53,9
- 46,6
> P = ∫ρg dh = ρ₀g(H + aH²/2) = 1000·9,81·(5 + 0,25) ≈ 51,5 kPa. {{neden: Değişken yoğunluğu derinlik boyunca integre ederek basıncı bul}}

? coktan
Kapalı bir tankta en üstte 25 kPa (gösterge) basınçlı hava, altında 1 m yağ (SG = 0,8) ve en altta 2 m su bulunmaktadır. Tank tabanındaki gösterge basıncı yaklaşık kaç kPa'dır?
- 44,6
- 27,5
* 52,5
- 54,4
- 32,8
> P = 25 + 800·9,81·1/1000 + 1000·9,81·2/1000 ≈ 52,5 kPa. {{neden: Hava, yağ ve su katmanlarının basınçlarını kPa cinsinden topla}}

? dy
İzotermal atmosfer modeli, sıcaklığın yükseklikle azaldığı troposferde 5000 m için basıncı biraz fazla tahmin eder.
= doğru
> İzotermal (288 K): ≈ 56,0 kPa; doğrusal sıcaklık modeli: ≈ 54,0 kPa. Soğuyan hava daha yoğundur ve basınç daha hızlı düşer.

? dy
Ters U-borulu diferansiyel manometrede kullanılan sıvı ölçülen akışkandan daha yoğun olmalıdır.
= yanlış
> Ters U-boruda üstte kalan sıvı ölçülen akışkandan daha hafif olmalıdır (hava, yağ).

? dy
Basınç skaler bir büyüklüktür; bir yüzeye etkiyen basınç kuvveti ise yüzeye dik yönlü bir vektördür.
= doğru
> F = PA yüzey normali yönünde etkir.

? klasik
Bir güneş havuzunda tuzlu suyun yoğunluğu ρ = ρ₀(1 + ah) ile değişiyor (h: serbest yüzeyden derinlik). Gösterge basıncının derinlikle değişimini türetiniz ve ρ₀ = 1000 kg/m³, a = 0,02 m⁻¹, H = 5 m için sonucu sabit yoğunluk (ρ₀) kabulüyle karşılaştırınız.
= dP/dh = ρg = ρ₀g(1 + ah). İntegral: P(h) = ρ₀g(h + ah²/2). H = 5 m'de P = 1000·9,81·(5 + 0,25) ≈ 51 503 Pa ≈ 51,5 kPa. Sabit yoğunlukla P = 1000·9,81·5 = 49 050 Pa. Fark ≈ 2,45 kPa (yaklaşık %5). Puanlama: türetme 3, sonuç 2, karşılaştırma 1. {{neden: Hidrostatik basınç değişimini derinliğe bağlı yoğunlukla yaz ¦ Derinlik boyunca integre ederek basınç fonksiyonunu bul ¦ Verilen derinlik için gösterge basıncını bul ¦ Sabit yoğunluk kabulüyle basıncı ayrıca bul}}
> Değişken yoğunlukta ρgh doğrudan kullanılamaz; integral alınır.

? klasik
Troposferde sıcaklığın T = T₀ − Bz ile azaldığını kabul ederek P = P₀(1 − Bz/T₀)^(g/RB) bağıntısını türetiniz. T₀ = 288,15 K, B = 0,0065 K/m, P₀ = 101,325 kPa için 5000 m'deki basıncı bulunuz.
= dP/dz = −ρg = −Pg/(R(T₀ − Bz)). dP/P = −(g/R) dz/(T₀ − Bz). İntegral: ln(P/P₀) = (g/(RB)) ln((T₀ − Bz)/T₀) ⇒ P = P₀(1 − Bz/T₀)^(g/RB). g/(RB) = 9,81/(287·0,0065) ≈ 5,26. P = 101,325·(1 − 0,0065·5000/288,15)^5,26 ≈ 54,0 kPa. Puanlama: türetme 4, sonuç 2. {{neden: Hidrostatik denklemde ideal gaz yoğunluğu ve sıcaklık profilini yerine koy ¦ Değişkenleri basınç ve yükseklik olarak ayır ¦ İki tarafın belirli integralini al ¦ Logaritma özellikleriyle basınç bağıntısını düzenle ¦ Üs katsayısının sayısal değerini bul ¦ Verilen irtifayı türetilen bağıntıda yerine koy}}
> Standart atmosfer tabloları bu modele dayanır.

? klasik
Tatlı su ve deniz suyu (ρ = 1035 kg/m³) taşıyan iki boru çift U-boruyla bağlıdır. Tatlı su borusundan su içinde 0,6 m aşağı inilip cıvaya, cıvada 0,1 m yukarı çıkılıp hava bölmesine, oradan deniz suyunda 0,4 m aşağı inilip deniz suyu borusuna ulaşılıyor. Hava sütununu ihmal ederek basınç farkını bulunuz. Hava yerine yağ (SG = 0,72) kullanılsaydı ve yağ sütunu 0,7 m olsaydı (yukarı çıkılarak) sonuç ne olurdu?
= Hava ihmal: P₁ + ρ_w g(0,6) − ρ_Hg g(0,1) + ρ_s g(0,4) = P₂ ⇒ P₁ − P₂ = −5886 + 13 342 − 4061 ≈ 3394 Pa. Yağ ile, yağ sütunu yukarı çıkıldığından −ρ_yağ g(0,7) terimi eklenir: P₁ − P₂ = 3394 + 720·9,81·0,7 ≈ 3394 + 4944 ≈ 8338 Pa. Puanlama: ilk durum 3, ikinci durum 3. {{neden: Birinci borudan ikinci boruya hidrostatik basınç dengesini yaz ¦ Terimleri toplayarak iki boru arasındaki basınç farkını bul}}
> Hava sütunu gerçekte küçük bir katkı yapar; ihmal edilmesi kabul gereğidir.

? klasik
Kapalı bir tankta üstte 25 kPa (gösterge) hava, altında 1 m yağ (SG = 0,8), en altta 2 m su vardır. (a) Taban basıncını bulunuz. (b) Tabana bağlı atmosfere açık bir piyezometre tüpünde su tabandan ne kadar yükselir? (c) Yağ katmanının alt kısmına bağlı bir piyezometre tüpünde yağ, yağ–su arayüzünden ne kadar yükselir?
= (a) P_taban = 25 000 + 800·9,81·1 + 1000·9,81·2 = 25 000 + 7848 + 19 620 = 52 468 Pa ≈ 52,5 kPa. (b) h = 52 468/(1000·9,81) ≈ 5,35 m. (c) Arayüzde P = 25 000 + 7848 = 32 848 Pa; h = 32 848/(800·9,81) ≈ 4,19 m. Puanlama: (a) 2, (b) 2, (c) 2. {{neden: Hava, yağ ve su basınçlarını toplayıp taban basıncını bul ¦ Taban basıncını suyun özgül ağırlığına bölerek yüksekliği bul ¦ Arayüzdeki basıncı hava ve yağ basınçlarından bul ¦ Arayüz basıncını yağın özgül ağırlığına bölerek yüksekliği bul}}
> Piyezometre o noktadaki basıncı ilgili akışkanın sütun yüksekliği olarak gösterir.

? klasik
Basıncın durgun bir akışkanda yönden bağımsız olduğunu küçük bir kama elemanı üzerinde kuvvet dengesiyle gösteriniz.
= Kalınlığı dy, kenarları dx, dz ve eğik kenarı dl olan kama (eğik kenar yatayla θ açılı, dx = dl cos θ, dz = dl sin θ). x yönü: P_x dy dz − P_n dy dl sin θ = 0 ⇒ P_x = P_n. z yönü: P_z dx dy − P_n dy dl cos θ − ρg dx dy dz/2 = 0 ⇒ P_z − P_n = ρg dz/2. dz → 0 iken P_z = P_n. θ keyfi olduğundan basınç her yönde aynıdır. Puanlama: geometri 2, x dengesi 2, z dengesi ve limit 2. {{neden: Yatay denge sonucunu yaz ve düşey kuvvet dengesini kur ¦ Düşey denklemi sadeleştirip dz sıfıra giderken limiti al}}
> Ağırlık terimi daha yüksek mertebeden küçüktür.

? klasik
Bir hidrolik preste küçük pistona kaldıraçla kuvvet uygulanıyor. Kaldıraçta uygulanan el kuvveti 150 N, kaldıraç oranı 6'dır; küçük piston çapı 2 cm, büyük piston çapı 12 cm'dir; pistonlar aynı seviyededir. Prese uygulanan kuvveti ve sistemdeki gösterge basıncını bulunuz.
= Küçük pistona kuvvet F₁ = 150·6 = 900 N. A₁ = π·0,02²/4 ≈ 3,142×10⁻⁴ m² ⇒ P = 900/3,142×10⁻⁴ ≈ 2,865 MPa. F₂ = F₁(D₂/D₁)² = 900·36 = 32 400 N ≈ 32,4 kN. Puanlama: F₁ 2, P 2, F₂ 2. {{neden: Kaldıraç oranıyla küçük piston kuvvetini, çaptan alanını bul ¦ Kuvveti alana bölerek sistemdeki gösterge basıncını bul ¦ Pascal ilkesiyle büyük pistondaki kuvveti çap oranından bul}}
> Toplam mekanik kazanç 6·36 = 216'dır.
