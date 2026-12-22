# Eşdeğer Kuvvet Sistemleri

Bir köprü kirişine onlarca araç, bir uçak kanadına binlerce noktada basınç, bir binaya rüzgâr yükü etkir. Bu yüklerin cisim üzerindeki **dış etkisini** (cismi öteleme ve döndürme eğilimini) incelemek için her birini ayrı ayrı izlemek gerekmez: herhangi bir kuvvet sistemi, aynı dış etkiyi yaratan çok daha basit bir sisteme dönüştürülebilir. Bu hafta bir kuvvetin başka bir noktaya taşınmasını, kuvvet sistemlerinin tek bir kuvvet ve tek bir çifte indirgenmesini, uygun durumlarda tek bir bileşke kuvvete indirgenmesini ve yayılı yüklerin eşdeğer tekil kuvvetlerini öğreniyoruz. Bu konu, gelecek hafta başlayacağımız rijit cisim dengesinin doğrudan hazırlığıdır.

## 1. Eşdeğerlik ne demektir?

İki kuvvet sistemi, bir rijit cisim üzerinde **aynı dış etkiyi** (aynı öteleme ve dönme eğilimini) oluşturuyorsa **eşdeğerdir**. Matematiksel olarak bu iki koşul demektir:

1. Bileşke kuvvetler eşittir: **ΣF (sistem 1) = ΣF (sistem 2)**
2. Herhangi bir O noktasına göre bileşke momentler eşittir: **ΣM_O (sistem 1) = ΣM_O (sistem 2)**

Eşdeğer sistemler cismin mesnet tepkilerini ve dengesini aynı biçimde etkiler; ancak cismin içindeki kuvvetleri (gerilmeleri) farklı etkileyebilir. Bu nedenle eşdeğer sistem kavramı **dış dengeyi** incelerken güvenle kullanılır; iç kuvvetler hesaplanırken (11. hafta) yükün gerçek yerine dikkat edilmelidir.

## 2. Bir kuvveti başka bir noktaya taşıma

Bir F kuvvetini kendi etki doğrusu boyunca kaydırmak etkisini değiştirmez (iletilebilirlik). Peki kuvveti etki doğrusu **dışındaki** bir O noktasına taşımak istersek?

O noktasına F ve −F kuvvetlerini birlikte ekleyelim; bunlar birbirini götürdüğü için sistemi değiştirmez. Şimdi asıl F ile O'daki −F bir kuvvet çifti oluşturur. Sonuç: **O'da F kuvveti + momenti M = r × F olan bir çift.** Burada r, O'dan asıl kuvvetin etki doğrusu üzerindeki bir noktaya giden vektördür.

**Kural**: Bir kuvvet etki doğrusu dışındaki bir noktaya taşındığında, kuvvetin o noktaya göre momentine eşit bir **çift momenti** eklenmelidir.

### Çözümlü örnek 1

500 N'luk düşey aşağı bir kuvvet bir konsol kirişin serbest ucuna, ankastre mesnet O'dan 2 m uzağa etkimektedir. Bu kuvveti O'daki eşdeğer kuvvet-çift sistemine dönüştürünüz.

**Çözüm**: O'da 500 N aşağı kuvvet + M_O = −(500)(2) = **−1000 N·m** (saat yönünde) çift. Mesnet tepkileri bu sistemi dengelemek zorunda olduğundan, ankastre mesnette 500 N yukarı tepki ve 1000 N·m saat yönünün tersine tepki momenti oluşur.

Ters işlem de mümkündür: bir noktadaki F kuvveti ve M çifti, F'ye dik doğrultuda d = M/F kadar kaydırılmış tek bir F kuvvetine dönüştürülebilir (düzlemde).

## 3. Bir kuvvet sistemini bir noktaya indirgeme

Bir rijit cisme etkiyen F₁, F₂, … kuvvetleri ve M₁, M₂, … çiftleri, keyfi bir O noktasında tek bir kuvvet ve tek bir çifte indirgenebilir:

**F_R = ΣF**
**(M_R)_O = ΣM_O = Σ(r × F) + ΣM** {{neden: Sistemdeki tüm kuvvetleri vektörel toplayarak bileşke kuvveti yaz ¦ Kuvvetlerin O noktasına göre momentleriyle serbest kuvvet çiftlerini topla}}

Düzlemde:

