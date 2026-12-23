# 10. Hafta: Gerilme ve Şekil Değiştirme Dönüşümleri

## kolay

? coktan
Asal düzlemlerde kayma gerilmesi nedir?
* Sıfır
- En büyük
- σ_ort'a eşit
- σ₁'e eşit
- Tanımsız
> Asal düzlemler kaymanın sıfır olduğu düzlemlerdir.

? coktan
Mohr çemberinin merkezi neresidir?
- (0, 0)
* ((σ_x + σ_y)/2, 0)
- (σ_x, τ_xy)
- (0, τ_max)
- (σ₁, 0)
> Yarıçap R = √[((σ_x − σ_y)/2)² + τ_xy²].

? coktan
En büyük düzlem içi kayma gerilmesi düzlemleri asal düzlemlerle kaç derece açı yapar?
- 30°
* 45°
- 60°
- 90°
- 0°
> Mohr çemberinde 90°, elemanda 45°.

? coktan
Tek eksenli σ çekmesindeki bir çubukta en büyük kayma gerilmesi kaçtır?
- σ
* σ/2
- 2σ
- σ/√2
- 0
> 45°'lik düzlemlerde.

? coktan
Mohr çemberinde eleman üzerindeki θ dönüşü çemberde kaç derecelik dönüşe karşılık gelir?
- θ/2
- θ
* 2θ
- 4θ
- 90° − θ
> Dönüşüm denklemleri 2θ içerir.

? dy
Eksenler döndürüldüğünde σ_x + σ_y toplamı değişmez.
= doğru
> Birinci gerilme değişmezidir.

? dy
Saf kayma hâlinde asal gerilmeler +τ ve −τ olup 45° doğrultularındadır.
= doğru
> Gevrek miller bu yüzden 45° helis boyunca kırılır.

? dy
Gerinim ölçerler kayma şekil değiştirmesini doğrudan ölçebilir.
= yanlış
> Yalnız kendi doğrultularındaki normal şekil değiştirmeyi ölçer; γ rozetten hesaplanır.

? klasik
σ_x = 80 MPa, σ_y = −40 MPa, τ_xy = 30 MPa olan düzlem gerilme hâli için asal gerilmeleri, asal doğrultuyu ve en büyük düzlem içi kayma gerilmesini bulunuz.
= σ_ort = (80 − 40)/2 = **20 MPa**. R = √(60² + 30²) ≈ **67,1 MPa**. **σ₁ ≈ 87,1 MPa**, **σ₂ ≈ −47,1 MPa**. tan 2θ_p = 2·30/(80 + 40) = 0,5 ⇒ 2θ_p ≈ 26,6° ⇒ **θ_p ≈ 13,3°** (x ekseninden saat tersine; bu doğrultuda σ₁). **τ_max = R ≈ 67,1 MPa**, θ_s = θ_p − 45° ≈ −31,7°; bu düzlemlerde σ = 20 MPa. Puanlama: σ_ort ve R 2, asal gerilmeler 2, θ_p 2, τ_max 1. {{neden: Normal gerilmelerin ortalamasıyla Mohr çemberi merkezini bul ¦ Normal gerilme farkı yarısı ve kaymayla Mohr yarıçapını bul ¦ Ortalama gerilmeye yarıçapı ekleyip çıkararak asal gerilmeleri bul ¦ Asal düzlem açısı tanjant formülünü uygula ¦ Ters tanjant alarak çift asal açıyı bul ¦ Çift açıyı ikiye bölerek asal doğrultuyu belirle ¦ Mohr yarıçapını en büyük kayma gerilmesi al, açısını bul ¦ En büyük kayma düzlemlerindeki normal gerilmenin ortalamaya eşitliğini yaz}}
> Kontrol: σ₁ + σ₂ = 40 = σ_x + σ_y.

? klasik
Mohr çemberinin nasıl çizildiğini adım adım açıklayınız.
= (1) Yatay eksen σ, düşey eksen τ olan bir koordinat sistemi kurulur (τ işaret kuralı belirtilir). (2) x yüzünü temsil eden **X(σ_x, τ_xy)** ve y yüzünü temsil eden **Y(σ_y, −τ_xy)** noktaları işaretlenir. (3) XY doğrusu çizilir; σ eksenini kestiği nokta **merkez C = (σ_ort, 0)**, CX uzunluğu **yarıçap R**'dir. (4) Çember çizilir. (5) Çemberin σ eksenini kestiği noktalar **σ₁** ve **σ₂**; en üst ve en alt noktalar **±τ_max**. (6) Elemanda θ açısıyla döndürülmüş yüz, çemberde X'ten **2θ** döndürülerek bulunur; asal doğrultu açısı 2θ_p, CX ile σ ekseni arasındaki açıdır. Puanlama: noktalar 2, merkez ve yarıçap 2, asal/kayma değerleri 2, 2θ kuralı 1.
> Çember, dönüşüm denklemlerinin geometrik ifadesidir.

