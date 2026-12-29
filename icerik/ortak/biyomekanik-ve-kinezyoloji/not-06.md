# Kas Mekaniği

Aynı kas, aynı bardağı kaldırırken de masaya yavaşça bırakırken de çalışır; ama ikisinde ürettiği kuvvet, harcadığı enerji ve yorulması aynı değildir. Kasın ne kadar kuvvet üreteceğini yalnızca büyüklüğü değil; kaç motor ünitenin çalıştığı, o andaki boyu, kısalma hızı ve liflerinin dizilişi belirler. Bu hafta bu etkenleri tek tek ele alıp günlük aktivitelere uygulayacağız.

## 1. Motor ünite ve kuvvetin derecelendirilmesi

**Motor ünite** (motor unit), bir alfa motor nöron ile onun uyardığı bütün kas lifleridir. Nöronun gövdesi omuriliğin ön boynuzundadır. Nöron uyarı gönderdiğinde ona bağlı liflerin **hepsi** kasılır; bir ünite yarım çalışmaz. Buna *hep ya da hiç* ilkesi denir ve bütün kas için değil, tek motor ünite için geçerlidir.

```sekil biyomekanik/h06-motor-unite.svg 600x420 | Aynı kastaki küçük ve büyük motor ünite.
Omuriliğin ön boynuzundaki küçük nöron üç ince mavi life, büyük nöron beş kalın turuncu life gider. İki ünitenin lifleri kas içinde birbirine karışmış durumdadır.
```

**İnnervasyon oranı** (uyarım oranı), bir motor nöronun uyardığı lif sayısıdır. Küçük oran ince ayar, büyük oran kaba ama güçlü kasılma demektir.

```tahta Örnek 1: innervasyon oranı
Soru :: Küçük bir el kasında 120 motor nöron 12.000 lifi, bir bacak kasında 600 motor nöron 1.020.000 lifi uyarıyor olsun. Oranları karşılaştır.
El kasında lif sayısını nöron sayısına böl :: 12.000 / 120 = 100
Bacak kasında aynı işlemi yap :: 1.020.000 / 600 = 1700
İki oranı birbirine böl :: 1700 / 100 = 17
Sonuç: her nöronun getirdiği kuvvet basamağı el kasında çok daha küçüktür :: 1:100 ve 1:1700
```

Sayılar hesabı göstermek için seçilmiştir; gerçek değerler kişiden kişiye değişir. Sonuç değişmez: iğneye iplik geçirirken kuvvet küçük basamaklarla artmalıdır, merdiven çıkarken buna gerek yoktur.

### Sinir sistemi kuvveti nasıl ayarlar?

1. **Ünite katılımı** (recruitment): Daha çok motor ünite devreye girer.
2. **Ateşleme hızı** (rate coding): Çalışan ünitelere saniyede daha çok uyarı gönderilir. Uyarılar sıklaşınca tek tek sarsılar birleşir ve kuvvet düzgünleşir (tetanik kasılma).

Üniteler rastgele değil, **küçükten büyüğe** katılır. Buna **Henneman'ın büyüklük ilkesi** denir. Hafif işte küçük ve yorulmaya dirençli üniteler yeter; yük arttıkça büyük üniteler eklenir. Kasılma azalırken sıra tersine döner, en son katılan ilk ayrılır.

| Özellik | Tip I (yavaş) | Tip IIa (hızlı, dirençli) | Tip IIx (hızlı, çabuk yorulan) |
|---|---|---|---|
| Kasılma hızı | Yavaş | Hızlı | En hızlı |
| Kuvvet | Az | Orta-çok | En çok |
| Yorulma | Geç | Orta | Çabuk |
| Enerji yolu | Aerobik | Karma | Anaerobik |
| Katılım sırası | Önce | Sonra | En son |
| Günlük örnek | Oturuşu korumak | Merdiven çıkmak | Düşerken masaya tutunmak |

> 💡 Sürekli kasılması gereken postür kaslarında (örneğin soleus) Tip I lifler baskındır. Uzun süre düşük kuvvetle klavye kullanan kişide ise hep aynı küçük üniteler çalışır; kısa molalar bu ünitelere dinlenme fırsatı verir.

Aynı yük uzun süre tutulursa çalışan üniteler yorulur, sinir sistemi açığı kapatmak için yeni ve daha büyük üniteler çağırır. **Kas yorgunluğunun** nedenleri, ölçülmesi ve yönetimi 8–11. bölümlerde anlatılıyor.

**Klinik bağlantı:** Periferik sinir yaralanmasında çalışan motor ünite sayısı azalır. Sağ kalan nöronlar yakındaki sahipsiz liflere yeni dallar uzatabilir; kuvvet kısmen geri gelir ama üniteler büyüdüğü için ince ayar bozulabilir. Güçsüzlükte yalnızca "kaç kilo kaldırıyor" değil, "kuvveti ne kadar düzgün ayarlıyor" da değerlendirilir: yumurtayı kırmadan tutmak bunun günlük ölçütüdür.

## 2. Kasılma tipleri

"Kasılma" sözcüğü kısalma anlamına gelmez; kasın **etkinleşip gerilim üretmesi** anlamına gelir. Kasın boyunu, ürettiği iç moment ile dış yükün oluşturduğu momentin karşılaştırılması belirler.

| Tip | Kasın boyu | Momentler | Kasın yaptığı iş | Görevi |
|---|---|---|---|---|
| Konsantrik | Kısalır | İç moment > dış moment | Pozitif | Hareketi başlatır, hızlandırır |
| İzometrik | Değişmez | İç moment = dış moment | Sıfır (mekanik iş) | Pozisyonu tutar |
| Eksantrik | Uzar | İç moment < dış moment | Negatif | Hareketi frenler, yavaşlatır |

```sekil biyomekanik/h06-kasilma.svg 600x414 | Bir bardakla dirsek fleksörlerinin üç çalışma biçimi.
Solda önkol yukarı kalkarken biceps kısalır: konsantrik. Ortada önkol yatay ve sabittir: izometrik. Sağda önkol yavaşça aşağı iner, biceps gerilim üretirken uzar: eksantrik.
```

Bu tabloya iki terim daha eklenir. **İzotonik** kasılmada dış yük sabittir (elde bardak). **İzokinetik** kasılmada ise özel bir aygıt hareket hızını sabit tutar.

### Kasılma tipini bulmanın üç sorusu

1. Yer çekimi (ya da dış yük) eklemi hangi yöne götürmek istiyor?
2. Hareket o yöne mi, ters yöne mi gidiyor, yoksa hareket yok mu?
3. Hareket yer çekimine **karşı** ise o hareketi yapan kaslar konsantrik; yer çekimi **yönünde ve yavaş** ise karşı gruptaki kaslar eksantrik çalışır.

| Aktivite | Eklem hareketi | Çalışan grup | Tip |
|---|---|---|---|
| Bardağı ağza götürmek | Dirsek fleksiyonu | Dirsek fleksörleri | Konsantrik |
| Bardağı ağızda tutmak | Yok | Dirsek fleksörleri | İzometrik |
| Bardağı masaya bırakmak | Dirsek ekstansiyonu | Dirsek **fleksörleri** | Eksantrik |
| Sandalyeden kalkmak | Diz ve kalça ekstansiyonu | Quadriceps, gluteus maximus | Konsantrik |
| Sandalyeye yavaşça oturmak | Diz ve kalça fleksiyonu | Quadriceps, gluteus maximus | Eksantrik |
| Merdiven inmek | Basan dizde fleksiyon | Quadriceps | Eksantrik |

> ⚠️ Sık yapılan hata: "Dirsek açılıyor, demek ki triceps çalışıyor." Bardak yavaşça indirilirken dirsek ekstansiyona gider ama çalışan kas bicepstir; triceps çalışsaydı bardak masaya çarpardı. Triceps ancak yer çekiminden hızlı bir itme gerektiğinde ya da kol başın üstündeyken devreye girer.

### Bardağı tutmak ne kadar kuvvet ister?

