# 7. Hafta: Lineer Denklem Sistemleri II: LU Ayrıştırma ve Koşul

## kolay

? coktan
LU ayrıştırması kullanılarak Ax = b çözülürken hangi iki üçgen sistem sırayla çözülür?
- Ux = b, sonra Ld = x
* Ld = b, sonra Ux = d
- Lx = b, sonra Ux = b
- LUx = d, sonra d = b
- Uᵀd = b, sonra Lx = d
> d = Ux tanımlanır; önce ileri yerine koymayla Ld = b, sonra geri yerine koymayla Ux = d çözülür.

? coktan
Doolittle LU ayrıştırmasında L matrisinin köşegen elemanları nedir?
- U'nun köşegen elemanları
- Pivotlar
* 1
- 0
- A'nın köşegen elemanları
> Doolittle biçiminde L'nin köşegeni 1'dir; Crout biçiminde U'nun köşegeni 1'dir.

? coktan
Cholesky ayrıştırması hangi tür matrislere uygulanır?
- Her kare matrise
- Üç köşegenli matrislere
* Simetrik ve pozitif tanımlı matrislere
- Tekil matrislere
- Yalnızca köşegen matrislere
> A = LLᵀ ayrıştırması simetrik pozitif tanımlı matrisler için tanımlıdır.

? coktan
x = [3, −4, 12] vektörünün 2-normu (Öklid normu) kaçtır?
- 19
- 12
* 13
- 11
- 169
> √(9 + 16 + 144) = √169 = 13. {{neden: Bileşenlerin kareleri toplamının karekökünü al}}

? coktan
A = [[1, 2], [3, 4]] matrisinin ∞-normu (en büyük satır mutlak toplamı) kaçtır?
- 4
- 6
* 7
- 10
- 5,477
> Satır toplamları 3 ve 7 ⇒ ‖A‖∞ = 7. {{neden: Her satırdaki elemanların mutlak değerlerini topla ¦ Sonsuz norm tanımı gereği en büyük satır toplamını seç}}

? dy
Koşul sayısı cond(A) = ‖A‖·‖A⁻¹‖ her zaman 1'den büyük ya da 1'e eşittir.
= doğru
> 1 = ‖I‖ = ‖AA⁻¹‖ ≤ ‖A‖‖A⁻¹‖. {{neden: Birim matrisi çarpım yazıp alt çarpımsal norm özelliğini uygula}}

? dy
Thomas algoritmasının işlem sayısı n³ ile orantılıdır.
= yanlış
> Thomas algoritması yalnızca üç köşegeni işler; işlem sayısı ≈ 8n, yani n ile doğrusal büyür.

? klasik
A = [[4, 3], [6, 3]] matrisinin Doolittle LU ayrıştırmasını bulunuz ve b = [10, 12]ᵀ için sistemi çözünüz.
= m₂₁ = 6/4 = 1,5. U = [[4, 3], [0, 3 − 4,5]] = [[4, 3], [0, −1,5]]; L = [[1, 0], [1,5, 1]]. Ld = b: d₁ = 10, d₂ = 12 − 15 = −3. Ux = d: x₂ = −3/(−1,5) = **2**; x₁ = (10 − 6)/4 = **1**. Puanlama: L ve U 2, ileri yerine koyma 1,5, geri yerine koyma 1,5. {{neden: İkinci satır ilk elemanını pivota bölerek çarpanı bul ¦ İkinci satırdan birinci satırın katını çıkararak U matrisini kur ¦ Birim köşegenli alt üçgen matrise çarpanı yerleştir ¦ İleri yerine koymayla ara vektör d bileşenlerini bul ¦ Üst üçgen sistemde son satırdan x₂ değerini çek ¦ Geri yerine koymayla ilk satırdan x₁ değerini çek}}
> Kontrol: 6·1 + 3·2 = 12.

? klasik
A = [[1, 2, 3], [2, 5, 8], [3, 8, 14]] matrisinin Doolittle LU ayrıştırmasını bulunuz.
= m₂₁ = 2, m₃₁ = 3: S2 → [0, 1, 2], S3 → [0, 2, 5]. m₃₂ = 2: S3 → [0, 0, 1]. **L = [[1, 0, 0], [2, 1, 0], [3, 2, 1]]**, **U = [[1, 2, 3], [0, 1, 2], [0, 0, 1]]**. Kontrol (3,3): 3·3 + 2·2 + 1·1 = 14. Puanlama: çarpanlar 2, U 1,5, L 1, kontrol 0,5. {{neden: İlk sütun çarpanlarıyla alt satırlardan birinci satırı çıkar ¦ Yeni çarpanla üçüncü satırdan ikinci satırı çıkar ¦ Çarpanları L matrisine, üst üçgen satırları U matrisine yerleştir ¦ L ve U çarpımının son elemanını A ile karşılaştır}}
> L'nin köşegen altı elemanları eliminasyon çarpanlarıdır.

