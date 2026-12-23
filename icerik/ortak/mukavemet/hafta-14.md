# 14. Hafta: Kolonların Burkulması ve Dönem Tekrarı

## kolay

? coktan
İki ucu mafsallı kolonun Euler kritik yükü nedir?
* π²EI/L²
- πEI/L²
- π²EI/(4L²)
- EI/L²
- 2π²EI/L²
> Etkin boy katsayısı K = 1.

? coktan
Ankastre–serbest (konsol) kolonun etkin boy katsayısı K kaçtır?
- 0,5
- 0,7
- 1
* 2
- 4
> Etkin boy 2L'dir.

? coktan
Euler formülünde hangi atalet momenti kullanılır?
- En büyük I
* En küçük I
- Polar atalet momenti J
- Ortalama I
- Kesit modülü S
> Kolon zayıf ekseni etrafında burkulur.

? coktan
Narinlik oranı nasıl tanımlanır?
- L/d
* KL/r, r = √(I/A)
- I/A
- P/A
- E/σ_y
> Kritik gerilme σ_cr = π²E/λ².

? coktan
Kolonun kritik yükü malzemenin hangi özelliğine doğrudan bağlıdır (Euler bölgesinde)?
- Akma dayanımı
- Çekme dayanımı
* Elastisite modülü
- Sertlik
- Yoğunluk
> P_cr = π²EI/(KL)²; σ_y formülde yoktur.

? dy
İki ucu ankastre kolonun kritik yükü, aynı boy ve kesitte iki ucu mafsallı kolonunkinin dört katıdır.
= doğru
> K = 0,5 ⇒ (1/0,5)² = 4. {{neden: İki ucu ankastre kolonun etkin boy katsayısını yaz ¦ Kritik yükün K karesiyle ters orantılı olduğunu uygula}}

? dy
Euler formülü kısa ve kalın kolonlar için de doğru sonuç verir.
= yanlış
> Kısa kolonlarda akma (ezilme) belirleyicidir; Euler yalnız narin kolonlarda geçerlidir.

? dy
Aynı alanlı boru kesit, dolu daire kesite göre burkulmaya daha dayanıklıdır.
= doğru
> Malzeme eksenden uzakta, I ve r daha büyüktür.

? klasik
50 mm çaplı dolu çelik çubuk (E = 200 GPa) 2 m boyunda ve iki ucu mafsallıdır. Euler kritik yükünü, kritik gerilmeyi ve narinlik oranını bulunuz. σ_y = 250 MPa ise Euler formülü geçerli midir?
= I = π·50⁴/64 ≈ **306 800 mm⁴**; A ≈ 1963 mm²; r = d/4 = **12,5 mm**. P_cr = π²·200 000·306 800/2000² ≈ **151,4 kN**. σ_cr = P_cr/A ≈ **77,1 MPa**. λ = 2000/12,5 = **160**. λ_c = π√(200 000/250) ≈ 88,9 < 160 ve σ_cr < σ_y ⇒ **Euler geçerlidir** (narin kolon). Puanlama: I ve r 2, P_cr 2, σ_cr ve λ 2, geçerlilik 1. {{neden: Dolu dairesel kesit atalet momenti formülünü uygula ¦ Dairesel kesit alanını çap değerinden bul ¦ Dolu dairenin atalet yarıçapı formülünü uygula ¦ İki ucu mafsallı kolon için Euler formülünü uygula ¦ Kritik yükü kesit alanına bölerek kritik gerilmeyi bul ¦ Etkin boyu atalet yarıçapına bölerek narinlik oranını bul ¦ Sınır narinliği bulup narinlik ve akma koşullarını kontrol et ¦ }}
> Kritik gerilme, akma dayanımının üçte biri bile değildir.

? klasik
Euler kritik yük formülünü iki ucu mafsallı kolon için türetiniz.
= Kolon hafifçe eğilmiş biçimde, x noktasında sehim v; o kesitte moment **M = −Pv**. Elastik eğri: EIv″ = −Pv ⇒ **v″ + k²v = 0**, k² = P/(EI). Genel çözüm v = A sin kx + B cos kx. **v(0) = 0 ⇒ B = 0**. **v(L) = 0 ⇒ A sin kL = 0**. A = 0 düz (önemsiz) çözümdür; eğilmiş denge için **sin kL = 0 ⇒ kL = nπ** ⇒ P = n²π²EI/L². En küçük kritik yük n = 1: **P_cr = π²EI/L²**; burkulma biçimi yarım sinüs dalgası v = A sin(πx/L); genlik A belirsiz kalır (doğrusal teori). Puanlama: M = −Pv 2, diferansiyel denklem 1, sınır koşulları 2, sonuç 2. {{neden: Eğilmiş kesitteki momenti elastik eğri denklemine yerleştir ¦ Terimleri toplayıp k parametresiyle sabit katsayılı denklem yaz ¦ İkinci mertebe homojen diferansiyel denklemin genel çözümünü yaz ¦ Alt mafsaldaki sıfır sehim sınır koşulunu yaz ¦ Sınır koşulunu genel çözümde yerine koyup B sabitini bul ¦ Üst mafsaldaki sıfır sehim sınır koşulunu yaz ¦ Üst sınır koşulunu kalan çözümde yerine koy ¦  ¦ Sıfır olmayan sehim için sinüs çarpanını sıfıra eşitle ¦ Sinüs fonksiyonunu sıfır yapan açı değerlerini yaz ¦ k tanımını yerine koyup P yükünü yalnız bırak ¦ İlk burkulma modu için en küçük pozitif tam sayıyı seç}}
> Daha yüksek modlar (n = 2, 3) ancak ara destekle ortaya çıkar.

