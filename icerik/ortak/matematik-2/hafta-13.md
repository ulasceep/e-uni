# 13. Hafta: Kutupsal Koordinatlarda İki Katlı İntegral

## kolay

? coktan
Kutupsal koordinatlarda alan elemanı dA nedir?
* r dr dθ
- dr dθ
- r² dr dθ
- dθ/r
- (1/2) r² dθ dr
> Küçük kutupsal dikdörtgenin alanı r Δr Δθ.

? coktan
x² + y² ≤ 9 diski kutupsal koordinatlarda nasıl ifade edilir?
- 0 ≤ r ≤ 9, 0 ≤ θ ≤ 2π
* 0 ≤ r ≤ 3, 0 ≤ θ ≤ 2π
- 0 ≤ r ≤ 3, 0 ≤ θ ≤ π
- 3 ≤ r ≤ 9, 0 ≤ θ ≤ 2π
- 0 ≤ r ≤ 3, −π ≤ θ ≤ 0
> r² ≤ 9. {{neden: Kartezyen disk eşitsizliğini kutupsal yarıçap karesine çevir}}

? coktan
∬_{x²+y²≤4} (x² + y²) dA integralinin değeri nedir?
- 4π
- 16π
* 8π
- 2π
- 32π
> 2π ∫₀² r³ dr = 2π · 4. {{neden: Kutupsal koordinatlarda r çarpanını ekleyip diskin integralini al}}

? coktan
x² + y² = 4 dairesinin birinci bölgede kalan çeyreği için θ aralığı nedir?
- 0 ≤ θ ≤ π
- π/2 ≤ θ ≤ π
- 0 ≤ θ ≤ 2π
* 0 ≤ θ ≤ π/2
- −π/2 ≤ θ ≤ π/2
> x, y ≥ 0. {{neden: Birinci bölgedeki işaret koşulundan açı aralığını belirle}}

? coktan
∫_{−∞}^{∞} e^(−x²) dx integralinin değeri nedir?
- π
- 1
- 2π
- √(2π)
* √π
> Gauss integrali.

? dy
Kutupsal koordinatlara geçerken integrandı r ile çarpmak gerekir.
= doğru
> dA = r dr dθ. {{neden: Kutupsal alan elemanının Jakobiyen çarpanını yaz}}

? klasik
∬_D (x² + y²) dA ve ∬_D √(x² + y²) dA integrallerini kutupsal koordinatlarla hesaplayınız; D, x² + y² ≤ 4 diskidir.
= Bölge: 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π. (1) ∫₀^(2π) ∫₀² r² · r dr dθ = 2π · [r⁴/4]₀² = 2π · 4 = 8π. (2) ∫₀^(2π) ∫₀² r · r dr dθ = 2π · 8/3 = 16π/3. Puanlama: bölge 2, (1) 4, (2) 4. {{neden: Diskin yarıçap ve açı sınırlarını kutupsal koordinatlarda yaz ¦ İntegranda r çarpanını ekleyip ayrılabilir kutupsal integrali al ¦ Kök ifadesini r olarak yazıp kutupsal integrali al}}
> Kartezyen koordinatlarda aynı integraller √(4 − x²) sınırları nedeniyle çok uzun olurdu.

? klasik
∬_D e^(−(x²+y²)) dA integralini hesaplayınız; D birim disktir (x² + y² ≤ 1). Bu integralin kartezyen koordinatlarda neden hesaplanamadığını açıklayınız.
= ∫₀^(2π) ∫₀¹ e^(−r²) r dr dθ; u = r² ⇒ ∫₀¹ e^(−r²) r dr = (1/2)(1 − e⁻¹). Sonuç: 2π · (1/2)(1 − 1/e) = π(1 − 1/e) ≈ 1,986. Kartezyende ∫ e^(−x²) dx'in elementer ilkeli yoktur; kutupsalda r çarpanı u-dönüşümünü mümkün kılar. Puanlama: kurulum 3, integral 5, açıklama 2. {{neden: Birim diskte kutupsal koordinatlara geçip r çarpanını ekle ¦ Üstel ifadenin üssü için u dönüşümü tanımla ¦ u dönüşümüyle r üzerinden belirli integrali al ¦ Açı integralinden gelen katsayıyla sonucu çarp}}
> r çarpanı yalnızca "zorunlu bir ek" değil, çoğu zaman integrali kolaylaştıran şeydir.

