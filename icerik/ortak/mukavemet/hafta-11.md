# 11. Hafta: Basınçlı Kaplar, Birleşik Yüklemeler ve Akma Kriterleri

## kolay

? coktan
İnce cidarlı silindirik kapta çevresel (teğetsel) gerilme nedir?
* pr/t
- pr/(2t)
- 2pr/t
- pr/(4t)
- p/t
> Boyuna gerilme bunun yarısıdır.

? coktan
İnce cidarlı küresel kapta gerilme nedir?
- pr/t
* pr/(2t)
- 2pr/t
- pr/(3t)
- p
> Her doğrultuda eşittir.

? coktan
Silindirik kapta çevresel gerilmenin boyuna gerilmeye oranı kaçtır?
- 1
* 2
- 0,5
- 3
- 4
> pr/t ÷ pr/(2t).

? coktan
Tresca akma kriteri hangi büyüklüğe dayanır?
- En büyük normal gerilme
* En büyük kayma gerilmesi
- Çarpılma enerjisi
- En büyük şekil değiştirme
- Toplam şekil değiştirme enerjisi
> σ_maks − σ_min = σ_y. {{neden: Tresca akma kriterinin asal gerilme farkı koşulunu yaz}}

? coktan
Düzlem gerilmede von Mises eşdeğer gerilmesi hangisidir?
- σ₁ + σ₂
- σ₁ − σ₂
* √(σ₁² − σ₁σ₂ + σ₂²)
- √(σ₁² + σ₂²)
- (σ₁ + σ₂)/2
> Çarpılma enerjisi kriteri.

? dy
Basınçlı silindirik borular genellikle boyuna doğrultuda yarılarak patlar.
= doğru
> En büyük gerilme çevreseldir; çatlak ona dik, yani boyuna ilerler.

? dy
Tresca kriteri von Mises kriterinden daha az muhafazakârdır.
= yanlış
> Tresca daha muhafazakârdır (daha küçük izin verilen bölge).

? dy
Saf kaymada von Mises'e göre akma kayma gerilmesi σ_y/√3'tür.
= doğru
> Yaklaşık 0,577σ_y.

? klasik
İnce cidarlı silindirik kapta çevresel ve boyuna gerilme formüllerini serbest cisim diyagramlarıyla türetiniz.
= **Çevresel**: L boyunda kap, eksenden geçen düzlemle ikiye ayrılır. Yarım silindire basıncın bileşkesi p·(2r)·L; kesilen iki cidar yüzü 2·σ₁·t·L taşır. Denge: 2σ₁tL = 2prL ⇒ **σ₁ = pr/t**. **Boyuna**: kap eksene dik bir düzlemle kesilir. Kapağa etkiyen basınç kuvveti p·πr²; cidar halkası σ₂·2πrt taşır. Denge: σ₂·2πrt = pπr² ⇒ **σ₂ = pr/(2t)**. Varsayım: r/t ≳ 10, gerilme kalınlık boyunca düzgün. Puanlama: çevresel SCD ve denge 3, boyuna SCD ve denge 3, varsayım 1. {{neden: Yarım silindir serbest cisim diyagramında kuvvet dengesini yaz ¦ Denge denkleminden çevresel gerilme σ₁ ifadesini çek ¦ Enine kesilen kapak serbest cisim diyagramında eksenel kuvvet dengesini yaz ¦ Denge denkleminden boyuna gerilme σ₂ ifadesini çek}}
> Küre için ikinci türetme her doğrultuda geçerlidir.

? klasik
İç yarıçapı 500 mm, cidar kalınlığı 10 mm olan silindirik bir tank 2 MPa iç basınç taşıyor. Çevresel ve boyuna gerilmeleri, dış yüzeyde düzlem içi ve mutlak en büyük kayma gerilmelerini bulunuz.
= σ₁ = pr/t = 2·500/10 = **100 MPa**; σ₂ = pr/(2t) = **50 MPa**. Düzlem içi τ_max = (100 − 50)/2 = **25 MPa**. Dış yüzeyde σ₃ = 0 ⇒ **τ_mutlak = (100 − 0)/2 = 50 MPa**. Puanlama: σ₁ 2, σ₂ 2, düzlem içi τ 1, mutlak τ 2. {{neden: İnce cidarlı silindir çevresel gerilme formülünü uygula ¦ İnce cidarlı silindir boyuna gerilme formülünü uygula ¦ Çevresel ve boyuna asal gerilmelerin yarı farkıyla düzlem içi τ_max bul ¦ Dış yüzeyde radyal gerilme olmadığını belirt ¦ En büyük ve sıfır asal gerilme farkının yarısıyla mutlak τ_max bul}}
> Akma kontrolü mutlak değerle yapılmalıdır.

