# 11. Hafta: Lineer Dönüşümün Matrisi ve Taban Değişimi

## kolay

? coktan
Türev dönüşümü D : P₂ → P₂'nin {1, x, x²} tabanına göre matrisi nedir?
* [0 1 0; 0 0 2; 0 0 0]
- [0 0 0; 1 0 0; 0 2 0]
- [1 0 0; 0 2 0; 0 0 0]
- [0 1 2; 0 0 0; 0 0 0]
- [0 1 0; 0 0 1; 0 0 0]
> Sütunlar: D(1) = 0, D(x) = 1, D(x²) = 2x.

? coktan
A ve B benzer matrisler ise hangisi her zaman doğrudur?
- A = B
* det A = det B
- AB = BA
- A + B = 0
- A ve B köşegendir
> det(P⁻¹AP) = det A.

? coktan
P_{C←B} geçiş matrisinin sütunları nelerdir?
- C'nin vektörleri
- B'nin vektörleri
* B'nin vektörlerinin C'ye göre koordinatları
- C'nin vektörlerinin B'ye göre koordinatları
- Standart taban vektörleri
> [bⱼ]_C.

? coktan
B = {(1, 2), (3, 5)} tabanından standart tabana geçiş matrisi P_{E←B} nedir?
- [1 2; 3 5]
- [5 −3; −2 1]
- [−5 3; 2 −1]
* [1 3; 2 5]
- I
> Sütunlar B'nin vektörleri.

? coktan
A standart matris, P = P_{E←B} ise T'nin B tabanındaki matrisi nedir?
- PAP⁻¹
- AP
- PA
- Aᵀ
* P⁻¹AP
> [T]_B = P⁻¹AP.

? dy
Benzer matrislerin izleri eşittir.
= doğru
> tr(P⁻¹AP) = tr(APP⁻¹) = tr A.

? klasik
A = [2 1; 1 2] matrisli T dönüşümünün B = {(1, 1), (1, −1)} tabanına göre matrisini bulunuz ve geometrik anlamını yorumlayınız.
= P = [1 1; 1 −1], P⁻¹ = (1/2)[1 1; 1 −1]. AP = [3 1; 3 −1]. P⁻¹AP = (1/2)[6 0; 0 2] = [3 0; 0 1]. Doğrudan: T(1, 1) = (3, 3) = 3(1, 1); T(1, −1) = (1, −1) = 1·(1, −1). Yorum: T, (1, 1) doğrultusunda 3 kat uzatır, (1, −1) doğrultusunu değiştirmez. Puanlama: hesap 6, doğrudan kontrol 2, yorum 2.
> Uygun taban, dönüşümü köşegen (en basit) hâle getirir; bu tabanın vektörleri özvektörlerdir (12. hafta).

? klasik
B = {(1, 2), (3, 5)} ve C = {(1, 1), (1, 0)} tabanları için P_{C←B} geçiş matrisini bulunuz. [v]_B = (2, −1) ise v'yi ve [v]_C'yi bulunuz.
= P_{C←B} = C⁻¹B. C⁻¹ = (1/(0 − 1))[0 −1; −1 1] = [0 1; 1 −1]. C⁻¹B = [0 1; 1 −1][1 3; 2 5] = [2 5; −1 −2]. v = 2(1, 2) − (3, 5) = (−1, −1). [v]_C = [2 5; −1 −2](2, −1) = (4 − 5, −2 + 2) = (−1, 0). Kontrol: −1·(1, 1) + 0·(1, 0) = (−1, −1) ✓. Puanlama: geçiş matrisi 5, v 2, [v]_C 2, kontrol 1.
> Sütun kontrolü: (1, 2) = 2(1, 1) − (1, 0) ⇒ ilk sütun (2, −1) ✓.

