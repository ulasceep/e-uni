# 1. Hafta: Sayı Sistemleri ve Kodlar

## kolay

? coktan
(10110110)₂ sayısının onlu karşılığı nedir?
- 172
* 182
- 186
- 214
- 150
> 128 + 32 + 16 + 4 + 2 = 182.

? coktan
156 sayısının ikili karşılığı hangisidir?
- 10011010
* 10011100
- 11001100
- 10101100
- 10011110
> 128 + 16 + 8 + 4 = 156.

? coktan
(1101011101)₂ sayısının onaltılı karşılığı nedir?
- D75
* 35D
- 35B
- 1AE
- 2D5
> 4'lü gruplar: 11 0101 1101.

? coktan
8 bitlik 2'ye tümleyen gösteriminde gösterilebilecek sayı aralığı hangisidir?
- 0 … 255
- −127 … +127
* −128 … +127
- −255 … +255
- −128 … +128
> −2⁷ … 2⁷ − 1.

? coktan
13 sayısının (1101) 4 bitlik Gray kodu karşılığı nedir?
- 1101
* 1011
- 1110
- 0111
- 1001
> g₃ = 1, g₂ = 1⊕1 = 0, g₁ = 1⊕0 = 1, g₀ = 0⊕1 = 1.

? coktan
479 sayısının BCD (8421) gösterimi hangisidir?
* 0100 0111 1001
- 111011111
- 0100 0111 1010
- 0111 1010 1100
- 0100 0110 1001
> Her onlu basamak ayrı ayrı 4 bitle yazılır.

? dy
Gray kodunda ardışık iki sayının gösterimi yalnızca bir bitte farklıdır.
= doğru
> Gray kodunun tanımlayıcı özelliği budur.

? klasik
Aşağıdaki sayıları onlu sisteme çeviriniz: (a) (10110110)₂ (b) (3A7)₁₆ (c) (725)₈ (d) (1011,011)₂.
= (a) 128 + 32 + 16 + 4 + 2 = 182. (b) 3 · 256 + 10 · 16 + 7 = 768 + 160 + 7 = 935. (c) 7 · 64 + 2 · 8 + 5 = 448 + 16 + 5 = 469. (d) 8 + 2 + 1 + 0,25 + 0,125 = 11,375. Puanlama: her şık 2,5.
> Kesirli kısımda basamak değerleri 2⁻¹ = 0,5, 2⁻² = 0,25, 2⁻³ = 0,125'tir.

? klasik
156 ve 1000 sayılarını ikili, sekizli ve onaltılı sistemlere çeviriniz.
= 156: ardışık bölme ile (10011100)₂; 3'lü gruplar 10 011 100 = (234)₈; 4'lü gruplar 1001 1100 = (9C)₁₆. 1000: (1111101000)₂; 1 111 101 000 = (1750)₈; 11 1110 1000 = (3E8)₁₆. Puanlama: her sayı 5 (ikili 2, sekizli 1,5, onaltılı 1,5).
> Önce ikiliye çevirip sonra gruplamak en hızlı yoldur.

? klasik
0,625 ve 0,6875 kesirli sayılarını ikili sisteme çeviriniz. 0,3'ün ikili gösteriminin neden sonlu olmadığını açıklayınız.
= 0,625: × 2 = 1,25 (1), 0,5 (0), 1,0 (1) ⇒ (0,101)₂. 0,6875: 1,375 (1), 0,75 (0), 1,5 (1), 1,0 (1) ⇒ (0,1011)₂. 0,3 = 3/10; paydada 5 çarpanı vardır, oysa sonlu ikili kesirlerin paydası yalnızca 2'nin kuvveti olabilir; çarpma işlemi döngüye girer: 0,0100110011… Puanlama: 0,625 3, 0,6875 3, açıklama 4.
> Bu yüzden bilgisayarda 0,1 + 0,2 tam 0,3 çıkmaz.

