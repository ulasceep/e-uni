# 10. Hafta: Belirsiz Katsayılar Yöntemi

## kolay

? coktan
y'' − 3y' + 2y = e³ˣ denklemi için doğru özel çözüm tahmini hangisidir?
* y_p = Ae³ˣ
- y_p = Axe³ˣ
- y_p = Ax²e³ˣ
- y_p = A
- y_p = Aeˣ + Be²ˣ
> 3, karakteristik kök (1, 2) değildir.

? coktan
y'' + y = sin 2x denkleminde y_p tahmini hangisidir?
- y_p = A sin 2x
* y_p = A cos 2x + B sin 2x
- y_p = x(A cos 2x + B sin 2x)
- y_p = A sin x
- y_p = Ax sin 2x
> Sinüs için hem cos hem sin terimi alınır; ±2i kök değil.

? coktan
y'' − 3y' + 2y = 4x² için özel çözüm hangisidir?
- y_p = 2x²
- y_p = x² + 3x
* y_p = 2x² + 6x + 7
- y_p = 4x²
- y_p = 2x² − 6x + 7
> Katsayılar eşitlenerek A = 2, B = 6, C = 7.

? coktan
y'' − 3y' + 2y = eˣ denkleminde y_p tahmini neden Axeˣ olarak alınır?
- Sağ taraf polinom olduğu için
- r = 1 çift kök olduğu için
- Sağ taraf sinüs olduğu için
* eˣ homojen çözümde bulunduğu (r = 1 basit kök olduğu) için
- Rastgele seçilir
> Çakışmada x ile çarpılır.

? coktan
Homojen olmayan bir BDP'de başlangıç koşulları neye uygulanır?
- Yalnızca y_h'ye
- Yalnızca y_p'ye
- Karakteristik denkleme
- Hiçbirine
* y = y_h + y_p toplamına
> Sabitler toplam çözümden belirlenir.

? dy
g(x) = 5 sin 3x ise belirsiz katsayılar tahmininde yalnızca B sin 3x terimi yeterlidir.
= yanlış
> Türev alındığında cos 3x de çıkacağından A cos 3x + B sin 3x alınmalıdır (birinci türev içeren denklemlerde özellikle).

? klasik
Belirsiz katsayılar yönteminin adımlarını yazınız ve çakışma (rezonans) kuralını bir örnekle açıklayınız.
= Adımlar: (1) y_h'yi bul. (2) g'nin biçimine göre y_p tahmini yaz. (3) Tahmindeki terim y_h'de varsa xˢ ile çarp (s: kökün katlılığı). (4) Yerine koy, katsayıları eşitle. (5) y = y_h + y_p, BDP'yi toplam çözümle çöz. Örnek: y'' − 2y' + y = eˣ; y_h = (c₁ + c₂x)eˣ; Aeˣ ve Axeˣ çözümdür ⇒ y_p = Ax²eˣ. Puanlama: adımlar 5, kural 3, örnek 2.
> Çakışma kontrol edilmezse katsayılar 0 = 1 gibi çelişkiye düşer.

? klasik
y'' − 3y' + 2y = 4x² denkleminin genel çözümünü bulunuz.
= y_h: r² − 3r + 2 = 0 ⇒ r = 1, 2 ⇒ y_h = c₁eˣ + c₂e²ˣ. y_p = Ax² + Bx + C: y_p' = 2Ax + B, y_p'' = 2A. 2A − 3(2Ax + B) + 2(Ax² + Bx + C) = 4x² ⇒ x²: 2A = 4 ⇒ A = 2; x: −6A + 2B = 0 ⇒ B = 6; sabit: 2A − 3B + 2C = 0 ⇒ 4 − 18 + 2C = 0 ⇒ C = 7. y = c₁eˣ + c₂e²ˣ + 2x² + 6x + 7. Puanlama: y_h 2, tahmin 2, katsayılar 5, sonuç 1.
> Polinom sağ tarafta tahmin aynı dereceden tam polinomdur.

