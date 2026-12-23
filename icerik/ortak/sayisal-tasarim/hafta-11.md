# 11. Hafta: Senkron Ardışıl Devre Analizi

## kolay

? coktan
Moore modelinde çıkış neye bağlıdır?
- Yalnızca girişlere
* Yalnızca mevcut duruma
- Mevcut duruma ve girişlere
- Saat frekansına
- Önceki çıkışa
> Moore çıkışı durum düğümünün içinde gösterilir.

? coktan
Mealy modelinde çıkışlar durum diyagramında nerede gösterilir?
- Durum düğümünün içinde
- Ayrı bir tabloda
* Geçiş oklarının üzerinde (giriş/çıkış)
- Gösterilmez
- Başlangıç durumunda
> Çıkış hem duruma hem girişe bağlıdır.

? coktan
3 flip-floplu bir senkron ardışıl devrede en fazla kaç durum olabilir?
- 3
- 6
- 9
* 8
- 16
> 2³ = 8. {{neden: İkinin flip-flop sayısı kadar kuvvetini alarak toplam durum sayısını bul}}

? coktan
JK flip-floplu bir devrede durum denklemi hangi ifadeden elde edilir?
- Q⁺ = J + K
- Q⁺ = J ⊕ K
- Q⁺ = JK
- Q⁺ = J'Q + KQ'
* Q⁺ = JQ' + K'Q
> JK karakteristik denklemi.

? coktan
Flip-flop yayılma gecikmesi 4 ns, kombinasyonel gecikme 10 ns, kurulma süresi 2 ns ise en yüksek saat frekansı nedir?
* 62,5 MHz
- 50 MHz
- 100 MHz
- 71,4 MHz
- 83,3 MHz
> T = 16 ns ⇒ f = 62,5 MHz. {{neden: Yayılma, kombinasyonel gecikme ve kurulma sürelerini topla ¦ En yüksek frekans için saat periyodunun tersini al}}

? dy
Senkron ardışıl devrede durum yalnızca saat sinyalinin etkin kenarında değişir.
= doğru
> Bütün flip-floplar aynı saatle tetiklenir.

? klasik
Senkron ardışıl devre analizinin adımlarını yazınız; giriş denklemi, durum denklemi ve çıkış denklemi kavramlarını açıklayınız.
= Adımlar: (1) Devreden flip-flop giriş denklemleri (D, J, K, T) yazılır. (2) Karakteristik denklemle durum denklemleri (A⁺, B⁺) çıkarılır. (3) Durum tablosu (mevcut durum, giriş → sonraki durum, çıkış). (4) Durum diyagramı. (5) İşlevin yorumu/zamanlama. Giriş denklemi: FF girişlerinin kombinasyonel ifadesi. Durum denklemi: sonraki durumun ifadesi. Çıkış denklemi: dış çıkışların ifadesi. Puanlama: adımlar 5, kavramlar 5.
> D flip-flopta giriş denklemi ile durum denklemi aynıdır (Q⁺ = D).

? klasik
D flip-floplu bir devrede D_A = Ax + Bx, D_B = A'x ve çıkış y = (A + B)x' veriliyor. Durum tablosunu çıkarınız.
= AB = 00: x = 0 ⇒ A⁺B⁺ = 00, y = 0; x = 1 ⇒ 01, y = 0. AB = 01: x = 0 ⇒ 00, y = 1; x = 1 ⇒ 11, y = 0. AB = 10: x = 0 ⇒ 00, y = 1; x = 1 ⇒ 10, y = 0. AB = 11: x = 0 ⇒ 00, y = 1; x = 1 ⇒ 10, y = 0. Puanlama: her satır 2,5. {{neden:  ¦ D_A, D_B ve y denklemlerinde mevcut durumu ve girişi yaz ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy ¦  ¦ Durum ve giriş değerlerini D_A, D_B, y denklemlerine koy}}
> Çıkış girişe bağlı olduğundan bu bir Mealy devresidir.

? klasik
Moore ve Mealy modellerini karşılaştırınız: çıkışın bağımlılığı, durum diyagramındaki gösterimi, durum sayısı ve tepki süresi açısından.
= Moore: çıkış yalnızca duruma bağlı; düğüm içinde (durum/çıkış); genelde daha fazla durum gerekir; çıkış saat kenarından sonra değişir (bir saat gecikmeli ama kararlı). Mealy: çıkış durum ve girişe bağlı; okların üzerinde (giriş/çıkış); daha az durum; giriş değişir değişmez çıkış değişebilir (hızlı ama girişteki geçici değişimler çıkışa yansıyabilir). Puanlama: her ölçüt 2,5.
> Aynı işlev her iki modelle de tasarlanabilir.

