# Saklayıcılar (Register) ve Sayıcılar

İşlemcinin içindeki tüm veriler **saklayıcılarda** tutulur; komut adresleri **sayıcılarla** üretilir; seri haberleşme (UART, SPI)
**kaydırmalı saklayıcılarla** yapılır. Bu hafta paralel yüklemeli saklayıcıyı, kaydırmalı saklayıcıları, asenkron (dalgalı) ve senkron
ikili sayıcıları, mod-N sayıcıları, halka ve Johnson sayıcıları işliyoruz.

## 1. Saklayıcı (register)

n flip-flopluk grup; n bitlik veri saklar. Ortak saat.

**Paralel yüklemeli saklayıcı**: LOAD = 1 ⇒ girişler (I) saklanır; LOAD = 0 ⇒ içerik korunur.
Her bit için D = LOAD · I + LOAD' · Q (2'ye 1 MUX: seçme = LOAD). (Saati kapatarak — clock gating — yapmak zamanlama sorunlarına
yol açtığından MUX yöntemi tercih edilir.) {{neden: -}}

## 2. Kaydırmalı saklayıcılar

Her saat kenarında bitler bir konum kayar: Dᵢ = Qᵢ₋₁ (sağa kaydırma: seri giriş → Q₀ → Q₁ → …).

| Tür | Giriş | Çıkış | Kullanım |
|---|---|---|---|
| SISO (seri giriş, seri çıkış) | seri | seri | gecikme hattı |
| SIPO | seri | paralel | seri → paralel (alıcı) |
| PISO | paralel | seri | paralel → seri (verici) |
| PIPO | paralel | paralel | saklama |

**Evrensel kaydırmalı saklayıcı** (74194): seçme S₁S₀ = 00 koru, 01 sağa kaydır, 10 sola kaydır, 11 paralel yükle; her bitin önünde 4'e 1 MUX.

**Örnek** (4 bit sağa kaydırma, başlangıç 0000, seri giriş 1, 0, 1, 1): 1000 → 0100 → 1010 → 1101 (soldaki bit en son giren).
n bitlik seri veri n saat çevriminde yüklenir.

**Aritmetik anlam**: (işaretsiz) sola kaydırma ×2, sağa kaydırma ÷2.

## 3. Asenkron (dalgalı) sayıcı

T = 1 (veya J = K = 1) flip-floplar zincirlenir; ilk FF dış saatle, her sonraki FF bir öncekinin çıkışıyla tetiklenir.
- Düşen kenar tetiklemeli FF'lerde Qᵢ → bir sonraki saat ⇒ **yukarı sayıcı**; Qᵢ' bağlanırsa aşağı sayıcı.
- n FF ⇒ 0 … 2ⁿ − 1 (mod 2ⁿ). Her çıkış bir öncekinin frekansının yarısıdır: Q₀ = f/2, Q₁ = f/4, … {{neden:  ¦ Flip-flop sayısına göre toplam durum aralığını belirle ¦ }}
- **Gecikme birikir**: en kötü durumda (0111 → 1000) n · t_pd; ara geçişlerde kısa süreli yanlış sayılar (glitch) görülür.
  4 FF, t_pd = 10 ns ⇒ 40 ns ⇒ f_max ≈ 25 MHz (sayım okunacaksa). {{neden:  ¦ Dalgalı sayıcıda toplam gecikme için yayılma süresini flip-flop sayısıyla çarp ¦ En büyük saat frekansı için toplam gecikmenin tersini al}}

**Mod-N asenkron sayıcı**: istenen N değerine ulaşıldığı anda asenkron CLEAR ile sıfırlanır.
- Mod-10 (BCD) sayıcı: 1010 (Q₃ = 1, Q₁ = 1) görülünce CLR' = (Q₃Q₁)' ⇒ 0–9 sayar (1010 çok kısa süre oluşur). {{neden: İstenmeyen ilk durumda NAND kapısıyla asenkron sıfırlama üret ¦ }}

