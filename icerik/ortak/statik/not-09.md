# Çerçeveler, Makineler ve Üç Mafsallı Sistemler

Geçen hafta incelediğimiz kafeslerde bütün elemanlar iki kuvvet elemanıydı. Ancak birçok yapıda ve mekanizmada en az bir eleman **üç veya daha fazla noktadan** kuvvet alır, ya da elemanın ortasına yük etkir. Böyle elemanlara **çok kuvvet elemanı** denir; bunlar yalnızca eksenel kuvvet değil, eğilme de taşır. Çok kuvvet elemanı içeren yapılara **çerçeve**, hareket ve kuvvet iletmek için tasarlanmış olanlara **makine** denir. Bu hafta çerçeve ve makinelerde mafsal kuvvetlerini bulmayı, üç mafsallı sistemleri ve Gerber kirişlerini öğreniyoruz.

## 1. Çerçeve ve makine nedir?

- **Çerçeve**: Durağan, yük taşımak için tasarlanmış, en az bir çok kuvvet elemanı içeren yapı. Örnekler: portal çerçeveler, vinç kolları, A biçimli merdivenler, raf destekleri.
- **Makine**: Hareketli parçaları olan ve bir giriş kuvvetini (efor) bir çıkış kuvvetine dönüştüren düzenek. Örnekler: pense, kerpeten, makas, kaldıraçlar, fren pedalı mekanizmaları, krikolar.

Her ikisinin analizi aynı ilkeye dayanır: **yapı elemanlarına ayrılır, her eleman ayrı bir rijit cisim olarak dengeye getirilir.**

## 2. Analiz yöntemi

1. **Tüm yapının SCD'sini çizin.** Yapı dışarıdan statikçe belirliyse (en fazla üç dış tepki, uygun mesnetlenmiş) dış tepkilerin bir kısmını veya tamamını bulun. Bazen dış tepki sayısı üçü aşar; bu durumda yapı parçalara ayrılmadan tepkiler bulunamaz (örneğin üç mafsallı sistemlerde dört dış tepki vardır).
2. **Yapıyı elemanlarına ayırın.** Her elemanın SCD'sini çizin.
3. **İki kuvvet elemanlarını belirleyin.** Bunların kuvveti doğrultusu bilinen tek bir bilinmeyendir; bu, bilinmeyen sayısını azaltır.
4. **Etki-tepki ilkesini uygulayın**: İki elemanın birleştiği mafsalda, elemanlardan birine etkiyen kuvvet diğerine eşit büyüklükte ve zıt yönde etkir. Mafsal kuvvetlerini bir elemanda (C_x, C_y) olarak çizerseniz diğerinde mutlaka ters yönde çizin.
5. **Denge denklemlerini yazın**: Her çok kuvvet elemanı için üç denklem. En az bilinmeyenli elemandan başlayın.
6. Bir yük doğrudan bir mafsala uygulanmışsa, yükün hangi elemana ait olduğuna karar verin ve tutarlı davranın (yükü pime ayrı bir cisim olarak da verebilirsiniz).

> ⚠️ İki kuvvet elemanını tanımamak en sık yapılan hatadır: ağırlıksız, iki ucundan mafsallı ve arada yük almayan bir çubuğu çok kuvvet elemanı gibi ele almak, gereksiz bilinmeyen üretir ve çoğu zaman problemi çözümsüz gösterir.

## 3. Çözümlü örnek 1: A biçimli merdiven

İki kollu bir merdivenin kolları AB ve AC, tepedeki A(0, 4) m noktasında birbirine mafsallıdır. Ayaklar B(−1,5; 0) ve C(1,5; 0) m'de düzgün (sürtünmesiz) zemine basar. Kollar, 2 m yükseklikte D(−0,75; 2) ve E(0,75; 2) noktaları arasında yatay bir ipe bağlıdır. AB kolunda 3 m yükseklikteki (−0,375; 3) m noktasında 800 N'luk bir kişi durmaktadır (kolların ağırlıkları ihmal). Zemin tepkilerini, ip kuvvetini ve A mafsalındaki kuvveti bulunuz.

**Tüm yapı**: Zemin düzgün olduğundan B ve C'de yalnızca düşey tepkiler vardır. İp ve A mafsalı iç kuvvettir.

- ΣM_B = 0: 3·C_y − 800·(−0,375 + 1,5) = 0 ⇒ C_y = 800·1,125/3 = **300 N** {{neden: Tüm merdivende B noktasına göre moment alarak B_y tepkisini ele ¦ Yük momentini karşıya atıp C_y koluna bölerek tepkiyi çek}}
- ΣF_y = 0: **B_y = 500 N** {{neden: Toplam ağırlıktan bulunan C_y tepkisini çıkararak B_y tepkisini bul}}

