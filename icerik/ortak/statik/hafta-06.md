# 6. Hafta: Rijit Cisim Dengesi (Düzlemde)

## kolay

? coktan
Düzlemde tek bir rijit cisim için kaç bağımsız skaler denge denklemi yazılabilir?
- 2
* 3
- 4
- 6
- 1
> ΣF_x = 0, ΣF_y = 0, ΣM_O = 0. {{neden: İki kuvvet ve bir moment dengesi bağımsızdır}}

? coktan
Düzlemde sabit mafsallı (pimli) bir mesnet kaç bilinmeyen tepki oluşturur?
- 1
* 2
- 3
- 0
- 4
> Her iki yönde ötelemeyi engeller: A_x ve A_y; dönmeye izin verir.

? coktan
Düzlemde ankastre (gömme) bir mesnedin tepkileri hangileridir?
- Yalnızca düşey kuvvet
- Yatay ve düşey kuvvet
* Yatay kuvvet, düşey kuvvet ve moment
- Yalnızca moment
- Yüzeye dik kuvvet ve moment
> Ankastre mesnet hem ötelemeyi hem dönmeyi engeller.

? coktan
Eğik bir yüzey üzerindeki kayıcı (silindirli) mesnedin tepki kuvveti hangi doğrultudadır?
- Daima düşey
- Daima yatay
* Yüzeye dik
- Yüzeye paralel
- Kirişe paralel
> Düzgün yüzey yalnızca kendine dik kuvvet uygulayabilir.

? coktan
Yalnızca iki noktasından kuvvet alan ağırlıksız bir eleman dengedeyse bu kuvvetler için ne söylenebilir?
- Birbirine diktirler.
- Herhangi bir doğrultuda olabilirler.
* Eşit büyüklükte, zıt yönlü ve iki noktayı birleştiren doğru üzerindedirler.
- Paraleldirler ama farklı doğrular üzerindedirler.
- Biri mutlaka sıfırdır.
> İki kuvvet elemanı: kuvvet çifti oluşmaması için kuvvetler aynı doğru üzerinde olmalıdır.

? coktan
Yalnızca üç kuvvetin etkisinde dengede olan bir cisimde, kuvvetler paralel değilse ne olmalıdır?
- Birbirine dik olmalıdır.
- Eşit büyüklükte olmalıdır.
* Etki doğruları tek bir noktada kesişmelidir.
- İkisi aynı doğru üzerinde olmalıdır.
- Toplamları üçüncüye eşit olmalıdır.
> İki kuvvetin kesişme noktasına göre moment sıfır olduğundan üçüncü kuvvet de o noktadan geçmelidir.

? dy
Bir rijit cismin dengesi için yalnızca ΣF = 0 koşulu yeterlidir.
= yanlış
> Cisim ötelenmese bile dönebilir; ΣM = 0 da gerekir.

? dy
Düzlemde bir cismi tutan üç mesnet tepkisinin hepsi paralelse, bilinmeyen sayısı üç olsa bile cisim her yük durumunda dengede kalamaz.
= doğru
> Paralel tepkiler, kendilerine dik yük bileşenini karşılayamaz (uygun olmayan mesnetlenme).

? dy
Kuvvet çifti, moment denkleminde bir kol uzunluğuyla çarpılarak yazılmalıdır.
= yanlış
> Çift zaten bir momenttir; doğrudan (işaretiyle) eklenir.

? klasik
4 m uzunluğundaki bir AB kirişi A'da (x = 0) sabit mafsal, B'de (x = 4 m) kayıcı mesnetle taşınmaktadır. x = 1 m'de 8 kN düşey aşağı yük vardır. Tepkileri bulunuz.
= ΣM_A = 0: 4B_y − 8·1 = 0 ⇒ **B_y = 2 kN**. ΣF_y = 0: **A_y = 6 kN**. ΣF_x = 0: **A_x = 0**. Puanlama: SCD 1, her tepki 1-2. {{neden: A tepkilerini eleyerek B_y için A noktasına moment dengesi yaz ¦ Moment denkleminden B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek ¦ Yatay dış yük olmadığından yatay tepki sıfırdır}}
> Yük A'ya yakın olduğu için A daha büyük tepki taşır.

