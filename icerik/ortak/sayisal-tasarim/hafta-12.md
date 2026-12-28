# 12. Hafta: Ardışıl Devre Tasarımı

## kolay

? coktan
5 durumlu bir ardışıl devre için en az kaç flip-flop gerekir?
- 2
* 3
- 4
- 5
- 1
> ⌈log₂ 5⌉ = 3. {{neden: Durum sayısının iki tabanında logaritmasını yukarı yuvarla}}

? coktan
Tek-sıcak (one-hot) durum atamasında 6 durum için kaç flip-flop kullanılır?
- 3
- 4
* 6
- 8
- 2
> Her durum için bir flip-flop.

? coktan
Ardışıl devre tasarımında kullanılmayan durum kodları K-map'te genellikle nasıl ele alınır?
- 0 olarak
- 1 olarak
- Başlangıç durumu olarak
* Önemsiz (d) olarak
- Tasarım dışı bırakılır, K-map'e yazılmaz
> Sonra bu durumların davranışı ayrıca kontrol edilir.

? coktan
İki durumun eşdeğer olması için hangi koşul gereklidir?
- Aynı ikili koda sahip olmaları
- Aynı başlangıç durumundan gelmeleri
- Çıkışlarının farklı olması
- Komşu kodlu olmaları
* Her giriş için aynı çıkışı vermeleri ve eşdeğer sonraki durumlara gitmeleri
> Eşdeğer durumlar birleştirilebilir.

? coktan
Örtüşmeli "101" dizi sezicide (Mealy) S2 ("10" görüldü) durumunda 1 gelince hangi duruma gidilir?
* S1
- S0
- S2
- S3
- Başlangıca dönülüp çıkış 0 verilir
> Son 1, yeni bir dizinin başlangıcıdır.

? dy
Moore modeliyle tasarlanan bir dizi sezici genellikle Mealy modeline göre daha fazla durum gerektirir.
= doğru
> Moore'da çıkış için ayrı bir "tamamlandı" durumu gerekir.

? klasik
Ardışıl devre tasarımının adımlarını sırasıyla yazınız ve her adımda ne yapıldığını kısaca açıklayınız.
= (1) Sözel tanım; giriş/çıkışlar, Mealy/Moore seçimi. (2) Durum diyagramı: her durumun neyi hatırladığı. (3) Durum tablosu. (4) Durum indirgeme: eşdeğer durumların birleştirilmesi. (5) Durum atama: ikili kodlar, ⌈log₂ n⌉ FF. (6) Flip-flop seçimi ve uyarma tablosu. (7) K-map ile giriş ve çıkış denklemleri. (8) Devre ve kullanılmayan durumların kontrolü. Puanlama: her adım 1,25.
> Analiz bu adımların tersidir.

? klasik
Örtüşmeli "101" dizi sezicisi için Mealy durum diyagramını ve durum tablosunu çıkarınız; her durumun neyi temsil ettiğini belirtiniz.
= S0: yararlı bir ön ek yok; S1: son giriş 1; S2: son iki giriş 10. Tablo: S0: x = 0 ⇒ S0/0, x = 1 ⇒ S1/0. S1: x = 0 ⇒ S2/0, x = 1 ⇒ S1/0. S2: x = 0 ⇒ S0/0, x = 1 ⇒ S1/1. Puanlama: durum anlamları 3, tablo 7. {{neden: Yararlı ön ek oluşmadığı için S0 durumunda kal ¦ Yeni ön ek yakalandığı için S1 durumuna geç ¦ İstenen ön ek oluştuğu için S2 durumuna geç ¦ Son giriş geçerli ön ek olduğundan S1 durumunda kal ¦ Ön ek bozulduğu için başlangıç durumuna dön ¦ Dizi tamamlandığı için çıkış verip örtüşmeyle S1 durumuna geç}}
> S1'de 1 gelirse "11"in son 1'i hâlâ yararlıdır; S1'de kalınır.

