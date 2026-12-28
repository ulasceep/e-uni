# 8. Hafta: Aritmetik Devreler

## kolay

? coktan
Yarım toplayıcının toplam (S) ve elde (C) çıkışları hangileridir?
- S = x + y, C = xy
* S = x ⊕ y, C = xy
- S = xy, C = x ⊕ y
- S = x ⊕ y, C = x + y
- S = (x ⊕ y)', C = x'y'
> 1 + 1 = 10: toplam 0, elde 1.

? coktan
Tam toplayıcının elde çıkışı hangisidir?
- x ⊕ y ⊕ z
- xyz
* xy + xz + yz
- x + y + z
- xy ⊕ z
> En az iki giriş 1 ise elde vardır (çoğunluk fonksiyonu).

? coktan
Bir tam toplayıcı kaç yarım toplayıcı ve hangi ek kapıyla kurulabilir?
- 1 yarım toplayıcı + AND
- 3 yarım toplayıcı
- 2 yarım toplayıcı + XOR
* 2 yarım toplayıcı + OR
- 2 yarım toplayıcı + AND
> C = C₁ + C₂. {{neden: İki yarım toplayıcının elde çıkışlarını OR kapısıyla birleştir}}

? coktan
İleri bakışlı taşımada "üretme" (generate) terimi Gᵢ nedir?
- Aᵢ ⊕ Bᵢ
- Aᵢ + Bᵢ
- Cᵢ
- AᵢBᵢCᵢ
* AᵢBᵢ
> Bu bit, gelen eldeden bağımsız olarak elde üretir.

? coktan
Toplayıcı-çıkarıcı devresinde M = 1 olduğunda ne olur?
* B bitleri terslenir ve C₀ = 1 alınarak A − B hesaplanır
- Toplama yapılır
- A bitleri terslenir
- Çıkış sıfırlanır
- Taşma bayrağı 1 olur
> A + B' + 1 = A − B. {{neden: İkiye tümleyen tanımını kullanarak çıkarma işlemini toplamaya çevir}}

? dy
Dalgalı taşımalı toplayıcının gecikmesi bit sayısıyla doğrusal olarak artar.
= doğru
> Elde her katta sırayla hesaplanır.

? klasik
Yarım toplayıcı ve tam toplayıcının doğruluk tablolarını yazınız; çıkış ifadelerini türetiniz.
= Yarım (x, y → C, S): 00 → 0 0, 01 → 0 1, 10 → 0 1, 11 → 1 0 ⇒ S = x ⊕ y, C = xy. Tam (x, y, z → C, S): 000 → 00, 001 → 01, 010 → 01, 011 → 10, 100 → 01, 101 → 10, 110 → 10, 111 → 11 ⇒ S = x ⊕ y ⊕ z (tek sayıda 1), C = xy + xz + yz (en az iki 1). Puanlama: yarım tablo 2, ifadeler 2, tam tablo 3, ifadeler 3. {{neden: İki bitin tüm olası toplam ve elde değerlerini listele ¦ Doğruluk tablosundan yarım toplayıcının toplam ve elde ifadelerini çıkar ¦ Üç bitin tüm olası toplam ve elde değerlerini listele ¦ Tablodan tam toplayıcının toplam ve elde ifadelerini çıkar}}
> Tam toplayıcının S'si K-map'te sadeleşmez (dama tahtası).

? klasik
Tam toplayıcıyı iki yarım toplayıcı ve bir OR kapısıyla kurunuz; çıkışların doğru olduğunu cebirsel olarak gösteriniz.
= HA1(x, y): S₁ = x ⊕ y, C₁ = xy. HA2(S₁, z): S = S₁ ⊕ z = x ⊕ y ⊕ z, C₂ = (x ⊕ y)z. C = C₁ + C₂ = xy + (x ⊕ y)z = xy + x'yz + xy'z. xy + x'yz = y(x + x'z) = xy + yz; benzer şekilde ⇒ xy + xz + yz ✓. Puanlama: devre 4, S 2, C 4. {{neden: İlk yarım toplayıcının x ve y için çıkışlarını yaz ¦ İkinci yarım toplayıcıya S₁ ve z bağlayıp çıkışları yaz ¦ Eldeleri toplayıp XOR terimini açık biçimde dağıt ¦ Ortak parantez ve yutma kuralıyla ifadeyi sadeleştir ¦ Sadeleştirilmiş eldenin tam toplayıcı ifadesiyle eşleştiğini doğrula}}
> C₁ ve C₂ aynı anda 1 olamaz; bu yüzden OR yerine XOR da kullanılabilir.

