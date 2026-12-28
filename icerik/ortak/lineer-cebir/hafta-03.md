# 3. Hafta: Ters Matris ve Elementer Matrisler

## kolay

? coktan
A = [2 1; 5 3] matrisinin tersi nedir?
* [3 −1; −5 2]
- [3 1; 5 2]
- [−3 1; 5 −2]
- [2 −1; −5 3]
- [3 −5; −1 2]
> ad − bc = 1; köşegeni değiştir, diğerlerinin işaretini değiştir.

? coktan
(AB)⁻¹ aşağıdakilerden hangisine eşittir?
- A⁻¹B⁻¹
* B⁻¹A⁻¹
- AB
- (BA)⁻¹ᵀ
- A⁻¹ + B⁻¹
> (AB)(B⁻¹A⁻¹) = I. {{neden: Çarpımın birim matrisi verdiğini göstererek ters formülünü doğrula}}

? coktan
2 × 2 bir A = [a b; c d] matrisi hangi koşulda tersinirdir?
- a + d ≠ 0
- ab − cd ≠ 0
* ad − bc ≠ 0
- a ≠ 0
- ad + bc ≠ 0
> Determinant sıfırdan farklı olmalı.

? coktan
3 × 3 birim matriste R₂ → R₂ − 2R₁ işlemiyle elde edilen elementer matrisin tersi nedir?
- [1 0 0; −2 1 0; 0 0 1]
- [1 2 0; 0 1 0; 0 0 1]
- [1 −2 0; 0 1 0; 0 0 1]
* [1 0 0; 2 1 0; 0 0 1]
- [−1 0 0; 2 1 0; 0 0 1]
> Geri alan işlem: R₂ → R₂ + 2R₁.

? coktan
diag(2, −1, 4) matrisinin tersi nedir?
- diag(−2, 1, −4)
- diag(1/2, 1, 1/4)
- diag(4, −1, 2)
- Tersi yoktur
* diag(1/2, −1, 1/4)
> Köşegen elemanların tersleri.

? dy
Tersinir bir matrisin tersi tektir.
= doğru
> B = BI = B(AC) = (BA)C = C. {{neden: Birim matris ve birleşme özelliğini kullanarak iki tersin eşitliğini göster}}

? klasik
A = [2 1; 5 3] matrisinin tersini bulunuz ve 2x + y = 4, 5x + 3y = 11 sistemini x = A⁻¹b ile çözünüz.
= ad − bc = 6 − 5 = 1 ⇒ A⁻¹ = [3 −1; −5 2]. Kontrol: AA⁻¹ = [6 − 5, −2 + 2; 15 − 15, −5 + 6] = I ✓. x = A⁻¹b = (3·4 − 11, −5·4 + 2·11) = (1, 2). Kontrol: 2 + 2 = 4 ✓, 5 + 6 = 11 ✓. Puanlama: ters 5, çözüm 4, kontrol 1. {{neden: Matrisin tersinirliğini ve ölçeğini belirlemek için determinantı bul ¦ İki boyutlu matris ters formülünü uygula ¦ A ile bulduğun tersi çarpıp birim matrisi doğrula ¦ Ters matrisi sabit vektörle çarpıp çözümü bul ¦ Bulunan çözümü özgün denklemlerde yerine koyarak doğrula}}
> 2 × 2 formül sınavda zaman kazandırır.

? klasik
A = [1 2 3; 2 5 3; 1 0 8] matrisinin tersini Gauss–Jordan yöntemiyle bulunuz ([A | I] → [I | A⁻¹]).
= R₂ − 2R₁: [0 1 −3 | −2 1 0]; R₃ − R₁: [0 −2 5 | −1 0 1]; R₃ + 2R₂: [0 0 −1 | −5 2 1] ⇒ −R₃: [0 0 1 | 5 −2 −1]. R₂ + 3R₃: [0 1 0 | 13 −5 −3]; R₁ − 3R₃: [1 2 0 | −14 6 3]; R₁ − 2R₂: [1 0 0 | −40 16 9]. A⁻¹ = [−40 16 9; 13 −5 −3; 5 −2 −1]. Kontrol: 1. satır × 1. sütun: −40 + 32 + 9 = 1 ✓. Puanlama: satır işlemleri 8, kontrol 2. {{neden: Sol tarafı üst üçgen yapmak için satır işlemlerini uygula ¦ Üçüncü satırın öncü elemanını bir yapmak için işareti değiştir ¦ Yukarı doğru sıfırlama sonunda sağ tarafta oluşan ters matrisi yaz ¦ İlk satır ile ilk sütunu çarpıp ilgili birim matris elemanını doğrula}}
> Sol tarafta birim matris oluşunca sağ taraf tersi verir.

