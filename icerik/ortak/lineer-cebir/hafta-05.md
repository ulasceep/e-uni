# 5. Hafta: Ek Matris, Cramer Kuralı ve Determinant Uygulamaları

## kolay

? coktan
Ek (adjoint) matris nasıl tanımlanır?
- Kofaktör matrisinin kendisi
* Kofaktör matrisinin devriği
- Minör matrisinin devriği
- A'nın devriği
- A⁻¹'in devriği
> adj A = Cᵀ.

? coktan
A · adj(A) neye eşittir?
- I
* det(A) · I
- A²
- adj(A)²
- 0
> Temel eşitlik.

? coktan
Cramer kuralında x₂ nasıl bulunur?
- det A / det A₂
* det A₂ / det A (A₂: 2. sütunu b ile değiştirilmiş A)
- det A₂ · det A
- A₂'nin 2. satırının toplamı
- (A⁻¹)₂₂ · b₂
> xᵢ = det Aᵢ / det A.

? coktan
adj [2 1; 1 3] matrisi nedir?
- [2 −1; −1 3]
* [3 −1; −1 2]
- [3 1; 1 2]
- [−3 1; 1 −2]
- [2 1; 1 3]
> Köşegeni değiştir, diğerlerinin işaretini değiştir.

? coktan
Homojen Ax = 0 sisteminin (A kare) aşikâr olmayan çözümü olması için gerek ve yeter koşul nedir?
- det A = 1
* det A = 0
- det A ≠ 0
- A simetrik
- A köşegen
> det ≠ 0 ise tek çözüm x = 0'dır.

? dy
Cramer kuralı, katsayı determinantı sıfır olan sistemlere de uygulanabilir.
= yanlış
> det A = 0 ise bölme tanımsızdır; sistem eliminasyonla incelenir.

? klasik
3x − 2y = 4, 5x + 4y = 20 sistemini Cramer kuralıyla çözünüz.
= det A = det [3 −2; 5 4] = 12 + 10 = 22. det A₁ = det [4 −2; 20 4] = 16 + 40 = 56 ⇒ x = 56/22 = 28/11. det A₂ = det [3 4; 5 20] = 60 − 20 = 40 ⇒ y = 40/22 = 20/11. Kontrol: 3·28/11 − 2·20/11 = (84 − 40)/11 = 4 ✓; 5·28/11 + 4·20/11 = (140 + 80)/11 = 20 ✓. Puanlama: determinantlar 6, çözüm 2, kontrol 2.
> Kesirli sonuçlarda kontrol özellikle önemlidir.

? klasik
x + y + z = 6, x − y + 2z = 5, 2x + y − z = 1 sistemini Cramer kuralıyla çözünüz.
= det A = det [1 1 1; 1 −1 2; 2 1 −1] = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = −1 + 5 + 3 = 7. det A₁ = det [6 1 1; 5 −1 2; 1 1 −1] = 6(1 − 2) − 1(−5 − 2) + 1(5 + 1) = −6 + 7 + 6 = 7 ⇒ x = 1. det A₂ = det [1 6 1; 1 5 2; 2 1 −1] = 1(−5 − 2) − 6(−1 − 4) + 1(1 − 10) = −7 + 30 − 9 = 14 ⇒ y = 2. det A₃ = det [1 1 6; 1 −1 5; 2 1 1] = 1(−1 − 5) − 1(1 − 10) + 6(1 + 2) = −6 + 9 + 18 = 21 ⇒ z = 3. Çözüm (1, 2, 3). Puanlama: det A 2, her bilinmeyen 2,5 (toplam 7,5), kontrol 0,5.
> Kontrol: 2 + 2 − 3 = 1 ✓.

