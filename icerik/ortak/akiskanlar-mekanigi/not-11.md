# Akışkan Akışının Diferansiyel Analizi

Önceki haftalarda kontrol hacmi yaklaşımıyla çalıştık: bir boru dirseğine gelen toplam kuvveti ya da bir pompanın toplam gücünü
bulduk, ancak kontrol hacminin içinde neler olduğunu (hız ve basıncın noktadan noktaya nasıl değiştiğini) bilmedik. **Diferansiyel
analiz** ise korunum yasalarını sonsuz küçük bir akışkan elemanına uygular ve akış alanının her noktasında geçerli olan kısmi
diferansiyel denklemleri verir. Bu hafta süreklilik denklemini, akım fonksiyonunu, Cauchy ve **Navier–Stokes** denklemlerini
türetiyor; ardından bu denklemlerin tam çözülebildiği klasik akışları (Couette, paralel levhalar arası basınç sürücülü akış ve
Hagen–Poiseuille boru akışı) inceliyoruz. Bu çözümler, 13. haftadaki boru akışı hesaplarının da temelidir.

## 1. Diferansiyel süreklilik denklemi

### 1.1 Türetme

Kenarları dx, dy, dz olan sabit bir kontrol hacmi düşünelim. x yönünde sol yüzden giren kütlesel debi ρu dy dz, sağ yüzden çıkan
[ρu + ∂(ρu)/∂x dx] dy dz'dir. Net çıkış ∂(ρu)/∂x dx dy dz olur; y ve z yönleri için benzer terimler yazılır. Kontrol hacmindeki
kütlenin değişimi (∂ρ/∂t) dx dy dz'dir. Kütle korunumu:

**∂ρ/∂t + ∂(ρu)/∂x + ∂(ρv)/∂y + ∂(ρw)/∂z = 0**  ya da  **∂ρ/∂t + ∇·(ρV⃗) = 0**

Aynı sonuç, integral kütle denklemine diverjans (Gauss) teoremi uygulanarak da elde edilir.

### 1.2 Özel durumlar

- **Daimi, sıkıştırılabilir akış:** ∇·(ρV⃗) = 0. {{neden: Daimi akışta yoğunluğun zaman türevini süreklilik denkleminden düşür}}
- **Sıkıştırılamaz akış** (ρ sabit, daimi ya da değil): **∇·V⃗ = ∂u/∂x + ∂v/∂y + ∂w/∂z = 0**.

Sıkıştırılamaz akışta süreklilik denklemi zamana bağlı terim içermez; akış daimi olmasa bile her an sağlanmalıdır.

### 1.3 Silindirik koordinatlar

(r, θ, z) koordinatlarında hız bileşenleri u_r, u_θ, u_z ise sıkıştırılamaz süreklilik:

**(1/r)∂(r u_r)/∂r + (1/r)∂u_θ/∂θ + ∂u_z/∂z = 0** {{neden: Sıkıştırılamaz süreklilik denklemini silindirik koordinatlarda aç}}

### 1.4 Örnekler

**Örnek 1:** u = 3x², w = 0 olan iki boyutlu sıkıştırılamaz bir akışta v ne olabilir? ∂v/∂y = −∂u/∂x = −6x ⇒ v = −6xy + f(x).
f(x) herhangi bir fonksiyon olabilir; ek bir koşul (örneğin y = 0'da v = 0) verilirse f = 0 bulunur. {{neden: İki boyutlu süreklilik denkleminden y yönündeki hız türevini çek ¦ y değişkenine göre integral al ve x'e bağlı integrasyon fonksiyonu ekle}}

**Örnek 2:** V⃗ = (2x, −2y, 0) alanı için ∇·V⃗ = 2 − 2 = 0: sıkıştırılamaz akış olabilir. V⃗ = (2x, 2y, 0) alanı için ∇·V⃗ = 4 ≠ 0:
sıkıştırılamaz bir akışı temsil edemez (yoğunluk değişmeli ya da kaynak bulunmalıdır).

## 2. Akım fonksiyonu

İki boyutlu, sıkıştırılamaz akışta süreklilik denklemi ∂u/∂x + ∂v/∂y = 0'dır. Bir ψ(x, y) fonksiyonu

