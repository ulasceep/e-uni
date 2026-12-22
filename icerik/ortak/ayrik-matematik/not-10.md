# Yineleme Bağıntıları

Hanoi kulelerinde kaç hamle gerekir? Bankadaki para n yıl sonra ne olur? Ardışık iki 1 içermeyen kaç bit dizisi vardır? Özyinelemeli bir
algoritma kaç adım sürer? Bunların hepsi önce bir **yineleme bağıntısı** olarak modellenir, sonra **kapalı biçimde** çözülür. Bu hafta
modellemeyi, karakteristik denklem yöntemini ve homojen olmayan bağıntılara girişi öğreneceğiz. Vizelerde neredeyse her zaman bir
"modelle + çöz" sorusu çıkar.

## 1. Tanımlar

**Yineleme bağıntısı**: aₙ'yi önceki terimler cinsinden veren denklem. **Başlangıç koşulları**: ilk terim(ler)in değeri.
**Çözüm**: bağıntıyı ve başlangıç koşullarını sağlayan kapalı formül.

- aₙ = aₙ₋₁ + 3, a₀ = 2 ⇒ aₙ = 2 + 3n (aritmetik). {{neden:  ¦ Aritmetik dizi genel terim formülünü yaz}}
- aₙ = 2aₙ₋₁, a₀ = 5 ⇒ aₙ = 5 · 2ⁿ (geometrik). {{neden:  ¦ Geometrik dizi genel terim formülünü yaz}}
- **Yerine koyma (iterasyon)**: aₙ = aₙ₋₁ + n, a₀ = 1 ⇒ aₙ = 1 + (1 + 2 + … + n) = 1 + n(n + 1)/2. {{neden:  ¦ Bağıntıyı geriye doğru açıp Gauss toplam formülünü uygula}}

## 2. Yineleme ile modelleme

**Bileşik faiz**: Pₙ = 1,05 · Pₙ₋₁, P₀ = 1000 ⇒ Pₙ = 1000 · 1,05ⁿ (3 yıl sonra 1157,63 TL). {{neden:  ¦ Geometrik dizi kapalı formülünü yaz}}

**Hanoi kuleleri**: n diski taşımak için: üstteki n − 1 diski yardımcıya (Hₙ₋₁), en büyüğü hedefe (1), n − 1 diski hedefe (Hₙ₋₁).
Hₙ = 2Hₙ₋₁ + 1, H₁ = 1. Değerler: 1, 3, 7, 15, 31 ⇒ **Hₙ = 2ⁿ − 1** (64 disk ≈ 1,8 · 10¹⁹ hamle). {{neden: Hamle sayılarını toplayıp yineleme bağıntısını kur ¦ İlk terimleri yineleme bağıntısıyla sırayla yaz ¦ Terimlerden örüntüyü yakalayıp kapalı formülü yaz}}

**Bit dizileri (ardışık iki 1 yok)**: aₙ = aₙ₋₁ (0 ile biten) + aₙ₋₂ (01 ile biten), a₁ = 2, a₂ = 3 ⇒ 2, 3, 5, 8, 13, 21, …
(Fibonacci; aₙ = fₙ₊₂.) {{neden:  ¦ Yinelemeyi uygulayıp kaydırılmış Fibonacci dizisini gör}}

**Düzlemde doğrular**: Genel konumdaki n doğru düzlemi kaç bölgeye ayırır? n. doğru önceki n − 1 doğruyu keser, n bölgeyi ikiye böler:
Rₙ = Rₙ₋₁ + n, R₀ = 1 ⇒ Rₙ = 1 + n(n + 1)/2 (1, 2, 4, 7, 11, …).

**Algoritmalar**: ikili arama T(n) = T(n/2) + 1 ⇒ O(log n); birleştirmeli sıralama T(n) = 2T(n/2) + n ⇒ O(n log n). {{neden:  ¦ Her adımda problem yarılandığı için logaritmik karmaşıklık çıkar ¦ Böl-ve-fethet yinelemesinden asimptotik karmaşıklığı yaz}}

## 3. Doğrusal homojen bağıntılar (sabit katsayılı)

aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ + … + cₖaₙ₋ₖ. "Doğrusal": terimler birinci kuvvette; "homojen": ek terim (f(n)) yok.

**Karakteristik denklem** (2. derece): aₙ = rⁿ denenir ⇒ **r² − c₁r − c₂ = 0**. {{neden:  ¦ Bağıntıda yerine koyup en küçük kuvvetle sadeleştir}}

| Kökler | Genel çözüm |
|---|---|
| Farklı r₁ ≠ r₂ | aₙ = α r₁ⁿ + β r₂ⁿ |
| Çakışık r₁ = r₂ = r | aₙ = (α + βn) rⁿ |

α, β başlangıç koşullarından bulunur.

**Örnek 1**: aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 2, a₁ = 5.
r² − 5r + 6 = 0 ⇒ r = 2, 3. aₙ = α2ⁿ + β3ⁿ. α + β = 2, 2α + 3β = 5 ⇒ β = 1, α = 1. **aₙ = 2ⁿ + 3ⁿ**. (Kontrol: a₂ = 13 = 4 + 9 ✓) {{neden:  ¦ Karakteristik denklemi yaz ¦ Çarpanlara ayırarak karakteristik kökleri bul ¦ Farklı kökler için genel çözümü yaz ¦ Başlangıç koşullarını genel çözümde yerine koy ¦ İki bilinmeyenli denklem sistemini çöz ¦ Bulunan katsayıları genel çözümde yerine yaz ¦ }}

