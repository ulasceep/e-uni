# Tek Boyutta Hareket

Kinematik, hareketi **nedenine bakmadan** tanımlar: cisim nerede, ne kadar hızlı, hızı nasıl değişiyor? Bu hafta doğru boyunca
hareketi konum, hız ve ivme kavramlarıyla inceleyecek, sabit ivmeli hareketin dört denklemini öğrenecek ve serbest düşmeye
uygulayacağız. Bu denklemler dönem boyunca (dönme hareketi dahil) defalarca karşına çıkacak.

## 1. Konum, yer değiştirme ve yol

- **Konum (x):** Cismin seçilen bir orijine göre yeri. Bir yön pozitif seçilir.
- **Yer değiştirme:** **Δx = x_son − x_ilk** (vektör; işaretli).
- **Alınan yol:** Hareket boyunca kat edilen toplam mesafe (skaler; her zaman ≥ 0).

### Örnek

Bir koşucu x = 0'dan x = 100 m'ye gidip x = 40 m'ye geri dönüyor.

- Yer değiştirme: Δx = 40 − 0 = **+40 m**
- Alınan yol: 100 + 60 = **160 m**

## 2. Hız

- **Ortalama hız:** **v_ort = Δx / Δt** (vektör) {{neden: Yer değiştirmeyi geçen süreye böl}}
- **Ortalama sürat:** toplam yol / toplam süre (skaler)
- **Anlık hız:** **v = dx/dt** (konum–zaman grafiğinde teğetin eğimi)

### Örnek

x(t) = 3t² − 2t + 1 (m, s) ⇒ v(t) = dx/dt = **6t − 2** ⇒ v(2) = 10 m/s {{neden:  ¦ Konum fonksiyonunun t'ye göre türevini al ¦ Hız ifadesinde t yerine verilen süreyi koy}}

## 3. İvme

- **Ortalama ivme:** a_ort = Δv / Δt {{neden: Hız değişimini geçen süreye böl}}
- **Anlık ivme:** **a = dv/dt = d²x/dt²** (hız–zaman grafiğinde eğim)

Yukarıdaki örnekte a = dv/dt = **6 m/s²** (sabit).

> ⚠️ İvmenin işareti cismin hızlandığını ya da yavaşladığını **tek başına** söylemez. Hız ve ivme **aynı işaretliyse** cisim hızlanır,
> **zıt işaretliyse** yavaşlar. Örneğin v = −5 m/s ve a = −2 m/s² olan cisim hızlanmaktadır.

## 4. Grafiklerin dili

| Grafik | Eğimi | Altındaki alan |
|---|---|---|
| x–t | hız | — |
| v–t | ivme | yer değiştirme |
| a–t | — | hız değişimi |

> 💡 v–t grafiğinde x ekseninin altında kalan alan **negatif** yer değiştirmedir. Alınan yolu bulmak için alanların mutlak değerleri toplanır.

## 5. Sabit ivmeli hareket

a sabitse dört temel denklem (t = 0'da konum x₀, hız v₀):

| Denklem | İçermeyen büyüklük |
|---|---|
| **v = v₀ + at** | x |
| **x = x₀ + v₀t + ½at²** | v |
| **v² = v₀² + 2a(x − x₀)** | t |
| **x = x₀ + ½(v₀ + v)t** | a |

**Strateji:** Bilinenleri ve isteneni listele; **istenmeyen ve bilinmeyen** büyüklüğü içermeyen denklemi seç.

### Örnek

Bir araç 20 m/s hızla giderken frene basıyor ve 4 m/s² ile sabit yavaşlıyor. Durana kadar ne kadar yol alır?

v = 0, v₀ = 20 m/s, a = −4 m/s², Δx = ? (t sorulmuyor) ⇒ v² = v₀² + 2aΔx {{neden:  ¦ Süre sorulmadığından zamansız hız denklemini seç}}

0 = 400 − 8Δx ⇒ **Δx = 50 m**. Süre: 0 = 20 − 4t ⇒ t = 5 s. {{neden: Verilen değerleri zamansız hız denkleminde yerine koy ¦ Denklemden Δx değerini yalnız bırak ¦ Verilenleri sabit ivmeli hız denkleminde yerine koy ¦ Denklemden t süresini yalnız bırak}}

## 6. Serbest düşme

Hava direnci ihmal edilirse yere yakın her cisim aynı ivmeyle düşer: **a = −g**, g ≈ 9,8 m/s² (yukarı pozitif).

- Bırakılan cisim: v₀ = 0
- Yukarı atılan cisim: tepe noktasında **v = 0** (ama a = −g, ivme sıfır değil!)
- Yukarı atılıp aynı seviyeye dönen cisim: çıkış süresi = iniş süresi, dönüş hızı = atış hızı (ters yönde)

### Örnek

Bir top 20 m/s ile yukarı atılıyor (g = 10 m/s²).

- Tepeye çıkış süresi: 0 = 20 − 10t ⇒ **t = 2 s** {{neden: Tepe noktasında hızı sıfır alıp hız denklemine yaz ¦ Denklemden t süresini yalnız bırak}}
- Maksimum yükseklik: 0 = 400 − 20h ⇒ **h = 20 m** {{neden: Tepe noktasında hızı sıfır alıp zamansız denkleme yaz ¦ Denklemden h yüksekliğini yalnız bırak}}
- Havada kalma süresi: **4 s**

### Örnek

Bir taş 45 m yükseklikten serbest bırakılıyor (g = 10 m/s²): 45 = ½ · 10 · t² ⇒ **t = 3 s**, çarpma hızı v = gt = **30 m/s**. {{neden: İlk hızı sıfır alıp serbest düşme konum denklemine yaz ¦ Süreyi çekip serbest düşme hız denkleminde yerine koy}}

> ⚠️ Tepe noktasında hız sıfırdır ama **ivme sıfır değildir**; ivme hareket boyunca −g'dir. "Tepede ivme sıfır" cevabı klasik yanlıştır.

## 7. Değişken ivme: türev ve integral

İvme sabit değilse denklemler kullanılamaz; kalkülüs kullanılır:

- v(t) = dx/dt, a(t) = dv/dt {{neden: Anlık hız konumun, anlık ivme hızın zamana göre türevidir}}
- v(t) = v₀ + ∫₀ᵗ a(t′) dt′, x(t) = x₀ + ∫₀ᵗ v(t′) dt′ {{neden: İvmeden hıza ve hızdan konuma integral alarak geç}}

### Örnek

a(t) = 6t (m/s²), v(0) = 2 m/s, x(0) = 0 ⇒ v(t) = 3t² + 2, x(t) = t³ + 2t ⇒ x(2) = **12 m** {{neden:  ¦ Sırayla integral alıp başlangıç koşullarıyla sabitleri belirle ¦ Konum fonksiyonunda t yerine verilen süreyi koy}}

## Sınavda nasıl çıkar?

- Önce **pozitif yönü** seç ve tüm büyüklükleri işaretleriyle yaz.
- Sabit ivmeli harekette bilinenleri listeleyip uygun denklemi seç.
- Serbest düşmede a = −g; tepe noktasında v = 0. {{neden: -}}
- Grafik sorularında: x–t eğimi hız, v–t eğimi ivme, v–t alanı yer değiştirme.
- İvme zamana bağlıysa türev/integral kullan; sabit ivme denklemlerini kullanma.