? klasik
3 m uzunluğundaki bir konsol kirişin serbest ucuna 4 kN düşey aşağı yük etkimektedir. Ankastre mesnet tepkilerini bulunuz.
= A_x = 0; **A_y = 4 kN** (yukarı); M_A − 4·3 = 0 ⇒ **M_A = 12 kN·m** (saat yönünün tersine). Puanlama: kuvvetler 2, moment 3. {{neden: Yatay dış kuvvet olmadığından yatay tepki sıfırdır ¦ Düşey kuvvet dengesinden ankastre düşey tepkisini al ¦ Ankastre noktasına göre moment dengesini yaz ¦ Moment denkleminden ankastre moment tepkisini çek}}
> Ankastre momenti, yükün mesnede göre momentini dengeler.

? klasik
5 m uzunluğundaki basit mesnetli bir kirişin tamamına 4 kN/m düzgün yayılı yük etkimektedir. Tepkileri bulunuz.
= Eşdeğer yük 20 kN, ortada (2,5 m). Simetriden **A_y = B_y = 10 kN**, A_x = 0. Puanlama: eşdeğer yük 2, tepkiler 3.
> Simetrik yükte tepkiler eşittir.

? klasik
6 m uzunluğundaki AB kirişi A'da sabit mafsal, B'de iki yönlü tutabilen bir kayıcı mesnetle (yukarı ve aşağı tepki verebilen) taşınmaktadır. Kirişe yalnızca 12 kN·m'lik saat yönünde bir çift etkimektedir. Tepkileri bulunuz.
= ΣM_A = 0: 6B_y − 12 = 0 ⇒ **B_y = 2 kN (yukarı)**. ΣF_y = 0: **A_y = −2 kN**, yani 2 kN aşağı. A_x = 0. Tepkiler, uygulanan çifti dengeleyen ters yönlü bir çift oluşturur (2 kN × 6 m = 12 kN·m). Puanlama: moment denklemi 2, tepkiler 2, yorum 1. {{neden: A noktasına göre moment dengesine serbest çifti dahil et ¦ Moment denkleminden B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini ters yönde belirle ¦ Yatay dış kuvvet olmadığından A_x sıfırdır}}
> Çiftin kiriş üzerindeki yeri tepkileri değiştirmez.

? klasik
2 m uzunluğundaki bir konsol kirişin tamamına 3 kN/m düzgün yayılı yük etkimektedir. Ankastre mesnet tepkilerini bulunuz.
= Eşdeğer yük 6 kN, mesnetten 1 m uzakta. **A_y = 6 kN**, A_x = 0, **M_A = 6·1 = 6 kN·m** (saat yönünün tersine). Puanlama: eşdeğer yük 2, tepkiler 3.
> Yayılı yükün momenti, alan × alan merkezinin mesnede uzaklığıdır.

? klasik
Bir rijit cisim için serbest cisim diyagramı çizilirken mesnetlerin yerine konan tepkilerin nasıl belirlendiğini açıklayınız; kablo, kayıcı mesnet, mafsal ve ankastre mesnet için örnek veriniz.
= Kural: mesnet bir yönde ötelemeyi engelliyorsa o yönde kuvvet, dönmeyi engelliyorsa moment tepkisi oluşur. Kablo: kablo doğrultusunda çekme (1 bilinmeyen). Kayıcı mesnet: yüzeye dik kuvvet (1). Mafsal: A_x ve A_y (2). Ankastre: A_x, A_y ve M_A (3). Puanlama: kural 2, her mesnet 0,5-1.
> Yönü bilinmeyen tepkiler varsayılan yönle çizilir; negatif sonuç ters yönü gösterir.

## orta

? coktan
8 m uzunluğundaki basit mesnetli bir kirişe A'dan 2 m'de 10 kN ve 5 m'de 6 kN düşey aşağı yük etkiyor. A tepkisi kaç kN'dur?
- 6,25
- 8,00
* 9,75
- 10,00
- 16,00
> ΣM_A: 8B = 20 + 30 ⇒ B = 6,25 kN; A = 16 − 6,25 = 9,75 kN. {{neden: A noktasına göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çek ¦ Toplam düşey yükten B tepkisini çıkar}}

