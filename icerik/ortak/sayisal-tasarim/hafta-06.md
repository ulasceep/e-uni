# 6. Hafta: NAND ve NOR ile Gerçekleme

## kolay

? coktan
Bir NOT kapısı yalnızca NAND kapısıyla nasıl elde edilir?
- İki NAND seri bağlanır
* NAND'ın iki girişi birleştirilip aynı sinyal verilir
- NAND'ın bir girişi 0'a bağlanır
- Mümkün değildir
- Üç NAND gerekir
> (xx)' = x'. {{neden: Tekrarlama kuralını kullanarak aynı girişi iki uca bağla}}

? coktan
x · y (AND) işlemi en az kaç NAND kapısıyla gerçeklenir?
- 1
- 3
* 2
- 4
- 5
> NAND + NAND'dan yapılmış NOT.

? coktan
x + y (OR) işlemi en az kaç NAND kapısıyla gerçeklenir?
- 1
- 2
- 4
* 3
- 5
> x', y' için iki NAND ve (x'y')' için bir NAND.

? coktan
İki seviyeli AND-OR (SOP) devresi hangi iki seviyeli devreye doğrudan dönüşür?
- NOR-NOR
- OR-AND
- XOR-XOR
- NAND-NOR
* NAND-NAND
> F = AB + CD = ((AB)'(CD)')'. {{neden: Çift tümleyen alıp içteki toplama De Morgan uygula}}

? coktan
De Morgan kuralına göre NAND kapısı hangisine eşdeğerdir?
* Girişleri terslenmiş OR
- Girişleri terslenmiş AND
- Çıkışı terslenmiş OR
- XOR
- Girişleri terslenmiş NOR
> (xy)' = x' + y'. {{neden: Çarpımın tümleyenine De Morgan kuralını uygula}}

? dy
AND kapısı tek başına evrensel bir kapıdır.
= yanlış
> AND ile NOT işlemi elde edilemez.

