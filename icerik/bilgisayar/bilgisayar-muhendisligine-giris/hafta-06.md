# 6. Hafta: Mantık Kapıları ve Boole Cebrine Giriş

## kolay

? coktan
Hangi kapının çıkışı yalnızca iki girişi de 1 olduğunda 0'dır?
* NAND
- AND
- OR
- NOR
- XOR
> NAND = AND'in tersi.

? coktan
A ⊕ B ifadesi hangi durumda 1'dir?
- İki giriş de 1
* Girişler farklı
- İki giriş de 0
- En az bir giriş 1
- Her zaman
> Özel VEYA.

? coktan
De Morgan kuralına göre (A + B)' neye eşittir?
- A' + B'
- AB
* A'B'
- A + B
- (AB)'
> VEYA'nın tersi, terslerin VE'sidir.

? coktan
4 girişli bir mantık devresinin doğruluk tablosunda kaç satır bulunur?
- 4
- 8
- 32
* 16
- 64
> 2⁴.

? coktan
Yarım toplayıcının toplam (S) çıkışı hangi kapıyla elde edilir?
- AND
- OR
- NAND
- NOR
* XOR
> S = A ⊕ B, elde = AB.

? dy
A + AB = A eşitliği her zaman doğrudur.
= doğru
> Yutma kuralı: A(1 + B) = A.

? klasik
AND, OR, NAND, NOR, XOR ve XNOR kapılarının iki girişli doğruluk tablolarını tek bir tabloda veriniz. Hangi kapıların "evrensel" olduğunu ve bunun ne anlama geldiğini açıklayınız.
= Girişler (A,B) = 00, 01, 10, 11 için: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001. NAND ve NOR evrenseldir: yalnızca bu kapı türüyle NOT, AND ve OR, dolayısıyla her Boole fonksiyonu kurulabilir. Bu, üretimde tek tip kapı kullanmayı mümkün kılar. Puanlama: tablo 6, evrensellik 4.
> Tümleşik devre teknolojisinde (CMOS) NAND ve NOR, AND ve OR'dan daha az transistörle yapılır.

? klasik
F = AB + A'C ifadesinin doğruluk tablosunu çıkarınız. A = 1, B = 0, C = 1 ve A = 0, B = 1, C = 1 girişleri için F'yi bulunuz.
= Satırlar (ABC → F): 000 → 0, 001 → 1, 010 → 0, 011 → 1, 100 → 0, 101 → 0, 110 → 1, 111 → 1. A = 1, B = 0, C = 1 ⇒ AB = 0, A'C = 0 ⇒ F = 0. A = 0, B = 1, C = 1 ⇒ A'C = 1 ⇒ F = 1. Puanlama: tablo 6, iki değerlendirme 2 + 2. {{neden: Tüm giriş birleşimleri için F değerini çıkar ¦ Verilen girişleri terimlerde yerine koy ¦ İki terimi VEYA işlemiyle birleştir ¦  ¦ İkinci terimin değerini girişlerle bul ¦ Terimlerden biri bir olduğundan çıkışı bir al}}
> A = 1 iken F = B, A = 0 iken F = C: bu devre aslında 2'ye 1 seçicidir (A seçme girişi).

? klasik
De Morgan kurallarını (AB)' = A' + B' ve (A + B)' = A'B' doğruluk tablosuyla ispatlayınız.
= A, B = 00, 01, 10, 11 için: (AB)' = 1, 1, 1, 0; A' + B' = 1, 1, 1, 0 ⇒ eşit. (A + B)' = 1, 0, 0, 0; A'B' = 1, 0, 0, 0 ⇒ eşit. Tüm satırlarda sütunlar aynı olduğundan özdeşlikler doğrudur. Puanlama: her ispat 5. {{neden: Tüm girişler için sol tarafın doğruluk değerlerini bul ¦ Tüm girişler için sağ tarafın doğruluk değerlerini bul ¦ İki sütun tüm satırlarda aynı olduğundan özdeşliği onayla ¦ Tüm girişler için sol tarafın doğruluk değerlerini bul ¦ Tüm girişler için sağ tarafın doğruluk değerlerini bul ¦ İki sütun tüm satırlarda aynı olduğundan özdeşliği onayla}}
> Tümleme, VE ↔ VEYA dönüşümü yapar ve her değişkeni tersler.

