# Eksenel Yükleme

Bu hafta eksenel yüklü elemanların (çubuk, kolon, askı, cıvata) **ne kadar uzadığını** hesaplıyoruz. Ardından denge
denklemlerinin tek başına yetmediği **statikçe belirsiz (hiperstatik)** problemleri ve sıcaklık değişiminden doğan
**ısıl gerilmeleri** çözüyoruz.

## 1. Eksenel yüklü elemanın uzaması

Hooke yasası (σ = Eε) ile σ = P/A ve ε = δ/L birleştirilirse:

**δ = PL/(AE)**

- AE: eksenel rijitlik; k = AE/L: **yay sabiti** gibi düşünülebilir.
- Birimlere dikkat: P [N], L [mm], A [mm²], E [MPa = N/mm²] ⇒ δ [mm].
- Örnek: L = 2 m, A = 500 mm², P = 50 kN, E = 200 GPa ⇒ δ = 50 000·2000/(500·200 000) = 1,0 mm.

## 2. Birden çok bölgeli çubuklar

Yük, kesit ya da malzeme çubuk boyunca değişiyorsa, her bölgedeki **iç normal kuvvet N_i** kesim yöntemiyle bulunur ve:

**δ = Σ N_iL_i/(A_iE_i)**

- İç kuvvetlerin işaretine dikkat: çekme (+) uzama, basma (−) kısalma.
- Örnek (kademeli): L₁ = 400 mm, d₁ = 30 mm ve L₂ = 600 mm, d₂ = 20 mm, P = 40 kN, E = 200 GPa ⇒
  δ = (40 000/200 000)(400/706,9 + 600/314,2) ≈ **0,495 mm**.
- Örnek (çok yüklü): A = 500 mm², E = 200 GPa; N_AB = +60 kN (1 m), N_BC = −20 kN (1,5 m), N_CD = +40 kN (0,5 m) ⇒
  δ = (60·1000 − 20·1500 + 40·500)×10³/(200 000·500) = **0,5 mm**.
- **Sürekli değişen** kesit ya da yük: δ = ∫ N(x)dx/(A(x)E). Kendi ağırlığıyla asılı çubuk: δ = γL²/(2E)
  (100 m çelik ⇒ ≈ 1,9 mm).

## 3. Statikçe belirsiz eksenel problemler

Bilinmeyen kuvvet sayısı denge denklemi sayısından fazlaysa sistem **hiperstatiktir**. Çözüm yolu:

1. **Denge** denklemlerini yaz.
2. **Uygunluk (geometri) koşulunu** yaz: yerdeğiştirmeler arasındaki ilişki (ör. iki ucu ankastre çubukta toplam
   uzama sıfır, birlikte yüklenen elemanların uzamaları eşit, rijit kirişin dönmesiyle orantılı uzamalar).
3. **Kuvvet–yerdeğiştirme** bağıntılarını (δ = NL/(AE)) uygunluk koşuluna koy.
4. Denklemleri birlikte çöz.

Örnekler:
- **İki ucu ankastre çubuk**, aradaki C noktasına P: a = 300 mm, b = 200 mm, P = 50 kN ⇒ R_A = Pb/L = **20 kN**,
  R_B = Pa/L = **30 kN** (yükün çoğunu yakın mesnet taşır).
- **Paralel (kompozit) elemanlar**: rijit levhalar arasında çelik çubuk ve alüminyum boru birlikte sıkıştırılırsa
  δ_s = δ_a ⇒ P_s/P_a = E_sA_s/(E_aA_a). Daha rijit eleman daha çok yük alır.
- **Rijit kiriş + iki çubuk**: A'dan mafsallı rijit kiriş, B (1 m) ve C (2 m) noktalarında özdeş düşey çubuklarla
  asılı, C'ye 30 kN ⇒ uygunluk δ_C = 2δ_B ⇒ F_C = 2F_B; moment: F_B·1 + F_C·2 = 30·2 ⇒ **F_B = 12 kN, F_C = 24 kN**.

## 4. Isıl gerilmeler

Sıcaklık değişimi serbest bir çubukta **gerilmesiz** şekil değiştirme oluşturur:

**δ_T = α·ΔT·L**   (α: ısıl genleşme katsayısı; çelik ≈ 12×10⁻⁶, Al ≈ 23×10⁻⁶, bakır ≈ 17×10⁻⁶ /°C)

Genleşme engellenirse gerilme doğar. Toplam şekil değiştirme = ısıl + mekanik:

**δ = αΔTL + NL/(AE)**

- **İki ucu ankastre** çubuk: δ = 0 ⇒ **σ = −EαΔT** (ısıtılırsa basma). Örnek: çelik ray, ΔT = 40 °C ⇒ **96 MPa basma**;
  gerilme uzunluktan bağımsızdır.
- **Boşluklu** durum: çubuk önce boşluğu kapatır, sonra gerilme oluşur. Örnek: Al çubuk L = 300 mm, boşluk 0,2 mm,
  ΔT = 80 °C ⇒ serbest uzama 0,552 mm; kalan 0,352 mm engellenir ⇒ σ = E·0,352/300 ≈ **82 MPa basma**. Boşluk ≈ 29 °C'de
  kapanır.
- Farklı malzemelerden kompozit elemanlarda farklı α'lar iç gerilme doğurur (bimetal şerit, beton–çelik uyumu).

## 5. Saint-Venant ilkesi ve gerilme yığılması

- **Saint-Venant ilkesi**: yükün uygulandığı bölgeden, kesitin en büyük boyutu kadar uzaklaşınca gerilme dağılımı yükleme
  biçiminden bağımsız olarak düzgünleşir. Bu yüzden σ = P/A uçlardan uzakta geçerlidir.
- **Delik, kanal, kesit değişimi** gibi süreksizliklerde yerel en büyük gerilme ortalamadan büyüktür:
  **σ_max = K·σ_ort** (K: gerilme yığılma çarpanı, grafiklerden; genellikle net kesite göre).
  Örnek: genişlik 60 mm, kalınlık 10 mm, delik 12 mm, P = 30 kN, K = 2,4 ⇒ σ_net = 30 000/480 = 62,5 MPa,
  σ_max = **150 MPa**.
- Sünek malzemede statik yükte yığılma yerel akma ile dağıldığından çoğu zaman tehlikeli değildir; **gevrek** malzemede ve
  **yorulmada** mutlaka dikkate alınır.

## Özet

- δ = PL/(AE); çok bölgeli: δ = ΣN_iL_i/(A_iE_i); değişken: ∫N dx/(AE).
- Hiperstatik: denge + uygunluk + kuvvet–yerdeğiştirme.
- Isıl: δ_T = αΔTL; tam engellenmiş çubukta σ = −EαΔT.
- Saint-Venant; süreksizliklerde σ_max = Kσ_ort.