? klasik
1 ≤ x² + y² ≤ 9 ve y ≥ 0 ile tanımlanan yarım halka bölgenin alanını ve bu bölgede ∬ y dA integralini hesaplayınız.
= Bölge: 1 ≤ r ≤ 3, 0 ≤ θ ≤ π. Alan: ∫₀^π ∫₁³ r dr dθ = π · (9 − 1)/2 = 4π. ∬ y dA = ∫₀^π sin θ dθ ∫₁³ r² dr = 2 · (27 − 1)/3 = 52/3. Puanlama: bölge 2, alan 4, integral 4. {{neden: Yarım halka sınırlarını kutupsalda yazıp alan integralini al ¦ y yerine r sin θ yazıp ayrılabilir kutupsal integrali al}}
> Kontrol: alan = (π · 9 − π · 1)/2 = 4π ✓.

? klasik
z = 4 − x² − y² paraboloidi ile xy-düzlemi arasında kalan katının hacmini bulunuz.
= Paraboloit z = 0 düzlemini x² + y² = 4'te keser ⇒ taban 0 ≤ r ≤ 2. V = ∫₀^(2π) ∫₀² (4 − r²) r dr dθ = 2π [2r² − r⁴/4]₀² = 2π(8 − 4) = 8π. Puanlama: taban 3, kurulum 3, hesap 4. {{neden: Taban sınırını bulmak için paraboloidi xy düzlemiyle kesiştir ¦ Kutupsal koordinatlarda taban sınırlarıyla hacim integralini al}}
> Paraboloit, aynı taban ve yükseklikteki silindirin (16π) tam yarısı kadar hacme sahiptir.

? klasik
Birinci bölgede 1 ≤ x² + y² ≤ 4 çeyrek halkası üzerinde ∬ x dA ve ∬ xy dA integrallerini hesaplayınız.
= Bölge: 1 ≤ r ≤ 2, 0 ≤ θ ≤ π/2. (1) ∫₀^(π/2) cos θ dθ · ∫₁² r · r dr = 1 · 7/3 = 7/3. (2) xy = r² cos θ sin θ ⇒ ∫₀^(π/2) sin θ cos θ dθ · ∫₁² r³ dr = (1/2) · (16 − 1)/4 = 15/8. Puanlama: bölge 2, (1) 4, (2) 4. {{neden: Çeyrek halka sınırlarıyla x yerine r cos θ yazıp integrali al ¦ xy çarpımını kutupsal koordinatlara dönüştür ¦ Açı ve yarıçap integrallerini ayırıp çarparak sonucu al}}
> Sınırlar sabitse integral θ ve r kısımlarının çarpımına ayrılır.

? klasik
∫₀¹ ∫₀^{√(1−x²)} (x² + y²)^(3/2) dy dx integralini kutupsal koordinatlara dönüştürüp hesaplayınız.
= Bölge: 0 ≤ x ≤ 1, 0 ≤ y ≤ √(1 − x²) ⇒ birinci bölgede birim çeyrek daire: 0 ≤ r ≤ 1, 0 ≤ θ ≤ π/2. İntegrand r³ ⇒ ∫₀^(π/2) ∫₀¹ r³ · r dr dθ = (π/2)(1/5) = π/10. Puanlama: bölge tanıma 4, dönüşüm 3, hesap 3. {{neden: Kartezyen integral sınırlarından bölge eşitsizliklerini çıkar ¦ Bölgeyi ve integrandı kutupsal koordinatlara çevir ¦ r çarpanını ekleyip ayrılabilir kutupsal integrali al}}
> y = √(1 − x²) birim çemberin üst yarısıdır.

## orta

? coktan
z = x² + y² ile z = 8 − x² − y² arasındaki hacim nedir?
* 16π
- 8π
- 32π
- 4π
- 64π/3
> Kesişim r = 2; ∫ (8 − 2r²) r dr dθ. {{neden: İki paraboloidi eşitleyerek kesişim çemberinin yarıçapını bul ¦ Üst ve alt yüzey farkını kutupsal hacim integraline yaz}}

