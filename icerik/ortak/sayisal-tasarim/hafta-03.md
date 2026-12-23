# 3. Hafta: Mantık Kapıları

## kolay

? coktan
Girişleri farklı olduğunda 1, aynı olduğunda 0 çıkışı veren kapı hangisidir?
- AND
* XOR
- OR
- XNOR
- NAND
> A ⊕ B = A'B + AB'. {{neden: XOR kapısının cebirsel tanımını yaz}}

? coktan
2 girişli NAND kapısının doğruluk tablosu çıkışı (00, 01, 10, 11 sırasıyla) hangisidir?
- 0001
- 0111
* 1110
- 1000
- 1001
> AND çıkışının tersi.

? coktan
Hangi kapılar evrensel kapı olarak adlandırılır?
- AND ve OR
- XOR ve XNOR
- NOT ve tampon
* NAND ve NOR
- AND ve NOT
> Her Boole fonksiyonu yalnızca NAND veya yalnızca NOR ile gerçeklenebilir.

? coktan
x ⊕ 1 ifadesi neye eşittir?
- x
- 0
- 1
- x + 1
* x'
> XOR'un bir girişi 1 ise diğer giriş terslenir.

? coktan
7404 entegresi hangi kapıları içerir?
* 6 adet NOT
- 4 adet 2 girişli NAND
- 4 adet 2 girişli NOR
- 4 adet 2 girişli AND
- 4 adet XOR
> 7404: altılı tersleyici (hex inverter).

? dy
XNOR kapısı, girişleri eşit olduğunda 1 çıkışı verir.
= doğru
> XNOR eşitlik kapısıdır.

? klasik
AND, OR, NAND, NOR, XOR ve XNOR kapılarının 2 girişli doğruluk tablolarını yazınız (00, 01, 10, 11 sırasıyla) ve her birinin çıkışının 1 olma koşulunu bir cümleyle belirtiniz.
= AND 0001: tüm girişler 1. OR 0111: en az bir giriş 1. NAND 1110: en az bir giriş 0. NOR 1000: tüm girişler 0. XOR 0110: girişler farklı (tek sayıda 1). XNOR 1001: girişler eşit. Puanlama: her kapı yaklaşık 1,7.
> NAND ve NOR, AND ve OR'un tersleridir.

? klasik
Bir devrede G1 = NAND(A, B), G2 = XOR(B, C) ve çıkış F = NOR(G1, G2)'dir. F'nin Boole ifadesini yazıp sadeleştiriniz ve doğruluk tablosunu çıkarınız.
= F = ((AB)' + (B ⊕ C))' = AB · (B ⊕ C)' (De Morgan) = AB(BC + B'C') = ABC + AB'BC' = ABC. Doğruluk tablosu: yalnızca A = B = C = 1 satırında F = 1, diğer 7 satırda 0. Puanlama: ifade 3, De Morgan 3, sadeleştirme 2, tablo 2. {{neden: Kapı ifadelerini birleştir, De Morgan ve XNOR açılımıyla sadeleştir ¦ }}
> Devre, 3 girişli AND kapısına eşdeğerdir.

? klasik
F = AB + A'C ifadesini AND, OR ve NOT kapılarıyla gerçekleyen devreyi tarif ediniz. Kaç kapı (NOT dahil ve hariç) ve kaç kapı girişi kullanılır? Devrenin kaç seviyeli olduğunu belirtiniz.
= A' için 1 NOT; AB ve A'C için 2 adet 2 girişli AND; sonuçları birleştiren 1 adet 2 girişli OR. Kapı sayısı: NOT dahil 4, hariç 3. Kapı girişi: AND 2 + 2, OR 2 ⇒ 6 (NOT girişi dahil 7). Seviye: AND-OR iki seviyeli (tümleyenler hazır kabul edilirse). Puanlama: devre 4, sayılar 4, seviye 2.
> Maliyet karşılaştırmalarında genellikle tümleyenlerin hazır olduğu varsayılır.

? klasik
Girişler birim zaman aralıklarında A = 0 0 1 1 0 1 ve B = 0 1 0 1 1 1 olarak değişiyor. AND, OR, XOR ve NAND kapılarının çıkış dalga biçimlerini yazınız.
= AND: 0 0 0 1 0 1. OR: 0 1 1 1 1 1. XOR: 0 1 1 0 1 0. NAND: 1 1 1 0 1 0. Puanlama: her çıkış 2,5.
> Her zaman aralığında doğruluk tablosu ayrı ayrı uygulanır.

? klasik
XOR işleminin x ⊕ 0 = x, x ⊕ 1 = x', x ⊕ x = 0 ve x ⊕ x' = 1 özelliklerini XOR tanımından (x ⊕ y = x'y + xy') türetiniz.
= x ⊕ 0 = x' · 0 + x · 1 = x. x ⊕ 1 = x' · 1 + x · 0 = x'. x ⊕ x = x'x + xx' = 0. x ⊕ x' = x'x' + xx = x' + x = 1. Puanlama: her özellik 2,5. {{neden: XOR tanımında y yerine önce sıfır sonra bir koy ¦ XOR tanımında y yerine x koyup tümleme kuralını uygula ¦ XOR tanımında y yerine x' koyup sabit kuvveti uygula}}
> x ⊕ 1 = x' özelliği XOR'u kontrollü tersleyici yapar.

