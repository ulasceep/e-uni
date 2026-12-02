# 1. Hafta: Lineer Denklem Sistemleri ve Gauss Eliminasyonu

## kolay

? coktan
Aşağıdaki denklemlerden hangisi lineerdir?
* 3x − 2y + √5 z = 7
- xy + z = 4
- x² − y = 1
- sin x + y = 0
- √x + y = 2
> Katsayıların irrasyonel olması sorun değildir; bilinmeyenler birinci kuvvettendir.

? coktan
Bir lineer denklem sisteminin çözüm sayısı aşağıdakilerden hangisi olamaz?
- Hiç çözüm yok
* Tam iki çözüm
- Tek çözüm
- Sonsuz çözüm
- Homojen sistemde en az bir çözüm
> İki çözüm varsa aralarındaki doğrunun her noktası da çözümdür ⇒ sonsuz.

? coktan
Aşağıdakilerden hangisi elementer satır işlemi değildir?
- İki satırın yerini değiştirmek
- Bir satırı 5 ile çarpmak
* Bir satırı 0 ile çarpmak
- Bir satıra başka bir satırın 3 katını eklemek
- Bir satırı −1/2 ile çarpmak
> Sıfırla çarpmak bilgiyi yok eder; çözüm kümesini değiştirebilir.

? coktan
Genişletilmiş matrisin satır basamak biçiminde [0 0 0 | 5] satırı varsa sistem için ne söylenir?
- Tek çözüm vardır
- Sonsuz çözüm vardır
- Homojendir
* Çözüm yoktur
- z = 5'tir
> 0 = 5 çelişkisi.

? coktan
Homojen bir sistem (Ax = 0) için hangisi her zaman doğrudur?
- Çözümü yoktur
- Tek çözümü vardır
- Sonsuz çözümü vardır
- Katsayı matrisi karedir
* En az bir çözümü (x = 0) vardır
> Aşikâr çözüm her zaman sağlar.

? dy
Her matrisin indirgenmiş satır basamak biçimi tektir.
= doğru
> SBB tek değildir ama İSBB tektir.

? klasik
x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2 sistemini Gauss eliminasyonuyla çözünüz; her satır işlemini belirtiniz.
= Genişletilmiş matris [1 1 1 | 6; 2 −1 1 | 3; 1 2 −1 | 2]. R₂ − 2R₁ ⇒ [0 −3 −1 | −9]; R₃ − R₁ ⇒ [0 1 −2 | −4]. R₂ ↔ R₃. R₃ + 3R₂ ⇒ [0 0 −7 | −21]. Geriye yerine koyma: z = 3; y − 2z = −4 ⇒ y = 2; x + y + z = 6 ⇒ x = 1. Çözüm (1, 2, 3). Kontrol: 2 − 2 + 3 = 3 ✓, 1 + 4 − 3 = 2 ✓. Puanlama: eliminasyon 6, yerine koyma 3, kontrol 1.
> Satır değiştirmek, öncüyü 1 yaparak kesirlerden kaçınmayı sağladı.

? klasik
2x + y − z = 8, −3x − y + 2z = −11, −2x + y + 2z = −3 sistemini Gauss–Jordan eliminasyonuyla çözünüz.
= Genişletilmiş matrisi İSBB'ye getiririz: R₁/2 ⇒ [1 1/2 −1/2 | 4]; R₂ + 3R₁ ⇒ [0 1/2 1/2 | 1]; R₃ + 2R₁ ⇒ [0 2 1 | 5]. 2R₂ ⇒ [0 1 1 | 2]; R₃ − 2R₂ ⇒ [0 0 −1 | 1] ⇒ z = −1. Yukarı doğru sıfırlayarak: y = 2 − z = 3; x = 4 − y/2 + z/2 = 4 − 1,5 − 0,5 = 2. Çözüm (2, 3, −1). Kontrol: 4 + 3 + 1 = 8 ✓; −6 − 3 − 2 = −11 ✓; −4 + 3 − 2 = −3 ✓. Puanlama: İSBB işlemleri 7, çözüm ve kontrol 3.
> Gauss–Jordan'da çözüm son matristen doğrudan okunur.