? coktan
x² + (y − 1)² ≤ 1 diskinin kutupsal sınırları nedir?
- 0 ≤ r ≤ 1, 0 ≤ θ ≤ 2π
* 0 ≤ r ≤ 2 sin θ, 0 ≤ θ ≤ π
- 0 ≤ r ≤ 2 cos θ, −π/2 ≤ θ ≤ π/2
- 1 ≤ r ≤ 2, 0 ≤ θ ≤ π
- 0 ≤ r ≤ sin θ, 0 ≤ θ ≤ π
> r² = 2r sin θ. {{neden: Disk denklemini açıp kutupsal koordinatlara dönüştür}}

? coktan
z = √(x² + y²) konisi ile z = 2 düzlemi arasındaki hacim nedir?
- 8π
- 4π/3
* 8π/3
- 16π/3
- 2π
> ∫₀^(2π) ∫₀² (2 − r) r dr dθ.

? coktan
Yarıçapı a olan homojen yarım dairenin (y ≥ 0) kütle merkezinin y koordinatı nedir?
- a/2
- 2a/π
- a/π
* 4a/(3π)
- 3a/(4π)
> (2a³/3)/(πa²/2).

? coktan
∫₋₁¹ ∫₀^{√(1−x²)} dy dx kutupsal koordinatlarda hangisine eşittir?
- ∫₀^(2π) ∫₀¹ r dr dθ
- ∫₀^(π/2) ∫₀¹ r dr dθ
- ∫₀^π ∫₀¹ dr dθ
- ∫₋π^π ∫₀¹ r dr dθ
* ∫₀^π ∫₀¹ r dr dθ
> Üst yarım birim disk.

? dy
x² + y² ≤ 2x bölgesi kutupsal olarak 0 ≤ r ≤ 2 cos θ, −π/2 ≤ θ ≤ π/2 ile ifade edilir.
= doğru
> r² ≤ 2r cos θ. {{neden: Eşitsizliği kutupsal koordinatlara çevirip r sınırını gör}}

? klasik
z = x² + y² ve z = 8 − x² − y² paraboloitleri arasında kalan katının hacmini bulunuz.
= Kesişim: x² + y² = 8 − x² − y² ⇒ x² + y² = 4 ⇒ r = 2 (z = 4). Bölgede üstteki yüzey 8 − r², alttaki r². V = ∫₀^(2π) ∫₀² (8 − 2r²) r dr dθ = 2π [4r² − r⁴/2]₀² = 2π(16 − 8) = 16π. Puanlama: kesişim 3, kurulum 3, hesap 4. {{neden: Kesişim eğrisini bulmak için iki paraboloid denklemini eşitle ¦ Terimleri toplayarak kesişim çemberinin denklemini elde et ¦ Çemberden kutupsal yarıçapı ve kesişim yüksekliğini belirle ¦ Üst ve alt yüzey farkıyla kutupsal hacim integralini al}}
> Hacim = ∬ (üst yüzey − alt yüzey) dA.

? klasik
x² + (y − 1)² ≤ 1 diskinin kutupsal denklemini bulunuz; alanını ve ∬ y dA integralini kutupsal koordinatlarla hesaplayınız. Sonuçtan diskin ağırlık merkezini doğrulayınız.
= x² + y² ≤ 2y ⇒ r² ≤ 2r sin θ ⇒ r ≤ 2 sin θ, 0 ≤ θ ≤ π. Alan: ∫₀^π ∫₀^(2 sin θ) r dr dθ = ∫₀^π 2 sin²θ dθ = π ✓. ∬ y dA = ∫₀^π ∫₀^(2 sin θ) r² sin θ dr dθ = ∫₀^π (8/3) sin⁴θ dθ = (8/3)(3π/8) = π. ȳ = π/π = 1 = merkezin y koordinatı ✓. Puanlama: kutupsal denklem 3, alan 3, integral 3, doğrulama 1. {{neden: Kareyi açıp sadeleştirerek disk eşitsizliğini düzenle ¦ Eşitsizliği kutupsal koordinatlara çevir ¦ r sınırını çekip kutupsal alan integralini al ¦ y momenti integralini alıp alana bölerek ağırlık merkezini doğrula}}
> ∫₀^π sin⁴θ dθ = 3π/8. {{neden: Sinüs dördüncü kuvvetinin bilinen belirli integral değerini kullan}}

