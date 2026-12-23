# 13. Hafta: Köşegenleştirme

## kolay

? coktan
n × n A matrisinin köşegenleştirilebilir olması için gerek ve yeter koşul nedir?
* n tane lineer bağımsız özvektörü olması
- n farklı özdeğeri olması
- Tersinir olması
- Simetrik olması
- det A ≠ 0 olması
> Farklı özdeğer yeterli ama gerekli değildir.

? coktan
A = PDP⁻¹ ise A⁵ nedir?
- P⁵D⁵P⁻⁵
* PD⁵P⁻¹
- 5PDP⁻¹
- P D P⁻¹ + 5
- D⁵
> Ara P⁻¹P çarpımları sadeleşir.

? coktan
Aşağıdaki matrislerden hangisi köşegenleştirilemez?
- [2 0; 0 3]
- [1 2; 2 1]
* [3 1; 0 3]
- [4 1; 2 3]
- [0 1; 1 0]
> λ = 3 için yalnızca bir bağımsız özvektör.

? coktan
A = PDP⁻¹ köşegenleştirmesinde P'nin sütunları nedir?
- Özdeğerler
- A'nın sütunları
- A'nın satırları
* Özvektörler
- Standart taban vektörleri
> D'nin köşegeni karşılık gelen özdeğerlerdir.

? coktan
3 × 3 bir matrisin üç farklı özdeğeri varsa ne söylenebilir?
- Tersinirdir
- Simetriktir
- Ortogonaldir
- Determinantı sıfırdır
* Köşegenleştirilebilirdir
> Farklı özdeğerlerin özvektörleri bağımsızdır.

? dy
Her gerçek simetrik matris köşegenleştirilebilir.
= doğru
> Spektral teorem: hatta ortogonal olarak.

