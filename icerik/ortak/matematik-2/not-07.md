# Uzayda Vektörler, Doğru ve Düzlem

Çok değişkenli analize geçmeden önce üç boyutlu uzayın geometrisini kurmamız gerekir. Bu hafta **vektörleri**, **nokta çarpımı**
(açı, izdüşüm, iş), **vektörel çarpımı** (alan, hacim, tork), uzayda **doğru** ve **düzlem** denklemlerini, aralarındaki **açı** ve
**uzaklık** hesaplarını öğreniyoruz.

## 1. Vektörler

u = ⟨u₁, u₂, u₃⟩, |u| = √(u₁² + u₂² + u₃²). Birim vektör u/|u|. i, j, k standart birim vektörler.
A(1, 0, 1)'den B(2, 3, 0)'a vektör AB = ⟨1, 3, −1⟩. İki nokta arası uzaklık |AB|.
Küre: (x − a)² + (y − b)² + (z − c)² = r².

## 2. Nokta (skaler) çarpım

u · v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v| cos θ.
- u · v = 0 ⇔ **dik**. u · u = |u|². {{neden: -}}
- **İzdüşüm**: comp_v u = (u · v)/|v| (skaler), proj_v u = ((u · v)/|v|²) v (vektör).
- **İş**: W = F · d. F = ⟨3, 4, 0⟩ N, d = ⟨2, 1, 2⟩ m ⇒ W = 10 J. {{neden:  ¦ Kuvvet ile yer değiştirmenin karşılıklı bileşenlerini çarpıp topla}}

**Örnek**: u = ⟨1, 2, −2⟩, v = ⟨3, 0, 4⟩: |u| = 3, |v| = 5, u · v = −5 ⇒ cos θ = −1/3 (θ ≈ 109,5°);
comp_v u = −1, proj_v u = ⟨−3/5, 0, −4/5⟩. {{neden: Bileşenleri kullanarak vektör uzunluklarını ve nokta çarpımı yaz ¦ Nokta çarpımı uzunlukların çarpımına bölerek aradaki açının kosinüsünü elde et ¦ Skaler ve vektörel izdüşüm formüllerini v vektörü doğrultusunda uygula}}

## 3. Vektörel çarpım

u × v = |i j k; u₁ u₂ u₃; v₁ v₂ v₃| (determinant).
- u × v hem u'ya hem v'ye **diktir**; yönü sağ el kuralıyla; |u × v| = |u||v| sin θ = **paralelkenar alanı**.
- v × u = −(u × v); u ∥ v ⇔ u × v = 0. {{neden: -}}
- **Üçgen alanı** = (1/2)|AB × AC|. **Tork** τ = r × F. {{neden: -}}

**Örnek**: u × v = ⟨1, 2, −2⟩ × ⟨3, 0, 4⟩ = ⟨8, −10, −6⟩, |u × v| = 10√2. {{neden: Determinantla vektörel çarpımı kurup bileşen karelerinden uzunluğu bul}}

**Karma (üçlü) çarpım**: a · (b × c) = det[a; b; c] ⇒ **paralelyüz hacmi** = |a · (b × c)|; 0 ise vektörler **eş düzlemlidir**.
a = ⟨1, 0, 2⟩, b = ⟨0, 1, 1⟩, c = ⟨2, 1, 0⟩ ⇒ det = −5 ⇒ V = 5. {{neden:  ¦  ¦  ¦ Üç vektörü satır yapıp determinantı aç ¦ Hacim için determinantın mutlak değerini al}}

## 4. Doğrular

P₀(x₀, y₀, z₀)'dan geçen, v = ⟨a, b, c⟩ doğrultulu doğru:
- Vektörel: r = r₀ + t v. Parametrik: x = x₀ + at, y = y₀ + bt, z = z₀ + ct.
- Simetrik: (x − x₀)/a = (y − y₀)/b = (z − z₀)/c. {{neden: Parametrik doğru denklemlerinden t parametresini çekip birbirine eşitle}}

İki doğru: **paralel** (doğrultular paralel), **kesişen** veya **aykırı** (paralel değil, kesişmiyor).

