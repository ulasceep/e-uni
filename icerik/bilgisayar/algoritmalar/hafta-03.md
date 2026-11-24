# 3. Hafta: Yineleme Bağıntıları ve Master Teoremi

## kolay

? coktan
T(n) = 2T(n/2) + Θ(n) bağıntısının çözümü nedir?
- Θ(n)
* Θ(n log n)
- Θ(n²)
- Θ(log n)
- Θ(n² log n)
> Master teoremi 2. durum; merge sort un bağıntısıdır.

? coktan
T(n) = T(n/2) + Θ(1) bağıntısının çözümü nedir?
- Θ(1)
* Θ(log n)
- Θ(n)
- Θ(n log n)
- Θ(√n)
> İkili aramanın bağıntısıdır.

? coktan
Master teoremi hangi biçimdeki bağıntılara uygulanır?
- T(n) = T(n − 1) + f(n)
* T(n) = aT(n/b) + f(n), a ≥ 1, b > 1
- T(n) = T(n − 1) + T(n − 2)
- T(n) = n·T(n − 1)
- Her bağıntıya
> Alt problem boyutunun sabit bir oranla küçüldüğü böl ve fethet bağıntıları.

? coktan
T(n) = 8T(n/2) + n² bağıntısında n^(log_b a) nedir?
- n²
* n³
- n⁸
- n log n
- n
> log₂ 8 = 3.

? coktan
Özyineleme ağacı yönteminde toplam maliyet nasıl bulunur?
- Yalnızca kökün maliyeti alınır
* Her seviyedeki düğümlerin maliyetleri toplanır ve tüm seviyeler üzerinden toplanır
- Yaprak sayısı sayılır
- Ağacın yüksekliği alınır
- En pahalı yol seçilir
> Yükseklik ve seviye maliyetleri bir seri oluşturur.

? dy
T(n) = 4T(n/2) + n bağıntısının çözümü Θ(n²) dir.
= doğru
> n^(log₂ 4) = n², f(n) = n polinom olarak küçük: 1. durum.

? dy
Master teoremi T(n) = T(n − 1) + n bağıntısını çözmek için kullanılabilir.
= yanlış
> Alt problem sabit oranla değil sabit miktarla küçülüyor; açılım ile Θ(n²) bulunur.

? klasik
T(n) = 3T(n/4) + n² bağıntısını Master teoremiyle çözünüz; hangi durumun uygulandığını ve düzenlilik koşulunu gösteriniz.
= a = 3, b = 4: n^(log₄ 3) ≈ n^0,79. f(n) = n² = Ω(n^(0,79 + ε)) (ε ≈ 1,2), yani 3. durum aday. Düzenlilik: a·f(n/b) = 3(n/4)² = (3/16)n² ≤ c·n², c = 3/16 < 1 sağlanır. Sonuç: T(n) = Θ(n²). Puanlama: a, b ve n^(log_b a) (3), durumun belirlenmesi (3), düzenlilik koşulu (2), sonuç (2).
> Kök seviyesindeki iş baskın olduğunda (3. durum) toplam maliyet köke eşittir.

## orta

? coktan
T(n) = 2T(n/2) + n² bağıntısının çözümü nedir?
- Θ(n log n)
* Θ(n²)
- Θ(n² log n)
- Θ(n³)
- Θ(n)
> n^(log₂ 2) = n, f = n² baskın: 3. durum.

? coktan
T(n) = 9T(n/3) + n² bağıntısının çözümü nedir?
- Θ(n²)
* Θ(n² log n)
- Θ(n³)
- Θ(n log n)
- Θ(n^9)
> n^(log₃ 9) = n² = f(n): 2. durum, log çarpanı eklenir.

? coktan
T(n) = 7T(n/2) + n² (Strassen) bağıntısının çözümü nedir?
- Θ(n²)
- Θ(n³)
* Θ(n^(log₂ 7)) ≈ Θ(n^2,81)
- Θ(n² log n)
- Θ(7n²)
> log₂ 7 ≈ 2,807 > 2; 1. durum.

? coktan
T(n) = T(√n) + 1 bağıntısının çözümü nedir?
- Θ(log n)
* Θ(log log n)
- Θ(√n)
- Θ(1)
- Θ(n)
> m = log n alınırsa S(m) = S(m/2) + 1 → S(m) = Θ(log m) = Θ(log log n).

? coktan
T(n) = T(n/3) + T(2n/3) + n bağıntısının çözümü nedir?
- Θ(n)
* Θ(n log n)
- Θ(n²)
- Θ(n^(log₃ 2))
- Θ(log n)
> Özyineleme ağacında her seviye en fazla n iş yapar ve derinlik log_(3/2) n dir.

