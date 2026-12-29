# Kuvvet, Moment ve Newton Yasaları

Bir tencereyi gövdenize yakın tutmakla kollarınızı uzatarak tutmak arasındaki farkı omzunuz hemen söyler. Tencere aynı tenceredir, ağırlığı değişmemiştir; değişen, ağırlığın ekleme olan uzaklığıdır. Bu hafta vücuda etki eden kuvvetleri çizmeyi, bileşenlerine ayırmayı ve eklemde oluşturdukları döndürme etkisini hesaplamayı öğreniyoruz. Hesaplarda aksi yazılmadıkça g = 9,81 m/s² alınır.

## 1. Kuvvet ve ögeleri

**Kuvvet** (force), bir cismin hareketini ya da biçimini değiştirebilen itme veya çekmedir. Birimi **newtondur** (N). 1 N, 1 kg'lık kütleye 1 m/s² ivme kazandıran kuvvettir.

Kuvvet bir **vektördür**: büyüklüğünü bilmek yetmez. Dört ögesi vardır.

1. **Uygulama noktası**: Kuvvetin cisme etkidiği nokta.
2. **Etki doğrusu**: Kuvvetin üzerinde bulunduğu, iki yana uzatılabilen çizgi.
3. **Yön**: Etki doğrusu üzerinde kuvvetin gittiği taraf.
4. **Büyüklük (şiddet)**: Kaç newton olduğu; okun boyuyla gösterilir.

```sekil biyomekanik/h02-kuvvet-ogeleri.svg 600x420 | Tekerlekli sandalyeyi iten kuvvetin dört ögesi.
Bakım veren kişi sandalyeyi tutma kolundan ileri doğru 60 N ile iter. Mavi nokta uygulama noktasını, ok yönü ve büyüklüğü, yeşil kesik çizgi etki doğrusunu gösterir.
```

Ögelerden biri değişince sonuç da değişir. Aynı 60 N kapının koluna uygulanırsa kapı döner, menteşenin üstüne uygulanırsa dönmez: uygulama noktası farklıdır. Kasta uygulama noktası, kasın kemiğe **tutunma yeri**; etki doğrusu, tendonun çekiş çizgisidir. Kas yalnızca **çeker**, hiçbir zaman itmez.

Büyüklükleri ikiye ayırmak hesapta işe yarar:

| Skaler (yalnızca büyüklük) | Vektörel (büyüklük ve yön) |
|---|---|
| Kütle, süre, uzunluk, sıcaklık | Kuvvet, ağırlık, hız, ivme, moment |
| Sayı gibi toplanır | Yönü hesaba katarak toplanır |

> ⚠️ **Sık yapılan hata:** Terazide okunan "70 kilo" bir kuvvet değildir. 70 kg kütledir; ağırlık 70 × 9,81 ≈ 687 N'dur. Hesaba kilogramla girerseniz sonuç yaklaşık on kat küçük çıkar.

Kuvvet bir yüzeye yayıldığında **basınç** önem kazanır: basınç = kuvvet/alan. Dar bir çanta sapı ile geniş bir askı aynı yükü taşır, ama dar sap parmağı daha çok acıtır. Oturma minderi, kalın saplı kaşık ve geniş atel bandı bu ilkeye dayanır: kuvveti azaltmaz, alanı büyütür.

## 2. Vücuda etki eden kuvvetler ve serbest cisim diyagramı

Kuvvetler, incelenen parçaya göre iç ve dış olarak ayrılır.

| İç kuvvetler | Dış kuvvetler |
|---|---|
| **Aktif:** kas kuvveti | Yer çekimi (segmentin ağırlığı) |
| **Pasif:** bağ, kapsül, tendon ve kısalmış kasın gerginliği | Elde tutulan yük |
| Eklem yüzeylerinin birbirine uyguladığı temas kuvveti | Yer tepkisi kuvveti |
| | Terapistin direnci, sürtünme, su ya da hava direnci |

**Eklem tepki kuvveti** (joint reaction force), komşu kemiğin eklem yüzeyinden incelenen segmente uyguladığı kuvvettir. Vücudun bütünü düşünüldüğünde iç kuvvettir; yalnızca önkolu ayırıp incelerseniz humerusun önkola uyguladığı bir kuvvet olarak çizilir. Büyüklüğünün nasıl bulunduğu 3. haftanın konusudur.

**Serbest cisim diyagramı** (SCD; free body diagram), incelenen parçayı çevresinden ayırıp üzerine etkiyen bütün kuvvetleri oklarla gösteren çizimdir. Biyomekanikte her hesap bu çizimle başlar.

1. Parçayı seç ve çevresinden ayır (örneğin önkol + el).
2. Dönme eksenini işaretle (dirsek).
3. Parçanın **ağırlığını** ağırlık merkezinden dik aşağı çiz.
4. **Dış yükleri** uygulandıkları noktaya çiz.
5. Ekseni aşan **kas kuvvetini** tutunma yerinden, çekiş yönünde çiz.
6. Parçayı kestiğin eklemde **eklem tepki kuvvetini** çiz.
7. Uzaklıkları eksene göre yaz.

```sekil biyomekanik/h02-serbest-cisim.svg 600x410 | Bardak tutan önkol ve elin serbest cisim diyagramı.
Yatay duran önkol ve el gövdeden ayrılmıştır. Kas kuvveti yukarı, önkol ve elin ağırlığı ile bardağın ağırlığı aşağı, eklem tepkisi dirsekte aşağı yöndedir; dönme ekseni dirsektir.
```

