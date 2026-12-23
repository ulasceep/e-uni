# 10. Hafta: Bilgisayar Ağları ve İnternete Giriş

## kolay

? coktan
IP adreslerine göre farklı ağlar arasında paket yönlendiren cihaz hangisidir?
* Yönlendirici (router)
- Anahtar (switch)
- Göbek (hub)
- Tekrarlayıcı
- Modem
> 3. katman (ağ) cihazıdır.

? coktan
OSI modelinde TCP ve UDP hangi katmanda yer alır?
- Ağ
* Taşıma
- Veri bağı
- Oturum
- Uygulama
> 4. katman: uçtan uca iletim.

? coktan
Alan adlarını IP adreslerine çeviren hizmet hangisidir?
- DHCP
- HTTP
* DNS
- ARP
- FTP
> Domain Name System.

? coktan
/24 önekli bir ağda kaç kullanılabilir host adresi vardır?
- 256
- 255
- 128
* 254
- 24
> 2⁸ − 2.

? coktan
HTTPS varsayılan olarak hangi portu kullanır?
- 80
- 21
- 22
- 53
* 443
> HTTP 80, HTTPS 443.

? dy
UDP, paketlerin hedefe ulaştığını garanti etmez.
= doğru
> Bağlantısız ve onaysızdır.

? klasik
OSI modelinin yedi katmanını sırayla yazınız ve her katmanın görevini birer cümleyle açıklayınız. TCP/IP modelinin bunlardan hangilerini birleştirdiğini belirtiniz.
= 7 Uygulama: kullanıcı uygulamalarına ağ hizmeti (HTTP, DNS). 6 Sunum: veri biçimi, şifreleme, sıkıştırma. 5 Oturum: iletişim oturumlarının kurulması ve sonlandırılması. 4 Taşıma: uçtan uca, port tabanlı güvenilir/güvenilmez iletim (TCP/UDP). 3 Ağ: mantıksal adresleme ve yönlendirme (IP). 2 Veri bağı: komşu cihazlar arası çerçeve iletimi, MAC adresi, hata sezme. 1 Fiziksel: bitlerin elektrik/ışık/radyo sinyali olarak iletimi. TCP/IP: 5-6-7 → Uygulama; 4 → Taşıma; 3 → İnternet; 1-2 → Ağ erişimi. Puanlama: katmanlar 7, TCP/IP eşlemesi 3.
> Ezber cümlesi (aşağıdan yukarı): "Fiziksel – Veri – Ağ – Taşıma – Oturum – Sunum – Uygulama".

? klasik
TCP ile UDP'yi bağlantı kurma, güvenilirlik, sıralama ve hız açısından karşılaştırınız. Web sayfası indirme, canlı video görüşmesi ve DNS sorgusu için hangisinin kullanıldığını gerekçesiyle belirtiniz.
= TCP: bağlantılı (üçlü el sıkışma), güvenilir (onay ve yeniden gönderim), sıralı teslim, akış ve tıkanıklık denetimi; daha yavaş. UDP: bağlantısız, garanti yok, sıralama yok, başlık küçük; hızlı ve düşük gecikmeli. Web sayfası: TCP (tüm veri eksiksiz ve sıralı olmalı). Canlı video: UDP (geç gelen paket işe yaramaz; arada kayıp kabul edilir, gecikme önemli). DNS sorgusu: UDP (tek kısa istek-yanıt; kaybolursa yeniden sorulur). Puanlama: karşılaştırma 4, üç örnek 2'şer.
> HTTP/3 (QUIC), güvenilirliği UDP üzerinde kendisi sağlayarak TCP'nin el sıkışma gecikmesini azaltır.

