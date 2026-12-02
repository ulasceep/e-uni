# 8. Hafta: Kontrol Hacimleri II: Diğer Cihazlar ve Zamana Bağlı Akış

## kolay

? coktan
Adyabatik bir kısılma vanasında hangi özellik sabit kalır?
- Basınç
- Sıcaklık
* Entalpi
- Özgül hacim
- Kuruluk derecesi
> h₁ = h₂ (izentalpik süreç).

? coktan
İdeal bir gaz kısılma vanasından geçerken sıcaklığı nasıl değişir?
- Artar
- Azalır
- Sıfıra iner
* Değişmez
- Basınçla orantılı artar
> İdeal gazda h = h(T); h sabit ⇒ T sabit.

? coktan
İki akışın karışmadan ısı alışverişi yaptığı cihaz hangisidir?
- Karışma odası
- Kısılma vanası
- Lüle
- Türbin
* Isı değiştirici
> Örnek: kondenser, radyatör.

? coktan
Buzdolaplarında basıncı düşürmek için kullanılan eleman hangisidir?
* Kılcal boru (kısılma elemanı)
- Kompresör
- Kondenser
- Türbin
- Difüzör
> Kısılma sonucunda soğutucu akışkanın sıcaklığı büyük ölçüde düşer.

? coktan
Adyabatik bir karışma odasında iki akış karışıyor. Enerji dengesi hangisidir?
- ṁ₁h₁ = ṁ₂h₂
* ṁ₁h₁ + ṁ₂h₂ = ṁ₃h₃
- h₁ + h₂ = h₃
- ṁ₁ + ṁ₂ = h₃
- ṁ₃h₃ = 0
> ṁ₃ = ṁ₁ + ṁ₂.

? coktan
Vakumlu, adyabatik bir tank 300 K'deki hava hattından doldurulursa son sıcaklık yaklaşık kaç K olur (k = 1,4)?
- 300
- 214
* 420
- 600
- 350
> T₂ = kT_hat.

? dy
Bir kısılma vanasında akışkanın sıcaklığı her zaman sabit kalır.
= yanlış
> Yalnızca ideal gazlarda sabittir; gerçek akışkanlarda genellikle düşer.

? dy
Isı değiştiricinin tamamı kontrol hacmi seçilirse ve dışı yalıtılmışsa Q = 0 alınır.
= doğru
> Isı yalnızca iki akış arasında, kontrol hacminin içinde aktarılır.

? dy
Düzgün akış varsayımında kontrol hacmindeki hal zamanla değişebilir ama her an düzgündür.
= doğru
> Zamana bağlı akış analizinin temel varsayımı.

? dy
Karışma odasında çıkış basıncı genellikle giriş basınçlarına yaklaşık eşit alınır.
= doğru
> Karışma odalarında büyük basınç değişimi olmaz.

? klasik
Kısılma vanası için sürekli akış enerji denklemini sadeleştirerek h₁ = h₂ sonucunu elde ediniz. Hangi varsayımları kullandınız?
= q − w = Δh + Δke + Δpe. Varsayımlar: küçük cihaz/hızlı akış ⇒ q ≈ 0; hareketli parça yok ⇒ w = 0; Δke ve Δpe ihmal edilebilir ⇒ h₁ = h₂. Puanlama: genel denklem 2, varsayımlar 3, sonuç 2.
> Sıcaklık değişimi bu sonuçtan ve akışkanın özelliklerinden çıkar.

? klasik
Bir duşta 60 °C sıcak su ile 10 °C soğuk su karıştırılarak 40 °C'de 0,2 kg/s su elde edilecektir. Sabit özgül ısı varsayımıyla sıcak ve soğuk su debilerini bulunuz.
= ṁ_s(60 − 40) = ṁ_ç(40 − 10) ve ṁ_s + ṁ_ç = 0,2 ⇒ ṁ_s/ṁ_ç = 30/20 = 1,5 ⇒ ṁ_s = **0,12 kg/s**, ṁ_ç = **0,08 kg/s**. Puanlama: kütle 2, enerji 3, sonuç 2.
> Sıcak suyun verdiği ısı soğuk suyun aldığına eşittir.