? klasik
Asal gerilme ve en büyük kayma gerilmesi kavramlarının mühendislik önemini, sünek ve gevrek malzemelerin kırılma biçimleriyle ilişkilendirerek açıklayınız.
= Malzeme, seçtiğimiz eksenlere göre değil, **en elverişsiz doğrultudaki** gerilmeye göre hasar görür. **Gevrek malzemeler** (dökme demir, tebeşir, beton) en büyük **çekme asal gerilmesine** dik düzlemde kırılır: çekmede kesite dik, burulmada σ₁'e dik ⇒ **45° helis**. **Sünek malzemeler** (çelik, alüminyum) **kayma** ile akar: çekme çubuğunda en büyük kaymanın oluştuğu **45° düzlemlerde** kayma bantları (Lüders çizgileri), burulmada kesit düzleminde kopma. Bu yüzden tasarımda asal gerilmeler ve τ_max hesaplanıp akma kriterleriyle (Tresca, von Mises; 11. hafta) karşılaştırılır. Puanlama: genel fikir 2, gevrek 2, sünek 2, kriter bağlantısı 1.
> Betonarme kirişlerdeki eğik çatlaklar da asal çekme doğrultusundadır.

? klasik
45° rozeti oluşturan üç gerinim ölçerin okumalarından ε_x, ε_y ve γ_xy'nin nasıl bulunduğunu gösteriniz.
= Genel bağıntı: ε_θ = ε_x cos²θ + ε_y sin²θ + γ_xy sin θ cos θ. a (θ = 0°): **ε_a = ε_x**. c (θ = 90°): **ε_c = ε_y**. b (θ = 45°): ε_b = ε_x/2 + ε_y/2 + γ_xy/2 ⇒ **γ_xy = 2ε_b − ε_a − ε_c**. Ardından asal şekil değiştirmeler ε_1,2 = (ε_x + ε_y)/2 ± √[((ε_x − ε_y)/2)² + (γ_xy/2)²] ve asal doğrultu tan 2θ_p = γ_xy/(ε_x − ε_y) hesaplanır; gerilmeye Hooke yasasıyla geçilir. Puanlama: genel bağıntı 2, üç denklem 3, sonraki adımlar 2. {{neden: Genel şekil değiştirme dönüşümünde rozet açılarını sırayla yerine koy ¦ Orta ölçer denkleminden kayma şekil değiştirmesini yalnız bırak}}
> Üç bilinmeyen için üç ölçüm yeterlidir.

## orta

? coktan
σ_x = 80, σ_y = −40, τ_xy = 30 MPa için θ = 30° döndürülmüş eksende σ_x′ yaklaşık kaçtır?
- 50 MPa
- 63 MPa
* 76 MPa
- 87 MPa
- 20 MPa
> 20 + 60·cos 60° + 30·sin 60°.

? coktan
σ_x = 80, σ_y = 30 MPa (asal), σ_z = 0 olan düzlem gerilmede mutlak en büyük kayma gerilmesi kaçtır?
- 25 MPa
* 40 MPa
- 55 MPa
- 15 MPa
- 80 MPa
> (σ_maks − σ_min)/2 = (80 − 0)/2. {{neden: Üç asal gerilmenin en büyüğü ile en küçüğünün farkının yarısını al}}

? coktan
45° rozette ε_a = 500μ, ε_b = 300μ, ε_c = −100μ ise γ_xy kaçtır?
- 0
* 200μ
- 400μ
- 600μ
- −200μ
> 2·300 − 500 + 100.

? coktan
40 mm çaplı mil 500 N·m burulma momenti taşıyor. En büyük asal çekme gerilmesi yaklaşık kaçtır?
- 20 MPa
* 39,8 MPa
- 56 MPa
- 79,6 MPa
- 0
> Saf kayma: σ₁ = τ = 16T/(πd³).

? dy
Mohr çemberinin yarıçapı en büyük düzlem içi kayma gerilmesine eşittir.
= doğru
> τ_max = R. {{neden: En büyük düzlem içi kayma gerilmesini yarıçapa eşitle}}

