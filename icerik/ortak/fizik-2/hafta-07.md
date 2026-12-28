# 7. Hafta: Doğru Akım Devreleri ve Kirchhoff Kuralları

## kolay

? coktan
6 Ω ve 3 Ω'luk iki direnç paralel bağlanırsa eşdeğer direnç nedir?
* 2 Ω
- 9 Ω
- 4,5 Ω
- 18 Ω
- 0,5 Ω
> 6 · 3/(6 + 3).

? coktan
ε = 12 V, r = 0,5 Ω olan pil 5,5 Ω'luk dirence bağlanırsa uç gerilimi nedir?
- 12 V
* 11 V
- 10 V
- 6 V
- 11,5 V
> I = 2 A, V = ε − Ir. {{neden: Emk'yı toplam dirence bölüp iç direnç düşümünü emk'dan çıkar}}

? coktan
Kirchhoff'un düğüm kuralı hangi korunum yasasına dayanır?
- Enerjinin korunumu
- Momentumun korunumu
* Yükün korunumu
- Kütlenin korunumu
- Açısal momentumun korunumu
> Düğümde yük birikmez.

? coktan
Bir ampermetre devreye nasıl bağlanır ve direnci nasıl olmalıdır?
- Paralel, çok büyük
- Seri, çok büyük
- Paralel, çok küçük
* Seri, çok küçük
- Fark etmez
> Ölçülen akımı değiştirmemelidir.

? coktan
Seri bağlı dirençlerde hangi büyüklük her dirençte aynıdır?
- Gerilim
- Güç
- Direnç
- Hiçbiri
* Akım
> Tek yol vardır.

? dy
Bir pilin uç gerilimi, devreden akım çekilirken her zaman emk'sına eşittir.
= yanlış
> V = ε − Ir; yalnızca I = 0 iken eşittir. {{neden: Gerçek pilin uç gerilimi bağıntısını yaz ¦ }}

? klasik
ε = 12 V, r = 0,5 Ω olan bir pil R = 5,5 Ω'luk dirence bağlanıyor. (a) Akımı ve uç gerilimini, (b) pilin ürettiği gücü, dış dirençteki ve iç dirençteki güçleri bulunuz. (c) Kısa devre akımı nedir?
= (a) I = ε/(R + r) = 12/6 = 2 A; V = ε − Ir = 12 − 1 = 11 V. (b) P_pil = εI = 24 W; P_R = I²R = 22 W; P_r = I²r = 2 W (22 + 2 = 24 ✓). (c) I_kısa = ε/r = 24 A. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Emk'yı dış ve iç direnç toplamına böl ¦ İç dirençteki gerilim düşümünü emk'dan çıkar ¦ Pilin ürettiği toplam gücü emk ile akımı çarparak yaz ¦ Dış dirençte harcanan gücü Joule yasasıyla yaz ¦ İç dirençte ısıya dönüşen gücü yaz ve toplamı doğrula ¦ Dış direnç sıfırken akımı yalnızca iç direnç sınırlar}}
> Kısa devrede tüm güç iç dirençte ısıya dönüşür; pil tehlikeli şekilde ısınabilir.

? klasik
R₁ = 4 Ω'luk direnç, birbirine paralel bağlı R₂ = 6 Ω ve R₃ = 3 Ω'luk dirençlerle seri bağlanmış; devreye 12 V uygulanmıştır. (a) Eşdeğer direnci, (b) her dirençten geçen akımı ve üzerindeki gerilimi, (c) toplam gücü bulunuz.
= (a) R₂₃ = 2 Ω, R_eş = 6 Ω. (b) I = 2 A (R₁'den); V₁ = 8 V; paralel uçlarda 4 V ⇒ I₂ = 4/6 ≈ 0,67 A, I₃ = 4/3 ≈ 1,33 A (toplam 2 ✓). (c) P = VI = 24 W. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Paralel dirençleri birleştirip seri dirençle topla ¦ Kaynak gerilimini eşdeğer dirence böl ¦ R₁'deki gerilimi Ohm yasasıyla yazıp kaynaktan çıkar ¦ Paralel kol gerilimini her dirence böl ¦ Kaynak gerilimini ana kol akımıyla çarp}}
> Paralel kolda akım küçük dirençli koldan daha çok geçer.