? klasik
T(p) = p(x + 1) öteleme dönüşümünün P₂'de {1, x, x²} tabanına göre matrisini bulunuz ve bu matrisle p(x) = 2 − x + 3x² için T(p)'yi hesaplayınız.
= T(1) = 1, T(x) = x + 1, T(x²) = (x + 1)² = 1 + 2x + x². Koordinatları sütun olarak: [T] = [1 1 1; 0 1 2; 0 0 1]. [p] = (2, −1, 3) ⇒ [T](2, −1, 3) = (2 − 1 + 3, −1 + 6, 3) = (4, 5, 3) ⇒ T(p) = 4 + 5x + 3x². Kontrol: 2 − (x + 1) + 3(x + 1)² = 2 − x − 1 + 3x² + 6x + 3 = 4 + 5x + 3x² ✓. Puanlama: matris 5, hesap 3, kontrol 2.
> Polinom uzaylarında dönüşüm matrisi, katsayı vektörleri üzerinden çalışır.

? klasik
ℝ³'te B = {(1, 0, 1), (0, 1, 1), (1, 1, 0)} tabanına göre v = (2, 3, 5)'in koordinatlarını bulunuz. Koordinatları (1, 1, 1) olan vektör nedir?
= a(1, 0, 1) + b(0, 1, 1) + c(1, 1, 0) = (a + c, b + c, a + b) = (2, 3, 5). Toplam: 2(a + b + c) = 10 ⇒ a + b + c = 5 ⇒ a = 5 − 3 = 2, b = 5 − 2 = 3, c = 5 − 5 = 0. [v]_B = (2, 3, 0). (1, 1, 1) koordinatları: (1, 0, 1) + (0, 1, 1) + (1, 1, 0) = (2, 2, 2). Puanlama: koordinatlar 6, ters yön 4.
> Kontrol: 2(1, 0, 1) + 3(0, 1, 1) = (2, 3, 5) ✓.

? klasik
Benzer matris tanımını yazınız ve benzer matrislerin aynı determinant, iz ve ranka sahip olduğunu gösteriniz.
= A ~ B ⇔ B = P⁻¹AP olan tersinir P vardır. det B = det P⁻¹·det A·det P = det A. tr B = tr(P⁻¹(AP)) = tr((AP)P⁻¹) = tr A. Rank: tersinir matrisle (soldan veya sağdan) çarpmak rankı değiştirmez ⇒ rank B = rank(AP) = rank A. Puanlama: tanım 2, det 3, iz 3, rank 2.
> Bu değişmezler aynı dönüşümün özellikleridir, tabandan bağımsızdır.

? klasik
P₁'de B = {1 + x, 1 − x} tabanının taban olduğunu gösteriniz ve p = 3 + x'in B'ye göre koordinatlarını bulunuz. Standart taban {1, x}'ten B'ye geçiş matrisini yazınız.
= Katsayı sütunları (1, 1), (1, −1): det = −2 ≠ 0 ⇒ taban. a(1 + x) + b(1 − x) = 3 + x ⇒ a + b = 3, a − b = 1 ⇒ a = 2, b = 1 ⇒ [p]_B = (2, 1). P_{E←B} = [1 1; 1 −1] ⇒ P_{B←E} = (P_{E←B})⁻¹ = (1/2)[1 1; 1 −1]. Kontrol: (1/2)[1 1; 1 −1](3, 1) = (2, 1) ✓. Puanlama: taban 2, koordinatlar 4, geçiş matrisi 4.
> Ters yöndeki geçiş matrisi, ters matristir.

## orta

? coktan
I (birim matris) ile benzer olan matrisler hangileridir?
* Yalnızca I
- Tüm tersinir matrisler
- Tüm köşegen matrisler
- İzi n olan matrisler
- Determinantı 1 olan matrisler
> P⁻¹IP = I.

? coktan
[1 1; 0 1] ve I₂ için hangisi doğrudur?
- Benzerdir, çünkü iz ve determinant aynı
* Benzer değildir
- Benzerdir, çünkü ikisi de tersinir
- İkisi de köşegendir
- Rankları farklıdır
> I'ya benzer tek matris I'dır.

