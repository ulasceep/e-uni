# 6. Hafta: Rijit Cisim Hareketindeki Akışkanlar

## kolay

? coktan
Açık bir tank yatay yolda a_x = 4,905 m/s² ile hızlanıyor (g = 9,81 m/s²). Serbest yüzeyin yatayla yaptığı açı yaklaşık kaç derecedir?
- 45,0
* 26,6
- 30,0
- 63,4
- 11,5
> tan θ = a_x/g = 0,5 ⇒ θ ≈ 26,6°. {{neden: Yatay ivmeli kapta serbest yüzey eğimi bağıntısını uygula ¦ Arktanjant alarak yüzey açısı θ değerini elde et}}

? coktan
Serbest düşen kapalı bir kaptaki sıvıda basınç dağılımı nasıldır?
- Derinlikle doğrusal artar
- Derinlikle azalır
* Her yerde aynıdır
- Merkezden kenara artar
- Sonsuz olur
> a_z = −g ⇒ ∂P/∂z = −ρ(g + a_z) = 0. {{neden: Serbest düşmede düşey ivmeyi yerçekimi ivmesinin tersi al ¦ Düşey basınç gradyeni denkleminde a_z yerine koyunca gradyen sıfırlanır}}

? coktan
Düşey ekseni etrafında sabit hızla dönen silindirik bir kaptaki sıvının serbest yüzeyi hangi şekli alır?
- Eğik düzlem
- Yatay düzlem
* Dönel paraboloit
- Küre
- Koni
> z_s = z_s0 + ω²r²/(2g). {{neden: Sabit açısal hızla dönen sıvının parabolik serbest yüzey denklemini yaz}}

? coktan
60 dev/dk kaç rad/s'dir?
- 1
- 60
* 6,28
- 3,14
- 377
> ω = 2πn/60 = 2π rad/s. {{neden: Dakikadaki devri saniyedeki radyana çeviren dönüşüm bağıntısını uygula}}

? coktan
Yukarı doğru 3 m/s² ile ivmelenen bir asansördeki kovada 0,5 m derinlikteki gösterge basıncı kaç Pa'dır (ρ = 1000 kg/m³)?
- 4905
- 3405
* 6405
- 1500
- 12 810
> P = ρ(g + a_z)h = 1000·12,81·0,5. {{neden: Yukarı ivmelenen kapta etkin yerçekimi ivmesiyle hidrostatik basınç bağıntısını yaz}}

? dy
Rijit cisim hareketinde akışkan katmanları birbirine göre kaymadığı için kayma gerilmesi yoktur.
= doğru
> Bu nedenle viskozite problemde rol oynamaz.

? dy
Öne doğru hızlanan açık bir tankta su tankın ön duvarında yükselir.
= yanlış
> Su ivmenin tersi yönde, yani arka duvarda yükselir.

? dy
Dönen silindirik kapta (taşma ve tabanın açılması yoksa) merkezdeki alçalma, kenardaki yükselmeye eşittir.
= doğru
> Her ikisi de ω²R²/(4g)'dir; paraboloit hacmi çevreleyen silindirin yarısıdır.

? klasik
Açık bir tank yatay yolda 2 m/s² ile hızlanıyor. Serbest yüzeyin eğimini ve yatayla yaptığı açıyı bulunuz (g = 9,81 m/s²).
= dz/dx = −a_x/g ⇒ tan θ = 2/9,81 ≈ 0,204 ⇒ θ ≈ 11,5°. Yüzey arkaya doğru yükselir. Puanlama: bağıntı 2, açı 3, yön 1. {{neden: Yatay ivmeli rijit akışkanda serbest yüzey eğim bağıntısını yaz ¦ Eğimin büyüklüğünü verilen ivme ve g ile yaz ¦ Arktanjant alarak yatayla yapılan açıyı elde et}}
> a_z = 0 alınmıştır.

