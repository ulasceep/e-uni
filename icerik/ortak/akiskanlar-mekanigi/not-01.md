# Giriş, Temel Kavramlar ve Boyutlar

Bir musluktan akan su, uçağın kanadı üzerinden geçen hava, damarlarımızdaki kan, bir boru hattında taşınan doğal gaz ve
okyanus akıntıları aynı bilimin konusudur: **akışkanlar mekaniği**. Bu bilim dalı durgun ya da hareket hâlindeki
akışkanların davranışını ve akışkanların katı sınırlarla (boru çeperi, kanat, gemi gövdesi, baraj) etkileşimini inceler.
Bu ilk hafta dersin dilini kuruyoruz: akışkan nedir, akışkanı süreklilik gösteren bir ortam gibi ele almanın sınırı nerededir,
akışlar nasıl sınıflandırılır ve bir mühendislik hesabında boyut ile birim neden bu kadar önemlidir.

## 1. Akışkanlar mekaniğinin kapsamı

Akışkanlar mekaniği genellikle üç ana bölümde incelenir:

- **Akışkanlar statiği (hidrostatik):** Durgun akışkanlar. Bir barajın kapağına gelen kuvvet, bir geminin yüzmesi, manometreyle basınç ölçümü.
- **Akışkanlar kinematiği:** Hareketi doğuran kuvvetlere bakmadan hareketin kendisini (hız, ivme, akım çizgileri) tanımlama.
- **Akışkanlar dinamiği:** Hareket ile kuvvetler arasındaki ilişki. Kütle, momentum ve enerji korunum yasalarının akışkanlara uygulanması.

Uygulama alanları çok geniştir: pompa ve türbinler, boru şebekeleri, uçak ve otomobil aerodinamiği, hidroelektrik santraller,
ısıtma-soğutma sistemleri, kan dolaşımı, meteoroloji, gemi direnci ve hatta mikro akışkan çipler. Hangi mühendislik dalında
olursanız olun, bir akışkanın taşınması, karıştırılması ya da bir yapıya yük getirmesi söz konusuysa bu dersin araçlarını kullanırsınız.

## 2. Akışkan nedir?

Maddeyi katı ve akışkan olarak ayıran temel ölçüt, **kayma gerilmesine verilen tepkidir**.

- **Kayma gerilmesi** (τ), bir yüzeye teğet etkiyen kuvvetin o yüzeyin alanına bölünmesidir: **τ = F_t / A**. Birimi N/m² yani Pa'dır.
- Bir **katı**, uygulanan kayma gerilmesine belirli bir şekil değiştirmeyle karşı koyar. Gerilme sabit kaldıkça şekil değiştirme de sabit kalır (elastik bölgede); yük kalkınca katı eski şekline döner.
- Bir **akışkan** ise ne kadar küçük olursa olsun bir kayma gerilmesi altında **sürekli şekil değiştirir**, yani akar. Akışkanda gerilme, şekil değiştirmenin kendisiyle değil **şekil değiştirme hızıyla** ilişkilidir.

Bu tanıma göre **sıvılar** ve **gazlar** akışkandır. Aralarındaki fark moleküller arası bağların gücüdür:

| Özellik | Sıvı | Gaz |
|---|---|---|
| Moleküller arası uzaklık | Küçük, bağlar güçlü | Büyük, bağlar zayıf |
| Hacim | Belirli bir hacmi korur | Bulunduğu kabı tamamen doldurur |
| Serbest yüzey | Yerçekimi altında serbest yüzey oluşturur | Serbest yüzey oluşturmaz |
| Sıkıştırılabilirlik | Çok küçük (çoğu zaman ihmal edilir) | Büyük |

Durgun bir akışkanda kayma gerilmesi yoktur; durgun akışkan yalnızca yüzeylere dik etkiyen **normal gerilmeyi**, yani **basıncı**
taşıyabilir. Bu gözlem 3. haftada işleyeceğimiz akışkanlar statiğinin temelidir.

> 💡 Bazı maddeler (diş macunu, ketçap, asfalt, çamur) tam olarak ne katı ne de klasik akışkan gibi davranır. Belirli bir
> eşik gerilmeye kadar katı gibi durur, eşiği aşınca akar. Bunlar **Newton tipi olmayan** akışkanlardır ve 2. haftada ele alınır.

## 3. Süreklilik (kontinuum) yaklaşımı

