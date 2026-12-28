# 12. Hafta: Sayısal Türev

## kolay

? coktan
Birinci türev için merkezi fark formülü aşağıdakilerden hangisidir?
- [f(x + h) − f(x)]/h
- [f(x) − f(x − h)]/h
* [f(x + h) − f(x − h)]/(2h)
- [f(x + h) − f(x − h)]/h
- [f(x + h) − 2f(x) + f(x − h)]/h²
> Merkezi fark x'in iki yanındaki noktaları kullanır ve 2h'ye böler; son seçenek ikinci türev formülüdür.

? coktan
İleri fark formülü [f(x + h) − f(x)]/h ile birinci türev yaklaşımının hata mertebesi nedir?
* O(h)
- O(h²)
- O(h³)
- O(h⁴)
- O(1/h)
> Taylor açılımında kalan ilk terim (h/2)f″(ξ) olduğundan hata h ile orantılıdır.

? coktan
Hata mertebesi O(h²) olan bir türev formülünde adım h yarıya indirilirse kesme hatası yaklaşık ne olur?
- Yarıya iner
* Dörtte bire iner
- Değişmez
- İki katına çıkar
- Sekizde bire iner
> O(h²) için (h/2)² = h²/4; hata yaklaşık dörtte bire iner.

? coktan
f(x) = x³ için x = 2 ve h = 0,1 ile merkezi fark yaklaşımı kaç verir? (f(2,1) = 9,261; f(1,9) = 6,859)
- 12,61
- 11,41
* 12,01
- 12,00
- 24,02
> (9,261 − 6,859)/0,2 = 2,402/0,2 = 12,01. Gerçek değer 3·2² = 12; 12,61 ileri, 11,41 geri farktır. {{neden: Verilen fonksiyon değerlerini merkezi fark formülünde yerine koy ¦ Analitik türevle karşılaştırıp diğer fark sonuçlarını ayırt et}}

? coktan
İkinci türev için merkezi fark formülü hangisidir?
- [f(x + h) − f(x − h)]/(2h)
* [f(x + h) − 2f(x) + f(x − h)]/h²
- [f(x + h) − 2f(x) + f(x − h)]/(2h)
- [f(x + 2h) − 2f(x + h) + f(x)]/h
- [f(x + h) + 2f(x) + f(x − h)]/h²
> İki Taylor açılımı toplanınca f″(x) = [f₁ − 2f₀ + f₋₁]/h² + O(h²) elde edilir.

? dy
Merkezi fark formülü, aynı h için genellikle ileri ve geri fark formüllerinden daha doğrudur.
= doğru
> Merkezi farkın hatası O(h²), ileri ve geri farkların hatası O(h)'dir.

? dy
Sayısal türevde h ne kadar küçük seçilirse sonuç her zaman o kadar doğru olur.
= yanlış
> h çok küçülünce yakın sayıların farkı yuvarlama hatasını büyütür; toplam hata bir noktadan sonra artar.

? klasik
f(x) = x³ fonksiyonunun x = 2'deki türevini h = 0,1 ile ileri, geri ve merkezi farkla hesaplayınız; her birinin mutlak hatasını bulunuz.
= f(2,1) = 9,261; f(2) = 8; f(1,9) = 6,859. Gerçek f′(2) = 12.
= İleri: (9,261 − 8)/0,1 = 12,61 (hata 0,61). Geri: (8 − 6,859)/0,1 = 11,41 (hata 0,59). Merkezi: 2,402/0,2 = 12,01 (hata 0,01). Puanlama: her formül 1,5, yorum 0,5. {{neden: Fonksiyonu x + h noktasında değerlendir ¦ Fonksiyonu x noktasında değerlendir ¦ Fonksiyonu x − h noktasında değerlendir ¦ Fonksiyonun analitik türevini x noktasında değerlendir ¦ İleri fark formülünü uygulayıp gerçek değerle farkını al ¦ Geri fark formülünü uygulayıp gerçek değerle farkını al ¦ Merkezi fark formülünü uygulayıp gerçek değerle farkını al}}
> İleri farkın hatası yaklaşık (h/2)f″ = 0,05·12 = 0,6; merkezi farkınki (h²/6)f‴ = 0,01·6/6 = 0,01. {{neden: İleri farkın baş kesme hatası terimini değerlendir ¦ Merkezi farkın baş kesme hatası terimini değerlendir}}

