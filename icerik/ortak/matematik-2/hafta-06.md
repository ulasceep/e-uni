# 6. Hafta: Parametrik Denklemler ve Kutupsal Koordinatlar

## kolay

? coktan
x = 2 cos t, y = 3 sin t parametrik eğrisinin kartezyen denklemi nedir?
* x²/4 + y²/9 = 1
- x² + y² = 6
- x²/9 + y²/4 = 1
- 3x + 2y = 6
- x² − y² = 1
> cos²t + sin²t = 1. {{neden: Parametreyi yok etmek için temel trigonometrik özdeşliği kullan}}

? coktan
x = t², y = t³ − 3t eğrisinde dy/dx nedir?
- (3t² − 3)/t
* (3t² − 3)/(2t)
- 2t/(3t² − 3)
- 3t² − 3
- (t² − 1)/t
> (dy/dt)/(dx/dt).

? coktan
Kutupsal (2, π/3) noktasının kartezyen koordinatları nedir?
- (√3, 1)
- (2, π/3)
* (1, √3)
- (1, 2)
- (−1, √3)
> x = 2 cos 60°, y = 2 sin 60°. {{neden: Kutupsaldan kartezyene dönüşüm formüllerini uygula}}

? coktan
Kutupsal koordinatlarda r = f(θ) eğrisinin θ₁ ≤ θ ≤ θ₂ aralığında sınırladığı alanın formülü hangisidir?
- ∫ r dθ
- ∫ r² dθ
- (1/2) ∫ r dθ
* (1/2) ∫ r² dθ
- π ∫ r² dθ
> Küçük daire diliminin alanı (1/2)r² dθ.

? coktan
r = 4 sin θ kutupsal eğrisi hangisidir?
- (2, 0) merkezli 2 yarıçaplı çember
- Orijin merkezli 4 yarıçaplı çember
- Kardioid
- Doğru
* (0, 2) merkezli 2 yarıçaplı çember
> x² + y² = 4y. {{neden: İki tarafı r ile çarpıp kartezyen değişkenlere geç}}

? dy
Parametrik eğride dx/dt = 0 ve dy/dt ≠ 0 olan noktalarda teğet dikeydir.
= doğru
> Eğim tanımsızdır.

? klasik
Aşağıdaki parametrik eğrilerde parametreyi yok ederek kartezyen denklemi bulunuz ve eğriyi tanımlayınız: (a) x = 2 cos t, y = 3 sin t (0 ≤ t ≤ 2π) (b) x = 1 + t, y = t² (c) x = sec t, y = tan t (d) x = eᵗ, y = e⁻ᵗ.
= (a) (x/2)² + (y/3)² = 1: yarı eksenleri 2 ve 3 olan elips (saat yönünün tersine bir kez). (b) t = x − 1 ⇒ y = (x − 1)²: tepe noktası (1, 0) olan parabol. (c) sec²t − tan²t = 1 ⇒ x² − y² = 1: hiperbol. (d) xy = 1, x > 0 ⇒ hiperbolün birinci bölgedeki kolu. Puanlama: her şık 2,5. {{neden: İlk denklemden t parametresini çek ¦ Çekilen t ifadesini y denkleminde yerine koy ¦ Parametreyi yok etmek için sekant tanjant özdeşliğini yaz ¦ Özdeşlikte x ve y ifadelerini yerine koy ¦ Üstel fonksiyonları çarparak t parametresini yok et ¦ x pozitif olduğundan eğrinin bulunduğu bölgeyi belirt}}
> (d)'de x = eᵗ > 0 kısıtı eğrinin yalnızca bir kolunu verir.

