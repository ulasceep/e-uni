# RC Devreleri

Fotoğraf makinesi flaşının şarj olurken çıkardığı ses, kalp pilinin ritmi, sileceklerin aralıklı çalışması ve bilgisayarlardaki zamanlayıcılar
— hepsi bir **direnç ile kondansatörün** birlikte oluşturduğu zamana bağlı davranışa dayanır. Bu hafta kondansatörün **dolması** ve
**boşalması** sırasında yük, akım ve gerilimin nasıl değiştiğini, **zaman sabitini** ve RC devrelerinde enerjiyi öğreniyoruz.

## 1. Dolma (şarj)

ε emk'lı kaynak, R direnci ve başlangıçta boş C kondansatörü seri; t = 0'da anahtar kapanır. Halka kuralı:
ε − IR − q/C = 0, I = dq/dt ⇒ **R dq/dt + q/C = ε** (birinci mertebe doğrusal diferansiyel denklem). {{neden: Kirchhoff halka kuralını ve akımın yük türevi tanımını yaz ¦ Akım yerine yükün zaman türevini koyup denklemi düzenle}}

Çözüm:
- **q(t) = Cε(1 − e^(−t/τ))** {{neden: -}}
- **I(t) = (ε/R) e^(−t/τ)** {{neden: -}}
- **V_C(t) = ε(1 − e^(−t/τ))**, V_R(t) = εe^(−t/τ) {{neden: -}}

**Zaman sabiti τ = RC** (saniye; Ω·F = s).
- t = τ: kondansatör son yükünün **%63,2**'sine ulaşır; akım başlangıç değerinin %36,8'ine iner.
- t = 5τ: %99,3 ⇒ pratikte dolmuş kabul edilir. {{neden: Dolma denkleminde t yerine beş zaman sabiti koy ¦ }}
- Başlangıçta (t = 0) boş kondansatör **kısa devre** gibi davranır (I₀ = ε/R); uzun süre sonra **açık devre** gibidir (I = 0).

**Örnek**: R = 10 kΩ, C = 100 µF, ε = 12 V ⇒ τ = 1 s, I₀ = 1,2 mA, Q_son = 1,2 mC.
t = 1 s: V_C = 7,59 V, I = 0,44 mA; t = 3 s: V_C = 11,4 V. Yarıya dolma süresi τ ln 2 ≈ 0,69 s; %99'a 4,6τ. {{neden:  ¦ Zaman sabitini RC ile, başlangıç akımını ve son yükü temel bağıntılarla bul ¦ Gerilim ve akım dolma formüllerinde t yerine bir zaman sabiti koy ¦ Dolma denkleminden gerilimi, logaritma alarak istenen doluluk sürelerini çek}}

## 2. Boşalma

Yüklü kondansatör (Q₀, V₀) R üzerinden boşalır: R dq/dt + q/C = 0 ⇒
- **q(t) = Q₀ e^(−t/τ)**, **I(t) = −(V₀/R) e^(−t/τ)** (akım ters yönde).

**Örnek**: C = 50 µF, V₀ = 20 V, R = 4 kΩ ⇒ τ = 0,2 s, I₀ = 5 mA; 5 V'a düşmesi τ ln 4 ≈ **0,277 s** sürer. {{neden:  ¦ Zaman sabitini RC çarpımıyla, başlangıç akımını Ohm yasasıyla bul ¦ Boşalma gerilim denkleminde doğal logaritma alarak süreyi çek}}

**Belirli bir değere ulaşma süresi**: t = τ ln(başlangıç/son). Yarı ömür t_½ = τ ln 2.

## 3. Enerji

- Dolarken kaynağın verdiği enerji εQ = Cε²; kondansatörde (1/2)Cε² depolanır; **dirençte (1/2)Cε² ısıya dönüşür** — R'nin değerinden bağımsız olarak enerjinin yarısı kaybolur.
  R = 10 kΩ, C = 100 µF, 12 V: depolanan ve kaybolan 7,2 mJ.
- Boşalırken depolanan enerjinin tamamı dirençte ısıya dönüşür: ∫ I²R dt = (1/2)CV₀².

**Flaş**: 200 µF kondansatör 300 V'a dolar (9 J); 10 Ω'luk lamba üzerinden τ = 2 ms'de boşalır, tepe akım 30 A ⇒ kısa ve parlak ışık.

## 4. Daha karmaşık RC devreleri

Kondansatörün gördüğü devre **Thévenin eşdeğerine** indirgenir: V_th ve R_th ⇒ τ = R_thC. {{neden:  ¦ Eşdeğer direnç ile sığayı çarparak devrenin zaman sabitini yaz}}
- ε = 9 V, R₁ = 3 kΩ seri, kondansatöre paralel R₂ = 6 kΩ, C = 10 µF: V_th = 9 · 6/9 = 6 V, R_th = 3 ∥ 6 = 2 kΩ ⇒ τ = **20 ms**, son gerilim 6 V. {{neden: Gerilim bölücüyle Thévenin gerilimini, kaynak kısa devreyken paralel eşdeğer direnci bul ¦ Zaman sabitini R_th ile C'yi çarparak bul, son gerilim V_th'ye eşittir}}
- **Kararlı durumda** (t → ∞) kondansatörden akım geçmez; o kol açık devre gibi düşünülerek dirençlerdeki akımlar bulunur.

**Uygulamalar**: zamanlayıcılar ve osilatörler (555 entegresi), filtreler (alçak/yüksek geçiren), kalp pili, sensörlerde yumuşatma,
dokunmatik ekranlarda sığa ölçümü. Bir kondansatörün yalıtkanı mükemmel değildir: C = 1 µF, sızıntı direnci 10¹² Ω ⇒ τ ≈ 11,6 gün. {{neden:  ¦ Sığa ile sızıntı direncini çarpıp zaman sabitini güne çevir}}

## Sınavda nasıl çıkar?

- Diferansiyel denklemi kurup q(t), I(t), V(t) çözümlerini yazma.
- Zaman sabiti; belirli bir yüzdeye ulaşma süresi; yarı ömür.
- Başlangıç (kısa devre) ve kararlı durum (açık devre) analizi.
- Enerji: dirençte kaybolan, kondansatörde depolanan; Thévenin ile karmaşık RC devreleri.