? klasik
z = √(x² + y²) konisinin üstünde ve x² + y² + z² = 8 küresinin içinde kalan katının ("dondurma külahı") hacmini bulunuz.
= Kesişim: z = r ve r² + z² = 8 ⇒ 2r² = 8 ⇒ r = 2. Üst yüzey √(8 − r²), alt yüzey r. V = ∫₀^(2π) ∫₀² (√(8 − r²) − r) r dr dθ. ∫₀² r√(8 − r²) dr = [−(8 − r²)^(3/2)/3]₀² = (8^(3/2) − 4^(3/2))/3 = (16√2 − 8)/3. ∫₀² r² dr = 8/3. V = 2π[(16√2 − 8)/3 − 8/3] = 2π(16√2 − 16)/3 = (32π/3)(√2 − 1) ≈ 13,88. Puanlama: kesişim 2, kurulum 3, hesap 5. {{neden: Kesişim çemberini bulmak için koni ve küre denklemlerini yaz ¦ z yerine r yazarak tek değişkenli denklem elde et ¦ Kesişim çemberinin yarıçapını bul ¦ Üst ve alt yüzeyleri belirleyip kutupsal hacim integralini kur ¦ İçteki ilk terimin integralini u dönüşümüyle al ¦ İkinci terimin r üzerinden kuvvet integralini al ¦ İki integralin farkını açı katsayısıyla çarpıp düzenle}}
> 14. haftada aynı hacim küresel koordinatlarla çok daha kısa hesaplanacaktır.

? klasik
∫₋₁¹ ∫₀^{√(1−x²)} ln(1 + x² + y²) dy dx integralini kutupsal koordinatlarla hesaplayınız.
= Bölge: üst yarım birim disk: 0 ≤ r ≤ 1, 0 ≤ θ ≤ π. ∫₀^π ∫₀¹ ln(1 + r²) r dr dθ. u = 1 + r², du = 2r dr ⇒ (1/2)∫₁² ln u du = (1/2)[u ln u − u]₁² = (1/2)(2 ln 2 − 2 + 1) = (2 ln 2 − 1)/2. Sonuç: π(2 ln 2 − 1)/2 = π(ln 2 − 1/2) ≈ 0,607. Puanlama: bölge 3, dönüşüm 2, hesap 5. {{neden: Bölgeyi üst yarım disk olarak tanıyıp kutupsal integrali kur ¦ Logaritma içindeki ifade için u dönüşümü tanımla ¦ Sınırları değiştirip ln u integralini kısmi integrasyonla al ¦ Açı integralinden gelen π çarpanıyla sonucu yaz}}
> ln'in integrali kısmi integrasyonla: ∫ ln u du = u ln u − u.

? klasik
Yarıçapı a olan bir diskin yoğunluğu merkeze uzaklıkla orantılıdır: ρ = k r. Diskin kütlesini bulunuz. Bu kütleyi, her yerde yoğunluğu ka/2 (kenardaki yoğunluğun yarısı) olan homojen diskin kütlesiyle karşılaştırınız. Yoğunluğu r ile orantılı olan bir yarım diskin (y ≥ 0) kütle merkezini bulunuz.
= m = ∫₀^(2π) ∫₀^a k r · r dr dθ = 2πk a³/3. Homojen ρ = ka/2 için m = (ka/2) πa² = πka³/2 (daha küçük; çünkü dış halkalar alan olarak daha büyüktür ve orada yoğunluk yüksektir). Yarım disk: m = πka³/3; ∬ y ρ dA = ∫₀^π ∫₀^a k r · r sin θ · r dr dθ = 2 · k a⁴/4 = k a⁴/2 ⇒ ȳ = (ka⁴/2)/(πka³/3) = 3a/(2π); x̄ = 0. Puanlama: kütle 3, karşılaştırma 3, kütle merkezi 4. {{neden: Yoğunluk fonksiyonunu kutupsal alan elemanıyla çarpıp kütleyi al ¦ Simetri gereği yarım diskin kütlesini tam diskin yarısı al ¦ y koordinatı ve yoğunlukla moment integralini kutupsalda al ¦ Moment integralini yarım disk kütlesine bölerek ȳ değerini al ¦ y eksenine göre simetriden x̄ koordinatını sıfır yaz}}
> Homojen yarım diskte ȳ = 4a/(3π) ≈ 0,424a; burada ȳ ≈ 0,477a, dışa doğru kaymıştır. {{neden: Karşılaştırma için homojen yarım diskin ağırlık merkezini hatırla ¦ Yoğunluk dışta arttığı için ağırlık merkezinin kaydığını yorumla}}

