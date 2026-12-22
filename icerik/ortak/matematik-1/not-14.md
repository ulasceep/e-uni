# İntegral Uygulamaları ve Final Tekrarı

Dönemin son haftasında integrali geometride kullanıyoruz: **iki eğri arasındaki alan**, **dönel cisimlerin hacmi** ve **yay uzunluğu**.
Notun sonunda ise 8–13. haftaları (final konuları) tek sayfada özetleyen bir tekrar bölümü ve finalde en sık çıkan soru tipleri var.

## 1. İki eğri arasındaki alan

[a, b]'de f(x) ≥ g(x) ise iki eğri arasındaki alan:

**A = ∫ₐᵇ [f(x) − g(x)] dx** (üstteki eksi alttaki)

**Adımlar:**

1. Kesişim noktalarını bul: f(x) = g(x).
2. Hangi eğrinin üstte olduğunu belirle (aralıktan bir nokta dene).
3. Üst − alt farkının integralini al.

### Örnek

y = x ile y = x² arasındaki alan: kesişim x² = x ⇒ x = 0, 1. (0, 1)'de x ≥ x² (ör. x = 1/2: 1/2 > 1/4) {{neden: İntegral sınırlarını belirlemek için iki eğriyi birbirine eşitle ¦ x parantezine alıp çarpanlara ayırarak kökleri çıkar ¦ Aralıktan test noktası seçip hangi eğrinin üstte kaldığını belirle}}

A = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = **1/6** {{neden: Üstteki eğriden alttakini çıkarıp kuvvet kuralıyla belirli integrali al}}

### Eğriler aralıkta yer değiştiriyorsa

Alan **her zaman pozitiftir**: A = ∫ₐᵇ |f(x) − g(x)| dx. Kesişim noktalarında aralığı bölüp her parçada üst − alt al.

Örnek: y = sin x ile x ekseni arasında [0, 2π]: ∫₀^π sin x dx + ∫_π^{2π} (−sin x) dx = 2 + 2 = **4** (doğrudan ∫₀^{2π} sin x dx = 0 alan değildir). {{neden: x eksenini kestiği yerde integrali böl, alttaki parçayı eksiyle çarp}}

### y'ye göre integral

Eğriler x = h(y) biçiminde daha kolay yazılıyorsa: **A = ∫_c^d [sağdaki − soldaki] dy**

> ⚠️ Kesişim noktalarını bulmadan sınır yazma ve "üst − alt" sırasını ters çevirme. Negatif alan çıkıyorsa sırayı karıştırmışsındır.

## 2. Dönel cisimlerin hacmi

### Disk yöntemi (x ekseni etrafında)

y = f(x) eğrisi ve x ekseni arasındaki bölge x ekseni etrafında döndürülürse:

**V = π ∫ₐᵇ [f(x)]² dx** {{neden: Yarıçapı f(x) olan ince dairesel disklerin hacimlerini topla}}

### Pul (halka) yöntemi

İki eğri arasındaki bölge döndürülürse (R dış, r iç yarıçap):

**V = π ∫ₐᵇ (R² − r²) dx** {{neden: Dış yarıçaplı diskten iç boşluğun disk alanını çıkarıp integral al}}

### Kabuk yöntemi (y ekseni etrafında)

Bölge **y ekseni** etrafında döndürülürse (silindirik kabuklar):

**V = 2π ∫ₐᵇ x · f(x) dx** {{neden: Yarıçapı x, yüksekliği f(x) olan ince silindirik kabukların hacimlerini topla}}

### Örnekler

- y = √x, [0, 4], x ekseni etrafında (disk): V = π ∫₀⁴ x dx = **8π**
- y = x² ve y = x arasındaki bölge, x ekseni etrafında (pul): V = π ∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = **2π/15** {{neden: Üstteki eğriyi dış, alttakini iç yarıçap alıp pul yöntemini uygula}}
- y = x², [0, 1], x ekseni ile arasındaki bölge, y ekseni etrafında (kabuk): V = 2π ∫₀¹ x · x² dx = **π/2**
- Küre (r yarıçap): y = √(r² − x²), [−r, r], disk ⇒ V = π ∫₋ᵣʳ (r² − x²) dx = **(4/3)πr³** ✓ {{neden: Üst yarım çemberi x ekseni etrafında döndürerek küreyi modelle ¦ Disk yönteminde y ifadesinin karesini alıp terim terim integral al}}

