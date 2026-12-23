# 4. Hafta: Determinant ve Özellikleri

## kolay

? coktan
det [3 1; 4 2] kaçtır?
* 2
- 10
- −2
- 14
- 5
> 3·2 − 1·4.

? coktan
İki satırı yer değiştirilen bir matrisin determinantı nasıl değişir?
- Değişmez
* İşaret değiştirir
- İki katına çıkar
- Sıfır olur
- Karesi alınır
> Satır değiştirme determinantı −1 ile çarpar.

? coktan
Bir satıra başka bir satırın 5 katı eklenirse determinant nasıl değişir?
- 5 ile çarpılır
- İşaret değiştirir
* Değişmez
- 5 eklenir
- 1/5 ile çarpılır
> Bu işlem determinantı korur.

? coktan
Alt üçgen [2 0 0 0; 5 −1 0 0; 3 7 4 0; 1 2 9 3] matrisinin determinantı kaçtır?
- 8
- 24
- 0
* −24
- 41
> Köşegen çarpımı: 2·(−1)·4·3.

? coktan
3 × 3 kofaktör açılımında (2, 3) konumundaki kofaktörün işareti nedir?
- +
- Her zaman pozitif
- Elemanın işaretiyle aynı
- Belirsiz
* −
> (−1)²⁺³ = −1. {{neden: Kofaktör işaret kuralında satır ve sütun indislerini topla}}

? dy
Her kare A matrisi için det(Aᵀ) = det A'dır.
= doğru
> Bu yüzden satır özellikleri sütunlar için de geçerlidir.

? klasik
A = [2 −1 3; 1 4 0; 5 2 1] matrisinin determinantını (a) Sarrus kuralıyla, (b) 2. satır boyunca kofaktör açılımıyla hesaplayınız.
= (a) Sağa inen: 2·4·1 + (−1)·0·5 + 3·1·2 = 8 + 0 + 6 = 14. Sola inen: 3·4·5 + 2·0·2 + (−1)·1·1 = 60 + 0 − 1 = 59. det = 14 − 59 = −45. (b) 2. satır (1, 4, 0), işaretler (−, +, −): −1·det[−1 3; 2 1] + 4·det[2 3; 5 1] − 0 = −1·(−1 − 6) + 4·(2 − 15) = 7 − 52 = −45 ✓. Puanlama: (a) 5, (b) 5. {{neden: Sarrus kuralıyla sağa inen köşegen çarpımlarını topla ¦ Sola inen köşegen çarpımlarını topla ¦ Sağa inen toplamdan sola inen toplamı çıkar ¦ İkinci satır boyunca kofaktör açılımını uygula}}
> İki yöntemin aynı sonucu vermesi en iyi kontroldür.

? klasik
[1 2 0; 0 3 1; 2 0 4] matrisinin determinantını en uygun satır veya sütunu seçerek kofaktör açılımıyla hesaplayınız. Seçiminizi gerekçelendiriniz.
= 1. satır (bir sıfır içerir): det = 1·det[3 1; 0 4] − 2·det[0 1; 2 4] + 0 = 1·12 − 2·(0 − 2) = 12 + 4 = 16. (2. sütun ya da 3. satır da birer sıfır içerir.) Kontrol (1. sütun): 1·12 − 0 + 2·det[2 0; 3 1] = 12 + 2·2 = 16 ✓. Puanlama: seçim 2, açılım 6, kontrol 2. {{neden: Sıfır içeren satır boyunca kofaktör açılımı yap}}
> Sıfır elemanlar o terimi tamamen yok eder; işlem kısalır.

? klasik
Minör ve kofaktör kavramlarını tanımlayınız. A = [0 1 2; 3 0 4; 1 1 0] için M₁₂, C₁₂, M₂₂, C₂₂ değerlerini ve det A'yı bulunuz.
= Mᵢⱼ: i. satır ve j. sütun silinince kalan matrisin determinantı; Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ. M₁₂ = det[3 4; 1 0] = −4 ⇒ C₁₂ = +4. M₂₂ = det[0 2; 1 0] = −2 ⇒ C₂₂ = −2. det A (1. satır): 0·C₁₁ + 1·C₁₂ + 2·C₁₃ = 4 + 2·det[3 0; 1 1] = 4 + 2·3 = 10. Puanlama: tanımlar 2, minör/kofaktörler 4, det 4. {{neden: Birinci satır ve ikinci sütunu silip determinant al ¦ Minörü konum işaretiyle çarp ¦ İkinci satır ve ikinci sütunu silip determinant al ¦ Konum işaretini uygulayıp birinci satır boyunca kofaktör açılımı yap}}
> Kofaktör işaretini unutmak en sık yapılan hatadır.

