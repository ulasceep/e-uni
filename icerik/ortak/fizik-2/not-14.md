# Maxwell Denklemleri ve Elektromanyetik Dalgalar (+ Final Tekrarı)

Dönem boyunca öğrendiğimiz elektrik ve manyetizma yasaları, Maxwell'in 1865'te tamamladığı **dört denklemde** toplanır. Bu denklemler
şaşırtıcı bir sonuç verir: elektrik ve manyetik alanlar birbirini besleyerek **ışık hızıyla yayılan dalgalar** oluşturabilir. Işık, radyo,
mikrodalga, röntgen — hepsi **elektromanyetik dalgadır**. Bu hafta **yer değiştirme akımını**, Maxwell denklemlerini, EM dalgaların
özelliklerini, **enerji ve Poynting vektörünü**, **ışınım basıncını** ve **elektromanyetik spektrumu** öğreniyor; sonra dönemi tekrar ediyoruz.

## 1. Yer değiştirme akımı

Ampère yasası dolan bir kondansatörde çelişki verir: teli çevreleyen yüzeyden akım geçer, levhalar arasından geçen yüzeyden geçmez.
Maxwell'in çözümü: değişen elektrik akısı da manyetik alan üretir:

**I_d = ε₀ dΦ_E/dt** (yer değiştirme akımı). **Ampère–Maxwell yasası**: ∮ B · dl = µ₀(I + ε₀ dΦ_E/dt). {{neden: -}}

Kondansatör 2 A ile doluyorsa levhalar arasındaki I_d de 2 A'dir. Dairesel levhalar (R = 5 cm) arasında, eksenden r = 3 cm'de
B = µ₀I_d r/(2πR²) ≈ **4,8 µT**; levhaların dışında r = 8 cm'de B = µ₀I/(2πr) = 5,0 µT. {{neden: Levhalar içinde Ampère–Maxwell yasasını dairesel yola uygula ¦ Levhalar dışında tüm yer değiştirme akımını kapsayan çevrime uygula}}

## 2. Maxwell denklemleri

| Denklem | İntegral biçim | Anlamı |
|---|---|---|
| Gauss (elektrik) | ∮ E · dA = Q/ε₀ | Yükler elektrik alanı üretir |
| Gauss (manyetizma) | ∮ B · dA = 0 | Manyetik tek kutup yoktur |
| Faraday | ∮ E · dl = −dΦ_B/dt | Değişen B, E üretir |
| Ampère–Maxwell | ∮ B · dl = µ₀I + µ₀ε₀ dΦ_E/dt | Akım ve değişen E, B üretir |

Lorentz kuvveti F = q(E + v × B) ile birlikte tüm klasik elektromanyetizmayı kapsar.

## 3. Elektromanyetik dalgalar

Boşlukta Maxwell denklemlerinden dalga denklemi çıkar; hız **c = 1/√(µ₀ε₀) ≈ 3,00 × 10⁸ m/s** — ışık hızı!

Özellikler:
- **Enine** dalgalar: E ⊥ B ⊥ yayılma yönü. Yayılma yönü **E × B** yönündedir.
- **E = cB** (her an). E_maks = 300 V/m ⇒ B_maks = 1,0 µT. {{neden: Elektromanyetik dalgada anlık elektrik ve manyetik alan bağıntısını yaz ¦  ¦ E_maks değerini ışık hızı c'ye bölerek B_maks'ı bul}}
- Ortam gerektirmez; boşlukta yayılır. **c = fλ**. {{neden: Dalga hızı, frekans ve dalga boyu bağıntısını yaz}}

## 4. Enerji, Poynting vektörü, ışınım basıncı

