# Denge, Kaldıraçlar ve Eklem Tepki Kuvveti

Elinizde bir bardak su tutarken önkolunuz hareket etmez; ama dirsek bükücü kaslarınız bardağın ağırlığının kat kat üstünde bir kuvvetle çeker. Bunun nedeni kasın ekleme çok yakın, bardağın ise uzak olmasıdır. Bu hafta dengenin iki koşulunu, vücuttaki kaldıraçları, kas ve eklem kuvvetinin nasıl hesaplandığını, ağırlık merkezini ve bütün bu bilginin yardımcı cihazlarda nasıl kullanıldığını öğreneceğiz.

## 1. Statik denge koşulları

Bir cisim duruyor ve durmaya devam ediyorsa **statik dengededir** (static equilibrium). Duran bir cismin iki şeyi yapmaması gerekir: bir yöne kaymamak ve dönmemek. Bu yüzden iki koşul vardır.

| Koşul | Yazılışı | Neyi engeller? |
|---|---|---|
| Kuvvet dengesi | ΣF = 0 | Cismin bir yöne kaymasını (öteleme) |
| Moment dengesi | ΣM = 0 | Cismin bir eksen etrafında dönmesini |

Σ işareti "hepsinin toplamı" demektir. Toplarken yönler hesaba katılır: yukarı kuvvetleri artı aldıysanız aşağı kuvvetler eksidir; bir dönme yönünü artı aldıysanız tersi eksidir. Kural seçimi size kalmıştır, yeter ki soru boyunca değişmesin.

Moment (tork), 2. haftadan hatırlanacağı gibi kuvvet ile **moment kolunun** çarpımıdır; moment kolu eksenden kuvvetin etki çizgisine inen dik uzaklıktır.

```sekil biyomekanik/h03-denge.svg 600x480 | Tahterevallide iki koşul birden sağlanır: kuvvetler de momentler de birbirini götürür.
Yatay bir tahterevallide solda 200 newtonluk çocuk destekten 1,5 metre, sağda 300 newtonluk kişi destekten 1,0 metre uzakta oturur. Destek 500 newtonla yukarı iter ve iki yandaki moment 300 newton metre olarak eşittir.
```

```tahta Örnek 1: tahterevalli
Soru: hafif çocuk 200 N ve destekten 1,5 m uzakta; ağır kişi 300 N. Ağır kişi nereye oturmalı, destek kaç N taşır? :: F₁ = 200 N, d₁ = 1,5 m, F₂ = 300 N
Denge için iki yanın momenti eşit olmalı :: F₁ × d₁ = F₂ × d₂
Bilinenleri yerine koy :: 200 × 1,5 = 300 × d₂
Sol tarafı çarp :: 300 = 300 × d₂
Her iki yanı 300'e böl :: d₂ = 1,0 m
Kuvvet dengesi: destek iki ağırlığın toplamını yukarı iter :: R = 200 + 300
Sonuç :: d₂ = 1,0 m ve R = 500 N
```

Ağır olan kişi desteğe daha yakın oturarak dengeyi sağladı. Vücutta da aynı şey olur: küçük kuvvetler uzaktan, büyük kuvvetler yakından etki ederek birbirini dengeler.

**Statik mi, dinamik mi?** Eklem sabit açıda tutuluyorsa (tepsi taşımak) ya da sabit hızla çok yavaş hareket ediyorsa statik denge denklemleri kullanılabilir. Hızlı hareketlerde (yakalamak, zıplamak) ivme sıfır olmadığı için kuvvetler burada bulacağımız değerlerden büyük çıkar.

> 💡 Hesaba başlarken momenti **eklem ekseninde** alın. Eklem tepki kuvveti eksenden geçtiği için moment kolu sıfırdır ve denklemden düşer; geriye tek bilinmeyen olarak kas kuvveti kalır.

## 2. Üç tip kaldıraç

**Kaldıraç** (lever), bir destek noktası etrafında dönen sert çubuktur. Vücutta çubuk kemik, destek eklem, kuvvet kas, yük ise segmentin ağırlığı ve elde taşınan nesnedir. Üç ögesi vardır:

- **Destek (D)**: Dönmenin olduğu eksen; genellikle eklem.
- **Kuvvet (K)**: Hareketi yaptıran etki; genellikle kas. Desteğe dik uzaklığı **kuvvet koludur** (iç moment kolu).
- **Yük (Y)**: Yenilmesi gereken etki; ağırlık ya da direnç. Desteğe dik uzaklığı **yük koludur** (dış moment kolu).

Tipi belirleyen tek şey **ortada hangi ögenin olduğudur**.

| Tip | Ortadaki öge | Vücuttan örnek | Günlük eşyadan örnek |
|---|---|---|---|
| Birinci | Destek | Başın atlanto-oksipital eklemde dengesi | Makas, tahterevalli, pense |
| İkinci | Yük | Parmak ucunda yükselme | El arabası, ceviz kıracağı, gazoz açacağı |
| Üçüncü | Kuvvet | Dirsek bükülmesi | Cımbız, maşa, kürek, kaşıkla yemek yeme |

> 💡 Ortadakileri sırayla ezberleyin: **1 destek, 2 yük, 3 kuvvet** ("DYK").

### 2.1. Birinci tip: denge kaldıracı

Destek ortadadır; kuvvet ve yük iki yandadır. Oturan ya da ayakta duran kişide başın ağırlık merkezi, kafatasının birinci boyun omuruyla yaptığı eklemin (atlanto-oksipital eklem) biraz önündedir. Başın öne düşmesini ense kasları (boyun ekstansörleri) arkadan çekerek önler. Uyuklarken başın öne düşmesi, bu kasların gevşemesindendir.

```sekil biyomekanik/h03-kaldirac-1.svg 600x470 | Birinci tip: destek ortada.
Yandan görülen başta destek atlanto-oksipital eklemdir. Başın ağırlığı eklemin önünden aşağı, ense kaslarının kuvveti eklemin arkasından aşağı etki eder.
```

Bu tipte kuvvet kolu yük kolundan uzun, kısa ya da ona eşit olabilir. Triceps brachii de birinci tip kaldıraca örnek verilir: baş üstüne uzanırken önkolun ağırlığı dirseğin bir yanında, olekranona tutunan triceps öteki yanındadır.

### 2.2. İkinci tip: kuvvet kaldıracı

Yük ortadadır; kuvvet kolu her zaman yük kolundan uzundur. Klasik örnek parmak ucunda yükselmedir: destek parmak kökleri (metatarsofalangeal eklemler), yük ayak bileğine binen vücut ağırlığı, kuvvet topuğa tutunan baldır kaslarıdır. Vücutta ikinci tip kaldıraç azdır.

```sekil biyomekanik/h03-kaldirac-2.svg 600x520 | İkinci tip: yük ortada.
Parmak ucunda yükselen ayakta destek parmak kökleridir. Vücut ağırlığı ayak bileğinden aşağı, baldır kaslarının kuvveti topuktan yukarı etki eder; yük ikisinin arasındadır.
```

### 2.3. Üçüncü tip: hız ve açıklık kaldıracı

Kuvvet, destek ile yükün arasındadır; kuvvet kolu her zaman yük kolundan kısadır. Kol ve bacaktaki kasların büyük bölümü böyle çalışır: biceps brachii ve brachialis dirseğin birkaç santimetre önüne tutunur, yük ise elin içindedir. Deltoidin kolu kaldırması ve quadriceps'in dizi açması da üçüncü tiptir.

```sekil biyomekanik/h03-kaldirac-3.svg 600x560 | Üçüncü tip: kuvvet ortada.
Dirseği doksan derece bükük kolda destek dirsek eklemidir. Dirsek bükücü kas eklemin hemen önünden yukarı çeker, avuçtaki top ise uzaktan aşağı bastırır.
```

> ⚠️ Sık yapılan hata: Kaldıracın tipini **kasın adına** göre ezberlemek. Aynı kas, yük yer değiştirince başka tipte çalışabilir. Brachioradialis dirsekten uzağa, el bileğine yakın tutunur; önkolun kendi ağırlığı yük alınırsa (ağırlık merkezi kasın yapışma yerinden daha yakındadır) ikinci tip, eldeki nesne yük alınırsa üçüncü tip gibi çalışır. Önce üç noktayı işaretleyin, sonra ortadakine bakın.