? klasik
Elektrikli bir su ısıtıcısında 0,1 kg/s su 15 °C'den 60 °C'ye ısıtılıyor (c = 4,18). Isı kaybı ihmal edilirse gereken elektrik gücünü bulunuz.
= Ẇ_e = ṁcΔT = 0,1·4,18·45 ≈ **18,8 kW**. Puanlama: enerji dengesi 3, sonuç 2.
> Ani su ısıtıcıları bu nedenle yüksek güç ister.

? klasik
0,5 kg/s hava bir kanaldaki 15 kW'lık elektrikli ısıtıcıdan geçiyor; kanal çevreye 1 kW ısı kaybediyor (c_p = 1,005). Havanın sıcaklık artışını bulunuz.
= Ẇ_e,giriş − Q̇_kayıp = ṁc_pΔT ⇒ ΔT = 14/(0,5·1,005) ≈ **27,9 K**. Puanlama: denge 3, sonuç 2.
> Elektrik girişi iş olarak yazılır.

? klasik
80 °C ve 20 °C'deki su akışları adyabatik bir karışma odasında karıştırılarak 40 °C'de su elde ediliyor. Sabit özgül ısı varsayımıyla soğuk su debisinin sıcak su debisine oranını bulunuz.
= ṁ_s(80 − 40) = ṁ_ç(40 − 20) ⇒ ṁ_ç/ṁ_s = 40/20 = **2**. (Tablodaki h değerleriyle de ≈ 2,00 çıkar.) Puanlama: denge 3, sonuç 2.
> Sıkıştırılmış sıvıda h ≈ h_f@T.

## orta

? coktan
0,8 MPa'da doymuş sıvı R-134a (h = 95,47 kJ/kg) 0,12 MPa'ya kısılıyor (h_f = 22,49, h_fg = 214,48 kJ/kg). Çıkıştaki kuruluk derecesi yaklaşık kaçtır?
- 0,105
- 0,445
- 0,660
* 0,340
- 0,000
> x = (95,47 − 22,49)/214,48 ≈ 0,340.

? coktan
Bir kondenserde buhar 4479 kW ısı veriyor; soğutma suyu 20 °C'den 30 °C'ye ısınıyor (c = 4,18). Soğutma suyu debisi yaklaşık kaç kg/s'dir?
- 10,7
- 44,8
- 448
- 1070
* 107
> 4479/(4,18·10) ≈ 107 kg/s.

? coktan
Sıcak su 1 kg/s debiyle 80 °C'den 60 °C'ye soğurken 2 kg/s havayı 20 °C'den ısıtıyor (c_su = 4,18, c_p,hava = 1,005). Havanın çıkış sıcaklığı yaklaşık kaç °C'dir?
* 61,6
- 41,6
- 80,0
- 100,6
- 30,4
> Q̇ = 83,6 kW; ΔT_hava = 83,6/2,01 ≈ 41,6 ⇒ 61,6 °C.

? coktan
Kısılma kalorimetresi ne için kullanılır?
- Sıvıların yoğunluğunu ölçmek
* Islak buharın kuruluk derecesini belirlemek
- Gazların molar kütlesini bulmak
- Kızgın buharın hızını ölçmek
- Isı değiştirici verimini ölçmek
> Islak buhar kısılarak kızgın buhar bölgesine getirilir; P ve T ölçülerek h bulunur.

? dy
R-134a gibi soğutucu akışkanlar kısılırken sıcaklıkları önemli ölçüde düşer.
= doğru
> Kısmi buharlaşma sıcaklığı doyma sıcaklığına indirir.

? dy
Isı değiştiricide sıcak akışkanın verdiği ısı, soğuk akışkanın aldığı ısıdan her zaman büyüktür.
= yanlış
> Dışı yalıtılmış ısı değiştiricide eşittir.

? dy
Vakumlu bir tankın adyabatik doldurulmasında tanktaki gazın sıcaklığı hattaki gazın sıcaklığından yüksek olur.
= doğru
> Akış işi iç enerjiye dönüşür (T₂ = kT_hat, ideal gaz).

