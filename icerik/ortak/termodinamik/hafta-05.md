# 5. Hafta: Kapalı Sistemlerin Enerji Analizi

## kolay

? coktan
Hareketli sınır işi P-V diyagramında neye karşılık gelir?
- Eğrinin eğimine
- Eğrinin uzunluğuna
- Basınç eksenine olan uzaklığa
* Süreç eğrisinin altındaki alana
- Sıcaklık değişimine
> W_b = ∫P dV. {{neden: -}}

? coktan
Rijit bir tankta gerçekleşen bir süreçte sınır işi nedir?
- PV
- P(V₂ − V₁)
- mRT
- Q
* Sıfır
> Hacim değişmediği için dV = 0.

? coktan
Sabit basınçta hacmi 0,2 m³'ten 0,5 m³'e çıkan bir gaz 300 kPa'dadır. Sınır işi kaç kJ'dir?
* 90
- 60
- 150
- 210
- 30
> W_b = P(V₂ − V₁) = 300·0,3 = 90 kJ. {{neden: Sabit basınçta sınır işini basınç ve hacim değişimiyle belirle}}

? coktan
Politropik süreçte (PVⁿ = C) n = 0 hangi süreci temsil eder?
- Sabit hacim
* Sabit basınç
- İzotermal
- Adyabatik
- İzantropik
> Pⁱ·V⁰ = P = sabit.

? coktan
Sabit basınçlı yarı-dengeli bir süreçte (başka iş yok) ısı hangisine eşittir?
- ΔU
- W_b
* ΔH
- PΔV
- ΔKE
> Q = ΔU + PΔV = ΔH. {{neden: Birinci yasada sabit basınç sınır işini entalpi tanımıyla birleştir}}

? coktan
Genleşen bir gazın yaptığı sınır işinin işareti nedir (sistem iş yapıyor)?
- Negatif (iş girişi)
- Sıfır
- Sıcaklığa bağlı
* Pozitif (iş çıkışı)
- Belirsiz
> Genleşmede sistem çevreye iş yapar.

? dy
Sınır işi yola bağlıdır; aynı ilk ve son haller arasında farklı yollar farklı iş verir.
= doğru
> P-V diyagramındaki alan yola bağlıdır.

? dy
Bir çevrimde net sınır işi, çevrimin P-V diyagramında çevrelediği alana eşittir.
= doğru
> Saat yönündeki çevrimde net iş çıkışı pozitiftir.

? dy
İdeal gazın izotermal sürecinde politropik üs n = 0'dır.
= yanlış
> İzotermal ideal gaz için PV = C ⇒ n = 1. {{neden: Sabit sıcaklıkta ideal gaz hal denkleminden PV çarpımını sabit al ¦ Politropik süreç ifadesiyle karşılaştırarak üs değerini belirle}}

? dy
Kapalı, durağan bir sistemde enerji dengesi Q − W = ΔU biçimini alır.
= doğru
> ΔKE = ΔPE = 0. {{neden: -}}

? klasik
Pistonlu bir silindirdeki gaz 300 kPa sabit basınçta 0,2 m³'ten 0,5 m³'e genleşiyor. Sınır işini bulunuz ve P-V diyagramında gösteriniz.
= W_b = P(V₂ − V₁) = 300·(0,5 − 0,2) = **90 kJ** (iş çıkışı). Diyagramda 300 kPa'daki yatay çizginin altındaki dikdörtgen alan. Puanlama: formül 2, sonuç 2, diyagram 2. {{neden: Sabit basınç sınır işi bağıntısında verilenleri yerine koy}}
> kPa·m³ = kJ. {{neden: -}}

? klasik
P-V diyagramında dikdörtgen bir çevrim 100 kPa ve 300 kPa basınçlar, 0,1 m³ ve 0,4 m³ hacimler arasında saat yönünde gerçekleşiyor. Net işi bulunuz.
= Net iş = çevrelenen alan = (300 − 100)·(0,4 − 0,1) = **60 kJ** (saat yönünde ⇒ net iş çıkışı). Puanlama: alan 3, işaret 2.
> Çevrimde ΔU = 0 ⇒ Q_net = 60 kJ. {{neden: Kapalı çevrimde iç enerji değişimini sıfır al ¦ Birinci yasadan net ısıyı dikdörtgen alanına eşit net işe eşitle}}

