# 8. Hafta: Kütle Korunumu ve Bernoulli Denklemi

## kolay

? coktan
Çapı 4 cm olan bir boruda su 2 m/s ortalama hızla akıyor. Hacimsel debi yaklaşık kaç m³/s'dir?
- 0,0251
- 0,0101
* 0,00251
- 0,00126
- 0,08
> V̇ = VA = 2·π·0,02² ≈ 2,51×10⁻³ m³/s. {{neden: Ortalama hızı dairesel boru kesit alanıyla çarp}}

? coktan
Sıkıştırılamaz akışta çapı 6 cm olan boruda hız 1,5 m/s'dir. Boru 3 cm çapa daralırsa hız kaç m/s olur?
- 0,75
- 3,0
* 6,0
- 12,0
- 1,5
> V₂ = V₁(D₁/D₂)² = 1,5·4. {{neden: Sıkıştırılamaz süreklilik denkleminde alan oranını çapların karesiyle yaz}}

? coktan
4 m/s hızla akan suyun (ρ = 1000 kg/m³) dinamik basıncı kaç kPa'dır?
- 2
- 4
* 8
- 16
- 39,2
> ρV²/2 = 1000·16/2 = 8000 Pa. {{neden: Dinamik basınç tanımında yoğunluk ve hızı yerine koy}}

? coktan
Bir hortumdan düşey yukarı 6 m/s hızla çıkan su jeti (kayıplar ihmal) yaklaşık kaç m yükselir?
- 0,31
- 0,61
* 1,83
- 3,67
- 6,00
> h = V²/(2g) = 36/19,62. {{neden: Bernoulli denkleminde kinetik enerji yükünü potansiyel yüksekliğe eşitle}}

? coktan
Hangi durumda iki nokta arasında Bernoulli denklemi doğrudan uygulanamaz?
- Kısa bir lüle içinde
- Tank serbest yüzeyi ile kısa çıkış ağzı arasında
* İki nokta arasında bir pompa bulunduğunda
- Düşey serbest jette
- Durma noktası ile serbest akım arasında (aynı akım çizgisi)
> Bernoulli mil işi olmayan akış için geçerlidir.

? dy
Daimi akışta tek giriş ve tek çıkışlı bir kontrol hacminde giren ve çıkan kütlesel debiler eşittir.
= doğru
> Kontrol hacminde kütle birikmez.

? dy
Sıkıştırılabilir bir gaz akışında daimi rejimde hacimsel debi her kesitte aynıdır.
= yanlış
> Kütlesel debi korunur; yoğunluk değiştiği için hacimsel debi değişebilir.

? dy
Durma basıncı, statik basınç ile dinamik basıncın toplamıdır.
= doğru
> P_durma = P + ρV²/2. {{neden: -}}

? klasik
Çapı 5 cm olan bir boruda su (ρ = 1000 kg/m³) 3 m/s ortalama hızla akıyor. Hacimsel ve kütlesel debiyi bulunuz.
= A = π·0,025² ≈ 1,963×10⁻³ m²; V̇ = VA ≈ 5,89×10⁻³ m³/s; ṁ = ρV̇ ≈ 5,89 kg/s. Puanlama: alan 2, V̇ 2, ṁ 2. {{neden: Boru yarıçapından dairesel kesit alanını yaz ¦ Ortalama hız ile kesit alanını çarparak hacimsel debiyi yaz ¦ Hacimsel debiyi yoğunlukla çarparak kütlesel debiyi yaz}}
> 5,89 L/s'ye karşılık gelir.

? klasik
Bernoulli denkleminin geçerli olması için gereken varsayımları sayınız.
= Daimi akış; sürtünmesiz (viskoz etkiler ihmal) akış; sıkıştırılamaz akış; iki noktanın aynı akım çizgisi üzerinde olması (dönümsüz akışta her yerde); iki nokta arasında mil işi (pompa, türbin) olmaması; önemli ısı geçişi olmaması. Puanlama: her varsayım 1.
> Varsayımlar sağlanmazsa enerji denklemi kullanılır.