## 5. Düzlemler

P₀'dan geçen, normali n = ⟨a, b, c⟩ olan düzlem: a(x − x₀) + b(y − y₀) + c(z − z₀) = 0 ⇔ ax + by + cz = d. {{neden: -}}

**Üç noktadan düzlem**: n = AB × AC. A(1, 0, 1), B(2, 3, 0), C(0, 1, 4): n = ⟨10, −2, 4⟩ ⇒ **5x − y + 2z = 7**; üçgen alanı √30. {{neden:  ¦ AB ve AC vektörlerini kurup vektörel çarpımla normali bul ¦ Normali sadeleştirip A noktasıyla düzlem denklemini yaz}}

**Doğru–düzlem kesişimi**: parametrik denklem düzleme yazılır. x = 1 + 2t, y = 2 − t, z = 3 + 4t ve x + y + z = 10 ⇒ 6 + 5t = 10 ⇒ t = 4/5 ⇒ (2,6; 1,2; 6,2). {{neden:  ¦ Parametrik koordinatları düzlem denkleminde yerine koy ¦ Doğrusal denklemden t parametresini çöz ¦ Bulunan t değerini doğru denklemlerinde yerine koy}}

**İki düzlemin kesişim doğrusu**: doğrultu n₁ × n₂. x + y + z = 1 ve x − y + 2z = 3 ⇒ d = ⟨3, −1, −2⟩; z = 0 ⇒ (2, −1, 0) noktası. {{neden:  ¦ İki düzlemin normal vektörlerinin vektörel çarpımını al ¦ Kesişim doğrusunda bir nokta bulmak için z değişkenini sıfır seç ¦ Kalan iki bilinmeyenli sistemi çözerek kesişim noktasını bul}}

## 6. Açılar ve uzaklıklar

| Büyüklük | Formül |
|---|---|
| İki düzlem arası açı | cos θ = \|n₁ · n₂\|/(\|n₁\|\|n₂\|) |
| Doğru–düzlem açısı | sin φ = \|v · n\|/(\|v\|\|n\|) |
| Nokta–düzlem uzaklığı | D = \|ax₁ + by₁ + cz₁ − d\|/√(a² + b² + c²) |
| Paralel düzlemler arası | \|d₁ − d₂\|/\|n\| |
| Nokta–doğru uzaklığı | D = \|AP × v\|/\|v\| |
| Aykırı doğrular arası | D = \|PQ · (v₁ × v₂)\|/\|v₁ × v₂\| |

- (1, 1, 1)'in 2x − y + 2z = 8 düzlemine uzaklığı: |2 − 1 + 2 − 8|/3 = **5/3**.
- x + y + z = 1 ile x − y + 2z = 3 arasındaki açı: cos θ = 2/(√3 √6) = √2/3 ⇒ θ ≈ 61,9°. {{neden: Normal vektörlerin nokta çarpımını uzunluklarının çarpımına böl ¦ Ters kosinüs fonksiyonuyla dar açıyı belirle}}
- P(3, 2, 1)'in r = ⟨1, 0, 0⟩ + t⟨1, 2, 2⟩ doğrusuna uzaklığı: AP × v = ⟨2, −3, 2⟩ ⇒ √17/3. {{neden: Doğrudaki A noktasından AP vektörünü kurup doğrultu vektörüyle vektörel çarp ¦ Vektörel çarpımın uzunluğunu doğrultu vektörünün uzunluğuna böl}}

## Sınavda nasıl çıkar?

- Açı, izdüşüm, iş; vektörel çarpımla alan, karma çarpımla hacim ve eş düzlemlilik.
- Verilen koşullara göre doğru (iki nokta, paralellik) ve düzlem (üç nokta, doğru + nokta) denklemleri.
- Doğru–düzlem kesişimi, iki düzlemin kesişim doğrusu, doğruların konumu (paralel, kesişen, aykırı).
- Nokta–düzlem, nokta–doğru, aykırı doğrular arası uzaklık; düzlemler arası açı.