? klasik
Yaylı bir piston-silindir düzeneğinde gazın basıncı hacimle doğrusal değişerek 150 kPa/0,05 m³ halinden 300 kPa/0,2 m³ haline geçiyor. Sınır işini bulunuz.
= Yamuk alanı: W_b = ((150 + 300)/2)·(0,2 − 0,05) = 225·0,15 = **33,75 kJ**. Puanlama: alan yaklaşımı 3, sonuç 3. {{neden: Doğrusal P-V eğrisi altındaki yamuk alanını sınır işi olarak al}}
> Doğrusal P–V ilişkisinde ortalama basınç kullanılır.

? klasik
Sabit basınçlı, yarı-dengeli bir kapalı sistem sürecinde (yalnızca sınır işi var) Q = m(h₂ − h₁) olduğunu gösteriniz.
= Q − W_b = U₂ − U₁, W_b = P(V₂ − V₁) ⇒ Q = (U₂ + PV₂) − (U₁ + PV₁) = H₂ − H₁ = m(h₂ − h₁). Puanlama: enerji dengesi 2, W_b 2, entalpi tanımı 2. {{neden: Kapalı sistem enerji dengesini ve sabit basınç sınır işini yaz ¦ Sınır işini karşıya atıp terimleri entalpi tanımına göre grupla}}
> Başka iş (örn. elektrik) varsa Q − W_diğer = ΔH.

? klasik
Politropik üs n'nin 0, 1, k ve ∞ değerleri hangi süreçlere karşılık gelir (ideal gaz)?
= n = 0: sabit basınç; n = 1: izotermal; n = k: tersinir adyabatik (izantropik); n → ∞: sabit hacim. Puanlama: her biri 1,5. {{neden: -}}
> PVⁿ = C; n büyüdükçe eğri dikleşir.

## orta

? coktan
100 kPa'da 0,4 m³ ideal gaz izotermal olarak 0,1 m³'e sıkıştırılıyor. Sınır işi yaklaşık kaç kJ'dir?
- −30,0
- −40,0
- 55,5
- −120
* −55,5
> W_b = P₁V₁ ln(V₂/V₁) = 40·ln 0,25 ≈ −55,5 kJ. {{neden: İdeal gazın izotermal sınır işi bağıntısını uygula}}

? coktan
Rijit bir tanktaki suya 0 iş ile 50 kJ ısı veriliyor. İç enerji değişimi kaç kJ'dir?
* 50
- 0
- −50
- 100
- Tablosuz bulunamaz
> W = 0 ⇒ ΔU = Q. {{neden: Rijit tankta sınır işi ve başka iş olmadığını yaz ¦ Birinci yasadan iç enerji değişimini verilen ısıya eşitle}}

? coktan
Gaz 200 kPa, 0,05 m³ halinden PV^1,3 = C ile 0,2 m³'e genleşiyor. Son basınç yaklaşık kaç kPa'dır?
- 50
* 33
- 20
- 65
- 13
> P₂ = 200·(0,05/0,2)^1,3 ≈ 33,0 kPa. {{neden: Politropik süreç bağıntısından son basıncı çek}}

? coktan
İzotermal genleşmede ideal gazın iç enerjisi nasıl değişir?
- Artar
- Azalır
* Değişmez
- Hacimle orantılı artar
- Basınçla orantılı artar
> İdeal gazda u yalnızca T'ye bağlıdır; Q = W.

? dy
İdeal gazın izotermal sıkıştırılmasında verilen işin tamamı ısı olarak dışarı atılır.
= doğru
> ΔU = 0 ⇒ Q = W. {{neden: İdeal gazda sıcaklık sabit olduğundan iç enerji değişimini sıfır al ¦ Birinci yasadan ısı geçişini yapılan işe eşitle}}

? dy
Rijit tanktaki doymuş su karışımı soğutulduğunda özgül hacmi azalır.
= yanlış
> Kütle ve hacim sabit, v sabittir; kuruluk derecesi değişir.