? klasik
Kolonlarda etkin boy kavramını açıklayınız; dört temel mesnet durumu için K değerlerini burkulma biçimiyle ilişkilendiriniz.
= Etkin boy L_e = KL, burkulmuş biçimde **iki büküm (moment sıfır) noktası arasındaki uzaklıktır**; her mesnet durumu, eşdeğer bir mafsallı kolona indirgenir. **Ankastre–serbest**: biçim, 2L boyundaki mafsallı kolonun yarısı ⇒ **K = 2**. **Mafsal–mafsal**: yarım sinüs ⇒ **K = 1**. **Ankastre–mafsal**: büküm noktası ankastreden ≈ 0,3L'de ⇒ **K ≈ 0,7**. **Ankastre–ankastre**: büküm noktaları uçlardan L/4'te, aradaki bölge L/2 ⇒ **K = 0,5**. P_cr ∝ 1/K² olduğundan ankastre–ankastre kolon konsol kolondan **16 kat** fazla yük taşır. Puanlama: tanım 2, dört durum 4, oran 1. {{neden:  ¦ Eşdeğer mafsallı boydan etkin boy katsayısını yaz ¦  ¦ Referans mafsallı durumun etkin boy katsayısını yaz ¦  ¦ Büküm noktasıyla mafsal arasındaki uzaklıktan katsayıyı yaz ¦  ¦ İki büküm noktası arasındaki boydan katsayıyı yaz}}
> Pratikte tam ankastrelik zor olduğundan yönetmelikler biraz daha büyük K önerir.

? klasik
Bir yapı elemanının tasarımında dikkate alınan üç temel ölçütü (dayanım, rijitlik, kararlılık) açıklayınız ve her biri için dönemde öğrendiğiniz bir koşul yazınız.
= **Dayanım**: elemandaki gerilme emniyet gerilmesini aşmamalı, akma veya kırılma olmamalı. Örnek: σ = M/S ≤ σ_em; τ = Tc/J ≤ τ_em; von Mises σ_eş ≤ σ_y/n. **Rijitlik**: şekil değiştirmeler kullanım sınırlarında kalmalı. Örnek: kiriş sehimi v ≤ L/360; mil burulma açısı φ = TL/(GJ) ≤ φ_em; eksenel uzama δ = PL/(EA) ≤ δ_em. **Kararlılık**: eleman yük altında aniden biçim değiştirmemeli. Örnek: P ≤ π²EI/(n(KL)²). Bir eleman üç ölçütün **en kısıtlayıcısına** göre boyutlandırılır. Puanlama: üç tanım 3, üç örnek koşul 3, sonuç 1. {{neden: Eğilme gerilmesinin emniyet gerilmesini aşmama koşulunu yaz ¦ Burulma kayma gerilmesinin emniyet sınırında kalma koşulunu yaz ¦ Eşdeğer gerilmeyi güvenlik katsayısına bölünmüş akmayla sınırla ¦  ¦  ¦ }}
> Narin elemanlarda kararlılık, uzun kirişlerde rijitlik, kısa elemanlarda dayanım çoğu zaman belirleyicidir.

## orta

? coktan
d = 50 mm, L = 2 m çelik çubuk (E = 200 GPa) ankastre–serbest ise kritik yük yaklaşık kaçtır?
- 151 kN
* 38 kN
- 76 kN
- 309 kN
- 606 kN
> K = 2 ⇒ P_cr = 151,4/4. {{neden: Ankastre–serbest kolonun etkin boy katsayısını belirle ¦ Mafsallı kritik yükü K karesine böl}}

? coktan
E = 200 GPa, σ_y = 250 MPa çelik için Euler formülünün geçerli olduğu en küçük narinlik yaklaşık kaçtır?
- 40
- 63
* 89
- 120
- 160
> λ_c = π√(E/σ_y). {{neden: Euler kritik gerilmesini akma gerilmesine eşitleyerek sınır narinliği yaz}}

