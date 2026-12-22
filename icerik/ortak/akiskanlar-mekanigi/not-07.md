# Akışkan Kinematiği

Şimdiye kadar durgun ya da katı gibi hareket eden akışkanlarla ilgilendik. Bu haftadan itibaren akışkanların gerçekten aktığı,
yani parçacıkların birbirine göre hareket ettiği durumlara geçiyoruz. **Kinematik**, hareketin nedenlerine (kuvvetlere) girmeden
hareketin kendisini tanımlar: akışkan parçacıkları nerede, ne hızla ve hangi ivmeyle hareket ediyor; akış alanını görselleştirmek
için hangi çizgileri kullanabiliriz; bir akışkan elemanı ilerlerken nasıl döner ve şekil değiştirir. Haftanın sonunda, sabit kütleli
sistem için yazılmış korunum yasalarını kontrol hacmine taşımamızı sağlayan **Reynolds taşınım teoremini** göreceğiz. Bu teorem,
izleyen haftalardaki kütle, momentum ve enerji denklemlerinin ortak kaynağıdır.

## 1. Lagrange ve Euler tanımlamaları

Bir akışı tanımlamanın iki yolu vardır.

### 1.1 Lagrange tanımlaması

Her akışkan parçacığı ayrı ayrı izlenir; parçacığın konumu, hızı ve ivmesi zamanın fonksiyonu olarak yazılır:
x⃗_A(t), V⃗_A = dx⃗_A/dt, a⃗_A = dV⃗_A/dt. Bu yaklaşım katı mekaniğindeki parçacık dinamiğine benzer. Bilardo toplarını izlemek kolaydır,
fakat akan bir sıvıda sayısız parçacık vardır ve her birini izlemek pratikte çok zordur. Lagrange yaklaşımı yine de parçacık
izleme deneylerinde (PTV), okyanus şamandıralarında ve bazı sayısal yöntemlerde kullanılır.

### 1.2 Euler tanımlaması

Uzayda sabit bir bölge (akış alanı ya da kontrol hacmi) seçilir ve bu bölgenin her noktasında özellikler konum ve zamanın
fonksiyonu olarak tanımlanır. Bunlara **alan değişkenleri** denir:

- Basınç alanı: P = P(x, y, z, t)
- Hız alanı: V⃗ = u(x, y, z, t) i⃗ + v(x, y, z, t) j⃗ + w(x, y, z, t) k⃗ {{neden: -}}
- İvme alanı: a⃗ = a⃗(x, y, z, t)

Euler yaklaşımında belirli bir parçacığın ne olduğuyla değil, belirli bir noktadan o anda geçen parçacığın özellikleriyle ilgileniriz.
Akışkanlar mekaniğinin büyük kısmı Euler yaklaşımıyla yürütülür; rüzgâr tünelinde sabit bir noktaya yerleştirilmiş bir hız sondası
Euler ölçümü yapar.

## 2. İvme alanı ve malzeme türevi

Newton'un ikinci yasası parçacıklara uygulanır; bu nedenle Euler tanımlamasında bir parçacığın ivmesini hız alanından elde etmemiz gerekir.
Bir parçacık dt sürede dx = u dt, dy = v dt, dz = w dt kadar yer değiştirir. Hızdaki değişim zincir kuralıyla:

dV⃗ = (∂V⃗/∂t)dt + (∂V⃗/∂x)dx + (∂V⃗/∂y)dy + (∂V⃗/∂z)dz {{neden: Çok değişkenli hız vektörünün tam diferansiyelini yaz}}

dt'ye bölünürse parçacığın ivmesi:

**a⃗ = ∂V⃗/∂t + u ∂V⃗/∂x + v ∂V⃗/∂y + w ∂V⃗/∂z = ∂V⃗/∂t + (V⃗·∇)V⃗** {{neden: Tam diferansiyeli dt ile bölüp hız bileşenlerini yerine yaz}}

