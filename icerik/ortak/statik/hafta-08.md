# 8. Hafta: Kafes Sistemler

## kolay

? coktan
İdeal bir kafes sisteminde çubuklar hangi tür iç kuvveti taşır?
- Yalnızca eğilme momenti
- Kesme kuvveti ve eğilme momenti
* Yalnızca eksenel kuvvet (çekme veya basınç)
- Burulma momenti
- Eksenel kuvvet ve eğilme momenti
> Çubuklar uçlarından mafsallı ve yükler düğümlerde olduğundan her çubuk iki kuvvet elemanıdır.

? coktan
7 düğümlü bir basit düzlem kafeste kaç çubuk vardır?
- 10
* 11
- 12
- 14
- 9
> m = 2j − 3 = 14 − 3 = 11. {{neden: Basit düzlem kafes çubuk sayısı bağıntısını uygula}}

? coktan
Bir düzlem kafeste m = 9 çubuk, j = 6 düğüm ve r = 3 mesnet tepkisi vardır. Kafes için ne söylenebilir?
- Statikçe belirsizdir.
- Kararsızdır (mekanizmadır).
* Sayım koşulu bakımından statikçe belirlidir.
- Uzay kafesidir.
- Hiçbir şey söylenemez.
> m + r = 12 = 2j. {{neden: Düzlem kafeslerde statik belirlilik sayım koşulunu kontrol et}}

? coktan
Yüksüz bir düğümde yalnızca, aynı doğru üzerinde olmayan iki çubuk birleşiyorsa bu çubukların kuvvetleri nedir?
- Eşit ve çekmededir.
- Eşit ve basınçtadır.
* İkisi de sıfırdır.
- Biri sıfır, diğeri yük kadardır.
- Belirlenemez.
> İki doğrusal olmayan kuvvetin toplamı ancak ikisi de sıfırsa sıfır olabilir.

? coktan
Kesim yönteminde, kesitle ayrılan parça için en fazla kaç bilinmeyen çubuk kuvveti doğrudan bulunabilir?
- 1
- 2
* 3
- 4
- 6
> Düzlemde bir rijit cisim için üç denge denklemi vardır.

? coktan
Çubuk kuvvetleri çekme varsayılarak çözülen bir kafeste bir çubuğun kuvveti −12 kN çıkmıştır. Bu ne anlama gelir?
- Çubuk 12 kN çekmededir.
* Çubuk 12 kN basınçtadır.
- Çubuk sıfır kuvvet elemanıdır.
- Hesap yanlıştır.
- Çubuk eğilmektedir.
> Negatif işaret, varsayılan çekme yönünün tersini, yani basıncı gösterir.

? dy
Kafes analizinde yüklerin yalnızca düğümlere uygulandığı varsayılır.
= doğru
> Yükler aşık ve döşeme kirişleriyle düğümlere aktarılır; bu sayede çubuklar eğilmez.

? dy
Sıfır kuvvet elemanları kafesten çıkarılabilir; çünkü hiçbir durumda yapıya katkı vermezler.
= yanlış
> Geometriyi korurlar, basınç çubuklarının burkulma boyunu kısaltırlar ve başka yüklemelerde kuvvet taşırlar.

? dy
Düğüm noktası yönteminde her düğüm, kuvvetleri tek noktada kesişen bir parçacık gibi incelenir.
= doğru
> Bu nedenle her düğümde yalnızca iki kuvvet denklemi yazılır.

? klasik
Kafes analizinde yapılan temel varsayımları yazınız ve bu varsayımların sonucunu açıklayınız.
= (1) Çubuklar uçlarından sürtünmesiz mafsallarla birleşir; (2) yükler yalnızca düğümlere uygulanır; (3) çubuk ağırlıkları ihmal edilir veya düğümlere dağıtılır. Sonuç: her çubuk bir iki kuvvet elemanıdır ve yalnızca eksenel kuvvet (çekme ya da basınç) taşır. Puanlama: her varsayım 1, sonuç 2.
> Gerçek bağlantılar guse levhalarıyla yapılsa da çubuk eksenleri bir noktada kesiştikçe bu model iyi sonuç verir.

? klasik
ABC üçgen kafesi A(0, 0) sabit mafsal ve B(6, 0) kayıcı mesnetle taşınmaktadır; tepe düğümü C(3, 4) m'dir. C'ye 12 kN düşey aşağı yük etkiyor. Çubuk kuvvetlerini bulunuz.
= Simetriden A_y = B_y = 6 kN. A düğümü: AC doğrultusu (0,6; 0,8). ΣF_y: 6 + 0,8F_AC = 0 ⇒ **F_AC = −7,5 kN (C)**. ΣF_x: F_AB + 0,6·(−7,5) = 0 ⇒ **F_AB = 4,5 kN (T)**. Simetriden **F_BC = −7,5 kN (C)**. Puanlama: tepkiler 1, AC 2, AB 1, BC 1. {{neden: A düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AC kuvvetini çek; eksi işaret basıncı gösterir ¦ A düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_AB kuvvetini çek; artı işaret çekmeyi gösterir ¦ }}
> C düğümü sağlama: 2·7,5·0,8 = 12 kN ✓.

