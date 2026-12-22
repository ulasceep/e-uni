# Hasar: Kırılma, Yorulma ve Sürünme

Mühendislik parçalarının çoğu, statik dayanımlarının çok altındaki gerilmelerde hasara uğrar: içlerindeki küçük bir çatlak
ani kırılmaya yol açabilir, tekrarlı yükler yorulmaya, yüksek sıcaklıkta uzun süreli yük sürünmeye neden olur. Bu hafta
**kırılma mekaniğinin** temelini, **darbe deneyini**, **yorulmayı** ve **sürünmeyi** inceliyoruz.

## 1. Sünek ve gevrek kırılma

- **Sünek kırılma**: önemli plastik şekil değiştirme, boyun verme, yavaş ve kararlı çatlak ilerlemesi; yüzeyde **çanak–koni**
  görünümü ve mikroskopta **çukurcuklar (dimple)**. Kırılmadan önce uyarı verir, daha çok enerji yutar.
- **Gevrek kırılma**: çok az plastik şekil değiştirme, hızlı ve kararsız çatlak ilerlemesi. Yüzey düz; taneler içinden
  (**klivaj**, transgranüler) ya da tane sınırları boyunca (**intergranüler**) ilerler. Uyarı vermez.

## 2. Gerilme yığılması ve Griffith yaklaşımı

Teorik kırılma dayanımı (≈ E/10) gerçek dayanımlardan çok büyüktür; aradaki fark **mikroçatlakların** uçlarında gerilmenin
yığılmasıdır.

- Eliptik bir çatlağın ucundaki en büyük gerilme: **σ_m = 2σ₀√(a/ρ_t)** (a: yüzey çatlağının boyu ya da iç çatlağın yarı boyu,
  ρ_t: uç yarıçapı). **K_t = σ_m/σ₀ = 2√(a/ρ_t)**: gerilme yığılma çarpanı.
  Örnek: a = 0,5 mm, ρ_t = 0,005 mm ⇒ K_t = 2√100 = **20**. {{neden:  ¦  ¦ Çatlak boyu ve uç yarıçapını K_t formülünde yerine koy}}
- Keskin köşeler, delikler, kanallar da gerilme yığar; tasarımda köşe yuvarlatılır.
- **Griffith ölçütü** (gevrek malzeme): **σ_c = √(2Eγ_s/(πa))** (γ_s: yüzey enerjisi).
  Örnek (cam): E = 69 GPa, γ_s = 0,3 J/m², a = 0,05 mm ⇒ σ_c ≈ **16 MPa**. {{neden:  ¦ Griffith kırılma gerilmesi formülünde SI birimleriyle değerleri yerine koy}}

## 3. Kırılma tokluğu

Çatlak ucundaki gerilme alanının şiddeti **gerilme şiddet çarpanı** K ile ölçülür. Kırılma, K kritik değere ulaşınca olur:

**K_c = Y·σ·√(πa)** {{neden: -}}

- Y: geometri çarpanı (çoğunlukla ≈ 1; geniş levhada kenar çatlağı için ≈ 1,1–1,12).
- **Düzlem şekil değiştirme kırılma tokluğu K_Ic** (kalın numune, mod I açılma): malzeme özelliğidir, birimi **MPa·√m**.
  Tipik: yüksek dayanımlı Al alaşımları ~24–30, çelikler ~40–150, cam ve seramikler ~0,7–5, polimerler ~1–3.
- Tasarım soruları:
  - **Kritik çatlak boyu**: a_c = (1/π)·[K_Ic/(Yσ)]². {{neden: Kırılma tokluğu bağıntısından kritik çatlak boyu a_c değerini çek}}
    Örnek: K_Ic = 24 MPa√m, σ = 200 MPa, Y = 1 ⇒ a_c ≈ **4,6 mm**. {{neden:  ¦ Verilenleri kritik çatlak boyu formülünde yerine koy}}
  - **Kırılma gerilmesi**: σ_c = K_Ic/(Y√(πa)). {{neden: Kırılma tokluğu bağıntısından kırılma gerilmesi σ_c değerini çek}}
    Örnek: K_Ic = 50 MPa√m, a = 2 mm, Y = 1,1 ⇒ σ_c ≈ **573 MPa**. {{neden:  ¦ Çatlak boyunu metreye çevirip kırılma gerilmesi formülünde yerine koy}}
- Tahribatsız muayene (ultrasonik, radyografi) ile bulunabilen en küçük çatlak, a_c'den küçük olmalıdır.

## 4. Darbe deneyi ve sünek–gevrek geçiş

- **Charpy ve Izod** deneylerinde çentikli numune sarkaçla kırılır; yutulan enerji (J) ölçülür.
- Birçok BCC metal ve düşük karbonlu çelikte, sıcaklık düştükçe yutulan enerji ani düşer: **sünek–gevrek geçiş sıcaklığı**.
  Bu sıcaklığın altında yapı gevrek kırılabilir (II. Dünya Savaşı Liberty gemileri örneği).
- FCC metallerde (Al, Cu) belirgin geçiş yoktur; düşük sıcaklıkta da süneldir.
- Geçiş sıcaklığını düşürmek için: **ince tane**, düşük karbon, uygun alaşım.

