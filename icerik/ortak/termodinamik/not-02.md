# Enerji, Enerji Aktarımı ve Birinci Yasa

Enerji yoktan var edilemez, var olan yok edilemez; yalnızca biçim değiştirir. Termodinamiğin **birinci yasası** bu gerçeğin
mühendislik dilindeki ifadesidir. Bu hafta enerjinin biçimlerini, sınırdan enerjinin **ısı** ve **iş** olarak nasıl geçtiğini,
genel **enerji dengesini** ve **verim** kavramlarını öğreniyoruz.

## 1. Enerji biçimleri

Toplam enerji E = U + KE + PE (birim kütle için e = u + V²/2 + gz).
- **Kinetik enerji**: KE = ½mV². **Potansiyel enerji**: PE = mgz.
- **İç enerji U**: moleküler düzeydeki enerjilerin toplamı (duyulur, gizli, kimyasal, nükleer). Isınma ve faz değişimi U'yu değiştirir.
- **Makroskopik** enerji (KE, PE) dış referansa göre; **mikroskopik** enerji (U) maddenin iç yapısına bağlı.
- Durağan sistemlerde (KE, PE değişimi yok) ΔE = ΔU.
- **Akan akışkanın mekanik enerjisi** (birim kütle): **e_mek = P/ρ + V²/2 + gz**. Akış hızı ṁ ile Ė_mek = ṁ·e_mek. {{neden: -}}
- Rüzgârın gücü: ṁ = ρVA, Ẇ = ½ṁV². Örnek: V = 10 m/s, D = 60 m, ρ = 1,25 ⇒ ṁ ≈ 35 340 kg/s, Ẇ ≈ **1767 kW** {{neden:  ¦  ¦ Çaptan dairesel alanı bulup kütlesel debi ve kinetik gücü çıkar}}
  (%30 dönüşümle ≈ 530 kW).

## 2. Isı ile enerji aktarımı

**Isı (Q)**: sıcaklık farkı nedeniyle sınırdan geçen enerji. Sıcaklık farkı yoksa ısı geçişi olmaz (**adyabatik** süreç).
Isı bir **sınır olayıdır**; sistemin "ısısı" yoktur, iç enerjisi vardır.
- **İletim**: Q̇ = kA·ΔT/L. Örnek: k = 0,8 W/m·K, A = 15 m², L = 0,3 m, ΔT = 20 K ⇒ **800 W**. {{neden: Fourier iletim yasasını yaz ¦  ¦ Verilen değerleri Fourier iletim yasasında yerine koy}}
- **Taşınım**: Q̇ = hA(T_s − T_∞).
- **Işınım**: Q̇ = εσA(T_s⁴ − T_çevre⁴), σ = 5,67×10⁻⁸ W/m²K⁴ (sıcaklıklar K).

## 3. İş ile enerji aktarımı

**İş (W)**: sıcaklık farkı dışındaki bir etkiyle sınırdan geçen enerji (yükselen bir ağırlık, dönen mil, elektrik teli).
Isı ve iş **yola bağlıdır** (δQ, δW; tam diferansiyel değil); özellik değildir.

İşaret kuralı (bu derste): giren ısı ve iş **"giriş"**, çıkanlar **"çıkış"** olarak yazılır; yönler büyüklükle birlikte belirtilir.

- **Elektrik işi**: W_e = V·I·Δt. 230 V, 10 A, 30 dk ⇒ 4140 kJ = 1,15 kWh. {{neden:  ¦  ¦ Süreyi saniyeye çevirip elektrik işini kilojul ve kilovat-saat cinsinden bul}}
- **Mil işi**: Ẇ_mil = 2πṅT (ṅ: devir/s, T: tork). 200 N·m, 4000 dev/dk ⇒ **83,8 kW**. {{neden:  ¦  ¦ Dönme hızını devir/saniyeye çevirip mil gücü formülünde yerine koy}}
- **Yay işi**: W = ½k(x₂² − x₁²). k = 200 kN/m, 0 → 10 cm ⇒ **1 kJ**. {{neden:  ¦  ¦ Uzamayı metreye çevirip yay işi formülünde yerine koy}}
- **İvmelenme işi**: W = ½m(V₂² − V₁²). **Yerçekimi işi**: W = mg(z₂ − z₁). {{neden: -}}
- **Sınır işi** (hareketli sınır) 5. haftada ayrıntılı işlenecek.

## 4. Birinci yasa: enerji dengesi

**E_giriş − E_çıkış = ΔE_sistem**
(ısı, iş ve kütle ile net aktarım) = (iç, kinetik, potansiyel enerji değişimi). {{neden: -}}

Hız biçiminde: Ė_giriş − Ė_çıkış = dE_sistem/dt.
- Kapalı sistem: **Q − W = ΔU + ΔKE + ΔPE** (Q net giren ısı, W net çıkan iş).
- **Çevrim**: ΔE = 0 ⇒ **W_net,çıkış = Q_net,giriş**. {{neden: Çevrim başlangıç haline döndüğünden toplam enerji değişimi sıfır olur ¦ Enerji dengesinde değişimi sıfırlayıp net işi net ısıya eşitle}}

Örnek: rijit tankta karıştırıcı 0,2 kW ile 30 dk çalışıyor, tank 150 kJ ısı kaybediyor ⇒ W_giriş = 360 kJ,
ΔU = 360 − 150 = **210 kJ**.

## 5. Verimler

**Verim = istenen çıktı / gerekli girdi.**
- **Yanma/ısıtıcı verimi**: η = yararlı ısı / yakıtın (veya elektriğin) enerjisi.
- **Motor verimi**: η_motor = Ẇ_mil / Ẇ_elektrik. **Jeneratör**: η_jen = Ẇ_elektrik / Ẇ_mil. {{neden: -}}
- **Pompa/fan verimi**: η_pompa = ΔĖ_mek,akışkan / Ẇ_mil. Örnek: 50 L/s suya 300 kPa basınç artışı ⇒ ΔĖ = 0,05·300 = 15 kW; {{neden:  ¦ Debiyi metreküp bölü saniyeye çevirip basınç artışıyla çarp}}
  mil gücü 20 kW ⇒ η = **0,75**. {{neden:  ¦ Akışkana aktarılan gücü mil gücüne böl}}
- **Türbin verimi**: η_türbin = Ẇ_mil / |ΔĖ_mek,akışkan|.
- **Toplam verim**: çarpımdır. η_türbin = 0,85, η_jen = 0,95 ⇒ η_toplam ≈ **0,81**. {{neden:  ¦ Türbin ve jeneratör verimlerini birbiriyle çarp}}
- **Hidroelektrik**: Ẇ = η·ρ·g·h·V̇. h = 70 m, V̇ = 1,5 m³/s, η = 0,80 ⇒ ≈ **824 kW**. {{neden:  ¦  ¦ Su yoğunluğu ve verilenleri hidroelektrik güç formülünde yerine koy}}
- **Santral toplam verimi**: η = Ẇ_net,elektrik / (ṁ_yakıt·HV).

## Sınavda nasıl çıkar?

- Enerji biçimleri, ısı ve iş ayrımı, adyabatik süreç kavramı.
- Mil, yay, elektrik, ivmelenme, yerçekimi işi hesapları.
- Kapalı sistem/çevrim için enerji dengesi; oda, tank, karıştırıcı problemleri.
- Motor, pompa, türbin, jeneratör, santral verimleri ve enerji/maliyet tasarrufu.
