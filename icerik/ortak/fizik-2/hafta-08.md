# 8. Hafta: RC Devreleri

## kolay

? coktan
R = 10 kΩ ve C = 100 µF olan bir RC devresinin zaman sabiti nedir?
- 0,1 s
* 1 s
- 10 s
- 1 ms
- 100 s
> τ = RC = 10⁴ · 10⁻⁴.

? coktan
Dolan bir kondansatör t = τ anında son yükünün yaklaşık yüzde kaçına ulaşır?
- %37
- %50
* %63
- %86
- %99
> 1 − e⁻¹ ≈ 0,632.

? coktan
Anahtar kapandığı anda boş bir kondansatör devrede nasıl davranır?
* Kısa devre gibi (üzerindeki gerilim sıfır)
- Açık devre gibi
- Sonsuz direnç gibi
- Pil gibi
- Hiç etkisi yoktur
> Yük sıfır ⇒ V_C = 0.

? coktan
Boşalan bir RC devresinde akım zamanla nasıl değişir?
- Doğrusal azalır
* Üstel olarak azalır
- Sabit kalır
- Artar
- Salınır
> I = I₀e^(−t/τ).

? coktan
Uzun süre sonra (kararlı durumda) bir DC devresindeki kondansatörden geçen akım nedir?
* Sıfır
- ε/R
- Maksimum
- ε/(RC)
- Sonsuz
> Tamamen dolan kondansatör açık devre gibidir.

? dy
Bir kondansatör RC devresinde dolarken, kaynaktan alınan enerjinin yarısı dirençte ısıya dönüşür.
= doğru
> R'nin değerinden bağımsızdır.

? klasik
ε = 12 V, R = 10 kΩ ve başlangıçta boş C = 100 µF'tan oluşan seri devrede anahtar t = 0'da kapatılıyor. (a) Zaman sabitini, başlangıç akımını ve son yükü bulunuz. (b) t = 1 s ve t = 3 s'de kondansatör gerilimini ve akımı hesaplayınız.
= (a) τ = RC = 1 s; I₀ = ε/R = 1,2 mA; Q = Cε = 1,2 mC. (b) t = 1 s: V_C = 12(1 − e⁻¹) ≈ 7,59 V, I = 1,2e⁻¹ ≈ 0,44 mA. t = 3 s: V_C = 12(1 − e⁻³) ≈ 11,40 V, I ≈ 0,060 mA. Puanlama: (a) 4, (b) 6.
> Her τ süresinde kalan "eksik" gerilim e kat azalır.

? klasik
Dolan bir RC devresi için halka kuralını yazarak diferansiyel denklemi kurunuz ve q(0) = 0 koşuluyla q(t) = Cε(1 − e^(−t/RC)) çözümünü elde ediniz.
= ε − IR − q/C = 0, I = dq/dt ⇒ R dq/dt = ε − q/C = (Cε − q)/C ⇒ dq/(Cε − q) = dt/(RC). İntegral: −ln(Cε − q) = t/(RC) + K; t = 0, q = 0 ⇒ K = −ln(Cε) ⇒ ln((Cε − q)/(Cε)) = −t/(RC) ⇒ q = Cε(1 − e^(−t/RC)). Puanlama: denklem 4, ayırma ve integral 4, başlangıç koşulu 2.
> Bu, Diferansiyel Denklemler dersindeki birinci mertebe doğrusal denklemin fiziksel bir örneğidir.

? klasik
C = 50 µF'lık kondansatör 20 V'a doldurulup 4 kΩ'luk direnç üzerinden boşaltılıyor. (a) Zaman sabitini ve başlangıç akımını, (b) gerilimin 5 V'a düşmesi için geçen süreyi, (c) yükün yarıya inme süresini bulunuz.
= (a) τ = 4000 · 50 × 10⁻⁶ = 0,2 s; I₀ = 20/4000 = 5 mA. (b) 5 = 20e^(−t/0,2) ⇒ t = 0,2 ln 4 ≈ 0,277 s. (c) t_½ = τ ln 2 ≈ 0,139 s. Puanlama: (a) 3, (b) 4, (c) 3.
> Gerilim dörtte bire inmek için iki "yarı ömür" geçmesi gerekir: 2 × 0,139 = 0,277 s ✓.