? klasik
A = [1 1 1; 1 −1 2; 2 1 −1] matrisinin kofaktör matrisini, ek matrisini ve tersini bulunuz.
= C₁₁ = (1 − 2) = −1, C₁₂ = −(−1 − 4) = 5, C₁₃ = (1 + 2) = 3; C₂₁ = −(−1 − 1) = 2, C₂₂ = (−1 − 2) = −3, C₂₃ = −(1 − 2) = 1; C₃₁ = (2 + 1) = 3, C₃₂ = −(2 − 1) = −1, C₃₃ = (−1 − 1) = −2. C = [−1 5 3; 2 −3 1; 3 −1 −2], adj A = Cᵀ = [−1 2 3; 5 −3 −1; 3 1 −2]. det A = 1·C₁₁ + 1·C₁₂ + 1·C₁₃ = 7 ⇒ A⁻¹ = (1/7)[−1 2 3; 5 −3 −1; 3 1 −2]. Kontrol: 1. satır × 1. sütun: (−1 + 5 + 3)/7 = 1 ✓. Puanlama: kofaktörler 5, adj 2, ters 2, kontrol 1.
> Devriği almadan kofaktör matrisini det'e bölmek en sık yapılan hatadır.

? klasik
Köşeleri (2, 1), (5, 3) ve (1, 6) olan üçgenin alanını determinant formülüyle bulunuz.
= Alan = (1/2)|det [2 1 1; 5 3 1; 1 6 1]|. det = 2(3 − 6) − 1(5 − 1) + 1(30 − 3) = −6 − 4 + 27 = 17 ⇒ Alan = 17/2 = 8,5 birim². Kontrol (kenar vektörleriyle): (3, 2), (−1, 5) ⇒ (1/2)|15 + 2| = 8,5 ✓. Puanlama: formül 3, determinant 5, sonuç 2.
> Determinant sıfır çıksaydı üç nokta doğrusal olurdu.

? klasik
(1, 2) ve (3, 8) noktalarından geçen doğrunun denklemini determinantla bulunuz. (5, 14) noktası bu doğru üzerinde midir?
= det [x y 1; 1 2 1; 3 8 1] = 0 ⇒ x(2 − 8) − y(1 − 3) + (8 − 6) = −6x + 2y + 2 = 0 ⇒ y = 3x − 1. (5, 14): 3·5 − 1 = 14 ✓ doğru üzerindedir (eşdeğer: det [5 14 1; 1 2 1; 3 8 1] = 0). Puanlama: determinant kurulumu 3, açılım 4, nokta kontrolü 3.
> Üç noktanın doğrusallığı ile "üçgen alanı sıfır" aynı koşuldur.

## orta

? coktan
det A = 3 olan 3 × 3 A için det(adj A) kaçtır?
- 3
* 9
- 27
- 1/3
- 1
> (det A)ⁿ⁻¹ = 3².

? coktan
x + y = 2, 2x + 3y = 5 sisteminde Cramer kuralıyla y kaçtır?
- 2
* 1
- 3
- −1
- 5
> det A = 1, det A₂ = 5 − 4 = 1.

? coktan
Köşeleri O(0, 0, 0), (1, 0, 0), (0, 2, 0), (1, 1, 3) olan dört yüzlünün hacmi nedir?
- 6
* 1
- 3
- 2
- 1/2
> (1/6)|det| = 6/6.

? coktan
(1, 1), (3, 5), (5, k) noktalarının doğrusal olması için k kaç olmalıdır?
- 7
* 9
- 10
- 11
- 8
> Eğim 2: k = 5 + 2·2.

? coktan
a x + y = 1, x + a y = 1 sisteminin tek çözümü olmaması için a ne olmalıdır?
- a = 0
* a = 1 veya a = −1
- Yalnızca a = 1
- a = 2
- Her a için tek çözüm vardır
> det = a² − 1 = 0.

? dy
A tersinirse adj(A) da tersinirdir.
= doğru
> det(adj A) = (det A)ⁿ⁻¹ ≠ 0.