## 5. Yorulma

Tekrarlı (çevrimsel) gerilmeler altında, statik dayanımın çok altındaki gerilmelerde gerçekleşen hasar; metallerdeki
hasarların büyük kısmı yorulmadandır.

- Gerilme çevrimi parametreleri:
  - Ortalama gerilme **σ_m = (σ_max + σ_min)/2**
  - Gerilme aralığı **σ_r = σ_max − σ_min**
  - Gerilme genliği **σ_a = σ_r/2**
  - Gerilme oranı **R = σ_min/σ_max**
  Örnek: σ_max = 280 MPa, σ_min = −140 MPa ⇒ σ_m = 70, σ_r = 420, σ_a = 210 MPa, R = −0,5. {{neden:  ¦ Ortalama gerilme, aralık, genlik ve gerilme oranı tanımlarını uygula}}
- **S–N eğrisi**: gerilme genliği–kırılmaya kadar çevrim sayısı (logaritmik).
  - Çelik ve titanyumda **yorulma sınırı** vardır: bunun altında sonsuz ömür (çeliklerde çoğunlukla TS'nin %35–60'ı).
  - Al, Cu gibi demir dışı metallerde yorulma sınırı yoktur; **yorulma dayanımı** belirli bir çevrimde (ör. 10⁷) verilir.
- Kırılma aşamaları: (1) çatlak başlangıcı (genellikle yüzeyde, gerilme yığılma noktasında), (2) çatlak ilerlemesi
  (her çevrimde biraz; **yorulma çizgileri** ve makroskopik **kumsal izleri**), (3) kalan kesitin ani kırılması.
- Yorulma ömrünü artırma: yüzeyi parlatma, keskin köşelerden kaçınma, **bilyeli dövme** ile yüzeyde basma artık gerilmesi,
  sementasyon/nitrürleme ile yüzey sertleştirme, ortalama gerilmeyi azaltma.
- **Isıl yorulma** (sıcaklık değişimiyle oluşan gerilmeler) ve **korozyon yorulması** (aşındırıcı ortam ömrü kısaltır)
  özel durumlardır.

## 6. Sürünme

Yüksek sıcaklıkta (metallerde yaklaşık **0,4 T_m** üstünde) sabit yük altında zamanla artan kalıcı şekil değiştirme.

- Sürünme eğrisi: anlık elastik uzama, ardından **birincil** (hızı azalan), **ikincil/kararlı hal** (hızı sabit, en uzun
  bölüm) ve **üçüncül** (hızı artan, boyun ve boşluk oluşumu, kopma) sürünme.
- Tasarım parametreleri: **kararlı hal sürünme hızı ε̇_s** ve **kopma ömrü t_r**.
- Gerilme ve sıcaklık etkisi: **ε̇_s = K₂·σⁿ·exp(−Q_c/(RT))**.
  - İki gerilmedeki hızdan n: n = ln(ε̇₂/ε̇₁)/ln(σ₂/σ₁). Örnek: 100 MPa'da 10⁻⁶ s⁻¹, 150 MPa'da 10⁻⁵ s⁻¹ ⇒ n ≈ **5,7**. {{neden:  ¦  ¦ İki gerilme ve sürünme hızı değerini n formülünde yerine koy}}
  - Aynı gerilmede iki sıcaklıktaki hızdan Q_c: Q_c = R·ln(ε̇₂/ε̇₁)/(1/T₁ − 1/T₂).
- **Larson–Miller parametresi**: **LM = T·(C + log t_r)** (T kelvin, t_r saat, C ≈ 20). Belirli bir gerilmede LM sabittir.
  Örnek: 800 K'de kopma ömrü 10⁴ saat ⇒ LM = 800·24 = 19 200. Aynı gerilmede 10⁵ saat ömür için T = 19 200/25 = **768 K**. {{neden:  ¦ Larson–Miller parametresinde sıcaklık ve ömrün logaritmasını yerine koy ¦ Aynı gerilmede LM sabit kaldığından yeni ömürle T değerini çek}}
- Sürünmeye dayanıklı malzemeler: yüksek erime sıcaklığı, yüksek E, **büyük tane** (tane sınırı kayması azalır) ya da
  **tek kristal** (türbin kanatları), katı çözelti ve kararlı çökeltiler (süper alaşımlar).

## Özet

- Sünek kırılma uyarı verir, gevrek kırılma ani olur.
- Çatlak ucunda σ_m = 2σ₀√(a/ρ_t); kırılma K = Yσ√(πa) ≥ K_Ic olunca; a_c = (1/π)(K_Ic/Yσ)². {{neden: -}}
- Charpy ile sünek–gevrek geçiş; BCC metallerde önemli.
- Yorulma: σ_m, σ_a, σ_r, R; S–N eğrisi, yorulma sınırı; yüzey işlemleri ömrü artırır.
- Sürünme: 0,4 T_m üstü; ε̇_s = K₂σⁿexp(−Q_c/RT); Larson–Miller T(20 + log t_r). {{neden: -}}
