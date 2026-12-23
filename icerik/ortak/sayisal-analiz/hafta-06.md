# 6. Hafta: Lineer Denklem Sistemleri I: Gauss Eliminasyonu

## kolay

? coktan
Gauss eliminasyonunun iki temel aşaması hangileridir?
- LU ayrıştırma ve ters alma
* İleri eliminasyon ve geri yerine koyma
- Pivotlama ve ölçekleme
- Jacobi ve Gauss-Seidel iterasyonu
- Determinant ve Cramer kuralı
> İleri eliminasyon A'yı üst üçgen matrise dönüştürür; geri yerine koyma bilinmeyenleri sondan başa bulur.

? coktan
Cramer kuralıyla 2x + 3y = 13, 5x − y = 7 sisteminde x kaçtır?
- 3
- −2
* 2
- 1
- 13/17
> det A = 2·(−1) − 3·5 = −17; det A₁ = 13·(−1) − 3·7 = −34; x = −34/(−17) = 2. {{neden: Katsayılar matrisinin determinantını belirle ¦ İlk sütuna sağ tarafı koyup determinantı belirle ¦ Cramer kuralıyla det A₁ değerini det A değerine böl}}

? coktan
Kısmi pivotlamada k. adımda pivot olarak hangi eleman seçilir?
- k. satırdaki en büyük eleman
- Matrisin en büyük elemanı
* k. sütunun k. satır ve altındaki elemanlarından mutlak değerce en büyüğü
- k. sütunun en küçük elemanı
- Köşegendeki en büyük eleman
> Bu seçim tüm çarpanların |mᵢₖ| ≤ 1 olmasını sağlar.

? coktan
n×n bir sistemde Gauss eliminasyonunun ileri eliminasyon aşamasının işlem sayısı büyük n için yaklaşık nedir?
- n
- n²
* 2n³/3
- n³
- n!
> İleri eliminasyon ≈ 2n³/3, geri yerine koyma ≈ n² işlem gerektirir.

? coktan
Eliminasyon sonucunda üst üçgen matrisin köşegeni 2, 0,5 ve −1 bulunmuştur ve satır değişimi yapılmamıştır. det A kaçtır?
- 1,5
- −0,5
* −1
- 1
- 0
> det A = 2·0,5·(−1) = −1. {{neden: Satır değişimi yoksa determinant üst üçgen köşegen elemanlarının çarpımıdır}}

? dy
Gauss eliminasyonunda bir satırın katını başka bir satırdan çıkarmak sistemin çözümünü değiştirmez.
= doğru
> Bu elemanter satır işlemi eşdeğer bir sistem üretir; determinantı da değiştirmez.

? dy
Gauss-Jordan yöntemi tek bir sistemi çözmek için Gauss eliminasyonundan daha az işlem gerektirir.
= yanlış
> Gauss-Jordan ≈ n³, Gauss eliminasyonu ≈ 2n³/3 işlem gerektirir; Gauss-Jordan yaklaşık %50 daha pahalıdır.

? klasik
x₁ + x₂ + x₃ = 6, 2x₁ + 3x₂ + x₃ = 11, x₁ − x₂ − x₃ = −2 sistemini Gauss eliminasyonuyla çözünüz; çarpanları gösteriniz.
= m₂₁ = 2, m₃₁ = 1: S2 → [0, 1, −1 | −1], S3 → [0, −2, −2 | −8]. m₃₂ = −2: S3 → [0, 0, −4 | −10]. Geri yerine koyma: x₃ = −10/(−4) = **2,5**; x₂ = −1 + 2,5 = **1,5**; x₁ = 6 − 1,5 − 2,5 = **2**. Puanlama: çarpanlar 1, eliminasyon 2, geri yerine koyma 2. {{neden: İlk sütunu sıfırlamak için çarpanlarla satır çıkarma uygula ¦ İkinci sütunu sıfırlamak için üçüncü satırdan ikinci satırın katını çıkar ¦ Son satırdan x₃ bilinmeyenini çöz ¦ x₃ değerini ikinci satırda yerine koyup x₂ çöz ¦ x₂ ve x₃ değerlerini ilk satırda yerine koyup x₁ çöz}}
> Kontrol: 2·2 + 3·1,5 + 2,5 = 11.

? klasik
3x₁ + 2x₂ = 18, −x₁ + 2x₂ = 2 sistemini Cramer kuralıyla çözünüz.
= det A = 3·2 − 2·(−1) = 8. det A₁ = 18·2 − 2·2 = 32 ⇒ x₁ = **4**. det A₂ = 3·2 − 18·(−1) = 24 ⇒ x₂ = **3**. Puanlama: det A 1, her bilinmeyen 2. {{neden: Katsayılar matrisinin determinantını belirle ¦ İlk sütuna sağ tarafı koyup determinantı belirle ¦ Cramer kuralıyla det A₁ değerini det A değerine böl ¦ İkinci sütuna sağ tarafı koyup determinantı belirle ¦ Cramer kuralıyla det A₂ değerini det A değerine böl}}
> Cramer kuralı büyük sistemler için çok pahalıdır.

