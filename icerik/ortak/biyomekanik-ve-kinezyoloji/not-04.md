# Doku Mekaniği: Kemik, Kıkırdak, Tendon ve Bağ

Kemik neden bazen burkulmayla, bazen yıllar süren küçük yüklerle kırılır? Alçıdan çıkan parmak neden bükülmez ve neden kısa, sert germeler yerine uzun süreli hafif germe işe yarar? Bu haftanın konusu dokuların yüke verdiği yanıttır. Burada öğreneceğiniz kavramlar splint seçiminin, germe programının ve yeniden yüklenme planının gerekçesini oluşturur.

## 1. Yüklenme biçimleri

Dokuya etki eden dış kuvvete **yük** (load) denir. Yükün yönü ve uygulanma biçimi, dokunun nasıl şekil değiştireceğini ve nasıl hasarlanacağını belirler.

| Yüklenme | Ne yapar? | Günlük örnek | Kemikte tipik hasar |
|---|---|---|---|
| **Çekme** (tension) | Uzatır, inceltir | Market poşetini taşırken önkol dokuları | Kopma (avülsiyon) kırığı |
| **Basma** (compression) | Kısaltır, genişletir | Ayakta dururken omur gövdeleri | Omur çökme kırığı |
| **Kesme** (shear) | Katmanları birbiri üzerinde kaydırır | Yatakta aşağı kayarken deri ve alt dokular | Eklem yüzeyine yakın, süngerimsi kemikte kırık |
| **Eğilme** (bending) | Bir yüzü gerer, karşı yüzü sıkıştırır | Kolun üstüne düşme | Enine ya da kelebek parçalı kırık |
| **Burulma** (torsion) | Uzun eksen etrafında burar | Ayak sabitken gövdenin dönmesi | Sarmal (spiral) kırık |

Gerçek yaşamda yükler çoğu zaman birlikte gelir; buna **birleşik yüklenme** denir. Yürürken tibia aynı anda basma, eğilme ve burulma yaşar.

```sekil biyomekanik/h04-yuklenme.svg 600x440 | Beş temel yüklenme biçimi.
Beş uzun kemik yan yanadır. Çekmede uçlar birbirinden uzaklaşır, basmada yaklaşır, kesmede iki parça birbirine göre yana kayar, eğilmede kemik yay gibi bükülür, burulmada uçlar ters yönlere döner.
```

### 1.1. Eğilmede ne olur?

Bükülen kemiğin dışbükey yüzü çekme, içbükey yüzü basma altındadır. İkisinin arasında gerilmenin sıfır olduğu bir çizgi vardır: **nötr eksen**. En büyük gerilmeler dış yüzeydedir. Uzun kemiklerin boru biçiminde olmasının mekanik yararı budur: malzeme, en çok işe yaradığı yerde, yani eksenden uzakta toplanmıştır. Aynı miktar kemik dokusu, boru biçimindeyken dolu çubuk biçiminden daha dayanıklıdır.

Kemik basmaya karşı çekmeden daha dayanıklı olduğu için, eğilen yetişkin kemiğinde kırık genellikle **çekme altındaki dışbükey yüzden** başlar.

```tahta Örnek 1: boru mu, dolu çubuk mu?
Soru: dış çapı 28 mm, iç çapı 14 mm olan boru ile aynı miktar malzemeden yapılmış dolu çubuğun eğilme direncini karşılaştır :: D = 28 mm, d = 14 mm
Dolu çubuğun çapını eşit alandan bul: çapların kareleri :: D₀² = 28² − 14² = 784 − 196 = 588
Eğilmeye direnç çapın dördüncü kuvvetiyle artar; dolu çubuk için :: D₀⁴ = 588² = 345 744
Boru için dıştakinden içtekini çıkar :: 28⁴ − 14⁴ = 614 656 − 38 416 = 576 240
Sonuç: aynı kemik miktarı, boru biçiminde eğilmeye yaklaşık 1,7 kat daha dirençli :: 576 240 / 345 744 ≈ 1,67
```

> 💡 Dayanıklılık sırası (kompakt kemik): **basma > çekme > kesme**. "Kemik bastırılmaya alışıktır, kesilmeye değil."

### 1.2. Günlük yaşamda kesme: yatakta kayan danışan

Yatak başı yükseltilince gövde aşağı kaymaya başlar. Deri çarşafa sürtünmeyle tutunurken iskelet kayar; arada kalan yumuşak dokuda kesme oluşur, küçük damarlar gerilip bükülür. Basınç ile kesme birleşince basınç yarası daha kolay gelişir. Ergoterapistin önerileri doğrudan bu düzeneğe yöneliktir:

- Dizlerin altını hafif yükselterek kaymayı durdurmak.
- Danışanı yatakta **sürüklemek** yerine kaldırarak ya da kayar örtüyle taşımak. Kayar örtü sürtünmeyi, dolayısıyla deriye binen kesmeyi azaltır.
- Tekerlekli sandalyede pelvisi arkaya yaslamak; ayak desteğini, uyluk minderin üstünde boylu boyunca duracak yüksekliğe ayarlamak.
- Transfer tahtasında çıplak deriyi tahtaya doğrudan değdirmemek.

## 2. Gerilme-gerinim eğrisi

Kalın bir tendon ile ince bir tendonu aynı kuvvetle çekerseniz ince olan daha çok zorlanır. Dokuları adil karşılaştırmak için kuvveti alana, uzamayı ilk boya böleriz.