Madde gerçekte moleküllerden oluşur ve moleküller arasında boşluklar vardır. Yine de akışkanlar mekaniğinde akışkanı her
noktasında yoğunluk, hız, basınç gibi özellikleri tanımlı olan **sürekli bir ortam** olarak kabul ederiz. Bu kabul sayesinde
özellikler konumun ve zamanın sürekli fonksiyonları olur, türev ve integral alabiliriz.

Yaklaşımın geçerliliği, moleküllerin **ortalama serbest yolu** (λ, bir molekülün iki çarpışma arasında aldığı ortalama yol)
ile problemin **karakteristik uzunluğu** (L) karşılaştırılarak değerlendirilir. Bu oran **Knudsen sayısıdır**:

**Kn = λ / L** {{neden: Knudsen sayısını ortalama serbest yol ve karakteristik uzunluk oranıyla tanımla}}

- Deniz seviyesindeki havada λ ≈ 6,8×10⁻⁸ m (yaklaşık 68 nm) mertebesindedir. L = 1 m olan bir taşıt için Kn ≈ 6,8×10⁻⁸; süreklilik kabulü rahatlıkla geçerlidir.
- Kn çok küçükken (yaygın kullanılan sınır Kn < 0,01) süreklilik yaklaşımı geçerlidir.
- Çok yüksek irtifada (seyrek gaz) ya da nanometre ölçekli kanallarda Kn büyür ve molekül düzeyinde (seyrek gaz dinamiği) yöntemler gerekir.

Örnek: aynı deniz seviyesi havası L = 1 μm genişliğindeki bir mikrokanaldan akıyorsa Kn = 6,8×10⁻⁸ / 10⁻⁶ = 0,068 olur.
Bu değer 0,01'den büyük olduğundan klasik süreklilik denklemleri bu kanalda düzeltme gerektirir.

Bu derste aksi belirtilmedikçe her problemde süreklilik yaklaşımı geçerli kabul edilir.

## 4. Akışların sınıflandırılması

Bir akış problemine başlarken akışı doğru sınıflandırmak, hangi denklemlerin ve hangi basitleştirmelerin kullanılacağını belirler.

### 4.1 Viskoz ve viskoz olmayan bölgeler

Bütün gerçek akışkanların **viskozitesi** vardır; viskozite akışkanın iç sürtünmesidir. Katı bir yüzeye değen akışkan
yüzeye "yapışır" (**kaymama koşulu**: duran bir çeperde akışkan hızı sıfırdır). Bu nedenle çeper yakınında hızın hızla
değiştiği ince bir **sınır tabakası** oluşur ve burada viskoz etkiler önemlidir. Çeperden uzaktaki bölgelerde viskoz kuvvetler
atalet ve basınç kuvvetleri yanında küçük kalabilir; bu bölgeler **viskoz olmayan (sürtünmesiz)** akış olarak yaklaşık incelenebilir.

### 4.2 İç ve dış akış

- **İç akış:** Akışkan tamamen katı yüzeylerle çevrilidir (boru, kanal). Viskoz etkiler tüm akış alanında etkilidir.
- **Dış akış:** Akışkan bir cismin dışından, sınırsız gibi kabul edilen bir ortamda akar (kanat, bina, top). Viskoz etkiler sınır tabakası ve iz bölgesiyle sınırlıdır.
- **Açık kanal akışı:** Kanalın bir kısmı sıvıyla dolu, serbest yüzey vardır (nehir, sulama kanalı).

### 4.3 Sıkıştırılabilir ve sıkıştırılamaz akış

Akış boyunca yoğunluk yaklaşık sabit kalıyorsa akış **sıkıştırılamaz** kabul edilir. Sıvı akışları neredeyse her zaman
sıkıştırılamazdır. Gaz akışlarında ölçüt **Mach sayısıdır**:

**Ma = V / c**  (V: akış hızı, c: o ortamdaki ses hızı)

- Ma < 0,3 iken yoğunluk değişimleri yaklaşık %5'in altında kalır ve gaz akışı da sıkıştırılamaz kabul edilebilir.
- Ses hızı c ≈ 343 m/s alınırsa bu sınır V ≈ 0,3·343 ≈ 103 m/s'ye karşılık gelir.
- Ma < 1 ses altı, Ma ≈ 1 ses civarı (transonik), Ma > 1 ses üstü, Ma > 5 hipersonik akış.

### 4.4 Laminer ve türbülanslı akış

