# 7. Hafta: Kombinasyonel Devre Tasarımı

## kolay

? coktan
Kombinasyonel devrenin tanımlayıcı özelliği hangisidir?
- Çıkışlar önceki girişlere de bağlıdır
* Çıkışlar yalnızca o anki girişlere bağlıdır
- Saat sinyali gerektirir
- Flip-flop içerir
- Yalnızca NAND kapılarından oluşur
> Kombinasyonel devrelerde bellek yoktur.

? coktan
BCD'den Excess-3 koduna dönüştürücüde en az anlamlı çıkış biti z için en sade ifade hangisidir?
- D
- C ⊕ D
* D'
- CD
- C'D'
> Bir sayıya 3 eklenince son bit terslenir.

? coktan
4 bitlik ikili sayıdan (B₃B₂B₁B₀) Gray koduna dönüştürücüde G₁ çıkışı hangisidir?
- B₁
- B₃ ⊕ B₁
- B₁ ⊕ B₀
* B₂ ⊕ B₁
- B₂B₁
> Gᵢ = Bᵢ₊₁ ⊕ Bᵢ. {{neden: İkili-Gray dönüşüm kuralını ilgili bit indisine uygula}}

? coktan
BCD girişli (ABCD) bir devrede geçersiz girişleri (10–15) sezen fonksiyon hangisidir?
- A + B + C
- AB'C'
- A'BC
- ABCD
* AB + AC
> 1010–1111: A = 1 ve (B = 1 veya C = 1).

? coktan
Kombinasyonel tasarımda "oluşmayacak giriş" kombinasyonları doğruluk tablosunda nasıl gösterilir?
* Önemsiz (d / X) olarak
- 0 olarak
- 1 olarak
- Tablodan çıkarılır
- Negatif olarak
> K-map'te işe yarıyorsa kullanılır.

? dy
Bir kombinasyonel devrenin analizinde girişten çıkışa doğru her kapının çıkış ifadesi sırayla yazılır.
= doğru
> Ara çıkışlara ad vermek analizi kolaylaştırır.

