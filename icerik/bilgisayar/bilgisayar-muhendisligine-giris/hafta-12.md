# 12. Hafta: Bilgi Güvenliğine Giriş

## kolay

? coktan
Bir web sunucusunun DDoS saldırısıyla çökertilmesi CIA üçlüsünün hangi hedefini ihlal eder?
* Erişilebilirlik
- Gizlilik
- Bütünlük
- İnkâr edilemezlik
- Kimlik doğrulama
> Yetkili kullanıcılar hizmete ulaşamaz.

? coktan
Kendi kendine ağ üzerinden yayılabilen, başka bir programa yapışmaya ihtiyaç duymayan zararlı yazılım hangisidir?
- Virüs
* Solucan
- Truva atı
- Casus yazılım
- Reklam yazılımı
> Virüs bir taşıyıcı programa ihtiyaç duyar.

? coktan
Sezar şifresinde kaydırma 3 ise "KHOOR" şifreli metninin düz metni nedir?
- KILLS
- NEOOU
* HELLO
- HALLO
- GDKKN
> Her harf 3 geri kaydırılır.

? coktan
Simetrik şifrelemenin temel sorunu nedir?
- Çok yavaş olması
- Yalnızca metin şifreleyebilmesi
- Açık anahtar gerektirmesi
* Anahtarın güvenli biçimde paylaşılması
- Bütünlük sağlayamaması
> Aynı anahtar iki tarafta da bulunmalıdır.

? coktan
Parolaların veritabanında saklanması için en doğru yöntem hangisidir?
- Düz metin
- Base64 kodlaması
- Simetrik şifreleme, anahtar aynı sunucuda
- Tuzsuz MD5
* Tuz eklenmiş yavaş özet fonksiyonu (bcrypt/Argon2)
> Özet tek yönlüdür; tuz hazır tabloları etkisiz kılar.

? dy
HTTPS kullanan bir sitenin kesinlikle dürüst ve güvenilir bir kuruma ait olduğu söylenebilir.
= yanlış
> HTTPS bağlantının şifreli olduğunu ve alan adının doğru olduğunu gösterir; oltalama siteleri de sertifika alabilir.

? klasik
CIA üçlüsünün (gizlilik, bütünlük, erişilebilirlik) her hedefini tanımlayınız. Aşağıdaki olayların hangi hedefi ihlal ettiğini belirtiniz: (a) bir hastanenin hasta kayıtlarının internete sızması, (b) bir öğrencinin not sistemine girip notunu değiştirmesi, (c) fidye yazılımının şirket dosyalarını şifrelemesi, (d) bir e-ticaret sitesinin yoğun sahte trafikle erişilemez hâle gelmesi.
= Gizlilik: bilgiye yalnızca yetkililer erişebilir. Bütünlük: bilgi yetkisiz değiştirilemez, değişiklik fark edilebilir. Erişilebilirlik: yetkili kullanıcılar ihtiyaç duyduğunda bilgiye ve hizmete ulaşabilir. (a) Gizlilik. (b) Bütünlük. (c) Erişilebilirlik (dosyalar kullanılamaz; fidye yazılımı veriyi sızdırıyorsa gizlilik de ihlal edilir). (d) Erişilebilirlik. Puanlama: tanımlar 4, dört olay 1,5'er.
> Bir saldırı aynı anda birden çok hedefi ihlal edebilir.

? klasik
Virüs, solucan, Truva atı ve fidye yazılımını yayılma biçimleri ve etkileri açısından karşılaştırınız. Her biri için bir korunma yöntemi belirtiniz.
= Virüs: başka bir dosyaya/programa yapışır, o çalıştırılınca yayılır; dosyaları bozar. Korunma: güncel antivirüs, bilinmeyen dosyaları çalıştırmamak. Solucan: kullanıcı müdahalesi olmadan ağdaki açıkları kullanarak kendi kendine yayılır; ağı yavaşlatır. Korunma: işletim sistemi güncellemeleri, güvenlik duvarı. Truva atı: yararlı bir program gibi görünür, arka planda zararlı iş yapar (arka kapı açar). Korunma: yalnızca güvenilir kaynaklardan yazılım indirmek. Fidye yazılımı: dosyaları şifreleyip fidye ister. Korunma: düzenli ve çevrimdışı yedekleme (3-2-1). Puanlama: her tür 2,5.
> En etkili tek önlem, sistemlerin güncel tutulmasıdır.