- F_Rx = ΣF_x, F_Ry = ΣF_y {{neden: Düzlemde kuvvet vektörlerini x ve y bileşenlerine ayırıp ayrı ayrı topla}}
- (M_R)_O = ΣM_O (skaler, saat yönünün tersi pozitif)

F_R, O'nun seçiminden bağımsızdır; (M_R)_O ise O'ya bağlıdır. Farklı bir A noktasına geçiş: **(M_R)_A = (M_R)_O + r_AO × F_R**.

### Çözümlü örnek: uzayda kuvvet-çift sistemi

Bir makine parçasına iki kuvvet ve bir çift etkiyor: A(1, 0, 2) m noktasında F₁ = 250 j N, B(0, 2, 1) m noktasında F₂ = (−150 i + 100 k) N ve M = 80 k N·m'lik bir çift. Sistemi (a) orijin O'da, (b) C(1, 0, 0) m noktasında kuvvet-çift sistemine indirgeyiniz.

**Çözüm**: (a) F_R = F₁ + F₂ = **(−150 i + 250 j + 100 k) N**, F_R = 308,2 N. {{neden: Aynı eksen bileşenlerini topla, kareler toplamının kareköküyle büyüklüğü belirle}}

Momentler:
- r_OA × F₁ = (1, 0, 2) × (0, 250, 0) = (0·0 − 2·250) i − (1·0 − 2·0) j + (1·250 − 0) k = (−500, 0, 250) N·m {{neden: F₁ kuvvetinin O noktasına göre momentini vektörel çarpımın determinant açılımıyla yaz}}
- r_OB × F₂ = (0, 2, 1) × (−150, 0, 100) = (2·100 − 0) i − (0·100 − 1·(−150)) j + (0 − 2·(−150)) k = (200, −150, 300) N·m {{neden: F₂ kuvvetinin O noktasına göre momentini vektörel çarpımın determinant açılımıyla yaz}}
- Çift: (0, 0, 80) N·m

(M_R)_O = **(−300 i − 150 j + 630 k) N·m**, büyüklük 713,7 N·m.

(b) r_CO = O − C = (−1, 0, 0). r_CO × F_R = (−1, 0, 0) × (−150, 250, 100) = (0, 100, −250) N·m. (M_R)_C = (−300, −150, 630) + (0, 100, −250) = **(−300 i − 50 j + 380 k) N·m**. Kuvvet aynı kalır. {{neden: C noktasından O noktasına giden göreli konum vektörünü koordinat farkıyla yaz ¦ O noktasındaki bileşke kuvvetin C noktasına göre ek momentini vektörel çarpımla al ¦ O noktasındaki bileşke momente bu taşıma momentini ekleyerek C noktasına indirge}}

Bu sonucu doğrudan C'ye göre momentler alarak da kontrol edebilirsiniz; geçiş formülü yalnızca hesap tekrarından kurtarır. Burada F_R·(M_R)_O = 45 000 − 37 500 + 63 000 ≠ 0 olduğu için F_R ile moment dik değildir; sistem tek bir kuvvete indirgenemez, en basit hâli bir burgudur (6. bölüm).

## 4. Tek bir bileşke kuvvete indirgeme

Kuvvet-çift sistemi daha da basitleştirilebilir mi? **F_R ile (M_R)_O birbirine dikse**, sistem tek bir kuvvete indirgenebilir: F_R, O'dan d = M_R/F_R kadar uzaktaki bir etki doğrusu üzerine taşınır. Bu dikliğin kendiliğinden sağlandığı üç önemli durum vardır:

1. **Ortak noktalı kuvvetler**: hepsi bir noktadan geçer; moment o noktada sıfırdır.
2. **Düzlemsel kuvvet sistemleri**: kuvvetler xy düzleminde, momentler z doğrultusundadır; her zaman diktir.
3. **Paralel kuvvet sistemleri**: kuvvetler örneğin z'ye paralel, momentler xy düzlemindedir.

### Düzlemde bileşkenin yeri

F_R = (F_Rx, F_Ry) ve (M_R)_O biliniyorsa, bileşkenin etki doğrusu üzerindeki bir (x, y) noktası şu koşulu sağlar:

**x·F_Ry − y·F_Rx = (M_R)_O** {{neden: Bileşke kuvvetin O noktasına göre momentini sistemin bileşke momentine eşitle}}

Bileşkenin **x eksenini kestiği nokta** (y = 0): x = (M_R)_O / F_Ry. Bileşke tamamen düşey ise (F_Rx = 0) bu bağıntı doğrudan "bileşkenin x konumu" olur.

