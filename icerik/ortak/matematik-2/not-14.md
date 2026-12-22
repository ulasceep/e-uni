# Üç Katlı İntegraller (+ Final Tekrarı)

İki katlı integral alan ve hacim verirken **üç katlı integral** bir katı cisim üzerinde toplama yapar: hacim, kütle, kütle merkezi,
eylemsizlik momenti. Bu hafta kutu ve genel bölgelerde üç katlı integrali, **silindirik** ve **küresel** koordinatları öğreniyor;
son bölümde dönemin tamamını **final tekrarı** olarak özetliyoruz.

## 1. Kutu ve genel bölgeler

**Kutu**: B = [a, b] × [c, d] × [p, q] ⇒ ∭_B f dV = ∫∫∫ f dz dy dx (Fubini; sıra değiştirilebilir).
∭_{[0,1]×[0,2]×[0,3]} xyz dV = (1/2)(2)(9/2) = **9/2**. {{neden:  ¦  ¦ Çarpım ayrılabilir olduğundan her değişkenin tek katlı integralini ayrı alıp çarp}}

**Genel bölge** (z-basit): E = {(x, y) ∈ D, u₁(x, y) ≤ z ≤ u₂(x, y)} ⇒ ∬_D [∫_{u₁}^{u₂} f dz] dA. {{neden:  ¦ Önce z sınırları arasında, sonra taban izdüşümünde integral al}}

**Örnek (dört yüzlü)**: x, y, z ≥ 0, x + y + z ≤ 1:
V = ∫₀¹ ∫₀^(1−x) ∫₀^(1−x−y) dz dy dx = **1/6**; ∭ z dV = 1/24 ⇒ z̄ = **1/4**. {{neden:  ¦ Düzlem eşitsizliğinden z, y, x sınırlarını sırayla yazıp hacmi al ¦ Aynı sınırlar üzerinde z ağırlıklı üçlü integrali değerlendir ¦ z momentini toplam hacme bölerek ağırlık merkezini belirle}}

**Sınırları bulma**: (1) z'nin alt ve üst yüzeyini bul, (2) bu yüzeylerin kesişiminin xy-düzlemine izdüşümü D'yi verir, (3) D'yi iki katlı integral gibi yaz.

**Hacim** V = ∭_E 1 dV. **Kütle** m = ∭ ρ dV. **Kütle merkezi** x̄ = (1/m)∭ xρ dV vb. **Eylemsizlik momenti** I_z = ∭ (x² + y²)ρ dV. {{neden: -}}

## 2. Silindirik koordinatlar

x = r cos θ, y = r sin θ, z = z; **dV = r dz dr dθ**. Silindir, koni, paraboloit ve z eksenine göre simetrik katılar için. {{neden:  ¦ Silindirik koordinatlarda hacim elemanı r Jakobiyen çarpanını içerir}}

- z = x² + y² ile z = 4 arası: ∫₀^(2π) ∫₀² ∫_{r²}^{4} r dz dr dθ = **8π**; ∭ z dV = 64π/3 ⇒ z̄ = **8/3**. {{neden: Yüzeyleri silindirik koordinatlara çevirip ardışık hacim integralini al ¦ Aynı silindirik sınırlarla z moment integralini değerlendir ¦ z momentini toplam hacme bölerek kütle merkezini belirle}}
- Yarıçapı 2, yüksekliği 3 olan silindirde ∭ (x² + y²) dV = ∫∫∫ r² · r dz dr dθ = **24π**. {{neden: Silindirik koordinatlarda sabit sınırlarla ayrılabilir integralleri değerlendir}}
- z = √(x² + y²) konisi ile z = 2 arası: ∫₀^(2π) ∫₀² ∫_r^2 r dz dr dθ = **8π/3**.

## 3. Küresel koordinatlar

x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ; ρ ≥ 0, 0 ≤ φ ≤ π (z ekseninden açı), 0 ≤ θ ≤ 2π.
**dV = ρ² sin φ dρ dφ dθ**. Küre, küre kabuğu, koni (φ = sabit) içeren katılar için. {{neden: -}}

