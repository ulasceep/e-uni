# 10. Hafta: Nokta Kestirimi

## kolay

? coktan
E[θ̂] = θ ise θ̂ için ne söylenir?
- Tutarlıdır
* Yansızdır
- Etkindir
- En çok olabilirlik tahmin edicisidir
- Yeterlidir
> Yansızlığın tanımı.

? coktan
σ² için yansız tahmin edici hangisidir?
- Σ(xᵢ − x̄)²/n
* Σ(xᵢ − x̄)²/(n − 1)
- Σxᵢ²/n
- (Σ(xᵢ − x̄))²/n
- Σ|xᵢ − x̄|/n
> S².

? coktan
Poisson(λ) için λ'nın en çok olabilirlik tahmin edicisi nedir?
- 1/x̄
* x̄
- s²
- max xᵢ
- x̄²
> dℓ/dλ = 0 ⇒ λ̂ = x̄.

? coktan
Üstel(λ) için λ'nın EÇO tahmin edicisi nedir?
- x̄
* 1/x̄
- ln x̄
- s
- n x̄
> ℓ = n ln λ − λΣxᵢ.

? coktan
Ortalama kare hata OKH(θ̂) neye eşittir?
- Var(θ̂)
- Yan²
* Var(θ̂) + Yan²
- Var(θ̂) − Yan²
- √Var(θ̂)
> Ayrışım formülü.

? dy
X̄, anakütle ortalaması μ için yansız bir tahmin edicidir.
= doğru
> E[X̄] = μ.

? klasik
Tahmin edici ile tahmin arasındaki farkı açıklayınız. 12,1; 11,8; 12,4; 12,0; 11,7; 12,3; 12,2; 11,5 verisinden μ, σ² (yansız) ve σ için nokta tahminlerini veriniz.
= Tahmin edici örneklemin fonksiyonudur (rastgele değişken, ör. X̄); tahmin, verilere uygulanınca elde edilen sayıdır. x̄ = 96/8 = 12,0. Sapma kareleri: 0,01; 0,04; 0,16; 0; 0,09; 0,09; 0,04; 0,25 ⇒ 0,68 ⇒ s² = 0,68/7 ≈ 0,0971, s ≈ 0,312. Puanlama: kavramlar 3, x̄ 2, s² 4, s 1.
> s, σ için yansız değildir (E[S] < σ) ama yaygın olarak kullanılır.

? klasik
Bir Bernoulli(p) denemesinde 20 parçadan 3'ü kusurlu bulundu. p'nin en çok olabilirlik tahminini türetiniz ve hesaplayınız.
= L(p) = p^Σx (1 − p)^(n−Σx). ℓ = Σx ln p + (n − Σx)ln(1 − p). dℓ/dp = Σx/p − (n − Σx)/(1 − p) = 0 ⇒ p̂ = Σx/n = x̄. Sayısal: p̂ = 3/20 = 0,15. Puanlama: L ve ℓ 3, türev 4, sonuç 3.
> İkinci türev negatif olduğundan maksimumdur.

? klasik
Bir çağrı merkezinde 10 farklı dakikada gelen çağrı sayıları: 0, 1, 1, 2, 0, 3, 1, 2, 1, 0. Poisson modeli varsayarak λ'nın EÇO tahminini bulunuz ve bir dakikada hiç çağrı gelmeme olasılığını tahmin ediniz.
= λ̂ = x̄ = 11/10 = 1,1. Değişmezlik ⇒ P(X = 0) = e^(−λ)'nın EÇO'su e^(−1,1) ≈ 0,333. Puanlama: λ̂ 5, olasılık 5.
> Verideki gözlenen sıfır oranı 3/10 = 0,3, tahminle uyumludur.

? klasik
Elektronik bileşen ömürleri (bin saat): 2,1; 3,4; 1,2; 4,8; 2,5; 0,9; 3,1. Üstel model varsayarak λ'yı en çok olabilirlik yöntemiyle tahmin ediniz; ortalama ömrün ve P(T > 3)'ün tahminini veriniz.
= Σx = 18, n = 7 ⇒ λ̂ = 7/18 ≈ 0,389 (bin saatte). Ortalama ömür 1/λ̂ = x̄ ≈ 2,571 bin saat. P(T > 3) tahmini e^(−3·7/18) = e^(−1,167) ≈ 0,311. Puanlama: λ̂ 4, ortalama 3, olasılık 3.
> EÇO değişmezliği sayesinde fonksiyonların tahmini doğrudan yerine koymayla bulunur.

