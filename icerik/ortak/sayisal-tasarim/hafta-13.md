# 13. Hafta: Saklayıcılar ve Sayıcılar

## kolay

? coktan
4 flip-floplu bir halka (ring) sayıcının kaç durumu vardır?
- 8
* 4
- 16
- 2
- 5
> n FF ⇒ n durum.

? coktan
4 flip-floplu bir Johnson sayıcının kaç durumu vardır?
- 4
- 16
* 8
- 7
- 15
> n FF ⇒ 2n durum.

? coktan
4 bitlik asenkron ikili yukarı sayıcı en fazla hangi sayıya kadar sayar?
- 4
- 8
- 16
* 15
- 10
> 2⁴ − 1.

? coktan
Senkron 4 bitlik ikili sayıcıda T flip-floplarla T₂ girişi nedir?
- Q₂
- Q₁
- Q₀ + Q₁
- 1
* Q₀Q₁
> Bir bit, altındaki tüm bitler 1 olunca terslenir.

? coktan
Seri girişten gelen veriyi paralel çıkışa dönüştüren saklayıcı türü hangisidir?
* SIPO
- PISO
- PIPO
- SISO
- Halka sayıcı
> Seri giriş, paralel çıkış.

? dy
Asenkron (dalgalı) sayıcıda tüm flip-floplar aynı saat sinyaliyle tetiklenir.
= yanlış
> Yalnızca ilk FF dış saatle; diğerleri bir önceki FF'nin çıkışıyla tetiklenir.

? klasik
Paralel yüklemeli 4 bitlik bir saklayıcının yapısını LOAD girişiyle açıklayınız; her bitin D girişinin ifadesini yazınız. Saat sinyalinin AND kapısıyla kesilmesi (clock gating) neden önerilmez?
= Her bit için bir D FF ve önünde 2'ye 1 MUX: Dᵢ = LOAD · Iᵢ + LOAD' · Qᵢ. LOAD = 1 ⇒ yeni veri yüklenir; LOAD = 0 ⇒ FF kendi çıkışını yeniden yükler (korur). Saat ortaktır. Saatin kapıyla kesilmesi saate gecikme ve kayma (skew) ekler, LOAD değişirken yanlış saat darbeleri (glitch) üretebilir; bu yüzden senkron tasarımda MUX yöntemi kullanılır. Puanlama: yapı 4, ifade 3, clock gating 3. {{neden:  ¦ Seçici giriş aktifken MUX paralel veriyi D girişine aktarır ¦ Seçici sıfırken MUX mevcut Q çıkışını geri besler}}
> Tüm saklayıcı saat kenarında eşzamanlı güncellenir.

? klasik
4 bitlik sağa kaydırmalı bir saklayıcının başlangıç içeriği 0000'dır. Seri girişten sırasıyla 1, 0, 1, 1 bitleri uygulanıyor. Her saat kenarından sonraki içeriği (Q₃Q₂Q₁Q₀, yeni bit Q₃'e girer) yazınız.
= 1. kenar: 1000. 2. kenar: 0100. 3. kenar: 1010. 4. kenar: 1101. Puanlama: her kenar 2,5.
> 4 saat sonunda girilen dört bit saklayıcıdadır (SIPO dönüşümü).