? klasik
x₁ + 2x₂ = 5, 3x₁ + 4x₂ = 6 sistemini Gauss eliminasyonuyla çözünüz ve determinantı eliminasyon sonucundan bulunuz.
= m₂₁ = 3: S2 → [0, 4 − 6 | 6 − 15] = [0, −2 | −9]. x₂ = −9/(−2) = **4,5**; x₁ = 5 − 2·4,5 = **−4**. det A = 1·(−2) = **−2**. Puanlama: eliminasyon 2, çözüm 2, det 1. {{neden: İlk sütunu sıfırlamak için ikinci satırdan ilk satırın katını çıkar ¦ İkinci satırdan x₂ bilinmeyenini çöz ¦ x₂ değerini ilk satırda yerine koyup x₁ çöz ¦ Üst üçgen matrisin köşegen elemanlarını çarp}}
> Kontrol: 3·(−4) + 4·4,5 = 6.

? klasik
Gauss eliminasyonunda sıfır pivot ve küçük pivot sorunlarını açıklayınız; çözümünü belirtiniz.
= Sıfır pivot: aₖₖ = 0 ise çarpan mᵢₖ = aᵢₖ/aₖₖ tanımsızdır, eliminasyon yapılamaz. Küçük pivot: aₖₖ sıfır değil ama küçükse çarpanlar çok büyür; satırlardaki yuvarlama hataları büyük çarpanlarla büyütülür ve yakın sayıların çıkarılması anlamlı basamak kaybettirir. Çözüm: kısmi pivotlama, yani her adımda sütundaki mutlak değerce en büyük elemanı pivot yapacak biçimde satır değiştirmek. Puanlama: sıfır pivot 1,5, küçük pivot 2, çözüm 1,5.
> Ölçekli pivotlama, denklemlerin büyüklükleri farklı olduğunda ek koruma sağlar.

? klasik
2×2 matris A = [[2, 1], [1, 1]]'in tersini Gauss-Jordan yöntemiyle bulunuz.
= [A | I] = [[2, 1 | 1, 0], [1, 1 | 0, 1]]. S1/2: [1; 0,5 | 0,5; 0]. S2 − S1: [0; 0,5 | −0,5; 1]. S2/0,5: [0, 1 | −1, 2]. S1 − 0,5·S2: [1, 0 | 1, −1]. **A⁻¹ = [[1, −1], [−1, 2]]**. Kontrol: A·A⁻¹ = [[2 − 1, −2 + 2], [1 − 1, −1 + 2]] = I. Puanlama: adımlar 3, sonuç 1, kontrol 1. {{neden: A matrisinin yanına birim matrisi ekleyerek genişletilmiş matris kur ¦ İlk pivotu birim yapmak için birinci satırı köşegen elemanına böl ¦ Pivot altını sıfırlamak için ikinci satırdan birinciyi çıkar ¦ Sol taraf birim matris olunca sağ blok ters matrisi verir ¦ Matrisi tersiyle çarparak birim matris elde edildiğini doğrula}}
> det A = 1 olduğundan formülle de A⁻¹ = [[1, −1], [−1, 2]] bulunur.

? klasik
Bir lineer sistemin tek çözümü, hiç çözümü olmaması ve sonsuz çözümü olması durumlarını iki bilinmeyenli sistemde geometrik olarak açıklayınız.
= Her denklem düzlemde bir doğrudur. Doğrular tek noktada kesişirse **tek çözüm** vardır (det A ≠ 0). Paralel ve farklı ise **çözüm yoktur**; çakışık ise **sonsuz çözüm** vardır (her iki durumda det A = 0). Doğrular neredeyse paralelse çözüm vardır ama kesişim noktası katsayılardaki küçük değişikliklere çok duyarlıdır: sistem **kötü koşulludur**. Puanlama: üç durum 3, kötü koşul 2.
> Üç bilinmeyende aynı yorum düzlemlerle yapılır.

? klasik
n = 50, 200 ve 500 için Gauss eliminasyonunun ileri eliminasyon ve geri yerine koyma işlem sayılarını yaklaşık olarak hesaplayınız. n iki katına çıkınca süre nasıl değişir?
= İleri eliminasyon ≈ 2n³/3: n = 50: ≈ **8,3×10⁴**; n = 200: ≈ **5,3×10⁶**; n = 500: ≈ **8,3×10⁷**. Geri yerine koyma ≈ n²: 2500; 40 000; 250 000. n iki katına çıkınca eliminasyon süresi yaklaşık **2³ = 8 kat** artar. Puanlama: hesaplar 3, yorum 2. {{neden: İleri eliminasyon işlem sayısı formülünde verilen n değerini yerine koy ¦ Aynı kübik yaklaşımda ikinci n değerini yerine koy ¦ Aynı kübik yaklaşımda son n değerini yerine koy}}
> Büyük n'de maliyetin neredeyse tamamı eliminasyondadır.