? dy
İki asal gerilme aynı işaretliyse mutlak en büyük kayma gerilmesi düzlem içi en büyük kaymaya eşittir.
= yanlış
> Bu durumda σ₃ = 0 hesaba katılınca daha büyük bir değer çıkar.

? klasik
σ_x = 80 MPa, σ_y = −40 MPa, τ_xy = 30 MPa olan bir elemanı 30° saat tersine döndürerek yeni yüzlerdeki gerilmeleri bulunuz; sonucu Mohr çemberiyle kontrol ediniz.
= σ_ort = 20, (σ_x − σ_y)/2 = 60, 2θ = 60°. σ_x′ = 20 + 60·0,5 + 30·0,866 ≈ **76,0 MPa**. σ_y′ = 40 − 76,0 ≈ **−36,0 MPa**. τ_x′y′ = −60·0,866 + 30·0,5 ≈ **−37,0 MPa**. Mohr kontrolü: döndürülmüş nokta da merkezi (20, 0), yarıçapı R = 67,1 olan çember üzerinde olmalıdır: (σ_x′ − 20)² + τ_x′y′² = 56² + 37² ≈ 67,1² ✓. Puanlama: σ_x′ 2, σ_y′ 2, τ_x′y′ 2, kontrol 1. {{neden: Ortalama gerilme, yarı fark ve çift dönüş açısını belirle ¦ Gerilme dönüşüm formülüyle yeni x eksenindeki normal gerilmeyi bul ¦ Normal gerilmeler toplamının değişmezliğinden yeni y gerilmesini bul ¦ Kayma gerilmesi dönüşüm formülüyle yeni kayma gerilmesini bul}}
> Döndürülmüş noktalar her zaman aynı çember üzerindedir.

? klasik
σ_x = 50 MPa, σ_y = 10 MPa, τ_xy = −40 MPa için asal gerilmeleri, asal doğrultuyu ve τ_max'ı bulunuz. Mutlak en büyük kayma gerilmesi nedir?
= σ_ort = 30; R = √(20² + 40²) ≈ **44,7 MPa**. **σ₁ ≈ 74,7**, **σ₂ ≈ −14,7 MPa**. tan 2θ_p = 2(−40)/(50 − 10) = −2 ⇒ 2θ_p ≈ −63,4° ⇒ **θ_p ≈ −31,7°** (saat yönünde; σ₁ doğrultusu, çünkü σ_x > σ_y ve 2θ_p ilk çeyrekten saat yönünde). τ_max (düzlem içi) = **44,7 MPa**. σ₃ = 0 ve σ₁, σ₂ ters işaretli olduğundan **mutlak τ_max = 44,7 MPa** (aynı). Puanlama: R 2, asal 2, θ_p 2, mutlak 1. {{neden: Normal gerilmelerin ortalamasıyla Mohr çemberi merkezini bul ¦ Normal gerilme farkı yarısı ve kaymayla Mohr yarıçapını bul ¦ Merkeze yarıçapı ekleyip çıkararak asal gerilmeleri bul ¦ Asal düzlem açısı tanjant formülünü uygula ¦ Ters tanjant alarak çift asal açıyı bul ¦ }}
> Kontrol: θ = −31,7°'de σ_x′ ≈ 74,7 çıkar.

? klasik
Düzlem şekil değiştirme ε_x = 400×10⁻⁶, ε_y = −100×10⁻⁶, γ_xy = 300×10⁻⁶ ile veriliyor. Asal şekil değiştirmeleri, asal doğrultuyu ve en büyük düzlem içi kayma şekil değiştirmesini bulunuz.
= ε_ort = 150μ; R = √(250² + 150²) ≈ 291,5μ. **ε₁ ≈ 441,5μ**, **ε₂ ≈ −141,5μ**. tan 2θ_p = γ_xy/(ε_x − ε_y) = 300/500 = 0,6 ⇒ **θ_p ≈ 15,5°**. **γ_max = 2R ≈ 583μ**. Puanlama: ε_ort ve R 2, asal 2, θ_p 2, γ_max 1. {{neden: Normal şekil değiştirmelerin ortalamasıyla Mohr merkezini bul ¦ Yarı fark ve yarı kayma şekil değiştirmesiyle yarıçapı bul ¦ Ortalamaya yarıçapı ekleyip çıkararak asal şekil değiştirmeleri bul ¦ Asal doğrultu için şekil değiştirme tanjant formülünü uygula ¦ Ters tanjant alıp ikiye bölerek asal açıyı bul ¦ En büyük kayma şekil değiştirmesi için yarıçapı ikiyle çarp}}
> Dikkat: Mohr çemberinde düşey eksen γ/2'dir.

