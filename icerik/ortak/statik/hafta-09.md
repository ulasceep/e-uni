# 9. Hafta: Çerçeveler, Makineler ve Üç Mafsallı Sistemler

## kolay

? coktan
Çerçeveyi kafesten ayıran temel özellik nedir?
- Çerçevede mafsal bulunmaz.
* Çerçevede en az bir çok kuvvet elemanı bulunur.
- Çerçevede bütün elemanlar iki kuvvet elemanıdır.
- Çerçeve yalnızca uzayda tanımlanır.
- Çerçevede yükler yalnızca düğümlere etkir.
> Çok kuvvet elemanları eğilme de taşır; kafes çubukları yalnızca eksenel kuvvet taşır.

? coktan
İki elemanın birleştiği bir mafsalda, elemanlara etkiyen mafsal kuvvetleri arasındaki ilişki nedir?
- Aynı yönde ve eşittir.
* Eşit büyüklükte ve zıt yönlüdür.
- Biri diğerinin iki katıdır.
- Birbirine diktir.
- Bağımsızdır.
> Newton'un üçüncü yasası (etki-tepki).

? coktan
Üç mafsallı bir çerçevede kaç dış tepki bilinmeyeni vardır?
- 2
- 3
* 4
- 5
- 6
> İki zemin mafsalının her biri iki tepki verir: A_x, A_y, C_x, C_y.

? coktan
Bir pensenin sapına mafsaldan 120 mm uzakta 50 N kuvvet uygulanıyor; çene mafsaldan 30 mm uzakta. Kavranan cisme uygulanan kuvvet kaç N'dur?
- 12,5
- 50
* 200
- 150
- 250
> 50·120 = F·30 ⇒ F = 200 N. {{neden: Mafsala göre moment dengesini yaz ¦ Denklemden F kuvvetini yalnız bırak}}

? coktan
Gerber kirişinde iç mafsal hangi ek koşulu sağlar?
- Mafsalda kesme kuvveti sıfırdır.
* Mafsalda eğilme momenti sıfırdır.
- Mafsalda çökme sıfırdır.
- Mafsalda normal kuvvet sıfırdır.
- Mafsalda tepki kuvveti sıfırdır.
> Mafsal dönmeye izin verir, moment iletemez.

? coktan
Mekanik avantaj nasıl tanımlanır?
- Giriş kuvveti / çıkış kuvveti
* Çıkış kuvveti / giriş kuvveti
- Çıkış kuvveti − giriş kuvveti
- Giriş kolu × çıkış kolu
- Çıkış momenti / giriş momenti
> Bir makinenin kuvveti kaç kat büyüttüğünü gösterir.

? dy
Tüm yapının serbest cisim diyagramında elemanlar arasındaki mafsal kuvvetleri gösterilmez.
= doğru
> Bu kuvvetler iç kuvvettir ve çiftler hâlinde birbirini götürür.

? dy
Biçimi L harfine benzeyen bir eleman hiçbir durumda iki kuvvet elemanı olamaz.
= yanlış
> Yalnızca iki noktadan kuvvet alıyorsa biçimi ne olursa olsun iki kuvvet elemanıdır; kuvvet iki noktayı birleştiren doğru boyuncadır.

? dy
Gerber kirişlerinde önce taşınan parça çözülür ve mafsal kuvveti taşıyan parçaya yük olarak aktarılır.
= doğru
> Taşınan parça, kendi mesnedi ve mafsal ile basit kiriş gibi çözülebilir.

? klasik
Çerçeve ve makinelerin analizinde izlenen genel adımları yazınız.
= (1) Tüm yapının SCD'si çizilir; mümkünse dış tepkiler bulunur. (2) Yapı elemanlarına ayrılır, her elemanın SCD'si çizilir. (3) İki kuvvet elemanları belirlenir (tek bilinmeyen, doğrultusu bilinir). (4) Mafsal kuvvetleri etki-tepki ilkesine göre iki elemanda zıt yönlü çizilir. (5) Her çok kuvvet elemanı için üç denge denklemi yazılır, en az bilinmeyenli elemandan başlanır. (6) Kullanılmayan bir denklemle sağlama yapılır. Puanlama: her adım 1.
> Makinelerde amaç genellikle giriş ve çıkış kuvvetleri arasındaki ilişkidir.

