# 13. Hafta: Alternatif Akım Devreleri

## kolay

? coktan
Şebeke gerilimi 220 V (rms) ise tepe değeri yaklaşık nedir?
* 311 V
- 156 V
- 220 V
- 440 V
- 380 V
> V_m = V_rms√2. {{neden: Etkin gerilim ile tepe gerilim arasındaki bağıntıyı yaz}}

? coktan
Bir bobinin indüktif reaktansı frekansla nasıl değişir?
- Frekansla ters orantılı azalır
* Frekansla doğru orantılı artar
- Frekanstan bağımsızdır
- Frekansın karesiyle artar
- Sıfırdır
> X_L = ωL. {{neden: İndüktif reaktans tanımını yaz}}

? coktan
Saf kondansatörlü AC devresinde gerilim ile akım arasındaki faz ilişkisi nedir?
- Aynı fazda
- Gerilim 90° önde
* Gerilim 90° geride (akım önde)
- 180° zıt fazda
- 45° fark
> Kondansatörde akım gerilimden önce gelir.

? coktan
Seri RLC devresinde rezonans koşulu hangisidir?
- R = X_L
- R = X_C
- Z = 0
* X_L = X_C
- X_L = 0
> Reaktanslar birbirini götürür.

? coktan
İdeal bir transformatörde primer 1100, sekonder 60 sarımlıysa 220 V'luk primer gerilimi sekonderde kaç volt olur?
- 6 V
- 24 V
- 4033 V
- 60 V
* 12 V
> V_s = V_p N_s/N_p. {{neden: İdeal transformatör gerilim-sarım oranı bağıntısını yaz}}

? dy
İdeal bir bobin AC devresinde ortalama güç harcamaz.
= doğru
> Enerjiyi alıp geri verir; cos 90° = 0.

? klasik
Türkiye'deki şebeke gerilimi 220 V (rms), 50 Hz'dir. (a) Gerilimin tepe değerini ve açısal frekansını yazınız; v(t) ifadesini oluşturunuz. (b) 100 Ω'luk bir ısıtıcıdan geçen rms akımı ve ortalama gücü bulunuz. (c) Akımın tepe değeri nedir?
= (a) V_m = 220√2 ≈ 311 V, ω = 2π · 50 ≈ 314 rad/s ⇒ v(t) = 311 sin(314t) V. (b) I_rms = 2,2 A; P = V_rmsI_rms = 484 W. (c) I_m = 2,2√2 ≈ 3,11 A. Puanlama: (a) 4, (b) 4, (c) 2. {{neden: Etkin değerden tepe gerilimi, frekanstan açısal frekansı bul ¦ Tepe gerilim ve açısal frekansı sinüsoidal gerilim ifadesine yerleştir ¦ Ohm yasasıyla etkin gerilimi ısıtıcı direncine böl ¦ Dirençli yükte ortalama gücü etkin gerilim ve akım çarpımından bul ¦ Etkin akımı karekök iki ile çarparak tepe akıma geç}}
> Güç hesabında rms değerler kullanılınca DC formülleri aynen geçerlidir.

? klasik
L = 0,1 H'lik bir bobin ve C = 10 µF'lık bir kondansatörün 50 Hz ve 5 kHz'deki reaktanslarını hesaplayınız. Bu sonuçlara göre bobin ve kondansatörün "alçak frekanslı" ve "yüksek frekanslı" sinyallere karşı davranışını yorumlayınız.
= X_L = 2πfL: 50 Hz ⇒ 31,4 Ω; 5 kHz ⇒ 3142 Ω. X_C = 1/(2πfC): 50 Hz ⇒ 318 Ω; 5 kHz ⇒ 3,18 Ω. Bobin yüksek frekansları engeller, alçak frekansları (ve DC'yi) geçirir; kondansatör alçak frekansları (DC'yi tamamen) engeller, yüksek frekansları geçirir. Hoparlör ayırıcılarında (crossover) tiz hoparlöre seri kondansatör, bas hoparlöre seri bobin konur. Puanlama: dört reaktans 6, yorum 4. {{neden: İndüktif reaktans formülünü yazıp ilk frekansı seç ¦ İlk frekansı yerine koyup ikinci frekansa geç ¦ İkinci X_L değerini bulup kapasitif reaktans formülüne geç ¦ İlk frekansı X_C formülüne koyup ikinci frekansa geç}}
> Frekansa bağlı bu davranış, tüm elektronik filtrelerin temelidir.

