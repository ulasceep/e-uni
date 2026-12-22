# Satır, Sütun ve Sıfır Uzayı; Rank

Her matris kendisiyle birlikte birkaç **alt uzay** taşır. Bu uzaylar Ax = b sisteminin davranışını tamamen anlatır: **hangi b'ler için
çözüm var** (sütun uzayı), **çözüm ne kadar serbest** (sıfır uzayı). Bu hafta **satır uzayı, sütun uzayı ve sıfır uzayının** tabanlarını
bulmayı, **rankı** ve lineer cebirin en önemli sayım teoremi olan **rank–sıfırlık teoremini** öğreniyoruz.

## 1. Tanımlar (A m × n)

| Uzay | Tanım | Nerede yaşar |
|---|---|---|
| **Satır uzayı** R(A) | Satırların gerdiği uzay | ℝⁿ |
| **Sütun uzayı** C(A) | Sütunların gerdiği uzay = {Ax : x ∈ ℝⁿ} | ℝᵐ |
| **Sıfır uzayı** N(A) | {x : Ax = 0} (çekirdek) | ℝⁿ |
| Sol sıfır uzayı N(Aᵀ) | {y : Aᵀy = 0} | ℝᵐ |

**Ax = b çözülebilir ⇔ b ∈ C(A)** (Ax, sütunların lineer birleşimidir).

## 2. Taban bulma — tek eliminasyonla üç uzay

A'yı İSBB'ye (R) getir:
- **Satır uzayı tabanı**: R'nin **sıfır olmayan satırları** (satır işlemleri satır uzayını değiştirmez).
- **Sütun uzayı tabanı**: R'de öncü bulunan sütunların **A'daki karşılıkları** (orijinal sütunlar!). Satır işlemleri sütun
  uzayını değiştirir ama sütunlar arasındaki **bağıntıları korur**.
- **Sıfır uzayı tabanı**: Rx = 0'ı çöz; her serbest değişkene sırayla 1 ver.

**Örnek**: A = [1 2 0 1 3; 2 4 1 4 7; 1 2 2 3 5; 3 6 1 5 10] ⇒ R = [1 2 0 0 3; 0 0 1 0 1; 0 0 0 1 0; 0 0 0 0 0]. {{neden:  ¦ Satır işlemleriyle matrisi indirgenmiş satır basamak biçimine getir}}
- Öncüler 1, 3, 4. sütunlarda ⇒ **rank 3**.
- R(A) tabanı: (1, 2, 0, 0, 3), (0, 0, 1, 0, 1), (0, 0, 0, 1, 0).
- C(A) tabanı: A'nın 1., 3., 4. sütunları (1, 2, 1, 3), (0, 1, 2, 1), (1, 4, 3, 5).
- N(A): x₂ = s, x₅ = t serbest ⇒ x₁ = −2s − 3t, x₃ = −t, x₄ = 0 ⇒ taban (−2, 1, 0, 0, 0), (−3, 0, −1, 0, 1). {{neden: Pivot olmayan sütunların değişkenlerini serbest parametre olarak seç ¦ İndirgenmiş matrisin satırlarından temel değişkenleri parametrelerle ifade et ¦ Parametrelerin katsayı vektörlerini ayırarak sıfır uzayı tabanını yaz}}

## 3. Rank ve sıfırlık

- **rank A** = öncü sayısı = dim C(A) = **dim R(A)** (satır rankı = sütun rankı!). Ayrıca rank A = rank Aᵀ.
- **sıfırlık (nullity)** = dim N(A) = serbest değişken sayısı.
- rank A ≤ min(m, n). {{neden: -}}

**Rank–sıfırlık teoremi**: **rank A + dim N(A) = n** (sütun sayısı).
Örnekte: 3 + 2 = 5 ✓. {{neden:  ¦ Önceki örneğin rank ve sıfır uzayı boyutunu toplayarak doğrula}}

## 4. Rank ile sistemlerin çözülebilirliği

Ax = b için **[A | b]** genişletilmiş matris:
- **rank A < rank [A | b]** ⇒ **çözüm yok**.
- **rank A = rank [A | b] = n** ⇒ **tek çözüm**. {{neden:  ¦ Sistem tutarlıdır ve serbest değişken kalmadığından tek çözüm vardır}}
- **rank A = rank [A | b] < n** ⇒ **sonsuz çözüm** (n − rank serbest parametre). {{neden:  ¦ Sistem tutarlıdır ve serbest değişkenler bulunduğundan sonsuz çözüm vardır}}

**Örnek**: B = [1 −1 2; 2 1 1; 3 0 3], rank 2 (R₃ = R₁ + R₂). Bx = b çözülebilir ⇔ b₃ = b₁ + b₂.
b = (1, 3, 4) ⇒ çözüm var (sonsuz); b = (1, 3, 2) ⇒ yok. {{neden:  ¦ Satır bağıntısının genişletilmiş sütunda da korunması tutarlılık şartıdır ¦  ¦ İlk vektör tutarlılık şartını sağlar, ikinci vektörü sına ¦ İkinci vektör tutarlılık şartını bozduğundan çözüm bulunmaz}}

**Genel çözüm** = özel çözüm + N(A): çözüm kümesi, sıfır uzayının kaydırılmış bir kopyasıdır.

## 5. Tersinir matris teoremine eklemeler (n × n)

A tersinir ⇔ **rank A = n** ⇔ **N(A) = {0}** ⇔ sütunlar ℝⁿ'in tabanı ⇔ satırlar ℝⁿ'in tabanı ⇔ det A ≠ 0.

**Parametreli rank**: C = [1 2 1; 2 k 3; 3 6 k], det C = (k − 3)(k − 4) ⇒ k = 3 veya 4 için rank 2, diğer k için rank 3. {{neden: Matrisin determinantını çarpanlarına ayırarak kritik değerleri belirle ¦ Determinantın sıfır olduğu değerlerde rank düşer, diğerlerinde tam ranktır}}

## 6. Geometrik tablo

- C(A) ⊆ ℝᵐ ve N(Aᵀ) ⊆ ℝᵐ: boyutları r ve m − r.
- R(A) ⊆ ℝⁿ ve N(A) ⊆ ℝⁿ: boyutları r ve n − r.
- R(A) ile N(A) birbirine **diktir** (Ax = 0 ⇔ x her satıra dik); 14. haftada dik tümleyen olarak göreceğiz.

## Sınavda nasıl çıkar?

- Verilen matrisin satır, sütun ve sıfır uzayı tabanları; rank ve sıfırlık.
- Rank–sıfırlık teoremiyle boyut soruları (ör. 5 × 7 matris, rank 4 ⇒ dim N = 3).
- b ∈ C(A) koşulunu bulma; rank ile çözüm sayısı tartışması; parametreli rank.