? klasik
Bir RC devresinde kondansatörün son gerilimin %90'ına ve %99'una ulaşması için gereken süreleri τ cinsinden bulunuz. τ = 1 s için sayısal değerleri veriniz.
= 1 − e^(−t/τ) = 0,90 ⇒ e^(−t/τ) = 0,10 ⇒ t = τ ln 10 ≈ 2,30τ. %99 ⇒ t = τ ln 100 ≈ 4,61τ. τ = 1 s: 2,30 s ve 4,61 s. Puanlama: %90 5, %99 5.
> "5τ'da dolar" kuralı, %99,3'e karşılık gelir.

? klasik
Bir fotoğraf makinesi flaşında 200 µF'lık kondansatör 300 V'a doldurulmakta, sonra 10 Ω'luk flaş lambası üzerinden boşaltılmaktadır. (a) Depolanan enerjiyi, (b) boşalma zaman sabitini ve tepe akımını, (c) enerjinin %95'inin açığa çıkması için geçen süreyi bulunuz.
= (a) U = (1/2)CV² = 0,5 · 2 × 10⁻⁴ · 9 × 10⁴ = 9 J. (b) τ = RC = 2 ms; I₀ = 300/10 = 30 A. (c) Kalan enerji U₀e^(−2t/τ) (enerji V² ile orantılı) ⇒ e^(−2t/τ) = 0,05 ⇒ t = (τ/2) ln 20 ≈ 1 ms · 3,0 ≈ 3,0 ms. Puanlama: (a) 3, (b) 3, (c) 4.
> Enerjinin zaman sabiti τ/2'dir, çünkü enerji gerilimin karesiyle orantılıdır.

? klasik
Bir RC dolma devresinde, kaynağın toplam verdiği enerjiyi, kondansatörde depolanan enerjiyi ve dirençte ısıya dönüşen enerjiyi integralle hesaplayınız. Sonucun R'den bağımsız olduğunu gösteriniz.
= Kaynak: ∫₀^∞ εI dt = ε ∫ (ε/R)e^(−t/τ) dt = (ε²/R)τ = Cε². Kondansatör: (1/2)Cε². Direnç: ∫₀^∞ I²R dt = (ε²/R)∫ e^(−2t/τ) dt = (ε²/R)(τ/2) = (1/2)Cε². Toplam: (1/2)Cε² + (1/2)Cε² = Cε² ✓. R sadeleştiği için kayıp R'den bağımsızdır (R yalnızca sürenin uzunluğunu belirler). Puanlama: üç enerji 3 + 2 + 3, yorum 2.
> Verimi artırmak için kondansatörü kademeli artan gerilimle doldurmak gerekir.

## orta

? coktan
C = 50 µF, 20 V'tan 4 kΩ üzerinden boşalan kondansatörün gerilimi kaç saniyede 5 V'a düşer?
- 0,14 s
* 0,28 s
- 0,2 s
- 0,8 s
- 0,05 s
> τ ln 4.

? coktan
ε = 9 V, R₁ = 3 kΩ seri, C'ye paralel R₂ = 6 kΩ olan devrede C = 10 µF'ın zaman sabiti nedir?
- 30 ms
- 90 ms
* 20 ms
- 60 ms
- 10 ms
> R_th = 3 ∥ 6 = 2 kΩ.

? coktan
Yukarıdaki devrede (ε = 9 V, R₁ = 3 kΩ, R₂ = 6 kΩ ∥ C) kararlı durumda kondansatörün gerilimi nedir?
- 9 V
* 6 V
- 3 V
- 0
- 4,5 V
> Gerilim bölücü: 9 · 6/9.

? coktan
RC devresinde kondansatör gerilimi son değerinin %90'ına ne zaman ulaşır?
- τ
- 2τ
* τ ln 10 ≈ 2,3τ
- 5τ
- τ ln 2
> e^(−t/τ) = 0,1.

