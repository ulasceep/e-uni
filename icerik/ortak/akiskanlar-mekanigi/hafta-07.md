# 7. Hafta: Akışkan Kinematiği

## kolay

? coktan
Daimi bir akışta parçacık ivmesinin hangi bileşeni her zaman sıfırdır?
- Taşınım ivmesi
* Yerel ivme (∂V⃗/∂t)
- Merkezcil ivme
- Toplam ivme
- Hiçbiri
> Daimi akışta alan değişkenleri zamanla değişmez.

? coktan
Hız alanı u = 3x, v = −3y (m/s) ile verilen iki boyutlu akış için hangisi doğrudur?
- Akış sıkıştırılabilirdir
* Akış sıkıştırılamazdır (∇·V⃗ = 0)
- Akış daimi değildir
- Akış bir boyutludur
- Akış her yerde durgundur
> ∂u/∂x + ∂v/∂y = 3 − 3 = 0. {{neden: İki boyutlu süreklilik denkleminde hız türevlerini topla}}

? coktan
Hız dağılımı u_θ = K/r olan serbest girdabın vortisitesi nedir?
- 2K
- K/r²
* Sıfır
- 2K/r
- Sonsuz
> ζ = (1/r) d(r u_θ)/dr = (1/r) dK/dr = 0. {{neden: Kutupsal koordinatlarda vortisite tanımını uygula; sabitin türevi sıfırdır}}

? coktan
Kap ile birlikte Ω = 5 rad/s ile katı gibi dönen bir sıvıda vortisite kaç s⁻¹'dir?
- 0
- 2,5
- 5
* 10
- 25
> Katı cisim dönmesinde ζ = 2Ω.

? coktan
Euler tanımlamasının temel özelliği hangisidir?
- Her parçacık ayrı ayrı izlenir
* Özellikler sabit noktalarda konum ve zamanın fonksiyonu olarak tanımlanır
- Yalnızca durgun akışkanlara uygulanır
- Yalnızca sistemler için geçerlidir
- Kuvvetleri doğrudan verir
> Euler yaklaşımı alan değişkenleriyle çalışır.

? dy
Daimi akışta akım çizgileri, yörünge çizgileri ve iz çizgileri çakışır.
= doğru
> Hız alanı zamanla değişmediğinden parçacıklar aynı akım çizgisini izler.

? dy
Akım çizgisi, belirli bir parçacığın zaman içinde izlediği gerçek yoldur.
= yanlış
> Bu tanım yörünge çizgisidir; akım çizgisi belirli bir anda hız vektörlerine teğet olan eğridir.

? dy
Bacadan sürekli çıkan dumanın oluşturduğu çizgi bir iz çizgisidir.
= doğru
> Aynı noktadan art arda geçmiş parçacıkların birleşimidir.

? klasik
Lagrange ve Euler tanımlamalarını karşılaştırınız; her biri için bir ölçüm örneği veriniz.
= Lagrange tanımlamasında tek tek parçacıklar izlenir; konum, hız ve ivme zamanın fonksiyonudur (örnek: okyanusa bırakılan sürüklenen şamandıraların izlenmesi, parçacık izleme). Euler tanımlamasında uzayda sabit bir bölge seçilir ve özellikler konum ve zamanın fonksiyonu olarak alan değişkenleriyle verilir (örnek: rüzgâr tünelinde sabit noktaya konmuş hız sondası, Pitot tüpü). Puanlama: tanımlar 2+2, örnekler 1+1.
> Akışkanlar mekaniğinde çoğunlukla Euler yaklaşımı kullanılır.

? klasik
Yerel ivme ve taşınım ivmesini tanımlayınız; daimi akışta parçacıkların ivmelenebileceğini bir örnekle açıklayınız.
= Yerel ivme ∂V⃗/∂t, sabit bir noktada hızın zamanla değişimidir. Taşınım ivmesi (V⃗·∇)V⃗, parçacığın hızın farklı olduğu bir bölgeye taşınmasından doğar. Daimi akışta yerel ivme sıfırdır ama taşınım ivmesi sıfır olmayabilir: sabit debili bir bahçe hortumunun daralan ucunda su parçacıkları hızlanır. Puanlama: tanımlar 3, örnek 3.
> a⃗ = ∂V⃗/∂t + (V⃗·∇)V⃗. {{neden: Toplam ivmeyi yerel ve taşınım terimlerinin toplamı olarak yaz}}