? klasik
Yol, halka, yıldız ve tam örgü topolojilerini maliyet, güvenilirlik ve tek hata noktası açısından karşılaştırınız. 10 cihazlı tam örgü ağda kaç bağlantı gerekir?
= Yol: tek ortak kablo, ucuz; kablo kopması tüm ağı durdurur. Halka: her cihaz iki komşuya bağlı; bir kopma halkayı bozar (çift halka ile önlenir). Yıldız: her cihaz merkezdeki anahtara bağlı; bir kablo arızası yalnızca o cihazı etkiler, merkez arızası tüm ağı durdurur (tek hata noktası); kurulumu ve yönetimi kolay. Tam örgü: her cihaz diğer hepsine bağlı; çok güvenilir, çok pahalı. 10 cihaz: 10 · 9 / 2 = 45 bağlantı. Puanlama: dört topoloji 2'şer, hesap 2.
> İnternetin omurgası kısmi örgü yapısındadır; bir yol koparsa başka yol kullanılır.

? klasik
192.168.10.77/26 adresi için alt ağ maskesini, ağ adresini, yayın adresini, kullanılabilir host aralığını ve host sayısını bulunuz.
= /26 ⇒ maske 255.255.255.192. Son sekizlide blok boyutu 2⁶ = 64 ⇒ bloklar 0, 64, 128, 192; 77, 64–127 bloğundadır. Ağ adresi 192.168.10.64; yayın adresi 192.168.10.127; kullanılabilir 192.168.10.65 – 192.168.10.126; host sayısı 2⁶ − 2 = 62. Puanlama: maske 2, ağ 2, yayın 2, aralık 2, sayı 2. {{neden:  ¦ Ağ bitlerinden maskeyi ve kalan host bitlerinden blok boyutunu bul ¦ Blok boyutunun katlarını sıralayıp adresin düştüğü aralığı belirle}}
> Ağ adresi, IP adresinin maskeyle VE işlemidir: 77 AND 192 = 64.

? klasik
Bir kullanıcı tarayıcıya https://www.ornek.com yazdığında sayfanın görüntülenmesine kadar gerçekleşen temel adımları (DNS, TCP, TLS, HTTP) sırayla açıklayınız.
= (1) DNS: tarayıcı önbelleğe bakar, yoksa DNS sunucusuna sorup www.ornek.com'un IP adresini öğrenir. (2) TCP: sunucunun 443 portuna üçlü el sıkışmayla (SYN, SYN-ACK, ACK) bağlantı kurulur. (3) TLS: sertifika doğrulanır, oturum anahtarı belirlenir; sonraki trafik şifrelenir. (4) HTTP: tarayıcı GET / isteği gönderir; sunucu 200 OK ve HTML ile yanıt verir. (5) Tarayıcı HTML'deki CSS, JS, görüntüler için ek istekler yapar ve sayfayı çizer. Puanlama: her adım 2.
> Her adım en az bir gidiş-dönüş süresi (RTT) gerektirdiği için uzak sunucularda sayfa açılışı yavaşlar.

? klasik
Kapsülleme kavramını açıklayınız. Bir HTTP mesajı gönderilirken taşıma, ağ ve veri bağı katmanlarında eklenen başlıklarda bulunan en önemli bilgileri yazınız.
= Her katman üst katmandan aldığı veriyi değiştirmeden kendi başlığını ekleyerek alt katmana verir; alıcı tarafta her katman kendi başlığını okuyup çıkarır. Taşıma (TCP segmenti): kaynak ve hedef port (ör. 51234 → 443), sıra ve onay numaraları. Ağ (IP paketi): kaynak ve hedef IP adresi, TTL (yaşam süresi). Veri bağı (Ethernet çerçevesi): kaynak ve hedef MAC adresi, sonda hata denetimi (CRC). Puanlama: kavram 4, üç başlık 2'şer.
> Yönlendiriciler her adımda çerçeveyi açar, IP başlığına bakar ve yeni bir çerçeveyle iletir; IP adresleri uçtan uca değişmez, MAC adresleri her adımda değişir.

