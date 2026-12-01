# 13. Hafta: Laplace Dönüşümü ile Başlangıç Değer Problemleri

## kolay

? coktan
y' + y = 0, y(0) = 3 BDP'si Laplace ile çözülürken Y(s) nedir?
* 3/(s + 1)
- 3/s
- 3/(s − 1)
- 1/(s + 3)
- 3s/(s + 1)
> sY − 3 + Y = 0.

? coktan
L{u(t − a)} nedir?
- e^{as}/s
* e^{−as}/s
- 1/(s − a)
- e^{−as}
- a/s
> ∫ₐ^∞ e^{−st}dt.

? coktan
L{δ(t − 2)} nedir?
- 1
- 2
* e^{−2s}
- e^{−2s}/s
- 1/(s − 2)
> Delta fonksiyonunun eleme özelliği.

? coktan
Konvolüsyon teoremi hangisidir?
- L{fg} = F(s)G(s)
- L{f * g} = F(s) + G(s)
- L{f + g} = F(s)G(s)
* L{f * g} = F(s)G(s)
- L{f * g} = F(s)/G(s)
> (f * g)(t) = ∫₀ᵗ f(τ)g(t − τ)dτ.

? coktan
L⁻¹{e^{−3s}/s²} nedir?
- t − 3
- t e^{−3t}
- u(t − 3)
- (t + 3)u(t)
* (t − 3)u(t − 3)
> İkinci öteleme: f(t) = t ⇒ f(t − 3)u(t − 3).

