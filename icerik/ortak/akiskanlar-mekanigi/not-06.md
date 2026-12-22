# Rijit Cisim Hareketindeki Akışkanlar

Hızlanan bir kamyonun tankındaki su geriye doğru yığılır, kalkışa geçen bir asansördeki kovada su biraz daha "ağırlaşır",
karıştırılan bir çay bardağında sıvının ortası çukurlaşır, kenarları yükselir. Bu durumların ortak noktası, akışkanın kabıyla birlikte
**katı bir cisim gibi** hareket etmesidir: akışkan parçacıkları birbirine göre kaymaz, dolayısıyla **kayma gerilmesi yoktur**.
Bu nedenle bu problemler, hareket olmasına rağmen statiğe benzer araçlarla çözülür. Bu hafta hidrostatik denklemi ivmeli hareketi
içerecek biçimde genelleştiriyor; doğrusal ivmelenen ve dönen kaplardaki basınç dağılımını ve serbest yüzey şeklini buluyoruz.

## 1. Rijit cisim hareketinin genel denklemi

Akışkandan dx, dy, dz boyutlarında küçük bir eleman alalım. Akışkan katı gibi hareket ettiği için elemana yalnızca **basınç kuvvetleri**
ve **ağırlık** etkir. Newton'un ikinci yasası δm·a = ΣF uygulanırsa, birim hacim için:

**−∇P + ρg⃗ = ρa⃗** {{neden: Birim hacimdeki basınç ve ağırlık kuvvetlerini Newton yasasına yaz}}

z eksenini düşey yukarı alıp g⃗ = −g k⃗ yazarsak bileşenler:

- ∂P/∂x = −ρa_x {{neden: Vektör denkleminin x ekseni bileşenini yaz}}
- ∂P/∂y = −ρa_y {{neden: Vektör denkleminin y ekseni bileşenini yaz}}
- ∂P/∂z = −ρ(g + a_z) {{neden: Vektör denkleminin düşey z ekseni bileşenini yaz}}

Özel durumlar:
- **Durgun akışkan** (a = 0): ∂P/∂z = −ρg; geçen haftalarda kullandığımız hidrostatik denklem.
- **Serbest düşme** (a_z = −g): ∂P/∂z = 0; serbest düşen bir kaptaki sıvıda basınç her yerde aynıdır (yüzeydeki basınca eşittir). Uzay istasyonlarında akışkanların "ağırlıksız" davranması bunun sonucudur.
- **Yukarı ivmelenme** (a_z > 0): sıvı daha "ağır" davranır; etkin yerçekimi g + a_z olur.

Bu denklemler Euler hareket denkleminin viskoz terimler sıfırken aldığı biçimdir. Kayma olmadığından viskozitenin etkisi yoktur.

## 2. Doğrusal ivmeli hareket

Bir kabın x–z düzleminde sabit ivmeyle (a_x, a_z) hareket ettiğini düşünelim. Basıncın tam diferansiyeli:

dP = (∂P/∂x)dx + (∂P/∂z)dz = −ρa_x dx − ρ(g + a_z) dz {{neden: Basıncın tam diferansiyelinde kısmi türevleri yerine koy}}

### 2.1 Basınç dağılımı

İntegral alındığında: **P = P₀ − ρa_x x − ρ(g + a_z) z**. Basınç x ve z ile doğrusal değişir.
- Hareket yönünde (x arttıkça) basınç azalır; yani kabın **arka** tarafındaki basınç öndekinden büyüktür.
- Düşeyde etkin yerçekimi (g + a_z) kullanılır.

### 2.2 Sabit basınç yüzeyleri ve serbest yüzey

Sabit basınç yüzeylerinde dP = 0 ⇒

