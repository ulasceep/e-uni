# Açısal Momentum

Doğrusal momentum çarpışmaları çözmemizi sağladı. Dönme hareketinde onun karşılığı **açısal momentumdur**. Kollarını kapatınca hızlanan
patenci, dönen bir sandalyede ağırlıkları içeri çeken öğrenci, Güneş'e yaklaştıkça hızlanan gezegenler: hepsi **açısal momentumun korunumuyla**
açıklanır. Bu hafta tanımı, tork ile ilişkisini, korunumu ve jiroskobun ilginç davranışını öğreneceğiz.

## 1. Parçacığın açısal momentumu

Bir orijine göre r konumunda, p momentumuna sahip parçacık için:

**L = r × p = m (r × v)** ⇒ büyüklüğü **L = m v r sin φ** {{neden: Parçacığın açısal momentumunu çizgisel momentum tanımıyla hız cinsinden yaz ¦ Vektörel çarpımın büyüklüğünü aradaki açının sinüsüyle yaz}}

- Birimi kg·m²/s.
- Yönü sağ el kuralıyla bulunur (r ve p'ye dik).
- Düz bir çizgide giden parçacığın bile, çizgi üzerinde olmayan bir noktaya göre açısal momentumu vardır: L = m v d (d: dik uzaklık).

### Örnek

0,5 kg'lık top 4 m/s ile 2 m yarıçaplı çemberde dönüyor: L = m v r = 0,5 · 4 · 2 = **4 kg·m²/s**. {{neden: Dairesel harekette hız yarıçapa dik olduğundan verilenleri yerine koy}}

## 2. Katı cismin açısal momentumu

Sabit bir eksen etrafında dönen katı cisim için:

**L = I ω** {{neden: -}}

| Doğrusal | Dönme |
|---|---|
| p = m v | L = I ω |
| F = dp/dt | τ = dL/dt |
| İtme: F Δt = Δp | Açısal itme: τ Δt = ΔL |

### Örnek

I = 2 kg·m², ω = 5 rad/s ⇒ L = **10 kg·m²/s**. {{neden:  ¦ Verilen eylemsizlik momenti ve açısal hızı katı cisim bağıntısında çarp}}

## 3. Tork ve açısal momentum

**Στ_dış = dL/dt** {{neden: -}}

- Net dış tork açısal momentumu değiştirir; doğrusal hareketteki ΣF = dp/dt'nin karşılığıdır.
- Sabit tork için: **τ Δt = ΔL**

Örnek: Durgun bir çarka (I = 0,5 kg·m²) 3 N·m tork 2 s uygulanıyor: ΔL = 6 kg·m²/s ⇒ ω = 6/0,5 = **12 rad/s**. {{neden: Sabit dış tork ile süreyi çarparak açısal momentum değişimini yaz ¦ Başlangıçta durgun olduğundan son açısal momentumu eylemsizlik momentine böl}}

## 4. Açısal momentumun korunumu

Net dış tork sıfırsa: **L = sabit** ⇒ **I₁ ω₁ = I₂ ω₂** {{neden: Zamana göre türevi sıfır olduğundan açısal momentum değişmez ¦ Katı cisim için ilk ve son açısal momentumları birbirine eşitle}}

- Eylemsizlik momenti **azalırsa** açısal hız **artar**.
- Dönme kinetik enerjisi **korunmaz**: K = L²/(2I) olduğundan I azalınca K artar (artış, kişinin kollarını çekerken yaptığı işten gelir).

### Örnek: patenci

I₁ = 4 kg·m², ω₁ = 2 rad/s ⇒ kollarını kapatınca I₂ = 1,6 kg·m²: ω₂ = 4 · 2/1,6 = **5 rad/s**. {{neden:  ¦ Açısal momentumun korunumundan ilk çarpımı yeni eylemsizlik momentine böl}}

Enerji: K₁ = ½ · 4 · 4 = 8 J, K₂ = ½ · 1,6 · 25 = 20 J (artış 12 J, kas işi).

### Örnek: diske düşen kütle (dönme çarpışması)

Dönen bir diskin (I₁, ω₁) üzerine durgun bir halka (I₂) bırakılıp birlikte dönerlerse:

I₁ω₁ = (I₁ + I₂)ω ⇒ ω = I₁ω₁/(I₁ + I₂) — tam esnek olmayan çarpışmanın dönme karşılığı; kinetik enerji **azalır**.

### Örnek: döner platforma koşan çocuk

Durgun platform (I = 200 kg·m², R = 2 m), 40 kg çocuk platformun kenarına teğet 3 m/s ile atlıyor:

L = m v R = 40 · 3 · 2 = 240 = (200 + 40 · 4)ω ⇒ ω = 240/360 = **0,67 rad/s** {{neden: Çocuğun ilk açısal momentumunu birlikte dönen sistemin son açısal momentumuna eşitle ¦ Toplam açısal momentumu sistemin toplam eylemsizlik momentine bölerek ω değerini çek}}

### Kepler'in ikinci yasası

Gezegene etki eden kütle çekimi merkezi bir kuvvettir (Güneş'e doğru) ⇒ Güneş'e göre torku sıfır ⇒ L korunur ⇒ **eşit zamanlarda eşit alanlar** taranır; gezegen Güneş'e yaklaştıkça hızlanır: **v₁ r₁ = v₂ r₂** (yörüngenin en yakın ve en uzak noktalarında). {{neden: Kütle çekimi konum vektörüne paralel olduğundan vektörel çarpım sıfır olur ¦ Net dış tork sıfır olduğundan açısal momentum sabit kalır}}

> ⚠️ Açısal momentum korunumu için **net dış torkun** sıfır olması gerekir; net dış kuvvetin sıfır olması yetmez (ve gerekmez).

## 5. Jiroskop ve presesyon

Hızla dönen bir topaç ya da jiroskop eğik konumda devrilmez; bunun yerine dönme ekseni düşey eksen etrafında yavaşça döner (**presesyon**).

- Ağırlığın oluşturduğu tork, L'ye **diktir**: L'nin büyüklüğünü değil **yönünü** değiştirir.
- Presesyon açısal hızı: **Ω = M g r / (I ω)** (r: destekten kütle merkezine uzaklık)
- Dönme hızı (ω) büyüdükçe presesyon yavaşlar; bisiklet tekerleklerinin ve uçak jiroskoplarının kararlılığı buna dayanır.

## Sınavda nasıl çıkar?

- Patenci, dönen sandalye, platform: **I₁ω₁ = I₂ω₂**; enerjinin korunmadığını göster.
- Dönen sisteme kütle ekleme/çıkarma: noktasal kütlenin I'sı mr².
- Doğrusal hareket eden cismin açısal momentumu: L = m v d.
- Tork ve süre verilmişse: τΔt = ΔL.
- Kepler: v_yakın r_yakın = v_uzak r_uzak.