? klasik
Kombinasyonel devre tasarımının adımlarını sırasıyla yazınız ve her adımda ne yapıldığını kısaca açıklayınız.
= (1) Problem tanımı: giriş ve çıkışların sayısı, adlandırılması. (2) Doğruluk tablosu: tüm giriş kombinasyonları için çıkışlar; oluşmayacak girişler d. (3) Sadeleştirme: her çıkış için K-map (d'ler dahil). (4) Gerçekleme: kapı devresi, ortak terimlerin paylaşılması, istenirse NAND/NOR dönüşümü. (5) Doğrulama: örnek girişlerle kontrol veya simülasyon. Puanlama: her adım 2.
> Analiz bu adımların tersidir: devreden ifadeye ve sözel yoruma.

? klasik
4 bitlik ikili sayıyı Gray koduna dönüştüren devreyi tasarlayınız. Çıkış ifadelerini yazınız ve 1011 girişi için çıkışı hesaplayınız.
= G₃ = B₃, G₂ = B₃ ⊕ B₂, G₁ = B₂ ⊕ B₁, G₀ = B₁ ⊕ B₀ ⇒ 3 adet XOR kapısı. 1011: G₃ = 1, G₂ = 1 ⊕ 0 = 1, G₁ = 0 ⊕ 1 = 1, G₀ = 1 ⊕ 1 = 0 ⇒ 1110. Puanlama: ifadeler 6, hesap 4. {{neden: En anlamlı biti koru ve komşu bitleri XOR işlemine sok ¦ Gereken XOR kapısı sayısını belirle ¦ Verilen giriş bitlerini dönüşüm ifadelerinde yerine koy ¦ Çıkış bitlerini sırayla birleştir}}
> Kontrol: 11'in Gray kodu 1110'dur.

? klasik
BCD girişli (ABCD) bir devre, girişin geçersiz (10–15) olup olmadığını sezecektir. Doğruluk tablosunu kurup K-map ile en sade ifadeyi bulunuz ve devreyi çiziniz.
= Çıkış 1: 10 (1010), 11 (1011), 12 (1100), 13 (1101), 14 (1110), 15 (1111). K-map: 12–15 (AB) ve 10, 11, 14, 15 (AC) ⇒ F = AB + AC = A(B + C). Devre: 1 OR (B + C) + 1 AND (A ile) ⇒ 2 kapı. Puanlama: tablo 3, sadeleştirme 4, devre 3. {{neden: Geçersiz durumları iki dörtlü grupta topla ¦ Grup terimlerini toplayıp A ortak parantezine al ¦ Parantez içi için OR ve çarpım için AND kapısı kullan ¦ }}
> 8 ve 9 (100x) geçerli olduğu için A tek başına yeterli değildir.

? klasik
3 bitlik bir sayının (ABC) karesini veren devrenin çıkış bitlerini (P₅…P₀) bulunuz.
= Kareler: 0, 1, 4, 9, 16, 25, 36, 49. P₀: tek kareler (giriş tekse) ⇒ P₀ = C. P₁: hiçbir karede 1 değil ⇒ P₁ = 0. P₂: 4 (2), 36 (6) ⇒ P₂ = BC'. P₃: 9 (3), 25 (5) ⇒ P₃ = A'BC + AB'C = C(A ⊕ B). P₄: 16 (4), 25 (5), 49 (7) ⇒ P₄ = AB' + AC. P₅: 36 (6), 49 (7) ⇒ P₅ = AB. Puanlama: her çıkış yaklaşık 1,7. {{neden: Olası kareleri listele ve en düşük biti incele ¦ İlk çıkışı yaz ve ikinci bitin hep sıfır olduğunu gör ¦  ¦ İlgili bitin bir olduğu girişleri belirle ¦ Bu girişlerin ortak bitlerinden terimi yaz ¦ Bu bitin bir olduğu girişleri seç ¦ Minterimleri topla ve C parantezinde XOR olarak yaz ¦ Beşinci bitin bir olduğu durumları belirle ¦ Durumları gruplayıp en sade ifadeyi yaz ¦ En anlamlı bitin bir olduğu girişleri seç ¦ İki girişin ortak bitlerini çarpım olarak yaz}}
> Tek sayıların karesi 8k + 1 biçiminde olduğundan P₁ hep 0'dır.

? klasik
Üç kişilik bir jüride (A, B, C) oy çokluğuyla karar verilmektedir. Çıkış M, en az iki üye "evet" (1) dediğinde 1 olsun. Doğruluk tablosunu, en sade ifadeyi ve NAND-NAND gerçeklemesini yazınız.
= M = 1: 011, 101, 110, 111 ⇒ Σm(3, 5, 6, 7). K-map: M = AB + AC + BC. NAND-NAND: NAND1(A, B), NAND2(A, C), NAND3(B, C), çıkış NAND4 (3 girişli) ⇒ 4 NAND. Puanlama: tablo 3, sadeleştirme 4, NAND devresi 3. {{neden: En az iki bir içeren giriş kombinasyonlarını listele ¦ İkili kombinasyonları onluk minterim indisine çevir ¦ Üç ikili grup kurarak en sade ifadeyi yaz ¦ SOP ifadesini iki seviyeli NAND devresine dönüştür ¦ }}
> Aynı fonksiyon tam toplayıcının elde çıkışıdır.

? klasik
Bir devrede T1 = AB, T2 = A'C, T3 = BC ve F = T1 + T2 + T3'tür. Devreyi analiz ederek F'nin en sade ifadesini bulunuz. T3 kapısı neden devrede olabilir?
= F = AB + A'C + BC = AB + A'C (uzlaşma teoremi; BC gereksiz). Fonksiyonel olarak T3 gereksizdir. Ancak B = C = 1 iken A değişirken oluşabilecek geçici 0 darbesini (static-1 hazard) önlemek için tasarımcı bilerek eklemiş olabilir. Puanlama: ifade 3, sadeleştirme 4, yorum 3. {{neden: Uzlaşma teoremini uygulayarak gereksiz BC terimini ele}}
> Mantıksal olarak gereksiz bir terim zamanlama açısından gerekli olabilir.

## orta

? coktan
BCD → Excess-3 dönüştürücüde y çıkışının (önemsiz durumlar kullanılarak) en sade ifadesi hangisidir?
- C ⊕ D
* CD + C'D'
- C + D
- B'C + BD
- C'D
> y = (C ⊕ D)'. {{neden: İki alt bitin XNOR özdeşliğini kullan}}

? coktan
BCD → Excess-3 dönüştürücüde en anlamlı çıkış w için en sade ifade hangisidir?
- A + B
- AB + CD
* A + BC + BD
- A + BCD
- BC + BD
> w = 1: girişler 5–9.

? coktan
2 bitlik çarpıcıda (A₁A₀ × B₁B₀) en anlamlı çarpım biti P₃ hangisidir?
- A₁B₁
- A₁ ⊕ B₁
- A₁B₁ + A₀B₀
* A₁A₀B₁B₀
- A₀B₀
> Yalnızca 3 × 3 = 9 = 1001'de P₃ = 1.

? coktan
7 parçalı göstergede (ortak katotlu, BCD girişli, d(10–15)) e parçası 0, 2, 6, 8 rakamlarında yanar. En sade ifadesi hangisidir?
- B'D'
- CD' + BD'
- D'
- A + CD'
* B'D' + CD'
> 0, 2, 8 (+ d 10) ⇒ B'D'; 2, 6 (+ d 10, 14) ⇒ CD'.

? coktan
BCD rakamın 9'a tümleyenini (9 − x) veren devrede en az anlamlı çıkış biti hangisidir?
* D'
- D
- C ⊕ D
- A + D
- CD
> 9 − x: x çiftse tek, tekse çift.

? dy
Çok çıkışlı bir kombinasyonel devrede çıkışlar arasında ortak terimlerin paylaşılması toplam kapı sayısını azaltabilir.
= doğru
> Excess-3 dönüştürücüde (C + D) terimi w ve x çıkışlarında paylaşılır.

? klasik
BCD'den Excess-3 koduna dönüştürücüyü tasarlayınız: doğruluk tablosunu yazınız ve d(10–15) kullanarak dört çıkışın (w, x, y, z) en sade ifadelerini bulunuz.
= Tablo: 0 → 0011, 1 → 0100, 2 → 0101, 3 → 0110, 4 → 0111, 5 → 1000, 6 → 1001, 7 → 1010, 8 → 1011, 9 → 1100. w = Σm(5, 6, 7, 8, 9) + d ⇒ A + BC + BD. x = Σm(1, 2, 3, 4, 9) + d ⇒ B'C + B'D + BC'D'. y = Σm(0, 3, 4, 7, 8) + d ⇒ CD + C'D'. z = Σm(0, 2, 4, 6, 8) + d ⇒ D'. Puanlama: tablo 2, her çıkış 2. {{neden: Her rakama üç ekleyip ilk çıkışın minterimlerini çıkar ¦ Önemsizlerle K-map sadeleştirmesi uygula ¦ İkinci çıkışın bir olduğu minterimleri tablodan al ¦ Önemsizlerle K-map sadeleştirmesi uygula ¦ Üçüncü çıkışın minterimlerini tablodan al ¦ Önemsizlerle K-map sadeleştirmesi uygula ¦ Son çıkışın minterimlerini tablodan al ¦ Çift girişlerde bir veren terimi sadeleştir}}
> Kontrol: 6 = 0110 ⇒ w = 0 + 1 + 0 = 1, x = 0 + 0 + 0 = 0, y = 0 + 0 = 0, z = 1 ⇒ 1001 ✓. {{neden: Doğrulama için bir BCD rakamını ikili yaz ¦ Giriş bitlerini dört çıkış ifadesinde yerine koy ¦ Çıkışın altı artı üç verdiğini doğrula}}

? klasik
BCD → Excess-3 dönüştürücünün w ve x çıkışlarını (C + D) ortak terimini kullanarak yeniden yazınız; ortak terim kullanımının kapı sayısına etkisini açıklayınız.
= w = A + BC + BD = A + B(C + D). x = B'C + B'D + BC'D' = B'(C + D) + B(C + D)' = B ⊕ (C + D). T = C + D bir OR kapısıyla bir kez üretilir. w: 1 AND (B·T) + 1 OR (A + ·); x: 1 XOR (B, T). Toplam (w ve x için) 4 kapı; ayrı ayrı iki seviyeli gerçeklemede w için 2 AND + 1 OR, x için 3 AND + 1 OR (+ NOT) = 7 kapı. Puanlama: yeniden yazım 5, kapı karşılaştırması 5. {{neden: Son iki terimi B ortak parantezine al ¦ Ortak parantez ve De Morgan ile XOR biçimine getir}}
> C'D' = (C + D)' olduğundan x, XOR ile ifade edilebilir.

? klasik
2 bitlik iki sayıyı (A₁A₀ ve B₁B₀) çarpan devreyi tasarlayınız. Çarpım bitlerinin ifadelerini yazınız ve yarım toplayıcılarla nasıl kurulacağını açıklayınız.
= Kısmi çarpımlar: A₀B₀, A₁B₀, A₀B₁, A₁B₁. P₀ = A₀B₀. P₁ = A₁B₀ ⊕ A₀B₁ (1. yarım toplayıcının toplamı), elde C₁ = A₁B₀ · A₀B₁. P₂ = A₁B₁ ⊕ C₁ (2. yarım toplayıcının toplamı), P₃ = A₁B₁ · C₁ (elde). Devre: 4 AND + 2 yarım toplayıcı. Kontrol: 3 × 3: kısmi çarpımlar hepsi 1 ⇒ P₀ = 1, P₁ = 0, C₁ = 1, P₂ = 1 ⊕ 1 = 0, P₃ = 1 ⇒ 1001 = 9 ✓. Puanlama: kısmi çarpımlar 2, ifadeler 5, kontrol 3. {{neden: En düşük basamak için ilk kısmi çarpımı doğrudan al ¦ Orta basamaktaki iki kısmi çarpımı yarım toplayıcıyla topla ¦ Son kısmi çarpım ile eldeyi ikinci yarım toplayıcıya ver ¦ En büyük iki bitlik girişlerle doğrulama yap ¦ Kısmi çarpımları çıkış ifadelerinde yerine koy ¦ İkili sonucun beklenen çarpımla uyuştuğunu doğrula}}
> P₃ = A₁B₁A₁B₀A₀B₁ = A₁A₀B₁B₀ ile K-map sonucu uyuşur. {{neden: Tekrarlama kuralıyla aynı değişkenleri sadeleştirip sonucu doğrula}}

? klasik
BCD rakamın 9'a tümleyenini (9 − x) veren devreyi tasarlayınız; d(10–15) kullanarak dört çıkışı sadeleştiriniz.
= x = ABCD, y = 9 − x = Y₃Y₂Y₁Y₀. Y₃ = 1: x = 0, 1 ⇒ A'B'C'. Y₂ = 1: x = 2, 3, 4, 5 ⇒ B'C + BC' = B ⊕ C. Y₁ = 1: x = 2, 3, 6, 7 ⇒ C. Y₀ = 1: x = 0, 2, 4, 6, 8 ⇒ D'. Kontrol: x = 7 (0111) ⇒ Y₃ = 0, Y₂ = 1 ⊕ 1 = 0, Y₁ = 1, Y₀ = 0 ⇒ 0010 = 2 ✓. Puanlama: her çıkış 2, kontrol 2. {{neden: Giriş ve dokuzdan fark çıkış bitlerini tanımla ¦ En anlamlı çıkışın bir olduğu girişleri belirle ¦ Önemsizlerle K-map sadeleştirmesi uygula ¦ İkinci çıkışın bir olduğu girişleri belirle ¦ İkinci çıkışı sadeleştir ve üçüncünün girişlerini listele ¦ Üçüncü çıkışı sadeleştir ve son çıkışın girişlerini listele ¦ Çift girişler için son çıkışı sadeleştir ¦ Doğrulama için bir BCD rakamını ikili yaz ¦ Giriş bitlerini çıkış ifadelerinde yerine koy ¦ Çıkışın dokuz eksi yedi verdiğini doğrula}}
> 9'a tümleyen BCD çıkarma devrelerinde kullanılır.

? klasik
İki bitlik sayılar A = A₁A₀ ve B = B₁B₀ için A > B olduğunda G = 1 veren devreyi tasarlayınız.
= Σm (indis A₁A₀B₁B₀): 4, 8, 9, 12, 13, 14. K-map: A₁B₁' (8, 9, 12, 13), A₀B₁'B₀' (4, 12), A₁A₀B₀' (12, 14). G = A₁B₁' + A₀B₁'B₀' + A₁A₀B₀'. Kontrol: A = 3, B = 2 (1110 = 14) ⇒ 0 + 0 + 1 = 1 ✓; A = 1, B = 1 (0101 = 5) ⇒ 0 ✓. Puanlama: tablo 3, sadeleştirme 5, kontrol 2. {{neden: K-map gruplarından elde edilen terimleri toplayarak sade ifadeyi yaz ¦ Doğrulama için koşulu sağlayan bir sayı çiftini ikili biçimde yaz ¦ Bit değerlerini G ifadesinde yerine koyarak çıkışı doğrula ¦ Eşit sayı çiftiyle sıfır çıkış koşulunu test et ¦ Tüm terimler sıfır olduğundan G çıkışının sıfır kaldığını doğrula}}
> 8. haftada bu devre büyüklük karşılaştırıcı olarak genelleştirilecektir.

? klasik
7 parçalı ortak katotlu gösterge için BCD girişten (ABCD) a ve c parçalarını süren ifadeleri d(10–15) kullanarak bulunuz. a parçası 0, 2, 3, 5, 6, 7, 8, 9; c parçası 2 dışındaki tüm rakamlarda yanar.
= a = Σm(0, 2, 3, 5, 6, 7, 8, 9) + d ⇒ A (8, 9 + d) + C (2, 3, 6, 7 + d) + BD (5, 7 + d 13, 15) + B'D' (0, 2, 8 + d 10) ⇒ a = A + C + BD + B'D'. c = Σm(0, 1, 3, 4, 5, 6, 7, 8, 9) + d ⇒ c = B + C' + D (yalnızca 2 = 0010 sıfırdır: B = 0, C = 1, D = 0). Puanlama: a 6, c 4. {{neden: Verilen yanan rakamları minterim toplamı ve önemsiz durumlarla yaz ¦ Önemsiz durumları kullanarak K-map üzerinde en büyük grupları oluştur ¦ Gruplardan çıkan çarpım terimlerini toplayarak a ifadesini yaz ¦ c parçasının yandığı rakamları minterim ve önemsiz durumlarla listele ¦ Tek sıfır hücresinin tümleyenini De Morgan kuralıyla yaz}}
> c için 0'ın tek olduğunu görmek POS bakışıyla kolaydır: c' = B'CD'.

? klasik
Bir güvenlik sisteminde S (sistem kurulu), K (kapı açık), W (pencere açık) ve N (gece) sinyalleri vardır. Alarm, sistem kuruluyken pencere açılırsa veya gece kapı açılırsa çalmalıdır. Alarm ifadesini yazınız, sadeleştiriniz ve kapı sayısını belirtiniz.
= Alarm = SW + SKN = S(W + KN). Devre: AND(K, N), OR(W, ·), AND(S, ·) ⇒ 3 kapı (2 girişli). İki seviyeli SOP: SW + SKN ⇒ 2 AND (2 ve 3 girişli) + 1 OR. Puanlama: ifade 4, sadeleştirme 3, kapı sayısı 3. {{neden: Koşulları mantık ifadesine döküp ortak S çarpanını paranteze al ¦ Sadeleştirilmiş ifadedeki işlemleri içten dışa kapılara dönüştür ¦ Kullanılan kapıları sayarak toplam donanım gereksinimini belirle ¦ Parantezsiz çarpımların toplamı biçimini doğrudan ele al ¦ Her çarpım terimi için AND, toplam için OR kapısı say}}
> Sözel ifadedeki "kuruluyken" koşulu her iki duruma da uygulanır.

## zor

? coktan
4 bitlik bir sayı (ABCD) asal ise F = 1 olan devre için en sade SOP kaç terim içerir?
- 2
* 4
- 3
- 5
- 6
> Asallar 2, 3, 5, 7, 11, 13; en sade biçim 4 terim içerir.

? coktan
7 parçalı göstergede (BCD, d(10–15)) b parçası 5 ve 6 dışındaki tüm rakamlarda yanar. En sade ifadesi hangisidir?
- B' + CD
- B + C'D'
* B' + C'D' + CD
- A + B'
- B' + C ⊕ D
> b' = BC'D + BCD' ⇒ b = B' + (C ⊕ D)'. {{neden: b parçasının yanmadığı iki rakamın minterimlerini önemsizlerle sadeleştir ¦ De Morgan kuralıyla b' ifadesinin tümleyenini alıp XOR biçiminde yaz}}

