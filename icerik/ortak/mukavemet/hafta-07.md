# 7. Hafta: Eğilme Gerilmeleri

## kolay

? coktan
Eğilme formülü hangisidir?
* σ = My/I
- σ = Tρ/J
- σ = P/A
- σ = VQ/(It)
- σ = MI/y
> Gerilme tarafsız eksenden uzaklıkla doğrusal artar.

? coktan
Saf eğilmede tarafsız eksen nereden geçer?
- Kesitin üst kenarından
- Kesitin alt kenarından
* Kesitin ağırlık merkezinden
- Kesme merkezinden
- Mesnetten
> Net eksenel kuvvetin sıfır olması koşulundan.

? coktan
b genişlikli, h yükseklikli dikdörtgen kesitin ağırlık merkezinden geçen yatay eksene göre atalet momenti nedir?
- bh²/6
* bh³/12
- b³h/12
- bh³/3
- bh/12
> Kesit modülü S = bh²/6.

? coktan
Dolu dairesel kesitin kesit modülü nedir?
- πd²/4
- πd⁴/64
* πd³/32
- πd³/16
- πd⁴/32
> S = I/c = (πd⁴/64)/(d/2). {{neden: Dairenin atalet momentini dış yarıçapa bölerek kesit modülünü bul}}

? coktan
Pozitif eğilme momentinde (gülen yüz) kesitin hangi lifleri basmaya çalışır?
* Tarafsız eksenin üstündeki lifler
- Tarafsız eksenin altındaki lifler
- Yalnız tarafsız eksen
- Tüm kesit
- Hiçbiri
> Alt lifler çekmededir.

? dy
Dikdörtgen kesitli bir kiriş, yükseklik yönü yük doğrultusunda olacak şekilde (dik) konulduğunda daha yüksek eğilme dayanımı gösterir.
= doğru
> S = bh²/6; yükseklik karesiyle etkilidir.

? dy
Eğilme gerilmesi kesit boyunca düzgün dağılır.
= yanlış
> Tarafsız eksende sıfır, uç liflerde en büyüktür.

? dy
Paralel eksen teoremine göre bir alanın herhangi bir eksene göre atalet momenti, ağırlık merkezinden geçen paralel eksene göre olandan küçük olamaz.
= doğru
> I = I_c + Ad² ≥ I_c.

? klasik
100 mm × 200 mm (b × h) dikdörtgen kesitli bir kiriş 40 kN·m eğilme momenti taşıyor. Atalet momentini, kesit modülünü ve en büyük eğilme gerilmesini bulunuz.
= I = bh³/12 = 100·200³/12 = **6,67×10⁷ mm⁴**. S = bh²/6 = 100·200²/6 = **6,67×10⁵ mm³**. σ_max = M/S = 40×10⁶/6,67×10⁵ = **60 MPa** (üst lif basma, alt lif çekme). Puanlama: I 2, S 2, σ 2, işaret yorumu 1. {{neden: Dikdörtgen kesitin ağırlık merkezi eksenine göre atalet momentini yaz ¦ Dikdörtgen kesit modülünü bul ¦ Eğilme momentini kesit modülüne bölerek en büyük gerilmeyi bul}}
> Aynı kesit yatık konsaydı S = 3,33×10⁵ mm³ ve σ = 120 MPa olurdu.

? klasik
Saf eğilmede kullanılan varsayımları yazınız ve tarafsız eksenin neden kesitin ağırlık merkezinden geçtiğini gösteriniz.
= Varsayımlar: (1) kesitler eğilmeden sonra **düzlem kalır** ve eğilmiş eksene dik kalır; (2) malzeme **homojen, doğrusal elastik**, çekme ve basmada E aynı; (3) kirişin bir **simetri düzlemi** var ve moment bu düzlemde; (4) küçük şekil değiştirme. Düzlem kesit varsayımından ε = −y/ρ, Hooke'tan σ = −Ey/ρ. Saf eğilmede eksenel kuvvet yoktur: ∫σ dA = −(E/ρ)∫y dA = 0 ⇒ **∫y dA = 0**, yani y'nin ölçüldüğü eksen (tarafsız eksen) kesitin **ağırlık merkezinden** geçer. Puanlama: varsayımlar 3, ε ve σ 2, ağırlık merkezi ispatı 2. {{neden:  ¦ Normal gerilmelerin kesit üzerindeki integralini sıfıra eşitle}}
> Eksenel kuvvet de varsa tarafsız eksen kayar (8. hafta).

