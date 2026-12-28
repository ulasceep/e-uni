# 7. Hafta: Rijit Cisim Dengesi (Uzayda)

## kolay

? coktan
Uzayda tek bir rijit cisim için kaç bağımsız skaler denge denklemi yazılabilir?
- 3
- 4
* 6
- 9
- 12
> Üç kuvvet ve üç moment denklemi.

? coktan
Bilyalı (küresel) mafsal kaç bilinmeyen tepki oluşturur?
- 1
- 2
* 3
- 5
- 6
> Üç yönde ötelemeyi engeller, dönmeye izin verir: F_x, F_y, F_z.

? coktan
Uzayda ankastre bir mesnedin tepki sayısı kaçtır?
- 3
- 4
- 5
* 6
- 2
> Üç kuvvet ve üç moment bileşeni.

? coktan
Bütün kuvvetleri z eksenine paralel olan uzay sisteminde dengeyi belirleyen bağımsız denklemler hangileridir?
- ΣF_x, ΣF_y, ΣM_z
* ΣF_z, ΣM_x, ΣM_y
- ΣF_x, ΣF_y, ΣF_z
- ΣM_x, ΣM_y, ΣM_z
- Yalnızca ΣF_z
> z'ye paralel kuvvetler x ve y yönünde kuvvet, z ekseni etrafında moment oluşturmaz.

? coktan
Bir mil iki düzgün hizalanmış radyal yatakla taşınıyorsa yatak tepkileri genellikle nasıl modellenir?
- Her yatakta üç kuvvet ve üç moment
- Her yatakta yalnızca moment
* Her yatakta mile dik iki kuvvet; yatak momentleri ihmal edilir
- Her yatakta yalnızca eksenel kuvvet
- Bir yatakta altı bilinmeyen, diğerinde sıfır
> Dönmeyi yatakların kuvvet tepkileri birlikte engellediğinden momentler ihmal edilir.

? coktan
Bir kuvvetin etki doğrusu bir ekseni kesiyorsa, bu kuvvet o eksene göre moment denkleminde nasıl yer alır?
- En büyük katsayıyla yer alır.
* Yer almaz; momenti sıfırdır.
- Yalnızca bileşenlerinden biri yer alır.
- İki katı olarak yer alır.
- İşareti ters olarak yer alır.
> Ekseni kesen kuvvetin o eksene göre moment kolu sıfırdır.

? dy
Uzayda bir kablonun mesnet tepkisi tek bilinmeyenlidir.
= doğru
> Kablo yalnızca kendi doğrultusunda çekme kuvveti verir.

? dy
Uzayda moment denklemleri yalnızca koordinat eksenlerine göre yazılabilir.
= yanlış
> Moment herhangi bir eksene göre (karma üçlü çarpımla) yazılabilir; bu çoğu zaman çözümü kolaylaştırır.

? dy
Üç düşey kabloyla asılmış yatay bir levha statikçe belirlidir (kabloların bağlantı noktaları aynı doğru üzerinde değilse).
= doğru
> Paralel sistemde üç denklem ve üç bilinmeyen vardır.

? klasik
Uzayda bilyalı mafsal, radyal yatak, baskı (eksenel) yatağı ve ankastre mesnedin tepkilerini yazınız.
= Bilyalı mafsal: F_x, F_y, F_z (3). Radyal yatak: mile dik iki kuvvet (2). Baskı yatağı: iki radyal + bir eksenel kuvvet (3). Ankastre: F_x, F_y, F_z, M_x, M_y, M_z (6). Tek başına kullanılan yatak ve menteşelerde ek olarak mile dik moment tepkileri bulunur; birden çok hizalı yatak varsa bunlar ihmal edilir. Puanlama: her mesnet 1, açıklama 1.
> Kural: engellenen her öteleme için kuvvet, engellenen her dönme için moment.

? klasik
Her kenarı 2 m olan kare, yatay bir levha A(0, 0), B(2, 0) ve C(0, 2) m noktalarında üç düşey ayak üzerindedir. Levhanın ağırlığı ihmal edilerek (1, 1) m noktasına 1200 N yük konmuştur. Ayak tepkilerini bulunuz.
= ΣM_x: 2N_C − 1200·1 = 0 ⇒ **N_C = 600 N**. ΣM_y: −2N_B + 1200·1 = 0 ⇒ **N_B = 600 N**. ΣF_z: **N_A = 0**. Puanlama: her tepki 2 (eksen seçimi dahil). {{neden: AB kenarı olan x eksenine göre moment dengesi yaz ¦ Moment denkleminden N_C ayak tepkisini çek ¦ AC kenarı olan y eksenine göre moment dengesi yaz ¦ Moment denkleminden N_B ayak tepkisini çek ¦ Düşey kuvvet dengesinden N_A tepkisini çek}}
> Yük, B ve C'yi birleştiren doğru üzerindedir; bu nedenle A yük almaz.