? klasik
Tresca ve von Mises akma kriterlerini karşılaştırınız. Hangi durumda en büyük farkı verirler?
= **Tresca**: akma, mutlak en büyük kayma gerilmesi çekme deneyindeki akma anındaki değere (σ_y/2) ulaşınca başlar ⇒ σ_maks − σ_min = σ_y. σ₁–σ₂ düzleminde **altıgen**. Basit, muhafazakâr. **von Mises**: akma, birim hacimdeki çarpılma (biçim değiştirme) enerjisi çekme deneyindeki değere ulaşınca başlar ⇒ √(σ₁² − σ₁σ₂ + σ₂²) = σ_y. **Elips**; altıgen elipsin içinde, köşeleri elips üzerindedir. Tek eksenli ve eşit iki eksenli çekmede iki kriter aynıdır. En büyük fark **saf kaymada** (σ₁ = −σ₂): Tresca τ_y = 0,5σ_y, von Mises 0,577σ_y ⇒ yaklaşık **%15**. Deneyler sünek metallerde von Mises'e daha yakındır. Puanlama: Tresca 2, von Mises 2, grafik 1, en büyük fark 2. {{neden: Saf kayma durumunda Tresca ve von Mises akma kayma gerilmelerini karşılaştır ¦ İki değer arasındaki bağıl yüzde farkı belirt}}
> Her iki kriter de hidrostatik gerilmeden etkilenmez.

? klasik
Birleşik yüklemelerde kritik noktadaki gerilme hâlinin bulunmasında izlenen adımları sıralayınız.
= (1) Elemanın kritik kesiti seçilir (moment, tork en büyük; kesit en küçük). (2) Kesitte **iç kuvvetler** bulunur: eksenel N, kesme V, eğilme M, burulma T. (3) Kesitin kritik noktaları belirlenir (eğilmede uç lifler, kesmede tarafsız eksen). (4) Her iç kuvvetin bu noktadaki gerilmesi hesaplanır: N/A, Mc/I, Tc/J, VQ/(It). (5) Doğrusal elastik davranış varsayımıyla **süperpozisyon**: σ'lar σ_x'te, τ'lar τ_xy'de yönlerine göre toplanır. (6) Asal gerilmeler ve τ_max bulunur. (7) Akma (Tresca, von Mises) veya kırılma kriteriyle **güvenlik katsayısı** hesaplanır. Puanlama: iç kuvvetler 2, kritik nokta 1, gerilmeler ve süperpozisyon 2, asal ve kriter 2.
> Kesmeden gelen τ, eğilmenin en büyük olduğu uç liflerde sıfırdır.

## orta

? coktan
r = 1000 mm, p = 1,5 MPa, σ_em = 150 MPa olan silindirik tankın en küçük kalınlığı kaçtır?
- 5 mm
* 10 mm
- 15 mm
- 20 mm
- 2,5 mm
> t = pr/σ_em. {{neden: Çevresel gerilme formülünden emniyet gerilmesine göre en küçük kalınlığı çek}}

? coktan
σ₁ = 100, σ₂ = 50 MPa, σ₃ = 0 için von Mises eşdeğer gerilmesi yaklaşık kaçtır?
- 50 MPa
- 75 MPa
* 86,6 MPa
- 100 MPa
- 111,8 MPa
> √(10 000 − 5000 + 2500).

? coktan
Dolu bir milde Tresca kriterine göre en büyük kayma gerilmesi hangisidir?
- 16(M + T)/(πd³)
* 16√(M² + T²)/(πd³)
- 32√(M² + T²)/(πd³)
- 16√(M² + 0,75T²)/(πd³)
- 32MT/(πd³)
> R = √((σ/2)² + τ²). {{neden: Eğilme ve burulma altındaki milde Mohr yarıçapıyla τ_max ifadesini yaz}}