? coktan
Boşalan bir kondansatörde depolanan enerjinin zaman sabiti nedir?
- 2τ
- τ
* τ/2
- τ²
- τ ln 2
> U ∝ q² ∝ e^(−2t/τ).

? dy
Bir RC devresinin direnci iki katına çıkarılırsa kondansatörün son yükü de iki katına çıkar.
= yanlış
> Son yük Cε'dir; R yalnızca τ'yu etkiler.

? klasik
ε = 9 V'luk kaynağa R₁ = 3 kΩ seri bağlıdır; R₁'in diğer ucu ile kaynağın eksi ucu arasına paralel olarak R₂ = 6 kΩ ve başlangıçta boş C = 10 µF bağlanmıştır. Anahtar t = 0'da kapatılıyor. (a) t = 0⁺ anında R₁, R₂ ve C'den geçen akımları, (b) kararlı durumda akımları ve V_C'yi, (c) zaman sabitini ve V_C(t) ifadesini bulunuz.
= (a) t = 0⁺: C kısa devre ⇒ V_C = 0 ⇒ R₂'de gerilim 0, I₂ = 0; I₁ = I_C = 9/3000 = 3 mA. (b) t → ∞: I_C = 0, R₁ ve R₂ seri ⇒ I = 9/9000 = 1 mA; V_C = I · 6 kΩ = 6 V. (c) Thévenin: V_th = 6 V, R_th = 3 ∥ 6 = 2 kΩ ⇒ τ = 2000 · 10 × 10⁻⁶ = 20 ms; V_C(t) = 6(1 − e^(−t/0,02)) V. Puanlama: (a) 3, (b) 3, (c) 4.
> Başlangıç anı (kısa devre) ve kararlı durum (açık devre) analizleri RC sorularının iskeletidir.

? klasik
Başlangıçta 12 V'a dolu C = 100 µF'lık bir kondansatör, R = 10 kΩ üzerinden boşalırken; (a) t = 2 s'de kondansatördeki enerjiyi, (b) 0–2 s arasında dirençte ısıya dönüşen enerjiyi bulunuz.
= τ = 1 s. U₀ = (1/2)(10⁻⁴)(144) = 7,2 mJ. (a) U(t) = U₀e^(−2t/τ) = 7,2e⁻⁴ ≈ 0,132 mJ. (b) Isı = U₀ − U(2) ≈ 7,2 − 0,132 = 7,07 mJ. Puanlama: (a) 5, (b) 5.
> 2τ sonunda enerjinin %98'i harcanmıştır; yük ise ancak %86 boşalmıştır.

? klasik
Bir kondansatörün dielektriği ideal değildir; sızıntı direnci R_s'dir. C = 1 µF, R_s = 10¹² Ω olan bir kondansatör 10 V'a doldurulup yalıtılıyor. (a) Kendiliğinden boşalma zaman sabitini, (b) 1 gün sonra kalan gerilimi bulunuz. (c) Bir DRAM hücresinin (C ≈ 30 fF, R_s ≈ 10¹⁴ Ω) zaman sabitini hesaplayıp yorumlayınız.
= (a) τ = R_sC = 10⁶ s ≈ 11,6 gün. (b) V = 10e^(−86.400/10⁶) ≈ 10 · 0,917 ≈ 9,17 V. (c) τ = 10¹⁴ · 3 × 10⁻¹⁴ = 3 s: yük birkaç saniyede belirgin şekilde azalır; bu yüzden DRAM hücreleri milisaniyeler mertebesinde yenilenir. Puanlama: (a) 3, (b) 3, (c) 4.
> Sızıntı, kondansatöre paralel bir direnç olarak modellenir.

? klasik
Bir kalp pili, C kondansatörünü bir pilden R direnci üzerinden doldurmakta; kondansatör gerilimi 0,632ε'a ulaşınca boşaltıp kalbi uyarmakta ve döngüyü yeniden başlatmaktadır. Kalbin dakikada 72 kez atması için C = 10 µF ile R ne olmalıdır?
= Periyot T = 60/72 ≈ 0,833 s. Dolma süresi: 1 − e^(−T/τ) = 0,632 ⇒ T = τ = RC ⇒ R = T/C = 0,833/10⁻⁵ ≈ 83,3 kΩ. Puanlama: periyot 3, eşik koşulu 4, R 3.
> Boşalma süresinin dolma süresine göre ihmal edilebilecek kadar kısa olduğu varsayılmıştır.