? klasik
İç çapı 1,5 cm olan bir hortumla 15 L'lik bir kova 30 s'de dolduruluyor. Hortumdaki ortalama hızı bulunuz.
= V̇ = 0,015/30 = 5×10⁻⁴ m³/s; A = π·0,0075² ≈ 1,767×10⁻⁴ m²; V = V̇/A ≈ 2,83 m/s. Puanlama: debi 2, alan 2, hız 2. {{neden: Hacmi metreküpe çevirip dolum süresine bölerek debiyi yaz ¦ İç yarıçaptan hortumun kesit alanını yaz ¦ Hacimsel debiyi kesit alanına bölerek ortalama hızı yaz}}
> 1 L = 10⁻³ m³. {{neden: -}}

? klasik
Statik, dinamik ve durma basıncını tanımlayınız; durma noktasının ne olduğunu açıklayınız.
= Statik basınç akışkanla birlikte hareket eden gözlemcinin ölçeceği gerçek termodinamik basınçtır. Dinamik basınç ρV²/2, akışkanın sürtünmesiz durdurulmasıyla elde edilecek basınç artışıdır. Durma basıncı ikisinin toplamıdır. Durma noktası akışkanın hızının sıfıra indiği noktadır (cismin burnu). Puanlama: her tanım 1,5.
> Pitot tüpü durma basıncını ölçer.

? klasik
Yatay bir boru 8 cm çaptan 4 cm çapa daralıyor. Geniş kesitte su 1 m/s hızla ve 150 kPa basınçla akıyor. Kayıpları ihmal ederek dar kesitteki hızı ve basıncı bulunuz.
= V₂ = 1·(8/4)² = 4 m/s. P₂ = P₁ + ½ρ(V₁² − V₂²) = 150 − ½·1000·(16 − 1)/1000 = 150 − 7,5 = 142,5 kPa. Puanlama: süreklilik 3, Bernoulli 3. {{neden: Süreklilik denkleminden dar kesitteki hızı çap oranıyla yaz ¦ Yatay boruda Bernoulli denkleminden P₂ basıncını çek}}
> Hız arttıkça basınç azalır.

? klasik
Hidrolik eğim çizgisi (HEÇ) ve enerji çizgisini (EÇ) tanımlayınız; ideal ve gerçek akışta EÇ'nin davranışını karşılaştırınız.
= HEÇ = P/(ρg) + z, piyezometre tüpündeki su seviyesidir. EÇ = P/(ρg) + V²/(2g) + z, Pitot tüpündeki seviyedir; aralarındaki fark hız yüküdür. İdeal akışta EÇ yataydır (mekanik enerji korunur). Gerçek akışta sürtünme nedeniyle EÇ akış yönünde düşer; pompa yükseltir, türbin düşürür. Puanlama: tanımlar 3, karşılaştırma 3.
> HEÇ borunun altına inerse basınç vakumdadır.

? klasik
30 m/s hızla akan havanın (ρ = 1,2 kg/m³) dinamik basıncını bulunuz ve bu değeri milimetre su sütunu olarak ifade ediniz.
= ρV²/2 = 0,5·1,2·900 = 540 Pa. h = 540/(1000·9,81) ≈ 0,055 m ≈ 55 mm su sütunu. Puanlama: dinamik basınç 4, dönüşüm 2. {{neden: Dinamik basınç formülünde hava yoğunluğu ve hızı yerine koy ¦ Basıncı suyun özgül ağırlığına bölerek su sütunu yüksekliğine çevir}}
> Küçük hava basınçları genellikle mmSS ile ifade edilir.

## orta

? coktan
Sabit çaplı düşey bir boruda su yukarı doğru akıyor. Alt kesitte basınç 180 kPa'dır. 5 m yukarıdaki kesitte basınç (kayıplar ihmal) yaklaşık kaç kPa'dır?
- 180,0
- 229,1
* 131,0
- 175,1
- 49,1
> Hızlar eşit ⇒ P₂ = P₁ − ρg·5 = 180 − 49,05. {{neden: Sabit çaplı boruda süreklilik gereği hız değişmez ¦ Bernoulli denkleminde hızlar sadeleşince yalnızca kot farkı kalır}}