? klasik
NAND kapısının evrensel olduğunu NOT, AND ve OR işlemlerini yalnızca NAND ile gerçekleyerek gösteriniz; her biri için kaç kapı gerektiğini belirtiniz.
= NOT: x' = (x · x)' ⇒ 1 NAND. AND: xy = ((xy)')' ⇒ bir NAND ve çıkışında NOT olarak kullanılan bir NAND ⇒ 2 NAND. OR: x + y = (x'y')' (De Morgan) ⇒ x' ve y' için 2 NAND, sonra 1 NAND ⇒ 3 NAND. Her Boole fonksiyonu NOT, AND ve OR ile yazılabildiğinden yalnızca NAND ile de yazılabilir. Puanlama: her işlem 3, sonuç 1. {{neden: Aynı girişi tekrarlayarak tersleme işlemini NAND ile yaz ¦  ¦ Çift tümleyen kuralıyla AND işlemini iki NAND olarak yaz ¦  ¦ De Morgan kuralıyla toplamı girişleri terslenmiş NAND yap ¦ Tersleyiciler ve çıkış kapısı için gereken kapıları say ¦ Toplam kapı sayısını yaz}}
> Aynı gösterim NOR için yapılırsa OR 2, AND 3 kapı gerektirir.

? klasik
NOR kapısının evrensel olduğunu NOT, OR ve AND işlemlerini yalnızca NOR ile gerçekleyerek gösteriniz.
= NOT: x' = (x + x)' ⇒ 1 NOR. OR: x + y = ((x + y)')' ⇒ NOR + NOT olarak kullanılan NOR ⇒ 2 NOR. AND: xy = (x' + y')' ⇒ x' ve y' için 2 NOR, sonra 1 NOR ⇒ 3 NOR. Puanlama: her işlem 3, sonuç 1. {{neden: Aynı girişi tekrarlayarak tersleme işlemini NOR ile yaz ¦  ¦ Çift tümleyen kuralıyla OR işlemini NOR biçiminde yaz ¦ İç ve dış tersleme için gereken kapıları eşleştir ¦  ¦ De Morgan kuralıyla çarpımı girişleri terslenmiş NOR yap ¦ Giriş tersleyicileri ve çıkış kapısını ayrı ayrı say ¦ Toplam kapı sayısını yaz}}
> NAND ve NOR'un rolleri birbirinin dualidir.

? klasik
F = AB + CD fonksiyonunun iki seviyeli NAND-NAND gerçeklemesini Boole cebriyle gerekçelendiriniz ve devreyi tarif ediniz.
= F = ((AB + CD)')' = ((AB)' · (CD)')' (De Morgan). Devre: NAND1(A, B) = (AB)', NAND2(C, D) = (CD)', NAND3(NAND1, NAND2) = F. Toplam 3 adet 2 girişli NAND. Puanlama: cebirsel gerekçe 5, devre 5. {{neden: Çift tümleyen alıp içteki toplama De Morgan uygula ¦ Her NAND terimini bir kapıyla eşleştirip devreyi kur}}
> AND-OR yapısı, tüm kapılar NAND yapılarak korunur.

? klasik
F = AB + C fonksiyonunu yalnızca NAND kapılarıyla gerçekleyiniz. Tek literal terimin (C) nasıl ele alındığını açıklayınız.
= F = ((AB)' · C')'. Devre: NAND1(A, B) = (AB)'; C' için NAND2(C, C) (tersleyici); çıkış NAND3(NAND1, C'). Toplam 3 NAND. Tek literal terim çıkış NAND'ına tümlenmiş olarak girer; çünkü onun için bir giriş NAND'ı olsaydı (C)' üretmesi gerekirdi. Puanlama: ifade 4, devre 4, açıklama 2.
> C' hazırsa 2 NAND yeterlidir.

? klasik
F = (A + B)(C + D) fonksiyonunun iki seviyeli NOR-NOR gerçeklemesini gerekçesiyle tarif ediniz.
= F = ((A + B)(C + D))'' = ((A + B)' + (C + D)')' (De Morgan). Devre: NOR1(A, B), NOR2(C, D), NOR3(NOR1, NOR2) = F. Toplam 3 NOR. Puanlama: cebirsel gerekçe 5, devre 5. {{neden: Çift tümleyen alıp içteki çarpıma De Morgan uygula ¦ Her NOR terimini bir kapıyla eşleştirip devreyi kur}}
> OR-AND (POS) yapısı, tüm kapılar NOR yapılarak korunur.

? klasik
F(A, B, C) = Σm(1, 3, 5, 6, 7) fonksiyonunun en sade SOP biçimini bulunuz ve yalnızca NAND ile gerçekleyiniz.
= K-map: C (1, 3, 5, 7) + AB (6, 7) ⇒ F = C + AB. NAND: F = ((AB)' · C')' ⇒ NAND1(A, B), C' (tümleyen hazır değilse bir NAND tersleyici), NAND çıkış. 2 NAND (C' hazırsa) veya 3 NAND. Puanlama: sadeleştirme 4, NAND devresi 6. {{neden: Haritadaki dörtlü ve ikili grupların terimlerini topla ¦  ¦ Çift tümleyen ve De Morgan ile NAND biçimine çevir}}
> Tek literal C, çıkış NAND'ına C' olarak girer.

## orta

? coktan
F = (A + B')(B + C)(A' + C') fonksiyonunun iki seviyeli NOR-NOR gerçeklemesinde kaç NOR kapısı gerekir (tümleyenler hazır)?
- 3
* 4
- 5
- 6
- 2
> Her toplam terimi için bir NOR + çıkış NOR'u.

? coktan
XOR fonksiyonu en az kaç adet 2 girişli NAND kapısıyla gerçeklenir?
- 2
- 3
* 4
- 5
- 6
> G1 = (AB)', G2 = (A·G1)', G3 = (B·G1)', F = (G2·G3)'. {{neden: Ortak NAND çıkışını kullanarak XOR kapısını dört NAND ile kur}}

? coktan
F(A, B, C) = Σm(1, 3, 5, 6, 7) fonksiyonunun en sade POS biçimi hangisidir (NOR-NOR gerçekleme için)?
- (A + B)(A + C)
- (A + B + C)(B + C)
- C(A + B)
* (A + C)(B + C)
- (A' + C)(B' + C)
> 0'lar: 0, 2, 4.

? coktan
NOR kapısı De Morgan kuralına göre hangisine eşdeğerdir?
- Girişleri terslenmiş OR
- Çıkışı terslenmiş AND
- XNOR
- Girişleri terslenmiş NAND
* Girişleri terslenmiş AND
> (x + y)' = x'y'. {{neden: Toplamın tümleyenine De Morgan kuralını uygula}}

? coktan
SOP biçiminde verilen bir fonksiyonu iki seviyeli NOR-NOR devresiyle gerçeklemek için ilk adım ne olmalıdır?
* Fonksiyonun POS biçimini bulmak
- Doğrudan her AND'i NOR yapmak
- Tüm girişleri terslemek
- XOR kapısı eklemek
- Fonksiyonun dualini almak
> NOR-NOR, OR-AND (POS) yapısının karşılığıdır.

? dy
Bir hattın iki ucundaki iki ters çevirme (kabarcık) birbirini yok eder.
= doğru
> (x')' = x. {{neden: Çift tümleyen kuralını uygula}}

? klasik
F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) fonksiyonunu sadeleştirip iki seviyeli NAND-NAND devresiyle gerçekleyiniz; kapı sayısını ve kapı giriş sayılarını belirtiniz.
= K-map: F = B'C' + CD' + A'BD. NAND-NAND: NAND1(B', C') = (B'C')', NAND2(C, D') = (CD')', NAND3(A', B, D) = (A'BD)', çıkış NAND4(NAND1, NAND2, NAND3). 4 NAND: 2 adet 2 girişli, 1 adet 3 girişli (giriş seviyesi), 1 adet 3 girişli (çıkış). Tümleyenler hazır kabul edilir. Puanlama: sadeleştirme 4, devre 4, sayılar 2.
> Önce en sade SOP bulunmalıdır; aksi hâlde NAND devresi de gereksiz büyük olur.

? klasik
Aynı fonksiyonu (F = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14)) en sade POS biçimine getirip NOR-NOR devresiyle gerçekleyiniz.
= 0'lar: 3, 4, 11, 12, 13, 15. Gruplar: 3, 11 (B = 0, C = 1, D = 1) ⇒ F' terimi B'CD ⇒ (B + C' + D'); 4, 12 (B = 1, C = 0, D = 0) ⇒ BC'D' ⇒ (B' + C + D); 13, 15 (A = 1, B = 1, D = 1) ⇒ ABD ⇒ (A' + B' + D'). F = (B + C' + D')(B' + C + D)(A' + B' + D'). NOR-NOR: 3 adet 3 girişli NOR + 1 adet 3 girişli çıkış NOR = 4 NOR. Puanlama: 0'ların gruplanması 5, POS 2, devre 3. {{neden: Sıfırları listele ve ilk ikili grubu seç ¦ İlk sıfır grubunun sabit değişkenlerini yaz ¦ De Morgan ile toplam terimi yap ve sonraki çifti seç ¦ İkinci sıfır grubunun sabit değişkenlerini yaz ¦ Toplam terimine çevir ve son sıfır çiftini seç ¦ Üçüncü sıfır grubunun sabit değişkenlerini yaz ¦ De Morgan ile toplam terimine dönüştür ¦ Üç toplam terimini çarparak POS biçimini yaz}}
> SOP 7 literal, POS 9 literal: bu fonksiyonda NAND gerçeklemesi daha ucuzdur.

? klasik
XOR fonksiyonunun 4 NAND kapısıyla gerçeklenmesini tarif ediniz ve G1 = (AB)', G2 = (A·G1)', G3 = (B·G1)', F = (G2·G3)' tanımlarından F = A ⊕ B olduğunu cebirsel olarak gösteriniz.
= G2 = (A(AB)')' = (A(A' + B'))' = (AB')' . G3 = (B(A' + B'))' = (A'B)'. F = (G2 · G3)' = ((AB')'(A'B)')' = AB' + A'B (De Morgan) = A ⊕ B. ∎ Puanlama: G2 3, G3 3, F 4. {{neden: De Morgan ve dağılma kuralıyla G2 ifadesini sadeleştir ¦ Aynı adımlarla G3 ifadesini sadeleştir ¦ Çıkışa De Morgan uygula ve XOR tanımına ulaş}}
> G1 paylaşıldığı için A' ve B' için ayrı tersleyici gerekmez.

? klasik
F = A(CD + B) + BC' çok seviyeli devresini yalnızca NAND kapılarıyla gerçekleyiniz; kapı sayısını belirtiniz (B' ve C' hazır).
= N1 = (CD)'. N2 = (N1 · B')' = CD + B (OR seviyesi kabarcıklı OR = NAND; B tümlenmiş girer). N3 = (A · N2)'. N4 = (B · C')'. F = (N3 · N4)' = A(CD + B) + BC'. Toplam 5 NAND. Puanlama: OR seviyesinin dönüştürülmesi 4, diğer kapılar 4, sayı 2. {{neden: İçteki AND kapısını NAND kapısına dönüştür ¦ OR kapısını De Morgan ile NAND yapıp B girişini tersle ¦ Sonraki AND kapısını NAND kapısına çevir ¦ İkinci çarpım terimini NAND ile üret ¦ Çıkış OR kapısını NAND olarak bağlayıp devreyi tamamla}}
> Kabarcık eşleşmeyen girişler (burada B) literal olarak tümlenerek düzeltilir.

? klasik
F(A, B, C) = Σm(0, 2, 4, 5, 6) fonksiyonunu (a) NAND-NAND, (b) NOR-NOR biçiminde gerçekleyiniz; kapı ve literal sayılarını karşılaştırınız.
= (a) SOP: C' + AB' ⇒ F = (C · (AB')')' ⇒ NAND1(A, B') + çıkış NAND(C, NAND1) = 2 NAND (C tek literal, tümlenmiş C' yerine C girer). 3 literal. (b) POS: 0'lar 1, 3, 7 ⇒ (A + C')(B' + C') ⇒ NOR1(A, C'), NOR2(B', C'), çıkış NOR3 = 3 NOR, 4 literal. NAND gerçeklemesi daha ucuzdur. Puanlama: (a) 4, (b) 4, karşılaştırma 2. {{neden: Fonksiyonun en sade SOP ifadesini yaz ¦ De Morgan ile ifadeyi iki seviyeli NAND biçimine çevir ¦ POS için çıkışın sıfır olduğu hücreleri belirle ¦ Sıfır gruplarının tümleyenini alarak POS biçimini kur ¦ POS terimlerini iki seviyeli NOR devresine eşleştir}}
> Tek literal C', çıkış NAND'ına tümlenerek (C) girer.

? klasik
AND-OR-INVERT (AOI) yapısını açıklayınız. F = (AB + CD)' fonksiyonunu tek bir AOI kapısıyla ve ayrı kapılarla gerçeklemeyi karşılaştırınız.
= AOI: çarpım terimlerinin toplamının tersini veren tek bir bileşik kapı (CMOS'ta tek katta yapılır). F = (AB + CD)' ⇒ 1 AOI22 kapısı. Ayrı kapılarla: 2 AND + 1 NOR = 3 kapı; veya F = (AB)' · (CD)' olduğundan 2 NAND + 1 AND = 3 kapı. AOI daha az alan ve gecikme sağlar. Puanlama: tanım 4, gerçeklemeler 4, karşılaştırma 2. {{neden:  ¦ İki çarpımlı toplamın tümleyenini tek AOI kapısıyla eşleştir ¦ Çarpımlar için AND ve dış toplam tümleyeni için NOR kullan ¦ De Morgan uygulayarak alternatifi NAND ve AND ile kur}}
> F' bir SOP ise F, AOI ile tek seviyede gerçeklenir.

? klasik
Bir devre üç seviyeden oluşmaktadır: G1 = OR(A, B), G2 = AND(G1, C), F = OR(G2, D). Devreyi yalnızca NOR kapılarıyla gerçekleyiniz.
= F = (A + B)C + D. NOR ile: N1 = (A + B)' . AND seviyesi NOR'la "girişleri terslenmiş AND" olarak yazılır: G2 = (A + B)C = ((A + B)' + C')' = NOR(N1, C') = N2. OR seviyesi: F = N2 + D = ((N2 + D)')' ⇒ N3 = NOR(N2, D), N4 = NOR(N3, N3) = F. Toplam 4 NOR (C' hazır). Puanlama: N1-N2 5, çıkış seviyesi 3, sayı 2. {{neden: Çift tümleyen kuralıyla çıkışı NOR biçimine hazırla ¦ Çıkış için bir NOR ve bir tersleyici NOR ekle}}
> Çıkış OR olduğundan NOR çıkışının bir kez daha terslenmesi gerekir.

## zor

? coktan
F(A, B, C, D) = Σm(0, 2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15) fonksiyonu en az kaç 2 girişli NAND ile gerçeklenir (tümleyenler hazır değil)?
- 1
* 2
- 3
- 4
- 5
> F = A + D' = (A'D)' ⇒ A' için 1 NAND, (A'D)' için 1 NAND. {{neden: Sadeleştirilen ifadeye De Morgan uygulayarak NAND biçimine çevir ¦ Tersleyici ve çıkış kapısı için gereken NAND sayısını belirle}}

? coktan
Yalnızca 2 girişli NOR kapılarıyla 3 girişli bir NOR (A + B + C)' en az kaç kapıyla kurulur?
- 2
- 4
* 3
- 5
- 1
> (A + B) için NOR + NOT (2 kapı), sonra NOR(A + B, C) (1 kapı).

? coktan
F = A ⊕ B ⊕ C en az kaç adet 2 girişli NAND kapısıyla gerçeklenir?
- 4
- 6
- 10
* 8
- 12
> Her XOR 4 NAND; iki XOR zincirlenir.

? coktan
Bir devrede tüm AND kapıları NAND, tüm OR kapıları NOR ile değiştirildi. Bu yöntem için hangisi doğrudur?
- Her zaman aynı fonksiyonu verir
- Yalnızca SOP devrelerde doğrudur
- Yalnızca POS devrelerde doğrudur
- Devre her zaman sabit 1 olur
* Genelde farklı fonksiyon verir; kabarcıkların eşleştirilmesi gerekir
> NAND-NAND dönüşümünde OR seviyesi de NAND olmalıdır.

? coktan
F(A, B, C) = Σm(1, 2, 3, 5, 7) fonksiyonunun NAND-NAND gerçeklemesi için en sade SOP hangisidir?
* C + A'B
- C + AB'
- A'C + BC
- A + C
- B + C
> 1, 3, 5, 7 ⇒ C; 2, 3 ⇒ A'B.

? dy
İki seviyeli bir NAND-NAND devresinde, giriş seviyesindeki NAND'lardan birinin tek girişi varsa bu kapı bir tersleyici gibi çalışır ve çıkış NAND'ına ilgili literalin tümleyenini verir.
= doğru
> Tek literal terimler bu şekilde ele alınır.

? klasik
F(A, B, C, D) = Σm(0, 2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15) fonksiyonunu sadeleştiriniz; tümleyenlerin hazır olmadığı durumda en az sayıda 2 girişli NAND ile gerçekleyiniz.
= K-map: A = 1 satırları (8–15) ⇒ A; D = 0 sütunları (0, 2, 4, 6, 8, 10, 12, 14) ⇒ D'. F = A + D'. F = (A'D)' (De Morgan) ⇒ A' = NAND(A, A), F = NAND(A', D). Toplam 2 NAND. Puanlama: sadeleştirme 4, De Morgan 3, devre 3. {{neden: Alt yarıdaki sekiz hücreyi grupla ¦ İlk terimi yaz ve kenar sütunlarını grupla ¦ İkinci sekizli grubun sabit değişkenini yaz ¦ İki grup terimini topla ¦ De Morgan kuralıyla ifadeyi tek NAND biçimine çevir ¦ Önce A'yı tersle sonra çıkış NAND kapısına bağla}}
> İki seviyeli kuralı uygulanırsa A ve D' tek literal olduğundan çıkış NAND'ına A' ve D girer: aynı sonuç.

? klasik
F = A ⊕ B ⊕ C fonksiyonunu (a) iki adet XOR ile, (b) yalnızca 2 girişli NAND ile gerçeklemek için gereken kapı sayılarını bulunuz. NAND gerçeklemesini kısaca tarif ediniz.
= (a) 2 XOR: (A ⊕ B) ⊕ C. (b) Her XOR 4 NAND: X = A ⊕ B (4 NAND), F = X ⊕ C (4 NAND) ⇒ 8 NAND. Tarif: G1 = (AB)', G2 = (A·G1)', G3 = (B·G1)', X = (G2·G3)'; aynı yapı X ve C ile tekrarlanır. Puanlama: (a) 2, (b) kapı sayısı 4, tarif 4. {{neden: İki XOR bloğunu dörder NAND kapısıyla değiştir ¦ İki bloğun kapı sayılarını topla ¦ Dört NAND'lık XOR yapısını art arda iki kez kur}}
> İki seviyeli NAND-NAND (SOP: 4 terim) ile 4 adet 3 girişli + 1 adet 4 girişli NAND = 5 kapı gerekirdi, ama tersleyiciler hariçtir.

? klasik
Bir devrede F = (A + B)'C + (BD)' ifadesi gerçeklenecektir. İfadeyi sadeleştirip yalnızca NAND kapılarıyla devreyi kurunuz.
= (A + B)' = A'B'. (BD)' = B' + D'. F = A'B'C + B' + D' = B' + D' (yutma: B' + A'B'C = B'). F = (BD)' ⇒ tek bir NAND(B, D). Puanlama: De Morgan 3, sadeleştirme 4, devre 3. {{neden: İlk terime De Morgan kuralını uygula ¦ İkinci terime De Morgan kuralını uygula ¦ Sonuçları birleştirip yutma kuralıyla sadeleştir ¦ De Morgan ile ifadeyi tek NAND biçimine çevir ¦ İfadeyi tek NAND kapısıyla eşleştir}}
> Gerçeklemeden önce sadeleştirme, devreyi tek kapıya indirmiştir.

? klasik
Kabarcık itme (bubble pushing) yöntemini açıklayınız. F = ((A + B)' + (C' + D)')' ifadesini kabarcık itmeyle iki seviyeli AND-OR / OR-AND biçimine dönüştürünüz.
= Kabarcık itme: bir kapının çıkışındaki tersleme, De Morgan ile kapının türünü (AND ↔ OR) değiştirip kabarcığı girişlere taşır; bir hattın iki ucundaki kabarcıklar sadeleşir. F = ((A + B)' + (C' + D)')' = (A + B)'' · (C' + D)'' = (A + B)(C' + D) ⇒ OR-AND (POS) biçimi, yani NOR-NOR devresidir. SOP: AC' + AD + BC' + BD. Puanlama: yöntem 4, POS dönüşüm 4, SOP 2. {{neden: Dış tümleyeni De Morgan ile içeri itip çift tümleyenleri yok et ¦ Elde edilen biçimin karşılık geldiği kapı yapısını adlandır}}
> NOR-NOR devresi = OR-AND devresi.

? klasik
Bir tasarımcı yalnızca 2 girişli NAND kapısı içeren 7400 entegrelerine sahiptir (her entegrede 4 kapı). F = AB' + A'B + C fonksiyonu için kaç entegre gerektiğini bulunuz (A', B', C' hazır değil).
= F = (A ⊕ B) + C. X = A ⊕ B için 4 NAND gerekir. OR için F = (X' · C')' yazılır: X' = NAND(X, X) (1 kapı), C' = NAND(C, C) (1 kapı), çıkış NAND(X', C') (1 kapı). Toplam 4 + 3 = 7 NAND ⇒ 2 adet 7400 (8 kapı, biri boşta). Puanlama: ifade 3, kapı sayısı 5, entegre sayısı 2. {{neden: XOR ve OR bloklarının kapı sayılarını topla ¦ Toplam kapı sayısını entegre başına kapasiteye bölüp yukarı yuvarla}}
> 3 girişli NAND olsaydı F = (G2 · G3 · C')' ile 6 kapı yeterdi.

? klasik
F(A, B, C, D) = Σm(1, 3, 4, 6, 9, 11, 12, 14) fonksiyonunu sadeleştiriniz ve (a) NAND-NAND, (b) XOR kullanılarak gerçekleyiniz.
= K-map: 1, 3, 9, 11 (B = 0, D = 1) ⇒ B'D; 4, 6, 12, 14 (B = 1, D = 0) ⇒ BD'. F = B'D + BD' = B ⊕ D. (a) NAND-NAND: NAND1(B', D), NAND2(B, D'), çıkış NAND3 ⇒ 3 NAND (tümleyenler hazırsa) veya 4 NAND'lık XOR yapısı. (b) Tek bir XOR(B, D). Puanlama: sadeleştirme 4, (a) 4, (b) 2. {{neden: İlk dört komşu hücreyi grupla ¦ İlk terimi yaz ve ikinci dörtlü grubu seç ¦ İkinci dörtlü grubun sabit değişkenlerini yaz ¦ Terimleri toplayıp XOR özdeşliğiyle yaz ¦ SOP biçimini doğrudan iki seviyeli NAND devresine çevir ¦ Tümleyenlerin hazır olma durumuna göre kapı sayısını belirt}}
> A ve C fonksiyonu etkilemez.

## kolay

? klasik
F(A, B, C) = Σm(1, 2, 3, 5, 7) fonksiyonunu sadeleştiriniz ve hem NAND-NAND hem NOR-NOR devresiyle gerçekleyiniz (tümleyenler hazır).
= SOP: 1, 3, 5, 7 ⇒ C; 2, 3 ⇒ A'B ⇒ F = C + A'B. NAND-NAND: NAND1(A', B), çıkış NAND(NAND1, C') ⇒ 2 NAND. POS: 0'lar 0, 4, 6 ⇒ 0, 4 (B = 0, C = 0) ⇒ (B + C); 4, 6 (A = 1, C = 0) ⇒ (A' + C) ⇒ F = (B + C)(A' + C). NOR-NOR: NOR1(B, C), NOR2(A', C), çıkış NOR3 ⇒ 3 NOR. Puanlama: SOP 3, NAND 2, POS 3, NOR 2. {{neden: Dörtlü sütun grubunu seç ¦ İlk terimi yaz ve kalan hücreyi eşleştir ¦ İkili grubun sabit değişkenlerini yaz ¦ Terimleri toplayarak SOP ifadesini yaz ¦ SOP biçimini iki seviyeli NAND devresine dönüştür ¦  ¦ Sıfır değerli hücreleri belirle ¦ İlk iki sıfır hücresini grupla ¦ İlk toplam terimini yaz ve ikinci sıfır çiftini seç ¦ İkinci sıfır grubunu De Morgan ile toplam terimi yap ¦ Toplam terimlerini çarparak POS ifadesini yaz ¦ POS biçimini iki seviyeli NOR devresine dönüştür ¦ }}
> Bu fonksiyon için NAND gerçeklemesi daha ucuzdur.
