# Giriş, Temel Kavramlar ve Düzlemde Kuvvet Vektörleri

Statik, mühendislik eğitiminin ilk "tasarım dili" dersidir. Bir köprünün, vinç kolunun, bir makine parçasının ya da bir binanın taşıyıcı sisteminin boyutlandırılabilmesi için önce o yapıya etkiyen kuvvetlerin bilinmesi gerekir. Statik tam olarak bunu yapar: **dengedeki cisimlere etkiyen kuvvetleri** bulur. Bu hafta dersin temel kavramlarını, birimleri ve düzlemde kuvvet vektörleriyle çalışmayı öğreniyoruz. Bu haftanın konuları dönemin geri kalanında her gün kullanılacağı için işlemleri alışkanlık hâline getirmek önemlidir.

## 1. Mekaniğin bölümleri

**Mekanik**, kuvvetlerin etkisi altındaki cisimlerin durgunluğunu veya hareketini inceleyen fizik ve mühendislik dalıdır. Üç ana kola ayrılır:

- **Rijit cisimler mekaniği**: cisimlerin şekil değiştirmediği kabul edilir.
  - **Statik**: dengedeki (durgun ya da sabit hızla hareket eden) cisimler.
  - **Dinamik**: ivmeli hareket eden cisimler (kinematik ve kinetik).
- **Şekil değiştiren cisimler mekaniği** (mukavemet): gerilme ve şekil değiştirme.
- **Akışkanlar mekaniği**: sıvı ve gazlar.

Statik, dinamiğin ivmenin sıfır olduğu özel hâlidir. Bu nedenle statiğin bütün denklemleri Newton'un ikinci yasasında **a = 0** alınarak elde edilir.

## 2. Temel büyüklükler ve idealleştirmeler

Mekanikte dört temel büyüklük vardır:

- **Uzunluk**: bir noktanın konumunu ve bir cismin boyutlarını tanımlar.
- **Zaman**: olayların sırası; statikte doğrudan rol oynamaz.
- **Kütle**: maddenin hızdaki değişime karşı direncinin ölçüsü.
- **Kuvvet**: bir cismin diğerine uyguladığı "itme ya da çekme". Temas yoluyla (yüzeyler arası) veya uzaktan (yerçekimi, manyetizma) etkiyebilir.

Gerçek problemleri çözülebilir hâle getirmek için şu modeller kullanılır:

- **Parçacık (maddesel nokta)**: kütlesi olan ama boyutları ihmal edilen cisim. Kuvvetler tek bir noktada kesiştiğinde kullanışlıdır (örneğin kabloların bağlandığı bir halka).
- **Rijit cisim**: içindeki herhangi iki noktanın arasındaki uzaklık yük altında değişmeyen cisim. Gerçek malzemeler biraz şekil değiştirir; ancak bu değişim cismin geometrisini ve kuvvetlerin yerini kayda değer biçimde etkilemiyorsa rijit cisim kabulü yeterlidir.
- **Tekil kuvvet**: çok küçük bir alana etkiyen yükün tek noktada etkidiği kabulü (tekerleğin raya teması gibi).

## 3. Newton'un yasaları

1. **Birinci yasa (eylemsizlik)**: Başlangıçta durgun olan ya da sabit hızla doğrusal hareket eden bir parçacık, üzerine dengelenmemiş bir kuvvet etkimedikçe bu durumunu korur. Statiğin temeli bu yasadır: **ΣF = 0**.
2. **İkinci yasa**: Dengelenmemiş F kuvveti, parçacığa kuvvet yönünde ve büyüklüğüyle orantılı ivme verir: **F = m·a**.
3. **Üçüncü yasa (etki-tepki)**: İki parçacık arasındaki karşılıklı kuvvetler eşit büyüklükte, zıt yönde ve aynı doğru üzerindedir. Çerçeve ve kafes analizinde elemanları birbirinden ayırırken bu yasayı sürekli kullanacağız.

**Newton'un çekim yasası**: F = G·m₁·m₂/r². Dünya yüzeyinde bu kuvvet **ağırlık** olarak yazılır: **W = m·g**, g ≈ 9,81 m/s².

## 4. SI birim sistemi

| Büyüklük | Birim | Sembol |
|---|---|---|
| Uzunluk | metre | m |
| Kütle | kilogram | kg |
| Zaman | saniye | s |
| Kuvvet | newton (türetilmiş) | N = kg·m/s² |
| Moment | newton·metre | N·m |

