# Taylor ve Maclaurin Serileri

Hesap makinesi sin(0,2)'yi nasıl hesaplar? Karmaşık fonksiyonları **polinomlarla** yaklaşık ifade ederek. Bu hafta bir fonksiyonun
**Taylor serisini**, en önemli **Maclaurin açılımlarını**, **Taylor polinomlarıyla yaklaşık hesabı**, **kalan terimiyle hata tahminini**
ve serilerle **limit ve integral** hesabını öğreniyoruz.

## 1. Tanım

f, x = a'da her mertebeden türevlenebilir ise **Taylor serisi**:

f(x) = Σ (n ≥ 0) f⁽ⁿ⁾(a)/n! · (x − a)ⁿ = f(a) + f'(a)(x − a) + f''(a)/2! (x − a)² + … {{neden: -}}

a = 0 ise **Maclaurin serisi**. Bir fonksiyonun kuvvet serisi gösterimi varsa **tektir** ve Taylor serisidir: cₙ = f⁽ⁿ⁾(a)/n!.

**Sonuç**: serinin katsayısından türev bulunur. f(x) = x³e^(x²) = Σ x²ⁿ⁺³/n! ⇒ x⁹ katsayısı (n = 3) 1/6 ⇒ f⁽⁹⁾(0) = 9!/6 = **60.480**. {{neden: Üstel fonksiyonun Maclaurin serisinde değişken değiştirip çarp ¦ İstenen kuvveti veren n değerini bulup katsayıyı oku ¦ Katsayıyı Taylor serisi genel katsayısıyla eşleştirip türevi çek}}

## 2. Temel Maclaurin serileri

| Fonksiyon | Seri | Aralık |
|---|---|---|
| eˣ | Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + … | ℝ |
| sin x | Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1)! = x − x³/3! + x⁵/5! − … | ℝ |
| cos x | Σ (−1)ⁿ x²ⁿ/(2n)! = 1 − x²/2! + x⁴/4! − … | ℝ |
| 1/(1 − x) | Σ xⁿ | (−1, 1) |
| ln(1 + x) | Σ (−1)ⁿ⁺¹ xⁿ/n | (−1, 1] |
| arctan x | Σ (−1)ⁿ x²ⁿ⁺¹/(2n + 1) | [−1, 1] |
| (1 + x)ᵏ | Σ C(k, n) xⁿ = 1 + kx + k(k − 1)/2! x² + … | (−1, 1) (binom serisi) |

**Binom katsayısı**: C(k, n) = k(k − 1)…(k − n + 1)/n!. √(1 + x) = 1 + x/2 − x²/8 + x³/16 − …; 1/√(1 − x) = 1 + x/2 + 3x²/8 + 5x³/16 + … {{neden:  ¦ Karekök üssü için binom serisi açılımını yaz ¦ Negatif karekök üssü ve işaret değişimiyle binom serisini yaz}}

**Yeni seriler yerine koyma, çarpma, türev ve integralle elde edilir**:
- e^(−x²) = 1 − x² + x⁴/2 − x⁶/6 + … {{neden: Üstel fonksiyonun Maclaurin serisinde değişkeni değiştirerek açılımı yaz}}
- cos 2x = 1 − 2x² + 2x⁴/3 − … {{neden: Kosinüsün Maclaurin serisinde değişkeni değiştirerek açılımı yaz}}
- x²eˣ = x² + x³ + x⁴/2 + x⁵/6 + … {{neden: Üstel fonksiyonun Maclaurin serisini terim terim x karesiyle çarp}}
- sin²x = (1 − cos 2x)/2 = x² − x⁴/3 + 2x⁶/45 − … {{neden: Yarım açı özdeşliğini yazıp kosinüsün Maclaurin serisini yerine koy}}
- eˣ sin x = x + x² + x³/3 + … (çarpım)

**Sayısal seri toplamları**: Σ 1/n! = e; Σ (−1)ⁿ π²ⁿ/(2n)! = cos π = −1; Σ (−1)ⁿ/(2n + 1)! = sin 1. {{neden: Üstel fonksiyonun Maclaurin serisinde x yerine bir koy ¦ Kosinüsün Maclaurin serisinde x yerine π koy ¦ Sinüsün Maclaurin serisinde x yerine bir koy}}