? klasik
Akım çizgisi, yörünge çizgisi, iz çizgisi ve zaman çizgisini tanımlayınız.
= Akım çizgisi: belirli bir anda her noktasında hız vektörüne teğet eğri. Yörünge çizgisi: tek bir parçacığın izlediği yol. İz çizgisi: belirli bir noktadan art arda geçmiş parçacıkları birleştiren çizgi. Zaman çizgisi: belirli bir anda işaretlenmiş bitişik parçacıklardan oluşan çizginin sonraki konumu. Puanlama: her tanım 1,5.
> Daimi akışta ilk üçü çakışır.

? klasik
İki boyutlu hız alanı u = 2x, v = −2y (m/s) ile veriliyor. Durma noktasını bulunuz ve akışın sıkıştırılamaz olup olmadığını denetleyiniz.
= Durma noktası u = v = 0 ⇒ x = 0, y = 0 (orijin). ∇·V⃗ = ∂u/∂x + ∂v/∂y = 2 − 2 = 0 ⇒ sıkıştırılamaz. Puanlama: durma noktası 3, denetim 3. {{neden: Durma noktasında tüm hız bileşenlerini sıfıra eşitle ¦ Sıfıra eşitlenen hız ifadelerinden koordinatları çöz ¦ Sıkıştırılamazlık için hız alanının diverjansını al ¦ Diverjans sıfır çıktığı için akış sıkıştırılamazdır}}
> Bu alan bir duvara çarpan akışın düzlemsel modelidir.

? klasik
Bir lüle ekseni boyunca daimi hız dağılımı u = 3 + 2x (m/s, x metre) ile veriliyor. x = 1 m'deki parçacık ivmesini bulunuz.
= Daimi ⇒ a_x = u du/dx. x = 1 m'de u = 5 m/s, du/dx = 2 s⁻¹ ⇒ a_x = 10 m/s². Puanlama: bağıntı 3, sonuç 3. {{neden:  ¦ Daimi akışta yerel ivme sıfır olduğundan yalnızca taşınım ivmesi kalır ¦ Verilen konumda hızı ve hızın uzamsal türevini değerlendir ¦ Hız ile türevini çarparak parçacık ivmesini yaz}}
> İvme tamamen taşınım ivmesidir.

? klasik
Hız alanı u = 4y, v = 0 (m/s) olan akışın vortisitesini bulunuz ve akışın dönümlü olup olmadığını belirtiniz.
= ζ_z = ∂v/∂x − ∂u/∂y = 0 − 4 = −4 s⁻¹ ≠ 0 ⇒ akış dönümlüdür (saat yönünde dönme). Puanlama: hesap 4, yorum 2. {{neden: İki boyutlu vortisite tanımında kısmi türevleri al ¦ Vortisite sıfırdan farklı ve negatif olduğu için akış dönümlüdür}}
> Akım çizgileri düz olsa da kayma elemanları döndürür.

? klasik
Reynolds taşınım teoremini yazınız ve terimlerini sözle açıklayınız.
= dB_sis/dt = d/dt ∫_KH ρb dV + ∫_KY ρb(V⃗·n⃗)dA. Sol taraf sistemin B özelliğinin değişim hızıdır. İlk terim kontrol hacmi içindeki B miktarının zamanla değişimi (birikim), ikinci terim B'nin kontrol yüzeyinden net çıkış akısıdır (n⃗ dışa doğru, V⃗·n⃗ > 0 çıkış). Puanlama: denklem 2, terimler 4. {{neden: Sistem özelliğinin değişimini birikim ve net çıkış akısı toplamıyla yaz}}
> b = 1 kütle, b = V⃗ momentum, b = e enerji denklemini verir.

## orta