## orta

? coktan
2x₁ + 4x₂ − 2x₃ = 2, 4x₁ + 9x₂ − 3x₃ = 8, −2x₁ − 3x₂ + 7x₃ = 10 sisteminin çözümü hangisidir?
- (1, 2, 2)
- (−1, 1, 2)
* (−1, 2, 2)
- (2, −1, 2)
- (−1, 2, 1)
> m₂₁ = 2, m₃₁ = −1 ⇒ S2 = [0, 1, 1 | 4], S3 = [0, 1, 5 | 12]; m₃₂ = 1 ⇒ [0, 0, 4 | 8]. x₃ = 2, x₂ = 2, x₁ = (2 − 8 + 4)/2 = −1. {{neden: İlk sütun altı elemanlarını pivota bölerek çarpanları bul ¦ Birinci satırın katlarını çıkararak ilk sütunu sıfırla ¦ Üçüncü satırın ikinci elemanını yeni pivota böl ¦ Üçüncü satırdan ikinci satırı çıkararak üst üçgen formu kur ¦ Üst üçgen sistemde geri yerine koymayla bilinmeyenleri sırayla çöz}}

? coktan
Bir 3×3 sistem kısmi pivotlamalı Gauss eliminasyonuyla çözülürken iki satır değişimi yapılmış ve üst üçgen matrisin köşegeni 3, −13/3 ve 35/13 bulunmuştur. det A kaçtır?
- 35
* −35
- 105
- −105
- 13
> det = (−1)²·3·(−13/3)·(35/13) = −35. {{neden: Üst üçgen köşegen çarpımını satır değişimi işaretiyle çarp}}

? coktan
Gauss-Jordan yönteminin Gauss eliminasyonundan farkı nedir?
- Pivotlama kullanmaz
- Yalnızca simetrik matrislerde çalışır
* Pivotun hem altı hem üstü sıfırlanır ve sonuçta birim matris elde edilir
- Geri yerine koyma iki kez yapılır
- Üst üçgen yerine alt üçgen matris elde edilir
> Gauss-Jordan, geri yerine koymaya gerek bırakmadan çözümü doğrudan verir.

? coktan
x₁ + x₂ = 2 ve x₁ + 1,0001x₂ = 2,0001 sisteminin çözümü (1, 1)'dir. İkinci denklemin sağ tarafı 2,0002 yapılırsa yeni çözüm ne olur?
- (1; 1,0001)
- (0,9999; 1,0001)
- (1, 1)
* (0, 2)
- (2, 0)
> m₂₁ = 1: 0,0001x₂ = 0,0002 ⇒ x₂ = 2, x₁ = 0. Kötü koşullu sistemde küçük değişim çözümü tamamen değiştirir. {{neden: İkinci denklemden birinciyi çıkararak x₁ terimini ele ¦ x₂ değerini çekip ilk denklemde yerine koyarak x₁ değerini bul}}

? coktan
10x₁ − 7x₂ = 7, −3x₁ + 2x₂ + 6x₃ = 4, 5x₁ − x₂ + 5x₃ = 6 sistemi kısmi pivotlamayla çözülürken ilk eliminasyondan sonra ikinci sütunun alt elemanları −0,1 ve 2,5'tir. İkinci adımda ne yapılır?
- −0,1 pivot olarak kullanılır
* 2. ve 3. satırların yeri değiştirilir ve 2,5 pivot yapılır
- 1. ve 3. satırların yeri değiştirilir
- Sütunlar değiştirilir
- Sistem tekil olduğu için durulur
> |2,5| > |−0,1| olduğundan 3. satır pivot satırı olur; aksi halde çarpan −25 olurdu.

? dy
Kısmi pivotlama kullanıldığında eliminasyondaki tüm çarpanların mutlak değeri 1'den küçük ya da 1'e eşittir.
= doğru
> Pivot, sütundaki en büyük mutlak değerli eleman olduğundan |aᵢₖ/aₖₖ| ≤ 1 olur.

? dy
Ax = b sistemini önce A⁻¹'i hesaplayıp x = A⁻¹b ile çözmek, Gauss eliminasyonundan daha ucuz ve daha doğrudur.
= yanlış
> Ters matris hesabı daha pahalıdır (≈ n³ yerine ≈ 2n³/3 + ek çarpma) ve genellikle daha fazla yuvarlama hatası taşır.

