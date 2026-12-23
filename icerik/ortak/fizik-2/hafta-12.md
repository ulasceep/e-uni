# 12. Hafta: İndüktans ve RL Devreleri

## kolay

? coktan
İndüktansın SI birimi hangisidir?
* Henry
- Tesla
- Weber
- Farad
- Ohm
> 1 H = 1 V·s/A. {{neden: Öz indüksiyon emk tanımından Henry birimini aç}}

? coktan
RL devresinin zaman sabiti nedir?
- RC
* L/R
- R/L
- √(LC)
- LR
> τ = L/R. {{neden: -}}

? coktan
0,4 H'lik bir bobinden geçen akım 0,02 s'de 0'dan 5 A'e çıkarsa indüklenen emk'nın büyüklüğü nedir?
- 10 V
- 40 V
* 100 V
- 2 V
- 0,1 V
> L ΔI/Δt.

? coktan
Bir bobinde depolanan manyetik enerji hangisidir?
- LI
- L²I/2
- I²/(2L)
* LI²/2
- LI/2
> U = (1/2)LI². {{neden: -}}

? coktan
LC devresinin açısal salınım frekansı nedir?
- √(LC)
- LC
- 1/(LC)
- √(L/C)
* 1/√(LC)
> ω = 1/√(LC). {{neden: -}}

? dy
Anahtar kapatıldığı anda ideal bir bobinden geçen akım sıfırdır ve bobin açık devre gibi davranır.
= doğru
> Akım aniden değişemez.

? klasik
Uzunluğu 50 cm, yarıçapı 2 cm, sarım sayısı 1000 olan hava çekirdekli bir selenoid için (a) indüktansı türetip hesaplayınız. (b) 2 A akımda depolanan enerjiyi bulunuz. (c) Akım 0,1 s'de düzgün olarak sıfıra inerse indüklenen emk nedir?
= (a) B = µ₀NI/l; NΦ = N · BA = µ₀N²AI/l ⇒ L = µ₀N²A/l = 4π × 10⁻⁷ · 10⁶ · π(0,02)²/0,5 ≈ 3,16 × 10⁻³ H. (b) U = (1/2)LI² ≈ 0,5 · 3,16 × 10⁻³ · 4 ≈ 6,3 mJ. (c) |ε| = L ΔI/Δt = 3,16 × 10⁻³ · 2/0,1 ≈ 0,063 V. Puanlama: (a) 5, (b) 3, (c) 2. {{neden: Selenoid içindeki manyetik alan formülünü yaz ¦ Toplam akıyı sarım sayısı, manyetik alan ve kesit çarpımıyla yaz ¦ Öz indüktans tanımından toplam akıyı akıma böl ¦ Bobinde depolanan manyetik enerji formülünü uygula ¦ Öz indüksiyon emk formülüne akım değişim hızını yerleştir}}
> İndüktans N² ile artar: sarım sayısını iki katına çıkarmak L'yi dört katına çıkarır.