? coktan
Hız alanı V⃗ = x² i⃗ − 2xy j⃗ (m/s) ile veriliyor. (1, 2) noktasındaki ivmenin büyüklüğü yaklaşık kaç m/s²'dir?
- 2,00
- 4,00
* 4,47
- 6,00
- 8,94
> a_x = u∂u/∂x + v∂u/∂y = 2x³ = 2; a_y = u∂v/∂x + v∂v/∂y = 2x²y = 4 ⇒ |a| ≈ 4,47. {{neden: Daimi akışta x yönlü taşınım ivmesini kısmi türevlerle yaz ¦ Daimi akışta y yönlü taşınım ivmesini kısmi türevlerle yaz ¦ İki dik ivme bileşeninin Pisagor toplamıyla büyüklüğü yaz}}

? coktan
u = x, v = −y hız alanının akım çizgileri hangi denklemle verilir?
- y = Cx
- x² + y² = C
* xy = C
- y = C/x²
- x − y = C
> dy/dx = −y/x ⇒ ln y = −ln x + c ⇒ xy = C. {{neden: Akım çizgisi diferansiyel denkleminde v/u oranını yaz ¦ Değişkenleri ayırıp iki tarafın integralini al ¦ Logaritma özellikleriyle terimleri birleştirip üstel al}}

? coktan
Bir boyutlu daimi olmayan hız alanı u = 3tx (m/s) ile veriliyor. t = 1 s, x = 2 m'de parçacık ivmesi kaç m/s²'dir?
- 6
- 18
* 24
- 12
- 36
> a = ∂u/∂t + u∂u/∂x = 3x + (3tx)(3t) = 6 + 18 = 24. {{neden: Yerel ve taşınım ivmelerini toplayıp verilen t ve x değerlerini koy}}

? coktan
Hız alanı V⃗ = 2y i⃗ + 3x j⃗ olan akış için hangisi doğrudur?
- Dönümsüzdür
* Dönümlüdür, ζ_z = 1 s⁻¹
- Dönümlüdür, ζ_z = 5 s⁻¹
- Sıkıştırılabilirdir
- Durma noktası yoktur
> ζ_z = ∂v/∂x − ∂u/∂y = 3 − 2 = 1. {{neden: İki boyutlu vortisite formülünde hız bileşenlerinin kısmi türevlerini al}}

? coktan
Sıcaklık alanı T = 300 + 2x + 3t (K) olan bir akışta hız u = 4 m/s (x yönünde, üniform) ise bir parçacığın sıcaklık değişim hızı kaç K/s'dir?
- 3
- 8
* 11
- 5
- 2
> DT/Dt = ∂T/∂t + u∂T/∂x = 3 + 4·2. {{neden: Sıcaklığın malzeme türevinde yerel ve taşınım terimlerini topla}}

? dy
Dönümsüz bir akışta parçacıklar eğri yörüngeler üzerinde hareket edemez.
= yanlış
> Serbest girdapta parçacıklar çember üzerinde hareket eder ama kendi eksenleri etrafında dönmez.

? dy
Sıkıştırılamaz akışta bir akışkan elemanı şekil değiştirebilir ancak hacmi değişmez.
= doğru
> ∇·V⃗ = 0, hacimsel şekil değiştirme hızı sıfırdır.

? dy
Vortisite, akışkan elemanının açısal hızının iki katına eşittir.
= doğru
> ζ⃗ = ∇ × V⃗ = 2ω⃗. {{neden: Vortisiteyi hız alanının rotasyoneli olarak tanımla}}

? klasik
Hız alanı V⃗ = x² i⃗ − 2xy j⃗ (m/s) ile veriliyor. Akışın sıkıştırılamaz olup olmadığını denetleyiniz ve (1, 2) noktasındaki ivme bileşenlerini bulunuz.
= ∇·V⃗ = 2x − 2x = 0 ⇒ sıkıştırılamaz. a_x = u ∂u/∂x + v ∂u/∂y = x²(2x) + (−2xy)(0) = 2x³ = 2 m/s². a_y = u ∂v/∂x + v ∂v/∂y = x²(−2y) + (−2xy)(−2x) = 2x²y = 4 m/s². |a| ≈ 4,47 m/s². Puanlama: süreklilik 2, a_x 2, a_y 2. {{neden: Hız bileşenlerinin kısmi türevlerini toplayarak diverjansı denetle ¦ Diverjans sıfır olduğundan akış sıkıştırılamazdır ¦ Taşınım ivmesinin x bileşenini alıp verilen noktada değerlendir ¦ Taşınım ivmesinin y bileşenini alıp verilen noktada değerlendir ¦ Bileşenlerin kareleri toplamının karekökünü al}}
> Akış daimi olduğundan yerel ivme yoktur.