? klasik
Bir otomobilin aralıklı silecek devresinde sileceğin her çalışmasından sonra C = 470 µF'lık kondansatör ayarlanabilir bir R direnci üzerinden 12 V ile dolmakta ve 8 V'a ulaşınca silecek yeniden çalışmaktadır (sonra kondansatör hemen boşaltılır). Bekleme süresinin 2 s ile 10 s arasında ayarlanabilmesi için R aralığını bulunuz.
= 8 = 12(1 − e^(−t/τ)) ⇒ e^(−t/τ) = 1/3 ⇒ t = τ ln 3 ≈ 1,0986 RC. t = 2 s ⇒ R = 2/(1,0986 · 4,7 × 10⁻⁴) ≈ 3,87 kΩ; t = 10 s ⇒ R ≈ 19,4 kΩ. Puanlama: eşik denklemi 4, iki R değeri 3 + 3.
> Bekleme süresi R ile doğru orantılıdır; potansiyometre bu yüzden doğrusal bir ayar sağlar.

## zor

? coktan
200 µF'lık kondansatör 300 V'tan 10 Ω üzerinden boşalırken enerjinin %95'i yaklaşık ne kadar sürede açığa çıkar?
- 1 ms
- 2 ms
* 3 ms
- 6 ms
- 10 ms
> t = (τ/2) ln 20, τ = 2 ms.

? coktan
Aralıklı silecek devresinde (C = 470 µF, 12 V, eşik 8 V) 10 s bekleme için R yaklaşık ne olmalıdır?
- 3,9 kΩ
- 10 kΩ
* 19,4 kΩ
- 21,3 kΩ
- 47 kΩ
> t = RC ln 3.

? coktan
Kalbin dakikada 72 kez uyarılması için (eşik 0,632ε) C = 10 µF ile R yaklaşık ne olmalıdır?
- 8,3 kΩ
* 83 kΩ
- 830 kΩ
- 120 kΩ
- 60 kΩ
> T = RC.

? coktan
Özdeş iki kondansatörden biri V₀'a doluyken R direnci üzerinden boş olana bağlanıyor. Kondansatörler arasındaki gerilim farkının zaman sabiti nedir?
- RC
* RC/2
- 2RC
- RC/4
- R/C
> Seri iki C ⇒ C/2.

? coktan
RC devresinde akımın başlangıç değerinin %1'ine düşmesi yaklaşık kaç τ sürer?
- 1
- 2,3
* 4,6
- 10
- 100
> ln 100.

? dy
Bir RC devresinde kondansatör gerilimi teorik olarak kaynak gerilimine hiçbir zaman tam olarak ulaşmaz.
= doğru
> Üstel yaklaşım sonsuza kadar sürer; pratikte 5τ yeterlidir.

? klasik
Özdeş iki kondansatörden (C) biri V₀ gerilimine doludur, diğeri boştur. t = 0'da R direnci üzerinden birbirlerine bağlanıyorlar. (a) Akımın I(t) = (V₀/R)e^(−2t/(RC)) olduğunu diferansiyel denklemle gösteriniz. (b) Son gerilimi ve dirençte ısıya dönüşen toplam enerjiyi bulunuz; sonucun R'den bağımsız olduğunu açıklayınız.
= (a) q₁ + q₂ = CV₀ (korunum). Halka: q₁/C − IR − q₂/C = 0, I = −dq₁/dt. q₂ = CV₀ − q₁ ⇒ R dq₁/dt = −(2q₁ − CV₀)/C ⇒ q₁ − CV₀/2 = (CV₀/2)e^(−2t/(RC)) ⇒ I = −dq₁/dt = (V₀/R)e^(−2t/(RC)) (τ = RC/2). (b) Son: q₁ = q₂ = CV₀/2 ⇒ V = V₀/2. Enerji: başta (1/2)CV₀², sonda 2 · (1/2)C(V₀/2)² = CV₀²/4 ⇒ ısı CV₀²/4 (yarısı). R ne olursa olsun yük korunumu son durumu belirler; R yalnızca hızı belirler. Puanlama: (a) 6, (b) 4.
> R → 0 limitinde de kayıp vardır; enerji ışıma olarak yayılır.