## 3. Mekanik avantaj ve hareket hızı ilişkisi

**Mekanik avantaj** (MA, mechanical advantage) kuvvet kolunun yük koluna oranıdır:

**MA = kuvvet kolu / yük kolu**

- MA > 1: Yükten küçük bir kuvvet yeter. Kuvvetten kazanılır. İkinci tip kaldıraç hep böyledir.
- MA = 1: Kuvvet ile yük eşittir.
- MA < 1: Yükten büyük kuvvet gerekir. Hız ve hareket açıklığından kazanılır. Üçüncü tip kaldıraç hep böyledir.
- Birinci tipte MA her değeri alabilir.

```tahta Örnek 2: dirseğin mekanik avantajı
Soru: dirsek bükücülerin moment kolu 4 cm, eldeki 20 N'luk yük dirsekten 35 cm uzakta. Önkol ağırlığı yok sayılıyor :: kuvvet kolu = 4 cm, yük kolu = 35 cm, Y = 20 N
Mekanik avantaj, kolların oranıdır :: MA = 4 / 35
Bölmeyi yap; 1'den küçük çıktı, kas yükten büyük kuvvet üretmeli :: MA ≈ 0,114
Gerekli kas kuvveti, yükün mekanik avantaja bölümüdür :: K = 20 / 0,114
Sonuç: kas, yükün yaklaşık 9 katı kuvvet üretir :: K ≈ 175 N
```

Vücut neden bu kadar "verimsiz" görünen bir düzen kullanır? Çünkü kazancı başka yerdedir. Aynı açı kadar dönen iki noktadan eksene uzak olan daha uzun yol alır, dolayısıyla daha **hızlıdır**. Kasın birkaç santimetrelik kısalması eli geniş bir alanda hızla gezdirir. Yemek yerken, yazı yazarken ya da topa uzanırken gereken de budur.

```tahta Örnek 3: kasın yapışma yeri ve elin yolu
Soru: önkol 30° dönüyor. Kasın yapışma yeri eksene 4 cm, el 35 cm uzakta. Kaçar cm yol alırlar? :: θ = 30°, r₁ = 4 cm, r₂ = 35 cm
Yay uzunluğu için açı radyan olmalı: π/180 ile çarp :: θ = 30 × π / 180 ≈ 0,524 rad
Yay uzunluğu yarıçap çarpı açıdır :: s = r × θ
Kasın yapışma yeri :: s₁ = 4 × 0,524 ≈ 2,1 cm
El :: s₂ = 35 × 0,524 ≈ 18,3 cm
Sonuç: aynı sürede el 35/4 katı yol alır, hızı da o kadar büyüktür :: 18,3 / 2,1 ≈ 8,7 kat
```

```sekil biyomekanik/h03-hiz.svg 600x420 | Aynı 30° dönüşte el, kasın yapışma yerinden yaklaşık dokuz kat uzun yol alır.
Önkol dirsek ekseni etrafında otuz derece yukarı döner. Eksene yakın kas yapışma yeri 2,1 santimetrelik kısa bir yay, el ise 18,3 santimetrelik uzun bir yay çizer.
```

**Kuvvetten kazanan yoldan ve hızdan kaybeder; yoldan ve hızdan kazanan kuvvetten kaybeder.** İkisi birden kazanılamaz. Uzun kollu bir somun anahtarı somunu kolay döndürür ama elinizin çok daha uzun yol gitmesi gerekir.

**Kasın moment kolu sabit değildir.** Eklem açısı değiştikçe kasın çekiş çizgisi de eksene yaklaşıp uzaklaşır. Biceps'in moment kolu dirsek 90° dolayında büküldüğünde en uzundur; düz ve tam bükük dirsekte kısalır. Dolu bir tencereyi dirsek düzken değil, yaklaşık 90° bükükken tutmak bu yüzden daha kolaydır. Patella gibi kemikler ise tendonu eksenden uzaklaştırıp kasın moment kolunu uzatır; bu düzene **anatomik makara** denir.

## 4. Kas ve eklem tepki kuvvetinin hesaplanması

**Eklem tepki kuvveti** (joint reaction force, R), eklemi oluşturan kemiklerin birbirine uyguladığı net kuvvettir. Kas çekerken yalnızca yükü kaldırmaz, kemikleri de birbirine bastırır. Bu yüzden eklem yükünün büyük bölümü çoğu zaman taşınan nesneden değil **kas kuvvetinden** gelir.