? klasik
1500 baytlık bir paket 100 Mbit/s hızındaki bir bağlantıda 2000 km uzağa gönderilmektedir (sinyal hızı 2 · 10⁸ m/s). İletim gecikmesini, yayılma gecikmesini ve toplam gecikmeyi (kuyruk ve işleme ihmal) hesaplayınız. Hangisi baskındır?
= İletim = L/R = 1500 · 8 / 10⁸ = 12.000 / 10⁸ = 1,2 · 10⁻⁴ s = 120 µs. Yayılma = d/v = 2 · 10⁶ / 2 · 10⁸ = 10⁻² s = 10 ms. Toplam ≈ 10,12 ms. Uzun mesafede yayılma gecikmesi baskındır; hızı artırmak yalnızca iletim gecikmesini azaltır. Puanlama: iletim 4, yayılma 4, yorum 2. {{neden: Paket boyutunu bite çevirip bağlantı hızına böl ¦ Mesafeyi metreye çevirip sinyal hızına böl}}
> Yayılma gecikmesi fizik yasalarıyla sınırlıdır; daha hızlı bağlantı onu düşürmez.

## orta

? coktan
192.168.1.100/25 ve 192.168.1.130/25 adresleri için hangisi doğrudur?
* Farklı ağlardadırlar; haberleşmek için yönlendirici gerekir
- Aynı ağdadırlar
- İkisi de yayın adresidir
- Biri ağ adresidir
- /25 geçersiz bir önektir
> Ağ adresleri .0 ve .128'dir.

? coktan
172.16.0.0/16 ağı 8 eşit alt ağa bölünürse yeni önek ve alt ağ başına host sayısı nedir?
- /18, 16.382
* /19, 8190
- /20, 4094
- /24, 254
- /19, 8192
> 3 bit ödünç alınır; 2¹³ − 2.

? coktan
50 host gerektiren bir bölüm için en küçük uygun önek hangisidir?
- /24
- /25
* /26
- /27
- /28
> /26 ⇒ 62 host; /27 ⇒ 30 yetersiz.

? coktan
1 MB'lık (10⁶ B) bir dosya 10 Mbit/s bağlantıyla yaklaşık kaç saniyede aktarılır (yalnızca iletim)?
- 0,1
- 1
- 8
* 0,8
- 10
> 8 · 10⁶ / 10⁷.

? coktan
Aynı yerel ağdaki bir cihazın IP adresinden MAC adresini bulan protokol hangisidir?
- DNS
- DHCP
- ICMP
- NAT
* ARP
> Address Resolution Protocol.

? dy
Bir cihazın IP adresi paket bir yönlendiriciden geçtiğinde (NAT yoksa) değişmez, ancak çerçevedeki MAC adresleri her adımda değişir.
= doğru
> IP uçtan uca, MAC yerel bağlantıya özgüdür.

? klasik
172.16.45.200/20 adresi için alt ağ maskesini, ağ ve yayın adreslerini, host sayısını bulunuz.
= /20 ⇒ maske 255.255.240.0 (üçüncü sekizlide 11110000 = 240). Üçüncü sekizlide blok boyutu 2⁴ = 16 ⇒ 0, 16, 32, 48 …; 45, 32–47 bloğundadır. Ağ: 172.16.32.0, yayın: 172.16.47.255, kullanılabilir: 172.16.32.1 – 172.16.47.254, host sayısı 2¹² − 2 = 4094. Puanlama: maske 2, ağ 3, yayın 3, host 2. {{neden:  ¦ İlk yirmi biti bir yaparak alt ağ maskesini oluştur ¦ Üçüncü sekizlide kalan host bitlerinden blok boyutunu bul ¦ Blok katlarını sıralayıp üçüncü sekizlinin düştüğü aralığı belirle ¦ Bloğun başını ağ, sonunu yayın adresi alıp host sayısını bul}}
> Önek 16 ile 24 arasındaysa hesap üçüncü sekizlide yapılır.

? klasik
192.168.5.0/24 ağı her birinde en az 50 host olan 4 eşit alt ağa bölünecektir. Yeni öneki, maskeyi ve her alt ağın ağ adresi, ilk–son kullanılabilir adres ve yayın adresini veriniz.
= 4 alt ağ ⇒ 2 bit ödünç ⇒ /26 (maske 255.255.255.192), her biri 62 host ≥ 50 ✓. Alt ağlar: (1) 192.168.5.0: .1 – .62, yayın .63. (2) 192.168.5.64: .65 – .126, yayın .127. (3) 192.168.5.128: .129 – .190, yayın .191. (4) 192.168.5.192: .193 – .254, yayın .255. Puanlama: önek ve maske 2, dört alt ağ 2'şer. {{neden:  ¦ Dört alt ağ için gereken bit sayısını logaritmayla bul ¦ Ödünç bitleri öneke ekleyip host koşulunu doğrula}}
> Ardışık alt ağlar blok boyutu (64) kadar artar.