- **∂V⃗/∂t: yerel (lokal) ivme.** Sabit bir noktada hızın zamanla değişimi. Daimi akışta sıfırdır.
- **(V⃗·∇)V⃗: taşınım (konvektif) ivme.** Parçacığın hızın farklı olduğu bir bölgeye taşınmasından doğar. Daimi akışta bile sıfırdan farklı olabilir.

Bileşen olarak x yönünde: a_x = ∂u/∂t + u ∂u/∂x + v ∂u/∂y + w ∂u/∂z. y ve z için benzer biçimde.

Bu türev işlemine genel olarak **malzeme türevi** (madde türevi, toplam türev) denir ve D/Dt ile gösterilir:

**D( )/Dt = ∂( )/∂t + (V⃗·∇)( )** {{neden: Malzeme türevi operatörünü yerel ve taşınım terimleriyle tanımla}}

Malzeme türevi herhangi bir alan değişkenine uygulanabilir. Örneğin DP/Dt, bir parçacığın akış boyunca hissettiği basınç değişim hızıdır.

> 💡 Daimi bir akışta bile parçacıklar ivmelenebilir. Bir bahçe hortumunun daralan ucunda su hızlanır; hortum sabit debiyle çalışsa da
> (daimi akış) parçacıklar lüleden geçerken taşınım ivmesi kazanır.

### Örnek 1: Daralan lüle

Bir lülenin ekseni boyunca hız u = V₀(1 + x/L) ile artıyor (V₀ = 2 m/s, L = 1 m); akış daimi. Taşınım ivmesi
a_x = u du/dx = V₀(1 + x/L)·(V₀/L). x = 0,5 m'de u = 3 m/s ve du/dx = 2 s⁻¹ ⇒ a_x = **6 m/s²**. Akış daimi olduğu hâlde parçacık ivmelenir. {{neden: Daimi akışta yerel ivmeyi sıfırlayıp hızın x türevini al ¦ Verilen x konumunu hız ve hız gradyanı ifadelerinde yerine koy ¦ Bulunan hız ve hız gradyanı değerlerini çarp}}

### Örnek 2: Daimi olmayan bir boyutlu akış

Hız alanı u = 2t + x (m/s; t s, x m cinsinden) olsun. a_x = ∂u/∂t + u ∂u/∂x = 2 + (2t + x)·1. t = 1 s, x = 1 m'de
a_x = 2 + 3 = **5 m/s²**; bunun 2 m/s²'si yerel, 3 m/s²'si taşınım ivmesidir. {{neden:  ¦ Hızın t ve x kısmi türevlerini alıp ivme bağıntısında yerine yaz}}

### Örnek 3: İki boyutlu durma noktası akışı

Daimi, iki boyutlu hız alanı V⃗ = (1 + 2x) i⃗ − 2y j⃗ (m/s) olsun.
- **Durma noktası** (V = 0): 1 + 2x = 0 ve −2y = 0 ⇒ (x, y) = (−0,5; 0). {{neden: Hızın her iki bileşenini ayrı ayrı sıfıra eşitle ¦ İki denklemden durma noktasının koordinatlarını çöz}}
- İvme bileşenleri: a_x = u ∂u/∂x + v ∂u/∂y = (1 + 2x)·2 + (−2y)·0 = 2 + 4x; a_y = u ∂v/∂x + v ∂v/∂y = 0 + (−2y)(−2) = 4y. {{neden: u bileşeninin kısmi türevlerini alıp a_x bağıntısında yerine koy ¦ v bileşeninin kısmi türevlerini alıp a_y bağıntısında yerine koy}}
- (1, 1) noktasında: a_x = **6 m/s²**, a_y = **4 m/s²**, büyüklük √(36 + 16) ≈ **7,21 m/s²**.

## 3. Akış görselleştirme çizgileri

### 3.1 Akım çizgisi