? klasik
Oltalama (phishing) saldırısını tanımlayınız. "Değerli müşterimiz, hesabınız 24 saat içinde askıya alınacaktır, hemen giriş yapın: http://ornekbank-guvenlik.co/giris" içerikli bir e-postada dikkat edilmesi gereken üç uyarı işaretini yazınız ve doğru davranışı açıklayınız.
= Oltalama: güvenilir bir kurumu taklit eden e-posta, SMS veya site aracılığıyla kullanıcıyı parola, kart bilgisi gibi bilgilerini vermeye kandırma (sosyal mühendislik). Uyarı işaretleri: (1) aciliyet ve korku yaratma ("24 saat içinde askıya alınacak"); (2) gerçek bankanın alan adına benzeyen ama farklı bir alan adı (ornekbank-guvenlik.co), ayrıca HTTPS yerine HTTP; (3) kişisel hitap yerine genel hitap ("Değerli müşterimiz"). Doğru davranış: bağlantıya tıklamamak, bankanın adresini kendiniz yazarak veya resmî uygulamadan kontrol etmek, e-postayı bildirmek. Puanlama: tanım 3, üç işaret 2'şer, davranış 1.
> Bankalar e-posta ile parola veya doğrulama kodu istemez.

? klasik
Sezar şifresiyle (kaydırma k = 3, 26 harfli İngiliz alfabesi) "MERHABA" kelimesini şifreleyiniz. Sezar şifresinin neden güvensiz olduğunu iki farklı saldırı yöntemiyle açıklayınız.
= M → P, E → H, R → U, H → K, A → D, B → E, A → D ⇒ PHUKDED. Güvensizlik: (1) Kaba kuvvet: yalnızca 25 olası anahtar vardır; hepsi elle bile kısa sürede denenebilir. (2) Sıklık analizi: her harf hep aynı harfe dönüştüğü için dildeki harf sıklıkları korunur (İngilizcede en sık E); şifreli metindeki en sık harf bulunarak anahtar tahmin edilir. Puanlama: şifreleme 4, iki saldırı 3'er.
> Modern şifreler (AES) çok büyük anahtar uzayı ve sıklık bilgisini gizleyen yapılarla bu saldırılara dayanır.

? klasik
Simetrik ve asimetrik şifrelemeyi anahtar sayısı, hız ve kullanım alanı açısından karşılaştırınız. 100 kişilik bir grupta her çiftin gizli haberleşebilmesi için her iki yöntemde kaç anahtar gerektiğini hesaplayınız.
= Simetrik: şifreleme ve çözmede aynı gizli anahtar; hızlı; büyük veri şifreleme (AES ile disk, dosya, oturum trafiği); anahtar dağıtımı sorunlu. Asimetrik: açık ve gizli anahtar çifti; yavaş; anahtar değişimi ve dijital imza (RSA, ECC). Simetrik: her çift için bir anahtar ⇒ n(n − 1)/2 = 100 · 99 / 2 = 4950 anahtar. Asimetrik: her kişiye bir çift ⇒ 2n = 200 anahtar (100 açık + 100 gizli). Puanlama: karşılaştırma 4, iki hesap 3'er. {{neden:  ¦ İkili kombinasyon formülüyle toplam anahtar sayısını bul ¦  ¦ Kişi sayısını ikiyle çarp}}
> Kişi sayısı arttıkça simetrik anahtar sayısı karesel, asimetrik doğrusal artar.

? klasik
Parola uzayını tanımlayınız. Yalnızca küçük harflerden (26) oluşan 8 karakterli bir parola ile 95 yazdırılabilir karakterden oluşan 8 karakterli bir parolanın uzaylarını ve saldırganın saniyede 10¹⁰ deneme yaptığı durumda en kötü kırılma sürelerini hesaplayınız.
= Parola uzayı, belirli bir kurala uyan tüm olası parolaların sayısıdır: K karakterlik kümeden L uzunluklu parolalar için Kᴸ. 26⁸ ≈ 2,09 · 10¹¹ ⇒ 2,09 · 10¹¹ / 10¹⁰ ≈ 21 s. 95⁸ ≈ 6,63 · 10¹⁵ ⇒ 6,63 · 10⁵ s ≈ 7,7 gün. Karakter kümesini büyütmek süreyi yaklaşık 32.000 kat artırmıştır. Ortalama süre bunların yarısıdır. Puanlama: tanım 2, iki uzay 2 + 2, iki süre 2 + 2. {{neden: Küçük harf kümesi için Kᴸ uzay formülünü uygula ¦ İlk uzayı deneme hızına böl ve ikinci uzayı bul ¦ İkinci uzayı deneme hızına bölüp güne çevir}}
> Bu hesap çevrimdışı saldırı içindir; çevrimiçi sistemler deneme sayısını sınırlayarak saldırıyı çok yavaşlatır.