? klasik
Çelik bir parçaya (E = 200 GPa, ν = 0,3) yapıştırılan 45° rozet ε_a = 500μ, ε_b = 300μ, ε_c = −100μ okuyor. Asal şekil değiştirmeleri ve asal gerilmeleri bulunuz.
= ε_x = 500μ, ε_y = −100μ, γ_xy = 2·300 − 500 + 100 = **200μ**. ε_ort = 200μ; R = √(300² + 100²) ≈ 316,2μ ⇒ **ε₁ ≈ 516μ**, **ε₂ ≈ −116μ**; θ_p = ½·arctan(200/600) ≈ 9,2°. Gerilmeler: E/(1 − ν²) = 219 780 MPa. σ₁ = 219 780(516,2 − 0,3·116,2)×10⁻⁶ ≈ **105,8 MPa**; σ₂ = 219 780(−116,2 + 0,3·516,2)×10⁻⁶ ≈ **8,5 MPa**. Puanlama: γ_xy 1, asal ε 2, θ_p 1, Hooke 3. {{neden: Rozet okumalarından dik bileşenleri ve kayma şekil değiştirmesini bul ¦ Normal şekil değiştirmelerin ortalamasını belirle ¦ Şekil değiştirme Mohr çemberinin yarıçapını bul ¦ Ortalamaya yarıçapı ekleyip çıkararak asal şekil değiştirmeleri bul ¦ Tanjant formülünden asal doğrultu açısını bul ¦ Düzlem gerilme Hooke yasasındaki ortak katsayıyı bul ¦ Düzlem gerilme Hooke yasasıyla birinci asal gerilmeyi bul ¦ Düzlem gerilme Hooke yasasıyla ikinci asal gerilmeyi bul}}
> ε₂ negatif olsa da σ₂ pozitiftir; Poisson etkisini unutmayın.

? klasik
Bir çekme çubuğu 100 MPa eksenel gerilme taşıyor ve eksene 30° eğik bir kaynak dikişi içeriyor (dikişin normali eksenle 60° yapar). Dikiş düzlemindeki normal ve kayma gerilmelerini bulunuz.
= Dikiş normali için θ = 60°: σ_n = σ cos²θ = 100·0,25 = **25 MPa**; τ = σ sin θ cos θ = 100·0,866·0,5 ≈ **43,3 MPa** (dönüşüm denklemleriyle: σ_x′ = 50 + 50 cos 120° = 25; |τ_x′y′| = 50 sin 120° ≈ 43,3). Kaynak dikişi bu iki gerilmeye göre kontrol edilir. Puanlama: θ belirleme 2, σ_n 2, τ 2, yorum 1. {{neden: Tek eksenli gerilmede eğik düzlem normal gerilmesi formülünü uygula ¦ Tek eksenli gerilmede eğik düzlem kayma gerilmesi formülünü uygula}}
> Dikiş eksene dik olsaydı σ_n = 100, τ = 0 olurdu.

? klasik
σ_x = −60 MPa, σ_y = 20 MPa, τ_xy = −30 MPa için Mohr çemberini kullanarak asal gerilmeleri, τ_max'ı ve asal doğrultuları bulunuz.
= Merkez C = (−20, 0); R = √(40² + 30²) = **50 MPa**. **σ₁ = −20 + 50 = 30 MPa**, **σ₂ = −20 − 50 = −70 MPa**, **τ_max = 50 MPa**. tan 2θ_p = 2(−30)/(−60 − 20) = 0,75 ⇒ 2θ_p ≈ 36,9° ⇒ θ_p ≈ 18,4°; bu doğrultuda σ_x′ = −20 − 40·0,8 − 30·0,6 = **−70 MPa = σ₂**. σ₁ doğrultusu buna dik: **θ ≈ 108,4° (veya −71,6°)**. Puanlama: C ve R 2, σ₁, σ₂ 2, τ_max 1, doğrultuların eşleştirilmesi 2. {{neden: Normal gerilmelerin ortalamasıyla Mohr çemberi merkezini bul ¦ Normal gerilme farkı yarısı ve kaymayla Mohr yarıçapını bul ¦ Merkeze yarıçapı ekleyip çıkararak asal gerilmeleri ve kaymayı bul ¦ Asal düzlem açısı tanjant formülünü uygula ¦ Ters tanjant alarak çift asal açıyı bul ¦ Çift açıyı ikiye bölerek asal doğrultu açısını bul ¦ Dönüşüm formülüyle bu doğrultudaki asal gerilmeyi ve dik doğrultuyu belirle}}
> tan 2θ_p'nin verdiği açının hangi asal gerilmeye ait olduğu yerine koyarak kontrol edilmelidir.

