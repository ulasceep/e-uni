# Birinci Mertebe Denklemlerin Uygulamaları

Diferansiyel denklemlerin asıl gücü, gerçek sistemleri modellemesindedir. Bu hafta birinci mertebe denklemlerle kurulan klasik
mühendislik modellerini işliyoruz: **üstel büyüme/bozunma** (nüfus, radyoaktif tarihleme), **Newton'un soğuma yasası**, **karışım (tank)
problemleri**, **RC ve RL devreleri**, **sürtünmeli düşme** ve **dik yörüngeler**. Her problemde aynı üç adım vardır: **modeli kur →
çöz → parametreleri ver(il)en bilgilerle bul ve yorumla**.

## 1. Üstel büyüme ve bozunma

**dN/dt = kN ⇒ N(t) = N₀e^{kt}**.
- Katlanma süresi T₂ = ln 2 / k (k > 0); yarı ömür T₁/₂ = ln 2 / |k| (k < 0).
- **Örnek**: Bir nüfus 10 yılda 1000'den 3000'e çıkıyor. k = ln 3 / 10. 10.000'e ulaşma süresi: t = 10 ln 10 / ln 3 ≈ 20,96 yıl.
- **Karbon-14 tarihleme** (T₁/₂ = 5730 yıl): örnekte C-14'ün %30'u kalmışsa yaş t = 5730 · ln(1/0,3)/ln 2 ≈ 9953 yıl.

## 2. Newton'un soğuma (ısınma) yasası

**dT/dt = −k(T − Tₒ)** (Tₒ ortam sıcaklığı) ⇒ **T(t) = Tₒ + (T₀ − Tₒ)e^{−kt}**.

**Örnek**: 100 °C'lik bir cisim 20 °C'lik odada 10 dakikada 60 °C'ye soğuyor. 60 − 20 = 80e^{−10k} ⇒ e^{−10k} = 1/2 ⇒ k = ln 2/10.
30 °C olması: 10 = 80e^{−kt} ⇒ e^{−kt} = 1/8 ⇒ **t = 30 dk** (üç "yarılanma").

## 3. Karışım problemleri

x(t): tanktaki madde miktarı. **dx/dt = (giriş hızı) − (çıkış hızı) = rᵢcᵢ − rₒ · x/V(t)**, V(t) = V₀ + (rᵢ − rₒ)t.

**Sabit hacim**: 100 L tank, 10 kg tuz; 4 L/dk, 0,5 kg/L girer; 4 L/dk çıkar ⇒ x' = 2 − x/25 ⇒ x = 50 − 40e^{−t/25} (5. hafta).

**Değişen hacim**: 100 L'de 10 kg tuz; 3 L/dk, 0,2 kg/L girer; 2 L/dk çıkar ⇒ V = 100 + t.
x' + 2x/(100 + t) = 0,6. μ = (100 + t)² ⇒ ((100 + t)²x)' = 0,6(100 + t)² ⇒ (100 + t)²x = 0,2(100 + t)³ + C.
x(0) = 10 ⇒ C = −10⁵ ⇒ **x = 0,2(100 + t) − 10⁵/(100 + t)²**. t = 50 dk: x ≈ 30 − 4,44 = 25,56 kg.

> ⚠️ Çıkış derişimi her zaman **x/V(t)**'dir; hacim değişiyorsa V(t) zamanla değişir.

## 4. Elektrik devreleri

**RC devresi** (seri, kaynak E): R dq/dt + q/C = E ⇒ **q(t) = CE(1 − e^{−t/RC})**, zaman sabiti τ = RC.
Örnek: R = 100 Ω, C = 0,001 F, E = 10 V ⇒ q' + 10q = 0,1 ⇒ q = 0,01(1 − e^{−10t}) C; τ = 0,1 s.

**RL devresi**: L di/dt + Ri = E ⇒ **i(t) = (E/R)(1 − e^{−Rt/L})**, τ = L/R.

**AC kaynak**: L = R = 1, E = sin t, i(0) = 0 ⇒ i' + i = sin t ⇒ **i = (sin t − cos t)/2 + e^{−t}/2**.
Geçici terim e^{−t}/2, kalıcı terim (√2/2)sin(t − π/4) (faz kayması π/4).

## 5. Sürtünmeli düşme

**m dv/dt = mg − kv** (hızla orantılı hava direnci) ⇒ **v(t) = (mg/k)(1 − e^{−kt/m})**.
- **Limit (terminal) hız**: v_∞ = mg/k.
- Örnek: m = 10 kg, g = 9,8, k = 2 ⇒ v = 49(1 − e^{−t/5}) m/s; v_∞ = 49 m/s.
- Konum: x(t) = ∫v dt = 49t + 245(e^{−t/5} − 1).

## 6. Dik (ortogonal) yörüngeler

Bir eğri ailesini her noktada dik açıyla kesen eğriler:
1. Ailenin diferansiyel denklemini bul: y' = f(x, y) (parametreyi yok et).
2. Dik yörüngelerin denklemi: **y' = −1/f(x, y)**.
3. Çöz.

**Örnekler**:
- x² + y² = C (çemberler) ⇒ y' = −x/y ⇒ dik: y' = y/x ⇒ **y = kx** (orijinden geçen doğrular).
- y = Cx² ⇒ y' = 2y/x ⇒ dik: y' = −x/(2y) ⇒ **x² + 2y² = K** (elipsler).
- y = Ceˣ ⇒ y' = y ⇒ dik: y' = −1/y ⇒ **y² = −2x + K**.

(Uygulama: elektrik alan çizgileri ile eşpotansiyel eğriler, ısı akış çizgileri ile izotermler.)

## Sınavda nasıl çıkar?

- Sözel problemden diferansiyel denklemi kurma (en önemli adım).
- Büyüme/bozunma, soğuma problemlerinde k'yı veriden bulma ve bir zaman veya değer hesaplama.
- Sabit veya değişen hacimli karışım problemi.
- RC/RL devresinde akım/yük ve zaman sabiti.
- Dik yörüngeler.
