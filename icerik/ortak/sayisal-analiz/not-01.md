# Sayısal Analize Giriş ve Hata Kavramı

Mühendislikte karşılaştığımız problemlerin çoğu kalem kâğıtla kapalı biçimde çözülemez. Bir borudaki sürtünme
katsayısını veren Colebrook denklemi, bir kirişin sehimini veren yüksek mertebeli diferansiyel denklem ya da yüzlerce
bilinmeyenli bir devre denklemi sistemi için "formül" yazmak ya imkânsızdır ya da çok zahmetlidir. **Sayısal analiz**,
bu tür problemleri yalnızca dört işlem ve mantık işlemleriyle, yani bir bilgisayarın yapabildiği adımlarla, **yaklaşık**
olarak çözen yöntemleri inceler. Yaklaşık çözümün olduğu yerde kaçınılmaz olarak **hata** vardır. Bu nedenle dersin ilk
haftası hatanın ne olduğu, nasıl ölçüldüğü ve nereden kaynaklandığı sorularına ayrılmıştır.

## 1. Matematiksel model ve sayısal çözüm

Bir **matematiksel model**, fiziksel bir sistemin davranışını denklemlerle ifade eder. Genel yapısı şöyledir:

**Bağımlı değişken = f(bağımsız değişkenler, parametreler, zorlayıcı etkiler)**

Klasik örnek, havada düşen bir paraşütçüdür. Newton'un ikinci yasası ve hızla orantılı hava direnci kullanılırsa

dv/dt = g − (c/m)·v {{neden: Serbest düşüş hareketinin diferansiyel denklemini kur}}

denklemi elde edilir. Burada v hız, g yerçekimi ivmesi, c sürükleme katsayısı, m kütledir. Bu denklemin analitik
çözümü v(t) = (g·m/c)·(1 − e^(−c·t/m)) biçimindedir. Ancak hava direnci hızın karesiyle orantılı alınırsa ya da c
zamanla değişirse kapalı çözüm bulmak zorlaşır. Sayısal yaklaşımda türev bir **sonlu fark** ile değiştirilir:

dv/dt ≈ (v(tᵢ₊₁) − v(tᵢ)) / (tᵢ₊₁ − tᵢ) {{neden: Türevi ileri sonlu fark yaklaşımıyla değiştir}}

ve buradan v(tᵢ₊₁) = v(tᵢ) + [g − (c/m)·v(tᵢ)]·Δt elde edilir. Bu, 14. haftada göreceğimiz **Euler yöntemidir**. Adım
Δt küçüldükçe sayısal çözüm analitik çözüme yaklaşır, fakat hesap sayısı artar. Sayısal analizin temel ödünleşimi budur:
**doğruluk ile hesap maliyeti** arasında denge kurmak.

Bu derste sırasıyla şu problem türleri için yöntemler göreceğiz:

| Problem | Örnek soru | Hafta |
|---|---|---|
| Kök bulma | f(x) = 0 denklemini sağlayan x nedir? | 3–5 |
| Lineer denklem sistemleri | Ax = b sistemini çöz | 6–8 |
| İnterpolasyon | Tablo değerleri arasındaki bir noktayı tahmin et | 9–10 |
| Eğri uydurma | Gürültülü veriye en iyi doğruyu/eğriyi geçir | 11 |
| Sayısal türev ve integral | Veriden eğim veya alan hesapla | 12–13 |
| Adi diferansiyel denklemler | dy/dx = f(x, y) başlangıç değer problemini çöz | 14 |

## 2. Doğruluk ve kesinlik

Gündelik dilde eş anlamlı kullanılan iki kavram sayısal analizde farklıdır:

- **Doğruluk (accuracy)**: Hesaplanan ya da ölçülen değerin gerçek değere ne kadar yakın olduğudur. Doğruluğun tersi
  **sapma (bias)**dır.
