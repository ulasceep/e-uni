# 10. Hafta: Yineleme Bağıntıları

## kolay

? coktan
aₙ = 2aₙ₋₁ + 3, a₀ = 1 bağıntısında a₃ kaçtır?
- 13
* 29
- 61
- 25
- 31
> a₁ = 5, a₂ = 13, a₃ = 29.

? coktan
aₙ = 5aₙ₋₁ − 6aₙ₋₂ bağıntısının karakteristik denklemi hangisidir?
- r² + 5r − 6 = 0
* r² − 5r + 6 = 0
- r² − 6r + 5 = 0
- r − 5 = 0
- r² + 5r + 6 = 0
> aₙ = rⁿ yazılıp rⁿ⁻² ile bölünür.

? coktan
Hanoi kulelerinde 5 disk için en az kaç hamle gerekir?
- 15
- 25
* 31
- 32
- 63
> Hₙ = 2ⁿ − 1.

? coktan
Karakteristik denklemin kökleri r₁ = r₂ = 3 ise genel çözüm hangisidir?
- α3ⁿ
- α3ⁿ + β3ⁿ
* (α + βn)3ⁿ
- αn³
- α + βn
> Çakışık kökte ikinci çözüm n · 3ⁿ'dir.

? coktan
Aşağıdakilerden hangisi doğrusal homojen sabit katsayılı bir yineleme bağıntısıdır?
- aₙ = aₙ₋₁² + 1
- aₙ = n · aₙ₋₁
* aₙ = 4aₙ₋₁ − 4aₙ₋₂
- aₙ = 2aₙ₋₁ + 3
- aₙ = aₙ₋₁ · aₙ₋₂
> Kare, n'ye bağlı katsayı, sabit terim veya çarpım içermez.

? dy
aₙ = 3aₙ₋₁ + 4 bağıntısı homojen değildir.
= doğru
> Sabit terim (4) homojenliği bozar.

? klasik
Hanoi kuleleri probleminde n diski taşımak için gereken en az hamle sayısı Hₙ için yineleme bağıntısını kurunuz, başlangıç koşulunu yazınız ve ilk 5 değeri hesaplayınız.
= n diski taşımak için: üstteki n − 1 diski yardımcı çubuğa taşı (Hₙ₋₁), en büyük diski hedefe taşı (1), n − 1 diski hedefe taşı (Hₙ₋₁). Hₙ = 2Hₙ₋₁ + 1, H₁ = 1. Değerler: H₁ = 1, H₂ = 3, H₃ = 7, H₄ = 15, H₅ = 31. Puanlama: modelleme 5, başlangıç 1, değerler 4.
> Değerler 2ⁿ − 1 örüntüsünü düşündürür; bu, tümevarımla veya karakteristik denklemle ispatlanır.

? klasik
1000 TL yıllık %5 bileşik faizle bankaya yatırılıyor. n. yıl sonundaki para Pₙ için yineleme bağıntısını ve kapalı biçimi yazınız; 3. yıl sonundaki miktarı hesaplayınız.
= Pₙ = Pₙ₋₁ + 0,05Pₙ₋₁ = 1,05 Pₙ₋₁, P₀ = 1000. Yerine koyarak Pₙ = 1,05ⁿ P₀ = 1000 · 1,05ⁿ. P₃ = 1000 · 1,157625 = 1157,63 TL. Puanlama: bağıntı 4, kapalı biçim 3, hesap 3.
> Geometrik dizi, birinci dereceden homojen bağıntının çözümüdür.

? klasik
aₙ = aₙ₋₁ + n, a₀ = 1 bağıntısını yerine koyma (iterasyon) yöntemiyle çözünüz; a₅'i hem bağıntıdan hem formülden hesaplayınız.
= aₙ = aₙ₋₁ + n = aₙ₋₂ + (n − 1) + n = … = a₀ + (1 + 2 + … + n) = 1 + n(n + 1)/2. Bağıntıdan: 1, 2, 4, 7, 11, 16 ⇒ a₅ = 16. Formülden: 1 + 15 = 16 ✓. Puanlama: iterasyon 5, formül 2, kontrol 3.
> Bu dizi, n doğrunun düzlemi ayırdığı en çok bölge sayısıdır.

