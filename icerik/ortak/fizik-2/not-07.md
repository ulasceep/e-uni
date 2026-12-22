# Doğru Akım Devreleri ve Kirchhoff Kuralları

Telefon şarj devresinden otomobilin elektrik sistemine kadar her elektronik cihaz, kaynak ve dirençlerden oluşan devrelerdir. Bu hafta
**elektromotor kuvveti (emk)** ve **iç direnci**, **seri ve paralel dirençleri**, çok halkalı devreleri çözmek için **Kirchhoff
kurallarını**, **Wheatstone köprüsünü** ve **ampermetre/voltmetre** tasarımını öğreniyoruz.

## 1. Emk ve iç direnç

Pil, yükleri düşük potansiyelden yükseğe taşıyarak devreye enerji verir: **emk ε** (birim yük başına yapılan iş, volt).
Gerçek pilin **iç direnci r** vardır: **uç gerilimi V = ε − Ir**.

**Örnek**: ε = 12 V, r = 0,5 Ω, dış direnç R = 5,5 Ω ⇒ I = ε/(R + r) = **2 A**, V = 11 V.
Pilin verdiği güç εI = 24 W; R'de 22 W, iç dirençte 2 W ısı. {{neden:  ¦ Toplam dirençle akımı, sonra uç gerilimini ve güç dağılımını bul}}

- **Kısa devre** (R = 0): I = ε/r çok büyür, pil ısınır.
- **En büyük güç aktarımı**: R = r iken P_R = ε²/(4r) (verim %50). ε = 12 V, r = 0,5 Ω ⇒ 72 W. {{neden:  ¦  ¦ Emk ve iç direnci en büyük güç formülünde yerine koy}}
- **Pil şarjı**: akım pile + uçtan girerse V = ε + Ir.

## 2. Seri ve paralel dirençler

| Seri | Paralel |
|---|---|
| Aynı akım | Aynı gerilim |
| R_eş = R₁ + R₂ + … | 1/R_eş = 1/R₁ + 1/R₂ + … |
| Gerilim dirençle orantılı paylaşılır | Akım dirençle ters orantılı paylaşılır |

İki paralel direnç: R_eş = R₁R₂/(R₁ + R₂) (her zaman küçükten küçük).

**Örnek**: R₁ = 4 Ω, (R₂ = 6 Ω ∥ R₃ = 3 Ω), ε = 12 V: R₂₃ = 2 Ω, R_eş = 6 Ω, I = 2 A; paralel uçlarda 4 V;
I₂ = 0,67 A, I₃ = 1,33 A. {{neden: Paralel kolun ve devrenin eşdeğer direncinden akımı ve paralel gerilimi bul ¦ Paralel uç gerilimini Ohm yasasıyla her iki dirence ayrı böl}}

**Gerilim bölücü**: V_çıkış = V · R₂/(R₁ + R₂). **Akım bölücü**: I₁ = I · R₂/(R₁ + R₂). {{neden: -}}

**Simetri**: eşit potansiyelli noktalar birleştirilebilir veya aralarındaki direnç kaldırılabilir. Örnek: 12 özdeş R'den oluşan
küpte karşıt köşeler arası direnç **5R/6**.

## 3. Kirchhoff kuralları

1. **Düğüm (akım) kuralı**: bir düğüme giren akımlar toplamı çıkanlara eşittir (yükün korunumu): ΣI = 0.
2. **Halka (gerilim) kuralı**: kapalı bir halka boyunca potansiyel değişimleri toplamı sıfırdır (enerjinin korunumu): ΣΔV = 0.

**İşaret kuralları** (halkada dolaşma yönüne göre):
- Direnci akım yönünde geçmek: −IR; akıma karşı: +IR.
- Pili − uçtan + uca geçmek: +ε; tersi: −ε.

**Örnek (iki halka)**: Sol kolda ε₁ = 12 V ve R₁ = 2 Ω (akım I₁), sağ kolda ε₂ = 6 V ve R₃ = 6 Ω (akım I₂), ortak orta kolda R₂ = 4 Ω (akım I₃ = I₁ + I₂).
Sol halka: 12 − 2I₁ − 4I₃ = 0; sağ halka: 6 − 6I₂ − 4I₃ = 0 ⇒ I₁ = 24/11 ≈ **2,18 A**, I₂ = −3/11 ≈ **−0,27 A**, I₃ = 21/11 ≈ 1,91 A.
I₂'nin negatif çıkması akımın varsayılanın tersine aktığını gösterir: ε₂ **şarj olmaktadır**.
Güç dengesi: ε₁ 26,2 W verir, ε₂ 1,6 W alır, dirençler 24,5 W harcar ✓. {{neden: Sol halkada Kirchhoff gerilim kuralıyla potansiyel değişimlerini sıfıra eşitle ¦ Sağ halkada Kirchhoff gerilim kuralıyla potansiyel değişimlerini sıfıra eşitle}}

**Yöntem**: (1) her kola akım ve yön ata, (2) bağımsız düğüm denklemlerini (düğüm sayısı − 1) yaz, (3) yeterli sayıda halka denklemi yaz, (4) çöz; negatif akım yönün ters olduğunu gösterir.

## 4. Wheatstone köprüsü

Dört direnç ve ortada galvanometre: köprü **dengedeyse** galvanometreden akım geçmez ⇒ **R₁/R₂ = R₃/Rₓ**.
R₁ = 100 Ω, R₂ = 200 Ω, R₃ = 150 Ω ⇒ Rₓ = **300 Ω**. Hassas direnç ölçümü, gerinim ölçerler, sıcaklık sensörleri. {{neden:  ¦  ¦ Denge oranında bilinen dirençleri yerine koyup Rₓ'i çek}}

## 5. Ölçü aletleri

- **Ampermetre** devreye **seri** bağlanır, direnci çok küçük olmalı. Galvanometreye (R_g = 50 Ω, 1 mA tam sapma) **paralel şönt**:
  R_ş = I_gR_g/(I − I_g); 1 A için ≈ **0,050 Ω**.
- **Voltmetre** **paralel** bağlanır, direnci çok büyük olmalı. Seri direnç: R_s = V/I_g − R_g; 10 V için **9950 Ω**.
- İdeal olmayan ölçü aletleri ölçülen değeri bozar (yükleme etkisi).

## Sınavda nasıl çıkar?

- Emk, iç direnç, uç gerilimi; güç dağılımı ve en büyük güç aktarımı.
- Seri–paralel karma devrelerde eşdeğer direnç, her koldaki akım ve gerilim.
- Kirchhoff kurallarıyla iki/üç halkalı devre (işaretlere dikkat), güç dengesi.
- Wheatstone köprüsü; ampermetre/voltmetre dönüştürme.