? klasik
L = [[1, 0, 0], [2, 1, 0], [3, 2, 1]] ve U = [[1, 2, 3], [0, 1, 2], [0, 0, 1]] ile A = LU'dur. b = [6, 15, 25]ᵀ için Ax = b sistemini çözünüz.
= Ld = b: d₁ = 6; d₂ = 15 − 2·6 = 3; d₃ = 25 − 3·6 − 2·3 = 1. Ux = d: x₃ = 1; x₂ = 3 − 2·1 = 1; x₁ = 6 − 2 − 3 = 1. **x = (1, 1, 1)**. Puanlama: ileri yerine koyma 2,5, geri yerine koyma 2,5. {{neden: İleri yerine koymada ilk satırdan d₁ değerini oku ¦ İkinci satırda d₁ değerini yerine koy ¦ Üçüncü satırda önceki d değerlerini yerine koy ¦ Geri yerine koymada son satırdan x₃ değerini oku ¦ İkinci satırda x₃ değerini yerine koy ¦ İlk satırda x₂ ve x₃ değerlerini yerine koy ¦ }}
> Ayrıştırma bir kez yapıldıktan sonra her yeni b için yalnızca bu iki adım tekrarlanır.

? klasik
A = [[9, 3], [3, 5]] matrisinin Cholesky ayrıştırmasını bulunuz ve doğrulayınız.
= l₁₁ = √9 = **3**; l₂₁ = 3/3 = **1**; l₂₂ = √(5 − 1²) = **2**. L = [[3, 0], [1, 2]]. LLᵀ = [[9, 3], [3, 1 + 4]] = [[9, 3], [3, 5]]. Puanlama: her eleman 1, doğrulama 2. {{neden: İlk köşegen elemanı için a₁₁ değerinin karekökünü al ¦ İlk sütun alt elemanını l₁₁ değerine böl ¦ Cholesky köşegen formülüyle kalan farkın karekökünü al ¦ Bulunan elemanlarla alt üçgen L matrisini yaz ¦ L ile devriğini çarparak A matrisini doğrula}}
> Kök içindeki ifadeler pozitif çıktığından matris pozitif tanımlıdır.

? klasik
LU ayrıştırmasının, aynı katsayı matrisiyle çok sayıda sağ taraf için çözüm gerektiğinde Gauss eliminasyonuna göre üstünlüğünü işlem sayısıyla açıklayınız.
= Gauss eliminasyonu her b için ≈ 2n³/3 + n² işlem yapar; m sağ taraf için ≈ m·2n³/3. LU'da ayrıştırma bir kez (≈ 2n³/3), her b için ileri ve geri yerine koyma (≈ 2n²) yapılır: toplam ≈ 2n³/3 + 2mn². Örneğin n = 1000, m = 100 için Gauss ≈ 6,7×10¹⁰, LU ≈ 6,7×10⁸ + 2×10⁸ ≈ 8,7×10⁸ işlem. Puanlama: iki maliyet 3, sayısal örnek ya da yorum 2. {{neden: Örnek n ve m değerlerini iki maliyet formülünde yerine koy}}
> Ters matris hesabı ve yinelemeli iyileştirme de aynı ayrıştırmayı kullanır.

? klasik
A = [[1, 2], [3, 4]] matrisinin 1-normunu, ∞-normunu ve Frobenius normunu hesaplayınız.
= ‖A‖₁ = max sütun toplamı = max(4, 6) = **6**. ‖A‖∞ = max satır toplamı = max(3, 7) = **7**. ‖A‖F = √(1 + 4 + 9 + 16) = √30 ≈ **5,477**. Puanlama: her norm 1,5, tanımlar 0,5. {{neden:  ¦  ¦ Tüm matris elemanlarının kareleri toplamının karekökünü al}}
> 1-norm sütun, ∞-norm satır toplamlarına dayanır.

? klasik
Üç köşegenli 4x₁ + x₂ = 5, x₁ + 4x₂ + x₃ = 6, x₂ + 4x₃ = 5 sistemini Thomas algoritmasıyla çözünüz.
= e = [–, 1, 1], f = [4, 4, 4], g = [1, 1, –], r = [5, 6, 5]. k = 2: m = 1/4 = 0,25; f₂ = 4 − 0,25 = 3,75; r₂ = 6 − 1,25 = 4,75. k = 3: m = 1/3,75 = 0,266667; f₃ = 4 − 0,266667 = 3,733333; r₃ = 5 − 0,266667·4,75 = 3,733333. Geri: x₃ = **1**; x₂ = (4,75 − 1)/3,75 = **1**; x₁ = (5 − 1)/4 = **1**. Puanlama: ileri adımlar 3, geri yerine koyma 2. {{neden: Alt köşegen, ana köşegen, üst köşegen ve sağ tarafı listele ¦ İkinci satır alt köşegen elemanını önceki köşegene böl ¦ Çarpan ve üst köşegenle ikinci ana köşegeni güncelle ¦ Aynı çarpanla ikinci sağ taraf elemanını güncelle ¦ Üçüncü satır alt köşegenini güncel ikinci köşegene böl ¦ Üçüncü ana köşegen elemanını güncelle ¦ Üçüncü sağ taraf elemanını güncelle ¦ Son sağ tarafı son köşegene böl ¦ Geri yerine koymayla x₂ değerini bul ¦ Geri yerine koymayla x₁ değerini bul}}
> Yalnızca üç köşegen dizisi saklanır ve işlenir.