? klasik
x = t², y = t³ − 3t eğrisi için dy/dx'i bulunuz. Yatay ve dikey teğetlerin olduğu noktaları belirleyiniz. t = 2'deki teğet doğrusunun denklemini yazınız.
= dx/dt = 2t, dy/dt = 3t² − 3 ⇒ dy/dx = (3t² − 3)/(2t). Yatay: 3t² − 3 = 0 ⇒ t = ±1 ⇒ (1, −2), (1, 2). Dikey: 2t = 0, dy/dt = −3 ≠ 0 ⇒ t = 0 ⇒ (0, 0). t = 2: nokta (4, 2), eğim 9/4 ⇒ y − 2 = (9/4)(x − 4) ⇒ y = (9/4)x − 7. Puanlama: türev 3, yatay 2, dikey 2, teğet 3. {{neden: x ve y'nin t'ye göre türevlerini al ¦ Parametrik türev kuralıyla eğimi yaz ¦ Yatay teğet için dy/dt ifadesini sıfıra eşitle ¦ Denklemden t değerlerini çöz ¦ Bulunan t değerlerini konum denkleminde yerine koy ¦ Dikey teğet için dx/dt sıfır, dy/dt sıfırdan farklı koşulunu yaz ¦ Denklemden t değerini çöz ¦ Bulunan t değerini konum denkleminde yerine koy ¦ Verilen t için nokta koordinatlarını ve eğimi bul ¦ Nokta ve eğimle teğet doğrusu denklemini kur ¦ Doğru denklemini y yalnız kalacak biçimde düzenle}}
> Aynı noktadan iki kez geçen eğrilerde her geçişte farklı teğet olabilir.

? klasik
x = t³, y = (3/2)t² eğrisinin 0 ≤ t ≤ 1 arasındaki yay uzunluğunu hesaplayınız.
= dx/dt = 3t², dy/dt = 3t ⇒ √(9t⁴ + 9t²) = 3t√(t² + 1) (t ≥ 0). L = ∫₀¹ 3t√(t² + 1) dt; u = t² + 1 ⇒ (3/2)∫₁² √u du = [u^(3/2)]₁² = 2√2 − 1 ≈ 1,828. Puanlama: türevler 2, integrant 3, integral 5. {{neden: x ve y'nin t'ye göre türevlerini al ¦ Yay uzunluğu integrantını ortak çarpan parantezine alıp sadeleştir ¦ Parametrik yay uzunluğu integralini kur ¦ Kök içindeki ifadeye u değişken dönüşümü uygula ¦ Yeni sınırlarla u integralini al}}
> Kökü sadeleştirmek için ortak çarpan (burada 9t²) dışarı alınır.

? klasik
Kutupsal ↔ kartezyen dönüşüm yapınız: (a) kartezyen (−1, 1) noktasını kutupsal biçimde (r > 0, 0 ≤ θ < 2π) yazınız. (b) r = 4 sin θ ve (c) r = 2/(1 − cos θ) eğrilerinin kartezyen denklemlerini bulup tanımlayınız. (d) x² + y² = 2x çemberinin kutupsal denklemini yazınız.
= (a) r = √2; nokta II. bölgede ⇒ θ = 3π/4 ⇒ (√2, 3π/4). (b) r² = 4r sin θ ⇒ x² + y² − 4y = 0 ⇒ x² + (y − 2)² = 4: merkez (0, 2), yarıçap 2. (c) r − r cos θ = 2 ⇒ √(x² + y²) = 2 + x ⇒ y² = 4x + 4: parabol (tepe (−1, 0)). (d) r² = 2r cos θ ⇒ r = 2 cos θ. Puanlama: her şık 2,5. {{neden: Uzaklığı Pisagor bağıntısıyla bul ve bölgeyi belirle ¦ İkinci bölgedeki açı değerini belirle ¦ Bulunan r ve θ değerleriyle kutupsal noktayı yaz ¦ Dönüşüm için denklemin iki tarafını r ile çarp ¦ Kutupsal ifadeleri kartezyen karşılıklarıyla değiştir ¦ y terimlerini tam kareye tamamlayıp çemberi tanı ¦ Paydadan kurtulmak için iki tarafı payda ile çarp ¦ Kutupsal terimleri kartezyen karşılıklarıyla değiştir ¦ İki tarafın karesini alıp denklemi düzenle ¦ İki tarafı kutupsal dönüşüm formülleriyle değiştir ¦ r sıfırdan farklı kabul edilerek iki tarafı sadeleştir}}
> tan θ = y/x her zaman iki açı verir; doğru çeyrek noktanın işaretlerinden seçilir.

