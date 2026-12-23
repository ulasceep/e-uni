# 10. Hafta: Tutucular ve Flip-Floplar

## kolay

? coktan
NOR kapılarıyla kurulan SR tutucuda S = 1, R = 0 uygulanırsa Q ne olur?
- 0
* 1
- Değişmez
- Belirsiz
- Q'
> Kur (set) durumu.

? coktan
NOR tabanlı SR tutucuda hangi giriş kombinasyonu yasaktır?
- S = 0, R = 0
- S = 0, R = 1
* S = 1, R = 1
- S = 1, R = 0
- Hiçbiri
> Q ve Q̄ ikisi birden 0 olur; tümleyen ilişkisi bozulur.

? coktan
JK flip-flopta J = K = 1 iken saat kenarında ne olur?
- Q = 0 olur
- Q = 1 olur
- Q değişmez
* Q terslenir
- Belirsiz
> JK'da 11 girişi tersleme (toggle) işlevidir.

? coktan
D flip-flopun karakteristik denklemi hangisidir?
- Q⁺ = D'
- Q⁺ = D ⊕ Q
- Q⁺ = DQ
- Q⁺ = D + Q
* Q⁺ = D
> Saat kenarında D değeri saklanır.

? coktan
T flip-flopun karakteristik denklemi hangisidir?
* Q⁺ = T ⊕ Q
- Q⁺ = T
- Q⁺ = TQ
- Q⁺ = T + Q
- Q⁺ = T'Q
> T = 1 ise tersle, T = 0 ise koru.

? dy
Tutucu (latch) seviye duyarlı, flip-flop ise kenar tetiklemelidir.
= doğru
> Tutucu enable seviyesi boyunca şeffaftır; flip-flop yalnızca kenarda örnekler.

? klasik
NOR kapılarıyla kurulan SR tutucunun devresini tarif ediniz, karakteristik tablosunu yazınız ve yasak durumun neden sorunlu olduğunu açıklayınız.
= Devre: iki NOR çapraz bağlı; Q = (R + Q̄)', Q̄ = (S + Q)'. Tablo: SR = 00 ⇒ Q değişmez; 01 ⇒ Q = 0; 10 ⇒ Q = 1; 11 ⇒ yasak. 11'de Q = Q̄ = 0 olur, çıkışlar birbirinin tersi olmaz; ardından girişler aynı anda 00'a dönerse hangi kapının önce değişeceğine göre son durum belirsizdir (yarış). Puanlama: devre 3, tablo 4, açıklama 3. {{neden: Çapraz bağlı NOR kapılarının çıkış denklemlerini yaz ¦ İki girişin sıfır olduğu tutma durumunu incele ¦ Önceki durumun korunduğunu yazıp sıfırlama girişine geç ¦ R etkin olduğundan çıkışı sıfırla ve kurma girişine geç ¦ S etkin olduğundan çıkışı bir yap ve son duruma geç ¦ İki giriş birlikte birken çıkışlar birbirinin tersi olmadığından yasak durum yaz}}
> NAND tabanlı S'R' tutucuda yasak durum S' = R' = 0'dır.

? klasik
D, JK ve T flip-flopların karakteristik tablolarını ve karakteristik denklemlerini yazınız.
= D: D = 0 ⇒ Q⁺ = 0, D = 1 ⇒ Q⁺ = 1; Q⁺ = D. JK: 00 ⇒ Q, 01 ⇒ 0, 10 ⇒ 1, 11 ⇒ Q'; Q⁺ = JQ' + K'Q. T: 0 ⇒ Q, 1 ⇒ Q'; Q⁺ = T ⊕ Q = TQ' + T'Q. Puanlama: D 2, JK 5, T 3. {{neden:  ¦ D flip-flopta sonraki durum girişe eşit olur ¦ D girişi doğrudan çıkışa aktarılır ¦ D flip-flopun karakteristik denklemini yaz ¦ JK girişleri pasifken önceki durum korunur ¦ K aktifken çıkış sıfırlanır ¦ J aktifken çıkış kurulur ¦ İki giriş aktifken çıkış terslenir ve karakteristik denklem yazılır ¦  ¦ T pasifken durum korunur ¦ T aktifken çıkış terslenir ve XOR biçiminde denklem yazılır}}
> JK denklemi K-map'ten türetilir: Q⁺ = 1 olan (J, K, Q) satırları.

