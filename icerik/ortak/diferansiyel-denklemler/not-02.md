# Değişkenlerine Ayrılabilir Denklemler

Birinci mertebe denklemlerin en temel ve en sık karşılaşılan türü **değişkenlerine ayrılabilir** denklemlerdir: x'li terimler bir
tarafa, y'li terimler diğer tarafa toplanıp her iki taraf integrallenir. Nüfus artışı, radyoaktif bozunma, soğuma gibi pek çok model
bu türdendir. Bu hafta yöntemi, başlangıç koşuluyla özel çözümü, **kayıp çözümleri** ve y' = f(ax + by + c) tipinin ayrılabilire
indirgenmesini öğreneceğiz.

## 1. Tanım

dy/dx = **g(x) · h(y)** biçiminde yazılabilen denklem ayrılabilirdir. Eşdeğer biçim: M(x)dx + N(y)dy = 0. {{neden: -}}

- Ayrılabilir: y' = xy, y' = eˣ⁻ʸ = eˣ · e⁻ʸ, y' = (1 + y²)/(1 + x²), y' = y cos x.
- Ayrılabilir değil: y' = x + y, y' = sin(xy) (çarpım biçimine ayrılamaz).

## 2. Çözüm yöntemi

Amaç, y'li her şeyi bir tarafa, x'li her şeyi diğer tarafa toplamaktır. Böylece iki taraf ayrı ayrı integrallenebilir.

```tahta Yöntem
y'leri sola, x'leri sağa topla (h(y) ≠ 0 varsayarak) :: dy/h(y) = g(x) dx
İki tarafın integralini al; sabiti tek tarafa yazmak yeter :: ∫ dy/h(y) = ∫ g(x) dx + C
Mümkünse y'yi yalnız bırak (açık çözüm); olmuyorsa böyle bırak (kapalı çözüm) :: y = …
Böldüğün ifadeyi sıfır yapan y değerlerini ayrıca kontrol et (kayıp çözümler) :: h(y) = 0
```

```tahta Örnek 1
Soru :: y' = xy
y' yerine dy/dx yaz :: dy/dx = xy
İki tarafı y'ye böl, dx ile çarp: y'ler solda, x'ler sağda :: dy/y = x dx
İki tarafın integralini al :: ln|y| = x²/2 + C₁
Logaritmadan kurtulmak için iki tarafı e'nin üssü yap :: |y| = e^{C₁} · e^{x²/2}
±e^{C₁} de bir sabittir, ona kısaca C de :: C = ±e^{C₁}
Sonuç :: y = Ce^{x²/2}
Başta y'ye böldüğümüz için y = 0'ı ayrıca kontrol ederiz: o da çözümdür ve C = 0 yazınca bu formülden çıkar.
```

```tahta Örnek 2
Soru :: y' = eˣ⁻ʸ
Üstteki farkı çarpım olarak yaz :: dy/dx = eˣ · e⁻ʸ
İki tarafı eʸ ile çarp, dx'i sağa al :: eʸ dy = eˣ dx
İki tarafın integralini al :: eʸ = eˣ + C
Sonuç: iki tarafın doğal logaritmasını al :: y = ln(eˣ + C)
```

```tahta Örnek 3
Soru :: y' = (1 + y²)/(1 + x²)
y'li ifadeyi sola al, x'li ifadeyi sağda bırak :: dy/(1 + y²) = dx/(1 + x²)
İki taraf da bilinen arctan integralidir :: arctan y = arctan x + C
Sonuç: iki tarafın tanjantını al :: y = tan(arctan x + C)
```

```tahta Örnek 4
Soru :: y' = 2x(y² + 1)
y² + 1 ile böl, dx ile çarp :: dy/(y² + 1) = 2x dx
İki tarafın integralini al :: arctan y = x² + C
Sonuç: iki tarafın tanjantını al :: y = tan(x² + C)
```

```tahta Örnek 5 (kısmi kesir)
Soru :: y' = (y − 1)(y − 2)
y'li çarpanları sola al :: dy/((y − 1)(y − 2)) = dx
Soldaki kesri iki basit kesre ayır (kısmi kesir) :: 1/((y − 1)(y − 2)) = 1/(y − 2) − 1/(y − 1)
İki tarafın integralini al; logaritmaların farkı, bölümün logaritmasıdır :: ln|(y − 2)/(y − 1)| = x + C
Sonuç: iki tarafı e'nin üssü yap (K, e üssü C'den gelen sabit) :: (y − 2)/(y − 1) = Keˣ
Kayıp çözüm kontrolü: böldüğümüz ifadeyi sıfır yapan değerler :: y = 1, y = 2
y = 2, K = 0 yazınca formülden çıkar. y = 1 ise hiçbir K ile elde edilemez; bu yüzden cevaba **ayrıca** yazılır.
```


## 3. Başlangıç değer problemleri

Başlangıç koşulu, genel çözümdeki C sabitinin hangi sayı olduğunu söyler. Önce genel çözümü bul, sonra koşulu yerine koy.

```tahta Örnek 6
Soru :: y' = y cos x, y(0) = 1
Değişkenleri ayır :: dy/y = cos x dx
İntegral al :: ln|y| = sin x + C
y'yi yalnız bırak :: y = Ke^{sin x}
Koşulu yerine koy: x = 0 iken y = 1 ve sin 0 = 0 :: 1 = K · e^0 = K
Sonuç :: y = e^{sin x}
```