? klasik
4 bitlik asenkron (dalgalı) yukarı sayıcının yapısını açıklayınız. Her flip-flopun çıkış frekansını saat frekansı f cinsinden yazınız.
= Dört T FF (T = 1) veya J = K = 1 JK FF; ilk FF saatle, her sonraki FF bir öncekinin çıkışıyla (düşen kenar tetiklemeli FF'lerde Q) tetiklenir. Her FF bir öncekinin frekansını ikiye böler: Q₀ = f/2, Q₁ = f/4, Q₂ = f/8, Q₃ = f/16. Sayım 0000'dan 1111'e, sonra yeniden 0000. Puanlama: yapı 5, frekanslar 5.
> Yükselen kenar tetiklemeli FF'lerde Q' bağlanırsa yukarı sayıcı elde edilir.

? klasik
Halka sayıcı ve Johnson sayıcının yapısını ve 4 flip-flop için durum dizilerini yazınız (halka sayıcı 1000 ile başlasın).
= Halka: son FF çıkışı ilk FF girişine; 1000 → 0100 → 0010 → 0001 → 1000 (4 durum). Johnson: son FF çıkışının tersi ilk girişe; 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000 (8 durum). Puanlama: halka 5, Johnson 5.
> Halka sayıcıda her durum tek bir FF'den okunur; Johnson'da her durum 2 girişli bir AND ile çözülür.

? klasik
Senkron 4 bitlik ikili yukarı sayıcıyı T flip-floplarla ve bir etkinleştirme (E) girişiyle tasarlayınız; kademelendirme için elde çıkışının ifadesini yazınız.
= T₀ = E, T₁ = EQ₀, T₂ = EQ₀Q₁, T₃ = EQ₀Q₁Q₂. Elde çıkışı (carry out): CO = EQ₀Q₁Q₂Q₃; sayıcı 1111'deyken ve etkinken 1 olur, bir sonraki 4 bitlik sayıcının E girişine bağlanır. Puanlama: T denklemleri 6, elde 4.
> İki 4 bitlik sayıcı bu şekilde 8 bitlik sayıcı oluşturur.

? klasik
Bir 4 bitlik asenkron sayıcıda her FF'nin yayılma gecikmesi 10 ns'dir. 0111'den 1000'e geçişte çıkışın kararlı hâle gelme süresini ve sayımın okunabildiği en yüksek saat frekansını bulunuz. Ara geçişlerde görülen yanlış değerleri yazınız.
= Geçişte dört FF sırayla değişir: 4 × 10 = 40 ns. f_max = 1/40 ns = 25 MHz. Ara değerler: 0111 → 0110 (Q₀ düştü, 10 ns) → 0100 (20 ns) → 0000 (30 ns) → 1000 (40 ns). Puanlama: gecikme 3, frekans 3, ara değerler 4. {{neden: Asenkron yapıda yayılma gecikmeleri seri toplanır ¦ En yüksek frekansı toplam kararlılık süresinin tersinden bul}}
> Bu kısa süreli yanlış sayılar kod çözücülerde glitch üretir.

## orta

? coktan
Asenkron mod-10 (BCD) sayıcıda sıfırlama için CLR' girişine hangi ifade bağlanır?
- (Q₃Q₀)'
* (Q₃Q₁)'
- (Q₂Q₁)'
- (Q₃Q₂)'
- Q₃'
> 1010'da Q₃ = Q₁ = 1 ilk kez birlikte 1 olur.

? coktan
Senkron mod-6 sayıcıda (A en anlamlı, JK) J_A ve K_A girişleri hangileridir?
- J_A = B, K_A = C
- J_A = C, K_A = BC
* J_A = BC, K_A = C
- J_A = A'B, K_A = 1
- J_A = BC, K_A = B
> A, 011 → 100 geçişinde kurulur, 101 → 000'da sıfırlanır.

? coktan
Evrensel kaydırmalı saklayıcıda (74194) seçme girişleri S₁S₀ = 11 olduğunda ne yapılır?
- Koru
- Sağa kaydır
- Sola kaydır
* Paralel yükle
- Temizle
> 00 koru, 01 sağ, 10 sol, 11 yükle.

? coktan
50 MHz'lik bir saatten 1 Hz elde etmek için bölücü sayıcı en az kaç bit olmalıdır?
- 24
- 25
- 32
- 50
* 26
> 2²⁵ < 50·10⁶ ≤ 2²⁶. {{neden: Gerekli bölme oranını karşılayan en küçük ikinin kuvvetini seç}}

? coktan
Senkron sayıcının asenkron sayıcıya göre temel avantajı nedir?
* Tüm çıkışlar aynı anda değişir; gecikme birikmez ve glitch oluşmaz
- Daha az flip-flop kullanır
- Daha az kapı kullanır
- Saat gerektirmez
- Daha fazla durumu vardır
> Gecikme yaklaşık t_pd + t_AND'dir.

? dy
İşaretsiz bir sayının bir bit sola kaydırılması (sağdan 0 girerek) sayıyı 2 ile çarpar.
= doğru
> Taşma olmadığı sürece.

? klasik
Senkron mod-6 sayıcıyı (0 → 1 → … → 5 → 0; A en anlamlı) JK flip-floplarla tasarlayınız; 110 ve 111 kullanılmayan durumlarının nereye gittiğini kontrol ediniz.
= Uyarma tablosu ve K-map (d: 6, 7): J_A = BC, K_A = C; J_B = A'C, K_B = C; J_C = K_C = 1. Kontrol: 110: J_A = 0, K_A = 0 ⇒ A = 1; J_B = 0, K_B = 0 ⇒ B = 1; C terslenir ⇒ 111. 111: J_A = K_A = 1 ⇒ A = 0; J_B = 0, K_B = 1 ⇒ B = 0; C ⇒ 0 ⇒ 000. Kilitlenme yok (110 → 111 → 000). Puanlama: denklemler 6, kullanılmayan durumlar 4. {{neden: Kullanılmayan durumları önemsiz alarak A için JK denklemlerini sadeleştir ¦ Aynı yöntemle B flip-flopunun uyarma denklemlerini çıkar ¦ En düşük bit her saat darbesinde terslenir ¦ Kullanılmayan durumu J_A ve K_A ifadelerinde yerine koy ¦ Her iki giriş sıfır olduğundan A durumu korunur ¦ Aynı durumu J_B ve K_B ifadelerinde değerlendir ¦ B korunurken C girişleri aktif olduğundan terslenir ¦ Yeni durumu tekrar A uyarma denklemlerinde yerine koy ¦ Her iki giriş aktif olduğundan A biti terslenir ¦ B için uyarma girişlerini değerlendir ¦ Sıfırlama girişi aktif olduğundan B sıfırlanır ¦ C biti terslenerek sıfıra döner ¦ Tüm geçersiz durumlar geçerli çevrime döndüğünden kilitlenme oluşmaz}}
> Doğrulama: 011 → J_A = 1 ⇒ A = 1, K_B = 1 ⇒ B = 0, C = 0 ⇒ 100 ✓. {{neden: Test durumunu J_A denkleminde yerine koy ¦ A yükselirken K_B girişinin aktif olduğunu gör ¦ B sıfırlanır ve C terslenerek sıfır olur ¦ Elde edilen sonraki durum beklenen geçişle örtüşür}}

? klasik
Asenkron mod-10 (BCD) sayıcıyı 4 JK flip-flop ve bir NAND kapısıyla tasarlayınız. Sıfırlamanın neden 1001 yerine 1010'da yapıldığını ve bu yöntemin sakıncasını açıklayınız.
= Dört FF J = K = 1, dalgalı bağlantı. NAND girişleri Q₃ ve Q₁, çıkışı tüm FF'lerin aktif-düşük CLR' girişlerine. Sayıcı 1001'den 1010'a geçtiği anda NAND çıkışı 0 olur ve sayıcı hemen 0000'a silinir; 1010 yalnızca çok kısa (bir CLR gecikmesi kadar) görülür. 1001'de sıfırlansaydı 9 hiç görülmezdi (sayıcı 0–8 sayardı). Sakınca: kısa süreli 1010 durumu (glitch) ve FF'lerin farklı hızda silinmesi güvenilirliği azaltır; senkron sayıcı tercih edilir. Puanlama: devre 4, 1010 gerekçesi 3, sakınca 3.
> Q₃ ve Q₁, 0–9 arasında hiçbir zaman birlikte 1 olmaz.

? klasik
4 bitlik senkron yukarı/aşağı sayıcının T girişlerini U (U = 1 yukarı, U = 0 aşağı) kontrol girişiyle yazınız. Sayıcı 0000'da iken U = 0 ile bir saat uygulanırsa yeni durum nedir?
= T₀ = 1; T₁ = UQ₀ + U'Q₀'; T₂ = UQ₀Q₁ + U'Q₀'Q₁'; T₃ = UQ₀Q₁Q₂ + U'Q₀'Q₁'Q₂'. 0000, U = 0: T₀ = 1, T₁ = 1, T₂ = 1, T₃ = 1 ⇒ hepsi terslenir ⇒ 1111 (0 − 1 = 15, mod 16). Puanlama: denklemler 6, örnek 4. {{neden: En düşük bit her sayım yönünde sürekli terslenir ¦ Yukarıda önceki bit birken, aşağıda sıfırken terslenme koşulunu yaz ¦ Önceki tüm bitlerin aynı yönde taşma koşulunu ekle ¦ En anlamlı bit için tüm alt bitlerin taşma koşulunu yaz ¦ Verilen durum ve aşağı sayım girişini T ifadelerinde değerlendir ¦ Tüm T girişleri aktif olduğundan bütün bitler durum değiştirir ¦ Terslenen bitlerle aşağı yönde modüler sarma gerçekleşir}}
> Aşağı sayarken bir bit, altındaki tüm bitler 0 olunca terslenir.

? klasik
74163 benzeri senkron temizlemeli (synchronous clear) bir 4 bitlik ikili sayıcıdan mod-6 sayıcı elde etmek için gereken bağlantıyı belirtiniz. Asenkron temizlemeli sayıcıyla bağlantı farkını açıklayınız.
= Senkron CLR: CLR aktif iken bir sonraki saat kenarında sayıcı 0 olur. Sayıcı 5 = 0101'e geldiğinde CLR' = (Q₂Q₀)' ⇒ sonraki kenarda 0000 ⇒ 0–5 sayar, ara durum oluşmaz. Asenkron CLR'de ise 6 = 0110 sezilmelidir: CLR' = (Q₂Q₁)'; 6 çok kısa süre görülür. Fark: senkronda N − 1, asenkronda N sezilir. Puanlama: senkron bağlantı 5, asenkron bağlantı 3, fark 2. {{neden: Senkron temizlemede son geçerli durumu NAND kapısıyla algıla ¦ Aktif temizleme girişi bir sonraki saat kenarında sayıcıyı sıfırlar ¦ Sıfırlama saatle eşzamanlı gerçekleştiğinden geçici yanlış durum görülmez}}
> Senkron temizleme daha güvenilirdir (glitch yok).

? klasik
Evrensel 4 bitlik kaydırmalı saklayıcının bir bitinin (Qᵢ) giriş devresini 4'e 1 MUX ile tarif ediniz; S₁S₀ = 00, 01, 10, 11 için MUX girişlerine neler bağlanır?
= Dᵢ = MUX(S₁S₀): 00 ⇒ Qᵢ (koru), 01 ⇒ Qᵢ₊₁ (sağa kaydırma: soldaki komşudan; en uçta seri sağ giriş), 10 ⇒ Qᵢ₋₁ (sola kaydırma: sağdaki komşudan; en uçta seri sol giriş), 11 ⇒ Iᵢ (paralel yükleme). Puanlama: her durum 2,5. {{neden:  ¦ İlk seçme kodunda flip-flop kendi çıkışını geri besler ¦ Son seçme kodunda paralel giriş doğrudan yüklenir}}
> Kaydırma yönünün adlandırması (sağ/sol) bit numaralandırmasına göre kitaptan kitaba değişebilir.

? klasik
Bir dijital saatte saniyeler 0–59 arası sayılmaktadır. Bu sayıcıyı BCD sayıcılarla nasıl kurarsınız? Birler ve onlar basamağı için mod değerlerini ve bağlantıyı açıklayınız.
= Birler basamağı: mod-10 BCD sayıcı (0–9), saniye saatiyle (1 Hz) çalışır. Onlar basamağı: mod-6 sayıcı (0–5); yalnızca birler 9'dan 0'a geçerken (birler sayıcının elde/terminal sayım çıkışı = 1001 iken etkin) bir artar. Onlar 5 ve birler 9 iken bir sonraki saatte ikisi de 0'a döner ve dakika sayıcıya elde gönderilir. Toplam 4 + 3 = 7 FF. Puanlama: birler 3, onlar 3, bağlantı 4.
> Senkron kademelendirmede tüm sayıcılar aynı saati kullanır; etkinleştirme girişleri eldelerle sürülür.

## zor

? coktan
Bir 3 bitlik halka sayıcı güç açılışında 000 veya 110 gibi geçersiz bir durumla başlarsa ne olur?
- Kendiliğinden 100'e döner
* Geçersiz örüntü dolaşmaya devam eder (000 sabit kalır, 110 → 011 → 101 → 110)
- Sayıcı durur ve hata verir
- Johnson sayıcıya dönüşür
- 111'e kilitlenir
> Halka sayıcı başlangıçta yüklenmeli veya kendiliğinden düzeltme devresi eklenmelidir.

? coktan
8 bitlik asenkron sayıcıda her FF'nin gecikmesi 5 ns ise en kötü durumda çıkışın kararlı olma süresi nedir?
- 5 ns
- 10 ns
* 40 ns
- 80 ns
- 20 ns
> n · t_pd = 8 · 5. {{neden: Asenkron sayıcıda en kötü gecikme bit sayısıyla yayılma gecikmesinin çarpımıdır}}

? coktan
Johnson sayıcıda (4 FF: Q₃Q₂Q₁Q₀, yeni bit Q₃'e girer) 1100 durumunu tek başına sezmek için hangi 2 girişli AND yeterlidir?
- Q₃Q₂
- Q₃Q₀'
- Q₃'Q₂
* Q₂Q₁'
- Q₁'Q₀'
> 8 durumda Q₂ = 1 ve Q₁ = 0 yalnızca 1100'de birlikte görülür.

? coktan
Senkron 4 bitlik ikili sayıcıyı JK flip-floplarla tasarlarken J₃ ve K₃ girişleri ne olmalıdır?
- J₃ = Q₃, K₃ = Q₃'
- J₃ = Q₂, K₃ = Q₂'
- J₃ = 1, K₃ = Q₀Q₁Q₂
- J₃ = K₃ = 1
* J₃ = K₃ = Q₀Q₁Q₂
> JK'da J = K = T.

? coktan
Bir kaydırmalı saklayıcı 8 bitlik bir sayıyı sağa aritmetik kaydırma ile (işaret biti korunarak) kaydırırsa 11110100 (−12) ne olur?
* 11111010 (−6)
- 01111010
- 11101000
- 01110100
- 11110010
> İşaret biti kopyalanır: −12 / 2 = −6.

? dy
Senkron bir sayıcının en yüksek çalışma frekansı, flip-flop sayısı arttıkça asenkron sayıcıya göre çok daha az düşer.
= doğru
> Senkron sayıcıda gecikme yalnızca AND kapılarının derinliğiyle artar.

? klasik
3 bitlik halka sayıcıda kullanılmayan durumları ve bunların davranışını inceleyiniz (geçerli dizi 100 → 010 → 001). Kendiliğinden düzelen bir halka sayıcı için ilk FF girişine nasıl bir ifade verilebileceğini açıklayınız.
= 8 olası durumdan 3'ü geçerli; geçersizler: 000 (sabit kalır), 111 (sabit kalır), 110 → 011 → 101 → 110 (ayrık döngü). Kendiliğinden düzelme: D₂ = Q₂'Q₁' (ilk FF yalnızca diğer bitler 0 iken 1 alır). Geçerli dizi korunur: 001 ⇒ D₂ = 1 ⇒ 100; 100 ⇒ 0 ⇒ 010; 010 ⇒ 0 ⇒ 001. Geçersizler birkaç saatte geçerli diziye girer: 000 → 100; 111 → 011 → 001; 110 → 011 → 001; 101 → 010. Puanlama: geçersiz durumlar 4, düzeltme ifadesi 3, doğrulama 3. {{neden:  ¦ Durum bitlerini kendiliğinden düzelme ifadesinde yerine koy ¦ Mevcut bitler sağa kaydırılır ve yeni bit başa yerleşir ¦ Yeni durum için D₂ girişini tekrar değerlendir ¦ Bitler sağa kaydırılarak sonraki duruma geçilir ¦ Güncel durum için D₂ değerini belirle ¦ Geçerli çevrim tamamlanır ve aynı kuralla geçersiz durumların dönüşü izlenir}}
> Benzer düzeltmeler Johnson sayıcılar için de yapılır.

? klasik
Bir 4 bitlik Johnson sayıcının 8 durumunu ve her durumu sezen 2 girişli AND ifadelerini yazınız (Q₃Q₂Q₁Q₀, yeni bit Q₃'e girer).
= Dizi: 0000 (Q₃'Q₀'), 1000 (Q₃Q₂'), 1100 (Q₂Q₁'), 1110 (Q₁Q₀'), 1111 (Q₃Q₀), 0111 (Q₃'Q₂), 0011 (Q₂'Q₁), 0001 (Q₁'Q₀). Her ifade dizide yalnızca bir durumda 1 olur. Puanlama: dizi 2, her ifade 1.
> 2n durum için 2n adet 2 girişli AND yeterlidir; ikili sayıcıda 4 girişli AND'ler gerekirdi.

? klasik
Bir senkron sayıcı 0 → 1 → 3 → 7 → 6 → 4 → 0 dizisini (A en anlamlı, ABC) izleyecektir. D flip-flop denklemlerini bulunuz; kullanılmayan 2 ve 5 durumlarının nereye gittiğini kontrol ediniz.
= Geçişler: 000 → 001, 001 → 011, 011 → 111, 111 → 110, 110 → 100, 100 → 000; d: 010, 101. D_A = 1: 011, 111, 110 ⇒ D_A = B. D_B = 1: 001, 011, 111 ⇒ D_B = C. D_C = 1: 000, 001, 011 ⇒ D_C = A'. Bu bir Johnson sayıcısıdır (3 bit). 010 ⇒ (B, C, A') = 101; 101 ⇒ (0, 1, 0) = 010 ⇒ ayrık döngü (kilitlenme). Puanlama: denklemler 6, kullanılmayan durumlar 4. {{neden: Sonraki A bitinin bir olduğu geçişleri tablodan seç ¦ Önemsiz durumlarla D_A ifadesini sadeleştirip D_B durumlarını seç ¦ D_B ifadesini indirge ve sonraki C bitinin bir olduğu durumları oku ¦ Önemsiz durumları kullanarak D_C ifadesini sadeleştir ¦  ¦ Kullanılmayan durumu bulunan D denklemlerinde yerine koy ¦ Elde edilen yeni durumu tekrar D denklemlerinde değerlendir ¦ İki geçersiz durum kendi arasında döndüğünden kilitlenme oluşur}}
> Kilitlenmeyi önlemek için önceki haftadaki D_C = A'B' + A'C düzeltmesi uygulanabilir.

? klasik
İki adet 4 bitlik senkron ikili sayıcıyla (her birinin ENABLE ve elde çıkışı RCO var) 8 bitlik bir senkron sayıcı kurunuz. Bağlantıyı ve sayıcının 0000 1111'den sonraki durumunu açıklayınız.
= Her iki sayıcıya aynı saat bağlanır. Alt sayıcı: ENABLE = 1. RCO = ENABLE · Q₃Q₂Q₁Q₀; alt sayıcı 1111'deyken 1 olur ve üst sayıcının ENABLE'ına bağlanır. 0000 1111: alt RCO = 1 ⇒ bir sonraki kenarda alt 0000'a döner, üst 0001 olur ⇒ 0001 0000 (15 → 16). Puanlama: bağlantı 5, örnek 5. {{neden: Alt sayıcı en yüksek değerine ulaşınca elde çıkışı aktif olur ¦ Ortak saat kenarında alt sayıcı sıfırlanır ve üst sayıcı artar ¦ İki sayıcının birleşik çıkışı sonraki ikili değeri verir}}
> Bu kademelendirme senkron olduğundan tüm bitler aynı kenarda değişir.

? klasik
8 bitlik bir PISO (paralel giriş, seri çıkış) saklayıcısıyla 115 baud'luk (saniyede 115 bit) seri hatta veri gönderiliyor. 1 kilobaytlık (1024 bayt) verinin gönderilmesi ne kadar sürer? 9600 bit/s için hesaplayınız.
= Bit sayısı: 1024 · 8 = 8192 bit (başlangıç/durdurma bitleri ihmal). 115 bit/s ⇒ 8192 / 115 ≈ 71,2 s. 9600 bit/s ⇒ 8192 / 9600 ≈ 0,853 s. Her bayt için PISO'ya paralel yükleme yapılır, ardından 8 saat çevriminde kaydırılır. Puanlama: bit sayısı 3, ilk süre 3, ikinci süre 3, açıklama 1. {{neden: Bayt sayısını sekizle çarparak toplam bit sayısını bul ¦  ¦ Toplam bit sayısını iletim hızına bölerek süreyi belirle}}
> UART'ta her bayta 1 başlangıç ve 1 durdurma biti eklenir (10 bit/bayt).

? klasik
Bir senkron mod-5 sayıcıyı (0 → 4) D flip-floplarla tasarlayınız (A en anlamlı, 5–7 kullanılmıyor).
= Geçişler: 000 → 001, 001 → 010, 010 → 011, 011 → 100, 100 → 000; d: 101, 110, 111. D_A = 1 yalnızca 011 ⇒ D_A = BC. D_B = 1: 001, 010 ⇒ D_B = B'C + BC' = B ⊕ C. D_C = 1: 000, 010 ⇒ D_C = A'C'. Kontrol (kullanılmayan): 101 ⇒ D_A = 0, D_B = 1, D_C = 0 ⇒ 010; 110 ⇒ 0, 1, 0 ⇒ 010; 111 ⇒ 1, 0, 0 ⇒ 100. Hepsi normal diziye girer. Puanlama: D_A 3, D_B 3, D_C 2, kontrol 2. {{neden: Sayma geçişlerini yazıp sonraki A bitinin bir olduğu durumu seç ¦ Önemsiz durumları kullanarak D_A ifadesini sadeleştir ¦ Sonraki B bitinin bir olduğu durumları tablodan oku ¦ D_B ifadesini XOR biçiminde yazıp D_C durumlarını seç ¦ İki mintermi birleştirip B değişkenini eleyerek D_C ifadesini sadeleştir ¦  ¦ Kullanılmayan durumu D denklemlerinde yerine koy ¦ Elde edilen D değerleri sonraki durumu verir ¦ İkinci kullanılmayan durumu D denklemlerinde değerlendir ¦ Sonraki durumu yazıp son geçersiz duruma geç ¦ Son geçersiz durumu D denklemlerinde yerine koy ¦ Tüm geçersiz durumlar geçerli çevrime döndüğünden kilitlenme olmaz}}
> d'lerin kullanımı sayesinde D_A tek bir AND kapısıdır.

## kolay

? klasik
Kaydırmalı saklayıcıların SISO, SIPO, PISO ve PIPO türlerini açıklayınız; her biri için bir kullanım örneği veriniz.
= SISO: seri giriş, seri çıkış; veriyi n saat geciktirir (gecikme hattı). SIPO: seri giriş, paralel çıkış; seri hattan gelen bitleri bayta dönüştürür (UART alıcısı). PISO: paralel giriş, seri çıkış; baytı seri hatta gönderir (UART vericisi). PIPO: paralel giriş, paralel çıkış; veriyi saklar (işlemci saklayıcısı). Puanlama: her tür 2,5.
> Evrensel kaydırmalı saklayıcı bu işlevlerin hepsini seçme girişleriyle yapar.

## orta

? klasik
Bir 4 bitlik asenkron yukarı sayıcının (Q₀ en anlamsız) ilk 6 saat darbesi sonundaki sayılarını ve Q₂ çıkışının dalga biçimini yazınız (başlangıç 0000).
= Sayımlar: 0001, 0010, 0011, 0100, 0101, 0110 (1–6). Q₂ dalga biçimi (her darbe sonrası): 0, 0, 0, 1, 1, 1; Q₂ ilk kez 4. darbede 1 olur ve 8. darbeye kadar 1 kalır (periyot 8 darbe, f/8). Puanlama: sayımlar 6, dalga biçimi 4.
> Qᵢ, 2ⁱ darbe boyunca 0, sonraki 2ⁱ darbe boyunca 1'dir.
