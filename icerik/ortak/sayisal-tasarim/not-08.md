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

İki yarım toplayıcı + bir OR ile: HA1(x, y) → S₁ = x ⊕ y, C₁ = xy; HA2(S₁, z) → S = S₁ ⊕ z, C₂ = S₁z; **C = C₁ + C₂**. {{neden: İlk iki girişi birinci yarım toplayıcıyla toplayıp ara toplam ve eldeyi al ¦ Ara toplam ile giriş eldesini ikinci yarım toplayıcıya ver ¦ İki yarım toplayıcıdan gelen eldeleri OR kapısıyla birleştir}}

## 3. Dalgalı taşımalı toplayıcı (ripple carry adder)

n tam toplayıcı zincirlenir; her katın eldesi bir sonrakinin girişidir.

**Örnek** (4 bit): A = 1011 (11), B = 0110 (6), C₀ = 0. {{neden: -}}
- Bit 0: 1 + 0 + 0 ⇒ S₀ = 1, C₁ = 0 {{neden: İlk bitleri giriş eldesiyle birlikte topla ¦ Toplam bitini ve sonraki basamağa gidecek eldeyi yaz}}
- Bit 1: 1 + 1 + 0 ⇒ S₁ = 0, C₂ = 1 {{neden: İkinci bitleri önceki eldeyle birlikte topla ¦ Toplam bitini ve oluşan yeni eldeyi sonraki basamağa aktar}}
- Bit 2: 0 + 1 + 1 ⇒ S₂ = 0, C₃ = 1 {{neden: Üçüncü bitleri gelen eldeyle birlikte topla ¦ Toplam bitini ve yeni eldeyi bir üst basamağa aktar}}
- Bit 3: 1 + 0 + 1 ⇒ S₃ = 0, C₄ = 1 {{neden: En anlamlı bitleri gelen eldeyle birlikte topla ¦ Son toplam bitini ve çıkış eldesini belirle}}
- Sonuç: C₄S₃S₂S₁S₀ = 1 0001 = 17 ✓

**Gecikme**: elde her katta yeniden hesaplanır. Tam toplayıcının elde yolu 2 kapı seviyesi (AND-OR) ise n bitlik toplayıcının
en kötü elde gecikmesi yaklaşık **2n** kapı seviyesidir ⇒ O(n). 32 bit için çok yavaştır.

## 4. İleri bakışlı taşıma (carry lookahead)

Her bit için:
- **Üretme (generate)**: Gᵢ = AᵢBᵢ — bu bit kendisi elde üretir.
- **Yayma (propagate)**: Pᵢ = Aᵢ ⊕ Bᵢ — gelen eldeyi ileri taşır.

Cᵢ₊₁ = Gᵢ + PᵢCᵢ, Sᵢ = Pᵢ ⊕ Cᵢ. {{neden: Elde üretme G ve yayma P terimleriyle genel bağıntıyı yaz}}

Açarak:
- C₁ = G₀ + P₀C₀ {{neden: İlk basamak eldesini doğrudan giriş eldesi cinsinden yaz}}
- C₂ = G₁ + P₁G₀ + P₁P₀C₀ {{neden: Önceki elde ifadesini yerine koyup dağıtarak C₀ cinsinden aç}}
- C₃ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀ {{neden: Önceki eldeyi yerine koyup açarak üçüncü eldeyi C₀ cinsinden yaz}}
- C₄ = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁G₀ + P₃P₂P₁P₀C₀ {{neden: Önceki eldeyi yerine koyup açarak çıkış eldesini doğrudan ifade et}}

Tüm eldeler **iki seviyeli** devrelerle aynı anda hesaplanır ⇒ gecikme bit sayısından (neredeyse) bağımsız: P/G (1) + elde (2) + toplam
XOR (1) ≈ 4 seviye. Bedeli: çok girişli kapılar, fazla alan. Pratikte 4 bitlik CLA blokları hiyerarşik bağlanır. {{neden:  ¦ Her aşamanın kapı seviyesi sabit olduğundan toplam gecikme sabit kalır}}

