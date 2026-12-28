# Potansiyel Enerji ve Enerjinin Korunumu

Geçen hafta iş–kinetik enerji teoremini öğrendik. Bu hafta enerjinin ikinci yüzünü, **konuma bağlı olarak depolanan** potansiyel enerjiyi
tanıyacak ve fiziğin en güçlü ilkelerinden birini, **enerjinin korunumunu** kullanacağız. Bu ilkeyle, kuvvetleri ve ivmeleri adım adım
izlemeden yalnızca başlangıç ve son durumlara bakarak hız ve yükseklik bulabiliriz. Notun sonunda vize öncesi kısa bir özet de var.

## 1. Korunumlu ve korunumsuz kuvvetler

**Korunumlu kuvvet:** Yaptığı iş yalnızca başlangıç ve bitiş noktalarına bağlıdır, **izlenen yoldan bağımsızdır**. Kapalı bir yolda yaptığı iş **sıfırdır**.

- Örnekler: yer çekimi, yay kuvveti, kütle çekimi, elektrostatik kuvvet.

**Korunumsuz kuvvet:** Yaptığı iş yola bağlıdır; enerjiyi genellikle ısı ve ses olarak dağıtır.

- Örnekler: sürtünme, hava direnci, kas kuvveti.

> 💡 Bir kutuyu A'dan B'ye düz ya da dolambaçlı yoldan taşısan da yer çekiminin yaptığı iş aynıdır (yalnızca yükseklik farkına bağlı); sürtünmenin işi ise uzun yolda daha büyüktür.

## 2. Potansiyel enerji

Korunumlu kuvvetle ilişkili, konuma bağlı enerjidir: **W_korunumlu = −ΔU**

### Yer çekimi potansiyel enerjisi

**U = m g h** (h: seçilen referans seviyesine göre yükseklik)

- Referans seviyesi (h = 0) **keyfi** seçilebilir; fizikte önemli olan **ΔU**'dur.
- Cisim yükselirse U artar, alçalırsa azalır.

### Esneklik (yay) potansiyel enerjisi

**U = ½ k x²** (x: denge konumundan uzama ya da sıkışma)

- Hem germe hem sıkıştırma pozitif enerji depolar.

## 3. Mekanik enerjinin korunumu

Mekanik enerji: **E = K + U**

Yalnızca korunumlu kuvvetler iş yapıyorsa:

**K₁ + U₁ = K₂ + U₂** ⇒ **½mv₁² + mgh₁ = ½mv₂² + mgh₂** {{neden: Mekanik enerjinin korunumu yasasını uygula ¦ Kinetik ve yerçekimi potansiyel enerji ifadelerini yerine yaz}}

### Örnek: serbest düşme

20 m yükseklikten bırakılan cismin yere çarpma hızı (g = 10 m/s²): mgh = ½mv² ⇒ v = √(2gh) = **20 m/s** (kütleden bağımsız). {{neden: Başlangıçtaki potansiyel enerjiyi yerdeki kinetik enerjiye eşitle ¦ İki taraftan kütleyi sadeleştirip hızı yalnız bırak}}

### Örnek: sürtünmesiz rampa

Cisim 5 m yüksekliğindeki sürtünmesiz rampanın tepesinden durgun bırakılıyor: tabanda v = √(2 · 10 · 5) = **10 m/s**. Rampanın şekli sonucu **değiştirmez**.

### Örnek: yay ile fırlatma

k = 800 N/m'lik yay 0,1 m sıkıştırılıp 0,5 kg'lık cismi düşey yukarı fırlatıyor (g = 10 m/s²):

½kx² = mgh ⇒ 4 = 5h ⇒ **h = 0,8 m** (yay serbest kaldığı noktaya göre, sıkışma payı ihmal edilirse) {{neden: Yaydaki esneklik potansiyel enerjisini yerçekimi potansiyel enerjisine eşitle ¦ Verilen kütle, yay sabiti ve sıkışma değerlerini yerine yaz}}

### Örnek: sarkaç

