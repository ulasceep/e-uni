# Burulma I: Dairesel Miller

Motorlardan, türbinlerden ve dişli kutularından güç ileten **miller** burulma momentine (tork) maruz kalır. Bu hafta
dairesel kesitli millerde **kayma gerilmesini**, **dönme (burulma) açısını** ve **güç iletimi** ile mil boyutlandırmayı
öğreniyoruz.

## 1. Varsayımlar ve kayma şekil değiştirmesi

Dairesel (dolu ya da içi boş) bir mil burulduğunda:
- Kesitler **düzlem kalır** ve çarpılmaz; yarıçaplar **doğru kalır**, yalnızca kesit bütün olarak döner.
- Küçük şekil değiştirme, doğrusal elastik malzeme (τ = Gγ).

Merkezden ρ uzaklıktaki kayma şekil değiştirmesi: **γ = ρφ/L** (φ: dönme açısı) ⇒ γ merkezde sıfır, dış yüzeyde en büyük
ve yarıçapla doğrusal artar.

## 2. Burulma formülü

Hooke yasası ile τ = Gγ ⇒ gerilme de yarıçapla doğrusaldır. Kesitteki toplam moment T'ye eşitlenirse: {{neden:  ¦ Kayma şekil değiştirmesi yarıçapla doğrusal olduğundan gerilme de öyledir}}

**τ = Tρ/J**,  **τ_max = Tc/J** (c: dış yarıçap)

- **Kutupsal atalet momenti**:
  - Dolu mil: **J = πd⁴/32 = πc⁴/2** ⇒ τ_max = **16T/(πd³)**. {{neden:  ¦ Polar atalet momentini ve dış yarıçapı burulma formülüne yerleştir}}
  - İçi boş mil: **J = π(d_o⁴ − d_i⁴)/32**.
- Örnek (dolu): d = 50 mm, T = 2 kN·m ⇒ J = 613 592 mm⁴, τ_max = 2×10⁶·25/613 592 ≈ **81,5 MPa**. {{neden:  ¦ Dolu milin J değerini bulup burulma gerilmesi formülüne yerleştir}}
- Örnek (boru): d_o = 60, d_i = 40 mm, T = 2 kN·m ⇒ J ≈ 1,021×10⁶ mm⁴; dışta τ ≈ **58,8 MPa**, içte ≈ 39,2 MPa. {{neden:  ¦ Dış ve iç çaplarla borunun polar atalet momentini bul ¦ Dış ve iç yarıçapları burulma gerilmesi formülüne ayrı ayrı yerleştir}}
  Bu boru dolu 50 mm'lik milden **%20 daha hafif** (1571 mm² vs 1963 mm²) olduğu hâlde gerilmesi daha düşüktür: malzeme
  gerilmenin büyük olduğu dış bölgededir.
- Saf burulmada eleman yüzeyinde **saf kayma** vardır; 45° doğrultularında τ_max'a eşit asal çekme ve basma gerilmeleri
  oluşur ⇒ gevrek malzeme (tebeşir, dökme demir) burulmada **45° helis** boyunca kırılır, sünek malzeme kesit düzleminde
  kayarak kopar.

## 3. Dönme açısı

**φ = TL/(GJ)**   (radyan) {{neden: Sabit kesitli ve sabit momentli milde toplam burulma açısını yaz}}

- GJ: **burulma rijitliği**.
- Örnek: d = 50 mm, L = 1,5 m, G = 80 GPa, T = 2 kN·m ⇒ φ = 2×10⁶·1500/(80 000·613 592) ≈ **0,0611 rad ≈ 3,5°**. {{neden:  ¦ Tutarlı birimlerle dönme açısını radyan bulup dereceye çevir}}
- Dış yüzeydeki kayma şekil değiştirmesi γ_max = cφ/L ≈ 0,00102 rad. {{neden: -}}
- Kademeli ya da çok yüklü millerde: **φ = Σ T_iL_i/(G_iJ_i)** (iç momentler kesim yöntemiyle bulunur, işaretlere dikkat).
  Örnek: AB (d = 40 mm, 0,6 m) T = 1,5 kN·m, BC (d = 30 mm, 0,4 m) T = 0,5 kN·m, G = 80 GPa ⇒
  τ_AB ≈ 119 MPa, τ_BC ≈ 94 MPa, φ_toplam ≈ 0,0762 rad ≈ 4,37°. {{neden:  ¦ Her bölgenin gerilmesini ayrı bulup dönme açılarını topla}}
- Değişken kesit ya da yayılı moment: φ = ∫ T(x)dx/(GJ(x)).

## 4. Dişli sistemleri

Birbirine geçen iki dişlide temas kuvveti F ortaktır:
- **Momentler**: T_A/r_A = T_B/r_B ⇒ T_B = T_A·(r_B/r_A). {{neden: Temas noktasındaki ortak teğetsel kuvveti iki dişli için eşitle ¦ Eşitlikten B dişlisinin burulma momentini çek}}
- **Dönme açıları**: r_Aφ_A = r_Bφ_B (temas noktası aynı yayı alır).
- Hız düşürülürken tork artar (güç sabit, kayıp ihmal). Örnek: 20 kW, 1200 dev/dk motor (T₁ ≈ 159 N·m), 1:3 dişliyle
  400 dev/dk'ya düşürülürse T₂ ≈ **477 N·m**.
- Dişli sistemindeki bir uç noktanın toplam dönmesi, dişlilerin dönme oranı ile millerin kendi burulmalarının toplamıdır.

## 5. Güç iletimi

**P = T·ω**,  ω = 2πf = 2πn/60 (n: dev/dk)

- Birimler: P [W], T [N·m], ω [rad/s].
- Örnek: 50 kW, 1500 dev/dk ⇒ ω = 157,1 rad/s ⇒ T = 318,3 N·m. τ_em = 40 MPa için {{neden:  ¦ Devir sayısını açısal hıza dönüştür ¦ Gücü açısal hıza bölerek burulma momentini bul ¦ }}
  d ≥ (16T/(πτ_em))^(1/3) ≈ **34,4 mm** ⇒ **35 mm** seçilir. {{neden: Dolu mil gerilme formülünden gereken en küçük çapı çek ¦ Güvenli tarafta kalmak için standart üst çapa yuvarla}}
- Aynı güçte **hız artarsa tork azalır** ⇒ yüksek devirli miller daha ince olabilir.

## 6. Tasarım ölçütleri

Bir mil hem **dayanım** (τ_max ≤ τ_em) hem **rijitlik** (φ ≤ φ_em, örn. 1°/m) koşulunu sağlamalıdır; büyük çıkan çap seçilir.
- Örnek: T = 2 kN·m, G = 80 GPa, φ_em = 1°/m ⇒ J ≥ T/(Gθ_em) ≈ 1,43×10⁶ mm⁴ ⇒ d ≥ 61,8 mm (dayanım için gereken çaptan {{neden:  ¦ Birim boy dönme sınırını radyana çevirip gereken J değerini çek ¦ Dolu milin J formülünden gereken en küçük çapı çıkar}}
  büyük olabilir).

## Özet

- τ = Tρ/J, τ_max = Tc/J; dolu milde τ_max = 16T/(πd³). {{neden: -}}
- J: dolu πd⁴/32, boru π(d_o⁴ − d_i⁴)/32.
- φ = TL/(GJ); çok parçalı φ = ΣT_iL_i/(G_iJ_i). {{neden: -}}
- P = Tω, ω = 2πn/60; dişlilerde T ∝ r, φ ∝ 1/r. {{neden: -}}
- Tasarımda hem gerilme hem dönme açısı sınırı kontrol edilir.