? klasik
Bir duvar konsolu kafesi A(0, 0) ve D(0, 3) m noktalarında duvara sabit mafsallıdır. Serbest düğümler B(4, 0) ve C(4, 3) m'dir; çubuklar AB, DC, BC ve AC'dir. B'ye 6 kN düşey aşağı yük etkiyor. Çubuk kuvvetlerini bulunuz.
= B düğümü (AB yatay, BC düşey): ΣF_x ⇒ **F_AB = 0**; ΣF_y ⇒ **F_BC = 6 kN (T)**. C düğümü: AC doğrultusu C'den A'ya (−0,8; −0,6). ΣF_y: −6 − 0,6F_AC = 0 ⇒ **F_AC = −10 kN (C)**. ΣF_x: −F_DC − 0,8·(−10) = 0 ⇒ **F_DC = 8 kN (T)**. Puanlama: B düğümü 2, C düğümü 3. {{neden: B düğümünde yatay kuvvet dengesini kur ¦ Yatay dengeyi çözüp düşey dengeye geç ¦ Düşey yükü BC çubuğu çekmeyle dengeler ¦ C düğümünde düşey kuvvet bileşenlerini topla ¦ Düşey dengeden F_AC'yi çek; eksi basınçtır ¦ C düğümünde yatay kuvvet bileşenlerini topla ¦ Yatay dengeden F_DC'yi yalnız bırak}}
> AB'nin sıfır çıkması bu yükleme için geçerlidir; yatay yük gelirse AB kuvvet taşır.

? klasik
Düzlem kafeslerde statikçe belirlilik için m + r = 2j koşulunu açıklayınız; m + r > 2j ve m + r < 2j durumları ne anlama gelir?
= Her düğümde iki denge denklemi yazıldığından toplam 2j denklem vardır; bilinmeyenler m çubuk kuvveti ve r mesnet tepkisidir. m + r = 2j: bilinmeyen sayısı denklem sayısına eşit, statikçe belirli (geometri uygunsa). m + r > 2j: fazla bilinmeyen; statikçe belirsiz (ek şekil değiştirme denklemleri gerekir). m + r < 2j: yetersiz bağ; kafes kararsızdır (mekanizma). Puanlama: koşulun kaynağı 2, her durum 1.
> Koşul gereklidir ama yeterli değildir; çubukların dizilişi de uygun olmalıdır.

? klasik
Sıfır kuvvet elemanlarını belirlemek için kullanılan iki kuralı yazınız ve her birini bir düğüm örneğiyle açıklayınız.
= Kural 1: Yüksüz bir düğümde yalnızca iki çubuk birleşiyor ve bunlar aynı doğru üzerinde değilse ikisi de sıfırdır (örneğin bir kafes köşesinde, mesnet ya da yük olmayan L biçimli düğüm). Kural 2: Yüksüz bir düğümde üç çubuk birleşiyor ve ikisi aynı doğru üzerindeyse üçüncüsü sıfırdır (örneğin alt başlık üzerinde yüksüz bir düğümde birleşen dikme). Puanlama: her kural 2, örnekler 1.
> Kurallar, düğümdeki kuvvet dengesinin doğrudan sonucudur.

? klasik
Düğüm noktası yöntemi ile kesim yöntemini karşılaştırınız. Hangi durumda hangisi tercih edilir?
= Düğüm yöntemi: her düğüm bir parçacık gibi çözülür; tüm çubuk kuvvetleri istendiğinde uygundur, ancak ortadaki bir çubuğa ulaşmak için birçok düğümü çözmek gerekir ve hata birikebilir. Kesim yöntemi: kafes en fazla üç bilinmeyenli çubuktan kesilir ve parça rijit cisim olarak dengeye getirilir; yalnızca birkaç çubuğun kuvveti istendiğinde (özellikle açıklık ortasındaki çubuklar) çok hızlıdır. İki yöntem birlikte de kullanılabilir. Puanlama: düğüm 2, kesim 2, tercih 1.
> Kesim yönteminde moment noktası iki bilinmeyenin kesiştiği yerde seçilir.

## orta

