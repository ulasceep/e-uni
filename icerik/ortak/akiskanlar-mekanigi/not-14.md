# 14. Hafta: Dış Akış — Sürükleme, Kaldırma ve Sınır Tabakası

Bir cismin etrafından akan akışkan (ya da durgun akışkan içinde hareket eden cisim) **dış akış** problemidir: rüzgâra maruz binalar ve bacalar, otomobiller, uçak kanatları, suda yüzen gemiler, havada çökelen toz parçacıkları. Bu hafta akışkanın cisme uyguladığı net kuvveti, onun bileşenleri olan sürükleme ve kaldırmayı ve bu kuvvetleri belirleyen sınır tabakası davranışını inceleyeceğiz.

Bu notta sabitler: g = 9,81 m/s², hava için ρ = 1,2 kg/m³, ν = 1,5×10⁻⁵ m²/s; su için ρ = 1000 kg/m³, μ = 1×10⁻³ Pa·s. {{neden: -}}

## 1. Sürükleme ve kaldırma kuvvetleri

Akışkan cismin yüzeyine iki tür gerilme uygular: yüzeye dik **basınç** ve yüzeye teğet **kayma gerilmesi**. Bunların yüzey üzerinden toplamı net kuvveti verir. Bu kuvvetin

- serbest akış yönündeki bileşeni **sürükleme kuvveti** F_D,
- serbest akışa dik bileşeni **kaldırma kuvveti** F_L'dir.

Boyutsuz katsayılar:

C_D = F_D/(½ρV²A), C_L = F_L/(½ρV²A) {{neden: Boyutsuz sürükleme ve kaldırma katsayılarını dinamik basınç ve alanla tanımla}}

Burada V serbest akış hızı, A bir referans alandır. Küt cisimlerde (otomobil, küre, silindir) genellikle akışa dik **ön (izdüşüm) alanı**, kanatlarda **planform alanı** (kanadın üstten görünen alanı) kullanılır.

> ⚠️ Bir C_D değeri, hangi referans alana göre tanımlandığı bilinmeden kullanılmamalıdır. Aynı cisim için farklı alanlarla tanımlanmış katsayılar birbirinden çok farklı olabilir.

**Örnek 1.** Ön alanı 2,2 m², sürükleme katsayısı 0,30 olan bir otomobil durgun havada 30 m/s (108 km/sa) hızla gidiyor.

F_D = ½·1,2·30²·0,30·2,2 = **356 N** {{neden: Sürükleme kuvveti tanımında verilen değerleri yerine koy}}

Sürüklemeyi yenmek için gereken güç Ẇ = F_D V = 356,4·30 ≈ **10,7 kW**. Hız iki katına çıkarılsa (C_D sabit kabulüyle) sürükleme 4 kat, güç 8 kat artar. Yüksek hızlarda yakıt tüketiminin hızla artmasının başlıca nedeni budur.

### Sürtünme sürüklemesi ve basınç sürüklemesi

Sürükleme iki kısımdan oluşur:

- **Sürtünme sürüklemesi:** Duvar kayma gerilmesinden kaynaklanır; yüzey alanıyla ve viskoziteyle ilişkilidir. Akışa paralel ince bir levhada sürüklemenin neredeyse tamamı budur.
- **Basınç (biçim) sürüklemesi:** Cismin önü ile arkası arasındaki basınç farkından kaynaklanır; akış ayrılması ve arkada oluşan düşük basınçlı iz bölgesiyle ilişkilidir. Akışa dik konulan bir levhada sürüklemenin neredeyse tamamı budur.

**Akım çizgisel (aerodinamik) biçimlendirme** ayrılmayı geciktirip izi daraltarak basınç sürüklemesini azaltır; bunun bedeli ıslak yüzey alanının ve dolayısıyla sürtünme sürüklemesinin biraz artmasıdır. Uygun biçimlendirilmiş bir damla profili, aynı ön alana sahip bir silindire göre çok daha küçük sürükleme oluşturur.

| Cisim (yüksek Re, ön alana göre) | C_D (yaklaşık) |
|---|---|
| Akışa dik ince kare levha | 1,1–1,2 |
| Uzun silindir (10³ < Re < 2×10⁵) | 1,2 |
| Küre (10³ < Re < 2×10⁵) | 0,47 |
| Yarım küre kabuk, iç bükey yüz akışa karşı | 1,4 civarı |
| Modern binek otomobil | 0,25–0,35 |
| Akım çizgisel gövde | 0,04–0,1 |