Kuvvet SI'da türetilmiş birimdir: **1 N, 1 kg kütleye 1 m/s² ivme kazandıran kuvvettir.** Önekler: k (kilo, 10³), M (mega, 10⁶), G (giga, 10⁹), m (mili, 10⁻³), μ (mikro, 10⁻⁶).

**Kütle ile ağırlığı karıştırmayın.** 50 kg kütleli bir cismin ağırlığı W = 50·9,81 = **490,5 N**'dir. "50 kg ağırlığında" ifadesi günlük dilde kullanılır ama mühendislik hesabında kuvvet her zaman newton cinsinden yazılmalıdır. 2 t (2000 kg) kütleli bir aracın ağırlığı 2000·9,81 = 19 620 N = **19,62 kN**'dir.

**Sayısal doğruluk**: Hesaplarda ara adımlarda en az dört anlamlı basamak tutun, sonucu üç anlamlı basamağa yuvarlayın. Erken yuvarlama, özellikle çıkarma içeren işlemlerde büyük hatalara yol açar.

> 💡 Bir denklemin her terimi aynı birimde olmalıdır (boyutsal homojenlik). Sonucunuzun birimini kontrol etmek, hatalarınızın önemli bir kısmını yakalamanızı sağlar.

## 5. Skaler ve vektör büyüklükler

- **Skaler**: yalnızca büyüklüğü olan nicelik (kütle, uzunluk, zaman, sıcaklık, iş).
- **Vektör**: büyüklüğü ve yönü olan, paralelkenar kuralına göre toplanan nicelik (kuvvet, konum, hız, moment).

Bu notlarda vektörleri **kalın** harfle (F) ya da üzerinde ok olarak, büyüklüğünü düz harfle (F) gösteriyoruz.

Vektör işlemleri:

- **Skalerle çarpma**: aF vektörü F ile aynı doğrultudadır; a > 0 ise aynı, a < 0 ise ters yöndedir. −F, F'nin tersidir.
- **Toplama (paralelkenar kuralı)**: A ve B kuyruk kuyruğa konur, paralelkenar tamamlanır; köşegen R = A + B bileşkedir.
- **Üçgen kuralı**: B'nin kuyruğu A'nın ucuna konur; A'nın kuyruğundan B'nin ucuna çizilen vektör bileşkedir. Toplama değişme özelliğine sahiptir: A + B = B + A.
- **Çıkarma**: A − B = A + (−B). {{neden: Çıkarmayı, B vektörünün tersini ekleyerek toplamaya çevir}}

Kuvvet vektörlerinin bir özelliği önemlidir: **rijit cisme etkiyen bir kuvvet, etki doğrusu boyunca kaydırılabilir** (kayan vektör, iletilebilirlik ilkesi). Bu kayma cismin dış dengesini değiştirmez; ancak iç kuvvetleri değiştirebilir.

## 6. Sinüs ve kosinüs teoremleriyle bileşke

Paralelkenar kuralından elde edilen kuvvet üçgeninde iki trigonometrik bağıntı yeterlidir. Kenarları A, B, C ve bunların karşısındaki açıları a, b, c olan bir üçgende:

- **Kosinüs teoremi**: C² = A² + B² − 2AB·cos c {{neden: Üçgende kenarlar ve karşı açı için kosinüs teoremi}}
- **Sinüs teoremi**: A/sin a = B/sin b = C/sin c {{neden: Kenarların karşı açı sinüslerine oranını veren sinüs teoremi}}

