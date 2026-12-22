# Olasılığın Temelleri ve Sayma

Rastgelelik mühendisliğin her yerinde: bir parçanın kusurlu çıkması, bir paketin ağda kaybolması, bir deprem yükü… Olasılık,
belirsizliği **sayılarla ifade etmenin** dilidir. Bu hafta **örnek uzay ve olay** kavramlarını, olasılığın **aksiyomlarını**
ve eş olasılıklı durumlarda olasılık hesaplamak için gereken **sayma tekniklerini** (permütasyon, kombinasyon) öğreniyoruz.

## 1. Deney, örnek uzay, olay

- **Rastgele deney**: sonucu önceden kesin bilinemeyen, tekrarlanabilir işlem.
- **Örnek uzay S**: tüm olası sonuçların kümesi. İki zar: S = {(i, j) : i, j = 1, …, 6}, |S| = 36. {{neden: İki zarın sıralı ikililerini çarpma kuralıyla say}}
- **Olay**: S'nin alt kümesi. "Toplam 7" = {(1, 6), (2, 5), …, (6, 1)} (6 eleman).

**Küme işlemleri**: A ∪ B (A veya B), A ∩ B (A ve B), Aᶜ (A değil), A \ B.
**Ayrık (bağdaşmaz)** olaylar: A ∩ B = ∅. **De Morgan**: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ, (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ. {{neden: -}}

## 2. Olasılık aksiyomları (Kolmogorov)

1. P(A) ≥ 0. 2. P(S) = 1. 3. Ayrık A₁, A₂, … için P(∪Aᵢ) = ΣP(Aᵢ). {{neden: -}}

**Sonuçlar**:
- **P(Aᶜ) = 1 − P(A)** ("en az bir" sorularının anahtarı), P(∅) = 0.
- A ⊂ B ⇒ P(A) ≤ P(B). {{neden:  ¦ B'yi ayrık iki parçaya bölüp toplamsallık aksiyomunu kullan}}
- **Toplama kuralı**: **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**. {{neden: İki kez sayılan kesişimi toplamdan bir kez çıkar}}
  Örn. P(A) = 0,6, P(B) = 0,5, P(A ∩ B) = 0,3 ⇒ P(A ∪ B) = 0,8; P(hiçbiri) = 0,2. {{neden:  ¦ Toplama kuralıyla birleşimi, tümleyenle hiçbiri olasılığını belirle}}
- Üç olay: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C). {{neden: Üç küme için içerme-dışlama ilkesini uygula}}

## 3. Eş olasılıklı örnek uzay

Tüm sonuçlar eşit olasılıklıysa: **P(A) = |A| / |S|**.
İki zar: P(toplam 7) = 6/36 = 1/6; P(çift gelir veya toplam 8) = (6 + 5 − 1)/36 = 10/36 = 5/18. {{neden:  ¦ İstenen ikili sayısını tüm sonuç sayısına böl ¦ Toplama kuralıyla kesişimi çıkarıp örnek uzay sayısına böl}}

## 4. Sayma teknikleri

**Çarpma ilkesi**: k adımlı işlemde adımların n₁, n₂, … seçeneği varsa toplam n₁·n₂·…. Örn. 3 harf + 3 rakam plaka eki: 26³·10³.

**Permütasyon (sıra önemli)**:
- n nesnenin sıralanışı: **n!**
- n'den r'li sıralı seçim: **P(n, r) = n!/(n − r)!**. P(10, 3) = 720. {{neden:  ¦ Permütasyon formülünde n ve r değerlerini yerine koy}}
- Tekrarlı nesneler: n!/(n₁!n₂!…). "İSTATİSTİK" (İ3, S2, T3, A, K): 10!/(3!2!3!) = **50400**.
- Dairesel sıralama: (n − 1)!. 6 kişi yuvarlak masa: 120.

**Kombinasyon (sıra önemsiz)**: **C(n, r) = n!/(r!(n − r)!)**. C(10, 3) = 120, C(52, 5) = 2 598 960. {{neden:  ¦ Kombinasyon formülünde verilen değerleri yerine koy}}

**Hangisi?** "Başkan, yardımcı, sekreter" → permütasyon; "3 kişilik komisyon" → kombinasyon.

## 5. Klasik örnekler

- **Kalite kontrol**: 12 parçanın 3'ü kusurlu, rastgele 4 parça seçiliyor.
  P(tam 1 kusurlu) = C(3,1)C(9,3)/C(12,4) = 3·84/495 = **28/55**. P(en az 1 kusurlu) = 1 − C(9,4)/C(12,4) = 1 − 126/495 = **41/55**. {{neden: İstenen kombinasyon çarpımını tüm seçim sayısına böl ¦ Tümleyen olay olarak hiç kusurlu olmama olasılığını çıkar}}
- **En az bir**: 4 zar atışında en az bir 6: 1 − (5/6)⁴ = 671/1296 ≈ **0,518**.
- **Doğum günü problemi**: 23 kişide en az iki kişinin doğum günü aynı: 1 − (365·364·…·343)/365²³ ≈ **0,507**.
- **Yan yana**: 6 kişi sıraya diziliyor; A ile B yan yana: 2·5!/6! = **1/3**.

## Sınavda nasıl çıkar?

- Olayları küme işlemleriyle yazma, toplama kuralı ve tümleyen.
- Permütasyon/kombinasyon ayrımı; komisyon, şifre, dizilim soruları.
- Kalite kontrol (hipergeometrik yapı), "en az bir", doğum günü tipi sorular.