? klasik
0,8 MPa'da doymuş sıvı R-134a (h = 95,47 kJ/kg, T = 31,3 °C) bir kısılma vanasından 0,12 MPa'ya geçiyor (0,12 MPa: T_doy = −22,3 °C, h_f = 22,49, h_fg = 214,48 kJ/kg). (a) Çıkıştaki kuruluk derecesini, (b) sıcaklık düşüşünü bulunuz.
= (a) h₂ = h₁ = 95,47 ⇒ x₂ = (95,47 − 22,49)/214,48 ≈ **0,340**. (b) T₂ = −22,3 °C ⇒ ΔT ≈ 31,3 − (−22,3) = **53,6 °C** düşüş. Puanlama: (a) 4, (b) 3.
> Buzdolabının soğutma etkisi buradan başlar.

? klasik
2 MPa'daki ıslak buharın kuruluk derecesini ölçmek için buhar kısılma kalorimetresinde 100 kPa'ya kısılıyor ve 120 °C ölçülüyor (100 kPa, 120 °C: h = 2716,6 kJ/kg; 2 MPa: h_f = 908,5, h_fg = 1889,8 kJ/kg). Kuruluk derecesini bulunuz.
= h₁ = h₂ = 2716,6 ⇒ x₁ = (2716,6 − 908,5)/1889,8 ≈ **0,957**. Puanlama: izentalpik 3, x 4.
> Çıkışın kızgın buhar olması ölçümü mümkün kılar.

? klasik
200 kPa ve 200 °C'deki su buharı (h = 2870,7 kJ/kg), 20 °C'deki su (h = 84,1 kJ/kg) ile adyabatik bir karışma odasında karıştırılarak 80 °C'de su (h = 335,1 kJ/kg) elde ediliyor. Buhar debisi 1 kg/s ise gereken su debisini bulunuz.
= ṁ_b(h_b − h₃) = ṁ_su(h₃ − h_su) ⇒ ṁ_su = 1·(2870,7 − 335,1)/(335,1 − 84,1) ≈ **10,1 kg/s**. Puanlama: kütle 2, enerji 3, sonuç 2.
> Buharın gizli ısısı çok büyük olduğundan çok miktarda suyu ısıtır.

? klasik
Bir santral kondenserine 20 kPa'da kuruluk derecesi 0,95 olan buhar 2 kg/s debiyle girip doymuş sıvı olarak çıkıyor (20 kPa: h_f = 251,4, h_fg = 2357,5 kJ/kg). Soğutma suyu 20 °C'den 30 °C'ye ısınıyor (c = 4,18). (a) Aktarılan ısıyı, (b) soğutma suyu debisini bulunuz.
= h₁ = 251,4 + 0,95·2357,5 ≈ 2491,1 kJ/kg. (a) Q̇ = 2·(2491,1 − 251,4) ≈ **4479 kW**. (b) ṁ_su = 4479/(4,18·10) ≈ **107 kg/s**. Puanlama: h₁ 2, (a) 2, (b) 3.
> Santrallerin büyük soğutma suyu ihtiyacı buradan gelir.

? klasik
Sıcak su 1 kg/s debiyle bir ısı değiştiricide 80 °C'den 60 °C'ye soğuyarak 2 kg/s havayı 20 °C'den ısıtıyor (c_su = 4,18, c_p,hava = 1,005). Aktarılan ısıyı ve havanın çıkış sıcaklığını bulunuz.
= Q̇ = 1·4,18·20 = **83,6 kW**; T_hava,2 = 20 + 83,6/(2·1,005) ≈ **61,6 °C**. Puanlama: Q̇ 3, sıcaklık 3.
> Isı değiştiricide akışlar karışmaz.

## zor

? coktan
Vakumlu, adyabatik bir tank, 1 MPa ve 300 °C'deki buhar hattından (h = 3051,6 kJ/kg) 1 MPa'ya kadar dolduruluyor. Tanktaki buharın son iç enerjisi kaç kJ/kg'dır?
- 2793,7
- 2583
* 3051,6
- 3263
- 0
> m₁ = 0 ⇒ u₂ = h_hat.

? coktan
0,2 m³'lük adyabatik bir tankta 100 kPa, 300 K hava vardır; tank 600 kPa, 300 K'deki hattan 600 kPa'ya dolduruluyor. Son sıcaklık yaklaşık kaç K'dir?
- 300
- 420
- 450
* 394
- 1800
> m₂c_vT₂ − m₁c_vT₁ = (m₂ − m₁)c_pT_hat çözülürse T₂ ≈ 394 K.