```tahta Örnek 2: izometrik tutuşta biceps kuvveti
Soru :: 70 kg'lık kişi, önkolu yatayken 3 N'luk bardağı dirsekten 32 cm uzakta tutuyor. El+önkol ağırlığı vücut ağırlığının %2,2'si, ağırlık merkezi dirsekten 15 cm uzakta. Dirsek fleksörlerinin ortak moment kolu 4 cm ise kuvvet nedir? (g = 9,81 m/s²)
El ve önkolun ağırlığını bul :: W = 70 × 9,81 × 0,022 ≈ 15,1 N
Segment ağırlığının dirsekteki momentini al :: 15,1 × 0,15 ≈ 2,27 N·m
Bardağın momentini al :: 3 × 0,32 = 0,96 N·m
Dış momentleri topla, ikisi de dirseği açmak ister :: 2,27 + 0,96 = 3,23 N·m
İzometrikte iç moment dış momente eşittir :: F × 0,04 = 3,23
Sonuç: kuvveti yalnız bırak :: F ≈ 81 N
```

Aynı açıda bardak **yükselirken** hareketin başlaması için bu momentin biraz üstüne çıkılır, **yavaşça inmeye başlarken** biraz altına inilir. Yani 81 N, konsantrik ile eksantrik çalışma arasındaki sınırdır.

### Eksantrik çalışmanın özellikleri

- Aynı kuvvet için daha az motor ünite ve daha az enerji gerekir.
- Kas eksantrikte, izometrikten daha büyük kuvvet üretebilir.
- Alışılmamış ve yoğun eksantrik çalışma, 24–72 saat içinde belirginleşen **gecikmiş kas ağrısına** (DOMS) yol açabilir.

Son madde günlük yaşamda da görülür: uzun bir yokuş inişinden ertesi gün uyluğun önü ağrır, çünkü quadriceps her adımda uzayarak frenlemiştir. Ağrı genellikle birkaç günde geçer ve aynı çalışma yinelendiğinde belirgin biçimde azalır; buna **yinelenen yüklenme etkisi** denir. Eksantrik çalışmaya bu nedenle az tekrarla ve küçük yükle başlanır. Ağrının günlerce artması, belirgin şişlik ya da koyu renkli idrar olağan değildir; hekime yönlendirilir.

Kas gücü zayıf bir danışan ise sandalyeye oturmayı kalkmaktan önce başarabilir; oturuşu yavaşlatmak iyi bir kuvvetlendirme basamağıdır.

## 3. Uzunluk-gerilim ilişkisi

Kasın üretebileceği kuvvet, o andaki **boyuna** bağlıdır. İki ayrı kaynaktan gerilim doğar.

**Aktif gerilim**, aktin ile miyozin arasında kurulan **çapraz köprülerden** gelir. Köprü sayısı, iki filamentin ne kadar üst üste geldiğine bağlıdır.

- **Çok kısa** boyda karşılıklı aktin filamentleri birbirinin üzerine biner, miyozin Z çizgisine dayanır; kuvvet düşer.
- **Uygun** boyda örtüşme en elverişli durumdadır; aktif kuvvet en yüksektir. Bu boy, çoğu kasta dinlenme boyuna yakındır.
- **Çok uzun** boyda örtüşme azalır, köprü kurulamaz; aktif kuvvet yine düşer.

**Pasif gerilim**, kas uyarılmasa bile gerilen bağ dokusundan ve sarkomer içindeki **titin** proteininden gelir. Kısa boyda sıfıra yakındır; dinlenme boyundan sonra önce yavaş, sonra hızla artar.

```sekil biyomekanik/h06-uzunluk-gerilim.svg 600x508 | Aktif, pasif ve toplam gerilimin boya göre değişimi.
Turuncu aktif eğri çan biçimindedir ve uygun boyda en yüksektir. Mavi pasif eğri uygun boydan sonra yükselir. Kesikli toplam eğri ikisinin toplamıdır. Altta üç sarkomer: kısa boyda filamentler çakışır, uygun boyda örtüşme elverişlidir, uzun boyda filamentler neredeyse ayrılmıştır.
```

Toplam gerilim, ikisinin toplamıdır.

```tahta Örnek 3: gerilimin kaynağını ayır
Soru :: Bir kas uygun boyda 300 N (tamamı aktif) üretiyor. Uzatıldığında kas gevşekken ölçülen pasif gerilim 110 N; en güçlü kasılmada toplam 250 N ölçülüyor. Aktif kuvvet yüzde kaç azalmıştır?
Toplamdan pasif payı çıkar, kalan köprülerin payıdır :: 250 − 110 = 140 N
Uygun boydaki aktif kuvvetle arasındaki farkı al :: 300 − 140 = 160 N
Sonuç: farkı başlangıca böl :: 160 / 300 ≈ %53
Toplam kuvvet yalnız 50 N düşmüş görünür; aktif bileşen ise yarıdan fazla azalmıştır.
```

### Eklem açısı neden iki şeyi birden değiştirir?

Bir eklemi bükünce hem kasın **boyu** hem **moment kolu** değişir. Ölçtüğümüz kas gücü aslında momenttir ve ikisinin birleşik sonucudur. Dirsek fleksörleri en büyük momenti genellikle 90° dolayında üretir: moment kolu burada büyüktür, kas boyu da elverişlidir. Dirsek tam açıkken kas uzundur ama moment kolu küçüktür; tam bükülüyken kas çok kısadır.

**Günlük uygulama:** Ağır tencereyi dirsekler 90° dolayında ve gövdeye yakınken taşımak, hem fleksörleri elverişli açıda çalıştırır hem yükün moment kolunu kısaltır.

> 💡 Kas gücü testinde eklem açısı hep aynı olmalıdır. Açı değişirse hastanın gücü değişmese bile ölçülen değer değişir.

## 4. Kuvvet-hız ilişkisi

Kasın kuvveti, boyunun **değişme hızına** da bağlıdır. İlişkiyi A. V. Hill tanımlamıştır.

- **Konsantrik:** Kısalma hızlandıkça kuvvet **azalır**. Çünkü çapraz köprülerin kurulup kuvvet üretmesi için zaman kalmaz.
- **İzometrik:** Hız sıfırdır; kuvvet, her konsantrik değerden büyüktür.
- **Eksantrik:** Uzama hızı arttıkça kuvvet önce **artar**, izometrik değerin üstüne çıkar, sonra düzleşir.

```sekil biyomekanik/h06-kuvvet-hiz.svg 600x400 | Kasılma hızı ile kuvvet arasındaki ilişki.
Sağdaki turuncu konsantrik eğride kısalma hızı arttıkça kuvvet düşer ve en yüksek hızda sıfırlanır. Ortadaki nokta izometrik kuvvettir. Soldaki mor eksantrik eğri bu noktanın üstüne çıkar ve düzleşir.
```

En büyük kuvvetten en küçüğe sıra hep aynıdır: **eksantrik > izometrik > konsantrik**.

### Güç: kuvvet ile hızın çarpımı

Mekanik **güç** (P), kuvvet ile hızın çarpımıdır. İzometrikte hız sıfır, en yüksek hızda kuvvet sıfır olduğu için iki uçta da güç sıfırdır. En yüksek güç aradadır; en büyük kısalma hızının ve en büyük kuvvetin yaklaşık üçte birinde görülür.

```tahta Örnek 4: hangi hızda güç en büyük?
Soru :: Bir kas dört ayrı hızda şu kuvvetleri üretiyor: 0 m/s'de 400 N; 0,2 m/s'de 150 N; 0,4 m/s'de 67 N; 0,8 m/s'de 0 N. Güçleri bul.
Hız sıfırken yol yoktur, güç de yoktur :: P = 400 × 0 = 0 W
Yavaş kısalmada kuvvet ile hızı çarp :: P = 150 × 0,2 = 30 W
Daha hızlı kısalmada yeniden çarp :: P = 67 × 0,4 ≈ 27 W
En yüksek hızda kuvvet kalmaz :: P = 0 × 0,8 = 0 W
Sonuç: güç orta hızda en büyüktür :: 0,2 m/s'de 30 W
```

**Güç neden önemli?** Sandalyeden kalkmak ya da kayarken dengeyi yakalamak yalnızca kuvvet değil, kuvveti **çabuk** üretmeyi ister. Yaşlanmayla kas gücü (power), en büyük kuvvetten daha hızlı azalır. Bu yüzden günlük aktivite çalışmasında uygun danışanda hareketin hızı da kademeli olarak artırılır.

