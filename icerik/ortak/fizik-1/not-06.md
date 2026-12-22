# İş ve Kinetik Enerji

Newton yasalarıyla her problemi çözebiliriz ama kuvvet değişkense ya da yol karmaşıksa ivmeyi adım adım izlemek zorlaşır.
**Enerji** yaklaşımı bu durumlarda işi çok kolaylaştırır: vektörlerle değil, **skaler** büyüklüklerle çalışırız. Bu hafta iş kavramını,
kinetik enerjiyi ve ikisini bağlayan **iş–kinetik enerji teoremini** öğreneceğiz; haftayı güçle bitireceğiz.

## 1. Sabit kuvvetin yaptığı iş

Bir F kuvveti cismi d kadar yer değiştirdiğinde yaptığı iş:

**W = F · d = F d cos θ** (θ: kuvvet ile yer değiştirme arasındaki açı)

- İş **skalerdir**, birimi **joule** (J = N·m).
- **θ < 90°** ⇒ W > 0 (kuvvet hareketi destekler)
- **θ = 90°** ⇒ W = 0 (kuvvet harekete diktir) {{neden:  ¦ Dik açının kosinüsü sıfır olduğundan yapılan iş sıfırlanır}}
- **θ > 90°** ⇒ W < 0 (kuvvet harekete karşı koyar; ör. sürtünme)

### Örnek

20 N'luk kuvvet yatayla 60° açıyla bir kutuyu 5 m çekiyor: W = 20 · 5 · cos 60° = **50 J**.

### Örnekler: işi sıfır olan kuvvetler

- Yatay harekette **normal kuvvet** ve **ağırlık** iş yapmaz (harekete dik).
- Düzgün dairesel harekette **merkezcil kuvvet** iş yapmaz (hıza hep dik).
- Kutuyu elinde tutup yatayda taşıyan kişi kutuya (fizik anlamında) **iş yapmaz**.

> ⚠️ Yorulmak iş yapmak değildir. Duvarı saatlerce itsen de duvar hareket etmediği için yaptığın iş **sıfırdır** (d = 0).

### Net iş

Birden çok kuvvet varsa: **W_net = Σ Wᵢ = (ΣF) · d**

## 2. Değişken kuvvetin işi

Kuvvet konumla değişiyorsa iş integralle bulunur:

**W = ∫ F(x) dx** (x₁'den x₂'ye) = F–x grafiğinin altındaki alan

### Yay kuvveti

Hooke yasası: **F_yay = −kx** (k: yay sabiti, N/m; x: denge konumundan uzama/sıkışma)

- Yayı 0'dan x kadar **germek için dış kuvvetin** yaptığı iş: **W = ½kx²**
- Yay kuvvetinin yaptığı iş: W_yay = ½kxᵢ² − ½kx_s²

### Örnek

k = 200 N/m olan yayı 0,1 m germek için gereken iş: ½ · 200 · 0,01 = **1 J**. 0,1 m'den 0,2 m'ye germek için: ½ · 200 · (0,04 − 0,01) = **3 J**. {{neden: Yay iş bağıntısına k ve ilk uzama değerlerini yerleştir ¦ İki konum arası iş için uzamaların kareleri farkını al}}

> 💡 Yayı aynı miktar daha germek, uzama arttıkça daha fazla iş ister: iş uzamanın **karesiyle** artar.

## 3. Kinetik enerji

**K = ½ m v²**

- Skalerdir, her zaman **≥ 0**'dır; birimi joule.
- Hız iki katına çıkarsa kinetik enerji **dört katına** çıkar.

## 4. İş–kinetik enerji teoremi

**W_net = ΔK = ½ m v_s² − ½ m v_i²** {{neden: Net işi son ve ilk kinetik enerji farkı biçiminde yaz}}

Net kuvvetin yaptığı iş, kinetik enerjideki değişime eşittir. Bu teorem Newton'un ikinci yasasından türetilir ve **yörüngeden bağımsızdır**.

### Örnek: fren mesafesi

1000 kg'lık araç 20 m/s'den durana kadar fren yapıyor; sürtünme kuvveti 5000 N:

W_net = −5000 · d = 0 − ½ · 1000 · 400 ⇒ **d = 40 m** {{neden: İş-kinetik enerji teoreminde fren işini kinetik enerji değişimine eşitle ¦ İki tarafı fren kuvvetine bölerek d değerini yalnız bırak}}

Hız iki katına çıksaydı (40 m/s) fren mesafesi **dört katına** (160 m) çıkardı.

### Örnek: yay ile fırlatma

k = 800 N/m'lik yay 0,1 m sıkıştırılıp 0,2 kg'lık topu sürtünmesiz yüzeyde fırlatıyor:

½kx² = ½mv² ⇒ 4 J = 0,1v² ⇒ **v = √40 ≈ 6,3 m/s** {{neden: Yaydaki esneklik enerjisini cismin kazandığı kinetik enerjiye eşitle ¦ Verilen k, x ve m değerlerini eşitlikte yerine koy ¦ v kareyi yalnız bırakıp iki tarafın karekökünü al}}

> ⚠️ İş–enerji teoreminde **net** iş kullanılır. Yalnızca uygulanan kuvvetin işini alıp sürtünmenin (negatif) işini unutmak sık yapılan hatadır.

## 5. Güç

Birim zamanda yapılan iş:

- Ortalama güç: **P_ort = W / Δt**
- Anlık güç: **P = dW/dt = F · v**

Birimi **watt** (W = J/s). 1 beygirgücü (hp) ≈ 746 W. Enerji faturalarındaki **kWh** bir enerji birimidir: 1 kWh = 3,6 × 10⁶ J.

### Örnek

60 kg'lık bir kişi 4 m yüksekliğindeki merdiveni 8 s'de çıkıyor (g = 10 m/s²): W = mgh = 2400 J ⇒ P = **300 W**. {{neden: Yerçekimine karşı yapılan işi kütle, yerçekimi ivmesi ve yükseklikten yaz ¦ Yapılan işi çıkış süresine bölerek gücü elde et}}

### Örnek

Bir araç 25 m/s sabit hızla giderken 2000 N'luk toplam dirence karşı çalışıyor: P = Fv = **50 kW**.

## Sınavda nasıl çıkar?

- İş: F d cos θ; açıyı **kuvvet ile yer değiştirme** arasında ölç.
- Hangi kuvvetin iş yapmadığını sor (normal, ağırlık yatayda, merkezcil).
- Değişken kuvvet: F–x grafiğinin altındaki alan ya da ∫F dx; yay için ½kx².
- Hız ya da mesafe soruluyorsa ve kuvvetler biliniyorsa: iş–enerji teoremi (ivme bulmaya gerek yok).
- Güç: W/t ya da sabit hızda P = Fv.
