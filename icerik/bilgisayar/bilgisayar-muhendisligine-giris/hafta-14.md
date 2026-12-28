# 14. Hafta: Mühendislik Etiği ve Meslek Hayatı (+ Final Tekrarı)

## kolay

? coktan
Mühendislik etik kodlarında genellikle en öncelikli ilke hangisidir?
* Kamu yararı ve güvenliği
- İşverenin kârı
- Proje teslim tarihi
- Kişisel kariyer
- Maliyetin düşürülmesi
> Diğer yükümlülükler kamu güvenliğinin önüne geçemez.

? coktan
Türetilmiş yazılım dağıtıldığında kaynak kodunun da aynı lisansla açılmasını zorunlu kılan lisans hangisidir?
- MIT
* GPL
- BSD
- Apache 2.0
- Tescilli EULA
> Copyleft lisanstır.

? coktan
Aşağıdakilerden hangisi KVKK'ya göre özel nitelikli kişisel veridir?
- E-posta adresi
- Telefon numarası
* Sağlık bilgisi
- Öğrenci numarası
- Doğum yeri
> Sağlık, biyometrik, din gibi veriler özel niteliklidir.

? coktan
Kısa yinelemeler (sprint) ve sürekli geri bildirime dayanan yazılım geliştirme yaklaşımı hangisidir?
- Şelale
- V modeli
- Kod-ve-düzelt
* Çevik (Scrum)
- Kritik yol
> Gereksinim değişikliklerine uyum sağlar.

? coktan
(2F)₁₆ sayısının onlu karşılığı nedir?
- 32
- 45
- 52
- 31
* 47
> 2 · 16 + 15.

? dy
İnternette lisans bilgisi olmadan yayımlanmış bir kod parçası herkes tarafından serbestçe kullanılabilir.
= yanlış
> Lisans yoksa telif hakları sahibinde kalır; kullanım izni verilmiş sayılmaz.

? klasik
Bilgisayar mühendisliği etik kodlarında yer alan beş temel ilkeyi açıklayınız. Her ilke için yazılım geliştirme sürecinden bir örnek veriniz.
= (1) Kamu yararı ve güvenliği: bilinen bir güvenlik açığını gizleyerek ürün yayımlamamak. (2) Dürüstlük: test sonuçlarını olduğundan iyi göstermemek, hataları raporlamak. (3) Gizlilik: kullanıcı verilerini amacı dışında kullanmamak, gereksiz veri toplamamak. (4) Fikri mülkiyete saygı: açık kaynak kodu lisans koşullarına uygun kullanmak ve atıf yapmak. (5) Yetkinlik: bilgisi olmayan bir alanda (ör. tıbbi cihaz güvenliği) uzman desteği almadan iş üstlenmemek ve sürekli öğrenmek. (Ayrımcılık yapmama ve çıkar çatışmasını bildirme de kabul edilir.) Puanlama: her ilke ve örneği 2.
> Etik kodlar yasal zorunluluk olmasa da mesleki itibarın ve güvenin temelidir.

? klasik
Telif hakkı, patent, ticari marka ve ticari sır kavramlarını açıklayınız. Bir yazılım şirketinin ürününde bunların her birine bir örnek veriniz.
= Telif hakkı: özgün eserin (kaynak kod, arayüz metinleri, belgeler) kopyalanması ve dağıtılması üzerindeki hak; eserin yaratılmasıyla doğar. Patent: yeni ve sanayiye uygulanabilir bir buluşun belirli süre korunması (ör. özgün bir sıkıştırma donanımı/yöntemi). Ticari marka: ürünü ayırt eden ad, logo ve simgeler (uygulamanın adı ve logosu). Ticari sır: rekabet avantajı sağlayan, gizli tutulan bilgi (öneri algoritmasının ayrıntıları, müşteri listesi). Puanlama: her kavram ve örneği 2,5.
> Yazılım genellikle telif hakkıyla korunur; algoritmanın kendisi değil, onu ifade eden kod korunur.

? klasik
MIT, Apache 2.0, GPL ve LGPL lisanslarını kapalı kaynaklı ticari bir ürüne dahil edilebilme açısından karşılaştırınız. Bir şirketin kapalı kaynaklı uygulamasına GPL lisanslı bir kütüphaneyi kopyalayıp ürünü satması durumunu değerlendiriniz.
= MIT: telif bildirimi korunarak kapalı ürüne eklenebilir. Apache 2.0: MIT'e benzer; ayrıca patent hakkı verir ve değiştirilen dosyaların belirtilmesini ister; kapalı ürüne eklenebilir. GPL: türetilmiş eser dağıtılırsa tüm kaynak kod GPL ile açılmalıdır; kapalı ürüne eklenmesi lisansı ihlal eder. LGPL: kütüphane değiştirilmeden dinamik bağlanırsa uygulama kapalı kalabilir; kütüphanenin kendisindeki değişiklikler açılmalıdır. Değerlendirme: GPL kütüphaneyi kapalı ürüne kopyalayıp satmak lisans ihlalidir; şirket ya ürününün kaynak kodunu GPL ile açmalı, ya kütüphanenin sahibinden ticari lisans almalı ya da izin verici lisanslı bir alternatif kullanmalıdır. Puanlama: dört lisans 1,5'er, vaka 4.
> GPL yalnızca dağıtımda yükümlülük getirir; şirket içinde kullanılan yazılım için kaynak açma zorunluluğu doğmaz.

