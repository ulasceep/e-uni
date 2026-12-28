# Seramikler ve Polimerler

Metallerin ardından iki büyük malzeme sınıfına geçiyoruz. **Seramikler** iyonik/kovalent bağlı, sert, yüksek sıcaklığa
dayanıklı ama gevrek malzemelerdir. **Polimerler** uzun karbon zincirli, hafif, kolay şekillenen ama düşük sıcaklıklarda
bile özellikleri değişen malzemelerdir. Bu hafta yapılarını ve mekanik davranışlarını inceliyoruz.

## 1. Seramik kristal yapıları

Seramikler metal ve ametal atomlarından oluşur; bağ çoğunlukla **iyonik** (kısmen kovalent). Yapıyı iki ilke belirler:
(1) kristal **elektriksel olarak nötr** olmalı, (2) katyon çevresindeki anyon sayısı (**koordinasyon sayısı**) iyon
yarıçapları oranına r_K/r_A bağlıdır:

| r_K/r_A | Koordinasyon sayısı | Düzen |
|---|---|---|
| < 0,155 | 2 | doğrusal |
| 0,155–0,225 | 3 | üçgen |
| 0,225–0,414 | 4 | dörtyüzlü |
| 0,414–0,732 | 6 | sekizyüzlü |
| 0,732–1,0 | 8 | kübik |

- **AX tipi**: **NaCl (kaya tuzu)**: r_Na/r_Cl = 0,102/0,181 ≈ 0,56 ⇒ KS = 6; FCC anyon kafesi, birim hücrede 4 Na⁺ + 4 Cl⁻.
  **CsCl**: 0,170/0,181 ≈ 0,94 ⇒ KS = 8 (BCC değil, basit kübik iki iç içe kafes). **ZnS (çinko sülfür)**: KS = 4. {{neden: Katyon yarıçapını anyon yarıçapına böl ¦ Yarıçap oranına karşılık gelen koordinasyon sayısını tablodan belirle ¦ Katyon yarıçapını anyon yarıçapına böl ¦ Yarıçap oranına karşılık gelen koordinasyon sayısını tablodan belirle ¦ }}
- **AₘXₚ tipi**: **CaF₂ (florit)**; **ABₘXₚ**: **BaTiO₃ (perovskit)**.
- **Yoğunluk**: ρ = n′(ΣA_K + ΣA_A)/(V_C·N_A), n′: birim hücredeki formül birimi sayısı.
  Örnek NaCl: a = 2(r_Na + r_Cl) = 0,566 nm, n′ = 4 ⇒ ρ = 4·58,44/((0,566×10⁻⁷)³·6,022×10²³) ≈ **2,14 g/cm³**. {{neden:  ¦ Kenar boyunca değen iyonların yarıçaplarından kafes parametresi a değerini yaz ¦ Seramik teorik yoğunluk formülünde a değerini santimetreye çevirip yerine koy}}

## 2. Silikatlar, karbon ve cam

- **Silikatlar**: temel birim **SiO₄⁴⁻ dörtyüzlüsü**. Dörtyüzlüler köşelerinden birleşerek zincir, tabaka (killer, mika) ya da
  üç boyutlu ağ (silika SiO₂: kuvars, kristobalit) oluşturur.
- **Silika camı**: aynı dörtyüzlülerin **düzensiz (amorf)** ağı. Na₂O, CaO gibi **ağ değiştiriciler** ağı kırar, erime ve
  şekillendirme sıcaklığını düşürür (pencere camı: soda–kireç–silika). B₂O₃ de SiO₂ gibi **ağ yapıcıdır**; Al₂O₃, TiO₂ gibi **ara oksitler** ağa katılıp özellikleri ayarlar.
- **Karbon**: elmas (kovalent, en sert), grafit (tabakalı, yağlayıcı, iletken), fullerenler, karbon nanotüp, grafen.
- **Kusurlar**: seramiklerde nötrlük korunmalıdır ⇒ **Frenkel** (katyon boşluk + aynı katyonun ara yer atomu) ve
  **Schottky** (bir katyon + bir anyon boşluğu çifti, yük oranında) kusurları.

