# Lineer Dönüşümün Matrisi ve Taban Değişimi

Geçen hafta ℝⁿ → ℝᵐ dönüşümlerini **standart tabana göre** matrisle yazdık. Ama standart taban her zaman en iyi seçim değildir:
uygun bir tabanda karmaşık görünen bir dönüşüm **köşegen** (yalnızca ölçekleme) hâline gelebilir. Bu hafta bir dönüşümün
**herhangi iki tabana göre matrisini**, **geçiş (taban değiştirme) matrisini** ve aynı dönüşümü farklı tabanlarda temsil eden
**benzer matrisleri** öğreniyoruz. Bu, gelecek haftanın özdeğer–köşegenleştirme konusunun hazırlığıdır.

## 1. Dönüşümün tabanlara göre matrisi

T : V → W, B = {v₁, …, vₙ} (V'nin tabanı), C (W'nin tabanı). **[T]_{C←B}** matrisinin **j. sütunu [T(vⱼ)]_C**'dir:

**[T(v)]_C = [T]_{C←B} [v]_B**. {{neden: -}}

Yöntem: tabandaki her vektörün görüntüsünü bul, C tabanında koordinatlarını yaz, sütun olarak diz.

**Örnek**: T(x, y, z) = (x + y, y + z), B = {(1, 0, 0), (1, 1, 0), (1, 1, 1)}, C = {(1, 1), (1, −1)}.
T(1, 0, 0) = (1, 0) = ½(1, 1) + ½(1, −1); T(1, 1, 0) = (2, 1) = (3/2)(1, 1) + (1/2)(1, −1); T(1, 1, 1) = (2, 2) = 2(1, 1) + 0(1, −1).
⇒ [T]_{C←B} = [1/2 3/2 2; 1/2 1/2 0]. {{neden:  ¦ İlk taban vektörünün görüntüsünü hedef tabanın lineer birleşimi yaz ¦ İkinci taban vektörünün görüntüsünü hedef tabanın lineer birleşimi yaz ¦ Üçüncü taban vektörünün görüntüsünü hedef tabanın lineer birleşimi yaz ¦ Bulunan koordinat vektörlerini matrisin sütunları olarak yerleştir}}

**Polinom örnekleri** (taban {1, x, x²}):
- Türev D : P₂ → P₂: D(1) = 0, D(x) = 1, D(x²) = 2x ⇒ [D] = [0 1 0; 0 0 2; 0 0 0]. {{neden: Standart polinom tabanının her elemanının türevini al ¦ Türevlerin standart tabandaki koordinatlarını sütunlara yerleştir}}
- Öteleme T(p) = p(x + 1): T(1) = 1, T(x) = 1 + x, T(x²) = 1 + 2x + x² ⇒ [T] = [1 1 1; 0 1 2; 0 0 1]. {{neden: Standart taban polinomlarını öteleyip açarak görüntüleri bul ¦ Görüntü polinomlarının katsayılarını matrisin sütunlarına yerleştir}}
  p = 2 − x + 3x² ⇒ [T](2, −1, 3) = (4, 5, 3) ⇒ p(x + 1) = 4 + 5x + 3x² ✓. {{neden:  ¦ Dönüşüm matrisini polinomun koordinat vektörüyle çarp ¦ Elde edilen koordinat vektörünü polinom biçimine geri çevir}}

## 2. Geçiş (taban değiştirme) matrisi

Aynı vektörün iki farklı tabandaki koordinatlarını ilişkilendirir:

**[v]_C = P_{C←B} [v]_B**, P_{C←B}'nin sütunları **[bⱼ]_C** (B'nin vektörlerinin C'deki koordinatları).

- ℝⁿ'de: B ve C'yi sütun matrisleri olarak yazarsak **P_{C←B} = C⁻¹B**. Pratik yol: **[C | B] → [I | P_{C←B}]**.
- **P_{B←C} = (P_{C←B})⁻¹**. {{neden: -}}
- Standart tabana geçiş kolaydır: P_{E←B} = B (sütunlar B'nin vektörleri).

**Örnek**: B = {(1, 2), (3, 5)}, C = {(1, 1), (1, 0)}: P_{C←B} = C⁻¹B = [2 5; −1 −2].
[v]_B = (2, −1) ⇒ v = 2(1, 2) − (3, 5) = (−1, −1) ve [v]_C = [2 5; −1 −2](2, −1) = (−1, 0). Kontrol: −1·(1, 1) = (−1, −1) ✓. {{neden: Geçiş matrisini hedef tabanın tersiyle kaynak tabanı çarparak bul ¦  ¦ Vektörü B tabanından aç ve geçiş matrisiyle C koordinatlarını bul ¦ C koordinatlarıyla oluşturulan vektörün aynı v olduğunu doğrula}}

## 3. Taban değişiminde dönüşüm matrisi — benzerlik

T : V → V, A = [T]_E (standart), B yeni taban, P = P_{E←B} (sütunları B'nin vektörleri). O zaman:

**[T]_B = P⁻¹AP**. {{neden: -}}

**Örnek**: A = [2 1; 1 2], B = {(1, 1), (1, −1)}: P⁻¹AP = **[3 0; 0 1]**.
Yeni tabanda T sadece (1, 1) yönünde 3 kat uzatma, (1, −1) yönünde değişmeme demektir — geometrik anlam bir bakışta görülür.

**Geometrik dönüşümler için güçlü yöntem**: y = 2x doğrusuna göre yansıma. Uygun taban B = {(1, 2), (−2, 1)}:
doğru üzerindeki vektör aynen kalır, dik vektör ters döner ⇒ [T]_B = diag(1, −1).
Standart matris A = PDP⁻¹ = **(1/5)[−3 4; 4 3]**. {{neden: Seçilen özel tabanda yansıma matrisini köşegen biçimde yaz ¦ Benzerlik bağıntısıyla dönüşüm matrisini standart tabana geri çevir}}

## 4. Benzer matrisler

B = P⁻¹AP sağlayan tersinir P varsa A ve B **benzerdir** (A ~ B). Benzer matrisler **aynı dönüşümün farklı tabanlardaki temsilleridir**
ve şu **değişmezleri** paylaşır:
- **det**: det(P⁻¹AP) = det A, {{neden: -}}
- **iz**: tr(P⁻¹AP) = tr(APP⁻¹) = tr A, {{neden: -}}
- **rank**, **karakteristik polinom**, **özdeğerler** (12. hafta), tersinirlik.

Örnek: M = [3 1; 0 2], Q = [1 2; 1 3] ⇒ Q⁻¹MQ = [8 15; −2 −3]: iz 5 = 3 + 2, det 6 = 3·2 ✓.
**Uyarı**: aynı iz ve determinant benzerlik için **yeterli değildir**: I ve [1 1; 0 1] benzer değildir (I'ya benzer tek matris I'dır). {{neden:  ¦ Benzer matrisi oluşturup iz ve determinantın korunduğunu doğrula}}

## Sınavda nasıl çıkar?

- Verilen tabanlara göre dönüşüm matrisini bulma (ℝⁿ ve polinom uzaylarında).
- Geçiş matrisi P_{C←B}, koordinat dönüşümü, P_{B←C} = P⁻¹.
- [T]_B = P⁻¹AP hesaplama; uygun tabanla yansıma/izdüşüm matrisi bulma.
- Benzerlik değişmezleriyle "bu iki matris benzer olabilir mi?" soruları.