? klasik
Bir şirketin üç bölümü sırasıyla 100, 50 ve 20 host gerektirmektedir. Şirkete 10.1.1.0/24 verilmiştir. Değişken uzunluklu alt ağ maskesi (VLSM) kullanarak, büyükten küçüğe atama yaparak her bölüm için ağ adresi/önek ve kullanılabilir aralığı belirleyiniz. Ne kadar adres boşta kalır?
= 100 host ⇒ /25 (126): 10.1.1.0/25, .1 – .126 (yayın .127). 50 host ⇒ /26 (62): 10.1.1.128/26, .129 – .190 (yayın .191). 20 host ⇒ /27 (30): 10.1.1.192/27, .193 – .222 (yayın .223). Boşta: 10.1.1.224/27 (32 adres). Puanlama: her bölüm 3, boş kısım 1.
> Büyük bloklar önce atanırsa adresler hizalı ve çakışmasız olur.

? klasik
Bir paket kaynak ile hedef arasında depola-ilet yöntemiyle çalışan iki yönlendiriciden (toplam 3 bağlantı) geçmektedir. Her bağlantı 10 Mbit/s, paket 1500 bayt, her bağlantının yayılma gecikmesi 1 ms'dir. Paketin uçtan uca gecikmesini hesaplayınız (kuyruk ve işleme ihmal).
= Her bağlantıda iletim = 12.000 bit / 10⁷ bit/s = 1,2 ms. Depola-ilet: her yönlendirici paketin tamamını aldıktan sonra iletir ⇒ 3 iletim = 3,6 ms. Yayılma: 3 · 1 ms = 3 ms. Toplam = 6,6 ms. Puanlama: tek iletim 3, toplam iletim 3, yayılma 2, toplam 2. {{neden: Tek bağlantı iletim gecikmesini bağlantı sayısıyla çarp ¦ Tek bağlantı yayılma gecikmesini bağlantı sayısıyla çarp}}
> N paket art arda gönderilirse toplam süre ≈ (N + 2) · L/R + yayılma olur (ardışık düzen etkisi).

? klasik
Bir kullanıcı ile sunucu arasında bağlantı hızları sırasıyla 100 Mbit/s (ev ağı), 20 Mbit/s (internet servis sağlayıcısı bağlantısı) ve 1 Gbit/s'dir (sunucu). 5 MB'lık bir dosyanın aktarımında darboğaz hangisidir? Yayılma gecikmesi toplam 40 ms ise aktarım süresini yaklaşık hesaplayınız.
= Verim en yavaş bağlantıyla sınırlıdır ⇒ darboğaz 20 Mbit/s. İletim ≈ 5 · 10⁶ · 8 / 2 · 10⁷ = 2 s. Toplam ≈ 2 + 0,04 = 2,04 s. Ev ağını 1 Gbit/s'ye yükseltmek bu süreyi değiştirmez; yalnızca servis sağlayıcı bağlantısını hızlandırmak süreyi azaltır. Puanlama: darboğaz 3, süre 5, yorum 2. {{neden:  ¦ Üç bağlantı hızı arasından en küçüğünü seç}}
> Büyük dosyalarda iletim, küçük isteklerde gecikme (RTT) baskındır.

? klasik
DHCP, DNS ve NAT'ın ev ağındaki rollerini açıklayınız. Bir evdeki 8 cihazın tek bir genel (public) IP adresiyle aynı anda internete nasıl çıkabildiğini anlatınız.
= DHCP: ağa katılan cihaza otomatik olarak IP adresi (ör. 192.168.1.x), maske, ağ geçidi ve DNS sunucusu bilgisi verir. DNS: alan adlarını IP adreslerine çevirir. NAT: yönlendirici, özel adresli cihazların giden paketlerinde kaynak adresi kendi genel IP'siyle (ve farklı bir port numarasıyla) değiştirir; gelen yanıtları tablodaki port eşlemesine göre doğru cihaza iletir. Böylece 8 cihaz tek genel IP'yi paylaşır; IPv4 adres yetersizliği de bu sayede hafifler. Puanlama: DHCP 2, DNS 2, NAT 3, 8 cihaz açıklaması 3.
> IPv6'nın 2¹²⁸ adres uzayı NAT ihtiyacını büyük ölçüde ortadan kaldırır.