? klasik
x + 2y − z = 1, 2x + 5y + z = 7, x + 3y + 2z = 6 sisteminin çözüm kümesini parametrik olarak yazınız.
= R₂ − 2R₁ ⇒ [0 1 3 | 5]; R₃ − R₁ ⇒ [0 1 3 | 5]; R₃ − R₂ ⇒ [0 0 0 | 0]. Tutarlı; z sütununda öncü yok ⇒ z = t serbest. y = 5 − 3t; x = 1 − 2y + z = 1 − 10 + 6t + t = 7t − 9. Çözüm: (x, y, z) = (7t − 9, 5 − 3t, t), t ∈ ℝ. Örneğin t = 1: (−2, 2, 1) ⇒ 2(−2) + 10 + 1 = 7 ✓. Puanlama: eliminasyon 4, serbest değişken 3, parametrik çözüm 3.
> Geometrik olarak üç düzlem bir doğru boyunca kesişir.

? klasik
x − y + 2z = 3, 2x + y − z = 1, 3x + z = 5 sisteminin çözümü olmadığını satır işlemleriyle gösteriniz ve geometrik anlamını yorumlayınız.
= R₂ − 2R₁ ⇒ [0 3 −5 | −5]; R₃ − 3R₁ ⇒ [0 3 −5 | −4]; R₃ − R₂ ⇒ [0 0 0 | 1] ⇒ 0 = 1 çelişkisi, çözüm yok. (Kısa yol: ilk iki denklemin toplamı 3x + z = 4, üçüncü 3x + z = 5 diyor.) Geometrik: üç düzlemin ortak noktası yok; herhangi ikisinin kesişim doğrusu üçüncü düzleme paraleldir. Puanlama: eliminasyon 5, sonuç 3, yorum 2.
> Tutarsızlık, katsayı kısmının sıfırlanıp sağ tarafın sıfırlanmamasıyla görülür.

? klasik
Aşağıdaki matrislerin satır basamak biçimde (SBB), indirgenmiş satır basamak biçimde (İSBB) olup olmadığını belirtiniz: A = [1 0 2; 0 1 3; 0 0 0], B = [1 2 0; 0 0 1; 0 1 0], C = [1 3 0 4; 0 0 1 2], D = [2 1 3; 0 1 4; 0 0 5].
= A: SBB ve İSBB (öncüler 1, öncü sütunlarında başka eleman 0). B: SBB değil — üçüncü satırın öncüsü (2. sütun), ikinci satırın öncüsünün (3. sütun) solunda. C: SBB ve İSBB. D: SBB'dir, İSBB değildir (öncüler 1 değil, öncülerin üstünde sıfır olmayan elemanlar var). Puanlama: her matris 2,5.
> İSBB koşulu: öncü 1 ve öncü sütununda tek sıfırdan farklı eleman.

? klasik
Kimyasal denklemi lineer sistem kurarak denkleştiriniz: a C₃H₈ + b O₂ → c CO₂ + d H₂O.
= Atom dengeleri: C: 3a = c; H: 8a = 2d; O: 2b = 2c + d. Homojen sistem; d = 4t alınırsa a = t, c = 3t, b = (2c + d)/2 = (6t + 4t)/2 = 5t. En küçük tam sayılar t = 1: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Puanlama: sistem kurma 4, çözüm 4, sonuç 2.
> Bilinmeyen sayısı denklem sayısından fazla olan homojen sistemin sonsuz çözümü vardır; en küçük tam sayıyı seçeriz.

## orta

? coktan
x + 2y = 3 ve 2x + ay = b sisteminin sonsuz çözümü olması için (a, b) ne olmalıdır?
* (4, 6)
- (2, 3)
- (4, 3)
- (2, 6)
- (6, 4)
> İkinci denklem birincinin 2 katı olmalı.

? coktan
x + y + z = 0, x − y + 2z = 0, 2x + 3z = 0 homojen sistemi için hangisi doğrudur?
- Yalnızca aşikâr çözümü vardır
* Sonsuz çözümü vardır
- Çözümü yoktur
- Tam iki çözümü vardır
- x = 1, y = 1, z = 1 bir çözümdür
> R₁ + R₂ = R₃ ⇒ bir denklem gereksiz; serbest değişken var.

? coktan
3 denklem ve 5 bilinmeyenli homojen bir sistem için ne kesindir?
- Tek çözüm
- Çözümsüz
* Sonsuz çözüm
- Katsayı matrisi tersinir
- Yalnızca aşikâr çözüm
> En fazla 3 öncü; en az 2 serbest değişken.

? coktan
y = ax² + bx + c parabolü (1, 2), (2, 3), (3, 6) noktalarından geçiyorsa a + b + c kaçtır?
- 1
- 3
- 6
* 2
- 0
> (1, 2) noktası doğrudan a + b + c = 2 verir.