? coktan
Alt başlık düğümleri A(0, 0), B(3, 0), C(6, 0), D(9, 0), üst düğümleri E(3, 3) ve F(6, 3) m olan bir kafeste çubuklar AB, BC, CD, AE, EF, FD, BE, CF ve EC'dir. A mafsal, D kayıcıdır. B ve C düğümlerine 12'şer kN düşey yük etkiyor. AE çubuğunun kuvveti nedir?
- 12,00 kN (T)
- 16,97 kN (T)
* 16,97 kN (C)
- 12,00 kN (C)
- 8,49 kN (C)
> A_y = 12 kN; A düğümünde 12 + 0,7071F_AE = 0 ⇒ F_AE = −16,97 kN. {{neden: Simetrik yüklemede toplam yükü mesnetlere eşit paylaştır ¦ A düğümünde düşey kuvvet dengesini yaz ¦ Denklemden F_AE'yi çek; eksi işaret basınçtır}}

? coktan
Alt başlık düğümleri A(0, 0), B(3, 0), C(6, 0), D(9, 0), üst düğümleri E(3, 3) ve F(6, 3) m olan bir kafeste çubuklar AB, BC, CD, AE, EF, FD, BE, CF ve EC'dir. A mafsal, D kayıcıdır. B ve C düğümlerine 12'şer kN düşey aşağı yük etkiyor. EC diyagonalinin kuvveti nedir?
- 4,24 kN (T)
- 16,97 kN (C)
* 0
- 12,00 kN (T)
- 8,49 kN (C)
> Simetrik yüklemede EC'yi kesen kesitte kesme kuvveti sıfırdır: A_y − 12 = 0 ⇒ F_EC = 0. {{neden:  ¦ Kesme kuvvetini yalnızca EC taşıdığından sıfırdır}}

? coktan
Alt başlığı A(0, 0), C(4, 0), E(8, 0), üst başlığı B(2, 3) ve D(6, 3) m olan bir Warren kafesinde çubuklar AC, CE, BD, AB, BC, CD ve DE'dir. A mafsal, E kayıcıdır. C'ye 20 kN düşey yük etkiyor. BD (üst başlık) çubuğunun kuvveti nedir?
- 6,67 kN (T)
* 13,33 kN (C)
- 10,00 kN (C)
- 20,00 kN (C)
- 12,02 kN (C)
> Kesit BD, BC, AC: C'ye göre moment: −10·4 − 3F_BD = 0 ⇒ F_BD = −13,33 kN. {{neden: BC ve AC'yi elemek için C'ye göre moment al ¦ Moment denkleminden F_BD'yi çek; eksi basınçtır}}

