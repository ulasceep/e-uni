# Sayı Sistemleri ve Kodlar

Bilgisayarın içindeki her şey — sayılar, harfler, resimler, komutlar — 0 ve 1'lerden oluşur. Sayısal tasarımın ilk adımı bu 0/1
dünyasında sayıları nasıl yazdığımızı, dönüştürdüğümüzü, negatif sayıları nasıl gösterdiğimizi ve toplama-çıkarmayı nasıl yaptığımızı
öğrenmektir. Bu hafta ikili, sekizli, onaltılı sistemleri, taban dönüşümlerini, işaretli sayı gösterimlerini (özellikle **2'ye
tümleyen**), taşmayı ve BCD, Gray, ASCII kodlarını işliyoruz. Vize sorularının ilk 1–2 sorusu neredeyse her zaman buradandır.

## 1. Konumsal sayı sistemleri

r tabanında bir sayı: (aₙ₋₁ … a₁a₀ . a₋₁a₋₂ …)ᵣ = Σ aᵢ · rⁱ, 0 ≤ aᵢ < r.

| Taban | Ad | Rakamlar |
|---|---|---|
| 2 | İkili (binary) | 0, 1 |
| 8 | Sekizli (octal) | 0–7 |
| 10 | Onlu (decimal) | 0–9 |
| 16 | Onaltılı (hex) | 0–9, A(10)–F(15) |

- **Bit**: bir ikili basamak; 4 bit **nibble**, 8 bit **bayt**. n bit ile 2ⁿ farklı değer (0 … 2ⁿ − 1) gösterilir.
- En soldaki bit **MSB** (en anlamlı), en sağdaki **LSB** (en az anlamlı).
- 2¹⁰ = 1024 (K), 2²⁰ (M), 2³⁰ (G). {{neden: İkili sistemdeki bellek büyüklüğü öneklerini tanımla}}

## 2. Taban dönüşümleri

**r tabanından onluya**: basamak değerleriyle topla.
- (10110110)₂ = 128 + 32 + 16 + 4 + 2 = **182**. {{neden: Bir olan basamakların iki tabanlı ağırlıklarını topla}}
- (3A7)₁₆ = 3 · 256 + 10 · 16 + 7 = **935**. {{neden: Her basamağı onaltılık taban ağırlığıyla çarpıp topla}}
- (725)₈ = 7 · 64 + 2 · 8 + 5 = **469**. {{neden: Her basamağı sekizlik taban ağırlığıyla çarpıp topla}}
- (1011,011)₂ = 11 + 0,25 + 0,125 = **11,375**. {{neden: Tam ve kesirli basamak ağırlıklarını ayrı ayrı topla}}

**Onludan r tabanına**:
- **Tam kısım**: sürekli r'ye böl, kalanları **aşağıdan yukarı** oku. 156 → 156/2 = 78 k0, 39 k0, 19 k1, 9 k1, 4 k1, 2 k0, 1 k0, 0 k1 ⇒ **(10011100)₂**. {{neden: Sayıyı bölüm sıfır olana dek ikiye bölüp kalanları yaz ¦ Kalanları sondan başa doğru sıralayarak ikili sayıyı oluştur}}
- **Kesir kısım**: sürekli r ile çarp, tam kısımları **yukarıdan aşağı** oku. 0,625 → 1,25 (1), 0,5 (0), 1,0 (1) ⇒ (0,101)₂.
- Bazı kesirler sonlu değildir: 0,3 = (0,0100110011…)₂ — bilgisayarda kayan nokta hatalarının kaynağı.

**İkili ↔ sekizli / onaltılı** (kısayol): 3'lü / 4'lü gruplar (virgülden itibaren, eksikse 0 ekle).
- (1101011101)₂ = 11 0101 1101 = **(35D)₁₆**. {{neden: Sağdan sola dörder bit gruplayıp her grubu onaltılığa çevir}}
- (101110)₂ = 101 110 = **(56)₈**. {{neden: Sağdan sola üçer bit gruplayıp her grubu sekizliğe çevir}}
- (9C)₁₆ = 1001 1100 = (10011100)₂ = (234)₈ = 156. {{neden: İkiliye aç, üçerli gruplayıp sekizliğe, ağırlık toplamıyla onluğa çevir}}

## 3. İşaretli sayı gösterimleri (n = 8 bit)

| Gösterim | +45 | −45 | Aralık |
|---|---|---|---|
| İşaret-büyüklük | 00101101 | 10101101 | −127 … +127 (iki sıfır) |
| 1'e tümleyen | 00101101 | 11010010 | −127 … +127 (iki sıfır) |
| **2'ye tümleyen** | 00101101 | **11010011** | **−128 … +127** (tek sıfır) |