## zor

? coktan
60° (delta) rozette ε_a = 400μ (0°), ε_b = 100μ (60°), ε_c = −200μ (120°) ise ε_y kaçtır?
- 100μ
- −100μ
* −200μ
- 200μ
- 0
> ε_y = (2ε_b + 2ε_c − ε_a)/3 = (200 − 400 − 400)/3. {{neden: Delta rozet dönüşüm bağıntısında ölçülen şekil değiştirmeleri yerine koy}}

? coktan
Hangi gerilme hâlinin Mohr çemberi tek bir noktaya dönüşür?
- Saf kayma
- Tek eksenli çekme
* Eşit iki eksenli çekme (σ_x = σ_y, τ = 0) — hidrostatik düzlem hâli
- Saf eğilme
- Burulma
> R = 0; her doğrultu asal doğrultudur.

? coktan
Gerinim ölçer okumalarından gerilme hesaplanırken düzlem gerilmede hangi bağıntı kullanılır?
- σ = Eε
* σ₁ = E(ε₁ + νε₂)/(1 − ν²)
- σ₁ = E(ε₁ − νε₂)
- σ₁ = Gγ
- σ₁ = E ε₁/(1 + ν)
> Genelleştirilmiş Hooke yasası (σ₃ = 0).

? klasik
Dönüşüm denklemlerinden yola çıkarak asal doğrultuları (tan 2θ_p) ve asal gerilmeleri türetiniz; asal düzlemlerde kayma gerilmesinin sıfır olduğunu gösteriniz.
= σ_x′(θ) = σ_ort + ((σ_x − σ_y)/2)cos 2θ + τ_xy sin 2θ. Uç değer için dσ_x′/dθ = −(σ_x − σ_y) sin 2θ + 2τ_xy cos 2θ = 0 ⇒ **tan 2θ_p = 2τ_xy/(σ_x − σ_y)**. Bu ifade tam olarak **2τ_x′y′ = 0** koşuludur (τ_x′y′ = −((σ_x − σ_y)/2)sin 2θ + τ_xy cos 2θ) ⇒ asal düzlemlerde kayma sıfırdır. cos 2θ_p = ±((σ_x − σ_y)/2)/R, sin 2θ_p = ±τ_xy/R yerine konursa **σ_1,2 = σ_ort ± R**, R = √[((σ_x − σ_y)/2)² + τ_xy²]. Puanlama: türev 2, tan 2θ_p 1, kayma sıfır 2, σ_1,2 2. {{neden: Normal gerilme dönüşüm denklemini yaz ¦ Uç değer için θ değişkenine göre türev alıp sıfıra eşitle ¦ Sinüs ve kosinüs terimlerini oranlayarak tan 2θ_p ifadesini çek ¦ Türev ifadesinin kayma gerilmesi dönüşüm denkleminin iki katı olduğunu gör ¦ Türev sıfır olduğundan asal düzlemlerde kayma gerilmesinin sıfır olduğunu çıkar ¦ Asal açı trigonometrik değerlerini dönüşüm denkleminde yerine koyarak σ_1,2 elde et}}
> Aynı yöntem dτ/dθ = 0 ile τ_max'ı verir.