? klasik
r = 1 + cos θ kardioidinin sınırladığı alanı hesaplayınız.
= A = (1/2)∫₀^(2π) (1 + cos θ)² dθ = (1/2)∫₀^(2π) (1 + 2cos θ + cos²θ) dθ. ∫ 1 = 2π, ∫ cos θ = 0, ∫ cos²θ = π ⇒ A = (1/2)(2π + 0 + π) = 3π/2. Puanlama: formül 2, açılım 3, integraller 4, sonuç 1. {{neden: Kutupsal alan integralini kur ve parantez karesini aç ¦ Periyodik aralıkta her terimin belirli integralini al ¦ İntegral değerlerini toplayıp alan katsayısıyla çarp}}
> cos²θ = (1 + cos 2θ)/2 özdeşliği kutupsal alanlarda sürekli kullanılır.

? klasik
x = R(t − sin t), y = R(1 − cos t) sikloidinin bir kemerinin (0 ≤ t ≤ 2π) altında kalan alanı hesaplayınız.
= A = ∫ y dx = ∫₀^(2π) R(1 − cos t) · R(1 − cos t) dt = R² ∫₀^(2π) (1 − 2cos t + cos²t) dt = R²(2π − 0 + π) = 3πR². Puanlama: formül 3, integrant 3, sonuç 4. {{neden: Parametrik alan formülünde y ve dx ifadelerini yazıp integre et}}
> Alan, tekerleğin alanının tam üç katıdır.

? klasik
Kutupsal bir eğride teğet eğiminin dy/dx = (r' sin θ + r cos θ)/(r' cos θ − r sin θ) olduğunu x = r cos θ, y = r sin θ ifadelerinden türetiniz. r = 1 + cos θ için θ = π/2'deki eğimi bulunuz.
= x = r(θ) cos θ ⇒ dx/dθ = r' cos θ − r sin θ; y = r sin θ ⇒ dy/dθ = r' sin θ + r cos θ; dy/dx = (dy/dθ)/(dx/dθ). θ = π/2: r = 1, r' = −sin θ = −1 ⇒ dy/dx = (−1 · 1 + 1 · 0)/(−1 · 0 − 1 · 1) = (−1)/(−1) = 1. Puanlama: türetme 5, değerler 2, eğim 3. {{neden:  ¦ Çarpım kuralıyla x'in θ'ya göre türevini al ¦  ¦ Çarpım kuralıyla y'nin θ'ya göre türevini al ¦ Zincir kuralıyla dy/dx eğimini oran olarak yaz ¦ Verilen açıda r ve r' değerlerini bul ¦ Bulunan değerleri eğim formülünde yerine koy}}
> Kutupsal eğri θ parametreli bir parametrik eğri gibi ele alınır.

## orta

? coktan
r = 1 + cos θ kardioidinin alanı nedir?
* 3π/2
- π
- 2π
- 3π
- π/2
> (1/2)(2π + π).

? coktan
Sikloidin bir kemerinin yay uzunluğu nedir?
- 2πR
* 8R
- 4R
- 3πR
- 6R
> ∫ 2R sin(t/2) dt = 8R. {{neden: Sadeleştirilmiş yay uzunluğu integrantını bir kemer boyunca integre et}}

? coktan
r = cos 2θ gül eğrisinin kaç yaprağı vardır?
- 2
- 3
* 4
- 6
- 8
> n çift ⇒ 2n yaprak.

? coktan
x = eᵗ cos t, y = eᵗ sin t eğrisinin 0 ≤ t ≤ π arasındaki yay uzunluğu nedir?
- e^π − 1
- 2(e^π − 1)
- √2 e^π
* √2(e^π − 1)
- π√2
> √((dx/dt)² + (dy/dt)²) = √2 eᵗ. {{neden: Türevlerin karelerini toplayıp trigonometrik özdeşlikle sadeleştir}}

? coktan
r = 3 sin θ ile r = 1 + sin θ eğrilerinin (kutup dışındaki) kesişim açıları hangileridir?
- π/3 ve 2π/3
- π/4 ve 3π/4
- 0 ve π
- π/2
* π/6 ve 5π/6
> 3 sin θ = 1 + sin θ ⇒ sin θ = 1/2. {{neden: Kesişim için iki eğrinin r ifadelerini eşitle ¦ Denklemden sin θ değerini yalnız bırak}}