? coktan
Excess-3 kodundan BCD'ye dönüştürücüde (geçersiz girişler 0, 1, 2, 13, 14, 15 önemsiz) en az anlamlı çıkış hangisidir?
- D
- C ⊕ D
- C'D'
* D'
- A + D
> 3 çıkarmak son biti tersler.

? coktan
2 bitlik çarpıcıda P₂ çıkışının en sade SOP ifadesi hangisidir?
- A₁B₁
- A₁B₁ ⊕ A₀B₀
- A₁A₀B₁
- A₁B₁B₀
* A₁A₀'B₁ + A₁B₁B₀'
> P₂ = 1: 2 × 2 = 4, 2 × 3 = 6, 3 × 2 = 6. {{neden: Çarpım sonucunda P₂ bitinin bir olduğu giriş çiftlerini belirle}}

? coktan
İkili → Gray dönüştürücü 3 XOR ile yapılırken Gray → ikili dönüştürücünün gecikmesi neden daha büyüktür?
* Çıkışlar zincirleme hesaplandığı için (Bᵢ = Bᵢ₊₁ ⊕ Gᵢ)
- Daha fazla kapı gerektirdiği için
- AND kapıları gerektiği için
- Saat sinyali gerektiği için
- Daha fazla giriş gerektiği için
> B₀ için 3 XOR gecikmesi birikir.