**Akım çizgisi**, belirli bir anda her noktasında yerel hız vektörüne teğet olan eğridir. Tanım gereği akım çizgisini akışkan kesemez;
iki akım çizgisi arasından akışkan geçemez. Akım çizgisinin denklemi, eğri üzerindeki küçük yay elemanının hız vektörüne paralel olması koşulundan:

**dx/u = dy/v = dz/w** {{neden: Akım çizgisi teğet koşulundan diferansiyel bağıntıyı yaz}}

İki boyutta: **dy/dx = v/u**.

**Örnek 3'ün akım çizgileri:** dy/dx = −2y/(1 + 2x) ⇒ dy/y = −2dx/(1 + 2x) ⇒ ln y = −ln(1 + 2x) + sabit ⇒ **y(1 + 2x) = C**.
Bunlar durma noktası (−0,5; 0) etrafında hiperbollerdir. {{neden: Akım çizgisi denkleminde hız bileşenlerini yerine koy ¦ Değişkenleri x ve y taraflarına ayır ¦ İki tarafın integralini al ¦ Logaritmaları tek terimde birleştirip üstel biçime geç}}

Birbirine yakın akım çizgilerinin oluşturduğu tüp biçimli yüzeye **akım tüpü** denir. Akım tüpünün yan yüzeylerinden akış geçmez;
daralan bir akım tüpünde (sıkıştırılamaz akışta) hız artar.

### 3.2 Yörünge çizgisi

**Yörünge çizgisi (yol çizgisi)**, tek bir akışkan parçacığının belirli bir zaman aralığında izlediği gerçek yoldur. Lagrange kavramıdır.
dx/dt = u, dy/dt = v, dz/dt = w diferansiyel denklemleri başlangıç koşuluyla çözülerek bulunur.

**Örnek:** Örnek 3'teki alanda t = 0'da (0, 1) noktasından çıkan parçacık: dx/dt = 1 + 2x ⇒ x = (x₀ + 0,5)e^(2t) − 0,5;
dy/dt = −2y ⇒ y = y₀e^(−2t). t = 0,5 s'de x = 0,5e − 0,5 ≈ **0,859 m**, y = e⁻¹ ≈ **0,368 m**. Bu noktanın y(1 + 2x) = 1
akım çizgisi üzerinde olduğu doğrulanabilir; çünkü akış daimidir. {{neden: Yörünge için x konumunun zamana göre türevini u bileşenine eşitle ¦ Değişkenleri ayırıp integral alarak başlangıç koşulunu uygula ¦ Yörünge için y konumunun zamana göre türevini v bileşenine eşitle ¦ Değişkenleri ayırıp integral alarak başlangıç koşulunu uygula ¦ Başlangıç koordinatları ve verilen zamanı çözümlerde yerine koy}}

### 3.3 İz çizgisi

**İz çizgisi (çıkış çizgisi)**, akış içindeki belirli bir noktadan art arda geçmiş tüm parçacıkların birleştirilmesiyle oluşan çizgidir.
Rüzgâr tünelinde sabit bir noktadan sürekli duman ya da boyar madde verildiğinde gözlenen çizgiler iz çizgileridir. Bir bacadan çıkan
duman da bir iz çizgisidir.

### 3.4 Zaman çizgisi

**Zaman çizgisi**, belirli bir anda yan yana işaretlenmiş bitişik parçacıklardan oluşan çizginin daha sonraki konumudur. Örneğin bir
kanalda akışa dik bir çizgi boyunca hidrojen kabarcıkları oluşturulursa, çizginin zamanla aldığı şekil hız profilini gösterir.

> ⚠️ **Daimi akışta akım çizgisi, yörünge çizgisi ve iz çizgisi çakışır.** Daimi olmayan akışta genellikle farklıdır. Bu ayrım sınavlarda
> sıkça doğru/yanlış sorusu olarak çıkar.

### 3.5 Diğer gösterimler