## 4. Senkron ikili sayıcı

Tüm FF'ler aynı saatle tetiklenir. T flip-floplarla:
- **T₀ = 1, T₁ = Q₀, T₂ = Q₀Q₁, T₃ = Q₀Q₁Q₂** (bir bit, altındaki bitlerin hepsi 1 olunca terslenir).
- Etkinleştirme (enable) E ile: Tᵢ = E · Q₀…Qᵢ₋₁; **elde çıkışı** (ripple carry out) = E · Q₀Q₁Q₂Q₃ (kademelendirme).
- Aşağı sayıcı: Tᵢ = Q₀'…Qᵢ₋₁'. Yukarı/aşağı: Tᵢ = U · (Q₀…Qᵢ₋₁) + U' · (Q₀'…Qᵢ₋₁'). {{neden: Önceki tüm bitler düşükken terslenmesi için tümleyenleri AND ile birleştir ¦ Yön girişi U ile yukarı ve aşağı koşulları seç}}
- Paralel yüklemeli sayıcı (74161, 74163): LOAD, CLEAR, ENABLE girişleri.

Gecikme: t_pd(FF) + t_AND (bit sayısından neredeyse bağımsız) ⇒ dalgalıdan çok daha hızlı, glitch yok.

## 5. Senkron mod-N sayıcı tasarımı

12. haftadaki yöntemle: durum tablosu → uyarma → K-map; kullanılmayan durumlar d.

**Mod-6** (0 → 5, A en anlamlı, JK): **J_A = BC, K_A = C; J_B = A'C, K_B = C; J_C = K_C = 1.**
Kullanılmayan durumlar: 110 → 111 → 000 (kilitlenme yok). {{neden: Durum geçiş tablosu ve K-haritasıyla A girişlerini sadeleştir ¦ Aynı yöntemle B flip-flobunun JK girişlerini çıkar ¦ C biti her adımda değiştiğinden girişleri sürekli aktif tut}}

**Hazır sayıcıyla mod-N**: 74163 (senkron CLEAR): sayım N − 1'e gelince CLR aktif ⇒ sonraki kenarda 0. Mod-6: N − 1 = 5 = 0101 ⇒
CLR' = (Q₂Q₀)'. {{neden:  ¦ Son geçerli sayım değerini ikili tabanda yaz ¦ Yüksek olan bitleri NAND kapısına bağlayıp sıfırlama üret}}

## 6. Halka ve Johnson sayıcılar

- **Halka (ring) sayıcı**: kaydırmalı saklayıcının çıkışı girişine bağlı, tek bir 1 dolaşır: 1000 → 0100 → 0010 → 0001 → 1000.
  n FF ⇒ **n durum**; kod çözücüye gerek yok (tek-sıcak). Başlangıçta yüklenmeli.
- **Johnson (kıvrık halka)**: son çıkışın **tersi** girişe: 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000.
  n FF ⇒ **2n durum**; her durum 2 girişli AND ile çözülür.

## 7. Sayıcı uygulamaları

- Frekans bölme: mod-N sayıcının son çıkışı f/N.
- Zamanlayıcılar, saat (60'a bölen sayıcılar), program sayacı (PC), adres üretimi.
- 1 Hz elde etmek: 50 MHz ⇒ 50.000.000'a bölen sayıcı (⌈log₂ 50·10⁶⌉ = 26 bit). {{neden:  ¦ Gerekli bit sayısını bölme oranının logaritma tavanıyla belirle}}

## Sınavda nasıl çıkar?

- Kaydırmalı saklayıcıda verilen seri giriş için içerik dizisi.
- Asenkron sayıcının dalga biçimleri, gecikme ve en yüksek frekans; mod-N için sıfırlama bağlantısı.
- Senkron ikili sayıcının T/JK denklemleri; elde (enable) mantığı.
- Senkron mod-N veya belirli dizi sayıcı tasarımı; kullanılmayan durumlar.
- Halka ve Johnson sayıcı durum dizileri ve durum sayıları.
