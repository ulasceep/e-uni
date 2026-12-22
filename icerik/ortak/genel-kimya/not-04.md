# Kimyasal Tepkimeler ve Stokiyometri

Bir fabrikada ne kadar hammadde alınacağı, ne kadar ürün çıkacağı ve ne kadar atık oluşacağı **stokiyometri** ile hesaplanır.
Stokiyometri, denkleştirilmiş denklemdeki katsayıları kullanarak maddelerin miktarları arasında köprü kurar. Bu hafta denklem
denkleştirmeyi, mol oranlarını, **sınırlayıcı bileşeni** ve **verimi** öğreniyoruz.

## 1. Kimyasal denklem ve denkleştirme

Denklem şu şekilde yazılır: **girenler → ürünler**. Fiziksel hâller (k), (s), (g), (aq) ile gösterilir.

**Denkleştirme**: her elementin atom sayısı iki tarafta eşit olmalıdır. Yalnızca **katsayılar** değiştirilir; alt indisler
**asla** değiştirilmez.

**Pratik sıra:**
1. Önce yalnızca bir bileşikte geçen elementler.
2. Sonra H.
3. En son O ve element hâlindeki maddeler.

**Örnek (propanın yanması):**
- Başlangıç: C₃H₈ + O₂ → CO₂ + H₂O.
- C için 3CO₂; H için 4H₂O.
- O: 3·2 + 4 = 10 ⇒ 5O₂. {{neden: Ürünler tarafındaki oksijen atomu sayılarını topla ¦ Oksijen atomu sayısını moleküldeki atom sayısına bölerek katsayıyı yaz}}
- Sonuç: **C₃H₈ + 5O₂ → 3CO₂ + 4H₂O**.

**Kesirli katsayı yöntemi (oktan):**
- C₈H₁₈ + 25/2 O₂ → 8CO₂ + 9H₂O.
- Kesirden kurtulmak için ×2: **2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O**.

## 2. Mol oranları ve stokiyometrik hesap

**Zincir:** kütle A → (÷ M_A) → mol A → (× katsayı oranı) → mol B → (× M_B) → kütle B.

**Örnek:** 44,0 g propan (≈ 1,00 mol) yandığında:
- CO₂: 3,00 mol = **132 g**.
- Gereken O₂: 5,00 mol = **160 g**.

**Örnek:** Fe₂O₃ + 3CO → 2Fe + 3CO₂ tepkimesinde 1,00 kg Fe₂O₃'ten
(1000/159,7) × 2 × 55,85 = **699 g Fe** elde edilir.

## 3. Sınırlayıcı bileşen

Gerçek uygulamada girenler çoğu zaman stokiyometrik oranda değildir.
- Önce tükenen madde **sınırlayıcı bileşendir** ve ürün miktarını belirler.
- Diğer madde **aşırıdır**; bir kısmı artar.

**Yöntem:** her girenin molünü kendi katsayısına bölün. En küçük değeri veren sınırlayıcıdır. (Alternatif: her girenden
oluşabilecek ürünü hesaplayın; en az ürün veren sınırlayıcıdır.)

**Örnek:** 2H₂ + O₂ → 2H₂O tepkimesinde 10,0 g H₂ (4,96 mol) ve 64,0 g O₂ (2,00 mol) var.
- H₂: 4,96/2 = 2,48. O₂: 2,00/1 = 2,00 ⇒ **O₂ sınırlayıcıdır**. {{neden: H₂ mol sayısını tepkime katsayısına böl ¦ O₂ mol sayısını tepkime katsayısına böl ¦ Katsayıya bölünmüş değeri küçük olan bileşeni sınırlayıcı seç}}
- Oluşan su: 4,00 mol = **72,1 g**.
- Tükenen H₂: 4,00 mol = 8,06 g ⇒ artan H₂ **1,94 g**. {{neden: Sınırlayıcı bileşenden tükenen H₂ molünü bulup mol kütlesiyle çarp ¦ Başlangıçtaki H₂ kütlesinden tükenen kütleyi çıkar}}

## 4. Kuramsal, gerçek ve yüzde verim

- **Kuramsal verim**: sınırlayıcı bileşenden hesaplanan en fazla ürün miktarı.
- **Gerçek verim**: deneyde elde edilen miktar. Yan tepkimeler, eksik dönüşüm ve kayıplar nedeniyle genellikle daha azdır.
- **Yüzde verim = gerçek/kuramsal × 100.**

**Örnek (amonyak):** N₂ + 3H₂ → 2NH₃ tepkimesinde 28,0 g N₂ (1,00 mol) ve 9,00 g H₂ (4,46 mol) var.
- N₂ sınırlayıcıdır.
- Kuramsal NH₃: 2,00 mol = **34,0 g**.
- Gerçekte 25,0 g elde edilirse verim **%73,4** olur.

**Örnek (aspirin):** C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + C₂H₄O₂ tepkimesinde 2,00 g salisilik asit (0,01448 mol) ve 5,00 mL asetik
anhidrit (d = 1,08 g/mL ⇒ 0,0529 mol) var.
- Salisilik asit sınırlayıcıdır.
- Kuramsal aspirin: 0,01448 × 180,16 = **2,61 g**.
- 2,10 g elde edilirse verim **%80,5** olur.

## 5. Ardışık ve eşzamanlı tepkimeler

**Ardışık tepkimelerde** bir basamağın ürünü sonraki basamağın girenidir. Mol oranları zincirleme çarpılır.

**Ostwald süreci:**
- 4NH₃ + 5O₂ → 4NO + 6H₂O
- 2NO + O₂ → 2NO₂
- 3NO₂ + H₂O → 2HNO₃ + NO

NO geri dönüştürülmezse 1 mol NH₃'ten 2/3 mol HNO₃ elde edilir. 1,00 ton NH₃'ten 2,47 ton HNO₃ çıkar.

**Çok basamaklı süreçte toplam verim** basamak verimlerinin çarpımıdır. Örnek: %80 × %75 = **%60**.

## Sınavda nasıl çıkar?

- Denklem denkleştirme (yanma, redoks olmayan tepkimeler).
- Kütle–mol–kütle dönüşümü.
- Sınırlayıcı bileşen, oluşan ürün ve artan madde miktarı.
- Yüzde verim; çok basamaklı süreçlerde toplam verim.