- **Profil grafikleri:** Bir doğru boyunca hız bileşeninin değişimi (örneğin boru kesitinde hız profili).
- **Vektör grafikleri:** Seçilmiş noktalarda hız vektörlerinin okları.
- **Eş değer (kontur) grafikleri:** Basınç, sıcaklık ya da hız büyüklüğünün eşit olduğu eğriler; sayısal akışkanlar dinamiği (HAD) çıktılarında yaygındır.

## 4. Akışkan elemanının hareketi ve şekil değiştirmesi

Katı mekaniğinde bir eleman öteleme ve dönme yapar, gerilme altında şekil değiştirir. Akışkan elemanı ise sürekli şekil değiştirdiğinden
**hızlar** cinsinden tanımlanan dört temel hareket türü vardır:

1. **Öteleme:** Hız vektörü V⃗ ile tanımlanır.
2. **Dönme:** Açısal hız vektörü ω⃗ ile tanımlanır.
3. **Doğrusal şekil değiştirme (uzama):** Bir doğrultudaki birim uzama hızı, ε_xx = ∂u/∂x, ε_yy = ∂v/∂y, ε_zz = ∂w/∂z.
4. **Açısal (kayma) şekil değiştirme:** Başlangıçta dik iki doğrunun arasındaki açının azalma hızının yarısı, ε_xy = ½(∂u/∂y + ∂v/∂x) vb.

### 4.1 Hacimsel şekil değiştirme hızı

Doğrusal şekil değiştirme hızlarının toplamı, elemanın birim hacminin değişim hızını verir:

**(1/V) DV/Dt = ε_xx + ε_yy + ε_zz = ∂u/∂x + ∂v/∂y + ∂w/∂z = ∇·V⃗** {{neden: Üç eksendeki doğrusal şekil değiştirme hızlarını toplayıp diverjansa eşitle}}

Sıkıştırılamaz akışta eleman şekil değiştirse de hacmi değişmez; bu nedenle **∇·V⃗ = 0** olmalıdır. Bu, 11. haftada göreceğimiz
sıkıştırılamaz süreklilik denkleminin ta kendisidir. Örnek 3'teki alan için ∂u/∂x + ∂v/∂y = 2 − 2 = 0; alan sıkıştırılamaz akışı temsil eder.

### 4.2 Dönme ve vortisite

Elemanın açısal hızı (z ekseni etrafında) iki dik kenarının açısal hızlarının ortalamasıdır: ω_z = ½(∂v/∂x − ∂u/∂y).
Üç boyutta açısal hız vektörü ω⃗ = ½ ∇ × V⃗'dir.

**Vortisite (çevrinti)**, açısal hızın iki katı olarak tanımlanır:

**ζ⃗ = ∇ × V⃗ = 2ω⃗** {{neden: Vortisiteyi hız alanının rotasyoneli olarak tanımla}}

Kartezyen bileşenler:
- ζ_x = ∂w/∂y − ∂v/∂z {{neden: Hız rotasyonelinin x bileşenini aç}}
- ζ_y = ∂u/∂z − ∂w/∂x {{neden: Hız rotasyonelinin y bileşenini aç}}
- ζ_z = ∂v/∂x − ∂u/∂y {{neden: Hız rotasyonelinin z bileşenini aç}}

İki boyutlu (x–y) akışta yalnızca ζ_z vardır. Silindirik koordinatlarda iki boyutlu akış için ζ_z = (1/r)∂(r u_θ)/∂r − (1/r)∂u_r/∂θ.

- ζ⃗ = 0 olan bölgelerde akış **dönümsüzdür (irrotasyonel)**.
- ζ⃗ ≠ 0 ise akış **dönümlüdür (rotasyonel)**.

Dönümsüz akışın anlamı, parçacığın kendi ekseni etrafında dönmemesidir; parçacık eğri bir yörüngede hareket ediyor olabilir.

### Örnek 4: Katı cisim dönmesi ve serbest girdap

