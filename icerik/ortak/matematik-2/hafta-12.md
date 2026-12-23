# 12. Hafta: İki Katlı İntegraller

## kolay

? coktan
∫₁³ ∫₀² x²y dy dx integralinin değeri nedir?
* 52/3
- 26/3
- 13
- 52
- 8
> İç integral 2x²; ∫₁³ 2x² dx = 52/3.

? coktan
∬_D 1 dA neyi verir?
- D'nin çevresini
* D'nin alanını
- Hacmi
- Kütle merkezini
- Ortalama değeri
> Yükseklik 1 olan katının hacmi sayıca alana eşittir.

? coktan
Fubini teoremine göre dikdörtgen bölgede sürekli f için hangisi doğrudur?
- İntegral sırası değişince sonuç değişir
- Yalnızca x'e göre integral alınabilir
* İntegral sırası değiştirilebilir, sonuç aynıdır
- Sonuç her zaman sıfırdır
- İntegral tanımsızdır
> ∫∫ f dy dx = ∫∫ f dx dy. {{neden: Fubini teoremiyle integral alma sırası değiştirilebilir}}

? coktan
0 ≤ x ≤ 1, x² ≤ y ≤ x bölgesinin alanı nedir?
- 1/2
- 1/3
- 1/12
* 1/6
- 1
> ∫₀¹ (x − x²) dx.

? coktan
f(x, y) = xy fonksiyonunun [0, 2] × [0, 3] dikdörtgenindeki ortalama değeri nedir?
- 3
- 9
- 6
- 1
* 3/2
> ∬ xy dA = 2 · 9/2 = 9; alan 6.

? dy
∬_R g(x)h(y) dA = (∫ g(x) dx)(∫ h(y) dy) eşitliği dikdörtgen bölgelerde geçerlidir.
= doğru
> Ayrılabilir integrand.

? klasik
Aşağıdaki iki katlı integralleri hesaplayınız: (a) ∫₁³ ∫₀² x²y dy dx (b) ∫₀¹ ∫₀² (xy + y²) dx dy (c) ∫₀^(π/2) ∫₀^(π/2) sin(x + y) dx dy.
= (a) ∫₀² x²y dy = 2x² ⇒ ∫₁³ 2x² dx = (2/3)(27 − 1) = 52/3. (b) ∫₀² (xy + y²) dx = 2y + 2y² ⇒ ∫₀¹ (2y + 2y²) dy = 1 + 2/3 = 5/3. (c) ∫₀^(π/2) sin(x + y) dx = cos y − cos(y + π/2) = cos y + sin y ⇒ ∫₀^(π/2) (cos y + sin y) dy = 1 + 1 = 2. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: x'i sabit tutup y'ye göre iç integrali al ¦ Bulunan sonucu x'e göre entegre et ¦ y'yi sabit tutup x'e göre iç integrali al ¦ Bulunan sonucu y'ye göre entegre et ¦ x'e göre entegre edip trigonometrik indirgeme uygula ¦ Sonucu y'ye göre entegre edip sınırları yerine koy}}
> İçteki integralde diğer değişken sabit gibi davranır.

? klasik
∫₀¹ ∫₀¹ x e^(xy) dy dx integralini hesaplayınız. Aynı integrali ters sırada (önce x'e göre) yazmanın neden zor olduğunu açıklayınız.
= İç: ∫₀¹ x e^(xy) dy = [e^(xy)]₀¹ = eˣ − 1. Dış: ∫₀¹ (eˣ − 1) dx = e − 1 − 1 = e − 2 ≈ 0,718. Ters sırada ∫ x e^(xy) dx kısmi integrasyon gerektirir ve sonucu (x/y − 1/y²)e^(xy) olur; ardından y'ye göre integral e^y/y gibi elementer olmayan terimler içerir. Puanlama: iç integral 4, sonuç 3, açıklama 3. {{neden: x'i sabit tutup y'ye göre üstel integrali al ¦ Kalan ifadeyi x'e göre entegre edip sınırları yaz}}
> Fubini'ye göre sonuç aynıdır, ama hesap zorluğu sıraya bağlıdır.