? klasik
Delta rozet (0°, 60°, 120°) okumaları ε_a = 400μ, ε_b = 100μ, ε_c = −200μ'dir. ε_x, ε_y, γ_xy ve asal şekil değiştirmeleri bulunuz.
= ε_θ = ε_x cos²θ + ε_y sin²θ + γ_xy sin θ cos θ. θ = 0: **ε_x = 400μ**. θ = 60°: 100 = 0,25ε_x + 0,75ε_y + 0,433γ; θ = 120°: −200 = 0,25ε_x + 0,75ε_y − 0,433γ. Toplam: −100 = 0,5·400 + 1,5ε_y ⇒ **ε_y = −200μ**. Fark: 300 = 0,866γ ⇒ **γ_xy ≈ 346,4μ**. ε_ort = 100μ; R = √(300² + 173,2²) ≈ 346,4μ ⇒ **ε₁ ≈ 446μ**, **ε₂ ≈ −246μ**. Puanlama: denklemler 2, ε_y 2, γ_xy 1, asal 2. {{neden: Rozet dönüşüm denkleminde sıfır derece için ε_x değerini doğrudan oku ¦ Altmış derece açısı ve okunan değerle ikinci denklemi kur ¦ Yüz yirmi derece açısı ve okunan değerle üçüncü denklemi kur ¦ İkinci ve üçüncü denklemleri taraf tarafa toplayarak γ terimini yok et ¦ Toplam denkleminden ε_y bilinmeyenini çek ¦ İkinci denklemden üçüncü denklemi çıkararak ε_x ve ε_y terimlerini yok et ¦ Fark denkleminden γ_xy kayma şekil değiştirmesini çek ¦ ε_x ve ε_y değerlerinin aritmetik ortalamasını al ¦ Mohr çemberi yarıçapı R değerini şekil değiştirme bileşenlerinden belirle ¦ Ortalama değere R ekleyip çıkararak asal şekil değiştirmeleri elde et}}
> Formül kontrolü: ε_y = (2ε_b + 2ε_c − ε_a)/3 = −200μ ✓. {{neden: Delta rozet için hazır ε_y bağıntısıyla önceki sonucu doğrula}}

? klasik
İki eksenli çekmede (σ₁ = 80 MPa, σ₂ = 30 MPa, σ₃ = 0) düzlem içi ve mutlak en büyük kayma gerilmelerini bulunuz; hangi düzlemlerde oluştuklarını açıklayınız. Basınçlı kaplar açısından önemini belirtiniz.
= Düzlem içi: τ = (σ₁ − σ₂)/2 = **25 MPa**, 1–2 düzleminde asal eksenlere 45°. Üç Mohr çemberi çizilir: (σ₁, σ₂), (σ₂, σ₃), (σ₁, σ₃). En büyüğü σ₁–σ₃ çemberidir: **τ_mutlak = (80 − 0)/2 = 40 MPa**, 1 ve 3 eksenlerini içeren düzlemde, bu eksenlere 45° eğik (yani levha **kalınlığı boyunca** eğik düzlemler). İnce cidarlı basınçlı kaplarda iki asal gerilme de çekmedir; düzlem içi hesap kaymayı **küçük tahmin eder**, akma kontrolü mutlak değerle yapılmalıdır. Puanlama: düzlem içi 2, mutlak 2, düzlem açıklaması 2, basınçlı kap 1.
> Tresca kriteri doğrudan τ_mutlak kullanır.

? klasik
Bir milde (d = 40 mm) 500 N·m burulma momenti ve 50 kN eksenel çekme kuvveti birlikte etkiyor. Yüzeydeki bir noktada asal gerilmeleri ve en büyük kayma gerilmesini bulunuz.
= τ = 16T/(πd³) = 16·500 000/(π·64 000) ≈ **39,8 MPa**. σ = P/A = 50 000/(π·400) ≈ **39,8 MPa** (A = 1256,6 mm²). σ_x = 39,8, σ_y = 0, τ_xy = 39,8. σ_ort = 19,9; R = √(19,9² + 39,8²) ≈ **44,5 MPa**. **σ₁ ≈ 64,4 MPa**, **σ₂ ≈ −24,6 MPa**, **τ_max ≈ 44,5 MPa**; tan 2θ_p = 2·39,8/39,8 = 2 ⇒ θ_p ≈ 31,7°. Puanlama: τ 2, σ 1, R 2, sonuçlar 2. {{neden: Dolu dairesel milde burulma kayma gerilmesi formülünü uygula ¦ Eksenel kuvveti kesit alanına bölerek normal gerilmeyi bul ¦ Yüzeydeki düzlem gerilme bileşenlerini eksen takımına yerleştir ¦ σ_x ve σ_y değerlerinin ortalamasını al ¦ Mohr çemberi yarıçapı R değerini gerilme bileşenlerinden bul ¦ Ortalama gerilmeye R ekleyip çıkararak asal gerilmeleri ve τ_max değerini yaz ¦ Asal doğrultu açısı için tan 2θ_p bağıntısını kullan ¦ Arktanjant alıp ikiye bölerek θ_p açısını bul}}
> Birleşik yüklemeler 11. haftada ayrıntılı işlenir.