? klasik
Momentler yönteminin mantığını açıklayınız ve U(0, θ) için θ̂'yı bulunuz. 1,2; 3,7; 2,5; 4,1; 0,8 verisi için tahmini hesaplayınız.
= Mantık: örneklem momentlerini (x̄, Σx²/n …) karşılık gelen anakütle momentlerine eşitleyip parametreleri çözmek. U(0, θ): E[X] = θ/2 ⇒ x̄ = θ/2 ⇒ θ̂ = 2x̄. x̄ = 12,3/5 = 2,46 ⇒ θ̂ = 4,92. Puanlama: mantık 3, türetme 4, sayısal 3.
> En büyük gözlem 4,1 < 4,92: tahmin veriyle tutarlıdır.

? klasik
X₁, …, Xₙ bağımsız, ortalaması μ ve varyansı σ². T₁ = X̄ ve T₂ = (X₁ + Xₙ)/2 tahmin edicilerinin yansız olduğunu gösteriniz ve hangisinin daha etkin olduğunu belirleyiniz.
= E[T₁] = μ. E[T₂] = (μ + μ)/2 = μ ⇒ ikisi de yansız. Var(T₁) = σ²/n, Var(T₂) = (σ² + σ²)/4 = σ²/2. n > 2 için σ²/n < σ²/2 ⇒ T₁ daha etkindir (n = 2'de eşitler). Puanlama: yansızlık 4, varyanslar 4, karşılaştırma 2.
> T₂ verinin çoğunu kullanmadığı için bilgi kaybeder.

## orta

? coktan
U(0, θ) için θ'nın en çok olabilirlik tahmin edicisi nedir?
- 2x̄
* max xᵢ
- min xᵢ
- x̄
- max xᵢ − min xᵢ
> L = θ⁻ⁿ, θ ≥ max xᵢ için azalan.

? coktan
Normal dağılımda σ²'nin EÇO tahmin edicisi nedir?
- S²
* Σ(xᵢ − x̄)²/n
- Σ(xᵢ − μ)²/(n − 1)
- s
- (max − min)²/4
> n'e bölünür; yanlıdır.

? coktan
σ̂² = Σ(xᵢ − x̄)²/n için E[σ̂²] nedir?
- σ²
* (n − 1)σ²/n
- nσ²/(n − 1)
- σ²/n
- σ
> ((n − 1)/n)S².

? coktan
Geometrik(p) (ilk başarıya kadar deneme sayısı) verisi 3, 1, 4, 2, 5 için p'nin EÇO tahmini nedir?
- 3
* 1/3
- 0,2
- 0,5
- 15
> p̂ = 1/x̄.

? coktan
Var(T) = 0 olan bir tahmin edici için OKH neye eşittir?
- 0
* Yan²
- Var(θ)
- 1
- θ²
> OKH = Var + Yan².

? dy
Yanlı bir tahmin edici, bazı durumlarda yansız bir tahmin ediciden daha küçük ortalama kare hataya sahip olabilir.
= doğru
> Varyansı yeterince küçükse.

? klasik
Üstel dağılım için λ'nın en çok olabilirlik tahmin edicisini türetiniz (adımları gösteriniz).
= L(λ) = Π λe^(−λxᵢ) = λⁿ e^(−λΣxᵢ). ℓ(λ) = n ln λ − λΣxᵢ. dℓ/dλ = n/λ − Σxᵢ = 0 ⇒ λ̂ = n/Σxᵢ = 1/x̄. d²ℓ/dλ² = −n/λ² < 0 ⇒ maksimum. Puanlama: L 3, ℓ 2, türev 3, maksimum kontrolü 2.
> Logaritma, çarpımı toplama çevirerek türevi kolaylaştırır.

? klasik
U(0, θ) için en çok olabilirlik tahmin edicisinin max xᵢ olduğunu gösteriniz. Neden türev sıfıra eşitlenerek bulunamaz? 1,2; 3,7; 2,5; 4,1; 0,8 için tahmini moment tahminiyle karşılaştırınız.
= f(x; θ) = 1/θ (0 ≤ x ≤ θ). L(θ) = θ⁻ⁿ, eğer θ ≥ max xᵢ; aksi hâlde 0 (bir gözlem θ'yı aşamaz). θ⁻ⁿ θ'nın azalan fonksiyonu ⇒ izin verilen en küçük θ seçilir: θ̂ = max xᵢ. dL/dθ = −nθ⁻ⁿ⁻¹ hiç sıfır olmaz; maksimum sınırda. Veri: EÇO 4,1; moment 4,92. Puanlama: L 3, argüman 4, karşılaştırma 3.
> max xᵢ yanlıdır (E = nθ/(n + 1)); (n + 1)/n·max xᵢ yansız hâlidir: 4,92.

? klasik
S² = Σ(xᵢ − x̄)²/(n − 1)'in σ² için yansız olduğunu ispatlayınız (Σ(xᵢ − x̄)² = Σxᵢ² − n x̄² ve E[X̄²] = σ²/n + μ² kullanılabilir).
= E[Σ(Xᵢ − X̄)²] = ΣE[Xᵢ²] − nE[X̄²] = n(σ² + μ²) − n(σ²/n + μ²) = nσ² − σ² = (n − 1)σ². ⇒ E[S²] = (n − 1)σ²/(n − 1) = σ². Puanlama: özdeşlik 2, E[Xᵢ²] 2, E[X̄²] 2, sonuç 4.
> Bir serbestlik derecesi x̄'yi tahmin etmeye "harcanır".

? klasik
Geometrik dağılım P(X = k) = (1 − p)ᵏ⁻¹p için p'nin EÇO tahmin edicisini türetiniz; 3, 1, 4, 2, 5 verisi için hesaplayınız.
= L(p) = pⁿ(1 − p)^(Σxᵢ − n). ℓ = n ln p + (Σxᵢ − n)ln(1 − p). dℓ/dp = n/p − (Σxᵢ − n)/(1 − p) = 0 ⇒ n(1 − p) = p(Σxᵢ − n) ⇒ p̂ = n/Σxᵢ = 1/x̄. Veri: x̄ = 3 ⇒ p̂ = 1/3. Puanlama: L/ℓ 4, türev 4, sayısal 2.
> E[X] = 1/p olduğundan momentler yöntemi de aynı sonucu verir.

? klasik
Normal(μ, σ²) için μ ve σ²'nin EÇO tahmin edicilerini türetiniz. σ̂² neden yanlıdır?
= ℓ = −(n/2)ln(2πσ²) − Σ(xᵢ − μ)²/(2σ²). ∂ℓ/∂μ = Σ(xᵢ − μ)/σ² = 0 ⇒ μ̂ = x̄. ∂ℓ/∂σ² = −n/(2σ²) + Σ(xᵢ − μ)²/(2σ⁴) = 0 ⇒ σ̂² = Σ(xᵢ − x̄)²/n. E[σ̂²] = ((n − 1)/n)σ² < σ² (μ yerine x̄ kullanıldığı için sapmalar küçük çıkar) ⇒ yanlı; n büyüdükçe yan sıfıra gider. Puanlama: ℓ 2, μ̂ 3, σ̂² 3, yan 2.
> Yan sıfıra gittiği için σ̂² tutarlıdır.

? klasik
Bir tahmin edicinin OKH'sinin Var + Yan² olduğunu ispatlayınız. T = nX̄/(n + 1) tahmin edicisinin μ için yanını, varyansını ve OKH'sini bulunuz.
= E[(T − θ)²] = E[(T − E[T] + E[T] − θ)²] = Var(T) + 2(E[T] − θ)E[T − E[T]] + (E[T] − θ)² = Var(T) + Yan² (orta terim 0). T: E[T] = nμ/(n + 1) ⇒ Yan = −μ/(n + 1). Var(T) = n²/(n + 1)²·σ²/n = nσ²/(n + 1)². OKH = (nσ² + μ²)/(n + 1)². Puanlama: ispat 4, yan 2, varyans 2, OKH 2.
> μ küçük ve σ² büyükse bu "büzülmüş" tahmin edicinin OKH'si σ²/n'den küçük olabilir.

## zor

? coktan
θ̂ = max xᵢ (U(0, θ), n gözlem) için E[θ̂] nedir?
- θ
* nθ/(n + 1)
- θ/2
- (n + 1)θ/n
- θ/n
> max'ın yoğunluğu nyⁿ⁻¹/θⁿ.

? coktan
EÇO'nun değişmezlik özelliğine göre üstel modelde medyan ömür ln 2/λ'nın EÇO'su nedir?
- ln 2·λ̂
* x̄ ln 2
- x̄/ln 2
- medyan(x)
- 1/x̄
> g(λ̂) = ln 2/(1/x̄).

? coktan
n → ∞ iken Var(θ̂) → 0 ve Yan → 0 olan tahmin ediciye ne denir?
- Yansız
* Tutarlı
- Yeterli
- Etkin
- Sağlam
> OKH → 0 ⇒ tutarlılık.

? coktan
U(0, θ) için 2X̄'nin varyansı nedir?
- θ²/12
* θ²/(3n)
- θ²/n
- 4θ²/n
- θ²/(n + 2)
> 4·θ²/(12n).

? coktan
Poisson verisi için λ̂ = x̄'nin varyansı nedir?
- λ
* λ/n
- λ²/n
- 1/(nλ)
- √(λ/n)
> Var(X)/n = λ/n.

? dy
EÇO tahmin edicileri her zaman yansızdır.
= yanlış
> Normalde σ̂² ve düzgünde max xᵢ yanlıdır.

? klasik
U(0, θ)'dan n gözlem için M = max Xᵢ'nin DF'si P(M ≤ y) = (y/θ)ⁿ'dir. (a) E[M] = nθ/(n + 1) olduğunu gösteriniz. (b) M'den yansız bir tahmin edici kurunuz. (c) n = 5 ve max = 4,1 için sayısal tahmini veriniz.
= (a) f_M(y) = nyⁿ⁻¹/θⁿ ⇒ E[M] = ∫₀^θ n yⁿ/θⁿ dy = nθ/(n + 1). (b) T = (n + 1)M/n ⇒ E[T] = θ. (c) T = 6·4,1/5 = 4,92. Puanlama: (a) 4, (b) 3, (c) 3.
> Bu örnekte yansız EÇO düzeltmesi ile momentler tahmini (2x̄ = 4,92) tesadüfen aynı çıktı.

? klasik
U(0, θ) için iki yansız tahmin edici: T₁ = 2X̄ ve T₂ = ((n + 1)/n)max Xᵢ. Var(T₁) = θ²/(3n), Var(T₂) = θ²/(n(n + 2)) olduğu biliniyor. n = 10 için göreli etkinliği hesaplayınız ve hangisinin tercih edilmesi gerektiğini açıklayınız.
= n = 10: Var(T₁) = θ²/30 ≈ 0,0333θ², Var(T₂) = θ²/120 ≈ 0,00833θ². Göreli etkinlik Var(T₁)/Var(T₂) = 120/30 = 4 ⇒ T₂ dört kat daha etkindir; aynı hassasiyet için T₁ dört kat veri ister. n büyüdükçe fark (n + 2)/3 oranında artar. T₂ tercih edilir. Puanlama: iki varyans 4, oran 3, yorum 3.
> Uç gözlem bu modelde sınır hakkında çok bilgi taşır.

? klasik
Bir sensörün ölçümleri N(μ, σ²) ve σ² bilinmiyor. İki tahmin edici: S² (yansız) ve σ̂² = ((n − 1)/n)S². Normal anakütlede Var(S²) = 2σ⁴/(n − 1)'dir. n = 5 için iki tahmin edicinin OKH'lerini σ⁴ cinsinden hesaplayıp karşılaştırınız.
= S²: OKH = Var = 2σ⁴/4 = 0,5σ⁴. σ̂² = 0,8S²: Var = 0,64·0,5σ⁴ = 0,32σ⁴; Yan = −σ²/5 ⇒ Yan² = 0,04σ⁴; OKH = 0,36σ⁴. Yanlı σ̂²'nin OKH'si daha küçüktür (0,36 < 0,5). Puanlama: S² 3, σ̂² varyans 3, yan 2, karşılaştırma 2.
> Yansızlık tek başına "en iyi" anlamına gelmez.

? klasik
Bir istasyonda 6 gün boyunca saatlik ortalama araç sayıları gözlenmiş (Poisson): toplam 42 araç, 6 saatlik gözlem (her gün 1 saat). λ'yı EÇO ile tahmin ediniz; λ̂'nın standart hatasını tahmin ediniz ve P(X ≥ 10)'u λ̂ ile tahmin ediniz.
= λ̂ = 42/6 = 7. Var(λ̂) = λ/n ⇒ SH ≈ √(7/6) ≈ 1,08. P(X ≥ 10) ≈ 1 − e⁻⁷Σ_{k=0}^{9} 7ᵏ/k! ≈ 1 − 0,8305 = 0,1695. Puanlama: λ̂ 3, SH 3, olasılık 4.
> Tahminin belirsizliği (SH) 11. haftada güven aralığına dönüşür.

? klasik
X ~ N(μ, 1) olmak üzere n gözlem için μ'nün EÇO'su x̄'dir. Bir mühendis "ortalama ve medyan" arasında seçim yapıyor; normal anakütlede örneklem medyanının varyansı yaklaşık (π/2)·σ²/n'dir. Göreli etkinliği hesaplayınız ve aykırı değer olasılığı yüksek bir veride hangisini tercih edeceğinizi gerekçelendiriniz.
= Var(medyan)/Var(X̄) ≈ π/2 ≈ 1,571 ⇒ normal veride X̄ yaklaşık %57 daha etkindir (medyan aynı hassasiyet için ~1,57 kat veri ister). Ama aykırı değerler varsa X̄ çok etkilenir, medyan dirençlidir; ağır kuyruklu/kirli veride medyan (veya budanmış ortalama) tercih edilir. Puanlama: oran 4, yorum 4, gerekçe 2.
> Verimlilik ile sağlamlık (robustness) arasında bir denge vardır.

## kolay

? klasik
İyi bir tahmin edicinin özelliklerini (yansızlık, etkinlik, tutarlılık) kısaca açıklayınız; her biri için X̄ örneğini kullanınız.
= Yansızlık: E[θ̂] = θ; E[X̄] = μ ✓. Etkinlik: yansızlar arasında en küçük varyans; normal anakütlede X̄ (σ²/n) medyandan daha etkindir. Tutarlılık: n → ∞ iken θ̂ → θ; Var(X̄) = σ²/n → 0 ve yansız ⇒ tutarlı. Puanlama: her özellik 3, genel 1.
> Hedef tahtası benzetmesi: yansızlık "merkeze nişan", küçük varyans "sıkı kümelenme".

## orta

? klasik
Bir zarın hileli olup olmadığı araştırılıyor; 60 atışta 15 kez 6 geldi. (a) p = P(6)'nın EÇO tahminini, (b) p̂'nın tahmini standart hatasını bulunuz. (c) Hilesiz zarda beklenen p = 1/6 ≈ 0,167 ile karşılaştırınız.
= (a) p̂ = 15/60 = 0,25. (b) SH ≈ √(p̂(1 − p̂)/n) = √(0,25·0,75/60) = √0,003125 ≈ 0,0559. (c) Fark 0,25 − 0,167 = 0,083 ≈ 1,5 SH; şüphe uyandırıcı ama tek başına kesin kanıt değil (12. haftada test edilecek). Puanlama: (a) 3, (b) 4, (c) 3.
> Tahmin her zaman belirsizliğiyle (SH) birlikte raporlanmalıdır.

## zor

? klasik
X'in yoğunluğu f(x; θ) = θx^(θ−1), 0 < x < 1 (θ > 0). (a) θ'nın EÇO tahmin edicisini, (b) momentler tahmin edicisini (E[X] = θ/(θ + 1)) bulunuz. (c) 0,5; 0,8; 0,9; 0,7 verisi için iki tahmini hesaplayınız.
= (a) ℓ = n ln θ + (θ − 1)Σln xᵢ ⇒ n/θ + Σln xᵢ = 0 ⇒ θ̂ = −n/Σln xᵢ. (b) x̄ = θ/(θ + 1) ⇒ θ̃ = x̄/(1 − x̄). (c) Σln x = −0,6931 − 0,2231 − 0,1054 − 0,3567 = −1,3783 ⇒ θ̂ = 4/1,3783 ≈ 2,902. x̄ = 0,725 ⇒ θ̃ = 0,725/0,275 ≈ 2,636. Puanlama: (a) 4, (b) 3, (c) 3.
> İki yöntem genelde farklı tahminler verir; büyük örneklemde EÇO genellikle daha etkindir.