- **Kesinlik (precision)**: Tekrarlanan hesap ya da ölçümlerin birbirine ne kadar yakın olduğudur; dağılımın darlığıdır.

Hedef tahtasına atış benzetmesiyle: atışlar merkezin etrafında geniş dağılıyorsa doğruluk iyi ama kesinlik düşüktür;
atışlar bir köşede sıkı bir küme oluşturuyorsa kesinlik iyi ama doğruluk düşüktür. Sayısal yöntemlerden hem doğru hem
kesin sonuç bekleriz.

## 3. Hatanın tanımları

Gerçek değer ile yaklaşık değer arasındaki fark **gerçek hata**dır:

**Eₜ = gerçek değer − yaklaşık değer**

Bu hata büyüklüğün ölçeğini hesaba katmaz. 1 cm'lik bir hata, 10 m'lik bir köprü ölçümünde önemsizken 10 cm'lik bir
cıvata ölçümünde çok büyüktür. Bu yüzden **gerçek bağıl hata** tanımlanır:

**εₜ = (gerçek değer − yaklaşık değer) / gerçek değer × %100**

Pek çok uygulamada mutlak değer alınarak |εₜ| kullanılır.

**Örnek 1.** Bir kirişin boyu 2500 mm, bir pimin boyu 20 mm'dir. Ölçümlerde sırasıyla 2499 mm ve 19 mm bulunmuştur.

- Kiriş: Eₜ = 2500 − 2499 = 1 mm, εₜ = 1/2500 × %100 = **%0,04**.
- Pim: Eₜ = 20 − 19 = 1 mm, εₜ = 1/20 × %100 = **%5**.

Mutlak hatalar eşittir, ancak bağıl hata pimde 125 kat büyüktür. Pimin ölçümü çok daha kötüdür.

### Yaklaşık bağıl hata

Gerçek değeri bildiğimiz problemleri zaten sayısal yöntemle çözmeye ihtiyacımız olmaz. Gerçek değer bilinmediğinde
**iteratif** (yinelemeli) yöntemlerde her adımda elde edilen yeni tahmin bir öncekiyle karşılaştırılır:

**εₐ = (şimdiki yaklaşım − önceki yaklaşım) / şimdiki yaklaşım × %100**

Bu büyüklük gerçek hatanın kendisi değildir, ancak yakınsayan bir yöntemde gerçek hatanın iyi bir göstergesidir. İterasyon,
**|εₐ| < εₛ** olduğunda durdurulur. Burada εₛ önceden seçilen **durdurma ölçütüdür** (tolerans).

### Anlamlı basamak ve Scarborough ölçütü

Bir sayının **anlamlı basamakları**, güvenle kullanılabilen basamaklardır: soldaki ilk sıfır olmayan rakamdan başlar.
0,00452 sayısında 3 anlamlı basamak vardır (4, 5, 2). 45 300 gibi sonu sıfırlı sayılarda belirsizliği gidermek için
bilimsel gösterim kullanılır: 4,53×10⁴ (3 anlamlı), 4,5300×10⁴ (5 anlamlı).

Scarborough (1966), sonucun **en az n anlamlı basamağa** kadar doğru olmasını garanti etmek için şu ölçütü önermiştir:

**εₛ = (0,5 × 10^(2−n)) %** {{neden: Scarborough ölçütüyle yüzde hata sınırını tanımla}}

| İstenen anlamlı basamak n | εₛ |
|---|---|
| 2 | %0,5 |
| 3 | %0,05 |
| 4 | %0,005 |
| 5 | %0,0005 |

### Çözümlü örnek: e^0,5'in seri ile hesabı

Üstel fonksiyonun Maclaurin serisi:

e^x = 1 + x + x²/2! + x³/3! + x⁴/4! + … {{neden: Üstel fonksiyonun Maclaurin serisi açılımını yaz}}

