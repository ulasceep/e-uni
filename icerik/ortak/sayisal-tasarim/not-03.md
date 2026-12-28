# Mantık Kapıları

Boole cebrindeki her işlem, donanımda bir **mantık kapısı** ile gerçeklenir. Kapılar birleştirilerek toplayıcılar, çoklayıcılar ve
sonunda işlemciler oluşur. Bu hafta temel ve türetilmiş kapıları, doğruluk tablolarını, zamanlama diyagramlarını, bir devreden ifade
çıkarmayı (analiz) ve ifadeden devre kurmayı (sentez), kapı gecikmesini ve entegre devre ailelerini işliyoruz.

## 1. Temel kapılar

| Kapı | İfade | Çıkış 1 olur… | 2 girişli doğruluk (00, 01, 10, 11) |
|---|---|---|---|
| AND | F = AB | tüm girişler 1 ise | 0 0 0 1 |
| OR | F = A + B | en az bir giriş 1 ise | 0 1 1 1 |
| NOT (inverter) | F = A' | giriş 0 ise | — |
| Tampon (buffer) | F = A | giriş 1 ise | — |

## 2. Türetilmiş kapılar

| Kapı | İfade | Doğruluk (00, 01, 10, 11) | Not |
|---|---|---|---|
| NAND | (AB)' | 1 1 1 0 | **Evrensel kapı** |
| NOR | (A + B)' | 1 0 0 0 | **Evrensel kapı** |
| XOR | A ⊕ B = A'B + AB' | 0 1 1 0 | Girişler farklıysa 1 |
| XNOR | (A ⊕ B)' = AB + A'B' | 1 0 0 1 | Girişler eşitse 1 (eşitlik kapısı) |

**XOR özellikleri**:
- x ⊕ 0 = x, x ⊕ 1 = x', x ⊕ x = 0, x ⊕ x' = 1. {{neden: XOR işleminin temel özdeşliklerini tanımla}}
- Değişmeli ve birleşmeli: A ⊕ B ⊕ C = 1 ⇔ **tek sayıda** giriş 1 (tek fonksiyon) ⇒ **çift eşlik** üretici/denetleyici. {{neden:  ¦ Tek sayıda birde çıkış vermesi eşlik devresi olarak kullanılmasını sağlar}}
- **Kontrollü tersleyici**: B ⊕ K, K = 0 ise B, K = 1 ise B' (toplayıcı-çıkarıcıda kullanılır, 8. hafta).

**Çok girişli kapılar**: AND/OR/NAND/NOR çok girişli olabilir. Dikkat: 3 girişli NAND = (ABC)', ama ((AB)'C)' ≠ (ABC)'
(NAND birleşmeli değildir).

## 3. Devre analizi: devreden ifadeye

Girişten çıkışa doğru her kapının çıkışını yaz.

**Örnek**: G1 = NAND(A, B), G2 = XOR(B, C), F = NOR(G1, G2).
F = ((AB)' + (B ⊕ C))' = AB · (B ⊕ C)' = AB(BC + B'C') = ABC.
Yani bu devre yalnızca A = B = C = 1'de 1 verir (3 girişli AND'e eşdeğer). {{neden:  ¦ De Morgan uygulayıp XNOR açılımını dağıtarak sadeleştir}}

**Örnek**: F = NOR(A, B) OR (NOT B AND C) = (A + B)' + B'C = A'B' + B'C = B'(A' + C). {{neden: Kapıları Boole ifadesine çevir, De Morgan uygula ve ortak paranteze al}}

## 4. Sentez: ifadeden devreye

F = AB + A'C: 1 NOT (A'), 2 AND (AB, A'C), 1 OR ⇒ **iki seviyeli** (AND-OR) devre (NOT girişte sayılmaz). {{neden: İfadedeki her işlem için gereken temel mantık kapılarını say ¦ }}

- **Kapı sayısı** ve **giriş (literal) sayısı** maliyet ölçüsüdür. AB + A'C: 3 kapı (NOT hariç), 6 kapı girişi.
- Sadeleştirme (Boole cebri, K-map) maliyeti düşürür.

## 5. Zamanlama diyagramı

Girişlerin zaman içindeki değişimine göre çıkışın dalga biçimi. Her zaman aralığında doğruluk tablosu uygulanır.

Örnek (her aralık birim süre): A = 0 0 1 1 0 1, B = 0 1 0 1 1 1 ⇒ AND: 0 0 0 1 0 1; OR: 0 1 1 1 1 1; XOR: 0 1 1 0 1 0. {{neden:  ¦ Her zaman dilimindeki A ve B bitlerine kapı kurallarını uygula}}

## 6. Kapı gecikmesi

Girişteki değişimin çıkışa yansıması **yayılma gecikmesi** (t_pd) kadar sürer (ns mertebesinde).
- Devrenin gecikmesi = girişten çıkışa **en uzun yol** (kritik yol) üzerindeki kapı gecikmelerinin toplamı.
- İki seviyeli SOP devresi: NOT + AND + OR ⇒ 3 kapı gecikmesi (tümleyenler hazırsa 2).
- Farklı yollardaki gecikme farkları kısa süreli yanlış çıkışlara (**glitch / hazard**) yol açabilir: F = A + A' ideal olarak hep 1,
  ama NOT gecikmesi yüzünden A 1'den 0'a inerken kısa bir 0 darbesi oluşabilir.

## 7. Entegre devreler ve mantık aileleri

- **TTL 74xx serisi**: 7400 (4 adet 2 girişli NAND), 7402 (4 × NOR), 7404 (6 × NOT), 7408 (4 × AND), 7432 (4 × OR), 7486 (4 × XOR).
- **CMOS**: düşük güç tüketimi, günümüz işlemcilerinin teknolojisi; NAND ve NOR en az transistörle yapılan kapılardır (CMOS NAND: 4
  transistör, AND: 6).
- **Pozitif mantık**: yüksek gerilim = 1. **Yelpaze çıkışı (fan-out)**: bir kapı çıkışının sürebileceği giriş sayısı.

## Sınavda nasıl çıkar?

- Kapı devresinden Boole ifadesi ve doğruluk tablosu çıkarma, sadeleştirme.
- İfadeyi kapılarla çizme; kapı ve giriş sayısı.
- Zamanlama diyagramından çıkış dalga biçimi.
- XOR/XNOR özellikleri, eşlik üretici.
- Kritik yol gecikmesi hesabı.