? klasik
Yarım toplayıcının doğruluk tablosunu, çıkış ifadelerini ve kapı devresini veriniz. 1 + 1 toplamının sonucunun neden "elde 1, toplam 0" olduğunu açıklayınız.
= Tablo (A B → C S): 00 → 0 0, 01 → 0 1, 10 → 0 1, 11 → 1 0. S = A ⊕ B (bir XOR kapısı), C = AB (bir AND kapısı). 1 + 1 = 2 = (10)₂; sağdaki basamak (toplam) 0, soldaki basamak (elde) 1'dir. Puanlama: tablo 4, ifadeler 3, açıklama 3.
> Yarım toplayıcı önceki eldeyi almadığı için yalnızca en sağdaki bit için yeterlidir.

? klasik
NOT, AND ve OR işlemlerini yalnızca iki girişli NAND kapıları kullanarak gerçekleştiriniz. Her biri için kaç NAND kapısı gerekir?
= NOT A = (A · A)' ⇒ 1 NAND (girişler birleştirilir). AND: AB = ((AB)')' ⇒ NAND + NOT = 2 NAND. OR: A + B = (A'B')' (De Morgan) ⇒ A' ve B' için 2 NAND, sonra bunların NAND'ı ⇒ 3 NAND. Puanlama: NOT 3, AND 3, OR 4. {{neden: Tek kuvvet kuralıyla NOT işlemini NAND biçiminde yaz ¦  ¦ Çift tümleyen kuralıyla AND işlemini NAND cinsinden yaz ¦ Dıştaki tümleyeni bir NAND ile gerçekleyip kapıları say ¦ De Morgan kuralıyla OR işlemini NAND biçimine dönüştür ¦ Her giriş tümleyeni ve çıkış için NAND kapısı kullan ¦ Kullanılan NAND kapılarını topla}}
> NOR ile benzer şekilde: NOT 1, OR 2, AND 3 kapı.

? klasik
F = (A + B)' · C devresini analiz ediniz: ifadenin doğruluk tablosunu çıkarınız ve F'nin hangi giriş(ler) için 1 olduğunu belirtiniz. Aynı fonksiyonu kapı sayısı en az olacak şekilde yazınız.
= (A + B)' yalnızca A = B = 0 iken 1'dir. F = 1 ⇔ A = 0, B = 0, C = 1 (yalnızca 001 satırı). Diğer 7 satırda F = 0. De Morgan ile F = A'B'C; bir NOR (A, B) + bir AND (C ile) = 2 kapı yeterlidir. Puanlama: tablo 5, tek satır 2, gerçekleme 3. {{neden: NOR işleminin çıkış koşulunu belirt ¦ AND çıkışının bir olması için C girişini de bir seç ¦ }}
> Tek bir satırda 1 olan fonksiyon bir minterimdir.

## orta

? coktan
AB + AB' + A'B ifadesinin en sade hâli nedir?
* A + B
- A
- B
- AB
- A ⊕ B
> A + A'B = A + B. {{neden: İlk iki terimi sadeleştirip dağılma ve tümleyen kuralıyla indirge}}

