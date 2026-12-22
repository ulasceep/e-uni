# Elektriksel, Isıl, Manyetik ve Optik Özellikler; Final Tekrarı

Son hafta, mekanik özelliklerin dışındaki **fiziksel özellikleri** inceliyor ve dönemi bir arada tekrar ediyoruz. Bu
özellikler de malzemenin atom yapısından, bağlarından ve elektron düzeninden kaynaklanır; kablo, yarı iletken çip, motor
çekirdeği, ısı yalıtımı, optik lif gibi uygulamalarda malzeme seçimini belirler.

## 1. Elektriksel iletkenlik

- Ohm yasası: V = IR; **R = ρL/A**; iletkenlik **σ = 1/ρ** [(Ω·m)⁻¹]. Örnek: σ = 6,0×10⁷ (Ω·m)⁻¹ olan 2 mm çaplı, 100 m'lik {{neden:  ¦ Telin direncini özdirenç, boy ve kesit alanıyla ifade et ¦  ¦ }}
  bakır tel ⇒ R = L/(σA) ≈ **0,53 Ω**. {{neden:  ¦ Çaptan kesit alanını bulup boy ve iletkenlikle direnç formülüne yerleştir}}
- Malzemeler σ'ya göre: **metaller** (~10⁷), **yarı iletkenler** (10⁻⁶–10⁴), **yalıtkanlar** (< 10⁻¹⁰ (Ω·m)⁻¹).
- **Enerji bantları**: metallerde dolu bant ile iletim bandı örtüşür ya da kısmen dolu bant vardır ⇒ elektronlar kolayca
  uyarılır. Yarı iletkenlerde dar (< ~2 eV), yalıtkanlarda geniş **yasak bant aralığı E_g** vardır.
- **σ = n|e|μ_e** (+ p|e|μ_h); n: yük taşıyıcı yoğunluğu, μ: hareketlilik. Sürüklenme hızı v_d = μE. {{neden: Elektriksel iletkenliği taşıyıcı yoğunluğu, elektron yükü ve hareketlilikle ifade et ¦ }}
- **Metallerde direnç**: ρ_toplam = ρ_ısıl + ρ_safsızlık + ρ_şekil değiştirme (**Matthiessen kuralı**). Sıcaklık arttıkça
  titreşimler elektronları saçar ⇒ ρ artar (doğrusal). Safsızlık ve soğuk işlem de ρ'yu artırır ⇒ en iyi iletken saf, tavlı
  bakırdır; alaşımlama dayanım kazandırır ama iletkenliği düşürür.

## 2. Yarı iletkenler

- **Öz (intrinsic)**: saf Si, Ge; her uyarılan elektron bir **boşluk** bırakır, n = p = n_i:
  σ = n_i|e|(μ_e + μ_h). Örnek Si: n_i = 10¹⁶ m⁻³, μ_e = 0,14, μ_h = 0,05 m²/V·s ⇒ σ ≈ **3×10⁻⁴ (Ω·m)⁻¹**.
  Sıcaklık arttıkça n_i üstel artar ⇒ **σ artar** (metallerin tersi). {{neden: Saf yarı iletkende elektron ve boşluk yoğunluğu eşit olduğundan n_i parantezine al ¦  ¦ Verilen n_i, hareketlilikler ve elektron yükünü iletkenlik formülüne yerleştir ¦  ¦ Taşıyıcı yoğunluğundaki üstel artış iletkenliği yükseltir}}
- **Katkılı (extrinsic)**:
  - **n-tipi**: 5 değerlikli (P, As) katkı ⇒ fazla elektron; σ ≈ n|e|μ_e. Örnek: 10²³ m⁻³ P ⇒ σ ≈ **2,2×10³ (Ω·m)⁻¹**. {{neden:  ¦ Çoğunluk taşıyıcısı elektron olduğundan boşluk katkısını ihmal et ¦  ¦ Katkı yoğunluğunu n olarak alıp elektron hareketliliğiyle iletkenlik formülüne yerleştir}}
  - **p-tipi**: 3 değerlikli (B, Al) katkı ⇒ boşluk; σ ≈ p|e|μ_h. {{neden:  ¦ Çoğunluk taşıyıcısı boşluk olduğundan elektron katkısını ihmal et}}
  - Çok küçük katkı oranı (milyonda bir) iletkenliği büyüklük mertebeleri değiştirir; ara sıcaklıkta iletkenlik katkı
    yoğunluğuyla sabitlenir (**dışsal bölge**) ⇒ cihazlar için kararlı çalışma.
- **p–n eklemi**: diyot (doğrultma), transistör, LED, güneş pili. Bileşik yarı iletkenler: GaAs, InP, SiC, GaN.
- **Yalıtkanlar (dielektrikler)**: elektrik alanında **kutuplanır**; dielektrik sabiti ε_r kapasitörlerde önemlidir.
  **Ferroelektrik** (BaTiO₃) ve **piezoelektrik** (basınç ⇔ gerilim; PZT, kuvars) malzemeler sensör ve eyleyicilerde.

