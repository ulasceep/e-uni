# Kompozitler ve Korozyon

Bu hafta iki farklı konuyu birlikte ele alıyoruz. **Kompozitler**, iki ya da daha fazla malzemeyi birleştirerek tek başına
hiçbirinde olmayan özellikler elde eder. **Korozyon** ise malzemelerin, özellikle metallerin çevreyle kimyasal ve
elektrokimyasal tepkimeler sonucu bozunmasıdır; yılda ekonomilerin önemli bir payını tüketir.

## 1. Kompozit kavramı ve sınıflandırma

Kompozit: **matris** (sürekli faz: polimer, metal ya da seramik) + **takviye** (dağılmış faz: parçacık, lif ya da tabaka).
Özellikler; fazların özelliklerine, oranlarına ve takviyenin **biçimine, boyutuna, dağılımına ve yönüne** bağlıdır.

- **Parçacık takviyeli**: büyük parçacıklı (beton, WC–Co sermet, karbon siyahı takviyeli kauçuk) ve **dispersiyonla
  sertleştirilmiş** (çok küçük, 10–100 nm parçacıklar; ThO₂ ile Ni, Al₂O₃ ile Al).
- **Lif takviyeli**: sürekli ve yönlenmiş, kesikli ve yönlenmiş, kesikli ve rastgele lifler.
- **Yapısal**: lamine kompozitler ve **sandviç paneller** (rijit kaplama + hafif çekirdek).

## 2. Parçacık takviyeli kompozitlerde karışım kuralı

Büyük parçacıklı kompozitlerde elastisite modülü iki sınır arasında kalır:
- Üst sınır: **E_c(u) = E_mV_m + E_pV_p**
- Alt sınır: **E_c(l) = E_mE_p/(V_mE_p + V_pE_m)**

Örnek (WC–Co, E_Co = 200, E_WC = 700 GPa, V_WC = 0,9): üst sınır **650 GPa**, alt sınır **560 GPa**.

## 3. Lif takviyeli kompozitler

- **Kritik lif boyu**: l_c = σ*_f·d/(2τ_c) (σ*_f: lif dayanımı, d: çap, τ_c: lif–matris bağ ya da matris kayma dayanımı).
  Lif boyu l ≥ 15l_c ise **sürekli** kabul edilir ve yük etkin aktarılır; l < l_c ise lif tam yüklenemez.
  Örnek: σ*_f = 2500 MPa, d = 10 µm, τ_c = 12,5 MPa ⇒ l_c = 2500·0,01/25 = **1 mm**. {{neden:  ¦  ¦ Çapı milimetreye çevirip kritik lif boyu formülüne yerleştir}}
- **Sürekli, yönlenmiş lifler — boyuna yükleme (izogerinim)**: lif ve matrisin gerinimi eşit:
  - **E_cl = E_m(1 − V_f) + E_fV_f** (karışım kuralı, üst sınır)
  - Lif/matris yük oranı: **F_f/F_m = E_fV_f/(E_mV_m)**
- **Enine yükleme (izogerilme)**: gerilmeler eşit:
  - **E_ct = E_mE_f/(V_mE_f + V_fE_m)** {{neden: İzogerilme koşuluyla enine elastisite modülü bağıntısını yaz}}
