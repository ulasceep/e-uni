# Türev Tanımı ve Türev Kuralları

Limit konusunu bitirdik; şimdi kalkülüsün kalbine geliyoruz. Türev, bir büyüklüğün **ne kadar hızlı değiştiğini** ölçer.
Bu hafta türevi önce tanımından hesaplayacak, sonra her seferinde limit almadan türev bulmamızı sağlayan kuralları öğreneceğiz.

## 1. Türev nedir?

Türev, bir fonksiyonun bir noktadaki **anlık değişim hızıdır**. Geometrik olarak grafiğe o noktada çizilen **teğet doğrusunun eğimidir**.

- Konum fonksiyonunun türevi **hız**, hızın türevi **ivme**dir.
- Maliyet fonksiyonunun türevi, bir birim fazla üretmenin **ek maliyetidir** (marjinal maliyet).

Türevin limit tanımı:

```
f′(x) = lim (h → 0) [ f(x + h) − f(x) ] / h
```

Buradaki kesir, x ile x + h arasındaki **ortalama değişim hızıdır** (iki nokta arasındaki kirişin eğimi). h sıfıra yaklaştıkça kiriş teğete, ortalama hız anlık hıza dönüşür.

### Örnek: tanımdan türev

f(x) = x² için:

1. f(x + h) − f(x) = (x + h)² − x² = x² + 2xh + h² − x² = 2xh + h² {{neden: Kare açılımını uygula ve ters işaretli terimleri sadeleştir}}
2. Bölü h: (2xh + h²) / h = 2x + h
3. h → 0: **f′(x) = 2x** {{neden: Türev tanımındaki limiti uygula}}

### Örnek: teğet doğrusu

f(x) = x² eğrisine x = 3 noktasında teğet:

- Nokta: (3, f(3)) = (3, 9)
- Eğim: f′(3) = 2 · 3 = 6
- Doğru denklemi y − y₁ = m(x − x₁): y − 9 = 6(x − 3) ⇒ **y = 6x − 9** {{neden: Nokta ve eğim değerlerini doğru denklemine yerleştir ¦ Parantezi aç ve y terimini yalnız bırak}}

> 💡 Teğet sorularında üç adım hep aynıdır: noktayı bul, eğimi (türevi) bul, y − y₁ = m(x − x₁) ile doğruyu yaz.

## 2. Türevlenebilirlik ve süreklilik

- Bir noktada **türevlenebilen** fonksiyon o noktada **süreklidir**.
- **Tersi her zaman doğru değildir:** sürekli olup türevlenemeyen fonksiyonlar vardır.

Klasik örnek **f(x) = |x|**: x = 0'da süreklidir ama sağdan türev +1, soldan türev −1'dir. İki taraf eşit olmadığı için f′(0) yoktur.

Türevin olmadığı tipik durumlar:

| Durum | Örnek (x = 0'da) | Grafikte görünüş |
|---|---|---|
| Köşe | \|x\| | Sivri bir dönüş |
| Sivri uç | x^(2/3) | İki taraftan dik sivrilme |
| Düşey teğet | x^(1/3) | Teğet dikey (eğim sonsuz) |
| Süreksizlik | basamak fonksiyonu | Grafikte kopukluk |

> ⚠️ Sınavda "türevlenebilir mi?" sorusu gelirse önce sürekliliğe bak: süreksizse kesinlikle türevlenemez. Sürekliyse sağdan ve soldan türevleri karşılaştır.

## 3. Temel türev kuralları

Her seferinde limit almak zorunda değiliz. Bu kurallar tanımdan ispatlanmıştır:

| Kural | Formül | Örnek |
|---|---|---|
| Sabit | (c)′ = 0 | (7)′ = 0, (π²)′ = 0 |
| Kuvvet | (xⁿ)′ = n · xⁿ⁻¹ | (x⁵)′ = 5x⁴ |
| Sabitle çarpım | (c · f)′ = c · f′ | (3x²)′ = 6x |
| Toplam / fark | (f ± g)′ = f′ ± g′ | (x³ + x)′ = 3x² + 1 |

**Örnek:** (5x⁴ − 3x² + 7x − 2)′ = **20x³ − 6x + 7** {{neden: Kuvvet kuralı ve toplam kuralıyla terim terim türev al}}

Kuvvet kuralı yalnızca tam sayı üsler için değil, **her gerçel üs** için geçerlidir. Kök ve kesirli ifadeleri önce üslü biçime çevir:

- (√x)′ = (x^(1/2))′ = (1/2) · x^(−1/2) = **1 / (2√x)** {{neden: Kökü kesirli üs olarak yazıp kuvvet kuralını uygula}}
- (1 / x³)′ = (x^(−3))′ = −3 · x^(−4) = **−3 / x⁴** {{neden: Paydadaki ifadeyi negatif üs yapıp kuvvet kuralını uygula}}

## 4. Çarpım kuralı

```
(f · g)′ = f′ · g + f · g′
```

"Birincinin türevi çarpı ikinci, artı birinci çarpı ikincinin türevi."

**Örnek:** (x² · sin x)′ = 2x · sin x + x² · cos x {{neden: Çarpım kuralını uygula: birincinin türevi çarpı ikinci artı birinci çarpı ikincinin türevi}}

> ⚠️ Çarpımın türevi, türevlerin çarpımı **değildir**: (f · g)′ ≠ f′ · g′. Kontrol: (x · x)′ = (x²)′ = 2x, ama f′ · g′ = 1 · 1 = 1 olurdu.

## 5. Bölüm kuralı

```
(f / g)′ = ( f′ · g − f · g′ ) / g²      (g ≠ 0)
```

"Payın türevi çarpı payda, eksi pay çarpı paydanın türevi; bölü paydanın karesi."

**Örnek:** f(x) = (x² + 1) / (x − 1) {{neden: -}}

f′(x) = [2x · (x − 1) − (x² + 1) · 1] / (x − 1)² = (2x² − 2x − x² − 1) / (x − 1)² = **(x² − 2x − 1) / (x − 1)²** {{neden: Bölüm kuralını uygula, paydaki parantezleri aç ve benzer terimleri topla}}

> ⚠️ Paydaki sıra önemlidir. Toplamada sıra fark etmez ama burada çıkarma var: sırayı ters yazarsan sonucun işareti değişir.

## 6. Temel fonksiyonların türevleri

| Fonksiyon | Türevi |
|---|---|
| sin x | cos x |
| cos x | −sin x |
| tan x | 1 / cos² x = 1 + tan² x |
| eˣ | eˣ |
| aˣ | aˣ · ln a |
| ln x (x > 0) | 1 / x |
| logₐ x | 1 / (x · ln a) |

**tan x'in türevi nereden geliyor?** tan x = sin x / cos x olduğundan bölüm kuralıyla:

(tan x)′ = [cos x · cos x − sin x · (−sin x)] / cos² x = (cos² x + sin² x) / cos² x = **1 / cos² x** {{neden: Tanjantı sinüs bölü kosinüs yazıp bölüm kuralı ve Pisagor özdeşliğini uygula}}

**Kuralları birleştirme:** (eˣ · ln x)′ = eˣ · ln x + eˣ / x {{neden: Çarpım kuralını üstel ve logaritma türevleriyle birlikte uygula}}

> 💡 Türevi kendisine eşit olan fonksiyonlar yalnızca C · eˣ biçimindedir (C sabit). e sayısını (≈ 2,718) özel yapan budur; bu yüzden eˣ'e doğal üstel fonksiyon denir.

## 7. Yüksek mertebeden türevler ve normal doğrusu

Türevin türevi **ikinci türevdir**: f″(x) = (f′(x))′. Aynı şekilde f‴ üçüncü türevdir; daha yüksek mertebeler f⁽⁴⁾, f⁽⁵⁾ diye yazılır.

**Örnek:** f(x) = x⁴ − 2x³ ⇒ f′(x) = 4x³ − 6x² ⇒ f″(x) = 12x² − 12x ⇒ f‴(x) = 24x − 12. {{neden:  ¦ Kuvvet kuralıyla birinci türevi al ¦ Birinci türeve kuvvet kuralını tekrar uygula ¦ İkinci türeve kuvvet kuralını tekrar uygula}}

**Fizikteki anlamı:** s(t) konum ise v(t) = s′(t) hız, a(t) = v′(t) = s″(t) ivmedir.

s(t) = t³ − 6t² + 9t için: v(t) = 3t² − 12t + 9 ve a(t) = 6t − 12. t = 2 s'de v = −3 m/s (cisim geri gidiyor), a = 0. {{neden: Hız için konumun birinci, ivme için ikinci türevini al ¦ Verilen zaman değerini hız ve ivme fonksiyonlarında yerine yaz}}

**Normal doğrusu:** Eğriye bir noktada teğete **dik** olan doğrudur. Dik doğruların eğimleri çarpımı −1 olduğundan:

```
normal eğimi = −1 / f′(x₀)      (f′(x₀) ≠ 0)
```

**Örnek:** f(x) = x² − 4x, x = 3. Nokta (3, −3), teğet eğimi f′(3) = 2, normal eğimi −1/2.
Normal: y + 3 = −(1/2)(x − 3) ⇒ **y = −x/2 − 3/2**. {{neden:  ¦ Normal eğimi, diklikten dolayı teğet eğiminin negatif tersidir ¦ Nokta ve normal eğimini doğru denklemine yerleştir ¦ Parantezi aç ve y terimini yalnız bırak}}

> ⚠️ Teğet yatay ise (f′(x₀) = 0) normal düşeydir: denklemi x = x₀ olur.

## 8. En sık yapılan hatalar

1. **(f · g)′ = f′ · g′ sanmak.** Doğrusu: f′ · g + f · g′. {{neden: -}}
2. **Bölüm kuralında sırayı ters yazmak.** Doğrusu: f′ · g − f · g′ (önce payın türevi).
3. **Üstel fonksiyona kuvvet kuralı uygulamak.** (eˣ)′ = x · eˣ⁻¹ yanlıştır; doğrusu (eˣ)′ = eˣ. Kuvvet kuralı yalnızca **taban değişken, üs sabit** iken geçerlidir. {{neden: -}}
4. **(cos x)′ işaretini unutmak.** (cos x)′ = −sin x. {{neden: -}}
5. **Sabitin türevini sıfır yazmamak.** (π²)′ = 0, (ln 5)′ = 0; bunlar sayıdır.

## 9. Sınav tarzı çözümlü sorular

### Soru 1

f(x) = (x³ − 2x) · eˣ ise f′(0) kaçtır?

- Çarpım kuralı: f′(x) = (3x² − 2) · eˣ + (x³ − 2x) · eˣ
- x = 0: f′(0) = (−2) · 1 + 0 · 1 = **−2** {{neden: Türev ifadesinde x yerine verilen değeri yerleştir}}

### Soru 2

y = (2x + 1) / (x² + 3) eğrisinin x = 1 noktasındaki teğet doğrusunu bulunuz.

- Nokta: y(1) = 3 / 4 ⇒ (1, 3/4) {{neden: Apsis değerini fonksiyonda yerine yazarak ordinatı elde et ¦ }}
- Bölüm kuralı: y′ = [2(x² + 3) − (2x + 1) · 2x] / (x² + 3)² = (−2x² − 2x + 6) / (x² + 3)² {{neden: Paydaki parantezleri aç ve benzer terimleri topla}}
- Eğim: y′(1) = (−2 − 2 + 6) / 16 = 1 / 8 {{neden: Teğet eğimi için verilen apsis değerini türevde yerine yaz}}
- Teğet: y − 3/4 = (1/8)(x − 1) ⇒ **y = x/8 + 5/8** {{neden: Bulunan nokta ve eğimi doğru denklemine yerleştir ¦ Parantezi aç ve y terimini yalnız bırak}}

## 10. Özet

- Türev = anlık değişim hızı = teğetin eğimi; tanımı f′(x) = lim (h → 0) [f(x + h) − f(x)] / h.
- Türevlenebilir ⇒ sürekli; sürekli ⇏ türevlenebilir (|x| örneği).
- Kuvvet: (xⁿ)′ = n · xⁿ⁻¹ · Çarpım: f′g + fg′ · Bölüm: (f′g − fg′) / g².
- (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln x)′ = 1/x. {{neden: -}}
- İkinci türev = değişim hızının değişim hızı (konum → hız → ivme); normal doğrusunun eğimi −1 / f′(x₀).

**Gelecek hafta:** iç içe (bileşke) fonksiyonların türevi için **zincir kuralı** ve kapalı türev.