? coktan
Bir Y-bağlantısına 0,05 m³/s su giriyor. Çapı 10 cm olan çıkış kolunda hız 3 m/s ise diğer koldan çıkan debi yaklaşık kaç m³/s'dir?
- 0,0236
* 0,0264
- 0,0500
- 0,0736
- 0,0300
> Q₁ = π·0,05²·3 ≈ 0,0236 ⇒ Q₂ = 0,05 − 0,0236 ≈ 0,0264. {{neden: İlk çıkış kolunun alanıyla hızını çarparak debisini yaz ¦ Süreklilik gereği toplam debiden ilk kolun debisini çıkar}}

? coktan
Kesit alanı 3 m² olan bir tanka 0,03 m³/s su girip 0,012 m³/s su çıkıyor. Su seviyesinin yükselme hızı kaç m/s'dir?
- 0,010
- 0,004
* 0,006
- 0,014
- 0,018
> dh/dt = (0,03 − 0,012)/3. {{neden: Net hacimsel debiyi tankın kesit alanına böl}}

? coktan
Su, eğrilik yarıçapı 2 m olan yatay akım çizgileri boyunca 8 m/s ile akıyor. Akım çizgisine dik doğrultudaki basınç gradyeni kaç kPa/m'dir?
- 16
* 32
- 64
- 4
- 128
> ∂P/∂n = ρV²/R = 1000·64/2 = 32 000 Pa/m. {{neden: Akım çizgisine dik Euler denkleminden merkezcil basınç gradyenini yaz}}

? coktan
Kesiti 0,1 m² olan bir kanala hava 1,8 kg/m³ yoğunluk ve 15 m/s hızla giriyor. Kesiti 0,06 m² olan çıkışta yoğunluk 1,4 kg/m³ ise çıkış hızı yaklaşık kaç m/s'dir?
- 25,0
- 19,4
* 32,1
- 11,7
- 45,0
> V₂ = ρ₁V₁A₁/(ρ₂A₂) = 1,8·15·0,1/(1,4·0,06). {{neden: Sıkıştırılabilir akışta kütlesel debi korunumundan çıkış hızını çek}}

? dy
Eğri akım çizgilerinde basınç, eğrilik merkezinden dışa doğru artar.
= doğru
> ∂P/∂n = ρV²/R > 0. {{neden: Akım çizgisine dik basınç gradyeni pozitif olduğundan dışa doğru basınç artar}}

? dy
Atmosfere çıkan düz, paralel akım çizgili bir serbest su jetinin içindeki basınç atmosfer basıncından büyüktür.
= yanlış
> Paralel akım çizgilerinde dik yönde basınç değişmez (yerçekimi ihmal); jet basıncı atmosferiktir.

? dy
Akış dönümsüzse Bernoulli sabiti akım çizgisinden akım çizgisine değişmez ve iki nokta farklı akım çizgilerinde olsa da denklem kullanılabilir.
= doğru
> Dönümsüz akışta sabit tüm akış alanında aynıdır.

? klasik
Su, çapı 12 cm olan bir kesitte 250 kPa basınç ve 2 m/s hızla akıyor; boru 4 m yükselip çapı 6 cm'ye iniyor. Kayıpları ihmal ederek üst kesitteki hızı ve basıncı bulunuz.
= V₂ = 2·(12/6)² = 8 m/s. P₂ = 250 − ½·1000·(64 − 4)/1000 − 9,81·4 = 250 − 30 − 39,24 ≈ 180,8 kPa. Puanlama: süreklilik 2, Bernoulli 3, sonuç 1. {{neden: Süreklilik denkleminden üst kesitteki hızı çap oranıyla yaz ¦ İki kesit arasında Bernoulli denkleminden P₂ basıncını çek}}
> Hem hız artışı hem yükselme basıncı düşürür.