## orta

? coktan
A = [[3, −1, 2], [6, −1, 5], [−9, 7, 3]] matrisinin Doolittle ayrıştırmasında l₃₂ ve u₃₃ nedir?
- l₃₂ = −3, u₃₃ = 5
- l₃₂ = 4, u₃₃ = 9
* l₃₂ = 4, u₃₃ = 5
- l₃₂ = 7, u₃₃ = 5
- l₃₂ = 4, u₃₃ = 3
> m₂₁ = 2, m₃₁ = −3 ⇒ S2 = [0, 1, 1], S3 = [0, 4, 9]; m₃₂ = 4 ⇒ u₃₃ = 9 − 4 = 5. {{neden: İlk sütun altı elemanlarını pivota bölerek çarpanları bul ¦ Çarpanlarla birinci satırı çıkararak ilk sütunu sıfırla ¦ Üçüncü satırın ikinci elemanını yeni pivota bölerek l₃₂ bul ¦ Üçüncü satırdan ikinci satırın katını çıkararak son köşegeni bul}}

? coktan
A = [[4, 7], [2, 6]] (A⁻¹ = [[0,6; −0,7], [−0,2; 0,4]]) için ∞-normuna göre koşul sayısı kaçtır?
- 10
- 11
* 14,3
- 13
- 1,3
> ‖A‖∞ = 11, ‖A⁻¹‖∞ = max(1,3; 0,6) = 1,3 ⇒ cond∞ = 14,3. {{neden: Her iki matrisin en büyük mutlak satır toplamını bul ¦ Koşul sayısı tanımıyla iki matris normunu çarp}}

? coktan
Bir sistemin koşul sayısı yaklaşık 10⁶'dır ve hesap çift duyarlıkla (yaklaşık 16 anlamlı basamak) yapılmaktadır. Çözümde yaklaşık kaç anlamlı basamağa güvenilebilir?
- 16
- 6
* 10
- 22
- 1
> cond ≈ 10ᵏ ise yaklaşık k basamak kaybedilir: 16 − 6 = 10.

? coktan
A = [[2, −1, 0], [−1, 2, −1], [0, −1, 2]] matrisinin Doolittle ayrıştırmasında U'nun köşegeni hangisidir?
- 2, 2, 2
- 1, 1, 1
* 2, 3/2, 4/3
- 2, 1/2, 1/3
- 2, 3/2, 5/4
> m₂₁ = −1/2 ⇒ u₂₂ = 2 − 1/2 = 3/2; m₃₂ = −2/3 ⇒ u₃₃ = 2 − 2/3 = 4/3. {{neden: İkinci satır ilk elemanını pivota böl ¦ İkinci satırdan birinci satırın katını çıkararak köşegeni güncelle ¦ Üçüncü satır ikinci elemanını yeni pivota böl ¦ Üçüncü satırdan ikinci satırın katını çıkararak son köşegeni bul}}

? coktan
Crout ayrıştırmasının Doolittle ayrıştırmasından farkı nedir?
- Crout yalnızca simetrik matrislerde çalışır
* Crout'ta U'nun köşegeni 1'dir; Doolittle'da L'nin köşegeni 1'dir
- Crout pivotlama gerektirmez
- Crout'ta L üst üçgendir
- Crout'un işlem sayısı iki katıdır
> İki biçim aynı maliyetlidir; köşegen elemanların hangi çarpana yazıldığı değişir.

? dy
Determinantı çok küçük olan bir matris her zaman kötü koşulludur.
= yanlış
> 0,1·I (10×10) matrisinin determinantı 10⁻¹⁰'dur ama koşul sayısı 1'dir. Koşul ‖A‖‖A⁻¹‖ ile ölçülür.

? dy
Cholesky ayrıştırmasında köşegen eleman hesabındaki karekök içi negatif çıkarsa matris pozitif tanımlı değildir.
= doğru
> Pozitif tanımlı matrislerde tüm lₖₖ² > 0'dır; bu yüzden Cholesky pozitif tanımlılık testi olarak da kullanılır.

? klasik
A = [[3, −1, 2], [6, −1, 5], [−9, 7, 3]] matrisinin LU ayrıştırmasını bulup b = [10, 22, −7]ᵀ için sistemi çözünüz; det A'yı hesaplayınız.
= m₂₁ = 2, m₃₁ = −3: S2 → [0, 1, 1], S3 → [0, 4, 9]. m₃₂ = 4: S3 → [0, 0, 5]. L = [[1, 0, 0], [2, 1, 0], [−3, 4, 1]], U = [[3, −1, 2], [0, 1, 1], [0, 0, 5]]. Ld = b: d = (10; 22 − 20 = 2; −7 + 30 − 8 = 15). Ux = d: x₃ = 3; x₂ = 2 − 3 = −1; x₁ = (10 − 1 − 6)/3 = 1 ⇒ **x = (1, −1, 3)**. det A = 3·1·5 = **15**. Puanlama: L ve U 2, çözüm 2, det 1. {{neden: İlk sütun çarpanlarıyla alt satırlardan birinci satırı çıkar ¦ Yeni çarpanla üçüncü satırdan ikinci satırı çıkar ¦ Çarpanları L matrisine, üst üçgen satırları U matrisine yerleştir ¦ İleri yerine koymayla ara vektör d bileşenlerini bul ¦ Geri yerine koymada son satırdan x₃ değerini çek ¦ İkinci satırda x₃ değerini yerine koy ¦ İlk satırda x₂ ve x₃ değerlerini yerine koy ¦  ¦ U matrisinin köşegen elemanlarını çarp}}
> Kontrol: −9 − 7 + 9 = −7.