- **Katı cisim dönmesi (zorlanmış girdap):** u_θ = Ωr (6. haftadaki dönen kap). ζ_z = (1/r)d(r·Ωr)/dr = (1/r)(2Ωr) = **2Ω**. Akış dönümlüdür; her parçacık kendi ekseni etrafında Ω hızıyla döner. {{neden:  ¦ Silindirik koordinatlarda vortisite bağıntısında u_θ yerine koyup türev al}}
- **Serbest (dönümsüz) girdap:** u_θ = K/r (lavabo girdabı, kasırganın dış bölgesi). ζ_z = (1/r)d(K)/dr = **0**. Parçacıklar çember üzerinde dolanır ama kendi eksenleri etrafında dönmez; bir lunapark dönme dolabının kabinlerine benzer. {{neden:  ¦ Sabitin türevi sıfır olduğundan vortisiteyi sıfır bul}}

### Örnek 5: Couette akışı

İki paralel levha arasında üst levha U hızıyla hareket ederken u = Uy/h, v = 0. ζ_z = ∂v/∂x − ∂u/∂y = **−U/h**. Akış düz çizgiler boyunca
olduğu hâlde dönümlüdür; çünkü kayma, elemanları döndürür. Kayma şekil değiştirme hızı ε_xy = U/(2h)'dir.

### Örnek 3'ün vortisitesi

V⃗ = (1 + 2x) i⃗ − 2y j⃗ için ζ_z = ∂v/∂x − ∂u/∂y = 0 − 0 = 0: akış dönümsüzdür. Doğrusal şekil değiştirme hızları ε_xx = 2 s⁻¹,
ε_yy = −2 s⁻¹ (eleman x yönünde uzar, y yönünde kısalır); kayma şekil değiştirme hızı ε_xy = 0. {{neden: Hız bileşenlerinin çapraz kısmi türevlerini alıp çıkar}}

## 5. Sistem ve kontrol hacmi: Reynolds taşınım teoremi