? klasik
f(x) = x³ için x = 2 ve h = 0,1 ile ikinci türevi merkezi formülle hesaplayınız. Sonucun neden tam olduğunu açıklayınız.
= (9,261 − 2·8 + 6,859)/0,01 = 0,12/0,01 = **12,00**. Gerçek f″(2) = 6·2 = 12.
= Formülün hatası −(h²/12)f⁽⁴⁾(ξ)'dir; kübik polinomun dördüncü türevi sıfır olduğundan hata yoktur (yalnızca yuvarlama kalır). Puanlama: hesap 3, açıklama 2. {{neden: Merkezi ikinci türev fark formülünde fonksiyon değerlerini yerine koy ¦ Fonksiyonun analitik ikinci türevini x noktasında değerlendir}}
> İkinci türev merkezi formülü üçüncü dereceye kadar polinomlar için tamdır.

? klasik
Taylor serisini kullanarak ileri fark formülünü türetiniz ve hata teriminin mertebesini gösteriniz.
= f(x + h) = f(x) + hf′(x) + (h²/2)f″(ξ). f′(x) çekilirse: f′(x) = [f(x + h) − f(x)]/h − (h/2)f″(ξ).
= Kesme hatası −(h/2)f″(ξ) olup h ile orantılıdır: **O(h)**. Puanlama: açılım 2, düzenleme 2, mertebe 1.
> Geri fark da aynı yolla f(x − h) açılımından elde edilir.

? klasik
Bir tankın hacmi (L) t = 0, 5, 10, 15, 20 dk için 100, 92, 82, 70, 56 olarak ölçülmüştür. t = 10 dk'daki boşalma hızını merkezi farkla ve hacmin ikinci türevini hesaplayınız.
= dV/dt ≈ (70 − 92)/(2·5) = **−2,2 L/dk**.
= d²V/dt² ≈ (70 − 2·82 + 92)/25 = −2/25 = **−0,08 L/dk²**. Boşalma hızı zamanla artmaktadır. Puanlama: hız 2,5, ikinci türev 2,5. {{neden: Komşu zaman noktalarındaki hacimlerle merkezi birinci türev formülünü uygula ¦ Komşu ve merkez hacim değerleriyle merkezi ikinci türev formülünü uygula}}
> Merkezi formüllerde h = 5 dk kullanılır.

? klasik
Aynı tank verisinde (t = 0, 5, 10, 15, 20; V = 100, 92, 82, 70, 56) t = 0 ve t = 20 dk'daki hızları O(h²) doğruluklu ileri ve geri formüllerle hesaplayınız.
= t = 0 (ileri O(h²)): (−V(10) + 4V(5) − 3V(0))/(2h) = (−82 + 368 − 300)/10 = **−1,4 L/dk**.
= t = 20 (geri O(h²)): (3V(20) − 4V(15) + V(10))/(2h) = (168 − 280 + 82)/10 = **−3,0 L/dk**. Puanlama: her formül 2,5. {{neden: İlk üç noktayı yüksek doğruluklu ileri fark formülünde yerine koy ¦ Son üç noktayı yüksek doğruluklu geri fark formülünde yerine koy}}
> Tablo uçlarında merkezi fark kullanılamaz; üç noktalı O(h²) formüller doğruluk mertebesini korur.

? klasik
f(x) = 1/x için x = 1'de h = 0,1 ile ileri ve merkezi farkları hesaplayınız (6 ondalık) ve bağıl hataları bulunuz.
= Gerçek f′(1) = −1. f(1,1) = 0,909091; f(0,9) = 1,111111.
= İleri: (0,909091 − 1)/0,1 = **−0,909091** (bağıl hata %9,1). Merkezi: (0,909091 − 1,111111)/0,2 = **−1,010101** (bağıl hata %1,0). Puanlama: her değer 2, yorum 1. {{neden: Fonksiyonun analitik türevini x noktasında değerlendir ¦ Fonksiyonu x + h noktasında değerlendir ¦ Fonksiyonu x − h noktasında değerlendir ¦ İleri fark formülünü uygulayıp gerçek değere göre bağıl hatayı bul ¦ Merkezi fark formülünü uygulayıp gerçek değere göre bağıl hatayı bul}}
> Merkezi fark yaklaşık 9 kat daha doğrudur.

? klasik
Bir türev formülünün katsayıları toplamının neden sıfır olması gerektiğini açıklayınız ve [−f(x + 2h) + 4f(x + h) − 3f(x)]/(2h) formülü için kontrol ediniz.
= Sabit bir fonksiyonun (f = c) türevi sıfırdır. Formüle f = c konulursa pay c·(katsayılar toplamı) olur; bunun her h için sıfır olması için katsayılar toplamı sıfır olmalıdır.
= Kontrol: −1 + 4 − 3 = 0. Puanlama: açıklama 3, kontrol 2. {{neden: Paydaki fonksiyon katsayılarını toplayarak sıfır koşulunu doğrula}}
> Bu basit test, ezberlenen formüllerdeki işaret hatalarını yakalar.

