# İki Katlı İntegraller

Tek değişkende ∫ f(x) dx bir eğri altındaki alanı verir. İki değişkende **∬_D f(x, y) dA**, z = f(x, y) yüzeyi altında ve D bölgesi
üstünde kalan **hacmi** verir. Bu hafta iki katlı integrali, **Fubini teoremini**, genel bölgelerde integrali, **integrasyon sırasının
değiştirilmesini** ve alan, hacim, ortalama değer, kütle ve kütle merkezi uygulamalarını öğreniyoruz.

## 1. Tanım ve Fubini teoremi

D = [a, b] × [c, d] dikdörtgeni küçük dikdörtgenlere bölünür; ∬ f dA = lim Σ f(xᵢ*, yⱼ*) ΔA (Riemann toplamı). {{neden: -}}

**Fubini teoremi**: f sürekli ise ∬_R f dA = ∫ₐᵇ ∫_c^d f(x, y) dy dx = ∫_c^d ∫ₐᵇ f(x, y) dx dy.
İçteki integralde diğer değişken **sabit** tutulur (kısmi integral). {{neden: -}}

- ∫₁³ ∫₀² x²y dy dx = ∫₁³ x² · 2 dx = 2 · 26/3 = **52/3**. {{neden: Önce x sabitken y'ye, sonra x'e göre integral al}}
- ∫₀^(π/2) ∫₀^(π/2) sin(x + y) dx dy = **2**. {{neden: İçte x'e, dışta y'ye göre ardışık trigonometrik integral al}}
- ∫₀¹ ∫₀¹ x e^(xy) dy dx: içte y'ye göre ∫ x e^(xy) dy = e^(xy) ⇒ ∫₀¹ (eˣ − 1) dx = **e − 2** (ters sırada çok zor!). {{neden: x sabitken üstel fonksiyonun y'ye göre ters türevini al ¦ y sınırlarını yerleştirip kalan x integralini değerlendir}}

**Ayrılabilir integrand**: f(x, y) = g(x)h(y) ise ∬_R = (∫ g dx)(∫ h dy).

## 2. Genel bölgeler

**Tip I** (dikey şeritler): D = {a ≤ x ≤ b, g₁(x) ≤ y ≤ g₂(x)} ⇒ ∫ₐᵇ ∫_{g₁(x)}^{g₂(x)} f dy dx.
**Tip II** (yatay şeritler): D = {c ≤ y ≤ d, h₁(y) ≤ x ≤ h₂(y)} ⇒ ∫_c^d ∫_{h₁(y)}^{h₂(y)} f dx dy. {{neden:  ¦ Önce y değişkenine, sonra x değişkenine göre tekrarlı integrali yaz ¦  ¦ Önce x değişkenine, sonra y değişkenine göre tekrarlı integrali yaz}}

**Örnek**: y = x² ile y = x arasındaki bölge (0 ≤ x ≤ 1): ∬ xy dA = ∫₀¹ ∫_{x²}^{x} xy dy dx = ∫₀¹ (x³ − x⁵)/2 dx = **1/24**. {{neden: Tip I sınırlarını yazıp önce y, sonra x integrali al}}

**Sınırları bulma**: bölgeyi çiz → kesişim noktalarını bul → dikey (veya yatay) bir çizgi çek, nereden girip nereden çıktığına bak.

## 3. İntegrasyon sırasını değiştirme

İçteki integralin ilkeli elementer değilse (e^(x²), sin(y²), cos(x³)) sıra değiştirilir. Önce bölge çizilir.

- ∫₀¹ ∫_y^1 e^(x²) dx dy: bölge 0 ≤ y ≤ x ≤ 1 ⇒ ∫₀¹ ∫₀^x e^(x²) dy dx = ∫₀¹ x e^(x²) dx = **(e − 1)/2**. {{neden: Verilen sınırlardan integral bölgesini üçgen olarak belirle ¦ İntegral sırasını değiştirip değişken dönüşümüyle değerlendir}}
- ∫₀^√π ∫_x^√π sin(y²) dy dx = ∫₀^√π ∫₀^y sin(y²) dx dy = ∫₀^√π y sin(y²) dy = **1**.
- ∫₀¹ ∫_√y^1 cos(x³) dx dy = ∫₀¹ ∫₀^(x²) cos(x³) dy dx = ∫₀¹ x² cos(x³) dx = **sin(1)/3**.

## 4. Uygulamalar

| Büyüklük | Formül |
|---|---|
| Alan | A(D) = ∬_D 1 dA |
| Hacim (f ≥ 0) | V = ∬_D f dA |
| Ortalama değer | f_ort = (1/A(D)) ∬_D f dA |
| Kütle (yoğunluk ρ) | m = ∬_D ρ dA |
| Kütle merkezi | x̄ = (1/m)∬ xρ dA, ȳ = (1/m)∬ yρ dA |

- y = x ile y = x² − 2 arasındaki alan: kesişim x = −1, 2 ⇒ ∫₋₁² (x − x² + 2) dx = **9/2**. {{neden: İki eğriyi eşitleyerek kesişim noktalarını belirle ¦ Üst eğriden alt eğriyi çıkarıp kesişimler arasında integral al}}
- Birinci bölgede z = 6 − 2x − 3y düzlemi altındaki hacim (dört yüzlü): ∫₀³ ∫₀^((6−2x)/3) (6 − 2x − 3y) dy dx = **6**.
- f = xy'nin [0, 2] × [0, 3]'teki ortalaması: (1/6) · 9 = **3/2**.
- y = x² ve y = x arasındaki homojen levhanın kütle merkezi: A = 1/6, x̄ = 1/2, ȳ = **2/5**.

## Sınavda nasıl çıkar?

- Dikdörtgen bölgede iterasyonlu integral; uygun sırayı seçme.
- Eğrilerle sınırlı bölgeleri Tip I / Tip II olarak yazma.
- İntegrasyon sırasını değiştirme (bölge çizerek), elementer olmayan ilkelli integraller.
- Alan, hacim, ortalama değer, kütle ve kütle merkezi.