? coktan
6 m uzunluğundaki basit mesnetli bir kirişe A'da sıfır, B'de 3 kN/m olan doğrusal artan yayılı yük etkiyor. B tepkisi kaç kN'dur?
- 3
- 4,5
* 6
- 9
- 4
> Bileşke 9 kN, A'dan 4 m'de. 6B = 9·4 ⇒ B = 6 kN; A = 3 kN. {{neden: A noktasına göre moment dengesini eşdeğer yükle yaz ¦ Moment denkleminden B tepkisini çek ¦ Düşey kuvvet dengesinden A tepkisini çek}}

? coktan
A (x = 0, mafsal) ve B (x = 4 m, kayıcı) mesnetli bir kirişin x = 6 m'deki konsol ucuna 5 kN aşağı yük etkiyor. A tepkisi nedir?
- 2,5 kN yukarı
- 7,5 kN yukarı
* 2,5 kN aşağı
- 5,0 kN aşağı
- 0
> ΣM_A: 4B = 30 ⇒ B = 7,5 kN; A = 5 − 7,5 = −2,5 kN, yani aşağı. {{neden: A noktasına göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çek ¦ Düşey kuvvet dengesinde eksi işaret aşağı yönü gösterir}}

? coktan
Bir konsol kirişin mesnetten 2 m uzağına 10 kN, 4 m uzağına 3 kN düşey aşağı yük etkiyor. Ankastre momentin büyüklüğü kaç kN·m'dir?
- 13
- 26
* 32
- 40
- 52
> M_A = 10·2 + 3·4 = 32 kN·m. {{neden: Ankastre noktasına göre iki yükün momentlerini topla}}

? coktan
3 m uzunluğundaki yatay ağırlıksız bir AB kolu A'da duvara mafsallıdır; B ucu A'nın 4 m yukarısındaki duvar noktasına bir kabloyla bağlıdır. B'ye 1,2 kN yük asılıdır. Kablo kuvveti kaç kN'dur?
- 1,2
- 0,9
* 1,5
- 2,0
- 1,6
> Kablonun düşey bileşeni (4/5)T = 1,2 ⇒ T = 1,5 kN. {{neden: Dik üçgen oranıyla düşey kablo bileşenini yüke eşitle ¦ Denklemden T kablo kuvvetini çek}}

? coktan
Düzlemde bir kirişi tutan mesnet düzenlerinden hangisi statikçe belirli ve uygundur?
- İki kayıcı mesnet (ikisi de düşey tepkili)
- İki sabit mafsal
* Bir sabit mafsal ve bir kayıcı mesnet
- Bir ankastre ve bir sabit mafsal
- Üç düşey kayıcı mesnet
> Mafsal (2) + kayıcı (1) = 3 bilinmeyen; tepkiler paralel veya ortak noktalı değildir.

? dy
İki ucundan mafsallı, ara noktalarına yük etkimeyen ağırlıksız bir çubuk iki kuvvet elemanıdır ve kuvveti yalnızca kendi ekseni boyunca iletir.
= doğru
> İki kuvvet elemanında kuvvet, uçları birleştiren doğru boyuncadır.

? dy
Bir sabit mafsal ve bir ankastre mesnetle tutulan bir kiriş düzlemde statikçe belirlidir.
= yanlış
> 2 + 3 = 5 bilinmeyen vardır; 3 denklemle çözülemez, sistem hiperstatiktir.

? klasik
6 m uzunluğundaki basit mesnetli AB kirişinin 0–3 m aralığında 4 kN/m düzgün yayılı yük, x = 5 m'de 8 kN düşey aşağı tekil yük vardır. Tepkileri bulunuz.
= Yayılı yük 12 kN, x = 1,5 m'de. ΣM_A: 6B_y = 12·1,5 + 8·5 = 58 ⇒ **B_y = 9,67 kN**; **A_y = 20 − 9,67 = 10,33 kN**; A_x = 0. Puanlama: eşdeğer yük 1, moment denklemi 2, tepkiler 2. {{neden: Düzgün yükü alanıyla tekil yüke çevirip ortasına yerleştir ¦ A noktasına göre moment dengesini yaz ¦ Moment denkleminden B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek ¦ Yatay dış yük olmadığından A_x sıfırdır}}
> Sağlama: ΣM_B = −6·10,33 + 12·4,5 + 8·1 = 0. {{neden: Bulunan tepkileri B noktasına göre moment dengesiyle doğrula}}