? coktan
y = 2x doğrusuna göre yansıma için uygun bir taban B = {(1, 2), (−2, 1)} alınırsa [T]_B nedir?
- I
- diag(1, 0)
* diag(1, −1)
- diag(−1, 1)
- [0 1; 1 0]
> Doğru üzerindeki vektör sabit, dik vektör ters döner.

? coktan
P_{C←B} = [2 5; −1 −2] ise P_{B←C} nedir?
- [2 −1; 5 −2]
- [−2 5; −1 2]
- [2 5; −1 −2]
* [−2 −5; 1 2]
- [1 0; 0 1]
> Ters matris; det = 1.

? coktan
T(p) = p' + p dönüşümünün {1, x, x²} tabanına göre matrisi nedir?
- [1 0 0; 1 1 0; 0 2 1]
- [0 1 0; 0 0 2; 0 0 0]
- [1 1 1; 0 1 2; 0 0 1]
- I
* [1 1 0; 0 1 2; 0 0 1]
> T(1) = 1, T(x) = 1 + x, T(x²) = 2x + x².

? dy
Aynı iz ve determinanta sahip iki 2 × 2 matris her zaman benzerdir.
= yanlış
> I ve [1 1; 0 1] karşı örnektir.

? klasik
T(x, y, z) = (x + y, y + z) dönüşümünün B = {(1, 0, 0), (1, 1, 0), (1, 1, 1)} ve C = {(1, 1), (1, −1)} tabanlarına göre matrisini bulunuz.
= T(1, 0, 0) = (1, 0) = a(1, 1) + b(1, −1) ⇒ a = b = 1/2. T(1, 1, 0) = (2, 1) ⇒ a + b = 2, a − b = 1 ⇒ a = 3/2, b = 1/2. T(1, 1, 1) = (2, 2) ⇒ a = 2, b = 0. [T]_{C←B} = [1/2 3/2 2; 1/2 1/2 0]. Puanlama: her görüntü ve koordinatları 3, matris 1.
> Sütun sayısı = tanım uzayının boyutu (3), satır sayısı = değer uzayının boyutu (2).

? klasik
y = 2x doğrusuna göre yansımanın standart matrisini taban değişimiyle bulunuz.
= Uygun taban B = {(1, 2), (−2, 1)}: T(1, 2) = (1, 2), T(−2, 1) = −(−2, 1) ⇒ [T]_B = D = diag(1, −1). P = [1 −2; 2 1], P⁻¹ = (1/5)[1 2; −2 1]. A = PDP⁻¹ = [1 2; 2 −1]·(1/5)[1 2; −2 1] = (1/5)[1 − 4  2 + 2; 2 + 2  4 − 1] = (1/5)[−3 4; 4 3]. Kontrol: A(1, 2) = (1/5)(−3 + 8, 4 + 6) = (1, 2) ✓. Puanlama: taban seçimi 3, D 2, A 4, kontrol 1.
> Geometrik dönüşümlerde "doğal taban" seçmek hesabı çok kolaylaştırır.

? klasik
A = [4 −2; 1 1] ve P = [1 2; 1 1] için P⁻¹AP'yi hesaplayınız. Sonucun köşegen olmasının nedenini P'nin sütunları ile açıklayınız.
= P⁻¹ = (1/(1 − 2))[1 −2; −1 1] = [−1 2; 1 −1]. AP = [4 − 2  8 − 2; 1 + 1  2 + 1] = [2 6; 2 3]. P⁻¹AP = [−2 + 4  −6 + 6; 2 − 2  6 − 3] = [2 0; 0 3]. Neden: A(1, 1) = (2, 2) = 2(1, 1) ve A(2, 1) = (6, 3) = 3(2, 1); P'nin sütunları A'nın yalnızca ölçeklediği vektörlerdir. Puanlama: hesap 6, açıklama 4.
> Bu vektörler özvektör, 2 ve 3 özdeğerdir.

