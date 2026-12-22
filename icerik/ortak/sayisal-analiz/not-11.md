# Eğri Uydurma: En Küçük Kareler Regresyonu

Önceki iki haftada interpolasyon gördük: eğri her veri noktasından **tam olarak** geçiyordu. Bu, veriler kesin
(örneğin bir tablodan alınmış fonksiyon değerleri) olduğunda doğrudur. Deneysel ölçümlerde ise her değer **gürültü**
içerir. Gürültülü noktaların hepsinden geçen bir eğri, ölçüm hatasını da modele katar ve noktalar arasında anlamsız
salınımlar yapar. Bunun yerine verinin **genel eğilimini** yakalayan basit bir eğri ararız. Bu işleme **regresyon**
(eğri uydurma) denir ve en yaygın ölçüt **en küçük kareler**dir.

## 1. "En iyi" doğru nedir?

n veri noktası (xᵢ, yᵢ) ve y = a₀ + a₁x modeli için her noktadaki **artık** (kalıntı):

eᵢ = yᵢ − a₀ − a₁xᵢ {{neden: Her veri noktası için gözlenen ile tahmin arasındaki artığı tanımla}}

Olası ölçütler:

| Ölçüt | Sorun |
|---|---|
| Σeᵢ en küçük | Pozitif ve negatif hatalar birbirini götürür; sonsuz sayıda "en iyi" doğru vardır |
| Σ\|eᵢ\| en küçük | Çözüm tek olmayabilir; türev alınamadığından hesap zordur |
| max\|eᵢ\| en küçük (minimax) | Tek bir aykırı noktaya aşırı duyarlıdır |
| **Σeᵢ² en küçük** | Tek çözüm, kapalı formül, istatistiksel olarak anlamlı |

En küçük kareler ölçütü:

**Sr = Σ(yᵢ − a₀ − a₁xᵢ)² → en küçük**

## 2. Normal denklemler

Sr'nin a₀ ve a₁'e göre kısmi türevleri sıfıra eşitlenir:

- ∂Sr/∂a₀ = −2Σ(yᵢ − a₀ − a₁xᵢ) = 0 {{neden: Hata kareleri toplamının a₀ katsayısına göre kısmi türevini sıfıra eşitle}}
- ∂Sr/∂a₁ = −2Σ(yᵢ − a₀ − a₁xᵢ)xᵢ = 0 {{neden: Hata kareleri toplamının a₁ katsayısına göre kısmi türevini sıfıra eşitle}}

Düzenlenince **normal denklemler**:

- n·a₀ + (Σxᵢ)a₁ = Σyᵢ {{neden: İlk türev denklemini düzenleyip birinci normal denklemi elde et}}
- (Σxᵢ)a₀ + (Σxᵢ²)a₁ = Σxᵢyᵢ {{neden: İkinci türev denklemini düzenleyip ikinci normal denklemi elde et}}

Çözüm:

**a₁ = (nΣxᵢyᵢ − ΣxᵢΣyᵢ)/(nΣxᵢ² − (Σxᵢ)²)**, **a₀ = ȳ − a₁x̄** {{neden: Normal denklemler sistemini çözerek eğim ve kesişim formüllerini yaz}}

İkinci formül, en küçük kareler doğrusunun her zaman **(x̄, ȳ) ortalama noktasından** geçtiğini gösterir. Ayrıca birinci
normal denklem Σeᵢ = 0 demektir: artıkların toplamı sıfırdır.

### Çözümlü örnek

| xᵢ | yᵢ | xᵢ² | xᵢyᵢ |
|---|---|---|---|
| 1 | 0,5 | 1 | 0,5 |
| 2 | 2,5 | 4 | 5,0 |
| 3 | 2,0 | 9 | 6,0 |
| 4 | 4,0 | 16 | 16,0 |
| 5 | 3,5 | 25 | 17,5 |
| 6 | 6,0 | 36 | 36,0 |
| 7 | 5,5 | 49 | 38,5 |
| **Σ = 28** | **24** | **140** | **119,5** |

n = 7, x̄ = 4, ȳ = 24/7 = 3,428571. {{neden: Veri sayısı ile x ve y ortalamalarını belirle}}

a₁ = (7·119,5 − 28·24)/(7·140 − 28²) = (836,5 − 672)/(980 − 784) = 164,5/196 = **0,8392857** {{neden: Tablo toplamlarını eğim formülünde yerine koy}}