? dy
Laplace yöntemiyle BDP çözerken başlangıç koşulları dönüşüm aşamasında denkleme dahil edildiğinden integral sabitleri ayrıca hesaplanmaz.
= doğru
> L{y'} = sY − y(0) gibi formüller koşulları içerir.

? klasik
y'' − 3y' + 2y = 0, y(0) = 2, y'(0) = 1 problemini Laplace dönüşümüyle çözünüz.
= L: s²Y − 2s − 1 − 3(sY − 2) + 2Y = 0 ⇒ Y(s² − 3s + 2) = 2s + 1 − 6 = 2s − 5 ⇒ Y = (2s − 5)/((s − 1)(s − 2)). Örtme: A = (2 − 5)/(1 − 2) = 3, B = (4 − 5)/(2 − 1) = −1 ⇒ y = 3eᵗ − e²ᵗ. Kontrol: y(0) = 2, y'(0) = 3 − 2 = 1 ✓. Puanlama: dönüşüm 4, Y 2, kısmi kesir 3, kontrol 1.
> Klasik yöntemle aynı sonuç, sabitler otomatik çıktı.

? klasik
y' + y = e³ᵗ, y(0) = 0 problemini Laplace dönüşümüyle çözünüz.
= sY + Y = 1/(s − 3) ⇒ Y = 1/((s + 1)(s − 3)). A/(s − 3): 1/(3 + 1) = 1/4; B/(s + 1): 1/(−1 − 3) = −1/4 ⇒ y = (e³ᵗ − e⁻ᵗ)/4. Puanlama: dönüşüm 3, Y 2, kısmi kesir 4, sonuç 1.
> Kontrol: y(0) = 0 ✓.

? klasik
Birim basamak fonksiyonunu tanımlayınız. f(t) = 2 (0 ≤ t < 3), f(t) = −1 (t ≥ 3) fonksiyonunu u(t − a) ile yazıp Laplace dönüşümünü bulunuz.
= u(t − a) = 0 (t < a), 1 (t ≥ a). f = 2 + (−1 − 2)u(t − 3) = 2 − 3u(t − 3). L{f} = 2/s − 3e^{−3s}/s. Puanlama: tanım 3, yazım 4, dönüşüm 3.
> Genel kural: f = g₁ + (g₂ − g₁)u(t − a).

? klasik
y' + y = u(t − 1), y(0) = 0 problemini çözünüz ve çözümü parçalı olarak yazınız.
= sY + Y = e^{−s}/s ⇒ Y = e^{−s}/(s(s + 1)) = e^{−s}[1/s − 1/(s + 1)]. L⁻¹{1/s − 1/(s + 1)} = 1 − e⁻ᵗ ⇒ y = (1 − e^{−(t−1)})u(t − 1). Parçalı: y = 0 (t < 1), 1 − e^{−(t−1)} (t ≥ 1). Puanlama: dönüşüm 3, kısmi kesir 3, ikinci öteleme 3, parçalı yazım 1.
> Sistem t = 1'de açılan bir girişe gecikmeli tepki verir.

? klasik
y'' + y = δ(t − π), y(0) = 0, y'(0) = 0 problemini çözünüz ve fiziksel yorumunu yapınız.
= s²Y + Y = e^{−πs} ⇒ Y = e^{−πs}/(s² + 1) ⇒ y = sin(t − π)u(t − π) = −sin t · u(t − π). Yorum: durgun bir yay-kütle sistemine t = π'de birim darbe (ani vuruş) uygulanıyor; o ana kadar y = 0, sonra genliği 1 olan salınım başlar. Puanlama: dönüşüm 3, Y 2, ters dönüşüm 3, yorum 2.
> sin(t − π) = −sin t.

? klasik
(f * g)(t) konvolüsyonunu tanımlayınız; 1 * t ve t * eᵗ konvolüsyonlarını integral ile hesaplayıp konvolüsyon teoremiyle doğrulayınız.
= (f * g)(t) = ∫₀ᵗ f(τ)g(t − τ)dτ. 1 * t = ∫₀ᵗ (t − τ)dτ = t²/2; teorem: (1/s)(1/s²) = 1/s³ ⇒ t²/2 ✓. t * eᵗ = ∫₀ᵗ τe^{t−τ}dτ = eᵗ∫₀ᵗ τe^{−τ}dτ = eᵗ[1 − (t + 1)e⁻ᵗ] = eᵗ − t − 1; teorem: 1/(s²(s − 1)) ⇒ kısmi kesir −1/s − 1/s² + 1/(s − 1) ⇒ eᵗ − t − 1 ✓. Puanlama: tanım 2, 1 * t 3, t * eᵗ 5.
> Konvolüsyon, çarpım hâlindeki dönüşümlerin tersini bulmanın bir yoludur.

## orta

? coktan
y'' + 4y = 2 sin t, y(0) = 1, y'(0) = 0 probleminin çözümü hangisidir?
* cos 2t + (2/3)sin t − (1/3)sin 2t
- cos 2t + sin t
- cos 2t + (1/3)sin t
- (2/3)sin t − (1/3)sin 2t
- cos t + sin 2t
> Y = s/(s² + 4) + 2/((s² + 1)(s² + 4)).

? coktan
L{(t − 2)²u(t − 2)} nedir?
- 2/s³
* 2e^{−2s}/s³
- e^{−2s}/s²
- 2e^{2s}/s³
- (s − 2)⁻³
> İkinci öteleme ile f(t) = t².

? coktan
L{t·u(t − 1)} nedir?
- e^{−s}/s²
- e^{−s}/s
* e^{−s}(1/s² + 1/s)
- 1/s² − e^{−s}/s
- e^{−s}(1/s² − 1/s)
> t = (t − 1) + 1.

? coktan
L⁻¹{1/(s² + 1)²} nedir?
- t sin t
- (t cos t)/2
- sin²t
* (sin t − t cos t)/2
- (sin t + t cos t)/2
> sin t * sin t.

? coktan
y(t) = t + ∫₀ᵗ sin(t − τ)y(τ)dτ integral denkleminin çözümü hangisidir?
- y = t
- y = sin t
- y = t + sin t
- y = t²/2
* y = t + t³/6
> Y = (s² + 1)/s⁴.

? dy
L{f(t)g(t)} = F(s)G(s) eşitliği her zaman doğrudur.
= yanlış
> Çarpımın dönüşümü değil, konvolüsyonun dönüşümü F·G'dir.

? klasik
y'' + 4y = 2 sin t, y(0) = 1, y'(0) = 0 problemini Laplace dönüşümüyle çözünüz.
= s²Y − s + 4Y = 2/(s² + 1) ⇒ Y = s/(s² + 4) + 2/((s² + 1)(s² + 4)). u = s² ile: 2/((u + 1)(u + 4)) = (2/3)[1/(u + 1) − 1/(u + 4)]. y = cos 2t + (2/3)sin t − (2/3)(1/2)sin 2t = cos 2t + (2/3)sin t − (1/3)sin 2t. Puanlama: dönüşüm 3, Y 2, kısmi kesir 3, sonuç 2.
> Kontrol: y'(0) = 0 + 2/3 − 2/3 = 0 ✓.

? klasik
y'' + 2y' + 2y = 1, y(0) = y'(0) = 0 problemini çözünüz.
= (s² + 2s + 2)Y = 1/s ⇒ Y = 1/(s(s² + 2s + 2)) = A/s + (Bs + C)/(s² + 2s + 2). A = 1/2; 1 = (1/2)(s² + 2s + 2) + (Bs + C)s ⇒ B = −1/2, C = −1. (−s/2 − 1)/((s + 1)² + 1) = −(1/2)[(s + 1) + 1]/((s + 1)² + 1) ⇒ y = 1/2 − (1/2)e⁻ᵗ(cos t + sin t). Puanlama: kısmi kesir 4, kareye tamamlama 3, sonuç 3.
> t → ∞: y → 1/2 (son değer teoremi: sY → 1/2).

? klasik
y'' + y = f(t), f(t) = 1 (0 ≤ t < π), f(t) = 0 (t ≥ π), y(0) = y'(0) = 0 problemini çözünüz.
= f = 1 − u(t − π) ⇒ (s² + 1)Y = (1 − e^{−πs})/s ⇒ Y = (1 − e^{−πs})/(s(s² + 1)). L⁻¹{1/(s(s² + 1))} = 1 − cos t ⇒ y = (1 − cos t) − (1 − cos(t − π))u(t − π). t < π: y = 1 − cos t; t ≥ π: y = 1 − cos t − 1 − cos t = −2 cos t. Puanlama: f'nin yazımı 3, Y 2, ters dönüşüm 3, parçalı sonuç 2.
> cos(t − π) = −cos t.

? klasik
y'' + 4y = δ(t − 2), y(0) = 1, y'(0) = 0 problemini çözünüz.
= s²Y − s + 4Y = e^{−2s} ⇒ Y = s/(s² + 4) + e^{−2s}/(s² + 4) ⇒ y = cos 2t + (1/2)sin(2(t − 2))u(t − 2). Puanlama: dönüşüm 3, Y 2, ters dönüşüm 4, sonuç 1.
> t = 2'de y süreklidir ama y' 1 birim sıçrar.

? klasik
y(t) = t + ∫₀ᵗ sin(t − τ)y(τ)dτ integral denklemini Laplace dönüşümüyle çözünüz ve çözümü denklemde yerine koyarak kontrol ediniz.
= Y = 1/s² + Y · 1/(s² + 1) ⇒ Y(s²/(s² + 1)) = 1/s² ⇒ Y = (s² + 1)/s⁴ = 1/s² + 1/s⁴ ⇒ y = t + t³/6. Kontrol: ∫₀ᵗ sin(t − τ)(τ + τ³/6)dτ = t³/6 (hesaplanınca) ⇒ t + t³/6 ✓. Puanlama: dönüşüm 4, Y 3, ters dönüşüm 2, kontrol 1.
> Volterra tipi integral denklemler konvolüsyonla cebirsele dönüşür.

? klasik
L⁻¹{1/(s² + 1)²} ters dönüşümünü konvolüsyon teoremiyle bulunuz.
= 1/(s² + 1)² = [1/(s² + 1)]² ⇒ sin t * sin t = ∫₀ᵗ sin τ sin(t − τ)dτ. sin a sin b = (1/2)[cos(a − b) − cos(a + b)] ⇒ (1/2)∫₀ᵗ [cos(2τ − t) − cos t]dτ = (1/2)[(1/2)sin(2τ − t)]₀ᵗ − (t/2)cos t = (1/2)(sin t) − (t/2)cos t. Sonuç: (sin t − t cos t)/2. Puanlama: konvolüsyon kurulumu 3, özdeşlik 3, integral 4.
> (1/2)[sin t − sin(−t)]/2 = sin t/2.

## zor

? coktan
my'' + ky = F₀δ(t) (sıfır başlangıç koşulları) sisteminin yanıtı hangisidir (ω = √(k/m))?
* (F₀/(mω))sin ωt
- F₀cos ωt
- F₀ sin ωt
- (F₀/k)(1 − cos ωt)
- F₀t
> Y = F₀/(ms² + k).

? coktan
y'' + 3y' + 2y = g(t) sisteminin (sıfır başlangıç koşullarıyla) birim darbe yanıtı h(t) nedir?
- e⁻ᵗ + e⁻²ᵗ
* e⁻ᵗ − e⁻²ᵗ
- e⁻²ᵗ − e⁻ᵗ
- te⁻ᵗ
- 1 − e⁻ᵗ
> H(s) = 1/((s + 1)(s + 2)).

? coktan
f(t) = sin t (0 ≤ t < π), 0 (t ≥ π) fonksiyonunun u ile yazılışı hangisidir?
- sin t · u(t − π)
- sin t − u(t − π)
* sin t − sin t · u(t − π) = sin t + sin(t − π)u(t − π)
- sin(t − π)u(t − π)
- sin t · (1 + u(t − π))
> sin(t − π) = −sin t.

? coktan
L{f(t)} için f(t) = t (0 ≤ t < 2), 2 (t ≥ 2) ise F(s) nedir?
- 1/s² − e^{−2s}/s
- 1/s² + 2e^{−2s}/s
- (1 + e^{−2s})/s²
* (1 − e^{−2s})/s²
- 2/s − 1/s²
> f = t − (t − 2)u(t − 2).

? coktan
x' = y, y' = −x, x(0) = 1, y(0) = 0 sistemi Laplace ile çözülürse X(s) nedir?
- 1/(s² + 1)
- s/(s² − 1)
- 1/s
- (s + 1)/(s² + 1)
* s/(s² + 1)
> sX − 1 = Y, sY = −X ⇒ X = s/(s² + 1).

? dy
Birim darbe yanıtı h(t) bilinen bir doğrusal sistemin, sıfır başlangıç koşulları altında herhangi bir g(t) girişine yanıtı y = h * g'dir.
= doğru
> Y = H(s)G(s) ⇒ konvolüsyon teoremi.

? klasik
y'' + 3y' + 2y = g(t) (y(0) = y'(0) = 0) sisteminin transfer fonksiyonunu ve birim darbe yanıtını bulunuz; g(t) = u(t) (birim basamak) için yanıtı konvolüsyonla hesaplayınız.
= H(s) = 1/(s² + 3s + 2) = 1/(s + 1) − 1/(s + 2) ⇒ h(t) = e⁻ᵗ − e⁻²ᵗ. Basamak yanıtı: y = ∫₀ᵗ h(τ)dτ = [−e⁻ᵗ + e⁻²ᵗ/2]₀ᵗ = −e⁻ᵗ + e⁻²ᵗ/2 + 1 − 1/2 = 1/2 − e⁻ᵗ + e⁻²ᵗ/2. Kontrol: Y = 1/(s(s + 1)(s + 2)) = (1/2)/s − 1/(s + 1) + (1/2)/(s + 2) ✓. Puanlama: H 2, h 3, konvolüsyon 3, kontrol 2.
> Basamak yanıtı darbe yanıtının integralidir.