? klasik
Özet (hash) fonksiyonlarının üç temel özelliğini açıklayınız. Bir yazılım indirme sayfasında dosyanın yanında verilen SHA-256 değerinin ne işe yaradığını anlatınız.
= (1) Tek yönlülük: özetten girdiye geri dönülemez. (2) Çakışma direnci: aynı özeti veren iki farklı girdi bulmak pratikte imkânsızdır. (3) Çığ etkisi: girdideki tek bir bit değişikliği özeti tamamen değiştirir (ör. "abc" ve "abd" özetleri tamamen farklı). Ayrıca çıktı her zaman sabit uzunluktadır (SHA-256 için 256 bit). İndirme sayfasındaki değer bütünlük kontrolü içindir: kullanıcı indirdiği dosyanın SHA-256 özetini hesaplayıp sayfadakiyle karşılaştırır; eşitse dosya bozulmamış ve değiştirilmemiştir. Puanlama: üç özellik 2'şer, kullanım 4.
> Özet yalnızca bütünlüğü sağlar; değer de saldırgan tarafından değiştirilebiliyorsa dijital imza gerekir.

## orta

? coktan
Asimetrik şifrelemede Ali'nin Ayşe'ye yalnızca Ayşe'nin okuyabileceği bir mesaj göndermesi için hangi anahtar kullanılır?
* Ayşe'nin açık anahtarı
- Ali'nin gizli anahtarı
- Ali'nin açık anahtarı
- Ayşe'nin gizli anahtarı
- Ortak simetrik anahtar
> Yalnızca Ayşe'nin gizli anahtarı çözebilir.

? coktan
Dijital imza oluşturulurken hangi anahtar kullanılır?
- Alıcının açık anahtarı
* Gönderenin gizli anahtarı
- Gönderenin açık anahtarı
- Alıcının gizli anahtarı
- Sertifika otoritesinin açık anahtarı
> Herkes gönderenin açık anahtarıyla doğrular.

? coktan
Parola özetlerine tuz (salt) eklenmesinin temel amacı nedir?
- Özeti kısaltmak
- Parolayı geri çözülebilir yapmak
* Aynı parolaların farklı özet üretmesini sağlayıp hazır tablo saldırılarını engellemek
- Özet hesaplamasını hızlandırmak
- Parolayı şifrelemek
> Gökkuşağı tabloları tuzlu özetlerde işe yaramaz.

? coktan
"Parola + telefona gelen kod" ile giriş hangi yönteme örnektir?
- Tek faktörlü doğrulama
- Biyometrik doğrulama
- Yetkilendirme
* İki faktörlü doğrulama (bildiğin + sahip olduğun)
- Şifreleme
> Farklı türden iki faktör kullanılır.

? coktan
Bir saldırganın halka açık bir Wi-Fi ağında kullanıcı ile site arasındaki trafiği dinleyip değiştirmesi hangi saldırıdır?
- SQL enjeksiyonu
- DDoS
- Kaba kuvvet
- Solucan
* Ortadaki adam (MITM)
> HTTPS ve VPN bu saldırıya karşı korur.

? dy
Bir özet (hash) değeri, gizli bir anahtar kullanılarak orijinal veriye geri çevrilebilir.
= yanlış
> Özet fonksiyonları tek yönlüdür; anahtar kullanılmaz.