? coktan
Alt başlığı A(0, 0), C(4, 0), E(8, 0), üst başlığı B(2, 3) ve D(6, 3) m olan bir Warren kafesinde çubuklar AC, CE, BD, AB, BC, CD ve DE'dir. A mafsal, E kayıcıdır. C'ye 20 kN düşey aşağı yük etkiyor. AB çubuğunun kuvveti yaklaşık nedir?
- 10,00 kN (C)
- 12,02 kN (T)
* 12,02 kN (C)
- 6,67 kN (C)
- 18,03 kN (C)
> AB doğrultusu (2, 3)/√13; A düğümünde 10 + (3/√13)F_AB = 0 ⇒ F_AB = −12,02 kN. {{neden: A düğümünde düşey kuvvet dengesini yaz ¦ Denklemden F_AB'yi çek; eksi işaret basınçtır}}

? coktan
ABC üçgen kafesi A(0, 0) mafsal, B(6, 0) kayıcı mesnetlidir; C(3, 4) m'deki düğüme +x yönünde 8 kN ve aşağı 12 kN yük etkiyor. B'deki düşey tepki kaç kN'dur?
- 6,00
- 8,00
* 11,33
- 12,00
- 0,67
> ΣM_A: 6B_y − 12·3 − 8·4 = 0 ⇒ B_y = 68/6 = 11,33 kN. {{neden: A tepkilerini elemek için A'ya göre moment al ¦ Moment denkleminden B_y'yi yalnız bırak}}

? coktan
Dört gözlü bir Pratt kafesinin üst başlık düğümü G'de FG ve GH çubukları aynı doğru üzerindedir, CG dikmesi de G'ye bağlıdır ve G'ye yük yoktur. CG'nin kuvveti nedir?
- Alt başlık kuvvetine eşittir.
- Mesnet tepkisine eşittir.
* Sıfırdır.
- FG kuvvetine eşittir.
- Belirlenemez.
> İkinci sıfır kuvvet kuralı: üç çubuktan ikisi doğrusal, düğüm yüksüz ⇒ üçüncüsü sıfır.

? dy
Basit mesnetli ve aşağı yüklü bir köprü kafesinde üst başlık çubukları genellikle basınçta, alt başlık çubukları çekmededir.
= doğru
> Kafes bir kiriş gibi eğilir; üst lif basınç, alt lif çekme taşır.

? dy
Kesim yönteminde kesilen üç çubuk aynı noktada kesişiyorsa, bu üç çubuğun kuvveti yine de üç denge denklemiyle bulunabilir.
= yanlış
> Ortak noktaya göre moment denklemi bilinmeyen içermez; üç bağımsız denklem elde edilemez.

? klasik
A(0, 0), B(3, 0), C(6, 0), D(9, 0), E(3, 3), F(6, 3) m düğümlü ve AB, BC, CD, AE, EF, FD, BE, CF, EC çubuklu kafes A'da mafsal, D'de kayıcı mesnetlidir. B ve C'ye 12'şer kN düşey aşağı yük etkiyor. Düğüm yöntemiyle AB, AE, BE ve EF çubuk kuvvetlerini bulunuz.
= Tepkiler: A_y = D_y = 12 kN. A düğümü: 12 + 0,7071F_AE = 0 ⇒ **F_AE = −16,97 kN (C)**; F_AB = 0,7071·16,97 = **12 kN (T)**. B düğümü: ΣF_y: F_BE − 12 = 0 ⇒ **F_BE = 12 kN (T)**. E düğümü: ΣF_y: 0,7071·16,97 − 12 − 0,7071F_EC = 0 ⇒ F_EC = 0; ΣF_x: F_EF + 12 = 0 ⇒ **F_EF = −12 kN (C)**. Puanlama: tepkiler 1, her çubuk 1,5. {{neden: Simetrik yüklemede toplam yükü mesnetlere eşit böl ¦ A düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AE'yi yalnız bırak ¦ A düğümünde yatay kuvvet dengesinden F_AB'yi çek ¦ B düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_BE'yi yalnız bırak ¦ E düğümünde düşey kuvvet bileşenlerini topla ¦ Düşey dengeden F_EC sıfır çıkar ¦ E düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_EF'yi yalnız bırak}}
> Bu yüklemede BE, B'deki yükü üst düğüme taşır; sıfır kuvvet elemanı değildir.

? klasik
Alt başlık düğümleri A(0, 0), B(3, 0), C(6, 0), D(9, 0), üst düğümleri E(3, 3) ve F(6, 3) m olan bir kafeste çubuklar AB, BC, CD, AE, EF, FD, BE, CF ve EC'dir. A mafsal, D kayıcıdır. F düğümüne +x yönünde 6 kN yatay, B düğümüne 18 kN düşey aşağı yük etkiyor. Mesnet tepkilerini ve EF, EC, BC çubuk kuvvetlerini kesim yöntemiyle bulunuz.
= F'deki yatay kuvvetin A'ya göre momenti −y·F_x = −3·6 = −18 kN·m. ΣM_A: 9D_y − 18·3 − 18 = 0 ⇒ **D_y = 8 kN**; **A_y = 10 kN**; **A_x = −6 kN** (sola). Kesit EF, EC, BC; sol parça (A, B, E). C'ye göre moment (A_x'in kolu sıfırdır, çünkü A ile C aynı yatay doğrudadır): −10·6 + 18·3 − 3F_EF = 0 ⇒ **F_EF = −2 kN (C)**. E'ye göre moment: A_y'nin katkısı −10·3 = −30, A_x'in katkısı −(0 − 3)·(−6) = −18, F_BC'nin katkısı +3F_BC: −30 − 18 + 3F_BC = 0 ⇒ **F_BC = 16 kN (T)**. ΣF_y: 10 − 18 − 0,7071F_EC = 0 ⇒ **F_EC = −11,31 kN (C)**. Puanlama: tepkiler 2, her çubuk 2, işaretler 1. {{neden:  ¦ A tepkilerini elemek için A'ya göre moment al ¦ Moment denkleminden D_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden A_y'yi çek ¦ Yatay kuvvet dengesinden A_x'i çek ¦ Sol parçada C'ye göre momentten F_EF'yi çek ¦ Sol parçada E'ye göre momentten F_BC'yi çek ¦ Sol parçada düşey kuvvet dengesini yaz ¦ Düşey dengeden F_EC'yi yalnız bırak}}
> Kesme kuvveti işaret değiştirdiği için diyagonal bu yüklemede basınca geçer.

? klasik
A(0, 0) mafsal ve B(6, 0) kayıcı mesnetli ABC üçgen kafesinin C(3, 4) m düğümüne +x yönünde 8 kN ve aşağı 12 kN yük etkiyor. Tepkileri ve çubuk kuvvetlerini bulunuz.
= ΣM_A: 6B_y − 36 − 32 = 0 ⇒ **B_y = 11,33 kN**; **A_y = 0,667 kN**; **A_x = −8 kN**. A düğümü: 0,667 + 0,8F_AC = 0 ⇒ **F_AC = −0,833 kN (C)**; −8 + F_AB + 0,6·(−0,833) = 0 ⇒ **F_AB = 8,5 kN (T)**. B düğümü: BC doğrultusu B'den C'ye (−0,6; 0,8): 11,33 + 0,8F_BC = 0 ⇒ **F_BC = −14,17 kN (C)**. Puanlama: tepkiler 2, çubuklar 3, sağlama 1. {{neden: A tepkilerini elemek için A'ya göre moment al ¦ Moment denkleminden B_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden A_y'yi çek ¦ Yatay kuvvet dengesinden A_x'i çek ¦ A düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AC'yi yalnız bırak ¦ A düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_AB'yi yalnız bırak ¦ B düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_BC'yi yalnız bırak}}
> Sağlama (B düğümü, x): −8,5 − 0,6·(−14,17) = 0 ✓.

? klasik
Alt başlığı A(0, 0), C(4, 0), E(8, 0), üst başlığı B(2, 3) ve D(6, 3) m olan Warren kafesi A'da mafsal, E'de kayıcı mesnetlidir. C'ye 20 kN düşey yük etkiyor. Bütün çubuk kuvvetlerini bulunuz.
= A_y = E_y = 10 kN. A düğümü: AB doğrultusu (2, 3)/3,606: 10 + 0,8321F_AB = 0 ⇒ **F_AB = −12,02 kN (C)**; F_AC = 0,5547·12,02 = **6,67 kN (T)**. B düğümü: BC doğrultusu (2, −3)/3,606; ΣF_y: 0,8321·12,02 − 0,8321F_BC = 0 ⇒ **F_BC = 12,02 kN (T)**; ΣF_x: F_BD + 0,5547·12,02 + 0,5547·12,02 = 0 ⇒ **F_BD = −13,33 kN (C)**. Simetriden **F_CD = 12,02 kN (T)**, **F_DE = −12,02 kN (C)**, **F_CE = 6,67 kN (T)**. Puanlama: tepkiler 1, A düğümü 2, B düğümü 2, simetri 1. {{neden: Simetrik yüklemede toplam yükü mesnetlere eşit böl ¦ A düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AB'yi yalnız bırak ¦ A düğümünde yatay dengeden F_AC'yi çek ¦ B düğümü için BC birim vektörünü çıkar ¦ B düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_BC'yi yalnız bırak ¦ B düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_BD'yi yalnız bırak ¦ }}
> Sağlama (C düğümü, y): 2·0,8321·12,02 = 20 kN ✓.

? klasik
Alt başlığı A(0, 0), C(4, 0), E(8, 0), üst başlığı B(2, 3) ve D(6, 3) m olan bir Warren kafesinde çubuklar AC, CE, BD, AB, BC, CD ve DE'dir. A mafsal, E kayıcıdır. B ve D düğümlerine 10'ar kN düşey aşağı yük etkiyor (C'de yük yok). BC, CD ve BD çubuklarının kuvvetlerini bulunuz. Sonucu yorumlayınız.
= A_y = E_y = 10 kN. A düğümü: F_AB = −12,02 kN, F_AC = 6,67 kN. C düğümü yüksüzdür; simetriden F_BC = F_CD ve ΣF_y: 0,8321(F_BC + F_CD) = 0 ⇒ **F_BC = F_CD = 0** (aynı sonuç, BC'den geçen kesitte kesme kuvvetinin A_y − 10 = 0 olmasından da çıkar). B düğümü ΣF_x: F_BD + 0,5547·12,02 = 0 ⇒ **F_BD = −6,67 kN (C)**. Yorum: yükler doğrudan uç eğik çubuklar ve üst başlıkla mesnetlere aktarılır; orta diyagonaller bu yüklemede çalışmaz. Puanlama: BC, CD 3, BD 2, yorum 2. {{neden: Simetrik yüklemede toplam yükü mesnetlere eşit böl ¦ A düğümü dengesinden F_AB ve F_AC'yi çıkar ¦  ¦ B düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_BD'yi yalnız bırak}}
> Aynı kafeste farklı yüklemeler farklı çubukları sıfır kuvvet elemanı yapabilir.

? klasik
Alt başlığı A(0, 0), C(4, 0), E(8, 0), üst başlığı B(2, 3) ve D(6, 3) m olan bir Warren kafesinde çubuklar AC, CE, BD, AB, BC, CD ve DE'dir. A mafsal, E kayıcıdır. B düğümüne 12 kN, C düğümüne 6 kN düşey aşağı yük etkiyor. Tepkileri ve CD, DE çubuklarının kuvvetlerini bulunuz.
= ΣM_A: 8E_y = 12·2 + 6·4 = 48 ⇒ **E_y = 6 kN**; **A_y = 12 kN**. E düğümü: DE doğrultusu E'den D'ye (−2, 3)/3,606: 6 + 0,8321F_DE = 0 ⇒ **F_DE = −7,21 kN (C)**; F_CE = 0,5547·7,21 = 4 kN (T). D düğümü (yüksüz): D'den C'ye birim vektör (−2, −3)/3,606, D'den E'ye (2, −3)/3,606. ΣF_y: −0,8321F_CD − 0,8321F_DE = 0 ⇒ **F_CD = 7,21 kN (T)**. Puanlama: tepkiler 2, DE 2, CD 2, CE 1. {{neden: A tepkilerini elemek için A'ya göre moment al ¦ Moment denkleminden E_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden A_y'yi çek ¦ E düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_DE'yi yalnız bırak ¦ E düğümünde yatay dengeden F_CE'yi çek ¦ D düğümünde düşey dengeden F_CD'yi çek}}
> Az yüklü taraftan (E) başlamak daha az işlem gerektirir.

? klasik
Bir çatı makasının düğümleri A(0, 0), B(4, 0), C(8, 0), D(2, 2), E(4, 4), F(6, 2) m'dir. Çubuklar AB, BC, AD, DE, EF, FC, DB, BF ve BE'dir. A mafsal, C kayıcıdır; D, E ve F'ye 5'er kN düşey yük etkir. AD, DE ve DB çubuklarının kuvvetlerini bulunuz.
= A_y = C_y = 7,5 kN. A düğümü: **F_AD = −10,61 kN (C)**, F_AB = 7,5 kN (T). D düğümü: DE doğrultusu (1, 1)/√2, DB doğrultusu (1, −1)/√2, DA doğrultusu (−1, −1)/√2. AD basınçta olduğundan D'ye (7,5 i + 7,5 j) kN iter. ΣF_x: 0,7071(F_DE + F_DB) + 7,5 = 0 ⇒ F_DE + F_DB = −10,61; ΣF_y: 0,7071(F_DE − F_DB) + 7,5 − 5 = 0 ⇒ F_DE − F_DB = −3,54. Çözüm: **F_DE = −7,07 kN (C)**, **F_DB = −3,54 kN (C)**. Puanlama: tepkiler 1, AD 2, D düğümü denklemleri 2, sonuçlar 2. {{neden: Simetrik yüklemede toplam yükü mesnetlere eşit böl ¦ A düğümü dengesinden F_AD ve F_AB'yi çıkar ¦ D düğümünde yatay kuvvet dengesini yaz ¦ Yatay denge denklemini sadeleştir ¦ D düğümünde düşey kuvvet dengesini yaz ¦ Düşey denge denklemini sadeleştir ¦ İki denklemi taraf tarafa toplayıp çıkar}}
> AD'nin basıncı D'yi yukarı-sağa iter: x ve y bileşenleri 7,5 kN.

## zor

? coktan
Dört gözlü Pratt kafesinde (A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); F(4, 4), G(8, 4), H(12, 4) m; çubuklar AB, BC, CD, DE, AF, FG, GH, HE, BF, CG, DH, FC, HC) A mafsal, E kayıcıdır. B'ye 20 kN, D'ye 10 kN düşey yük etkiyor. FG çubuğunun kuvveti nedir?
- 20,0 kN (C)
- 17,5 kN (T)
* 15,0 kN (C)
- 12,5 kN (C)
- 25,0 kN (C)
> A_y = 17,5 kN. Kesit FG, FC, BC; C'ye göre: −17,5·8 + 20·4 − 4F_FG = 0 ⇒ F_FG = −15 kN. {{neden: E'ye göre momentten A_y tepkisini çıkar ¦ FC ve BC'yi elemek için C'ye göre moment al ¦ Moment denkleminden F_FG'yi yalnız bırak}}

? coktan
Dört gözlü Pratt kafesinde (A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); F(4, 4), G(8, 4), H(12, 4) m; çubuklar AB, BC, CD, DE, AF, FG, GH, HE, BF, CG, DH, FC, HC) A mafsal, E kayıcıdır. B'ye 20 kN, D'ye 10 kN düşey aşağı yük etkiyor. FC diyagonalinin kuvveti nedir?
- 3,54 kN (T)
- 7,07 kN (T)
* 3,54 kN (C)
- 0
- 2,50 kN (C)
> ΣF_y (sol parça): 17,5 − 20 − 0,7071F_FC = 0 ⇒ F_FC = −3,54 kN. {{neden: Sol kesit parçasında düşey kuvvet dengesini yaz ¦ Düşey dengeden F_FC'yi yalnız bırak}}

? coktan
Dört gözlü Pratt kafesinde (A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); F(4, 4), G(8, 4), H(12, 4) m; çubuklar AB, BC, CD, DE, AF, FG, GH, HE, BF, CG, DH, FC, HC) A mafsal, E kayıcıdır. B, C ve D'ye 10'ar kN düşey aşağı yük etkiyor. Alt başlıktaki BC çubuğunun kuvveti kaç kN'dur?
- 10 (T)
- 20 (T)
* 15 (T)
- 15 (C)
- 30 (T)
> F'ye göre moment: −15·4 + 4F_BC = 0 ⇒ F_BC = 15 kN. {{neden: Sol kesitte F'ye göre moment dengesini yaz ¦ Moment denkleminden F_BC'yi yalnız bırak}}

? coktan
Bir uzay kafesinde j = 8 düğüm ve r = 6 mesnet tepkisi vardır. Statikçe belirli olması için kaç çubuk gerekir?
- 10
- 13
* 18
- 24
- 16
> Uzayda m + r = 3j ⇒ m = 24 − 6 = 18. {{neden: Uzay kafeslerinde statik belirlilik koşulunu yaz ¦ Verilen j ve r değerlerini yerine koy}}

? dy
Pratt kafesinde, simetrik ve aşağı yönlü düğüm yüklerinde diyagonaller çekme taşıyacak biçimde düzenlenmiştir.
= doğru
> Diyagonaller açıklık ortasına doğru aşağı eğimlidir; bu düzen onları çekmede çalıştırır.

? dy
Bir kafesin bir çubuğu farklı yükleme durumlarında hem çekme hem basınç taşıyabilir.
= doğru
> Örneğin diyagonaller, kesme kuvvetinin işaretine göre çekme veya basınç taşır.

? klasik
Dört gözlü Pratt kafesinde (A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); F(4, 4), G(8, 4), H(12, 4) m; çubuklar AB, BC, CD, DE, AF, FG, GH, HE, BF, CG, DH, FC, HC) A mafsal, E kayıcıdır. B'ye 20 kN, D'ye 10 kN düşey aşağı yük etkiyor. GH, HC ve CD çubuklarının kuvvetlerini kesim yöntemiyle bulunuz.
= Tepkiler: ΣM_A: 16E_y = 20·4 + 10·12 = 200 ⇒ **E_y = 12,5 kN**; A_y = 17,5 kN. Kesit GH, HC, CD; sağ parça (D, E, H): C'ye göre moment (HC ve CD, C'de kesişir): 12,5·8 − 10·4 + 4F_GH = 0 ⇒ **F_GH = −15 kN (C)**. H'ye göre moment: 12,5·4 − 4F_CD = 0 ⇒ **F_CD = 12,5 kN (T)**. ΣF_y: HC kuvveti sağ parçaya H'den C'ye doğru, (−1, −1)/√2 yönünde etkir: 12,5 − 10 − 0,7071F_HC = 0 ⇒ **F_HC = 3,54 kN (T)**. Puanlama: tepkiler 2, GH 2, CD 2, HC 1. {{neden: A tepkilerini elemek için A'ya göre moment al ¦ Moment denkleminden E_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden A_y'yi çek ¦ Sağ parçada C'ye göre momentten F_GH'yi çek ¦ GH ve HC'yi elemek için H'ye göre moment al ¦ Moment denkleminden F_CD'yi yalnız bırak ¦ Sağ parçada düşey dengeden F_HC'yi çek}}
> Sağ parçada çubuk kuvvetleri yine parçadan dışarı doğru (çekme) çizilmelidir.