? klasik
A = [4 1; 2 3] matrisini köşegenleştiriniz (P ve D'yi bulunuz) ve AP = PD eşitliğiyle kontrol ediniz.
= det(A − λI) = λ² − 7λ + 10 = (λ − 2)(λ − 5). λ = 5: v₁ = (1, 1); λ = 2: v₂ = (1, −2). P = [1 1; 1 −2], D = diag(5, 2). Kontrol: AP = [4 + 1  4 − 2; 2 + 3  2 − 6] = [5 2; 5 −4]; PD = [5 2; 5 −4] ✓. Puanlama: özdeğerler 3, özvektörler 3, P ve D 2, kontrol 2. {{neden: Karakteristik polinomu açıp çarpanlarına ayır ¦ İlk özdeğere karşılık gelen özvektörü bul ¦ İkinci özdeğere karşılık gelen özvektörü bul ¦ Özvektörleri P sütunlarına, özdeğerleri aynı sırayla D'ye yaz ¦ AP ve PD çarpımlarını ayrı ayrı alıp eşitliği doğrula}}
> P'nin sütun sırası ile D'nin köşegen sırası uyumlu olmalıdır.

? klasik
A = [4 1; 2 3] için Aⁿ formülünü köşegenleştirmeyle bulunuz ve A² ile kontrol ediniz.
= P = [1 1; 1 −2], D = diag(5, 2), P⁻¹ = (1/3)[2 1; 1 −1]. Aⁿ = PDⁿP⁻¹ = [5ⁿ 2ⁿ; 5ⁿ −2·2ⁿ]·(1/3)[2 1; 1 −1] = (1/3)[2·5ⁿ + 2ⁿ  5ⁿ − 2ⁿ; 2·5ⁿ − 2ⁿ⁺¹  5ⁿ + 2ⁿ⁺¹]. n = 2: (1/3)[50 + 4  25 − 4; 50 − 8  25 + 8] = [18 7; 14 11]; doğrudan A² = [16 + 2  4 + 3; 8 + 6  2 + 9] = [18 7; 14 11] ✓. Puanlama: P⁻¹ 2, çarpım 5, kontrol 3. {{neden: Köşegenleştirme matrislerini yazıp P'nin tersini bul ¦ Köşegen elemanların n. kuvvetini alıp üç matrisi çarp ¦ Formülde n yerine iki koyup doğrudan A² ile karşılaştır}}
> n = 5 için [2094 1031; 2062 1063] elde edilir.

? klasik
Bir matrisin köşegenleştirilebilir olup olmadığını cebirsel ve geometrik katlılıklarla nasıl belirlersiniz? A = [3 1; 0 3] ve B = [3 0; 0 3] için karşılaştırınız.
= Köşegenleştirilebilir ⇔ her özdeğer için geometrik katlılık = cebirsel katlılık. A: λ = 3 cebirsel 2; A − 3I = [0 1; 0 0] rank 1 ⇒ geometrik 1 < 2 ⇒ köşegenleştirilemez. B = 3I: λ = 3 cebirsel 2; B − 3I = 0 ⇒ geometrik 2 ⇒ zaten köşegen. Puanlama: ölçüt 3, A 4, B 3. {{neden: Üst üçgen A için özdeğeri ve A − 3I rankını bul ¦ Boyut teoreminden geometrik katlılığın cebirselden küçük olduğunu gör ¦ Katlılıklar eşit olmadığından köşegenleştirilemeyeceğini çıkar ¦ Skaler matris B'nin köşegeninden özdeğer ve katlılığı oku ¦ Özdeğeri köşegenden çıkarınca sıfır matrisi elde et ¦ Sıfır matrisinin sıfır uzayı tüm uzay olduğundan boyutu yaz ¦ Katlılıklar eşit ve matris doğrudan köşegen biçimde}}
> Aynı karakteristik polinoma sahip iki matristen biri köşegenleştirilebilir, diğeri olmayabilir.

? klasik
H = [5 4; 1 2] matrisini köşegenleştiriniz ve H³'ü köşegenleştirme yardımıyla hesaplayınız.
= det(H − λI) = (5 − λ)(2 − λ) − 4 = λ² − 7λ + 6 = (λ − 1)(λ − 6). λ = 6: [−1 4; 1 −4] ⇒ v = (4, 1). λ = 1: [4 4; 1 1] ⇒ v = (1, −1). P = [4 1; 1 −1], D = diag(6, 1), P⁻¹ = (1/(−5))[−1 −1; −1 4] = (1/5)[1 1; 1 −4]. H³ = P diag(216, 1) P⁻¹ = [864 1; 216 −1]·(1/5)[1 1; 1 −4] = (1/5)[865 860; 215 220] = [173 172; 43 44]. Puanlama: köşegenleştirme 5, H³ 5. {{neden: Karakteristik polinomu açıp çarpanlarına ayır ¦ İlk özdeğeri H − λI matrisinde yerine koy ¦ Homojen sistemden sıfırdan farklı özvektörü seç ¦ İkinci özdeğeri H − λI matrisinde yerine koy ¦ Homojen sistemden sıfırdan farklı özvektörü seç ¦ Özvektörleri P'ye, özdeğerleri D'ye yazıp P⁻¹'i bul ¦ Köşegen elemanların küpünü alıp PD³P⁻¹ çarpımını yap}}
> Kontrol: tr H³ = 217 = 6³ + 1³ ✓.

? klasik
Simetrik A = [3 1; 1 3] matrisini ortogonal olarak köşegenleştiriniz (A = QDQᵀ).
= λ² − 6λ + 8 = (λ − 2)(λ − 4). λ = 4: (1, 1); λ = 2: (1, −1). Dik oldukları görülür: (1, 1)·(1, −1) = 0. Birim yap: Q = (1/√2)[1 1; 1 −1], D = diag(4, 2). QᵀQ = I ✓. Kontrol: QDQᵀ = (1/2)[1 1; 1 −1][4 4; 2 −2] = (1/2)[6 2; 2 6] = [3 1; 1 3] ✓. Puanlama: özdeğer/özvektör 4, normalleştirme 3, kontrol 3. {{neden: Karakteristik polinomu bul ve çarpanlarına ayır ¦ Birinci özdeğer için özvektör denklemini çöz ¦ İkinci özdeğer için özvektör denklemini çöz ¦ İç çarpımla özvektörlerin dikliğini doğrula ¦ Özvektörleri normlarına bölerek Q sütunlarına, özdeğerleri D köşegenine yaz ¦ Q matrisinin ortogonalliğini çarpımla doğrula ¦ Çarpımı açarak başlangıçtaki A matrisine ulaşıldığını doğrula}}
> Ortogonal Q için Q⁻¹ = Qᵀ; ters hesaplamaya gerek yoktur.

? klasik
Köşegen bir D matrisinin kuvvetlerinin kolay hesaplandığını açıklayınız. A = PDP⁻¹ ise Aᵏ = PDᵏP⁻¹ olduğunu ispatlayınız ve bunun hesap maliyeti açısından önemini yazınız.
= D = diag(λ₁, …, λₙ) ⇒ Dᵏ = diag(λ₁ᵏ, …, λₙᵏ) (yalnızca n sayının kuvveti). İspat (tümevarım): k = 1 doğru; Aᵏ = PDᵏP⁻¹ ise Aᵏ⁺¹ = AᵏA = PDᵏP⁻¹PDP⁻¹ = PDᵏ⁺¹P⁻¹. Önem: k çarpım (her biri ~n³ işlem) yerine bir kez köşegenleştirip sayı kuvveti almak yeterli; ayrıca k → ∞ davranışı özdeğerlerden okunur. Puanlama: Dᵏ 2, ispat 5, önem 3. {{neden:  ¦ Köşegen matrisin kuvvetinde her köşegen elemanın ayrı ayrı kuvvetini al ¦ Tümevarımın temel adımını köşegenleştirme eşitliğiyle doğrula ¦ Tümevarım hipotezini yerine koy ve aradaki P⁻¹P çarpımını sadeleştir}}
> |λ| < 1 olan bileşenler sönümlenir, |λ| > 1 olanlar büyür.

## orta

? coktan
[1 a; 0 1] matrisi hangi a değerleri için köşegenleştirilebilir?
* Yalnızca a = 0
- Her a için
- a ≠ 0
- a = 1
- Hiçbir a için
> a ≠ 0 ise geometrik katlılık 1.

? coktan
[2 a; 0 3] matrisi hangi a değerleri için köşegenleştirilebilir?
- Yalnızca a = 0
* Her a için
- a ≠ 0
- a = 1
- Hiçbir a için
> Farklı özdeğerler 2 ve 3.

? coktan
aₙ₊₁ = aₙ + 2aₙ₋₁ yinelemesinin matrisi [1 2; 1 0]'ın özdeğerleri nelerdir?
- 1 ve 2
- −2 ve 1
* 2 ve −1
- 3 ve 0
- 1 ve −1
> λ² − λ − 2 = 0. {{neden: Matrisin karakteristik denklemini kur}}

? coktan
A köşegenleştirilebilir ve tüm özdeğerleri 1 veya −1 ise A² nedir?
- A
- −I
- 0
* I
- 2A
> D² = I ⇒ A² = PIP⁻¹ = I. {{neden: Her özdeğerin karesi bir olduğundan D² birim matristir ¦ Köşegenleştirme kuvvet formülünde D² yerine birim matrisi koy}}

? coktan
A = PDP⁻¹, D = diag(0,5; 1) ise Aᵏ, k → ∞ için neye yaklaşır?
- 0
- I
- A
- Iraksar
* P diag(0, 1) P⁻¹
> 0,5ᵏ → 0.

? dy
Köşegenleştirilebilir bir matris her zaman tersinirdir.
= yanlış
> diag(0, 1) köşegendir ama tekildir.

? klasik
A = [2 0 0; 1 2 1; −1 0 1] matrisini köşegenleştiriniz.
= Özdeğerler: (2 − λ)²(1 − λ) ⇒ λ = 1, 2, 2. λ = 1: A − I = [1 0 0; 1 1 1; −1 0 0] ⇒ x = 0, z = −y ⇒ v₁ = (0, −1, 1). λ = 2: A − 2I = [0 0 0; 1 0 1; −1 0 −1] ⇒ x = −z, y serbest ⇒ v₂ = (0, 1, 0), v₃ = (−1, 0, 1). Üç bağımsız özvektör ⇒ P = [0 0 −1; −1 1 0; 1 0 1], D = diag(1, 2, 2). Kontrol: A(−1, 0, 1) = (−2, −1 + 1, 1 + 1) = (−2, 0, 2) = 2(−1, 0, 1) ✓. Puanlama: özdeğerler 2, öz uzaylar 5, P ve D 2, kontrol 1. {{neden: Determinantı ilk satırdan açarak karakteristik polinomu yaz ¦ Karakteristik polinomun köklerini özdeğer olarak oku ¦ Birinci özdeğer için homojen sistemin katsayı matrisini kur ¦ Homojen sistemden bileşenler arası bağıntıları çıkar ¦ Serbest değişkene değer vererek özvektör tabanını seç ¦ İkinci özdeğer için homojen sistemin katsayı matrisini kur ¦ Satırlardan x ile z ilişkisini ve serbest değişkeni belirle ¦ Serbest değişkenlere sırayla değer vererek iki bağımsız özvektör seç ¦ Toplam özvektör sayısı matris boyutuna eşit olduğundan köşegenleştirilebilir ¦ Özvektörleri P sütunlarına, karşılık gelen özdeğerleri D köşegenine yerleştir ¦ Özvektör eşitliğini matris çarpımıyla doğrula}}
> Çift özdeğer olmasına rağmen geometrik katlılık 2 olduğundan köşegenleştirilebilir.

? klasik
M = [1 1 0; 0 1 0; 0 0 2] matrisinin köşegenleştirilemez olduğunu gösteriniz.
= Üst üçgen ⇒ λ = 1 (cebirsel 2), λ = 2 (cebirsel 1). M − I = [0 1 0; 0 0 0; 0 0 1] rank 2 ⇒ dim E₁ = 3 − 2 = 1 < 2. Toplam bağımsız özvektör sayısı 1 + 1 = 2 < 3 ⇒ köşegenleştirilemez. Puanlama: özdeğerler 3, E₁ boyutu 5, sonuç 2. {{neden: Üst üçgen matrisin özdeğerleri doğrudan ana köşegen elemanlarıdır ¦ Köşegendeki tekrar sayılarından cebirsel katlılıkları belirle ¦ Tekrarlı özdeğer için katsayı matrisini yaz ve pivot sayısından rankı bul ¦ Rank-sıfırlık teoremiyle öz uzayın boyutunu bul ve cebirsel katlılıkla karşılaştır ¦ Geometrik katlılıkları toplayarak matris boyutuyla karşılaştır ¦ Yeterli bağımsız özvektör olmadığından sonucu belirt}}
> Sol üstteki [1 1; 0 1] bloğu "kayma" yapısıdır.

? klasik
a₀ = a₁ = 1 ve aₙ₊₁ = aₙ + 2aₙ₋₁ dizisinin genel terimini matris köşegenleştirmeyle bulunuz; a₆'yı formülle ve yinelemeyle hesaplayıp karşılaştırınız.
= (aₙ₊₁, aₙ) = A(aₙ, aₙ₋₁), A = [1 2; 1 0]. λ² − λ − 2 = 0 ⇒ λ = 2, −1. Genel terim aₙ = c₁2ⁿ + c₂(−1)ⁿ. a₀ = c₁ + c₂ = 1, a₁ = 2c₁ − c₂ = 1 ⇒ c₁ = 2/3, c₂ = 1/3 ⇒ aₙ = (2ⁿ⁺¹ + (−1)ⁿ)/3. a₆ = (128 + 1)/3 = 43. Yineleme: 1, 1, 3, 5, 11, 21, 43 ✓. Puanlama: matris 2, özdeğerler 2, formül 4, kontrol 2. {{neden: Yineleme bağıntısını matris-vektör çarpımı biçiminde yaz ¦ A matrisinin karakteristik denklemini kur ¦ Karakteristik denklemi çözerek özdeğerleri bul ¦ Farklı özdeğerlerin kuvvetlerinin doğrusal birleşimiyle genel terimi yaz ¦ Başlangıç koşullarını genel terimde yerine koyarak denklem sistemini kur ¦ Doğrusal sistemi çözerek sabit katsayıları bul ¦ Bulunan katsayıları genel terim formülünde yerine yaz ¦ Genel terimde n yerine istenen indisi koy}}
> Özdeğerler, karakteristik denklem r² = r + 2'nin kökleridir; Diferansiyel Denklemler'deki sabit katsayılı yöntemle aynı yapı.

? klasik
Bir sistem T = [0,9 0,2; 0,1 0,8] Markov matrisiyle gelişiyor. T'yi köşegenleştirip Tᵏ'nin k → ∞ limitini bulunuz; x₀ = (600, 400) için kararlı durumu yazınız.
= Özdeğerler 1 ve 0,7. λ = 1: (2, 1); λ = 0,7: T − 0,7I = [0,2 0,2; 0,1 0,1] ⇒ (1, −1). P = [2 1; 1 −1], P⁻¹ = (1/3)[1 1; 1 −2]. Tᵏ = P diag(1, 0,7ᵏ) P⁻¹ → P diag(1, 0) P⁻¹ = (1/3)[2 2; 1 1]. T^∞x₀ = (1/3)(2000, 1000) ≈ (666,7; 333,3). Puanlama: köşegenleştirme 5, limit 3, kararlı durum 2. {{neden: Karakteristik denklemden özdeğerleri ve ilk özdeğerin özvektörünü bul ¦ İkinci özdeğer için homojen sistemin katsayı matrisini kur ¦ Homojen sistemi çözerek ikinci özvektörü seç ¦ Özvektörlerden P matrisini kur ve tersini bul ¦ Köşegenleştirme kuvvet formülünde limit alarak limit matrisini bul ¦ Limit matrisini başlangıç vektörüyle çarparak kararlı durumu bul}}
> Limit matrisin her sütunu kararlı dağılımdır; başlangıçtan bağımsızdır.

? klasik
3x² + 2xy + 3y² = 8 eğrisini simetrik matris köşegenleştirmesiyle tanımlayınız (eksenler ve yarı eksen uzunlukları).
= xᵀAx, A = [3 1; 1 3]: λ = 4, v = (1, 1)/√2; λ = 2, v = (1, −1)/√2. Yeni koordinatlarda (u, v): 4u² + 2v² = 8 ⇒ u²/2 + v²/4 = 1: elips. (1, 1) doğrultusunda yarı eksen √2, (1, −1) doğrultusunda yarı eksen 2. Puanlama: matris 2, köşegenleştirme 4, elips yorumu 4. {{neden: Karesel formu simetrik matrisle yaz, ilk özdeğeri ve birim özvektörünü bul ¦ İkinci özdeğerin birim özvektörünü bul ¦ Ortogonal dönüşümle çapraz terimi yok edip özdeğerleri katsayı yaz ¦ İki tarafı sabit terime bölerek standart elips denklemine getir}}
> Asal eksenler teoremi: kuadratik formun karışık terimi, özvektörlere dönülerek yok edilir.

## zor

? coktan
A köşegenleştirilebilirse Aᵀ için hangisi doğrudur?
* Köşegenleştirilebilir
- Köşegenleştirilemez
- Aᵀ = A
- Aynı özvektörlere sahiptir
- Tekildir
> Aᵀ = (P⁻¹)ᵀDPᵀ. {{neden: Köşegenleştirme eşitliğinin devriğini alarak Aᵀ için köşegenleştirme kur}}

? coktan
A ve B aynı P ile köşegenleştirilebiliyorsa (A = PD₁P⁻¹, B = PD₂P⁻¹) hangisi doğrudur?
- AB = 0
* AB = BA
- A = B
- A + B = I
- AB tekildir
> Köşegen matrisler değişmelidir.

? coktan
A² = A (idempotent) olan bir matrisin köşegenleştirilmiş hâli nasıldır?
- Köşegenleştirilemez
- I
* Köşegeninde yalnız 0 ve 1 bulunan D
- 0
- Köşegeninde ±1 bulunan D
> İdempotentler köşegenleştirilebilir, özdeğerleri 0 ve 1.

? coktan
Fibonacci matrisi [1 1; 1 0]'ın büyük özdeğeri nedir?
- 2
- (1 − √5)/2
- √5
* (1 + √5)/2
- 1
> λ² − λ − 1 = 0; altın oran.

? coktan
A nilpotent (A² = 0) ve A ≠ 0 ise hangisi doğrudur?
- Köşegenleştirilebilir
- Tersinirdir
- Simetriktir
- Özdeğeri 1'dir
* Köşegenleştirilemez
> Köşegenleştirilebilseydi D = 0 ⇒ A = 0. {{neden: Nilpotent matrisin tüm özdeğerleri sıfır olduğundan D sıfır matrisidir ¦ Sıfır köşegen matrisiyle çarpım A matrisini sıfır yapar ve çelişki doğar}}

? dy
Ortogonal köşegenleştirilebilen (A = QDQᵀ) her matris simetriktir.
= doğru
> Aᵀ = (QDQᵀ)ᵀ = QDQᵀ = A. {{neden: Çarpımın devriği kuralını ve D köşegen olduğundan simetrisini kullan}}

? klasik
(a) A = QDQᵀ (Q ortogonal) ise A'nın simetrik olduğunu gösteriniz. (b) Sıfırdan farklı nilpotent bir A'nın (Aᵏ = 0) köşegenleştirilemeyeceğini gösteriniz.
= (a) Aᵀ = (QDQᵀ)ᵀ = (Qᵀ)ᵀDᵀQᵀ = QDQᵀ = A (D köşegen ⇒ Dᵀ = D). (b) Nilpotentin tüm özdeğerleri 0 (λᵏ = 0). Köşegenleştirilebilseydi D = 0 ⇒ A = P0P⁻¹ = 0, çelişki. Puanlama: (a) 5, (b) 5. {{neden: Çarpımın devriği kuralını uygula ve D simetrisini kullan ¦ Özdeğer eşitliğini k kez uygulayarak tüm özdeğerlerin sıfır olduğunu göster ¦ Tüm özdeğerler sıfır olduğundan köşegen matris sıfır olur ¦ Köşegenleştirme formülünde yerine koyarak sıfırdan farklılık varsayımıyla çelişki bul}}
> Spektral teoremin tersi de doğrudur: simetrik ⇔ ortogonal köşegenleştirilebilir.

? klasik
A = [2 1 1; 1 2 1; 1 1 2] simetrik matrisini ortogonal olarak köşegenleştiriniz.
= Özdeğerler: λ = 4 (v = (1, 1, 1)), λ = 1 çift (E₁ = {x + y + z = 0}). E₁ tabanı (1, −1, 0), (1, 1, −2) — birbirine dik seçildi: (1, −1, 0)·(1, 1, −2) = 0. Normalleştir: q₁ = (1, 1, 1)/√3, q₂ = (1, −1, 0)/√2, q₃ = (1, 1, −2)/√6. Q = [q₁ q₂ q₃], D = diag(4, 1, 1), A = QDQᵀ. Kontrol: Aq₃ ∝ A(1, 1, −2) = (1, 1, −2) ✓. Puanlama: özdeğerler 3, dik taban 4, Q ve D 3. {{neden: Karakteristik denklemden özdeğerleri ve karşılık gelen öz uzayları bul ¦ Çift özdeğerin öz uzayından iç çarpımı sıfır olan iki taban vektörü seç ¦ Her dik özvektörü kendi normuna bölerek birim vektör yap ¦ Birim özvektörleri Q sütunlarına, özdeğerleri D köşegenine yerleştir ¦ Özvektör eşitliğini matris çarpımıyla doğrula}}
> Çift özdeğerin öz uzayında dikliği sağlamak için Gram–Schmidt kullanılabilir (14. hafta).

? klasik
Fibonacci dizisi F₀ = 0, F₁ = 1, Fₙ₊₁ = Fₙ + Fₙ₋₁ için (a) (Fₙ₊₁, Fₙ) = Aⁿ(1, 0) olacak A matrisini yazınız, (b) özdeğerlerini bulunuz, (c) Fₙ₊₁/Fₙ oranının limitini özdeğerlerle açıklayınız. (d) A¹⁰'un (1, 2) elemanını belirtiniz.
= (a) A = [1 1; 1 0]: (Fₙ₊₁, Fₙ) = A(Fₙ, Fₙ₋₁), (F₁, F₀) = (1, 0). (b) λ² − λ − 1 = 0 ⇒ φ = (1 + √5)/2 ≈ 1,618, ψ = (1 − √5)/2 ≈ −0,618. (c) Fₙ = (φⁿ − ψⁿ)/√5; |ψ| < 1 ⇒ ψⁿ → 0 ⇒ Fₙ₊₁/Fₙ → φ. (d) Aⁿ = [Fₙ₊₁ Fₙ; Fₙ Fₙ₋₁] ⇒ A¹⁰ = [89 55; 55 34] ⇒ (1, 2) elemanı F₁₀ = 55. Puanlama: (a) 2, (b) 3, (c) 3, (d) 2. {{neden: Fibonacci yinelemesini matris çarpımı ve başlangıç vektörüyle ifade et ¦ A matrisinin karakteristik denklemini kur ¦ İkinci derece denklem formülüyle özdeğerleri bul ¦ Köşegenleştirme ve başlangıç koşullarıyla Binet genel terim formülünü yaz ¦ İkinci özdeğerin mutlak değerinin birden küçük olduğunu belirle ¦ Mutlak değeri birden küçük sayının yüksek kuvveti sıfıra gider ¦ Oranda baskın özdeğer φ kaldığından limit altın orana yaklaşır ¦ Matris kuvvetlerinin elemanlarını tümevarımla Fibonacci sayıları cinsinden yaz ¦ İlgili Fibonacci terimlerini matriste yerine yerleştir ¦ İstenen satır ve sütundaki elemanı matristen oku}}
> Baskın özdeğer, büyüme oranını belirler (ekonomi, nüfus, algoritma analizi).

? klasik
A ve B n × n, ikisi de köşegenleştirilebilir ve aynı özvektör tabanına sahipse (A = PD₁P⁻¹, B = PD₂P⁻¹) AB = BA olduğunu gösteriniz. A = [4 1; 2 3] ile değişmeli olan ve aynı P ile köşegenleşen bir B örneği veriniz.
= AB = PD₁P⁻¹PD₂P⁻¹ = PD₁D₂P⁻¹ = PD₂D₁P⁻¹ = BA (köşegen matrisler değişmelidir). Örnek: B = A² veya B = A + I ya da P diag(1, 0) P⁻¹ = [1 1; 1 −2] diag(1, 0) (1/3)[2 1; 1 −1] = (1/3)[2 1; 2 1]. Kontrol: A·B = (1/3)[10 5; 10 5], B·A = (1/3)[10 5; 10 5] ✓. Puanlama: ispat 5, örnek 4, kontrol 1. {{neden: Köşegenleştirmeleri yerine koy, P⁻¹P çarpımını sadeleştir ve köşegenlerin değişme özelliğini kullan ¦ Aynı P matrisini kullanarak farklı bir köşegen matrisle B oluştur ¦ İki çarpımın eşit olduğunu doğrudan matris çarpımıyla doğrula}}
> Kuantum mekaniğinde aynı anda ölçülebilen büyüklükler bu şekilde değişmeli operatörlerle temsil edilir.

? klasik
y' = Ay diferansiyel denklem sisteminde A = [4 1; 2 3] ve y(0) = (2, −1) ise y(t)'yi köşegenleştirmeyle bulunuz.
= A = PDP⁻¹, P = [1 1; 1 −2], D = diag(5, 2). y = Pz ⇒ z' = Dz ⇒ z₁ = c₁e⁵ᵗ, z₂ = c₂e²ᵗ. y(t) = c₁e⁵ᵗ(1, 1) + c₂e²ᵗ(1, −2). y(0) = (c₁ + c₂, c₁ − 2c₂) = (2, −1) ⇒ c₂ = 1, c₁ = 1. y(t) = (e⁵ᵗ + e²ᵗ, e⁵ᵗ − 2e²ᵗ). Kontrol: y₁' = 5e⁵ᵗ + 2e²ᵗ; 4y₁ + y₂ = 4e⁵ᵗ + 4e²ᵗ + e⁵ᵗ − 2e²ᵗ = 5e⁵ᵗ + 2e²ᵗ ✓. Puanlama: ayrıştırma 3, çözüm 4, başlangıç koşulu 2, kontrol 1. {{neden: A matrisini özdeğer ve özvektörleriyle köşegenleştir ¦ Sistemi ayrıştırmak için özvektör tabanına değişken değişimi yap ¦ Değişken değişimini diferansiyel denklemde yerine koyup P⁻¹ ile çarp ¦ Bağımsız birinci mertebe doğrusal denklemleri üstel fonksiyonla çöz ¦ P ile çarparak orijinal y(t) değişkenine geri dön ¦ Başlangıç koşulunu genel çözümde yerine koy ¦ İki bilinmeyenli doğrusal sistemi çözerek sabitleri bul ¦ Bulunan sabitleri genel çözümde yerine yaz ¦ İlk bileşenin türevini alarak denklemin sol tarafını bul ¦ Denklemin sağ tarafını yazarak sol tarafla eşitliğini doğrula}}
> Köşegenleştirme, birbirine bağlı denklemleri birbirinden bağımsız denklemlere ayırır.

## kolay

? klasik
Bir matrisin köşegenleştirilebilir olup olmadığını belirlemek için izlenecek adımları yazınız ve A = [1 2; 2 1] matrisine uygulayınız.
= Adımlar: (1) özdeğerleri bul, (2) her öz uzayın boyutunu bul, (3) toplam n bağımsız özvektör varsa P ve D'yi kur. A: λ² − 2λ − 3 = (λ − 3)(λ + 1) ⇒ λ = 3 (v = (1, 1)), λ = −1 (v = (1, −1)). İki farklı özdeğer ⇒ köşegenleştirilebilir: P = [1 1; 1 −1], D = diag(3, −1). Puanlama: adımlar 3, özdeğer/özvektör 5, P ve D 2. {{neden: Karakteristik polinomu bul ve çarpanlarına ayır ¦ Her özdeğer için homojen sistemi çözerek özvektörleri bul ¦ Farklı özdeğerlere karşılık gelen özvektörler doğrusal bağımsızdır ¦ Özvektörleri P sütunlarına, özdeğerleri D köşegenine yaz}}
> A simetrik olduğundan özvektörler diktir ve Q = P/√2 ortogonaldir.

## orta

? klasik
Özdeğerleri 2 ve 3, bunlara karşılık gelen özvektörleri sırasıyla (1, 1) ve (1, 2) olan 2 × 2 A matrisini bulunuz ve doğrulayınız.
= P = [1 1; 1 2], D = diag(2, 3), det P = 1 ⇒ P⁻¹ = [2 −1; −1 1]. A = PDP⁻¹ = [2 3; 2 6][2 −1; −1 1] = [1 1; −2 4]. Kontrol: A(1, 1) = (2, 2) = 2(1, 1) ✓; A(1, 2) = (3, 6) = 3(1, 2) ✓; tr A = 5 = 2 + 3, det A = 6 = 2·3 ✓. Puanlama: P ve D 2, P⁻¹ 2, çarpım 4, kontrol 2. {{neden: Özvektörlerden P, özdeğerlerden D matrisini kur ve determinantı bul ¦ İki çarpı iki matrisin ters formülünü uygula ¦ Köşegenleştirme formülünde matrisleri sırayla çarp ¦ İlk özvektör ve özdeğer koşulunu çarpımla doğrula ¦ İkinci özvektör ve özdeğer koşulunu çarpımla doğrula ¦ İzin özdeğer toplamına, determinantın özdeğer çarpımına eşitliğini kontrol et}}
> Köşegenleştirme tersine de kullanılır: istenen özdeğer ve özvektörlere sahip matris kurulabilir.

? klasik
E = [1 0 0; 1 2 0; 3 4 2] matrisinin köşegenleştirilebilir olup olmadığını belirleyiniz.
= Alt üçgen ⇒ özdeğerler 1 (cebirsel 1), 2 (cebirsel 2). λ = 2: E − 2I = [−1 0 0; 1 0 0; 3 4 0] ⇒ x = 0, 4y = 0 ⇒ y = 0, z serbest ⇒ E₂ = span{(0, 0, 1)}, geometrik katlılık 1 < 2. λ = 1: E − I = [0 0 0; 1 1 0; 3 4 1] ⇒ v = (1, −1, 1). Toplam 2 bağımsız özvektör < 3 ⇒ köşegenleştirilemez. Puanlama: özdeğerler 2, E₂ boyutu 5, sonuç 3. {{neden: Alt üçgen matrisin özdeğerleri doğrudan ana köşegen elemanlarıdır ¦ Köşegendeki tekrar sayılarından cebirsel katlılıkları yaz ¦ Tekrarlı özdeğer için homojen sistemin katsayı matrisini kur ¦ İlk ve son satır denklemlerinden değişken bağıntılarını çıkar ¦ Denklemleri çözerek serbest değişkeni belirle ¦ Öz uzay tabanını yaz ve geometrik katlılığı cebirsel katlılıkla karşılaştır ¦ Diğer özdeğer için katsayı matrisini kur ¦ Homojen sistemi çözerek özvektörü bul ¦ Bağımsız özvektör sayısını matris boyutuyla karşılaştır ¦ Yeterli bağımsız özvektör olmadığından sonucu belirt}}
> Çift özdeğerin geometrik katlılığı yalnızca rank(E − 2I) = 2 bulunarak da görülür.

## zor

? klasik
C = [6 −2; −2 3] simetrik matrisini ortogonal olarak köşegenleştiriniz ve 6x² − 4xy + 3y² = 14 eğrisinin türünü ve yarı eksenlerini belirleyiniz.
= λ² − 9λ + 14 = (λ − 2)(λ − 7). λ = 2: C − 2I = [4 −2; −2 1] ⇒ v = (1, 2). λ = 7: C − 7I = [−1 −2; −2 −4] ⇒ v = (−2, 1). Diklik: (1, 2)·(−2, 1) = 0 ✓. Q = (1/√5)[1 −2; 2 1], D = diag(2, 7). Yeni koordinatlarda 2u² + 7v² = 14 ⇒ u²/7 + v²/2 = 1: elips; (1, 2) doğrultusunda yarı eksen √7, (−2, 1) doğrultusunda √2. Puanlama: özdeğerler 3, özvektör ve Q 3, eğri yorumu 4. {{neden: Karakteristik polinomu bul ve çarpanlarına ayır ¦ İlk özdeğer için homojen sistemin katsayı matrisini kur ¦ Homojen sistemi çözerek ilk özvektörü seç ¦ İkinci özdeğer için homojen sistemin katsayı matrisini kur ¦ Homojen sistemi çözerek ikinci özvektörü seç ¦ İç çarpımla özvektörlerin dikliğini doğrula ¦ Özvektörleri birim yapıp Q sütunlarına, özdeğerleri D köşegenine yaz ¦ Ortogonal dönüşümle çapraz terimi kaldırıp özdeğerleri katsayı yaz ¦ İki tarafı sabit terime bölerek standart elips biçimine getir}}
> Özdeğerlerin ikisi de pozitif ⇒ elips (pozitif tanımlı form); işaretleri farklı olsaydı hiperbol olurdu.