? dy
Sabit basınçta elektrikli ısıtıcıyla ısıtılan suda elektrik işi ve ısı kaybı varsa W_e,giriş − Q_kayıp = ΔH olur.
= doğru
> Sınır işi entalpiye dahildir.

? klasik
Gaz, 200 kPa ve 0,05 m³ halinden PV^1,3 = sabit olacak şekilde 0,2 m³'e genleşiyor. Son basıncı ve sınır işini bulunuz.
= P₂ = 200·(0,05/0,2)^1,3 ≈ **33,0 kPa**; W_b = (P₂V₂ − P₁V₁)/(1 − n) = (33,0·0,2 − 200·0,05)/(1 − 1,3) = (6,60 − 10)/(−0,3) ≈ **11,3 kJ**. Puanlama: P₂ 3, W_b 4. {{neden: Politropik bağıntıdan son basıncı çek ¦ Politropik sınır işi bağıntısında ilk ve son hal verilerini yerine koy}}
> n ≠ 1 formülü.

? klasik
0,5 kg hava 100 kPa ve 300 K'de izotermal olarak 500 kPa'ya sıkıştırılıyor (R = 0,287). Sınır işini ve ısı geçişini bulunuz.
= W_b = mRT ln(P₁/P₂) = 0,5·0,287·300·ln(0,2) ≈ **−69,3 kJ** (iş girişi 69,3 kJ). ΔU = 0 ⇒ Q = W_b ≈ **−69,3 kJ** (69,3 kJ ısı atılır). Puanlama: W 4, Q 3. {{neden: İzotermal ideal gaz sınır işi bağıntısını basınçlar cinsinden uygula ¦ İdeal gazda sıcaklık sabit olduğundan iç enerji değişimini sıfır al ¦ Birinci yasadan ısı geçişini sınır işine eşitle}}
> İdeal gazda T sabit ⇒ ΔU = 0. {{neden: -}}

? klasik
Pistonlu bir silindirde 200 kPa'da 1 kg doymuş sıvı su (v_f = 0,001061 m³/kg, u_f = 504,49, h_f = 504,70 kJ/kg) sabit basınçta 300 °C'ye ısıtılıyor (200 kPa, 300 °C: v = 1,3162 m³/kg, u = 2808,8, h = 3072,1 kJ/kg). Sınır işini, iç enerji değişimini ve ısıyı bulunuz.
= W_b = 200·(1,3162 − 0,001061) ≈ **263,0 kJ**; ΔU = 2808,8 − 504,49 ≈ **2304,3 kJ**; Q = Δh = 3072,1 − 504,70 ≈ **2567,4 kJ** (= 263,0 + 2304,3 ✓). Puanlama: W_b 2, ΔU 2, Q 3. {{neden: Sabit basınçta sınır işini basınç ve özgül hacim farkıyla belirle ¦ Son ve ilk özgül iç enerjilerin farkını al ¦ Sabit basınçta ısı geçişini entalpi değişimine eşitle}}
> Q'yu iki yoldan kontrol edin.

? klasik
Pistonlu bir silindirde 2 kg su buharı 400 kPa sabit basınçta 200 °C'den 300 °C'ye ısıtılıyor (200 °C: v = 0,53434, u = 2647,2, h = 2860,9; 300 °C: v = 0,65489, u = 2805,1, h = 3067,1). W_b, ΔU ve Q'yu bulunuz.
= W_b = 400·2·(0,65489 − 0,53434) ≈ **96,4 kJ**; ΔU = 2·(2805,1 − 2647,2) ≈ **315,8 kJ**; Q = 2·(3067,1 − 2860,9) ≈ **412,4 kJ**. Puanlama: her biri 2, kontrol 1. {{neden: Sabit basınçta sınır işini basınç, kütle ve özgül hacim farkıyla belirle ¦ Kütle ile özgül iç enerji değişimini çarp ¦ Sabit basınçta ısıyı kütle ve özgül entalpi değişimiyle belirle}}
> Q = W_b + ΔU ≈ 412,2 (yuvarlama farkı).