- **Gerilme** (stress, σ): Birim alana düşen kuvvet; kuvvet bölü kesit alanı. Birimi paskaldır (Pa), yani metrekareye bir newton. Uygulamada megapaskal kullanılır: 1 MPa, milimetrekareye 1 N demektir.
- **Gerinim** (strain, ε): Boydaki değişimin ilk boya oranı. Birimsizdir, yüzdeyle yazılır.

```tahta Örnek 2: Aşil tendonundaki gerilme
Soru: kesit alanı 60 mm² olan tendonu 1800 N çekiyor. Gerilme kaç MPa? :: F = 1800 N, A = 60 mm²
Gerilme, kuvvetin alana bölümüdür :: σ = F / A
Değerleri yerine koy :: σ = 1800 / 60
Sonuç: 1 N/mm² = 1 MPa olduğu için birim doğrudan MPa çıkar :: σ = 30 MPa
```

```tahta Örnek 3: gerinim ve elastik modül
Soru: 200 mm boyundaki tendon 30 MPa gerilme altında 5 mm uzuyor. Gerinimi ve elastik modülü bul :: L₀ = 200 mm, ΔL = 5 mm, σ = 30 MPa
Gerinim, uzamanın ilk boya oranıdır :: ε = 5 / 200 = 0,025
Yüzdeye çevirmek için 100 ile çarp :: ε = %2,5
Elastik modül, gerilmenin gerinime oranıdır (eğrinin eğimi) :: E = σ / ε
Yüzdeyi değil ondalık değeri kullan :: E = 30 / 0,025
Sonuç :: E = 1200 MPa = 1,2 GPa
```

### 2.1. Eğrinin bölgeleri

```sekil biyomekanik/h04-gerilme-gerinim.svg 600x500 | Kemik benzeri bir dokunun gerilme-gerinim eğrisi (şematik).
Yatay eksende gerinim, düşey eksende gerilme vardır. Eğri önce düz bir çizgiyle yükselir; akma noktasından sonra yatıklaşır, en yüksek dayanıma ulaşır ve kopmayla biter. Akma noktasından önceki alan elastik, sonraki alan plastik bölgedir.
```

| Bölge ya da nokta | Anlamı |
|---|---|
| **Elastik bölge** | Yük kalkınca doku ilk boyuna döner |
| **Elastik modül (E, Young modülü)** | Düz bölümün eğimi; malzemenin sertliği. Dik eğri = sert malzeme |
| **Akma noktası** (yield) | Kalıcı şekil değişiminin başladığı yer |
| **Plastik bölge** | Yük kalksa da bir bölüm uzama kalır; mikro hasar vardır |
| **En yüksek dayanım** (ultimate) | Dokunun taşıyabildiği en büyük gerilme |
| **Kopma** (failure) | Bütünlüğün kaybolduğu yer |
| **Eğrinin altındaki alan** | Kopana dek emilen enerji; **tokluk** (toughness) |

Üç sözcük sık karışır:

- **Sert** (stiff): Az gerinimle büyük gerilme oluşturur. E büyüktür.
- **Dayanıklı** (strong): Yüksek gerilmede kopar.
- **Gevrek** (brittle): Plastik bölgesi kısadır, uyarı vermeden kırılır. Tersi **sünektir** (ductile). Yaşlı kemik daha gevrek, çocuk kemiği daha sünektir; çocukta kemiğin tam kopmadan bükülüp bir yüzünden çatladığı **yeşil ağaç kırığı** görülür.

**Kemik yöne duyarlıdır** (anizotropi). Uzun eksen boyunca sınandığında yetişkin kompakt kemiğinin dayanımı yaklaşık olarak basmada 190-200 MPa, çekmede 130 MPa, kesmede 65-70 MPa'dır. Uzun eksene dik yönde bu değerler belirgin olarak düşer.

> ⚠️ Sık yapılan hata: "Sert" ile "dayanıklı"yı aynı saymak. Cam serttir ama gevrektir; tendon kemikten çok daha az serttir, buna karşın yüksek çekme gerilmesine dayanır. Sertlik eğimle, dayanıklılık eğrinin tepesinin yüksekliğiyle ölçülür.

### 2.2. Basınç: aynı kuvvet, farklı alan

Splintin ya da tekerlekli sandalye minderinin deriye etkisi de kuvvet bölü alanla bulunur. Kılcal damarların kapanması için sık anılan değer yaklaşık 32 mmHg'dir; bu kesin bir güvenlik sınırı değildir, süre ve kişinin dokusu da önemlidir.

```tahta Örnek 4: splint bandının genişliği
Soru: bant deriye 12 N bastırıyor. Temas alanı 15 cm² ve 30 cm² iken basınç kaç mmHg? :: F = 12 N; 1 mmHg ≈ 133 Pa
Alanı m²'ye çevir: 1 cm² = 0,0001 m² :: A₁ = 0,0015 m² ve A₂ = 0,0030 m²
Dar bantta kuvveti alana böl :: P₁ = 12 / 0,0015 = 8000 Pa
133'e bölerek mmHg'ye çevir :: P₁ ≈ 60 mmHg
Geniş bantta aynı işlemi yap :: P₂ = 12 / 0,0030 = 4000 Pa
133'e böl :: P₂ ≈ 30 mmHg
Sonuç: alan iki katına çıkınca basınç yarıya iner :: 60 / 30 = 2
```

