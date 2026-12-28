# Determinant ve Özellikleri

**Determinant**, her kare matrise bir sayı karşılık getirir ve matris hakkında çok şey söyler: **det A ≠ 0 ⇔ A tersinir**. Geometrik olarak
determinant, matrisin alanı/hacmi ne kadar büyüttüğünü (ve yönü çevirip çevirmediğini) gösterir. Bu hafta determinantı **2 × 2 ve 3 × 3
formülleriyle**, **kofaktör açılımıyla** ve **satır işlemleriyle** hesaplamayı ve determinantın **temel özelliklerini** öğreniyoruz.

## 1. 2 × 2 ve 3 × 3 determinant

- **2 × 2**: det [a b; c d] = **ad − bc**. Örnek: det [3 1; 4 2] = 6 − 4 = 2. {{neden:  ¦ Köşegen çarpımlarının farkı kuralını verilen matrise uygula}}
- **3 × 3 (Sarrus kuralı)**: ilk iki sütunu sağa tekrar yaz; sağa inen üç köşegenin çarpımlarını topla, sola inenleri çıkar.
  A = [2 −1 3; 1 4 0; 5 2 1]: (2·4·1 + (−1)·0·5 + 3·1·2) − (3·4·5 + 2·0·2 + (−1)·1·1) = (8 + 0 + 6) − (60 + 0 − 1) = **−45**. {{neden: Sarrus kuralıyla sağ ve sol köşegen çarpımlarının farkını al}}
- **Uyarı**: Sarrus kuralı yalnızca 3 × 3 için geçerlidir; 4 × 4'e uygulanmaz!

## 2. Kofaktör (Laplace) açılımı

- **Minör** Mᵢⱼ: i. satır ve j. sütun silinince kalan matrisin determinantı.
- **Kofaktör** Cᵢⱼ = **(−1)ⁱ⁺ʲ Mᵢⱼ**. İşaret deseni: [+ − +; − + −; + − +]. {{neden: -}}
- **Herhangi bir satır veya sütun boyunca**: det A = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + … + aᵢₙCᵢₙ. {{neden: -}}
- **Strateji**: en çok sıfır içeren satırı/sütunu seç.

**Örnek**: [1 2 0; 0 3 1; 2 0 4], 1. satır: 1·(12 − 0) − 2·(0 − 2) + 0 = **16**.

## 3. Satır işlemlerinin etkisi

| Satır işlemi | Determinanta etkisi |
|---|---|
| İki satırın yerini değiştirmek | **İşaret değişir** (×(−1)) |
| Bir satırı c ile çarpmak | **c ile çarpılır** |
| Bir satıra başka satırın katını eklemek | **Değişmez** |

**Yöntem**: satır işlemleriyle üçgen biçime getir, değişimleri kaydet, köşegeni çarp. Büyük matrislerde en hızlı yoldur
(n! yerine ~n³ işlem).

## 4. Temel özellikler

- **Üçgen (ve köşegen) matris**: det = köşegen elemanlarının çarpımı. det [2 0 0 0; 5 −1 0 0; 3 7 4 0; 1 2 9 3] = 2·(−1)·4·3 = −24. {{neden: Alt üçgen matrisin determinantını ana köşegen elemanlarını çarparak bul}}
- **det(Aᵀ) = det A** ⇒ satırlar için söylenen her şey sütunlar için de geçerlidir. {{neden: -}}
- **det(AB) = det A · det B** (ama det(A + B) ≠ det A + det B genel olarak!).
- **det(A⁻¹) = 1/det A**; **det(cA) = cⁿ det A** (n × n). A 3 × 3, det A = −45 ⇒ det(2A) = 8·(−45) = −360. {{neden:  ¦  ¦  ¦ Skaler çarpımın determinant kuralını üçüncü mertebe matrise uygula}}
- Bir satırı (sütunu) sıfır olan, iki satırı eşit veya **orantılı** olan matrisin determinantı **0**'dır.
  Örnek: [1 2 3 4; 2 3 4 5; 3 4 5 6; 1 1 1 2]'de R₃ = 2R₂ − R₁ ⇒ det = 0. {{neden: Satırlar arasında lineer bağımlılık ilişkisi bulunduğunu fark et ¦ Satırları lineer bağımlı olan matrisin determinantı sıfırdır}}
- **det A ≠ 0 ⇔ A tersinir** (tersinir matris teoremine eklenir).

## 5. Özel determinantlar

- **Vandermonde**: det [1 a a²; 1 b b²; 1 c c²] = **(b − a)(c − a)(c − b)**. a, b, c farklıysa sıfırdan farklı
  ⇒ farklı üç noktadan tek bir parabol geçer. {{neden: -}}
- **Parametreli**: det [x 1 1; 1 x 1; 1 1 x] = **(x − 1)²(x + 2)** (satırları toplayıp ortak çarpan çıkararak).
- **Üç köşegenli**: köşegeni 2, yan köşegenleri 1 olan n × n matrisin determinantı n + 1'dir (yineleme Dₙ = 2Dₙ₋₁ − Dₙ₋₂).

## 6. Geometrik anlam

- 2 × 2: sütun vektörlerinin oluşturduğu **paralelkenarın alanı** = |det|.
- 3 × 3: üç vektörün oluşturduğu **paralelyüzün hacmi** = |det| (= |u · (v × w)|).
- İşaret yönelimi gösterir: negatif ⇒ dönüşüm "aynalama" içerir. det = 0 ⇒ alan/hacim çöker (boyut düşer). {{neden: -}}

## Sınavda nasıl çıkar?

- 3 × 3 (Sarrus/kofaktör) ve 4 × 4 (satır işlemleri + kofaktör) determinant hesabı.
- Özelliklerle hesap: det(2A⁻¹Aᵀ), det(AB), satır işlemi sonrası determinant.
- Determinantı sıfır yapan parametre değerleri; Vandermonde ve simetrik desenli matrisler.
- Alan/hacim hesabı; özelliklerin ispatı (ör. det A⁻¹ = 1/det A).
