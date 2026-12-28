# 8. Hafta: Lineer Denklem Sistemleri III: İteratif Yöntemler

## kolay

? coktan
Jacobi ve Gauss-Seidel yöntemleri arasındaki temel fark nedir?
- Jacobi pivotlama yapar, Gauss-Seidel yapmaz
* Gauss-Seidel yeni hesaplanan değerleri aynı iterasyonda hemen kullanır, Jacobi yalnızca önceki iterasyonun değerlerini kullanır
- Jacobi yalnızca simetrik matrislerde çalışır
- Gauss-Seidel doğrudan bir yöntemdir
- Jacobi her zaman daha hızlı yakınsar
> Gauss-Seidel en güncel bilgiyi kullandığı için genellikle daha hızlıdır ve tek dizi yeterlidir.

? coktan
Jacobi ve Gauss-Seidel yöntemlerinin yakınsaması için yeterli koşul hangisidir?
- Matrisin simetrik olması
- det A > 0 olması
* Matrisin kesin köşegen baskın olması
- Sağ taraf vektörünün pozitif olması
- Matrisin üst üçgen olması
> Her satırda |aᵢᵢ| > Σⱼ≠ᵢ |aᵢⱼ| ise her iki yöntem de her başlangıçtan yakınsar.

? coktan
4x₁ − x₂ = 3, −x₁ + 4x₂ = 3 sistemi için (0, 0) başlangıcıyla Jacobi yönteminin ilk iterasyonu nedir?
- (0,75; 0,9375)
* (0,75; 0,75)
- (1; 1)
- (3; 3)
- (0,5; 0,5)
> x₁ = (3 + 0)/4 = 0,75; x₂ = (3 + 0)/4 = 0,75 (Jacobi yeni x₁'i kullanmaz). {{neden: İlk denklemde başlangıç x₂ değerini yerine koy ¦ İkinci denklemde eski başlangıç x₁ değerini yerine koy}}

? coktan
Aynı sistem (4x₁ − x₂ = 3, −x₁ + 4x₂ = 3) için Gauss-Seidel yönteminin (0, 0) başlangıcıyla ilk iterasyonu nedir?
- (0,75; 0,75)
* (0,75; 0,9375)
- (0,9375; 0,75)
- (1; 1)
- (0,75; 1)
> x₁ = 0,75; x₂ = (3 + 0,75)/4 = 0,9375 (yeni x₁ hemen kullanılır). {{neden: İlk denklemde başlangıç x₂ değerini yerine koy ¦ İkinci denklemde az önce bulunan x₁ değerini yerine koy}}

? coktan
SOR (aşırı gevşetme) yönteminde ω = 1 seçilirse yöntem hangisine dönüşür?
- Jacobi
* Gauss-Seidel
- Gauss eliminasyonu
- Newton-Raphson
- Alt gevşetme
> xᵢ = ω·x_GS + (1 − ω)·x_eski; ω = 1 ise x_GS elde edilir. {{neden: SOR yönteminin ağırlıklı güncelleme formülünü yaz ¦ Formülde ω yerine koyunca eski terim sıfırlanır}}

? dy
İteratif yöntemler büyük ve seyrek (çoğu elemanı sıfır) sistemler için doğrudan yöntemlere göre genellikle daha uygundur.
= doğru
> Yalnızca sıfırdan farklı elemanlarla çalışırlar ve doldurma (fill-in) olmaz.

? dy
Köşegen baskın olmayan bir sistemde Gauss-Seidel yöntemi kesinlikle ıraksar.
= yanlış
> Köşegen baskınlık yeterli koşuldur, gerekli değildir; bazı köşegen baskın olmayan sistemler de yakınsar.

? klasik
4x₁ − x₂ = 3, −x₁ + 4x₂ = 3 sistemini (0, 0) başlangıcıyla Jacobi yöntemiyle 3 iterasyon çözünüz (6 ondalık).
= x₁ = (3 + x₂)/4, x₂ = (3 + x₁)/4. k = 1: (0,75; 0,75). k = 2: ((3 + 0,75)/4; (3 + 0,75)/4) = (**0,9375; 0,9375**). k = 3: (**0,984375; 0,984375**). Gerçek çözüm (1, 1). Puanlama: iterasyon formülleri 1, her iterasyon 1,3. {{neden: Her denklemden kendi köşegen bilinmeyenini çek ¦ Başlangıç değerlerini iki formülde yerine koy ¦ Önceki iterasyon değerlerini eşzamanlı yerine koy ¦ İkinci iterasyon değerlerini tekrar formüllerde yerine koy}}
> Hata her iterasyonda 4 kat azalmaktadır (ρ(T_J) = 0,25).

? klasik
Aynı sistemi (4x₁ − x₂ = 3, −x₁ + 4x₂ = 3) Gauss-Seidel yöntemiyle (0, 0) başlangıcından 3 iterasyon çözünüz ve Jacobi ile karşılaştırınız.
= k = 1: x₁ = 0,75; x₂ = 3,75/4 = 0,9375. k = 2: x₁ = 3,9375/4 = **0,984375**; x₂ = 3,984375/4 = **0,996094**. k = 3: x₁ = **0,999023**; x₂ = **0,999756**. Jacobi'nin 3. iterasyonu (0,984375; 0,984375) iken Gauss-Seidel çok daha yakındır. Puanlama: iterasyonlar 4, karşılaştırma 1. {{neden: İlk denklemde başlangıç x₂ değerini yerine koy ¦ İkinci denklemde yeni x₁ değerini yerine koy ¦ İlk denklemde güncel x₂ değerini yerine koy ¦ İkinci denklemde yeni x₁ değerini yerine koy ¦ İlk denklemde güncel x₂ değerini yerine koy ¦ İkinci denklemde yeni x₁ değerini yerine koy}}
> Bu sistemde ρ(T_G) = 0,0625 = ρ(T_J)², yani GS iki kat hızlıdır.

? klasik
[[4, 1, 1], [1, 5, 2], [1, 2, 6]] matrisinin kesin köşegen baskın olup olmadığını satır satır kontrol ediniz.
= 1. satır: |4| > |1| + |1| = 2 ✓. 2. satır: |5| > |1| + |2| = 3 ✓. 3. satır: |6| > |1| + |2| = 3 ✓. Tüm satırlarda koşul sağlandığından matris **kesin köşegen baskındır**; Jacobi ve Gauss-Seidel her başlangıçtan yakınsar. Puanlama: her satır 1,5, sonuç 0,5. {{neden: İlk satırda köşegen mutlak değerini diğer elemanların toplamıyla karşılaştır ¦ İkinci satırda köşegen mutlak değerini diğer elemanların toplamıyla karşılaştır ¦ Üçüncü satırda köşegen mutlak değerini diğer elemanların toplamıyla karşılaştır}}
> Koşul satır bazında ve kesin eşitsizlikle (>) kontrol edilir.

? klasik
5x₁ − 2x₂ = 8, x₁ + 4x₂ = 9 sistemini (0, 0) başlangıcıyla Gauss-Seidel yöntemiyle 3 iterasyon çözünüz.
= x₁ = (8 + 2x₂)/5, x₂ = (9 − x₁)/4. k = 1: x₁ = 1,6; x₂ = 7,4/4 = **1,85**. k = 2: x₁ = (8 + 3,7)/5 = **2,34**; x₂ = 6,66/4 = **1,665**. k = 3: x₁ = (8 + 3,33)/5 = **2,266**; x₂ = 6,734/4 = **1,6835**. Gerçek çözüm (2,272727; 1,681818). Puanlama: formüller 1, her iterasyon 1,3. {{neden: Her denklemden kendi köşegen bilinmeyenini çek ¦ İlk formülde başlangıç x₂ değerini yerine koy ¦ İkinci formülde yeni x₁ değerini yerine koy ¦ İlk formülde güncel x₂ değerini yerine koy ¦ İkinci formülde yeni x₁ değerini yerine koy ¦ İlk formülde güncel x₂ değerini yerine koy ¦ İkinci formülde yeni x₁ değerini yerine koy}}
> Tahminler gerçek çözümün çevresinde salınarak yaklaşmaktadır.

? klasik
Jacobi ve Gauss-Seidel yöntemlerini bellek, hız ve paralelleştirme açısından karşılaştırınız.
= Bellek: Jacobi eski ve yeni değerler için iki dizi ister; Gauss-Seidel tek diziyle çalışır. Hız: Gauss-Seidel en güncel değerleri kullandığından genellikle daha hızlıdır (birçok problemde yaklaşık iki kat). Paralelleştirme: Jacobi'de her bileşen yalnızca eski değerlere bağlıdır, bütün bileşenler aynı anda hesaplanabilir; Gauss-Seidel sıralıdır, doğrudan paralelleştirilemez. Puanlama: her ölçüt 1,5, sonuç 0,5.
> Paralel bilgisayarlarda Jacobi ya da renkli (kırmızı-siyah) Gauss-Seidel tercih edilebilir.

? klasik
İteratif yöntemlerde kullanılan durdurma ölçütlerini yazınız.
= (1) Bileşenlerin yaklaşık bağıl hatalarının en büyüğü: max |(xᵢ⁽ᵏ⁺¹⁾ − xᵢ⁽ᵏ⁾)/xᵢ⁽ᵏ⁺¹⁾|·%100 < εₛ. (2) Ardışık farkın normu: ‖x⁽ᵏ⁺¹⁾ − x⁽ᵏ⁾‖ < ε. (3) Artık ölçütü: ‖b − Ax⁽ᵏ⁾‖/‖b‖ < ε. (4) En fazla iterasyon sayısı (yakınsamama durumuna karşı). Puanlama: her ölçüt 1,25.
> Bileşen sıfıra yakınsa bağıl yerine mutlak fark kullanılır.

? klasik
4x₁ − x₂ = 3, −x₁ + 4x₂ = 3 sistemini ω = 1,2 ile SOR yöntemiyle (0, 0) başlangıcından 2 iterasyon çözünüz.
= k = 1: x₁_GS = 0,75 ⇒ x₁ = 1,2·0,75 − 0,2·0 = **0,9**; x₂_GS = (3 + 0,9)/4 = 0,975 ⇒ x₂ = **1,17**. k = 2: x₁_GS = (3 + 1,17)/4 = 1,0425 ⇒ x₁ = 1,2·1,0425 − 0,2·0,9 = **1,071**; x₂_GS = (3 + 1,071)/4 = 1,01775 ⇒ x₂ = 1,2·1,01775 − 0,2·1,17 = **0,9873**. Puanlama: formül 1, her iterasyon 2. {{neden: Başlangıç değerleriyle Gauss-Seidel x₁ tahminini bul ¦ SOR ağırlıklandırmasıyla gevşetilmiş x₁ değerini bul ¦ Gevşetilmiş x₁ ile Gauss-Seidel x₂ tahminini bul ¦ SOR ağırlıklandırmasıyla gevşetilmiş x₂ değerini bul ¦ Güncel x₂ ile yeni Gauss-Seidel x₁ tahminini bul ¦ SOR formülüyle ikinci iterasyon x₁ değerini güncelle ¦ Yeni x₁ ile Gauss-Seidel x₂ tahminini bul ¦ SOR formülüyle ikinci iterasyon x₂ değerini güncelle}}
> Bu iyi koşullu küçük sistemde aşırı gevşetme tahminleri gerçek çözümün ötesine taşımaktadır; en iyi ω 1'e yakındır.

## orta

? coktan
3x₁ − 0,1x₂ − 0,2x₃ = 7,85; 0,1x₁ + 7x₂ − 0,3x₃ = −19,3; 0,3x₁ − 0,2x₂ + 10x₃ = 71,4 sistemi Gauss-Seidel ile sıfır başlangıçtan çözülüyor. İlk iterasyondaki x₂ kaçtır (6 ondalık)?
- −2,757143
* −2,794524
- −2,500000
- −2,616667
- −2,488524
> x₁ = 2,616667; x₂ = (−19,3 − 0,1·2,616667)/7 = −2,794524. Jacobi aynı adımda −2,757143 verirdi. {{neden: İlk denklemde başlangıç sıfırlarını koyarak x₁ değerini çek ¦ İkinci denklemde yeni x₁ değerini hemen yerine koy}}

? coktan
x₁ + 4x₂ = 5, 3x₁ + x₂ = 4 sistemi Gauss-Seidel ile çözülmek isteniyor. Yapılması gereken nedir?
- ω = 2 ile SOR uygulamak
- Başlangıç değerini büyütmek
* Denklemlerin sırasını değiştirip köşegen baskın hale getirmek
- Jacobi yöntemine geçmek
- Her iki denklemi 4 ile çarpmak
> Bu sırayla matris köşegen baskın değildir ve iterasyon ıraksar; sıra değişince |3| > 1 ve |4| > 1 olur.

? coktan
Bir iteratif yöntemde yineleme matrisinin spektral yarıçapı ρ = 0,5'tir. Hatayı 10⁻⁶ katına indirmek için yaklaşık kaç iterasyon gerekir?
- 6
- 12
* 20
- 50
- 1 000 000
> 0,5ⁿ ≤ 10⁻⁶ ⇒ n ≥ 6/log₁₀2 ≈ 19,9 ⇒ yaklaşık 20. {{neden: Hata azalma koşulunu spektral yarıçap kuvvetiyle kur ¦ İki tarafın onluk logaritmasını alıp n değerini çek ¦ İterasyon sayısı tam sayı olduğundan yukarı yuvarla}}

? coktan
SOR yönteminde gevşetme katsayısı ω hangi aralıkta seçilmelidir?
- ω < 0
- 0 < ω < 1 yalnızca
* 0 < ω < 2
- 1 < ω < 3
- ω > 2
> ω ≤ 0 ya da ω ≥ 2 için yöntem yakınsamaz; ω < 1 alt, ω > 1 aşırı gevşetmedir. {{neden: -}}

? coktan
10x₁ − x₂ + 2x₃ = 6, −x₁ + 11x₂ − x₃ = 25, 2x₁ − x₂ + 10x₃ = −11 sistemi Jacobi ile x⁽⁰⁾ = (0, 0, 0)'dan çözülüyor. İlk iterasyon hangisidir?
- (0,6; 2,327273; −0,987273)
* (0,6; 2,272727; −1,1)
- (1; 2; −1)
- (6; 25; −11)
- (0,6; 2,272727; −0,987273)
> x₁ = 6/10, x₂ = 25/11, x₃ = −11/10; Jacobi'de tüm bileşenler eski (sıfır) değerlerle hesaplanır.

? dy
Ardışık iki iterasyon arasındaki fark çok küçükse, yavaş yakınsayan bir iteratif yöntemde gerçek hata da her zaman aynı mertebededir.
= yanlış
> Gerçek hata ≈ ρ/(1 − ρ) × ardışık fark olabilir; ρ = 0,99 ise yaklaşık 99 katıdır.

? dy
İteratif yöntemlerde bir iterasyonda oluşan yuvarlama hatası sonraki iterasyonlarda düzeltilme eğilimindedir.
= doğru
> Her iterasyon orijinal denklemleri yeniden kullandığından hatalar birikmez; yöntem kendi kendini düzeltir.

? klasik
3x₁ − 0,1x₂ − 0,2x₃ = 7,85; 0,1x₁ + 7x₂ − 0,3x₃ = −19,3; 0,3x₁ − 0,2x₂ + 10x₃ = 71,4 sistemini sıfır başlangıçla Jacobi yöntemiyle 2 iterasyon çözünüz (6 ondalık).
= k = 1: x₁ = 7,85/3 = 2,616667; x₂ = −19,3/7 = −2,757143; x₃ = 71,4/10 = 7,14. k = 2: x₁ = (7,85 + 0,1·(−2,757143) + 0,2·7,14)/3 = **3,000762**; x₂ = (−19,3 − 0,1·2,616667 + 0,3·7,14)/7 = **−2,488524**; x₃ = (71,4 − 0,3·2,616667 + 0,2·(−2,757143))/10 = **7,006357**. Puanlama: k = 1 için 2, k = 2 için 3. {{neden: İlk denklemde başlangıç sıfırlarını koyarak x₁ değerini çek ¦ İkinci denklemde başlangıç sıfırlarını koyarak x₂ değerini çek ¦ Üçüncü denklemde başlangıç sıfırlarını koyarak x₃ değerini çek ¦ İlk denklemde önceki iterasyonun x₂ ve x₃ değerlerini koy ¦ İkinci denklemde önceki iterasyonun x₁ ve x₃ değerlerini koy ¦ Üçüncü denklemde önceki iterasyonun x₁ ve x₂ değerlerini koy}}
> Gerçek çözüm (3; −2,5; 7).

? klasik
10x₁ − x₂ + 2x₃ = 6, −x₁ + 11x₂ − x₃ = 25, 2x₁ − x₂ + 10x₃ = −11 sistemini Gauss-Seidel ile sıfır başlangıçtan 2 iterasyon çözünüz (6 ondalık).
= k = 1: x₁ = 0,6; x₂ = (25 + 0,6)/11 = 2,327273; x₃ = (−11 − 1,2 + 2,327273)/10 = −0,987273. k = 2: x₁ = (6 + 2,327273 + 1,974545)/10 = **1,030182**; x₂ = (25 + 1,030182 − 0,987273)/11 = **2,276628**; x₃ = (−11 − 2,060364 + 2,276628)/10 = **−1,078374**. Gerçek çözüm (1,043269; 2,269231; −1,081731). Puanlama: k = 1 için 2, k = 2 için 3. {{neden: Birinci denklemde sıfır başlangıç değerlerini koyup x₁'i çek ¦ Güncel x₁ ve eski x₃ ile ikinci denklemden x₂'yi çek ¦ Güncel x₁ ve x₂ değerleriyle üçüncü denklemden x₃'ü çek ¦ Önceki adımdaki x₂ ve x₃ ile x₁'i güncelle ¦ Yeni x₁ ve önceki x₃ ile x₂'yi güncelle ¦ Yeni x₁ ve x₂ değerleriyle x₃'ü güncelle}}
> 4. iterasyonda Gauss-Seidel 4 basamak doğru olur.

? klasik
8x₁ + x₂ − x₃ = 8, x₁ − 7x₂ + 2x₃ = −4, 2x₁ + x₂ + 9x₃ = 12 sistemini sıfır başlangıçla Gauss-Seidel yöntemiyle 2 iterasyon çözünüz ve köşegen baskınlığı kontrol ediniz.
= Köşegen baskınlık: 8 > 2, 7 > 3, 9 > 3 ✓. x₁ = (8 − x₂ + x₃)/8; x₂ = (4 + x₁ + 2x₃)/7; x₃ = (12 − 2x₁ − x₂)/9. k = 1: x₁ = 1; x₂ = 5/7 = 0,714286; x₃ = (12 − 2 − 0,714286)/9 = 1,031746. k = 2: x₁ = (8 − 0,714286 + 1,031746)/8 = **1,039683**; x₂ = (4 + 1,039683 + 2,063492)/7 = **1,014739**; x₃ = (12 − 2,079365 − 1,014739)/9 = **0,989544**. Gerçek çözüm (1, 1, 1). Puanlama: kontrol 1, formüller 1, iterasyonlar 3. {{neden: Her satırda köşegen mutlak değerini diğer katsayıların mutlak toplamıyla karşılaştır ¦ Birinci denklemden x₁'i yalnız bırak ¦ İkinci denklemden x₂'yi yalnız bırak ¦ Üçüncü denklemden x₃'ü yalnız bırak ¦ Sıfır başlangıç değerlerini x₁ formülüne yerleştir ¦ Yeni x₁ ve sıfır x₃ ile x₂'yi bul ¦ Güncel x₁ ve x₂ değerlerini x₃ formülüne yaz ¦ İlk iterasyondaki x₂ ve x₃ ile x₁'i güncelle ¦ Güncel x₁ ve önceki x₃ ile x₂'yi güncelle ¦ Güncel x₁ ve x₂ değerleriyle x₃'ü güncelle}}
> İkinci denklemde a₂₂ = −7 negatiftir; koşul mutlak değerle kontrol edilir.

? klasik
x₁ + 4x₂ = 5, 3x₁ + x₂ = 4 sistemini bu sırayla Gauss-Seidel ile (0, 0)'dan iki iterasyon çözünüz; ardından denklemlerin sırasını değiştirip tekrar iki iterasyon yapınız. Sonuçları yorumlayınız.
= Bu sırayla: x₁ = 5 − 4x₂, x₂ = 4 − 3x₁. k = 1: (5; −11). k = 2: (49; −143) ⇒ **ıraksıyor**. Sıra değişince: x₁ = (4 − x₂)/3, x₂ = (5 − x₁)/4. k = 1: (1,333333; 0,916667). k = 2: (1,027778; 0,993056) ⇒ **(1, 1)'e yakınsıyor**. İlk sırada matris köşegen baskın değildir (|1| < 4); yeniden sıralanınca |3| > 1, |4| > 1 sağlanır. Puanlama: iki hesap 2+2, yorum 1. {{neden: Verilen sırayla denklemlerden x₁ ve x₂'yi yalnız bırak ¦ Sıfır başlangıçla ilk Gauss-Seidel iterasyonunu uygula ¦ Önceki değerlerle ikinci Gauss-Seidel iterasyonunu uygula ¦ Değerler hızla büyüdüğü için çözümün ıraksadığını belirle ¦ Denklemleri yer değiştirip köşegen terimlere göre çöz ¦ Yeni formüllerle sıfırdan ilk iterasyonu uygula ¦ Önceki değerlerle ikinci iterasyonu uygula ¦ Değerlerin gerçek çözüme yaklaştığını gözlemle ¦  ¦ }}
> Aynı sistem yalnızca denklem sırası değiştirilerek yakınsar hale getirilmiştir.

? klasik
5x₁ − 2x₂ = 8, x₁ + 4x₂ = 9 sistemini ω = 0,8 ile alt gevşetmeli Gauss-Seidel (SOR) yöntemiyle (0, 0)'dan iki iterasyon çözünüz.
= k = 1: x₁_GS = 8/5 = 1,6 ⇒ x₁ = 0,8·1,6 + 0,2·0 = **1,28**; x₂_GS = (9 − 1,28)/4 = 1,93 ⇒ x₂ = 0,8·1,93 = **1,544**. k = 2: x₁_GS = (8 + 3,088)/5 = 2,2176 ⇒ x₁ = 0,8·2,2176 + 0,2·1,28 = **2,03008**; x₂_GS = (9 − 2,03008)/4 = 1,74248 ⇒ x₂ = 0,8·1,74248 + 0,2·1,544 = **1,702784**. Puanlama: formül 1, her iterasyon 2. {{neden: Sıfır başlangıçla birinci denklemden Gauss-Seidel tahminini al ¦ SOR ağırlıklandırmasıyla yeni ve eski x₁ değerlerini birleştir ¦ Güncel x₁ ile ikinci denklemden x₂_GS tahminini al ¦ SOR formülüyle x₂'yi gevşetme katsayısıyla güncelle ¦ Önceki x₂ ile yeni x₁_GS tahminini al ¦ x₁_GS ve eski x₁ değerlerini ω ile ağırlıklandır ¦ Güncel x₁ ile yeni x₂_GS tahminini al ¦ x₂_GS ve eski x₂ değerlerini ω ile ağırlıklandır}}
> Alt gevşetme salınımı azaltır ama burada yakınsamayı yavaşlatmıştır.

? klasik
4x₁ − x₂ = 2, −x₁ + 4x₂ − x₃ = 4, −x₂ + 4x₃ = 10 sistemini sıfır başlangıçla Gauss-Seidel yöntemiyle 3 iterasyon çözünüz.
= x₁ = (2 + x₂)/4; x₂ = (4 + x₁ + x₃)/4; x₃ = (10 + x₂)/4. k = 1: x₁ = 0,5; x₂ = 4,5/4 = 1,125; x₃ = 11,125/4 = 2,78125. k = 2: x₁ = 0,78125; x₂ = (4 + 0,78125 + 2,78125)/4 = 1,890625; x₃ = 2,972656. k = 3: x₁ = **0,972656**; x₂ = **1,986328**; x₃ = **2,996582**. Gerçek çözüm (1, 2, 3). Puanlama: formüller 1, her iterasyon 1,3. {{neden: Birinci denklemden x₁'i yalnız bırak ¦ İkinci denklemden x₂'yi yalnız bırak ¦ Üçüncü denklemden x₃'ü yalnız bırak ¦ Sıfır başlangıçla ilk x₁ değerini yaz ¦ Güncel x₁ ve sıfır x₃ ile x₂'yi güncelle ¦ Güncel x₂ ile x₃'ü güncelle ¦ İlk iterasyondaki x₂ ile x₁'i güncelle ¦ Yeni x₁ ve önceki x₃ ile x₂'yi güncelle ¦ Yeni x₂ ile x₃'ü güncelle ¦ İkinci iterasyondaki x₂ ile x₁'i güncelle ¦ Yeni x₁ ve önceki x₃ ile x₂'yi güncelle ¦ Yeni x₂ ile x₃'ü güncelle}}
> Jacobi'nin 3. iterasyonu (0,9375; 1,875; 2,9375)'tir.

? klasik
Jacobi yönteminin matris biçimini (x⁽ᵏ⁺¹⁾ = T_J x⁽ᵏ⁾ + c) A = D + L + U ayrıştırmasından türetiniz ve gerekli-yeterli yakınsama koşulunu yazınız.
= Ax = b ⇒ (D + L + U)x = b ⇒ Dx = b − (L + U)x. Sağ taraf eski iterasyonla hesaplanırsa Dx⁽ᵏ⁺¹⁾ = b − (L + U)x⁽ᵏ⁾ ⇒ x⁽ᵏ⁺¹⁾ = **−D⁻¹(L + U)x⁽ᵏ⁾ + D⁻¹b**. T_J = −D⁻¹(L + U), c = D⁻¹b. Hata e⁽ᵏ⁺¹⁾ = T_J e⁽ᵏ⁾ olduğundan gerekli ve yeterli koşul **ρ(T_J) < 1** (spektral yarıçap). Puanlama: türetme 3, koşul 2. {{neden: Lineer sistemi matris biçiminde yaz ¦ A matrisini köşegen, alt ve üst üçgen parçalara ayır ¦ Köşegen dışı terimleri sağ tarafa aktar ¦  ¦ İki tarafı soldan D⁻¹ ile çarp ¦ Yineleme matrisi T_J ve sabit vektör c'yi tanımla}}
> Gauss-Seidel için benzer biçimde T_G = −(D + L)⁻¹U bulunur.

## zor

? coktan
Matrisi [[1, 2, −2], [1, 1, 1], [2, 2, 1]] olan bir sistem için ρ(T_J) ≈ 0 ve ρ(T_G) = 2'dir. Hangisi doğrudur?
- Her iki yöntem de yakınsar
- Her iki yöntem de ıraksar
* Jacobi yakınsar, Gauss-Seidel ıraksar
- Gauss-Seidel yakınsar, Jacobi ıraksar
- Hiçbir şey söylenemez
> Yakınsama ρ(T) < 1 ile belirlenir; Gauss-Seidel'in her zaman Jacobi'den iyi olduğu genel bir kural değildir.

? coktan
Tutarlı sıralı bir matriste ρ(T_J) = 0,8'dir. Gauss-Seidel yönteminin spektral yarıçapı nedir?
- 0,8
- 0,4
* 0,64
- 0,894
- 1,6
> Bu tür matrislerde ρ(T_G) = ρ(T_J)² = 0,64.

? coktan
Tutarlı sıralı bir matriste ρ(T_J) = 0,8 ise en iyi SOR katsayısı ω_opt = 2/(1 + √(1 − ρ²)) kaçtır?
- 1,0
- 1,6
* 1,25
- 0,8
- 1,8
> √(1 − 0,64) = 0,6 ⇒ ω_opt = 2/1,6 = 1,25. {{neden: Verilen ρ değerinin karesini alıp köklü ifadeyi sadeleştir ¦ Bulunan değeri ω_opt formülünde yerine koy}}

? coktan
ρ(T) = 0,99 olan bir iteratif yöntemde ardışık iki iterasyonun farkı 10⁻⁶ ise gerçek hata yaklaşık en fazla ne kadar olabilir?
- 10⁻⁶
- 10⁻⁸
* 10⁻⁴
- 10⁻²
- 0,99×10⁻⁶
> Hata ≈ ρ/(1 − ρ)·fark = 0,99/0,01·10⁻⁶ ≈ 10⁻⁴.

? coktan
2x₁ − x₂ + x₃ = −1, 2x₁ + 2x₂ + 2x₃ = 4, −x₁ − x₂ + 2x₃ = −5 sistemi için ρ(T_J) ≈ 1,118 ve ρ(T_G) = 0,5'tir. Hangisi doğrudur?
- Matris köşegen baskın olduğu için her iki yöntem yakınsar
* Gauss-Seidel yakınsar, Jacobi ıraksar; matris köşegen baskın değildir
- Jacobi yakınsar, Gauss-Seidel ıraksar
- Her iki yöntem de ıraksar
- Her iki yöntem de tek adımda kesin sonucu verir
> 2. satırda |2| < |2| + |2| olduğu için köşegen baskın değildir; buna rağmen ρ(T_G) < 1 olduğundan Gauss-Seidel yakınsar.

? dy
Kesin köşegen baskınlık, Jacobi ve Gauss-Seidel yöntemlerinin yakınsaması için hem gerekli hem yeterli koşuldur.
= yanlış
> Yalnızca yeterlidir; gerekli ve yeterli koşul yineleme matrisinin spektral yarıçapının 1'den küçük olmasıdır.

? dy
Simetrik pozitif tanımlı katsayı matrisine sahip sistemlerde Gauss-Seidel yöntemi her başlangıç değerinden yakınsar.
= doğru
> Bu, köşegen baskınlıktan bağımsız bilinen bir yakınsama teoremidir.

? klasik
x₁ + 2x₂ − 2x₃ = 7, x₁ + x₂ + x₃ = 2, 2x₁ + 2x₂ + x₃ = 5 sistemini sıfır başlangıçla Jacobi yöntemiyle 3 iterasyon ve Gauss-Seidel ile 2 iterasyon çözünüz. Sonucu yorumlayınız.
= Jacobi: x₁ = 7 − 2x₂ + 2x₃; x₂ = 2 − x₁ − x₃; x₃ = 5 − 2x₁ − 2x₂. k = 1: (7, 2, 5); k = 2: (7 − 4 + 10; 2 − 7 − 5; 5 − 14 − 4) = (13, −10, −13); k = 3: (7 + 20 − 26; 2 − 13 + 13; 5 − 26 + 20) = **(1, 2, −1)** — kesin çözüm (sonraki iterasyon değişmez). Gauss-Seidel: k = 1: x₁ = 7; x₂ = 2 − 7 − 0 = −5; x₃ = 5 − 14 + 10 = 1 ⇒ (7, −5, 1); k = 2: (7 + 10 + 2 = 19; 2 − 19 − 1 = −18; 5 − 38 + 36 = 3) ⇒ **ıraksıyor**. Matris köşegen baskın değildir; ρ(T_J) = 0 (T_J nilpotent) olduğundan Jacobi sonlu adımda biter, ρ(T_G) = 2 olduğundan GS ıraksar. Puanlama: Jacobi 2, GS 2, yorum 1. {{neden: Birinci denklemden x₁'i yalnız bırak ¦ İkinci denklemden x₂'yi yalnız bırak ¦ Üçüncü denklemden x₃'ü yalnız bırak ¦ Sıfır başlangıç değerlerini Jacobi formüllerine yerleştir ¦ Önceki adımdaki tüm değerleri eşzamanlı yerine koy ¦ İkinci adım değerlerini yerleştirip kesin çözüme ulaş ¦ Sıfır başlangıçla ilk x₁ değerini al ¦ Yeni x₁ ve eski x₃ ile x₂'yi güncelle ¦ Yeni x₁ ve x₂ ile x₃'ü güncelle ¦ Güncel değerleri sırayla kullanarak ikinci iterasyonu uygula ¦ Bileşenler büyüdüğü için yöntemin ıraksadığını belirle}}
> "Gauss-Seidel her zaman daha iyidir" yargısı genel olarak doğru değildir.

? klasik
2x₁ − x₂ + x₃ = −1, 2x₁ + 2x₂ + 2x₃ = 4, −x₁ − x₂ + 2x₃ = −5 sistemini sıfır başlangıçla Jacobi ve Gauss-Seidel yöntemleriyle 3'er iterasyon çözünüz ve davranışlarını karşılaştırınız (gerçek çözüm (1, 2, −1)).
= Jacobi: x₁ = (−1 + x₂ − x₃)/2; x₂ = 2 − x₁ − x₃; x₃ = (−5 + x₁ + x₂)/2. k = 1: (−0,5; 2; −2,5); k = 2: (1,75; 5; −1,75); k = 3: (2,875; 2; 0,875) ⇒ düzensiz büyüyen salınım, **ıraksama** (ρ(T_J) ≈ 1,118). Gauss-Seidel: k = 1: x₁ = −0,5; x₂ = 2,5; x₃ = −1,5. k = 2: (1,5; 2; −0,75). k = 3: (0,875; 1,875; −1,125) ⇒ **yakınsıyor** (ρ(T_G) = 0,5). Puanlama: Jacobi 2, GS 2, karşılaştırma 1. {{neden: Birinci denklemden x₁'i yalnız bırak ¦ İkinci denklemden x₂'yi yalnız bırak ¦ Üçüncü denklemden x₃'ü yalnız bırak ¦ Sıfır başlangıç değerlerini Jacobi formüllerine yerleştir ¦ Birinci iterasyon değerlerini eşzamanlı yerine koy ¦ İkinci iterasyon değerlerini eşzamanlı yerine koy ¦  ¦ Sıfır başlangıçla ilk x₁ değerini al ¦ Yeni x₁ ve sıfır x₃ ile x₂'yi güncelle ¦ Yeni x₁ ve x₂ ile x₃'ü güncelle ¦ Güncel değerleri sırayla kullanarak ikinci iterasyonu uygula ¦ Güncel değerleri sırayla kullanarak üçüncü iterasyonu uygula ¦ }}
> Hangi yöntemin yakınsayacağı matrise bağlıdır; Gauss-Seidel yakınsarken Jacobi ıraksayabilir.

? klasik
4x₁ − x₂ = 2, −x₁ + 4x₂ − x₃ = 4, −x₂ + 4x₃ = 10 sistemini ω = 1,1 ile SOR yöntemiyle sıfır başlangıçtan 2 iterasyon çözünüz (6 ondalık).
= k = 1: x₁_GS = 0,5 ⇒ x₁ = **0,55**; x₂_GS = (4 + 0,55)/4 = 1,1375 ⇒ x₂ = **1,25125**; x₃_GS = (10 + 1,25125)/4 = 2,812813 ⇒ x₃ = **3,094094**. k = 2: x₁_GS = (2 + 1,25125)/4 = 0,812813 ⇒ x₁ = 1,1·0,812813 − 0,1·0,55 = **0,839094**; x₂_GS = (4 + 0,839094 + 3,094094)/4 = 1,983297 ⇒ x₂ = 2,181627 − 0,125125 = **2,056502**; x₃_GS = (10 + 2,056502)/4 = 3,014126 ⇒ x₃ = 3,315538 − 0,309409 = **3,006129**. Puanlama: k = 1 için 2, k = 2 için 3. {{neden: Sıfır başlangıçla birinci denklemden Gauss-Seidel tahminini al ¦ x₁_GS değerini ω ile çarpıp x₁'i güncelle ¦ Güncel x₁ ve sıfır x₃ ile x₂_GS tahminini al ¦ x₂_GS değerini ω ile çarpıp x₂'yi güncelle ¦ Güncel x₂ ile x₃_GS tahminini al ¦ x₃_GS değerini ω ile çarpıp x₃'ü güncelle ¦ Önceki x₂ ile yeni x₁_GS tahminini al ¦ SOR formülüyle yeni ve eski x₁ değerlerini birleştir ¦ Güncel x₁ ve önceki x₃ ile x₂_GS tahminini al ¦ SOR formülüyle yeni ve eski x₂ değerlerini birleştir ¦ Güncel x₂ ile yeni x₃_GS tahminini al ¦ SOR formülüyle yeni ve eski x₃ değerlerini birleştir}}
> xᵢ = ω·xᵢ_GS + (1 − ω)·xᵢ_eski; burada 1 − ω = −0,1. {{neden: SOR yönteminin genel güncelleme formülünü yaz ¦ Verilen ω değerini eski terimin katsayısına yerleştir}}

? klasik
Bir iteratif yöntemde ρ(T) = 0,9 ve ρ(T) = 0,3 olan iki durum için hatayı 10⁻⁸ katına indirmek için gereken iterasyon sayılarını tahmin ediniz. SOR'un pratik önemini bu sonuçla açıklayınız.
= ρⁿ ≤ 10⁻⁸ ⇒ n ≥ 8/(−log₁₀ρ). ρ = 0,9: −log₁₀0,9 = 0,04576 ⇒ n ≈ **175**. ρ = 0,3: −log₁₀0,3 = 0,5229 ⇒ n ≈ **16**. Büyük ısı iletimi/Laplace problemlerinde Gauss-Seidel'in ρ'su 1'e çok yakındır (yüzlerce-binlerce iterasyon); iyi seçilmiş ω ile SOR ρ'yu belirgin biçimde küçültür ve iterasyon sayısını onlarca kat azaltabilir. Puanlama: iki hesap 2+2, yorum 1. {{neden: İstenen hata azalma koşulunu spektral yarıçapla yaz ¦ İki tarafın on tabanında logaritmasını alıp n'yi çek ¦ İlk durum için eksi logaritma değerini al ¦ İterasyon sayısı sınırından gereken en küçük n'yi bul ¦ İkinci durum için eksi logaritma değerini al ¦ İterasyon sayısı sınırından gereken en küçük n'yi bul}}
> Her iterasyonun maliyeti aynı olduğundan toplam süre doğrudan iterasyon sayısıyla orantılıdır.

? klasik
A = [[4, −1, 0], [−1, 4, −1], [0, −1, 4]] için Jacobi yineleme matrisi T_J = −D⁻¹(L + U)'yu yazınız; özdeğerlerinin 0 ve ±√2/4 olduğu bilindiğine göre ρ(T_J), ρ(T_G) ve ω_opt'u hesaplayınız.
= D = 4I ⇒ T_J = (1/4)[[0, 1, 0], [1, 0, 1], [0, 1, 0]]. ρ(T_J) = √2/4 ≈ **0,3536**. Tutarlı sıralı matriste ρ(T_G) = ρ(T_J)² = **0,125**. ω_opt = 2/(1 + √(1 − 0,125)) = 2/(1 + 0,935414) ≈ **1,0334**. Yorum: matris güçlü köşegen baskın olduğundan iterasyonlar zaten hızlıdır; gevşetmenin kazancı küçüktür. Puanlama: T_J 2, ρ değerleri 2, ω_opt 1. {{neden: A matrisinin köşegen kısmını birim matrisle ifade et ¦ Köşegen dışı terimleri eksi D tersiyle çarp ¦ Verilen özdeğerlerin en büyük mutlak değerini seç ¦  ¦ ρ(T_J) karesini en iyi gevşetme formülüne yerleştir}}
> ω_opt formülü yalnızca tutarlı sıralı (ör. üç köşegenli) matrisler için geçerlidir.

? klasik
Bir zaman adımlı ısı benzetiminde her adımda 10⁵ bilinmeyenli, her satırında en çok 5 sıfırdan farklı eleman bulunan bir sistem çözülmektedir. Önceki adımın çözümü iyi bir başlangıç tahminidir. Doğrudan ve iteratif yaklaşımı maliyet ve bellek açısından karşılaştırınız.
= Doğrudan (yoğun Gauss): ≈ 2n³/3 ≈ 6,7×10¹⁴ işlem ve n² = 10¹⁰ sayı bellek; seyrek LU dahi doldurma nedeniyle büyük bellek ister. İteratif (Gauss-Seidel/SOR): bir iterasyon ≈ 2·5n = 10⁶ işlem, bellek ≈ 5n = 5×10⁵ sayı. Önceki adım iyi başlangıç olduğundan birkaç on iterasyon yeterli olabilir: örneğin 50 iterasyon ≈ 5×10⁷ işlem. İteratif yaklaşım milyonlarca kat daha ucuzdur. Matris köşegen baskın (ısı denklemi ayrıklaştırması) olduğundan yakınsama da güvencededir. Puanlama: doğrudan maliyet 2, iteratif maliyet 2, sonuç 1.
> Bu tür problemler iteratif yöntemlerin asıl kullanım alanıdır.

? klasik
10x₁ − x₂ + 2x₃ = 6, −x₁ + 11x₂ − x₃ = 25, 2x₁ − x₂ + 10x₃ = −11 sistemi için x⁽⁰⁾ = (1, 2, −1) başlangıcıyla Jacobi yönteminin iki iterasyonunu yapınız ve sıfır başlangıçla karşılaştırınız (gerçek çözüm (1,043269; 2,269231; −1,081731)).
= k = 1: x₁ = (6 + 2 + 2)/10 = **1**; x₂ = (25 + 1 − 1)/11 = **2,272727**; x₃ = (−11 − 2 + 2)/10 = **−1,1**. k = 2: x₁ = (6 + 2,272727 + 2,2)/10 = **1,047273**; x₂ = (25 + 1 − 1,1)/11 = **2,263636**; x₃ = (−11 − 2 + 2,272727)/10 = **−1,072727**. Sıfır başlangıçla 2. iterasyon (1,047273; 2,227273; −0,992727) idi; iyi başlangıç x₂ ve x₃'te belirgin biçimde daha küçük hata vermiştir (max hata 0,0090'a karşı 0,089). Puanlama: iterasyonlar 3, karşılaştırma 2. {{neden: Başlangıç vektöründeki x₂ ve x₃ ile x₁'i güncelle ¦ Başlangıç vektöründeki x₁ ve x₃ ile x₂'yi güncelle ¦ Başlangıç vektöründeki x₁ ve x₂ ile x₃'ü güncelle ¦ İlk iterasyondaki x₂ ve x₃ ile x₁'i güncelle ¦ İlk iterasyondaki x₁ ve x₃ ile x₂'yi güncelle ¦ İlk iterasyondaki x₁ ve x₂ ile x₃'ü güncelle}}
> Başlangıç tahmini iyileştikçe gereken iterasyon sayısı azalır.