? klasik
[1 2 1; 2 4 3; 3 6 4] matrisinin tersinir olmadığını Gauss–Jordan yöntemiyle gösteriniz. Bu matris için Ax = 0'ın aşikâr olmayan bir çözümünü yazınız.
= R₂ − 2R₁ ⇒ [0 0 1]; R₃ − 3R₁ ⇒ [0 0 1]; R₃ − R₂ ⇒ [0 0 0]. Sol tarafta sıfır satırı ⇒ İSBB I değil ⇒ tersinir değil. İSBB [1 2 0; 0 0 1; 0 0 0]: x₃ = 0, x₁ = −2x₂ ⇒ örnek çözüm (−2, 1, 0). Kontrol: −2 + 2 + 0 = 0 ✓, −4 + 4 = 0 ✓, −6 + 6 = 0 ✓. Puanlama: eliminasyon 5, sonuç 2, çözüm 3. {{neden: İkinci satırdaki ilk elemanı sıfırla ¦ Yeni ikinci satırı yaz ve üçüncü satırdaki ilk elemanı sıfırla ¦ Yeni üçüncü satırı yaz ve son sütunu sıfırla ¦ Tamamen sıfırlanan üçüncü satırı yaz ¦  ¦ İndirgenmiş satır basamak biçimi birim matrise dönüşmez ¦ Birim matrise indirgenemediğinden matris tersinir değildir ¦ İndirgenmiş matristen homojen sistemin bağıntılarını yaz ¦ Serbest değişkene sıfırdan farklı değer verip örnek çözüm yaz ¦ Örnek çözümü özgün denklemlerde yerine koyarak doğrula}}
> İkinci sütun birincinin 2 katı; sütunlar bağımlı olduğundan matris tekildir.

? klasik
Elementer matris nedir? 3 × 3 için (a) R₁ ↔ R₃, (b) R₂ → 4R₂, (c) R₃ → R₃ + 5R₁ işlemlerinin elementer matrislerini ve terslerini yazınız.
= Birim matrise tek bir elementer satır işlemi uygulanarak elde edilen matris. (a) E = [0 0 1; 0 1 0; 1 0 0], E⁻¹ = E. (b) E = diag(1, 4, 1), E⁻¹ = diag(1, 1/4, 1). (c) E = [1 0 0; 0 1 0; 5 0 1], E⁻¹ = [1 0 0; 0 1 0; −5 0 1]. Puanlama: tanım 1, her şık 3. {{neden: Birim matrise ilgili satır işlemini ve ters işlemini uygula}}
> Ters elementer matris, işlemi geri alan işlemdir.