Aralarındaki açı θ olan iki kuvvet için kosinüs teoremi şu biçimde de yazılabilir: **R² = F₁² + F₂² + 2F₁F₂cos θ**. (Kuvvet üçgeninde R'nin karşısındaki açı 180° − θ olduğundan işaret artıya döner.)

### Çözümlü örnek 1

300 N ve 500 N büyüklüğündeki iki kuvvet aynı noktaya etkimekte ve aralarında 60° açı bulunmaktadır. Bileşkenin büyüklüğünü ve 300 N'luk kuvvetle yaptığı açıyı bulunuz.

**Çözüm**: R² = 300² + 500² + 2·300·500·cos 60° = 90 000 + 250 000 + 150 000 = 490 000 ⇒ **R = 700 N**. {{neden: Paralelkenar yasasıyla kosinüs teoremini uygula ¦ İki tarafın karekökünü alarak R büyüklüğünü bul}}

Kuvvet üçgeninde R'nin karşısındaki açı 180° − 60° = 120°'dir. Sinüs teoremi: sin α / 500 = sin 120° / 700 ⇒ sin α = 0,6186 ⇒ **α = 38,2°**. Bileşke 300 N'luk kuvvetle 38,2°, 500 N'luk kuvvetle 60° − 38,2° = 21,8° açı yapar. {{neden: Paralelkenarda komşu açılar bütünler olduğundan verilen açıyı doğru açıdan çıkar ¦ Kuvvet üçgeninde α açısı için sinüs teoremini kur ¦ Sinüs teoremi oranından sin α değerini yalnız bırak ¦ Ters sinüs alarak α açısına geç}}

### Çözümlü örnek 2: dik olmayan doğrultularda bileşenlere ayırma

1000 N'luk düşey aşağı bir kuvvet, u ve v adlı iki doğrultuda bileşenlere ayrılacaktır. u doğrultusu +x ekseninden saat yönünün tersine 300° (yani yatayın 60° altında, sağa), v doğrultusu 225° (yatayın 45° altında, sola) açı yapmaktadır. Bileşenleri bulunuz.

**Çözüm**: Kuvvet üçgeninin açıları: F (270°) ile u (300°) arasındaki açı 30°, F ile v (225°) arasındaki açı 45°, u ile v arasındaki üçgen iç açısı 180° − 30° − 45° = 105°. Sinüs teoremi:

- F_u / sin 45° = 1000 / sin 105° ⇒ **F_u = 732,1 N** {{neden: Kuvvet üçgeninde F_u bileşeni için sinüs teoremini kur ¦ Orantıda F_u terimini yalnız bırak}}
- F_v / sin 30° = 1000 / sin 105° ⇒ **F_v = 517,6 N** {{neden: Kuvvet üçgeninde F_v bileşeni için sinüs teoremini kur ¦ Orantıda F_v terimini yalnız bırak}}

Sağlama: F_u(cos 300°, sin 300°) + F_v(cos 225°, sin 225°) = (366,0 − 366,0; −634,0 − 366,0) = (0; −1000) N. {{neden: Bileşenleri dik eksenlere ayırıp toplayarak verilen kuvvete ulaş}}

> ⚠️ Dik olmayan bileşenler, kuvvetin o doğrultulara **izdüşümü değildir**. İzdüşüm (dik bileşen) ile paralelkenar bileşeni ancak doğrultular birbirine dik olduğunda çakışır.

## 7. Kuvvetin dik bileşenleri

Düzlemde x ve y eksenlerine dik bileşenlere ayırmak en pratik yöntemdir. Büyüklüğü F, +x ekseniyle saat yönünün tersine θ açısı yapan bir kuvvet için:

**F_x = F·cos θ, F_y = F·sin θ**, kartezyen gösterimde **F = F_x i + F_y j**.

Tersine, bileşenler biliniyorsa: **F = √(F_x² + F_y²)**, **θ = arctan(F_y / F_x)**, ancak açının hangi çeyrekte olduğuna işaretlere bakarak karar verilir.

Örnek: F_x = −120 N, F_y = 50 N ⇒ F = 130 N. arctan(50/−120) hesap makinesinde −22,6° verir; ama vektör ikinci çeyrektedir, dolayısıyla θ = 180° − 22,6° = **157,4°**. {{neden:  ¦ Pisagor bağıntısıyla F büyüklüğünü, ters tanjantla ham açıyı bul ¦ }}

Kuvvetin yönü bazen açı yerine bir **eğim üçgeniyle** (örneğin 3-4-5) verilir. Bu durumda F_x = F·(4/5), F_y = F·(3/5) gibi oranlar doğrudan kullanılır. Bir kuvvet iki nokta arasındaki doğru boyunca yöneliyorsa birim vektör kullanılır: 650 N'luk bir kuvvet (0, 0)'dan (5, 12) m noktasına doğru yönelirse uzunluk 13 m, birim vektör (5/13; 12/13), F = (250 i + 600 j) N olur.

### Düzlemde bileşke

Bir noktada kesişen (ortak noktalı) kuvvetlerin bileşkesi bileşenlerin cebirsel toplamıdır:

**R_x = ΣF_x, R_y = ΣF_y, R = √(R_x² + R_y²), θ = arctan(R_y/R_x)** {{neden: Eksen bileşenlerini toplayıp Pisagor ve ters tanjantla bileşkeyi kur}}

### Çözümlü örnek 3

Bir halkaya üç kuvvet etkiyor: F₁ = 200 N (+x ekseninden 30°), F₂ = 150 N (+x ekseninden 135°), F₃ = 100 N (düşey aşağı, 270°). Bileşkeyi bulunuz.

**Çözüm**:

| Kuvvet | F_x (N) | F_y (N) |
|---|---|---|
| F₁ | 200 cos 30° = 173,21 | 200 sin 30° = 100,00 |
| F₂ | 150 cos 135° = −106,07 | 150 sin 135° = 106,07 |
| F₃ | 0 | −100,00 |
| Toplam | **67,14** | **106,07** |

R = √(67,14² + 106,07²) = **125,5 N**; θ = arctan(106,07/67,14) = **57,7°** (birinci çeyrek). {{neden: Dik bileşenlere Pisagor bağıntısını uygulayarak R büyüklüğünü bul ¦ Bileşen oranının ters tanjantıyla bileşke yön açısını belirle}}

### Çözümlü örnek 4: bileşkenin yönü verildiğinde bilinmeyen kuvvet

F₁ = 600 N, +x ekseniyle 60° yapıyor. F₂ kuvveti +x ekseniyle 135° açı yapmaktadır. Bileşkenin düşey (+y yönünde) olması için F₂ ne olmalıdır? Bileşke ne olur?

**Çözüm**: Bileşke düşey ise R_x = 0: 600 cos 60° + F₂ cos 135° = 0 ⇒ 300 = 0,7071 F₂ ⇒ **F₂ = 424,3 N**.
R = R_y = 600 sin 60° + 424,3 sin 135° = 519,6 + 300,0 = **819,6 N**. {{neden: Yatay bileşenlerin toplamını sıfıra eşitle ¦ Kosinüs değerlerini yazıp F₂ terimini karşıya at ¦ İki tarafı F₂ katsayısına bölerek F₂ değerini bul ¦ Bulunan F₂ ile düşey bileşenleri toplayarak bileşkeyi bul}}

### Çözümlü örnek 5: en küçük kuvvet

F₁ = 500 N, +x ekseniyle 30° açı yapıyor. F₂'nin büyüklüğü ve yönü seçilebiliyor. Bileşkenin x ekseni doğrultusunda olması için gereken **en küçük** F₂ nedir?

**Çözüm**: Bileşke x ekseni üzerinde olmalı; yani F₂, F₁'in ucundan x eksenine uzanan bir vektör olmalıdır. Bir noktadan bir doğruya en kısa uzaklık dik olandır; dolayısıyla F₂ düşey olmalıdır: F₂,min = 500 sin 30° = **250 N** (aşağı doğru). Bu durumda R = 500 cos 30° = **433,0 N**.

Aynı mantık şu genel kuralı verir: **Bileşkenin doğrultusu belli ise, ikinci kuvvetin en küçük değeri, bu kuvvet bileşkeye dik olduğunda elde edilir.** Benzer bir soru "bileşkenin büyüklüğü ve doğrultusu belli, iki kuvvetin doğrultusundan biri belli, diğeri seçilebilir" biçiminde sorulur; o durumda en küçük kuvvet, doğrultusu belli olan kuvvete dik olandır.

### Kuvvet poligonu ve grafik yöntem

İkiden fazla kuvvet, üçgen kuralının art arda uygulanmasıyla toplanabilir: her kuvvetin kuyruğu bir öncekinin ucuna konur ve ilk kuyruktan son uca çizilen vektör bileşkeyi verir. Bu şekle **kuvvet poligonu** denir. Toplama sırası sonucu değiştirmez; farklı sıralarla çizilen poligonlar farklı görünür ama kapanış vektörü aynıdır. Poligon kendiliğinden kapanıyorsa (son kuvvetin ucu ilk kuvvetin kuyruğuna geliyorsa) bileşke sıfırdır ve noktasal sistem dengededir. Bu fikir gelecek hafta parçacık dengesinde "kapalı kuvvet üçgeni" olarak karşımıza çıkacaktır.

Grafik yöntem, ölçekli çizimle hızlı bir tahmin verir; ancak mühendislik hesabında analitik (bileşen) yöntem tercih edilir. Grafik çizim, analitik sonucun makul olup olmadığını kontrol etmek için yine de değerlidir.

### Çözümlü örnek 6: denge için gereken kuvvet

Bir halkaya F₁ = 300 N (+x yönünde) ve F₂ = 400 N (+y yönünde) kuvvetleri etkiyor. Halkanın dengede kalması için uygulanacak üçüncü kuvveti bulunuz.

**Çözüm**: Denge için F₁ + F₂ + F₃ = 0 ⇒ F₃ = −(300 i + 400 j) = (−300 i − 400 j) N. Büyüklük F₃ = 500 N. Vektör üçüncü çeyrektedir: θ = 180° + arctan(400/300) = 180° + 53,1° = **233,1°**. Kuvvet poligonu bu durumda kenarları 300, 400 ve 500 N olan kapalı bir dik üçgendir. {{neden: Denge koşulundan tüm kuvvetlerin vektör toplamını sıfıra eşitle ¦ F₃ vektörünü çek, Pisagorla büyüklüğünü ve çeyrek düzeltmesiyle açısını bul}}

Bu örnek, bir sistemi dengeleyen kuvvetin bileşkenin **tersi** (eşit büyüklükte, zıt yönde, aynı doğru üzerinde) olduğunu gösterir. Dengeleyici kuvvete bazen "equilibrant" adı verilir.

## 8. Problem çözme yöntemi

Statikte başarı, büyük ölçüde düzenli bir çalışma alışkanlığına bağlıdır:

1. Problemi dikkatle okuyun; verilenleri ve istenenleri yazın.
2. **Şekil çizin.** Koordinat eksenlerini açıkça işaretleyin. Açıların hangi eksenden ölçüldüğünü belirtin.
3. İlgili ilkeleri (bileşen toplamı, sinüs/kosinüs teoremi, denge) uygun matematiksel biçimde yazın.
4. Denklemleri sembolik olarak çözün, sayıları en son koyun; birimleri takip edin.
5. Sonucun makul olup olmadığını kontrol edin: bileşke iki kuvvetin farkı ile toplamı arasında mı? İşaretler şekille tutarlı mı?

İki kuvvetin bileşkesi her zaman **|F₁ − F₂| ≤ R ≤ F₁ + F₂** aralığındadır. Kuvvetler aynı yönde ise R toplamdır; zıt yönde ise farktır. Örneğin 300 N ve 500 N'luk kuvvetlerin bileşkesi 200 N ile 800 N arasında bir değer alır.

## 9. Sık yapılan hatalar

- Açıyı yanlış eksenden ölçmek: "yatayla 30°" ile "düşeyle 30°" farklı bileşenler verir.
- arctan sonucunu çeyreğe bakmadan kabul etmek.
- Dik olmayan bileşenleri izdüşümle karıştırmak.
- Kütleyi (kg) kuvvet gibi denkleme koymak.
- Kosinüs teoreminde kuvvetler arasındaki açı ile üçgenin iç açısını karıştırmak (cos θ ile cos(180° − θ) işaretçe zıttır).

## Özet

- Statik, a = 0 olan cisimleri inceler; temel ilke Newton'un birinci yasasıdır: ΣF = 0. {{neden: -}}
- Parçacık, rijit cisim ve tekil kuvvet; problemleri basitleştiren idealleştirmelerdir.
- Kuvvetin SI birimi newtondur (1 N = 1 kg·m/s²); ağırlık W = mg'dir. {{neden: -}}
- Vektörler paralelkenar (veya üçgen) kuralıyla toplanır; iki kuvvet için R² = F₁² + F₂² + 2F₁F₂cos θ.
- Sinüs teoremi, dik olmayan doğrultulardaki bileşenleri ve bileşkenin yönünü bulmakta kullanılır.
- Dik bileşenler: F_x = F cos θ, F_y = F sin θ. Ortak noktalı kuvvetlerin bileşkesi R_x = ΣF_x, R_y = ΣF_y.
- Bileşkenin doğrultusu belli olduğunda en küçük ikinci kuvvet, bileşke doğrultusuna diktir.

Gelecek hafta aynı fikirleri üç boyuta taşıyacak; kartezyen vektörler, doğrultman kosinüsleri ve skaler çarpımı öğreneceğiz.