? klasik
A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]] matrisinin Crout ayrıştırmasını bulunuz.
= Crout (uᵢᵢ = 1): l₁₁ = 2, l₂₁ = 4, l₃₁ = 8; u₁₂ = 1/2, u₁₃ = 1/2. l₂₂ = 3 − 4·0,5 = 1; l₃₂ = 7 − 8·0,5 = 3; u₂₃ = (3 − 4·0,5)/1 = 1. l₃₃ = 9 − 8·0,5 − 3·1 = 2. **L = [[2, 0, 0], [4, 1, 0], [8, 3, 2]]**, **U = [[1; 0,5; 0,5], [0, 1, 1], [0, 0, 1]]**. Puanlama: L 2,5, U 2, kontrol 0,5. {{neden: Crout yönteminde A matrisinin ilk sütununu L matrisine kopyala ¦ A ilk satır elemanlarını l₁₁ değerine böl ¦ Matris çarpımı eşitliğinden l₂₂ elemanını çek ¦ Matris çarpımı eşitliğinden l₃₂ elemanını çek ¦ Kalan farkı l₂₂ değerine bölerek u₂₃ elemanını bul ¦ Son köşegen elemanını önceki çarpımları çıkararak bul ¦ Bulunan elemanları L ve U matrislerine yerleştir}}
> Doolittle'ın U'su ([[2, 1, 1], [0, 1, 1], [0, 0, 2]]) satırlarına bölünerek aynı sonuç elde edilir.

? klasik
A = [[4, −2, 1], [−2, 4, −2], [1, −2, 4]] matrisinin Cholesky ayrıştırmasını hesaplayınız (4 ondalık).
= l₁₁ = 2; l₂₁ = −2/2 = −1; l₃₁ = 1/2 = 0,5. l₂₂ = √(4 − 1) = √3 ≈ **1,7321**; l₃₂ = (−2 − 0,5·(−1))/1,7321 = −1,5/1,7321 ≈ **−0,8660**. l₃₃ = √(4 − 0,25 − 0,75) = √3 ≈ **1,7321**. L = [[2, 0, 0], [−1; 1,7321; 0], [0,5; −0,8660; 1,7321]]. Puanlama: birinci sütun 1,5, l₂₂ ve l₃₂ 2, l₃₃ 1,5. {{neden: İlk köşegen için a₁₁ değerinin karekökünü al ¦ İkinci satır ilk elemanını l₁₁ değerine böl ¦ Üçüncü satır ilk elemanını l₁₁ değerine böl ¦ Cholesky köşegen formülüyle ikinci köşegen elemanını bul ¦ Cholesky köşegen dışı formülüyle l₃₂ elemanını bul ¦ Önceki kareleri çıkarıp karekök alarak son köşegeni bul ¦ Bulunan elemanlarla alt üçgen L matrisini yaz}}
> det A = (2·√3·√3)² = 36, Gauss eliminasyonuyla bulunan değerle aynıdır.

? klasik
Üç köşegenli 3x₁ − x₂ = 2, −x₁ + 3x₂ − x₃ = 1, −x₂ + 3x₃ − x₄ = 1, −x₃ + 3x₄ = 2 sistemini Thomas algoritmasıyla çözünüz (6 ondalık).
= k = 2: m = −1/3; f₂ = 3 − 1/3 = 2,666667; r₂ = 1 + 2/3 = 1,666667. k = 3: m = −1/2,666667 = −0,375; f₃ = 3 − 0,375 = 2,625; r₃ = 1 + 0,375·1,666667 = 1,625. k = 4: m = −1/2,625 = −0,380952; f₄ = 3 − 0,380952 = 2,619048; r₄ = 2 + 0,380952·1,625 = 2,619048. Geri: x₄ = **1**; x₃ = (1,625 + 1)/2,625 = **1**; x₂ = (1,666667 + 1)/2,666667 = **1**; x₁ = (2 + 1)/3 = **1**. Puanlama: ileri 3, geri 2. {{neden: İkinci satır alt köşegenini ilk ana köşegene böl ¦ İkinci ana köşegen elemanını güncelle ¦ İkinci sağ taraf elemanını güncelle ¦ Üçüncü satır alt köşegenini güncel ikinci köşegene böl ¦ Üçüncü ana köşegen elemanını güncelle ¦ Üçüncü sağ taraf elemanını güncelle ¦ Dördüncü satır alt köşegenini güncel üçüncü köşegene böl ¦ Dördüncü ana köşegen elemanını güncelle ¦ Dördüncü sağ taraf elemanını güncelle ¦ Son sağ tarafı son köşegene böl ¦ Geri yerine koymayla x₃ değerini bul ¦ Geri yerine koymayla x₂ değerini bul ¦ Geri yerine koymayla x₁ değerini bul}}
> Çözüm (1, 1, 1, 1).

