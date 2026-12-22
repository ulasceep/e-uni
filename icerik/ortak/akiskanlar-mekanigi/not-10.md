# Momentum Analizi

Bir itfaiye hortumunun ucunu tutan kişi geriye doğru itilir; bir boru dirseği, içinden geçen su nedeniyle yerinden oynamak ister;
bir jet motoru uçağı ileri iter; bir bahçe fıskiyesi kendi kendine döner. Bu olayların hepsinde akışkanın **momentumu** değişmektedir
ve bu değişim, akışkan ile çevresindeki katı cisimler arasında kuvvet doğurur. Bernoulli ve enerji denklemi bize basınç, hız ve yük
ilişkisini verdi, ancak **kuvveti** vermedi. Bu hafta Newton'un ikinci yasasını kontrol hacmine uygulayarak **doğrusal momentum
denklemini** ve dönen sistemler için **açısal momentum denklemini** kuruyoruz.

## 1. Kontrol hacmi için Newton'un ikinci yasası

Sistem için Newton'un ikinci yasası: **ΣF⃗ = d(mV⃗)_sis/dt**. Reynolds taşınım teoreminde B = mV⃗, b = V⃗ alınırsa:

**ΣF⃗ = d/dt ∫_KH ρV⃗ dV + ∫_KY ρV⃗(V⃗_r·n⃗) dA** {{neden: Reynolds taşınım teoremini doğrusal momentum için uygula}}

Sözle: **Kontrol hacmine etkiyen toplam kuvvet = KH içindeki momentumun değişim hızı + KY'den net momentum çıkışı.**

### 1.1 Kuvvetler

ΣF⃗ iki türden oluşur:
- **Hacim (cisim) kuvvetleri:** Ağırlık (W = mg), nadiren elektromanyetik kuvvetler.
- **Yüzey kuvvetleri:** Kontrol yüzeyi boyunca basınç kuvvetleri (−∫P n⃗ dA) ve viskoz kuvvetler; ayrıca kontrol yüzeyinin bir katıyı kestiği yerlerde **tepki kuvvetleri** (cıvata, flanş, mesnet kuvvetleri).

Kontrol hacmi seçimi çözümün anahtarıdır: KY'yi istenen kuvvetin "açığa çıkacağı" yerden (örneğin dirseği tutan flanşlardan)
geçirmek ve giriş-çıkış kesitlerini akışa dik, özelliklerin bilindiği yerlerden seçmek gerekir.

### 1.2 Atmosfer basıncının etkisi

Atmosfer basıncı kapalı bir yüzeyin tamamına etkidiğinde net kuvveti sıfırdır. Bu nedenle hesaplarda **gösterge basıncı** kullanmak
pratik ve doğrudur: atmosfer basıncı her yerden çıkarılmış olur. Atmosfere açık bir jetin kesitinde gösterge basıncı sıfırdır.

### 1.3 Ayrık giriş ve çıkışlar, daimi akış

Daimi akışta ilk terim sıfırdır. Giriş ve çıkış kesitlerinde hız üniform kabul edilirse:

**ΣF⃗ = Σ_çıkış βṁV⃗ − Σ_giriş βṁV⃗** {{neden: Daimi akışta zaman türevini sıfırlayıp ayrık çıkış ve giriş momentum akılarının farkını al}}

Tek giriş ve tek çıkışlı akışta: **ΣF⃗ = ṁ(β₂V⃗₂ − β₁V⃗₁)**

Bu bir **vektör denklemidir**; her yön için ayrı yazılır. Hız bileşenlerinin işaretleri koordinat eksenlerine göre alınır.

### 1.4 Momentum akısı düzeltme katsayısı

Ortalama hızla hesaplanan momentum akısı ṁV_ort, gerçek profilin taşıdığından küçüktür. Düzeltme:

**β = (1/A)∫(u/V_ort)² dA** {{neden: Gerçek momentum akısının ortalama hızlı akıya oranını tanımla}}

- Üniform profil: β = 1.
- Laminer tam gelişmiş boru akışı: **β = 4/3**.
- Türbülanslı boru akışı: **β ≈ 1,01–1,04**; çoğu hesapta β ≈ 1 alınır. {{neden: -}}

## 2. Jet kuvvetleri

### 2.1 Sabit düz levhaya dik çarpan jet