? dy
r = θ, 0 ≤ θ ≤ 2π spiralinin sınırladığı alan 4π³/3'tür.
= doğru
> (1/2)∫ θ² dθ = (1/2)(8π³/3). {{neden: Kutupsal alan formülünde r yerine θ yazıp integre et}}

? klasik
x = t², y = t³ − 3t eğrisi için d²y/dx²'yi bulunuz. Eğrinin t > 0 ve t < 0 için bükeylik yönünü belirtiniz.
= dy/dx = (3t² − 3)/(2t) = (3/2)(t − 1/t). d/dt(dy/dx) = (3/2)(1 + 1/t²) = 3(t² + 1)/(2t²). d²y/dx² = [3(t² + 1)/(2t²)]/(2t) = 3(t² + 1)/(4t³). t > 0 ⇒ pozitif ⇒ yukarı bükey; t < 0 ⇒ negatif ⇒ aşağı bükey. Puanlama: türev 6, bükeylik 4. {{neden: İlk türevi bulup terim terim bölerek sadeleştir ¦ İlk türevin t'ye göre türevini al ¦ İkinci türev için sonucu dx/dt ifadesine böl ¦  ¦ İkinci türevin işaretini belirle ¦ Pozitif ikinci türevden bükeyliği belirleyip negatif t durumuna geç ¦ İkinci türevin işaretini belirle ¦ Negatif ikinci türevden bükeylik yönünü belirle}}
> d²y/dx² hesaplanırken (dy/dx)'in t'ye göre türevi tekrar dx/dt'ye bölünmelidir; yalnızca t'ye göre türev yanlıştır.

? klasik
Sikloidin x = R(t − sin t), y = R(1 − cos t) bir kemerinin (0 ≤ t ≤ 2π) yay uzunluğunu hesaplayınız. (1 − cos t = 2 sin²(t/2) özdeşliğini kullanınız.)
= dx/dt = R(1 − cos t), dy/dt = R sin t ⇒ (dx/dt)² + (dy/dt)² = R²(1 − 2cos t + cos²t + sin²t) = 2R²(1 − cos t) = 4R² sin²(t/2). √ = 2R|sin(t/2)| = 2R sin(t/2) (0 ≤ t ≤ 2π). L = ∫₀^(2π) 2R sin(t/2) dt = [−4R cos(t/2)]₀^(2π) = 4R + 4R = 8R. Puanlama: türevler 2, sadeleştirme 4, integral 4. {{neden: x ve y'nin t'ye göre türevlerini al ¦ Kareleri toplayıp trigonometrik özdeşlik ve yarım açı kuralıyla sadeleştir ¦ Karekökü al, aralıkta sinüs pozitif olduğundan mutlak değeri kaldır ¦ Yay uzunluğu integralini bir kemer boyunca al}}
> Sikloid, "en hızlı iniş eğrisi"dir (brakistokron problemi).

? klasik
r = 3 sin θ çemberinin içinde ve r = 1 + sin θ kardioidinin dışında kalan bölgenin alanını hesaplayınız.
= Kesişim: 3 sin θ = 1 + sin θ ⇒ sin θ = 1/2 ⇒ θ = π/6, 5π/6. Bu aralıkta çember dışarıdadır. A = (1/2)∫ (9 sin²θ − (1 + sin θ)²) dθ = (1/2)∫ (8 sin²θ − 2 sin θ − 1) dθ = (1/2)∫ (4 − 4 cos 2θ − 2 sin θ − 1) dθ = (1/2)[3θ − 2 sin 2θ + 2 cos θ] (π/6'dan 5π/6'ya). θ = 5π/6: 5π/2 + √3 − √3 = 5π/2; θ = π/6: π/2 − √3 + √3 = π/2. A = (1/2)(5π/2 − π/2) = π. Puanlama: kesişim 2, integral kurulumu 3, hesap 4, sonuç 1. {{neden: Kesişim için iki eğrinin r ifadelerini eşitle ¦ Denklemden sin θ değerini yalnız bırak ¦ Sinüs değerini sağlayan açıları belirle ¦ İki eğri arası kutupsal alan integralini yarım açı kullanarak al ¦ Üst sınırı ters türevde yerine koy ¦ Alt sınırı ters türevde yerine koy ¦ Sınır değerlerinin farkını alıp katsayıyla çarp}}
> Hangi eğrinin dışta olduğu, aralıktan bir açı seçilerek (θ = π/2'de 3 > 2) kontrol edilir.

? klasik
r = cos 2θ gül eğrisinin bir yaprağının alanını ve toplam alanını hesaplayınız.
= Bir yaprak: cos 2θ ≥ 0 olan −π/4 ≤ θ ≤ π/4. A₁ = (1/2)∫ cos²2θ dθ = (1/2)∫ (1 + cos 4θ)/2 dθ = (1/4)[θ + sin 4θ/4] (−π/4'ten π/4'e) = (1/4)(π/2) = π/8. Dört yaprak: π/2. Puanlama: aralık 3, integral 5, toplam 2. {{neden: Bir yaprak aralığını belirleyip yarım açı özdeşliğiyle alanı integre et}}
> (1/2)∫₀^(2π) cos²2θ dθ de π/2 verir, çünkü r negatif olduğunda da yapraklar bir kez çizilir.

? klasik
r = 2 cos θ çemberinin içinde ve r = 1 çemberinin dışında kalan bölgenin alanını hesaplayınız.
= Kesişim: 2 cos θ = 1 ⇒ θ = ±π/3. A = (1/2)∫ (4cos²θ − 1) dθ (−π/3'ten π/3'e) = (1/2)∫ (1 + 2 cos 2θ) dθ = (1/2)[θ + sin 2θ] = (1/2)[(π/3 + √3/2) − (−π/3 − √3/2)] = π/3 + √3/2 ≈ 1,913. Puanlama: kesişim 2, kurulum 3, hesap 5. {{neden: Kesişim için iki eğrinin r ifadelerini eşitle ¦ Denklemden kesişim açılarını belirle ¦ İki eğri arası kutupsal alanı yarım açı özdeşliğiyle integre et}}
> Simetri kullanılarak 0'dan π/3'e integralin iki katı da alınabilir.

? klasik
r = 1 + cos θ kardioidinin yay uzunluğunu hesaplayınız. (1 + cos θ = 2 cos²(θ/2) kullanınız.)
= r² + r'² = (1 + cos θ)² + sin²θ = 2 + 2 cos θ = 4 cos²(θ/2). L = ∫₀^(2π) 2|cos(θ/2)| dθ. Simetriyle L = 2∫₀^π 2 cos(θ/2) dθ = 4[2 sin(θ/2)]₀^π = 8. Puanlama: sadeleştirme 4, mutlak değer ve simetri 3, sonuç 3. {{neden: Yay uzunluğu kök içini yarım açı özdeşliğiyle sadeleştir ¦ Karekökü alarak yay uzunluğu integralini kur ¦ Simetri kullanarak mutlak değerden kurtul ve integrali al}}
> θ ∈ (π, 2π)'de cos(θ/2) < 0 olduğundan mutlak değer unutulursa sonuç 0 çıkar.

## zor

? coktan
x = t², y = t³ − 3t eğrisinin oluşturduğu ilmeğin (−√3 ≤ t ≤ √3) alanı nedir?
* 24√3/5
- 12√3/5
- 6√3
- 4√3
- 8
> |∫ y (dx/dt) dt| = |∫ (t³ − 3t)2t dt|. {{neden: Parametrik alan formülünde y ve dx/dt ifadelerini yerine koy}}

? coktan
r = 2 cos θ içinde ve r = 1 dışında kalan alan nedir?
- π/3
* π/3 + √3/2
- 2π/3
- π − √3
- √3
> (1/2)∫ (4cos²θ − 1) dθ, θ ∈ [−π/3, π/3].

? coktan
r = 1 + cos θ kardioidinin θ = π/3'teki teğeti için hangisi doğrudur?
- Dikeydir
- Eğimi 1'dir
* Yataydır
- Eğimi −1'dir
- Tanımsızdır
> dy/dθ = r' sin θ + r cos θ = 0. {{neden: Yatay teğet koşulunu kutupsal türev formülüyle kontrol et}}

? coktan
r = 2/(1 − cos θ) eğrisi hangisidir?
- Elips
- Hiperbol
- Çember
* Parabol
- Doğru
> Dışmerkezlik 1.

? coktan
Kutupsal koordinatlarda (−2, π/4) noktası hangi noktayla aynıdır?
- (2, π/4)
- (−2, 5π/4)
- (2, −π/4)
- (2, 3π/4)
* (2, 5π/4)
> (−r, θ) = (r, θ + π). {{neden: Negatif yarıçapı pozitif yapmak için açıya π ekle}}

? dy
r = sin θ ile r = cos θ eğrileri yalnızca θ = π/4'e karşılık gelen noktada kesişir.
= yanlış
> Kutup noktası (orijin) da ortaktır: r = sin θ'da θ = 0, r = cos θ'da θ = π/2.

? klasik
x = t², y = t³ − 3t eğrisinin kendini kestiği noktayı bulunuz; bu noktadaki iki teğet doğrusunun denklemlerini yazınız ve eğrinin oluşturduğu ilmeğin alanını hesaplayınız.
= Kesişim: t₁ ≠ t₂ için t₁² = t₂² ⇒ t₂ = −t₁; y eşitliği t³ − 3t = −(t³ − 3t) ⇒ t³ − 3t = 0 ⇒ t = ±√3 ⇒ nokta (3, 0). Eğimler: dy/dx = (3t² − 3)/(2t): t = √3 ⇒ 6/(2√3) = √3; t = −√3 ⇒ −√3. Teğetler: y = √3(x − 3) ve y = −√3(x − 3). Alan: ilmek −√3 ≤ t ≤ √3; A = |∫ y (dx/dt) dt| = |∫ (t³ − 3t)(2t) dt| = |∫ (2t⁴ − 6t²) dt| = |[2t⁵/5 − 2t³] (−√3'ten √3'e)| = |2(2 · 9√3/5 − 2 · 3√3)| = |2(18√3/5 − 6√3)| = 24√3/5 ≈ 8,31. Puanlama: kesişim 3, teğetler 3, alan 4. {{neden: Kendini kesme koşulu için farklı parametrelerde x koordinatlarını eşitle ¦ Farklı parametre koşulundan zıt işaretli ilişkiyi seç ¦ Aynı ilişkiyi y koordinatları eşitliğinde yerine koy ¦ Terimleri bir tarafa toplayıp düzenle ¦ Çarpanlara ayırarak sıfırdan farklı t değerlerini bul ¦ Bulunan t değerlerini konum denkleminde yerine koy ¦ Parametrik eğim formülünde pozitif t değerini seç ¦ Değeri yerine koyarak ilk teğet eğimini bul ¦ Negatif t değerini seç ¦ İkinci eğimi bulup iki teğet doğrusunun denklemini yaz ¦ Kesişim parametrelerinden ilmek aralığını belirle ¦ Parametrik alan formülünü ilmek aralığında integre et}}
> Kendini kesen eğrilerde aynı nokta farklı parametre değerlerine karşılık gelir.

? klasik
r = sin θ ve r = cos θ çemberlerinin ortak (kesişen) bölgesinin alanını hesaplayınız. Kesişim noktalarını (kutup dahil) belirtiniz.
= Kesişim: sin θ = cos θ ⇒ θ = π/4 ⇒ (√2/2, π/4); ayrıca kutup (orijin) her iki eğride de vardır (farklı θ'larda). Ortak bölge: 0 ≤ θ ≤ π/4'te r = sin θ sınırı, π/4 ≤ θ ≤ π/2'de r = cos θ sınırı. Simetriyle A = 2 · (1/2)∫₀^(π/4) sin²θ dθ = ∫₀^(π/4) (1 − cos 2θ)/2 dθ = [θ/2 − sin 2θ/4]₀^(π/4) = π/8 − 1/4 ≈ 0,1427. Puanlama: kesişimler 3, bölge analizi 3, hesap 4. {{neden: Kesişim için iki eğrinin r ifadelerini eşitle ¦ Denklemi sağlayan kesişim açısını bul ¦  ¦ Simetri kullanarak alanı yarım açı özdeşliğiyle integre et}}
> Kartezyen kontrol: iki çemberin (yarıçap 1/2) ortak mercek alanı π/8 − 1/4.

? klasik
r = θ spiralinin 0 ≤ θ ≤ 2π arasında sınırladığı alanı ve bu aralıktaki yay uzunluğunu veren integrali yazınız (yay uzunluğunu ∫ √(1 + θ²) dθ = (θ√(1 + θ²) + ln(θ + √(1 + θ²)))/2 kullanarak hesaplayınız).
= A = (1/2)∫₀^(2π) θ² dθ = (1/2)(8π³/3) = 4π³/3 ≈ 41,34. L = ∫₀^(2π) √(θ² + 1) dθ = [θ√(1 + θ²) + ln(θ + √(1 + θ²))]/2 (0'dan 2π'ye) = (2π√(1 + 4π²) + ln(2π + √(1 + 4π²)))/2 ≈ (6,2832 · 6,3623 + ln 12,6455)/2 ≈ (39,976 + 2,537)/2 ≈ 21,26. Puanlama: alan 4, integral kurulumu 3, hesap 3. {{neden: Kutupsal alan formülünü spiral için integre et ¦ Kutupsal yay uzunluğu integralini verilen formülle değerlendir}}
> Spiralin bir turu, yarıçapı 2π olan çemberin çevresinden (≈ 39,5) çok daha kısadır.

? klasik
Bir parçacığın konumu x = cos t, y = sin 2t (0 ≤ t ≤ 2π) ile verilmektedir. (a) Kartezyen denklemi bulunuz. (b) Yatay ve dikey teğetlerin olduğu noktaları bulunuz. (c) Eğrinin orijinden kaç kez geçtiğini ve orijindeki teğet eğimlerini belirtiniz.
= (a) y = 2 sin t cos t ⇒ y² = 4x²(1 − x²). (b) dx/dt = −sin t, dy/dt = 2 cos 2t. Yatay: cos 2t = 0 ⇒ t = π/4, 3π/4, 5π/4, 7π/4 ⇒ (±√2/2, ±1) noktaları (dört nokta). Dikey: sin t = 0 ⇒ t = 0, π ⇒ (1, 0) ve (−1, 0) (dy/dt = 2 ≠ 0). (c) x = 0 ⇔ cos t = 0 ⇔ t = π/2, 3π/2; iki geçişte de y = 0 ⇒ orijinden iki kez geçer. Eğim (2 cos 2t)/(−sin t): t = π/2 ⇒ (−2)/(−1) = 2; t = 3π/2 ⇒ (−2)/(1) = −2. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: y ifadesini iki kat açı özdeşliğiyle aç ¦ Kare alıp trigonometrik özdeşlikle t parametresini yok et ¦ x ve y'nin t'ye göre türevlerini al ¦ Yatay teğet için dy/dt ifadesini sıfıra eşitle ¦ Aralıkta kosinüsü sıfır yapan açıları bul ¦ Bulunan açıları konum denkleminde yerine koy ¦ Dikey teğet için dx/dt ifadesini sıfıra eşitle ¦ Aralıkta sinüsü sıfır yapan açıları bul ¦ Açıları konum denkleminde yerine koyup dy/dt sıfırdan farklı kontrolü yap ¦ Orijin için x sıfır koşulundan t değerlerini bul ¦ Bulunan t değerlerinde y koordinatını kontrol et ¦ Her iki t değerinde orijinden geçildiğini sonuçlandır ¦ Parametrik eğim formülünde ilk t değerini seç ¦ Değeri yerine koyarak ilk eğimi bul ¦ İkinci t değerini seç ¦ Değeri yerine koyarak ikinci eğimi bul}}
> Bu eğri bir Lissajous eğrisidir (sekiz biçimli).

? klasik
x = a cos³t, y = a sin³t (0 ≤ t ≤ 2π) astroidinin toplam yay uzunluğunu ve sınırladığı alanı hesaplayınız. (∫₀^(π/2) sin⁴t cos²t dt = π/32 kullanınız.)
= dx/dt = −3a cos²t sin t, dy/dt = 3a sin²t cos t ⇒ √(9a² cos⁴t sin²t + 9a² sin⁴t cos²t) = 3a|sin t cos t|. Simetri (4 çeyrek): L = 4∫₀^(π/2) 3a sin t cos t dt = 12a · (1/2) = 6a. Alan: A = 4∫₀^(π/2) y |dx/dt| dt = 4∫₀^(π/2) a sin³t · 3a cos²t sin t dt = 12a² ∫₀^(π/2) sin⁴t cos²t dt = 12a² · π/32 = 3πa²/8. Puanlama: türevler 2, yay uzunluğu 4, alan 4. {{neden: Zincir kuralıyla x ve y'nin t'ye göre türevlerini al ¦ Kareleri toplayıp temel trigonometrik özdeşlikle sadeleştir ¦ Dörtlü simetriyle birinci çeyrek yay uzunluğunu integre et ¦ Simetri ve verilen integral bilgisiyle parametrik alanı bul}}
> Astroid, yarıçapı a/4 olan bir çemberin yarıçapı a olan bir çemberin içinde yuvarlanmasıyla oluşur.

? klasik
Kutupsal koordinatlardaki konik denklemi r = ed/(1 − e cos θ) için e = 1/2, d = 6 alınırsa elde edilen eğriyi kartezyen koordinatlara çevirerek tanımlayınız; merkezini ve yarı eksenlerini bulunuz. Bu formülün gezegen yörüngelerindeki anlamını belirtiniz.
= r = 3/(1 − (1/2)cos θ) ⇒ r − (1/2)r cos θ = 3 ⇒ r = 3 + x/2 ⇒ x² + y² = 9 + 3x + x²/4 ⇒ (3/4)x² − 3x + y² = 9 ⇒ (3/4)(x² − 4x + 4) + y² = 12 ⇒ (x − 2)²/16 + y²/12 = 1. Elips: merkez (2, 0), a = 4, b = 2√3. Odak uzaklığı c = √(16 − 12) = 2 ⇒ odaklar (0, 0) ve (4, 0); kutup bir odaktadır, dışmerkezlik c/a = 1/2 = e ✓. Kepler yasasına göre gezegenler Güneş bir odakta olmak üzere elips yörüngelerde dolanır; bu kutupsal denklem Güneş merkezli yörüngeyi verir. Puanlama: dönüşüm 5, elips parametreleri 3, yorum 2. {{neden: Verilen e ve d değerlerini konik denkleminde yerine koy ¦ Paydadan kurtulmak için iki tarafı payda ile çarp ¦ r cos θ yerine x yazıp r'yi yalnız bırak ¦ İki tarafın karesini alıp r² yerine kartezyen karşılığını yaz ¦ Tüm değişken terimleri sol tarafa toplayıp düzenle ¦ x terimlerini tam kareye tamamla ¦ İki tarafı sabit terime bölerek standart elips biçimine getir ¦ Standart denklemden elipsin merkez ve yarı eksenlerini oku ¦ Elipsin odak uzaklığı formülünü uygula ¦ Merkezden odakları bulup dışmerkezliği kontrol et}}
> e < 1 elips, e = 1 parabol, e > 1 hiperbol.

? klasik
Bir kamın profili r = 2 + cos θ (cm) kutupsal eğrisiyle verilmektedir. (a) Profilin sınırladığı alanı hesaplayınız. (b) Kamın merkezden en uzak ve en yakın noktalarını bulunuz. (c) θ = π/2'deki teğet eğimini hesaplayınız.
= (a) A = (1/2)∫₀^(2π) (2 + cos θ)² dθ = (1/2)∫ (4 + 4 cos θ + cos²θ) dθ = (1/2)(8π + 0 + π) = 9π/2 ≈ 14,14 cm². (b) r en büyük θ = 0'da 3 cm (nokta (3, 0)), en küçük θ = π'de 1 cm (nokta (−1, 0)). (c) r = 2, r' = −sin θ = −1: dy/dx = (r' sin θ + r cos θ)/(r' cos θ − r sin θ) = (−1 + 0)/(0 − 2) = 1/2. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Kutupsal alan integralini kur, kareyi aç ve terim terim integre et ¦ Verilen açıda r ve r' değerlerini kutupsal eğim formülüne koy}}
> Kamlar dönme hareketini doğrusal harekete çeviren makine elemanlarıdır; profilleri genellikle kutupsal denklemlerle tasarlanır.