## orta

? coktan
f(x) = −0,1x⁴ − 0,15x³ − 0,5x² − 0,25x + 1,2 için x = 0,5'te h = 0,25 ile merkezi fark −0,934375 vermektedir. Gerçek değer −0,9125 olduğuna göre bağıl hata yaklaşık yüzde kaçtır?
- %0,9
* %2,4
- %9,6
- %21,7
- %26,5
> |−0,934375 + 0,9125|/0,9125 = 0,021875/0,9125 ≈ %2,4. %9,6 h = 0,5 için merkezi farkın hatasıdır. {{neden: Mutlak hatayı gerçek değerin mutlak değerine bölerek bağıl hatayı bul ¦ }}

? coktan
Richardson ekstrapolasyonunda D(h) ve D(h/2) hata mertebesi O(h²) olan iki tahmin ise iyileştirilmiş tahmin hangisidir?
- (D(h/2) + D(h))/2
- 2D(h/2) − D(h)
* (4D(h/2) − D(h))/3
- (4D(h) − D(h/2))/3
- (16D(h/2) − D(h))/15
> O(hᵖ) için (2ᵖD(h/2) − D(h))/(2ᵖ − 1); p = 2 ⇒ (4D(h/2) − D(h))/3. 2D(h/2) − D(h) ise p = 1 içindir. {{neden: Genel mertebe için Richardson ekstrapolasyon formülünü yaz ¦ Hata mertebesi p değerini belirle ¦ Belirlenen mertebeyi genel Richardson formülünde yerine koy}}

? coktan
cos x değerleri 4 ondalıkla: cos 0,7 = 0,7648; cos 0,9 = 0,6216. x = 0,8'de türevin merkezi fark tahmini kaçtır?
- −0,7171
* −0,7160
- −0,7174
- −1,4320
- −0,6967
> (0,6216 − 0,7648)/0,2 = −0,1432/0,2 = −0,7160. Gerçek −sin 0,8 = −0,7174; −1,4320 2'ye bölmeyi unutmaktır. {{neden: Komşu noktalardaki kosinüs değerlerini merkezi fark formülünde yerine koy ¦ Analitik türevle karşılaştırıp yaygın payda hatasını belirt}}

? coktan
Merkezi farkın toplam hatası ε/h + (h²/6)|f‴| ile modelleniyor. ε = 10⁻⁶ ve |f‴| = 1 için en uygun adım yaklaşık kaçtır? (h_opt = (3ε/|f‴|)^(1/3))
- 0,001
* 0,0144
- 0,0017
- 0,1
- 3×10⁻⁶
> (3×10⁻⁶)^(1/3) ≈ 0,01442. Bundan küçük h yuvarlama hatasını, büyük h kesme hatasını artırır.

? coktan
f(x, y) = x²y + y³ için (1, 2)'de ∂f/∂y, k = 0,1 ile merkezi farkla kaç bulunur?
- 13,00
* 13,01
- 4,00
- 12,99
- 26,02
> [f(1; 2,1) − f(1; 1,9)]/0,2 = (11,361 − 8,759)/0,2 = 13,01. Gerçek x² + 3y² = 13; hata (k²/6)·6 = 0,01. {{neden: x'i sabit tutup y yönünde merkezi fark formülünü uygula ¦ y'ye göre kısmi türevi analitik olarak değerlendir ¦ Merkezi farkın baş kesme hatası terimini değerlendir}}

? dy
Merkezi O(h⁴) türev formülü dördüncü dereceden bir polinomun türevini (yuvarlama hatası dışında) tam olarak verir.
= doğru
> Hata terimi beşinci türeve bağlıdır; dördüncü dereceden polinomun beşinci türevi sıfırdır.

? dy
Gürültülü ölçüm verisinde sayısal türev almak verideki rastgele hataları sönümler.
= yanlış
> Türev farklara dayandığı için gürültüyü büyütür; sönümleyen işlem integraldir.

? klasik
f(x) = −0,1x⁴ − 0,15x³ − 0,5x² − 0,25x + 1,2 için x = 0,5'te h = 0,5 ile ileri, geri ve merkezi farkları hesaplayıp yüzde bağıl hataları bulunuz (gerçek −0,9125).
= f(0) = 1,2; f(0,5) = 0,925; f(1) = 0,2.
= İleri: (0,2 − 0,925)/0,5 = −1,45 (%58,9). Geri: (0,925 − 1,2)/0,5 = −0,55 (%39,7). Merkezi: (0,2 − 1,2)/1 = −1,0 (%9,6). Puanlama: değerler 3, hatalar 2. {{neden: Fonksiyonu x − h noktasında değerlendir ¦ Fonksiyonu x noktasında değerlendir ¦ Fonksiyonu x + h noktasında değerlendir ¦ İleri fark formülünü uygulayıp yüzde bağıl hatayı bul ¦ Geri fark formülünü uygulayıp yüzde bağıl hatayı bul ¦ Merkezi fark formülünü uygulayıp yüzde bağıl hatayı bul}}
> h = 0,5 büyük bir adımdır; merkezi fark bile %10'a yakın hata verir.