? klasik
Determinant üzerinde üç elementer satır işleminin etkisini yazınız. det A = 5 olan 3 × 3 bir matris için şu işlemlerden sonra determinantı bulunuz: (a) R₁ ↔ R₃, (b) R₂ → 3R₂, (c) R₃ → R₃ − 4R₁, (d) üçü sırayla uygulanırsa.
= Satır değiştirme: ×(−1); satırı c ile çarpma: ×c; satıra başka satırın katını ekleme: değişmez. (a) −5, (b) 15, (c) 5, (d) 5·(−1)·3·1 = −15. Puanlama: kurallar 4, her şık 1,5.
> Satır işlemleriyle determinant hesaplarken bu çarpanları not etmek gerekir.

? klasik
det A = −45 olan 3 × 3 bir A matrisi için (a) det(2A), (b) det(A⁻¹), (c) det(Aᵀ), (d) det(AᵀA), (e) det(−A) değerlerini bulunuz.
= (a) 2³·(−45) = −360. (b) 1/(−45) = −1/45. (c) −45. (d) det Aᵀ · det A = 2025. (e) (−1)³·(−45) = 45. Puanlama: her şık 2. {{neden: Skaler çarpanı matris boyutunun kuvvetiyle dışarı çıkar ¦ Ters matrisin determinantı kuralını uygula ¦ Çarpımın ve devriğin determinantı kurallarını uygula ¦ Eksi çarpanını matris boyutunun kuvvetiyle dışarı çıkar}}
> det(cA) = cⁿ det A; n'yi unutup c·det A yazmak yaygın hatadır.

? klasik
Bir matrisin iki satırı orantılıysa determinantının sıfır olduğunu satır işlemleriyle gösteriniz. [1 2 3 4; 2 3 4 5; 3 4 5 6; 1 1 1 2] matrisinin determinantını hesaplamadan bulunuz.
= Rⱼ = cRᵢ ise Rⱼ − cRᵢ işlemi (determinantı değiştirmez) sıfır satırı üretir; sıfır satırı boyunca açılım 0 verir. Örnek: R₃ − R₂ = (1, 1, 1, 1) = R₂ − R₁ ⇒ R₃ = 2R₂ − R₁: satırlar bağımlı. R₃ − 2R₂ + R₁ işlemleri (determinantı korur) R₃'ü sıfırlar ⇒ det = 0. Puanlama: genel ispat 5, örnek 5. {{neden: Ardışık satırların farklarını karşılaştır ¦ Üçüncü satırı diğer iki satırın doğrusal bileşimi olarak yaz ¦  ¦ Sıfır satırı içeren matrisin determinantı sıfırdır}}
> Satırlar arasında lineer bağıntı varsa determinant sıfırdır (7. hafta: lineer bağımlılık).

## orta

? coktan
det A = 3 ve det B = −2 olan 3 × 3 matrisler için det(AB⁻¹) kaçtır?
* −3/2
- −6
- 3/2
- 1
- 6
> det A / det B.

? coktan
det [x 1 1; 1 x 1; 1 1 x] = 0 denkleminin kökleri nelerdir?
- x = 1 (tek)
* x = 1 (çift katlı) ve x = −2
- x = −1 ve x = 2
- x = 0 ve x = 3
- x = ±1
> det = (x − 1)²(x + 2). {{neden: Determinantı çarpanlara ayrılmış biçimde yaz}}

? coktan
det [1 1 1; 2 3 5; 4 9 25] kaçtır?
- 30
- −6
* 6
- 0
- 12
> Vandermonde: (3 − 2)(5 − 2)(5 − 3).