? klasik
Bir fren pedalı O noktasında mafsallıdır. Sürücü O'dan 0,28 m uzakta pedala dik 250 N kuvvet uygular. İtme çubuğu O'dan 0,07 m uzakta pedal koluna dik bağlıdır. Çubuktaki kuvveti ve mekanik avantajı bulunuz.
= ΣM_O = 0: 250·0,28 = F·0,07 ⇒ **F = 1000 N**. Mekanik avantaj = 1000/250 = **4**. Puanlama: moment denklemi 3, sonuç 1, mekanik avantaj 1. {{neden: O mafsalına göre moment dengesini yaz ¦ Moment denkleminden F'yi yalnız bırak ¦ Çıkış kuvvetini giriş kuvvetine böl}}
> Kol oranı 0,28/0,07 = 4'tür.

? klasik
Gerber kirişinde A (x = 0) sabit mafsal, B (x = 4 m) kayıcı mesnet, C (x = 6 m) iç mafsal, D (x = 10 m) kayıcı mesnettir. x = 8 m'de 8 kN tekil yük ve A–B arasında 3 kN/m düzgün yayılı yük vardır. Tepkileri bulunuz.
= Taşınan CD (4 m, yük ortada): **C mafsal kuvveti = D = 4 kN**. Taşıyan ABC: 12 kN (x = 2), C'de 4 kN aşağı (x = 6). ΣM_A: 4B − 12·2 − 4·6 = 0 ⇒ **B = 12 kN**; **A = 16 − 12 = 4 kN**. Puanlama: taşınan parça 2, taşıyan parça 3. {{neden: Simetrik yükü CD'nin iki ucuna eşit böl ¦ Yayılı yük bileşkesini ve C tepkisini ABC'ye aktar ¦ ABC parçasında A'ya göre moment dengesini yaz ¦ Moment denkleminden B tepkisini yalnız bırak ¦ ABC'de düşey kuvvet dengesinden A'yı çek}}
> Sağlama: 4 + 12 + 4 = 20 kN = 12 + 8. {{neden: Toplam tepkiyi toplam dış yükle karşılaştır}}

? klasik
İki kollu bir merdivenin kolları AB ve AC tepede A(0, 3) m'de mafsallıdır; ayaklar B(−1, 0) ve C(1, 0) m'de düzgün zemine basar. Kollar 1 m yükseklikte yatay bir iple birbirine bağlıdır. Tepe mafsalına 600 N yük asılmıştır. Zemin tepkilerini ve ip kuvvetini bulunuz.
= Simetriden **B_y = C_y = 300 N**. AC kolu: ip E(2/3; 1) noktasında −x yönünde T. A'ya göre moment: C_y·1 − (1 − 3)(−T) = 0 ⇒ 300 − 2T = 0 ⇒ **T = 150 N**. Puanlama: zemin tepkileri 2, moment denklemi 3. {{neden:  ¦ A tepkisini elemek için AC'de A'ya göre moment al ¦ C_y değerini yerine koyup terimleri düzenle ¦ Denklemden T ip kuvvetini yalnız bırak}}
> Tepedeki yükün hangi kola verildiği, yüksüz kolun moment denklemini değiştirmez.

? klasik
Üç mafsallı bir sistemde dördüncü denklemin nereden geldiğini açıklayınız. Düşey yükler altında mesnetlerde neden yatay tepki oluşur?
= Dış tepki sayısı 4 (A_x, A_y, C_x, C_y), tüm yapı için denklem sayısı 3'tür. Dördüncü denklem, tepe mafsalının moment iletmemesinden gelir: yapı mafsaldan ayrılır ve parçalardan biri için mafsala göre moment sıfır yazılır. Düşey yük altında her parça mafsal etrafında dönmeye çalışır; bu dönmeyi engelleyen moment, mesnetteki düşey tepkinin yanı sıra yatay tepkinin de mafsala göre momentiyle sağlanır. Bu nedenle mesnetlerde içe doğru yatay itki oluşur (kemer etkisi). Puanlama: dördüncü denklem 3, yatay itki 2.
> Yatay itki, açıklıktaki eğilme momentlerini azaltır.