Kesit alanı A, hızı V olan bir su jeti sabit, düşey bir levhaya dik çarpıyor ve levha boyunca her yöne dağılıyor. Jet atmosfere açık
olduğundan basınç kuvveti yoktur. Jet yönünde (x) momentum denklemi; çıkışlarda x hızı sıfırdır:

−F_R = ṁ(0 − V) ⇒ **F_R = ṁV = ρAV²** {{neden: Akış yönünde doğrusal momentum denklemini yaz ¦ Tepki kuvvetini çekip kütlesel debi tanımını yerine koy}}

Levhayı yerinde tutmak için jet yönünün tersine F_R kuvveti uygulanmalıdır.

**Örnek:** Çapı 5 cm, hızı 20 m/s olan bir su jeti için A ≈ 1,963×10⁻³ m², ṁ = 1000·1,963×10⁻³·20 ≈ 39,3 kg/s ve
F = ṁV ≈ **785 N**.

### 2.2 Hareketli levha

Levha jetle aynı yönde u hızıyla hareket ediyorsa, levhaya bağlı (hareketli) kontrol hacminde akışkanın göreli hızı V − u'dur.
Levhaya çarpan kütlesel debi de ρA(V − u)'dur:

**F = ρA(V − u)²**,  levhaya aktarılan güç **Ẇ = F·u**

**Örnek:** Aynı jet, 8 m/s ile uzaklaşan bir levhaya çarparsa F = 1000·1,963×10⁻³·12² ≈ **283 N**, güç ≈ 283·8 ≈ **2,26 kW**.

### 2.3 Eğik kanatçık

Jet, sürtünmesiz sabit bir kanatçık tarafından θ açısıyla saptırılıyor. Atmosferik basınç ve sürtünmesizlik nedeniyle hız büyüklüğü
değişmez (Bernoulli, yükseklik farkı ihmal). Giriş x yönünde ise:

- x: −F_Rx = ṁ(V cos θ − V) ⇒ **F_Rx = ṁV(1 − cos θ)** {{neden: x ekseni boyunca doğrusal momentum denklemini yaz ¦ Denklemden F_Rx tepki kuvvetini çek}}
- y: F_Ry = ṁ(V sin θ − 0) ⇒ **F_Ry = ṁV sin θ** {{neden: y ekseni boyunca doğrusal momentum denklemini yaz ¦ Sıfır terimini kaldırarak F_Ry ifadesini sadeleştir}}

**Örnek:** Önceki jet (ṁ ≈ 39,3 kg/s, V = 20 m/s) 60° saptırılırsa F_Rx ≈ 39,3·20·0,5 ≈ **393 N**, F_Ry ≈ 39,3·20·0,866 ≈ **680 N**.

θ = 180° için (jet tamamen geri döner) **F = 2ṁV** olur; aynı jet için 1571 N, düz levhadaki kuvvetin iki katı. **Pelton türbini**
kepçeleri bu nedenle jeti yaklaşık 165–180° çevirecek biçimde tasarlanır.

### 2.4 Hareketli kanatçık ve Pelton çarkı

Tek bir hareketli kanatçıkta kütlesel debi ρA(V − u)'dur. Ancak bir çark üzerinde art arda gelen kanatçıklar jetin **tamamını**
yakalar; bu durumda kütlesel debi ρAV'dir ve 180° saptırma için kuvvet F = 2ρAV(V − u), güç Ẇ = 2ρAV(V − u)u olur. Güç
u = V/2'de en büyüktür ve jetin tüm kinetik enerjisine eşittir (ideal durumda).

## 3. Boru elemanlarına etkiyen kuvvetler

### 3.1 Dirsek ve redüksiyon

Bir boru dirseğinde akışkanın yönü ve (redüksiyon varsa) hızı değişir; giriş ve çıkış kesitlerinde basınç kuvvetleri etkir.
Dirseği tutan flanş/ankraj kuvveti momentum denkleminden bulunur:

**F⃗_R + P₁,g A₁ n⃗₁' + P₂,g A₂ n⃗₂' + W⃗ = ṁ(V⃗₂ − V⃗₁)** {{neden: Kontrol hacmine etkiyen tüm dış kuvvetleri net momentum akısına eşitle}}