? dy
Bir kombinasyonel devrede çıkışlardan biri girişlerden birine geri beslenirse devre artık kombinasyonel değildir.
= doğru
> Geri besleme bellek (ardışıl davranış) oluşturabilir.

? klasik
4 bitlik bir sayı (ABCD, A en anlamlı) asal ise F = 1 olan devreyi tasarlayınız; tüm asal implikantları ve en sade SOP biçimini bulunuz.
= Asallar: 2, 3, 5, 7, 11, 13 ⇒ F = Σm(2, 3, 5, 7, 11, 13). Asal implikantlar: A'B'C (2, 3), A'CD (3, 7), B'CD (3, 11), A'BD (5, 7), BC'D (5, 13). Esas: A'B'C (m2), B'CD (m11), BC'D (m13). Kalan m7: A'CD veya A'BD. F = A'B'C + B'CD + BC'D + A'CD (veya … + A'BD). 4 terim, 12 literal. Puanlama: asal implikantlar 4, esaslar 3, sonuç 3. {{neden: Dört bitlik aralıktaki tüm asal sayıları belirle ¦ Asal sayıları fonksiyonun minterim toplamı biçiminde yaz}}
> m7 iki farklı asal implikantla kapsanabildiği için iki en sade çözüm vardır.

? klasik
Excess-3 kodundan BCD'ye dönüştürücüyü tasarlayınız (giriş ABCD, geçersiz girişler 0000, 0001, 0010, 1101, 1110, 1111 önemsiz). Dört çıkışın en sade ifadelerini bulunuz.
= Giriş 3–12 ⇒ çıkış 0–9. Y₃ = 1: giriş 11, 12 ⇒ AB + ACD. Y₂ = 1: giriş 7, 8, 9, 10 ⇒ B'C' + B'D' + BCD. Y₁ = 1: giriş 5, 6, 9, 10 ⇒ C'D + CD' = C ⊕ D. Y₀ = 1: giriş 4, 6, 8, 10, 12 ⇒ D'. Kontrol: giriş 1001 (A = 1, B = 0, C = 0, D = 1) ⇒ Y₃ = 0, Y₂ = B'C' = 1, Y₁ = C ⊕ D = 1, Y₀ = D' = 0 ⇒ 0110 = 6 ✓ (9 − 3). Puanlama: her çıkış 2, kontrol 2. {{neden: Geçerli Excess-3 kodlarının onlu aralığını belirle ¦ Y₃ bitinin bir olduğu geçerli Excess-3 girişlerini listele ¦ Önemsiz durumları kullanarak Y₃ için K-map sadeleştirmesi yap ¦ Y₂ bitinin bir olduğu geçerli Excess-3 girişlerini listele ¦ Önemsiz durumları kullanarak Y₂ için K-map sadeleştirmesi yap ¦ Y₁ bitinin bir olduğu geçerli Excess-3 girişlerini listele ¦ Y₁ sadeleştirmesini XOR olarak yaz ve Y₀ girişlerini listele ¦ Y₀ yalnızca çift girişlerde bir olduğundan D tümleyenini yaz ¦ Doğrulama için geçerli bir Excess-3 girişi seç ¦ Seçilen bitleri elde edilen çıkış ifadelerinde yerine koy ¦ Çıkış bitlerinin beklenen BCD değerini verdiğini doğrula}}
> Önemsizler (0, 1, 2, 13, 14, 15) sadeleştirmede kullanılmıştır.

