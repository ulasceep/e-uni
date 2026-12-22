# Kod Çözücüler, Kodlayıcılar ve Çoklayıcılar

Belleğin bir hücresini seçmek, bir klavye tuşunu ikili koda çevirmek, birçok veri hattından birini tek bir hatta yönlendirmek —
bunlar orta ölçekli tümleşik (MSI) blokların işidir. Bu hafta **kod çözücü (decoder)**, **kodlayıcı (encoder)**, **öncelikli kodlayıcı**,
**çoklayıcı (MUX)**, **çoğullama çözücü (DEMUX)** ve **üç durumlu tamponları** işliyoruz. Vizelerde en sık soru: "bu fonksiyonu
decoder + OR ile" veya "bu fonksiyonu 4'e 1 MUX ile gerçekleyin".

## 1. Kod çözücü (decoder)

n girişli, 2ⁿ çıkışlı; her giriş kombinasyonunda **tam bir** çıkış 1 olur: **Dᵢ = mᵢ** (minterim üretici).

2'den 4'e decoder (A, B girişleri): D₀ = A'B', D₁ = A'B, D₂ = AB', D₃ = AB. 4 AND + 2 NOT.

- **Yetkilendirme (enable) girişi E**: E = 0 iken tüm çıkışlar 0 (veya aktif-düşükte 1). Dᵢ = E · mᵢ. {{neden:  ¦ Her minterim çıkışını yetkilendirme girişiyle AND'le}}
- **Aktif-düşük** çıkışlı decoder (74138, 74139): seçilen çıkış 0, diğerleri 1; NAND ile kurulur.
- **Genişletme**: iki 3×8 decoder + enable ⇒ 4×16 decoder (en anlamlı bit enable'ları seçer: E₁ = A, E₀ = A'). {{neden:  ¦ En anlamlı bit ile iki alt çözücüden yalnızca birini etkinleştir}}

**Decoder ile fonksiyon gerçekleme**: decoder tüm minterimleri ürettiğinden, **F = Σm(…)** için ilgili çıkışlar bir **OR**'a bağlanır.
- F = Σm(1, 2, 4, 7) ⇒ 3×8 decoder + 4 girişli OR. {{neden:  ¦ İstenen minterim çıkışlarını tek bir OR kapısında topla}}
- Çok sayıda 1 varsa F' daha az minterimliyse: F = (Σ F'nin minterimleri)' ⇒ NOR kullanılır.
- Tam toplayıcı: S = Σm(1, 2, 4, 7), C = Σm(3, 5, 6, 7) ⇒ bir 3×8 decoder + iki 4 girişli OR. {{neden:  ¦ Aynı çözücüden S ve C minterimlerini ayrı OR kapılarıyla topla}}

## 2. Kodlayıcı (encoder)

Decoder'ın tersi: 2ⁿ girişten (yalnızca biri 1) n bitlik kod üretir.
8'den 3'e kodlayıcı (D₀–D₇): **x = D₄ + D₅ + D₆ + D₇, y = D₂ + D₃ + D₆ + D₇, z = D₁ + D₃ + D₅ + D₇**.

Sorunlar: (1) aynı anda iki giriş 1 ise anlamsız kod (D₃ ve D₅ ⇒ 111); (2) hiç giriş yokken çıkış 000, D₀ = 1 ile karışır.

## 3. Öncelikli kodlayıcı (priority encoder)

Birden çok giriş 1 ise **en yüksek öncelikli** girişin kodu verilir; ayrıca **V (geçerli)** çıkışı en az bir giriş varken 1'dir.

4 girişli (D₃ en yüksek öncelik):

| D₃ D₂ D₁ D₀ | x y | V |
|---|---|---|
| 0 0 0 0 | X X | 0 |
| 0 0 0 1 | 0 0 | 1 |
| 0 0 1 X | 0 1 | 1 |
| 0 1 X X | 1 0 | 1 |
| 1 X X X | 1 1 | 1 |

**x = D₂ + D₃, y = D₃ + D₁D₂', V = D₀ + D₁ + D₂ + D₃.** {{neden: Yüksek indisli girişe öncelik vererek çıkışların Boole ifadelerini çıkar}}

(Kesme denetleyicilerinde kullanılır: aynı anda gelen kesmelerden en önemlisi seçilir.)

## 4. Çoklayıcı (MUX)

2ⁿ veri girişinden birini, n **seçme** girişine göre çıkışa aktarır.

- 2×1 MUX: **Y = S'I₀ + SI₁**.
- 4×1 MUX: **Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃**.
- 74151: 8×1 MUX; 74153: çift 4×1 MUX.
- **Genişletme**: iki 4×1 + bir 2×1 ⇒ 8×1.

**MUX ile fonksiyon gerçekleme**:
- n değişkenli fonksiyon **2ⁿ×1 MUX** ile doğrudan: seçmelere tüm değişkenler, veri girişlerine doğruluk tablosu çıkışları (0/1).
- Daha ekonomik: **2ⁿ⁻¹×1 MUX**: ilk n − 1 değişken seçmelere, veri girişlerine **0, 1, x veya x'** (son değişken).

**Örnek**: F(A, B, C) = Σm(1, 3, 5, 6), 4×1 MUX, seçmeler A, B:

| AB | C = 0 | C = 1 | Iᵢ |
|---|---|---|---|
| 00 (m0, m1) | 0 | 1 | C |
| 01 (m2, m3) | 0 | 1 | C |
| 10 (m4, m5) | 0 | 1 | C |
| 11 (m6, m7) | 1 | 0 | C' |

⇒ I₀ = C, I₁ = C, I₂ = C, I₃ = C'. {{neden: Seçici bitlere göre her veri girişini C cinsinden belirle}}

**Örnek**: F(A, B, C) = Σm(0, 1, 3, 6, 7) ⇒ I₀ = 1, I₁ = C, I₂ = 0, I₃ = 1. {{neden:  ¦ Her AB çifti için F'nin C'ye bağlı değerini veri girişine yaz}}

4 değişken, 8×1 MUX (seçmeler A, B, C; veri D, D', 0, 1).

## 5. Çoğullama çözücü (DEMUX)

Tek girişi, seçme girişlerine göre 2ⁿ çıkıştan birine yönlendirir. **Enable girişli decoder = DEMUX**: enable veri girişi olur.
1×4 DEMUX: Y₀ = S₁'S₀'D, Y₁ = S₁'S₀D, Y₂ = S₁S₀'D, Y₃ = S₁S₀D.

## 6. Üç durumlu (tri-state) tampon

Çıkış 0, 1 veya **yüksek empedans (Z)** — "bağlantısız" gibi. Kontrol C = 1 ⇒ Y = A; C = 0 ⇒ Y = Z. {{neden:  ¦ Kontrol aktifken tampon girişi doğrudan çıkışa aktarır ¦  ¦ Kontrol pasifken çıkış yüksek empedansla hattan ayrılır}}
- Birçok kaynağın ortak bir **veri yoluna (bus)** bağlanmasını sağlar; aynı anda yalnızca bir tampon aktif olmalıdır (decoder ile seçilir).
- Üç durumlu tamponlarla MUX: Y = (S' ile aktif tampon I₀) ve (S ile aktif tampon I₁) aynı hatta.

## Sınavda nasıl çıkar?

- 2×4 / 3×8 decoder'ın ifadeleri; decoder + OR ile fonksiyon (ör. tam toplayıcı).
- Decoder genişletme (3×8 ile 4×16).
- Öncelikli kodlayıcının tablosu ve ifadeleri.
- MUX ile fonksiyon gerçekleme (özellikle 2ⁿ⁻¹×1 MUX ve veri girişlerinin belirlenmesi).
- MUX genişletme; DEMUX ve tri-state yol yapısı.