? klasik
y'' − 3y' + 2y = eˣ denkleminin genel çözümünü bulunuz.
= y_h = c₁eˣ + c₂e²ˣ; eˣ çakışıyor ⇒ y_p = Axeˣ. y_p' = A(1 + x)eˣ, y_p'' = A(2 + x)eˣ. A[(2 + x) − 3(1 + x) + 2x]eˣ = A(−1)eˣ = eˣ ⇒ A = −1 ⇒ y_p = −xeˣ. y = c₁eˣ + c₂e²ˣ − xeˣ. Puanlama: çakışma tespiti 3, türevler 3, katsayı 3, sonuç 1.
> Aeˣ denenseydi A · 0 = 1 çelişkisi çıkardı.

? klasik
y'' + y = sin 2x denkleminin genel çözümünü bulunuz.
= y_h = c₁cos x + c₂sin x. ±2i kök değil ⇒ y_p = A cos 2x + B sin 2x ⇒ y_p'' = −4y_p ⇒ y_p'' + y_p = −3(A cos 2x + B sin 2x) = sin 2x ⇒ A = 0, B = −1/3. y = c₁cos x + c₂sin x − (1/3)sin 2x. Puanlama: y_h 2, tahmin 2, katsayılar 4, sonuç 2.
> Birinci türev yoksa A = 0 çıkar; ama tahminde bulunmalıdır.

? klasik
y'' + y = 2eˣ, y(0) = 0, y'(0) = 0 başlangıç değer problemini çözünüz.
= y_h = c₁cos x + c₂sin x. y_p = Aeˣ ⇒ 2Aeˣ = 2eˣ ⇒ A = 1. y = c₁cos x + c₂sin x + eˣ. y(0) = c₁ + 1 = 0 ⇒ c₁ = −1. y'(0) = c₂ + 1 = 0 ⇒ c₂ = −1. y = eˣ − cos x − sin x. Puanlama: y_h 2, y_p 3, sabitler 4, sonuç 1.
> Sabitler bulunurken y_p'nin x = 0'daki değeri ve türevi hesaba katılmalıdır.

