# Diziler

Matematik II'nin ilk bölümü **sonsuz süreçleri** inceler: 1, 1/2, 1/4, 1/8, … gibi bir sayı listesi nereye gider? Bu hafta dizinin
tanımını, **limitini**, limit kurallarını, **sıkıştırma teoremini**, **monoton ve sınırlı diziler** teoremini ve özyinelemeli dizileri
öğreniyoruz. Diziler, gelecek haftaların konusu olan **sonsuz serilerin** temelidir.

## 1. Tanım

Bir **dizi**, pozitif tam sayılardan gerçel sayılara bir fonksiyondur: n ↦ aₙ. Gösterim: {aₙ} veya (a₁, a₂, a₃, …).

- Genel terimle: aₙ = n/(n + 1) ⇒ 1/2, 2/3, 3/4, … {{neden:  ¦ Sırayla pozitif tam sayıları n yerine koyarak terimleri yaz}}
- Özyinelemeli: a₁ = 1, aₙ₊₁ = 2aₙ + 1 ⇒ 1, 3, 7, 15, … (aₙ = 2ⁿ − 1). {{neden:  ¦ Her terimi önceki terimden özyineleme kuralıyla üret}}

## 2. Limit ve yakınsaklık

lim (n→∞) aₙ = L: her ε > 0 için öyle bir N vardır ki n > N iken |aₙ − L| < ε.
Limit varsa (sonlu) dizi **yakınsak**, yoksa **ıraksak**tır (∞'a gitmesi veya salınması).

**Örnek (tanımla)**: aₙ = 1/n → 0. ε verilsin; N > 1/ε seçilirse n > N için |1/n − 0| = 1/n < ε. {{neden:  ¦ Eşitsizliği n cinsinden çözerek yakınsaklık tanımını doğrula}}

**Fonksiyon bağlantısı**: f(x) için lim (x→∞) f(x) = L ve aₙ = f(n) ise aₙ → L. Bu sayede **L'Hôpital** kullanılabilir:
lim ln n / n = lim (1/x)/1 = 0.

## 3. Limit kuralları ve teoremler

Yakınsak dizilerde toplam, fark, çarpım, bölüm (payda limiti ≠ 0), sabitle çarpım kuralları geçerlidir.

**Rasyonel ifadeler**: en yüksek kuvvete böl. (3n² + 2n)/(5n² − 1) → **3/5**.

**Eşlenik**: √(n² + 3n) − n = 3n / (√(n² + 3n) + n) → 3/2. {{neden: Pay ve paydayı eşlenikle çarp, sonra n parantezine alıp limit al}}

**Sıkıştırma teoremi**: bₙ ≤ aₙ ≤ cₙ ve bₙ, cₙ → L ise aₙ → L.
−1/n ≤ (sin n)/n ≤ 1/n ⇒ (sin n)/n → 0. Sonuç: |aₙ| → 0 ise aₙ → 0. {{neden:  ¦ Sinüsün sınırlı olmasından yararlanıp ifadeyi n ile böl ¦ Alt ve üst sınırlar sıfıra gittiğinden sıkıştırma teoremini uygula}}

**Sürekli fonksiyon teoremi**: aₙ → L ve f, L'de sürekli ise f(aₙ) → f(L).

**Önemli limitler**:

| Limit | Değer |
|---|---|
| rⁿ | 0 (\|r\| < 1), 1 (r = 1), ıraksak (r > 1 veya r ≤ −1) |
| n^(1/n) | 1 |
| c^(1/n), c > 0 | 1 |
| (1 + x/n)ⁿ | eˣ |
| ln n / n | 0 |
| nᵏ / aⁿ (a > 1) | 0 |
| aⁿ / n! | 0 |
| n! / nⁿ | 0 |

Büyüme sıralaması: ln n ≪ nᵏ ≪ aⁿ ≪ n! ≪ nⁿ.

**1^∞ belirsizliği**: (1 − 1/n)^(2n) → e⁻²; (n/(n + 2))ⁿ = (1 − 2/(n + 2))ⁿ → e⁻²; (1 + 1/(2n))^(3n) → e^(3/2). {{neden: Temel e limitini kullanarak üssü katsayılarla düzenle ¦ Payı paydaya bölerek temel e limiti biçimine getir ¦ Üssü paydadaki terimle eşleştirerek temel e limitini uygula}}

**Baskın terim**: (2ⁿ + 3ⁿ)^(1/n) = 3 · ((2/3)ⁿ + 1)^(1/n) → **3**. {{neden: Kök içinde en hızlı büyüyen üstel terimin parantezine al}}

## 4. Monoton ve sınırlı diziler

- **Artan**: aₙ₊₁ ≥ aₙ; **azalan**: aₙ₊₁ ≤ aₙ (monoton). Kontrol: aₙ₊₁ − aₙ'nin işareti, aₙ₊₁/aₙ ile 1'in karşılaştırılması veya f'(x)'in işareti. {{neden: -}}
- **Sınırlı**: her n için m ≤ aₙ ≤ M.
- **Monoton yakınsaklık teoremi**: monoton ve sınırlı her dizi yakınsaktır.
- Yakınsak her dizi sınırlıdır; tersi doğru değildir: (−1)ⁿ sınırlı ama ıraksaktır.

Örnek: aₙ = n/(n² + 1). f(x) = x/(x² + 1), f'(x) = (1 − x²)/(x² + 1)² ≤ 0 (x ≥ 1) ⇒ azalan; 0 < aₙ ≤ 1/2 ⇒ yakınsak (limit 0). {{neden:  ¦ Diziyi sürekli fonksiyona genişletip bölüm kuralıyla türevini al ¦ Türev negatif olduğundan dizi azalan, terimler pozitif olduğundan sınırlı ¦ Monoton ve sınırlı dizi teoremi gereği dizi yakınsaktır}}

## 5. Özyinelemeli diziler

Adımlar: (1) tümevarımla sınırlı olduğunu, (2) monoton olduğunu göster, (3) limit L varsa L = f(L) denklemini çöz.

**Örnek**: a₁ = √2, aₙ₊₁ = √(2 + aₙ). Tümevarımla aₙ < 2 ve aₙ₊₁ > aₙ ⇒ yakınsak. L = √(2 + L) ⇒ L² − L − 2 = 0 ⇒ L = 2
(L = −1 reddedilir, çünkü aₙ > 0). {{neden:  ¦ Dizinin üstten sınırlı ve artan olduğunu tümevarımla göster ¦ Monoton yakınsaklık teoremiyle dizinin yakınsak olduğuna karar ver ¦ Özyineleme bağıntısında iki tarafın limitini alarak L denklemini yaz ¦ İki tarafın karesini al ve terimleri tek tarafta topla ¦ Denklemi çarpanlarına ayırıp pozitif terimli dizi için uygun kökü seç}}

**Örnek**: a₁ = 2, aₙ₊₁ = (aₙ + 3/aₙ)/2 (Newton yöntemi) ⇒ L = (L + 3/L)/2 ⇒ L² = 3 ⇒ L = √3; a₃ ≈ 1,7321 (çok hızlı yakınsar). {{neden:  ¦ Özyineleme bağıntısında iki tarafın limitini al ¦ Paydadan kurtulup terimleri düzenleyerek L karesini yalnız bırak ¦ Terimler pozitif olduğundan denklemin pozitif karekökünü al ¦ Özyineleme formülünü art arda uygulayarak ilk terimleri bul}}

> ⚠️ L = f(L) çözümü yalnızca limit **varsa** geçerlidir. aₙ₊₁ = 2aₙ, a₁ = 1 için L = 2L ⇒ L = 0 bulunur ama dizi 2ⁿ⁻¹ → ∞'dur.

## Sınavda nasıl çıkar?

- Rasyonel, köklü, üstel ve faktöriyelli dizilerin limitleri; 1^∞ belirsizliği.
- Sıkıştırma teoremiyle limit.
- Monotonluk ve sınırlılık gösterip yakınsaklık kararı.
- Özyinelemeli dizide tümevarım + limit bulma.
- ε–N tanımıyla basit bir limit ispatı.
