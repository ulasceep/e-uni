# Polinom Kökleri ve Doğrusal Olmayan Denklem Sistemleri

Polinomlar mühendislikte çok sık karşımıza çıkar: bir devrenin ya da mekanik sistemin karakteristik denklemi, bir
kontrol sisteminin kutupları, eğri uydurmada elde edilen modeller… Polinomların özel yapısı, onları hem çok verimli
hesaplamamızı hem de bütün köklerini (karmaşık olanlar dahil) sistematik olarak bulmamızı sağlar. Bu haftanın ikinci
yarısında ise tek denklem yerine **birden çok doğrusal olmayan denklemin aynı anda** sağlanması problemini, Newton-Raphson
yönteminin çok değişkenli biçimiyle çözeceğiz.

## 1. Polinomlar ve temel özellikleri

n. dereceden bir polinom:

**pₙ(x) = a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ₋₁x + aₙ** {{neden: Genel n. derece polinomun standart biçimini yaz}}

Bilinmesi gereken özellikler:

- n. dereceden bir polinomun karmaşık sayılarla birlikte sayıldığında **tam n kökü** vardır (cebirin temel teoremi).
- Katsayılar gerçelse karmaşık kökler **eşlenik çiftler** halinde gelir (a ± bi). Bu yüzden tek dereceli gerçel
  katsayılı bir polinomun **en az bir gerçel kökü** vardır.
- Kökler r₁, …, rₙ ise pₙ(x) = a₀(x − r₁)(x − r₂)…(x − rₙ).

### Köklerin yerini önceden kestirmek

Bir polinomun köklerini aramaya başlamadan önce iki basit araç, nerede aramamız gerektiğini söyler.

**Descartes işaret kuralı.** Katsayılar sırayla yazıldığında (sıfırlar atlanarak) işaret değişimlerinin sayısı V olsun.
Pozitif gerçel köklerin sayısı ya V'dir ya da V'den bir çift sayı eksiğidir (V, V − 2, …). Negatif kökler için aynı kural
p(−x)'e uygulanır.

- p(x) = x³ − 6x² + 11x − 6: işaretler +, −, +, − ⇒ V = 3 ⇒ 3 ya da 1 pozitif kök. p(−x) = −x³ − 6x² − 11x − 6: işaret
  değişimi yok ⇒ negatif kök yok. Gerçekte kökler 1, 2, 3'tür. {{neden: Terimlerin işaretlerini sırayla listele ¦ Ardışık terimler arasındaki işaret değişimlerini say ¦ Descartes işaret kuralıyla olası pozitif kök sayısını belirle ¦ Negatif kökler için x yerine −x koyup işaretlere bak ¦ İşaret değişimi olmadığından negatif kök çıkmaz}}
- p(x) = x³ − 13x − 12: işaretler +, −, − ⇒ V = 1 ⇒ tam olarak 1 pozitif kök. p(−x) = −x³ + 13x − 12: −, +, − ⇒ 2 ya da 0
  negatif kök. Gerçekte kökler 4, −1, −3'tür. {{neden: Sıfır olmayan terimlerin işaretlerini sırayla yaz ¦ İşaret değişim sayısını belirle ¦ Descartes kuralıyla kesin pozitif kök sayısını çıkar ¦ Negatif kökler için p(−x) işaretlerini listele ¦ Descartes kuralıyla olası negatif kök sayısını belirle}}

**Cauchy sınırı.** a₀ ≠ 0 olmak üzere bütün kökler (karmaşık olanlar dahil) şu diskin içindedir:

|r| ≤ 1 + max(|a₁|, |a₂|, …, |aₙ|)/|a₀|

x³ − 6x² + 11x − 6 için sınır 1 + 11 = 12, x³ − 13x − 12 için 1 + 13 = 14'tür. Sınır kaba olsa da artımlı arama ya da
grafik için güvenli bir aralık verir: [−12, 12] dışında kök aramaya gerek yoktur.

Bu iki araç birlikte kullanıldığında, örneğin "tek pozitif kök [0, 14] aralığındadır" gibi kesin bir bilgiyle ikiye
bölme ya da Newton yöntemi güvenle başlatılabilir.

## 2. Horner yöntemi (iç içe çarpım)

p(x) = 2x⁴ − 3x³ + x² − 5x + 7 polinomunu x = 2'de doğrudan hesaplamak, her kuvvet ayrı ayrı alınırsa çok sayıda çarpma
gerektirir. **Horner yöntemi** polinomu iç içe yazar:

p(x) = (((2x − 3)x + 1)x − 5)x + 7 {{neden: Polinomu ortak x parantezleriyle iç içe yaz}}