? klasik
KVKK'ya göre kişisel veri, özel nitelikli kişisel veri, veri sorumlusu ve açık rıza kavramlarını açıklayınız. Bir e-öğrenme sitesinin kayıt formunda istenen ad-soyad, e-posta, TC kimlik numarası, kan grubu ve din bilgilerini bu kavramlar ve ölçülülük ilkesi açısından değerlendiriniz.
= Kişisel veri: kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi. Özel nitelikli kişisel veri: sağlık, biyometrik, din, ırk, siyasi görüş gibi ayrımcılığa yol açabilecek veriler; daha sıkı koşullara tabidir. Veri sorumlusu: verilerin işleme amaç ve yöntemini belirleyen kişi/kurum (burada site işletmecisi). Açık rıza: belirli bir konuya ilişkin, bilgilendirilmeye dayanan ve özgür iradeyle verilen onay. Değerlendirme: ad-soyad ve e-posta hesap için gereklidir. TC kimlik no ancak yasal bir gereklilik (ör. fatura) veya meşru bir amaç varsa ve bu amaç açıkça bildirilirse istenebilir. Kan grubu (sağlık) ve din özel niteliklidir ve e-öğrenme amacıyla bağlantısızdır; ölçülülük (veri en aza indirme) ilkesine aykırıdır, istenmemelidir. Puanlama: dört kavram 1,5'er, değerlendirme 4.
> "Belki ileride lazım olur" diye veri toplamak KVKK'nın amaçla sınırlılık ilkesine aykırıdır.

? klasik
Şelale ve çevik (Scrum) yazılım geliştirme yaklaşımlarını aşamalar, değişikliğe uyum ve müşteri katılımı açısından karşılaştırınız. Gereksinimleri kesin olarak belli olan bir uçak kontrol yazılımı ile gereksinimleri sık değişen bir mobil uygulama için hangisini önerirsiniz?
= Şelale: gereksinim, tasarım, kodlama, test ve bakım aşamaları sırayla bir kez yapılır; her aşama bitmeden sonrakine geçilmez; sonradan değişiklik pahalıdır; müşteri genellikle başta ve sonda katılır; belgeleme güçlüdür. Çevik: 1–4 haftalık sprintlerde çalışan küçük parçalar üretilir; değişiklik her sprintte kabul edilebilir; müşteri (ürün sahibi) sürekli geri bildirim verir; günlük toplantı, sprint değerlendirmesi yapılır. Uçak kontrol yazılımı: gereksinimler sabit, güvenlik ve belgeleme kritik ⇒ şelale (veya V modeli). Mobil uygulama: pazar ve kullanıcı geri bildirimiyle hızlı değişim ⇒ çevik. Puanlama: karşılaştırma 6, iki öneri 2'şer.
> Pratikte birçok kurum iki yaklaşımın karmasını kullanır.

? klasik
Bir proje şu görevlerden oluşmaktadır (süre gün olarak, parantezde önceki görevler): A 3 (–), B 2 (A), C 4 (A), D 2 (B, C), E 1 (D), F 5 (A). Her görevin en erken başlangıç ve bitiş zamanlarını bulunuz; projenin en kısa süresini, kritik yolu ve kritik olmayan görevlerin bolluklarını belirleyiniz.
= En erken: A 0–3; B 3–5; C 3–7; F 3–8; D, B ve C'nin bitmesini bekler ⇒ 7–9; E 9–10. Proje süresi 10 gün. Kritik yol: A–C–D–E (3 + 4 + 2 + 1 = 10). Bolluklar: B'nin bitişi 5, D'nin başlangıcı 7 ⇒ bolluk 2 gün; F 8'de biter, proje 10'da biter ⇒ bolluk 2 gün. Kritik görevlerin bolluğu 0'dır. Puanlama: zamanlar 4, süre 2, kritik yol 2, bolluklar 2. {{neden: Öncül görevlerin bitiş zamanına süreleri ekleyerek en erken zamanları ilerlet ¦ D için en geç biten öncülü seç, E ile toplam süreyi belirle ¦ Toplam proje süresini belirleyen en uzun bağımlılık zincirini seç ¦ B görevinin en erken bitişiyle bağımlı D görevinin başlangıcını karşılaştır ¦ İki zamanın farkını al, ardından F bitişini proje bitişiyle karşılaştır ¦ Proje bitişi ile F bitişi arasındaki farkı al}}
> Kritik yoldaki bir görevin 1 gün gecikmesi tüm projeyi 1 gün geciktirir.

