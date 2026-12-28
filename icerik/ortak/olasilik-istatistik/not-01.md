# Veri ve Tanımlayıcı İstatistik

Mühendislikte kararlar veriye dayanır: bir üretim hattındaki parça boyları, bir sunucunun yanıt süreleri, bir köprüdeki gerilme
ölçümleri… İstatistiğin ilk işi, ham sayı yığınını **birkaç anlamlı sayıya ve bir grafiğe** indirmektir. Bu hafta verinin
türlerini, **merkezi eğilim** (ortalama, medyan, mod) ve **yayılım** (varyans, standart sapma, çeyrekler arası açıklık) ölçülerini
ve **kutu grafiğini** öğreniyoruz.

## 1. Temel kavramlar

- **Anakütle (popülasyon)**: incelenen tüm birimler. Sayısal özetine **parametre** denir (μ, σ).
- **Örneklem**: anakütleden seçilen alt küme. Sayısal özetine **istatistik** denir (x̄, s).
- **Değişken türleri**:
  - **Nitel (kategorik)**: renk, kan grubu, arıza türü. Sıralı olabilir (memnuniyet: düşük/orta/yüksek).
  - **Nicel**: **kesikli** (hatalı parça sayısı) veya **sürekli** (uzunluk, süre).

## 2. Tablolar ve grafikler

- **Frekans tablosu**: her değer veya sınıf için frekans fᵢ, göreli frekans fᵢ/n, birikimli frekans.
- **Histogram**: sürekli veride sınıflar üzerinde dikdörtgenler. Şekli: simetrik, sağa çarpık (uzun sağ kuyruk), sola çarpık.
- **Çubuk / pasta grafiği**: kategorik veri.

## 3. Merkezi eğilim ölçüleri

Örnek veri (n = 10, bir hattaki çevrim süreleri, sn): **11, 12, 14, 15, 15, 15, 18, 18, 20, 22**.

- **Aritmetik ortalama**: x̄ = Σxᵢ / n = 160/10 = **16**. {{neden: Tüm verilerin toplamını veri sayısına böl}}
- **Medyan**: sıralı verinin ortası. n çiftse ortadaki iki değerin ortalaması: (15 + 15)/2 = **15**.
  n tekse (n + 1)/2'inci değer.
- **Mod**: en sık değer: **15**.

**Aykırı değere duyarlılık**: 1, 2, 3, 4, 100 verisinde x̄ = 22 ama medyan = 3. Ortalama uç değerlere çekilir, medyan **dirençlidir**.
Sağa çarpık dağılımda genellikle **mod < medyan < ortalama**.

## 4. Yayılım ölçüleri

- **Açıklık (range)**: en büyük − en küçük = 22 − 11 = 11.
- **Örneklem varyansı**: **s² = Σ(xᵢ − x̄)² / (n − 1)**. Yukarıda Σ(xᵢ − x̄)² = 108 ⇒ s² = 108/9 = **12**.
  Kısa yol: Σ(xᵢ − x̄)² = Σxᵢ² − n x̄². {{neden:  ¦  ¦ Kareler toplamını serbestlik derecesine böl ¦ Karelerin toplamından ortalama terimini çıkar}}
- **Standart sapma**: s = √12 ≈ **3,46** (verinin birimiyle).
- **Anakütle varyansı**: σ² = Σ(xᵢ − μ)²/N (n − 1 yerine N). Neden n − 1? 10. haftada: s² yansızdır.
- **Değişim katsayısı**: DK = s / x̄ × %100 = 3,46/16 ≈ **%21,7** (farklı birimli verileri karşılaştırmak için). {{neden: Standart sapmayı ortalamaya bölüp yüzdeye çevir}}

**Doğrusal dönüşüm**: y = ax + b ⇒ ȳ = a x̄ + b, s_y = |a| s_x. Örn. °C'de ortalama 20, s = 5 ⇒ °F'de 68 ve 9. {{neden:  ¦ Sabit terim ortalamayı kaydırır, standart sapmayı değiştirmez ¦  ¦ Santigrat-Fahrenhayt doğrusal dönüşümünü ortalama ve sapmaya uygula}}

## 5. Çeyrekler ve kutu grafiği

**Çeyrekler (bu derste kullanılan yöntem)**: medyan Q₂ veriyi ikiye böler; **Q₁ alt yarının, Q₃ üst yarının medyanıdır**
(n tekse ortadaki değer yarılara katılmaz). Farklı kitap/yazılımlar küçük farklarla başka yöntemler kullanabilir.

Örnek: alt yarı 11, 12, 14, 15, 15 ⇒ Q₁ = 14; üst yarı 15, 18, 18, 20, 22 ⇒ Q₃ = 18.
**Çeyrekler arası açıklık**: IQR = Q₃ − Q₁ = 4. {{neden:  ¦ Alt yarının ortanca değerini birinci çeyrek olarak al ¦ Üst yarının ortanca değerini üçüncü çeyrek olarak al ¦ }}

**Beş sayı özeti**: min, Q₁, Q₂, Q₃, maks = 11, 14, 15, 18, 22.

**Aykırı değer kuralı**: Q₁ − 1,5·IQR'den küçük veya Q₃ + 1,5·IQR'den büyük değerler. Burada sınırlar 8 ve 24 ⇒ aykırı yok.
Veriye 40 eklenirse (n = 11): Q₁ = 14, Q₂ = 15, Q₃ = 20, IQR = 6, üst sınır 29 ⇒ **40 aykırıdır**. {{neden: Aykırı değer kuralındaki alt ve üst sınırları belirle ¦ Tüm veriler bu iki sınır arasında kalır ¦ Yeni veriyle çeyrekleri ve üst sınırı güncelle ¦ Değer üst sınırı aştığı için aykırı sayılır}}

**Kutu grafiği**: Q₁'den Q₃'e kutu, içinde medyan çizgisi; bıyıklar aykırı olmayan en uç değerlere; aykırılar ayrı nokta.

## 6. Gruplanmış veri

Sınıf orta noktaları mᵢ ile: x̄ ≈ Σmᵢfᵢ / n, s² ≈ Σ(mᵢ − x̄)²fᵢ / (n − 1).
Örnek: 0–10: 5, 10–20: 12, 20–30: 18, 30–40: 10, 40–50: 5 (n = 50) ⇒ x̄ ≈ (25 + 180 + 450 + 350 + 225)/50 = **24,6**.
Medyan sınıfı 20–30 (birikimli 17 → 35): medyan ≈ L + ((n/2 − F)/f)·h = 20 + (25 − 17)/18 · 10 ≈ **24,44**. {{neden: Her sınıftaki verileri orta noktasında toplanmış varsay ¦  ¦ Sınıf orta noktalarını frekanslarla çarpıp toplayarak n'e böl ¦ Medyan sınıfı içinde doğrusal enterpolasyon formülünü uygula}}

## Sınavda nasıl çıkar?

- Küçük bir veri setinde ortalama, medyan, mod, varyans, standart sapma.
- Beş sayı özeti, IQR, aykırı değer tespiti ve kutu grafiği.
- Doğrusal dönüşümün ortalama ve standart sapmaya etkisi.
- Gruplanmış veride ortalama ve medyan; çarpıklık yorumu.