? klasik
R = 40 Ω, L = 0,3 H, C = 50 µF'lık seri RLC devresi 220 V (rms), 50 Hz'lik kaynağa bağlıdır. (a) Reaktansları ve empedansı, (b) rms akımı ve faz açısını bulunuz. Devre indüktif mi kapasitif mi?
= (a) X_L = 2π · 50 · 0,3 ≈ 94,2 Ω; X_C = 1/(2π · 50 · 50 × 10⁻⁶) ≈ 63,7 Ω; Z = √(40² + 30,5²) ≈ 50,4 Ω. (b) I = 220/50,4 ≈ 4,37 A; tan φ = 30,5/40 ⇒ φ ≈ 37,4°. X_L > X_C ⇒ indüktif (akım gerilimin gerisinde). Puanlama: (a) 5, (b) 3, tür 2. {{neden: İndüktif reaktans formülünde frekans ve L değerini yerine koy ¦ Kapasitif reaktans formülünde frekans ve C değerini yerine koy ¦ Seri RLC empedans formülünde R ve net reaktansı kullan ¦ AC Ohm yasasıyla kaynak gerilimini empedansa böl ¦ Faz açısı tanjantını net reaktansın dirence oranından yaz ¦ Ters tanjant alarak faz açısını derece cinsinden bul ¦ İndüktif ve kapasitif reaktans büyüklüklerini karşılaştır ¦ X_L daha büyük olduğundan devrenin karakterini belirle}}
> Empedans, reaktansların farkıyla hesaplanır; toplamıyla değil.

? klasik
Bir ideal transformatörün primerinde 1100 sarım vardır ve 220 V'a bağlıdır. (a) 12 V çıkış için sekonder sarım sayısını, (b) sekonderden 2 A çekildiğinde primer akımını, (c) aktarılan gücü bulunuz. (d) Transformatörün neden DC ile çalışmadığını açıklayınız.
= (a) N_s = N_p · V_s/V_p = 1100 · 12/220 = 60. (b) I_p = I_sV_s/V_p = 2 · 12/220 ≈ 0,109 A. (c) P = 24 W. (d) Sekonderde emk, primer akımının değişmesinden doğan akı değişimiyle indüklenir (Faraday); DC'de akı sabittir, emk indüklenmez (ayrıca primer yalnızca küçük direnciyle akım sınırlar, aşırı ısınır). Puanlama: (a) 3, (b) 3, (c) 1, (d) 3. {{neden: İdeal transformatör gerilim-sarım oranı bağıntısından N_s değerini çek ¦ Güç korunumundan primer ve sekonder akım-gerilim eşitliğini kullan ¦ Sekonder gerilim ile sekonder akımı çarparak gücü bul}}
> Gerilimi düşüren transformatör akımı aynı oranda artırır.

? klasik
Seri RLC devresinde rezonans frekansının f₀ = 1/(2π√(LC)) olduğunu gösteriniz. L = 0,3 H, C = 50 µF, R = 40 Ω için rezonans frekansını, rezonanstaki empedansı ve akımı (220 V rms) bulunuz.
= Rezonansta X_L = X_C ⇒ ωL = 1/(ωC) ⇒ ω₀ = 1/√(LC) ⇒ f₀ = 1/(2π√(LC)). Sayısal: √(0,3 · 5 × 10⁻⁵) = √(1,5 × 10⁻⁵) ≈ 3,873 × 10⁻³ ⇒ f₀ ≈ 41,1 Hz. Z = R = 40 Ω; I = 220/40 = 5,5 A. Puanlama: türetme 3, f₀ 3, Z ve I 4. {{neden: Rezonans koşulu olarak reaktansları birbirine eşitle ¦ Reaktansların açısal frekans cinsinden tanımlarını yaz ¦ Eşitlikten ω₀ açısal frekansını çek ¦ Açısal frekansı iki pi sayısına bölerek f₀ ifadesine geç ¦ Paydadaki karekök LC çarpımının sayısal değerini bul ¦ Bulunan karekök değerini rezonans frekansı formülünde yerine koy ¦ Rezonansta net reaktans sıfırlandığından empedansı dirence eşitle ¦ Ohm yasasıyla kaynak gerilimini rezonans empedansına böl}}
> Rezonansta devre saf direnç gibi davranır; akım en büyük değerindedir.