```sekil biyomekanik/h04-basinc.svg 600x470 | Aynı 12 N, geniş alana yayılınca basınç yarıya iner.
Üstte dar destek 15 santimetrekarelik alanda 60 milimetre cıva basınç yapar. Altta geniş destek 30 santimetrekarede 30 milimetre cıva basınç yapar.
```

## 3. Viskoelastisite: dokunun zamana verdiği yanıt

Çelik yay, ne kadar hızlı çektiğinize bakmaz. Canlı dokular bakar. Hem yay gibi (elastik) hem koyu sıvı gibi (visköz) davrandıkları için bunlara **viskoelastik** denir. Yanıtları yükün büyüklüğü kadar **süresine ve hızına** da bağlıdır.

| Olay | Sabit tutulan | Zamanla değişen | Klinikteki karşılığı |
|---|---|---|---|
| **Sürünme** (creep) | Yük | Boy uzar | Dinamik splint, uzun süreli hafif germe |
| **Gevşeme** (stress relaxation) | Boy | Gerilme azalır | Statik ilerleyici splint, seri alçı |
| **Histerezis** (hysteresis) | - | Yükleme ile boşaltma eğrileri çakışmaz, enerji ısıya döner | Yinelenen germede dokunun "ısınması" |
| **Hıza bağlılık** | - | Hızlı yüklenen doku daha sert davranır | Ani çekişte yırtılma, yavaş germede uzama |

```sekil biyomekanik/h04-viskoelastik.svg 600x600 | Sürünmede yük, gevşemede boy sabit tutulur.
Üst grafikte yük sabitken uzama önce birden, sonra giderek yavaşlayarak artar. Alt grafikte boy sabitken kuvvet önce hızlı, sonra yavaş azalarak bir düzeye yaklaşır.
```

```tahta Örnek 5: sürünme
Soru: 80 mm boyundaki doku sabit yükle hemen 4 mm, 20 dakika sonunda toplam 6 mm uzuyor. Sürünme ne kadar? :: L₀ = 80 mm
İlk (elastik) gerinimi bul :: ε₁ = 4 / 80 = 0,05, yani %5
20 dakika sonundaki gerinimi bul :: ε₂ = 6 / 80 = 0,075, yani %7,5
Yük değişmediği hâlde eklenen bölüm sürünmedir :: 6 − 4 = 2 mm
Sonuç: sürünme ile gerinim 2,5 puan arttı :: 7,5 − 5 = 2,5
```

```tahta Örnek 6: gevşeme
Soru: parmak splinti sabit bir açıya ayarlandı. Çekme kuvveti ilk anda 5 N, 15 dakika sonra 3,5 N. Yüzde kaç gevşedi? :: F₁ = 5 N, F₂ = 3,5 N
Kuvvetteki düşüşü bul :: 5 − 3,5 = 1,5 N
İlk kuvvete böl :: 1,5 / 5 = 0,30
Sonuç: boy değişmedi, kuvvet azaldı; ayarı bir kademe ilerletme zamanı :: %30 gevşeme
```

### 3.1. Histerezis

Dokuyu gerip bıraktığınızda dönüş eğrisi gidiş eğrisinin altında kalır. Aradaki alan, ısıya dönen enerjidir. Tendonda bu kayıp küçüktür; yaklaşık onda biri kadardır. Kalan enerji geri verilir. Aşil tendonunun yürürken ve koşarken yay gibi çalışması buna dayanır.

```sekil biyomekanik/h04-histerezis.svg 600x460 | Yükleme ve boşaltma eğrileri arasındaki alan, ısıya dönen enerjidir.
Kuvvet uzama grafiğinde yükleme eğrisi üstte, boşaltma eğrisi alttadır. İkisinin arasındaki boyalı alan kaybolan enerjiyi gösterir.
```

### 3.2. Germe ve splintleme için dört sonuç

1. **Düşük yük, uzun süre**: Kısa ve sert germede uzamanın çoğu elastiktir, bırakınca geri döner. Hafif yük uzun süre uygulanınca sürünme gelişir; doku zamanla yeniden düzenlenerek kalıcı uzunluk kazanır.
2. **Yavaş ger**: Hızlı çekilen doku daha sert davranır; aynı uzama için daha büyük kuvvet gerekir.
3. **Isıtmak yardımcı olur**: Kollajen ılıkken daha kolay uzar. Isı uygulamasını germeden hemen önce ya da germe sırasında verin; duyu kaybı olan bölgede yanık tehlikesini unutmayın.
4. **Uç konumda tut**: Kalıcı kazancı, dokunun uzamış konumda geçirdiği toplam süre belirler.

### 3.3. Hangi splint hangi özelliği kullanır?

| Splint | Nasıl çalışır? | Kullandığı özellik | Uygun olduğu durum |
|---|---|---|---|
| **Statik (dinlenme)** | Eklemi tek konumda tutar | Uzunluğu korur | Ağrılı, enflamasyonlu eklem; kısalmayı önleme |
| **Seri statik / seri alçı** | Belirli aralıklarla yeni açıda yeniden yapılır | Gevşeme | Yerleşmiş sertlik, kolay takip edilemeyen danışan |
| **Statik ilerleyici** | Danışan ya da terapist ayarı kademe kademe artırır | Gevşeme | Sert hareket sonu hissi veren kontraktür |
| **Dinamik** | Lastik ya da yay sürekli, hafif çeker | Sürünme | Yumuşak hareket sonu hissi veren, yeni gelişen sertlik |

