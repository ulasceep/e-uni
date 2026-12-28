# 13. Hafta: Kirişlerde Sehim II

## kolay

? coktan
Süperpozisyon ilkesinin uygulanabilmesi için hangi koşul gereklidir?
- Malzeme plastik olmalı
* Malzeme doğrusal elastik ve şekil değiştirmeler küçük olmalı
- Kiriş hiperstatik olmalı
- Yük tek olmalı
- Kiriş simetrik olmalı
> Etkiler ancak doğrusal sistemlerde toplanabilir.

? coktan
Moment–alan yönteminin birinci teoremi neyi verir?
* İki noktadaki teğetler arasındaki açıyı (M/EI alanı)
- İki nokta arasındaki sehim farkını
- Mesnet tepkisini
- Kesme kuvvetini
- Kesit modülünü
> θ_B − θ_A = ∫(M/EI)dx. {{neden: Birinci moment–alan teoreminin integral ifadesini yaz}}

? coktan
Bir ucu ankastre, diğer ucu basit mesnetli kirişte düzgün yük altında basit mesnet tepkisi nedir?
- wL/2
* 3wL/8
- 5wL/8
- wL/4
- wL/8
> Uyumluluktan: wL⁴/(8EI) = R_BL³/(3EI).

? coktan
İki ucu ankastre, düzgün yüklü kirişte uç momentleri nedir?
- wL²/8
* wL²/12
- wL²/24
- wL²/16
- wL²/2
> Ortadaki moment wL²/24'tür.

? coktan
Düzlemde bir kirişin hiperstatiklik derecesi nasıl bulunur?
- Mesnet sayısı
* Bilinmeyen tepki sayısı − denge denklemi sayısı (3)
- Yük sayısı − 3
- Açıklık sayısı
- Moment sayısı
> Fazla tepkiler uyumluluk koşullarıyla bulunur.

? dy
Hiperstatik kirişlerde mesnet çökmesi ek iç kuvvetler oluşturur.
= doğru
> İzostatik kirişte ise yalnız rijit cisim hareketi olur.

? dy
İki ucu ankastre düzgün yüklü kirişin orta sehimi, aynı açıklıklı basit kirişinkinin yarısıdır.
= yanlış
> Beşte biridir: wL⁴/(384EI) ve 5wL⁴/(384EI).

? dy
Moment–alan yönteminin ikinci teoremi, bir noktanın diğer noktadaki teğete göre sapmasını M/EI alanının momenti olarak verir.
= doğru
> t_B/A = ∫(M/EI)x̄_B dx. {{neden: İkinci moment–alan teoreminin integral ifadesini yaz}}

? klasik
Süperpozisyon yöntemiyle 6 m açıklıklı basit kirişin (EI = 2×10¹³ N·mm²) 10 kN/m düzgün yük ve ortada 20 kN tekil yük altında orta sehimini bulunuz.
= Düzgün yük: 5wL⁴/(384EI) = 5·10·6000⁴/(384·2×10¹³) ≈ **8,44 mm**. Tekil yük: PL³/(48EI) = 20 000·6000³/(48·2×10¹³) = **4,50 mm**. İki etki de en büyük değerini ortada aldığından toplanır: **v ≈ 12,94 mm** (aşağı). Puanlama: iki katkı 2×3, toplam 1. {{neden: Düzgün yükün açıklık ortasında oluşturduğu sehimi tablo formülüyle bul ¦ Tekil yükün açıklık ortasında oluşturduğu sehimi tablo formülüyle bul}}
> Etkilerin en büyük olduğu noktalar farklı olsaydı aynı noktadaki değerler toplanmalıydı.