? klasik
T flip-floplu bir devrede T_A = Bx, T_B = x ve çıkış y = AB veriliyor. Durum tablosunu çıkarınız ve devrenin işlevini yorumlayınız.
= AB = 00 (y = 0): x = 0 ⇒ 00, x = 1 ⇒ 01. 01 (y = 0): x = 0 ⇒ 01, x = 1 ⇒ 10. 10 (y = 0): 10, 11. 11 (y = 1): 11, 00. İşlev: x = 1 iken 2 bitlik yukarı sayıcı (00 → 01 → 10 → 11 → 00), x = 0 iken durur; y = 1 sayıcı 3'teyken (Moore). Puanlama: tablo 6, yorum 4. {{neden:  ¦ T_A ve T_B değerlerine göre sonraki durumu belirle ¦ T_B aktif olduğundan B bitini tersle ¦ T girişleri pasifken durumu koru ¦ T_A ve T_B aktifken iki biti tersle, sonraki satırı doldur ¦ Son satırda y çıkışını ve x geçişlerini belirle ¦ }}
> T_A = Bx: A yalnızca B = 1 ve sayma etkinken terslenir.

? klasik
Örnek devrede (D_A = Ax + Bx, D_B = A'x, y = (A + B)x') başlangıç durumu 00 iken x = 1, 1, 0, 1, 0 dizisi uygulanıyor. Her saat kenarından önceki çıkışı ve sonraki durumu bulunuz.
= Saat 1: AB = 00, x = 1 ⇒ y = 0, sonraki 01. Saat 2: 01, x = 1 ⇒ y = 0, sonraki 11. Saat 3: 11, x = 0 ⇒ y = 1, sonraki 00. Saat 4: 00, x = 1 ⇒ y = 0, sonraki 01. Saat 5: 01, x = 0 ⇒ y = 1, sonraki 00. Durumlar: 01, 11, 00, 01, 00; çıkışlar: 0, 0, 1, 0, 1. Puanlama: her saat 2. {{neden:  ¦ Mevcut durum ve x değerini çıkış ile D denklemlerine koy ¦  ¦ Yeni durum ve x değerini çıkış ile D denklemlerine koy ¦  ¦ Durum ve x değerini çıkış ile D denklemlerine koy ¦  ¦ Durum ve x değerini çıkış ile D denklemlerine koy ¦  ¦ Durum ve x değerini çıkış ile D denklemlerine koy}}
> Mealy çıkışı kenardan önceki durum ve girişle hesaplanır.

? klasik
Bir senkron devrede iki flip-flop arasında en uzun kombinasyonel yol 10 ns, en kısa yol 1 ns'dir. Flip-flopların t_pd = 4 ns, t_setup = 2 ns, t_hold = 3 ns'dir. En yüksek saat frekansını bulunuz ve tutma koşulunun sağlanıp sağlanmadığını kontrol ediniz.
= T_min = t_pd + t_comb,max + t_setup = 4 + 10 + 2 = 16 ns ⇒ f_max = 62,5 MHz. Tutma: t_pd + t_comb,min = 4 + 1 = 5 ns ≥ t_hold = 3 ns ⇒ sağlanır. Puanlama: periyot 4, frekans 3, tutma 3. {{neden: En uzun yol gecikmesiyle yayılma ve kurulma sürelerini topla ¦ En yüksek frekans için en küçük periyodun tersini al ¦ En kısa yol toplamını tutma süresiyle karşılaştır ¦ Toplam gecikme tutma süresinden büyük olduğundan koşul sağlanır}}
> Tutma koşulu saat frekansından bağımsızdır.

## orta

? coktan
J_A = B, K_A = Bx', J_B = x', K_B = A ⊕ x olan devrede AB = 01 ve x = 0 iken sonraki durum nedir?
- 01
* 11
- 10
- 00
- 01 veya 10
> J_A = 1, K_A = 1 ⇒ A terslenir (1); J_B = 1, K_B = 0 ⇒ B = 1. {{neden: Verilen durum ve girişi J_A ile K_A denklemlerine koy ¦ JK tersleme kuralını uygula ve J_B, K_B değerlerini bul ¦ JK kurma kuralına göre sonraki B değerini belirle}}