? klasik
Aşağı doğru 4 m/s² ile ivmelenen bir asansördeki tankta 2 m derinlikteki gösterge basıncını bulunuz; durgun hâl ile karşılaştırınız (ρ = 1000 kg/m³).
= a_z = −4 m/s² ⇒ P = ρ(g + a_z)h = 1000·5,81·2 = 11 620 Pa. Durgunken 1000·9,81·2 = 19 620 Pa. Basınç yaklaşık %41 azalır. Puanlama: işaret 2, hesap 2, karşılaştırma 2. {{neden: Aşağı yönlü ivmeyi düşey eksende negatif işaretli al ¦ Düşey ivmeli hidrostatik basınç formülünde değerleri yerine koy ¦ Karşılaştırma için ivmesiz hidrostatik basıncı yaz}}
> Etkin yerçekimi g + a_z'dir.

? klasik
Rijit cisim hareketindeki bir akışkanın neden statik araçlarla incelenebildiğini açıklayınız ve genel denklemi yazınız.
= Akışkan kabıyla birlikte katı gibi hareket eder; parçacıklar arasında göreli hareket olmadığından şekil değiştirme hızı ve kayma gerilmesi sıfırdır. Elemana yalnızca basınç ve ağırlık etkir. Newton'un ikinci yasası: −∇P + ρg⃗ = ρa⃗; bileşenler ∂P/∂x = −ρa_x, ∂P/∂y = −ρa_y, ∂P/∂z = −ρ(g + a_z). Puanlama: açıklama 3, denklem 3. {{neden:  ¦ Vektör denklemini kartezyen eksen bileşenlerine ayır}}
> a = 0 iken hidrostatik denklem elde edilir.

? klasik
Yarıçapı 10 cm olan silindirik bir kap 10 rad/s ile dönüyor. Serbest yüzeyin merkez ile kenar arasındaki yükseklik farkını bulunuz.
= Δz = ω²R²/(2g) = 100·0,01/(2·9,81) ≈ 0,051 m ≈ 5,1 cm. Puanlama: bağıntı 3, sonuç 3. {{neden: Dönen silindirde merkez ile kenar arasındaki parabolik yükseklik farkını yaz}}
> Δz yarıçapın karesiyle artar.

? klasik
Serbest düşen bir su şişesinin tabanında küçük bir delik varsa düşüş sırasında su akar mı? Gerekçelendiriniz.
= Akmaz (ya da akış durur). Serbest düşmede a_z = −g olduğundan ∂P/∂z = 0; şişedeki su içinde basınç her yerde yüzeydeki basınca, yani atmosfer basıncına eşittir. Delikte iç ve dış basınç eşit olduğundan suyu dışarı iten bir basınç farkı kalmaz. Puanlama: sonuç 2, gerekçe 4.
> Etkin yerçekimi sıfırdır.

? klasik
Yarıçapı 15 cm olan bir silindir 90 dev/dk ile döndürülüyor. Açısal hızı rad/s cinsinden ve serbest yüzeyin merkez–kenar yükseklik farkını bulunuz.
= ω = 2π·90/60 ≈ 9,425 rad/s. Δz = ω²R²/(2g) = 88,83·0,0225/19,62 ≈ 0,102 m. Puanlama: ω 2, Δz 4. {{neden: Devir hızını radyan bölü saniye cinsine çevir ¦ Dönen kapta merkez-kenar yükseklik farkı bağıntısını uygula}}
> ω mutlaka rad/s olmalıdır.

? klasik
Bir tanker kamyon fren yaptığında içindeki sıvının davranışını açıklayınız ve tankların neden bölmeli yapıldığını belirtiniz.
= Frenlemede ivme geriye doğrudur (a_x < 0); sıvı yüzeyi eğilir ve sıvı öne doğru yığılır, ön duvardaki basınç ve kuvvet artar. Yükselme (L/2)·|a_x|/g ile orantılıdır. Bölmeler her bölmenin boyunu kısaltarak yükselmeyi ve çalkalanmayı azaltır, aracın yük dengesini korur. Puanlama: yön 2, açıklama 2, bölmeler 2.
> Kısa bölmede aynı eğim daha az yükselme verir.

## orta

? coktan
Boyu 4 m, yüksekliği 1,6 m olan açık bir tankta su yüksekliği 1,2 m'dir. Su taşmadan tankın yatayda en fazla kaç m/s² ile hızlanabileceğini bulunuz.
- 0,98
* 1,96
- 3,92
- 2,45
- 4,91
> Arka uçta yükselme 0,4 m = (L/2)tan θ ⇒ tan θ = 0,2 ⇒ a_x = 1,962 m/s². {{neden: Serbest yüzey orta noktadan dönerek arka kenara kadar yükselir ¦ Eşitlikten eğim değeri tan θ ifadesini çek ¦ Eğimi g ile çarparak en büyük yatay ivmeyi yaz}}

