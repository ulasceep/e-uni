# 14. Hafta: İç Çarpım, Gram–Schmidt ve Final Tekrarı

## kolay

? coktan
u = (1, 2, 2) ve v = (3, 0, 4) için u·v kaçtır?
* 11
- 7
- 9
- 15
- 13
> 3 + 0 + 8.

? coktan
u = (1, 2, 2) vektörünün normu kaçtır?
- √5
* 3
- 5
- 9
- √3
> √(1 + 4 + 4).

? coktan
b = (1, 2, 3) vektörünün a = (1, 1, 0) doğrultusuna izdüşümü nedir?
- (1, 1, 0)
- (3, 3, 0)
* (3/2, 3/2, 0)
- (1, 2, 0)
- (2, 2, 0)
> (a·b / a·a) a = (3/2) a. {{neden: Bir vektörün başka vektör doğrultusuna dik izdüşüm formülünü uygula}}

? coktan
En küçük kareler çözümü x̂ hangi denklemi sağlar?
- Ax̂ = b
- AAᵀx̂ = b
- x̂ = A⁻¹b
* AᵀAx̂ = Aᵀb
- Aᵀx̂ = b
> Normal denklemler.

? coktan
Q kare ortogonal bir matris ise Q⁻¹ nedir?
- Q
- −Q
- I
- Q²
* Qᵀ
> QᵀQ = I. {{neden: Ortogonal matris tanımından devriğin ters matris olduğunu çıkar}}

? dy
Sıfırdan farklı ve karşılıklı dik vektörler her zaman lineer bağımsızdır.
= doğru
> c₁v₁ + … = 0'ın vᵢ ile iç çarpımı cᵢ‖vᵢ‖² = 0 verir.

? klasik
u = (1, 2, 2) ve v = (3, 0, 4) için ‖u‖, ‖v‖, u·v ve aralarındaki açının kosinüsünü bulunuz; Cauchy–Schwarz ve üçgen eşitsizliğini doğrulayınız.
= ‖u‖ = 3, ‖v‖ = 5, u·v = 3 + 0 + 8 = 11, cos θ = 11/15 ≈ 0,733. Cauchy–Schwarz: 11 ≤ 3·5 = 15 ✓. u + v = (4, 2, 6), ‖u + v‖ = √56 ≈ 7,48 ≤ 3 + 5 = 8 ✓. Puanlama: normlar 2, iç çarpım 2, açı 2, eşitsizlikler 4. {{neden: Öklid normu, iç çarpım ve açı kosinüsü formüllerini uygula ¦ İç çarpımın mutlak değerini normların çarpımıyla karşılaştır ¦ Toplam vektörün normunu ayrı normların toplamıyla karşılaştırarak üçgen eşitsizliğini doğrula}}
> Eşitlik ancak u ve v aynı doğrultudaysa sağlanır.

? klasik
b = (1, 2, 3) vektörünün a = (1, 1, 0) doğrultusuna izdüşümünü ve hata vektörünü bulunuz; hatanın a'ya dik olduğunu gösteriniz.
= p = (a·b / a·a) a = (3/2)(1, 1, 0) = (3/2, 3/2, 0). e = b − p = (−1/2, 1/2, 3). e·a = −1/2 + 1/2 + 0 = 0 ✓. Uzaklık ‖e‖ = √(1/4 + 1/4 + 9) = √(19/2). Puanlama: izdüşüm 4, hata 3, diklik 3. {{neden: Dik izdüşüm formülünde iç çarpımları yerine koy ¦ Hata vektörünü b vektöründen izdüşümü çıkararak bul ¦ İç çarpımın sıfır olmasıyla hatanın a vektörüne dikliğini doğrula ¦ Hata vektörünün Öklid normuyla doğruya uzaklığı bul}}
> İzdüşüm, b'ye doğru üzerindeki en yakın noktadır.

