# 11. Hafta: Kirişlerde İç Kuvvetler: Kesme Kuvveti ve Eğilme Momenti

## kolay

? coktan
8 m açıklıklı basit mesnetli bir kirişin ortasına 20 kN tekil yük etkiyor. En büyük eğilme momenti kaç kN·m'dir?
- 80
- 20
* 40
- 160
- 10
> M_maks = PL/4 = 20·8/4 = 40 kN·m; yükün altında oluşur. {{neden: Ortada tekil yüklü basit kirişin en büyük moment formülünü uygula}}

? coktan
6 m açıklıklı basit mesnetli bir kirişin tamamına 3 kN/m düzgün yayılı yük etkiyor. En büyük eğilme momenti kaç kN·m'dir?
- 27
* 13,5
- 18
- 9
- 54
> M_maks = wL²/8 = 3·36/8 = 13,5 kN·m; kiriş ortasında. {{neden: Düzgün yayılı yüklü basit kirişin en büyük moment formülünü uygula}}

? coktan
2 m uzunluğundaki bir konsolun serbest ucuna 7 kN düşey yük etkiyor. Ankastre uçtaki eğilme momentinin büyüklüğü kaç kN·m'dir?
- 7
- 3,5
- 28
* 14
- 0
> M = P·L = 7·2 = 14 kN·m (işaret kuralına göre negatif).

? coktan
Bir kirişin yayılı yük bulunmayan bir bölgesinde kesme kuvveti diyagramı nasıldır?
* Yatay bir doğrudur (sabit).
- Eğik bir doğrudur.
- İkinci derece paraboldür.
- Üçüncü derece eğridir.
- Sıfırdır.
> dV/dx = −w = 0 olduğundan V sabittir.

? coktan
Bir kirişte en büyük eğilme momenti genellikle hangi noktada aranır?
- Kesme kuvvetinin en büyük olduğu noktada
* Kesme kuvvetinin sıfır olduğu ya da işaret değiştirdiği noktada
- Yayılı yükün en büyük olduğu noktada
- Her zaman kiriş ortasında
- Kayıcı mesnet üzerinde
> dM/dx = V olduğundan M'nin uç değeri V = 0 olan noktadadır.

? coktan
Esnek bir kablo hangi iç kuvveti taşıyabilir?
- Yalnızca basınç
- Basınç ve eğilme
* Yalnızca çekme
- Çekme ve eğilme
- Kesme ve eğilme
> Kablonun eğilme ve basınç rijitliği yoktur; her kesitte moment sıfırdır.

? dy
Bir kirişe etkiyen kuvvet çifti, kesme kuvveti diyagramında bir sıçrama oluşturur.
= yanlış
> Kuvvet çifti yalnızca moment diyagramında sıçrama oluşturur; V diyagramı değişmez.

? dy
Uçlarında kuvvet çifti bulunmayan basit mesnetli bir kirişin iki ucunda da eğilme momenti sıfırdır.
= doğru
> Mafsal ve kayıcı mesnet dönmeyi engellemez, moment taşımaz.

? dy
Düzgün yayılı yük etkiyen bir bölgede eğilme momenti diyagramı ikinci derece paraboldür.
= doğru
> V doğrusal olduğundan integrali M ikinci derecedendir.

? klasik
Kiriş kesitindeki üç iç kuvveti tanımlayınız ve derste kullanılan işaret kuralını açıklayınız.
= Normal kuvvet N kiriş eksenine paraleldir; çekme pozitiftir. Kesme kuvveti V eksene diktir; ayırdığı küçük kiriş parçasını saat yönünde döndürmeye çalışıyorsa pozitiftir (sol parçanın sağ yüzünde aşağı). Eğilme momenti M kirişi büker; kirişi çukur yukarı büküyorsa (üst lif basınç, alt lif çekme) pozitiftir (sol parçanın sağ yüzünde saatin tersi yönünde). Puanlama: üç tanım 3, işaret kuralı 2.
> İşaret kuralı koordinat eksenine değil, deformasyona göredir.

? klasik
5 m açıklıklı basit mesnetli bir kirişte (A: x = 0, B: x = 5 m) x = 3 m'de 10 kN aşağı tekil yük vardır. Tepkileri ve yük altındaki eğilme momentini bulunuz.
= ΣM_A: 5B − 10·3 = 0 ⇒ **B = 6 kN**; **A = 4 kN**. Yük altında, sol parçadan: M = 4·3 = **12 kN·m**. Sağlama: Pab/L = 10·3·2/5 = 12 kN·m. Puanlama: tepkiler 2, moment 2, sağlama 1. {{neden: A mesnedine göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çöz ¦ Düşey kuvvet dengesinden A tepkisini bul ¦ Sol parçadaki A tepkisinin yük noktasına göre momentini al ¦ Konumu keyfi tekil yük için en büyük moment formülüyle doğrula}}
> Sağ parçadan: M = 6·2 = 12 kN·m.