? klasik
aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 2, a₁ = 5 bağıntısını çözünüz.
= Karakteristik denklem r² − 5r + 6 = 0 ⇒ (r − 2)(r − 3) = 0 ⇒ r = 2, 3. aₙ = α2ⁿ + β3ⁿ. a₀ = 2: α + β = 2. a₁ = 5: 2α + 3β = 5 ⇒ β = 1, α = 1. aₙ = 2ⁿ + 3ⁿ. Kontrol: a₂ = 5 · 5 − 6 · 2 = 13 = 4 + 9 ✓. Puanlama: karakteristik denklem 3, genel çözüm 2, sabitler 3, kontrol 2.
> Çözümün en az bir terimle kontrol edilmesi önerilir.

? klasik
Doğrusal, homojen ve sabit katsayılı yineleme bağıntısı kavramlarını açıklayınız. Aşağıdakileri sınıflandırınız: (a) aₙ = 3aₙ₋₁ + 4aₙ₋₂ (b) aₙ = aₙ₋₁ + 2ⁿ (c) aₙ = aₙ₋₁² (d) aₙ = n aₙ₋₁.
= Doğrusal: aᵢ terimleri birinci kuvvette ve çarpım hâlinde değil. Homojen: aᵢ içermeyen ek terim yok. Sabit katsayılı: katsayılar n'ye bağlı değil. (a) doğrusal, homojen, sabit katsayılı (derece 2). (b) doğrusal, homojen değil (2ⁿ), sabit katsayılı. (c) doğrusal değil (kare). (d) doğrusal ve homojen, ama katsayı n'ye bağlı (sabit katsayılı değil). Puanlama: tanımlar 4, her şık 1,5.
> Karakteristik denklem yöntemi yalnızca sabit katsayılı doğrusal bağıntılarda çalışır.

? klasik
aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4 bağıntısını çözünüz.
= r² − 4r + 4 = 0 ⇒ (r − 2)² = 0 ⇒ r = 2 (çift kat). aₙ = (α + βn)2ⁿ. a₀ = 1: α = 1. a₁ = 4: 2(1 + β) = 4 ⇒ β = 1. aₙ = (1 + n)2ⁿ. Kontrol: a₂ = 16 − 4 = 12 = 3 · 4 ✓. Puanlama: kök 3, genel çözüm 3, sabitler 2, kontrol 2.
> Çakışık kökte yalnızca α2ⁿ yazılırsa iki başlangıç koşulu aynı anda sağlanamaz.

## orta

? coktan
aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 2, a₁ = 7 bağıntısının çözümü hangisidir?
* aₙ = 3 · 2ⁿ − (−1)ⁿ
- aₙ = 2ⁿ + (−1)ⁿ
- aₙ = 3 · 2ⁿ + (−1)ⁿ
- aₙ = 2 · 3ⁿ − 1
- aₙ = 7 · 2ⁿ − 5
> Kökler 2 ve −1; α = 3, β = −1.

? coktan
Ardışık iki 1 içermeyen n uzunluğundaki bit dizilerinin sayısı aₙ için doğru bağıntı hangisidir?
- aₙ = 2aₙ₋₁
* aₙ = aₙ₋₁ + aₙ₋₂
- aₙ = aₙ₋₁ + 1
- aₙ = aₙ₋₁ · aₙ₋₂
- aₙ = 2aₙ₋₁ − aₙ₋₂
> 0 ile biten (aₙ₋₁) + 01 ile biten (aₙ₋₂).

? coktan
aₙ = 3aₙ₋₁ + 4 bağıntısı için özel çözüm hangisidir?
- aₙ = 4
- aₙ = 3ⁿ
* aₙ = −2
- aₙ = 2
- aₙ = 4n
> A = 3A + 4 ⇒ A = −2.

? coktan
aₙ = 3aₙ₋₁ + 3ⁿ için özel çözüm hangi biçimde denenmelidir?
- A
- A3ⁿ
* An3ⁿ
- An
- A + Bn
> 3 karakteristik kök olduğundan n ile çarpılır.