? klasik
Bir önceki sorudaki ısıtma (2 kg su buharı, 400 kPa, 200 °C → 300 °C, Δh toplam = 412,4 kJ), 0,5 kW'lık elektrikli ısıtıcıyla yapılıyor ve süreç boyunca çevreye 20 kJ ısı kaybediliyor. Gerekli elektrik enerjisini ve ısıtma süresini bulunuz.
= W_e − Q_kayıp = ΔH ⇒ W_e = 412,4 + 20 = **432,4 kJ**; t = 432,4/0,5 ≈ **865 s ≈ 14,4 dk**. Puanlama: enerji dengesi 3, W_e 2, süre 2. {{neden: Sabit basınçlı sistemin enerji dengesini elektrik işi ve ısı kaybıyla kur ¦ Enerji dengesinden elektrik işini çek ¦ Elektrik işini ısıtıcı gücüne bölerek süreye geç}}
> Elektrik işi W_diğer olarak yazılır.

? klasik
Çok adımlı bir süreçte toplam ısının neden yalnızca ilk ve son hallerle (ve toplam işle) bulunabileceğini açıklayınız.
= Enerji dengesi Q_toplam − W_toplam = U_son − U_ilk'tir; U bir özellik olduğundan değişimi ara hallere bağlı değildir. İş yola bağlı olduğu için her adımda ayrı hesaplanıp toplanır; ısı ise dengeden bulunur. Puanlama: özellik/yola bağlılık 3, yöntem 3.
> Q ve W yola bağlıdır, ΔU değildir.

## zor

? coktan
0,5 m³'lük rijit tankta 200 kPa, 250 °C'de su buharı vardır (v = 1,1989 m³/kg, u = 2731,4 kJ/kg). 100 °C'ye soğutulduğunda (u₂ ≈ 1915 kJ/kg) atılan ısı yaklaşık kaç kJ'dir?
- 170
- 816
- 408
* 340
- 1140
> m ≈ 0,417 kg; Q = 0,417·(1915 − 2731,4) ≈ −340 kJ. {{neden: Tank hacmini ilk özgül hacme bölerek kütleyi belirle ¦ Rijit tankta ısı geçişini kütle ve iç enerji değişimiyle belirle}}

? coktan
0,2 kg hava 100 kPa, 300 K'den PV^1,25 = C ile 800 kPa'ya sıkıştırılıyor. Son sıcaklık yaklaşık kaç K'dir?
- 375
- 543
- 600
- 2400
* 455
> T₂ = T₁(P₂/P₁)^((n−1)/n) = 300·8^0,2 ≈ 455 K. {{neden: İdeal gazın politropik sıcaklık-basınç bağıntısını uygula}}

? coktan
Aynı iki hal arasında P-V diyagramında üstten giden bir genleşme yolu, alttan giden yola göre nasıl bir iş üretir?
* Daha fazla
- Daha az
- Eşit
- Sıfır
- Negatif
> Altındaki alan daha büyüktür.

? dy
Rijit tanktaki kızgın su buharı soğutulurken basınç sürekli düşer ve buhar doyma eğrisine geldiğinde yoğuşma başlar.
= doğru
> v sabit; düşey çizgi doymuş buhar eğrisini keser.

? dy
Politropik sıkıştırmada (n = 1,25) ideal gazın sıcaklığı değişmez.
= yanlış
> n ≠ 1 olduğundan T değişir (sıkıştırmada artar).

? klasik
0,5 m³ rijit tankta 200 kPa ve 250 °C'de su buharı vardır (v = 1,1989 m³/kg, u = 2731,4 kJ/kg). Tank 100 °C'ye soğutuluyor (100 °C: P_doy = 101,4 kPa; v_f = 0,001043, v_g = 1,6720 m³/kg; u_f = 419,06, u_g = 2506,0 kJ/kg). (a) Kütleyi, (b) son kuruluk derecesini ve basıncı, (c) atılan ısıyı bulunuz.
= (a) m = 0,5/1,1989 ≈ **0,417 kg**. (b) v sabit: x = (1,1989 − 0,001043)/(1,6720 − 0,001043) ≈ **0,717**; P = **101,4 kPa**. (c) u₂ = 419,06 + 0,717·2087,0 ≈ 1915 kJ/kg; Q = 0,417·(1915 − 2731,4) ≈ **−340 kJ** (340 kJ ısı atılır). Puanlama: (a) 2, (b) 3, (c) 3. {{neden: Tank hacmini ilk özgül hacme böl ¦ Rijit tankta sabit özgül hacimle son sıcaklıkta kuruluk derecesini çek ¦ Doymuş karışımda son basıncı doyma basıncı olarak al ¦ Kuruluk derecesiyle son özgül iç enerjiyi belirle ¦ Rijit tankta ısı geçişini kütle ve iç enerji değişimiyle belirle}}
> Rijit tankta W_b = 0, Q = mΔu.