? klasik
Vigenère şifresiyle "ATTACK" düz metnini "KEY" anahtarıyla şifreleyiniz (A = 0, …, Z = 25). Vigenère'in Sezar'a göre neden daha güçlü olduğunu ve yine de nasıl kırılabileceğini açıklayınız.
= Anahtar harfleri tekrarlanır: K E Y K E Y (kaydırmalar 10, 4, 24). A(0) + 10 = K; T(19) + 4 = 23 = X; T(19) + 24 = 43 mod 26 = 17 = R; A + 10 = K; C(2) + 4 = 6 = G; K(10) + 24 = 34 mod 26 = 8 = I ⇒ KXRKGI. Aynı düz harf (T) farklı harflere (X, R) dönüştüğü için basit sıklık analizi çalışmaz. Ancak anahtar uzunluğu bulunursa (tekrar eden kalıplarla, Kasiski yöntemi) metin her biri Sezar olan gruplara ayrılır ve her grup sıklık analiziyle kırılır. Puanlama: şifreleme 5, güçlülük 2, kırılma 3. {{neden: İlk harfi anahtarın ilk harfi kadar kaydır ¦ İkinci harfi anahtarın ikinci harfi kadar kaydır ¦ Üçüncü harfi kaydırıp alfabe boyutuna göre modunu al ¦ Tekrarlanan anahtarın ilk kaydırmasını uygula ¦ Beşinci harfi anahtarın ikinci harfi kadar kaydır ¦ Son harfi kaydırıp alfabe boyutuna göre modunu al ¦ Elde edilen şifreli harfleri birleştir}}
> Anahtar düz metin kadar uzun, rastgele ve tek kullanımlıksa (one-time pad) şifre kırılamaz.

? klasik
XOR ile şifrelemede düz metin 11001010 ve anahtar 01011100'dır. Şifreli metni bulunuz; şifreli metni aynı anahtarla tekrar XOR'layarak düz metnin geri elde edildiğini gösteriniz. Aynı anahtarın iki farklı mesajda kullanılmasının neden tehlikeli olduğunu açıklayınız.
= Şifreli = 11001010 ⊕ 01011100 = 10010110. Çözme: 10010110 ⊕ 01011100 = 11001010 ✓ (x ⊕ k ⊕ k = x, çünkü k ⊕ k = 0). Aynı anahtar iki mesajda kullanılırsa c₁ ⊕ c₂ = (m₁ ⊕ k) ⊕ (m₂ ⊕ k) = m₁ ⊕ m₂ olur; anahtar ortadan kalkar ve saldırgan bir mesajın bir kısmını biliyorsa diğerini bulabilir. Puanlama: şifreleme 3, çözme 3, tehlike 4. {{neden: Düz metin ile anahtarı bit düzeyinde XOR işlemine sok ¦ Şifreli metni aynı anahtarla tekrar XOR işlemine sok}}
> XOR, modern akış şifrelerinin de temel işlemidir.

? klasik
p = 5 ve q = 11 asal sayılarıyla küçük bir RSA sistemi kurulmaktadır. n ve φ(n)'yi bulunuz. e = 3 açık üssü için gizli üs d'yi bulunuz (e · d ≡ 1 mod φ). m = 7 mesajını şifreleyip şifreli metni çözünüz.
= n = p · q = 55; φ = (p − 1)(q − 1) = 4 · 10 = 40. 3d ≡ 1 (mod 40) ⇒ d = 27 (3 · 27 = 81 = 2 · 40 + 1). Şifreleme: c = mᵉ mod n = 7³ mod 55 = 343 mod 55 = 343 − 330 = 13. Çözme: m = cᵈ mod n = 13²⁷ mod 55 = 7 ✓. Açık anahtar (n = 55, e = 3), gizli anahtar d = 27. Puanlama: n ve φ 2, d 3, şifreleme 3, çözme 2. {{neden: İki asal sayıyı çarparak RSA modülünü bul ¦ Euler totient fonksiyonunu iki asal için uygula ¦ Gizli üs d için modüler ters denklemini kur ¦ Modüler ters koşulunu sağlayan d değerini bul ¦ Mesajın e'inci kuvvetinin n'ye göre modunu al ¦ Şifreli metnin d'inci kuvvetinin n'ye göre modunu al ¦ }}
> RSA'nın güvenliği büyük n'yi (2048 bit ve üzeri) asal çarpanlarına ayırmanın zorluğuna dayanır.