? coktan
Yarıçapı 25 cm olan silindirde su 30 cm yüksekliğindedir. Su yüzeyinin merkezde tabana değmesi için gereken açısal hız yaklaşık kaç rad/s'dir (kenarda taşma yok)?
- 6,86
- 9,70
* 13,7
- 19,4
- 27,4
> ω = √(4gh₀)/R = √(4·9,81·0,3)/0,25 ≈ 13,7 rad/s. {{neden: Merkezdeki alçalmayı başlangıç yüksekliği h₀ değerine eşitleyip ω hızını çek}}

? coktan
Bir kap 20° eğimli rampada rampa boyunca yukarı doğru 3 m/s² ile ivmeleniyor. Serbest yüzeyin yatayla açısı yaklaşık kaç derecedir?
- 16,1
* 14,6
- 17,0
- 20,0
- 10,8
> a_x ≈ 2,819, a_z ≈ 1,026 ⇒ tan θ = 2,819/10,836 ≈ 0,260. {{neden: Rampa ivmesini kosinüs ve sinüsle yatay ve düşey bileşenlerine ayır ¦ İki eksenli ivmede serbest yüzey eğimi bağıntısını uygula}}

? coktan
Yarıçapı 30 cm olan silindirik bir kap 10 rad/s ile dönüyor. Taban basıncının merkez ile kenar arasındaki farkı kaç Pa'dır (ρ = 1000 kg/m³)?
- 900
- 3000
* 4500
- 9000
- 450
> ΔP = ρω²R²/2 = 1000·100·0,09/2. {{neden: Sabit yükseklikte dönen sıvının radyal basınç farkı bağıntısını uygula}}

? coktan
Kolları arasındaki yatay uzaklık 20 cm olan, sıvıyla dolu bir U-tüp ivmeölçer olarak kullanılıyor. Kollar arasında 5 cm seviye farkı okunduğunda yatay ivme kaç m/s²'dir?
- 0,49
- 1,23
* 2,45
- 4,91
- 9,81
> Δh/L = a_x/g ⇒ a_x = 9,81·0,05/0,2. {{neden: İki kolun serbest yüzey eğimini yatay ivme oranına eşitle ¦ Eşitlikten yatay ivme a_x değerini çek}}

? dy
Yukarı doğru ivmelenen bir kapta serbest yüzey eğimi tan θ = a_x/(g + a_z) olduğundan, aynı yatay ivme için düşey ivme yüzeyin eğimini azaltır.
= doğru
> Payda büyür, eğim küçülür.

? dy
Dönen bir kapta basınç merkezden kenara doğru azalır.
= yanlış
> ∂P/∂r = ρrω² > 0; basınç dışa doğru artar.

? dy
Doğrusal ivmeli harekette sabit basınç yüzeyleri birbirine paralel düzlemlerdir.
= doğru
> Hepsi dz/dx = −a_x/(g + a_z) eğimindedir.

? klasik
Boyu 4 m, yüksekliği 1,6 m olan açık bir tankta 1,2 m su vardır ve tank 1,5 m/s² ile hızlanıyor. Ön ve arka uçtaki su yüksekliklerini ve taban gösterge basınçlarını bulunuz; taşma olup olmadığını belirtiniz.
= tan θ = 1,5/9,81 ≈ 0,153. Yükselme (L/2)tan θ = 2·0,153 ≈ 0,306 m. Arka: 1,506 m (< 1,6, taşmaz); ön: 0,894 m. Taban basınçları: arka 9810·1,506 ≈ 14,77 kPa, ön 9810·0,894 ≈ 8,77 kPa. Puanlama: eğim 1, yükseklikler 2, basınçlar 2, taşma 1.
> Hacim korunumu nedeniyle yüzey tankın ortasından geçen eksen etrafında döner.