? coktan
Bir kolonun boyu iki katına çıkarılırsa Euler kritik yükü nasıl değişir?
- Yarıya iner
* Dörtte birine iner
- Değişmez
- Sekizde birine iner
- İki katına çıkar
> P_cr ∝ 1/L².

? coktan
50 × 100 mm dikdörtgen kesitli 3 m'lik mafsallı çelik kolonun (E = 200 GPa) kritik yükü yaklaşık kaçtır?
- 914 kN
* 228 kN
- 457 kN
- 57 kN
- 114 kN
> Zayıf eksen: I = 100·50³/12.

? dy
Dairesel kesitin atalet yarıçapı d/4'tür.
= doğru
> r = √(I/A) = √((πd⁴/64)/(πd²/4)). {{neden: Dairenin atalet momentini alanına bölüp karekökünü al}}

? dy
Yüksek dayanımlı çelik kullanmak, narin bir kolonun burkulma yükünü belirgin biçimde artırır.
= yanlış
> Çeliklerin E'si hemen hemen aynıdır; narin kolonda σ_y etkili değildir.

? klasik
50 mm × 100 mm dikdörtgen kesitli, 3 m boyunda çelik kolon (E = 200 GPa) iki ucu mafsallıdır. Her iki eksen için kritik yükleri bulunuz; hangi eksende burkulur? Zayıf eksende ortadan yanal tutma yapılırsa kritik yük ne olur?
= I_güçlü = 50·100³/12 ≈ 4,17×10⁶ mm⁴ ⇒ P = π²·2×10⁵·4,17×10⁶/3000² ≈ **914 kN**. I_zayıf = 100·50³/12 ≈ 1,04×10⁶ mm⁴ ⇒ P ≈ **228,5 kN** ⇒ kolon **zayıf eksende** burkulur, P_cr = 228,5 kN. Ortadan tutma: zayıf eksende L_e = 1,5 m ⇒ P = 4·228,5 ≈ **914 kN**; güçlü eksen de 914 kN ⇒ iki eksen **eşit güçte**, P_cr ≈ 914 kN (dört kat). Puanlama: iki I 2, iki P 2, belirleyici eksen 1, tutmalı durum 2. {{neden: Dikdörtgen kesitin güçlü eksen atalet momentini bul ¦ Güçlü eksen için Euler kritik yük formülünü uygula ¦ Dikdörtgen kesitin zayıf eksen atalet momentini bul ¦ Zayıf eksen için Euler kritik yük formülünü uygula ¦ İki eksenden daha küçük kritik yükü seç ¦ Yanal tutmayla zayıf eksenin etkin boyunu yarıya indir ¦ Etkin boy yarılandığından zayıf eksen kritik yükünü dörtle çarp ¦ }}
> Bu kesitte tutma, iki ekseni dengelemenin ideal çözümüdür.

? klasik
50 kN eksenel yük taşıyacak, 2,5 m boyunda, alt ucu ankastre üst ucu serbest dolu dairesel çelik kolon tasarlanacaktır (E = 200 GPa, burkulma güvenlik katsayısı 3). Gerekli çapı bulunuz ve basınç gerilmesini kontrol ediniz (σ_em = 150 MPa).
= P_cr ≥ 3·50 = 150 kN. KL = 2·2500 = 5000 mm. I ≥ P_cr(KL)²/(π²E) = 150 000·25×10⁶/(π²·2×10⁵) ≈ **1,90×10⁶ mm⁴**. πd⁴/64 ≥ 1,90×10⁶ ⇒ **d ≥ 78,9 mm** ⇒ **d = 80 mm** seçilir. Kontrol: A ≈ 5027 mm² ⇒ σ = 50 000/5027 ≈ **9,9 MPa** ≪ 150 ✓; λ = 5000/20 = 250 ≫ 89 ⇒ Euler geçerli. Burkulma tasarımı belirler. Puanlama: P_cr ve KL 2, I 2, d 2, kontroller 1. {{neden: Tasarım yükünü güvenlik katsayısıyla çarpıp gerekli kritik yükü bul ¦ Ankastre–serbest kolon için etkin boyu bul ¦ Euler formülünden gerekli en küçük atalet momentini çek ¦ Atalet momenti eşitsizliğinde dolu dairesel kesit formülünü yerine koy ¦ Eşitsizlikten d çapını yalnız bırak ¦ Standart çap değerine yukarı yuvarla ¦ Seçilen çap için kesit alanını bul ¦ Eksenel basınç gerilmesini emniyet gerilmesiyle karşılaştır ¦ Narinlik oranını sınır narinlik değeriyle karşılaştır ¦ }}
> Basınç gerilmesi çok düşük olduğu hâlde boru kesit malzeme tasarrufu sağlar.