Korunum yasaları (kütlenin korunumu, Newton'un ikinci yasası, enerjinin korunumu) doğal olarak **sistem**, yani sabit bir kütle için
yazılır. Akışkanlar mekaniğinde ise sabit bir **kontrol hacmi** (KH) üzerinden düşünmek çok daha pratiktir. **Reynolds taşınım
teoremi (RTT)** bu iki yaklaşım arasındaki bağlantıyı kurar.

B, kapsamlı (yaygın) bir özellik (kütle m, momentum mV⃗, enerji E), b = B/m ise karşılık gelen yeğin özellik (1, V⃗, e) olsun.
Sabit bir kontrol hacmi için:

**dB_sis/dt = d/dt ∫_KH ρb dV + ∫_KY ρb (V⃗·n⃗) dA** {{neden: Sistemdeki değişimi kontrol hacmi içi değişim ve net akı toplamıyla yaz}}

- Sol taraf: sistemin B özelliğinin değişim hızı.
- Sağdaki ilk terim: kontrol hacmi içindeki B miktarının zamanla değişimi.
- İkinci terim: B'nin kontrol yüzeyinden (KY) net akısı; n⃗ dışa doğru birim normaldir, V⃗·n⃗ > 0 çıkış, < 0 giriştir.

Sözle: **Sistemdeki değişim = KH içindeki birikim + KY'den net çıkış.**

Kontrol hacminin iyi tanımlanmış giriş ve çıkışları varsa ve özellikler bu kesitlerde yaklaşık üniformsa:

dB_sis/dt = d/dt ∫_KH ρb dV + Σ_çıkış ṁb − Σ_giriş ṁb {{neden: Yüzey integralini ayrık çıkış ve giriş akıları farkına dönüştür}}

Daimi akışta ilk terim sıfırdır: sistemin değişimi, çıkan ve giren akıların farkına eşittir.

Hareketli ya da şekil değiştiren kontrol hacimlerinde V⃗ yerine akışkanın kontrol yüzeyine göreli hızı V⃗_r = V⃗ − V⃗_KY kullanılır.

### RTT'nin uygulanması

- B = m, b = 1 alınıp dm_sis/dt = 0 yazılırsa **kütlenin korunumu** elde edilir (8. hafta).
- B = mV⃗, b = V⃗ alınıp dB_sis/dt = ΣF⃗ yazılırsa **doğrusal momentum denklemi** elde edilir (10. hafta).
- B = E, b = e alınıp dE_sis/dt = Q̇ − Ẇ yazılırsa **enerji denklemi** elde edilir (9. hafta).

RTT, Lagrange (sistem) bakışı ile Euler (kontrol hacmi) bakışı arasındaki köprüdür; diferansiyel düzeyde aynı rolü malzeme türevi üstlenir.

## 6. Ek çözümlü örnek: ivme, sıkıştırılamazlık ve vortisite

İki boyutlu daimi hız alanı V⃗ = (x², −2xy) m/s olarak verilsin (x, y metre).

**Sıkıştırılamazlık:** ∂u/∂x + ∂v/∂y = 2x − 2x = 0. Hacimsel şekil değiştirme hızı her yerde sıfırdır; akış sıkıştırılamazdır. {{neden: Hız bileşenlerinin kısmi türevlerini toplayarak sıkıştırılamazlığı denetle}}

**İvme (1, 1) noktasında:** Akış daimi olduğundan yerel ivme sıfırdır; yalnızca taşınım ivmesi vardır.

a_x = u ∂u/∂x + v ∂u/∂y = x²·2x + (−2xy)·0 = 2x³ = **2 m/s²** {{neden: Daimi akış ivme bağıntısında kısmi türevleri ve noktayı yerine koy}}

a_y = u ∂v/∂x + v ∂v/∂y = x²(−2y) + (−2xy)(−2x) = 2x²y = **2 m/s²** {{neden: Daimi akış ivme bağıntısında kısmi türevleri ve noktayı yerine koy}}

Daimi bir akışta da akışkan parçacıkları ivmelenebilir; çünkü parçacık hızın farklı olduğu bölgelere taşınır.

**Vortisite:** ω_z = ∂v/∂x − ∂u/∂y = −2y − 0 = −2y. (1, 1) noktasında ω_z = **−2 s⁻¹**; akış dönümlüdür ve bu noktadaki parçacıklar saat yönünde döner. {{neden: Hız bileşenlerinin çapraz kısmi türevlerini alıp çıkar}}

## Özet

- Lagrange tanımlaması parçacıkları izler; Euler tanımlaması sabit noktalardaki alan değişkenlerini kullanır.
- Parçacık ivmesi a⃗ = ∂V⃗/∂t + (V⃗·∇)V⃗: yerel + taşınım ivmesi. Daimi akışta da taşınım ivmesi olabilir.
- Akım çizgisi: dx/u = dy/v = dz/w. Daimi akışta akım, yörünge ve iz çizgileri çakışır.
- Hacimsel şekil değiştirme hızı ∇·V⃗; sıkıştırılamaz akışta sıfırdır.
- Vortisite ζ⃗ = ∇ × V⃗ = 2ω⃗; ζ⃗ = 0 dönümsüz akış. Katı cisim dönmesi dönümlü (ζ = 2Ω), serbest girdap dönümsüzdür. {{neden: -}}
- RTT: dB_sis/dt = d/dt∫_KH ρb dV + ∫_KY ρb(V⃗·n⃗)dA.

## Sınavda nasıl çıkar?

- Verilen bir hız alanında durma noktası, ivme bileşenleri ve büyüklüğü.
- Akım çizgisi denkleminin integralle bulunması; yörünge çizgisi hesabı.
- Vortisite hesabı ve akışın dönümlü/dönümsüz olduğuna karar verme; sıkıştırılamazlık denetimi.
- Akım, yörünge, iz ve zaman çizgilerinin tanımları ve daimi akıştaki ilişkisi.
- RTT'nin terimlerinin açıklanması.