? klasik
A = [[1, 1], [1; 1,0001]] matrisinin tersini ve ∞-normuna göre koşul sayısını hesaplayınız; sonucu yorumlayınız.
= det A = 0,0001. A⁻¹ = (1/0,0001)[[1,0001; −1], [−1; 1]] = [[10 001, −10 000], [−10 000, 10 000]]. ‖A‖∞ = 2,0001; ‖A⁻¹‖∞ = 20 001. cond∞ ≈ **40 004 ≈ 4×10⁴**. Girdideki bağıl hata çözümde 40 000 kata kadar büyüyebilir; yaklaşık 4-5 anlamlı basamak kaybedilir. Puanlama: ters 2, normlar 1,5, cond 1, yorum 0,5. {{neden: Köşegen çarpımlarının farkıyla determinantı bul ¦ Ek matrisi determinanta bölerek ters matrisi yaz ¦ A matrisinin en büyük mutlak satır toplamını al ¦ Ters matrisin sonsuz normunu bulup iki normu çarp}}
> Neredeyse paralel iki doğru kötü koşulun geometrik karşılığıdır.

? klasik
LU ayrıştırmasıyla bir matrisin tersinin nasıl hesaplandığını açıklayınız. A = [[4, 3], [6, 3]] için A⁻¹'in ilk sütununu LU ile bulunuz.
= A⁻¹'in j. sütunu Ax = eⱼ sisteminin çözümüdür; LU bir kez bulunur, her eⱼ için ileri ve geri yerine koyma yapılır. A = [[4, 3], [6, 3]]: L = [[1, 0], [1,5; 1]], U = [[4, 3], [0; −1,5]]. e₁ = [1, 0]: d = (1; 0 − 1,5 = −1,5); x₂ = −1,5/(−1,5) = 1; x₁ = (1 − 3)/4 = −0,5. İlk sütun **[−0,5; 1]**. Kontrol: det A = −6, A⁻¹ = (1/−6)[[3, −3], [−6, 4]] ⇒ ilk sütun [−0,5; 1]. Puanlama: yöntem 2, hesap 2, kontrol 1. {{neden: A matrisini Doolittle yöntemiyle L ve U çarpanlarına ayır ¦ İlk birim vektör için ileri yerine koymayla d vektörünü bul ¦ Üst üçgen sistemde son satırdan x₂ değerini çek ¦ Geri yerine koymayla ilk satırdan x₁ değerini çek ¦ Ters matris formülüyle doğrulama için A⁻¹ matrisini yaz ¦ Doğrulanan ters matristen ilk sütunu oku}}
> İkinci sütun e₂ ile aynı biçimde bulunur: [0,5; −2/3].

? klasik
Kısmi pivotlamalı LU ayrıştırmasında PA = LU ifadesindeki P matrisinin rolünü ve Ax = b çözümünde nasıl kullanıldığını açıklayınız.
= P, eliminasyon sırasında yapılan satır değişimlerini kaydeden permütasyon matrisidir (birim matrisin satırlarının yeniden sıralanmışı). Ax = b, PAx = Pb'ye eşdeğerdir; LUx = Pb olur. Önce b'nin elemanları aynı sırayla düzenlenir (Pb), sonra Ld = Pb ileri, Ux = d geri yerine koymayla çözülür. det A = (−1)ᵖ Π uᵢᵢ (p: değişim sayısı). Pratikte P bir indeks dizisi olarak saklanır. Puanlama: P'nin tanımı 2, çözüm adımları 2, determinant 1.
> Sağ tarafın aynı permütasyonla düzenlenmesi unutulursa yanlış sistem çözülür.

? klasik
A = [[2, −1, 0], [−1, 2, −1], [0, −1, 2]] matrisinin tersi [[0,75; 0,5; 0,25], [0,5; 1; 0,5], [0,25; 0,5; 0,75]]'tir. 1-normuna ve ∞-normuna göre koşul sayılarını hesaplayınız.
= ‖A‖₁ = max(3, 4, 3) = 4; ‖A‖∞ = 4 (simetrik). ‖A⁻¹‖₁ = max(1,5; 2; 1,5) = 2; ‖A⁻¹‖∞ = 2. cond₁ = cond∞ = **8**. Matris iyi koşulludur; yaklaşık 1 basamak kaybı beklenir. Puanlama: normlar 3, cond 1, yorum 1. {{neden: En büyük mutlak sütun toplamıyla A matrisinin bir normunu bul ¦ Matris simetrik olduğundan sonsuz norm bir norma eşittir ¦ Ters matrisin en büyük mutlak sütun toplamını al ¦ Simetriden sonsuz normu yazıp matris normlarını çarp}}
> Simetrik matrislerde 1-norm ve ∞-norm eşittir.