e^0,5 değerini **3 anlamlı basamak** doğrulukla hesaplayalım. Ölçüt: εₛ = 0,5×10^(2−3) = %0,05. Gerçek değer
e^0,5 = 1,6487212707 (karşılaştırma için kullanılacak). {{neden: Anlamlı basamak sayısını Scarborough formülünde yerine koy ¦ }}

| Terim sayısı | Sonuç | εₜ (%) | εₐ (%) |
|---|---|---|---|
| 1 | 1 | 39,3 | – |
| 2 | 1,5 | 9,02 | 33,3 |
| 3 | 1,625 | 1,44 | 7,69 |
| 4 | 1,645833333 | 0,175 | 1,27 |
| 5 | 1,648437500 | 0,0172 | 0,158 |
| 6 | 1,648697917 | 0,00142 | 0,0158 |

İkinci satırda εₐ = (1,5 − 1)/1,5 × 100 = %33,3 bulunur. Altıncı terim eklendiğinde |εₐ| = %0,0158 < %0,05 olur ve
iterasyon durur. Sonuç **1,648698**'dir ve gerçek değerle en az 3 anlamlı basamak (aslında 5) uyuşur. Tablodan şu
gözlem çıkar: εₐ her zaman εₜ'den biraz büyüktür; bu, ölçütü **güvenli tarafta** bırakır. {{neden: Ardışık iki tahminle yaklaşık bağıl hatayı belirle}}

## 4. Hata kaynakları

Sayısal hesapta hatanın birkaç ayrı kaynağı vardır:

1. **Yuvarlama hatası (round-off)**: Bilgisayar sayıları sınırlı sayıda basamakla sakladığı için ortaya çıkar. π, √2,
   1/3 gibi sayılar tam olarak temsil edilemez.
2. **Kesme hatası (truncation)**: Kesin bir matematiksel işlemin yerine yaklaşık bir işlem konduğunda oluşur. Sonsuz
   seriyi birkaç terimde kesmek ya da türevi sonlu farkla değiştirmek kesme hatası üretir. Yukarıdaki tabloda εₜ sütunu
   tümüyle kesme hatasıdır.
3. **Formülasyon (model) hatası**: Modelin kendisinin eksik olmasından kaynaklanır. Örneğin hava direncini doğrusal
   kabul etmek. Sayısal yöntem ne kadar iyi olursa olsun bu hatayı gidermez.
4. **Veri belirsizliği**: Ölçüm cihazlarının sınırlı hassasiyetinden kaynaklanır.
5. **Kaba hatalar (blunder)**: Yanlış formül, yanlış birim, kodlama hatası. En tehlikeli olanlardır, çünkü
   sistematik olarak sezilmezler. Sonuçları her zaman bir mantık kontrolünden geçirmek gerekir.

**Toplam sayısal hata = kesme hatası + yuvarlama hatası.** 2. haftada göreceğimiz gibi adım küçüldükçe kesme hatası
azalır ama yuvarlama hatası büyür; ikisinin toplamını en küçük yapan bir "en iyi adım" vardır.

## 5. Bilgisayarda sayıların gösterimi

### Sayı tabanları

Bilgisayar sayıları **ikili (binary)** sistemde, yani yalnızca 0 ve 1 ile saklar. Onluk tabandaki bir tamsayı, 2'ye
art arda bölünüp kalanlar sondan başa okunarak ikiliye çevrilir:

13 → 13/2 = 6 kalan 1; 6/2 = 3 kalan 0; 3/2 = 1 kalan 1; 1/2 = 0 kalan 1 ⇒ **13₁₀ = 1101₂**. {{neden: Sayıyı tabana bölüp ilk kalanı kaydet ¦ Bölümü tekrar ikiye bölüp kalanı yaz ¦ Yeni bölümü ikiye bölüp kalanı kaydet ¦ Bölüm sıfır olana dek bölmeyi sürdür ¦ Kalanları sondan başa sıralayarak ikili sayıyı oluştur}}