? klasik
4 bitlik dalgalı taşımalı toplayıcıda A = 1011 ve B = 0110 (C₀ = 0) toplanıyor. Her bit için toplam ve elde değerlerini bulunuz; sonucu onlu olarak kontrol ediniz.
= Bit 0: 1 + 0 + 0 ⇒ S₀ = 1, C₁ = 0. Bit 1: 1 + 1 + 0 ⇒ S₁ = 0, C₂ = 1. Bit 2: 0 + 1 + 1 ⇒ S₂ = 0, C₃ = 1. Bit 3: 1 + 0 + 1 ⇒ S₃ = 0, C₄ = 1. Sonuç: C₄S₃S₂S₁S₀ = 10001 = 17 = 11 + 6 ✓. Puanlama: her bit 2, kontrol 2. {{neden: En anlamsız bitleri ve giriş eldesini topla ¦ Toplam bitini ve sonraki kata gidecek eldeyi yaz ¦ Sıradaki bitleri gelen elde C₁ ile topla ¦ Toplam bitini ve yeni elde C₂ değerini yaz ¦ Sıradaki bitleri gelen elde C₂ ile topla ¦ Toplam bitini ve yeni elde C₃ değerini yaz ¦ En anlamlı bitleri gelen elde C₃ ile topla ¦ Son toplam bitini ve çıkış eldesi C₄'ü yaz ¦ İkili sonucu onlu toplama dönüştürerek doğruluğu kontrol et}}
> 4 bitlik işaretsiz sonuçta C₄ = 1 taşma (sonuç 15'i aştı) anlamına gelir.

? klasik
Toplayıcı-çıkarıcı devresinin yapısını açıklayınız: M kontrol sinyalinin XOR kapıları ve C₀ girişindeki rolünü belirtiniz.
= Her Bᵢ, bir XOR kapısından geçer: Bᵢ ⊕ M. M = 0 ⇒ Bᵢ ⊕ 0 = Bᵢ, C₀ = 0 ⇒ A + B. M = 1 ⇒ Bᵢ ⊕ 1 = Bᵢ' (1'e tümleyen), C₀ = M = 1 ⇒ A + B' + 1 = A − B (2'ye tümleyen). Böylece aynı toplayıcı hem toplama hem çıkarma yapar. Puanlama: XOR rolü 4, C₀ rolü 4, sonuç 2. {{neden: Kontrol sinyalini B bitlerine XOR ile bağlayıp toplama modunu seç ¦ XOR özdeşliğiyle B bitlerinin değişmeden geçtiğini göster ¦ Toplama sonucunu yazıp çıkarma moduna geç ¦ XOR ile B bitlerinin terslendiğini ve giriş eldesini belirle ¦ İkiye tümleyen kuralıyla işlemin çıkarmaya dönüştüğünü göster}}
> Ek maliyet yalnızca n adet XOR kapısıdır.

? klasik
4 bitlik işaretli (2'ye tümleyen) toplayıcıda 0110 + 0011 işlemini yapınız; C₃ ve C₄ eldelerini belirleyip taşma bayrağını V = C₄ ⊕ C₃ ile hesaplayınız.
= 6 + 3: bit 0: 0 + 1 ⇒ 1, C₁ = 0; bit 1: 1 + 1 ⇒ 0, C₂ = 1; bit 2: 1 + 0 + 1 ⇒ 0, C₃ = 1; bit 3: 0 + 0 + 1 ⇒ 1, C₄ = 0. Sonuç 1001 (−7 okunur). V = 0 ⊕ 1 = 1 ⇒ taşma (9, 4 bitlik aralığı (−8 … 7) aşar). Puanlama: toplama 4, eldeler 3, taşma 3. {{neden: En anlamsız bitleri topla ¦ Toplamı ve eldeyi yazıp sıradaki bitleri topla ¦ Toplamı ve eldeyi yazıp sıradaki bitleri eldeyle topla ¦ Toplamı ve eldeyi yazıp en anlamlı bitleri eldeyle topla ¦ Son toplam bitini ve çıkış eldesini belirle ¦ Son iki eldeyi XOR işlemine sokarak taşma bayrağını bul ¦ }}
> İki pozitifin toplamı negatif çıktığı için de taşma anlaşılır.

? klasik
4 bitlik büyüklük karşılaştırıcıda A = B çıkışının ifadesini yazınız ve A = 1010, B = 1010 için hesaplayınız.
= xᵢ = (Aᵢ ⊕ Bᵢ)' = AᵢBᵢ + Aᵢ'Bᵢ'. (A = B) = x₃x₂x₁x₀. A = B = 1010 ⇒ her bit eşit ⇒ x₃ = x₂ = x₁ = x₀ = 1 ⇒ (A = B) = 1. Puanlama: xᵢ 3, ifade 3, hesap 4. {{neden: Tek bit eşitliğini XNOR kapısı ifadesiyle tanımla ¦ Tüm bitlerin eşzamanlı eşitliği için xᵢ terimlerini AND ile birleştir ¦  ¦ Verilen sayıların karşılıklı bitlerini karşılaştır ¦ Eşitlik nedeniyle tüm XNOR çıkışlarının bir olduğunu yaz ¦ AND çarpımından genel eşitlik çıkışını belirle}}
> 4 XNOR + 1 adet 4 girişli AND.

## orta

? coktan
İleri bakışlı taşımada C₂'nin yalnızca G, P ve C₀ cinsinden açık ifadesi hangisidir?
- G₁ + P₁C₁
* G₁ + P₁G₀ + P₁P₀C₀
- G₁G₀ + P₁P₀
- P₁ + G₁G₀
- G₀ + P₀C₀
> C₂ = G₁ + P₁C₁ ve C₁ = G₀ + P₀C₀.

? coktan
A = 1011, B = 0110 için Pᵢ = Aᵢ ⊕ Bᵢ değerleri (P₃P₂P₁P₀) nedir?
- 0010
- 1111
* 1101
- 0110
- 1001
> 1⊕0, 0⊕1, 1⊕1, 1⊕0.

? coktan
BCD toplayıcıda düzeltme (6 ekleme) koşulu hangisidir (K: ikili toplayıcının eldesi)?
- C = K + S₃
- C = S₃S₂S₁
- C = K · S₃
* C = K + S₃S₂ + S₃S₁
- C = S₃ + S₂
> Toplam > 9 ⇔ K = 1 veya 1010–1111.

? coktan
Her tam toplayıcının elde yolu 2 kapı gecikmesi ise 16 bitlik dalgalı taşımalı toplayıcının en kötü elde gecikmesi yaklaşık kaç kapı gecikmesidir?
- 4
- 16
- 64
- 8
* 32
> 2n = 32. {{neden: Bit sayısını tek kat elde gecikmesiyle çarp}}

? coktan
4 bitlik işaretli toplayıcıda 1101 (−3) + 1010 (−6) işleminde taşma var mıdır?
* Evet, sonuç 0111 (+7) okunur
- Hayır, sonuç −9
- Hayır, sonuç 0111
- Evet, sonuç 1001
- Sonuç tanımsız
> İki negatifin toplamı pozitif çıktı: V = 1.

? dy
4 bitlik karşılaştırıcıda A > B ifadesinin ilk terimi A₃B₃'tür; en anlamlı bitte A'nın 1, B'nin 0 olması yeterlidir.
= doğru
> En anlamlı farklı bit karar verir.

? klasik
İleri bakışlı taşıma için Gᵢ ve Pᵢ'yi tanımlayınız; Cᵢ₊₁ = Gᵢ + PᵢCᵢ bağıntısından C₃ ve C₄'ü yalnızca G, P ve C₀ cinsinden açınız.
= Gᵢ = AᵢBᵢ (bit kendisi elde üretir), Pᵢ = Aᵢ ⊕ Bᵢ (gelen eldeyi taşır). C₁ = G₀ + P₀C₀; C₂ = G₁ + P₁G₀ + P₁P₀C₀; C₃ = G₂ + P₂C₂ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀; C₄ = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁G₀ + P₃P₂P₁P₀C₀. Puanlama: tanımlar 3, C₃ 3, C₄ 4. {{neden: Özyinelemeli elde bağıntısını ilk bit için yaz ¦ C₁ ifadesini C₂ bağıntısında yerine koyup dağıt ¦ C₂ ifadesini C₃ bağıntısında yerine koyup dağıt ¦ C₃ ifadesini C₄ bağıntısında yerine koyup dağıt}}
> Her elde iki seviyeli (AND-OR) bir devreyle, diğerlerini beklemeden hesaplanır.

? klasik
A = 1011, B = 0110, C₀ = 0 için Gᵢ ve Pᵢ değerlerini bulunuz; ileri bakışlı elde ifadeleriyle C₁, C₂, C₃, C₄'ü hesaplayınız ve toplamı Sᵢ = Pᵢ ⊕ Cᵢ ile bulunuz.
= G = (G₃G₂G₁G₀) = 0010, P = 1101. C₁ = G₀ + P₀C₀ = 0. C₂ = G₁ + P₁C₁ = 1. C₃ = G₂ + P₂G₁ + … = 0 + 1 · 1 = 1. C₄ = G₃ + P₃G₂ + P₃P₂G₁ + … = 0 + 0 + 1 · 1 · 1 = 1. S₀ = 1 ⊕ 0 = 1, S₁ = 0 ⊕ 0 = 0, S₂ = 1 ⊕ 1 = 0, S₃ = 1 ⊕ 1 = 0 ⇒ C₄S = 10001 = 17 ✓. Puanlama: G/P 3, eldeler 4, toplam 3. {{neden: Her bit çifti için AND ile G, XOR ile P değerlerini bul ¦ G₀, P₀ ve C₀ değerlerini ileri bakış ifadesinde yerine koy ¦ G₁, P₁ ve C₁ değerlerini elde ifadesinde yerine koy ¦ G ve P değerlerini C₃ ileri bakış ifadesinde yerine koy ¦ G ve P değerlerini C₄ ileri bakış ifadesinde yerine koy ¦ Her bitin P değeriyle gelen eldesini XOR işlemine sok ¦ Elde ve toplam bitlerini birleştirip onlu karşılığını doğrula}}
> Dalgalı toplayıcıyla aynı sonuç, ama eldeler paralel hesaplanır.

? klasik
Dalgalı taşımalı ve ileri bakışlı taşımalı toplayıcıları gecikme ve donanım maliyeti açısından karşılaştırınız. 32 bitlik toplayıcı için neden saf ileri bakışlı yapı kullanılmadığını açıklayınız.
= Dalgalı: n tam toplayıcı, az donanım; gecikme ≈ 2n kapı seviyesi (O(n)). İleri bakışlı: eldeler iki seviyede paralel; gecikme ≈ 4 seviye (n'den büyük ölçüde bağımsız), ama Cₙ terimi n + 1 girişli kapılar ve O(n²) kapı gerektirir. 32 bitte 33 girişli AND/OR kapıları pratik değildir (fan-in sınırı, alan). Bu yüzden 4 bitlik CLA blokları ikinci seviye ileri bakışla (blok G ve P) hiyerarşik bağlanır ⇒ O(log n) gecikme. Puanlama: dalgalı 3, CLA 3, 32 bit gerekçesi 4.
> Hız-alan ödünleşimi sayısal tasarımın temel konularındandır.

? klasik
4 bitlik toplayıcı-çıkarıcı ile 0101 − 0111 (5 − 7) işlemini yapınız. Sonucu işaretli olarak yorumlayınız ve C₄'ün işaretsiz yorumunu açıklayınız.
= M = 1: B ⊕ 1 = 1000, C₀ = 1. 0101 + 1000 + 1 = 1110. İşaretli: 1110 = −2 ✓ (5 − 7). C₄ = 0: işaretsiz çıkarmada C₄ = 0, A < B olduğunu (borç alındığını) gösterir; C₄ = 1 olsaydı A ≥ B olurdu. Taşma: C₃ = 0, C₄ = 0 ⇒ V = 0. Puanlama: işlem 4, işaretli yorum 3, C₄ yorumu 3. {{neden: Çıkarma modu için B bitlerini tersle ve giriş eldesini bir yap ¦ A, terslenmiş B ve giriş eldesini ikili topla ¦ Sonucu ikiye tümleyen işaretli sayı olarak yorumlayıp doğrula ¦  ¦  ¦ Son iki basamağın elde değerlerini belirle ¦ C₃ ve C₄ eşit olduğundan taşma olmadığını göster}}
> İşaretsiz sayılarda C₄ = 1 "borç yok" anlamına gelir.

? klasik
BCD toplayıcıda 8 + 7 ve 4 + 3 toplamlarını izleyiniz; düzeltme koşulunun (C = K + S₃S₂ + S₃S₁) her durumda nasıl çalıştığını gösteriniz.
= 8 + 7: ikili 1000 + 0111 = 0 1111 ⇒ K = 0, S₃S₂ = 1 ⇒ C = 1 ⇒ 1111 + 0110 = 1 0101 ⇒ BCD 0001 0101 = 15 ✓. 4 + 3: 0100 + 0011 = 0 0111 ⇒ K = 0, S₃ = 0 ⇒ C = 0 ⇒ düzeltme yok ⇒ 0111 = 7 ✓. Puanlama: 8 + 7 6, 4 + 3 4. {{neden: İki BCD rakamını ilk ikili toplayıcıda topla ¦ Toplam bitlerinden düzeltme koşulundaki terimleri oku ¦ Koşul sağlandığından düzeltme bayrağının bir olduğunu belirle ¦ Düzeltme gerektiği için ikinci toplayıcıda düzeltme sabitini ekle ¦ Elde ve kalan bitleri BCD rakamları olarak okuyup doğrula ¦ İkinci örnek için BCD rakamlarını ikili topla ¦ Toplam bitlerinden düzeltme koşulu terimlerini kontrol et ¦ Koşul sağlanmadığından düzeltme bayrağının sıfır olduğunu belirle ¦ C sıfır olduğundan ikinci toplayıcıda ekleme yapma ¦ İkili toplamın doğrudan geçerli BCD sonucu verdiğini doğrula}}
> 9 + 9 = 18: ikili 1 0010, K = 1 ⇒ +0110 ⇒ 1 1000 ✓. {{neden: Rakamları ikili toplayıp çıkış eldesi K'nin bir olduğunu gör ¦ K bir olduğundan düzeltme sabitini ekle ¦ Düzeltilmiş BCD sonucunu okuyup doğrula}}

? klasik
4 bitlik büyüklük karşılaştırıcının (A > B) çıkış ifadesini yazınız ve A = 1010, B = 1001 için hangi terimin 1 olduğunu belirtiniz.
= (A > B) = A₃B₃' + x₃A₂B₂' + x₃x₂A₁B₁' + x₃x₂x₁A₀B₀' (xᵢ = Aᵢ ⊙ Bᵢ). A = 1010, B = 1001: x₃ = 1 (1, 1), x₂ = 1 (0, 0), A₁ = 1, B₁ = 0 ⇒ üçüncü terim x₃x₂A₁B₁' = 1 ⇒ A > B. Kontrol: 10 > 9 ✓. Puanlama: ifade 5, terim 3, kontrol 2. {{neden: En anlamlı bitten başlayarak ilk büyük bit koşulunu yaz ¦ Verilen sayıların üst bitlerini karşılaştırarak eşitlik ve farklılığı bul ¦ Farkın oluştuğu basamağa karşılık gelen terimin bir olduğunu belirle ¦ Toplamda bir terim etkin olduğundan sonucu onlu değerlerle doğrula}}
> İlk farklı bitten sonraki bitler sonucu etkilemez.

? klasik
8 bitlik bir toplayıcıyı iki adet 4 bitlik dalgalı toplayıcıdan nasıl kurarsınız? Her 4 bitlik blok 8 kapı gecikmeli ise toplam gecikme nedir? Bloklar 4 bitlik CLA olsaydı (P/G üretimi 1, blok eldesi 2, son XOR 1 seviye), dalgalı bağlanınca toplam gecikme kaç seviye olurdu?
= Alt bloğun C₄ çıkışı üst bloğun C₀ girişine bağlanır. Dalgalı: 8 + 8 = 16 kapı gecikmesi (en kötü). CLA blokları dalgalı bağlanırsa: her blok eldesini yaklaşık 2 seviyede (G, P hazırken) üretir; toplam ≈ 1 (P/G) + 2 + 2 + 1 (toplam XOR) ≈ 6 seviye. Ayrıca ikinci seviye ileri bakış (blok G/P) ile bloklar arası dalgalanma da kaldırılabilir. Puanlama: bağlantı 3, dalgalı gecikme 3, CLA analizi 4.
> Gecikme sayıları kapı modeline göre değişir; önemli olan büyüme hızıdır.

## zor

? coktan
4 bitlik işaretli toplayıcıda 1000 (−8) − 0001 (1) işleminin sonucu ve taşma durumu nedir?
- 1001, taşma yok
* 0111, taşma var
- 0111, taşma yok
- 1111, taşma yok
- 1000, taşma var
> −9 aralık dışında; C₄ = 1, C₃ = 0 ⇒ V = 1. {{neden: Gerçek sonucun işaretli aralığı aştığını ve son iki eldeyi belirle ¦ C₄ ve C₃ farklı olduğundan XOR sonucu taşma bayrağını bir yap}}

? coktan
İleri bakışlı toplayıcıda 4 bitlik bloğun "blok yayma" sinyali P* hangisidir?
- P₃ + P₂ + P₁ + P₀
- G₃ + G₂ + G₁ + G₀
* P₃P₂P₁P₀
- P₃ ⊕ P₂ ⊕ P₁ ⊕ P₀
- G₃P₃
> Gelen elde ancak dört bit de yayıyorsa bloğu geçer.

? coktan
Bir tam toplayıcıda C₁ = xy ve C₂ = (x ⊕ y)z iken C = C₁ + C₂ yerine C = C₁ ⊕ C₂ kullanılabilir mi?
- Hayır, sonuç farklı olur
- Yalnızca z = 0 iken
- Yalnızca x = y iken
* Evet, çünkü C₁ ve C₂ aynı anda 1 olamaz
- Hayır, XOR daha yavaştır
> xy = 1 ise x ⊕ y = 0 ⇒ C₂ = 0. {{neden: Her iki giriş birken XOR çıkışının sıfır olduğunu kullan ¦ C₁ bir olduğunda C₂'nin sıfır kaldığını göstererek OR yerine XOR kullanılabileceğini doğrula}}

? coktan
n bitlik saf ileri bakışlı toplayıcıda Cₙ teriminin en büyük AND kapısının giriş sayısı kaçtır?
- n
- 2n
- n − 1
- 2
* n + 1
> P_{n−1}…P₀C₀ terimi.

? coktan
İki 4 bitlik BCD rakamını toplayan bir BCD toplayıcı en az kaç adet 4 bitlik ikili toplayıcı içerir?
* 2
- 1
- 3
- 4
- 0
> Biri ikili toplam, diğeri düzeltme (0110 ekleme) için.

? dy
İşaretsiz toplamada taşma Cₙ ile, işaretli toplamada ise Cₙ ⊕ Cₙ₋₁ ile sezilir.
= doğru
> Aynı toplayıcı iki farklı taşma bayrağı üretir (C ve V).

? klasik
4 bitlik işaretli toplayıcı-çıkarıcıda (a) 1101 + 1010 ve (b) 1000 − 0001 işlemlerini yapınız. Her birinde C₃, C₄ ve V değerlerini bulunuz.
= (a) −3 + (−6): 1101 + 1010 = 1 0111 ⇒ sonuç 0111 (+7). Eldeler: bit 0: 1 + 0 ⇒ 1, C₁ = 0; bit 1: 0 + 1 ⇒ 1, C₂ = 0; bit 2: 1 + 0 ⇒ 1, C₃ = 0; bit 3: 1 + 1 ⇒ 0, C₄ = 1. V = 1 ⊕ 0 = 1 ⇒ taşma (−9). (b) M = 1: 1000 + 1110 + 1 = 1 0111 ⇒ 0111 (+7); C₃ = 0, C₄ = 1 ⇒ V = 1 ⇒ taşma (−9). Puanlama: (a) 5, (b) 5. {{neden: İki işaretli sayıyı ikili olarak topla ¦ Dört bitlik toplam sonucunu işaretli olarak oku ¦ Eldeleri bulmak için en anlamsız bitleri topla ¦ İlk eldeyi yazıp sıradaki bitleri topla ¦ İkinci eldeyi yazıp sıradaki bitleri topla ¦ C₃ eldesini yazıp en anlamlı bitleri topla ¦ En anlamlı bitten çıkan C₄ eldesini belirle ¦ C₄ ve C₃ eldelerini XOR işlemine sok ¦ V bir olduğundan taşma oluştuğunu belirt ¦ Çıkarma modu için ikinci sayıyı tersleyip giriş eldesiyle topla ¦ Toplam sonucunu ve son iki basamağın eldelerini yaz ¦ C₄ ve C₃ farklı olduğundan taşma bayrağını bir yap ¦ V bir olduğundan taşma oluştuğunu belirt}}
> İki işlemde de doğru sonuç −9'dur ve 4 bitlik aralığın dışındadır.

? klasik
16 bitlik bir toplayıcı, 4 adet 4 bitlik CLA bloğu ve bir ikinci seviye ileri bakış birimiyle kuruluyor. Blok üretme (G*) ve blok yayma (P*) sinyallerinin ifadelerini yazınız; ikinci seviyede C₄, C₈ ve C₁₂'nin nasıl hesaplandığını açıklayınız.
= Blok sinyalleri: P* = P₃P₂P₁P₀; G* = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁G₀. j. blok için G*ⱼ, P*ⱼ. İkinci seviye: C₄ = G*₀ + P*₀C₀; C₈ = G*₁ + P*₁G*₀ + P*₁P*₀C₀; C₁₂ = G*₂ + P*₂G*₁ + P*₂P*₁G*₀ + P*₂P*₁P*₀C₀. Bu eldeler bloklara girer ve blok içi eldeler birinci seviyede hesaplanır. Toplam gecikme yaklaşık O(log n). Puanlama: P* 2, G* 3, ikinci seviye 5. {{neden: Tüm bitler eldeyi yayıyorsa bloğun da yayacağını AND ile yaz ¦ Blok içinde üretilen eldenin çıkışa ulaşma koşullarını topla ¦ İlk bloğun sinyalleriyle C₄ ileri bakış ifadesini yaz ¦ İlk iki bloğun sinyalleriyle C₈ ileri bakış ifadesini aç ¦ İlk üç bloğun sinyalleriyle C₁₂ ileri bakış ifadesini aç}}
> Aynı formül biçimi her seviyede tekrar eder.

? klasik
Bir ALU’da (aritmetik-mantık birimi) toplayıcının çıkışından Z (sıfır), N (negatif), C (elde) ve V (taşma) bayraklarının nasıl üretildiğini 4 bit için ifadelerle açıklayınız.
= Z = (S₃ + S₂ + S₁ + S₀)' (tüm toplam bitleri 0 ise 1): 1 adet 4 girişli NOR. N = S₃ (işaret biti). C = C₄. V = C₄ ⊕ C₃. Örnek 0110 + 0011 = 1001: Z = 0, N = 1, C = 0, V = 1. Puanlama: her bayrak 2, örnek 2. {{neden:  ¦ En anlamlı bitten çıkan eldeyi C bayrağına ata ¦ İşaretli taşma kuralıyla son iki eldeyi XOR işlemine sok ¦ Örnek toplamın bit ve eldelerinden tüm bayrak değerlerini oku}}
> Koşullu dallanma komutları (BEQ, BLT …) bu bayraklara göre karar verir.

? klasik
Tam toplayıcının S ve C çıkışlarını yalnızca NAND kapılarıyla gerçeklemek için gereken en az kapı sayısını bulunuz (2 girişli NAND, iki yarım toplayıcı yapısından yararlanarak).
= Yarım toplayıcı NAND ile: G1 = (xy)', G2 = (xG1)', G3 = (yG1)', S₁ = (G2G3)' ⇒ 4 NAND; C₁ = xy = G1' . İkinci yarım toplayıcı (S₁, z): G4 = (S₁z)', G5 = (S₁G4)', G6 = (zG4)', S = (G5G6)' ⇒ 4 NAND. C = C₁ + C₂ = xy + S₁z = (G1 · G4)' ⇒ 1 NAND (G1 = (xy)', G4 = (S₁z)' zaten var). Toplam 9 NAND. Puanlama: ilk yarım toplayıcı 3, ikinci 3, elde 3, toplam 1. {{neden: İlk yarım toplayıcının XOR toplamını standart NAND yapısıyla kur ¦ Kullanılan kapıları say ve C₁'in G1 tümleyeni olduğunu not et ¦ Aynı NAND yapısını S₁ ve z girişleri için yinele ¦ İkinci yarım toplayıcıdaki kapı sayısını belirle ¦ De Morgan kuralıyla elde toplamını mevcut G1 ve G4 çıkışlarının NAND'ına çevir ¦ }}
> NAND'ların ara çıkışlarının paylaşılması maliyeti 9 kapıya indirir.

? klasik
İki 4 bitlik işaretsiz sayıyı karşılaştırmak için bir çıkarıcı (A − B) kullanılabilir. Çıkarıcının C₄ çıkışı ve sonuç bitlerinden A > B, A = B ve A < B koşullarını nasıl elde edeceğinizi açıklayınız.
= A − B = A + B' + 1. C₄ = 1 ⇔ A ≥ B (borç yok); C₄ = 0 ⇔ A < B. Z = (S₃ + S₂ + S₁ + S₀)' ⇔ A = B. A > B = C₄ · Z'. A < B = C₄'. Örnek: A = 9, B = 5: 1001 + 1010 + 1 = 1 0100 ⇒ C₄ = 1, Z = 0 ⇒ A > B ✓. Puanlama: C₄ yorumu 4, Z 2, koşullar 2, örnek 2. {{neden: Çıkarma işlemini ikiye tümleyen toplamı olarak yaz ¦  ¦ Büyük koşulunu borç olmaması ve farkın sıfır olmamasıyla birleştir ¦ Borç durumunu C₄ tümleyeni olarak ifade et ¦ Örnek sayılar için ikiye tümleyen çıkarmasını uygula ¦ Çıkarma sonucundan elde ve sıfır bayraklarını oku ¦ Bayrak değerlerinin büyüklük koşulunu sağladığını doğrula}}
> İşlemcilerde CMP komutu tam olarak bu şekilde çalışır.

? klasik
BCD toplayıcının neden ikinci bir ikili toplayıcı ve düzeltme devresi gerektirdiğini açıklayınız. 9 + 9 + 1 (elde) işlemini adım adım izleyiniz.
= 4 bitlik ikili toplayıcı 0–19 arası sonuçları 0–15 ve elde olarak verir; BCD'de 10–19 iki rakamla (onlar ve birler) gösterilmelidir. Toplam > 9 ise 6 eklemek 16 tabanından 10 tabanına geçiş sağlar. 9 + 9 + 1 = 19: 1001 + 1001 + 1 = 1 0011 ⇒ K = 1 ⇒ C = 1 ⇒ 0011 + 0110 = 1001 ⇒ BCD sonuç: elde 1, rakam 1001 ⇒ 19 ✓. Puanlama: gerekçe 4, adımlar 6. {{neden: BCD rakamlarını ve giriş eldesini ilk toplayıcıda topla ¦ İkili toplamdan taşan eldenin bir olduğunu belirle ¦ K bir olduğundan düzeltme koşulunun sağlandığını gör ¦ İkinci toplayıcıda birler basamağına düzeltme sabitini ekle ¦ Onlar eldesini ve düzeltilmiş birler rakamını birlikte yaz ¦ BCD gösteriminin beklenen onlu sonucu verdiğini doğrula}}
> Düzeltme toplayıcısının eldesi kullanılmaz; BCD eldesi C'dir.

? klasik
Bir 4 bitlik dalgalı toplayıcıda her XOR kapısının gecikmesi 3 ns, AND ve OR kapılarının gecikmesi 2 ns'dir. Tam toplayıcı S = x ⊕ y ⊕ z ve C = xy + z(x ⊕ y) olarak kurulmuştur. En kötü durumda S₃'ün hazır olma süresini bulunuz.
= İlk kat: x ⊕ y: 3 ns; C₁ = xy + z(x ⊕ y): AND (3 + 2 = 5) sonra OR ⇒ 7 ns. Sonraki katlarda x ⊕ y zaten 3 ns'de hazır; Cᵢ geldikten sonra AND + OR = 4 ns ⇒ C₂ = 11, C₃ = 15 ns. S₃ = (x₃ ⊕ y₃) ⊕ C₃ ⇒ 15 + 3 = 18 ns. Puanlama: C₁ 3, C₂–C₃ 4, S₃ 3. {{neden: İlk kattaki en uzun elde yolunun kapı gecikmelerini topla ¦ OR gecikmesini ekleyerek C₁ hazır olma süresini bul ¦  ¦ Her yeni kat için AND ve OR gecikmesini birikimli ekle ¦ Son toplam bitinin kritik yol ifadesini yaz ¦ C₃ süresine son XOR kapısının gecikmesini ekle}}
> Kritik yol, elde zinciri ve son XOR'dan oluşur.