? klasik
2x − y + 3z = 9, x + 2y − z = −3, 3x + y + z = 4 sisteminde yalnızca z'yi Cramer kuralıyla bulunuz; sonra x ve y'yi de bulup çözümü kontrol ediniz.
= det A = det [2 −1 3; 1 2 −1; 3 1 1] = 2(2 + 1) + 1(1 + 3) + 3(1 − 6) = 6 + 4 − 15 = −5. det A₃ = det [2 −1 9; 1 2 −3; 3 1 4] = 2(8 + 3) + 1(4 + 9) + 9(1 − 6) = 22 + 13 − 45 = −10 ⇒ z = 2. det A₁ = −5 ⇒ x = 1; det A₂ = 5 ⇒ y = −1. Kontrol: 2 + 1 + 6 = 9 ✓; 1 − 2 − 2 = −3 ✓; 3 − 1 + 2 = 4 ✓. Puanlama: det A 3, z 4, x ve y 2, kontrol 1.
> Tek bir bilinmeyen sorulduğunda Cramer, tam eliminasyondan hızlıdır.

? klasik
A = [1 0 2; 2 −1 3; 4 1 8] matrisinin ek matrisini bulup A⁻¹'i adj(A)/det(A) formülüyle hesaplayınız.
= Kofaktörler: C₁₁ = (−8 − 3) = −11, C₁₂ = −(16 − 12) = −4, C₁₃ = (2 + 4) = 6; C₂₁ = −(0 − 2) = 2, C₂₂ = (8 − 8) = 0, C₂₃ = −(1 − 0) = −1; C₃₁ = (0 + 2) = 2, C₃₂ = −(3 − 4) = 1, C₃₃ = (−1 − 0) = −1. adj A = Cᵀ = [−11 2 2; −4 0 1; 6 −1 −1]. det A = 1·(−11) + 0 + 2·6 = 1 ⇒ A⁻¹ = adj A = [−11 2 2; −4 0 1; 6 −1 −1]. Puanlama: kofaktörler 5, adj 2, det 2, ters 1.
> 3. haftada Gauss–Jordan ile bulunan sonuçla aynıdır.

? klasik
x + 2y − z = 1, 2x − y + z = 2, 3x + y + kz = c sistemini k ve c'ye göre tartışınız.
= det A = det [1 2 −1; 2 −1 1; 3 1 k] = 1(−k − 1) − 2(2k − 3) − 1(2 + 3) = −k − 1 − 4k + 6 − 5 = −5k. (i) k ≠ 0: tek çözüm (her c için). (ii) k = 0: R₁ + R₂ = 3x + y = 3, üçüncü denklem 3x + y = c. c = 3 ise sonsuz çözüm (x = 1 − t/5, y = 3t/5, z = t); c ≠ 3 ise çözüm yok. Puanlama: determinant 4, k ≠ 0 2, k = 0 tartışması 4.
> det = 0 durumunda Cramer sonuç vermez; eliminasyonla incelenir.

? klasik
A·adj(A) = det(A)·I eşitliğinin (1, 1) ve (1, 2) elemanlarını 3 × 3 genel bir matris için açarak neden doğru olduğunu açıklayınız.
= (A·adj A)₁₁ = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = det A (1. satır boyunca kofaktör açılımı). (A·adj A)₁₂ = a₁₁C₂₁ + a₁₂C₂₂ + a₁₃C₂₃: bu, 2. satırı 1. satırla değiştirilmiş matrisin 2. satır boyunca açılımıdır; o matrisin iki satırı aynı olduğundan determinantı 0'dır. Böylece köşegen elemanlar det A, diğerleri 0 ⇒ det A·I. Puanlama: (1, 1) 4, (1, 2) 6.
> "Yabancı kofaktörlerle açılım sıfırdır" ilkesi.

