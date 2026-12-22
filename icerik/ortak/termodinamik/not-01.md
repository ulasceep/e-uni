# Temel Kavramlar

Termodinamik **enerjinin** bilimidir: enerjinin bir biçimden diğerine nasıl dönüştüğünü, hangi yöne kendiliğinden aktığını ve
bu dönüşümün sınırlarını inceler. Santraller, motorlar, buzdolapları, klimalar, kompresörler… hepsinin tasarımı termodinamiğin
iki temel yasasına dayanır. Bu hafta dersin "dilini" kuruyoruz: **sistem**, **özellik**, **hal**, **süreç**, **basınç** ve
**sıcaklık**.

## 1. Sistem, çevre ve sınır

- **Sistem**: incelemek için seçtiğimiz madde miktarı veya uzay bölgesi. Dışında kalan her şey **çevre**dir; ikisini ayıran
  yüzey **sınır**dır (sabit veya hareketli olabilir).
- **Kapalı sistem (kontrol kütlesi)**: sınırdan **kütle geçmez**, enerji (ısı, iş) geçebilir. Örnek: pistonlu silindirdeki gaz.
- **Açık sistem (kontrol hacmi)**: sınırdan **kütle de geçer**. Örnek: türbin, kompresör, lüle, su ısıtıcısı. Sınırına
  **kontrol yüzeyi** denir.
- **Yalıtılmış sistem**: ne kütle ne enerji geçer.

## 2. Özellik, hal ve denge

- **Özellik**: sistemin her ölçülebilir niteliği (P, T, V, m, ρ…).
  - **Yeğin (intensive)**: kütleden bağımsız: T, P, ρ.
  - **Yaygın (extensive)**: kütleyle orantılı: m, V, toplam enerji E.
  - **Özgül özellik** = yaygın özellik / kütle: özgül hacim **v = V/m = 1/ρ**, özgül enerji e = E/m. Özgül özellikler yeğindir.
- **Hal**: tüm özelliklerin belirli değerler aldığı durum. **Denge** hâlinde sistemde dengesiz potansiyel yoktur
  (ısıl, mekanik, faz ve kimyasal denge).
- **Hal ilkesi**: **basit sıkıştırılabilir bir sistemin** hali **iki bağımsız yeğin özellikle** tamamen belirlenir.

## 3. Süreç ve çevrim

- **Süreç**: bir denge halinden diğerine geçiş; izlenen hallerin dizisi **süreç yolu**dur.
- **Yarı-dengeli (quasi-equilibrium) süreç**: çok yavaş ilerler, sistem her an dengeye çok yakındır. Hesaplar ve diyagramlar
  için idealleştirmedir.
- Ön ekler: **izotermal** (T sabit), **izobarik** (P sabit), **izokorik/izometrik** (V sabit).
- **Çevrim**: ilk ve son halleri aynı olan süreçler dizisi. Çevrimde tüm özelliklerin net değişimi **sıfırdır**.
- **Sürekli akış**: kontrol hacmindeki özellikler zamanla değişmez (yerden yere değişebilir).

## 4. Birimler

SI temel birimleri: m, kg, s, K, mol… Türetilmiş birimler:
- **Kuvvet**: 1 N = 1 kg·m/s². **Ağırlık** W = mg (g ≈ 9,81 m/s²). Kütle her yerde aynı, ağırlık değişir. {{neden: -}}
- **Basınç**: 1 Pa = 1 N/m²; 1 kPa = 10³ Pa; 1 bar = 10⁵ Pa = 100 kPa; **1 atm = 101,325 kPa = 760 mmHg**. {{neden: -}}
- **Enerji**: 1 J = 1 N·m; 1 kJ = 10³ J; 1 kWh = 3600 kJ. **Güç**: 1 W = 1 J/s. {{neden: -}}
- **Boyut tutarlılığı**: bir denklemin her terimi aynı birimde olmalıdır. Örnek: KE = ½mV² = ½·1200·25² = 375 000 J = **375 kJ** {{neden: Kinetik enerji formülüne SI birimlerini yerleştirip kilojule çevir}}
  (90 km/h = 25 m/s). {{neden: Hızı boyut tutarlılığı için metre bölü saniyeye çevir}}

## 5. Yoğunluk ve özgül ağırlık

