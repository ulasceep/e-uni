# Dönme Dinamiği ve Tork

Geçen hafta dönmeyi yalnızca tanımladık. Bu hafta dönmeyi **neyin** başlattığını ve değiştirdiğini öğreniyoruz: **tork** (kuvvet momenti).
Dönme için Newton'un ikinci yasasını (τ = Iα) yazacak, makaralı sistemleri bu sefer makara kütlesini de hesaba katarak çözecek ve
**yuvarlanma** hareketini inceleyeceğiz.

## 1. Tork (kuvvet momenti)

Bir kuvvetin bir eksen etrafında döndürme etkisi:

**τ = r F sin φ** (φ: r ile F arasındaki açı) ⇒ vektörel olarak **τ = r × F** {{neden:  ¦ r ve F vektörlerinin çapraz çarpım tanımını kullan}}

- Birimi N·m (enerji birimi joule ile karıştırılmaz).
- **Moment kolu** d = r sin φ: eksenden kuvvetin etki çizgisine olan **dik uzaklık** ⇒ τ = F d.
- Eksenden geçen ya da eksene paralel kuvvet tork üretmez.
- İşaret: saat yönünün tersi **pozitif**, saat yönü **negatif** (genel kabul).

### Örnek

Kapı kolundan (menteşeye 0,8 m) 50 N kuvvet kapıya dik uygulanıyor: τ = 0,8 · 50 = **40 N·m**. Kuvvet kapıyla 30° yaparsa: τ = 0,8 · 50 · sin 30° = **20 N·m**.

> 💡 Anahtarı uzun tutmak, aynı kuvvetle daha büyük tork üretir; kapı kolları menteşeden uzağa takılır.

## 2. Dönme için Newton'un ikinci yasası

**Στ = I α** {{neden: -}}

| Doğrusal | Dönme |
|---|---|
| Kuvvet F | Tork τ |
| Kütle m | Eylemsizlik momenti I |
| İvme a | Açısal ivme α |
| F = ma | τ = Iα |

### Örnek

I = 0,5 kg·m²'lik disk kenarına (R = 0,2 m) teğet 10 N kuvvet: τ = 2 N·m ⇒ α = **4 rad/s²**. {{neden: Teğet kuvvet dik etki ettiğinden R ile kuvveti çarp ¦ Dönme için Newton'un ikinci yasasında τ değerini I'ya böl}}

## 3. Makara ve dönen cisim sistemleri

Makara kütlesi ihmal edilmiyorsa **ipin iki tarafındaki gerilmeler farklıdır**; aradaki fark makarayı döndürür.

**Çözüm adımları:**

1. Her öteleme yapan kütle için ΣF = ma.
2. Makara için Στ = Iα (gerilme farkı × yarıçap).
3. Kaymayan ip: **a = Rα**.
4. Denklemleri birlikte çöz.

### Örnek: makaradan sarkan kütle

Kütlesi M = 2 kg, yarıçapı R olan dolu disk makaraya sarılı ipin ucunda m = 1 kg kütle var (g = 10 m/s²):

- Kütle: mg − T = ma
- Makara: TR = ½MR² · (a/R) ⇒ T = ½Ma = a {{neden: Makara için τ, disk eylemsizlik momenti ve α bağıntılarını yaz ¦ İki taraftan R'leri sadeleştir ve verilen M değerini yerine koy}}
- Topla: mg = (m + ½M)a ⇒ a = 10/2 = **5 m/s²**, T = **5 N** {{neden: Kütle ve makara denklemlerini taraf tarafa toplayarak T'yi yok et ¦ Verilen kütlelerle a'yı çekip makara denkleminde yerine koy}}

> ⚠️ Makara kütlesiz kabul edilirse a = g çıkar (serbest düşme). Makaranın eylemsizliği ivmeyi azaltır: **a = mg/(m + I/R²)**.

## 4. Yuvarlanma hareketi

Kaymadan yuvarlanan cisim için: **v_km = R ω**, **a_km = R α**

- Toplam kinetik enerji: **K = ½Mv² + ½I_km ω²**
- Zemine temas eden nokta anlık olarak **duruyordur**; en üst nokta **2v** ile hareket eder.
- Kaymadan yuvarlanmada statik sürtünme **iş yapmaz** ⇒ mekanik enerji korunur.

### Eğik düzlemden yuvarlanma (h yüksekliğinden, durgun başlangıç)

Mgh = ½Mv² + ½(cMR²)(v/R)² ⇒ **v = √(2gh/(1 + c))** (I = cMR²) {{neden: Mekanik enerji korunumunda öteleme ve dönme kinetik enerjilerini topla ¦ M ve R'leri sadeleştirip ortak çarpanla v'yi yalnız bırak}}

| Cisim | c | v (h'den sonra) |
|---|---|---|
| Kayan kutu (sürtünmesiz) | 0 | √(2gh) |
| Dolu küre | 2/5 | √(10gh/7) |
| Dolu silindir | 1/2 | √(4gh/3) |
| Halka | 1 | √(gh) |

> 💡 Yarışta önce **dolu küre**, sonra silindir, en son halka gelir; kütle ve yarıçap fark etmez, yalnızca **şekil** (c) belirler.

## 5. Dönmede iş ve güç

- Sabit torkun işi: **W = τ Δθ**
- İş–enerji teoremi: **W_net = ΔK_dönme = ½Iω₂² − ½Iω₁²** {{neden: -}}
- Güç: **P = τ ω**

### Örnek

Bir motor 3000 rpm'de (100π rad/s) 50 N·m tork üretiyor: P = 50 · 100π ≈ **15,7 kW**.

## Sınavda nasıl çıkar?

- Tork: moment kolunu (dik uzaklığı) doğru bul; τ = rF sin φ.
- Makara kütleli sistem: her kütleye ΣF = ma, makaraya Στ = Iα, a = Rα; gerilmeler farklı.
- Yuvarlanma: K = ½Mv² + ½Iω², v = Rω; enerji korunumu ile hız.
- Hangi cisim önce iner? c küçük olan.
- Güç: P = τω; iş: W = τΔθ. {{neden: -}}