**Örnek 2**: aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 2, a₁ = 7. r² − r − 2 = 0 ⇒ r = 2, −1.
α + β = 2, 2α − β = 7 ⇒ α = 3, β = −1. **aₙ = 3 · 2ⁿ − (−1)ⁿ**. {{neden:  ¦ Karakteristik denklemi yaz ¦ Çarpanlara ayırarak karakteristik kökleri bul ¦ Başlangıç koşullarını genel çözümde yerine koy ¦ Doğrusal denklem sistemini çöz ¦ Katsayıları genel çözümde yerine yaz}}

**Örnek 3 (çakışık)**: aₙ = 6aₙ₋₁ − 9aₙ₋₂, a₀ = 1, a₁ = 6. r² − 6r + 9 = 0 ⇒ r = 3 (çift kat).
aₙ = (α + βn)3ⁿ. a₀: α = 1. a₁: 3(1 + β) = 6 ⇒ β = 1. **aₙ = (1 + n)3ⁿ**. {{neden:  ¦ Karakteristik denklemi yaz ¦ Tam kare olarak çarpanlara ayırıp çakışık kökü bul ¦ Çakışık kök genel çözümünde başlangıç koşullarını kullan ¦ Denklemden β katsayısını çöz ¦ Bulunan katsayıları genel çözümde yerine yaz}}

**Fibonacci**: fₙ = fₙ₋₁ + fₙ₋₂ ⇒ r² − r − 1 = 0 ⇒ r = (1 ± √5)/2. f₀ = 0, f₁ = 1 ile **Binet formülü**:
fₙ = (1/√5)[((1 + √5)/2)ⁿ − ((1 − √5)/2)ⁿ]. {{neden:  ¦ Karakteristik denklemi yaz ¦ İkinci derece denklem formülüyle kökleri bul ¦ Başlangıç koşullarıyla katsayıları belirleyip genel çözümü yaz}}

## 4. Homojen olmayan bağıntılara giriş

aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ + f(n). **Genel çözüm = homojen çözüm + özel çözüm**: aₙ = aₙ⁽ʰ⁾ + aₙ⁽ᵖ⁾. {{neden: -}}

Özel çözüm tahmini:

| f(n) | Denenecek aₙ⁽ᵖ⁾ |
|---|---|
| Sabit d | A |
| Doğrusal (n'nin 1. derece polinomu) | An + B |
| sⁿ (s karakteristik kök değil) | A sⁿ |
| sⁿ (s karakteristik kök) | A n sⁿ |

> ⚠️ Homojen kısmın kökü 1 iken f(n) sabitse A işe yaramaz; An denenir (ör. aₙ = aₙ₋₁ + 3).

**Örnek 4**: aₙ = 3aₙ₋₁ + 4, a₀ = 1. Homojen: α3ⁿ. Özel: A = 3A + 4 ⇒ A = −2. aₙ = α3ⁿ − 2, a₀ = 1 ⇒ α = 3.
**aₙ = 3ⁿ⁺¹ − 2** (1, 7, 25, 79, …). {{neden:  ¦ Sabit özel çözümü bağıntıda yerine koy ¦ Denklemden A sabitini çöz ¦ Homojen ve özel çözümü toplayıp başlangıç koşulunu uygula ¦ Başlangıç denkleminden α katsayısını çöz ¦ Katsayıyı yerine yazıp üslü ifadeyi birleştir}}

**Örnek 5**: aₙ = 3aₙ₋₁ + 2ⁿ, a₀ = 1. Özel: A2ⁿ = 3A2ⁿ⁻¹ + 2ⁿ ⇒ 2A = 3A + 2 ⇒ A = −2. aₙ = α3ⁿ − 2 · 2ⁿ;
a₀ = 1 ⇒ α = 3. **aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹** (1, 5, 19, 65, …). {{neden:  ¦ Üstel özel çözümü bağıntıda yerine koy ¦ İki tarafı ortak üstel terimle sadeleştir ¦ Denklemden A katsayısını çöz ¦ Homojen ve özel çözümleri topla ¦ Başlangıç koşulunu genel çözümde uygula ¦ Denklemden α katsayısını çöz ¦ Katsayıyı yerine yazıp üslü terimleri birleştir}}

**Hanoi yeniden**: Hₙ = 2Hₙ₋₁ + 1: homojen α2ⁿ, özel A = 2A + 1 ⇒ A = −1; H₁ = 1 ⇒ α = 1 ⇒ Hₙ = 2ⁿ − 1 ✓. {{neden: Homojen çözümü yazıp sabit özel çözümü yerine koy ¦ Denklemden A sabitini çöz ¦ Başlangıç koşulunu genel çözümde uygula ¦ Denklemden α katsayısını çöz ¦ Katsayıyı yerine yazarak kapalı formülü elde et}}

## 5. Çözüm stratejisi (vize kontrol listesi)

1. Bağıntının türünü belirle (homojen mi, derece kaç?).
2. Karakteristik denklemi yaz, kökleri bul.
3. Homojen genel çözümü yaz (çakışık köke dikkat).
4. Homojen değilse özel çözümü tahmin et, yerine koy, katsayıyı bul.
5. Başlangıç koşullarıyla sabitleri bul — **toplam çözüme** uygula, homojen kısma değil.
6. İlk 2–3 terimi bağıntıdan da hesaplayıp formülle **kontrol et**.

## Sınavda nasıl çıkar?

- Bir problemi (bit dizisi, merdiven, Hanoi, faiz) yineleme bağıntısıyla modelleme ve başlangıç koşullarını belirleme.
- İkinci dereceden homojen bağıntıyı karakteristik denklemle çözme (farklı ve çakışık kök).
- aₙ = c aₙ₋₁ + f(n) tipinde homojen olmayan bağıntı.
- Bulunan formülü tümevarımla doğrulama.
