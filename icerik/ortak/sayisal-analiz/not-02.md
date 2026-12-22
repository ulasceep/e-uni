# Taylor Serisi, Kesme Hatası ve Hata Yayılımı

Sayısal yöntemlerin neredeyse tamamı aynı fikre dayanır: karmaşık bir fonksiyonu, bir noktanın yakınında **basit bir
polinomla** değiştirmek. Bu fikrin matematiksel aracı **Taylor serisi**dir. Taylor serisi bize hem yöntemi kurmayı hem de
yaptığımız **kesme hatasını** ölçmeyi sağlar. Bu hafta ayrıca girdi verilerindeki belirsizliğin sonuca nasıl taşındığını
(**hata yayılımı**) ve bir problemin ne kadar "hassas" olduğunu ölçen **koşul sayısını** inceleyeceğiz.

## 1. Taylor teoremi

f fonksiyonu xᵢ ile xᵢ₊₁ arasında yeterince türevlenebilir olsun ve **h = xᵢ₊₁ − xᵢ** adım büyüklüğü olsun. Taylor
serisi f(xᵢ₊₁) değerini xᵢ noktasındaki fonksiyon ve türev değerleriyle ifade eder:

**f(xᵢ₊₁) = f(xᵢ) + f′(xᵢ)h + f″(xᵢ)h²/2! + f‴(xᵢ)h³/3! + … + f⁽ⁿ⁾(xᵢ)hⁿ/n! + Rₙ** {{neden: Fonksiyonu xᵢ çevresinde Taylor serisine aç}}

Kalan terim (Lagrange biçimi):

**Rₙ = f⁽ⁿ⁺¹⁾(ξ) h^(n+1) / (n+1)!**, ξ, xᵢ ile xᵢ₊₁ arasında bir noktadır.

Seriyi farklı noktalarda kesmek farklı yaklaşım mertebeleri verir:

- **Sıfırıncı mertebe**: f(xᵢ₊₁) ≈ f(xᵢ). Fonksiyonun sabit olduğunu varsayar.
- **Birinci mertebe**: f(xᵢ₊₁) ≈ f(xᵢ) + f′(xᵢ)h. Teğet doğru ile tahmin.
- **İkinci mertebe**: f(xᵢ₊₁) ≈ f(xᵢ) + f′(xᵢ)h + f″(xᵢ)h²/2. Eğriliği de hesaba katar.

xᵢ = 0 alındığında elde edilen seriye **Maclaurin serisi** denir. Sık kullanılanlar:

| Fonksiyon | Maclaurin serisi | Geçerlilik |
|---|---|---|
| e^x | 1 + x + x²/2! + x³/3! + … | tüm x |
| sin x | x − x³/3! + x⁵/5! − … | tüm x |
| cos x | 1 − x²/2! + x⁴/4! − … | tüm x |
| ln(1 + x) | x − x²/2 + x³/3 − … | −1 < x ≤ 1 |
| 1/(1 − x) | 1 + x + x² + x³ + … | \|x\| < 1 |

### Polinomlarda Taylor serisi kesindir

n. dereceden bir polinomun (n+1). türevi sıfırdır; bu yüzden n. mertebe Taylor açılımı polinomu **tam** verir.

**Örnek 1.** f(x) = −0,1x⁴ − 0,15x³ − 0,5x² − 0,25x + 1,2 fonksiyonunun x = 1'deki değerini xᵢ = 0 noktasından
(h = 1) tahmin edelim. Gerçek değer f(1) = 0,2'dir. {{neden: -}}

Türevler x = 0'da: f(0) = 1,2; f′(0) = −0,25; f″(0) = −1,0; f‴(0) = −0,9; f⁽⁴⁾(0) = −2,4. {{neden: Polinomun başlangıç noktasındaki değerini al ¦ Birinci türevi alıp xᵢ noktasında değerlendir ¦ İkinci türevi alıp xᵢ noktasında değerlendir ¦ Üçüncü türevi alıp xᵢ noktasında değerlendir ¦ Dördüncü türevi alıp xᵢ noktasında değerlendir}}