? klasik
Paralel kuvvet sistemlerinde neden yalnızca üç denge denklemi kullanılır? Kuvvetlerin z eksenine paralel olduğu durum için açıklayınız.
= z'ye paralel kuvvetlerin x ve y bileşenleri sıfır olduğundan ΣF_x = 0 ve ΣF_y = 0 kendiliğinden sağlanır. (x, y) noktasındaki F_z kuvvetinin momenti (yF_z, −xF_z, 0)'dır; z bileşeni olmadığından ΣM_z = 0 da kendiliğinden sağlanır. Geriye ΣF_z = 0, ΣM_x = 0, ΣM_y = 0 kalır. Puanlama: kendiliğinden sağlanan denklemler 3, kalanlar 2. {{neden: -}}
> Bu nedenle üç noktadan taşınan levhalar statikçe belirlidir.

? klasik
Zemine ankastre bir direkten çıkan yatay bir kolun (1,5; 0; 0) m noktasına 500 N düşey aşağı yük, direğin (0, 0, 2) m noktasına +x yönünde 300 N yatay kuvvet etkimektedir. Ankastre mesnetteki kuvvet ve moment tepkilerini bulunuz.
= R_A = −ΣF = **(−300 i + 500 k) N**. Momentler: (0, 0, 2) × (300, 0, 0) = (0, 600, 0); (1,5; 0; 0) × (0, 0, −500) = (0, 750, 0). M_A = −(0, 1350, 0) = **−1350 j N·m**. Puanlama: kuvvet tepkisi 2, moment hesabı 2, sonuç 1. {{neden: Kuvvet dengesinden dış kuvvetlerin toplamının tersini al ¦ Her dış kuvvetin ankastre noktasına momentini vektörel çarpımla kur ¦ Moment dengesinden dış momentler toplamının tersini al}}
> Her iki yük de direği y ekseni etrafında aynı yönde eğmeye çalışır.

? klasik
Uzayda bir kapak iki menteşeyle taşınıyor ve bir kabloyla tutuluyorsa kablo kuvvetini bulmak için hangi denklem önce yazılmalıdır? Nedenini açıklayınız.
= Önce **menteşe eksenine göre moment** denklemi yazılmalıdır. Menteşe tepkilerinin hepsi bu ekseni kestiği için denklemde görünmez; geriye yalnızca kablo kuvveti ve bilinen yükler (ağırlık) kalır. Böylece kablo kuvveti tek bilinmeyenli bir denklemden bulunur; menteşe tepkileri daha sonra kalan denklemlerle hesaplanır. Puanlama: doğru denklem 2, gerekçe 3.
> Eksene göre moment M_a = u_a·(r × F) ile hesaplanır.

? klasik
Bir dişli milinde, yarıçapı 0,2 m olan bir dişliye teğetsel 600 N kuvvet etkimektedir. Aynı mil üzerindeki yarıçapı 0,3 m kasnağın kayış kolları T₁ ve T₂ ile milin dönmesini dengelemektedir. T₁ − T₂ farkını bulunuz.
= Mil ekseni etrafında moment dengesi: 600·0,2 = (T₁ − T₂)·0,3 ⇒ **T₁ − T₂ = 400 N**. Puanlama: eksen momenti 3, sonuç 2. {{neden: Dişli torkunu net kayış kuvvetinin torkuna eşitle ¦ Denklemden gerilme farkını çek}}
> Yatak tepkileri mil eksenini kestiği için bu denklemde yer almaz.

## orta

? coktan
Yatay bir levha A(0, 0), B(3, 0) ve C(0, 2) m noktalarındaki üç düşey kabloyla asılıdır. (1; 0,5) m noktasına 900 N yük asılmıştır (levha ağırlığı ihmal). C kablosundaki kuvvet kaç N'dur?
- 300
- 375
* 225
- 450
- 150
> ΣM_x: 2T_C = 900·0,5 ⇒ T_C = 225 N (T_B = 300 N, T_A = 375 N). {{neden: A ve B kablolarını eleyerek x eksenine moment dengesi yaz ¦ Moment denkleminden T_C kablo kuvvetini çek}}

