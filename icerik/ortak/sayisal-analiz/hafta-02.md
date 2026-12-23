# 2. Hafta: Taylor Serisi, Kesme Hatası ve Hata Yayılımı

## kolay

? coktan
Taylor serisi x = 0 noktası etrafında açıldığında elde edilen seriye ne ad verilir?
- Fourier serisi
- Laurent serisi
* Maclaurin serisi
- Binom serisi
- Geometrik seri
> Maclaurin serisi, açılım noktası xᵢ = 0 olan Taylor serisidir.

? coktan
Bir yöntemin kesme hatası O(h²) ise adım büyüklüğü h yarıya indirildiğinde hata yaklaşık ne olur?
- Değişmez
- Yarıya iner
* Dörtte birine iner
- Sekizde birine iner
- İki katına çıkar
> Hata h² ile orantılı olduğu için (h/2)² = h²/4.

? coktan
f(x) = √x fonksiyonunun koşul sayısı KS = x f′(x)/f(x) kaçtır?
- 2
- 1
- x
* 1/2
- √x
> KS = x·(1/(2√x))/√x = 1/2; karekök girdi bağıl hatasını yarıya indirir. {{neden: Koşul sayısı tanımında f ve türevini yerine koyup sadeleştir}}

? coktan
e^x fonksiyonunun x = 0 etrafındaki birinci mertebe Taylor yaklaşımıyla e^0,1 kaç bulunur?
- 1
* 1,1
- 1,105
- 1,1052
- 0,9
> e^x ≈ 1 + x ⇒ e^0,1 ≈ 1,1 (gerçek değer 1,105171). {{neden: Sıfır etrafında birinci mertebe Taylor açılımını yaz ¦ Verilen x değerini doğrusal yaklaşımda yerine koy}}

? coktan
Taylor serisinin n. mertebe kalan terimi Rₙ, adım büyüklüğü h'nin hangi kuvvetiyle orantılıdır?
- hⁿ
- h^(n−1)
* h^(n+1)
- h²
- h
> Rₙ = f⁽ⁿ⁺¹⁾(ξ)h^(n+1)/(n+1)! = O(h^(n+1)). {{neden: Lagrange kalan teriminden adım büyüklüğünün kuvvetini oku}}

? dy
Üçüncü dereceden bir polinomun üçüncü mertebe Taylor açılımı polinomu tam olarak verir.
= doğru
> Dördüncü ve daha yüksek türevler sıfır olduğu için kalan terim sıfırdır.

? dy
Koşul sayısı, kullanılan algoritmanın bir özelliğidir.
= yanlış
> Koşul sayısı problemin (fonksiyonun) özelliğidir; algoritmanın özelliği kararlılıktır.

? klasik
f(x) = x² fonksiyonunun x = 3'teki değerini xᵢ = 2 noktasından birinci ve ikinci mertebe Taylor yaklaşımlarıyla tahmin ediniz; hataları bulunuz.
= h = 1; f(2) = 4, f′(2) = 4, f″ = 2. Birinci mertebe: 4 + 4·1 = **8**, Eₜ = 9 − 8 = 1. İkinci mertebe: 8 + 2·1²/2 = **9**, Eₜ = 0. Puanlama: türevler 1, her tahmin 1,5, hatalar 1. {{neden: Hedef noktadan başlangıç noktasını çıkarıp adım büyüklüğünü bul ¦ Başlangıç noktasında fonksiyon ve türev değerlerini çıkar ¦ İlk iki Taylor terimini topla ve gerçek değerle karşılaştır ¦ İkinci türev terimini ekleyip kalan hatayı kontrol et}}
> İkinci dereceden polinom ikinci mertebe açılımla tam bulunur.

? klasik
e^0,2 değerini x = 0 etrafındaki birinci ve ikinci mertebe Taylor yaklaşımlarıyla hesaplayınız ve gerçek bağıl hataları bulunuz (e^0,2 = 1,221403).
= Birinci mertebe: 1 + 0,2 = **1,2**, εₜ = (1,221403 − 1,2)/1,221403 ≈ **%1,75**. İkinci mertebe: 1,2 + 0,04/2 = **1,22**, εₜ ≈ **%0,115**. Puanlama: her tahmin 1,5, her hata 1. {{neden: İlk iki Taylor terimini topla ve gerçek bağıl hatayı bul ¦ İkinci mertebe terimini ekleyip yeni bağıl hatayı çıkar}}
> Her ek terim hatayı yaklaşık bir mertebe azaltmıştır.