? coktan
D_A = A'x + Bx', D_B = A + x ve y = A'B olan devre için hangisi doğrudur?
- Mealy devresidir
- AB = 00, x = 1 iken sonraki durum 01'dir
* Moore devresidir; AB = 01 durumunda y = 1
- y yalnızca x = 1'de 1'dir
- Durum 10'dan çıkılamaz
> Çıkış yalnızca A ve B'ye bağlıdır.

? coktan
Bir durum tablosunda iki durum her giriş için aynı çıkışı ve aynı sonraki durumu veriyorsa bu durumlar için ne söylenir?
- Geçersizdir
- Başlangıç durumudur
- Yarışa neden olur
* Eşdeğerdir ve birleştirilebilir
- Çıkış verir
> Durum indirgeme (12. hafta).

? coktan
T_A = Bx, T_B = x olan devre 00 durumundan x = 1, 1, 1, 0, 1 dizisi aldığında hangi durumda olur?
- 01
- 11
- 10
- 01'de kalır
* 00
> 01, 10, 11, 11, 00.

? coktan
Saat kayması (clock skew) için hangisi doğrudur?
* Saatin farklı flip-floplara farklı zamanlarda ulaşmasıdır ve zamanlama sınırlarını daraltır
- Saat frekansını artırır
- Flip-flopun yayılma gecikmesidir
- Kombinasyonel gecikmenin diğer adıdır
- Yalnızca asenkron devrelerde görülür
> Kurulma veya tutma ihlallerine yol açabilir.

? dy
JK flip-floplu bir devrenin analizinde durum denklemi kullanmadan, her satır için J ve K değerleri hesaplanıp JK karakteristik tablosu uygulanarak sonraki durum bulunabilir.
= doğru
> 00 koru, 01 sıfırla, 10 kur, 11 tersle.

? klasik
JK flip-floplu bir devrede J_A = B, K_A = Bx', J_B = x', K_B = A ⊕ x veriliyor. Durum tablosunu her satır için J, K değerlerini hesaplayarak çıkarınız.
= AB = 00: x = 0 ⇒ J_A = 0, K_A = 0 (A = 0); J_B = 1, K_B = 0 (B = 1) ⇒ 01. x = 1 ⇒ J_A = 0, K_A = 0; J_B = 0, K_B = 1 ⇒ 00. AB = 01: x = 0 ⇒ J_A = 1, K_A = 1 (A = 1); J_B = 1, K_B = 0 (B = 1) ⇒ 11. x = 1 ⇒ J_A = 1, K_A = 0 (A = 1); J_B = 0, K_B = 1 (B = 0) ⇒ 10. AB = 10: x = 0 ⇒ J_A = K_A = 0 (A = 1); J_B = 1, K_B = 1 (B terslenir: 1) ⇒ 11. x = 1 ⇒ A = 1; J_B = 0, K_B = 0 (B = 0) ⇒ 10. AB = 11: x = 0 ⇒ J_A = K_A = 1 (A = 0); J_B = 1, K_B = 1 (B = 0) ⇒ 00. x = 1 ⇒ J_A = 1, K_A = 0 (A = 1); J_B = 0, K_B = 0 (B = 1) ⇒ 11. Puanlama: her satır 2,5. {{neden:  ¦ J_A ve K_A değerlerini bulup koruma kuralını uygula ¦ J_B ve K_B değerlerini bulup kurma kuralını uygula ¦  ¦ Durum ve x değerini J_A ile K_A denklemlerine koy ¦ Durum ve x değerini J_B ile K_B denklemlerine koy ¦ JK kurallarından sonraki durumu yaz ¦ J_A ve K_A değerlerini bulup tersleme kuralını uygula ¦ J_B ve K_B değerlerini bulup kurma kuralını uygula ¦  ¦ J_A ve K_A değerlerini bulup kurma kuralını uygula ¦ J_B ve K_B değerlerini bulup sıfırlama kuralını uygula ¦  ¦ J_A ve K_A değerlerini bulup koruma kuralını uygula ¦ J_B ve K_B değerlerini bulup tersleme kuralını uygula ¦  ¦ J_A ve K_A pasif olduğundan A değeri korunur ¦ J_B ve K_B değerlerini bulup koruma kuralını uygula ¦  ¦ J_A ve K_A değerlerini bulup tersleme kuralını uygula ¦ J_B ve K_B değerlerini bulup tersleme kuralını uygula ¦  ¦ J_A ve K_A değerlerini bulup kurma kuralını uygula ¦ J_B ve K_B değerlerini bulup koruma kuralını uygula ¦ Bulunan A ve B değerleriyle sonraki durumu yaz}}
> Doğrulama için durum denklemleri de kullanılabilir: A⁺ = BA' + (Bx')'A.

