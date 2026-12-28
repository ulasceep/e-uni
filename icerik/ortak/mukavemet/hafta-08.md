# 8. Hafta: Eğilmenin Özel Durumları

## kolay

? coktan
Dönüştürülmüş kesit yönteminde ikinci malzemenin hangi boyutu n = E₂/E₁ ile çarpılır?
- Yüksekliği
* Genişliği (tarafsız eksene paralel boyutu)
- Hem genişliği hem yüksekliği
- Alanının karekökü
- Hiçbiri
> Yükseklik değişmez, çünkü şekil değiştirme dağılımı korunmalıdır.

? coktan
Ağırlık merkezinden e kadar kaçık uygulanan eksenel P yükü neye eşdeğerdir?
- Yalnız P'ye
- Yalnız Pe momentine
* Merkezi P kuvveti ile M = Pe momentine
- P/e momentine
- Burulma momentine
> Gerilmeler süperpoze edilir: σ = P/A ± Pe/S.

? coktan
Dikdörtgen kesitli bir kolonda hiç çekme oluşmaması için basma yükünün eksantrikliği en fazla ne olabilir?
- h/2
- h/4
* h/6
- h/8
- h/12
> Orta üçte bir kuralı.

? coktan
Dolu dairesel kesitin çekirdek yarıçapı nedir?
- d/4
- d/6
* d/8
- d/12
- d/16
> e ≤ d/8. {{neden: Dairesel kesitte çekme oluşmaması için kaçıklık sınırını yaz}}

? coktan
Betonarme kirişin çekme bölgesinde betonun katkısı elastik çatlamış kesit analizinde nasıl alınır?
* İhmal edilir; çekmeyi donatı taşır
- Tam alınır
- Yarısı alınır
- n ile çarpılarak alınır
- Basmaya eklenir
> Beton çekmede çatlar.

? dy
Kompozit bir kirişte şekil değiştirme kesit boyunca doğrusaldır, ancak gerilme dağılımı malzeme sınırında sıçrama yapar.
= doğru
> σ = Eε ve E farklıdır.

? dy
Eğik eğilmede tarafsız eksen her zaman moment vektörü doğrultusundadır.
= yanlış
> tan φ = (I_z/I_y)tan θ; yalnız I_z = I_y ise çakışır. {{neden: Eğik eğilmede tarafsız eksen açısı bağıntısını yaz ¦ Atalet momentleri eşitse açıların eşit olacağını belirt}}

? dy
Eğri çubuklarda tarafsız eksen, kesitin ağırlık merkezinden eğrilik merkezine doğru kayar.
= doğru
> Bu yüzden iç lif gerilmesi daha büyüktür.

? klasik
Dönüştürülmüş kesit yöntemini adım adım açıklayınız. Dönüştürülen malzemedeki gerilme nasıl hesaplanır?
= (1) Bir **referans malzeme** seçilir (E₁). (2) Diğer malzeme için **n = E₂/E₁** hesaplanır. (3) İkinci malzemenin **genişliği n ile çarpılır**, yüksekliği aynı kalır; böylece aynı şekil değiştirmede aynı kuvveti taşıyan eşdeğer referans malzeme elde edilir. (4) Dönüştürülmüş kesitin **ağırlık merkezi** (tarafsız eksen) ve **I**'sı bulunur. (5) Referans malzemede **σ₁ = −My/I**; dönüştürülen malzemede **σ₂ = −n·My/I**. Varsayım: malzemeler arasında kayma yok, düzlem kesitler düzlem kalır. Puanlama: adımlar 5, σ₂ formülü 1, varsayım 1. {{neden: Dönüştürülmüş kesitte referans malzeme için eğilme formülünü uygula ¦ Dönüştürülen malzeme için eğilme formülünü modül oranı n ile çarp}}
> n > 1 ise malzeme genişler, n < 1 ise daralır.

? klasik
100 × 200 mm kesitli kısa bir kolona 100 kN basma kuvveti, ağırlık merkezinden 200 mm'lik kenar doğrultusunda 30 mm kaçık olarak uygulanıyor. Kesitteki en büyük ve en küçük normal gerilmeleri bulunuz. Çekme oluşur mu?
= A = 20 000 mm², S = 100·200²/6 ≈ 666 667 mm³. P/A = 5 MPa, Pe/S = 100 000·30/666 667 = 4,5 MPa. σ = −5 ∓ 4,5 ⇒ **−9,5 MPa** (yük tarafı) ve **−0,5 MPa** (diğer kenar). Her ikisi de basma ⇒ **çekme oluşmaz**; çünkü e = 30 mm < h/6 = 33,3 mm (çekirdek içinde). Puanlama: A ve S 2, iki terim 2, gerilmeler 2, yorum 1. {{neden: Dikdörtgenin kesit alanını ve eğilme doğrultusundaki kesit modülünü bul ¦ Eksenel basma ve kaçıklık momentinden doğan gerilme terimlerini bul ¦ Eksenel ve eğilme gerilmelerini süperpozisyonla birleştir ¦ İki kenar için toplama ve çıkarma yaparak uç gerilmelerini bul ¦ İki uç gerilmesinin de negatif işaretli olduğunu gözlemle ¦ }}
> e = 33,3 mm'de karşı kenarda gerilme tam sıfır olur.