? coktan
Bir merdiven her adımda 1 veya 2 basamak çıkılarak tırmanılıyor. 6 basamaklı merdiven kaç farklı biçimde çıkılır?
- 8
* 13
- 21
- 6
- 64
> cₙ = cₙ₋₁ + cₙ₋₂, c₁ = 1, c₂ = 2 ⇒ 1, 2, 3, 5, 8, 13.

? dy
Homojen olmayan bir bağıntıda başlangıç koşulları yalnızca homojen çözüme uygulanmalıdır.
= yanlış
> Sabitler, toplam çözüm (homojen + özel) üzerinden belirlenir.

? klasik
Ardışık iki 1 içermeyen n uzunluğundaki bit dizilerinin sayısı aₙ olsun. aₙ için yineleme bağıntısını gerekçesiyle kurunuz, başlangıç koşullarını belirleyiniz ve a₆'yı bulunuz.
= Geçerli bir dizi ya 0 ile biter (önceki n − 1 bit herhangi geçerli dizi: aₙ₋₁) ya da 1 ile biter; bu durumda sondan önceki bit 0 olmak zorundadır ve önceki n − 2 bit geçerlidir (aₙ₋₂). aₙ = aₙ₋₁ + aₙ₋₂ (n ≥ 3). a₁ = 2 (0, 1), a₂ = 3 (00, 01, 10). a₃ = 5, a₄ = 8, a₅ = 13, a₆ = 21. Puanlama: gerekçe 5, başlangıç 2, a₆ 3.
> aₙ = fₙ₊₂ (Fibonacci).

? klasik
aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 2, a₁ = 7 bağıntısını çözünüz ve a₄'ü iki yoldan hesaplayınız.
= r² − r − 2 = 0 ⇒ (r − 2)(r + 1) = 0 ⇒ r = 2, −1. aₙ = α2ⁿ + β(−1)ⁿ. α + β = 2; 2α − β = 7 ⇒ 3α = 9, α = 3, β = −1. aₙ = 3 · 2ⁿ − (−1)ⁿ. Bağıntıdan: a₂ = 7 + 4 = 11, a₃ = 11 + 14 = 25, a₄ = 25 + 22 = 47. Formülden: 48 − 1 = 47 ✓. Puanlama: kökler 3, sabitler 4, kontrol 3.
> Negatif kökte (−1)ⁿ terimi işaret değiştirir.

? klasik
aₙ = 3aₙ₋₁ + 4, a₀ = 1 bağıntısını homojen + özel çözüm yöntemiyle çözünüz.
= Homojen: aₙ = 3aₙ₋₁ ⇒ aₙ⁽ʰ⁾ = α3ⁿ. Özel: f(n) = 4 sabit, A denenir: A = 3A + 4 ⇒ A = −2. Genel: aₙ = α3ⁿ − 2. a₀ = 1 ⇒ α − 2 = 1 ⇒ α = 3. aₙ = 3ⁿ⁺¹ − 2. Kontrol: a₁ = 7 = 9 − 2 ✓, a₂ = 25 = 27 − 2 ✓. Puanlama: homojen 2, özel 3, sabit 3, kontrol 2.
> Başlangıç koşulu toplam çözüme uygulanır.

? klasik
Hanoi bağıntısını (Hₙ = 2Hₙ₋₁ + 1, H₁ = 1) (a) homojen + özel çözüm yöntemiyle çözünüz, (b) bulduğunuz formülü tümevarımla doğrulayınız.
= (a) Homojen: α2ⁿ. Özel: A = 2A + 1 ⇒ A = −1. Hₙ = α2ⁿ − 1; H₁ = 1 ⇒ 2α − 1 = 1 ⇒ α = 1. Hₙ = 2ⁿ − 1. (b) Taban: H₁ = 1 = 2¹ − 1 ✓. Adım: Hₖ = 2ᵏ − 1 ise Hₖ₊₁ = 2(2ᵏ − 1) + 1 = 2ᵏ⁺¹ − 1 ✓. ∎ Puanlama: (a) 6, (b) 4.
> 64 disk için 2⁶⁴ − 1 ≈ 1,8 · 10¹⁹ hamle gerekir.

