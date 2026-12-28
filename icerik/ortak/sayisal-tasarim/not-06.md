# NAND ve NOR ile Gerçekleme

Entegre devre üretiminde en ucuz ve en hızlı kapılar NAND ve NOR'dur; bu yüzden gerçek devreler çoğunlukla yalnızca bu kapılarla kurulur.
Bu hafta NAND ve NOR'un neden **evrensel** olduğunu, iki seviyeli SOP/POS ifadelerin NAND-NAND ve NOR-NOR devrelerine nasıl
dönüştürüldüğünü, çok seviyeli devrelerde "kabarcık itme" yöntemini ve XOR/eşlik devrelerini işliyoruz.

## 1. Evrensellik

Bir kapı türü tek başına NOT, AND ve OR'u gerçekleyebiliyorsa **evrensel**dir (çünkü her fonksiyon SOP olarak yazılabilir).

| İşlem | Yalnızca NAND ile | Yalnızca NOR ile |
|---|---|---|
| NOT x | (xx)' — girişleri birleştirilmiş NAND | (x + x)' |
| x · y | ((xy)')' — NAND + NOT(NAND) — 2 kapı | (x' + y')' — x', y' ve NOR — 3 kapı |
| x + y | (x'y')' — x', y' ve NAND — 3 kapı | ((x + y)')' — 2 kapı |

AND ve OR tek başına evrensel değildir (NOT üretemezler).

## 2. Grafik semboller ve kabarcık eşdeğerliği

De Morgan'dan:
- **NAND = girişleri terslenmiş OR**: (xy)' = x' + y'.
- **NOR = girişleri terslenmiş AND**: (x + y)' = x'y'.

Bir hattın iki ucundaki iki kabarcık (iki ters çevirme) birbirini yok eder.

## 3. İki seviyeli NAND gerçeklemesi (SOP → NAND-NAND)

1. Fonksiyonu **SOP** (tercihen en sade) yaz.
2. Her çarpım terimi için bir NAND, terimleri birleştirmek için çıkışta bir NAND.
3. Tek literal terimleri (ör. + C) çıkış NAND'ına **tümlenmiş** olarak gir (C').

Gerekçe: F = AB + CD = ((AB)'(CD)')' (çift tümleme + De Morgan). {{neden: -}}

**Örnek**: F = AB' + A'C + B'C' ⇒ 3 giriş NAND'ı ((AB')', (A'C)', (B'C')') + 1 çıkış NAND'ı = 4 NAND (tümleyenler hazırsa).

**Tek literal örneği**: F = AB + C ⇒ F = ((AB)' · C')' ⇒ 1 NAND (AB) + C' + çıkış NAND'ı. {{neden:  ¦ Çift tümleme ve De Morgan ile ifadeyi NAND yapısına dönüştür ¦ İki seviyeli NAND devresinde tek literali tümlenmiş giriş olarak bağla}}

## 4. İki seviyeli NOR gerçeklemesi (POS → NOR-NOR)

1. Fonksiyonu **POS** yaz.
2. Her toplam terimi için bir NOR, çıkışta bir NOR.
3. Tek literal terimler çıkış NOR'una tümlenmiş girer.

Gerekçe: F = (A + B)(C + D) = ((A + B)' + (C + D)')'. {{neden: Çift tümleme ve De Morgan ile POS ifadesini NOR yapısına çevir}}

**Örnek**: F = (A + B')(B + C)(A' + C') ⇒ 3 NOR + 1 çıkış NOR. {{neden:  ¦ Her toplam terimini bir NOR kapısı ve çıkış NOR'u ile kur}}

> 💡 SOP biçimindeki bir fonksiyonu NOR ile kurmak için önce POS'a çevir (K-map'te 0'lar); POS biçimini NAND ile kurmak için SOP'ye çevir.

## 5. Diğer iki seviyeli biçimler

- AND-OR (SOP) = NAND-NAND. OR-AND (POS) = NOR-NOR. {{neden: İki seviyeli SOP devresi doğrudan NAND kapılarıyla eşdeğer kurulur ¦ İki seviyeli POS devresi doğrudan NOR kapılarıyla eşdeğer kurulur}}
- **AND-NOR, NAND-AND** ⇒ AND-OR-INVERT (AOI): F = (AB + CD)' — F' SOP'si ile kurulur. {{neden: -}}
- **OR-NAND, NOR-OR** ⇒ OR-AND-INVERT (OAI): F = ((A + B)(C + D))' — F' POS'u ile kurulur. {{neden: -}}

## 6. Çok seviyeli devrelerin dönüştürülmesi

Yöntem (NAND için):
1. AND'leri NAND sembolüyle, OR'ları "girişleri kabarcıklı OR" (yine NAND) sembolüyle değiştir.
2. Kabarcıkların eşleşmediği hatlara bir **NOT** (tek girişli NAND) ekle veya giriş literalini tümle.

**Örnek**: F = A(CD + B) + BC'. {{neden: -}}
- Seviyeler: AND(C, D) → OR(·, B) → AND(A, ·) → OR(·, BC').
- N1 = (CD)'. OR seviyesi "kabarcıklı OR" olarak NAND olur; diğer girişi B olan bu NAND'a **B'** girilir:
  N2 = (N1 · B')' = CD + B.
- N3 = (A · N2)'. N4 = (B · C')'. Çıkış: F = (N3 · N4)' = A(CD + B) + BC'. {{neden: Üst daldaki çarpımı bir NAND kapısıyla üret ¦ Alt daldaki çarpımı ayrı bir NAND kapısıyla üret ¦ İki ara NAND çıkışını son NAND ile birleştirip De Morgan'la doğrula}}
- Toplam **5 NAND** (B' ve C' hazır kabul edilirse). Doğruluk tablosuyla 16 girişin hepsinde orijinal devreyle aynı çıkış verir.

## 7. XOR ve eşlik devreleri

- XOR 4 NAND ile: G1 = (AB)', G2 = (A G1)', G3 = (B G1)', F = (G2 G3)' = A ⊕ B.
- 3 bit çift eşlik üretici: P = A ⊕ B ⊕ C (toplam 1 sayısı çift olur); alıcıda E = A ⊕ B ⊕ C ⊕ P (E = 1 ⇒ hata). Tek eşlik için P = (A ⊕ B ⊕ C)'. {{neden: Veri bitleri ile eşlik bitini XOR'layarak tek bitlik hatayı yakala ¦ Çift eşlik bitinin tümleyenini al}}
- XOR'un K-map'i dama tahtası desenlidir; SOP ile pahalı, XOR kapısıyla ucuzdur.

## Sınavda nasıl çıkar?

- NOT, AND, OR'u yalnızca NAND (veya NOR) ile gösterme; evrensellik ispatı.
- Verilen fonksiyonu sadeleştirip iki seviyeli NAND-NAND veya NOR-NOR devresiyle gerçekleme; kapı sayısı.
- Çok seviyeli AND-OR devresini NAND devresine dönüştürme.
- XOR'u 4 NAND ile kurma; eşlik üretici/denetleyici.
