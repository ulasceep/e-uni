# Yapay Zekâ ve Güncel Teknolojiler

Telefonunuzun yüzünüzü tanıması, e-postaların spam klasörüne düşmesi, bir sohbet botunun sorunuza yanıt vermesi… Bunların arkasında
**makine öğrenmesi** vardır. Bu hafta yapay zekâ–makine öğrenmesi–derin öğrenme ayrımını, öğrenme türlerini, basit sınıflandırıcıları
(k-en yakın komşu, algılayıcı), bir modelin başarısını ölçen **doğruluk, kesinlik, duyarlılık, F1** hesaplarını, bulut bilişimi,
nesnelerin internetini ve etik sorunları ele alıyoruz.

## 1. YZ, ML, DL

- **Yapay zekâ (YZ)**: insan zekâsı gerektiren işleri (algılama, akıl yürütme, karar) yapan sistemler. Kural tabanlı uzman sistemler de YZ'dir.
- **Makine öğrenmesi (ML)**: kuralları elle yazmak yerine **veriden öğrenen** yöntemler (YZ'nin alt kümesi).
- **Derin öğrenme (DL)**: çok katmanlı **yapay sinir ağları** ile öğrenme (ML'nin alt kümesi); görüntü, ses, dil (büyük dil modelleri).
- **Dar (zayıf) YZ**: belirli bir işte uzman (satranç, yüz tanıma). **Genel YZ**: insan gibi her alanda — henüz yok.

## 2. Öğrenme türleri

| Tür | Veri | Görev | Örnek |
|---|---|---|---|
| **Denetimli** | Etiketli (girdi + doğru çıktı) | **Sınıflandırma** (kategori), **regresyon** (sayı) | Spam tespiti, ev fiyatı tahmini |
| **Denetimsiz** | Etiketsiz | **Kümeleme**, boyut azaltma | Müşteri segmentasyonu |
| **Pekiştirmeli** | Ödül/ceza | Eylem politikası öğrenme | Oyun oynayan ajan, robot |

**Veri bölme**: eğitim (ör. %80) ve test (%20) kümesi; model test verisini eğitimde **görmemelidir**.
**Aşırı öğrenme (overfitting)**: eğitimde çok iyi, yeni veride kötü (ezber). **Eksik öğrenme**: ikisinde de kötü.

## 3. Basit modeller

**k-en yakın komşu (k-NN)**: yeni noktaya en yakın k eğitim örneğinin çoğunluk sınıfı verilir (uzaklık genellikle Öklid).

**Doğrusal regresyon**: ŷ = a + bx; b = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², a = ȳ − b x̄.
Örnek (1,2), (2,4), (3,5), (4,4), (5,5): x̄ = 3, ȳ = 4, b = 0,6, a = 2,2 ⇒ x = 6 için ŷ = 5,8.
Hata ölçüsü **MSE** = (1/n) Σ (y − ŷ)². {{neden:  ¦ En küçük kareler yöntemiyle eğim b ve kesişim a katsayılarını yaz ¦ Veri noktalarından ortalamaları ve regresyon katsayılarını çıkar ¦ Bulunan a ve b değerleriyle doğrusal modelde tahmin üret ¦ Gerçek ve tahmini değer farklarının karelerinin ortalamasını tanımla}}

**Algılayıcı (perceptron)**: çıktı = 1 eğer w·x + b > 0, değilse 0. w = (0,5; −0,4), b = 0,1, x = (1, 2):
0,5 − 0,8 + 0,1 = −0,2 ⇒ **0**. Sinir ağları bu yapay nöronların katmanlar hâlinde bağlanmasıdır. {{neden: Ağırlık ve giriş vektörlerinin iç çarpımına yanlılık değeri b'yi ekle ¦ Toplam sıfırdan küçük olduğu için basamak fonksiyonu sıfır üretir}}

**k-ortalamalar (k-means)**: k merkez seç → her noktayı en yakın merkeze ata → merkezleri ortalama olarak güncelle → değişim bitene dek tekrarla.

## 4. Değerlendirme ölçütleri

**Karışıklık matrisi** (pozitif = "hasta", "spam" gibi aranan sınıf):

| | Tahmin + | Tahmin − |
|---|---|---|
| **Gerçek +** | TP (doğru pozitif) | FN (yanlış negatif) |
| **Gerçek −** | FP (yanlış pozitif) | TN (doğru negatif) |

- **Doğruluk** = (TP + TN) / toplam
- **Kesinlik (precision)** = TP / (TP + FP) — "pozitif dediklerimin ne kadarı gerçekten pozitif?"
- **Duyarlılık (recall)** = TP / (TP + FN) — "gerçek pozitiflerin ne kadarını yakaladım?"
- **F1** = 2 · K · D / (K + D)
- **Özgüllük** = TN / (TN + FP)

**Örnek**: TP = 40, FP = 10, FN = 20, TN = 130 (200 örnek) ⇒ doğruluk 0,85, kesinlik 0,80, duyarlılık 0,667, F1 ≈ 0,727. {{neden:  ¦ Karmaşıklık matrisi değerlerini ilgili değerlendirme ölçütü tanımlarında yerine koy}}

> ⚠️ **Dengesiz veri**: 1000 e-postanın 10'u spam olsun; "hiçbiri spam değil" diyen model **%99 doğruluk** alır ama duyarlılığı **0**'dır.
> Bu yüzden doğruluk tek başına yanıltıcıdır.

Hangi ölçüt? Hastalık taramasında **duyarlılık** (hasta kaçırmamak), spam filtresinde **kesinlik** (önemli e-postayı spam'e atmamak).

## 5. Bulut bilişim ve nesnelerin interneti

| Model | Sağlanan | Örnek |
|---|---|---|
| **IaaS** | Sanal makine, depolama, ağ | Sanal sunucu kiralama |
| **PaaS** | Uygulama çalıştırma platformu | Kodunuzu yükleyip yayına alma (Vercel benzeri) |
| **SaaS** | Hazır yazılım | E-posta, ofis uygulamaları |

Avantajlar: ölçeklenebilirlik, kullandıkça öde, bakım yükünün azalması. Riskler: bağımlılık, veri gizliliği, bağlantı gereksinimi.

**Nesnelerin interneti (IoT)**: algılayıcılı, ağa bağlı cihazlar (akıllı sayaç, tarım sensörü). 1000 sensör her 10 s'de 100 B gönderirse
günde 1000 · 100 · 8640 = **864 MB** veri. Sorunlar: güvenlik (varsayılan parolalar), enerji, veri hacmi. **Uç bilişim (edge)**: veriyi
kaynağa yakın işleme.

## 6. Etik ve toplumsal etkiler

- **Önyargı (bias)**: geçmiş verideki ayrımcılığı öğrenen model (işe alımda cinsiyet önyargısı).
- **Açıklanabilirlik**: kararın gerekçesinin anlaşılması (kredi reddi).
- **Gizlilik**: kişisel verilerle eğitim, yüz tanıma ile gözetim.
- **Sorumluluk**: otonom aracın kazasında kim sorumlu?
- **Yanlış bilgi**: sahte görüntü/ses (deepfake), uydurma ("halüsinasyon") yanıtlar.
- **İstihdam** üzerindeki etkiler.

## Sınavda nasıl çıkar?

- YZ/ML/DL ilişkisi; öğrenme türlerine örnek eşleştirme; sınıflandırma–regresyon–kümeleme ayrımı.
- Karışıklık matrisinden doğruluk, kesinlik, duyarlılık, F1; dengesiz veri yorumu.
- k-NN ile sınıf tahmini, algılayıcı çıktısı, basit regresyon doğrusu.
- IaaS/PaaS/SaaS; IoT veri hacmi; etik vakaları değerlendirme.