Her soruda aynı yol izlenir:

1. Segmenti ayırın (örneğin önkol ve el) ve üzerine etki eden bütün kuvvetleri çizin: kas, segment ağırlığı, dış yük, eklem tepkisi. Buna **serbest cisim diyagramı** denir.
2. Eklem eksenine göre moment dengesi yazın, kas kuvvetini bulun.
3. Kuvvet dengesi yazın, eklem tepki kuvvetini bulun.

```sekil biyomekanik/h03-dirsek-scd.svg 600x560 | Önkol ve elin serbest cisim diyagramı.
Dirsek doksan derece bükük, önkol yataydır. Kas eksenden 4 santimetre uzakta 231 newtonla yukarı çeker; önkol ile elin 13,2 newtonluk ağırlığı 17 santimetrede, 20 newtonluk top 35 santimetrede aşağı etki eder. Humerus önkola 198 newtonla aşağı bastırır.
```

```tahta Örnek 4: elde 20 N taşırken dirsek
Soru: vücut ağırlığı 600 N. Önkol yatay, elde 20 N var. Kas kuvveti ve eklem tepkisi kaç N? :: kas kolu 4 cm, önkol ve el kolu 17 cm, yük kolu 35 cm
Önkol ve elin ağırlığı vücut ağırlığının %2,2'sidir :: W = 0,022 × 600 = 13,2 N
Dirsek ekseninde moment dengesi: kasın momenti iki yükün momentini karşılar :: F × 4 = 13,2 × 17 + 20 × 35
Çarpımları yap :: F × 4 = 224,4 + 700
Topla :: F × 4 = 924,4
4'e böl :: F ≈ 231,1 N
Kuvvet dengesi: yukarı çeken kas, aşağı bastıran her şeye eşittir :: F = W + 20 + R
R'yi yalnız bırak :: R = 231,1 − 13,2 − 20
Sonuç: humerus önkola aşağı doğru bastırır :: F ≈ 231 N ve R ≈ 198 N
```

Eldeki yük 20 N iken eklemde yaklaşık 198 N oluştu. Eklem hastalığı olan kişide küçük bir yükün ağrı yapması bu yüzden şaşırtıcı değildir.

### 4.1. Başın öne eğilmesi

```tahta Örnek 5: dik baş ve öne eğik baş
Soru: vücut ağırlığı 700 N. Ense kaslarının kolu 5 cm. Başın ağırlık kolu dik duruşta 3 cm, telefona bakarken 8 cm. Kas kuvvetini karşılaştır :: baş ve boyun %8,1
Başın ağırlığını bul :: W = 0,081 × 700 = 56,7 N
Dik başta moment dengesi :: F₁ × 5 = 56,7 × 3
5'e böl :: F₁ ≈ 34,0 N
Öne eğik başta yalnız yük kolu değişir :: F₂ × 5 = 56,7 × 8
5'e böl :: F₂ ≈ 90,7 N
Eklem tepkisi, aynı yöne çeken kas ile ağırlığın toplamıdır :: R₁ = 34,0 + 56,7 = 90,7 N ve R₂ = 90,7 + 56,7 = 147,4 N
Sonuç: başın ağırlığı değişmeden ense kasının işi artar :: F₂ / F₁ ≈ 2,7 kat
```

Masa başında ekranı göz hizasına kaldırmanın, kitabı eğimli sehpaya koymanın gerekçesi budur: başın ağırlığını değil, **moment kolunu** azaltırız.

## 5. Açılı çeken kas ve ayak bileği örneği

Buraya kadar kasın segmente dik çektiğini varsaydık. Kas eğik çekiyorsa iki değişiklik olur: moment kolu "yapışma uzaklığı × sin θ" ile bulunur ve eklem tepkisinin yatay ile düşey bileşenleri ayrı hesaplanır.