Çekme, hareket ettirilen kemiğe **dik** uygulanmalıdır. Eğik çekişte kuvvetin bir bölümü eklemi sıkıştırır ya da askıyı deride kaydırır. Eklem açıldıkça açı değişeceğinden çekme kolu da yeniden ayarlanır.

> ⚠️ Sık yapılan hata: Sürünme ile gevşemeyi karıştırmak. Neyin **sabit** olduğuna bakın. Yük sabit, boy uzuyorsa **sürünme**; boy sabit, kuvvet düşüyorsa **gevşemedir**.

## 4. Kemiğin yüke uyumu (Wolff yasası)

Kemik iki tür dokudan oluşur: dıştaki yoğun **kompakt (kortikal)** kemik ve uçlarla omur gövdelerinin içindeki gözenekli **süngerimsi (trabeküler)** kemik. Kemiğin sertliğini ve basma dayanımını kalsiyum fosfat kristalleri (mineral), esnekliğini ve çekme dayanımını tip I kollajen verir. Süngerimsi kemik daha az serttir, ezilerek enerji emer; geniş yüzeyi nedeniyle kemik kaybından ilk ve en çok o etkilenir.

**Wolff yasası**: Kemik, üzerine binen yüklere göre iç yapısını ve dış biçimini yeniden düzenler. Yük artan yerde kemik yapılır, yük azalan yerde kemik yıkılır.

```sekil biyomekanik/h04-wolff.svg 600x590 | Femurun üst ucunda trabeküller yük yönünde dizilir (şematik).
Femurun üst ucunun kesitinde mavi basma demetleri femur başından iç kortekse iner. Kırmızı çekme demetleri başın iç kısmından boynun üst bölümünden geçerek dış kortekse yay çizer. Gövdede dıştaki korteks kalındır.
```

Hücre düzeyinde **osteositler** şekil değişimini algılar, **osteoblastlar** kemik yapar, **osteoklastlar** kemiği yıkar. Yapımı uyaran yükün özellikleri:

- **Değişken** olmalıdır: Durağan yük zayıf uyarandır. Yürümek, ayakta hareketsiz durmaktan etkilidir.
- **Alışılmıştan büyük** olmalıdır.
- **Kısa aralarla bölünmüş** olması yeterlidir: Aynı yükün yüzlerce kez aralıksız yinelenmesi kazancı aynı oranda artırmaz.

| Durum | Kemiğe etkisi |
|---|---|
| Uzun süreli yatak istirahati, uzay uçuşu | Yük taşıyan bölgelerde ayda yaklaşık %1 dolayında mineral kaybı |
| Omurilik yaralanması | Felçli bacaklarda hızlı kayıp, düşük enerjili kırık riski |
| Tenis oyuncusunun raket kolu | Kortekste belirgin kalınlaşma |
| Menopoz, yaşlanma | Yıkım yapımı aşar; süngerimsi kemik incelir, osteoporoz |
| Metal plakla sıkı tespit | Yükü plak taşır, altındaki kemik zayıflayabilir (**gerilme perdelenmesi**, stress shielding) |

### 4.1. Yorgunluk kırığı

Tek seferde kırmaya yetmeyen yükler, onarım hızından sık yinelenirse mikro çatlaklar birikir: **yorgunluk (stres) kırığı**. Yük büyüdükçe kırık için gereken yineleme sayısı azalır. Kaslar yorulunca darbeyi daha az emer, kemiğe binen yük artar. Uzun yürüyüşlere birden başlayan acemi askerde metatars ya da tibia kırığı buna örnektir.

Neden özellikle ilk haftalar tehlikelidir? Kemik, artan yüke önce hasarlı bölgeyi **yıkarak**, sonra yenisini **yaparak** uyar. Yıkım birkaç haftada tamamlanır, yeni kemiğin olgunlaşması aylar sürer. Arada kemik geçici olarak daha zayıftır; yük bu dönemde hızla artırılırsa çatlaklar birleşir.

| | Yorgunluk (stres) kırığı | Yetmezlik kırığı |
|---|---|---|
| Kemik | Normal | Zayıflamış (osteoporoz, uzun süreli kortizon) |
| Yük | Aşırı yinelenen | Olağan günlük yük |
| Tipik kişi | Koşucu, acemi asker, dansçı | İleri yaşta kişi, romatoid artritli danışan |
| Sık yerler | Tibia, metatarslar | Sakrum, pelvis, femur boynu, omur |

**Belirti:** Ağrı önce yalnız yüklenmenin sonunda duyulur, dinlenince geçer; sürdürülürse daha erken başlar ve dinlenirken de kalır. Parmakla basınca küçük bir noktada belirgin duyarlık vardır. İlk haftalarda röntgen olağan görünebilir.

**Önleme ve ergoterapi:** Yük küçük basamaklarla artırılır, araya dinlenme günleri konur, darbe emen ayakkabı ve zemin seçilir. Noktasal kemik ağrısı olan danışanda yüklenme durdurulur ve hekime yönlendirilir.

> ⚠️ Sık yapılan hata: Yorgunluk kırığını kas yorgunluğuyla karıştırmak. Birincisi **kemikte** biriken hasardır; kas yorgunluğu (6. hafta) onu kolaylaştıran etkenlerden yalnız biridir.

### 4.2. Hız ve kırık