## orta

? coktan
8 kişilik bir yazılım takımında kaç ikili iletişim kanalı vardır?
* 28
- 8
- 16
- 56
- 64
> 8 · 7 / 2.

? coktan
Kendi geliştirdiğiniz kodu herkesin kapalı ürünlerde de kullanabilmesini, yalnızca telif bildiriminizin korunmasını istiyorsanız hangi lisans uygundur?
- GPL
* MIT
- AGPL
- CC BY-NC
- Tescilli
> İzin verici lisans.

? coktan
Bir mobil uygulamanın el feneri özelliği için kullanıcının rehberine ve konumuna erişim izni istemesi KVKK'nın hangi ilkesine aykırıdır?
- Doğruluk
- Güncellik
* Amaçla bağlantılı, sınırlı ve ölçülü olma
- Kayıt tutma
- Şeffaflık
> Toplanan veri amaçla orantılı olmalıdır.

? coktan
8 bitlik 2'ye tümleyen gösterimde −20 nedir?
- 10010100
- 11101011
- 00010100
* 11101100
- 11110100
> 00010100 → ters 11101011 → +1.

? coktan
192.168.4.150/27 adresinin ağ adresi nedir?
- 192.168.4.0
- 192.168.4.96
- 192.168.4.144
- 192.168.4.150
* 192.168.4.128
> Blok 32: 128–159.

? dy
Creative Commons BY-NC lisanslı bir görsel, atıf yapılmak koşuluyla ticari bir reklamda kullanılabilir.
= yanlış
> NC (NonCommercial) ticari kullanımı yasaklar.

? klasik
Bir yazılım mühendisi, çalıştığı şirketin geliştirdiği akıllı kilit ürününde, uzaktan kilidin açılmasına yol açabilecek bir güvenlik açığı bulmuştur. Yönetici ürünün planlanan tarihte satışa çıkmasını, açığın "bir sonraki güncellemede" düzeltilmesini istemektedir. Etik ikilem çözüm adımlarını uygulayarak mühendisin ne yapması gerektiğini değerlendiriniz.
= Olgular: açık, kullanıcıların evlerine izinsiz girilmesine yol açabilir (fiziksel güvenlik riski). Paydaşlar: kullanıcılar, şirket, mühendis, toplum. Seçenekler: (a) sessiz kalıp teslim etmek, (b) riski yazılı olarak ayrıntılı raporlayıp düzeltme veya gecikme talep etmek, (c) yöneticiyi aşıp üst yönetime/kalite birimine iletmek, (d) şirket dışına (kamuya) açıklamak. Değerlendirme: kamu güvenliği önceliklidir; (a) etik değildir. Önce (b): riskin ciddiyeti, olası etkisi ve düzeltme süresi belgelenerek yönetime sunulur; geçici önlem (ilgili özelliği kapatmak) önerilir. Sonuç alınamazsa (c) iç kanallar kullanılır; (d) son çaredir ve yasal süreçler dikkate alınmalıdır. Karar: açığın bilinçli olarak gizlenmesine ortak olunmamalı, belgelenmiş ve kademeli bir yol izlenmelidir. Puanlama: olgular ve paydaşlar 3, seçenekler 3, değerlendirme ve karar 4.
> Etik kararlar belgelenmeli; "bana söylendi" savunması mesleki sorumluluğu ortadan kaldırmaz.

? klasik
Bir öğrenci, dönem projesinde GitHub'da bulduğu MIT lisanslı bir kütüphaneyi ve lisansı belirtilmemiş başka bir depodan 200 satırlık kodu kullanmıştır. Proje raporunda hiçbir kaynağa atıf yapmamıştır. Bu durumu lisans hukuku ve akademik etik açısından değerlendiriniz; doğru davranışı açıklayınız.
= MIT kütüphanesi: kullanımı serbesttir ama telif ve lisans bildiriminin korunması gerekir; bildirim kaldırıldıysa lisans koşulu ihlal edilmiştir. Lisanssız kod: lisans olmaması kullanım izni olmadığı anlamına gelir; tüm haklar sahibindedir, izinsiz kullanım telif ihlalidir. Akademik etik: başkasının kodunu atıf yapmadan kendi emeği gibi sunmak intihaldir. Doğru davranış: MIT bildirimini korumak ve raporda kütüphaneyi kaynak göstermek; lisanssız kod için sahibinden izin istemek veya kodu kendisi yazmak; dersin kurallarının dış kod kullanımına izin verip vermediğini öğretim üyesine sormak; kendi yazdığı ve hazır aldığı kısımları raporda açıkça ayırmak. Puanlama: MIT 2, lisanssız kod 3, akademik etik 2, doğru davranış 3.
> Kaynak göstermek hem hukuki hem akademik dürüstlüğün gereğidir.