? klasik
Yarıçapı 15 cm olan silindirde su 25 cm yüksekliğindedir ve kap 150 dev/dk ile döndürülüyor. Merkezdeki ve kenardaki su yüksekliklerini bulunuz.
= ω = 2π·150/60 ≈ 15,71 rad/s. Δz = ω²R²/(2g) = 246,7·0,0225/19,62 ≈ 0,283 m. Merkez: 0,25 − 0,1415 ≈ 0,109 m; kenar: 0,25 + 0,1415 ≈ 0,391 m. Puanlama: ω 1, Δz 2, yükseklikler 3. {{neden: Devir hızını açısal hıza çevir ¦ Toplam fark Δz değerini yazıp merkez için yarısını başlangıç seviyesinden çıkar ¦ Hacim korunumu gereği başlangıç yüksekliğine Δz yarısını ekle}}
> Merkez yüksekliği pozitif olduğundan taban açığa çıkmaz.

? klasik
Bir kap 20° eğimli bir rampada rampa boyunca yukarı doğru 3 m/s² ile ivmeleniyor. İvme bileşenlerini, serbest yüzeyin yatayla açısını ve kap içinde 0,4 m düşey derinlikteki noktanın gösterge basıncını bulunuz.
= a_x = 3 cos 20° ≈ 2,819 m/s², a_z = 3 sin 20° ≈ 1,026 m/s². tan θ = 2,819/(9,81 + 1,026) ≈ 0,260 ⇒ θ ≈ 14,6°. Serbest yüzeyden düşey 0,4 m aşağıdaki noktada P = ρ(g + a_z)h = 1000·10,836·0,4 ≈ 4334 Pa. Puanlama: bileşenler 2, açı 2, basınç 2. {{neden: İvme vektörünü yatay ve düşey bileşenlerine ayır ¦ Eğik ivmeli kapta serbest yüzey eğimi bağıntısını uygula ¦ Arktanjant alarak serbest yüzey açısını elde et ¦ Düşey ivme katkısıyla etkin yerçekimini kullanarak basıncı yaz}}
> Aynı düşey hat üzerinde x sabit olduğundan yalnızca z terimi kalır.

? klasik
Kolları arasındaki yatay uzaklık L olan ve sıvıyla dolu bir U-tüpün yatay ivmeölçer olarak kullanılabileceğini gösteriniz. L = 20 cm iken 5 cm seviye farkı hangi ivmeye karşılık gelir?
= İki koldaki serbest yüzeyler aynı sabit basınç yüzeyi (atmosfer) üzerindedir ve bu yüzey tan θ = a_x/g eğimindedir. Kollar arası seviye farkı Δh = L tan θ = L a_x/g ⇒ a_x = gΔh/L = 9,81·0,05/0,2 ≈ 2,45 m/s². Puanlama: açıklama 3, sonuç 3. {{neden:  ¦ Eşitlikten a_x ivmesini çekip verilenleri yerine koy}}
> Arka kolda sıvı yükselir.

? klasik
Yarıçapı 25 cm olan silindirik bir kapta su 30 cm yüksekliğindedir. Su yüzeyinin merkezde tabana değdiği açısal hızı rad/s ve dev/dk cinsinden bulunuz; kabın taşmaması için en az ne kadar yüksek olması gerektiğini belirtiniz.
= Merkezde alçalma ω²R²/(4g) = h₀ ⇒ ω = √(4gh₀)/R = √(4·9,81·0,3)/0,25 ≈ 13,72 rad/s ≈ 131 dev/dk. Kenarda yükselme de h₀ kadardır ⇒ kenarda su 0,6 m; kap en az 0,6 m olmalıdır. Puanlama: ω 3, dönüşüm 1, kap yüksekliği 2. {{neden: Tabana değme sınırında merkezdeki alçalmayı başlangıç yüksekliğine eşitle ¦ Denklemden ω hızını çek ve devir cinsine çevir ¦ Hacim korunumu gereği kenardaki yükselme merkezdeki alçalmaya eşittir ¦ Başlangıç yüksekliğine kenardaki yükselmeyi ekle}}
> Paraboloidin hacmi çevreleyen silindirin yarısıdır.