? klasik
3 m uzunluğundaki bir konsol kiriş A'da ankastredir. Kirişin tamamına 2 kN/m düzgün yayılı yük, serbest ucuna 4 kN düşey aşağı yük ve 5 kN·m'lik saat yönünün tersine bir çift etkimektedir. Mesnet tepkilerini bulunuz.
= Yayılı yük 6 kN, 1,5 m'de. **A_y = 10 kN**, A_x = 0. ΣM_A: M_A − 6·1,5 − 4·3 + 5 = 0 ⇒ **M_A = 16 kN·m** (saat yönünün tersine). Puanlama: A_y 2, moment denklemi 2, işaret 1. {{neden: Düşey ve yatay kuvvet dengesinden ankastre kuvvet tepkilerini yaz ¦ Ankastre noktasına göre yük momentleri ile çifti dengele ¦ Moment denkleminden M_A tepkisini çek}}
> Saat yönünün tersine çift, ankastre momentini azaltır.

? klasik
4 m uzunluğundaki yatay AB kirişi A'da sabit mafsal, B'de 45° eğimli bir yüzeye dayanan kayıcı mesnetle taşınmaktadır; B tepkisi düşeyle 45° yapar ve sola yatıktır. Kirişin ortasına 8 kN düşey yük etkimektedir. Tepkileri bulunuz.
= B = B(−0,7071 i + 0,7071 j). ΣM_A: 0,7071B·4 = 8·2 ⇒ **B = 5,66 kN**. ΣF_x: A_x − 4 = 0 ⇒ **A_x = 4 kN**. ΣF_y: A_y + 4 − 8 = 0 ⇒ **A_y = 4 kN**. Puanlama: B 3, A bileşenleri 2. {{neden: Eğik yüzey tepkisini kosinüs ve sinüsle bileşenlere ayır ¦ Yalnızca düşey B bileşeninin A momentini yük momentine eşitle ¦ Moment denkleminden B tepki büyüklüğünü çek ¦ Yatay kuvvet dengesini B yatay bileşeniyle yaz ¦ Yatay dengeden A_x tepkisini çek ¦ Düşey kuvvet dengesini B düşey bileşeniyle yaz ¦ Düşey dengeden A_y tepkisini çek}}
> Eğik mesnet, düşey yük altında bile mafsalda yatay tepki doğurur.

? klasik
Düşey bir direk A(0, 0) noktasında mafsallı, B(0, 2) m noktasında yalnızca yatay tepki verebilen bir yatakla tutulmaktadır. Direğin üst ucundan çıkan yatay kol üzerinde (3, 2) m noktasına 5 kN düşey yük asılmıştır. Tepkileri bulunuz.
= ΣM_A: −2B_x − 5·3 = 0 ⇒ **B_x = −7,5 kN** (yani 7,5 kN, −x yönünde). ΣF_x: **A_x = 7,5 kN** (+x). ΣF_y: **A_y = 5 kN**. Puanlama: moment denklemi 2, tepkiler 3. {{neden: A noktasına göre moment dengesini yaz ¦ Moment denkleminden B_x tepkisini yönüyle birlikte çek ¦ Yatay kuvvet dengesinden A_x tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek}}
> Yatay tepkiler bir çift oluşturarak yükün devirme momentini (15 kN·m) dengeler.