? coktan
Köşeleri (1, 1), (4, 2), (2, 5) olan üçgenin alanı nedir?
- 11
- 7
- 13
* 5,5
- 6,5
> (1/2)|det [3 1; 1 4]| = 11/2. {{neden: İki kenar vektörüyle üçgen alanı determinant formülünü uygula}}

? coktan
Aşağıdakilerden hangisi genel olarak yanlıştır?
- det(AB) = det(BA)
- det(Aᵀ) = det A
- det(A⁻¹) = 1/det A
- det(A²) = (det A)²
* det(A + B) = det A + det B
> Determinant toplamayı korumaz: det(I + I) = 2ⁿ ≠ 2.

? dy
4 × 4 matrislerin determinantı Sarrus kuralıyla hesaplanabilir.
= yanlış
> Sarrus yalnızca 3 × 3 için geçerlidir.

? klasik
A = [1 0 2 −1; 3 1 0 2; 0 2 1 1; 1 −1 3 0] matrisinin determinantını satır işlemleri ve kofaktör açılımıyla hesaplayınız.
= R₂ − 3R₁ ⇒ (0, 1, −6, 5); R₄ − R₁ ⇒ (0, −1, 1, 1). 1. sütun boyunca açılım: det = 1·det[1 −6 5; 2 1 1; −1 1 1]. Bu 3 × 3: R₂ − 2R₁ ⇒ (0, 13, −9); R₃ + R₁ ⇒ (0, −5, 6) ⇒ det = 1·(13·6 − (−9)(−5)) = 78 − 45 = 33. Sonuç det A = 33. Puanlama: satır işlemleri 4, açılım 4, sonuç 2. {{neden: Birinci sütunun ikinci elemanını sıfırlayacak satır işlemini seç ¦ Yeni satırı yazıp dördüncü satır için işlem seç ¦ Dördüncü satırdan birinci satırı çıkar ¦ Sıfırların yoğun olduğu birinci sütundan kofaktör açılımı yap ¦ Alt matrisin birinci sütununu sıfırlayacak işlemi seç ¦ Yeni satırı yazıp üçüncü satır için işlem seç ¦ Üçüncü satıra birinci satırı ekle ¦ Birinci sütun boyunca açıp iki boyutlu determinantı bul ¦ }}
> Önce bir sütunda sıfırlar üretmek, 4 × 4 determinantı tek bir 3 × 3'e indirger.

? klasik
det [x 1 1; 1 x 1; 1 1 x]'i çarpanlarına ayrılmış biçimde bulunuz. Matrisin tersinir olmadığı x değerlerini belirtiniz.
= Tüm sütunları 1. sütuna ekle (det değişmez): 1. sütun (x + 2, x + 2, x + 2) ⇒ (x + 2) çarpanı çıkar: (x + 2)·det[1 1 1; 1 x 1; 1 1 x]. R₂ − R₁, R₃ − R₁ ⇒ [1 1 1; 0 x − 1 0; 0 0 x − 1] ⇒ det = (x − 1)². Sonuç: (x + 2)(x − 1)². Tersinir değil ⇔ x = −2 veya x = 1. Puanlama: işlemler 6, çarpanlar 2, x değerleri 2. {{neden:  ¦ Birinci sütundaki ortak çarpanı determinant dışına al ¦ Birinci sütunun altını sıfırlayacak satır işlemlerini seç ¦ Satır işlemlerini uygulayarak üst üçgen matris elde et ¦ Üst üçgen matrisin köşegen elemanlarını çarp ¦ Determinantı sıfır yapan x değerlerini belirle}}
> Satır/sütun toplamları eşitse bu toplamı ortak çarpan olarak çıkarmak klasik bir hiledir.