### Çözümlü örnek 2: kiriş üzerindeki paralel kuvvetler

x ekseni boyunca uzanan bir kirişe şu yükler etkiyor: x = 1 m'de 200 N aşağı, x = 3 m'de 300 N aşağı, x = 4 m'de 150 N yukarı ve 400 N·m'lik saat yönünün tersine bir çift. Sistemi (a) O'da (x = 0) kuvvet-çift sistemine, (b) tek bir bileşke kuvvete indirgeyiniz.

**Çözüm**: (a) F_R = −200 − 300 + 150 = **−350 N** (350 N aşağı).
(M_R)_O = −200·1 − 300·3 + 150·4 + 400 = −200 − 900 + 600 + 400 = **−100 N·m** (saat yönünde). {{neden: Yukarı yönü pozitif seçerek tüm düşey kuvvetleri işaretleriyle cebirsel topla ¦ Saat yönü tersini pozitif alarak kuvvet momentleriyle serbest momenti O noktasında topla}}

(b) Tek kuvvet 350 N aşağı; konumu x için −350·x = −100 ⇒ **x = 0,286 m**. Bileşke O'nun sağında olduğu için O'ya göre saat yönünde moment oluşturur; işaret tutarlıdır. {{neden: Bileşke kuvvetin x konumundaki O momentini sistemin bileşke momentine eşitle ¦ Eşitliği F_R katsayısına bölerek x konumunu yalnız bırak}}

### Çözümlü örnek 3: düzlemde genel kuvvetler

Bir levhaya şu kuvvetler etkiyor: (2, 0) m'de F₁ = (−600 j) N, (0, 3) m'de F₂ = (400 i) N, (4, 2) m'de F₃ = (−200 i − 300 j) N. Bileşkeyi ve bileşkenin x eksenini kestiği noktayı bulunuz.

**Çözüm**: F_R = (400 − 200) i + (−600 − 300) j = (200 i − 900 j) N; F_R = **922,0 N**, +x ekseninden 282,5° (dördüncü çeyrek).
(M_R)_O = Σ(xF_y − yF_x): {{neden: Kuvvetlerin x ve y bileşenlerini ayrı ayrı topla ¦ Pisagor ile büyüklüğü, ters tanjant ile açıyı bul ¦ O noktasına göre toplam moment formülünü yaz}}
- F₁: 2·(−600) − 0 = −1200 {{neden: F₁ kuvvetinin koordinat ve bileşenlerini moment formülünde yerine koy}}
- F₂: 0 − 3·400 = −1200 {{neden: F₂ kuvvetinin koordinat ve bileşenlerini moment formülünde yerine koy}}
- F₃: 4·(−300) − 2·(−200) = −1200 + 400 = −800 {{neden: F₃ kuvvetinin koordinat ve bileşenlerini moment formülünde yerine koyup işaretleri düzenle}}
Toplam **−3200 N·m**.
x ekseninde (y = 0): x·(−900) = −3200 ⇒ **x = 3,556 m**. {{neden: x ekseni üzerindeki y koşulunu etki doğrusu denkleminde yerine koy ¦ Eşitliği F_Ry katsayısına bölerek x kesişim noktasını yalnız bırak}}

## 5. Uzayda paralel kuvvetler

z eksenine paralel kuvvetler F_i, xy düzlemindeki (x_i, y_i) noktalarına etkiyorsa bileşke F_R = ΣF_i'dir ve bileşkenin konumu momentler eşitlenerek bulunur:

- x eksenine göre moment: F_R·ȳ = ΣF_i·y_i
- y eksenine göre moment: F_R·x̄ = ΣF_i·x_i

(İşaretlerin tutarlı olması için vektörel çarpımla kontrol edin: (x, y, 0) × (0, 0, −F) = (−Fy, Fx, 0).)

### Çözümlü örnek 4: döşeme üzerindeki kolon yükleri

Bir döşemeye düşey aşağı üç kuvvet etkiyor: (2, 1) m'de 500 N, (−1, 3) m'de 300 N, (1, −2) m'de 200 N. Bileşkenin büyüklüğünü ve döşemeyi kestiği noktayı bulunuz.

