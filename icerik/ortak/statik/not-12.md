# Sürtünme

Önceki haftalarda temas yüzeylerini çoğunlukla "düzgün" (sürtünmesiz) kabul ettik; böyle bir yüzey yalnızca yüzeye dik bir tepki verebilir. Gerçek yüzeyler ise kaymaya karşı koyar ve yüzeye teğet bir kuvvet de oluşturur. Bu kuvvete **sürtünme kuvveti** denir. Sürtünme bazen istenmeyen bir kayıptır (yataklarda, dişlilerde), bazen de yapının ya da makinenin çalışmasını sağlayan temel etkidir (frenler, kayış-kasnak düzenleri, vidalar, merdivenin yere basması). Bu hafta kuru sürtünmenin yasalarını, kayma ve devrilme ayrımını, kamaları, vidaları ve kayış sürtünmesini öğreniyoruz.

## 1. Kuru (Coulomb) sürtünmesi

Yağlanmamış iki katı yüzey arasındaki sürtünmeye **kuru sürtünme** ya da **Coulomb sürtünmesi** denir. Yatay bir yüzeyde duran W ağırlıklı bir blok düşünelim ve bloğa yatay bir P kuvveti uygulayıp bu kuvveti sıfırdan yavaş yavaş artıralım:

- P küçükken blok hareket etmez. Yüzey, bloğa P'ye eşit ve zıt yönlü bir **statik sürtünme kuvveti** F uygular. F = P'dir, yani sürtünme kuvveti ihtiyaç kadar oluşur.
- P arttıkça F de artar; ancak F'nin bir üst sınırı vardır: **F_maks = μs·N**. Bu sınıra ulaşıldığı ana **kaymanın eşiği (kayma başlangıcı)** denir.
- P bu sınırı aşınca blok kaymaya başlar ve sürtünme kuvveti biraz düşerek **kinetik sürtünme** değerini alır: **F_k = μk·N**.

Burada N normal kuvvet, μs **statik sürtünme katsayısı**, μk **kinetik sürtünme katsayısıdır**. Genellikle μk, μs'den yaklaşık yüzde 20–25 küçüktür.

### Coulomb sürtünme yasaları

1. Sürtünme kuvveti temas yüzeyine teğettir ve bağıl hareketi (ya da hareket eğilimini) engelleyecek yöndedir.
2. Statik sürtünme kuvveti 0 ile μs·N arasında, dengenin gerektirdiği değeri alır.
3. Kayma eşiğinde F = μs·N olur.
4. Kayma sırasında F = μk·N'dir.
5. Sürtünme kuvveti, makul sınırlar içinde, **temas alanından bağımsızdır**.
6. Sürtünme katsayısı yüzeylerin malzemesine ve durumuna bağlıdır; temas basıncı çok yüksek değilse ve hızlar küçükse sabit kabul edilir.

> ⚠️ En sık yapılan hata, sürtünme kuvvetini her durumda μs·N almaktır. F = μs·N yalnızca kayma eşiğinde geçerlidir. Cisim dengede ama eşikte değilse F denge denklemlerinden bulunur ve F ≤ μs·N koşulu sağlanmalıdır.

### Çözümlü örnek 1: Yatay yüzeyde blok

50 kg kütleli bir blok yatay bir zemin üzerindedir; μs = 0,3, μk = 0,25. Bloğa (a) 100 N, (b) 200 N yatay kuvvet uygulanıyor.

- W = N = 50·9,81 = 490,5 N; F_maks = 0,3·490,5 = 147,2 N. {{neden: Kütleyi yerçekimi ivmesiyle çarp; yatay yüzeyde N ağırlığa eşittir ¦ En büyük statik sürtünme için μs ile N değerini çarp}}
- (a) P = 100 N < 147,2 N: blok hareket etmez, **F = 100 N**.
- (b) P = 200 N > 147,2 N: blok kayar, **F = μk·N = 0,25·490,5 = 122,6 N**. {{neden: Uygulanan kuvvet en büyük statik sürtünmeyi aştığı için kinetik sürtünme formülünü kullan}}

## 2. Sürtünme açısı

Bir yüzeyin cisme uyguladığı normal kuvvet N ile sürtünme kuvveti F'nin bileşkesine R diyelim. R'nin yüzey normaliyle yaptığı açı tan⁻¹(F/N)'dir. Kayma eşiğinde bu açı en büyük değerini alır:

```
tan φs = μs        (statik sürtünme açısı)
tan φk = μk        (kinetik sürtünme açısı)
```

Bu tanımın önemli bir sonucu şudur: Ağırlığı dışında kuvvet etkimeyen bir blok, eğimli bir düzlemde ancak eğim açısı θ ≤ φs olduğu sürece kaymadan durabilir. Kaymanın başladığı eğime **durma açısı (doğal şev açısı)** denir: θ = φs.

### Çözümlü örnek 2: Eğik düzlemde blok

20 kg kütleli bir blok 25° eğimli bir düzlem üzerindedir; μs = 0,3.

- φs = tan⁻¹ 0,3 = 16,7° < 25°; blok kendi başına duramaz, aşağı kayar. {{neden: Statik sürtünme açısını μs değerinden belirle ve eğim açısıyla karşılaştır}}
- Kaymayı önlemek için eğim boyunca yukarı doğru gereken en küçük kuvvet (sürtünme yukarı yönde, eşikte): P = W(sin 25° − μs cos 25°) = 196,2·(0,4226 − 0,2719) = **29,6 N**.
- Bloğu yukarı doğru harekete geçirmek için gereken kuvvet (sürtünme aşağı yönde): P = W(sin 25° + μs cos 25°) = 196,2·(0,4226 + 0,2719) = **136,3 N**.

29,6 N ile 136,3 N arasındaki her P değerinde blok dengede kalır. Sürtünmeli sistemlerde dengenin tek bir değer değil, bir **aralık** olması tipik bir sonuçtur.

## 3. Sürtünme problemlerinin türleri

Sürtünme problemleri üç türe ayrılır:

1. **Hareket eşiği bilinmiyor, kuvvetler verilmiş**: Cismin dengede olup olmadığı sorulur. Denge varsayılarak F bulunur ve F ≤ μs·N kontrol edilir. Sağlanmıyorsa cisim kayar ve F = μk·N olur. {{neden: -}}
2. **Bütün temas yüzeylerinde kayma eşiği**: Bütün yüzeylerde F = μs·N yazılır; bilinmeyen sayısı denge denklemleri ile bu bağıntıların toplamına eşittir.
3. **Kayma eşiği yalnızca bazı yüzeylerde**: Hangi yüzeyde önce kayma olacağı bilinmez. Olası her kayma (veya devrilme) biçimi ayrı ayrı varsayılır ve gereken en küçük kuvveti veren durum gerçek durumdur.

### Çözümlü örnek 3: Eğik çekme ve en uygun açı

Ağırlığı 600 N olan bir sandık yatay zeminde, yatayla α açısı yapan bir iple çekiliyor; μs = 0,35. Kayma eşiğinde:

```
ΣF_x: P cos α − μs N = 0
ΣF_y: N + P sin α − W = 0   ⇒   P = μs W / (cos α + μs sin α)
```

- α = 0 (yatay çekiş): P = 0,35·600 = **210 N**.
- α = 30°: P = 210/(0,866 + 0,175) = **201,7 N**. İp yukarı doğru çektiği için normal kuvvet, dolayısıyla sürtünme azalır. {{neden: Denge denkleminden çıkan P ifadesinde α açısını yerine koy}}
- Paydayı en büyük yapan açı α = φs = tan⁻¹ 0,35 = 19,3°'dir; bu açıda **P_min = W sin φs = 198,2 N** olur. {{neden: P ifadesinin paydasının α'ya göre türevini sıfırlayarak en uygun açıyı belirle ¦ En uygun açıyı P ifadesine koyarak en küçük çekme kuvvetini belirle}}

Sonuç: Bir cismi yatay zeminde en az kuvvetle sürüklemek için ip, yatayla sürtünme açısı kadar eğik tutulmalıdır.

### Çözümlü örnek 4: Üst üste iki blok

8 kg kütleli A bloğu, 12 kg kütleli B bloğunun üzerindedir; A yatay bir iple duvara bağlıdır. A ile B arasında μs = 0,25, B ile zemin arasında μs = 0,3'tür. B'yi sağa çekmek için gereken yatay kuvvet nedir?