Kas kuvveti dirseğe çok yakın, bardak ise uzaktadır. Eklem tepkisinin bu örnekte aşağı yönlü olması da bundandır: kas, taşınan yükten büyük bir kuvvetle yukarı çeker, humerus önkolu aşağı bastırarak dengeler.

> ⚠️ **Sık yapılan hata:** Diyagrama segmentin **başkasına** uyguladığı kuvveti çizmek. Elin bardağa uyguladığı kuvvet, önkol + el diyagramında yer almaz; yalnızca bu parçaya **gelen** kuvvetler çizilir.

## 3. Kütle, ağırlık ve segment ağırlıkları

**Kütle** (mass) cisimdeki madde miktarıdır, birimi kilogramdır ve her yerde aynıdır. **Ağırlık** (weight) yer çekiminin bu kütleye uyguladığı kuvvettir, birimi newtondur ve her zaman **dik aşağı** yönelir.

**W = m × g** {{neden: Ağırlığı, kütleyi yer çekimi ivmesiyle çarparak bul}}

Vücut tek parça gibi değil, eklemlerle bağlı segmentler gibi hareket eder. Kolu kaldıran kas, bütün vücudu değil **kolun ağırlığını** taşır. Bu yüzden her segmentin payı bilinmelidir.

```sekil biyomekanik/h02-segment-agirliklari.svg 600x624 | Segment ağırlıkları, vücut ağırlığının yüzdesi olarak (uzuvlar tek taraf).
Vücut haritasında baş-boyun %8,1, gövde %49,7, üst kol %2,8, önkol %1,6, el %0,6, uyluk %10,0, bacak %4,65 ve ayak %1,45 olarak işaretlenmiştir.
kaynak: Vücut haritası: react-native-body-highlighter, MIT | https://github.com/HichamELBSI/react-native-body-highlighter
```

| Segment (tek taraf) | Vücut ağırlığının yüzdesi | 70 kg kişide (687 N) |
|---|---|---|
| Baş-boyun | 8,1 | 55,6 N |
| Gövde | 49,7 | 341,3 N |
| Üst kol | 2,8 | 19,2 N |
| Önkol + el | 2,2 | 15,1 N |
| Bütün kol | 5,0 | 34,3 N |
| Uyluk | 10,0 | 68,7 N |
| Bacak + ayak | 6,1 | 41,9 N |
| Bütün bacak | 16,1 | 110,6 N |

Yüzdeler ortalama değerlerdir; kişinin yapısına göre değişir. Toplam yine 100'ü verir: baş-boyun + gövde + iki kol + iki bacak = 8,1 + 49,7 + 10,0 + 32,2 = 100.

Segmentin bütün ağırlığı tek bir noktadan etki ediyormuş gibi düşünülür: bu nokta segmentin **ağırlık merkezidir**. Uzuvlarda orta noktanın biraz proksimalindedir, çünkü uzuvlar gövdeye yakın yerde kalındır.

```tahta Transferde bir bacağın ağırlığı
Soru :: 80 kg'lık kişinin bir bacağını yatağa kaldırmak isteyen bakım veren kaç newton taşır?
Kütleyi ağırlığa çevir: yer çekimi ivmesiyle çarp :: W = 80 × 9,81 = 784,8 N
Bütün bacak vücut ağırlığının %16,1'idir; oranı ondalığa çevir :: %16,1 = 0,161
Vücut ağırlığını oranla çarp :: W_bacak = 784,8 × 0,161 = 126,4 N
Alışılmış karşılığını görmek için g'ye böl :: 126,4/9,81 = 12,9 kg
Sonuç: tek bacak yaklaşık 126 N'dur, 13 kg'lık bir çanta kadar :: W_bacak ≈ 126 N
```

> 💡 Bakım verene "bacağı kaldırıver" demek kolaydır; hesap, bunun 13 kg'lık bir yük olduğunu söyler. Günde birkaç kez yineleniyorsa bacak kaldırma kayışı ya da yatak yüksekliği ayarı gündeme gelir.

## 4. Vektörlerin bileşenlerine ayrılması ve bileşke

Birden çok kuvvetin yaptığı işi tek başına yapan kuvvete **bileşke** (resultant) denir. Bileşke, kuvvetlerin birbirine göre yönüne bağlıdır.

- **Aynı yönde:** Büyüklükler toplanır. İki kişi dolabı aynı yönde 80 N ve 60 N ile iterse bileşke 140 N'dur.
- **Zıt yönde:** Büyüğünden küçüğü çıkarılır. 80 N'a karşı 60 N varsa bileşke, büyük olanın yönünde 20 N'dur.
- **Dik açıyla:** Pisagor bağıntısı kullanılır.
- **Başka bir açıyla:** Paralelkenar ya da uç uca ekleme yöntemi, hesapta bileşenlere ayırma kullanılır.

```sekil biyomekanik/h02-bileske.svg 600x604 | Gastrocnemiusun iki başının bileşkesi.
Baldırın arkadan görünüşünde iç ve dış baş, bacağın uzun ekseniyle 15° açı yapacak biçimde 400 N ile çeker. İki kuvvetin bileşkesi Aşil tendonu doğrultusunda yukarı 773 N'dur; kuvvetler uç uca eklendiğinde de aynı sonuç çıkar.
kaynak: Kas haritası: react-native-body-highlighter, MIT | https://github.com/HichamELBSI/react-native-body-highlighter
```