? coktan
Genişletilmiş matrisin İSBB'si [1 0 −2 | 3; 0 1 4 | −1; 0 0 0 | 0] ise çözüm kümesi nedir?
- (3, −1, 0) tek çözüm
- (3 − 2t, −1 + 4t, t)
- Çözüm yok
- (−2, 4, 1)
* (3 + 2t, −1 − 4t, t)
> x − 2z = 3, y + 4z = −1.

? dy
Ax = b'nin iki farklı çözümünün farkı, Ax = 0 homojen sisteminin bir çözümüdür.
= doğru
> A(x₁ − x₂) = b − b = 0.

? klasik
x + y + kz = 1, x + ky + z = 1, kx + y + z = 1 sistemini k parametresine göre tartışınız: hangi k değerlerinde tek çözüm, sonsuz çözüm, çözümsüzlük vardır? Tek çözümü bulunuz.
= Katsayı determinantı: −(k − 1)²(k + 2). Üç denklemi topla: (k + 2)(x + y + z) = 3. (i) k ≠ 1, k ≠ −2: tek çözüm; simetri gereği x = y = z ⇒ (k + 2)x = 1 ⇒ x = y = z = 1/(k + 2). (ii) k = 1: üç denklem de x + y + z = 1 ⇒ sonsuz çözüm (iki serbest parametre). (iii) k = −2: toplam denklem 0 = 3 ⇒ çözüm yok. Puanlama: determinant 3, her durum 2, tek çözüm 1.
> Parametreli sistemlerde önce katsayı determinantının sıfır olduğu değerler bulunur, sonra bu değerler tek tek incelenir.

? klasik
x + y − z = 2, 2x + 3y + z = 1, 3x + 4y + kz = 5 sistemini k'ya göre tartışınız.
= R₂ − 2R₁ ⇒ [0 1 3 | −3]; R₃ − 3R₁ ⇒ [0 1 k + 3 | −1]; R₃ − R₂ ⇒ [0 0 k | 2]. k ≠ 0: kz = 2 ⇒ z = 2/k tek çözüm (y = −3 − 6/k, x = 2 − y + z = 5 + 8/k). k = 0: [0 0 0 | 2] ⇒ çözüm yok. Sonsuz çözüm hiçbir k için olmaz. Puanlama: eliminasyon 5, tartışma 3, tek çözüm 2.
> Kontrol (k = 2): (9, −6, 1) ⇒ 9 − 6 − 1 = 2 ✓, 18 − 18 + 1 = 1 ✓, 27 − 24 + 2 = 5 ✓.

? klasik
x + 2y + 3z = 4, 2x + 5y + 3z = 1, x + 8z = 21 sistemini Gauss–Jordan yöntemiyle çözünüz.
= R₂ − 2R₁ ⇒ [0 1 −3 | −7]; R₃ − R₁ ⇒ [0 −2 5 | 17]; R₃ + 2R₂ ⇒ [0 0 −1 | 3] ⇒ z = −3. R₂ + 3R₃' ⇒ y = −7 + 3z = −16. x = 4 − 2y − 3z = 4 + 32 + 9 = 45. Çözüm (45, −16, −3). Kontrol: 90 − 80 − 9 = 1 ✓; 45 − 24 = 21 ✓. Puanlama: eliminasyon 6, çözüm 2, kontrol 2.
> Büyük sayılar çıkması hatayı göstermez; mutlaka yerine koyarak kontrol edin.

? klasik
Bir konser için öğrenci (20 TL), tam (35 TL) ve VIP (60 TL) bilet satılmıştır. Toplam 100 bilet satılmış, gelir 4200 TL olmuş, tam bilet sayısı öğrenci biletinin iki katıdır. Her türden kaç bilet satıldığını lineer sistem kurup çözünüz.
= Öğrenci s, tam t, VIP v: s + t + v = 100; 20s + 35t + 60v = 4200; t − 2s = 0. t = 2s ⇒ v = 100 − 3s ⇒ 20s + 70s + 6000 − 180s = 4200 ⇒ −90s = −1800 ⇒ s = 20, t = 40, v = 40. Kontrol: 400 + 1400 + 2400 = 4200 ✓. Puanlama: sistem 4, çözüm 4, kontrol 2.
> Sözel problemlerde bilinmeyenleri açıkça tanımlamak puanın önemli kısmıdır.