? klasik
Çekirdek (kern) kavramını açıklayınız; dikdörtgen kesit için çekirdek sınırını türetiniz.
= Çekirdek, eksantrik basma yükünün **kesitte hiç çekme oluşturmadan** uygulanabileceği bölgedir; yığma duvar, beton ve taş gibi çekmeye zayıf malzemeler için önemlidir. Dikdörtgen (b × h), h doğrultusunda e: karşı kenarda σ = −P/A + Pe/S = 0 ⇒ e = S/A = (bh²/6)/(bh) = **h/6**. Benzer şekilde diğer doğrultuda b/6. Dikdörtgenin çekirdeği köşegenleri h/3 ve b/3 olan bir **eşkenar dörtgendir** (orta üçte bir kuralı). Puanlama: tanım 2, türetme 3, çekirdek şekli 2. {{neden: Karşı kenarda çekme başlamaması için toplam gerilmeyi sıfıra eşitle ¦ Kaçıklık e'yi yalnız bırakıp dikdörtgen S ve A ifadelerini yerleştir}}
> Dairede çekirdek yarıçapı d/8'dir.

? klasik
Eğik eğilmede gerilme formülünü yazınız ve tarafsız eksenin konumunun nasıl bulunduğunu açıklayınız.
= Moment M, asal eksenlerle θ açısı yapıyorsa bileşenlerine ayrılır: M_z = M cos θ, M_y = M sin θ. Süperpozisyonla **σ = −M_z·y/I_z + M_y·z/I_y**. Tarafsız eksende σ = 0 ⇒ y/z = (M_y I_z)/(M_z I_y) ⇒ **tan φ = (I_z/I_y)·tan θ** (φ: tarafsız eksenin z ekseniyle açısı). I_z > I_y ise φ > θ; tarafsız eksen zayıf eksene doğru döner. En büyük gerilme tarafsız eksenden **en uzak köşede** oluşur. Puanlama: bileşenler 2, σ formülü 2, tarafsız eksen 2, en büyük gerilme yeri 1. {{neden: Tarafsız eksen tanımı gereği normal gerilmeyi sıfıra eşitle ¦ Eğik eğilme gerilme denkleminden y bölü z oranını çek ¦ Moment oranını açı tanjantıyla değiştirip tarafsız eksen açısını yaz}}
> Simetrik olmayan profillerde (L köşebent) asal eksenler önce bulunmalıdır.

## orta

? coktan
Ahşap (E = 10 GPa) ve çelik (E = 200 GPa) kompozit kirişte ahşap referans alınırsa n kaçtır?
- 0,05
- 10
* 20
- 200
- 2
> n = E_çelik/E_ahşap. {{neden: Çeliğin elastisite modülünü referans ahşabın elastisite modülüne böl}}

? coktan
100 × 200 mm kesite P = 100 kN basma, e = 50 mm (200'lük doğrultuda) uygulanırsa karşı kenardaki gerilme nedir?
- −2,5 MPa
- 0
* +2,5 MPa (çekme)
- −12,5 MPa
- +7,5 MPa
> σ = −5 + 7,5 = +2,5; e > h/6 olduğu için çekme oluşur. {{neden: Eksenel basma ile eğilme çekme gerilmesini karşı kenarda topla ¦ }}

? coktan
100 × 200 mm kesite M = 20 kN·m, güçlü eksenle 30° açıyla etkiyorsa en büyük gerilme yaklaşık kaçtır?
- 30 MPa
- 40 MPa
* 56 MPa
- 75 MPa
- 120 MPa
> 17,32×10⁶·100/6,67×10⁷ + 10×10⁶·50/1,67×10⁷ ≈ 26 + 30. {{neden: İki asal eksendeki eğilme gerilmelerini en kritik köşede topla}}

? coktan
Kalın eğri bir çubukta (kanca) en büyük eğilme gerilmesi genellikle nerededir?
* İç (eğrilik merkezine yakın) liflerde
- Dış liflerde
- Ağırlık merkezinde
- Tarafsız eksende
- Her yerde eşit
> Hiperbolik dağılım iç liflerde yoğunlaşır.

? dy
Betonarme kirişte tarafsız eksen derinliği x, b·x²/2 = n·A_s·(d − x) denkleminden bulunur.
= doğru
> Basınç bölgesinin ve dönüştürülmüş çeliğin alan momentleri eşitlenir.

? dy
Kompozit kirişte en büyük gerilme her zaman tarafsız eksenden en uzak lifte oluşur.
= yanlış
> Daha rijit malzeme, daha yakında olsa bile n katı gerilme taşıyabilir.

? klasik
100 mm × 200 mm ahşap kirişin (E = 10 GPa) altına 100 mm × 10 mm çelik levha (E = 200 GPa) yapıştırılmıştır. Kiriş 20 kN·m pozitif moment taşıyor. Tarafsız eksenin yerini, dönüştürülmüş kesitin atalet momentini, ahşap üst lifi ve çelik alt lifi gerilmelerini bulunuz.
= n = 20; çelik 2000 × 10 mm ahşaba dönüşür. Alttan: ahşap A = 20 000, y = 110; çelik A' = 20 000, y = 5 ⇒ **ȳ = 57,5 mm**. I = 100·200³/12 + 20 000·52,5² + 2000·10³/12 + 20 000·52,5² ≈ **1,771×10⁸ mm⁴**. Ahşap üst (y = 152,5): σ = 20×10⁶·152,5/1,771×10⁸ ≈ **17,2 MPa basma**. Çelik alt (y = 57,5): σ = 20·20×10⁶·57,5/1,771×10⁸ ≈ **129,9 MPa çekme**. Puanlama: n 1, ȳ 2, I 2, iki gerilme 2. {{neden: Modül oranını bul ve çeliğin genişliğini n ile çarp ¦ Ahşap kesitin alanını ve alt kenardan ağırlık merkezi uzaklığını yaz ¦ Dönüştürülmüş çeliğin alanını ve alt kenardan uzaklığını yaz ¦ Alan ağırlıklı ortalama ile tarafsız eksen konumunu bul ¦ Paralel eksen teoremiyle her iki parçanın atalet momentlerini topla ¦ Referans ahşabın üst lifinde eğilme gerilmesi formülünü uygula ¦ Dönüştürülen çeliğin alt lif gerilmesini n ile çarparak bul}}
> Levha olmasaydı ahşap uç gerilmesi 30 MPa olurdu.

? klasik
Altına çelik levha yapıştırılmış 210 mm yüksekliğindeki bir ahşap kirişte (ȳ = 57,5 mm alttan, I = 1,771×10⁸ mm⁴ ahşap cinsinden, n = 20) ahşabın emniyetli gerilmesi 12 MPa, çeliğinki 150 MPa'dır. Kirişin taşıyabileceği en büyük momenti bulunuz.
= Ahşap (üst lif, y = 152,5): M ≤ 12·1,771×10⁸/152,5 ≈ **13,9 kN·m**. Çelik (alt lif, y = 57,5): M ≤ 150·1,771×10⁸/(20·57,5) ≈ **23,1 kN·m**. Küçüğü yönetir: **M_em ≈ 13,9 kN·m** (ahşap kritik). Puanlama: ahşap sınırı 3, çelik sınırı 3, sonuç 1. {{neden: Ahşap emniyet gerilmesine göre izin verilen en büyük momenti çek ¦ Çelik emniyet gerilmesi ve n çarpanıyla izin verilen momenti çek ¦ }}
> Çelik levha ahşaba göre fazla güçlü; üste de levha eklemek daha dengeli olur.

? klasik
Betonarme bir kirişte b = 300 mm, faydalı yükseklik d = 500 mm, donatı alanı A_s = 1500 mm², n = 8'dir. M = 100 kN·m için tarafsız eksen derinliğini, çatlamış kesit atalet momentini, beton ve çelik gerilmelerini bulunuz.
= 300x²/2 = 8·1500(500 − x) ⇒ 150x² + 12 000x − 6×10⁶ = 0 ⇒ **x ≈ 164 mm**. I = 300·164³/3 + 12 000·(500 − 164)² ≈ **1,796×10⁹ mm⁴**. σ_c = Mx/I = 100×10⁶·164/1,796×10⁹ ≈ **9,1 MPa** (basma). σ_s = nM(d − x)/I = 8·100×10⁶·336/1,796×10⁹ ≈ **149,7 MPa** (çekme). Puanlama: denklem 2, x 1, I 2, gerilmeler 2. {{neden: Tarafsız eksen için beton ve dönüştürülmüş donatı statik momentlerini eşitle ¦ Denklemi düzenleyerek x'e bağlı ikinci dereceden denklem kur ¦ İkinci dereceden denklemin pozitif kökünü tarafsız eksen derinliği al ¦ Basma betonu ve dönüştürülmüş donatının tarafsız eksene göre ataletini topla ¦ Beton üst lifinde eğilme gerilmesi formülünü uygula ¦ Donatı gerilmesini modül oranı n ile çarparak bul}}
> Gerçek tasarım taşıma gücü yöntemiyle yapılır; bu elastik kontroldür.

? klasik
300 mm × 400 mm kolona 600 kN basma yükü, 400'lük kenar doğrultusunda 50 mm, 300'lük kenar doğrultusunda 40 mm kaçık olarak uygulanıyor. Dört köşedeki gerilmeleri bulunuz.
= A = 120 000 mm² ⇒ P/A = 5 MPa. S (400 doğrultusu) = 300·400²/6 = 8×10⁶ ⇒ Pe/S = 600 000·50/8×10⁶ = 3,75 MPa. S (300 doğrultusu) = 400·300²/6 = 6×10⁶ ⇒ 600 000·40/6×10⁶ = 4 MPa. Köşeler: −5 − 3,75 − 4 = **−12,75 MPa** (yükün bulunduğu köşe); −5 − 3,75 + 4 = **−4,75**; −5 + 3,75 − 4 = **−5,25**; −5 + 3,75 + 4 = **+2,75 MPa (çekme)** (karşı köşe). Puanlama: P/A 1, iki moment terimi 2, dört köşe 4. {{neden: Dikdörtgen kolonun kesit alanını çarpımla bul ¦ Eksenel yükü alana bölerek düzgün basma gerilmesini bul ¦ Uzun kenar doğrultusundaki eğilme için kesit modülünü bul ¦ Bu doğrultudaki kaçıklık momentini kesit modülüne böl ¦ Kısa kenar doğrultusundaki eğilme için kesit modülünü bul ¦ Bu doğrultudaki kaçıklık momentini kesit modülüne böl ¦ Yük tarafındaki köşede tüm basma terimlerini topla ¦ İlgili köşedeki işaretlere göre gerilme terimlerini birleştir ¦ Diğer ara köşedeki işaretlere göre gerilme terimlerini birleştir ¦ Karşı köşede iki eğilme çekme terimini basmayla topla}}
> Yük, eşkenar dörtgen biçimli çekirdeğin dışındadır.

? klasik
C biçimli bir mengene gövdesinin kritik kesiti 20 mm × 40 mm dikdörtgendir; 5 kN sıkma kuvveti kesitin ağırlık merkezinden 100 mm uzaktaki vida ekseni boyunca etkiyor. Kesitteki en büyük çekme ve basma gerilmelerini bulunuz.
= Kesitte N = 5 kN (çekme) ve M = 5·100 = 500 N·m. A = 800 mm² ⇒ P/A = 6,25 MPa. S = 20·40²/6 ≈ 5333 mm³ ⇒ M/S = 500 000/5333 ≈ 93,75 MPa. İç kenar (vidaya yakın): **σ = 6,25 + 93,75 = 100 MPa çekme**; dış kenar: **6,25 − 93,75 = −87,5 MPa basma**. Puanlama: iç kuvvetler 2, iki terim 2, gerilmeler 3. {{neden: Kuvveti kesit merkezine taşıyarak eksenel kuvvet ve momenti bul ¦ Kritik dikdörtgen kesitin alanını çarpımla bul ¦ Eksenel çekme kuvvetini alana bölerek düzgün gerilmeyi bul ¦ Eğilme doğrultusu için dikdörtgen kesit modülünü bul ¦ Eğilme momentini kesit modülüne bölerek eğilme gerilmesini bul ¦ İç kenarda eksenel çekme ile eğilme çekme gerilmesini topla ¦ Dış kenarda eksenel çekmeden eğilme basma gerilmesini çıkar}}
> Bu tür parçalarda eğilme terimi baskındır.

? klasik
Kalınlığı 10'ar mm, genişliği 50 mm olan alüminyum (E = 70 GPa, üstte) ve çelik (E = 200 GPa, altta) şeritten yapılmış iki katmanlı kiriş 100 N·m moment taşıyor. Çeliği referans alarak tarafsız ekseni, I'yı, alüminyum üst ve çelik alt lif gerilmelerini bulunuz.
= n = 70/200 = 0,35 ⇒ alüminyum genişliği 17,5 mm. Alttan: A_Al = 175 mm², y = 15; A_s = 500, y = 5 ⇒ **ȳ ≈ 7,59 mm**. I = 17,5·10³/12 + 175·7,41² + 50·10³/12 + 500·2,59² ≈ **18 590 mm⁴**. Al üst (y = 12,41): σ = 0,35·100 000·12,41/18 590 ≈ **23,4 MPa**. Çelik alt (y = 7,59): σ = 100 000·7,59/18 590 ≈ **40,8 MPa**. Puanlama: n ve dönüşüm 2, ȳ 1, I 2, gerilmeler 2. {{neden: Alüminyumun elastisite modülünü referans çeliğinkine böl ¦ Alüminyumun genişliğini modül oranı n ile çarp ¦ Dönüştürülmüş alüminyumun alanını ve alt kenardan uzaklığını yaz ¦ Çelik şeridin alanını ve alt kenardan uzaklığını yaz ¦ Alan ağırlıklı ortalama ile tarafsız eksen konumunu bul ¦ Paralel eksen teoremiyle toplam atalet momentini belirle ¦ Alüminyum üst lif gerilmesini n çarpanıyla birlikte bul ¦ Referans çelik alt lifinde eğilme gerilmesi formülünü uygula}}
> Tarafsız eksen rijit malzemeye (çelik) doğru kaymıştır.

? klasik
Bir dikdörtgen kesitli çubuk (40 mm × 60 mm) 50 kN çekme kuvvetini 60'lık doğrultuda ağırlık merkezinden 10 mm kaçık olarak taşıyor. En büyük ve en küçük gerilmeleri bulunuz; sonucu yorumlayınız.
= A = 2400 mm² ⇒ P/A ≈ 20,8 MPa. S = 40·60²/6 = 24 000 mm³ ⇒ Pe/S = 50 000·10/24 000 ≈ 20,8 MPa. σ_max = **41,7 MPa**, σ_min = **0**. e = 10 mm = h/6 olduğundan bir kenarda gerilme tam sıfırdır; kaçıklık, gerilmeyi merkezi yüklemeye göre **iki katına** çıkarmıştır. Puanlama: iki terim 3, gerilmeler 2, yorum 2. {{neden: Dikdörtgen kesit alanını çarpımla bul ¦ Çekme kuvvetini alana bölerek ortalama gerilmeyi bul ¦ Eğilme doğrultusundaki kesit modülünü dikdörtgen formülüyle bul ¦ Kaçıklık momentini kesit modülüne bölerek eğilme gerilmesini bul ¦ Eksenel ve eğilme gerilmelerini toplayıp çıkararak uç değerleri bul}}
> Bağlantılarda küçük kaçıklıklar bile önemlidir.

## zor

? coktan
Dikdörtgen kesitte I_z = 4I_y ve moment güçlü eksenle 30° yapıyorsa tarafsız eksenin açısı yaklaşık kaçtır?
- 30°
- 45°
* 66,6°
- 81°
- 90°
> tan φ = 4·tan 30° ≈ 2,31. {{neden: Atalet momentleri oranını açı tanjantıyla çarp}}

? coktan
Eğri çubukta (b = 20, h = 50, r_i = 100, r_o = 150 mm) tarafsız eksen yarıçapı R yaklaşık kaçtır?
- 125,0 mm
* 123,3 mm
- 120,0 mm
- 127,5 mm
- 100,0 mm
> R = h/ln(r_o/r_i) = 50/ln 1,5. {{neden: Dikdörtgen eğri çubukta tarafsız eksen yarıçapı formülünü uygula}}

? coktan
Betonarme kirişte donatı alanı artırılırsa tarafsız eksen derinliği x nasıl değişir?
- Azalır
* Artar
- Değişmez
- Sıfır olur
- Kesitin dışına çıkar
> Daha fazla çelik, dengeyi sağlamak için daha büyük basınç bölgesi gerektirir.

? klasik
Dikdörtgen kesitli (b = 20 mm, h = 50 mm) eğri bir çubuğun iç yarıçapı 100 mm, dış yarıçapı 150 mm'dir; çubuk 1 kN·m eğilme momenti taşıyor. Tarafsız eksenin yerini, iç ve dış lif gerilmelerini bulunuz ve düz kiriş formülüyle karşılaştırınız.
= r̄ = 125 mm. R = h/ln(r_o/r_i) = 50/ln 1,5 ≈ **123,3 mm** ⇒ e = r̄ − R ≈ 1,68 mm (ağırlık merkezinden içe doğru). A = 1000 mm². σ = M(R − r)/(Aer): iç lif (r = 100): 10⁶·23,3/(1000·1,685·100) ≈ **138 MPa**; dış lif (r = 150): 10⁶·(−26,7)/(1000·1,685·150) ≈ **−106 MPa** (ters işaretli). Düz kiriş: M/S = 10⁶/(20·50²/6) = **120 MPa** her iki yüzde. Düz formül iç lif gerilmesini ~%13 **küçük tahmin eder**. Puanlama: R ve e 2, iç 2, dış 2, karşılaştırma 1. {{neden: İç ve dış yarıçapların ortalamasıyla ağırlık merkezi yarıçapını bul ¦ Dikdörtgen eğri çubuk için tarafsız eksen yarıçapı formülünü uygula ¦ Ağırlık merkezi ile tarafsız eksen yarıçapı farkından kaçıklığı bul ¦ Dikdörtgen kesit alanını çarpımla bul ¦ Eğri çubuk formülünde iç yarıçapı koyarak iç lif gerilmesini bul ¦ Eğri çubuk formülünde dış yarıçapı koyarak dış lif gerilmesini bul ¦ Karşılaştırma için düz kiriş eğilme gerilmesi formülünü uygula}}
> r̄/h = 2,5; bu oran küçüldükçe hata büyür.

? klasik
100 mm × 200 mm (dik) dikdörtgen kesitli bir aşığa, çatı eğimi nedeniyle 20 kN·m'lik moment güçlü eksenle 30° açı yaparak etkiyor. Bileşen momentleri, en büyük gerilmeyi ve tarafsız eksen doğrultusunu bulunuz; düz yüklemeyle karşılaştırınız.
= M_z = 20 cos 30° ≈ 17,32 kN·m; M_y = 20 sin 30° = 10 kN·m. I_z = 100·200³/12 = 6,67×10⁷; I_y = 200·100³/12 = 1,67×10⁷ mm⁴. Köşede: σ = 17,32×10⁶·100/6,67×10⁷ + 10×10⁶·50/1,67×10⁷ ≈ 26,0 + 30,0 = **56,0 MPa**. tan φ = (I_z/I_y)tan 30° = 4·0,577 ⇒ **φ ≈ 66,6°**. Düz yüklemede (θ = 0) σ = 30 MPa; 30°'lik eğim gerilmeyi **~1,87 kat** artırmıştır. Puanlama: bileşenler 2, I'lar 1, σ 2, φ 1, karşılaştırma 1. {{neden: Kosinüs bileşeniyle güçlü eksen momentini ayır ¦ Sinüs bileşeniyle zayıf eksen momentini ayır ¦ Güçlü eksen etrafındaki dikdörtgen atalet momentini bul ¦ Zayıf eksen etrafındaki dikdörtgen atalet momentini bul ¦ İki eksendeki eğilme gerilmelerini kritik köşede süperpozisyonla topla ¦ Eğik eğilme tarafsız eksen açısı formülünü uygula ¦ Ters tanjant alarak tarafsız eksen açısını bul}}
> Aşıklar bu yüzden gergi çubuklarıyla zayıf eksende desteklenir.

? klasik
Bir duvar ayağı 0,6 m × 1,2 m kesitli taş bloktur (1,2 m doğrultusunda eğilme). Ayağa 360 kN düşey yük ve rüzgârdan 45 kN·m moment etkiyor. Tabandaki gerilme dağılımını bulunuz; çekme oluşmaması için izin verilen en büyük momenti hesaplayınız.
= A = 0,72 m² ⇒ P/A = 360/0,72 = 500 kPa. S = 0,6·1,2²/6 = 0,144 m³ ⇒ M/S = 45/0,144 = 312,5 kPa. σ = −500 ∓ 312,5 ⇒ **−812,5 kPa** ve **−187,5 kPa** (her ikisi basma, çekme yok). Eşdeğer e = M/P = 0,125 m < h/6 = 0,2 m ✓. Çekme olmaması için M ≤ P·h/6 = 360·0,2 = **72 kN·m**. Puanlama: P/A 1, M/S 2, dağılım 2, M_max 2. {{neden: Duvar ayağının taban alanını çarpımla bul ¦ Düşey yükü alana bölerek düzgün basma gerilmesini bul ¦ Eğilme doğrultusunda dikdörtgen kesit modülünü bul ¦ Rüzgâr momentini kesit modülüne bölerek eğilme gerilmesini bul ¦ Eksenel basma ile eğilme gerilmesini süperpozisyonla birleştir ¦ Toplama ve çıkarma yaparak iki kenardaki taban gerilmelerini bul ¦ Eşdeğer kaçıklığı bulup dikdörtgen çekirdek sınırıyla karşılaştır ¦ Çekirdek sınırına göre izin verilen en büyük momenti bul}}
> Yığma yapılarda çekirdek kontrolü temel kriterdir.

? klasik
Betonarme kirişte (b = 300, d = 500, A_s = 1500 mm², n = 8, x ≈ 164 mm, I ≈ 1,796×10⁹ mm⁴) betonun emniyetli gerilmesi 10 MPa, çeliğin 160 MPa'dır. Kirişin taşıyabileceği en büyük momenti ve kesitin dengeli olup olmadığını belirleyiniz.
= Beton: M ≤ σ_cI/x = 10·1,796×10⁹/164 ≈ **109,5 kN·m**. Çelik: M ≤ σ_sI/(n(d − x)) = 160·1,796×10⁹/(8·336) ≈ **106,9 kN·m**. **M_em ≈ 106,9 kN·m** (çelik kritik). İki sınır birbirine çok yakın ⇒ kesit **dengeli kesite yakındır**; çelik önce sınıra ulaştığı için davranış sünek (uyarı veren) tarafta kalır. Puanlama: beton sınırı 3, çelik sınırı 3, yorum 1. {{neden: Beton emniyet gerilmesine göre izin verilen momenti çek ¦ Donatı emniyet gerilmesi ve n çarpanıyla izin verilen momenti çek ¦ İki sınırdan küçük olanı kesitin emniyetli momenti seç}}
> Az donatılı kesitler sünek, aşırı donatılı kesitler gevrek kırılır.

? klasik
Ahşap kiriş (100 × 200 mm, E = 10 GPa) hem altına hem üstüne 100 × 10 mm çelik levha (E = 200 GPa) yapıştırılarak güçlendiriliyor. M = 20 kN·m için ahşap ve çelik en büyük gerilmelerini bulunuz ve tek levhalı durumla (ahşap 17,2, çelik 129,9 MPa) karşılaştırınız.
= Simetrik ⇒ tarafsız eksen ortada. Ahşap cinsinden: I = 100·200³/12 + 2[2000·10³/12 + 20 000·105²] ≈ 6,667×10⁷ + 2(1,667×10⁵ + 2,205×10⁸) ≈ **5,08×10⁸ mm⁴**. Ahşap uç (y = 100): σ = 20×10⁶·100/5,08×10⁸ ≈ **3,9 MPa**. Çelik dış (y = 110): σ = 20·20×10⁶·110/5,08×10⁸ ≈ **86,6 MPa**. İki levha I'yı ~2,9 kat artırır; ahşap gerilmesi 17,2'den 3,9'a, çelik 129,9'dan 86,6 MPa'ya düşer. Puanlama: I 3, ahşap 1, çelik 2, karşılaştırma 1. {{neden: Kesitin üst ve alt yerleşiminin özdeş olduğunu belirt ¦ Simetri nedeniyle tarafsız ekseni kesit ortasına yerleştir ¦ Paralel eksen teoremiyle ahşap ve dönüştürülmüş levhaların ataletini topla ¦ Ahşap uç lifinde eğilme gerilmesi formülünü uygula ¦ Dönüştürülen çeliğin dış lif gerilmesini n ile çarparak bul}}
> Simetrik güçlendirme her iki malzemeyi de daha dengeli kullanır.

? klasik
Eksantrik basma yükü taşıyan dairesel kolonda (çap d) çekme oluşmaması için yükün kalması gereken çekirdek yarıçapını türetiniz. d = 400 mm ve P = 500 kN için e = 60 mm iken en büyük ve en küçük gerilmeleri bulunuz.
= Kenarda σ = −P/A + Pe/S = 0 ⇒ e = S/A = (πd³/32)/(πd²/4) = **d/8**. d = 400 ⇒ çekirdek yarıçapı **50 mm**. A = π·400²/4 ≈ 125 664 mm² ⇒ P/A ≈ 3,98 MPa. S = π·400³/32 ≈ 6,283×10⁶ mm³ ⇒ Pe/S = 500 000·60/6,283×10⁶ ≈ 4,77 MPa. σ = −3,98 ∓ 4,77 ⇒ **−8,75 MPa** ve **+0,80 MPa (çekme)**. e = 60 > 50 olduğundan beklendiği gibi çekme oluşur. Puanlama: türetme 2, çekirdek 1, iki terim 2, gerilmeler ve yorum 2. {{neden: Kenarda çekme başlamaması için toplam gerilmeyi sıfıra eşitle ¦ Kaçıklık e'yi yalnız bırakıp daire S ve A ifadelerini yerleştir ¦  ¦ Verilen çapı sekize bölerek çekirdek yarıçapını bul ¦ Daire kesit alanı formülünü uygula ¦ Basma yükünü alana bölerek düzgün gerilmeyi bul ¦ Dolu daire kesit modülü formülünü uygula ¦ Kaçıklık momentini kesit modülüne bölerek eğilme gerilmesini bul ¦ Eksenel ve eğilme gerilmelerini süperpozisyonla birleştir ¦ Toplama ve çıkarma ile en büyük ve en küçük gerilmeleri bul ¦ }}
> Çekirdek dışındaki yüklerde çekme kaçınılmazdır.

? klasik
Kompozit kirişlerde iki malzemenin birlikte çalışabilmesi için hangi koşul gereklidir? Bağlantı zayıfsa ne olur? Uygulamadan iki örnek veriniz.
= Malzemeler arasında **kayma (göreli kayma) olmamalı**; ara yüzdeki kayma kuvvetini yapıştırıcı, çivi, bulon veya kayma bağlantı elemanları (stud) taşımalıdır. Böylece düzlem kesit varsayımı tüm kesit için geçerli olur ve tek bir tarafsız eksen oluşur. Bağlantı zayıfsa katmanlar **ayrı ayrı eğilir**, her biri kendi tarafsız ekseni etrafında çalışır; kesitin atalet momenti ve dayanımı belirgin biçimde düşer, sehim artar. Örnekler: **çelik–beton kompozit döşeme** (kayma çivileri), **çelik levhayla güçlendirilmiş ahşap kiriş**, **sandviç paneller**, **bimetal şeritler**, **betonarme** (donatı–beton aderansı). Puanlama: koşul 2, zayıf bağlantı sonucu 3, örnekler 2.
> Bağlantıdaki kayma akışı 9. haftada hesaplanır.

? klasik
Eksantrik basma yükü altındaki bir kolonda tarafsız eksenin konumunu bulunuz: 100 × 200 mm kesit, P = 100 kN, e = 50 mm (200'lük doğrultuda). Tarafsız eksen kesitin içinde mi?
= σ(y) = −P/A + (Pe/I)·y (y: ağırlık merkezinden, yükün ters tarafı pozitif). P/A = 5 MPa; I = 100·200³/12 = 6,667×10⁷ mm⁴; Pe/I = 100 000·50/6,667×10⁷ = 0,075 MPa/mm. σ = 0 ⇒ y = 5/0,075 ≈ **66,7 mm** (ağırlık merkezinden yükün tersi yönünde). Kesitin yarı yüksekliği 100 mm olduğundan tarafsız eksen **kesitin içindedir**; ondan sonraki 33,3 mm'lik şerit **çekmededir** (kenarda +2,5 MPa). Genel ifade: y₀ = I/(Ae) = r²/e. Puanlama: σ(y) ifadesi 2, değerler 2, konum 2, yorum 1. {{neden: Eksantrik basma için kesit boyunca gerilme dağılımı denklemini yaz ¦ Eksenel yükü alana bölerek düzgün basma terimini bul ¦ Eğilme doğrultusunda dikdörtgen atalet momentini bul ¦ Eğilme gerilmesinin konuma göre eğimini bul ¦ Tarafsız eksen konumunu bulmak için gerilmeyi sıfıra eşitle ¦ Denklemden tarafsız eksenin ağırlık merkezine uzaklığını çöz ¦ Atalet yarıçapı cinsinden tarafsız eksen uzaklığının genel ifadesini yaz}}
> e küçüldükçe tarafsız eksen kesitten uzaklaşır; e = h/6'da tam kenara gelir.

? klasik
Dikdörtgen kesitli (b = 30 mm, h = 60 mm) bir vinç kancasının kritik kesitinde iç yarıçap 60 mm, dış yarıçap 120 mm'dir. 10 kN'luk yük, eğrilik merkezinden geçen düşey doğrultuda etkiyor (moment kolu r̄ = 90 mm). Eğri çubuk formülüyle iç ve dış lif gerilmelerini bulunuz.
= Kesitte N = 10 kN (çekme), M = P·r̄ = 10·0,09 = 0,9 kN·m. A = 1800 mm². R = 60/ln 2 ≈ **86,6 mm**, e = 90 − 86,6 ≈ 3,44 mm. Eğilme: iç (r = 60): 0,9×10⁶·26,6/(1800·3,44·60) ≈ 64,4 MPa; dış (r = 120): 0,9×10⁶·(−33,4)/(1800·3,44·120) ≈ −40,5 MPa. P/A ≈ 5,6 MPa eklenir: **iç ≈ +70 MPa (çekme)**, **dış ≈ −35 MPa (basma)**. Puanlama: iç kuvvetler 2, R ve e 2, iki gerilme 3. {{neden: Yükü kesit merkezine taşıyarak eksenel kuvvet ve momenti bul ¦ Dikdörtgen kesit alanını çarpımla bul ¦ Eğri çubuk tarafsız eksen yarıçapını ve kaçıklığını bul ¦ Eğri çubuk formülüyle iç lifteki eğilme gerilmesini bul ¦ Eğri çubuk formülüyle dış lifteki eğilme gerilmesini bul}}
> Kancaların iç tarafı bu yüzden daha kalın yapılır (trapez kesit).
