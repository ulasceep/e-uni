# Bilgisayar Ağları ve İnternete Giriş

Tarayıcıya www.euni.com.tr yazdığınızda saniyenin onda birinde neler olur? Ad bir IP adresine çevrilir, bir TCP bağlantısı kurulur, HTTP
isteği paketlere bölünüp yönlendiricilerden geçerek sunucuya ulaşır. Bu hafta ağ türlerini ve topolojileri, **OSI ve TCP/IP**
katmanlarını, **IP adresleme ve alt ağ** hesaplarını, temel protokolleri ve **gecikme/aktarım süresi** hesaplarını öğreniyoruz.

## 1. Ağ türleri ve topolojiler

| Tür | Kapsam | Örnek |
|---|---|---|
| PAN | Birkaç metre | Bluetooth kulaklık |
| LAN | Bina, kampüs | Okul ağı, ev Wi-Fi |
| MAN | Şehir | Belediye fiber ağı |
| WAN | Ülke, dünya | İnternet |

**Topolojiler**: **yol (bus)** (tek kablo; kablo koparsa ağ çöker), **halka (ring)**, **yıldız (star)** (merkezde anahtar; günümüz
LAN'larının çoğu, merkez arızası tek hata noktası), **örgü (mesh)** (tam örgüde n cihaz için n(n − 1)/2 bağlantı; çok güvenilir, pahalı),
**ağaç**.

**Cihazlar**: **anahtar (switch)** aynı ağdaki cihazları MAC adresine göre bağlar (2. katman); **yönlendirici (router)** farklı ağlar
arasında IP adresine göre yol bulur (3. katman); erişim noktası kablosuz bağlantı sağlar.

## 2. Katmanlı mimari

| OSI | Görev | TCP/IP | Protokol/örnek | Veri birimi |
|---|---|---|---|---|
| 7 Uygulama | Kullanıcı hizmetleri | Uygulama | HTTP, DNS, SMTP, FTP | Mesaj |
| 6 Sunum | Kodlama, şifreleme, sıkıştırma | Uygulama | TLS, JPEG | |
| 5 Oturum | Oturum açma/kapatma | Uygulama | | |
| 4 Taşıma | Uçtan uca iletim, port | Taşıma | **TCP**, **UDP** | Segment |
| 3 Ağ | Mantıksal adres, yönlendirme | İnternet | **IP**, ICMP | Paket |
| 2 Veri bağı | Komşu düğümler, MAC, hata sezme | Ağ erişimi | Ethernet, Wi-Fi | Çerçeve |
| 1 Fiziksel | Bitlerin sinyal olarak iletimi | Ağ erişimi | Kablo, radyo | Bit |

**Kapsülleme**: gönderici her katmanda başlık ekler (HTTP verisi → TCP segmenti → IP paketi → Ethernet çerçevesi); alıcı tersine açar.

**TCP – UDP**: TCP bağlantılı, güvenilir (sıra, onay, yeniden gönderim, üçlü el sıkışma SYN / SYN-ACK / ACK), web ve e-posta.
UDP bağlantısız, hızlı, garanti yok; canlı yayın, oyun, DNS sorguları.

**Port numaraları**: HTTP 80, HTTPS 443, DNS 53, SMTP 25, SSH 22, FTP 21.

## 3. IP adresleme ve alt ağ

**IPv4**: 32 bit, dört onlu sekizli (192.168.10.77) ⇒ 2³² ≈ 4,3 milyar adres. **IPv6**: 128 bit ⇒ 2¹²⁸ ≈ 3,4 · 10³⁸. {{neden:  ¦ Toplam bit sayısı kadar ikinin kuvvetini alarak adres uzayını belirle ¦  ¦ Bit sayısını ikinin üssü yaparak toplam adres sayısını elde et}}

**CIDR /n**: ilk n bit ağ, kalan 32 − n bit ana bilgisayar (host). Kullanılabilir host sayısı **2^(32 − n) − 2** (ağ adresi ve yayın adresi
çıkarılır).

| Önek | Maske | Host |
|---|---|---|
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |

**Örnek**: 192.168.10.77/26. Blok boyutu 2⁶ = 64 ⇒ bloklar 0, 64, 128, 192. 77 ⇒ 64'lük blokta.
Ağ adresi **192.168.10.64**, yayın **192.168.10.127**, kullanılabilir **.65 – .126** (62 host). {{neden: Kalan host bitlerinin sayısı kadar ikinin kuvvetiyle blok boyutunu belirle ¦ Sıfırdan başlayıp blok boyutu kadar artırarak alt ağ sınırlarını listele ¦ Verilen son sekizlinin düştüğü alt ağ aralığını belirle}}

**Alt ağlara bölme**: 172.16.0.0/16 ağını 8 alt ağa bölmek için 3 bit ödünç alınır ⇒ /19; her biri 2¹³ − 2 = 8190 host
(172.16.0.0, 172.16.32.0, 172.16.64.0, …). {{neden: Alt ağ sayısının ikilik logaritması kadar biti ağ önekine ekle ¦ Yeni öneki yaz, kalan host adreslerinden ağ ve yayın adreslerini çıkar}}

İki cihaz ancak **aynı ağ adresine** sahipse yönlendiricisiz doğrudan haberleşir: 192.168.1.100/25 (ağ .0) ile 192.168.1.130/25 (ağ .128) farklı ağlardadır.

**Özel adresler**: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 (internete NAT ile çıkar). 127.0.0.1: kendi bilgisayarı (loopback).

## 4. DNS ve HTTP

- **DNS**: alan adını IP adresine çevirir (www.ornek.com → 93.184.216.34); hiyerarşik: kök → .com/.tr → yetkili sunucu. Sonuçlar önbelleğe alınır.
- **HTTP**: istemci–sunucu, istek (GET, POST) / yanıt (200 OK, 404 Not Found, 500 Server Error). **HTTPS** = HTTP + TLS şifreleme.
- **DHCP**: cihaza otomatik IP verir. **ARP**: IP adresinden MAC adresini bulur.

## 5. Bant genişliği ve gecikme

- **İletim (aktarım) gecikmesi** = L / R (paket boyutu / bağlantı hızı). 1500 B, 100 Mbit/s ⇒ 12.000 / 10⁸ = **120 µs**. {{neden:  ¦ Paket boyutunu bite çevirip bağlantı hızına böl}}
- **Yayılma gecikmesi** = d / v (mesafe / sinyal hızı ≈ 2 · 10⁸ m/s). 2000 km ⇒ **10 ms**. {{neden:  ¦ Mesafeyi metreye çevirip sinyal yayılma hızına böl}}
- **Toplam** ≈ iletim + yayılma + kuyruk + işleme. Depola-ilet ile k bağlantıdan geçen paket: k · L/R + toplam yayılma.
- **Dosya aktarımı**: 1 MB, 10 Mbit/s ⇒ 8 · 10⁶ / 10⁷ = **0,8 s**. {{neden:  ¦ Dosya boyutunu bite çevirip bağlantı hızına böl}}
- **Verim (throughput)**: yol üzerindeki en yavaş bağlantı (darboğaz) belirler.
- **Bant genişliği × gecikme**: 100 Mbit/s × 50 ms = 5 Mbit = 625 KB "yolda" veri.

## Sınavda nasıl çıkar?

- OSI ve TCP/IP katmanları; protokol–katman eşleştirme; kapsülleme.
- TCP ile UDP karşılaştırması; port numaraları.
- Verilen IP/önek için ağ adresi, yayın adresi, host aralığı; alt ağlara bölme; aynı ağda mı?
- İletim ve yayılma gecikmesi, dosya aktarım süresi hesapları.