? klasik
Kirchhoff'un iki kuralını ifade ediniz, hangi korunum yasalarına dayandıklarını belirtiniz ve halka kuralındaki işaret kurallarını açıklayınız.
= Düğüm kuralı: bir düğüme giren akımların toplamı çıkanların toplamına eşittir (yükün korunumu; düğümde yük birikmez). Halka kuralı: herhangi bir kapalı halka boyunca potansiyel değişimlerinin toplamı sıfırdır (enerjinin korunumu; elektrostatik alan korunumludur). İşaretler: bir direnci akım yönünde geçerken potansiyel IR düşer (−IR), akıma karşı geçerken artar (+IR); pilde − uçtan + uca geçerken +ε, tersi −ε. Puanlama: iki kural 3 + 3, işaretler 4.
> Seçilen akım yönü yanlışsa sonuç negatif çıkar; denklemler yine doğru sonuç verir.

? klasik
Bir galvanometrenin iç direnci 50 Ω, tam sapma akımı 1 mA'dir. Bu galvanometreden (a) 0–1 A ölçen bir ampermetre, (b) 0–10 V ölçen bir voltmetre yapmak için gereken direnci ve bağlantı biçimini bulunuz.
= (a) Paralel şönt: galvanometreden 1 mA, şöntten 0,999 A; aynı gerilim: I_gR_g = (I − I_g)R_ş ⇒ R_ş = (10⁻³ · 50)/0,999 ≈ 0,050 Ω. (b) Seri direnç: V = I_g(R_g + R_s) ⇒ R_s = 10/10⁻³ − 50 = 9950 Ω. Puanlama: (a) 5, (b) 5. {{neden: Paralel kolda gerilimleri eşitle ¦ Eşitlikten şönt direncini çek ¦ Seri devrede tam sapma akımıyla Ohm yasasını yaz ¦ Eşitlikten seri direnci çek}}
> Ampermetrenin toplam direnci ≈ 0,05 Ω (çok küçük), voltmetrenin 10 kΩ (büyük) olur.

? klasik
Bir Wheatstone köprüsünde R₁ = 100 Ω, R₂ = 200 Ω, R₃ = 150 Ω'dur ve galvanometre sıfırı göstermektedir. (a) Bilinmeyen Rₓ direncini bulunuz. (b) Denge koşulunu, galvanometre uçlarının aynı potansiyelde olmasından türetiniz.
= (a) Denge: R₁/R₂ = R₃/Rₓ ⇒ Rₓ = R₂R₃/R₁ = 200 · 150/100 = 300 Ω. (b) Galvanometreden akım geçmezse R₁ ve R₂ aynı I₁ akımını, R₃ ve Rₓ aynı I₂ akımını taşır. Galvanometrenin iki ucu aynı potansiyelde ⇒ I₁R₁ = I₂R₃ ve I₁R₂ = I₂Rₓ. Taraf tarafa bölünce R₁/R₂ = R₃/Rₓ. Puanlama: (a) 4, (b) 6. {{neden: Wheatstone köprüsü denge koşulunu yaz ¦ Orantıdan bilinmeyen direnci çek ¦  ¦ Köprü kollarındaki karşılıklı gerilim düşümlerini eşitle ¦ }}
> Sonuç pilin emk'sından ve galvanometrenin direncinden bağımsızdır; bu yüzden çok hassastır.