a₀ = 3,428571 − 0,8392857·4 = **0,0714286** {{neden: Bulunan eğim ve ortalamalarla kesişim katsayısı a₀ değerini belirle}}

Model: **y = 0,07143 + 0,83929x**

## 3. Uyumun niceliği: Sr, St, r² ve standart hata

- **St = Σ(yᵢ − ȳ)²**: veri ortalama etrafında ne kadar dağılmış (model yokken toplam hata)
- **Sr = Σeᵢ²**: model uydurulduktan sonra kalan hata
- **Belirlilik katsayısı**: **r² = (St − Sr)/St** {{neden: -}}
- **Korelasyon katsayısı**: r = √r² (işareti eğimin işaretiyle aynı)
- **Tahminin standart hatası**: **s_y/x = √(Sr/(n − 2))** {{neden: -}}
- **Standart sapma**: s_y = √(St/(n − 1)) {{neden: -}}

n − 2 paydası, iki parametre (a₀, a₁) tahmin edildiği için iki serbestlik derecesinin kullanılmasından gelir.

Örnek için:

| Büyüklük | Değer |
|---|---|
| St | 22,7143 |
| Sr | 2,9911 |
| r² | (22,7143 − 2,9911)/22,7143 = 0,868 |
| r | 0,932 |
| s_y | √(22,7143/6) = 1,9457 |
| s_y/x | √(2,9911/5) = 0,7734 |

**Yorum**: Doğrusal model, y'deki toplam değişkenliğin %86,8'ini açıklamaktadır. s_y/x < s_y olduğundan model,
yalnızca ortalamayı kullanmaktan daha iyidir.

### r² neyi söylemez?

- r² yüksek olması modelin **doğru** olduğunu kanıtlamaz. Eğrisel bir veriye doğru uydurmak da yüksek r² verebilir;
  artıklar sistematik bir desen (önce pozitif, sonra negatif, sonra pozitif) gösteriyorsa model biçimi yanlıştır.
- r² = 1 tüm noktaların modelin üzerinde olduğunu, r² = 0 modelin ortalamadan daha iyi olmadığını gösterir.
- Her zaman **artık grafiği** çizilmelidir: iyi bir modelde artıklar sıfır etrafında rastgele dağılır.

Örnekteki artıklar: −0,41; 0,75; −0,59; 0,57; −0,77; 0,89; −0,45. İşaretler düzenli değişiyor ama büyüklükte belirgin bir
eğilim yok; doğrusal model kabul edilebilir.

### Küçük bir örneğin baştan sona çözümü

Veri: (1, 2), (2, 3), (3, 5), (4, 6).

1. Toplamlar: n = 4, Σx = 10, Σy = 16, Σx² = 30, Σxy = 2 + 6 + 15 + 24 = 47. {{neden: -}}
2. Eğim: a₁ = (4·47 − 10·16)/(4·30 − 100) = (188 − 160)/20 = **1,4**. {{neden: Toplamları en küçük kareler eğim formülünde yerine koy}}
3. Kesişim: a₀ = 16/4 − 1,4·10/4 = 4 − 3,5 = **0,5**. Model y = 0,5 + 1,4x. {{neden: Ortalamaları ve eğimi kesişim formülünde yerine koy ¦ Bulunan katsayılarla doğrusal regresyon denklemini yaz}}
4. Tahminler: 1,9; 3,3; 4,7; 6,1. Artıklar: 0,1; −0,3; 0,3; −0,1 (toplamı 0).
5. Sr = 0,01 + 0,09 + 0,09 + 0,01 = **0,20**; ȳ = 4 ⇒ St = 4 + 1 + 1 + 4 = **10**. {{neden: Model artıklarının karelerini toplayarak Sr değerini elde et ¦ Gözlenen y değerlerinin ortalamasını al ¦ Ortalamadan sapmaların karelerini toplayarak St değerini elde et}}
6. r² = (10 − 0,2)/10 = **0,98**; s_y/x = √(0,2/2) = **0,3162**. {{neden: Sr ve St değerleriyle belirlilik katsayısını belirle ¦ Serbestlik derecesine bölüp karekök alarak standart hatayı belirle}}

### Orijinden geçen doğru