? klasik
Bir kirişin mesnetleri x = 1 m (sabit mafsal A) ve x = 5 m'de (kayıcı B) bulunmaktadır. Kirişe x = 0'da 4 kN, x = 3 m'de 10 kN, x = 7 m'de 6 kN düşey aşağı yükler etkimektedir. Tepkileri bulunuz.
= ΣM_A: 4B_y + 4·1 − 10·2 − 6·6 = 0 ⇒ 4B_y = 52 ⇒ **B_y = 13 kN**. ΣF_y: **A_y = 20 − 13 = 7 kN**. A_x = 0. Puanlama: işaretli moment 3, tepkiler 2. {{neden: A mesnedinin sol ve sağındaki yüklerin moment işaretlerini ayırarak yaz ¦ Bilinen moment terimlerini toplayıp karşı tarafa geçir ¦ B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek ¦ Yatay dış kuvvet olmadığından A_x sıfırdır}}
> Sol konsoldaki yük A'ya göre ters yönde moment oluşturur.

? klasik
8 m uzunluğundaki basit mesnetli bir kirişe (A mafsal, B kayıcı) A'dan 3 m uzaklıkta, sağ aşağıya yönelen ve yatayla 30° açı yapan 10 kN'luk bir kuvvet etkimektedir. Tepkileri bulunuz.
= F = (8,66 i − 5 j) kN. ΣM_A: 8B_y − 5·3 = 0 ⇒ **B_y = 1,875 kN**. ΣF_y: **A_y = 3,125 kN**. ΣF_x: A_x + 8,66 = 0 ⇒ **A_x = −8,66 kN** (sola). Puanlama: bileşenler 1, tepkiler 4. {{neden: Eğik kuvveti kosinüs ve sinüsle yatay ve düşey bileşenlere ayır ¦ A noktasına göre moment dengesini düşey bileşenle yaz ¦ Moment denkleminden B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek ¦ Yatay kuvvet dengesini yatay kuvvet bileşeniyle yaz ¦ Yatay dengeden A_x tepkisini çek}}
> Yatay bileşeni yalnızca sabit mafsal karşılayabilir.

? klasik
50 kg kütleli, 4 m uzunluğundaki türdeş bir kiriş A ucunda duvara mafsallıdır ve yatay durmaktadır. B ucuna bağlı kablo kirişle 60° açı yaparak duvara doğru yukarı uzanır. Kablo kuvvetini ve mafsal tepkisini bulunuz.
= W = 490,5 N, 2 m'de. Kablo yönü (cos 120°, sin 120°). ΣM_A: T sin 60°·4 = 490,5·2 ⇒ **T = 283,2 N**. ΣF_x: A_x − 283,2·0,5 = 0 ⇒ **A_x = 141,6 N**. ΣF_y: A_y + 283,2·0,866 − 490,5 = 0 ⇒ **A_y = 245,3 N**. Puanlama: moment 2, T 1, tepkiler 2. {{neden: Kablo düşey bileşeninin A momentini ağırlık momentine eşitle ¦ Moment denkleminden T kablo kuvvetini çek ¦ Yatay kuvvet dengesini kablonun yatay bileşeniyle yaz ¦ Yatay dengeden A_x tepkisini çek ¦ Düşey kuvvet dengesini kablo düşey bileşeni ve ağırlıkla yaz ¦ Düşey dengeden A_y tepkisini çek}}
> Kiriş üç kuvvet elemanıdır; A tepkisi, ağırlık doğrultusu ile kablonun kesiştiği noktadan geçer.

## zor

? coktan
6 m uzunluğundaki basit mesnetli kirişe x = 2 m'de 6 kN tekil yük, 3–6 m arasında 2 kN/m düzgün yayılı yük ve 8 kN·m'lik saat yönünde bir çift etkiyor. A tepkisi yaklaşık kaç kN'dur?
- 6,83
- 7,83
* 4,17
- 5,50
- 2,83
> ΣM_A: 6B = 12 + 27 + 8 = 47 ⇒ B = 7,83 kN; A = 12 − 7,83 = 4,17 kN. {{neden: Tekil yük, eşdeğer yayılı yük ve çift momentlerini A etrafında topla ¦ Moment denkleminden B tepkisini çek ¦ Düşey kuvvet dengesinden A tepkisini çek}}