? klasik
Bir belediye, şehir merkezindeki kameralarla yüz tanıma yaparak kayıp kişileri bulmayı planlamaktadır. Bu projeyi KVKK ilkeleri (amaç sınırlılığı, ölçülülük, saklama süresi, aydınlatma) ve etik açıdan (gözetim, yanlış eşleşme) değerlendiriniz. Tasarımda gizlilik yaklaşımıyla üç öneri getiriniz.
= Yüz görüntüsünden üretilen biyometrik veri özel nitelikli kişisel veridir; işlenmesi sıkı koşullara bağlıdır. Amaç sınırlılığı: veriler yalnızca kayıp kişi aramasında kullanılmalı, başka amaçlara (genel takip, ceza) kaydırılmamalıdır. Ölçülülük: tüm vatandaşların sürekli taranması amaca göre aşırı olabilir; daha az müdahaleci yöntemler değerlendirilmelidir. Saklama: eşleşmeyen görüntüler hemen silinmelidir. Aydınlatma: kamera ve işleme hakkında açık bilgilendirme yapılmalıdır. Etik: kitlesel gözetim, ifade ve toplanma özgürlüğü üzerinde caydırıcı etki; yanlış eşleşmelerin masum kişileri zan altında bırakması ve bazı gruplarda daha yüksek hata oranı (önyargı). Öneriler: (1) yalnızca kayıp kişi şablonlarıyla eşleştirme ve diğer yüzleri saklamadan anında silme; (2) her eşleşmenin insan tarafından doğrulanması, erişim kayıtları ve bağımsız denetim; (3) şifreleme, erişimi yetkili personelle sınırlama ve kullanım süresi/kapsamının yasal dayanakla belirlenmesi. Puanlama: KVKK değerlendirmesi 4, etik 3, öneriler 3.
> Teknik olarak mümkün olan her şey etik veya hukuken uygun değildir.

? klasik
Final tekrarı (sayı sistemleri ve veri temsili): (a) (2F)₁₆ sayısını ikili ve onlu sisteme çeviriniz. (b) −20'yi 8 bitlik 2'ye tümleyen gösterimde yazınız ve onaltılı karşılığını veriniz. (c) 2,5 sayısının IEEE 754 tek duyarlıklı gösterimini onaltılı olarak bulunuz. (d) 1280 × 720 çözünürlüklü 24 bitlik sıkıştırılmamış bir görüntünün boyutunu bayt cinsinden bulunuz.
= (a) 2F = 0010 1111 = (101111)₂ = 32 + 15 = 47. (b) 20 = 00010100 ⇒ ters 11101011 ⇒ +1 ⇒ 11101100 = 0xEC. (c) 2,5 = 10,1₂ = 1,01 × 2¹ ⇒ s = 0, üs = 128 = 10000000, kesir 01000… ⇒ 0 10000000 0100… = 0x40200000. (d) 1280 · 720 · 3 = 2.764.800 B ≈ 2,76 MB. Puanlama: her şık 2,5. {{neden: Her onaltılı basamağı dört bite çevir, ardından basamak değerlerini topla ¦ Pozitif sayıyı sekiz bitlik ikili tabanda yaz ¦ Tüm bitlerin tümleyenini al ¦ İkiye tümleyen için bire tümleyene bir ekle ¦ Toplamı dörder bitlik gruplarla onaltılı tabana çevir ¦ Sayıyı ikili tabana çevirip bilimsel gösterimde normalize et ¦ İşaret bitini, yanlılık eklenmiş üssü ve kesir kısmını belirle ¦ Üç alanı birleştirip dörder bitlik gruplarla onaltılı yaz ¦ Piksel sayısını piksel başına bayt sayısıyla çarp}}
> Bu dört işlem, final sınavlarının en sık karşılaşılan hesap türleridir.