? coktan
(A + B)(A + B') ifadesinin sadeleşmiş hâli nedir?
- B
* A
- A + B
- AB'
- 1
> A + BB' = A. {{neden: Dağılma ve tümleyen kurallarını sırayla uygula}}

? coktan
(AB + C')' ifadesinin De Morgan ile açılımı hangisidir?
- A'B' + C
- A'B'C
* (A' + B')C
- (A + B)C'
- A' + B' + C
> (AB)'·(C')' = (A' + B')C. {{neden: De Morgan ve çift tümleyen kurallarını uygula}}

? coktan
2 değişkenle kaç farklı Boole fonksiyonu tanımlanabilir?
- 4
- 8
- 32
* 16
- 256
> 2^(2²).

? coktan
Tam toplayıcıda A = 1, B = 1, Cᵢₙ = 1 için çıkışlar nedir?
- S = 0, C = 1
- S = 1, C = 0
- S = 0, C = 0
- S = 1, C = 2
* S = 1, C = 1
> 1 + 1 + 1 = 3 = (11)₂. {{neden: Üç girişi toplayıp sonucu iki bitlik ikiliye çevir}}

? dy
AB + A'C + BC = AB + A'C eşitliği her zaman doğrudur.
= doğru
> Konsensüs teoremi: BC terimi diğer ikisi tarafından kapsanır.

? klasik
Aşağıdaki ifadeleri Boole cebri kurallarıyla (her adımın kuralını yazarak) sadeleştiriniz: (a) AB + AB' + A'B (b) (A + B)(A + B') (c) A'B'C + A'BC + AB'C + ABC.
= (a) A(B + B') + A'B [dağılma] = A + A'B [tümleyen] = A + B [A + A'B = A + B]. (b) A + BB' [dağılma, VEYA biçimi] = A + 0 = A. (c) A'C(B' + B) + AC(B' + B) = A'C + AC = C(A' + A) = C. Puanlama: (a) 4, (b) 3, (c) 3. {{neden:  ¦  ¦ Ortak parantez ve tümleyen kurallarını iki kez uygula}}
> Her adımda yalnızca bir kural uygulayıp adını yazmak sınavda tam puan için önemlidir.

? klasik
Üç girişli F(A,B,C) fonksiyonu girişlerden en az ikisi 1 olduğunda 1 olmaktadır (çoğunluk fonksiyonu). Doğruluk tablosunu çıkarınız, çarpımlar toplamı ifadesini yazınız ve sadeleştiriniz. Sonuç kaç kapıyla gerçeklenir?
= F = 1 olan satırlar: 011, 101, 110, 111. F = A'BC + AB'C + ABC' + ABC. ABC terimini üç kez kullanarak (A + A = A): (A'BC + ABC) + (AB'C + ABC) + (ABC' + ABC) = BC + AC + AB. Gerçekleme: 3 adet iki girişli AND + 1 adet üç girişli OR = 4 kapı. Puanlama: tablo 3, minterimler 2, sadeleştirme 3, kapı sayısı 2. {{neden: En az iki girişi bir olan satırları seç ¦ Seçilen satırların minterimlerini topla ¦ Eşleştirilen terimlerde ortak parantez ve tümleyen kuralını uygula}}
> Çoğunluk fonksiyonu, tam toplayıcının elde çıkışıyla aynıdır.

? klasik
F(A,B,C) = 1 olan satırlar 001, 010, 100 ve 111'dir. F'nin çarpımlar toplamı ifadesini yazınız; F'nin XOR kapılarıyla A ⊕ B ⊕ C biçiminde yazılabileceğini gösteriniz ve bu fonksiyonun ne işe yaradığını belirtiniz.
= F = A'B'C + A'BC' + AB'C' + ABC. A ⊕ B ⊕ C, girişlerdeki 1 sayısı tek olduğunda 1'dir: 001 (bir 1), 010 (bir), 100 (bir), 111 (üç) ⇒ tam olarak aynı satırlar, dolayısıyla F = A ⊕ B ⊕ C. Bu fonksiyon tek eşlik (parity) üretecidir ve tam toplayıcının toplam çıkışıdır. Puanlama: SOP 4, XOR gösterimi 4, kullanım 2.
> SOP biçimi 4 adet üç girişli AND gerektirirken XOR ile yalnızca 2 kapı yeterlidir.