**İşin işareti:** 20 N'luk bir tencere 0,30 m yükseltilirken kas +6 J, aynı yolu indirirken −6 J mekanik iş yapar. Negatif iş "kas dinleniyor" demek değildir; kas enerjiyi emerek hareketi frenler.

### Gerilme-kısalma döngüsü

Eksantrik çalışmanın hemen ardından konsantrik çalışma gelirse ikinci bölüm güçlenir. Gerilen tendon ve bağ dokusu yay gibi enerji depolar, kısa süre sonra geri verir; ayrıca kas konsantrik bölüme önceden etkinleşmiş olarak girer. Buna **gerilme-kısalma döngüsü** (stretch-shortening cycle) denir. Sandalyeden kalkmadan önce gövdeyi öne sallamak ve sıçramadan önce çömelmek bu ilkeden yararlanır. Geçiş uzarsa depolanan enerji ısıya dönüşür ve kazanç kaybolur. Danışan öne eğildikten sonra uzun süre bekliyorsa kalkması zorlaşır; "burnun ayak ucunu geçince kalk" yönergesi bu beklemeyi önler.

> ⚠️ Sık yapılan hata: "Hızlı kaldırırsam kasım daha çok kuvvet üretir." En büyük konsantrik çabada hız arttıkça üretilebilen kuvvet azalır. Ağır yükün yavaş kalkmasının nedeni budur.

## 5. Kas mimarisi ve fizyolojik kesit alanı

**Kas mimarisi**, liflerin tendona göre dizilişidir.

| Düzen | Lifler | Örnek kaslar | Üstünlüğü |
|---|---|---|---|
| Paralel, iğ biçimli (fusiform) | Tendona paralel, uzun | Biceps brachii, brachioradialis | Kısalma yolu ve hızı |
| Paralel, şerit | Uzun, düz | Sartorius | Kısalma yolu |
| Tek tüylü (unipennat) | Tendona bir yandan eğik | Fleksör pollicis longus | Kuvvet |
| İki tüylü (bipennat) | Tendona iki yandan eğik | Rectus femoris | Kuvvet |
| Çok tüylü (multipennat) | Birçok yönden eğik | Deltoidin orta parçası | Kuvvet |

Liflerin tendonla yaptığı açıya **pennasyon açısı** (tüylenme açısı) denir; çoğu insan kasında dinlenmede yaklaşık 0° ile 30° arasındadır.

```sekil biyomekanik/h06-mimari.svg 600x438 | Üç lif düzeni ve life dik kesit.
İğ biçimli kasta uzun lifler tendona paraleldir ve yeşil kesit çizgisi kısadır. Tek ve iki tüylü kaslarda kısa lifler tendona eğik bağlanır; liflere dik çizilen kesikli kesitlerin toplamı daha uzundur, yani daha çok lif yan yana çalışır.
```

**Fizyolojik kesit alanı** (FKA; physiological cross-sectional area, PCSA), bütün liflere **dik** alınan kesitlerin toplam alanıdır. Kasın en büyük kuvveti hacmiyle değil, bu alanla orantılıdır:

- FKA = kas hacmi / lif boyu
- Lif kuvveti = FKA × özgül gerilim (birim alandan elde edilen kuvvet)
- Tendona aktarılan kuvvet = lif kuvveti × cos(pennasyon açısı)

```tahta Örnek 5: eşit hacimli iki kas
Soru :: A ve B kaslarının hacmi 200 cm³. A'nın lifleri 20 cm ve paralel; B'nin lifleri 5 cm ve 20° eğik. Özgül gerilim 25 N/cm² alınırsa tendon kuvvetleri nedir? (cos 20° = 0,94)
A'nın kesit alanı, hacim bölü lif boyudur :: 200 / 20 = 10 cm²
A paralel olduğu için kuvvetin tamamı tendona geçer :: 10 × 25 = 250 N
B'nin lifleri kısadır, alanı büyür :: 200 / 5 = 40 cm²
B'nin liflerinin toplam kuvvetini bul :: 40 × 25 = 1000 N
Eğik lifin yalnız tendon yönündeki bileşeni işe yarar :: 1000 × 0,94 = 940 N
Sonuç: aynı hacimde B daha güçlüdür :: 940 / 250 ≈ 3,8 kat
```

**Bedeli nedir?** Lif, boyunun belli bir oranı kadar kısalabilir. Her iki kasta lifler yarı boylarına kadar kısalsa A yaklaşık 10 cm, B yaklaşık 2,5 cm kısalırdı. Uzun lifte arka arkaya dizili sarkomer çoktur; hepsi aynı anda kısaldığı için uçtaki hız da büyür.

- **Yan yana** (paralel) sarkomer → kuvvet
- **Arka arkaya** (seri) sarkomer → yol ve hız

Bu nedenle quadriceps ve soleus gibi yük taşıyan kaslar tüylü; elin uzun yol aldığı fleksiyonu sağlayan kaslar görece uzun liflidir. Kuvvetlendirme çalışması kesit alanını artırır; uzun süre kısalmış pozisyonda tutulan kas ise seri sarkomer kaybedebilir.

> 💡 "Kalın kas güçlü, uzun kas hızlı." Cerrah tendon aktarımı yaparken de bu iki özelliğe bakar: aktarılan kasın hem kuvveti hem alabildiği yol yeni görevine yetmelidir.

## 6. Kasların rolleri

Bir kasın rolü sabit değildir; **yapılan harekete göre** değişir. Biceps, dirsek bükülürken agonist, dirsek kuvvetle açılırken antagonisttir.

| Rol | Tanım | Bardağı ağza götürürken |
|---|---|---|
| Agonist (asıl hareket ettirici) | Hareketi başlıca yapan kas | Biceps brachii, brachialis |
| Antagonist | Karşı hareketi yapan kas; gevşeyip uzayarak izin verir | Triceps brachii |
| Sinerjist | Agoniste yardım eden ya da istenmeyen hareketini gideren kas | Brachioradialis; el bileğini düz tutan önkol kasları |
| Stabilizatör (fiksatör) | Agonistin başlangıç kemiğini sabitleyen kas | Trapezius, serratus anterior, rotator manşet |

```sekil biyomekanik/h06-roller.svg 600x440 | Bardak ağza götürülürken kasların görev dağılımı.
Önden görünüşte biceps koyu turuncu ile agonist, önkol kasları şeftali rengiyle sinerjist olarak boyalıdır. Arkadan görünüşte triceps mavi ile antagonist, trapezius yeşil ile stabilizatör olarak gösterilir.
kaynak: Kas haritası: react-native-body-highlighter, MIT | https://github.com/HichamELBSI/react-native-body-highlighter
```

### Sinerjistin iki işi

1. **Yardımcı sinerji:** Aynı harekete katkı verir. Brachioradialis dirsek fleksiyonuna yardım eder.
2. **Nötralizasyon (gerçek sinerji):** Agonistin istenmeyen ikinci hareketini söndürür. Biceps dirseği bükerken önkolu supinasyona da çevirir; bardak dökülmesin diye **pronator teres** bu dönmeyi dengeler.

En çok sorulan örnek yumruk yapmadır. Parmak fleksörleri bileği de bükmek ister. **El bileği ekstansörleri** bileği yaklaşık 20–35° ekstansiyonda tutar; böylece parmak fleksörleri elverişli boyda kalır ve kavrama güçlenir.

### Birlikte kasılma

**Kokontraksiyon** (co-contraction), agonist ile antagonistin aynı anda kasılmasıdır. Eklemi sertleştirir ve korur; ağır tepsi taşırken ya da yeni bir beceri öğrenirken artar. Bedeli fazladan enerji ve eklem kompresyonudur: iki kasın eklem ucundaki momentleri birbirinden çıkar, ama eklemi bastıran kuvvetleri **toplanır**.

```tahta Örnek: kokontraksiyonun bedeli
Soru :: Dirsekte 12 N·m'lik dış moment dengeleniyor. Fleksörlerin moment kolu 4 cm, triceps'inki 2 cm. Triceps 100 N ile birlikte kasılırsa fleksör kuvveti ne kadar artar?
Yalnız fleksörler çalışınca gereken kuvvet :: 12 / 0,04 = 300 N
Triceps ters yönde moment üretir :: 100 × 0,02 = 2 N·m
Fleksörler iki momenti birden karşılar :: 12 + 2 = 14 N·m
Yeni fleksör kuvvetini bul :: 14 / 0,04 = 350 N
Sonuç: aynı iş için kasların toplam kuvveti artar :: 350 + 100 = 450 N
```

