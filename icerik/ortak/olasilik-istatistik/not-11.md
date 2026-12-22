# Güven Aralıkları

Nokta tahmini tek bir sayı verir ama ne kadar güvenilir olduğunu söylemez. **Güven aralığı**, parametreyi belirli bir
**güven düzeyiyle** (%90, %95, %99) içereceği düşünülen bir aralık verir: "ortalama dayanım 52,3 ± 2,6 MPa". Bu hafta ortalama
(σ bilinirken ve bilinmezken), oran ve varyans için güven aralıklarını ve **gereken örneklem büyüklüğünü** öğreniyoruz.

## 1. Kavram ve doğru yorum

Genel biçim: **tahmin ± (kritik değer) × (standart hata)**; "±" kısmı **hata payı** E'dir.

**%95 güven aralığı** şu anlama gelir: bu yöntemle çok sayıda örneklem alınıp aralık kurulursa, aralıkların yaklaşık
**%95'i gerçek parametreyi içerir**. Hesaplanmış tek bir aralık için "μ %95 olasılıkla bu aralıktadır" demek teknik olarak
yanlıştır (μ sabittir; rastgele olan aralıktır).

- Güven düzeyi ↑ ⇒ aralık genişler. n ↑ ⇒ aralık daralır (√n ile). σ ↑ ⇒ genişler.

## 2. Ortalama için z aralığı (σ biliniyor)

**x̄ ± z_{α/2} σ/√n**. Kritik değerler: %90 → 1,645; %95 → 1,96; %99 → 2,576.

**Örnek**: x̄ = 72, σ = 8, n = 64 ⇒ SH = 1. %95: 72 ± 1,96 = **(70,04; 73,96)**; %99: 72 ± 2,576 = (69,42; 74,58).
Anakütle normal değilse n ≥ 30 ile MLT sayesinde yaklaşık geçerlidir. {{neden:  ¦ Standart hatayı bulup ilgili kritik z değerleriyle güven aralıklarını kur}}

## 3. Ortalama için t aralığı (σ bilinmiyor)

**x̄ ± t_{α/2; n−1} s/√n** (anakütle yaklaşık normal).

| s.d. | 7 | 9 | 15 | 24 | ∞ |
|---|---|---|---|---|---|
| t₀,₀₂₅ | 2,365 | 2,262 | 2,131 | 2,064 | 1,960 |
| t₀,₀₅ | 1,895 | 1,833 | 1,753 | 1,711 | 1,645 |

**Örnek**: n = 16, x̄ = 52,3, s = 4,8 ⇒ SH = 1,2; %95: 52,3 ± 2,131·1,2 = 52,3 ± 2,56 = **(49,74; 54,86)**. {{neden:  ¦ Örneklem standart sapmasını örneklem büyüklüğünün kareköküne böl ¦ İlgili serbestlik dereceli kritik t değeriyle standart hatayı çarpıp ortalamaya ekleyip çıkar}}

## 4. Oran için güven aralığı

**p̂ ± z_{α/2} √(p̂(1 − p̂)/n)** (np̂ ≥ 5, n(1 − p̂) ≥ 5).
**Örnek**: 400 kişiden 120'si "evet" ⇒ p̂ = 0,30; E = 1,96·√(0,21/400) ≈ 0,045 ⇒ **(0,255; 0,345)**. {{neden:  ¦  ¦ Olumlu yanıt sayısını toplam örneklem büyüklüğüne böl ¦ Kritik z değerini örneklem oranının standart hatasıyla çarp ¦ Hata payını örneklem oranından çıkarıp ekleyerek aralığı kur}}

## 5. Örneklem büyüklüğü

- Ortalama: **n = (z_{α/2} σ/E)²** (yukarı yuvarla). σ = 15, E = 3, %95 ⇒ 96,04 ⇒ **n = 97**. {{neden:  ¦  ¦ Verilen değerleri ve kritik z değerini örneklem büyüklüğü formülünde yerine koy ¦ Gerekli tam sayıya ulaşmak için sonucu bir üst tam sayıya yuvarla}}
- Oran: **n = z² p(1 − p)/E²**; p bilinmiyorsa en kötü durum **p = 0,5**: E = 0,03, %95 ⇒ 1067,1 ⇒ **n = 1068**. {{neden:  ¦  ¦ En kötü durum oranı ve kritik z değerini formülde yerine koy ¦ Sonucu bir üst tam sayıya yuvarla}}
  Ön bilgi p ≈ 0,2 ise ⇒ **n = 683**. {{neden:  ¦ Ön bilgi oranını formülde yerine koyup sonucu yukarı yuvarla}}

## 6. Varyans için güven aralığı (normal anakütle)

**((n − 1)s²/χ²_{α/2}; (n − 1)s²/χ²_{1−α/2})**. Simetrik değildir.
Örnek: n = 10, s² = 16: χ²₀,₀₂₅;₉ = 19,023, χ²₀,₉₇₅;₉ = 2,700 ⇒ (144/19,023; 144/2,700) = **(7,57; 53,33)**; σ için (2,75; 7,30). {{neden:  ¦ Tablodan ilgili serbestlik derecesi için alt ve üst ki-kare kritik değerlerini oku ¦ Varyans sınırlarını formülle kur, standart sapma için sınırların karekökünü al}}

## 7. Tek yönlü sınırlar

Alt güven sınırı: x̄ − t_{α; n−1} s/√n (ör. "ortalama dayanım en az …"). n = 16 örneğinde: 52,3 − 1,753·1,2 ≈ **50,20**.

## Sınavda nasıl çıkar?

- z ve t aralıkları: doğru kritik değeri seçme, hesap, yorum.
- Oran aralığı; gerekli n (ortalama ve oran).
- Varyans aralığı (ki-kare); tek yönlü sınır.
- "Güven düzeyi / n / σ değişirse aralık ne olur?" kavramsal soruları; aralığın doğru yorumu.
