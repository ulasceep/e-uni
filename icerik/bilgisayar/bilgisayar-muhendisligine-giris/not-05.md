# Verinin Temsili

Bellekteki 11010011 bit dizisi ne anlama gelir? İşaretsiz tam sayı olarak 211, 2'ye tümleyen olarak −45, bir ASCII karakteri ya da bir
görüntünün piksel değeri olabilir. **Bitler yorumlanana kadar anlamsızdır.** Bu hafta tam sayıların, gerçek sayıların, karakterlerin,
görüntü ve sesin bilgisayarda nasıl temsil edildiğini ve bu temsillerin sınırlarını (taşma, yuvarlama hatası) öğreniyoruz.

## 1. Tam sayılar

**İşaretsiz** n bit: 0 … 2ⁿ − 1 (8 bit: 0–255).

İşaretli temsil yöntemleri (8 bit, −45 örneği; 45 = 00101101):

| Yöntem | −45 | Aralık (8 bit) | Not |
|---|---|---|---|
| İşaret-büyüklük | 10101101 | −127 … 127 | +0 ve −0 iki ayrı sıfır |
| 1'e tümleyen | 11010010 | −127 … 127 | Bitler ters çevrilir; yine iki sıfır |
| **2'ye tümleyen** | **11010011** | **−128 … 127** | 1'e tümleyen + 1; tek sıfır |

n bit 2'ye tümleyen aralığı: **−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1** (16 bit: −32.768 … 32.767).

- **Negatifini alma**: bitleri ters çevir, 1 ekle.
- **Okuma**: en soldaki bitin ağırlığı −2ⁿ⁻¹'dir: 11010011 = −128 + 64 + 16 + 2 + 1 = −45. {{neden: İkiye tümleyen gösterimde işaret bitini negatif ağırlıkla, diğerlerini pozitif ağırlıkla topla}}
- **Çıkarma = toplama**: 25 − 40 = 00011001 + 11011000 = 11110001 = −15. Donanımda ayrı bir çıkarıcıya gerek kalmaz. {{neden: Çıkan sayının ikiye tümleyenini alıp eksilenle ikili topla}}
- **İşaret genişletme**: 8 bitlik −3 (11111101) 16 bite işaret biti kopyalanarak genişler: 11111111 11111101 = 0xFFFD.

> ⚠️ **Taşma (overflow)**: iki pozitifin toplamı negatif ya da iki negatifin toplamı pozitif çıkarsa sonuç yanlıştır.
> 8 bitte 100 + 50 = 150 > 127 ⇒ 10010110 = −106. Farklı işaretli sayıların toplamında taşma olmaz.

## 2. Kayan nokta: IEEE 754 tek duyarlık (32 bit)

| İşaret (1) | Üs (8, kaydırma 127) | Kesir/mantis (23) |
|---|---|---|

Değer = (−1)ˢ × 1,kesir × 2^(üs − 127)

**Örnek**: −5,75 = −101,11₂ = −1,0111 × 2² ⇒ s = 1, üs = 2 + 127 = 129 = 10000001, kesir = 0111000…
⇒ 1 10000001 01110000000000000000000 = **0xC0B80000**. {{neden: Sayıyı ikili tabana çevirip tek basamaklı tam kısımla normalize et ¦ Negatif işaret bitini, yanlı üssü ve örtük bir dışındaki kesir bitlerini belirle ¦ İşaret, üs ve kesir bitlerini birleştirip onaltılı tabanda yaz}}

**Ters yönde**: 0x41200000 = 0 10000010 0100… ⇒ 1,01₂ × 2³ = 1010₂ = **10,0**. {{neden: Onaltılı kodu ikiliye açıp işaret, üs ve kesir alanlarına ayır ¦ Üsten yanlılık değerini çıkar, örtük biri ekleyip onlu değere çevir}}

- Özel değerler: üs tamamen 0 ⇒ sıfır/alt normal sayılar; üs tamamen 1 ⇒ ±∞ (kesir 0) veya NaN.
- Duyarlık: 24 bitlik anlamlı kısım ⇒ yaklaşık 7 onlu basamak. 16.777.217 (2²⁴ + 1) tek duyarlıkta tam saklanamaz.
- Çift duyarlık (64 bit): 1 + 11 (kaydırma 1023) + 52; yaklaşık 15–16 basamak.

> 💡 0,1 ikilide sonsuz tekrarlı olduğu için yuvarlanır; kayan noktalı sayıları `==` ile karşılaştırmak yerine |a − b| < ε kullanılır.

## 3. Karakterler

- **ASCII**: 7 bit, 128 karakter. 'A' = 65 = 0x41, 'a' = 97, '0' = 48. Büyük-küçük harf farkı 32 (tek bit: 5. bit).
- **Unicode**: her karaktere bir kod noktası (U+0041 'A', U+011F 'ğ', U+20AC '€').
- **UTF-8**: değişken uzunluklu; ASCII ile geriye uyumlu.

| Kod noktası aralığı | Bayt | Örnek |
|---|---|---|
| U+0000 – U+007F | 1 | A |
| U+0080 – U+07FF | 2 | ğ, ç, ş, İ |
| U+0800 – U+FFFF | 3 | €, Çince karakterler |
| U+10000 – U+10FFFF | 4 | 😀 |

"Ağaç" = 4 karakter ama UTF-8'de 1 + 2 + 1 + 2 = **6 bayt**. Yanlış kodlamayla okunan Türkçe metindeki "ÄŸ" gibi bozulmaların sebebi budur.

## 4. Görüntü ve ses

**Bit eşlem (bitmap) görüntü**: boyut = genişlik × yükseklik × renk derinliği.
- 800 × 600, 8 bit gri ⇒ 480.000 B. 24 bit renkli ⇒ 1.440.000 B.
- **Palet**: 256 renkli palet ⇒ piksel başına 8 bit + palet tablosu 256 × 3 = 768 B. {{neden:  ¦ Renk indisi bit genişliğini ve RGB palet tablosu boyutunu belirle}}

**Ses**: boyut = örnekleme frekansı × bit derinliği × kanal sayısı × süre.
- CD kalitesi: 44,1 kHz, 16 bit, stereo ⇒ 44.100 · 16 · 2 = **1.411,2 kbit/s**; 3 dakika ⇒ 31,75 MB. {{neden:  ¦ Örnekleme hızı, bit derinliği ve kanal sayısını çarparak bit hızını elde et ¦ Bit hızını saniye cinsinden süreyle çarpıp megabayta çevir}}
- **Nyquist**: f Hz'e kadar sesi kaydetmek için en az 2f örnekleme gerekir (insan kulağı ~20 kHz ⇒ 44,1 kHz).

## 5. Hata denetimi (giriş)

**Eşlik (parity) biti**: çift eşlikte toplam 1 sayısı çift olacak şekilde bit eklenir. 1011001 (dört 1) ⇒ eşlik biti 0.
Tek bitlik hataları yakalar, düzeltemez; iki bitlik hatayı fark edemez.

## Sınavda nasıl çıkar?

- Bir sayıyı işaret-büyüklük, 1'e ve 2'ye tümleyen biçimlerinde yazma; aralıklar.
- 2'ye tümleyen toplama/çıkarma ve taşma tespiti.
- IEEE 754 kodlama ve çözme (onaltılı ↔ ondalık).
- UTF-8 bayt sayısı; ASCII kodları.
- Görüntü ve ses dosyası boyutu hesapları.