? klasik
Taban alanı 0,5 m² olan bir tankta 1,2 m su vardır ve tank yukarı doğru 2,5 m/s² ile ivmelenen bir asansördedir. Taban basıncını ve tabana etkiyen su kuvvetini bulunuz; kuvveti suyun kütlesi ile ilişkilendiriniz.
= P = ρ(g + a_z)h = 1000·12,31·1,2 = 14 772 Pa; F = PA = 7386 N. Suyun kütlesi m = 1000·0,6 = 600 kg; m(g + a) = 600·12,31 = 7386 N ile aynıdır. Puanlama: basınç 2, kuvvet 2, ilişki 2. {{neden: Yukarı ivmeli hidrostatik basınç bağıntısını uygula ¦ Taban basıncını alanla çarp ve su hacminden kütleyi yaz ¦ Newton yasasıyla taban kuvvetinin kütleye bağlı ifadesini doğrula}}
> Taban, suyu hem taşır hem hızlandırır.

? klasik
Doğrusal ivmeli bir kapta serbest yüzey eğiminin dz/dx = −a_x/(g + a_z) olduğunu türetiniz.
= dP = (∂P/∂x)dx + (∂P/∂z)dz = −ρa_x dx − ρ(g + a_z)dz. Serbest yüzeyde P sabit ⇒ dP = 0 ⇒ ρa_x dx = −ρ(g + a_z)dz ⇒ dz/dx = −a_x/(g + a_z). Puanlama: tam diferansiyel 3, dP = 0 ve sonuç 3. {{neden: Basıncın tam diferansiyelinde eksen gradyenlerini yerine koy ¦  ¦ Sabit basınçlı yüzey boyunca basınç diferansiyeli sıfırdır ¦ Sıfıra eşitlenen diferansiyel denklemde terimleri karşılıklı ayır ¦ Yoğunlukları sadeleştirip dz/dx eğimini çek}}
> Sonuç tüm sabit basınç yüzeyleri için geçerlidir.

## zor

? coktan
Yarıçapı 30 cm olan, su ile tamamen dolu ve kapağının merkezindeki küçük delikle atmosfere açık bir silindir 20 rad/s ile dönüyor. Kapağa etkiyen yukarı yönlü net su kuvveti yaklaşık kaç N'dur?
- 1272
* 2545
- 5089
- 636
- 10 179
> F = πρω²R⁴/4 = π·1000·400·0,0081/4 ≈ 2545 N. {{neden: Dönen kapakta radyal basınç dağılımının integralinden gelen kuvvet formülünü uygula}}

? coktan
Boyu 2 m, yüksekliği 1 m olan açık bir tankta 0,8 m su vardır. Tank 6 m/s² ile hızlandırılırsa birim genişlik başına ne kadar su (m³/m) taşar?
- 0,18
- 0,40
* 0,78
- 0,82
- 1,60
> tan θ ≈ 0,612; yüzey arka üst köşeden geçer ve tabanı 1/0,612 ≈ 1,635 m'de keser; kalan alan 0,5·1·1,635 ≈ 0,818 ⇒ taşan 1,6 − 0,818 ≈ 0,78. {{neden: Kalan su kesitini dik üçgen alanı olarak yaz ¦ Başlangıç su alanından kalan alanı çıkar}}

? coktan
Yarıçapı 20 cm, yüksekliği 50 cm olan silindirde su 30 cm yüksekliğindedir. Taşmanın başladığı açısal hız yaklaşık kaç rad/s'dir?
- 9,90
* 14,0
- 19,8
- 7,00
- 22,1
> Kenarda yükselme 0,2 m = ω²R²/(4g) ⇒ ω = √(0,8·9,81)/0,2 ≈ 14,0 rad/s. {{neden: Taşma sınırında kenar yükselmesini boş yükseklik payına eşitle ¦ Eşitlikten açısal hız ω değerini çek}}

? coktan
Bir U-tüpün bir kolu dönme ekseni üzerinde, diğeri eksenden 30 cm uzaktadır ve tüp 8 rad/s ile dönüyor. Kollar arasındaki sıvı seviyesi farkı yaklaşık kaç cm'dir?
- 14,7
* 29,4
- 58,7
- 7,3
- 44,0
> Δz = ω²(r₂² − r₁²)/(2g) = 64·0,09/19,62 ≈ 0,294 m. {{neden: Dönen paraboloit denkleminden iki yarıçap arasındaki yükseklik farkını yaz}}