? klasik
7 parçalı gösterge için g parçası (orta çizgi) 2, 3, 4, 5, 6, 8, 9 rakamlarında yanar (BCD giriş, d(10–15)). g'yi sadeleştiriniz; birden fazla çözüm olup olmadığını belirtiniz.
= g = Σm(2, 3, 4, 5, 6, 8, 9) + d(10–15). Gruplar: A (8, 9 + d); B'C (2, 3 + d 10, 11); BC' (4, 5 + d 12, 13); 6 için CD' (2, 6 + d 10, 14) veya BD' (4, 6 + d 12, 14). g = A + B'C + BC' + CD' veya g = A + B'C + BC' + BD'. İki eşdeğer en sade çözüm vardır. Puanlama: gruplar 6, iki çözüm 4.
> B'C + BC' = B ⊕ C: g = A + (B ⊕ C) + CD'. {{neden: İfadedeki zıt bit çarpımlarının toplamını XOR biçiminde yaz}}

? klasik
Bir devre 4 bitlik işaretsiz bir sayı alıp sayı 3'e tam bölünüyorsa (0 dahil) F = 1 vermektedir. Doğruluk tablosu ve K-map'ten sadeleşme olup olmadığını inceleyiniz.
= F = Σm(0, 3, 6, 9, 12, 15). K-map'te bu minterimlerin hiçbir ikisi komşu değildir (ardışık katlar arasında en az iki bit farkı vardır: 0000–0011, 0011–0110 …). Dolayısıyla her minterim ayrı terim olarak kalır: F = A'B'C'D' + A'B'CD + A'BCD' + AB'C'D + ABC'D' + ABCD (6 terim, 24 literal). Puanlama: tablo 3, komşuluk analizi 4, sonuç 3.
> 3'e bölünebilmeyi sınayan daha ucuz devreler (ardışıl veya XOR tabanlı) vardır.