? klasik
x₁ + 2x₂ − x₃ = 2, 2x₁ + x₂ + x₃ = 7, 3x₁ − x₂ + 2x₃ = 7 sistemini Gauss eliminasyonuyla çözünüz ve det A'yı bulunuz.
= m₂₁ = 2, m₃₁ = 3: S2 → [0, −3, 3 | 3]; S3 → [0, −7, 5 | 1]. m₃₂ = 7/3: S3 → [0, 0, 5 − 7 | 1 − 7] = [0, 0, −2 | −6]. x₃ = **3**; x₂ = (3 − 3·3)/(−3) = **2**; x₁ = 2 − 4 + 3 = **1**. det A = 1·(−3)·(−2) = **6**. Puanlama: eliminasyon 2, çözüm 2, det 1. {{neden: Çarpanlarla birinci satırı çıkararak ilk sütunun altını sıfırla ¦ Üçüncü satırdan ikinci satırın katını çıkararak üst üçgen elde et ¦ Son satır denkleminden x₃ bilinmeyenini doğrudan çek ¦ Bulunan x₃ değerini ikinci satırda geri yerine koy ¦ Bulunan değerleri ilk denklemde geri yerine koy ¦ Satır değişimi olmadığından üst üçgen köşegen elemanlarını çarp}}
> Kontrol: 3 − 2 + 6 = 7.

? klasik
x₁ − x₂ + 2x₃ = 5, 3x₁ + 2x₂ + x₃ = 10, 2x₁ − 3x₂ − 2x₃ = −10 sistemini kısmi pivotlamalı Gauss eliminasyonuyla çözünüz.
= 1. sütunda en büyük |3| ⇒ S1 ↔ S2: [3, 2, 1 | 10]. m = 1/3 ve 2/3: [0, −5/3, 5/3 | 5/3], [0, −13/3, −8/3 | −50/3]. 2. sütunda |−13/3| > |−5/3| ⇒ satır değişimi. m₃₂ = (−5/3)/(−13/3) = 5/13: [0, 0, 5/3 + 40/39 | 5/3 + 250/39] = [0, 0, 35/13 | 105/13]. x₃ = **3**; x₂ = (−50/3 + 8)/(−13/3) = **2**; x₁ = (10 − 4 − 3)/3 = **1**. Puanlama: pivot seçimleri 2, eliminasyon 2, çözüm 1. {{neden: Kısmi pivotlama için ilk sütundaki en büyük mutlak elemanı seç ¦ Seçilen pivotu en üste almak için satırları değiştir ¦ İlk sütun çarpanlarıyla alt satırlardan pivot satırını çıkar ¦ İkinci sütunda daha büyük mutlak değerli pivotu belirle ¦ Büyük pivotu köşegene taşımak için ikinci ve üçüncü satırı değiştir ¦ Yeni çarpanla üçüncü satırdan ikinciyi çıkararak üst üçgen kur ¦ Son satırdan x₃ bilinmeyenini doğrudan çek ¦ İkinci satırda x₃ değerini geri yerine koy ¦ İlk satırda diğer bilinmeyenleri geri yerine koy}}
> Pivotlamasız çözüm de aynı sonucu verir, ancak pivotlama çarpanları 1'den küçük tutar.

? klasik
2x₂ + x₃ = 5, x₁ + x₂ + x₃ = 6, 2x₁ + x₂ + 3x₃ = 13 sistemini çözünüz. Neden pivotlama zorunludur?
= a₁₁ = 0 olduğundan pivotlama zorunludur. En büyük |aᵢ₁| = 2 (S3) ⇒ S1 ↔ S3: [2, 1, 3 | 13]. m₂₁ = 0,5: [0; 0,5; −0,5 | −0,5]; m₃₁ = 0: [0, 2, 1 | 5]. 2. sütunda |2| > |0,5| ⇒ satır değişimi; m₃₂ = 0,25: [0; 0; −0,75 | −1,75]. x₃ = **7/3 ≈ 2,3333**; x₂ = (5 − 7/3)/2 = **4/3 ≈ 1,3333**; x₁ = (13 − 4/3 − 7)/2 = **7/3 ≈ 2,3333**. Puanlama: gerekçe 1, eliminasyon 2, çözüm 2. {{neden:  ¦ Kısmi pivotlama için ilk sütundaki en büyük mutlak elemanı seç ¦ Sıfır pivotu gidermek için birinci ve üçüncü satırı değiştir ¦ İkinci satırdan birinci satırın yarısını çıkararak ilk sütunu sıfırla ¦ İlk eleman zaten sıfır olduğundan üçüncü satır değişmez ¦ İkinci sütunda daha büyük mutlak değerli pivotu belirle ¦ Satırları değiştirip yeni çarpanla üçüncü satırdan ikinciyi çıkar ¦ Son satır denkleminden x₃ bilinmeyenini çek ¦ İkinci satırda x₃ değerini geri yerine koy ¦ İlk satırda x₂ ve x₃ değerlerini geri yerine koy}}
> Kontrol: 2·4/3 + 7/3 = 5.