? klasik
Paralel eksen teoremini yazınız ve bileşik bir kesitin atalet momentinin bulunma adımlarını açıklayınız.
= Teorem: **I = I_c + A·d²**; I_c parçanın kendi ağırlık merkezinden geçen eksene göre atalet momenti, A alanı, d iki paralel eksen arasındaki uzaklık. Adımlar: (1) kesiti basit parçalara (dikdörtgen, daire, üçgen) ayır; (2) bir referans eksen seçip bileşik kesitin ağırlık merkezini bul: ȳ = ΣA_iy_i/ΣA_i; (3) her parça için I_c,i'yi ve d_i = y_i − ȳ'yi hesapla; (4) **I = Σ(I_c,i + A_id_i²)**; boşluklar negatif alan olarak çıkarılır. Puanlama: teorem 2, adımlar 4, boşluk notu 1. {{neden: -}}
> d her zaman bileşik kesitin ağırlık merkezine göre ölçülür.

? klasik
Kiriş boyutlandırmasında kesit modülünün rolünü açıklayınız. Neden I profiller eğilmeye karşı dikdörtgen kesitlerden daha verimlidir?
= Eğilmede σ_max = M/S olduğundan, belirli bir emniyetli gerilme için **gerekli kesit modülü S ≥ M_max/σ_em**'dir; kiriş bu S'yi sağlayan en hafif kesitle seçilir. Gerilme tarafsız eksende sıfır, uç liflerde en büyük olduğundan tarafsız eksene yakın malzeme az çalışır; atalet momenti y² ile ağırlıklıdır. **I profilde** malzemenin çoğu **başlıklarda**, tarafsız eksenden uzakta toplanır; ince gövde başlıkları birbirine bağlar ve kesme kuvvetini taşır. Böylece aynı alanla çok daha büyük I ve S elde edilir ⇒ **daha hafif kiriş**. Sakıncası: ince parçalarda yerel burkulma ve yanal burulmalı burkulma. Puanlama: S'nin rolü 3, verimlilik açıklaması 3, sakınca 1.
> Kutu ve boru kesitler de aynı nedenle verimlidir.

## orta

? coktan
60 mm çaplı dolu mil 2 kN·m eğilme momenti taşıyor. En büyük eğilme gerilmesi yaklaşık kaçtır?
- 47 MPa
* 94 MPa
- 141 MPa
- 189 MPa
- 377 MPa
> S = π·60³/32 ≈ 21 206 mm³. {{neden: Dolu dairesel kesit modülünü bul}}

? coktan
M = 80 kN·m ve σ_em = 150 MPa için gerekli en küçük kesit modülü kaçtır?
- 53 333 mm³
* 533 333 mm³
- 1 200 000 mm³
- 5 333 mm³
- 12 000 mm³
> S = M/σ_em = 80×10⁶/150. {{neden: Eğilme gerilmesi formülünden gerekli kesit modülünü çek}}