Örnek (A = 1011, B = 0110): G = (G₃G₂G₁G₀) = 0010, P = 1101. C₁ = G₀ = 0; C₂ = G₁ + P₁G₀ = 1; C₃ = G₂ + P₂G₁ = 0 + 1 · 1 = 1;
C₄ = G₃ + P₃G₂ + P₃P₂G₁ = 0 + 0 + 1 · 1 · 1 = 1 ✓. {{neden: Her bit çifti için AND ile G, XOR ile P bitlerini çıkar ¦ Giriş eldesi sıfır olduğundan ilk elde doğrudan G₀'a eşittir ¦ İkinci elde formülünde G ve P değerlerini yerine koy ¦ Üçüncü elde formülünde G ve P değerlerini yerine koy ¦ Çıkış eldesi formülünde G ve P değerlerini yerine koy}}

## 5. Toplayıcı-çıkarıcı ve taşma

A − B = A + B' + 1. Her B bitine bir XOR eklenir: **Bᵢ ⊕ M**; M = 0 ⇒ toplama (B), M = 1 ⇒ çıkarma (B') ve **C₀ = M** (+1). {{neden: Çıkarmayı B'nin ikiye tümleyeniyle toplama olarak yaz ¦ Kontrol biti M ile B bitlerinin tümleyenini koşullu seç ¦ M sıfırken B değişmeden kalır, çıkarma için M bir yapılır ¦ M birken B terslenir ve giriş eldesiyle artı bir eklenir}}

- **İşaretli taşma**: **V = Cₙ ⊕ Cₙ₋₁** (işaret bitine giren ve çıkan eldeler farklıysa).
- İşaretsiz sayılarda Cₙ = 1 toplamada taşmayı, çıkarmada (A ≥ B) borç olmadığını gösterir.

Örnek (4 bit, işaretli): 0110 (6) + 0011 (3) = 1001 ⇒ −7 okunur; C₃ = 1, C₄ = 0 ⇒ V = 1 (taşma; 9 > 7). {{neden: İki pozitif sayıyı ikili olarak topla ¦ İşaret biti bir çıktığından sonuç negatif okunur, son iki elde farklıdır ¦ Son iki eldenin XOR'u bir olduğundan işaretli taşma oluşur}}

Örnek: 5 − 7: 0101 + 1000 + 1 = 1110 = −2 ✓ (C₄ = 0: işaretsizde borç var). {{neden: Çıkanın bire tümleyenini ve artı biri ekleyerek ikiye tümleyen toplamı yap}}

## 6. BCD toplayıcı

İki BCD rakamı ve elde toplanır (0–19). İkili toplam K S₃S₂S₁S₀ 9'u aşarsa **6 (0110) eklenir**.
Düzeltme koşulu: **C = K + S₃S₂ + S₃S₁** (K: ikili toplayıcının eldesi). C = 1 ise ikinci toplayıcıyla 0110 eklenir ve C, BCD eldesi olur.

Örnek: 8 + 7 = 15 ⇒ 1111 ⇒ S₃S₂ = 1 ⇒ C = 1 ⇒ 1111 + 0110 = 1 0101 ⇒ 0001 0101 ✓. {{neden:  ¦ İki rakamı standart ikili toplayıcıyla topla ¦ Toplam dokuzu aştığından BCD düzeltme koşulu sağlanır ¦ Onluk elde biti bir yapılarak düzeltme tetiklenir ¦ Geçersiz BCD sonucuna altı ekleyerek düzeltme uygula ¦ Çıkış eldesini onlar basamağına yazarak iki BCD hanesini oluştur}}

## 7. Büyüklük karşılaştırıcı

A = A₃A₂A₁A₀, B = B₃B₂B₁B₀. Eşitlik bitleri: **xᵢ = (Aᵢ ⊕ Bᵢ)' = AᵢBᵢ + Aᵢ'Bᵢ'**. {{neden:  ¦ Her bit çiftinin eşitliğini XNOR kapısıyla belirle}}

- **(A = B) = x₃x₂x₁x₀** {{neden: Tüm bit çiftleri eşitse sayılar eşittir}}
- **(A > B) = A₃B₃' + x₃A₂B₂' + x₃x₂A₁B₁' + x₃x₂x₁A₀B₀'** {{neden: En anlamlı farklı bitte A bir, B sıfır olma durumlarını topla}}
- **(A < B) = A₃'B₃ + x₃A₂'B₂ + x₃x₂A₁'B₁ + x₃x₂x₁A₀'B₀**

Mantık: en anlamlı bitten başla; ilk farklı bitte kimin 1 olduğu karar verir. 7485 entegresi 4 bitlik karşılaştırıcıdır ve
kademelenebilir.

## Sınavda nasıl çıkar?

- Yarım/tam toplayıcı tablosu ve ifadeleri; tam toplayıcıyı iki yarım toplayıcıyla kurma.
- 4 bitlik toplama işleminde elde dizisini izleme; gecikme hesabı.
- G ve P ile ileri bakışlı elde ifadeleri; verilen sayılar için eldeleri hesaplama.
- Toplayıcı-çıkarıcı devresi (XOR + M), taşma sezimi.
- BCD toplayıcı düzeltme koşulu; büyüklük karşılaştırıcı ifadeleri.