Yükün kendisi değişmediği hâlde kasların toplam kuvveti 300 N'dan 450 N'a çıkar. Beceri geliştikçe gereksiz kokontraksiyon azalır, hareket akıcılaşır ve daha az yorar. İnme sonrası görülen aşırı kokontraksiyon ise hareketi yavaşlatır: danışan dirseğini açmak isterken fleksörleri de kasılır ve kol yarı yolda kalır.

### Kuvvet çifti

İki ya da daha çok kas farklı yönlere çekip aynı yönde döndürüyorsa bir **kuvvet çifti** oluştururlar. Üst ve alt trapezius ile serratus anterior'un skapulayı yukarı döndürmesi örnektir. Tek kasın zayıflaması yalnız kuvveti azaltmaz, dönmenin merkezini de bozar.

> ⚠️ Sık yapılan hata: Rolü kasa kalıcı olarak yapıştırmak. "Triceps antagonisttir" cümlesi eksiktir; "dirsek fleksiyonunda triceps antagonisttir" doğrudur. Önce hareketi yazın, sonra rolü verin.

## 7. Aktif ve pasif yetersizlik

Birden çok eklemi geçen kaslara **çok eklemli kas** denir (hamstringler, rectus femoris, gastrocnemius, parmak fleksörleri, biceps, triceps uzun başı). Bu kaslar bütün eklemlerde aynı anda tam yolu karşılayacak kadar kısalamaz ve uzayamaz.

| | Aktif yetersizlik | Pasif yetersizlik |
|---|---|---|
| Hangi kas? | Hareketi yapan (agonist) | Karşı taraftaki gerilen (antagonist) |
| Kasın durumu | Çok **kısalmış**, artık yeterli kuvvet üretemez | Çok **uzamış**, daha fazla gerilemez |
| Nedeni | Aktin-miyozin örtüşmesi elverişsiz | Pasif gerilim çok yüksek |
| Sonuç | Hareket zayıflar, tamamlanamaz | Hareket durur ya da öteki eklem kendiliğinden oynar |
| Örnek | Bilek bükülüyken yumruk zayıflar | Diz düzken kalça az bükülür |

```sekil biyomekanik/h06-pasif-yetersizlik.svg 600x368 | Hamstringlerin pasif yetersizliği.
Solda diz bükülüyken hamstring gevşektir ve kalça yaklaşık 120 dereceye kadar bükülür. Sağda diz düzken hamstring hem kalçada hem dizde gerilir, kalça fleksiyonu yaklaşık 70–90 derecede durur.
```

### Kendinizde deneyin

1. Bileğinizi tam fleksiyona getirip yumruk yapmayı deneyin. Yumruk zayıftır ve tam kapanmaz.
2. Aynı anda elinizin sırtında gerginlik duyarsınız.

Burada **ikisi birden** vardır: parmak fleksörleri aktif, parmak ekstansörleri pasif yetersizliktedir.

### Tendonun alması gereken yol

Bir tendonun eklemi döndürürken kaydığı yol, moment kolu ile radyan cinsinden açının çarpımıdır.

```tahta Örnek 6: yumruk ve bilek açısı
Soru :: Derin parmak fleksörünün moment kolları MKF'de 10 mm, proksimal interfalangealde 8 mm, distal interfalangealde 5 mm, bilekte 12 mm olsun. Parmak 90°, 100° ve 70° bükülüyor. Kas en çok 40 mm kısalabiliyorsa bilek 60° fleksiyondayken yumruk tamamlanır mı?
MKF'deki yol, açı radyana çevrilerek bulunur :: 10 × 1,571 ≈ 15,7 mm
Proksimal interfalangeal eklemdeki yol :: 8 × 1,745 ≈ 14,0 mm
Distal interfalangeal eklemdeki yol :: 5 × 1,222 ≈ 6,1 mm
Parmak için gereken toplam yolu al :: 15,7 + 14,0 + 6,1 = 35,8 mm
Bilek fleksiyonu ek kısalma ister :: 12 × 1,047 ≈ 12,6 mm
İki isteği topla :: 35,8 + 12,6 = 48,4 mm
Sonuç: gereken yol, kasın yolundan büyüktür :: 48,4 mm > 40 mm
Bilek nötrdeyken 35,8 mm yeterlidir. Bilek bükülünce 8,4 mm eksik kalır; bu aktif yetersizliktir.
```

Moment kolları örnek için seçilmiş yaklaşık değerlerdir.

### Yetersizlikten yararlanmak: tenodez

C6 düzeyinde omurilik yaralanması olan bir kişi parmaklarını istemli bükemeyebilir ama bileğini ekstansiyona getirebilir. Bilek ekstansiyonda parmak fleksörleri pasif olarak gerilir ve parmaklar kapanır; bilek bırakılınca açılır. Buna **tenodez kavraması** denir. Bu kişide parmak fleksörleri, bilek ve parmaklar aynı anda açık tutularak **tam gerilmez**; gevşerlerse kavrama kaybolur.

## 8. Kas yorgunluğu

**Kas yorgunluğu** (muscle fatigue), çalışma sürerken kasın üretebileceği en büyük kuvvetin ya da gücün **geri dönebilir** biçimde azalmasıdır. İki noktaya dikkat edin:

- Yorgunluk, iş bırakıldığı anda değil, çalışma başladıktan kısa süre sonra başlar. Kişi tepsiyi hâlâ tutuyor olabilir; ama o anda "var gücünle sık" denirse baştakinden az kuvvet üretir.
- İşin sürdürülemediği ana **görev yetmezliği** (task failure) denir. Yorgunluk süreçtir, görev yetmezliği onun sonucudur.

Yorgunluk **güçsüzlükten** de ayrılır. Güçsüz kas dinlenmişken de az kuvvet üretir; yorgun kas dinlenince toparlanır. "Danışan sabah ilk denemede de kavanozu açamıyor mu, yoksa üçüncü kavanozda mı zorlanıyor?" sorusu bu ayrımı yapar.

### Yorgunluk nerede doğar?

İstemli kasılma, beyinden kas lifine uzanan bir zincirdir. Zincirin her halkası yorulabilir.

```sekil biyomekanik/h06-yorgunluk-zinciri.svg 600x470 | Merkezî ve periferik yorgunluğun yeri.
Yukarıdan aşağıya beş basamak: motor korteks, omurilikteki motor nöron, periferik sinir ve sinir-kas kavşağı, lif zarı ile kalsiyum salınımı, çapraz köprüler. İlk ikisi merkezî, son üçü periferik yorgunluk olarak işaretlidir.
```

| | Merkezî yorgunluk (central) | Periferik yorgunluk (peripheral) |
|---|---|---|
| Yeri | Beyin ve omurilik | Periferik sinirin uç bölümü, sinir-kas kavşağı ve kasın kendisi |
| Ne olur? | Motor nöronlara giden istemli uyarı azalır | Uyarı gelir ama kas ona eskisi kadar kuvvetle yanıt vermez |
| Belirgin olduğu iş | Düşük kuvvetli, uzun süren iş | Yüksek kuvvetli, kısa süren iş |
| Nasıl anlaşılır? | Kişi en güçlü kasılmadayken sinire elektrik uyarısı verilince kuvvet **artar** | Dinlenen kasa verilen uyarıya yanıt **küçülmüştür** |

Son satırdaki yöntem **araya giren uyarı** (twitch interpolation) testidir. Mantığı basittir: dışarıdan verilen uyarı fazladan kuvvet çıkarabiliyorsa sinir sistemi kasın tamamını kullanmıyor demektir.

> ⚠️ Sık yapılan hata: Merkezî yorgunluğu "isteksizlik" saymak. Merkezî yorgunluk sinir sisteminde ölçülebilen bir uyarı azalmasıdır; kişi elinden geleni yapıyor olabilir. Çoğu işte iki tür **birlikte** bulunur, yalnız payları değişir.

### Kasın içinde ne değişir?