**dz/dx = −a_x / (g + a_z)**  ⇒  serbest yüzeyin eğimi  **tan θ = a_x / (g + a_z)** {{neden: Sabit basınç yüzeyinde dP'yi sıfıra eşitleyip eğimi çek ¦ Eğimin büyüklüğünü yatayla yapılan açının tanjantına eşitle}}

Sabit basınç yüzeyleri, serbest yüzey de dahil, birbirine paralel eğik düzlemlerdir. Serbest yüzey, etkin yerçekimi vektörüne
(g⃗ − a⃗) diktir.

Sıvı hacmi korunduğundan (kap taşmıyorsa ve dikdörtgen kesitliyse) serbest yüzey kabın ortasından geçen bir eksen etrafında döner:
kabın arka ucunda sıvı Δz = (L/2)tan θ kadar yükselir, ön ucunda aynı miktar alçalır.

### Örnek 1: Kamyondaki su tankı

Boyu 3 m, yüksekliği 1,5 m olan açık bir tank 1 m yüksekliğe kadar suyla doludur ve yatay yolda a_x = 3 m/s² ile hızlanıyor.
- tan θ = 3/9,81 ≈ 0,306 ⇒ θ ≈ **17,0°**. {{neden: Yatay ivmeyi yerçekimi ivmesine böl ¦ Arktanjant alarak serbest yüzey açısını bul}}
- Arka uçta yükselme: Δz = 1,5·0,306 ≈ **0,459 m** ⇒ arkada su yüksekliği ≈ 1,459 m (< 1,5 m, taşmaz); önde ≈ 0,541 m. {{neden: Tankın yarı uzunluğunu yüzey eğimiyle çarp ¦ Başlangıç yüksekliğine Δz'yi arkada ekle, önde çıkar}}
- Taban basınçları (gösterge): arkada ρg·1,459 ≈ **14,3 kPa**, önde ρg·0,541 ≈ **5,3 kPa**. Bu basınç farkı, suyu hızlandıran net yatay kuvveti sağlar.
- Taşmanın başlayacağı ivme: Δz = 0,5 m ⇒ tan θ = 0,5/1,5 ⇒ a_x = 9,81/3 ≈ **3,27 m/s²**. {{neden:  ¦ İzin verilen yükselmeyi tankın yarı uzunluğuna böl ¦ Bulunan eğimi yerçekimi ivmesiyle çarp}}

Bu sonuç, tanker kamyonlarının neden bölmeli yapıldığını da açıklar: bölmeler her bölmenin L'sini kısaltarak sıvı yüzeyinin
yükselmesini ve sıvının çalkalanmasını azaltır.

### Örnek 2: Asansördeki kova

Yukarı doğru 2 m/s² ile ivmelenen bir asansördeki kovada 1 m derinlikteki gösterge basıncı P = ρ(g + a_z)h = 1000·11,81·1 = **11,81 kPa**'dır.
Durgun hâldeki 9,81 kPa'ya göre yaklaşık %20 daha büyüktür. Asansör aşağı doğru 2 m/s² ile ivmelenseydi P = 1000·7,81·1 = 7,81 kPa olurdu. {{neden: Etkin yerçekimi ivmesi için g'den aşağı ivmeyi çıkar}}

### Örnek 3: Eğik ivme

Bir kap yatayla 30° açı yapan bir rampada, rampa boyunca yukarı doğru 4 m/s² ile ivmeleniyor. Bileşenler a_x = 4 cos 30° ≈ 3,464 m/s²,
a_z = 4 sin 30° = 2 m/s². Serbest yüzeyin yatayla yaptığı açı tan θ = 3,464/(9,81 + 2) ≈ 0,293 ⇒ θ ≈ **16,3°**. {{neden: Rampa ivmesini yatay ve düşey bileşenlerine ayır ¦ Yatay ivmeyi etkin düşey ivmeye böl ¦ Arktanjant alarak eğim açısını bul}}

## 3. Dönen silindirik kap

Yarıçapı R olan dik silindirik bir kap, içindeki sıvıyla birlikte düşey ekseni etrafında sabit ω açısal hızıyla dönüyor.
Başlangıç geçici rejiminden sonra sıvı kapla birlikte katı gibi döner (**zorlanmış girdap**). Bir parçacık r yarıçaplı çember üzerinde
hareket eder ve merkezcil ivmesi **a_r = −rω²** (merkeze doğru) olur; a_θ = a_z = 0.

Silindirik koordinatlarda genel denklem:

- ∂P/∂r = ρrω² {{neden: Radyal basınç gradyanını merkezcil ivmeyle ilişkilendir}}
- ∂P/∂θ = 0 {{neden: Eksenel simetri nedeniyle teğetsel basınç değişimini sıfır al}}
- ∂P/∂z = −ρg {{neden: Düşeyde ivme olmadığından hidrostatik basınç gradyanını yaz}}

### 3.1 Basınç dağılımı

dP = ρrω² dr − ρg dz ⇒ integral: **P = P₀ + (ρω²/2) r² − ρg(z − z₀)** {{neden: Basıncın tam diferansiyelinde radyal ve düşey türevleri yerine koy ¦ İki tarafın integralini referans noktasından itibaren al}}

Basınç dışa doğru (r arttıkça) artar, yukarı doğru azalır.

### 3.2 Serbest yüzey şekli

Serbest yüzeyde P = P_atm ⇒ dz/dr = rω²/g ⇒ **z_s = z_s0 + ω²r²/(2g)**: serbest yüzey bir **dönel paraboloittir**.
Merkezden kenara yükseklik farkı: {{neden:  ¦ Eşbasınç yüzeyinde basınç diferansiyelini sıfırlayarak eğimi çek ¦ Eğim ifadesinin r değişkenine göre integralini al}}

**Δz = ω²R²/(2g)** {{neden: Kenar ile merkez yüksekliklerini çıkararak farkı yaz}}

Paraboloidin hacmi, aynı taban ve yükseklikteki silindirin hacminin yarısıdır. Sıvı hacmi korunduğundan (kap taşmıyorsa),
başlangıçtaki yükseklik h₀ ise:

**z_s(r) = h₀ − (ω²/(4g))(R² − 2r²)** {{neden: Sıvı hacminin korunumundan merkez yüksekliğini bulup z_s0 yerine yaz}}

- Merkezde sıvı ω²R²/(4g) kadar **alçalır**, kenarda aynı miktar **yükselir**.
- r = R/√2 ≈ 0,707R'de yüzey başlangıç yüksekliğinde kalır.

### Örnek 4: Dönen silindir

Yarıçapı 20 cm olan silindirik bir kapta su 40 cm yüksekliğindedir ve kap 120 dev/dk ile döndürülüyor.
- ω = 2π·120/60 ≈ 12,57 rad/s. {{neden: Devir sayısını açısal hıza çevir}}
- Δz = ω²R²/(2g) = 157,9·0,04/19,62 ≈ **0,322 m**. {{neden: Dönen kap yükseklik farkı bağıntısında verileri yerine koy}}
- Merkezde yükseklik: 0,40 − 0,161 ≈ **0,239 m**; kenarda: 0,40 + 0,161 ≈ **0,561 m**. Kabın taşmaması için yüksekliği en az 0,561 m olmalıdır. {{neden: Başlangıç yüksekliğinden toplam farkın yarısını çıkar ¦ Başlangıç yüksekliğine toplam farkın yarısını ekle}}
- Taban basıncının merkez ile kenar arasındaki farkı: ρω²R²/2 = 1000·157,9·0,04/2 ≈ **3,16 kPa** (= ρgΔz ile aynı).

### Örnek 5: Merkezde tabanın açığa çıkması

Aynı kapta su yüzeyi merkezde tabana değdiğinde ω²R²/(4g) = h₀ olur ⇒ ω = √(4gh₀)/R = √(4·9,81·0,4)/0,2 ≈ **19,8 rad/s** ≈ **189 dev/dk**.
Bu hesap, kenarda taşma olmadığı (kap yüksekliğinin en az 2h₀ olduğu) varsayımıyla geçerlidir. {{neden: Merkezdeki alçalmayı başlangıç yüksekliğine eşitle ¦ Eşitlikten ω değerini çekip devir sayısına çevir}}

## 4. Uygulamalar

- **Santrifüj döküm:** Dönen kalıpta erimiş metal dışa doğru yüksek basınçla itilir; boru ve gömlek üretiminde kullanılır.
- **Santrifüj ayırıcılar:** Dönme, yoğunluğu farklı fazları (krema–süt, kan bileşenleri) yoğunluk farkıyla ayırır; etkin "yerçekimi" rω² olur.
- **Sıvı aynalı teleskoplar:** Dönen cıva yüzeyinin paraboloit şekli, odaklayıcı ayna olarak kullanılabilir.
- **İvmeölçer olarak sıvı:** Bir U-tüpün iki kolu arasındaki seviye farkı, ivmeyi ölçmek için kullanılabilir: Δh = L·a_x/g (L: kollar arası yatay uzaklık).
- **Yakıt tankı tasarımı:** Uçak ve araç yakıt tanklarında ivmelenmede pompanın emme ağzının açıkta kalmaması için bölmeler ve emme noktası konumu bu hesaplarla belirlenir.

## 5. Problem çözme adımları

1. Koordinat eksenlerini seçin (z yukarı); ivme bileşenlerini işaretleriyle yazın.
2. Serbest yüzey eğimini (doğrusal ivme) ya da paraboloidi (dönme) belirleyin.
3. Hacmin korunumunu uygulayarak yüzeyin konumunu bulun (taşma, tabanın açılması kontrolü).
4. Gerekirse basıncı P = P₀ − ρa_x x − ρ(g + a_z)z ya da P = P₀ + ρω²r²/2 − ρgz ile hesaplayın.
5. Kuvvet isteniyorsa basıncı ilgili yüzeyde integre edin (düzlem yüzey için ağırlık merkezi basıncı × alan).

## 6. Kapalı kaplar

Kap tamamen doluysa ve kapağı kapalıysa serbest yüzey oluşmaz; ancak basınç dağılımı aynı denklemlere uyar. Bu durumda referans
noktasının basıncı (örneğin kapaktaki bir delikteki atmosfer basıncı) bilinerek P(x, z) ya da P(r, z) bulunur. Örneğin kapağının
merkezinde küçük bir delik bulunan tam dolu dönen bir silindirde merkezdeki kapak basıncı atmosferiktir; kapak kenarında basınç
ρω²R²/2 kadar daha büyük olur ve kapağa yukarı doğru net bir kuvvet etkir. Bu kuvvet, basıncı kapak alanında integre ederek bulunur:
F = ∫₀ᴿ (ρω²r²/2)·2πr dr = **πρω²R⁴/4**.

## 7. Ek çözümlü örnekler

### Örnek 6: Frenleyen tanker

Boyu 6 m, yüksekliği 2 m olan açık bir tankta 1,5 m su vardır. Kamyon 90 km/h (25 m/s) hızdan 8 s'de düzgün yavaşlayarak duruyor.
- İvmenin büyüklüğü a = 25/8 = 3,125 m/s², yönü geriye doğrudur; bu nedenle su **öne** yığılır.
- tan θ = 3,125/9,81 ≈ 0,319. Taşma yokmuş gibi hesaplanan yükselme (L/2)tan θ = 3·0,319 ≈ 0,956 m. {{neden: Serbest yüzey eğimini yatay ivmenin yerçekimine oranından bul ¦ Yarı uzunluk ile yüzey eğimini çarp}}
- Boşluk yalnızca 0,5 m olduğundan su **taşar**. Taşmaması için tank en az 1,5 + 0,956 ≈ **2,46 m** yüksekliğinde olmalı ya da tank
  iki bölmeye ayrılmalıdır. Tank 3 m'lik iki bölmeye ayrılırsa her bölmede yükselme 1,5·0,319 ≈ 0,48 m olur ve taşma önlenir.

### Örnek 7: Taşma sonrası kalan su

Boyu 2 m, yüksekliği 1 m olan açık bir tankta 0,8 m su varken tank 6 m/s² ile hızlandırılıyor. tan θ ≈ 0,612'dir.
Taşma yokmuş gibi arka uçta yükselme 0,612 m olurdu; bu, 0,2 m'lik boşluğu aştığı için su taşar. Taşmadan sonra serbest yüzey
arka duvarın üst kenarından geçer. Yüzey bu noktadan öne doğru 1 m düşmek için 1/0,612 ≈ 1,635 m yatay yol alır; bu değer tank
boyundan küçük olduğundan ön tabanın bir kısmı açığa çıkar. Tankta kalan su, kesiti dik üçgen olan bir hacimdir:
birim genişlik için 0,5·1·1,635 ≈ 0,818 m²; başlangıçta 1,6 m² olduğundan **0,78 m³/m** su taşar.

### Örnek 8: Duvar kuvvetleri ve Newton'un ikinci yasası

Genişliği 1 m, boyu 3 m olan tankta 1 m su varken tank 3 m/s² ile hızlanıyor (Örnek 1'deki tank). Arka duvarda su 1,459 m,
ön duvarda 0,541 m yüksekliğindedir. Düşey doğrultuda a_z = 0 olduğundan duvarlardaki basınç dağılımı hidrostatiktir:
- F_arka = ρgbh²/2 = 9810·1,459²/2 ≈ **10 437 N** {{neden: Arka duvardaki hidrostatik kuvvet bağıntısında verileri yerine koy}}
- F_ön = 9810·0,541²/2 ≈ **1437 N** {{neden: Ön duvardaki hidrostatik kuvvet bağıntısında verileri yerine koy}}

Fark 9000 N'dur ve suyun kütlesi (3000 kg) ile ivmenin (3 m/s²) çarpımına tam olarak eşittir. Bu, rijit cisim hareketi
çözümünün Newton'un ikinci yasasıyla tutarlı olduğunu gösteren güzel bir denetimdir.

### Örnek 9: Dönen U-tüp

Bir U-tüpün bir kolu düşey dönme ekseni üzerinde, diğer kolu eksenden 30 cm uzakta olsun; tüp 8 rad/s ile dönüyor. İki koldaki
serbest yüzey aynı atmosfer basıncında olduğundan aynı paraboloit üzerinde bulunur: Δz = ω²(r₂² − r₁²)/(2g) = 64·0,09/19,62 ≈ **0,294 m**.
Dış koldaki sıvı daha yüksektir. Seviye farkı ölçülerek açısal hız bulunabilir; bu düzenek basit bir takometre gibi kullanılabilir.

### Örnek 10: Taşmanın başladığı dönme hızı

Yarıçapı 20 cm, yüksekliği 50 cm olan bir silindirde su 30 cm yüksekliğindedir. Kenardaki yükselme ω²R²/(4g) = 0,2 m olduğunda
taşma başlar: ω = √(4·9,81·0,2)/0,2 ≈ **14,0 rad/s** (≈ 134 dev/dk). Bu anda merkezde su yüksekliği 0,3 − 0,2 = 0,1 m'dir;
taban açığa çıkmadığından hacim korunumu formülünün kullanılması geçerlidir.

### Örnek 11: Hızlanan otomobilde kahve fincanı

Çapı 8 cm olan bir fincandaki kahve, otomobil 3 m/s² ile hızlanırken taşmamalıdır. Serbest yüzeyin eğimi

tan θ = a_x/g = 3/9,81 ≈ 0,306 ⇒ θ ≈ **17,0°** {{neden: Doğrusal ivmelenen sıvıda yüzey eğimi bağıntısını uygula ¦ Eğim değerinin ters tanjantını alarak açıyı bul}}

Hacim korunduğundan yüzey fincanın merkezi etrafında döner; arka duvardaki yükselme Δz = (D/2)·tan θ = 0,04·0,306 ≈ **1,22 cm** olur. Kahve seviyesi ağzın en az 1,22 cm altında değilse taşma başlar. Frenleme sırasında ivme ters döndüğünden yüzey bu kez öne doğru eğilir.

### Örnek 12: Laboratuvar karıştırıcısında yüzey çukuru

Yarıçapı 10 cm olan silindirik bir kap 300 dev/dk ile kendi ekseni etrafında dönüyor. ω = 300·2π/60 ≈ 31,4 rad/s. Merkez ile duvar arasındaki serbest yüzey yükseklik farkı {{neden: Devir sayısını açısal hıza çevir}}

Δz = ω²R²/(2g) = 31,4²·0,1²/19,62 ≈ **0,503 m** {{neden: Dönen kap yükseklik farkı bağıntısında verileri yerine koy}}

Durgun su seviyesine göre duvardaki yükselme ve merkezdeki alçalma bunun yarısı kadar, yaklaşık 0,25 m'dir. Kabın taşmaması için durgun seviyenin üstünde en az 0,25 m boşluk bulunmalı; merkezde tabanın açığa çıkmaması için de durgun su yüksekliği en az 0,25 m olmalıdır.

### Örnek 13: Aşağı yönde ivmelenen asansör

1 m su bulunan bir kova, aşağı yönde 4 m/s² ivmeyle hareket eden asansördedir. Düşey yönde rijit cisim hareketi için ∂P/∂z = −ρ(g + a_z) yazılır; a_z = −4 m/s² olduğundan

P_taban = ρ(g + a_z)h = 1000·(9,81 − 4)·1 ≈ **5,81 kPa** (gösterge) {{neden: Düşey ivmeli hidrostatik basınç bağıntısında aşağı ivmeyi eksi al}}

Asansör yukarı yönde 4 m/s² ile ivmelenseydi P_taban = 1000·13,81·1 ≈ 13,8 kPa olurdu. Serbest düşmede (a_z = −g) kap içindeki basınç her yerde yüzey basıncına eşit olur; hidrostatik basınç farkı ortadan kalkar. {{neden: Yukarı ivmede yerçekimi ile ivmeyi toplayarak basıncı bul}}

Bu örnek, rijit cisim hareketinde etkin yerçekimi ivmesinin g yerine (g + a_z) olduğunu ve hidrostatik bağıntıların bu düzeltmeyle aynen kullanılabileceğini gösterir.

## 8. Sık yapılan hatalar

- **İvmenin yönünü karıştırmak:** Sıvı ivmenin **tersi** yönde yığılır; öne doğru hızlanan kapta sıvı arkada yükselir. Frenleme (a_x < 0) durumunda öne yığılır.
- **Düşey ivmeyi unutmak:** Eğim tan θ = a_x/(g + a_z) ile hesaplanır; a_z sıfır değilse paydaya eklenir.
- **Paraboloidde hacim korumasını yanlış kullanmak:** Merkez ve kenar başlangıç seviyesinden eşit miktarda (Δz/2) sapar; ancak bu yalnızca sıvı taşmadığında ve taban açığa çıkmadığında geçerlidir.
- **ω'yı dev/dk olarak kullanmak:** Formüllerde ω rad/s olmalıdır: ω = 2πn/60.

## Özet

- Rijit cisim hareketinde kayma gerilmesi yoktur: −∇P + ρg⃗ = ρa⃗.
- Doğrusal ivmede P = P₀ − ρa_x x − ρ(g + a_z)z; serbest yüzey düzlemdir, tan θ = a_x/(g + a_z). {{neden: -}}
- Serbest düşmede sıvı içindeki basınç üniformdur.
- Dönen kapta P = P₀ + ρω²r²/2 − ρgz; serbest yüzey paraboloittir, Δz = ω²R²/(2g); merkez ve kenar başlangıç seviyesinden ω²R²/(4g) kadar sapar. {{neden: -}}
- Paraboloidin hacmi çevreleyen silindirin yarısıdır.

## Sınavda nasıl çıkar?

- Hızlanan ya da frenleyen tanklarda serbest yüzey açısı, taşma ivmesi, taban basınçları ve ön/arka duvar kuvvetleri.
- Asansör ve rampa problemlerinde etkin yerçekimi.
- Dönen silindirde yüzey şekli, taşma veya tabanın görünme hızı, taban basınç dağılımı.
- Tam dolu dönen kapta kapak kuvveti.