**Çözüm**: F_R = 1000 N (aşağı).
(M_R)_O = Σ r × F = (−1000 i + 900 j) N·m.
Bileşke (x̄, ȳ) noktasından geçiyorsa (x̄, ȳ, 0) × (0, 0, −1000) = (−1000ȳ, 1000x̄, 0). Eşitlersek: −1000ȳ = −1000 ⇒ **ȳ = 1,0 m**; 1000x̄ = 900 ⇒ **x̄ = 0,9 m**.
Pratik sağlama: x̄ = (500·2 + 300·(−1) + 200·1)/1000 = 900/1000 = 0,9 m. ✓ {{neden: Tüm düşey kolon yüklerini toplayarak bileşkeyi bul ¦ Her kuvvetin O noktasına göre vektörel momentini topla ¦ Bileşkenin O noktasına göre momentini vektörel çarpımla yaz ¦ İki moment ifadesinin i bileşenlerini eşitle ¦ Her iki tarafı ȳ katsayısına böl ¦ İki moment ifadesinin j bileşenlerini eşitle ¦ Her iki tarafı x̄ katsayısına böl ¦ Ağırlıklı ortalama formülüyle x̄ değerini doğrula}}

## 6. Genel durum: burgu (wrench)

Uzayda genel bir kuvvet sisteminde F_R ile (M_R)_O dik değildir; sistem tek bir kuvvete indirgenemez. Bu durumda moment, F_R'ye paralel ve dik iki bileşene ayrılır:

- M_∥ = (M_R·u_R)u_R (F_R'ye paralel)
- M_⊥ = M_R − M_∥

M_⊥, F_R'yi uygun bir P noktasına kaydırarak yok edilir; geriye **F_R ve ona paralel M_∥** kalır. Bu en basit genel sisteme **burgu (wrench)** denir; tıpkı bir tornavidanın hem bastırıp hem çevirmesi gibi. M_∥/F_R oranına burgunun **adımı (hatvesi)** denir.

### Çözümlü örnek 5

Bir sistem O'da F_R = 200 i N ve (M_R)_O = (300 i + 400 j − 600 k) N·m'ye indirgenmiştir. Eşdeğer burguyu bulunuz.

**Çözüm**: u_R = i. M_∥ = 300 i N·m; M_⊥ = (400 j − 600 k) N·m. Burgu ekseni P(0, y, z) noktasından geçsin: r_OP × F_R = M_⊥ olmalı. (0, y, z) × (200, 0, 0) = (0, 200z, −200y). Eşitlersek 200z = 400 ⇒ z = 2 m; −200y = −600 ⇒ y = 3 m. {{neden: Bileşke kuvvet yönündeki birim vektörü belirleyip momenti paralel ve dik bileşenlere ayır ¦ Burgu eksenindeki P noktasının konum vektörüyle F_R kuvvetini vektörel çarp ¦ Elde edilen vektörle M_⊥ momentinin j bileşenlerini birbirine eşitle ¦ Eşitliği z katsayısına bölerek z koordinatını yalnız bırak ¦ Elde edilen vektörle M_⊥ momentinin k bileşenlerini birbirine eşitle ¦ Eşitliği y katsayısına bölerek y koordinatını yalnız bırak}}

Burgu: **200 N'luk kuvvet ve 300 N·m'lik paralel çift; eksen (0, 3, 2) m noktasından geçer ve x eksenine paraleldir**; adım 300/200 = 1,5 m.

## 7. Yayılı yüklerin indirgenmesi

Kirişlere etkiyen kar, toprak, su ve kendi ağırlık yükleri genellikle uzunluk boyunca **yayılı yük** w(x) (N/m) olarak verilir. Yayılı yükün eşdeğer tekil kuvveti:

**F_R = ∫ w(x) dx** = yük diyagramının **alanı**

Bu kuvvet, yük diyagramının **alan merkezinden (sentroidinden)** geçer:

**x̄ = ∫ x·w(x) dx / ∫ w(x) dx** {{neden: Yayılı yükün moment integralini toplam yük integraline bölerek etki merkezini tanımla}}

Sık kullanılan biçimler:

| Yük biçimi | Bileşke | Konum |
|---|---|---|
| Düzgün yayılı w, uzunluk L | wL | Ortada (L/2) |
| Üçgen, 0'dan w₀'a | w₀L/2 | Büyük uçtan L/3 (küçük uçtan 2L/3) |
| Yamuk w₁'den w₂'ye | (w₁ + w₂)L/2 | Dikdörtgen + üçgen olarak bölünür |
| Parabolik, w = w₀(x/L)² | w₀L/3 | x = 3L/4 |

Tablodaki parabolik satır integral tanımının doğrudan uygulamasıdır: w = w₀(x/L)² için F_R = ∫₀ᴸ w₀x²/L² dx = w₀L/3; ∫₀ᴸ x·w dx = w₀L²/4; x̄ = (w₀L²/4)/(w₀L/3) = **3L/4**. Yük, büyük ucuna yakın yoğunlaştığı için bileşke de o uca yaklaşır. Aynı yol, tabloda olmayan herhangi bir w(x) için de izlenir. {{neden: Parabolik w ifadesini x ile çarpıp üs kuralıyla kiriş boyunca integre et ¦ Moment integralini F_R toplam yüküne bölüp ortak w₀ ve L çarpanlarını sadeleştir}}

Bina cephesine etkiyen rüzgâr, baraj gövdesine etkiyen su basıncı ya da istinat duvarına etkiyen toprak itkisi gibi yükler derinlik veya yükseklikle doğrusal değişir ve üçgen yayılı yük olarak modellenir. Örneğin derinliği h olan suyun bir duvarın 1 m genişliğine uyguladığı basınç yükü, yüzeyde sıfır, tabanda ρgh olan üçgen bir dağılımdır; bileşkesi ρgh²/2'dir ve tabandan h/3 yukarıdan geçer.

### Çözümlü örnek 6

(a) 5 m uzunluğunda, 4 kN/m'lik düzgün yayılı yük: F = **20 kN**, ortada (2,5 m).
(b) 3 m boyunca sıfırdan 6 kN/m'ye doğrusal artan yük: F = ½·6·3 = **9 kN**, sıfır ucundan 2 m (büyük uçtan 1 m) uzakta.
(c) 3 m boyunca 2 kN/m'den 5 kN/m'ye artan yamuk yük: dikdörtgen 2·3 = 6 kN (1,5 m'de) + üçgen ½·3·3 = 4,5 kN (2 m'de). Toplam **10,5 kN**; konum x̄ = (6·1,5 + 4,5·2)/10,5 = **1,714 m** (2 kN/m ucundan). {{neden: Dikdörtgen ve üçgen yükleri toplayıp ağırlıklı ortalamayla konumu bul}}

> ⚠️ Yayılı yükü tek kuvvete indirgemek **yalnızca dış denge** (mesnet tepkileri) için geçerlidir. Kirişin iç kuvvetleri hesaplanırken kesitin her iki yanındaki yük ayrı ayrı indirgenmelidir.

## 8. Strateji özeti

1. Bir referans noktası seçin (genellikle mesnet veya koordinat başlangıcı).
2. Bileşke kuvveti bileşen bileşen toplayın.
3. Her kuvvetin ve çiftin seçilen noktaya göre momentini toplayın.
4. Tek kuvvet isteniyorsa: düzlemde x·F_Ry − y·F_Rx = M_O bağıntısından konumu bulun; paralel kuvvetlerde momentleri eşitleyin.
5. Uzayda F_R ile M_O dik değilse burguya indirgeyin.
6. Yayılı yükleri alan ve alan merkezi kullanarak tekil kuvvete çevirin.

## 9. Sık yapılan hatalar

- Kuvveti taşırken çift momentini eklemeyi unutmak.
- Bileşkenin konumunu bulurken moment işaretini karıştırmak; sonuç her zaman orijinal sistemin momentini vermelidir (sağlama yapın).
- Üçgen yükün bileşkesini yanlış uçtan L/3 almak.
- Yayılı yükün eşdeğerini iç kuvvet hesabında da tüm kiriş için kullanmak.
- Burgu adımını hesaplarken M_∥ yerine M_R'nin büyüklüğünü kullanmak.

## Özet

- İki sistem, bileşke kuvvetleri ve bir noktaya göre bileşke momentleri eşitse eşdeğerdir.
- Bir kuvvet başka bir noktaya taşınırken M = r × F çifti eklenir.
- Her sistem bir noktada F_R = ΣF ve (M_R)_O = ΣM_O'ya indirgenir.
- Ortak noktalı, düzlemsel ve paralel sistemler tek bir kuvvete indirgenebilir; genel uzay sistemi burguya indirgenir.
- Yayılı yükün bileşkesi yük diyagramının alanına eşittir ve alan merkezinden geçer.

Gelecek hafta bu araçlarla rijit cisimlerin dengesini inceleyeceğiz: ΣF = 0 ve ΣM = 0.