? klasik
Aşağıdaki denklemler için y_p'nin biçimini yazınız (katsayıları bulmayınız): (a) y'' − 4y = 8e²ˣ (b) y'' + 9y = x cos 3x (c) y'' − 2y' + 5y = eˣsin 2x (d) y''' − y' = 3x².
= (a) y_h = c₁e²ˣ + c₂e⁻²ˣ; çakışma ⇒ y_p = Axe²ˣ. (b) ±3i kök, g = (polinom 1. derece)cos 3x ⇒ y_p = x[(Ax + B)cos 3x + (Cx + D)sin 3x]. (c) kökler 1 ± 2i, g'de 1 ± 2i ⇒ çakışma ⇒ y_p = xeˣ(A cos 2x + B sin 2x). (d) kökler 0, ±1; polinom tahmini Ax² + Bx + C çakışır (sabit) ⇒ y_p = x(Ax² + Bx + C). Puanlama: her şık 2,5.
> Tahmin biçimi soruları vizelerde katsayı hesabı istenmeden sık sorulur.

## orta

? coktan
y'' + y = sin x denkleminin özel çözümü hangisidir?
* y_p = −(x/2) cos x
- y_p = −(1/2) sin x
- y_p = (x/2) sin x
- y_p = x sin x
- y_p = (1/2) cos x
> Rezonans: y_p = x(A cos x + B sin x), A = −1/2.

? coktan
y'' − 2y' + y = eˣ denklemi için doğru tahmin hangisidir?
- Aeˣ
* Ax²eˣ
- Axeˣ
- Ax³eˣ
- (Ax + B)eˣ
> r = 1 çift kök ⇒ x² ile çarpılır.

? coktan
y'' + 4y = 3 cos 2x denkleminin özel çözümü hangisidir?
- y_p = (3/4) cos 2x
- y_p = (3x/4) cos 2x
* y_p = (3x/4) sin 2x
- y_p = −(3/4) sin 2x
- y_p = 3x sin 2x
> 4B = 3 ⇒ B = 3/4.

? coktan
y'' + 2y' + 5y = 10 cos x denkleminin özel çözümü hangisidir?
- y_p = 10 cos x
- y_p = cos x + 2 sin x
- y_p = 2 cos x − sin x
* y_p = 2 cos x + sin x
- y_p = 5 cos x
> 4A + 2B = 10 ve −2A + 4B = 0.

? coktan
y''' − y' = 2x + 1 denklemi için doğru y_p tahmini hangisidir?
- Ax + B
- x²(Ax + B)
- Ax² + Bx + C
- Aeˣ
* x(Ax + B)
> r = 0 basit kök (y_h'de sabit var).

? dy
Belirsiz katsayılar yöntemi y'' + y = tan x denklemine uygulanabilir.
= yanlış
> tan x'in türevleri sonlu bir fonksiyon ailesi oluşturmaz; parametrelerin değişimi kullanılır.

? klasik
y'' + y = sin x denkleminin genel çözümünü bulunuz ve özel çözümün fiziksel anlamını (rezonans) açıklayınız.
= y_h = c₁cos x + c₂sin x; sin x çakışır ⇒ y_p = x(A cos x + B sin x). y_p'' + y_p = −2A sin x + 2B cos x (hesapla) = sin x ⇒ A = −1/2, B = 0 ⇒ y_p = −(x/2)cos x. y = c₁cos x + c₂sin x − (x/2)cos x. Yorum: zorlayıcı kuvvetin frekansı doğal frekansa (ω₀ = 1) eşit; genlik x ile sınırsız büyür (rezonans). Puanlama: tahmin 3, katsayılar 4, sonuç 1, yorum 2.
> Köprülerin ve yapıların rezonansla çökmesi bu olgunun sonucudur.

? klasik
y'' − y' − 2y = 4x + e⁻ˣ denkleminin genel çözümünü süperpozisyonla bulunuz.
= y_h: r² − r − 2 = (r − 2)(r + 1) ⇒ y_h = c₁e⁻ˣ + c₂e²ˣ. g₁ = 4x: y_p1 = Ax + B ⇒ −A − 2Ax − 2B = 4x ⇒ A = −2, B = 1 ⇒ y_p1 = −2x + 1. g₂ = e⁻ˣ (çakışma): y_p2 = Cxe⁻ˣ ⇒ y' = C(1 − x)e⁻ˣ, y'' = C(x − 2)e⁻ˣ ⇒ C[(x − 2) − (1 − x) − 2x]e⁻ˣ = −3Ce⁻ˣ = e⁻ˣ ⇒ C = −1/3. y = c₁e⁻ˣ + c₂e²ˣ − 2x + 1 − (x/3)e⁻ˣ. Puanlama: y_h 2, y_p1 3, y_p2 4, sonuç 1.
> Toplam sağ tarafta her parça kendi çakışma kontrolüyle ayrı ayrı çözülür.

? klasik
y'' + 4y = 3 cos 2x, y(0) = 0, y'(0) = 0 problemini çözünüz.
= y_h = c₁cos 2x + c₂sin 2x; çakışma ⇒ y_p = x(A cos 2x + B sin 2x). Yerine koyunca: −4A sin 2x + 4B cos 2x = 3 cos 2x ⇒ A = 0, B = 3/4 ⇒ y_p = (3x/4)sin 2x. y(0) = c₁ = 0. y' = 2c₂cos 2x + (3/4)sin 2x + (3x/2)cos 2x ⇒ y'(0) = 2c₂ = 0 ⇒ c₂ = 0. y = (3x/4)sin 2x. Puanlama: tahmin 2, katsayılar 4, sabitler 3, sonuç 1.
> Durgun başlangıçlı rezonans: çözüm tamamen büyüyen salınımdır.

? klasik
y'' − 2y' + y = eˣ denkleminin genel çözümünü bulunuz.
= y_h = (c₁ + c₂x)eˣ. eˣ ve xeˣ homojen çözüm ⇒ y_p = Ax²eˣ. y_p' = A(x² + 2x)eˣ, y_p'' = A(x² + 4x + 2)eˣ. y_p'' − 2y_p' + y_p = A[(x² + 4x + 2) − 2(x² + 2x) + x²]eˣ = 2Aeˣ = eˣ ⇒ A = 1/2. y = (c₁ + c₂x)eˣ + (x²/2)eˣ. Puanlama: çift çakışma 3, türevler 3, katsayı 3, sonuç 1.
> (D − 1)²y = eˣ: operatör yöntemiyle de aynı sonuç.

? klasik
y'' + 2y' + 5y = 10 cos x denkleminin genel çözümünü bulunuz; uzun süreli (kalıcı) davranışı yorumlayınız.
= y_h = e⁻ˣ(c₁cos 2x + c₂sin 2x). y_p = A cos x + B sin x ⇒ y_p' = −A sin x + B cos x, y_p'' = −y_p. (−A + 2B + 5A)cos x + (−B − 2A + 5B)sin x = 10 cos x ⇒ 4A + 2B = 10, −2A + 4B = 0 ⇒ A = 2B ⇒ 10B = 10 ⇒ B = 1, A = 2. y = e⁻ˣ(c₁cos 2x + c₂sin 2x) + 2 cos x + sin x. Kalıcı: y_h → 0, çözüm 2 cos x + sin x = √5 cos(x − φ) salınımına yaklaşır. Puanlama: y_h 2, katsayılar 5, sonuç 1, yorum 2.
> Sönümlü sistemlerde başlangıç koşullarının etkisi zamanla kaybolur.

? klasik
y''' − y' = 2x + 1 denkleminin genel çözümünü bulunuz.
= y_h: r³ − r = r(r − 1)(r + 1) ⇒ y_h = c₁ + c₂eˣ + c₃e⁻ˣ. g polinom, r = 0 basit kök ⇒ y_p = x(Ax + B) = Ax² + Bx. y_p' = 2Ax + B, y_p''' = 0 ⇒ −(2Ax + B) = 2x + 1 ⇒ A = −1, B = −1 ⇒ y_p = −x² − x. y = c₁ + c₂eˣ + c₃e⁻ˣ − x² − x. Puanlama: y_h 3, tahmin 3, katsayılar 3, sonuç 1.
> Denklemde y terimi olmadığından sabit tahmin işe yaramaz.

## zor

? coktan
y'' + 4y = x sin 2x denklemi için doğru tahmin hangisidir?
* x[(Ax + B)cos 2x + (Cx + D)sin 2x]
- (Ax + B)sin 2x
- (Ax + B)cos 2x + (Cx + D)sin 2x
- x²(A cos 2x + B sin 2x)
- Ax sin 2x + Bx cos 2x
> ±2i kök; polinom kısmı 1. derece.

? coktan
y'' − 4y' + 4y = 6e²ˣ, y(0) = 1, y'(0) = 0 probleminin çözümü hangisidir?
- y = (1 + 3x²)e²ˣ
* y = (1 − 2x + 3x²)e²ˣ
- y = (1 − 2x)e²ˣ + 3x²
- y = (1 + 2x + 3x²)e²ˣ
- y = 3x²e²ˣ
> y_p = 3x²e²ˣ; c₁ = 1, c₂ = −2.

? coktan
y'' + y = eˣ cos x denklemi için doğru tahmin hangisidir?
- xeˣ(A cos x + B sin x)
- A cos x + B sin x
* eˣ(A cos x + B sin x)
- Aeˣ cos x
- x(A cos x + B sin x)
> 1 ± i kök değildir (kökler ±i).

? coktan
y⁽⁴⁾ − y = eˣ + cos x denklemi için doğru tahmin hangisidir?
- Aeˣ + B cos x + C sin x
- Ax²eˣ + x²(B cos x + C sin x)
- Axeˣ + B cos x
* Axeˣ + x(B cos x + C sin x)
- Aeˣ + x(B cos x + C sin x)
> Kökler ±1, ±i hepsi basit.

? coktan
y'' + ω₀²y = F cos ωt denkleminde ω → ω₀ iken özel çözümün genliği için ne söylenir?
- Sıfıra gider
- Sabit kalır
- ω'dan bağımsızdır
- Negatif olur
* F/(ω₀² − ω²) sonsuza gider (rezonans)
> y_p = F cos ωt/(ω₀² − ω²).

? dy
y'' + y = sin x + sin 3x denkleminde y_p tahmini x(A cos x + B sin x) + C cos 3x + D sin 3x'tir.
= doğru
> Yalnızca sin x parçası homojen çözümle çakışır.

? klasik
y'' − 4y' + 4y = 6e²ˣ, y(0) = 1, y'(0) = 0 problemini çözünüz.
= y_h = (c₁ + c₂x)e²ˣ; çift kök ⇒ y_p = Ax²e²ˣ. (D − 2)²(Ax²e²ˣ) = 2Ae²ˣ = 6e²ˣ ⇒ A = 3. y = (c₁ + c₂x + 3x²)e²ˣ. y(0) = c₁ = 1. y' = (c₂ + 6x)e²ˣ + 2(c₁ + c₂x + 3x²)e²ˣ ⇒ y'(0) = c₂ + 2 = 0 ⇒ c₂ = −2. y = (1 − 2x + 3x²)e²ˣ. Puanlama: tahmin 3, A 3, sabitler 3, sonuç 1.
> (D − a)²(x²e^{ax}) = 2e^{ax} kısa yoldur.

? klasik
y'' + 4y = 8x², y(0) = 0, y'(0) = 1 problemini çözünüz.
= y_h = c₁cos 2x + c₂sin 2x. y_p = Ax² + Bx + C ⇒ 2A + 4(Ax² + Bx + C) = 8x² ⇒ A = 2, B = 0, 2A + 4C = 0 ⇒ C = −1 ⇒ y_p = 2x² − 1. y = c₁cos 2x + c₂sin 2x + 2x² − 1. y(0) = c₁ − 1 = 0 ⇒ c₁ = 1. y'(0) = 2c₂ = 1 ⇒ c₂ = 1/2. y = cos 2x + (1/2)sin 2x + 2x² − 1. Puanlama: y_p 4, sabitler 4, sonuç 2.
> Kontrol: y(0) = 1 + 0 + 0 − 1 = 0 ✓.

? klasik
y'' + ω₀²y = F₀cos ωt (ω ≠ ω₀) denkleminin özel çözümünü bulunuz. y(0) = 0, y'(0) = 0 için çözümü yazıp ω → ω₀ limitini alarak rezonans çözümünü elde ediniz.
= y_p = A cos ωt ⇒ A(ω₀² − ω²) = F₀ ⇒ y_p = F₀cos ωt/(ω₀² − ω²). Genel: y = c₁cos ω₀t + c₂sin ω₀t + y_p. y(0) = 0 ⇒ c₁ = −F₀/(ω₀² − ω²); y'(0) = 0 ⇒ c₂ = 0 ⇒ y = F₀(cos ωt − cos ω₀t)/(ω₀² − ω²). ω → ω₀ (L'Hôpital, ω'ya göre): y → F₀ t sin ω₀t/(2ω₀). Bu, doğrudan rezonans tahminiyle bulunan sonuçla aynıdır. Puanlama: y_p 3, BDP 3, limit 4.
> Yakın frekanslarda cos ωt − cos ω₀t vuru (beat) olgusunu verir.

? klasik
y'' + y = x cos x denklemi için y_p'nin biçimini belirleyiniz ve katsayıları bulunuz.
= ±i kök, g = x cos x ⇒ y_p = x[(Ax + B)cos x + (Cx + D)sin x]. Yerine koyup katsayılar eşitlenince: A = 0, B = 1/4, C = 1/4, D = 0 ⇒ y_p = (x/4)cos x + (x²/4)sin x. Kontrol: y_p'' + y_p = x cos x (türevlerle doğrulanır). Puanlama: biçim 4, katsayılar 5, sonuç 1.
> Polinom × trigonometrik ve çakışmalı durum: dört bilinmeyen gerekir.

? klasik
Bir yay-kütle sistemi y'' + 4y = 8 sin 2t (rezonans) ile zorlanıyor; başlangıçta y(0) = 0, y'(0) = 0. y(t)'yi bulunuz ve t = π, 2π, 10π anlarındaki genlik zarfını hesaplayınız.
= y_h = c₁cos 2t + c₂sin 2t; y_p = t(A cos 2t + B sin 2t) ⇒ −4A sin 2t + 4B cos 2t = 8 sin 2t ⇒ A = −2, B = 0 ⇒ y_p = −2t cos 2t. y(0) = c₁ = 0; y'(0) = 2c₂ − 2 = 0 ⇒ c₂ = 1 ⇒ y = sin 2t − 2t cos 2t. Zarf yaklaşık 2t (büyük t için): t = π ⇒ ≈ 2π ≈ 6,3; 2π ⇒ ≈ 12,6; 10π ⇒ ≈ 62,8. Puanlama: y_p 4, sabitler 3, zarf 3.
> Gerçek sistemlerde sönüm bu sınırsız büyümeyi sınırlar.

? klasik
y'' − y = 2xeˣ denkleminin genel çözümünü bulunuz.
= y_h = c₁eˣ + c₂e⁻ˣ. g = (1. derece polinom)eˣ, r = 1 basit kök ⇒ y_p = x(Ax + B)eˣ = (Ax² + Bx)eˣ. (D − 1)(D + 1) uygulanır: u = Ax² + Bx olsun; y_p'' − y_p = (u'' + 2u')eˣ = (2A + 4Ax + 2B)eˣ = 2xeˣ ⇒ 4A = 2 ⇒ A = 1/2; 2A + 2B = 0 ⇒ B = −1/2. y_p = (x²/2 − x/2)eˣ. y = c₁eˣ + c₂e⁻ˣ + (x² − x)eˣ/2. Puanlama: tahmin 3, kayma formülü 3, katsayılar 3, sonuç 1.
> (D² − 1)(ueˣ) = eˣ[(D + 1)² − 1]u = eˣ(u'' + 2u').

## kolay

? klasik
y'' − y = x², y(0) = 0, y'(0) = 0 problemini çözünüz.
= y_h = c₁eˣ + c₂e⁻ˣ. y_p = Ax² + Bx + C ⇒ 2A − (Ax² + Bx + C) = x² ⇒ A = −1, B = 0, C = 2A = −2 ⇒ y_p = −x² − 2. y = c₁eˣ + c₂e⁻ˣ − x² − 2. y(0) = c₁ + c₂ − 2 = 0; y'(0) = c₁ − c₂ = 0 ⇒ c₁ = c₂ = 1 ⇒ y = eˣ + e⁻ˣ − x² − 2 = 2 cosh x − x² − 2. Puanlama: y_p 4, sabitler 4, sonuç 2.
> Kontrol: y'' − y = 2cosh x − 2 − 2cosh x + x² + 2 = x² ✓.

## orta

? klasik
y'' + 3y' + 2y = 4e⁻ˣ denkleminin genel çözümünü bulunuz.
= y_h: r² + 3r + 2 = (r + 1)(r + 2) ⇒ y_h = c₁e⁻ˣ + c₂e⁻²ˣ. e⁻ˣ çakışır ⇒ y_p = Axe⁻ˣ; y_p' = A(1 − x)e⁻ˣ, y_p'' = A(x − 2)e⁻ˣ. A[(x − 2) + 3(1 − x) + 2x]e⁻ˣ = Ae⁻ˣ = 4e⁻ˣ ⇒ A = 4. y = c₁e⁻ˣ + c₂e⁻²ˣ + 4xe⁻ˣ. Puanlama: y_h 2, çakışma 3, katsayı 4, sonuç 1.
> Kısa yol: (D + 2)(D + 1)(Axe⁻ˣ) = A(D + 2)e⁻ˣ = Ae⁻ˣ.