? klasik
4 m uzunluğundaki bir konsol sol ucundan ankastredir ve tamamına 2 kN/m düzgün yayılı yük etkiyor. Ankastre uçtaki kesme kuvvetini ve eğilme momentini bulunuz.
= Toplam yük 8 kN, ankastre uçtan 2 m'de. **V = 8 kN**, **M = −8·2 = −16 kN·m** (kirişi çukur aşağı büker). Puanlama: V 2, M 2, işaret yorumu 1.
> Konsolda moment ankastre uçta en büyüktür, serbest uçta sıfırdır.

? klasik
Yük, kesme kuvveti ve eğilme momenti arasındaki diferansiyel bağıntıları yazınız ve diyagram çiziminde nasıl kullanıldıklarını açıklayınız.
= dV/dx = −w ve dM/dx = V. Birincisine göre V diyagramının eğimi yayılı yükün ters işaretlisidir; iki nokta arasındaki V değişimi yük diyagramının alanının negatifine eşittir. İkincisine göre M diyagramının eğimi V'dir; iki nokta arasındaki M değişimi V diyagramının alanına eşittir. Tekil yük V'de sıçrama, kuvvet çifti M'de sıçrama yapar; M'nin uç değeri V = 0 olan yerdedir. Puanlama: bağıntılar 2, yorumlar 3.
> Bu bağıntılar diyagramları soldan sağa adım adım çizmeyi sağlar.

? klasik
6 m açıklıklı basit mesnetli bir kirişte x = 2 m ve x = 4 m noktalarına 5'er kN aşağı tekil yük etkiyor. Kesme kuvveti ve eğilme momenti diyagramlarını tanımlayınız.
= Simetriden **A = B = 5 kN**. V: 0–2 m arasında +5 kN, 2–4 m arasında 0, 4–6 m arasında −5 kN. M: 0'dan doğrusal artarak x = 2 m'de 10 kN·m, 2–4 m arasında **sabit 10 kN·m**, sonra doğrusal azalarak B'de sıfır. Puanlama: tepkiler 1, V diyagramı 2, M diyagramı 2.
> Orta bölgede V = 0 olduğu için moment sabittir; bu duruma saf eğilme denir.

? klasik
10 m açıklıklı basit mesnetli bir kirişin tamamına 2 kN/m düzgün yayılı yük etkiyor. A mesnedinden 3 m uzaktaki kesitte kesme kuvvetini ve eğilme momentini bulunuz.
= A = B = 10 kN. Sol parça (3 m, üzerinde 6 kN yük, bileşke kesitten 1,5 m): **V = 10 − 6 = 4 kN**, **M = 10·3 − 6·1,5 = 21 kN·m**. Puanlama: tepkiler 1, V 2, M 2.
> Yalnızca kesitin solundaki 3 m'lik yayılı yükün bileşkesi kullanılır.

? klasik
Ağırlığı ihmal edilen ve yalnızca düşey tekil yükler taşıyan bir kabloda neden (a) her kesitte eğilme momenti sıfırdır, (b) çekme kuvvetinin yatay bileşeni her parçada aynıdır?
= (a) Kablo esnektir; eğilmeye karşı rijitliği yoktur, bu nedenle moment taşıyamaz ve her noktada M = 0 olur. (b) İki yük noktası arasındaki parça düzdür ve iki kuvvet elemanı gibidir. Bir yük noktasının yatay dengesi ΣF_x = 0 yazıldığında, yük düşey olduğundan sol ve sağ parçaların çekme kuvvetlerinin yatay bileşenleri eşit çıkar. Puanlama: (a) 2, (b) 3.
> En büyük çekme, eğimi en büyük olan parçada oluşur.

## orta

? coktan
Bir kiriş A (x = 0) sabit mafsalı ve B (x = 4 m) kayıcı mesnedi üzerine oturur ve B'den 1,5 m çıkma yapar. Serbest uca 9 kN aşağı yük etkiyor. B mesnedi üzerindeki eğilme momenti kaç kN·m'dir?
- +13,5
- −9,0
* −13,5
- −36,0
- −49,5
> Sağ parçadan: M_B = −9·1,5 = −13,5 kN·m. Tepkiler B = 12,375 kN (yukarı), A = 3,375 kN (aşağı). {{neden: Çıkma ucundaki yükün B mesnedine göre negatif momentini al ¦ Moment ve düşey kuvvet dengesinden mesnet tepkilerini bul}}

? coktan
6 m açıklıklı basit kirişin yalnızca sol yarısına (0–3 m) 4 kN/m düzgün yayılı yük etkiyor. En büyük eğilme momenti kaç kN·m'dir?
- 18,0
- 13,5
* 10,1
- 9,0
- 4,5
> A = 9 kN, B = 3 kN. V = 9 − 4x = 0 ⇒ x = 2,25 m. M = 9·2,25 − 2·2,25² = 10,125 kN·m. {{neden: Yayılı yükün bileşkesiyle moment ve kuvvet dengesinden tepkileri bul ¦ Maksimum moment için kesme kuvveti ifadesini sıfıra eşitle ¦ x konumunu çözüp sol parçadan eğilme momentini al}}

