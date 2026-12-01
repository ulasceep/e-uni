# Aritmetik Devreler: Toplayıcılar, Çıkarıcılar ve Karşılaştırıcılar

İşlemcinin aritmetik-mantık biriminin (ALU) kalbi toplayıcıdır: çıkarma 2'ye tümleyenle toplamaya, çarpma toplamalar dizisine
dönüştürülür. Bu hafta yarım ve tam toplayıcıyı, dalgalı taşımalı toplayıcıyı ve gecikmesini, ileri bakışlı taşımayı (carry
lookahead), toplayıcı-çıkarıcı devresini ve taşma sezimini, BCD toplayıcıyı ve büyüklük karşılaştırıcıyı işliyoruz.

## 1. Yarım toplayıcı (half adder)

İki biti toplar: girişler x, y; çıkışlar toplam S ve elde C.

| x | y | C | S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

**S = x ⊕ y, C = xy** — 1 XOR + 1 AND.

## 2. Tam toplayıcı (full adder)

Üç biti toplar: x, y ve gelen elde z (Cᵢₙ).

- **S = x ⊕ y ⊕ z** (tek eşlik)
- **C = xy + xz + yz** (çoğunluk) = xy + z(x ⊕ y)

İki yarım toplayıcı + bir OR ile: HA1(x, y) → S₁ = x ⊕ y, C₁ = xy; HA2(S₁, z) → S = S₁ ⊕ z, C₂ = S₁z; **C = C₁ + C₂**.

## 3. Dalgalı taşımalı toplayıcı (ripple carry adder)

n tam toplayıcı zincirlenir; her katın eldesi bir sonrakinin girişidir.

**Örnek** (4 bit): A = 1011 (11), B = 0110 (6), C₀ = 0.
- Bit 0: 1 + 0 + 0 ⇒ S₀ = 1, C₁ = 0
- Bit 1: 1 + 1 + 0 ⇒ S₁ = 0, C₂ = 1
- Bit 2: 0 + 1 + 1 ⇒ S₂ = 0, C₃ = 1
- Bit 3: 1 + 0 + 1 ⇒ S₃ = 0, C₄ = 1
- Sonuç: C₄S₃S₂S₁S₀ = 1 0001 = 17 ✓

**Gecikme**: elde her katta yeniden hesaplanır. Tam toplayıcının elde yolu 2 kapı seviyesi (AND-OR) ise n bitlik toplayıcının
en kötü elde gecikmesi yaklaşık **2n** kapı seviyesidir ⇒ O(n). 32 bit için çok yavaştır.

## 4. İleri bakışlı taşıma (carry lookahead)

Her bit için:
- **Üretme (generate)**: Gᵢ = AᵢBᵢ — bu bit kendisi elde üretir.
- **Yayma (propagate)**: Pᵢ = Aᵢ ⊕ Bᵢ — gelen eldeyi ileri taşır.

Cᵢ₊₁ = Gᵢ + PᵢCᵢ, Sᵢ = Pᵢ ⊕ Cᵢ.

Açarak:
- C₁ = G₀ + P₀C₀
- C₂ = G₁ + P₁G₀ + P₁P₀C₀
- C₃ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀
- C₄ = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁G₀ + P₃P₂P₁P₀C₀

Tüm eldeler **iki seviyeli** devrelerle aynı anda hesaplanır ⇒ gecikme bit sayısından (neredeyse) bağımsız: P/G (1) + elde (2) + toplam
XOR (1) ≈ 4 seviye. Bedeli: çok girişli kapılar, fazla alan. Pratikte 4 bitlik CLA blokları hiyerarşik bağlanır.

Örnek (A = 1011, B = 0110): G = (G₃G₂G₁G₀) = 0010, P = 1101. C₁ = G₀ = 0; C₂ = G₁ + P₁G₀ = 1; C₃ = G₂ + P₂G₁ = 0 + 1 · 1 = 1;
C₄ = G₃ + P₃G₂ + P₃P₂G₁ = 0 + 0 + 1 · 1 · 1 = 1 ✓.

## 5. Toplayıcı-çıkarıcı ve taşma

A − B = A + B' + 1. Her B bitine bir XOR eklenir: **Bᵢ ⊕ M**; M = 0 ⇒ toplama (B), M = 1 ⇒ çıkarma (B') ve **C₀ = M** (+1).

- **İşaretli taşma**: **V = Cₙ ⊕ Cₙ₋₁** (işaret bitine giren ve çıkan eldeler farklıysa).
- İşaretsiz sayılarda Cₙ = 1 toplamada taşmayı, çıkarmada (A ≥ B) borç olmadığını gösterir.

Örnek (4 bit, işaretli): 0110 (6) + 0011 (3) = 1001 ⇒ −7 okunur; C₃ = 1, C₄ = 0 ⇒ V = 1 (taşma; 9 > 7).

Örnek: 5 − 7: 0101 + 1000 + 1 = 1110 = −2 ✓ (C₄ = 0: işaretsizde borç var).

## 6. BCD toplayıcı

İki BCD rakamı ve elde toplanır (0–19). İkili toplam K S₃S₂S₁S₀ 9'u aşarsa **6 (0110) eklenir**.
Düzeltme koşulu: **C = K + S₃S₂ + S₃S₁** (K: ikili toplayıcının eldesi). C = 1 ise ikinci toplayıcıyla 0110 eklenir ve C, BCD eldesi olur.

Örnek: 8 + 7 = 15 ⇒ 1111 ⇒ S₃S₂ = 1 ⇒ C = 1 ⇒ 1111 + 0110 = 1 0101 ⇒ 0001 0101 ✓.

## 7. Büyüklük karşılaştırıcı

A = A₃A₂A₁A₀, B = B₃B₂B₁B₀. Eşitlik bitleri: **xᵢ = (Aᵢ ⊕ Bᵢ)' = AᵢBᵢ + Aᵢ'Bᵢ'**.

- **(A = B) = x₃x₂x₁x₀**
- **(A > B) = A₃B₃' + x₃A₂B₂' + x₃x₂A₁B₁' + x₃x₂x₁A₀B₀'**
- **(A < B) = A₃'B₃ + x₃A₂'B₂ + x₃x₂A₁'B₁ + x₃x₂x₁A₀'B₀**

Mantık: en anlamlı bitten başla; ilk farklı bitte kimin 1 olduğu karar verir. 7485 entegresi 4 bitlik karşılaştırıcıdır ve
kademelenebilir.

## Sınavda nasıl çıkar?

- Yarım/tam toplayıcı tablosu ve ifadeleri; tam toplayıcıyı iki yarım toplayıcıyla kurma.
- 4 bitlik toplama işleminde elde dizisini izleme; gecikme hesabı.
- G ve P ile ileri bakışlı elde ifadeleri; verilen sayılar için eldeleri hesaplama.
- Toplayıcı-çıkarıcı devresi (XOR + M), taşma sezimi.
- BCD toplayıcı düzeltme koşulu; büyüklük karşılaştırıcı ifadeleri.