? klasik
Moment–alan yönteminin iki teoremini yazınız ve uçta P yüklü konsolun uç sehim ve eğimini bu yöntemle bulunuz.
= **Teorem 1**: θ_B − θ_A = ∫_A^B (M/EI)dx (M/EI diyagramının alanı). **Teorem 2**: t_B/A = ∫_A^B (M/EI)·x̄_B dx (B'nin A'daki teğete göre sapması = alanın B'ye göre momenti). Konsol (ankastre A, uç B): M/EI diyagramı A'da −PL/EI, B'de 0 olan üçgen. Alan = −PL²/(2EI) ⇒ θ_A = 0 olduğundan **θ_B = PL²/(2EI)** (saat yönü). A'da teğet yatay ⇒ v_B = t_B/A; üçgenin ağırlık merkezi B'den 2L/3 ⇒ **v_B = (PL²/2EI)(2L/3) = PL³/(3EI)**. Puanlama: teoremler 3, eğim 2, sehim 2. {{neden: Üçgen biçimli M/EI diyagramının alanını bul ¦ Ankastrede eğim sıfır olduğundan birinci teoremle uç eğimini yaz ¦ Ankastre uçta teğetin yatay olduğunu belirt ¦ Üçgen ağırlık merkezinin serbest uca uzaklığını belirle ¦ Alanı uzaklıkla çarparak ikinci teoremle uç sehimini bul}}
> Ankastre uçtaki yatay teğet, yöntemi konsollar için çok kolaylaştırır.

? klasik
Bir ucu ankastre (A), diğer ucu basit mesnetli (B) L açıklıklı kiriş düzgün w yükü taşıyor. Süperpozisyonla mesnet tepkilerini ve ankastre momentini bulunuz.
= Hiperstatiklik derecesi 1. Gereksiz: **R_B**. Esas sistem konsol: w'den B'de sehim wL⁴/(8EI) (aşağı); R_B'den R_BL³/(3EI) (yukarı). Uyumluluk v_B = 0: wL⁴/(8EI) = R_BL³/(3EI) ⇒ **R_B = 3wL/8**. Denge: **R_A = 5wL/8**; A'ya göre moment: M_A = wL²/2 − R_BL = **wL²/8** (kirişi üstten çeken, negatif moment). Puanlama: gereksiz seçimi 1, iki sehim 2, uyumluluk 2, denge 2. {{neden: B mesnetinde toplam sehimin sıfır olması uyumluluk koşulunu yaz ¦ Uyumluluk denkleminden bilinmeyen R_B tepkisini çek ¦ Düşey kuvvet dengesinden R_A tepkisini bul}}
> Basit kiriş momenti wL²/8 olduğu hâlde açıklıktaki en büyük pozitif moment 9wL²/128'e düşer.

? klasik
Hiperstatik kirişlerin izostatik kirişlere göre üstünlüklerini ve sakıncalarını açıklayınız.
= **Üstünlükler**: momentler mesnetler ve açıklıklar arasında daha dengeli dağılır; en büyük moment ve **sehim daha küçüktür** (aynı kesitle daha uzun açıklık); fazla mesnetler sayesinde bir eleman hasar görse bile **yük yeniden dağılabilir** (yedeklilik). **Sakıncalar**: **mesnet çökmesi, sıcaklık değişimi ve imalat hataları** ek iç kuvvetler doğurur; analiz daha karmaşıktır (uyumluluk koşulları gerekir); ankastre bağlantılar daha pahalıdır; mesnet momenti bölgelerinde üst lif çekmesi (betonarmede üst donatı) gerekir. Puanlama: üstünlükler 4, sakıncalar 3.
> Köprüler ve çok katlı yapılar genellikle hiperstatiktir.

## orta

? coktan
Ucu ankastre, diğeri mafsallı kirişin ortasına P etkiyorsa mafsal tepkisi nedir?
- P/2
* 5P/16
- 11P/16
- 3P/8
- P/4
> Uyumluluk: 5PL³/(48EI) = R_BL³/(3EI).

? coktan
İki ucu ankastre kirişin ortasına P etkiyorsa uç ve orta momentleri nedir?
* İkisi de PL/8
- PL/4 ve 0
- PL/12 ve PL/24
- 3PL/16 ve 5PL/32
- PL/8 ve PL/4
> Simetri ve uyumluluktan.

? coktan
İki eşit açıklıklı (her biri L) sürekli kirişte düzgün yük altında orta mesnet tepkisi nedir?
- wL
- 3wL/8
* 10wL/8 (5wL/4)
- 2wL
- wL/2
> Uç tepkiler 3wL/8'dir.

? coktan
Konsolun ortasında (L/2) P etkiyorsa serbest uçtaki sehim nedir?
- PL³/(24EI)
* 5PL³/(48EI)
- PL³/(3EI)
- PL³/(8EI)
- PL³/(16EI)
> Yükte sehim P(L/2)³/(3EI), artı eğim × L/2.

? dy
Ankastre–mafsal kirişte mafsal δ kadar çökerse ek mafsal tepkisi 3EIδ/L³ kadar azalır.
= doğru
> Konsolun uç rijitliği 3EI/L³'tür.

? dy
Moment–alan yönteminde M/EI diyagramı yerine doğrudan M diyagramı kullanılabilir, EI farklı bölgelerde değişse bile.
= yanlış
> EI değişiyorsa diyagram her bölgede kendi EI'sine bölünmelidir.

? klasik
4 m açıklıklı, A ucu ankastre, B ucu basit mesnetli kirişin ortasına 32 kN yük etkiyor. Mesnet tepkilerini, ankastre momentini ve yük altındaki momenti bulunuz.
= Gereksiz R_B. Konsolun ortasındaki P'nin uçta oluşturduğu sehim 5PL³/(48EI); R_B'ninki R_BL³/(3EI). Eşitlik ⇒ **R_B = 5P/16 = 10 kN**. **R_A = 22 kN**. M_A = P·L/2 − R_BL = 32·2 − 10·4 = **24 kN·m** (= 3PL/16, negatif). Yük altında: M = R_B·(L/2) = 10·2 = **20 kN·m** (= 5PL/32, pozitif). Puanlama: uyumluluk 2, R_B 2, R_A ve M_A 2, açıklık momenti 1. {{neden: Yük ve tepki sehimlerini birbirine eşitle ¦ Uyumluluk eşitliğinden R_B mesnet tepkisini çek ¦ Düşey kuvvet dengesinden R_A tepkisini bul ¦ A mesnetine göre moment dengesinden ankastre momentini bul ¦ Sağ parçadan keserek yük altındaki eğilme momentini bul}}
> İzostatik basit kirişte bu moment PL/4 = 32 kN·m olurdu.

? klasik
İki ucu ankastre 5 m'lik kiriş 12 kN/m düzgün yük taşıyor (E = 200 GPa, I = 5×10⁷ mm⁴). Uç ve orta momentlerini, orta sehimi bulunuz; basit mesnetli durumla karşılaştırınız.
= Uç momentleri: wL²/12 = 12·25/12 = **25 kN·m** (negatif); orta: wL²/24 = **12,5 kN·m**. Orta sehim: wL⁴/(384EI) = 12·5000⁴/(384·10¹³) ≈ **1,95 mm**. Basit kiriş: M = wL²/8 = 37,5 kN·m, sehim 5 kat = 9,77 mm. Ankastrelik en büyük momenti **%33**, sehimi **%80** azaltır. Puanlama: momentler 3, sehim 2, karşılaştırma 2. {{neden: İki ucu ankastre düzgün yüklü kiriş uç momenti formülünü uygula ¦ İki ucu ankastre düzgün yüklü kiriş orta momenti formülünü uygula ¦ İki ucu ankastre düzgün yüklü kiriş orta sehimi formülünü uygula ¦ Karşılaştırma için basit kiriş momenti ve sehimini bul}}
> Bu, sürekli kirişlerin verimliliğinin temelidir.

? klasik
İki eşit 5 m açıklıklı sürekli kiriş (toplam 10 m, üç mesnetli) 8 kN/m düzgün yük taşıyor. Orta mesnet tepkisini süperpozisyonla bulunuz; uç tepkilerini ve orta mesnet momentini hesaplayınız.
= Orta mesnet gereksiz: 10 m basit kiriş ortasında w'den sehim 5w(2l)⁴/(384EI); orta tepki R'nin sehimi R(2l)³/(48EI). Eşitlik ⇒ R = (5·16·48/(384·8))wl = **10wl/8 = 1,25·8·5 = 50 kN**. Uç tepkileri: (80 − 50)/2 = **15 kN** (= 3wl/8). Orta mesnet momenti: M = 15·5 − 8·5·2,5 = **−25 kN·m** (= wl²/8). Puanlama: uyumluluk 3, R 1, uç tepkiler 1, moment 2. {{neden: Orta mesnet tepkisinin açıklık ortasında yarattığı sehimi yaz ¦ Yayılı yük ve orta tepki sehimlerini uyumluluk gereği eşitle ¦ Uyumluluk eşitliğinden orta mesnet tepkisi R değerini çek ¦ Simetri ve düşey kuvvet dengesinden uç tepkilerini bul ¦ Sol parçadan keserek orta mesnetteki eğilme momentini bul}}
> Orta mesnet yükün yarısından fazlasını (%62,5) taşır.

? klasik
L = 4 m'lik basit kirişin ortasında 20 kN yük vardır (EI = 1×10¹³ N·mm²). Moment–alan yöntemiyle uç eğimini ve orta sehimi bulunuz.
= Simetriden ortada teğet yatay. Ortadan uca M/EI alanı (üçgen, tepe PL/(4EI), taban L/2): PL²/(16EI) ⇒ **θ_A = PL²/(16EI)** = 20 000·16×10⁶/(16×10¹³) = **0,002 rad**. Orta sehim = A'nın orta noktadaki teğete göre sapması = alanın A'ya göre momenti; ağırlık merkezi A'dan (2/3)(L/2) = L/3 ⇒ v = (PL²/16EI)(L/3) = **PL³/(48EI)** = 20 000·6,4×10¹⁰/(48×10¹³) ≈ **2,67 mm**. Puanlama: simetri 1, alan ve eğim 3, moment ve sehim 3. {{neden: Yarım açıklıktaki üçgen M/EI diyagramının alanını bul ¦ Ortada teğet yatay olduğundan birinci teoremle uç eğimini yaz ¦ Alanı ağırlık merkezi uzaklığıyla çarparak ikinci teoremle orta sehimi bul}}
> Simetrik kirişlerde referans teğet ortada seçilir.

? klasik
L = 3 m'lik konsol (E = 200 GPa, I = 3×10⁷ mm⁴) ortasında (ankastreden 1,5 m) 6 kN yük taşıyor. Serbest uçtaki sehimi bulunuz.
= Yük noktasında: v₁ = P(L/2)³/(3EI) = 6000·1500³/(3·6×10¹²) ≈ 1,125 mm; θ₁ = P(L/2)²/(2EI) = 6000·1500²/(1,2×10¹³) = 0,001125 rad. Yüksüz kalan 1,5 m doğru olarak uzanır: v_uç = v₁ + θ₁·(L/2) = 1,125 + 1,6875 = **2,81 mm** (= 5PL³/(48EI)). Puanlama: yük noktası sehim 2, eğim 2, rijit uzatma 2, formül kontrolü 1. {{neden: Yüklü yarım konsolun ucundaki sehimi konsol formülüyle bul ¦ Yüklü yarım konsolun ucundaki eğimi konsol formülüyle bul ¦ Yük noktası sehimine yüksüz kısmın eğimden gelen uzamasını ekle}}
> Rijit uzatma süperpozisyonun en sık kullanılan adımıdır.

? klasik
Bir ucu ankastre (A), diğer ucu basit mesnetli (B) 6 m'lik kiriş (EI = 2×10¹³ N·mm²) 10 kN/m yük taşıyor. Tepkileri ve en büyük açıklık momentini bulunuz; B mesneti 10 mm çökerse tepki ne kadar değişir?
= Çökme yokken: **R_B = 3wL/8 = 22,5 kN**, **R_A = 37,5 kN**, **M_A = wL²/8 = 45 kN·m**. Açıklıktaki en büyük moment V = 0'da, B'den 3L/8 = 2,25 m uzakta: M = R_B²/(2w) = 22,5²/20 ≈ **25,3 kN·m** (= 9wL²/128). Çökme: konsolun uç rijitliği 3EI/L³ ⇒ ΔR_B = 3·2×10¹³·10/6000³ ≈ **2,78 kN azalır** (R_B ≈ 19,7 kN); M_A buna karşılık 2,78·6 ≈ 16,7 kN·m artar (≈ 61,7 kN·m). Puanlama: tepkiler 2, açıklık momenti 2, çökme etkisi 3. {{neden: Konsol kirişin uç birim yer değiştirme rijitliğini yaz ¦ Rijitliği çökme miktarıyla çarparak tepkideki azalmayı bul ¦ Tepki azalmasını açıklıkla çarparak ankastre momentindeki artışı bul}}
> Küçük bir çökme ankastre momentini %37 artırmıştır.

? klasik
Hiperstatik kirişlerin süperpozisyonla çözümünde izlenen adımları yazınız ve her adımın amacını açıklayınız.
= (1) **Hiperstatiklik derecesini** bul: bilinmeyen tepki − 3. (2) Bu sayı kadar **gereksiz tepki** seç ve kaldır; kalan yapı kararlı ve izostatik olmalıdır (**esas sistem**). (3) Esas sistemde **gerçek yüklerden** kaldırılan mesnetteki sehimi/eğimi bul (tablolar). (4) Gereksiz tepkiyi **bilinmeyen yük** olarak uygula, aynı noktadaki etkisini bul. (5) **Uyumluluk denklemi**: toplam yer değiştirme gerçek mesnet koşuluna eşit (0, çökme δ veya yay uzaması R/k). (6) Gereksiz tepkiyi çöz. (7) Kalan tepkileri **denge denklemlerinden** bul; ardından V, M diyagramları ve sehim. Puanlama: adımlar 5, amaç açıklamaları 2.
> Gereksiz tepki seçimi farklı olabilir; sonuç aynıdır.

## zor

? coktan
Ankastre–mafsal kirişin düzgün yük altında en büyük sehimi yaklaşık nedir?
- 5wL⁴/(384EI)
* wL⁴/(185EI)
- wL⁴/(384EI)
- wL⁴/(8EI)
- wL⁴/(48EI)
> Basit kirişinkinin yaklaşık %42'si.

? coktan
L = 3 m konsolun ucu k = 500 N/mm'lik yayla desteklenmiştir; w = 5 kN/m, EI = 4×10¹² N·mm². Yay kuvveti yaklaşık kaçtır?
- 1,5 kN
* 3,0 kN
- 5,6 kN
- 7,5 kN
- 0
> R = (wL⁴/8EI)/(L³/(3EI) + 1/k). {{neden: Kiriş ve yay esneklikleriyle uyumluluktan yay kuvveti ifadesini yaz}}

? coktan
Düzgün yayılı yüklü konsolun moment diyagramı, tepe noktası serbest uçta tabana teğet olan bir paraboldür. Bu alanın aynı taban ve yükseklikteki dikdörtgenin alanına oranı nedir?
- 1/2
* 1/3
- 2/3
- 1/4
- 3/4
> Alan bh/3; ağırlık merkezi tepe noktasından 3b/4, büyük ordinatlı kenardan b/4 uzaktadır.

? klasik
L = 3 m'lik konsol kirişin (EI = 4×10¹² N·mm²) serbest ucu k = 500 N/mm'lik bir yayla desteklenmiştir; kiriş 5 kN/m düzgün yük taşıyor. Yay kuvvetini, uç sehimini bulunuz; rijit mesnetle karşılaştırınız.
= Yaysız uç sehimi: wL⁴/(8EI) = 5·3000⁴/(8·4×10¹²) ≈ **12,66 mm**. R'nin uç sehimi: RL³/(3EI) = R·0,00225 mm/N. Uyumluluk: 12,66 − 0,00225R = R/k = R/500 ⇒ R(0,00225 + 0,002) = 12,66 ⇒ **R ≈ 2978 N ≈ 3,0 kN**. Uç sehimi: R/k ≈ **5,96 mm**. Rijit mesnette R = 3wL/8 = **5,63 kN**, sehim 0. Yay, tepkiyi yaklaşık yarıya indirir. Puanlama: yaysız sehim 2, uyumluluk 3, R ve sehim 1, karşılaştırma 1. {{neden: Yay yokken konsolun serbest ucundaki sehimi formülle bul ¦ Yay kuvveti R nedeniyle uçta oluşan yukarı sehimi R cinsinden yaz ¦ Net kiriş sehimini yayın kısalma miktarına eşitle ¦ Uyumluluk denkleminde R terimlerini bir araya topla ¦ Denklemden yay kuvveti R değerini çek ¦ Yay kuvvetini yay sabitine bölerek uç sehimini bul ¦ Karşılaştırma için rijit mesnet tepkisini tablo formülüyle yaz}}
> k → ∞ için 3wL/8, k → 0 için 0 elde edilir.

? klasik
Ankastre–mafsal kirişin (A ankastre, B mafsal) düzgün yük altında elastik eğrisini integrasyonla bulunuz ve R_B = 3wL/8 olduğunu doğrulayınız.
= R_B bilinmeyen; A'dan x: M(x) = R_B(L − x) − w(L − x)²/2 (B tarafındaki parçadan). EI v″ = M. EI v′ = −R_B(L − x)²/2 + w(L − x)³/6 + C₁; EI v = R_B(L − x)³/6 − w(L − x)⁴/24 + C₁x + C₂. Koşullar: v′(0) = 0: −R_BL²/2 + wL³/6 + C₁ = 0; v(0) = 0: R_BL³/6 − wL⁴/24 + C₂ = 0; v(L) = 0: C₁L + C₂ = 0. Üç denklem, üç bilinmeyen (R_B, C₁, C₂): C₁ = R_BL²/2 − wL³/6; C₂ = −C₁L ⇒ R_BL³/6 − wL⁴/24 − R_BL³/2 + wL⁴/6 = 0 ⇒ −R_BL³/3 + wL⁴/8 = 0 ⇒ **R_B = 3wL/8** ✓. Puanlama: M(x) 2, integrasyon 2, sınır koşulları 2, çözüm 1. {{neden: Sağdaki B ucundan keserek x konumundaki eğilme momentini yaz ¦ Elastik eğri denkleminde bir kez integral alarak eğimi yaz ¦ Eğim denkleminde bir kez daha integral alarak sehimi yaz ¦ Ankastre uçta eğimin sıfır olduğu sınır koşulunu uygula ¦ Ankastre uçta sehimin sıfır olduğu sınır koşulunu uygula ¦ Mafsal ucunda sehimin sıfır olduğu sınır koşulunu uygula ¦ İlk sınır koşulundan C₁ sabitini R_B cinsinden çek ¦ Üçüncü sınır koşulundan C₂ sabitini C₁ cinsinden yaz ¦ C₁ ve C₂ ifadelerini ikinci sınır koşulunda yerine koy ¦ Benzer terimleri toplayarak R_B için tek denklem elde et ¦ Denklemden R_B mesnet tepkisini çekerek formülü doğrula}}
> Hiperstatik kirişte integrasyon yöntemi ek bir koşulla doğrudan çalışır.

? klasik
İki ucu ankastre L açıklıklı kirişin ortasında P vardır. Simetriyi ve süperpozisyonu kullanarak uç momentlerini ve orta sehimi bulunuz.
= Simetriden uç momentleri eşit (M₀), dikey tepkiler P/2. Basit kiriş + iki uç momenti: basit kirişin uç eğimi PL²/(16EI); iki eşit uç momentinin uç eğimi M₀L/(2EI) (ters yönde). Uyumluluk (ankastrede θ = 0): PL²/(16EI) = M₀L/(2EI) ⇒ **M₀ = PL/8**. Orta moment: PL/4 − PL/8 = **PL/8**. Orta sehim: PL³/(48EI) − M₀L²/(8EI) = PL³/(48EI) − PL³/(64EI) = **PL³/(192EI)**. Sayısal (P = 40 kN, L = 4 m, EI = 10¹³): M₀ = 20 kN·m, v ≈ **1,33 mm**. Puanlama: simetri 1, eğim uyumluluğu 3, momentler 1, sehim 2. {{neden: Basit kiriş ve uç momentlerinin eğimlerini ankastrede eşitle ¦ Uyumluluk denkleminden M₀ uç momentini yalnız bırak ¦ Basit kiriş orta momentinden ankastre uç momentini çıkar ¦ Süperpozisyonla orta sehimleri toplayıp M₀ değerini yerine koy ¦ Verilen P, L ve EI değerlerini formüllerde yerine koy}}
> Basit kiriş sehiminin dörtte biridir.

? klasik
Değişken kesitli bir kirişte (EI parça parça sabit) sehim nasıl hesaplanır? Uçta P yüklü, ankastreye yakın yarısı 2EI, uç yarısı EI olan konsolun uç sehimini bulunuz.
= M/EI diyagramı her bölgede o bölgenin EI'sine bölünerek çizilir ve moment–alan uygulanır. M(x) = −P(L − x), ankastreden x. Uç yarısı (L/2 → L, EI): üçgen, tepe PL/(2EI), alan PL²/(8EI), ağırlık merkezi uçtan L/3 ⇒ moment PL³/(24EI). İç yarı (0 → L/2, 2EI): yamuk; M/EI değerleri x = L/2'de PL/(4EI), x = 0'da PL/(2EI). Dikdörtgen kısmı: (PL/4EI)(L/2) = PL²/(8EI), merkez uçtan 3L/4 ⇒ 3PL³/(32EI). Üçgen kısmı: (PL/4EI)(L/2)/2 = PL²/(16EI), merkez uçtan 5L/6 ⇒ 5PL³/(96EI). Toplam: PL³(4 + 9 + 5)/96EI = **18PL³/(96EI) = 3PL³/(16EI)** (sabit EI'deki PL³/(3EI)'ye göre %44 daha az). Puanlama: yöntem 2, üç alan ve momentleri 4, sonuç 1. {{neden: İç yarıdaki yamuğun dikdörtgen parçasının alanını ve merkezini bul ¦ Dikdörtgen alanını ağırlık merkezinin uca uzaklığıyla çarp ¦ İç yarıdaki yamuğun üçgen parçasının alanını ve merkezini bul ¦ Üçgen alanını ağırlık merkezinin uca uzaklığıyla çarp}}
> Kademeli miller ve konik kirişler bu yolla incelenir.

? klasik
Ankastre–mafsal kiriş (L = 6 m) düzgün yüklüdür. Basit kiriş, ankastre–mafsal ve iki ucu ankastre durumlarında en büyük momentleri ve en büyük sehimleri (w = 10 kN/m, EI = 2×10¹³ N·mm²) karşılaştırınız.
= **Basit**: M_max = wL²/8 = **45 kN·m** (açıklıkta); v = 5wL⁴/(384EI) ≈ **8,44 mm**. **Ankastre–mafsal**: M_max = wL²/8 = **45 kN·m** (ankastrede, negatif); açıklıkta 25,3 kN·m; v ≈ wL⁴/(185EI) ≈ **3,50 mm**. **İki ucu ankastre**: M_uç = wL²/12 = **30 kN·m**, ortada 15 kN·m; v = wL⁴/(384EI) ≈ **1,69 mm**. Sonuç: ankastrelik sehimi belirgin azaltır; tek ankastre en büyük momenti azaltmaz (yerini değiştirir), çift ankastre %33 azaltır. Puanlama: üç durum 2'şer, yorum 1. {{neden: Düzgün yüklü basit kirişin en büyük moment formülünü uygula ¦ Düzgün yüklü basit kirişin orta sehim formülünü uygula ¦ Ankastre–mafsal kirişin standart moment formüllerini uygula ¦ Ankastre–mafsal kirişin en büyük sehim formülünü uygula ¦ İki ucu ankastre kirişin standart moment formüllerini uygula ¦ İki ucu ankastre kirişin orta sehim formülünü uygula}}
> Ankastre momentler bağlantı tasarımını belirler.

? klasik
Sıcaklık farkının hiperstatik kirişlerde etkisini açıklayınız. İki ucu ankastre bir kirişin üst yüzü alt yüzünden ΔT kadar daha sıcaksa (α, h, EI) oluşan uç momentini bulunuz.
= Sıcaklık farkı serbest bir kirişi, eğrilik **κ = αΔT/h** ile büker (sıcak yüz uzar). İzostatik kirişte bu yalnızca serbest eğilme ve sehim oluşturur, iç kuvvet doğurmaz. Hiperstatik kirişte mesnetler dönmeyi engellediğinden **zorlama momenti** oluşur. İki ucu ankastre kirişte ankastreler θ = 0 koşulu ister; bunun için tüm boyda eğriliği iptal eden sabit bir moment gerekir: M/(EI) = αΔT/h ⇒ **M = EIαΔT/h** (açıklık boyunca sabit, kesme kuvveti yok). Sayı (çelik, α = 12×10⁻⁶ 1/°C, ΔT = 20 °C, h = 300 mm, EI = 2×10¹³ N·mm²): M = 2×10¹³·12×10⁻⁶·20/300 = **16 kN·m**. Puanlama: serbest eğrilik 2, izostatik/hiperstatik farkı 2, M 2, sayısal 1. {{neden: Serbest ısıl eğriliği iptal eden eğilme momentini yalnız bırak ¦ Verilen malzeme ve kesit değerlerini moment formülünde yerine koy}}
> Köprülerde güneşli üst tabliye bu tür momentler doğurur.

? klasik
Sürekli kirişler ile basit mesnetli kiriş dizileri arasındaki farkı moment dağılımı açısından açıklayınız. İki eşit açıklıklı sürekli kirişte (her biri l) düzgün yük altında açıklık momentini bulunuz ve basit kirişle karşılaştırınız.
= Basit kiriş dizisinde her açıklık bağımsız çalışır; mesnetlerde moment sıfır, açıklık ortasında wl²/8. Sürekli kirişte mesnetlerde kiriş kesintisizdir; orta mesnette **negatif moment** oluşur ve açıklık momenti azalır. İki açıklık: uç tepki 3wl/8 ⇒ V = 0, uç mesnetten 3l/8'de ⇒ **M_açıklık = (3wl/8)²/(2w) = 9wl²/128 ≈ 0,0703wl²**; orta mesnet **−wl²/8 = −0,125wl²**. Basit kiriş 0,125wl² (pozitif). En büyük mutlak moment aynı kalsa da yeri mesnete kayar, açıklık momenti **%44 azalır**, sehim de belirgin düşer (ankastre–mafsal ile aynı, wl⁴/(185EI)). Puanlama: kavramsal fark 2, açıklık momenti 2, mesnet momenti 1, karşılaştırma 2. {{neden: İki eşit açıklıklı sürekli kirişin standart uç tepkisini yaz ¦ Kesme kuvvetinin sıfırlandığı en büyük moment noktasını belirle ¦ Kesme diyagramındaki üçgen alanla açıklık momentini bul ¦ İki eşit açıklıklı sürekli kirişin orta mesnet momentini yaz}}
> Simetriden her açıklık, orta mesnette ankastre gibi davranır.

? klasik
4 m açıklıklı ankastre–mafsal kirişin (EI = 1×10¹³ N·mm²) ortasında 32 kN yük vardır (R_B = 10 kN). Süperpozisyonla yük altındaki sehimi bulunuz.
= Esas sistem konsol (A ankastre). P'nin kendi noktasında (L/2) oluşturduğu sehim: P(L/2)³/(3EI) = 32 000·8×10⁹/(3×10¹³) ≈ 8,53 mm (aşağı). R_B'nin L/2'deki etkisi (konsol, uçta yük, x = L/2): R_Bx²(3L − x)/(6EI) = 10 000·4×10⁶·10 000/(6×10¹³) ≈ 6,67 mm (yukarı). Net: **v ≈ 1,87 mm** (aşağı) (= 7PL³/(768EI)). Basit kirişte aynı yükle PL³/(48EI) ≈ 4,27 mm olurdu. Puanlama: P etkisi 2, R_B etkisi 3, net 1, karşılaştırma 1. {{neden: Konsol kirişte uç yükü sehim formülünü P için uygula ¦ Aşağı ve yukarı yönlü sehimlerin farkını al ¦ Karşılaştırma için basit kiriş orta sehim formülünü uygula}}
> Konsolda yük noktasından farklı bir noktadaki sehim için v = Px²(3a − x)/(6EI) (x ≤ a) kullanılır.

? klasik
Süperpozisyon yönteminin hangi durumlarda kullanılamayacağını örneklerle açıklayınız.
= Süperpozisyon **doğrusal** sistemlerde geçerlidir. Kullanılamayan durumlar: (1) **Malzeme doğrusal olmayan** davranıyorsa (akma ötesi plastik bölge, kauçuk gibi doğrusal olmayan elastik malzeme). (2) **Büyük yer değiştirmeler**: denge şekil değişmiş geometride yazılmalıdır (ince yaylar, kablolar, elastika). (3) **Eksenel basınç + eğilme** birlikteyse: eksenel kuvvet sehim üzerinden ek moment (P·v) yaratır (P–δ etkisi, burkulmaya yakın kolonlar; 14. hafta). (4) **Temas ve boşluk** gibi koşullu mesnetler: yük altında açılıp kapanan mesnetler, sürtünmeli bağlantılar. (5) Yükle değişen sınır koşulları (yalnız basınç taşıyan zemin üzerindeki kiriş). Puanlama: doğrusallık şartı 2, en az dört durum 4, örnek 1.
> Bu durumlarda adım adım (artımsal) doğrusal olmayan analiz gerekir.