## 3. Taylor polinomları ve yaklaşık hesap

n. dereceden Taylor polinomu Tₙ(x) = Σ (k ≤ n) f⁽ᵏ⁾(a)/k! (x − a)ᵏ. T₁ teğet doğrusu (doğrusal yaklaşım), T₂ ikinci dereceden yaklaşımdır.

**Örnek**: √x, a = 4: T₂(x) = 2 + (x − 4)/4 − (x − 4)²/64. √4,1 ≈ 2 + 0,025 − 0,00015625 = **2,0248438** (gerçek 2,0248457). {{neden: Merkez noktada ilk iki türevi alıp Taylor polinomunu kur ¦ İstenen noktayı ikinci derece Taylor polinomunda yerine koy}}

**Taylor kalan terimi (Lagrange)**: Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹ (c, a ile x arasında). |f⁽ⁿ⁺¹⁾| ≤ M ise {{neden: -}}

**|Rₙ(x)| ≤ M |x − a|ⁿ⁺¹/(n + 1)!** {{neden: Lagrange kalan teriminde türevi üst sınır M ile değiştir}}

- √4,1 için f''' = (3/8)x^(−5/2) ≤ (3/8) · 4^(−5/2) = 3/256 ⇒ |R₂| ≤ (3/256)(0,1)³/6 ≈ 1,95 · 10⁻⁶. {{neden: Üçüncü türevi alıp aralıktaki en büyük değerini üst sınır seç ¦ Üst sınırı ve uzaklığı Taylor hata eşitsizliğinde yerine koy}}
- e'yi 10⁻⁴ hatayla: |Rₙ(1)| ≤ e/(n + 1)! < 3/(n + 1)! < 10⁻⁴ ⇒ (n + 1)! > 30.000 ⇒ 8! = 40.320 ⇒ **n = 7**. {{neden: Lagrange hata sınırını kurup e yerine tam sayı üst sınır al ¦ Eşitsizlikte faktöriyeli yalnız bırak ¦ Eşitsizliği sağlayan en küçük faktöriyeli dene ¦ Faktöriyel indeksinden gereken derece n değerini belirle}}
- Alterne serilerde (sin, cos) hata ilk atılan terimle de sınırlanabilir: sin 0,2 ≈ 0,2 − 0,2³/6 = 0,198667, hata ≤ 0,2⁵/120 ≈ 2,7 · 10⁻⁶.

## 4. Serilerle limit hesabı

Belirsizliklerde paydaki ve paydadaki ilk sıfır olmayan terimlere bakılır:
- (sin x − x)/x³ = (−x³/6 + …)/x³ → **−1/6** {{neden: Sinüsün Maclaurin açılımını yazıp payı sadeleştirerek limit al}}
- (eˣ − 1 − x)/x² → 1/2; (ln(1 + x) − x)/x² → −1/2; (tan x − x)/x³ → 1/3
- (e^(x²) − cos x)/x² = ((1 + x² + …) − (1 − x²/2 + …))/x² → **3/2** {{neden: İki fonksiyonun Maclaurin açılımlarını yazıp payı sadeleştirerek limit al}}
- (x − sin x)/(x − tan x) = (x³/6)/(−x³/3) → −1/2 {{neden: Sinüs ve tanjantın Maclaurin açılımlarını yazıp baş terimleri oranla}}

## 5. Serilerle integral

∫₀¹ (sin x)/x dx = ∫₀¹ (1 − x²/3! + x⁴/5! − …) dx = 1 − 1/18 + 1/600 − … ≈ 0,94611 (hata ≤ 1/(7 · 7!) ≈ 2,8 · 10⁻⁵; gerçek 0,946083). {{neden: Sinüsün Maclaurin serisini x ile bölüp terim terim integral al}}

## Sınavda nasıl çıkar?

- Tanımdan Taylor serisi (türevleri hesaplayarak), ilk birkaç terim.
- Temel serilerden yerine koyma/türev/integral ile yeni seriler; f⁽ⁿ⁾(0) bulma.
- Taylor polinomuyla yaklaşık değer ve Lagrange hata sınırı; istenen doğruluk için derece.
- Serilerle limit ve belirli integral.
