# Eğilmenin Özel Durumları

Eğilme formülü σ = My/I; homojen, simetrik ve yalnız momentle yüklenen kirişler için geçerliydi. Bu hafta formülü
**iki malzemeli kirişlere**, **betonarmeye**, **eksenel kuvvet + moment** birleşimine, **eğik eğilmeye** ve
**eğri çubuklara** genişletiyoruz.

## 1. Kompozit kirişler ve dönüştürülmüş kesit

Farklı malzemeler (ahşap + çelik levha, alüminyum + çelik) birbirine kayma olmadan bağlıysa düzlem kesit varsayımı
geçerlidir: **ε yine doğrusal**, ama σ = Eε olduğundan gerilme her malzemede farklı eğimlidir.

**Dönüştürülmüş kesit yöntemi:**
1. Bir referans malzeme seç (E₁). Oran **n = E₂/E₁**.
2. İkinci malzemenin **genişliğini n ile çarp** (yükseklik değişmez). Artık kesit tek malzemeli gibidir.
3. Dönüştürülmüş kesitin ağırlık merkezi (tarafsız eksen) ve I'sı bulunur.
4. σ₁ = −My/I (referans malzemede); **σ₂ = −n·My/I** (dönüştürülen malzemede). {{neden:  ¦ Eğilme formülünü dönüştürülen malzeme için modüler oran n ile çarp}}

Örnek: 100 × 200 mm ahşap (E = 10 GPa) altına 100 × 10 mm çelik levha (E = 200 GPa), n = 20. Çelik levha 2000 mm
genişliğinde ahşaba dönüşür. Alttan ȳ = 57,5 mm, I = 1,771×10⁸ mm⁴. M = 20 kN·m için ahşap üst lifi ≈ **17,2 MPa**
basma, çelik alt lifi ≈ **129,9 MPa** çekme. Levhasız ahşapta aynı momentle uç gerilme 30 MPa'dır. {{neden:  ¦ Dönüştürülmüş kesitin ağırlık merkezi ve paralel eksenle atalet momentini bul}}

## 2. Betonarme kirişe giriş

Beton çekmede çatlar; çekmeyi **donatı çeliği** taşır. Elastik (çatlamış kesit) analizde:
- Tarafsız eksenin altındaki beton yok sayılır; çelik alanı **nA_s** betona dönüştürülür (n = E_s/E_c ≈ 8).
- Tarafsız eksen derinliği x: **b·x²/2 = n·A_s·(d − x)** (d: faydalı yükseklik, üst liften donatı merkezine).
- I = bx³/3 + nA_s(d − x)²; σ_beton = Mx/I, σ_çelik = n·M(d − x)/I. {{neden: Çatlamış kesitte basınç betonu ve dönüştürülmüş donatının ataletini topla ¦ Eğilme formülünü basınç lifine ve modüler oranla donatıya uygula}}

Örnek: b = 300, d = 500, A_s = 1500 mm², n = 8 ⇒ x ≈ 164 mm, I ≈ 1,796×10⁹ mm⁴; M = 100 kN·m ⇒ beton ≈ 9,1 MPa,
çelik ≈ 150 MPa. {{neden:  ¦ Tarafsız eksen denkleminden x değerini ve çatlamış atalet momentini bul ¦  ¦ Momenti beton ve çelik eğilme gerilmesi formüllerine yerleştir}}

## 3. Eksantrik eksenel yükleme

Ağırlık merkezinden e kadar kaçık uygulanan P, **merkezi P + M = Pe** momentine eşdeğerdir:

**σ = P/A ± M c/I = P/A ± Pe/S** {{neden: Eksenel yük ile eksantrikliğin oluşturduğu eğilme gerilmesini süperpoze et}}