? klasik
Vandermonde determinantı det [1 a a²; 1 b b²; 1 c c²] = (b − a)(c − a)(c − b) olduğunu satır işlemleriyle gösteriniz. Bu sonucun parabol uydurma için anlamını yazınız.
= R₂ − R₁, R₃ − R₁: [1 a a²; 0 b − a b² − a²; 0 c − a c² − a²]. 1. sütun boyunca: (b − a)(c² − a²) − (c − a)(b² − a²) = (b − a)(c − a)[(c + a) − (b + a)] = (b − a)(c − a)(c − b). Anlam: x koordinatları a, b, c farklı üç noktadan geçen y = p + qx + rx² için katsayı matrisinin determinantı sıfırdan farklıdır ⇒ tek bir parabol geçer. Puanlama: ispat 7, yorum 3. {{neden: Satır işlemleriyle birinci sütunun altını sıfırla ¦ Kofaktör açılımı yapıp iki kare farkıyla ortak paranteze al ¦ Sıfırdan farklı determinant katsayı sisteminin tek çözümünü garanti eder}}
> İki x aynı olsaydı determinant sıfır olur, ya çözüm yok ya sonsuz çözüm vardır.

? klasik
det(A⁻¹) = 1/det A ve det(cA) = cⁿ det A eşitliklerini ispatlayınız (A n × n). 3 × 3 A için det(2A⁻¹Aᵀ) ifadesini sadeleştiriniz.
= AA⁻¹ = I ⇒ det A · det A⁻¹ = det I = 1 ⇒ det A⁻¹ = 1/det A. cA, A'nın her satırının c ile çarpılmasıdır; her satır determinantı c ile çarpar ⇒ cⁿ det A. det(2A⁻¹Aᵀ) = 2³ · (1/det A) · det A = 8. Puanlama: ispatlar 6, sadeleştirme 4. {{neden: Ters matris tanımını yaz ¦ İki tarafın determinantını alıp çarpım kuralını uygula ¦ Skaler çarpan, ters ve devrik determinant kurallarını birlikte uygula}}
> Sonuç A'dan bağımsızdır (A tersinir olduğu sürece).

? klasik
Köşeleri (1, 1), (4, 2) ve (2, 5) olan üçgenin alanını determinantla bulunuz. Ayrıca u = (1, 2, 0), v = (0, 3, 1), w = (2, 0, 4) vektörlerinin oluşturduğu paralelyüzün hacmini bulunuz.
= Kenar vektörleri (3, 1) ve (1, 4) ⇒ paralelkenar alanı |det [3 1; 1 4]| = |12 − 1| = 11 ⇒ üçgen alanı 11/2 = 5,5. Hacim = |det [1 2 0; 0 3 1; 2 0 4]| = |1·12 − 2·(0 − 2) + 0| = 16 birim³. Puanlama: alan 5, hacim 5. {{neden: İlk köşeyi diğer iki köşeden çıkararak kenar vektörlerini bul ¦ Kenar vektörlerinin oluşturduğu matrisin determinantının mutlak değerini al ¦ Paralelkenar alanının yarısını al ¦ Üç vektörün determinantını birinci satır boyunca aç}}
> Determinantın mutlak değeri alan/hacim, işareti yönelimi verir.

? klasik
A = [1 k 2; k 1 0; 2 0 1] matrisinin tüm gerçek k değerleri için tersinir olduğunu gösteriniz.
= 3. sütun boyunca: det = 2·det[k 1; 2 0] − 0 + 1·det[1 k; k 1] = 2·(0 − 2) + (1 − k²) = −4 + 1 − k² = −k² − 3. Her gerçek k için −k² − 3 ≤ −3 < 0 ⇒ det ≠ 0 ⇒ A her zaman tersinirdir. Puanlama: determinant 7, sonuç 3. {{neden: Sıfır içeren üçüncü sütundan kofaktör açılımı yap ¦ Kare ifadenin negatif olmamasından üst sınır yaz ¦ Determinantın hiçbir gerçek değerde sıfır olmadığını belirt ¦ Sıfırdan farklı determinant matrisin tersinirliğini gösterir}}
> Parametreli determinant hiçbir gerçek değerde sıfır olmayabilir.

## zor

? coktan
Köşegeni 2, alt ve üst yan köşegenleri 1, diğer elemanları 0 olan 4 × 4 matrisin determinantı kaçtır?
* 5
- 4
- 16
- 8
- 3
> Dₙ = 2Dₙ₋₁ − Dₙ₋₂, D₁ = 2, D₂ = 3 ⇒ Dₙ = n + 1. {{neden: İlk satırdan kofaktör açılımıyla yineleme bağıntısını ve başlangıç değerlerini yaz ¦ Ardışık terimlerdeki sabit artıştan genel formülü çıkar}}

