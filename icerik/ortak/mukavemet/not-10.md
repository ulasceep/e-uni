# Gerilme ve Şekil Değiştirme Dönüşümleri

Şimdiye kadar gerilmeleri seçtiğimiz x–y eksenlerinde hesapladık. Ama malzeme en büyük gerilmenin oluştuğu doğrultuda
kırılır: gevrek bir tebeşir burulunca 45° helis boyunca kopar. Bu hafta bir noktadaki gerilmenin **eksen döndürülünce**
nasıl değiştiğini, **asal gerilmeleri**, **Mohr çemberini** ve aynı işlemlerin **şekil değiştirme** ve **gerinim
ölçerler** için karşılığını öğreniyoruz.

## 1. Düzlem gerilme

Bir noktadaki gerilme hâli σ_x, σ_y, τ_xy ile verilir (σ_z = τ_xz = τ_yz = 0: ince levhalar, serbest yüzeyler).
İşaret kuralı: çekme σ pozitif; τ_xy, pozitif x yüzünde +y yönündeyse pozitif.

## 2. Dönüşüm denklemleri

Eksenler θ açısıyla (saat yönü tersine) döndürülürse:

- **σ_x′ = (σ_x + σ_y)/2 + (σ_x − σ_y)/2·cos 2θ + τ_xy sin 2θ** {{neden: -}}
- **τ_x′y′ = −(σ_x − σ_y)/2·sin 2θ + τ_xy cos 2θ** {{neden: -}}
- σ_y′ = σ_x + σ_y − σ_x′ (**σ_x + σ_y değişmez**: birinci değişmez)

Örnek: σ_x = 80, σ_y = −40, τ_xy = 30 MPa; θ = 30° ⇒ σ_x′ ≈ 76,0, σ_y′ ≈ −36,0, τ_x′y′ ≈ −37,0 MPa. {{neden:  ¦  ¦ Verilen gerilmeleri ve θ açısını dönüşüm denklemlerine yerleştir}}

## 3. Asal gerilmeler ve en büyük kayma gerilmesi

- **Asal gerilmeler**: σ_1,2 = (σ_x + σ_y)/2 ± R, **R = √[((σ_x − σ_y)/2)² + τ_xy²]** {{neden: -}}
- **Asal doğrultular**: tan 2θ_p = 2τ_xy/(σ_x − σ_y); asal düzlemlerde **kayma gerilmesi sıfırdır**; iki asal doğrultu
  birbirine diktir.
- **En büyük düzlem içi kayma gerilmesi**: τ_max = R, asal doğrultulara **45°** açıda; bu düzlemlerde normal gerilme
  σ_ort = (σ_x + σ_y)/2. {{neden: -}}
- Örnek: σ_x = 80, σ_y = −40, τ_xy = 30 ⇒ σ_ort = 20, R ≈ 67,1 ⇒ **σ₁ ≈ 87,1**, **σ₂ ≈ −47,1 MPa**, θ_p ≈ 13,3°, {{neden:  ¦ Ortalama gerilmeyi ve Mohr çemberi yarıçapı R değerini belirle ¦ σ_ort ile R'yi toplayıp çıkar; asal açıyı tan 2θ_p bağıntısından bul}}
  τ_max ≈ 67,1 MPa. {{neden: En büyük düzlem içi kayma gerilmesi R değerine eşittir}}
- Özel durumlar: tek eksenli σ ⇒ τ_max = σ/2 (45°'de; sünek çubuklarda 45° kayma çizgileri); **saf kayma** τ ⇒ {{neden: -}}
  σ₁ = τ, σ₂ = −τ (45°'de; gevrek milin helis kırılması).
- **Mutlak en büyük kayma**: üç asal gerilme (σ₃ = 0 dahil) düşünülür: τ_mutlak = (σ_maks − σ_min)/2. σ₁ ve σ₂ aynı
  işaretliyse τ_mutlak = σ₁/2 düzlem içi değerden büyüktür.

## 4. Mohr çemberi

Dönüşüm denklemleri σ–τ düzleminde bir çember tanımlar:
- **Merkez** C = (σ_ort, 0), **yarıçap** R.
- x yüzü X(σ_x, τ_xy) noktası, y yüzü Y(σ_y, −τ_xy) noktasıdır; XY çemberin çapıdır.
- Elemanda θ dönüş ⇔ çemberde **2θ** dönüş (aynı yönde, uygun işaret kuralıyla).
- Çemberin yatay eksenle kesiştiği noktalar σ₁, σ₂; en üst ve en alt noktalar ±τ_max.
Mohr çemberi formülleri hatırlamadan çözüm ve kontrol sağlar.

## 5. Düzlem şekil değiştirme dönüşümü

Aynı denklemler σ → ε, τ → γ/2 değişimiyle geçerlidir:
- ε_1,2 = (ε_x + ε_y)/2 ± √[((ε_x − ε_y)/2)² + (γ_xy/2)²]; tan 2θ_p = γ_xy/(ε_x − ε_y); γ_max = 2R. {{neden: -}}
- Örnek: ε_x = 400μ, ε_y = −100μ, γ_xy = 300μ ⇒ ε₁ ≈ 442μ, ε₂ ≈ −142μ, γ_max ≈ 583μ. {{neden:  ¦ Verilen şekil değiştirmeleri asal gerinim ve γ_max formüllerine koy}}

## 6. Gerinim ölçerler (rozetler)

Gerinim ölçer yalnız kendi doğrultusundaki normal şekil değiştirmeyi okur; γ doğrudan ölçülemez. Üç ölçerli **rozet**
kullanılır: ε_θ = ε_x cos²θ + ε_y sin²θ + γ_xy sin θ cos θ. {{neden: -}}
- **45° rozet** (0°, 45°, 90°): ε_x = ε_a, ε_y = ε_c, **γ_xy = 2ε_b − ε_a − ε_c**. {{neden: Rozet açılarını ε_θ denklemine koyup γ_xy için çöz}}
- **60° (delta) rozet** (0°, 60°, 120°): ε_x = ε_a, ε_y = (2ε_b + 2ε_c − ε_a)/3, γ_xy = 2(ε_b − ε_c)/√3.
- Örnek (45°): ε_a = 500μ, ε_b = 300μ, ε_c = −100μ ⇒ γ_xy = 200μ ⇒ ε₁ ≈ 516μ, ε₂ ≈ −116μ. {{neden:  ¦ Ölçümleri rozet γ_xy bağıntısında yerine koy ¦ ε_x, ε_y ve γ_xy ile asal şekil değiştirmeleri bul}}
- Gerilmeye geçiş (düzlem gerilme, genelleştirilmiş Hooke): **σ₁ = E(ε₁ + νε₂)/(1 − ν²)**, σ₂ = E(ε₂ + νε₁)/(1 − ν²).
  Çelikte (E = 200 GPa, ν = 0,3) yukarıdaki örnek ⇒ σ₁ ≈ 105,8 MPa, σ₂ ≈ 8,5 MPa. {{neden:  ¦ Düzlem gerilmede genelleştirilmiş Hooke yasasını asal gerinimlere uygula}}

## Özet

- σ_x′, τ_x′y′ dönüşüm denklemleri; σ_x + σ_y sabit.
- σ_1,2 = σ_ort ± R; τ_max = R, 45°'de. {{neden: -}}
- Mohr çemberi: merkez σ_ort, yarıçap R; θ ⇔ 2θ.
- Şekil değiştirmede τ yerine γ/2; rozetten ε_x, ε_y, γ_xy, sonra Hooke ile gerilme.