Fiziksel olarak x = 0'da y = 0 olması gerekiyorsa (örneğin Hooke yasası F = kx) model y = a·x seçilir. Tek normal
denklem: a = Σxᵢyᵢ/Σxᵢ². Yukarıdaki veri için a = 47/30 = 1,5667. Bu durumda artıkların toplamı genellikle sıfır olmaz ve
r² formülü yorumlanırken dikkatli olunmalıdır. {{neden:  ¦ Önceki toplamları orijinden geçen doğru formülünde yerine koy}}

### Aykırı değerler

En küçük kareler hataların **karesini** kullandığı için büyük bir artık, toplamda çok ağır basar. Tek bir hatalı ölçüm
doğrunun eğimini belirgin biçimde değiştirebilir. Bu yüzden uydurmadan sonra artıkları incelemek, s_y/x'in iki-üç katından
büyük artığa sahip noktaları ayrıca kontrol etmek iyi bir uygulamadır. Aykırı nokta gerçekten hatalıysa çıkarılır;
gerçek bir olguysa model yeniden düşünülür.

## 4. Doğrusal olmayan ilişkilerin doğrusallaştırılması

Birçok fiziksel ilişki doğrusal değildir ama uygun bir dönüşümle doğrusal hâle getirilebilir.

| Model | Dönüşüm | Doğrusal biçim | Katsayılar |
|---|---|---|---|
| Üstel: y = αe^(βx) | ln y | ln y = ln α + βx | eğim β, kesişim ln α |
| Kuvvet: y = αx^β | log y, log x | log y = log α + β log x | eğim β, kesişim log α |
| Doyum: y = αx/(β + x) | 1/y, 1/x | 1/y = 1/α + (β/α)(1/x) | kesişim 1/α, eğim β/α |

### Üstel model örneği

x = 0, 1, 2, 3, 4 ve y = 1,0; 1,6; 2,8; 4,4; 7,6. Y = ln y değerleri: 0; 0,4700; 1,0296; 1,4816; 2,0281. {{neden:  ¦ Üstel modeli doğrusallaştırmak için y değerlerinin doğal logaritmasını al}}

(x, Y) çiftlerine doğru uydurulur: eğim **β = 0,5068**, kesişim ln α = −0,01170 ⇒ **α = 0,9884**. {{neden:  ¦ Kesişim değerinin üstelini alarak özgün α katsayısına dön}}

Model: y = 0,9884·e^(0,5068x). x = 2,5 için tahmin: 0,9884·e^1,267 = **3,509**. {{neden: Bulunan α ve β parametreleriyle üstel modeli yaz ¦ İstenen x değerini üstel modelde yerine koy}}

### Kuvvet modeli örneği

x = 1, 2, 3, 4, 5 ve y = 0,5; 1,7; 3,4; 5,7; 8,4. log₁₀ x ve log₁₀ y'ye doğru uydurulunca eğim **β = 1,7517**, kesişim
−0,3002 ⇒ **α = 10^(−0,3002) = 0,5009**. Model y = 0,5009·x^1,7517; x = 2,5'te 2,494. {{neden: Onluk tabanda üstel alarak kesişimden α katsayısına geç ¦ Bulunan katsayılarla kuvvet modelini yaz ¦ İstenen x değerini kuvvet modelinde yerine koy}}

### Doyum (Michaelis–Menten tipi) modeli örneği

x = 1, 2, 4, 8 ve y = 0,5; 0,8; 1,1; 1,3. 1/x ve 1/y'ye doğru uydurulur: kesişim 0,56605, eğim 1,42086.

α = 1/0,56605 = **1,767**; β = 1,42086·1,767 = **2,510**. Model y = 1,767x/(2,510 + x). x büyüdükçe y, α = 1,767
değerine yaklaşır (doyum). {{neden: Doğrusallaştırılmış kesişimin tersini alarak α parametresini elde et ¦ Eğim ile α değerini çarparak β parametresini elde et ¦ }}

### Uyarı: dönüşümün bedeli

Doğrusallaştırılmış uydurma, hataların karesini **dönüştürülmüş uzayda** (örneğin ln y) en küçük yapar, orijinal y
uzayında değil. Bu, küçük y değerlerine görece fazla ağırlık verir. Yüksek doğruluk gerektiğinde dönüşümle bulunan
katsayılar başlangıç tahmini olarak kullanılır ve orijinal model **doğrusal olmayan regresyon** (Gauss–Newton gibi
iteratif yöntemler) ile iyileştirilir.