? klasik
D, JK, T ve SR flip-flopların uyarma tablolarını (Q → Q⁺ geçişi için gerekli girişler) yazınız.
= 0 → 0: D = 0; JK = 0X; T = 0; SR = 0X. 0 → 1: D = 1; JK = 1X; T = 1; SR = 10. 1 → 0: D = 0; JK = X1; T = 1; SR = 01. 1 → 1: D = 1; JK = X0; T = 0; SR = X0. Puanlama: D 2, JK 3, T 2, SR 3. {{neden: D uyarması hedef sonraki duruma eşittir ¦ Koruma veya sıfırlama için J pasif, K farksız seçilir ¦ Durum değişmediği için T girişi pasif seçilir ¦ Kurma kapalı tutulur, sıfırlama girişi farksız bırakılır ¦ Sonraki durum için D girişi doğrudan verilir ¦ Kurma veya tersleme için J aktif, K farksız seçilir ¦ Durum değiştiği için T girişi aktif yapılır ¦ Çıkışı kurmak için S aktif, R pasif seçilir ¦ Sonraki durum için D girişi pasif yapılır ¦ Sıfırlama veya tersleme için K aktif, J farksız seçilir ¦ Durum değiştiği için T girişi aktif yapılır ¦ Çıkışı sıfırlamak için R aktif, S pasif seçilir ¦ Sonraki durum için D girişi aktif yapılır ¦ Koruma veya kurma için K pasif, J farksız seçilir ¦ Durum değişmediği için T girişi pasif yapılır ¦ Sıfırlama kapalı tutulur, kurma girişi farksız bırakılır}}
> Uyarma tablosu ardışıl devre tasarımında giriş denklemlerini bulmak için kullanılır.

? klasik
Başlangıçta Q = 0 olan bir JK flip-flopa ardışık saat kenarlarında JK = 10, 00, 11, 11, 01, 11 uygulanıyor. Her kenardan sonraki Q değerlerini bulunuz.
= 10 ⇒ kur ⇒ 1. 00 ⇒ değişmez ⇒ 1. 11 ⇒ tersle ⇒ 0. 11 ⇒ tersle ⇒ 1. 01 ⇒ sıfırla ⇒ 0. 11 ⇒ tersle ⇒ 1. Q dizisi: 1, 1, 0, 1, 0, 1. Puanlama: her kenar yaklaşık 1,7.
> Q⁺ = JQ' + K'Q ile de kontrol edilebilir.

? klasik
Başlangıçta Q = 0 olan bir T flip-flopa T = 1, 1, 0, 1, 1 dizisi uygulanıyor. Q dizisini bulunuz. T = 1'e sabitlenmiş bir T flip-flopun çıkış frekansının saat frekansına oranını belirtiniz.
= Q: 1, 0, 0, 1, 0. T = 1 sabitken her kenarda tersleme olur; çıkış iki saat periyodunda bir tam periyot tamamlar ⇒ frekans saatin yarısıdır (÷2 frekans bölücü). Puanlama: dizi 6, frekans 4.
> n adet zincirlenmiş T flip-flop saati 2ⁿ'e böler (asenkron sayıcı, 13. hafta).