? klasik
r = 1 + cos θ kardioidinin içinde ve r = 1 çemberinin dışında kalan bölgenin alanını iki katlı integralle hesaplayınız.
= Kesişim: 1 + cos θ = 1 ⇒ cos θ = 0 ⇒ θ = ±π/2. Kardioid dışarıda olduğu bölge cos θ ≥ 0: −π/2 ≤ θ ≤ π/2, 1 ≤ r ≤ 1 + cos θ. A = ∫ ∫₁^(1+cos θ) r dr dθ = (1/2)∫_{−π/2}^{π/2} [(1 + cos θ)² − 1] dθ = (1/2)∫ (2 cos θ + cos²θ) dθ = (1/2)(4 + π/2) = 2 + π/4 ≈ 2,785. Puanlama: kesişim 2, sınırlar 3, hesap 5. {{neden: Kesişim açılarını bulmak için kardioid ve çemberi eşitle ¦ Denklemi sadeleştirerek kosinüsü sıfıra eşitle ¦ Kosinüsü sıfır yapan açı sınırlarını belirle ¦ Kardioidin dışta kaldığı aralıkta kutupsal alan integralini al}}
> ∫_{−π/2}^{π/2} cos²θ dθ = π/2. {{neden: Kosinüs kare fonksiyonunun simetrik aralıktaki integral değerini kullan}}

## zor

? coktan
Gauss integralinin hesabında I² = ∬_{ℝ²} e^(−(x²+y²)) dA'nın değeri nedir?
* π
- 1
- 2π
- π/2
- √π
> 2π · (1/2).

? coktan
x² + y² + z² = 4 küresinin (x − 1)² + y² = 1 silindiri içinde kalan kısmının hacmi yaklaşık nedir?
- 4,19
* 9,64
- 16,76
- 33,51
- 6,28
> (16/3)(π − 4/3).

? coktan
∫₀^∞ e^(−x²/2) dx integralinin değeri nedir?
- √π
- √(2π)
* √(π/2)
- π/2
- 1
> x = √2 u ⇒ √2 · √π/2. {{neden: Üssü standart Gauss biçimine getirmek için değişken değiştir ¦ Yarım eksendeki Gauss integralinin bilinen değerini yerine koy}}

? coktan
z = √(x² + y²) konisinin üstünde, x² + y² + z² = 8 küresinin içindeki hacim nedir?
- 8π/3
- 32π√2/3
- 16π(√2 − 1)
* (32π/3)(√2 − 1)
- 8π(√2 − 1)
> ∬ (√(8 − r²) − r) r dr dθ.

? coktan
∬_{1≤x²+y²≤4} ln(x² + y²) dA integralinin değeri nedir?
- 8π ln 2
- π(4 ln 2 − 3)
- 3π
- π ln 4
* π(8 ln 2 − 3)
> 2π ∫₁² 2 ln r · r dr.

? dy
Standart normal dağılımın yoğunluk fonksiyonu (1/√(2π)) e^(−x²/2)'nin tüm gerçel eksen üzerindeki integrali 1'dir.
= doğru
> ∫ e^(−x²/2) dx = √(2π). {{neden: Standart Gauss integralinin ölçeklenmiş değerini yaz}}

? klasik
Gauss integralini I = ∫₋∞^∞ e^(−x²) dx hesaplayınız: I²'yi iki katlı integral olarak yazıp kutupsal koordinatlara geçiniz. Sonucu kullanarak ∫₋∞^∞ e^(−x²/2) dx ve ∫₀^∞ x² e^(−x²) dx'i bulunuz (ikincisi için kısmi integrasyon).
= I² = (∫ e^(−x²) dx)(∫ e^(−y²) dy) = ∬_{ℝ²} e^(−(x² + y²)) dA = ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ = 2π · [−e^(−r²)/2]₀^∞ = π ⇒ I = √π (I > 0). x = √2 u: ∫ e^(−x²/2) dx = √2 ∫ e^(−u²) du = √(2π). ∫₀^∞ x² e^(−x²) dx: u = x, dv = x e^(−x²) dx ⇒ v = −e^(−x²)/2 ⇒ [−x e^(−x²)/2]₀^∞ + (1/2)∫₀^∞ e^(−x²) dx = 0 + (1/2)(√π/2) = √π/4. Puanlama: I 5, ikinci integral 2, üçüncü 3. {{neden: İntegralin karesini iki katlı yazıp kutupsal koordinatlarda al ¦ İntegral pozitif olduğundan karekök alarak I değerini bul ¦ Değişken değiştirip Gauss integralini kullanarak ikinci sonucu al ¦ Kısmi integrasyon için u ve dv parçalarını seç ¦ dv ifadesinin integralini alarak v fonksiyonunu bul ¦ Kısmi integrasyon formülünü ve Gauss integralini uygulayıp sonucu al}}
> Bu sonuçlar normal dağılımın ortalama ve varyans hesabında kullanılır.