? coktan
A (x = 0, mafsal) ve B (x = 4 m, kayıcı) mesnetli bir kirişin ağırlığı 2 kN olup x = 3 m'den etkiyor. x = 6 m'deki konsol ucuna asılabilecek en büyük P yükü, A'nın kalkmaması koşuluyla kaç kN'dur?
- 0,5
- 2,0
* 1,0
- 3,0
- 1,5
> A_y = 0 sınırında B'ye göre moment: 2·1 = P·2 ⇒ P = 1 kN. {{neden: Kalkma eşiğinde A tepkisini sıfırlayıp B etrafında momentleri eşitle ¦ Moment denkleminden en büyük P yükünü çek}}

? coktan
6 m uzunluğundaki AB kirişi A'da mafsallı, B'de tepkisi (sin 30°, cos 30°) doğrultusunda olan eğik bir kayıcı mesnetle taşınmaktadır. Kirişe x = 2 m ve x = 4 m'de 12'şer kN düşey yük etkimektedir. B tepkisi yaklaşık kaç kN'dur?
- 12,00
- 6,93
* 13,86
- 24,00
- 10,39
> ΣM_A: B cos 30°·6 = 12·2 + 12·4 = 72 ⇒ B = 13,86 kN. {{neden: Eğik tepkinin düşey bileşeniyle A noktasına göre moment dengesi yaz ¦ Moment denkleminden B tepki büyüklüğünü çek}}

? coktan
A'da ankastre L biçimli bir konsolun ucu (2, 3) m noktasındadır ve buraya 5 kN'luk, yatayla 60° açı yapan sağ aşağıya yönelik bir kuvvet etkimektedir. Ankastre momentin büyüklüğü yaklaşık kaç kN·m'dir?
- 8,66
- 7,50
* 16,16
- 1,16
- 18,03
> F = (2,5; −4,33); M = x F_y − y F_x = −8,66 − 7,5 = −16,16 ⇒ M_A = 16,16 kN·m. {{neden: Kuvveti bileşenlere ayırıp düzlemsel moment bağıntısını uygula ¦ Ankastre tepki momenti dış momentle eşit büyüklüktedir}}

? dy
Düzlemde ΣM_A = 0, ΣM_B = 0 ve ΣM_C = 0 denklemleri, A, B ve C aynı doğru üzerinde olsa bile bağımsız bir denklem takımı oluşturur.
= yanlış
> Üç nokta doğrusal ise bu doğruya paralel kuvvet bileşeni hiçbir denklemde yer almaz; denklemler bağımsız olmaz.

? dy
Bir kayıcı mesnedin hesaplanan tepkisi negatif çıkarsa (ve mesnet yalnızca bastırma tepkisi verebiliyorsa) kiriş o mesnetten kalkar ve varsayılan denge geçerli olmaz.
= doğru
> Kayıcı mesnet yalnızca bastırabiliyorsa çekme tepkisi veremez.

? klasik
Bir duvar vincinde 5 m uzunluğundaki yatay AB kolu A'da kolona mafsallıdır. Koldaki C(3, 0) m noktasından kolondaki D(0, 2) m noktasına bir gergi çubuğu bağlıdır. B ucuna 10 kN yük asılıdır; kolun ağırlığı 1,5 kN olup ortasından etkir. Gergi çubuğu kuvvetini ve A tepkilerini bulunuz.
= Gergi yönü C'den D'ye: (−3, 2)/√13 = (−0,8321; 0,5547). ΣM_A: 0,5547T·3 − 10·5 − 1,5·2,5 = 0 ⇒ **T = 32,30 kN**. ΣF_x: A_x − 0,8321·32,30 = 0 ⇒ **A_x = 26,88 kN**. ΣF_y: A_y + 0,5547·32,30 − 11,5 = 0 ⇒ **A_y = −6,42 kN** (yani aşağı). Puanlama: yön 1, T 3, A_x 1, A_y 2. {{neden: Gergi düşey bileşeni ile yüklerin A noktasına momentlerini dengele ¦ Moment denkleminden T gergi kuvvetini çek ¦ Yatay kuvvet dengesini gerginin yatay bileşeniyle yaz ¦ Yatay dengeden A_x tepkisini çek ¦ Düşey kuvvet dengesini gergi düşey bileşeni ve toplam yükle yaz ¦ Düşey dengeden A_y tepkisini çek}}
> Gergi yükün ötesinde değil arasında bağlandığı için T büyük çıkar ve A'da aşağı tepki gerekir.