? klasik
Ali, Ayşe'ye bir sözleşme gönderecektir. (a) Sözleşmenin yalnızca Ayşe tarafından okunabilmesi, (b) Ayşe'nin sözleşmenin Ali'den geldiğinden ve değiştirilmediğinden emin olması için asimetrik şifrelemede hangi anahtarların kullanılacağını adım adım açıklayınız.
= (a) Gizlilik: Ali, Ayşe'nin açık anahtarıyla şifreler; yalnızca Ayşe kendi gizli anahtarıyla çözebilir. (b) İmza: Ali sözleşmenin özetini (hash) hesaplar ve kendi gizli anahtarıyla şifreleyerek imza oluşturur, sözleşmeyle birlikte gönderir. Ayşe imzayı Ali'nin açık anahtarıyla çözer, kendisi de sözleşmenin özetini hesaplar; iki özet eşitse sözleşme değişmemiştir (bütünlük) ve yalnızca Ali'nin gizli anahtarı bu imzayı üretebileceği için Ali'den gelmiştir (kimlik doğrulama, inkâr edilemezlik). Puanlama: (a) 4, (b) 6.
> Açık anahtarın gerçekten Ali'ye ait olduğu sertifika otoriteleri (CA) aracılığıyla doğrulanır.

? klasik
12 karakterli, büyük-küçük harf ve rakamlardan (62 sembol) oluşan bir parola ile 8 karakterli, 95 yazdırılabilir karakterden oluşan bir parolayı uzay, entropi (bit) ve saniyede 10¹⁰ denemede en kötü kırılma süresi açısından karşılaştırınız. Sonuçtan çıkan dersi yazınız.
= 62¹² ≈ 3,23 · 10²¹; entropi = 12 · log₂ 62 ≈ 71,5 bit; süre ≈ 3,23 · 10¹¹ s ≈ 10.200 yıl. 95⁸ ≈ 6,63 · 10¹⁵; entropi = 8 · log₂ 95 ≈ 52,6 bit; süre ≈ 7,7 gün. Daha küçük karakter kümesine rağmen uzun parola yaklaşık 500.000 kat daha güçlüdür. Ders: parola uzunluğu karmaşıklıktan daha etkilidir; uzun ve rastgele parola veya parola cümlesi tercih edilmelidir. Puanlama: iki parola için uzay–entropi–süre 4 + 4, ders 2. {{neden: İlk parola için Kᴸ uzay formülünü uygula ¦ Parola uzunluğunu karakter kümesinin ikili logaritmasıyla çarp ¦ Parola uzayını deneme hızına bölüp yıla çevir ¦ İkinci parola için Kᴸ uzay formülünü uygula ¦ İkinci parolanın entropisini ve en kötü kırılma süresini bul}}
> Her bit entropi kırma süresini iki katına çıkarır.

? klasik
Bir sitenin veritabanı sızdırılmıştır ve parolalar tuzsuz SHA-256 özetleri olarak saklanmaktadır. Saldırganın bu özetlerden parolaları nasıl elde edebileceğini (sözlük saldırısı, gökkuşağı tablosu) açıklayınız. Tuz eklemenin ve bcrypt gibi yavaş özet fonksiyonlarının bu saldırıları nasıl zorlaştırdığını anlatınız.
= Özet tek yönlü olsa da saldırgan sık kullanılan parolaların (sözlük, sızdırılmış parola listeleri) özetlerini hesaplayıp sızan özetlerle karşılaştırır; eşleşen parolalar bulunur. Gökkuşağı tabloları önceden hesaplanmış özet–parola eşlemeleridir. Ayrıca aynı parolayı kullananların özetleri aynı olduğu için hepsi birden kırılır. Tuz: her kullanıcıya rastgele bir değer eklenir (özet = H(tuz + parola)); hazır tablolar işe yaramaz, her kullanıcı için ayrı hesaplama gerekir ve aynı parolalar farklı özet verir. Yavaş özet (bcrypt, Argon2): tek bir özetin hesaplanması kasten yavaştır (ör. 100 ms); saniyede milyarlarca deneme binlerle sınırlanır. Puanlama: saldırılar 4, tuz 3, yavaş özet 3.
> SHA-256 hızlı olduğu için parola saklamaya tek başına uygun değildir.

## zor

? coktan
56 bitlik bir anahtar saniyede 10¹² denemeyle en kötü durumda yaklaşık ne kadar sürede bulunur?
* 20 saat
- 1 saniye
- 1 dakika
- 2 yıl
- 1000 yıl
> 2⁵⁶ / 10¹² ≈ 7,2 · 10⁴ s. {{neden: Olası anahtar sayısını saniyedeki deneme hızına böl}}