? klasik
x² + y² + z² = 4 küresinin (x − 1)² + y² = 1 silindiri içinde kalan kısmının (Viviani katısı) hacmini bulunuz.
= Silindir: x² + y² = 2x ⇒ r = 2 cos θ, −π/2 ≤ θ ≤ π/2. Kürenin üst ve alt yarısı: z = ±√(4 − r²) ⇒ V = 2∫_{−π/2}^{π/2} ∫₀^(2 cos θ) √(4 − r²) r dr dθ. İç: [−(4 − r²)^(3/2)/3]₀^(2 cos θ) = (8 − 8|sin θ|³)/3. Simetriyle V = 4∫₀^(π/2) (8/3)(1 − sin³θ) dθ = (32/3)(π/2 − 2/3) = (16/3)(π − 4/3) ≈ 9,644. Puanlama: bölge 3, iç integral 4, sonuç 3. {{neden: Silindir denklemini açıp sadeleştir ¦ Silindir sınırını kutupsal koordinatlara çevir ¦ Küre denkleminden z sınırlarını r cinsinden yaz ¦ Simetriyle üst yarıyı ikiyle çarpıp kutupsal hacim integralini kur ¦ İçteki r integralini u dönüşümüyle alıp sınırları koy ¦ Çift fonksiyon simetrisiyle açıyı daraltıp trigonometrik integrali al}}
> (4 − 4cos²θ)^(3/2) = 8|sin θ|³; mutlak değer unutulursa negatif θ'lar için hata yapılır.

? klasik
∬_D ln(x² + y²) dA integralini hesaplayınız; D, 1 ≤ x² + y² ≤ 4 halkasıdır.
= ∫₀^(2π) ∫₁² ln(r²) r dr dθ = 2π ∫₁² 2r ln r dr. Kısmi integrasyon: ∫ 2r ln r dr = r² ln r − r²/2 ⇒ [r² ln r − r²/2]₁² = (4 ln 2 − 2) − (0 − 1/2) = 4 ln 2 − 3/2. Sonuç: 2π(4 ln 2 − 3/2) = π(8 ln 2 − 3) ≈ 7,99. Puanlama: kurulum 3, kısmi integrasyon 5, sonuç 2. {{neden: Kutupsal koordinatlara geçip logaritma kuralıyla kısmi integrasyon uygula ¦ Bulunan ilkel fonksiyonda üst ve alt sınırları yerine koy ¦ Açı integralinden gelen katsayıyla çarpıp sonucu sadeleştir}}
> ln(r²) = 2 ln r sadeleştirmesi hesabı kolaylaştırır.

? klasik
∫₀² ∫₀^{√(2x − x²)} √(x² + y²) dy dx integralini kutupsal koordinatlarla hesaplayınız.
= y = √(2x − x²) ⇒ x² + y² = 2x (üst yarı): merkezi (1, 0), yarıçapı 1 olan çemberin üst yarısı ⇒ 0 ≤ r ≤ 2 cos θ, 0 ≤ θ ≤ π/2. ∫₀^(π/2) ∫₀^(2 cos θ) r · r dr dθ = ∫₀^(π/2) (8/3) cos³θ dθ = (8/3)(2/3) = 16/9. Puanlama: bölge tanıma 4, dönüşüm 2, hesap 4. {{neden: Üst y sınırından bölgeyi sınırlayan eğriyi yaz ¦ Karesini alıp çemberi tanıyarak üst yarım daireyi belirle ¦ Kutupsal sınırları yazıp r çarpanıyla iki katlı integrali al}}
> ∫₀^(π/2) cos³θ dθ = 2/3 (cos³ = cos(1 − sin²) ile).

