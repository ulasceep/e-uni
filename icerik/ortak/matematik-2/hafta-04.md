# 4. Hafta: Kuvvet Serileri

## kolay

? coktan
Σ xⁿ/n! kuvvet serisinin yakınsaklık yarıçapı nedir?
* ∞
- 0
- 1
- e
- 1/e
> Oran 1/(n + 1) · |x| → 0 her x için.

? coktan
Σ n! xⁿ serisi hangi x değerleri için yakınsaktır?
- |x| < 1
* Yalnızca x = 0
- Tüm x
- |x| ≤ 1
- x > 0
> Oran (n + 1)|x| → ∞ (x ≠ 0).

? coktan
Σ xⁿ/n serisinin yakınsaklık aralığı nedir?
- (−1, 1)
- (−1, 1]
* [−1, 1)
- [−1, 1]
- (−∞, ∞)
> x = 1 harmonik (ıraksak), x = −1 alterne harmonik (yakınsak).

? coktan
1/(1 + x²) fonksiyonunun x = 0 merkezli kuvvet serisi hangisidir?
- Σ x²ⁿ
- Σ (−1)ⁿ xⁿ
- Σ x²ⁿ⁺¹
* Σ (−1)ⁿ x²ⁿ
- Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)
> u = −x² ile geometrik seri.

? coktan
Bir kuvvet serisinin türevi alındığında yakınsaklık yarıçapı için hangisi doğrudur?
- Yarıya iner
- İki katına çıkar
- Sıfır olur
- Sonsuz olur
* Değişmez
> Uç noktalardaki davranış değişebilir.

? dy
Bir kuvvet serisi yakınsaklık aralığının iç noktalarında mutlak yakınsaktır.
= doğru
> |x − a| < R'de oran testi < 1 verir.

? klasik
Σ (x − 2)ⁿ/(n · 3ⁿ) kuvvet serisinin yakınsaklık yarıçapını ve aralığını (uç noktalar dahil) bulunuz.
= Oran: |aₙ₊₁/aₙ| = |x − 2| · n/(3(n + 1)) → |x − 2|/3 < 1 ⇔ |x − 2| < 3 ⇒ R = 3, −1 < x < 5. x = 5: Σ 3ⁿ/(n 3ⁿ) = Σ 1/n ıraksak. x = −1: Σ (−3)ⁿ/(n 3ⁿ) = Σ (−1)ⁿ/n, Leibniz ile yakınsak. Aralık [−1, 5). Puanlama: yarıçap 4, iki uç nokta 2 + 2, aralık 2. {{neden: Oran testini uygulayıp limiti birden küçük tut ¦ Mutlak değer eşitsizliğini açarak yarıçap ve aralığı bul ¦ Sağ uç noktayı seride yerine koyup harmonik seriyi gör ¦ Sol uç noktayı koyup alterne harmonik seriyi incele}}
> Uç noktalar her zaman ayrıca incelenmelidir.

? klasik
Σ xⁿ, Σ xⁿ/n ve Σ xⁿ/n² serilerinin üçünün de yakınsaklık yarıçapının 1 olduğunu gösteriniz; yakınsaklık aralıklarını uç noktaları inceleyerek bulunuz.
= Üçünde de oran → |x| ⇒ R = 1. Σ xⁿ: x = ±1'de terimler 0'a gitmez ⇒ (−1, 1). Σ xⁿ/n: x = 1 harmonik ıraksak, x = −1 alterne harmonik yakınsak ⇒ [−1, 1). Σ xⁿ/n²: x = ±1'de Σ 1/n² mutlak yakınsak ⇒ [−1, 1]. Puanlama: yarıçap 2, üç aralık 8/3'er. {{neden: Her üç seriye oran testini uygula ¦ Yakınsaklık koşulundan yarıçapı belirle ¦ Uç noktaları yerine koyup genel terim testini uygula ¦ Her iki uç nokta da ıraksak olduğundan açık aralığı yaz ¦ Uç noktaları seride yerine koyup bilinen serileri incele ¦ Yakınsak ucu dahil edip ıraksak ucu çıkar ¦ Uç noktalarda yakınsak p-serisi elde edilir ¦ Her iki uç nokta da yakınsak olduğundan kapalı aralığı yaz}}
> Aynı yarıçap, farklı aralık: uç noktaların incelenmesi bu yüzden önemlidir.