? coktan
Orijinde ankastre bir konsol yapıya (2, 0, 0) m'de −400 k N ve (2, 1, 0) m'de −300 j N kuvvetleri etkiyor. Ankastre moment tepkisi hangisidir?
- (0, 800, −600) N·m
* (0, −800, 600) N·m
- (300, −800, 600) N·m
- (−800, 0, 600) N·m
- (0, −800, −600) N·m
> Σr × F = (0, 800, 0) + (0, 0, −600); M_A = −(0, 800, −600) = (0, −800, 600) N·m. {{neden: İki dış kuvvetin orijine göre momentlerini vektörel çarpımla topla ¦ Moment dengesinden dış moment toplamının işaretini ters çevir}}

? coktan
Bilyalı mafsalla A'ya bağlı bir bom ve iki kabloyla tutulan uç: bilinmeyen sayısı 5 olmasına rağmen sistem çözülebilir. Bunun nedeni nedir?
- Kablolar eşit kuvvet taşır.
- Mafsal moment taşır.
* Bütün kuvvetler bom eksenini kestiğinden bom eksenine göre moment denklemi kendiliğinden sağlanır.
- Bomun ağırlığı ihmal edilmiştir.
- Kablolar paraleldir.
> Altı denklemden biri özdeş olarak sağlandığı için beş bilinmeyen beş bağımsız denklemle bulunur.

? coktan
Bir mil, ekseni boyunca dengededir. Dişliye etkiyen teğetsel kuvvet 450 N, dişli yarıçapı 0,1 m'dir. Kasnağın yarıçapı 0,15 m ve gergin kolundaki kuvvet 500 N ise gevşek koldaki kuvvet kaç N'dur?
- 100
- 300
* 200
- 50
- 250
> 450·0,1 = (500 − T₂)·0,15 ⇒ T₂ = 200 N. {{neden: Mil ekseni etrafında dişli torkunu kasnak torkuna eşitle ¦ Moment denkleminden gevşek kol kuvvetini çek}}

? coktan
Uzayda bir menteşe tek başına kullanıldığında kaç bilinmeyen tepki oluşturur?
- 2
- 3
* 5
- 6
- 4
> Üç kuvvet ve menteşe eksenine dik iki moment.

? coktan
Düşey bir direğin (0, 0, 4) m noktasından (0, −3, 0) m noktasına giden kablodaki kuvvet 1000 N'dur. Kablo kuvvetinin direk tabanına göre momenti nedir?
- (0, 2400, 0) N·m
- (−2400, 0, 0) N·m
* (2400, 0, 0) N·m
- (0, 0, 2400) N·m
- (3000, 0, 0) N·m
> T = (0, −600, −800) N; (0, 0, 4) × T = (0·(−800) − 4·(−600), 0, 0) = (2400, 0, 0) N·m. {{neden: Kablo doğrultu birim vektörünü kuvvet büyüklüğüyle çarp ¦ Bağlantı noktası konum vektörüyle T kuvvetini vektörel çarp}}

? dy
Uzayda bütün tepki doğruları aynı bir ekseni kesiyorsa, bu eksen etrafında moment oluşturan bir yük karşılanamaz.
= doğru
> Bu, uzayda uygun olmayan (kısmen bağlı) mesnetlenme örneğidir.

? dy
Dört ayaklı bir masa, ayak tepkileri bakımından statikçe belirlidir.
= yanlış
> Dört bilinmeyen düşey tepki için yalnızca üç bağımsız denklem (ΣF_z, ΣM_x, ΣM_y) vardır; sistem hiperstatiktir.

? klasik
3 m × 2 m boyutlarında yatay bir levha A(0, 0), B(3, 0) ve C(1,5; 2) m noktalarındaki üç düşey kabloyla asılıdır. Levhanın ağırlığı 600 N olup merkezinden (1,5; 1) etkir; (2; 0,5) m noktasına 1500 N'luk bir yük konmuştur. Kablo kuvvetlerini bulunuz.
= ΣM_x (AB üzerinden): 2T_C − 1500·0,5 − 600·1 = 0 ⇒ **T_C = 675 N**. ΣM_y: −3T_B − 1,5T_C + 1500·2 + 600·1,5 = 0 ⇒ 3T_B = 3000 + 900 − 1012,5 ⇒ **T_B = 962,5 N**. ΣF_z: **T_A = 2100 − 675 − 962,5 = 462,5 N**. Puanlama: her kablo 2, sağlama 1. {{neden: AB eksenine göre moment alarak T_A ve T_B bilinmeyenlerini ele ¦ Moment denkleminden T_C kuvvetini çek ¦ y eksenine göre moment dengesini yaz ¦ Bulunan T_C değerini yerine koyup terimleri düzenle ¦ T_B kablo kuvvetini çek ¦ Düşey kuvvet dengesinden T_A kuvvetini çek}}
> C'nin x koordinatı da y eksenine göre momentte yer alır.

