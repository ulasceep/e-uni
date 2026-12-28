# 1. Hafta: Gerilme Kavramı

## kolay

? coktan
Normal gerilmenin tanımı hangisidir?
* Kesite dik iç kuvvetin kesit alanına oranı
- Kesite paralel iç kuvvetin kesit alanına oranı
- Uzamanın ilk boya oranı
- Momentin atalet momentine oranı
- Kuvvetin uzunluğa oranı
> σ = P/A. {{neden: Kesite dik kuvveti kesit alanına böl}}

? coktan
1 MPa aşağıdakilerden hangisine eşittir?
- 1 N/m²
- 1 kN/mm²
* 1 N/mm²
- 1 kN/m²
- 1 N/cm²
> 1 MPa = 10⁶ N/m² = 1 N/mm². {{neden: Metrekareyi milimetrekareye çevirerek birimi sadeleştir}}

? coktan
Çift tesirli kaymaya çalışan bir pimde her kesitteki kesme kuvveti nedir?
- 2P
- P
* P/2
- P/4
- 0
> Yük iki kesit tarafından paylaşılır.

? coktan
Pim ile delik yüzeyi arasındaki yatak gerilmesi hangi alanla hesaplanır?
- πd²/4
- πdt
* t·d (izdüşüm alanı)
- 2t·d
- πd
> σ_b = P/(td). {{neden: Kuvveti pim ile levhanın izdüşüm alanına böl}}

? coktan
Emniyet katsayısı nasıl tanımlanır?
* Göçme yükünün izin verilen yüke oranı
- İzin verilen yükün göçme yüküne oranı
- Akma dayanımının elastisite modülüne oranı
- Gerilmenin şekil değiştirmeye oranı
- Uzamanın boya oranı
> n = σ_göçme/σ_em > 1 olmalıdır.

? dy
Eksenel çekmeye maruz bir çubukta en büyük kayma gerilmesi, eksenle 45° yapan düzlemlerde oluşur ve normal gerilmenin yarısına eşittir.
= doğru
> τ_θ = σ sinθ cosθ, θ = 45°'de σ/2.

? dy
Basma gerilmesi işaret kabulüne göre pozitif alınır.
= yanlış
> Çekme pozitif, basma negatif alınır.

? dy
Birbirine dik iki yüzeydeki kayma gerilmeleri dengeden dolayı eşit büyüklüktedir.
= doğru
> τ_xy = τ_yx. {{neden: Moment dengesinden dik düzlemlerdeki kayma gerilmelerini eşitle}}