## zor

? coktan
A = [[4, 12, −16], [12, 37, −43], [−16, −43, 98]] matrisinin Cholesky ayrıştırmasında L'nin son satırı hangisidir?
- [−8, 5, 9]
- [−4, 5, 3]
* [−8, 5, 3]
- [−8, −5, 3]
- [8, 5, 3]
> l₃₁ = −16/2 = −8; l₃₂ = (−43 − (−8)(6))/1 = 5; l₃₃ = √(98 − 64 − 25) = 3. {{neden:  ¦ Cholesky köşegen dışı formülüyle l₃₂ elemanını bul ¦ Önceki kareleri çıkarıp karekök alarak son köşegeni bul}}

? coktan
3×3 Hilbert matrisi H₃ için ‖H₃‖∞ = 11/6 ve H₃⁻¹'in mutlak satır toplamları 75, 408 ve 390'dır. cond∞(H₃) kaçtır?
- 75
- 408
* 748
- 1,83
- 524
> cond∞ = (11/6)·408 = 748.

? coktan
n = 1000 boyutlu bir sistem 50 farklı sağ taraf için çözülecektir. LU yaklaşımı (ayrıştırma ≈ 2n³/3, her sağ taraf ≈ 2n²) ile her seferinde Gauss eliminasyonu (≈ 2n³/3) arasındaki işlem sayısı oranı yaklaşık kaçtır?
- 2
- 10
* 43
- 50
- 1000
> Gauss: 50·6,67×10⁸ = 3,33×10¹⁰. LU: 6,67×10⁸ + 50·2×10⁶ = 7,67×10⁸. Oran ≈ 43. {{neden: Tek eliminasyon maliyetini sağ taraf sayısıyla çarp ¦ Tek ayrıştırma maliyetine tüm yerine koyma maliyetlerini ekle}}

? coktan
‖Δb‖/‖b‖ = 10⁻⁴ olan bir sağ taraf belirsizliği ve cond(A) = 500 için çözümdeki bağıl hatanın üst sınırı nedir?
- 10⁻⁴
- 2×10⁻⁷
* 5×10⁻²
- 500
- 5×10⁻⁶
> ‖Δx‖/‖x‖ ≤ cond(A)·‖Δb‖/‖b‖ = 500·10⁻⁴ = 0,05.

? coktan
Thomas algoritmasının sıfır pivotla karşılaşmadan kararlı çalışması için yeterli bir koşul hangisidir?
- Matrisin simetrik olması
* Matrisin köşegen baskın olması (|fₖ| > |eₖ| + |gₖ|)
- Sağ tarafın pozitif olması
- n'nin çift olması
- Alt ve üst köşegenlerin eşit olması
> Köşegen baskın üç köşegenli matrislerde güncellenen fₖ değerleri sıfırdan uzak kalır; pivotlama gerekmez.

? dy
Yaklaşık çözümün artığı küçükse, koşul sayısı ne olursa olsun çözümün bağıl hatası küçüktür.
= yanlış
> ‖e‖/‖x‖ ≤ cond(A)·‖r‖/‖b‖; büyük koşul sayısında küçük artık büyük hataya karşılık gelebilir.

? dy
Simetrik pozitif tanımlı bir matrisin Cholesky ayrıştırması, LU ayrıştırmasının yaklaşık yarısı kadar işlem gerektirir.
= doğru
> Yalnızca L hesaplanır (≈ n³/3 işlem); simetri sayesinde iş yarıya iner.

? klasik
Isıtılan bir çubuğun sonlu fark modeli 2,04T₁ − T₂ = 40,8; −T₁ + 2,04T₂ − T₃ = 0,8; −T₂ + 2,04T₃ − T₄ = 0,8; −T₃ + 2,04T₄ = 200,8 sistemini verir. Thomas algoritmasıyla çözünüz (3 ondalık).
= İleri: k = 2: m = −0,490196; f₂ = 1,549804; r₂ = 20,8. k = 3: m = −0,645243; f₃ = 1,394757; r₃ = 14,221053. k = 4: m = −0,716971; f₄ = 1,323029; r₄ = 210,996078. Geri: T₄ = **159,480**; T₃ = (14,221053 + 159,480)/1,394757 = **124,538**; T₂ = (20,8 + 124,538)/1,549804 = **93,778**; T₁ = (40,8 + 93,778)/2,04 = **65,970**. Puanlama: ileri 3, geri 2. {{neden: İkinci satır alt köşegenini ilk ana köşegene böl ¦ İkinci ana köşegen elemanını güncelle ¦ İkinci sağ taraf elemanını güncelle ¦ Üçüncü satır alt köşegenini güncel ikinci köşegene böl ¦ Üçüncü ana köşegen elemanını güncelle ¦ Üçüncü sağ taraf elemanını güncelle ¦ Dördüncü satır alt köşegenini güncel üçüncü köşegene böl ¦ Dördüncü ana köşegen elemanını güncelle ¦ Dördüncü sağ taraf elemanını güncelle ¦ Son sağ tarafı son köşegene böl ¦ Geri yerine koymayla T₃ değerini bul ¦ Geri yerine koymayla T₂ değerini bul ¦ Geri yerine koymayla T₁ değerini bul}}
> Köşegen baskın (2,04 > 1 + 1) olduğundan pivotlama gerekmez.