Burada basınç kuvvetleri her zaman kontrol hacmine **doğru** (yüzeyin iç normaline doğru) etkir.

### Örnek 1: 90° redüksiyonlu dirsek

Yatay düzlemde 90° dönen bir dirsekten 0,05 m³/s su geçiyor. Giriş: çap 15 cm, gösterge basıncı 200 kPa, akış +x yönünde.
Çıkış: çap 10 cm, akış +y yönünde. Kayıplar ve ağırlık ihmal.

1. Hızlar: A₁ ≈ 0,01767 m², V₁ ≈ 2,83 m/s; A₂ ≈ 0,007854 m², V₂ ≈ 6,37 m/s; ṁ = 50 kg/s. {{neden: Giriş kesit alanını bulup debiyi alana bölerek V₁ hızını bul ¦ Çıkış kesit alanını bulup debiyi alana bölerek V₂ hızını bul ¦ Hacimsel debiyi yoğunlukla çarparak kütlesel debiyi bul}}
2. Çıkış basıncı (Bernoulli): P₂ = 200 000 − ½·1000·(6,37² − 2,83²) ≈ **183,7 kPa**. {{neden: Yatay Bernoulli denkleminden P₂ çıkış basıncını çek}}
3. x yönü: F_Rx + P₁A₁ = ṁ(0 − V₁) ⇒ F_Rx = −50·2,83 − 200 000·0,01767 ≈ −141,5 − 3534 ≈ **−3676 N**. {{neden: x ekseninde basınç ve tepki kuvvetlerini net momentum akısına eşitle ¦ Denklemden F_Rx değerini çekip verileri yerine koy}}
4. y yönü: F_Ry − P₂A₂ = ṁ(V₂ − 0) ⇒ F_Ry = 50·6,37 + 183 740·0,007854 ≈ 318 + 1443 ≈ **1761 N**. {{neden: y ekseninde basınç ve tepki kuvvetlerini net momentum akısına eşitle ¦ Denklemden F_Ry değerini çekip verileri yerine koy}}
5. Bileşke ≈ √(3676² + 1761²) ≈ **4076 N**. Dirseği yerinde tutmak için ankraj −x yönünde 3676 N ve +y yönünde 1761 N uygulamalıdır.

Bu sonuçta basınç kuvvetlerinin momentum terimlerinden çok daha büyük olduğuna dikkat edin. Su şebekelerinde dirseklerin beton
ankraj bloklarıyla sabitlenmesinin nedeni budur.

### Örnek 2: Yangın hortumu lülesi

Çapı 8 cm olan bir hortumun ucundaki lüle çapı 3 cm'dir; lüleden atmosfere 0,03 m³/s su çıkıyor.
- V₁ = 0,03/(π·0,04²) ≈ 5,97 m/s; V₂ = 0,03/(π·0,015²) ≈ 42,4 m/s. {{neden: Hacimsel debiyi giriş kesit alanına böl ¦ Hacimsel debiyi çıkış kesit alanına böl}}
- Giriş gösterge basıncı (Bernoulli): P₁ = ½·1000·(42,4² − 5,97²) ≈ **883 kPa**. {{neden: Atmosfere açılan çıkışta gösterge basıncını sıfırlayıp Bernoulli ile P₁ bul}}
- x yönü (akış yönü): F_R + P₁A₁ = ṁ(V₂ − V₁) ⇒ F_R = 30·(42,4 − 5,97) − 882 800·0,005027 ≈ 1094 − 4438 ≈ **−3344 N**. {{neden: Akış yönünde doğrusal momentum denklemini yaz ¦ Denklemden F_R değerini çekip verileri yerine koy}}

Lüleyi hortuma bağlayan bağlantı 3,34 kN'luk çekme kuvveti taşır: su lüleyi ileri doğru iter. Hortumu tutan itfaiyecinin hissettiği
geri tepme ise jetin momentumundan kaynaklanır (ṁV₂ ≈ 1,27 kN) ve hortumun kıvrımlarına bağlı olarak değişir.

## 4. Daimi olmayan durumlar ve hareketli kontrol hacimleri