? coktan
Bir kirişte x = 1 m'de kesme kuvveti 8 kN'dur. x = 1 m ile x = 4 m arasında 3 kN/m düzgün yayılı yük vardır ve başka yük yoktur. x = 4 m'deki kesme kuvveti kaç kN'dur?
- 17
- 5
* −1
- 11
- −4
> V₂ = V₁ − (yük alanı) = 8 − 3·3 = −1 kN.

? coktan
Bir kirişin 0–4 m aralığında kesme kuvveti diyagramı +6 kN'dan −6 kN'a doğrusal olarak azalıyor. M(0) = 0 ise x = 2 m'deki eğilme momenti kaç kN·m'dir?
- 12
* 6
- 3
- 0
- 24
> M(2) = 0 + V diyagramının 0–2 arasındaki alanı = ½·6·2 = 6 kN·m.

? coktan
4 m açıklıklı basit kirişin x = 1 m noktasına 12 kN·m saat yönünde kuvvet çifti etkiyor. Kuvvet çiftinin hemen sağındaki eğilme momenti kaç kN·m'dir?
- 12
- −3
- 3
* 9
- 15
> B = 3 kN (yukarı), A = 3 kN (aşağı). M(1⁻) = −3 kN·m; saat yönlü çift M'yi 12 kN·m artırır: M(1⁺) = 9 kN·m. {{neden: Kuvvet çiftini dengeleyen eşit ve zıt mesnet tepkilerini bul ¦ Sol parçadan kuvvet çiftinin hemen solundaki momenti al ¦ Kuvvet çiftinin moment diyagramında yarattığı pozitif sıçramayı ekle}}

? coktan
Aynı yükseklikteki iki mesnet arasında 8 m açıklıklı bir kablonun ortasına 10 kN yük asılmıştır. Yük noktası mesnetlerin 1 m altındadır. Kablodaki çekme kuvveti kaç kN'dur?
- 20,0
- 40,0
* 20,6
- 10,0
- 22,4
> A_y = 5 kN. Orta noktaya göre moment: 5·4 = H·1 ⇒ H = 20 kN. T = √(20² + 5²) = 20,6 kN. {{neden: Simetriden düşey mesnet tepkisini toplam yükün yarısı al ¦ Sol parçanın orta noktaya göre moment dengesini yaz ¦ Moment denkleminden yatay çekme bileşeni H değerini çöz ¦ Yatay ve düşey bileşenlerden Pisagor ile çekme kuvvetini bul}}

? dy
Tekil yükün uygulandığı noktada kesme kuvvetinin yükün solunda ve sağında farklı iki değeri vardır.
= doğru
> V diyagramı yük büyüklüğü kadar sıçrar.

? dy
Ucuna yalnızca tekil düşey kuvvet etkiyen bir konsolun serbest ucunda eğilme momenti bu kuvvetin değerine eşittir.
= yanlış
> Serbest uçta moment sıfırdır; uçtaki kuvvet kesme kuvvetini belirler.

? klasik
7 m uzunluğundaki bir kiriş A (x = 0) sabit mafsalı ve B (x = 5 m) kayıcı mesnedi üzerine oturur; B'den 2 m çıkma yapar. Kirişin tamamına 2 kN/m düzgün yayılı yük etkiyor. Tepkileri, en büyük pozitif momenti ve B üzerindeki momenti bulunuz.
= Toplam yük 14 kN, x = 3,5 m'de. ΣM_A: 5B − 14·3,5 = 0 ⇒ **B = 9,8 kN**; **A = 4,2 kN**. V = 4,2 − 2x = 0 ⇒ x = 2,1 m; **M_maks = 4,2·2,1 − 2,1² = 4,41 kN·m**. B üzerinde, sağ parçadan: **M_B = −2·2²/2 = −4 kN·m**. Puanlama: tepkiler 2, M_maks 2, M_B 1. {{neden: Yayılı yükün toplam şiddetini ve etki noktasını belirle ¦ A mesnedine göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çöz ¦ Düşey kuvvet dengesinden A tepkisini bul ¦ Maksimum pozitif moment için kesme kuvvetini sıfıra eşitle ¦ Kesme kuvvetinin sıfır olduğu x konumunu çöz ¦ Bu konumda sol parçadan en büyük pozitif momenti al ¦ Çıkma parçasındaki yayılı yükün B mesnedine göre momentini al}}
> Çıkma, mesnet üzerinde negatif moment oluşturur ve açıklıktaki pozitif momenti azaltır.