**ρ = m/V** (kg/m³), **v = 1/ρ** (m³/kg). **Bağıl yoğunluk (SG)** = ρ/ρ_su (ρ_su = 1000 kg/m³). Özgül ağırlık γ = ρg (N/m³).
Örnek: 0,5 m³ yağ 425 kg ⇒ ρ = 850 kg/m³, v = 0,001176 m³/kg, SG = 0,85. {{neden: Yoğunluk ve özgül hacim tanımlarını yaz ¦  ¦  ¦  ¦ Kütleyi hacme bölerek ρ, tersiyle v, su yoğunluğuna bölerek SG bul}}

## 6. Basınç

**P = F/A** (akışkanın birim alana uyguladığı normal kuvvet).
- **Mutlak basınç** mutlak sıfıra (vakuma) göre ölçülür.
- **Gösterge (manometre) basıncı**: **P_gösterge = P_mutlak − P_atm**. {{neden: -}}
- **Vakum basıncı**: **P_vakum = P_atm − P_mutlak** (atmosferin altındaki basınçlar).
- Termodinamik bağıntılarda **daima mutlak basınç** kullanılır.

**Derinlikle basınç**: durgun akışkanda **ΔP = ρgh**. Aynı akışkanın içinde aynı yükseklikteki noktaların basıncı eşittir
(Pascal ilkesi; kabın şekli önemsizdir).
- Dalgıç, deniz suyunda (ρ = 1025) 20 m derinlikte: P = 101 + 1025·9,81·20/1000 ≈ **302 kPa**. {{neden: Atmosfer basıncına hidrostatik basıncı kilopaskal cinsinden ekle}}
- **Hidrolik kriko**: F₂/F₁ = A₂/A₁. Çap 10 kat ⇒ alan ve kuvvet 100 kat. {{neden: Pascal yasasıyla basınçları eşitle ¦  ¦ Daire alanı çapın karesiyle orantılı olduğundan kuvvet karesi kadar artar}}

**Manometre**: U borusundaki sıvı sütunu basınç farkını ölçer: ΔP = ρgh.
Örnek: P_atm = 96 kPa, cıvalı (ρ = 13 600) manometrede fark 15 cm ⇒ P_gösterge = 13 600·9,81·0,15 ≈ 20,0 kPa,
**P_mutlak ≈ 116,0 kPa**.
Çok akışkanlı manometrelerde bir uçtan başla; **aşağı inerken ρgh ekle, yukarı çıkarken çıkar**, diğer uca ulaş. {{neden:  ¦  ¦ Cıva sütunu basıncını kilopaskala çevirip atmosfer basıncına ekle}}

**Barometre**: atmosfer basıncını ölçer: P_atm = ρ_cıva·g·h. 760 mmHg ≈ 101,3 kPa. Aynı basınç su ile ≈ 10,3 m sütun ister.

**Piston dengesi**: P·A = P_atm·A + m_piston·g (+ yay kuvveti). Örnek: m = 60 kg, A = 0,04 m², P_atm = 100 kPa ⇒
P = 100 + 60·9,81/0,04/1000 ≈ **114,7 kPa**. {{neden: Piston üzerindeki dikey kuvvetleri dengele ¦  ¦ Kuvvet dengesini alana bölüp ağırlık terimini kilopaskala çevir}}

## 7. Sıcaklık ve sıfırıncı yasa

- **Sıfırıncı yasa**: iki cisim, üçüncü bir cisimle ayrı ayrı ısıl dengedeyse **birbirleriyle de ısıl dengededir**.
  Termometrenin dayanağıdır.
- Ölçekler: **T(K) = T(°C) + 273,15**; **T(R) = 1,8·T(K)**; **T(°F) = 1,8·T(°C) + 32**; T(R) = T(°F) + 459,67. {{neden: -}}
- Sıcaklık **farkları**: ΔT(K) = ΔT(°C); ΔT(R) = ΔT(°F) = 1,8·ΔT(K). {{neden: -}}
- −40 °C = −40 °F (iki ölçeğin kesiştiği nokta).
- Termodinamik bağıntılarda (ideal gaz, verim…) **mutlak sıcaklık (K)** kullanılır.

## Sınavda nasıl çıkar?

- Sistem türü (açık/kapalı/yalıtılmış), yeğin/yaygın özellik ayrımı, hal ilkesi.
- Mutlak/gösterge/vakum basıncı dönüşümleri; derinlik, manometre, barometre, piston dengesi hesapları.
- Sıcaklık ölçeği dönüşümleri ve sıcaklık farkları.
- Birim dönüşümü ve boyut tutarlılığı.