? coktan
Zamana bağlı akış analizinde kütle dengesi nasıl yazılır?
- ṁ_giriş = ṁ_çıkış
- m₂ = m₁
- m_giriş = m₂
- m_çıkış = m₁
* m_giriş − m_çıkış = m₂ − m₁
> Kontrol hacmindeki kütle değişimi net girişe eşittir.

? dy
Vakumlu bir tank doldurulurken hattaki akışkanın akış işi tanktaki akışkanın iç enerjisine dönüşür.
= doğru
> Bu nedenle u₂ = h_hat (> u_hat).

? dy
Başlangıçta hava içeren bir tank doldurulduğunda son sıcaklık her zaman kT_hat olur.
= yanlış
> kT_hat yalnızca başlangıçta boş tank için geçerlidir; ilk kütle son sıcaklığı düşürür.

? klasik
Vakumlu, adyabatik ve rijit bir tank, 300 K'deki büyük bir hava hattından doldurulmaktadır (c_p = 1,005, c_v = 0,718). Enerji dengesini yazarak son sıcaklığın T₂ = kT_hat olduğunu gösterip değerini bulunuz.
= Kütle: m_g = m₂. Enerji (Q = W = 0, ke ihmal): m_g·h_hat = m₂u₂ ⇒ u₂ = h_hat ⇒ c_vT₂ = c_pT_hat ⇒ T₂ = (c_p/c_v)T_hat = 1,4·300 = **420 K**. Puanlama: kütle 2, enerji 3, sonuç 2.
> Sonuç basınçtan bağımsızdır.

? klasik
Vakumlu, adyabatik bir tank 1 MPa ve 300 °C'deki buhar hattından (h = 3051,6 kJ/kg) tank basıncı 1 MPa olana kadar dolduruluyor. 1 MPa'da u = 3051,6 kJ/kg olan hal ≈ 456 °C'dir. Tanktaki son sıcaklığı bulunuz ve hattaki sıcaklıkla karşılaştırınız.
= u₂ = h_hat = 3051,6 kJ/kg; P₂ = 1 MPa ⇒ T₂ ≈ **456 °C**; hattaki sıcaklıktan ≈ 156 °C daha yüksek. Puanlama: enerji dengesi 3, sonuç 2, yorum 2.
> Akış işi Pv iç enerjiye eklenmiştir.

? klasik
0,2 m³'lük adyabatik rijit bir tankta 100 kPa ve 300 K'de hava vardır. Tank, 600 kPa ve 300 K'deki hattan basınç 600 kPa olana kadar dolduruluyor (R = 0,287, c_p = 1,005, c_v = 0,718). Son sıcaklığı ve tanka giren hava kütlesini bulunuz.
= m₁ = 100·0,2/(0,287·300) ≈ 0,2323 kg. m₂ = 600·0,2/(0,287·T₂). Enerji: m₂c_vT₂ − m₁c_vT₁ = (m₂ − m₁)c_pT_hat. m₂T₂ = 418,1 sabit olduğundan: 0,718·418,1 − 0,2323·0,718·300 = (418,1/T₂ − 0,2323)·1,005·300 ⇒ çözüm T₂ ≈ **394 K**; m₂ ≈ 1,062 kg; giren ≈ **0,830 kg**. Puanlama: kütle 2, enerji denklemi 3, çözüm 3.
> Başlangıçtaki hava son sıcaklığı 420 K'nin altına çeker.

? klasik
Zamana bağlı akış (düzgün akış) için kütle ve enerji denklemlerini yazınız. Bir düdüklü tencerenin çalışması sırasında hangi terimler etkindir?
= Kütle: m_g − m_ç = m₂ − m₁. Enerji: Q − W + Σm_gθ_g − Σm_çθ_ç = m₂e₂ − m₁e₁ (θ = h + ke + pe). Düdüklü tencere: giriş yok; ocaktan ısı girişi Q; çıkışta doymuş buhar kaçar (m_çh_g); iş yok; tencerede kütle ve iç enerji değişir: Q − m_çh_g = m₂u₂ − m₁u₁. Puanlama: denklemler 4, uygulama 3.
> Basınç sabit kaldığından tencerenin içindeki sıcaklık T_doy'da sabittir.

## kolay

