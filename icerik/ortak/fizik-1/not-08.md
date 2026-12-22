# Doğrusal Momentum ve Çarpışmalar

Enerji korunumu güçlü bir araçtı ama çarpışmalarda enerjinin bir kısmı çoğu zaman ısıya ve sese gider. Bu hafta çarpışmalarda
**her zaman** işe yarayan yeni bir korunan büyüklük öğreniyoruz: **doğrusal momentum**. İtme kavramını, momentumun korunumunu,
esnek ve esnek olmayan çarpışmaları ve çok parçacıklı sistemlerin **kütle merkezini** göreceğiz.

## 1. Doğrusal momentum

**p = m v** (vektör; birimi kg·m/s)

- Momentum hız ile **aynı yöndedir**.
- Newton'un ikinci yasasının genel hali: **ΣF = dp/dt**
- Kinetik enerji ile ilişkisi: **K = p²/(2m)**

### Örnek

1000 kg'lık araç 20 m/s ⇒ p = 20 000 kg·m/s. 0,15 kg'lık beyzbol topu 40 m/s ⇒ p = 6 kg·m/s. {{neden:  ¦ Kütle ile hızı çarp, momentum tanımını uygula ¦  ¦ Topun kütlesi ile hızını çarp, momentum tanımını uygula}}

## 2. İtme (impuls) ve momentum teoremi

**I = ∫ F dt = Δp** (sabit kuvvette I = F Δt)

- İtme, momentumdaki değişime eşittir.
- F–t grafiğinin altındaki alan itmeyi verir.
- Aynı momentum değişimi **uzun sürede** gerçekleşirse ortalama kuvvet **küçük** olur: hava yastığı, kask, dizlerini bükerek yere inmek.

### Örnek

0,2 kg'lık top 10 m/s ile duvara çarpıp 8 m/s ile geri dönüyor; temas süresi 0,02 s:

Δp = m(v_s − v_i) = 0,2(−8 − 10) = −3,6 kg·m/s ⇒ F_ort = Δp/Δt = **−180 N** (duvardan dışarı doğru) {{neden: Ters yöndeki son hızı eksi alarak momentum değişimini yaz ¦ Ortalama kuvvet için momentum değişimini etkileşim süresine böl}}

> ⚠️ Geri dönen cisimde hızların işaretleri zıttır; Δp hesabında **işaretleri** mutlaka koru. 10 − 8 yazmak yanlıştır.

## 3. Momentumun korunumu

Sisteme etki eden **net dış kuvvet sıfırsa** toplam momentum sabittir:

**Σ p_ilk = Σ p_son** ⇒ m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ {{neden: Dış kuvvet yoksa toplam momentum korunur ¦ İki cismin çarpışma öncesi ve sonrası momentumlarını aç}}

- İç kuvvetler (çarpışma kuvvetleri, patlama) momentumu değiştirmez.
- Momentum **vektördür**: iki boyutta x ve y bileşenleri ayrı ayrı korunur.

### Örnek: geri tepme

4 kg'lık tüfekten 0,01 kg'lık mermi 400 m/s ile çıkıyor (başta durgun):

