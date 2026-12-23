# 9. Hafta: Kod Çözücüler, Kodlayıcılar ve Çoklayıcılar

## kolay

? coktan
3'ten 8'e bir kod çözücünün (decoder) her çıkışı neye karşılık gelir?
- Bir maksterime
* Bir minterime
- Bir girişin tümleyenine
- İki girişin XOR'una
- Bir flip-flop çıkışına
> Dᵢ = mᵢ. {{neden: Kod çözücünün her çıkışını ilgili minterime eşle}}

? coktan
4'e 1 MUX'ta kaç seçme girişi vardır?
- 1
- 3
* 2
- 4
- 8
> 2² = 4 veri girişi.

? coktan
2'ye 1 MUX'un çıkış ifadesi hangisidir?
- Y = SI₀ + S'I₁
- Y = I₀ ⊕ I₁
- Y = S(I₀ + I₁)
* Y = S'I₀ + SI₁
- Y = I₀I₁
> S = 0 ⇒ I₀, S = 1 ⇒ I₁. {{neden: Seçme girişinin sıfır olduğu durumu incele ¦ İlk veri girişini seçip diğer duruma geç ¦ Seçme girişi birken ikinci veri girişini çıkışa aktar}}

? coktan
Öncelikli kodlayıcının sıradan kodlayıcıdan farkı nedir?
- Daha fazla çıkışı vardır
- Minterim üretir
- Seçme girişleri vardır
- Yalnızca bir giriş kabul eder
* Birden çok giriş aktifken en yüksek öncelikli girişin kodunu verir
> Ayrıca geçerli (V) çıkışı vardır.

? coktan
Üç durumlu tamponun kontrol girişi pasif iken çıkışı hangi durumdadır?
* Yüksek empedans (Z)
- 0
- 1
- Girişin tersi
- Belirsiz
> Çıkış hattan elektriksel olarak ayrılmış gibidir.

? dy
Yetkilendirme (enable) girişli bir kod çözücü, çoğullama çözücü (DEMUX) olarak kullanılabilir.
= doğru
> Enable girişi veri girişi olarak kullanılır.