? klasik
Bir Y-bağlantısına 0,05 m³/s su giriyor. Çıkış kollarından birinin çapı 10 cm ve hızı 3 m/s, diğerinin çapı 8 cm'dir. İkinci koldaki debiyi ve hızı bulunuz.
= Q₁ = π·0,05²·3 ≈ 0,02356 m³/s. Q₂ = 0,05 − 0,02356 ≈ 0,02644 m³/s. V₂ = Q₂/(π·0,04²) ≈ 0,02644/0,005027 ≈ 5,26 m/s. Puanlama: Q₁ 2, Q₂ 2, V₂ 2. {{neden: İlk kolun kesit alanı ile hızını çarp ¦ Süreklilikten giriş debisinden ilk kolun debisini çıkar ¦ İkinci kolun debisini kendi kesit alanına böl}}
> Sıkıştırılamaz akışta ΣQ_g = ΣQ_ç.

? klasik
Kesit alanı 3 m² olan bir tanka 0,03 m³/s su giriyor, tabandan 0,012 m³/s su çekiliyor. Su seviyesinin yükselme hızını ve seviyenin 1 m yükselmesi için geçen süreyi bulunuz.
= Kütle korunumu: A dh/dt = Q_g − Q_ç ⇒ dh/dt = 0,018/3 = 0,006 m/s. t = 1/0,006 ≈ 167 s. Puanlama: denklem 3, hız 1,5, süre 1,5. {{neden:  ¦ Net debi farkını kesit alanına bölerek yükselme hızını çek ¦ İstenen yükseklik artışını sabit yükselme hızına böl}}
> Debiler sabit olduğundan seviye doğrusal artar.

? klasik
Eğri akım çizgilerinde akım çizgisine dik doğrultuda basınç değişimini veren bağıntıyı açıklayınız. Bir borudan atmosfere çıkan düz su jetinde basıncın neden atmosferik olduğunu bu bağıntıyla gerekçelendiriniz.
= Eğrilik yarıçapı R olan akım çizgisinde parçacık V²/R merkezcil ivmeye sahiptir; bunu basınç gradyeni sağlar: ∂P/∂n = ρV²/R (yatay düzlemde, merkezden dışa). Düz ve paralel jette R → ∞ ⇒ ∂P/∂n = 0 (yerçekimi etkisi dışında); jetin yüzeyi atmosferde olduğundan içindeki basınç da atmosferiktir. Puanlama: bağıntı 3, jet yorumu 3.
> Bu nedenle çıkış kesitinde P = P_atm alınır.

? klasik
Akım çizgisi boyunca Euler denklemini (dP/ρ + V dV + g dz = 0) kullanarak sıkıştırılamaz akış için Bernoulli denklemini elde ediniz.
= Daimi, sürtünmesiz akışta akım çizgisi boyunca Newton yasası: −dP dA − ρg dA ds sin θ = ρ dA ds V dV/ds; sin θ = dz/ds ⇒ dP/ρ + V dV + g dz = 0. ρ sabitken integral: P/ρ + V²/2 + gz = sabit. Puanlama: kuvvet dengesi 3, integral 3. {{neden: Eğim açısının sinüsünü düşey ve akım yönü diferansiyelleriyle yaz ¦ Sadeleştirip sabit yoğunlukla akım çizgisi boyunca integral al}}
> Sıkıştırılabilir akışta ∫dP/ρ için P–ρ ilişkisi gerekir.

? klasik
Kesiti 0,1 m² olan bir kanala hava 1,8 kg/m³ yoğunluk ve 15 m/s hızla giriyor; kesiti 0,06 m² olan çıkışta yoğunluk 1,4 kg/m³'tür. Kütlesel debiyi ve çıkış hızını bulunuz; hacimsel debilerin neden farklı olduğunu açıklayınız.
= ṁ = ρ₁V₁A₁ = 1,8·15·0,1 = 2,7 kg/s. V₂ = ṁ/(ρ₂A₂) = 2,7/(1,4·0,06) ≈ 32,1 m/s. V̇₁ = 1,5 m³/s, V̇₂ = 2,7/1,4 ≈ 1,93 m³/s; yoğunluk azaldığından aynı kütle daha büyük hacim kaplar. Puanlama: ṁ 2, V₂ 2, açıklama 2. {{neden: Giriş verilerini çarparak kütlesel debiyi yaz ¦ Kütlesel debi korunumundan çıkış hızı V₂ değerini çek}}
> Gazlarda kütlesel debi korunur.