? klasik
3x₁ − 0,1x₂ − 0,2x₃ = 7,85; 0,1x₁ + 7x₂ − 0,3x₃ = −19,3; 0,3x₁ − 0,2x₂ + 10x₃ = 71,4 sisteminin ileri eliminasyonunda m₂₁, m₃₁ ve m₃₂ çarpanlarını ve eliminasyon sonrası a₃₃ ile b₃ değerlerini 6 ondalıkla hesaplayınız.
= m₂₁ = 0,1/3 = **0,033333**; m₃₁ = 0,3/3 = **0,1**. S2: [0; 7,003333; −0,293333 | −19,561667]; S3: [0; −0,19; 10,02 | 70,615]. m₃₂ = −0,19/7,003333 = **−0,027130**. a₃₃ = 10,02 − (−0,027130)(−0,293333) = **10,012042**; b₃ = 70,615 + 0,027130·(−19,561667) = **70,084293**. x₃ = 7. Puanlama: çarpanlar 2, ara satırlar 1,5, a₃₃ ve b₃ 1,5. {{neden: İkinci satır ilk elemanını pivota bölerek çarpanı bul ¦ Üçüncü satır ilk elemanını pivota bölerek çarpanı bul ¦ Çarpanlarla birinci satırı çıkararak alt satırları güncelle ¦ Güncel üçüncü satır elemanını yeni pivota böl ¦ Üçüncü satırdan ikinci satırın katını çıkararak köşegen elemanını güncelle ¦ Aynı satır işlemini sağ taraf elemanına uygula ¦ Güncel sağ tarafı yeni köşegen elemanına böl}}
> Çözüm (3; −2,5; 7)'dir.

? klasik
A = [[4, 7], [2, 6]] matrisinin tersini Gauss-Jordan ile bulunuz ve 2×2 ters formülüyle doğrulayınız.
= S1/4: [1; 1,75 | 0,25; 0]. S2 − 2S1: [0; 2,5 | −0,5; 1]. S2/2,5: [0; 1 | −0,2; 0,4]. S1 − 1,75S2: [1; 0 | 0,6; −0,7]. **A⁻¹ = [[0,6; −0,7], [−0,2; 0,4]]**. Formül: det A = 24 − 14 = 10; A⁻¹ = (1/10)[[6, −7], [−2, 4]] ✓. Puanlama: adımlar 3, doğrulama 2. {{neden: İlk pivotu birim yapmak için birinci satırı köşegenine böl ¦ Pivot altını sıfırlamak için birinci satırın katını çıkar ¦ İkinci pivotu birim yapmak için ikinci satırı köşegenine böl ¦ Pivot üstünü sıfırlamak için birinci satırdan ikinci satırın katını çıkar ¦ Sol blok birim matris olunca sağ blok ters matrisi verir ¦ Köşegen çarpımlarının farkıyla determinantı bul ¦ Ek matrisi determinanta bölerek ters matrisi doğrula}}
> [A | I] → [I | A⁻¹].

? klasik
0,0003x₁ + 3x₂ = 2,0001, x₁ + x₂ = 1 sisteminde pivotlama yapılmadan x₂ = 0,6667 (4 anlamlı basamak) bulunduğunda x₁'in ne çıktığını hesaplayınız. Denklemlerin sırası değiştirildiğinde sonuç ne olur? (Gerçek çözüm x₁ = 1/3, x₂ = 2/3.)
= Pivotsuz: x₁ = (2,0001 − 3·0,6667)/0,0003 = (2,0001 − 2,0001)/0,0003 = **0** (%100 hata). Sıra değiştirilince: x₁ = 1 − x₂ = 1 − 0,6667 = **0,3333** (doğru). Neden: küçük pivot (0,0003) ile bölme, yakın sayıların çıkarılmasından doğan hatayı ≈ 3333 kat büyütür. Puanlama: pivotsuz hesap 2, pivotlu hesap 2, açıklama 1. {{neden: İlk denklemde x₂ yerine koyup küçük pivota böl ¦ Büyük katsayılı ikinci denklemde x₂ değerini yerine koy}}
> Aynı x₂ değeri, hangi denklemden x₁ çekildiğine göre çok farklı doğrulukta sonuç verir.

? klasik
Ölçekli kısmi pivotlamanın amacını açıklayınız. 2x₁ + 100 000x₂ = 100 000 ve x₁ + x₂ = 2 sisteminde normal kısmi pivotlama ile ölçekli pivotlama hangi satırı pivot seçer?
= Satırlar farklı ölçekte yazılmışsa en büyük mutlak eleman yanıltıcı olabilir; ölçekli pivotlama her satırın en büyük katsayısı sᵢ'ye göre |aᵢₖ|/sᵢ oranını karşılaştırır. Normal kısmi pivotlama: |2| > |1| ⇒ **1. satır** pivot olur (oysa 1. satır aslında x₂'ye göre baskındır). Ölçekli: s₁ = 100 000, s₂ = 1; oranlar 2/100 000 = 0,00002 ve 1/1 = 1 ⇒ **2. satır** pivot seçilir. Ölçekleme yalnızca seçim için kullanılır, hesap orijinal katsayılarla yapılır. Puanlama: amaç 2, iki seçim 3. {{neden: Her satırdaki en büyük mutlak katsayıyı ölçek faktörü seç ¦ İlk sütun mutlak elemanlarını kendi satır ölçeğine böl ¦ Daha büyük ölçekli orana sahip satırı pivot al}}
> İlk denklem 100 000'e bölünse 0,00002x₁ + x₂ = 1 olur; bu da küçük pivot sorununu açıkça gösterir.