```tahta Örnek 6: kolu yana açık tutmak
Soru: kol yatay tutuluyor. Kolun ağırlığı 35 N, omuzdan 30 cm uzakta. Deltoid omuzdan 15 cm uzağa, kemikle 15° açı yaparak tutunuyor. F ve R kaç N? :: W = 35 N, θ = 15°
Deltoidin moment kolu :: d = 15 × sin 15° ≈ 3,882 cm
Omuz ekseninde moment dengesi :: F × 3,882 = 35 × 30
3,882'ye böl :: F ≈ 270,5 N
Kasın kemik boyunca bileşeni eklemi sıkıştırır :: Rₓ = 270,5 × cos 15° ≈ 261,2 N
Kasın dik bileşeni ağırlıktan büyüktür, fark eklemce karşılanır :: Rᵧ = 270,5 × sin 15° − 35 ≈ 35,0 N
Bileşkeyi Pisagor bağıntısıyla bul :: R = √(261,2² + 35,0²)
Sonuç :: F ≈ 270 N ve R ≈ 264 N
```

Boş kolu yana açık tutmak bile kasa kolun ağırlığının yaklaşık sekiz katını yükler. Saç tararken, perde asarken ya da tahtaya yazarken omzun çabuk yorulması bundandır.

### 5.1. Parmak ucunda yükselme: iki farklı bakış

```tahta Örnek 7: tek ayakla parmak ucunda durmak
Soru: 700 N ağırlığındaki kişi tek ayağının parmak ucunda duruyor. Aşil tendonu ile baldır kemiğindeki kuvveti bul; ayağın ağırlığını yok say :: yerin tepkisi 700 N, ayak bileğine kolu 12 cm; Aşil'in kolu 5 cm
Ayağı ayır ve momenti ayak bileği ekseninde al :: F × 5 = 700 × 12
Sağ tarafı çarp :: F × 5 = 8400
5'e böl :: F = 1680 N
Ayağı yukarı iten iki kuvveti, tibianın aşağı bastıran kuvveti karşılar :: R = 1680 + 700
Sonuç: ayak bileği vücut ağırlığının 3 katından fazlasını taşır :: R = 2380 N, yani 2380 / 700 = 3,4 kat
```

> ⚠️ Sık yapılan hata: Parmak ucunda yükselmeyi ikinci tip kaldıraç diye öğrenip Aşil kuvvetinin vücut ağırlığından **küçük** olduğunu sanmak. Sınıflandırma sorusunda cevap ikinci tiptir; çünkü destek parmak kökü, yük ortada, kuvvet topuktadır. Ancak ayak bileğine binen yük yalnızca vücut ağırlığı değildir, Aşil'in kendi çekişi de tibiayı aşağı bastırır. Kuvvet sorulduğunda momenti ayak bileği ekseninde alın; Aşil kuvveti vücut ağırlığından büyük çıkar.

### 5.2. Eklem tepki kuvvetini değiştiren etkenler

| Değişiklik | Kas kuvveti | Eklem tepki kuvveti |
|---|---|---|
| Yük artar | Artar | Artar |
| Yük gövdeye yaklaşır | Azalır | Azalır |
| Yük iki ele bölünür | Her kolda azalır | Her eklemde azalır |
| Karşıt (antagonist) kas birlikte kasılır | Artar | Artar |
| Hareket hızlanır, yük sarsılır | Artar | Artar |

Karşıt kasların birlikte çalışmasına **ko-kontraksiyon** (birlikte kasılma) denir. Eklemi sabitler, ama bedeli daha büyük eklem yüküdür.

## 6. Ağırlık merkezi, ağırlık çizgisi ve destek yüzeyi

**Ağırlık merkezi** (AM, center of gravity), bir cismin bütün ağırlığının toplandığı kabul edilen noktadır. Anatomik duruşta ayakta duran yetişkinde ikinci sakral omurun (S2) hemen önünde, pelvisin içinde kabul edilir; vücut boyunun yaklaşık %55'i yüksekliğindedir. Yeri sabit değildir: kollar kalkınca yükselir, sırt çantası takınca arkaya ve yukarı kayar, öne eğilince vücudun dışına bile çıkabilir. Bacak ampütasyonunda yukarı ve sağlam tarafa kayar.

**Ağırlık çizgisi**, ağırlık merkezinden yere inen düşey çizgidir. **Destek yüzeyi** (base of support), yere değen noktaları çevreleyen alanın tamamıdır; ayakta iki ayak ve arasındaki alanı, yürüteçle yürüyen kişide yürütecin ayaklarını da içerir.

