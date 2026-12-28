# Örnekleme Dağılımları ve Merkezi Limit Teoremi

Anakütlenin tamamını ölçemeyiz; örneklem alırız. Ama her örneklem farklı bir x̄ verir. **x̄ de bir rastgele değişkendir** ve
dağılımı vardır: **örnekleme dağılımı**. Bu hafta x̄'nin ortalamasını ve standart hatasını, istatistiğin en önemli teoremi
olan **merkezi limit teoremini (MLT)**, örneklem oranının dağılımını ve sonraki haftalarda kullanacağımız **t, ki-kare ve F**
dağılımlarını öğreniyoruz.

## 1. Örneklem ortalamasının dağılımı

X₁, …, Xₙ bağımsız, her biri ortalama μ ve varyans σ² ⇒ X̄ = ΣXᵢ/n için: {{neden: -}}
- **E[X̄] = μ** (x̄ μ'nün yansız tahmincisidir),
- **Var(X̄) = σ²/n**, **standart hata SH = σ/√n**.

n büyüdükçe x̄ μ etrafında daha sıkı toplanır; hassasiyeti 2 katına çıkarmak için n **4 katına** çıkmalıdır.

Anakütle normalse **X̄ ~ N(μ, σ²/n)** (her n için).

**Örnek**: μ = 50, σ = 10, n = 25 ⇒ SH = 2. P(X̄ > 53) = 1 − Φ(1,5) = **0,0668**; P(48 < X̄ < 52) = **0,6827**. {{neden:  ¦ Standart sapmayı örneklem büyüklüğünün kareköküne böl ¦ Örneklem ortalamasını SH ile standartlaştırıp sağ kuyruğu oku ¦ Aralık sınırlarını standartlaştırıp normal olasılığı tablodan oku}}

## 2. Merkezi limit teoremi

Anakütle **normal olmasa bile**, n yeterince büyükse (genellikle **n ≥ 30**):
**X̄ ≈ N(μ, σ²/n)** ve **ΣXᵢ ≈ N(nμ, nσ²)**. {{neden: Merkezi limit teoremiyle yaklaşık normal dağılımları yaz}}

**Örnek (üstel)**: ortalama 5 dk servis süresi (σ = 5), n = 36 müşteri: SH = 5/6.
P(X̄ > 6) ≈ 1 − Φ(1,2) = **0,1151**. {{neden: Standart sapmayı örneklem büyüklüğünün kareköküne böl ¦ Merkezi limit teoremiyle standartlaştırıp sağ kuyruk olasılığını oku}}

**Örnek (asansör)**: kapasite 1300 kg, 16 kişi, kişi başı μ = 75, σ = 12 kg:
P(toplam > 1300) = P(X̄ > 81,25) ≈ 1 − Φ(6,25/3) = 1 − Φ(2,083) ≈ **0,0186**. {{neden:  ¦ Toplamı ortalamaya çevirip standartlaştırarak sağ kuyruk olasılığını oku}}

**Örnek (zar)**: 50 zarın toplamı: μ = 175, σ² = 50·35/12 ≈ 145,8 (σ ≈ 12,08).
P(S ≥ 190) ≈ 1 − Φ((189,5 − 175)/12,08) ≈ **0,115**. {{neden: Tek zarın ortalama ve varyansını zar sayısıyla çarp ¦ Süreklilik düzeltmesiyle standartlaştırıp sağ kuyruk olasılığını oku}}

## 3. Örneklem oranının dağılımı

p̂ = X/n (X ~ B(n, p)): **E[p̂] = p**, **SH = √(p(1 − p)/n)**; np ≥ 5, n(1 − p) ≥ 5 ise p̂ ≈ normal.
Örnek: p = 0,4, n = 100 ⇒ SH ≈ 0,049; P(p̂ > 0,45) ≈ 1 − Φ(1,02) ≈ **0,154**. {{neden:  ¦  ¦  ¦ Örneklem oranı standart hata formülünde p ve n değerlerini kullan ¦ Oranı SH ile standartlaştırıp sağ kuyruk olasılığını tablodan oku}}

## 4. İki ortalamanın farkı

Bağımsız örneklemler: **X̄₁ − X̄₂ ≈ N(μ₁ − μ₂, σ₁²/n₁ + σ₂²/n₂)**.

## 5. Gereken örneklem büyüklüğü

P(|X̄ − μ| < E) ≥ 0,95 ⇒ 1,96σ/√n ≤ E ⇒ **n ≥ (1,96σ/E)²**.
σ = 12, E = 2 ⇒ n ≥ 138,3 ⇒ **n = 139**. {{neden:  ¦ Güven düzeyine karşılık gelen z değeriyle hata payını sınırla ¦ Eşitsizlikte kare alarak n'yi yalnız bırak ¦  ¦ Verilen σ ve E değerlerini örneklem büyüklüğü formülüne koy ¦ Gereken en küçük tam sayı için yukarı yuvarla}}

## 6. t, ki-kare ve F dağılımları (giriş)

- **t dağılımı**: anakütle normal, σ bilinmiyor ⇒ **T = (X̄ − μ)/(S/√n) ~ t(n − 1)**. Normale benzer ama kuyrukları daha kalın;
  n büyüdükçe N(0, 1)'e yaklaşır. t₀,₀₂₅;₉ = 2,262, t₀,₀₂₅;₂₄ = 2,064 (z₀,₀₂₅ = 1,96). {{neden:  ¦ Bilinmeyen σ yerine örneklem standart sapması S'yi koy}}
- **Ki-kare**: **(n − 1)S²/σ² ~ χ²(n − 1)** (normal anakütle). Sağa çarpık, pozitif. χ²₀,₀₂₅;₉ = 19,023, χ²₀,₉₇₅;₉ = 2,700.
- **F dağılımı**: iki örneklem varyansının oranı (S₁²/σ₁²)/(S₂²/σ₂²) ~ F(n₁ − 1, n₂ − 1).

- Küçük anakütleden (N) iadesiz çekişte SH = (σ/√n)·√((N − n)/(N − 1)). {{neden: -}}

## Sınavda nasıl çıkar?

- SH hesaplama, x̄ için olasılık (normal anakütle veya MLT).
- Toplam için MLT (asansör, paket, zar soruları).
- Örneklem oranı için olasılık; iki ortalama farkı.
- Gereken n; t tablosu okuma.