? klasik
8 m açıklıklı basit mesnetli bir kirişte (A: x = 0, B: x = 8 m) x = 2 m'de 16 kN tekil yük ve 4–8 m arasında 2 kN/m düzgün yayılı yük vardır. Tepkileri ve en büyük eğilme momentini bulunuz.
= Yayılı yükün bileşkesi 8 kN, x = 6 m. ΣM_A: 8B − 16·2 − 8·6 = 0 ⇒ **B = 10 kN**; **A = 14 kN**. V: 0–2 m arasında 14 kN, 2–4 m arasında −2 kN, 4–8 m arasında −2'den −10 kN'a. V, x = 2 m'de işaret değiştirir: **M_maks = 14·2 = 28 kN·m**. M(4) = 28 − 2·2 = 24 kN·m. Puanlama: tepkiler 2, V diyagramı 1, M_maks 2. {{neden: Yayılı yükü bileşkesine indirgeyip A noktasına göre moment dengesi yaz ¦ Moment denkleminden B tepkisini çöz ¦ Düşey kuvvet dengesinden A tepkisini bul ¦ Kesme kuvvetinin işaret değiştirdiği noktada sol parçadan momenti al ¦ V diyagramı alanını kullanarak kesit momentini ilerlet}}
> En büyük moment tekil yükün altındadır; orada V sıfırdan geçmeden işaret değiştirir.

? klasik
3 m uzunluğundaki bir konsol sol ucundan (x = 0) ankastredir. Konsola ankastre uçta 6 kN/m olan ve serbest uçta sıfıra inen üçgen yayılı yük etkiyor. V(x) ve M(x) ifadelerini yazınız; x = 0 ve x = 1 m'deki değerleri bulunuz.
= x kesitinin sağındaki yük üçgendir: yükseklik w(x) = 6 − 2x, uzunluk 3 − x, alanı ½(6 − 2x)(3 − x) = (3 − x)²; bileşkesi kesitten (3 − x)/3 uzaktadır. **V(x) = (3 − x)²**, **M(x) = −(3 − x)³/3**. x = 0: **V = 9 kN, M = −9 kN·m**. x = 1 m: **V = 4 kN, M = −2,667 kN·m**. Puanlama: V(x) 2, M(x) 2, sayısal değerler 1. {{neden: Sağdaki üçgen yükün alanını kesme kuvveti, momentini eğilme momenti yaz ¦ İfadelerde x yerine ankastre uç konumunu koy ¦ İfadelerde x yerine istenen kesit konumunu koy}}
> Sağ parça seçildiğinde ankastre tepkilerini önceden bulmak gerekmez.

? klasik
Yük ile kesme kuvveti ve kesme kuvveti ile eğilme momenti arasındaki bağıntıları, dx uzunluğundaki bir kiriş elemanının dengesinden çıkarınız.
= Eleman üzerinde aşağı w dx yükü, sol yüzde V ve M, sağ yüzde V + dV ve M + dM pozitif yönlerinde gösterilir. ΣF_y = 0: V − w dx − (V + dV) = 0 ⇒ **dV/dx = −w**. Sağ yüze göre ΣM = 0: −M − V dx + w dx·(dx/2) + M + dM = 0; ikinci mertebe terim ihmal edilince **dM/dx = V**. Puanlama: eleman SCD'si 1, kuvvet dengesi 2, moment dengesi 2. {{neden: Diferansiyel kiriş elemanının düşey kuvvet dengesini yaz ¦ V terimlerini sadeleştirip dx ile bölerek türev bağıntısını elde et ¦ Elemanın sağ yüzüne göre moment dengesini yaz ¦ dx kareli terimi atıp dx ile bölerek türev bağıntısını bul}}
> İkinci mertebe terim w(dx)²/2, dx sıfıra giderken ihmal edilir.

? klasik
6 m açıklıklı basit mesnetli bir kirişin (A: x = 0, B: x = 6 m) x = 4 m noktasına 18 kN·m saat yönünde kuvvet çifti etkiyor. Tepkileri bulunuz ve momentin kuvvet çiftinin iki yanındaki değerlerini hesaplayınız.
= ΣM_A: 6B − 18 = 0 ⇒ **B = 3 kN** (yukarı); **A = 3 kN aşağı**. V bütün kiriş boyunca −3 kN. **M(4⁻) = −3·4 = −12 kN·m**; çift 18 kN·m sıçrama yapar: **M(4⁺) = +6 kN·m**; B'de sıfıra iner (6 − 3·2 = 0). Puanlama: tepkiler 2, V 1, iki moment değeri 2. {{neden: A mesnedine göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çöz ¦ Düşey kuvvet dengesinden A tepkisini eşit ve zıt yönlü bul ¦ Sol parçadan kuvvet çiftinin hemen solundaki momenti al ¦ Saat yönündeki kuvvet çiftinin yarattığı pozitif sıçramayı ekle ¦ Sağdaki sabit kesme kuvveti alanıyla B ucunda sıfırlanmayı doğrula}}
> Kuvvet çiftinin yeri tepkileri değiştirmez, yalnızca M diyagramının sıçrama noktasını belirler.