İç baş biraz içe, dış baş biraz dışa çeker. Yana giden bölümler birbirini götürür, ikisinin yukarı giden bölümü toplanır. Bu nedenle 400 N + 400 N, 800 N değil 773 N eder. Buradaki 400 N ve 15°, hesabı göstermek için seçilmiş örnek değerlerdir; gerçek kuvvet ve açı kişiye ve harekete göre değişir. Kuvvetler arasındaki açı büyüdükçe bileşke küçülür.

**Bileşenlere ayırma** (resolution) bunun tersidir: tek kuvvet, birbirine dik iki kuvvete ayrılır. Yatayla θ açısı yapan F kuvveti için:

- Açının **komşusundaki** bileşen: F × cos θ
- Açının **karşısındaki** bileşen: F × sin θ

```tahta İtme kuvvetinin bileşenleri
Soru :: Bakım veren sandalyeyi yatayın 25° altına doğru 80 N ile itiyor. İleri götüren kuvvet ne kadardır?
İleri götüren bölüm yataydır ve 25°'lik açıya komşudur, kosinüs kullan :: F_yatay = 80 × cos 25°
Hesapla :: F_yatay = 80 × 0,906 = 72,5 N
Yere bastıran bölüm açının karşısındadır, sinüs kullan :: F_dikey = 80 × sin 25° = 80 × 0,423 = 33,8 N
Sonuç: itmenin 72,5 N'u işe yarar, 33,8 N'u tekerleği yere bastırır :: 72,5 N ileri, 33,8 N aşağı
Tutma kolu alçaksa kişi aşağı doğru iter ve aynı işi daha çok kuvvetle yapar.
```

```tahta Birbirine dik iki kuvvetin bileşkesi
Soru :: Omuza aynı noktadan yukarı 40 N ve öne 30 N çekme uygulanıyor. Bileşkenin büyüklüğü ve yönü nedir?
Kuvvetler birbirine dik olduğundan bileşke, dik üçgenin hipotenüsüdür :: R = √(30² + 40²)
Kareleri topla ve kökünü al :: R = √2500 = 50 N
Yön için karşı kenarı komşu kenara böl :: tan θ = 40/30 = 1,33
Tanjantı 1,33 olan açıyı bul :: θ = 53°
Sonuç: tek bir kuvvet aynı işi yapar :: 50 N, yatayın 53° üstünde öne-yukarı
```

> 💡 Bileşenleri doğru ayırdığınızı denetlemek için karelerini toplayın: √(72,5² + 33,8²) ≈ 80 N. Başlangıçtaki kuvveti vermiyorsa sinüs ile kosinüs yer değiştirmiştir.

## 5. Kasın çekiş açısı: döndürücü ve stabilize edici bileşen

Kas kemiğe çoğu zaman eğik tutunur. Kasın çekiş çizgisi ile hareket eden kemiğin uzun ekseni arasındaki açıya **çekiş açısı** (angle of pull, tutunma açısı) denir ve açı, tutunma yerinin eklem tarafında ölçülür. Kas kuvveti iki bileşene ayrılır:

- **Döndürücü (dik) bileşen** (rotary component): Kemiğe diktir, kemiği eklem çevresinde döndürür. **F × sin θ**
- **Paralel (teğet) bileşen**: Kemiğin uzun ekseni boyuncadır, döndürmez. **F × cos θ**

Paralel bileşenin yönü çekiş açısına bağlıdır:

| Çekiş açısı | Döndürücü bileşen | Paralel bileşen | Ekleme etkisi |
|---|---|---|---|
| 90°'den küçük | F'den küçük | Ekleme **doğru** | Yüzeyleri birbirine bastırır: **stabilize edici** (kompresif) |
| 90° | F'ye eşit, en büyük | Sıfır | Kuvvetin tümü döndürür |
| 90°'den büyük | F'den küçük | Eklemden **uzağa** | Yüzeyleri ayırmaya çalışır: **ayırıcı** (distraktif) |

```sekil biyomekanik/h02-kas-bilesenleri.svg 600x636 | Bicepsin çekiş açısı değişince bileşenleri de değişir.
Üç çizimde önkol yatay tutulmuş, üst kolun konumu değiştirilmiştir. 30°'de paralel bileşen dirseğe doğrudur ve eklemi sıkıştırır; 90°'de kuvvetin tamamı döndürür; 120°'de paralel bileşen elden yana döner ve eklemi ayırmaya çalışır.
```

Dirsek düze yakınken bicepsin çekiş açısı küçüktür. Kuvvetin çoğu radiusu humerusa bastırır, azı döndürür. Dirsek 90°'ye yaklaştıkça döndürücü bileşen büyür. Bicepsin çekiş açısının dirsek yaklaşık 90° fleksiyondayken 90°'ye en yakın olduğu kabul edilir. Bu, düz dirsekle yük kaldırmanın neden zor olduğunu açıklayan etkenlerden biridir; öteki etken, kasın boy-gerim ilişkisidir (6. hafta).

```tahta Bicepsin bileşenleri
Soru :: Biceps radiusu 200 N ile çekiyor. Çekiş açısı 30° iken ve 75° iken bileşenleri bul.
30°'de kemiğe dik bölüm açının karşısındadır, sinüs kullan :: F_dik = 200 × sin 30° = 100 N
30°'de kemiğe paralel bölüm açıya komşudur, kosinüs kullan :: F_paralel = 200 × cos 30° = 173 N
75°'de dik bölümü yeniden hesapla :: F_dik = 200 × sin 75° = 193 N
75°'de paralel bölümü yeniden hesapla :: F_paralel = 200 × cos 75° = 52 N
Sonuç: kas aynı kuvvetle çeker, döndürme etkisi neredeyse iki katına çıkar :: 100 N → 193 N
```