- Tarafsız eksen artık ağırlık merkezinden geçmez (P/A kadar kayar).
- Örnek: 100 × 200 mm kolon, P = 100 kN basma, e = 30 mm (200'lük doğrultuda): σ = −5 ∓ 4,5 ⇒ **−9,5 ve −0,5 MPa**. {{neden: Eksenel basma gerilmesi ile eksantrik eğilme gerilmesini ayrı ayrı yaz ¦ İki uç lif için terimleri toplayıp çıkar}}
- **Çekirdek (kern)**: kesitte hiç çekme oluşmaması için yükün kalması gereken bölge. Dikdörtgende **e ≤ h/6**
  (orta üçte bir kuralı), dairede **e ≤ d/8**. Duvarlar, beton ve taş kolonlar için önemlidir.
- İki eksenli eksantriklik: σ = −P/A ± Pe_y/S_z ± Pe_z/S_y; dört köşe ayrı ayrı kontrol edilir.

## 4. Eğik (simetrik olmayan) eğilme

Moment vektörü kesitin asal eksenlerinden biriyle çakışmıyorsa M, asal eksenlere ayrılır:

**σ = −M_z·y/I_z + M_y·z/I_y** {{neden: İki asal eksendeki eğilme gerilmelerini süperpoze et}}

- θ açısı M ile z ekseni arasındaysa M_z = M cos θ, M_y = M sin θ.
- Tarafsız eksen açısı: **tan φ = (I_z/I_y)·tan θ** — genellikle **moment doğrultusuyla çakışmaz**; I_z ≠ I_y ise φ ≠ θ.
- Örnek: 100 × 200 mm kesit, M = 20 kN·m, θ = 30° ⇒ M_z ≈ 17,32, M_y = 10 kN·m; en büyük gerilme köşede ≈ **56 MPa** {{neden:  ¦ Momenti kosinüs ve sinüs ile asal eksen bileşenlerine ayır}}
  (θ = 0 olsaydı 30 MPa). Tarafsız eksen φ ≈ 66,6°. {{neden:  ¦ Eğik eğilmede tarafsız eksen açısını tan φ bağıntısından bul}}
- Dikdörtgende küçük bir yük açısı bile, zayıf eksen I'sı küçük olduğundan gerilmeyi çok artırır.

## 5. Eğri çubuklar (giriş)

Eğrilik yarıçapı kesit boyutuna göre küçükse (kancalar, zincir halkaları) gerilme dağılımı **doğrusal değil,
hiperboliktir** ve tarafsız eksen ağırlık merkezinden **eğrilik merkezine doğru** kayar.
- Dikdörtgen kesit için tarafsız eksen yarıçapı: **R = h / ln(r_o/r_i)**; e = r̄ − R. {{neden:  ¦ Ağırlık merkezi ile tarafsız eksen arasındaki dışmerkezliği yaz}}
- Gerilme: **σ = M(R − r)/(A·e·r)**.
- Örnek: b = 20, h = 50, r_i = 100, r_o = 150 mm, M = 1 kN·m ⇒ R ≈ 123,3 mm, iç lifte ≈ **138 MPa**, dış lifte ≈ **106 MPa** {{neden:  ¦ Dikdörtgen kesit için R ve eğri çubuk gerilme formülünü uygula}}
  (ters işaretli); düz kiriş formülü her iki yüzde 120 MPa verir. **İç lif en kritik yerdir.**
- r̄/h büyükse (≳ 5) düz kiriş formülü yeterince doğrudur.

## Özet

- Kompozit: genişliği n = E₂/E₁ ile çarp; σ₂ = n·My/I. {{neden:  ¦ Dönüştürülmüş kesit gerilmesini modül oranı n ile ölçekle}}
- Betonarme: bx²/2 = nA_s(d − x).
- Eksantrik: σ = P/A ± Pe/S; çekirdek dikdörtgende h/6, dairede d/8.
- Eğik eğilme: σ = −M_zy/I_z + M_yz/I_y; tarafsız eksen tan φ = (I_z/I_y)tan θ. {{neden: -}}
- Eğri çubuk: R = h/ln(r_o/r_i); iç lif gerilmesi düz kiriş tahmininden büyüktür.