? coktan
Çekme ve basma dayanımları farklı gevrek malzemeler için hangi kriter uygundur?
- Tresca
- von Mises
* Coulomb–Mohr
- En büyük kayma
- Çarpılma enerjisi
> σ₁/σ_ç − σ₂/σ_b ≤ 1. {{neden: Gevrek malzemeler için Coulomb–Mohr kırılma koşulunu yaz}}

? dy
Aynı yarıçap ve basınç için küresel kabın gerekli kalınlığı silindirik kabınkinin yarısıdır.
= doğru
> pr/(2t) ve pr/t.

? dy
Birleşik yüklemede kesme kuvvetinden gelen kayma gerilmesi en çok uç liflerde etkilidir.
= yanlış
> Uç liflerde sıfırdır; tarafsız eksende en büyüktür.

? klasik
50 mm çaplı dolu çelik mil kritik kesitinde M = 1,2 kN·m eğilme momenti ve T = 1,5 kN·m burulma momenti taşıyor. Yüzeydeki kritik noktada σ, τ, asal gerilmeleri ve τ_max'ı bulunuz; σ_y = 250 MPa için Tresca ve von Mises güvenlik katsayılarını hesaplayınız.
= σ = 32M/(πd³) = 32·1,2×10⁶/(π·125 000) ≈ **97,8 MPa**; τ = 16T/(πd³) ≈ **61,1 MPa**. R = √(48,9² + 61,1²) ≈ **78,3 MPa** ⇒ **σ₁ ≈ 127,2**, **σ₂ ≈ −29,4 MPa**, τ_max ≈ 78,3. Tresca: σ₁ − σ₂ ≈ 156,5 ⇒ **n ≈ 1,60**. von Mises: √(σ² + 3τ²) ≈ 144,1 ⇒ **n ≈ 1,73**. Puanlama: σ ve τ 2, asal 2, Tresca 1,5, von Mises 1,5. {{neden: Dolu dairesel milde en büyük eğilme normal gerilmesini bul ¦ Dolu dairesel milde en büyük burulma kayma gerilmesini bul ¦ Normal ve kayma gerilmesinden Mohr çemberi yarıçapı R değerini bul ¦ Ortalama gerilme ve R yardımıyla asal gerilmeleri ve τ_max değerini yaz ¦ Asal gerilmelerin farkıyla Tresca eşdeğer gerilmesini bul ¦ Akma gerilmesini Tresca değerine böl ve von Mises eşdeğer gerilmesini bul ¦ Akma gerilmesini von Mises eşdeğer gerilmesine bölerek güvenlik katsayısını bul}}
> Tresca daha küçük güvenlik katsayısı verir.

? klasik
Önceki mil (M = 1,2 kN·m, T = 1,5 kN·m, σ_y = 250 MPa) güvenlik katsayısı 2 ile tasarlanacaktır. Tresca ve von Mises kriterlerine göre gerekli çapları bulunuz.
= σ_em = 125 MPa. **Tresca**: 32√(M² + T²)/(πd³) ≤ σ_em ⇒ d³ ≥ 32·1,921×10⁶/(π·125) ⇒ **d ≈ 53,9 mm**. **von Mises**: 32√(M² + 0,75T²)/(πd³) ≤ σ_em ⇒ √(1,44 + 1,6875)×10⁶ = 1,768×10⁶ ⇒ **d ≈ 52,4 mm**. Pratikte **55 mm** seçilir. Puanlama: Tresca formülü ve d 3, von Mises formülü ve d 3, seçim 1. {{neden: Akma gerilmesini güvenlik katsayısına bölerek emniyet gerilmesini bul ¦ Dolu mil için Tresca eşdeğer gerilmesini emniyet gerilmesine sınırla ¦ Eşitsizlikten çapın küpü d³ ifadesini yalnız bırak ¦ Küpkök alarak Tresca çapını bul ve von Mises eşitsizliğini yaz ¦ Karekök içindeki moment bileşenlerini birleştirerek eşdeğer momenti bul ¦ Von Mises eşitsizliğinden gerekli en küçük çapı çek}}
> İki kriter arasındaki fark çapta yalnız %3 civarındadır.