- **Laminer akış:** Akışkan katmanlar hâlinde düzenli akar, karışma moleküler düzeydedir. Düşük hız ve yüksek viskozitede görülür.
- **Türbülanslı akış:** Hız alanında düzensiz, rastgele dalgalanmalar vardır; girdaplar akışkanı yoğun biçimde karıştırır.
- Aradaki **geçiş** bölgesinde akış iki davranış arasında gidip gelir.

Akış rejimini belirleyen boyutsuz sayı **Reynolds sayısıdır**: **Re = ρVL/μ = VL/ν**. Re atalet kuvvetlerinin viskoz kuvvetlere
oranının ölçüsüdür. Örneğin su (ρ = 1000 kg/m³, μ = 0,001 Pa·s) D = 5 cm çaplı boruda 1 m/s ortalama hızla akarsa
Re = 1000·1·0,05/0,001 = 50 000 olur; bu değer borularda türbülanslı akışa karşılık gelir (13. hafta).

### 4.5 Daimi ve daimi olmayan akış

- **Daimi (kararlı) akış:** Bir noktadaki özellikler zamanla değişmez: ∂( )/∂t = 0. Özellikler noktadan noktaya değişebilir.
- **Daimi olmayan akış:** Özellikler zamanla değişir. Boşalan bir tank, pompanın çalıştırılması, dalgalar.
- **Periyodik akış:** Daimi olmayan akışın düzenli tekrar eden özel hâli (kalp atışıyla kan akışı).

> ⚠️ "Daimi" ile "üniform" karıştırılmamalıdır. Daimi akış zamana göre değişmezlik, **üniform** akış ise konuma göre (belirli bir yönde) değişmezliktir.

### 4.6 Boyut sayısına göre

Hız alanı bir, iki ya da üç konum değişkenine bağlı olabilir. Örneğin uzun düz bir borudaki tam gelişmiş akışta hız yalnızca
yarıçapa bağlıdır, u = u(r); bu akış **bir boyutludur**. Uygulamada birçok akış, hesap kolaylığı için ortalama değerlerle bir boyutlu kabul edilir.

### 4.7 Doğal ve zorlanmış akış

Akış bir pompa ya da fanla sağlanıyorsa **zorlanmış**, sıcak havanın yükselmesi gibi yoğunluk farklarından kaynaklanan
kaldırma etkisiyle oluşuyorsa **doğal** akıştır.

## 5. Sistem ve kontrol hacmi

- **Sistem (kapalı sistem):** Sabit bir kütle. Sınırlarından kütle geçmez, ancak enerji geçebilir. Pistonlu silindirdeki gaz buna örnektir.
- **Kontrol hacmi (açık sistem):** Uzayda seçilen bir bölge. Sınırlarından (kontrol yüzeyi) kütle girip çıkabilir. Pompa, lüle, boru parçası.

Akışkanlar mekaniğinde problemlerin çoğu kontrol hacmi yaklaşımıyla çözülür, çünkü akan bir akışkanın belirli bir kütlesini
takip etmek zordur; bunun yerine sabit bir bölgeye ne girip ne çıktığına bakılır. İki yaklaşım arasındaki köprü 7. haftada
**Reynolds taşınım teoremi** ile kurulacaktır.

## 6. Boyutlar ve birimler

Bir fiziksel büyüklüğün **boyutu** onun niteliğini (uzunluk, kütle, zaman), **birimi** ise sayısal ölçeğini (metre, kilogram,
saniye) belirtir.

### 6.1 Temel ve türetilmiş boyutlar

Akışkanlar mekaniğinde genellikle dört temel boyut yeterlidir: **kütle {M}, uzunluk {L}, zaman {t}, sıcaklık {T}**.
Diğerleri bunlardan türetilir:

| Büyüklük | Boyut | SI birimi |
|---|---|---|
| Hız | L t⁻¹ | m/s |
| İvme | L t⁻² | m/s² |
| Kuvvet | M L t⁻² | N = kg·m/s² |
| Basınç, gerilme | M L⁻¹ t⁻² | Pa = N/m² |
| Enerji, iş | M L² t⁻² | J = N·m |
| Güç | M L² t⁻³ | W = J/s |
| Yoğunluk | M L⁻³ | kg/m³ |
| Dinamik viskozite | M L⁻¹ t⁻¹ | Pa·s = kg/(m·s) |
| Kinematik viskozite | L² t⁻¹ | m²/s |
| Hacimsel debi | L³ t⁻¹ | m³/s |
| Yüzey gerilimi | M t⁻² | N/m |

### 6.2 Kuvvet, kütle ve ağırlık