- A–B yüzeyi: N = 8·9,81 = 78,48 N; B'ye etkiyen sürtünme sola, 0,25·78,48 = 19,62 N. {{neden: Üst bloğun düşey dengesinden temas yüzeyindeki normal kuvveti belirle ¦ Kayma eşiğinde üst yüzeydeki sürtünmeyi μs ile N çarpımından belirle}}
- B–zemin yüzeyi: N = 20·9,81 = 196,2 N; sürtünme sola, 0,3·196,2 = 58,86 N. {{neden: İki bloğun toplam ağırlığından zemin normal kuvvetini belirle ¦ Kayma eşiğinde zemin sürtünmesini μs ile N çarpımından belirle}}
- P = 19,62 + 58,86 = **78,48 N**. {{neden: Alt bloğun yatay kuvvet dengesinde iki sürtünme kuvvetini topla}}

Zemindeki normal kuvvet iki bloğun toplam ağırlığıdır; A'nın ağırlığı B üzerinden zemine aktarılır.

> 💡 Sürtünme kuvvetinin yönü, cismin **hareket eğiliminin tersidir**. Hangi yöne kayacağı belirsizse bir yön varsayın; F negatif çıkarsa yön terstir. Ancak kayma eşiğinde F = μs·N yazacaksanız yön doğru seçilmelidir.

## 4. Kayma mı, devrilme mi?

Yüksek bir sandığı yatay kuvvetle ittiğimizde sandık ya kayar ya da ön alt kenarı etrafında devrilir. Hangisinin önce olacağını bulmak için iki durum ayrı ayrı incelenir:

- **Kayma**: F = μs·N ⇒ P_kayma = μs·W (kuvvet yataysa). {{neden: Kayma eşiğinde en büyük statik sürtünme tanımını yaz ¦ Yatay ve düşey dengeden F yerine P, N yerine W yaz}}
- **Devrilme**: Devrilme eşiğinde normal kuvvet ön kenara toplanır. Ön kenara göre moment: P·h = W·(b/2) ⇒ P_devrilme = W·b/(2h). Burada b sandığın genişliği, h kuvvetin uygulandığı yüksekliktir. {{neden: Devrilme eşiğinde ön kenara göre devirici ve tutucu momentleri eşitle ¦ Moment denkleminden P_devrilme kuvvetini çek}}

Gerçekleşen durum, **daha küçük kuvvet** gerektiren durumdur.

### Çözümlü örnek 5: Sandığın kayması ve devrilmesi

80 kg kütleli, 1 m genişliğinde ve 2 m yüksekliğinde homojen bir sandık yatay zemin üzerindedir (μs = 0,4). Sandığa zeminden 1,5 m yükseklikte yatay bir P kuvveti uygulanıyor.

- W = 784,8 N. {{neden: Sandığın kütlesini yerçekimi ivmesiyle çarparak ağırlığı belirle}}
- Kayma: P = 0,4·784,8 = 313,9 N.
- Devrilme: P·1,5 = 784,8·0,5 ⇒ P = 261,6 N. {{neden: Ön kenara göre devrilme moment dengesini yaz ¦ Moment denkleminden devrilme kuvveti P değerini çek}}
- 261,6 < 313,9 olduğundan **sandık 261,6 N'da devrilir**.

İki durumun aynı kuvvette gerçekleştiği yükseklik: μs·W·h = W·b/2 ⇒ h = b/(2μs) = 1/(0,8) = **1,25 m**. Kuvvet 1,25 m'nin altından uygulanırsa sandık kayar, üstünden uygulanırsa devrilir. {{neden: Devrilme moment denkleminde P yerine kayma kuvvetini koy ¦ İki taraftan W değerini sadeleştirip h yüksekliğini çek}}

## 5. Merdiven problemi

Bir duvara dayalı merdiven, sürtünmeli dengenin klasik örneğidir. 5 m uzunluğunda, 200 N ağırlığında homojen bir merdivenin alt ucu duvardan 3 m uzakta zemine, üst ucu 4 m yükseklikte **düzgün (sürtünmesiz)** bir duvara dayanıyor. Kaymaması için zeminde gereken en küçük μs nedir?

- Duvar yalnızca yatay N_B uygular; zemin N_A (düşey) ve F_A (yatay, duvara doğru) uygular.
- ΣF_y: N_A = 200 N. ΣF_x: F_A = N_B.
- A'ya göre moment: N_B·4 = 200·1,5 ⇒ N_B = 75 N. {{neden: A noktasına göre moment dengesini yaz; A tepkileri moment üretmez ¦ Moment denkleminden duvar tepkisi N_B değerini çek}}
- F_A = 75 N ≤ μs·200 ⇒ **μs ≥ 0,375**. {{neden: Yatay dengeden F_A değerini alıp statik sürtünme sınırıyla karşılaştır ¦ Eşitsizlikten en küçük statik sürtünme katsayısı μs değerini çek}}