- **Roket:** Kontrol hacmi rokete bağlı, ivmeli. İtki ≈ ṁ_çıkış V_çıkış,göreli + (P_çıkış − P_atm)A_çıkış.
- **Jet motoru:** Hava V_giriş hızıyla girer, yakıt eklenir, gazlar V_çıkış ile atılır. Net itki ≈ ṁ_ç V_ç − ṁ_g V_g.
- **Su jeti ile itilen tekne:** Tekneye bağlı kontrol hacminde, giren suyun göreli hızı tekne hızına eşittir.

Hareketli kontrol hacminde **göreli hızlar** kullanılır; kontrol hacmi sabit hızla hareket ediyorsa (eylemsiz çerçeve) denklem aynen geçerlidir.

## 5. Açısal momentum denklemi

Dönen akış makinelerinde (pompa, türbin, fan, fıskiye) kuvvetten çok **tork** önemlidir. Açısal momentum H⃗ = r⃗ × mV⃗ için RTT:

**ΣM⃗ = d/dt ∫_KH (r⃗ × V⃗)ρ dV + ∫_KY (r⃗ × V⃗)ρ(V⃗_r·n⃗) dA** {{neden: Reynolds taşınım teoremini açısal momentum için uygula}}

Daimi akışta ve ayrık giriş-çıkışlar için:

**ΣM⃗ = Σ_çıkış r⃗ × ṁV⃗ − Σ_giriş r⃗ × ṁV⃗**

Tek eksen etrafında (skaler biçim): **T = Σ_çıkış ṁ r V_t − Σ_giriş ṁ r V_t**; V_t hızın teğetsel bileşenidir.

### 5.1 Euler türbomakine denklemi

Bir pompa çarkında akışkan r₁ yarıçapından girer, r₂ yarıçapından çıkar. Mil torku:

**T_mil = ṁ(r₂V_t,2 − r₁V_t,1)**,  güç **Ẇ_mil = ωT_mil** {{neden: Daimi akışta mil torkunu açısal momentum akısı farkından yaz}}

Bu denklem pompa ve türbin tasarımının temelidir.

### 5.2 Dönen fıskiye

Kolları 0,2 m uzunluğunda iki kollu bir fıskiyeden toplam 1 L/s su çıkıyor; her kolun ucunda 5 mm çaplı, teğet yönlü bir lüle var.
- Her lüleden 0,5 L/s; göreli jet hızı V = 0,0005/(π·0,0025²) ≈ **25,5 m/s**.
- Fıskiye tutulursa (ω = 0) tutma torku: T = 2·ṁ·r·V = 2·0,5·0,2·25,5 ≈ **5,09 N·m**. {{neden: İki kolun çıkış açısal momentum akılarını topla}}
- Sürtünmesiz serbest dönüşte tork sıfırdır: mutlak teğetsel hız V − ωr = 0 ⇒ ω = V/r ≈ **127 rad/s** (≈ 1216 dev/dk). Gerçekte yatak sürtünmesi ve hava direnci bu hızı çok azaltır. {{neden: Torku sıfırlamak için çıkışın mutlak teğetsel hızını sıfıra eşitle ¦ Eşitlikten açısal hız ω değerini çekip devir sayısına çevir}}
- Fıskiye ω hızıyla dönerken mile verilen güç Ẇ = Tω = 2ṁr(V − ωr)ω'dır.

## 6. Problem çözme adımları

1. Kontrol hacmini seçin; istenen kuvvetin etkidiği yüzeyden kesin.
2. Koordinat eksenlerini belirleyin; hızların ve basınç kuvvetlerinin yönlerini şekil üzerinde gösterin.
3. Süreklilikle hızları, gerekiyorsa Bernoulli/enerji denklemiyle basınçları bulun.
4. Momentum denklemini her yön için ayrı yazın (kuvvetler sol, momentum akıları sağ tarafta).
5. Bilinmeyen tepki kuvvetini çözün; işaretini yorumlayın (akışkana etkiyen kuvvet ile akışkanın katıya uyguladığı kuvvet zıt yönlüdür).

## 7. Sık yapılan hatalar

