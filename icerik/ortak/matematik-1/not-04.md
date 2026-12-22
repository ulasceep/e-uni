# Tek Taraflı Limitler ve Süreklilik

Geçen hafta limitin bir noktaya "her iki yandan" yaklaşırken ne olduğunu sorduğunu gördük. Bu hafta yaklaşma yönünü ayıracak,
sonsuzla ilgili limitleri inceleyecek ve bunları kullanarak **asimptotları** ve **sürekliliği** tanımlayacağız.
Sürekliliğin en güçlü sonucu olan **ara değer teoremi** de bu haftanın konusu.

## 1. Sağdan ve soldan limit

- **Sağdan limit** lim (x → a⁺) f(x): x, a'ya **a'dan büyük** değerlerle yaklaşır.
- **Soldan limit** lim (x → a⁻) f(x): x, a'ya **a'dan küçük** değerlerle yaklaşır.

**Temel kural:** lim (x → a) f(x) = L ⇔ sağdan limit = soldan limit = L.

### Örnek: parçalı fonksiyon

f(x) = x + 1 (x < 2) ve f(x) = 5 − x (x ≥ 2)

- Soldan: lim (x → 2⁻) (x + 1) = 3
- Sağdan: lim (x → 2⁺) (5 − x) = 3
- İkisi eşit ⇒ lim (x → 2) f(x) = **3** {{neden: Sağdan ve soldan limitleri karşılaştır ¦ Sağ ve sol limit eşit olduğundan limit bu ortak değerdir}}

### Örnek: mutlak değer

lim (x → 0) |x|/x:

- x > 0 iken |x| = x ⇒ sağdan limit **1** {{neden: Pozitif x için mutlak değer tanımını uygula ¦ Mutlak değer yerine x yazıp sadeleştirerek limiti al}}
- x < 0 iken |x| = −x ⇒ soldan limit **−1** {{neden: Negatif x için mutlak değer tanımını uygula ¦ Mutlak değer yerine eksilisini koyup sadeleştirerek limiti al}}
- Farklı ⇒ **limit yoktur**.

> 💡 Mutlak değer, tam sayı (taban) fonksiyonu ⌊x⌋ ve parçalı fonksiyonlarda sınır noktasında **her zaman** iki tarafı ayrı hesapla.

## 2. Sonsuz limitler

Yerine koyunca **sıfır olmayan sayı / 0** çıkıyorsa fonksiyon ±∞'a gider. İşareti belirlemek için paydanın o taraftaki işaretine bak.

### Örnek

lim (x → 3⁺) 1/(x − 3): x biraz büyük ⇒ x − 3 küçük pozitif ⇒ **+∞**
lim (x → 3⁻) 1/(x − 3): x − 3 küçük negatif ⇒ **−∞**

lim (x → 0) 1/x² = **+∞** (her iki tarafta payda pozitif).

> ⚠️ "Limit ∞" demek limit **var** demek değildir; sonsuzluk bir sayı değildir. Bu yazım, fonksiyonun sınırsız büyüdüğünü anlatır.

## 3. Sonsuzda limit

x → ±∞ iken rasyonel fonksiyonlarda **pay ve paydayı paydanın en büyük üslü x'ine böl**:

lim (x → ∞) (3x² − x)/(2x² + 5) = lim (3 − 1/x)/(2 + 5/x²) = **3/2** {{neden: Pay ve paydayı en yüksek x kuvvetine böl, sonsuzda sıfırlanan terimleri at}}

Kısa yol (m = pay derecesi, n = payda derecesi):

| Durum | Sonuç |
|---|---|
| m < n | 0 |
| m = n | baş katsayılar oranı |
| m > n | ±∞ (işarete bak) |

### Köklü ifadeler

lim (x → ∞) (√(x² + 4x) − x): ∞ − ∞ belirsizliği ⇒ eşlenikle çarp:

= lim 4x / (√(x² + 4x) + x) = lim 4 / (√(1 + 4/x) + 1) = **2** {{neden: Eşlenikle çarpıp pay ve paydayı x'e böl, sonra sonsuzda limiti al}}

> ⚠️ x → −∞ iken √(x²) = |x| = **−x**'tir. Kökten x çıkarırken işareti unutma.

## 4. Asimptotlar

| Tür | Koşul |
|---|---|
| Düşey asimptot x = a | lim (x → a⁺ veya a⁻) f(x) = ±∞ |
| Yatay asimptot y = L | lim (x → ∞ veya −∞) f(x) = L |
| Eğik asimptot y = mx + n | m = lim f(x)/x, n = lim [f(x) − mx] |

### Örnek

f(x) = (2x² + 3)/(x − 1) {{neden: -}}

- x = 1'de payda 0, pay 5 ⇒ **düşey asimptot x = 1** {{neden: Paydayı sıfırlayan noktada payın sıfırdan farklı olduğunu kontrol et ¦ Pay sıfırdan farklı ve payda sıfır olduğundan limit sonsuza gider}}
- Pay derecesi bir fazla ⇒ eğik asimptot: polinom bölmesi 2x² + 3 = (x − 1)(2x + 2) + 5 ⇒ **y = 2x + 2** {{neden: Pay ve payda polinomlarının derecelerini karşılaştır ¦ Payı paydaya bölerek ifadeyi bölüm ve kalan olarak ayır ¦ Sonsuzda kalan terimi sıfıra gittiğinden bölüm doğrusu eğik asimptot olur}}

## 5. Süreklilik

f fonksiyonu x = a'da **süreklidir** ⇔ şu üç koşul birlikte sağlanır:

1. f(a) tanımlıdır.
2. lim (x → a) f(x) vardır.
3. lim (x → a) f(x) = f(a). {{neden: -}}

### Süreksizlik türleri

| Tür | Ne olur? | Örnek |
|---|---|---|
| Kaldırılabilir | Limit var ama f(a)'ya eşit değil ya da f(a) yok | (x² − 1)/(x − 1), x = 1 |
| Sıçrama | Sağ ve sol limitler sonlu ama farklı | ⌊x⌋, tam sayılarda |
| Sonsuz | En az bir tek taraflı limit ±∞ | 1/x, x = 0 |
| Salınım | Limit salınım nedeniyle yok | sin(1/x), x = 0 |

### Örnek: süreklilik için parametre bulma

f(x) = x² + k (x < 1) ve f(x) = 3x − 1 (x ≥ 1) fonksiyonunun sürekli olması için:

soldan limit = 1 + k, sağdan limit = f(1) = 2 ⇒ 1 + k = 2 ⇒ **k = 1** {{neden: Sınır noktasında sağdan, soldan limitleri ve fonksiyon değerini belirle ¦ Süreklilik koşulu gereği soldan ve sağdan limitleri eşitle ¦ Kurulan doğrusal denklemden k bilinmeyenini yalnız bırak}}

> 💡 Parçalı fonksiyonda süreklilik sorusu = sınır noktasında **iki parçanın değerlerini eşitle**.

## 6. Ara değer teoremi (ADT)

f, **[a, b] kapalı aralığında sürekli** ve N sayısı f(a) ile f(b) arasında ise, (a, b) içinde **f(c) = N** olacak şekilde en az bir c vardır.

**En çok kullanılan hali (kök varlığı):** f, [a, b]'de sürekli ve f(a) ile f(b) **zıt işaretliyse**, (a, b)'de en az bir kök vardır.

### Örnek

f(x) = x³ + x − 1 için f(0) = −1 < 0, f(1) = 1 > 0. f polinom olduğundan süreklidir ⇒ (0, 1) aralığında **en az bir kök vardır**. {{neden: Uç noktalarda zıt işaretlilik ve aralıkta süreklilik koşullarını doğrula ¦ Ara değer teoremini uygula: sürekli fonksiyon zıt işaretler arasında sıfırlanır}}

> ⚠️ ADT kökün **var olduğunu** söyler, **kaç tane** olduğunu ya da **nerede** olduğunu söylemez. Süreklilik şartı olmadan teorem uygulanamaz:
> 1/x için f(−1) = −1, f(1) = 1 ama arada kök yoktur, çünkü x = 0'da süreksizdir.

## Sınavda nasıl çıkar?

- Parçalı / mutlak değerli fonksiyonda limit: sağ ve sol limiti ayrı hesapla.
- Asimptot: payda sıfırı (düşey), x → ±∞ limiti (yatay), polinom bölmesi (eğik).
- Süreklilik: üç koşulu yaz; parametre sorusunda sınır değerlerini eşitle.
- ADT: süreklilik + işaret değişimi ⇒ kök vardır; kanıt sorusunda bu iki şartı açıkça yaz.