? klasik
f(x) = −0,1x⁴ − 0,15x³ − 0,5x² − 0,25x + 1,2 için x = 0,5'te merkezi fark tahminleri D(0,5) = −1,0 ve D(0,25) = −0,934375'tir (gerçek değer −0,9125). Richardson ekstrapolasyonu uygulayınız ve sonucu yorumlayınız.
= D ≈ (4D(0,25) − D(0,5))/3 = (−3,7375 + 1,0)/3 = **−0,9125**.
= Sonuç gerçek değere eşittir: Richardson O(h⁴) doğruluk sağlar ve fonksiyon dördüncü dereceden olduğu için kesme hatası tamamen ortadan kalkar. Puanlama: formül 2, hesap 2, yorum 1. {{neden: İki merkezi fark tahminini Richardson ekstrapolasyon formülünde birleştir}}
> İki kaba tahminin akıllıca birleşimi, çok daha küçük adımla yapılan hesaptan daha doğru olabilir.

? klasik
f(x) = 1/x için x = 1'de merkezi farklar D(0,1) = −1,010101 ve D(0,05) = −1,002506'dır. Richardson ile iyileştirilmiş tahmini bulunuz (6 ondalık) ve hataları karşılaştırınız.
= D ≈ (4·(−1,002506) − (−1,010101))/3 = (−4,010025 + 1,010101)/3 = **−0,999975**.
= Hatalar: D(0,1) 0,0101; D(0,05) 0,0025 (dörtte bir, O(h²) doğrulandı); Richardson 0,000025. Puanlama: hesap 3, karşılaştırma 2. {{neden: İki merkezi fark tahminini Richardson ekstrapolasyon formülünde birleştir}}
> Richardson tahmininin hatası yaklaşık yüz kat küçülmüştür.

? klasik
Belirsiz katsayılar yöntemiyle f′(x) ≈ [a·f(x) + b·f(x + h) + c·f(x + 2h)]/h formülünde a, b, c'yi O(h²) doğruluk için bulunuz.
= Taylor: a·f + b·f(x + h) + c·f(x + 2h) = (a + b + c)f + (b + 2c)hf′ + (b/2 + 2c)h²f″ + …
= Koşullar: a + b + c = 0, b + 2c = 1, b/2 + 2c = 0 ⇒ c = −1/2, b = 2, a = −3/2.
= Formül: f′(x) ≈ [−3f(x) + 4f(x + h) − f(x + 2h)]/(2h); kalan terim h²f‴ mertebesinde: O(h²). Puanlama: denklemler 2, çözüm 2, formül 1. {{neden: İleri noktaları Taylor serisine açıp f ve türev parantezine al ¦ Yalnızca birinci türevin kalması için katsayı koşullarını yaz ¦ Üç bilinmeyenli doğrusal denklem sistemini çözerek katsayıları bul ¦ Bulunan katsayıları yerine koyarak ileri fark formülünü oluştur}}
> Aynı yöntemle geri O(h²) ve merkezi O(h⁴) formüller de türetilebilir.

? klasik
cos x tablosu (4 ondalık): x = 0,6; 0,7; 0,8; 0,9; 1,0 için 0,8253; 0,7648; 0,6967; 0,6216; 0,5403. x = 0,8'de türevi merkezi O(h⁴) formülüyle hesaplayınız (4 ondalık) ve merkezi O(h²) sonucu −0,7160 ile karşılaştırınız.
= O(h⁴): [−f(1,0) + 8f(0,9) − 8f(0,7) + f(0,6)]/(12·0,1) = (−0,5403 + 4,9728 − 6,1184 + 0,8253)/1,2 = −0,8606/1,2 = **−0,7172**.
= Gerçek −sin 0,8 = −0,7174. O(h²) hatası 0,0014, O(h⁴) hatası 0,0002; kalan fark tablodaki 4 ondalık yuvarlamadan gelir. Puanlama: formül 1, hesap 3, yorum 1. {{neden: Komşu tablo değerlerini yüksek doğruluklu merkezi fark formülüne yerleştir ¦ Fonksiyonun analitik türevini x noktasında değerlendir}}
> Yuvarlanmış veride yüksek mertebe formülün kazancı yuvarlama düzeyiyle sınırlıdır.