? klasik
Kapılı D tutucunun yapısını açıklayınız ve SR tutucunun yasak durum sorununu nasıl çözdüğünü belirtiniz. C = 1 iken çıkışın davranışı nedir?
= Kapılı SR tutucunun girişlerine S = D·C ve R = D'·C uygulanır (D ve tersi). S ve R aynı anda 1 olamaz (D ve D' aynı anda 1 olmaz) ⇒ yasak durum oluşmaz. C = 1 iken Q = D (şeffaf: D'deki her değişim çıkışa geçer); C = 0 iken son değer tutulur. Puanlama: yapı 4, yasak durumun çözümü 3, davranış 3. {{neden: -}}
> Bu şeffaflık geri beslemeli devrelerde sorun yaratır; bu yüzden flip-flop kullanılır.

## orta

? coktan
Ana-köle (master-slave) D flip-flopta ana tutucu C = 1, köle tutucu C' = 1 iken şeffafsa çıkış hangi kenarda değişir?
- Yükselen kenarda
* Düşen kenarda
- Her iki kenarda
- C = 1 süresince
- Hiçbir zaman
> Köle, C 1'den 0'a inince ananın değerini çıkışa aktarır.

? coktan
D flip-flopla T flip-flop elde etmek için D girişine ne bağlanmalıdır?
- T
- T'
* T ⊕ Q
- TQ
- T + Q
> Q⁺ = D = T ⊕ Q. {{neden: D flip-flop denklemini T karakteristik denklemine eşitle}}

? coktan
JK flip-flopla D flip-flop elde etmek için hangi bağlantı yapılır?
- J = D, K = D
- J = D', K = D
- J = K = D
* J = D, K = D'
- J = 1, K = D
> Q⁺ = DQ' + DQ = D. {{neden: JK karakteristik denkleminde J ve K yerine yazıp sadeleştir}}

? coktan
NAND kapılarıyla kurulan S'R' tutucuda (aktif-düşük girişli) bellek (değişmez) durumu hangi girişle elde edilir?
- S' = 0, R' = 0
- S' = 0, R' = 1
- S' = 1, R' = 0
- Hiçbiri
* S' = 1, R' = 1
> NAND'da 1 girişi etkisizdir; 00 yasaktır.

? coktan
Başlangıçta Q = 1 olan bir NOR SR tutucuya SR = 00, 01, 00, 10, 00 uygulanırsa Q dizisi nedir?
* 1, 0, 0, 1, 1
- 1, 1, 0, 1, 0
- 0, 0, 1, 1, 1
- 1, 0, 1, 1, 0
- 1, 0, 0, 0, 1
> 00 korur, 01 sıfırlar, 10 kurar.

? dy
Kurulma (setup) süresi, saat kenarından sonra girişin kararlı kalması gereken süredir.
= yanlış
> Kurulma süresi kenardan önce, tutma (hold) süresi kenardan sonradır.

? klasik
JK flip-flopun karakteristik denklemini (Q⁺ = JQ' + K'Q) karakteristik tablodan K-map ile türetiniz.
= Q⁺ tablosu (J, K, Q): 000 → 0, 001 → 1, 010 → 0, 011 → 0, 100 → 1, 101 → 1, 110 → 1, 111 → 0. Q⁺ = Σm(1, 4, 5, 6). K-map: m4, m6 (J = 1, Q = 0) ⇒ JQ'; m1, m5 (K = 0, Q = 1) ⇒ K'Q. Q⁺ = JQ' + K'Q. Puanlama: tablo 4, K-map 4, sonuç 2. {{neden: Karakteristik tablodan çıkışın yüksek olduğu mintermleri listele ¦ Karnaugh haritasında komşu mintermleri grupla ¦ İlk grubun terimini yazıp diğer komşu mintermleri grupla ¦ İkinci grubun sadeleşmiş terimini çıkar ¦ Elde edilen grup terimlerini toplayarak karakteristik denklemi oluştur}}
> T flip-flop için J = K = T konursa Q⁺ = TQ' + T'Q = T ⊕ Q bulunur.

? klasik
D flip-flopu kullanarak bir JK flip-flop gerçekleyiniz: D girişinin ifadesini bulunuz ve kapı devresini tarif ediniz.
= Hedef: Q⁺ = JQ' + K'Q. D flip-flopta Q⁺ = D ⇒ D = JQ' + K'Q. Devre: Q' ve K' için tersleyiciler (veya FF'nin Q' çıkışı), 2 AND (J·Q', K'·Q), 1 OR ⇒ D girişi. Puanlama: denklem 5, devre 5. {{neden:  ¦ D flip-flopun karakteristik denklemini yaz ¦ Hedef denklemi D girişine eşitle ¦ VE kapılarının çıkışlarını VEYA kapısından geçirip D girişine bağla}}
> Herhangi bir FF, hedef FF'nin karakteristik denklemi kullanılarak D FF ile kurulabilir.

? klasik
JK flip-flopu kullanarak bir T flip-flop ve bir D flip-flop gerçekleyiniz; her biri için bağlantıları uyarma tablosuyla gerekçelendiriniz.
= T: J = K = T. T = 0 ⇒ JK = 00 (koru); T = 1 ⇒ JK = 11 (tersle) ⇒ Q⁺ = T ⊕ Q ✓. D: J = D, K = D'. D = 1 ⇒ JK = 10 (kur) ⇒ Q⁺ = 1; D = 0 ⇒ JK = 01 (sıfırla) ⇒ Q⁺ = 0 ✓. Puanlama: T 5, D 5. {{neden:  ¦ J ve K yerine T değerini yazıp JK tablosuna bak ¦  ¦ J ve K yerine T değerini yazıp tersleme modunu gör ¦ İki durumun T flip-flop davranışını sağladığını doğrula ¦  ¦  ¦ D değerini J ve K bağlantılarında yerine yaz ¦ JK kurma modundan sonraki çıkışı belirle ¦  ¦ D değerini J ve K bağlantılarında yerine yaz ¦ JK sıfırlama modundan sonraki çıkışı doğrula}}
> Uyarma tablosu: 0 → 1 için J = 1, 1 → 0 için K = 1 yeterlidir.

? klasik
Bir D tutucu ile bir pozitif kenar tetiklemeli D flip-flop aynı C/saat ve D sinyallerini alıyor. C, t = 0–10 ns arasında 1, 10–20 ns arasında 0, 20–30 ns arasında 1'dir. D, t = 0'da 0, t = 4 ns'de 1, t = 7 ns'de 0, t = 15 ns'de 1, t = 25 ns'de 0 olmaktadır. Her iki elemanın çıkışını zaman aralıklarıyla belirtiniz (başlangıçta Q = 0, gecikmeler ihmal).
= Tutucu (C = 1 iken şeffaf): 0–4: 0; 4–7: 1; 7–10: 0; 10–20 (tutar): 0; 20–25: C = 1 ve D = 1 ⇒ 1; 25–30: 0. Flip-flop (yalnızca yükselen kenarlarda örnekler: t = 0 ve t = 20): t = 0'da D = 0 ⇒ Q = 0; t = 20'de D = 1 ⇒ Q = 1 ve 30 ns'ye kadar 1. Puanlama: tutucu 5, flip-flop 5. {{neden: Şeffaf aralıkta D değişimlerini izle, kapalı aralıkta son değeri koru ¦  ¦ Şeffaf aralıktaki çıkışı yazıp flip-flop için yükselen kenarı incele ¦ İlk yükselen kenardaki D değerini çıkışa aktar ¦  ¦ Yükselen kenarda D değerini yakalayıp sonraki kenara dek koru}}
> Tutucu 4–7 ns arasındaki kısa darbeyi geçirdi; flip-flop görmezden geldi.

? klasik
Asenkron PRESET ve CLEAR girişlerinin işlevini açıklayınız. Aktif-düşük PRE' ve CLR' girişli bir D flip-flopta PRE' = 1, CLR' = 0 iken saat ve D ne olursa olsun çıkış nedir? İkisi birden 0 olursa ne olur?
= PRESET (kur) ve CLEAR (sil), saatten bağımsız olarak çıkışı hemen 1 veya 0 yapar; güç açılışında başlangıç durumu vermek için kullanılır. PRE' = 1, CLR' = 0 ⇒ Q = 0 (silme önceliklidir, saat etkisiz). PRE' = CLR' = 0 ⇒ yasak durum (çoğu entegrede Q = Q̄ = 1 olur, sonuç belirsizdir). Puanlama: işlev 4, örnek 3, yasak durum 3. {{neden:  ¦ Aktif-düşük CLR' girişi etkin olduğundan çıkışı asenkron sıfırla ¦  ¦ Kurma ve silme aynı anda etkinleştiği için çelişki oluşur}}
> Normal çalışmada PRE' = CLR' = 1 tutulur.

? klasik
Bir senkron devrede flip-flopların yayılma gecikmesi 5 ns, kurulma süresi 3 ns ve iki flip-flop arasındaki kombinasyonel devrenin en uzun gecikmesi 12 ns'dir. En küçük saat periyodunu ve en yüksek saat frekansını bulunuz.
= T_min = t_pd(FF) + t_comb + t_setup = 5 + 12 + 3 = 20 ns. f_max = 1/T_min = 1/(20 ns) = 50 MHz. Puanlama: formül 4, periyot 3, frekans 3. {{neden: En küçük saat periyodu için yayılma, kombinasyonel ve kurulma sürelerini topla ¦ En yüksek frekansı bulmak için en küçük periyodun tersini al}}
> Daha hızlı saat için kombinasyonel yol kısaltılır (boru hattı) veya daha hızlı FF kullanılır.

## zor

? coktan
D flip-flopta D = Q' bağlanırsa devre nasıl davranır?
- Q sabit kalır
* Her saat kenarında Q terslenir (T = 1 gibi)
- Q her zaman 1 olur
- Yarış oluşur ve çalışmaz
- Q = D olur
> Q⁺ = Q': ÷2 frekans bölücü.

? coktan
SR flip-flopu kullanarak JK flip-flop elde etmek için hangi bağlantılar yapılmalıdır?
- S = J, R = K
- S = J', R = K'
* S = JQ', R = KQ
- S = JQ, R = KQ'
- S = J + Q, R = K + Q'
> 11 girişinde Q = 0 iken yalnızca S, Q = 1 iken yalnızca R aktif olur.

? coktan
T flip-flopla D flip-flop elde etmek için T girişine ne bağlanmalıdır?
- D
- D'
- DQ'
* D ⊕ Q
- D + Q
> Q⁺ = T ⊕ Q = D ⊕ Q ⊕ Q = D. {{neden: T yerine bağlanan ifadeyi yazıp XOR özdeşliğiyle sadeleştir}}

? coktan
Kurulma veya tutma süresi ihlal edildiğinde flip-flopta ortaya çıkabilecek durum hangisidir?
- Kısa devre
- Kalıcı hasar
- Q'nun hep 1 olması
- Saat frekansının artması
* Yarı kararlılık (metastability)
> Çıkış bir süre 0 ile 1 arasında kararsız kalabilir.

? coktan
Q⁺ = A'Q + AQ' (A bir giriş) karakteristik denklemine sahip flip-flop hangisidir?
* T (T = A)
- D (D = A)
- JK (J = A, K = A')
- SR (S = A, R = A')
- D (D = A')
> A ⊕ Q: T flip-flop.

? dy
JK flip-flopta J = K = 1 ve saat C = 1 süresince seviye duyarlı çalışan bir yapı (kenar tetiklemesiz) kullanılırsa çıkış birçok kez terslenebilir (race-around).
= doğru
> Bu sorun ana-köle veya kenar tetiklemeli yapılarla çözülür.

? klasik
SR flip-flopu kullanarak bir JK flip-flop gerçekleyiniz. S ve R girişlerini uyarma tablosundan bularak K-map ile sadeleştiriniz.
= Değişkenler J, K, Q. Geçişler ve SR uyarması: JK = 00: Q = 0 → 0 (S = 0, R = X), Q = 1 → 1 (S = X, R = 0). JK = 01: 0 → 0 (0X), 1 → 0 (01). JK = 10: 0 → 1 (10), 1 → 1 (X0). JK = 11: 0 → 1 (10), 1 → 0 (01). S = 1: (J, K, Q) = 100, 110; X: 001, 101. S = JQ'. R = 1: 011, 111; X: 000, 010. R = KQ. Puanlama: tablo 4, S 3, R 3. {{neden: JK koruma geçişleri için SR uyarma tablosunu uygula ¦ JK sıfırlama geçişleri için SR uyarma değerlerini yaz ¦ JK kurma geçişleri için SR uyarma değerlerini yaz ¦ JK tersleme geçişleri için SR uyarma değerlerini yaz ¦ Tablodan S girişinin yüksek ve farksız olduğu mintermleri seç ¦ S için Karnaugh haritasında mintermleri gruplayıp sadeleştir ¦ Tablodan R girişinin yüksek ve farksız olduğu mintermleri seç ¦ R için Karnaugh haritasında mintermleri gruplayıp sadeleştir}}
> S = JQ', R = KQ sayesinde SR flip-flop hiçbir zaman yasak girişi almaz.

? klasik
Bir flip-flopun karakteristik denklemi Q⁺ = XY' + X'Q (X, Y girişler) olarak veriliyor. Karakteristik tablosunu çıkarınız ve bu flip-flopu bir D flip-flop ile gerçekleyiniz.
= Tablo (X, Y): 00 ⇒ Q⁺ = Q (değişmez); 01 ⇒ Q⁺ = Q (değişmez); 10 ⇒ Q⁺ = 1 (kur); 11 ⇒ Q⁺ = 0 (sıfırla). D ile: D = XY' + X'Q: 2 AND (X·Y', X'·Q) + 1 OR. Puanlama: tablo 5, D gerçeklemesi 5. {{neden:  ¦ X ve Y değerlerini karakteristik denklemde yerine koy ¦ Yeni X ve Y değerlerini karakteristik denklemde yerine koy ¦ X ve Y değerlerini karakteristik denklemde yerine koy ¦ Son X ve Y çiftini karakteristik denklemde yerine koy ¦ D flip-flopta D girişini doğrudan karakteristik denkleme eşitle}}
> X "yaz" komutu, Y yazılacak değerin tersi gibi davranır: X = 1 iken Q⁺ = Y'.

? klasik
İki flip-flopluk bir kaydırma düzeninde FF1'in çıkışı FF2'nin girişine bağlıdır ve ikisi de aynı saat kenarıyla tetiklenir. Flip-flopların yayılma gecikmesi 4 ns, tutma süresi 5 ns'dir ve arada kombinasyonel devre yoktur. Bu devrede tutma süresi ihlali olur mu? Nasıl önlenir?
= Kenardan sonra FF1'in çıkışı 4 ns'de değişir; FF2 ise girişinin kenardan sonra 5 ns boyunca kararlı kalmasını bekler. 4 < 5 ⇒ FF2'nin girişi tutma süresi dolmadan değişir ⇒ tutma ihlali (FF2 yeni değeri hatalı biçimde aynı kenarda yakalayabilir). Önlem: yola gecikme elemanı (tampon) eklenerek gecikme ≥ t_hold yapılır (en kısa yol en az 5 ns olmalı). Saat periyodunu uzatmak tutma ihlalini çözmez. Puanlama: analiz 5, sonuç 2, önlem 3. {{neden: Yayılma gecikmesini tutma süresiyle karşılaştır ¦ }}
> Kurulma ihlali saat yavaşlatılarak, tutma ihlali yol geciktirilerek çözülür.

? klasik
Başlangıçta Q₁ = Q₂ = 0 olan iki T flip-flop zincirleniyor: T₁ = 1 (sabit), T₂ = Q₁ ve her ikisi aynı saatle tetikleniyor. İlk 5 saat kenarından sonraki Q₂Q₁ değerlerini bulunuz ve devrenin ne yaptığını yorumlayınız.
= Her kenarda Q₁ terslenir; Q₂ yalnızca kenardan önce Q₁ = 1 ise terslenir. Kenar 1: Q₁ = 1, Q₂ = 0 ⇒ 01. Kenar 2: Q₁ = 0, Q₂ = 1 (T₂ = 1 idi) ⇒ 10. Kenar 3: 11. Kenar 4: Q₁ = 0, Q₂ = 0 ⇒ 00. Kenar 5: 01. Dizi: 01, 10, 11, 00, 01 ⇒ 2 bitlik senkron yukarı sayıcı (mod 4). Puanlama: dizi 7, yorum 3. {{neden: İlk kenarda Q₁ terslenir, önceki Q₁ pasifken Q₂ korunur ¦ İkinci kenarda Q₁ terslenir, önceki Q₁ yüksek olduğundan Q₂ de terslenir ¦ Her kenarda T girişlerine göre durum geçişlerini sürdür ¦ Beşinci kenardan sonra elde edilen durum dizisini sırala ¦ Döngüsel artıştan devrenin sayıcı işlevini belirle}}
> Bu yapı 13. haftada n bite genişletilecektir: Tᵢ = Q₀Q₁…Qᵢ₋₁.

? klasik
Bir JK flip-flopun J ve K girişlerine sırasıyla J = A, K = A' bağlanırsa ve ayrıca J = A, K = A bağlanırsa elde edilen flip-flop türlerini karakteristik denklemle belirleyiniz.
= J = A, K = A': Q⁺ = AQ' + (A')'Q = AQ' + AQ = A ⇒ D flip-flop (D = A). J = K = A: Q⁺ = AQ' + A'Q = A ⊕ Q ⇒ T flip-flop (T = A). Puanlama: her bağlantı 5. {{neden: JK karakteristik denkleminde yerine yazıp Boole cebriyle sadeleştir ¦ Çıkış girişe eşit olduğundan flip-flop türünü belirle ¦ JK karakteristik denkleminde yerine yazıp XOR biçimine getir ¦ XOR karakteristik denkleminden flip-flop türünü belirle}}
> JK, tüm diğer flip-flop türlerini içeren en genel türdür.

? klasik
Bir D flip-flopta D = Q ⊕ X bağlantısı yapılıyor (X dış giriş). Bu devrenin hangi flip-flopa eşdeğer olduğunu gösteriniz. Başlangıçta Q = 1 iken X = 0, 1, 1, 0, 1 dizisi için Q dizisini bulunuz.
= Q⁺ = D = X ⊕ Q ⇒ T flip-flop (T = X). Q: X = 0 ⇒ 1; X = 1 ⇒ 0; X = 1 ⇒ 1; X = 0 ⇒ 1; X = 1 ⇒ 0. Dizi: 1, 0, 1, 1, 0. Puanlama: eşdeğerlik 4, dizi 6. {{neden: Verilen D bağlantısını D flip-flop karakteristik denklemine yaz ¦ XOR denkleminden devrenin T flip-flopa eşdeğer olduğunu belirle ¦  ¦ X pasifken önceki Q değerini koru ¦ X aktifken önceki Q değerini tersle ¦ X aktifken önceki Q değerini tersle ¦ X pasifken önceki Q değerini koru ¦ Son adımda Q değerini tersleyip tüm çıkış dizisini yaz}}
> D flip-flop + XOR, FPGA'larda T flip-flop gerçeklemenin standart yoludur.

## orta

? klasik
T flip-flopu kullanarak bir D flip-flop ve bir JK flip-flop gerçekleyiniz; T girişlerinin ifadelerini bulunuz.
= T flip-flopta Q⁺ = T ⊕ Q ⇒ istenen Q⁺ için T = Q⁺ ⊕ Q. D: T = D ⊕ Q. JK: T = (JQ' + K'Q) ⊕ Q; Q = 0 ⇒ T = J; Q = 1 ⇒ T = K' ⊕ 1 = K ⇒ T = JQ' + KQ. Puanlama: genel kural 2, D 3, JK 5. {{neden:  ¦ İki tarafı Q ile XOR işlemine sokup T ifadesini çek ¦  ¦ JK için T denkleminde Q yerine pasif değeri yaz ¦  ¦ JK için T denkleminde Q yerine aktif değeri yazıp sadeleştir ¦ İki Q durumundaki sonuçları Shannon açılımıyla birleştir}}
> Kontrol (JK, J = K = 1): T = Q' + Q = 1 ⇒ tersleme ✓. {{neden: J ve K değerlerini bulunan T denkleminde yerine koy ¦ T girişinin yüksek olması tersleme davranışını doğrular}}

## zor

? klasik
NAND kapılarıyla kurulan S'R' tutucunun devre denklemlerini yazınız; S' = 0, R' = 1 ve ardından S' = R' = 1 uygulandığında Q'nun nasıl değiştiğini adım adım gösteriniz. S' = R' = 0 durumunun neden yasak olduğunu açıklayınız.
= Q = (S' · Q̄)', Q̄ = (R' · Q)'. S' = 0 ⇒ Q = (0 · Q̄)' = 1; R' = 1 ⇒ Q̄ = (1 · 1)' = 0 ⇒ kur. S' = R' = 1 ⇒ Q = (1 · 0)' = 1, Q̄ = (1 · 1)' = 0 ⇒ durum korunur (bellek). S' = R' = 0 ⇒ Q = Q̄ = 1; çıkışlar tümleyen olmaz ve girişler aynı anda 1'e dönerse son durum hangi kapının daha hızlı olduğuna bağlıdır (belirsiz). Puanlama: denklemler 3, kur adımı 3, bellek 2, yasak durum 2. {{neden: Çapraz bağlı iki NAND kapısının çıkış denklemlerini yaz ¦  ¦ İlk NAND denkleminde S' değerini yerine koy ¦  ¦ İkinci NAND denkleminde R' ve bulunan Q değerini yaz ¦ Çıkış yüksek olduğu için kurma durumunu belirle ¦  ¦ Yeni girişleri ve önceki çıkışları NAND denklemlerinde yerine koy ¦ Çıkışlar değişmediği için bellek durumunu belirle ¦ }}
> NAND tutucuda girişler aktif-düşüktür.