**AC kolu** (yükü olmayan kol): Kuvvetler: C_y = 300 N (C'de), ip kuvveti T (E'de, sola doğru, D'ye yönelik), A'daki mafsal kuvveti (A_x, A_y).

- ΣM_A = 0 (A'ya göre): C'deki tepkinin kolu yatay uzaklık 1,5 m: C_y·1,5 → saat yönünün tersine +450 N·m. İp, E'de (0,75; 2) noktasına −x yönünde etkir; A'ya göre momenti −(y_E − y_A)·(−T) = −(2 − 4)(−T) = −2T. Denklem: 450 − 2T = 0 ⇒ **T = 225 N**. {{neden: AC kolunda C_y ve T kuvvetlerinin A momentlerini toplayıp sıfıra eşitle ¦ Moment denkleminden T ip gerilmesini çek}}
- ΣF_x = 0: −225 + A_x,AC = 0 ⇒ AC'ye A'da etkiyen yatay kuvvet **225 N (+x)**. {{neden: AC kolunda ip gerilmesiyle yatay kuvvet dengesini yaz ¦ Denklemden A mafsalındaki yatay bileşeni çek}}
- ΣF_y = 0: 300 + A_y,AC = 0 ⇒ AC'ye A'da etkiyen düşey kuvvet **300 N aşağı**. {{neden: AC kolunda C_y tepkisiyle düşey kuvvet dengesini yaz ¦ Denklemden A mafsalındaki düşey bileşeni çek; eksi işareti aşağı yönü gösterir}}

**AB kolu (sağlama)**: Etki-tepki ilkesiyle AB'ye A'da (−225; +300) N etkir. ΣF_x: T − 225 = 0 ✓. ΣF_y: 500 − 800 + 300 = 0 ✓. {{neden: AB kolunda etki-tepkiyle aktarılan yatay kuvvetlerin dengesini doğrula ¦ AB kolunda mesnet, yük ve mafsal düşey kuvvetlerinin dengesini doğrula}}

İp olmasaydı ayaklar açılırdı (düzgün zemin yatay kuvvet veremez); ip, merdivenin açılmasını önleyen kuvveti sağlar.

## 4. Üç mafsallı sistemler

İki çok kuvvet elemanının birbirine bir mafsalla (tepe mafsalı) ve her birinin zemine birer sabit mafsalla bağlandığı sistemlere **üç mafsallı çerçeve** (veya üç mafsallı kemer) denir. Dış tepki sayısı dörttür (A_x, A_y, C_x, C_y); tüm yapı için yalnızca üç denklem vardır. Dördüncü denklem, **tepe mafsalında moment sıfırdır** koşulundan gelir: yapı mafsaldan ayrılır ve bir parça için mafsala göre moment yazılır.

Bu sistemler kemer köprülerde, büyük açıklıklı çatılarda ve sanayi yapılarında yaygındır. Avantajları: statikçe belirlidirler (sıcaklık değişimi ve mesnet oturması ek gerilme oluşturmaz) ve düşey yükler altında mesnetlerde yatay itki oluşur; bu itki eğilme momentlerini azaltır.

### Çözümlü örnek 2: üç mafsallı çerçeve

AB ve BC elemanları B(3, 4) m'de birbirine, A(0, 0) ve C(6, 0) m'de zemine mafsallıdır. AB elemanının ortasına, (1,5; 2) m noktasına 12 kN düşey aşağı yük etkir; BC yüksüzdür. Mesnet tepkilerini ve B mafsal kuvvetini bulunuz.

**Gözlem**: BC elemanı yüksüzdür ve yalnızca B ile C'den kuvvet alır: bir **iki kuvvet elemanıdır**. Dolayısıyla C tepkisi CB doğrultusundadır: (−3, 4) yönünde.

**Tüm yapı**, A'ya göre moment: C tepkisini F_C·(−3, 4)/5 olarak yazalım. C(6, 0) noktasında: M = x·F_y − y·F_x = 6·(0,8F_C) = 4,8F_C. Yük: 1,5·(−12) = −18. 4,8F_C − 18 = 0 ⇒ F_C = 3,75 kN. Bileşenler: **C_x = −2,25 kN, C_y = 3,0 kN**. {{neden: C noktasında y sıfır olduğundan yalnızca yatay kol ile F_y bileşenini çarp ¦ Düşey yükü A noktasına yatay uzaklığıyla çarparak momentini yaz ¦ C tepkisi ve dış yükün A momentlerini toplayıp sıfıra eşitle ¦ Moment denkleminden F_C tepki büyüklüğünü çek ¦ F_C büyüklüğünü doğrultu birim vektörüyle çarparak C_x ve C_y bileşenlerini bul}}

ΣF_x: A_x − 2,25 = 0 ⇒ **A_x = 2,25 kN**; ΣF_y: A_y + 3 − 12 = 0 ⇒ **A_y = 9 kN**. {{neden: Tüm yapıda C_x tepkisiyle yatay kuvvet dengesini yaz ¦ Yatay denge denkleminden A_x tepkisini çek ¦ Tüm yapıda C_y tepkisi ve dış yükle düşey dengeyi yaz ¦ Düşey denge denkleminden A_y tepkisini çek}}

B mafsalında BC'nin AB'ye uyguladığı kuvvet, C tepkisine eşittir (BC iki kuvvet elemanı): AB'ye etkiyen **B kuvveti = (−2,25; 3,0) kN**.

Yatay itkinin (2,25 kN) varlığı, üç mafsallı sistemin tipik özelliğidir: düşey yük, mesnetlerde yatay tepki doğurur.

### Simetrik yük durumu

Aynı çerçevenin her iki elemanının ortasına 12'şer kN yük konursa simetriden A_y = C_y = 12 kN olur. B mafsalında düşey kuvvet simetri nedeniyle sıfırdır; yalnızca yatay kuvvet vardır. AB parçasında B'ye göre moment: A_y·3 − A_x·4 − 12·1,5 = 0 ⇒ 36 − 4A_x − 18 = 0 ⇒ **A_x = 4,5 kN**. {{neden: B mafsalındaki kuvvetleri elemek için AB parçasında B noktasına göre moment al ¦ Simetriden bilinen A_y değerini yerine koyup çarpımları yaz ¦ Sabit terimleri birleştirip katsayıya bölerek A_x tepkisini çek}}

### Çözümlü örnek 2b: üç mafsallı portal çerçeve

Bir portal çerçeve iki L biçimli parçadan oluşur. Sol parça AB: A(0, 0) zemin mafsalından (0, 4) m'ye düşey kolon, oradan B(3, 4) m tepe mafsalına yatay kiriş. Sağ parça BC: B'den (6, 4)'e yatay kiriş, oradan C(6, 0) zemin mafsalına düşey kolon. Sol kirişe 2 kN/m düzgün yayılı yük (toplam 6 kN, (1,5; 4)'te) ve sol üst köşeye (0, 4) +x yönünde 3 kN rüzgâr yükü etkiyor. Tepkileri bulunuz.

**Gözlem**: BC parçası L biçimli olsa da üzerinde yük yoktur ve yalnızca B ile C'den kuvvet alır; yine bir **iki kuvvet elemanıdır**. Kuvvet, B ile C'yi birleştiren doğru (eleman ekseni değil!) boyuncadır: yön (−3, 4)/5.

**Tüm yapı**, A'ya göre moment (C tepkisi F_C(−0,6; 0,8)): 6·0,8F_C − 6·1,5 − 3·4 = 0 ⇒ 4,8F_C = 21 ⇒ F_C = 4,375 kN. **C_x = −2,625 kN, C_y = 3,5 kN**. {{neden: A tepkilerini elemek için C ve dış yüklerin A momentlerini sıfıra eşitle ¦ Dış yük momentlerini toplayıp eşitliğin karşı tarafına al ¦ İki tarafı katsayıya bölerek F_C büyüklüğünü çek ¦ F_C büyüklüğünü birim vektör bileşenleriyle çarparak C_x ve C_y tepkilerini bul}}

ΣF_x: A_x + 3 − 2,625 = 0 ⇒ **A_x = −0,375 kN** (sola); ΣF_y: A_y + 3,5 − 6 = 0 ⇒ **A_y = 2,5 kN**. {{neden: Yatay dış yük ve C_x tepkisiyle yatay kuvvet dengesini yaz ¦ Denklemden A_x tepkisini çek; eksi işareti sola yöneldiğini gösterir ¦ Düşey dış yük ve C_y tepkisiyle düşey kuvvet dengesini yaz ¦ Düşey denge denkleminden A_y tepkisini çek}}

**Sağlama (AB parçası, B'ye göre moment)**: AB'ye B'de (−2,625; 3,5) etkir. A'nın B'ye göre konumu (−3, −4): A tepkilerinin momenti (−3)(2,5) − (−4)(−0,375) = −7,5 − 1,5 = −9; yayılı yük (−1,5; 0) konumunda: (−1,5)(−6) = +9; rüzgâr (−3, 0) konumunda yatay: −(0)(3) = 0. Toplam 0 ✓.

Bu örnek önemli bir noktayı gösterir: iki kuvvet elemanının **biçimi** önemli değildir; düz, eğri ya da kırık olabilir. Belirleyici olan, yalnızca iki noktadan kuvvet almasıdır.

### Çözümlü örnek 2c: makaralı çerçeve

Yatay ABC kirişi A(0, 0)'da duvara mafsallıdır; B(2, 0) m noktasından duvardaki D(0, −2) m noktasına ağırlıksız bir BD dikmesi uzanır. Kirişin C(4, 0) ucuna, yarıçapı 0,25 m olan sürtünmesiz bir makara mafsallıdır. Makaradan geçen kablonun bir ucunda 1 kN'luk yük düşey olarak asılıdır; diğer ucu makaranın üstünden yatay olarak duvara bağlanmıştır. Dikme kuvvetini ve A tepkisini bulunuz.

**Makara + aks**: Kablonun iki kolu makaraya 1'er kN uygular: biri −x yönünde (duvara doğru), biri −y yönünde. Makaranın dengesi için aks, makaraya (+1, +1) kN uygular; dolayısıyla makara da kirişe C'de **(−1, −1) kN** uygular. Makara yarıçapı, kirişe aktarılan kuvveti değiştirmez; yalnızca kablo kollarının konumunu belirler.

**Kiriş ABC**: BD iki kuvvet elemanıdır; kirişe D'den B'ye doğru (basınç varsayımı) F(0,7071; 0,7071) uygular.

- ΣM_A: 2·0,7071F − 4·1 = 0 ⇒ **F = 2,83 kN (basınç)** {{neden: A noktasına göre çubuk kuvveti ve yükün momentlerini sıfıra eşitle ¦ Moment denkleminden F çubuk kuvvetini çek}}
- ΣF_x: A_x + 2 − 1 = 0 ⇒ **A_x = −1 kN** {{neden: Çubuğun yatay bileşeni ve yatay yükle x dengesini yaz ¦ Yatay denge denkleminden A_x tepkisini çek}}
- ΣF_y: A_y + 2 − 1 = 0 ⇒ **A_y = −1 kN** {{neden: Çubuğun düşey bileşeni ve düşey yükle y dengesini yaz ¦ Düşey denge denkleminden A_y tepkisini çek}}

A mafsalı kirişi sol aşağıya çeker; yani mafsal kirişin duvardan uzaklaşmasını ve yukarı kalkmasını önler.

## 5. Makineler

Makinelerde amaç genellikle **çıkış kuvvetini** (örneğin penseyle sıkılan cisme uygulanan kuvvet) **giriş kuvvetine** bağlamaktır. Oran **mekanik avantaj** olarak adlandırılır:

**Mekanik avantaj = çıkış kuvveti / giriş kuvveti**

### Çözümlü örnek 3: pense

Bir pensenin sapları, mafsaldan 120 mm uzakta P = 100 N'luk kuvvetle sıkılıyor. Çeneler, mafsalın diğer tarafında mafsaldan 30 mm uzaklıkta bir teli kavrıyor. Tele uygulanan kuvveti ve mafsal kuvvetini bulunuz (kuvvetler saplara ve çenelere dik kabul edilecektir).

**Çözüm**: Tek bir kolu (sap + çene) ayıralım. Mafsal O'ya göre moment: 100·120 = F·30 ⇒ **F = 400 N**. Mekanik avantaj 4'tür. Kola etkiyen kuvvetler: sapta 100 N (bir yönde), çenede tel tepkisi 400 N (aynı yönde, çünkü mafsalın öbür tarafındadır), mafsalda bunları dengeleyen **500 N**. {{neden: Sap kuvveti ile tel tepkisinin O mafsalına göre momentlerini eşitle ¦ İki tarafı çene koluna bölerek F kesme kuvvetini çek}}

### Çözümlü örnek 4: fren pedalı

Bir fren pedalı O noktasında mafsallıdır. Sürücü, O'dan 0,30 m uzaklıkta pedala dik 300 N'luk kuvvet uygular. Fren itme çubuğu pedala O'dan 0,06 m uzaklıkta ve pedal koluna dik bağlıdır. O'ya göre moment: 300·0,30 = F·0,06 ⇒ **F = 1500 N**. Mekanik avantaj 5'tir. {{neden: Pedal kuvveti ile itme çubuğu tepkisinin O momentlerini eşitle ¦ İki tarafı çubuk koluna bölerek F kuvvetini çek}}

Makinelerde birden çok eleman varsa (örneğin bileşik kesiciler veya kollu krikolar) her eleman ayrı ayrı incelenir; bir elemanın çıkışı diğerinin girişi olur. Toplam mekanik avantaj, ara oranların çarpımıdır.

## 6. Gerber kirişleri

**Gerber kirişi**, sürekli bir kirişin içine mafsallar konarak statikçe belirli hâle getirilmiş kiriştir. Her iç mafsal, o noktada **eğilme momentinin sıfır** olduğu bir ek denklem sağlar. Mafsallar, kirişi **taşıyan** (kendi mesnetleriyle ayakta duran) ve **taşınan** (bir ucuyla mafsala asılı) parçalara ayırır.

**Çözüm sırası**: Önce **taşınan** parça çözülür (basit kiriş gibi); mafsaldaki tepki, ters yönde **taşıyan** parçaya yük olarak aktarılır.

### Çözümlü örnek 5

Bir Gerber kirişinde A (x = 0) sabit mafsal, C (x = 6 m) kayıcı mesnet, D (x = 8 m) iç mafsal ve E (x = 12 m) kayıcı mesnettir. x = 3 m'de 10 kN tekil yük, D ile E arasında 2 kN/m düzgün yayılı yük vardır. Tepkileri bulunuz.

**Taşınan parça DE** (basit kiriş gibi, uzunluk 4 m, toplam yük 8 kN, ortada): D'deki mafsal kuvveti ve E tepkisi **4'er kN**.

**Taşıyan parça ACD**: Yükler: x = 3'te 10 kN, D'de (x = 8) DE'den aktarılan 4 kN aşağı.

- ΣM_A: 6C − 10·3 − 4·8 = 0 ⇒ **C = 10,33 kN** {{neden: A mesnedine göre C tepkisi ve dış yüklerin momentlerini sıfıra eşitle ¦ Moment denkleminden C mesnet tepkisini çek}}
- ΣF_y: **A = 14 − 10,33 = 3,67 kN**

Toplam sağlama: 3,67 + 10,33 + 4 = 18 kN = 10 + 8 ✓. {{neden: Tüm mesnet tepkilerinin toplamını dış yüklerin toplamıyla karşılaştırarak doğrula}}

## 7. Çerçeve analizinde stratejiler

- Önce **dış tepkileri** tüm yapıdan bulmaya çalışın; dörtten fazla dış bilinmeyen varsa parçalara ayırmaya geçin.
- Yüksüz, iki ucu mafsallı elemanları **iki kuvvet elemanı** olarak işaretleyin.
- Mafsal kuvvetlerini bir parçada varsayılan yönde, diğer parçada **ters** yönde çizin.
- Bir mafsala ikiden çok eleman bağlıysa, pimi ayrı bir cisim olarak ele almak karışıklığı önler.
- Her zaman kullanılmayan bir denklemle **sağlama** yapın.
- Makaralar varsa: sürtünmesiz makaranın iki kolundaki kablo gerilmesi eşittir; makara ile aksını birlikte bir cisim almak, makaranın kendi momentini yok eder.

## 8. Sık yapılan hatalar

- Etki-tepki ilkesini ihmal ederek mafsal kuvvetini iki elemanda aynı yönde çizmek.
- Tüm yapının SCD'sinde iç kuvvetleri (mafsal kuvvetleri, ip kuvveti) göstermek.
- Üç mafsallı sistemde yalnızca üç denklemle dört tepki bulmaya çalışmak.
- Gerber kirişinde taşıyan parçayı önce çözmeye çalışmak.
- Makinede giriş ve çıkış kuvvetlerinin kollarını, mafsala dik uzaklık yerine eleman boyu olarak almak.

## Özet

- Çerçeve ve makineler en az bir çok kuvvet elemanı içerir; elemanlarına ayrılarak çözülür.
- İki kuvvet elemanları bilinmeyen sayısını azaltır.
- Mafsallarda etki-tepki: kuvvetler eşit ve zıt yönlüdür.
- Üç mafsallı sistemde dördüncü denklem, tepe mafsalında momentin sıfır olmasından gelir; düşey yükler yatay itki doğurur.
- Makinelerde mekanik avantaj = çıkış / giriş kuvveti.
- Gerber kirişlerinde önce taşınan parça çözülür, mafsal kuvveti taşıyan parçaya yük olarak aktarılır.

Gelecek hafta cisimlerin **ağırlık merkezi** ve alanların **sentroidi** konusuna geçeceğiz.