Kontrol: 1·2³ + 1·2² + 0·2¹ + 1·2⁰ = 8 + 4 + 0 + 1 = 13. {{neden: Basamak değerlerini ikinin kuvvetleriyle çarpıp topla}}

Kesirli kısım için 2 ile art arda çarpılır ve tam kısımlar baştan sona okunur:

0,625 → 0,625·2 = 1,25 (1); 0,25·2 = 0,5 (0); 0,5·2 = 1,0 (1) ⇒ **0,625₁₀ = 0,101₂**. {{neden: Ondalık kısmı ikiyle çarpıp tam kısmı al ¦ Kalan ondalık kısmı tekrar ikiyle çarp ¦ Ondalık kısım sıfırlanana dek çarpmayı sürdür ¦ Tam kısımları sırayla yazarak ikili kesri oluştur}}

0,1 ise ikili tabanda **sonsuz devirli** bir kesirdir: 0,1₁₀ = 0,0001100110011…₂. Bu yüzden bilgisayar 0,1'i tam olarak
saklayamaz. Pek çok dilde 0,1 + 0,2 işleminin 0,30000000000000004 vermesi ve "0,1 + 0,2 == 0,3" karşılaştırmasının
**yanlış** sonuç döndürmesi bundandır. Kayan noktalı sayıları eşitlikle karşılaştırmak yerine |a − b| < tolerans biçiminde
karşılaştırmak gerekir.

### Tamsayı gösterimi

