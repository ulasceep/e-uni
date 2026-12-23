# 4. Hafta: Burulma I — Dairesel Miller

## kolay

? coktan
Dairesel bir milde burulma kayma gerilmesi kesit boyunca nasıl dağılır?
- Düzgün
* Merkezde sıfır, yarıçapla doğrusal artarak dış yüzeyde en büyük
- Merkezde en büyük, dışta sıfır
- Parabolik, ortada en büyük
- Yalnız dış yüzeyde
> τ = Tρ/J. {{neden: Burulma kayma gerilmesinin yarıçapla doğrusal değiştiğini yaz}}

? coktan
Dolu dairesel milin kutupsal atalet momenti hangisidir?
- πd²/4
- πd⁴/64
* πd⁴/32
- πd³/16
- πd⁴/16
> Eğilmedeki I = πd⁴/64'ün iki katıdır.

? coktan
Milin dönme açısı hangi ifadeyle verilir?
* φ = TL/(GJ)
- φ = TJ/(GL)
- φ = GJ/(TL)
- φ = TL/(EI)
- φ = PL/(AE)
> GJ burulma rijitliğidir.

? coktan
Güç, tork ve açısal hız arasındaki ilişki hangisidir?
- P = T/ω
* P = Tω
- P = Tω²
- P = ω/T
- P = T + ω
> ω [rad/s], T [N·m] ⇒ P [W].

? coktan
Dolu dairesel milde en büyük kayma gerilmesi hangisidir?
- 4T/(πd²)
- 32T/(πd³)
* 16T/(πd³)
- 16T/(πd⁴)
- 8T/(πd³)
> τ_max = Tc/J = T(d/2)/(πd⁴/32). {{neden: Dış yarıçapı ve polar atalet momentini formüle yerleştir}}

? dy
Dairesel kesitli millerde burulma sırasında kesitlerin düzlem kaldığı ve çarpılmadığı kabul edilir.
= doğru
> Bu varsayım yalnız dairesel kesitler için geçerlidir.

? dy
Gevrek bir malzemeden yapılmış mil burulmada genellikle mil eksenine dik bir düzlemde kırılır.
= yanlış
> Gevrek malzemeler en büyük çekme gerilmesinin olduğu 45° helis yüzeyi boyunca kırılır.

? dy
Aynı güçte milin dönme hızı artırılırsa iletilen tork azalır.
= doğru
> T = P/ω. {{neden: Güç ve açısal hız bağıntısından torku yaz}}

? klasik
50 mm çaplı dolu bir çelik mil 2 kN·m tork iletmektedir. En büyük kayma gerilmesini ve milin merkezinden 15 mm uzaklıktaki kayma gerilmesini bulunuz.
= J = πd⁴/32 = π·50⁴/32 = 613 592 mm⁴. τ_max = Tc/J = 2×10⁶·25/613 592 ≈ **81,5 MPa** (ya da 16T/(πd³)). ρ = 15 mm'de τ = Tρ/J = 2×10⁶·15/613 592 ≈ **48,9 MPa** (= 81,5·15/25). Puanlama: J 2, τ_max 3, τ(15) 2. {{neden: Dolu dairesel kesitin polar atalet momentini bul ¦ Dış yarıçapı kullanarak en büyük kayma gerilmesini bul ¦ İstenen yarıçapı burulma gerilmesi formülüne yerleştir}}
> Gerilme yarıçapla doğrusal değişir.

? klasik
Dairesel millerde burulma formülünün türetilmesinde kullanılan varsayımları yazınız ve kayma şekil değiştirmesinin yarıçapla nasıl değiştiğini açıklayınız.
= Varsayımlar: (1) Mil **dairesel kesitlidir** ve kesit boyunca malzeme homojen, izotroptur. (2) Kesitler burulmadan sonra **düzlem kalır**, çarpılmaz. (3) **Yarıçaplar doğru kalır**; kesit rijit bir disk gibi döner. (4) **Küçük şekil değiştirme** ve **doğrusal elastik** davranış (τ = Gγ). Geometriden ρ yarıçaplı bir liften: γ·L = ρφ ⇒ **γ = ρφ/L**; yani γ merkezde sıfırdır, **yarıçapla doğrusal** artar ve dış yüzeyde en büyük olur. Puanlama: varsayımlar 4×1, γ türetmesi 3.
> τ = Gγ ile gerilme de yarıçapla doğrusal olur.

