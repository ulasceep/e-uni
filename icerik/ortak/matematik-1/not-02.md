# Temel Fonksiyonlar

Kalkülüste karşına çıkacak her soru, birkaç temel fonksiyon ailesinin birleşiminden oluşur. Bu hafta bu aileleri
tek tek tanıyacak, grafiklerinin şeklini ezberlemek yerine **neden öyle olduğunu** göreceğiz ve bir grafiği kaydırıp
yansıtarak yeni grafikler üretmeyi öğreneceğiz. Limit ve türev haftalarında bu fonksiyonların davranışını bilmek işini çok kolaylaştırır.

## 1. Polinom fonksiyonlar

P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ biçimindeki fonksiyonlardır. **n** (en büyük üs) polinomun **derecesi**, aₙ **baş katsayısıdır**.

- Tanım kümesi her zaman **ℝ**'dir; grafik kopukluksuz ve köşesizdir.
- n. dereceden bir polinomun en fazla **n** reel kökü ve en fazla **n − 1** yerel ekstremumu (tepe ya da çukur noktası) vardır.
- **Uç davranış** (x → ±∞) yalnızca baş terime bağlıdır:

| Derece | Baş katsayı | x → −∞ | x → +∞ |
|---|---|---|---|
| Çift | pozitif | +∞ | +∞ |
| Çift | negatif | −∞ | −∞ |
| Tek | pozitif | −∞ | +∞ |
| Tek | negatif | +∞ | −∞ |

### Örnek

P(x) = −2x³ + 5x² + 1 → derece 3 (tek), baş katsayı −2 (negatif). x → +∞ iken P(x) → −∞, x → −∞ iken P(x) → +∞.

> 💡 Kökün **katlılığı** grafiğin o noktadaki davranışını belirler: tek katlı kökte grafik x eksenini **keser**, çift katlı kökte (ör. (x − 2)²) eksene **teğet olup geri döner**.

## 2. Rasyonel fonksiyonlar

R(x) = P(x) / Q(x) (P ve Q polinom). **Payda sıfır olamaz**, tanım kümesi Q(x) ≠ 0 olan x'lerdir.

- **Düşey asimptot:** Paydayı sıfır yapıp payı sıfır yapmayan x değerleri.
- **Delik (kaldırılabilir nokta):** Pay ve paydayı birlikte sıfırlayan, sadeleşen çarpan.
- **Yatay asimptot** (dereceleri karşılaştır, m = pay derecesi, n = payda derecesi):
  - m < n → y = 0 {{neden: Payın derecesi paydanınkinden küçük olduğundan yatay asimptot x eksenidir}}
  - m = n → y = (baş katsayılar oranı)
  - m = n + 1 → yatay yok, **eğik asimptot** var (polinom bölmesiyle bulunur)

### Örnek

R(x) = (x² − 1) / (x² − x) = (x − 1)(x + 1) / [x(x − 1)] {{neden: Payı iki kare farkıyla, paydayı ortak x paranteziyle çarpanlarına ayır}}

- x = 1'de pay ve payda birlikte sıfır → **delik** (sadeleşir: (x + 1)/x).
- x = 0'da yalnız payda sıfır → **düşey asimptot x = 0**.
- Dereceler eşit (2 ve 2), baş katsayılar 1/1 → **yatay asimptot y = 1**.

> ⚠️ Sadeleşen çarpan düşey asimptot vermez, delik verir. Sadeleştirmeden asimptot aramak en sık yapılan hatadır.

## 3. Üstel fonksiyonlar

f(x) = aˣ (a > 0, a ≠ 1). En önemlisi **eˣ** (e ≈ 2,71828). {{neden: -}}

- Tanım kümesi ℝ, değer kümesi **(0, ∞)**: üstel fonksiyon **asla sıfır ya da negatif olmaz**.
- Her zaman **(0, 1)** noktasından geçer (a⁰ = 1).
- a > 1 → artan (büyüme); 0 < a < 1 → azalan (sönüm).
- Yatay asimptot **y = 0**.

Üs kuralları: aˣ · aʸ = aˣ⁺ʸ, aˣ / aʸ = aˣ⁻ʸ, (aˣ)ʸ = aˣʸ, a⁻ˣ = 1/aˣ.

## 4. Logaritmik fonksiyonlar

**logₐ x**, aˣ'in ters fonksiyonudur: y = logₐ x ⇔ aʸ = x. **ln x = logₑ x** (doğal logaritma).

- Tanım kümesi **(0, ∞)**: logaritmanın içi **pozitif** olmalı.
- Değer kümesi ℝ; (1, 0) noktasından geçer; düşey asimptot **x = 0**.
- Grafiği, aˣ grafiğinin **y = x doğrusuna göre yansımasıdır**.

