# Kristal Kusurları

Gerçek kristaller kusursuz değildir. Kusurlar çoğu zaman bir "hata" değil, **özelliklerin kaynağıdır**: difüzyon boşluklar
sayesinde olur, metaller dislokasyonlar sayesinde şekil değiştirir, alaşımlar katı çözelti sayesinde sertleşir, ince taneli
metaller daha mukavemetlidir. Bu hafta kusurları boyutlarına göre sınıflandırıyor, **boşluk derişimini** ve **alaşım
bileşimini** hesaplıyoruz.

## 1. Noktasal kusurlar

- **Boşluk (vacancy)**: normalde dolu olan bir kafes noktası boştur. Her kristalde termodinamik olarak **mutlaka** bulunur
  (entropiyi artırır).
- **Kendiliğinden arayer (self-interstitial)**: aynı türden bir atom kafes noktaları arasına sıkışır; büyük çarpılma yaratır,
  derişimi çok düşüktür.
- **Denge boşluk sayısı**: **N_v = N·exp(−Q_v/(kT))** {{neden: -}}
  - N: birim hacimdeki kafes noktası (atom) sayısı, **N = N_A·ρ/A**
  - Q_v: boşluk oluşum enerjisi (eV/atom), k = 8,62×10⁻⁵ eV/K, T kelvin.

**Örnek (bakır, 1000 °C)**: ρ = 8,4 g/cm³, A = 63,5 g/mol, Q_v = 0,9 eV.
N = 6,022×10²³·8,4/63,5 ≈ 7,97×10²² cm⁻³ = **7,97×10²⁸ m⁻³**.
N_v/N = exp(−0,9/(8,62×10⁻⁵·1273)) ≈ 2,74×10⁻⁴ ⇒ **N_v ≈ 2,2×10²⁵ m⁻³** (yaklaşık her 3650 noktadan biri boş).
Aynı bakır 500 °C'de: N_v/N ≈ 1,36×10⁻⁶; oda sıcaklığında ≈ 6×10⁻¹⁶. Boşluk derişimi sıcaklıkla **üstel** artar. {{neden:  ¦ Birim hacimdeki atom sayısını Avogadro sayısı, ρ ve A ile yaz ¦ Sıcaklığı Kelvin'e çevirip denge boşluk oranında yerine koy ¦ Boşluk oranını toplam atom sayısı N ile çarp ¦ Aynı üstel bağıntıyı daha düşük sıcaklıklarda uygula}}

**Q_v'yi bulma**: iki sıcaklıktaki N_v biliniyorsa ln(N_v/N) = −Q_v/(kT) kullanılır.

## 2. Safsızlıklar ve katı çözeltiler

Saf metal pratikte yoktur; ayrıca istenerek **alaşım elementi** katılır. Ana metal **çözen (solvent)**, eklenen **çözünen
(solute)**dür.

- **Yer alan (substitutional) katı çözelti**: çözünen atom, çözen atomunun yerini alır (Cu–Ni, Cu–Zn).
- **Arayer (interstitial) katı çözelti**: küçük atom (C, N, H, B) boşluklara girer (çelikte Fe–C).

**Hume-Rothery kuralları** (geniş yer alan çözünürlüğü için):
1. Atom yarıçapı farkı **≤ %15**.
2. **Aynı kristal yapı**.
3. Elektronegatiflikler **yakın** (çok farklıysa bileşik oluşur).
4. **Değerlik**: diğer şartlar eşitse metal, daha yüksek değerlikli metali daha çok çözer.
Örnek: Cu (0,128 nm, FCC) – Ni (0,125 nm, FCC): fark %2,3, benzer elektronegatiflik, ikisi de +2 ⇒ **tam çözünürlük**.

**Arayer boşlukları** (R: çözen atom yarıçapı):
| Yapı | Oktahedral r/R | Tetrahedral r/R |
|---|---|---|
| FCC | 0,414 | 0,225 |
| BCC | 0,155 | 0,291 |
Karbon (r ≈ 0,071 nm) FCC γ-demirin oktahedral boşluğundan (≈ 0,053 nm) bile büyüktür; BCC α-demirin boşlukları (≈ 0,036 nm)
çok daha küçüktür. Bu yüzden C, **γ-Fe'de (%2,14'e kadar) α-Fe'den (%0,022) çok daha fazla çözünür**.

## 3. Bileşim hesabı

**Ağırlık yüzdesi**: C₁ = m₁/(m₁ + m₂)·100. **Atom yüzdesi**: C₁' = n₁/(n₁ + n₂)·100, n = m/A. {{neden: -}}

**Ağırlık → atom**: **C₁' = (C₁/A₁)/(C₁/A₁ + C₂/A₂)·100**.
**Atom → ağırlık**: **C₁ = C₁'A₁/(C₁'A₁ + C₂'A₂)·100**. {{neden: -}}