```tahta Örnek 7
Soru :: y' = x/y, y(0) = 2
Değişkenleri ayır :: y dy = x dx
İntegral al :: y²/2 = x²/2 + C
2 ile çarp, düzenle :: y² = x² + 2C
Koşulu yerine koy: x = 0 iken y = 2 :: 4 = 0 + 2C
Yani 2C yerine 4 yaz :: y² = x² + 4
Sonuç: y(0) = 2 pozitif olduğu için pozitif kökü al :: y = √(x² + 4)
```

```tahta Örnek 8
Soru :: y' = −2xy², y(0) = 1
Değişkenleri ayır :: −dy/y² = 2x dx
İntegral al :: 1/y = x² + C
Koşulu yerine koy: x = 0 iken y = 1 :: 1 = 0 + C
Sonuç: C = 1 yaz, iki tarafı ters çevir :: y = 1/(x² + 1)
```

```tahta Örnek 9
Soru :: y' = 3x²(1 + y), y(0) = 1
Değişkenleri ayır :: dy/(1 + y) = 3x² dx
İntegral al :: ln|1 + y| = x³ + C
İki tarafı e'nin üssü yap :: 1 + y = Ke^{x³}
Koşulu yerine koy: x = 0 iken y = 1 :: 1 + 1 = K · e^0 = K
Sonuç: K = 2 yaz, 1'i karşıya at :: y = 2e^{x³} − 1
```


> ⚠️ Kök alırken işaret başlangıç koşuluna göre seçilir; mutlak değerler sabitin içine alınırken C'nin işareti serbest bırakılır.

## 4. Kayıp çözümler

h(y) ile bölme yapıldığında h(y₀) = 0 olan **sabit çözümler y = y₀** kaybolabilir. Her zaman ayrıca kontrol edilmelidir.
- y' = y²: ayırma ile y = −1/(x + C); ama **y = 0** da çözümdür ve bu aileden gelmez.
- y' = √y: 2√y = x + C ⇒ y = (x + C)²/4 (x + C ≥ 0); **y = 0** tekil çözümdür. {{neden: Değişkenleri ayırıp iki tarafın integralini al ¦ İki tarafın karesini alarak y değişkenini yalnız bırak ¦ Ayırırken sıfıra bölme nedeniyle kaybolan çözümü ekle}}

## 5. y' = f(ax + by + c) biçimi

Sağ tarafta x ile y hep aynı ax + by + c kalıbı içinde geçiyorsa bu kalıba **u** adını veririz. Denklem u cinsinden ayrılabilir olur.

```tahta Dönüşüm
Kalıba u de :: u = ax + by + c
İki tarafın x'e göre türevini al :: u' = a + by'
y' yerine f(u) yaz :: u' = a + b f(u)
Sonuç: artık değişkenlerine ayrılabilir :: du/(a + b f(u)) = dx
```

```tahta Örnek 10
Soru :: y' = (x + y + 1)²
Parantezin içine u de :: u = x + y + 1
Türevini al, y' yerine u² yaz :: u' = 1 + y' = 1 + u²
Değişkenleri ayır :: du/(1 + u²) = dx
İntegral al :: arctan u = x + C
u'yu yalnız bırak :: u = tan(x + C)
Sonuç: u yerine x + y + 1 yaz, y'yi çek :: y = tan(x + C) − x − 1
```

```tahta Örnek 11
Soru :: y' = 1/(x − y)
Paydaya u de :: u = x − y
Türevini al, y' yerine 1/u yaz :: u' = 1 − y' = 1 − 1/u
Payda eşitle :: u' = (u − 1)/u
Değişkenleri ayır :: (u/(u − 1)) du = dx
Soldaki kesri böl: pay, paydadan 1 fazladır :: (1 + 1/(u − 1)) du = dx
İntegral al :: u + ln|u − 1| = x + C
u yerine x − y yaz :: x − y + ln|x − y − 1| = x + C
Sonuç: x'ler sadeleşir; y yalnız bırakılamaz, kapalı çözümdür :: ln|x − y − 1| − y = C
Kayıp çözüm: u − 1 ile böldük; u = 1 de çözümdür, cevaba ayrıca yazılır :: y = x − 1
```


## 6. Bir uygulama: üstel büyüme/bozunma

Değişim hızı, o andaki miktarla orantılıysa denklem şudur: dN/dt = kN. Çözümü N(t) = N₀e^{kt} olur. k > 0 ise büyüme, k < 0 ise bozunma vardır.
**Yarı ömür**, miktarın yarıya inmesi için geçen süredir: T = (ln 2)/|k|. {{neden: Değişkenleri ayırıp integral alarak genel çözümü bul ¦ }}

```tahta Örnek 12
Yarı ömrü 10 gün olan bir maddenin 30 gün sonra ne kadarı kalır?
Yarı ömürden k'yi bul (bozunma olduğu için eksi) :: k = −(ln 2)/10
30 günü yerine koy :: N(30)/N₀ = e^{30k} = e^{−3 ln 2}
Sonuç :: N(30)/N₀ = 1/8
Kontrol: 30 gün 3 yarı ömür eder; her birinde yarıya iner: 1/2 · 1/2 · 1/2 = 1/8.
```

## Sınavda nasıl çıkar?

- Ayrılabilir denklemi tanıma ve çözme (kısmi kesir, trigonometrik integraller ile).
- BDP: sabiti bulma, kök işaretini belirleme.
- Kayıp/tekil çözümleri gösterme.
- u = ax + by + c dönüşümü.
- Basit büyüme/bozunma modeli.