? klasik
+45 ve −45 sayılarını 8 bitlik işaret-büyüklük, 1'e tümleyen ve 2'ye tümleyen gösterimlerinde yazınız.
= +45 = 00101101 (üç gösterimde aynı). −45: işaret-büyüklük 10101101; 1'e tümleyen 11010010 (tüm bitler ters); 2'ye tümleyen 11010011 (1'e tümleyen + 1). Puanlama: +45 1, her negatif gösterim 3.
> Pozitif sayılar üç gösterimde de aynıdır; fark yalnızca negatiflerdedir.

? klasik
(1101011101)₂ sayısını onaltılıya, (101110)₂ sayısını sekizliye ve (9C)₁₆ sayısını ikili ve sekizliye çeviriniz.
= 11 0101 1101 ⇒ (35D)₁₆. 101 110 ⇒ (56)₈. (9C)₁₆ = 1001 1100 = (10011100)₂; 3'lü gruplar 010 011 100 ⇒ (234)₈. Puanlama: her dönüşüm yaklaşık 3,3.
> Gruplama sağdan (virgülden) başlar; soldaki eksik bitler 0 ile tamamlanır.

? klasik
'A', 'a' ve '0' karakterlerinin ASCII kodlarını onlu ve 7 bit ikili olarak yazınız. 'A' için çift ve tek eşlik bitlerini belirtiniz.
= 'A' = 65 = 1000001; 'a' = 97 = 1100001; '0' = 48 = 0110000. 'A'da iki tane 1 var: çift eşlik biti 0 (toplam çift kalır), tek eşlik biti 1. Puanlama: kodlar 6, eşlik 4.
> Büyük ve küçük harf arasındaki fark 32'dir (bit 5).

## orta

? coktan
8 bitlik 2'ye tümleyen gösterimindeki 11010110 sayısının değeri nedir?
- 214
- −86
* −42
- −41
- −43
> Tümleyen 00101010 = 42.

? coktan
8 bitlik 2'ye tümleyende 100 + 50 işlemi için doğru ifade hangisidir?
- Sonuç 150'dir
* Taşma olur, sonuç bitleri negatif bir sayı gösterir
- Elde çıkar ama taşma yoktur
- Sonuç 50'dir
- İşlem tanımsızdır
> 150 > 127; 10010110 = −106.

? coktan
4 bitlik 1011 (−5) sayısının 8 bite işaret genişletmesi hangisidir?
- 00001011
* 11111011
- 10001011
- 10110000
- 11110101
> MSB (1) sola kopyalanır.

? coktan
Gray kodundaki 1011 sayısının ikili karşılığı nedir?
- 1110
* 1101
- 1011
- 1001
- 0110
> b₃ = 1, b₂ = 1⊕0 = 1, b₁ = 1⊕1 = 0, b₀ = 0⊕1 = 1.

? coktan
BCD toplamında 8 + 7 = 15 işleminde ikili toplam 1111 çıkar. Doğru BCD sonucu için ne yapılır?
- Hiçbir şey
* 0110 eklenir ve sonuç 0001 0101 olur
- 0011 eklenir
- 1010 çıkarılır
- Sonuç 1111 olarak bırakılır
> Sonuç 9'dan büyükse 6 eklenir.

? dy
2'ye tümleyen gösteriminde iki farklı sıfır (+0 ve −0) vardır.
= yanlış
> 2'ye tümleyende tek sıfır (00000000) vardır; işaret-büyüklük ve 1'e tümleyende iki sıfır vardır.

? klasik
8 bitlik 2'ye tümleyen gösterimiyle 70 + (−20) işlemini yapınız. MSB'den çıkan eldenin neden atıldığını ve taşma olup olmadığını açıklayınız.
= 70 = 01000110; −20: 20 = 00010100 → ters 11101011 → +1 = 11101100. Toplam: 01000110 + 11101100 = 1 00110010. 9. bit (elde) atılır: 00110010 = 50 ✓. Farklı işaretli sayıların toplamı aralığı aşamaz ⇒ taşma yok; çıkan elde, 2⁸ modunda çalışmanın doğal sonucudur. Puanlama: −20 gösterimi 3, toplama 3, açıklama 4.
> İşaretli toplamada elde değil taşma önemlidir.

? klasik
8 bitlik 2'ye tümleyen aritmetiğinde (a) 100 + 50, (b) −100 + (−50), (c) −60 + (−90) işlemlerini yapınız; her birinde taşma olup olmadığını belirtiniz.
= (a) 01100100 + 00110010 = 10010110 (−106); iki pozitif toplamı negatif ⇒ taşma (gerçek 150 > 127). (b) 10011100 + 11001110 = 1 01101010 ⇒ 01101010 (+106); iki negatif toplamı pozitif ⇒ taşma (gerçek −150 < −128). (c) 11000100 + 10100110 = 1 01101010 ⇒ +106; taşma (gerçek −150). Puanlama: (a) 3, (b) 4, (c) 3.
> Taşma kuralı: aynı işaretli iki sayının toplamının işareti farklıysa taşma vardır.

? klasik
2'ye tümleyen gösterimindeki 8 bitlik sayıların değerlerini bulunuz: (a) 11010110 (b) 10000000 (c) 01111111 (d) 11111111.
= (a) Negatif; tümleyen 00101010 = 42 ⇒ −42 (veya −128 + 64 + 16 + 4 + 2 = −42). (b) −128 (en küçük değer; tümleyeni kendisidir). (c) +127 (en büyük değer). (d) −1. Puanlama: (a) 4, (b) 2, (c) 2, (d) 2.
> MSB'nin ağırlığı −2⁷ = −128 alınarak doğrudan hesaplanabilir.

? klasik
4 bitlik 0–7 sayılarının (3 bit yeterli) Gray kodlarını yazınız. İkiliden Gray'e ve Gray'den ikiliye dönüşüm kurallarını yazıp 13 sayısı üzerinde gösteriniz.
= 0–7 Gray: 000, 001, 011, 010, 110, 111, 101, 100. İkili → Gray: en soldaki bit aynen; diğerleri gᵢ = bᵢ₊₁ ⊕ bᵢ. 13 = 1101 → 1, 1⊕1 = 0, 1⊕0 = 1, 0⊕1 = 1 ⇒ 1011. Gray → ikili: en soldaki aynen; bᵢ = bᵢ₊₁ ⊕ gᵢ. 1011 → 1, 1⊕0 = 1, 1⊕1 = 0, 0⊕1 = 1 ⇒ 1101 ✓. Puanlama: tablo 3, kurallar 3, örnek 4.
> Gray'den ikiliye geçerken bir önceki ikili bit kullanılır, Gray biti değil.

? klasik
BCD gösterimiyle 8 + 7 ve 25 + 38 toplamalarını yapınız; düzeltme adımlarını gösteriniz.
= 8 + 7: 1000 + 0111 = 1111 (> 9) ⇒ + 0110 = 1 0101 ⇒ 0001 0101 = 15 ✓. 25 + 38: birler 0101 + 1000 = 1101 (> 9) ⇒ + 0110 = 1 0011 (3, elde 1); onlar 0010 + 0011 + 1 = 0110 (6) ⇒ 0110 0011 = 63 ✓. Puanlama: 8 + 7 4, 25 + 38 6.
> Düzeltme, 4 bitlik sonucun 9'u aşması veya elde üretmesi durumunda yapılır.

? klasik
n bitlik işaretsiz ve 2'ye tümleyen sayıların aralıklarını yazınız. 16 bit için değerleri hesaplayınız. −17'nin 8 ve 16 bitlik 2'ye tümleyen gösterimlerini yazınız.
= İşaretsiz: 0 … 2ⁿ − 1; 16 bit: 0 … 65535. 2'ye tümleyen: −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1; 16 bit: −32768 … 32767. −17: 17 = 00010001 → 11101110 + 1 = 11101111 (8 bit); 16 bit: 11111111 11101111 (işaret genişletme). Puanlama: aralıklar 4, 16 bit değerleri 2, −17 4.
> İşaret genişletme sayının değerini değiştirmez.

## zor

? coktan
(BEEF)₁₆ sayısının onlu karşılığı nedir?
- 48789
* 48879
- 47887
- 49152
- 48895
> 11 · 4096 + 14 · 256 + 14 · 16 + 15.

? coktan
2'ye tümleyen toplamada taşmanın donanımda sezilmesi için hangi ifade kullanılır?
- Son elde = 1
* İşaret bitine gelen elde ⊕ işaret bitinden çıkan elde
- İki sayının MSB'lerinin AND'i
- Sonucun MSB'si
- İki sayının XOR'u
> Cₙ ⊕ Cₙ₋₁ = 1 ise taşma vardır.

? coktan
(25,6875)₁₀ sayısının ikili karşılığı hangisidir?
* 11001,1011
- 11001,1101
- 11011,1011
- 11001,0111
- 10011,1011
> 25 = 11001, 0,6875 = 0,1011.

? coktan
Çift eşlik biti kullanan bir sistemde gönderilen 8 bitlik kelimede iki bit hatalı alınırsa ne olur?
- Hata sezilir ve düzeltilir
- Hata sezilir ama düzeltilemez
* Hata sezilemez
- Eşlik biti 1 olur
- Kelime tümüyle sıfırlanır
> İki bit değişirse 1 sayısının çift/teklik durumu değişmez.

? coktan
Excess-3 kodunda 7 rakamı nasıl gösterilir?
- 0111
* 1010
- 1001
- 0100
- 1011
> 7 + 3 = 10 = 1010.

? dy
n bitlik 2'ye tümleyen gösteriminde en küçük sayının (−2ⁿ⁻¹) 2'ye tümleyeni kendisine eşittir.
= doğru
> 8 bitte 10000000 → 01111111 + 1 = 10000000.

? klasik
8 bitlik 2'ye tümleyen ile 64 − 27 işlemini toplama yoluyla yapınız. Taşma koşulunu "Cₙ ⊕ Cₙ₋₁" ifadesiyle açıklayınız ve bu işlem için hesaplayınız.
= 64 = 01000000; 27 = 00011011 → ters 11100100 → +1 = 11100101 (−27). 01000000 + 11100101 = 1 00100101 ⇒ 00100101 = 37 ✓. Elde dizisi: işaret bitine (7. bit) gelen elde C₇ = 1 (6. bitte 1 + 1); işaret bitinden çıkan C₈ = 1. C₈ ⊕ C₇ = 0 ⇒ taşma yok. Açıklama: iki elde farklıysa işaret biti yanlış hesaplanmıştır (taşma). Puanlama: tümleyen 2, toplama 3, elde analizi 3, açıklama 2.
> Donanımda taşma tek bir XOR kapısıyla sezilir.

? klasik
Tabanı bilinmeyen bir sistemde (25)ᵣ + (17)ᵣ = (44)ᵣ eşitliği doğrudur. r tabanını bulunuz.
= Basamaklar: 2r + 5 + r + 7 = 4r + 4 ⇒ 3r + 12 = 4r + 4 ⇒ r = 8. Kontrol: 21 + 15 = 36 = (44)₈ = 32 + 4 ✓. Ayrıca r > 7 olmalı (rakam 7 var) ✓. Puanlama: denklem 5, çözüm 3, kontrol 2.
> Bilinmeyen taban sorularında rakam kısıtı (tüm rakamlar < r) mutlaka kontrol edilir.

? klasik
Bir döner kodlayıcıda (encoder) konumların neden ikili yerine Gray koduyla kodlandığını açıklayınız. 3 bitlik ikili kodda 3'ten 4'e geçişte ne gibi bir hata oluşabileceğini gösteriniz.
= İkili kodda 3 = 011'den 4 = 100'e geçişte üç bit aynı anda değişmelidir. Mekanik olarak bitler tam aynı anda değişmezse ara okumalar 111 (7), 000 (0), 001 gibi tamamen yanlış konumlar verebilir. Gray kodunda 3 = 010, 4 = 110 ve yalnızca bir bit değişir; ara okuma ya eski ya yeni konumdur, büyük hata oluşmaz. Puanlama: ikili kod sorunu 5, Gray çözümü 5.
> Aynı özellik Karnaugh haritalarında komşu hücrelerin sıralamasında kullanılır.

? klasik
16 bitlik bir sistemde işaretsiz 0xFFFF ve 2'ye tümleyen 0xFFFF değerlerini onlu yazınız. 0x7FFF + 1 işleminin işaretli ve işaretsiz yorumlarını açıklayınız.
= İşaretsiz 0xFFFF = 65535; 2'ye tümleyende 0xFFFF = −1. 0x7FFF + 1 = 0x8000. İşaretsiz: 32767 + 1 = 32768 (doğru, elde yok). İşaretli: 32767 + 1 = 0x8000 = −32768 ⇒ iki pozitifin toplamı negatif, taşma. Puanlama: 0xFFFF 4, işaretsiz yorum 3, işaretli yorum 3.
> Aynı bit dizisi, yorumlamaya göre farklı sayılar ifade eder.

? klasik
(10,5)₁₀ sayısını ikili ve onaltılı sistemlere; (2F,A8)₁₆ sayısını ikili ve onlu sistemlere çeviriniz.
= 10,5 = 1010,1 (ikili) = A,8 (onaltılı; 0,1₂ = 0,1000 = 8). (2F,A8)₁₆ = 0010 1111,1010 1000 = (101111,10101)₂; onlu: 2 · 16 + 15 + 10/16 + 8/256 = 47 + 0,625 + 0,03125 = 47,65625. Puanlama: ilk sayı 4, ikinci sayı 6.
> Kesirli kısımlarda 4'lü gruplama virgülden sağa doğru yapılır.

? klasik
n bitlik bir sayının 2'ye tümleyeninin −x'e karşılık geldiğini, x + x̄ = 2ⁿ − 1 eşitliğinden yola çıkarak açıklayınız (x̄: bitlerin tersi).
= x ve x̄ toplandığında her bit 1 olur: x + x̄ = 11…1 = 2ⁿ − 1. Dolayısıyla x̄ + 1 = 2ⁿ − x. n bitlik aritmetik 2ⁿ modunda çalıştığından 2ⁿ − x ≡ −x (mod 2ⁿ). Bu yüzden "tersle ve 1 ekle" işlemi −x'i verir ve A − B = A + (B̄ + 1) toplama devresiyle yapılabilir. Puanlama: x + x̄ 3, x̄ + 1 3, mod yorumu 2, çıkarma bağlantısı 2.
> Bu özellik, ayrı bir çıkarıcı devreye gerek bırakmaz (8. hafta).

## orta

? klasik
Bir bilinmeyen x için (x)₁₀ = (1100100)₂ ise x'i bulunuz. Aynı sayıyı onaltılı ve BCD olarak yazınız; BCD gösteriminin neden daha fazla bit kullandığını açıklayınız.
= x = 64 + 32 + 4 = 100. Onaltılı: 110 0100 ⇒ (64)₁₆. BCD: 0001 0000 0000 (12 bit). İkili 7 bit yeterken BCD 12 bit kullanır; çünkü her 4 bitlik grupta 16 olasılıktan yalnızca 10'u (0–9) kullanılır, 6 kombinasyon boşa gider. Puanlama: x 3, onaltılı 2, BCD 2, açıklama 3.
> BCD, onlu gösterge ve hesap makinesi gibi insanla etkileşen sistemlerde tercih edilir.

## zor

? klasik
Aşağıdaki 8 bitlik 2'ye tümleyen sayılar için A + B ve A − B işlemlerini yapınız ve taşmayı belirleyiniz: A = 01011010, B = 10110000.
= A = 90, B = −80. A + B = 01011010 + 10110000 = 1 00001010 ⇒ 00001010 = 10 ✓ (farklı işaretler, taşma yok). A − B = A + (−B); −B = 01010000 (80). 01011010 + 01010000 = 10101010 (−86); iki pozitif toplamı negatif ⇒ taşma (gerçek sonuç 170 > 127). Puanlama: değerler 2, A + B 4, A − B 4.
> Çıkarmada taşma: farklı işaretli iki sayının farkı aralığı aşabilir.