**u = ∂ψ/∂y,  v = −∂ψ/∂x** {{neden: İki boyutlu sıkıştırılamaz akışta hız bileşenlerini akım fonksiyonuyla tanımla}}

olarak tanımlanırsa süreklilik kendiliğinden sağlanır: ∂²ψ/∂x∂y − ∂²ψ/∂y∂x = 0. ψ'ye **akım fonksiyonu** denir.

Özellikleri:
- **ψ = sabit eğrileri akım çizgileridir.** Bir akım çizgisi boyunca dψ = (∂ψ/∂x)dx + (∂ψ/∂y)dy = −v dx + u dy = 0, bu da dy/dx = v/u akım çizgisi tanımıdır.
- **İki akım çizgisi arasındaki ψ farkı, aralarından geçen birim genişlik başına hacimsel debiye eşittir:** V̇/b = ψ₂ − ψ₁.
- Akım çizgileri birbirine yaklaştıkça (aynı Δψ, daha küçük aralık) hız artar.
- Silindirik koordinatlarda: u_r = (1/r)∂ψ/∂θ, u_θ = −∂ψ/∂r.

**Örnek 3:** ψ = 2xy (m²/s) için u = ∂ψ/∂y = 2x, v = −∂ψ/∂x = −2y. Bu, 7. haftada gördüğümüz durma noktası akışıdır; akım çizgileri
xy = sabit hiperbolleridir. ψ = 1 ve ψ = 4 akım çizgileri arasından birim genişlik başına 3 m²/s debi geçer.

## 3. Momentum denklemi: Cauchy denklemi

Sonsuz küçük bir elemana Newton'un ikinci yasası uygulanır. Elemana etkiyen kuvvetler:
- **Hacim kuvveti:** ρg⃗ dV.
- **Yüzey kuvvetleri:** Gerilme tensörü σ_ij ile ifade edilir. σ_xx, σ_yy, σ_zz normal gerilmeler; σ_xy, σ_xz, … kayma gerilmeleridir.

x yönündeki net yüzey kuvveti (∂σ_xx/∂x + ∂σ_yx/∂y + ∂σ_zx/∂z) dx dy dz'dir. Sonuç, **Cauchy hareket denklemi**:

**ρ DV⃗/Dt = ρg⃗ + ∇·σ_ij**

Bu denklem her sürekli ortam için geçerlidir; ancak gerilmeler hızlarla ilişkilendirilmeden çözülemez (bilinmeyen sayısı denklem sayısından fazladır).

## 4. Navier–Stokes denklemleri

### 4.1 Newton tipi akışkan için gerilme–şekil değiştirme ilişkisi

Gerilme tensörü basınç ve viskoz kısımlara ayrılır: σ_ij = −Pδ_ij + τ_ij. Sıkıştırılamaz Newton tipi akışkan için viskoz gerilmeler
şekil değiştirme hızlarıyla doğrusal orantılıdır: **τ_ij = 2μ ε_ij**. Örneğin τ_xx = 2μ ∂u/∂x, τ_xy = μ(∂u/∂y + ∂v/∂x).
Bu, 2. haftadaki τ = μ du/dy yasasının üç boyutlu genellemesidir. {{neden: Şekil değiştirme hızı tensörü tanımını Newton gerilme bağıntısında yerine koy ¦ }}

### 4.2 Denklemler

Bu ilişki Cauchy denklemine yerleştirilir ve süreklilik (∇·V⃗ = 0) kullanılırsa sabit viskoziteli, sıkıştırılamaz akış için
**Navier–Stokes denklemi** elde edilir:

**ρ DV⃗/Dt = −∇P + ρg⃗ + μ∇²V⃗**

Kartezyen koordinatlarda x bileşeni:

ρ(∂u/∂t + u∂u/∂x + v∂u/∂y + w∂u/∂z) = −∂P/∂x + ρg_x + μ(∂²u/∂x² + ∂²u/∂y² + ∂²u/∂z²) {{neden: Sıkıştırılamaz Newton akışkanı için x yönünde Navier-Stokes denklemini yaz}}

