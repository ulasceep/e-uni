# 5. Hafta: Fonksiyonlar

## kolay

? coktan
A = {1, 2, 3}, B = {a, b} için aşağıdakilerden hangisi A'dan B'ye bir fonksiyondur?
- {(1, a), (2, b)}
- {(1, a), (1, b), (2, a), (3, b)}
* {(1, a), (2, a), (3, b)}
- {(1, a), (2, b), (4, a)}
- {(a, 1), (b, 2)}
> A'nın her elemanı tam bir elemana eşlenmelidir.

? coktan
⌊−3,7⌋ değeri nedir?
- −3
- 3
- 4
* −4
- −3,7
> −3,7'den küçük veya eşit en büyük tam sayı −4'tür.

? coktan
⌈3,2⌉ değeri nedir?
- 3
- 3,2
- −3
- 2
* 4
> 3,2'den büyük veya eşit en küçük tam sayı 4'tür.

? coktan
f: ℤ → ℤ, f(x) = 2x fonksiyonu için doğru ifade hangisidir?
* Birebirdir, örten değildir
- Örtendir, birebir değildir
- Birebir-örtendir
- Ne birebir ne örtendir
- Fonksiyon değildir
> Tek sayılar görüntü kümesinde yoktur.

? coktan
f(x) = 2x + 3 ve g(x) = 3x + 2 ise (f ∘ g)(x) nedir?
- 6x + 11
* 6x + 7
- 5x + 5
- 6x + 5
- 6x + 6
> f(g(x)) = 2(3x + 2) + 3.

? coktan
|A| = 3 ve |B| = 4 ise A'dan B'ye kaç fonksiyon vardır?
- 12
- 81
* 64
- 24
- 7
> 4³ = 64.

? dy
Yalnızca birebir-örten fonksiyonların ters fonksiyonu vardır.
= doğru
> Birebir olmazsa ters tek değerli olmaz; örten olmazsa bazı elemanlar için tanımsız kalır.

? dy
Her fonksiyonun görüntü kümesi değer kümesine eşittir.
= yanlış
> Görüntü kümesi değer kümesinin alt kümesidir; eşitlik yalnızca örten fonksiyonlarda sağlanır.

? klasik
Bir bağıntının A'dan B'ye fonksiyon olması için gereken iki koşulu yazınız. A = {1, 2, 3}, B = {a, b, c, d} için f = {(1, a), (2, b), (3, a)}, g = {(1, a), (2, b)}, h = {(1, a), (1, b), (2, c), (3, d)} bağıntılarını inceleyiniz.
= Koşullar: (1) A'nın her elemanı eşlenmeli, (2) her eleman tek bir elemana eşlenmeli. f fonksiyondur; görüntü kümesi {a, b}. g fonksiyon değildir; 3 eşlenmemiş. h fonksiyon değildir; 1 hem a'ya hem b'ye eşlenmiş. Puanlama: koşullar 4, her bağıntı 2.
> B'de eşlenmeyen elemanın kalması fonksiyon olmayı engellemez.

? klasik
Aşağıdaki değerleri hesaplayınız: ⌊3,7⌋, ⌈3,7⌉, ⌊−3,7⌋, ⌈−3,7⌉, ⌊5⌋, ⌈−0,5⌉, ⌊−0,5⌋.
= ⌊3,7⌋ = 3; ⌈3,7⌉ = 4; ⌊−3,7⌋ = −4; ⌈−3,7⌉ = −3; ⌊5⌋ = 5; ⌈−0,5⌉ = 0; ⌊−0,5⌋ = −1. Puanlama: her değer yaklaşık 1,4.
> Negatif sayılarda taban "daha negatif" yöne gider.

? klasik
f(x) = 2x + 3 ve g(x) = 3x + 2 (ℝ → ℝ) için f ∘ g ve g ∘ f fonksiyonlarını bulunuz. Bileşkenin değişmeli olup olmadığını yorumlayınız.
= (f ∘ g)(x) = f(3x + 2) = 2(3x + 2) + 3 = 6x + 7. (g ∘ f)(x) = g(2x + 3) = 3(2x + 3) + 2 = 6x + 11. 6x + 7 ≠ 6x + 11 olduğundan bileşke değişmeli değildir. Puanlama: f ∘ g 4, g ∘ f 4, yorum 2.
> f ∘ g'de önce g uygulanır.

