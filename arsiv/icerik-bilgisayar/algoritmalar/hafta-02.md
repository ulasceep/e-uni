# 2. Hafta: Asimptotik Notasyon

## kolay

? coktan
f(n) = O(g(n)) tanımı hangisidir?
* n ≥ n₀ için 0 ≤ f(n) ≤ c·g(n) olacak şekilde pozitif c ve n₀ sabitleri vardır
- Her n için f(n) = g(n)
- f(n) ≥ c·g(n)
- f(n)/g(n) → 0
- f(n) = g(n) + c
> O bir asimptotik üst sınırdır.

? coktan
f(n) = Ω(g(n)) ne anlama gelir?
- f, g den asimptotik olarak küçüktür
* f, g nin sabit katından asimptotik olarak büyük veya eşittir (alt sınır)
- f ve g eşittir
- f sabittir
- g, f nin türevidir
> n ≥ n₀ için f(n) ≥ c·g(n).

? coktan
f(n) = 5n³ + 2n² + 100 için en sıkı asimptotik ifade hangisidir?
- O(n²)
* Θ(n³)
- Θ(n⁵)
- Ω(n⁴)
- Θ(100)
> Baskın terim n³ tür.

? coktan
Aşağıdaki fonksiyonlardan hangisi en hızlı büyür?
- n³
- 2ⁿ
* n!
- n log n
- 10ⁿ⁰⁰
> n! her sabit c için cⁿ den hızlı büyür.

? coktan
log₂ n ile log₁₀ n arasındaki asimptotik ilişki nedir?
- log₂ n = o(log₁₀ n)
* log₂ n = Θ(log₁₀ n)
- log₂ n = ω(log₁₀ n)
- Karşılaştırılamaz
- log₂ n = Θ(n)
> log₂ n = log₁₀ n / log₁₀ 2; sadece sabit çarpan farkı vardır.

? dy
n² = O(n³) doğrudur.
= doğru
> O üst sınırdır; sıkı olmak zorunda değildir.

? dy
2ⁿ⁺¹ = O(2ⁿ) yanlıştır.
= yanlış
> 2ⁿ⁺¹ = 2·2ⁿ; c = 2 ile O(2ⁿ) dir.

? klasik
3n² + 10n = Θ(n²) olduğunu tanımı kullanarak (c₁, c₂, n₀ sabitlerini bularak) ispatlayınız.
= Üst sınır: n ≥ 10 için 10n ≤ n², dolayısıyla 3n² + 10n ≤ 4n²; c₂ = 4. Alt sınır: her n ≥ 1 için 3n² + 10n ≥ 3n²; c₁ = 3. n₀ = 10 alınırsa n ≥ 10 için 3n² ≤ 3n² + 10n ≤ 4n². Dolayısıyla Θ(n²). Puanlama: üst sınır ve c₂ (4), alt sınır ve c₁ (3), n₀ seçimi ve sonuç (3).
> Farklı geçerli sabitler (ör. c₂ = 13, n₀ = 1) de tam puan alır.

## orta

? coktan
Aşağıdaki fonksiyonların artan büyüme sırası hangisidir? A = n log n, B = n^1,5, C = 2^(log₂ n), D = log² n
* D, C, A, B
- D, A, C, B
- C, D, A, B
- D, C, B, A
- A, B, C, D
> 2^(log₂ n) = n; sıra: log² n < n < n log n < n^1,5.

? coktan
f(n) = o(g(n)) (küçük o) ne demektir?
- f ve g aynı hızda büyür
* lim f(n)/g(n) = 0; f, g den kesinlikle daha yavaş büyür
- f, g den hızlı büyür
- f(n) ≤ g(n) her n için
- f sabittir
> Örneğin n = o(n²) ama n² ≠ o(n²).

? coktan
Aşağıdakilerden hangisi YANLIŞTIR?
- n = O(n log n)
- log n = O(√n)
- n¹⁰⁰ = O(2ⁿ)
* 3ⁿ = O(2ⁿ)
- log(n!) = Θ(n log n)
> 3ⁿ/2ⁿ = 1,5ⁿ → ∞; 3ⁿ, O(2ⁿ) değildir.

? coktan
Limit yöntemine göre lim_{n→∞} f(n)/g(n) = c (0 < c < ∞) ise hangisi doğrudur?
- f = o(g)
* f = Θ(g)
- f = ω(g)
- f ve g ilişkisizdir
- f = O(1)
> Sonlu ve pozitif bir limit iki fonksiyonun aynı hızda büyüdüğünü gösterir.

