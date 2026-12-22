# Mekanik Özellikler I: Elastik ve Plastik Davranış

Bir malzemeyi tasarımda kullanabilmek için yük altında nasıl davrandığını bilmek gerekir: ne kadar uzar, hangi gerilmede
kalıcı şekil değiştirir, kopmadan önce ne kadar şekil değiştirebilir, ne kadar enerji yutar. Bu hafta **çekme deneyini**,
**elastik sabitleri**, **akma ve çekme dayanımını**, **süneklik** ve **sertliği** inceliyoruz.

## 1. Gerilme ve birim şekil değiştirme

- **Mühendislik gerilmesi**: **σ = F/A₀** (F: kuvvet, A₀: ilk kesit alanı). Birim: Pa = N/m², pratikte **MPa = N/mm²**. {{neden: -}}
- **Mühendislik birim şekil değiştirmesi**: **ε = Δl/l₀ = (l − l₀)/l₀** (birimsiz; bazen % olarak).
- **Kayma gerilmesi**: τ = F/A₀ (kuvvet yüzeye paralel), **kayma şekil değiştirmesi** γ = tan θ.
- Yükleme türleri: çekme, basma, kayma, burulma.

**Örnek**: 10 mm çaplı çelik çubuğa 10 kN çekme kuvveti uygulanıyor. A₀ = π·10²/4 = 78,5 mm² ⇒ σ = 10 000/78,5 ≈
**127 MPa**. {{neden: Dairesel kesit alanını çaptan yaz ¦ Kuvveti Newton'a çevirip ilk kesit alanına böl}}

## 2. Elastik davranış

Küçük gerilmelerde çoğu metal **doğrusal elastik** davranır: yük kalkınca şekil değişimi tamamen geri döner.

- **Hooke yasası**: **σ = E·ε**. E: **elastisite (Young) modülü**; malzemenin **rijitliği** (atomlar arası bağ kuvvetiyle {{neden: -}}
  ilgilidir). Tipik değerler: çelik ≈ 207 GPa, bakır ≈ 110 GPa, pirinç ≈ 97 GPa, alüminyum ≈ 69 GPa.
- Kayma için **τ = G·γ** (G: kayma modülü).
- **Poisson oranı**: çekmede boy uzarken kesit daralır: **ν = −ε_x/ε_z** (ε_z: yük doğrultusu). Metallerde ν ≈ 0,25–0,35.
- İzotrop malzemede **E = 2G(1 + ν)**. Çelik için G = 207/(2·1,30) ≈ 80 GPa. {{neden:  ¦ İzotrop bağıntıda E ve ν değerlerini yazıp G değerini çek}}
- E sıcaklık arttıkça azalır.

**Örnek (elastik uzama)**: 305 mm boyundaki bakır parçaya 276 MPa çekme gerilmesi uygulanıyor; davranış elastik, E = 110 GPa.
Δl = σ·l₀/E = 276·305/110 000 ≈ **0,77 mm**. {{neden: Hooke yasası ile birim uzama tanımını birleştirip E değerini MPa yap}}

**Örnek (Poisson)**: 10 mm çaplı pirinç çubukta (E = 97 GPa, ν = 0,34) çapın 2,5×10⁻³ mm azalması için gereken kuvvet:
ε_x = −2,5×10⁻³/10 = −2,5×10⁻⁴ ⇒ ε_z = 2,5×10⁻⁴/0,34 = 7,35×10⁻⁴ ⇒ σ = 97 000·7,35×10⁻⁴ ≈ 71,3 MPa ⇒
F = σ·A₀ ≈ 71,3·78,5 ≈ **5,6 kN**. {{neden: Poisson oranı tanımından eksenel birim uzama ε_z değerini çek ¦ Hooke yasasında E değerini MPa yapıp ε_z ile çarp ¦ Gerilmeyi dairesel kesit alanı A₀ ile çarp}}

## 3. Plastik davranış ve çekme eğrisi

Gerilme belli bir değeri aşınca şekil değişimi **kalıcı (plastik)** olur; metallerde bu, **dislokasyonların hareketiyle**
gerçekleşir.

- **Orantı sınırı**: doğrusal bölgenin bittiği nokta.
- **Akma dayanımı σ_y**: plastik şekil değiştirmenin başladığı gerilme. Belirgin akma noktası yoksa **%0,2 ofset
  yöntemi** kullanılır: ε = 0,002'den elastik doğruya paralel çizilen doğrunun eğriyi kestiği gerilme.
- Bazı çeliklerde **belirgin akma** (üst ve alt akma noktası) görülür.
- **Çekme dayanımı (TS)**: mühendislik eğrisindeki **en yüksek gerilme**. Bu noktadan sonra **boyun verme** başlar,
  deformasyon bölgeselleşir ve kırılma olur.
- **Elastik geri dönüş**: plastik bölgede yük kaldırılınca, elastik kısım ε_el = σ/E kadar geri döner; kalıcı kısım kalır.
  Yeniden yüklemede akma, ulaşılan son gerilmede başlar (**pekleşme**).

**Tasarım**: yapı elemanları akmaması için **çalışma gerilmesi σ_w = σ_y/N** ile boyutlandırılır (N: güvenlik katsayısı).
**Örnek**: σ_y = 300 MPa, N = 2 olan çelik çubuk 50 kN taşıyacak. σ_w = 150 MPa ⇒ A = 50 000/150 = 333 mm² ⇒
d = √(4A/π) ≈ **20,6 mm**. {{neden:  ¦ Akma gerilmesini güvenlik katsayısına böl ¦ Kuvveti çalışma gerilmesine bölerek gereken kesit alanını elde et ¦ Daire alanı formülünden çapı çek}}

## 4. Süneklik, rezilyans ve tokluk

- **Süneklik**: kırılmaya kadar plastik şekil değiştirme yeteneği.
  - **% uzama**: %EL = (l_f − l₀)/l₀·100. {{neden: -}}
  - **% kesit daralması**: %RA = (A₀ − A_f)/A₀·100. {{neden: -}}
  - Gevrek malzemenin kırılma uzaması yaklaşık %5'ten azdır.
  - **Örnek**: l₀ = 50 mm, l_f = 62 mm ⇒ %EL = 24; d₀ = 12,8 mm, d_f = 10,7 mm ⇒ %RA ≈ 30,1. {{neden:  ¦ Boy değerlerini yüzde uzama formülünde yerine koy ¦  ¦ Çapların karesiyle alan oranını yazıp yüzde kesit daralmasına uygula}}
- **Rezilyans**: elastik bölgede depolanan enerji; **U_r = σ_y²/(2E)** (birim hacim başına, J/m³).
  Örnek: σ_y = 345 MPa, E = 207 GPa ⇒ U_r ≈ **0,29 MJ/m³**. Yay malzemesi yüksek σ_y, düşük E ister. {{neden:  ¦ Rezilyans modülü formülünde σ_y ve E değerlerini yerine koy}}
- **Tokluk**: kırılmaya kadar yutulan toplam enerji; çekme eğrisinin altındaki alan. Hem dayanım hem süneklik gerekir.

## 5. Gerçek gerilme ve gerçek şekil değiştirme

Mühendislik gerilmesi ilk kesit alanını kullandığı için boyun vermeden sonra düşer gibi görünür; oysa anlık kesitte gerilme
artmaya devam eder.

- **Gerçek gerilme**: σ_T = F/A_i; **gerçek şekil değiştirme**: ε_T = ln(l_i/l₀). {{neden: -}}
- Boyun vermeye kadar (hacim sabit): **σ_T = σ(1 + ε)**, **ε_T = ln(1 + ε)**.
- Plastik bölgede: **σ_T = K·ε_Tⁿ** (K: dayanım katsayısı, n: **pekleşme üsteli**, metallerde genellikle 0,1–0,5).

**Örnek**: σ = 400 MPa, ε = 0,20 ⇒ σ_T = 480 MPa, ε_T = ln 1,2 ≈ 0,182. {{neden:  ¦ Mühendislik değerlerinden gerçek gerilme ve gerçek şekil değiştirmeye geç}}

## 6. Sertlik

Sertlik, yerel plastik şekil değiştirmeye (iz bırakmaya) karşı dirençtir; deney ucuz ve tahribatsıza yakındır.

- **Brinell (HB)**: sert bilye (D) belirli yükle (P) bastırılır, iz çapı d ölçülür:
  **HB = 2P / [πD(D − √(D² − d²))]** (P kgf, D ve d mm).
  Örnek: P = 3000 kgf, D = 10 mm, d = 4,0 mm ⇒ **HB ≈ 229**. {{neden:  ¦  ¦ Yük ve çap değerlerini Brinell sertlik formülünde yerine koy}}
- **Rockwell (HRB, HRC…)**: iki yük arasındaki batma derinliği farkından okunur; hızlıdır.
- **Vickers ve Knoop**: elmas piramit uç, mikro sertlik (ince katmanlar, fazlar).
- Çelikler için yaklaşık ilişki: **TS (MPa) ≈ 3,45·HB**. HB = 229 ⇒ TS ≈ 790 MPa. {{neden:  ¦ Çelikler için yaklaşık çekme dayanımı bağıntısında HB değerini yerine koy}}

## 7. Özelliklerdeki saçılma ve güvenlik

Aynı malzemeden alınan numunelerde ölçülen değerler küçük farklılıklar gösterir (numune hazırlama, ölçüm, malzeme
homojenliği). Bu nedenle ortalama ve standart sapma verilir; tasarımda güvenlik katsayısı kullanılır (genellikle 1,2–4).

## Özet

- σ = F/A₀, ε = Δl/l₀; elastik bölgede σ = Eε, τ = Gγ, ν = −ε_x/ε_z, E = 2G(1+ν). {{neden: -}}
- σ_y (gerekirse %0,2 ofset), TS (maksimum mühendislik gerilmesi), boyun verme.
- Süneklik: %EL, %RA; rezilyans σ_y²/2E; tokluk eğri altı alan.
- Gerçek değerler: σ_T = σ(1+ε), ε_T = ln(1+ε), σ_T = Kε_Tⁿ.
- Sertlik: Brinell, Rockwell, Vickers; çeliklerde TS ≈ 3,45 HB. Tasarım: σ_w = σ_y/N. {{neden: -}}