## 3. Seramiklerin mekanik özellikleri ve üretimi

- Oda sıcaklığında **gevrektir**: iyonik bağda kayma, aynı yüklü iyonları yan yana getireceği için zordur; kovalent bağ
  yönlüdür. Kırılmadan önce neredeyse plastik şekil değiştirme olmaz.
- Gerçek kırılma dayanımı teorik değerden çok düşüktür; **gözenek ve mikroçatlaklar** gerilme yığar. Dayanımda büyük
  saçılma görülür (en büyük kusura bağlı) ⇒ istatistiksel (Weibull) tasarım.
- Basma dayanımı çekmeye göre çok yüksektir (~10 kat); bu yüzden çekme yerine **eğme deneyi** kullanılır:
  - Dikdörtgen kesit, üç nokta eğme: **σ_fs = 3F_fL/(2bd²)**.
    Örnek: F = 300 N, L = 40 mm, b = 10 mm, d = 5 mm ⇒ σ_fs = **72 MPa**. {{neden:  ¦  ¦ Üç nokta eğme dayanımı formülünde verilen boyut ve kuvveti yerine koy}}
  - Dairesel kesit: σ_fs = F_fL/(πR³).
- **Gözenekliliğin etkisi**: E = E₀(1 − 1,9P + 0,9P²). Örnek: Al₂O₃ E₀ = 393 GPa, P = 0,05 ⇒ E ≈ **357 GPa**. Dayanım da
  gözeneklilikle üstel azalır. {{neden:  ¦  ¦ Gözeneklilik oranı P ve E₀ değerini formülde yerine koy}}
- Yüksek sıcaklıkta camlarda **viskoz akış** ile şekillendirme yapılır (ergime, yumuşama, tavlama, gerinim noktaları).
- **Üretim**: cam şekillendirme (presleme, üfleme, çekme); **toz işleme**: kuru presleme, döküm (slip casting), ardından
  **sinterleme** (tozlar difüzyonla birleşir, gözenekler küçülür, parça çeker). Cam için **temperleme** (yüzeye basma
  gerilmesi; ani soğutma) dayanımı artırır.
- İleri seramikler: Al₂O₃, SiC, Si₃N₄, ZrO₂ (dönüşüm toklaşması), piezoelektrikler.

## 4. Polimer molekülleri ve molekül ağırlığı

- Polimer: çok sayıda **mer (tekrar birimi)** içeren uzun zincir. Örnekler: polietilen (–CH₂–CH₂–, m = 28,05 g/mol),
  PVC (62,50), PTFE (100,02), polipropilen (42,08), polistiren (104,15).
- Zincirler aynı uzunlukta değildir ⇒ ortalama molekül ağırlıkları:
  - **Sayıca ortalama**: M̄_n = Σx_iM_i (x_i: mol/sayı oranı).
  - **Ağırlıkça ortalama**: M̄_w = Σw_iM_i (w_i: kütle oranı). Her zaman M̄_w ≥ M̄_n; **çoklu dağılım indeksi** M̄_w/M̄_n.
  Örnek: x = 0,2 / 0,5 / 0,3 için M = 10 000 / 20 000 / 30 000 g/mol ⇒ M̄_n = 21 000, M̄_w ≈ 23 300 g/mol. {{neden:  ¦  ¦  ¦ Sayıca ortalama için x_iM_i toplamını, ağırlıkça ortalama için w_iM_i toplamını al}}
- **Polimerleşme derecesi**: **DP = M̄_n/m**. Örnek: M̄_n = 200 000 g/mol PE ⇒ DP ≈ **7130**. {{neden: Sayıca ortalama molekül ağırlığını tekrar birimi ağırlığına böl ¦  ¦ Verilen M̄_n değerini polietilenin tekrar birimi ağırlığına böl}}
- Zincir yapıları: **doğrusal**, **dallanmış** (yoğunluk düşer), **çapraz bağlı**, **ağ**. Yan grupların dizilişi
  (taktisite): izotaktik, sindiyotaktik, ataktik. Kopolimerler: rastgele, ardışık, blok, aşı.