```sekil biyomekanik/h03-agirlik-cizgisi.svg 600x520 | Denge, ağırlık çizgisi destek yüzeyinin içinde kaldığı sürece korunur.
Solda dik duran kişinin ağırlık çizgisi ayak tabanının içine iner. Sağda öne uzanan kişinin ağırlık çizgisi ayak parmaklarının önüne düşer; adım atmaz ya da tutunmazsa düşer.
```

**Stabiliteyi (denge güvenliğini) artıran etkenler:**

- Geniş destek yüzeyi
- Alçak ağırlık merkezi
- Ağırlık çizgisinin destek yüzeyinin ortasına yakın olması
- Büyük kütle ve zeminle yeterli sürtünme

Taban her yönde aynı ölçüde büyümez. Topuk-parmak ucu duruşu öne ve arkaya uzun, yana dardır; bu yüzden kişi yana doğru kolay dengesini yitirir. İtileceğiniz yön hangisiyse tabanı o yönde genişletmelisiniz.

```sekil biyomekanik/h03-destek-yuzeyi.svg 600x560 | Üstten görünüş: yeşil alan destek yüzeyi, artı işareti ağırlık çizgisinin düştüğü yer.
Bitişik ayaklarda destek yüzeyi dardır, ayaklar açılınca genişler. Topuk-parmak ucu duruşunda uzun ama yana dar bir şerit oluşur. Yürüteç kullanılınca alan yürütecin dört ayağını da kapsar.
```

```tahta Örnek 8: ayakları açmanın etkisi
Soru: 700 N ağırlığındaki kişi omuz hizasından, yerden 1,2 m yükseklikten yana itiliyor. Ağırlık çizgisinden dış ayağın kenarına uzaklık bitişik ayakta 10 cm, açık ayakta 24 cm. Deviren kuvvetleri karşılaştır :: W = 700 N, h = 1,2 m
Devrilme dış ayağın kenarı etrafında olur; itmenin momenti ağırlığın momentini aşmalı :: F × h = W × b
Bitişik ayak :: F₁ × 1,2 = 700 × 0,10
1,2'ye böl :: F₁ ≈ 58,3 N
Açık ayak :: F₂ × 1,2 = 700 × 0,24
1,2'ye böl :: F₂ = 140 N
Sonuç: tabanı 2,4 kat genişletmek dayanılan kuvveti de 2,4 kat artırır :: 140 / 58,3 ≈ 2,4
```

Bu hesap kişiyi sert bir blok gibi ele alır. Gerçekte insan ayak bileği, kalça ve adım stratejileriyle dengesini geri kazanır; bunları 13. haftada işleyeceğiz.

### 6.1. Ağırlık merkezini segmentlerden bulmak

```tahta Örnek 9: düz kol, bükük kol
Soru: kol öne uzatılmış. Üst kolun ağırlık merkezi omuzdan 14 cm, önkolun 42 cm, elin 62 cm uzakta. Bütün kolun ağırlık merkezi nerede? Dirsek tam bükülünce uzaklıklar 14, 18 ve 2 cm olursa? :: ağırlık oranları 2,8; 1,6; 0,6
Her oranı kendi uzaklığıyla çarp, toplam orana böl :: x = (2,8 × 14 + 1,6 × 42 + 0,6 × 62) / (2,8 + 1,6 + 0,6)
Düz kolda payı topla :: x₁ = (39,2 + 67,2 + 37,2) / 5,0 = 143,6 / 5,0
Bölmeyi yap :: x₁ ≈ 28,7 cm
Bükük kolda payı topla :: x₂ = (39,2 + 28,8 + 1,2) / 5,0 = 69,2 / 5,0
Bölmeyi yap :: x₂ ≈ 13,8 cm
Sonuç: dirsek bükülünce kolun omuzdaki momenti yarıdan aza iner :: 13,8 / 28,7 ≈ 0,48
```

Omuz kasları zayıf olan danışana dirseğini bükerek uzanmayı öğretmenin gerekçesi bu hesaptır.

### 6.2. Vaka: sandalyeden kalkamayan danışan