Kemik de viskoelastiktir: hızlı yüklenince daha sert ve daha dayanıklı davranır, kırılmadan önce daha çok enerji depolar. Kırılınca bu enerji birden boşalır. Bu yüzden trafik kazası gibi yüksek enerjili yaralanmalarda kırık çok parçalı, yumuşak doku hasarı ağırdır.

| | Yavaş yüklenme (düşük enerji) | Hızlı yüklenme (yüksek enerji) |
|---|---|---|
| Örnek | Kayıp el üzerine düşmek, burkulmak | Trafik kazası, yüksekten düşmek |
| Kırık | Az parçalı, çoğu kez tek çizgi | Çok parçalı |
| Yumuşak doku | Daha az hasar | Ağır hasar, açık yara olabilir |
| Rehabilitasyon | Genellikle daha kısa | Uzun; ödem, yapışıklık ve duyu kaybı sık |

Hız, bağ yaralanmalarını da etkiler. Çok yavaş yüklenmede bağın kemiğe tutunduğu yer daha zayıf halkadır ve küçük bir kemik parçası kopabilir (avulsiyon); hızlı yüklenmede bağın kendisi yırtılmaya daha yatkındır.

**Ergoterapide:** Dosyada yalnız "radius kırığı" değil, **nasıl** olduğu da okunur. Yüksek enerjili yaralanmada el terapisinde ödem denetimi ve tendon kaydırma çalışmaları daha uzun sürer; ev değerlendirmesinde düşme yüksekliğini ve sert köşeleri azaltmak çarpma enerjisini küçültür.

## 5. Kırık iyileşmesi

Kemik, iz dokusu bırakmadan kendi dokusuyla onarılabilen az sayıdaki dokudan biridir. Onarımın yolunu kırık uçlarının ne kadar **oynadığı** belirler.

- **İkincil (dolaylı) iyileşme:** Uçlar arasında küçük bir hareket vardır (alçı, çivi). Onarım **kallus** denen ara doku üzerinden yürür. En sık görülen yoldur.
- **Birincil (doğrudan) iyileşme:** Uçlar plakla sıkıştırılıp kıpırdamaz hâle getirilmiştir. Kallus oluşmaz; kemik hücreleri kırık çizgisini doğrudan geçer.

### 5.1. İkincil iyileşmenin evreleri

| Evre | Yaklaşık süre | Dokuda ne olur? | Mekanik durum | Ergoterapi |
|---|---|---|---|---|
| Enflamasyon | İlk günler | Kan pıhtısı (hematom) oluşur, onarım hücreleri toplanır | Dayanım yok | Yükseğe alma, ödem denetimi, serbest eklemleri hareket ettirme |
| Yumuşak kallus | İlk haftalar | Bağ dokusu ve fibrokıkırdak uçları köprüler | Bükülür, yük taşımaz | Tek elle giyinme, yardımcı araç |
| Sert kallus | Haftalar–birkaç ay | Kıkırdak örgü kemiğe döner | Sertleşir, hafif yük alır | Hekim onayıyla hafif günlük işler |
| Yeniden biçimlenme | Aylar–yıllar | Örgü kemik, yük yönünde dizilen katmanlı kemiğe döner | Olağan dayanıma yaklaşır | Aşamalı kuvvetlendirme, işe dönüş |

Son evre Wolff yasasının iyileşmedeki karşılığıdır: kemik, yük aldığı doğrultuda düzenlenir. Süre kemiğe göre değişir; üst ekstremite kemikleri ve çocuk kemiği genellikle daha çabuk kaynar.

### 5.2. Neden az hareket yararlı, çok hareket zararlıdır?

Her doku ancak belli bir gerinime dayanır. Granülasyon dokusu çok uzayabilir; fibrokıkırdak yaklaşık %10, kemik ise yaklaşık %2 gerinimde bozulur. Kırık aralığındaki gerinim, hareketin aralığa oranıdır. Aralık önce esnek dokuyla dolar; o doku hareketi azaltınca daha sert doku yerleşebilir.

```tahta Örnek: kırık aralığındaki gerinim
Soru :: Kırık uçları her yüklenmede 0,2 mm oynuyor. Aralık 1 mm iken ve tespit güçlenip oynama 0,02 mm'ye inince gerinim nedir?
Gerinim, oynamanın aralığa oranıdır :: ε₁ = 0,2/1 = %20
Fibrokıkırdağın sınırıyla karşılaştır; bu ortamda kemik oluşamaz :: %20 > %10
Oynama azalınca oranı yeniden hesapla :: ε₂ = 0,02/1 = %2
Sonuç: kemik ancak gerinim bu düzeye inince köprü kurabilir :: %20 → %2
```

Aşırı hareket yumuşak kallusu yırtar. Hiç uyarı almayan kırıkta ise kallus zayıf kalır. Denetimli, küçük ve eksen boyunca yüklenme bu yüzden iyileşmeye yardım edebilir; miktarını hekim belirler.

### 5.3. İyileşmeyi bozan etkenler ve sonuçları

- **Yerel:** kötü kanlanma (skafoidin proksimal ucu, femur boynu), enfeksiyon, geniş aralık, yetersiz tespit.
- **Genel:** sigara, diyabet, ileri yaş, yetersiz beslenme, uzun süreli kortizon.

