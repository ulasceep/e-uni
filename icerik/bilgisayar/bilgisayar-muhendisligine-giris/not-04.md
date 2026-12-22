# Sayı Sistemleri ve Dönüşümler

Bilgisayar her şeyi 0 ve 1 ile saklar ve işler. Bir bilgisayar mühendisi ikili, sekizli ve onaltılı sistemler arasında rahatça geçiş
yapabilmeli, "500 GB'lık disk neden 465 GB görünüyor?" veya "100 Mbit/s bağlantıyla 2 GB'lık dosya ne kadar sürede iner?" gibi
soruları hesaplayabilmelidir. Bu hafta konumsal sayı sistemlerini, taban dönüşümlerini (kesirli sayılar dahil) ve bilgi miktarı
birimlerini işliyoruz.

## 1. Konumsal sayı sistemleri

r tabanında (dₙ₋₁…d₁d₀.d₋₁d₋₂…)ᵣ = Σ dᵢ · rⁱ, 0 ≤ dᵢ ≤ r − 1.

| Taban | Ad | Rakamlar | Kullanım |
|---|---|---|---|
| 2 | İkili | 0, 1 | Donanım |
| 8 | Sekizli | 0–7 | Unix dosya izinleri (chmod 755) |
| 10 | Onlu | 0–9 | İnsan |
| 16 | Onaltılı | 0–9, A–F | Bellek adresleri, renk kodları (#FF8800) |

## 2. Dönüşümler

**r tabanından onluya**: basamak değerleri toplanır.
- (11001101)₂ = 128 + 64 + 8 + 4 + 1 = **205**. (7F3)₁₆ = 7 · 256 + 15 · 16 + 3 = **2035**. (357)₈ = 3 · 64 + 5 · 8 + 7 = **239**. {{neden: İkili basamak değerlerini iki tabanının kuvvetleriyle çarpıp topla ¦ Onaltılı rakamları onaltının kuvvetleriyle çarpıp topla ¦ Sekizli rakamları sekizin kuvvetleriyle çarpıp topla}}

**Onludan r tabanına (tam kısım)**: ardışık bölme, kalanlar sondan başa.
200 → 100 k0 → 50 k0 → 25 k0 → 12 k1 → 6 k0 → 3 k0 → 1 k1 → 0 k1 ⇒ **(11001000)₂** = (310)₈ = (C8)₁₆. {{neden: Sayıyı sıfır olana kadar art arda ikiye bölüp kalanları kaydet ¦ Kalanları sondan başa yazıp üçlü ve dörtlü gruplayarak taban dönüştür}}

**Kesirli kısım**: ardışık çarpma, tam kısımlar baştan sona.
0,625 × 2 = 1,25 → 1; 0,25 × 2 = 0,5 → 0; 0,5 × 2 = 1 → 1 ⇒ (0,101)₂.
0,1 → (0,000110011…)₂ **sonsuz tekrarlı** ⇒ bilgisayarda 0,1 tam olarak saklanamaz (0.1 + 0.2 ≠ 0.3). {{neden: Kesirli kısmı ikiyle çarpıp oluşan tam kısmı bit olarak ayır ¦ Kalan kesirli kısmı tekrar ikiyle çarpıp tam kısmı kaydet ¦ Son kesirli kısmı ikiyle çarpıp tam kısmı al ¦ Elde edilen tam kısımları baştan sona sırala ¦ Ardışık ikiyle çarpma işlemi kendini yinelediği için devirli ikili kesir oluşur ¦ Sonlu bit sayısı yüzünden devirli kesir yuvarlanır}}

**İkili ↔ onaltılı/sekizli**: 4'lü / 3'lü gruplama. (101101111010)₂ = 1011 0111 1010 = **(B7A)₁₆**. {{neden: İkili sayıyı sağdan sola dörtlü gruplara ayırıp onaltılı karşılıklarını yaz}}

## 3. Bilgi miktarı birimleri

- **bit** (b): 0 veya 1. **bayt** (B) = 8 bit. **nibble** = 4 bit = bir onaltılı basamak.
- n bit ile **2ⁿ** farklı değer: 8 bit → 256, 16 bit → 65.536, 32 bit → ~4,3 milyar.
- N farklı değeri kodlamak için gereken en az bit: **⌈log₂ N⌉**. 26 harf → 5 bit; 1000 öğrenci numarası → 10 bit.

**Ondalık (SI) ve ikili (IEC) önekler**:

| SI | Değer | IEC | Değer |
|---|---|---|---|
| kB | 10³ | KiB | 2¹⁰ = 1024 |
| MB | 10⁶ | MiB | 2²⁰ |
| GB | 10⁹ | GiB | 2³⁰ |
| TB | 10¹² | TiB | 2⁴⁰ |

> 💡 Disk üreticileri SI (500 GB = 500 · 10⁹ B), işletim sistemleri çoğu zaman ikili birim kullanır:
> 500 · 10⁹ / 2³⁰ ≈ **465,7 GiB** — disk "eksik" değildir.

**Veri hızı**: ağ hızları **bit/s** ile verilir (100 Mbit/s = 12,5 MB/s).
2 GiB dosya, 100 Mbit/s: 2 · 2³⁰ · 8 bit / 10⁸ bit/s ≈ **171,8 s** (~2,9 dk).

## 4. Pratik hesaplar

- Ekran görüntüsü 1920 × 1080, piksel başına 24 bit: 1920 · 1080 · 3 B ≈ 6,22 MB (≈ 5,93 MiB).
- Sıkıştırılmamış 1080p video, 30 kare/s, 1 dakika: 1920 · 1080 · 3 · 30 · 60 ≈ 11,2 GB ⇒ sıkıştırmanın önemi. {{neden: Çözünürlük, piksel başı bayt, kare hızı ve toplam saniyeyi çarp ¦ }}
- Unix izinleri: rwxr-xr-x = 111 101 101 = **755** (sekizli).

## Sınavda nasıl çıkar?

- Tabanlar arası dönüşüm (tam ve kesirli).
- Onaltılı ve sekizli kısayolları; renk kodları ve dosya izinleri.
- n bitle temsil edilebilen değer sayısı, gerekli bit sayısı.
- KB/KiB farkı, disk kapasitesi ve indirme süresi hesapları.