? klasik
Final tekrarı (işletim sistemleri ve ağlar): (a) t = 0'da gelen P1 = 6, P2 = 8, P3 = 7, P4 = 3 ms süreçleri için SJF ortalama bekleme süresini bulunuz. (b) 192.168.4.150/27 adresinin ağ adresini, yayın adresini ve host sayısını bulunuz. (c) 2 MB'lık bir dosyanın 16 Mbit/s bağlantıda iletim süresini bulunuz.
= (a) Sıra P4 (0–3), P1 (3–9), P3 (9–16), P2 (16–24). Beklemeler: P4 0, P1 3, P3 9, P2 16 ⇒ ortalama 28/4 = 7 ms. (b) /27 ⇒ blok 32 ⇒ 128–159 bloğu: ağ 192.168.4.128, yayın 192.168.4.159, host 2⁵ − 2 = 30. (c) 2 · 10⁶ · 8 / 16 · 10⁶ = 1 s. Puanlama: (a) 4, (b) 4, (c) 2. {{neden: SJF kuralıyla en kısa süreçleri sıralayıp başlangıç zamanlarını bekleme al ¦ Bekleme sürelerinin toplamını süreç sayısına böl ¦  ¦ Kalan host bitlerinden alt ağ boyutunu belirle ¦ Adresin düştüğü bloğun sınırlarını al, ağ ve yayın adreslerini çıkar ¦ Dosya boyutunu bite çevirip bant genişliğine böl}}
> SJF tüm süreçler aynı anda geldiğinde ortalama beklemede en iyi sonucu verir.

## zor

? coktan
A(3), B(2; A), C(4; A), D(2; B, C), E(1; D), F(5; A) görevlerinden oluşan projenin süresi kaç gündür?
* 10
- 8
- 9
- 12
- 17
> Kritik yol A–C–D–E.

? coktan
A(3), B(2; A), C(4; A), D(2; B, C), E(1; D), F(5; A) görevlerinden oluşan projede B görevi 3 gün gecikirse proje süresi kaç gün olur?
- 10
* 11
- 12
- 13
- 9
> B'nin bolluğu 2; 1 gün fazla gecikme projeyi 11 güne çıkarır (A–B–D–E = 3 + 5 + 2 + 1).

? coktan
TP = 30, FP = 10, FN = 20, TN = 140 için kesinlik ve duyarlılık sırasıyla nedir?
- 0,60 ve 0,75
- 0,85 ve 0,60
* 0,75 ve 0,60
- 0,75 ve 0,85
- 0,60 ve 0,60
> 30/40 ve 30/50.

? coktan
Bir şirket AGPL lisanslı bir yazılımı değiştirip kullanıcılara yalnızca web hizmeti olarak (dağıtmadan) sunmaktadır. Hangisi doğrudur?
- Hiçbir yükümlülük yoktur
- Yalnızca logo değiştirilmelidir
- Lisans otomatik olarak MIT'e dönüşür
* Ağ üzerinden kullanıcılara sunulduğu için değiştirilmiş kaynak kodu kullanıcılara açılmalıdır
- Kod yalnızca şirket içinde açılmalıdır
> AGPL, GPL'deki "ağ üzerinden hizmet" boşluğunu kapatır.

? coktan
İki faktörlü doğrulamada aşağıdaki eşleşmelerden hangisi gerçekten iki farklı faktör türü içerir?
- Parola + güvenlik sorusu
- PIN + parola
- İki farklı parola
- Kullanıcı adı + parola
* Parola + telefondaki doğrulama uygulaması kodu
> Bildiğin + sahip olduğun.

? dy
KVKK'ya göre bir kişinin IP adresi, kimliği belirlenebilir kılıyorsa kişisel veri sayılabilir.
= doğru
> Belirlenebilirlik yeterlidir.

? klasik
Bir projede görevler (süre gün, öncüller): A 2 (–), B 4 (A), C 3 (A), D 5 (B), E 2 (C), F 3 (D, E), G 1 (F). En erken başlangıç–bitiş zamanlarını, proje süresini, kritik yolu ve her görevin bolluğunu bulunuz. C görevi 4 gün gecikirse ne olur?
= En erken: A 0–2; B 2–6; C 2–5; D 6–11; E 5–7; F, D ve E'yi bekler ⇒ 11–14; G 14–15. Proje 15 gün; kritik yol A–B–D–F–G (2 + 4 + 5 + 3 + 1 = 15). En geç zamanlar: F en geç 11'de başlamalı ⇒ E en geç 11'de bitmeli ⇒ E bolluğu 11 − 7 = 4; C en geç 11 − 2 = 9'da bitmeli ⇒ C bolluğu 9 − 5 = 4. Kritik görevlerin bolluğu 0. C 4 gün gecikirse C 2–9, E 9–11 ⇒ F yine 11'de başlar, proje 15 günde biter (bolluk tamamen tükenir, C–E yolu da kritik olur). Puanlama: zamanlar 4, süre ve kritik yol 2, bolluklar 2, gecikme 2. {{neden: Öncül bitişlerine görev sürelerini ekleyerek en erken zamanları ilerlet ¦ F için en geç öncülü al, en uzun zincirle kritik yolu belirle ¦ F kritik olduğundan en geç başlangıcı en erken başlangıcına eşittir ¦ E görevi F öncülü olduğundan F başlangıcından önce bitmelidir ¦ E görevinin en geç ve en erken bitiş zamanlarının farkını al ¦ E en geç bitişinden E süresini çıkararak C bitişini belirle ¦ C görevinin en geç ve en erken bitiş zamanlarının farkını al}}
> Bolluğu tükenen yol da kritik hâle gelir; proje yönetiminde bu yollar ayrıca izlenir.