? klasik
Bir merdiven her adımda 1 veya 2 basamak atılarak çıkılıyor. n basamaklı merdiveni çıkma yollarının sayısı cₙ için bağıntı kurunuz ve c₈'i bulunuz.
= Son adım 1 basamaksa önceki n − 1 basamak cₙ₋₁ yolla, 2 basamaksa önceki n − 2 basamak cₙ₋₂ yolla çıkılır. cₙ = cₙ₋₁ + cₙ₋₂, c₁ = 1, c₂ = 2 (1+1, 2). c₃ = 3, c₄ = 5, c₅ = 8, c₆ = 13, c₇ = 21, c₈ = 34. Puanlama: modelleme 5, başlangıç 2, c₈ 3.
> "Son adıma göre durum ayırma" yineleme kurmanın standart yöntemidir.

? klasik
aₙ = aₙ₋₁ + 6aₙ₋₂, a₀ = 1, a₁ = 8 bağıntısını çözünüz.
= r² − r − 6 = 0 ⇒ (r − 3)(r + 2) = 0 ⇒ r = 3, −2. aₙ = α3ⁿ + β(−2)ⁿ. α + β = 1; 3α − 2β = 8 ⇒ 3α − 2(1 − α) = 8 ⇒ 5α = 10, α = 2, β = −1. aₙ = 2 · 3ⁿ − (−2)ⁿ. Kontrol: a₂ = 8 + 6 = 14 = 18 − 4 ✓; a₃ = 14 + 48 = 62 = 54 + 8 ✓. Puanlama: kökler 3, sabitler 4, kontrol 3.
> (−2)ⁿ, n tekken negatif olduğundan a₃'te + 8 olarak görünür.

? klasik
Genel konumdaki n doğrunun (hiçbir ikisi paralel değil, hiçbir üçü tek noktada kesişmiyor) düzlemi ayırdığı bölge sayısı Rₙ için bağıntı kurunuz ve çözünüz. 10 doğru kaç bölge oluşturur?
= n. doğru önceki n − 1 doğruyu n − 1 farklı noktada keser ve n parçaya bölünür; her parça geçtiği bölgeyi ikiye ayırır ⇒ n yeni bölge. Rₙ = Rₙ₋₁ + n, R₀ = 1. Rₙ = 1 + (1 + 2 + … + n) = 1 + n(n + 1)/2. R₁₀ = 1 + 55 = 56. Puanlama: modelleme 5, çözüm 3, R₁₀ 2.
> Kontrol: R₁ = 2, R₂ = 4, R₃ = 7.

## zor

? coktan
aₙ = 3aₙ₋₁ + 2ⁿ, a₀ = 1 bağıntısının çözümü hangisidir?
- aₙ = 3ⁿ + 2ⁿ
* aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹
- aₙ = 2 · 3ⁿ − 2ⁿ
- aₙ = 3ⁿ − 2ⁿ⁺¹
- aₙ = 3ⁿ⁺¹ − 2ⁿ
> Özel çözüm −2 · 2ⁿ, α = 3.

? coktan
aₙ = aₙ₋₁ + 3 bağıntısının özel çözümü için hangi biçim denenmelidir?
- A
* An
- A3ⁿ
- An²
- A + 3
> Homojen kökü 1'dir; sabit A homojen çözümün içindedir, bu yüzden An denenir.

? coktan
Fibonacci dizisinin karakteristik denkleminin kökleri hangileridir?
- 1 ve −1
* (1 + √5)/2 ve (1 − √5)/2
- 2 ve −1
- √5 ve −√5
- 1 ve 1
> r² − r − 1 = 0.

? coktan
Bir mesaj iletim sisteminde 1 birimlik ve 2 birimlik iki tür sinyal (2 birimlik sinyal 2 farklı türde) kullanılıyor. n birimlik mesaj sayısı mₙ için bağıntı hangisidir?
- mₙ = mₙ₋₁ + mₙ₋₂
* mₙ = mₙ₋₁ + 2mₙ₋₂
- mₙ = 2mₙ₋₁ + mₙ₋₂
- mₙ = 3mₙ₋₁
- mₙ = mₙ₋₁ · mₙ₋₂
> Son sinyal 1 birimlik (1 tür) veya 2 birimlik (2 tür).