n. dereceden polinom için yalnızca **n çarpma ve n toplama** yapılır. Bu hem hızlıdır hem de yuvarlama hatasını azaltır.
Algoritma:

b₀ = a₀; **bₖ = aₖ + x·bₖ₋₁** (k = 1, …, n); p(x) = bₙ {{neden: Horner yinelemesini baş katsayıyla başlat ¦ Önceki değeri x ile çarpıp sıradaki katsayıyı ekle ¦ Son yineleme değerini polinom sonucu olarak al}}

### Çözümlü örnek

p(x) = 2x⁴ − 3x³ + x² − 5x + 7, x = 2: {{neden: -}}

| k | aₖ | x·bₖ₋₁ | bₖ |
|---|---|---|---|
| 0 | 2 | – | 2 |
| 1 | −3 | 4 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | −5 | 6 | 1 |
| 4 | 7 | 2 | **9** |

p(2) = 9. Kontrol: 32 − 24 + 4 − 10 + 7 = 9. {{neden: Horner şemasının son elemanını sonuç olarak al ¦ Doğrudan x yerine koyarak sonucu doğrula}}

### Sentetik bölme

Horner tablosunun ara değerleri b₀, …, bₙ₋₁, p(x)'in (x − t)'ye bölümünün katsayılarıdır; bₙ ise kalandır:

**p(x) = (x − t)·q(x) + bₙ**, q(x) = b₀xⁿ⁻¹ + b₁xⁿ⁻² + … + bₙ₋₁ {{neden: Horner katsayılarıyla bölüm polinomu q ve kalanı yaz}}

Örnekte q(x) = 2x³ + x² + 3x + 1, kalan 9'dur. Kalan p(t)'ye eşittir (kalan teoremi).

### Türevin de Horner ile hesaplanması

p(x) = (x − t)q(x) + bₙ ifadesinin türevi alınırsa p′(t) = q(t) bulunur. Yani b katsayılarına (son kalan hariç) bir kez
daha Horner uygulanırsa türev elde edilir:

c₀ = b₀; cₖ = bₖ + t·cₖ₋₁ (k = 1, …, n − 1); **p′(t) = cₙ₋₁** {{neden: İkinci Horner geçişini ilk bölüm katsayısıyla başlat ¦ Bölüm polinomu katsayılarına Horner yinelemesini uygula ¦ İkinci geçişin son değerini türev olarak al}}

Örnekte b = [2, 1, 3, 1]: c = [2, 5, 13, **27**] ⇒ p′(2) = 27. Kontrol: p′(x) = 8x³ − 9x² + 2x − 5 ⇒ 64 − 36 + 4 − 5 = 27. {{neden: Bölüm katsayılarına ikinci Horner geçişini uygula ¦ Son c elemanını türev değeri olarak al ¦ Doğrulama için polinomun analitik türevini al ¦ Türevde x değerini yerine koyarak doğrula}}

## 3. Newton-Raphson ile polinom kökü (Birge-Vieta)

Horner ile p ve p′ birlikte, ucuz biçimde hesaplanabildiği için Newton yöntemi polinomlara çok uygundur:

**xᵢ₊₁ = xᵢ − p(xᵢ)/p′(xᵢ)**, p ve p′ iki Horner geçişiyle.

**Örnek.** p(x) = x³ − 2x − 5, x₀ = 2. {{neden: -}}

| i | xᵢ | b (Horner) | p(xᵢ) | c | p′(xᵢ) | xᵢ₊₁ |
|---|---|---|---|---|---|---|
| 0 | 2 | 1, 2, 2 | −1 | 1, 4 | 10 | 2,1 |
| 1 | 2,1 | 1, 2,1; 2,41 | 0,061 | 1; 4,2 | 11,23 | 2,094568 |
| 2 | 2,094568 | | 0,000186 | | 11,161647 | 2,094551 |

Kök 2,094551'dir (Newton'un bu denklem üzerinde kök bulmak için kullandığı tarihî örnek).

## 4. Polinom indirgeme (deflation)

Bir kök r bulunduğunda p(x) = (x − r)q(x) olduğundan kalan kökler **q(x)'in kökleridir**. q'nun derecesi bir düşüktür.
Bu işleme **indirgeme** denir ve katsayılar doğrudan Horner tablosundan okunur.

**Örnek.** p(x) = x³ − 6x² + 11x − 6, r = 1 bir köktür. Horner: b = [1, −5, 6, 0] ⇒ kalan 0 ve q(x) = x² − 5x + 6 = (x − 2)(x − 3).
Kökler 1, 2, 3. {{neden:  ¦ Bilinen kökle sentetik bölme yaparak katsayıları indirge ¦ İndirgenmiş ikinci derece polinomu çarpanlarına ayır}}