? klasik
Isıl iletkenlik problemi: derinlik z = 0; 1,25; 3,75 m için toprak sıcaklığı T = 13,5; 12; 10 °C. Eşit olmayan aralık için Lagrange türev formülüyle z = 0'daki dT/dz'yi bulunuz (4 ondalık).
= Terimler: 13,5·(0 − 1,25 − 3,75)/((−1,25)(−3,75)) = −14,4; 12·(0 − 0 − 3,75)/((1,25)(−2,5)) = 14,4; 10·(0 − 0 − 1,25)/((3,75)(2,5)) = −1,3333.
= dT/dz ≈ **−1,3333 °C/m**. Puanlama: her terim 1,5, sonuç 0,5. {{neden: Eşit olmayan aralıklı Lagrange türev formülünün ilk terimini yaz ¦ Eşit olmayan aralıklı Lagrange türev formülünün ikinci terimini yaz ¦ Eşit olmayan aralıklı Lagrange türev formülünün üçüncü terimini yaz ¦ Üç terimi toplayarak z noktasındaki sıcaklık türevini bul}}
> Eşit aralık formülleri burada doğrudan kullanılamaz.

? klasik
f(x) = x² için x = 1, 2, 4 noktaları (f = 1, 4, 16) verilmiştir. Lagrange türev formülüyle x = 1, 2 ve 4'teki türevleri hesaplayınız ve sonuçları yorumlayınız.
= f′(x) ≈ f₀(2x − x₁ − x₂)/((x₀ − x₁)(x₀ − x₂)) + f₁(2x − x₀ − x₂)/((x₁ − x₀)(x₁ − x₂)) + f₂(2x − x₀ − x₁)/((x₂ − x₀)(x₂ − x₁)); paydalar 3, −2, 6.
= x = 1: 1·(−4)/3 + 4·(−3)/(−2) + 16·(−1)/6 = −1,3333 + 6 − 2,6667 = **2**. x = 2: 1·(−2)/3 + 4·(−1)/(−2) + 16·1/6 = −0,6667 + 2 + 2,6667 = **4**. x = 4: 1·2/3 + 4·3/(−2) + 16·5/6 = 0,6667 − 6 + 13,3333 = **8**.
= Veri ikinci dereceden olduğu için formül tam 2x değerlerini verir. Puanlama: formül 1, değerler 3, yorum 1. {{neden: Üç noktalı Lagrange interpolasyon polinomunun türevini ve paydalarını yaz ¦ Türev formülünde ilk düğüm noktasını yerine koy ¦ Türev formülünde ikinci düğüm noktasını yerine koy ¦ Türev formülünde üçüncü düğüm noktasını yerine koy}}
> Üç noktalı Lagrange türevi en fazla ikinci dereceden polinomlar için tamdır.

## zor

? coktan
e^x için x = 1'de 4 ondalığa yuvarlanmış değerlerle merkezi fark hesaplanıyor. h = 0,1; 0,01; 0,001; 0,0001 için tahminler 2,7230; 2,7200; 2,7000; 3,0000'dır. En doğru sonucu veren adım ve nedeni hangisidir?
- h = 0,0001; en küçük adım her zaman en doğrudur
* h = 0,01; daha küçük h'de yuvarlama hatası 2h'ye bölünerek büyür
- h = 0,1; kesme hatası hiç yoktur
- h = 0,001; kesme ve yuvarlama hatası eşittir
- Hepsi eşit doğrudur
> Hata 0,0047; 0,0017; 0,0183; 0,2817. ±0,00005 yuvarlama hatası h = 0,0001'de ±0,5'e kadar büyüyebilir.

? coktan
O(h) ileri fark tahminleri e^(2x) için x = 0'da F(0,1) = 2,214028 ve F(0,05) = 2,103418'dir. Richardson ile iyileştirilmiş tahmin kaçtır? (4 ondalık)
- 2,0666
* 1,9928
- 2,1587
- 2,0000
- 1,9562
> p = 1: 2F(0,05) − F(0,1) = 4,206837 − 2,214028 = 1,9928. 2,0666 ise O(h²) formülü (4F₂ − F₁)/3 yanlış uygulandığında çıkar. {{neden: Birinci mertebe Richardson ekstrapolasyon formülünde ileri fark tahminlerini birleştir}}