**Gecikmiş kaynama** beklenen sürede kaynamamaktır; **kaynamama** (nonunion) onarımın durmasıdır; **kötü kaynama** (malunion) kemiğin açılı ya da kısa kaynamasıdır. Kötü kaynama moment kollarını ve eklem yüzünün yönünü değiştirdiği için kas gücü ve hareket açıklığı da etkilenir.

**Vaka:** Humerus kırığı tespit edilen danışan "röntgende kaynıyor görünüyor" diyerek alışveriş torbasını taşımaya başlamak istiyor. Kallusun görünmesi, kemiğin eğilme ve burulmaya hazır olduğu anlamına gelmez. Hekim yüklenme iznini verene kadar torba sağlam elle ya da tekerlekli araçla taşınır; el, bilek ve parmaklar hafif işlerde kullanılır.

> ⚠️ Sık yapılan hata: Alçının çıkmasını iyileşmenin bitişi saymak. Yeniden biçimlenme aylarca sürer; bu dönemde kemik, kas ve bağ birlikte zayıftır.

## 6. Eklem kıkırdağının beslenmesi ve yük taşıması

**Eklem kıkırdağı** (hiyalin, articular cartilage) sinovyal eklemde kemik uçlarını örten, çoğu eklemde yaklaşık 1-4 mm kalınlığında parlak dokudur. Görevi yükü geniş alana yaymak ve neredeyse sürtünmesiz kayma sağlamaktır. **Damarı, siniri ve lenf damarı yoktur.** Bunun iki sonucu vardır: beslenmesi eklem sıvısına bağlıdır ve kendini onarma gücü çok sınırlıdır. Erken hasar, sinir olmadığı için ağrı yapmayabilir.

| Bileşen | Yaklaşık pay | Görevi |
|---|---|---|
| Su | Yaş ağırlığın %65-80'i | Yükün büyük bölümünü basınçla taşır |
| Tip II kollajen | Kuru ağırlığın yarısından fazlası | Çekmeye direnir, dokuyu bir arada tutar |
| Proteoglikan | Kuru ağırlığın geri kalanının çoğu | Negatif yüküyle suyu çeker, dokuyu şişkin tutar |
| Kondrosit | Hacmin küçük bir bölümü | Matriksi üretir ve yeniler |

### 6.1. Katmanlar

- **Yüzeyel (tanjansiyel)**: Kollajen lifleri yüzeye paraleldir; kesmeye direnir.
- **Orta (geçiş)**: Lifler eğik ve dağınıktır.
- **Derin (radyal)**: Lifler yüzeye diktir; kıkırdağı alta bağlar, basmaya direnir.
- **Kireçli katman**: Kıkırdağı kemiğe tutturur; derin katmandan dalgalı bir çizgiyle (**tidemark**) ayrılır.

```sekil biyomekanik/h04-kikirdak.svg 600x465 | Kıkırdak sünger gibi çalışır: yük sıvıyı çıkarır, yük kalkınca sıvı geri döner.
Solda yüksüz, sağda yük altında kıkırdak kesiti vardır. Yüzeyel katmanda lifler yüzeye paralel, orta katmanda eğik, derin katmanda diktir; en altta kireçli katman ve kemik bulunur. Yük altında yüzey çöker ve sıvı dışarı çıkar.
```

### 6.2. Yük altında ne olur?

Kıkırdak gözenekleri çok ince, su dolu bir süngere benzer; katı matriks ile sıvının birlikte çalıştığı bu modele **bifazik** (iki fazlı) model denir.

1. Yük biner binmez sıvı dar gözeneklerden hemen kaçamaz; basınçlanır ve yükün büyük bölümünü **sıvı** taşır.
2. Yük sürerse sıvı yavaşça dışarı sızar, doku incelir (sürünme), yük giderek katı matrikse geçer.
3. Yük kalkınca proteoglikanlar suyu geri çeker; besinler içeri, atıklar dışarı taşınır.

Aralıklı yüklenme kıkırdağı besleyen pompadır. **Hiç yüklenmeme** de **sürekli, hareketsiz yüklenme** de kıkırdağa zararlıdır.

```tahta Örnek 7: temas alanı küçülünce
Soru: diz eklemine 1800 N biniyor. Temas alanı 900 mm² iken gerilme kaç MPa? Menisküs alındığı için alan 450 mm²'ye inerse? :: F = 1800 N
Sağlam eklemde kuvveti alana böl :: σ₁ = 1800 / 900 = 2 MPa
Alan küçülünce aynı işlemi yap :: σ₂ = 1800 / 450 = 4 MPa
Sonuç: kuvvet değişmediği hâlde kıkırdaktaki gerilme iki katına çıkar :: 4 / 2 = 2
```

### 6.3. Kayganlık

Sağlıklı eklemde sürtünme katsayısı çok düşüktür, buz üstünde kayan buzdan bile azdır. Bunu iki düzenek sağlar: yüzeye tutunan kaygan moleküllerin (lubrisin gibi) oluşturduğu **sınır yağlaması** ve yüzeyleri ayıran ince sıvı tabakasının oluşturduğu **sıvı film yağlaması**.

**Osteoartritte** proteoglikan azalır, kollajen ağı bozulur, doku yumuşar ve sıvıyı tutamaz. Yük katı matrikse ve alttaki kemiğe biner, kıkırdak incelir. Eklem koruma eğitimi burada iki yoldan yardım eder: yükü azaltmak ve hareketi **aralıklı** kılmak.

## 7. Tendon ve bağların mekaniği