### İndirgemede yuvarlama hatası

Bulunan kök tam değil yaklaşık olduğu için q(x)'in katsayıları da küçük hatalar taşır ve bu hatalar sonraki köklere
taşınır. Öneriler:

1. Kökleri **mutlak değerce küçükten büyüğe** doğru bulup indirgemek genellikle daha kararlıdır (ileri indirgeme).
2. İndirgenmiş polinomdan bulunan her kökü, **orijinal polinom** üzerinde bir-iki Newton adımıyla **cilalamak (polishing)**.

## 5. Müller yöntemi

Sekant yöntemi iki noktadan bir doğru geçirip ekseni kestiği yeri bulur. **Müller yöntemi** üç noktadan bir **parabol**
geçirir ve parabolün köklerinden yakın olanını yeni tahmin olarak alır. Parabolün kökü karmaşık olabildiği için Müller
yöntemi gerçel başlangıçtan **karmaşık köklere** de ulaşabilir.

x₀, x₁, x₂ noktaları için:

h₀ = x₁ − x₀, h₁ = x₂ − x₁, δ₀ = [f(x₁) − f(x₀)]/h₀, δ₁ = [f(x₂) − f(x₁)]/h₁ {{neden: Üç noktadan adım aralıklarını ve bölünmüş farkları yaz}}

a = (δ₁ − δ₀)/(h₁ + h₀), b = a·h₁ + δ₁, c = f(x₂) {{neden: Üç noktadan geçen parabolün katsayılarını tanımla}}

**x₃ = x₂ − 2c / (b ± √(b² − 4ac))**; paydadaki işaret, paydanın mutlak değerini büyük yapacak biçimde (b ile aynı
işaret) seçilir.

**Örnek.** f(x) = x³ − 13x − 12 (kökler −3, −1, 4), x₀ = 4,5; x₁ = 5,5; x₂ = 5. {{neden: -}}