**2'ye tümleyen almak**: tüm bitleri ters çevir, 1 ekle. (Kısayol: sağdan ilk 1'e kadar olduğu gibi yaz, sonra kalan bitleri ters çevir.)

- −1 = 11111111; −128 = 10000000 (tümleyeni kendisidir). {{neden: İkiye tümleyen gösteriminde eksi birin tüm bitleri birdir ¦ En küçük işaretli sayıda yalnızca işaret biti birdir}}
- 11010110 negatiftir (MSB 1): tümleyen 00101010 = 42 ⇒ **−42**. Alternatif: −128 + 64 + 16 + 4 + 2 = −42. {{neden: İşaret biti bir olduğundan ikiye tümleyeni alarak büyüklüğü bul ¦ Sayı negatif olduğundan büyüklüğün önüne eksi işareti koy ¦ İşaret bitini negatif ağırlıkla, diğer bitleri pozitif ağırlıkla topla}}
- n bitte aralık: **−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1**.
- **İşaret genişletme**: daha fazla bite çıkarken MSB kopyalanır: 1011 (−5, 4 bit) → 11111011 (−5, 8 bit).

## 4. İkili aritmetik ve taşma

Toplama: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (elde 1), 1 + 1 + 1 = 11.

**2'ye tümleyende çıkarma**: A − B = A + (B'nin 2'ye tümleyeni); en soldan çıkan elde atılır.

**Taşma (overflow)**: sonuç n bitlik aralığa sığmıyorsa. Kural: **aynı işaretli iki sayı toplanıp sonuç farklı işaretli çıkarsa taşma vardır**
(farklı işaretlilerin toplamında taşma olmaz). Eşdeğer: işaret bitine gelen elde ≠ işaret bitinden çıkan elde.

| İşlem (8 bit) | Sonuç bitleri | Gerçek | Taşma? |
|---|---|---|---|
| 100 + 50 | 10010110 (−106) | 150 | **Evet** |
| −100 + (−50) | 01101010 (+106) | −150 | **Evet** |
| 70 + (−20) | 00110010 (50) | 50 | Hayır (elde atılır) |

> ⚠️ **Elde (carry)** ile **taşma (overflow)** farklıdır. İşaretsiz sayılarda MSB'den elde çıkması hatadır; işaretli sayılarda ölçüt taşmadır.

## 5. Kodlar

**BCD (8421)**: her onlu basamak 4 bitle: 479 = 0100 0111 1001. 1010–1111 geçersizdir. BCD toplamında sonuç > 9 ise 6 (0110) eklenir.
(İkili 479 = 111011111 — farklı!)

**Excess-3**: BCD + 3 (0 → 0011). Kendini tümleyen bir koddur.

**Gray kodu**: ardışık iki sayı yalnızca **bir bitte** farklıdır (döner kodlayıcılar, K-map sıralaması).
- İkiliden Gray: g₍ₙ₋₁₎ = b₍ₙ₋₁₎, gᵢ = bᵢ₊₁ ⊕ bᵢ. 13 = 1101 → **1011**. {{neden: En anlamlı biti koru, diğerlerini komşu ikili bitlerle XOR'la ¦ İkili gösterime Gray dönüşüm kuralını bit bit uygula}}
- Gray'den ikili: b₍ₙ₋₁₎ = g₍ₙ₋₁₎, bᵢ = bᵢ₊₁ ⊕ gᵢ. 1011 → **1101**.
- 0–7: 000, 001, 011, 010, 110, 111, 101, 100.

**ASCII**: 7 bit; 'A' = 65 = 1000001, 'a' = 97, '0' = 48. Büyük-küçük harf farkı 32 (bit 5).

**Eşlik (parity) biti**: tek bit hatalarını sezmek için. **Çift eşlik**: toplam 1 sayısı çift olacak şekilde eklenir. 1000001 (iki 1) →
çift eşlik biti 0, tek eşlik biti 1. İki bit hata sezilemez.

## Sınavda nasıl çıkar?

- Tabanlar arası dönüşüm (kesirli sayılar dahil), ikili-onaltılı kısayolu.
- Bir sayının işaret-büyüklük, 1'e ve 2'ye tümleyen gösterimi; 2'ye tümleyendeki sayının değeri.
- 2'ye tümleyenle toplama/çıkarma ve taşma kontrolü.
- BCD, Excess-3, Gray dönüşümleri; eşlik biti.