? klasik
Zemine ankastre 6 m yüksekliğinde düşey bir direğin tepesine F = 500 i N etkiyor. Direğin 4 m yüksekliğindeki noktasından zemindeki (0, −3, 0) m noktasına gerilen kablo 1000 N kuvvet taşıyor. Ankastre mesnetteki tepkileri bulunuz.
= Kablo kuvveti T = 1000·(0, −3, −4)/5 = (0, −600, −800) N. R_A = −(F + T) = **(−500 i + 600 j + 800 k) N**. Momentler: (0, 0, 6) × (500, 0, 0) = (0, 3000, 0); (0, 0, 4) × (0, −600, −800) = (2400, 0, 0). **M_A = (−2400 i − 3000 j) N·m**. Puanlama: T 1, R_A 2, momentler 3, sonuç 1. {{neden: Kabloyu birim vektörle bileşenlere ayırıp kuvvet dengesinden R_A al ¦ Tepe kuvvetinin tabana göre momentini vektörel çarpımla kur ¦ Kablo kuvvetinin tabana göre momentini vektörel çarpımla kur ¦ Moment dengesinden dış momentler toplamının tersini al}}
> Kablonun düşey bileşeni direği eksenel olarak sıkıştırır; mesnette yukarı tepki oluşur.

? klasik
A(0, 0, 0)'da bilyalı mafsallı bir bom y ekseni boyunca B(0, 5, 0)'a uzanır. B ucu iki kabloyla C(−2, 0, 4) ve D(3, 0, 4) m noktalarına bağlıdır. B'ye 3 kN yük asılıdır (bom ağırlığı ihmal). Kablo kuvvetlerini ve mafsal tepkisini bulunuz.
= u_BC = (−2, −5, 4)/√45, u_BD = (3, −5, 4)/√50. ΣM_A'nın z bileşeni (x yönlü kuvvetler): −2T_C/√45 + 3T_D/√50 = 0; x bileşeni: 5·(4T_C/√45 + 4T_D/√50) = 5·3 ⇒ çözüm **T_C = 3,02 kN**, **T_D = 2,12 kN**. ΣF: **A_x = 0, A_y = 3,75 kN, A_z = 0**. Puanlama: birim vektörler 2, momentler 3, tepkiler 2. {{neden: Kablo doğrultu vektörlerini boylarına bölerek birim vektörleri kur ¦ A noktasına göre z ekseni moment dengesini yaz ¦ A noktasına göre x ekseni moment dengesini yaz ¦ İki bilinmeyenli doğrusal denklem sistemini birlikte çöz ¦ Üç eksende kuvvet dengesinden mafsal tepkilerini çek}}
> Kabloların z bileşenleri yükü taşır; y bileşenleri bomu mafsala doğru bastırır.

? klasik
x ekseni boyunca uzanan bir mil A (x = 0, eksenel ve radyal) ve B (x = 1,2 m, yalnızca radyal) yataklarıyla taşınmaktadır. Mile x = 0,4 m'de 800 N düşey aşağı (−z) ve x = 0,9 m'de +y yönünde 500 N kuvvet etkimektedir. Yatak tepkilerini bulunuz.
= z yönünde: ΣM_y(A): −1,2B_z + 0,4·800 = 0 ⇒ **B_z = 266,7 N**; **A_z = 533,3 N**. y yönünde: ΣM_z(A): 1,2B_y + 0,9·500 = 0 ⇒ **B_y = −375 N**; ΣF_y: A_y − 375 + 500 = 0 ⇒ **A_y = −125 N**. **A_x = 0**. Puanlama: z düzlemi 3, y düzlemi 3, A_x 1. {{neden: A noktasına göre y ekseni moment dengesini yaz ¦ Moment denkleminden B_z tepkisini çek ¦ z kuvvet dengesinden A_z alıp z ekseni moment dengesi yaz ¦ Moment denkleminden B_y tepkisini çek ¦ y yönünde kuvvet dengesini yaz ¦ y kuvvet dengesinden A_y tepkisini çek ¦ Eksenel dış yük olmadığından A_x sıfırdır}}
> Mil problemleri iki ayrı düzlem problemi gibi çözülebilir.