Newton'un ikinci yasası **F = ma** kuvvet birimini tanımlar: 1 N, 1 kg kütleye 1 m/s² ivme kazandıran kuvvettir.
**Ağırlık** bir kuvvettir: **W = mg**. Kütle konuma bağlı değildir, ağırlık yerçekimi ivmesine bağlıdır.

- 70 kg kütleli bir kişinin Dünya'daki ağırlığı (g = 9,81 m/s²): W = 70·9,81 = **686,7 N**.
- Aynı kişinin Ay'daki ağırlığı (g ≈ 1,62 m/s²): W ≈ **113,4 N**; kütlesi yine 70 kg'dır.

Eski kaynaklarda görülen **kilogram-kuvvet** (kgf), 1 kg kütlenin standart yerçekiminde ağırlığıdır: 1 kgf ≈ 9,81 N.

### 6.3 Sık kullanılan dönüşümler

- 1 km/h = 1/3,6 m/s ⇒ 72 km/h = **20 m/s**. {{neden:  ¦ Hızı dönüşüm katsayısına bölerek metre bölü saniyeye çevir}}
- 1 bar = 10⁵ Pa = 100 kPa; 1 atm = 101,325 kPa. {{neden: -}}
- 1 L = 10⁻³ m³; 1 L/s = 3,6 m³/h. {{neden: -}}
- 1 kWh = 3,6 MJ.
- 1 psi ≈ 6,895 kPa; 1 ft = 0,3048 m; 1 lbm ≈ 0,4536 kg; 1 hp ≈ 0,7457 kW. {{neden: -}}

SI önekleri: k (10³), M (10⁶), G (10⁹), m (10⁻³), μ (10⁻⁶), n (10⁻⁹).

### 6.4 Boyutsal homojenlik

**Bir denklemdeki her terim aynı boyuta sahip olmalıdır.** Bu kural hem hesap hatalarını yakalamak hem de bilinmeyen bir
bağıntının biçimini tahmin etmek (12. hafta, boyut analizi) için güçlü bir araçtır.

Örnek: 8. haftada göreceğimiz Bernoulli denklemi **P/ρ + V²/2 + gz = sabit** biçimindedir. Terimleri inceleyelim:
- P/ρ: (N/m²)/(kg/m³) = (kg·m⁻¹·s⁻²)/(kg·m⁻³) = **m²/s²** {{neden: Newton birimini temel SI birimlerine açıp sadeleştir}}
- V²/2: (m/s)² = **m²/s²** {{neden: Hız biriminin karesini al, boyutsuz katsayıyı yok say}}
- gz: (m/s²)·m = **m²/s²**

Üç terim de birim kütle başına enerji (J/kg = m²/s²) boyutundadır; denklem boyutsal olarak homojendir.

> 💡 Birimleri sayıların yanında taşıyarak hesap yapmak (birim sadeleştirme), hem hataları gösterir hem de sonucun hangi birimde
> çıkacağını kendiliğinden verir. Örneğin kPa·m³ = kN/m²·m³ = kN·m = kJ.

**Birimsiz oranlar** (birim dönüşüm çarpanları) 1'e eşittir: 1 = 1000 m/1 km = 3600 s/1 h. Bir değeri bu oranla çarpmak
değerini değiştirmez, yalnızca birimini değiştirir.

## 7. Mühendislik problem çözme yöntemi

Akışkanlar mekaniği problemlerinde sistematik bir yol izlemek hem hata olasılığını azaltır hem de sınavda kısmi puan getirir:

1. **Problem ifadesi:** Verilenleri ve isteneni kısaca yazın.
2. **Şema:** Sistemi ya da kontrol hacmini çizin, giriş-çıkışları ve bilinenleri üzerine işaretleyin.
3. **Kabuller:** Daimi akış, sıkıştırılamaz akışkan, sürtünmesiz akış gibi kabulleri açıkça yazın.
4. **Fizik yasaları:** Kütle, momentum, enerji korunumu gibi ilgili denklemleri yazın ve kabullerle sadeleştirin.
5. **Özellikler:** Yoğunluk, viskozite gibi gerekli özellikleri belirleyin ve kaynağını belirtin.
6. **Hesaplar:** Birimleri koruyarak sayısal sonuca ulaşın.
7. **Değerlendirme:** Sonucun mertebesi makul mü? İşareti doğru mu? Kabuller geçerli mi?

### Anlamlı basamak

Sonuç, verilen en az hassas verinin hassasiyetinden daha hassas yazılmamalıdır. Örneğin hacmi 3,75 L ve yoğunluğu 0,845 kg/L
verilen bir sıvının kütlesi 3,16875 kg değil, üç anlamlı basamakla **3,17 kg** yazılır.