y ve z bileşenleri benzer biçimdedir. Terimlerin anlamı:
- Sol taraf: birim hacim başına kütle × ivme (yerel + taşınım).
- −∇P: basınç kuvveti.
- ρg⃗: yerçekimi.
- μ∇²V⃗: viskoz kuvvet (momentumun viskoz yayılımı).

Süreklilik denklemiyle birlikte dört bilinmeyen (u, v, w, P) için dört denklem vardır. Ancak denklemler doğrusal olmayan
(taşınım terimi) ikinci mertebeden kısmi diferansiyel denklemlerdir; genel analitik çözümleri yoktur. Çözümler ya basit geometrilerde
tam olarak ya da sayısal olarak (HAD) bulunur.

### 4.3 Özel durumlar

- μ = 0 (viskoz olmayan akış): **Euler denklemi** ρ DV⃗/Dt = −∇P + ρg⃗. Akım çizgisi boyunca integrali Bernoulli denklemini verir.
- V⃗ = 0: hidrostatik denklem ∇P = ρg⃗.
- Rijit cisim hareketi (viskoz terim sıfır): 6. haftadaki denklem.

### 4.4 Sınır koşulları

- **Kaymama koşulu:** Katı çeperde akışkan hızı çeperin hızına eşittir.
- **Geçirimsizlik:** Çepere dik hız bileşeni sıfırdır (geçirimsiz çeper).
- **Serbest yüzey:** Basınç atmosferik, kayma gerilmesi sıfır (hava etkisi ihmal edildiğinde).
- **Simetri:** Simetri ekseninde ya da düzleminde ∂u/∂n = 0.
- **Giriş/çıkış koşulları:** Bilinen hız profili ya da basınç.

## 5. Tam çözümler

Tam çözümler için tipik kabuller: daimi akış, sıkıştırılamaz akışkan, paralel akış (yalnızca bir hız bileşeni), tam gelişmiş akış
(hız akış yönünde değişmez). Çözüm adımları: (1) problemi ve geometriyi kurmak, (2) kabulleri ve sınır koşullarını yazmak,
(3) süreklilik ve Navier–Stokes'u sadeleştirmek, (4) integral almak, (5) sınır koşullarıyla sabitleri bulmak, (6) basınç alanını bulmak,
(7) sonuçları (debi, kayma gerilmesi) doğrulamak.

### 5.1 Couette akışı