? klasik
Bir çatının üzerinden 30 m/s hızla rüzgâr geçiyor (ρ = 1,2 kg/m³); bina içinde hava durgundur. Bernoulli yaklaşımıyla çatının üst ve alt yüzü arasındaki basınç farkını ve 150 m²'lik çatıya etkiyen kaldırma kuvvetini bulunuz.
= ΔP ≈ ρV²/2 = 0,5·1,2·900 = 540 Pa. F = ΔP·A = 540·150 = 81 000 N = 81 kN (yukarı). Puanlama: ΔP 3, F 3. {{neden: Bernoulli denklemiyle basınç farkını dinamik basınca eşitle ¦ Basınç farkını çatı alanıyla çarparak kaldırma kuvvetini yaz}}
> Gerçek değer çatı şekline ve akış ayrılmasına bağlıdır; bu bir mertebe tahminidir.

## zor

? coktan
Mutlak basıncı 120 kPa olan su, çapı 8 cm olan yatay boruda 3 m/s ile akıyor ve bir daralmadan geçiyor. Kavitasyon olmaması için (P_v = 2,34 kPa) daralma çapı en az yaklaşık kaç cm olmalıdır?
- 1,8
* 3,5
- 4,0
- 5,6
- 2,6
> V₂,max = √(9 + 2(120 − 2,34)) ≈ 15,63 m/s; D₂ = 8√(3/15,63) ≈ 3,50 cm. {{neden: Daralmada basıncı buhar basıncına eşitleyip Bernoulli ile en büyük hızı çek ¦ Süreklilik denkleminden bu hıza karşılık gelen en küçük çapı çek}}

? coktan
Bir lüleden yatayla 60° açıyla 15 m/s hızla çıkan su jeti (hava direnci ihmal) en fazla yaklaşık kaç m yükselir?
- 11,47
- 2,87
* 8,60
- 5,73
- 15,0
> h = (V sin 60°)²/(2g) = 168,75/19,62 ≈ 8,60 m. {{neden: Hızın düşey bileşeninin kinetik yükünü tepe yüksekliğine eşitle}}

? coktan
Yarıçapı 5 cm olan bir boruda laminer hız profili u = U_max(1 − r²/R²) ve U_max = 4 m/s'dir. Hacimsel debi yaklaşık kaç m³/s'dir?
- 0,0314
* 0,0157
- 0,0079
- 0,0236
- 0,0105
> V_ort = U_max/2 = 2 m/s; V̇ = 2·π·0,05² ≈ 0,0157 m³/s. {{neden: Parabolik laminer boru akışında ortalama hız maksimum hızın yarısıdır ¦ Ortalama hızı boru kesit alanıyla çarparak debiyi yaz}}

? coktan
Türbülanslı boru akışında hız profili u/U_max = (1 − r/R)^(1/7) ile yaklaşıklanıyor. Ortalama hızın maksimum hıza oranı yaklaşık kaçtır?
- 0,500
- 0,875
* 0,817
- 0,750
- 0,980
> V/U_max = 2n²/((n + 1)(2n + 1)) = 98/120 ≈ 0,817 (n = 7). {{neden: Üslü türbülans profili için ortalama hız oranı bağıntısını uygula}}

? coktan
Kapalı bir tankta su yüzeyi üzerindeki hava basıncı 50 kPa (gösterge), su derinliği 3 m'dir. Tabandaki küçük, kayıpsız bir ağızdan atmosfere çıkan suyun hızı yaklaşık kaç m/s'dir?
- 7,7
- 10,0
* 12,6
- 15,9
- 17,8
> V = √(2(P/ρ + gh)) = √(2(50 + 29,43)) ≈ 12,6 m/s. {{neden: Yüzey ile çıkış arasında Bernoulli denkleminden çıkış hızını çek}}