? klasik
y = ax² + bx + c parabolünün (1, 2), (2, 3) ve (3, 6) noktalarından geçmesi için a, b, c'yi lineer sistem kurarak bulunuz.
= a + b + c = 2; 4a + 2b + c = 3; 9a + 3b + c = 6. İkinciden birinciyi: 3a + b = 1; üçüncüden ikinciyi: 5a + b = 3 ⇒ 2a = 2 ⇒ a = 1, b = −2, c = 3. Parabol y = x² − 2x + 3. Kontrol: x = 3 ⇒ 9 − 6 + 3 = 6 ✓. Puanlama: sistem 4, çözüm 4, kontrol 2.
> n + 1 noktadan n. dereceden en fazla bir polinom geçer (x'ler farklıysa tam bir tane).

? klasik
x₁ + 2x₂ − x₃ + x₄ = 0, 2x₁ + 4x₂ − x₃ + 3x₄ = 0 homojen sisteminin genel çözümünü bulunuz ve iki bağımsız çözüm vektörü yazınız.
= R₂ − 2R₁ ⇒ [0 0 1 1 | 0]. R₁ + R₂ ⇒ [1 2 0 2 | 0]. Öncüler x₁, x₃; serbest x₂ = s, x₄ = t. x₃ = −t, x₁ = −2s − 2t. Genel çözüm: s(−2, 1, 0, 0) + t(−2, 0, −1, 1). Bağımsız çözümler: (−2, 1, 0, 0) ve (−2, 0, −1, 1). Kontrol: ikincisi 1. denklemde −2 + 1 + 1 = 0 ✓, 2. denklemde −4 + 1 + 3 = 0 ✓. Puanlama: İSBB 4, genel çözüm 4, vektörler 2.
> Homojen sistemin çözümleri her zaman sıfırdan geçen bir doğru, düzlem vb. oluşturur.

## zor

? coktan
Ax = b sisteminin bir özel çözümü x_p ve Ax = 0'ın genel çözümü x_h ise Ax = b'nin genel çözümü nedir?
* x_p + x_h
- x_p · x_h
- x_p − 2x_h
- Yalnızca x_p
- x_h
> Lineerlik: A(x_p + x_h) = b + 0.

? coktan
x − y + 2z = 3, 2x + y − z = 1, 3x + z = c sisteminin çözümü olması için c kaç olmalıdır?
- 3
* 4
- 5
- 0
- Her c için çözüm vardır
> R₁ + R₂ = 3x + z = 4.

? coktan
Bir sistemin genişletilmiş matrisi 4 × 6 boyutundadır ve katsayı kısmında 3 öncü vardır. Sistem tutarlıysa kaç serbest değişken vardır?
- 1
- 3
* 2
- 0
- 6
> 5 bilinmeyen − 3 öncü = 2.

? coktan
x + y + kz = 1, x + ky + z = 1, kx + y + z = 1 sistemi k = −2 için nasıldır?
- Tek çözümlü
- Sonsuz çözümlü
- Homojen
* Çözümsüz
- x = y = z = 1 çözümdür
> Toplam: (k + 2)(x + y + z) = 3 ⇒ 0 = 3.

? coktan
İki farklı düzlemin oluşturduğu 2 denklem 3 bilinmeyenli sistemin çözüm sayısı ne olabilir?
- Yalnızca tek çözüm
- Tam iki
- Yalnızca hiç
- Yalnızca tek veya hiç
* Sonsuz veya hiç
> Kesişen düzlemler bir doğru (sonsuz), paralel düzlemler kesişmez.

? dy
Denklem sayısı bilinmeyen sayısından fazla olan bir sistemin çözümü hiçbir zaman yoktur.
= yanlış
> Örneğin x = 1, y = 2, x + y = 3 sisteminin tek çözümü vardır.

? klasik
a + b + c + d = 10, a − b + c − d = −2, 2a + b − c + d = 5, a + 2b + 3c − d = 10 sistemini Gauss eliminasyonuyla çözünüz.
= R₂ − R₁ ⇒ [0 −2 0 −2 | −12] ⇒ b + d = 6. R₃ − 2R₁ ⇒ [0 −1 −3 −1 | −15]. R₄ − R₁ ⇒ [0 1 2 −2 | 0]. b + d = 6'yı kullanarak: R₃: −(b + d) − 3c = −15 ⇒ −6 − 3c = −15 ⇒ c = 3. R₄: b + 2c − 2d = 0 ⇒ b − 2d = −6; b + d = 6 ile ⇒ 3d = 12 ⇒ d = 4, b = 2. a = 10 − 2 − 3 − 4 = 1. Çözüm (1, 2, 3, 4). Kontrol: 1 + 4 + 9 − 4 = 10 ✓. Puanlama: eliminasyon 6, çözüm 2, kontrol 2.
> Elde edilen ara denklemleri (b + d = 6 gibi) akıllıca kullanmak işlemi kısaltır.

? klasik
Bir kare yol ağında kavşaklar A, B, C, D'dir; tek yönlü yollarda akışlar x₁ (A→B), x₂ (B→C), x₃ (C→D), x₄ (D→A) araç/saat. Dış akışlar: A'ya 400 girer, 300 çıkar; B'ye 200 girer, 350 çıkar; C'ye 250 girer, 100 çıkar; D'ye 150 girer, 250 çıkar. (a) Kavşak denklemlerini yazınız, (b) genel çözümü bulunuz, (c) tüm akışların negatif olmaması için x₄'ün en küçük değerini bulunuz.
= (a) Giren = çıkan: A: x₄ + 400 = x₁ + 300; B: x₁ + 200 = x₂ + 350; C: x₂ + 250 = x₃ + 100; D: x₃ + 150 = x₄ + 250. (b) x₄ = t: x₁ = t + 100, x₂ = x₁ − 150 = t − 50, x₃ = x₂ + 150 = t + 100; D denklemi x₃ − x₄ = 100 ✓ (bir denklem gereksiz). (c) x₂ = t − 50 ≥ 0 ⇒ t ≥ 50; en küçük x₄ = 50 (o zaman x₁ = 150, x₂ = 0, x₃ = 150). Puanlama: (a) 3, (b) 4, (c) 3.
> Toplam dış giriş (1000) = toplam dış çıkış (1000) olduğu için sistem tutarlıdır.

? klasik
x + 2y = 3, 2x + ay = b sistemini a ve b parametrelerine göre tartışınız. Geometrik yorumunu yapınız.
= R₂ − 2R₁ ⇒ [0  a − 4 | b − 6]. (i) a ≠ 4: tek çözüm y = (b − 6)/(a − 4), x = 3 − 2y; iki doğru kesişir. (ii) a = 4, b = 6: 0 = 0 ⇒ sonsuz çözüm (x = 3 − 2t, y = t); doğrular çakışık. (iii) a = 4, b ≠ 6: 0 = b − 6 ≠ 0 ⇒ çözüm yok; doğrular paralel. Puanlama: eliminasyon 3, her durum 2, yorum 1.
> Eğimler eşitse (a = 4) doğrular ya paralel ya çakışıktır.

? klasik
x² + y² + ax + by + c = 0 çemberinin (0, 0), (2, 0) ve (0, 4) noktalarından geçmesi için a, b, c'yi bulunuz; çemberin merkezini ve yarıçapını yazınız.
= (0, 0): c = 0. (2, 0): 4 + 2a + c = 0 ⇒ a = −2. (0, 4): 16 + 4b + c = 0 ⇒ b = −4. Çember: x² + y² − 2x − 4y = 0 ⇒ (x − 1)² + (y − 2)² = 5. Merkez (1, 2), yarıçap √5. Puanlama: sistem 4, çözüm 3, merkez–yarıçap 3.
> Denklem a, b, c'ye göre lineerdir; x, y'nin karesel olması sorun değildir.

? klasik
(a) Ax = 0 homojen sisteminin iki çözümü u ve v ise u + v ve cu'nun da çözüm olduğunu gösteriniz. (b) Ax = b (b ≠ 0) için aynı özelliğin neden geçerli olmadığını açıklayınız. (c) Ax = b'nin iki farklı çözümü varsa sonsuz çözümü olduğunu gösteriniz.
= (a) A(u + v) = Au + Av = 0 + 0 = 0; A(cu) = cAu = 0. (b) Au = b, Av = b ⇒ A(u + v) = 2b ≠ b; çözümler kümesi toplama altında kapalı değildir. (c) x₁ ≠ x₂ çözüm ise her t için x = x₁ + t(x₂ − x₁): Ax = b + t(b − b) = b. Farklı t'ler farklı vektör verir (x₂ − x₁ ≠ 0) ⇒ sonsuz çözüm. Puanlama: (a) 3, (b) 3, (c) 4.
> Bu, "tam iki çözüm olamaz" ifadesinin ispatıdır.

? klasik
x + 2y + z = 3, 2x + 4y + 3z = 8, −x − 2y + z = 1 sistemini çözünüz. Hangi değişkenin serbest olduğunu ve neden belirtiniz.
= R₂ − 2R₁ ⇒ [0 0 1 | 2]; R₃ + R₁ ⇒ [0 0 2 | 4]; R₃ − 2R₂ ⇒ [0 0 0 | 0]. Tutarlı. Öncüler 1. ve 3. sütunda; y'nin sütununda öncü yok ⇒ y = t serbest. z = 2, x = 3 − 2t − 2 = 1 − 2t. Çözüm (1 − 2t, t, 2). Puanlama: eliminasyon 4, serbest değişken 3, çözüm 3.
> Serbest değişken her zaman son değişken olmak zorunda değildir.

## kolay

? klasik
Lineer bir denklem ile lineer olmayan bir denklemin farkını açıklayınız. Aşağıdakileri sınıflandırınız: (a) 2x − 3y + z = 0, (b) x + y² = 4, (c) x/2 + πy = e, (d) xy = 1, (e) 3x + 2 = y − z.
= Lineer denklemde bilinmeyenler yalnızca birinci kuvvetten bulunur ve birbirleriyle çarpılmaz; katsayılar herhangi gerçek sayı olabilir. (a) lineer, (b) lineer değil (y²), (c) lineer (π, e sabit), (d) lineer değil (çarpım), (e) lineer (3x − y + z = −2 olarak yazılır). Puanlama: tanım 5, her şık 1.
> Sabit katsayıların irrasyonel olması lineerliği bozmaz.

? klasik
İki bilinmeyenli iki denklemli bir sistemin tek çözümlü, sonsuz çözümlü ve çözümsüz olduğu durumlara birer örnek veriniz; her birini geometrik olarak yorumlayınız.
= Tek çözüm: x + y = 3, x − y = 1 ⇒ (2, 1); doğrular bir noktada kesişir. Sonsuz: x + y = 3, 2x + 2y = 6 ⇒ (3 − t, t); doğrular çakışıktır. Çözümsüz: x + y = 3, x + y = 5; doğrular paraleldir, kesişmez. Puanlama: her durum (örnek + yorum) 3, genel açıklama 1.
> Eğimler farklıysa tek çözüm; eğimler aynıysa ya sonsuz ya hiç.

? klasik
[1 −2 1 | 0; 2 1 −3 | 5; 4 −7 1 | −1] genişletilmiş matrisini önce satır basamak, sonra indirgenmiş satır basamak biçime getiriniz ve sistemin çözümünü yazınız.
= R₂ − 2R₁ ⇒ [0 5 −5 | 5] ⇒ R₂/5 ⇒ [0 1 −1 | 1]. R₃ − 4R₁ ⇒ [0 1 −3 | −1]. R₃ − R₂ ⇒ [0 0 −2 | −2] ⇒ R₃/(−2) ⇒ [0 0 1 | 1] (SBB). İSBB: R₂ + R₃ ⇒ [0 1 0 | 2]; R₁ − R₃ ⇒ [1 −2 0 | −1]; R₁ + 2R₂ ⇒ [1 0 0 | 3]. Çözüm x = 3, y = 2, z = 1. Kontrol: 6 + 2 − 3 = 5 ✓; 12 − 14 + 1 = −1 ✓. Puanlama: SBB 4, İSBB 4, çözüm 2.
> İSBB'de katsayı kısmı birim matris olursa çözüm tektir.

## zor

? klasik
a, b, c'ye bağlı olarak x + 2y − 3z = a, 2x + 3y + 3z = b, 5x + 9y − 6z = c sisteminin tutarlı olması için a, b, c arasında hangi koşul gerekir? Bu koşul sağlanınca çözüm sayısı nedir?
= R₂ − 2R₁ ⇒ [0 −1 9 | b − 2a]; R₃ − 5R₁ ⇒ [0 −1 9 | c − 5a]; R₃ − R₂ ⇒ [0 0 0 | c − 5a − b + 2a] = [0 0 0 | c − 3a − b]. Tutarlılık koşulu: c = 3a + b. Sağlandığında z serbest ⇒ sonsuz çözüm. (Örnek: a = 1, b = 1, c = 4.) Puanlama: eliminasyon 5, koşul 3, çözüm sayısı 2.
> Üçüncü denklemin katsayıları, ilk ikisinin birleşimidir: 3R₁ + R₂ = (5, 9, −6).