? klasik
Dört gözlü Pratt kafesinde (A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); F(4, 4), G(8, 4), H(12, 4) m; çubuklar AB, BC, CD, DE, AF, FG, GH, HE, BF, CG, DH, FC, HC) A mafsal, E kayıcıdır. B, C ve D düğümlerine 10'ar kN düşey aşağı yük etkiyor. Sıfır kuvvet elemanını belirleyiniz ve AF, FG, FC ile BF çubuklarının kuvvetlerini bulunuz.
= G düğümü yüksüz ve FG ile GH doğrusal ⇒ **F_CG = 0**. A_y = 15 kN. A düğümü: AF (1, 1)/√2: 15 + 0,7071F_AF = 0 ⇒ **F_AF = −21,21 kN (C)**; F_AB = 15 kN (T). B düğümü: ΣF_y: F_BF − 10 = 0 ⇒ **F_BF = 10 kN (T)**. Kesit FG, FC, BC: C'ye göre: −15·8 + 10·4 − 4F_FG = 0 ⇒ **F_FG = −20 kN (C)**; ΣF_y: 15 − 10 − 0,7071F_FC = 0 ⇒ **F_FC = 7,07 kN (T)**. Puanlama: sıfır eleman 1, her çubuk 1,5. {{neden: Üç çubuklu yüksüz düğüm kuralını uygula ¦ Doğrusal olmayan üçüncü çubuk sıfır kuvvetlidir ¦ Simetrik yüklemede toplam yükü mesnetlere eşit böl ¦ A düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AF'yi yalnız bırak ¦ A düğümünde yatay dengeden F_AB'yi çek ¦ B düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_BF'yi yalnız bırak ¦ FC ve BC'yi elemek için C'ye göre moment al ¦ Moment denkleminden F_FG'yi yalnız bırak ¦ Sol kesit parçasında düşey kuvvet dengesini yaz ¦ Düşey dengeden F_FC'yi yalnız bırak}}
> Not: bu kafes not-08'deki örnekle aynı geometridedir; burada düğüm ve kesim yöntemleri birlikte kullanılmıştır.