? klasik
f(t) = t (0 ≤ t < 2), f(t) = 2 (t ≥ 2) girişiyle y' + y = f(t), y(0) = 0 problemini çözünüz.
= f = t − (t − 2)u(t − 2) ⇒ F = (1 − e^{−2s})/s². Y = (1 − e^{−2s})/(s²(s + 1)). L⁻¹{1/(s²(s + 1))} = t − 1 + e⁻ᵗ ⇒ y = (t − 1 + e⁻ᵗ) − [(t − 2) − 1 + e^{−(t−2)}]u(t − 2). t < 2: y = t − 1 + e⁻ᵗ. t ≥ 2: y = (t − 1 + e⁻ᵗ) − (t − 3 + e^{2−t}) = 2 + e⁻ᵗ(1 − e²). Puanlama: f'nin yazımı 3, Y 2, ters dönüşüm 3, parçalı sonuç 2.
> Kontrol: t → ∞ için y → 2, çünkü t ≥ 2'de giriş sabit 2'dir (y' + y = 2).

? klasik
x' = y, y' = −x, x(0) = 1, y(0) = 0 sistemini Laplace dönüşümüyle çözünüz.
= sX − 1 = Y, sY − 0 = −X. İkinciden Y = −X/s ⇒ sX − 1 = −X/s ⇒ X(s + 1/s) = 1 ⇒ X = s/(s² + 1), Y = −1/(s² + 1). x = cos t, y = −sin t. Puanlama: dönüşüm 3, cebir 4, ters dönüşüm 3.
> Sistemler 14. hafta özdeğer yöntemiyle de çözülecektir.

? klasik
Durgun bir yay-kütle sistemi (m = 1, k = 4, sönüm yok) t = 0'da 2 birimlik bir darbeyle vuruluyor ve t = π'de ikinci kez aynı darbeyle vuruluyor: y'' + 4y = 2δ(t) + 2δ(t − π). y(t)'yi bulunuz ve ikinci darbeden sonraki hareketi yorumlayınız.
= Y = (2 + 2e^{−πs})/(s² + 4) ⇒ y = sin 2t + sin(2(t − π))u(t − π) = sin 2t + sin 2t · u(t − π). t < π: y = sin 2t; t ≥ π: y = 2 sin 2t. İkinci darbe, sistem tam bir periyot (π) sonra aynı fazdayken geldiğinden genlik iki katına çıkar (yapıcı girişim). Puanlama: dönüşüm 3, ters dönüşüm 3, parçalı sonuç 2, yorum 2.
> Darbe t = π/2'de gelseydi genlik sıfırlanabilirdi.

? klasik
f(t) = sin t (0 ≤ t < π), 0 (t ≥ π) girişiyle y'' + y = f(t), y(0) = y'(0) = 0 problemini kurunuz ve Y(s)'yi bulunuz; t < π için çözümün rezonans biçiminde olduğunu gösteriniz.
= f = sin t + sin(t − π)u(t − π) ⇒ F = (1 + e^{−πs})/(s² + 1). Y = (1 + e^{−πs})/(s² + 1)². L⁻¹{1/(s² + 1)²} = (sin t − t cos t)/2 ⇒ y = (sin t − t cos t)/2 + [(sin(t − π) − (t − π)cos(t − π))/2]u(t − π). t < π: y = (sin t − t cos t)/2 (t cos t terimi: rezonans). t ≥ π: y = (sin t − t cos t)/2 + (−sin t + (t − π)cos t)/2 = −(π/2)cos t (sabit genlikli salınım). Puanlama: f'nin yazımı 3, Y 2, ters dönüşüm 3, yorum 2.
> Zorlama kesilince büyüme durur; sistem kazandığı genlikle salınmaya devam eder.

## kolay

? klasik
y'' − y' − 6y = 0, y(0) = 1, y'(0) = −1 problemini Laplace dönüşümüyle çözünüz.
= s²Y − s + 1 − (sY − 1) − 6Y = 0 ⇒ Y(s² − s − 6) = s − 2 ⇒ Y = (s − 2)/((s − 3)(s + 2)). Örtme: (3 − 2)/(3 + 2) = 1/5; (−2 − 2)/(−2 − 3) = 4/5 ⇒ y = (1/5)e³ᵗ + (4/5)e⁻²ᵗ. Kontrol: y(0) = 1, y'(0) = 3/5 − 8/5 = −1 ✓. Puanlama: dönüşüm 4, kısmi kesir 4, kontrol 2.
> y'(0) terimi dönüşümde −y'(0) olarak girer; işaretlere dikkat.

## orta

? klasik
y'' + y = t, y(0) = 1, y'(0) = −2 problemini Laplace dönüşümüyle çözünüz.
= s²Y − s + 2 + Y = 1/s² ⇒ Y = (s − 2)/(s² + 1) + 1/(s²(s² + 1)). 1/(s²(s² + 1)) = 1/s² − 1/(s² + 1) ⇒ Y = s/(s² + 1) − 3/(s² + 1) + 1/s² ⇒ y = cos t − 3 sin t + t. Puanlama: dönüşüm 3, kısmi kesir 4, sonuç 3.
> Kontrol: y(0) = 1, y'(0) = −3 + 1 = −2 ✓.

## zor

? klasik
y'' + 2y' + y = e⁻ᵗ, y(0) = y'(0) = 0 problemini Laplace dönüşümüyle çözünüz; çözümün t²e⁻ᵗ biçiminde çıkmasının nedenini açıklayınız.
= (s + 1)²Y = 1/(s + 1) ⇒ Y = 1/(s + 1)³ ⇒ y = (t²/2)e⁻ᵗ. Neden: karakteristik kök −1 çift katlıdır ve giriş e⁻ᵗ aynı köke sahiptir; Y'de (s + 1)³ paydası oluşur. Belirsiz katsayılarda bu, x² ile çarpma (çift çakışma) kuralına karşılık gelir. Puanlama: dönüşüm 3, Y 2, ters dönüşüm 3, açıklama 2.
> Laplace yönteminde çakışma kuralını ayrıca hatırlamaya gerek yoktur.