## zor

? coktan
200.10.5.99/28 adresinin yayın adresi nedir?
* 200.10.5.111
- 200.10.5.255
- 200.10.5.103
- 200.10.5.127
- 200.10.5.96
> Blok 16: 96–111.

? coktan
100 Mbit/s bant genişliği ve 50 ms gidiş-dönüş süresi olan bir bağlantıda "yolda" olabilecek veri miktarı yaklaşık nedir?
- 50 KB
* 625 KB
- 125 KB
- 5 MB
- 50 MB
> 10⁸ · 0,05 = 5 · 10⁶ bit. {{neden: Bant genişliğini gidiş-dönüş süresiyle çarp}}

? coktan
10.20.30.40/12 adresinin ağ adresi nedir?
- 10.0.0.0
- 10.20.0.0
* 10.16.0.0
- 10.20.30.0
- 10.32.0.0
> İkinci sekizlide blok 16: 16–31.

? coktan
IPv6 adres uzayı IPv4'ün kaç katıdır?
- 4
- 2⁶⁴
- 2¹²⁸
* 2⁹⁶
- 96
> 2¹²⁸ / 2³².

? coktan
TCP'nin üçlü el sıkışmasındaki mesajların doğru sırası hangisidir?
- ACK, SYN, SYN-ACK
- SYN, ACK, FIN
- SYN-ACK, SYN, ACK
- FIN, ACK, SYN
* SYN, SYN-ACK, ACK
> İstemci SYN gönderir, sunucu SYN-ACK ile yanıtlar, istemci ACK ile onaylar.

? dy
Bir /31 veya /32 önekli ağ, klasik kurala (2^(32−n) − 2) göre kullanılabilir host içermez.
= doğru
> /31 ⇒ 0, /32 ⇒ −1; (pratikte /31 noktadan noktaya bağlantılarda özel olarak kullanılır).

? klasik
Bir istemci 10 Mbit/s bağlantıyla 5000 km uzaktaki sunucudan (sinyal hızı 2 · 10⁸ m/s) 1 KB'lık bir dosyayı ve 100 MB'lık bir dosyayı indirmektedir. TCP bağlantı kurulumu bir gidiş-dönüş, istek-yanıt bir gidiş-dönüş sürer. Her dosya için toplam süreyi yaklaşık hesaplayınız ve hangi gecikmenin baskın olduğunu yorumlayınız.
= Tek yön yayılma = 5 · 10⁶ / 2 · 10⁸ = 25 ms ⇒ RTT = 50 ms; 2 RTT = 100 ms. 1 KB: iletim = 8000 / 10⁷ = 0,8 ms ⇒ toplam ≈ 100,8 ms (gecikme baskın). 100 MB: iletim = 8 · 10⁸ / 10⁷ = 80 s ⇒ toplam ≈ 80,1 s (bant genişliği baskın). Küçük dosyalarda hızı artırmak işe yaramaz, gecikme (mesafe, RTT sayısı) azaltılmalıdır; büyük dosyalarda bant genişliği belirleyicidir. Puanlama: RTT 2, iki süre 3 + 3, yorum 2. {{neden: Mesafeyi metreye çevirip sinyal hızına böl ¦ Gidiş-dönüş için tek yön yayılmayı ikiyle çarp ¦ Bağlantı kurulumu ve istek-yanıt için RTT değerini ikiyle çarp ¦ Dosya boyutunu bite çevirip bağlantı hızına böl ¦ İletim süresini iki RTT gecikmesine ekle ¦ Büyük dosyayı bite çevirip bağlantı hızına böl ¦ İletim süresini iki RTT gecikmesine ekle}}
> İçerik dağıtım ağları (CDN), sunucuyu kullanıcıya yaklaştırarak RTT'yi azaltır.

