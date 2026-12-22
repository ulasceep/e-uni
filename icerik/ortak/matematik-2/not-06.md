# Parametrik Denklemler ve Kutupsal Koordinatlar

Bir parçacığın düzlemdeki yolu çoğu zaman y = f(x) biçiminde yazılamaz: çember, sikloid, spiral… Bu hafta eğrileri **parametrik**
(x = f(t), y = g(t)) ve **kutupsal** (r = f(θ)) biçimde tanımlamayı; bu eğrilerin **teğet eğimini**, **yay uzunluğunu** ve **sınırladığı
alanı** hesaplamayı öğreniyoruz.

## 1. Parametrik eğriler

x = f(t), y = g(t), t ∈ [α, β]. t çoğu zaman zamandır; eğrinin bir **yönü** vardır.

**Parametreyi yok etme**:
- x = 2 cos t, y = 3 sin t ⇒ x²/4 + y²/9 = 1 (elips). {{neden:  ¦ Trigonometrik özdeşlikle parametreyi yok ederek kartezyen denklemi elde et}}
- x = 1 + t, y = t² ⇒ y = (x − 1)² (parabol). {{neden:  ¦ İlk denklemden t parametresini çekip ikinci denklemde yerine koy}}
- **Sikloid** (yuvarlanan tekerlek üzerindeki nokta): x = R(t − sin t), y = R(1 − cos t).

## 2. Teğet ve ikinci türev

**dy/dx = (dy/dt)/(dx/dt)** (dx/dt ≠ 0).
**d²y/dx² = [d/dt (dy/dx)] / (dx/dt)**. {{neden: Zincir kuralıyla parametrik birinci türev formülünü yaz ¦ Birinci türeve tekrar parametrik zincir kuralını uygula}}

- Yatay teğet: dy/dt = 0, dx/dt ≠ 0. Dikey teğet: dx/dt = 0, dy/dt ≠ 0. {{neden: -}}

**Örnek**: x = t², y = t³ − 3t ⇒ dy/dx = (3t² − 3)/(2t).
Yatay teğet t = ±1 ⇒ (1, −2) ve (1, 2); dikey teğet t = 0 ⇒ (0, 0).
d²y/dx² = [3(t² + 1)/(2t²)] / (2t) = 3(t² + 1)/(4t³). t = 2'de (4, 2): eğim 9/4, d²y/dx² = 15/32 > 0 (yukarı bükey).
Bu eğri t = ±√3'te (3, 0) noktasından iki kez geçer ve bir **ilmek** oluşturur. {{neden:  ¦ Parametrik türev kuralıyla y'nin t'ye türevini x'in t'ye türevine böl ¦ Payı sıfır yapan t değerlerini bul ¦ Bulunan t değerlerini denklemde yerine koy, sonra paydayı sıfırla ¦ Dikey teğet parametresini x ve y denklemlerinde yerine koy ¦ Birinci türevin t'ye göre türevini dx/dt ifadesine böl ¦ Verilen t değerini nokta, birinci türev ve ikinci türevde yerine koy}}

## 3. Yay uzunluğu ve alan (parametrik)

**L = ∫ √((dx/dt)² + (dy/dt)²) dt** {{neden: -}}

- x = t³, y = (3/2)t², 0 ≤ t ≤ 1: √(9t⁴ + 9t²) = 3t√(t² + 1) ⇒ L = [(t² + 1)^(3/2)]₀¹ = **2√2 − 1**. {{neden: Türevlerin karelerini toplayıp ortak çarpanı kök dışına çıkar ¦ Değişken değiştirme ile belirli integrali değerlendir}}
- x = eᵗ cos t, y = eᵗ sin t, 0 ≤ t ≤ π: √(2e²ᵗ) ⇒ L = √2(e^π − 1). {{neden: Çarpım türevi alıp kareleri trigonometrik özdeşlikle sadeleştir ¦ Kökten çıkarılan üstel fonksiyonun belirli integralini al}}
- Sikloidin bir kemeri (0 ≤ t ≤ 2π): **L = 8R**, altındaki alan **A = ∫ y dx = ∫ R(1 − cos t) · R(1 − cos t) dt = 3πR²**. {{neden: Sikloid denklemlerini parametrik alan integralinde yerine koyup değerlendir}}

