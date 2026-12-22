# Hipotez Testleri

"Yeni katkı maddesi dayanımı artırıyor mu?", "Makine ayarından kaymış mı?", "Kusur oranı %5'i aştı mı?" Bu tür sorular veriyle
**karar vermeyi** gerektirir. **Hipotez testi**, gözlenen farkın şans eseri olup olmadığını olasılıkla değerlendiren bir
yöntemdir. Bu hafta testin mantığını, **hata türlerini**, ortalama için **z** ve **t testlerini**, oran testini, **p-değerini**
ve testin **gücünü** öğreniyoruz.

## 1. Hipotezler

- **H₀ (sıfır hipotezi)**: "değişiklik yok", eşitlik içerir: μ = μ₀ (veya ≤, ≥).
- **H₁ (alternatif)**: kanıtlanmak istenen iddia: μ ≠ μ₀ (iki taraflı), μ > μ₀ veya μ < μ₀ (tek taraflı).
- H₀ ancak veri ona karşı **güçlü kanıt** sunarsa reddedilir. Reddedilmemesi H₀'ın doğru olduğunu **kanıtlamaz**
  ("suçsuzluk karinesi" benzetmesi).

## 2. Hata türleri

| | H₀ doğru | H₀ yanlış |
|---|---|---|
| H₀ reddedilir | **I. tip hata** (α) | Doğru karar (güç = 1 − β) |
| H₀ reddedilmez | Doğru karar | **II. tip hata** (β) |

- **α = anlamlılık düzeyi** (genellikle 0,05): H₀ doğruyken reddetme olasılığı; önceden seçilir.
- α küçüldükçe β büyür (n sabitken). İkisini birden küçültmenin yolu **n'i artırmaktır**.

## 3. Test adımları

1. H₀ ve H₁'i yaz. 2. α'yı seç. 3. Test istatistiğini hesapla. 4. Kritik değer veya p-değeri ile karar ver. 5. Bağlamda yorumla.

## 4. Ortalama için testler

- **z testi** (σ biliniyor): **Z = (x̄ − μ₀)/(σ/√n)**.
- **t testi** (σ bilinmiyor, normal anakütle): **T = (x̄ − μ₀)/(s/√n)**, s.d. = n − 1.

**Red bölgeleri** (α = 0,05): iki taraflı |Z| > 1,96; sağ kuyruk Z > 1,645; sol kuyruk Z < −1,645 (t için tablo değerleri). {{neden: -}}

**Örnek (z, iki taraflı)**: dolum μ₀ = 500 ml, σ = 10, n = 25, x̄ = 504. Z = 4/2 = 2 > 1,96 ⇒ **H₀ reddedilir**
(p = 0,0455): makine ayarından kaymış. {{neden:  ¦ Ortalamalar farkını standart hataya bölüp iki taraflı kritik z değeriyle karşılaştır ¦ Test istatistiği red bölgesine düştüğü için sıfır hipotezini reddet}}

**Örnek (t, sağ kuyruk)**: H₀: μ = 50, H₁: μ > 50; n = 16, x̄ = 52,3, s = 4,8 ⇒ T = 2,3/1,2 ≈ 1,917 > t₀,₀₅;₁₅ = 1,753 ⇒
**reddedilir** (p ≈ 0,037). {{neden:  ¦  ¦ Test istatistiğini standart hatayla kurup sağ kuyruk kritik t değeriyle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}

## 5. p-değeri

**p-değeri**: H₀ doğruyken, gözlenen kadar veya daha uç bir sonuç elde etme olasılığı.
- **p ≤ α ⇒ H₀ reddedilir.** {{neden:  ¦ Anlamlılık düzeyinden küçük veya eşit p-değeri sıfır hipotezini reddettirir}}
- İki taraflı: p = 2P(Z > |z|); sağ: P(Z > z); sol: P(Z < z). {{neden: -}}
- p-değeri "H₀'ın doğru olma olasılığı" **değildir**.

## 6. Oran testi

**Z = (p̂ − p₀)/√(p₀(1 − p₀)/n)** (SH'de p₀ kullanılır).
Örnek: H₀: p = 0,05, H₁: p > 0,05; n = 200, 16 kusurlu ⇒ p̂ = 0,08, Z ≈ 1,947 > 1,645 ⇒ **reddedilir** (p ≈ 0,026). {{neden:  ¦  ¦  ¦ Örneklem oranını bul, test istatistiğini kur ve sağ kuyruk kritik değeriyle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}

## 7. Güç ve örneklem büyüklüğü

**Güç = 1 − β = P(H₀ reddedilir | H₁ doğru)**. Gerçek fark, n ve α büyüdükçe artar, σ büyüdükçe azalır.
Örnek: H₀: μ = 50 vs μ > 50, σ = 5, n = 25, α = 0,05 ⇒ red: x̄ > 51,645. Gerçek μ = 52 ise
β = Φ((51,645 − 52)/1) = Φ(−0,355) ≈ **0,361**, güç ≈ **0,639**.
Tek taraflı test için gereken n: **n = ((z_α + z_β)σ/δ)²**. δ = 2, σ = 5, α = 0,05, güç 0,90 ⇒ (2,927·2,5)² ≈ 53,5 ⇒ **n = 54**. {{neden:  ¦ Red sınırını belirle, gerçek ortalama altında standartlaştırıp β'yı ve gücü bul ¦  ¦  ¦ Kritik z değerlerini ve verilen parametreleri örneklem büyüklüğü formülünde yerine koy ¦ Sonucu bir üst tam sayıya yuvarla}}

## 8. Varyans testi (normal anakütle)

**χ² = (n − 1)s²/σ₀²**, s.d. n − 1. Örnek: H₀: σ² = 16, H₁: σ² > 16, n = 10, s² = 25 ⇒ χ² = 14,06 < 16,919 ⇒ reddedilmez. {{neden:  ¦  ¦ Varyans test istatistiğini kurup sağ kuyruk kritik ki-kare değeriyle karşılaştır ¦ Test istatistiği kritik değerin altında kaldığı için sıfır hipotezi reddedilmez}}

## Sınavda nasıl çıkar?

- Hipotezleri doğru kurma (tek/iki taraflı); z veya t seçimi.
- Test istatistiği, kritik değer, p-değeri, karar ve yorum.
- I./II. tip hata, güç hesabı; gereken n.
- Güven aralığı ile iki taraflı test ilişkisi.