Paralel bileşen boşa giden kuvvet değildir. Dirsek neredeyse düzken elde ağır çanta taşıyan kişide yük önkolu aşağı çekerek eklemi ayırmaya çalışır; kasların stabilize edici bileşeni buna karşı koyar.

> ⚠️ **Sık yapılan hata:** Çekiş açısını eklem açısıyla aynı sanmak. "Dirsek 30° fleksiyonda" cümlesi iki kemiğin konumunu, "çekiş açısı 30°" cümlesi tendon ile kemik arasındaki açıyı anlatır. İkisi birlikte değişir, ama eşit değildir.

## 6. Moment (tork) ve moment kolu

**Moment** (tork, torque), bir kuvvetin cismi bir eksen çevresinde döndürme etkisidir.

**M = F × d** {{neden: Döndürme etkisini, kuvveti eksene dik uzaklığıyla çarparak bul}}

Burada **d**, dönme ekseninden kuvvetin etki doğrusuna çizilen **dik uzaklıktır**; adı **moment koludur** (moment arm). Birimi newton metredir (N·m). Moment vektörel bir büyüklüktür; düzlem hesaplarında saat yönü ve saat yönünün tersi olarak iki yönü vardır.

Momentin sıfır olduğu tek anlamlı durum, etki doğrusunun eksenden **geçmesidir**. Kapıyı menteşeye doğru iterseniz ne kadar kuvvetli iterseniz itin kapı dönmez.

```sekil biyomekanik/h02-moment-kolu.svg 600x660 | Aynı yük, iki farklı moment kolu.
Üstte önkol yataydır ve ağırlığın dirseğe dik uzaklığı 30 cm'dir. Altta önkol 50° aşağı inmiştir; ağırlık yine dirsekten 30 cm uzakta tutulur, ama etki doğrusuna olan dik uzaklık yaklaşık 19 cm'ye iner.
```

Moment kolu, elin dirsekten uzaklığı **değildir**. Yalnızca önkol yatayken ikisi eşit olur. Önkol yatayla θ açısı yaptığında yükün moment kolu şöyle bulunur:

**d = L × cos θ** (L: eksenden yükün asıldığı noktaya uzunluk)

```tahta Önkol eğilince moment
Soru :: Elde 20 N'luk sürahi var, dirsekten uzaklığı 30 cm. Önkol yatayken ve 50° aşağıdayken yükün dirsekteki momentini bul.
Uzunluğu metreye çevir, çünkü moment N·m ister :: L = 30 cm = 0,30 m
Yatayken moment kolu uzunluğun kendisidir :: M = 20 × 0,30 = 6,0 N·m
50° eğikken dik uzaklığı kosinüsle bul :: d = 0,30 × cos 50° = 0,193 m
Yeni moment kolunu kuvvetle çarp :: M = 20 × 0,193 = 3,9 N·m
Sonuç: yük değişmediği hâlde moment üçte bir oranında azalır :: 6,0 N·m → 3,9 N·m
```

Moment iki yoldan hesaplanabilir ve ikisi aynı sonucu verir: kuvvetin tamamını dik uzaklıkla çarpmak ya da kuvvetin **dik bileşenini** segment boyunca uzaklıkla çarpmak. Kasta ikinci yol kullanışlıdır.

```tahta Kasın ürettiği iç moment
Soru :: Biceps dirsekten 4 cm uzağa tutunuyor ve 200 N ile 75° açıyla çekiyor. Momenti nedir?
Yalnızca dik bileşen döndürür, onu ayır :: F_dik = 200 × sin 75° = 193 N
Tutunma uzaklığını metreye çevir :: 4 cm = 0,04 m
Dik bileşeni tutunma uzaklığıyla çarp :: M = 193 × 0,04 = 7,7 N·m
Aynı sonucu moment koluyla denetle :: d = 0,04 × sin 75° = 0,0386 m
Kuvvetin tamamını bu kolla çarp :: M = 200 × 0,0386 = 7,7 N·m
Sonuç: iki yol da aynı momenti verir :: 7,7 N·m
```

Kasın ürettiği momente **iç moment** (internal torque), yer çekimi ve yüklerin ürettiğine **dış moment** (external torque) denir. Segmentin hareketi ikisinin karşılaştırmasıdır:

| Karşılaştırma | Segmente ne olur? | Kasılma türü |
|---|---|---|
| İç moment = dış moment | Duruyorsa konumunu korur | İzometrik |
| İç moment > dış moment | Kasın yönünde hızlanır | Konsantrik |
| İç moment < dış moment | Yükün yönünde gider, kas frenler | Eksantrik |

> 💡 Bir kişinin "kas kuvveti yetmiyor" ise iki seçenek vardır: iç momenti büyütmek (kuvvetlendirme) ya da dış momenti küçültmek (yükü hafifletme, yaklaştırma, kolu destekleme). Uyarlamaların çoğu ikinci yoldur ve etkisi hemen görülür.

## 7. Günlük yaşamda dış momenti yönetmek

Bir eklemde birden çok yük varsa her birinin momenti ayrı hesaplanır. Aynı yöne döndürenler toplanır, zıt yöne döndürenler çıkarılır. Segmentin kendi ağırlığı çoğu zaman unutulan yüktür.