? klasik
Bir kablo aynı yükseklikteki A (x = 0) ve E (x = 12 m) mesnetleri arasına gerilmiştir. x = 3, 6 ve 9 m'deki noktalara sırasıyla 3, 6 ve 3 kN düşey yük asılmıştır. Orta yük noktası mesnetlerin 2 m altındadır. Yatay çekme bileşenini, diğer yük noktalarının sarkmasını ve en büyük çekme kuvvetini bulunuz.
= Simetriden **A_y = E_y = 6 kN**. Orta noktaya göre sol parça: 6·6 − 3·3 = H·2 ⇒ **H = 13,5 kN**. x = 3 m: 6·3 = 13,5·y ⇒ **y = 1,333 m**; simetriden x = 9 m'de de **1,333 m**. En büyük çekme uç parçalarda: **T = √(13,5² + 6²) = 14,77 kN**. Puanlama: tepkiler 1, H 2, sarkmalar 1, T 1. {{neden: Yükleme simetrik olduğundan düşey tepkileri toplam yükün yarısı al ¦ Sol parçanın orta yük noktasına göre moment dengesini yaz ¦ Moment denkleminden yatay çekme bileşeni H değerini çöz ¦ İlk yük noktasına göre sol parçanın moment dengesini yaz ¦ Moment denkleminden ilk yük noktasının sarkması y değerini çöz ¦ Simetriden diğer yan yük noktasının sarkmasını eşit al ¦ En dik uç parçada yatay ve düşey bileşenlerin bileşkesini al}}
> Uç parçaların eğimi 6/13,5'tir; bu, 1,333/3 ile aynıdır.

? klasik
6 m açıklıklı basit mesnetli bir kirişte eğilme momenti M(x) = 12x − 2x² (kN·m, x metre) olarak veriliyor. Kesme kuvveti ifadesini, yayılı yükü ve mesnet tepkilerini bulunuz.
= V = dM/dx = **12 − 4x**; w = −dV/dx = **4 kN/m** (düzgün, aşağı). x = 0'da V = 12 kN ⇒ **A = 12 kN**; x = 6 m'de V = −12 kN ⇒ **B = 12 kN**. M(6) = 72 − 72 = 0 sağlanır. Puanlama: V 2, w 1, tepkiler 2. {{neden: Eğilme momentinin x değişkenine göre türevinden kesme kuvvetini bul ¦ Kesme kuvvetinin negatif türevinden yayılı yükü bul ¦ Sol uçtaki kesme kuvvetini bul ¦ Sol uçtaki kesme kuvvetini A mesnet tepkisine eşitle ¦ Sağ uçtaki kesme kuvvetini bul ¦ Sağ uçtaki kesme kuvvetinin büyüklüğünü B tepkisine eşitle ¦ Sağ basit mesnette momentin sıfır olduğunu doğrula}}
> Toplam yük 24 kN = 12 + 12 kN.

? klasik
5 m açıklıklı basit mesnetli bir kirişte (A: x = 0, B: x = 5 m) 0–2 m arasında 3 kN/m düzgün yayılı yük ve x = 4 m'de 6 kN tekil yük vardır. Her bölge için V(x) ve M(x) ifadelerini yazınız ve en büyük momenti bulunuz.
= Tepkiler: ΣM_A: 5B − 6·1 − 6·4 = 0 ⇒ **B = 6 kN**, **A = 6 kN**. 0 ≤ x ≤ 2: V = 6 − 3x, M = 6x − 1,5x². 2 ≤ x < 4: V = 0, M = 6 kN·m. 4 < x ≤ 5: V = −6, M = 6 − 6(x − 4). **M_maks = 6 kN·m**, 2–4 m arasında sabit. Puanlama: tepkiler 1, üç bölgenin ifadeleri 3, M_maks 1. {{neden: Yayılı yükü bileşkesiyle alıp A noktasına göre moment dengesi yaz ¦ Moment ve düşey kuvvet dengesinden mesnet tepkilerini bul ¦ İlk bölgede sol parçanın kuvvet ve moment dengesini yaz ¦ Orta bölgede yayılı yük tamamlandığı için V ve M değerlerini yaz ¦ Son bölgede tekil yükü de katarak V ve M ifadelerini yaz ¦ Kesme kuvvetinin sıfır olduğu aralıktaki sabit momenti en büyük seç}}
> V = 6 − 3x, x = 2 m'de sıfır olur ve 4 m'ye kadar sıfır kalır.

## zor

? coktan
9 m açıklıklı basit mesnetli bir kirişe A'da 0, B'de 6 kN/m olan üçgen yayılı yük etkiyor. En büyük eğilme momenti kaç kN·m'dir?
- 40,5
- 27,0
* 31,2
- 36,0
- 20,3
> A = 9 kN. V = 9 − x²/3 = 0 ⇒ x = 5,196 m. M = 9x − x³/9 = 31,2 kN·m. {{neden: Üçgen yükün bileşkesiyle B noktasına göre momentten A tepkisini bul ¦ Maksimum moment için kesme kuvveti ifadesini sıfıra eşitle ¦ x değerini çözüp moment ifadesinde yerine koy}}

