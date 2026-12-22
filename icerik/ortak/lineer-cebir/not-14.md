# İç Çarpım, Gram–Schmidt ve Final Tekrarı

Şimdiye kadar vektör uzaylarını yalnızca toplama ve ölçekleme ile inceledik. **İç çarpım** bunlara **uzunluk, açı ve diklik**
kavramlarını ekler. Diklik sayesinde **izdüşüm** (en yakın nokta), **ortonormal tabanlar** (Gram–Schmidt, QR) ve çözümü olmayan
sistemlerin "en iyi" yaklaşık çözümü (**en küçük kareler**, veri uydurma) mümkün olur. Haftanın sonunda dönemin tamamını özetliyoruz.

## 1. İç çarpım, norm, açı

ℝⁿ'de **u·v = u₁v₁ + … + uₙvₙ = uᵀv**. **Norm**: ‖u‖ = √(u·u). **Uzaklık**: ‖u − v‖. {{neden: -}}

**Örnek**: u = (1, 2, 2), v = (3, 0, 4): u·v = 11, ‖u‖ = 3, ‖v‖ = 5, cos θ = 11/15. {{neden: İç çarpımı normların çarpımına bölerek kosinüsü bul}}

**Cauchy–Schwarz**: |u·v| ≤ ‖u‖‖v‖ (11 ≤ 15 ✓). **Üçgen eşitsizliği**: ‖u + v‖ ≤ ‖u‖ + ‖v‖ (√56 ≈ 7,48 ≤ 8 ✓). {{neden: Önceki örnekteki değerleri eşitsizlikte yerine koyup doğrula ¦ Toplam vektörün normunu ayrı normların toplamıyla karşılaştır}}

Genel iç çarpım: simetrik, lineer, pozitif tanımlı her ⟨·,·⟩. Örnek: fonksiyonlarda ⟨f, g⟩ = ∫₀¹ f(x)g(x) dx
(⟨1, x⟩ = 1/2, ‖x‖² = 1/3).

## 2. Diklik ve dik tümleyen

u ⊥ v ⇔ u·v = 0. **Pisagor**: u ⊥ v ⇒ ‖u + v‖² = ‖u‖² + ‖v‖². {{neden:  ¦  ¦ Norm karesini aç, diklikten çapraz iç çarpım sıfırlanır}}

**Dik tümleyen**: W⊥ = {x : her w ∈ W için x·w = 0}. dim W + dim W⊥ = n.
Örnek: W = span{(1, 1, 1)} ⇒ W⊥ = {x + y + z = 0}, tabanı (1, −1, 0), (1, 0, −1). {{neden:  ¦  ¦  ¦ Gerici vektörle iç çarpımı sıfırlayıp düzlemin tabanını yaz}}

**Temel ilişki**: N(A) = R(A)⊥ (sıfır uzayı satır uzayına diktir), N(Aᵀ) = C(A)⊥.

Dik (sıfırdan farklı) vektörler **lineer bağımsızdır**. Ortonormal tabanda koordinatlar yalnızca iç çarpımdır: x = (x·q₁)q₁ + … + (x·qₙ)qₙ.

## 3. Dik izdüşüm

**Bir doğruya**: proj_a b = (a·b / a·a) a. Örnek: b = (1, 2, 3), a = (1, 1, 0) ⇒ (3/2)(1, 1, 0); hata b − p = (−1/2, 1/2, 3) ⊥ a ✓. {{neden:  ¦ İzdüşüm formülünü uygula, hatanın a vektörüne dikliğini doğrula}}

