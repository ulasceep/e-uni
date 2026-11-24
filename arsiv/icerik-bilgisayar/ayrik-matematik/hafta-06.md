# 6. Hafta: Fonksiyonlar

## kolay

? coktan
f: A → B fonksiyonunda A kümesine ne ad verilir?
* Tanım kümesi
- Değer kümesi
- Görüntü kümesi
- Ters küme
- Kuvvet kümesi
> A tanım kümesi, B değer kümesidir; f(A) görüntü kümesidir.

? coktan
f(x) = 2x + 3 ise f(4) kaçtır?
- 8
* 11
- 14
- 7
- 10
> 2 · 4 + 3 = 11.

? coktan
Farklı elemanları farklı elemanlara götüren fonksiyona ne ad verilir?
* Bire bir (injective)
- Örten (surjective)
- Sabit
- Birim
- Ters
> f(a) = f(b) ⇒ a = b.

? coktan
Değer kümesindeki her elemanın en az bir ön görüntüsü olan fonksiyona ne denir?
- Bire bir
* Örten
- Sabit
- Kısmi
- Artan
> Görüntü kümesi değer kümesine eşittir.

? coktan
⌊3,7⌋ ve ⌈3,2⌉ değerleri nedir?
- 4 ve 3
* 3 ve 4
- 3 ve 3
- 4 ve 4
- 3,7 ve 3,2
> Taban fonksiyonu aşağı, tavan fonksiyonu yukarı yuvarlar.

? dy
Birebir ve örten (bijektif) bir fonksiyonun tersi de bir fonksiyondur.
= doğru
> Her değerin tam bir ön görüntüsü olduğundan ters tanımlıdır.

? dy
f: ℤ → ℤ, f(x) = x² fonksiyonu bire birdir.
= yanlış
> f(2) = f(−2) = 4.

? klasik
f: ℝ → ℝ, f(x) = 3x − 5 fonksiyonunun birebir ve örten olduğunu gösteriniz ve tersini bulunuz.
= Bire bir: f(a) = f(b) ⇒ 3a − 5 = 3b − 5 ⇒ a = b. Örten: her y için x = (y + 5)/3 alınırsa f(x) = y olur. Ters: y = 3x − 5 ⇒ x = (y + 5)/3, yani f⁻¹(x) = (x + 5)/3. Puanlama: bire bir ispatı (3), örtenlik ispatı (3), ters fonksiyon (4).
> f(f⁻¹(x)) = x kontrolüyle sonuç doğrulanabilir.

## orta

? coktan
f(x) = x + 1 ve g(x) = 2x ise (f ∘ g)(3) kaçtır?
- 8
* 7
- 6
- 9
- 4
> (f ∘ g)(3) = f(g(3)) = f(6) = 7.

? coktan
Önceki sorudaki fonksiyonlar için (g ∘ f)(3) kaçtır?
- 7
* 8
- 6
- 9
- 4
> g(f(3)) = g(4) = 8; bileşke genelde değişmeli değildir.

? coktan
|A| = 3, |B| = 4 ise A dan B ye kaç farklı fonksiyon tanımlanabilir?
- 12
- 7
- 81
* 64
- 24
> Her A elemanı için 4 seçenek: 4³ = 64.

? coktan
|A| = 3, |B| = 4 ise A dan B ye kaç bire bir fonksiyon vardır?
- 64
* 24
- 12
- 4
- 81
> 4 · 3 · 2 = 24 (sıralı seçim).

? coktan
f: ℕ → ℕ, f(n) = n + 1 fonksiyonu için hangisi doğrudur? (ℕ = {0, 1, 2, …})
* Bire birdir ama örten değildir
- Örtendir ama bire bir değildir
- Hem bire bir hem örtendir
- Ne bire bir ne örtendir
- Fonksiyon değildir
> 0 ın ön görüntüsü yoktur; farklı n ler farklı değerlere gider.

? dy
f ve g bire bir ise f ∘ g de bire birdir.
= doğru
> f(g(a)) = f(g(b)) ⇒ g(a) = g(b) ⇒ a = b.

