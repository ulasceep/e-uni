# Sayılar, Eşitsizlikler ve Fonksiyonlar

Bu hafta kalkülüsün temel dilini kuruyoruz: gerçel sayılar, aralıklar, eşitsizlikler ve fonksiyonlar.
Limit, türev ve integral konularının tamamı bu kavramların üzerine inşa edilir.

## 1. Gerçel sayılar ve aralık gösterimi

Sayı kümeleri iç içe geçer: **ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ**.

- **Rasyonel sayılar (ℚ):** iki tam sayının oranı olarak yazılabilenler (ör. 3/4, −2, 0,125).
- **İrrasyonel sayılar:** oran olarak yazılamayanlar (ör. √2, π, e). Ondalık açılımları ne biter ne de tekrar eder.
- **Gerçel sayılar (ℝ):** rasyonel ve irrasyonel sayıların tamamı; sayı doğrusunun her noktası.

Aralıklar, sayı doğrusunun parçalarını kısaca yazmanın yoludur:

| Gösterim | Anlamı | Uç noktalar |
|---|---|---|
| (a, b) | a < x < b | ikisi de dahil değil (açık) |
| [a, b] | a ≤ x ≤ b | ikisi de dahil (kapalı) |
| [a, b) | a ≤ x < b | yalnız a dahil |
| (a, ∞) | x > a | ∞ hiçbir zaman dahil edilmez |
| (−∞, b] | x ≤ b | yalnız b dahil |

> 💡 Sonsuz (∞) bir sayı değildir; bu yüzden yanına her zaman normal parantez gelir: [3, ∞) doğru, [3, ∞] yanlış.

## 2. Eşitsizlikler

Eşitsizliklerde denklemlerdeki gibi işlem yapılır, **tek bir istisnayla**:

> ⚠️ Eşitsizliğin iki tarafı **negatif** bir sayıyla çarpılır ya da bölünürse yön değişir. Örnek: −2x < 6 ⇒ x > −3.

### Doğrusal eşitsizlik

**Örnek:** 3x − 5 ≤ 7 eşitsizliğini çözün.

3x ≤ 12 ⇒ x ≤ 4. Çözüm kümesi: **(−∞, 4]**. {{neden:  ¦ İki tarafı pozitif katsayıya böl, yön korunur; sonucu aralık biçiminde yaz}}

### İkinci dereceden eşitsizlik (işaret tablosu)

**Örnek:** x² − x − 6 > 0 eşitsizliğini çözün.

1. Kökleri bulun: x² − x − 6 = (x − 3)(x + 2) = 0 ⇒ x = −2, x = 3. {{neden: İkinci dereceden ifadeyi çarpanlarına ayırıp sıfıra eşitle ¦ Her çarpanı ayrı ayrı sıfıra eşitleyerek kökleri bul}}
2. Sayı doğrusunu köklerle üç bölgeye ayırın ve her bölgede işareti inceleyin:

| Bölge | x + 2 | x − 3 | Çarpım |
|---|---|---|---|
| x < −2 | − | − | **+** |
| −2 < x < 3 | + | − | **−** |
| x > 3 | + | + | **+** |

3. Çarpımın pozitif olduğu bölgeler: **(−∞, −2) ∪ (3, ∞)**. Eşitsizlik kesin (>) olduğu için kökler dahil değildir.

> 💡 Kısa yol: Baş katsayısı pozitif olan ikinci dereceden ifade, köklerin **dışında** pozitif, **arasında** negatiftir.

## 3. Mutlak değer

Mutlak değer, bir sayının sıfıra uzaklığıdır: |x| = x (x ≥ 0 ise), |x| = −x (x < 0 ise).
|x − a| ifadesi ise **x ile a arasındaki uzaklıktır**. Mutlak değerli eşitsizlikleri bu yorumla düşünmek çok kolaylaştırır.

| Eşitsizlik | Eşdeğeri | Anlamı |
|---|---|---|
| \|x − a\| < r | a − r < x < a + r | a'ya uzaklığı r'den az |
| \|x − a\| > r | x < a − r veya x > a + r | a'ya uzaklığı r'den fazla |

**Örnek 1:** |x − 2| < 3 ⇒ −3 < x − 2 < 3 ⇒ −1 < x < 5. Çözüm: **(−1, 5)**.