? klasik
ε = 12 V, R = 6 Ω, L = 0,3 H'den oluşan seri RL devresinde anahtar t = 0'da kapatılıyor. (a) Zaman sabitini ve son akımı, (b) t = τ'daki akımı, (c) akımın son değerin yarısına ulaştığı anı, (d) son durumda bobinde depolanan enerjiyi bulunuz.
= (a) τ = L/R = 0,05 s; I_son = 2 A. (b) I(τ) = 2(1 − e⁻¹) ≈ 1,26 A. (c) 1 − e^(−t/τ) = 0,5 ⇒ t = τ ln 2 ≈ 34,7 ms. (d) U = (1/2)(0,3)(4) = 0,6 J. Puanlama: (a) 3, (b) 2, (c) 3, (d) 2. {{neden: RL devresi zaman sabiti formülünü uygula ¦ Kararlı durumda Ohm yasasıyla ε değerini R'ye böl ¦ RL akım kurulma denkleminde t yerine τ yaz ¦ Akımın son değerin yarısına eşit olma koşulunu yaz ¦ Üstel terimi yalnız bırakıp iki tarafın doğal logaritmasını al ¦ Bobin enerji formülünde son akımı yerine koy}}
> RL kurulma eğrisi RC dolma eğrisiyle aynı biçimdedir.

? klasik
RL devresinde akım kurulması için Kirchhoff halka denklemini yazınız ve I(0) = 0 koşuluyla I(t) = (ε/R)(1 − e^(−Rt/L)) çözümünü elde ediniz.
= ε − IR − L dI/dt = 0 ⇒ L dI/dt = ε − IR ⇒ dI/(ε − IR) = dt/L. İntegral: −(1/R) ln(ε − IR) = t/L + K; I(0) = 0 ⇒ K = −(1/R) ln ε. ln((ε − IR)/ε) = −Rt/L ⇒ I = (ε/R)(1 − e^(−Rt/L)). Puanlama: denklem 4, ayırma ve integral 4, sonuç 2. {{neden: RL devresi için Kirchhoff gerilim yasasını yaz ¦ Türevli terimi denklemin bir tarafında yalnız bırak ¦ Diferansiyel denklemin değişkenlerini I ve t olarak ayır ¦ İki tarafın belirsiz integralini al ¦ Başlangıç koşulunu yaz ¦ Başlangıç koşuluyla K sabitini bulup logaritmaları birleştir ¦ İki tarafın üstelini alıp I akımını yalnız bırak}}
> Bobin üzerindeki gerilim V_L = εe^(−t/τ) başlangıçta ε, sonra sıfırdır.

? klasik
0,5 H'lik bir bobinden 3 A akım geçerken kaynak çıkarılıp bobin 10 Ω'luk direnç üzerinden boşaltılıyor. (a) Akımın zamana bağlı ifadesini, (b) akımın 1 A'e düşme süresini, (c) dirençte açığa çıkan toplam ısıyı bulunuz.
= (a) τ = L/R = 0,05 s ⇒ I = 3e^(−t/0,05) A. (b) 1 = 3e^(−t/τ) ⇒ t = τ ln 3 ≈ 54,9 ms. (c) Q = (1/2)LI₀² = 0,5 · 0,5 · 9 = 2,25 J. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: RL boşalma devresinin zaman sabitini bul ¦ Üstel azalan RL boşalma akım denklemine verileri yerleştir ¦ Akım ifadesini verilen hedef akım değerine eşitle ¦ İki tarafın doğal logaritmasını alarak t süresini çek ¦ Enerji korunumundan toplam ısıyı başlangıç manyetik enerjisine eşitle}}
> Bobinin manyetik enerjisi tamamen dirençte ısıya dönüşür.

? klasik
L = 10 mH ve C = 1 µF'tan oluşan bir LC devresinde kondansatör başlangıçta Q = 10 µC yüklüdür. (a) Salınımın açısal frekansını, frekansını ve periyodunu, (b) en büyük akımı, (c) toplam enerjiyi bulunuz.
= (a) ω = 1/√(10⁻² · 10⁻⁶) = 10⁴ rad/s; f ≈ 1592 Hz; T ≈ 0,628 ms. (b) I_maks = ωQ = 0,1 A. (c) U = Q²/(2C) = 10⁻¹⁰/(2 × 10⁻⁶) = 5 × 10⁻⁵ J (= LI_maks²/2 = 0,5 · 0,01 · 0,01 ✓). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: LC devresi açısal frekans formülüne L ve C değerlerini koy ¦ Açısal frekansı iki pi sayısına bölerek frekansa geç ¦ Frekansın tersini alarak salınım periyodunu bul ¦ Yük fonksiyonunun türevinden en büyük akımı ωQ ile bul ¦ Başlangıçtaki kondansatör enerjisinden toplam enerjiyi bul}}
> Enerji kondansatör ile bobin arasında periyodun dörtte birinde tamamen aktarılır.