? klasik
AC'de etkin (rms) değer kavramını açıklayınız. v(t) = V_m sin ωt için V_rms = V_m/√2 olduğunu, bir dirençteki ortalama gücü hesaplayarak gösteriniz.
= rms değer, aynı dirençte aynı ortalama gücü üretecek DC değeridir. P(t) = v²/R = (V_m²/R) sin²ωt; bir periyotta sin²'nin ortalaması 1/2 ⇒ P_ort = V_m²/(2R). DC eşdeğeri: V_rms²/R = V_m²/(2R) ⇒ V_rms = V_m/√2. Puanlama: tanım 3, türetme 5, sonuç 2. {{neden: Anlık gücü yazıp sinüs karenin bir periyottaki ortalamasını al ¦ Ortalama değeri anlık güç ifadesinde yerine koy ¦ Ortalama AC gücünü eşdeğer DC gücüne eşitle ¦ R dirençlerini sadeleştirip iki tarafın karekökünü al}}
> Kare dalga gibi farklı biçimlerde rms/tepe oranı farklıdır (kare dalgada 1).

## orta

? coktan
R = 40 Ω, L = 0,3 H, C = 50 µF devresinin 50 Hz'deki empedansı yaklaşık nedir?
* 50,4 Ω
- 40 Ω
- 198 Ω
- 30,5 Ω
- 158 Ω
> √(40² + (94,2 − 63,7)²).

? coktan
R = 40 Ω, L = 0,3 H, C = 50 µF devresinin rezonans frekansı yaklaşık nedir?
- 50 Hz
* 41 Hz
- 61 Hz
- 26 Hz
- 100 Hz
> 1/(2π√(LC)).

? coktan
Seri RLC devresinde (220 V, R = 40 Ω, Z ≈ 50,4 Ω) güç faktörü yaklaşık nedir?
- 0,5
- 0,6
* 0,79
- 0,95
- 1
> R/Z.

? coktan
Seri RLC devresinde elemanlar üzerindeki rms gerilimlerin cebirsel toplamı kaynak geriliminden neden büyük olabilir?
- Ölçü aletleri hatalıdır
- Enerji korunmaz
- Rezonans olmuştur
* Gerilimler farklı fazlardadır; vektörel olarak toplanırlar
- Direnç negatiftir
> V_L ve V_C zıt fazlıdır.

? coktan
Kalite faktörü Q = ω₀L/R büyük olan bir RLC devresinin rezonans eğrisi nasıldır?
- Geniş ve basık
- Düz
- İki tepeli
- Rezonans yoktur
* Dar ve sivri
> Seçicilik artar.

? dy
Güç faktörü düşük olan bir yük, aynı gerçek gücü çekmek için daha büyük akım çeker.
= doğru
> I = P/(V cos φ). {{neden: Gerçek güç formülünden akımı çek}}

? klasik
R = 40 Ω, L = 0,3 H, C = 50 µF'lık seri RLC devresinde (220 V, 50 Hz; I ≈ 4,37 A) her elemanın üzerindeki rms gerilimi bulunuz. Bu gerilimlerin cebirsel toplamını kaynak gerilimiyle karşılaştırınız ve fazör diyagramıyla açıklayınız.
= V_R = IR ≈ 175 V; V_L = IX_L ≈ 412 V; V_C = IX_C ≈ 278 V. Cebirsel toplam ≈ 865 V ≫ 220 V. Fazörde V_R akımla aynı fazda, V_L 90° önde, V_C 90° geride; V_L ve V_C zıt yönlüdür ⇒ net reaktif bileşen 412 − 278 = 134 V. Toplam: √(175² + 134²) ≈ 220 V ✓. Puanlama: gerilimler 4, karşılaştırma 2, fazör açıklaması 4. {{neden: Direnç üzerindeki gerilimi akım ile direncin çarpımından bul ¦ Bobin üzerindeki gerilimi akım ile indüktif reaktansın çarpımından bul ¦  ¦ Zıt reaktif gerilimleri çıkarıp V_R ile Pisagor bağıntısını uygula}}
> Rezonansa yakın devrelerde bobin ve kondansatör üzerindeki gerilimler kaynaktan çok daha büyük olabilir; yalıtım buna göre seçilmelidir.