## 2. Sınır tabakası

Yüksek Reynolds sayılı akışlarda viskozitenin etkisi, cisim yüzeyine bitişik ince bir bölgeyle, **sınır tabakasıyla** sınırlıdır. Bu bölgede hız, duvardaki sıfır değerinden (kaymama koşulu) serbest akış hızına yükselir. Sınır tabakası kalınlığı δ, hızın serbest akış hızının yüzde 99'una ulaştığı uzaklık olarak tanımlanır. Sınır tabakası dışında akış yaklaşık olarak viskoz olmayan (Bernoulli'nin geçerli olduğu) akış gibi davranır.

### Düz levha üzerinde sınır tabakası

Akışa paralel düz bir levhanın ön kenarından x uzaklıktaki yerel Reynolds sayısı Re_x = Vx/ν'dür. Sınır tabakası ön kenarda laminer başlar, kalınlaşır ve Re_x yaklaşık **5×10⁵** değerine ulaşınca türbülanslı hâle geçer (kritik Reynolds sayısı; serbest akıştaki çalkantı ve yüzey pürüzlülüğüyle değişir).

| Büyüklük | Laminer (Re_x < 5×10⁵) | Türbülanslı (5×10⁵ < Re_x < 10⁷) |
|---|---|---|
| Kalınlık | δ/x = 4,91/√Re_x | δ/x ≈ 0,38/Re_x^(1/5) |
| Ortalama sürtünme katsayısı (uzunluk L) | C_f = 1,328/√Re_L | C_f ≈ 0,074/Re_L^(1/5) |

Sürtünme kuvveti (bir yüz için) F_D = C_f·½ρV²·(bL) ile bulunur; b levha genişliğidir.

Laminer sınır tabakası √x ile, türbülanslı sınır tabakası yaklaşık x^0,8 ile büyür; türbülanslı tabaka daha hızlı kalınlaşır. Hem laminer hem türbülanslı bölümü olan levhalarda (karma sınır tabakası) yaygın bir yaklaşım C_f ≈ 0,074/Re_L^(1/5) − 1742/Re_L'dir.

**Örnek 2 (laminer).** 1 m uzunluğunda, 1 m genişliğinde ince bir levhaya paralel olarak hava 5 m/s ile akıyor.

Re_L = 5·1/1,5×10⁻⁵ = 3,33×10⁵ < 5×10⁵ ⇒ tüm levha boyunca laminer. {{neden: Levha sonundaki Reynolds sayısını bulup kritik değerle karşılaştır ¦ Kritik değer aşılmadığından sınır tabakasını tamamen laminer kabul et}}

Arka kenarda δ = 4,91·1/√(3,33×10⁵) ≈ 0,0085 m = **8,5 mm**. {{neden: Blasius laminer sınır tabakası kalınlığı bağıntısını uygula}}

C_f = 1,328/√(3,33×10⁵) ≈ 0,00230; bir yüzdeki sürtünme kuvveti F_D = 0,00230·½·1,2·25·1 ≈ **0,0345 N**. İki yüz ıslanıyorsa toplam ≈ 0,069 N. {{neden: Laminer ortalama sürtünme katsayısı bağıntısında Reynolds sayısını yerine koy ¦ Sürtünme katsayısıyla dinamik basınç ve levha alanını çarp}}

**Örnek 3 (türbülanslı).** 2 m uzunluğunda, 1 m genişliğinde levha üzerinde hava 20 m/s ile akıyor. Re_L = 20·2/1,5×10⁻⁵ ≈ 2,67×10⁶. Laminer bölge x_kr = 5×10⁵·1,5×10⁻⁵/20 ≈ 0,375 m'de biter; levhanın büyük kısmı türbülanslı olduğundan tam türbülanslı bağıntılar kullanılırsa: {{neden: Levha boyuna göre Reynolds sayısını bul}}

C_f ≈ 0,074/(2,67×10⁶)^(1/5) ≈ 0,00384, δ(L) ≈ 0,38·2/(2,67×10⁶)^(1/5) ≈ 0,039 m ≈ **3,9 cm** {{neden: Tam türbülanslı düz levha sürtünme katsayısı ve kalınlık bağıntılarını uygula}}

