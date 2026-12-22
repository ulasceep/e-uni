# İndüktans ve RL Devreleri

Bir bobinden geçen akım değişince bobinin kendi manyetik akısı da değişir ve bobin **kendi içinde** bir emk indükler. Bu özellik
**indüktans**tır: elektronikte bobinler akım değişimlerine "atalet" kazandırır, enerjiyi manyetik alanda depolar. Bu hafta **öz
indüktansı**, **karşılıklı indüktansı**, **RL devrelerinde** akımın zamanla değişimini, **manyetik enerjiyi** ve **LC salınımlarını**
öğreniyoruz.

## 1. Öz indüktans

N sarımlı bir bobinin akısı akımla orantılıdır: NΦ_B = LI ⇒ **L = NΦ_B/I**. Birim **henry (H) = V·s/A = Wb/A**. {{neden:  ¦ Orantı eşitliğinden öz indüktans L'yi yalnız bırak ¦ }}

İndüklenen emk: **ε_L = −L dI/dt** (akım artarsa artışa, azalırsa azalışa karşı koyar).

**Selenoid** (N sarım, uzunluk l, kesit A): B = µ₀NI/l ⇒ **L = µ₀N²A/l** (= µ₀n²Al).
N = 1000, l = 50 cm, r = 2 cm ⇒ L ≈ **3,16 mH**. Demir çekirdek L'yi yüzlerce kat artırır. {{neden: Uzun selenoidin içindeki düzgün manyetik alanı yaz ¦ B'yi akı tanımında yerine koyup öz indüktans L'yi çıkar ¦  ¦ Kesit alanını yarıçaptan bulup değerleri L ifadesine yerleştir}}

- **Toroid** (dikdörtgen kesitli, yükseklik h, iç/dış yarıçap a, b): L = (µ₀N²h/2π) ln(b/a).
- **Eş eksenli kablo**: birim uzunluk başına L/l = (µ₀/2π) ln(b/a); b/a = 4 ⇒ 0,28 µH/m. {{neden: İki iletken arasındaki manyetik akıyı integre edip akıma böl ¦  ¦ Yarıçap oranını birim uzunluk başına indüktans ifadesinde yerine koy}}

0,4 H'lik bobinde akım 0,02 s'de 0'dan 5 A'e çıkarsa |ε_L| = **100 V**.

## 2. Karşılıklı indüktans

Bir bobindeki akım değişimi diğer bobinde emk indükler: ε₂ = −M dI₁/dt, **M = N₂Φ₂₁/I₁** (M₁₂ = M₂₁).
Uzun selenoid (n₁ = 2000 /m, r = 2 cm) etrafına sarılmış N₂ = 50 sarımlı bobin: M = µ₀n₁N₂πr² ≈ **0,158 mH**.
Uygulamalar: transformatörler, kablosuz şarj, kalp pili gibi tıbbi cihazlara enerji aktarımı.

## 3. RL devreleri

**Akım kurulması** (ε, R, L seri; t = 0'da anahtar kapanır): ε − IR − L dI/dt = 0 ⇒

**I(t) = (ε/R)(1 − e^(−t/τ))**, **τ = L/R**. {{neden: RL devresi diferansiyel denklemini sıfır başlangıç akımıyla çöz}}

- Başlangıçta bobin akımın aniden artmasına izin vermez (**açık devre gibi**); uzun süre sonra ideal bobin **kısa devre** gibidir.
- ε = 12 V, R = 6 Ω, L = 0,3 H ⇒ τ = 50 ms, I_son = 2 A; t = τ'da 1,26 A; yarı değere 34,7 ms'de ulaşır. {{neden:  ¦ Zaman sabiti τ ve kararlı akım I_son değerlerini belirle ¦ Akım denkleminde t yerine τ koy ve yarı akım süresini çöz}}

**Akımın sönmesi** (kaynak çıkarılıp bobin R üzerinden boşalır): **I(t) = I₀e^(−t/τ)**.
L = 0,5 H, R = 10 Ω, I₀ = 3 A: τ = 50 ms; 1 A'e 54,9 ms'de iner; dirençte açığa çıkan toplam ısı (1/2)LI₀² = 2,25 J. {{neden: Zaman sabitini bulup sönme denkleminden akımın düşme süresini çöz ¦ Bobinde depolanan tüm manyetik enerjiyi ısıya eşitle}}

> ⚠️ İndüktif bir devrenin akımı **ani kesilirse** dI/dt çok büyür ⇒ yüksek gerilim kıvılcımı (röle kontakları, otomobil ateşleme bobini).
> Bu yüzden bobinlere paralel "serbest dönüş" diyotları konur.

## 4. Manyetik alanda depolanan enerji

**U = (1/2)LI²**. Selenoid (3,16 mH, 2 A) ⇒ 6,3 mJ.
**Enerji yoğunluğu** u_B = **B²/(2µ₀)**; 1 T'lik alanda ≈ 4 × 10⁵ J/m³ (elektrik alanındaki u_E = ε₀E²/2 ile karşılaştırın). {{neden: Bobinde depolanan manyetik enerji tanımını yaz ¦  ¦ Verilen L ve I değerlerini enerji ifadesinde yerine koy ¦  ¦ Verilen manyetik alanı enerji yoğunluğu ifadesinde yerine koy}}

## 5. LC salınımları

Dolu C kondansatörü L bobinine bağlanınca enerji elektrik alanı ↔ manyetik alan arasında gidip gelir (yay–kütle benzerliği):
L d²q/dt² + q/C = 0 ⇒ **q(t) = Q cos(ωt + φ)**, **ω = 1/√(LC)**. {{neden: İkinci dereceden harmonik salınım denkleminin genel çözümünü yaz}}

- L = 10 mH, C = 1 µF ⇒ ω = 10⁴ rad/s, **f ≈ 1,59 kHz**. Q = 10 µC ⇒ I_maks = ωQ = 0,1 A; toplam enerji Q²/(2C) = 50 µJ. {{neden:  ¦ L ve C ile açısal frekansı ve frekansı belirle ¦  ¦ Yükün zamana göre türevinden en büyük akımı elde et ¦ Başlangıçta kondansatörde depolanan elektrik enerjisini yaz}}
- Her an (1/2)LI² + q²/(2C) = sabit. Direnç varsa (RLC) salınım **sönümlenir**.
- Uygulama: radyo alıcılarında belirli bir frekansı seçen **ayar devreleri**.

| Mekanik | Elektriksel |
|---|---|
| x | q |
| v | I |
| m | L |
| k | 1/C |
| ω = √(k/m) | ω = 1/√(LC) |

## Sınavda nasıl çıkar?

- Selenoid, toroid indüktansı; öz indüklenen emk.
- Karşılıklı indüktans hesabı.
- RL devresinde akım kurulması/sönmesi, zaman sabiti, başlangıç ve kararlı durum analizi.
- Manyetik enerji, enerji yoğunluğu; LC salınım frekansı ve enerji alışverişi.