## 5. Polinom regresyonu

Veri eğrisel ise y = a₀ + a₁x + a₂x² modeli uydurulabilir. Sr = Σ(yᵢ − a₀ − a₁xᵢ − a₂xᵢ²)²'nin üç katsayıya göre
türevleri sıfırlanınca: {{neden: -}}

- n·a₀ + (Σxᵢ)a₁ + (Σxᵢ²)a₂ = Σyᵢ {{neden: a₀ katsayısına göre türevden birinci normal denklemi yaz}}
- (Σxᵢ)a₀ + (Σxᵢ²)a₁ + (Σxᵢ³)a₂ = Σxᵢyᵢ {{neden: a₁ katsayısına göre türevden ikinci normal denklemi yaz}}
- (Σxᵢ²)a₀ + (Σxᵢ³)a₁ + (Σxᵢ⁴)a₂ = Σxᵢ²yᵢ {{neden: a₂ katsayısına göre türevden üçüncü normal denklemi yaz}}

m. dereceden polinom için (m + 1)×(m + 1) simetrik sistem oluşur ve 6. haftadaki yöntemlerle çözülür.

**Örnek.** x = 0, 1, 2, 3, 4, 5; y = 2,1; 7,7; 13,6; 27,2; 40,9; 61,1. {{neden: -}}

Toplamlar: n = 6, Σx = 15, Σx² = 55, Σx³ = 225, Σx⁴ = 979, Σy = 152,6, Σxy = 585,6, Σx²y = 2488,8.

| 6 | 15 | 55 | \| | 152,6 |
|---|---|---|---|---|
| 15 | 55 | 225 | \| | 585,6 |
| 55 | 225 | 979 | \| | 2488,8 |

Çözüm: a₀ = **2,4786**, a₁ = **2,3593**, a₂ = **1,8607**. {{neden: Üç bilinmeyenli normal denklemler sistemini çöz}}

Sr = 3,7466; St = 2513,39; r² = **0,99851**; s_y/x = √(Sr/(n − 3)) = √(3,7466/3) = **1,1175**. {{neden: Polinom artıklarının karelerini topla ¦ Ortalamadan sapmaların karelerini topla ¦ Sr ve St ile belirlilik katsayısını belirle ¦ Üç parametre için serbestlik derecesiyle standart hatayı belirle}}

Polinomda m + 1 parametre tahmin edildiği için standart hatanın paydası **n − (m + 1)** olur.

**Dikkat**: Polinom derecesi gereğinden fazla artırılırsa model gürültüyü uydurmaya başlar; derece n − 1'e ulaştığında
regresyon interpolasyona dönüşür. Ayrıca yüksek dereceli normal denklemler **kötü koşulludur** (Hilbert matrisine benzer
yapı, 7. hafta), bu yüzden pratikte 3–4'ten büyük derece nadiren kullanılır.

## 6. Çoklu doğrusal regresyon

y iki bağımsız değişkene bağlıysa: y = a₀ + a₁x₁ + a₂x₂. Normal denklemler:

- n·a₀ + (Σx₁)a₁ + (Σx₂)a₂ = Σy {{neden: a₀ için birinci çoklu regresyon normal denklemini yaz}}
- (Σx₁)a₀ + (Σx₁²)a₁ + (Σx₁x₂)a₂ = Σx₁y {{neden: a₁ için ikinci çoklu regresyon normal denklemini yaz}}
- (Σx₂)a₀ + (Σx₁x₂)a₁ + (Σx₂²)a₂ = Σx₂y {{neden: a₂ için üçüncü çoklu regresyon normal denklemini yaz}}

**Örnek.** x₁ = 0; 2; 2,5; 1; 4; 7, x₂ = 0; 1; 2; 3; 6; 2, y = 5; 10; 9; 0; 3; 27. {{neden: -}}

| 6 | 16,5 | 14 | \| | 54 |
|---|---|---|---|---|
| 16,5 | 76,25 | 48 | \| | 243,5 |
| 14 | 48 | 54 | \| | 100 |

