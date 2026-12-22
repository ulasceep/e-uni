# Bilgisayarın Tarihçesi

Bugünkü bilgisayarlar birkaç yüzyıllık fikirlerin ve buluşların üzerine kurulmuştur: mekanik hesap makineleri, delikli kartlar,
Babbage'ın programlanabilir makine tasarımı, Boole cebri, Turing'in hesaplanabilirlik kuramı, vakum tüpleri, transistör, tümleşik devre
ve mikroişlemci. Bu hafta bu gelişmeleri **kronolojik olarak** ve "hangi fikir neyi mümkün kıldı" sorusuyla inceliyor; ayrıca
**fark yöntemi**, **Turing makinesi** ve **Moore yasası** üzerine hesaplar yapıyoruz.

## 1. Mekanik dönem

| Yıl | Gelişme | Önemi |
|---|---|---|
| Antik çağ | Abaküs | Konumsal sayma aracı |
| 1642 | Pascal'ın hesap makinesi (Pascaline) | Mekanik toplama-çıkarma |
| 1670'ler | Leibniz'in hesap makinesi | Çarpma-bölme; Leibniz ikili sayı sistemini de inceledi |
| 1804 | Jacquard dokuma tezgâhı | **Delikli kartlarla** desen "programlama" |
| 1820'ler | Babbage – Fark Makinesi | Polinom tablolarını **fark yöntemiyle** hesaplama |
| 1837 | Babbage – Analitik Makine (tasarım) | Aritmetik birim (mill), bellek (store), delikli kartla program — modern bilgisayarın kavramsal atası |
| 1843 | Ada Lovelace'ın notları | Analitik Makine için Bernoulli sayılarını hesaplayan algoritma — **ilk programcı** olarak anılır |
| 1854 | George Boole – Boole cebri | Mantığın cebirsel ifadesi |
| 1890 | Hollerith – delikli kart tabulatörü | ABD nüfus sayımı; şirketi daha sonra IBM'in temeli oldu |

**Fark yöntemi** (Babbage'ın Fark Makinesi'nin ilkesi): n. dereceden bir polinomun eşit aralıklı değerlerinin n. farkları sabittir;
bu yüzden tablo yalnızca **toplama** işlemiyle üretilebilir.
Örnek: p(x) = x² + x + 41 ⇒ değerler 41, 43, 47, 53, 61, … birinci farklar 2, 4, 6, 8, … ikinci farklar hep 2.
Sonraki değer: 61 + (8 + 2) = 71. {{neden:  ¦ Sabit ikinci farkı son birinci farka ekleyip sonraki polinom değerini üret}}

## 2. Kuramsal temeller

- **1936 – Alan Turing**, "Turing makinesi": sonsuz bir şerit, okuma-yazma kafası, sonlu durumlar kümesi ve geçiş kuralları.
  Her algoritmanın bir Turing makinesiyle ifade edilebileceği fikri (**Church–Turing tezi**); bazı problemlerin hiçbir algoritmayla
  çözülemeyeceğinin ispatı (**durma problemi**).
- **1937 – Claude Shannon**: Boole cebrinin elektrik anahtarlama devrelerine uygulanabileceğini gösterdi (sayısal devre tasarımının temeli).
- **1945 – John von Neumann**, EDVAC raporu: **depolanmış program** kavramı — program da veri gibi bellekte saklanır (3. hafta).
- **1950 – Turing testi**: makinelerin "düşünüp düşünemeyeceği" sorusuna davranışsal ölçüt.

**Turing makinesi örneği** (ikili sayıya 1 ekleme): kafa en sağdaki bitten başlar; 1 okursa 0 yazıp sola gider, 0 veya boşluk okursa 1
yazıp durur. 1011 → 1100; 111 → 1000.

## 3. Elektronik bilgisayar kuşakları

| Kuşak | Yaklaşık dönem | Teknoloji | Örnek |
|---|---|---|---|
| 1. | 1940'lar – 1950'ler | **Vakum tüpü** | ENIAC (1945–46, ~18.000 tüp), Colossus (1943–44, şifre çözme) |
| 2. | 1950'ler – 1960'lar | **Transistör** (1947, Bell Labs) | Daha küçük, güvenilir, az güç; FORTRAN, COBOL |
| 3. | 1960'lar – 1970'ler | **Tümleşik devre** (1958–59, Kilby ve Noyce) | İşletim sistemleri, terminaller |
| 4. | 1971 – | **Mikroişlemci** (Intel 4004, 1971, ~2300 transistör) | Kişisel bilgisayar (IBM PC, 1981) |
| 5. (tartışmalı) | 1980'ler – | Paralel işlem, yapay zekâ, çok çekirdek | Akıllı telefonlar, bulut |

> 💡 Erken dönemde **Konrad Zuse**'nin Z3'ü (1941) elektromekanik, programlanabilir bir bilgisayar olarak anılır.

## 4. Ağlar ve internet

- **1969 – ARPANET** (internetin atası). **1983** – TCP/IP'ye geçiş.
- **1989–1991 – World Wide Web**: Tim Berners-Lee (CERN); HTML, HTTP, URL.
- Türkiye'de ilk bilgisayar: **1960**, Karayolları Genel Müdürlüğü'ne kurulan **IBM 650**; Türkiye'nin internete ilk bağlantısı **1993**.

## 5. Moore yasası

**Gordon Moore** (1965; 1975'te güncelledi): bir yongadaki transistör sayısı yaklaşık **iki yılda bir iki katına** çıkar.

**N(t) = N₀ · 2^{(t − t₀)/2}**. {{neden: -}}

Örnek: Intel 4004 (1971) ~2300 transistör ⇒ 2021'de 2300 · 2²⁵ ≈ **7,7 · 10¹⁰** (77 milyar) — gerçek en büyük yongaların mertebesiyle
uyumlu. 1 milyar transistöre ulaşma: 2 · log₂(10⁹/2300) ≈ 37,5 yıl ⇒ yaklaşık 2008. {{neden:  ¦ Geçen süreyi iki yıllık dönemlere bölüp Moore yasasında yerine koy ¦ Üstel denklemi t için çözmek üzere ikilik logaritma al ¦ Bulunan süreyi başlangıç yılına ekle}}

> ⚠️ Moore yasası bir doğa yasası değil, sektörel bir gözlem ve yol haritasıdır; fiziksel sınırlar nedeniyle son yıllarda yavaşlamıştır.

## Sınavda nasıl çıkar?

- Önemli kişi/buluş eşleştirmeleri (Babbage, Lovelace, Boole, Turing, von Neumann, Shannon).
- Bilgisayar kuşakları ve teknolojileri.
- Fark yöntemiyle tablo üretme; basit Turing makinesi izleme.
- Moore yasasıyla büyüme hesabı.