? klasik
x ekseni boyunca uzanan bir vinç mili A (x = 0, baskı yatağı) ve B (x = 0,6 m, radyal yatak) ile taşınmaktadır. x = 0,2 m'deki tamburun yarıçapı 0,1 m'dir; tambura sarılı halattan (0,2; −0,1; 0) m noktasında 1000 N'luk yük düşey aşağı asılıdır. x = 0,8 m'deki kolun ucu (0,8; 0,25; 0) m'dedir ve bu uca düşey aşağı P kuvveti uygulanarak yük dengede tutulmaktadır. P'yi ve yatak tepkilerini bulunuz.
= Mil ekseni: M_x = yF_z: (−0,1)(−1000) + 0,25(−P) = 0 ⇒ **P = 400 N**. ΣM_y(A): −0,6B_z + 0,2·1000 + 0,8·400 = 0 ⇒ **B_z = 866,7 N**. ΣF_z: **A_z = 1400 − 866,7 = 533,3 N**. y ve x yönlerinde yük yoktur: A_x = A_y = B_y = 0. Puanlama: P 3, B_z 2, A_z 2. {{neden: x ekseni etrafında tambur ve kol momentlerini dengele ¦ Mil ekseni moment denkleminden P kuvvetini çek ¦ A noktasına göre y ekseni moment dengesini yaz ¦ Moment denkleminden B_z tepkisini çek ¦ z yönünde kuvvet dengesinden A_z tepkisini çek}}
> Kol ucu yataklardan dışarıda olduğu için B tepkisi kol kuvvetinden etkilenir.