## zor

? coktan
4x₁ − 2x₂ + x₃ = 11, −2x₁ + 4x₂ − 2x₃ = −16, x₁ − 2x₂ + 4x₃ = 17 sistemi için Gauss eliminasyonundaki m₃₂ çarpanı ve x₂ değeri nedir?
- m₃₂ = 0,5; x₂ = 2
- m₃₂ = −1,5; x₂ = −2
* m₃₂ = −0,5; x₂ = −2
- m₃₂ = 0,25; x₂ = 3
- m₃₂ = −0,5; x₂ = 3
> m₂₁ = −0,5, m₃₁ = 0,25 ⇒ S2 = [0, 3, −1,5 | −10,5], S3 = [0, −1,5, 3,75 | 14,25]; m₃₂ = −1,5/3 = −0,5 ⇒ 3x₃ = 9, x₃ = 3, x₂ = (−10,5 + 4,5)/3 = −2. {{neden: İlk sütun altı elemanlarını pivota bölerek çarpanları bul ¦ Çarpanlarla birinci satırı çıkararak ilk sütunu sıfırla ¦ Üçüncü satırın ikinci elemanını yeni pivota böl ¦ Üçüncü satırı güncelleyip geri yerine koymayla x₃ ve x₂ değerlerini bul}}

? coktan
Dört bilinmeyenli üç köşegenli sistem 2x₁ − x₂ = 1, −x₁ + 2x₂ − x₃ = 0, −x₂ + 2x₃ − x₄ = 0, −x₃ + 2x₄ = 1 Gauss eliminasyonuyla çözülüyor. Eliminasyon sonrası köşegen ve det A nedir?
- 2, 2, 2, 2; det = 16
- 2, 1,5, 1,5, 1,5; det = 6,75
* 2, 3/2, 4/3, 5/4; det = 5
- 2, 3/2, 4/3, 5/4; det = 4
- 1, 1, 1, 1; det = 1
> Her adımda yalnızca bir eleman sıfırlanır: d₂ = 2 − 1/2, d₃ = 2 − 1/(3/2) = 4/3, d₄ = 2 − 3/4 = 5/4; çarpım 5. Çözüm (1, 1, 1, 1).

? coktan
Büyük bir sistemin Gauss eliminasyonuyla çözümü n = 1000 için 2 saniye sürmektedir. Aynı bilgisayarda n = 4000 için yaklaşık ne kadar süre beklenir?
- 8 s
- 32 s
* 128 s
- 512 s
- 16 s
> Süre n³ ile orantılıdır: (4000/1000)³ = 64 ⇒ 2·64 = 128 s. {{neden: Boyut oranının küpünü alarak süre artış katını bul ¦ Başlangıç süresini bulunan artış katıyla çarp}}

? coktan
Bir matrisin kısmi pivotlamalı eliminasyonunda 3 satır değişimi yapılmış, köşegen 2, −4, 0,5 ve 3 bulunmuştur. det A kaçtır?
- −12
* 12
- 24
- −24
- 6
> Köşegen çarpımı 2·(−4)·0,5·3 = −12; (−1)³ = −1 ⇒ det A = 12. {{neden: Üst üçgen matrisin köşegen elemanlarını çarp ¦ Satır değişimi sayısına göre işaret çarpanını belirle ¦ Köşegen çarpımını işaret çarpanıyla çarp}}

? coktan
A = [[1, 0, 2], [2, −1, 3], [4, 1, 8]] matrisinin tersinin birinci satırı hangisidir?
- [1, 0, 0,5]
- [11, −2, −2]
* [−11, 2, 2]
- [−4, 0, 1]
- [6, −1, −1]
> det A = 1·(−8 − 3) − 0 + 2·(2 + 4) = 1; A⁻¹ = [[−11, 2, 2], [−4, 0, 1], [6, −1, −1]]. {{neden: İlk satıra göre kofaktör açılımıyla determinantı bul ¦ Ek matrisi determinanta bölerek ters matrisi oluştur}}

? dy
Kötü koşullu bir sistemde bulunan yaklaşık çözümün artığı r = b − Ax̃ küçükse çözüm mutlaka gerçek çözüme yakındır.
= yanlış
> Neredeyse paralel doğrularda, gerçek çözümden uzak noktalar da her iki denklemi yaklaşık sağlayabilir; artık küçük, hata büyük olabilir.