? klasik
Aynı JK devresinde (J_A = B, K_A = Bx', J_B = x', K_B = A ⊕ x) başlangıç 00 iken x = 0, 0, 1, 0, 1 dizisi için durum dizisini bulunuz.
= Tablodan: 00 —x=0→ 01 —x=0→ 11 —x=1→ 11 —x=0→ 00 —x=1→ 00. Durumlar: 01, 11, 11, 00, 00. Puanlama: her adım 2. {{neden: Durum tablosundan her x girişi için sonraki durumu izle}}
> 11 durumunda x = 1 olduğu sürece devre 11'de kalır.

? klasik
D_A = A'x + Bx', D_B = A + x ve y = A'B veriliyor. Durum tablosunu ve Moore durum diyagramını (düğümlerde durum/çıkış) çıkarınız.
= AB = 00 (y = 0): x = 0 ⇒ 00, x = 1 ⇒ 11. 01 (y = 1): x = 0 ⇒ 10, x = 1 ⇒ 11. 10 (y = 0): x = 0 ⇒ 01, x = 1 ⇒ 01. 11 (y = 0): x = 0 ⇒ 11, x = 1 ⇒ 01. Diyagram: düğümler 00/0, 01/1, 10/0, 11/0; oklar yukarıdaki geçişlerle x değeri etiketli. Puanlama: tablo 6, diyagram 4. {{neden:  ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, sonraki satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, sonraki satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, son satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Tablodaki durum, çıkış ve geçişleri Moore diyagramına aktar}}
> 10 durumundan her iki girişte de 01'e gidilir.

? klasik
Örnek Mealy devresinde (D_A = Ax + Bx, D_B = A'x, y = (A + B)x') 10 ve 11 durumlarının eşdeğer olduğunu gösteriniz; indirgenmiş durum tablosunu yazınız.
= 10: x = 0 ⇒ 00/1, x = 1 ⇒ 10/0. 11: x = 0 ⇒ 00/1, x = 1 ⇒ 10/0. Her giriş için aynı çıkış ve aynı sonraki durum ⇒ eşdeğer. 11 yerine 10 yazılır: durumlar a = 00, b = 01, c = 10. a: x = 0 ⇒ a/0, x = 1 ⇒ b/0. b: x = 0 ⇒ a/1, x = 1 ⇒ c/0. c: x = 0 ⇒ a/1, x = 1 ⇒ c/0. Puanlama: eşdeğerlik 4, indirgenmiş tablo 6. {{neden:  ¦ Durum tablosundan sonraki durum ve çıkışı yaz ¦ Diğer girişin geçişini yazıp karşılaştırılacak duruma geç ¦ Durum tablosundan sonraki durum ve çıkışı yaz ¦ Her girişte aynı çıkış ve sonraki durum oluştuğundan eşdeğerdir ¦ Eşdeğer durumu eleyip kalan durumları yeniden adlandır ¦ a durumu için tablo geçişini yeni adlarla yaz ¦ a durumunun diğer geçişini yazıp b durumuna geç ¦ b durumu için tablo geçişini yeni adlarla yaz ¦ Elenen durum yerine c yazıp c durumuna geç ¦ c durumu için tablo geçişini yeni adlarla yaz ¦ c durumunun diğer geçişini yeni adlarla tamamla}}
> 3 durum için yine 2 flip-flop gerekir, ama tasarım sadeleşebilir.