? klasik
Bir kürenin yarıçapı r = 10 ± 0,1 cm ölçülmüştür. Hacmi ve hacimdeki belirsizliği birinci mertebe hata yayılımıyla bulunuz (4 anlamlı basamak).
= V = (4/3)πr³ = **4189 cm³**. ΔV ≈ |dV/dr|Δr = 4πr²Δr = 4π·100·0,1 ≈ **125,7 cm³**. Bağıl hata ≈ %3,0 = 3·(%1). Puanlama: V 1, türev 2, ΔV 1, yorum 1. {{neden: Küre hacmi formülünde yarıçapı yerine koy ¦ Birinci mertebe hata yayılımında hacmin türevini kullan ¦ Hacim belirsizliğini hacme bölerek yüzde hatayı bul}}
> Hacim yarıçapın küpü olduğundan bağıl hata 3 katına çıkar.

? klasik
f(x) = x⁵ fonksiyonunun koşul sayısını bulunuz ve anlamını açıklayınız.
= KS = x·5x⁴/x⁵ = **5**. Girdi x'teki bağıl hata sonuçta yaklaşık 5 kat büyümüş olarak görünür; örneğin x'te %0,1 hata, x⁵'te yaklaşık %0,5 hata verir. Puanlama: hesap 3, yorum 2.
> xⁿ için koşul sayısı her zaman n'dir.

? klasik
Kesme hatası ile yuvarlama hatasını tanımlayınız; her biri için birer örnek veriniz.
= Kesme hatası: kesin bir matematiksel işlemin yaklaşık bir işlemle değiştirilmesinden doğar (örnek: e^x serisini 4 terimde kesmek, türevi ileri farkla almak). Yuvarlama hatası: sayıların sınırlı basamakla saklanmasından doğar (örnek: 1/3'ün 0,3333 olarak saklanması, π'nin 3,1416 alınması). Puanlama: her tanım 2, örnekler 1.
> Kesme hatası yöntemin, yuvarlama hatası bilgisayarın sınırlılığından kaynaklanır.

? klasik
u = 5,0 ± 0,1 ve v = 3,0 ± 0,2 ölçülmüştür. u + v ve u − v için belirsizlikleri bulunuz; hangisinin bağıl hatası daha büyüktür?
= Toplama ve çıkarmada mutlak hatalar toplanır: Δ = 0,1 + 0,2 = 0,3. u + v = **8,0 ± 0,3** (bağıl %3,75); u − v = **2,0 ± 0,3** (bağıl **%15**). Fark işleminin bağıl hatası daha büyüktür. Puanlama: kural 1, iki sonuç 2+1, yorum 1. {{neden:  ¦ Toplamı yaz ve mutlak hatayı toplama bölüp bağıl hatayı bul ¦ Farkı yaz ve mutlak hatayı farka bölüp bağıl hatayı bul}}
> Sonuç küçüldükçe aynı mutlak hata daha büyük bağıl hata demektir.

? klasik
Kesme hatası O(h²) olan bir yöntem h = 0,1 için 0,004 hata vermektedir. h = 0,05 ve h = 0,025 için beklenen hataları tahmin ediniz.
= Hata ≈ C·h² ⇒ C = 0,004/0,01 = 0,4. h = 0,05: 0,4·0,0025 = **0,001**; h = 0,025: 0,4·0,000625 = **0,00025**. Her yarılamada hata 4 kat azalır. Puanlama: C 2, her tahmin 1,5. {{neden: İkinci mertebe kesme hatasını orantı sabitiyle ifade et ¦ Verilen adım ve hatadan orantı sabitini çek ¦ Yeni adım büyüklüğünün karesini sabitle çarp ¦ Aynı bağıntıyı küçültülen son adım için uygula}}
> Bu tahmin, yuvarlama hatasının baskın olmadığı adım aralığında geçerlidir.

