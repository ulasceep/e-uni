# Kirişlerde Kayma Gerilmeleri

Kirişte eğilme momenti değişiyorsa (V ≠ 0) kesitte normal gerilmenin yanında **kayma gerilmesi** de oluşur. Bu hafta
**kayma formülünü**, dikdörtgen ve I kesitlerdeki dağılımı ve yapma kirişlerdeki bağlantıların hesabı için
**kayma akışını** öğreniyoruz.

## 1. Kayma neden oluşur?

Kirişten dx boyunda bir parça kesip üst kısmını ayırırsak, iki yüzündeki eğilme gerilmeleri farklıdır (M ve M + dM).
Bu farkı dengeleyen kuvvet, ayrılan parçanın alt yüzündeki **yatay kayma** kuvvetidir. Kayma gerilmeleri çiftler hâlinde
oluştuğundan (τ_yatay = τ_düşey) kesitte düşey kayma gerilmesi de aynı değerdedir.

Gözlem: üst üste konmuş, yapıştırılmamış kalaslar eğilince birbirine göre kayar; yapıştırılınca bu kaymayı yapıştırıcı
engeller ve kayma gerilmesi taşır.

## 2. Kayma formülü

**τ = V·Q / (I·t)** {{neden: -}}

- V: kesitteki kesme kuvveti; I: tüm kesitin tarafsız eksene göre atalet momenti.
- t: gerilmenin hesaplandığı noktadaki **kesit genişliği**.
- **Q = A′·ȳ′**: hesap noktasının üstünde (veya altında) kalan alanın tarafsız eksene göre **statik momenti**
  (A′: o alan, ȳ′: ağırlık merkezinin tarafsız eksene uzaklığı).
- Q tarafsız eksende en büyüktür; üst ve alt yüzlerde sıfırdır.

## 3. Dikdörtgen kesit

Q = (b/2)(h²/4 − y²) ⇒ τ dağılımı **parabolik**: {{neden: Kesitin y üzerindeki alanının statik momentini yaz ¦ Q ifadesini kayma formülüne koyunca y ile karesel değişir}}

**τ = (V/2I)(h²/4 − y²)**,   **τ_max = 1,5·V/A** (tarafsız eksende)

- Örnek: 100 × 200 mm, V = 40 kN ⇒ τ_max = 1,5·40 000/20 000 = **3 MPa**; y = 50 mm'de Q = 375 000 mm³ ⇒ τ ≈ 2,25 MPa. {{neden:  ¦ Dikdörtgen kesitte en büyük kayma gerilmesi bağıntısını uygula ¦ y üzerindeki alanın statik momentini A′ȳ′ ile belirle ¦ Bulunan Q değerini kayma formülünde yerine koy}}
- Dolu daire: **τ_max = 4V/(3A)**; ince cidarlı boru: **τ_max ≈ 2V/A**. {{neden: -}}

## 4. I kesitler

- Başlıklar geniş (t büyük) olduğundan kayma gerilmesi orada çok küçüktür; **gövdede** t küçük, τ büyüktür.
- Gövde–başlık birleşiminde t aniden değişir ⇒ τ sıçrar.
- Örnek: 200 × 300 I profil (başlık 200 × 20, gövde 10 × 260), V = 100 kN, I = 1,717×10⁸ mm⁴:
  - Tarafsız eksende Q = 200·20·140 + 10·130·65 = 644 500 mm³ ⇒ **τ_max ≈ 37,5 MPa**. {{neden: Başlık ve üst gövde parçalarının statik momentlerini topla ¦ Gövde kalınlığı ve Q değerini kayma formülüne yerleştir}}
  - Gövde–başlık birleşiminde (gövdede) Q = 560 000 ⇒ τ ≈ 32,6 MPa; başlıkta ≈ 1,6 MPa. {{neden: Yalnızca üst başlığın statik momentini al ¦ Aynı Q için önce gövde sonra başlık genişliğini kullan}}
- Pratik yaklaşım: **τ_ort ≈ V/(t_gövde·h_gövde)** ≈ 38,5 MPa. Kesme kuvvetinin büyük kısmını gövde, eğilme momentinin
  büyük kısmını başlıklar taşır.

## 5. Kayma akışı ve bağlantılar

Yapma (birleşik) kirişlerde parçaları birleştiren çivi, bulon, kaynak veya yapıştırıcı, birim boydaki kayma kuvvetini
taşır:

**q = V·Q / I** (N/mm) {{neden: -}}

- Q: bağlanan parçanın (ör. başlığın) tarafsız eksene göre statik momenti.
- Bağlantı aralığı: **s = F_bağ / q** (F_bağ: bir bağlantı elemanının kapasitesi; bir kesitte n eleman varsa n·F_bağ).
- Örnek: iki 50 × 150 mm kalastan T kiriş (başlık 150 × 50 üstte, gövde 50 × 150): ȳ = 125 mm alttan,
  I = 5,31×10⁷ mm⁴, Q_başlık = 7500·50 = 375 000 mm³. V = 3 kN ⇒ q ≈ 21,2 N/mm; çivi kapasitesi 1 kN ise
  **s ≈ 47 mm** ⇒ 45 mm aralık seçilir. {{neden: Kesit atalet momentini ve başlığın statik momentini belirle ¦  ¦ V, Q_başlık ve I değerlerini kayma akışı formülüne koy ¦ Çivi dayanımını kayma akışı q değerine bölerek aralığı bul ¦ Güvenli tarafta kalmak için aralığı aşağı yuvarla}}
- Kayma akışı V ile orantılıdır: mesnet yakınında bağlantılar sık, açıklık ortasında seyrek konabilir.

## 6. Kısa kirişler ve tasarım

- Dikdörtgen kesitli basit kirişte σ_max/τ_max ≈ 2L/h (ortadan tekil yük). Uzun kirişlerde eğilme, **kısa ve derin
  kirişlerde** ve ahşapta (lif doğrultusunda kayma dayanımı düşük) **kayma** belirleyici olabilir.
- Tasarım: önce eğilmeye göre boyutlandır (S ≥ M/σ_em), sonra **τ_max ≤ τ_em** kontrol et.

## Özet

- τ = VQ/(It); Q = A′ȳ′; tarafsız eksende en büyük. {{neden: -}}
- Dikdörtgen τ_max = 1,5V/A; daire 4V/(3A); ince boru 2V/A.
- I profilde kesmeyi gövde taşır: τ ≈ V/(t_w h_w).
- Kayma akışı q = VQ/I; bağlantı aralığı s = F/q. {{neden: -}}