? klasik
Bir kaldıraç B noktasında mafsallıdır. A ucu B'nin 0,4 m solundadır ve buraya 200 N düşey aşağı kuvvet uygulanmaktadır. Kaldıraç kolunun C noktası B'nin 0,15 m yukarısındadır ve buraya yatay bir bağlantı çubuğu (CD) bağlıdır. Bağlantı çubuğundaki kuvveti bulunuz.
= ΣM_B = 0: 200·0,4 = F_CD·0,15 ⇒ **F_CD = 533,3 N**. Puanlama: moment kolları 2, denklem 2, sonuç 1. {{neden: B mafsalına göre moment dengesini yaz ¦ Moment denkleminden F_CD'yi yalnız bırak}}
> Yatay kuvvetin B'ye göre kolu düşey uzaklık (0,15 m) olur.

## orta

? coktan
AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. Her iki elemanın ortasına 12'şer kN düşey yük etkiyor. A'daki yatay tepki kaç kN'dur?
- 0
- 2,25
* 4,5
- 9,0
- 12,0
> Simetriden A_y = 12 kN; AB'de B'ye göre moment: 12·3 − 4A_x − 12·1,5 = 0 ⇒ A_x = 4,5 kN. {{neden:  ¦ B mafsal kuvvetini elemek için B'ye göre moment al ¦ Moment denkleminden A_x'i yalnız bırak}}

? coktan
AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. Yalnızca AB'nin ortasına, (1,5; 2) m noktasına 12 kN düşey aşağı yük etkiyor. C'deki düşey tepki kaç kN'dur?
- 9
- 6
* 3
- 12
- 4,5
> BC iki kuvvet elemanıdır; A'ya göre moment: 6C_y = 18 ⇒ C_y = 3 kN (C_x = −2,25 kN). {{neden: Tüm yapıda A'ya göre moment dengesini yaz ¦ Moment denkleminden C_y'yi yalnız bırak}}

? coktan
Gerber kirişinde A ankastre (x = 0), B iç mafsal (x = 3 m), C kayıcı mesnet (x = 7 m). B–C arasında 2 kN/m yayılı yük ve x = 1,5 m'de 5 kN yük vardır. Ankastre moment kaç kN·m'dir?
- 7,5
- 12,0
* 19,5
- 27,5
- 15,5
> BC: B'de 4 kN. AB: M_A = 5·1,5 + 4·3 = 19,5 kN·m. {{neden: AB parçasında A'ya göre moment dengesini yaz}}

? coktan
İki kollu merdivende (A(0, 3) tepe, B(−1, 0) ve C(1, 0) ayaklar, ip 1 m yükseklikte) AB kolu üzerindeki (−0,5; 1,5) m noktasına 900 N yük etkiyor. İp kuvveti kaç N'dur?
- 225,0
- 150,0
* 112,5
- 450,0
- 300,0
> ΣM_B: 2C_y = 900·0,5 ⇒ C_y = 225 N. AC kolunda A'ya göre: 225·1 − 2T = 0 ⇒ T = 112,5 N. {{neden: Tüm merdivende B'ye göre moment dengesini yaz ¦ C_y'yi bulup AC'de A'ya göre moment al ¦ Moment denkleminden T'yi yalnız bırak}}

? coktan
Bir pensenin sapına mafsaldan 150 mm uzakta 80 N uygulanıyor, çene mafsaldan 25 mm uzakta. Bir koldaki mafsal kuvveti kaç N'dur?
- 480
- 400
* 560
- 80
- 640
> Çene kuvveti 80·150/25 = 480 N; sap ve çene kuvvetleri mafsalın iki yanında aynı yönde olduğundan mafsal 480 + 80 = 560 N taşır.

? coktan
Yatay ABC kirişi A(0, 0)'da duvara mafsallı, B(2, 0)'dan D(0, −2)'ye bir dikmeyle desteklidir. C(4, 0)'daki sürtünmesiz makaradan geçen kablonun bir ucuna 2 kN yük asılı, diğer ucu yatay olarak duvara bağlıdır. Dikme kuvveti kaç kN'dur?
- 2,83
- 4,00
* 5,66
- 8,00
- 2,00
> Makara kirişe C'de (−2, −2) kN uygular. ΣM_A: 2·0,7071F = 4·2 ⇒ F = 5,66 kN. {{neden: A tepkisini elemek için A'ya göre moment al ¦ Moment denkleminden F dikme kuvvetini çek}}

? dy
Üç mafsallı bir çerçevede bir eleman yüksüz ise, diğer mesnedin tepki doğrultusu bu elemanın iki mafsalını birleştiren doğru boyuncadır.
= doğru
> Yüksüz eleman iki kuvvet elemanıdır.

