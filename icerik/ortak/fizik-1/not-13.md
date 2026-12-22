# Kütle Çekimi

Elmanın yere düşmesiyle Ay'ın Dünya etrafında dönmesi **aynı kuvvetin** sonucudur. Newton bu fikirle yer ve gök fiziğini birleştirdi. Bu hafta
evrensel çekim yasasını, g'nin yükseklikle değişimini, çekim potansiyel enerjisini, kurtulma hızını, uydu hareketini ve Kepler yasalarını
öğreneceğiz.

## 1. Newton'un evrensel çekim yasası

Kütleleri m₁ ve m₂ olan, aralarında r uzaklığı bulunan iki cisim birbirini çeker:

**F = G m₁ m₂ / r²**, G = 6,67 × 10⁻¹¹ N·m²/kg² {{neden: -}}

- Kuvvet **her zaman çekicidir** ve iki cismi birleştiren doğru boyuncadır.
- Etki–tepki çiftidir: Dünya elmayı ne kadar çekerse elma da Dünya'yı o kadar çeker.
- **Ters kare**: uzaklık 2 katına çıkarsa kuvvet 1/4'üne iner.
- Küresel simetrik cisimler, tüm kütleleri merkezde toplanmış gibi çeker.
- Birden fazla cisim varsa kuvvetler **vektörel** toplanır (süperpozisyon).

### Örnek

1000 kg'lık iki kütle 1 m arayla: F = 6,67 × 10⁻¹¹ · 10⁶ / 1 = **6,67 × 10⁻⁵ N** — günlük cisimler arası çekim çok küçüktür.

## 2. Yüzeyde ve yükseklikte g

Yüzeyde mg = GMm/R² ⇒ **g = GM/R²** {{neden: Ağırlığı yüzeydeki evrensel çekim kuvvetine eşitle ¦ İki taraftan cismin kütlesi m'yi sadeleştir}}

Dünya için (M = 5,97 × 10²⁴ kg, R = 6,37 × 10⁶ m): g ≈ **9,81 m/s²**

Yüzeyden h yükseklikte: **g(h) = GM/(R + h)² = g₀ · R²/(R + h)²** {{neden: Merkezden uzaklığı al ve yüzey ivmesi ifadesini yerine koy}}

| Yükseklik | g (m/s²) |
|---|---|
| Deniz seviyesi | 9,81 |
| Everest (8,8 km) | ≈ 9,77 |
| Uzay istasyonu (400 km) | ≈ 8,7 |
| h = R (12 740 km merkezden) | ≈ 2,45 |

> 💡 Uzay istasyonundaki astronotlar "ağırlıksız" görünür, ama orada g hâlâ yüzeydekinin %89'u kadardır. Ağırlıksızlık hissi, istasyonla
> birlikte sürekli **serbest düşmede** olmalarından kaynaklanır.

**Gezegenin içinde** (homojen kabul): g(r) = g₀ · r/R — merkezde sıfırdır. Homojen küresel kabuğun içinde net çekim sıfırdır.

## 3. Çekim potansiyel enerjisi

Yüzeye yakın mgh yaklaşımı büyük yüksekliklerde geçersizdir. Genel ifade (sonsuzda sıfır kabul edilerek):

**U = −G M m / r** {{neden: -}}

- Her zaman **negatiftir**; cisim yaklaştıkça daha da negatif olur.
- Kütle çekimi korunumlu kuvvettir: **K + U = sabit**.

Örnek: 2000 kg'lık bir uyduyu yüzeyden h = R yüksekliğe çıkarmak için gereken enerji:
ΔU = GMm(1/R − 1/2R) = GMm/(2R) ≈ **6,25 × 10¹⁰ J**

## 4. Kurtulma hızı

Bir cismin gezegenden **sonsuza** kaçabilmesi (orada K ≥ 0) için gereken en küçük fırlatma hızı:

½ m v² − GMm/R = 0 ⇒ **v_k = √(2GM/R)** {{neden: Sonsuzda durmak için toplam mekanik enerjiyi sıfıra eşitle ¦ Kütleyi sadeleştirip hızı yalnız bırak}}

- Dünya: ≈ **11,2 km/s**; Ay: ≈ 2,4 km/s.
- Fırlatılan cismin **kütlesine bağlı değildir**.
- Kurtulma hızı ışık hızına eşitse ışık bile kaçamaz: R = 2GM/c² (Güneş kütlesi için ≈ 3 km) — kara delik fikri.

## 5. Uydu hareketi (dairesel yörünge)

Kütle çekimi merkezcil kuvveti sağlar: GMm/r² = mv²/r

- **Yörünge hızı: v = √(GM/r)** (yüzeye çok yakın: √(gR) ≈ 7,9 km/s)
- **Periyot: T = 2πr/v = 2π √(r³/GM)** {{neden: Yörünge çevresini hıza böl ve yörünge hızı ifadesini yerine koy}}
- Uydunun kütlesine bağlı değildir; yörünge yükseldikçe hız **azalır**, periyot **artar**.

### Enerjiler

| | İfade |
|---|---|
| Kinetik | K = GMm/(2r) |
| Potansiyel | U = −GMm/r |
| Toplam | **E = −GMm/(2r)** (negatif ⇒ bağlı yörünge) |

### Örnek: 600 km yükseklikte uydu

r = 6,97 × 10⁶ m ⇒ v = √(GM/r) ≈ **7,56 km/s**, T ≈ **96,6 dakika** {{neden: Dünya yarıçapına uydu yüksekliğini ekle ¦ Bulunan yörünge yarıçapını hız ve periyot formüllerinde yerine koy}}

### Yer eşzamanlı (jeostasyoner) yörünge

T = 1 yıldız günü (86 164 s) ⇒ r = (GMT²/4π²)^(1/3) ≈ **4,22 × 10⁷ m** ⇒ yüzeyden ≈ **35 800 km**. Ekvator üzerinde gökyüzünde sabit durur; TV
ve haberleşme uyduları buradadır. {{neden: Dünya ile eşzamanlı dönmesi için periyodu bir yıldız günü al ¦ Periyot formülünden yörünge yarıçapı r'yi çek ¦ Yörünge yarıçapından Dünya yarıçapını çıkar}}

## 6. Kepler yasaları

1. **Yörüngeler yasası**: Gezegenler, Güneş'in bir odakta olduğu **elips** yörüngelerde dolanır.
2. **Alanlar yasası**: Güneş'ten gezegene çizilen doğru **eşit zamanlarda eşit alanlar** tarar (açısal momentumun korunumu; geçen hafta).
3. **Periyotlar yasası**: **T² ∝ r³** (dairesel için T² = 4π² r³ / (GM)).

Örnek: Mars'ın yörünge yarıçapı 1,52 AU ⇒ T = 1,52^(3/2) ≈ **1,87 yıl**. {{neden:  ¦ Kepler'in üçüncü yasasını Dünya birimleriyle uygula}}

Dünya'nın yörüngesinden (r = 1,496 × 10¹¹ m, T = 1 yıl) Güneş'in kütlesi bulunabilir: M = 4π²r³/(GT²) ≈ **2 × 10³⁰ kg**.

## Sınavda nasıl çıkar?

- Oran soruları: F ∝ m₁m₂/r², g ∝ M/R², v ∝ 1/√r, T² ∝ r³.
- Yükseklikte g: g₀R²/(R + h)².
- Enerji soruları: mgh değil **−GMm/r** kullan.
- Kurtulma hızı: √(2GM/R); yörünge hızı: √(GM/r) — aralarında √2 farkı var.
- Uydu enerjisi: E = −GMm/(2r); yörünge yükseltmek enerji ister.