? coktan
EI = 1,33×10¹³ N·mm² olan kirişe 40 kN·m moment uygulanırsa eğrilik yarıçapı yaklaşık kaçtır?
- 33 m
* 333 m
- 3,3 m
- 3333 m
- 0,33 m
> ρ = EI/M. {{neden: Eğrilik bağıntısından eğrilik yarıçapı ρ'yu çek}}

? coktan
Dökme demirden yapılmış T kesitli kirişte pozitif moment etkiyorsa başlık hangi tarafta olmalıdır?
* Altta (çekme tarafında), çekme lifleri tarafsız eksene yakın olsun
- Üstte, böylece çekme lifleri tarafsız eksenden uzak olsun
- Fark etmez
- Yanda
- Kesit simetrik yapılmalıdır, T kullanılamaz
> Dökme demir çekmede zayıftır; çekme tarafındaki c küçük tutulur.

? dy
Kesit modülü aynı olan iki kirişten hafif olanı eğilme açısından daha verimli bir kesittir.
= doğru
> Aynı S'yi daha az malzemeyle sağlar.

? dy
Simetrik olmayan bir kesitte pozitif momentte üst ve alt lif gerilmeleri her zaman eşit büyüklüktedir.
= yanlış
> c değerleri farklı olduğundan gerilmeler de farklıdır.

? klasik
T kesitli bir kirişin başlığı 120 mm × 20 mm, gövdesi 20 mm × 100 mm'dir (toplam yükseklik 120 mm, başlık üstte). Ağırlık merkezinin yerini, atalet momentini ve 10 kN·m pozitif momentte üst ve alt lif gerilmelerini bulunuz.
= Alttan: başlık A₁ = 2400 mm², y₁ = 110; gövde A₂ = 2000 mm², y₂ = 50. ȳ = (2400·110 + 2000·50)/4400 ≈ **82,7 mm**. I = 120·20³/12 + 2400·27,27² + 20·100³/12 + 2000·32,73² ≈ 80 000 + 1 785 000 + 1 666 667 + 2 142 000 ≈ **5,67×10⁶ mm⁴**. Üst lif (c = 37,3 mm): σ = −10×10⁶·37,3/5,67×10⁶ ≈ **−65,7 MPa** (basma); alt lif (c = 82,7 mm): ≈ **+145,8 MPa** (çekme). Puanlama: ȳ 2, I 3, gerilmeler 2. {{neden: Başlığın alanını ve tabandan ağırlık merkezi yüksekliğini belirle ¦ Gövdenin alanını ve tabandan ağırlık merkezi yüksekliğini belirle ¦ Alan ağırlıklı ortalamayla bileşik kesitin ağırlık merkezini bul ¦ Her iki parça için paralel eksen teoremini uygulayıp topla ¦ Tarafsız eksenden üst life uzaklıkla basma gerilmesini bul ¦ Tarafsız eksenden alt life uzaklıkla çekme gerilmesini bul}}
> En büyük gerilme tarafsız eksenden en uzak lifte (gövde ucu) oluşur.

? klasik
M = 80 kN·m eğilme momenti taşıyacak, yüksekliği genişliğinin iki katı olan dikdörtgen kesitli bir kiriş tasarlanacaktır (σ_em = 150 MPa). Gerekli boyutları bulunuz.
= S ≥ M/σ_em = 80×10⁶/150 ≈ 533 333 mm³. h = 2b ⇒ S = b(2b)²/6 = 2b³/3 ⇒ b³ ≥ 800 000 ⇒ **b ≥ 92,8 mm**, **h ≥ 185,7 mm** ⇒ örneğin **b = 95 mm, h = 190 mm** seçilir. Kontrol: S = 95·190²/6 ≈ 571 600 mm³ ⇒ σ ≈ 140 MPa < 150 ✓. Puanlama: S 2, ilişki 2, boyutlar 2, kontrol 1. {{neden: Emniyetli gerilmeden gerekli en küçük kesit modülünü bul ¦  ¦ Dikdörtgen kesit modülünde h yerine b cinsinden değeri koy ¦ Kesit modülü eşitsizliğinden b'nin küpünü yalnız bırak ¦ Küp kökten en küçük genişliği, iki katından yüksekliği bul ¦ Uygulanabilir üst boyutlara yuvarla ¦ Seçilen boyutlarla gerçek kesit modülünü bul ¦ Gerçek gerilmeyi bulup emniyetli gerilmeyle karşılaştır}}
> Seçilen boyutlar her zaman gerekli değerden büyük olmalıdır.

? klasik
4 m açıklıklı basit mesnetli ahşap kiriş 5 kN/m düzgün yük taşıyor; kesit 100 mm × 250 mm'dir (dik). En büyük eğilme gerilmesini bulunuz. Ahşabın emniyetli eğilme gerilmesi 10 MPa ise kiriş yeterli midir? Kiriş yatık konsaydı ne olurdu?
= M_max = wL²/8 = 5·16/8 = **10 kN·m**. Dik: S = 100·250²/6 ≈ 1,042×10⁶ mm³ ⇒ σ = 10×10⁶/1,042×10⁶ ≈ **9,6 MPa** < 10 ✓ **yeterli**. Yatık: S = 250·100²/6 ≈ 4,17×10⁵ mm³ ⇒ σ ≈ **24 MPa** > 10 ✗ **yetersiz** (2,5 kat fazla). Puanlama: M 2, dik σ 2, yatık σ 2, yorum 1. {{neden: Düzgün yüklü basit kirişte en büyük momenti yaz ¦ Dik yerleşimde kesit modülünü bul ¦ Eğilme gerilmesini bulup emniyetli sınırla karşılaştır ¦ Yatık yerleşimde b ile h yer değiştirdiğinden yeni kesit modülünü bul ¦ Yeni gerilmeyi bulup emniyetli sınırı aştığını göster}}
> Kirişlerin dik yerleştirilmesinin nedeni budur.

? klasik
Dış çapı 100 mm, iç çapı 80 mm olan boru kesitli bir kiriş 5 kN·m eğilme momenti taşıyor. En büyük eğilme gerilmesini bulunuz ve aynı alanlı dolu mil ile karşılaştırınız.
= I = π(100⁴ − 80⁴)/64 ≈ 2,898×10⁶ mm⁴ ⇒ σ = 5×10⁶·50/2,898×10⁶ ≈ **86,3 MPa**. Alan: π(100² − 80²)/4 ≈ 2827 mm² ⇒ eşdeğer dolu çap d = 60 mm ⇒ S = π·60³/32 ≈ 21 206 mm³ ⇒ σ ≈ 5×10⁶/21 206 ≈ **235,8 MPa**. Boru, aynı malzemeyle yaklaşık **2,7 kat** daha düşük gerilme verir. Puanlama: I ve σ (boru) 3, eşdeğer çap 1, dolu σ 2, yorum 1. {{neden: İçi boş dairenin eğilme atalet momentini yaz ¦ Dış yarıçapla borudaki en büyük eğilme gerilmesini bul ¦ Boru kesitinin net malzeme alanını bul ¦ Aynı alana sahip dolu dairenin çapını çek ¦ Eşdeğer dolu milin kesit modülünü yaz ¦ Dolu mildeki en büyük eğilme gerilmesini bul}}
> Bisiklet kadroları ve iskele boruları bu yüzden içi boştur.

? klasik
3 m açıklıklı basit mesnetli kiriş 50 mm × 100 mm (dik) dikdörtgen kesitlidir ve σ_em = 120 MPa'dır. Ortasına uygulanabilecek en büyük tekil yükü bulunuz.
= S = 50·100²/6 ≈ 83 333 mm³ ⇒ M_em = σ_emS = 120·83 333 = 10×10⁶ N·mm = **10 kN·m**. M_max = PL/4 ⇒ P = 4M/L = 4·10/3 ≈ **13,3 kN**. Puanlama: S 2, M_em 2, ilişki 2, sonuç 1. {{neden: Dikdörtgen kesit modülünü bul ¦ Emniyetli gerilmeyi kesit modülüyle çarparak izin verilen momenti bul ¦ Ortadan tekil yüklü basit kirişin en büyük moment formülünü yaz ¦ Moment formülünden en büyük tekil yük P'yi çek}}
> Yük ters problemde kesit kapasitesinden bulunur.

? klasik
Bir çelik kirişte (E = 200 GPa) en dış lifte gerinim ölçer 3×10⁻⁴ şekil değiştirme okuyor. Kesit 100 × 200 mm dikdörtgendir. Bu lifteki gerilmeyi, kirişteki eğilme momentini ve eğrilik yarıçapını bulunuz.
= σ = Eε = 200 000·3×10⁻⁴ = **60 MPa**. M = σS = 60·6,67×10⁵ ≈ **40 kN·m**. Eğrilik: ε = c/ρ ⇒ ρ = c/ε = 100/3×10⁻⁴ ≈ 333 333 mm ≈ **333 m** (kontrol: EI/M = 200 000·6,67×10⁷/40×10⁶ ≈ 333 m ✓). Puanlama: σ 2, M 2, ρ 2, kontrol 1. {{neden: Hooke yasasıyla okunan şekil değiştirmeden gerilmeyi bul ¦ Gerilmeyi dikdörtgen kesit modülüyle çarparak momenti bul ¦ Dış lif şekil değiştirmesi ile eğrilik yarıçapı ilişkisini yaz ¦ Bağıntıdan eğrilik yarıçapı ρ'yu çek ve EI/M ile doğrula}}
> Gerinim ölçerlerle kirişlerdeki moment sahada belirlenebilir.

? klasik
200 mm × 300 mm I profilin başlıkları 200 × 20 mm, gövdesi 10 × 260 mm'dir. Atalet momentini ve kesit modülünü bulunuz; 150 kN·m momentte en büyük gerilmeyi hesaplayınız.
= Çıkarma yöntemi: I = (200·300³ − 190·260³)/12 = (5,4×10⁹ − 3,339×10⁹)/12 ≈ **1,717×10⁸ mm⁴**. S = I/150 ≈ **1,145×10⁶ mm³**. σ = 150×10⁶/1,145×10⁶ ≈ **131 MPa**. Alan = 2·4000 + 2600 = 10 600 mm². Puanlama: yöntem 2, I 2, S 1, σ 2. {{neden: Dış dikdörtgenin atalet momentinden iki yan boşluğu çıkar ¦ Atalet momentini yarı yüksekliğe bölerek kesit modülünü bul ¦ Momenti kesit modülüne bölerek en büyük eğilme gerilmesini bul ¦ İki başlık ve gövdenin alanlarını topla}}
> Dış dikdörtgenden boşluk dikdörtgeni çıkarmak hızlı bir yoldur.

## zor

? coktan
T kesitte (ȳ = 82,7 mm alttan, I = 5,67×10⁶ mm⁴, h = 120 mm) 10 kN·m pozitif momentte alt lif gerilmesi yaklaşık kaçtır?
- 65,7 MPa
- 105 MPa
* 145,8 MPa
- 176 MPa
- 211 MPa
> σ = Mc/I, c = 82,7 mm. {{neden: Alt lif için tarafsız eksen uzaklığı c ile eğilme gerilmesini yaz}}

? coktan
Dikdörtgen kesitli bir kirişin yüksekliği iki katına çıkarılırsa (genişlik aynı) aynı momentte en büyük eğilme gerilmesi nasıl değişir?
- Yarıya iner
* Dörtte birine iner
- Sekizde birine iner
- Değişmez
- İki katına çıkar
> S ∝ h².

? coktan
Aynı kütleli dolu kare kesit ile I profil karşılaştırıldığında I profilin kesit modülü genellikle nasıldır?
- Eşit
- Daha küçük
* Çok daha büyük
- Yarısı kadar
- Hesaplanamaz
> Malzeme tarafsız eksenden uzaktadır.

? klasik
Çekme emniyet gerilmesi 30 MPa, basma emniyet gerilmesi 90 MPa olan dökme demirden T kesitli bir kiriş (önceki T kesit: ȳ = 82,7 mm alttan, I = 5,67×10⁶ mm⁴, h = 120 mm) yapılacaktır. Kiriş pozitif moment taşıyacaktır. Kesit (a) başlık üstte, (b) başlık altta yerleştirildiğinde izin verilen en büyük momentleri bulunuz; hangisi tercih edilmelidir?
= Başlıktan uzaklık 37,3 mm, gövde ucundan uzaklık 82,7 mm. (a) Başlık üstte: çekme altta (c = 82,7) ⇒ M ≤ 30·5,67×10⁶/82,7 ≈ **2,06 kN·m**; basma üstte (c = 37,3) ⇒ M ≤ 90·5,67×10⁶/37,3 ≈ 13,7 kN·m ⇒ **M_em = 2,06 kN·m**. (b) Başlık altta: çekme altta (c = 37,3) ⇒ M ≤ 30·5,67×10⁶/37,3 ≈ **4,56 kN·m**; basma üstte (c = 82,7) ⇒ M ≤ 90·5,67×10⁶/82,7 ≈ **6,17 kN·m** ⇒ **M_em = 4,56 kN·m**. **(b) tercih edilir**: çekmeye zayıf malzemede çekme lifleri tarafsız eksene yakın tutulur. Puanlama: (a) 3, (b) 3, sonuç 1. {{neden: Pozitif momentte alt lifler çekmede kalır, tarafsız eksene uzaklığı al ¦ Eğilme gerilmesi formülünden çekme sınırına göre izin verilen momenti çek ¦ Pozitif momentte üst lifler basmada kalır, tarafsız eksene uzaklığı al ¦ Basma emniyet gerilmesine göre izin verilen momenti bul ¦ İki sınırdan küçük olanı kesitin emniyetli momenti seç ¦ Başlık alta gelince çekme liflerinin tarafsız eksene uzaklığını güncelle ¦ Yeni çekme uzaklığıyla izin verilen çekme momentini belirle ¦ Başlık alta gelince basma liflerinin tarafsız eksene uzaklığını güncelle ¦ Yeni basma uzaklığıyla izin verilen basma momentini belirle ¦ İki sınırdan küçük olanı kesitin emniyetli momenti seç}}
> Dökme demir ve beton kirişlerde kesit yerleşimi önemlidir.

? klasik
Bir yuvarlak kütükten (çap D) en büyük eğilme dayanımına sahip dikdörtgen kiriş kesilecektir. Optimum b/h oranını bulunuz.
= Kesit köşeleri daire üzerinde: b² + h² = D² ⇒ h² = D² − b². S = bh²/6 = b(D² − b²)/6. dS/db = (D² − 3b²)/6 = 0 ⇒ **b = D/√3**, h = √(D² − D²/3) = **D√(2/3)** ⇒ **h/b = √2 ≈ 1,41** (b/h ≈ 0,71). S_max = (D/√3)(2D²/3)/6 = D³/(9√3) ≈ 0,0642D³. Puanlama: kısıt 2, S ifadesi 2, türev ve çözüm 2, oran 1. {{neden: Daire içine çizilen dikdörtgenin köşegeni için Pisagor teoremini yaz ¦ Kesit modülünde kullanmak üzere h karesini yalnız bırak ¦ Dikdörtgen kesit modülünde h karesi yerine daire kısıtını koy ¦ En büyük dayanım için S ifadesinin b'ye göre türevini sıfırla ¦ Türev denkleminden b'yi çöz, ardından kısıt denkleminden h'yi bul ¦ Bulunan h ve b değerlerini oranlayarak optimum kesit oranını belirle ¦ Optimum b ve h değerlerini kesit modülü ifadesine yerleştir}}
> Bu sonuç 19. yüzyıldan beri kereste kesiminde kullanılır.

? klasik
Basit mesnetli 6 m'lik çelik kiriş (σ_em = 160 MPa) kendi ağırlığına ek olarak 20 kN/m düzgün yük taşıyacaktır. Profil tablosundan S = 400×10³ mm³ (kütle 30,7 kg/m), S = 557×10³ mm³ (36,1 kg/m) ve S = 713×10³ mm³ (42,2 kg/m) olan üç IPE profil seçilebilir. Uygun en hafif profili seçiniz.
= Öz ağırlık ihmalle M = 20·36/8 = 90 kN·m ⇒ S ≥ 90×10⁶/160 = 562 500 mm³ ⇒ ilk iki profil yetersiz, **713×10³ mm³** seçilir. Öz ağırlık kontrolü: 42,2 kg/m ≈ 0,414 kN/m ⇒ w = 20,414 kN/m ⇒ M = 20,414·36/8 ≈ 91,9 kN·m ⇒ σ = 91,9×10⁶/713×10³ ≈ **128,9 MPa** < 160 ✓. Seçim: **S = 713×10³ mm³ (42,2 kg/m)**. Puanlama: M 2, S_gerekli 2, seçim 1, öz ağırlık kontrolü 2. {{neden: Basit mesnetli düzgün yüklü kirişte açıklık ortası moment formülünü uygula ¦ Emniyetli eğilme gerilmesine göre gerekli en küçük kesit modülünü bul ¦ Gerekli kesit modülünü sağlayan en hafif profili tablodan seç ¦ Seçilen profilin birim kütlesini yerçekimi ivmesiyle çarpıp yayılı yüke çevir ¦ Dış düzgün yüke kirişin kendi ağırlığını ekle ¦ Toplam yayılı yükle kirişteki yeni en büyük momenti bul ¦ Seçilen profilin kesit modülüyle gerçek gerilmeyi bulup sınırla karşılaştır ¦ }}
> Öz ağırlık genellikle küçüktür ama mutlaka kontrol edilir.

? klasik
Dikdörtgen kesitli bir kiriş elastik–mükemmel plastik malzemedendir (σ_y). Akma momentini M_y ve plastik momenti M_p bulunuz; şekil çarpanını hesaplayınız.
= **Akma momenti**: uç lif σ_y'ye ulaşınca: M_y = σ_yS = **σ_ybh²/6**. **Plastik moment**: tüm kesit akmış; üst yarı −σ_y, alt yarı +σ_y. Her yarının bileşkesi σ_y·b·h/2, kollar arası h/2 ⇒ M_p = σ_y(bh/2)(h/2) = **σ_ybh²/4**. **Şekil çarpanı** k = M_p/M_y = (bh²/4)/(bh²/6) = **1,5**. I profilde bu oran yaklaşık 1,12–1,15'tir (malzeme zaten uçlarda çalışır). Puanlama: M_y 2, M_p 3, şekil çarpanı 1, I profil yorumu 1. {{neden: Akma gerilmesini yarı alanla çarpıp kuvvet çifti kolunu belirle ¦ Kuvvet çiftinin momentini alarak plastik momenti elde et ¦ Plastik momenti akma momentine bölerek şekil çarpanını bul}}
> Plastik tasarım bu ek kapasiteyi kullanır.

? klasik
200 mm × 300 mm I profilin (başlık 200 × 20, gövde 10 × 260) kesit modülünü aynı alanlı (10 600 mm²) kare kesitle ve yüksekliği 300 mm olan aynı alanlı dikdörtgenle karşılaştırınız.
= I profil: S ≈ **1,145×10⁶ mm³**. Kare: a = √10 600 ≈ 103 mm ⇒ S = a³/6 ≈ **1,82×10⁵ mm³** (≈ 1/6,3). Dikdörtgen h = 300: b ≈ 35,3 mm ⇒ S = 35,3·300²/6 ≈ **5,30×10⁵ mm³** (≈ 1/2,2). Sonuç: aynı malzeme miktarıyla I profil kareden ~6 kat, ince dikdörtgenden ~2 kat daha yüksek eğilme kapasitesi sağlar; ince dikdörtgen ise yanal burkulmaya çok açıktır. Puanlama: üç S 3×2, yorum 1. {{neden: I profilin atalet momentini yarı yüksekliğe bölerek kesit modülünü bul ¦ Aynı alana sahip kare kesitin kenar uzunluğunu karekökten bul ¦ Kare kesit modülü formülünü uygula ve I profille oranla ¦ Verilen alanı yüksekliğe bölerek dikdörtgenin genişliğini bul ¦ Dikdörtgen kesit modülü formülünü uygula ve I profille oranla}}
> Kesit biçimi, eğilmede malzeme miktarından daha etkilidir.

? klasik
Basit mesnetli L = 3 m'lik dairesel kesitli çelik kiriş (σ_em = 140 MPa) ortasında 8 kN tekil yük taşıyacaktır. Gerekli dolu çapı ve d_i/d_o = 0,8 olan boru için dış çapı bulunuz; kütle oranını hesaplayınız.
= M = PL/4 = 8·3/4 = **6 kN·m**. S ≥ 6×10⁶/140 ≈ 42 857 mm³. Dolu: πd³/32 ≥ 42 857 ⇒ d³ ≥ 436 500 ⇒ **d ≈ 75,8 mm**. Boru: S = πd_o³(1 − 0,8⁴)/32 = πd_o³·0,5904/32 ⇒ d_o³ ≥ 739 400 ⇒ **d_o ≈ 90,4 mm**, d_i ≈ 72,3 mm. Kütle oranı = d_o²(1 − 0,64)/d² = 8172·0,36/5746 ≈ **0,51**. Puanlama: M 1, S 1, dolu çap 2, boru çapları 2, kütle 1. {{neden: Ortadan tekil yüklü basit kirişte en büyük moment formülünü uygula ¦ Emniyetli gerilmeye göre gerekli en küçük kesit modülünü bul ¦ Dolu daire kesit modülünü gerekli değerden büyük veya eşit tut ¦ Eşitsizlikte d küpünü yalnız bırak ¦ Küp kök alarak gerekli en küçük dolu çapı bul ¦ İç ve dış çap oranıyla boru kesit modülünü yaz ¦ Gerekli kesit modülüne göre dış çapın küpünü yalnız bırak ¦ Küp kök alarak dış çapı, oranla çarpıp iç çapı bul ¦ Boru ve dolu kesit alanlarını oranlayarak kütle oranını bul}}
> Burulmadakine benzer biçimde boru yaklaşık yarı ağırlıktadır.

? klasik
Bir kiriş kesiti, yan yana konmuş iki dikdörtgenden oluşacaktır: (a) iki adet 50 × 150 mm ahşap kalas yan yana (birleşik 100 × 150), (b) aynı iki kalas üst üste, yapıştırılmış (50 × 300), (c) üst üste ama yapıştırılmamış (birbirinin üzerinde kayabilen). Her durum için eğilme kesit modülünü bulup karşılaştırınız.
= (a) b = 100, h = 150 ⇒ S = 100·150²/6 = **3,75×10⁵ mm³**. (b) Yapıştırılmış, b = 50, h = 300 ⇒ S = 50·300²/6 = **7,5×10⁵ mm³** (iki kat). (c) Yapıştırılmamış: her kalas ayrı eğilir, kendi tarafsız ekseni etrafında; toplam M = 2M_kalas, her kalasın S = 50·150²/6 = 1,875×10⁵ ⇒ eşdeğer S = **3,75×10⁵ mm³** (aynı (a) gibi). Ara yüzdeki **kayma bağlantısı** (yapıştırma, çivi) kesitin birlikte çalışmasını sağlar ve kapasiteyi iki katına çıkarır. Puanlama: üç S 3×2, kayma bağlantısı yorumu 1. {{neden: Yan yana iki kalasın toplam genişliğini ve yüksekliğini yaz ¦ Birleşik dikdörtgen için kesit modülü formülünü uygula ¦ Üst üste yapışık kalasların genişliğini ve toplam yüksekliğini yaz ¦ Bütünleşik kesit için kesit modülü formülünü uygula}}
> Bağlantı elemanlarının taşıması gereken kayma akışı 9. haftada hesaplanır.

? klasik
Dış ölçüsü 200 mm × 200 mm, cidar kalınlığı 10 mm olan kare kutu profil 60 kN·m eğilme momenti taşıyor. Atalet momentini, kesit modülünü ve en büyük eğilme gerilmesini bulunuz.
= Çıkarma yöntemi: I = (200⁴ − 180⁴)/12 = (1,6×10⁹ − 1,0498×10⁹)/12 ≈ **4,585×10⁷ mm⁴**. S = I/c = 4,585×10⁷/100 ≈ **4,585×10⁵ mm³**. σ_max = 60×10⁶/4,585×10⁵ ≈ **130,9 MPa**. Puanlama: yöntem 2, I 2, S 1, σ 2. {{neden: Dış karenin atalet momentinden iç boşluğun atalet momentini çıkar ¦ Atalet momentini dış kenarın merkeze uzaklığına böl ¦ Eğilme momentini kesit modülüne bölerek en büyük gerilmeyi bul}}
> Kutu kesit her iki eksende de eşit dayanım sağlar.

? klasik
2 m uzunluğundaki konsol kirişin serbest ucuna 5 kN düşey yük etkiyor. Kesit 80 mm × 160 mm (dik) dikdörtgendir. En büyük eğilme momentinin yerini ve değerini, en büyük eğilme gerilmesini ve çekme liflerinin hangi tarafta olduğunu belirtiniz.
= En büyük moment ankastre uçta: M = PL = 5·2 = **10 kN·m** (negatif moment). S = 80·160²/6 ≈ 3,413×10⁵ mm³ ⇒ σ_max = 10×10⁶/3,413×10⁵ ≈ **29,3 MPa**. Negatif momentte **üst lifler çekmede**, alt lifler basmadadır. Puanlama: yer ve M 2, S 2, σ 2, çekme tarafı 1. {{neden: Dikdörtgen kesit modülü formülünü verilen boyutlarla uygula ¦ Ankastre uçtaki momenti kesit modülüne bölerek gerilmeyi bul}}
> Konsollarda betonarme donatı bu yüzden üstte yer alır.