## 3. Isıl özellikler

- **Isı kapasitesi** C ve **özgül ısı** c: Q = mcΔT. Katılarda ısı esas olarak kafes titreşimleriyle (**fononlar**)
  depolanır; yüksek sıcaklıkta C_v ≈ 3R (≈ 25 J/mol·K).
- **Isıl genleşme**: ΔL/L₀ = α_l·ΔT. Bağ enerjisi eğrisinin asimetrisinden doğar; güçlü bağlı malzemelerde α küçüktür
  (seramikler < metaller < polimerler). Örnek: 12 m'lik çelik ray (α = 12×10⁻⁶/°C), ΔT = 40 °C ⇒ ΔL ≈ **5,8 mm**. {{neden:  ¦ İlk boy, genleşme katsayısı α ve sıcaklık farkı ΔT değerlerini çarp}}
- **Isıl iletkenlik**: q = −k·dT/dx (Fourier). Metallerde serbest elektronlar ⇒ yüksek k; seramik ve polimerlerde fononlar {{neden:  ¦  ¦ Serbest elektronlar ısıyı fononlardan çok daha hızlı taşır}}
  ⇒ düşük k; gözeneklilik k'yı çok düşürür (yalıtım tuğlası, köpük). Örnek: k = 51,9 W/m·K, 10 mm kalınlıkta 100 °C fark
  ⇒ q ≈ **5,2×10⁵ W/m²**. {{neden:  ¦  ¦ Kalınlığı metreye çevirip sıcaklık gradyanı ve k değerini Fourier yasasına yerleştir}}
- **Isıl gerilme**: genleşme engellenirse σ = Eα_l(T₀ − T_f). Isıtılan ve iki ucu tutulan çubukta **basma**, soğutulan
  çubukta **çekme** gerilmesi oluşur. Örnek: E = 100 GPa, α = 20×10⁻⁶/°C, 50 °C ısıtma ⇒ **100 MPa basma**.
  **Isıl şok**: gevrek seramiklerde ani soğumada yüzeyde çekme gerilmesi ⇒ çatlama; direnç ∝ σ_f·k/(E·α). {{neden:  ¦ Elastisite modülü E, α ve sıcaklık artışını çarp; genleşme engellendiğinden basma oluşur}}

## 4. Manyetik özellikler

- Bobin içinde manyetik alan şiddeti **H = NI/l** (A/m); manyetik akı yoğunluğu **B = μH = μ₀(H + M)**, {{neden: -}}
  μ₀ = 4π×10⁻⁷ H/m; mıknatıslanma **M = χ_mH**; bağıl geçirgenlik μ_r = μ/μ₀.
  Örnek: N = 200, I = 1 A, l = 0,2 m ⇒ H = **1000 A/m**, boşlukta B₀ ≈ **1,26×10⁻³ T**. {{neden:  ¦  ¦  ¦  ¦ Verilenleri H formülüne yerleştirip sonucu μ₀ ile çarparak B₀ değerini elde et}}
- Kaynak: elektronların **spin** ve yörünge manyetik momentleri; birim moment **Bohr manyetonu** μ_B = 9,27×10⁻²⁴ A·m².
- **Diyamanyetizma**: çok zayıf, alana zıt (χ ≈ −10⁻⁵); tüm malzemelerde (Cu, Au, Si).
- **Paramanyetizma**: kalıcı dipoller alan yönünde kısmen hizalanır, zayıf (χ ≈ 10⁻⁵–10⁻²); Al, Pt.
- **Ferromanyetizma**: Fe, Co, Ni; komşu atomların momentleri **domenler** içinde kendiliğinden paralel; χ çok büyük (10⁶'ya
  kadar). **Doyum mıknatıslanması**: M_s = (μ_B/atom sayısı)·μ_B·N. Örnek Ni (0,60 μ_B/atom, N = 9,13×10²⁸ m⁻³) ⇒
  M_s ≈ **5,1×10⁵ A/m**, B_s ≈ **0,64 T**. **Curie sıcaklığının** üstünde paramanyetik olur (Fe: 768 °C). {{neden:  ¦ Verilenleri Bohr magnetonuyla çarpıp M_s, ardından μ₀ ile çarparak B_s değerini elde et}}