? coktan
p = 5, q = 11, e = 3 olan RSA sisteminde gizli üs d kaçtır?
- 7
* 27
- 13
- 37
- 3
> 3 · 27 = 81 ≡ 1 (mod 40). {{neden: Açık üssün Euler totient değerine göre modüler tersini doğrula}}

? coktan
Aynı anahtarla XOR'lanmış iki şifreli metin c₁ ve c₂ için c₁ ⊕ c₂ neye eşittir?
- Anahtara
- 0
* m₁ ⊕ m₂
- m₁
- k ⊕ m₁
> Anahtar birbirini götürür.

? coktan
TLS (HTTPS) bağlantısında veri genellikle nasıl şifrelenir?
- Tüm veri RSA ile şifrelenir
- Yalnızca özet fonksiyonu kullanılır
- Şifreleme yapılmaz, yalnızca imza vardır
* Asimetrik yöntemle simetrik oturum anahtarı paylaşılır, veri simetrik şifrelenir
- Sezar şifresi kullanılır
> Karma sistem: güvenli anahtar değişimi + hızlı şifreleme.

? coktan
4 haneli bir PIN'i (10⁴ olasılık) kilitleme olmadan saniyede 1 denemeyle kırmak en kötü durumda ne kadar sürer?
- 1 dakika
- 1 saat
- 1 gün
- 1 hafta
* Yaklaşık 2,8 saat
> 10.000 s ≈ 2,78 saat; bu yüzden birkaç hatalı denemeden sonra kilitleme yapılır.

? dy
Kerckhoffs ilkesine göre bir şifreleme sisteminin güvenliği algoritmanın gizli tutulmasına dayanmalıdır.
= yanlış
> Güvenlik yalnızca anahtarın gizliliğine dayanmalıdır; algoritma herkese açık olabilir.

? klasik
Bir bankanın internet şubesinde kullanıcılar 6 haneli sayısal parola kullanmaktadır. (a) Parola uzayını bulunuz. (b) Saldırgan sızan özetlerle çevrimdışı saldırıda saniyede 10¹⁰ deneme yapabiliyorsa en kötü süreyi bulunuz. (c) Çevrimiçi saldırıda sistem 3 hatalı denemeden sonra hesabı kilitliyorsa saldırganın rastgele bir hesabı ele geçirme olasılığı nedir? (d) Sonuçları yorumlayınız.
= (a) 10⁶. (b) 10⁶ / 10¹⁰ = 10⁻⁴ s (anında). (c) 3 / 10⁶ = 3 · 10⁻⁶ (milyonda 3). (d) Kısa sayısal parolalar çevrimdışı saldırıya karşı hiç güvenli değildir; güvenlikleri deneme sınırlamasına (kilitleme) ve özetlerin sızdırılmamasına dayanır. Bu yüzden ek faktör (SMS/uygulama onayı) kullanılır. Ancak saldırgan 1 milyon farklı hesapta 3'er deneme yaparsa yaklaşık 3 hesabı ele geçirebilir (parola püskürtme saldırısı). Puanlama: (a) 2, (b) 2, (c) 3, (d) 3. {{neden: Parola uzayını çevrimdışı deneme hızına böl ¦ İzin verilen deneme sayısını parola uzayına böl}}
> Güvenlik tek bir önleme değil, katmanlı savunmaya dayanır.

? klasik
p = 3 ve q = 11 ile bir RSA sistemi kurulmaktadır. n ve φ(n)'yi bulunuz. e = 3 için d'yi bulunuz. m = 4 mesajını şifreleyiniz ve çözünüz. Ardından aynı anahtarlarla m = 4 mesajının dijital imzasını oluşturup doğrulayınız.
= n = 33, φ = 2 · 10 = 20. 3d ≡ 1 (mod 20) ⇒ d = 7 (21 = 20 + 1). Şifreleme: c = 4³ mod 33 = 64 mod 33 = 31. Çözme: 31⁷ mod 33: 31 ≡ −2 ⇒ (−2)⁷ = −128 ≡ −128 + 132 = 4 ✓. İmza: s = mᵈ mod n = 4⁷ mod 33 = 16384 mod 33; 4² = 16, 4⁴ = 256 mod 33 = 25, 4⁷ = 4⁴ · 4² · 4 = 25 · 16 · 4 = 1600 mod 33 = 1600 − 1584 = 16 ⇒ s = 16. Doğrulama: sᵉ mod n = 16³ = 4096 mod 33 = 4096 − 4092 = 4 = m ✓. Puanlama: n, φ, d 3; şifreleme–çözme 4; imza–doğrulama 3. {{neden: Asalları çarparak n'yi ve Euler totient değerini bul ¦ Gizli üs d için modüler ters denklemini kur ¦ Modüler ters koşulunu sağlayan d değerini bul ¦ Mesajın e'inci kuvvetinin n'ye göre modunu al ¦ Üs almayı kolaylaştırmak için tabanı negatif kalana indirge ¦ İndirgenmiş tabanın kuvvetini alıp pozitif kalana çevir ¦ Dijital imza için mesajın d'inci kuvvetini mod n'de yaz ¦ Kuvveti ardışık karelerle parçalayarak mod n'de indirge ¦  ¦ İmzanın e'inci kuvvetini mod n'de alarak mesajı doğrula}}
> İmzada sıra tersine döner: gizli üsle "şifrelenir", açık üsle doğrulanır.