- Hızları skaler toplamak: momentum denklemi vektöreldir, her bileşen ayrı yazılır.
- Basınç kuvvetlerinin yönünü yanlış almak: basınç kuvveti kontrol yüzeyine **içe doğru** etkir.
- Mutlak basınç kullanmak: kapalı yüzeyde atmosfer basıncının etkisi sıfır olduğundan gösterge basıncı kullanılır.
- Akışkana etkiyen kuvvet ile akışkanın uyguladığı kuvveti karıştırmak (Newton'un üçüncü yasası).
- Hareketli levhada kütlesel debiyi ρAV almak: tek levhada ρA(V − u) kullanılır.

## 8. Ek çözümlü örnekler

### Örnek 3: Lüleyi boruya bağlayan cıvatalardaki kuvvet

Yatay bir borunun ucunda iç çapı 8 cm'den 3 cm'ye daralan bir lüle vardır ve su 0,02 m³/s debiyle atmosfere püskürmektedir. Lüle ağırlığı ve kayıplar ihmal edilsin.

V₁ = 0,02/(π·0,08²/4) ≈ 3,98 m/s, V₂ = 0,02/(π·0,03²/4) ≈ 28,29 m/s {{neden: Hacimsel debiyi giriş ve çıkış kesit alanlarına böl}}

Bernoulli ile girişteki gösterge basıncı P₁ = ½ρ(V₂² − V₁²) ≈ 392,4 kPa. {{neden: Atmosfere açılan çıkışta gösterge basıncını sıfırlayıp Bernoulli ile P₁ bul}}

Kontrol hacmi lüle içindeki su olsun; x akış yönünde. Çıkışta gösterge basıncı sıfırdır:

P₁A₁ + F_x = ṁ(V₂ − V₁) ⇒ F_x = 20·(28,29 − 3,98) − 392 366·0,005027 ≈ 486 − 1972 ≈ **−1486 N** {{neden: Akış yönünde doğrusal momentum denklemini yaz ¦ Denklemden F_x değerini çekip verileri yerine koy}}

Lüle suya akışa ters yönde 1486 N uygular; su da lüleyi akış yönünde 1486 N ile iter. Cıvatalar bu kuvveti taşıyacak biçimde seçilmelidir. Sonuç, sezgiye ters olarak lülenin borudan koparılmaya çalışıldığını gösterir.

### Örnek 4: Pompa çarkındaki tork ve güç

Bir santrifüj pompanın çark çıkış yarıçapı 0,15 m'dir; su 0,05 m³/s debiyle akarken çıkıştaki teğetsel mutlak hız bileşeni 20 m/s'dir. Girişte teğetsel hız bileşeni sıfırdır (ön dönme yok). Euler türbomakine denklemi:

T = ρV̇(r₂V_t2 − r₁V_t1) = 1000·0,05·0,15·20 = **150 N·m** {{neden: Euler türbomakine denkleminde giriş teğetsel hızını sıfır alıp verileri yerine koy}}

ω = 150 rad/s ise suya aktarılan güç Ẇ = Tω = **22,5 kW** ve kayıpsız durumda pompa yükü h = Ẇ/(ρgV̇) ≈ **45,9 m** olur. Gerçek yük, çark içindeki kayıplar nedeniyle daha düşüktür.

### Örnek 5: Masa vantilatörünün itme kuvveti

Bir vantilatör durgun havayı (ρ = 1,2 kg/m³) alıp çapı 0,5 m olan bir akım tüpü içinde 10 m/s hızla üflüyor. Giriş tarafında havanın momentumu ihmal edilebilir. V̇ = π·0,25²·10 ≈ 1,96 m³/s. {{neden: Akım tüpü kesit alanını çıkış hızıyla çarp}}

F = ṁV = ρV̇V = 1,2·1,96·10 ≈ **23,6 N** {{neden: Giriş momentumunu ihmal edip itme kuvvetini çıkış momentum akısına eşitle}}

Vantilatörü masada tutan sürtünme kuvveti bu tepkiyi karşılamalıdır; aksi hâlde vantilatör ters yönde kayar.

### Örnek 6: İtfaiye hortumunun geri tepmesi

Çıkış çapı 2,5 cm olan lüleden su 30 m/s hızla atmosfere fışkırıyor. Lüledeki suyun momentum akısı

ρAV² = 1000·(π·0,025²/4)·30² ≈ **442 N** {{neden: Geri tepme kuvveti için çıkış momentum akısı bağıntısında verileri yerine koy}}

Hortumun lüleye yakın kısmında hız düşük olduğundan, itfaiyecinin lüleyi tutmak için uyguladığı kuvvet yaklaşık bu kadardır (lüle giriş basıncının hortum içinde dengelendiği kabulüyle). Bu nedenle büyük hortumlar en az iki kişiyle tutulur.

### Örnek 7: Jeti 180° döndüren sabit kova

0,01 m³/s debili, 20 m/s hızlı su jeti sabit bir kovada 180° döndürülüyor (sürtünme ihmal, çıkış hızı da 20 m/s). Jet yönünde momentum denklemi:

F = ṁ(V_çıkış − V_giriş) = 10·(−20 − 20) = −400 N ⇒ kovaya etkiyen kuvvet **400 N** {{neden: Daimi akış doğrusal momentum denkleminde çıkış hızını ters işaretli yaz ¦ Etki-tepki gereği kovaya etkiyen kuvvetin işaretini ters çevir}}

Aynı jet düz bir levhaya dik çarpsaydı kuvvet ρV̇V = 200 N olurdu; 180° döndürme kuvveti iki katına çıkarır. Pelton çarkının kepçeleri bu nedenle jeti geri döndürecek biçimde yapılır.

### Örnek 8: Su jeti tahrikli tekne

Bir tekne 10 m/s hızla ilerlerken pompası, tekneye göre durgun kabul edilen suyu (tekne çerçevesinde 10 m/s hızla giren) 0,5 m³/s debiyle alıp tekneye göre 20 m/s hızla arkaya fışkırtıyor. Tekneyle birlikte hareket eden kontrol hacminde:

İtme = ρV̇(V_jet − V_tekne) = 1000·0,5·(20 − 10) = **5000 N** {{neden: Kütlesel debiyle bağıl hız farkını çarparak itme kuvvetini yaz}}

Tekneyi bu hızda iten güç 5000·10 = 50 kW'tır. Jet hızı tekne hızına yaklaştıkça itme azalır; jet hızı tekne hızına eşit olursa itme sıfırlanır. Buna karşılık jet hızının tekne hızına yakın olması itki verimini artırır; tasarımda bu iki istek arasında denge kurulur.

> 💡 Momentum problemlerinde en önemli adım kontrol hacminin seçimidir. Kontrol hacmi, bilinmeyen kuvvetin etkidiği yüzeyi kesecek ve giriş-çıkış kesitlerinde hız ile basıncın bilindiği yerlerden geçecek biçimde çizilmelidir. Hareketli cisimlerde bağıl hızlar, cisimle birlikte hareket eden kontrol hacmine göre yazılır.

## Özet

- ΣF⃗ = d/dt∫ρV⃗dV + ∫ρV⃗(V⃗_r·n⃗)dA; daimi akışta ΣF⃗ = Σβṁ V⃗_ç − Σβṁ V⃗_g. {{neden: Reynolds taşınım teoremini doğrusal momentum korunumuna uygula ¦ Zaman türevini sıfırla ve akıyı çıkış-giriş toplamlarıyla yaz}}
- β laminerde 4/3, türbülanslıda ≈ 1,02.
- Düz levha: F = ρAV²; hareketli levha: F = ρA(V − u)²; θ kadar saptırma: F_x = ṁV(1 − cos θ), F_y = ṁV sin θ; 180°: F = 2ṁV. {{neden:  ¦ Hız yerine jetin levhaya göre bağıl hızını yaz ¦ Çıkış hızını x ve y bileşenlerine ayırarak momentum dengesini yaz ¦ Ters yönlü saptırma açısıyla kosinüs terimini sadeleştir}}
- Dirsek ve lülelerde basınç kuvvetleri gösterge basıncıyla yazılır ve genellikle baskındır.
- Açısal momentum: T = Σṁ r V_t (çıkış) − Σṁ r V_t (giriş); Euler türbomakine denklemi T = ṁ(r₂V_t2 − r₁V_t1). {{neden:  ¦ Tek giriş ve tek çıkış için kütlesel debiyi ortak paranteze al}}

## Sınavda nasıl çıkar?

- Sabit ve hareketli levha/kanatçığa çarpan jet kuvveti ve gücü.
- Redüksiyonlu dirsek ve lüle flanş kuvvetleri (Bernoulli ile birlikte).
- Fıskiye torku ve dönme hızı.
- β ve α katsayılarının hesabı ve yorumu.