? klasik
A = [[4, 12, −16], [12, 37, −43], [−16, −43, 98]] matrisinin Cholesky ayrıştırmasını bulunuz ve b = [0, 6, 39]ᵀ için Ax = b'yi LLᵀx = b yoluyla çözünüz.
= L = [[2, 0, 0], [6, 1, 0], [−8, 5, 3]]. Ly = b: y₁ = 0; y₂ = 6 − 0 = 6; y₃ = (39 + 0 − 30)/3 = 3. Lᵀx = y (Lᵀ = [[2, 6, −8], [0, 1, 5], [0, 0, 3]]): x₃ = 1; x₂ = 6 − 5 = 1; x₁ = (0 − 6 + 8)/2 = 1. **x = (1, 1, 1)**. Kontrol: 4 + 12 − 16 = 0; 12 + 37 − 43 = 6; −16 − 43 + 98 = 39. Puanlama: L 2, ileri 1,5, geri 1,5. {{neden: Cholesky ayrıştırmasıyla alt üçgen L matrisini yaz ¦ İleri yerine koymada ilk satırdan y₁ değerini çek ¦ İkinci satırda y₁ değerini yerine koy ¦ Üçüncü satırda önceki y değerlerini yerine koy ¦ Geri yerine koymada son satırdan x₃ değerini çek ¦ İkinci satırda x₃ değerini yerine koy ¦ İlk satırda x₂ ve x₃ değerlerini yerine koy ¦  ¦ Bulunan çözümü ilk denklemde yerine koyarak doğrula ¦ Bulunan çözümü ikinci denklemde yerine koyarak doğrula ¦ Bulunan çözümü üçüncü denklemde yerine koyarak doğrula}}
> Lᵀ, L'nin devriğidir; ayrıca saklanmasına gerek yoktur.

? klasik
3×3 Hilbert matrisi H₃ = [[1, 1/2, 1/3], [1/2, 1/3, 1/4], [1/3, 1/4, 1/5]] ve tersi H₃⁻¹ = [[9, −36, 30], [−36, 192, −180], [30, −180, 180]] veriliyor. cond∞(H₃)'ü hesaplayınız. Bu matrisle çalışan bir sistemde girdi verisi 4 anlamlı basamakla biliniyorsa çözümde kaç basamağa güvenilebileceğini tahmin ediniz.
= ‖H₃‖∞ = 1 + 0,5 + 0,3333 = 1,8333. ‖H₃⁻¹‖∞ = max(75, 408, 390) = 408. cond∞ = **748 ≈ 10^2,87**. Yaklaşık 3 basamak kaybedilir; 4 basamaklı veriden çözümde ancak **yaklaşık 1 anlamlı basamağa** güvenilebilir. Puanlama: normlar 2, cond 1, yorum 2. {{neden: Hilbert matrisinin en büyük mutlak satır toplamını al ¦ Ters matrisin sonsuz normunu bulup iki normu çarp}}
> Hilbert matrislerinin koşul sayısı n ile çok hızlı büyür; yüksek dereceli polinom uydurmada benzer matrisler oluşur.

? klasik
‖Δx‖/‖x‖ ≤ cond(A)·‖Δb‖/‖b‖ eşitsizliğini türetiniz.
= Ax = b ve A(x + Δx) = b + Δb ⇒ AΔx = Δb ⇒ Δx = A⁻¹Δb ⇒ ‖Δx‖ ≤ ‖A⁻¹‖‖Δb‖. Ayrıca b = Ax ⇒ ‖b‖ ≤ ‖A‖‖x‖ ⇒ 1/‖x‖ ≤ ‖A‖/‖b‖. Çarpılırsa ‖Δx‖/‖x‖ ≤ ‖A‖‖A⁻¹‖·‖Δb‖/‖b‖ = **cond(A)·‖Δb‖/‖b‖**. Puanlama: Δx ifadesi 2, norm eşitsizlikleri 2, birleştirme 1. {{neden: Orijinal ve bozulmuş doğrusal sistem denklemlerini yaz ¦ İkinci denklemden birinciyi çıkararak hata denklemini elde et ¦ İki tarafı soldan A⁻¹ ile çarp ¦ İki tarafın normunu alıp alt çarpımsal özelliği uygula ¦  ¦ Matris vektör çarpımına norm eşitsizliğini uygula ¦ Eşitsizliği düzenleyerek ‖x‖ ifadesini paydaya al ¦ İki pozitif eşitsizliği taraf tarafa çarpıp koşul sayısı tanımını yaz}}
> Uyumlu (consistent) matris normu kullanıldığı varsayılır.