Bir yüz için F_D ≈ 0,00384·½·1,2·400·2 ≈ **1,84 N**. {{neden: Sürtünme katsayısı, dinamik basınç ve tek yüz alanını çarp}}

### Akış ayrılması

Bir cismin ön tarafında akış hızlanır ve basınç akış yönünde azalır (olumlu basınç gradyanı). Cismin arka tarafında akış yavaşlar, basınç artar (**ters basınç gradyanı**). Sınır tabakasının duvara yakın, momentumu zaten düşük olan akışkanı bu ters basınç gradyanına karşı ilerleyemez; duvardaki hız gradyanı sıfıra iner ve akış yüzeyden **ayrılır**. Ayrılma noktasından sonra cismin arkasında girdaplı, düşük basınçlı bir iz oluşur ve basınç sürüklemesi büyür.

Türbülanslı sınır tabakası, karışma sayesinde duvara yakın bölgeye daha çok momentum taşıdığı için ters basınç gradyanına laminer tabakadan daha iyi dayanır; ayrılma daha arkada olur.

> 💡 **Sürükleme krizi:** Küre ve silindirde Re yaklaşık 2×10⁵–3×10⁵ civarına ulaştığında sınır tabakası ayrılmadan önce türbülanslı hâle geçer; ayrılma noktası arkaya kayar, iz daralır ve C_D aniden düşer (kürede yaklaşık 0,47'den 0,1–0,2 aralığına). Golf topundaki çukurcuklar sınır tabakasını erken türbülanslı yaparak bu durumu daha düşük hızlarda sağlar ve topun daha uzağa gitmesine yardım eder.

## 3. Küre ve silindir; Stokes yasası

Çok düşük Reynolds sayılarında (Re = ρVD/μ ≲ 1, sürünme akışı) atalet etkileri ihmal edilebilir ve küre için analitik çözüm vardır:

F_D = 3πμVD, C_D = 24/Re {{neden: Çok düşük Reynolds sayısında küre için Stokes yasasını yaz}}

Bu **Stokes yasasıdır**. Sürükleme hızla doğrusal olarak artar ve yoğunluktan bağımsızdır. Toz, sis damlacıkları, kan hücreleri ve çökelme tanklarındaki parçacıklar bu bölgede hareket eder.

### Limit (son) hız

Durgun akışkanda serbest düşen bir cisim hızlandıkça sürükleme artar; ağırlık = sürükleme + kaldırma kuvveti olduğunda ivme sıfırlanır ve cisim sabit **limit hızla** düşer.

Stokes bölgesinde küre için:

(ρ_s − ρ)g(πD³/6) = 3πμV ⇒ V = (ρ_s − ρ)gD²/(18μ) {{neden: Kürenin net ağırlığını Stokes sürükleme kuvvetine eşitle ¦ Kuvvet dengesinden limit hız V'yi yalnız bırak}}

Yüksek Re'de (C_D yaklaşık sabit) kaldırma kuvveti ihmal edilebilecek ağır cisimler için:

W = ½ρV²C_D A ⇒ V = √(2W/(ρC_D A)) {{neden: Ağırlığı genel sürükleme kuvvetine eşitle ¦ Eşitlikten limit hız V'yi çek}}

**Örnek 4.** Çapı 0,1 mm, yoğunluğu 2500 kg/m³ olan cam küre suda çökeliyor.

V = (2500 − 1000)·9,81·(10⁻⁴)²/(18·10⁻³) ≈ **8,2×10⁻³ m/s** (8,2 mm/s) {{neden: Stokes limit hız bağıntısında verilenleri yerine koy}}

Kontrol: Re = 1000·0,00818·10⁻⁴/10⁻³ ≈ 0,82 < 1; Stokes yasası kabul edilebilir. {{neden: -}}

**Örnek 5.** Kütlesi 80 kg olan bir paraşütçü için C_D A ≈ 0,7 m² ise limit hız

V = √(2·80·9,81/(1,2·0,7)) ≈ **43 m/s** {{neden: Genel limit hız bağıntısında ağırlık ve hava verilerini yerine koy}}

Paraşüt açıldığında C_D A ≈ 30 m²'ye çıkarsa V ≈ √(1569,6/36) ≈ **6,6 m/s** olur.

**Örnek 6 (silindir).** Çapı 10 cm, yüksekliği 10 m olan bir bayrak direğine 10 m/s hızında rüzgâr esiyor. Re = 10·0,1/1,5×10⁻⁵ ≈ 6,7×10⁴ ⇒ C_D ≈ 1,2. {{neden: Silindir çapına göre Reynolds sayısını bul ¦ Bulunan Reynolds sayısına karşılık silindir sürükleme katsayısını grafikten oku}}

F_D = ½·1,2·10²·1,2·(0,1·10) = **72 N**. Rüzgâr düzgün kabul edilirse kuvvet direğin orta yüksekliğine etkir ve tabandaki eğilme momenti 72·5 = **360 N·m** olur. {{neden: Sürükleme kuvveti bağıntısında silindirin izdüşüm alanını kullan}}

## 4. Kaldırma ve kanat profilleri

Kanat profili (airfoil), alt yüzeyindeki basıncın üst yüzeyindekinden büyük olmasını sağlayacak biçimde tasarlanmıştır; bu basınç farkı kaldırma kuvvetini üretir. Kaldırma katsayısı C_L, **hücum açısı** α (profil kirişi ile serbest akış arasındaki açı) ile önce yaklaşık doğrusal artar. Belirli bir açıdan sonra üst yüzeyde akış ayrılır, kaldırma hızla düşer ve sürükleme artar; bu duruma **tutunma kaybı (stall)** denir. Tutunma kaybından hemen önceki en büyük değer C_L,maks'tır.

Kanatçıklar (flap) ve ön kenar yarıkları (slat), iniş ve kalkışta C_L,maks değerini artırarak daha düşük hızda uçmayı sağlar.

Düz uçuşta kaldırma ağırlığa eşittir:

W = ½ρV²C_L A {{neden: Düz uçuşta ağırlığı kaldırma kuvvetine eşitle}}

En düşük uçuş (tutunma kaybı) hızı:

V_min = √(2W/(ρ C_L,maks A))

**Örnek 7.** Kanat alanı 30 m² olan bir uçakta, 70 m/s hızda C_L = 0,8 ise

F_L = ½·1,2·70²·0,8·30 = **70 560 N** {{neden: Kaldırma kuvveti tanımında verilen değerleri yerine koy}}

Uçağın ağırlığı 70 000 N ve C_L,maks = 1,5 ise V_min = √(2·70 000/(1,2·1,5·30)) ≈ **50,9 m/s**. {{neden: Kaldırma dengesinden maksimum katsayıyla en düşük hızı çek}}

**Örnek 8.** Kütlesi 1500 kg, kanat alanı 16 m² olan küçük bir uçak için C_L,maks = 1,8'dir. Tutunma kaybı hızı V_min = √(2·14 715/(1,2·1,8·16)) ≈ **29,2 m/s**. Kalkış hızı genellikle bunun yaklaşık 1,2 katı alınır: ≈ 35 m/s. 60 m/s seyir hızında gerekli kaldırma katsayısı C_L = 2W/(ρV²A) = 29 430/(1,2·3600·16) ≈ **0,43**; bu hızda C_D = 0,03 ise sürükleme 0,5·1,2·3600·0,03·16 ≈ 1037 N, sürükleme gücü ≈ **62 kW**'tır. {{neden: Ağırlık ve maksimum kaldırma katsayısıyla tutunma kaybı hızını bul ¦ Kaldırma dengesinden seyir hızındaki C_L değerini çek}}

> ⚠️ Yükseklik arttıkça hava yoğunluğu azalır. Aynı ağırlığı taşımak için ya hız ya da C_L artırılmalıdır; bu nedenle yüksek rakımlı havalimanlarında kalkış mesafeleri uzundur.

## 5. Ek çözümlü örnek: viskozite ölçümü

Düşen bilye viskozimetresinde bilinen bir kürenin limit hızı ölçülerek sıvının viskozitesi bulunur. Çapı 2 mm, yoğunluğu 7800 kg/m³ olan çelik bilye, yoğunluğu 900 kg/m³ olan yağda 0,01 m/s sabit hızla düşüyor.

μ = (ρ_s − ρ)gD²/(18V) = 6900·9,81·(0,002)²/(18·0,01) ≈ **1,50 Pa·s** {{neden: Stokes limit hız bağıntısından dinamik viskoziteyi çekip verilenleri koy}}

Kontrol: Re = 900·0,01·0,002/1,50 ≈ 0,012 ≪ 1; Stokes yasası geçerlidir. Re büyük çıksaydı sonuç güvenilmez olurdu ve daha küçük bilye ya da daha uzun tüp seçilmesi gerekirdi. {{neden: -}}

## 6. Ek çözümlü örnekler

### Örnek 9: Yağmur damlasının limit hızı

Çapı 4 mm olan küresel kabul edilen bir yağmur damlası havada (ρ = 1,2 kg/m³) düşüyor. Re yüksek olacağından C_D ≈ 0,5 alınsın. Havanın kaldırma kuvveti ihmal edilirse

ρ_su g (πD³/6) = ½ρV²C_D (πD²/4) ⇒ V = √(4ρ_su g D/(3ρC_D)) {{neden: Damlanın ağırlığını küresel sürükleme kuvvetine eşitle ¦ Ortak terimleri sadeleştirip limit hız V'yi çek}}

V = √(4·1000·9,81·0,004/(3·1,2·0,5)) ≈ **9,3 m/s** {{neden: Elde edilen damla limit hızı bağıntısında verilenleri yerine koy}}

Kontrol: Re = VD/ν = 9,34·0,004/1,5×10⁻⁵ ≈ 2490; bu aralıkta küre için C_D ≈ 0,4–0,5 olduğundan kabul tutarlıdır. Gerçek büyük damlalar düşerken basıklaştığından sürüklemeleri artar ve hızları bu tahminden biraz düşüktür. {{neden: Kabul edilen sürükleme katsayısını denetlemek için Reynolds sayısını bul}}

### Örnek 10: Reklam panosuna etkiyen rüzgâr kuvveti

5 m × 2 m boyutlarında bir reklam panosuna 25 m/s hızla dik rüzgâr esiyor. Bu en/boy oranındaki dikdörtgen levha için C_D ≈ 1,2 alınsın.

F_D = ½ρV²C_D A = ½·1,2·625·1,2·10 = **4500 N** {{neden: Sürükleme kuvveti bağıntısında verilen değerleri yerine koy}}

Rüzgâr hızı yüzde 20 artarak 30 m/s olursa kuvvet (30/25)² = 1,44 katına, yani 6480 N'a çıkar. Taşıyıcı direklerin ve temelin bu nedenle en şiddetli beklenen rüzgâra göre güvenlik payıyla boyutlandırılması gerekir.

### Örnek 11: Kamyon kabini spoyleri

Ön alanı 10 m² olan bir kamyonun sürükleme katsayısı kabin üstüne takılan bir spoylerle 0,90'dan 0,75'e düşürülüyor. Kamyon 25 m/s hızla gidiyor (ρ = 1,2 kg/m³).

Spoylersiz sürükleme gücü: Ẇ = ½ρV³C_D A = ½·1,2·25³·0,90·10 ≈ 84,4 kW {{neden: Sürükleme kuvvetini araç hızıyla çarparak gerekli gücü bul}}

Güç tasarrufu: ½·1,2·25³·(0,90 − 0,75)·10 ≈ **14,1 kW** (yaklaşık yüzde 17)

### Örnek 12: Suda laminer levha

0,5 m uzunluğunda, 0,3 m genişliğinde bir levha suya (ν = 1×10⁻⁶ m²/s) paralel olarak 0,5 m/s hızla çekiliyor. Re_L = 0,5·0,5/10⁻⁶ = 2,5×10⁵ ⇒ laminer. {{neden: Levha sonundaki Reynolds sayısını bul ¦ Kritik değerin altında kaldığından akışı laminer sınıflandır}}

δ(L) = 4,91·0,5/√(2,5×10⁵) ≈ **4,9 mm**, C_f = 1,328/500 ≈ 0,00266 {{neden: Laminer düz levha kalınlık ve ortalama sürtünme katsayısı bağıntılarını uygula}}

Tek yüzdeki sürtünme kuvveti F = 0,00266·½·1000·0,5²·0,15 ≈ **0,050 N**. {{neden: Sürtünme katsayısı, dinamik basınç ve tek yüz alanını çarp}}

### Örnek 13: Sürükleme krizinin etkisi

Çapı 22 cm olan bir top havada 20 m/s hızla gidiyor. Re = 20·0,22/1,5×10⁻⁵ ≈ 2,9×10⁵ olup sürükleme krizi bölgesindedir. Ön alan A = π·0,22²/4 ≈ 0,038 m². {{neden: Hız, çap ve hava kinematik viskozitesiyle Reynolds sayısını belirle ¦ Kürenin akışa dik daire kesit alanını çap cinsinden yaz}}

C_D = 0,47 ise F_D = ½·1,2·400·0,47·0,038 ≈ 4,3 N; C_D = 0,2 ise F_D ≈ **1,8 N** {{neden: Sürükleme kuvveti bağıntısında hava yoğunluğu, hız karesi ve alanı yerine koy ¦ Sürükleme krizi sonrası düşen C_D değeriyle F_D kuvvetini yeniden belirle}}

Yüzey dokusu ya da dikişler sınır tabakasını erken türbülanslı yaparsa sürükleme yarıdan fazla azalabilir; bu da topun hızını ve yörüngesini belirgin biçimde etkiler.

> 💡 Dış akış problemlerinde ilk adım her zaman Reynolds sayısının hesabıdır. Re, sınır tabakasının laminer mi türbülanslı mı olduğunu, Stokes yasasının geçerli olup olmadığını ve tablodan hangi C_D değerinin okunacağını belirler.

## 7. Sık yapılan hatalar

- C_D'yi yanlış referans alanla kullanmak (ön alan yerine yüzey alanı ya da tersi).
- Düz levha bağıntılarında levha uzunluğu L yerine yerel x'i (veya tersini) kullanmak; δ ve yerel kayma gerilmesi x'e, ortalama C_f ise L'ye bağlıdır.
- Laminer bağıntıları Re > 5×10⁵ bölgesinde kullanmak.
- Stokes yasasını Re'yi kontrol etmeden uygulamak; Re ≲ 1 koşulu mutlaka denetlenmelidir.
- Limit hız hesabında kaldırma (yüzme) kuvvetini, akışkan yoğunluğu cisme yakınken ihmal etmek.
- Sürükleme gücünü hesaplarken rüzgâr varken bağıl hız ile yere göre hızı karıştırmak.

## Özet

- F_D = C_D·½ρV²A, F_L = C_L·½ρV²A; referans alan (ön alan veya planform alanı) mutlaka belirtilir.
- Sürükleme = sürtünme sürüklemesi + basınç sürüklemesi. Akım çizgisel biçim basınç sürüklemesini azaltır.
- Düz levhada sınır tabakası Re_x ≈ 5×10⁵'te türbülanslı olur. Laminer: δ/x = 4,91/√Re_x, C_f = 1,328/√Re_L; türbülanslı: δ/x ≈ 0,38/Re_x^0,2, C_f ≈ 0,074/Re_L^0,2. {{neden: -}}
- Ters basınç gradyanı akış ayrılmasına yol açar; türbülanslı sınır tabakası ayrılmaya daha dayanıklıdır (sürükleme krizi, golf topu).
- Stokes yasası (Re ≲ 1): F_D = 3πμVD, C_D = 24/Re; limit hız V = (ρ_s − ρ)gD²/(18μ). {{neden:  ¦ Ağırlık, kaldırma ve Stokes sürükleme kuvvetlerini dengeleyerek V değerini çek}}
- Kaldırma hücum açısıyla artar; tutunma kaybında düşer. V_min = √(2W/(ρC_L,maks A)).
- Sabit C_D'de sürükleme V² ile, sürükleme gücü V³ ile artar.

## Sınavda nasıl çıkar?

- C_D ve C_L ile sürükleme ve kaldırma kuvveti, sürükleme gücü hesabı.
- Düz levhada Re_x, geçiş noktası, sınır tabakası kalınlığı ve sürtünme kuvveti.
- Akış ayrılması, sürükleme krizi ve akım çizgisel biçimlendirmenin yorumu.
- Stokes yasasıyla limit hız ya da viskozite ölçümü; Re denetimi.
- Paraşütçü, yağmur damlası gibi yüksek Re limit hız problemleri.
- Uçakta tutunma kaybı hızı, gerekli C_L ve kalkış hızı.
