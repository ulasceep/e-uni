# 9. Hafta: Türev Uygulamaları II

## kolay

? coktan
f(x) = x³ fonksiyonunun büküm noktası nedir?
- (1, 1)
- (−1, −1)
- Büküm noktası yoktur
- (0, 1)
* (0, 0)
> f″(x) = 6x; x = 0'da işaret − → + değişir. Büküm noktası (0, 0). {{neden: Büküm noktası için ikinci türevi al ¦ İkinci türev işaret değiştirdiği için büküm noktasıdır}}

? coktan
f″(x) > 0 olan bir aralıkta grafik için ne söylenebilir?
* Yukarı bükük (∪)
- Aşağı bükük (∩)
- Artandır
- Azalandır
- Doğrusaldır
> İkinci türevin pozitif olması grafiğin yukarı bükük (konveks) olduğunu gösterir.

? coktan
lim (x → 0) (eˣ − 1)/x kaçtır?
- 0
* 1
- e
- ∞
- −1
> 0/0 belirsizliği. L'Hospital: eˣ/1 → 1.

? coktan
f(x) = x² − 4x + 7 fonksiyonu için x = 2 noktasında ne vardır?
- Yerel maksimum
- Büküm noktası
* Yerel minimum
- Ekstremum yok
- Süreksizlik
> f′(2) = 0 ve f″(x) = 2 > 0 ⇒ ikinci türev testine göre yerel minimum. {{neden: Kritik noktayı ve ikinci türevin işaretini belirle ¦ }}

? coktan
lim (x → ∞) ln x / x kaçtır?
- 1
- ∞
- e
* 0
- Limit yoktur
> ∞/∞. L'Hospital: (1/x)/1 → 0.

? coktan
Çevresi 20 cm olan dikdörtgenlerden alanı en büyük olanın alanı kaç cm²'dir?
- 20
- 24
- 50
- 100
* 25
> 2x + 2y = 20 ⇒ y = 10 − x. A = x(10 − x), A′ = 10 − 2x = 0 ⇒ x = 5 ⇒ kare, alan 25. {{neden: Dikdörtgenin çevre koşulunu denklem olarak yaz ¦ Alanı tek değişkene indirge ve türevi sıfıra eşitle ¦ Kritik noktayı bulmak için denklemi çöz ¦ Kenarları yerine koyarak en büyük alanı belirle}}

? coktan
f(x) = x³ − 3x fonksiyonunun x = −1'deki yerel ekstremumu nedir?
* Yerel maksimum 2
- Yerel minimum −2
- Yerel minimum 2
- Yerel maksimum −2
- Ekstremum yok
> f′(−1) = 0, f″(x) = 6x ⇒ f″(−1) = −6 < 0 ⇒ yerel maksimum, f(−1) = −1 + 3 = 2. {{neden: Kritik noktayı doğrula ve ikinci türevi al ¦ Kritik noktada ikinci türevin işaretini kontrol et ¦ İkinci türev negatif olduğundan x değerini yerine koyup yerel maksimumu belirle}}

? dy
f″(c) = 0 ise x = c mutlaka bir büküm noktasıdır.
= yanlış
> f(x) = x⁴ için f″(0) = 0 ama f″ işaret değiştirmez (hep ≥ 0); büküm noktası yoktur.

? dy
L'Hospital kuralında pay ve paydanın türevleri ayrı ayrı alınır.
= doğru
> Kural lim f/g = lim f′/g′ şeklindedir; bölüm kuralıyla (f/g)′ alınmaz.

? dy
lim (x → 0) (x + 1)/(x + 2) limitine L'Hospital kuralı uygulanabilir.
= yanlış
> Yerine koyunca 1/2 bulunur; belirsizlik yoktur. Kural yalnızca 0/0 veya ∞/∞ için geçerlidir (uygulanırsa yanlış sonuç 1 çıkar).

## orta