? klasik
İki boyutlu daimi hız alanı V⃗ = (2 + x) i⃗ − y j⃗ (m/s) ile veriliyor. Durma noktasını ve akım çizgisi denklemini bulunuz.
= Durma noktası: 2 + x = 0, −y = 0 ⇒ (−2, 0). Akım çizgisi: dy/dx = −y/(2 + x) ⇒ dy/y = −dx/(2 + x) ⇒ ln y = −ln(2 + x) + c ⇒ y(2 + x) = C. Puanlama: durma noktası 2, integral 3, sonuç 1. {{neden: Durma noktası için hız bileşenlerini sıfıra eşitle ¦ Denklemlerden x ve y koordinatlarını çöz ¦ Akım çizgisi eğimini v/u oranıyla yaz ¦ x ve y değişkenlerini eşitliğin iki tarafına ayır ¦ İki tarafın integralini al ¦ Logaritmaları birleştirip üstel fonksiyonla sadeleştir}}
> Akım çizgileri durma noktası etrafında hiperbollerdir.

? klasik
Bir boyutlu hız alanı u = 3tx (m/s) ile veriliyor. t = 1 s, x = 2 m'de yerel ivmeyi, taşınım ivmesini ve toplam ivmeyi bulunuz.
= Yerel: ∂u/∂t = 3x = 6 m/s². Taşınım: u ∂u/∂x = (3tx)(3t) = 6·3 = 18 m/s². Toplam: 24 m/s². Puanlama: her terim 2. {{neden: x sabit tutularak zamana göre kısmi türev al ¦ Hızı uzamsal kısmi türevle çarpıp verilen noktada değerlendir}}
> Akış daimi olmadığından iki terim de vardır.

? klasik
Hız alanı V⃗ = 2y i⃗ + 3x j⃗ (s⁻¹ birimli katsayılar) için doğrusal şekil değiştirme hızlarını, kayma şekil değiştirme hızı ε_xy'yi, vortisiteyi ve açısal hızı bulunuz.
= ε_xx = ∂u/∂x = 0, ε_yy = ∂v/∂y = 0 (hacim değişmez). ε_xy = ½(∂u/∂y + ∂v/∂x) = ½(2 + 3) = 2,5 s⁻¹. ζ_z = 3 − 2 = 1 s⁻¹; ω_z = 0,5 s⁻¹. Puanlama: doğrusal 1, kayma 2, vortisite 2, açısal hız 1. {{neden: Doğrusal şekil değiştirme hızları için eksenel kısmi türevleri al ¦ Kayma şekil değiştirme hızı tanımında çapraz türevleri topla ¦ Vortisite için çapraz kısmi türevlerin farkını al ¦ Açısal hız için vortisiteyi ikiye böl}}
> Eleman hem şekil değiştirir hem döner.

? klasik
İki paralel levha arasındaki Couette akışında u = Uy/h'dir (U = 2 m/s, h = 1 cm). Vortisiteyi ve kayma şekil değiştirme hızını bulunuz.
= ζ_z = −∂u/∂y = −U/h = −2/0,01 = −200 s⁻¹ (dönümlü). ε_xy = ½ ∂u/∂y = 100 s⁻¹. Puanlama: vortisite 3, kayma 3. {{neden: v sıfır olduğundan vortisite yalnızca u hızının y türevine bağlıdır ¦ Kayma şekil değiştirme hızını hız gradyeninin yarısı olarak yaz}}
> Düz akım çizgilerine rağmen akış dönümlüdür.

