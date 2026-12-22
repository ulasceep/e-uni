# Manyetik Alan ve Manyetik Kuvvet

Elektrik motorları, hoparlörler, MR cihazları, parçacık hızlandırıcıları ve sabit diskler — hepsi **manyetik kuvvete** dayanır. Bu hafta
manyetik alanın hareketli yüklere ve akım taşıyan tellere uyguladığı kuvveti, **yüklü parçacığın çembersel ve sarmal hareketini**,
**hız seçici, kütle spektrometresi ve siklotronu**, akım halkasına etkiyen **torku** ve **Hall etkisini** öğreniyoruz.

## 1. Lorentz kuvveti

Manyetik alan B (birim **tesla, T** = N/(A·m); 1 G = 10⁻⁴ T) içinde hareket eden q yüküne:

**F = q v × B**, büyüklüğü F = |q|vB sin θ. {{neden: -}}

- Kuvvet hem **v'ye hem B'ye diktir** (sağ el kuralı; negatif yükte ters yön).
- Durgun yüke veya alana paralel hareket eden yüke kuvvet yoktur.
- Kuvvet hıza dik olduğundan **iş yapmaz**: manyetik alan hızın büyüklüğünü değiştirmez, yalnızca yönünü değiştirir.

Proton, v = 2 × 10⁶ m/s, B = 0,5 T, θ = 30° ⇒ F = **8,0 × 10⁻¹⁴ N**. {{neden:  ¦ Proton yükünü ve verileri Lorentz kuvveti büyüklük formülünde yerine koy}}

Elektrik ve manyetik alan birlikte: **F = q(E + v × B)** (tam Lorentz kuvveti). Dünya'nın manyetik alanı ≈ 5 × 10⁻⁵ T; MR ≈ 1,5–3 T.

## 2. Yüklü parçacığın hareketi

**B'ye dik hız ⇒ düzgün çembersel hareket**: qvB = mv²/r ⇒

**r = mv/(|q|B)**, **T = 2πm/(|q|B)**, **f = |q|B/(2πm)** (siklotron frekansı; **hızdan bağımsız**).

- Elektron, v = 10⁷ m/s, B = 1 mT: r ≈ **5,7 cm**, f ≈ 28 MHz.
- 1 kV ile hızlandırılan proton (v ≈ 4,38 × 10⁵ m/s), B = 0,2 T: r ≈ 2,3 cm.

**Eğik hız ⇒ sarmal (helis)**: v⊥ çembersel hareketi, v∥ eksen boyunca sabit hızı verir; adım (pitch) p = v∥T.
Elektron 2 × 10⁶ m/s, B ile 60°, B = 0,01 T: r ≈ 0,98 mm, adım ≈ 3,6 mm. (Kutup ışıkları bu sarmal hareketle oluşur.)

## 3. Uygulamalar

- **Hız seçici**: dik E ve B alanlarında yalnızca **v = E/B** hızındaki parçacıklar sapmadan geçer. E = 10⁴ V/m, B = 0,05 T ⇒ 2 × 10⁵ m/s. {{neden:  ¦ Elektrik alanı manyetik alana bölerek sapmayan parçacık hızını bul}}
- **Kütle spektrometresi**: aynı hızdaki iyonlar r = mv/(qB) ile farklı yarıçaplarda döner. ¹²C⁺ ve ¹³C⁺, v = 10⁵ m/s, B = 0,5 T:
  r = 2,49 cm ve 2,69 cm; yarım tur sonrası ayrılma 4,1 mm.
- **Siklotron**: f = qB/(2πm) frekansında değişen gerilimle her yarım turda hızlandırma. Proton, B = 1,5 T, R = 0,5 m:
  f ≈ 22,9 MHz, K_maks = (qBR)²/(2m) ≈ **26,9 MeV**.

## 4. Akım taşıyan tele kuvvet

**F = I L × B** (L: akım yönündeki tel vektörü), F = ILB sin θ. Eğri tel: dF = I dl × B.
- L = 0,5 m, I = 4 A, B = 0,3 T, θ = 60° ⇒ F ≈ 0,52 N. {{neden:  ¦ Verileri akım taşıyan tele etkiyen manyetik kuvvet formülünde yerine koy}}
- Düzgün alanda kapalı bir halkaya etkiyen **net kuvvet sıfırdır**; yarım çember tele etkiyen kuvvet, uçlarını birleştiren düz tele etkiyenle aynıdır (I B 2R).
- **Havada asılı tel**: birim uzunluk kütlesi 0,05 kg/m, B = 0,5 T ⇒ ILB = mg ⇒ I = 0,98 A. {{neden:  ¦ Yukarı yönlü manyetik kuvveti telin ağırlığına eşitle ¦ Denge eşitliğinden akımı çekip birim uzunluk kütlesi, g ve B'yi koy}}

## 5. Akım halkasına tork

**Manyetik moment μ = NIA** (yönü sağ el kuralıyla halka düzlemine dik). **τ = μ × B**, τ = μB sin θ; **U = −μ · B**.
N = 50, 10 cm × 20 cm, I = 2 A ⇒ μ = 2 A·m²; B = 0,4 T, θ = 30° ⇒ τ = **0,4 N·m**. {{neden:  ¦  ¦  ¦ Sarım sayısı, akım ve halka alanını çarparak manyetik momenti bul ¦  ¦ Manyetik moment, alan ve açının sinüsünü tork formülünde çarp}}
- Halka, μ alanla aynı yöne gelecek şekilde döner (elektrik dipolüne benzer). **Elektrik motorları** ve **analog ölçü aletleri** bu torku kullanır.

## 6. Hall etkisi

Akım taşıyan iletken şerit B alanına konunca yükler bir kenara itilir; kenarlar arasında **Hall gerilimi** oluşur:
**V_H = IB/(nqt)** (t: şeridin B yönündeki kalınlığı).
- Bakır, t = 0,1 mm, I = 10 A, B = 1 T ⇒ V_H ≈ **7,3 µV** (çok küçük; yarı iletkenlerde n küçük olduğu için çok daha büyük).
- V_H'nin işareti yük taşıyıcılarının işaretini verir. Hall sensörleri: manyetik alan ölçümü, telefon pusulası, motor hız sensörleri.

## Sınavda nasıl çıkar?

- F = qv × B ile kuvvetin büyüklüğü ve yönü (birim vektörlerle).
- Çembersel ve sarmal hareket: yarıçap, periyot, frekans, adım.
- Hız seçici, kütle spektrometresi, siklotron hesapları.
- Akım taşıyan tele kuvvet, halkaya tork ve manyetik moment; Hall gerilimi.
