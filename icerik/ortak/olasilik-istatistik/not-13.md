# İki Örneklem Testleri ve Ki-Kare Testleri

Mühendislikte çoğu soru bir **karşılaştırmadır**: iki malzemenin dayanımı farklı mı, yeni algoritma daha mı hızlı, iki vardiyanın
kusur oranı aynı mı? Kategorik verilerde ise "zar hilesiz mi?", "arıza türü vardiyaya bağlı mı?" gibi sorular sorulur. Bu hafta
**iki ortalama** (bağımsız ve eşleştirilmiş), **iki oran** testlerini ve **ki-kare uyum iyiliği** ile **bağımsızlık** testlerini
öğreniyoruz.

## 1. İki bağımsız ortalama

H₀: μ₁ = μ₂ (μ₁ − μ₂ = 0). {{neden: -}}

**(a) Büyük örneklemler** (veya σ'lar biliniyor): **Z = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂)**.
Örnek: n₁ = 50, x̄₁ = 78, s₁ = 10; n₂ = 60, x̄₂ = 74, s₂ = 12 ⇒ Z = 4/2,098 ≈ 1,907 < 1,96 ⇒ α = 0,05'te reddedilmez (p ≈ 0,057). {{neden:  ¦  ¦  ¦ Ortalamalar farkını standart hatasına bölüp kritik z değeriyle karşılaştır ¦ Test istatistiği kritik değerden küçük olduğu için sıfır hipotezi reddedilmez}}

**(b) Küçük örneklemler, eşit varyans varsayımı (birleştirilmiş t)**:
**s_p² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²)/(n₁ + n₂ − 2)**, **T = (x̄₁ − x̄₂)/(s_p√(1/n₁ + 1/n₂))**, s.d. n₁ + n₂ − 2.
Örnek: A: 12, 15, 11, 14, 13 (x̄ = 13, s² = 2,5); B: 16, 14, 17, 15, 18 (x̄ = 16, s² = 2,5).
s_p² = 2,5 ⇒ T = −3/(1,581·0,6325) = **−3,0**; |T| > t₀,₀₂₅;₈ = 2,306 ⇒ **reddedilir** (p ≈ 0,017).
Varyanslar belirgin farklıysa Welch t testi kullanılır. {{neden:  ¦  ¦  ¦ İki grubun serbestlik dereceleriyle ağırlıklandırılmış birleştirilmiş varyansı kur ¦ Ortalamalar farkını birleştirilmiş standart hataya bölerek t istatistiğini kur ¦ Test istatistiğinin mutlak değerini iki taraflı kritik t değeriyle karşılaştır ¦ Mutlak değer kritik sınırı aştığı için sıfır hipotezini reddet}}

## 2. Eşleştirilmiş t testi

Aynı birimler iki kez ölçülürse (önce/sonra, aynı parça iki cihazla) **farklar** dᵢ üzerinde tek örneklem t testi:
**T = d̄/(s_d/√n)**, s.d. n − 1.
Örnek: önce 72, 80, 65, 90, 78, 85; sonra 70, 76, 66, 84, 75, 80 ⇒ d = 2, 4, −1, 6, 3, 5; d̄ ≈ 3,167, s_d ≈ 2,483.
T = 3,167/(2,483/√6) ≈ **3,124** > t₀,₀₂₅;₅ = 2,571 ⇒ **reddedilir** (p ≈ 0,026).
Eşleştirme, birimler arası değişkenliği ortadan kaldırarak testi güçlendirir. {{neden:  ¦ Her birim için önce ve sonra ölçümlerinin farkını al ¦ Farklar dizisinin ortalamasını ve örneklem standart sapmasını belirle ¦ Eşleştirilmiş t istatistiğini kurup iki taraflı kritik t değeriyle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}

## 3. İki oran

H₀: p₁ = p₂. **Birleştirilmiş oran** p̄ = (x₁ + x₂)/(n₁ + n₂).
**Z = (p̂₁ − p̂₂)/√(p̄(1 − p̄)(1/n₁ + 1/n₂))**.
Örnek: 60/200 = 0,30 ve 45/250 = 0,18 ⇒ p̄ = 105/450 ≈ 0,2333; Z ≈ **2,99** > 1,96 ⇒ **reddedilir** (p ≈ 0,003). {{neden:  ¦  ¦  ¦  ¦ Toplam başarı sayısını toplam örneklem büyüklüğüne bölerek birleştirilmiş oranı bul ¦ Oran farkını birleştirilmiş standart hataya bölüp kritik z değeriyle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}

## 4. Ki-kare uyum iyiliği testi

Gözlenen frekanslar O ile H₀ altındaki beklenen frekanslar E karşılaştırılır:
**χ² = Σ(O − E)²/E**, s.d. = **k − 1** (k kategori; tahmin edilen her parametre için 1 daha düşülür). Tüm E ≥ 5 olmalıdır.

Örnek (zar, 120 atış, E = 20): O = 15, 22, 18, 25, 17, 23 ⇒ χ² = (25 + 4 + 4 + 25 + 9 + 9)/20 = **3,8** < χ²₀,₀₅;₅ = 11,07 ⇒
zarın hileli olduğuna dair kanıt yok. {{neden:  ¦ Gözlenen ile beklenen farklarının karelerini beklenen değere bölüp topla, kritik değerle karşılaştır ¦ Test istatistiği kritik değerden küçük olduğu için sıfır hipotezi reddedilmez}}

## 5. Ki-kare bağımsızlık testi

r × c olasılık tablosu; H₀: iki değişken bağımsız.
**E_ij = (satır toplamı × sütun toplamı)/n**, χ² = ΣΣ(O − E)²/E, **s.d. = (r − 1)(c − 1)**.

Örnek (vardiya × görüş, n = 100):

| | Memnun | Memnun değil | Toplam |
|---|---|---|---|
| Gündüz | 40 | 10 | 50 |
| Gece | 30 | 20 | 50 |
| Toplam | 70 | 30 | 100 |

E = 35, 15, 35, 15 ⇒ χ² = 25/35 + 25/15 + 25/35 + 25/15 ≈ **4,762** > χ²₀,₀₅;₁ = 3,841 ⇒
**reddedilir**: memnuniyet vardiyaya bağlı. {{neden:  ¦ Her hücre için farkın karesini beklenen değere bölüp topla, kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için bağımsızlık hipotezini reddet}}

## Sınavda nasıl çıkar?

- Bağımsız / eşleştirilmiş tasarımı ayırt etme; doğru testi seçme.
- Birleştirilmiş varyans ve t istatistiği; eşleştirilmiş farklar.
- İki oran testi (birleştirilmiş p̄ ile).
- Ki-kare: beklenen frekanslar, istatistik, serbestlik derecesi, karar.