? klasik
BCD girişli bir devre, giriş 5 veya daha büyükse 1 (F), girişin tek olması durumunda ise ayrı bir çıkışta 1 (T) vermelidir. Her iki çıkışı d(10–15) ile sadeleştiriniz ve ortak kapı kullanımını tartışınız.
= F = Σm(5, 6, 7, 8, 9) + d ⇒ F = A + BC + BD = A + B(C + D). T = Σm(1, 3, 5, 7, 9) + d ⇒ T = D. Ortak kapı yok; T doğrudan D'den alınır (kapı gerekmez). F için (C + D) OR, B ile AND, A ile OR ⇒ 3 kapı. Puanlama: F 5, T 3, tartışma 2. {{neden: Koşulu sağlayan BCD rakamlarını önemsiz durumlarla minterim olarak yaz ¦ K-map ile sadeleştirip ortak B çarpanını paranteze al ¦ Tek BCD rakamlarını önemsiz durumlarla minterim olarak yaz ¦ Teklik yalnızca en anlamsız bite bağlı olduğundan T'yi D'ye eşitle ¦ Parantezli F ifadesindeki işlemleri sırayla kapılara eşle ¦ F devresi için gereken toplam kapı sayısını belirle}}
> Önemsizler F'yi 9'dan 5 literale (parantezli biçimde 4) indirir.