Fatma Hanım (74) yumuşak koltuktan kalkarken geri düşüyor. Otururken destek yüzeyi koltuk ve ayaklardır; kalkınca yalnızca ayaklar kalır. Ağırlık çizgisi, kalça koltuktan ayrılmadan **önce** ayakların üstüne taşınmalıdır. Öneriler ve gerekçeleri:

| Öneri | Biyomekanik gerekçe |
|---|---|
| Koltuğun ucuna kaymak | Ağırlık merkezi ayaklara yaklaşır |
| Ayakları dizlerin gerisine çekmek | Destek yüzeyi ağırlık çizgisine yaklaşır |
| Gövdeyi öne eğmek ("burnu ayak ucunun hizasına") | Ağırlık çizgisi ayakların üstüne gelir |
| Koltuğu yükseltmek | Kalça ve dizdeki yük kolları kısalır, gereken kas kuvveti azalır |
| Kolçaktan itmek | Kollar yükün bir bölümünü alır, destek yüzeyi genişler |

## 7. Yardımcı cihazlarda kaldıraç ilkesi

Ergoterapist çoğu zaman danışanın kas kuvvetini hemen artıramaz; ama **moment kolunu** aynı gün değiştirebilir. İki yol vardır: kuvvet kolunu uzatmak ya da yük kolunu kısaltmak.

```sekil biyomekanik/h03-uyarlama.svg 600x470 | Aynı 2 N·m'lik dönme etkisi, uzun kolda beşte bir kuvvetle elde edilir.
Solda yarıçapı 2,5 santimetre olan yuvarlak musluk başı 80 newton ister. Sağda 12,5 santimetre kollu musluk aynı momenti 16 newtonla sağlar.
```

```tahta Örnek 10: musluk başını değiştirmek
Soru: musluğu açmak için 2 N·m gerekiyor. Yuvarlak başın yarıçapı 2,5 cm, uzun kolun boyu 12,5 cm. Kaçar N gerekir? :: M = 2 N·m
Kuvvet, momentin kola bölümüdür :: F = M / d
Yuvarlak baş; santimetreyi metreye çevir :: F₁ = 2 / 0,025 = 80 N
Uzun kol :: F₂ = 2 / 0,125 = 16 N
Sonuç: kol 5 kat uzayınca kuvvet 5 kat azalır :: 80 / 16 = 5
```

| Araç ya da uyarlama | Değişen | Kime yarar? |
|---|---|---|
| Topuz yerine kol biçimli kapı açacağı | Kuvvet kolu uzar, kavrama gerekmez | Romatoid artrit, zayıf kavrama |
| Uzun saplı anahtar çevirici | Kuvvet kolu uzar | Yan kavraması zayıf danışan |
| Uzun saplı kavanoz açacağı | Kuvvet kolu uzar | El osteoartriti |
| Çift kulplu, küçük tencere | Yük azalır, iki ele bölünür | Dirsek ve el bileği ağrısı |
| Tepsiyi gövdeye yakın taşımak | Yük kolu kısalır | Bel ve omuz ağrısı |
| Uzun kollu tutacak (reacher) | Eğilmeyi önler, ama yük kolu **uzar** | Kalça protezi sonrası hafif nesneler |

> 💡 Her uzatma iyi değildir. Uzun saplı kaşık ya da tutacak omuz hareketini azaltır; ama ucundaki yükün moment kolunu büyütür. Kavraması zayıf danışan uzun tutacakla ağır nesne kaldıramaz. Sapı kalınlaştırmak ise kaldıraç kolunu çok değiştirmez; daha az parmak bükülmesiyle ve daha az sıkarak tutmayı sağlar.

### 7.1. Splintte üç nokta basıncı

Bir eklemi belli açıda tutan splint üç yerden kuvvet uygular: ortadaki kuvvet bir yönde, iki uçtaki kuvvetler ters yönde. Ortadaki kuvvet iki uçtakinin **toplamına** eşittir.

```sekil biyomekanik/h03-uc-nokta.svg 600x400 | El bileği splintinde üç nokta basıncı.
Splint önkolun ve avucun altından yukarı, bilek üstündeki bant ise aşağı bastırır. Bileğe 10 santimetre uzaktaki uçta 8 newton, 8 santimetre uzaktaki uçta 10 newton, ortada 18 newton vardır.
```