? klasik
0,2 kg hava 100 kPa ve 300 K'den PV^1,25 = sabit olacak şekilde 800 kPa'ya sıkıştırılıyor (R = 0,287). Son sıcaklığı ve sınır işini bulunuz.
= T₂ = 300·(800/100)^(0,25/1,25) = 300·8^0,2 ≈ **454,7 K**; W_b = mR(T₂ − T₁)/(1 − n) = 0,2·0,287·154,7/(−0,25) ≈ **−35,5 kJ** (35,5 kJ iş girişi). Puanlama: T₂ 3, W_b 4. {{neden: Politropik sıcaklık-basınç bağıntısından son sıcaklığı çek ¦ İdeal gazın politropik sınır işi bağıntısını sıcaklıklar cinsinden uygula}}
> İdeal gaz politropik: T₂/T₁ = (P₂/P₁)^((n−1)/n).

? klasik
Aynı ilk (100 kPa, 0,4 m³) ve son (0,1 m³) hacimler arasında ideal gaz (a) sabit basınçta, (b) izotermal, (c) PV^1,4 = sabit ile sıkıştırılıyor. Her yol için sınır işini hesaplayıp karşılaştırınız.
= (a) W = 100·(0,1 − 0,4) = **−30 kJ**. (b) W = 40·ln 0,25 ≈ **−55,5 kJ**. (c) P₂ = 100·4^1,4 ≈ 696,4 kPa; W = (696,4·0,1 − 40)/(1 − 1,4) ≈ **−74,1 kJ**. n büyüdükçe basınç daha hızlı artar, sıkıştırma için gereken iş büyür. Puanlama: her biri 2, yorum 1. {{neden: Sabit basınç sınır işi bağıntısını uygula ¦ İzotermal sınır işi bağıntısını uygula ¦ Politropik süreç bağıntısından son basıncı çek}}
> Sıkıştırmada en az iş sabit basınç yolunda (bu karşılaştırmada) harcanır.

? klasik
Rijit, yalıtılmış bir tankta 1,5 kg su bulunmaktadır; içindeki karıştırıcı 0,25 kW güçle 20 dk çalıştırılıyor. Suyun iç enerji değişimini ve özgül iç enerji değişimini bulunuz.
= W_giriş = 0,25·1200 = **300 kJ**; Q = 0, W_b = 0 ⇒ ΔU = 300 kJ; Δu = 300/1,5 = **200 kJ/kg**. Puanlama: iş 2, denge 3, özgül 2. {{neden: Karıştırıcı gücünü saniye cinsinden süreyle çarp ¦ Yalıtılmış rijit tankta ısı ve sınır işini sıfır al ¦ Birinci yasadan iç enerji değişimini giren işe eşitle ¦ Toplam iç enerji değişimini kütleye böl}}
> Karıştırıcı işi mil işidir.

## orta

? klasik
1 kg hava 100 kPa ve 300 K'den önce sabit hacimde 200 kPa'ya ısıtılıyor, ardından sabit basınçta hacmi iki katına çıkana kadar genleşiyor (R = 0,287). Her adımın sonundaki sıcaklığı ve toplam sınır işini bulunuz.
= V₁ = mRT/P = 0,287·300/100 = 0,861 m³. Adım 1 (V sabit): T₂ = 300·200/100 = **600 K**, W = 0. Adım 2 (P sabit): V₃ = 1,722 m³, T₃ = 2·600 = **1200 K**, W = 200·0,861 = **172,2 kJ**. Toplam W_b = **172,2 kJ**. Puanlama: V₁ 1, T₂ 2, T₃ 2, W 2. {{neden: İdeal gaz denkleminden ilk hacmi çek ¦ Sabit hacimde sıcaklık-basınç oranını uygula ve sınır işini sıfır al ¦ Sabit basınçta sıcaklık-hacim oranını ve sınır işi bağıntısını uygula ¦ İki adımın sınır işlerini topla}}
> Sabit hacimde iş yoktur.