| Kural | Formül |
|---|---|
| Çarpım | ln(xy) = ln x + ln y |
| Bölüm | ln(x/y) = ln x − ln y |
| Üs | ln(xʳ) = r · ln x |
| Taban değiştirme | logₐ x = ln x / ln a |
| Ters ilişki | e^(ln x) = x (x > 0), ln(eˣ) = x |

### Örnek: üstel denklem

3 · e^(2x) = 12 ⇒ e^(2x) = 4 ⇒ 2x = ln 4 ⇒ **x = ln 2** (çünkü ln 4 = 2 ln 2). {{neden:  ¦ Üstel terimi yalnız bırakmak için iki tarafı katsayıya böl ¦ Üssü aşağı indirmek için iki tarafın doğal logaritmasını al ¦ İki tarafı x'in katsayısına böl}}

> ⚠️ ln(x + y) ≠ ln x + ln y ve ln x / ln y ≠ ln(x/y). Bu iki hata sınavlarda puan kaybettiren klasiklerdir.

## 5. Trigonometrik fonksiyonlar

Kalkülüste açılar **radyan** cinsindendir: π radyan = 180°.

| Fonksiyon | Tanım kümesi | Değer kümesi | Periyot |
|---|---|---|---|
| sin x | ℝ | [−1, 1] | 2π |
| cos x | ℝ | [−1, 1] | 2π |
| tan x = sin x / cos x | x ≠ π/2 + kπ | ℝ | π |
| cot x = cos x / sin x | x ≠ kπ | ℝ | π |

Mutlaka bilinmesi gereken değerler:

| x | 0 | π/6 | π/4 | π/3 | π/2 |
|---|---|---|---|---|---|
| sin x | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos x | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tan x | 0 | √3/3 | 1 | √3 | tanımsız |

Temel özdeşlikler: sin²x + cos²x = 1, 1 + tan²x = sec²x, sin 2x = 2 sin x cos x, cos 2x = cos²x − sin²x = 1 − 2 sin²x. {{neden: -}}

- sin x **tek** fonksiyondur (sin(−x) = −sin x), cos x **çift** fonksiyondur (cos(−x) = cos x).
- y = A sin(Bx) için **genlik |A|**, **periyot 2π / |B|**.

## 6. Ters trigonometrik fonksiyonlar

sin x tüm ℝ'de birebir olmadığı için tersini alabilmek adına tanım kümesi **kısıtlanır**:

| Fonksiyon | Tanım kümesi | Değer kümesi |
|---|---|---|
| arcsin x | [−1, 1] | [−π/2, π/2] |
| arccos x | [−1, 1] | [0, π] |
| arctan x | ℝ | (−π/2, π/2) |

### Örnek

- arcsin(1/2) = π/6 (çünkü sin(π/6) = 1/2 ve π/6 ∈ [−π/2, π/2]).
- arccos(−1/2) = **2π/3** (π − π/3; değer kümesi [0, π] olduğu için negatif açı yazılmaz).
- arctan(1) = π/4. {{neden: Tanjantı bire eşit olan esas aralıktaki açıyı seç}}

> ⚠️ arcsin(sin x) = x **yalnızca** x ∈ [−π/2, π/2] iken doğrudur. Örneğin arcsin(sin(5π/6)) = π/6, 5π/6 değil.

## 7. Grafik dönüşümleri

y = f(x) grafiğinden yeni grafikler:

| Dönüşüm | Etki |
|---|---|
| f(x) + c | c birim **yukarı** |
| f(x) − c | c birim **aşağı** |
| f(x − c) | c birim **sağa** |
| f(x + c) | c birim **sola** |
| −f(x) | x eksenine göre yansıma |
| f(−x) | y eksenine göre yansıma |
| a · f(x) (a > 1) | düşey **uzama** |
| f(ax) (a > 1) | yatay **sıkışma** (a kat) |
| \|f(x)\| | x ekseninin altı yukarı katlanır |

### Örnek

y = −(x − 2)² + 3 grafiği: y = x² parabolü **2 birim sağa** kaydırılır, **x eksenine göre yansıtılır** (aşağı açılır), **3 birim yukarı** taşınır. Tepe noktası **(2, 3)**.

> 💡 Parantez içi (x'e uygulanan) değişiklikler **ters yönde** çalışır: f(x − 2) sola değil **sağa** kayar. Dışarıdaki değişiklikler beklediğin yönde çalışır.

## Sınavda nasıl çıkar?

- Tanım kümesi bulma: kök içi ≥ 0, payda ≠ 0, logaritmanın içi > 0 koşullarını **birlikte** yaz ve kesiştir.
- Asimptot sorusu: önce sadeleştir, sonra dereceleri karşılaştır.
- Üstel/logaritmik denklem: iki tarafın da ln'ini al ya da tabanları eşitle.
- Ters trigonometrik değer: cevabın değer kümesinin içinde olup olmadığını kontrol et.
- Grafik dönüşümü: dönüşümleri sırayla uygula ve tepe/asimptot gibi özel noktaları takip et.