0 = 0,01 · 400 + 4 · V ⇒ V = **−1 m/s** (tüfek geri teper) {{neden: Başlangıç momentumu sıfır olduğundan son momentumlar toplamını sıfıra eşitle ¦ Eşitlikten tüfeğin geri tepme hızı V'yi yalnız bırak}}

## 4. Çarpışma türleri

| Tür | Momentum | Kinetik enerji |
|---|---|---|
| Esnek | Korunur | Korunur |
| Esnek olmayan | Korunur | Korunmaz (azalır) |
| Tam esnek olmayan (yapışan) | Korunur | En çok kayıp |

### Tam esnek olmayan çarpışma

Cisimler birlikte hareket eder: **m₁v₁ + m₂v₂ = (m₁ + m₂)V**

Örnek: 2 kg, 6 m/s ile duran 1 kg'a çarpıp yapışıyor: V = 12/3 = **4 m/s**. Kinetik enerji 36 J → 24 J, kayıp **12 J**.

### Tek boyutta esnek çarpışma (m₂ başta durgun)

- **v₁′ = (m₁ − m₂)/(m₁ + m₂) · v₁** {{neden: Momentum ve kinetik enerji korunumunu birlikte çözerek v₁′ ifadesini elde et}}
- **v₂′ = 2m₁/(m₁ + m₂) · v₁** {{neden: Momentum ve kinetik enerji korunumundan durgun cismin son hızını yaz}}

Özel durumlar:

- Eşit kütleler: hızlar **yer değiştirir** (v₁′ = 0, v₂′ = v₁) ⇒ bilardo. {{neden: Esnek çarpışma formüllerinde kütleleri eşit al ¦ }}
- m₁ ≫ m₂: hafif cisim ≈ 2v₁ ile fırlar.
- m₁ ≪ m₂: hafif cisim ≈ −v₁ ile geri döner (duvara çarpan top).

> 💡 Tek boyutlu esnek çarpışmada kısa yol: **yaklaşma hızı = uzaklaşma hızı**: v₁ − v₂ = −(v₁′ − v₂′).

### Balistik sarkaç

m kütleli mermi v ile asılı M bloğuna saplanıp onunla h kadar yükselir:

1. Çarpışma (momentum): mv = (m + M)V
2. Yükselme (enerji): ½(m + M)V² = (m + M)gh ⇒ V = √(2gh) {{neden: Çarpışma sonrası kinetik enerjiyi maksimum yükseklikteki potansiyel enerjiye eşitle ¦ Ortak kütleleri sadeleştirip iki tarafın karekökünü al}}
3. **v = (m + M)/m · √(2gh)** {{neden: Çarpışmadaki momentum korunumunda V yerine yükselme hızını koy}}

> ⚠️ Çarpışma anında enerji **korunmaz**; ikisini tek denklemde birleştirmek (½mv² = (m + M)gh) yanlış sonuç verir.

## 5. İki boyutta çarpışma

x ve y için iki ayrı korunum denklemi:

- m₁v₁ₓ + m₂v₂ₓ = m₁v₁ₓ′ + m₂v₂ₓ′ {{neden: Momentum korunumunu yatay eksen bileşenleri için yaz}}
- m₁v₁ᵧ + m₂v₂ᵧ = m₁v₁ᵧ′ + m₂v₂ᵧ′ {{neden: Momentum korunumunu düşey eksen bileşenleri için yaz}}

Örnek: 1000 kg'lık araç doğuya 20 m/s, 2000 kg'lık kamyon kuzeye 10 m/s; kavşakta çarpışıp yapışıyorlar:

Pₓ = 20 000, Pᵧ = 20 000 ⇒ V = √(2) · 20 000/3000 ≈ **9,4 m/s**, kuzeydoğu yönünde (45°). {{neden:  ¦ Dik bileşenlerden bileşke momentumu Pisagor ile bulup toplam kütleye böl}}

## 6. Kütle merkezi

**x_km = Σ mᵢxᵢ / Σ mᵢ** (y ve z için benzer)

- Simetrik ve düzgün cisimlerde kütle merkezi geometrik merkezdedir.
- Sistemin hareketi: **M a_km = ΣF_dış** — kütle merkezi, tüm dış kuvvetler oraya uygulanmış gibi hareket eder.
- Dış kuvvet yoksa kütle merkezi **sabit hızla** hareket eder (ya da durur); patlayan mermi parçalarının kütle merkezi parabol yörüngesini sürdürür.

### Örnek

x = 0'da 2 kg, x = 3 m'de 4 kg: x_km = (0 + 12)/6 = **2 m**.

## Sınavda nasıl çıkar?

- Çarpışma, patlama, geri tepme ⇒ **momentum korunumu** (net dış kuvvet sıfır ya da çok kısa süre).
- "Yapışıyor / birlikte hareket ediyor" ⇒ tam esnek olmayan; enerji kaybını ayrıca hesapla.
- "Esnek" ⇒ momentum + kinetik enerji (ya da yaklaşma hızı = uzaklaşma hızı).
- Kuvvet ve süre sorusu ⇒ itme: F Δt = Δp; işaretlere dikkat. {{neden: -}}
- Balistik sarkaç ⇒ önce momentum, sonra enerji.
- İki boyut ⇒ x ve y ayrı ayrı.