? klasik
Kesim yönteminde moment noktasının kafesin dışında seçilmesi gereken bir durumu örnekleyiniz. Üst başlığı eğik (örneğin bir çatı makası) olan bir kafeste, alt başlık çubuğu, üst başlık çubuğu ve bir diyagonal kesildiğinde diyagonalin kuvveti nasıl doğrudan bulunur?
= Diyagonali tek bilinmeyen bırakmak için, kesilen diğer iki çubuğun (alt başlık ve eğik üst başlık) **etki doğrularının kesişim noktasına** göre moment alınır. Üst başlık eğik olduğundan bu iki doğru, genellikle kafesin dışında, mesnedin ötesinde bir noktada kesişir. Bu noktaya göre yazılan moment denkleminde yalnızca diyagonal kuvveti ve dış yükler (tepkiler, düğüm yükleri) yer alır; diyagonalin kuvveti, bu noktaya olan dik uzaklığı (veya Varignon ile bileşenlerinin kolları) kullanılarak bulunur. Puanlama: ilke 3, eğik başlık açıklaması 2, kol hesabı yöntemi 2.
> Başlıklar paralel olsaydı kesişim olmazdı; o durumda diyagonal düşey kuvvet denkleminden bulunur.

? klasik
Bir kafeste A(0, 0) mafsal ve D(9, 0) kayıcı mesnettir. Alt başlık A, B(3, 0), C(6, 0), D; üst düğümler E(3, 3), F(6, 3) m; çubuklar AB, BC, CD, AE, EF, FD, BE, CF, EC'dir. E'ye 10 kN, C'ye 20 kN yük etkiyorken F düğümünün dengesini yazarak CF ve FD kuvvetlerini bulunuz (D_y = 16,67 kN, F_EF = −16,67 kN olarak verilmiştir).
= D düğümünden FD: 16,67 + 0,7071F_DF = 0 ⇒ **F_DF = −23,57 kN (C)**. F düğümü: F'den E'ye birim vektör (−1, 0), F'den D'ye (1, −1)/√2. ΣF_x: −F_EF + 0,7071F_FD = 16,67 − 16,67 = 0 ✓. ΣF_y: −0,7071F_FD − F_CF = 0 ⇒ F_CF = −0,7071·(−23,57) = **16,67 kN (T)**. Puanlama: FD 2, x sağlaması 2, CF 3. {{neden: D düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_DF'yi yalnız bırak ¦ F düğümünde düşey kuvvet dengesini yaz ¦ F_FD değerini yerine koyup F_CF'yi çek}}
> Bir düğümde fazladan kalan denklem sağlama olarak kullanılır.