## 8. Çözümlü örnekler

### Örnek 1: Kayma gerilmesi

Alanı 0,5 m² olan ince bir levha, yağ tabakası üzerinde 20 N'luk teğetsel kuvvetle çekiliyor. Yağa etkiyen ortalama kayma gerilmesi:

τ = F_t / A = 20 / 0,5 = **40 Pa**. {{neden: Teğetsel kuvveti yüzey alanına bölerek kayma gerilmesini bul}}

### Örnek 2: Birim dönüşümü ve debi

Kesit alanı 0,2 m² olan bir havalandırma kanalında hava (ρ = 1,2 kg/m³) 15 m/s ortalama hızla akıyor.
Hacimsel debi V̇ = VA = 15·0,2 = 3 m³/s; kütlesel debi ṁ = ρVA = 1,2·15·0,2 = **3,6 kg/s**. Saatlik hacimsel debi 3·3600 = 10 800 m³/h olur. {{neden:  ¦ Hacimsel debiyi hava yoğunluğuyla çarp ¦ Saniyelik debiyi bir saatteki saniye sayısıyla çarp}}

### Örnek 3: Sıkıştırılabilirlik kararı

Bir uçak, ses hızının 340 m/s olduğu irtifada 250 m/s hızla uçuyor. Ma = 250/340 ≈ **0,74**. Ma > 0,3 olduğundan
uçak etrafındaki hava akışı **sıkıştırılabilir** olarak incelenmelidir.

### Örnek 4: Boyutsal homojenlik denetimi

Bir öğrenci boru akışında basınç düşüşü için ΔP = f·(L/D)·ρV bağıntısını yazmış olsun (f boyutsuz). Sağ taraf:
(m/m)·(kg/m³)·(m/s) = kg/(m²·s). Sol taraf Pa = kg/(m·s²). Boyutlar uyuşmuyor; doğru bağıntı **ΔP = f·(L/D)·ρV²/2** olmalıdır
(sağ taraf: (kg/m³)·(m²/s²) = kg/(m·s²) ✓). Bu bağıntı 13. haftada Darcy–Weisbach denklemi olarak karşımıza çıkacak. {{neden: Büyüklüklerin SI birimlerini yerine yazıp sadeleştir ¦ Paskalı temel SI birimleri cinsinden yaz}}

### Örnek 5: Kuvvet ve ivme

1200 kg kütleli bir otomobil 0'dan 100 km/h'e 8 s'de düzgün ivmeyle çıkıyor. V = 100/3,6 ≈ 27,8 m/s; a = 27,8/8 ≈ 3,47 m/s²;
gerekli net kuvvet F = ma ≈ 1200·3,47 ≈ **4167 N**. {{neden: Hızı dönüşüm katsayısına bölerek metre bölü saniyeye çevir ¦ Hız değişimini süreye bölerek sabit ivmeyi bul ¦ Newton'un ikinci yasasıyla kütle ve ivmeyi çarp}}

## Özet

- Akışkan, kayma gerilmesi altında sürekli şekil değiştiren maddedir; durgun akışkan yalnızca basınç taşır.
- Süreklilik yaklaşımı Kn = λ/L küçük olduğunda geçerlidir; bu derste her zaman geçerli kabul edilir.
- Akışlar viskoz/viskoz olmayan, iç/dış, sıkıştırılabilir/sıkıştırılamaz (Ma < 0,3), laminer/türbülanslı (Re), daimi/daimi olmayan olarak sınıflandırılır.
- Kaymama koşulu: duran çeperde akışkan hızı sıfırdır; bu koşul sınır tabakasının kaynağıdır.
- Temel boyutlar M, L, t, T; kuvvet N = kg·m/s², basınç Pa = N/m².
- Her denklem boyutsal olarak homojen olmalıdır; birimleri hesapta taşımak hataları yakalar.
- Problem çözümünde şema, kabuller, korunum yasaları, özellikler, hesap ve değerlendirme sırası izlenir.

## Sınavda nasıl çıkar?

- Katı ile akışkanın kayma gerilmesine tepkisi; sıvı ile gaz arasındaki farklar.
- Verilen bir akışın sınıflandırılması (Ma, Re hesaplatılarak).
- Bir bağıntının boyutsal homojenliğinin sınanması ya da bir sabitin biriminin bulunması.
- Birim dönüşümleri, ağırlık-kütle ayrımı, debi hesabı.