? klasik
B = {(1, 1), (1, −1)} ve C = {(2, 1), (1, 1)} tabanları için P_{C←B}'yi [C | B] → [I | P_{C←B}] yöntemiyle bulunuz; sütunlarını kontrol ediniz.
= [2 1 | 1 1; 1 1 | 1 −1]: R₁ ↔ R₂: [1 1 | 1 −1; 2 1 | 1 1]; R₂ − 2R₁: [0 −1 | −1 3]; −R₂: [0 1 | 1 −3]; R₁ − R₂: [1 0 | 0 2]. P_{C←B} = [0 2; 1 −3]. Kontrol: (1, 1) = 0(2, 1) + 1(1, 1) ✓; (1, −1) = 2(2, 1) − 3(1, 1) = (1, −1) ✓. Puanlama: satır işlemleri 6, kontrol 4.
> Bu yöntem C⁻¹B'yi ayrı ayrı hesaplamadan verir.

? klasik
M = [3 1; 0 2] ve Q = [1 2; 1 3] için N = Q⁻¹MQ'yu hesaplayınız. M ile N'nin iz, determinant ve karakteristik polinomlarını karşılaştırınız.
= Q⁻¹ = [3 −2; −1 1] (det Q = 1). MQ = [3 + 1  6 + 3; 2  6] = [4 9; 2 6]. N = [12 − 4  27 − 12; −4 + 2  −9 + 6] = [8 15; −2 −3]. İz: 3 + 2 = 5, 8 − 3 = 5 ✓. det: 6, −24 + 30 = 6 ✓. Karakteristik polinom: ikisi de λ² − 5λ + 6. Puanlama: N 6, karşılaştırma 4.
> Benzer matrislerin özdeğerleri (2 ve 3) aynıdır.

## zor

? coktan
A ~ B ise A² ve B² için hangisi doğrudur?
* Benzerdir
- Benzer değildir
- Eşittir
- A²B² = I
- Yalnızca köşegense benzer
> (P⁻¹AP)² = P⁻¹A²P.

? coktan
[T]_B = P⁻¹AP ise Aᵏ'nin B tabanındaki matrisi nedir?
- P⁻¹AᵏP⁻¹
* ([T]_B)ᵏ
- k[T]_B
- Pᵏ A Pᵏ
- [T]_B + k
> P⁻¹AᵏP = (P⁻¹AP)ᵏ.

? coktan
A ve B benzerse ve A tersinirse hangisi doğrudur?
- B tekildir
- A⁻¹ = B
* B tersinirdir ve A⁻¹ ~ B⁻¹
- B = Aᵀ
- B⁻¹ = A
> B⁻¹ = P⁻¹A⁻¹P.

? coktan
D : P₂ → P₂ türev matrisi [0 1 0; 0 0 2; 0 0 0] ise D³ nedir?
- D
- I
- 3D
* 0
- [0 0 2; 0 0 0; 0 0 0]
> Üç kez türev P₂'yi sıfırlar.

? coktan
[0 1; 0 0] ile [0 0; 0 0] matrisleri hakkında hangisi doğrudur?
- Benzerdir
- İkisi de tersinirdir
- Eşittir
- İzleri farklıdır
* Benzer değildir (rankları farklı)
> Rank benzerlik değişmezidir: 1 ≠ 0.

? dy
Bir lineer dönüşümün farklı tabanlardaki matrisleri birbirine benzerdir.
= doğru
> [T]_B = P⁻¹[T]_C P.

? klasik
A ~ B ise (a) Aᵏ ~ Bᵏ, (b) A tersinirse A⁻¹ ~ B⁻¹, (c) A − λI ~ B − λI olduğunu gösteriniz. (c)'den karakteristik polinomların eşit olduğunu çıkarınız.
= B = P⁻¹AP. (a) Bᵏ = (P⁻¹AP)(P⁻¹AP)… = P⁻¹AᵏP. (b) B⁻¹ = (P⁻¹AP)⁻¹ = P⁻¹A⁻¹P. (c) P⁻¹(A − λI)P = P⁻¹AP − λP⁻¹P = B − λI. Benzer matrislerin determinantı eşit ⇒ det(A − λI) = det(B − λI). Puanlama: (a) 3, (b) 2, (c) 3, sonuç 2.
> Bu, benzer matrislerin aynı özdeğerlere sahip olmasının ispatıdır.