| Mertebe | Tahmin | Gerçek hata Eₜ |
|---|---|---|
| 0 | 1,2 | −1,0 |
| 1 | 1,2 − 0,25 = 0,95 | −0,75 |
| 2 | 0,95 − 1,0/2 = 0,45 | −0,25 |
| 3 | 0,45 − 0,9/6 = 0,30 | −0,10 |
| 4 | 0,30 − 2,4/24 = 0,20 | 0 |

Dördüncü mertebede hata sıfırdır, çünkü f dördüncü dereceden bir polinomdur.

### Polinom olmayan fonksiyon: cos x

**Örnek 2.** cos(π/3) = 0,5 değerini xᵢ = π/4 noktasındaki Taylor serisiyle tahmin edelim; h = π/3 − π/4 = π/12 ≈ 0,261799.
Türevler sırasıyla cos, −sin, −cos, sin, cos… olup π/4'te hepsinin mutlak değeri √2/2 ≈ 0,707107'dir. {{neden:  ¦ Hedef ile başlangıç noktası farkından adım h'yi yaz}}

| Mertebe | Tahmin | \|εₜ\| (%) |
|---|---|---|
| 0 | 0,707106781 | 41,4 |
| 1 | 0,521986659 | 4,40 |
| 2 | 0,497754491 | 0,449 |
| 3 | 0,499869147 | 0,0262 |
| 4 | 0,500007551 | 0,00151 |
| 5 | 0,500000304 | 0,0000608 |
| 6 | 0,499999988 | 0,00000244 |

Her ek terim hatayı yaklaşık bir mertebe küçültür. Bunun nedeni h < 1 olması ve hⁿ/n! teriminin hızla küçülmesidir.

## 2. Kesme hatası ve O(hⁿ) gösterimi

Kalan terimdeki ξ bilinmediği için Rₙ tam olarak hesaplanamaz. Ancak bize çok önemli bir bilgi verir:

**Rₙ = O(h^(n+1))** {{neden: Kesme hatasının adım büyüklüğüne göre mertebesini göster}}

Bu "büyük O" gösterimi, kesme hatasının h^(n+1) ile **orantılı** olduğunu söyler. Pratik anlamı şudur:

- Birinci mertebe yaklaşımda hata O(h²)'dir; h yarıya inerse hata yaklaşık **dörtte birine** iner.
- Hata O(h⁴) ise h yarıya inerse hata yaklaşık **on altıda birine** iner.

Yöntemlerin "mertebesi" bu üs ile belirlenir. Örneğin ileride göreceğimiz merkezi fark türev formülü O(h²), Simpson
kuralı O(h⁴) doğrulukludur.

### Kalan terimden hata sınırı

f⁽ⁿ⁺¹⁾'in aralıktaki en büyük mutlak değeri M ise:

**|Rₙ| ≤ M·|h|^(n+1) / (n+1)!** {{neden: Lagrange kalan terimiyle kesme hatası üst sınırını yaz}}

**Örnek 3.** e^0,5'i ilk dört terimle (1 + x + x²/2 + x³/6) hesaplarsak kalan R₃ = e^ξ·x⁴/4!, 0 < ξ < 0,5'tir. e^ξ ≤ e^0,5 ≈ 1,6487
olduğundan |R₃| ≤ 1,6487·0,5⁴/24 ≈ **0,00429**. Gerçek hata 1,648721 − 1,645833 = 0,002888'dir ve sınırın altında kalır.

### Türev yaklaşımında kesme hatası

Taylor serisini birinci mertebeden sonra kesip f′(xᵢ) için çözersek:

f′(xᵢ) = [f(xᵢ₊₁) − f(xᵢ)]/h − f″(ξ)h/2 {{neden: Birinci derece Taylor açılımından f′(xᵢ) terimini çek}}

**İleri fark** yaklaşımı f′(xᵢ) ≈ [f(xᵢ₊₁) − f(xᵢ)]/h'nin kesme hatası **O(h)**'dir. f(xᵢ₊₁) ve f(xᵢ₋₁) açılımları
birbirinden çıkarılırsa çift dereceli terimler sadeleşir ve **merkezi fark** formülü elde edilir:

**f′(xᵢ) ≈ [f(xᵢ₊₁) − f(xᵢ₋₁)]/(2h)**, kesme hatası **−f‴(ξ)h²/6 = O(h²)**.

Bu türetme, 12. haftada sayısal türevde ayrıntılı olarak kullanılacaktır.

## 3. Toplam sayısal hata ve en iyi adım

Kesme hatası h küçüldükçe azalır. Ancak h çok küçüldüğünde f(xᵢ₊₁) ile f(xᵢ₋₁) birbirine çok yaklaşır ve aralarındaki fark
**yakın sayıların çıkarılması** nedeniyle büyük bağıl yuvarlama hatası taşır. Her fonksiyon değerinde yaklaşık ε
mertebesinde yuvarlama hatası varsa merkezi farkta toplam hata:

**|Toplam hata| ≤ ε/h + h²M/6**

Burada M = |f‴|'ün üst sınırıdır. İlk terim yuvarlama, ikinci terim kesme hatasıdır. Toplamı h'ye göre türetip sıfıra
eşitlersek:

**h_opt = (3ε/M)^(1/3)** {{neden: Toplam hatayı en aza indiren adım büyüklüğünü yaz}}

Çift duyarlıkta ε ≈ 2,2×10⁻¹⁶ ve M ≈ 1 için h_opt ≈ 8,7×10⁻⁶ olur. Daha küçük h kullanmak sonucu **kötüleştirir**. Bu,
sayısal analizdeki en önemli derslerden biridir: "Adımı küçültmek her zaman daha iyi sonuç vermez."

## 4. Hata yayılımı

Girdi değerleri ölçümle elde edildiğinde her biri bir belirsizlik taşır. Bu belirsizliğin bir formülün sonucuna nasıl
yansıdığını Taylor serisiyle buluruz.

### Tek değişkenli fonksiyon

x̃, x'in yaklaşık değeri ve Δx̃ = |x − x̃| tahmini hata olsun. f(x)'i x̃ etrafında birinci mertebe açarsak:

**Δf(x̃) ≈ |f′(x̃)|·Δx̃** {{neden: Birinci derece Taylor yaklaşımıyla hata yayılımını yaz}}

**Örnek 4.** Bir küpün kenarı x̃ = 2,5 ± 0,01 cm ölçülmüştür. Hacim V = x³ = 15,625 cm³. Hacimdeki belirsizlik:
ΔV ≈ 3x̃²·Δx̃ = 3·6,25·0,01 = **0,1875 cm³**. Yani V = 15,625 ± 0,188 cm³. Bağıl olarak %0,4'lük kenar hatası %1,2'lik
hacim hatasına dönüşmüştür (üs 3 kadar büyüme). {{neden:  ¦ Ölçülen kenar uzunluğunu küp hacim formülüne koy ¦ Hacmin türevini kenar belirsizliğiyle çarpıp hata yayılımını yaz ¦ Hacim değerini yuvarlanmış belirsizlik aralığıyla birlikte yaz}}

### Çok değişkenli fonksiyon

f(x₁, x₂, …, xₙ) için birinci mertebe hata yayılımı (en kötü durum tahmini):

**Δf ≈ |∂f/∂x₁|Δx₁ + |∂f/∂x₂|Δx₂ + … + |∂f/∂xₙ|Δxₙ** {{neden: Kısmi türevlerle çok değişkenli hata yayılımını yaz}}

**Örnek 5.** Bir silindirin yarıçapı r = 0,5 ± 0,005 m ve yüksekliği h = 2,0 ± 0,01 m'dir. V = πr²h = 1,5708 m³. {{neden:  ¦ Verilen r ve h ile silindir hacmini yaz}}

- ∂V/∂r = 2πrh = 6,2832; katkısı 6,2832·0,005 = 0,031416 {{neden: Hacmin yarıçapa göre kısmi türevini değerlendir ¦ Kısmi türevi yarıçap belirsizliği Δr ile çarp}}
- ∂V/∂h = πr² = 0,7854; katkısı 0,7854·0,01 = 0,007854 {{neden: Hacmin yüksekliğe göre kısmi türevini değerlendir ¦ Kısmi türevi yükseklik belirsizliği Δh ile çarp}}

ΔV ≈ 0,031416 + 0,007854 = **0,03927 m³**, bağıl hata %2,5. Yarıçaptaki hata baskındır, çünkü r karesel olarak girer.
Ölçüm iyileştirilecekse önce yarıçap ölçümü iyileştirilmelidir. {{neden: İki değişkenin hata katkılarını toplayıp bağıl hatayı yaz}}

### Temel işlemler için kurallar

Birinci mertebe analizden şu pratik kurallar çıkar (Δ mutlak, δ bağıl belirsizliği göstersin):

| İşlem | Belirsizlik |
|---|---|
| u + v veya u − v | Δu + Δv (mutlak hatalar toplanır) |
| u·v | δu + δv (bağıl hatalar toplanır) |
| u/v | δu + δv |
| uⁿ | \|n\|·δu |

Çıkarma işleminde mutlak hatalar toplanır, ama sonuç küçük olabilir. u = 1,234 ± 0,0005 ve v = 1,233 ± 0,0005 ise
u − v = 0,001 ± 0,001; bağıl hata **%100** olur. Bu, yakın sayıların çıkarılmasının neden tehlikeli olduğunu açıklar.

## 5. Koşul sayısı ve kararlılık

Bir problemin **koşulu**, girdideki küçük değişimlere karşı sonucun ne kadar hassas olduğunu ifade eder. Tek değişkenli
fonksiyon için **koşul sayısı**:

**KS = x̃·f′(x̃) / f(x̃)** {{neden: Bağıl çıktı hatasının bağıl girdi hatasına oranını tanımla}}

Bu sayı "girdideki bağıl hatanın sonuca kaç kat büyüyerek yansıdığını" gösterir:

- |KS| ≈ 1 veya daha küçük: **iyi koşullu**.
- |KS| ≫ 1: **kötü koşullu**; girdi hatası büyütülür.

**Örnekler:**

- f(x) = √x: KS = x·(1/(2√x))/√x = **1/2**. Karekök bağıl hatayı yarıya indirir, çok iyi koşulludur.
- f(x) = x³: KS = 3; bağıl hata üç katına çıkar (Örnek 4 ile uyumlu).
- f(x) = tan x, x = 1,57 (π/2'ye yakın): KS = x·(1 + tan²x)/tan x ≈ 1,57·(1 + 1255,8²)/1255,8 ≈ **1,97×10³**. x'teki {{neden: Tanjantın türevini koşul sayısı formülünde yerine koy}}
  küçük bağıl hata yaklaşık 2000 katına çıkar.
- f(x) = ln x, x = 1,01: KS = x·(1/x)/ln x = 1/ln(1,01) ≈ **100,5**. ln x, x = 1 yakınında kötü koşulludur. {{neden: Doğal logaritmanın türevini koşul sayısı formülünde sadeleştir}}

Koşul **problemin** özelliğidir; **kararlılık** ise **algoritmanın** özelliğidir. Kararlı bir algoritma iyi koşullu bir
problemde küçük hata verir. Kararsız bir algoritma, iyi koşullu bir problemde bile hataları büyütebilir. Kötü koşullu bir
problemi ise en iyi algoritma bile kurtaramaz; ancak daha yüksek duyarlık ya da problemin yeniden formüle edilmesi işe
yarar. 7. haftada lineer sistemler için matris koşul sayısını göreceğiz.

## 6. Anlamlı basamak kaybı ve yeniden formülasyon

**Yakın iki sayının çıkarılması** (subtractive cancellation), anlamlı basamakları sessizce yok eder. Çoğu zaman ifadeyi
cebirsel olarak yeniden yazarak bu sorun önlenebilir.

### Örnek: √(x + 1) − √x

x = 12 345 ve 6 anlamlı basamaklı aritmetikle:

- Doğrudan: √12 346 = 111,113; √12 345 = 111,108 ⇒ fark **0,005** (yalnızca 1 anlamlı basamak kaldı). {{neden: İlk karekökü sınırlı anlamlı basamakla değerlendir ¦ İkinci karekökü aynı basamak duyarlığıyla değerlendir ¦ Birbirine yakın iki değeri çıkarınca basamak kaybı oluşur}}
- Eşleniği ile çarparak: √(x+1) − √x = 1/(√(x+1) + √x) = 1/222,221 ⇒ **0,00450002**. {{neden: Çıkarmayı toplama dönüştürmek için ifadeyi eşleniğiyle çarp ¦ Eşlenik biçimden basamak kaybı olmadan oranı yaz}}
- Gerçek değer: 0,00450003263… Yeniden yazılmış biçim 5 basamak doğrudur.

### Örnek: ikinci derece denklem

ax² + bx + c = 0 için x = [−b ± √(b² − 4ac)]/(2a) formülü, b² ≫ 4ac olduğunda kökün birinde felakete yol açar.
x² + 400x + 1 = 0 denklemini **4 anlamlı basamaklı** aritmetikle çözelim:

- b² − 4ac = 160 000 − 4 = 159 996 → 4 basamağa yuvarlanınca 1,600×10⁵; karekökü 400,0. {{neden: Diskriminantı sınırlı basamağa yuvarlayıp karekökünü al}}
- Standart formül: x₁ = (−400 + 400,0)/2 = **0** (tamamen yanlış).
- Alternatif formül x₁ = −2c / (b + √(b² − 4ac)) = −2/800,0 = **−0,0025**. {{neden: Basamak kaybını önlemek için payı eşleniğiyle düzenle}}
- Gerçek kök: −0,0025000156… Alternatif formül 4 basamakta doğrudur.

Genel kural: b > 0 ise küçük kökü **x = −2c/(b + √(b² − 4ac))**, büyük kökü **x = (−b − √(b² − 4ac))/(2a)** ile hesaplamak
çıkarma işleminden kaçınır.

### Örnek: 1 − cos x, x küçük

x = 10⁻⁴ için 1 − cos x doğrudan hesaplandığında çift duyarlıkta yaklaşık 4,99999997×10⁻⁹ bulunur; gerçek değer
4,999999996×10⁻⁹'dur. Yalnızca birkaç basamak doğrudur. Trigonometrik özdeşlik **1 − cos x = 2sin²(x/2)** kullanılırsa
çıkarma ortadan kalkar ve tam duyarlık korunur.

## 7. Ek çözümlü örnek: √4,1 hesabı ve hata sınırı

f(x) = √x fonksiyonunu xᵢ = 4 etrafında açarak √4,1 değerini hesaplayalım (h = 0,1).

Türevler: f(4) = 2; f′(x) = 1/(2√x) ⇒ f′(4) = 0,25; f″(x) = −1/(4x^(3/2)) ⇒ f″(4) = −1/32 = −0,03125;
f‴(x) = 3/(8x^(5/2)) ⇒ f‴(4) = 3/256 ≈ 0,011719. {{neden: Karekök fonksiyonunu başlangıç noktasında değerlendir ¦ Kuvvet kuralıyla birinci türevi al ¦ Birinci türevi başlangıç noktasında değerlendir ¦ Kuvvet kuralıyla ikinci türevi al ¦ İkinci türevi başlangıç noktasında değerlendir ¦ Kuvvet kuralıyla üçüncü türevi al ¦ Üçüncü türevi başlangıç noktasında değerlendir}}

| Mertebe | Hesap | Tahmin |
|---|---|---|
| 0 | 2 | 2 |
| 1 | 2 + 0,25·0,1 | 2,025 |
| 2 | 2,025 − 0,03125·0,01/2 | 2,0248438 |
| 3 | 2,0248438 + 0,011719·0,001/6 | 2,0248457 |

Gerçek değer √4,1 = 2,0248457…'dir. İkinci mertebe tahminin hata sınırı R₂ = f‴(ξ)h³/6 ile verilir. f‴ azalan
olduğundan aralıktaki en büyük değeri x = 4'tedir: |R₂| ≤ 0,011719·0,001/6 ≈ **1,95×10⁻⁶**. Gerçek hata
2,0248457 − 2,0248438 ≈ 1,9×10⁻⁶ olup sınıra çok yakındır. Bu örnek iki şeyi gösterir: (1) h küçük olduğunda birkaç
terim bile çok yüksek doğruluk sağlar; (2) kalan terim formülü, hesap yapılmadan önce kaç terim gerektiğine karar vermek
için kullanılabilir.

### Taylor serisinin sonraki haftalardaki rolü

Bu haftanın aracı dersin geri kalanında sürekli karşımıza çıkacaktır:

- **Newton-Raphson** yöntemi (4. hafta), f(x) = 0 denkleminde f'nin birinci mertebe Taylor açılımını sıfıra eşitler.
- **Sonlu fark türevleri** (12. hafta) Taylor açılımlarının birleştirilmesiyle türetilir; hata mertebeleri kalan
  terimden okunur.
- **Sayısal integral** formüllerinin (13. hafta) hata terimleri, integrali alınan fonksiyonun Taylor açılımından gelir.
- **Euler ve Runge-Kutta** yöntemleri (14. hafta), çözüm eğrisinin Taylor açılımını belirli bir mertebeye kadar taklit eder.

Bu nedenle bir yöntemin "mertebesini" sorduğumuzda aslında "Taylor açılımının kaçıncı terimine kadar doğru olduğunu"
sorarız.

## 8. Yuvarlama hatasını azaltmak için pratik kurallar

1. Mümkünse **çift duyarlık** kullanın.
2. Büyük ve küçük sayılar toplanacaksa **küçükleri önce** toplayın.
3. **Yakın sayıların çıkarılmasından** kaçının; eşlenik, özdeşlik ya da seri açılımı ile ifadeyi yeniden yazın.
4. İşlem sayısını azaltın: polinomları Horner yöntemiyle (5. hafta) hesaplayın.
5. Kayan noktalı sayıları **eşitlikle karşılaştırmayın**.
6. Adım büyüklüğünü gereğinden fazla küçültmeyin; kesme ve yuvarlama hatası arasında denge vardır.

## Özet

- Taylor serisi: f(xᵢ₊₁) = Σ f⁽ᵏ⁾(xᵢ)hᵏ/k! + Rₙ; kalan **Rₙ = f⁽ⁿ⁺¹⁾(ξ)h^(n+1)/(n+1)! = O(h^(n+1))**. {{neden: -}}
- n. dereceden polinomun n. mertebe Taylor açılımı kesindir.
- Kesme hatası O(hᵖ) ise h yarıya indiğinde hata yaklaşık 2ᵖ kat azalır.
- İleri fark türevi O(h), merkezi fark türevi O(h²) doğrulukludur.
- Toplam hata = kesme + yuvarlama; adım çok küçültülürse yuvarlama baskın olur, bir **en iyi adım** vardır.
- Hata yayılımı: Δf ≈ Σ|∂f/∂xᵢ|Δxᵢ; çarpım ve bölmede bağıl hatalar, toplama ve çıkarmada mutlak hatalar toplanır.
- Koşul sayısı KS = x f′(x)/f(x); |KS| ≫ 1 kötü koşullu problem demektir. Koşul problemin, kararlılık algoritmanın özelliğidir. {{neden: -}}
- Yakın sayıların çıkarılmasını eşlenik, özdeşlik ya da alternatif formüllerle önleyin.

## Sınavda nasıl çıkar?

- Bir fonksiyonun belirli bir noktadan Taylor açılımı ile sıfırıncı-n. mertebe tahminleri ve hata tablosu.
- Kalan terimle hata üst sınırı bulma; h yarıya inince hatanın ne kadar azalacağı.
- Tek ve çok değişkenli hata yayılımı (hacim, alan, güç formülleri).
- Koşul sayısı hesabı ve yorumu.
- İkinci derece denklem ya da √(x+1) − √x gibi ifadelerde anlamlı basamak kaybını gösterip düzeltme.