? klasik
2'den 4'e kod çözücünün doğruluk tablosunu ve çıkış ifadelerini yazınız; yetkilendirme (E) girişli sürümünün ifadelerini belirtiniz.
= Girişler A, B: AB = 00 ⇒ D₀ = 1; 01 ⇒ D₁; 10 ⇒ D₂; 11 ⇒ D₃. D₀ = A'B', D₁ = A'B, D₂ = AB', D₃ = AB. Enable'lı: Dᵢ = E · mᵢ ⇒ D₀ = EA'B', D₁ = EA'B, D₂ = EAB', D₃ = EAB; E = 0 ⇒ tüm çıkışlar 0. Puanlama: tablo 3, ifadeler 4, enable 3. {{neden: İlk giriş kombinasyonunu ele al ¦ İlgili çıkışı etkinleştirip sıradaki girişe geç ¦ İlgili çıkışı etkinleştirip sıradaki girişe geç ¦ İlgili çıkışı etkinleştirip son girişe geç ¦ Son giriş kombinasyonu için etkin çıkışı yaz ¦ Her çıkışı karşılık geldiği minterim ifadesiyle yaz ¦ Yetkilendirme girişini her minterimle AND işlemine sok ¦ Her çıkış için E çarpanlı ifadeleri açıkça yaz ¦ Yetkilendirme girişinin sıfır olduğu durumu incele ¦ AND çarpımı nedeniyle tüm çıkışların sıfırlandığını belirt}}
> Devre: 2 NOT + 4 AND (enable'lıda 3 girişli AND).

? klasik
Tam toplayıcıyı bir 3'ten 8'e kod çözücü ve OR kapılarıyla gerçekleyiniz.
= S = Σm(1, 2, 4, 7), C = Σm(3, 5, 6, 7). Decoder girişleri x, y, z; S = D₁ + D₂ + D₄ + D₇ (4 girişli OR), C = D₃ + D₅ + D₆ + D₇ (4 girişli OR). Toplam: 1 decoder + 2 OR. Puanlama: minterimler 4, bağlantılar 4, sonuç 2. {{neden: Tam toplayıcı çıkışlarını doğruluk tablosundan minterim toplamı olarak yaz ¦ İlgili decoder çıkışlarını her fonksiyon için OR kapısıyla birleştir}}
> Decoder tüm minterimleri ürettiğinden birden fazla fonksiyon paylaşılabilir.

? klasik
8'den 3'e kodlayıcının çıkış ifadelerini yazınız. Bu kodlayıcıda iki giriş aynı anda 1 olduğunda (örneğin D₃ ve D₅) ne olur?
= x = D₄ + D₅ + D₆ + D₇, y = D₂ + D₃ + D₆ + D₇, z = D₁ + D₃ + D₅ + D₇. D₃ ve D₅ birlikte 1 ise x = 1 (D₅), y = 1 (D₃), z = 1 ⇒ 111 = 7; hatalı kod üretilir. Ayrıca hiçbir giriş yokken 000 çıkar ve D₀ ile karışır. Puanlama: ifadeler 6, sorun 4. {{neden: Her çıkış bitinin bir olduğu giriş indislerini OR ile topla ¦ İki girişi aynı anda bir alıp çıkış ifadelerini değerlendir ¦ Çıkış bitlerinin beklenen girişlerden farklı bir kod verdiğini göster}}
> Bu sorunlar öncelikli kodlayıcı ve V çıkışıyla çözülür.

? klasik
4'e 1 MUX'un çıkış ifadesini yazınız ve S₁S₀ = 10 iken çıkışın hangi girişe eşit olduğunu ifadeden gösteriniz.
= Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃. S₁ = 1, S₀ = 0: ilk iki terim (S₁' = 0) ve son terim (S₀ = 0) 0 olur; S₁S₀' = 1 ⇒ Y = I₂. Puanlama: ifade 5, hesap 5. {{neden: Sıfırlanmayan tek seçme çarpımının bir olduğunu belirle ¦ Kalan terimden çıkışın I₂ girişine eşit olduğunu yaz}}
> Her seçme kombinasyonu bir minterimdir; MUX = minterim × veri girişi.

? klasik
F(A, B, C) = Σm(1, 3, 5, 6) fonksiyonunu 4'e 1 MUX ile gerçekleyiniz (seçme girişleri A ve B).
= AB = 00: m0 = 0, m1 = 1 ⇒ I₀ = C. AB = 01: m2 = 0, m3 = 1 ⇒ I₁ = C. AB = 10: m4 = 0, m5 = 1 ⇒ I₂ = C. AB = 11: m6 = 1, m7 = 0 ⇒ I₃ = C'. Bağlantı: S₁ = A, S₀ = B, I₀ = I₁ = I₂ = C, I₃ = C'. Puanlama: her veri girişi 2, bağlantı 2. {{neden: İlk seçme çifti için C'ye karşılık gelen minterimleri oku ¦ Çıkışı C cinsinden yazıp sıradaki seçme çiftini incele ¦ Çıkışı C cinsinden yazıp sıradaki seçme çiftini incele ¦ Çıkışı C cinsinden yazıp son seçme çiftini incele ¦ Son çiftte çıkış C'nin tersi olduğundan C' yaz ¦ Bulunan seçme ve veri bağlantılarını özetle}}
> Her veri girişi 0, 1, C veya C' olabilir.

? klasik
1'den 4'e çoğullama çözücünün (DEMUX) çıkış ifadelerini yazınız ve bir 2'den 4'e enable'lı decoder ile ilişkisini açıklayınız.
= Y₀ = S₁'S₀'D, Y₁ = S₁'S₀D, Y₂ = S₁S₀'D, Y₃ = S₁S₀D. Enable'lı decoder: Dᵢ = E · mᵢ(A, B). Seçme girişleri A, B ve enable E = D (veri) alınırsa çıkışlar DEMUX ifadeleriyle aynıdır. Puanlama: ifadeler 6, ilişki 4. {{neden: Veri girişi D'yi her seçme minterimiyle AND işlemine sok ¦ Karşılaştırma için yetkilendirmeli kod çözücünün çıkış ifadesini yaz}}
> Bu yüzden 74138 gibi entegreler "decoder/demultiplexer" olarak adlandırılır.

## orta

? coktan
F(A, B, C) = Σm(0, 1, 3, 6, 7) 4'e 1 MUX ile (seçmeler A, B) gerçeklenirken veri girişleri (I₀, I₁, I₂, I₃) ne olmalıdır?
- 1, C', 0, 1
* 1, C, 0, 1
- C, C, 0, 1
- 1, C, 1, 0
- 0, C, 1, 1
> AB = 01: m2 = 0, m3 = 1 ⇒ C. {{neden: İkinci seçme çifti için ilgili minterim değerlerini oku ¦ Çıkış C ile aynı olduğundan I₁ girişini C seç}}

? coktan
4 girişli öncelikli kodlayıcıda (D₃ en yüksek öncelik) y çıkışının ifadesi hangisidir?
- D₁ + D₃
- D₂ + D₃
* D₃ + D₁D₂'
- D₁D₃
- D₀ + D₁
> y = 1: D₃ aktif (11) veya D₂ pasifken D₁ aktif (01).

? coktan
4'ten 16'ya bir kod çözücü en az kaç adet enable'lı 3'ten 8'e kod çözücüyle kurulabilir?
- 1
- 3
- 4
* 2
- 8
> En anlamlı bit iki decoder'ın enable'larını seçer (A ve A').

? coktan
8'e 1 MUX ile 4 değişkenli bir fonksiyon gerçeklenirken veri girişlerine bağlanabilecek değerler hangileridir?
- Yalnızca 0 ve 1
- A, B, C, D
- Yalnızca D
- Herhangi bir fonksiyon
* 0, 1, D ve D'
> Seçmelere A, B, C; veri girişlerine son değişken veya sabitler.

? coktan
Aktif-düşük çıkışlı bir 3'ten 8'e decoder (74138) ile F = Σm(1, 4, 6) gerçeklemek için hangi kapı kullanılır?
* NAND
- OR
- AND
- NOR
- XOR
> Seçilen çıkış 0 olduğundan F = (D₁' D₄' D₆')' = NAND. {{neden: De Morgan kuralıyla minterim toplamını aktif-düşük çıkışların NAND'ına çevir}}

? dy
n değişkenli her Boole fonksiyonu tek bir 2ⁿ⁻¹'e 1 MUX ve (gerekirse) bir tersleyiciyle gerçeklenebilir.
= doğru
> Veri girişleri 0, 1, x, x' değerlerinden birini alır.

? klasik
4 girişli öncelikli kodlayıcının (D₃ en yüksek öncelik) doğruluk tablosunu yazınız; x, y ve V çıkışlarını K-map ile sadeleştiriniz.
= Tablo: 0000 ⇒ V = 0 (x, y önemsiz); 0001 ⇒ 00; 001X ⇒ 01; 01XX ⇒ 10; 1XXX ⇒ 11; bu dört durumda V = 1. x = 1 ⇔ D₃ veya D₂ aktif ⇒ x = D₂ + D₃. y = 1 ⇔ D₃ aktif veya (D₃ = 0, D₂ = 0, D₁ = 1) ⇒ y = D₃ + D₂'D₁. V = D₀ + D₁ + D₂ + D₃. Puanlama: tablo 4, x 2, y 3, V 1. {{neden: Hiçbir girişin etkin olmadığı durumu ele al ¦ Geçerli bitini sıfır yapıp yalnızca D₀ etkin durumuna geç ¦ D₀ kodunu yazıp D₁ öncelikli duruma geç ¦ D₁ kodunu yazıp D₂ öncelikli duruma geç ¦ D₂ kodunu yazıp en öncelikli D₃ durumuna geç ¦ D₃ kodunu yaz ve etkin durumlarda V'yi bir yap ¦ x çıkışının bir olduğu öncelik durumlarını belirle ¦ Belirlenen koşulları OR kapısıyla ifade et ¦ y çıkışının bir olduğu öncelik koşullarını listele ¦ K-map veya yutma kuralıyla D₃' terimini sadeleştir ¦ En az bir giriş etkinse V bir olduğundan hepsini OR ile topla}}
> y için D₃'ün kapsadığı hücreler sayesinde D₃'D₂'D₁ terimi D₂'D₁'e sadeleşir.

? klasik
İki adet enable'lı 3'ten 8'e kod çözücüden bir 4'ten 16'ya kod çözücü kurunuz; giriş bağlantılarını ve çıkış numaralandırmasını açıklayınız.
= Girişler A (en anlamlı), B, C, D. Her iki decoder'ın seçme girişlerine B, C, D bağlanır. Decoder 1'in enable'ı E = A' (çıkışları D₀–D₇), decoder 2'nin enable'ı E = A (çıkışları D₈–D₁₅). A = 0 iken yalnızca birinci, A = 1 iken yalnızca ikinci decoder aktif olur. Puanlama: seçme bağlantıları 3, enable bağlantıları 4, numaralandırma 3.
> A' için bir NOT kapısı gerekir (veya bir decoder aktif-düşük enable'lıysa doğrudan A).

? klasik
F(A, B, C) = Σm(1, 2, 6, 7) fonksiyonunu (a) 8'e 1 MUX ile, (b) 4'e 1 MUX ile (seçmeler A, B) gerçekleyiniz.
= (a) Seçmeler A, B, C; I₀…I₇ = doğruluk tablosu: 0, 1, 1, 0, 0, 0, 1, 1. (b) AB = 00: m0 = 0, m1 = 1 ⇒ C; 01: m2 = 1, m3 = 0 ⇒ C'; 10: m4 = 0, m5 = 0 ⇒ 0; 11: m6 = 1, m7 = 1 ⇒ 1. I₀ = C, I₁ = C', I₂ = 0, I₃ = 1. Puanlama: (a) 4, (b) 6. {{neden: İlk seçme çifti için ilgili minterim değerlerini oku ¦ I₀ değerini C yazıp sıradaki seçme çiftini incele ¦ I₁ değerini C' yazıp sıradaki seçme çiftini incele ¦ I₂ değerini sıfır yazıp son seçme çiftini incele ¦ I₃ değerini bir yazıp tüm veri girişlerini özetle}}
> 4'e 1 MUX daha ucuzdur; C' için bir tersleyici yeterlidir.

? klasik
F(A, B, C, D) = Σm(2, 3, 5, 7, 11, 13) (4 bitlik asal sayı sezici) fonksiyonunu 8'e 1 MUX ile gerçekleyiniz (seçmeler A, B, C).
= ABC = 000: m0 = 0, m1 = 0 ⇒ I₀ = 0. 001: m2 = 1, m3 = 1 ⇒ I₁ = 1. 010: m4 = 0, m5 = 1 ⇒ I₂ = D. 011: m6 = 0, m7 = 1 ⇒ I₃ = D. 100: m8 = 0, m9 = 0 ⇒ I₄ = 0. 101: m10 = 0, m11 = 1 ⇒ I₅ = D. 110: m12 = 0, m13 = 1 ⇒ I₆ = D. 111: m14 = 0, m15 = 0 ⇒ I₇ = 0. Puanlama: her veri girişi yaklaşık 1,25. {{neden: İlk seçme üçlüsü için ilgili minterim değerlerini oku ¦ İki minterim de sıfır olduğundan I₀'ı sıfır seç ¦ Sıradaki seçme üçlüsü için minterim değerlerini oku ¦ İki minterim de bir olduğundan I₁'i bir seç ¦ Sıradaki seçme üçlüsü için minterim değerlerini oku ¦ I₂'yi D seçip sıradaki seçme üçlüsünün minterimlerini oku ¦ I₃'ü D seçip sıradaki seçme üçlüsünün minterimlerini oku ¦ İki minterim de sıfır olduğundan I₄'ü sıfır seç ¦ Sıradaki seçme üçlüsü için minterim değerlerini oku ¦ I₅'i D seçip sıradaki seçme üçlüsünün minterimlerini oku ¦ I₆'yı D seçip son seçme üçlüsünün minterimlerini oku ¦ İki minterim de sıfır olduğundan I₇'yi sıfır seç}}
> K-map ile 4 terim gereken fonksiyon, tek bir MUX ile kurulur.

? klasik
Bir veri yolunda dört kaynak (R₀–R₃) aynı hatta üç durumlu tamponlarla bağlıdır. Yalnızca bir kaynağın aynı anda yola sürmesini sağlayan seçme devresini tasarlayınız. İki tampon aynı anda aktif olursa ne olur?
= 2 bitlik seçme kodu S₁S₀ bir 2'den 4'e decoder'a girer; decoder çıkışları D₀–D₃ tamponların kontrol girişlerine bağlanır. Herhangi bir anda yalnızca bir Dᵢ = 1 olduğundan yalnızca bir kaynak yola bağlanır. İki tampon birden aktif olursa ve farklı değerler sürerse hat üzerinde çatışma (kısa devre benzeri akım) oluşur, değer belirsizleşir ve devre zarar görebilir. Puanlama: decoder kullanımı 5, çatışma açıklaması 5.
> Ortak yol (bus) yapıları bilgisayarlarda bellek ve çevre birimlerini bağlar.

? klasik
Bir 8'e 1 MUX'u iki adet 4'e 1 MUX ve bir 2'ye 1 MUX ile kurunuz; seçme girişlerinin bağlantısını açıklayınız.
= Seçme bitleri S₂S₁S₀. MUX1: I₀–I₃, seçmeler S₁S₀. MUX2: I₄–I₇, seçmeler S₁S₀. Son 2'ye 1 MUX: girişleri MUX1 ve MUX2 çıkışları, seçmesi S₂. S₂ = 0 ⇒ I₀–I₃'ten biri, S₂ = 1 ⇒ I₄–I₇'den biri çıkar. Puanlama: alt MUX'lar 5, son MUX 3, açıklama 2. {{neden: En anlamlı seçme bitinin sıfır olduğu durumu incele ¦ İlk alt MUX çıkışının seçildiğini belirtip diğer duruma geç ¦ İkinci alt MUX çıkışının seçildiğini belirt}}
> Alternatif: enable'lı 4'e 1 MUX'lar ve bir OR kapısı.

## zor

? coktan
F(A, B, C, D) = Σm(0, 4, 5, 7, 8, 9, 13, 15) fonksiyonu 8'e 1 MUX (seçmeler A, B, C) ile gerçeklenirken I₀ ve I₂ girişleri ne olmalıdır?
- I₀ = D, I₂ = 0
* I₀ = D', I₂ = 1
- I₀ = 1, I₂ = D
- I₀ = 0, I₂ = D'
- I₀ = D', I₂ = D
> ABC = 000: m0 = 1, m1 = 0 ⇒ D'; 010: m4 = 1, m5 = 1 ⇒ 1. {{neden: I₀ için ilgili seçme üçlüsünün minterimlerini oku ¦ I₀'ı D' seçip I₂ için minterimleri oku ¦ İki minterim de bir olduğundan I₂'yi bir seç}}

? coktan
Bir 3'ten 8'e decoder ile hem F₁ = Σm(1, 3, 5, 7) hem F₂ = Σm(0, 1, 2, 3, 4, 5, 6) gerçeklenecektir. F₂ için en ekonomik bağlantı hangisidir?
- 7 girişli OR
- 7 girişli AND
* D₇ çıkışına bir NOT (F₂ = D₇')
- 7 girişli NAND
- D₀ ile D₆'nın XOR'u
> F₂' = m7 olduğundan F₂ = m7'.

? coktan
MUX kullanılarak bir XOR (A ⊕ B) en az nasıl gerçeklenir?
- 4'e 1 MUX, seçmeler A, B, veri 1, 0, 0, 1
- 2'ye 1 MUX, seçme A, I₀ = B', I₁ = B
- 2'ye 1 MUX, seçme A, I₀ = 0, I₁ = 1
* 2'ye 1 MUX, seçme A, I₀ = B, I₁ = B'
- Gerçeklenemez
> A = 0 ⇒ B, A = 1 ⇒ B'. {{neden: Seçme girişi A'nın sıfır olduğu durumu incele ¦ XOR çıkışı B olduğundan I₀'ı belirleyip diğer duruma geç ¦ A birken XOR çıkışı B'nin tersi olduğundan I₁'i B' seç}}

? coktan
8 girişli öncelikli kodlayıcıda (D₇ en yüksek öncelik) D₅, D₂ ve D₀ aynı anda aktifse çıkış kodu nedir?
- 010
- 000
- 111
- 111 ve V = 0
* 101
> En yüksek öncelikli aktif giriş D₅.

? coktan
Bir 4'e 1 MUX ile 3 değişkenli fonksiyon gerçeklenirken seçme girişlerine A ve C (B değil) bağlanırsa veri girişleri hangi değişken cinsinden yazılır?
* B
- A
- C
- A ve C
- Sabitler
> Seçmelere bağlanmayan değişken veri girişlerinde kullanılır.

? dy
Bir 2ⁿ'e 1 MUX, n değişkenli her fonksiyonu yalnızca 0 ve 1 sabitlerini veri girişlerine bağlayarak gerçekleyebilir.
= doğru
> Veri girişleri doğrudan doğruluk tablosu çıkışlarıdır.

? klasik
F(A, B, C, D) = Σm(0, 4, 5, 7, 8, 9, 13, 15) fonksiyonunu 8'e 1 MUX ile gerçekleyiniz (seçmeler A, B, C); sonucu K-map ile bulunan sade ifadeyle karşılaştırınız.
= ABC = 000 (m0 = 1, m1 = 0) ⇒ I₀ = D'; 001 (m2, m3 = 0) ⇒ I₁ = 0; 010 (m4, m5 = 1) ⇒ I₂ = 1; 011 (m6 = 0, m7 = 1) ⇒ I₃ = D; 100 (m8, m9 = 1) ⇒ I₄ = 1; 101 (m10, m11 = 0) ⇒ I₅ = 0; 110 (m12 = 0, m13 = 1) ⇒ I₆ = D; 111 (m14 = 0, m15 = 1) ⇒ I₇ = D. K-map: F = A'C'D' + BD + AB'C' (3 terim, 8 literal; 3 AND + 1 OR). MUX çözümü tek entegre + bir tersleyici. Puanlama: veri girişleri 6, K-map 3, karşılaştırma 1. {{neden: İlk seçme üçlüsünün minterim değerlerini oku ¦ Çıkış D'nin tersi olduğundan I₀'ı D' seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ İki minterim de sıfır olduğundan I₁'i sıfır seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ İki minterim de bir olduğundan I₂'yi bir seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ Çıkış D ile aynı olduğundan I₃'ü D seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ İki minterim de bir olduğundan I₄'ü bir seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ İki minterim de sıfır olduğundan I₅'i sıfır seç ¦ Sıradaki seçme üçlüsünün minterim değerlerini oku ¦ Çıkış D ile aynı olduğundan I₆'yı D seç ¦ Son seçme üçlüsünün minterim değerlerini oku ¦ I₇'yi D seçip fonksiyonu K-map ile ayrıca sadeleştir}}
> MUX çözümü sadeleştirme gerektirmez; doğruluk tablosu yeterlidir.

? klasik
F(A, B, C) = Σm(1, 2, 4, 7) (tek eşlik) fonksiyonunu 4'e 1 MUX ile, seçme girişlerine (a) A ve B, (b) B ve C bağlayarak gerçekleyiniz.
= (a) Seçmeler A, B; veri C cinsinden: AB = 00: m0 = 0, m1 = 1 ⇒ C; 01: m2 = 1, m3 = 0 ⇒ C'; 10: m4 = 1, m5 = 0 ⇒ C'; 11: m6 = 0, m7 = 1 ⇒ C. (b) Seçmeler B, C; veri A cinsinden: BC = 00: m0 = 0, m4 = 1 ⇒ A; 01: m1 = 1, m5 = 0 ⇒ A'; 10: m2 = 1, m6 = 0 ⇒ A'; 11: m3 = 0, m7 = 1 ⇒ A. Puanlama: (a) 5, (b) 5. {{neden: İlk seçme çifti için C'ye karşılık gelen minterimleri oku ¦ I₀'ı C seçip sıradaki seçme çiftinin minterimlerini oku ¦ I₁'i C' seçip sıradaki seçme çiftinin minterimlerini oku ¦ I₂'yi C' seçip son seçme çiftinin minterimlerini oku ¦ Son çiftte çıkış C ile aynı olduğundan I₃'ü C seç ¦ B ve C seçiliyken A'ya karşılık gelen minterimleri oku ¦ I₀'ı A seçip sıradaki seçme çiftinin minterimlerini oku ¦ I₁'i A' seçip sıradaki seçme çiftinin minterimlerini oku ¦ I₂'yi A' seçip son seçme çiftinin minterimlerini oku ¦ Son çiftte çıkış A ile aynı olduğundan I₃'ü A seç}}
> Seçmelere bağlanmayan değişkenin her iki değeri için ilgili minterimlere bakılır.

? klasik
Aktif-düşük çıkışlı bir 3'ten 8'e decoder (seçilen çıkış 0) kullanarak F₁ = Σm(1, 4, 6) ve F₂ = Σm(0, 2, 3, 5, 7) fonksiyonlarını gerçekleyiniz; hangi kapıların kullanıldığını gerekçelendiriniz.
= Aktif-düşük çıkış Yᵢ = mᵢ'. F₁ = m1 + m4 + m6 = (m1' m4' m6')' = NAND(Y₁, Y₄, Y₆) (3 girişli NAND). F₂ = Σm(0, 2, 3, 5, 7) = (F₂')' ve F₂' = Σm(1, 4, 6) = F₁ ⇒ F₂ = F₁' = AND(Y₁, Y₄, Y₆) (3 girişli AND) — 5 girişli NAND yerine daha ekonomik. Puanlama: aktif-düşük yorumu 3, F₁ 3, F₂ 4. {{neden: Aktif-düşük kod çözücü çıkışlarını minterim tümleyeni olarak tanımla ¦ De Morgan kuralıyla minterim toplamını ilgili çıkışların NAND'ına dönüştür ¦ F₂'nin tümleyeninin F₁ ile aynı minterimleri içerdiğini fark et ¦ F₁ NAND ifadesinin tümleyenini alarak daha az girişli AND kapısı kullan}}
> Aktif-düşük çıkışlar için OR yerine NAND, NOR yerine AND kullanılır.

? klasik
Bir kesme denetleyicisinde 8 kesme isteği (I₀–I₇, I₇ en öncelikli) vardır. Öncelikli kodlayıcının en anlamlı çıkış biti x₂ ve geçerli çıkışı V için ifadeleri yazınız; I₆ ve I₃ birlikte aktifken çıkışları belirtiniz.
= x₂ = 1 ⇔ en yüksek aktif istek 4–7 ⇒ x₂ = I₄ + I₅ + I₆ + I₇. V = I₀ + I₁ + … + I₇. I₆ ve I₃ aktif: en yüksek I₆ ⇒ kod 110, V = 1 (x₂ = 1, x₁ = 1, x₀ = 0). Puanlama: x₂ 4, V 2, örnek 4. {{neden: En anlamlı çıkış bitinin bir olduğu öncelik aralığını belirle ¦ Belirlenen yüksek öncelikli istekleri OR kapısıyla topla ¦ Herhangi bir istek etkinse V bir olduğundan tümünü OR ile topla ¦ Öncelik sırasına göre iki istekten yüksek olanı seç ¦ Seçilen isteğin ikili kodunu ve geçerlilik bitini yaz}}
> x₁ = I₇ + I₆ + I₅'I₄'(I₃ + I₂); x₀ ifadesi daha karmaşıktır.

? klasik
Bir 2'ye 1 MUX'un evrensel olduğunu (NOT, AND ve OR'u gerçekleyebildiğini) gösteriniz; giriş bağlantılarını belirtiniz.
= Y = S'I₀ + SI₁. NOT x: S = x, I₀ = 1, I₁ = 0 ⇒ Y = x'. AND xy: S = x, I₀ = 0, I₁ = y ⇒ Y = xy. OR x + y: S = x, I₀ = y, I₁ = 1 ⇒ Y = x'y + x = x + y. Sabitler 0 ve 1 erişilebilir olduğundan MUX tek başına evrenseldir. Puanlama: NOT 3, AND 3, OR 3, sonuç 1. {{neden: İkiye bir MUX çıkış ifadesini yaz ¦ Tümleyen üretmek için seçme ve sabit veri girişlerini ata ¦ Atanan değerleri MUX ifadesinde yerine koyarak NOT elde et ¦ AND işlemi için seçme ve veri girişlerini ata ¦ Atanan değerleri MUX ifadesinde yerine koyarak AND elde et ¦ OR işlemi için seçme ve veri girişlerini ata ¦ Yutma kuralıyla OR elde edip evrensellik sonucuna ulaş}}
> FPGA'ların temel hücrelerinde MUX'lar ve arama tabloları kullanılır.

? klasik
16 bitlik bir veri yolundan 4 kaynaktan birinin seçilmesi isteniyor. (a) 4'e 1 MUX'larla, (b) üç durumlu tamponlarla iki çözüm tasarlayınız; gereken bileşen sayılarını karşılaştırınız.
= (a) Her bit için bir 4'e 1 MUX: 16 adet 4'e 1 MUX; seçme girişleri (S₁S₀) hepsine ortak. (b) Her kaynak için 16 adet üç durumlu tampon: 4 × 16 = 64 tampon + tamponların kontrolü için bir 2'den 4'e decoder. Tampon çözümünde kaynaklar fiziksel olarak tek bir ortak yolu paylaşır (ekleme kolay, kablolama az); MUX çözümünde her bit için ayrı seçim devresi bulunur. Puanlama: (a) 4, (b) 4, karşılaştırma 2.
> Büyük sistemlerde ortak yol (bus) yapısı kablo sayısını azaltır.

## orta

? klasik
Bir 3'ten 8'e decoder ile F₁(A, B, C) = Σm(0, 1, 2, 3, 4, 5, 6) ve F₂(A, B, C) = Σm(1, 3, 5, 7) fonksiyonlarını en ekonomik biçimde gerçekleyiniz.
= F₁'in yedi minterimi var; tümleyeni F₁' = m7 tek minterimdir ⇒ F₁ = D₇' ⇒ yalnızca bir NOT (7 girişli OR yerine). F₂ = D₁ + D₃ + D₅ + D₇ (4 girişli OR); ayrıca F₂ = C olduğu fark edilirse hiç kapı gerekmez. Puanlama: F₁ 5, F₂ 3, gözlem 2. {{neden:  ¦ Tek eksik minterimin çıkışını tersleyerek F₁'i elde et ¦  ¦ F₂'nin minterim çıkışlarını OR kapısıyla birleştir}}
> Minterim sayısı yarıdan fazlaysa tümleyeni kullanmak ekonomiktir.

## zor

? klasik
8 girişli öncelikli kodlayıcıda (I₇ en yüksek öncelik) x₁ çıkışının ifadesini türetiniz.
= x₁ = 1 ⇔ en yüksek aktif istek 2, 3, 6 veya 7'dir. 7 veya 6 aktifse (daha yüksek öncelik yok): I₇ + I₆. 3 veya 2'nin en yüksek olması için 4–7 pasif olmalı: I₇'I₆'I₅'I₄'(I₃ + I₂). x₁ = I₇ + I₆ + I₇'I₆'I₅'I₄'(I₃ + I₂) = I₇ + I₆ + I₅'I₄'(I₃ + I₂) (x + x'y = x + y kuralı). Puanlama: koşulların belirlenmesi 5, sadeleştirme 5. {{neden: Koşulları toplayıp yutma kuralıyla gereksiz I₇' ve I₆' çarpanlarını at}}
> Kontrol: I₅ ve I₂ aktif ⇒ en yüksek 5 = 101 ⇒ x₁ = 0; ifade: 0 + 0 + 0 = 0 ✓. {{neden: Doğrulama için iki etkin kesme girişi seç ¦ Öncelik sırasına göre yüksek olanın ikili kodunu yaz ¦ İkili kodun orta bitinden beklenen x₁ değerini oku ¦ Giriş değerlerini türetilen x₁ ifadesinde yerine koyarak doğrula}}
