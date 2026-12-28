# Dislokasyonlar ve Mukavemet Artırma Mekanizmaları

Metallerin plastik şekil değiştirmesi dislokasyonların hareketiyle olur. Buradan önemli bir sonuç çıkar: **dislokasyon
hareketini zorlaştıran her şey metali daha mukavemetli (ve genellikle daha az sünek) yapar.** Bu hafta dislokasyonların
kaymasını, kayma sistemlerini, Schmid yasasını ve dört mukavemet artırma yolunu; ardından soğuk işlenmiş metalin
tavlanmasını (toparlanma, yeniden kristalleşme, tane büyümesi) inceliyoruz.

## 1. Dislokasyonlar ve kayma

- **Kenar dislokasyonu**: kristale yerleşmiş fazladan bir yarım atom düzleminin kenarı. **Vida dislokasyonu**: kayma
  sonucu oluşan sarmal dizilim. Gerçek dislokasyonlar çoğunlukla **karışıktır**.
- **Burgers vektörü b**: dislokasyonun yarattığı kafes çarpılmasının büyüklüğü ve yönü. Kenar dislokasyonunda çizgiye
  dik, vidada çizgiye paraleldir. Metallerde b, en sık paketli doğrultudaki atomlar arası uzaklığa eşittir:
  FCC'de |b| = a√2/2 (Cu: 0,3615 nm ⇒ 0,256 nm), BCC'de |b| = a√3/2 (Fe: 0,2866 nm ⇒ 0,248 nm).
- **Kayma**: dislokasyon, bağları teker teker kopararak ilerler (halının kırışığını iterek kaydırmaya benzer). Bütün bir
  düzlemi aynı anda kaydırmak çok daha büyük gerilme gerektirirdi; dislokasyonlar bu yüzden metalleri "kolay" şekillendirir.
- **Dislokasyon yoğunluğu**: birim hacimdeki toplam dislokasyon çizgi uzunluğu (mm/mm³ = mm⁻²). Tavlanmış metallerde
  ~10⁴–10⁶ mm⁻² (10¹⁰–10¹² m⁻²), ağır soğuk işlenmişte 10⁸–10¹⁰ mm⁻² (10¹⁴–10¹⁶ m⁻²).
- **Gerilme alanları**: kenar dislokasyonunun fazladan düzlem tarafında basma, öbür tarafında çekme bölgesi vardır.
  Dislokasyonlar bu alanlarla birbirini iter ya da çeker; pekleşmenin temeli budur.

## 2. Kayma sistemleri

Kayma en kolay **en sık paketli düzlemde** ve o düzlemin **en sık paketli doğrultusunda** olur. Düzlem + doğrultu =
**kayma sistemi**.

| Yapı | Kayma düzlemi | Doğrultu | Sistem sayısı | Örnek |
|---|---|---|---|---|
| FCC | {111} | ⟨110⟩ | 12 | Cu, Al, Ni |
| BCC | {110} (ayrıca {211}, {321}) | ⟨111⟩ | 12 (48'e kadar) | α-Fe, W |
| HSP | (0001) | ⟨112̄0⟩ | 3 | Mg, Zn |

Çok sayıda kayma sistemi olan FCC ve BCC metaller **sünek**, az sistemi olan HSP metaller görece **gevrektir**.

## 3. Schmid yasası

Çekme gerilmesi σ, kayma düzlemi ve doğrultusunda bir **çözünmüş kayma gerilmesi** oluşturur:

**τ_R = σ · cos φ · cos λ** {{neden: -}}

- φ: çekme ekseni ile kayma düzlemi normali arasındaki açı; λ: çekme ekseni ile kayma doğrultusu arasındaki açı.
- cos φ·cos λ: **Schmid çarpanı** (en fazla 0,5, φ = λ = 45° iken).
- Kayma, τ_R **kritik çözünmüş kayma gerilmesine τ_crss** ulaşınca başlar ⇒ tek kristalde akma: **σ_y = τ_crss/(cos φ cos λ)_maks**. {{neden:  ¦ Schmid yasasında τ_R yerine τ_crss yazıp σ_y değerini çek}}

**Örnek**: BCC demir tek kristalinde çekme [010] doğrultusunda, σ = 52 MPa. (110)[1̄11] sistemi için
cos φ = (110)·[010]/(√2·1) = 1/√2, cos λ = [1̄11]·[010]/(√3·1) = 1/√3 ⇒ Schmid çarpanı 0,408 ⇒ **τ_R ≈ 21,2 MPa**.
τ_crss = 30 MPa ise bu sistemde akma için σ_y = 30/0,408 ≈ **73,5 MPa** gerekir. {{neden:  ¦ İki vektörün skaler çarpımından açı kosinüslerini yaz ¦ cos φ ile cos λ değerlerini çarp ¦ Uygulanan gerilmeyi Schmid çarpanıyla çarp ¦ Kritik kayma gerilmesini Schmid çarpanına böl}}

Çok kristalli metalde taneler farklı yönelimlidir; en uygun yönelimli taneler önce kayar, komşu tanelerle uyum gerektiği için
akma dayanımı tek kristale göre daha yüksektir.

## 4. Mukavemet artırma mekanizmaları

Hepsinin ortak noktası **dislokasyon hareketini engellemektir.**

**a) Tane boyutunu küçültme (tane sınırı mukavemetlenmesi)**
Tane sınırında kayma düzlemi doğrultu değiştirir ve sınır düzensizdir; dislokasyonlar sınırda yığılır.
**Hall–Petch bağıntısı: σ_y = σ₀ + k_y · d^(−1/2)** (d: ortalama tane çapı).
İnce tane hem **mukavemeti hem tokluğu** artırır (nadir bir avantaj).
Örnek: d = 0,04 mm'de 150 MPa, d = 0,01 mm'de 230 MPa ⇒ k_y = 80/(10 − 5) = 16 MPa·mm^½, σ₀ = 70 MPa;
d = 0,0025 mm'de σ_y = 70 + 16·20 = **390 MPa**. {{neden:  ¦ İki veri noktasını Hall–Petch denklemine yazıp k_y ve σ₀ sabitlerini çöz ¦ Bulunan sabitleri ve yeni tane çapını Hall–Petch bağıntısında yerine koy}}