? klasik
y = x² ve y = x eğrileri arasındaki D bölgesi için ∬_D xy dA integralini hem Tip I hem Tip II olarak yazıp hesaplayınız.
= Kesişim: x² = x ⇒ x = 0, 1. Tip I: ∫₀¹ ∫_{x²}^{x} xy dy dx = ∫₀¹ x(x² − x⁴)/2 dx = (1/2)(1/4 − 1/6) = 1/24. Tip II: 0 ≤ y ≤ 1, y ≤ x ≤ √y: ∫₀¹ ∫_y^{√y} xy dx dy = ∫₀¹ y(y − y²)/2 dy = (1/2)(1/3 − 1/4) = 1/24 ✓. Puanlama: kesişim 2, Tip I 4, Tip II 4. {{neden: Kesişim noktaları için iki eğriyi birbirine eşitle ¦ Denklemin köklerini bul ¦ Önce y sonra x'e göre entegre et ¦ Sınırları y cinsinden yazıp önce x'e göre entegre et}}
> Tip II'de x sınırları y cinsinden yazılır: y = x ⇒ x = y, y = x² ⇒ x = √y. {{neden:  ¦ İlk eğride x'i çekip ikinci eğriyi yaz ¦ Pozitif bölgede y'nin karekökünü alarak x'i çek}}

? klasik
y = x ve y = x² − 2 eğrileriyle sınırlı bölgenin alanını iki katlı integralle bulunuz.
= Kesişim: x = x² − 2 ⇒ x² − x − 2 = 0 ⇒ x = −1, 2. Bölgede x² − 2 ≤ y ≤ x. A = ∫₋₁² ∫_{x²−2}^{x} dy dx = ∫₋₁² (x − x² + 2) dx = [x²/2 − x³/3 + 2x]₋₁² = (2 − 8/3 + 4) − (1/2 + 1/3 − 2) = 10/3 + 7/6 = 9/2. Puanlama: kesişim 3, kurulum 3, hesap 4. {{neden: Kesişim için iki eğriyi birbirine eşitle ¦ Terimleri tek tarafta topla ¦ İkinci dereceden denklemi çarpanlara ayırıp çöz ¦ Alt ve üst eğri sınırlarıyla alan integralini kurup al}}
> Hangi eğrinin üstte olduğu aralıktan bir değer (x = 0) denenerek bulunur.