? klasik
x + ky + z = 1, kx + y + z = 1, x + y + kz = 1 sistemini k'ya göre tartışınız; tek çözümü Cramer kuralıyla bulunuz.
= det A = det [1 k 1; k 1 1; 1 1 k] = −(k − 1)²(k + 2). (i) k ≠ 1, −2: tek çözüm; denklemler toplanırsa (k + 2)(x + y + z) = 3, ve simetriden x = y = z = 1/(k + 2) (Cramer ile det A₁ = det A₂ = det A₃ = −(k − 1)²). (ii) k = 1: üç denklem x + y + z = 1 ⇒ sonsuz çözüm. (iii) k = −2: toplam 0 = 3 ⇒ çözüm yok. Puanlama: determinant 4, durumlar 4, Cramer 2.
> Kontrol k = 0: (1/2, 1/2, 1/2) ⇒ 1/2 + 0 + 1/2 = 1 ✓.

? klasik
Köşeleri O(0, 0, 0), A(1, 0, 0), B(0, 2, 0) ve C(1, 1, 3) olan dört yüzlünün hacmini bulunuz. Bu sonucu, aynı üç vektörün oluşturduğu paralelyüzün hacmiyle ilişkilendiriniz.
= Paralelyüz hacmi = |det [1 0 0; 0 2 0; 1 1 3]| = |1·(6 − 0)| = 6. Dört yüzlü hacmi paralelyüzün 1/6'sıdır ⇒ 1 birim³. Kontrol: taban üçgeni OAB alanı (1/2)·1·2 = 1, yükseklik 3 (C'nin z koordinatı) ⇒ (1/3)·1·3 = 1 ✓. Puanlama: determinant 4, hacim 3, kontrol 3.
> 1/6 çarpanı, bir küpün 6 eş dört yüzlüye bölünebilmesinden gelir.

## zor

? coktan
A 3 × 3 tersinir ise adj(adj A) neye eşittir?
- A
* (det A) · A
- (det A)² · A
- A⁻¹
- adj A
> Genel: (det A)ⁿ⁻² A.

? coktan
Tam sayılı bir A matrisinin tersinin de tam sayılı olması için yeterli koşul nedir?
- det A > 0
* det A = ±1
- A simetrik
- det A çift
- A köşegen
> A⁻¹ = adj A / det A; adj A tam sayılıdır.

? coktan
det [1 1 1; 2 3 a; 4 9 a²] = 0 olması için a hangi değerleri alır?
- 0 ve 1
* 2 ve 3
- −2 ve −3
- 1 ve 4
- Yalnızca 3
> Vandermonde: (3 − 2)(a − 2)(a − 3).

? coktan
Cramer kuralıyla n × n bir sistemi çözmek için kaç determinant hesaplanır?
- n
* n + 1
- 2n
- n²
- 1
> det A ve n tane det Aᵢ.

? coktan
x + y + z = 3, 2x + 2y + 2z = 6, 3x + 3y + 3z = 9 sisteminin çözüm kümesinin boyutu (serbest parametre sayısı) kaçtır?
- 0
- 1
* 2
- 3
- Çözüm yok
> Tek bağımsız denklem; iki serbest değişken.

? dy
A ve B n × n tersinir ise adj(AB) = adj(A)·adj(B)'dir.
= yanlış
> adj(AB) = adj(B)·adj(A) (sıra ters).

? klasik
A n × n tersinir ise (a) det(adj A) = (det A)ⁿ⁻¹, (b) adj(adj A) = (det A)ⁿ⁻² A olduğunu gösteriniz.
= (a) A·adj A = det A·I ⇒ det A·det(adj A) = (det A)ⁿ ⇒ det(adj A) = (det A)ⁿ⁻¹. (b) adj A tersinir ve (adj A)⁻¹ = A/det A. Aynı formül adj A için: adj(adj A) = det(adj A)·(adj A)⁻¹ = (det A)ⁿ⁻¹·A/det A = (det A)ⁿ⁻² A. Puanlama: (a) 4, (b) 6.
> 3 × 3 için adj(adj A) = (det A)·A.