? klasik
Kesit alanı 0,05 m² olan sürtünmesiz bir piston, altındaki gaz ısıtıldıkça 150 kPa sabit basınçta 10 cm yükseliyor. Gazın yaptığı sınır işini bulunuz.
= ΔV = A·Δz = 0,05·0,1 = 0,005 m³; W_b = 150·0,005 = **0,75 kJ**. Puanlama: hacim 3, iş 3. {{neden: Piston alanını metre cinsinden yükselme miktarıyla çarp ¦ Sabit basıncı hacim değişimiyle çarparak sınır işine geç}}
> Sabit ağırlıklı piston sabit basınç sağlar.

? klasik
2 kg azot 300 K'de izotermal olarak 500 kPa'dan 100 kPa'ya genleşiyor (R = 0,2968). İşi ve ısıyı bulunuz.
= W_b = mRT ln(P₁/P₂) = 2·0,2968·300·ln 5 ≈ **286,6 kJ**; ΔU = 0 ⇒ Q = **286,6 kJ** (ısı girişi). Puanlama: W 4, Q 2. {{neden: İzotermal ideal gaz sınır işi bağıntısını basınçlar cinsinden uygula ¦ İdeal gazda sıcaklık sabit olduğundan iç enerji değişimini sıfır al ¦ Birinci yasadan ısı geçişini sınır işine eşitle}}
> İzotermal genleşmede verilen ısının tamamı işe dönüşür.

## zor

? klasik
1 kg su, rijit bir tankta 100 kPa'da kuruluk derecesi 0,5 olan karışım halindedir (100 kPa: v_f = 0,001043, v_g = 1,6939 m³/kg; u_f = 417,40, u_g = 2505,6 kJ/kg). Tank, su doymuş buhar olana kadar ısıtılıyor; bu hal yaklaşık 210 kPa ve 121,7 °C'dir, u_g = 2530,7 kJ/kg. (a) Özgül hacmi, (b) ilk iç enerjiyi, (c) verilen ısıyı bulunuz.
= (a) v = 0,001043 + 0,5·1,69289 ≈ **0,8475 m³/kg** (sabit). (b) u₁ = 417,40 + 0,5·2088,2 ≈ **1461,5 kJ/kg**. (c) Q = m(u₂ − u₁) = 2530,7 − 1461,5 ≈ **1069 kJ**. Puanlama: (a) 2, (b) 2, (c) 3. {{neden: Kuruluk derecesiyle karışımın özgül hacmini bul; rijit tankta sabit kalır ¦ Aynı kuruluk derecesiyle karışımın ilk özgül iç enerjisini belirle ¦ Rijit tankta iş sıfır olduğundan birinci yasadan ısıyı yaz}}
> Rijit tankta son hal v = v_g koşuluyla bulunur.

? klasik
Pistonlu bir silindirde 1 MPa'da 3 kg doymuş su buharı sabit basınçta doymuş sıvı olana kadar soğutuluyor (1 MPa: v_f = 0,001127, v_g = 0,19436 m³/kg, h_fg = 2014,6 kJ/kg). Sınır işini ve atılan ısıyı bulunuz.
= W_b = 1000·3·(0,001127 − 0,19436) ≈ **−579,7 kJ** (iş girişi); Q = m(h_f − h_g) = −3·2014,6 ≈ **−6044 kJ** (6044 kJ ısı atılır). Puanlama: W_b 3, Q 4. {{neden: Sabit basınçta sınır işini basınç ve hacim değişimiyle yaz ¦ Sabit basınçta ısı geçişini entalpi değişimiyle ifade et}}
> Sabit basınçta yoğuşma: Q = −m·h_fg.