1. **Fosfat birikir.** ATP ve fosfokreatin parçalanınca ortama inorganik fosfat çıkar. Fosfat, çapraz köprünün güçlü bağlanma basamağını zorlaştırır; köprü başına kuvvet azalır.
2. **Kalsiyum salınımı azalır.** Sarkoplazmik retikulumdan daha az kalsiyum çıkar, filamentlerin kalsiyuma duyarlığı da düşer. Daha az köprü kurulur.
3. **Zar uyarılabilirliği bozulur.** Sık uyarıda potasyum lifin dışında birikir; aksiyon potansiyeli lifin derinine zayıf ulaşır.
4. **Yakıt azalır.** Uzun süren işte glikojen depoları boşalır; kalsiyum salınımı bundan da etkilenir.
5. **Kan akımı kısıtlanır.** Kasılan kas kendi damarlarını sıkıştırır. Kuvvet arttıkça oksijen gelişi ve artıkların uzaklaşması zorlaşır; güçlü izometrik kasılmada akım büyük ölçüde durabilir.

> ⚠️ Sık yapılan hata: "Kas laktik asit biriktiği için yorulur ve ertesi gün bu yüzden ağrır." Güncel görüşte başlıca etkenler fosfat birikimi ve kalsiyum salınımının azalmasıdır. Laktat, çalışma bittikten sonra kısa sürede uzaklaştırılır; 24–72 saatte belirginleşen gecikmiş kas ağrısının (DOMS) nedeni ise alışılmamış **eksantrik** çalışmanın yaptığı küçük doku hasarı ve ardından gelen onarımdır.

## 9. Dayanma süresi ve toparlanma

### Neden her iş aynı biçimde yormaz?

Yorgunluğun tek bir nedeni yoktur; baskın neden işe göre değişir. Buna **göreve bağlılık** (task dependency) ilkesi denir.

| Etken | Daha çabuk yorar | Neden? | Günlük örnek |
|---|---|---|---|
| Kuvvet düzeyi | Azami kuvvete yakın çalışmak | Çabuk yorulan büyük üniteler katılır, damarlar sıkışır | Güçsüz elle kavanoz açmak |
| Kasılma tipi | Uzun izometrik tutuş | Gevşeme olmadığı için kan akımı yenilenmez | Telefonu kulakta tutmak |
| Süre ve ara | Ara vermeden sürdürmek | Toparlanmaya zaman kalmaz | Bütün çamaşırı bir seferde asmak |
| Lif tipi | Tip II lifi çok olan kas | Anaerobik yolu kullanır | Hızlı merdiven çıkmak |
| Kas boyu, moment kolu | Uzakta, elverişsiz açıda çalışmak | Aynı yük için daha çok kuvvet gerekir | Kolu uzatarak ütü yapmak |
| Kokontraksiyon | Eklemi kasarak çalışmak | Karşıt kaslar da enerji harcar | Yeni öğrenilen yazı yazma |

Eksantrik çalışma aynı yük için daha az enerji ister, bu yüzden iş sırasında daha az yorar; ama alışılmamışsa sonraki günlerde ağrı ve güç kaybı bırakabilir.

### Yük azalınca süre ne kadar uzar?

Bir işin zorluğu yükün kendisiyle değil, kişinin azami kuvvetinin (en büyük istemli kasılma, MVC) **yüzde kaçını** istediğiyle belirlenir. Tutulabilen süre bu yüzdeyle düz orantılı azalmaz; eğri dik düşer.

```sekil biyomekanik/h06-dayanma.svg 600x430 | İzometrik tutuşta kuvvet yüzdesi ile dayanma süresi.
Yatay eksende azami kuvvetin yüzdesi, düşeyde dakika vardır. Eğri yüzde 10'da yaklaşık 10,4, yüzde 20'de 5,3, yüzde 40'ta 1,4 dakikadan geçer; kuvvet yüzde 40'tan 20'ye inince süre yaklaşık dört katına çıkar.
```

Ergonomide bu eğri çoğu kez üstel bir bağıntıyla yaklaşık gösterilir. Aşağıdaki örnekte `t = 20,5·e^(−0,068·y)` kullanılıyor (y: kuvvet yüzdesi, t: dakika). Katsayılar yalnız bu örnek içindir; sınavda bağıntı soruda verilir.

```tahta Örnek 7: tencereyi yaklaştırmak ne kazandırır?
Soru :: Azami dirsek fleksiyon momenti 40 N·m olan danışan, 40 N'luk tencereyi önce dirsekten 40 cm, sonra 20 cm uzakta tutuyor. Tutma süreleri yaklaşık kaç dakikadır?
Uzakta gereken moment, kuvvet çarpı moment koludur :: 40 × 0,40 = 16 N·m
Bunun azami momente oranını bul :: 16 / 40 = %40
Modelde y = 40 yaz :: t = 20,5 × e^(−2,72) ≈ 1,4 dk
Yakında moment kolu yarıya iner :: 40 × 0,20 = 8 N·m
Oran da yarıya iner :: 8 / 40 = %20
Modelde y = 20 yaz :: t = 20,5 × e^(−1,36) ≈ 5,3 dk
Sonuç: iki süreyi oranla :: 5,3 / 1,4 ≈ 3,8 kat
Bu örnekte yük yarıya inince süre iki değil yaklaşık dört kat uzar. Önkolun ağırlığı hesaba katılmamıştır.
```

Model bir ortalamadır; süre kasa, ekleme ve kişiye göre belirgin değişir. Sınavda önemli olan eğrinin **biçimidir**: kuvveti biraz azaltmak süreyi çok uzatır.

**Klinik sonucu:** Bir sürahiyi tutmak 40 N kavrama kuvveti istesin. Azami kavrama kuvveti 400 N olan biri bunu gücünün %10'uyla, kuvveti 100 N'a düşmüş danışan %40'ıyla yapar. İş aynıdır, ama danışandan istenen kuvvet yüzdesi dört katıdır. Güçsüzlük bu yüzden yorgunluk olarak yaşanır; kası güçlendirmek de yükü hafifletmek de aynı yüzdeyi düşürür.

### Toparlanma

Toparlanma iki hızda olur.

- **Hızlı bölüm (saniyeler, dakikalar):** Kan akımı döner, fosfokreatin yenilenir, iyon dengesi düzelir. Kuvvetin çoğu birkaç dakikada geri gelir.
- **Yavaş bölüm (saatler, bazen günler):** Kalsiyum salınımındaki bozukluk ve doku hasarı daha geç düzelir. Kas en güçlü kasılmada iyileşmiş görünür, ama günlük işlerin istediği düşük uyarı sıklığında hâlâ zayıftır. Buna **düşük frekans yorgunluğu** denir. Glikojenin yenilenmesi de yaklaşık bir gün sürer.

Dinlenmenin **ne zaman** verildiği de önemlidir. Toparlanmanın hızlı bölümünden yararlanmak için ara, kas tükenmeden verilmelidir.

```sekil biyomekanik/h06-mola.svg 600x410 | Aralıksız ve aralıklı çalışmada azami kuvvetin değişimi.
Turuncu eğri aralıksız çalışmada hızla düşer ve işin istediği kuvvet çizgisinin altına iner; iş bırakılır. Mavi testere dişi eğri kısa molalarda yeniden yükselir ve aynı sürede çizginin üstünde kalır. Eğriler şematiktir.
```

```tahta Örnek 8: çalışma oranı
Soru :: Danışan hamur yoğururken 9 s sıkıp 3 s gevşiyor. Terapist 6 s sıkma, 6 s gevşeme öneriyor. Çalışma oranları ve 10 dakikadaki toplam sıkma süreleri nedir?
İlk düzende bir döngünün uzunluğunu bul :: 9 + 3 = 12 s
Çalışma oranı, sıkma süresinin döngüye oranıdır :: 9 / 12 = %75
Yeni düzende de döngü 12 saniyedir :: 6 / 12 = %50
On dakikayı saniyeye çevir :: 10 × 60 = 600 s
İlk düzendeki toplam sıkma süresi :: 600 × 0,75 = 450 s
Yeni düzendeki toplam sıkma süresi :: 600 × 0,50 = 300 s
Sonuç: toplam sıkma süresi üçte bir azalır, dinlenme iki katına çıkar :: 150 s → 300 s
```

## 10. Yorgunluğu değerlendirmek