? coktan
10 m uzunluğundaki bir kiriş x = 2 m ve x = 8 m'deki mesnetlere oturur (iki ucunda 2'şer metre çıkma) ve tamamına 4 kN/m düzgün yayılı yük etkiyor. Kiriş ortasındaki eğilme momenti kaç kN·m'dir?
- 18
- −8
* 10
- 50
- 2
> Tepkiler 20'şer kN. M(5) = 20·3 − 4·5²/2 = 60 − 50 = 10 kN·m. Mesnet üzerinde M = −8 kN·m. {{neden: Kiriş ortasına kadar sol parçadaki tepki ve yayılı yük momentlerini topla ¦ Çıkma ucundaki yayılı yükün mesnede göre negatif momentini al}}

? coktan
2 m uzunluğundaki bir konsola ankastre uçta 6 kN/m, serbest uçta 2 kN/m olan doğrusal yayılı yük etkiyor. Ankastre uçtaki momentin büyüklüğü kaç kN·m'dir?
- 8,00
- 9,33
- 5,33
* 6,67
- 16,00
> Dikdörtgen 4 kN (1 m) + üçgen 4 kN (2/3 m). M = 4 + 2,667 = 6,667 kN·m. {{neden: Dikdörtgen ve üçgen yük bileşkelerinin ankastre uca göre momentlerini topla}}

? coktan
Aynı yükseklikteki iki mesnet arasında 9 m açıklıklı bir kabloya, sol mesnetten 3 m uzakta 12 kN yük asılmıştır. Yük noktası mesnetlerin 1,2 m altındadır. Kablodaki en büyük çekme kuvveti kaç kN'dur?
- 20,0
- 21,0
* 21,5
- 16,0
- 25,0
> A_y = 12·6/9 = 8 kN. H = 8·3/1,2 = 20 kN. En büyük çekme sol parçada: √(20² + 8²) = 21,5 kN. {{neden: Sağ mesnede göre moment dengesinden sol düşey tepkiyi bul ¦ Yük noktasına göre sol parçanın moment dengesinden H değerini bul ¦ Düşey bileşeni büyük olan sol parçada bileşke çekmeyi al}}

? dy
Bir kirişin yayılı yük bulunmayan bir bölgesinde eğilme momenti diyagramı eğri olamaz.
= doğru
> w = 0 ise V sabittir ve M doğrusal değişir.

? dy
Bir kirişte en büyük eğilme momenti her zaman kesme kuvvetinin sıfır olduğu noktada oluşur.
= yanlış
> Kuvvet çifti altında, tekil yükte veya konsolun ankastre ucunda V sıfır olmadan en büyük moment oluşabilir.

? klasik
10 m açıklıklı basit mesnetli bir kirişte (A: x = 0, B: x = 10 m) 0–4 m arasında 3 kN/m düzgün yayılı yük, x = 5 m'de 15 kN·m saat yönünde kuvvet çifti ve x = 7 m'de 10 kN tekil yük vardır. Tepkileri, karakteristik noktalardaki momentleri ve en büyük momenti bulunuz.
= ΣM_A: 10B − 12·2 − 15 − 10·7 = 0 ⇒ **B = 10,9 kN**; **A = 11,1 kN**. V = 0 ⇒ 11,1 − 3x = 0 ⇒ x = 3,7 m, M = 20,54 kN·m. M(4) = 20,4; M(5⁻) = 19,5; M(5⁺) = **34,5 kN·m**; M(7) = 32,7; M(10) = 0. **M_maks = 34,5 kN·m**, kuvvet çiftinin hemen sağında. Puanlama: tepkiler 1, V = 0 noktası 1, karakteristik momentler 2, sonuç 1. {{neden: A mesnedine göre tüm yüklerin moment dengesini yaz ¦ Moment denkleminden B tepkisini çöz ¦ Düşey kuvvet dengesinden A tepkisini bul ¦ Yerel maksimum moment için kesme kuvvetini sıfıra eşitle ¦ Yayılı yük bölgesindeki kesme kuvveti ifadesini sıfıra eşitle ¦ x konumunu çözüp sol parçadan yerel maksimum momenti al ¦ Yayılı yükün bittiği noktada eğilme momentini al ¦ Kuvvet çiftinin hemen solundaki eğilme momentini al ¦ Kuvvet çiftinin yarattığı pozitif moment sıçramasını ekle ¦ Tekil yük altındaki eğilme momentini al ¦ Sağ basit mesnette momentin sıfır olduğunu doğrula ¦ Karakteristik noktalardaki değerleri karşılaştırıp en büyüğünü seç}}
> V = 0 noktasındaki yerel en büyük değer, kuvvet çiftinin sıçramasıyla aşılır.