? dy
Tam pivotlama hem satır hem sütun değişimi yapar ve sütun değişimleri bilinmeyenlerin sırasının izlenmesini gerektirir.
= doğru
> Sütun değişimi xⱼ'lerin yerini değiştirir; çözüm sonunda eski sıraya döndürülmelidir.

? klasik
4x₁ − 2x₂ + x₃ = 11, −2x₁ + 4x₂ − 2x₃ = −16, x₁ − 2x₂ + 4x₃ = 17 sistemini Gauss eliminasyonuyla çözünüz; determinantı bulunuz ve matrisin yapısı hakkında yorum yapınız.
= m₂₁ = −0,5, m₃₁ = 0,25: S2 = [0, 3, −1,5 | −10,5], S3 = [0, −1,5, 3,75 | 14,25]. m₃₂ = −0,5: S3 = [0, 0, 3 | 9]. x₃ = **3**, x₂ = (−10,5 + 1,5·3)/3 = **−2**, x₁ = (11 − 4 − 3)/4 = **1**. det A = 4·3·3 = **36**. Matris simetrik ve köşegen baskındır (|4| > |−2| + |1| vb.); bu tür matrislerde pivotlama gerekmez ve Cholesky ayrıştırması uygulanabilir. Puanlama: eliminasyon 2, çözüm 1,5, det 0,5, yorum 1. {{neden: İlk sütun çarpanlarıyla alt satırlardan birinci satırı çıkar ¦ Yeni çarpanla üçüncü satırdan ikinciyi çıkararak üst üçgen kur ¦ Üst üçgen sistemde geri yerine koymayla bilinmeyenleri sırayla bul ¦ Pivotlama yapılmadığından üst üçgen köşegen elemanlarını çarp}}
> Göz akımı yöntemiyle kurulan devre denklemleri genellikle bu yapıdadır.

? klasik
10x₁ − 7x₂ = 7, −3x₁ + 2x₂ + 6x₃ = 4, 5x₁ − x₂ + 5x₃ = 6 sistemini kısmi pivotlamalı Gauss eliminasyonuyla çözünüz ve det A'yı bulunuz.
= Pivot 10 (satır değişimi yok). m₂₁ = −0,3, m₃₁ = 0,5: S2 = [0; −0,1; 6 | 6,1], S3 = [0; 2,5; 5 | 2,5]. |2,5| > |−0,1| ⇒ S2 ↔ S3. m₃₂ = −0,1/2,5 = −0,04: yeni S3 = [0; 0; 6 + 0,2 | 6,1 + 0,1] = [0, 0, 6,2 | 6,2]. x₃ = **1**; x₂ = (2,5 − 5)/2,5 = **−1**; x₁ = (7 − 7)/10 = **0**. det A = (−1)¹·10·2,5·6,2 = **−155**. Puanlama: pivot kararları 1,5, eliminasyon 1,5, çözüm 1, det 1. {{neden: İlk sütun çarpanlarıyla alt satırlardan pivot satırını çıkar ¦ İkinci sütunda daha büyük mutlak değerli pivotu belirle ¦ Satırları değiştirip yeni çarpanla üçüncü satırı güncelle ¦ Son satırdan x₃ bilinmeyenini doğrudan çek ¦ İkinci satırda x₃ değerini geri yerine koy ¦ İlk satırda x₂ değerini geri yerine koy ¦ Tek satır değişimi işaretiyle köşegen elemanlarını çarp}}
> Pivotlanmasaydı çarpan 2,5/(−0,1) = −25 olurdu ve yuvarlama hatası büyütülürdü.

? klasik
A = [[1, 0, 2], [2, −1, 3], [4, 1, 8]] matrisinin tersini Gauss-Jordan yöntemiyle bulunuz.
= [A | I]. S2 − 2S1: [0, −1, −1 | −2, 1, 0]; S3 − 4S1: [0, 1, 0 | −4, 0, 1]. S2·(−1): [0, 1, 1 | 2, −1, 0]. S3 − S2: [0, 0, −1 | −6, 1, 1] ⇒ S3·(−1): [0, 0, 1 | 6, −1, −1]. S2 − S3: [0, 1, 0 | −4, 0, 1]. S1 − 2S3: [1, 0, 0 | −11, 2, 2]. **A⁻¹ = [[−11, 2, 2], [−4, 0, 1], [6, −1, −1]]**. Kontrol: ilk satır·ilk sütun = −11·1 + 2·2 + 2·4 = 1. Puanlama: eliminasyon adımları 3, sonuç 1, kontrol 1. {{neden: Üçüncü satırdan ikinciyi çıkararak ikinci sütun altını sıfırla ¦ Son pivotu pozitif birim yapmak için satırın işaretini değiştir ¦ Sol taraf birim matris olunca sağ blok ters matrisi verir ¦ Matris çarpımının ilk elemanını hesaplayarak sonucu doğrula}}
> det A = 1 olduğundan ters matrisin elemanları tamsayıdır.