? coktan
f(n) = Θ(g(n)) ve g(n) = Θ(h(n)) ise ne söylenebilir?
* f(n) = Θ(h(n)) (geçişme)
- f(n) = o(h(n))
- f(n) = ω(h(n))
- Hiçbir şey söylenemez
- f(n) = h(n)
> O, Ω ve Θ geçişlidir.

? dy
max(f(n), g(n)) = Θ(f(n) + g(n)) dir (f, g negatif olmayan fonksiyonlar).
= doğru
> max ≤ toplam ≤ 2·max.

? dy
f(n) = O(g(n)) ise 2^f(n) = O(2^g(n)) dir.
= yanlış
> Karşı örnek: f(n) = 2n, g(n) = n. 2^(2n) = 4ⁿ, O(2ⁿ) değildir.

? klasik
n^(1/2) ile (log n)³ fonksiyonlarını limit yöntemiyle karşılaştırınız; hangisinin daha hızlı büyüdüğünü gösteriniz.
= lim (log n)³ / n^(1/2) limiti incelenir. Her k > 0 için (log n)^a = o(n^k) olduğu bilinen bir sonuçtur; L'Hôpital kuralı üç kez uygulanabilir: türevler (log n)³ için 3(log n)²/n, n^(1/2) için (1/2)n^(−1/2); oran 6(log n)²/n^(1/2) olur; işlem tekrarlanınca 48/(n^(1/2)) → 0 a ulaşılır (doğal logaritma ile). Sonuç: (log n)³ = o(n^(1/2)); karekök daha hızlı büyür. Puanlama: limit kurulumu (3), L'Hôpital veya bilinen sonucun doğru uygulanması (5), sonuç (2).
> Polilogaritmik fonksiyonlar her pozitif üslü polinomdan yavaş büyür.

## zor

? coktan
Aşağıdaki fonksiyonların artan büyüme sırası hangisidir? A = n^(log n), B = 2ⁿ, C = n!, D = n¹⁰
* D, A, B, C
- D, B, A, C
- A, D, B, C
- D, A, C, B
- D, C, A, B
> log A = log² n, log B = n, log C ≈ n log n, log D = 10 log n.

? coktan
√n ile n^(sin n) (ikisi de n > 1) arasındaki asimptotik ilişki nedir?
- √n = O(n^(sin n))
- √n = Ω(n^(sin n))
- √n = Θ(n^(sin n))
* Ne O ne Ω ilişkisi vardır (karşılaştırılamaz)
- n^(sin n) = o(√n)
> sin n, −1 ile 1 arasında salınır; n^(sin n) bazen n ye, bazen 1/n ye yaklaşır.

? coktan
Σ_{i=1}^{n} 1/i (harmonik toplam) için asimptotik ifade hangisidir?
- Θ(1)
* Θ(log n)
- Θ(n)
- Θ(√n)
- Θ(n log n)
> Hₙ = ln n + γ + o(1).

? coktan
Σ_{i=1}^{n} i^k (k sabit, k ≥ 0) toplamı için asimptotik ifade hangisidir?
- Θ(n^k)
* Θ(n^(k+1))
- Θ(n^(2k))
- Θ(k·n)
- Θ(2ⁿ)
> Toplam, ∫₀ⁿ x^k dx = n^(k+1)/(k+1) ile sınırlanır.

? coktan
f(n) = n log n + n²/log n için Θ ifadesi nedir?
- Θ(n log n)
* Θ(n²/log n)
- Θ(n²)
- Θ(n)
- Θ(n² log n)
> n²/log n, n log n den hızlı büyür (oranları n/log² n → ∞).

? dy
log(n!) ve log(nⁿ) aynı asimptotik sınıftadır.
= doğru
> İkisi de Θ(n log n) dir.

? dy
Her f ve g için ya f = O(g) ya da f = Ω(g) dir.
= yanlış
> Salınan fonksiyonlar (ör. n ve n^(1+sin n)) karşılaştırılamaz.

? klasik
n! = o(nⁿ) ve n! = ω(2ⁿ) olduğunu gösteriniz.
= (1) n!/nⁿ = (1/n)(2/n)…(n/n) ≤ 1/n → 0; dolayısıyla n! = o(nⁿ). (2) n ≥ 4 için n!/2ⁿ = (1·2·3)/8 · (4/2)(5/2)…(n/2) ≥ (6/8)·2^(n−3) → ∞; dolayısıyla n! = ω(2ⁿ). (Stirling: n! ≈ √(2πn)(n/e)ⁿ ile de gösterilebilir.) Puanlama: birinci limit (5), ikinci limit (5).
> İlk sonuç n!'in nⁿ'e göre yavaş, ikincisi 2ⁿ'e göre hızlı büyüdüğünü gösterir.