? klasik
Tam toplayıcının doğruluk tablosunu çıkarınız, S ve Cₒᵤₜ ifadelerini yazınız ve iki yarım toplayıcı ile bir OR kapısıyla nasıl kurulduğunu açıklayınız.
= (A B Cᵢₙ → Cₒᵤₜ S): 000 → 00, 001 → 01, 010 → 01, 011 → 10, 100 → 01, 101 → 10, 110 → 10, 111 → 11. S = A ⊕ B ⊕ Cᵢₙ; Cₒᵤₜ = AB + Cᵢₙ(A ⊕ B) = AB + ACᵢₙ + BCᵢₙ. 1. yarım toplayıcı A ve B'den P = A ⊕ B ve G = AB üretir; 2. yarım toplayıcı P ve Cᵢₙ'den S = P ⊕ Cᵢₙ ve P·Cᵢₙ üretir; Cₒᵤₜ = G + P·Cᵢₙ (OR kapısı). Puanlama: tablo 4, ifadeler 3, yapı 3. {{neden: Giriş toplamlarını ikili yazıp tek sayıda bir koşuluyla S ifadesini çıkar ¦ En az iki girişin bir olduğu durumları elde ifadesine yaz ¦ İki yarım toplayıcının elde çıkışlarını OR kapısıyla birleştir}}
> G (üret) ve P (ilet) sinyalleri hızlı toplayıcıların (carry lookahead) temelidir.

? klasik
F = (AB + C')' ve G = (A(B + C))' ifadelerini De Morgan kurallarıyla tümleyen işaretleri yalnızca değişkenlerin üzerinde kalacak biçimde açınız. G'nin A = 1, B = 0, C = 0 için değerini her iki biçimde hesaplayarak doğrulayınız.
= F = (AB)' · (C')' = (A' + B')C = A'C + B'C. G = A' + (B + C)' = A' + B'C'. A = 1, B = 0, C = 0: orijinal G = (1 · (0 + 0))' = (0)' = 1; açılmış G = 0 + 1 · 1 = 1 ✓. Puanlama: F 4, G 4, doğrulama 2. {{neden: De Morgan, çift tümleyen ve dağılma kurallarını sırayla uygula ¦ Dıştan içe De Morgan kurallarını uygula ¦ Verilen değerleri ilk ifadede yerine koy ¦ Aynı değerleri açılmış ifadede yerine koyup doğrula}}
> De Morgan'ı iç içe ifadelerde dıştan içe adım adım uygulayın.