? klasik
A = [1 2; 3 2] ve P = [2 1; 3 −1] için D = P⁻¹AP'yi hesaplayınız ve A¹⁰ = PD¹⁰P⁻¹ biçiminde yazınız (sayısal değerleri açmadan).
= P⁻¹ = (1/(−2 − 3))[−1 −1; −3 2] = (1/5)[1 1; 3 −2]. A(2, 3) = (8, 12) = 4(2, 3); A(1, −1) = (−1, 1) = −1·(1, −1) ⇒ D = diag(4, −1). A¹⁰ = P diag(4¹⁰, 1) P⁻¹ = [2 1; 3 −1] diag(4¹⁰, 1) (1/5)[1 1; 3 −2]. Puanlama: P⁻¹ 2, D 5, kuvvet formülü 3.
> Açılırsa A¹⁰ = (1/5)[2·4¹⁰ + 3  2·4¹⁰ − 2; 3·4¹⁰ − 3  3·4¹⁰ + 2]; köşegenleştirme 13. haftada.

? klasik
P₂'de D türev dönüşümünün B = {1, 1 + x, 1 + x + x²} tabanına göre matrisini bulunuz. Standart tabandaki matrisle benzer olduğunu P_{E←B} ile doğrulayınız.
= D(1) = 0; D(1 + x) = 1 = 1·b₁; D(1 + x + x²) = 1 + 2x = a·1 + b(1 + x) + c(1 + x + x²) ⇒ c = 0, b = 2, a = −1. [D]_B = [0 1 −1; 0 0 2; 0 0 0]. P = P_{E←B} = [1 1 1; 0 1 1; 0 0 1], A = [D]_E = [0 1 0; 0 0 2; 0 0 0]. AP = [0 1 1; 0 0 2; 0 0 0]; P⁻¹ = [1 −1 0; 0 1 −1; 0 0 1] ⇒ P⁻¹AP = [0 1 −1; 0 0 2; 0 0 0] ✓. Puanlama: [D]_B 5, doğrulama 5.
> İki matrisin rankı (2) ve izi (0) aynıdır.

? klasik
[1 1; 0 1] ve I₂'nin aynı iz ve determinanta sahip olmasına rağmen benzer olmadığını gösteriniz. Benzerlik için iz, determinant ve rank yeterli midir? Tartışınız.
= tr = 2, det = 1 her ikisinde de. P⁻¹IP = I olduğundan I'ya benzer tek matris I'dır; [1 1; 0 1] ≠ I ⇒ benzer değil. Ayrıca rank(A − I) farklıdır: [0 1; 0 0] rank 1, I − I = 0 rank 0 ⇒ (A − λI ~ B − λI olmalı) benzer olamazlar. Sonuç: iz, determinant ve rank gerekli ama yeterli değildir; tam ölçüt Jordan biçimidir (ileri konu). Puanlama: gösterim 5, rank argümanı 3, tartışma 2.
> Köşegenleştirilemeyen matrislerle köşegenleştirilebilenler arasındaki fark burada görülür.

? klasik
x eksenine 30° açılı doğruya dik izdüşümün standart matrisini taban değişimiyle bulunuz.
= u = (cos 30°, sin 30°) = (√3/2, 1/2), dik w = (−1/2, √3/2). B = {u, w}: [T]_B = diag(1, 0). P = [√3/2 −1/2; 1/2 √3/2] (döndürme matrisi, P⁻¹ = Pᵀ). A = P diag(1, 0) Pᵀ = uuᵀ = [3/4 √3/4; √3/4 1/4]. Kontrol: A u = (3√3/8 + √3/8, 3/8 + 1/8) = (√3/2, 1/2) = u ✓; A² = A. Puanlama: taban 3, [T]_B 2, A 4, kontrol 1.
> Birim vektör u için doğruya izdüşüm matrisi uuᵀ'dur.