? dy
Bir makinenin mekanik avantajı, sürtünme olmasa bile her zaman 1'den büyüktür.
= yanlış
> Hızı veya hareket mesafesini artırmak için tasarlanmış makinelerde (örneğin bazı kaldıraçlarda) mekanik avantaj 1'den küçük olabilir.

? klasik
AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. AB elemanının ortasına (1,5; 2) m noktasında +x yönünde 6 kN yatay kuvvet etkiyor; BC yüksüzdür. Mesnet tepkilerini ve B mafsal kuvvetini bulunuz.
= BC iki kuvvet elemanı: C tepkisi F_C(−0,6; 0,8). Tüm yapı, A'ya göre: 6·0,8F_C − 2·6 = 0 ⇒ F_C = 2,5 kN ⇒ **C_x = −1,5 kN, C_y = 2,0 kN**. ΣF_x: A_x + 6 − 1,5 = 0 ⇒ **A_x = −4,5 kN**; ΣF_y: **A_y = −2,0 kN** (aşağı). B'de AB'ye etkiyen kuvvet C tepkisine eşittir: **(−1,5; 2,0) kN**. Puanlama: iki kuvvet gözlemi 2, moment 2, tepkiler 2, B kuvveti 1. {{neden: C tepkisini BC doğrultusunda bileşenlere ayır ¦ A tepkisini elemek için A'ya göre moment al ¦ Moment denkleminden F_C'yi yalnız bırak ¦ F_C'yi birim vektör bileşenleriyle çarp ¦ Tüm yapıda yatay kuvvet dengesini yaz ¦ Yatay dengeden A_x'i yalnız bırak ¦ Tüm yapıda düşey kuvvet dengesinden A_y'yi çek}}
> Yatay yük, A'da aşağı doğru (çekme) tepki doğurur.

? klasik
Üç mafsallı bir portal çerçevede sol parça A(0, 0)'dan (0, 4)'e kolon ve B(3, 4)'e kiriş; sağ parça B'den (6, 4)'e kiriş ve C(6, 0)'a kolondur. Her iki kirişin ortasına ((1,5; 4) ve (4,5; 4)) 6'şar kN düşey yük etkiyor. Tepkileri ve B mafsal kuvvetini bulunuz.
= Simetriden **A_y = C_y = 6 kN**; B'de düşey kuvvet sıfır. Sol parça, B'ye göre moment (A'nın B'ye göre konumu (−3, −4)): (−3)(6) − (−4)(A_x) + (−1,5)(−6) = 0 ⇒ −18 + 4A_x + 9 = 0 ⇒ **A_x = 2,25 kN**; **C_x = −2,25 kN**. B'de sol parçaya etkiyen kuvvet **(−2,25; 0) kN**. Puanlama: simetri 2, moment 3, sonuç 2. {{neden: B'ye göre moment denklemindeki çarpımları aç ¦ Denklemden A_x'i yalnız bırak ¦ Yatay kuvvet dengesinden C_x'i çek}}
> Yatay itki kolonları içe doğru iter.

