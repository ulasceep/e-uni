# İki ve Üç Boyutta Hareket

Geçen hafta düz bir doğru üzerindeki hareketi inceledik. Gerçek hareketlerin çoğu ise düzlemde ya da uzaydadır: atılan bir top,
virajı dönen bir araç, yörüngedeki bir uydu. Bu hafta konum, hız ve ivmeyi **vektör** olarak ele alacak, en önemli iki örneği
(**eğik atış** ve **düzgün dairesel hareket**) ayrıntılı çözecek ve farklı gözlemcilerin gördüğü hareketi (**bağıl hareket**) inceleyeceğiz.

## 1. Konum, hız ve ivme vektörleri

- Konum: **r = x î + y ĵ + z k̂**
- Hız: **v = dr/dt** = vₓ î + vᵧ ĵ + v_z k̂ (her zaman yörüngeye **teğettir**)
- İvme: **a = dv/dt**

**Anahtar fikir:** Her eksendeki hareket **bağımsızdır**. x ve y yönlerinin denklemleri ayrı ayrı yazılır; ortak olan tek şey **zamandır**.

### Örnek

r(t) = (2t²) î + (3t) ĵ (m, s) ⇒ v = 4t î + 3 ĵ ⇒ a = 4 î (m/s²). t = 1 s'de sürat |v| = √(16 + 9) = **5 m/s**. {{neden:  ¦ Konum vektörünün zamana göre türevini bileşen bazında al ¦ Hız vektörünün zamana göre türevini al ¦ Hız bileşenlerini yerine koyup Pisagor teoremini uygula}}

## 2. Eğik atış hareketi

Hava direnci yoksa atılan cisim için (yukarı +y, g aşağı):

| | x yönü | y yönü |
|---|---|---|
| İvme | aₓ = 0 | aᵧ = −g |
| İlk hız | v₀ₓ = v₀ cos θ | v₀ᵧ = v₀ sin θ |
| Hız | vₓ = v₀ cos θ (sabit) | vᵧ = v₀ sin θ − gt |
| Konum | x = v₀ cos θ · t | y = v₀ sin θ · t − ½gt² |

### Aynı seviyeye düşen atış için formüller

- **Tepe süresi:** t_tepe = v₀ sin θ / g {{neden: Tepe noktasında düşey hızı sıfıra eşitleyip t_tepe'yi çek}}
- **Uçuş süresi:** T = 2v₀ sin θ / g {{neden: Simetriden dolayı uçuş süresi tepe süresinin iki katıdır}}
- **Maksimum yükseklik:** H = v₀² sin²θ / (2g) {{neden: Tepe süresini düşey konum denkleminde yerine koy}}
- **Menzil:** R = v₀² sin 2θ / g ⇒ en büyük menzil **θ = 45°**'de {{neden: Yatay hızı uçuş süresiyle çarpıp iki kat açı özdeşliğini kullan ¦ Sinüs fonksiyonunun en büyük değerini aldığı açıyı seç}}

> 💡 Toplamı 90° olan iki açı (ör. 30° ve 60°) **aynı menzili** verir; büyük açı daha yükseğe çıkar ve daha uzun süre havada kalır.

### Örnek

v₀ = 20 m/s, θ = 30°, g = 10 m/s²: v₀ₓ = 10√3 ≈ 17,3 m/s, v₀ᵧ = 10 m/s {{neden: Başlangıç hızını kosinüs ve sinüs ile yatay ve düşey bileşenlerine ayır}}

- t_tepe = 10/10 = **1 s**, T = **2 s** {{neden: Düşey hız bileşenini yerçekimi ivmesine bölüp ikiyle çarp}}
- H = 10²/(2·10) = **5 m** {{neden: Düşey hız ve g değerlerini maksimum yükseklik formülünde yerine koy}}
- R = 17,3 · 2 ≈ **34,6 m** (= 400 · sin 60°/10 = 20√3) {{neden: Yatay hızı uçuş süresiyle çarp ya da menzil formülünü kullan}}

### Yatay atış

Yükseklikten **yatay** atılan cisim (θ = 0): v₀ᵧ = 0. h yüksekliğinden düşme süresi **t = √(2h/g)** (atış hızından bağımsız), yatay uzaklık x = v₀ t.

Örnek: 80 m yükseklikten 15 m/s ile yatay atılan cisim (g = 10): t = √16 = 4 s, x = 60 m.

> ⚠️ Eğik atışta **tepe noktasında hız sıfır değildir**: yalnızca vᵧ = 0'dır, vₓ = v₀ cos θ korunur. İvme her noktada g'dir (aşağı).

## 3. Düzgün dairesel hareket

r yarıçaplı çember üzerinde **sabit süratle** hareket eden cismin hızının **yönü** sürekli değiştiği için ivmesi vardır:

**Merkezcil ivme:** a_m = v²/r, yönü her an **merkeze doğrudur**.

- Periyot (bir tur süresi): **T = 2πr / v**
- Frekans: f = 1/T (Hz)
- Açısal hız: **ω = 2π/T = v/r** ⇒ a_m = ω²r {{neden:  ¦ Merkezcil ivme formülünde çizgisel hız yerine açısal hız ifadesini yaz}}

### Örnek

r = 50 m'lik virajı 20 m/s ile dönen araç: a_m = 400/50 = **8 m/s²**.

## 4. Teğetsel ivme

Sürat de değişiyorsa ivmenin iki bileşeni vardır:

- **Teğetsel:** a_t = d|v|/dt (süratin değişimi; yörüngeye teğet)
- **Merkezcil (radyal):** a_r = v²/r (yönün değişimi; merkeze doğru)
- Toplam: **a = √(a_t² + a_r²)**

## 5. Bağıl hareket

A'nın yere göre hızı, A'nın B'ye göre hızı ile B'nin yere göre hızının toplamıdır:

**v_A/yer = v_A/B + v_B/yer**, buradan **v_A/B = v_A/yer − v_B/yer**

### Örnek: nehir problemi

Nehir 3 m/s ile akıyor; tekne suya göre 4 m/s ile karşı kıyıya (akıntıya dik) yönelmiş.

- Yere göre hız: √(4² + 3²) = **5 m/s**
- Nehir 80 m genişse karşıya geçiş süresi: 80/4 = **20 s** (yalnız dik bileşen önemlidir)
- Bu sürede akıntı yönünde sürüklenme: 3 · 20 = **60 m**

> 💡 Nehir sorularında karşıya geçiş süresini yalnızca **kıyıya dik hız bileşeni** belirler; akıntı süreyi değiştirmez, sadece sürükler.

## Sınavda nasıl çıkar?

- Eğik atış: hızı bileşenlere ayır, x'te sabit hız, y'de serbest düşme denklemlerini **ayrı** yaz; zaman ortak bağlantıdır.
- Yatay atışta düşme süresi yalnızca yüksekliğe bağlıdır.
- Tepe noktası: vᵧ = 0, vₓ ≠ 0.
- Dairesel hareket: a_m = v²/r = ω²r, merkeze doğru; T = 2πr/v. {{neden:  ¦ Çember çevresini çizgisel sürate bölerek periyodu yaz}}
- Bağıl hareket: vektörleri dikkatle topla/çıkar; dik bileşenlerle süre hesapla.