? klasik
Öz indüktansı ve karşılıklı indüktansı tanımlayınız. Uzun bir selenoidin (n₁ = 2000 sarım/m, yarıçap 2 cm) etrafına 50 sarımlı ikinci bir bobin sarılmıştır. Karşılıklı indüktansı bulunuz ve selenoid akımı 100 A/s hızla değişirken ikinci bobinde indüklenen emk'yı hesaplayınız.
= Öz indüktans: bobinin kendi akımının değişiminden kendisinde emk indüklenmesinin ölçüsü, L = NΦ/I. Karşılıklı indüktans: bir bobindeki akım değişiminin diğer bobinde emk indüklemesinin ölçüsü, M = N₂Φ₂₁/I₁. Hesap: B₁ = µ₀n₁I₁; ikinci bobinden geçen akı (yalnızca selenoid kesitinden) Φ = B₁πr² ⇒ M = N₂µ₀n₁πr² = 50 · 4π × 10⁻⁷ · 2000 · π · 4 × 10⁻⁴ ≈ 1,58 × 10⁻⁴ H. ε₂ = M dI₁/dt ≈ 0,0158 V. Puanlama: tanımlar 3, M 4, emk 3. {{neden: Selenoid içindeki manyetik alanı yaz ¦ Manyetik alanı selenoid kesit alanıyla çarp ¦ Karşılıklı indüktans tanımından M'yi, ardından Faraday yasasıyla emk'yı bul}}
> Dış bobinin yarıçapı M'yi etkilemez; akı yalnızca selenoid içindedir.

## orta

? coktan
L = 10 mH, C = 1 µF LC devresinin frekansı yaklaşık nedir?
* 1,59 kHz
- 159 Hz
- 10 kHz
- 15,9 kHz
- 100 Hz
> ω = 10⁴ rad/s. {{neden: LC devresi açısal frekans formülünü uygula}}

? coktan
ε = 12 V, R = 6 Ω, L = 0,3 H'lik RL devresinde t = τ anında akım yaklaşık nedir?
- 0,74 A
* 1,26 A
- 2 A
- 1 A
- 0,5 A
> 2(1 − e⁻¹).

? coktan
1 T'lik manyetik alanın enerji yoğunluğu yaklaşık nedir?
- 4 J/m³
- 4 × 10³ J/m³
* 4 × 10⁵ J/m³
- 4 × 10⁷ J/m³
- 0,5 J/m³
> B²/(2µ₀).

? coktan
İndüktif bir devrede akım ani kesildiğinde neden kıvılcım oluşur?
- Direnç sıfıra iner
- Kondansatör boşalır
- Manyetik alan yok olmaz
* dI/dt çok büyür ve bobin çok yüksek bir emk indükler
- Pil kısa devre olur
> ε = −L dI/dt. {{neden: Öz indüksiyon emk formülünü yaz}}

? coktan
LC devresinde bobin enerjisinin en büyük olduğu anda kondansatörün yükü nedir?
- Q
- Q/2
- Q/√2
- −Q
* Sıfır
> Tüm enerji manyetik alandadır.

? dy
Kararlı durumdaki bir DC devresinde ideal bir bobin kısa devre gibi davranır.
= doğru
> dI/dt = 0 ⇒ üzerinde gerilim yok. {{neden: Kararlı DC akımında zamana göre değişim sıfırdır ¦ Öz indüksiyon emk formülünde dI/dt sıfır olduğundan gerilim sıfırlanır}}