? klasik
Üç mafsallı bir çerçevede A(0, 0) ve C(8, 2) m zemin mafsalları, B(4, 5) m tepe mafsalıdır. AB üzerindeki (2; 2,5) m noktasına 10 kN, BC üzerindeki (6; 3,5) m noktasına 8 kN düşey yük etkiyor. Tepkileri bulunuz.
= Tüm yapı, A'ya göre: 8C_y − 2C_x − 10·2 − 8·6 = 0. BC parçası, B'ye göre (C'nin B'ye göre konumu (4, −3), yükün (2, −1,5)): 4C_y − (−3)C_x − 8·2 = 0 ⇒ 4C_y + 3C_x = 16. İlk denklem: 8C_y − 2C_x = 68. Çözüm: **C_x = −4,5 kN, C_y = 7,375 kN**. ΣF: **A_x = 4,5 kN, A_y = 10,625 kN**. Puanlama: iki moment denklemi 4, çözüm 2, A tepkileri 1. {{neden: BC parçasındaki moment denklemini düzenle ¦ Tüm yapının A'ya göre moment denklemini düzenle ¦ İki bilinmeyenli doğrusal denklem sistemini çöz ¦ Tüm yapıda yatay ve düşey kuvvet dengesini yaz}}
> Mesnetler farklı yükseklikte olduğunda yatay tepki de tüm yapının moment denklemine girer.

? klasik
İki kollu merdivende tepe A(0, 3) m, ayaklar B(−1, 0) ve C(1, 0) m (düzgün zemin), ip D(−2/3; 1) ile E(2/3; 1) arasındadır. AB kolu üzerinde (−0,5; 1,5) m noktasına 900 N yük etkiyor. Zemin tepkilerini, ip kuvvetini ve A mafsalında AB'ye etkiyen kuvveti bulunuz.
= Tüm yapı, B'ye göre: 2C_y − 900·0,5 = 0 ⇒ **C_y = 225 N**; **B_y = 675 N**. AC kolu, A'ya göre: 225·1 − 2T = 0 ⇒ **T = 112,5 N**. AC'de: A'daki kuvvet (112,5; −225) N. Etki-tepki: AB'ye A'da **(−112,5; 225) N**. Sağlama (AB): ΣF_x: 112,5 − 112,5 = 0; ΣF_y: 675 − 900 + 225 = 0 ✓. Puanlama: tepkiler 2, ip 2, mafsal 2, sağlama 1. {{neden: B tepkisini elemek için B'ye göre moment al ¦ Moment denkleminden C_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden B_y'yi çek ¦ A mafsal kuvvetini elemek için A'ya göre moment al ¦ Moment denkleminden T'yi yalnız bırak ¦ AB kolunda yatay kuvvet dengesini doğrula ¦ AB kolunda düşey kuvvet dengesini doğrula}}
> Yüklü kolun ayağı daha büyük tepki alır.

? klasik
Bileşik bir kesicide iki kademeli kaldıraç vardır: birinci kademede giriş kuvveti mafsaldan 200 mm, çıkış 40 mm uzaktadır; birinci kademenin çıkışı ikinci kademede mafsaldan 60 mm uzaklığa uygulanır ve ikinci kademenin çıkışı mafsaldan 20 mm uzaktadır. Sapa 50 N uygulanırsa kesme ağzındaki kuvvet nedir?
= Birinci kademe: 50·200/40 = 250 N. İkinci kademe: 250·60/20 = **750 N**. Toplam mekanik avantaj (200/40)·(60/20) = **15**. Puanlama: her kademe 2, toplam 1. {{neden: Her kademede moment oranıyla çıkış kuvvetini aktar ¦ İki kademenin mekanik avantajlarını çarp}}
> Kademeli makinelerde mekanik avantajlar çarpılır.

? klasik
Bir Gerber kirişinde A (x = 0) sabit mafsal, C (x = 6 m) kayıcı mesnet, D (x = 8 m) iç mafsal, E (x = 12 m) kayıcı mesnettir. D–E arasında 3 kN/m yayılı yük ve x = 2 m'de 9 kN yük vardır. Tepkileri bulunuz.
= DE: toplam 12 kN, ortada ⇒ **D = E = 6 kN**. ACD: 9 kN (x = 2), D'de 6 kN (x = 8). ΣM_A: 6C − 9·2 − 6·8 = 0 ⇒ **C = 11 kN**; **A = 15 − 11 = 4 kN**. Puanlama: DE 2, ACD 3. {{neden: DE üzerindeki yayılı yükün bileşkesini al ¦ Simetrik yükü D ve E'ye eşit böl ¦ D mafsal kuvvetini ACD parçasına aşağı yönlü aktar ¦ ACD parçasında A'ya göre moment dengesini yaz ¦ Moment denkleminden C tepkisini yalnız bırak ¦ ACD'de düşey kuvvet dengesinden A'yı çek}}
> Konsol ucundaki mafsal yükü C tepkisini artırır.

? klasik
Bir çerçevede bir mafsala üç eleman bağlıdır. Bu durumda mafsal kuvvetlerini doğru göstermek için ne yapılmalıdır? Açıklayınız.
= Pim (mafsal bulonu) ayrı bir cisim olarak ele alınır. Her eleman pime bir kuvvet uygular (bilinmeyen bileşenleriyle), pim de her elemana eşit ve zıt kuvvet uygular. Mafsala dış yük etkiyorsa bu yük pime verilir. Pimin dengesi için iki denklem (ΣF_x, ΣF_y) yazılır. Bu yaklaşım, kuvvetlerin hangi elemana ait olduğu konusundaki karışıklığı ve etki-tepki hatalarını önler. Puanlama: pim cismi 2, kuvvet gösterimi 2, denge 1.
> İki elemanlı mafsallarda pimi ayrı ele almaya gerek yoktur.

## zor

? coktan
Üç mafsallı çerçevede A(0, 0), C(8, 2) m zemin mafsalları, B(4, 5) m tepe mafsalıdır. AB üzerindeki (2; 2,5) m'ye 10 kN, BC üzerindeki (6; 3,5) m'ye 8 kN düşey yük etkiyor. A'daki yatay tepki kaç kN'dur?
- 2,25
- 3,50
* 4,50
- 6,00
- 10,63
> İki moment denkleminin çözümünden C_x = −4,5 kN, A_x = 4,5 kN.

? coktan
Portal üç mafsallı çerçevede (sol parça A(0, 0)–(0, 4)–B(3, 4), sağ parça B–(6, 4)–C(6, 0)) sol kirişe 6 kN (x = 1,5'te) ve sol üst köşeye +x yönünde 3 kN etkiyor. C'deki düşey tepki kaç kN'dur?
- 2,5
- 3,0
* 3,5
- 4,375
- 6,0
> Sağ parça iki kuvvet elemanıdır; A'ya göre moment: 4,8F_C = 9 + 12 ⇒ F_C = 4,375 kN, C_y = 0,8·4,375 = 3,5 kN. {{neden: A'ya göre moment dengesinde F_C bileşenlerini yaz ¦ F_C'yi çözüp düşey bileşenini al}}

? coktan
İki kollu merdivende tepe yükü 600 N iken ip, 1 m yerine 2 m yüksekliğe (aynı merdiven: A(0, 3), B(−1, 0), C(1, 0)) taşınırsa ip kuvveti ne olur?
- 150 N
- 75 N
* 300 N
- 100 N
- 600 N
> AC kolunda A'ya göre: C_y·1 = T·(3 − 2) ⇒ T = 300 N. İp tepeye yaklaştıkça kolu kısalır, kuvveti artar. {{neden: Yeni ip yüksekliğiyle A'ya göre moment dengesini yaz ¦ C_y değerini yerine koyup T'yi yalnız bırak}}

? coktan
Bir pensede saplara 100 N uygulanıyor; sap kolu 100 mm. Çenede 25 mm uzaklıkta kavranan tel, çeneye kesme için 500 N direnç gösterebiliyor. Teli kesmek için sapa en az ne kadar kuvvet uygulanmalıdır?
- 100 N
- 500 N
* 125 N
- 250 N
- 2000 N
> F_sap·100 = 500·25 ⇒ F_sap = 125 N. {{neden: Mafsala göre moment dengesini yaz ¦ Denklemden F_sap kuvvetini yalnız bırak}}

? dy
Üç mafsallı bir sistemde tepe mafsalı kaldırılıp yerine rijit bir birleşim konursa, sistem dış tepkiler bakımından statikçe belirsiz olur.
= doğru
> Dört dış tepki için üç denklem kalır; mafsalın sağladığı ek denklem kaybolur.

? dy
Bir makara ve aksı birlikte tek bir cisim olarak alındığında, kablo gerilmelerinin makara yarıçapı ile oluşturduğu momentler aks tepkisini değiştirir.
= yanlış
> Sürtünmesiz makarada iki kol eşit gerilmelidir; aks tepkisi yalnızca kablo kuvvetlerinin vektörel toplamına eşittir, yarıçap tepkiyi değiştirmez.

? klasik
AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. AB elemanının ortasına (1,5; 2) m noktasında 12 kN düşey, BC elemanının ortasına (4,5; 2) m noktasında +x yönünde 6 kN yatay yük etkiyor. Tepkileri bulunuz.
= Tüm yapı, A'ya göre: 6C_y − 12·1,5 − 2·6 = 0 ⇒ **C_y = 5 kN**; ΣF_y: **A_y = 7 kN**. AB parçası, B'ye göre (A'nın konumu (−3, −4), yük (−1,5; −2)): (−3)(7) − (−4)A_x + (−1,5)(−12) = 0 ⇒ −21 + 4A_x + 18 = 0 ⇒ **A_x = 0,75 kN**; ΣF_x (tüm yapı): 0,75 + 6 + C_x = 0 ⇒ **C_x = −6,75 kN**. Puanlama: tüm yapı 2, parça denklemi 3, sonuçlar 2. {{neden: A tepkisini elemek için A'ya göre moment al ¦ Moment denkleminden C_y'yi yalnız bırak ¦ Düşey kuvvet dengesinden A_y'yi çek ¦ B mafsal kuvvetini elemek için B'ye göre moment al ¦ Moment denklemindeki çarpımları aç ¦ Denklemden A_x'i yalnız bırak ¦ Tüm yapıda yatay kuvvet dengesini yaz ¦ Yatay dengeden C_x'i yalnız bırak}}
> Burada hiçbir eleman iki kuvvet elemanı değildir; dördüncü denklem tepe mafsalından gelir.

? klasik
Bir Gerber kirişi A'da ankastredir (x = 0); B'de (x = 3 m) iç mafsal, C'de (x = 7 m) kayıcı mesnet vardır. B–C arasında 2 kN/m yayılı yük, x = 1,5 m'de 5 kN tekil yük vardır. Bütün tepkileri bulunuz ve iç mafsalda momentin sıfır olduğunu gösteriniz.
= BC (4 m, 8 kN): **B mafsal kuvveti = C = 4 kN**. AB: yükler 5 kN (x = 1,5) ve 4 kN (x = 3). **A_y = 9 kN**, **M_A = 5·1,5 + 4·3 = 19,5 kN·m** (saat yönünün tersine). B'de moment (AB'nin sol tarafı): M_B = −M_A + A_y·3 − 5·1,5 = −19,5 + 27 − 7,5 = 0 ✓. Puanlama: BC 2, AB 3, mafsal kontrolü 2. {{neden: Simetrik yayılı yükü B ve C'ye eşit böl ¦ B mafsal kuvvetini AB parçasına aşağı yönlü aktar ¦ AB'de düşey kuvvet ve A'ya göre moment dengesini yaz ¦ B'ye göre moment alıp sıfır çıktığını doğrula}}
> Bu kiriş, bir konsol ile ona asılı basit bir kirişten oluşur.

? klasik
Yatay ABC kirişi A(0, 0)'da duvara mafsallıdır; B(2, 0) m'den D(0, −2) m'ye bir dikmeyle desteklidir. C(4, 0) m'deki sürtünmesiz makaradan geçen kablonun bir ucunda 2 kN yük düşey asılıdır; diğer ucu makaradan düşey aşağı inip zemine bağlanmıştır. Dikme kuvvetini ve A tepkisini bulunuz. Kablonun bu ucu yatay olarak duvara bağlansaydı dikme kuvveti ne olurdu? Karşılaştırınız.
= Makaraya iki düşey kol 2'şer kN aşağı etkir ⇒ makara kirişe C'de (0, −4) kN uygular. ΣM_A: 2·0,7071F − 4·4 = 0 ⇒ **F = 11,31 kN (basınç)**. ΣF_x: A_x + 8 = 0 ⇒ **A_x = −8 kN**; ΣF_y: A_y + 8 − 4 = 0 ⇒ **A_y = −4 kN**. Yatay kablolu durumda makara kuvveti (−2, −2) ve dikme kuvveti 5,66 kN idi; düşey kablo düzeni dikme kuvvetini iki katına çıkarır. Puanlama: makara kuvveti 2, dikme 2, A tepkileri 2, karşılaştırma 1. {{neden:  ¦ İki düşey kablo kuvvetini C'de topla ¦ A tepkisini elemek için A'ya göre moment al ¦ Moment denkleminden F dikme kuvvetini çek ¦ Kirişte yatay kuvvet dengesini yaz ¦ Yatay dengeden A_x'i yalnız bırak ¦ Kirişte düşey kuvvet dengesini yaz ¦ Düşey dengeden A_y'yi yalnız bırak}}
> Kablonun nereye bağlandığı, makaranın yapıya aktardığı kuvveti doğrudan değiştirir.

? klasik
İki kollu bir merdivende ipin konumunun ip kuvvetine etkisini genel olarak inceleyiniz. Kollar tepede A(0, h)'de mafsallı, ayaklar (±b, 0)'da düzgün zemine basıyor, ip y = c yüksekliğinde. Tepeye W yükü asılıyken ip kuvvetini h, b, c ve W cinsinden bulunuz.
= Simetriden C_y = W/2. AC kolu, A'ya göre moment: C_y·b − T·(h − c) = 0 ⇒ **T = W·b / [2(h − c)]**. İp tepeye yaklaştıkça (c → h) T sonsuza gider; ip zemine indirildikçe (c → 0) T en küçük değeri W·b/(2h)'ye iner. Sağlama: h = 3, b = 1, c = 1, W = 600 ⇒ T = 150 N. Puanlama: genel bağıntı 4, yorum 2, sağlama 1. {{neden:  ¦ A tepkisini elemek için AC'de A'ya göre moment al ¦ C_y yerine W'nin yarısını koyup T'yi çek ¦  ¦ Sayısal değerleri genel T formülünde yerine koy}}
> Bu nedenle merdiven ipleri ayaklara yakın bağlanır.

? klasik
Bir kriko mekanizmasında yatay bir vida iki eşit kolun birleşim noktalarını birbirine çeker; kollar yatayla θ açısı yapar ve tepede W yükünü taşır (dört kollu makas kriko, simetrik). Vida kuvvetini W ve θ cinsinden bulunuz; θ = 15° ve θ = 45° için W = 10 kN alarak hesaplayınız.
= Simetrik makas krikoda kollar iki kuvvet elemanıdır. Üst düğümde iki kol W'yi taşır: 2F sin θ = W ⇒ F = W/(2 sin θ). Yan düğümde iki kolun yatay bileşenleri vidaya aktarılır: vida kuvveti P = 2F cos θ = **W / tan θ**. θ = 15°: P = 10/0,2679 = **37,3 kN**; θ = 45°: **10 kN**. Puanlama: kol kuvveti 2, vida bağıntısı 3, sayılar 2. {{neden: Üst düğümde düşey kuvvet dengesini yaz ¦ Düşey dengeden kol kuvveti F'yi yalnız bırak ¦ Açı ve yükü P formülünde yerine koy ¦ Verilen açıyı P formülünde yerine koy}}
> Kriko kapalıyken (θ küçük) vida çok büyük kuvvet taşır; bu yüzden kaldırmanın başı en zor kısımdır.

? klasik
Üç mafsallı sistemlerin mühendislikte tercih edilme nedenlerini ve olası dezavantajlarını tartışınız.
= Avantajlar: statikçe belirlidir; sıcaklık değişimleri ve mesnet oturmaları ek iç kuvvet oluşturmaz. Düşey yükler altında mesnetlerde yatay itki oluşur; bu itki eğilme momentlerini azaltır, böylece büyük açıklıklar daha hafif kesitlerle geçilebilir (kemer etkisi). Hesap basittir. Dezavantajlar: mesnetlerin yatay itkiyi karşılaması gerekir (güçlü temel veya gergi elemanı); tepe mafsalı ve zemin mafsalları detay açısından pahalı olabilir; hiperstatik sistemlere göre yedek taşıma kapasitesi (bir eleman zarar gördüğünde yük yeniden dağılımı) daha azdır. Puanlama: avantajlar 3, dezavantajlar 3, örnek 1.
> Kemer köprüler ve geniş açıklıklı hangar çatıları tipik uygulamalardır.

? klasik
AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. Elemanların ağırlığı ihmal edilmekte ve yalnızca tepe mafsalı B'ye 10 kN düşey aşağı yük etkimektedir. Eleman kuvvetlerini ve mesnet tepkilerini bulunuz.
= Yük pime etkidiğinden iki eleman da yalnızca uçlarından kuvvet alır; ikisi de iki kuvvet elemanıdır. AB doğrultusu (3, 4)/5, simetriden F_AB = F_BC = F. Pimin düşey dengesi: 2·0,8F = 10 ⇒ **F = 6,25 kN (basınç)**. Tepkiler: **A_x = 6,25·0,6 = 3,75 kN** (içe doğru, +x), **A_y = 5 kN**; **C_x = −3,75 kN**, **C_y = 5 kN**. Puanlama: iki kuvvet gözlemi 2, pim dengesi 3, tepkiler 2. {{neden: B piminde düşey kuvvet bileşenlerini topla ¦ Düşey dengeden F'yi yalnız bırak ¦ F kuvvetini yatay ve düşey bileşenlerine ayır ¦ Simetriden C tepkilerini A'nın simetriği olarak yaz}}
> Yük tepe mafsalındayken çerçeve, iki eğik basınç çubuğundan oluşan basit bir kafes gibi davranır.