? klasik
Gauss eliminasyonunun ileri eliminasyon aşamasında yaklaşık 2n³/3 işlem yapıldığını gösteriniz.
= k. adımda (n − k) satırın her biri için bir bölme (çarpan) ve (n − k) sütun + sağ taraf için birer çarpma ve çıkarma yapılır: yaklaşık 2(n − k)(n − k + 1) işlem. Toplam Σₖ₌₁ⁿ⁻¹ 2(n − k)² ≈ 2·Σⱼ₌₁ⁿ⁻¹ j² = 2(n − 1)n(2n − 1)/6 ≈ **2n³/3** (büyük n için baskın terim). Geri yerine koyma: i. satırda ≈ 2(n − i) işlem, toplam ≈ n². Puanlama: adım başına işlem 2, toplama 2, sonuç 1. {{neden: İndis değiştirip kareler toplamı formülünü uygula ve baskın terimi al}}
> Σj² = n(n + 1)(2n + 1)/6 formülü kullanılır.

? klasik
x₁ + x₂ = 2, x₁ + 1,0001x₂ = 2,0001 sistemini çözünüz. Ardından a₂₂ katsayısı 1,0001 yerine 1,0002 alınırsa çözümü yeniden hesaplayınız ve sonucu koşul açısından yorumlayınız.
= Orijinal: m₂₁ = 1 ⇒ 0,0001x₂ = 0,0001 ⇒ x₂ = **1**, x₁ = **1**. Değişmiş: 0,0002x₂ = 0,0001 ⇒ x₂ = **0,5**, x₁ = **1,5**. Katsayıdaki yaklaşık %0,01'lik değişim çözümde %50'lik değişime yol açmıştır. det A = 0,0001 (ya da 0,0002) çok küçüktür; doğrular neredeyse paraleldir ve sistem kötü koşulludur. Bu tür sistemde girdi verisinin belirsizliği çözümün belirsizliğine çok büyüyerek yansır. Puanlama: iki çözüm 2+2, yorum 1. {{neden: İkinci satır ilk elemanını pivota bölerek çarpanı bul ¦ İkinci denklemden birinciyi çıkararak x₁ terimini ele ¦ x₂ değerini bulup ilk denklemde geri yerine koy ¦ Yeni katsayıyla ikinci denklemden birinciyi çıkar ¦ Yeni x₂ değerini bulup ilk denklemde yerine koy}}
> Koşul sayısı (7. hafta) bu duyarlılığı nicel olarak ölçer.

? klasik
Gauss eliminasyonu ile determinant hesabı ile kofaktör (Laplace) açılımı ile determinant hesabının maliyetlerini karşılaştırınız. n = 20 için yorumlayınız.
= Kofaktör açılımı ≈ n! çarpma gerektirir: 20! ≈ **2,4×10¹⁸**. Saniyede 10⁹ işlem yapan bir bilgisayarda bu yaklaşık 2,4×10⁹ s ≈ 77 yıl sürer. Gauss eliminasyonu ≈ 2n³/3 ≈ **5333** işlemle (mikrosaniyeler içinde) aynı determinantı köşegen çarpımı olarak verir. Bu yüzden Cramer kuralı ve kofaktör açılımı yalnızca 2-3 bilinmeyen için pratiktir. Puanlama: iki maliyet 2+2, yorum 1.
> det A = (−1)ᵖ Π aᵢᵢ (eliminasyon sonrası).

? klasik
Bir programcı Gauss eliminasyonunda kısmi pivotlama yaparken satırları değiştirmiş ancak sağ taraf vektörü b'nin elemanlarını değiştirmeyi unutmuştur. 2x₂ + x₃ = 5, x₁ + x₂ + x₃ = 6, 2x₁ + x₂ + 3x₃ = 13 sistemi için bu hatanın etkisini açıklayınız.
= Satır değişimi denklemi bütünüyle taşımalıdır; yalnızca A'nın satırları değişirse farklı bir sistem çözülür. Örnekte S1 ↔ S3 yapılıp b değiştirilmezse çözülen sistem 2x₁ + x₂ + 3x₃ = 5, x₁ + x₂ + x₃ = 6, 2x₂ + x₃ = 13 olur ve sonuç gerçek çözümden (7/3, 4/3, 7/3) tamamen farklı çıkar. Hatanın fark edilmesi için çözüm orijinal denklemlerde yerine konup artık r = b − Ax kontrol edilmelidir. Puanlama: açıklama 3, kontrol önerisi 2.
> Programlarda satır değişimi ya genişletilmiş matris üzerinde ya da bir permütasyon vektörüyle tutarlı biçimde yapılmalıdır.