? dy
|A| > |B| olan sonlu kümeler için A dan B ye bire bir fonksiyon tanımlanabilir.
= yanlış
> Güvercin yuvası ilkesi gereği en az iki eleman aynı değere gider.

? klasik
f: ℤ → ℤ, f(x) = ⌊x/2⌋ fonksiyonunun bire bir ve örten olup olmadığını gerekçesiyle belirleyiniz.
= Bire bir değildir: f(2) = 1 ve f(3) = ⌊1,5⌋ = 1; farklı girdiler aynı değeri verir. Örtendir: her y ∈ ℤ için x = 2y alınırsa f(2y) = y. Puanlama: bire bir olmamanın karşı örnekle gösterilmesi (5), örtenliğin genel x seçimiyle gösterilmesi (5).
> Örtenlik için genel bir ön görüntü formülü vermek gerekir; birkaç örnek yetmez.

## zor

? coktan
|A| = 4, |B| = 2 ise A dan B ye kaç örten fonksiyon vardır?
- 16
* 14
- 8
- 12
- 6
> Toplam 2⁴ = 16 fonksiyondan tek bir elemana giden 2 sabit fonksiyon çıkarılır: 14.

? coktan
f: A → B ve g: B → C için g ∘ f örten ise hangisi kesinlikle doğrudur?
- f örtendir
* g örtendir
- f bire birdir
- g bire birdir
- f ve g ikisi de bijektiftir
> C deki her eleman g(f(a)) biçimindedir, dolayısıyla g nin görüntüsündedir.

? coktan
Sonlu ve eşit büyüklükteki A ve B kümeleri için f: A → B hakkında hangisi doğrudur?
- Bire bir olması örten olmasını gerektirmez
* f bire bir ise örtendir ve örten ise bire birdir
- f her zaman bijektiftir
- f hiçbir zaman bijektif olamaz
- f nin tersi her zaman vardır
> |A| = |B| sonlu iken bire birlik ve örtenlik birbirine denktir.

? coktan
Σ_{k=1}^{10} ⌊k/3⌋ toplamı kaçtır?
- 10
* 15
- 18
- 12
- 20
> 0+0+1+1+1+2+2+2+3+3 = 15.

? coktan
f: ℝ → ℝ, f(x) = x³ − x fonksiyonu için hangisi doğrudur?
- Bire bir ve örtendir
* Örtendir ama bire bir değildir
- Bire birdir ama örten değildir
- Ne bire bir ne örtendir
- Fonksiyon değildir
> f(0) = f(1) = f(−1) = 0; tek dereceli polinom olduğundan tüm gerçel değerleri alır.

? dy
Tam sayılardan doğal sayılara birebir ve örten bir fonksiyon vardır.
= doğru
> Örneğin 0 → 0, 1 → 1, −1 → 2, 2 → 3, −2 → 4 … ; ℤ sayılabilirdir.

? dy
Her n tam sayısı için ⌈n/2⌉ + ⌊n/2⌋ = n dir.
= doğru
> n çiftse iki terim de n/2; tekse (n+1)/2 + (n−1)/2 = n.

? klasik
f: A → B ve g: B → C fonksiyonları için, g ∘ f bire bir ise f nin bire bir olduğunu ispatlayınız. g nin bire bir olmak zorunda olmadığını bir örnekle gösteriniz.
= İspat: f(a₁) = f(a₂) olsun. O zaman g(f(a₁)) = g(f(a₂)), yani (g ∘ f)(a₁) = (g ∘ f)(a₂). g ∘ f bire bir olduğundan a₁ = a₂. Dolayısıyla f bire birdir. Örnek: A = {1}, B = {x, y}, C = {z}; f(1) = x, g(x) = g(y) = z. g ∘ f tek elemanlı kümeden olduğu için bire birdir ama g(x) = g(y) olduğundan g bire bir değildir. Puanlama: ispat (6), karşı örnek (4).
> Benzer şekilde g ∘ f örten ise g örtendir ama f örten olmak zorunda değildir.