**Örnek 2:** |2x − 1| ≥ 5 ⇒ 2x − 1 ≥ 5 veya 2x − 1 ≤ −5 ⇒ x ≥ 3 veya x ≤ −2. Çözüm: **(−∞, −2] ∪ [3, ∞)**. {{neden:  ¦ Mutlak değerin büyük-eşit kuralıyla eşitsizliği iki duruma ayır ¦ Her iki eşitsizlikte x'i yalnız bırak ve aralıkların birleşimini yaz}}

> ⚠️ Sık yapılan hata: |x| > 3 eşitsizliğini "−3 < x < 3" diye çözmek. "Büyüktür" durumunda çözüm iki parçalıdır: x < −3 veya x > 3.

## 4. Fonksiyon kavramı

Bir **fonksiyon**, bir A kümesindeki (tanım kümesi) **her elemanı**, B kümesindeki **tek bir** elemanla eşleyen kuraldır: f: A → B.

- **Tanım kümesi:** fonksiyonun hesaplanabildiği x değerleri.
- **Değer (görüntü) kümesi:** fonksiyonun aldığı y değerleri.
- **Dikey doğru testi:** Bir eğriyi her dikey doğru en fazla bir noktada kesiyorsa eğri bir fonksiyon grafiğidir. (Bir çember fonksiyon grafiği değildir.)

### Tanım kümesi nasıl bulunur?

Gerçel sayılarda üç yasak durumu kontrol edin:

1. **Payda sıfır olamaz:** f(x) = (x + 1)/(x − 2) için x ≠ 2 → tanım kümesi ℝ ∖ {2}.
2. **Çift dereceli kökün içi negatif olamaz:** f(x) = √(x − 3) için x − 3 ≥ 0 → [3, ∞).
3. **Logaritmanın içi pozitif olmalı:** f(x) = ln(x² − 4x) için x(x − 4) > 0 → (−∞, 0) ∪ (4, ∞).

**Örnek:** f(x) = √(4 − x²) için tanım ve değer kümesi.
4 − x² ≥ 0 ⇒ −2 ≤ x ≤ 2, yani tanım kümesi **[−2, 2]**. 4 − x² en fazla 4 olduğundan √ en fazla 2'dir ve en az 0'dır: değer kümesi **[0, 2]**. (Bu, yarıçapı 2 olan çemberin üst yarısıdır.) {{neden:  ¦ Karekökün gerçel olması için kök içini sıfırdan büyük-eşit yap ¦ İkinci dereceden eşitsizliği çözerek x'in alabileceği kapalı aralığı belirle}}

## 5. Bileşke fonksiyon

(f ∘ g)(x) = f(g(x)): **önce g, sonra f** uygulanır.

**Örnek:** f(x) = 2x + 1, g(x) = x² ise
- (f ∘ g)(2) = f(g(2)) = f(4) = 9 {{neden: Bileşke tanımını uygula: önce içteki g değerini bul, sonra f içine yaz}}
- (g ∘ f)(2) = g(f(2)) = g(5) = 25 {{neden: Bileşke tanımını uygula: önce içteki f değerini bul, sonra g içine yaz}}

> ⚠️ Genellikle f ∘ g ≠ g ∘ f. Bileşkenin tanım kümesi, g'nin tanım kümesinde olup g(x) değeri f'nin tanım kümesine düşen x'lerdir. Örnek: f(x) = √x, g(x) = x − 1 ⇒ (f ∘ g)(x) = √(x − 1), tanım kümesi [1, ∞).

## 6. Tek ve çift fonksiyonlar

| Tür | Tanım | Grafik simetrisi | Örnekler |
|---|---|---|---|
| Çift | f(−x) = f(x) | y eksenine göre | x², cos x, \|x\| |
| Tek | f(−x) = −f(x) | orijine göre | x³, sin x, 1/x |

Çoğu fonksiyon **ne tek ne çifttir**: f(x) = x² + x için f(−x) = x² − x, bu ne f(x)'e ne de −f(x)'e eşittir.

> 💡 Çarpım kuralı işaret çarpımı gibidir: tek · tek = çift, çift · çift = çift, tek · çift = tek.

## 7. Birebir ve ters fonksiyon

f fonksiyonu **birebir** ise (farklı x'ler farklı y'lere gider), tersi f⁻¹ vardır ve f(a) = b ⇔ f⁻¹(b) = a.

- **Yatay doğru testi:** her yatay doğru grafiği en fazla bir noktada kesiyorsa fonksiyon birebirdir.
- x² birebir değildir (f(1) = f(−1)); x³ + x birebirdir (sürekli artar).

**Ters fonksiyon bulma adımları:**
1. y = f(x) yazın.
2. x'i y cinsinden çözün.
3. x ile y'nin yerini değiştirin.
4. Kontrol: f(f⁻¹(x)) = x olmalı.

**Örnek:** f(x) = (2x + 3)/(x − 1) {{neden: -}}

y(x − 1) = 2x + 3 ⇒ yx − y = 2x + 3 ⇒ x(y − 2) = y + 3 ⇒ x = (y + 3)/(y − 2) {{neden: f(x) yerine y yazıp iki tarafı payda ile çarp ¦ Sol tarafta y'yi parantez içine dağıt ¦ x'li terimleri solda toplayıp ortak x parantezine al ¦ İki tarafı x'in katsayısına bölerek x'i yalnız bırak}}

Dolayısıyla **f⁻¹(x) = (x + 3)/(x − 2)**. f'nin değer kümesi, f⁻¹'in tanım kümesidir: ℝ ∖ {2}.

> 💡 Kontrol için bir sayı deneyin: f(2) = 7 ve f⁻¹(7) = 10/5 = 2 ✓

## 8. Grafik dönüşümleri

Bildiğin bir grafiği (ör. y = x²) kaydırarak, yansıtarak ve esneterek yeni grafikleri çizim yapmadan bulabilirsin. a, b, c > 0 olmak üzere:

| Denklem | Grafiğe etkisi |
|---|---|
| y = f(x) + b | b birim **yukarı** öteleme |
| y = f(x) − b | b birim **aşağı** öteleme |
| y = f(x − a) | a birim **sağa** öteleme |
| y = f(x + a) | a birim **sola** öteleme |
| y = −f(x) | x eksenine göre yansıma |
| y = f(−x) | y eksenine göre yansıma |
| y = c · f(x) | dikey esneme (c > 1) ya da daralma (0 < c < 1) |

**Örnek:** y = (x − 2)² + 3, y = x² parabolünün 2 birim sağa ve 3 birim yukarı ötelenmiş hâlidir. Tepe noktası (0, 0)'dan **(2, 3)**'e taşınır.

> ⚠️ Yatay ötelemede işaret ters çalışır: f(x − 2) grafiği **sağa** kayar. Neden? f(x − 2) ifadesi x = 2'de, f'nin 0'daki değerini alır; yani her şey 2 birim geç olur.

## 9. Parçalı tanımlı fonksiyonlar

Bazı fonksiyonlar tanım kümesinin farklı parçalarında farklı kurallarla verilir. Mutlak değer de aslında parçalı bir fonksiyondur.

**Örnek:** f(x) = x + 2 (x < 1 için), f(x) = x² (x ≥ 1 için).

- f(−3): −3 < 1 olduğundan ilk kural: −3 + 2 = **−1**
- f(1): 1 ≥ 1 olduğundan ikinci kural: 1² = **1**
- f(2): 2² = **4** {{neden: Girdi değerinin düştüğü aralığa karşılık gelen parçadaki kuralı uygula}}

> 💡 Önce x'in hangi parçaya düştüğüne bak; sınır noktası (burada x = 1) yalnızca "≤" ya da "≥" yazan parçaya aittir.

Değer kümesini bulmak için her parçanın değerlerini ayrı ayrı bulup birleştir: x < 1 iken x + 2 < 3, yani (−∞, 3); x ≥ 1 iken x² ≥ 1, yani [1, ∞). Birleşim (−∞, 3) ∪ [1, ∞) = **ℝ**. {{neden: Pozitif aralıkta kare fonksiyonu artan olduğundan ikinci parçanın görüntü aralığını belirle ¦ İki parçanın örtüşen görüntü aralıklarını birleştirerek tüm değer kümesini yaz}}

## Özet

- Aralıklarda köşeli parantez uç noktayı **dahil eder**, normal parantez **dahil etmez**; ∞ yanına daima normal parantez gelir.
- Negatif sayıyla çarpma/bölmede eşitsizliğin yönü **değişir**.
- |x − a| < r "a'ya yakın", |x − a| > r "a'dan uzak" demektir; ikincisinin çözümü iki parçalıdır.
- Tanım kümesi için üç kontrol: **payda ≠ 0**, **karekök içi ≥ 0**, **logaritma içi > 0**.
- (f ∘ g)(x) = f(g(x)): önce içteki fonksiyon.
- Çift: y eksenine simetrik; tek: orijine simetrik.
- Ters fonksiyon için birebirlik gerekir; f'nin değer kümesi = f⁻¹'in tanım kümesi.
- f(x − a) **sağa**, f(x + a) **sola** öteler; −f(x) x eksenine, f(−x) y eksenine göre yansıtır.
- Parçalı fonksiyonda önce x'in hangi parçaya düştüğüne bakılır.