? klasik
Tek bir D flip-flop ve bir XOR kapısından oluşan devrede D = A ⊕ x, çıkış y = A'dır. Durum tablosunu çıkarınız ve devrenin işlevini (x dizisi üzerindeki etkisini) yorumlayınız.
= A = 0: x = 0 ⇒ 0, x = 1 ⇒ 1. A = 1: x = 0 ⇒ 1, x = 1 ⇒ 0. A, şimdiye kadar gelen 1'lerin sayısının tek mi çift mi olduğunu tutar (A⁺ = A ⊕ x). y = A ⇒ seri eşlik denetleyici (1 sayısı tekse 1). Puanlama: tablo 5, yorum 5. {{neden:  ¦ D denkleminde A ve x değerlerini XOR işlemine sok ¦ Sonraki durumu yazıp diğer A durumuna geç ¦ D denkleminde A ve x değerlerini XOR işlemine sok ¦  ¦ Çıkışın gelen yüksek bitlerin tekliğini gösterdiğini yorumla}}
> Bu, T flip-flopun (T = x) Moore çıkışlı kullanımıdır.

? klasik
Bir durum diyagramında Mealy gösterimiyle S0 —1/0→ S1, S1 —1/0→ S2, S2 —1/1→ S2, her durumdan 0 girişiyle S0'a 0 çıkışlı geçiş vardır. Devrenin işlevini belirleyiniz ve 0110111 giriş dizisi için çıkış dizisini bulunuz (başlangıç S0).
= Devre, art arda en az üç 1 geldiğinde (üçüncü ve sonraki 1'lerde) 1 çıkışı verir. Dizi: 0: S0→S0 /0; 1: S0→S1 /0; 1: S1→S2 /0; 0: S2→S0 /0; 1: S0→S1 /0; 1: S1→S2 /0; 1: S2→S2 /1. Çıkış: 0000001. Puanlama: işlev 4, çıkış dizisi 6.
> Bu yapı "111" dizi sezicisidir (örtüşmeli).

## zor

? coktan
D_A = A ⊕ B ⊕ x, D_B = A olan bir devre 00 durumundan x = 1, 0, 0 aldığında hangi durumda olur?
- 00
* 01
- 10
- 11
- 10'da kalır
> 00 → (D_A = 1, D_B = 0) 10 → (1 ⊕ 0 ⊕ 0 = 1, B = 1) 11 → (1 ⊕ 1 ⊕ 0 = 0, B = 1) 01. {{neden: Her saat adımında mevcut durum ve x ile D girişlerini bul}}

? coktan
Bir ardışıl devrede bir durum, başlangıç durumundan hiçbir giriş dizisiyle ulaşılamıyorsa bu durum için ne söylenir?
- Eşdeğer durumdur
- Başlangıç durumudur
* Ulaşılamayan durumdur; devrenin normal çalışmasını etkilemez ama güç açılışında oraya düşülebilir
- Çıkışı her zaman 1'dir
- Yasaktır ve devre çalışmaz
> Kilitlenme (lock-up) olmaması için kullanılmayan durumların davranışı incelenir.

? coktan
Tutma koşulunun (t_pd + t_comb,min ≥ t_hold) sağlanmaması durumunda saat frekansını düşürmek sorunu çözer mi?
- Evet, her zaman
- Yalnızca Mealy devrelerinde
- Yalnızca T flip-floplarda
* Hayır, tutma koşulu saat periyodundan bağımsızdır
- Evet, ama yalnızca yarıya düşürülürse
> Kısa yollara gecikme eklemek gerekir.

? coktan
Bir Mealy devresinin çıkışı bir saat sonraki girişi etkilemeden kararlı hâle getirilmek isteniyor. Hangisi yapılabilir?
- Çıkış XOR ile terslenir
- Saat durdurulur
- Giriş sabitlenir
- Flip-floplar JK yapılır
* Çıkış bir D flip-flopla örneklenir (senkronize Mealy, Moore benzeri davranış)
> Çıkıştaki geçici darbeler (glitch) filtrelenir, ama bir saat gecikme eklenir.

? coktan
D_A = x'A + xB, D_B = xA' ve y = AB' olan bir devrede durum 10 ve x = 1 iken sonraki durum ve çıkış nedir?
* 00 / 1
- 01 / 1
- 11 / 0
- 10 / 1
- 00 / 0
> D_A = 0 + 1 · 0 = 0, D_B = 1 · 0 = 0; y = AB' = 1. {{neden: Verilen durum ve x değerini D_A ile D_B denklemlerine koy ¦ Mevcut A ve B değerlerini çıkış denklemine koy}}

? dy
İki ardışıl devrenin durum diyagramları farklı sayıda duruma sahip olsa bile aynı giriş-çıkış davranışını gösterebilir.
= doğru
> Durum indirgeme bunu sağlar.

? klasik
D_A = A ⊕ B ⊕ x ve D_B = A olan devrenin durum tablosunu çıkarınız ve 00 durumundan x = 1, 0, 0, 1, 1 dizisi için durumları izleyiniz.
= Tablo (AB → x = 0, x = 1): 00 → 00, 10. 01 → 10, 00. 10 → 11, 01. 11 → 01, 11. İzleme: 00 —1→ 10 —0→ 11 —0→ 01 —1→ 00 —1→ 10. Durumlar: 10, 11, 01, 00, 10. Puanlama: tablo 5, izleme 5.
> D_B = A olduğundan B, bir önceki A değerini tutar (kaydırma).

? klasik
D_A = x'A + xB, D_B = xA' ve çıkış y = AB' olan devrenin durum tablosunu çıkarınız. Hangi durumlara ulaşılabilir? 11 durumu güç açılışında oluşursa devre ne yapar?
= AB = 00 (y = 0): x = 0 ⇒ 00, x = 1 ⇒ 01. 01 (y = 0): x = 0 ⇒ 00, x = 1 ⇒ 11. 10 (y = 1): x = 0 ⇒ 10, x = 1 ⇒ 00. 11 (y = 0): x = 0 ⇒ 10, x = 1 ⇒ 10. 00'dan başlanırsa 00, 01, 11, 10 hepsine ulaşılır. 11'de başlanırsa bir sonraki saatte her girişte 10'a geçer; kilitlenme yoktur. Puanlama: tablo 6, ulaşılabilirlik 2, 11 davranışı 2. {{neden:  ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, sonraki satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, sonraki satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Yeni x için sonraki durumu bul, son satıra geç ¦ D_A ve D_B denklemlerinde mevcut durum ve girişi yaz ¦ Son geçişi yazıp başlangıçtan ulaşılabilen tüm durumları listele}}
> Kullanılmayan durumların davranışı tasarımda mutlaka kontrol edilmelidir.

? klasik
Bir 3 bitlik senkron devrede D_A = B, D_B = C, D_C = A' bağlantısı yapılmıştır (A en anlamlı). 000'dan başlayarak durum dizisini bulunuz; devrenin kaç farklı durumdan geçtiğini ve ne tür bir sayıcı olduğunu belirleyiniz.
= ABC: 000 → (B, C, A') = 001 → 011 → 111 → 110 → 100 → 000. 6 durum (010 ve 101 kullanılmaz). Bu, 3 bitlik Johnson (kıvrık halka) sayıcısıdır: n flip-flop ile 2n durum. Puanlama: dizi 6, durum sayısı 2, tür 2. {{neden: Her adımda sola kaydırıp A bitinin tersini sağa ekle}}
> Kullanılmayan 010 ve 101 durumları birbirine geçer (010 → 101 → 010): kendiliğinden düzelmeyen ayrık döngü.

? klasik
Bir Mealy devresinin durum tablosu: S0: x = 0 ⇒ S0/0, x = 1 ⇒ S1/0; S1: x = 0 ⇒ S2/0, x = 1 ⇒ S1/0; S2: x = 0 ⇒ S0/0, x = 1 ⇒ S1/1. Devrenin işlevini belirleyiniz ve 1011010 dizisi için çıkışları bulunuz (başlangıç S0).
= S1: son giriş 1; S2: son iki giriş "10". S2'de 1 gelirse "101" tamamlanır ⇒ çıkış 1 ve S1'e (son 1) geçilir (örtüşmeli). İşlev: "101" dizi sezici. Dizi: 1: S0→S1 /0; 0: S1→S2 /0; 1: S2→S1 /1; 1: S1→S1 /0; 0: S1→S2 /0; 1: S2→S1 /1; 0: S1→S2 /0. Çıkış: 0010010. Puanlama: işlev 4, çıkış 6.
> 12. haftada bu devre sıfırdan tasarlanacaktır.

? klasik
Bir senkron devrede saat kayması (skew) t_skew = 2 ns'dir: alıcı flip-flopun saati verici flip-floptan 2 ns sonra gelmektedir. t_pd = 3 ns, t_comb,max = 12 ns, t_comb,min = 0,5 ns, t_setup = 2 ns, t_hold = 4 ns ise kurulma ve tutma koşullarını inceleyiniz.
= Kurulma (geç gelen saat kurulmaya yardım eder): T ≥ t_pd + t_comb,max + t_setup − t_skew = 3 + 12 + 2 − 2 = 15 ns ⇒ f_max ≈ 66,7 MHz. Tutma (geç gelen saat tutmayı zorlaştırır): t_pd + t_comb,min ≥ t_hold + t_skew ⇒ 3 + 0,5 = 3,5 ≥ 4 + 2 = 6? Hayır ⇒ tutma ihlali. En kısa yola en az 2,5 ns gecikme eklenmelidir. Puanlama: kurulma 5, tutma 5. {{neden: Kurulma eşitsizliğinden saat kaymasını çıkarıp en küçük periyodu bul ¦ En yüksek frekans için en küçük periyodun tersini al ¦ Tutma eşitsizliğinde saat kaymasını tutma süresine ekle ¦ Verilen gecikme değerlerini yerine koyup eşitsizliği sına ¦ Eşitsizlik sağlanmadığı için tutma ihlali oluşur}}
> Pozitif kayma kurulmaya yardım eder, tutmayı zorlaştırır.

## kolay

? klasik
Bir durum tablosundan durum diyagramı çizerken Moore ve Mealy gösterimlerinin nasıl farklılaştığını T_A = Bx, T_B = x, y = AB devresi üzerinde açıklayınız.
= Moore gösterimi: her düğüm "durum/çıkış" taşır: 00/0, 01/0, 10/0, 11/1; oklar yalnızca giriş değeriyle etiketlenir (x = 0 kendine dönüş, x = 1 bir sonraki sayıya). Mealy gösteriminde oklar "giriş/çıkış" taşırdı; bu devrede çıkış girişe bağlı olmadığı için Moore gösterimi uygundur. Puanlama: Moore düğümleri 5, oklar 3, karşılaştırma 2.
> Bir Moore devresi Mealy gösterimiyle de çizilebilir; her oka kaynak durumun çıkışı yazılır.

## orta

? klasik
D_A = A ⊕ B ⊕ x ve D_B = A devresinin durum diyagramını tarif ediniz. Devrenin "B, A'nın bir saat önceki değeridir" özelliğini kullanarak A'nın neyi hesapladığını yorumlayınız.
= Diyagram: 00 —0→ 00, 00 —1→ 10; 01 —0→ 10, 01 —1→ 00; 10 —0→ 11, 10 —1→ 01; 11 —0→ 01, 11 —1→ 11. B(t) = A(t − 1) olduğundan A(t + 1) = A(t) ⊕ A(t − 1) ⊕ x(t); A, girişin kendi iki önceki değeriyle XOR'lanmış hâlini üretir (doğrusal geri beslemeli bir dizi üreteci / kodlayıcı). Puanlama: diyagram 6, yorum 4.
> XOR tabanlı geri beslemeli kaydırıcılar CRC ve rastgele sayı üreteçlerinde kullanılır.

## zor

? klasik
Bir senkron devrede kullanılmayan durumlar güç açılışında oluşabilir. 3 bitlik Johnson sayıcısında (D_A = B, D_B = C, D_C = A') kullanılmayan 010 ve 101 durumlarının davranışını inceleyiniz ve devreyi kendiliğinden düzelen (self-correcting) hâle getirmek için bir öneri sununuz.
= 010 → 101 → 010: kullanılmayan iki durum kendi aralarında ayrı bir döngü oluşturur; devre güç açılışında bu döngüye düşerse normal 6 durumlu diziye hiç dönmez (kilitlenme). Öneri: D_C = A' yerine D_C = A'B' + A'C kullanılır. Normal dizide (000, 001, 011, 111, 110, 100) bu ifade A' ile aynı değeri verir, dolayısıyla dizi değişmez; ama 010 durumunda D_C = 0 olur ve 010 → 100'e geçilerek normal diziye girilir (101 → 010 → 100). Ek olarak asenkron CLEAR ile başlangıçta 000'a sıfırlamak da yaygın bir çözümdür. Puanlama: ayrık döngü 4, kilitlenme 2, düzeltme ve doğrulaması 4.
> Tasarımda kullanılmayan durumların sonraki durumları önemsiz değil, kontrollü seçilmelidir.