? klasik
3 m uzunluğundaki bir konsol sol ucundan (x = 0) ankastredir. Ankastre uçta 0, serbest uçta 9 kN/m olan doğrusal artan yük etkiyor. V(x) ve M(x) ifadelerini çıkarınız ve ankastre uç ile x = 1,5 m'deki değerleri bulunuz.
= w(x) = 3x. Sağ parça: V(x) = ∫ₓ³ 3s ds = **1,5(9 − x²)**. M(x) = −∫ₓ³ 3s(s − x) ds = **−(x³/2 − 13,5x + 27)**. x = 0: **V = 13,5 kN, M = −27 kN·m**. x = 1,5 m: **V = 10,125 kN, M = −8,44 kN·m**. Sağlama: dM/dx = 13,5 − 1,5x² = V. Puanlama: V(x) 2, M(x) 2, değerler 1. {{neden: Doğrusal artan yükün denklemini uç değerlerden yaz ¦ Kesitin sağındaki yükü integre ederek kesme kuvvetini bul ¦ Sağdaki yük elemanlarının kesite göre momentini integre et ¦ İfadelerde x yerine ankastre uç konumunu koy ¦ İfadelerde x yerine istenen kesit konumunu koy ¦ Momentin türevinin kesme kuvvetini verdiğini doğrula}}
> Ankastre momenti bileşke ile de bulunur: 13,5 kN · 2 m = 27 kN·m.

? klasik
L = 10 m uzunluğundaki bir kirişin tamamına w = 2 kN/m düzgün yük etkiyor. Kiriş, iki uçtan eşit a uzaklıkta bulunan iki mesnete oturuyor. Mesnet üzerindeki negatif momentin büyüklüğü ile açıklık ortasındaki pozitif momentin eşit olması için a ne olmalıdır? Bu moment değeri nedir?
= Mesnet momenti: −wa²/2. Orta moment: w(L − 2a)²/8 − wa²/2. Eşitlik: wa²/2 = w(L − 2a)²/8 − wa²/2 ⇒ 8a² = (L − 2a)² ⇒ 2√2 a = L − 2a ⇒ a = L/(2 + 2√2) = **0,2071L = 2,071 m**. Moment: **M = ±2·2,071²/2 = ±4,29 kN·m**. Puanlama: iki moment ifadesi 2, denklem 2, sonuç 1. {{neden: Mesnet momenti büyüklüğünü açıklık ortasındaki pozitif momente eşitle ¦ Terimleri toplayıp w katsayısını sadeleştir ¦ İki tarafın karekökünü alıp pozitif kökü seç ¦ Denklemden a mesafesini L cinsinden çöz ¦ Bulunan a değerini mesnet momenti ifadesinde yerine koy}}
> Bu yerleşimle en büyük momentin büyüklüğü, uçtan mesnetli düzenin (wL²/8 = 25 kN·m) yaklaşık altıda biridir.

? klasik
Bir Gerber kirişi A'da (x = 0) ankastre, C'de (x = 3 m) iç mafsallı ve D'de (x = 6 m) kayıcı mesnetlidir. Kirişin tamamına 2 kN/m düzgün yük etkiyor. Tepkileri ve en büyük momentleri bulunuz.
= CD parçası basit kiriş gibidir: **C mafsal kuvveti = D = 3 kN**; CD'nin ortasında M = 2·3²/8 = **2,25 kN·m**. AC konsolu: 6 kN yayılı yük ve C ucunda 3 kN aşağı. **V_A = 9 kN**, **M_A = −(6·1,5 + 3·3) = −18 kN·m**. Puanlama: CD 2, AC 2, mafsalda M = 0 kontrolü 1. {{neden: AC konsolunun düşey kuvvet ve ankastre moment dengesinden tepkileri bul}}
> Mafsal moment iletmediği için C'de M = 0'dır.