L = 2 m'lik sarkaç, ip yatay konumdan bırakılıyor: en alt noktada h = L ⇒ v = √(2gL) = **√40 ≈ 6,3 m/s**.

> ⚠️ Enerji korunumu **skaler** bir denklemdir; hızın **yönünü** vermez, yalnızca büyüklüğünü verir.

## 4. Sürtünmeli sistemlerde enerji

Korunumsuz kuvvetler varsa mekanik enerji korunmaz; kayıp, korunumsuz kuvvetlerin işine eşittir:

**E₂ = E₁ + W_korunumsuz** ⇒ sürtünmede **E₂ = E₁ − f · d** {{neden: Korunumsuz kuvvetlerin işini ilk mekanik enerjiye ekle ¦ Sürtünme kuvvetinin yaptığı negatif işi yerine yaz}}

Kaybolan mekanik enerji yok olmaz: **iç enerjiye (ısı)** dönüşür. Toplam enerji her zaman korunur.

### Örnek

2 kg'lık blok 8 m/s ile kaymaya başlıyor; fₖ = 4 N. Durana kadar yol: ½ · 2 · 64 = 4 · d ⇒ **d = 16 m**. {{neden: Başlangıç kinetik enerjisini sürtünmenin yaptığı işe eşitle ¦ İki tarafı sürtünme kuvvetine bölerek yolu yalnız bırak}}

### Örnek: sürtünmeli rampa

3 m yüksekliğindeki rampadan bırakılan 1 kg'lık cisim tabana 6 m/s ile varıyor (g = 10): kayıp = mgh − ½mv² = 30 − 18 = **12 J** (ısıya dönüştü).

## 5. Kuvvet ile potansiyel enerji ilişkisi

Tek boyutta: **F(x) = −dU/dx**

- Kuvvet, potansiyel enerjinin **azaldığı yöne** doğrudur.
- **dU/dx = 0** olan noktalar **denge noktalarıdır**:
  - U'nun **minimumu** ⇒ **kararlı denge** (cisim geri döner)
  - U'nun **maksimumu** ⇒ **kararsız denge** (cisim uzaklaşır)

### Örnek

U(x) = ½kx² ⇒ F = −kx (Hooke yasası). x = 0 minimum ⇒ kararlı denge. {{neden:  ¦ Potansiyel enerjinin konuma göre türevinin eksilisini al ¦ Potansiyel enerjinin en küçük değerini aldığı noktayı belirle ¦ Minimum potansiyel enerji noktası kararlı dengeyi gösterir}}

## Vize öncesi özet (1–7. haftalar)

| Konu | Mutlaka bil |
|---|---|
| Vektörler | Bileşenler A cos θ, A sin θ; nokta çarpım AB cos θ; çapraz çarpım AB sin θ |
| Sabit ivmeli hareket | v = v₀ + at, x = v₀t + ½at², v² = v₀² + 2aΔx |
| Eğik atış | x'te sabit hız, y'de serbest düşme; R = v₀² sin 2θ/g |
| Dairesel hareket | a = v²/r merkeze doğru |
| Newton yasaları | ΣF = ma; SCD; etki–tepki farklı cisimlerde |
| Sürtünme | fₛ ≤ μₛN, fₖ = μₖN; eğimde N = mg cos θ |
| İş–enerji | W = Fd cos θ, W_net = ΔK, P = Fv |
| Enerji korunumu | K₁ + U₁ + W_sürtünme = K₂ + U₂ (W_sürtünme = −f·d) |

## Sınavda nasıl çıkar?

- Hız ya da yükseklik soruluyorsa ve zaman sorulmuyorsa: **enerji korunumu** genellikle en kısa yoldur.
- Referans seviyesini açıkça seç ve iki durumun enerjilerini yaz.
- Sürtünme varsa enerji kaybını (f · d) denkleme ekle.
- Yay varsa ½kx² terimini unutma.
- U(x) grafiği sorusunda: eğimin negatifi kuvvet; minimum kararlı, maksimum kararsız denge.