```tahta Tencere tutarken dirsekteki toplam dış moment
Soru :: 70 kg'lık kişi önkolu yatayken 1 kg'lık tencereyi tutuyor. Önkol + el ağırlık merkezi dirsekten 15 cm, tencere 35 cm uzakta.
Önkol + el ağırlığını vücut ağırlığının %2,2'si olarak bul :: 70 × 9,81 × 0,022 = 15,1 N
Kendi ağırlığının momentini hesapla :: M₁ = 15,1 × 0,15 = 2,27 N·m
Tencerenin ağırlığını newtona çevir :: 1 × 9,81 = 9,81 N
Tencerenin momentini hesapla :: M₂ = 9,81 × 0,35 = 3,43 N·m
İkisi de dirseği ekstansiyona zorlar, yönleri aynıdır, topla :: M = 2,27 + 3,43 = 5,70 N·m
Sonuç: dirsek fleksörlerinin dengelemesi gereken dış moment :: 5,7 N·m
```

Tencere yalnızca 1 kg olduğu hâlde momentin çoğunu o üretir, çünkü uzaktadır. Aynı kural omuzda daha belirgindir: kol uzadıkça hem yükün hem kolun kendisinin moment kolu büyür.

```sekil biyomekanik/h02-yuku-yaklastir.svg 600x490 | Aynı 40 N'luk tencere, omuza göre iki uzaklık.
Solda tencere gövdeye yakındır, omuza göre moment kolu 25 cm ve moment 10 N·m'dir. Sağda kollar uzatılmıştır, moment kolu 50 cm ve moment 20 N·m'dir.
```

```tahta Tencereyi yaklaştırınca omuz
Soru :: 40 N'luk tencere iki elle taşınıyor. Yük omuz eksenine göre önce 50 cm, sonra 25 cm uzakta. Tencerenin toplam momentini karşılaştır.
Uzakta momenti hesapla :: M = 40 × 0,50 = 20 N·m
Yakında momenti hesapla :: M = 40 × 0,25 = 10 N·m
Oranla: uzaklık yarıya inince moment de yarıya iner :: 10/20 = 0,5
Sonuç: tencere hafiflemeden omuzların yükü yarıya iner :: 20 N·m → 10 N·m
```

Bu ilkenin ergoterapideki karşılıkları:

- **Yükü gövdeye yaklaştır.** Alışveriş torbasını önkola yakın taşı, tencereyi tezgâh boyunca kaydır.
- **Dirseği bük.** Kol kaldırılırken dirsek bükülürse önkol ve el omuza yaklaşır, omuzdaki dış moment küçülür. Omzu zayıf kişi yüzünü yıkarken dirseğini bu yüzden büker.
- **Kolu destekle.** Dirseği masaya dayamak, kolun ağırlığını masaya aktarır.
- **Kuvveti uzaktan uygula.** Döndürmek istediğimizde kural tersine döner: kapıyı menteşeden uzağa takılmış koldan açmak, musluğa uzun kol takmak moment kolunu büyütür, gereken kuvveti azaltır.
- **Direnci bilerek ayarla.** Kas testinde ya da egzersizde direnç distale kaydırılırsa aynı kuvvet daha büyük moment oluşturur.

> ⚠️ **Sık yapılan hata:** Santimetreyi metreye çevirmeden çarpmak. 40 N × 25 cm = 1000 N·cm'dir; bu 1000 N·m değil, 10 N·m'dir.

## 8. Newton yasalarının insan hareketine uygulanması

### 8.1. Birinci yasa: eylemsizlik

Üzerine etkiyen net kuvvet sıfırsa cisim duruyorsa durmayı, hareketliyse aynı hız ve yönde hareketini sürdürür. Bu dirence **eylemsizlik** (inertia) denir; ölçüsü kütledir.

Tekerlekli sandalye bir engele takılıp aniden durduğunda kişinin gövdesi ilerlemeyi sürdürür ve öne savrulur. Kemer ve göğüs bandı, gövdeyi durduracak dış kuvveti sağlar. Duran sandalyeyi harekete geçirmek de yürüyen sandalyeyi yürütmekten zordur.

### 8.2. İkinci yasa: ivme

Net kuvvet cisme kendi yönünde ivme kazandırır:

**ΣF = m × a** {{neden: Net kuvveti kütle ile ivmenin çarpımına eşitle}}

Aynı kuvvet, büyük kütleye daha az ivme verir. Dönmedeki karşılığı ΣM = I × α'dır; I eylemsizlik momenti, α açısal ivmedir. Kütle eksene yaklaştıkça I küçülür. Yürürken salınan bacağın dizden bükülmesi bacağı kalçaya yaklaştırır ve öne almayı kolaylaştırır.

```tahta Sandalyeyi harekete geçirmek
Soru :: Kişi ve sandalye toplam 90 kg. Bakım veren 2 saniyede hızı 0'dan 0,8 m/s'ye çıkarıyor. Yuvarlanma direnci 15 N. Yatay itme kuvveti ne kadardır?
İvmeyi bul: hız değişimini süreye böl :: a = 0,8/2 = 0,4 m/s²
Hızlandırmak için gereken net kuvveti ikinci yasadan bul :: F_net = 90 × 0,4 = 36 N
Net kuvvet, itmeden direncin çıkarılmış hâlidir :: 36 = F_itme − 15
İtmeyi yalnız bırak :: F_itme = 36 + 15 = 51 N
Hız sabitlenince ivme sıfırdır, yalnızca dirence karşı itilir :: F_itme = 15 N
Sonuç: başlatmak, sürdürmekten üç kattan fazla kuvvet ister :: 51 N ve 15 N
```

Yavaş ve kademeli başlamak ivmeyi, dolayısıyla gereken kuvveti küçültür. Transferde "ani çekme" yerine "sayarak, yumuşak başlama" önerisinin gerekçesi budur.