Çözüm: a₀ = 5, a₁ = 4, a₂ = −3. Veri tam olarak y = 5 + 4x₁ − 3x₂ düzleminden üretildiği için Sr = 0'dır.

Kuvvet modeli y = a₀x₁^(a₁)x₂^(a₂) de logaritma alınarak çoklu doğrusal regresyona dönüştürülür.

## 7. Genel doğrusal en küçük kareler

Yukarıdaki tüm modeller **katsayılara göre doğrusaldır**:

y = a₀z₀ + a₁z₁ + … + aₘzₘ + e {{neden: Genel doğrusal regresyon modelini taban fonksiyonları zᵢ cinsinden yaz}}

Burada zⱼ, x'in herhangi bir fonksiyonu olabilir (1, x, x², sin x, x₁, x₂…). n veri için Z matrisi (n × (m + 1))
kurulursa:

**ZᵀZ·a = Zᵀy** {{neden: Matris biçiminde genel normal denklemler sistemini yaz}}

Bu, tüm normal denklemlerin matris biçimidir. ZᵀZ simetrik ve (sütunlar bağımsızsa) pozitif tanımlıdır, dolayısıyla
Cholesky ile çözülebilir. Daha kararlı alternatifler QR ayrışımı ve tekil değer ayrışımıdır (SVD); bunlar koşul sayısının
karesini almaz.

"Doğrusal" kelimesi modelin x'e göre değil **katsayılara göre** doğrusal olmasını ifade eder. y = a₀ + a₁ sin x
doğrusal en küçük karelerle çözülür; y = a₀(1 − e^(−a₁x)) ise çözülemez, iteratif yöntem gerekir. {{neden: -}}

## 8. İnterpolasyon mu, regresyon mu?

| Özellik | İnterpolasyon | Regresyon |
|---|---|---|
| Veri türü | Kesin değerler (tablo, hesap) | Gürültülü ölçümler |
| Eğri noktalardan geçer mi? | Evet, tam olarak | Hayır, eğilimi izler |
| Parametre sayısı | Nokta sayısına eşit | Genellikle nokta sayısından çok az |
| Hata ölçütü | Düğümlerde sıfır hata | Σeᵢ² en küçük |
| Tipik kullanım | Tablo arası değer okuma | Deney verisinden model kurma |

Gürültülü veriye yüksek dereceli interpolasyon polinomu uydurmak, Runge olgusuna benzer salınımlara ve gürültünün
modele işlemesine yol açar. Kesin tablo verisine regresyon uygulamak ise gereksiz bilgi kaybıdır.

## 9. Uygulama adımları

1. Veriyi çiz; eğilimin biçimini (doğru, üstel, kuvvet, doyum, eğrisel) gözle belirle.
2. Gerekirse dönüşüm uygula ya da model fonksiyonlarını (zⱼ) seç.
3. Toplamları hesapla, normal denklemleri kur ve çöz.
4. Sr, St, r² ve s_y/x'i hesapla.
5. Artıkları incele; sistematik desen varsa modeli değiştir.
6. Dönüşüm kullandıysan katsayıları orijinal modele geri çevir.

## Özet

- Regresyon gürültülü veride eğilimi yakalar; eğri noktalardan geçmek zorunda değildir.
- Doğru için: a₁ = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²), a₀ = ȳ − a₁x̄; doğru (x̄, ȳ)'den geçer ve Σeᵢ = 0. {{neden: -}}
- r² = (St − Sr)/St; s_y/x = √(Sr/(n − 2)); polinomda payda n − (m + 1). {{neden: -}}
- Üstel → ln y; kuvvet → log y ve log x; doyum → 1/y ve 1/x. Dönüşüm hatayı dönüştürülmüş uzayda küçültür.
- Polinom ve çoklu regresyon simetrik normal denklemlere yol açar; matris biçimi ZᵀZa = Zᵀy.
- Yüksek r² tek başına yeterli değildir; artık analizi yapılmalıdır.

## Sınavda nasıl çıkar?

- Tablo ile Σ'leri hesaplayıp doğru denklemini bulma, r² ve s_y/x hesaplama.
- Üstel, kuvvet ya da doyum modelini doğrusallaştırıp katsayıları geri çevirme.
- İkinci derece polinom için normal denklemleri kurma.
- r², artık deseni ve interpolasyon–regresyon farkı üzerine yorum soruları.
