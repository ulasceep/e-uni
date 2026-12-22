# Elektrik Alanı

Coulomb yasası iki yük arasındaki kuvveti verir; ama bir yük, uzayın kendisini nasıl "etkiler"? **Elektrik alanı**, bir yükün çevresinde
oluşturduğu ve oraya konan her yüke kuvvet uygulayan bir vektör alanıdır. Bu hafta noktasal yükler, **dipol** ve **sürekli yük
dağılımları** (çubuk, halka, disk, sonsuz çizgi ve düzlem) için alanı hesaplıyor; **alan çizgilerini** ve alanda **yüklü parçacığın
hareketini** inceliyoruz.

## 1. Tanım

Bir noktadaki elektrik alanı, oraya konan küçük pozitif deneme yüküne etkiyen kuvvetin yüke bölümüdür:

**E = F/q₀** (birim N/C = V/m). Bir q yüküne alanda etkiyen kuvvet **F = qE** (q < 0 ise kuvvet alana zıttır). {{neden: -}}

**Noktasal yük**: E = kq/r², pozitif yükten dışa, negatif yüke doğru. 5 nC, 10 cm ⇒ E ≈ **4495 N/C**. {{neden:  ¦  ¦ Yük ve uzaklığı noktasal yük alan formülünde yerine koy}}

**Süperpozisyon**: E = E₁ + E₂ + … (vektörel).
- +2 nC (x = 0) ve −2 nC (x = 10 cm) arasında orta noktada: her biri 7192 N/C, ikisi de +x ⇒ **14.384 N/C**.

## 2. Elektrik dipol

Aralarında d uzaklık olan +q ve −q. **Dipol momenti p = qd** (−q'dan +q'ya).
- Eksen üzerinde uzakta: E ≈ **2kp/r³**; dik doğrultuda (orta dikmede) E ≈ **kp/r³**, p'ye zıt yönde.
- Düzgün alanda: net kuvvet 0, **tork τ = p × E** (|τ| = pE sin θ), **potansiyel enerji U = −p · E**.
  p = 4 × 10⁻¹¹ C·m, E = 10⁴ N/C, θ = 30° ⇒ τ = 2 × 10⁻⁷ N·m. {{neden:  ¦ Dipol torku bağıntısında p, E ve açının sinüsünü çarp}}

## 3. Sürekli yük dağılımları

dq yükünün alanı dE = k dq/r²; **E = ∫ dE** (bileşenlerle, simetriden yararlanarak).
Yük yoğunlukları: çizgisel λ = dq/dl, yüzeysel σ = dq/dA, hacimsel ρ = dq/dV. {{neden: -}}

| Dağılım | Alan |
|---|---|
| L uzunluklu çubuk, eksende uçtan d uzakta | E = kQ/(d(d + L)) |
| R yarıçaplı halka, eksende z uzakta | E = kQz/(z² + R²)^(3/2) |
| R yarıçaplı disk (σ), eksende z | E = (σ/2ε₀)(1 − z/√(z² + R²)) |
| Sonsuz çizgi (λ) | E = 2kλ/r = λ/(2πε₀r) |
| Sonsuz düzlem (σ) | E = σ/(2ε₀) (uzaklıktan bağımsız) |

- Halka: Q = 10 nC, R = 10 cm, z = 20 cm ⇒ E ≈ 1608 N/C. Alan **z = R/√2**'de en büyük; merkezde (z = 0) sıfır. {{neden:  ¦ Verileri yüklü halkanın eksenindeki elektrik alan formülünde yerine koy ¦ Alan ifadesinin z'ye göre türevini sıfıra eşitleyerek maksimum noktasını bul ¦ Simetri gereği karşılıklı yük elemanlarının alanları merkezde birbirini götürür}}
- Çubuk: Q = 4 nC, L = 20 cm, d = 10 cm ⇒ E ≈ 1199 N/C. {{neden:  ¦ Verileri sonlu yüklü çubuğun elektrik alan formülünde yerine koy}}
- Sonsuz çizgi λ = 5 nC/m, r = 10 cm ⇒ 899 N/C. {{neden:  ¦ Verileri sonsuz yüklü telin elektrik alan formülünde yerine koy}}
- σ = 2 µC/m² düzlem ⇒ 1,13 × 10⁵ N/C. Disk R → ∞ limiti bu sonucu verir; z ≫ R'de disk noktasal yük gibi davranır. {{neden:  ¦ Yüzey yük yoğunluğunu sonsuz düzlem alan formülünde yerine koy}}

## 4. Alan çizgileri

- Pozitif yükten çıkar, negatif yükte biter; çizgi sayısı yükle orantılı.
- Herhangi bir noktada teğet, alanın yönünü; çizgi yoğunluğu alanın büyüklüğünü gösterir.
- Alan çizgileri **kesişmez**. Paralel levhalar arasında düzgün alan: paralel, eşit aralıklı çizgiler.

## 5. Alanda yüklü parçacık

a = qE/m (düzgün alanda sabit ivme ⇒ Fizik I'deki kinematik denklemler).
- Elektron, E = 1000 N/C, durgun başlayıp 1 cm: a ≈ 1,76 × 10¹⁴ m/s², t ≈ 10,7 ns, v ≈ 1,88 × 10⁶ m/s.
- **Saptırma (katot ışını tüpü)**: v₀ = 2 × 10⁷ m/s elektron, 5 cm uzunluklu levhalar arası E = 2000 N/C ⇒ t = L/v₀, sapma {{neden:  ¦ Yatay sabit hızla uçuş süresini bul, düşey ivmeyle sapmayı yaz}}
  y = (1/2)(eE/m)t² ≈ **1,1 mm**, sapma açısı ≈ 2,5°.
- **Millikan yağ damlası**: m = 10⁻¹⁴ kg damlayı E = 3 × 10⁵ N/C'de asılı tutmak için q = mg/E ≈ 3,27 × 10⁻¹⁹ C ≈ **2e**. {{neden: Aşağı yönlü ağırlığı yukarı yönlü elektriksel kuvvete eşitleyip yükü çek}}

## Sınavda nasıl çıkar?

- Noktasal yük sistemlerinde alanın vektörel toplamı; alanın sıfır olduğu nokta.
- Dipolün alanı, torku ve potansiyel enerjisi.
- Çubuk, halka, disk için integralle alan; sonsuz çizgi/düzlem limitleri.
- Düzgün alanda elektron/proton hareketi (ivme, süre, sapma); yağ damlası dengesi.