? klasik
A ve B n × n tersinir matrisler ise (a) (AB)⁻¹ = B⁻¹A⁻¹, (b) (Aᵀ)⁻¹ = (A⁻¹)ᵀ olduğunu gösteriniz.
= (a) (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AIA⁻¹ = AA⁻¹ = I; benzer şekilde (B⁻¹A⁻¹)(AB) = I. Ters tek olduğundan (AB)⁻¹ = B⁻¹A⁻¹. (b) Aᵀ(A⁻¹)ᵀ = (A⁻¹A)ᵀ = Iᵀ = I; (A⁻¹)ᵀAᵀ = (AA⁻¹)ᵀ = I ⇒ (Aᵀ)⁻¹ = (A⁻¹)ᵀ. Puanlama: (a) 5, (b) 5. {{neden: Çarpmanın birleşme özelliğini ve ters tanımını uygula ¦  ¦ Çarpımın devriği kuralını tersine uygula ¦ Soldan çarpımda da aynı devrik kuralını uygula ¦ İki taraflı birim matris sonucundan tersi yaz}}
> (AB)⁻¹ = A⁻¹B⁻¹ yazmak en sık yapılan hatadır.

? klasik
A = [3 7; 2 5] için A⁻¹'i bulunuz ve AX = [1 0; 4 2] matris denklemini çözünüz.
= det = 15 − 14 = 1 ⇒ A⁻¹ = [5 −7; −2 3]. X = A⁻¹B = [5 − 28, 0 − 14; −2 + 12, 0 + 6] = [−23 −14; 10 6]. Kontrol: AX = [3·(−23) + 7·10, 3·(−14) + 7·6; 2·(−23) + 5·10, 2·(−14) + 5·6] = [1 0; 4 2] ✓. Puanlama: ters 4, X 4, kontrol 2. {{neden: Ana köşegen çarpımından yan köşegen çarpımını çıkar ¦ Ana köşegeni yer değiştir, diğerlerinin işaretini değiştir ¦ Denklemi soldan A⁻¹ ile çarp ¦ Bulunan X matrisini ilk denklemde yerine koy}}
> AX = B'de A⁻¹ soldan çarpılır.

## orta

? coktan
A = [1 2; 3 4], B = [5 6; 7 8] için XA = B denkleminin çözümü nedir?
* BA⁻¹
- A⁻¹B
- AB⁻¹
- B⁻¹A
- BA
> Sağdan A⁻¹ ile çarpılır.

? coktan
n × n A için aşağıdakilerden hangisi "A tersinirdir" ifadesine denk değildir?
- Ax = 0'ın yalnızca aşikâr çözümü vardır
* A'nın tüm elemanları sıfırdan farklıdır
- A'nın İSBB'si Iₙ'dir
- Ax = b her b için tek çözümlüdür
- A elementer matrislerin çarpımıdır
> [0 1; 1 0] tersinirdir ama sıfır eleman içerir.

? coktan
[1 1 1; 0 1 1; 0 0 1] matrisinin tersi nedir?
- [1 −1 −1; 0 1 −1; 0 0 1]
- [1 0 0; −1 1 0; 0 −1 1]
* [1 −1 0; 0 1 −1; 0 0 1]
- [1 1 1; 0 1 1; 0 0 1]
- [−1 1 0; 0 −1 1; 0 0 −1]
> Kontrol: ilk satır × üçüncü sütun = 0 − 1 + 1 = 0.

? coktan
A tersinir ve c ≠ 0 ise (cA)⁻¹ nedir?
- cA⁻¹
- c⁻¹A
- −cA⁻¹
* (1/c)A⁻¹
- c²A⁻¹
> (cA)(A⁻¹/c) = I. {{neden: Skaler çarpanları sadeleştirip ters matris tanımını kullan}}

? coktan
Ax = 0'ın aşikâr olmayan bir çözümü varsa A için ne söylenebilir?
- Tersinirdir
- Simetriktir
- Birim matristir
- Determinantı 1'dir
* Tersinir değildir
> Tersinir olsaydı x = A⁻¹0 = 0 olurdu.

? dy
İki tersinir matrisin toplamı da her zaman tersinirdir.
= yanlış
> I + (−I) = 0 tersinir değildir.

? klasik
A = [1 0 2; 2 −1 3; 4 1 8] matrisinin tersini bulunuz ve x + 2z = 1, 2x − y + 3z = 0, 4x + y + 8z = 2 sistemini A⁻¹ ile çözünüz.
= Gauss–Jordan: R₂ − 2R₁: [0 −1 −1 | −2 1 0]; R₃ − 4R₁: [0 1 0 | −4 0 1]; R₂ ↔ R₃: [0 1 0 | −4 0 1], [0 −1 −1 | −2 1 0]; R₃ + R₂: [0 0 −1 | −6 1 1] ⇒ [0 0 1 | 6 −1 −1]; R₁ − 2R₃: [1 0 0 | −11 2 2]. A⁻¹ = [−11 2 2; −4 0 1; 6 −1 −1]. x = A⁻¹(1, 0, 2) = (−11 + 4, −4 + 2, 6 − 2) = (−7, −2, 4). Kontrol: −7 + 8 = 1 ✓; −14 + 2 + 12 = 0 ✓; −28 − 2 + 32 = 2 ✓. Puanlama: ters 6, çözüm 2, kontrol 2. {{neden: Genişletilmiş matriste satır işlemleriyle alt üçgeni sıfırla ¦ Üçüncü satırı eksiyle çarpıp üstteki elemanı sıfırla ¦ Sol taraf birim matris olunca sağ tarafı ters olarak oku ¦ Ters matrisi sağ taraf vektörüyle çarp ¦ Bulunan değerleri birinci denklemde yerine koy ¦ Bulunan değerleri ikinci denklemde yerine koy ¦ Bulunan değerleri üçüncü denklemde yerine koy}}
> Satır değiştirme, kesirlerden kaçınmak için kullanıldı.

? klasik
A = [1 2; 3 7] matrisini elementer matrislerin çarpımı olarak yazınız ve bu çarpımdan A⁻¹'i elde ediniz.
= R₂ − 3R₁: E₁ = [1 0; −3 1] ⇒ E₁A = [1 2; 0 1]. R₁ − 2R₂: E₂ = [1 −2; 0 1] ⇒ E₂E₁A = I. Buradan A⁻¹ = E₂E₁ = [1 −2; 0 1][1 0; −3 1] = [7 −2; −3 1] ve A = E₁⁻¹E₂⁻¹ = [1 0; 3 1][1 2; 0 1]. Kontrol: [1 0; 3 1][1 2; 0 1] = [1 2; 3 7] ✓. Puanlama: elementer matrisler 4, A⁻¹ 3, A'nın yazımı 3. {{neden: Satır işlemini birim matrise uygulayarak E₁ matrisini oluştur ¦ A matrisini soldan E₁ ile çarp ¦ İkinci satır işlemini birim matrise uygulayarak E₂ matrisini oluştur ¦ Elementer matris çarpımından A⁻¹ matrisini, terslerinin çarpımından A matrisini yaz ¦ Elementer terslerin çarpımının A matrisini verdiğini doğrula}}
> Gauss–Jordan yöntemi aslında elementer matrislerin çarpımını hesaplar.

? klasik
A = [1 2; 3 4] ve B = [5 6; 7 8] için AX = B ve XA = B denklemlerini ayrı ayrı çözünüz; sonuçları karşılaştırınız.
= A⁻¹ = (1/(4 − 6))[4 −2; −3 1] = [−2 1; 3/2 −1/2]. AX = B ⇒ X = A⁻¹B = [−10 + 7, −12 + 8; 15/2 − 7/2, 9 − 4] = [−3 −4; 4 5]. XA = B ⇒ X = BA⁻¹ = [−10 + 9, 5 − 3; −14 + 12, 7 − 4] = [−1 2; −2 3]. Farklı çözümler: matris çarpımı değişmeli olmadığından "bölme" yönü önemlidir. Puanlama: ters 2, her denklem 3, yorum 2. {{neden: İki boyutlu ters matris formülünü uygula ¦  ¦ Her iki tarafı soldan A⁻¹ ile çarp ¦  ¦ Her iki tarafı sağdan A⁻¹ ile çarp}}
> B/A gibi bir gösterim matrislerde anlamsızdır.

? klasik
A = [1 1 1; 1 2 k; 1 4 k²] matrisinin tersinir olduğu k değerlerini bulunuz. k = 3 için Ax = 0'ın çözümünü yorumlayınız.
= Gauss: R₂ − R₁ = [0 1 k − 1]; R₃ − R₁ = [0 3 k² − 1]; R₃ − 3R₂ = [0 0 k² − 3k + 2] = [0 0 (k − 1)(k − 2)]. Tersinir ⇔ (k − 1)(k − 2) ≠ 0 ⇔ k ≠ 1 ve k ≠ 2. k = 3: matris tersinir ⇒ Ax = 0'ın yalnızca aşikâr çözümü x = 0 vardır. Puanlama: eliminasyon 5, koşul 3, yorum 2. {{neden: İlk sütunun ikinci elemanını sıfırla ¦ İlk sütunun üçüncü elemanını sıfırla ¦ İkinci sütunun altını sıfırlayıp ifadeyi çarpanlara ayır ¦ Tüm pivotların sıfırdan farklı olması koşulunu yaz ¦ Tersinir matris teoremini homojen sisteme uygula}}
> Bu bir Vandermonde matrisidir: determinantı (2 − 1)(k − 1)(k − 2)'dir.

? klasik
A² − 3A + 2I = 0 eşitliğini sağlayan bir kare A matrisinin tersinir olduğunu gösterip A⁻¹'i A cinsinden yazınız. A = [1 0; 1 2] için doğrulayınız.
= A² − 3A = −2I ⇒ A(3I − A) = 2I ⇒ A · (3I − A)/2 = I ⇒ A⁻¹ = (3I − A)/2. A = [1 0; 1 2]: A² = [1 0; 3 4]; A² − 3A + 2I = [1 − 3 + 2, 0; 3 − 3, 4 − 6 + 2] = 0 ✓. A⁻¹ = (1/2)[2 0; −1 1] = [1 0; −1/2 1/2]. Kontrol: AA⁻¹ = [1 0; 1 − 1, 1] = I ✓. Puanlama: genel ispat 5, doğrulama 5. {{neden: Sabit terimi eşitliğin sağ tarafına geçir ¦ İki tarafı eksiyle çarpıp A ortak çarpan parantezine al ¦ Her iki tarafı skaler katsayıya böl ¦ Ters matris tanımından A⁻¹ ifadesini çek ¦ Verilen matrisin denklemi sağladığını yerine koyarak doğrula ¦ Bulunan ters formülünde A matrisini yerine koy ¦ Matrisle tersinin çarpımının birim matris olduğunu doğrula}}
> Sabit terim sıfır olsaydı (ör. A² − 3A = 0) tersinirlik garanti edilemezdi.

? klasik
A = [1 2; 3 4] ve C = [2 0; 1 −1] için (AC)⁻¹'i iki yoldan hesaplayınız: (a) önce AC'yi bulup tersini alarak, (b) C⁻¹A⁻¹ ile.
= (a) AC = [4 −2; 10 −4], det = −16 + 20 = 4 ⇒ (AC)⁻¹ = (1/4)[−4 2; −10 4] = [−1 1/2; −5/2 1]. (b) A⁻¹ = [−2 1; 3/2 −1/2]; C⁻¹ = (1/(−2))[−1 0; −1 2] = [1/2 0; 1/2 −1]. C⁻¹A⁻¹ = [−1, 1/2; −1 − 3/2, 1/2 + 1/2] = [−1 1/2; −5/2 1] ✓. Puanlama: (a) 4, (b) 5, karşılaştırma 1. {{neden: Matrisleri çarpıp determinantını bul ¦ İki boyutlu ters matris formülünü AC çarpımına uygula ¦ İki boyutlu ters formülüyle A⁻¹ matrisini bul ¦ İki boyutlu ters formülüyle C⁻¹ matrisini bul ¦ Tersleri ters sırada çarpıp ilk sonuçla karşılaştır}}
> A⁻¹C⁻¹ hesaplanırsa farklı (yanlış) bir sonuç çıkar.

## zor

? coktan
A tersinir ve A² = A ise A nedir?
* I
- 0
- −I
- A = Aᵀ olan herhangi matris
- Belirlenemez
> A⁻¹ ile çarp: A = I.

? coktan
A ve B n × n, AB tersinir ise hangisi kesindir?
- Yalnız A tersinir
* A ve B'nin ikisi de tersinir
- Yalnız B tersinir
- A = B⁻¹
- A + B tersinir
> det(AB) = det A · det B ≠ 0 ⇒ ikisi de sıfırdan farklı. {{neden: Çarpımın determinantı kuralını ve tersinirlik koşulunu yaz ¦ Sıfırdan farklı çarpımın her çarpanı sıfırdan farklıdır}}

? coktan
A tersinir ve simetrik ise A⁻¹ için ne söylenebilir?
- Ters simetriktir
- Köşegendir
* Simetriktir
- Birim matristir
- Hiçbir şey söylenemez
> (A⁻¹)ᵀ = (Aᵀ)⁻¹ = A⁻¹. {{neden: Devrikle tersin yer değişme kuralını ve simetri tanımını kullan}}

? coktan
Üst üçgen tersinir bir matrisin tersi nasıldır?
- Alt üçgen
- Köşegen
- Simetrik
* Üst üçgen
- Herhangi bir matris olabilir
> Gauss–Jordan işlemleri üçgenliği korur.

? coktan
A 3 × 3 ve A³ = 0 ise (I − A)⁻¹ nedir?
- I − A
- I + A
- (I − A)ᵀ
- Ters yoktur
* I + A + A²
> (I − A)(I + A + A²) = I − A³ = I. {{neden: Çarpımı dağıtıp A³ sıfır koşulunu yerine koy}}

? dy
AB = I ise (A ve B kare matrisler) BA = I'dır.
= doğru
> Kare matrislerde tek taraflı ters, iki taraflı terstir.

? klasik
Tersinir matris teoremindeki şu denklikleri gösteriniz (A n × n): (a) A tersinir ⇒ Ax = 0'ın yalnızca aşikâr çözümü vardır. (b) Ax = 0'ın yalnızca aşikâr çözümü varsa A'nın İSBB'si Iₙ'dir. (c) İSBB Iₙ ise A tersinirdir.
= (a) Ax = 0 ⇒ A⁻¹Ax = A⁻¹0 ⇒ x = 0. (b) İSBB'de serbest değişken olsaydı sonsuz çözüm olurdu; serbest değişken yoksa n sütunun hepsinde öncü vardır; n × n matriste bu İSBB = Iₙ demektir. (c) Eₖ…E₁A = I ⇒ A = E₁⁻¹…Eₖ⁻¹ elementer (tersinir) matrislerin çarpımı ⇒ tersinir; A⁻¹ = Eₖ…E₁. Puanlama: (a) 3, (b) 4, (c) 3. {{neden:  ¦ Her iki tarafı soldan A⁻¹ ile çarp ¦ Ters matris özelliğini ve sıfır vektör çarpımını uygula ¦ Satır işlemlerini elementer matris çarpımı olarak yaz ¦ Elementer matrislerin tersleriyle soldan çarpıp A matrisini yalnız bırak ¦ Tersinir matrislerin çarpımı da tersinirdir}}
> Bu döngüsel ispat, Gauss–Jordan ile ters bulma yönteminin neden çalıştığını da açıklar.

? klasik
A, B, C n × n tersinir matrisler olmak üzere (a) ABXC = B denklemini X için çözünüz. (b) (A⁻¹ + B⁻¹)'in tersinir olduğu varsayımıyla A(A⁻¹ + B⁻¹)B = A + B olduğunu gösteriniz ve (A⁻¹ + B⁻¹)⁻¹'i A, B ve (A + B)⁻¹ cinsinden yazınız.
= (a) Soldan (AB)⁻¹ = B⁻¹A⁻¹, sağdan C⁻¹: X = B⁻¹A⁻¹BC⁻¹. (b) A(A⁻¹ + B⁻¹)B = (I + AB⁻¹)B = B + A. Buradan A⁻¹ + B⁻¹ = A⁻¹(A + B)B⁻¹ ⇒ (A⁻¹ + B⁻¹)⁻¹ = B(A + B)⁻¹A (A + B tersinir olmalı). Puanlama: (a) 4, (b) 6. {{neden:  ¦ Çarpımı dağıtıp soldan A⁻¹, sağdan B⁻¹ ile çarp ¦ Çarpımın tersi kuralını uygulayarak sırayı ters çevir}}
> Sıra çok önemlidir; X = A⁻¹C⁻¹ gibi sadeleştirmeler yanlıştır.

? klasik
A = [1 2 1; 0 1 3; 0 0 1] üst üçgen matrisinin tersini bulunuz; sonucun üst üçgen olduğunu gözlemleyiniz.
= Geri yerine koyma: [A | I]: R₂ − 3R₃: [0 1 0 | 0 1 −3]; R₁ − R₃: [1 2 0 | 1 0 −1]; R₁ − 2R₂: [1 0 0 | 1 −2 5]. A⁻¹ = [1 −2 5; 0 1 −3; 0 0 1]. Kontrol: 1. satır × 3. sütun: 5 − 6 + 1 = 0 ✓; 2. satır × 3. sütun: −3 + 3 = 0 ✓. Üst üçgen. Puanlama: işlemler 6, kontrol 2, gözlem 2. {{neden: Satır işlemleri sonunda sağ bloktaki ters matrisi oku ¦ Matris çarpımıyla birim matris elemanlarını doğrula}}
> Köşegeni 1 olan üst üçgen matrisin tersinin köşegeni de 1'dir.

? klasik
A tersinir simetrik bir matris ise A⁻¹'in de simetrik olduğunu; A ters simetrik ve tersinir ise A⁻¹'in de ters simetrik olduğunu gösteriniz. 3 × 3 ters simetrik bir matrisin neden tersinir olamayacağını (det kullanarak) açıklayınız.
= Simetrik: (A⁻¹)ᵀ = (Aᵀ)⁻¹ = A⁻¹. Ters simetrik: (A⁻¹)ᵀ = (Aᵀ)⁻¹ = (−A)⁻¹ = −A⁻¹. 3 × 3: det A = det(Aᵀ) = det(−A) = (−1)³ det A = −det A ⇒ det A = 0 ⇒ tersinir değildir. Puanlama: simetrik 3, ters simetrik 3, 3 × 3 durumu 4. {{neden: Devrikle tersin yer değişme kuralını ve simetri tanımını uygula ¦ Devrikle tersin yer değişme kuralını ve ters simetri tanımını uygula ¦ Devriğin determinantı ve skaler çarpan kuralını uygula ¦ Eşitlikte terimleri aynı tarafa topla ¦ Determinantı sıfır olan matris tekildir}}
> Boyutu tek sayı olan (n tek) ters simetrik matrisler her zaman tekildir; 2 × 2 örnek [0 1; −1 0] ise tersinirdir.

? klasik
Bir şifreleme yönteminde harfler sayılara çevrilip (A = 1, B = 2, …) ikişerli bloklar K = [3 7; 2 5] anahtar matrisiyle çarpılmaktadır. (a) (1, 2) bloğunun şifresini bulunuz. (b) Şifreli blok (31, 21) ise açık metni K⁻¹ ile bulunuz. (c) Anahtar matrisinin neden tersinir olması gerektiğini açıklayınız.
= (a) K(1, 2) = (3 + 14, 2 + 10) = (17, 12). (b) K⁻¹ = [5 −7; −2 3] (det = 1). K⁻¹(31, 21) = (155 − 147, −62 + 63) = (8, 1) ⇒ "HA". Kontrol: K(8, 1) = (24 + 7, 16 + 5) = (31, 21) ✓. (c) Şifre çözme x = K⁻¹y gerektirir; K tekil olsaydı farklı metinler aynı şifreye gidebilir ve geri dönüş tek olmazdı. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Anahtar matrisini açık metin vektörüyle çarp ¦ İki boyutlu ters matris formülünü uygula ¦ Ters anahtar matrisini şifreli vektörle çarp ¦ Sayıları alfabe sırasına göre harflere çevir ¦ Bulunan açık metni anahtar matrisiyle yeniden şifrele}}
> Determinantı ±1 olan tam sayılı matrisin tersi de tam sayılıdır; bu yüzden şifre çözme kesirsiz yapılır.