? coktan
f(x) = x³ − 3x² + 2 fonksiyonunun aşağı bükük (∩) olduğu en geniş aralık hangisidir?
- (1, ∞)
* (−∞, 1)
- (0, 2)
- (−∞, 0)
- (2, ∞)
> f″ = 6x − 6 < 0 ⇔ x < 1. {{neden: Aşağı büküklük için ikinci türevin negatif olduğu aralığı belirle}}

? coktan
lim (x → 0) (x − sin x)/x³ kaçtır?
- 0
- 1
* 1/6
- 1/3
- 1/2
> Üç kez L'Hospital: (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → 1/6.

? coktan
lim (x → 0⁺) x ln x kaçtır?
- −∞
- 1
- −1
* 0
- ∞
> 0 · (−∞). ln x/(1/x) → L'Hospital: (1/x)/(−1/x²) = −x → 0.

? coktan
lim (x → ∞) x²/eˣ kaçtır?
- 1
- ∞
- 2
- e
* 0
> İki kez L'Hospital: 2x/eˣ → 2/eˣ → 0. Üstel fonksiyon her polinomdan hızlı büyür.

? coktan
f(x) = x⁴ − 4x³ fonksiyonunun büküm noktalarının x değerleri hangileridir?
* x = 0 ve x = 2
- Yalnızca x = 0
- Yalnızca x = 2
- x = 0 ve x = 3
- Büküm noktası yoktur
> f″ = 12x² − 24x = 12x(x − 2). İşaret: (−∞,0) +, (0,2) −, (2,∞) +. İki noktada da işaret değişiyor. {{neden: Büküm adayları için ikinci türevi alıp çarpanlara ayır}}

? coktan
Kenarı 12 cm olan kare kartonun köşelerinden x cm'lik kareler kesilip üstü açık kutu yapılıyor. Hacmin en büyük olması için x kaç olmalıdır?
- 1
* 2
- 3
- 4
- 6
> V = x(12 − 2x)², V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 (x = 6 kutu oluşturmaz). V(2) = 128. {{neden: Kutu hacmini yazıp türevini sıfıra eşitle ¦ Fiziksel olarak geçerli kritik noktayı seç ¦ Seçilen x değerini hacim ifadesinde yerine koy}}

? coktan
Çarpımları 16 olan iki pozitif sayının toplamı en az kaçtır?
- 16
- 10
* 8
- 17
- 4
> y = 16/x, S = x + 16/x. S′ = 1 − 16/x² = 0 ⇒ x = 4 ⇒ S = 8 (S″ > 0, minimum). {{neden: Çarpım kısıtıyla toplamı tek değişkene indirge ¦ En küçük toplam için türevi sıfıra eşitle ¦ Pozitif kritik noktayı denklemden çek ¦ Kritik noktayı yerine koy ve ikinci türevle doğrula}}

? coktan
lim (x → ∞) (1 + 2/x)ˣ kaçtır?
- 1
- e
- 2
* e²
- ∞
> 1^∞ belirsizliği. ln y = x ln(1 + 2/x) → L'Hospital ile 2 ⇒ y → e². {{neden: Üssü indirmek için doğal logaritma alıp L'Hospital kuralını uygula ¦ Logaritmadan geri dönmek için üstel fonksiyonu uygula}}

? dy
f(x) = x/(x² + 1) fonksiyonunun yatay asimptotu y = 0'dır ve fonksiyon tektir.
= doğru
> x → ±∞ iken payın derecesi küçük olduğundan f → 0. f(−x) = −x/(x² + 1) = −f(x) ⇒ tek. {{neden: Yatay asimptot için sonsuzdaki limiti ve tekliği kontrol et ¦ }}