Örnekler:
- Pirinç %30 Zn (ağ.) (A_Zn = 65,38, A_Cu = 63,55) ⇒ **%29,4 Zn (atom)**. {{neden:  ¦ Ağırlık yüzdesinden atom yüzdesine dönüşüm formülünü uygula}}
- Al–%5 Cu (ağ.) (A_Al = 26,98) ⇒ **%2,19 Cu (atom)** (Cu ağır olduğu için atom yüzdesi küçük).
- Fe–%4 C (atom) ⇒ **%0,89 C (ağ.)**.

## 4. Çizgisel kusurlar: dislokasyonlar

- **Kenar dislokasyonu**: kristale yarım bir atom düzlemi sokulmuş gibidir; çizginin üstünde basma, altında çekme gerilmesi.
- **Vida dislokasyonu**: kristalin bir kısmı diğerine göre bir atom aralığı kaydırılmış gibidir (sarmal rampa).
- **Karma dislokasyon**: ikisinin birleşimi; gerçek dislokasyonların çoğu böyledir.
- **Burgers vektörü b**: dislokasyon çevresinde kapalı devre çizildiğinde kapanmayan fark. Kenar: b ⊥ çizgi; vida: b ∥ çizgi.
  Metallerde b en sıkı doğrultudadır ve büyüklüğü atomlar arası uzaklıktır:
  FCC b = (a/2)⟨110⟩, |b| = a√2/2 = 2R (Cu: 0,256 nm); BCC b = (a/2)⟨111⟩, |b| = √3a/2 = 2R (Fe: 0,248 nm). {{neden: FCC en sıkı doğrultusundaki atomlar arası uzaklığı Burgers vektörü olarak yaz ¦ BCC en sıkı doğrultusundaki atomlar arası uzaklığı Burgers vektörü olarak yaz}}
- Plastik şekil değiştirme **dislokasyonların hareketiyle** olur (7. hafta). Dislokasyon yoğunluğu: tavlanmış metalde
  ~10¹⁰–10¹² m⁻², soğuk işlenmiş metalde ~10¹⁴–10¹⁶ m⁻².

## 5. Yüzeysel kusurlar

- **Dış yüzeyler**: bağları eksik atomlar ⇒ yüzey enerjisi.
- **Tane sınırları**: farklı yönlenmiş iki tane arasındaki geçiş bölgesi. Düşük açılı (birkaç derece, dislokasyon dizisi) veya
  yüksek açılı. Tane sınırları dislokasyon hareketini engeller, difüzyon ve korozyon burada hızlıdır.
- **İkiz sınırları**: iki tarafın ayna simetrisi oluşturduğu özel sınır (tavlama ve mekanik ikizler).
- **İstif hataları**: FCC'de ...ABCABC... dizisinin bozulması.

## 6. Hacimsel kusurlar

Gözenekler, çatlaklar, yabancı kalıntılar (inklüzyonlar), farklı fazlar. Döküm ve kaynakta önemli; mukavemeti ve yorulma ömrünü
düşürür.

## 7. Tane boyutu

- **ASTM tane boyutu numarası n**: 100× büyütmede inç² başına tane sayısı **N = 2ⁿ⁻¹**. n büyüdükçe tane **küçülür**.
  Örnek: n = 6 ⇒ N = 32 tane/inç² (100×'te) ≈ 496 tane/mm² (gerçek yüzeyde, 1 inç = 25,4 mm, alan büyütmenin karesiyle küçülür).
  Ters örnek: 100×'te 45 tane/inç² ⇒ n = 1 + log₂45 ≈ **6,5**. {{neden:  ¦  ¦ ASTM tane boyutu bağıntısında N değerini yazıp n değerini çek}}
- Başka büyütmede M: N_M(M/100)² = 2ⁿ⁻¹.
- **Ortalama kesişme uzunluğu**: mikrograf üzerine çizgiler çizilir; ℓ̄ = toplam çizgi uzunluğu / (kesişme sayısı × M).

## 8. Kusurların incelenmesi

Optik mikroskop (parlatma + dağlama: tane sınırları daha hızlı aşınır), taramalı elektron mikroskobu (SEM), geçirimli elektron
mikroskobu (TEM: dislokasyonlar görülür), atomik kuvvet mikroskobu.

## Sınavda nasıl çıkar?

- N = N_Aρ/A ve N_v = N exp(−Q_v/kT); iki sıcaklıktan Q_v bulma.
- Hume-Rothery kurallarıyla çözünürlük tahmini; arayer boşluk boyutları.
- Ağırlık ↔ atom yüzdesi dönüşümü.
- Kenar/vida dislokasyonu, Burgers vektörü; tane sınırı türleri; ASTM tane numarası.
