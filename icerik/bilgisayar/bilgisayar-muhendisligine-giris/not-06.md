# Mantık Kapıları ve Boole Cebrine Giriş

İşlemcinin toplama yapması, belleğin bit saklaması, bir alarmın "kapı açık VE sistem kurulu" olduğunda çalması… Hepsi **mantık
kapılarıyla** kurulur. Bu hafta Boole cebrinin temel işlemlerini ve kurallarını, mantık kapılarını, doğruluk tablosu çıkarmayı,
ifade sadeleştirmeyi ve ilk aritmetik devre olan **yarım/tam toplayıcıyı** öğreniyoruz. (Ayrıntılı tasarım Sayısal Tasarım dersinde.)

## 1. Boole değişkenleri ve işlemler

Değişkenler yalnızca 0 (yanlış) veya 1 (doğru) değerini alır.

| İşlem | Gösterim | 1 olduğu durum |
|---|---|---|
| VE (AND) | A · B, AB | İkisi de 1 |
| VEYA (OR) | A + B | En az biri 1 |
| DEĞİL (NOT) | A' veya Ā | A = 0 |
| ÖZEL VEYA (XOR) | A ⊕ B | Değerler farklı |

İşlem önceliği: **DEĞİL > VE > VEYA** (parantez önce).

## 2. Mantık kapıları

| Kapı | İfade | A=0,B=0 | 0,1 | 1,0 | 1,1 |
|---|---|---|---|---|---|
| AND | AB | 0 | 0 | 0 | 1 |
| OR | A + B | 0 | 1 | 1 | 1 |
| NAND | (AB)' | 1 | 1 | 1 | 0 |
| NOR | (A + B)' | 1 | 0 | 0 | 0 |
| XOR | A ⊕ B | 0 | 1 | 1 | 0 |
| XNOR | (A ⊕ B)' | 1 | 0 | 0 | 1 |

> 💡 **NAND ve NOR evrensel kapılardır**: yalnızca NAND ile NOT, AND, OR (dolayısıyla her devre) kurulabilir.
> NOT A = (AA)'; AND = NAND'ın tersi; OR: A + B = (A'B')' = NAND(A', B').

## 3. Boole cebri kuralları

| Kural | VE biçimi | VEYA biçimi |
|---|---|---|
| Etkisiz eleman | A · 1 = A | A + 0 = A |
| Yutan eleman | A · 0 = 0 | A + 1 = 1 |
| Tekrar | A · A = A | A + A = A |
| Tümleyen | A · A' = 0 | A + A' = 1 |
| Değişme, birleşme | AB = BA | A + B = B + A |
| Dağılma | A(B + C) = AB + AC | A + BC = (A + B)(A + C) |
| Yutma | A(A + B) = A | A + AB = A |
| **De Morgan** | (AB)' = A' + B' | (A + B)' = A'B' |
| Çift tümleyen | (A')' = A | |

Ek kullanışlı özdeşlikler: A + A'B = A + B; AB + AB' = A; **konsensüs** AB + A'C + BC = AB + A'C. {{neden: Dağılma ve tümleyen özellikleriyle A' çarpanını sadeleştir ¦ Ortak A çarpanına alıp B ile tümleyeninin toplamını sadeleştir ¦ BC terimini A ve tümleyeniyle genişletip mevcut terimlerin içinde yut}}

**Örnek sadeleştirme**: F = AB + AB' + A'B = A(B + B') + A'B = A + A'B = **A + B**. {{neden: Ortak çarpan, tümleyen toplamı ve dağılma özelliğini sırayla uygula}}

## 4. Doğruluk tablosu ↔ ifade

n girişli devrenin doğruluk tablosunda **2ⁿ satır** vardır. n değişkenle **2^(2ⁿ)** farklı Boole fonksiyonu tanımlanabilir (n = 2 ⇒ 16).

**Tablodan ifade (çarpımlar toplamı)**: F = 1 olan her satır için bir çarpım (minterim) yazılır, hepsi toplanır.
Örnek: F(A,B,C) yalnızca 011, 101, 110, 111 satırlarında 1 ⇒ F = A'BC + AB'C + ABC' + ABC = **AB + AC + BC** (çoğunluk fonksiyonu). {{neden:  ¦ Çıkışı bir olan satırların minterimlerini toplayıp Boole cebriyle sadeleştir}}

**Devre analizi**: girişten çıkışa doğru her kapının çıkışı yazılır. Örneğin F = (A + B)'C ⇒ yalnızca A = 0, B = 0, C = 1 için F = 1. {{neden:  ¦ Çarpımın bir olması için C'yi bir, parantez içini sıfır seç}}

## 5. Toplayıcılar

**Yarım toplayıcı** (iki bit): S = A ⊕ B, C = AB.

| A | B | C (elde) | S (toplam) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

**Tam toplayıcı** (A, B, önceki elde Cᵢₙ): S = A ⊕ B ⊕ Cᵢₙ, Cₒᵤₜ = AB + Cᵢₙ(A ⊕ B) (= AB + ACᵢₙ + BCᵢₙ).
İki yarım toplayıcı ve bir OR kapısıyla kurulur.

**n bitlik dalgalı (ripple-carry) toplayıcı**: n tam toplayıcı zincirlenir; elde soldan sağa değil, **sağdan sola** dalga gibi ilerler.
Her tam toplayıcının elde gecikmesi t ise toplam gecikme ≈ n · t.

## Sınavda nasıl çıkar?

- Verilen devreden ifade ve doğruluk tablosu çıkarma.
- Boole kurallarıyla sadeleştirme, De Morgan uygulaması.
- Tablodan çarpımlar toplamı ifadesi yazma.
- Yarım/tam toplayıcı tasarımı, NAND ile kapı kurma.
- Sözel problemden (alarm, oylama) mantık devresi tasarlama.