Danışanın "yoruluyorum" sözü iki ayrı şeyi anlatabilir ve ikisi ayrı ölçülür.

- **Yorulabilirlik** (fatigability): Başarımdaki ölçülebilir düşüş. Kuvvet, hız ya da tekrar sayısı azalır.
- **Algılanan yorgunluk** (perceived fatigue): Kişinin duyduğu bitkinlik ve enerji azlığı. Kas testi olağanken de yüksek olabilir.

| Yöntem | Ne ölçer? | Nasıl uygulanır? |
|---|---|---|
| Yinelemeli ya da sürekli kavrama (dinamometre) | Yorulabilirlik | İlk ve son kuvvet karşılaştırılır |
| Yüzeyel EMG | Kasın elektriksel etkinliği | Azami altı sürekli tutuşta sinyalin büyüklüğü artar, frekansı düşer |
| Borg ölçeği | Çaba algısı | 6–20 ya da 0–10 arasında puan, iş sırasında sorulur |
| Yorgunluk Şiddet Ölçeği (FSS) | Yorgunluğun günlük yaşama etkisi | 9 madde, her biri 1–7; ortalaması alınır |
| Aktivite günlüğü | Yorgunluğun gün içindeki dağılımı | Saat, iş ve 0–10 yorgunluk puanı yazılır |

EMG bulgusunun nedeni 1. bölümdeki ilkedir: yorulan ünitelerin açığını kapatmak için yeni üniteler çağrılır, **aynı kuvvet için daha çok uyarı** gerekir. Danışan bunu titreme ve yükün "ağırlaşması" olarak anlatır.

```tahta Örnek 9: iki ölçümü birlikte okumak
Soru :: Danışanın kavrama kuvveti ilk sıkışta 250 N, onuncu sıkışta 175 N. FSS maddeleri 5, 6, 4, 5, 7, 5, 4, 6, 3. Yorgunluk indeksini ve FSS ortalamasını bul.
İlk ve son kuvvetin farkını al :: 250 − 175 = 75 N
Kaybı başlangıç kuvvetine böl :: 75 / 250 = %30
Dokuz maddenin puanlarını topla :: 5 + 6 + 4 + 5 + 7 + 5 + 4 + 6 + 3 = 45
Toplamı madde sayısına böl :: 45 / 9 = 5,0
Sonuç: kas yorulabilir, algılanan yorgunluk da yüksektir :: %30 ve 5,0
FSS'de 4 ve üzeri sık kullanılan bir sınırdır; tek başına tanı koydurmaz.
```

### Hastalıklarda yorgunluk

| Durum | Yorgunluğun özelliği | Ergoterapide dikkat |
|---|---|---|
| Multipl skleroz | **Birincil:** hastalığın merkezî sinir sistemindeki etkisi. **İkincil:** uyku bozukluğu, depresyon, hareketsizlik, ilaçlar. Isıyla artabilir | Serin ortam, zor işi iyi saate koymak, enerji koruma eğitimi |
| İnme | Kas gücü geri gelse de bitkinlik sürebilir; hareket daha çok çaba ister | Kısa seanslar, dikkat isteyen işle fiziksel işi ayırmak |
| Myastenia gravis | Sorun sinir-kas kavşağındadır; güçsüzlük kullandıkça artar, dinlenince azalır | Önemli işi sabaha ya da ilacın etkili olduğu saate koymak |
| KOAH, kalp yetmezliği | Oksijen sunumu yetersizdir; nefes darlığı eşlik eder | Oturarak çalışmak, soluğu tutmamak, kolu yukarıda tutan işi azaltmak |
| Romatoid artrit | İltihap, ağrı ve uyku bozukluğu birlikte etkiler | Eklem koruma ile enerji korumayı birlikte öğretmek |

Sağlıklı yorgunluk işle orantılıdır ve dinlenince geçer. **Hastalık yorgunluğu** ise işle orantısız olabilir, dinlenmekle tam geçmeyebilir ve günlük rolleri bozar. Yeni başlayan ya da hızla artan yorgunluk hekime yönlendirilir; kansızlık, tiroit hastalığı ve enfeksiyon gibi düzeltilebilir nedenler atlanmamalıdır.

## 11. Enerji koruma

### Dört ilke

**Enerji koruma** (energy conservation), işi bırakmak değil; aynı işi daha az enerjiyle, önemli rollere enerji kalacak biçimde yapmaktır.

1. **Planla:** Malzemeyi başlamadan topla, zor işleri haftaya ve güne yay.
2. **Önceliklendir:** "Bunu yapmam şart mı, bugün mü, ben mi?" Kişi için anlamlı iş korunur, ötekiler devredilir ya da atlanır.
3. **Tempoyu ayarla:** Yorulduktan sonra değil, **yorulmadan önce** dinlen. Ağır işle hafif işi sırayla yap.
4. **Pozisyonu ve aracı düzelt:** Otur, yükü gövdeye yaklaştır, dirsekleri daya, taşımak yerine tekerlekli servis kullan.

Dördüncü ilke doğrudan bu haftanın ve 3. haftanın mekaniğidir: moment kolu kısalınca gereken kuvvet, kuvvet yüzdesi düşünce yorgunluk azalır.

```tahta Örnek 10: aynı işi oturarak yapmak
Soru :: 70 kg bir danışan 20 dakika sebze doğruyor. İşin enerji düzeyi ayakta 3 MET, oturarak 2 MET alınsın. Harcanan enerjileri karşılaştır.
Dakikadaki enerji için bağıntıyı yaz :: E = MET × 3,5 × kütle / 200
Ayakta çalışmada değerleri yerine koy :: 3 × 3,5 × 70 / 200 ≈ 3,68 kcal/dk
Yirmi dakikayla çarp :: 3,675 × 20 = 73,5 kcal
Oturarak çalışmada aynı hesabı yap :: 2 × 3,5 × 70 / 200 = 2,45 kcal/dk
Yirmi dakikayla çarp :: 2,45 × 20 = 49 kcal
Sonuç: farkı başlangıca böl :: 24,5 / 73,5 ≈ %33 daha az
MET değerleri örnek için seçilmiştir.
```

### Vaka: multipl sklerozlu danışanın salı günü

42 yaşında, iki çocuklu bir danışan öğleden sonra "pilim bitiyor" diyor. Salı günü sabah alışverişe gidiyor, dönünce ayakta yemek pişiriyor, ütü yapıyor; akşam çocuklarıyla ders çalışamadan uyuyakalıyor. Onun için en önemli iş, akşamki ders saati.

```sekil biyomekanik/h06-gun-plani.svg 600x500 | Aynı gün, iki plan: işler yığılınca ve yayılınca.
Üst satırda alışveriş, yemek ve ütü sabaha yığılmıştır; akşam ders saati yapılamaz. Alt satırda yemek oturarak hazırlanır, iki dinlenme arası konur, ütü başka güne ve oturarak yapılmak üzere taşınır, akşam ders saatine enerji kalır.
```

| Basamak | Uygulama |
|---|---|
| Değerlendir | Bir haftalık aktivite günlüğü, FSS, kavramada yorulabilirlik; uyku ve ilaç saatleri |
| Çözümle | Üç ayakta iş art arda; ütüde kol gövdeden uzakta izometrik çalışıyor; mutfak sıcak |
| Önceliklendir | Akşam ders saati korunur; alışveriş internetten ya da eşi tarafından yapılır |
| Uyarla | Yemek oturarak ve serin saatte, ütü ayrı güne ve oturarak; işlerin arasında yorulmadan 10–15 dakika dinlenme |
| İzle | Dört hafta sonra günlük ve FSS yinelenir; ders saatinin haftada kaç kez yapılabildiği sayılır |

Bu yaklaşımın dayanağı vardır: MS'li 169 kişiyle yapılan rastgele kontrollü bir çalışmada, ergoterapistlerin yürüttüğü altı haftalık enerji koruma kursu yorgunluğun etkisini azaltmıştır (Mathiowetz ve ark., 2005).

> 💡 Dinlenme tek başına çözüm değildir. Uzun süre hareketsiz kalan kas zayıflar, aynı iş kuvvetin daha büyük yüzdesini ister ve kişi daha çabuk yorulur. Enerji koruma, kişiye uygun düzenli egzersizle birlikte planlanır.