? klasik
Bir noktada iki farklı eksen takımında gerilmeler ölçülmüştür. Birinci takımda σ_x = 80, σ_y = −40 MPa'dır. İkinci takımda σ_x′ = 76 ve σ_y′ = −36 MPa ölçülmüştür. Ölçümler tutarlı mıdır? τ_xy = 30 MPa ise ikinci takımdaki kayma gerilmesinin büyüklüğünü bulunuz.
= Değişmez: σ_x + σ_y = 40 ve σ_x′ + σ_y′ = 40 ⇒ **tutarlı** ✓. İkinci değişmez: σ_xσ_y − τ_xy² = σ_x′σ_y′ − τ_x′y′² ⇒ 80·(−40) − 900 = −4100 = 76·(−36) − τ′² = −2736 − τ′² ⇒ τ′² = 1364 ⇒ **|τ_x′y′| ≈ 36,9 MPa** (θ = 30° dönüşümle bulunan −37,0 MPa ile uyumlu). Puanlama: birinci değişmez 2, ikinci değişmez 3, sonuç 2. {{neden: Birinci gerilme değişmezini iki eksen takımında karşılaştır ¦ Toplamlar eşit çıktığı için ölçümlerin tutarlı olduğunu doğrula ¦ İkinci gerilme değişmezinin iki eksen takımında eşitliğini yaz ¦ Verilen gerilme bileşenlerini ikinci değişmez eşitliğinde yerine koy ¦ Denklemden ikinci takımdaki kayma gerilmesinin karesini çek ¦ Karekök alarak kayma gerilmesinin büyüklüğünü elde et}}
> Değişmezler ölçüm hatalarını yakalamanın kolay yoludur.

? klasik
Kalınlığı küçük bir çelik levhada (E = 200 GPa, ν = 0,3) σ_x = 100 MPa, σ_y = 50 MPa, τ_xy = 0 gerilmeleri vardır. Levha düzlemindeki x, y ve 45° doğrultularındaki şekil değiştirmeleri ve kalınlık şekil değiştirmesini bulunuz.
= Hooke: ε_x = (σ_x − νσ_y)/E = (100 − 15)/200 000 = **425μ**; ε_y = (50 − 30)/200 000 = **100μ**; ε_z = −ν(σ_x + σ_y)/E = −0,3·150/200 000 = **−225μ**; γ_xy = 0. 45° doğrultusu: ε_45 = (ε_x + ε_y)/2 + ((ε_x − ε_y)/2)cos 90° + 0 = **262,5μ**. Puanlama: ε_x 2, ε_y 2, ε_z 2, ε_45 1. {{neden: Düzlem gerilme Hooke yasasıyla x doğrultusu şekil değiştirmesini bul ¦ Düzlem gerilme Hooke yasasıyla y doğrultusu şekil değiştirmesini bul ¦ Poisson etkisiyle kalınlık doğrultusundaki ε_z şekil değiştirmesini bul ¦ Kayma gerilmesi sıfır olduğundan γ_xy değerinin sıfır olduğunu yaz ¦ Şekil değiştirme dönüşüm denkleminde kırk beş dereceyi yerine koy}}
> Kalınlık azalması ölçülerek de gerilmeler tahmin edilebilir.

? klasik
Bir kirişin gövdesindeki bir noktada eğilmeden σ_x = −40 MPa ve kaymadan τ_xy = 15 MPa vardır (σ_y = 0). Asal gerilmeleri ve en büyük kayma gerilmesini bulunuz; sonucu yorumlayınız.
= σ_ort = −20 MPa; R = √(20² + 15²) = **25 MPa**. **σ₁ = −20 + 25 = 5 MPa** (çekme), **σ₂ = −20 − 25 = −45 MPa**, **τ_max = 25 MPa**. tan 2θ_p = 2·15/(−40) = −0,75. Yorum: noktada yalnız basma eğilme gerilmesi olsa da kayma nedeniyle eğik bir doğrultuda **küçük bir asal çekme** oluşur; betonarme kirişlerde mesnet yakınındaki **eğik (kesme) çatlakları** bu asal çekmeden kaynaklanır. Puanlama: σ_ort ve R 2, asal 2, τ_max 1, yorum 2. {{neden: σ_x ve σ_y değerlerinin aritmetik ortalamasını al ¦ Mohr çemberi yarıçapı R değerini gerilme bileşenlerinden bul ¦ Ortalama gerilmeye R ekleyip çıkararak asal gerilmeleri ve τ_max değerini yaz ¦ Asal düzlem açısı için tan 2θ_p bağıntısını kullan}}
> Kayma gerilmesi, kesitte hiç çekme olmasa bile asal çekme üretir.