? klasik
Uzay kafesinin temel birimini ve statikçe belirlilik koşulunu açıklayınız. Uzay kafesinde düğüm yönteminin nasıl uygulandığını anlatınız.
= Temel rijit birim dörtyüzlüdür (4 düğüm, 6 çubuk); her yeni düğüm üç çubukla eklenir. Her düğümde üç denklem (ΣF_x, ΣF_y, ΣF_z) yazıldığından statikçe belirlilik koşulu **m + r = 3j**'dir. Düğüm yönteminde her çubuk kuvveti F = F·u biçiminde (u: düğümden diğer uca birim vektör, çekme varsayımı) yazılır; en fazla üç bilinmeyenli düğümden başlanır ve her düğümde üç skaler denklem çözülür. Puanlama: temel birim 2, koşul 2, yöntem 3.
> Uzayda da sıfır kuvvet kuralları benzer biçimde uygulanabilir.

? klasik
Bir köprü kafesinin bir diyagonali, araç yükü açıklığın bir ucundan diğerine geçerken çekmeden basınca geçmektedir. Bunun nedenini kesim yöntemiyle açıklayınız.
= Diyagonalden geçen bir kesitte, paralel başlıklı kafeste diyagonal kuvvetinin düşey bileşeni, kesitin bir tarafındaki **kesme kuvvetine** (tepki ile o taraftaki yüklerin farkı) eşittir. Yük kesitin sağındayken sol parçada yalnızca sol tepki bulunur (kesme pozitif); yük kesitin soluna geçince sol parçada tepki ile yükün farkı işaret değiştirir. Kesme kuvvetinin işareti değiştiği için diyagonal kuvvetinin işareti de değişir: çekme basınca döner (veya tersi). Bu nedenle diyagonaller her iki kuvvete göre boyutlandırılır ya da çapraz çift diyagonal kullanılır. Puanlama: kesme ilişkisi 3, yük konumu etkisi 3, tasarım sonucu 1.
> Bu konu, ileride etki çizgileri adıyla yapı statiği derslerinde ayrıntılanır.