? klasik
Çelik bir silindirik tankta (r = 500 mm, t = 10 mm, p = 2 MPa, E = 200 GPa, ν = 0,3) çevresel ve boyuna şekil değiştirmeleri ve yarıçaptaki artışı bulunuz.
= σ₁ = 100, σ₂ = 50 MPa (σ₃ ≈ 0). ε_çevre = (σ₁ − νσ₂)/E = (100 − 15)/200 000 = **425μ**. ε_boy = (σ₂ − νσ₁)/E = (50 − 30)/200 000 = **100μ**. Δr = r·ε_çevre = 500·425×10⁻⁶ ≈ **0,21 mm**. Puanlama: gerilmeler 2, ε_çevre 2, ε_boy 2, Δr 1. {{neden: İnce cidarlı silindirik tankta çevresel ve boyuna gerilmeleri yaz ¦ Düzlem gerilme Hooke yasasıyla çevresel şekil değiştirmeyi bul ¦ Düzlem gerilme Hooke yasasıyla boyuna şekil değiştirmeyi bul ¦ Yarıçapı çevresel şekil değiştirmeyle çarparak yarıçap artışını bul}}
> Tank yüzeyine yapıştırılan gerinim ölçerle basınç izlenebilir.

? klasik
İç yarıçapı 600 mm, kalınlığı 12 mm olan silindirik kabın malzemesinin σ_y = 300 MPa'dır. Güvenlik katsayısı 2 ile izin verilen en büyük iç basıncı Tresca ve von Mises kriterlerine göre bulunuz.
= σ₁ = pr/t = 50p, σ₂ = 25p, σ₃ = 0. σ_em = 150 MPa. **Tresca**: σ_maks − σ_min = σ₁ − 0 = 50p ≤ 150 ⇒ **p ≤ 3,0 MPa**. **von Mises**: √(σ₁² − σ₁σ₂ + σ₂²) = 50p·√(1 − 0,5 + 0,25) ≈ 43,3p ≤ 150 ⇒ **p ≤ 3,46 MPa**. Puanlama: gerilmeler 2, Tresca 2,5, von Mises 2,5. {{neden: Silindirik kapta çevresel ve boyuna gerilmeleri iç basınç p cinsinden yaz ¦ Akma gerilmesini güvenlik katsayısına bölerek emniyet gerilmesini bul ¦ En büyük ve en küçük asal gerilme farkıyla Tresca koşulunu yaz ¦ Tresca sınırından p değerini çek ve von Mises koşulunu yaz ¦ Von Mises eşitsizliğinden izin verilen en büyük basıncı çek}}
> Tresca'da σ₃ = 0 hesaba katılmazsa güvensiz sonuç (σ₁ − σ₂) bulunur.

? klasik
Çapı 60 mm olan bir mil, ankastre ucundan 300 mm uzaktaki bir kola bağlanmıştır; kolun ucunda, mil ekseninden 200 mm uzakta, 3 kN düşey kuvvet etkiyor. Ankastre kesitteki iç kuvvetleri ve üst noktadaki asal gerilmeleri, von Mises eşdeğer gerilmesini bulunuz.
= İç kuvvetler: M = 3·0,3 = **0,9 kN·m**, T = 3·0,2 = **0,6 kN·m**, V = 3 kN. Üst noktada (eğilmenin en büyük, kesmenin sıfır olduğu yer): σ = 32·0,9×10⁶/(π·216 000) ≈ **42,4 MPa**; τ = 16·0,6×10⁶/(π·216 000) ≈ **14,1 MPa**. R = √(21,2² + 14,1²) ≈ 25,5 ⇒ **σ₁ ≈ 46,7**, **σ₂ ≈ −4,3 MPa**. σ_eş = √(σ² + 3τ²) ≈ **49,0 MPa**. Puanlama: iç kuvvetler 2, σ ve τ 2, asal 2, von Mises 1. {{neden: Dolu dairesel kesitte burulma kayma gerilmesini bul ¦ Eğilme ve burulma gerilmelerinden Mohr çemberi yarıçapını bul ¦ Ortalama gerilmeye yarıçapı ekleyip çıkararak asal gerilmeleri bul ¦ Normal ve kayma gerilmesinden von Mises eşdeğer gerilmesini bul}}
> Yan noktalarda τ_V + τ_T toplanır, σ sıfırdır; o noktalar da ayrıca kontrol edilir.