- **Antiferromanyetizma** (MnO) ve **ferrimanyetizma** (ferritler, Fe₃O₄; yalıtkan olduğu için yüksek frekansta düşük kayıp).
- **Histerezis**: B–H eğrisi; **kalıcı mıknatıslık B_r** ve **koersivite H_c**. **Yumuşak manyetik** malzemeler (dar
  döngü, düşük H_c; Fe–Si trafo sacı) ⇒ az enerji kaybı, transformatör ve motor çekirdeği. **Sert manyetik** (geniş döngü,
  yüksek H_c ve B_r; Nd₂Fe₁₄B, SmCo₅, AlNiCo) ⇒ kalıcı mıknatıs. Döngü alanı, çevrim başına enerji kaybıdır.

## 5. Optik özellikler

- Işık–malzeme etkileşimi: **I₀ = I_T + I_A + I_R** (geçen + soğurulan + yansıyan); foton enerjisi E = hν = hc/λ {{neden: -}}
  (E[eV] ≈ 1240/λ[nm]).
- **Metaller**: iletim bandındaki boş durumlar tüm görünür ışığı soğurur, hemen yeniden yayar ⇒ **opak ve parlak**
  (yansıtıcı); rengi yansıyan dalga boylarına bağlıdır (Cu, Au).
- **Kırılma**: n = c/v (n_cam ≈ 1,5). **Yansıma** (dik gelişte): R = [(n − 1)/(n + 1)]² ⇒ cam için **%4**, elmas {{neden: Kırılma indisini ışığın boşluktaki ve ortamdaki hızlarının oranı olarak tanımla ¦  ¦ Camın kırılma indisini yansıma formülüne yerleştir}}
  (n = 2,42) için **%17** (parlaklığın nedeni). Kaplamalarla yansıma azaltılır.
- **Soğurma**: yalıtkan ve yarı iletkenlerde foton enerjisi E_g'den büyükse elektron uyarılır ve ışık soğurulur. E_g > 3,1 eV
  ⇒ görünür ışığın tamamını geçirir (saydam, renksiz). Si (E_g = 1,1 eV) görünür ışığı soğurur ⇒ opak; kesim dalga boyu
  λ = 1240/1,1 ≈ **1130 nm**. Kalınlıkla azalma: **I = I₀e^(−βx)**. {{neden:  ¦  ¦ Görünür ışık soğurulduğundan opaktır; kesim dalga boyu için hc değerini E_g'ye böl ¦ }}
- **Renk**: seçici soğurma (geçiş metali iyonları, katkılar; yakut = Al₂O₃ + Cr³⁺). **Opaklık/yarı saydamlık**: gözenek, tane
  sınırı ve ikinci faz saçılması (polikristal Al₂O₃ opak, tek kristal safir saydam).
- Uygulamalar: **lüminesans** (floresan, fosforesan), **LED** (yarı iletken eklemde ışık), **lazer**, **optik lif**
  (yüksek n'li çekirdek + düşük n'li kaplama ⇒ tam iç yansıma; çok saf silika, düşük kayıp).

## 6. Dönem tekrarı: anahtar ilişkiler

| Konu | Temel ilişki |
|---|---|
| Atom yapısı ve bağ | iyonik/kovalent/metalik/ikincil; E₀ derinliği ⇒ T_m, E |
| Kristal yapı | BCC (KS 8, APF 0,68), FCC/HCP (KS 12, APF 0,74); ρ = nA/(V_C N_A) |
| Kusurlar | N_v = N·exp(−Q_v/kT); dislokasyon kenar/vida; tane sınırı |
| Difüzyon | J = −D dC/dx; D = D₀exp(−Q_d/RT); erf çözümü |
| Mekanik | σ = Eε; σ_y, TS, %EL; Hall–Petch, soğuk işlem, katı çözelti, çökelme |
| Hasar | K = Yσ√(πa); S–N; sürünme LM = T(20 + log t_r) |
| Faz diyagramı | kaldıraç kuralı; ötektik/ötektoid; Gibbs F = C − P + 1 |
| Fe–C ve ısıl işlem | perlit, beynit, martenzit; TTT/CCT; Jominy; temperleme |
| Seramik/polimer | r_K/r_A ⇒ KS; σ_fs = 3FL/(2bd²); DP = M̄_n/m; T_g |
| Kompozit/korozyon | E_cl = E_mV_m + E_fV_f; w = ItM/(nF) |
| Fiziksel | σ = n|e|μ; σ = Eα ΔT; B = μ₀(H + M); R = [(n−1)/(n+1)]² |

## Özet

- Metallerde σ yüksek ve sıcaklıkla azalır; yarı iletkenlerde n_i ve katkıya bağlı, sıcaklıkla artar.
- Isıl genleşme, iletkenlik ve ısıl gerilme; ısıl şok seramiklerde önemlidir.
- Dia-/para-/ferromanyetizma; yumuşak ve sert manyetik malzemeler histerezis döngüsüyle ayırt edilir.
- Optik: metaller opak/yansıtıcı; yalıtkanlar E_g > 3,1 eV ise saydam; R = [(n−1)/(n+1)]².