? klasik
AES-128 ile şifrelenmiş bir dosyaya saniyede 10¹² anahtar deneyen bir saldırgan kaba kuvvet uygulamaktadır. En kötü durumda süreyi yıl cinsinden hesaplayınız ve evrenin yaşıyla (≈ 1,4 · 10¹⁰ yıl) karşılaştırınız. Bu durumda saldırganın gerçekçi saldırı yolları nelerdir?
= 2¹²⁸ ≈ 3,4 · 10³⁸ anahtar; 3,4 · 10³⁸ / 10¹² = 3,4 · 10²⁶ s; bir yıl ≈ 3,16 · 10⁷ s ⇒ ≈ 1,08 · 10¹⁹ yıl, evrenin yaşının yaklaşık 770 milyon katı. Kaba kuvvet pratikte imkânsızdır. Gerçekçi yollar: anahtarın türetildiği zayıf parolayı tahmin etmek (sözlük saldırısı), anahtarı çalmak (zararlı yazılım, tuş kaydedici), sosyal mühendislik, uygulamadaki hatalar (anahtarın kodda veya diskte düz metin saklanması). Puanlama: hesap 5, karşılaştırma 2, gerçekçi yollar 3. {{neden: Anahtar bit uzunluğundan toplam anahtar uzayını bul ¦ Anahtar sayısını saniyedeki deneme hızına böl ¦ Toplam saniyeyi bir yıldaki saniye sayısına böl}}
> Saldırganlar genellikle matematiği değil, en zayıf halkayı (insan, yazılım hatası) hedefler.

? klasik
Bir kullanıcı tüm sitelerde aynı parolayı kullanmaktadır ve parolasını küçük bir forum sitesine de kaydetmiştir. Forum sitesinin veritabanı sızdırılırsa kullanıcının diğer hesaplarının nasıl tehlikeye girebileceğini (parola doldurma saldırısı) açıklayınız. Kullanıcı ve site yöneticisi açısından alınması gereken önlemleri yazınız.
= Saldırgan sızan e-posta–parola çiftlerini otomatik araçlarla e-posta, banka, sosyal medya gibi başka sitelerde dener (credential stuffing); aynı parola kullanıldığı için tüm hesaplar ele geçirilebilir. Forum parolayı düz metin veya zayıf özetle sakladıysa parola doğrudan okunur. Kullanıcı: her site için farklı ve uzun parola (parola yöneticisi), önemli hesaplarda iki faktörlü doğrulama, sızıntı bildirimlerini takip edip parolayı değiştirmek. Site yöneticisi: tuzlu yavaş özet (bcrypt/Argon2), giriş denemesi sınırlama ve olağandışı giriş tespiti, MFA desteği, sızıntı durumunda kullanıcıları bilgilendirme. Puanlama: saldırı açıklaması 4, kullanıcı önlemleri 3, yönetici önlemleri 3.
> Bir sitenin güvenliği, kullanıcıların başka sitelerdeki alışkanlıklarından da etkilenir.