? klasik
İdeal gaz kabul edilen hava, sabit kesitli bir borudaki vanada 500 kPa ve 300 K'den 100 kPa'ya kısılıyor. Çıkış sıcaklığını ve çıkış hızının giriş hızına oranını bulunuz.
= İdeal gazda h = h(T) ve h₁ = h₂ ⇒ **T₂ = 300 K**. Sabit kesitte ṁ = ρ₁V₁A = ρ₂V₂A ⇒ V₂/V₁ = ρ₁/ρ₂ = P₁/P₂ = **5**. Puanlama: sıcaklık 3, hız oranı 3.
> Hız artışı burada kinetik enerji ihmalini zayıflatabilir.

? klasik
Bir otomobil radyatöründe soğutma suyu 0,8 kg/s debiyle 90 °C'den 70 °C'ye soğuyor; radyatörden 2 kg/s hava geçiyor (c_su = 4,18, c_p = 1,005). Atılan ısıyı ve havanın sıcaklık artışını bulunuz.
= Q̇ = 0,8·4,18·20 ≈ **66,9 kW**; ΔT_hava = 66,9/(2·1,005) ≈ **33,3 °C**. Puanlama: Q̇ 3, ΔT 3.
> Radyatör bir ısı değiştiricidir.

## orta

? klasik
Bir ısı değiştiricide yağ (c_p = 2,2 kJ/kg·K) 2 kg/s debiyle 150 °C'den 40 °C'ye soğutuluyor; soğutma suyu 1,5 kg/s debiyle 20 °C'de giriyor (c = 4,18). Aktarılan ısıyı ve suyun çıkış sıcaklığını bulunuz.
= Q̇ = 2·2,2·110 = **484 kW**; T_su,2 = 20 + 484/(1,5·4,18) ≈ **97,2 °C**. Puanlama: Q̇ 3, sıcaklık 3.
> Suyun 1 atm'de kaynamaması için basınçlı olması gerekir.

? klasik
Açık besleme suyu ısıtıcısında 1 MPa ve 200 °C'deki buhar (h = 2828,3 kJ/kg) ile 1 MPa ve 50 °C'deki su (h = 210,2 kJ/kg) karışarak 1 MPa'da doymuş sıvı (h = 762,5 kJ/kg) olarak çıkıyor. Buhar debisinin su debisine oranını bulunuz.
= ṁ_b(2828,3 − 762,5) = ṁ_su(762,5 − 210,2) ⇒ ṁ_b/ṁ_su = 552,3/2065,8 ≈ **0,267**. Puanlama: enerji dengesi 4, sonuç 3.
> Buhar santrallerinde verimi artıran bir karışma odasıdır.

## zor

? klasik
8 MPa ve 500 °C'deki su buharı (h = 3399,5 kJ/kg) bir vanada 2 MPa'ya kısılıyor. 2 MPa'da h = 3399,5 kJ/kg olan hal ≈ 468,8 °C'dir. Çıkış sıcaklığını bulunuz; buhar ideal gaz gibi davransaydı ne olurdu?
= h₂ = h₁ ⇒ T₂ ≈ **468,8 °C** (≈ 31 °C düşüş). İdeal gaz olsaydı sıcaklık değişmezdi (500 °C); düşüş, buharın ideal gazdan sapmasını (Joule–Thomson etkisi) gösterir. Puanlama: izentalpik 2, sıcaklık 3, yorum 2.
> Joule–Thomson katsayısı μ = (∂T/∂P)_h.

? klasik
Bir düdüklü tencerede 175 kPa'da kaynayan suya ocaktan 500 W ısı veriliyor (175 kPa'da h_fg ≈ 2213 kJ/kg). Tencere ısınmış ve basınç sabitken, verilen ısının tamamının buharlaşmaya gittiğini kabul ederek 30 dakikada buhar olarak kaçan su miktarını yaklaşık bulunuz.
= Buharlaşma hızı ≈ Q̇/h_fg = 0,5/2213 ≈ 2,26×10⁻⁴ kg/s; 1800 s'de ≈ **0,41 kg**. Puanlama: yaklaşım 3, hız 2, kütle 2.
> Kesin çözümde Q − m_çh_g = m₂u₂ − m₁u₁ kullanılır; sonuç çok yakın çıkar.