? klasik
f(x) = x³ − 6x² + 9x fonksiyonu için: kritik noktaları, artan/azalan aralıklarını, yerel ekstremumları, konkavlık aralıklarını ve büküm noktasını bulunuz.
= f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3) ⇒ kritik x = 1, x = 3. Artan (−∞, 1) ∪ (3, ∞), azalan (1, 3). f″ = 6x − 12. f″(1) = −6 < 0 ⇒ yerel maks f(1) = 4; f″(3) = 6 > 0 ⇒ yerel min f(3) = 0. f″ < 0 ⇔ x < 2 (aşağı bükük), f″ > 0 ⇔ x > 2 (yukarı bükük). Büküm noktası (2, f(2)) = (2, 2). Puanlama: kritik noktalar 2, artan/azalan 2, ekstremumlar 2, konkavlık 2, büküm noktası 2. {{neden: Türevi al ve kökler için çarpanlara ayır ¦ Türevi sıfır yapan kritik noktaları belirle ¦ İkinci türev testi ve konkavlık için tekrar türev al ¦ İlk kritik noktada ikinci türev işaretine bak ¦ İkinci türev negatif olduğundan yerel maksimum değerini yaz ¦ Diğer kritik noktada ikinci türev işaretine bak ¦ İkinci türev pozitif olduğundan yerel minimum değerini yaz ¦ İkinci türevin işaretine göre konkavlık aralıklarını ayır ¦ İşaretin değiştiği noktayı fonksiyonda yerine koy}}
> Eğri çizimi sorularında her adım ayrı puanlanır; tabloyu düzenli kurmak hem hata riskini azaltır hem puanı korur.

## zor

? coktan
lim (x → 0) (1/x − 1/sin x) kaçtır?
- 1
- −1
- 1/2
- ∞
* 0
> ∞ − ∞. Payda eşitle: (sin x − x)/(x sin x) → 0/0. L'Hospital: (cos x − 1)/(sin x + x cos x) → 0/0 → (−sin x)/(2 cos x − x sin x) → 0/2 = 0. {{neden: Belirsizliği kesre çevirip L'Hospital kuralını iki kez uygula}}

? coktan
lim (x → 0⁺) xˣ kaçtır?
* 1
- 0
- e
- ∞
- Limit yoktur
> 0⁰ belirsizliği. ln y = x ln x → 0 (önceki sonuç) ⇒ y → e⁰ = 1. {{neden: Üssü indirmek için iki tarafın logaritmasını al ¦ Logaritmadan geri dönmek için üstel al}}

? coktan
y = x² parabolü üzerinde (3, 0) noktasına en yakın noktanın x koordinatı nedir?
- 0
* 1
- √3
- 3/2
- 2
> Uzaklığın karesi D = (x − 3)² + x⁴. D′ = 2(x − 3) + 4x³ = 0 ⇒ 2x³ + x − 3 = 0 ⇒ x = 1 (tek reel kök). En yakın nokta (1, 1). {{neden: Kökten kurtulmak için uzaklığın karesini yaz ¦ En kısa uzaklık için türevi sıfıra eşitle ¦ Türev denklemini sadeleştir ¦ Denklemin tek reel kökünü belirle}}