? dy
T(n) = 2T(n/2) + n log n bağıntısı Master teoreminin temel üç durumundan hiçbirine uymaz; çözümü Θ(n log² n) dir.
= doğru
> f(n) = n log n, n den büyük ama polinom olarak büyük değildir; genişletilmiş 2. durum Θ(n log² n) verir.

? dy
Yerine koyma yönteminde tahmin edilen çözüm tümevarımla doğrulanır.
= doğru
> Önce çözüm tahmin edilir, sonra sabitler bulunarak tümevarımla ispatlanır.

? klasik
T(n) = 2T(n/2) + n bağıntısının Θ(n log n) olduğunu özyineleme ağacıyla gösteriniz (n ikinin kuvveti, T(1) = 1).
= Kök n maliyetindedir; 1. seviyede iki düğüm n/2: toplam n; i. seviyede 2^i düğüm n/2^i: toplam n. Derinlik log₂ n; yaprak seviyesinde n düğüm, her biri T(1) = 1: toplam n. Toplam = n·log₂ n + n = Θ(n log n). Puanlama: seviye maliyetleri (4), derinlik (3), yaprak maliyeti ve toplam (3).
> Her seviye eşit iş yaptığında (2. durum) toplam = seviye işi × seviye sayısı.

## zor

? coktan
T(n) = 2T(n/2) + n/log n bağıntısının çözümü nedir?
- Θ(n)
* Θ(n log log n)
- Θ(n log n)
- Θ(n/log n)
- Θ(n²)
> i. seviyede iş n/log(n/2^i) dir; toplam n·Σ 1/(log n − i) = n·H(log n) = Θ(n log log n). Master teoremi doğrudan uygulanamaz.

? coktan
T(n) = 2T(√n) + log n bağıntısının çözümü nedir?
- Θ(log n)
* Θ(log n · log log n)
- Θ(√n)
- Θ(log² n)
- Θ(n)
> m = log n: S(m) = 2S(m/2) + m → Θ(m log m).

? coktan
T(n) = T(n/2) + T(n/4) + n bağıntısının çözümü nedir?
* Θ(n)
- Θ(n log n)
- Θ(n²)
- Θ(log n)
- Θ(n^1,5)
> Seviye işleri n, 3n/4, 9n/16, … azalan geometrik seridir; toplam ≤ 4n.

? coktan
T(n) = 4T(n/2) + n² log n bağıntısının çözümü nedir?
- Θ(n²)
- Θ(n² log n)
* Θ(n² log² n)
- Θ(n³)
- Θ(n log n)
> n^(log₂ 4) = n², f = n² log n: genişletilmiş 2. durum (k = 1) → Θ(n² log² n).

? coktan
T(n) = 3T(n/3) + n bağıntısı için yerine koyma yöntemiyle T(n) ≤ c·n log₃ n tahmininin tümevarım adımında ne elde edilir?
* 3·c(n/3)log₃(n/3) + n = c·n log₃ n − c·n + n ≤ c·n log₃ n (c ≥ 1)
- 3·c·n + n
- c·n² + n
- c·n log n + n log n
- Tahmin yanlıştır
> log₃(n/3) = log₃ n − 1 kullanılır; c ≥ 1 için adım tamamlanır.

? dy
T(n) = aT(n/b) + f(n) bağıntısında a < 1 ise Master teoremi uygulanamaz.
= doğru
> Teorem a ≥ 1 gerektirir; a < 1 anlamlı bir böl ve fethet değildir.

? dy
T(n) = 2T(n/2) + 1 bağıntısının çözümü Θ(log n) dir.
= yanlış
> n^(log₂ 2) = n baskındır: Θ(n) (yaprak sayısı n).

? klasik
Karatsuba algoritmasının T(n) = 3T(n/2) + Θ(n) bağıntısını çözünüz ve okul usulü çarpmaya (Θ(n²)) göre kazancı yorumlayınız.
= a = 3, b = 2, n^(log₂ 3) ≈ n^1,585; f(n) = n = O(n^(1,585 − ε)): Master 1. durum → T(n) = Θ(n^(log₂ 3)) ≈ Θ(n^1,585). Okul usulü 4 alt çarpma yapar (T(n) = 4T(n/2) + n = Θ(n²)); Karatsuba bir çarpmayı toplama/çıkarmalarla kurtararak üssü 2 den 1,585 e düşürür. Örneğin n = 1024 basamak için yaklaşık 1.048.576 yerine 59.000 temel çarpma. Puanlama: Master teoreminin uygulanması (5), kazancın açıklanması (3), sayısal yorum (2).
> Pratikte küçük n için okul usulü daha hızlıdır; kütüphaneler eşik değerinden sonra Karatsuba ya geçer.