## orta

? coktan
f(x) = ln x fonksiyonu xᵢ = 1 etrafında ikinci mertebe Taylor açılımıyla (h = 0,1) yaklaşık hesaplanırsa ln(1,1) için hangi değer bulunur?
- 0,1
- 0,0953
* 0,095
- 0,105
- 0,0905
> f(1) = 0, f′(1) = 1, f″(1) = −1 ⇒ 0 + 0,1 − 0,01/2 = 0,095 (gerçek değer 0,0953102). {{neden: Başlangıç noktasında fonksiyon ve ilk iki türevi belirle ¦ Türevleri ve adım büyüklüğünü ikinci mertebe Taylor açılımına yerleştir}}

? coktan
f(x) = ln x fonksiyonunun x = 1,05'teki koşul sayısı yaklaşık kaçtır?
- 0,05
- 1,05
- 1
* 20,5
- 105
> KS = x·(1/x)/ln x = 1/ln 1,05 ≈ 20,5. x = 1 yakınında ln x kötü koşulludur. {{neden: Koşul sayısı formülünde ln x ve türevini yerine koy ¦ }}

? coktan
P = V²/R formülünde V = 12 ± 0,1 V ve R = 4 ± 0,04 Ω ölçülmüştür. Birinci mertebe hata yayılımıyla P'deki belirsizlik kaç W'tır?
- 0,36
- 0,60
- 0,24
* 0,96
- 1,44
> ∂P/∂V = 2V/R = 6 ⇒ 6·0,1 = 0,6; |∂P/∂R| = V²/R² = 9 ⇒ 9·0,04 = 0,36; toplam 0,96 W (P = 36 W). {{neden: Gücün gerilime göre kısmi türevini alıp değerleri koy ¦ Gerilim kısmi türevini gerilim belirsizliğiyle çarp ¦ Gücün dirence göre kısmi türevinin mutlak değerini al ¦ Direnç kısmi türevini direnç belirsizliğiyle çarp ¦ İki hata katkısını toplayarak toplam belirsizliği bul}}

? coktan
sin(0,2) değeri x − x³/6 ile hesaplanıyor. Alterne seri özelliğine göre kesme hatası için uygun üst sınır hangisidir?
- 0,2³/6 ≈ 1,33×10⁻³
* 0,2⁵/120 ≈ 2,67×10⁻⁶
- 0,2⁴/24 ≈ 6,67×10⁻⁵
- 0,2⁷/5040 ≈ 2,5×10⁻⁹
- 0,2²/2 = 0,02
> Atılan ilk terim x⁵/5!'dir; alterne seride hata bu terimden küçüktür.

? coktan
Merkezi fark türev formülü f′(xᵢ) ≈ [f(xᵢ₊₁) − f(xᵢ₋₁)]/(2h)'nin kesme hatası mertebesi nedir?
- O(h)
* O(h²)
- O(h³)
- O(h⁴)
- O(1)
> Taylor açılımları çıkarılınca çift dereceli terimler sadeleşir; ilk hata terimi −f‴(ξ)h²/6'dır.

? dy
İki büyüklüğün çarpımında, birinci mertebe yaklaşımla bağıl hatalar toplanır.
= doğru
> Δ(uv)/(uv) ≈ Δu/u + Δv/v. {{neden: Çarpımın birinci mertebe bağıl hata yayılım bağıntısını yaz}}

? dy
Sayısal türevde adım büyüklüğü h ne kadar küçültülürse sonuç o kadar doğru olur.
= yanlış
> h çok küçülünce yakın sayıların çıkarılmasından doğan yuvarlama hatası baskın olur; bir en iyi adım vardır.