? klasik
Birinci sekizde birlik bölgede (x, y, z ≥ 0) z = 6 − 2x − 3y düzleminin altında kalan katının hacmini bulunuz.
= Düzlem xy-düzlemini 2x + 3y = 6 doğrusunda keser; taban: 0 ≤ x ≤ 3, 0 ≤ y ≤ (6 − 2x)/3. V = ∫₀³ ∫₀^((6−2x)/3) (6 − 2x − 3y) dy dx. İç: (6 − 2x)y − 3y²/2, y = (6 − 2x)/3 ⇒ (6 − 2x)²/3 − (6 − 2x)²/6 = (6 − 2x)²/6. Dış: ∫₀³ (6 − 2x)²/6 dx = [−(6 − 2x)³/36]₀³ = 216/36 = 6. Kontrol: dört yüzlü hacmi (1/6) · 3 · 2 · 6 = 6 ✓. Puanlama: taban 3, iç integral 4, sonuç 3. {{neden: Taban sınırını bulmak için z yerine sıfır yaz ¦ Üçgen taban sınırlarıyla hacim için çift integrali kur ¦ x'i sabit tutup y'ye göre iç integrali al ¦ Üst sınırı yerine koyup benzer terimleri sadeleştir ¦ x'e göre dış integrali alıp sınırları yerleştir ¦ Eksen kesim noktalarıyla dörtyüzlü hacim formülünü uygula}}
> Eksen kesimleri a, b, c olan dört yüzlünün hacmi abc/6'dır.

? klasik
f(x, y) = x² + y² fonksiyonunun (0, 0), (1, 0), (1, 1) köşeli üçgen bölge üzerindeki integralini ve bu bölgedeki ortalama değerini bulunuz.
= Bölge: 0 ≤ x ≤ 1, 0 ≤ y ≤ x. ∫₀¹ ∫₀^x (x² + y²) dy dx = ∫₀¹ (x³ + x³/3) dx = (4/3)(1/4) = 1/3. Alan 1/2 ⇒ ortalama (1/3)/(1/2) = 2/3. Puanlama: bölge 3, integral 4, ortalama 3. {{neden: Üçgen sınırlarını yazıp önce y sonra x'e göre entegre et ¦ Dik üçgenin alanını bul ¦ Ortalama değer için integrali bölgenin alanına böl}}
> Ortalama değer, aynı tabanda eşit hacimli düz bir "kutunun" yüksekliğidir.

## orta

? coktan
∫₀¹ ∫_y^1 e^(x²) dx dy integralinin değeri nedir?
* (e − 1)/2
- e − 1
- e/2
- 1/2
- e² − 1
> Sıra değişince ∫₀¹ x e^(x²) dx.

? coktan
y = x ile y = x² − 2 arasındaki alan nedir?
- 3
* 9/2
- 4
- 5
- 7/2
> ∫₋₁² (x − x² + 2) dx.

? coktan
∫₀² ∫_{x²}^{4} f(x, y) dy dx integralinin sırası değiştirilince hangisi elde edilir?
- ∫₀⁴ ∫_{√y}^{2} f dx dy
- ∫₀² ∫₀^{y²} f dx dy
* ∫₀⁴ ∫₀^{√y} f dx dy
- ∫₀⁴ ∫₀^{y²} f dx dy
- ∫₀² ∫_{√y}^{4} f dx dy
> Bölge: 0 ≤ x ≤ √y, 0 ≤ y ≤ 4.

? coktan
Birinci bölgede z = 6 − 2x − 3y altındaki hacim nedir?
- 3
- 9
- 12
* 6
- 18
> abc/6 = 3 · 2 · 6/6. {{neden: Eksen kesim noktalarıyla dörtyüzlü hacim formülünü uygula}}

? coktan
y = x² ve y = x arasındaki homojen levhanın kütle merkezinin y koordinatı nedir?
- 1/2
- 1/3
- 3/5
- 1/4
* 2/5
> (1/A)∬ y dA = 6 · (1/15). {{neden: Kütle merkezi tanımıyla birinci momenti alana böl}}

? dy
∫₀¹ ∫₀^x f dy dx ve ∫₀¹ ∫_y^1 f dx dy integralleri aynı bölge üzerindedir.
= doğru
> Bölge 0 ≤ y ≤ x ≤ 1 üçgeni.

? klasik
∫₀¹ ∫_y^1 e^(x²) dx dy integralini integrasyon sırasını değiştirerek hesaplayınız; bölgeyi tarif ediniz.
= Bölge: 0 ≤ y ≤ 1, y ≤ x ≤ 1 ⇒ köşeleri (0, 0), (1, 0), (1, 1) olan üçgen (y ≤ x). Tip I: 0 ≤ x ≤ 1, 0 ≤ y ≤ x. ∫₀¹ ∫₀^x e^(x²) dy dx = ∫₀¹ x e^(x²) dx = [e^(x²)/2]₀¹ = (e − 1)/2 ≈ 0,859. Puanlama: bölge 3, sıra değişimi 3, hesap 4. {{neden: Verilen integral sınırlarından bölge eşitsizliklerini yaz ¦ Eşitsizliklerin tanımladığı üçgen bölgeyi belirle ¦ Sırayı değiştirip önce y, sonra dönüşümle x'e göre entegre et}}
> e^(x²)'nin x'e göre ilkeli elementer değildir; sıra değişimi zorunludur.

? klasik
∫₀^√π ∫_x^√π sin(y²) dy dx integralini hesaplayınız.
= Bölge: 0 ≤ x ≤ y ≤ √π. Sıra değişince: ∫₀^√π ∫₀^y sin(y²) dx dy = ∫₀^√π y sin(y²) dy. u = y² ⇒ (1/2)∫₀^π sin u du = (1/2)(1 + 1) = 1. Puanlama: bölge 3, sıra değişimi 3, hesap 4. {{neden: İntegrali almak için değişken değiştirme uygula ¦ Sınırları u cinsinden yenileyip sinüs integralini al}}
> İç integrale gelen x sınırı y'nin çarpanını üretir; böylece u-dönüşümü mümkün olur.

? klasik
∫₀¹ ∫_√y^1 cos(x³) dx dy integralini hesaplayınız.
= Bölge: 0 ≤ y ≤ 1, √y ≤ x ≤ 1 ⇔ 0 ≤ x ≤ 1, 0 ≤ y ≤ x². ∫₀¹ ∫₀^(x²) cos(x³) dy dx = ∫₀¹ x² cos(x³) dx = [sin(x³)/3]₀¹ = sin(1)/3 ≈ 0,2805. Puanlama: bölge 3, sıra değişimi 3, hesap 4. {{neden: Sıra değiştirmek için bölgeyi Tip I sınırlarıyla yeniden yaz ¦ Önce y, sonra değişken değiştirmeyle x'e göre entegre et}}
> √y ≤ x eşitsizliği y ≤ x² anlamına gelir (x ≥ 0).

? klasik
y = x² ve y = x eğrileri arasındaki homojen (ρ = 1) levhanın kütle merkezini bulunuz.
= A = ∫₀¹ (x − x²) dx = 1/6. ∬ x dA = ∫₀¹ x(x − x²) dx = 1/3 − 1/4 = 1/12 ⇒ x̄ = (1/12)/(1/6) = 1/2. ∬ y dA = ∫₀¹ (x² − x⁴)/2 dx = (1/2)(1/3 − 1/5) = 1/15 ⇒ ȳ = (1/15)/(1/6) = 2/5. Kütle merkezi (1/2, 2/5). Puanlama: alan 2, x̄ 4, ȳ 4. {{neden: Üst ve alt eğri farkının integraliyle alanı bul ¦ x koordinatı için birinci momenti integralleyerek bul ¦ Bulunan momenti alana bölerek x̄ koordinatını bul ¦ y koordinatı için birinci momenti integralleyerek bul ¦ Bulunan momenti alana bölerek ȳ koordinatını bul}}
> Kütle merkezi bölgenin içindedir: x = 1/2'de bölge y ∈ [1/4, 1/2], 2/5 bu aralıktadır ✓.

? klasik
∫₀² ∫_{x²}^{4} x e^(y²) dy dx integralini sıra değiştirerek hesaplayınız.
= Bölge: 0 ≤ x ≤ 2, x² ≤ y ≤ 4 ⇔ 0 ≤ y ≤ 4, 0 ≤ x ≤ √y. ∫₀⁴ ∫₀^{√y} x e^(y²) dx dy = ∫₀⁴ (y/2) e^(y²) dy = [e^(y²)/4]₀⁴ = (e¹⁶ − 1)/4. Puanlama: bölge 3, sıra değişimi 3, hesap 4. {{neden: Sıra değiştirmek için bölgeyi Tip II sınırlarıyla yeniden yaz ¦ Önce x, sonra değişken değiştirmeyle y'ye göre entegre et}}
> Sonuç çok büyüktür (≈ 2,2 · 10⁶) çünkü e^(y²) y = 4'te çok hızlı büyür.

? klasik
Köşeleri (0, 0), (2, 0), (0, 2) olan üçgen biçimli bir levhanın yoğunluğu ρ(x, y) = x + y (kg/m²) ile verilmektedir. Levhanın kütlesini ve kütle merkezini bulunuz.
= Bölge: 0 ≤ x ≤ 2, 0 ≤ y ≤ 2 − x. m = ∫₀² ∫₀^(2−x) (x + y) dy dx = ∫₀² [x(2 − x) + (2 − x)²/2] dx = ∫₀² (2 − x²/2) dx = 4 − 4/3 = 8/3 kg. Mₓ (y momenti) = ∬ x(x + y) dA = ∫₀² [x²(2 − x) + x(2 − x)²/2] dx = ∫₀² (2x − x³/2) dx = 4 − 2 = 2 ⇒ x̄ = 2/(8/3) = 3/4. Simetriyle ȳ = 3/4. Kütle merkezi (3/4, 3/4). Puanlama: kütle 4, x̄ 4, simetri ve sonuç 2. {{neden: Üçgen bölgede yoğunluğu entegre ederek toplam kütleyi bul ¦ Yoğunluğu x ile çarpıp entegre ederek momenti bul ¦ Momenti toplam kütleye bölerek x̄ koordinatını bul ¦ Bölge ve yoğunluk x ile y'de simetriktir}}
> Homojen üçgende kütle merkezi (2/3, 2/3) olurdu; yoğunluk köşeden uzaklaştıkça arttığı için merkez (3/4, 3/4)'e kaymıştır.

## zor

? coktan
∫₀^√π ∫_x^√π sin(y²) dy dx integralinin değeri nedir?
* 1
- 0
- 2
- π
- 1/2
> ∫₀^√π y sin(y²) dy = 1.

? coktan
∫₀¹ ∫_√y^1 cos(x³) dx dy integralinin değeri nedir?
- sin 1
* sin(1)/3
- cos(1)/3
- 1/3
- 0
> ∫₀¹ x² cos(x³) dx.

? coktan
∫₀¹ ∫₀¹ x e^(xy) dy dx integralinin değeri nedir?
- e − 1
- e
* e − 2
- 1
- 2 − e
> ∫₀¹ (eˣ − 1) dx.

? coktan
D = [−1, 1] × [−1, 1] üzerinde ∬ (x³y + 2) dA nedir?
- 0
- 4
- 2
* 8
- 16
> x³y tek fonksiyon ⇒ katkısı 0; ∬ 2 dA = 2 · 4. {{neden: Simetrik aralıkta tek fonksiyon özelliğini kullan ¦ Tek terimi sıfırlayıp sabit fonksiyonu alanla çarp}}

? coktan
∫₀¹ ∫₀^{√y} 1/(1 + y³) dx dy integralinin değeri nedir?
- π/4
- π/3
- 1/3
- ln 2
* π/6
> ∫₀¹ √y/(1 + y³) dy, u = y^(3/2). {{neden: Önce x integralini alıp y için değişken değiştirme seç}}

? dy
Bir dikdörtgen üzerinde ∬ f dA = 0 ise f bölgede her yerde sıfırdır.
= yanlış
> f = x, [−1, 1] × [0, 1]'de integral 0 ama f sıfır değildir.

? klasik
∫₀¹ ∫_{x²}^{1} x³ sin(y³) dy dx integralini hesaplayınız.
= Bölge: 0 ≤ x ≤ 1, x² ≤ y ≤ 1 ⇔ 0 ≤ y ≤ 1, 0 ≤ x ≤ √y. ∫₀¹ sin(y³) ∫₀^{√y} x³ dx dy = ∫₀¹ sin(y³) · y²/4 dy. u = y³ ⇒ (1/12)∫₀¹ sin u du = (1 − cos 1)/12 ≈ 0,0383. Puanlama: bölge 3, sıra değişimi 3, hesap 4. {{neden: Sıra değiştirmek için bölgeyi Tip II sınırlarıyla yeniden yaz ¦ y ifadesini dışarı alıp x'e göre iç integrali al ¦ Dış integral için değişken değiştirme seç ¦ Dönüşümü uygulayıp sinüs integralini al}}
> x³'ün integrali (√y)⁴/4 = y²/4 verir; tam olarak u = y³ dönüşümünün gerektirdiği çarpan. {{neden: -}}

? klasik
D = {0 ≤ y ≤ 1, 0 ≤ x ≤ √y} bölgesi üzerinde ∬_D 1/(1 + y³) dA integralini hesaplayınız. Ardından bu integrali Tip I biçiminde (önce y'ye göre) yazınız ve neden tercih edilmediğini açıklayınız.
= ∫₀¹ ∫₀^{√y} 1/(1 + y³) dx dy = ∫₀¹ √y/(1 + y³) dy. u = y^(3/2) ⇒ du = (3/2)√y dy, y³ = u² ⇒ (2/3)∫₀¹ du/(1 + u²) = (2/3)(π/4) = π/6. Tip I: 0 ≤ x ≤ 1, x² ≤ y ≤ 1 ⇒ ∫₀¹ ∫_{x²}^{1} dy/(1 + y³) dx; içteki ∫ dy/(1 + y³) kısmi kesirlerle (ln ve arctan terimleri) uzun bir hesap gerektirir. Puanlama: hesap 6, Tip I yazımı 2, açıklama 2. {{neden: İçteki x integralini alıp üst sınırı yerine koy ¦ Paydadaki küpü kareye çevirmek için u dönüşümü tanımla ¦ u ifadesinin diferansiyelini al ve küpü u cinsinden yaz ¦ u dönüşümünü uygulayıp arctan ilkeliyle belirli integrali al ¦ Bölge sınırlarını x sabit, y değişken olacak biçimde yeniden yaz ¦ Yeni sınırlarla Tip I integralini kur}}
> Doğru sıra, integrali birkaç satıra indirir.

? klasik
Simetri kullanarak hesaplayınız: (a) ∬_D (x³y + 2) dA, D = [−1, 1] × [−1, 1] (b) ∬_D (x + y²) sin(x) dA, D = [−π, π] × [0, 1] (c) ∬_D y e^(x²) dA, D = [0, 1] × [−2, 2].
= (a) x³y, x'e göre tek ⇒ katkısı 0; ∬ 2 dA = 2 · 4 = 8. (b) x sin x çift: ∫₋π^π x sin x dx = 2π; y² sin x, x'e göre tek ⇒ 0. ∬ = ∫₀¹ 2π dy = 2π. (c) y, [−2, 2]'de tek ⇒ ∫₋₂² y dy = 0 ⇒ integral 0. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Simetrik aralıkta x değişkenine göre tek fonksiyon olduğunu belirle ¦ Tek terimi sıfırlayıp sabit fonksiyonu dikdörtgen alanıyla çarp ¦ Terimleri x değişkenine göre çift ve tek olarak ayır ¦ Tek terimi sıfırlayıp kalan integrali y üzerinden al ¦ Simetrik aralıkta y değişkenine göre tek fonksiyon olduğunu belirle ¦ Tek fonksiyonun simetrik aralıktaki integralini sıfır yaz ¦ Çarpım sıfır olduğundan tüm integrali sıfır olarak bitir}}
> Simetrik bölgede tek fonksiyonların integrali sıfırdır; bu, uzun hesapları ortadan kaldırır.

? klasik
z = x² + y² paraboloidinin altında, xy-düzleminin üstünde ve y = x², x = y² eğrileriyle sınırlı bölge üzerinde kalan katının hacmini bulunuz.
= Kesişim: y = x², x = y² ⇒ x = x⁴ ⇒ x = 0, 1. Bölge: 0 ≤ x ≤ 1, x² ≤ y ≤ √x. V = ∫₀¹ ∫_{x²}^{√x} (x² + y²) dy dx = ∫₀¹ [x²(√x − x²) + (x^(3/2) − x⁶)/3] dx = ∫₀¹ [x^(5/2) − x⁴ + x^(3/2)/3 − x⁶/3] dx = 2/7 − 1/5 + 2/15 − 1/21 = (30 − 21 + 14 − 5)/105 = 18/105 = 6/35. Puanlama: bölge 3, iç integral 3, hesap 4. {{neden:  ¦ Birinci denklemi ikincide yerine koyarak tek değişkenli denklem elde et ¦ Denklemin gerçel köklerini bularak x sınırlarını belirle ¦ Eğriler arasında kalan bölgeyi x üzerinden sınırlarla tanımla ¦ Önce y sonra x üzerinden katlı integrali alıp sadeleştir}}
> Kesirleri ortak paydada (105) toplamak hatayı azaltır.

? klasik
Bir arazinin [0, 4] × [0, 2] km'lik dikdörtgen bölgesinde yağış miktarı R(x, y) = 10 + 2x − y (mm) ile modellenmektedir. (a) Bölgeye düşen toplam yağış hacmini (m³) bulunuz. (b) Ortalama yağışı hesaplayınız. (c) Ortalamanın ölçüldüğü bir nokta bulunuz.
= (a) ∬ R dA = ∫₀⁴ ∫₀² (10 + 2x − y) dy dx = ∫₀⁴ (20 + 4x − 2) dx = ∫₀⁴ (18 + 4x) dx = 72 + 32 = 104 (mm · km²). 1 mm · 1 km² = 0,001 m · 10⁶ m² = 1000 m³ ⇒ 104.000 m³. (b) Alan 8 km² ⇒ ortalama 104/8 = 13 mm. (c) 10 + 2x − y = 13 ⇒ y = 2x − 3; örneğin (2, 1) noktası (bölgede). Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Yağış fonksiyonunu dikdörtgen bölge üzerinde ardışık integralle topla ¦ Milimetre ve kilometrekare birimlerini metreküp cinsine çevir ¦ Toplam hacmi birim dönüşüm katsayısıyla çarp ¦ Dikdörtgenin kenar uzunluklarını çarparak alanı bul ¦ Toplam yağışı bölge alanına bölerek ortalamayı elde et ¦ Yağış fonksiyonunu ortalama değere eşitle ¦ Doğru denklemini y için çözüp bölge içinde bir nokta seç}}
> Ortalama değer teoremi: sürekli fonksiyon ortalamasını bölgedeki en az bir noktada alır.

? klasik
x²/a² + y²/b² ≤ 1 elipsinin alanının πab olduğunu, iki katlı integral ve x = a sin t dönüşümüyle gösteriniz.
= Simetriyle A = 4∫₀^a ∫₀^(b√(1 − x²/a²)) dy dx = (4b/a)∫₀^a √(a² − x²) dx. x = a sin t, dx = a cos t dt: ∫₀^(π/2) a cos t · a cos t dt = a² π/4. A = (4b/a) · (πa²/4) = πab. Puanlama: kurulum 4, dönüşüm 4, sonuç 2. {{neden: Elips simetrisini kullanıp birinci bölgedeki alanı dörtle çarp ¦ Trigonometrik dönüşümle kökü kaldırıp cos kare integralini al ¦ Katsayıyı integral sonucuyla çarpıp alanı sadeleştir}}
> a = b = r için çemberin alanı πr² elde edilir.

## kolay

? klasik
z = 1 + xy² yüzeyinin altında ve R = [0, 2] × [0, 1] dikdörtgeninin üstünde kalan katının hacmini her iki integrasyon sırasıyla hesaplayınız. Yüzeyin R üzerindeki ortalama yüksekliğini bulunuz.
= (1) ∫₀² ∫₀¹ (1 + xy²) dy dx = ∫₀² (1 + x/3) dx = 2 + 2/3 = 8/3. (2) ∫₀¹ ∫₀² (1 + xy²) dx dy = ∫₀¹ (2 + 2y²) dy = 2 + 2/3 = 8/3 ✓. Alan 2 ⇒ ortalama yükseklik (8/3)/2 = 4/3. Puanlama: iki sıra 4 + 4, ortalama 2. {{neden: Önce y sonra x üzerinden ardışık integrali al ¦ Sırayı değiştirip önce x sonra y üzerinden integrali doğrula ¦ Dikdörtgenin kenar uzunluklarını çarparak alanı belirle ¦ Bulunan hacmi taban alanına bölerek ortalama yüksekliği al}}
> Fubini teoremi: dikdörtgende iki sıra da aynı sonucu verir.

## orta

? klasik
y = √x ve y = x/2 eğrileriyle sınırlı bölgenin alanını hem Tip I hem Tip II integralle bulunuz.
= Kesişim: √x = x/2 ⇒ x = 0, 4 (y = 0, 2). Tip I: ∫₀⁴ ∫_{x/2}^{√x} dy dx = ∫₀⁴ (√x − x/2) dx = 16/3 − 4 = 4/3. Tip II: y = √x ⇒ x = y², y = x/2 ⇒ x = 2y; 0 ≤ y ≤ 2, y² ≤ x ≤ 2y: ∫₀² (2y − y²) dy = 4 − 8/3 = 4/3 ✓. Puanlama: kesişim 2, Tip I 4, Tip II 4. {{neden: Kesişim noktalarını bulmak için iki eğriyi eşitle ¦ Karesini alıp çözerek kesişim koordinatlarını belirle ¦ Alt ve üst eğrileri kullanarak Tip I integralini al ¦ Tip II için ilk eğriyi x cinsinden yazmaya başla ¦ İlk eğriden x ifadesini çek ve ikinci eğriyi yaz ¦ İkinci eğriden x ifadesini çek ¦ y sınırları ve x fonksiyonlarıyla Tip II integralini al}}
> Tip II'de hangi eğrinin sağda olduğu (2y ≥ y² ⇔ 0 ≤ y ≤ 2) kontrol edilmelidir.