? klasik
Zorlanmış girdap (u_θ = Ωr) ile serbest girdabı (u_θ = K/r) vortisite ve parçacık hareketi bakımından karşılaştırınız.
= Zorlanmış girdap: ζ = (1/r)d(Ωr²)/dr = 2Ω; dönümlüdür, parçacıklar kendi eksenleri etrafında da Ω hızıyla döner (dönen kap). Serbest girdap: ζ = (1/r)dK/dr = 0; dönümsüzdür, parçacıklar çember üzerinde dolanır ama yönelimlerini korur (lavabo girdabının dış kısmı). Hız zorlanmış girdapta r ile artar, serbest girdapta r ile azalır. Puanlama: vortisiteler 2+2, yorum 2.
> Gerçek girdaplar (Rankine) merkezde zorlanmış, dışta serbest girdaba benzer.

? klasik
Daimi akışta akım, yörünge ve iz çizgilerinin neden çakıştığını, daimi olmayan akışta neden farklı olabileceğini açıklayınız.
= Daimi akışta hız alanı zamanla değişmez. Bir noktadan geçen parçacık, o noktadaki hız vektörüne teğet hareket eder ve izlediği yol akım çizgisiyle aynıdır; aynı noktadan sonra geçen parçacıklar da aynı yolu izler, dolayısıyla iz çizgisi de aynıdır. Daimi olmayan akışta akım çizgileri her an değişir; parçacık her an farklı bir akım çizgisine teğet hareket eder, bu yüzden yörüngesi ve iz çizgisi anlık akım çizgisinden farklı olur. Puanlama: daimi 3, daimi olmayan 3.
> Bayrak gibi dalgalanan duman izleri daimi olmayan akışa örnektir.

## zor

? coktan
Hız alanı u = 2x, v = −y (m/s) olan akışta t = 0'da (1, 1) noktasından çıkan parçacık t = 1 s'de nerededir?
- (2,00; 0,50)
- (3,00; 0,00)
* (7,39; 0,37)
- (2,72; 0,37)
- (7,39; 2,72)
> dx/dt = 2x ⇒ x = e^(2t); dy/dt = −y ⇒ y = e^(−t). {{neden: x yönündeki yörünge diferansiyel denklemini hız tanımından yaz ¦ Değişkenleri ayırıp integral al ve başlangıç koşulunu uygula ¦ y yönündeki yörünge diferansiyel denklemini hız tanımından yaz ¦ İntegral alıp başlangıç koşuluyla y konumunu zamana bağla}}

? coktan
Hız alanı u = 1 m/s, v = t (m/s) olan akışta t = 0'da orijinden çıkan parçacığın yörünge çizgisi hangisidir?
- y = x
- y = 2x
* y = x²/2
- y = tx
- y = x³/3
> x = t, y = t²/2 ⇒ y = x²/2. {{neden: u ve v hızlarının zamana göre integralini orijin koşuluyla al ¦ t parametresini yok ederek yörünge denklemini yaz}}

? coktan
Aynı akışta (u = 1, v = t) t = 2 s anında orijinden geçen akım çizgisinin denklemi nedir?
* y = 2x
- y = x²/2
- y = 2x − x²/2
- y = x/2
- x = 2
> dy/dx = v/u = t = 2 (anlık).

? coktan
Aynı akışta (u = 1, v = t) orijinden sürekli boyar madde veriliyorsa t = 2 s anındaki iz çizgisinin denklemi hangisidir?
- y = 2x
- y = x²/2
* y = 2x − x²/2
- y = x² − 2x
- y = 2x + x²/2
> τ anında çıkan parçacık: x = t − τ, y = (t² − τ²)/2 ⇒ y = tx − x²/2. {{neden: Hızların τ başlangıç anından t anına kadar integralini al ¦ x denkleminden τ ifadesini çekip y denkleminde yerine koy}}

? coktan
Teğetsel hız dağılımı u_θ = Ωr + K/r olan bir akışta vortisite nedir?
- 0
- Ω
* 2Ω
- 2Ω + 2K/r²
- K/r²
> Zorlanmış girdap kısmı 2Ω verir, serbest girdap kısmı sıfır verir.