? dy
Laminer boru akışında ortalama hız merkezdeki maksimum hızın yarısıdır.
= doğru
> Paraboloit profilin ortalaması U_max/2'dir.

? dy
Bir difüzörde (genişleyen kanal) akış yavaşladığı için Bernoulli denklemi daralan bir lüleye göre daha doğru sonuç verir.
= yanlış
> Yavaşlayan akışlarda ters basınç gradyeni ayrılmaya ve kayıplara yol açar; Bernoulli daha az güvenilirdir.

? dy
Rijit bir tanka hava pompalanırken tanktaki havanın yoğunluğunun artış hızı, giren kütlesel debinin tank hacmine oranına eşittir (çıkış yoksa).
= doğru
> V dρ/dt = ṁ_g. {{neden: Sabit hacimli tankta kütle korunumundan yoğunluk değişimini yaz}}

? klasik
Mutlak basıncı 120 kPa olan su (P_v = 2,34 kPa), çapı 8 cm olan yatay boruda 3 m/s ile akıyor ve bir daralmadan geçiyor. Kavitasyonu önlemek için daralmanın en küçük çapını bulunuz (kayıplar ihmal).
= Sınırda P₂ = P_v. Bernoulli: V₂² = V₁² + 2(P₁ − P_v)/ρ = 9 + 2·117 660/1000 = 244,32 ⇒ V₂ ≈ 15,63 m/s. Süreklilik: D₂ = D₁√(V₁/V₂) = 8√(3/15,63) ≈ 3,50 cm. Puanlama: sınır koşulu 2, Bernoulli 2, süreklilik 2. {{neden: Kavitasyon sınırında daralma basıncını buhar basıncına eşitle ¦ Yatay Bernoulli denkleminden daralma hızının karesini çek ¦ İki tarafın karekökünü al ¦ Süreklilik bağıntısından daralma çapı D₂ değerini çek}}
> Daha küçük çapta boğazda kavitasyon başlar.

? klasik
Yarıçapı R olan bir boruda laminer hız profili u(r) = U_max(1 − r²/R²) ile veriliyor. Ortalama hızın U_max/2 olduğunu integralle gösteriniz; R = 5 cm, U_max = 4 m/s için hacimsel ve kütlesel debiyi bulunuz (ρ = 1000 kg/m³).
= V̇ = ∫₀ᴿ u 2πr dr = 2πU_max ∫₀ᴿ (r − r³/R²) dr = 2πU_max(R²/2 − R²/4) = πR²U_max/2 ⇒ V_ort = U_max/2. Sayısal: V̇ = π·0,05²·2 ≈ 0,0157 m³/s; ṁ ≈ 15,7 kg/s. Puanlama: integral 3, sonuçlar 3. {{neden: Hız profilinin dairesel halka alanı üzerinden integralini alarak debiyi türet ¦ Bulunan debiyi toplam kesit alanına böl ¦ Ortalama hız ve kesit alanıyla hacimsel debiyi yaz ¦ Hacimsel debiyi su yoğunluğuyla çarp}}
> Türbülanslı akışta oran 0,8 civarındadır.

? klasik
Türbülanslı boru akışı için u/U_max = (1 − r/R)^(1/n) profili kullanılıyor. V/U_max = 2n²/((n + 1)(2n + 1)) olduğunu gösteriniz ve n = 7 için hesaplayınız.
= y = R − r dönüşümüyle V̇ = ∫₀ᴿ U_max (y/R)^(1/n) 2π(R − y) dy. η = y/R: V̇ = 2πR²U_max ∫₀¹ η^(1/n)(1 − η) dη = 2πR²U_max [n/(n + 1) − n/(2n + 1)] = 2πR²U_max·n²/((n + 1)(2n + 1)). V = V̇/(πR²) ⇒ V/U_max = 2n²/((n + 1)(2n + 1)). n = 7: 98/120 ≈ 0,817. Puanlama: dönüşüm 2, integral 3, sayısal 1. {{neden: Değişken dönüşümü yaparak debi integralini y cinsinden yaz ¦ Boyutsuz η değişkeniyle integrali alıp paydaları eşitle ¦ Ortalama hız için debiyi boru kesit alanına böl ¦ İki tarafı U_max değerine bölerek oranı sadeleştir ¦ Verilen n değerini türetilen oranda yerine koy}}
> Türbülanslı profil laminere göre daha basıktır.

