# 5. Hafta: Karnaugh Haritaları

## kolay

? coktan
Karnaugh haritasında satır ve sütunlar hangi sırayla dizilir?
- 00, 01, 10, 11
* 00, 01, 11, 10
- 00, 10, 01, 11
- 11, 10, 01, 00
- Herhangi bir sırayla
> Gray sırası: komşu hücreler yalnızca bir bitte farklıdır.

? coktan
4 değişkenli bir K-map'te 8 hücreli bir grup kaç literal içerir?
* 1
- 2
- 3
- 4
- 8
> n − k = 4 − 3.

? coktan
F(A, B, C) = Σm(1, 3, 5, 7) fonksiyonunun en sade hâli nedir?
- A
- B
* C
- AC
- A + C
> C = 1 olan tüm hücreler.

? coktan
K-map'te grup boyutları için hangisi doğrudur?
- Herhangi bir sayıda hücre olabilir
- Yalnızca 2 veya 4 olabilir
* 2'nin kuvveti (1, 2, 4, 8, …) olmalıdır
- Tek sayı olmalıdır
- En fazla 4 hücre olabilir
> Her birleştirme bir değişkeni eler.

? coktan
F(A, B, C, D) = Σm(0, 2, 8, 10) fonksiyonunun en sade hâli nedir?
- A'B'
* B'D'
- C'D'
- AB
- A'C'
> Dört köşe sarma ile tek grup.

? dy
K-map'te harita kenarlardan sarılır; en sol sütun en sağ sütunla komşudur.
= doğru
> 00 ve 10 yalnızca bir bitte farklıdır.

? klasik
3 ve 4 değişkenli K-map'lerde minterim indislerinin hücrelere yerleşimini yazınız (3 değişkende A satır, BC sütun; 4 değişkende AB satır, CD sütun). Neden Gray sırası kullanıldığını açıklayınız.
= 3 değişken: A = 0: 0, 1, 3, 2; A = 1: 4, 5, 7, 6. 4 değişken: AB = 00: 0, 1, 3, 2; 01: 4, 5, 7, 6; 11: 12, 13, 15, 14; 10: 8, 9, 11, 10. Gray sırasında komşu hücreler bir bitte farklıdır; böylece iki komşu 1 birleştirilince (xy + xy' = x) bir değişken elenir. Puanlama: 3 değişken 3, 4 değişken 4, açıklama 3.
> Satır sırasının da 00, 01, 11, 10 olduğuna dikkat.

? klasik
F(A, B, C) = Σm(1, 3, 5, 6, 7) fonksiyonunu K-map ile sadeleştiriniz. Oluşturduğunuz grupları ve her grubun terimini belirtiniz.
= 1'ler: 1, 3, 5, 7 (C = 1 sütunları) ⇒ 4'lü grup, terim C. 6 (ABC') ve 7 ⇒ 2'li grup, terim AB. F = C + AB. Kontrol: m6 = 110 ⇒ 0 + 1 = 1 ✓; m4 = 100 ⇒ 0 + 0 = 0 ✓. Puanlama: haritaya yerleştirme 3, gruplar 4, sonuç 2, kontrol 1.
> m7 iki grupta da kullanılabilir; örtüşme serbesttir.

? klasik
F(A, B, C) = Σm(0, 2, 4, 5, 6) fonksiyonunu K-map ile en sade SOP biçimine getiriniz.
= C = 0 sütunları: 0, 2, 4, 6 (sarma ile 00 ve 10 sütunları komşu) ⇒ 4'lü grup C'. Kalan 5 (101) ⇒ 4 ile birleşir ⇒ AB'. F = C' + AB'. Puanlama: sarma grubu 4, ikinci grup 3, sonuç 3.
> 0 ve 2 hücrelerinin komşu olduğunu görmek sarmayı fark etmeyi gerektirir.

? klasik
F(A, B, C) = Σm(0, 1, 2, 3, 4, 6) fonksiyonunun en sade SOP ve POS biçimlerini bulunuz.
= SOP: A = 0 satırı (0–3) ⇒ A'; C = 0 sütunları (0, 2, 4, 6) ⇒ C'. F = A' + C'. POS: 0'lar 5, 7 ⇒ grup AC ⇒ F' = AC ⇒ F = A' + C' (tek toplam terimi). İki biçim aynı ifadeyi verir. Puanlama: SOP 5, POS 5.
> F = (AC)': yalnızca bir NAND kapısı.

? klasik
K-map'te asal implikant ve esas asal implikant kavramlarını tanımlayınız. Esas asal implikantların neden en sade ifadede mutlaka bulunduğunu açıklayınız.
= Asal implikant: fonksiyonun 1'lerini (ve d'lerini) kapsayan, daha büyük bir gruba genişletilemeyen grup. Esas asal implikant: en az bir 1'i yalnızca kendisi kapsayan asal implikant. O 1'i kapsayabilecek başka bir asal implikant olmadığından (ve asal olmayan gruplar daha pahalı olduğundan) her en sade çözümde bulunmak zorundadır. Puanlama: tanımlar 6, açıklama 4.
> Sistematik yöntem: önce esasları seç, sonra kalan 1'leri en ucuz şekilde kapsa.

? klasik
F(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) fonksiyonunu K-map ile sadeleştiriniz.
= Dört köşe: 0, 2, 8, 10 ⇒ B'D'. Orta kare: 5, 7, 13, 15 (B = 1, D = 1) ⇒ BD. F = B'D' + BD = (B ⊕ D)'. Puanlama: köşe grubu 4, orta grup 4, sonuç 2.
> Sonuç B XNOR D'dir.

? klasik
F(A, B, C, D) = Σm(4, 5, 6, 7, 12, 13, 14, 15) ve G(A, B, C, D) = Σm(3, 5, 7, 11, 13, 15) fonksiyonlarını sadeleştiriniz.
= F: AB = 01 ve 11 satırları (B = 1) ⇒ 8'li grup ⇒ F = B. G: CD = 11 sütunu (3, 7, 15, 11) ⇒ CD; BD karesi (5, 7, 13, 15) ⇒ BD. G = CD + BD = D(B + C). Puanlama: F 4, G 6.
> 8'li grup 4 değişkende tek literal verir.

## orta

? coktan
F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) fonksiyonunun esas asal implikantları hangileridir?
- B'D' ve A'BD
* B'C' ve CD'
- B'C' ve B'D'
- CD' ve A'C'D
- Hepsi esastır
> m9'u yalnızca B'C', m14'ü yalnızca CD' kapsar.