? klasik
A = [1 2 3; 2 5 3; 1 0 8] matrisinin tersi A⁻¹ = [−40 16 9; 13 −5 −3; 5 −2 −1] olarak verilmiştir. (a) x + 2y + 3z = 1, 2x + 5y + 3z = 1, x + 8z = 1 sistemini çözünüz. (b) Sağ taraf (2, 2, 2) olsaydı çözüm ne olurdu? (c) Neden aynı matrisle birçok sistem çözülecekse tersi hesaplamak avantajlıdır?
= (a) x = A⁻¹(1, 1, 1) = (−40 + 16 + 9, 13 − 5 − 3, 5 − 2 − 1) = (−15, 5, 2). Kontrol: −15 + 10 + 6 = 1 ✓; −30 + 25 + 6 = 1 ✓; −15 + 16 = 1 ✓. (b) Lineerlik: (−30, 10, 4). (c) Ters bir kez hesaplanınca her yeni b için yalnızca bir matris–vektör çarpımı (n² işlem) gerekir; her seferinde eliminasyon (~n³/3) yapmak gerekmez. Puanlama: (a) 5, (b) 2, (c) 3. {{neden: Verilen ters matrisi sağ taraf vektörüyle çarp ¦ Bulunan değerleri birinci denklemde yerine koy ¦ Bulunan değerleri ikinci denklemde yerine koy ¦ Bulunan değerleri üçüncü denklemde yerine koy}}
> Uygulamada ters yerine LU ayrışımı saklanır; fikir aynıdır.