? klasik
ε = 12 V'luk kaynağa R₁ = 4 Ω seri bağlıdır; R₁'in ardından birbirine paralel R₂ = 12 Ω ve ideal L = 0,6 H bağlanmıştır. Anahtar t = 0'da kapatılıyor. (a) t = 0⁺ anında R₁, R₂ ve L'den geçen akımları, (b) kararlı durumdaki akımları, (c) bobin akımının zaman sabitini bulunuz.
= (a) t = 0⁺: bobin açık devre (I_L = 0) ⇒ R₁ ve R₂ seri: I = 12/16 = 0,75 A (R₁ ve R₂'den), I_L = 0. (b) t → ∞: bobin kısa devre ⇒ R₂ kısa devre olur, I_R₂ = 0; I = I_L = 12/4 = 3 A. (c) Bobinin gördüğü Thévenin direnci R₁ ∥ R₂ = 3 Ω ⇒ τ = L/R_th = 0,2 s. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Bobin akımı ani değişemediğinden başlangıçta açık devre gibi davranır ¦ Seri dirençlerin toplamına Ohm yasasını uygula ¦ Kararlı durumda akım değişmediğinden ideal bobin kısa devre olur ¦ Paralel kısa devre yüzünden R₂ üzerinden akım geçmez ¦ Devrede yalnızca R₁ kaldığından Ohm yasasıyla akımı bul ¦ Gerilim kaynağını kısa devre yapıp bobin uçlarından eşdeğer direnci bul ¦ Thévenin direnciyle RL zaman sabitini bul}}
> Bobinde "başlangıçta açık, sonda kısa" kuralı, kondansatördeki kuralın tersidir.

? klasik
LC devresinde toplam enerjinin korunduğunu gösteriniz: q(t) = Q cos ωt ise U_E(t) ve U_B(t)'yi bulup toplamın sabit olduğunu kanıtlayınız. Elektrik ve manyetik enerjilerin eşit olduğu anlarda yük ne kadardır?
= U_E = q²/(2C) = (Q²/2C) cos²ωt. I = dq/dt = −ωQ sin ωt ⇒ U_B = (1/2)LI² = (1/2)Lω²Q² sin²ωt = (Q²/2C) sin²ωt (Lω² = 1/C). Toplam = (Q²/2C)(cos² + sin²) = Q²/(2C) sabit. Eşitlik: cos²ωt = sin²ωt ⇒ |q| = Q/√2. Puanlama: U_E 2, U_B 4, toplam 2, eşitlik 2. {{neden: Verilen q(t) ifadesini kondansatör enerji formülüne yerleştir ¦ Yük fonksiyonunun zamana göre türevini alarak akımı bul ¦ Akımı bobin enerji formülüne koyup LC frekans bağıntısını kullan ¦ İki enerjiyi toplayıp trigonometrik özdeşlikle sadeleştir ¦ Elektrik ve manyetik enerji ifadelerini birbirine eşitle ¦ Trigonometrik eşitlikten cos ωt değerini çekip yük ifadesine koy}}
> Kütle–yay sisteminde kinetik ve potansiyel enerji alışverişinin elektriksel karşılığıdır.

? klasik
Dikdörtgen kesitli bir toroidin sarım sayısı N = 500, yüksekliği h = 2 cm, iç ve dış yarıçapları a = 10 cm, b = 12 cm'dir. İndüktansını Ampère yasası ve akı integraliyle türetip hesaplayınız.
= İçeride B = µ₀NI/(2πr). Kesitten geçen akı: Φ = ∫_a^b B h dr = (µ₀NIh/2π) ln(b/a). L = NΦ/I = (µ₀N²h/2π) ln(b/a) = 2 × 10⁻⁷ · 250.000 · 0,02 · ln 1,2 ≈ 1,82 × 10⁻⁴ H = 0,182 mH. Puanlama: alan 2, akı integrali 4, sonuç 4. {{neden: Toroid içindeki manyetik alanı Ampère yasasından yaz ¦ Dikdörtgen kesit boyunca r'ye göre akı integralini al ¦ Öz indüktans tanımından L ifadesini yazıp verileri yerine koy}}
> b − a ≪ a ise ln(b/a) ≈ (b − a)/a ve sonuç selenoid formülüne yaklaşır.

? klasik
Bir otomobilin ateşleme bobininde birincil devre akımı 4 A'dir; birincil sargının indüktansı 8 mH'dir. Kontak açıldığında akım 10 µs'de sıfıra iniyor. (a) Birincil sargıda indüklenen ortalama emk'yı bulunuz. (b) Karşılıklı indüktans 0,8 H ise ikincil sargıda indüklenen emk ne olur? (c) Bu yüksek gerilimin neden gerekli olduğunu açıklayınız.
= (a) |ε₁| = L ΔI/Δt = 8 × 10⁻³ · 4/10⁻⁵ = 3200 V. (b) |ε₂| = M ΔI/Δt = 0,8 · 4/10⁻⁵ = 3,2 × 10⁵ V (gerçekte kayıplar nedeniyle ≈ 20–40 kV). (c) Buji tırnakları arasındaki sıkıştırılmış yakıt–hava karışımında kıvılcım oluşması (havanın delinmesi) için on binlerce volt gerekir; 12 V'luk aküden bu gerilim ancak akımın ani kesilmesiyle elde edilir. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Öz indüksiyon emk formülüne birincil sargı verilerini yerleştir ¦ Karşılıklı indüksiyon emk formülüne M ve akım değişim hızını yerleştir}}
> Bu, indüktif devrelerdeki ani akım kesilmesinin faydalı bir kullanımıdır.

? klasik
Manyetik alanın enerji yoğunluğunun u_B = B²/(2µ₀) olduğunu, ideal bir selenoidin enerjisi U = LI²/2'den türetiniz. MR cihazında 3 T'lik alan, 1 m çaplı ve 1,5 m uzunluğunda bir silindirik hacimde bulunsun; depolanan enerjiyi tahmin ediniz.
= Selenoid: L = µ₀n²Al, B = µ₀nI ⇒ I = B/(µ₀n). U = (1/2)µ₀n²Al · B²/(µ₀²n²) = (B²/(2µ₀))(Al) ⇒ u = U/(Al) = B²/(2µ₀). MR: u = 9/(2 · 4π × 10⁻⁷) ≈ 3,58 × 10⁶ J/m³; hacim π(0,5)²(1,5) ≈ 1,18 m³ ⇒ U ≈ 4,2 × 10⁶ J (≈ 4 MJ). Puanlama: türetme 5, hesap 5. {{neden: İdeal selenoidin indüktans ve manyetik alan formüllerini yaz ¦ Manyetik alan denkleminden akımı B cinsinden çek ¦ L ve I ifadelerini bobin enerji formülüne yerleştirip sadeleştir ¦ Toplam enerjiyi selenoid hacmine bölerek enerji yoğunluğunu bul ¦ Türetilen enerji yoğunluğu formülüne MR alan değerini yerleştir ¦ Silindir hacim formülüyle MR bölgesinin hacmini bul ¦ Enerji yoğunluğunu hacimle çarparak toplam enerjiyi bul}}
> Süperiletken mıknatısın aniden normale dönmesi ("quench") bu büyük enerjinin hızla açığa çıkması demektir.

? klasik
Bir RL devresinde (L = 2 H, R = 10 Ω, ε = 20 V) anahtar kapatıldıktan sonra (a) t = 0,2 s'de bobindeki gerilimi ve akımın değişim hızını, (b) bu anda dirençte harcanan güç, bobinde depolanma hızı ve kaynağın verdiği gücü bulunuz; güç dengesini gösteriniz.
= τ = 0,2 s. (a) I = 2(1 − e⁻¹) ≈ 1,264 A; V_L = εe⁻¹ ≈ 7,36 V; dI/dt = V_L/L ≈ 3,68 A/s. (b) P_R = I²R ≈ 15,98 W; P_L = LI dI/dt = V_L I ≈ 9,30 W; P_kaynak = εI ≈ 25,28 W; 15,98 + 9,30 ≈ 25,28 ✓. Puanlama: (a) 4, (b) 6. {{neden: RL zaman sabiti formülüyle L değerini R'ye böl ¦ RL akım kurulma denkleminde t yerine τ yaz ¦ Bobin geriliminin üstel azalma formülünde t yerine τ yaz ¦ Öz indüksiyon gerilim formülünden dI/dt değerini çek ¦ Dirençte harcanan gücü Joule yasasıyla bul ¦ Bobinde enerji depolanma hızını V_L ile I çarpımından bul ¦ Kaynağın sağladığı gücü ε ile I çarpımından bul ¦ Direnç ve bobin güçlerini toplayarak kaynak gücüyle karşılaştır}}
> Akım kurulurken kaynak gücünün bir kısmı manyetik alanda depolanır.

## zor

? coktan
Dikdörtgen kesitli toroid (N = 500, h = 2 cm, a = 10 cm, b = 12 cm) indüktansı yaklaşık nedir?
* 0,18 mH
- 1,8 mH
- 18 mH
- 18 µH
- 0,018 mH
> (µ₀N²h/2π) ln(b/a).

? coktan
Eş eksenli bir kablonun (b/a = 4) birim uzunluk başına indüktansı yaklaşık nedir?
- 2,8 mH/m
* 0,28 µH/m
- 28 µH/m
- 2,8 nH/m
- 0,28 H/m
> (µ₀/2π) ln 4.

? coktan
LC devresinde elektrik ve manyetik enerjinin eşit olduğu anda kondansatörün yükü nedir?
- Q/2
- Q
* Q/√2
- 0
- Q/4
> q² = Q²/2. {{neden: Elektrik enerjisini toplam enerjinin yarısına eşitle}}

? coktan
Paralel R₂ ve L'nin R₁ ile seri bağlı olduğu devrede (R₁ = 4 Ω, R₂ = 12 Ω, L = 0,6 H) bobin akımının zaman sabiti nedir?
- 0,15 s
- 0,05 s
- 0,6 s
* 0,2 s
- 0,04 s
> L/(R₁ ∥ R₂).

? coktan
İki bobin seri bağlıdır ve aralarında karşılıklı indüktans M vardır; akıları birbirini destekleyecek şekilde bağlanırsa eşdeğer indüktans nedir?
- L₁ + L₂
- L₁ + L₂ − 2M
- L₁L₂/(L₁ + L₂)
- M
* L₁ + L₂ + 2M
> Her bobin diğerinin akısından da etkilenir.

? dy
Bir bobinin indüktansı, içinden geçen akımın büyüklüğüne bağlıdır (hava çekirdekli bobinde).
= yanlış
> L yalnızca geometriye (ve çekirdeğe) bağlıdır.

? klasik
İç yarıçapı a, dış yarıçapı b olan eş eksenli bir kablonun (akım iç iletkenin yüzeyinden gidip dış iletkenden döner) birim uzunluk başına indüktansını, (a) iletkenler arasındaki akıdan, (b) manyetik enerji yoğunluğunun integralinden bulunuz; sonuçları karşılaştırınız. b/a = 4 için hesaplayınız.
= Arada B = µ₀I/(2πr). (a) l uzunluk için akı Φ = ∫_a^b B l dr = (µ₀Il/2π) ln(b/a) ⇒ L/l = (µ₀/2π) ln(b/a). (b) U = ∫ (B²/2µ₀) 2πrl dr = (µ₀I²l/4π) ln(b/a); U = LI²/2 ⇒ L/l = (µ₀/2π) ln(b/a) ✓ aynı. Sayısal: 2 × 10⁻⁷ · ln 4 ≈ 2,77 × 10⁻⁷ H/m. Puanlama: (a) 4, (b) 4, sayısal 2. {{neden: İletkenler arasındaki manyetik alanı Ampère yasasından yaz ¦ İç ve dış yarıçaplar arasında akı integralini al ¦ İndüktans tanımından akıyı akıma ve uzunluğa böl ¦ Manyetik enerji yoğunluğunu silindirik kabuk hacmi üzerinden integralle ¦ Bobin enerji formülünü yaz ¦ İki enerji ifadesini eşitleyip birim uzunluk başına L'yi çek ¦ Bulunan formülde verilen yarıçap oranını yerine koy}}
> Enerji yöntemi, akının tanımlanmasının zor olduğu durumlarda (kalın iletken içi) özellikle kullanışlıdır.

? klasik
Bir RLC seri devresinde (L = 10 mH, C = 1 µF, R küçük) kondansatör başlangıçta 10 µC yüklüdür. Direnç enerji kaybettirdiği için yükün genliği q(t) ≈ Q e^(−Rt/(2L)) ile azalır. (a) R = 2 Ω için genliğin yarıya inme süresini, (b) bu sürede kaç salınım yapıldığını bulunuz. (c) Salınımın hiç olmaması (aşırı sönüm) için R'nin en küçük değeri nedir (R_k = 2√(L/C))?
= (a) e^(−Rt/(2L)) = 1/2 ⇒ t = (2L/R) ln 2 = (0,02/2) · 0,693 ≈ 6,93 ms. (b) f ≈ 1592 Hz ⇒ 6,93 × 10⁻³ · 1592 ≈ 11 salınım. (c) R_k = 2√(0,01/10⁻⁶) = 2 · 100 = 200 Ω. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Genliğin yarıya inmesi için üstel çarpanı yarıya eşitle ¦ İki tarafın doğal logaritmasını alıp t süresini çek ¦ LC devresinin salınım frekansını bul ¦ Geçen süreyi frekansla çarparak salınım sayısını bul ¦ Verilen kritik direnç formülüne L ve C değerlerini yerleştir}}
> Sönümlü salınım, mekanikteki sürtünmeli yay–kütle sistemiyle aynı matematiksel yapıdadır.

? klasik
İndüktansları L₁ ve L₂, karşılıklı indüktansı M olan iki bobin seri bağlanmıştır. (a) Akıları birbirini destekleyecek ve zayıflatacak şekilde bağlandığında eşdeğer indüktansları türetiniz. (b) Bu iki ölçüm (L₊ = 0,9 H ve L₋ = 0,5 H) verildiğinde M'yi bulunuz. (c) L₁ = 0,4 H, L₂ = 0,3 H ise bağlaşım katsayısı k = M/√(L₁L₂) nedir?
= (a) Aynı I akımı: her bobindeki emk L₁ dI/dt ± M dI/dt ve L₂ dI/dt ± M dI/dt ⇒ L_eş = L₁ + L₂ ± 2M. (b) L₊ − L₋ = 4M ⇒ M = 0,4/4 = 0,1 H. (c) k = 0,1/√0,12 ≈ 0,289. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Her bobin için öz ve karşılıklı indüksiyon emk'larını yaz ¦ İki bobinin emk'larını toplayıp dI/dt katsayısından L_eş değerini oku ¦ Destekleyici ve zayıflatıcı eşdeğer indüktans ifadelerini birbirinden çıkar ¦ Eşitlikten karşılıklı indüktans M değerini çek ¦ Verilen bağlaşım katsayısı formülünde değerleri yerine koy}}
> Bu yöntem M'yi ölçmenin pratik bir yoludur; k = 1 tam bağlaşımı (ideal transformatör) gösterir.

? klasik
Selenoid biçimli bir bobinden (L = 0,5 H, iç direnç 5 Ω) 2 A akım geçerken bobin, 1 kΩ'luk bir voltmetre ile birlikte devreden ayrılıyor (voltmetre bobine paralel kalıyor). (a) Akım kesildiği anda voltmetrenin gösterdiği gerilimi, (b) akımın sönmesinin zaman sabitini bulunuz. (c) Bu durumun ölçü aletine zarar verebileceğini açıklayınız.
= (a) Bobin akımı aniden değişemez; 2 A akım voltmetre üzerinden devam eder ⇒ V = IR_V = 2 · 1000 = 2000 V (bobin uçlarında, ters işaretli). (b) τ = L/(R_bobin + R_V) = 0,5/1005 ≈ 0,5 ms. (c) Voltmetre normalde birkaç volt ölçerken 2000 V'luk ani gerilim yalıtımı delebilir veya devreyi yakabilir; bu nedenle indüktif yükler ayrılmadan önce ölçü aletleri sökülür ya da koruma diyotu kullanılır. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Voltmetreden geçen akıma Ohm yasasını uygula ¦ Seri toplam dirençle RL zaman sabitini bul}}
> İndüktif devrelerde "akım süreklidir, gerilim değil" ilkesi tehlikeli aşırı gerilimlerin kaynağıdır.

? klasik
Bir kablosuz şarj sisteminde verici bobindeki akım I₁(t) = I₀ sin ωt (I₀ = 2 A, f = 100 kHz), alıcı bobinle karşılıklı indüktansı M = 5 µH'dir. (a) Alıcı bobinde indüklenen emk'nın en büyük değerini, (b) alıcı devre direnci 10 Ω ise (alıcının öz indüktansını ihmal ederek) ortalama gücü bulunuz. (c) Bobinler arası uzaklık arttığında verimin neden hızla düştüğünü açıklayınız.
= (a) ε₂ = M dI₁/dt = MI₀ω cos ωt ⇒ ε_maks = 5 × 10⁻⁶ · 2 · 2π · 10⁵ ≈ 6,28 V. (b) P_ort = ε_maks²/(2R) ≈ 39,5/20 ≈ 1,97 W. (c) Verici bobinin alanı uzaklıkla hızla (eksende ≈ 1/z³) azalır; M ve dolayısıyla indüklenen emk ve aktarılan güç hızla düşer; bu yüzden telefon şarj cihazın üzerine tam oturmalıdır. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Karşılıklı indüksiyon formülüyle verici akımının zamana göre türevini al ¦ Kosinüs katsayısından tepe emk değerini bul ¦ Sinüsoidal gerilim için ortalama güç formülünü uygula}}
> Yüksek frekans, aynı M ile daha büyük emk elde etmeyi sağlar.

## kolay

? klasik
1 H'lik bir bobinden 1 A akım geçerken ve 1 µF'lık bir kondansatör 1000 V'a doluyken depolanan enerjileri karşılaştırınız. Enerjinin her iki elemanda hangi alanda depolandığını belirtiniz.
= Bobin: U = (1/2)LI² = 0,5 · 1 · 1 = 0,5 J (manyetik alanda). Kondansatör: U = (1/2)CV² = 0,5 · 10⁻⁶ · 10⁶ = 0,5 J (elektrik alanında). İkisi eşittir. Puanlama: bobin 4, kondansatör 4, alanlar 2. {{neden: Bobin manyetik enerji formülünde verilenleri yerine koy ¦ Kondansatör elektrik enerji formülünde verilenleri yerine koy}}
> Bobin enerjiyi akım taşırken, kondansatör yüklüyken depolar.

## orta

? klasik
Hava çekirdekli bir selenoidin indüktansı L = µ₀N²A/l'dir. Aşağıdaki değişikliklerin her biri tek başına yapılırsa L kaç katına çıkar? (a) Sarım sayısı iki katına çıkarılır (uzunluk aynı). (b) Aynı sarım sayısıyla uzunluk iki katına çıkarılır. (c) Yarıçap iki katına çıkarılır. (d) Göreli geçirgenliği 1000 olan demir çekirdek konur.
= (a) N² ⇒ 4 kat. (b) 1/l ⇒ 1/2. (c) A = πr² ⇒ 4 kat. (d) µ₀ yerine µ = 1000µ₀ ⇒ 1000 kat (doymamış çekirdekte). Puanlama: her şık 2,5. {{neden: Formülde L indüktansının N karesiyle orantılı olduğunu belirle ¦ Sarım sayısı iki katına çıktığından karesini al ¦ Formülde L indüktansının l ile ters orantılı olduğunu belirle ¦ Uzunluk iki katına çıktığından indüktansı yarıya indir ¦ Kesit alanının yarıçapın karesiyle orantılı olduğunu yaz ¦ Yarıçap iki katına çıktığından bu oranın karesini al ¦ Demir çekirdek için manyetik geçirgenliği göreli katsayıyla çarp ¦ L geçirgenlikle doğru orantılı olduğundan katsayıyı doğrudan uygula}}
> Elektromıknatıs ve transformatörlerde demir çekirdek kullanılmasının nedeni (d)'dir.

## zor

? klasik
Bir FM radyonun ayar devresinde L = 2 µH'lik bobin ve ayarlanabilir kondansatör kullanılmaktadır. 88–108 MHz bandını tarayabilmek için kondansatörün hangi aralıkta ayarlanabilmesi gerekir? Hangi uçta sığa daha büyüktür?
= f = 1/(2π√(LC)) ⇒ C = 1/(4π²f²L). 88 MHz: C = 1/(4π² · (88 × 10⁶)² · 2 × 10⁻⁶) ≈ 1,64 pF. 108 MHz: ≈ 1,09 pF. Aralık ≈ 1,09–1,64 pF; düşük frekansta (88 MHz) sığa daha büyüktür (C ∝ 1/f²). Puanlama: formül 3, iki değer 3 + 3, yorum 1. {{neden: LC devresi rezonans frekansı formülünü yaz ¦ İki tarafın karesini alıp C sığasını yalnız bırak ¦ Sığa formülünde alt sınır frekansını yerine koy}}
> Bu kadar küçük sığalarda devre elemanlarının parazitik sığaları bile önemlidir.