? klasik
f: ℝ → ℝ, f(x) = 3x − 2 fonksiyonunun birebir-örten olduğunu gösteriniz ve tersini bulunuz.
= Birebir: 3a − 2 = 3b − 2 ⇒ a = b. Örten: her y ∈ ℝ için x = (y + 2)/3 ∈ ℝ alınırsa f(x) = y. Ters: f⁻¹(x) = (x + 2)/3. Kontrol: f(f⁻¹(x)) = 3 · (x + 2)/3 − 2 = x. Puanlama: birebir 3, örten 3, ters 3, kontrol 1.
> Tersi bulmak için y = f(x) denklemi x'e göre çözülür.

? klasik
|A| = 3, |B| = 4 için (a) A'dan B'ye kaç fonksiyon, (b) kaç birebir fonksiyon vardır? (c) A'dan B'ye örten fonksiyon var mıdır? Açıklayınız.
= (a) 4³ = 64. (b) 4 · 3 · 2 = 24 (1'in 4, 2'nin 3, 3'ün 2 seçeneği). (c) Yoktur; 3 eleman en fazla 3 farklı görüntü verir, B'nin 4 elemanının hepsini kaplayamaz (|A| < |B|). Puanlama: (a) 3, (b) 4, (c) 3.
> Örten için |A| ≥ |B| gerekir.

? klasik
1000 baytlık bir veri 8 baytlık bloklara, 100 baytlık bir veri de 8 baytlık bloklara bölünecektir. Her biri için gereken blok sayısını tavan fonksiyonuyla hesaplayınız.
= ⌈1000/8⌉ = ⌈125⌉ = 125 blok. ⌈100/8⌉ = ⌈12,5⌉ = 13 blok (son blok yarı dolu). Puanlama: her biri 5.
> Artan verinin de bir bloğa ihtiyacı olduğu için tavan kullanılır.

? klasik
Birebir, örten ve birebir-örten fonksiyonları tanımlayınız; her biri için ℤ → ℤ üzerinde bir örnek veriniz.
= Birebir: f(a₁) = f(a₂) ⇒ a₁ = a₂ (ör. f(x) = 2x). Örten: her b için f(a) = b olan a var (ör. f(x) = ⌊x/2⌋; her b için f(2b) = b). Birebir-örten: ikisi birden (ör. f(x) = x + 3). Puanlama: tanımlar 6, örnekler 4.
> ⌊x/2⌋ örtendir ama birebir değildir: f(0) = f(1) = 0.

## orta

? coktan
f: ℝ → ℝ, f(x) = x² için doğru ifade hangisidir?
- Birebirdir
- Örtendir
- Birebir-örtendir
* Ne birebir ne örtendir
- Fonksiyon değildir
> f(2) = f(−2) ve −1'in ön görüntüsü yok.

? coktan
f: [0, ∞) → [0, ∞), f(x) = x² için doğru ifade hangisidir?
- Yalnızca birebir
- Yalnızca örten
- Hiçbiri
- Fonksiyon değil
* Birebir-örten
> Tanım ve değer kümesi değişince özellikler değişir; tersi √x'tir.

? coktan
|A| = |B| = 5 ise A'dan B'ye kaç birebir-örten fonksiyon vardır?
* 120
- 25
- 3125
- 5
- 32
> 5! = 120.

? coktan
f(x) = (x + 2)/3 ise f⁻¹(x) nedir?
- 3x + 2
* 3x − 2
- (x − 2)/3
- x/3 + 2
- 2x − 3
> y = (x + 2)/3 ⇒ x = 3y − 2.

? coktan
4 elemanlı bir kümeden 3 elemanlı bir kümeye kaç örten fonksiyon vardır?
- 81
- 24
* 36
- 12
- 64
> 3⁴ − 3 · 2⁴ + 3 · 1⁴ = 81 − 48 + 3 = 36.

? coktan
f(x) = ⌊x/2⌋ (ℤ → ℤ) için doğru ifade hangisidir?
- Birebir-örten
- Birebir, örten değil
- Ne birebir ne örten
* Örten, birebir değil
- Fonksiyon değil
> f(0) = f(1); her b için f(2b) = b.

? dy
(f ∘ g)⁻¹ = f⁻¹ ∘ g⁻¹ eşitliği doğrudur.
= yanlış
> Doğrusu (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹'dir (çorap-ayakkabı kuralı).

? dy
Sonlu ve eşit eleman sayılı A, B kümeleri için f: A → B birebir ise örtendir.
= doğru
> |A| farklı görüntü |B| = |A| elemanın hepsini kaplar.

? klasik
f: ℤ → ℤ, f(x) = 2x + 1 fonksiyonunun birebir olduğunu ispatlayınız; örten olmadığını gösteriniz.
= Birebir: 2a + 1 = 2b + 1 ⇒ 2a = 2b ⇒ a = b. ∎ Örten değil: f(x) her zaman tektir; 2 gibi çift bir sayı için 2x + 1 = 2 ⇒ x = 1/2 ∉ ℤ. Puanlama: birebir 5, örten olmama 5.
> Aynı formül ℝ → ℝ üzerinde birebir-örten olurdu.

? klasik
f: ℝ → ℝ, f(x) = x² fonksiyonunun birebir ve örten olmadığını karşı örneklerle gösteriniz. Tanım ve değer kümesini nasıl değiştirirseniz birebir-örten olur? Tersi nedir?
= Birebir değil: f(2) = f(−2) = 4. Örten değil: −1 için x² = −1'in gerçek çözümü yok. f: [0, ∞) → [0, ∞) alınırsa birebir-örtendir; tersi f⁻¹(x) = √x. Puanlama: karşı örnekler 3+3, düzeltme 2, ters 2.
> Fonksiyonun özellikleri formüle değil, tanım-değer kümesine de bağlıdır.

? klasik
f(x) = x + 1 ve g(x) = x² (ℝ → ℝ) için f ∘ g, g ∘ f, f ∘ f ve g ∘ g fonksiyonlarını bulunuz.
= (f ∘ g)(x) = x² + 1. (g ∘ f)(x) = (x + 1)² = x² + 2x + 1. (f ∘ f)(x) = x + 2. (g ∘ g)(x) = x⁴. Puanlama: her biri 2,5.
> f ∘ g ≠ g ∘ f: x = 1'de 2 ≠ 4.

? klasik
4 elemanlı bir A kümesinden 3 elemanlı bir B kümesine kaç örten fonksiyon olduğunu içerme-dışlama ilkesiyle hesaplayınız.
= Tüm fonksiyonlar: 3⁴ = 81. Bᵢ: i. elemanı görüntü olarak almayan fonksiyonlar, |Bᵢ| = 2⁴ = 16; |Bᵢ ∩ Bⱼ| = 1⁴ = 1; |B₁ ∩ B₂ ∩ B₃| = 0. Örten olmayan: 3 · 16 − 3 · 1 + 0 = 45. Örten: 81 − 45 = 36. Puanlama: toplam 2, tekli 3, ikili 3, sonuç 2.
> Genel formül: Σ (−1)ᵏ C(n, k) (n − k)ᵐ.

? klasik
f ve g birebir fonksiyonlar (g: A → B, f: B → C) ise f ∘ g'nin birebir olduğunu ispatlayınız.
= (f ∘ g)(a₁) = (f ∘ g)(a₂) olsun: f(g(a₁)) = f(g(a₂)). f birebir ⇒ g(a₁) = g(a₂). g birebir ⇒ a₁ = a₂. Dolayısıyla f ∘ g birebirdir. ∎ Puanlama: varsayım 2, f'nin kullanımı 4, g'nin kullanımı 4.
> Örtenlik için benzer ispat: c ∈ C için f(b) = c, g(a) = b ⇒ (f ∘ g)(a) = c.

? klasik
Python'da int(-3.7) ile math.floor(-3.7) ifadeleri neden farklı sonuç verir? Sonuçları yazınız ve hangi matematiksel fonksiyona karşılık geldiklerini belirtiniz.
= int(-3.7) = −3; sıfıra doğru keser (pozitiflerde tabana, negatiflerde tavana eşittir). math.floor(-3.7) = −4; taban fonksiyonudur. Pozitif sayılarda ikisi aynıdır: int(3.7) = math.floor(3.7) = 3. Puanlama: sonuçlar 4, açıklama 6.
> Python'da // operatörü tabana yuvarlar: -7 // 2 = −4.

? klasik
f: {1, 2, 3, 4} → {a, b, c, d}, f(1) = b, f(2) = d, f(3) = a, f(4) = c fonksiyonunun birebir-örten olduğunu gösteriniz ve f⁻¹'i yazınız. f⁻¹ ∘ f'nin ne olduğunu belirtiniz.
= Dört farklı elemanın görüntüleri b, d, a, c farklıdır (birebir) ve B'nin tüm elemanlarını kaplar (örten). f⁻¹(a) = 3, f⁻¹(b) = 1, f⁻¹(c) = 4, f⁻¹(d) = 2. f⁻¹ ∘ f = A üzerinde birim fonksiyondur: her x için f⁻¹(f(x)) = x. Puanlama: birebir-örten 4, ters 4, bileşke 2.
> Sonlu kümelerde ters, oklar ters çevrilerek bulunur.

## zor

? coktan
5 elemanlı bir kümeden 3 elemanlı bir kümeye kaç örten fonksiyon vardır?
- 60
- 243
- 125
- 90
* 150
> 3⁵ − 3 · 2⁵ + 3 · 1⁵ = 243 − 96 + 3 = 150.

? coktan
Her gerçek x için aşağıdakilerden hangisi her zaman doğrudur?
* ⌊−x⌋ = −⌈x⌉
- ⌊2x⌋ = 2⌊x⌋
- ⌈x⌉ = ⌊x⌋ + 1
- ⌊x + y⌋ = ⌊x⌋ + ⌊y⌋
- ⌈x/2⌉ = ⌊x/2⌋
> Diğerleri karşı örnekle çürür: x = 0,5 için ⌊1⌋ = 1 ≠ 0; x = 5 için ⌈5⌉ ≠ 6.

? coktan
f ∘ g birebir ise aşağıdakilerden hangisi kesinlikle doğrudur?
- f birebirdir
* g birebirdir
- f örtendir
- g örtendir
- f ve g birebir-örtendir
> g(a₁) = g(a₂) ⇒ f(g(a₁)) = f(g(a₂)) ⇒ a₁ = a₂.

? coktan
|A| = 3 ve |B| = 2 için A'dan B'ye kaç fonksiyon örten değildir?
- 6
- 8
* 2
- 0
- 4
> Toplam 2³ = 8, örten 8 − 2 = 6; örten olmayan sabit fonksiyonlar: 2.

? coktan
f: ℤ × ℤ → ℤ, f(m, n) = m + n için doğru ifade hangisidir?
- Birebir-örten
- Birebir, örten değil
- Ne birebir ne örten
* Örten, birebir değil
- Fonksiyon değil
> f(k, 0) = k (örten); f(1, 0) = f(0, 1) (birebir değil).

? coktan
n bitlik ikili dizilerden {0, 1}'e kaç fonksiyon (Boole fonksiyonu) tanımlanabilir?
- 2ⁿ
- n²
- 2n
- n!
* 2^(2ⁿ)
> Tanım kümesi 2ⁿ elemanlı, her elemana 2 seçenek.

? dy
f: A → B ve g: B → C örten ise g ∘ f örtendir.
= doğru
> c için g(b) = c, b için f(a) = b ⇒ g(f(a)) = c.

? klasik
5 elemanlı bir kümeden 3 elemanlı bir kümeye kaç örten fonksiyon olduğunu içerme-dışlama ile hesaplayınız. Bunu "5 öğrenciyi 3 projeye, her projede en az bir öğrenci olacak şekilde dağıtma" problemiyle ilişkilendiriniz.
= 3⁵ − C(3,1) · 2⁵ + C(3,2) · 1⁵ − C(3,3) · 0⁵ = 243 − 96 + 3 − 0 = 150. Her öğrenci bir projeye atanır (fonksiyon) ve hiçbir proje boş kalmaz (örten). Dolayısıyla 150 farklı dağılım vardır. Puanlama: formül 4, hesap 4, yorum 2.
> Projeler etiketlidir; etiketsiz olsaydı 150/3! = 25 (Stirling sayısı S(5, 3)).

? klasik
f: ℤ × ℤ → ℤ, f(m, n) = m + n fonksiyonunun örten olduğunu ispatlayınız; birebir olmadığını gösteriniz. Aynı soruyu g(m, n) = m² + n² için yanıtlayınız.
= f örten: her k ∈ ℤ için f(k, 0) = k. f birebir değil: f(1, 0) = f(0, 1) = 1. g örten değil: g ≥ 0 olduğundan −1 görüntü değildir (ayrıca 3 = m² + n²'nin tam sayı çözümü yoktur). g birebir değil: g(1, 0) = g(0, 1) = 1. Puanlama: f 5, g 5.
> Örtenlik için her hedef değere bir ön görüntü açıkça gösterilmelidir.

? klasik
f ∘ g birebir ise g'nin birebir olduğunu ispatlayınız. f'nin birebir olmak zorunda olmadığını bir örnekle gösteriniz.
= g(a₁) = g(a₂) ⇒ f(g(a₁)) = f(g(a₂)) ⇒ (f ∘ g)(a₁) = (f ∘ g)(a₂) ⇒ a₁ = a₂ (f ∘ g birebir). ∎ Örnek: A = {1}, B = {x, y}, C = {z}; g(1) = x, f(x) = f(y) = z. f ∘ g birebirdir (tek eleman) ama f birebir değildir. Puanlama: ispat 6, örnek 4.
> Benzer şekilde f ∘ g örten ise f örtendir.

? klasik
⌊x + n⌋ = ⌊x⌋ + n (n tam sayı) özelliğini ispatlayınız. ⌊x + y⌋ = ⌊x⌋ + ⌊y⌋ eşitliğinin genelde yanlış olduğunu gösteriniz.
= ⌊x⌋ = m olsun: m ≤ x < m + 1. n eklenirse m + n ≤ x + n < m + n + 1. m + n tam sayı olduğundan ⌊x + n⌋ = m + n = ⌊x⌋ + n. ∎ Karşı örnek: x = y = 0,5: ⌊1⌋ = 1, ⌊0,5⌋ + ⌊0,5⌋ = 0. Puanlama: ispat 6, karşı örnek 4.
> Taban fonksiyonu ispatlarında m ≤ x < m + 1 eşitsizliği temel araçtır.

? klasik
n değişkenli Boole fonksiyonlarının (f: {0, 1}ⁿ → {0, 1}) sayısını bulunuz. n = 2 için bu sayıyı hesaplayıp, bunlardan dördünü (AND, OR, XOR, sabit 0) doğruluk tablosu değerleriyle belirtiniz.
= |{0, 1}ⁿ| = 2ⁿ, her girdiye 2 çıktı ⇒ 2^(2ⁿ). n = 2: 2⁴ = 16. Girdiler (00, 01, 10, 11) sırasıyla: AND = 0001, OR = 0111, XOR = 0110, sabit 0 = 0000. Puanlama: formül 4, n = 2 değeri 2, örnekler 4.
> Lojik devreler dersinin temeli: her Boole fonksiyonu bir devreyle gerçeklenebilir.

? klasik
Bir hash tablosunda 10 anahtar 8 kovaya h: Anahtarlar → Kovalar fonksiyonuyla yerleştiriliyor. h'nin birebir olamayacağını açıklayınız. Bu durumun hangi ilkeyle ilişkili olduğunu ve en az bir kovaya en az kaç anahtar düşeceğini belirtiniz.
= 10 > 8 olduğundan 10 anahtar 8 farklı kovaya birebir eşlenemez; en az iki anahtar aynı kovaya düşer (çakışma). Bu güvercin yuvası ilkesidir. Genelleştirilmiş hâli: en az bir kovada ⌈10/8⌉ = 2 anahtar vardır. Puanlama: birebir olmama 4, ilke 3, sayı 3.
> Güvercin yuvası ilkesi 8. haftada ayrıntılı işlenecektir.