? klasik
"101" Mealy sezicisinde durum ataması S0 = 00, S1 = 01, S2 = 10 (11 kullanılmıyor) yapılarak D flip-floplarla tasarım yapılacaktır. D_A, D_B ve y denklemlerini K-map ile bulunuz.
= Değişkenler A, B, x; d = (A = 1, B = 1). D_A = 1 yalnızca S1 (01), x = 0 ⇒ m2 ⇒ D_A = Bx' (d'lerle aynı). D_B = 1: x = 1 olan tüm geçişler (S0, S1, S2) ⇒ m1, m3, m5 + d7 ⇒ D_B = x. y = 1 yalnızca S2, x = 1 ⇒ m5 + d7 ⇒ y = Ax. Puanlama: D_A 3, D_B 3, y 4. {{neden: Kullanılmayan durumu farksız koşul olarak tanımla ¦ Sonraki A bitinin yüksek olduğu geçişi tablodan belirle ¦ Bu geçişe karşılık gelen minterm numarasını yaz ¦ Farksız terimleri de kullanarak Karnaugh haritasında sadeleştir ¦ Sonraki B bitinin yüksek olduğu geçişleri tablodan belirle ¦ Seçilen geçişlerin mintermlerini ve farksız terimi yaz ¦ D_B için haritayı sadeleştirip çıkışın yüksek olduğu geçişi belirle ¦ Çıkış mintermini ve komşu farksız terimi yaz ¦ Karnaugh haritasında gruplayarak y denklemini sadeleştir}}
> Devre: 2 D FF, bir AND (Bx'), bir AND (Ax), bir tersleyici.

? klasik
"101" Mealy sezicisinde (D_A = Bx', D_B = x, y = Ax) x = 1, 0, 1, 0, 1, 1 dizisi uygulanıyor (başlangıç 00). Her saatteki durum ve çıkışları izleyiniz.
= 1: AB = 00, x = 1 ⇒ y = 0, sonraki 01. 2: 01, x = 0 ⇒ y = 0, sonraki 10. 3: 10, x = 1 ⇒ y = 1, sonraki 01. 4: 01, x = 0 ⇒ y = 0, sonraki 10. 5: 10, x = 1 ⇒ y = 1, sonraki 01. 6: 01, x = 1 ⇒ y = 0, sonraki 01. Çıkış: 0, 0, 1, 0, 1, 0. Puanlama: her saat yaklaşık 1,7. {{neden:  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy ¦  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy ¦  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy ¦  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy ¦  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy ¦  ¦ Durum ve x değerini D_A, D_B ve y denklemlerine koy}}
> "10101" içinde iki "101" örtüşmeli olarak sezildi.

? klasik
Ardışık iki 1 geldiğinde (ve sonraki her 1'de) 1 veren bir Mealy devresini tek D flip-flopla tasarlayınız.
= Durumlar: S0 (son giriş 0 veya başlangıç), S1 (son giriş 1). Tablo: S0: x = 0 ⇒ S0/0, x = 1 ⇒ S1/0. S1: x = 0 ⇒ S0/0, x = 1 ⇒ S1/1. Atama S0 = 0, S1 = 1. D = x (sonraki durum son giriştir), y = Ax. Puanlama: tablo 5, D 3, y 2. {{neden:  ¦ Giriş pasifken S0 durumunda kal ve çıkış verme ¦ İlk yüksek girişte S1 durumuna geç ¦ Giriş pasifleşince S0 durumuna dön ¦ Ardışık yüksek girişte çıkış verip durum ataması yap ¦ Atanan durum tablosundan D ve y denklemlerini çıkar}}
> Flip-flop yalnızca bir önceki girişi saklar.

? klasik
Durum atamada kullanılan üç sezgisel kuralı yazınız; tek-sıcak atamanın avantaj ve dezavantajlarını belirtiniz.
= Kurallar: (1) aynı girişte aynı sonraki duruma giden durumlara komşu (bir bit farklı) kodlar ver; (2) bir durumun farklı girişlerdeki sonraki durumlarına komşu kodlar ver; (3) aynı çıkışı veren durumlara komşu kodlar ver. Tek-sıcak: avantaj — giriş denklemleri basit, hızlı, tasarım/hata ayıklama kolay; dezavantaj — n durum için n FF (daha fazla FF, ama FPGA'da FF bol). Puanlama: kurallar 6, tek-sıcak 4.
> Kurallar K-map'te büyük gruplar oluşmasını amaçlar.

## orta

? coktan
"101" Mealy sezicisinin (S0 = 00, S1 = 01, S2 = 10) JK flip-floplarla tasarımında K_A girişi nedir?
- Bx'
* 1
- x
- 0
- B
> A yalnızca S2'de 1'dir ve S2'den her girişte A = 0 olan duruma gidilir.

? coktan
"011" Moore sezicisinde (S0 = 00, S1 = 01, S2 = 10, S3 = 11, çıkış S3'te) çıkış denklemi nedir?
- y = Ax
- y = A'B
* y = AB
- y = Bx
- y = A + B
> Moore çıkışı yalnızca duruma bağlıdır: S3 = 11.

? coktan
2 bitlik yukarı/aşağı sayıcıda (x = 0 yukarı, x = 1 aşağı) T flip-floplarla T_A girişi nedir?
- B
- x
- Bx
* B ⊕ x
- 1
> Yukarıda B = 1, aşağıda B = 0 iken A terslenir.

? coktan
Bir durum tablosunda e: x = 0 ⇒ a/0, x = 1 ⇒ f/1 ve g: x = 0 ⇒ a/0, x = 1 ⇒ f/1 satırları varsa ne yapılır?
- İkisi de silinir
- Yeni bir durum eklenir
- e'nin çıkışı değiştirilir
- Hiçbir şey yapılmaz
* g silinir, tablodaki tüm g'ler e ile değiştirilir
> Aynı çıkış ve aynı sonraki durumlar ⇒ eşdeğer.

? coktan
Örtüşmesiz "101" sezicide (Mealy), dizi tamamlandığında (S2'de x = 1) hangi duruma gidilir?
* S0
- S1
- S2
- S3
- Aynı durumda kalınır
> Örtüşmesizde tamamlanan dizinin bitleri yeniden kullanılmaz.

? dy
Bir ardışıl devrede durum ataması değiştirilirse devrenin giriş-çıkış davranışı değişir.
= yanlış
> Yalnızca denklemlerin karmaşıklığı (maliyet) değişir; davranış aynı kalır.

? klasik
"101" Mealy sezicisini (S0 = 00, S1 = 01, S2 = 10, 11 kullanılmıyor) JK flip-floplarla tasarlayınız. Uyarma tablosunu kurup J_A, K_A, J_B, K_B denklemlerini bulunuz.
= Geçişler (A B x → A⁺B⁺): 000 → 00, 001 → 01, 010 → 10, 011 → 01, 100 → 00, 101 → 01. A için: 0 → 0 ⇒ J = 0, K = X; 0 → 1 (010) ⇒ J = 1; 1 → 0 (100, 101) ⇒ K = 1. J_A: 1 at m2, X at m4, m5 (+ d6, d7) ⇒ J_A = Bx'. K_A: 1 at m4, m5, X at m0–m3 ⇒ K_A = 1. B için: 001 (0→1) J = 1; 010 (1→0) K = 1; 011 (1→1) K = 0; 101 (0→1) J = 1; 000, 100 (0→0) J = 0. J_B = x, K_B = x'. Puanlama: uyarma tablosu 4, A denklemleri 3, B denklemleri 3. {{neden: Durum tablosundan ikili geçişleri yazıp A geçişlerini incele ¦ JK uyarma tablosunu uygula ve sonraki geçişe geç ¦ JK uyarma tablosundan J değerini yaz ¦ JK uyarma tablosundan K değerini yaz ¦ J_A için yüksek ve farksız mintermleri listele ¦ Karnaugh haritasında gruplayarak J_A denklemini sadeleştir ¦ K_A için yüksek ve farksız mintermleri listele ¦ Tüm hücreler kapsandığından K_A sabit yüksek olur ¦ B geçişi için JK uyarma tablosunu uygula ¦ B geçişi için JK uyarma tablosunu uygula ¦ B geçişi için JK uyarma tablosunu uygula ¦ B geçişi için JK uyarma tablosunu uygula ¦ B geçişleri için JK uyarma tablosunu uygula ¦ Karnaugh haritalarıyla J_B ve K_B denklemlerini sadeleştir}}
> K_A = 1: S2'den çıkışta A her zaman sıfırlanır.

? klasik
"011" dizisini sezen bir Moore devresi tasarlayınız: durum tablosunu çıkarınız ve S0 = 00, S1 = 01, S2 = 10, S3 = 11 atamasıyla D flip-flop giriş denklemlerini bulunuz.
= Durumlar: S0 (hiç), S1 ("0"), S2 ("01"), S3 ("011", y = 1). Tablo: S0: x = 0 ⇒ S1, x = 1 ⇒ S0. S1: S1, S2. S2: S1, S3. S3: S1, S0. D_A = 1: (S1, x = 1) ⇒ 011, (S2, x = 1) ⇒ 101 ⇒ D_A = A'Bx + AB'x = x(A ⊕ B). D_B = 1: tüm x = 0 geçişleri (000, 010, 100, 110) ve (S2, x = 1) 101 ⇒ D_B = x' + AB'. y = AB. Puanlama: tablo 4, D_A 3, D_B 2, y 1. {{neden: Aranan dizinin ön eklerine göre dört Moore durumu tanımla ¦  ¦ İlk pasif bit yakalandığında S1 durumuna geç ¦ Diğer durumların geçişlerini yazıp D_A yüksek durumlarını seç ¦ Seçilen geçişin ikili kodunu yaz ¦ Diğer geçişin ikili kodunu yaz ¦ İki mintermi toplayıp x parantezinde XOR biçimine getir ¦ Sonraki B bitinin yüksek olduğu tüm geçişleri listele ¦ Karnaugh haritasında gruplayarak D_B denklemini sadeleştir ¦ Çıkış yalnızca S3 durumunda yüksek olduğundan y denklemini yaz}}
> S3'te 1 gelirse "0111"in sonu "1" olduğu için S0'a dönülür.

? klasik
x = 0'da yukarı, x = 1'de aşağı sayan 2 bitlik bir sayıcıyı T flip-floplarla tasarlayınız; durum tablosunu ve T denklemlerini yazınız.
= Tablo (AB → x = 0 / x = 1): 00 → 01 / 11; 01 → 10 / 00; 10 → 11 / 01; 11 → 00 / 10. T_B: B her geçişte değişir ⇒ T_B = 1. T_A: A değişen geçişler: (01, x = 0), (11, x = 0), (00, x = 1), (10, x = 1) ⇒ T_A = Bx' + B'x = B ⊕ x. Puanlama: tablo 4, T_B 2, T_A 4. {{neden: x girişine göre yukarı ve aşağı sayma geçişlerini yaz ¦  ¦ Sürekli tersleme gerektiği için T_B sabit yüksek seçilir ¦ A bitinin terslendiği durum ve giriş çiftlerini tablodan seç ¦ Seçilen geçişleri Karnaugh haritasıyla sadeleştirip XOR biçiminde yaz}}
> Kontrol: 10'dan aşağı: T_A = 0 ⊕ 1 = 1 ⇒ A = 0, B = 1 ⇒ 01 ✓. {{neden: Mevcut B ve x değerlerini T_A denkleminde yerine koy ¦ T_A ve T_B yüksek olduğundan iki biti de tersle ¦ Elde edilen sonucun aşağı sayma geçişiyle uyuştuğunu doğrula}}

? klasik
Aşağıdaki durum tablosunu indirgeyiniz: a: 0 ⇒ a/0, 1 ⇒ b/0; b: 0 ⇒ c/0, 1 ⇒ d/0; c: 0 ⇒ a/0, 1 ⇒ d/0; d: 0 ⇒ e/0, 1 ⇒ f/1; e: 0 ⇒ a/0, 1 ⇒ f/1; f: 0 ⇒ g/0, 1 ⇒ f/1; g: 0 ⇒ a/0, 1 ⇒ f/1.
= e ve g aynı (a/0, f/1) ⇒ g silinir, g → e. f: 0 ⇒ e/0, 1 ⇒ f/1; d: 0 ⇒ e/0, 1 ⇒ f/1 ⇒ eşdeğer; f silinir, f → d. Yeni: d: 0 ⇒ e/0, 1 ⇒ d/1; e: 0 ⇒ a/0, 1 ⇒ d/1. Başka eşdeğer çift yok. Sonuç 5 durum: a, b, c, d, e. Puanlama: e ≡ g 4, d ≡ f 4, sonuç 2.
> İndirgenmiş tablo 7 yerine 5 durum içerir; yine 3 FF gerekir ama d'ler artar.

? klasik
x = 1 iken 0 → 1 → 2 → 0 … sayan, x = 0 iken duran mod-3 sayıcıyı (A en anlamlı, 11 kullanılmıyor) JK flip-floplarla tasarlayınız.
= Geçişler (AB, x = 1): 00 → 01, 01 → 10, 10 → 00; x = 0'da durum korunur. A: 0 → 1 yalnızca (01, x = 1) ⇒ J_A = Bx; 1 → 0 yalnızca (10, x = 1) ⇒ K_A = x. B: 0 → 1 yalnızca (00, x = 1) ⇒ J_B = A'x; 1 → 0 (01, x = 1) ⇒ K_B = x. Puanlama: geçişler 4, J/K denklemleri 6. {{neden: Mod-3 sayma sırasını ikili kodla yaz ¦  ¦ Geçiş tablosundan A bitinin sıfırdan bire çıktığı durumu oku ¦ JK uyarma tablosundaki önemsizlerle J_A ifadesini sadeleştir ¦ A bitinin birden sıfıra düştüğü geçişi belirle ¦ JK uyarma tablosundan K_A ifadesini çıkar ve B için yükselen geçişi bul ¦ B bitinin yükselme koşulundan J_B ifadesini yaz ¦ B bitinin birden sıfıra düştüğü geçişi oku ¦ JK uyarma tablosu ve önemsiz durumlarla K_B ifadesini sadeleştir}}
> 11 kullanılmayan durumu: x = 1 iken J_A = 1, K_A = 1 ⇒ A = 0; J_B = 0, K_B = 1 ⇒ B = 0 ⇒ 00'a döner (kilitlenme yok). {{neden: Kullanılmayan durumu J_A ve K_A denklemlerinde yerine koy ¦ JK flip-flopta her iki giriş aktifse çıkış terslenir ¦ Aynı durumu J_B ve K_B denklemlerinde değerlendir ¦ Sıfırlama girişi aktif olduğundan B çıkışı sıfırlanır ¦ Yeni durum geçerli çevrime döndüğünden kilitlenme oluşmaz}}

? klasik
Örtüşmeli "110" dizi sezicisini Mealy modeliyle tasarlayınız: durum tablosunu yazınız ve S0 = 00, S1 = 01, S2 = 10 atamasıyla D denklemlerini bulunuz.
= Durumlar: S0 (hiç), S1 ("1"), S2 ("11"). Tablo: S0: 0 ⇒ S0/0, 1 ⇒ S1/0. S1: 0 ⇒ S0/0, 1 ⇒ S2/0. S2: 0 ⇒ S0/1, 1 ⇒ S2/0. D_A = 1: (S1, 1), (S2, 1) ⇒ D_A = x(A + B) = Ax + Bx. D_B = 1: (S0, 1) ⇒ D_B = A'B'x. y = Ax' (S2'de 0 gelince). Puanlama: tablo 4, D_A 2, D_B 2, y 2. {{neden:  ¦ Başlangıçta beklenen bit gelmediğinden durum korunur ve çıkış sıfır kalır ¦ İlk bir sezilince S1 durumuna geçilir ve çıkış sıfır kalır ¦ Dizi bozulduğundan başlangıç durumuna dönülür ¦ İkinci bir gelince S2 durumuna ilerlenir ¦ Hedef dizi tamamlandığından çıkış bir olur ve başa dönülür ¦ Örtüşme için S2 korunur, sonraki A bitinin bir olduğu durumlar seçilir ¦ Kullanılmayan durumu önemsiz alarak D_A ifadesini sadeleştir ¦ Sonraki B bitinin bir olduğu geçişi tablodan oku ¦ Seçilen durumun ikili kodunu girişle çarp ¦ Mealy çıkışının bir olduğu tek geçişi Boolean ifadesiyle yaz}}
> S2'de 1 gelirse "111"in son iki biti "11" olduğundan S2'de kalınır.

## zor

? coktan
"110" Mealy sezicisinin (S0 = 00, S1 = 01, S2 = 10) JK tasarımında K_B girişi nedir?
- x
* 1
- x'
- A
- 0
> B yalnızca S1'de 1'dir; S1'den çıkışta B her zaman 0 olur.

? coktan
Sıra 0 → 2 → 3 → 1 → 0 olan 2 bitlik bir sayıcının (girişsiz) D flip-flop denklemleri hangileridir?
- D_A = A', D_B = B'
- D_A = B, D_B = A'
* D_A = B', D_B = A
- D_A = A ⊕ B, D_B = A
- D_A = A, D_B = B'
> 00 → 10, 10 → 11, 11 → 01, 01 → 00.

? coktan
Bir dizi sezici "1001" dizisini örtüşmeli olarak sezecektir (Moore). En az kaç durum gerekir?
- 3
- 4
- 6
* 5
- 8
> S0, "1", "10", "100", "1001" (çıkış).

? coktan
Kullanılmayan bir durumdan normal çalışma döngüsüne hiçbir zaman dönülemiyorsa bu durumun adı nedir?
- Eşdeğer durum
- Yarış
- Glitch
- Metastabilite
* Kilitlenme (lock-up)
> Tasarımda kullanılmayan durumların sonraki durumları kontrol edilmelidir.

? coktan
Mod-3 sayıcı (x = 1 sayar, 11 kullanılmıyor) T flip-floplarla tasarlanırsa T_B nedir?
* A'x
- x
- Bx
- A ⊕ x
- 1
> B, (00 → 01) ve (01 → 10) geçişlerinde değişir: A = 0, x = 1.

? dy
Aynı sözel tanım için Mealy ve Moore tasarımları farklı zamanlarda çıkış verir: Mealy çıkışı son girişin geldiği saat aralığında, Moore çıkışı bir sonraki saat kenarından sonra görülür.
= doğru
> Moore bir saat gecikmeli ama kararlıdır.

? klasik
"1001" dizisini örtüşmeli olarak sezen bir Moore devresinin durum diyagramını ve durum tablosunu çıkarınız.
= Durumlar: S0 (hiç), S1 ("1"), S2 ("10"), S3 ("100"), S4 ("1001", y = 1). Tablo: S0: 0 ⇒ S0, 1 ⇒ S1. S1: 0 ⇒ S2, 1 ⇒ S1. S2: 0 ⇒ S3, 1 ⇒ S1. S3: 0 ⇒ S0, 1 ⇒ S4. S4 (y = 1): 0 ⇒ S2 ("1001"in son "1"inden sonra 0 ⇒ "10"), 1 ⇒ S1. Çıkış yalnızca S4'te 1. 5 durum ⇒ 3 FF. Puanlama: durum anlamları 3, tablo 6, FF sayısı 1. {{neden: Her durumu yakalanan önek uzunluğuna göre tanımla ¦  ¦ Sıfır gelince önek başlamadığından S0 korunur ¦ İlk bir yakalanınca S1 durumuna geçilir ¦ Sıfır eklenince ikinci öneke ilerlenir ¦ Yeni bir gelince en uzun geçerli önek S1 olarak kalır ¦ İkinci sıfır eklenince S3 durumuna geçilir ¦ Dizi bozulsa da gelen bir yeni önek başlatır ¦ Üçüncü sıfır öneki tamamen bozduğundan başa dönülür ¦ Hedef dizi tamamlanınca çıkış veren S4 durumuna geçilir ¦ Örtüşmeli sezim için sondaki bir bitini yeni önekin başı say ¦ Moore modelinde çıkış yalnızca mevcut duruma bağlıdır ¦ Beş durumu ikili kodlamak için gereken en az bit sayısını seç}}
> Örtüşme: S4'ün son 1'i yeni dizinin ilk biti olur.

? klasik
Örtüşmeli "1001" Moore sezicisi: S0 (0 ⇒ S0, 1 ⇒ S1), S1 (0 ⇒ S2, 1 ⇒ S1), S2 (0 ⇒ S3, 1 ⇒ S1), S3 (0 ⇒ S0, 1 ⇒ S4), S4 (y = 1; 0 ⇒ S2, 1 ⇒ S1). 1001001 dizisi uygulanıyor (başlangıç S0). Durum dizisini ve çıkışları bulunuz; kaç sezim yapıldığını belirtiniz.
= 1: S0 → S1; 0: S1 → S2; 0: S2 → S3; 1: S3 → S4 (y = 1); 0: S4 → S2; 0: S2 → S3; 1: S3 → S4 (y = 1). Durumlar: S1, S2, S3, S4, S2, S3, S4; çıkışlar (durumlara göre): 0, 0, 0, 1, 0, 0, 1. İki sezim yapılmıştır (örtüşmeli). Puanlama: durum dizisi 6, çıkışlar 2, sezim sayısı 2. {{neden: Giriş bitlerini sırayla durum tablosundan izleyerek geçişleri yaz ¦ Son giriş bitiyle S4 durumuna ulaşılıp ikinci sezim gerçekleşir}}
> Örtüşmesiz tasarımda yalnızca bir sezim olurdu; çünkü iki "1001" 4. bitteki 1'i ortak kullanır.

? klasik
Sırası 0 → 2 → 3 → 1 → 0 olan 2 bitlik bir sayıcıyı JK flip-floplarla tasarlayınız ve bu sayıcının hangi koda karşılık geldiğini yorumlayınız.
= Geçişler (AB): 00 → 10, 10 → 11, 11 → 01, 01 → 00. A: 0 → 1 (00) J = 1; 0 → 0 (01) J = 0 ⇒ J_A = B'. 1 → 1 (10) K = 0; 1 → 0 (11) K = 1 ⇒ K_A = B. B: 0 → 0 (00) J = 0; 0 → 1 (10) J = 1 ⇒ J_B = A. 1 → 1 (11) K = 0; 1 → 0 (01) K = 1 ⇒ K_B = A'. Dizi 00, 10, 11, 01: ardışık durumlar bir bitte farklı ⇒ 2 bitlik Gray kod sayıcı (BA sırasıyla okunursa 00, 01, 11, 10). Puanlama: J_A/K_A 4, J_B/K_B 4, yorum 2. {{neden: Sayma sırasını ikili yazıp A için JK uyarma değerini belirle ¦ A bitinin sıfırda kaldığı geçiş için J değerini oku ¦ J değerlerini B değişkenine göre ifade et ¦ A bitinin birde kaldığı geçiş için K değerini belirle ¦ A bitinin sıfıra düştüğü geçiş için K değerini oku ¦ K_A ifadesini yazıp B bitinin uyarma tablosuna geç ¦ B bitinin yükseldiği geçiş için J değerini belirle ¦ J_B ifadesini A cinsinden yazıp B için K değerine geç ¦ B bitinin düştüğü geçiş için K değerini oku ¦ K_B ifadesini A değişkenine göre sadeleştir ¦ Ardışık durum kodları arasındaki bit değişimini incele ¦ Tek bit değişimi özelliğinden Gray kodunu tanı}}
> D ile: D_A = B', D_B = A (bir Johnson sayıcı).

? klasik
Bir otopark bariyeri denetleyicisi tasarlanacaktır: giriş c (araç sensörü) ve p (ödeme yapıldı). Bariyer (çıkış O) yalnızca araç varken ödeme yapılırsa açılmalı ve araç geçene (c = 0) kadar açık kalmalıdır. Moore durum diyagramını ve durum tablosunu tasarlayınız.
= Durumlar: BEKLE (O = 0, araç yok), ARAC (O = 0, araç var, ödeme bekleniyor), ACIK (O = 1). Geçişler: BEKLE: c = 0 ⇒ BEKLE; c = 1 ⇒ ARAC. ARAC: c = 0 ⇒ BEKLE; c = 1, p = 0 ⇒ ARAC; c = 1, p = 1 ⇒ ACIK. ACIK: c = 1 ⇒ ACIK; c = 0 ⇒ BEKLE. Atama: BEKLE = 00, ARAC = 01, ACIK = 10 (11 kullanılmıyor; güvenlik için BEKLE'ye götürülür). O = A. Puanlama: durumlar 3, geçişler 5, atama ve çıkış 2. {{neden:  ¦ Araç algılanmadığı sürece bekleme durumu korunur ¦ Araç sensörü tetiklenince ödeme bekleme durumuna geçilir ¦  ¦ Araç ödeme yapmadan ayrılırsa bekleme durumuna dönülür ¦ Araç durup ödeme yapılmadıkça mevcut durum korunur ¦ Araç varken ödeme tamamlanınca bariyer açılır ¦  ¦ Araç geçişi bitene kadar bariyer açık tutulur ¦ Araç geçip sensör sıfırlanınca bekleme durumuna dönülür ¦ Atanan durum kodlarında yalnızca ACIK durumunda A biti birdir}}
> Gerçek tasarımlarda kullanılmayan durumların güvenli bir duruma gitmesi şarttır.

? klasik
"101" sezicisini (a) Mealy, (b) Moore modeliyle tasarlarken durum sayılarını ve çıkışın zamanlamasını karşılaştırınız; Moore durum tablosunu yazınız.
= (a) Mealy: 3 durum (S0, S1, S2), çıkış S2'de 1 geldiği saat aralığında 1. (b) Moore: 4 durum. S0 (y = 0): 0 ⇒ S0, 1 ⇒ S1. S1 (y = 0): 0 ⇒ S2, 1 ⇒ S1. S2 (y = 0): 0 ⇒ S0, 1 ⇒ S3. S3 (y = 1, "101"): 0 ⇒ S2 (örtüşme: son "1" + "0" = "10"), 1 ⇒ S1. Moore'da çıkış S3'e geçildikten sonra, yani bir saat sonra görülür. Puanlama: karşılaştırma 4, Moore tablosu 6.
> Her iki model 2 FF ile gerçeklenir (3 ve 4 durum).

? klasik
Bir ardışıl devre tasarımında 5 durum için iki farklı atama karşılaştırılıyor: ikili (3 FF) ve tek-sıcak (5 FF). Tek-sıcak atamada bir durum FF'sinin D girişinin, o duruma gelen geçişlerin OR'u olduğunu açıklayınız. "101" Mealy sezicisinin (S0, S1, S2) tek-sıcak D denklemlerini yazınız.
= Tek-sıcakta her durum bir FF ile temsil edilir; FFᵢ = 1 ⇔ devre Sᵢ'de. Sonraki saatte Sⱼ'ye geçilmesi için Sⱼ'ye gelen geçişlerden birinin gerçekleşmesi gerekir ⇒ Dⱼ = Σ (kaynak durum FF'si · geçiş koşulu). "101": S0'a gelen: (S0, x = 0), (S2, x = 0) ⇒ D_S0 = x'(S0 + S2). S1'e gelen: x = 1 ile tüm durumlar ⇒ D_S1 = x(S0 + S1 + S2) = x. S2'ye gelen: (S1, x = 0) ⇒ D_S2 = x'S1. Çıkış y = x · S2. Puanlama: açıklama 4, denklemler 6. {{neden: Tek-sıcak kuralını uygulamak için S0 durumuna giren geçişleri listele ¦ Gelen geçiş koşullarını toplayıp ortak giriş parantezine al ¦ S1 durumuna ulaşan tüm kaynak durumları ve girişi belirle ¦ Tek-sıcak kodlamada tüm durumların toplamı bir olduğundan ifadeyi sadeleştir ¦ S2 durumuna gelen tek geçişi çarpım olarak yaz ¦ Mealy çıkışının aktif olduğu kaynak durum ve girişi çarp}}
> Tek-sıcak denklemler doğrudan durum diyagramından okunur; K-map gerekmez.

## orta

? klasik
Örtüşmeli "110" Mealy sezicisini (S0 = 00, S1 = 01, S2 = 10) JK flip-floplarla tasarlayınız.
= Geçişler (A B x → A⁺B⁺): 000 → 00, 001 → 01, 010 → 00, 011 → 10, 100 → 00, 101 → 10; 11x önemsiz. A: 0 → 1 yalnızca 011 ⇒ J_A = Bx; 1 → 0: 100 (x = 0), 1 → 1: 101 ⇒ K_A = x'. B: 0 → 1 yalnızca 001 ⇒ J_B = A'x; B = 1 olan tek durum S1 ve oradan her girişte B = 0 ⇒ K_B = 1. Çıkış y = Ax'. Puanlama: geçişler 3, A 3, B 3, y 1. {{neden: Geçiş tablosundan A bitinin yükseldiği durumu seç ¦ JK uyarma tablosu ve önemsiz durumlarla J_A ifadesini sadeleştir ¦ A bitinin bir olduğu durumdaki geçişleri incele ¦ A bitinin sıfırlanma koşulundan K_A ifadesini çıkar ¦ B bitinin sıfırdan bire geçtiği durumu tablodan oku ¦ Uyarma koşulu ve önemsiz durumlarla J_B ifadesini yaz ¦ B bitinin bir olduğu tüm geçişlerde sıfırlandığını gözlemle ¦ Her girişte sıfırlandığı için K_B girişini sürekli aktif tut ¦ Hedef dizinin tamamlandığı Mealy geçişini çıkış denklemi olarak yaz}}
> D tasarımında D_A = x(A + B), D_B = A'B'x bulunmuştu.

## zor

? klasik
Mod-3 sayıcı (x = 1 sayar, x = 0 durur; 00 → 01 → 10 → 00; 11 kullanılmıyor) için D flip-flop denklemlerini bulunuz ve 11 durumunun x = 0 ve x = 1 için nereye gittiğini kontrol ediniz.
= Geçişler: x = 0 ⇒ durum korunur; x = 1 ⇒ 00 → 01, 01 → 10, 10 → 00. D_A = 1: (01, x = 1), (10, x = 0) ⇒ D_A = Bx + Ax' (d: 11x). D_B = 1: (00, x = 1), (01, x = 0) ⇒ D_B = A'B'x + Bx' (d'lerle). 11 durumu: x = 0 ⇒ D_A = 0 + 1 = 1, D_B = 0 + 1 = 1 ⇒ 11'de kalır; x = 1 ⇒ D_A = 1 + 0 = 1, D_B = 0 + 0 = 0 ⇒ 10 ⇒ normal diziye girer. x = 0 iken 11'de kalması sayıcının durması anlamında kabul edilebilir; x = 1 gelince kilitlenme olmaz. Puanlama: D_A 3, D_B 3, 11 analizi 4. {{neden:  ¦  ¦ Sonraki A bitinin bir olduğu durum ve giriş çiftlerini seç ¦ Kullanılmayan durumları önemsiz alarak K-map ile sadeleştir ¦ Sonraki B bitinin bir olduğu geçişleri tablodan oku ¦ Önemsiz durumları kullanarak D_B ifadesini indirge ¦  ¦ Kullanılmayan durumu ve girişi D denklemlerinde yerine koy ¦ Her iki D girişi bir olduğundan durum değişmez ¦ Giriş bir iken D denklemlerini yeniden değerlendir ¦ Elde edilen D değerleri sonraki saat durumunu verir ¦ Geçerli bir sayım durumuna ulaşıldığını belirt ¦ Sayma modunda geçerli çevrime dönüldüğünden kilitlenme oluşmaz}}
> JK tasarımıyla 11'den x = 1'de 00'a gidiliyordu; atanan d değerleri tasarıma göre değişir.