? klasik
W = span{(1, 1, 1)} alt uzayının ℝ³'teki dik tümleyeni W⊥'yi bulunuz; bir tabanını ve boyutunu yazınız.
= x ∈ W⊥ ⇔ x + y + z = 0. Serbest y, z: x = −y − z ⇒ (x, y, z) = y(−1, 1, 0) + z(−1, 0, 1). Taban {(1, −1, 0), (1, 0, −1)} (işaret değişikliği fark etmez), dim W⊥ = 2. Kontrol: dim W + dim W⊥ = 1 + 2 = 3 ✓; (1, −1, 0)·(1, 1, 1) = 0 ✓. Puanlama: denklem 3, taban 5, boyut 2. {{neden: Dik tümleyen tanımı gereği taban vektörüyle iç çarpımı sıfıra eşitle ¦ Tek denklemde y ve z serbest seçerek x değişkenini yalnız bırak ¦ Genel çözümü serbest değişkenlerin katsayı vektörleri biçiminde ayır ¦ Bağımsız üreteç vektörleri taban olarak yaz ve sayısından boyutu oku ¦ Dik tümleyen boyut toplamı teoremini doğrula ¦ Taban vektörünün W üretecine dikliğini iç çarpımla kontrol et}}
> W⊥ bir düzlemdir: normali (1, 1, 1) olan.

? klasik
v₁ = (1, 0, 1) ve v₂ = (1, 1, 1) vektörlerine Gram–Schmidt uygulayarak germe uzaylarının ortonormal tabanını bulunuz.
= u₁ = (1, 0, 1), ‖u₁‖² = 2. u₂ = v₂ − (v₂·u₁/‖u₁‖²)u₁ = (1, 1, 1) − (2/2)(1, 0, 1) = (0, 1, 0). Diklik: u₁·u₂ = 0 ✓. q₁ = (1, 0, 1)/√2, q₂ = (0, 1, 0). Puanlama: u₂ hesabı 6, normalleştirme 2, kontrol 2. {{neden: İlk vektörü doğrudan u₁ seç ve normunun karesini bul ¦ Gram–Schmidt ile v₂ vektöründen u₁ üzerindeki izdüşümü çıkar ¦ İç çarpımla iki vektörün dikliğini doğrula ¦ Dik vektörleri kendi normlarına bölerek ortonormal tabanı elde et}}
> Gram–Schmidt germe uzayını değiştirmez; yalnızca tabanı dikleştirir.

## orta