? coktan
Genişliği 1 m olan bir tankta su 1 m yüksekliğindedir ve tank (boyu 3 m) 3 m/s² ile hızlanıyor. Arka ve ön duvardaki su kuvvetlerinin farkı kaç N'dur?
- 3000
- 4500
* 9000
- 10 437
- 1437
> Arka 10 437 N, ön 1437 N; fark 9000 N = suyun kütlesi (3000 kg) × ivme.

? dy
Dönen bir kapta r = R/√2 yarıçapındaki noktada serbest yüzey başlangıç seviyesinde kalır.
= doğru
> z_s = h₀ − (ω²/4g)(R² − 2r²) ⇒ r² = R²/2'de z_s = h₀. {{neden: Hacim korunumlu dönen serbest yüzey denklemini yaz ¦ Parantez içini sıfırlayan yarıçapta yüzey yüksekliği değişmez}}

? dy
Kapalı ve tamamen dolu bir kap döndürülürse serbest yüzey oluşmadığı için basınç dağılımı durgun hâlden farklı olmaz.
= yanlış
> Basınç yine P = P₀ + ρω²r²/2 − ρgz'ye uyar; yalnızca serbest yüzey yoktur.

? dy
Hızlanan bir tankın arka ve ön duvarlarına etkiyen su kuvvetleri arasındaki fark, sudaki kütle ile ivmenin çarpımına eşittir (taban sürtünmesiz kabul).
= doğru
> Yatayda suya etkiyen net kuvvet yalnızca duvar kuvvetlerinin farkıdır.

? klasik
Boyu 2 m, yüksekliği 1 m olan açık bir tankta 0,8 m su vardır. Tank yatayda 6 m/s² ile hızlandırılıyor. Taşmanın olup olmadığını belirleyiniz; taşıyorsa birim genişlik başına taşan su hacmini bulunuz.
= tan θ = 6/9,81 ≈ 0,612. Taşmasız durumda arkada yükselme (L/2)tan θ ≈ 0,612 m > 1 − 0,8 = 0,2 m ⇒ taşar. Taşma sonrası yüzey arka üst köşeden geçer; ön tarafa doğru 1 m düşüş için yatay mesafe 1/0,612 ≈ 1,635 m < 2 m ⇒ ön taban açığa çıkar. Kalan su: üçgen alanı 0,5·1·1,635 ≈ 0,818 m²/m. Başlangıç 2·0,8 = 1,6 m²/m ⇒ taşan ≈ 0,78 m³/m. Puanlama: taşma kontrolü 2, geometri 2, hacim 2. {{neden: Yatay ivmeli kapta serbest yüzey eğimini yaz ¦ Orta noktadan arka kenara yükselmeyi boş payla karşılaştır ¦ Gereken yükselme boş payı aştığından su taşar ¦ Yatay mesafe tank boyundan küçük kaldığı için ön taban açılır ¦  ¦ Başlangıçtaki su kesit alanını boy ve derinlikten yaz ¦ Başlangıç alanından kalan üçgen alanını çıkar}}
> Taşma sonrası hacim korunumu geçersizdir; yüzey kap kenarından geçer.

? klasik
Yarıçapı R olan, tamamen dolu ve kapak merkezindeki küçük delikle atmosfere açık bir silindir ω ile dönüyor. Kapağa etkiyen net kuvvetin F = πρω²R⁴/4 olduğunu gösteriniz; R = 0,3 m, ω = 20 rad/s için hesaplayınız.
= Kapakta (z sabit) P − P_atm = ρω²r²/2 (merkezde atmosferik). F = ∫₀ᴿ (ρω²r²/2)·2πr dr = πρω² R⁴/4. Sayısal: π·1000·400·0,0081/4 ≈ 2545 N. Puanlama: basınç dağılımı 2, integral 2, sonuç 2. {{neden:  ¦ Gösterge basıncının dairesel şerit alanı üzerinden integralini al ¦ Verilen değerleri türetilen kuvvet ifadesine yerleştir}}
> Kuvvet R⁴ ile arttığından büyük kapaklarda bağlantılar önemlidir.