**b) Katı çözelti mukavemetlenmesi**
Yabancı atomlar kafeste çarpılma (gerilme alanı) yaratır; dislokasyonlarla etkileşerek onları kilitler. Alaşım elementi
oranı arttıkça σ_y ve TS artar, süneklik azalır (ör. Cu–Ni alaşımları saf Cu'dan mukavemetlidir).

**c) Pekleşme (soğuk işlem, deformasyon sertleşmesi)**
Oda sıcaklığında (yeniden kristalleşme sıcaklığının altında) plastik şekil değiştirme dislokasyon yoğunluğunu artırır;
dislokasyonlar birbirinin hareketini engeller.
**Soğuk işlem oranı: %CW = (A₀ − A_d)/A₀ · 100.**
%CW arttıkça σ_y ve TS artar, süneklik (%EL) azalır.
Örnek: 15,2 mm çaplı çubuk 12,2 mm'ye çekilirse %CW = (15,2² − 12,2²)/15,2²·100 ≈ **%35,6**. {{neden: Dairesel kesit alanları çapın karesiyle orantılı olduğundan çapları %CW formülünde kullan}}

**d) Çökelme (yaşlanma) sertleşmesi** ileride ısıl işlemler konusunda işlenecektir; ince ikinci faz parçacıkları
dislokasyonları engeller.

## 5. Toparlanma, yeniden kristalleşme ve tane büyümesi

Soğuk işlenmiş metal yüksek iç enerjili, sert ve az sünektir. Tavlama ile özellikler geri kazanılır:

1. **Toparlanma (recovery)**: dislokasyonlar yeniden düzenlenir, iç gerilmeler azalır; elektrik ve ısıl iletkenlik
   toparlanır; mekanik özellikler az değişir.
2. **Yeniden kristalleşme**: deformasyonsuz yeni eş eksenli taneler çekirdeklenip büyür; dislokasyon yoğunluğu düşer,
   mukavemet düşer, süneklik geri gelir. **Yeniden kristalleşme sıcaklığı**: 1 saatte tamamlandığı sıcaklık; saf
   metallerde genellikle **0,3–0,5 T_m** (kelvin). Soğuk işlem oranı arttıkça ve saflık arttıkça düşer. Örnek: Cu
   (T_m = 1358 K) için 0,4·T_m ≈ 543 K ≈ 270 °C.
3. **Tane büyümesi**: daha yüksek sıcaklık ya da uzun sürede büyük taneler küçükleri yutar (tane sınırı enerjisi azalır):
   **dⁿ − d₀ⁿ = K·t** (n çoğu zaman ≈ 2). Örnek: d₀ = 10 µm, 1 saatte d = 30 µm ⇒ K = 800 µm²/h; 3 saatte
   d = √(100 + 2400) = **50 µm**. {{neden:  ¦ Tane büyümesi bağıntısında verilenleri yazıp K sabitini çek ¦ K sabitini ve yeni süreyi aynı bağıntıda yerine koyup karekök al}}

**Sıcak işlem**: yeniden kristalleşme sıcaklığının üstünde yapılan şekillendirme; pekleşme oluşmaz, büyük şekil
değişimleri mümkündür. **Soğuk işlem**: altında yapılır; mukavemet artar, yüzey ve boyut hassasiyeti iyidir.

## Özet

- Kayma, dislokasyon hareketiyle en sık paketli düzlem/doğrultuda olur; FCC 12, BCC 12+, HSP 3 kayma sistemi.
- Schmid: τ_R = σ cos φ cos λ; akma τ_R = τ_crss olunca başlar (Schmid çarpanı ≤ 0,5). {{neden: -}}
- Mukavemet artırma: tane küçültme (Hall–Petch), katı çözelti, pekleşme (%CW), çökelme.
- Tavlama: toparlanma → yeniden kristalleşme (~0,3–0,5 T_m) → tane büyümesi (d² − d₀² = Kt).