? klasik
Tam sayılı bir A matrisinin A⁻¹'inin de tam sayılı olması için det A = ±1'in yeterli ve gerekli olduğunu gösteriniz.
= Yeterli: det A = ±1 ⇒ A⁻¹ = ±adj A; kofaktörler tam sayıların çarpım/toplamları olduğundan tam sayıdır. Gerekli: A ve A⁻¹ tam sayılı ⇒ det A ve det A⁻¹ tam sayıdır; det A·det A⁻¹ = 1 ⇒ iki tam sayının çarpımı 1 ⇒ det A = ±1. Puanlama: yeterlilik 5, gereklilik 5.
> Bu matrisler (unimodüler) şifrelemede ve kafes yapılarında kullanılır.

? klasik
Bir ızgara üzerinde (0, 0), (4, 1), (3, 5), (1, 4) köşeli dörtgenin alanını üçgenlere bölüp determinantla bulunuz.
= Dörtgeni (0, 0)–(4, 1)–(3, 5) ve (0, 0)–(3, 5)–(1, 4) üçgenlerine böl. Birinci: (1/2)|det [4 1; 3 5]| = (1/2)|20 − 3| = 8,5. İkinci: (1/2)|det [3 5; 1 4]| = (1/2)|12 − 5| = 3,5. Toplam 12 birim². Kontrol (ayakkabı bağı formülü): (1/2)|0·1 − 4·0 + 4·5 − 3·1 + 3·4 − 1·5 + 1·0 − 0·4| = (1/2)|0 + 17 + 7 + 0| = 12 ✓. Puanlama: bölme 2, üçgenler 6, toplam 2.
> Ayakkabı bağı (shoelace) formülü, ardışık köşe çiftlerinin 2 × 2 determinantlarının toplamıdır.

? klasik
p(x) = a + bx + cx² polinomunun (1, 4), (2, 3), (3, 6) noktalarından geçmesi için sistemi kurup c katsayısını Cramer kuralıyla bulunuz; ardından a ve b'yi hesaplayınız.
= Sistem: a + b + c = 4, a + 2b + 4c = 3, a + 3b + 9c = 6. det A = Vandermonde(1, 2, 3) = (2 − 1)(3 − 1)(3 − 2) = 2. det A₃ = det [1 1 4; 1 2 3; 1 3 6] = 1(12 − 9) − 1(6 − 3) + 4(3 − 2) = 3 − 3 + 4 = 4 ⇒ c = 2. Sonra: b + 3c = −1 (2. − 1.) ⇒ b = −7; a = 4 − b − c = 9. p(x) = 9 − 7x + 2x². Kontrol: p(3) = 9 − 21 + 18 = 6 ✓. Puanlama: sistem 2, det A 2, c 3, a ve b 2, kontrol 1.
> Interpolasyon sistemlerinin katsayı matrisi her zaman Vandermonde'dur.

? klasik
Bir yatırımcı 3 fona toplam 100 bin TL yatırmıştır. Fonların yıllık getirileri %5, %8 ve %10; toplam getiri 8,2 bin TL'dir. %10'luk fona yatırılan miktar, %5'liğe yatırılanın iki katıdır. Sistemi kurup %8'lik fona yatırılan miktarı Cramer kuralıyla bulunuz; diğer miktarları da hesaplayınız.
= x + y + z = 100; 0,05x + 0,08y + 0,10z = 8,2 (100 ile çarp: 5x + 8y + 10z = 820); −2x + z = 0. det A = det [1 1 1; 5 8 10; −2 0 1] = 1(8 − 0) − 1(5 + 20) + 1(0 + 16) = −1. det A₂ = det [1 100 1; 5 820 10; −2 0 1] = 1(820 − 0) − 100(5 + 20) + 1(0 + 1640) = −40 ⇒ y = 40 bin TL. Sonra x + z = 60, z = 2x ⇒ x = 20, z = 40 bin TL. Kontrol: 1 + 3,2 + 4 = 8,2 ✓. Puanlama: sistem 3, det A 2, y 3, diğerleri ve kontrol 2.
> Ondalıklı denklemleri önce tam sayıya çevirmek hesap hatasını azaltır.

## kolay