? klasik
Σ n(x + 1)ⁿ/4ⁿ serisinin yakınsaklık aralığını bulunuz.
= Oran: ((n + 1)/n) |x + 1|/4 → |x + 1|/4 < 1 ⇔ −5 < x < 3, R = 4. x = 3: Σ n · 4ⁿ/4ⁿ = Σ n ıraksak. x = −5: Σ n(−4)ⁿ/4ⁿ = Σ (−1)ⁿ n, terimler 0'a gitmez ⇒ ıraksak. Aralık (−5, 3). Puanlama: yarıçap 4, uç noktalar 2 + 2, aralık 2. {{neden: Oran testini uygulayıp mutlak değer eşitsizliğini çöz ¦ Sağ uç noktayı koyunca genel terim sonsuza gider ¦ Sol uç noktayı koyup sadeleştir ¦ Genel terim testi gereği seri ıraksar}}
> Merkez a = −1'dir; aralık merkez etrafında simetriktir.

? klasik
1/(2 − x) fonksiyonunu x = 0 merkezli kuvvet serisi olarak yazınız ve geçerli olduğu aralığı belirtiniz. Aynı yöntemle 1/(3 + x) için seri yazınız.
= 1/(2 − x) = (1/2) · 1/(1 − x/2) = (1/2) Σ (x/2)ⁿ = Σ xⁿ/2ⁿ⁺¹; |x/2| < 1 ⇔ |x| < 2. 1/(3 + x) = (1/3) · 1/(1 − (−x/3)) = Σ (−1)ⁿ xⁿ/3ⁿ⁺¹; |x| < 3. İlk terimler: 1/2 + x/4 + x²/8 + … ve 1/3 − x/9 + x²/27 − … . Puanlama: iki seri 4'er, aralıklar 1'er. {{neden: Paydayı ortak paranteze alıp geometrik seri açılımını uygula ¦ Geometrik seri yakınsaklık koşulunu yazıp ikinci ifadeyi aynı biçime getir ¦ İkinci serinin aralığını yazıp ilk birkaç terimi aç}}
> Paydayı 1 − u biçimine getirmek için sabit terim dışarı alınır.

? klasik
x/(1 + 4x²) ve x³/(1 − 2x) fonksiyonlarını x = 0 merkezli kuvvet serisi olarak yazınız; ilk dört sıfırdan farklı terimi ve geçerlilik aralığını veriniz.
= x/(1 + 4x²) = x Σ (−4x²)ⁿ = Σ (−1)ⁿ 4ⁿ x²ⁿ⁺¹ = x − 4x³ + 16x⁵ − 64x⁷ + …; |4x²| < 1 ⇔ |x| < 1/2. x³/(1 − 2x) = x³ Σ (2x)ⁿ = Σ 2ⁿ xⁿ⁺³ = x³ + 2x⁴ + 4x⁵ + 8x⁶ + …; |x| < 1/2. Puanlama: her fonksiyon 5. {{neden: Geometrik seri açılımını yazıp x ile çarp ¦ İlk serinin aralığını bulup ikinciye geometrik seri uygula ¦ İkinci geometrik serinin yakınsaklık koşulunu çöz}}
> Önce uⁿ geometrik serisi yazılır, sonra baştaki çarpanla çarpılır.

? klasik
1/(1 − x) = Σ xⁿ açılımının türevini alarak 1/(1 − x)²'nin kuvvet serisini bulunuz. Bu sonucu kullanarak Σ n/3ⁿ ve Σ (n + 1)/2ⁿ (n ≥ 0) toplamlarını hesaplayınız.
= Türev: 1/(1 − x)² = Σ (n ≥ 1) n xⁿ⁻¹ = Σ (n ≥ 0) (n + 1)xⁿ, |x| < 1. x ile çarpınca Σ n xⁿ = x/(1 − x)². x = 1/3: Σ n/3ⁿ = (1/3)/(4/9) = 3/4. Σ (n + 1)/2ⁿ = 1/(1 − 1/2)² = 4. Puanlama: türev serisi 4, iki toplam 3'er. {{neden: Geometrik seriyi terim terim türevleyip indisi kaydır ve x ile çarp ¦ Elde edilen toplam formülünde x değerini yerine koy ¦ Türev serisinde x değerini yerine koy}}
> Kuvvet serileri sayısal serilerin toplamını bulmanın güçlü bir yoludur.

