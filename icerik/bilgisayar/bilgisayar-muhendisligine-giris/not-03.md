# Donanımın Temel Bileşenleri

Bir bilgisayarın içinde ne var ve bir program nasıl çalışıyor? Bu hafta **von Neumann mimarisini**, işlemcinin iç yapısını (ALU, kontrol
birimi, saklayıcılar), **getir-çöz-yürüt** döngüsünü, **bellek hiyerarşisini**, giriş/çıkış birimlerini ve veri yollarını öğreniyoruz.
Ayrıca performansı sayısal olarak değerlendirmek için **CPU zamanı**, **ortalama bellek erişim süresi** ve **Amdahl yasası**
hesaplarını yapıyoruz.

## 1. von Neumann mimarisi

Beş temel birim: **giriş**, **çıkış**, **bellek**, **aritmetik-mantık birimi (ALU)**, **kontrol birimi** (son ikisi işlemciyi oluşturur).

**Depolanmış program**: komutlar ve veriler **aynı bellekte**, ikili sayılar olarak saklanır; işlemci komutları sırayla bellekten getirir.

- **von Neumann darboğazı**: komut ve veri aynı yoldan (veri yolu) taşındığı için işlemci bellek hızına takılır.
- **Harvard mimarisi**: komut ve veri için **ayrı** bellek ve yollar (mikrodenetleyiciler, DSP'ler; modern işlemcilerde ayrı komut/veri
  önbellekleri).

## 2. İşlemci (CPU)

| Bileşen | Görevi |
|---|---|
| **ALU** | Aritmetik (toplama, çıkarma) ve mantık (AND, OR, karşılaştırma) işlemleri |
| **Kontrol birimi** | Komutu çözer, diğer birimlere denetim sinyalleri üretir |
| **Saklayıcılar (register)** | İşlemci içindeki en hızlı küçük bellek |
| **PC (program sayacı)** | Sıradaki komutun adresi |
| **IR (komut saklayıcısı)** | O an çalışan komut |
| **MAR / MDR** | Bellek adres / veri saklayıcısı |
| **Saat (clock)** | İşlemleri eşzamanlar; frekans (Hz) |

## 3. Getir-çöz-yürüt döngüsü

1. **Getir (fetch)**: MAR ← PC; bellekten komut okunur, IR ← komut; PC ← PC + 1 (komut uzunluğu kadar).
2. **Çöz (decode)**: kontrol birimi komutun ne olduğunu ve işlenenlerini belirler.
3. **Yürüt (execute)**: ALU işlemi yapar veya bellek okuma/yazma ya da dallanma (PC'nin değiştirilmesi) gerçekleşir.
4. (Gerekirse sonucu saklayıcıya/belleğe yaz.) Döngü tekrarlanır.

**Örnek** (basit makine): `LOAD R1, 100` (100 adresindeki değeri R1'e yükle), `ADD R1, R2`, `STORE R1, 104`.

## 4. Performans

**CPU zamanı = Komut sayısı × CPI / Saat frekansı** (CPI: komut başına ortalama saat çevrimi).

Örnek: 2 · 10⁹ komut, CPI = 1,5, 3 GHz ⇒ 2·10⁹ · 1,5 / 3·10⁹ = **1 s**. {{neden:  ¦ Komut sayısıyla CPI çarpımını saat frekansına böl}}

- **MIPS** = f/(CPI · 10⁶): 3 GHz, CPI 1,5 ⇒ 2000 MIPS. (Farklı komut kümelerini karşılaştırmada yanıltıcıdır.) {{neden:  ¦ Saat frekansını CPI ve milyon ölçeği çarpımına böl}}
- **Amdahl yasası**: programın p kesri s kat hızlandırılırsa toplam hızlanma **S = 1/((1 − p) + p/s)**.
  p = 0,4, s = 4 ⇒ S = 1/(0,6 + 0,1) ≈ 1,43. Hızlandırılamayan kısım toplam kazancı sınırlar. {{neden:  ¦  ¦ Amdahl yasasında seri pay ile hızlandırılmış paralel payı toplayıp tersini al}}

## 5. Bellek hiyerarşisi

| Düzey | Tipik boyut | Erişim süresi | Uçucu mu? |
|---|---|---|---|
| Saklayıcılar | ~1 KB | < 1 ns | Evet |
| Önbellek L1/L2/L3 (SRAM) | KB – onlarca MB | 1 – 20 ns | Evet |
| Ana bellek (DRAM) | GB | 50 – 100 ns | Evet |
| SSD | yüzlerce GB – TB | ~10 – 100 µs | Hayır |
| Sabit disk (HDD) | TB | ~5 – 10 ms | Hayır |

Yukarı çıktıkça **hız ve bit başı maliyet artar**, kapasite azalır.

**Yerellik (locality)**: programlar kısa sürede aynı veriye (zamansal) ve yakın adreslere (uzamsal) tekrar erişir ⇒ önbellek işe yarar.

**Ortalama bellek erişim süresi**: **AMAT = isabet süresi + ıska oranı × ıska cezası**.
Örnek: 1 ns isabet, %5 ıska, 100 ns ceza ⇒ AMAT = 1 + 5 = **6 ns**. Iska oranı %2'ye inerse 3 ns. {{neden:  ¦ Iska oranıyla ıska cezasını çarpıp isabet süresine ekle}}

## 6. Adresleme ve veri yolları

- **Adres yolu** n bit ⇒ **2ⁿ** adreslenebilir konum. 16 bit ⇒ 65.536 (64 KiB, bayt adreslemeli); 32 bit ⇒ 4 GiB.
- **Veri yolu** genişliği: bir seferde aktarılan bit sayısı.
- **Bant genişliği** = (veri yolu genişliği / 8) × frekans. 64 bit, 100 MHz ⇒ 8 B × 10⁸ /s = **800 MB/s**. {{neden:  ¦ Veri yolu genişliğini bayta çevirip saat frekansıyla çarp}}
- **Kontrol yolu**: okuma/yazma, kesme sinyalleri.

## 7. Giriş/çıkış ve depolama

- Giriş: klavye, fare, algılayıcı; çıkış: ekran, yazıcı, eyleyici.
- G/Ç yöntemleri: **yoklama** (polling), **kesme** (interrupt), **DMA** (işlemciyi meşgul etmeden doğrudan bellek aktarımı).
- **HDD erişim süresi** = arama süresi + dönme gecikmesi + aktarım. 7200 dev/dk ⇒ bir tur 8,33 ms, ortalama dönme gecikmesi ≈ **4,17 ms**. {{neden:  ¦ Dakikadaki devirden tam tur süresini bulup yarısını ortalama gecikme al}}

## Sınavda nasıl çıkar?

- von Neumann bileşenleri ve depolanmış program kavramı; Harvard ile farkı.
- Getir-çöz-yürüt döngüsünde PC, IR, MAR, MDR'nin rolleri.
- CPU zamanı, CPI, MIPS ve Amdahl hesapları.
- Bellek hiyerarşisi karşılaştırması, AMAT hesabı.
- Adres yolu genişliği – bellek boyutu, bant genişliği hesabı.