> 💡 Dönme ekseni **dikdörtgen şeride dik** ise disk/pul, **paralel** ise kabuk yöntemi daha kolaydır.

## 3. Yay uzunluğu

y = f(x) eğrisinin [a, b]'deki uzunluğu:

**L = ∫ₐᵇ √(1 + [f′(x)]²) dx** {{neden: Sonsuz küçük yay parçalarını Pisagor bağıntısıyla yazıp aralıkta topla}}

### Örnek

y = (2/3)x^(3/2), [0, 3]: f′(x) = √x ⇒ L = ∫₀³ √(1 + x) dx = [(2/3)(1 + x)^(3/2)]₀³ = (2/3)(8 − 1) = **14/3** {{neden: Yay uzunluğu formülünde kullanmak için kuvvet kuralıyla türev al ¦ Türevin karesini formüle yerleştir, kuvvet kuralıyla integral alıp sınırları koy}}

> ⚠️ Yay uzunluğu integrallerinin çoğu kapalı biçimde hesaplanamaz; sınavlarda kök içinin tam kare olduğu (ya da 1 + x gibi basit) örnekler sorulur.

## 4. Final tekrarı (8–13. haftalar)

| Konu | Mutlaka bil |
|---|---|
| Ekstremum | Kapalı aralıkta: kritik noktalar + uç noktalar |
| Artan/azalan | f′'nin işaret tablosu |
| Konkavlık | f″'nin işaret tablosu; büküm = işaret değişimi |
| İkinci türev testi | f′ = 0'da f″ > 0 min, f″ < 0 maks |
| Rolle / ODT | Şartlar: kapalıda sürekli, açıkta türevlenebilir |
| L'Hospital | Yalnız 0/0 veya ∞/∞; pay ve payda ayrı türev |
| Optimizasyon | Fonksiyon + kısıt + aralık + türev + doğrulama |
| Belirsiz integral | Temel formüller, u-yerine koyma, +C |
| Belirli integral | ATT: F(b) − F(a); u'da sınırları dönüştür |
| Kısmi integrasyon | ∫ u dv = uv − ∫ v du, LİATE |
| Trig. integral | Tek üs ayır / çift üs yarım açı |
| Trig. değişken | √(a² − x²) → a sin θ, √(a² + x²) → a tan θ |
| Basit kesirler | Önce derece kontrolü, sonra çarpanlar |
| Genelleştirilmiş | Limit ile yaz; p-integrali kuralları |
| Uygulamalar | Alan üst − alt, disk πf², kabuk 2πx f, yay √(1 + f′²) |

## Finalde en sık çıkan soru tipleri

| # | Soru tipi | İlk hamle |
|---|---|---|
| 1 | Kapalı aralıkta mutlak maks/min | Kritik + uç noktalarda f'yi hesapla |
| 2 | Eğri çizimi | Tanım, asimptot, f′ tablosu, f″ tablosu |
| 3 | L'Hospital (özellikle 1^∞, 0 · ∞) | Belirsizliği 0/0'a çevir, ln al |
| 4 | Optimizasyon | Kısıtla tek değişkene indir |
| 5 | Kısmi integrasyon | LİATE ile u seç |
| 6 | Basit kesirler | Çarpanlara ayır, katsayıları bul |
| 7 | Genelleştirilmiş integral | Limitle yaz, yakınsak/ıraksak söyle |
| 8 | Alan ve hacim | Kesişim, üst − alt, doğru yöntem |

> 💡 Finalden önceki son gün: yanlış defterini tekrar et, sonra her soru tipinden birer tane süre tutarak çöz.