? klasik
f(x) = x³ − 2x² + x fonksiyonunun x = 2'deki değerini xᵢ = 1 noktasından sıfırıncı, birinci, ikinci ve üçüncü mertebe Taylor yaklaşımlarıyla bulunuz.
= h = 1. f(1) = 0; f′(x) = 3x² − 4x + 1 ⇒ f′(1) = 0; f″(x) = 6x − 4 ⇒ f″(1) = 2; f‴ = 6. Mertebe 0: **0**; 1: 0 + 0 = **0**; 2: 0 + 2/2 = **1**; 3: 1 + 6/6 = **2**. Gerçek f(2) = 8 − 8 + 2 = 2; üçüncü mertebe kesindir. Puanlama: türevler 2, tahminler 2, kontrol 1. {{neden: Hedef ve başlangıç noktaları arasındaki adım farkını al ¦ Başlangıç noktasındaki fonksiyon değerini çıkar ¦ Polinomun birinci türevini al ¦ Birinci türevi başlangıç noktasında değerlendir ¦ İkinci türevi al ¦ İkinci türevi başlangıç noktasında değerlendir ¦ Üçüncü türevi al, polinomda sabit çıkar ¦ Sıfırıncı ve birinci mertebe Taylor terimlerini ekle ¦ Önceki yaklaşıma ikinci mertebe Taylor terimini ekle ¦ Üçüncü mertebe terimini ekleyip son yaklaşımı elde et ¦ Gerçek değerle karşılaştırarak üçüncü dereceden polinomda tamlığı doğrula}}
> Birinci mertebede iyileşme olmaması, x = 1'in yerel minimum (f′ = 0) olmasındandır.

? klasik
Bir dikdörtgen levhanın boyları L = 20 ± 0,05 cm ve W = 10 ± 0,02 cm'dir. Alanı, mutlak ve bağıl belirsizliğini bulunuz.
= A = 200 cm². ΔA ≈ W·ΔL + L·ΔW = 10·0,05 + 20·0,02 = 0,5 + 0,4 = **0,9 cm²**. Bağıl: 0,9/200 = **%0,45** (= %0,25 + %0,2). Puanlama: A 1, kısmi türevler 2, ΔA 1, bağıl 1. {{neden: Dikdörtgenin boy ve enini çarparak alanı bul ¦ Kısmi türevlerle birinci mertebe mutlak alan belirsizliğini yaz ¦ Mutlak belirsizliği alana bölüp yüzdeye çevir}}
> Çarpımda bağıl hatalar toplanır.

? klasik
√(x + 1) − √x ifadesini x = 500 için 4 anlamlı basamaklı aritmetikle doğrudan ve eşlenikle yeniden yazılmış biçimde hesaplayınız; gerçek değer 0,0223495 ile karşılaştırınız.
= Doğrudan: √501 = 22,38; √500 = 22,36 ⇒ **0,02** (yalnızca 1 anlamlı basamak, hata yaklaşık %10,5). Yeniden yazılmış: 1/(√501 + √500) = 1/44,74 = **0,02235** (4 basamak doğru). Puanlama: doğrudan 2, eşlenik 2, yorum 1. {{neden: İlk karekökü dört anlamlı basamağa yuvarla ¦ İkinci karekökü dört anlamlı basamağa yuvarla ¦ Yakın iki sayıyı çıkarınca anlamlı basamak kaybı oluşur ¦ Eşlenikle çarparak çıkarmayı toplamaya çevirip kaybı önle}}
> Eşlenikle çarpmak çıkarma işlemini toplamaya çevirerek anlamlı basamak kaybını önler.

? klasik
f(x) = e^x için x = 10'daki ve g(x) = 1/(1 − x) için x = 0,99'daki koşul sayılarını hesaplayıp yorumlayınız.
= KS_f = x·e^x/e^x = **10**: x'teki bağıl hata 10 kat büyür. KS_g = x·[1/(1 − x)²]/[1/(1 − x)] = x/(1 − x) = 0,99/0,01 = **99**: x = 1'e yakınken g kötü koşulludur. Puanlama: her KS 2, yorum 1. {{neden: Koşul sayısı tanımında üstel fonksiyon ve türevini yerine koy ¦ g fonksiyonu ve türevini koşul sayısı formülünde sadeleştir}}
> Payda sıfıra yaklaşan ifadeler tipik kötü koşul kaynağıdır.