? coktan
Yarıçapı r olan bir küreye içten çizilen en büyük hacimli silindirin yüksekliği nedir?
- r
- r√2
* 2r/√3
- 2r
- r/√3
> Silindirin yarıçapı a, yüksekliği h ⇒ a² + (h/2)² = r². V = π(r² − h²/4)h. V′ = π(r² − 3h²/4) = 0 ⇒ h = 2r/√3. {{neden:  ¦ Küre merkezinden Pisagor bağıntısını kur ¦ Silindir hacmini yalnızca h cinsinden yaz ¦ En büyük hacim için h'ye göre türevi sıfıra eşitle ¦ Pozitif yüksekliği denklemden çek}}

? coktan
f(x) = x e^(−x²) fonksiyonunun mutlak maksimum değeri nedir?
- 1
- 1/e
- √2
* 1/√(2e)
- 1/2
> f′ = e^(−x²)(1 − 2x²) = 0 ⇒ x = ±1/√2. f(1/√2) = (1/√2)e^(−1/2) = 1/√(2e). x → ±∞ iken f → 0 olduğundan mutlak maksimumdur. {{neden: Çarpım ve zincir kuralıyla türevi sıfıra eşitle ¦ Üstel çarpan sıfır olamayacağından parantezi sıfıra eşitle ¦ Pozitif kritik noktayı yerine koy ve uç davranışla doğrula}}

? coktan
lim (x → 0) (eˣ − 1 − x)/x² kaçtır?
- 0
- 1
- 2
- ∞
* 1/2
> İki kez L'Hospital: (eˣ − 1)/(2x) → eˣ/2 → 1/2.

? coktan
f(x) = ax³ + bx² fonksiyonunun (1, 2) noktasında büküm noktası varsa a + b kaçtır?
* 2
- 4
- 6
- −2
- 0
> Nokta eğride: a + b = 2. (Kontrol: f″ = 6ax + 2b, f″(1) = 0 ⇒ 6a + 2b = 0 ⇒ b = −3a ⇒ a − 3a = 2 ⇒ a = −1, b = 3; a + b = 2.) {{neden: Verilen nokta grafiği sağladığından koordinatları yerine koy ¦ İkinci türev sıfır koşuluyla katsayıları ayrıca doğrula}}

? dy
Bir fonksiyonun kritik noktasında f″(c) = 0 ise ikinci türev testi sonuç vermez; birinci türev testine bakılmalıdır.
= doğru
> f″(c) = 0 olduğunda c'de maksimum, minimum ya da ikisi de olmayabilir (x⁴, −x⁴, x³ örnekleri).

? klasik
Bir çiftçi nehir kenarında dikdörtgen bir alanı 600 m'lik telle çevirecektir; nehir tarafına tel çekilmeyecektir. Alanın en büyük olması için boyutlar ne olmalıdır ve en büyük alan nedir?
= Nehre dik kenarlar x, nehre paralel kenar y olsun. Kısıt: 2x + y = 600 ⇒ y = 600 − 2x. Alan A(x) = x(600 − 2x) = 600x − 2x², 0 < x < 300. A′(x) = 600 − 4x = 0 ⇒ x = 150. A″ = −4 < 0 ⇒ maksimum. y = 300. Boyutlar 150 m × 300 m, en büyük alan 45 000 m². Puanlama: değişken ve kısıt 3, alan fonksiyonu 2, türev ve kritik nokta 2, maksimum doğrulaması 1, sonuç 2. {{neden: Üç kenarın toplam tel uzunluğuna eşitliğini yaz ¦ Kısıt denkleminden y'yi x cinsinden çek ¦ Dikdörtgen alanını tek değişkene indirge ¦ En büyük alan için türevi sıfıra eşitle ¦ Kritik noktayı denklemden çöz ¦ İkinci türevin işaretini kontrol et ¦ İkinci türev negatif olduğundan maksimum olduğunu doğrula ¦ Kısıt denkleminde x yerine koyarak y'yi belirle}}
> Nehir tarafına tel çekilmediği için kısıtta yalnızca üç kenar vardır; bu ayrıntıyı kaçırmak cevabı değiştirir.

? klasik
lim (x → 0) (cos x)^(1/x²) limitini hesaplayınız.
= 1^∞ belirsizliği. y = (cos x)^(1/x²) ⇒ ln y = ln(cos x)/x². x → 0 iken 0/0 ⇒ L'Hospital: (−sin x/cos x)/(2x) = −tan x/(2x) → −1/2. Dolayısıyla ln y → −1/2 ve y → e^(−1/2) = 1/√e. Puanlama: belirsizliğin tespiti 2, ln alma 2, L'Hospital uygulaması 4, sonuç 2. {{neden: Limit ifadesine yardımcı isim ver ¦ Üssü indirmek için logaritma alıp belirsizlik türünü belirle ¦ Pay ve paydanın türevini alıp temel trigonometrik limiti kullan ¦ Logaritmadan geri dönerek y limitine geç}}
> Üslü belirsizliklerde önce logaritmanın limiti bulunur, en sonda e üssüne geri dönülür; bu son adım sık unutulur.

## kolay

? klasik
f(x) = x³ − 6x² + 5 fonksiyonunun konkavlık aralıklarını ve büküm noktasını bulunuz.
= f″ = 6x − 12. x < 2: f″ < 0 (aşağı bükük); x > 2: f″ > 0 (yukarı bükük). Büküm noktası (2, f(2)) = (2, 8 − 24 + 5) = (2, −11). Puanlama: f″ 3, aralıklar 4, büküm noktası 3. {{neden: Konkavlık analizi için ikinci türevi al ¦  ¦  ¦ İşaretin değiştiği x değerini fonksiyonda yerine koy}}
> Büküm noktasında f″ işaret değiştirir.

? klasik
lim (x → 0) (e^(2x) − 1)/x limitini L'Hospital kuralıyla hesaplayınız.
= 0/0 ⇒ L'Hospital: 2e^(2x)/1 → 2. Puanlama: belirsizlik 3, türevler 4, sonuç 3.
> L'Hospital'da pay ve payda ayrı ayrı türetilir.

? klasik
f(x) = x³ − 3x² fonksiyonunun kritik noktalarını ikinci türev testiyle sınıflandırınız.
= f′ = 3x² − 6x = 3x(x − 2) ⇒ x = 0, 2. f″ = 6x − 6: f″(0) = −6 < 0 ⇒ yerel maks f(0) = 0; f″(2) = 6 > 0 ⇒ yerel min f(2) = −4. Puanlama: kritik noktalar 3, f″ 2, sınıflandırma 3, değerler 2. {{neden: Kritik noktalar için türevi alıp çarpanlara ayır ¦ Türevi sıfır yapan kökleri belirle ¦ İkinci türevi al ve ilk kritik noktada değerlendir ¦ İkinci türev negatif olduğundan yerel maksimum değerini yaz ¦ Diğer kritik noktada ikinci türev işaretine bak ¦ İkinci türev pozitif olduğundan yerel minimum değerini yaz}}
> f″ > 0 minimum, f″ < 0 maksimum.

? klasik
lim (x → ∞) x/eˣ limitini hesaplayınız.
= ∞/∞ ⇒ L'Hospital: 1/eˣ → 0. Puanlama: belirsizlik 3, türev 4, sonuç 3.
> Üstel fonksiyon her polinomdan hızlı büyür.

? klasik
Toplamı 20 olan iki pozitif sayının çarpımının en büyük değerini bulunuz.
= y = 20 − x, P = x(20 − x), P′ = 20 − 2x = 0 ⇒ x = 10, P″ = −2 < 0 ⇒ maksimum P = 100. Puanlama: fonksiyon 3, türev 3, doğrulama 2, sonuç 2. {{neden: Çarpımı tek değişkene indirge ve türevi sıfıra eşitle ¦ Kritik noktayı belirle ve ikinci türevle kontrol et ¦ Kritik noktayı çarpım ifadesinde yerine koy}}
> Toplamı sabit iki sayının çarpımı, sayılar eşitken en büyüktür.

? klasik
lim (x → 0⁺) x² ln x limitini hesaplayınız.
= 0 · (−∞) ⇒ ln x/(1/x²) → (−∞)/∞. L'Hospital: (1/x)/(−2/x³) = −x²/2 → 0. Puanlama: dönüşüm 4, L'Hospital 4, sonuç 2. {{neden: Belirsizlik türünü belirle ¦ L'Hospital uygulamak için çarpımı kesir biçimine çevir ¦ Pay ve paydanın türevini alıp sadeleştir}}
> 0 · ∞ belirsizliği bölüme çevrilerek L'Hospital uygulanır.

## orta

? klasik
f(x) = x⁴ − 4x³ fonksiyonunun artan/azalan aralıklarını, yerel ekstremumlarını, konkavlık aralıklarını ve büküm noktalarını bulunuz.
= f′ = 4x³ − 12x² = 4x²(x − 3): x < 3 (x ≠ 0) azalan, x > 3 artan; x = 0'da işaret değişmez (ekstremum yok), x = 3'te yerel min f(3) = −27. f″ = 12x² − 24x = 12x(x − 2): (−∞, 0) ∪ (2, ∞) yukarı bükük, (0, 2) aşağı bükük; büküm noktaları (0, 0) ve (2, −16). Puanlama: f′ analizi 4, ekstremum 2, f″ analizi 2, büküm noktaları 2. {{neden: Türevi çarpanlara ayırıp işaretine göre artanlık aralıklarını belirle}}
> f′'nin çift katlı kökünde işaret değişmez, ekstremum olmaz.

? klasik
lim (x → 0) (1 − cos 2x)/(x sin x) limitini L'Hospital kuralıyla hesaplayınız.
= 0/0 ⇒ (2 sin 2x)/(sin x + x cos x) → 0/0 ⇒ (4 cos 2x)/(2 cos x − x sin x) → 4/2 = 2. Puanlama: ilk adım 4, ikinci adım 4, sonuç 2. {{neden: Doğrudan yerine koyarak belirsizlik türünü belirle ¦ Pay ve paydanın türevini alıp belirsizliği tekrar kontrol et ¦ L'Hospital kuralını bir kez daha uygula}}
> Belirsizlik devam ederse L'Hospital tekrar uygulanır.

? klasik
Hacmi 32 m³ olan, tabanı kare ve üstü açık bir kutunun yüzey alanının en küçük olması için boyutları ne olmalıdır?
= Taban kenarı x, yükseklik h: x²h = 32 ⇒ h = 32/x². Alan A = x² + 4xh = x² + 128/x. A′ = 2x − 128/x² = 0 ⇒ x³ = 64 ⇒ x = 4, h = 2. A″ = 2 + 256/x³ > 0 ⇒ minimum; A = 16 + 32 = 48 m². Puanlama: kısıt 2, alan fonksiyonu 3, türev 2, doğrulama 1, sonuç 2. {{neden: Verilen hacim koşulunu denklem olarak yaz ¦ Yüksekliği taban kenarı cinsinden çek ¦ Taban ve dört yan yüzün alanını tek değişkene indirge ¦ En küçük alan için türevi sıfıra eşitle ¦ Paydadan kurtulup x terimini yalnız bırak ¦ Küp kökü al ve kısıttan yüksekliği belirle ¦ İkinci türevle minimum olduğunu doğrula ¦ Boyutları alan ifadesinde yerine koy}}
> Üstü açık kutuda yalnızca bir taban ve dört yan yüz vardır.

? klasik
lim (x → ∞) (1 + 3/x)^(2x) limitini hesaplayınız.
= 1^∞. ln y = 2x ln(1 + 3/x) = 2 ln(1 + 3/x)/(1/x) → 0/0. L'Hospital: 2 · [(−3/x²)/(1 + 3/x)]/(−1/x²) = 6/(1 + 3/x) → 6 ⇒ y → e⁶. Puanlama: ln alma 3, L'Hospital 4, sonuç 3. {{neden: Logaritma alıp ifadeyi kesir biçimine getir ¦ Pay ve paydanın türevini alıp ortak çarpanları sadeleştir ¦ Logaritmadan geri dönmek için üstel al}}
> (1 + a/x)^(bx) → e^(ab) genel kalıbıdır.

? klasik
y = x² eğrisi üzerinde (0, 2) noktasına en yakın noktaları bulunuz.
= Uzaklığın karesi D = x² + (x² − 2)² = x⁴ − 3x² + 4. D′ = 4x³ − 6x = 2x(2x² − 3) = 0 ⇒ x = 0 veya x = ±√(3/2). D(0) = 4, D(±√(3/2)) = 9/4 − 9/2 + 4 = 7/4. En yakın noktalar (±√(3/2), 3/2), uzaklık √7/2. Puanlama: fonksiyon 3, kritik noktalar 3, karşılaştırma 2, sonuç 2. {{neden: Kökten kurtulmak için uzaklığın karesini aç ¦ Türevi sıfıra eşitleyip çarpanlara ayır ¦ Her çarpanı sıfır yapan kritik noktaları belirle ¦ Kritik noktaları fonksiyonda karşılaştır ¦ En küçük değeri veren noktaları ve karekök uzaklığı yaz}}
> Uzaklık yerine karesini minimize etmek türevi kolaylaştırır.

? klasik
f(x) = x/(x² + 1) fonksiyonunun grafiğini çizmek için tanım kümesini, simetrisini, asimptotlarını ve ekstremumlarını bulunuz.
= Tanım ℝ. f(−x) = −f(x) ⇒ tek, orijine simetrik. Yatay asimptot y = 0 (düşey yok). f′ = (1 − x²)/(x² + 1)² ⇒ x = ±1: x = 1'de maks f = 1/2, x = −1'de min f = −1/2. Puanlama: tanım ve simetri 3, asimptot 2, türev 3, ekstremumlar 2. {{neden: Payda sıfır olmadığından tanım kümesini ve tekliği kontrol et ¦  ¦ Paydanın derecesi büyük olduğundan sonsuzdaki limiti belirle ¦ Ekstremumlar için bölüm kuralıyla türev al ¦ Türevi sıfır yapan noktalardaki değerleri belirle}}
> Simetri bilgisi grafiğin yarısını çizmeyi yeterli kılar.

## zor

? klasik
lim (x → 0) (1/sin²x − 1/x²) limitini hesaplayınız.
= Payda eşitle: (x² − sin²x)/(x² sin²x). Küçük x için sin x = x − x³/6 + … ⇒ sin²x = x² − x⁴/3 + … ⇒ pay ≈ x⁴/3, payda ≈ x⁴ ⇒ limit 1/3. (L'Hospital dört kez uygulanarak da aynı sonuç bulunur.) Puanlama: payda eşitleme 3, açılım ya da L'Hospital 5, sonuç 2. {{neden: Belirsizliği tek kesirde topla ¦ Sinüsün Taylor açılımını kullan ¦ Açılımın karesini alıp baskın terimleri tut ¦ Pay ve paydadaki en düşük dereceli terimleri belirle}}
> ∞ − ∞ belirsizliğinde payda eşitledikten sonra seri açılımı en hızlı yoldur.

? klasik
Yarıçapı R olan bir yarım daireye, tabanı çap üzerinde olan bir dikdörtgen yerleştiriliyor. Dikdörtgenin en büyük alanını bulunuz.
= Üst köşe (x, √(R² − x²)): A = 2x√(R² − x²), 0 < x < R. A² = 4x²(R² − x²) = 4(R²x² − x⁴); türev 4(2R²x − 4x³) = 0 ⇒ x² = R²/2 ⇒ x = R/√2. A = 2(R/√2)(R/√2) = R². Puanlama: alan fonksiyonu 3, türev 3, kritik nokta 2, sonuç 2. {{neden: Alanı tek değişkene yazıp kökten kurtulmak için karesini al ¦ Alan karesinin türevini sıfıra eşitle ¦ Pozitif x için denklemi sadeleştir ¦ Pozitif karekökü al ¦ Bulunan x değerini alan formülünde yerine koy}}
> Karekök içeren fonksiyonlarda karesini maksimize etmek aynı kritik noktayı verir.

? klasik
f(x) = x² e^(−x) fonksiyonunun büküm noktalarını bulunuz.
= f′ = e^(−x)(2x − x²); f″ = e^(−x)(x² − 4x + 2). f″ = 0 ⇒ x = 2 ± √2. x² − 4x + 2 kökler dışında pozitif, arasında negatif ⇒ işaret değişir ⇒ büküm noktaları x = 2 − √2 ve x = 2 + √2. Puanlama: f′ 3, f″ 3, kökler 2, işaret 2. {{neden: Çarpım kuralıyla birinci türevi al ¦ Tekrar çarpım kuralıyla ikinci türevi al ¦ Büküm adayları için ikinci türevi sıfıra eşitle ¦ İkinci derece denklemin köklerini ve işaretini belirle ¦  ¦ İşaret değişen kökleri büküm noktası olarak belirle}}
> Üstel çarpan pozitif olduğundan işareti polinom kısmı belirler.

? klasik
Bir fabrikanın günlük kârı P(x) = −2x² + 120x − 1000 (TL, x ürün adedi) ile veriliyor. Kârı en büyük yapan üretim miktarını ve en büyük kârı bulunuz; ayrıca kârın pozitif olduğu üretim aralığını belirleyiniz.
= P′ = −4x + 120 = 0 ⇒ x = 30; P″ = −4 < 0 ⇒ maksimum P(30) = −1800 + 3600 − 1000 = 800 TL. P > 0 ⇔ 2x² − 120x + 1000 < 0 ⇔ x² − 60x + 500 < 0 ⇔ (x − 10)(x − 50) < 0 ⇔ 10 < x < 50. Puanlama: türev ve kritik nokta 3, maksimum 3, kâr aralığı 4. {{neden: En büyük kâr için türevi sıfıra eşitle ¦ Kritik üretim miktarını denklemden çöz ¦ İkinci türevle maksimum olduğunu doğrula ¦ Kritik noktayı kâr fonksiyonunda yerine koy ¦ Eşitsizliği sadeleştirip çarpanlara ayırarak pozitif aralığı belirle}}
> Optimizasyon sonuçları gerçek bağlamda (adet, para) yorumlanmalıdır.

? klasik
lim (x → 0⁺) (sin x)^x limitini hesaplayınız.
= 0⁰. ln y = x ln(sin x) = ln(sin x)/(1/x) → −∞/∞. L'Hospital: (cos x/sin x)/(−1/x²) = −x² cos x/sin x = −x · (x/sin x) · cos x → 0 ⇒ y → e⁰ = 1. Puanlama: ln alma 3, L'Hospital 4, sonuç 3. {{neden: Logaritma alıp çarpımı kesre dönüştür ¦ Pay ve paydanın türevini alıp temel trigonometrik limiti kullan ¦ Logaritmadan geri dönmek için üstel al}}
> 0⁰ belirsizliği de logaritma alınarak çözülür.

? klasik
lim (x → 0) (x − sin x)/x³ limitini L'Hospital kuralı kullanmadan, sin x ≈ x − x³/6 yaklaşımının nedenini tartışarak tahmin ediniz; sonra L'Hospital kuralıyla doğrulayınız.
= Küçük x için sin x ≈ x − x³/6 (Taylor açılımının ilk iki terimi) ⇒ x − sin x ≈ x³/6 ⇒ oran → 1/6. L'Hospital (3 kez, her adımda 0/0): (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → 1/6. Puanlama: yaklaşım ve tahmin 4, L'Hospital adımları 4, sonuç 2. {{neden:  ¦ Taylor yaklaşımını paydaki fark ifadesinde yerine yaz ¦ Belirsizlik sürdükçe pay ve paydanın ayrı ayrı türevini al}}
> Bu limit, sin x ile x arasındaki farkın x³ mertebesinde olduğunu gösterir.