? klasik
20 mm çaplı çelik bir çubuk 50 kN eksenel çekme kuvveti taşımaktadır. Çubuktaki normal gerilmeyi bulunuz.
= A = πd²/4 = π·20²/4 = 314,2 mm². σ = P/A = 50 000 N/314,2 mm² ≈ **159 MPa** (çekme). Puanlama: alan 2, formül 2, sonuç ve birim 3. {{neden: Dairesel kesit alanını çaptan bul ¦ Kuvveti Newton'a çevirip kesit alanına böl}}
> Sonuç N/mm² = MPa biriminde verilir.

? klasik
Normal gerilme, kayma gerilmesi ve yatak gerilmesini tanımlayıp her biri için bir örnek veriniz.
= **Normal gerilme** σ = P/A: kesite dik iç kuvvetten doğar; örnek: askı çubuğu, kolon. **Kayma gerilmesi** τ = V/A: kesite paralel kuvvetten doğar; örnek: cıvata, perçin, pim, zımbalama. **Yatak (ezilme) gerilmesi** σ_b = P/(td): pim ile delik yüzeyi arasındaki temas basıncı; örnek: perçinli levhada deliğin ovalleşmesi. Puanlama: her tanım 2, örnekler 1.
> Bir bağlantı tasarımında üçü de kontrol edilir.

? klasik
Kesim yöntemiyle iç kuvvetlerin nasıl bulunduğunu açıklayınız. Genel durumda bir kesitte hangi iç kuvvet bileşenleri bulunabilir?
= Cisim, iç kuvvetin istendiği yerden **hayalî bir düzlemle kesilir**; parçalardan biri ayrı bir serbest cisim olarak düşünülür; kesitteki iç kuvvetler bu parçaya dış kuvvet gibi gösterilir ve **denge denklemleri** (ΣF = 0, ΣM = 0) yazılarak bulunur. Genel durumda kesitte: **normal kuvvet N** (kesite dik), **kesme kuvveti V** (kesit düzleminde), **burulma momenti T** (kesite dik eksen etrafında) ve **eğilme momenti M** (kesit düzlemindeki eksen etrafında). Puanlama: yöntem 3, dört bileşen 4×1.
> Üç boyutta toplam altı bileşen vardır (N, V_y, V_z, T, M_y, M_z).

? klasik
Kare kesitli (25 mm × 25 mm) bir çubuk 100 kN basma kuvveti taşıyor. Normal gerilmeyi bulunuz. Malzemenin basma akma dayanımı 400 MPa ise emniyet katsayısı kaçtır?
= A = 25·25 = 625 mm². σ = −100 000/625 = **−160 MPa** (basma). Emniyet katsayısı n = σ_y/|σ| = 400/160 = **2,5**. Puanlama: alan 1, gerilme ve işaret 3, emniyet katsayısı 3. {{neden: Kare kesit alanını kenar uzunluklarının çarpımıyla bul ¦ Basma kuvvetini eksi işaretle alıp alana böl ¦ Akma dayanımını basma gerilmesinin büyüklüğüne böl}}
> Narin çubuklarda basmada ayrıca burkulma kontrolü gerekir (14. hafta).

? klasik
Tek tesirli ve çift tesirli kaymayı şekil üzerinde düşünerek açıklayınız. Aynı pim çift kaymada kullanılırsa taşıyabileceği yük nasıl değişir?
= **Tek tesirli kayma**: iki levha üst üste bindirilip tek bir pimle bağlanır; pim tek bir kesitten (iki levhanın ara yüzü) kesilmeye zorlanır ⇒ V = P, τ = P/A. **Çift tesirli kayma**: bir levha çatal biçimli iki levhanın arasına girer; pim iki kesitten kesilmeye zorlanır ⇒ her kesitte V = P/2, τ = P/(2A). Aynı emniyetli kayma gerilmesinde çift kaymada pim **iki kat yük** taşıyabilir. Puanlama: tek kayma 2,5, çift kayma 2,5, sonuç 2.
> Çift kayma ayrıca pime etkiyen eğilmeyi de azaltır.

## orta

? coktan
d = 12 mm'lik pim 30 kN yükü çift kaymada taşıyor. Ortalama kayma gerilmesi yaklaşık kaçtır?
- 66 MPa
* 133 MPa
- 265 MPa
- 250 MPa
- 30 MPa
> τ = 30 000/(2·π·6²) ≈ 133 MPa. {{neden: Çift kaymada yükü iki pim kesit alanına böl}}

? coktan
10 mm kalınlıktaki levhada 12 mm çaplı pim 30 kN taşıyor. Yatak gerilmesi kaçtır?
- 125 MPa
* 250 MPa
- 265 MPa
- 300 MPa
- 2500 MPa
> σ_b = 30 000/(10·12) = 250 MPa. {{neden: Kuvveti levha kalınlığı ile pim çapının çarpımına böl}}

? coktan
σ = 100 MPa eksenel çekme gerilmesi altındaki çubukta, kesitle 30° yapan düzlemdeki normal gerilme kaçtır?
- 25 MPa
- 50 MPa
* 75 MPa
- 86,6 MPa
- 100 MPa
> σ_θ = σ cos²30° = 100·0,75. {{neden: Eğik düzlem normal gerilme bağıntısını uygula}}

? coktan
Kalınlığı 5 mm olan levhadan 20 mm çaplı delik zımbalanacaktır. Malzemenin kayma dayanımı 300 MPa ise gerekli kuvvet yaklaşık kaçtır?
- 30 kN
- 47 kN
* 94 kN
- 188 kN
- 300 kN
> P = τπdt = 300·π·20·5 ≈ 94 200 N. {{neden: Kayma dayanımını delik çevresindeki silindirik yüzey alanıyla çarp}}

? dy
Sünek malzemelerin çekme deneyinde 45° doğrultularında akma çizgileri görülmesi, en büyük kayma gerilmesinin bu düzlemlerde olmasıyla açıklanır.
= doğru
> Sünek malzemeler kaymaya karşı daha zayıftır.

? dy
Bir bağlantının taşıyabileceği yük, göçme biçimlerinden en büyük yükü veren ile belirlenir.
= yanlış
> En küçük izin verilen yük belirleyicidir.

? klasik
Yatay bir BC kirişi C'den mafsallı, B ucundan eğik bir AB çubuğuyla asılmıştır. B noktasına 30 kN düşey yük etkiyor; AB çubuğunun yatay ve düşey izdüşüm oranı 4:3'tür. AB (d = 20 mm) ve BC (30 mm × 50 mm) elemanlarındaki kuvvetleri ve gerilmeleri bulunuz.
= B düğümünün dengesi: AB'nin eğimi 3-4-5 üçgeni. Düşey: F_AB·(3/5) = 30 ⇒ **F_AB = 50 kN (çekme)**. Yatay: F_BC = F_AB·(4/5) = **40 kN (basma)**. Gerilmeler: σ_AB = 50 000/(π·10²) ≈ **159 MPa** (çekme); σ_BC = −40 000/(30·50) ≈ **−26,7 MPa** (basma). Puanlama: denge 3, iki kuvvet 2, iki gerilme 2. {{neden: B düğümünde düşey kuvvet dengesini eğim oranıyla kur ¦ Denklemden F_AB kuvvetini çek ¦ B düğümünde yatay kuvvet dengesini yaz ¦ F_AB kuvvetini dairesel çubuk kesit alanına böl ¦ Basma kuvvetini dikdörtgen kiriş kesit alanına böl}}
> Çubuk elemanlar yalnız eksenel kuvvet taşır.

? klasik
40 kN eksenel basma kuvveti taşıyan BC kirişi C'de 25 mm çaplı pimle çift kayma oluşturan bir çatala bağlanmıştır. Pimdeki ortalama kayma gerilmesini bulunuz.
= Pime gelen kuvvet F_BC = 40 kN. Çift kayma ⇒ her kesitte V = 20 kN. A = π·25²/4 = 490,9 mm². τ = 20 000/490,9 ≈ **40,7 MPa**. Puanlama: kuvvet 2, çift kayma 2, sonuç 3. {{neden:  ¦  ¦ Toplam kuvveti iki kesme düzlemine eşit paylaştır ¦ Pimin dairesel kesit alanını bul ¦ Bir kesitteki kesme kuvvetini pim alanına böl}}
> Aynı pim tek kaymada 81,5 MPa gerilme altında kalırdı.

? klasik
Dış çapı 60 mm, iç çapı 50 mm olan çelik boru 100 kN basma yükü taşıyor. Normal gerilmeyi bulunuz. Aynı alanlı dolu çubuğun çapı ne olurdu?
= A = π(60² − 50²)/4 = π·1100/4 ≈ 863,9 mm². σ = −100 000/863,9 ≈ **−115,7 MPa** (basma). Eşdeğer dolu çubuk: πd²/4 = 863,9 ⇒ d = √(4·863,9/π) ≈ **33,2 mm**. Puanlama: alan 2, gerilme 3, eşdeğer çap 2. {{neden: Dış daire alanından iç daire alanını çıkar ¦ Basma yükünü boru kesit alanına böl ¦ Dolu daire alanını boru kesit alanına eşitle ¦ Denklemden d çapını çek}}
> Boru aynı malzemeyle burkulmaya karşı çok daha dayanıklıdır.

? klasik
İki levha, tek kaymada çalışan dört adet 16 mm çaplı cıvatayla bindirme bağlantısıyla birleştirilmiştir. Bağlantı 80 kN çekme kuvveti taşıyorsa cıvatalardaki ortalama kayma gerilmesini bulunuz (yükün eşit paylaşıldığını kabul ediniz).
= Her cıvataya düşen kuvvet 80/4 = 20 kN. A = π·16²/4 = 201,1 mm². τ = 20 000/201,1 ≈ **99,5 MPa**. Puanlama: yük paylaşımı 2, alan 2, sonuç 3. {{neden: Toplam yükü cıvata sayısına eşit böl ¦ Tek cıvatanın dairesel kesit alanını bul ¦ Cıvata kuvvetini kesit alanına böl}}
> Gerçekte uçtaki cıvatalar biraz daha fazla yük alır.

? klasik
40 mm × 40 mm kare kesitli ahşap çubuk, kesitle 25° açı yapan eğik bir yapıştırma düzlemiyle birleştirilmiştir. Yapıştırıcının emniyetli normal gerilmesi 4 MPa, emniyetli kayma gerilmesi 2,5 MPa'dır. Çubuğun taşıyabileceği en büyük eksenel çekme yükünü bulunuz.
= A = 1600 mm², σ = P/A. Düzlemde σ_θ = (P/A)cos²θ ≤ 4 ⇒ P ≤ 4·1600/cos²25° = 6400/0,8214 ≈ **7,79 kN**. τ_θ = (P/A)sinθcosθ ≤ 2,5 ⇒ P ≤ 2,5·1600/(0,4226·0,9063) = 4000/0,383 ≈ **10,4 kN**. Küçük olan belirleyicidir ⇒ **P_em ≈ 7,79 kN**. Puanlama: iki koşul 2×3, sonuç 1. {{neden: Kare kesit alanını ve eksenel gerilme ifadesini yaz ¦ Eğik düzlem normal gerilmesini emniyet sınırıyla kısıtla ¦ Eşitsizlikten P kuvveti için üst sınırı çek ¦ Eğik düzlem kayma gerilmesini emniyet sınırıyla kısıtla ¦ Kayma koşulundan P için üst sınırı çek ¦  ¦ İki sınırın küçüğünü izin verilen yük seç}}
> Yapıştırma açısı değiştirilerek iki koşul dengelenebilir.

? klasik
Akma dayanımı 250 MPa olan çelikten yapılacak bir askı çubuğu 40 kN taşıyacaktır. Emniyet katsayısı 2 alınırsa gerekli en küçük çapı bulunuz ve standart bir çap seçiniz (çaplar 2 mm artışlıdır).
= σ_em = 250/2 = 125 MPa. A ≥ P/σ_em = 40 000/125 = 320 mm². d ≥ √(4·320/π) ≈ **20,2 mm** ⇒ **d = 22 mm** seçilir (20 mm yetersiz). Kontrol: σ = 40 000/(π·11²) ≈ 105 MPa < 125 MPa ✓. Puanlama: σ_em 2, gerekli alan 2, çap 2, seçim ve kontrol 1. {{neden: Akma dayanımını emniyet katsayısına böl ¦ Gerekli en küçük kesit alanını gerilme sınırından bul ¦ Dairesel alan formülünden en küçük çapı çek ¦ Bulunan sınırı aşan ilk standart çapı seç ¦ Seçilen çapla gerilmenin emniyet sınırı altında kaldığını doğrula}}
> Boyutlandırmada her zaman yukarı yuvarlanır.

? klasik
Eksenel yüklü bir çubukta eğik bir düzlemdeki normal ve kayma gerilmesi ifadelerini (σ_θ ve τ_θ) türetiniz. Hangi açılarda en büyük değerlere ulaşırlar?
= Kesitle θ açısı yapan eğik düzlemin alanı A_θ = A/cosθ. P kuvveti düzleme dik bileşen F = P cosθ ve paralel bileşen V = P sinθ olarak ayrılır. σ_θ = F/A_θ = P cosθ·cosθ/A = **σ cos²θ**; τ_θ = V/A_θ = P sinθ cosθ/A = **σ sinθ cosθ = (σ/2) sin2θ**. σ_θ en büyük **θ = 0°**'de (σ); τ_θ en büyük **θ = 45°**'de (σ/2). Puanlama: alan 2, bileşenler 2, ifadeler 2, maksimumlar 1. {{neden: Dik kuvvet bileşenini eğik kesit alanına böl ¦ Paralel kuvvet bileşenini eğik alana bölüp iki kat açı uygula ¦ Kosinüs karesinin en büyük değerini aldığı açıyı belirle ¦ İki kat açının sinüsünün en büyük olduğu açıyı belirle}}
> θ = 90°'de iki gerilme de sıfırdır (eksene paralel düzlem).

## zor

? coktan
Çelik tel kendi ağırlığı altında düşey asılıdır (γ = 77 kN/m³). Akma dayanımı 400 MPa ve emniyet katsayısı 2 ise telin en büyük uzunluğu yaklaşık kaçtır?
- 260 m
- 520 m
* 2600 m
- 5200 m
- 26 000 m
> En üst kesitte σ = γL ≤ 200 MPa ⇒ L ≤ 200×10⁶/77×10³ ≈ 2600 m. {{neden: Kendi ağırlığı gerilmesini emniyet gerilmesiyle sınırla ¦ Birimleri uyumlayıp eşitsizlikten L uzunluğunu çek}}

? coktan
Genişliği 60 mm, kalınlığı 10 mm olan levha, 20 mm çaplı pimle çift kaymada bağlanıyor. σ_em = 150 MPa (net kesit), τ_em = 100 MPa (pim), σ_b,em = 250 MPa (yatak) ise bağlantının izin verilen yükü kaçtır?
- 60 kN
- 62,8 kN
* 50 kN
- 31,4 kN
- 90 kN
> Net kesit 60 kN, pim 62,8 kN, yatak 50 kN ⇒ en küçük 50 kN.

? coktan
Bir kolon 400 kN yükü kare bir temel aracılığıyla zemine aktarıyor. Zeminin emniyetli taşıma gerilmesi 200 kPa ise temelin kenar uzunluğu en az kaç olmalıdır (temel ağırlığı ihmal)?
- 0,5 m
- 1,0 m
* 1,41 m
- 2,0 m
- 4,0 m
> A = 400/200 = 2 m² ⇒ a = √2 ≈ 1,41 m. {{neden: Kolon yükünü zeminin emniyet gerilmesine böl ¦ Kare alanın karekökünden kenar uzunluğunu bul}}

? klasik
Genişliği 60 mm, kalınlığı 10 mm olan çelik levha, ucundaki 20 mm çaplı delikten geçen pimle bir çatala (çift kayma) bağlanmıştır. Emniyetli gerilmeler: levhanın net kesitinde çekme 150 MPa, pimde kayma 100 MPa, levhada yatak 250 MPa. Bağlantının taşıyabileceği en büyük yükü bulunuz ve göçme biçimini belirtiniz.
= (1) **Net kesitte çekme**: A_net = (60 − 20)·10 = 400 mm² ⇒ P₁ = 150·400 = **60 kN**. (2) **Pimde çift kayma**: A = π·20²/4 = 314,2 mm², P₂ = 2·314,2·100 = **62,8 kN**. (3) **Yatak**: A_b = 10·20 = 200 mm² ⇒ P₃ = 250·200 = **50 kN**. İzin verilen yük = min = **50 kN**; belirleyici göçme biçimi **levhadaki yatak gerilmesi**. Puanlama: her kontrol 2, sonuç 1. {{neden: Delik çapını levha genişliğinden çıkarıp kalınlıkla çarp ¦ Çekme emniyet gerilmesini net alanla çarp ¦ İki kesme alanını kayma emniyet gerilmesiyle çarp ¦ Levha kalınlığı ile pim çapını çarpıp izdüşüm alanını bul ¦ Yatak emniyet gerilmesini izdüşüm alanıyla çarp}}
> Levha kalınlığını artırmak bağlantıyı en etkin biçimde güçlendirir.

? klasik
Uzunluğu L olan, sabit kesitli düşey bir çubuk üst ucundan asılmış ve alt ucuna P yükü bağlanmıştır. Malzemenin özgül ağırlığı γ'dır. Çubuk boyunca normal gerilmenin dağılımını bulunuz. γ = 77 kN/m³, L = 100 m, A = 200 mm², P = 20 kN için en büyük gerilmeyi hesaplayınız.
= Alt uçtan y uzaklıktaki kesitte iç kuvvet N(y) = P + γAy ⇒ σ(y) = P/A + γy; gerilme **doğrusal artar**, en büyük değeri **üst uçta** (y = L): σ_max = P/A + γL. Sayısal: P/A = 20 000/200 = 100 MPa; γL = 77 000 N/m³·100 m = 7,7×10⁶ Pa = **7,7 MPa** ⇒ σ_max ≈ **107,7 MPa**. Puanlama: N(y) 2, σ(y) 2, sayısal sonuç 3. {{neden: Uç yüküne kesitin altındaki çubuk ağırlığını ekle ¦ İç kuvveti kesit alanına bölerek gerilmeyi yaz ¦ Uç yükünün oluşturduğu sabit gerilme terimini bul ¦ Üst uçtaki kendi ağırlığı gerilmesini MPa cinsinden bul ¦ İki gerilme katkısını topla}}
> Maden asansörü halatları gibi çok uzun elemanlarda kendi ağırlığı önemli hâle gelir.

? klasik
Bir ahşap kirişin uçları, beton duvara oturan çelik levhalar üzerinde durmaktadır. Kirişten her mesnede 60 kN düşey kuvvet gelmektedir. Ahşabın liflere dik emniyetli ezilme gerilmesi 3 MPa, betonun emniyetli ezilme gerilmesi 6 MPa'dır. Kiriş genişliği 150 mm'dir. Ahşap kirişin oturma boyunu ve kare çelik levhanın kenar uzunluğunu bulunuz.
= Ahşap–levha teması: A_ahşap = 150·a ≥ 60 000/3 = 20 000 mm² ⇒ **a ≥ 133 mm** (oturma boyu). Levha–beton teması: A_levha = b² ≥ 60 000/6 = 10 000 mm² ⇒ b ≥ 100 mm; ancak levha ahşabın oturma alanını da karşılamalıdır (150 × 133 mm). Bu nedenle levha en az **150 mm × 133 mm** olmalı; kare levha için **b = 150 mm** seçilir (beton koşulunu da sağlar). Puanlama: ahşap alanı 3, beton alanı 2, sonuç ve tutarlılık 2. {{neden: Mesnet kuvvetini ahşap ezilme sınırına bölüp alanı kur ¦ Gerekli alanı kiriş genişliğine bölerek oturma boyunu çek ¦ Mesnet kuvvetini beton ezilme sınırına bölüp alanı kur ¦ Karekökle beton sınırını bulup geometrik koşulla karşılaştır}}
> Yatak gerilmesinde her temas yüzeyi ayrı kontrol edilir.

? klasik
Dairesel kesitli bir çubuk, tek kaymada çalışan bir pimle bağlanmıştır. Çubuğun çekme emniyet gerilmesi 120 MPa, pimin kayma emniyet gerilmesi 80 MPa'dır. Çubuk çapı 20 mm ise pimin çapı ne olmalıdır ki çubuk ve pim aynı yükte sınırına ulaşsın?
= Çubuğun taşıyabileceği yük: P = 120·π·20²/4 = 120·314,2 ≈ **37,7 kN**. Pim (tek kayma): 80·πd²/4 = 37 700 ⇒ d² = 4·37 700/(80π) = 600 ⇒ **d ≈ 24,5 mm**. Puanlama: çubuk yükü 3, pim denklemi 2, sonuç 2. {{neden: Çubuk emniyet gerilmesini dairesel kesit alanıyla çarp ¦ Pimin tek kayma kapasitesini çubuk yüküne eşitle ¦ Denklemden d kareyi yalnız bırak ¦ Karekök alarak pim çapını bul}}
> Dengeli tasarım, malzemenin her elemanda verimli kullanılmasını sağlar.

? klasik
Emniyet katsayısının seçimini etkileyen etkenleri açıklayınız. Sünek ve gevrek malzemelerde göçme ölçütünün neden farklı alındığını belirtiniz.
= Etkenler: (1) **yüklerin belirsizliği** (darbe, beklenmeyen aşırı yük), (2) **malzeme özelliklerindeki saçılma**, (3) **analiz yönteminin yaklaşıklığı** ve gerilme yığılmaları, (4) **üretim ve montaj kusurları**, korozyon, aşınma gibi zamanla bozulmalar, (5) **göçmenin sonuçları** (can kaybı, maliyet), (6) yükün tekrarlı olup olmaması (yorulma). **Sünek** malzemede akmadan sonra parça büyük kalıcı şekil değiştirir ve işlevini yitirir ⇒ ölçüt **akma dayanımı** σ_y. **Gevrek** malzemede belirgin akma yoktur, kırılma ani olur ⇒ ölçüt **kopma dayanımı** σ_u ve genellikle daha büyük emniyet katsayısı. Puanlama: etkenler 4, sünek/gevrek 3.
> Yönetmelikler (ör. çelik yapı standartları) emniyet katsayılarını belirler.

? klasik
Eksenel yüklü bir çubuğun eğik düzlemlerinde normal gerilme 60 MPa ve kayma gerilmesi 30 MPa ölçülmüştür. Düzlemin açısını ve çubuktaki eksenel gerilmeyi bulunuz.
= τ_θ/σ_θ = (σ sinθ cosθ)/(σ cos²θ) = tanθ = 30/60 = 0,5 ⇒ **θ ≈ 26,6°**. σ = σ_θ/cos²θ = 60/cos²(26,57°) = 60/0,8 = **75 MPa**. Kontrol: τ = 75·sin26,57°·cos26,57° = 75·0,4472·0,8944 = 30 MPa ✓. Puanlama: tanθ 3, σ 3, kontrol 1. {{neden: Kayma ve normal gerilmeyi oranlayıp σ terimini sadeleştir ¦ Arktanjant alarak düzlem açısını bul ¦ Eğik düzlem normal gerilme bağıntısından σ değerini çek ¦ Bulunan σ ve θ ile kayma gerilmesini doğrula}}
> İki bilinmeyen (θ, σ) iki ölçümden bulunur.

? klasik
Bir bisiklet fren kablosu (d = 1,5 mm) 300 N çekme kuvveti taşımaktadır. Kablo ucu, 2 mm çaplı ve tek kaymada çalışan bir pim içeren kelepçeye bağlanmıştır. Kablodaki çekme gerilmesini ve pimdeki kayma gerilmesini bulunuz. Kablonun kopma dayanımı 1200 MPa ise emniyet katsayısı nedir?
= Kablo: A = π·1,5²/4 = 1,767 mm² ⇒ σ = 300/1,767 ≈ **170 MPa**. Pim: A = π·2²/4 = 3,142 mm², tek kayma ⇒ τ = 300/3,142 ≈ **95,5 MPa**. Emniyet katsayısı (kablo) n = 1200/170 ≈ **7,1**. Puanlama: kablo gerilmesi 2, pim gerilmesi 2, emniyet katsayısı 2, yorum 1. {{neden: Kablonun dairesel kesit alanını bul ¦ Çekme kuvvetini kablo kesit alanına böl ¦ Pimin dairesel kesit alanını bul ¦ Kuvveti tek kayma alanına böl ¦ Kopma dayanımını kablodaki çekme gerilmesine böl}}
> Yüksek emniyet katsayısı, çevrimsel yük ve aşınma nedeniyle gereklidir.

? klasik
12 mm çaplı bir çelik çubuğun akma dayanımı 250 MPa'dır. Emniyet katsayısı 2,5 alınırsa çubuğun taşıyabileceği en büyük eksenel çekme yükünü bulunuz. Yük 15 kN'a çıkarılırsa emniyet katsayısı kaç olur?
= σ_em = 250/2,5 = 100 MPa. A = π·12²/4 = 113,1 mm² ⇒ P_em = 100·113,1 ≈ **11,3 kN**. P = 15 kN için σ = 15 000/113,1 ≈ 132,6 MPa ⇒ n = 250/132,6 ≈ **1,89**. Puanlama: σ_em 2, P_em 2, yeni gerilme 2, yeni n 1. {{neden: Akma dayanımını emniyet katsayısına böl ¦ Çubuğun dairesel kesit alanını bul ¦ Emniyet gerilmesini kesit alanıyla çarp ¦ Yeni kuvveti kesit alanına bölerek gerilmeyi bul ¦ Akma dayanımını yeni gerilmeye böl}}
> Emniyet katsayısı yükle ters orantılı değişir.