? klasik
Bir girişim, öğrencilerin ders çalışma alışkanlıklarını analiz eden bir uygulama geliştirmektedir. Uygulama konum, çalışma süreleri, sınav notları ve isteğe bağlı olarak sağlık verisi (uyku düzeni) toplamaktadır. KVKK açısından (a) hangi verilerin özel nitelikli olduğunu, (b) aydınlatma metninde bulunması gerekenleri, (c) açık rızanın geçerlilik koşullarını, (d) uygulanması gereken teknik önlemleri açıklayınız.
= (a) Uyku düzeni sağlık verisidir ⇒ özel nitelikli. Konum ve notlar kişisel veridir (özel nitelikli değil ama dikkatle korunmalı). (b) Veri sorumlusunun kimliği, verilerin hangi amaçla işleneceği, kimlere ve hangi amaçla aktarılabileceği (ör. bulut sağlayıcı, yurt dışı), toplama yöntemi ve hukuki sebebi, ilgili kişinin hakları (bilgi talep etme, düzeltme, silme). (c) Belirli bir konuya ilişkin olmalı (genel "her şeye onay" geçersiz), bilgilendirmeye dayanmalı, özgür iradeyle verilmeli (hizmeti kullanmanın şartı yapılmamalı, isteğe bağlı veriler ayrı onaylanmalı) ve geri alınabilmelidir. (d) Veri en aza indirme (konum yerine yalnızca şehir), aktarımda ve saklamada şifreleme, erişim yetkilendirme ve kayıt tutma, takma ad kullanma/anonimleştirme, saklama süresi sonunda silme, sızıntı durumunda bildirim prosedürü. Puanlama: her şık 2,5.
> Sağlık verisi gibi özel nitelikli veriler için kanunda sayılan sınırlı işleme şartları ve ek güvenlik önlemleri aranır.

? klasik
Final tekrarı (mantık ve algoritmalar): (a) F = A'B + AB + AB' ifadesini sadeleştiriniz. (b) 2ⁿ farklı değeri olan sıralı bir dizide ikili aramanın en kötü karşılaştırma sayısını n cinsinden yazınız; 4096 eleman için hesaplayınız. (c) Aşağıdaki sözde kodun çıktısını bulunuz: `x ← 1; i ← 1; iken i ≤ 4: x ← x · i; i ← i + 1; YAZ x`. (d) Bu sözde kodun genel n için karmaşıklığını belirtiniz.
= (a) A'B + AB = B(A' + A) = B; B + AB' = B + A (B + B'A = B + A) ⇒ F = A + B. (b) ⌊log₂ 2ⁿ⌋ + 1 = n + 1; 4096 = 2¹² ⇒ 13 karşılaştırma. (c) x = 1 · 1 · 2 · 3 · 4 = 24 (4! hesaplanır). (d) Döngü n kez döner ⇒ O(n). Puanlama: (a) 3, (b) 3, (c) 2, (d) 2. {{neden: Ortak B parantezine al ve tümleyen yasasını uygula ¦ Dağıtma ve tümleyen yasalarıyla tümleyen terimi sadeleştir ¦  ¦ İkili aramanın en kötü durum karşılaştırma formülünü uygula ¦ Eleman sayısını ikinin kuvveti olarak yaz ¦ Bulunan üssü en kötü durum ifadesinde yerine koy ¦ Döngüde i değerlerini sırayla x ile çarp ¦  ¦ Tekrarlama sayısından doğrusal zaman karmaşıklığını yaz}}
> Faktöriyel değerleri hızla büyür; 13! 32 bitlik tam sayıya sığmaz.