? klasik
Bir kapı z ekseni boyunca A(0; 0; 0,3) ve B(0; 0; 1,8) m'deki iki menteşeyle taşınmaktadır. A menteşesi kapının ağırlığını (düşey kuvveti) taşır; B yalnızca yatay tepki verir. Kapı x ekseni boyunca 0,9 m genişliğindedir ve 250 N ağırlığı (0,45; 0; 1,05) m'den etkir. Menteşe tepkilerini bulunuz.
= ΣF_z: **A_z = 250 N**. y ekseni etrafında moment (A'ya göre): B_x·1,5 + 250·0,45 = 0 ⇒ **B_x = −75 N** (kapıdan duvara doğru, −x). ΣF_x: **A_x = 75 N**. Kapı düzleminde y yönlü yük olmadığından A_y = B_y = 0. Puanlama: A_z 1, moment 3, A_x 1. {{neden: Düşey dengeden A_z alıp A etrafında y ekseni moment dengesi yaz ¦ Moment denkleminden B_x tepkisini çek ¦ x yönünde kuvvet dengesinden A_x tepkisini çek ¦ }}
> Kapının ağırlığı üst menteşeyi dışarı çeker, alt menteşeyi duvara bastırır.

? klasik
Uzayda bir problemin çözüm stratejisini, "en az bilinmeyenli denklemden başlama" ilkesi açısından tartışınız. Bir örnek veriniz.
= Altı denklemi aynı anda çözmek yerine, bilinmeyenlerin çoğunun geçtiği bir nokta ya da onları kesen bir eksen seçilir. Örneğin bilyalı mafsal ve iki kabloyla tutulan bir bomda, mafsal noktasına göre moment alındığında mafsal tepkileri (3 bilinmeyen) yok olur, yalnızca kablo kuvvetleri kalır. Menteşeli bir kapakta menteşe eksenine göre moment kablo kuvvetini tek başına verir. Paralel sistemlerde iki bilinmeyenin bulunduğu doğruya göre moment üçüncüyü verir. Puanlama: ilke 2, örnekler 3.
> İyi eksen seçimi cebir hatası riskini azaltır.

## zor

? coktan
1,2 m (x) × 0,8 m (y) boyutlarında yatay bir kapak x ekseni boyunca A(0, 0, 0) ve B(1,2; 0; 0) m'deki menteşelerle taşınır. Kapağın ağırlığı 300 N olup merkezinden etkir. C(1,2; 0,8; 0) köşesinden D(0; 0; 0,9) m noktasına gerilen kablonun kuvveti kaç N'dur?
- 300,0
- 150,0
* 283,3
- 212,5
- 354,2
> u_CD = (−1,2; −0,8; 0,9)/1,7. Menteşe eksenine göre: 0,8·(0,9/1,7)T = 300·0,4 ⇒ T = 283,3 N. {{neden: Kablo doğrultu vektörünü boyuna bölerek birim vektör oluştur ¦ Menteşe tepkilerini eleyerek x eksenine moment dengesi yaz ¦ Moment denkleminden T kablo kuvvetini çek}}

? coktan
Üç ayaklı yuvarlak bir masanın ayakları merkezden 0,5 m uzaklıkta, (0,5; 0), (−0,25; 0,433) ve (−0,25; −0,433) m noktalarındadır. Masanın ağırlığı 200 N (merkezde) ve (0,3; 0) m noktasında 400 N yük vardır. (0,5; 0)'daki ayağın tepkisi kaç N'dur?
- 200
- 400
* 360
- 120
- 600
> x = −0,25 doğrusuna göre moment: N₁·0,75 = 200·0,25 + 400·0,55 = 270 ⇒ N₁ = 360 N. {{neden: Diğer iki ayaktan geçen eksene göre moment dengesi yaz ¦ Moment denkleminden N₁ ayak tepkisini çek}}

? coktan
Üç ayaklı yuvarlak bir masanın ayakları (0,5; 0), (−0,25; 0,433) ve (−0,25; −0,433) m noktalarındadır. Masanın 200 N'luk ağırlığı merkezden (0; 0) etkir. x = −0,45 m, y = 0 noktasına bir P yükü konacaktır. Masa devrilmeden konabilecek en büyük P kaç N'dur?
- 111
- 200
* 250
- 400
- 500
> Devrilme x = −0,25 doğrusu etrafındadır; eşikte N₁ = 0: P·0,2 = 200·0,25 ⇒ P = 250 N. {{neden:  ¦ Devrilme sınırında N₁ tepkisini sıfırlayıp devrilme eksenine momentleri eşitle ¦ Moment denkleminden en büyük P yükünü çek}}

? coktan
A'da bilyalı mafsallı, x ekseni boyunca B(6, 0, 0)'a uzanan bir bomun ucu C(0, 3, 4) ve D(0, −3, 4) m noktalarına iki kabloyla bağlıdır. B'ye (0,5 j − 4 k) kN kuvveti etkiyor. D kablosundaki kuvvet yaklaşık kaç kN'dur?
- 3,25
- 3,90
* 4,56
- 5,00
- 2,60
> u_BC = (−6, 3, 4)/7,81, u_BD = (−6, −3, 4)/7,81. M_y: T_C + T_D = 7,81; M_z: (3/7,81)(T_C − T_D) = −0,5 ⇒ T_C − T_D = −1,30. Çözüm T_C = 3,25 kN, T_D = 4,56 kN. {{neden: Kablo doğrultu vektörlerini boylarına bölerek birim vektörleri kur ¦ A noktasına göre y ekseni moment dengesini sadeleştir ¦ A noktasına göre z ekseni moment dengesini yaz ¦ Katsayıya bölerek iki gerilmenin farkını çek ¦ Toplam ve fark denklemlerini birlikte çöz}}

? dy
Bir mil iki hizalı radyal yatakla taşınıyorsa ve hiçbir yatak eksenel kuvvet taşımıyorsa, mile eksenel bir yük geldiğinde mil dengede kalamaz.
= doğru
> Eksenel yönde tepki yoktur; en az bir yatağın eksenel kuvvet taşıması (baskı yatağı) gerekir.

? dy
Uzayda bir rijit cisim üzerinde altı bilinmeyen tepki varsa, cisim her durumda statikçe belirli ve uygun mesnetlenmiştir.
= yanlış
> Tepkiler paralel ya da aynı ekseni kesiyorsa denklemler bağımsız olmaz; bilinmeyen sayısı yeterli koşul değildir.

? klasik
A(0, 0, 0)'da bilyalı mafsallı, x ekseni boyunca B(6, 0, 0)'a uzanan bir bom, B'den C(0, 3, 4) ve D(0, −3, 4) m noktalarına giden iki kabloyla tutulmaktadır. B'ye F = (0,5 j − 4 k) kN kuvveti etkimektedir. Kablo kuvvetlerini ve mafsal tepkilerini bulunuz.
= r_BC = (−6, 3, 4), r_BD = (−6, −3, 4), uzunluk √61 = 7,810 m. A'ya göre moment (r = 6 i): M_y: −6·(4/7,81)(T_C + T_D) + 6·4 = 0 ⇒ T_C + T_D = 7,810. M_z: 6·[(3/7,81)(T_C − T_D) + 0,5] = 0 ⇒ T_C − T_D = −1,302. Çözüm: **T_C = 3,254 kN**, **T_D = 4,556 kN**. ΣF_x: A_x − (6/7,81)·7,81 = 0 ⇒ **A_x = 6 kN**; ΣF_y = ΣF_z = 0 ⇒ **A_y = 0, A_z = 0**. Puanlama: birim vektörler 1, iki moment denklemi 3, kablolar 2, mafsal 1. {{neden: Kablo konum vektörlerini kurup A etrafında y ekseni moment dengesi yaz ¦ y moment denkleminden iki kablo kuvvetinin toplamını çek ¦ A noktasına göre z ekseni moment dengesini yaz ¦ z moment denkleminden iki kablo kuvvetinin farkını çek ¦ Toplam ve fark denklemlerini birlikte çöz ¦ x yönünde kuvvet dengesini kablo x bileşenleriyle yaz ¦ x kuvvet dengesinden A_x tepkisini çek ¦ y ve z yönlerinde kuvvet dengelerini yaz ¦ Dış yükler kablolarca karşılandığından diğer mafsal tepkileri sıfırdır}}
> Yanal yük (0,5 kN) iki kablo arasında kuvvet farkı yaratır.

? klasik
1,2 m × 0,8 m boyutlarında, 300 N ağırlığındaki yatay bir kapak x ekseni boyunca A(0, 0, 0) (eksenel kuvvet de taşır) ve B(1,2; 0; 0) (yalnızca y ve z) menteşeleriyle taşınır. C(1,2; 0,8; 0) köşesi D(0; 0; 0,9) m noktasına bir kabloyla bağlıdır. Kablo kuvvetini ve menteşe tepkilerini bulunuz.
= r_CD = (−1,2; −0,8; 0,9), uzunluk 1,7 m. Menteşe ekseni: 0,8·(0,9/1,7)T − 300·0,4 = 0 ⇒ **T = 283,3 N**; T = (−200; −133,3; 150) N. A'ya göre M_z: 1,2B_y + [1,2·(−133,3) − 0,8·(−200)] = 0 ⇒ 1,2B_y + 0 = 0 ⇒ **B_y = 0**. M_y: −1,2B_z − 1,2·150 + 0,6·300 = 0 ⇒ **B_z = 0**. ΣF: **A_x = 200 N, A_y = 133,3 N, A_z = 150 N**. Puanlama: T 3, B tepkileri 2, A tepkileri 2. {{neden: Kablo yönünü belirleyip x menteşe eksenine moment dengesi yaz ¦ T kuvvetini bileşenlere ayırıp A etrafında z moment dengesi yaz ¦ Kablo moment terimleri birbirini götürür ¦ z moment denkleminden B_y tepkisini çek ¦ A noktasına göre y ekseni moment dengesini yaz ¦ y moment denkleminden B_z tepkisini çek ¦ Üç eksende kuvvet dengesinden A menteşe tepkilerini çek}}
> Kablo doğrultusu B menteşesini yük taşımaz hâle getirecek biçimde seçilmiştir; bu durum genel değildir.

? klasik
ABC biçiminde bükülmüş ağırlıksız bir çubuk A(0, 0, 0)'da bilyalı mafsallıdır; AB parçası x ekseni boyunca B(2, 0, 0)'a, BC parçası y yönünde C(2; 1,5; 0)'a uzanır. B ve C noktaları düşey kablolarla yukarıdan tutulmaktadır. (1, 0, 0) noktasına 200 N ve (2; 0,75; 0) noktasına 600 N düşey aşağı yük etkimektedir. Kablo kuvvetlerini ve mafsal tepkisini bulunuz.
= ΣM_x (A'ya göre): 1,5T_C − 600·0,75 = 0 ⇒ **T_C = 300 N**. ΣM_y: −2T_B − 2T_C + 200·1 + 600·2 = 0 ⇒ 2T_B = 1400 − 600 ⇒ **T_B = 400 N**. ΣF_z: **A_z = 800 − 700 = 100 N**; A_x = A_y = 0. Puanlama: M_x 2, M_y 3, A 2. {{neden: B kablosunu eleyerek x eksenine göre moment dengesi yaz ¦ x moment denkleminden T_C kuvvetini çek ¦ A noktasına göre y ekseni moment dengesini yaz ¦ Bulunan T_C değerini yerine koyup terimleri düzenle ¦ y moment denkleminden T_B kuvvetini çek ¦ Düşey kuvvet dengesinden A_z tepkisini çek ¦ Yatay dış yük olmadığından yatay mafsal tepkileri sıfırdır}}
> Bilyalı mafsal moment taşımadığı için iki kablo dönmeyi engeller.

? klasik
Yarıçapı 0,6 m olan üç ayaklı yuvarlak bir masanın ayakları L₁(0; 0,6), L₂(−0,520; −0,3) ve L₃(0,520; −0,3) m'dedir. Masanın ağırlığı 300 N (merkezde). (−0,3; 0,1) m noktasına 600 N yük konmuştur. Ayak tepkilerini bulunuz.
= y = −0,3 doğrusuna göre: 0,9N₁ = 300·0,3 + 600·0,4 = 330 ⇒ **N₁ = 366,7 N**. y eksenine göre moment (tepkilerin x·N toplamı, yüklerin x·W toplamına eşit olmalı): −0,520N₂ + 0,520N₃ = (−0,3)·600 = −180 ⇒ N₃ − N₂ = −346,4. ΣF_z: N₂ + N₃ = 900 − 366,7 = 533,3. **N₂ = 439,9 N**, **N₃ = 93,5 N**. Puanlama: N₁ 3, diğer iki ayak 4. {{neden: İki arka ayaktan geçen eksene göre moment dengesi yaz ¦ y ekseni moment denkleminden N₃ ve N₂ farkını çek ¦ Düşey kuvvet dengesinden N₂ ve N₃ toplamını yaz ¦ Toplam ve fark denklemlerini birlikte çöz}}
> Yük sol tarafta olduğu için soldaki L₂ ayağı daha çok yüklenir.

? klasik
Bir mil A (x = 0, baskı yatağı) ve B (x = 0,8 m, radyal yatak) ile taşınmaktadır. x = 0,3 m'de yarıçapı 0,1 m olan dişliye (0,3; 0,1; 0) noktasında −z yönünde P kuvveti, x = 1,0 m'de yarıçapı 0,15 m olan kasnağa −y yönünde, üst kolda (z = 0,15) 600 N, alt kolda (z = −0,15) 250 N kayış kuvvetleri etkimektedir. P'yi ve B tepkilerini bulunuz.
= Mil ekseni: −0,1P + 0,15·600 − 0,15·250 = 0 ⇒ **P = 525 N**. ΣM_y(A): −0,8B_z + 0,3·525 = 0 ⇒ **B_z = 196,9 N**. ΣM_z(A): 0,8B_y − 1,0·850 = 0 ⇒ **B_y = 1062,5 N**. Puanlama: P 3, B_z 2, B_y 2. {{neden: x mil ekseni etrafında dişli ve kasnak torklarını dengele ¦ Mil ekseni moment denkleminden P kuvvetini çek ¦ A noktasına göre y ekseni moment dengesini yaz ¦ y moment denkleminden B_z tepkisini çek ¦ A noktasına göre z ekseni moment dengesini toplam kayış kuvvetiyle yaz ¦ z moment denkleminden B_y tepkisini çek}}
> Kayış kuvvetlerinin toplamı (850 N) konsol uçta olduğu için B yatağına büyük kuvvet gelir.

? klasik
Uzayda "kısmen bağlı" bir cisim ne demektir? Bilyalı mafsal ve iki kabloyla tutulan bir bom üzerinden açıklayınız; hangi yükleme durumunda bom dengede kalamaz?
= Kısmen bağlı cisim, bazı hareketlere (örneğin bir eksen etrafında dönmeye) karşı hiç tepki oluşturamayan cisimdir. Bilyalı mafsal ve bomun ucuna bağlı iki kablonun hepsi bom eksenini keser; bu nedenle bom kendi ekseni etrafındaki dönmeye karşı tutulmamıştır. Yükler de bom eksenini kesiyorsa (örneğin uçtaki noktasal yük) denge sağlanır. Ancak bom ekseni etrafında burulma momenti oluşturan bir yük (örneğin bomdan yana çıkıntı yapan bir kola asılan yük) gelirse bu moment karşılanamaz ve bom döner. Puanlama: tanım 2, bom açıklaması 3, kritik yük 2.
> Çözümde bu durum, bir denge denkleminin kendiliğinden sağlanmasıyla (0 = 0) kendini gösterir.

? klasik
Bir tabela, zemine ankastre düşey bir direğin tepesindeki yatay bir kola asılıdır. Direk z ekseni boyunca 5 m yüksekliğindedir; kol tepeden +x yönünde 2 m uzanır. Tabelanın ağırlığı 800 N olup kolun ucundan etkir; ayrıca tabelaya rüzgârdan +y yönünde 600 N kuvvet etkir (kol ucunda kabul ediniz). Ankastre mesnet tepkilerini bulunuz.
= Kuvvetler (2, 0, 5) noktasında: F = (0, 600, −800) N. R_A = **(0, −600, 800) N**. r × F = (0·(−800) − 5·600, −(2·(−800) − 5·0), 2·600 − 0) = (−3000, 1600, 1200) N·m. **M_A = (3000 i − 1600 j − 1200 k) N·m**. Puanlama: R_A 2, vektörel çarpım 4, işaret 1. {{neden: Dış kuvvetleri birleştirip kuvvet dengesinden ters işaretli R_A al ¦ Dış kuvvetin ankastre noktasına momentini vektörel çarpımla kur ¦ Moment dengesinden dış momentin işaretini ters çevir}}
> M_z bileşeni direği burulmaya zorlayan momenttir.