? klasik
Dış çapı 60 mm, iç çapı 50 mm olan alüminyum boru (E = 70 GPa) 1,5 m boyunda, iki ucu mafsallı kolon olarak kullanılıyor. Kritik yükü, kritik gerilmeyi bulunuz; σ_y = 240 MPa ise Euler geçerli midir?
= I = π(60⁴ − 50⁴)/64 ≈ **329 400 mm⁴**; A = π(60² − 50²)/4 ≈ 863,9 mm². P_cr = π²·70 000·329 400/1500² ≈ **101,1 kN**. σ_cr ≈ **117 MPa**. r = √(I/A) ≈ 19,5 mm ⇒ λ ≈ 76,8. λ_c = π√(70 000/240) ≈ 53,7 < 76,8 ve σ_cr < σ_y ⇒ **Euler geçerli**. Puanlama: I ve A 2, P_cr 2, σ_cr 1, narinlik kontrolü 2. {{neden: İçi boş dairesel kesit atalet momenti formülünü uygula ¦ Boru kesitinin net alanını bul ¦ İki ucu mafsallı kolon için Euler formülünü uygula ¦ Kritik yükü kesit alanına bölerek kritik gerilmeyi bul ¦ Atalet yarıçapı tanımını uygula ¦ Kolon boyunu atalet yarıçapına bölerek narinliği bul ¦ Sınır narinliği bulup narinlik ve akma koşulunu kontrol et ¦ }}
> Alüminyumun E'si düşük olduğundan sınır narinlik de düşüktür.

? klasik
100 mm × 100 mm kare kesitli 3 m'lik ahşap dikme (E = 10 GPa) (a) iki ucu mafsallı, (b) iki ucu ankastre olarak kullanılıyor. Kritik yükleri bulunuz; güvenlik katsayısı 3 ile izin verilen yükleri hesaplayınız.
= I = 100⁴/12 ≈ 8,33×10⁶ mm⁴. (a) K = 1: P_cr = π²·10 000·8,33×10⁶/3000² ≈ **91,4 kN** ⇒ P_em ≈ **30,5 kN**. (b) K = 0,5: P_cr ≈ **365,5 kN** ⇒ P_em ≈ **121,8 kN**. Ankastrelik yükü 4 kat artırır; ancak ahşapta ezilme kontrolü de yapılmalıdır (σ = 121 800/10 000 ≈ 12,2 MPa). Puanlama: I 1, (a) 2, (b) 2, P_em 1, ezilme yorumu 1. {{neden: Kare kesitin atalet momenti formülünü uygula ¦ İki ucu mafsallı durum için Euler formülünü uygula ¦ Kritik yükü güvenlik katsayısına bölerek izin verilen yükü bul ¦ İki ucu ankastre durumda kritik yükü dörtle çarp ¦ Kritik yükü güvenlik katsayısına bölerek izin verilen yükü bul}}
> Pratikte ahşap birleşimler tam ankastrelik sağlamaz.