? klasik
Final tekrarı (veritabanı, güvenlik, yapay zekâ): (a) Ogrenci(no, ad, bolum, gno) tablosunda her bölümün ortalama gno'sunu, yalnızca ortalaması 3'ün üzerinde olan bölümler için listeleyen SQL sorgusunu yazınız. (b) 10 karakterli, küçük harf ve rakamlardan (36 sembol) oluşan bir parolanın uzayını ve saniyede 10¹⁰ denemede en kötü kırılma süresini bulunuz. (c) TP = 30, FP = 10, FN = 20, TN = 140 için doğruluk, kesinlik, duyarlılık ve F1'i bulunuz.
= (a) `SELECT bolum, AVG(gno) FROM Ogrenci GROUP BY bolum HAVING AVG(gno) > 3;` (b) 36¹⁰ ≈ 3,66 · 10¹⁵ ⇒ 3,66 · 10⁵ s ≈ 4,2 gün. (c) Doğruluk = 170/200 = 0,85; kesinlik = 30/40 = 0,75; duyarlılık = 30/50 = 0,60; F1 = 2 · 30 / (60 + 10 + 20) = 60/90 ≈ 0,667. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Sembol sayısının parola uzunluğu kadar kuvvetini al ¦ Toplam parola uzayını saniyedeki deneme hızına böl ¦ TP ve TN toplamını tüm örnek sayısına böl ¦ TP değerini pozitif tahmin toplamına böl ¦ TP değerini gerçek pozitif toplamına böl ¦ Karışıklık matrisi değerleriyle F1 tanımını doğrudan uygula}}
> F1 = 2TP / (2TP + FP + FN) biçimi hesabı hızlandırır.

? klasik
Bir yazılım ekibi 4 kişiden 12 kişiye çıkarılmıştır. İletişim kanalı sayısındaki değişimi hesaplayınız. "Geç kalmış bir yazılım projesine insan eklemek onu daha da geciktirir" (Brooks yasası) ifadesini bu hesapla ve yeni katılanların öğrenme süresiyle açıklayınız. Çevik ekiplerin neden genellikle küçük tutulduğunu belirtiniz.
= 4 kişi: 4 · 3 / 2 = 6 kanal. 12 kişi: 12 · 11 / 2 = 66 kanal ⇒ 11 katına çıkar (kişi sayısı 3 kat artarken). Yeni katılanlar projeyi öğrenene kadar verimli değildir ve mevcut ekibin zamanını (eğitim, soru-cevap) tüketir; iletişim ve koordinasyon yükü karesel arttığı için kısa vadede toplam verim düşer; ayrıca iş her zaman paralel parçalara bölünemez. Çevik ekipler (genellikle 3–9 kişi) iletişimi doğrudan ve hızlı tutmak, koordinasyon yükünü azaltmak için küçük tutulur; büyük projeler birden çok küçük ekibe bölünür. Puanlama: hesap 3, Brooks açıklaması 4, çevik ekip 3. {{neden: Kişi çiftlerini sayan kombinasyon formülünü uygula ¦ Aynı iletişim kanalı formülünü yeni ekip boyutuyla uygula ¦ Yeni kanal sayısını önceki kanal sayısına oranla}}
> İnsan eklemek ancak iş bölünebilir ve yeni gelenler hızlı uyum sağlayabiliyorsa işe yarar.

? klasik
Bir bilgisayar mühendisi, işvereni için bir kredi skorlama modeli geliştirmektedir. Model yüksek doğruluk göstermekte, ancak belirli bir semtte oturanlara sistematik olarak düşük puan vermektedir; posta kodu modelde önemli bir değişkendir. Bu durumu mühendislik etiği (ayrımcılık yapmama, kamu yararı, dürüstlük), KVKK (amaçla bağlantılılık) ve yapay zekâ açısından (dolaylı önyargı, açıklanabilirlik) değerlendiriniz. Mühendisin atması gereken adımları sıralayınız.
= Etik: posta kodu çoğu zaman gelir düzeyi ve etnik/sosyal grupla ilişkilidir; model bireyin kendi ödeme geçmişine değil yaşadığı yere göre karar vererek dolaylı ayrımcılık yapabilir; bu ayrımcılık yapmama ve kamu yararı ilkelerine aykırıdır; yüksek doğruluk bunu haklı çıkarmaz. Dürüstlük gereği sorun gizlenmemeli, raporlanmalıdır. KVKK: işlenen verinin kredi değerlendirmesi amacıyla bağlantılı ve ölçülü olması gerekir; ayrımcı sonuç doğuran dolaylı veriler sorgulanmalıdır. YZ: posta kodu korunan özellikler için vekil (proxy) değişken olabilir; dolaylı önyargıdır. Açıklanabilirlik: başvurusu reddedilen kişiye kararın gerekçesi açıklanabilmeli; "oturduğunuz semt" gerekçesi kabul edilebilir değildir. Adımlar: (1) farklı gruplar için kabul ve hata oranlarını ölçüp belgelemek; (2) posta kodunu ve vekil değişkenleri çıkarıp modeli yeniden değerlendirmek, adillik ölçütleri eklemek; (3) sonuçları yöneticilere ve gerekirse hukuk/uyum birimine raporlamak; (4) insan denetimi ve itiraz mekanizması önermek; (5) düzenli bağımsız denetim yapılmasını sağlamak. Puanlama: etik 3, KVKK 2, YZ 2, adımlar 3.
> Mühendisler yalnızca "çalışan" değil "adil ve hesap verebilir" sistemler kurmakla yükümlüdür.