## 12. Kasın kullanıma ve kullanılmamaya uyumu

Kas, üzerine binen işe göre yapısını değiştirir. Düzenli yüklenince güçlenir, kullanılmayınca zayıflar. İkisi de bu haftanın kavramlarıyla açıklanır: motor ünite, kesit alanı ve sarkomer sayısı.

### Kuvvet iki yoldan artar

| | Sinirsel uyum | Kas büyümesi (hipertrofi) |
|---|---|---|
| Ne değişir? | Daha çok ünite katılır, ateşleme hızı artar, gereksiz kokontraksiyon azalır | Liflere yan yana yeni miyofibril eklenir, kesit alanı büyür |
| Ne zaman? | İlk haftalarda baskındır | Haftalar içinde belirginleşir, aylarca sürer |
| Kas görünüşü | Pek değişmez | Kalınlaşır |

Bu yüzden danışan ikinci haftada "kolum kalınlaşmadı" dese de kavanozu açmaya başlayabilir. Büyüme başlıca **lif kalınlığının** artmasıdır; lif sayısının artışı insanda küçük bir pay sayılır.

### Kuvvetlendirmenin ilkeleri

1. **Aşırı yüklenme** (overload): Yük, kasın alıştığı düzeyin üstünde olmalıdır.
2. **Aşamalı artış** (progression): Kas uyum sağladıkça yük, tekrar ya da süre küçük basamaklarla artırılır.
3. **Özgüllük** (specificity): Kazanç, çalışılan açıya, hıza ve kasılma tipine yakındır. Kalkmayı geliştirmek için en iyi çalışma, kalkmanın kendisidir.
4. **Geri dönüş** (reversibility): Çalışma bırakılınca kazanç azalır.

**İzometrik** çalışma eklem hareketi ağrılıyken seçilir, kazancı daha çok çalışılan açıdadır. **Konsantrik** ve **eksantrik** çalışma hareket boyunca kazandırır; eksantrik bölüm büyük kuvvet üretir, ama alışılmamış danışanda azdan başlanır.

```tahta Örnek: kuvvet artınca iş neden kolaylaşır?
Soru :: Bir danışanda sandalyeden kalkmak her dizde 50 N·m istiyor. En büyük diz ekstansiyon momenti 60 N·m'den 75 N·m'ye çıkarsa kullandığı yüzde nasıl değişir?
Başlangıçta işin istediğini en büyük momente böl :: 50/60 = %83
Çalışmadan sonra aynı işi yeni değere böl :: 50/75 = %67
Kuvvetteki artışı bul :: (75 − 60)/60 = %25
Sonuç: iş aynı kalır, istenen pay küçülür :: %83 → %67
```

Yedek kuvvet büyüyünce kişi hem daha geç yorulur hem de sendelediğinde kullanabileceği bir pay kalır.

### Kullanılmayan kas: atrofi

**Atrofi**, liflerin incelip kesit alanının küçülmesidir. Yatak istirahatinde ve alçıda ilk günlerden başlar. En çok yer çekimine karşı çalışan kaslar (quadriceps, soleus, gluteal kaslar) etkilenir. Kas **kısa** konumda sabitlenirse seri sarkomer de azalır; hem kuvvet hem boy yitirilir. Sinir kesisinden sonraki atrofi, uyarı hiç gelmediği için daha hızlı ve ağırdır.

**Sarkopeni**, yaşlanmayla kas kütlesinin, kuvvetinin ve işlevin azalmasıdır. Motor nöron sayısı azalır, sahipsiz liflerin bir bölümünü komşu nöronlar üstlenir; **Tip II lifler** daha çok incelir. Bu nedenle hızlı kuvvet üretimi, yavaş ve en büyük kuvvetten daha çabuk bozulur: kişi yürür, ama ayağı takılınca adımı yetişmez.

**Ergoterapide:** 78 yaşındaki danışan hastaneden sonra klozetten kalkamıyor. İlk gün klozet yükseltilir; böylece istenen moment düşer. Ardından aynı iş, yükseklik basamak basamak azaltılarak günde birkaç kısa kümede çalışılır. Uyarlama güvenliği, aşamalı yüklenme gücü sağlar. Beslenme ve ağrı için ekiple görüşülür.

> ⚠️ Sık yapılan hata: İlk iki haftadaki kuvvet artışını kas büyümesiyle açıklamak. Bu dönemde kazancın çoğu **sinirseldir**. İkinci hata, yaşlı kasın güçlenemeyeceğini sanmaktır; uygun ve aşamalı yüklenmeye ileri yaşta da yanıt verir.

## 13. Elle kas testi (0–5)

**Elle kas testi** (manual muscle testing, MMT), bir kas grubunun kuvvetini **yer çekimi** ve uygulayıcının elle verdiği **dirençle** karşılaştırıp 0–5 arasında derecelendirir. Araç istemez, yatak başında yapılabilir; bu yüzden sinir ve kas hastalıklarında ilk değerlendirmedir.

| Derece | Ad | Bulgu | Dirsek fleksiyonunda örnek |
|---|---|---|---|
| 0 | Yok | Kasılma görülmez ve elle duyulmaz | Biceps tendonunda gerilme duyulmaz |
| 1 | Eser | Kasılma elle duyulur, hareket yok | Tendon gerilir, önkol oynamaz |
| 2 | Zayıf | Yer çekimi **etkisizken** tam hareket | Kol masada desteklenmişken dirsek yatayda bükülür |
| 3 | Orta | Yer çekimine **karşı** tam hareket, direnç kaldıramaz | Otururken el omza gider, hafif dirençte düşer |
| 4 | İyi | Yer çekimine ve **orta** dirence karşı | Direnç artınca çözülür |
| 5 | Normal | **Tam** dirence karşı konumunu korur | Uygulayıcı kolu açamaz |

Ara durumlar + ve − ile gösterilir; örneğin 3+, hafif dirence kısa süre karşı koyabilmektir.

### Uygulama sırası

1. **Pasif hareketi denetle.** Eklem sertse kas zayıf sanılabilir; derece, var olan açıklığa göre verilir.
2. **Yer çekimine karşı** konumla başla (3. derecenin sınavı). Başarırsa direnç ekle, başaramazsa yer çekimini etkisiz kılan konuma geç.
3. **Üst segmenti sabitle.** Dirsek test edilirken üst kol sabit değilse omuz telafi eder.
4. **Direnci segmentin uç bölümüne, harekete ters yönde** ve yavaş artırarak ver. Araya ikinci eklemi sokma.
5. **İki yanı karşılaştır**, önce sağlam yanı ölç. Eklem açısını ve konumu yaz (3. bölüm).

Çok eklemli kasta öteki eklemin konumu sonucu değiştirir: hamstringler yüzüstü yatarken aktif yetersizliğe yaklaşır (7. bölüm).

### Dereceler eşit aralıklı değildir

"3, 5'in yarısından çoktur; demek ki kuvvetin %60'ı var" çıkarımı yanlıştır. 3. derece yalnız segmentin **kendi ağırlığını** kaldırabilmektir.

```tahta Örnek 11: 3. derece kuvvetin yüzde kaçıdır?
Soru :: 700 N ağırlığındaki kişide önkol ile elin ağırlığı vücudun %2,2'si, dirseğe uzaklığı 16 cm. Sağlıklı en büyük dirsek fleksiyon momenti 60 N·m alınırsa 3. derece bunun kaçta kaçıdır?
Önkol ile elin ağırlığını bul :: 700 × 0,022 = 15,4 N
Ağırlığın dirseğe göre momentini bul :: 15,4 × 0,16 ≈ 2,46 N·m
Bu momenti en büyük momente böl :: 2,46 / 60 ≈ %4
Sonuç: 3. derece, dirsekte sağlıklı kuvvetin küçük bir parçasıdır :: yaklaşık %4
Ağır segmentlerde (örneğin kalça) bu pay daha büyüktür. 60 N·m örnek değerdir.
```

Bunun iki sonucu vardır:

- 3. derece "yarı iyileşti" demek değildir. Danışan boş eliyle ağzına uzanabilir, dolu bardağı kaldıramaz.
- 4. derece çok geniş bir aralığı kaplar. Kuvveti iki katına çıkan danışan yine 4 alabilir; ilerlemeyi izlemek için **el dinamometresi** daha duyarlıdır.