### 8.3. Üçüncü yasa: etki ve tepki

Her etkiye karşı eşit büyüklükte ve zıt yönde bir tepki vardır. Etki ile tepki **farklı cisimlere** uygulanır, bu yüzden birbirini götürmez.

```sekil biyomekanik/h02-newton.svg 600x470 | Etki ve tepki: ayağa kalkma ve araba itme.
Solda ayak yeri aşağı iter, yer ayağı yukarı iter; bu yer tepkisi kuvvetidir (YTK). Sağda kişi arabayı ileri iter, ayağı yeri geri iter; yerin ayağa uyguladığı sürtünme kuvveti öne doğrudur ve kişiyi ilerletir.
```

Ayakta dururken yere bastığımız kuvvete karşı yerin bize uyguladığı kuvvete **yer tepkisi kuvveti** (YTK; ground reaction force) denir. Kıpırdamadan dururken vücut ağırlığına eşittir. Yukarı doğru hızlanırken ağırlıktan büyük, aşağı doğru hızlanırken küçüktür.

```tahta Ayağa kalkarken yer tepkisi
Soru :: 70 kg'lık kişi kalkışın bir anında tüm ağırlığı ayaklarındayken yukarı doğru 1 m/s² ivmeleniyor. Yerin uyguladığı kuvvet ne kadardır?
Dururken ağırlığı bul :: W = 70 × 9,81 = 686,7 N
Yukarı yönü artı alıp ikinci yasayı yaz :: YTK − W = m × a
YTK'yı yalnız bırak ve sayıları yerine koy :: YTK = 686,7 + 70 × 1
Sonuç: yer, ağırlıktan yaklaşık %10 fazla kuvvet uygular :: YTK = 756,7 N
```

**Sürtünme** (friction), iki yüzeyin birbiri üzerinde kaymasına karşı koyar. Kaymanın başlaması için aşılması gereken en büyük değer F_s = μ × N'dir; μ sürtünme katsayısı, N yüzeyi bastıran dik kuvvettir. Sürtünmenin iyi mi kötü mü olduğu işe bağlıdır: kayan çorapla transfer yapılmaz, ayakkabı tabanı sürtünme ister; transfer tahtası ve kaydırma çarşafı ise sürtünmeyi azaltmak için kullanılır.

## 9. Sürtünme ve eğik düzlem: rampa hesabı

### Sürtünmenin türleri

**Statik sürtünme** duran cismin kaymaya başlamasını, **kinetik sürtünme** kaymakta olan cismin hareketini zorlaştırır. Kayma başladıktan sonra direnç genellikle azalır. Çorabı kayan kişinin kendini toparlayamamasının bir nedeni budur. Tekerlekte ise **yuvarlanma direnci** vardır; kaymaya göre çok küçüktür, ama yumuşak halı, havası inik lastik ve küçük ön teker onu büyütür.

Sürtünme iki şeye bağlıdır: yüzeylerin cinsi (μ) ve yüzeyleri bastıran dik kuvvet (N). Bastona ucu aşınmış lastikle basmak ya da zemini ıslatmak μ'yü düşürür. Basit modelde temas alanı en büyük sürtünmeyi değiştirmez; alanın büyümesi **basıncı** azaltır.

### Eğik düzlemde ağırlığın iki bileşeni

**Eğik düzlem** (inclined plane), yükü daha küçük kuvvetle ama daha uzun yoldan yükselten basit makinedir. Ağırlık yine dik aşağı yönelir; rampada iki bileşene ayrılır:

| Bileşen | Büyüklüğü | Etkisi |
|---|---|---|
| Rampaya paralel | W × sin θ | Sandalyeyi aşağı kaydırır; itenin yenmesi gereken bölüm |
| Rampaya dik | W × cos θ | Tekerleri zemine bastırır |

Eğimin sinüsü, rampanın yüksekliğinin boyuna oranıdır: sin θ = h/L. Rampa uzadıkça bu oran, dolayısıyla itme kuvveti küçülür.

```tahta Örnek: kısa rampa mı, uzun rampa mı?
Soru :: Kişi ve sandalye 90 kg, kapı eşiği 0,50 m yüksek, yuvarlanma direnci 15 N. Rampa 3 m ya da 6 m uzunluğunda olursa sabit hızla çıkarmak için kaç N gerekir?
Toplam ağırlığı bul :: W = 90 × 9,81 = 882,9 N
Kısa rampada eğimin sinüsü, yüksekliğin boya oranıdır :: sin θ = 0,50/3 = 0,167
Ağırlığın rampa boyunca bileşenine direnci ekle :: F₁ = 882,9 × 0,50/3 + 15 ≈ 162 N
Uzun rampada sinüs yarıya iner :: sin θ = 0,50/6 = 0,083
Aynı toplamı yeniden kur :: F₂ = 882,9 × 0,50/6 + 15 ≈ 89 N
Sonuç: boyu iki katına çıkarmak kuvveti neredeyse yarıya indirir :: 162 N → 89 N
```

Kazanç bedelsiz değildir: kuvvet azalırken yol uzar. Yer çekimine karşı yapılan iş iki rampada da aynıdır (882,9 × 0,50 ≈ 441 J).