? klasik
Bir kombinasyonel devrenin analizi isteniyor: T1 = NOR(A, B), T2 = AND(A, B), T3 = NOR(T1, T2), F = XOR(T3, C). F'nin ifadesini çıkarınız ve devrenin ne yaptığını yorumlayınız.
= T1 = (A + B)' = A'B'. T2 = AB. T3 = (A'B' + AB)' = (A ⊙ B)' = A ⊕ B. F = A ⊕ B ⊕ C. Devre, üç girişin tek eşlik fonksiyonunu (tam toplayıcının toplam çıkışını) üretir. Puanlama: T3 5, F 3, yorum 2. {{neden: NOR tanımını yazıp De Morgan kuralıyla aç ¦ AND kapısının çıkış ifadesini yaz}}
> A'B' + AB = XNOR; tersi XOR'dur.

? klasik
Bir sıcaklık kontrol sisteminde 3 bitlik sıcaklık seviyesi T₂T₁T₀ (0–7) okunuyor. Isıtıcı (H) seviye 2'nin altındayken, soğutucu (S) seviye 5'in üstündeyken çalışacak; seviye 2–5 arasında ikisi de kapalı olacaktır. H ve S'yi sadeleştiriniz; ikisinin aynı anda çalışamayacağını gösteriniz.
= H = 1: seviye 0, 1 ⇒ H = T₂'T₁'. S = 1: seviye 6, 7 ⇒ S = T₂T₁. H · S = T₂'T₁' · T₂T₁ = 0 (T₂ ve T₂' birlikte) ⇒ aynı anda çalışamazlar. Puanlama: H 4, S 4, gösterim 2. {{neden: Isıtıcının çalıştığı sıcaklık seviyelerini belirle ¦ Seçilen seviyelerin ortak sabit bitlerinden H ifadesini yaz ¦ Soğutucunun çalıştığı sıcaklık seviyelerini belirle ¦ Seçilen seviyelerin ortak sabit bitlerinden S ifadesini yaz ¦ İki çıkışı çarparak tümleyen kuralından sonucun sıfır olduğunu göster ¦ Çarpım sıfır olduğundan iki çıkışın birlikte etkinleşemeyeceğini belirt}}
> Karşılıklı dışlama (mutual exclusion) koşulları cebirsel olarak kanıtlanabilir.