- f(4,5) = 20,625; f(5,5) = 82,875; f(5) = 48. {{neden: Fonksiyonu x₀ noktasında değerlendir ¦ Fonksiyonu x₁ noktasında değerlendir ¦ Fonksiyonu x₂ noktasında değerlendir}}
- h₀ = 1, h₁ = −0,5; δ₀ = 62,25; δ₁ = 69,75. {{neden: Ardışık başlangıç noktalarının farkından h₀ ve h₁ yaz ¦ İlk aralıktaki bölünmüş farkı değerlendir ¦ İkinci aralıktaki bölünmüş farkı değerlendir}}
- a = (69,75 − 62,25)/0,5 = 15; b = 15·(−0,5) + 69,75 = 62,25; c = 48. {{neden: Bölünmüş farklarla parabolün baş katsayısı a'yı belirle ¦ Parabol katsayısı b formülünde değerleri yerine koy ¦ Parabol katsayısı c olarak f(x₂) değerini al}}
- √(62,25² − 4·15·48) = √995,06 ≈ 31,545; payda 62,25 + 31,545 = 93,795. {{neden: Parabol kök formülü için diskriminant karekökünü al ¦ Paydayı büyütmek için b ile aynı işareti seç}}
- x₃ = 5 − 96/93,795 = **3,976487**. {{neden: Müller kök formülüyle yeni yaklaşım x₃ değerini yaz}}

Sonraki adımlar 4,001050 ve 4,000001 verir. Müller yönteminin yakınsama mertebesi yaklaşık **1,84**'tür.

## 6. Bairstow yöntemi (genel bakış)

Bairstow yöntemi, gerçel katsayılı polinomlardan **ikinci dereceden çarpanlar** x² − rx − s ayırır. Her ikinci derece
çarpan, karmaşık eşlenik kök çiftini gerçel aritmetikle verir. p(x), x² − rx − s'ye bölünür ve kalanın iki katsayısını
(b₁, b₀) sıfır yapan r ve s, iki değişkenli Newton yöntemiyle bulunur. Kısmi türevler de sentetik bölmeye benzer bir
tabloyla hesaplanır. Çarpan bulunduktan sonra polinom indirgenir ve işlem tekrarlanır. Ayrıntılı hesap sınavlarda
genellikle istenmez; fikri ve avantajı (karmaşık kökler için karmaşık aritmetik gerekmemesi) bilinmelidir.

Pratikte birçok yazılım polinom köklerini, katsayılardan oluşturulan **eşlik (companion) matrisinin özdeğerleri** olarak
hesaplar.

## 7. Doğrusal olmayan denklem sistemleri

İki bilinmeyenli örnek:

u(x, y) = x² + xy − 10 = 0
v(x, y) = y + 3xy² − 57 = 0 {{neden: -}}

Çözüm x = 2, y = 3'tür. Grafik olarak iki eğrinin kesişim noktası aranır. Tek denklemdeki yöntemler doğrudan
genellenebilir.

### Çok değişkenli Newton-Raphson

u ve v'yi (xᵢ, yᵢ) etrafında birinci mertebe Taylor serisine açıp sıfıra eşitleriz:

u(xᵢ₊₁, yᵢ₊₁) ≈ uᵢ + (∂u/∂x)Δx + (∂u/∂y)Δy = 0
v(xᵢ₊₁, yᵢ₊₁) ≈ vᵢ + (∂v/∂x)Δx + (∂v/∂y)Δy = 0 {{neden: İlk denklemi birinci derece Taylor serisiyle doğrusallaştır ¦ İkinci denklemi birinci derece Taylor serisiyle doğrusallaştır}}

Matris biçiminde: **J·Δ = −F**, burada **Jacobi matrisi**

J = [[∂u/∂x, ∂u/∂y], [∂v/∂x, ∂v/∂y]] {{neden: Kısmi türevlerden Jakobiyen matrisi J'yi oluştur}}

ve F = [u, v]ᵀ'dir. Her adımda bu **doğrusal** sistem çözülür ve xᵢ₊₁ = xᵢ + Δx, yᵢ₊₁ = yᵢ + Δy alınır. İki bilinmeyen
için Cramer kuralıyla açık formül:

**Δx = (−u·∂v/∂y + v·∂u/∂y)/det J**, **Δy = (−v·∂u/∂x + u·∂v/∂x)/det J** {{neden: Doğrusal sistemi Cramer kuralıyla çözüp Δx ve Δy'yi yaz}}

det J = (∂u/∂x)(∂v/∂y) − (∂u/∂y)(∂v/∂x). {{neden: Jakobiyen matrisinin determinantını yaz}}

### Çözümlü örnek

Başlangıç (x₀, y₀) = (1,5; 3,5). Kısmi türevler: ∂u/∂x = 2x + y, ∂u/∂y = x, ∂v/∂x = 3y², ∂v/∂y = 1 + 6xy.

**1. iterasyon:**

- u = 2,25 + 5,25 − 10 = −2,5; v = 3,5 + 3·1,5·12,25 − 57 = 1,625. {{neden: Başlangıç noktasını u denkleminde yerine koy ¦ Başlangıç noktasını v denkleminde yerine koy}}
- J = [[6,5; 1,5], [36,75; 32,5]]; det J = 6,5·32,5 − 1,5·36,75 = 211,25 − 55,125 = 156,125. {{neden: Kısmi türevleri başlangıç noktasında değerlendirip J'yi oluştur ¦ Jakobiyen matrisinin determinantını al}}
- Δx = (2,5·32,5 + 1,625·1,5)/156,125 = (81,25 + 2,4375)/156,125 = 0,536029. {{neden: Cramer formülünde değerleri yerine koyup Δx adımını belirle}}
- Δy = (−1,625·6,5 − 2,5·36,75)/156,125 = (−10,5625 − 91,875)/156,125 = −0,656125. {{neden: Cramer formülünde değerleri yerine koyup Δy adımını belirle}}
- (x₁, y₁) = (**2,036029; 2,843875**).

| i | x | y | \|u\| | \|v\| |
|---|---|---|---|---|
| 0 | 1,5 | 3,5 | 2,5 | 1,625 |
| 1 | 2,036029 | 2,843875 | 0,0644 | 4,756 |
| 2 | 1,998701 | 3,002289 | 0,00452 | 0,0496 |
| 3 | 2,000000 | 2,999999 | 1,3×10⁻⁶ | 2,2×10⁻⁵ |

Karesel yakınsama çok değişkenli durumda da korunur. Ancak her adımda n×n Jacobi matrisinin hesaplanması ve bir doğrusal
sistemin çözülmesi gerekir; n büyükse bu maliyetlidir. Türevler zor ise Jacobi matrisi sonlu farklarla yaklaşık alınabilir
(çok değişkenli sekant ya da Broyden yöntemleri).

### Çok değişkenli sabit nokta iterasyonu

Denklemler x = g₁(x, y), y = g₂(x, y) biçiminde yazılıp sırayla güncellenir. Yakınsama koşulu, kök çevresinde

|∂g₁/∂x| + |∂g₁/∂y| < 1 ve |∂g₂/∂x| + |∂g₂/∂y| < 1

biçimindedir ve sağlanması tek denklemdekinden daha zordur. Yukarıdaki örnekte x = (10 − x²)/y, y = 57 − 3xy² dönüşümü
(1,5; 3,5)'ten 2,214 ve −24,375 vererek hemen ıraksar. Buna karşılık x = √(10 − xy), y = √((57 − y)/(3x)) dönüşümü
(her adımda yeni x kullanılarak) 2,1794; 2,8605 → 1,9405; 3,0496 → 2,0205; 2,9834 dizisiyle yavaşça (2, 3)'e yaklaşır.
Sabit nokta yönteminin başarısı büyük ölçüde dönüşümün seçimine bağlıdır.

### İkinci çözümlü örnek: çember ve hiperbol

x² + y² = 4 ve xy = 1 eğrilerinin birinci bölgedeki kesişimini bulalım. u = x² + y² − 4, v = xy − 1;
J = [[2x, 2y], [y, x]]. Grafikten (2; 0,5) iyi bir başlangıçtır. {{neden:  ¦ Denklemleri sıfıra eşitlenecek biçimde u ve v olarak yaz ¦ u ve v'nin kısmi türevlerinden Jakobiyen matrisini kur}}

- **1. iterasyon**: u = 0,25, v = 0; J = [[4, 1], [0,5; 2]], det J = 7,5. Δx = (−0,25·2 + 0·1)/7,5 = −0,066667;
  Δy = (−0·4 + 0,25·0,5)/7,5 = 0,016667 ⇒ (1,933333; 0,516667). {{neden: Başlangıç noktasında u, v, J ve det J değerlerini al ¦ Cramer formülüyle ilk iterasyonun Δx düzeltmesini belirle ¦ Cramer formülüyle ilk iterasyonun Δy düzeltmesini belirle ¦ Başlangıç noktasına Δx ve Δy ekleyip tahmini güncelle}}
- **2. iterasyon**: u = 0,004722, v = −0,001111; det J = 6,941667 ⇒ (1,931853; 0,517637). {{neden: Güncel noktada u ve v değerlerini değerlendir ¦ Güncel noktadaki Jakobiyen determinantını değerlendir ¦ Yeni düzeltmeleri ekleyerek ikinci iterasyon tahminini elde et}}
- **3. iterasyon**: (1,931852; 0,517638).

Analitik kontrol: x = 1/y konulursa y⁴ − 4y² + 1 = 0 ⇒ y² = 2 − √3 ⇒ y = 0,517638, x = 1,931852. İki iterasyonda 6
anlamlı basamak elde edilmiştir. {{neden: İkinci denklemden x'i çekip ilk denklemde yerine koy ¦ İkinci derece kök formülüyle y² değerini çek ¦ Karekökten y'yi, ardından hiperbol denkleminden x'i belirle}}

### Başlangıç tahmini

Çok değişkenli problemlerde iyi başlangıç tahmini bulmak tek değişkenden çok daha zordur. Grafik (iki değişkende eğrilerin
çizimi), fiziksel sezgi ya da basitleştirilmiş bir modelin çözümü kullanılır.

## Özet

- n. dereceden polinomun n kökü vardır; gerçel katsayılarda karmaşık kökler eşlenik çiftlerdir.
- **Horner**: bₖ = aₖ + x·bₖ₋₁; n çarpma ile p(x). Ara katsayılar (x − t)'ye bölümün katsayılarıdır; ikinci bir Horner
  geçişi p′(t)'yi verir.
- Newton + Horner (Birge-Vieta) polinom kökleri için verimlidir.
- **İndirgeme**: bulunan kök r için p = (x − r)q; kökleri küçükten büyüğe bulmak ve orijinal polinomla cilalamak hatayı
  azaltır.
- **Müller**: üç noktadan parabol, mertebe ≈ 1,84, karmaşık köklere ulaşabilir. **Bairstow**: ikinci derece çarpanlar,
  gerçel aritmetikle karmaşık kökler.
- **Sistemler için Newton**: J·Δ = −F; her adımda Jacobi matrisi ve bir doğrusal sistem; karesel yakınsama.
- Çok değişkenli sabit nokta iterasyonu dönüşüme çok duyarlıdır.

## Sınavda nasıl çıkar?

- Horner ile polinom ve türev değeri hesaplama; sentetik bölme ile indirgeme.
- Horner destekli Newton ile 2-3 iterasyon.
- Müller yönteminin bir adımı.
- İki bilinmeyenli doğrusal olmayan sistemde Jacobi matrisini yazma ve bir-iki Newton adımı.