? klasik
Duvar konsolu kafesi A(0, 0) ve D(0, 3) m'de duvara sabit mafsallıdır; serbest düğümler B(4, 0) ve C(4, 3) m, çubuklar AB, DC, BC ve AC'dir. B'ye 6 kN düşey aşağı yük, C'ye ise (4 i − 3 j) kN kuvvet etkimektedir. Çubuk kuvvetlerini ve mesnet tepkilerini bulunuz.
= B düğümü: **F_AB = 0**, **F_BC = 6 kN (T)**. C düğümü: C'den A'ya birim vektör (−0,8; −0,6), C'den D'ye (−1, 0), C'den B'ye (0, −1). ΣF_y: −3 − 6 − 0,6F_AC = 0 ⇒ **F_AC = −15 kN (C)**. ΣF_x: 4 − 0,8·(−15) − F_DC = 0 ⇒ **F_DC = 16 kN (T)**. Tepkiler (tüm kafes): ΣM_A: −3D_x + 4·(−6) + [4·(−3) − 3·4] = 0 ⇒ −3D_x − 48 = 0 ⇒ **D_x = −16 kN** (sola; D düğümünden de D_x = −F_DC); ΣF_x: A_x + 4 − 16 = 0 ⇒ **A_x = 12 kN**; ΣF_y: **A_y = 9 kN**. Puanlama: B düğümü 1, C düğümü 3, tepkiler 3. {{neden: C düğümünde düşey kuvvet dengesini yaz ¦ Düşey dengeden F_AC'yi yalnız bırak ¦ C düğümünde yatay kuvvet dengesini yaz ¦ Yatay dengeden F_DC'yi yalnız bırak ¦ A tepkilerini elemek için A'ya göre moment al ¦ Sabit moment terimlerini topla ¦ Denklemden D_x'i yalnız bırak ¦ Tüm kafeste yatay kuvvet dengesini yaz ¦ Yatay dengeden A_x'i yalnız bırak ¦ Tüm kafeste düşey kuvvet dengesinden A_y'yi çek}}
> D düğümüne yalnızca yatay DC çubuğu bağlı olduğundan D_y = 0'dır ve D_x doğrudan F_DC'den bulunur.
