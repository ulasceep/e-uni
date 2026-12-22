# Basit Doğrusal Regresyon ve Final Tekrarı

Mühendislikte sık sorulan bir soru şudur: bir değişken değişince diğeri ne kadar değişir? Örneğin sıcaklık arttıkça verim, hız
arttıkça yakıt tüketimi ne olur? **Basit doğrusal regresyon** bu ilişkiyi **y = β₀ + β₁x + ε** modeliyle tanımlar. Bu hafta
korelasyonu, **en küçük kareler (EKK)** doğrusunu, **R²**'yi ve **eğim için çıkarımı** öğreniyor, dönemin genel tekrarını yapıyoruz.

## 1. Saçılım grafiği ve korelasyon

İlk adım (x, y) noktalarını çizmektir. Bu grafik, ilişkinin doğrusal olup olmadığını, yönünü ve aykırı değerleri gösterir.

Hesaplarda üç toplam kullanılır:
- **Sxx = Σ(x − x̄)²**
- **Syy = Σ(y − ȳ)²**
- **Sxy = Σ(x − x̄)(y − ȳ)**

**Örneklem korelasyon katsayısı: r = Sxy/√(Sxx·Syy)**, ve her zaman −1 ≤ r ≤ 1.
- r > 0 artan bir ilişki, r < 0 azalan bir ilişki gösterir.
- |r| 1'e yaklaştıkça noktalar doğruya yaklaşır.
- r yalnızca **doğrusal** ilişkiyi ölçer. y = x² gibi bir ilişkide bile r ≈ 0 çıkabilir.
- **Korelasyon nedensellik değildir.**

## 2. EKK regresyon doğrusu

EKK, hata kareleri toplamını Σ(yᵢ − ŷᵢ)² en küçük yapan doğruyu seçer:

**b₁ = Sxy/Sxx**, **b₀ = ȳ − b₁x̄**, **ŷ = b₀ + b₁x**.

- Doğru her zaman **(x̄, ȳ)** noktasından geçer.
- Artıkların (eᵢ = yᵢ − ŷᵢ) toplamı 0'dır.
- Eğim b₁ şunu söyler: **x bir birim artınca y ortalama b₁ kadar değişir.**
- **Dış kestirim** (veri aralığının dışında tahmin yapmak) risklidir.

**Örnek 1.** x: 1, 2, 3, 4, 5 ve y: 2, 4, 5, 4, 5 olsun.
- Ortalamalar: x̄ = 3, ȳ = 4.
- Toplamlar: Sxx = 10, Sxy = 6, Syy = 6.
- Katsayılar: b₁ = 0,6 ve b₀ = 4 − 0,6·3 = 2,2.
- Doğru: **ŷ = 2,2 + 0,6x**.
- Artıklar: −0,8; 0,6; 1; −0,6; −0,2 (toplamları 0).

## 3. Değişkenlik ayrışımı ve R²

Toplam değişkenlik iki parçaya ayrılır: **SST = SSR + SSE**.
- **SST = Syy**: toplam değişkenlik.
- **SSR = b₁·Sxy**: doğrunun açıkladığı kısım.
- **SSE = Σeᵢ²**: açıklanamayan kısım.

**Belirlilik katsayısı: R² = SSR/SST = 1 − SSE/SST.** Basit regresyonda **R² = r²** olur. {{neden: -}}

**Örnek 1 (devam).**
- SSR = 0,6·6 = 3,6 ve SSE = 2,4.
- R² = 3,6/6 = **0,60**: y'deki değişkenliğin %60'ı x ile açıklanır.
- r = √0,6 ≈ **0,775** (eğim pozitif olduğu için r de pozitif).

## 4. Eğim için çıkarım

**Varsayımlar:** εᵢ hataları bağımsızdır, ortalamaları 0'dır, varyansları σ² ile sabittir ve normal dağılır.

**σ² kestirimi:** **s² = SSE/(n − 2)**. Paydada n − 2 vardır, çünkü iki parametre (b₀ ve b₁) tahmin edilmiştir. {{neden: -}}

**Eğimin standart hatası:** **SH(b₁) = s/√Sxx**.

**Test:** H₀: β₁ = 0 (doğrusal ilişki yok). Test istatistiği **T = b₁/SH(b₁)**, serbestlik derecesi n − 2. {{neden: -}}

**Güven aralığı:** **b₁ ± t_{α/2; n−2}·SH(b₁)**.

**Örnek 1 (devam).**
- s² = 2,4/3 = 0,8 ve SH = √(0,8/10) ≈ 0,283.
- T = 0,6/0,283 ≈ **2,12**. Bu değer t₀,₀₂₅;₃ = 3,182'den küçük olduğu için H₀ **reddedilmez** (p ≈ 0,12).
- R² = 0,6 olsa bile n = 5 gibi küçük bir örneklemde kanıt yetersizdir.

**Örnek 2 (sıcaklık–verim).**

| Sıcaklık x (°C) | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|
| Verim y (%) | 12 | 18 | 25 | 28 | 36 | 41 |

- Toplamlar: Sxx = 1750, Sxy = 1010.
- Katsayılar: b₁ ≈ 0,5771 ve b₀ ≈ 6,467.
- Doğru: **ŷ ≈ 6,467 + 0,577x**.
- Uyum: R² ≈ 0,992.
- Hata: s² ≈ 1,105 ve SH(b₁) ≈ 0,0251.
- Test: T ≈ 22,97, çok güçlü biçimde **reddedilir**.
- Eğim için %95 güven aralığı: 0,577 ± 2,776·0,0251 ⇒ **(0,507; 0,647)**.
- x = 45 °C için tahmin: ŷ ≈ **32,4**.

## 5. Final tekrarı: hangi yöntem ne zaman?

| Durum | Araç |
|---|---|
| Veriyi özetleme | x̄, medyan, s, çeyrekler, kutu grafiği |
| Olay olasılıkları | Toplama/çarpma kuralı, koşullu olasılık, Bayes |
| Sayılabilir sonuçlar | Binom, Poisson, geometrik, hipergeometrik |
| Sürekli ölçümler | Düzgün, üstel, **normal** (standartlaştırma Z = (X − μ)/σ) |
| İki değişken | Ortak dağılım, kovaryans, korelasyon |
| Ortalamanın dağılımı | **MLT**: X̄ ≈ N(μ, σ²/n) |
| Parametre tahmini | Moment yöntemi, **EYO**, yansızlık |
| Aralık tahmini | z / t / oran / varyans güven aralıkları |
| Karar | z, t, oran testleri; p-değeri; I./II. tip hata, güç |
| Karşılaştırma | İki örneklem t, eşleştirilmiş t, iki oran, ki-kare |
| İlişki | Korelasyon, regresyon, R², eğim testi |

**Sık yapılan hatalar:**
- Örneklem varyansında n − 1 yerine n kullanmak.
- σ bilinmezken z kullanmak (küçük n'de t gerekir).
- p-değerini "H₀'ın doğru olma olasılığı" sanmak.
- Bağımsız ve eşleştirilmiş tasarımları karıştırmak.
- Korelasyonu nedensellik saymak.

## Sınavda nasıl çıkar?

- Verilen tablodan Sxx, Sxy hesaplayıp EKK doğrusunu bulma; eğimi yorumlama; tahmin yapma.
- r, R² ve SSE hesaplama; R² = r² ilişkisi.
- Eğim için t testi ve güven aralığı.
- Dönemin tüm konularından karma problemler.