## kolay

? klasik
Bir kare matrisin tersinir olması ne demektir? Tersinir ve tekil matrise birer 2 × 2 örnek veriniz; tekil örneğin neden tersi olmadığını açıklayınız.
= A tersinir ⇔ AB = BA = I sağlayan B vardır. Tersinir örnek: [1 1; 0 1] (ters [1 −1; 0 1]). Tekil örnek: [1 2; 2 4]; ad − bc = 4 − 4 = 0. İkinci satır birincinin 2 katı; [1 2; 2 4]x = 0'ın aşikâr olmayan çözümü (−2, 1) vardır. Ters olsaydı x = A⁻¹0 = 0 olurdu ⇒ çelişki. Puanlama: tanım 3, tersinir örnek 3, tekil örnek ve gerekçe 4. {{neden: Homojen denklemi soldan A⁻¹ ile çarp ¦ Aşikâr olmayan çözüm varlığıyla çelişir}}
> Sıfır olmayan bir matrisin de tersi olmayabilir; sayılardan farklı olarak.

## orta

? klasik
A = [k 2; 3 k + 1] matrisinin tersinir olmadığı k değerlerini bulunuz. k = 1 için A⁻¹'i hesaplayınız.
= det A = k(k + 1) − 6 = k² + k − 6 = (k + 3)(k − 2). Tersinir değil ⇔ k = −3 veya k = 2. k = 1: A = [1 2; 3 2], det = 2 − 6 = −4 ⇒ A⁻¹ = (−1/4)[2 −2; −3 1] = [−1/2 1/2; 3/4 −1/4]. Kontrol: AA⁻¹ = [−1/2 + 3/2, 1/2 − 1/2; −3/2 + 3/2, 3/2 − 1/2] = I ✓. Puanlama: koşul 5, ters 4, kontrol 1. {{neden: Determinantı açıp ifadeyi çarpanlara ayır ¦ Determinantı sıfır yapan k köklerini yaz ¦ Verilen k değerini matriste yerine koyup determinantı bul ¦ İki boyutlu ters matris formülünü uygula ¦ Matrisle tersinin çarpımının birim matris olduğunu doğrula}}
> Parametreli sorularda önce ad − bc = 0 denklemi çözülür.