**Alan**: A = |∫ y (dx/dt) dt| (eğri bir kez çizilmek kaydıyla).

## 4. Kutupsal koordinatlar

Nokta (r, θ): x = r cos θ, y = r sin θ; r² = x² + y², tan θ = y/x (çeyrek bölgeye dikkat). {{neden: -}}
- (2, π/3) ⇒ (1, √3). (−1, 1) ⇒ (√2, 3π/4).
- Bir noktanın sonsuz kutupsal gösterimi vardır: (r, θ) = (r, θ + 2π) = (−r, θ + π). {{neden: -}}

**Dönüşüm örnekleri**:
- r = 4 sin θ ⇒ r² = 4r sin θ ⇒ x² + y² = 4y ⇒ x² + (y − 2)² = 4 (çember). {{neden:  ¦ İki tarafı r ile çarp ¦ Kutupsal dönüşüm bağıntılarını yerine koy ¦ Terimleri toplayıp y cinsinden tam kareye tamamla}}
- r = 2/(1 − cos θ) ⇒ r = 2 + x ⇒ x² + y² = (2 + x)² ⇒ y² = 4x + 4 (parabol). {{neden:  ¦ Paydayı karşıya çarpıp kutupsal dönüşümle x terimini yaz ¦ İki tarafın karesini alıp r karesini x ve y ile yaz ¦ Parantez karesini açıp x karelerini sadeleştir}}

**Önemli eğriler**: r = a (çember), θ = c (doğru), r = 2a cos θ (çember), r = a(1 + cos θ) (**kardioid**), r = a cos(nθ) (**gül**: n tek ise n yaprak, çift ise 2n yaprak), r = aθ (spiral).

## 5. Kutupsal eğrilerde teğet, alan, yay uzunluğu

**Eğim**: dy/dx = (r' sin θ + r cos θ)/(r' cos θ − r sin θ).
Kardioid r = 1 + cos θ, θ = π/2: r = 1, r' = −1 ⇒ eğim = (−1 + 0)/(0 − 1) = 1; θ = π/3'te eğim 0 (yatay teğet). {{neden: Çarpım kuralıyla parametrik türev formülünü kutupsal koordinatlara uygula ¦ Verilen açıda r fonksiyonunu ve türevini değerlendir ¦ Bulunan değerleri kutupsal eğim formülünde yerine koy ¦ Eğim formülünün payını sıfırlayan açıyı belirle}}

**Alan**: **A = (1/2) ∫ r² dθ**. {{neden: -}}
- Kardioid r = 1 + cos θ: (1/2)∫₀^(2π) (1 + cos θ)² dθ = **3π/2**.
- r = cos 2θ'nın bir yaprağı (−π/4 ≤ θ ≤ π/4): π/8 (dört yaprak toplamı π/2).
- **İki eğri arası**: A = (1/2)∫ (r_dış² − r_iç²) dθ. r = 3 sin θ içinde, r = 1 + sin θ dışında: kesişim sin θ = 1/2 ⇒ θ ∈ [π/6, 5π/6], A = **π**. {{neden:  ¦ İki eğrinin r ifadelerini eşitleyerek kesişim denklemini kur ¦ Kesişim açılarını belirleyip iki eğri arası alan integralini al}}
- r = 2 cos θ içinde, r = 1 dışında: θ ∈ [−π/3, π/3], A = π/3 + √3/2.

**Yay uzunluğu**: **L = ∫ √(r² + (dr/dθ)²) dθ**. Kardioid r = 1 + cos θ: L = **8**. {{neden:  ¦ Kardioid denklemini ve türevini yay uzunluğu integralinde değerlendir}}

> ⚠️ Kutupsal alanda sınırlar, eğrinin **bir kez** çizildiği aralık olmalıdır; kesişim noktaları hem denklemi çözerek hem de çizimle (kutup noktası dahil) bulunmalıdır.

## Sınavda nasıl çıkar?

- Parametreyi yok edip eğriyi tanıma; dy/dx, d²y/dx², yatay/dikey teğetler, teğet doğru denklemi.
- Parametrik yay uzunluğu ve alan (sikloid).
- Kutupsal ↔ kartezyen dönüşüm; eğri çizimi.
- Kutupsal alan (tek eğri, iki eğri arası) ve yay uzunluğu.