**Bir alt uzaya** (A'nın sütun uzayı, sütunlar bağımsız): **p = A(AᵀA)⁻¹Aᵀb**, izdüşüm matrisi **P = A(AᵀA)⁻¹Aᵀ**
(P² = P, Pᵀ = P). Hata e = b − p, C(A)'ya diktir.

Düzleme izdüşüm (normal n ile): p = b − proj_n b. Örnek: b = (1, 2, 3), düzlem x + y + z = 0: proj_n b = (2, 2, 2) ⇒
p = (−1, 0, 1), düzleme uzaklık ‖(2, 2, 2)‖ = 2√3. {{neden: Normal vektör üzerine b vektörünün dik izdüşümünü al ¦ Normal bileşeni b vektöründen çıkar, uzaklık için normunu al}}

Ortonormal sütunlu Q ile: **p = QQᵀb** (ters almak gerekmez).

## 4. Gram–Schmidt ve QR

Bağımsız v₁, v₂, … → dik u₁, u₂, …:
u₁ = v₁, **u₂ = v₂ − proj_{u₁} v₂**, **u₃ = v₃ − proj_{u₁} v₃ − proj_{u₂} v₃**, sonra qᵢ = uᵢ/‖uᵢ‖.

**Örnek**: v₁ = (1, 1, 0), v₂ = (1, 0, 1), v₃ = (0, 1, 1):
u₁ = (1, 1, 0); u₂ = (1, 0, 1) − (1/2)(1, 1, 0) = (1/2, −1/2, 1); u₃ = (0, 1, 1) − (1/2)(1, 1, 0) − (1/3)(1/2, −1/2, 1) = (−2/3, 2/3, 2/3).
Ortonormal: q₁ = (1, 1, 0)/√2, q₂ = (1, −1, 2)/√6, q₃ = (−1, 1, 1)/√3. {{neden:  ¦ İlk vektörü olduğu gibi u₁ olarak al ¦ v₂ vektöründen u₁ yönündeki izdüşümü çıkar ¦ v₃ vektöründen u₁ ve u₂ yönlerindeki izdüşümleri çıkar ¦ Her dik vektörü kendi normuna bölerek birimleştir}}

**QR ayrışımı**: A = QR (Q ortonormal sütunlu, R üst üçgen, rᵢⱼ = qᵢ·aⱼ).
[1 1; 1 0; 0 1] = Q R, q₁ = (1, 1, 0)/√2, q₂ = (1, −1, 2)/√6, R = [√2 1/√2; 0 √6/2]. {{neden:  ¦ Önceki ortonormal vektörleri Q yap, iç çarpımlarla R matrisini doldur}}

Fonksiyonlar: ⟨f, g⟩ = ∫₀¹ fg dx ile {1, x} → {1, x − 1/2} (Legendre polinomlarının fikri).

**Ortogonal matris** (QᵀQ = I, kare): Q⁻¹ = Qᵀ, ‖Qx‖ = ‖x‖, det Q = ±1 (döndürme, yansıma).

## 5. En küçük kareler

Ax = b tutarsızsa (çok denklem, az bilinmeyen), ‖b − Ax‖'i en küçük yapan x̂ aranır. Ax̂ = p (izdüşüm) ⇒
**normal denklemler: AᵀAx̂ = Aᵀb**. {{neden: En yakın çözüm b vektörünün sütun uzayına izdüşümüdür ¦ Hata vektörü sütun uzayına dik olduğundan soldan Aᵀ ile çarp}}

**Doğru uydurma**: (0, 1), (1, 3), (2, 4), (3, 4) noktalarına y = C + Dx:
A = [1 0; 1 1; 1 2; 1 3], b = (1, 3, 4, 4). AᵀA = [4 6; 6 14], Aᵀb = (12, 23) ⇒ C = 3/2, D = 1 ⇒ **y = 1,5 + x**.
Hata e = (−1/2, 1/2, 1/2, −1/2), toplam kare hata ‖e‖² = 1. Kontrol: Aᵀe = 0 ✓. {{neden:  ¦ Noktaları doğru denklemine yazıp katsayı matrisiyle b vektörünü kur ¦ Normal denklemler için AᵀA ve Aᵀb çarpımlarını oluştur ¦ İki bilinmeyenli normal denklem sistemini çöz ¦ Bulunan C ve D katsayılarını doğru denklemine yerleştir ¦ Gözlenen değerlerden tahminleri çıkarıp hata normunun karesini al ¦ Hatanın sütun uzayına dik olduğunu doğrulayarak çözümü kontrol et}}

Üç nokta (0, 6), (1, 0), (2, 0): y = 5 − 3x, p = (5, 2, −1), e = (1, −2, 1).

## 6. Dönem tekrarı (final haritası)

| Konu | Anahtar araç | Tipik soru |
|---|---|---|
| Sistemler (1–3) | Gauss–Jordan, rref, A⁻¹ | Çözüm türü, parametreye göre tartışma, [A \| I] → [I \| A⁻¹] |
| Determinant (4–5) | Satır işlemleri, kofaktör, Cramer | det, adj A, alan/hacim |
| Vektör uzayları (6–9) | Alt uzay testi, rref, rank–sıfırlık | Taban, boyut, dört temel alt uzay |
| Lineer dönüşümler (10–11) | Standart matris, taban değişimi | Çekirdek/görüntü, [T]_B, P⁻¹AP |
| Özdeğerler (12–13) | det(A − λI) = 0, katlılıklar | Köşegenleştirme, Aⁿ, simetrik → QDQᵀ |
| İç çarpım (14) | İzdüşüm, Gram–Schmidt | QR, en küçük kareler |

**Tersinir matris teoremi** (n × n A için hepsi denk): A tersinir ⇔ det A ≠ 0 ⇔ rank A = n ⇔ N(A) = {0} ⇔ sütunlar bağımsız ve ℝⁿ'i
gerer ⇔ Ax = b her b için tek çözümlü ⇔ 0 özdeğer değil ⇔ T(x) = Ax bire bir ve örten.

**Tekrar örneği**: [1 2 0 1; 2 4 1 4; 3 6 1 5]: rref [1 2 0 1; 0 0 1 2; 0 0 0 0] ⇒ rank 2, sıfırlık 4 − 2 = 2,
N(A) tabanı (−2, 1, 0, 0), (−1, 0, −2, 1). {{neden: Satır işlemleriyle matrisi indirgenmiş basamak biçimine getir ¦ Pivot sayısı rankı, serbest değişkenler sıfırlığı ve sıfır uzay tabanını verir}}

## Sınavda nasıl çıkar?

- İzdüşüm (doğruya, düzleme, sütun uzayına) ve uzaklık.
- Gram–Schmidt ile ortonormal taban; QR.
- En küçük kareler doğrusu: normal denklemler, hata vektörünün dikliği.
- Dik tümleyen tabanı; N(A) ⊥ R(A).
- Finalde: her haftadan bir hesap + tersinir matris teoremi tarzı kavram soruları.