? coktan
A 3 × 3 ters simetrik bir matrisse det A kaçtır?
- 1
* 0
- −1
- Herhangi bir sayı
- det(Aᵀ)²
> det A = det(−Aᵀ) = −det A. {{neden: Ters simetri tanımını, devrik ve tek mertebede skaler kurallarını uygula}}

? coktan
A n × n ve A² = A (idempotent) ise det A hangi değerleri alabilir?
- Yalnızca 1
- 0, 1 veya −1
* 0 veya 1
- Yalnızca 0
- Herhangi bir değer
> (det A)² = det A. {{neden: İdempotent eşitliğin iki tarafında determinant alıp çarpım kuralını uygula}}

? coktan
A ortogonal (AᵀA = I) ise det A kaç olabilir?
- Yalnızca 1
- 0
- Herhangi bir pozitif sayı
* 1 veya −1
- ±2
> (det A)² = 1. {{neden: Ortogonal matris tanımının iki tarafında determinant al}}

? coktan
det A = 2 olan 4 × 4 A matrisinin ek matrisi (adj A) için det(adj A) kaçtır? (A·adj A = det A · I)
- 2
- 4
- 16
- 1/2
* 8
> det A · det(adj A) = (det A)⁴ ⇒ det(adj A) = (det A)³. {{neden: Ek matris özdeşliğinin iki tarafında determinant al ¦ Her iki tarafı sıfırdan farklı det A değerine böl}}

? dy
det(AB) = det(BA) eşitliği AB ≠ BA olsa bile (kare matrisler için) geçerlidir.
= doğru
> İkisi de det A · det B.

? klasik
Köşegeni 2, alt ve üst yan köşegenleri 1, diğer elemanları 0 olan n × n matrisin determinantı Dₙ olsun. (a) Dₙ = 2Dₙ₋₁ − Dₙ₋₂ yinelemesini gösteriniz. (b) D₁, D₂'yi hesaplayıp Dₙ = n + 1 olduğunu tümevarımla ispatlayınız.
= (a) 1. satır boyunca açılım: Dₙ = 2·Dₙ₋₁ − 1·det(B), B'de (1, 2) minörü; B'nin 1. sütunu (1, 0, …, 0) olduğundan det B = Dₙ₋₂ ⇒ Dₙ = 2Dₙ₋₁ − Dₙ₋₂. (b) D₁ = 2, D₂ = 4 − 1 = 3. Dₖ₋₁ = k, Dₖ₋₂ = k − 1 varsayılırsa Dₖ = 2k − (k − 1) = k + 1 ✓. Puanlama: (a) 5, (b) 5. {{neden:  ¦ Bulunan alt determinantı açılımda yerine koy ¦ Tümevarımın başlangıç adımlarını doğrula ¦ Tümevarım varsayımını yineleme bağıntısında yerine koy}}
> Bu matris, ayrık Laplace operatörüdür; sonlu farklar yöntemlerinde ortaya çıkar.

? klasik
A = [2 3 1 4; 0 1 0 2; 1 0 3 1; 0 2 0 5] matrisinin determinantını hesaplayınız. 
= 3. sütun yalnızca 1. ve 3. satırda sıfırdan farklı; ama satır işlemi daha kolay: R₁ − 2R₃ ⇒ (0, 3, −5, 2). 1. sütun boyunca (yalnız R₃ = (1, 0, 3, 1)): det = (+1)·(−1)³⁺¹·det[3 −5 2; 1 0 2; 2 0 5] = 1·det[...]. Bu 3 × 3, 2. sütun boyunca (yalnız −5, konum (1, 2)): −(−5)·det[1 2; 2 5] = 5·(5 − 4) = 5. Sonuç det A = 5. Puanlama: işlem planı 3, hesap 5, sonuç 2. {{neden: Birinci satırdan üçüncü satırın iki katını çıkar ¦ Tek sıfır olmayan eleman üzerinden kofaktör açılımı yap ¦ Tek sıfır olmayan eleman üzerinden kofaktör açılımı yap ¦ }}
> Kontrol: 2. ve 4. satırların 1. ve 3. sütunları sıfır olduğundan matris blok üçgendir; det = det[2 1; 1 3]·det[1 2; 2 5] = 5·1 = 5 ✓.