Merdiven duvara ne kadar dik dayanırsa (taban duvara ne kadar yakınsa) gereken sürtünme o kadar azalır.

## 6. Kamalar

**Kama**, iki yüzü arasında küçük bir açı bulunan basit bir makinedir; büyük yükleri küçük kuvvetlerle kaldırmak ya da konumlandırmak için kullanılır. Kama problemlerinde:

- Kama ve kaldırılan cisim ayrı ayrı serbest cisim olarak çizilir.
- Kama çakılırken her temas yüzeyinde kayma eşiği vardır; F = μs·N yazılır. Sürtünme yönleri, her yüzeydeki **bağıl hareketin** tersine göre belirlenir.
- Kama çoğunlukla bir üç kuvvet ya da dört kuvvet sistemi olarak çözülür.

### Çözümlü örnek 6: Kama ile blok kaldırma

Ağırlığı W = 5 kN olan bir blok, sağındaki düşey bir duvara yaslanarak bir kamanın üzerine oturmuştur. Kamanın alt yüzü yatay zemin üzerindedir; üst yüzü sağa doğru 10° eğimle alçalır, yani kamanın ince ucu sağdadır. Kama sağa doğru P kuvvetiyle itildiğinde blok yükselir. Bütün yüzeylerde μs = 0,3'tür.

Blok için: Kamanın blok üzerindeki normal kuvveti N₁ yüzeye diktir ve yukarı-sağa yönelir: (sin 10°, cos 10°). Blok kamaya göre eğim boyunca yukarı-sola kaydığı için sürtünme aşağı-sağa yöndedir. Duvar bloğa sola doğru N₂ ve blok yükseldiği için aşağı doğru 0,3N₂ uygular.

```
ΣF_x: N₁ sin 10° + 0,3 N₁ cos 10° − N₂ = 0
ΣF_y: N₁ cos 10° − 0,3 N₁ sin 10° − 5 − 0,3 N₂ = 0
```

Çözüm: **N₁ = 6,31 kN**, **N₂ = 2,96 kN**. {{neden: Üst bloğun yatay ve düşey denge denklemlerini birlikte çöz}}

Kama için: Bloğun kamaya uyguladığı kuvvetler N₁ ve sürtünmenin tersidir; zemin yukarı N₃ ve sola 0,3N₃ uygular.

```
ΣF_y: N₃ = N₁ cos 10° − 0,3 N₁ sin 10° = 5,89 kN
ΣF_x: P = N₁ sin 10° + 0,3 N₁ cos 10° + 0,3 N₃ = 4,73 kN
```

**P = 4,73 kN**. Beş kilonewtonluk bir yükü yaklaşık aynı büyüklükte bir kuvvetle kaldırmak verimsiz görünebilir; bunun nedeni üç yüzeydeki sürtünmedir. Buna karşılık, kama yüksek sürtünme sayesinde P kaldırıldığında geri kaçmaz. {{neden: Bulunan normal kuvvetleri kamanın denge denklemlerine koyarak P değerini çek}}

**Kendinden kilitlenme**: P kaldırıldığında kama kendiliğinden geri çıkmıyorsa kama **kendinden kilitlidir**. Bu, sürtünme açısının kama açısına göre yeterince büyük olduğu durumlarda olur. Kendinden kilitli bir kamayı çıkarmak için ters yönde bir çekme kuvveti gerekir.

## 7. Kare dişli vidalar

Vida, bir silindirin çevresine sarılmış eğik düzlem gibi düşünülebilir. Vidanın ortalama yarıçapı r, bir tam turda ilerlediği mesafe (hatve × ağız sayısı) L ise **helis açısı**:

```
tan θ = L / (2π r)
```

Eksenel W yükü taşıyan kare dişli bir vidada:

- **Yükü kaldırmak** için gereken moment: M = W·r·tan(θ + φs)
- **Yükü indirmek** için gereken moment (φs > θ ise): M' = W·r·tan(φs − θ)
- φs > θ ise vida **kendinden kilitlidir**: moment kaldırılınca yük kendiliğinden inmez.
- φs < θ ise yük kendiliğinden iner; tutmak için M'' = W·r·tan(θ − φs) gerekir. {{neden:  ¦ Aşağı kaymayı önlemek için eğik düzlem dengesinden tutma momentini yaz}}

### Çözümlü örnek 7: Vidalı kriko

