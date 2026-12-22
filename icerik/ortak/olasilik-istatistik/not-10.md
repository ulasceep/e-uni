# Nokta Kestirimi

Anakütle parametreleri (μ, σ², p, λ …) bilinmez; veriden **tahmin edilir**. Bir parametreyi tek bir sayıyla tahmin etmeye
**nokta kestirimi** denir. Ama aynı parametre için pek çok tahmin edici yazılabilir: hangisi daha iyi? Bu hafta tahmin
edicilerin **yansızlık**, **varyans** ve **ortalama kare hata** ölçütlerini, **momentler yöntemini** ve **en çok olabilirlik
yöntemini** öğreniyoruz.

## 1. Tahmin edici ve tahmin

- **Tahmin edici (estimator)**: örneklemin fonksiyonu, rastgele değişken (ör. X̄).
- **Tahmin (estimate)**: veriye uygulanınca çıkan sayı (ör. x̄ = 12,0).
- Gösterim: θ parametresinin tahmin edicisi θ̂.

## 2. İyi tahmin edicinin özellikleri

- **Yansızlık**: **E[θ̂] = θ**. Yan = E[θ̂] − θ. {{neden: -}}
  - X̄ μ için, p̂ p için yansızdır.
  - **S² = Σ(xᵢ − x̄)²/(n − 1) σ² için yansızdır**; n'e bölünen σ̂² = ((n − 1)/n)S² yanlıdır (E = (n − 1)σ²/n). {{neden: -}}
- **Etkinlik**: yansızlar arasında varyansı küçük olan tercih edilir.
  Örnek: X̄ (Var = σ²/n) ile (X₁ + Xₙ)/2 (Var = σ²/2) ikisi de yansız; n > 2 için X̄ daha etkindir. {{neden:  ¦ Yansız tahmin edicilerden varyansı daha küçük olan daha etkindir}}
- **Ortalama kare hata**: **OKH(θ̂) = E[(θ̂ − θ)²] = Var(θ̂) + Yan²**. Biraz yanlı ama çok küçük varyanslı bir tahmin edici {{neden: Kare hata beklentisini varyans ve yanın karesi toplamına ayır}}
  daha küçük OKH verebilir.
- **Tutarlılık**: n → ∞ iken θ̂ → θ (ör. Var → 0 olan yansız tahmin ediciler).

## 3. Momentler yöntemi

Örneklem momentlerini anakütle momentlerine eşitle: x̄ = E[X], (1/n)Σxᵢ² = E[X²], … ve parametreleri çöz.
- **Üstel(λ)**: E[X] = 1/λ ⇒ **λ̂ = 1/x̄**.
- **U(0, θ)**: E[X] = θ/2 ⇒ **θ̂ = 2x̄**.
- **Poisson(λ)**: λ̂ = x̄. {{neden: Poisson dağılımında birinci anakütle momentini örneklem ortalamasına eşitle}}

## 4. En çok olabilirlik yöntemi (EÇO / MLE)

**Olabilirlik**: L(θ) = Π f(xᵢ; θ) — gözlenen verinin θ altında "olasılığı". L'yi (genellikle **ln L**'yi) en büyük yapan θ.
Adımlar: (1) L(θ) yaz, (2) ℓ = ln L, (3) dℓ/dθ = 0 çöz, (4) maksimum olduğunu kontrol et.

- **Bernoulli(p)**: ℓ = (Σxᵢ)ln p + (n − Σxᵢ)ln(1 − p) ⇒ **p̂ = x̄** (örneklem oranı). {{neden: Bernoulli olabilirlik fonksiyonunun doğal logaritmasını al ¦ Log-olabilirliğin p'ye göre türevini sıfıra eşitleyip çöz}}
- **Poisson(λ)**: ℓ = −nλ + (Σxᵢ)ln λ − Σln xᵢ! ⇒ **λ̂ = x̄**. {{neden: Poisson olabilirlik fonksiyonunun doğal logaritmasını al ¦ Log-olabilirliğin λ'ya göre türevini sıfıra eşitleyip çöz}}
- **Üstel(λ)**: ℓ = n ln λ − λΣxᵢ ⇒ **λ̂ = n/Σxᵢ = 1/x̄**. {{neden: Üstel dağılım olabilirlik fonksiyonunun doğal logaritmasını al ¦ Log-olabilirliğin λ'ya göre türevini sıfıra eşitleyip çöz}}
- **Normal(μ, σ²)**: **μ̂ = x̄**, **σ̂² = Σ(xᵢ − x̄)²/n** (n'e bölünür, yanlı!).
- **U(0, θ)**: L = θ⁻ⁿ (θ ≥ max xᵢ) azalan ⇒ **θ̂ = max xᵢ** (türev kullanılmaz!). {{neden: Düzgün dağılım olabilirliğini tüm gözlemleri kapsayan aralıkta yaz ¦ Azalan fonksiyonu maksimize etmek için izin verilen en küçük sınırı seç}}

**Örnek**: ömürler 2,1; 3,4; 1,2; 4,8; 2,5; 0,9; 3,1 (üstel): Σ = 18, x̄ ≈ 2,571 ⇒ λ̂ = 7/18 ≈ **0,389**.
**Örnek**: U(0, θ) verisi 1,2; 3,7; 2,5; 4,1; 0,8: EÇO θ̂ = **4,1**, momentler θ̂ = 2·2,46 = **4,92**. {{neden: Verilen gözlemleri topla, gözlem sayısına bölerek örneklem ortalamasını bul ¦ Üstel dağılım için en çok olabilirlik tahmin edicisini uygula ¦ EÇO için en büyük gözlemi al, momentler için ilk momenti ortalamaya eşitle}}

**Değişmezlik**: θ̂ EÇO ise g(θ̂), g(θ)'nın EÇO'sudur. Örn. üstel ortalama ömür 1/λ'nın EÇO'su x̄.

## Sınavda nasıl çıkar?

- Bir tahmin edicinin yanını, varyansını, OKH'sini hesaplama; iki tahmin ediciyi karşılaştırma.
- S²'nin yansızlığı, n'e bölmenin yanlılığı.
- Momentler ve EÇO tahmini (Bernoulli, Poisson, üstel, geometrik, düzgün, normal).
- Veri verilip sayısal tahmin.