? klasik
F = (A + B)' + B'C fonksiyonunun doğruluk tablosunu çıkarınız ve en sade SOP biçimini yazınız.
= (A + B)' = A'B'. F = A'B' + B'C = B'(A' + C). Tablo (ABC): 000: 1, 001: 1, 010: 0, 011: 0, 100: 0, 101: 1, 110: 0, 111: 0. Puanlama: ifade 3, sadeleştirme 3, tablo 4. {{neden: İlk terime De Morgan kuralını uygula ¦ Ortak B' çarpanına alarak ifadeyi düzenle}}
> B = 1 olan tüm satırlarda F = 0'dır, çünkü iki terim de B' içerir.

? klasik
TTL 74xx serisinden 7400, 7402, 7408, 7432 ve 7486 entegrelerinin içerdiği kapıları yazınız. F = AB + CD fonksiyonunu yalnızca 7400 entegresiyle gerçeklemek için kaç kapı gerekir?
= 7400: 4 × 2 girişli NAND. 7402: 4 × NOR. 7408: 4 × AND. 7432: 4 × OR. 7486: 4 × XOR. F = AB + CD = ((AB)' · (CD)')' ⇒ 3 NAND (iki giriş NAND'ı ve bir çıkış NAND'ı); tek bir 7400 yeterlidir (bir kapı boşta kalır). Puanlama: entegreler 5, NAND gerçeklemesi 5. {{neden: Çift tümleme ve De Morgan ile yalnızca NAND biçimine dönüştür}}
> İki seviyeli AND-OR devresi, doğrudan iki seviyeli NAND-NAND devresine dönüşür.

## orta

? coktan
G1 = NAND(A, B), G2 = XOR(B, C), F = NOR(G1, G2) devresi hangi fonksiyonu gerçekler?
- A + B + C
* ABC
- A ⊕ B ⊕ C
- (ABC)'
- AB + C
> F = AB(B ⊕ C)' = ABC. {{neden: NOR çıkışına De Morgan uygulayıp XNOR açılımıyla sadeleştir}}

? coktan
A ⊕ B ⊕ C ifadesi ne zaman 1 olur?
- Tüm girişler 1 iken
- Tüm girişler 0 iken
* Tek sayıda giriş 1 iken
- Çift sayıda giriş 1 iken
- En az iki giriş 1 iken
> XOR, tek eşlik fonksiyonudur.

? coktan
((AB)'C)' ifadesi neye eşittir?
- (ABC)'
- A' + B' + C'
- ABC
* AB + C'
- AB + C
> De Morgan: (AB)'' + C' = AB + C'.

? coktan
Her kapının gecikmesi 10 ns olan bir devrede girişten çıkışa en uzun yolda bir NOT, bir AND ve bir OR kapısı varsa devrenin gecikmesi kaç ns'dir?
- 10
- 20
- 40
- 15
* 30
> Kritik yol üzerindeki gecikmeler toplanır.

? coktan
F = (AB + A'C)' fonksiyonu hangi giriş kombinasyonlarında 1 olur (ABC)?
* 000, 010, 100, 101
- 001, 011, 110, 111
- 000, 001, 010, 011
- 100, 101, 110, 111
- 011, 110
> AB + A'C'nin 0 olduğu satırlar.

? dy
NAND işlemi birleşmelidir: ((AB)'C)' = (A(BC)')'.
= yanlış
> ((AB)'C)' = AB + C' ve (A(BC)')' = A' + BC. A = 0, B = 1, C = 1 için ilki 0, ikincisi 1 verir. {{neden: Her iki ifadeye De Morgan kuralını uygula ¦ Aynı girişte farklı çıkış veren karşı örnek göster}}

? klasik
Üç girişli bir tek eşlik üretici devresi tasarlayınız: veri bitleri A, B, C'deki 1 sayısı tek olduğunda P = 1 olsun. Doğruluk tablosunu yazıp P'yi XOR kapılarıyla ifade ediniz. Alıcı tarafta hata denetimi nasıl yapılır?
= P = 1 satırları: 001, 010, 100, 111 ⇒ P = A ⊕ B ⊕ C (iki adet 2 girişli XOR). Çift eşlik sistemi kurulmak istenirse gönderilen 4 bit A, B, C, P'de toplam 1 sayısı çift olur. Alıcı: E = A ⊕ B ⊕ C ⊕ P hesaplar; E = 1 ise tek sayıda bit hatası vardır. Puanlama: tablo 3, XOR ifadesi 3, denetim 4. {{neden: Tek sayıda bir içeren giriş satırlarını seç ¦ Bu satırları üçlü XOR ifadesiyle birleştir ¦  ¦ }}
> İki bitlik hatalar eşliği değiştirmediği için sezilemez.

? klasik
F = AB + A'C devresinde her kapının gecikmesi 2 ns'dir ve A' bir NOT kapısıyla elde edilmektedir. Kritik yolu belirleyiniz ve toplam gecikmeyi hesaplayınız. A sinyali 1'den 0'a inerken B = C = 1 ise çıkışta ne tür bir geçici hata (glitch) oluşabileceğini açıklayınız.
= Yollar: A → AND → OR (4 ns); A → NOT → AND → OR (6 ns); B, C → AND → OR (4 ns). Kritik yol NOT-AND-OR: 6 ns. B = C = 1 iken F = A + A' = 1 olmalıdır. A 1'den 0'a indiğinde AB terimi 2 ns sonra 0 olur, ama A' ancak 2 ns sonra 1 olur ve A'C 4 ns sonra 1'e çıkar; arada yaklaşık 2 ns boyunca iki terim de 0 olur ve F kısa bir süre 0'a düşer (statik-1 hazard). Puanlama: kritik yol 4, hazard açıklaması 6.
> Uzlaşma terimi BC eklenirse (F = AB + A'C + BC) bu hazard ortadan kalkar.

? klasik
((AB)'C)' ve (A(BC)')' ifadelerini sadeleştirerek 3 girişli NAND (ABC)' ile karşılaştırınız. NAND'ın birleşmeli olmadığını bir giriş örneğiyle gösteriniz.
= ((AB)'C)' = (AB)'' + C' = AB + C'. (A(BC)')' = A' + BC. (ABC)' = A' + B' + C'. A = 0, B = 1, C = 1 için: AB + C' = 0 + 0 = 0; A' + BC = 1 + 1 = 1. Farklı ⇒ NAND birleşmeli değildir. Ayrıca (ABC)' = 1 iken AB + C' = 0 ⇒ iki girişli NAND'ların zincirlenmesi 3 girişli NAND vermez. Puanlama: sadeleştirmeler 6, karşı örnek 4. {{neden: Dış NAND'a De Morgan kuralını uygula ¦ Dış NAND'a De Morgan kuralını uygula ¦ Üç girişli NAND'a De Morgan kuralını uygula ¦ Karşı örnek girişini ilk ifadede yerine koy ¦ Aynı girişi ikinci ifadede yerine koy ¦  ¦ Aynı girişte farklı sonuç çıktığı için birleşmeli değil ¦ Üç girişli NAND ile zincirlenmiş NAND'ı karşılaştır ¦ }}
> Çok girişli NAND kurmak için AND'ler zincirlenip sonuç terslenmelidir.

? klasik
G1 = NOT(A), G2 = AND(G1, B), G3 = AND(A, C), G4 = OR(G2, G3), F = XOR(G4, B) devresinin ifadesini çıkarıp sadeleştiriniz ve doğruluk tablosunu yazınız.
= G4 = A'B + AC. F = (A'B + AC) ⊕ B. Tablo (ABC): 000: G4 0, F 0. 001: 0, 0. 010: 1, 1 ⊕ 1 = 0. 011: 1, 0. 100: 0, 0. 101: 1, 1 ⊕ 0 = 1. 110: 0, 0 ⊕ 1 = 1. 111: 1, 0. F = 1 satırları: 101, 110 ⇒ F = AB'C + ABC' = A(B ⊕ C). Puanlama: ifade 3, tablo 4, sadeleştirme 3. {{neden: G2 ve G3 çıkışlarını G4 OR kapısında birleştir ¦ G4 ile B'yi XORlayıp ilk giriş satırının çıkışlarını yaz ¦ Sıradaki giriş satırlarını G4 ve F ifadelerinde yerine koy ¦ Sıradaki giriş satırlarını G4 ve F ifadelerinde yerine koy ¦ Sıradaki giriş satırını G4 ve F ifadelerinde yerine koy ¦ Son satırı değerlendirip F çıkışı bir olan satırları seç ¦ Seçilen minterimleri yazıp ortak A çarpanıyla XOR biçimine getir}}
> XOR içeren devrelerde tablo çıkarmak çoğu zaman en güvenli yoldur.

? klasik
CMOS teknolojisinde NAND ve NOR kapılarının neden AND ve OR kapılarından daha az transistörle yapıldığını açıklayınız. 2 girişli NAND ve AND için transistör sayılarını belirtiniz.
= CMOS'ta tek bir kapı katı doğal olarak tersleyen (inverting) bir fonksiyon üretir: pull-up ağı PMOS, pull-down ağı NMOS'tur. 2 girişli NAND: 2 seri NMOS + 2 paralel PMOS = 4 transistör. AND = NAND + NOT ⇒ 4 + 2 = 6 transistör. Bu nedenle tasarımlar NAND/NOR ile gerçeklenmeye yatkındır. Puanlama: açıklama 5, transistör sayıları 5. {{neden:  ¦ AND kapısını NAND ardına evirici bağlayarak kur ¦ NAND ve evirici transistör sayılarını topla}}
> Aynı gerekçeyle NAND/NOR kapıları daha hızlıdır (daha az kat).

? klasik
Bir 4 bitlik eşitlik karşılaştırıcısı tasarlayınız: A = A₃A₂A₁A₀ ve B = B₃B₂B₁B₀ eşitse E = 1 olsun. Hangi kapıları kaç adet kullanırsınız?
= İki sayı ancak her bit eşitse eşittir: xᵢ = (Aᵢ ⊕ Bᵢ)' (XNOR). E = x₃x₂x₁x₀. Gerekli kapılar: 4 adet XNOR, 1 adet 4 girişli AND (veya 3 adet 2 girişli AND). Alternatif: 4 XOR + 1 adet 4 girişli NOR: E = (Σ (Aᵢ ⊕ Bᵢ))'. Puanlama: bit eşitliği 4, birleştirme 4, kapı sayısı 2. {{neden: AND çıkışına De Morgan uygulayıp XOR ve NOR biçimine çevir}}
> Büyüklük karşılaştırıcı (A > B, A < B) 8. haftada genişletilecektir.

## zor

? coktan
Aşağıdakilerden hangisi her zaman 0'dır?
- A ⊕ A'
* A ⊕ B ⊕ A ⊕ B
- A ⊕ 1
- (A ⊕ B)'
- A ⊕ B ⊕ 1
> XOR birleşmeli ve değişmelidir; x ⊕ x = 0.

? coktan
F = AB + A'C devresinde static-1 hazard'ı önlemek için hangi terim eklenmelidir?
- AC
- A'B
* BC
- AB'
- B'C'
> Uzlaşma terimi BC, A değişirken çıkışı 1'de tutar.

? coktan
Bir kapı çıkışının en fazla 10 kapı girişini sürebildiği belirtiliyor. Bu özelliğin adı nedir?
- Gecikme
- Güç tüketimi
- Yelpaze girişi (fan-in)
* Yelpaze çıkışı (fan-out)
- Gürültü payı
> Fan-out, bir çıkışın sürebileceği giriş sayısıdır.

? coktan
A ⊕ B = C ise aşağıdakilerden hangisi her zaman doğrudur?
- A = B ⊕ C'
- A = BC
- A = B + C
- A = (B ⊕ C)'
* A = B ⊕ C
> Her iki tarafı B ile XOR'la: A = C ⊕ B.

? coktan
Dört girişli bir XOR (A ⊕ B ⊕ C ⊕ D) en az kaç adet 2 girişli XOR kapısıyla gerçeklenir ve en iyi ağaç yapısında gecikme kaç kapı seviyesidir?
* 3 kapı, 2 seviye
- 4 kapı, 4 seviye
- 3 kapı, 3 seviye
- 2 kapı, 2 seviye
- 4 kapı, 2 seviye
> (A ⊕ B) ⊕ (C ⊕ D): 3 kapı, ağaç derinliği 2.

? dy
n girişli bir AND kapısı yerine iki girişli AND kapılarından oluşan dengeli bir ağaç kullanılırsa gecikme ⌈log₂ n⌉ kapı seviyesi olur.
= doğru
> Her seviyede giriş sayısı yarıya iner.

? klasik
F = AB + A'C fonksiyonundaki static-1 hazard'ı K-map veya cebirsel yöntemle tanımlayınız; hazard'sız eşdeğer devreyi yazınız ve fonksiyonun değişmediğini gösteriniz.
= B = C = 1 iken F = A + A' = 1; A değişirken bir terim kapanıp diğeri açılırken kısa süreli 0 oluşabilir. Hazard'sız devre: F = AB + A'C + BC (uzlaşma terimi). B = C = 1 iken BC = 1 olduğundan A'nın değişimi çıkışı etkilemez. Fonksiyon aynıdır: xy + x'z + yz = xy + x'z (uzlaşma teoremi). Puanlama: hazard tanımı 4, ek terim 3, eşdeğerlik 3. {{neden: A'nın değişimindeki boşluğu kapatmak için uzlaşma terimini ekle ¦  ¦ }}
> Hazard'ı önlemek için eklenen terim mantıksal olarak gereksiz, ama zamanlama açısından gereklidir.

? klasik
XOR'un birleşmeli olduğunu ((A ⊕ B) ⊕ C = A ⊕ (B ⊕ C)) doğruluk tablosuyla gösteriniz. Bu özellikten yararlanarak 8 bitlik bir verinin eşlik bitini hesaplayan devrenin en az kaç XOR kapısı ve kaç seviye gerektirdiğini belirtiniz.
= Tablo (ABC → sol, sağ): 000: 0, 0; 001: 1, 1; 010: 1, 1; 011: 0, 0; 100: 1, 1; 101: 0, 0; 110: 0, 0; 111: 1, 1. Eşit ⇒ birleşmeli. 8 bit eşlik: 7 adet 2 girişli XOR (her kapı bir girişi azaltır); dengeli ağaçla seviye ⌈log₂ 8⌉ = 3. Puanlama: tablo 5, kapı sayısı 3, seviye 2. {{neden: Tüm giriş kombinasyonlarında iki tarafın çıkışını karşılaştır ¦ Tüm satırlar eşleştiği için birleşme özelliği sağlanır}}
> Zincir yapısında da 7 kapı gerekir ama gecikme 7 seviye olur.

? klasik
İki bitlik iki sayının (A₁A₀ ve B₁B₀) eşitliğini sınayan devreyi XOR ve NOR kapılarıyla kurunuz. A = 10, B = 11 için devrenin çıkışını adım adım hesaplayınız.
= E = ((A₁ ⊕ B₁) + (A₀ ⊕ B₀))' : 2 XOR + 1 NOR. A = 10, B = 11: A₁ ⊕ B₁ = 1 ⊕ 1 = 0; A₀ ⊕ B₀ = 0 ⊕ 1 = 1; NOR(0, 1) = 0 ⇒ E = 0 (eşit değil) ✓. Puanlama: devre 5, hesap 5. {{neden: Bit farklılıklarını XOR ile bulup NOR ile birleştir ¦ Üst bitleri XOR kapısına uygula ¦ Alt bitleri XOR kapısına uygula ¦ İki XOR çıkışını NOR kapısına ver ¦ Çıkış sıfır olduğundan sayılar eşit değildir}}
> XOR, bitlerin farklı olduğunu; NOR, hiçbir farkın olmadığını sezer.

? klasik
Bir devrenin çıkışı F = A ⊕ B ⊕ C olarak verilmiştir. Bu fonksiyonu yalnızca AND, OR ve NOT kapılarıyla iki seviyeli SOP biçiminde yazınız; kapı sayısını XOR gerçeklemesiyle karşılaştırınız.
= F = A'B'C + A'BC' + AB'C' + ABC (tek sayıda 1 olan satırlar). İki seviyeli: 4 adet 3 girişli AND + 1 adet 4 girişli OR (+ 3 NOT) = 5 kapı (NOT hariç), 16 kapı girişi. XOR gerçeklemesi: 2 adet 2 girişli XOR. XOR fonksiyonu K-map'te sadeleşmeyen (dama tahtası) bir desen oluşturduğundan SOP biçimi pahalıdır. Puanlama: SOP 4, kapı sayısı 3, karşılaştırma 3.
> Eşlik fonksiyonları XOR kapısının neden ayrı bir kapı olarak üretildiğini gösterir.

? klasik
Bir fabrikada üç sensör (A, B, C) bulunmaktadır. Alarm (F), en az iki sensör aktif olduğunda veya yalnızca A aktif olduğunda çalmalıdır. Doğruluk tablosunu çıkarınız, sadeleştiriniz ve kapı devresini tarif ediniz.
= F = 1 satırları: en az iki 1: 011, 101, 110, 111; yalnızca A: 100. F = Σm(3, 4, 5, 6, 7). Sadeleştirme: m4 + m5 + m6 + m7 = A; m3 = A'BC ⇒ F = A + A'BC = A + BC. Devre: 1 adet 2 girişli AND (BC) + 1 adet 2 girişli OR. Puanlama: tablo 4, sadeleştirme 4, devre 2. {{neden: Alarm koşullarını sağlayan giriş satırlarını belirle ¦ Seçilen satırların onlu indisleriyle minterim toplamını yaz ¦ A'nın bir olduğu dört minterimi A olarak birleştir ¦ Kalan minterimi değişkenler cinsinden yaz ¦ Sadeleştirme kuralıyla A' çarpanını düşür}}
> Sözel problemlerde önce doğruluk tablosu kurmak hata riskini azaltır.

? klasik
Pozitif mantıkta tanımlı bir AND kapısının negatif mantıkta (yüksek gerilim = 0) hangi kapı gibi davrandığını, gerilim tablosu üzerinden gösteriniz.
= Gerilim tablosu (L, H): LL → L, LH → L, HL → L, HH → H. Pozitif mantık (H = 1): 00 → 0, 01 → 0, 10 → 0, 11 → 1 ⇒ AND. Negatif mantık (H = 0, L = 1): 11 → 1, 10 → 1, 01 → 1, 00 → 0 ⇒ OR. Yani aynı fiziksel kapı negatif mantıkta OR'dur (De Morgan dualitesi). Puanlama: gerilim tablosu 3, pozitif yorum 3, negatif yorum 4. {{neden: Düşük gerilimi sıfır, yüksek gerilimi bir olarak eşle ¦ Yalnızca iki giriş birken çıkış bir olduğundan AND'dir ¦ Yüksek gerilimi sıfır, düşük gerilimi bir olarak eşle ¦ En az bir giriş birken çıkış bir olduğundan OR'dur}}
> Bu, dualite ilkesinin donanımdaki karşılığıdır.

## kolay

? klasik
F = A ⊕ B fonksiyonunu yalnızca AND, OR ve NOT kapılarıyla gerçekleyiniz; kaç kapı gerektiğini belirtiniz. XNOR için de aynı soruyu yanıtlayınız.
= A ⊕ B = A'B + AB': 2 NOT (A', B'), 2 AND, 1 OR ⇒ 5 kapı. XNOR = AB + A'B': 2 NOT, 2 AND, 1 OR ⇒ 5 kapı (veya XOR çıkışına 1 NOT ekleyerek 6 kapı). Puanlama: XOR ifadesi 3, XOR kapı sayısı 2, XNOR ifadesi 3, XNOR kapı sayısı 2. {{neden: XOR açılımındaki evirici, çarpma ve toplama kapılarını say ¦ Tüm kapı sayılarını topla ¦ XNOR açılımındaki evirici, çarpma ve toplama kapılarını say ¦ Tüm kapı sayılarını topla}}
> Bu maliyet nedeniyle XOR/XNOR ayrı kapılar olarak üretilir.
