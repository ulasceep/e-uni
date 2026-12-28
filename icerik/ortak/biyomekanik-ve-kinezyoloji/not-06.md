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

**Yorgunluk** (kas yorgunluğu), kasın istenen kuvveti sürdürememesidir. Aynı yük uzun süre tutulursa çalışan üniteler yorulur, sinir sistemi açığı kapatmak için yeni ve daha büyük üniteler çağırır. Danışan bunu titreme ve "ağırlaşma" olarak anlatır. Aktiviteyi parçalara bölmek, oturarak çalışmak ve ağır işle hafif işi sırayla yapmak enerji koruma yöntemleridir.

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

Bu yüzden kas gücü zayıf bir danışan sandalyeye oturmayı kalkmaktan önce başarabilir; oturuşu yavaşlatmak iyi bir kuvvetlendirme basamağıdır.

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

**Kokontraksiyon** (co-contraction), agonist ile antagonistin aynı anda kasılmasıdır. Eklemi sertleştirir ve korur; ağır tepsi taşırken ya da yeni bir beceri öğrenirken artar. Bedeli fazladan enerji ve eklem kompresyonudur. Beceri geliştikçe gereksiz kokontraksiyon azalır, hareket akıcılaşır.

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

## 8. Ergoterapide uygulama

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
7. **Vaka:** Düşük el, uzun oturuş ve sandalyeye oturma örneklerinde biyomekanik gerekçe yazmanız beklenir.

## Özet

- Motor ünite, bir alfa motor nöron ile uyardığı liflerdir. Kuvvet, ünite katılımı ve ateşleme hızıyla ayarlanır; katılım küçükten büyüğedir.
- Konsantrikte kas kısalır, izometrikte boyu değişmez, eksantrikte uzar. Yavaş indirme hareketleri eksantriktir.
- Aktif gerilim uygun boyda en yüksektir; kısa ve uzun boyda azalır. Pasif gerilim yalnız uzamada artar. Toplam, ikisinin toplamıdır.
- Kısalma hızlandıkça kuvvet azalır. Kuvvet sırası eksantrik, izometrik, konsantriktir. Güç orta hızda en büyüktür.
- En büyük kuvvet fizyolojik kesit alanıyla, kısalma yolu ve hızı lif boyuyla ilişkilidir. Tüylü kas güçlü, uzun lifli kas hızlıdır.
- Agonist hareketi yapar, antagonist karşı hareketin kasıdır, sinerjist yardım eder ya da istenmeyen hareketi söndürür, stabilizatör başlangıç kemiğini sabitler.
- Çok eklemli kas fazla kısalınca aktif, fazla uzayınca pasif yetersizlik görülür. Tenodez kavraması pasif gerilimden yararlanır.