? klasik
Kapalı uçlu ince boru (r = 50 mm, t = 3 mm) 4 MPa iç basınç ve 2 kN·m burulma momenti taşıyor. Yüzeydeki gerilme hâlini, asal gerilmeleri ve von Mises eşdeğer gerilmesini bulunuz.
= σ_çevre = pr/t ≈ **66,7 MPa**; σ_boy = pr/(2t) ≈ **33,3 MPa**; ince boru burulması τ = T/(2πr²t) = 2×10⁶/(2π·2500·3) ≈ **42,4 MPa**. σ_ort = 50; R = √(16,7² + 42,4²) ≈ 45,6 ⇒ **σ₁ ≈ 95,6**, **σ₂ ≈ 4,4 MPa**. σ_eş = √(95,6² − 95,6·4,4 + 4,4²) ≈ **93,5 MPa**. Puanlama: üç gerilme 3, asal 2, von Mises 2. {{neden: İnce cidarlı boruda iç basınçtan doğan çevresel gerilmeyi bul ¦ İnce cidarlı boruda iç basınçtan doğan boyuna gerilmeyi bul ¦ İnce cidarlı kapalı kesit burulma formülüyle kayma gerilmesini bul ¦ Çevresel ve boyuna gerilmelerin aritmetik ortalamasını al ¦ Gerilme yarı farkı ve kayma gerilmesinden Mohr yarıçapını bul ¦ Ortalama gerilmeye yarıçapı ekleyip çıkararak asal gerilmeleri bul ¦ Asal gerilmeler cinsinden von Mises eşdeğer gerilmesini bul}}
> Basınç ile burulma birleşimi hidrolik borularda yaygındır.

? klasik
Silindirik kabın kapağı 2 MPa basınca karşı 20 mm çaplı cıvatalarla bağlanacaktır (kap iç yarıçapı 250 mm, cıvata emniyet gerilmesi 100 MPa). Gerekli cıvata sayısını bulunuz.
= Kapak kuvveti F = p·πr² = 2·π·250² ≈ **392,7 kN**. Bir cıvatanın taşıyabileceği kuvvet = 100·π·20²/4 ≈ 31,4 kN. n ≥ 392,7/31,4 = **12,5** ⇒ **13 cıvata** (pratikte simetri için 14 veya 16). Puanlama: kapak kuvveti 3, cıvata kapasitesi 2, sayı 2. {{neden: İç basıncı kapak alanıyla çarparak toplam kapak kuvvetini bul ¦ Emniyet gerilmesini tek cıvata kesit alanıyla çarparak kapasiteyi bul ¦ Toplam kapak kuvvetini bir cıvata kapasitesine bölerek oranı bul ¦ Gerekli cıvata sayısını üst tam sayıya yuvarla}}
> Contalı bağlantılarda ön gerilme ek kuvvet gerektirir.

## zor

? coktan
Saf kayma hâlinde Tresca ile von Mises'in akma kayma gerilmeleri oranı (von Mises/Tresca) yaklaşık kaçtır?
- 1,00
- 1,05
* 1,15
- 1,41
- 2,00
> 0,577/0,5.

? coktan
Eşit iki eksenli çekmede (σ₁ = σ₂ = σ, σ₃ = 0) von Mises eşdeğer gerilmesi nedir?
- 0
- σ/2
* σ
- √3σ
- 2σ
> √(σ² − σ² + σ²).

? coktan
Kapalı ince boruda burulma kayma gerilmesi hangisidir?
- T/(πr²t)
* T/(2πr²t)
- 2T/(πr²t)
- Tr/J
- T/(2πrt)
> Bredt bağıntısının dairesel hali.

? klasik
Bir eleman σ_x = 80 MPa, σ_y = −40 MPa, τ_xy = 30 MPa gerilme hâlindedir (σ₁ ≈ 87,1, σ₂ ≈ −47,1 MPa). Malzemenin akma dayanımı 250 MPa'dır. Tresca ve von Mises'e göre güvenlik katsayılarını bulunuz.
= σ₃ = 0; asal gerilmeler zıt işaretli ⇒ Tresca: σ_maks − σ_min = 87,1 + 47,1 = 134,2 MPa ⇒ **n ≈ 1,86**. von Mises: √(87,1² + 87,1·47,1 + 47,1²) ≈ **117,9 MPa** ⇒ **n ≈ 2,12**. Kontrol (σ_x, σ_y, τ cinsinden): √(80² + 80·40 + 40² + 3·30²) = √(6400 + 3200 + 1600 + 2700) ≈ 117,9 ✓. Puanlama: Tresca 3, von Mises 3, kontrol 1. {{neden: Düzlem gerilmede üçüncü asal gerilmenin sıfır ve diğerlerinin zıt işaretli olduğunu belirt ¦ Zıt işaretli asal gerilmelerin farkıyla Tresca eşdeğer gerilmesini bul ¦ Tresca güvenlik katsayısını bul ve von Mises eşdeğer gerilmesini yaz ¦ Akma gerilmesini von Mises eşdeğer gerilmesine bölerek güvenlik katsayısını bul ¦ Genel gerilme bileşenleri formülüyle von Mises sonucunu doğrula}}
> Zıt işaretli asal gerilmelerde iki kriter belirgin ayrışır.