? klasik
(a) A n × n ve n tek ise, A ters simetrikse (Aᵀ = −A) det A = 0 olduğunu gösteriniz. (b) A ortogonalse (AᵀA = I) det A = ±1 olduğunu gösteriniz. (c) A idempotentse (A² = A) ve tersinirse A = I olduğunu gösteriniz.
= (a) det A = det Aᵀ = det(−A) = (−1)ⁿ det A = −det A ⇒ det A = 0. (b) det(AᵀA) = (det A)² = det I = 1 ⇒ det A = ±1. (c) A² = A ⇒ A⁻¹ ile çarp: A = I. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Devrik determinantı, ters simetri ve tek boyut kuralını uygula ¦ Terimleri aynı tarafa toplayıp det A değerini çek ¦ Ortogonal tanımının iki tarafında determinant al ¦ Her iki tarafın karekökünü al ¦  ¦ }}
> Ortogonal matrisler döndürme (det = 1) veya yansıma (det = −1) temsil eder.

? klasik
A = [1 2 3; 0 1 4; 5 6 0] matrisinin determinantını satır işlemleriyle bulunuz. Determinantın 1 çıkmasının, A⁻¹'in elemanları hakkında ne söylediğini açıklayınız.
= R₃ − 5R₁ ⇒ (0, −4, −15); R₃ + 4R₂ ⇒ (0, 0, 1). Üst üçgen [1 2 3; 0 1 4; 0 0 1] ⇒ det = 1. A⁻¹ = adj(A)/det A = adj(A); kofaktörler tam sayıların çarpım/farklarından oluştuğu için A⁻¹'in tüm elemanları tam sayıdır. (A⁻¹ = [−24 18 5; 20 −15 −4; −5 4 1].) Puanlama: determinant 5, yorum 5. {{neden: Birinci sütunun altını sıfırlayacak satır işlemini seç ¦ Yeni satırı yazıp ikinci sütunu sıfırlayacak işlemi seç ¦ Üçüncü satıra ikinci satırın dört katını ekle ¦ Elde edilen üst üçgen matrisi yaz ¦ Üst üçgen matrisin köşegen elemanlarını çarp ¦ }}
> Tam sayılı ve determinantı ±1 olan matrislere unimodüler denir.

? klasik
A ve B 3 × 3, det A = 2, det B = −3 olsun. (a) det(A²B), (b) det(3AᵀB⁻¹), (c) det(B⁻¹AB), (d) det(AB − BA)'nın hesaplanamayacağının nedenini açıklayınız.
= (a) (det A)²·det B = 4·(−3) = −12. (b) 3³ · 2 · (−1/3) = −18. (c) (1/det B)·det A·det B = det A = 2 (benzer matrislerin determinantı eşittir). (d) Determinant toplam/fark üzerinde dağılmaz; det(AB − BA), det(AB) − det(BA) = 0 değildir, matrislerin kendisi bilinmeden bulunamaz. Puanlama: (a) 2, (b) 3, (c) 3, (d) 2. {{neden: Çarpım ve kuvvet determinant kurallarını uygulayıp değerleri yerine koy ¦ Skaler çarpan, devrik ve ters determinant kurallarını uygula ¦ Çarpım ve ters kurallarını uygulayıp det B çarpanlarını sadeleştir}}
> Benzer matrisler (B⁻¹AB) aynı determinant, iz ve özdeğerlere sahiptir (11–12. hafta).

? klasik
det A = 2 olan 4 × 4 bir A için A·adj(A) = det A · I eşitliğini kullanarak (a) det(adj A), (b) adj(A)'nın tersinir olduğunu ve tersini A cinsinden bulunuz.
= (a) det(A·adj A) = det(2I₄) = 2⁴ = 16 ⇒ det A·det(adj A) = 16 ⇒ det(adj A) = 8 (genel olarak (det A)ⁿ⁻¹). (b) det(adj A) = 8 ≠ 0 ⇒ tersinir. A·adj A = 2I ⇒ adj A · (A/2) = I ⇒ (adj A)⁻¹ = A/2. Puanlama: (a) 5, (b) 5. {{neden: Verilen özdeşliğin iki tarafında determinant alıp skaler kuralını uygula ¦ Sol tarafta çarpımın determinantı kuralını uygula ¦ Verilen det A değerini yerine koyup böl ¦  ¦ Determinantı sıfırdan farklı matris tersinirdir ¦ Verilen özdeşlikte det A değerini yerine koy ¦ Her iki tarafı skaler katsayıya böl ¦ Ters matris tanımından ek matrisin tersini yaz}}
> Ek matris 5. haftada ayrıntılı olarak işlenecektir.

