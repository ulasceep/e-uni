# Belirli İntegral

Geçen hafta integrali "türevin tersi" olarak gördük. Bu hafta integralin asıl anlamına geliyoruz: **eğri altındaki alan**.
Alanı küçük dikdörtgenlerle yaklaşık hesaplayacak (Riemann toplamları), belirli integralin özelliklerini öğrenecek ve bu iki fikri
birleştiren kalkülüsün en önemli sonucunu, **analizin temel teoremini** göreceğiz.

## 1. Riemann toplamları

[a, b] aralığını n eşit parçaya böl: her parçanın genişliği **Δx = (b − a)/n**. Her parçada bir yükseklik seç (sol uç, sağ uç ya da orta nokta) ve
dikdörtgenlerin alanlarını topla:

**Rₙ = Σ f(xᵢ*) Δx** {{neden: Aralığı n parçaya böl, her dikdörtgenin alanını topla}}

n büyüdükçe dikdörtgenler incelir ve toplam gerçek alana yaklaşır:

**∫ₐᵇ f(x) dx = lim (n → ∞) Σ f(xᵢ*) Δx** {{neden: Parça sayısını sonsuza götürerek Riemann toplamının limitini al}}

### Örnek

f(x) = x², [0, 2], n = 4, **sağ uçlar**: Δx = 0,5, noktalar 0,5 · 1 · 1,5 · 2

R₄ = 0,5 · (0,25 + 1 + 2,25 + 4) = 0,5 · 7,5 = **3,75** {{neden: Sağ Riemann toplamında aralık genişliğiyle sağ uçtaki fonksiyon değerlerinin toplamını çarp}}

Gerçek değer 8/3 ≈ 2,67'dir. Artan bir fonksiyonda sağ uçlar alanı **fazla**, sol uçlar **eksik** tahmin eder.

> 💡 Kullanışlı toplam formülleri: Σ i = n(n + 1)/2, Σ i² = n(n + 1)(2n + 1)/6, Σ i³ = [n(n + 1)/2]².

## 2. Belirli integralin anlamı

- f ≥ 0 ise ∫ₐᵇ f(x) dx, grafik ile x ekseni arasındaki **alandır**.
- f negatif değerler alıyorsa integral **net (işaretli) alandır**: x ekseninin üstündeki alanlar **+**, altındakiler **−** sayılır.
- Belirsiz integralin aksine sonuç bir **sayıdır** (C yoktur).

## 3. Belirli integralin özellikleri

| Özellik | Formül |
|---|---|
| Sıfır genişlik | ∫ₐᵃ f dx = 0 |
| Sınırları değiştirme | ∫ₐᵇ f dx = −∫ᵦᵃ f dx |
| Doğrusallık | ∫ₐᵇ (cf + g) dx = c∫ₐᵇ f dx + ∫ₐᵇ g dx |
| Aralık bölme | ∫ₐᶜ f dx = ∫ₐᵇ f dx + ∫ᵦᶜ f dx |
| Karşılaştırma | f ≤ g ise ∫ₐᵇ f dx ≤ ∫ₐᵇ g dx |
| Tek fonksiyon | ∫₋ₐᵃ f dx = 0 |
| Çift fonksiyon | ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx |

### Ortalama değer

f'nin [a, b] aralığındaki **ortalama değeri**: **f_ort = (1/(b − a)) ∫ₐᵇ f(x) dx**

İntegraller için ortalama değer teoremi: f sürekli ise f(c) = f_ort olan bir c ∈ [a, b] vardır.

## 4. Analizin temel teoremi (ATT)

### Birinci kısım: integralin türevi

f sürekli ise **F(x) = ∫ₐˣ f(t) dt** fonksiyonu için **F′(x) = f(x)**'tir.

Üst sınır x'in bir fonksiyonuysa zincir kuralı eklenir:

**d/dx ∫ₐ^g(x) f(t) dt = f(g(x)) · g′(x)** {{neden: Analizin Temel Teoremi ve zincir kuralıyla üst sınırı yerine koyup türeviyle çarp}}

### Örnekler

- d/dx ∫₀ˣ √(1 + t³) dt = √(1 + x³) {{neden: Analizin Temel Teoremi gereği integrantta t yerine üst sınır x'i yaz}}
- d/dx ∫₁^(x²) sin t dt = sin(x²) · 2x {{neden: Üst sınırı t yerine yaz ve zincir kuralıyla üst sınırın türeviyle çarp}}
- d/dx ∫ₓ⁵ eᵗ² dt = −eˣ² (sınırlar ters, işaret değişir)

### İkinci kısım: belirli integralin hesabı

F, f'nin herhangi bir ters türevi ise:

**∫ₐᵇ f(x) dx = F(b) − F(a) = [F(x)]ₐᵇ** {{neden: Ters türev F'yi bulup üst sınırdaki değerden alt sınırdaki değeri çıkar}}

### Örnekler

- ∫₀² x² dx = [x³/3]₀² = 8/3 − 0 = **8/3** {{neden: Kuvvet kuralıyla ters türevi al, sınırları yerleştirip farkını al}}
- ∫₀^π sin x dx = [−cos x]₀^π = −(−1) − (−1) = **2** {{neden: Sinüsün ters türevini al, üst ve alt sınırları yerleştirip farkını al}}
- ∫₁^e (1/x) dx = [ln x]₁^e = 1 − 0 = **1** {{neden: Ters türev olarak doğal logaritmayı al, sınırları yerleştirip farkını al}}

> ⚠️ F(b) − F(a) sırası önemlidir: **üst sınır eksi alt sınır**. Ayrıca integrand aralıkta süreksizse (ör. 1/x², [−1, 1]) teorem doğrudan uygulanamaz.

## 5. Belirli integralde değişken değiştirme

u = g(x) dönüşümünde **sınırları da dönüştür**: x = a ⇒ u = g(a), x = b ⇒ u = g(b). Böylece sonunda x'e geri dönmeye gerek kalmaz. {{neden: -}}

### Örnek

∫₀¹ 2x(x² + 1)³ dx: u = x² + 1, du = 2x dx; x = 0 ⇒ u = 1, x = 1 ⇒ u = 2 {{neden: Parantez içini u seçip türev alarak du diferansiyelini yaz ¦  ¦ Alt sınırı u ifadesinde yerine koyarak yeni alt sınırı bul ¦ Üst sınırı u ifadesinde yerine koyarak yeni üst sınırı bul}}

= ∫₁² u³ du = [u⁴/4]₁² = 4 − 1/4 = **15/4** {{neden: İntegrali u ve yeni sınırlarla yaz, ters türevde sınırları yerleştirip farkını al}}

> ⚠️ Sınırları değiştirdikten sonra eski sınırlara (x'in değerlerine) **dönme**. Ya sınırları dönüştür ya da x'e geri dön; ikisini karıştırma.

## Sınavda nasıl çıkar?

- Riemann toplamı: Δx'i bul, noktaları listele, toplamı hesapla; limit sorusunda toplam formüllerini kullan.
- Belirli integral: ters türevi bul, üst − alt.
- Tek/çift fonksiyonun simetrik aralıktaki integrali: hesaplamadan önce simetriye bak.
- ATT-1: "integralin türevi" sorusunda f(üst sınır) · (üst sınırın türevi).
- Değişken değiştirmede sınırları dönüştür.