? klasik
u = (1, 2, 3) ve v = (4, −1, 2) vektörlerinin vektörel çarpımını biçimsel determinant det [i j k; 1 2 3; 4 −1 2] ile hesaplayınız. u ve v'nin oluşturduğu paralelkenarın alanını bulunuz.
= u × v = i(2·2 − 3·(−1)) − j(1·2 − 3·4) + k(1·(−1) − 2·4) = 7i + 10j − 9k = (7, 10, −9). Alan = |u × v| = √(49 + 100 + 81) = √230 ≈ 15,17 birim². Kontrol: (u × v)·u = 7 + 20 − 27 = 0 ✓. Puanlama: determinant açılımı 6, alan 3, kontrol 1.
> Vektörel çarpım her iki vektöre de diktir; kontrol için iç çarpımlar sıfır olmalıdır.

## orta

? klasik
x + 2y + z = 0, 2x + y + kz = 0, x − y + 2z = 0 homojen sisteminin aşikâr olmayan çözümü olması için k'yı bulunuz ve bu durumda çözüm kümesini yazınız.
= det [1 2 1; 2 1 k; 1 −1 2] = 1(2 + k) − 2(4 − k) + 1(−2 − 1) = 3k − 9 = 0 ⇒ k = 3. k = 3: R₂ − 2R₁ ⇒ (0, −3, 1); R₃ − R₁ ⇒ (0, −3, 1) ⇒ y = z/3, x = −2y − z = −5z/3. z = 3t: (x, y, z) = (−5t, t, 3t). Kontrol: 2(−5) + 1 + 9 = 0 ✓. Puanlama: determinant 4, k 2, çözüm 4.
> Homojen sistemde det = 0 koşulu, düzlemlerin ortak bir doğru boyunca kesişmesidir.

? klasik
Bir devrede Kirchhoff yasalarından I₁ − I₂ − I₃ = 0, 4I₁ + 2I₂ = 12, 2I₂ − 6I₃ = 0 denklemleri elde edilmiştir (amper). I₂'yi Cramer kuralıyla bulunuz; sonra I₁ ve I₃'ü hesaplayınız.
= det A = det [1 −1 −1; 4 2 0; 0 2 −6] = 1(−12 − 0) + 1(−24 − 0) − 1(8 − 0) = −12 − 24 − 8 = −44. det A₂ = det [1 0 −1; 4 12 0; 0 0 −6] = −6·(12 − 0) = −72 (3. satır boyunca) ⇒ I₂ = −72/−44 = 18/11 ≈ 1,64 A. I₃ = I₂/3 = 6/11 ≈ 0,55 A; I₁ = I₂ + I₃ = 24/11 ≈ 2,18 A. Kontrol: 4·24/11 + 2·18/11 = (96 + 36)/11 = 12 ✓. Puanlama: det A 3, I₂ 4, diğerleri 2, kontrol 1.
> Devre denklemleri lineer sistemlerin en yaygın mühendislik uygulamasıdır.

## zor

? klasik
(1, 0, 0), (0, 2, 0), (0, 0, 3) noktalarından geçen düzlemin denklemini det [x y z 1; 1 0 0 1; 0 2 0 1; 0 0 3 1] = 0 koşuluyla bulunuz. Bu yöntemin neden çalıştığını açıklayınız.
= Determinant açılırsa 6x + 3y + 2z − 6 = 0 (eşdeğer: x/1 + y/2 + z/3 = 1). Neden: determinant x, y, z'ye göre lineerdir ⇒ bir düzlem denklemi verir; (x, y, z) verilen noktalardan biri alınırsa iki satır eşit olur ve determinant 0'dır ⇒ düzlem üç noktadan da geçer. Kontrol: (0, 2, 0): 6 − 6 = 0 ✓. Puanlama: açılım 5, açıklama 4, kontrol 1.
> Aynı fikir, iki noktadan geçen doğru ve üç noktadan geçen çember denklemleri için de kullanılır.