## kolay

? klasik
Determinant ile tersinirlik arasındaki ilişkiyi yazınız. [1 2 3; 2 4 7; 3 5 8] ve [1 2 3; 2 4 6; 3 5 8] matrislerinin tersinir olup olmadığını determinantla belirleyiniz.
= A tersinir ⇔ det A ≠ 0. Birinci: 1·(32 − 35) − 2·(16 − 21) + 3·(10 − 12) = −3 + 10 − 6 = 1 ≠ 0 ⇒ tersinir. İkinci: R₂ = 2R₁ ⇒ det = 0 ⇒ tersinir değil. Puanlama: ilişki 3, birinci 4, ikinci 3. {{neden: Birinci satır boyunca kofaktör açılımı yap ¦ Determinant sıfırdan farklı olduğundan matris tersinirdir ¦ İkinci satırın birinci satırla orantılı olduğunu gözlemle ¦ Orantılı satırları olan matrisin determinantı sıfırdır ¦ Determinant sıfır olduğundan matris tekildir}}
> Orantılı satır gördüğünüzde hesaplamaya gerek yoktur.

## orta

? klasik
p(x) = det [1 − x  2; 3  2 − x] polinomunu açınız ve p(x) = 0 denklemini çözünüz. Bulduğunuz x değerlerinde A − xI matrisinin (A = [1 2; 3 2]) tersinir olup olmadığını yorumlayınız.
= p(x) = (1 − x)(2 − x) − 6 = x² − 3x + 2 − 6 = x² − 3x − 4 = (x − 4)(x + 1). Kökler x = 4 ve x = −1. Bu değerlerde det(A − xI) = 0 ⇒ A − xI tersinir değildir; (A − xI)v = 0'ın sıfırdan farklı çözümü vardır. Örnek x = 4: A − 4I = [−3 2; 3 −2], v = (2, 3). Puanlama: polinom 4, kökler 3, yorum 3. {{neden: İki boyutlu determinantı açıp ifadeyi çarpanlara ayır ¦ Çarpanları ayrı ayrı sıfıra eşitle ¦  ¦ Sıfır determinant koşulundan tekillik ve homojen çözüm sonucunu çıkar ¦ Kökü matriste yerine koyup sıfır uzayından bir vektör seç}}
> Bu x değerleri A'nın özdeğerleridir (12. hafta); v ise özvektördür.

## zor

? klasik
A = [a b; c d] için det A'nın, A'nın sütunlarının oluşturduğu paralelkenarın işaretli alanı olduğunu gösteriniz (sütunlar (a, c) ve (b, d)). A = [3 1; 1 2] dönüşümü birim kareyi hangi alana sahip bir şekle götürür? Yarıçapı 1 olan daireyi hangi alana götürür?
= Paralelkenar köşeleri 0, u = (a, c), v = (b, d), u + v. Alanı, (a + b)(c + d) boyutlu dikdörtgenden dört üçgen ve iki dikdörtgen çıkarılarak: (a + b)(c + d) − 2bc − ac − bd = ad − bc (b, c ≥ 0 ve ad > bc durumu için; genel durumda işaretli alan). Birim kare ⇒ |det A| = |6 − 1| = 5 birim². Lineer dönüşüm tüm alanları aynı oranla çarpar: daire alanı π ⇒ 5π birim² (elips). Puanlama: ispat 5, kare 2, daire 3. {{neden:  ¦ Birim karenin alanını determinantın mutlak değeriyle çarp ¦ Daire alanını aynı alan ölçekleme katsayısıyla çarp}}
> Çok değişkenli integrallerde değişken değiştirmede Jacobien determinantı bu nedenle kullanılır.