? klasik
Bir kolonun "kısa", "orta" veya "uzun" sayılmasının ölçütünü açıklayınız. 50 mm çaplı, 0,5 m boyunda mafsallı çelik çubuk (E = 200 GPa, σ_y = 250 MPa) için hesap yapınız.
= Ölçüt narinliktir. **Uzun kolon**: λ > λ_c = π√(E/σ_y), σ_cr = π²E/λ² < σ_y; Euler burkulması. **Kısa kolon**: λ çok küçük; hasar **ezilme/akma** ile, P = σ_yA. **Orta kolon**: σ_cr orantı sınırına yakın; elastik olmayan burkulma (Johnson, yönetmelik eğrileri). Örnek: r = 12,5 mm ⇒ λ = 500/12,5 = **40** < 89. Euler σ_cr = π²·200 000/40² ≈ **1234 MPa** > 250 ⇒ geçersiz; çubuk **kısa/orta** sınıfta, taşıma gücü yaklaşık akma ile sınırlı: P ≈ 250·1963 ≈ **491 kN** (Euler'in verdiği 2423 kN değil). Puanlama: üç sınıf 3, λ 1, Euler σ ve yorum 2, akma yükü 1. {{neden: Dolu dairesel kesit için atalet yarıçapını yaz ¦ Narinlik oranını bulup sınır narinlikle karşılaştır ¦ Euler gerilmesini bulup akma gerilmesiyle karşılaştır}}
> Euler değerini körü körüne kullanmak kısa kolonlarda güvensiz tasarıma yol açar.

? klasik
İki rijit duvar arasına boşluksuz yerleştirilmiş, iki ucu mafsallı kabul edilen 1 m boyunda, 20 mm çaplı çelik çubuk (α = 12×10⁻⁶ 1/°C) ısıtılıyor. Burkulmaya yol açan sıcaklık artışını bulunuz.
= Isıl basınç kuvveti P = EAαΔT. Burkulma: EAαΔT = π²EI/L² ⇒ **ΔT_cr = π²I/(αAL²) = π²r²/(αL²)**. r = d/4 = 5 mm ⇒ ΔT_cr = π²·25/(12×10⁻⁶·10⁶) ≈ **20,6 °C**. E'den bağımsızdır. Puanlama: P ifadesi 2, eşitlik 2, formül 1, sayısal 2. {{neden: Engellenen ısıl uzamadan doğan eksenel basınç kuvvetini yaz ¦ Isıl basınç kuvvetini Euler kritik yüküne eşitle ¦ ΔT_cr değerini çekip I/A yerine r karesini yaz ¦ Dolu dairenin atalet yarıçapını bul ¦ Verilen değerleri kritik sıcaklık formülünde yerine koy}}
> Ray, boru hattı ve köprü elemanlarında dilatasyon boşlukları bu yüzden bırakılır.

## zor

? coktan
Aynı alanlı iki kolon: dolu daire ve d_i/d_o = 0,8 boru. Borunun kritik yükü dolu kolonunkinin yaklaşık kaç katıdır?
- 1,0
- 2,0
* 4,6
- 8,0
- 0,5
> I_boru/I_dolu = (1 + 0,8²)/(1 − 0,8²) ≈ 4,56. {{neden: Aynı alanlı boru ve dolu daire atalet momentlerini oranla}}

? coktan
Ankastre–mafsal kolonun kritik yükü, aynı boyda mafsal–mafsal kolonunkinin yaklaşık kaç katıdır?
- 1,4
* 2,0
- 2,8
- 4,0
- 0,5
> (1/0,7)² ≈ 2,04. {{neden: Kritik yükün K karesiyle ters orantılı olduğunu uygula}}

? coktan
Gerçek kolonların taşıma gücünün Euler değerinin altında kalmasının temel nedeni nedir?
- E'nin değişken olması
* Başlangıç eğriliği, yük kaçıklığı ve artık gerilmeler gibi kusurlar
- Sıcaklık
- Kayma gerilmeleri
- Poisson oranı
> Sekant formülü ve yönetmelik eğrileri bunları hesaba katar.

? klasik
Aynı malzeme ve aynı kesit alanına sahip iki kolon karşılaştırılıyor: dolu dairesel kesit (çap d) ve iç/dış çap oranı 0,8 olan boru. Kritik yüklerin oranını bulunuz.
= Alan eşitliği: d² = d_o²(1 − 0,64) = 0,36d_o² ⇒ d_o = d/0,6. I_dolu = πd⁴/64. I_boru = πd_o⁴(1 − 0,8⁴)/64 = π(d/0,6)⁴(0,5904)/64 ⇒ I_boru/I_dolu = 0,5904/0,1296 ≈ **4,56**. Kritik yük I ile orantılı ⇒ **boru ≈ 4,6 kat** daha büyük kritik yük taşır. Genel ifade: (1 + k²)/(1 − k²), k = d_i/d_o. Puanlama: alan eşitliği 2, I oranı 3, sonuç 1, genel ifade 1. {{neden: Dolu daire ve boru kesit alanlarını eşitle ¦ İki tarafın karekökünü alıp d_o çapını yalnız bırak ¦ Dolu dairesel kesit atalet momentini yaz ¦ Boru atalet momentinde d_o ifadesini yerine koy ¦ İki atalet momentini oranlayıp ortak çarpanları sadeleştir ¦  ¦  ¦ Oranı iç–dış çap oranı k cinsinden genelleştir}}
> İnce cidarda yerel burkulma sınırı ayrıca kontrol edilir.

? klasik
Ankastre–mafsal kolon için kritik yükü veren denklemi kurunuz ve K ≈ 0,7 olduğunu gösteriniz.
= Alt uç ankastre (x = 0), üst uç mafsal (x = L); mafsalda yatay tepki R. Kesitte moment: M = −Pv + R(L − x). EIv″ + Pv = R(L − x) ⇒ v = A sin kx + B cos kx + (R/P)(L − x). Koşullar: v(0) = 0 ⇒ B + RL/P = 0; v′(0) = 0 ⇒ Ak − R/P = 0; v(L) = 0 ⇒ A sin kL + B cos kL = 0. B = −RL/P, A = R/(Pk) yerine konursa: (R/(Pk)) sin kL − (RL/P) cos kL = 0 ⇒ **tan kL = kL**. En küçük kök **kL ≈ 4,493** ⇒ P_cr = 20,19EI/L² = π²EI/(0,699L)² ⇒ **K ≈ 0,7**. Puanlama: moment ifadesi 2, çözüm 2, sınır koşulları 2, kök ve K 1. {{neden: Eğilme momentini elastik eğri denklemine yerleştirip düzenle ¦ Homojen ve özel çözümü toplayıp genel çözümü yaz ¦ Ankastre uçta sehim sıfır sınır koşulunu yaz ¦ İlk sınır koşulunu genel çözümde yerine koy ¦ Ankastre uçta eğim sıfır sınır koşulunu yaz ¦ Türev alıp ikinci sınır koşulunu yerine koy ¦ Mafsallı üst uçta sehim sıfır koşulunu yaz ¦ Üst sınır koşulunu genel çözümde yerine koy ¦ Önceki denklemlerden çekilen A ve B sabitlerini yerleştir ¦ Ortak R/P çarpanını sadeleştirip kosinüse böl ¦ Aşkın denklemin sıfırdan büyük en küçük kökünü bul ¦ kL kökünden P_cr yükünü yazıp Euler biçimine getir ¦ Etkin boy paydasından K katsayısını oku}}
> tan x = x denkleminin sıfır dışındaki ilk kökü sayısal olarak bulunur.

? klasik
3 m boyunda, iki ucu mafsallı dolu dairesel çelik kolon (E = 200 GPa, σ_y = 250 MPa) 100 kN yük taşıyacaktır; burkulma güvenlik katsayısı 2,5'tir. Gerekli çapı bulunuz ve Euler'in geçerliliğini kontrol ediniz.
= P_cr ≥ 250 kN ⇒ I ≥ 250 000·3000²/(π²·2×10⁵) ≈ 1,14×10⁶ mm⁴ ⇒ πd⁴/64 ≥ 1,14×10⁶ ⇒ **d ≥ 69,4 mm** ⇒ **d = 70 mm**. Kontrol: r = 17,5 mm ⇒ λ = 3000/17,5 ≈ **171** > 89 ✓ (Euler geçerli). σ = 100 000/(π·35²) ≈ 26 MPa ≪ 250 ✓. Puanlama: P_cr 1, I 2, d 2, kontroller 2. {{neden: Tasarım yükünü güvenlik katsayısıyla çarpıp kritik yükü bul ¦ Euler formülünden gerekli en küçük atalet momentini çek ¦ Atalet momenti eşitsizliğinde dolu daire formülünü yerine koy ¦ Eşitsizlikten d çapını yalnız bırak ¦ Standart çap değerine yukarı yuvarla ¦ Seçilen çap için atalet yarıçapını bul ¦ Narinlik oranını sınır narinlikle karşılaştırıp Euler geçerliliğini doğrula ¦ Basınç gerilmesini akma gerilmesiyle karşılaştırıp doğrula}}
> λ < λ_c çıksaydı Johnson veya yönetmelik eğrisi kullanılmalıydı.

? klasik
40 mm × 60 mm dikdörtgen kesitli 2 m'lik çelik kolon (E = 200 GPa) iki ucu mafsallıdır ve zayıf eksen doğrultusunda ortasından yanal olarak tutulmuştur. Kritik yükü bulunuz; tutma olmasaydı kritik yük ne olurdu?
= I_güçlü = 40·60³/12 = 720 000 mm⁴, L_e = 2000 ⇒ P = π²·2×10⁵·720 000/2000² ≈ **355,3 kN**. I_zayıf = 60·40³/12 = 320 000 mm⁴, tutmayla L_e = 1000 ⇒ P ≈ **631,7 kN**. Belirleyici: **P_cr ≈ 355 kN** (güçlü eksen). Tutma olmasaydı zayıf eksende L_e = 2000 ⇒ P ≈ 157,9 kN ⇒ belirleyici o olurdu. Tutma kritik yükü **2,25 kat** artırmıştır. Puanlama: iki I 2, iki P 2, belirleyici 1, tutmasız durum 2. {{neden: Güçlü eksen atalet momentini ve etkin boyunu yaz ¦ Güçlü eksen için Euler kritik yükünü bul ¦ Zayıf eksen atalet momentini ve yarılanan etkin boyu yaz ¦ Zayıf eksen için Euler kritik yükünü bul ¦ İki eksenden daha küçük kritik yükü seç ¦  ¦ Tutmasız etkin boyla zayıf eksen kritik yükünü bul ¦ }}
> Tutmanın daha fazlası fayda sağlamaz, çünkü artık güçlü eksen belirleyicidir.

? klasik
Bir makine parçası: 60 mm çaplı, 1,2 m boyunda çelik mil (E = 200 GPa, σ_y = 300 MPa), iki ucu mafsallı, aynı anda 120 kN eksenel basınç ve 3 kN·m burulma momenti taşıyor. Burkulma ve akma açısından güvenlik katsayılarını hesaplayınız (von Mises).
= Burkulma: I = π·60⁴/64 ≈ 636 200 mm⁴ ⇒ P_cr = π²·2×10⁵·636 200/1200² ≈ **872 kN** ⇒ n_b ≈ 872/120 ≈ **7,3** (λ = 1200/15 = 80; λ_c = π√(200 000/300) ≈ 81 ⇒ sınırda, Euler yaklaşık geçerli). Akma: σ = 120 000/2827 ≈ **42,4 MPa**; τ = 16·3×10⁶/(π·216 000) ≈ **70,7 MPa**. σ_eş = √(42,4² + 3·70,7²) ≈ **129,6 MPa** ⇒ n_a ≈ 300/129,6 ≈ **2,3**. Belirleyici olan **akma** (burulma etkisi). Puanlama: P_cr 2, n_b ve narinlik 1, σ ve τ 2, von Mises ve n_a 2. {{neden: Dolu dairesel milin atalet momentini bul ¦ İki ucu mafsallı mil için Euler formülünü uygula ¦ Kritik yükü eksenel yüke bölüp burkulma güvenliğini bul ¦ Eksenel yükü kesit alanına bölerek normal gerilmeyi bul ¦ Dolu milde en büyük burulma kayma gerilmesini bul ¦ Normal ve kayma gerilmelerini von Mises ölçütünde birleştir ¦ Akma gerilmesini eşdeğer gerilmeye bölerek akma güvenliğini bul}}
> Birleşik yüklemede her hasar biçimi ayrı kontrol edilir.

? klasik
Dönem boyunca öğrenilen yöntemlerle şu problemi çözünüz: 4 m'lik basit mesnetli çelik kiriş (E = 200 GPa), 200 × 300 mm I profil (başlık 200 × 20, gövde 10 × 260, I = 1,717×10⁸ mm⁴), ortasında 120 kN tekil yük taşıyor. En büyük eğilme gerilmesini, gövdedeki en büyük kayma gerilmesini, orta sehimi bulunuz ve σ_y = 250 MPa ile değerlendiriniz.
= M = PL/4 = **120 kN·m** ⇒ σ = M·150/I = 120×10⁶·150/1,717×10⁸ ≈ **104,8 MPa**. V = 60 kN; tarafsız eksende Q = 644 500 mm³ ⇒ τ = 60 000·644 500/(1,717×10⁸·10) ≈ **22,5 MPa**. Sehim: PL³/(48EI) = 120 000·6,4×10¹⁰/(48·2×10⁵·1,717×10⁸) ≈ **4,66 mm** (L/858; L/360 = 11,1 mm sınırının altında ✓). Güvenlik: eğilme n = 250/104,8 ≈ **2,4**; kayma (von Mises τ_y = 144 MPa) n ≈ 6,4. Kiriş yeterlidir. Puanlama: M ve σ 2, V ve τ 2, sehim 2, değerlendirme 1. {{neden: Ortasından yüklü basit kirişin en büyük momentini bul ¦ Eğilme formülüyle en dış lifteki gerilmeyi bul ¦ Simetriden mesnet tepkisi ve en büyük kesmeyi yaz ¦ Tarafsız eksenin üstündeki alanın statik momentini bul ¦ Gövde kalınlığıyla en büyük kayma gerilmesini bul ¦ Orta sehim formülünü uygulayıp kullanım sınırıyla karşılaştır ¦ Akma gerilmesini eğilme gerilmesine bölerek güvenlik katsayısını bul ¦ Kayma akma sınırını kayma gerilmesine böl}}
> Bir sınav sorusunda dayanım, kayma ve rijitlik birlikte sorulabilir.

? klasik
Dönem genelinde iki tasarım ölçütünü karşılaştırınız: Basit mesnetli dolu dairesel kirişte (L, w) dayanım koşulu (σ ≤ σ_em) ile rijitlik koşulu (v ≤ L/360) hangi açıklıkta eşit derecede kısıtlayıcı olur? (E = 200 GPa, σ_em = 160 MPa, d = 100 mm)
= Dayanım: wL²/8 ≤ σ_emS ⇒ w_d = 8σ_emS/L². Rijitlik: 5wL⁴/(384EI) ≤ L/360 ⇒ w_r = 384EI/(1800L³). Eşitlik: 8σ_emS/L² = 384EI/(1800L³) ⇒ L = 384EI/(14 400σ_emS) = 384E·(d/2)/(14 400σ_em) (çünkü I/S = c = d/2) ⇒ L = 384·200 000·50/(14 400·160) ≈ **1667 mm**. L < 1,67 m: **dayanım**, L > 1,67 m: **rijitlik** belirleyicidir. Puanlama: iki koşul 3, I/S = c kullanımı 2, L 1, yorum 1. {{neden: En büyük eğilme momentini emniyetli momentle sınırla ¦ Dayanım eşitsizliğinden izin verilen yayılı yükü çek ¦ Orta sehimi izin verilen sehim sınırıyla sınırla ¦ Rijitlik eşitsizliğinden izin verilen yayılı yükü çek ¦ İki ölçütün eşit kısıtlayıcı olduğu yükleri eşitle ¦ L açıklığını yalnız bırakıp I/S oranını sadeleştir ¦ Verilen değerleri geçiş açıklığı formülünde yerine koy ¦ }}
> Uzun açıklıklarda sehim, kısa açıklıklarda gerilme tasarımı yönetir.

? klasik
Dönem tekrarı: 40 kW gücü 25 Hz'de (1500 dev/dk) ileten dolu çelik milin çapını, τ_em = 60 MPa için bulunuz. Mil 0,8 m boyunda ise burulma açısı (G = 80 GPa) kaç derecedir?
= T = P/(2πf) = 40 000/(2π·25) ≈ **254,6 N·m**. τ = 16T/(πd³) ≤ 60 ⇒ d³ ≥ 16·254 600/(π·60) ≈ 21 610 ⇒ **d ≥ 27,9 mm** ⇒ **d = 30 mm**. φ = TL/(GJ): J = π·30⁴/32 ≈ 79 520 mm⁴ ⇒ φ = 254 600·800/(80 000·79 520) ≈ 0,0320 rad ≈ **1,83°**. Puanlama: T 2, d 2, J 1, φ 2. {{neden: Güç ve frekanstan iletilen burulma momentini bul ¦ Dolu mil kayma gerilmesini emniyet gerilmesiyle sınırla ¦ Eşitsizlikten d küpünü yalnız bırakıp değerleri yerleştir ¦ İki tarafın küpkökünü alıp en küçük çapı bul ¦ Standart mil çapına yukarı yuvarla ¦ Seçilen çap için polar atalet momentini bul ¦ Burulma açısını radyan bulup dereceye çevir}}
> Burulma (4. hafta) ile güç iletimi bağıntısı P = Tω'nın tekrarı.

? klasik
Dönem tekrarı: İki rijit duvar arasına boşluksuz yerleştirilmiş çelik çubuk (E = 200 GPa, α = 12×10⁻⁶ 1/°C) 40 °C ısıtılıyor. Çubuktaki gerilmeyi bulunuz. Çubuk 20 mm çaplı ve 1 m boyunda, iki ucu mafsallı kabul edilirse önce burkulur mu, yoksa bu gerilmeye ulaşır mı?
= Serbest ısıl uzama engellendiğinden σ = −EαΔT = −200 000·12×10⁻⁶·40 = **−96 MPa** (basma). Burkulma: ΔT_cr = π²r²/(αL²) ≈ **20,6 °C** (r = 5 mm). 40 °C > 20,6 °C olduğundan çubuk **gerilme 96 MPa'ya ulaşmadan**, yaklaşık 20,6 °C'de (σ ≈ 49 MPa) **burkulur**. Puanlama: ısıl gerilme 3, ΔT_cr 2, karşılaştırma 2. {{neden:  ¦ Isıl burkulma sıcaklık formülünde kesit ve boy değerlerini yerine koy}}
> Eksenel yükleme (3. hafta) ile kararlılığın birlikte kontrolü.

? klasik
Dönem tekrarı: Mukavemet problemlerinde sık yapılan hataları sıralayınız ve her biri için nasıl önlenebileceğini yazınız.
= (1) **Birim tutarsızlığı**: kN·m ile mm karıştırmak ⇒ her şeyi N, mm, MPa'ya çevirin (1 kN·m = 10⁶ N·mm). (2) **Yanlış I/eksen**: eğilmede tarafsız eksene göre, burkulmada en küçük I ⇒ kesiti çizin, ekseni işaretleyin. (3) **Paralel eksen teoreminde d'yi** bileşik kesitin ağırlık merkezine göre ölçmemek. (4) **İşaret hataları**: moment ve kesme işaret kuralını baştan sabitleyin, çekme/basmayı sözle belirtin. (5) **Mutlak τ_max'ı unutmak**: σ₃ = 0'ı hesaba katın. (6) **Euler'i kısa kolonda kullanmak** ⇒ λ'yı kontrol edin. (7) **Kesme gerilmesini uç liflerde** toplamak ⇒ τ_V'nin uçta sıfır olduğunu hatırlayın. (8) **Hiperstatik problemde yalnız dengeyle** çözmeye çalışmak ⇒ uyumluluk denklemi yazın. Puanlama: en az yedi hata ve önlemi 7. {{neden: -}}
> Sonuçların mertebesini (ör. çelikte birkaç yüz MPa) her zaman kontrol edin.