? klasik
Seri RLC devresinde (220 V, 50 Hz, R = 40 Ω, L = 0,3 H, C = 50 µF) (a) güç faktörünü ve ortalama gücü, (b) kaynaktan çekilen görünür gücü (V_rmsI_rms) bulunuz. (c) Rezonans frekansında güç ne olur?
= I ≈ 4,37 A, Z ≈ 50,4 Ω. (a) cos φ = R/Z ≈ 0,794; P = I²R ≈ 4,37² · 40 ≈ 764 W (= VI cos φ ✓). (b) S = VI ≈ 961 VA. (c) Rezonansta I = 5,5 A, cos φ = 1 ⇒ P = 220 · 5,5 = 1210 W. Puanlama: (a) 4, (b) 2, (c) 4. {{neden:  ¦ Güç faktörünü direncin empedansa oranından bul ¦ Ortalama gücü dirençte harcanan güç formülüyle bul ¦ Görünür gücü etkin gerilim ile akımın çarpımından bul ¦ Rezonans akımını ve faz açısı sıfırken güç faktörünü yaz ¦ Güç faktörü bir olduğundan ortalama gücü V ile I çarpımından bul}}
> Görünür güç ile gerçek güç arasındaki fark, devrede ileri-geri gidip gelen reaktif güçtür.

? klasik
Bir fabrikada 220 V, 50 Hz'te çalışan bir motor 2 kW gerçek güç çekmekte ve güç faktörü 0,7'dir (indüktif). (a) Motorun çektiği akımı, (b) güç faktörünü 1'e çıkarmak için paralel bağlanacak kondansatörün sığasını, (c) düzeltme sonrası hattan çekilen akımı bulunuz.
= (a) I = P/(V cos φ) = 2000/(220 · 0,7) ≈ 13 A. (b) φ = arccos 0,7 ≈ 45,6°; reaktif güç Q = P tan φ ≈ 2000 · 1,02 ≈ 2040 VAR. Kondansatörün sağlaması gereken: Q = V²ωC ⇒ C = 2040/(220² · 314,16) ≈ 1,34 × 10⁻⁴ F = 134 µF. (c) I = 2000/220 ≈ 9,1 A (≈ %30 azalma). Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Gerçek güç formülünden motorun çektiği akımı çek ¦ Güç faktörünün ters kosinüsüyle faz açısını bul ¦ Güç üçgeninden motorun çektiği reaktif gücü yaz ¦ Paralel kondansatörün ürettiği reaktif güç formülünü yaz ¦ Reaktif güç eşitliğinden C sığasını çekip verileri yerine koy ¦ Güç faktörü bir olduğunda P değerini V'ye bölerek yeni akımı bul}}
> Kompanzasyon, hat kayıplarını ve elektrik şirketinin reaktif enerji cezalarını azaltır.

