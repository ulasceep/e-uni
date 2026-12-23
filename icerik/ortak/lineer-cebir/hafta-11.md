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
> det(P⁻¹AP) = det A. {{neden: Determinantın çarpımsallığından P ve tersinin sadeleştiğini kullan}}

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
> [T]_B = P⁻¹AP. {{neden: Taban değişimi benzerlik formülünü doğrudan uygula}}

? dy
Benzer matrislerin izleri eşittir.
= doğru
> tr(P⁻¹AP) = tr(APP⁻¹) = tr A. {{neden: İzin döngüsel özelliğini kullanarak P'leri sadeleştir}}

? klasik
A = [2 1; 1 2] matrisli T dönüşümünün B = {(1, 1), (1, −1)} tabanına göre matrisini bulunuz ve geometrik anlamını yorumlayınız.
= P = [1 1; 1 −1], P⁻¹ = (1/2)[1 1; 1 −1]. AP = [3 1; 3 −1]. P⁻¹AP = (1/2)[6 0; 0 2] = [3 0; 0 1]. Doğrudan: T(1, 1) = (3, 3) = 3(1, 1); T(1, −1) = (1, −1) = 1·(1, −1). Yorum: T, (1, 1) doğrultusunda 3 kat uzatır, (1, −1) doğrultusunu değiştirmez. Puanlama: hesap 6, doğrudan kontrol 2, yorum 2. {{neden: B taban vektörlerini sütunlara yazıp tersini al ¦ Standart matris A ile P'yi çarp ¦ Bulunan çarpımı soldan P⁻¹ ile çarp ¦ İlk taban vektörünün görüntüsünü kendi katı olarak yaz ¦ İkinci taban vektörünün görüntüsünü kendi katı olarak yaz}}
> Uygun taban, dönüşümü köşegen (en basit) hâle getirir; bu tabanın vektörleri özvektörlerdir (12. hafta).

? klasik
B = {(1, 2), (3, 5)} ve C = {(1, 1), (1, 0)} tabanları için P_{C←B} geçiş matrisini bulunuz. [v]_B = (2, −1) ise v'yi ve [v]_C'yi bulunuz.
= P_{C←B} = C⁻¹B. C⁻¹ = (1/(0 − 1))[0 −1; −1 1] = [0 1; 1 −1]. C⁻¹B = [0 1; 1 −1][1 3; 2 5] = [2 5; −1 −2]. v = 2(1, 2) − (3, 5) = (−1, −1). [v]_C = [2 5; −1 −2](2, −1) = (4 − 5, −2 + 2) = (−1, 0). Kontrol: −1·(1, 1) + 0·(1, 0) = (−1, −1) ✓. Puanlama: geçiş matrisi 5, v 2, [v]_C 2, kontrol 1. {{neden: İki taban arası geçiş matrisi formülünü yaz ¦ İki çarpı iki matris tersi formülünü C'ye uygula ¦ C⁻¹ ile B taban matrisini çarp ¦ B koordinatlarıyla B taban vektörlerinin lineer bileşimini kur ¦ Geçiş matrisini B koordinat vektörüyle çarp ¦ C koordinatlarıyla C taban vektörlerinin bileşimini alıp v'yi doğrula}}
> Sütun kontrolü: (1, 2) = 2(1, 1) − (1, 0) ⇒ ilk sütun (2, −1) ✓. {{neden: B'nin ilk vektörünü C tabanının bileşimi olarak yaz ¦ Bileşim katsayılarının geçiş matrisinin ilk sütunu olduğunu doğrula}}

? klasik
T(p) = p(x + 1) öteleme dönüşümünün P₂'de {1, x, x²} tabanına göre matrisini bulunuz ve bu matrisle p(x) = 2 − x + 3x² için T(p)'yi hesaplayınız.
= T(1) = 1, T(x) = x + 1, T(x²) = (x + 1)² = 1 + 2x + x². Koordinatları sütun olarak: [T] = [1 1 1; 0 1 2; 0 0 1]. [p] = (2, −1, 3) ⇒ [T](2, −1, 3) = (2 − 1 + 3, −1 + 6, 3) = (4, 5, 3) ⇒ T(p) = 4 + 5x + 3x². Kontrol: 2 − (x + 1) + 3(x + 1)² = 2 − x − 1 + 3x² + 6x + 3 = 4 + 5x + 3x² ✓. Puanlama: matris 5, hesap 3, kontrol 2. {{neden: Her taban polinomunda x yerine öteleme uygula ¦  ¦ Verilen polinomun standart tabandaki katsayı vektörünü yaz ¦ Dönüşüm matrisini polinomun koordinat vektörüyle çarp ¦ Bulunan koordinatları standart tabanla polinoma dönüştür ¦ Polinomda doğrudan yerine koyarak sonucu doğrula}}
> Polinom uzaylarında dönüşüm matrisi, katsayı vektörleri üzerinden çalışır.

? klasik
ℝ³'te B = {(1, 0, 1), (0, 1, 1), (1, 1, 0)} tabanına göre v = (2, 3, 5)'in koordinatlarını bulunuz. Koordinatları (1, 1, 1) olan vektör nedir?
= a(1, 0, 1) + b(0, 1, 1) + c(1, 1, 0) = (a + c, b + c, a + b) = (2, 3, 5). Toplam: 2(a + b + c) = 10 ⇒ a + b + c = 5 ⇒ a = 5 − 3 = 2, b = 5 − 2 = 3, c = 5 − 5 = 0. [v]_B = (2, 3, 0). (1, 1, 1) koordinatları: (1, 0, 1) + (0, 1, 1) + (1, 1, 0) = (2, 2, 2). Puanlama: koordinatlar 6, ters yön 4. {{neden: v vektörünü B tabanının lineer bileşimine eşitle ¦ Üç bileşen denklemini taraf tarafa topla ¦ İki tarafı ikiye böl ¦ Toplamdan her ikili toplamı çıkarıp bilinmeyenleri bul ¦ Bulunan a, b, c değerlerini koordinat vektörü yap ¦ Taban vektörlerini verilen koordinatlarla ağırlıklandırıp topla}}
> Kontrol: 2(1, 0, 1) + 3(0, 1, 1) = (2, 3, 5) ✓.

? klasik
Benzer matris tanımını yazınız ve benzer matrislerin aynı determinant, iz ve ranka sahip olduğunu gösteriniz.
= A ~ B ⇔ B = P⁻¹AP olan tersinir P vardır. det B = det P⁻¹·det A·det P = det A. tr B = tr(P⁻¹(AP)) = tr((AP)P⁻¹) = tr A. Rank: tersinir matrisle (soldan veya sağdan) çarpmak rankı değiştirmez ⇒ rank B = rank(AP) = rank A. Puanlama: tanım 2, det 3, iz 3, rank 2. {{neden: Tersinir matrisle çarpmanın rankı koruduğunu iki kez uygula}}
> Bu değişmezler aynı dönüşümün özellikleridir, tabandan bağımsızdır.

? klasik
P₁'de B = {1 + x, 1 − x} tabanının taban olduğunu gösteriniz ve p = 3 + x'in B'ye göre koordinatlarını bulunuz. Standart taban {1, x}'ten B'ye geçiş matrisini yazınız.
= Katsayı sütunları (1, 1), (1, −1): det = −2 ≠ 0 ⇒ taban. a(1 + x) + b(1 − x) = 3 + x ⇒ a + b = 3, a − b = 1 ⇒ a = 2, b = 1 ⇒ [p]_B = (2, 1). P_{E←B} = [1 1; 1 −1] ⇒ P_{B←E} = (P_{E←B})⁻¹ = (1/2)[1 1; 1 −1]. Kontrol: (1/2)[1 1; 1 −1](3, 1) = (2, 1) ✓. Puanlama: taban 2, koordinatlar 4, geçiş matrisi 4. {{neden: Polinom katsayılarından oluşan matrisin determinantını al ¦ Determinant sıfırdan farklı olduğundan lineer bağımsızlıkla taban olur ¦ Polinomu B taban elemanlarının lineer bileşimine eşitle ¦ Sabit terim ve x katsayılarını karşılıklı eşitle ¦ İki denklemi toplayıp çıkararak a ve b'yi bul ¦ Bulunan katsayıları B'ye göre koordinat vektörü olarak yaz ¦ B tabanının standart koordinatlarını sütunlara yerleştir ¦ Ters yöne geçiş için geçiş matrisinin tersini al ¦ Geçiş matrisini standart koordinatlarla çarpıp sonucu doğrula}}
> Ters yöndeki geçiş matrisi, ters matristir.

## orta

? coktan
I (birim matris) ile benzer olan matrisler hangileridir?
* Yalnızca I
- Tüm tersinir matrisler
- Tüm köşegen matrisler
- İzi n olan matrisler
- Determinantı 1 olan matrisler
> P⁻¹IP = I. {{neden: Birim matris çarpımda etkisiz olduğundan P'ler sadeleşir}}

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
> T(1) = 1, T(x) = 1 + x, T(x²) = 2x + x². {{neden: Her taban polinomunun türevini kendisiyle topla}}

? dy
Aynı iz ve determinanta sahip iki 2 × 2 matris her zaman benzerdir.
= yanlış
> I ve [1 1; 0 1] karşı örnektir.

? klasik
T(x, y, z) = (x + y, y + z) dönüşümünün B = {(1, 0, 0), (1, 1, 0), (1, 1, 1)} ve C = {(1, 1), (1, −1)} tabanlarına göre matrisini bulunuz.
= T(1, 0, 0) = (1, 0) = a(1, 1) + b(1, −1) ⇒ a = b = 1/2. T(1, 1, 0) = (2, 1) ⇒ a + b = 2, a − b = 1 ⇒ a = 3/2, b = 1/2. T(1, 1, 1) = (2, 2) ⇒ a = 2, b = 0. [T]_{C←B} = [1/2 3/2 2; 1/2 1/2 0]. Puanlama: her görüntü ve koordinatları 3, matris 1. {{neden: İlk B vektörünün görüntüsünü C tabanında aç ¦ Bileşen eşitliklerinden a ve b katsayılarını çöz ¦ İkinci B taban vektörüne dönüşümü uygula ¦ Görüntüyü C tabanında açıp bileşenleri eşitle ¦ İki denklemi toplayıp çıkararak katsayıları çöz ¦ Üçüncü B taban vektörüne dönüşümü uygula ¦ Görüntünün ilk C vektörünün katı olduğunu gör ¦ Bulunan C koordinat çiftlerini matrisin sütunlarına yaz}}
> Sütun sayısı = tanım uzayının boyutu (3), satır sayısı = değer uzayının boyutu (2).

? klasik
y = 2x doğrusuna göre yansımanın standart matrisini taban değişimiyle bulunuz.
= Uygun taban B = {(1, 2), (−2, 1)}: T(1, 2) = (1, 2), T(−2, 1) = −(−2, 1) ⇒ [T]_B = D = diag(1, −1). P = [1 −2; 2 1], P⁻¹ = (1/5)[1 2; −2 1]. A = PDP⁻¹ = [1 2; 2 −1]·(1/5)[1 2; −2 1] = (1/5)[1 − 4  2 + 2; 2 + 2  4 − 1] = (1/5)[−3 4; 4 3]. Kontrol: A(1, 2) = (1/5)(−3 + 8, 4 + 6) = (1, 2) ✓. Puanlama: taban seçimi 3, D 2, A 4, kontrol 1. {{neden: Doğru boyunca sabit kalan ve dik yönde terslenen taban seç ¦ Taban vektörlerinin ölçek katsayılarını köşegene yaz ¦ B vektörlerini sütunlara yerleştirip matrisin tersini al ¦ Benzerlik formülüyle standart matrise geri dön ¦ Doğru üzerindeki vektörün sabit kaldığını doğrula}}
> Geometrik dönüşümlerde "doğal taban" seçmek hesabı çok kolaylaştırır.

? klasik
A = [4 −2; 1 1] ve P = [1 2; 1 1] için P⁻¹AP'yi hesaplayınız. Sonucun köşegen olmasının nedenini P'nin sütunları ile açıklayınız.
= P⁻¹ = (1/(1 − 2))[1 −2; −1 1] = [−1 2; 1 −1]. AP = [4 − 2  8 − 2; 1 + 1  2 + 1] = [2 6; 2 3]. P⁻¹AP = [−2 + 4  −6 + 6; 2 − 2  6 − 3] = [2 0; 0 3]. Neden: A(1, 1) = (2, 2) = 2(1, 1) ve A(2, 1) = (6, 3) = 3(2, 1); P'nin sütunları A'nın yalnızca ölçeklediği vektörlerdir. Puanlama: hesap 6, açıklama 4. {{neden: İki çarpı iki matris tersi kuralını P'ye uygula ¦ A matrisi ile P matrisini çarp ¦ AP çarpımını soldan P⁻¹ ile çarp}}
> Bu vektörler özvektör, 2 ve 3 özdeğerdir.

? klasik
B = {(1, 1), (1, −1)} ve C = {(2, 1), (1, 1)} tabanları için P_{C←B}'yi [C | B] → [I | P_{C←B}] yöntemiyle bulunuz; sütunlarını kontrol ediniz.
= [2 1 | 1 1; 1 1 | 1 −1]: R₁ ↔ R₂: [1 1 | 1 −1; 2 1 | 1 1]; R₂ − 2R₁: [0 −1 | −1 3]; −R₂: [0 1 | 1 −3]; R₁ − R₂: [1 0 | 0 2]. P_{C←B} = [0 2; 1 −3]. Kontrol: (1, 1) = 0(2, 1) + 1(1, 1) ✓; (1, −1) = 2(2, 1) − 3(1, 1) = (1, −1) ✓. Puanlama: satır işlemleri 6, kontrol 4. {{neden: Sol bloğu birim matrise indirmek için satır işlemleri uygula ¦ Sağ blokta oluşan matrisi geçiş matrisi olarak oku ¦ İlk sütun katsayılarıyla C tabanından ilk B vektörünü doğrula ¦ İkinci sütun katsayılarıyla C tabanından ikinci B vektörünü doğrula}}
> Bu yöntem C⁻¹B'yi ayrı ayrı hesaplamadan verir.

? klasik
M = [3 1; 0 2] ve Q = [1 2; 1 3] için N = Q⁻¹MQ'yu hesaplayınız. M ile N'nin iz, determinant ve karakteristik polinomlarını karşılaştırınız.
= Q⁻¹ = [3 −2; −1 1] (det Q = 1). MQ = [3 + 1  6 + 3; 2  6] = [4 9; 2 6]. N = [12 − 4  27 − 12; −4 + 2  −9 + 6] = [8 15; −2 −3]. İz: 3 + 2 = 5, 8 − 3 = 5 ✓. det: 6, −24 + 30 = 6 ✓. Karakteristik polinom: ikisi de λ² − 5λ + 6. Puanlama: N 6, karşılaştırma 4. {{neden: Determinant bir olduğundan Q'nun tersini doğrudan yaz ¦ M matrisi ile Q matrisini çarp ¦ MQ çarpımını soldan Q⁻¹ ile çarp ¦ Köşegen toplamlarının ve determinantların iki matriste eşit olduğunu doğrula}}
> Benzer matrislerin özdeğerleri (2 ve 3) aynıdır.

## zor

? coktan
A ~ B ise A² ve B² için hangisi doğrudur?
* Benzerdir
- Benzer değildir
- Eşittir
- A²B² = I
- Yalnızca köşegense benzer
> (P⁻¹AP)² = P⁻¹A²P. {{neden: Ortadaki P ve tersinin çarpımını birim matrisle sadeleştir}}

? coktan
[T]_B = P⁻¹AP ise Aᵏ'nin B tabanındaki matrisi nedir?
- P⁻¹AᵏP⁻¹
* ([T]_B)ᵏ
- k[T]_B
- Pᵏ A Pᵏ
- [T]_B + k
> P⁻¹AᵏP = (P⁻¹AP)ᵏ. {{neden: Ara terimlerdeki P ve tersinin sadeleştiğini kullan}}

? coktan
A ve B benzerse ve A tersinirse hangisi doğrudur?
- B tekildir
- A⁻¹ = B
* B tersinirdir ve A⁻¹ ~ B⁻¹
- B = Aᵀ
- B⁻¹ = A
> B⁻¹ = P⁻¹A⁻¹P. {{neden: Matris çarpımının tersi kuralını benzerlik eşitliğine uygula}}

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
> [T]_B = P⁻¹[T]_C P. {{neden: Taban değişimi formülünün benzerlik tanımını sağladığını göster}}

? klasik
A ~ B ise (a) Aᵏ ~ Bᵏ, (b) A tersinirse A⁻¹ ~ B⁻¹, (c) A − λI ~ B − λI olduğunu gösteriniz. (c)'den karakteristik polinomların eşit olduğunu çıkarınız.
= B = P⁻¹AP. (a) Bᵏ = (P⁻¹AP)(P⁻¹AP)… = P⁻¹AᵏP. (b) B⁻¹ = (P⁻¹AP)⁻¹ = P⁻¹A⁻¹P. (c) P⁻¹(A − λI)P = P⁻¹AP − λP⁻¹P = B − λI. Benzer matrislerin determinantı eşit ⇒ det(A − λI) = det(B − λI). Puanlama: (a) 3, (b) 2, (c) 3, sonuç 2. {{neden: Benzerlik tanımından başla ¦ Çarpımda ardışık P ve P⁻¹ çiftlerini sadeleştir ¦ Çarpımın tersi kuralını ters sırada uygula ¦ Çarpımı paranteze dağıtıp P⁻¹P çarpımını sadeleştir ¦  ¦ Önceki benzerlik sonucuna determinant eşitliğini uygula}}
> Bu, benzer matrislerin aynı özdeğerlere sahip olmasının ispatıdır.

? klasik
A = [1 2; 3 2] ve P = [2 1; 3 −1] için D = P⁻¹AP'yi hesaplayınız ve A¹⁰ = PD¹⁰P⁻¹ biçiminde yazınız (sayısal değerleri açmadan).
= P⁻¹ = (1/(−2 − 3))[−1 −1; −3 2] = (1/5)[1 1; 3 −2]. A(2, 3) = (8, 12) = 4(2, 3); A(1, −1) = (−1, 1) = −1·(1, −1) ⇒ D = diag(4, −1). A¹⁰ = P diag(4¹⁰, 1) P⁻¹ = [2 1; 3 −1] diag(4¹⁰, 1) (1/5)[1 1; 3 −2]. Puanlama: P⁻¹ 2, D 5, kuvvet formülü 3. {{neden: İki çarpı iki matris tersi formülünü P'ye uygula ¦ A'yı P'nin ilk sütunuyla çarpıp ölçek katsayısını bul ¦ A'yı P'nin ikinci sütunuyla çarpıp ölçek katsayısını bul ¦ Bulunan ölçek katsayılarını köşegen matrise yerleştir ¦ Köşegen elemanların onuncu kuvvetini alıp benzerlik formülünde yaz}}
> Açılırsa A¹⁰ = (1/5)[2·4¹⁰ + 3  2·4¹⁰ − 2; 3·4¹⁰ − 3  3·4¹⁰ + 2]; köşegenleştirme 13. haftada. {{neden: Üç matrisin çarpımını açarak kapalı biçimi yaz}}

? klasik
P₂'de D türev dönüşümünün B = {1, 1 + x, 1 + x + x²} tabanına göre matrisini bulunuz. Standart tabandaki matrisle benzer olduğunu P_{E←B} ile doğrulayınız.
= D(1) = 0; D(1 + x) = 1 = 1·b₁; D(1 + x + x²) = 1 + 2x = a·1 + b(1 + x) + c(1 + x + x²) ⇒ c = 0, b = 2, a = −1. [D]_B = [0 1 −1; 0 0 2; 0 0 0]. P = P_{E←B} = [1 1 1; 0 1 1; 0 0 1], A = [D]_E = [0 1 0; 0 0 2; 0 0 0]. AP = [0 1 1; 0 0 2; 0 0 0]; P⁻¹ = [1 −1 0; 0 1 −1; 0 0 1] ⇒ P⁻¹AP = [0 1 −1; 0 0 2; 0 0 0] ✓. Puanlama: [D]_B 5, doğrulama 5. {{neden: Sabit polinomun türevini al ¦ İkinci taban polinomunun türevini B tabanında yaz ¦ Üçüncü taban polinomunun türevini B tabanının bileşimine eşitle ¦ Aynı dereceli terimlerin katsayılarını eşitleyerek çöz ¦ Bulunan B koordinatlarını matrisin sütunlarına yerleştir ¦ Geçiş matrisini ve standart tabandaki türev matrisini yaz ¦ A ile P'yi çarpıp P'nin tersini bul ¦ Benzerlik çarpımının B tabanındaki matrisle aynı olduğunu doğrula}}
> İki matrisin rankı (2) ve izi (0) aynıdır.

? klasik
[1 1; 0 1] ve I₂'nin aynı iz ve determinanta sahip olmasına rağmen benzer olmadığını gösteriniz. Benzerlik için iz, determinant ve rank yeterli midir? Tartışınız.
= tr = 2, det = 1 her ikisinde de. P⁻¹IP = I olduğundan I'ya benzer tek matris I'dır; [1 1; 0 1] ≠ I ⇒ benzer değil. Ayrıca rank(A − I) farklıdır: [0 1; 0 0] rank 1, I − I = 0 rank 0 ⇒ (A − λI ~ B − λI olmalı) benzer olamazlar. Sonuç: iz, determinant ve rank gerekli ama yeterli değildir; tam ölçüt Jordan biçimidir (ileri konu). Puanlama: gösterim 5, rank argümanı 3, tartışma 2. {{neden: İki matrisin iz ve determinantının eşit olduğunu gör ¦  ¦ Verilen matris birim matristen farklı olduğundan benzerliği reddet ¦ İki matristen birim matrisi çıkarıp ranklarını karşılaştır ¦ Benzer matrislerde kaydırılmış ranklar eşit olacağından çelişki çıkar}}
> Köşegenleştirilemeyen matrislerle köşegenleştirilebilenler arasındaki fark burada görülür.

? klasik
x eksenine 30° açılı doğruya dik izdüşümün standart matrisini taban değişimiyle bulunuz.
= u = (cos 30°, sin 30°) = (√3/2, 1/2), dik w = (−1/2, √3/2). B = {u, w}: [T]_B = diag(1, 0). P = [√3/2 −1/2; 1/2 √3/2] (döndürme matrisi, P⁻¹ = Pᵀ). A = P diag(1, 0) Pᵀ = uuᵀ = [3/4 √3/4; √3/4 1/4]. Kontrol: A u = (3√3/8 + √3/8, 3/8 + 1/8) = (√3/2, 1/2) = u ✓; A² = A. Puanlama: taban 3, [T]_B 2, A 4, kontrol 1. {{neden: Doğru yönünde birim vektör ve ona dik birim vektör seç ¦ İzdüşüm u'yu koruyup w'yu sıfırladığından köşegen matrisi yaz ¦ Ortonormal taban vektörlerini sütunlara yazıp tersini transpoz al ¦ Taban değişimi formülüyle standart izdüşüm matrisini oluştur ¦ Doğru üzerindeki birim vektörün sabit kaldığını doğrula ¦ İzdüşümün eşgüçlü olduğunu kontrol et}}
> Birim vektör u için doğruya izdüşüm matrisi uuᵀ'dur.

## kolay

? klasik
T(x, y) = (y, x) dönüşümünün (y = x doğrusuna göre yansıma) standart matrisini ve B = {(1, 1), (1, −1)} tabanına göre matrisini bulunuz; iki matrisin iz ve determinantını karşılaştırınız.
= Standart: A = [0 1; 1 0]. T(1, 1) = (1, 1) = 1·b₁ + 0·b₂; T(1, −1) = (−1, 1) = 0·b₁ − 1·b₂ ⇒ [T]_B = [1 0; 0 −1]. İz: 0 ve 0; det: −1 ve −1 ✓ (benzer matrisler). Puanlama: standart 2, [T]_B 5, karşılaştırma 3. {{neden: Standart taban vektörlerinin görüntülerini sütunlara yaz ¦ İlk taban vektörünün görüntüsünü B tabanında yaz ¦ İkinci taban vektörünün görüntüsünü B tabanında yaz ¦ Bulunan B koordinatlarını matrisin sütunlarına yerleştir}}
> Yansımanın determinantı −1'dir: yönelimi ters çevirir.

## orta

? klasik
ℝ³'te B = {(1, 0, 0), (1, 1, 0), (1, 1, 1)} tabanı veriliyor. (a) [v]_B = (1, 2, 3) olan v'yi bulunuz. (b) w = (4, 2, 1)'in B'ye göre koordinatlarını bulunuz.
= (a) v = 1(1, 0, 0) + 2(1, 1, 0) + 3(1, 1, 1) = (6, 5, 3). (b) a(1, 0, 0) + b(1, 1, 0) + c(1, 1, 1) = (a + b + c, b + c, c) = (4, 2, 1) ⇒ c = 1, b = 1, a = 2 ⇒ [w]_B = (2, 1, 1). Kontrol: 2(1, 0, 0) + (1, 1, 0) + (1, 1, 1) = (4, 2, 1) ✓. Puanlama: (a) 4, (b) 5, kontrol 1. {{neden: Verilen koordinatlarla B taban vektörlerinin lineer bileşimini al ¦ w vektörünü B tabanının bilinmeyen katsayılı bileşimine eşitle ¦ Son bileşenden başlayarak geriye yerine koymayla çöz ¦ Bulunan katsayıları B'ye göre koordinat vektörü olarak yaz ¦ Koordinatlarla taban vektörlerini toplayıp w'yi doğrula}}
> P_{E←B} = [1 1 1; 0 1 1; 0 0 1] üst üçgen olduğundan geri yerine koyma yeterlidir.

? klasik
T : M₂ₓ₂ → M₂ₓ₂, T(A) = Aᵀ dönüşümünün standart taban {E₁₁, E₁₂, E₂₁, E₂₂}'ye göre matrisini bulunuz; izini ve determinantını hesaplayınız.
= T(E₁₁) = E₁₁, T(E₁₂) = E₂₁, T(E₂₁) = E₁₂, T(E₂₂) = E₂₂. Matris (sütunlar koordinatlar): [1 0 0 0; 0 0 1 0; 0 1 0 0; 0 0 0 1]. İz = 1 + 0 + 0 + 1 = 2. det: ortadaki 2 × 2 blok [0 1; 1 0] (det −1) ⇒ det = −1. Puanlama: görüntüler 4, matris 3, iz/det 3. {{neden: Her standart taban matrisinin transpozunu al ¦  ¦ Köşegen elemanlarını toplayıp blok yapıyla determinantı incele ¦ Blok determinantlarının çarpımından toplam determinantı yaz}}
> Simetrik matrisler (boyut 3) T'nin 1 özdeğerine, ters simetrikler (boyut 1) −1 özdeğerine karşılık gelir: iz = 3 − 1 = 2.

## zor

? klasik
T : U → V ve S : V → W lineer, B, C, D sırasıyla U, V, W'nin tabanları olsun. [S ∘ T]_{D←B} = [S]_{D←C}[T]_{C←B} olduğunu gösteriniz. Bu sonucun matris çarpımının tanımıyla ilişkisini açıklayınız.
= Her u ∈ U için [S(T(u))]_D = [S]_{D←C}[T(u)]_C = [S]_{D←C}[T]_{C←B}[u]_B. Öte yandan [(S ∘ T)(u)]_D = [S ∘ T]_{D←B}[u]_B. İki ifade her [u]_B için eşit ⇒ matrisler eşit (u = bⱼ alınarak sütun sütun). İlişki: matris çarpımı tam olarak dönüşümlerin bileşkesini temsil edecek şekilde tanımlanmıştır; sıra (sağdaki önce) da bu yüzden ters görünür. Puanlama: ispat 7, yorum 3. {{neden: Dönüşüm matrisi tanımını önce S'ye sonra T'ye uygula ¦ Bileşke dönüşümün kendi matris temsilini yaz ¦ Aynı vektörün iki temsilini birbirine eşitle ¦ Her taban vektöründe eşitlikten matrislerin eşitliğini çıkar}}
> Matris çarpımının birleşme özelliği, fonksiyon bileşkesinin birleşme özelliğinden gelir.