? klasik
5 m uzunluğundaki bir merdivenin alt ucu A düzgün zemindedir ve duvardan 3 m uzaktadır; üst ucu B düzgün duvara dayalıdır (yükseklik 4 m). Alt uç, duvara doğru çeken yatay bir iple tutulmaktadır. Merdivenin ağırlığı 200 N (ortasında), merdivende alttan 3/4 uzaklıkta 800 N'luk bir kişi vardır. Duvar tepkisini, zemin tepkisini ve ip kuvvetini bulunuz.
= A orijin, duvar x = −3 m. Ağırlık (−1,5; 2), kişi (−2,25; 3). ΣM_A: −4N_B + 200·1,5 + 800·2,25 = 0 ⇒ **N_B = 525 N**. ΣF_y: **N_A = 1000 N**. ΣF_x: **T = 525 N**. Puanlama: SCD 2, moment 3, diğerleri 2. {{neden: Oranlama ile ağırlık ve kişinin koordinatlarını belirle ¦ A noktasına göre duvar tepkisi ve ağırlık momentlerini dengele ¦ Moment denkleminden N_B duvar tepkisini çek ¦ Düşey kuvvet dengesinden N_A zemin tepkisini çek ¦ Yatay kuvvet dengesinden ip kuvvetini duvar tepkisine eşitle}}
> Duvar ve zemin düzgün olduğundan yatay dengeyi ip sağlar.

? klasik
8 m uzunluğundaki bir kiriş A'da (x = 0) mafsal, B'de (x = 6 m) kayıcı mesnetlidir. 0–6 m aralığında A'da sıfır, B'de 6 kN/m olan doğrusal artan yük ve x = 8 m'deki konsol ucunda 5 kN tekil yük vardır. Tepkileri bulunuz.
= Üçgen yük 18 kN, x = 4 m'de. ΣM_A: 6B_y = 18·4 + 5·8 = 112 ⇒ **B_y = 18,67 kN**. **A_y = 23 − 18,67 = 4,33 kN**. A_x = 0. Puanlama: eşdeğer yük 2, moment 3, tepkiler 2. {{neden: Üçgen alanıyla bileşkeyi bulup ağırlık merkezine yerleştir ¦ A noktasına göre moment dengesini yaz ¦ Moment denkleminden B_y tepkisini çek ¦ Düşey kuvvet dengesinden A_y tepkisini çek ¦ Yatay dış kuvvet olmadığından A_x sıfırdır}}
> Konsol yükü B'nin tepkisini artırıp A'nınkini azaltır.

? klasik
4 m uzunluğunda, 300 N ağırlığındaki türdeş bir çubuğun alt ucu A düzgün zemindedir ve yatay bir iple tutulmaktadır. Çubuk, A'dan 3 m uzaklıktaki C noktasında düzgün bir köşeye (kenara) dayanmaktadır ve yatayla 30° açı yapmaktadır. Köşe tepkisini, zemin tepkisini ve ip kuvvetini bulunuz.
= Köşe tepkisi çubuğa diktir: N_C(−sin 30°, cos 30°). Ağırlık A'dan 2 m'de, yatay kolu 2 cos 30° = 1,732 m. ΣM_A: N_C·3 − 300·1,732 = 0 ⇒ **N_C = 173,2 N**. ΣF_y: N_A + 173,2·0,866 − 300 = 0 ⇒ **N_A = 150 N**. ΣF_x: T − 173,2·0,5 = 0 ⇒ **T = 86,6 N**. Puanlama: tepki doğrultusu 2, moment 2, diğerleri 3. {{neden:  ¦ A noktasına göre N_C ve ağırlık momentlerini dengele ¦ Moment denkleminden N_C köşe tepkisini çek ¦ Düşey kuvvet dengesini N_C düşey bileşeniyle yaz ¦ Düşey dengeden N_A zemin tepkisini çek ¦ Yatay kuvvet dengesini N_C yatay bileşeniyle yaz ¦ Yatay dengeden T ip kuvvetini çek}}
> Köşe tepkisi çubuğa dik olduğundan A'ya göre kolu doğrudan AC uzunluğudur.