? klasik
Bir IP adresinin ağ adresini bulmak için kullanılan VE (AND) işlemini açıklayınız. 10.20.30.40/12 ve 200.10.5.99/28 için ağ ve yayın adreslerini ikili işlemle gösteriniz.
= Ağ adresi = IP AND maske; yayın = ağ adresi OR (maskenin tersi). /12: maske 255.240.0.0; ikinci sekizli 20 = 00010100 AND 11110000 = 00010000 = 16 ⇒ ağ 10.16.0.0; yayın: 16 OR 00001111 = 31 ve kalan sekizliler 255 ⇒ 10.31.255.255. /28: maske 255.255.255.240; 99 = 01100011 AND 11110000 = 01100000 = 96 ⇒ ağ 200.10.5.96; yayın 96 OR 15 = 111 ⇒ 200.10.5.111 (host 14). Puanlama: kural 2, /12 4, /28 4. {{neden: Ağ adresiyle maskenin tersini OR işlemine sok ¦ İkinci adresin son sekizlisini maskeyle AND işlemine sok ¦ Bulunan ağ adresini maskenin tersiyle OR işlemine sok ¦ }}
> Yönlendiriciler bu VE işlemini her pakette donanımda yapar.

? klasik
Bir üniversite kampüsünde 6 fakülte vardır; her fakülte en fazla 1000 cihaz barındıracaktır. 172.20.0.0/16 adres bloğu eşit alt ağlara bölünecektir. Uygun öneki, alt ağ başına host sayısını, oluşturulabilecek alt ağ sayısını ve ilk üç alt ağın adreslerini bulunuz.
= 1000 host ⇒ 2¹⁰ − 2 = 1022 ≥ 1000 ⇒ host kısmı 10 bit ⇒ /22. Alt ağ sayısı 2^(22 − 16) = 64 (6 fakülteye fazlasıyla yeter). Blok boyutu üçüncü sekizlide 2² = 4 ⇒ 172.20.0.0/22 (.0.1 – .3.254), 172.20.4.0/22 (.4.1 – .7.254), 172.20.8.0/22 (.8.1 – .11.254). Puanlama: önek 3, host sayısı 2, alt ağ sayısı 2, adresler 3. {{neden:  ¦ Gerekli host sayısını karşılayan en küçük ikinin kuvvetini seç ¦  ¦ Host bitlerini otuz ikiden çıkarıp ödünç bitlerle alt ağları say ¦ Üçüncü sekizlide kalan host bitlerinden artış adımını bul ¦ Üçüncü sekizliyi blok boyutu kadar artırarak ilk alt ağları yaz}}
> Fakülte sayısına göre değil host gereksinimine göre önek seçmek büyüme payı bırakır.

? klasik
Ses görüşmesi uygulaması 20 ms'de bir 160 baytlık ses verisi göndermektedir. Her pakete 12 B RTP, 8 B UDP ve 20 B IP başlığı eklenir. (a) Paket boyutunu ve gereken bit hızını bulunuz. (b) Başlıkların ek yükü yüzde kaçtır? (c) Aynı veri TCP ile (20 B başlık) gönderilseydi paket boyutu ne olurdu ve gerçek zamanlı ses için neden UDP tercih edilir?
= (a) 160 + 12 + 8 + 20 = 200 B; saniyede 50 paket ⇒ 200 · 8 · 50 = 80.000 bit/s = 80 kbit/s (veri kısmı 64 kbit/s). (b) 40 / 200 = %20. (c) 160 + 12 + 20 + 20 = 212 B. TCP kayıp paketi yeniden gönderir ve sırayı bekletir; geç gelen ses verisi işe yaramaz ve gecikme/takılma yaratır. UDP gecikmeyi düşük tutar, kayıp küçük bir ses bozulmasına neden olur. Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Veri ve başlıkları topla, bir saniyeyi paket aralığına böl ¦ Paket boyutunu bite çevirip saniyedeki paket sayısıyla çarp ¦ Toplam başlık boyutunu paket boyutuna böl}}
> Ethernet çerçeve başlıkları da eklenince gerçek bant ihtiyacı daha da artar.

