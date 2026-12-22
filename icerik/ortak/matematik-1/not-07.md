# Vize Tekrarı

Bu hafta yeni konu yok: ilk altı haftayı vizeye hazır olacak şekilde **tek sayfada** topluyoruz. Her bölümde önce mutlaka
bilmen gerekenler, sonra en çok yapılan hatalar var. En sonda vizede en sık çıkan soru tiplerini ve çözüm sırasını bulacaksın.
Bu haftanın testleri ilk altı haftanın karışık sorularından oluşur; gerçek vize gibi çözmeye çalış.

## 1. Fonksiyonlar (1–2. haftalar)

**Tanım kümesi bulma kontrol listesi:**

| İfade | Şart |
|---|---|
| Payda | ≠ 0 |
| Çift dereceli kök | içi ≥ 0 |
| Logaritma | içi > 0 |
| arcsin, arccos | içi [−1, 1] aralığında |

Bütün şartları yaz, **kesişimini** al.

**Bileşke ve ters:**

- (f ∘ g)(x) = f(g(x)): önce g, sonra f uygulanır. Tanım kümesi: g'nin tanım kümesinde olup g(x)'i f'nin tanım kümesine düşüren x'ler.
- Ters fonksiyon: y = f(x)'te x'i yalnız bırak, x ile y'nin yerini değiştir. Yalnızca **birebir** fonksiyonların tersi vardır.

**Tek / çift:** f(−x) = f(x) ⇒ çift (y eksenine simetrik); f(−x) = −f(x) ⇒ tek (orijine simetrik). {{neden: Çift fonksiyon olma koşulunu verir ¦ İkinci eşitlik tek fonksiyon olma koşulunu verir ¦ }}

**Logaritma ve üstel:** ln(ab) = ln a + ln b, ln(aʳ) = r ln a, e^(ln x) = x. Üstel ifade **hiçbir zaman sıfır ya da negatif olmaz**.

> ⚠️ Sık hata: ln(a + b) = ln a + ln b yazmak; arcsin/arccos cevabını değer kümesinin dışında vermek.

## 2. Limit (3. hafta)

**Çözüm sırası:**

1. Yerine koy. Sayı çıkarsa bitti.
2. **0/0** ⇒ çarpanlara ayır / eşlenikle çarp / payda eşitle.
3. Trigonometrik ⇒ sin(ax)/x → a, (1 − cos x)/x² → 1/2 kalıplarına benzet.
4. Salınan × sıfıra giden ⇒ sandviç teoremi ⇒ 0.

| Mutlaka bil (x → 0) | Değer |
|---|---|
| sin x / x | 1 |
| tan x / x | 1 |
| (1 − cos x) / x | 0 |
| (1 − cos x) / x² | 1/2 |

## 3. Tek taraflı limit, sonsuzluk, süreklilik (4. hafta)

- Parçalı / mutlak değer / taban fonksiyonu ⇒ sağ ve sol limiti **ayrı** hesapla.
- **Sayı / 0** ⇒ ±∞; işareti paydanın o taraftaki işaretinden bul.
- x → ±∞ rasyonel: dereceleri karşılaştır. ∞ − ∞ köklü ifade ⇒ eşlenik.
- x → −∞ iken √(x²) = −x.

**Süreklilik:** f(a) tanımlı + limit var + limit = f(a). Parametre sorusu ⇒ sınır noktasında iki parçayı eşitle. {{neden:  ¦ Süreklilik tanımı gereği tek taraflı limitler aynı olmalı}}

**Ara değer teoremi:** [a, b]'de **sürekli** ve f(a), f(b) **zıt işaretli** ⇒ (a, b)'de en az bir kök.

## 4. Türev tanımı ve kuralları (5. hafta)

- Tanım: f′(x) = lim (h → 0) [f(x + h) − f(x)]/h
- Teğet: y − f(a) = f′(a)(x − a); normal doğrunun eğimi −1/f′(a)
- Türevlenebilir ⇒ sürekli (tersi her zaman doğru değil: |x| örneği)

| Kural | Formül |
|---|---|
| Kuvvet | (xⁿ)′ = n xⁿ⁻¹ |
| Çarpım | (fg)′ = f′g + fg′ |
| Bölüm | (f/g)′ = (f′g − fg′)/g² |
| Temel | (sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = sec²x, (eˣ)′ = eˣ, (ln x)′ = 1/x |

> ⚠️ Bölüm kuralında paydaki **sıra önemlidir**: f′g − fg′. Ters yazarsan işaret değişir.

## 5. Zincir kuralı ve kapalı türev (6. hafta)

- Zincir: [f(g(x))]′ = f′(g(x)) · g′(x). İçin türevini **asla unutma**.
- Kapalı türev: her y teriminin türevine y′ ekle; xy için çarpım kuralı; sonra y′ = …
- Ters fonksiyon: (f⁻¹)′(b) = 1/f′(a), burada f(a) = b.
- Logaritmik türev: xˣ gibi ifadelerde ln al, sonra türev.
- (arcsin x)′ = 1/√(1 − x²), (arctan x)′ = 1/(1 + x²). {{neden: Ters trigonometrik fonksiyonların temel türev kuralları}}

## Vizede en sık çıkan 8 soru tipi

| # | Soru tipi | İlk hamle |
|---|---|---|
| 1 | Tanım kümesi | Tüm şartları yaz, kesiştir |
| 2 | 0/0 limit | Çarpanlara ayır / eşlenik |
| 3 | Trigonometrik limit | sin(ax)/x → a |
| 4 | Parçalı fonksiyonda süreklilik | Sağ = sol = f(a) |
| 5 | Asimptot | Payda sıfırı + sonsuzda limit |
| 6 | Tanımdan türev | Limit tanımını yaz, h'yi sadeleştir |
| 7 | Teğet denklemi | Nokta + eğim (türev) + doğru denklemi |
| 8 | Kapalı türev | Her y'ye y′, sonra y′'yü yalnız bırak |

> 💡 Vizeden önceki gece yeni soru çözmek yerine yanlış defterindeki soruları tekrar çöz: en çok puan kazandıran tekrar budur.