- Yarıçapı 3 olan küre: ∫₀^(2π) ∫₀^π ∫₀³ ρ² sin φ dρ dφ dθ = **36π** (= (4/3)π · 27).
- Birim kürede ∭ (x² + y² + z²) dV = ∫∫∫ ρ⁴ sin φ = **4π/5**. {{neden: Küresel koordinatlara geçip ayrılabilir üçlü integrali değerlendir}}
- ∭_{birim küre} e^((x²+y²+z²)^(3/2)) dV = **4π(e − 1)/3**. {{neden: Küresele geçip değişken dönüşümüyle üstel integrali değerlendir}}
- "Dondurma külahı" (z ≥ √(x² + y²), x² + y² + z² ≤ 8): φ ≤ π/4, ρ ≤ 2√2 ⇒ V = **(32π/3)(√2 − 1)** (13. haftadakiyle aynı, çok daha kısa). {{neden: Koni ve küre eşitsizliklerini küresel açı ve yarıçap sınırlarına çevir ¦ Sabit küresel sınırlarla hacim elemanını üç değişkende integre et}}
- Yarıçapı a olan homojen yarım kürenin (z ≥ 0) kütle merkezi: **z̄ = 3a/8**.
- 1 ≤ ρ ≤ 2 küre kabuğunun hacmi 28π/3.

| Koordinat | dV | Uygun katı |
|---|---|---|
| Kartezyen | dx dy dz | Kutu, düzlemlerle sınırlı |
| Silindirik | r dz dr dθ | Silindir, paraboloit, koni (z ekseni) |
| Küresel | ρ² sin φ dρ dφ dθ | Küre, kabuk, koni + küre |

## 4. Final tekrarı: dönemin özeti

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1 | Diziler | Limit kuralları, sıkıştırma, (1 + x/n)ⁿ → eˣ, monoton sınırlı dizi, özyineleme |
| 2 | Seriler | Geometrik/teleskopik toplam, n. terim, p-serisi, karşılaştırma, oran, kök, integral testi |
| 3 | Alterne seriler | Leibniz testi, hata ≤ bₙ₊₁, mutlak/koşullu yakınsaklık |
| 4 | Kuvvet serileri | Yakınsaklık yarıçapı ve aralığı (uç noktalar!), terim terim türev/integral |
| 5 | Taylor | eˣ, sin, cos, ln(1 + x), arctan, binom; Lagrange kalanı; serilerle limit |
| 6 | Parametrik/kutupsal | dy/dx, yay uzunluğu, (1/2)∫ r² dθ |
| 7 | Vektörler | Nokta/vektörel/karma çarpım, doğru ve düzlem, uzaklıklar |
| 8 | Limit, süreklilik | İki yol testi, kutupsal sıkıştırma |
| 9 | Kısmi türev | Zincir kuralı, kapalı türev, tam diferansiyel |
| 10 | Gradyan | D_u f = ∇f · u, en hızlı artış, teğet düzlem |
| 11 | Ekstremum | D = f_xx f_yy − f_xy², sınır incelemesi, Lagrange |
| 12–13 | İki katlı integral | Sıra değiştirme, dA = r dr dθ |
| 14 | Üç katlı integral | dV = r dz dr dθ, ρ² sin φ dρ dφ dθ |

**Hızlı formül kartı**: Σ arⁿ = a/(1 − r) · Σ 1/nᵖ yakınsak ⇔ p > 1 · R = lim |cₙ/cₙ₊₁| · |Rₙ| ≤ M|x − a|ⁿ⁺¹/(n + 1)! ·
L = ∫ √(x'² + y'²) dt · D = |ax₀ + by₀ + cz₀ − d|/|n| · dz/dt = f_x x' + f_y y' · ∇f = λ∇g. {{neden: -}}

## Sınavda nasıl çıkar?

- Üç katlı integralin sınırlarını kurma (dört yüzlü, paraboloit, koni, küre).
- Silindirik ve küresel koordinatlarla hacim, kütle, kütle merkezi.
- Uygun koordinat sistemini seçme; aynı hacmi iki yolla hesaplama.
- Final: tüm dönem konularının karması (seriler, Taylor, kısmi türev, ekstremum, integraller).