? dy
Hız alanı u = 1, v = t olan akışta yörünge çizgisi, iz çizgisi ve anlık akım çizgisi birbirinden farklıdır.
= doğru
> Akış daimi olmadığı için üç çizgi farklıdır (y = x²/2, y = tx − x²/2, y = tx).

? dy
Reynolds taşınım teoremi yalnızca sıkıştırılamaz akışlar için geçerlidir.
= yanlış
> RTT genel bir kinematik bağıntıdır; yoğunluk integralin içinde yer alır.

? dy
Hareketli bir kontrol hacminde Reynolds taşınım teoreminde akışkanın kontrol yüzeyine göreli hızı kullanılır.
= doğru
> V⃗_r = V⃗ − V⃗_KY. {{neden: Göreli hızı akışkan hızından kontrol yüzeyi hızını çıkararak yaz}}

? klasik
Hız alanı u = 2x, v = −y (m/s) ile veriliyor. t = 0'da (1, 1) noktasından çıkan parçacığın yörünge çizgisini bulunuz; t = 1 s'deki konumunu hesaplayınız ve yörüngenin akım çizgisi üzerinde kaldığını gösteriniz.
= dx/dt = 2x ⇒ x = e^(2t); dy/dt = −y ⇒ y = e^(−t). t = 1 s: x ≈ 7,39 m, y ≈ 0,368 m. Akım çizgisi: dy/dx = −y/(2x) ⇒ ln y = −½ ln x + c ⇒ xy² = C. Parçacık için xy² = e^(2t)e^(−2t) = 1 sabittir; yani parçacık (1, 1)'den geçen xy² = 1 akım çizgisi üzerindedir (akış daimi). Puanlama: yörünge 2, konum 1, akım çizgisi 2, doğrulama 1. {{neden: x bileşeni için yörünge diferansiyel denklemini yaz ¦ Değişkenleri ayırıp integral alarak başlangıç koşulunu uygula ¦ y bileşeni için yörünge diferansiyel denklemini yaz ¦ İntegral alıp başlangıç koşuluyla y ifadesini elde et ¦ Konumu değerlendir ve v/u oranıyla akım çizgisi denklemini kur ¦ Değişkenleri ayırıp iki tarafın integralini al ¦ Logaritmaları birleştir ve yörünge ifadelerini koyarak sabitliği doğrula}}
> Daimi akışta yörünge ve akım çizgisi çakışır.

? klasik
Hız alanı u = 1 m/s, v = t m/s ile veriliyor. Orijinden geçen (a) t = 2 s'deki anlık akım çizgisini, (b) t = 0'da orijinden çıkan parçacığın yörünge çizgisini, (c) orijinden sürekli boyar madde verildiğinde t = 2 s'deki iz çizgisini bulunuz.
= (a) dy/dx = t = 2 ⇒ y = 2x. (b) x = t, y = t²/2 ⇒ y = x²/2. (c) τ anında orijinden çıkan parçacık t anında x = t − τ, y = (t² − τ²)/2. τ = t − x yazılırsa y = tx − x²/2; t = 2 s'de y = 2x − x²/2. Puanlama: her şık 2. {{neden: Verilen anda v/u oranıyla anlık akım çizgisi eğimini yaz ¦ Orijinden geçecek şekilde integral al ¦ Hız bileşenlerinin zamana göre integralini orijin koşuluyla al ¦ t parametresini yok ederek yörüngeyi elde et ¦ Hızların τ anından t anına integralini al ¦ τ parametresini yok ederek genel iz çizgisi denklemini yaz ¦ Verilen zamanı iz çizgisi denkleminde yerine koy}}
> Daimi olmayan akışta üç çizgi farklıdır.

? klasik
Bir akışta sıcaklık alanı T = 300 + 2x + 3t (K) ve hız alanı V⃗ = 4 i⃗ (m/s) ile veriliyor. Sabit bir noktadaki sıcaklık değişim hızını ve bir akışkan parçacığının sıcaklık değişim hızını bulunuz; farkı açıklayınız.
= Sabit noktada ∂T/∂t = 3 K/s. Parçacık için DT/Dt = ∂T/∂t + u ∂T/∂x = 3 + 4·2 = 11 K/s. Parçacık hem zamanla ısınan bir ortamda bulunur hem de daha sıcak bölgeye taşınır; ikinci etki taşınım terimidir. Puanlama: yerel 2, malzeme türevi 2, açıklama 2. {{neden: x sabit tutularak sıcaklığın zamana göre kısmi türevini al ¦ Yerel değişime taşınım terimini ekleyerek malzeme türevini yaz}}
> Malzeme türevi tüm alan değişkenlerine uygulanır.