n bitlik **işaretli tamsayılar** genellikle **ikiye tümleyen (two's complement)** biçiminde saklanır. Aralık
−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1'dir:

| Bit | Aralık |
|---|---|
| 8 | −128 … 127 |
| 16 | −32 768 … 32 767 |
| 32 | −2 147 483 648 … 2 147 483 647 |

Aralığın dışına çıkmak **taşma (overflow)** demektir: 8 bitlik işaretli tamsayıda 127 + 1 sonucu −128'e döner.
Tamsayılar aralık içinde **tam** saklanır, yuvarlama hatası yoktur.

### Kayan noktalı (floating-point) gösterim

Gerçel sayılar bilimsel gösterime benzer biçimde saklanır:

**x = ± m × b^e** {{neden: Sayıyı mantis, taban ve üs biçiminde göster}}

Burada m **mantis** (anlamlı kısım), b taban, e **üs**tür. Mantis **normalize** edilir: onluk tabanda 1 ≤ m < 10 (ya da
0,1 ≤ m < 1 kuralı), ikili tabanda baştaki basamak her zaman 1 olacak biçimde. İkili tabanda baştaki 1 her zaman var
olduğu için saklanmaz; buna **gizli bit** denir ve bir bit kazandırır.

**IEEE 754 standardı** bugün neredeyse tüm donanımlarda kullanılır:

| Biçim | Toplam bit | İşaret | Üs | Mantis (kesir) | Üs sapması (bias) | Makine epsilonu |
|---|---|---|---|---|---|---|
| Tek duyarlık (single) | 32 | 1 | 8 | 23 | 127 | 2⁻²³ ≈ 1,19×10⁻⁷ |
| Çift duyarlık (double) | 64 | 1 | 11 | 52 | 1023 | 2⁻⁵² ≈ 2,22×10⁻¹⁶ |

Değer şu formülle çözülür: x = (−1)^s × 1,f × 2^(E − bias).

**Örnek 2.** −6,25 sayısını tek duyarlıkta yazalım.

1. İşaret negatif: s = 1.
2. 6,25 = 110,01₂ = 1,1001₂ × 2². {{neden: Onluk sayıyı ikiliye çevirip virgülü kaydırarak normalize et}}
3. Saklanan üs: E = 2 + 127 = 129 = 10000001₂. {{neden: Gerçek üsse tek duyarlık bias değerini ekle}}
4. Kesir (gizli bit hariç): 1001 ardından 19 sıfır.
5. Bit dizisi: 1 | 10000001 | 10010000000000000000000 ⇒ onaltılık **C0C80000**.

Tek duyarlıkta temsil edilebilen en büyük sayı yaklaşık 3,4×10³⁸, çift duyarlıkta yaklaşık 1,8×10³⁰⁸'dir. Çift
duyarlıkta en küçük pozitif normalize sayı yaklaşık 2,2×10⁻³⁰⁸'dir. Bunun altındaki sonuçlar **alttan taşma
(underflow)** ile sıfıra ya da denormal sayılara yuvarlanır. Üs bitlerinin hepsi 1 olduğunda özel değerler (±∞ ve NaN)
kodlanır.

### Makine epsilonu

**Makine epsilonu (ε_mak)**, 1'e eklendiğinde 1'den farklı bir sonuç veren en küçük sayıdır ve b^(1−t) ile hesaplanır
(t, mantisteki ikili basamak sayısı; gizli bit dahil). Yuvarlama ile çalışan bir makinede herhangi bir sayının saklanmasında
yapılan bağıl hata en fazla ε_mak/2 kadardır:

|x − fl(x)| / |x| ≤ ε_mak / 2

Bu, çift duyarlıkla yaklaşık **15–16 anlamlı onluk basamak**, tek duyarlıkla yaklaşık **7 anlamlı basamak** demektir.

Basit bir algoritmayla epsilon bulunabilir: eps = 1 ile başla; 1 + eps > 1 olduğu sürece eps'i ikiye böl; döngüden
çıkmadan önceki son değer (2 katı) makine epsilonudur.

### Kayan nokta sayılarının özellikleri

- Sayılar sayı doğrusunda **eşit aralıklı değildir**: her ikinin kuvveti aralığında aralık sabittir, büyük sayılarda
  aralık büyür. Ardışık iki sayı arasındaki fark yaklaşık |x|·ε_mak kadardır.
- Bu yüzden bağıl hata sınırlıdır ama mutlak hata sayının büyüklüğüyle orantılıdır.
- Toplama birleşme özelliğine (associativity) tam olarak uymaz: (a + b) + c ile a + (b + c) farklı sonuç verebilir.

## 6. Kesme (chopping) ve yuvarlama (rounding)

Bir sayıyı t basamağa indirmenin iki yolu vardır:

- **Kesme**: fazla basamaklar atılır. π = 3,14159265… dört anlamlı basamakla **3,141** olur.
- **Yuvarlama**: atılan ilk basamak 5 veya büyükse son basamak bir artırılır. π dört anlamlı basamakla **3,142** olur.

Kesmede hata her zaman aynı yöndedir ve en fazla bir birim (son basamağın birimi) kadardır; yuvarlamada en fazla yarım
birimdir ve işaret değişebildiği için birikme daha yavaştır. Kesmede bağıl hata sınırı ε_mak, yuvarlamada ε_mak/2'dir.

### Aritmetik işlemlerde yuvarlama

Üç anlamlı basamaklı onluk bir makine düşünelim (her ara sonuç 3 basamağa yuvarlanıyor):

- 1,23×10³ + 4,56×10⁰ = 1230 + 4,56 = 1234,56 → **1,23×10³**. Küçük sayının katkısı tamamen kaybolmuştur. Büyük ve {{neden: Üsleri eşitleyip topladıktan sonra anlamlı basamak sayısına yuvarla}}
  küçük sayıların toplanması bu tür kayıplara yol açar.
- 0,1 değerini tek duyarlıkla 10 000 kez toplamak tam 1000 yerine yaklaşık 999,9029 verir. Her toplamada küçük bir
  yuvarlama hatası yapılır ve hata **birikir**. Çözüm: çift duyarlık kullanmak ya da küçük sayıları önce toplamak
  (Kahan toplama gibi telafi yöntemleri).
- **Yakın iki sayının çıkarılması** (subtractive cancellation) en tehlikeli durumdur: 1,234 − 1,233 = 0,001 sonucunda
  dört anlamlı basamaktan yalnızca biri kalır. 2. haftada bu konuya ayrıntılı döneceğiz.

## 7. Bir iteratif algoritmanın genel yapısı

Bu derste göreceğimiz yöntemlerin çoğu aşağıdaki iskeletle çalışır:

```
x = başlangıç tahmini
iter = 0
tekrarla:
    x_eski = x
    x = yeni_tahmin(x_eski)
    iter = iter + 1
    eğer x ≠ 0 ise ea = |(x − x_eski)/x| · 100
    eğer ea < es veya iter ≥ maxiter ise dur
```

**maxiter** (en fazla iterasyon) koşulu, yakınsamayan durumlarda sonsuz döngüyü önler. İyi bir program hem tolerans hem
iterasyon sınırı içerir ve hangi koşulla durduğunu kullanıcıya bildirir. Sonuç x sıfıra çok yakınsa bağıl hata yerine
mutlak hata |x − x_eski| ölçütü kullanılmalıdır; aksi halde sıfıra bölme oluşabilir.

## 8. İkinci çözümlü örnek: cos(0,3) ve durdurma ölçütü

cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + … serisiyle cos(0,3)'ü **4 anlamlı basamak** doğrulukla hesaplayalım.
εₛ = 0,5×10^(2−4) = %0,005. Gerçek değer 0,9553364891. {{neden: İstenen anlamlı basamak için Scarborough sınırını belirle}}

| Terim | Sonuç | εₜ (%) | εₐ (%) |
|---|---|---|---|
| 1 | 1 | 4,68 | – |
| 2 | 0,955 | 0,0352 | 4,71 |
| 3 | 0,9553375 | 0,000106 | 0,0353 |
| 4 | 0,955336487 | 2,3×10⁻⁷ | 0,000106 |

Üçüncü terimde εₐ = %0,0353 > %0,005, dördüncü terimde εₐ = %0,000106 < %0,005 olur. Dört terimle sonuç **0,9553365**'tir.
Alterne (işaret değiştiren) serilerde kesme hatası, atılan ilk terimin mutlak değerinden küçüktür; bu da güvenli bir
üst sınır verir.

## Özet

- Sayısal analiz, analitik çözümü olmayan ya da zor olan problemleri aritmetik işlemlerle **yaklaşık** çözer;
  temel ödünleşim doğruluk ile hesap maliyeti arasındadır.
- **Gerçek hata** Eₜ = gerçek − yaklaşık; **gerçek bağıl hata** εₜ = Eₜ/gerçek × %100; **yaklaşık bağıl hata**
  εₐ = (yeni − eski)/yeni × %100.
- n anlamlı basamak doğruluk için durdurma ölçütü **εₛ = 0,5×10^(2−n) %** (Scarborough).
- Hata kaynakları: yuvarlama, kesme, model, veri belirsizliği ve kaba hatalar.
- IEEE 754 tek duyarlık: 1+8+23 bit, bias 127, ε ≈ 1,19×10⁻⁷; çift duyarlık: 1+11+52 bit, bias 1023, ε ≈ 2,22×10⁻¹⁶. {{neden: -}}
- 0,1 gibi onluk kesirler ikili tabanda tam temsil edilemez; kayan nokta sayıları eşitlikle karşılaştırılmaz.
- Kesmede bağıl hata sınırı ε_mak, yuvarlamada ε_mak/2'dir. Büyük ile küçük sayıyı toplamak ve yakın sayıları çıkarmak
  anlamlı basamak kaybına yol açar.

## Sınavda nasıl çıkar?

- Gerçek ve yaklaşık bağıl hata hesabı; Scarborough ölçütüyle gereken terim sayısını bulma (seri tablosu).
- Onluk-ikili dönüşüm ve IEEE 754 tek duyarlık bit dizisi yazma.
- Kesme ve yuvarlama farkı, makine epsilonunun anlamı.
- Doğruluk/kesinlik ve hata türleri üzerine kavram soruları.