- Enerji yoğunluğu: u = (1/2)ε₀E² + B²/(2µ₀); EM dalgada iki kısım **eşittir**.
- **Poynting vektörü** S = (1/µ₀) E × B: birim alandan birim zamanda geçen enerji (W/m²).
- **Şiddet** (ortalama): **I = E_maks²/(2µ₀c) = cε₀E_rms²**. E_maks = 300 V/m ⇒ I ≈ 119 W/m². {{neden:  ¦  ¦ Verilen E_maks değerini ortalama şiddet ifadesinde yerine koy}}
- **Noktasal kaynak**: I = P/(4πr²). 100 W'lık lamba 2 m'de ≈ 2 W/m² (E_maks ≈ 39 V/m). 50 kW radyo vericisi 10 km'de ≈ 40 µW/m². {{neden: Gücü küre yüzey alanına bölerek şiddeti yaz ¦ Güç ve uzaklıktan şiddeti, şiddetten de E_maks'ı belirle}}
- Güneş ışığı (Dünya'da) ≈ 1361 W/m² ⇒ E_maks ≈ 1013 V/m, B_maks ≈ 3,4 µT. {{neden:  ¦ Şiddet bağıntısından E_maks'ı, E ve B bağıntısından B_maks'ı çıkar}}
- **Işınım basıncı**: tam soğuran yüzeyde **P = I/c**, tam yansıtanda **2I/c**. Güneş ışığı yansıtıcı 1 m²'lik yelkene ≈ 9 µN (güneş yelkenli uzay araçları).
- 5 mW'lık lazer, 1 mm çaplı demet: I ≈ 6400 W/m² (Güneş'ten ≈ 5 kat yoğun) ⇒ göze tehlikeli. {{neden: Lazer gücünü dairesel demet kesit alanına bölerek şiddeti bul ¦ }}

## 5. Elektromanyetik spektrum

| Bölge | Dalga boyu | Örnek |
|---|---|---|
| Radyo | > 1 m | FM 100 MHz ⇒ λ ≈ 3 m |
| Mikrodalga | 1 mm – 1 m | Fırın/Wi-Fi 2,45 GHz ⇒ λ ≈ 12 cm |
| Kızılötesi | 700 nm – 1 mm | Isıl kameralar, uzaktan kumanda |
| Görünür | 400 – 700 nm | 500 nm ⇒ f = 6 × 10¹⁴ Hz |
| Morötesi | 10 – 400 nm | Güneş yanığı, sterilizasyon |
| X-ışını | 0,01 – 10 nm | Tıbbi görüntüleme |
| Gama | < 0,01 nm | Radyoaktif bozunma, kanser tedavisi |

Hepsi aynı hızla (c) yayılır; yalnızca frekans/dalga boyu farklıdır. **Antenler**: hızlanan (salınan) yükler EM dalga yayar.

## 6. Final tekrarı: dönemin özeti

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1 | Coulomb | F = kq₁q₂/r², vektörel toplam, denge noktası |
| 2 | Elektrik alanı | E = kq/r², halka/çubuk/disk, alanda parçacık hareketi |
| 3 | Gauss | Φ = Q/ε₀, küre/silindir/düzlem, iletkenler |
| 4 | Potansiyel | V = kq/r, U = kq₁q₂/r, E = −∇V, qΔV = ΔK |
| 5 | Sığa | C = ε₀A/d, seri/paralel, U = CV²/2, dielektrik |
| 6 | Akım ve direnç | I = nqv_dA, R = ρL/A, P = I²R |
| 7 | DC devreler | V = ε − Ir, Kirchhoff, Wheatstone |
| 8 | RC | τ = RC, q = Cε(1 − e^(−t/τ)) |
| 9 | Manyetik kuvvet | F = qv × B, r = mv/(qB), τ = μ × B |
| 10 | Biot–Savart/Ampère | µ₀I/(2πr), µ₀I/(2R), µ₀nI, F/L = µ₀I₁I₂/(2πd) |
| 11 | Faraday | ε = −N dΦ/dt, BLv, Lenz, jeneratör NBAω |
| 12 | İndüktans | L = µ₀N²A/l, τ = L/R, U = LI²/2, ω = 1/√(LC) |
| 13 | AC | Z = √(R² + (X_L − X_C)²), rezonans, P = VI cos φ, transformatör |
| 14 | EM dalgalar | c = 1/√(µ₀ε₀), E = cB, I = E²/(2µ₀c), basınç I/c |

## Sınavda nasıl çıkar?

- Maxwell denklemlerinin her birinin fiziksel anlamı; yer değiştirme akımı ve kondansatör içindeki manyetik alan.
- EM dalgada E, B, şiddet, enerji yoğunluğu, ışınım basıncı hesapları; noktasal kaynak.
- Dalga boyu–frekans dönüşümleri ve spektrum bölgeleri.
- Finalde: dönemin tüm hesap türlerinin karması.