- Örnek (cam lif/polyester): E_f = 69, E_m = 3,4 GPa, V_f = 0,4 ⇒ E_cl ≈ **29,6 GPa**, E_ct ≈ **5,5 GPa**, {{neden:  ¦ Verilen modül ve hacim kesirlerini boyuna ve enine formüllere yerleştir}}
  F_f/F_m ≈ **13,5** (yükün ~%93'ü lifte).
- **Boyuna çekme dayanımı**: σ*_cl = σ′_m(1 − V_f) + σ*_fV_f (σ′_m: lifin kırıldığı gerinimde matristeki gerilme).
  Enine dayanım çok düşüktür ve matrise/arayüze bağlıdır ⇒ yüklerin farklı yönlerden geldiği yerlerde **çapraz katlı
  (laminat)** diziliş kullanılır.
- Lif türleri: **cam** (ucuz, yaygın — CTP), **karbon** (yüksek E ve dayanım, hafif — uçak, bisiklet), **aramid/Kevlar**
  (tok, darbe direnci — balistik). Matrisler: polimer (PMC), metal (MMC), seramik (CMC; tokluk artışı için).

## 4. Korozyonun elektrokimyası

Metal korozyonu bir **elektrokimyasal** süreçtir:
- **Anot (yükseltgenme)**: M → Mⁿ⁺ + ne⁻ (metal çözünür, ör. Fe → Fe²⁺ + 2e⁻).
- **Katot (indirgenme)**: elektronlar harcanır: asitte 2H⁺ + 2e⁻ → H₂; nötr/bazik ortamda çözünmüş oksijen ile
  O₂ + 2H₂O + 4e⁻ → 4OH⁻; asidik oksijenli ortamda O₂ + 4H⁺ + 4e⁻ → 2H₂O.
- **Standart elektrot potansiyelleri** (H₂ referansına göre, 25 °C, 1 M): Au (+1,42) ... Cu (+0,340) ... H (0) ...
  Ni (−0,250) ... Fe (−0,440) ... Zn (−0,763) ... Al (−1,662) ... Mg (−2,363). Daha negatif olan metal **anot** olur.
  - Örnek hücre Cu–Zn: E° = 0,340 − (−0,763) = **1,103 V**, Zn korozyona uğrar.
  - Nernst denklemi: ΔV = (V₂° − V₁°) − (0,0592/n)·log([M₁ⁿ⁺]/[M₂ⁿ⁺]). {{neden: -}}
- **Galvanik seri**: deniz suyu gibi gerçek ortamlarda ölçülen sıralama; standart seriden farklı olabilir (ör. pasif
  paslanmaz çelik daha soylu davranır).
- **Faraday yasası**: çözünen kütle **w = ItM/(nF)** (F = 96 485 C/mol). Örnek: 1 A akımla bir yılda yaklaşık
  **9,1 kg demir** çözünür.
- **Korozyon hızı (penetrasyon)**: CPR = K·W/(ρAt); W mg, ρ g/cm³, A cm², t saat için K = 87,6 ⇒ mm/yıl. {{neden: Kütle kaybından yıllık korozyon penetrasyon hızını tanımla ¦  ¦ Bu birim seçimiyle korozyon hızı milimetre bölü yıl cinsinden çıkar}}
  Örnek: 645 cm² çelik levha (ρ = 7,9) 4 yılda 485 g kaybetmiş ⇒ CPR ≈ **0,24 mm/yıl**. {{neden:  ¦ Kütle kaybını miligrama, süreyi saate çevirip CPR formülüne yerleştir}}
- **Pasivasyon**: Cr, Ni, Ti, Al gibi metallerin yüzeyinde ince, yapışık oksit tabakasıyla korozyonun çok yavaşlaması.

## 5. Korozyon türleri

| Tür | Açıklama | Örnek/önlem |
|---|---|---|
| **Genel (düzgün)** | tüm yüzeyde eşit | pas; kaplama, boya |
| **Galvanik** | farklı metaller elektrolitte temas eder, soysuz olan korozyona uğrar | çelik vida–bakır levha; yalıtım, büyük anot/küçük katot |
| **Aralık** | dar aralıkta oksijen azalır, derişim hücresi | conta, perçin altı; kaynakla birleştirme |
| **Oyuklanma (pitting)** | yerel, derin çukurlar; tehlikeli çünkü görünmez | klorür ortamında paslanmaz; Mo'lu 316 |
| **Taneler arası** | tane sınırı boyunca; paslanmaz çelikte Cr karbür çökelmesi ⇒ Cr fakirleşmesi (kaynak bozunması) | düşük C (304L), Ti/Nb katkısı, çözeltiye alma |
| **Seçici çözünme** | alaşımdan bir elementin çözülmesi | pirinçte çinko kaybı |
| **Erozyon–korozyon** | akışkanın aşındırması + korozyon | pompa çarkı, dirsek |
| **Gerilmeli korozyon** | çekme gerilmesi + ortam ⇒ çatlak | östenitik çelikte klorür |
| **Hidrojen gevrekliği** | atomik H metale girer, sünekliği düşürür | yüksek dayanımlı çelik; ısıl işlem ile H uzaklaştırma |

## 6. Korozyondan korunma

- **Malzeme seçimi**: ortama uygun alaşım (deniz suyu için bronz, Cu–Ni, Ti); pasifleşen metaller.
- **Ortamı değiştirmek**: sıcaklığı/akış hızını düşürmek, oksijeni azaltmak, **inhibitör** eklemek.
- **Tasarım**: farklı metallerin temasından kaçınmak, aralık bırakmamak, suyun birikmemesi, **büyük anot–küçük katot**.
- **Kaplama**: boya, polimer, seramik, metal kaplama (krom, nikel). **Galvanizleme** (çeliğe Zn kaplama): çizilse bile Zn
  anot olarak çeliği korur.
- **Katodik koruma**: korunan yapıyı katot yapmak:
  - **Kurban anot**: Mg ya da Zn bloklar bağlanır ve onlar korozyona uğrar (boru hattı, gemi gövdesi, su ısıtıcısı).
  - **Dış akım (aktif)**: doğru akım kaynağıyla elektron sağlanır.

## Özet

- Kompozit = matris + takviye; özellikler oran, biçim, yön ve dağılıma bağlı.
- Boyuna: E_cl = E_mV_m + E_fV_f (izogerinim); enine: E_ct = E_mE_f/(V_mE_f + V_fE_m) (izogerilme); l_c = σ*_f d/(2τ_c). {{neden:  ¦  ¦ Kritik lif boyu bağıntısını yaz}}
- Korozyon elektrokimyasaldır: anot yükseltgenir, katot indirgenir; daha negatif potansiyelli metal anottur.
- Faraday: w = ItM/(nF); CPR = 87,6W/(ρAt) mm/yıl.
- Sekiz korozyon türü; korunma: malzeme, ortam, tasarım, kaplama, katodik koruma.