? klasik
3 m uzunluğunda, 400 N ağırlığındaki yatay türdeş bir çubuk A ucunda mafsallıdır; B ucundan çıkan ip yatayla 45° açı yaparak sol yukarıya uzanır. İp kuvvetini ve A tepkisini bulunuz. Üç kuvvetin ortak noktalı olduğunu gösteriniz.
= ΣM_A: T sin 45°·3 = 400·1,5 ⇒ **T = 282,8 N**. ΣF_x: A_x − 282,8·0,7071 = 0 ⇒ **A_x = 200 N**; ΣF_y: A_y + 200 − 400 = 0 ⇒ **A_y = 200 N**. Ortak nokta: ağırlık doğrusu x = 1,5 m; ip doğrusu B(3, 0)'dan 135° yönünde, x = 1,5'te y = 1,5. A tepkisi (200, 200) yönünde, A'dan 45° ile çıkar ve (1,5; 1,5)'ten geçer. Üç kuvvet (1,5; 1,5) noktasında kesişir. Puanlama: T 2, A 2, ortak nokta 3. {{neden: İpin düşey bileşeninin A momentini ağırlık momentine eşitle ¦ Moment denkleminden T ip kuvvetini çek ¦ Yatay kuvvet dengesini ipin yatay bileşeniyle yaz ¦ Yatay dengeden A_x tepkisini çek ¦ Düşey kuvvet dengesini ip düşey bileşeni ve ağırlıkla yaz ¦ Düşey dengeden A_y tepkisini çek ¦ Türdeş çubuğun ağırlık etki doğrusunu orta noktadan çiz ¦ İp etki doğrusunun ağırlık doğrusuyla kesişim noktasını belirle}}
> Üç kuvvet elemanı özelliği, A tepkisinin doğrultusunu çözüm yapmadan verir.

? klasik
Bir mobil vincin ön tekerlekleri A'da (x = 0), arka tekerlekleri B'de (x = −2,5 m) bulunmaktadır. Vincin ağırlığı 30 kN olup x = −1 m'den etkir. Bom ucundaki yük x = +4 m'dedir. Devrilmeye karşı en az 1,5 güvenlik katsayısı istenirse (yani devirici moment, dengeleyici momentin en fazla 1/1,5'i olmalı) kaldırılabilecek en büyük yük nedir?
= Devrilme A etrafındadır. Dengeleyici moment 30·1 = 30 kN·m. Devirici moment P·4 ≤ 30/1,5 = 20 kN·m ⇒ **P_max = 5 kN**. (Güvenlik katsayısı olmadan sınır 30/4 = 7,5 kN olurdu.) Puanlama: devrilme noktası 2, momentler 2, güvenlik katsayısı 2, sonuç 1. {{neden: Vincin ağırlığını ön tekerleğe uzaklığıyla çarp ¦ Güvenlik katsayısı koşuluyla devirici momenti sınırla ¦ Eşitsizlikten en büyük P yükünü çek ¦ }}
> Devrilme eşiğinde arka tekerlek tepkisi sıfırdır.

? klasik
Düzlemde bir cisim için "statikçe belirli", "statikçe belirsiz" ve "uygun olmayan mesnetlenme" kavramlarını birer örnekle açıklayınız.
= Statikçe belirli: bilinmeyen sayısı 3 ve tepkiler uygun (örneğin mafsal + kayıcı mesnetli basit kiriş); tüm tepkiler 3 denklemle bulunur. Statikçe belirsiz: bilinmeyen sayısı 3'ten fazla (örneğin iki ucu ankastre kiriş, 6 bilinmeyen); ek şekil değiştirme denklemleri gerekir. Uygun olmayan mesnetlenme: bilinmeyen sayısı yeterli olsa da tepkiler paralel (üç düşey kayıcı mesnet; yatay yük karşılanamaz) veya ortak noktalıdır (tepkilerin hepsi bir noktadan geçer; o nokta etrafındaki moment karşılanamaz). Puanlama: her kavram ve örnek 2, ek açıklama 1.
> Bilinmeyen sayısını saymak yeterli değildir; mesnetlerin geometrisi de incelenmelidir.