? klasik
50 kW güç ileten bir mil 1500 dev/dk ile dönüyor. Mildeki torku bulunuz. Emniyetli kayma gerilmesi 40 MPa ise gerekli dolu mil çapını hesaplayıp standart bir değer seçiniz.
= ω = 2π·1500/60 = 157,1 rad/s. T = P/ω = 50 000/157,1 ≈ **318,3 N·m**. τ_max = 16T/(πd³) ≤ 40 ⇒ d³ ≥ 16·318 300/(π·40) = 40 528 mm³ ⇒ d ≥ **34,4 mm** ⇒ **d = 35 mm** seçilir. Puanlama: ω 1, T 2, denklem 2, çap ve seçim 2. {{neden: Devir sayısını radyan bölü saniyeye çevir ¦ Gücü açısal hıza bölerek torku bul ¦ En büyük kayma gerilmesini emniyet sınırıyla kısıtla ¦ Torku N·mm'ye çevirip eşitsizlikten d küpü çek ¦ Küpkök alarak en küçük çapı bul ¦ Sınırı aşan ilk standart çapı seç}}
> Birimlere dikkat: T, N·mm cinsinden kullanılmalıdır.

? klasik
Dolu ve içi boş millerin burulmadaki verimliliğini karşılaştırınız. Neden içi boş miller ağırlık açısından avantajlıdır?
= Burulmada kayma gerilmesi merkezde sıfır, dış yüzeyde en büyüktür. Dolu milin merkezine yakın malzeme **düşük gerilmeyle** çalışır, momente katkısı (ρ² ile ağırlıklı) azdır. İçi boş milde malzeme **gerilmenin yüksek olduğu dış bölgededir**; J, alan başına çok daha büyüktür. Bu yüzden aynı tork ve aynı en büyük gerilme için içi boş mil **daha hafiftir**. Örnek: d_o = 60, d_i = 40 mm boru (1571 mm²) 2 kN·m'de 58,8 MPa gerilme taşırken, 50 mm dolu mil (1963 mm²) 81,5 MPa taşır. Sakıncası: üretim maliyeti ve çok ince cidarda yerel burkulma. Puanlama: gerilme dağılımı 2, J/alan yorumu 2, örnek 2, sakınca 1.
> Taşıt şaftları ve uçak kumanda milleri bu yüzden borudur.

## orta

? coktan
d_o = 60 mm, d_i = 40 mm boru 2 kN·m tork iletiyor. Dış yüzeydeki kayma gerilmesi yaklaşık kaçtır?
- 39 MPa
* 59 MPa
- 81 MPa
- 94 MPa
- 118 MPa
> J ≈ 1,021×10⁶ mm⁴; τ = 2×10⁶·30/J. {{neden: Boru kesitinin polar atalet momentini bul ¦ Dış yarıçapla burulma kayma gerilmesini yaz}}

? coktan
d = 50 mm, L = 1,5 m, G = 80 GPa olan mil 2 kN·m torkla döndürülürse dönme açısı yaklaşık kaçtır?
- 0,35°
- 1,75°
* 3,5°
- 7,0°
- 35°
> φ = TL/(GJ) ≈ 0,0611 rad. {{neden: Burulma dönme açısı formülünü uygula}}

? coktan
20 kW, 1200 dev/dk motor 1:3 oranlı dişliyle hızı 400 dev/dk'ya düşürüyor. Çıkış milindeki tork yaklaşık kaçtır (kayıp yok)?
- 53 N·m
- 159 N·m
* 477 N·m
- 1432 N·m
- 20 N·m
> T₁ = 20 000/125,7 ≈ 159 N·m, T₂ = 3T₁. {{neden: Giriş torkunu güçten bulup dişli oranıyla çarp}}

? coktan
Birbirine geçen A (r_A) ve B (r_B) dişlilerinin dönme açıları arasındaki ilişki hangisidir?
- φ_A = φ_B
* r_Aφ_A = r_Bφ_B
- φ_A/r_A = φ_B/r_B
- r_A² φ_A = r_B² φ_B
- φ_A + φ_B = 0 her zaman ve büyüklükler eşit
> Temas noktasında iki dişli aynı yay uzunluğunu kat eder.

? dy
Bir mil tasarımında yalnız kayma gerilmesi koşulunu sağlamak her zaman yeterlidir.
= yanlış
> Rijitlik (izin verilen dönme açısı) koşulu daha büyük çap gerektirebilir.

? dy
Saf burulmadaki bir milin yüzeyinde, eksenle 45° yapan doğrultularda büyüklüğü τ_max'a eşit asal çekme ve basma gerilmeleri bulunur.
= doğru
> Saf kayma durumunun asal gerilmeleri ±τ'dur.

? klasik
d_o = 60 mm, d_i = 40 mm olan çelik boru 2 kN·m tork iletiyor. İç ve dış yüzeylerdeki kayma gerilmelerini bulunuz. Aynı torku aynı en büyük gerilmeyle ileten dolu milin çapını hesaplayıp iki milin kütlelerini karşılaştırınız.
= J = π(60⁴ − 40⁴)/32 = π·10 400 000/32 ≈ 1,021×10⁶ mm⁴. τ_dış = 2×10⁶·30/1,021×10⁶ ≈ **58,8 MPa**, τ_iç = 2×10⁶·20/1,021×10⁶ ≈ **39,2 MPa**. Dolu mil: 16T/(πd³) = 58,8 ⇒ d³ = 16·2×10⁶/(π·58,8) ≈ 173 300 ⇒ d ≈ **55,8 mm**. Alanlar: boru 1571 mm², dolu π·55,8²/4 ≈ 2445 mm² ⇒ boru, dolu milin yaklaşık **%64**'ü kütlededir. Puanlama: J 1, iki gerilme 2, eşdeğer çap 2, karşılaştırma 2. {{neden: İçi boş kesitin polar atalet momentini bul ¦ Dış ve iç yarıçaplarla burulma gerilmelerini bul ¦ Dolu milin maksimum gerilmesini borununkine eşitle ¦ Denklemden d küpü çek ¦ Küpkök alarak eşdeğer dolu mil çapını bul ¦ Kütle karşılaştırması için iki kesit alanını bul ¦ Boru alanını dolu mil alanına oranla}}
> Aynı uzunluk ve malzemede kütle alanla orantılıdır.

? klasik
Kademeli bir milin AB kısmı (d = 40 mm, L = 0,6 m) 1,5 kN·m, BC kısmı (d = 30 mm, L = 0,4 m) 0,5 kN·m iç tork taşımaktadır (aynı yönde). G = 80 GPa. Her kısımdaki en büyük kayma gerilmesini ve C ucunun A'ya göre dönme açısını bulunuz.
= J_AB = π·40⁴/32 = 251 327 mm⁴, J_BC = π·30⁴/32 = 79 522 mm⁴. τ_AB = 1,5×10⁶·20/251 327 ≈ **119,4 MPa**, τ_BC = 0,5×10⁶·15/79 522 ≈ **94,3 MPa**. φ = (1,5×10⁶·600/251 327 + 0,5×10⁶·400/79 522)/80 000 = (3581 + 2515)/80 000 ≈ **0,0762 rad ≈ 4,37°**. Puanlama: J'ler 2, gerilmeler 2, açı 3. {{neden: İki kademenin polar atalet momentlerini bul ¦ Her kademede dış yarıçapla en büyük gerilmeyi bul ¦ İki kademenin dönme açılarını toplayıp dereceye çevir}}
> Kısımların dönmeleri aynı yöndeyse toplanır.

? klasik
Bir milde izin verilen kayma gerilmesi 70 MPa ve izin verilen dönme açısı 1°/m'dir. Mil 2 kN·m tork iletecektir (G = 80 GPa). Her iki ölçüte göre gerekli dolu mil çapını bulunuz ve belirleyici ölçütü belirtiniz.
= Dayanım: d³ ≥ 16T/(πτ_em) = 16·2×10⁶/(π·70) = 145 520 ⇒ d ≥ **52,6 mm**. Rijitlik: θ = T/(GJ) ≤ (π/180)/1000 rad/mm = 1,745×10⁻⁵ ⇒ J ≥ 2×10⁶/(80 000·1,745×10⁻⁵) ≈ 1,432×10⁶ mm⁴ ⇒ d ≥ (32J/π)^(1/4) ≈ **61,8 mm**. **Rijitlik ölçütü belirleyicidir** ⇒ d = 62 mm (ya da standart 65 mm) seçilir. Puanlama: dayanım 3, rijitlik 3, seçim 1. {{neden: Gerilme sınırından d küp için alt sınırı bul ¦ Küpkök alarak dayanım çapını bul ¦ İzin verilen dönme açısını radyan bölü milimetreye çevir ¦ Rijitlik eşitsizliğinden gerekli en küçük J değerini çek ¦ Polar atalet momenti formülünden çapı çek ¦  ¦ Daha büyük olan çap sınırını sağlayan değeri seç}}
> Uzun millerde çoğunlukla rijitlik ölçütü belirleyici olur.

? klasik
d = 40 mm'lik dolu bir çelik milde emniyetli kayma gerilmesi 60 MPa'dır. Mil 600 dev/dk ile dönerse iletebileceği en büyük gücü bulunuz.
= T_em = τ_em·πd³/16 = 60·π·40³/16 = 60·12 566 ≈ 753 982 N·mm ≈ **754 N·m**. ω = 2π·600/60 = 62,83 rad/s. P = Tω = 754·62,83 ≈ **47,4 kW**. Puanlama: T_em 3, ω 2, P 2. {{neden: Maksimum kayma gerilmesi formülünden emniyet torkunu çek ¦ Devir sayısını açısal hıza çevir ¦ Emniyet torkunu açısal hızla çarpıp gücü bul}}
> Hız iki katına çıkarsa aynı mil iki kat güç iletebilir.

? klasik
Bir motor, A dişlisi (r_A = 50 mm) üzerinden B dişlisini (r_B = 150 mm) döndürmektedir. B dişlisinin bağlı olduğu çıkış milinde 900 N·m tork gerekiyor. Motor milindeki torku ve motor mili 6° döndüğünde B dişlisinin dönmesini (millerin burulmasını ihmal ederek) bulunuz.
= Temas kuvveti ortak: F = T_B/r_B = 900/0,15 = 6000 N ⇒ T_A = F·r_A = 6000·0,05 = **300 N·m**. Dönme: r_Aφ_A = r_Bφ_B ⇒ φ_B = φ_A·r_A/r_B = 6°·50/150 = **2°**. Puanlama: temas kuvveti 2, T_A 2, dönme ilişkisi 2, sonuç 1. {{neden: Çıkış torkunu B dişlisi yarıçapına bölerek temas kuvvetini bul ¦ Ortak temas kuvvetini A dişlisi yarıçapıyla çarp ¦ Dişli temas noktasında yay uzunluklarını eşitle ¦ Denklemden B dişlisinin dönme açısını çek}}
> Dişli oranı torku artırırken açıyı (ve hızı) azaltır.

? klasik
Saf burulmaya maruz bir milin yüzeyindeki gerilme durumunu açıklayınız. Sünek bir çelik mil ile tebeşir gibi gevrek bir çubuğun burulmada kırılma yüzeylerinin neden farklı olduğunu belirtiniz.
= Mil yüzeyinde, eksene dik ve paralel yüzlü elemanda yalnız **kayma gerilmesi τ_max** vardır (**saf kayma**). Bu durumun asal gerilmeleri eksenle **±45°** doğrultularda **σ₁ = +τ_max (çekme)** ve **σ₂ = −τ_max (basma)**'dır. **Sünek** malzemeler kaymaya karşı daha zayıftır ⇒ en büyük kaymanın olduğu **kesit düzleminde** (eksene dik) kayarak kopar. **Gevrek** malzemeler çekmeye karşı zayıftır ⇒ en büyük çekme gerilmesine dik olan **45° helis** yüzeyi boyunca kırılır (tebeşir deneyi). Puanlama: saf kayma 2, asal gerilmeler 2, sünek 1,5, gevrek 1,5.
> 10. haftada Mohr çemberiyle bu sonuç tekrar elde edilecektir.

## zor

? coktan
Kademeli milde AB (d = 40 mm, 0,6 m, T = 1,5 kN·m) ve BC (d = 30 mm, 0,4 m, T = 0,5 kN·m), G = 80 GPa. Toplam dönme açısı yaklaşık kaçtır?
- 1,4°
- 2,6°
* 4,4°
- 6,1°
- 8,7°
> φ = (3581 + 2515)/80 000 rad ≈ 0,0762 rad. {{neden: İki kademenin dönme açılarını toplayıp radyan cinsinden bul}}

? coktan
Dolu bir milin çapı iki katına çıkarılırsa aynı torkta dönme açısı nasıl değişir?
- Yarıya iner
- Dörtte birine iner
- Sekizde birine iner
* On altıda birine iner
- Değişmez
> φ ∝ 1/J ∝ 1/d⁴.

? coktan
Bir dolu milin çapı iki katına çıkarılırsa aynı en büyük gerilmede iletebileceği tork kaç katına çıkar?
- 2
- 4
* 8
- 16
- 32
> T = τπd³/16 ∝ d³. {{neden: Torkun çapın küpüyle orantılı olduğunu göster}}

? klasik
Uzunluğu L, ucu serbest bir milin boyunca düzgün yayılı burulma momenti t (N·m/m) etkimektedir; mil diğer ucundan ankastredir. İç tork dağılımını ve serbest ucun dönme açısını bulunuz.
= Serbest uçtan x uzaklıktaki kesitte iç tork T(x) = t·x (doğrusal; ankastre uçta en büyük T = tL). φ = ∫₀ᴸ T(x)dx/(GJ) = (t/(GJ))·L²/2 = **tL²/(2GJ)**. Bu, toplam momentin (tL) tek bir noktada uçta etkimesi durumundaki φ = tL²/(GJ) değerinin **yarısıdır**. En büyük kayma gerilmesi ankastrede: τ_max = tL·c/J. Puanlama: T(x) 2, integral 3, karşılaştırma 1, τ_max 1. {{neden: Doğrusal iç tork dağılımını mil boyunca integralle ¦ Ankastre uçtaki maksimum torku burulma gerilmesi formülüne yerleştir}}
> Matkap ucu ve sürtünmeli kazık burulması bu modele örnektir.

? klasik
İçi boş bir mil (d_o = 80 mm) ile dolu bir mil (d = 80 mm) aynı malzemeden yapılmıştır. İçi boş milin iç çapı ne olmalıdır ki ağırlığı dolu milin yarısı olsun? Bu durumda iki milin taşıyabileceği en büyük torkları karşılaştırınız.
= Kütle ∝ alan: (80² − d_i²) = 80²/2 ⇒ d_i² = 3200 ⇒ **d_i ≈ 56,6 mm**. Taşınabilecek tork T = τ_emJ/c, c aynı (40 mm) ⇒ T oranı = J oranı: J_boş/J_dolu = (80⁴ − 56,6⁴)/80⁴ = 1 − (56,6/80)⁴ = 1 − 0,25 = **0,75**. Yani yarı ağırlıktaki boru, dolu milin **%75'i** kadar tork taşır. Puanlama: d_i 3, J oranı 3, yorum 1. {{neden: Boru alanını dolu mil alanının yarısına eşitleyip sabitleri sadeleştir ¦ Denklemden d_i kareyi yalnız bırak ¦ Karekök alarak iç çapı bul ¦  ¦ Dış yarıçaplar eşit olduğundan tork oranını J oranıyla bul}}
> (d_i/d_o)² = 0,5 ⇒ (d_i/d_o)⁴ = 0,25. {{neden: Yarı ağırlık için alan oranını yarıya eşitle ¦ İki tarafın karesini al, atalet oranı için dördüncü kuvvet gerekir}}

? klasik
Bir motor 30 kW gücü 1800 dev/dk'da 1:4 oranlı dişli kutusu üzerinden bir çıkış miline aktarıyor. Her iki mil için emniyetli kayma gerilmesi 50 MPa'dır. Giriş ve çıkış millerinin gerekli dolu çaplarını bulunuz.
= Giriş: ω₁ = 2π·1800/60 = 188,5 rad/s ⇒ T₁ = 30 000/188,5 ≈ 159,2 N·m ⇒ d₁³ = 16·159 200/(π·50) ≈ 16 215 ⇒ **d₁ ≈ 25,3 mm**. Çıkış: n₂ = 450 dev/dk, T₂ = 4T₁ ≈ 636,6 N·m ⇒ d₂³ = 16·636 600/(π·50) ≈ 64 845 ⇒ **d₂ ≈ 40,2 mm**. Oran d₂/d₁ = 4^(1/3) ≈ 1,59. Puanlama: T₁ 2, d₁ 2, T₂ 1, d₂ 2. {{neden: Devir sayısını açısal hıza çevir ¦ Gücü açısal hıza bölerek giriş torkunu bul ¦ Dolu mil kayma gerilmesi formülünden çapın küpünü çek ¦ Küp kökü alarak giriş milinin çapını bul ¦ Giriş devrini dişli oranına böl, giriş torkunu çarp ¦ Aynı kayma gerilmesi sınırıyla çıkış çapının küpünü yaz ¦ Küp kökü alarak çıkış milinin çapını bul ¦ Çapların torkun küp köküyle orantılı olduğunu doğrula}}
> Yavaş dönen çıkış mili daha kalın olmak zorundadır.

? klasik
Yarıçapı r_A = 60 mm olan A dişlisi, uzunluğu 1 m ve çapı 40 mm olan bir milin ucunda; r_B = 120 mm olan B dişlisi ise uzunluğu 1,2 m ve çapı 50 mm olan ikinci bir milin ucundadır. İkinci milin diğer ucuna 1,2 kN·m tork uygulanıyor; birinci milin öbür ucu ankastredir. G = 80 GPa. İkinci milin serbest ucunun dönme açısını bulunuz.
= Dişli temas kuvveti F = 1200/0,12 = 10 000 N ⇒ birinci mildeki tork T₁ = F·r_A = **600 N·m**. Birinci mil burulması: J₁ = π·40⁴/32 = 251 327 mm⁴ ⇒ φ_A = 600 000·1000/(80 000·251 327) ≈ 0,02984 rad. Dişli ilişkisi: φ_B = φ_A·r_A/r_B = 0,02984·0,5 = 0,01492 rad. İkinci mil burulması: J₂ = π·50⁴/32 = 613 592 mm⁴ ⇒ φ₂ = 1,2×10⁶·1200/(80 000·613 592) ≈ 0,02934 rad. Serbest uç: φ = φ_B + φ₂ ≈ **0,0443 rad ≈ 2,54°**. Puanlama: F ve T₁ 2, φ_A 1,5, dişli oranı 1,5, φ₂ 1, toplam 1. {{neden: İkinci mildeki torku B yarıçapına bölerek temas kuvvetini bul ¦ Temas kuvvetini A yarıçapıyla çarpıp birinci mil torkunu bul ¦ Dolu dairesel kesit için kutupsal atalet momentini yaz ¦ Burulma açısı bağıntısıyla birinci milin dönmesini bul ¦ Dişlilerin temas noktasında eşit yay uzunluğundan φ_B'yi bul ¦ İkinci milin kutupsal atalet momentini yaz ¦ İkinci milin kendi burulma açısını bul ¦ B dişlisinin dönmesiyle ikinci milin burulmasını topla}}
> Dişli sistemlerinde açı aktarımı yarıçap oranıyla yapılır.

? klasik
Bir otomobilin kardan mili içi boş çelik borudur (d_o = 75 mm, t = 3 mm, G = 80 GPa, L = 1,4 m). Motor 300 N·m tork üretir ve vites oranı birinci viteste 3,5'tir. Mildeki en büyük kayma gerilmesini ve dönme açısını bulunuz. Emniyetli gerilme 100 MPa ise mil yeterli midir?
= Kardan mildeki tork T = 300·3,5 = **1050 N·m**. d_i = 75 − 6 = 69 mm. J = π(75⁴ − 69⁴)/32 = π(31 640 625 − 22 667 121)/32 ≈ 880 980 mm⁴. τ_max = 1,05×10⁶·37,5/880 980 ≈ **44,7 MPa** < 100 MPa ⇒ **yeterli** (n ≈ 2,2). φ = 1,05×10⁶·1400/(80 000·880 980) ≈ **0,0209 rad ≈ 1,2°**. Puanlama: tork 1, J 2, τ 2, φ 1, yorum 1. {{neden: Motor torkunu vites oranıyla çarp ¦ Dış çaptan iki cidar kalınlığını çıkararak iç çapı bul ¦ İçi boş daire için kutupsal atalet momentini yaz ¦ Dış yarıçapla en büyük kayma gerilmesini bul ve sınırla karşılaştır ¦ Emniyetli gerilme aşılmadığı için milin güvenli olduğunu belirt ¦ Burulma açısı formülüyle toplam dönmeyi bul ve dereceye çevir}}
> İnce cidarlı borularda ayrıca yerel burkulma kontrol edilir.

? klasik
Dolu dairesel bir mil için T = 16 kN·m ve τ_em = 80 MPa'dır. İçi boş bir mil d_i/d_o = 0,8 oranıyla tasarlanacaktır. Dolu ve içi boş mil çaplarını bulup kütle oranını hesaplayınız.
= Dolu: d³ = 16T/(πτ) = 16·16×10⁶/(π·80) ≈ 1,0186×10⁶ ⇒ **d ≈ 100,6 mm**. İçi boş: τ = 16T/[πd_o³(1 − k⁴)], k = 0,8 ⇒ 1 − 0,4096 = 0,5904 ⇒ d_o³ = 1,0186×10⁶/0,5904 ≈ 1,7253×10⁶ ⇒ **d_o ≈ 119,9 mm**, **d_i ≈ 95,9 mm**. Kütle oranı = d_o²(1 − k²)/d² = 119,9²·0,36/100,6² ≈ 5175/10 120 ≈ **0,51** ⇒ boru yaklaşık **yarı ağırlıktadır**. Puanlama: dolu çap 2, boru çapları 3, kütle oranı 2. {{neden: Dolu mil kayma gerilmesi bağıntısından çapın küpünü çek ¦ Küp kökü alarak dolu mil çapını bul ¦ İçi boş milde kayma gerilmesini çap oranı k cinsinden yaz ¦ Çap oranının dördüncü kuvvetini birden çıkar ¦ Dolu mil sonucunu bu katsayıya bölerek dış çapın küpünü bul ¦ Küp kökten dış çapı, k ile çarparak iç çapı bul ¦ Aynı malzeme ve boyda kütle oranını kesit alanları oranından yaz ¦ }}
> Çap büyüse de malzemenin dışa taşınması büyük kazanç sağlar.

? klasik
Bir burulma deneyinde 12 mm çaplı, 200 mm ölçüm boylu numuneye 40 N·m tork uygulandığında dönme açısı 2,81° ölçülmüştür. Kayma modülünü bulunuz. Malzemenin E = 200 GPa olduğu biliniyorsa Poisson oranı nedir?
= J = π·12⁴/32 ≈ 2035,8 mm⁴. φ = 2,81° = 0,04904 rad. G = TL/(Jφ) = 40 000·200/(2035,8·0,04904) ≈ **80,1 GPa**. G = E/[2(1 + ν)] ⇒ ν = E/(2G) − 1 = 200/160,2 − 1 ≈ **0,25**. Puanlama: J 1, radyan dönüşümü 1, G 3, ν 2. {{neden: Dolu numunenin kutupsal atalet momentini yaz ¦ Ölçülen dönme açısını radyana çevir ¦ Burulma açısı bağıntısından kayma modülü G'yi çek ¦ İzotrop malzeme için elastik sabitler arasındaki ilişkiyi yaz ¦ Bağıntıdan Poisson oranı ν'yü çek}}
> Malzeme sabitleri arasındaki ilişki deney sonuçlarını kontrol etmek için de kullanılır.

? klasik
50 mm çaplı, 1,5 m uzunluğunda çelik bir mil (G = 80 GPa) 2 kN·m tork iletmektedir. Milin dönme açısını (derece) ve dış yüzeydeki kayma şekil değiştirmesini bulunuz.
= J = π·50⁴/32 = 613 592 mm⁴. φ = TL/(GJ) = 2×10⁶·1500/(80 000·613 592) ≈ **0,0611 rad ≈ 3,50°**. γ_max = cφ/L = 25·0,0611/1500 ≈ **1,02×10⁻³ rad** (kontrol: τ_max/G = 81,5/80 000 ≈ 1,02×10⁻³ ✓). Puanlama: J 1, φ 3, derece 1, γ 2. {{neden: Dolu milin kutupsal atalet momentini yaz ¦ Burulma açısını bul ve dereceye çevir ¦ Dış yarıçap ve dönme açısıyla kayma şekil değiştirmesini bul}}
> İki yol aynı sonucu vermelidir.

? klasik
Dişli oranının (r_B/r_A) torku ve açısal hızı nasıl etkilediğini güç korunumu ile açıklayınız. A dişlisi 1200 dev/dk'da 100 N·m tork iletiyorsa, r_B/r_A = 2,5 olan B dişlisinin devrini ve torkunu bulunuz.
= Temas noktasında kuvvet ortak ve çevresel hız eşittir: r_Aω_A = r_Bω_B ⇒ ω_B = ω_A·r_A/r_B; T_B = F·r_B = T_A·r_B/r_A. Böylece P = T_Aω_A = T_Bω_B (kayıpsız güç korunur). n_B = 1200/2,5 = **480 dev/dk**, T_B = 100·2,5 = **250 N·m**. Güç: 100·125,66 ≈ 12,57 kW = 250·50,27 ✓. Puanlama: ilişkiler 3, sonuçlar 2×1,5, güç kontrolü 1. {{neden:  ¦ Çevresel hız eşitliğinden B dişlisinin açısal hızını çek ¦ Ortak temas kuvvetiyle B dişlisinin torkunu T_A cinsinden yaz ¦ Tork ve açısal hız ifadelerini çarparak güç korunumunu göster ¦ A'nın devrini dişli oranına böl, torkunu dişli oranıyla çarp ¦ Her iki dişlide tork ile açısal hızı çarpıp gücü doğrula}}
> Büyük dişli yavaş ama yüksek torkla döner.

? klasik
İçi boş bir milin (d_o = 80 mm, d_i = 60 mm) emniyetli kayma gerilmesi 60 MPa'dır. Taşıyabileceği en büyük torku bulunuz. Aynı malzemeden aynı kütleli dolu milin taşıyabileceği torkla karşılaştırınız.
= J = π(80⁴ − 60⁴)/32 = π·28 000 000/32 ≈ 2,749×10⁶ mm⁴. T = τJ/c = 60·2,749×10⁶/40 ≈ **4,12 kN·m**. Aynı kütle ⇒ aynı alan: d² = 80² − 60² = 2800 ⇒ d ≈ 52,9 mm ⇒ T_dolu = 60·π·52,9³/16 ≈ **1,74 kN·m**. Boru yaklaşık **2,4 kat** fazla tork taşır. Puanlama: J 2, T 2, eşdeğer çap 1, T_dolu 1, yorum 1. {{neden: İçi boş milin kutupsal atalet momentini yaz ¦ Emniyetli kayma gerilmesi ve dış yarıçapla en büyük torku bul ¦  ¦ Aynı malzeme ve boyda kesit alanlarını eşitleyip d'nin karesini bul ¦ Karekök alarak eşdeğer dolu mil çapını bul ¦ Dolu milin taşıyabileceği en büyük torku yaz}}
> Malzemeyi dışa taşımak burulma kapasitesini büyük ölçüde artırır.