## zor

? klasik
u ve v n boyutlu sütun vektörleri, vᵀu ≠ −1 olmak üzere (I + uvᵀ)⁻¹ = I − uvᵀ/(1 + vᵀu) olduğunu gösteriniz. u = (1, 2), v = (1, 1) için formülü doğrulayınız.
= (I + uvᵀ)(I − uvᵀ/(1 + vᵀu)) = I + uvᵀ − [uvᵀ + u(vᵀu)vᵀ]/(1 + vᵀu) = I + uvᵀ − uvᵀ(1 + vᵀu)/(1 + vᵀu) = I. (vᵀu bir sayı olduğundan öne alınabilir.) Örnek: uvᵀ = [1 1; 2 2], vᵀu = 3. I + uvᵀ = [2 1; 2 3], tersi (1/4)[3 −1; −2 2]. Formül: I − [1 1; 2 2]/4 = [3/4 −1/4; −1/2 1/2] ✓ aynı. Puanlama: ispat 6, doğrulama 4. {{neden: Matrisleri toplayıp iki boyutlu ters formülünü uygula ¦ Bulunan değerleri genel formülde yerine koyup karşılaştır}}
> Bu, Sherman–Morrison formülünün özel hâlidir; bir matris az değiştiğinde tersini yeniden hesaplamadan güncellemeye yarar.