? klasik
Yarıçapı 20 cm, yüksekliği 50 cm olan bir silindirde su 30 cm yüksekliğindedir. Taşmanın başlayacağı açısal hızı ve bu anda merkezdeki su yüksekliğini bulunuz.
= Kenarda yükselme ω²R²/(4g) = 0,5 − 0,3 = 0,2 m ⇒ ω = √(4·9,81·0,2)/0,2 ≈ 14,0 rad/s (≈ 134 dev/dk). Merkezde: 0,3 − 0,2 = 0,1 m (> 0, taban açığa çıkmaz). Puanlama: koşul 2, ω 2, merkez 2. {{neden: Taşma anında kenar yükselmesini kap üst boşluğuna eşitle ¦ Denklemden ω değerini çekip devir cinsine dönüştür ¦ Hacim korunumuyla merkezdeki alçalmayı başlangıç yüksekliğinden çıkar}}
> Taban açılmadığından hacim korunumu formülü geçerlidir.

? klasik
Bir U-tüpün bir kolu düşey dönme ekseni üzerinde, diğer kolu eksenden 30 cm uzaktadır; tüp su ile kısmen doludur ve 8 rad/s ile döndürülüyor. Kollardaki seviye farkını türetiniz ve hesaplayınız. Hangi kolda seviye daha yüksektir?
= Her iki koldaki serbest yüzey atmosfer basıncındadır ve aynı paraboloit üzerindedir: z = z₀ + ω²r²/(2g). Δz = ω²(r₂² − r₁²)/(2g) = 64·(0,09 − 0)/19,62 ≈ 0,294 m. Dıştaki kolda (r = 0,3 m) seviye daha yüksektir. Puanlama: türetme 3, hesap 2, yorum 1. {{neden: İki kolun yarıçaplarını paraboloit yükseklik farkı bağıntısına yerleştir}}
> Bu düzenek açısal hız ölçer olarak kullanılabilir.

? klasik
Boyu 6 m, yüksekliği 2 m olan açık bir tankta 1,5 m su vardır. Kamyon 90 km/h hızdan 8 s'de düzgün yavaşlayarak duruyor. Su taşar mı? Taşmaması için tank yüksekliği en az ne olmalıdır?
= a = (25 − 0)/8 = 3,125 m/s² (geriye doğru). tan θ = 3,125/9,81 ≈ 0,319. Ön uçta yükselme (L/2)tan θ = 3·0,319 ≈ 0,956 m > 0,5 m ⇒ su taşar. Gerekli yükseklik ≥ 1,5 + 0,956 ≈ 2,46 m. Puanlama: ivme 1, eğim 2, karar 1, yükseklik 2. {{neden: Hızı metre bölü saniyeye çevirip süreye bölerek yavaşlama ivmesini yaz ¦ Yavaşlama ivmesinden serbest yüzey eğimini yaz ¦ Ön kenardaki yükselmeyi tankın boş üst payıyla karşılaştır ¦ Yükselme boş paydan büyük olduğundan taşma gerçekleşir ¦ Başlangıç su yüksekliğine ön uçtaki yükselmeyi ekle}}
> Bölme ile L kısaltılarak sorun azaltılabilir.

? klasik
Genişliği 1 m, boyu 3 m olan tankta 1 m su varken tank 3 m/s² ile hızlanıyor. Arka ve ön duvarlara etkiyen su kuvvetlerini bulunuz ve farklarının suya verilen ivmeyle tutarlılığını gösteriniz.
= tan θ = 3/9,81 ≈ 0,306; arka yükseklik 1,459 m, ön 0,541 m. F_arka = ρgbh²/2 = 9810·1,459²/2 ≈ 10 437 N; F_ön = 9810·0,541²/2 ≈ 1437 N. Fark ≈ 9000 N. Suyun kütlesi 3·1·1·1000 = 3000 kg; ma = 3000·3 = 9000 N ✓. Puanlama: yükseklikler 2, kuvvetler 2, doğrulama 2. {{neden: Yüzey eğiminden duvar yüksekliklerini ve arka duvar hidrostatik kuvvetini yaz ¦ Ön duvar kuvvetini, iki kuvvetin farkını ve su kütlesini yaz ¦ Newton yasasıyla kütle-ivme çarpımının net kuvvete eşitliğini doğrula}}
> Duvarlardaki basınç dağılımı ivmeli hâlde de düşeyde hidrostatiktir (a_z = 0).