? klasik
e değerini Maclaurin serisinin ilk 5 terimiyle (x⁴/4!'e kadar) hesaplayınız. Kalan terim formülüyle hata üst sınırını bulup gerçek hatayla karşılaştırınız.
= Toplam: 1 + 1 + 0,5 + 0,166667 + 0,041667 = **2,708333**. R₄ = e^ξ·1⁵/5!, 0 < ξ < 1 ⇒ |R₄| ≤ e/120 ≈ **0,02265**. Gerçek hata 2,718282 − 2,708333 = **0,009948**; sınırın altındadır. Puanlama: toplam 1, sınır 2, gerçek hata 1, yorum 1. {{neden: Maclaurin serisinin ilk beş terimini topla ¦ Dördüncü mertebe Lagrange kalan terimini yaz ¦ Üstel fonksiyonun aralıktaki en büyük değerini alarak üst sınır bul ¦ Gerçek değerden yaklaşık toplamı çıkarıp üst sınırla karşılaştır}}
> Kalan terim sınırı kötü durum tahminidir; gerçek hata genellikle daha küçüktür.

? klasik
Merkezi fark türevinde toplam hata |E| ≤ ε/h + h²M/6 ile verilir. Tek duyarlık (ε ≈ 10⁻⁷) ve M = 1 için en iyi adımı türetiniz ve hesaplayınız.
= dE/dh = −ε/h² + hM/3 = 0 ⇒ h³ = 3ε/M ⇒ **h_opt = (3ε/M)^(1/3)**. Sayısal: (3×10⁻⁷)^(1/3) ≈ **6,69×10⁻³**. Daha küçük h'de yuvarlama, daha büyükte kesme hatası baskındır. Puanlama: türetme 3, sayısal değer 1, yorum 1. {{neden: En küçük hata için toplam hatanın h'ye göre türevini sıfırla ¦ Türev denkleminde h'nin küpünü yalnız bırak ¦ İki tarafın küpkökünü alarak en iyi adımı bul ¦ Verilen makine epsilonu ve M değerini formülde yerine koy}}
> Çift duyarlıkta aynı formül yaklaşık 10⁻⁵ mertebesinde h verir.

? klasik
Basit sarkacın periyodu T = 2π√(L/g)'dir. L = 1,00 ± 0,01 m ve g = 9,81 m/s² (kesin) için T'yi ve ΔT'yi bulunuz (4 ondalık).
= T = 2π√(1/9,81) = **2,0061 s**. dT/dL = π/√(Lg) = T/(2L) ⇒ ΔT ≈ (2,0061/2)·0,01 = **0,0100 s**. Bağıl hata %0,5 = (1/2)·%1. Puanlama: T 1, türev 2, ΔT 1, yorum 1. {{neden: Verilen uzunluk ve yerçekimini periyot formülüne koy ¦ Periyodun uzunluğa göre türevini al ¦ Birinci mertebe hata yayılımıyla periyot belirsizliğini bul ¦ Periyot belirsizliğini periyoda bölüp yüzde hatayı çıkar}}
> Karekök bağımlılığı bağıl hatayı yarıya indirir (koşul sayısı 1/2).

## zor

? coktan
x² + 1000x + 1 = 0 denklemi 4 anlamlı basamaklı aritmetikle çözülüyor. Küçük (mutlak değerce) kökü doğru veren hesap ve sonucu hangisidir?
- (−b + √(b² − 4ac))/(2a) = 0
- (−b + √(b² − 4ac))/(2a) = −0,001
- (−b − √(b² − 4ac))/(2a) = −1000
* −2c/(b + √(b² − 4ac)) = −0,001000
- −2c/(b − √(b² − 4ac)) = −1000
> b² − 4ac = 999 996 → 1,000×10⁶, kök 1000; standart formül 0 verir. −2c/(b + √…) = −2/2000 = −0,001000; gerçek kök −0,0010000010. {{neden: Dört basamağa yuvarlama yüzünden paydaki çıkarma sıfırlanır ¦ Eşlenikle türetilen alternatif formülle çıkarmayı toplamaya çevir}}

? coktan
f(x) = x − 1 fonksiyonunun x = 1,001'deki koşul sayısı kaçtır?
- 0,001
- 1
- 1,001
- 100
* 1001
> KS = x·1/(x − 1) = 1,001/0,001 = 1001. Çıkarma, x ≈ 1 iken son derece kötü koşulludur. {{neden: Koşul sayısı formülünde f ve türevini yerine koy ¦ }}

? coktan
Kesme hatası O(h⁴) olan bir yöntem h = 0,2 için 3,2×10⁻³ hata vermektedir. h = 0,1 için beklenen hata yaklaşık kaçtır?
- 1,6×10⁻³
- 8×10⁻⁴
- 4×10⁻⁴
* 2×10⁻⁴
- 1×10⁻⁴
> h yarıya inince hata 2⁴ = 16 kat azalır: 3,2×10⁻³/16 = 2×10⁻⁴.

? coktan
İleri fark türevinde toplam hata yaklaşık 2ε/h + hM/2 ile verilir. ε = 10⁻¹⁶ ve M = 1 için en iyi adım yaklaşık kaçtır?
- 10⁻¹⁶
- 10⁻⁵
* 2×10⁻⁸
- 10⁻⁴
- 0,01
> −2ε/h² + M/2 = 0 ⇒ h = 2√(ε/M) = 2×10⁻⁸. {{neden: Toplam hatanın h'ye göre türevini sıfıra eşitle ¦ Denklemden h'yi çekip verilen değerleri yerine koy}}

? coktan
ln x fonksiyonunun xᵢ = 1 etrafındaki üçüncü mertebe Taylor yaklaşımı ile ln(1,5) kaç bulunur?
- 0,5
- 0,375
- 0,405465
* 0,416667
- 0,458333
> f′(1) = 1, f″(1) = −1, f‴(1) = 2 ⇒ 0,5 − 0,25/2 + 2·0,125/6 = 0,5 − 0,125 + 0,041667 = 0,416667 (gerçek 0,405465). {{neden: Başlangıç noktasında ln x'in ilk üç türevini bul ¦ Türevleri ve adım büyüklüğünü üçüncü mertebe Taylor açılımına koy}}

? dy
Kararlı bir algoritma, kötü koşullu bir problemde de girdideki küçük hatalara karşı her zaman doğru sonuç verir.
= yanlış
> Kötü koşul problemin özelliğidir; girdideki küçük hata sonuçta büyür ve en iyi algoritma bile bunu gideremez.

? dy
Küçük x değerlerinde 1 − cos x yerine 2sin²(x/2) hesaplamak anlamlı basamak kaybını önler.
= doğru
> İki ifade matematiksel olarak eşittir, ancak ikincisi yakın sayıların çıkarılmasını içermez.

? klasik
Taylor açılımlarını kullanarak f′(xᵢ) ≈ [f(xᵢ₊₁) − f(xᵢ₋₁)]/(2h) merkezi fark formülünü türetiniz ve kesme hatasının O(h²) olduğunu gösteriniz.
= f(xᵢ₊₁) = f + f′h + f″h²/2 + f‴h³/6 + …; f(xᵢ₋₁) = f − f′h + f″h²/2 − f‴h³/6 + …. Çıkarılırsa f(xᵢ₊₁) − f(xᵢ₋₁) = 2f′h + f‴h³/3 + … ⇒ f′(xᵢ) = [f(xᵢ₊₁) − f(xᵢ₋₁)]/(2h) − **f‴(ξ)h²/6** − …. İlk ihmal edilen terim h² ile orantılıdır ⇒ **O(h²)**. Puanlama: açılımlar 2, çıkarma 2, mertebe 1. {{neden: İleri nokta için Taylor açılımını yaz ¦ Geri nokta için eksi h ile Taylor açılımını yaz ¦ İki açılımı çıkararak çift kuvvetli terimleri yok et ¦ Birinci türevi yalnız bırakmak için iki tarafı böl ¦  ¦ Baskın kesme hatası teriminden hata mertebesini yaz}}
> İleri farkta f″ terimi sadeleşmediği için hata O(h)'dir.

? klasik
x² + 1000x + 1 = 0 denkleminin küçük kökünü 4 anlamlı basamaklı aritmetikle standart formül ve alternatif formülle hesaplayınız; farkın nedenini açıklayınız. (Gerçek kök −0,0010000010.)
= b² − 4ac = 10⁶ − 4 = 999 996 → 4 basamakta 1,000×10⁶; kök **1000**. Standart: (−1000 + 1000)/2 = **0** (%100 hata). Alternatif: x = −2c/(b + √(b² − 4ac)) = −2/2000 = **−0,001000** (4 basamak doğru). Neden: −b + √(b² − 4ac) yakın iki sayının çıkarılmasıdır; 4ac terimi yuvarlamada kaybolur ve anlamlı basamakların tamamı yok olur. Alternatif formül pay ve paydayı eşlenikle çarparak çıkarmayı toplamaya çevirir. Puanlama: iki hesap 2+2, açıklama 1. {{neden: Diskriminantı dört anlamlı basamağa yuvarlayıp karekökünü al ¦ Standart kök formülünde yakın sayılar çıkarılınca sonuç sıfırlanır ¦ Eşlenikle elde edilen alternatif formülde değerleri yerine koy}}
> Büyük kök (−b − √…)/(2a) = −1000 ile güvenle hesaplanabilir.

? klasik
f(x) = tan x fonksiyonunun x = 1,5'teki koşul sayısını hesaplayınız (4 anlamlı basamak). x'te %0,01'lik bağıl hata, f'de yaklaşık yüzde kaçlık hataya yol açar?
= tan 1,5 = 14,10; f′ = 1 + tan²x = 199,9. KS = x f′/f = 1,5·199,9/14,10 ≈ **21,26**. Sonuçtaki bağıl hata ≈ 21,26·%0,01 ≈ **%0,213**. Puanlama: türev 1, KS 2, hata tahmini 2. {{neden: Verilen noktada fonksiyon değerini al ¦ Tanjantın türev özdeşliğiyle türev değerini çıkar ¦ Fonksiyon ve türev değerlerini koşul sayısı formülüne koy ¦ Girdi bağıl hatasını koşul sayısıyla çarp}}
> x, π/2'ye yaklaştıkça koşul sayısı hızla büyür (x = 1,57'de yaklaşık 1970).

? klasik
Bir dirençte harcanan güç P = I²R'dir. I = 2,0 ± 0,05 A, R = 50 ± 1 Ω için P'yi, mutlak ve bağıl belirsizliğini bulunuz; hangi ölçümün iyileştirilmesi daha etkili olur?
= P = 4·50 = **200 W**. ∂P/∂I = 2IR = 200 ⇒ 200·0,05 = 10 W; ∂P/∂R = I² = 4 ⇒ 4·1 = 4 W. ΔP ≈ **14 W**, bağıl **%7** (= 2·%2,5 + %2). Akım ölçümü baskın katkıyı verir (10 W), önce o iyileştirilmelidir. Puanlama: P 1, kısmi türevler 2, ΔP 1, yorum 1. {{neden: Akım ve direnç değerlerini güç formülünde yerine koy ¦ Gücün akıma göre kısmi türevini al ¦ Akım kısmi türevini akım belirsizliğiyle çarp ¦ Gücün dirence göre kısmi türevini al ¦ Direnç katkısını ekleyip toplam ve bağıl belirsizliği bul}}
> Karesel giren değişkenin bağıl hatası ikiyle çarpılarak sonuca yansır.

? klasik
f(x) = e^(−x) fonksiyonunun x = 1'deki değerini xᵢ = 0,5 noktasından (h = 0,5) sıfırıncı ile üçüncü mertebe arası Taylor yaklaşımlarıyla hesaplayınız; her mertebe için |εₜ|'yi bulunuz (e^(−1) = 0,367879, e^(−0,5) = 0,606531).
= Türevler: f⁽ᵏ⁾(0,5) = (−1)ᵏ·0,606531. Mertebe 0: 0,606531 (|εₜ| %64,9); 1: 0,606531 − 0,303265 = 0,303265 (%17,6); 2: + 0,075816 = 0,379082 (%3,05); 3: − 0,012636 = **0,366446** (%0,390). Puanlama: türevler 1, her mertebe 1. {{neden: Üstel fonksiyonun art arda türevlerinin işaret değişimini yaz ¦ Sıfırıncı ve birinci mertebe yaklaşımlarla bağıl hataları çıkar ¦ İkinci mertebe Taylor terimini ekleyip hatayı güncelle ¦ Üçüncü mertebe terimini ekleyip son bağıl hatayı bul}}
> Terimler alterne olduğu için tahminler gerçek değerin iki yanında salınarak yaklaşır.

? klasik
e^x Maclaurin serisiyle e¹ hesaplanırken hatanın 10⁻⁶'dan küçük olması garanti edilmek isteniyor. Kalan terim formülünü kullanarak serinin kaçıncı dereceden terime kadar alınması gerektiğini bulunuz.
= n. dereceye kadar alındığında |Rₙ| ≤ e·1^(n+1)/(n+1)! ≤ 3/(n+1)!. e/(n+1)! < 10⁻⁶ ⇒ (n+1)! > 2,72×10⁶. 9! = 362 880 (yetmez), 10! = 3 628 800 (yeter) ⇒ n + 1 = 10, **n = 9** (x⁹/9! terimine kadar, toplam 10 terim). Kontrol: e/10! ≈ 7,5×10⁻⁷ < 10⁻⁶. Puanlama: sınır ifadesi 2, eşitsizlik çözümü 2, kontrol 1. {{neden: Lagrange kalan terimi için üst sınır ifadesini kur ¦ Hata üst sınırını istenen toleranstan küçük tut ¦ Eşitsizlikte faktöriyel terimini yalnız bırak ¦ Eşitsizliği sağlayan en küçük faktöriyeli dene ¦ Eşitsizliği sağlayan tam sayıdan seri derecesi n'yi bul ¦ Seçilen dereceyle hata sınırının sağlandığını doğrula}}
> Kalan terim, iterasyona başlamadan gereken terim sayısını önceden belirlemeyi sağlar.

? klasik
Küçük x için e^x − 1 ifadesinin doğrudan hesaplanmasının neden sorunlu olduğunu açıklayınız; x = 10⁻⁵ için daha doğru bir hesaplama yolu öneriniz ve sonucu yazınız.
= x küçükken e^x ≈ 1 olup e^x − 1 yakın iki sayının çıkarılmasıdır; e^x'in saklanmasındaki ≈10⁻¹⁶ mutlak yuvarlama hatası 10⁻⁵ büyüklüğündeki sonuca göre ≈10⁻¹¹ bağıl hataya dönüşür, yani yaklaşık 5 anlamlı basamak kaybedilir. Çözüm: seri x + x²/2 + x³/6 kullanmak (ya da kütüphanelerdeki expm1 fonksiyonu). x = 10⁻⁵: 10⁻⁵ + 5×10⁻¹¹ + 1,7×10⁻¹⁶ ≈ **1,000005000017×10⁻⁵**. Puanlama: neden 2, yöntem 2, sonuç 1. {{neden: Küçük x değerini Taylor serisinde yerine koy}}
> Bu tür özel fonksiyonlar (expm1, log1p) tam da bu kayıp nedeniyle standart kütüphanelerde bulunur.

? klasik
Koşul (conditioning) ve kararlılık (stability) kavramlarını karşılaştırınız. İyi koşullu bir problemin kararsız bir algoritmayla kötü sonuç verdiği bir örnek veriniz.
= Koşul, problemin girdideki küçük değişimlere duyarlılığıdır ve koşul sayısıyla ölçülür; algoritmadan bağımsızdır. Kararlılık, algoritmanın yuvarlama hatalarını büyütüp büyütmediğidir. Örnek: x² + 1000x + 1 = 0'ın küçük kökü katsayılara göre iyi koşulludur, ancak standart formül (−b + √(b² − 4ac))/(2a) yakın sayıları çıkardığı için kararsız davranır ve 4 basamakta 0 verir; alternatif formül kararlıdır ve −0,001000 verir. Puanlama: iki tanım 2+2, örnek 1.
> İyi sonuç için hem iyi koşullu problem hem kararlı algoritma gerekir.