### Ne zaman güvenilmez?

| Durum | Neden? |
|---|---|
| Ağrı | Kişi ağrı yüzünden bırakır; sonuç "ağrıyla sınırlı" diye yazılır |
| Spastisite, istemli denetim bozukluğu | Tek kası ayrı çalıştıramaz; tonus kuvvet gibi görünür |
| Kavrama güçlüğü | Yönerge anlaşılmaz |
| Yeni kırık, tendon onarımı | Direnç dokuya zarar verir; hekim izni olmadan yapılmaz |
| Yorulan kas (myastenia gravis) | Tek deneme olağan çıkabilir; **yinelemeli** test gerekir |

**Vaka:** Radial sinir yaralanmasından sonra el bileği ekstansörü 2. derecede olan danışan bardağı kavrayamıyor. Kas yer çekimine karşı bileği kaldıramadığı için splint kavramada bileği ekstansiyonda tutar, çalışma önkol masada yan dururken (yer çekimi etkisizken) yapılır. 3. dereceye geçince önkol masaya avuç aşağı konur; hafif sünger, sonra boş bardakla sürdürülür. Derece, **hangi konumda hangi işin** verileceğini gösterir.

> ⚠️ Sık yapılan hata: 2. dereceyi "yer çekimine karşı yarım hareket" diye tanımlamak. 2. derecede yer çekimi **etkisizdir** ve hareket **tamdır**.

## 14. Ergoterapide uygulama

### Aktivite çözümlemesi: tencereyi raftan indirmek

| Basamak | Hareket | Başlıca kas | Kasılma | Dikkat |
|---|---|---|---|---|
| Uzanmak | Omuz fleksiyonu | Ön deltoid, serratus anterior | Konsantrik | Skapula stabilizatörleri çalışmalı |
| Kavramak | Parmak fleksiyonu | Parmak fleksörleri | Konsantrik, sonra izometrik | Bilek hafif ekstansiyonda |
| İndirmek | Omuz ekstansiyonu | Ön deltoid | **Eksantrik** | Yavaş inerse yük frenlenir |
| Taşımak | Dirsek 90° sabit | Biceps, brachialis | İzometrik | Yük gövdeye yakın |
| Bırakmak | Dirsek ekstansiyonu | Dirsek fleksörleri | Eksantrik | Son santimetrelerde kontrol |

### Vaka 1: Sandalyeye "düşerek" oturan danışan

70 yaşında bir danışan kolçaktan destek alarak kalkabiliyor, ama otururken son bölümde kendini bırakıyor.

- **Çözümleme:** Oturuşta yer çekimi diz ve kalçayı büker. Hareketi quadriceps ile gluteus maximus eksantrik olarak frenlemelidir. Son bölümde diz çok büküldüğü için dış moment büyür.
- **Müdahale:** Yükseltilmiş oturakla başlanır; böylece gereken diz fleksiyonu ve moment küçülür. "Üçe kadar sayarak otur" yönergesiyle eksantrik kontrol çalışılır. Oturak kademeli alçaltılır.

### Vaka 2: Radial sinir yaralanması ve zayıf kavrama

Danışanın parmak fleksörleri sağlam, ama bileği düşük duruyor ve kavanozu tutamıyor.

- **Çözümleme:** El bileği ekstansörleri çalışmadığı için sinerjist görev kaybolmuştur. Bilek fleksiyona kaçınca parmak fleksörleri fazla kısalır (aktif yetersizlik), ekstansörler gerilir (pasif yetersizlik).
- **Müdahale:** Bileği yaklaşık 20–30° ekstansiyonda tutan splint, parmak fleksörlerini elverişli boya getirir. Fleksör kas güçlenmediği hâlde kavrama hemen iyileşir.

### Vaka 3: Çorap giyerken arkaya devrilen danışan

Danışan yatakta dizleri düz, uzun oturuşta ayağına uzanıyor. Hamstringler kısa olduğu için pelvis arkaya devriliyor ve bel yuvarlanıyor.

- **Çözümleme:** Diz ekstansiyonu ile kalça fleksiyonu birlikte istendiğinde hamstringler pasif yetersizliğe girer.
- **Müdahale:** Dizi bükerek ayağı karşı uyluğun üzerine almak hamstringi dizde gevşetir. Çorap giyme aracı gereken kalça fleksiyonunu azaltır.

## Sınavda nasıl çıkar?

1. **Kasılma tipi:** "Merdiven inerken quadriceps nasıl çalışır?" Yer çekimi yönü ile hareket yönünü karşılaştırın: yavaş ve yer çekimi yönünde ise eksantriktir.
2. **Eğri yorumu:** Uzunluk-gerilimde "kas aşırı uzayınca aktif kuvvet azalır, toplam kuvvet pasif gerilimle yeniden artabilir". Kuvvet-hızda sıra eksantrik, izometrik, konsantriktir.
3. **Hesap:** FKA = hacim / lif boyu; pennat kasta sonucu cosinüsle çarpın. Güç = kuvvet × hız.
4. **Büyüklük ilkesi:** Küçük ünite önce, büyük ünite sonra katılır; ayrılma sırası terstir.
5. **Rol ayırt etme:** Yumrukta el bileği ekstansörleri sinerjisttir. Rol, kasa değil harekete aittir.
6. **Aktif-pasif yetersizlik:** Kısalan agonist aktif, uzayan antagonist pasif yetersizliktedir. Aynı pozisyonda ikisi birlikte sorulabilir.
7. **Yorgunluk:** Merkezî ve periferik yorgunluğu yeri, belirtisi ve testiyle ayırın. Nedende "laktik asit" yetmez; fosfat birikimi, kalsiyum salınımı ve kan akımını yazın. Vakada enerji korumanın dört ilkesini işe uygulayın.
8. **Vaka:** Düşük el, uzun oturuş ve sandalyeye oturma örneklerinde biyomekanik gerekçe yazmanız beklenir.
9. **Kasın uyumu:** İlk haftalardaki kuvvet artışı sinirsel, sonraki artış daha çok hipertrofiyle açıklanır.

## Özet

- Motor ünite, bir alfa motor nöron ile uyardığı liflerdir. Kuvvet, ünite katılımı ve ateşleme hızıyla ayarlanır; katılım küçükten büyüğedir.
- Konsantrikte kas kısalır, izometrikte boyu değişmez, eksantrikte uzar. Yavaş indirme hareketleri eksantriktir.
- Aktif gerilim uygun boyda en yüksektir; kısa ve uzun boyda azalır. Pasif gerilim yalnız uzamada artar. Toplam, ikisinin toplamıdır.
- Kısalma hızlandıkça kuvvet azalır. Kuvvet sırası eksantrik, izometrik, konsantriktir. Güç orta hızda en büyüktür.
- En büyük kuvvet fizyolojik kesit alanıyla, kısalma yolu ve hızı lif boyuyla ilişkilidir. Tüylü kas güçlü, uzun lifli kas hızlıdır.
- Agonist hareketi yapar, antagonist karşı hareketin kasıdır, sinerjist yardım eder ya da istenmeyen hareketi söndürür, stabilizatör başlangıç kemiğini sabitler.
- Çok eklemli kas fazla kısalınca aktif, fazla uzayınca pasif yetersizlik görülür. Tenodez kavraması pasif gerilimden yararlanır.
- Yorgunluk, çalışma sırasında en büyük kuvvetin geri dönebilir azalmasıdır. Merkezîde uyarı azalır, periferikte kasın yanıtı küçülür. Süreyi, işin azami kuvvetin yüzde kaçını istediği belirler; molalar kas tükenmeden verilir.
- Yorulabilirlik kuvvet ölçümüyle, algılanan yorgunluk ölçekle değerlendirilir. Enerji koruma: planla, önceliklendir, tempoyu ayarla, pozisyonu ve aracı düzelt.
- Kuvvetlendirme aşırı yüklenme, aşamalı artış, özgüllük ve geri dönüş ilkelerine dayanır; yaşlanmada Tip II lifler daha çok incelir.
- Elle kas testinde 2. derece yer çekimi etkisizken, 3. derece yer çekimine karşı tam harekettir; 4 ve 5 dirençle ayrılır. Dereceler eşit aralıklı değildir.