? coktan
W = span{(1, 1, 1)} için dim W⊥ (ℝ³'te) kaçtır?
* 2
- 0
- 1
- 3
- 4
> dim W + dim W⊥ = 3. {{neden: Dik tümleyen boyut toplamı teoremini kullan}}

? coktan
P bir dik izdüşüm matrisi ise hangisi daima doğrudur?
- P = I
* P² = P ve Pᵀ = P
- P tersinirdir
- det P = 1
- P² = I
> İki kez izdüşüm almak bir şey değiştirmez.

? coktan
(0, 1), (1, 3), (2, 4), (3, 4) noktalarına en küçük kareler doğrusu nedir?
- y = 1 + 1,5x
- y = 1 + x
* y = 1,5 + x
- y = 2 + x
- y = 1,5 + 0,8x
> AᵀA = [4 6; 6 14], Aᵀb = (12, 23). {{neden: Verilerden tasarım matrisi A kurup normal denklem matrislerini oluştur}}

? coktan
A'nın sıfır uzayı N(A), hangi alt uzayın dik tümleyenidir?
- Sütun uzayı C(A)
- N(Aᵀ)
- ℝⁿ
* Satır uzayı R(A)
- Kendisinin
> Ax = 0 ⇔ x her satıra diktir.

? coktan
b = (1, 2, 3) noktasının x + y + z = 0 düzlemine uzaklığı nedir?
- √3
- 6
- 3
- √6
* 2√3
> |n·b|/‖n‖ = 6/√3. {{neden: Noktanın orijinden geçen düzleme uzaklık formülünü normal vektörle uygula}}

? dy
En küçük kareler çözümünde hata vektörü e = b − Ax̂, A'nın sütun uzayına diktir.
= doğru
> Aᵀe = 0, normal denklemlerin ta kendisi.

? klasik
(0, 1), (1, 3), (2, 4), (3, 4) noktalarına en küçük kareler yöntemiyle y = C + Dx doğrusunu uydurunuz; hata vektörünü ve toplam kare hatayı bulunuz, Aᵀe = 0 olduğunu doğrulayınız.
= A = [1 0; 1 1; 1 2; 1 3], b = (1, 3, 4, 4). AᵀA = [4 6; 6 14], Aᵀb = (12, 23). 4C + 6D = 12, 6C + 14D = 23 ⇒ det = 20, C = (12·14 − 6·23)/20 = 30/20 = 3/2, D = (4·23 − 6·12)/20 = 20/20 = 1. y = 1,5 + x. Tahminler (1,5; 2,5; 3,5; 4,5), e = (−0,5; 0,5; 0,5; −0,5), ‖e‖² = 1. Aᵀe = (−0,5 + 0,5 + 0,5 − 0,5; 0 + 0,5 + 1 − 1,5) = (0, 0) ✓. Puanlama: kurulum 2, normal denklemler 3, çözüm 2, hata 2, kontrol 1. {{neden: Doğru modeli için tasarım matrisi A ve gözlem vektörü b'yi kur ¦ Normal denklemler için gerekli matris çarpımlarını oluştur ¦ Normal matris eşitliğini açık doğrusal denklem sistemi olarak yaz ¦ Cramer kuralıyla C ve D katsayılarını çöz ¦ Doğruyu yaz, tahminlerden hata vektörünü ve kareler toplamını bul}}
> Toplam kare hata 1, bu noktalar için ulaşılabilecek en küçük değerdir.

? klasik
(1, 2), (2, 3), (3, 5) noktalarına en uygun y = C + Dx doğrusunu bulunuz.
= A = [1 1; 1 2; 1 3], b = (2, 3, 5). AᵀA = [3 6; 6 14], Aᵀb = (10, 23). 3C + 6D = 10, 6C + 14D = 23 ⇒ det = 6; C = (10·14 − 6·23)/6 = 2/6 = 1/3, D = (3·23 − 6·10)/6 = 9/6 = 3/2. y = 1/3 + (3/2)x. Hata e = (2 − 11/6, 3 − 10/3, 5 − 29/6) = (1/6, −1/3, 1/6); toplamı 0 ✓ (sabit terimli modelde hatalar toplamı sıfırdır). Puanlama: normal denklemler 4, çözüm 4, kontrol 2. {{neden: Veri noktalarından tasarım matrisi A ve b vektörünü kur ¦ Normal denklemlerin katsayı matrisi ve sağ taraf vektörünü oluştur ¦ Normal denklemleri iki bilinmeyenli sistem olarak yaz ¦ Katsayı matrisinin determinantını bul ¦ Cramer kuralıyla C ve D parametrelerini çöz ¦ Bulunan katsayıları doğru denkleminde yerine yaz}}
> İstatistikteki regresyon doğrusu formülü D = Sxy/Sxx ile aynı sonucu verir.

? klasik
b = (1, 2, 0) vektörünün (1, 0, 1) ve (0, 1, 1) vektörlerinin gerdiği W düzlemine izdüşümünü P = A(AᵀA)⁻¹Aᵀ ile bulunuz ve sonucu düzlemin normaliyle doğrulayınız.
= A = [1 0; 0 1; 1 1], AᵀA = [2 1; 1 2], (AᵀA)⁻¹ = (1/3)[2 −1; −1 2]. Aᵀb = (1, 2) ⇒ x̂ = (1/3)(0, 3) = (0, 1) ⇒ p = A x̂ = (0, 1, 1). e = b − p = (1, 1, −1). Normal: (1, 0, 1) × (0, 1, 1) = (−1, −1, 1) ∥ e ✓; e·(1, 0, 1) = 0, e·(0, 1, 1) = 0 ✓. P = (1/3)[2 −1 1; −1 2 1; 1 1 2]. Puanlama: (AᵀA)⁻¹ 3, p 3, kontrol 2, P 2. {{neden: Taban vektörlerinden A matrisini kur ve AᵀA matrisinin tersini bul ¦ Normal denklemin sağ tarafı için Aᵀ ile b vektörünü çarp ¦ Normal denklemi ters matrisle çarparak en küçük kareler katsayılarını bul ¦ Katsayıları A ile çarparak düzlem üzerindeki izdüşümü elde et ¦ Vektörden izdüşümünü çıkararak hata vektörünü bul ¦ Düzlem tabanının vektörel çarpımıyla normali bul ve hatayla paralelliğini doğrula ¦ Hatanın her iki taban vektörüne dikliğini iç çarpımla kontrol et ¦ İzdüşüm matrisi formülündeki matris çarpımlarını tamamla}}
> Hata vektörü düzlemin normaline paralel olmalıdır.

? klasik
v₁ = (1, 1, 0), v₂ = (1, 0, 1), v₃ = (0, 1, 1) vektörlerine Gram–Schmidt uygulayarak ℝ³ için ortonormal taban bulunuz.
= u₁ = (1, 1, 0). u₂ = (1, 0, 1) − (1/2)(1, 1, 0) = (1/2, −1/2, 1). u₃ = (0, 1, 1) − (1/2)(1, 1, 0) − [(v₃·u₂)/(u₂·u₂)]u₂; v₃·u₂ = −1/2 + 1 = 1/2, u₂·u₂ = 3/2 ⇒ katsayı 1/3 ⇒ u₃ = (−1/2, 1/2, 1) − (1/6, −1/6, 1/3) = (−2/3, 2/3, 2/3). q₁ = (1, 1, 0)/√2, q₂ = (1, −1, 2)/√6, q₃ = (−1, 1, 1)/√3. Kontrol: q₁·q₂ = 0, q₁·q₃ = 0, q₂·q₃ = (−1 − 1 + 2)/√18 = 0 ✓. Puanlama: u₂ 3, u₃ 4, normalleştirme 2, kontrol 1. {{neden: Gram–Schmidt başlangıcında ilk vektörü doğrudan u₁ olarak al ¦ İkinci vektörden u₁ üzerindeki izdüşümünü çıkar ¦ Üçüncü vektörden u₁ ve u₂ üzerindeki izdüşümleri çıkarma formülünü yaz ¦ İkinci izdüşüm katsayısı için gerekli iç çarpımları bul ¦ İç çarpımların oranından izdüşüm katsayısını belirle ¦ Bulunan katsayıyı yerine koyup çıkarma işlemini tamamla ¦ Her dik vektörü kendi normuna bölerek ortonormal tabanı kur ¦ Tüm ikili iç çarpımların sıfır olduğunu kontrol et}}
> Hesap kolaylığı için uᵢ'yi sabitle çarpmak (ör. u₂ → (1, −1, 2)) yönü değiştirmez.

? klasik
A = [1 1; 1 0; 0 1] matrisinin QR ayrışımını bulunuz.
= a₁ = (1, 1, 0), a₂ = (1, 0, 1). q₁ = (1, 1, 0)/√2. a₂·q₁ = 1/√2 ⇒ u₂ = a₂ − (1/2)(1, 1, 0) = (1/2, −1/2, 1), ‖u₂‖ = √6/2 ⇒ q₂ = (1, −1, 2)/√6. R = [q₁·a₁ q₁·a₂; 0 q₂·a₂] = [√2 1/√2; 0 √6/2]. Kontrol: QR'nin ilk sütunu √2·q₁ = (1, 1, 0) ✓; ikinci sütunu (1/√2)q₁ + (√6/2)q₂ = (1/2, 1/2, 0) + (1/2, −1/2, 1) = (1, 0, 1) ✓. Puanlama: Q 5, R 3, kontrol 2. {{neden: A matrisinin sütun vektörlerini ayır ¦ İlk sütunu kendi normuna bölerek birim vektör yap ¦ İkinci sütunun q₁ doğrultusundaki izdüşüm katsayısını bul ¦ Gram–Schmidt ile dik bileşeni ayır ve normunu bul ¦ Dik vektörü normuna bölerek ikinci birim sütunu elde et ¦ Üst üçgen R matrisini QᵀA iç çarpımlarıyla oluştur ¦ Çarpımın ilk sütununun a₁ ile eşleştiğini doğrula ¦ Çarpımın ikinci sütununun a₂ ile eşleştiğini doğrula}}
> QR, en küçük karelerde Rx̂ = Qᵀb biçimiyle sayısal olarak daha kararlı çözüm verir.

## zor

? coktan
Q n × n ortogonal ise ‖Qx‖ için hangisi doğrudur?
* ‖Qx‖ = ‖x‖
- ‖Qx‖ = 2‖x‖
- ‖Qx‖ ≤ ‖x‖/2
- ‖Qx‖ = 0
- ‖Qx‖ = ‖x‖²
> ‖Qx‖² = xᵀQᵀQx = xᵀx. {{neden: Normun karesini devrik çarpımla yaz ve QᵀQ birim özelliğini kullan}}

? coktan
⟨f, g⟩ = ∫₀¹ f(x)g(x) dx iç çarpımında 1 ve x fonksiyonlarına Gram–Schmidt uygulanınca ikinci fonksiyon ne olur?
- x
* x − 1/2
- x − 1
- x² − 1/3
- 2x
> x − (⟨x, 1⟩/⟨1, 1⟩)·1 = x − 1/2. {{neden: İntegral iç çarpımıyla Gram–Schmidt formülünü uygula}}

? coktan
Aşağıdakilerden hangisi n × n A için "A tersinir" ile denk değildir?
- det A ≠ 0
- rank A = n
* A simetriktir
- 0 özdeğer değildir
- N(A) = {0}
> Simetriklik tersinirlikle ilgisizdir.

? coktan
(−1, 2), (0, 1), (1, 2), (2, 5) noktalarına y = C + Dx + Ex² en küçük kareler parabolü nedir?
- y = 1 + x
- y = 2 + x²
- y = x²
* y = 1 + x²
- y = 1 + 2x²
> Noktaların hepsi y = 1 + x² üzerindedir; hata sıfır.

? coktan
A 3 × 4 ve rank A = 2 ise dim N(A) kaçtır?
- 1
- 3
- 4
- 0
* 2
> Sıfırlık = sütun sayısı − rank.

? dy
P bir izdüşüm matrisiyse I − P de bir izdüşüm matrisidir.
= doğru
> (I − P)² = I − 2P + P² = I − P; dik tümleyene izdüşümdür. {{neden: Kareyi açıp P² yerine P yazarak idempotentliği göster}}

? klasik
(3, 1, 1) noktasının, orijinden geçen ve (1, 2, 2) doğrultulu doğruya uzaklığını izdüşüm yardımıyla bulunuz.
= a = (1, 2, 2), b = (3, 1, 1). a·b = 7, a·a = 9 ⇒ p = (7/9)(1, 2, 2) = (7/9, 14/9, 14/9). e = b − p = (20/9, −5/9, −5/9) = (5/9)(4, −1, −1). ‖e‖ = (5/9)√18 = (5/9)·3√2 = 5√2/3 ≈ 2,357. Kontrol: e·a = (20 − 10 − 10)/9 = 0 ✓. Puanlama: izdüşüm 4, hata 3, uzaklık 2, kontrol 1. {{neden:  ¦ İzdüşüm formülü için gerekli iç çarpımları bul ¦ Dik izdüşüm formülünde iç çarpımları yerine koy ¦ Noktadan izdüşümü çıkararak hata vektörünü elde et ¦ Hata vektörünün normuyla doğruya olan uzaklığı bul ¦ Hatanın doğrultu vektörüne dikliğini iç çarpımla doğrula}}
> Alternatif: ‖b‖² − ‖p‖² = 11 − 49/9 = 50/9 ⇒ √(50/9) = 5√2/3 (Pisagor). {{neden: Dik üçgende Pisagor teoremiyle hata normunun karesini bul ¦ Karekök alarak uzaklık değerine ulaş}}

? klasik
(a) P = A(AᵀA)⁻¹Aᵀ için P² = P ve Pᵀ = P olduğunu ispatlayınız. (b) Pb'nin b'ye C(A)'daki en yakın nokta olduğunu Pisagor ile gösteriniz.
= (a) P² = A(AᵀA)⁻¹AᵀA(AᵀA)⁻¹Aᵀ = A(AᵀA)⁻¹Aᵀ = P. Pᵀ = A[(AᵀA)⁻¹]ᵀAᵀ = A(AᵀA)⁻¹Aᵀ = P (AᵀA simetrik). (b) p = Pb, e = b − p, Aᵀe = Aᵀb − AᵀA(AᵀA)⁻¹Aᵀb = 0 ⇒ e ⊥ C(A). Herhangi y ∈ C(A) için b − y = e + (p − y), p − y ∈ C(A) ⊥ e ⇒ ‖b − y‖² = ‖e‖² + ‖p − y‖² ≥ ‖e‖², eşitlik y = p. Puanlama: (a) 4, (b) 6. {{neden: Ters çarpımı sadeleştirerek P² eşitliğini, devrik kuralıyla simetriyi göster ¦ Hata vektörünü Aᵀ ile çarpıp ters matrisi sadeleştirerek sıfır elde et ¦ Aᵀe sıfır olduğundan hata vektörü sütun uzayına diktir ¦ Farkı birbirine dik iki vektörün toplamı biçiminde ayır ¦ Dik vektörlere Pisagor teoremini uygulayarak en küçük uzaklığı göster}}
> En küçük kareler yönteminin teorik temeli budur.

? klasik
ℝ³'te B satırları (1, 2, −1) ve (0, 1, 1) olan matris için satır uzayının dik tümleyenini bulunuz; R(B) ⊕ N(B) = ℝ³ olduğunu boyutlarla açıklayınız.
= R(B)⊥ = N(B): x + 2y − z = 0, y + z = 0 ⇒ y = −z, x = −2y + z = 3z ⇒ N(B) = span{(3, −1, 1)}. Kontrol: (3, −1, 1)·(1, 2, −1) = 3 − 2 − 1 = 0, ·(0, 1, 1) = 0 ✓. dim R(B) = 2 (satırlar bağımsız), dim N(B) = 1, 2 + 1 = 3 ve kesişim yalnızca 0 (dik) ⇒ doğrudan toplam ℝ³. Puanlama: N(B) 5, kontrol 2, açıklama 3. {{neden: Satır uzayının dik tümleyeni sıfır uzayı olduğundan homojen sistemi yaz ¦ Serbest değişken z cinsinden diğer bileşenleri çöz ¦ Çözüm kümesini tek taban vektörünün germesi olarak yaz ¦ Taban vektörünün her iki satıra dikliğini iç çarpımla doğrula ¦ Boyut toplamını ve dik alt uzayların kesişiminin sıfır olduğunu belirt ¦ Boyut toplamı ve sıfır kesişim koşulundan doğrudan toplam sonucunu çıkar}}
> 3 boyutta bu vektör satırların vektörel çarpımıyla da bulunur: (1, 2, −1) × (0, 1, 1) = (3, −1, 1).

? klasik
[−1, 1] aralığında ⟨f, g⟩ = ∫₋₁¹ f(x)g(x) dx iç çarpımıyla {1, x, x²} kümesine Gram–Schmidt uygulayarak dik polinomları bulunuz.
= p₀ = 1, ‖1‖² = 2. p₁ = x − (⟨x, 1⟩/2)·1 = x (⟨x, 1⟩ = 0, tek fonksiyon). p₂ = x² − (⟨x², 1⟩/⟨1, 1⟩)·1 − (⟨x², x⟩/⟨x, x⟩)x; ⟨x², 1⟩ = 2/3, ⟨x², x⟩ = 0 ⇒ p₂ = x² − 1/3. Kontrol: ⟨x² − 1/3, 1⟩ = 2/3 − 2/3 = 0 ✓, ⟨x² − 1/3, x⟩ = 0 ✓. Puanlama: p₁ 3, p₂ 5, kontrol 2. {{neden: İlk polinomu sabit seç ve integral iç çarpımıyla norm karesini bul ¦ Simetrik aralıkta tek fonksiyon integrali sıfır olduğundan p₁ doğrudan x olur ¦ Gram–Schmidt ile x² polinomundan önceki dik polinomlara izdüşümleri çıkar ¦ İntegral iç çarpımlarını simetri ve kuvvet kuralıyla belirle ¦ Bulunan iç çarpım değerlerini Gram–Schmidt formülünde yerine koy ¦ İntegral iç çarpımlarının sıfır olmasıyla dikliği doğrula}}
> Bunlar (ölçek dışında) Legendre polinomlarıdır: P₂ = (3x² − 1)/2.

? klasik
(−1, 2), (0, 1), (1, 2), (2, 5) noktalarına y = C + Dx + Ex² parabolünü en küçük kareler ile uydurunuz; hatayı yorumlayınız.
= A satırları (1, x, x²): [1 −1 1; 1 0 0; 1 1 1; 1 2 4], b = (2, 1, 2, 5). AᵀA = [4 2 6; 2 6 8; 6 8 18], Aᵀb = (10, 10, 24). Çözüm (C, D, E) = (1, 0, 1) ⇒ y = 1 + x². Kontrol: 4 + 0 + 6 = 10 ✓, 2 + 0 + 8 = 10 ✓, 6 + 0 + 18 = 24 ✓. Hata: tüm noktalar parabol üzerinde (1 + 1 = 2, 1, 2, 5) ⇒ e = 0; b zaten C(A)'dadır. Puanlama: kurulum 3, normal denklemler 3, çözüm 2, yorum 2. {{neden: Parabol modeli için tasarım matrisi A ve b vektörünü kur ¦ Normal denklemler için matris çarpımlarını oluştur ¦ Normal denklem sistemini çözerek parabol katsayılarını bul ¦ Bulunan katsayıları parabol denkleminde yerine yaz ¦ Çözümün normal denklemleri sağladığını yerine koyarak doğrula ¦ Verilen noktaları parabol denkleminde deneyerek tam uyumu gözlemle ¦ Tam uyum nedeniyle hata sıfırdır ve b sütun uzayındadır}}
> Sistem tutarlıysa en küçük kareler çözümü gerçek çözümle çakışır.

## kolay

? klasik
(Final tekrarı) A = [1 2 1; 2 5 3; 1 3 3] için det A'yı, A⁻¹'i bulunuz ve Ax = (4, 10, 7) sistemini çözünüz.
= Satır işlemleri: R₂ − 2R₁, R₃ − R₁ ⇒ [1 2 1; 0 1 1; 0 1 2] ⇒ R₃ − R₂ ⇒ [1 2 1; 0 1 1; 0 0 1] ⇒ det A = 1. [A | I] Gauss–Jordan ⇒ A⁻¹ = [6 −3 1; −3 2 −1; 1 −1 1]. x = A⁻¹b = (24 − 30 + 7, −12 + 20 − 7, 4 − 10 + 7) = (1, 1, 1). Kontrol: A(1, 1, 1) = (4, 10, 7) ✓. Puanlama: det 3, A⁻¹ 4, çözüm 2, kontrol 1. {{neden: İlk sütunun altını sıfırlamak için temel satır işlemlerini seç ¦ Seçilen satır işlemlerini matrise uygula ¦ İkinci sütunun altını sıfırlamak için satır işlemini belirle ¦ Üst üçgen basamak biçimine ulaş ¦ Üst üçgen köşegen çarpımından determinantı oku ve ters için Gauss–Jordan başlat ¦ Genişletilmiş matrisi indirgeyerek sağ bloktan ters matrisi oku ¦ Ters matrisi sağ taraf vektörüyle çarparak çözümü bul ¦ Çözümü başlangıç denkleminde yerine koyarak doğrula}}
> det A = 1 olduğundan A⁻¹ tam sayı elemanlıdır.

? klasik
(Final tekrarı) A = [1 2 0 1; 2 4 1 4; 3 6 1 5] için rank, sıfırlık ve sıfır uzayının bir tabanını bulunuz; rank–sıfırlık teoremini doğrulayınız.
= R₂ − 2R₁, R₃ − 3R₁ ⇒ [1 2 0 1; 0 0 1 2; 0 0 1 2] ⇒ R₃ − R₂ ⇒ rref [1 2 0 1; 0 0 1 2; 0 0 0 0]. Pivot sütunlar 1, 3 ⇒ rank 2. Serbest x₂ = s, x₄ = t: x₁ = −2s − t, x₃ = −2t ⇒ N(A) = span{(−2, 1, 0, 0), (−1, 0, −2, 1)}, sıfırlık 2. 2 + 2 = 4 = sütun sayısı ✓. Puanlama: rref 4, rank 1, taban 4, teorem 1. {{neden: İlk pivotun altını sıfırlamak için satır işlemlerini belirle ¦ Satır işlemlerini matrise uygula ¦ İkinci pivotun altını sıfırlamak için satır işlemini seç ¦ İndirgenmiş satır basamak biçimini elde et ¦ Basamak biçiminde öncü birlerin bulunduğu sütunları belirle ¦ Pivot sayısından rankı yaz ve temel değişkenleri serbestler cinsinden çöz ¦ Serbest parametrelerin katsayı vektörlerinden sıfır uzayı tabanını ve sıfırlığı yaz ¦ Rank ile sıfırlığın toplamının sütun sayısına eşitliğini doğrula}}
> C(A) tabanı orijinal 1. ve 3. sütunlardır: (1, 2, 3), (0, 1, 1).

? klasik
(Final tekrarı) A = [2 1; 1 2] matrisinin özdeğer ve özvektörlerini bulunuz, ortogonal köşegenleştirip A¹⁰'u hesaplayınız.
= λ² − 4λ + 3 = (λ − 1)(λ − 3). λ = 3: (1, 1); λ = 1: (1, −1). Q = (1/√2)[1 1; 1 −1], D = diag(3, 1). A¹⁰ = Q diag(3¹⁰, 1) Qᵀ = (1/2)[3¹⁰ + 1  3¹⁰ − 1; 3¹⁰ − 1  3¹⁰ + 1] = [29525 29524; 29524 29525] (3¹⁰ = 59049). Puanlama: özdeğer/özvektör 4, Q ve D 2, A¹⁰ 4. {{neden: Karakteristik polinomu bul ve çarpanlarına ayır ¦ İlk özdeğer için homojen sistemi çözerek özvektörü bul ¦ İkinci özdeğer için homojen sistemi çözerek özvektörü bul ¦ Özvektörleri birim yapıp Q sütunlarına, özdeğerleri D köşegenine yerleştir ¦ Ortogonal köşegenleştirme kuvvet formülünü uygulayıp matris çarpımını aç}}
> Kontrol: tr A¹⁰ = 59050 = 3¹⁰ + 1¹⁰ ✓. {{neden: Matris izinin özdeğer kuvvetleri toplamına eşitliğini doğrula}}

## orta

? klasik
b = (1, 2, 3) noktasının x + y + z = 0 düzlemine dik izdüşümünü ve düzleme uzaklığını bulunuz.
= Normal n = (1, 1, 1). proj_n b = (n·b / n·n) n = (6/3)(1, 1, 1) = (2, 2, 2). Düzleme izdüşüm p = b − proj_n b = (−1, 0, 1); kontrol: −1 + 0 + 1 = 0 ✓ (düzlemde). Uzaklık = ‖(2, 2, 2)‖ = 2√3 ≈ 3,46 (= |n·b|/‖n‖ = 6/√3). Puanlama: normale izdüşüm 4, p 3, uzaklık 3. {{neden: Düzlem katsayılarından normali al ve b vektörünü normale iz düşür ¦ b vektöründen normal bileşeni çıkararak düzlemdeki izdüşümü bul ¦ İzdüşüm noktasının düzlem denklemini sağladığını doğrula ¦ Normal doğrultudaki bileşenin normuyla düzleme uzaklığı bul}}
> Düzleme izdüşüm = b − (normale izdüşüm); I − P mantığı.

## zor

? klasik
Q n × n ortogonal (QᵀQ = I) ise (a) ‖Qx‖ = ‖x‖, (b) (Qx)·(Qy) = x·y, (c) det Q = ±1 olduğunu gösteriniz. Q = [cos θ −sin θ; sin θ cos θ] için yorumlayınız.
= (a) ‖Qx‖² = (Qx)ᵀ(Qx) = xᵀQᵀQx = xᵀx = ‖x‖². (b) (Qx)ᵀ(Qy) = xᵀQᵀQy = xᵀy. (c) det(QᵀQ) = (det Q)² = det I = 1 ⇒ det Q = ±1. Döndürme matrisi: QᵀQ = [cos² + sin²  0; 0  sin² + cos²] = I, det = cos²θ + sin²θ = 1: uzunluk ve açıyı korur (yansıma olmadan döndürme). Puanlama: (a) 3, (b) 2, (c) 3, yorum 2. {{neden: Normun karesini devrik çarpımla aç ve QᵀQ birim özelliğini kullan ¦ İç çarpımı devrikle yazıp QᵀQ birim matrisini sadeleştir ¦ Ortogonal eşitliğin determinantını al ve çarpım ile devrik kurallarını uygula ¦ Karesi bir olan determinantın olası değerlerini yaz}}
> det Q = −1 olanlar yansıma içerir.

? klasik
(0, 6), (1, 0), (2, 0) noktalarına en küçük kareler doğrusunu bulunuz; b'nin C(A)'ya izdüşümünü ve hata vektörünü yazınız, hatanın A'nın iki sütununa da dik olduğunu gösteriniz.
= A = [1 0; 1 1; 1 2], b = (6, 0, 0). AᵀA = [3 3; 3 5], Aᵀb = (6, 0). 3C + 3D = 6, 3C + 5D = 0 ⇒ 2D = −6 ⇒ D = −3, C = 5. y = 5 − 3x. p = (5, 2, −1), e = b − p = (1, −2, 1). e·(1, 1, 1) = 0 ✓, e·(0, 1, 2) = −2 + 2 = 0 ✓. ‖e‖² = 6. Puanlama: normal denklemler 4, çözüm 2, p ve e 2, diklik 2. {{neden: Veri noktalarından tasarım matrisi A ve gözlem vektörü b'yi kur ¦ Normal denklemler için gerekli matris çarpımlarını oluştur ¦ Normal matris eşitliğini açık denklem sistemi olarak yaz ¦ İki denklemi taraf tarafa çıkararak C bilinmeyenini yok et ¦ D değerini bulup ilk denklemde yerine koyarak C değerini çöz ¦ Bulunan katsayıları doğru denkleminde yerine yaz ¦ Doğru tahminlerinden izdüşümü ve farkından hata vektörünü bul ¦ Hatanın A sütunlarına dikliğini iç çarpımla doğrula ¦ Hata bileşenlerinin karelerini toplayarak toplam kare hatayı bul}}
> Hiçbir doğru üç noktadan geçmez; en iyi doğrunun toplam kare hatası 6'dır.