? klasik
Hacmi 0,5 m³ olan rijit bir tanka kompresörle 0,02 kg/s hava basılıyor; tanktan çıkış yoktur. Tanktaki hava yoğunluğunun artış hızını bulunuz. Sıcaklık 300 K'de sabit tutuluyorsa (R = 287 J/kg·K) basıncın artış hızı nedir?
= Kütle korunumu: d(ρV)/dt = ṁ_g ⇒ dρ/dt = 0,02/0,5 = 0,04 kg/(m³·s). P = ρRT ve T sabit ⇒ dP/dt = RT dρ/dt = 287·300·0,04 = 3444 Pa/s ≈ 3,44 kPa/s. Puanlama: kütle denklemi 3, basınç 3. {{neden:  ¦ Tank hacmi sabit olduğundan V dışarı çıkar ve dρ/dt çekilir ¦ İdeal gaz hal denklemini sabit sıcaklık koşuluyla yaz ¦ Hal denkleminin zamana göre türevini al}}
> Daimi olmayan kontrol hacmi örneğidir.

? klasik
Bir lüleden yatayla 60° açıyla 15 m/s hızla su jeti çıkıyor. Kayıpları ihmal ederek jetin ulaştığı en büyük yüksekliği ve bu noktadaki hızı bulunuz; sonucu Bernoulli ile tutarlılık açısından değerlendiriniz.
= Yatay hız sabit: V_x = 15 cos 60° = 7,5 m/s; tepe noktasında düşey hız sıfır ⇒ V_tepe = 7,5 m/s. Bernoulli (P sabit = P_atm): V₁²/2 = V_tepe²/2 + gh ⇒ h = (225 − 56,25)/19,62 ≈ 8,60 m = (V sin 60°)²/(2g). Puanlama: tepe hızı 2, yükseklik 3, tutarlılık 1. {{neden:  ¦ Tepede yalnızca yatay hız bileşeni kalır ¦ Çıkış ile tepe noktası arasında atmosferik Bernoulli denklemini yaz ¦ Denklemden h yüksekliğini çekip düşey hız ifadesiyle doğrula}}
> Jet boyunca basınç atmosferik olduğundan Bernoulli kinetik–potansiyel enerji dönüşümüne indirgenir.

? klasik
Kapalı bir tankta su yüzeyi üzerinde 50 kPa (gösterge) basınçlı hava, altında 3 m su vardır. Tabandaki 2 cm çaplı kayıpsız bir ağızdan su atmosfere çıkıyor. Çıkış hızını ve debiyi bulunuz; hava basıncı olmasaydı hız ne olurdu?
= Yüzey (1) ile çıkış (2) arasında Bernoulli, V₁ ≈ 0: P₁,g/ρ + g h = V₂²/2 ⇒ V₂ = √(2(50 000/1000 + 9,81·3)) = √158,86 ≈ 12,6 m/s. Q = π·0,01²·12,6 ≈ 3,96×10⁻³ m³/s. Hava basıncı olmasaydı V = √(2·9,81·3) ≈ 7,67 m/s. Puanlama: Bernoulli 2, hız 2, debi 1, karşılaştırma 1. {{neden:  ¦ Bernoulli denkleminden çıkış hızı V₂ değerini çek ¦ Çıkış hızını ağız kesit alanıyla çarparak debiyi yaz ¦ Karşılaştırma için basınç terimini sıfırlayıp Torricelli hızını yaz}}
> Basınçlı hava, 50/9,81 ≈ 5,1 m ek su yüküne eşdeğerdir.