? coktan
f(x, y) = x²y + y³ için (1, 2)'de karma türev ∂²f/∂x∂y, h = k = 0,1 ile [f(1,1; 2,1) − f(1,1; 1,9) − f(0,9; 2,1) + f(0,9; 1,9)]/(4hk) formülüyle kaç bulunur?
- 4,0
- 1,0
* 2,0
- 0,2
- 8,0
> f(1,1; 2,1) − f(1,1; 1,9) = 11,8020 − 9,1580 = 2,644 ve f(0,9; 2,1) − f(0,9; 1,9) = 10,962 − 8,398 = 2,564. Fark 0,08; 0,08/0,04 = 2,0 = 2x. {{neden: x'in iki komşu değerinde y yönündeki fonksiyon farklarını bul ¦ Bulunan farkların farkını paydaya bölerek karma türevi elde et}}

? coktan
Bir türev formülünün hatası, h = 0,2'de 3,2×10⁻³ ve h = 0,1'de 2,0×10⁻⁴ olarak ölçülmüştür. Formülün mertebesi nedir?
- O(h)
- O(h²)
- O(h³)
* O(h⁴)
- O(h⁵)
> Oran 3,2×10⁻³/2,0×10⁻⁴ = 16 = 2⁴; hata mertebesi 4'tür. {{neden: Adım yarılanınca hataların oranından mertebe üssünü belirle}}

? coktan
İleri fark formülünde toplam hata ≈ 2ε/h + (h/2)|f″| ise en uygun adım hangisidir?
- h = (3ε/|f″|)^(1/3)
* h = 2√(ε/|f″|)
- h = √(ε/|f″|)/2
- h = ε/|f″|
- h = (ε/|f″|)^(1/4)
> d/dh [2ε/h + h|f″|/2] = −2ε/h² + |f″|/2 = 0 ⇒ h² = 4ε/|f″| ⇒ h = 2√(ε/|f″|). {{neden: Toplam hatanın h'ye göre türevini alıp sıfıra eşitle ¦ Türev denkleminden h² terimini yalnız bırak ¦ İki tarafın karekökünü alarak en uygun adım uzunluğunu bul}}

? dy
Sayısal integral, verideki rastgele hataları toplama yoluyla ortaladığı için sayısal türeve göre gürültüye daha az duyarlıdır.
= doğru
> İntegral toplama, türev farka dayanır; bu yüzden integral "iyi huylu", türev "kötü huylu" kabul edilir.

? dy
Richardson ekstrapolasyonu, formülün hata mertebesi bilinmese de doğru katsayılarla uygulanabilir.
= yanlış
> Birleştirme katsayıları (2ᵖD(h/2) − D(h))/(2ᵖ − 1) hata mertebesi p'ye bağlıdır; p bilinmeden doğru uygulanamaz.

? klasik
Taylor serilerini kullanarak merkezi fark formülünü türetiniz ve hata teriminin −(h²/6)f‴(ξ) olduğunu gösteriniz. Ardından ikinci türev formülünü türetiniz.
= f(x + h) = f + hf′ + (h²/2)f″ + (h³/6)f‴ + …; f(x − h) = f − hf′ + (h²/2)f″ − (h³/6)f‴ + …
= Çıkarma: f(x + h) − f(x − h) = 2hf′ + (h³/3)f‴ + … ⇒ f′ = [f(x + h) − f(x − h)]/(2h) − (h²/6)f‴: O(h²).
= Toplama: f(x + h) + f(x − h) = 2f + h²f″ + (h⁴/12)f⁽⁴⁾ + … ⇒ f″ = [f(x + h) − 2f + f(x − h)]/h² − (h²/12)f⁽⁴⁾: O(h²). Puanlama: açılımlar 1, f′ 2, f″ 2. {{neden: f(x + h) ifadesini x civarında Taylor serisine aç ¦ f(x − h) ifadesini x civarında Taylor serisine aç ¦ İki Taylor açılımını taraf tarafa çıkararak çift türevleri yok et ¦ Çıkarma sonucundan f′ ifadesini ve kalan hata terimini yalnız bırak ¦ İki Taylor açılımını taraf tarafa toplayarak tek türevleri yok et ¦ Toplama sonucundan f″ ifadesini ve kalan hata terimini yalnız bırak}}
> Simetri sayesinde merkezi formüllerde bir mertebe kazanılır.

? klasik
e^(2x) için x = 0'da merkezi farklar C(0,1) = 2,013360 ve C(0,05) = 2,003335'tir. (a) Hata oranını hesaplayıp mertebeyi doğrulayınız. (b) Richardson ile iyileştirilmiş tahmini (6 ondalık) bulunuz. (c) Aynı fonksiyon için ileri fark Richardson sonucu 1,9928 ile karşılaştırınız.
= (a) Gerçek değer 2. Hatalar 0,013360 ve 0,003335; oran ≈ 4,0 ⇒ O(h²).
= (b) (4·2,003335 − 2,013360)/3 = (8,013340 − 2,013360)/3 = **1,999993**.
= (c) İleri fark Richardson'ı O(h²) doğruluğa çıkar (hata 0,0072); merkezi fark Richardson'ı O(h⁴) doğruluğa çıkar (hata 7×10⁻⁶). Merkezi farkla başlamak daha verimlidir. Puanlama: (a) 2, (b) 2, (c) 1. {{neden: Gerçek değerden farkları bulup hata oranını al ¦ Adım yarılanınca hata dörtte bire indiği için mertebeyi belirle ¦ İki merkezi fark tahminini Richardson ekstrapolasyon formülünde birleştir}}
> Başlangıç formülünün mertebesi ne kadar yüksekse Richardson sonrası mertebe de o kadar yüksek olur.

? klasik
Merkezi farkın toplam hatasını E(h) = ε/h + (h²/6)M modeliyle yazınız (ε: fonksiyon değerlerindeki hata, M = |f‴|). En uygun h'yi türetiniz ve ε = 2,2×10⁻¹⁶, M = 1 için hesaplayınız. Bu h'de en küçük hata ne kadardır?
= dE/dh = −ε/h² + hM/3 = 0 ⇒ h³ = 3ε/M ⇒ h_opt = (3ε/M)^(1/3).
= h_opt = (6,6×10⁻¹⁶)^(1/3) ≈ **8,7×10⁻⁶**.
= E(h_opt) = 2,2×10⁻¹⁶/8,7×10⁻⁶ + (8,7×10⁻⁶)²/6 ≈ 2,5×10⁻¹¹ + 1,3×10⁻¹¹ ≈ **3,8×10⁻¹¹**. Puanlama: türetme 2, h 1,5, hata 1,5. {{neden: Toplam hata fonksiyonunun h'ye göre türevini alıp sıfıra eşitle ¦ Türev denkleminden h³ terimini yalnız bırak ¦ Küpkök alarak en uygun adım uzunluğu formülünü elde et ¦ Verilen ε ve M değerlerini en uygun adım formülüne yerleştir ¦ Bulunan adım uzunluğunu toplam hata modelinde yerine koy}}
> Çift duyarlıkta merkezi farkla türev en iyi ihtimalle yaklaşık 10–11 anlamlı basamak doğruluk verir.

? klasik
Serbest düşmede konum s (m), t = 0, 1, 2, 3, 4 s için 0; 4,9; 19,6; 44,1; 78,4 olarak verilmiştir. t = 0, 2 ve 4'teki hızları uygun O(h²) formüllerle ve t = 2'deki ivmeyi hesaplayınız. Sonuçların neden tam olduğunu açıklayınız.
= t = 0 (ileri O(h²)): (−19,6 + 4·4,9 − 3·0)/2 = **0**. t = 2 (merkezi): (44,1 − 4,9)/2 = **19,6 m/s**. t = 4 (geri O(h²)): (3·78,4 − 4·44,1 + 19,6)/2 = **39,2 m/s**.
= İvme (t = 2): (44,1 − 39,2 + 4,9)/1 = **9,8 m/s²**.
= Veri s = 4,9t² ikinci dereceden polinomdur; O(h²) formüllerin hata terimi üçüncü türeve bağlıdır ve sıfırdır. Puanlama: hızlar 3, ivme 1, açıklama 1. {{neden: İlk üç konum değeriyle yüksek doğruluklu ileri fark formülünü uygula ¦ Komşu konum değerleriyle merkezi fark formülünü uygula ¦ Son üç konum değeriyle yüksek doğruluklu geri fark formülünü uygula ¦ Komşu ve merkez konum değerleriyle merkezi ikinci türev formülünü uygula}}
> v = 9,8t ve a = 9,8 analitik sonuçlarıyla birebir aynıdır.

? klasik
cos x tablosu (4 ondalık): x = 0,6; 0,7; 0,8; 0,9; 1,0 için 0,8253; 0,7648; 0,6967; 0,6216; 0,5403. (a) x = 0,6'da ileri O(h²), (b) x = 1,0'da geri O(h²) türevini, (c) x = 0,8'de ikinci türevi hesaplayınız (4 ondalık); gerçek değerlerle karşılaştırınız.
= (a) (−0,6967 + 4·0,7648 − 3·0,8253)/0,2 = (−0,6967 + 3,0592 − 2,4759)/0,2 = −0,1134/0,2 = **−0,5670** (gerçek −sin 0,6 = −0,5646).
= (b) (3·0,5403 − 4·0,6216 + 0,6967)/0,2 = (1,6209 − 2,4864 + 0,6967)/0,2 = −0,1688/0,2 = **−0,8440** (gerçek −0,8415).
= (c) (0,6216 − 2·0,6967 + 0,7648)/0,01 = −0,0070/0,01 = **−0,7000** (gerçek −cos 0,8 = −0,6967). İkinci türevde 4 ondalık yuvarlama h² = 0,01'e bölündüğü için etkisi büyüktür. Puanlama: her şık 1,5, yorum 0,5. {{neden: İlk üç tablo değeriyle yüksek doğruluklu ileri fark formülünü uygula ¦ Son üç tablo değeriyle yüksek doğruluklu geri fark formülünü uygula ¦ Komşu ve merkez tablo değerleriyle merkezi ikinci türev formülünü uygula}}
> İkinci türev formülünde yuvarlama hatası 4ε/h² mertebesindedir.

? klasik
Eşit olmayan aralıklı x = 0; 0,5; 2 noktalarında f = e^x değerleri (1; 1,648721; 7,389056) verilmiştir. Lagrange türev formülüyle x = 0,5'teki türevi bulunuz (4 ondalık); gerçek değerle karşılaştırıp hatanın neden büyük olduğunu açıklayınız.
= Paydalar: (0 − 0,5)(0 − 2) = 1; (0,5 − 0)(0,5 − 2) = −0,75; (2 − 0)(2 − 0,5) = 3.
= x = 0,5: 1·(1 − 0,5 − 2)/1 + 1,648721·(1 − 0 − 2)/(−0,75) + 7,389056·(1 − 0 − 0,5)/3 = −1,5 + 2,198295 + 1,231509 = **1,9298**.
= Gerçek e^0,5 = 1,6487; hata 0,28 (yaklaşık %17). Noktalar arasındaki aralık büyüktür ve dengesizdir (0,5 ile 1,5); ikinci dereceden polinom e^x'i [0, 2]'de iyi temsil edemez. Puanlama: formül 1, hesap 3, yorum 1. {{neden: İlk düğüm için Lagrange paydasını oluştur ¦ İkinci düğüm için Lagrange paydasını oluştur ¦ Üçüncü düğüm için Lagrange paydasını oluştur ¦ Eşit olmayan aralıklı Lagrange türev formülünde x ve paydaları yerine koy ¦ Analitik türevle karşılaştırarak mutlak ve bağıl hatayı belirle}}
> Eşit olmayan aralıkta doğruluk, en büyük aralığın büyüklüğüne bağlıdır.

? klasik
Bir öğrenci h = 0,2 ve h = 0,1 için merkezi fark tahminlerinden D(0,2) = 1,4520 ve D(0,1) = 1,4130 buluyor. Richardson ile iyileştirilmiş tahmini ve D(0,1)'in hatası için bir tahmin veriniz (4 ondalık).
= D ≈ (4·1,4130 − 1,4520)/3 = (5,6520 − 1,4520)/3 = **1,4000**.
= D(0,1)'in hata tahmini: D(0,1) − D ≈ 1,4130 − 1,4000 = 0,0130; bu, |D(0,1) − D(0,2)|/3 = 0,039/3 ile aynıdır. D(0,2)'nin hatası yaklaşık 4 katı, 0,0520'dir. Puanlama: Richardson 3, hata tahmini 2. {{neden: İki merkezi fark tahminini Richardson ekstrapolasyon formülünde birleştir ¦ İyileştirilmiş tahmini referans alarak ince adımın hatasını kestir ¦ }}
> Richardson aynı zamanda gerçek değeri bilmeden hata tahmini yapmanın bir yoludur.

? klasik
Bir fonksiyonun x noktasındaki türevini hesaplamak için f(x), f(x + h), f(x + 2h), f(x + 3h) değerleri kullanılabiliyor. Bu dört noktayla elde edilebilecek en yüksek mertebe nedir? Neden? Bu formülün merkezi O(h⁴) formüle göre bir dezavantajını belirtiniz.
= Dört nokta dört bilinmeyen katsayı verir: f, f′, f″, f‴ terimleri için dört koşul (f katsayısı 0, f′ katsayısı 1, f″ ve f‴ katsayıları 0) yazılabilir. Kalan ilk terim h⁴f⁽⁴⁾ mertebesindedir; h'ye bölününce hata **O(h³)** olur.
= Dezavantaj: tek yönlü formüllerde hata sabiti merkezi formüllere göre büyüktür ve katsayılar daha büyük (daha fazla yuvarlama hatası büyütmesi); merkezi beş noktalı formül simetri sayesinde aynı sayıda ek noktayla O(h⁴) sağlar. Puanlama: mertebe 3, dezavantaj 2.
> Merkezi formüllerde simetri, tek dereceli hata terimlerini kendiliğinden yok eder.