## 5. Termoplastik ve termoset; kristallik

- **Termoplastik**: ısıtılınca yumuşar, soğuyunca sertleşir, **tekrar şekillendirilebilir/geri dönüştürülebilir**;
  genellikle doğrusal ya da az dallı (PE, PP, PVC, PS, PET, naylon).
- **Termoset**: kürlenme sırasında **çapraz bağ ağı** oluşur; ısıtılınca yumuşamaz, yüksek sıcaklıkta bozunur; daha sert ve
  boyutsal kararlı (epoksi, fenol-formaldehit, polyester reçine).
- **Elastomer**: hafif çapraz bağlı, oda sıcaklığı camsı geçişin üstünde; büyük elastik uzama (kauçuk; kükürtle
  **vulkanizasyon**).
- **Kristallik**: zincirlerin bir kısmı düzenli (katlanmış zincir lamelleri, **sferülitler**) dizilir, geri kalanı amorftur.
  - Kristallik % = ρ_c(ρ_s − ρ_a)/[ρ_s(ρ_c − ρ_a)] × 100. Örnek PE: ρ_c = 0,998, ρ_a = 0,870, ρ_s = 0,925 g/cm³ ⇒ ≈ **%46**. {{neden:  ¦  ¦ Kristal, amorf ve numune yoğunluklarını kristallik formülüne yerleştir}}
  - Kristalliği artıran: doğrusal zincir, basit ve düzenli (izotaktik) yapı, yavaş soğuma. Kristallik arttıkça yoğunluk,
    dayanım, sertlik ve kimyasal direnç artar.

## 6. Polimerlerin mekanik davranışı ve camsı geçiş

- Gerilme–gerinim davranışı: **gevrek** (PS, PMMA), **plastik** (PE, PP: akma, boyun ve **soğuk çekme** ile zincirlerin
  yönlenmesi), **elastomerik**. Elastisite modülleri metallerden çok düşüktür (≈ 0,01–4 GPa).
- Özellikler **sıcaklığa ve şekil değiştirme hızına** çok duyarlıdır: sıcaklık arttıkça E ve dayanım azalır, süneklik artar.
- **Viskoelastisite**: hem elastik hem viskoz davranış; **gerilme gevşemesi** ve sürünme oda sıcaklığında bile görülür.
- **Camsı geçiş sıcaklığı T_g**: amorf bölgelerin sert, camsı hâlden yumuşak, kauçuksu hâle geçtiği sıcaklık. Kristal
  bölgeler **T_m**'de erir (T_g < T_m). T_g ve T_m'yi artıran: zincir sertliği, büyük/polar yan gruplar, yüksek molekül
  ağırlığı, çapraz bağ. Örnek: PE'nin T_g'si oda sıcaklığının çok altındadır ⇒ oda sıcaklığında esnek; PS ve PMMA'nın T_g'si
  ~100 °C ⇒ oda sıcaklığında sert ve gevrek.

## Özet

- Seramik yapısı: nötrlük + r_K/r_A ⇒ KS (NaCl 6, CsCl 8, ZnS 4); ρ = n′ΣA/(V_C N_A). {{neden: Elektriksel nötrlük ve iyon yarıçap oranı kristal yapıyı belirler ¦ Yarıçap oranıyla koordinasyon sayısını, birim hücre verileriyle teorik yoğunluğu belirle}}
- Silikat dörtyüzlüsü; cam = amorf ağ; ağ değiştiriciler erime sıcaklığını düşürür.
- Seramikler gevrek; eğme dayanımı σ = 3FL/(2bd²); gözeneklilik E ve dayanımı düşürür.
- Polimerler: M̄_n, M̄_w, DP = M̄_n/m; termoplastik/termoset/elastomer; kristallik yoğunluktan bulunur.
- T_g: camsı–kauçuksu geçiş; özellikler sıcaklık ve hıza duyarlı.