? klasik
2'ye 1 seçici (multiplexer) S seçme girişi 0 iken A'yı, 1 iken B'yi çıkışa aktarır. Doğruluk tablosunu (S, A, B girişli) çıkarınız, çıkış ifadesini yazınız ve kapılarla çiziniz (kapı sayısını belirtiniz).
= Tablo (S A B → F): 000 → 0, 001 → 0, 010 → 1, 011 → 1, 100 → 0, 101 → 1, 110 → 0, 111 → 1. F = S'A + SB. Gerçekleme: 1 NOT (S'), 2 AND (S'A ve SB), 1 OR ⇒ 4 kapı. Puanlama: tablo 4, ifade 3, devre 3. {{neden: Seçici tanımından doğruluk tablosunu ve çıkış ifadesini yaz ¦ İfadedeki her mantık işlemi için gereken kapıyı listele ¦ Listelenen kapıları topla}}
> Seçiciler işlemcide hangi verinin ALU'ya gideceğini seçmek için kullanılır.

## zor

? coktan
AB + A'C + BC ifadesinin en sade hâli nedir?
* AB + A'C
- AB + BC
- A + C
- BC
- AB + C
> Konsensüs teoremi.

? coktan
(A + B)(A' + C)(B + C) ifadesinin çarpımlar toplamı biçimindeki en sade hâli nedir?
- AB + BC
* AC + A'B
- A + B + C
- ABC
- A'C + AB
> Konsensüs (B + C) düşer; (A + B)(A' + C) = AC + A'B.

? coktan
4 bitlik dalgalı (ripple-carry) toplayıcıda her tam toplayıcının elde gecikmesi 2 ns ise en kötü durumda toplam elde gecikmesi kaç ns'dir?
- 2
- 4
* 8
- 16
- 32
> Elde 4 aşamadan geçer.

? coktan
Yalnızca NOR kapıları kullanılarak bir AND kapısı en az kaç kapıyla kurulur?
- 1
- 2
- 4
* 3
- 5
> AB = (A' + B')': iki NOT için 2 NOR + 1 NOR.

? coktan
F(A,B,C) = A'B + AB' + AB + A'B'C ifadesinin en sade hâli nedir?
- A + B
- AB + C
- A ⊕ B
- 1
* A + B + C
> A'B + AB' + AB = A + B; (A + B) + (A + B)'C = A + B + C (X + X'Y = X + Y). {{neden: İlk üç terimi Boole cebriyle sadeleştir ¦ Son terime De Morgan ve dağılma kuralını uygula}}

? dy
Her Boole fonksiyonu yalnızca XOR kapıları kullanılarak gerçeklenebilir.
= yanlış
> XOR evrensel değildir; sabit girişlerle bile AND üretilemez.

? klasik
Konsensüs teoremini (AB + A'C + BC = AB + A'C) Boole cebri kurallarıyla ispatlayınız. Teoremi kullanarak F = AB + A'C + BCD ifadesini sadeleştiriniz.
= BC = BC(A + A') = ABC + A'BC. AB + A'C + ABC + A'BC = AB(1 + C) + A'C(1 + B) = AB + A'C. F: BCD = BC · D; BC zaten AB + A'C tarafından kapsandığından (BCD ⊆ BC ⊆ AB + A'C) F = AB + A'C. Cebirsel olarak: BCD = ABCD + A'BCD ⇒ AB(1 + CD) + A'C(1 + BD) = AB + A'C. Puanlama: ispat 6, sadeleştirme 4. {{neden: Üçüncü terimi tümleyen toplamıyla çarpıp dağıt ¦ Ortak paranteze alıp yutma kuralını uygula ¦ Son terimi BC çarpanı görünecek biçimde ayır ¦  ¦ Terimi tümleyen toplamıyla çarpıp dağıt ¦ Ortak paranteze alıp yutma kuralını uygula}}
> Konsensüs terimi, devrede gereksiz kapı olarak görünür; kaldırılması maliyeti azaltır.

? klasik
Bir banka kasası A (müdür), B (müdür yardımcısı) ve C (güvenlik görevlisi) anahtarlarıyla açılmaktadır. Kasa ancak müdür ve en az bir diğer kişi birlikte anahtar çevirirse VEYA yardımcı ile güvenlik görevlisi birlikte çevirirse açılır. Doğruluk tablosunu çıkarınız, ifadeyi yazıp sadeleştiriniz ve devreyi en az kapıyla tasarlayınız.
= F = A(B + C) + BC = AB + AC + BC. Tablo (ABC → F): 000 0, 001 0, 010 0, 011 1, 100 0, 101 1, 110 1, 111 1. Bu, çoğunluk fonksiyonudur (en az iki anahtar). Sade biçim AB + AC + BC zaten en küçüktür; A(B + C) + BC biçimi 2 AND + 2 OR = 4 iki girişli kapıyla gerçeklenir. Puanlama: ifade 3, tablo 3, sadeleştirme 2, devre 2. {{neden: Açılma koşullarını mantık ifadesine çevirip parantezi dağıt}}
> Sözel problemlerde önce her "ve/veya" bağlacını Boole işlemine çevirin.

? klasik
1 bitlik iki sayı A ve B'yi karşılaştıran bir karşılaştırıcı tasarlayınız: G (A > B), E (A = B), L (A < B) çıkışlarının doğruluk tablosunu ve ifadelerini veriniz. Herhangi bir girişte çıkışlardan tam olarak birinin 1 olduğunu gösteriniz.
= Tablo (A B → G E L): 00 → 0 1 0, 01 → 0 0 1, 10 → 1 0 0, 11 → 0 1 0. G = AB', L = A'B, E = A'B' + AB = (A ⊕ B)' (XNOR). Her satırda üç çıkıştan yalnızca biri 1'dir; ayrıca G + E + L = AB' + A'B + A'B' + AB = 1 ve çarpımlar ikişer ikişer 0'dır (ör. G·L = AB'A'B = 0). Puanlama: tablo 4, ifadeler 4, gösterim 2. {{neden: Karşılaştırma sonuçlarını tabloya yazıp her çıkışın ifadesini çıkar}}
> Çok bitli karşılaştırıcılar bu 1 bitlik hücrelerden kurulur.

? klasik
4 bitlik dalgalı toplayıcıyla 0111 + 0101 işlemini yapınız; her aşamadaki toplam ve elde bitlerini tablo hâlinde veriniz. Tam toplayıcının elde gecikmesi 2 ns, toplam gecikmesi 3 ns ise 32 bitlik dalgalı toplayıcının en kötü durum gecikmesini tahmin ediniz.
= Bit 0: 1 + 1 + 0 ⇒ S = 0, C = 1. Bit 1: 1 + 0 + 1 ⇒ S = 0, C = 1. Bit 2: 1 + 1 + 1 ⇒ S = 1, C = 1. Bit 3: 0 + 0 + 1 ⇒ S = 1, C = 0. Sonuç 1100 = 12 (7 + 5 ✓), son elde 0. 32 bit: elde 31 aşamadan geçer (31 · 2 = 62 ns), son aşamada toplam 3 ns ⇒ ≈ 65 ns. Puanlama: aşama tablosu 6, gecikme 4. {{neden: En sağ bitleri sıfır başlangıç eldesiyle topla ¦ Toplamın sağ bitini S, sol bitini elde al ¦ Sonraki bitleri önceki eldeyle topla ¦ Toplamın sağ bitini S, sol bitini elde al ¦ Sonraki bitleri önceki eldeyle topla ¦ Toplamın sağ bitini S, sol bitini elde al ¦ En sol bitleri önceki eldeyle topla ¦ Toplamın sağ bitini S, sol bitini elde al ¦ Toplam bitlerini en anlamlı bitten başlayarak birleştirip onluyla doğrula ¦ En uzun elde yolundaki aşama gecikmelerini ve son toplam gecikmesini belirle ¦ Elde yayılım gecikmesiyle son aşama toplam gecikmesini topla}}
> Gecikmenin bit sayısıyla doğrusal artması, hızlı toplayıcı yapılarının (ileri bakışlı elde) geliştirilmesinin nedenidir.

? klasik
n değişkenli kaç farklı Boole fonksiyonu olduğunu gerekçesiyle bulunuz. 2 değişkenli fonksiyonlardan en az altısını adıyla (ifadesiyle) yazınız ve 3 değişken için sayıyı hesaplayınız.
= n değişkenin doğruluk tablosunda 2ⁿ satır vardır; her satırın çıkışı 0 veya 1 olabilir ⇒ 2^(2ⁿ) fonksiyon. n = 2 ⇒ 16: sabit 0, sabit 1, A, B, A', B', AB (AND), A + B (OR), (AB)' (NAND), (A + B)' (NOR), A ⊕ B (XOR), XNOR, AB', A'B, A + B', A' + B (gerektirme). n = 3 ⇒ 2⁸ = 256. Puanlama: gerekçe 4, örnekler 4, n = 3 2. {{neden: Her satır iki çıkış alabileceğinden çarpma kuralını uygula ¦  ¦  ¦ n değerini genel fonksiyon sayısı formülüne yerleştir}}
> n = 4 için 65.536, n = 5 için yaklaşık 4,3 milyar fonksiyon vardır.

? klasik
4 bitlik bir veri sözcüğü (D₃D₂D₁D₀) için çift eşlik biti P üreten devreyi tasarlayınız. 1011 ve 0110 verileri için P'yi bulunuz. Alıcıda 5 biti (veri + P) kontrol eden hata sinyali ifadesini yazınız ve 10111 alındığında sonucu yorumlayınız.
= P = D₃ ⊕ D₂ ⊕ D₁ ⊕ D₀ (3 adet XOR). 1011: 1 ⊕ 0 ⊕ 1 ⊕ 1 = 1 ⇒ P = 1 (toplam dört 1). 0110: 0 ⊕ 1 ⊕ 1 ⊕ 0 = 0 ⇒ P = 0. Alıcı: H = D₃ ⊕ D₂ ⊕ D₁ ⊕ D₀ ⊕ P; H = 1 ise hata vardır. 10111: 1 ⊕ 0 ⊕ 1 ⊕ 1 ⊕ 1 = 0 ⇒ hata algılanmadı (veri 1011, P = 1 doğru). Puanlama: devre 3, iki P 2 + 2, hata ifadesi ve yorum 3. {{neden: Çift eşlik biti için tüm veri bitlerini XOR ile birleştir ¦ İlk verinin bitlerini eşlik ifadesine yerleştir ¦  ¦ İkinci verinin bitlerini eşlik ifadesine yerleştir ¦  ¦ Alıcıda veri bitleri ile eşlik bitini XOR ile denetle ¦  ¦ Alınan beş biti hata denetim ifadesine yerleştir ¦ }}
> Çift sayıda bit hatası H = 0 verdiği için algılanamaz.

## orta

? klasik
Bir devrede önce iki NAND kapısı X = (AB)' ve Y = (AC)' çıkışlarını üretmekte, bu iki çıkış üçüncü bir NAND kapısına girmektedir: F = (XY)'. F'nin ifadesini çıkarıp sadeleştiriniz ve doğruluk tablosunu veriniz. Bu yapının iki düzeyli VE-VEYA devresiyle ilişkisini açıklayınız.
= F = ((AB)'(AC)')' = (AB)'' + (AC)'' (De Morgan) = AB + AC = A(B + C). Tablo (ABC → F): 000 0, 001 0, 010 0, 011 0, 100 0, 101 1, 110 1, 111 1. NAND-NAND yapısı, aynı bağlantılarla kurulmuş AND-OR (çarpımlar toplamı) devresine eşdeğerdir; bu yüzden her SOP ifadesi doğrudan iki düzeyli NAND devresine çevrilebilir. Puanlama: ifade 4, tablo 3, açıklama 3. {{neden: De Morgan, çift tümleyen ve dağılma kurallarıyla sadeleştir}}
> Benzer şekilde NOR-NOR yapısı OR-AND (toplamlar çarpımı) devresine eşdeğerdir.

## zor

? klasik
Bir otomobilde ikaz sesi şu durumlarda çalmalıdır: kontak açık (K = 1) iken emniyet kemeri takılı değilse (E = 0) VEYA kontak kapalı (K = 0) iken farlar açıksa (F = 1). Giriş değişkenleri K, E, F olmak üzere doğruluk tablosunu çıkarınız, çıkış ifadesini sadeleştiriniz ve yalnızca NAND kapılarıyla gerçekleyiniz.
= Z = KE' + K'F. Tablo (K E F → Z): 000 0, 001 1, 010 0, 011 1, 100 1, 101 1, 110 0, 111 0. İfade zaten en sadedir (iki terim, ortak değişken yok). NAND gerçeklemesi: Z = ((KE')' · (K'F)')'. E' ve K' için 2 NAND (tek girişli bağlantı), (KE')' ve (K'F)' için 2 NAND, çıkış için 1 NAND ⇒ toplam 5 NAND. Puanlama: ifade 3, tablo 3, NAND devresi 4. {{neden: Tümleyici, terim ve çıkış katmanlarındaki NAND kapılarını topla}}
> Z, K seçme girişli bir seçici gibidir: K = 1 ⇒ Z = E', K = 0 ⇒ Z = F. {{neden:  ¦ K yerine bir koyarak çıkış ifadesini sadeleştir ¦ K yerine sıfır koyarak çıkış ifadesini sadeleştir}}