? klasik
Bir kablo A(0, 0) ve D(10, 2) m mesnetleri arasına gerilmiştir (D, A'dan 2 m yüksektedir). x = 4 m'deki B noktasına ve x = 7 m'deki C noktasına 5'er kN düşey yük asılmıştır. B noktası A'nın 2 m altındadır (y_B = −2 m). Yatay çekme bileşenini, C'nin konumunu ve en büyük çekme kuvvetini bulunuz.
= A'daki kuvvet (−H, A_y). B'ye göre sol parça: −4A_y + 2H = 0 ⇒ H = 2A_y. D'ye göre tüm kablo: −10A_y − 2H + 5·6 + 5·3 = 0 ⇒ 14A_y = 45 ⇒ **A_y = 3,214 kN**, **H = 6,429 kN**, D_y = 6,786 kN. C'ye göre sol parça: 7A_y − 5·3 = H·(−y_C) ⇒ **y_C = −1,167 m**. En büyük çekme CD parçasında: **T = √(6,429² + 6,786²) = 9,35 kN**. Puanlama: iki denklem 2, H ve A_y 1, y_C 1, T 1. {{neden: B noktasına göre sol parçanın moment dengesini yaz ¦ Yatay bileşen H değerini A_y cinsinden ifade et ¦ D mesnedine göre tüm kablonun moment dengesini yaz ¦ H ifadesini yerine koyup A_y için denklemi sadeleştir ¦ Denge denklemlerinden A_y, H ve D_y bileşenlerini bul ¦ C noktasına göre sol parçanın moment dengesini yaz ¦ Moment denkleminden C noktasının düşey konumu y_C değerini çöz ¦ Düşey bileşeni en büyük olan CD parçasında bileşke çekmeyi al}}
> CD eğimi (2 + 1,167)/3 = 1,056 = D_y/H; bu bir sağlamadır. {{neden: CD parçasının geometrik eğimini kuvvet bileşenleri oranıyla karşılaştır}}

? klasik
8 m açıklıklı basit mesnetli bir kirişin kesme kuvveti diyagramı şöyledir: 0–2 m arasında +7 kN sabit; 2–6 m arasında +7 kN'dan −5 kN'a doğrusal azalma; x = 6 m'de −9 kN'a ani düşüş; 6–8 m arasında −9 kN sabit. Kirişe etkiyen yükleri ve en büyük momenti bulunuz.
= A = 7 kN, B = 9 kN. 2–6 m arasında eğim −3 ⇒ **w = 3 kN/m**. x = 6 m'de **4 kN tekil yük**. Sağlama: 12 + 4 = 16 = 7 + 9. V = 0 ⇒ x = 2 + 7/3 = 4,333 m. M(2) = 14; **M_maks = 14 + ½·7·2,333 = 22,17 kN·m**. M(6) = 22,17 − ½·5·1,667 = 18; M(8) = 18 − 18 = 0. Puanlama: yükler 2, V = 0 noktası 1, M_maks 2. {{neden: Uçlardaki kesme kuvveti değerlerinden mesnet tepkilerini oku ¦ Kesme diyagramının doğrusal azaldığı bölgedeki eğimi bul ¦ Negatif eğimin büyüklüğünü yayılı yük şiddeti w olarak al ¦ Kesme diyagramındaki ani düşüş miktarını tekil yük olarak oku ¦ Toplam aşağı yüklerin toplam tepkiye eşit olduğunu doğrula ¦ Maksimum moment için kesme kuvvetinin sıfır olduğu yeri ara ¦ Benzerlikten sıfır noktasını ve ilk bölge alanından momenti bul ¦ Pozitif üçgen alanı ekleyerek en büyük momenti bul ¦ Negatif üçgen alanı çıkararak tekil yük altındaki momenti bul ¦ Son dikdörtgen alanı çıkararak sağ uçta sıfırlanmayı doğrula}}
> Momentin sonda sıfıra dönmesi diyagramın tutarlı olduğunu gösterir.

? klasik
Bir kablo aynı yükseklikteki A (x = 0) ve E (x = 12 m) mesnetleri arasına gerilmiştir. x = 3, 6 ve 9 m'ye 4'er kN yük asılacaktır. Kablonun taşıyabileceği en büyük çekme 15 kN ise orta noktadaki en küçük sarkma ne olmalıdır?
= A_y = E_y = 6 kN. En büyük çekme uç parçalardadır: √(H² + 6²) = 15 ⇒ **H = 13,75 kN**. Orta noktaya göre sol parça: 6·6 − 4·3 = H·y ⇒ y = 24/13,75 = **1,746 m**. Sarkma azalırsa H büyür ve çekme sınırı aşılır. Puanlama: tepkiler 1, H 2, sarkma 2. {{neden: Simetriden düşey tepkileri toplam yükün yarısı al ¦ En büyük çekmenin oluştuğu uç parçada bileşkeyi sınıra eşitle ¦ Denklemden izin verilen en büyük yatay çekme H değerini çöz ¦ Orta noktaya göre sol parçanın moment dengesini yaz ¦ Moment denkleminden en küçük sarkma y değerini çöz}}
> x = 3 m'deki sarkma 18/13,75 = 1,309 m olur.

? klasik
Yatay bir konsol kiriş sol ucundan (x = 0) ankastredir ve 2 m uzunluğundadır. Serbest uca kaynaklı 0,5 m uzunluğunda düşey bir kolun tepesine −x yönünde 4 kN yatay kuvvet, kirişin serbest ucuna ise 3 kN düşey aşağı yük etkiyor. x = 1 m'deki kesitte ve ankastre uçta N, V ve M'yi bulunuz.
= Sağ parça (x = 1 m'den itibaren): ΣF_x ⇒ **N = −4 kN** (basınç). ΣF_y ⇒ **V = 3 kN**. Kesite göre moment: düşey yük −3·1 = −3 kN·m, yatay kuvvet 4·0,5 = +2 kN·m ⇒ **M = −1 kN·m**. Ankastre uçta: **N = −4 kN, V = 3 kN, M = −3·2 + 2 = −4 kN·m**. Puanlama: N 1, V 1, M (x = 1) 2, ankastre değerleri 1. {{neden: Sağ parçanın yatay kuvvet dengesini incele ¦ Yatay kuvvetin kesitte oluşturduğu eksenel basınç kuvvetini yaz ¦ Sağ parçanın düşey kuvvet dengesini incele ¦ Düşey yükün kesitte oluşturduğu kesme kuvvetini yaz ¦ Düşey ve yatay kuvvetlerin kesite göre moment katkılarını ayrı al ¦ İki moment katkısını toplayarak kesit momentini bul ¦ Aynı dengeyi ankastre uçtaki kesit için tekrarla}}
> Kol üzerindeki yatay kuvvet kiriş eksenine 0,5 m dışmerkez etkidiği için kirişe sabit +2 kN·m moment aktarır.