**Ergoterapide:** Yükseklik/uzunluk oranı 1/12 (yaklaşık %8) sık kullanılan bir üst sınırdır; yapıda geçerli yönetmelik değeri ayrıca denetlenir. Rampa planlanırken kaymaz yüzey, kenar koruması, başta ve sonda düz sahanlık, uzun rampada dinlenme sahanlığı istenir. Bakım veren, yokuş aşağı inerken sandalyenin önünde ya da sandalyeyi geri geri indirerek alt tarafta durur; böylece ağırlığın rampaya paralel bileşenini gövdesiyle karşılar.

> ⚠️ Sık yapılan hata: Rampada "ağırlık azalır" demek. Ağırlık değişmez; yalnızca **karşılanması gereken bileşeni** küçülür. İkinci hata, dik bileşende sinüs kullanmaktır: θ rampanın yatayla açısıysa paralel bileşen sinüs, dik bileşen kosinüstür.

## 10. İş, enerji ve itme-momentum

### İş ve mekanik enerji

**İş** (work), kuvvetin kendi doğrultusundaki yolla çarpımıdır: W_iş = F × s. Birimi **joule**dür (J). Nesneyi kıpırdatmadan tutan kişi mekanik iş yapmaz, ama kasları enerji harcar ve yorulur (6. hafta).

- **Konum enerjisi** (potential): m × g × h. Yükselen cisimde artar.
- **Hareket enerjisi** (kinetic): ½ × m × v². Hız iki katına çıkınca **dört** katına çıkar.
- **Güç** (power): işin süreye bölümü, birimi watt (W).

Yüksek yatakta oturan kişi düştüğünde konum enerjisi hareket enerjisine döner; yere çarpınca bu enerjiyi kaslar, dokular ve zemin emer. Düşme riski olan danışanda yatağı alçaltmanın gerekçesi, düşme yüksekliğini ve çarpma enerjisini azaltmaktır.

### İtme ve momentum

**Momentum** (p = m × v), hareket eden cismin hareket miktarıdır. **İtme** (impulse), kuvvet ile etki süresinin çarpımıdır ve momentumdaki değişime eşittir:

**F × t = m × Δv** {{neden: İtmeyi, momentumdaki değişime eşitle}}

Durdurulacak momentum belliyse kuvvet süreyle ters orantılıdır. Süre uzarsa kuvvet küçülür: **yumuşak durmanın** bütün sırrı budur.

```tahta Örnek: sert ve yumuşak iniş
Soru :: 60 kg'lık kişi basamaktan inerken ayağı yere 1 m/s hızla değiyor. Gövdesi dizler kilitliyken 0,05 s'de, dizler bükülerek 0,25 s'de duruyor. Durdurmak için gereken ortalama net kuvvetler nedir?
Yok edilecek momentumu bul :: p = 60 × 1 = 60 kg·m/s
Sert inişte momentumu kısa süreye böl :: F₁ = 60/0,05 = 1200 N
Yumuşak inişte uzun süreye böl :: F₂ = 60/0,25 = 240 N
Sonuç: süre beş katına çıkınca net kuvvet beşte bire iner :: 1200/240 = 5
Yer tepkisini bulmak için net kuvvete vücut ağırlığı (588,6 N) da eklenir.
```

| Günlük durum | Uzatılan süre | Azalan |
|---|---|---|
| Sandalyeye quadriceps ile yavaşlayarak oturmak | Gövdenin durma süresi | Omurgaya ve kalçaya gelen darbe |
| Yumuşak tabanlı ayakkabı, esnek zemin | Topuğun durma süresi | Eklemlere gelen darbe |
| Kalça koruyucu, köpük minder | Çarpma süresi | Femura binen en büyük kuvvet |
| Topu ellerini geri çekerek tutmak | Topun durma süresi | Parmaklara gelen kuvvet |

Momentum yararlı da olabilir. Oturan kişi gövdesini öne sallayınca kazandığı momentumu kalkışa aktarır; kas kuvveti az olan danışan bu yolla kalkabilir. Bunun bedeli **denge** gereksinimidir: öne giden gövdeyi ayaktayken durdurması gerekir. Dengesi zayıf kişide momentum yerine yüksek oturak ve kolçak seçilir.

> ⚠️ Sık yapılan hata: İtme ile gücü karıştırmak. İtme kuvvet × **süre** (N·s), iş kuvvet × **yol** (J), güç iş ÷ süredir (W).

## 11. Vaka: yataktan sandalyeye transfer

**Durum.** Hasan Bey, 80 kg, inme sonrası sol tarafı zayıf. Eşi onu yatağın kenarından sandalyeye geçirirken bel ağrısı yaşıyor. Eşi, kolları uzanmış hâlde önünde durup koltuk altlarından çekerek kaldırıyor.

| Gözlem | İlke | Öneri |
|---|---|---|
| Eşi uzaktan, kolları düz çekiyor | Yükün eşinin beline göre moment kolu uzundur | Yaklaşsın, dizlerini ve kalçasını büksün, transfer kemerinden tutsun |
| Ani çekişle başlıyor | F = m × a: büyük ivme büyük kuvvet ister | Birlikte sayıp yumuşak başlasınlar |
| Hasan Bey'in ayakları önde, çorapla | Yer tepkisi vücudun önünde kalır, sürtünme azdır | Ayakkabı giysin, ayaklarını dizlerinin altına çeksin |
| Hasan Bey geriye yaslanık | Gövdenin ağırlığı ayaklardan uzaktır | Önce öne eğilsin, sonra kalksın |
| Sağ kolu kullanılmıyor | Üçüncü yasa: kolçağı aşağı iten kişiyi kolçak yukarı iter | Sağ eliyle yataktan ya da kolçaktan itsin |