```tahta Örnek 11: splint boyu ve deriye binen kuvvet
Soru: el bileğini korumak için 0,8 N·m gerekiyor. Avuç ucu bileğe 8 cm, önkol ucu 10 cm uzakta. Üç kuvveti bul; avuç parçası 4 cm olsaydı ne olurdu? :: M = 0,8 N·m
Avuç ucundaki kuvvet :: F₁ = 0,8 / 0,08 = 10 N
Önkol ucundaki kuvvet :: F₂ = 0,8 / 0,10 = 8 N
Kuvvet dengesi: orta bant iki ucun toplamını karşılar :: F₃ = 10 + 8 = 18 N
Avuç parçası kısalırsa aynı moment daha büyük kuvvet ister :: F₁ = 0,8 / 0,04 = 20 N
Sonuç: kısa splintte orta banda binen kuvvet de artar :: F₃ = 20 + 8 = 28 N
```

Uygulama kuralı buradan çıkar: splinti eklemin iki yanında **yeterince uzun** yapın (önkol splintlerinde önkol boyunun yaklaşık üçte ikisi) ve en büyük kuvvetin geldiği orta noktada bandı geniş tutun.

### 7.2. Vaka: romatoid artritte mutfak

Sevgi Hanım (52) çaydanlığı tek elle, sapından uzakta dökerken el bileğinde ağrı duyuyor. Çözümleme: çaydanlığın ağırlığı bileğin önünde uzun bir yük kolunda, el bileğini dengede tutan kaslar ise eksene çok daha yakından çekiyor; bu üçüncü tip kaldıraçta kas ve eklem kuvveti büyük. Plan: çaydanlığı yarı dolu kullanmak (yük azalır), öteki elle alttan desteklemek (yük bölünür), gövdeye yakın tutmak (yük kolu kısalır), devirmeli çaydanlık standı kullanmak (ağırlığı stand taşır). Romatoid artritte eklem koruma ilkelerinin çoğu bu hesaba dayanır.

## Sınavda nasıl çıkar?

- **Kaldıraç tipi**: Önce destek, kuvvet ve yükü sıralayın, ortadakine bakın. Makas birinci, el arabası ikinci, cımbız üçüncü tiptir.
- **Mekanik avantaj**: Kuvvet kolu paya, yük kolu paydaya yazılır. MA < 1 ise cevap "hız ve açıklık kazanır" diye yorumlanır.
- **Kas kuvveti**: Segment ağırlığını unutmayın. Uzunlukların hepsi aynı birimdeyse santimetreyle çalışabilirsiniz; sonuç N·m istenirse metreye çevirin.
- **Eklem tepki kuvveti**: Üçüncü tipte kas yukarı, yük aşağıysa R = F − yükler; birinci tipte kas ile yük aynı yöndeyse R = F + yük.
- **Denge yorumu**: "Ağırlık çizgisi destek yüzeyinin içinde mi?" sorusunu sorun, sonra yönü belirtin.
- **Uyarlama sorusu**: Cevap "daha kolay olur" değil, "kuvvet kolu uzadığı için aynı moment daha küçük kuvvetle sağlanır" olmalıdır.

## Özet

- Statik dengede hem kuvvetlerin hem momentlerin toplamı sıfırdır.
- Birinci tipte destek, ikinci tipte yük, üçüncü tipte kuvvet ortadadır. Vücuttaki kaldıraçların çoğu üçüncü tiptir.
- Mekanik avantaj, kuvvet kolunun yük koluna oranıdır. 1'den küçükse kuvvetten kaybedilir, hız ve hareket açıklığından kazanılır.
- Kas kuvveti eklem ekseninde moment dengesiyle, eklem tepki kuvveti ardından kuvvet dengesiyle bulunur.
- Kasın moment kolu kısa olduğu için kas ve eklem kuvvetleri taşınan yükün kat kat üstündedir.
- Ağırlık çizgisi destek yüzeyinin içinde kaldıkça denge korunur; geniş taban ve alçak ağırlık merkezi stabiliteyi artırır.
- Yardımcı cihazlar kuvvet kolunu uzatarak ya da yük kolunu kısaltarak çalışır; splint üç noktadan bastırır ve uzun splint daha az kuvvet ister.