? klasik
Bir ağ yöneticisi 192.168.1.0/24 ağındaki bir bilgisayara 192.168.1.255 adresini, bir başkasına 192.168.1.0 adresini atamak istemektedir. Bu atamaların neden hatalı olduğunu açıklayınız. Ayrıca 127.0.0.1, 10.5.5.5 ve 8.8.8.8 adreslerinin özelliklerini belirtiniz.
= /24 ağında 192.168.1.0 ağ adresidir (ağın kendisini tanımlar), 192.168.1.255 yayın adresidir (ağdaki tüm cihazlara gider); ikisi de bir cihaza atanamaz. Kullanılabilir aralık .1 – .254'tür. 127.0.0.1: geri döngü (loopback), cihazın kendisi; ağa çıkmaz. 10.5.5.5: özel adres (10.0.0.0/8); internette yönlendirilmez, NAT gerekir. 8.8.8.8: genel (public) adres; internetten erişilebilir (bilinen bir genel DNS sunucusu). Puanlama: iki hata 3 + 3, üç adres 4.
> Özel adres blokları: 10/8, 172.16/12, 192.168/16.

## orta

? klasik
Aşağıdaki HTTP durumlarında sunucunun döndürmesi beklenen durum kodunu ve sınıfını (2xx, 3xx, 4xx, 5xx) belirtiniz: (a) sayfa başarıyla gönderildi, (b) istenen sayfa sunucuda yok, (c) sayfa kalıcı olarak yeni bir adrese taşındı, (d) giriş yapmadan yetki gerektiren sayfa istendi, (e) sunucudaki programda bir hata oluştu. GET ile POST yöntemlerinin farkını da açıklayınız.
= (a) 200 OK (2xx başarı). (b) 404 Not Found (4xx istemci hatası). (c) 301 Moved Permanently (3xx yönlendirme). (d) 401 Unauthorized (4xx; yetkisi olmayan oturum için 403 Forbidden). (e) 500 Internal Server Error (5xx sunucu hatası). GET veri ister, parametreler adreste (URL) görünür, tekrar edilmesi güvenlidir; POST sunucuya veri gönderir (form, dosya), veri istek gövdesinde taşınır, kaynak oluşturma gibi yan etkileri olabilir. Puanlama: beş kod 1,5'er, GET/POST 2,5.
> 4xx hatalarında sorun isteğin kendisinde, 5xx hatalarında sunucudadır.

## zor

? klasik
Bir kurumun yönlendiricileri arasında 20 adet noktadan noktaya bağlantı vardır; her bağlantıda yalnızca 2 cihaz (iki uç) adres alacaktır. 10.0.0.0/24 bloğundan bu bağlantılara adres vermek için en uygun öneki bulunuz. Bu blokta kaç bağlantı adreslenebilir? İlk iki bağlantının ağ, uç ve yayın adreslerini yazınız. /24 yerine her bağlantıya /24 verilseydi kaç adres boşa giderdi?
= 2 host ⇒ 2² − 2 = 2 ⇒ /30. /24 içinde 2^(30 − 24) = 64 adet /30 ⇒ 20 bağlantı için yeterli. 1. bağlantı: ağ 10.0.0.0, uçlar .1 ve .2, yayın .3. 2. bağlantı: ağ 10.0.0.4, uçlar .5 ve .6, yayın .7. Her bağlantıya /24 verilseydi bağlantı başına 254 − 2 = 252 kullanılabilir adres boşa gider ⇒ 20 · 252 = 5040 adres israf olurdu. Puanlama: önek 3, bağlantı sayısı 2, adresler 3, israf 2. {{neden:  ¦ İki uç için gereken en küçük host bitini belirle ¦ Ödünç alınan bit sayısıyla oluşturulabilecek alt ağları say ¦  ¦ Bağlantı başına boşa giden adresi bağlantı sayısıyla çarp}}
> Bu tür bağlantılarda modern ağlar /31 de kullanır (RFC 3021).