? klasik
ε = 10 V'luk kaynak, R₁ = 2 kΩ üzerinden C = 5 µF'ı doldurmaktadır; kondansatörün uçlarına ayrıca R₂ = 8 kΩ bağlıdır. Kondansatör tamamen dolduktan sonra kaynak (ve R₁) devreden çıkarılıyor. (a) Dolma sırasındaki zaman sabitini ve son gerilimi, (b) boşalma sırasındaki zaman sabitini, (c) boşalma başladıktan 50 ms sonra gerilimi bulunuz.
= (a) Thévenin: V_th = 10 · 8/10 = 8 V, R_th = 2 ∥ 8 = 1,6 kΩ ⇒ τ₁ = 1,6 × 10³ · 5 × 10⁻⁶ = 8 ms; son gerilim 8 V. (b) Boşalma yalnızca R₂ üzerinden: τ₂ = 8 × 10³ · 5 × 10⁻⁶ = 40 ms. (c) V = 8e^(−50/40) ≈ 8 · 0,2865 ≈ 2,29 V. Puanlama: (a) 4, (b) 3, (c) 3.
> Dolma ve boşalma farklı dirençlerden olduğunda zaman sabitleri de farklıdır.

? klasik
Bir RC alçak geçiren filtrede çıkış kondansatör uçlarından alınır. Giriş 0 V'tan 5 V'a anında sıçrayan bir kare dalgadır (R = 1 kΩ, C = 1 µF). Giriş 5 V'ta 2 ms kaldıktan sonra tekrar 0 V'a düşüyor. (a) Çıkışın 2 ms sonundaki değerini, (b) giriş 0 V'a düştükten 1 ms sonra çıkışı bulunuz. (c) Bu devrenin hızlı değişimleri neden "yumuşattığını" açıklayınız.
= τ = 1 ms. (a) V(2 ms) = 5(1 − e⁻²) ≈ 4,32 V. (b) Boşalma: 4,32e⁻¹ ≈ 1,59 V. (c) Kondansatörün gerilimi ani değişemez (q = CV, akım sınırlı); çıkış girişin hızlı sıçramalarını τ mertebesindeki sürede izler, bu yüzden τ'dan kısa sürede değişen (yüksek frekanslı) gürültüler süzülür. Puanlama: (a) 3, (b) 3, (c) 4.
> Ses sistemlerinde ve sensör ölçümlerinde gürültü azaltmak için bu filtre kullanılır.

? klasik
RC dolma devresinde akımın t = 0'daki eğimiyle (dI/dt) çizilen teğet doğrusunun zaman eksenini t = τ'da kestiğini gösteriniz. Bu özelliği ölçülen bir I(t) grafiğinden τ'yu bulmak için nasıl kullanırsınız?
= I = I₀e^(−t/τ) ⇒ dI/dt(0) = −I₀/τ. Teğet: I_t(t) = I₀ − (I₀/τ)t; sıfır olduğu an t = τ ✓. Grafikte başlangıç noktasındaki teğet çizilip zaman eksenini kestiği yer okunur. Alternatif olarak akımın I₀/e ≈ 0,368I₀'a düştüğü an da τ'yu verir; ln I – t grafiği eğimi −1/τ olan bir doğrudur (en güvenilir yöntem). Puanlama: türev 3, teğet 4, ölçüm yöntemleri 3.
> Deneysel verilerde logaritmik grafik, gürültüye karşı en sağlam yöntemdir.