? klasik
σ_x = 60 MPa, σ_y = 120 MPa, τ_xy = 0 olan bir eleman 45° döndürülüyor. Yeni yüzlerdeki gerilmeleri bulunuz ve Mohr çemberi üzerinde gösteriniz.
= σ_ort = 90, (σ_x − σ_y)/2 = −30, 2θ = 90°. σ_x′ = 90 + (−30)·0 + 0 = **90 MPa**; σ_y′ = **90 MPa**; τ_x′y′ = −(−30)·1 + 0 = **30 MPa**. Mohr çemberi: merkez (90, 0), R = 30; X(60, 0) ve Y(120, 0) yatay çapın uçlarıdır (asal noktalar). 90° döndürülünce çemberin en üst/en alt noktası, yani **τ_max = 30 MPa** ve σ = σ_ort = 90 MPa elde edilir. Puanlama: σ_x′, σ_y′ 2, τ_x′y′ 2, Mohr gösterimi 3. {{neden: Dönüşüm denklemi için ortalama gerilme, yarı fark ve çift açıyı belirle ¦ Normal gerilme dönüşüm denkleminde verilen değerleri yerine koy ¦ Birinci değişmezden veya dönüşümden σ_y′ gerilmesini yaz ¦ Kayma gerilmesi dönüşüm denkleminde verilen değerleri yerine koy}}
> Asal eksenlerden 45° döndürmek her zaman τ_max düzlemlerini verir.

? klasik
Gerilme dönüşümünde birinci ve ikinci değişmezleri yazınız. Bu değişmezlerin asal gerilmelerle ilişkisini gösteriniz.
= **I₁ = σ_x + σ_y** ve **I₂ = σ_xσ_y − τ_xy²** her eksen takımında aynı kalır. Asal eksenlerde τ = 0 olduğundan **I₁ = σ₁ + σ₂**, **I₂ = σ₁σ₂**. Dolayısıyla asal gerilmeler **σ² − I₁σ + I₂ = 0** denkleminin kökleridir: σ = I₁/2 ± √(I₁²/4 − I₂) = σ_ort ± √[((σ_x − σ_y)/2)² + τ_xy²] — Mohr çemberinin verdiği sonuçla aynı. Bu ilişki, ölçümlerin tutarlılık kontrolünde ve üç boyutlu gerilme hâlinde (özdeğer problemi) kullanılır. Puanlama: değişmezler 2, asal ilişki 2, karakteristik denklem 2, kullanım 1. {{neden: Eksen dönüşümünde değişmeyen I₁ ve I₂ gerilme değişmezlerini tanımla ¦ Asal düzlemlerde kayma sıfır olduğundan değişmezleri asal gerilmeler cinsinden yaz}}
> Üç boyutta üç değişmez vardır.

? klasik
Bir çelik levhaya (E = 200 GPa, ν = 0,3) x ve y doğrultularında gerinim ölçer yapıştırılmıştır; ε_x = 600μ, ε_y = −200μ okunuyor. Bu eksenlerde kayma olmadığını bildiğimize göre σ_x ve σ_y gerilmelerini, en büyük kayma gerilmesini bulunuz.
= Düzlem gerilme Hooke: σ_x = E(ε_x + νε_y)/(1 − ν²) = 200 000·(600 − 60)×10⁻⁶/0,91 ≈ **118,7 MPa**; σ_y = E(ε_y + νε_x)/(1 − ν²) = 200 000·(−200 + 180)×10⁻⁶/0,91 ≈ **−4,4 MPa**. τ_xy = 0 olduğundan bunlar asal gerilmelerdir. τ_max = (118,7 + 4,4)/2 ≈ **61,5 MPa**. Kontrol: G = E/(2(1 + ν)) ≈ 76,9 GPa; γ_max = ε₁ − ε₂ = 800μ ⇒ τ_max = Gγ_max ≈ 61,5 MPa ✓. Puanlama: σ_x 2, σ_y 2, τ_max 2, kontrol 1. {{neden: Düzlem gerilme ters Hooke bağıntısıyla σ_x gerilmesini bul ¦ Düzlem gerilme ters Hooke bağıntısıyla σ_y gerilmesini bul ¦ Kayma gerilmesi olmadığı için σ_x ve σ_y değerlerinin asal olduğunu belirt ¦ Asal gerilmelerin yarı farkıyla düzlem içi τ_max değerini bul ¦ Elastisite modülü ve Poisson oranından kayma modülü G değerini bul ¦ Asal şekil değiştirmelerin farkıyla en büyük kayma şekil değiştirmesini bul ¦ Kayma Hooke yasasıyla τ_max değerini doğrulayarak kontrol et}}
> ε_y negatif olsa da σ_y yalnızca küçük bir basmadır.