**Tendon** (kiriş) kası kemiğe, **bağ** (ligament) kemiği kemiğe bağlar. İkisi de başlıca tip I kollajenden oluşur; sudan sonra en büyük pay kollajenindir. Kollajen lifleri çekmeye çok dirençlidir, basmaya ve kesmeye direnci azdır.

| Özellik | Tendon | Bağ |
|---|---|---|
| Lif dizilimi | Hemen hemen tümü paralel | Çoğu paralel, bir bölümü eğik ve çapraz |
| En iyi direndiği yük | Tek yönde büyük çekme | Bir ana yönde ve ona yakın yönlerde çekme |
| Elastin | Az | Genellikle biraz fazla; ligamentum flavumda çok |
| Görevi | Kas kuvvetini iletmek, enerji depolamak | Eklemi sabitlemek, hareketi sınırlamak, konum duyusu |

```sekil biyomekanik/h04-lif.svg 600x470 | Lif dizilimi dokunun görevini yansıtır.
Yüksüz tendonda lifler paralel ve hafif dalgalıdır; yük altında düzleşir. Bağda lifler çoğunlukla paraleldir ama bazıları birbirini çaprazlar. Deride lifler her yöne dağılmıştır.
```

### 7.1. Tendonun eğrisi

```sekil biyomekanik/h04-tendon-egrisi.svg 600x530 | Tendonun gerilme-gerinim eğrisi (şematik; sınırlar yaklaşıktır).
Eğri toe bölgesinde yatık başlar, yaklaşık yüzde iki gerinimden sonra doğrusal ve dik yükselir. Yaklaşık yüzde dörtten sonra mikro yırtıklar başlar, yüzde sekiz dolayından sonra doku kopar.
```

- **Toe (başlangıç) bölgesi, yaklaşık %0-2**: Dalgalı lifler düzleşir. Az kuvvetle uzar.
- **Doğrusal bölge, yaklaşık %2-4**: Lifler gerilmiştir. Günlük etkinliklerin çoğu bu sınırların içinde kalır.
- **Mikro yırtık bölgesi, yaklaşık %4-8**: Tek tek lifler kopmaya başlar.
- **Kopma, yaklaşık %8-10 ve üstü**: Tam yırtık.

Sınırlar tendona, yaşa ve ölçüm yöntemine göre değişir; sayıları kesin eşik değil, sıra olarak öğrenin. Bağ yaralanmaları da bu eğriye oturur: **1. derece** burkulmada lifler gerilmiş ama eklem sağlam, **2. derecede** kısmi yırtık ve bir miktar gevşeklik, **3. derecede** tam kopma ve belirgin instabilite vardır.

### 7.2. Tendon iyileşmesi ve yüklenme

| Evre | Yaklaşık süre | Dokunun durumu | Yüklenme ilkesi |
|---|---|---|---|
| Enflamasyon | İlk günler | Dayanım çok düşük | Koruma, ödem denetimi |
| Çoğalma (proliferasyon) | İlk haftalar | Dağınık, zayıf kollajen (çoğu tip III) | Protokole göre denetimli erken hareket |
| Yeniden biçimlenme | Aylar, bir yıla kadar | Lifler yük yönünde dizilir, tip I artar | Aşamalı dirençli kullanım |

El cerrahisinden sonra denetimli erken hareketin iki yararı vardır: tendonun çevre dokuya yapışmasını azaltmak ve kollajenin çekme yönünde dizilmesini sağlamak. Yüklenmenin zamanını cerrahın ve protokolün belirlediğini unutmayın; erken ve aşırı yük onarımı koparabilir.

## 8. İmmobilizasyonun etkileri ve yeniden yüklenme

**İmmobilizasyon** (hareketsiz bırakma) iyileşen dokuyu korur, ama sağlam dokuları zayıflatır. Kayıp günler ve haftalar içinde gelişir, geri kazanım genellikle daha uzun sürer.

| Doku | Hareketsizlikte | Yeniden yüklenince |
|---|---|---|
| Kas | Erken ve hızlı güç ve kütle kaybı; kısa konumda tutulursa sarkomer sayısı azalır | Haftalar-aylar içinde büyük ölçüde geri döner |
| Kemik | Mineral kaybı, özellikle süngerimsi kemikte | Yavaş; aylar sürer, tam olmayabilir |
| Kıkırdak | Proteoglikan azalır, doku yumuşar | Aşamalı yükle kısmen ya da tümüyle düzelebilir |
| Tendon ve bağ | Sertlik ve dayanım azalır; kemiğe tutunma yeri de zayıflar | Aylar; tutunma yeri en geç toparlanır |
| Eklem kapsülü | Kalınlaşır, kısalır, çapraz bağ ve yapışıklık artar | Uzun süreli germe gerekir |

Hayvan deneylerinde sekiz haftalık hareketsizlikten sonra diz bağlarının taşıyabildiği en büyük yük yaklaşık %40 azalmış, eski düzeye yaklaşması bir yıla yakın sürmüştür. İnsana birebir uygulanamaz, ama ilke açıktır: **haftada kaybedilen, aylarda kazanılır.**

```sekil biyomekanik/h04-immobilizasyon.svg 600x470 | Hareketsizlik bağı hem zayıflatır hem yumuşatır (şematik).
Yük uzama grafiğinde normal bağın eğrisi en dik ve en yüksektir. Haftalarca hareketsiz kalan bağın eğrisi en yatık ve en alçaktır. Aylarca yeniden yüklenme sonrasındaki eğri ikisinin arasındadır.
```