? coktan
T(n) = 2T(n/2) + n, T(1) = 1 (n, 2'nin kuvveti) bağıntısının çözümü hangisidir?
- T(n) = n²
- T(n) = 2n
* T(n) = n log₂ n + n
- T(n) = log₂ n
- T(n) = n + log₂ n
> n = 2ᵏ için T(2ᵏ)/2ᵏ = T(2ᵏ⁻¹)/2ᵏ⁻¹ + 1 ⇒ k + 1.

? dy
Karakteristik denklemin kökleri karmaşık sayı olsa bile sabit katsayılı doğrusal homojen bağıntının çözümü gerçek sayı dizisi olabilir.
= doğru
> Eşlenik köklerin katkıları toplandığında sanal kısımlar sadeleşir (ör. aₙ = −aₙ₋₂ ⇒ ±i kökleri, 1, 0, −1, 0, …).

? klasik
aₙ = 3aₙ₋₁ + 2ⁿ, a₀ = 1 bağıntısını çözünüz.
= Homojen: α3ⁿ. f(n) = 2ⁿ ve 2 karakteristik kök değil ⇒ aₙ⁽ᵖ⁾ = A2ⁿ. Yerine: A2ⁿ = 3A2ⁿ⁻¹ + 2ⁿ ⇒ (2ⁿ⁻¹ ile böl) 2A = 3A + 2 ⇒ A = −2. Genel: aₙ = α3ⁿ − 2ⁿ⁺¹. a₀ = 1 ⇒ α − 2 = 1 ⇒ α = 3. aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹. Kontrol: a₁ = 3 + 2 = 5 = 9 − 4 ✓; a₂ = 15 + 4 = 19 = 27 − 8 ✓. Puanlama: homojen 2, özel 4, sabit 2, kontrol 2.
> Özel çözümde sadeleştirmeyi 2ⁿ⁻¹ ile bölerek yapmak hesap hatasını azaltır.

? klasik
aₙ = 3aₙ₋₁ + 3ⁿ, a₀ = 2 bağıntısını çözünüz. Neden A · 3ⁿ biçimindeki özel çözümün işe yaramadığını gösteriniz.
= A3ⁿ = 3A3ⁿ⁻¹ + 3ⁿ ⇒ A3ⁿ = A3ⁿ + 3ⁿ ⇒ 0 = 3ⁿ, çelişki (3 karakteristik kök olduğundan A3ⁿ homojen çözümdür). An3ⁿ denenir: An3ⁿ = 3A(n − 1)3ⁿ⁻¹ + 3ⁿ ⇒ An = A(n − 1) + 1 ⇒ A = 1. Genel: aₙ = α3ⁿ + n3ⁿ = (α + n)3ⁿ. a₀ = 2 ⇒ α = 2. aₙ = (n + 2)3ⁿ. Kontrol: a₁ = 6 + 3 = 9 = 3 · 3 ✓; a₂ = 27 + 9 = 36 = 4 · 9 ✓. Puanlama: başarısızlık gösterimi 3, özel çözüm 4, sabit 1, kontrol 2.
> f(n)'deki taban karakteristik kökse n ile çarpılır (çift kökse n²).

? klasik
Fibonacci dizisi f₀ = 0, f₁ = 1, fₙ = fₙ₋₁ + fₙ₋₂ için kapalı formülü (Binet) karakteristik denklem yöntemiyle türetiniz.
= r² − r − 1 = 0 ⇒ r₁ = (1 + √5)/2, r₂ = (1 − √5)/2. fₙ = αr₁ⁿ + βr₂ⁿ. f₀ = 0 ⇒ α + β = 0 ⇒ β = −α. f₁ = 1 ⇒ α(r₁ − r₂) = 1; r₁ − r₂ = √5 ⇒ α = 1/√5, β = −1/√5. fₙ = (1/√5)[((1 + √5)/2)ⁿ − ((1 − √5)/2)ⁿ]. Kontrol n = 2: (r₁² − r₂²)/√5 = (r₁ − r₂)(r₁ + r₂)/√5 = √5 · 1/√5 = 1 ✓. Puanlama: kökler 3, genel çözüm 2, sabitler 3, kontrol 2.
> |r₂| < 1 olduğundan fₙ, r₁ⁿ/√5'in en yakın tam sayısıdır.

? klasik
1 birimlik bir sinyal türü (a) ve 2 birimlik iki sinyal türü (b, c) olan bir sistemde n birimlik mesaj sayısı mₙ olsun. Bağıntıyı kurunuz, m₁ ve m₂'yi belirleyiniz ve kapalı biçimi bulunuz.
= Son sinyal a ise kalan n − 1 birim: mₙ₋₁; b veya c ise kalan n − 2 birim: 2mₙ₋₂. mₙ = mₙ₋₁ + 2mₙ₋₂. m₁ = 1 (a), m₂ = 3 (aa, b, c). Karakteristik: r² − r − 2 = 0 ⇒ r = 2, −1. mₙ = α2ⁿ + β(−1)ⁿ. m₁: 2α − β = 1; m₂: 4α + β = 3 ⇒ 6α = 4, α = 2/3, β = 1/3. mₙ = (2ⁿ⁺¹ + (−1)ⁿ)/3. Kontrol: m₃ = 3 + 2 = 5 = (16 − 1)/3 ✓. Puanlama: modelleme 4, başlangıç 2, çözüm 3, kontrol 1.
> m₀ = 1 (boş mesaj) alınarak da aynı formül elde edilir: (2 + 1)/3 = 1.

? klasik
Birleştirmeli sıralamanın (merge sort) adım sayısı T(n) = 2T(n/2) + n, T(1) = 0 ile modelleniyor (n = 2ᵏ). Yerine koyma yöntemiyle T(n)'yi bulunuz ve karmaşıklığı belirtiniz.
= T(n) = 2T(n/2) + n = 4T(n/4) + 2n = 8T(n/8) + 3n = … = 2ᵏ T(n/2ᵏ) + kn. n = 2ᵏ ⇒ T(n) = n · T(1) + n log₂ n = n log₂ n. Kontrol: T(2) = 2 · 0 + 2 = 2 = 2 · 1 ✓; T(4) = 2 · 2 + 4 = 8 = 4 · 2 ✓. Karmaşıklık Θ(n log n). Puanlama: açılım 5, sonuç 3, karmaşıklık 2.
> Her seviyede toplam iş n, seviye sayısı log₂ n.

? klasik
aₙ = 2aₙ₋₁ + n, a₀ = 1 bağıntısını çözünüz.
= Homojen: α2ⁿ. f(n) = n (doğrusal), 1 kök değil ⇒ aₙ⁽ᵖ⁾ = An + B. Yerine: An + B = 2(A(n − 1) + B) + n = (2A + 1)n − 2A + 2B. Katsayılar: A = 2A + 1 ⇒ A = −1; B = −2A + 2B ⇒ B = 2A = −2. Özel: −n − 2. Genel: aₙ = α2ⁿ − n − 2. a₀ = 1 ⇒ α − 2 = 1 ⇒ α = 3. aₙ = 3 · 2ⁿ − n − 2. Kontrol: a₁ = 2 + 1 = 3 = 6 − 3 ✓; a₂ = 6 + 2 = 8 = 12 − 4 ✓. Puanlama: özel çözüm biçimi 2, katsayılar 4, sabit 2, kontrol 2.
> Polinom f(n) için aynı dereceden genel polinom denenir.

## orta

? klasik
aₙ = 6aₙ₋₁ − 9aₙ₋₂, a₀ = 1, a₁ = 6 bağıntısını çözünüz ve a₄'ü iki yoldan hesaplayınız.
= r² − 6r + 9 = 0 ⇒ (r − 3)² = 0 ⇒ r = 3 (çift kat). aₙ = (α + βn)3ⁿ. a₀ = 1 ⇒ α = 1. a₁ = 6 ⇒ 3(1 + β) = 6 ⇒ β = 1. aₙ = (n + 1)3ⁿ. Bağıntıdan: a₂ = 36 − 9 = 27, a₃ = 162 − 54 = 108, a₄ = 648 − 243 = 405. Formülden: a₄ = 5 · 81 = 405 ✓. Puanlama: kök 3, genel çözüm 2, sabitler 2, kontrol 3.
> Çakışık kökte genel çözüme n · rⁿ terimi eklenir.
