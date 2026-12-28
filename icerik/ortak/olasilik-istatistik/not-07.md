# Normal Dağılım

Ölçüm hataları, parça boyutları, sınav notları, gürültü… Birçok küçük bağımsız etkinin toplamı olan büyüklükler **çan eğrisi**
biçiminde dağılır. **Normal dağılım** istatistiğin merkezindedir: güven aralıkları ve hipotez testlerinin çoğu ona dayanır.
Bu hafta normal dağılımın özelliklerini, **standartlaştırmayı**, **z tablosunun** kullanımını, normal değişkenlerin
**doğrusal birleşimlerini** ve **binomun normal yaklaşımını** öğreniyoruz.

## 1. Tanım ve özellikler

X ~ N(μ, σ²): f(x) = (1/(σ√(2π))) e^(−(x − μ)²/(2σ²)). {{neden: -}}
- μ'ye göre **simetrik**, ortalama = medyan = mod = μ.
- Büküm noktaları μ ± σ; σ büyüdükçe eğri yayvanlaşır.
- **Ampirik kural**: μ ± σ: %68,27; μ ± 2σ: %95,45; μ ± 3σ: %99,73.

## 2. Standart normal ve z tablosu

**Z = (X − μ)/σ ~ N(0, 1)**. Φ(z) = P(Z ≤ z) tablodan okunur. {{neden: Ortalamayı çıkarıp standart sapmaya bölerek standartlaştır ¦ }}

| z | 0,5 | 1 | 1,25 | 1,5 | 1,645 | 1,96 | 2 | 2,33 | 2,5 | 2,58 |
|---|---|---|---|---|---|---|---|---|---|---|
| Φ(z) | 0,6915 | 0,8413 | 0,8944 | 0,9332 | 0,9500 | 0,9750 | 0,9772 | 0,9901 | 0,9938 | 0,9951 |

- **Φ(−z) = 1 − Φ(z)**; P(Z > z) = 1 − Φ(z); P(a < Z < b) = Φ(b) − Φ(a). {{neden: Standart normal eğrinin sıfıra göre simetrisini kullan ¦ Tümleyen olay olasılığını birden çıkar ¦ Aralık olasılığını birikimli olasılıkların farkı olarak yaz}}
- Örnek: P(−1,2 < Z < 0,8) = 0,7881 − 0,1151 = 0,6730. {{neden: Uç noktaların Φ değerlerini tablodan okuyup çıkar}}

## 3. Uygulamalar

X ~ N(50, 10²):
- P(X < 65) = Φ(1,5) = **0,9332**. {{neden: Değeri standartlaştırıp z tablosundan karşılığını oku}}
- P(40 < X < 60) = Φ(1) − Φ(−1) = **0,6827**. {{neden: Sınırları standartlaştırıp Φ değerlerinin farkını al}}
- P(X > 72) = 1 − Φ(2,2) = **0,0139**. {{neden: Değeri standartlaştırıp sağ kuyruk için birden çıkar}}

**Tolerans**: civata çapı N(10; 0,02²) mm, şartname 9,97–10,03 ⇒ P(|Z| < 1,5) = **0,8664** (yaklaşık %13,4 hurda). {{neden:  ¦ Şartname sınırlarını standartlaştırıp aradaki olasılığı tablodan oku}}

**Ters problem (yüzdelik)**: xₚ = μ + zₚσ. {{neden: Standartlaştırma formülünden X değerini yalnız bırak}}
- N(65, 12²) sınavda en iyi %10: z₀,₉₀ = 1,2816 ⇒ x ≈ **80,4**. {{neden: Tablodan ilgili yüzdeliğe karşılık gelen z değerini oku ¦ Ters problem formülünde μ, σ ve z değerlerini yerine koy}}
- Dolum makinesi σ = 5 g; paketlerin yalnızca %2'si 500 g'ın altında kalsın: μ = 500 + 2,054·5 ≈ **510,3 g**. {{neden:  ¦ Ters normal formülünden hedef μ ortalamasını çek}}

## 4. Normal değişkenlerin doğrusal birleşimi

X ~ N(μ₁, σ₁²), Y ~ N(μ₂, σ₂²) **bağımsız** ⇒ aX + bY ~ N(aμ₁ + bμ₂, a²σ₁² + b²σ₂²).
Dikkat: **X − Y'nin varyansı da σ₁² + σ₂²**'dir.

Örnek: X ~ N(70, 9), Y ~ N(80, 16): X + Y ~ N(150, 25) ⇒ P(X + Y > 160) = 1 − Φ(2) = **0,0228**.
Y − X ~ N(10, 25) ⇒ P(Y > X) = 1 − Φ(−2) = **0,9772**. {{neden: Bağımsız normallerin ortalama ve varyanslarını topla ¦ Toplamı standartlaştırıp sağ kuyruk olasılığını tablodan oku ¦ Ortalamaları çıkar, bağımsızlık nedeniyle varyansları topla ¦ Fark değişkenini standartlaştırıp sağ kuyruk olasılığını oku}}

## 5. Binomun normal yaklaşımı

np ≥ 5 ve n(1 − p) ≥ 5 ise B(n, p) ≈ N(np, np(1 − p)). **Süreklilik düzeltmesi**: P(X ≤ k) ≈ Φ((k + 0,5 − np)/σ). {{neden:  ¦ Kesikli değeri sürekli aralığa uyarlamak için üst sınırı genişlet}}
- n = 100, p = 0,5: P(X ≤ 55) ≈ Φ(5,5/5) = Φ(1,1) = **0,8643** (kesin değer 0,8644). {{neden: Süreklilik düzeltmesiyle standartlaştırıp z tablosundan oku}}
- n = 50, p = 0,2 (μ = 10, σ = √8): P(X ≥ 15) ≈ 1 − Φ(4,5/2,828) ≈ 0,0558 (kesin 0,0607). {{neden: Süreklilik düzeltmesi uygulayıp sağ kuyruk olasılığını tablodan oku}}

- **Chebyshev**: her dağılımda P(|X − μ| ≥ kσ) ≤ 1/k². {{neden: -}}

## Sınavda nasıl çıkar?

- Standartlaştırıp z tablosundan olasılık; aralık, kuyruk ve tolerans soruları.
- Ters problem: yüzdelik, kesme puanı, gereken μ veya σ.
- Bağımsız normallerin toplamı/farkı.
- Binomun normal yaklaşımı (süreklilik düzeltmesiyle).