## kolay

? klasik
Takım çalışmasında sürüm kontrol sisteminin (Git) sağladığı dört faydayı açıklayınız. İki geliştiricinin aynı dosyanın aynı satırını farklı dallarda değiştirmesi durumunda ne olur ve nasıl çözülür?
= Faydalar: (1) değişiklik geçmişi: her değişikliğin kim tarafından, ne zaman ve neden yapıldığı kayıtlıdır; hatalı sürüme geri dönülebilir. (2) Dallanma: herkes kendi özelliği üzerinde ana kodu bozmadan çalışabilir. (3) Birleştirme ve kod incelemesi: değişiklikler incelenip (pull request) ana dala kontrollü eklenir. (4) Yedekleme ve dağıtık çalışma: kodun kopyası birden çok yerde bulunur. Aynı satır farklı biçimde değiştirilirse birleştirme sırasında çakışma (merge conflict) oluşur; Git otomatik karar veremez, dosyada iki sürümü işaretler. Geliştiriciler değişiklikleri inceleyip doğru içeriği elle seçer veya birleştirir, testleri çalıştırır ve sonucu kaydeder (commit). Puanlama: dört fayda 1,5'er, çakışma açıklaması 4.
> Küçük ve sık birleştirmeler çakışma riskini azaltır.

## orta

? klasik
Final tekrarı (donanım): (a) 4 · 10⁹ komutluk bir program CPI = 2 ve 2 GHz saat frekansıyla çalışmaktadır; CPU zamanını bulunuz. (b) Programın %60'ı 3 kat hızlandırılırsa toplam hızlanmayı Amdahl yasasıyla bulunuz; bu kısım sonsuz hızlandırılsaydı en fazla hızlanma ne olurdu? (c) Önbellek isabet süresi 2 ns, ıska oranı %4, ıska cezası 80 ns ise ortalama bellek erişim süresini bulunuz.
= (a) CPU zamanı = 4 · 10⁹ · 2 / 2 · 10⁹ = 4 s. (b) S = 1 / ((1 − 0,6) + 0,6/3) = 1 / (0,4 + 0,2) ≈ 1,67. Sonsuz hızlanmada S = 1 / 0,4 = 2,5 (hızlandırılamayan %40 sınırlar). (c) AMAT = 2 + 0,04 · 80 = 2 + 3,2 = 5,2 ns. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Komut sayısı ve CPI çarpımını saat frekansına böl ¦ Hızlandırılan oran ve katsayıyla Amdahl yasasını uygula ¦ Hızlanma katsayısını sonsuza götürerek seri oranın tersini al ¦ İsabet süresine ıska oranı ile ıska cezası çarpımını ekle}}
> Amdahl yasası, bir sistemin en çok zaman harcanan kısmını iyileştirmenin önemini gösterir.

## zor

? klasik
Final tekrarı (programlama): Aşağıdaki C kodunun çıktısını bulunuz ve her değeri açıklayınız. Döngünün kaç kez çalıştığını ve i'nin aldığı değerleri belirtiniz.
```c
int a = 17, b = 5, s = 0;
printf("%d %d %.2f\n", a / b, a % b, (double)a / b);
for (int i = 0; i < a; i += b)
    s += i;
printf("%d\n", s);
```
= İlk satır: `3 2 3.40`. a / b tam sayı bölmesi ⇒ 3; a % b kalan ⇒ 2 (17 = 3 · 5 + 2); (double)a / b ⇒ a gerçel sayıya çevrildiği için bölme gerçel yapılır ⇒ 3,40. Döngü: i = 0, 5, 10, 15 (20 < 17 yanlış) ⇒ 4 kez çalışır; s = 0 + 5 + 10 + 15 = 30. İkinci satır: `30`. Puanlama: ilk satır 5, döngü değerleri 3, s 2. {{neden: İki tam sayının bölünmesinde ondalık kısım atılır ¦ Mod işleci tam sayı bölmesinden kalanı verir ¦ Bölmeden kalanı belirle, ardından gerçel bölme için tür dönüştür ¦  ¦ i değerini her adımda b kadar artırarak koşulu kontrol et ¦ Döngü boyunca i değerlerini s değişkeninde topla}}
> Tür dönüşümü (cast) bölmeden önce yapılmalıdır; (double)(a / b) yazılsaydı sonuç 3,00 olurdu.