## kolay

? klasik
T(x, y) = (y, x) dönüşümünün (y = x doğrusuna göre yansıma) standart matrisini ve B = {(1, 1), (1, −1)} tabanına göre matrisini bulunuz; iki matrisin iz ve determinantını karşılaştırınız.
= Standart: A = [0 1; 1 0]. T(1, 1) = (1, 1) = 1·b₁ + 0·b₂; T(1, −1) = (−1, 1) = 0·b₁ − 1·b₂ ⇒ [T]_B = [1 0; 0 −1]. İz: 0 ve 0; det: −1 ve −1 ✓ (benzer matrisler). Puanlama: standart 2, [T]_B 5, karşılaştırma 3.
> Yansımanın determinantı −1'dir: yönelimi ters çevirir.

## orta

? klasik
ℝ³'te B = {(1, 0, 0), (1, 1, 0), (1, 1, 1)} tabanı veriliyor. (a) [v]_B = (1, 2, 3) olan v'yi bulunuz. (b) w = (4, 2, 1)'in B'ye göre koordinatlarını bulunuz.
= (a) v = 1(1, 0, 0) + 2(1, 1, 0) + 3(1, 1, 1) = (6, 5, 3). (b) a(1, 0, 0) + b(1, 1, 0) + c(1, 1, 1) = (a + b + c, b + c, c) = (4, 2, 1) ⇒ c = 1, b = 1, a = 2 ⇒ [w]_B = (2, 1, 1). Kontrol: 2(1, 0, 0) + (1, 1, 0) + (1, 1, 1) = (4, 2, 1) ✓. Puanlama: (a) 4, (b) 5, kontrol 1.
> P_{E←B} = [1 1 1; 0 1 1; 0 0 1] üst üçgen olduğundan geri yerine koyma yeterlidir.

? klasik
T : M₂ₓ₂ → M₂ₓ₂, T(A) = Aᵀ dönüşümünün standart taban {E₁₁, E₁₂, E₂₁, E₂₂}'ye göre matrisini bulunuz; izini ve determinantını hesaplayınız.
= T(E₁₁) = E₁₁, T(E₁₂) = E₂₁, T(E₂₁) = E₁₂, T(E₂₂) = E₂₂. Matris (sütunlar koordinatlar): [1 0 0 0; 0 0 1 0; 0 1 0 0; 0 0 0 1]. İz = 1 + 0 + 0 + 1 = 2. det: ortadaki 2 × 2 blok [0 1; 1 0] (det −1) ⇒ det = −1. Puanlama: görüntüler 4, matris 3, iz/det 3.
> Simetrik matrisler (boyut 3) T'nin 1 özdeğerine, ters simetrikler (boyut 1) −1 özdeğerine karşılık gelir: iz = 3 − 1 = 2.

## zor

? klasik
T : U → V ve S : V → W lineer, B, C, D sırasıyla U, V, W'nin tabanları olsun. [S ∘ T]_{D←B} = [S]_{D←C}[T]_{C←B} olduğunu gösteriniz. Bu sonucun matris çarpımının tanımıyla ilişkisini açıklayınız.
= Her u ∈ U için [S(T(u))]_D = [S]_{D←C}[T(u)]_C = [S]_{D←C}[T]_{C←B}[u]_B. Öte yandan [(S ∘ T)(u)]_D = [S ∘ T]_{D←B}[u]_B. İki ifade her [u]_B için eşit ⇒ matrisler eşit (u = bⱼ alınarak sütun sütun). İlişki: matris çarpımı tam olarak dönüşümlerin bileşkesini temsil edecek şekilde tanımlanmıştır; sıra (sağdaki önce) da bu yüzden ters görünür. Puanlama: ispat 7, yorum 3.
> Matris çarpımının birleşme özelliği, fonksiyon bileşkesinin birleşme özelliğinden gelir.