? klasik
Bir radyo alıcısının ayar devresinde L = 0,25 mH'lik bobin ve R = 5 Ω'luk direnç bulunmaktadır. (a) 1 MHz'lik istasyonu dinlemek için gereken sığayı, (b) devrenin kalite faktörünü ve yaklaşık bant genişliğini (Δf = f₀/Q) bulunuz.
= (a) C = 1/(4π²f₀²L) = 1/(4π² · 10¹² · 2,5 × 10⁻⁴) ≈ 1,01 × 10⁻¹⁰ F ≈ 101 pF. (b) Q = ω₀L/R = 2π · 10⁶ · 2,5 × 10⁻⁴/5 ≈ 314; Δf ≈ 10⁶/314 ≈ 3,2 kHz. Puanlama: (a) 4, (b) Q 3, bant 3. {{neden: Rezonans frekansı formülünden C sığasını çekip verileri yerine koy ¦ Seri RLC kalite faktörü formülüne verilen değerleri yerleştir ¦ Verilen bant genişliği formülünde f₀ değerini Q'ya böl}}
> Bant genişliği komşu istasyonların (AM'de ≈ 9–10 kHz aralıklı) ayrılabilmesini sağlar.

? klasik
Bir direnç (R = 30 Ω) ile bir kondansatör (C = 80 µF) seri bağlanıp 120 V (rms), 60 Hz'lik kaynağa bağlanıyor. (a) Empedansı, (b) akımı, (c) faz açısını ve akımın gerilime göre önde mi geride mi olduğunu, (d) ortalama gücü bulunuz.
= X_C = 1/(2π · 60 · 80 × 10⁻⁶) ≈ 33,2 Ω. (a) Z = √(30² + 33,2²) ≈ 44,7 Ω. (b) I ≈ 120/44,7 ≈ 2,68 A. (c) tan φ = −33,2/30 ⇒ φ ≈ −47,9°: akım gerilimden önde (kapasitif). (d) P = I²R ≈ 7,2 · 30 ≈ 216 W. Puanlama: (a) 3, (b) 2, (c) 3, (d) 2. {{neden: Kapasitif reaktans formülüne frekans ve C değerini yerleştir ¦ Seri RC empedans formülünde R ve X_C değerlerini kullan ¦ AC Ohm yasasıyla kaynak gerilimini empedansa böl ¦ Kapasitif devrede faz açısı tanjantını eksi X_C bölü R olarak yaz ¦ Ters tanjant alarak faz açısını bul ve işaretini yorumla ¦ Ortalama gücü yalnızca dirençte harcanan güçten bul}}
> RC devresinde akım önde, RL devresinde geridedir.

## zor

? coktan
Güç faktörü 0,7 olan 2 kW'lık motorun (220 V, 50 Hz) güç faktörünü 1'e çıkarmak için gereken paralel kondansatör yaklaşık nedir?
* 134 µF
- 13 µF
- 67 µF
- 268 µF
- 1,34 mF
> Q = P tan φ, C = Q/(V²ω). {{neden: Reaktif güçten gerekli paralel sığa formülünü yaz}}

? coktan
L = 0,25 mH ile 1 MHz'e ayarlanmak için gereken sığa yaklaşık nedir?
- 10 pF
* 100 pF
- 1 nF
- 10 nF
- 1 pF
> C = 1/(4π²f²L). {{neden: Rezonans frekansı formülünden C sığasını çek}}

? coktan
Seri RLC devresinde frekans rezonans frekansının altına düşürülürse devre nasıl davranır?
- İndüktif
- Saf dirençli
* Kapasitif (akım gerilimden önde)
- Akım sıfır olur
- Empedans azalır
> Düşük frekansta X_C > X_L.

? coktan
Kare dalga (±V₀) gerilimin rms değeri nedir?
- V₀/√2
- V₀/2
- √2 V₀
* V₀
- 0
> V² her an V₀²'dir.

? coktan
Bir transformatörde sekondere bağlı R yükü primerden bakınca hangi direnç gibi görünür (N_p/N_s = n)?
- R/n
- nR
- R/n²
- R
* n²R
> Empedans dönüşümü: R' = (N_p/N_s)²R.

? dy
Seri RLC devresinde rezonansta kaynak gerilimi ile akım aynı fazdadır.
= doğru
> Z = R, φ = 0. {{neden: Rezonansta reaktanslar birbirini sıfırladığından faz açısı sıfır olur}}

? klasik
Seri RLC devresinde kalite faktörünün Q = ω₀L/R = (1/R)√(L/C) olduğunu gösteriniz. Rezonansta bobin üzerindeki gerilimin kaynak geriliminin Q katı olduğunu kanıtlayınız. L = 0,3 H, C = 50 µF, R = 40 Ω, V = 220 V için rezonansta V_L'yi hesaplayınız.
= ω₀ = 1/√(LC) ⇒ ω₀L/R = L/(R√(LC)) = (1/R)√(L/C). Rezonansta I = V/R ⇒ V_L = IX_L = (V/R)ω₀L = QV (V_C de aynı). Sayısal: Q = (1/40)√(0,3/5 × 10⁻⁵) = (1/40) · 77,46 ≈ 1,94 ⇒ V_L ≈ 1,94 · 220 ≈ 426 V. Puanlama: Q ifadesi 3, ispat 4, sayısal 3. {{neden: Seri RLC rezonans açısal frekansını yaz ¦ Kalite faktörü ifadesinde ω₀ değerini yerine koyup sadeleştir ¦ Rezonansta empedans R olduğundan Ohm yasasını yaz ¦ Bobin geriliminde rezonans akımını koyup Q tanımını kullan ¦ Türetilen Q formülünde verilen devre elemanlarını yerine koy ¦ Kanıtlanan bağıntıda Q ile kaynak gerilimini çarp}}
> Yüksek Q'lu devrelerde rezonans, kaynak geriliminin çok üstünde gerilimler oluşturabilir.

? klasik
Sinyal kaynağının iç direnci r = 800 Ω'dur ve 8 Ω'luk bir hoparlöre en büyük gücü aktarmak istenmektedir. (a) Doğrudan bağlantıda hoparlöre aktarılan gücün, en büyük mümkün güce oranını bulunuz. (b) Gücün en büyük olması için kullanılacak transformatörün sarım oranını bulunuz.
= (a) Kaynak emk'sı ε için P = ε²R/(R + r)². Doğrudan: P = ε² · 8/808². En büyük güç (R = r): ε²/(4r) = ε²/3200. Oran = (8/808²) · 3200 ≈ 0,0392 (≈ %3,9). (b) Primerden görülen direnç n²R = r ⇒ n² = 800/8 = 100 ⇒ N_p/N_s = 10. Puanlama: (a) 5, (b) 5. {{neden: Seri devre akımından yük direncinde harcanan gücü yaz ¦ Güç formülünde hoparlör ve kaynak dirençlerini yerine koy ¦ En büyük güç aktarımı koşulunda R yerine r yaz ¦ Doğrudan bağlantı gücünü en büyük mümkün güce böl ¦ Empedans uyumu için yansıtılan direnci kaynak iç direncine eşitle ¦ Eşitlikten sarım oranının karesini çek ¦ İki tarafın karekökünü alarak sarım oranını bul}}
> Bu "empedans uydurma" işlemi eski lambalı amplifikatörlerde çıkış transformatörüyle yapılırdı.

? klasik
Bir RL devresi (R = 20 Ω, L = 50 mH) değişken frekanslı 10 V (rms) kaynağa bağlıdır. (a) Akımın, DC değerinin 1/√2'sine düştüğü frekansı (köşe frekansı) bulunuz. (b) Bu frekansta faz açısını ve dirençteki gücü hesaplayınız. (c) Devrenin bir alçak geçiren filtre gibi davrandığını açıklayınız.
= (a) I = V/√(R² + (ωL)²); I = (V/R)/√2 ⇒ ωL = R ⇒ ω = R/L = 400 rad/s ⇒ f ≈ 63,7 Hz. (b) φ = 45°; P = I²R = (10/(20√2))² · 20 = 0,125 · 20 = 2,5 W (DC'deki 5 W'ın yarısı). (c) Düşük frekansta X_L küçük, akım (ve direnç gerilimi) büyük; yüksek frekansta X_L büyür ve akımı bastırır ⇒ direnç üzerindeki çıkış alçak frekansları geçirir. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Seri RL devresinde akımı empedans cinsinden yaz ¦ Akımın DC değerinin karekök ikide birine düşme koşulunu yaz ¦ İki akım ifadesini eşitleyip paydaları karşılaştır ¦ Eşitlikten köşe açısal frekansını çek ¦ Açısal frekansı iki pi sayısına bölerek frekansa geç ¦ Köşe frekansında ωL ile R eşit olduğundan faz açısını belirle ¦ Direnç gücü formülüne köşe frekansındaki akımı yerleştir ¦  ¦ Akım yalnızca düşük frekanslarda büyük olduğundan alçak geçiren özellik doğar}}
> Köşe frekansında güç yarıya iner (−3 dB noktası).

? klasik
Bir evdeki prizden (220 V, 50 Hz) aynı anda 1500 W'lık bir su ısıtıcısı (saf direnç) ve güç faktörü 0,8 (indüktif) olan 800 W'lık bir buzdolabı çalışmaktadır. (a) Her cihazın çektiği akımı, (b) toplam akımı (fazları dikkate alarak), (c) toplam güç faktörünü bulunuz.
= (a) Isıtıcı: I₁ = 1500/220 ≈ 6,82 A (aynı fazda). Buzdolabı: I₂ = 800/(220 · 0,8) ≈ 4,55 A, φ₂ = arccos 0,8 ≈ 36,9° geride. (b) Bileşenler: gerçek I₁ + I₂ cos φ₂ = 6,82 + 3,64 = 10,45 A; reaktif −I₂ sin φ₂ = −2,73 A ⇒ |I| = √(10,45² + 2,73²) ≈ 10,8 A (cebirsel toplam 11,4 A değil). (c) cos φ = 10,45/10,8 ≈ 0,967 (veya P_top/S = 2300/(220 · 10,8)). Puanlama: (a) 4, (b) 4, (c) 2. {{neden: Saf dirençte akımı aktif güç ve gerilim oranından bul ¦ Güç faktörünü kullanarak akımı ve indüktif faz açısını belirle ¦ Akımların gerilimle aynı fazdaki gerçek bileşenlerini topla ¦ İndüktif yükün gerilimden geri kalan reaktif akım bileşenini yaz ¦ Gerçek ve reaktif bileşenlere Pisagor teoremini uygulayarak toplam akımı bul ¦ Toplam gerçek akımı toplam akıma bölerek sistemin güç faktörünü bul}}
> Paralel AC yüklerde akımlar fazörel toplanır.

? klasik
Bir rüzgâr türbininin jeneratörü 690 V (rms) üretmekte, bu gerilim bir transformatörle 34,5 kV'a yükseltilip 20 km'lik bir hatla (toplam direnç 4 Ω) dağıtım merkezine iletilmektedir. Türbin gücü 2 MW'tır. (a) Transformatörün sarım oranını, (b) hat akımını ve hat kaybını bulunuz. (c) Gerilim yükseltilmeden 690 V ile iletilseydi kayıp ne olurdu?
= (a) N_s/N_p = 34.500/690 = 50. (b) I = P/V = 2 × 10⁶/34.500 ≈ 58 A; kayıp I²R ≈ 3364 · 4 ≈ 13,4 kW (%0,67). (c) I = 2 × 10⁶/690 ≈ 2899 A; I²R ≈ 3,36 × 10⁷ W > 2 MW: iletmek fiilen imkânsızdır (tüm güç hatta kaybolurdu). Puanlama: (a) 2, (b) 4, (c) 4. {{neden: İdeal transformatör gerilim oranından sarım oranını yaz ¦ Yüksek gerilimdeki hat akımını güç ve gerilim oranından bul ¦ Hat direncindeki Joule ısınma kaybını akımın karesiyle bul ¦ Gerilim yükseltilmeden çekilecek akımı güç ve jeneratör geriliminden bul}}
> AC'nin DC'ye karşı tarihî üstünlüğü, transformatörle gerilim dönüştürmenin kolaylığıdır.

## kolay

? klasik
0,2 H'lik ideal bir bobin 220 V (rms), 50 Hz'lik şebekeye bağlanıyor. (a) İndüktif reaktansı, (b) rms akımı, (c) bobinin harcadığı ortalama gücü bulunuz. (d) Aynı bobin 220 V'luk DC kaynağa bağlansaydı (ideal, direnci sıfır) ne olurdu?
= (a) X_L = 2π · 50 · 0,2 ≈ 62,8 Ω. (b) I = 220/62,8 ≈ 3,5 A. (c) Gerilim ve akım 90° faz farklı ⇒ P = VI cos 90° = 0. (d) DC'de X_L = 0; akımı sınırlayan yalnızca telin (ideal durumda sıfır) direnci olur ⇒ akım çok büyür, sargı yanar. Puanlama: (a) 3, (b) 3, (c) 2, (d) 2. {{neden: Frekans ve indüktansla bobinin indüktif reaktansını yaz ¦ Etkin gerilimi reaktansa bölerek AC devre akımını bul ¦ İdeal bobinde akımın gerilimden fazca geri kalma özelliğini belirt ¦ AC ortalama güç bağıntısında faz açısını yerine koy ¦ Sıfır reaktans ve ihmal edilen direnç nedeniyle aşırı akım sonucunu belirt}}
> Bobinler AC'de akımı sınırlamak için (balastlar, şok bobinleri) kullanılabilir.

? klasik
100 Ω'luk bir direnç 220 V (rms) şebekeye bağlıdır. (a) Anlık gücün en büyük ve en küçük değerlerini, (b) ortalama gücü bulunuz. (c) Anlık gücün frekansı şebeke frekansının kaç katıdır?
= (a) p(t) = (V_m²/R) sin²ωt; V_m ≈ 311 V ⇒ p_maks = 311²/100 ≈ 968 W, p_min = 0. (b) P_ort = V_rms²/R = 484 W (p_maks'ın yarısı). (c) sin²ωt = (1 − cos 2ωt)/2 ⇒ güç 2f = 100 Hz ile salınır. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Dirençte anlık gücü sinüzoidal gerilimin karesi cinsinden yaz ¦ Etkin gerilimden tepe gerilime geç ¦ Sinüs karesinin en büyük ve en küçük değerlerini kullanarak uç güçleri yaz ¦ Etkin gerilim tanımından ortalama gücü bul ¦ Yarım açı trigonometrik özdeşliğini uygula ¦ Kosinüs teriminin açısal frekansından anlık güç frekansını oku}}
> Akkor lambaların 100 Hz'de titrediği ancak ısıl atalet yüzünden fark edilmez.

## orta

? klasik
Bir bobin 12 V DC'ye bağlanınca 2 A, 12 V (rms) 50 Hz AC'ye bağlanınca 1,2 A çekmektedir. Bobinin direncini ve indüktansını bulunuz.
= DC'de yalnızca direnç: R = 12/2 = 6 Ω. AC'de Z = 12/1,2 = 10 Ω ⇒ X_L = √(Z² − R²) = √(100 − 36) = 8 Ω ⇒ L = X_L/(2πf) = 8/314,16 ≈ 25,5 mH. Puanlama: R 3, Z 2, X_L 3, L 2. {{neden: DC ve AC ölçümlerine Ohm yasasını uygulayarak R ve Z değerlerini bul ¦ Empedans üçgeninden indüktif reaktansı çek ¦ İndüktif reaktans tanımından L değerini yalnız bırak}}
> Gerçek bobinler seri R ve L olarak modellenir; DC ve AC ölçümleri ikisini ayırmayı sağlar.

## zor

? klasik
Bir şarj adaptöründeki transformatör 220 V'u 24 V'a düşürmekte ve %95 verimle çalışmaktadır. Çıkıştan 2 A çekilmektedir. (a) Çıkış gücünü ve giriş gücünü, (b) primer akımını, (c) ısıya dönüşen gücü bulunuz. (d) Gerçek transformatörlerde kayıpların başlıca kaynaklarını yazınız.
= (a) P_çıkış = 24 · 2 = 48 W; P_giriş = 48/0,95 ≈ 50,5 W. (b) I_p ≈ 50,5/220 ≈ 0,23 A (güç faktörü 1 varsayımıyla). (c) ≈ 2,5 W. (d) Sargılardaki I²R (bakır) kayıpları, çekirdekteki girdap akımları (lamine çekirdekle azaltılır) ve histerezis kayıpları, kaçak akı. Puanlama: (a) 3, (b) 2, (c) 2, (d) 3. {{neden: Sekonder gerilim ve akımını çarparak çıkış gücünü bul ¦ Verim tanımından giriş gücünü çek ¦ Giriş gücünü primer gerilimine bölerek primer akımını bul}}
> Büyük güç transformatörlerinin verimi %99'u aşabilir.