? klasik
Bir defibrilatörün 32 µF'lık kondansatörü 5 kV'a doldurulacaktır; şarj devresinin direnci 50 kΩ'dur. (a) Kondansatörün %95 dolması ne kadar sürer? (b) Şarj sırasında kaynaktan çekilen en büyük akımı ve en büyük gücü bulunuz. (c) Hastanın vücut direnci 50 Ω ise boşalmanın zaman sabitini ve ilk andaki akımı hesaplayınız.
= (a) τ = 50 × 10³ · 32 × 10⁻⁶ = 1,6 s ⇒ t = τ ln 20 ≈ 4,8 s. (b) En büyük akım t = 0'da: 5000/50.000 = 0,1 A; kaynak gücü εI = 500 W (t = 0'da en büyük). (c) τ = 50 · 32 × 10⁻⁶ = 1,6 ms; I₀ = 5000/50 = 100 A. Puanlama: (a) 3, (b) 3, (c) 4.
> Aynı kondansatör büyük dirençle yavaş dolar, küçük dirençle çok hızlı boşalır.

## kolay

? klasik
R = 2 MΩ, C = 1 µF ve ε = 10 V'tan oluşan seri devrede (kondansatör başlangıçta boş) (a) zaman sabitini ve başlangıç akımını, (b) t = 4 s'deki yükü ve akımı, (c) kondansatörün son yükünü bulunuz.
= (a) τ = 2 × 10⁶ · 10⁻⁶ = 2 s; I₀ = 10/2 × 10⁶ = 5 µA. (b) q = Cε(1 − e^(−2)) = 10 µC · 0,8647 ≈ 8,65 µC; I = 5e⁻² ≈ 0,68 µA. (c) Q = Cε = 10 µC. Puanlama: (a) 3, (b) 5, (c) 2.
> Büyük dirençler zaman sabitini uzatır; sürenin ölçeği τ ile belirlenir.

? klasik
Bir kondansatör 1 kΩ'luk direnç üzerinden boşalırken gerilimi 10 V'tan 3,68 V'a 5 ms'de düşmektedir. Kondansatörün sığasını bulunuz.
= 3,68/10 = 0,368 ≈ e⁻¹ ⇒ t = τ = 5 ms. C = τ/R = 5 × 10⁻³/10³ = 5 µF. Puanlama: oran ve τ 5, C 5.
> Gerilimin e⁻¹ ≈ %36,8'ine düştüğü an doğrudan zaman sabitini verir.

## orta

? klasik
C₁ = 2 µF ve C₂ = 3 µF'lık kondansatörler seri bağlanıp R = 1 kΩ üzerinden ε = 10 V ile dolduruluyor (başlangıçta boşlar). (a) Zaman sabitini, (b) son durumda her kondansatörün yükünü ve gerilimini bulunuz.
= (a) C_eş = 2 · 3/5 = 1,2 µF ⇒ τ = 1000 · 1,2 × 10⁻⁶ = 1,2 ms. (b) Seri ⇒ aynı yük: Q = C_eşε = 12 µC; V₁ = 12/2 = 6 V, V₂ = 12/3 = 4 V. Puanlama: (a) 4, (b) 6.
> Birden çok kondansatör eşdeğer sığaya indirgendikten sonra tek RC devresi gibi çözülür.

## zor

? klasik
Bir RC devresinde 500 µF'lık kondansatör 6 V'luk kaynakla dolarken gerilimin 0'dan 4 V'a çıkması 2 s sürmektedir. (a) Zaman sabitini ve direnci bulunuz. (b) Aynı devrede gerilimin 4 V'tan 5 V'a çıkması ne kadar sürer?
= (a) 4 = 6(1 − e^(−2/τ)) ⇒ e^(−2/τ) = 1/3 ⇒ τ = 2/ln 3 ≈ 1,82 s ⇒ R = τ/C ≈ 3,64 kΩ. (b) 5 V'a ulaşma süresi: e^(−t/τ) = 1/6 ⇒ t = τ ln 6 ≈ 3,26 s ⇒ 4 V'tan 5 V'a: 3,26 − 2 = 1,26 s (= τ ln 2). Puanlama: (a) 5, (b) 5.
> Kalan farkın yarıya inmesi her zaman τ ln 2 sürer (4 V'ta fark 2 V, 5 V'ta 1 V).