? klasik
Euler tanımlamasında parçacık ivmesinin a⃗ = ∂V⃗/∂t + u∂V⃗/∂x + v∂V⃗/∂y + w∂V⃗/∂z olduğunu zincir kuralıyla türetiniz.
= V⃗ = V⃗(x, y, z, t). Parçacık dt sürede dx = u dt, dy = v dt, dz = w dt yer değiştirir. dV⃗ = (∂V⃗/∂t)dt + (∂V⃗/∂x)dx + (∂V⃗/∂y)dy + (∂V⃗/∂z)dz. dt'ye bölünürse a⃗ = dV⃗/dt = ∂V⃗/∂t + u∂V⃗/∂x + v∂V⃗/∂y + w∂V⃗/∂z = ∂V⃗/∂t + (V⃗·∇)V⃗. Puanlama: zincir kuralı 3, yer değiştirmeler 2, sonuç 1.
> İlk terim yerel, diğerleri taşınım ivmesidir.

? klasik
Hız alanı V⃗ = a x i⃗ − a y j⃗ (a = 2 s⁻¹) olan akışta başlangıçta kenarları eksenlere paralel kare bir akışkan elemanının nasıl şekil değiştirdiğini doğrusal ve kayma şekil değiştirme hızları ile vortisite üzerinden açıklayınız.
= ε_xx = a = 2 s⁻¹ (x yönünde uzama), ε_yy = −a = −2 s⁻¹ (y yönünde kısalma), toplam 0 ⇒ hacim (alan) korunur. ε_xy = ½(∂u/∂y + ∂v/∂x) = 0 ⇒ dik açılar korunur. ζ_z = 0 ⇒ dönme yok. Kare, alanı aynı kalan ve dönmeyen bir dikdörtgene dönüşür (x yönünde uzar, y yönünde basılır). Puanlama: doğrusal 2, kayma 1, vortisite 1, yorum 2. {{neden: Hızların eksenel kısmi türevlerini alıp topla ¦ Doğrusal şekil değiştirme hızları toplamı sıfır olduğundan alan değişmez ¦ Çapraz kısmi türevlerden kayma şekil değiştirme hızını yaz ¦ Kayma şekil değiştirme hızı sıfır olduğundan köşe açıları bozulmaz ¦ Çapraz türevlerin farkından vortisiteyi yaz ¦ Vortisite sıfır olduğundan akışkan elemanı dönmez}}
> Bu durma noktası akışının tipik davranışıdır.

? klasik
Bir tanka 5 kg/s su girip 3 kg/s su çıkıyor. Tankın kesit alanı 2 m² ve su yoğunluğu 1000 kg/m³'tür. Reynolds taşınım teoremini kütle için (b = 1) yazarak tanktaki suyun kütlesinin ve su seviyesinin değişim hızını bulunuz.
= Sistem kütlesi korunur: 0 = dm_KH/dt + ṁ_çıkış − ṁ_giriş ⇒ dm_KH/dt = 5 − 3 = 2 kg/s. m_KH = ρAh ⇒ dh/dt = 2/(1000·2) = 0,001 m/s = 1 mm/s. Puanlama: RTT uygulaması 3, kütle değişimi 1, seviye 2. {{neden: Reynolds taşınım teoremini kütle için kontrol hacmine uygula ¦ Giren ve çıkan kütlesel debilerin farkını al ¦ Tanktaki su kütlesini yoğunluk, alan ve yükseklik cinsinden yaz ¦ Kütlenin zaman türevini ρA çarpımına bölerek seviye hızını çek}}
> Daimi olmayan kontrol hacmi problemi; 8. haftada genelleştirilir.