Aralarında h mesafesi bulunan iki sonsuz paralel levhadan alttaki durgun, üstteki U hızıyla hareket ediyor; akış yönünde basınç
gradyeni yok. Kabuller: v = w = 0, u = u(y). Süreklilik ∂u/∂x = 0 otomatik sağlanır. x-momentum: 0 = μ d²u/dy² ⇒ u = C₁y + C₂.
Sınır koşulları u(0) = 0, u(h) = U ⇒ {{neden:  ¦ Navier-Stokes denkleminde daimi akış ve sıfır basınç gradyeni kabullerini uygula ¦ Diferansiyel denklemin y'ye göre iki kez integralini al ¦ Alt ve üst levhalarda kaymama sınır koşullarını yaz}}

**u(y) = U y / h** {{neden: Sınır koşullarını genel çözüme koyarak integrasyon sabitlerini belirle}}

Kayma gerilmesi her yerde aynıdır: **τ = μU/h**. Örneğin μ = 0,5 Pa·s, h = 2 mm, U = 1 m/s için τ = **250 Pa**. Bu, 2. haftada
kullandığımız ince film bağıntısının tam çözümle doğrulanmasıdır. {{neden: Hız profilinin y'ye göre türevini Newton viskozite yasasında yerine koy ¦ }}

### 5.2 Paralel levhalar arasında basınç sürücülü akış (düzlemsel Poiseuille)

İki durgun paralel levha arasında (aralık h, merkez y = 0) akış sabit bir basınç gradyeniyle (dP/dx < 0) sürdürülüyor.
x-momentum: 0 = −dP/dx + μ d²u/dy². İki kez integral ve u(±h/2) = 0 koşullarıyla:

**u(y) = (1/(2μ))(−dP/dx)(h²/4 − y²)** {{neden: Momentum denklemini iki kez integre edip levha sınır koşullarını uygula}}

- Maksimum hız (merkezde): u_max = (−dP/dx)h²/(8μ).
- Birim genişlik başına debi: **q = (−dP/dx)h³/(12μ)**; ortalama hız V = q/h = (2/3)u_max. {{neden: Hız profilini alt levhadan üst levhaya kadar integre et ¦ Birim genişlik debisini levha aralığına bölerek ortalama hızı bul}}
- Debi aralığın küpüyle orantılıdır: aralık iki katına çıkarsa debi sekiz katına çıkar. Bu, sızdırmazlık boşluklarının küçük tutulmasının nedenidir.

**Örnek 4:** μ = 0,1 Pa·s olan yağ, aralığı 5 mm olan iki levha arasında −dP/dx = 2000 Pa/m gradyenle akıyor.
u_max = 2000·(0,005)²/(8·0,1) = **0,0625 m/s**; q = 2000·0,005³/(12·0,1) ≈ **2,08×10⁻⁴ m²/s**; V ≈ 0,0417 m/s. {{neden: Düzlemsel Poiseuille maksimum hız bağıntısında verilenleri yerine koy ¦ Birim genişlik debisi bağıntısında verilen değerleri yerine koy ¦ Birim genişlik debisini levha aralığına böl}}

### 5.3 Hagen–Poiseuille akışı (dairesel boru)

Yarıçapı R olan uzun, düz, yatay bir boruda tam gelişmiş laminer akış. Kabuller: u_r = u_θ = 0, u_z = u(r). Silindirik koordinatlarda
z-momentum: 0 = −dP/dz + μ(1/r)d/dr(r du/dr). İntegral, merkezde hızın sonlu olması (du/dr = 0) ve u(R) = 0 koşullarıyla: {{neden:  ¦ Tam gelişmiş laminer boru akışı kabulleriyle Navier-Stokes denklemini sadeleştir}}

**u(r) = (1/(4μ))(−dP/dz)(R² − r²)** {{neden: Denklemi iki kez integre edip merkez ve çeper koşullarını uygula}}

- Maksimum hız: u_max = (−dP/dz)R²/(4μ).
- Ortalama hız: **V = u_max/2 = (−dP/dz)R²/(8μ)**. {{neden: Parabolik hız profilini boru kesit alanı üzerinden ortala}}
- Debi: **V̇ = πR⁴(−dP/dz)/(8μ) = πD⁴ΔP/(128μL)**. {{neden: Ortalama hızı kesit alanıyla çarp ve çap cinsinden yaz}}
- L uzunluğundaki basınç düşüşü: **ΔP = 32μLV/D²**.
- Çeper kayma gerilmesi: **τ_w = (−dP/dz)R/2 = 8μV/D**. {{neden: Hız profilinin çeperdeki türevini viskoziteyle çarp}}

Debinin yarıçapın dördüncü kuvvetiyle orantılı olması dikkat çekicidir: çap yarıya inerse aynı basınç farkında debi 16'da birine düşer.
Damarlarda biriken plakların kan akışını bu kadar güçlü etkilemesinin bir nedeni budur.

**Örnek 5:** Viskozitesi 0,2 Pa·s, yoğunluğu 880 kg/m³ olan yağ, çapı 2 cm olan 10 m uzunluğundaki yatay boruda 0,5 m/s ortalama
hızla akıyor. Re = 880·0,5·0,02/0,2 = 44 (laminer, çözüm geçerli). {{neden: Reynolds sayısı tanımından akış rejimini denetle}}
- ΔP = 32·0,2·10·0,5/0,02² = **80 kPa**. {{neden: Hagen-Poiseuille basınç düşüşü bağıntısında verilenleri yerine koy}}
- V̇ = π·0,01²·0,5 ≈ **1,57×10⁻⁴ m³/s**. {{neden: Boru kesit alanıyla ortalama hızı çarp}}
- τ_w = 8·0,2·0,5/0,02 = **40 Pa**. {{neden: Laminer boru çeper kayma gerilmesi bağıntısında verilenleri yerine koy}}
- Pompalama gücü Ẇ = V̇ΔP ≈ 1,57×10⁻⁴·80 000 ≈ **12,6 W**. {{neden: -}}

## 6. Sürtünme katsayısı ile bağlantı

Hagen–Poiseuille sonucu, 13. haftada kullanacağımız Darcy–Weisbach biçiminde yazılabilir: ΔP = f(L/D)(ρV²/2). Karşılaştırma yapılırsa:

**f = 64/Re** (laminer boru akışı)

Yani laminer akışta sürtünme katsayısı yalnızca Reynolds sayısına bağlıdır, çeper pürüzlülüğünden bağımsızdır.

## 7. Diferansiyel analizin sınırları

Tam çözümler yalnızca basit geometriler ve laminer akışlar için vardır. Türbülanslı akışlarda hız alanı rastgele dalgalanır ve
Navier–Stokes denklemleri ortalama alınarak (Reynolds ortalamalı denklemler) türbülans modelleriyle birlikte sayısal olarak çözülür.
Bu yaklaşım, günümüzde otomobil aerodinamiğinden pompa tasarımına kadar yaygın biçimde kullanılan **hesaplamalı akışkanlar dinamiğinin**
temelidir.

## 8. Ek çözümlü örnekler

### Örnek 6: Akım fonksiyonundan hız alanı

ψ = 3x²y − y³ (m²/s) akım fonksiyonu veriliyor.

u = ∂ψ/∂y = 3x² − 3y², v = −∂ψ/∂x = −6xy {{neden: Akım fonksiyonunun kısmi türevlerini alarak hız bileşenlerini bul}}

Süreklilik: ∂u/∂x + ∂v/∂y = 6x − 6x = 0; sağlanır (akım fonksiyonu tanımı gereği). Vortisite ω_z = ∂v/∂x − ∂u/∂y = −6y + 6y = 0; akış dönümsüzdür. {{neden: -}}

(1, 2) noktasında u = 3 − 12 = −9 m/s, v = −12 m/s, hız büyüklüğü **15 m/s**. (1, 1) ve (2, 1) noktalarından geçen akım çizgileri arasındaki birim genişlik başına debi:

q = ψ(2, 1) − ψ(1, 1) = (12 − 1) − (3 − 1) = **9 m²/s** {{neden: İki nokta arasındaki birim genişlik debisini akım fonksiyonu farkıyla bul}}

### Örnek 7: Couette akışında sürtünme gücü

Alanı 0,5 m² olan bir levha, 2 mm kalınlığında yağ filminin (μ = 0,3 Pa·s) üzerinde 2 m/s hızla çekiliyor. Basınç gradyanı yoktur; hız profili doğrusaldır.

τ = μU/h = 0,3·2/0,002 = **300 Pa**, F = τA = **150 N**, Ẇ = FU = **300 W** {{neden: Couette gerilmesini alanla çarpıp kuvveti, hızla çarpıp gücü bul}}

Bu güç tamamen yağda ısıya dönüşür; uzun süreli çalışmada yağın ısınması viskoziteyi düşürür.

### Örnek 8: Paralel levhalar arasında yağ akışı

Aralarında 4 mm boşluk bulunan iki sabit levha arasında yağ (μ = 0,2 Pa·s) −dP/dx = 5000 Pa/m basınç gradyanıyla akıyor.

u_max = (−dP/dx)h²/(8μ) = 5000·(0,004)²/1,6 = **0,05 m/s** {{neden: Düzlemsel Poiseuille maksimum hız formülünde verilenleri yerine koy}}

q = (−dP/dx)h³/(12μ) = 5000·(0,004)³/2,4 ≈ **1,33×10⁻⁴ m²/s** (birim genişlik başına) {{neden: Düzlemsel Poiseuille debi formülünde verilenleri yerine koy}}

V = q/h ≈ 0,0333 m/s = (2/3)u_max. Re = ρVh/μ çok küçük olduğundan (yağ yoğunluğu 900 kg/m³ alınırsa ≈ 0,6) akış kesinlikle laminerdir ve çözüm geçerlidir. {{neden: Birim genişlik debisini levha aralığına bölerek ortalama hızı bul}}

### Örnek 9: Düşey duvardan akan yağ filmi

Kalınlığı 2 mm olan bir yağ filmi (ρ = 900 kg/m³, μ = 0,5 Pa·s) düşey bir duvardan yerçekimi etkisiyle akıyor. x aşağı yönde, y duvardan dışarı doğru olsun. Daimi, tam gelişmiş akışta basınç gradyanı sıfırdır (serbest yüzey atmosfere açık) ve Navier–Stokes x denklemi

0 = ρg + μ d²u/dy² {{neden: Yerçekimi ve viskoz kuvvet dengesini düşey akış için yaz}}

olur. Sınır koşulları: u(0) = 0 (kaymama), du/dy(h) = 0 (serbest yüzeyde kayma gerilmesi sıfır). Çözüm:

u(y) = (ρg/μ)(hy − y²/2) {{neden: İki kez integre edip duvarda kaymama ve yüzeyde sıfır gerilme uygula}}

Yüzey hızı u_s = ρgh²/(2μ) = 900·9,81·0,002²/1,0 ≈ **0,0353 m/s**, birim genişlik başına debi q = ρgh³/(3μ) ≈ **4,71×10⁻⁵ m²/s**, ortalama hız ≈ 0,0235 m/s. Re = ρVh/μ ≈ 0,085 olduğundan film laminerdir ve çözüm geçerlidir.

## 9. Sık yapılan hatalar

- Akım fonksiyonunda işaret karışıklığı: u = ∂ψ/∂y, v = −∂ψ/∂x tanımı kullanılmalıdır.
- Sıkıştırılamaz süreklilik denklemini sıkıştırılabilir (yoğunluğu değişen) akışa uygulamak.
- Navier–Stokes çözümünde sınır koşullarını eksik yazmak; kaymama ve serbest yüzeyde sıfır kayma gerilmesi koşulları ayrı ayrı belirtilmelidir.
- Basınç gradyanı ile akış yönünün işaretini karıştırmak: akış, basıncın azaldığı yöne doğrudur (−dP/dx > 0).
- Tam çözümün geçerliliğini Reynolds sayısıyla denetlemeden kabul etmek; yüksek Re'de laminer çözüm fiziksel olarak gerçekleşmeyebilir.

> 💡 Tam çözümlerde izlenen yol hep aynıdır: geometri ve varsayımlar (daimi, tam gelişmiş, paralel akış) Navier–Stokes denklemlerindeki terimlerin çoğunu sıfırlar; kalan sıradan diferansiyel denklem iki kez integre edilir ve integral sabitleri sınır koşullarından bulunur. Sonuçta hız profili, debi ve duvar kayma gerilmesi elde edilir.

## Özet

- Süreklilik: ∂ρ/∂t + ∇·(ρV⃗) = 0; sıkıştırılamaz akışta ∇·V⃗ = 0. {{neden:  ¦ Sabit yoğunluğu türev dışına çıkarıp sadeleştir}}
- Akım fonksiyonu (2B, sıkıştırılamaz): u = ∂ψ/∂y, v = −∂ψ/∂x; ψ = sabit akım çizgisi; Δψ = birim genişlik debisi.
- Cauchy: ρDV⃗/Dt = ρg⃗ + ∇·σ_ij. Navier–Stokes: ρDV⃗/Dt = −∇P + ρg⃗ + μ∇²V⃗. {{neden:  ¦ Sıkıştırılamaz Newton gerilme tensörünü Cauchy denkleminde yerine koy}}
- Couette: u = Uy/h, τ = μU/h. Düzlemsel Poiseuille: q = (−dP/dx)h³/(12μ). {{neden: -}}
- Hagen–Poiseuille: u = (−dP/dz)(R² − r²)/(4μ), V = u_max/2, ΔP = 32μLV/D², τ_w = 8μV/D, f = 64/Re.

## Sınavda nasıl çıkar?

- Bir hız alanının sürekliliği sağlayıp sağlamadığını sınama; eksik hız bileşenini bulma.
- Akım fonksiyonundan hız bileşenleri ve iki akım çizgisi arasındaki debi.
- Navier–Stokes denklemlerini verilen kabullerle sadeleştirip Couette ya da Poiseuille çözümünü türetme.
- Laminer boru akışında basınç düşüşü, debi, kayma gerilmesi ve pompalama gücü.