? klasik
Bir şirketin yedekleme politikası şöyledir: tüm veriler her gece aynı sunucudaki ikinci bir diske kopyalanmaktadır. Bu politikanın fidye yazılımı, yangın ve donanım arızası karşısındaki zayıflıklarını değerlendiriniz. 3-2-1 yedekleme kuralını açıklayarak daha iyi bir politika öneriniz.
= Donanım arızası: tek disk arızasına karşı korur, ancak sunucunun tamamen arızalanmasında (güç kaynağı, anakart) iki disk birlikte erişilemez olabilir. Fidye yazılımı: yedek diske de ağdan/sistemden erişilebildiği için o da şifrelenir; yedek işe yaramaz. Yangın/sel: aynı fiziksel yerdedir, ikisi birlikte yok olur. 3-2-1 kuralı: verinin en az 3 kopyası (1 asıl + 2 yedek), 2 farklı ortamda (ör. disk ve bulut/teyp), 1'i başka bir yerde (çevrimdışı veya uzak). Öneri: gece yedekleri ayrı bir yedekleme sunucusuna ve haftalık olarak değiştirilemez (immutable) bulut depolamaya veya çevrimdışı ortama alınmalı, geri yükleme düzenli olarak test edilmelidir. Puanlama: üç zayıflık 2'şer, 3-2-1 2, öneri 2.
> Hiç geri yükleme testi yapılmamış yedek, güvenilir bir yedek değildir.

? klasik
Bir e-posta kullanıcısının hesabına girebilmek için saldırgan aşağıdaki yöntemleri düşünmektedir: (a) parolayı kaba kuvvetle denemek, (b) sahte giriş sayfası göndermek, (c) kullanıcının kafede kullandığı açık Wi-Fi trafiğini dinlemek, (d) kullanıcının bilgisayarına tuş kaydedici yüklemek. Her yöntemi saldırı türüyle adlandırınız ve iki faktörlü doğrulamanın (2FA) her birine karşı etkisini değerlendiriniz.
= (a) Kaba kuvvet/parola tahmini: parola bulunsa bile ikinci faktör olmadan giriş yapılamaz ⇒ 2FA çok etkili. (b) Oltalama: kullanıcı parolayı verse de saldırgan SMS/uygulama kodunu bilmez ⇒ etkili; ancak gerçek zamanlı aracı oltalama sitesi kodu da isteyip hemen kullanırsa aşılabilir (donanım güvenlik anahtarı bunu da önler). (c) Ortadaki adam/dinleme: HTTPS kullanılıyorsa trafik şifreli olduğundan parola okunamaz; 2FA ek koruma sağlar. (d) Zararlı yazılım (tuş kaydedici): parola çalınır; 2FA girişi zorlaştırır ama bilgisayar tamamen ele geçirildiyse oturum çerezleri de çalınabilir ⇒ kısmen etkili; asıl çözüm zararlıyı önlemektir. Puanlama: her şık 2,5.
> 2FA parolanın çalınmasının etkisini büyük ölçüde azaltır ama tek başına her saldırıyı engellemez.

## orta

? klasik
Kimlik doğrulamadaki üç faktör türünü (bildiğin, sahip olduğun, olduğun) birer örnekle açıklayınız. "Parola + güvenlik sorusu" kullanan bir sistemin neden gerçek anlamda iki faktörlü sayılmadığını belirtiniz. Biyometrik doğrulamanın parolaya göre bir avantajını ve bir dezavantajını yazınız. Kimlik doğrulama ile yetkilendirme arasındaki farkı açıklayınız.
= Bildiğin: parola, PIN. Sahip olduğun: telefon (SMS/uygulama kodu), akıllı kart, donanım güvenlik anahtarı. Olduğun: parmak izi, yüz, iris. Parola ve güvenlik sorusu ikisi de "bildiğin" türündendir; aynı yöntemle (oltalama, sızıntı, tahmin) ele geçirilebilir, bu yüzden iki faktörlü değil iki adımlı tek faktördür. Biyometri avantajı: unutulmaz, başkasına söylenmez, kullanımı hızlıdır. Dezavantajı: çalınırsa değiştirilemez (parmak izinizi yenileyemezsiniz), kişisel veri gizliliği sorunları, hatalı kabul/ret olasılığı. Kimlik doğrulama "kim olduğunu" kanıtlar; yetkilendirme kimliği doğrulanmış kullanıcının "neye erişebileceğini" belirler (ör. öğrenci kendi notunu görür, değiştiremez). Puanlama: üç faktör 3, iki faktör açıklaması 2, biyometri 3, fark 2.
> Gerçek MFA farklı türlerden faktörleri birleştirir.