? klasik
ln(1 + x) fonksiyonunun kuvvet serisini 1/(1 + t)'nin serisini 0'dan x'e integralleyerek bulunuz. Yakınsaklık aralığını belirtiniz ve ln(1,1)'i ilk üç terimle hesaplayınız (hata sınırıyla).
= 1/(1 + t) = Σ (−1)ⁿ tⁿ ⇒ ln(1 + x) = Σ (−1)ⁿ xⁿ⁺¹/(n + 1) = x − x²/2 + x³/3 − …; R = 1; x = 1'de alterne harmonik yakınsak, x = −1'de −Σ 1/n ıraksak ⇒ (−1, 1]. ln(1,1) ≈ 0,1 − 0,005 + 0,000333 = 0,095333; hata ≤ 0,1⁴/4 = 0,000025 (gerçek ln 1,1 ≈ 0,095310). Puanlama: seri 4, aralık 3, hesap 3. {{neden: Geometrik seri açılımını t değişkeniyle yaz ¦ İki tarafın sıfırdan x'e terim terim integralini al ¦ İntegral almak yakınsaklık yarıçapını değiştirmez ¦ Uç noktaları seride yerine koyup yakınsaklığı test et ¦ Yakınsak ucu dahil ederek yakınsaklık aralığını yaz ¦ İlk üç terimde uygun x değerini yerine koy ¦ Alterne seri hata sınırını ilk atılan terimle bul}}
> İntegral alınırken sabit, x = 0'da ln 1 = 0 olmasından C = 0 bulunur.

## orta

? coktan
Σ (2x + 1)ⁿ/n² serisinin yakınsaklık aralığı nedir?
* [−1, 0]
- (−1, 0)
- [−1/2, 1/2]
- (−1, 1)
- [0, 1]
> |2x + 1| < 1, uçlarda Σ (±1)ⁿ/n² yakınsak.

? coktan
Σ x²ⁿ/9ⁿ serisinin yakınsaklık aralığı nedir?
- (−9, 9)
* (−3, 3)
- [−3, 3]
- (−1/3, 1/3)
- [−9, 9)
> x²/9 < 1; x = ±3'te Σ 1 ıraksak. {{neden: Geometrik serinin yakınsaklık koşulunu yaz ¦ Uç noktalarda genel terim sıfıra gitmez}}

? coktan
Σ (−1)ⁿ xⁿ/√n serisinin yakınsaklık aralığı nedir?
- [−1, 1)
- [−1, 1]
* (−1, 1]
- (−1, 1)
- (−∞, ∞)
> x = 1: Σ (−1)ⁿ/√n yakınsak; x = −1: Σ 1/√n ıraksak. {{neden: Sağ uçta Leibniz testi yakınsaklık verir ¦ Sol uçta p-serisi ıraksar}}

? coktan
Σ 1/(n · 2ⁿ) serisinin toplamı nedir?
- 1/2
- 1
- 2
* ln 2
- e
> −ln(1 − x) = Σ xⁿ/n, x = 1/2. {{neden: Logaritma serisinde uygun x değerini yerine koy}}

? coktan
arctan x'in kuvvet serisinin x³ teriminin katsayısı nedir?
- 1/3
- 1
- −1
- 1/6
* −1/3
> x − x³/3 + x⁵/5 − …

? dy
Σ cₙ xⁿ serisi x = 3'te yakınsak ise x = −2'de mutlak yakınsaktır.
= doğru
> R ≥ 3 olur; |−2| < 3 iç noktadır. {{neden: Kuvvet serisi yakınsadığı noktadan küçük yarıçaplı olamaz ¦ Aralığın iç noktalarında kuvvet serisi mutlak yakınsar}}

? klasik
Σ (−1)ⁿ xⁿ/√n ve Σ (2x + 1)ⁿ/n² serilerinin yakınsaklık aralıklarını bulunuz.
= (1) Oran → |x| ⇒ R = 1. x = 1: Σ (−1)ⁿ/√n Leibniz ile (koşullu) yakınsak; x = −1: Σ 1/√n (p = 1/2) ıraksak ⇒ (−1, 1]. (2) Oran → |2x + 1| < 1 ⇔ −1 < x < 0 (merkez −1/2, R = 1/2). x = 0: Σ 1/n² yakınsak; x = −1: Σ (−1)ⁿ/n² yakınsak ⇒ [−1, 0]. Puanlama: her seri 5. {{neden: İlk seriye oran testini uygula ¦ Yakınsaklık koşulundan yarıçapı belirle ¦ Sağ uç noktayı seride yerine koy ¦ Sol uç noktayı koyup p-serisi testini uygula ¦ Uç nokta sonuçlarına göre aralığı yaz ¦ İkinci seride oran testini uygulayıp eşitsizliği çöz ¦ Sağ uçta yakınsak p-serisi elde edilir ¦ Sol uçta seri mutlak yakınsaktır ¦ İki uç da yakınsak olduğundan kapalı aralığı yaz}}
> (2x + 1)ⁿ = 2ⁿ(x + 1/2)ⁿ olduğundan yarıçap 1/2'dir.

? klasik
arctan x'in kuvvet serisini 1/(1 + t²)'nin serisini integralleyerek bulunuz. x = 1 yazarak π için bir seri elde ediniz ve bu serinin neden π'yi hesaplamada pratik olmadığını açıklayınız.
= 1/(1 + t²) = Σ (−1)ⁿ t²ⁿ ⇒ arctan x = Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1), |x| ≤ 1 (uçlarda Leibniz ile yakınsak). x = 1: π/4 = 1 − 1/3 + 1/5 − 1/7 + … (Leibniz serisi). Hata sınırı 1/(2n + 3) olduğundan 4 basamak doğruluk için yaklaşık 5000 terim gerekir; çok yavaş yakınsar. (Pratikte arctan(1/5), arctan(1/239) gibi küçük argümanlı formüller kullanılır.) Puanlama: seri 4, π serisi 3, açıklama 3. {{neden: Geometrik seri açılımını t cinsinden yaz ¦ İki tarafın sıfırdan x'e terim terim integralini al ¦ Elde edilen açılımda x yerine bir yaz}}
> x küçüldükçe kuvvet serisi çok daha hızlı yakınsar.

? klasik
ln(1 − x²) fonksiyonunun x = 0 merkezli kuvvet serisini bulunuz ve yakınsaklık aralığını belirtiniz. (İpucu: ln(1 + u) serisinde u = −x².)
= ln(1 + u) = Σ (−1)ⁿ⁺¹ uⁿ/n; u = −x²: (−1)ⁿ⁺¹(−1)ⁿ x²ⁿ/n = −x²ⁿ/n ⇒ ln(1 − x²) = −Σ x²ⁿ/n = −x² − x⁴/2 − x⁶/3 − … . u ∈ (−1, 1] ⇔ −x² > −1 ve −x² ≤ 1 ⇔ |x| < 1. x = ±1: −Σ 1/n ıraksak (ln 0 tanımsız) ⇒ (−1, 1). Puanlama: seri 6, aralık 4. {{neden: Bilinen logaritma Maclaurin serisini u değişkeniyle yaz ¦ İpucundaki dönüşümü yerine koyup işaretleri çarp ¦ Sadeleşen genel terimi seri ve açık biçimde yaz ¦ u için yakınsaklık aralığını x'e çevirip uçları kontrol et ¦ Uç noktalar ıraksak olduğundan açık aralığı yaz}}
> Alternatif: ln(1 − x²) = ln(1 − x) + ln(1 + x) serileri toplanır.

? klasik
∫₀^0,5 dx/(1 + x⁴) integralini kuvvet serisiyle 10⁻⁴'ten küçük hatayla hesaplayınız.
= 1/(1 + x⁴) = Σ (−1)ⁿ x⁴ⁿ ⇒ ∫₀^0,5 = Σ (−1)ⁿ (0,5)^(4n + 1)/(4n + 1) = 0,5 − 0,5⁵/5 + 0,5⁹/9 − 0,5¹³/13 + … = 0,5 − 0,00625 + 0,000217 − 0,0000094 + … . Alterne seri: üçüncü terimden sonraki ilk atılan terim 9,4 · 10⁻⁶ < 10⁻⁴ ⇒ ilk üç terim yeterli: ≈ 0,49397 (gerçek değer ≈ 0,493958; ikinci terimden sonra kesilseydi hata ≈ 0,000217 > 10⁻⁴ olurdu). Puanlama: seri 4, terimler 3, hata analizi 3. {{neden: İntegrand için geometrik seri açılımını yaz ¦ Seriyi terim terim integralleyip sınırları yerine koy}}
> İlkel fonksiyonu elementer olmayan integraller bu yöntemle hesaplanır.

? klasik
f(x) = Σ (n ≥ 1) xⁿ/n² fonksiyonu için f'(x) ve ∫₀ˣ f(t) dt serilerini yazınız. f, f' ve ∫f'nin yakınsaklık aralıklarını karşılaştırınız.
= f: R = 1, uçlarda Σ (±1)ⁿ/n² yakınsak ⇒ [−1, 1]. f'(x) = Σ xⁿ⁻¹/n: R = 1; x = 1 harmonik ıraksak, x = −1 alterne harmonik yakınsak ⇒ [−1, 1). ∫₀ˣ f = Σ xⁿ⁺¹/(n²(n + 1)): R = 1, uçlarda |terim| ≤ 1/n³ ⇒ [−1, 1]. Sonuç: yarıçap her üçünde 1; türev alınınca bir uç nokta (x = 1) kaybedilmiştir, integralde uç noktalar korunmuştur. Puanlama: f' 3, ∫f 3, karşılaştırma 4. {{neden: Yarıçapı belirleyip uç noktalarda p-serisi testini uygula ¦ İki uç da yakınsak olduğundan kapalı aralığı yaz ¦ Seriyi terim terim türevle; yarıçap değişmez ¦ Türev serisinin uç noktalarını ayrı ayrı incele ¦ Yakınsak ucu dahil edip ıraksak ucu çıkar ¦ Seriyi terim terim integralleyip uçlarda karşılaştırma yap ¦ İki uç da yakınsak olduğundan kapalı aralığı yaz}}
> Türev uç noktalarda yakınsaklığı kaybettirebilir, integral kazandırabilir.

? klasik
Σ (n ≥ 1) n² xⁿ serisinin toplamını kapalı biçimde bulunuz (ipucu: x d/dx[Σ n xⁿ]). Sonucu kullanarak Σ n²/2ⁿ toplamını hesaplayınız.
= Σ n xⁿ = x/(1 − x)². Türev: d/dx[x/(1 − x)²] = [(1 − x)² + 2x(1 − x)]/(1 − x)⁴ = (1 − x + 2x)/(1 − x)³ = (1 + x)/(1 − x)³ = Σ n² xⁿ⁻¹. x ile çarp: Σ n² xⁿ = x(1 + x)/(1 − x)³, |x| < 1. x = 1/2: (1/2)(3/2)/(1/8) = 6. Puanlama: türev 5, kapalı biçim 2, toplam 3. {{neden: Bilinen türevlenmiş geometrik seri toplamını yaz ¦ Bölüm kuralıyla türev alıp sadeleştir ve x ile çarp ¦ Kapalı formülde x değerini yerine koy}}
> Kontrol: x = 1/2 için ilk terimler 0,5 + 1 + 1,125 + 1 + 0,78 + … → 6.

## zor

? coktan
Σ (n ≥ 1) (−1)ⁿ⁺¹/(n · 3ⁿ) serisinin toplamı nedir?
* ln(4/3)
- ln 3
- ln(3/2)
- 1/3
- ln 2
> ln(1 + x), x = 1/3.

? coktan
Σ xⁿ/(n · 2ⁿ) serisinin yakınsaklık aralığı nedir?
- (−2, 2]
* [−2, 2)
- (−2, 2)
- [−1/2, 1/2)
- [−2, 2]
> R = 2; x = 2 harmonik, x = −2 alterne harmonik. {{neden: Oran testinden yakınsaklık yarıçapını bul ¦ Uç noktaları seride yerine koyup yakınsaklığı belirle}}

? coktan
Σ cₙ xⁿ serisi x = −4'te yakınsak, x = 6'da ıraksak ise hangisi kesinlikle doğrudur?
- R = 5
- R = 4
* 4 ≤ R ≤ 6
- R = 6
- Seri x = 5'te yakınsar
> Yakınsadığı nokta R'den büyük olamaz, ıraksadığı nokta iç nokta olamaz.

? coktan
Σ (n ≥ 0) (n + 1)xⁿ fonksiyonu hangisidir?
- 1/(1 − x)
- x/(1 − x)²
- ln(1 − x)
* 1/(1 − x)²
- 1/(1 + x)²
> 1/(1 − x)'in türevi.

? coktan
Σ (x − 1)ⁿ nⁿ serisinin yakınsaklık yarıçapı nedir?
- 1
- e
- 1/e
- ∞
* 0
> n. kök n|x − 1| → ∞ (x ≠ 1).

? dy
Bir kuvvet serisi yakınsaklık aralığının bir uç noktasında koşullu, diğerinde mutlak yakınsak olabilir.
= yanlış
> Uçlarda |cₙ|Rⁿ aynı seridir: biri mutlak yakınsaksa diğeri de mutlak yakınsaktır.

? klasik
Σ cₙ xⁿ kuvvet serisinin x = −4'te yakınsak ve x = 6'da ıraksak olduğu bilinmektedir. Aşağıdaki serilerin yakınsaklığı hakkında ne söylenebilir? (a) Σ cₙ (b) Σ cₙ 8ⁿ (c) Σ cₙ (−3)ⁿ (d) Σ (−1)ⁿ cₙ 9ⁿ. Gerekçelendiriniz.
= Yarıçap için 4 ≤ R ≤ 6. (a) x = 1: |1| < 4 ≤ R ⇒ mutlak yakınsak. (b) x = 8: 8 > 6 ≥ R ⇒ ıraksak. (c) x = −3: |−3| < 4 ⇒ (mutlak) yakınsak. (d) Σ cₙ (−9)ⁿ, x = −9: 9 > R ⇒ ıraksak. Puanlama: R aralığı 2, her şık 2. {{neden: Yakınsak ve ıraksak noktalardan yarıçap aralığını sınırla ¦ Noktanın merkeze uzaklığını yarıçap alt sınırıyla karşılaştır ¦ Yarıçapın içindeki noktalarda kuvvet serisi mutlak yakınsar ¦ Noktanın merkeze uzaklığını yarıçap üst sınırıyla karşılaştır ¦ Yarıçapın dışındaki noktalarda kuvvet serisi ıraksar ¦ Noktanın mutlak değerini yarıçap alt sınırıyla karşılaştır ¦ Yarıçapın içinde kaldığından seri mutlak yakınsar ¦ İşaret çarpanını tabana alıp uzaklığı yarıçapla karşılaştır ¦ Yarıçapın dışında kaldığından seri ıraksar}}
> x = 5 gibi 4 ile 6 arasındaki noktalar için kesin karar verilemez.

? klasik
f(x) = Σ (n ≥ 0) x²ⁿ⁺¹/(2n + 1) fonksiyonunu kapalı biçimde bulunuz (ipucu: f'(x)'i hesaplayınız). f(1/2)'yi bulunuz ve yakınsaklık aralığını belirtiniz.
= f'(x) = Σ x²ⁿ = 1/(1 − x²), |x| < 1. f(0) = 0 ⇒ f(x) = ∫₀ˣ dt/(1 − t²) = (1/2) ln((1 + x)/(1 − x)) (= artanh x). f(1/2) = (1/2) ln 3 ≈ 0,5493. Aralık: R = 1; x = 1: Σ 1/(2n + 1) ıraksak; x = −1: −Σ 1/(2n + 1) ıraksak ⇒ (−1, 1). Puanlama: türev 3, kapalı biçim 4, f(1/2) 1, aralık 2. {{neden: Seriyi terim terim türevleyip geometrik seri toplamını yaz ¦ Başlangıç koşulu için seride x yerine sıfır koy ¦ Basit kesirlere ayırarak türevin belirli integralini al ¦ Kapalı biçimde x değerini yerine koy ¦ Geometrik seriden yakınsaklık yarıçapını al ¦ Sağ uçta harmonik seriyle karşılaştırma ıraksaklık verir ¦ Sol uçta da harmonik benzeri seri ıraksar ¦ İki uç da ıraksak olduğundan açık aralığı yaz}}
> Kısmi kesir: 1/(1 − t²) = (1/2)[1/(1 − t) + 1/(1 + t)].

? klasik
∫₀¹ e^(−x²) dx integralini, e^u = Σ uⁿ/n! serisinden yararlanarak 10⁻³'ten küçük hatayla hesaplayınız.
= e^(−x²) = Σ (−1)ⁿ x²ⁿ/n! ⇒ ∫₀¹ = Σ (−1)ⁿ/(n!(2n + 1)) = 1 − 1/3 + 1/10 − 1/42 + 1/216 − 1/1320 + … . Alterne seri: 1/(n!(2n + 1)) < 10⁻³ ilk kez n = 5'te (1/1320 ≈ 0,00076) ⇒ n = 0…4 terimleri toplanır: 1 − 0,33333 + 0,1 − 0,02381 + 0,00463 ≈ 0,74749. Gerçek değer ≈ 0,74682; hata ≈ 0,00067 < 0,00076 ✓. Puanlama: seri 4, terim sayısı 3, sonuç 3. {{neden: Üstel fonksiyon serisinde u yerine yeni ifadeyi koy ¦ Seriyi terim terim integralleyip ilk terimleri aç ¦ İstenen hata sınırından küçük ilk terimi bul ¦ Atılan terimden önceki terimleri topla ¦ Gerçek değerle farkı alıp hata sınırını doğrula}}
> Bu integral olasılıktaki normal dağılımın temelidir ve elementer fonksiyonlarla ifade edilemez.

? klasik
1/(1 − x)³ fonksiyonunun kuvvet serisini 1/(1 − x)'in serisinin iki kez türevini alarak bulunuz. Σ (n ≥ 0) (n + 1)(n + 2)/3ⁿ toplamını hesaplayınız.
= 1/(1 − x) = Σ xⁿ ⇒ 1/(1 − x)² = Σ n xⁿ⁻¹ ⇒ 2/(1 − x)³ = Σ (n ≥ 2) n(n − 1)xⁿ⁻² = Σ (n ≥ 0) (n + 2)(n + 1)xⁿ ⇒ 1/(1 − x)³ = Σ (n + 1)(n + 2)xⁿ/2, |x| < 1. Σ (n + 1)(n + 2)/3ⁿ = 2/(1 − 1/3)³ = 2 · 27/8 = 27/4 = 6,75. Puanlama: türevler 4, seri 3, toplam 3. {{neden: Temel geometrik seri açılımını yaz ¦ İki tarafın x'e göre türevini al ¦ Tekrar türev alıp toplam indisini sıfırdan başlat ¦ İki tarafı ikiye bölerek seriyi düzenle ¦ İkinci türev serisinde uygun x değerini yerine koy}}
> Genel olarak 1/(1 − x)ᵏ⁺¹ = Σ C(n + k, k) xⁿ.

? klasik
Bessel fonksiyonu J₀(x) = Σ (n ≥ 0) (−1)ⁿ x²ⁿ/(4ⁿ (n!)²) kuvvet serisiyle tanımlanır. (a) Yakınsaklık yarıçapını bulunuz. (b) J₀(1)'i 10⁻³'ten küçük hatayla hesaplayınız.
= (a) |aₙ₊₁/aₙ| = x²/(4(n + 1)²) → 0 her x için ⇒ R = ∞. (b) J₀(1) = 1 − 1/4 + 1/64 − 1/2304 + … . Üçüncü terimden sonra ilk atılan terim 1/2304 ≈ 0,00043 < 10⁻³ ⇒ J₀(1) ≈ 1 − 0,25 + 0,015625 = 0,765625 (gerçek ≈ 0,765198, hata ≈ 0,00043). Puanlama: (a) 4, (b) 6. {{neden: Oran testini uygulayıp limiti incele ¦ Limit her x için sıfır olduğundan yarıçap sonsuzdur ¦ Tanım serisinde x yerine bir koyup terimleri aç ¦ Alterne seri hata sınırının sağlandığı terimi belirle ¦ İlk üç terimi toplayarak yaklaşık değeri bul}}
> Bessel fonksiyonları titreşen zarlar, ısı iletimi ve dalga yayılımı problemlerinde ortaya çıkar.

? klasik
Σ (n ≥ 1) xⁿ/n serisinin toplamının −ln(1 − x) olduğunu gösteriniz. Bu sonucu kullanarak Σ 1/(n 2ⁿ), Σ (−1)ⁿ⁺¹/(n 3ⁿ) ve Σ 2ⁿ/(n 3ⁿ) toplamlarını bulunuz.
= Σ xⁿ⁻¹ = 1/(1 − x) ⇒ integralle Σ xⁿ/n = −ln(1 − x) + C; x = 0 ⇒ C = 0. (1) x = 1/2: −ln(1/2) = ln 2. (2) Σ (−1)ⁿ⁺¹ (1/3)ⁿ/n = −Σ (−1/3)ⁿ/n = ln(1 + 1/3) = ln(4/3). (3) x = 2/3: −ln(1/3) = ln 3. Puanlama: kanıt 4, üç toplam 2'şer. {{neden: Geometrik seri açılımını yaz ¦ İki tarafın x'e göre belirsiz integralini al ¦ İntegral sabitini bulmak için x yerine sıfır koy ¦ İki taraf da sıfır olduğundan sabit sıfır çıkar ¦ Elde edilen formülde x değerini yerine koy ¦ Eksi işareti dışarı alıp uygun negatif x değerini koy ¦ Formülde x değerini yerine koyup logaritmayı düzenle}}
> Üç toplam da yakınsaklık aralığı [−1, 1)'in iç noktalarında hesaplanmıştır.

? klasik
y = Σ (n ≥ 0) xⁿ/n! fonksiyonunun y' = y diferansiyel denklemini ve y(0) = 1 koşulunu sağladığını kuvvet serisini terim terim türevleyerek gösteriniz. Buradan y'nin hangi fonksiyon olduğunu belirtiniz. Aynı yöntemle y'' = −y, y(0) = 0, y'(0) = 1 denklemini sağlayan Σ cₙxⁿ serisinin katsayıları için bir bağıntı bulunuz.
= y' = Σ (n ≥ 1) n xⁿ⁻¹/n! = Σ (n ≥ 1) xⁿ⁻¹/(n − 1)! = Σ (m ≥ 0) xᵐ/m! = y; y(0) = 1 ⇒ y = eˣ (R = ∞). İkinci denklem: y'' = Σ (n + 2)(n + 1)cₙ₊₂ xⁿ = −Σ cₙ xⁿ ⇒ cₙ₊₂ = −cₙ/((n + 2)(n + 1)). c₀ = 0, c₁ = 1 ⇒ çift katsayılar 0; c₃ = −1/6, c₅ = 1/120, … ⇒ y = x − x³/3! + x⁵/5! − … = sin x. Puanlama: eˣ gösterimi 4, bağıntı 4, sin x 2. {{neden: Seriyi terim terim türevleyip faktöriyeli sadeleştir ve indisi kaydır ¦ Başlangıç koşulu için seride x yerine sıfır koy ¦ Diferansiyel denklem ve başlangıç koşulunun tek çözümü üstel fonksiyondur ¦ İkinci türev serisinin indisini kaydırıp denkleme yerleştir ¦ Aynı dereceli x terimlerinin katsayılarını eşitle ¦ Başlangıç koşullarından ilk iki katsayıyı oku ¦ Özyineleme bağıntısıyla sıradaki katsayıları üret ¦ Katsayıları seride yerine koyup sinüs açılımını tanı}}
> Diferansiyel denklemlerin seri çözümleri bu yönteme dayanır.