? klasik
A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]] (L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]], U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]]) için A⁻¹'in üçüncü sütununu LU ile bulunuz.
= Ax = e₃ = [0, 0, 1]ᵀ. Ld = e₃: d₁ = 0; d₂ = 0; d₃ = 1. Ux = d: x₃ = 1/2 = **0,5**; x₂ = (0 − 0,5)/1 = **−0,5**; x₁ = (0 − (−0,5) − 0,5)/2 = **0**. Üçüncü sütun **[0; −0,5; 0,5]**. Kontrol: A·[0; −0,5; 0,5] = [0 − 0,5 + 0,5; 0 − 1,5 + 1,5; 0 − 3,5 + 4,5] = [0, 0, 1]. Puanlama: ileri 2, geri 2, kontrol 1. {{neden: Üçüncü sütun için sağ tarafı üçüncü birim vektör al ¦ İleri yerine koymada ilk satırdan d₁ değerini oku ¦ İkinci satırda d₁ yerine koyarak d₂ değerini bul ¦ Üçüncü satırda önceki değerleri koyarak d₃ değerini bul ¦ Geri yerine koymada son satırdan x₃ değerini çek ¦ İkinci satırda x₃ değerini yerine koy ¦ İlk satırda x₂ ve x₃ değerlerini yerine koy ¦  ¦ A ile bulunan sütunu çarparak birim vektörü doğrula}}
> Diğer sütunlar e₁ ve e₂ ile aynı biçimde bulunur.

? klasik
Bir sistem Ax = b için x̃ = (1,01; 0,99) yaklaşık çözümü bulunmuştur; A = [[1, 1], [1; 1,0001]], b = [2; 2,0001]. Artığı hesaplayınız, gerçek hatayla karşılaştırınız ve yorumlayınız.
= Ax̃ = [1,01 + 0,99; 1,01 + 0,990099] = [2; 2,000099]. r = b − Ax̃ = [0; 0,000001] ⇒ ‖r‖∞ = **10⁻⁶** (çok küçük). Gerçek çözüm (1, 1); hata ‖e‖∞ = **0,01**. Bağıl artık ≈ 5×10⁻⁷, bağıl hata 10⁻²: oran ≈ 2×10⁴, cond ≈ 4×10⁴ sınırı içindedir. Kötü koşullu sistemde küçük artık, çözümün doğru olduğunu göstermez. Puanlama: artık 2, hata 1, yorum 2. {{neden: Yaklaşık çözümü A matrisiyle çarp ¦ Sağ taraftan Ax̃ vektörünü çıkararak artığı bul ¦ Artık vektörünün en büyük mutlak bileşenini al ¦ Gerçek ve yaklaşık çözüm farkının sonsuz normunu al}}
> Hata sınırı ‖e‖/‖x‖ ≤ cond(A)·‖r‖/‖b‖ = 40 004·5×10⁻⁷ ≈ 0,02.

? klasik
Yinelemeli iyileştirme (iterative refinement) yöntemini adımlarıyla açıklayınız ve neden ucuz olduğunu belirtiniz.
= (1) PA = LU ayrıştırmasıyla x̃ hesaplanır. (2) Artık r = b − Ax̃ mümkünse daha yüksek duyarlıkla hesaplanır. (3) Saklı LU ile Ae = r çözülür (ileri + geri yerine koyma). (4) x̃ ← x̃ + e. (5) e yeterince küçülene kadar 2-4 tekrarlanır. Ayrıştırma (≈ 2n³/3) yeniden yapılmadığından her tur yalnızca ≈ n² (artık) + 2n² (çözüm) işlem gerektirir. Kötü koşullu olmayan sistemlerde birkaç turda çözüm makine duyarlığına yaklaşır. Puanlama: adımlar 3, maliyet 2.
> Artığın yüksek duyarlıkla hesaplanması, yakın sayıların çıkarılmasından doğan kaybı önler.

? klasik
Thomas algoritmasının adımlarını yazınız ve işlem sayısının neden ≈ 8n olduğunu açıklayınız. n = 10⁶ için Gauss eliminasyonuyla karşılaştırınız.
= İleri (k = 2…n): m = eₖ/fₖ₋₁ (1 bölme); fₖ ← fₖ − m·gₖ₋₁ (2 işlem); rₖ ← rₖ − m·rₖ₋₁ (2 işlem) ⇒ ≈ 5n. Geri: xₙ = rₙ/fₙ; xₖ = (rₖ − gₖxₖ₊₁)/fₖ (3 işlem) ⇒ ≈ 3n. Toplam **≈ 8n**. n = 10⁶: Thomas ≈ 8×10⁶ işlem; tam Gauss ≈ 2n³/3 ≈ 6,7×10¹⁷ işlem. Ayrıca bellek: Thomas 4n sayı, tam matris n² = 10¹² sayı. Puanlama: algoritma 2, işlem sayısı 2, karşılaştırma 1. {{neden: İleri aşamadaki adım başına işlem sayısını satır sayısıyla çarp ¦ Son bilinmeyeni doğrudan son satırdan çek ¦ Geri yerine koymada her k satırı için formülü yaz ¦ Geri aşamadaki adım başına işlem sayısını satır sayısıyla çarp ¦ Verilen n değerini Thomas maliyet formülünde yerine koy ¦ Verilen n değerini Gauss maliyet formülünde yerine koy}}
> Sıfırlar üzerinde işlem yapılmaması bu farkın kaynağıdır.
