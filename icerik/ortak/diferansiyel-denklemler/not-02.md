# Değişkenlerine Ayrılabilir Denklemler

Birinci mertebe denklemlerin en temel ve en sık karşılaşılan türü **değişkenlerine ayrılabilir** denklemlerdir: x'li terimler bir
tarafa, y'li terimler diğer tarafa toplanıp her iki taraf integrallenir. Nüfus artışı, radyoaktif bozunma, soğuma gibi pek çok model
bu türdendir. Bu hafta yöntemi, başlangıç koşuluyla özel çözümü, **kayıp çözümleri** ve y' = f(ax + by + c) tipinin ayrılabilire
indirgenmesini öğreneceğiz.

## 1. Tanım

dy/dx = **g(x) · h(y)** biçiminde yazılabilen denklem ayrılabilirdir. Eşdeğer biçim: M(x)dx + N(y)dy = 0.

- Ayrılabilir: y' = xy, y' = eˣ⁻ʸ = eˣ · e⁻ʸ, y' = (1 + y²)/(1 + x²), y' = y cos x.
- Ayrılabilir değil: y' = x + y, y' = sin(xy) (çarpım biçimine ayrılamaz).

## 2. Çözüm yöntemi

1. dy/h(y) = g(x)dx biçimine getir (h(y) ≠ 0 varsayılarak).
2. İki tarafı integralle: ∫ dy/h(y) = ∫ g(x) dx + C.
3. Mümkünse y'yi yalnız bırak (açık çözüm); değilse kapalı çözümü bırak.
4. **h(y) = 0** yapan sabit değerleri ayrıca kontrol et (kayıp çözümler).

**Örnek 1**: y' = xy. dy/y = x dx ⇒ ln|y| = x²/2 + C₁ ⇒ |y| = e^{C₁}e^{x²/2} ⇒ **y = Ce^{x²/2}** (C = ±e^{C₁}; y = 0
de C = 0 ile kapsanır).

**Örnek 2**: y' = eˣ⁻ʸ. eʸdy = eˣdx ⇒ eʸ = eˣ + C ⇒ **y = ln(eˣ + C)**.

**Örnek 3**: y' = (1 + y²)/(1 + x²). dy/(1 + y²) = dx/(1 + x²) ⇒ **arctan y = arctan x + C** ⇒ y = tan(arctan x + C).

**Örnek 4**: y' = 2x(y² + 1) ⇒ arctan y = x² + C ⇒ **y = tan(x² + C)**.

**Örnek 5** (kısmi kesir): y' = (y − 1)(y − 2).
dy/((y − 1)(y − 2)) = dx; 1/((y − 1)(y − 2)) = 1/(y − 2) − 1/(y − 1) ⇒ ln|(y − 2)/(y − 1)| = x + C ⇒ (y − 2)/(y − 1) = Keˣ.
Sabit çözümler: **y = 1** ve **y = 2** (h(y) = 0). y = 2, K = 0 ile kapsanır; y = 1 hiçbir K ile elde edilemez (kayıp çözüm).

## 3. Başlangıç değer problemleri

**Örnek 6**: y' = y cos x, y(0) = 1. ln|y| = sin x + C ⇒ y = Ke^{sin x}; y(0) = K = 1 ⇒ **y = e^{sin x}**.

**Örnek 7**: y' = x/y, y(0) = 2. y dy = x dx ⇒ y²/2 = x²/2 + C ⇒ y² − x² = 2C; y(0) = 2 ⇒ 4 = 2C ⇒ y² = x² + 4 ⇒
**y = √(x² + 4)** (y(0) = 2 > 0 olduğundan pozitif kök).

**Örnek 8**: y' = −2xy², y(0) = 1. −dy/y² = 2x dx ⇒ 1/y = x² + C; y(0) = 1 ⇒ C = 1 ⇒ **y = 1/(x² + 1)**.

**Örnek 9**: y' = 3x²(1 + y), y(0) = 1. ln|1 + y| = x³ + C ⇒ 1 + y = Ke^{x³}; y(0) = 1 ⇒ K = 2 ⇒ **y = 2e^{x³} − 1**.

> ⚠️ Kök alırken işaret başlangıç koşuluna göre seçilir; mutlak değerler sabitin içine alınırken C'nin işareti serbest bırakılır.

## 4. Kayıp çözümler

h(y) ile bölme yapıldığında h(y₀) = 0 olan **sabit çözümler y = y₀** kaybolabilir. Her zaman ayrıca kontrol edilmelidir.
- y' = y²: ayırma ile y = −1/(x + C); ama **y = 0** da çözümdür ve bu aileden gelmez.
- y' = √y: 2√y = x + C ⇒ y = (x + C)²/4 (x + C ≥ 0); **y = 0** tekil çözümdür.

## 5. y' = f(ax + by + c) biçimi

**u = ax + by + c** dönüşümü: u' = a + by' = a + b f(u) ⇒ **ayrılabilir**: du/(a + b f(u)) = dx.

**Örnek 10**: y' = (x + y + 1)². u = x + y + 1 ⇒ u' = 1 + u² ⇒ arctan u = x + C ⇒ u = tan(x + C) ⇒
**y = tan(x + C) − x − 1**.

**Örnek 11**: y' = 1/(x − y). u = x − y ⇒ u' = 1 − y' = 1 − 1/u = (u − 1)/u ⇒ u du/(u − 1) = dx ⇒ [1 + 1/(u − 1)]du = dx ⇒ u + ln|u − 1| = x + C ⇒ x − y + ln|x − y − 1| = x + C ⇒ **ln|x − y − 1| − y = C** (kapalı çözüm).

## 6. Bir uygulama: üstel büyüme/bozunma

dN/dt = kN ⇒ N(t) = N₀e^{kt}. k > 0 büyüme, k < 0 bozunma. **Yarı ömür**: T = ln 2 / |k|.
Örnek: Bir maddenin yarı ömrü 10 gün ise k = −ln 2/10; 30 gün sonra kalan oran e^{−3 ln 2} = 1/8.

## Sınavda nasıl çıkar?

- Ayrılabilir denklemi tanıma ve çözme (kısmi kesir, trigonometrik integraller ile).
- BDP: sabiti bulma, kök işaretini belirleme.
- Kayıp/tekil çözümleri gösterme.
- u = ax + by + c dönüşümü.
- Basit büyüme/bozunma modeli.
