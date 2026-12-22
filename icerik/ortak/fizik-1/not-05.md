# Newton Yasalarının Uygulamaları

Geçen hafta Newton yasalarını ve serbest cisim diyagramını öğrendik. Bu hafta onları gerçek problemlere uyguluyoruz: **sürtünme**,
**eğik düzlem**, **makaralı sistemler** ve **dairesel hareketin dinamiği**. Vize sınavlarında en çok puan taşıyan konu budur;
her problemi aynı sırayla (SCD → eksen → ΣF = ma) çözmeyi alışkanlık edin.

## 1. Sürtünme kuvveti

Temas eden yüzeyler arasında, kaymaya (ya da kayma eğilimine) **zıt yönde**, yüzeye **paralel** etki eden kuvvettir.

| Tür | Ne zaman? | Büyüklük |
|---|---|---|
| Statik sürtünme fₛ | Cisim kaymıyorken | 0 ≤ fₛ ≤ μₛN (gerektiği kadar) |
| Kinetik sürtünme fₖ | Cisim kayarken | fₖ = μₖN (sabit) |

- μₛ ve μₖ sürtünme katsayılarıdır (birimsiz); genellikle **μₖ < μₛ**.
- Sürtünme, temas alanına (yaklaşık olarak) ve kayma hızına bağlı değildir; **normal kuvvete** bağlıdır.

> ⚠️ Statik sürtünme her zaman μₛN **değildir**. μₛN yalnızca **en büyük** değeridir. Kutuya 10 N itiş uygulanıyor ve kutu kımıldamıyorsa
> statik sürtünme **10 N**'dir (μₛN = 50 N olsa bile).

### Örnek

10 kg'lık kutu (μₛ = 0,5, μₖ = 0,3, g = 10 m/s²) yatay zeminde: N = 100 N.

- Harekete geçirmek için gereken en küçük kuvvet: μₛN = **50 N**
- 60 N ile çekilirse kayar: a = (60 − 0,3 · 100)/10 = **3 m/s²** {{neden: Çekme kuvvetinden kinetik sürtünmeyi çıkarıp kütleye böl}}
- 30 N ile itilirse kaymaz: fₛ = **30 N**, a = 0

## 2. Eğik düzlem

Eğim açısı θ olan düzlemde eksenleri **eğime paralel** (x) ve **dik** (y) seç. Ağırlığın bileşenleri:

- Eğim boyunca aşağı: **mg sin θ**
- Eğime dik (yüzeye bastıran): **mg cos θ** ⇒ **N = mg cos θ** (başka dik kuvvet yoksa) {{neden:  ¦ Dik doğrultuda ivme sıfır olduğundan normal kuvveti ağırlık bileşenine eşitle}}

### Sürtünmesiz eğik düzlem

a = **g sin θ** (kütleden bağımsız)

### Sürtünmeli eğik düzlem (aşağı kayan cisim)