? klasik
Bir trafik levhasını taşıyan direk, dış çapı 120 mm, iç çapı 100 mm olan çelik borudur. Levhaya etkiyen 1,5 kN rüzgâr kuvveti, tabandan 4 m yukarıda ve direk ekseninden yatayda 1 m uzakta etkiyor. Tabandaki kritik noktada eğilme ve burulma gerilmelerini, asal gerilmeleri ve von Mises gerilmesini bulunuz.
= Taban: M = 1,5·4 = **6 kN·m**, T = 1,5·1 = **1,5 kN·m**, V = 1,5 kN. I = π(120⁴ − 100⁴)/64 ≈ 5,27×10⁶ mm⁴, J = 2I. σ = Mc/I = 6×10⁶·60/5,27×10⁶ ≈ **68,3 MPa**; τ = Tc/J ≈ **8,5 MPa**. R = √(34,2² + 8,5²) ≈ 35,2 ⇒ **σ₁ ≈ 69,4**, **σ₂ ≈ −1,1 MPa**. σ_eş = √(68,3² + 3·8,5²) ≈ **69,9 MPa**. Puanlama: iç kuvvetler 2, I ve J 1, σ ve τ 2, asal ve von Mises 2. {{neden: Rüzgâr kuvveti ve moment kollarıyla tabandaki iç kuvvetleri bul ¦ Boru kesitinin eğilme ve kutupsal atalet momentlerini bul ¦ Eğilme formülüyle dış yüzeydeki en büyük normal gerilmeyi bul ¦ Burulma formülüyle dış yüzeydeki kayma gerilmesini bul ¦ Normal ve kayma gerilmesinden Mohr çemberi yarıçapını bul ¦ Ortalama gerilmeye yarıçapı ekleyip çıkararak asal gerilmeleri bul ¦ Normal ve kayma gerilmesinden von Mises eşdeğer gerilmesini bul}}
> Eğilme baskındır; burulma eşdeğer gerilmeyi yalnız %2 artırır.

? klasik
Dökme demirden (σ_ç = 150 MPa, σ_b = 600 MPa) bir parçada kritik noktada asal gerilmeler σ₁ = 60 MPa, σ₂ = −200 MPa'dır. En büyük normal gerilme (Rankine) ve Coulomb–Mohr kriterlerine göre güvenliği değerlendiriniz.
= **Rankine**: σ₁ = 60 < 150 ✓ (n = 2,5); |σ₂| = 200 < 600 ✓ (n = 3) ⇒ n = **2,5**. **Coulomb–Mohr**: σ₁/σ_ç − σ₂/σ_b = 60/150 + 200/600 = 0,4 + 0,333 = **0,733** ≤ 1 ✓ ⇒ n = 1/0,733 ≈ **1,36**. Mohr kriteri, çekme ve basmanın birlikte etkisini hesaba kattığı için daha gerçekçi ve daha muhafazakârdır; Rankine bu durumda güvenliği abartır. Puanlama: Rankine 3, Coulomb–Mohr 3, yorum 1. {{neden: Çekme asal gerilmesini çekme dayanımıyla karşılaştırıp güvenlik katsayısını bul ¦ Basma asal gerilmesinin büyüklüğünü basma dayanımıyla karşılaştırıp katsayıyı bul ¦ İki katsayıdan küçük olanı Rankine güvenlik katsayısı seç ¦ Coulomb–Mohr kırılma oranında verilen asal gerilmeleri yerine koy ¦ Kırılma oranının tersini alarak Coulomb–Mohr güvenlik katsayısını bul}}
> Gevrek malzemelerde Tresca ve von Mises kullanılmaz.