? klasik
Bir su deposunun tabanı r ≤ 2 m'lik bir disktir; su derinliği merkezden uzaklıkla h(r) = 3 − r²/4 (m) biçiminde değişmektedir (tabanı içbükey). (a) Depodaki su hacmini, (b) ortalama derinliği bulunuz. (c) Suyun yoğunluğu 1000 kg/m³ ise kütleyi hesaplayınız.
= (a) V = ∫₀^(2π) ∫₀² (3 − r²/4) r dr dθ = 2π [3r²/2 − r⁴/16]₀² = 2π(6 − 1) = 10π ≈ 31,42 m³. (b) Taban alanı 4π ⇒ ortalama derinlik 10π/(4π) = 2,5 m. (c) m = 1000 · 10π ≈ 31.416 kg ≈ 31,4 ton. Puanlama: (a) 5, (b) 3, (c) 2. {{neden: Derinlik fonksiyonunu disk üzerinde kutupsal integralle topla ¦ Dairesel tabanın alanını yarıçaptan belirle ¦ Toplam su hacmini taban alanına bölerek ortalama derinliği al ¦ Su kütlesini bulmak için hacmi yoğunlukla çarp}}
> Ortalama derinlik, derinliğin taban alanı üzerindeki ortalama değeridir.

? klasik
Yarıçapı a olan homojen yarım dairesel levhanın (x² + y² ≤ a², y ≥ 0) kütle merkezini ve x eksenine göre eylemsizlik momentini (I_x = ∬ y² ρ dA, ρ = 1) bulunuz.
= Alan πa²/2. ∬ y dA = ∫₀^π ∫₀^a r sin θ · r dr dθ = 2 · a³/3 = 2a³/3 ⇒ ȳ = (2a³/3)/(πa²/2) = 4a/(3π); x̄ = 0 (simetri). I_x = ∫₀^π ∫₀^a r² sin²θ · r dr dθ = (π/2)(a⁴/4) = πa⁴/8. Puanlama: kütle merkezi 6, eylemsizlik momenti 4. {{neden: Yarım daire alanını yazıp kutupsalda y moment integralini al ¦ y momentini alana bölerek ȳ koordinatını bul ¦  ¦ y kare çarpı alan elemanını kutupsalda entegre ederek eylemsizlik momentini al}}
> Eylemsizlik momenti, levhanın x ekseni etrafında döndürülmeye karşı direncini ölçer.

## kolay

? klasik
∫₀² ∫₀^{√(4−x²)} 1/(1 + x² + y²) dy dx integralinin bölgesini tarif ediniz, kutupsal koordinatlara çeviriniz ve hesaplayınız.
= Bölge: 0 ≤ x ≤ 2, 0 ≤ y ≤ √(4 − x²) ⇒ birinci bölgede yarıçapı 2 olan çeyrek daire: 0 ≤ r ≤ 2, 0 ≤ θ ≤ π/2. ∫₀^(π/2) ∫₀² r/(1 + r²) dr dθ = (π/2) · (1/2) ln(1 + r²)|₀² = (π/4) ln 5 ≈ 1,264. Puanlama: bölge 3, dönüşüm 3, hesap 4. {{neden: Kartezyen integral sınırlarından bölge eşitsizliklerini yaz ¦ Bölgeyi çeyrek daire olarak kutupsala çevirip logaritmik integrali al}}
> u = 1 + r² dönüşümü, r çarpanı sayesinde doğrudan uygulanır.

## orta

? klasik
r = 1 + cos θ kardioidiyle sınırlı homojen levhanın alanını ve kütle merkezinin x koordinatını bulunuz. (∫₀^(2π) (1 + cos θ)³ cos θ dθ = 15π/4 kullanabilirsiniz.)
= Alan: ∫₀^(2π) ∫₀^(1+cos θ) r dr dθ = (1/2)∫₀^(2π) (1 + cos θ)² dθ = 3π/2. ∬ x dA = ∫₀^(2π) ∫₀^(1+cos θ) r cos θ · r dr dθ = (1/3)∫₀^(2π) (1 + cos θ)³ cos θ dθ = (1/3)(15π/4) = 5π/4. x̄ = (5π/4)/(3π/2) = 5/6; simetriden ȳ = 0. Kütle merkezi (5/6, 0). Puanlama: alan 3, moment 4, kütle merkezi 3. {{neden: Kardioid sınırlarıyla önce alanı sonra x moment integralini al ¦ x momentini alana bölerek kütle merkezinin x koordinatını bul ¦ }}
> Kardioidin kütle merkezi, x ekseni üzerinde orijinden 5/6 uzaklıktadır.