ma = mg sin θ − μₖ mg cos θ ⇒ **a = g(sin θ − μₖ cos θ)** {{neden: Eğim boyunca Newton'un ikinci yasasını aşağı yönde yaz ¦ İki taraftaki m kütlelerini sadeleştirip g parantezine al}}

### Örnek

θ = 37°, μₖ = 0,25 (sin 37° = 0,6, cos 37° = 0,8, g = 10 m/s²): a = 10(0,6 − 0,25 · 0,8) = **4 m/s²** {{neden: Verilen açı ve sürtünme değerlerini eğik düzlem ivme bağıntısına yerleştir}}

### Kaymaya başlama açısı

Cisim tam kaymak üzereyken mg sin θ = μₛ mg cos θ ⇒ **tan θ = μₛ**. Bu deneysel olarak μₛ'yi ölçmenin bir yoludur. {{neden: Kayma sınırında aşağı bileşeni maksimum statik sürtünmeye eşitle ¦ İki taraftan mg çarpanını sadeleştirip kosinüse böl}}

> 💡 Eğim yukarı itilen cisimde sürtünme **aşağı** doğrudur (harekete zıt): a = −g(sin θ + μₖ cos θ).

## 3. Bağlı cisimler ve makaralar

İdeal ip ve makara (kütlesiz, sürtünmesiz) varsayımıyla:

- İpin her noktasında gerilme **aynıdır**.
- İple bağlı cisimlerin ivmelerinin **büyüklükleri eşittir**.

### Atwood makinesi (m₂ > m₁)

**a = (m₂ − m₁)g/(m₁ + m₂)**, **T = 2m₁m₂g/(m₁ + m₂)** {{neden: İki kütle için Newton denklemlerini birlikte çözerek ivme ve gerilmeyi bul}}

### Masa + asılı kütle (sürtünmeli)

Masadaki M (μₖ), asılı m: **a = (mg − μₖMg)/(M + m)**

Örnek: M = 4 kg, m = 1 kg, μₖ = 0,1, g = 10: a = (10 − 4)/5 = **1,2 m/s²**, T = m(g − a) = **8,8 N** {{neden: Net kuvveti toplam kütleye bölerek ivmeyi, asılı kütleden ip gerilmesini bul}}

## 4. Düzgün dairesel hareketin dinamiği

Dairesel hareket için **merkeze doğru net kuvvet** gerekir:

**ΣF_merkez = m v²/r** {{neden: Merkeze yönelik net kuvveti merkezcil ivme ile kütlenin çarpımına eşitle}}

Bu "merkezcil kuvvet" yeni bir kuvvet türü **değildir**; gerilme, sürtünme, normal kuvvet ya da kütle çekiminin merkeze doğru bileşenidir.

| Durum | Merkezcil kuvveti sağlayan | Denklem |
|---|---|---|
| Düz virajdaki araç | Statik sürtünme | μₛmg = mv²/r ⇒ v_max = √(μₛgr) |
| İp ucunda yatay dönen taş | İp gerilmesi | T = mv²/r |
| Yörüngedeki uydu | Kütle çekimi | GMm/r² = mv²/r |
| Düşey çember tepesi | Ağırlık + normal (aşağı) | N + mg = mv²/r |
| Düşey çember dibi | Normal − ağırlık | N − mg = mv²/r |

### Örnek: viraj

r = 40 m, μₛ = 0,4, g = 10 m/s²: v_max = √(0,4 · 10 · 40) = **4√10 ≈ 12,6 m/s** {{neden: Statik sürtünmeyi merkezcil kuvvete eşitleyen maksimum hız bağıntısına verileri yerleştir}}

### Örnek: düşey çemberde en düşük tepe hızı

Tepe noktasında N = 0 sınırında mg = mv²/r ⇒ **v_min = √(gr)**. r = 10 m ⇒ v_min = 10 m/s. {{neden: En düşük hız sınırında merkezcil kuvveti yalnızca ağırlıkla sağla ¦ Kütleleri sadeleştirip r ile çarp ve iki tarafın karekökünü al ¦  ¦ Verilen yarıçap ve yerçekimi ivmesini karekök bağıntısında yerine koy}}

### Eğimli viraj (sürtünmesiz)

Yol θ açısıyla eğimliyse normal kuvvetin yatay bileşeni merkezcil kuvveti sağlar: **tan θ = v²/(rg)**.

> ⚠️ Serbest cisim diyagramına "merkezcil kuvvet" diye ayrı bir ok **çizilmez**. Gerçek kuvvetleri çiz, merkeze doğru bileşenlerinin toplamını mv²/r'ye eşitle.

## 5. Direnç kuvvetleri ve limit hız

Akışkan içinde hareket eden cisme hıza bağlı direnç kuvveti etki eder:

- Düşük hızlarda: **R = b v**
- Yüksek hızlarda (hava): **R = ½ D ρ A v²**

Düşen cisim hızlandıkça direnç artar; **direnç = ağırlık** olduğunda ivme sıfırlanır ve cisim **limit (terminal) hıza** ulaşır:

- R = bv için: v_L = mg/b
- R = ½DρAv² için: v_L = √(2mg/(DρA))

## Sınavda nasıl çıkar?

- Sürtünme: önce statik mi kinetik mi karar ver; cisim kayıyor mu? Kaymıyorsa fₛ = uygulanan kuvvet.
- Eğik düzlem: eksenleri eğime göre seç; N = mg cos θ, aşağı bileşen mg sin θ.
- Makara: her cisme SCD, hareket yönünü pozitif al, denklemleri topla.
- Dairesel hareket: merkeze doğru net kuvvet = mv²/r; hangi gerçek kuvvetin sağladığını belirle.
- Limit hız: ivme sıfır ⇒ direnç = ağırlık. {{neden:  ¦ Newton'un ikinci yasasında net kuvvet sıfır olduğundan kuvvetler dengelenir}}