? klasik
Von Mises kriterinin çarpılma enerjisinden nasıl elde edildiğini açıklayınız ve tek eksenli çekme ile saf kayma için akma koşullarını gösteriniz.
= Toplam şekil değiştirme enerjisi, **hacim değişimi** (hidrostatik kısım) ve **biçim değiştirme (çarpılma)** kısımlarına ayrılır. Sünek metallerde akma hidrostatik basınçtan neredeyse etkilenmez; bu yüzden yalnız çarpılma enerjisi esas alınır: u_d = ((1 + ν)/(6E))[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²]. Akma, u_d tek eksenli çekmedeki değere (σ₁ = σ_y) ulaşınca: **(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)² = 2σ_y²**. Düzlem gerilmede (σ₃ = 0): σ₁² − σ₁σ₂ + σ₂² = σ_y². **Tek eksenli**: σ₁ = σ_y ✓. **Saf kayma** (σ₁ = τ, σ₂ = −τ): 3τ² = σ_y² ⇒ **τ_y = σ_y/√3 ≈ 0,577σ_y**. Puanlama: enerji ayrışımı 2, u_d ve kriter 2, düzlem gerilme 1, iki özel durum 2. {{neden: Çarpılma enerjisini tek eksenli akma anındaki değere eşitleyerek genel kriteri yaz ¦ Üçüncü asal gerilmeyi sıfır alarak düzlem gerilme bağıntısını sadeleştir ¦ İkinci asal gerilmeyi sıfır alarak tek eksenli çekme durumunu doğrula ¦ Saf kayma asal gerilmelerini düzlem gerilme denkleminde yerine koy ¦ Karekök alarak saf kayma akma gerilmesi τ_y değerini çek}}
> Hidrostatik gerilme eklense de kriter değişmez.

? klasik
40 mm çaplı mil aynı anda 30 kN eksenel çekme, 0,5 kN·m eğilme ve 0,8 kN·m burulma momenti taşıyor. En kritik noktada eşdeğer gerilmeyi von Mises ve Tresca'ya göre bulunuz; σ_y = 350 MPa için güvenlik katsayılarını hesaplayınız.
= A = 1256,6 mm² ⇒ σ_N ≈ 23,9 MPa. σ_M = 32·0,5×10⁶/(π·64 000) ≈ 79,6 MPa ⇒ çekme tarafında σ = **103,5 MPa**. τ = 16·0,8×10⁶/(π·64 000) ≈ **63,7 MPa**. von Mises: √(103,5² + 3·63,7²) ≈ **151,2 MPa** ⇒ n ≈ **2,31**. Tresca: 2√(51,7² + 63,7²) ≈ **164,1 MPa** ⇒ n ≈ **2,13**. Puanlama: üç gerilme 3, von Mises 2, Tresca 2. {{neden: Dairesel milin enkesit alanını bul ¦ Eksenel kuvveti kesit alanına bölerek eksenel normal gerilmeyi bul ¦ Eğilme momentiyle yüzeydeki en büyük eğilme gerilmesini bul ¦ Çekme tarafında eksenel ve eğilme gerilmelerini topla ¦ Burulma kayma gerilmesini ve von Mises eşdeğer gerilmesini bul ¦ Akma gerilmesini von Mises değerine bölerek güvenlik katsayısını bul ¦ Normal ve kayma gerilmesinden Tresca eşdeğer gerilmesini bul ¦ Akma gerilmesini Tresca değerine bölerek güvenlik katsayısını bul}}
> Eksenel çekme ve eğilme çekmesi aynı tarafta toplanır.

? klasik
Silindirik bir kap, eksenle 30° açı yapan helisel bir kaynak dikişiyle üretilmiştir (dikişin normali çevresel doğrultuyla 30° yapar). σ_çevre = 100 MPa, σ_boy = 50 MPa ise dikişe dik normal gerilmeyi ve dikiş boyunca kayma gerilmesini bulunuz.
= Asal eksenler: x = çevresel (100), y = boyuna (50), τ = 0. Dikiş normali için θ = 30°: σ_n = 75 + 25 cos 60° = **87,5 MPa**; |τ| = 25 sin 60° ≈ **21,7 MPa**. Dikiş, çevresel doğrultuya dik bir boyuna dikişe göre (σ_n = 100 MPa) daha az normal gerilme taşır. Puanlama: eksenler 2, σ_n 2, τ 2, yorum 1. {{neden: Çevresel ve boyuna doğrultuları asal eksen takımı olarak tanımla ¦ Normal gerilme dönüşüm denkleminde otuz dereceyi yerine koy ¦ Kayma gerilmesi dönüşüm denkleminde otuz dereceyi yerine koy}}
> Helisel kaynaklı borular bu nedenle tercih edilir.