Kare dişli bir krikonun ortalama yarıçapı 20 mm, ilerlemesi 6 mm, μs = 0,2'dir; kriko 10 kN yük taşıyor.

- θ = tan⁻¹(6/(2π·20)) = 2,73°; φs = tan⁻¹ 0,2 = 11,31°. {{neden: Vida hatvesini ortalama çevreye bölüp arktanjantıyla helis açısı θ değerini belirle ¦ Statik sürtünme katsayısının arktanjantından φs sürtünme açısını belirle}}
- Kaldırma: M = 10 000·0,02·tan(14,04°) = **50,0 N·m**. {{neden: Kaldırma momenti formülünde θ ile φs açılarını toplayıp yerine koy}}
- İndirme: M' = 10 000·0,02·tan(8,58°) = **30,2 N·m**. {{neden: Kendiliğinden kilitli vidada indirme momenti için φs ile θ farkını kullan}}
- φs > θ olduğundan **kriko kendinden kilitlidir**.

## 8. Kayış ve halat sürtünmesi

Bir halat ya da düz kayış sabit bir silindirin üzerinden geçerken iki ucundaki çekme kuvvetleri, kayma eşiğinde şu bağıntıyla ilişkilidir:

```
T₂ = T₁ · e^(μs β)
```

Burada T₂ hareket yönündeki (gergin) taraf, T₁ gevşek taraf, β kayışın silindire temas açısı (**radyan**) ve e ≈ 2,718'dir. Bu bağıntı silindirin yarıçapından bağımsızdır. Kayma sırasında μs yerine μk kullanılır.

### Çözümlü örnek 8: Direğe sarılmış halat

Bir halat sabit bir direğe yarım tur (β = π) sarılmıştır; μs = 0,25. Bir uçtan 200 N ile tutan kişi, diğer uçta en fazla ne kadar yükü tutabilir?

- T₂ = 200·e^(0,25π) = 200·2,193 = **438,7 N**. {{neden: Kayış-halat sürtünme bağıntısında μs ve sarım açısını yerine koy}}
- Halat bir buçuk tur (β = 3π) sarılırsa T₂ = 200·e^(0,75π) = **2110 N** olur.

Temas açısındaki doğrusal artış, tutulabilen yükte üstel bir artış sağlar. Gemicilerin halatı babaya birkaç tur sarmalarının nedeni budur.

Kayış-kasnak düzenlerinde iletilen moment M = (T₂ − T₁)·r'dir. Fren bantlarında da aynı bağıntı kullanılır; frenleme momenti gergin ve gevşek taraf arasındaki farktan doğar.

## 9. Sık yapılan hatalar

- Dengede olan ama eşikte olmayan bir cisimde F'yi μs·N almak.
- Sürtünme yönünü bağıl hareket yerine mutlak harekete göre seçmek (kamalarda özellikle önemlidir).
- Eğik düzlemde normal kuvveti her zaman W cos θ almak; düzleme dik bileşeni olan başka kuvvetler varsa N değişir.
- Kayış formülünde β'yı derece olarak kullanmak.
- Kayış formülünde T₁ ve T₂'yi karıştırmak: büyük olan, hareket yönündeki (ya da hareket eğilimi yönündeki) taraftır.
- Kayma ve devrilme durumlarından yalnızca birini incelemek.

## Özet

- Kuru sürtünmede statik sürtünme kuvveti 0 ile μs·N arasında, dengenin gerektirdiği kadar oluşur; kayma eşiğinde μs·N, kayma sırasında μk·N'dir.
- Sürtünme kuvveti hareket eğiliminin tersine yönelir ve temas alanından bağımsızdır.
- Sürtünme açısı tan φs = μs; eğik düzlemde kendi başına duran bir blok için θ ≤ φs gerekir.
- Sürtünmeli sistemlerde denge çoğunlukla bir kuvvet aralığıdır.
- Kayma ile devrilme ayrı ayrı incelenir; daha küçük kuvvet gerektiren durum gerçekleşir.
- Kamalarda her yüzeyde bağıl harekete göre sürtünme yazılır; kendinden kilitli kama, kuvvet kaldırılınca yerinde kalır.
- Kare dişli vidada kaldırma momenti W r tan(θ + φ), indirme momenti W r tan(φ − θ); φ > θ ise vida kendinden kilitlidir.
- Kayış ve halatlarda T₂ = T₁ e^(μβ); β radyan cinsindendir ve sonuç yarıçaptan bağımsızdır.