Koltuk altından çekmek ayrıca zayıf omzu ayırma yönünde zorlar. Koltuk altından ya da zayıf koldan **çekilmez**.

```tahta Yaklaşmanın bel üzerindeki etkisi
Soru :: Eşi kaldırma anında 200 N'luk yük taşıyor. Yük, bel eklemine göre 45 cm uzaktayken ve 20 cm uzaktayken yükün momentini bul.
Uzak konumda uzaklığı metreye çevirip çarp :: M = 200 × 0,45 = 90 N·m
Yakın konumda aynı hesabı yap :: M = 200 × 0,20 = 40 N·m
Farkı ilk değere oranla :: (90 − 40)/90 = 0,56
Sonuç: yalnızca yaklaşmak, yükün beldeki momentini yarıdan fazla azaltır :: %56 azalma
```

Hesap yalnızca taşınan yükü içerir; eşinin öne eğilen gövdesinin ağırlığı da ayrıca moment oluşturur. Dizlerini büküp gövdesini dikleştirmesi bu ikinci payı küçültür.

## 12. Vaka: raftan kavanoz indirmek

**Durum.** Elif Hanım, 34 yaşında, sağ omuz ağrısı var. Üst raftan 1,5 kg'lık kavanozu kolu öne uzanmış, dirseği düz indiriyor. Ağrı en çok kolu yatay düzeye geldiğinde oluyor.

**Neden yatay düzeyde?** Kol yatayken kolun ve kavanozun omuza göre moment kolu en uzundur. Kol yukarıdayken ya da aşağıdayken aynı ağırlıklar omuz eksenine yatayda daha yakındır.

```tahta Düz ve bükük dirsekle omuzdaki moment
Soru :: Kavanoz 1,5 kg. Kol yatay ve düzken kavanoz omuzdan 60 cm uzakta, kolun ağırlığı 30 N ve ağırlık merkezi 28 cm uzakta. Dirsek bükülünce uzaklıklar 35 cm ve 18 cm oluyor.
Kavanozun ağırlığını bul :: W = 1,5 × 9,81 = 14,7 N
Düz dirsekte iki momenti ayrı ayrı bulup topla :: M = 14,7 × 0,60 + 30 × 0,28 = 17,2 N·m
Bükük dirsekte aynı hesabı yeni uzaklıklarla yap :: M = 14,7 × 0,35 + 30 × 0,18 = 10,6 N·m
Azalmayı ilk değere oranla :: (17,2 − 10,6)/17,2 = 0,38
Sonuç: dirseği bükmek omuzdaki dış momenti yaklaşık %38 azaltır :: 17,2 N·m → 10,6 N·m
```

**Ergoterapi kararı.** Sık kullanılan ağır nesneler bel ile göğüs arasındaki raflara alınır. Alçak ve sağlam bir basamak kullanılırsa kol yatay düzeyi aşmadan rafa ulaşır. Kavanoz iki elle ve gövdeye yakın indirilir. Üçü de aynı ilkeye dayanır: kuvveti değil, moment kolunu küçültmek.

## Sınavda nasıl çıkar?

- **Birim çevirme:** Kütle verilip moment istenir. Önce kg → N, cm → m çevirin; puanın önemli bölümü bu iki satırdadır.
- **Serbest cisim diyagramı:** "Elinde bardak tutan önkolu çiziniz." Beklenenler: eksen, segment ağırlığı, yük, kas kuvveti, eklem tepkisi, uzaklıklar.
- **Bileşenlere ayırma:** Kas kuvveti ve çekiş açısı verilir. Döndüren bölüm sinüs, paralel bölüm kosinüstür. 90°'den küçük açı eklemi sıkıştırır, büyük açı ayırır.
- **Moment karşılaştırma:** Yük aynı kalır, konum değişir. Sorulan çoğunlukla moment koludur.
- **Newton yasası eşleme:** Ani durunca savrulma birinci, itince hızlanma ikinci, yeri itip kalkma üçüncü yasadır.
- **Vaka:** Önce hangi eklemde dış momentin arttığını söyleyin, sonra uzaklığı nasıl azaltacağınızı yazın.
- **Rampa:** Paralel bileşen W × sin θ, dik bileşen W × cos θ. sin θ, yüksekliğin rampa boyuna oranıdır.

## Özet

- Kuvvetin dört ögesi vardır: uygulama noktası, etki doğrusu, yön, büyüklük. Kas yalnızca çeker.
- Serbest cisim diyagramına yalnızca seçilen parçaya **gelen** kuvvetler çizilir.
- W = m × g. Bütün kol vücut ağırlığının %5,0'ı, önkol + el %2,2'si, bütün bacak %16,1'idir.
- Dik kuvvetlerin bileşkesi R = √(F₁² + F₂²); bileşenler F × cos θ ve F × sin θ'dır.
- Kasın **döndürücü** bileşeni F × sin θ'dır ve 90°'de en büyüktür. Paralel bileşen 90°'nin altında eklemi **stabilize eder**, üstünde ayırmaya çalışır.
- M = F × d; d eksenden etki doğrusuna **dik** uzaklıktır. Önkol yatayken yükün moment kolu en uzundur.
- Dış momenti azaltmanın en hızlı yolu yükü eksene yaklaştırmaktır.
- Newton yasaları: eylemsizlik, ΣF = m × a, etki = tepki. Yavaş başlamak kuvveti azaltır; yeri aşağı iten kişiyi yer yukarı iter.
- Rampa uzadıkça itme kuvveti azalır, yapılan iş değişmez. Durma süresi uzadıkça darbe kuvveti küçülür (F × t = m × Δv).