```tahta Örnek 8: hareketsizliğin ardından güvenlik payı
Soru: normal bağ 2000 N'da kopuyor. Hareketsizlikten sonra dayanım %40 azalmış. Günlük bir etkinlik bağa 500 N yüklüyorsa güvenlik payı nasıl değişir? :: 2000 N, %40 azalma, 500 N
Kalan dayanım başlangıcın %60'ıdır :: 0,60 × 2000 = 1200 N
Güvenlik payı, dayanımın yüke bölümüdür; önce normal bağ :: 2000 / 500 = 4
Zayıflamış bağ :: 1200 / 500 = 2,4
Sonuç: aynı etkinlik artık daha riskli, bu yüzden yük aşamalı artırılır :: 4'ten 2,4'e iner
```

### 8.1. Vaka: alçı sonrası el bileği

Ayşe Hanım'ın (61) distal radius kırığı altı hafta alçıda kaldı. Kaynama yeterli, ama el bileği ve parmaklar sert; kavanoz açamıyor, düğme ilikleyemiyor.

- **Neden sert?** Kapsül kısalmış, tendonlarla çevre doku arasında yapışıklık oluşmuş, ödem kollajen birikimini artırmıştır.
- **Neden güçsüz?** Kas kütlesi ve sinirsel etkinleşme azalmıştır.
- **Plan**: Ödem denetimi ve tendon kaydırma egzersizleri; ılık uygulamadan sonra yavaş ve uzun süreli germe; hareket artışı durursa hekim onayıyla statik ilerleyici splint (gevşeme) ya da dinamik splint (sürünme); hamur yoğurma, bez sıkma gibi giderek ağırlaşan etkinlikler.
- **İzlem**: Germeden sonra uzun süren ağrı ya da artan şişlik, dozun fazla olduğunu gösterir.

### 8.2. Vaka: yanık sonrası el

Elinin sırtı yanan danışanda iyileşen deri kısalmaya eğilimlidir. El, dinlenme splintinde el bileği hafif ekstansiyonda, metakarpofalangeal eklemler bükük, interfalangeal eklemler düz tutulur. Bu konumda metakarpofalangeal eklemin yan bağları **uzun** kalır; düz konumda bırakılsaydı kısalır ve yumruk yapmayı engellerdi. Kural geneldir: hareketsiz bırakmak zorundaysanız dokuyu **kısalmasını istemediğiniz uzunlukta** bırakın ve serbest eklemleri çalıştırın.

> 💡 Yeniden yüklenmede üç soru: Doku hangi iyileşme evresinde? Bugünkü yük dünkünden biraz fazla mı? Ertesi sabah ağrı ve şişlik artmış mı?

## Sınavda nasıl çıkar?

- **Yüklenme biçimi**: "Ayak sabit, gövde döndü" burulma ve spiral kırık; "omur gövdesinin çökmesi" basma; "bükülen kemiğin dışbükey yüzü" çekme.
- **Eğri okuma**: Eğim sertlik, tepe dayanıklılık, alan enerji (tokluk) demektir. Akma noktasından sonrası kalıcı şekil değişimidir.
- **Hesap**: Gerilmede kuvveti N, alanı mm² yazarsanız sonuç doğrudan MPa çıkar. Elastik modülde gerinimi yüzde olarak değil ondalık olarak kullanın.
- **Sürünme ya da gevşeme**: Hangisinin sabit tutulduğunu bulun. Dinamik splint sürünmeyi, statik ilerleyici splint gevşemeyi kullanır.
- **Kıkırdak**: "Damarsız, sinirsiz; aralıklı yükle beslenir" üçlüsünü yazın.
- **Gerekçe soruları**: "Neden uzun süreli hafif germe?" sorusunda viskoelastisite, sürünme ve yeniden düzenlenme sözcükleri aranır.
- **Kırık iyileşmesi:** Dört evre sırayla yazılır; her evrede dokunun yük taşıyıp taşımadığı belirtilir.

## Özet

- Beş yüklenme biçimi vardır: çekme, basma, kesme, eğilme, burulma. Kompakt kemik basmaya en çok, kesmeye en az dayanır.
- Gerilme kuvvetin alana, gerinim uzamanın ilk boya bölümüdür. Eğrinin eğimi sertliği, altındaki alan emilen enerjiyi gösterir.
- Canlı dokular viskoelastiktir: sabit yükte uzar (sürünme), sabit boyda gevşer, boşalırken enerji kaybeder (histerezis), hızlı yüklenince sertleşir.
- Kemik, Wolff yasasına göre yük aldığı yerde güçlenir, yüksüz kalınca zayıflar.
- Eklem kıkırdağı damarsız ve sinirsizdir; aralıklı yük sıvı pompası gibi çalışarak onu besler.
- Tendon ve bağ kollajeni çekmeye direnir; yük altında önce dalgalar düzleşir, sonra doku doğrusal olarak sertleşir.
- İmmobilizasyon bütün dokuları zayıflatır, kapsülü kısaltır. Çözüm: doğru konumda, gerekli en kısa süre hareketsizlik ve aşamalı yeniden yüklenme.
- Kırık enflamasyon, yumuşak kallus, sert kallus ve yeniden biçimlenme evreleriyle iyileşir; az hareket kallusu uyarır, çok hareket yırtar.