? klasik
Küresel bir depo (çap 10 m) 1,2 MPa iç basınçla gaz depolayacaktır; σ_em = 140 MPa'dır. Gerekli cidar kalınlığını bulunuz. Aynı çap ve basınçta silindirik depo için gereken kalınlık ne olurdu? Mutlak en büyük kayma gerilmesini küre için hesaplayınız.
= Küre: t ≥ pr/(2σ_em) = 1,2·5000/(280) ≈ **21,4 mm** ⇒ 22 mm. Silindir: t ≥ pr/σ_em = 1,2·5000/140 ≈ **42,9 mm** (iki kat). Küre (t = 21,4): σ₁ = σ₂ = 140, σ₃ ≈ 0 ⇒ düzlem içi τ = 0, **τ_mutlak = 70 MPa**. Puanlama: küre t 2, silindir t 2, τ_mutlak 2, yorum 1. {{neden: İnce cidarlı küre gerilme formülünden gerekli en küçük kalınlığı çek ¦ Hesaplanan kalınlığı pratik üretim için üst tam sayıya yuvarla ¦ Silindirik depo için çevresel gerilme formülünden gerekli kalınlığı çek ¦ Küresel kap yüzeyindeki üç asal gerilmeyi yaz ¦ Eşit düzlem içi gerilmelerden düzlem içi ve mutlak kaymayı bul}}
> Küresel depolar malzeme açısından en verimli biçimdir, ancak üretimi zordur.

? klasik
İnce cidarlı kap formüllerinin geçerlilik koşulunu açıklayınız. Kalın cidarlı kaplarda ne değişir?
= Formüller cidar kalınlığı boyunca gerilmenin **düzgün** olduğunu varsayar; bu, **r/t ≳ 10** (bazı kaynaklarda 20) olduğunda iyi bir yaklaşımdır. Ayrıca radyal gerilme (iç yüzeyde −p, dış yüzeyde 0) çevresel gerilmeye göre küçük kabul edilip ihmal edilir. **Kalın cidarlı** kaplarda (Lamé çözümü) çevresel gerilme kalınlık boyunca değişir ve **iç yüzeyde en büyük** olur; radyal gerilme ihmal edilemez; ince cidar formülü iç yüzey gerilmesini küçük tahmin eder. Ayrıca kapak birleşimleri, nozullar ve destekler gibi süreksizliklerde yerel eğilme gerilmeleri oluşur; bunlar ayrıca incelenir. Puanlama: koşul 2, radyal gerilme 1, kalın cidar farkları 3, süreksizlikler 1.
> Hidrolik silindirler ve top namluları kalın cidarlıdır.

? klasik
Bir silindirik tanka (r = 500 mm, t = 10 mm) hem 2 MPa iç basınç hem de 400 kN eksenel çekme kuvveti uygulanıyor. Gerilmeleri ve σ_y = 250 MPa için von Mises güvenlik katsayısını bulunuz.
= σ_çevre = pr/t = **100 MPa**. Basınçtan boyuna gerilme pr/(2t) = 50 MPa; eksenel kuvvetten P/(2πrt) = 400 000/(2π·500·10) ≈ 12,7 MPa ⇒ σ_boy ≈ **62,7 MPa**. σ_eş = √(100² − 100·62,7 + 62,7²) ≈ **87,5 MPa** ⇒ **n ≈ 2,86**. Puanlama: çevresel 1, boyuna (iki katkı) 3, von Mises 2, n 1. {{neden: İnce cidarlı silindir çevresel gerilme formülünü uygula ¦ İç basınçtan kaynaklanan boyuna gerilmeyi bul ¦ Eksenel çekme kuvvetini cidar kesit alanına bölerek ek gerilmeyi bul ¦ İki kaynaktan gelen boyuna gerilmeleri toplayarak toplam σ_boy bul ¦ Çevresel ve boyuna asal gerilmelerden von Mises eşdeğer gerilmesini bul ¦ Akma gerilmesini eşdeğer gerilmeye bölerek güvenlik katsayısını bul}}
> Süperpozisyon her gerilme bileşeni için ayrı uygulanır.