? klasik
İki özdeş pil (her biri ε = 1,5 V, r = 0,5 Ω) R = 2 Ω'luk dirence (a) seri, (b) paralel bağlanıyor. Her durumda dirençten geçen akımı ve dirençteki gücü bulunuz.
= (a) Seri: ε_top = 3 V, r_top = 1 Ω ⇒ I = 3/(2 + 1) = 1 A; P = I²R = 2 W. (b) Paralel: ε = 1,5 V, r_eş = 0,25 Ω ⇒ I = 1,5/2,25 ≈ 0,667 A; P ≈ 0,89 W. Puanlama: (a) 5, (b) 5. {{neden: Seri pillerde emk'lar ve iç dirençler toplanır ¦ Toplam emk'yı toplam devre direncine böl ¦ Dış dirençteki gücü Joule yasasıyla yaz ¦ Özdeş paralel pillerde emk aynı, iç direnç yarılanır ¦ Emk'yı yeni toplam dirence böl ¦ Yeni akımla dış dirençteki gücü yaz}}
> Seri bağlama gerilimi, paralel bağlama akım kapasitesini ve ömrü artırır.

## orta

? coktan
ε = 12 V, r = 0,5 Ω olan pilden dış dirence en büyük güç hangi R değerinde aktarılır?
* 0,5 Ω
- 0
- 1 Ω
- 12 Ω
- ∞
> R = r. {{neden: Maksimum güç aktarımı teoremine göre dış direnç iç dirence eşittir}}

? coktan
12 özdeş R direncinden yapılmış bir küpün karşıt köşeleri arasındaki eşdeğer direnç nedir?
- R
* 5R/6
- R/2
- 3R/4
- 12R
> Simetriyle eşpotansiyel köşeler birleştirilir.

? coktan
Galvanometre (50 Ω, 1 mA) 10 V'luk voltmetreye dönüştürülmek isteniyor; seri direnç ne olmalıdır?
- 50 Ω
- 1000 Ω
* 9950 Ω
- 10.050 Ω
- 0,05 Ω
> R = V/I_g − R_g. {{neden: Seri voltmetre denkleminden ek direnci çek}}

? coktan
Kirchhoff çözümünde bir akım −0,27 A çıktıysa bunun anlamı nedir?
- Çözüm hatalıdır
- Akım sıfırdır
- Direnç negatiftir
* Akım varsayılan yönün tersine 0,27 A'dir
- Pil bozuktur
> Yön seçimi keyfidir; işaret gerçek yönü verir.

? coktan
İki özdeş pil (ε = 1,5 V, r = 0,5 Ω) paralel bağlanırsa eşdeğer emk ve iç direnç nedir?
- 3 V, 1 Ω
- 1,5 V, 1 Ω
- 3 V, 0,25 Ω
- 0,75 V, 0,5 Ω
* 1,5 V, 0,25 Ω
> Emk aynı, iç dirençler paralel.

? dy
En büyük güç aktarımı koşulunda (R = r) pilin verimi %50'dir.
= doğru
> Gücün yarısı iç dirençte harcanır.

? klasik
İki halkalı bir devrede sol kolda ε₁ = 12 V ve R₁ = 2 Ω, sağ kolda ε₂ = 6 V ve R₃ = 6 Ω, ortadaki ortak kolda R₂ = 4 Ω vardır; her iki pilin + ucu üst düğüme bakmaktadır. Kirchhoff kurallarıyla üç koldaki akımları bulunuz.
= Akımlar: I₁ (sol kol, yukarı), I₂ (sağ kol, yukarı), I₃ (orta kol, aşağı). Düğüm: I₃ = I₁ + I₂. Sol halka: 12 − 2I₁ − 4I₃ = 0. Sağ halka: 6 − 6I₂ − 4I₃ = 0. Yerine koyunca: 12 − 6I₁ − 4I₂ = 0 ve 6 − 4I₁ − 10I₂ = 0 ⇒ I₁ = 24/11 ≈ 2,18 A, I₂ = −3/11 ≈ −0,27 A, I₃ = 21/11 ≈ 1,91 A. I₂ negatif: sağ koldaki akım aşağı yönlüdür, ε₂ şarj olmaktadır. Puanlama: denklemler 4, çözüm 4, yorum 2. {{neden: Üst düğümde Kirchhoff akım yasasını uygula ¦ Sol kapalı halkada Kirchhoff gerilim yasasını yaz ¦ Sağ kapalı halkada Kirchhoff gerilim yasasını yaz ¦ Halka denklemlerinde I₃ yerine düğüm denklemini yerleştir ¦ İki bilinmeyenli doğrusal denklem sistemini çöz}}
> Ortak koldaki direnç her iki halka denkleminde de yer alır.

? klasik
İki pilli bir devrede bir kolda ε₁ = 12 V ile R₁ = 2 Ω, ikinci kolda ε₂ = 6 V ile R₃ = 6 Ω, ortak kolda R₂ = 4 Ω vardır; pillerin + uçları aynı düğüme bakar. Kol akımları I₁ = 24/11 A, I₂ = −3/11 A, I₃ = 21/11 A'dır. Her pilin verdiği veya aldığı gücü ve dirençlerde harcanan toplam gücü hesaplayarak enerji korunumunu doğrulayınız.
= ε₁ verir: 12 · 24/11 = 288/11 ≈ 26,18 W. ε₂'den geçen akım ters yönde (pil şarj oluyor): alınan güç 6 · 3/11 = 18/11 ≈ 1,64 W. Dirençler: 2(24/11)² + 6(3/11)² + 4(21/11)² = (1152 + 54 + 1764)/121 = 2970/121 = 270/11 ≈ 24,55 W. Denge: 26,18 = 1,64 + 24,55 ✓. Puanlama: pil güçleri 4, direnç güçleri 4, doğrulama 2.
> Güç dengesi, Kirchhoff çözümünün doğruluğunu kontrol etmenin güvenilir bir yoludur.

? klasik
ε emk'lı, r iç dirençli bir pile bağlı R dış direncindeki gücün P = ε²R/(R + r)² olduğunu gösteriniz. Gücün en büyük olduğu R değerini türevle bulunuz; bu durumdaki gücü ve verimi hesaplayınız (ε = 12 V, r = 0,5 Ω).
= I = ε/(R + r) ⇒ P = I²R = ε²R/(R + r)². dP/dR = ε²[(R + r)² − 2R(R + r)]/(R + r)⁴ = ε²(r − R)/(R + r)³ = 0 ⇒ R = r. P_maks = ε²/(4r) = 144/2 = 72 W. Verim = R/(R + r) = 1/2 = %50. Puanlama: P ifadesi 2, türev 4, sayısal 2, verim 2. {{neden: Kapalı devrede akımı toplam dirençten yaz ¦ Akımı dış dirençteki güç formülüne yerleştir ¦ Maksimum güç için bölüm türevini alıp sıfıra eşitle ¦ Payı sıfırlayan R değerini güç ve verim ifadelerine yerleştir}}
> Ses sistemlerinde hoparlör empedansının amplifikatörle eşlenmesi bu ilkeye dayanır; enerji iletiminde ise verim için R ≫ r tercih edilir.

? klasik
Bir otomobil aküsü (ε = 12,6 V, r = 0,02 Ω) marş motoruna 150 A vermektedir. (a) Akünün uç gerilimini, (b) marş sırasında farların (12 V'ta 5 Ω'luk) ne kadar karardığını (fardaki güç değişimi yüzdesi) bulunuz. Farların motorla paralel bağlı olduğunu ve far akımının küçük olduğunu varsayınız.
= (a) V = 12,6 − 150 · 0,02 = 9,6 V. (b) Normalde far ≈ 12,6 V görür (küçük akım): P₀ = 12,6²/5 ≈ 31,8 W. Marşta V = 9,6 V: P = 9,6²/5 ≈ 18,4 W ⇒ güç ≈ %42 azalır (P ∝ V²). Puanlama: (a) 4, (b) 6. {{neden: Akünün uç gerilimini iç direnç düşümünü çıkararak yaz ¦ İki gerilim için far gücünü ayrı ayrı yaz ¦ Güç farkını başlangıç gücüne oranla}}
> Marş sırasında farların kararması iç direnç üzerindeki gerilim düşümünün görünür sonucudur.

? klasik
Kenar uzunluğu boyunca 12 özdeş R direncinden yapılmış bir küpte karşıt köşeler arasındaki eşdeğer direnci simetriyle bulunuz.
= A köşesinden B (karşıt) köşesine I akımı girsin. A'dan çıkan üç kenar simetrik ⇒ her biri I/3 taşır. B'ye giren üç kenar da simetriyle I/3. Ortadaki altı kenar, A'ya komşu üç köşeden B'ye komşu üç köşeye bağlanır; simetriyle her biri I/6 taşır. A'dan B'ye bir yol: I/3 · R + I/6 · R + I/3 · R = (5/6)IR ⇒ R_eş = 5R/6. Puanlama: simetri akımları 6, yol toplamı 3, sonuç 1. {{neden:  ¦ Giren akım özdeş üç kenara eşit bölünür ¦ Üç kenarlı bir yol boyunca gerilim düşümlerini topla ¦ Toplam gerilim düşümünü ana akıma böl}}
> Eşit potansiyelli noktaları birleştirme yöntemiyle de aynı sonuç bulunur.

## zor

? coktan
ε₁ = 12 V ile R₁ = 2 Ω bir kolda, ε₂ = 6 V ile R₃ = 6 Ω ikinci kolda, R₂ = 4 Ω ortak koldadır; iki pilin + ucu aynı düğüme bakar. Ortak koldan geçen akım nedir?
* 21/11 A
- 1,5 A
- 24/11 A
- 3/11 A
- 2 A
> Düğüm gerilimi V = (12/2 + 6/6)/(1/2 + 1/6 + 1/4) = 84/11 V ⇒ I₃ = V/4 = 21/11 A. {{neden: Düğümde akımların toplamını sıfırlayıp düğüm gerilimini çek ¦ Ohm yasasıyla ortak koldaki akımı bul}}

? coktan
Akü (ε = 12,6 V, r = 0,02 Ω) 150 A verirken uç gerilimi nedir?
- 12,6 V
* 9,6 V
- 11,1 V
- 3 V
- 12 V
> 12,6 − 3.

? coktan
Sonsuz merdiven devresinde her basamakta seri R ve paralel R vardır. Giriş direnci nedir?
- R
- 2R
* R(1 + √5)/2
- R√5
- ∞
> R_g = R + R·R_g/(R + R_g) ⇒ R_g² − RR_g − R² = 0. {{neden: Öz-benzerlikten kalan zinciri R_g alıp seri ve paralel dirençleri topla ¦ Paydadan kurtarıp terimleri tek tarafta topla}}

? coktan
Gerilim ölçerken voltmetrenin iç direnci ölçülen dirence yakınsa ne olur?
- Ölçüm tam doğru olur
- Ölçülen gerilim büyük çıkar
- Voltmetre yanar
* Ölçülen gerilim gerçek değerden küçük çıkar
- Etkisi yoktur
> Paralel bağlanan voltmetre eşdeğer direnci düşürür (yükleme etkisi).

? coktan
Şarj edilen bir pilde (ε = 12 V, r = 0,1 Ω) 5 A akım pile + uçtan giriyorsa uç gerilimi nedir?
- 11,5 V
- 12 V
- 17 V
- 0,5 V
* 12,5 V
> V = ε + Ir. {{neden: Şarjda akım pile girdiği için iç direnç düşüşünü emk'ya ekle}}

? dy
Kirchhoff halka kuralı, değişken manyetik akı bulunan devrelerde de değişiklik yapılmadan geçerlidir.
= yanlış
> İndüklenen emk halka denklemine eklenmelidir (11. hafta).

? klasik
Her basamağında bir seri R ve bir paralel R bulunan sonsuz bir merdiven devresinin giriş direncini bulunuz. R = 1 kΩ için sayısal değeri veriniz.
= Sonsuz zincirden bir basamak çıkarılsa da giriş direnci değişmez: R_g = R + (R ∥ R_g) = R + R·R_g/(R + R_g). Düzenleyince R_g(R + R_g) = R(R + R_g) + R·R_g ⇒ R_g² − R·R_g − R² = 0 ⇒ R_g = R(1 + √5)/2 ≈ 1,618R (pozitif kök; altın oran). R = 1 kΩ ⇒ ≈ 1618 Ω. Puanlama: öz-benzerlik fikri 4, denklem 3, çözüm 3. {{neden: İki tarafı paydadaki toplamla çarpıp kesri kaldır ¦ Parantezleri açıp terimleri sol tarafta topla ¦ İkinci derece denklemin diskriminantıyla pozitif kökü seç ¦  ¦ Verilen R değerini elde edilen ifadede yerine koy}}
> Bu tür kendine benzeyen yapılar, iletim hatlarının modellenmesinde kullanılır.

? klasik
Bir direncin değeri ampermetre–voltmetre yöntemiyle ölçülmektedir: gerçek direnç R = 1000 Ω, voltmetre direnci R_V = 10 kΩ, ampermetre direnci R_A = 1 Ω. (a) Voltmetre doğrudan direncin uçlarına bağlanıp ampermetre toplam akımı ölçerse, (b) voltmetre direnç + ampermetre ikilisinin uçlarına bağlanırsa ölçülen direnç (V/I) ne çıkar? Hangi bağlantı bu direnç için daha doğrudur?
= (a) Ölçülen = R ∥ R_V = 1000 · 10.000/11.000 ≈ 909 Ω (≈ %9 hata, küçük çıkar). (b) Ölçülen = R + R_A = 1001 Ω (≈ %0,1 hata). Bu direnç için (b) bağlantısı çok daha doğrudur. Genel kural: R ≫ √(R_A R_V) ≈ 100 Ω ise (b), küçük dirençlerde (a) tercih edilir. Puanlama: (a) 4, (b) 3, karar 3. {{neden: Voltmetre dirence paralel olduğundan paralel eşdeğer direnç formülünü uygula ¦ Ampermetre dirence seri olduğundan iki direnci topla}}
> Ölçü aletleri de devrenin parçasıdır; ölçülen değeri değiştirirler.

? klasik
ε = 12 V, r = 0,1 Ω'luk bir akü, iç direnci 0,05 Ω olan 14 V'luk bir şarj cihazıyla şarj edilmektedir (+ uçlar birbirine bağlı). (a) Şarj akımını, (b) akünün uç gerilimini, (c) aküde kimyasal enerjiye dönüşen gücü ve ısıya dönüşen toplam gücü bulunuz.
= (a) Halka: 14 − 12 = I(0,05 + 0,1) ⇒ I = 2/0,15 ≈ 13,3 A. (b) V = ε + Ir = 12 + 1,33 ≈ 13,33 V. (c) Kimyasal: εI = 12 · 13,3 ≈ 160 W; ısı: I²(r₁ + r₂) = 177,8 · 0,15 ≈ 26,7 W. Kontrol: şarj cihazının verdiği 14 · 13,3 ≈ 186,7 W = 160 + 26,7 ✓. Puanlama: (a) 3, (b) 2, (c) 5. {{neden: Kirchhoff halka kuralıyla net emk'yı toplam iç direnç düşüşüne eşitle ¦ Net gerilimi toplam iç dirence bölerek şarj akımını çek ¦ Şarj edilen aküde uç gerilimi için iç direnç düşüşünü ekle ¦ Akünün emk'sı ile şarj akımını çarpıp depolanan gücü yaz ¦ Joule yasasıyla toplam iç dirençteki ısı kaybını yazıp enerji dengesini doğrula}}
> Şarjda akım pilin + ucundan girer; uç gerilimi emk'dan büyüktür.

? klasik
Üç pil ve üç dirençten oluşan bir devrede ε₁ = 10 V (sol kol, R₁ = 1 Ω), ε₂ = 5 V (orta kol, R₂ = 2 Ω), ε₃ = 15 V (sağ kol, R₃ = 3 Ω) üç kol iki düğüm arasında paralel bağlıdır; tüm pillerin + ucu üst düğüme bakar. Üst düğümün alt düğüme göre potansiyelini (düğüm gerilimi yöntemiyle) ve her koldaki akımı bulunuz.
= Alt düğüm 0, üst düğüm V olsun. Her koldan yukarı akan akım Iₖ = (εₖ − V)/Rₖ; düğüm kuralı ΣIₖ = 0: (10 − V)/1 + (5 − V)/2 + (15 − V)/3 = 0 ⇒ 10 + 2,5 + 5 = V(1 + 0,5 + 0,333) ⇒ 17,5 = 1,8333V ⇒ V ≈ 9,545 V. I₁ = 0,455 A (yukarı), I₂ = (5 − 9,545)/2 ≈ −2,27 A (aşağı; ε₂ şarj oluyor), I₃ = (15 − 9,545)/3 ≈ 1,82 A (yukarı). Kontrol: 0,455 − 2,273 + 1,818 ≈ 0 ✓. Puanlama: yöntem 3, V 4, akımlar 3. {{neden: Her kolda Ohm yasasını emk ile düğüm gerilimi farkına uygula ¦ Kirchhoff düğüm kuralıyla üst düğüme giren akımların toplamını sıfırla ¦ Sabit terimleri bir yanda, V katsayılarını diğer yanda topla ¦ İki taraftaki toplamları sadeleştir ¦ V'yi çekip her kolun akım ifadesinde yerine koy ¦ Kol akımlarını toplayıp düğüm kuralının sağlandığını doğrula}}
> Düğüm gerilimi yöntemi, çok kollu paralel devrelerde halka denklemlerinden daha hızlıdır.

? klasik
Bir sıcaklık sensörü (NTC termistör) Wheatstone köprüsünün bir kolundadır: R₁ = R₂ = R₃ = 10 kΩ, termistör 25 °C'de 10 kΩ'dur. Köprü 5 V ile beslenmektedir. Sıcaklık değişince termistörün direnci 9 kΩ'a düşüyor. Köprünün çıkış gerilimini (galvanometre uçları arasındaki açık devre gerilimini) bulunuz.
= Bir kol R₁–R₂ (iki 10 kΩ) orta nokta 2,5 V. Diğer kol R₃ (üstte) ve termistör R_T (altta): orta nokta 5 · R_T/(R₃ + R_T) = 5 · 9/19 ≈ 2,368 V. Çıkış ≈ 2,5 − 2,368 ≈ 0,132 V. 25 °C'de (R_T = 10 kΩ) çıkış 0 V'tur. Puanlama: iki gerilim bölücü 6, çıkış 4.
> Köprü çıkışı sıfırdan sapmayı ölçtüğü için çok küçük direnç değişimleri bile algılanabilir.

## kolay

? klasik
2 Ω, 3 Ω ve 6 Ω'luk üç direnç paralel bağlanıp 12 V'luk ideal bir kaynağa bağlanıyor. (a) Eşdeğer direnci, (b) her dirençten geçen akımı, (c) kaynaktan çekilen toplam akımı ve gücü bulunuz.
= (a) 1/R = 1/2 + 1/3 + 1/6 = 1 ⇒ R_eş = 1 Ω. (b) Her birinde 12 V: I₂Ω = 6 A, I₃Ω = 4 A, I₆Ω = 2 A. (c) I = 12 A (= 12 V/1 Ω ✓), P = 144 W. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Paralel dirençler için terslerinin toplamı kuralını uygula ¦ Toplamın tersini alıp eşdeğer direnci elde et ¦ Paralel kollarda gerilim eşit olduğundan her dirence Ohm yasasını uygula ¦ Kol akımlarını toplayıp toplam akımı, kaynak gerilimiyle çarpıp gücü yaz}}
> Paralel dirençlerin eşdeğeri en küçük dirençten (2 Ω) bile küçüktür.

? klasik
Bir pilin uçları arasındaki gerilim, devre açıkken 1,50 V, 3 Ω'luk direnç bağlıyken 1,35 V ölçülmektedir. Pilin emk'sını ve iç direncini bulunuz.
= Açık devrede I = 0 ⇒ ε = 1,50 V. Yük bağlıyken I = V/R = 1,35/3 = 0,45 A; V = ε − Ir ⇒ r = (1,50 − 1,35)/0,45 ≈ 0,333 Ω. Puanlama: emk 3, akım 3, iç direnç 4. {{neden:  ¦ Akım sıfırken uç gerilimi emk'ya eşittir; yükte Ohm yasasıyla akımı bul ¦ Akım veren pilin uç gerilimi bağıntısını yaz ¦ Bağıntıdan iç direnç r'yi çekip verilenleri yerine koy}}
> Piller eskidikçe iç dirençleri artar; yük altında gerilim daha çok düşer.

## orta

? klasik
Bir süsleme ışık zinciri, 240 V'a bağlı seri 20 özdeş ampulden (her biri 12 Ω) oluşmaktadır. (a) Akımı ve her ampulün gücünü bulunuz. (b) Bir ampul kısa devre olursa (direnci sıfıra düşerse) kalan ampullerin gücü yüzde kaç artar? (c) Bir ampul yanıp açık devre olursa ne olur?
= (a) R = 240 Ω ⇒ I = 1 A; her ampul P = I²R = 12 W. (b) 19 ampul: R = 228 Ω ⇒ I ≈ 1,053 A ⇒ P ≈ 1,053² · 12 ≈ 13,3 W ⇒ ≈ %10,8 artış (ampuller daha parlak yanar ve ömürleri kısalır). (c) Seri devrede akım kesilir, tüm zincir söner. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Seri bağlı özdeş ampullerin dirençlerini topla ¦ Kaynak gerilimini toplam dirence bölerek Ohm yasasıyla akımı bul ¦ Tek ampulün direncine Joule güç formülünü uygula ¦ Kalan seri ampullerin dirençlerini yeniden topla ¦ Yeni toplam dirençle Ohm yasasından devre akımını güncelle ¦ Yeni akımı tek ampulün güç formülünde yerine koy ¦ Güç farkını ilk güce oranlayıp yüzdelik artışı bul}}
> Bu yüzden modern ışık zincirlerinde ampullerin her birine paralel bir köprüleme elemanı konur.

## zor

? klasik
Her biri 6 Ω olan üç direnç bir üçgen (delta) oluşturacak şekilde bağlanmıştır. (a) Üçgenin iki köşesi arasındaki eşdeğer direnci bulunuz. (b) Delta–yıldız (Δ–Y) dönüşümüyle bu üçgenin eşdeğer yıldız bağlantısındaki direnç değerlerini bulunuz ve (a)'daki sonucu bu yıldızla doğrulayınız.
= (a) İki köşe arasında doğrudan bir 6 Ω ile, diğer iki direncin seri toplamı (12 Ω) paraleldir: R = 6 · 12/18 = 4 Ω. (b) Eşit dirençli Δ için R_Y = R_Δ/3 = 2 Ω (her kol). Yıldızda iki uç arası iki kol seri: 2 + 2 = 4 Ω ✓. Puanlama: (a) 4, Δ–Y dönüşümü 4, doğrulama 2.
> Genel dönüşüm: R_Y1 = R_aR_b/(R_a + R_b + R_c); köprü devreleri seri–paralele indirgenemediğinde kullanılır.