? coktan
F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) fonksiyonunun en sade SOP biçimi hangisidir?
- B'C' + B'D' + CD' + A'BD
* B'C' + CD' + A'BD
- B'D' + A'BD + A'C'D
- B'C' + CD' + A'C'D + A'BC
- B' + CD' + A'B
> Esaslar + 5 ve 7'yi kapsayan A'BD.

? coktan
BCD girişli F = Σm(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15) fonksiyonunun en sade hâli nedir?
- AB'C' + A'BD + A'BC
* A + BD + BC
- A + B
- A + BCD
- AB + BC
> d'ler 1 gibi kullanılarak büyük gruplar oluşturulur.

? coktan
F(A, B, C, D) = Σm(0, 1, 2, 8, 9, 10) fonksiyonunun en sade POS biçimi hangisidir?
- (B + C)(B + D)
* B'(C' + D')
- (B' + C')(B' + D)
- B'C' + B'D'
- (A + B')(C' + D')
> 0'lar: B = 1 olan tüm hücreler ve 3, 11 (CD = 11).

? coktan
Önemsiz (d) durumlarla ilgili hangisi doğrudur?
- Hepsi 1 olarak alınmalıdır
- Hepsi 0 olarak alınmalıdır
* İşe yarayanlar 1, diğerleri 0 kabul edilir
- Ayrı bir grup olarak alınmalıdır
- K-map'te kullanılamaz
> d'ler grupları büyütmeye yarıyorsa kullanılır.

? dy
Bir fonksiyonun birden fazla en sade SOP biçimi olabilir.
= doğru
> Örneğin Σm(0, 1, 2, 5, 6, 7) için iki eşit maliyetli çözüm vardır.

? klasik
F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) fonksiyonunun tüm asal implikantlarını listeleyiniz, esas olanları belirleyiniz ve en sade SOP biçimini bulunuz.
= Asal implikantlar: B'C' (0, 1, 8, 9), B'D' (0, 2, 8, 10), CD' (2, 6, 10, 14), A'C'D (1, 5), A'BD (5, 7), A'BC (6, 7). Esas: B'C' (m9 yalnızca onda), CD' (m14 yalnızca onda). Kalan 1'ler: 5 ve 7 ⇒ tek grupla A'BD. F = B'C' + CD' + A'BD (7 literal). Puanlama: asal implikantlar 4, esaslar 3, sonuç 3.
> B'D' asaldır ama tüm 1'leri başka gruplarca kapsandığından gereksizdir.

? klasik
BCD kodlu bir rakam (ABCD) 5 veya daha büyükse 1 veren F fonksiyonunu, 10–15 girişlerini önemsiz kabul ederek K-map ile sadeleştiriniz. Önemsizler kullanılmasaydı sonuç ne olurdu?
= F = Σm(5, 6, 7, 8, 9) + d(10–15). A = 1 satırları (8, 9 ve d'ler) ⇒ A. 5, 7 + d(13, 15) ⇒ BD. 6, 7 + d(14, 15) ⇒ BC. F = A + BD + BC. Önemsizler olmadan: 8, 9 ⇒ AB'C'; 5, 7 ⇒ A'BD; 6, 7 ⇒ A'BC ⇒ F = AB'C' + A'BD + A'BC (9 literal, 5'e karşı). Puanlama: d'li çözüm 6, d'siz çözüm 4.
> Geçersiz girişleri d olarak işaretlemek maliyeti büyük ölçüde düşürür.

? klasik
F(A, B, C, D) = Σm(0, 1, 2, 8, 9, 10) fonksiyonunun en sade SOP ve POS biçimlerini bulunuz; hangisinin daha ucuz olduğunu literal sayısıyla belirtiniz.
= SOP: 0, 1, 8, 9 ⇒ B'C'; 0, 2, 8, 10 ⇒ B'D'. F = B'C' + B'D' (4 literal). POS: 0'lar: 3, 4, 5, 6, 7, 11, 12, 13, 14, 15. B = 1 olan 8 hücre ⇒ F' terimi B ⇒ toplam terimi (B'). 3, 7, 11, 15 (CD = 11) ⇒ F' terimi CD ⇒ toplam terimi (C' + D'). F = B'(C' + D') (3 literal). POS daha ucuzdur. Puanlama: SOP 4, POS 4, karşılaştırma 2.
> İkisi de aynı fonksiyondur: B'(C' + D') = B'C' + B'D'.

? klasik
F(A, B, C) = Σm(0, 1, 2, 5, 6, 7) fonksiyonunun iki farklı en sade SOP biçimi olduğunu gösteriniz. Bu fonksiyonda esas asal implikant var mıdır?
= Asal implikantlar (hepsi 2'li): A'B' (0, 1), A'C' (0, 2), BC' (2, 6), B'C (1, 5), AC (5, 7), AB (6, 7). Her 1 iki asal implikantça kapsanır ⇒ esas yok. Çözüm 1: A'B' + BC' + AC (0, 1 / 2, 6 / 5, 7). Çözüm 2: A'C' + B'C + AB (0, 2 / 1, 5 / 6, 7). İkisi de 3 terim, 6 literal. Puanlama: asal implikantlar 3, esas yokluğu 2, iki çözüm 5.
> Bu yapıya "döngüsel örtü" (cyclic cover) denir.

? klasik
F(A, B, C, D) = Σm(1, 3, 7, 11, 15) + d(0, 2, 5) fonksiyonunu sadeleştiriniz. Hangi önemsiz durumları kullandığınızı belirtiniz.
= CD = 11 sütunu (3, 7, 11, 15) ⇒ CD (esas; 11 ve 15'i yalnızca o kapsar). Kalan m1: d(0, 2) ile 0, 1, 2, 3 ⇒ A'B' veya d(5) ile 1, 3, 5, 7 ⇒ A'D. F = CD + A'B' (d0, d2 kullanıldı, d5 0 kabul) veya F = CD + A'D (d5 kullanıldı). İkisi de 4 literal. Puanlama: esas grup 4, m1'in kapsanması 4, d açıklaması 2.
> Önemsizlerin hangi değeri aldığı seçilen çözüme göre değişir.

? klasik
F(A, B, C, D) = Σm(0, 1, 4, 5, 6, 7, 13, 15) fonksiyonunu K-map ile sadeleştiriniz.
= 0, 1, 4, 5 (A = 0, C = 0) ⇒ A'C'. 4, 5, 6, 7 (AB = 01) ⇒ A'B. 5, 7, 13, 15 (B = 1, D = 1) ⇒ BD. Hepsi esastır (m0 yalnızca A'C', m6 yalnızca A'B, m13 yalnızca BD'de). F = A'C' + A'B + BD. Puanlama: her grup 3, sonuç 1.
> 5 ve 7 üç gruba birden girer; örtüşme serbesttir.

? klasik
3 değişkenli F(A, B, C) = Σm(1, 2, 5, 6, 7) fonksiyonunun en sade POS biçimini bulunuz.
= 0'lar: 0, 3, 4. 0 ve 4 (BC = 00) ⇒ F' terimi B'C' ⇒ toplam terimi (B + C). 3 (011) tek başına (komşuları 1, 2, 7 hepsi 1) ⇒ F' terimi A'BC ⇒ (A + B' + C'). F = (B + C)(A + B' + C'). Puanlama: 0'ların yerleşimi 3, ilk grup 3, ikinci grup 3, sonuç 1.
> Toplam teriminde grupta sabit 0 olan değişken düz, 1 olan tümlenmiş yazılır.

## zor

? coktan
F(A, B, C, D) = Σm(0, 2, 3, 4, 5, 7, 8, 10, 13, 15) fonksiyonunun esas asal implikantları hangileridir?
* B'D' ve BD
- A'C'D' ve BD
- B'D' ve A'B'C
- Yalnızca BD
- Esas implikant yoktur
> m8, m10 yalnızca B'D'; m13 yalnızca BD tarafından kapsanır.

? coktan
F(A, B, C, D) = Σm(0, 2, 3, 4, 5, 7, 8, 10, 13, 15) fonksiyonunun en sade SOP biçimi kaç terim içerir?
- 2
- 3
* 4
- 5
- 6
> B'D' + BD + iki 3 literallik terim (m3 ve m4 için).

? coktan
Önemsiz durumlarla F = Σm(2, 3, 4, 5, 13, 15) + d(8, 9, 10, 11) fonksiyonunun en sade hâli hangisidir?
- B'C + BC'D + AD
* B'C + A'BC' + AD
- A'B'C + A'BC' + ABD
- C + B + AD
- B'C + BC'
> 2, 3, 10, 11 ⇒ B'C; 4, 5 ⇒ A'BC'; 13, 15, 9, 11 ⇒ AD.

? coktan
4 değişkenli bir fonksiyonda tüm 1'ler dama tahtası deseninde (hiçbir iki 1 komşu değil) ise en sade SOP için hangisi doğrudur?
- 1 terim yeter
- 4 terim yeter
* Her minterim ayrı terim olarak kalır (8 terim)
- 2 terim yeter
- K-map uygulanamaz
> Örnek: A ⊕ B ⊕ C ⊕ D; sadeleşmez.

? coktan
5 değişkenli bir fonksiyon için K-map nasıl kurulur?
- Tek bir 8 × 4 harita, sarmasız
* İki adet 4 değişkenli harita (E = 0 ve E = 1), aynı konumdaki hücreler komşu
- 5 adet 3 değişkenli harita
- K-map 5 değişkende kullanılamaz
- 32 × 1 harita
> Üst üste konmuş iki 4 × 4 harita gibi düşünülür.

? dy
Her esas asal implikant, en sade SOP ifadesinde mutlaka yer alır.
= doğru
> Kapsadığı bir 1'i başka hiçbir asal implikant kapsamaz.

? klasik
F(A, B, C, D) = Σm(0, 2, 3, 4, 5, 7, 8, 10, 13, 15) fonksiyonunun tüm asal implikantlarını bulunuz, esas olanları belirleyiniz ve en sade SOP biçimini (alternatifleriyle) yazınız.
= Asal implikantlar: B'D' (0, 2, 8, 10), BD (5, 7, 13, 15), A'C'D' (0, 4), A'B'C (2, 3), A'CD (3, 7), A'BC' (4, 5). Esas: B'D' (m8, m10), BD (m13). Kalan 1'ler: 3 ve 4. m3 için A'B'C veya A'CD; m4 için A'C'D' veya A'BC'. Bir çözüm: F = B'D' + BD + A'B'C + A'BC' (10 literal); toplam 4 eşdeğer çözüm vardır. Puanlama: asal implikantlar 4, esaslar 3, sonuç 3.
> Kalan 1'ler birbirine komşu değilse ayrı ayrı kapsanır.

? klasik
F(A, B, C, D) = Σm(2, 3, 4, 5, 13, 15) + d(8, 9, 10, 11) fonksiyonunu K-map ile sadeleştiriniz; her grubun hangi d'leri kullandığını belirtiniz.
= 2, 3 + d(10, 11) ⇒ B'C (B = 0, C = 1; 4'lü). 4, 5 ⇒ A'BC' (komşu A = 1 hücreleri 12, 13'ten 12 sıfır olduğundan 4'lü yapılamaz). 13, 15 + d(9, 11) ⇒ AD (A = 1, D = 1; 4'lü). F = B'C + A'BC' + AD. d8 kullanılmadı (0 kabul). Puanlama: her grup 3, sonuç 1.
> d'ler yalnızca grubu büyütüyorsa dahil edilir.

? klasik
F(A, B, C, D) = Σm(0, 1, 3, 4, 5, 7, 9, 10, 11, 12, 13, 15) fonksiyonunu K-map ile sadeleştiriniz.
= D = 1 olan tüm hücreler (1, 3, 5, 7, 9, 11, 13, 15) ⇒ 8'li grup D. Kalan 0, 4, 12, 10. 0, 4 + (1, 5 zaten D'de) ⇒ A'C' (0, 1, 4, 5). 4, 12 + (5, 13) ⇒ BC' (4, 5, 12, 13). 10 (1010): komşuları 11 (1) ve 2, 8, 14 (0) ⇒ 10, 11 ⇒ AB'C. F = D + A'C' + BC' + AB'C. Puanlama: 8'li grup 3, diğer gruplar 6, sonuç 1.
> Tek kalan bir 1'i en büyük mümkün grupla alın; 10 için yalnızca 2'li grup mümkündür.

? klasik
F(A, B, C, D) = Σm(1, 4, 6, 9, 11, 12, 14) fonksiyonunu K-map ile sadeleştiriniz.
= 4, 6, 12, 14 (B = 1, D = 0) ⇒ BD'. 1, 9 (B = 0, C = 0, D = 1) ⇒ B'C'D. 9, 11 (A = 1, B = 0, D = 1) ⇒ AB'D. F = BD' + B'C'D + AB'D. Hepsi esastır (m4/m6/m12/m14 BD', m1 B'C'D, m11 AB'D). Puanlama: her grup 3, sonuç 1.
> 4, 6, 12, 14 orta iki satırda 1. ve 4. sütunlardır; sütun sarmasıyla 4'lü grup olur.

? klasik
5 değişkenli F(A, B, C, D, E) = Σm(0, 2, 8, 10, 16, 18, 24, 26) fonksiyonunu sadeleştiriniz (A en anlamlı bit).
= İndisler ikili: 0 = 00000, 2 = 00010, 8 = 01000, 10 = 01010, 16 = 10000, 18 = 10010, 24 = 11000, 26 = 11010. A = 0 haritasında 0, 2, 8, 10; A = 1 haritasında aynı konumlarda 16, 18, 24, 26 vardır. Sekiz minterimin hepsinde C = 0 ve E = 0'dır; A, B, D serbesttir ⇒ iki haritanın aynı konumlu dört köşe grupları birleşerek 8'li grup oluşturur: F = C'E'. Puanlama: haritalara yerleştirme 4, grup 4, sonuç 2.
> Kontrol: 18 = 10010 ⇒ C = 0, E = 0 ✓; 4 = 00100 ⇒ C = 1 ⇒ F = 0 ✓.

? klasik
"F(A, B, C, D) = Σm(0, 4, 5, 7, 8, 9, 13, 15) için bir öğrenci F = A'C'D' + BD + AB'C' + C'D yanıtını vermiştir." Bu yanıtın doğruluğunu ve en sade olup olmadığını inceleyiniz.
= Doğruluk: C'D 1, 5, 9, 13'ü kapsar; ama m1 (0001) fonksiyonda 0'dır ⇒ yanıt yanlış (fazladan 1 üretir). En sade doğru çözüm: 0, 4 ⇒ A'C'D'; 5, 7, 13, 15 ⇒ BD; 8, 9 ⇒ AB'C'. F = A'C'D' + BD + AB'C' (8 literal). Kontrol: m1 için 0 + 0 + 0 = 0 ✓. Puanlama: hatanın bulunması 5, doğru çözüm 5.
> Her grup yalnızca 1 veya d hücrelerinden oluşmalıdır; sıfır içeren grup hatalıdır.

? klasik
F(A, B, C, D) = ΠM(0, 2, 5, 7, 8, 10, 13, 15) fonksiyonunun en sade POS ve SOP biçimlerini bulunuz.
= 0'lar: 0, 2, 8, 10 (dört köşe) ⇒ F' terimi B'D' ⇒ (B + D). 5, 7, 13, 15 ⇒ F' terimi BD ⇒ (B' + D'). F = (B + D)(B' + D'). SOP: 1'ler 1, 3, 4, 6, 9, 11, 12, 14 ⇒ B'D (1, 3, 9, 11) + BD' (4, 6, 12, 14) ⇒ F = B'D + BD' = B ⊕ D. Puanlama: POS 5, SOP 4, XOR yorumu 1.
> (B + D)(B' + D') açılınca BD' + B'D çıkar; iki biçim tutarlıdır.
