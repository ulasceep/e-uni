# 11. Hafta: Eğri Uydurma: En Küçük Kareler Regresyonu

## kolay

? coktan
En küçük kareler regresyonunda en küçük yapılan büyüklük aşağıdakilerden hangisidir?
- Artıkların toplamı Σeᵢ
- Artıkların mutlak değerlerinin en büyüğü
* Artıkların karelerinin toplamı Σeᵢ²
- Veri noktaları arasındaki uzaklıkların toplamı
- Eğimin karesi
> Sr = Σeᵢ² ölçütü tek bir çözüm verir ve türev alınarak kapalı formülle çözülebilir.

? coktan
Belirlilik katsayısı r² hangi formülle hesaplanır? (St: ortalama etrafındaki toplam kare, Sr: artık kareler toplamı)
- Sr/St
* (St − Sr)/St
- (Sr − St)/Sr
- √(Sr/St)
- St/(St + Sr)
> r², modelin açıkladığı değişkenliğin toplam değişkenliğe oranıdır.

? coktan
y = αe^(βx) üstel modelini doğrusal regresyonla uydurmak için hangi dönüşüm yapılır?
- 1/y ile 1/x arasında doğru uydurulur
- log y ile log x arasında doğru uydurulur
* ln y ile x arasında doğru uydurulur
- y ile ln x arasında doğru uydurulur
- y² ile x arasında doğru uydurulur
> ln y = ln α + βx; eğim β, kesişim ln α. log y–log x dönüşümü kuvvet modeli içindir.

? coktan
En küçük kareler doğrusu y = a₀ + a₁x her zaman hangi noktadan geçer?
- Orijinden
- İlk veri noktasından
- Son veri noktasından
* Ortalama noktası (x̄, ȳ)'den
- En büyük y değerli noktadan
> a₀ = ȳ − a₁x̄ eşitliği, doğrunun (x̄, ȳ)'den geçtiğini gösterir.

? coktan
n veri noktasına y = a₀ + a₁x doğrusu uyduruluyor. Tahminin standart hatası s_y/x hangi formülle hesaplanır?
- √(Sr/n)
* √(Sr/(n − 2))
- √(St/(n − 1))
- Sr/(n − 2)
- √(Sr/(n − 1))
> İki parametre tahmin edildiği için serbestlik derecesi n − 2'dir. √(St/(n − 1)) ise y'nin standart sapmasıdır.

? dy
En küçük kareler doğrusunda artıkların toplamı Σeᵢ sıfırdır.
= doğru
> Birinci normal denklem Σ(yᵢ − a₀ − a₁xᵢ) = 0 demektir.

? dy
r² = 1 değeri, uydurulan doğrunun hiçbir veri noktasından geçmediğini gösterir.
= yanlış
> r² = 1 ise Sr = 0'dır; tüm noktalar tam olarak modelin üzerindedir.

? klasik
(1, 2), (2, 3), (3, 5), (4, 6) verisine en küçük kareler doğrusunu uydurunuz.
= n = 4, Σx = 10, Σy = 16, Σx² = 30, Σxy = 47.
= a₁ = (4·47 − 10·16)/(4·30 − 10²) = 28/20 = **1,4**; a₀ = 16/4 − 1,4·10/4 = **0,5**. Model y = 0,5 + 1,4x. Puanlama: toplamlar 2, eğim 2, kesişim 1. {{neden: Veri noktalarından normal denklemler için gereken toplamları oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koy ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul ¦ Bulunan katsayılarla doğrusal regresyon denklemini yaz}}
> Kesişim, a₀ = ȳ − a₁x̄ ile kolayca bulunur.

? klasik
(0, 1), (1, 3), (2, 4), (3, 6) verisine en küçük kareler doğrusunu uydurup x = 4 için tahmin yapınız.
= n = 4, Σx = 6, Σy = 14, Σx² = 14, Σxy = 0 + 3 + 8 + 18 = 29.
= a₁ = (4·29 − 6·14)/(4·14 − 36) = (116 − 84)/20 = **1,6**; a₀ = 3,5 − 1,6·1,5 = **1,1**. y(4) = 1,1 + 6,4 = **7,5**. Puanlama: toplamlar 2, katsayılar 2, tahmin 1. {{neden: Veri noktalarından normal denklemler için gereken toplamları oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koy ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul ¦ Elde edilen doğru denkleminde istenen x değerini yerine koy}}
> x = 4 veri aralığının dışındadır; bu bir ekstrapolasyondur ve dikkatle yorumlanmalıdır.

? klasik
(0, 1), (1, 2), (2, 2) verisi için en küçük kareler doğrusunu, St, Sr ve r²'yi hesaplayınız (r² iki ondalık).
= Σx = 3, Σy = 5, Σx² = 5, Σxy = 6, n = 3. a₁ = (18 − 15)/(15 − 9) = 0,5; a₀ = 5/3 − 0,5 = 1,1667.
= Tahminler 1,1667; 1,6667; 2,1667. Artıklar −0,1667; 0,3333; −0,1667 ⇒ Sr = 0,1667. ȳ = 1,6667 ⇒ St = 0,4444 + 0,1111 + 0,1111 = 0,6667.
= r² = (0,6667 − 0,1667)/0,6667 = **0,75**. Puanlama: doğru 2, Sr ve St 2, r² 1. {{neden: Veri noktalarından normal denklemler için gereken toplamları oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koy ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul ¦ Doğru tahminlerini bulup gözlenen değerlerden çıkararak artıkları elde et ¦ Artıkların karelerini toplayarak Sr değerini bul ¦ Gözlenen y değerlerinin aritmetik ortalamasını al ¦ Ortalamadan sapmaların karelerini toplayarak St değerini bul ¦ Belirlilik katsayısı tanımında St ve Sr değerlerini yerine koy}}
> Model, y'deki değişkenliğin %75'ini açıklar.

? klasik
Kuvvet modeli y = αx^β ve doyum modeli y = αx/(β + x) için doğrusallaştırma dönüşümlerini yazınız; doğrunun eğim ve kesişiminden α ve β'nın nasıl bulunacağını açıklayınız.
= Kuvvet: log y = log α + β log x. log x'e karşı log y doğrusu: eğim = β, kesişim = log α ⇒ α = 10^kesişim.
= Doyum: 1/y = 1/α + (β/α)(1/x). 1/x'e karşı 1/y doğrusu: kesişim = 1/α ⇒ α = 1/kesişim; eğim = β/α ⇒ β = eğim·α. Puanlama: her model 2,5. {{neden: Kesişim değerini tabanın üssü alarak α parametresini geri dönüştür ¦ Doyum modelinin iki tarafının tersini alarak doğrusal biçime getir ¦ Doğrusallaştırılmış denklemden sabit terimi kesişim olarak oku ¦ Kesişimin tersinden α'yı bulup eğimi katsayı oranı olarak yaz ¦ Eğim ile α değerini çarparak β parametresini elde et}}
> Dönüşüm sonrası bulunan katsayılar orijinal modele mutlaka geri çevrilmelidir.

? klasik
İnterpolasyon ile regresyon arasındaki farkı, hangi tür veride hangisinin kullanılacağını belirterek açıklayınız.
= İnterpolasyon eğriyi tüm veri noktalarından tam olarak geçirir; kesin (gürültüsüz) tablo değerleri için uygundur.
= Regresyon verinin genel eğilimini yakalar, eğri noktalardan geçmek zorunda değildir; ölçüm gürültüsü içeren deneysel veriler için uygundur. Gürültülü veriye interpolasyon uygulamak gürültüyü modele katar ve salınım yaratır. Puanlama: tanımlar 3, kullanım alanı 2.
> Regresyonda parametre sayısı genellikle veri sayısından çok azdır.

? klasik
y = a₀ + a₁x için normal denklemleri, Sr = Σ(yᵢ − a₀ − a₁xᵢ)² ifadesinin türevlerinden yola çıkarak türetiniz.
= ∂Sr/∂a₀ = −2Σ(yᵢ − a₀ − a₁xᵢ) = 0 ⇒ n·a₀ + (Σxᵢ)a₁ = Σyᵢ.
= ∂Sr/∂a₁ = −2Σ(yᵢ − a₀ − a₁xᵢ)xᵢ = 0 ⇒ (Σxᵢ)a₀ + (Σxᵢ²)a₁ = Σxᵢyᵢ. Puanlama: her türev 2, sonuç sistemi 1. {{neden: Hata kareleri toplamının a₀'a göre kısmi türevini sıfıra eşitle ¦ Sabit çarpanı sadeleştirip terimleri ayırarak ilk normal denklemi kur ¦ Hata kareleri toplamının a₁'e göre kısmi türevini sıfıra eşitle ¦ Sabit çarpanı sadeleştirip terimleri ayırarak ikinci normal denklemi kur}}
> İki bilinmeyenli bu doğrusal sistemin çözümü a₁ ve a₀ formüllerini verir.

? klasik
x = 1, 2, 3, 4, 5 ve y = 3, 5, 7, 9, 11 verisine doğru uydurunuz; Sr, r² ve s_y/x değerlerini bulup yorumlayınız.
= Σx = 15, Σy = 35, Σx² = 55, Σxy = 125. a₁ = (625 − 525)/(275 − 225) = 2; a₀ = 7 − 2·3 = 1. Model y = 1 + 2x.
= Tüm noktalar doğrunun üzerinde: Sr = 0, r² = 1, s_y/x = 0. Veri gürültüsüzdür ve tam doğrusal ilişki vardır. Puanlama: doğru 3, ölçütler ve yorum 2. {{neden: Veri noktalarından normal denklemler için gereken toplamları oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koy ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul ¦ Bulunan katsayılarla doğrusal regresyon denklemini yaz ¦ Artıklar sıfır olduğu için uyum ölçütlerini doğrudan belirle}}
> St = 40 olmasına rağmen Sr = 0 olduğundan değişkenliğin tamamı açıklanır.

## orta

? coktan
x = 1, 2, …, 7 ve y = 0,5; 2,5; 2,0; 4,0; 3,5; 6,0; 5,5 verisi için Σx = 28, Σy = 24, Σx² = 140, Σxy = 119,5'tir. En küçük kareler eğimi a₁ kaçtır? (4 ondalık)
- 0,8536
* 0,8393
- 0,0714
- 0,8571
- 0,7857
> a₁ = (7·119,5 − 28·24)/(7·140 − 28²) = 164,5/196 = 0,8393. 0,0714 kesişimdir. {{neden: Verilen toplamları en küçük kareler eğim formülünde yerine koy}}

? coktan
Bir doğrusal regresyonda St = 22,7143 ve Sr = 2,9911 bulunmuştur. Korelasyon katsayısı r kaçtır? (3 ondalık, pozitif eğim)
- 0,868
* 0,932
- 0,132
- 0,363
- 0,966
> r² = (22,7143 − 2,9911)/22,7143 = 0,868 ve r = √0,868 = 0,932. 0,868 değeri r²'dir. {{neden: St ve Sr'den belirlilik katsayısını bulup pozitif karekökünü al}}

? coktan
(2, 5), (4, 9), (6, 10), (8, 14) verisine uydurulan en küçük kareler doğrusu hangisidir?
- y = 2,0 + 1,5x
* y = 2,5 + 1,4x
- y = 3,0 + 1,3x
- y = 2,5 + 1,5x
- y = 1,4 + 2,5x
> Σx = 20, Σy = 38, Σx² = 120, Σxy = 218: a₁ = (872 − 760)/(480 − 400) = 1,4; a₀ = 9,5 − 1,4·5 = 2,5. {{neden: Veri toplamlarını oluşturup en küçük kareler eğim formülüne yerleştir ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul}}

? coktan
x = 0, 1, 2, 3 için y = 2,0; 3,3; 5,4; 9,0 verisine y = αe^(βx) modeli ln y dönüşümüyle uydurulmuştur. β yaklaşık kaçtır? (2 ondalık)
- 0,69
- 2,00
* 0,50
- 1,65
- 0,25
> ln y = 0,6931; 1,1939; 1,6864; 2,1972 değerlerine doğru uydurulunca eğim β ≈ 0,5005 ve α = e^0,6920 ≈ 2,00 bulunur. {{neden: Üstel modeli doğrusallaştırmak için y değerlerinin doğal logaritmasını al ¦ Dönüştürülmüş veriye doğru uydurup eğimden β, kesişimden α'yı bul}}

? coktan
İkinci dereceden polinom regresyonunda (y = a₀ + a₁x + a₂x², n nokta) tahminin standart hatası hangi formülle hesaplanır?
- √(Sr/(n − 2))
* √(Sr/(n − 3))
- √(Sr/(n − 1))
- √(Sr/n)
- √(St/(n − 3))
> m. derece polinomda m + 1 parametre tahmin edilir; payda n − (m + 1) = n − 3 olur.

? dy
Doğrusallaştırılmış üstel model uydurmasında (ln y'ye doğru), en küçük yapılan büyüklük orijinal y değerlerindeki hataların kareleri toplamıdır.
= yanlış
> Dönüşümlü uydurma, ln y uzayındaki hataların karelerini küçültür; orijinal uzayda en iyi uyum için doğrusal olmayan regresyon gerekir.

? dy
y = a₀ + a₁ sin x modeli, katsayılara göre doğrusal olduğu için genel doğrusal en küçük kareler yöntemiyle çözülebilir.
= doğru
> "Doğrusal" nitelemesi x'e göre değil katsayılara göre doğrusallıktır; z₀ = 1, z₁ = sin x seçilir.

? klasik
x = 1, 2, 3, 4, 5 ve y = 2,2; 2,8; 3,6; 4,5; 5,1 verisine doğru uydurunuz. r² (4 ondalık) ve s_y/x (4 ondalık) değerlerini hesaplayınız.
= Σx = 15, Σy = 18,2, Σx² = 55, Σxy = 62,1. a₁ = (310,5 − 273)/50 = **0,75**; a₀ = 3,64 − 2,25 = **1,39**.
= Artıklar: 0,06; −0,09; −0,04; 0,11; −0,04 ⇒ Sr = 0,027. St = 5,652.
= r² = (5,652 − 0,027)/5,652 = **0,9952**; s_y/x = √(0,027/3) = **0,0949**. Puanlama: doğru 2, Sr ve St 1,5, ölçütler 1,5. {{neden: Veri noktalarından normal denklemler için gereken toplamları oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koy ¦ Ortalamalar ve eğim yardımıyla kesişim katsayısını bul ¦ Gözlenen y değerlerinden doğru tahminlerini çıkararak artıkları bul ¦ Artıkların karelerini toplayarak Sr değerini elde et ¦ Ortalamadan sapmaların karelerini toplayarak St değerini elde et ¦ Belirlilik katsayısı tanımında St ve Sr değerlerini yerine koy ¦ Sr'yi serbestlik derecesine bölüp karekök alarak standart hatayı bul}}
> s_y/x, y'nin standart sapması s_y = 1,1887'den çok küçüktür; model güçlüdür.

? klasik
x = 1, 2, 4, 8 ve y = 3,0; 5,0; 8,5; 14,0 verisine y = αx^β kuvvet modelini log₁₀ dönüşümüyle uydurunuz (α ve β 3 ondalık) ve x = 16 için tahmin yapınız (2 ondalık).
= X = log x: 0; 0,30103; 0,60206; 0,90309. Y = log y: 0,47712; 0,69897; 0,92942; 1,14613.
= Doğru uydurma: eğim β = **0,743**, kesişim 0,47729 ⇒ α = 10^0,47729 = **3,001**.
= y(16) = 3,001·16^0,7433 ≈ **23,57**. Puanlama: dönüşüm 1, doğru 2, geri dönüşüm 1, tahmin 1. {{neden: Kuvvet modelini doğrusallaştırmak için x değerlerinin logaritmasını al ¦ Kuvvet modelini doğrusallaştırmak için y değerlerinin logaritmasını al ¦ Dönüştürülmüş verilere en küçük kareler doğrusu uydurarak eğim ve kesişimi bul ¦ Kesişimi tabanın üssü alarak α parametresini geri dönüştür ¦ Bulunan kuvvet modelinde istenen x değerini yerine koy}}
> x değerleri 2'nin kuvvetleri olduğundan log x eşit aralıklıdır; hesap kolaylaşır.

? klasik
x = 0,5; 1; 2; 4 ve y = 1,0; 1,6; 2,3; 2,9 verisine doyum modeli y = αx/(β + x) uydurunuz (α ve β 2 ondalık).
= 1/x: 2; 1; 0,5; 0,25. 1/y: 1; 0,625; 0,43478; 0,34483.
= 1/y = a₀ + a₁(1/x) doğrusu: kesişim a₀ = 0,24936, eğim a₁ = 0,37525.
= α = 1/0,24936 = **4,01**; β = 0,37525·4,01 = **1,50**. Model y = 4,01x/(1,50 + x). Puanlama: dönüşüm 1, doğru 2, geri dönüşüm 2. {{neden: Ters alınmış verilere en küçük kareler doğrusu uydurarak katsayıları bul ¦ Kesişimin tersini alarak α parametresini geri dönüştür ¦ Eğim ile α değerini çarparak β parametresini bul ¦ Bulunan parametreleri doyum modeli denkleminde yerine yaz}}
> x → ∞ iken y → α = 4,01 doyum değerine yaklaşır.

? klasik
(1, 2), (2, 3), (3, 5), (4, 6) verisi y = 0,5 + 1,4x doğrusuyla modellenmiştir. Son ölçüm yanlışlıkla 6 yerine 10 kaydedilirse yeni doğru ne olur? Aykırı değerin etkisini yorumlayınız.
= Yeni veri: Σy = 20, Σxy = 2 + 6 + 15 + 40 = 63, Σx = 10, Σx² = 30.
= a₁ = (4·63 − 10·20)/20 = 52/20 = **2,6**; a₀ = 5 − 2,6·2,5 = **−1,5**. Model y = −1,5 + 2,6x; r² 0,98'den 0,889'a düşer.
= Tek bir hatalı nokta eğimi neredeyse iki katına çıkarmıştır; en küçük kareler hataların karesini aldığı için aykırı değerlere duyarlıdır. Puanlama: yeni doğru 3, yorum 2. {{neden: Değişen son gözlemle yeni regresyon toplamlarını güncelle ¦ Güncel toplamları en küçük kareler eğim formülünde yerine koy ¦ Güncel ortalamalar ve eğimle yeni kesişim katsayısını bul ¦ Yeni katsayılarla doğruyu yazıp uyum katsayısındaki düşüşü karşılaştır}}
> Artık incelemesi bu tür noktaları yakalamak için gereklidir.

? klasik
x = −2, −1, 0, 1, 2 ve y = 4,1; 1,2; 0,1; 0,9; 3,8 verisi için ikinci derece polinom regresyonunun normal denklemlerini kurup çözünüz (katsayılar 4 ondalık).
= Σx = 0, Σx² = 10, Σx³ = 0, Σx⁴ = 34, Σy = 10,1, Σxy = −0,9, Σx²y = 33,7.
= Sistem: 5a₀ + 10a₂ = 10,1; 10a₁ = −0,9; 10a₀ + 34a₂ = 33,7.
= a₁ = **−0,09**; ilk ve üçüncü denklemden a₂ = (33,7 − 20,2)/(34 − 20) = **0,9643**, a₀ = (10,1 − 9,643)/5 = **0,0914**. Puanlama: toplamlar 2, sistem 1, çözüm 2. {{neden: İkinci derece polinom normal denklemleri için gereken toplamları oluştur ¦ Toplamları ilk normal denklemde yerine koy ¦ Sıfır olan tek kuvvet toplamlarıyla ikinci normal denklemi sadeleştir ¦ Toplamları üçüncü normal denklemde yerine koy ¦ İkinci denklemden a₁ katsayısını doğrudan çöz ¦ İlk ve üçüncü denklemi birlikte çözerek a₂ ve a₀'ı bul}}
> Simetrik x değerleri tek kuvvet toplamlarını sıfır yaparak sistemi sadeleştirir.

? klasik
x = −2, −1, 0, 1, 2 ve y = 4,1; 1,2; 0,1; 0,9; 3,8 verisi için ikinci derece modelde Sr = 0,00914 ve St = 13,108 bulunmuştur. Aynı veriye doğru uydurulduğunda Sr = 13,027 olmaktadır. İki modelin r² değerlerini hesaplayıp karşılaştırınız (4 ondalık).
= Karesel: r² = (13,108 − 0,00914)/13,108 = **0,9993**.
= Doğrusal: r² = (13,108 − 13,027)/13,108 = **0,0062**.
= Veri parabolik bir eğilim gösterir; doğru neredeyse hiçbir değişkenliği açıklamaz. Doğrunun eğimi yaklaşık sıfırdır, çünkü simetrik veride artış ve azalış birbirini götürür. Puanlama: her r² 2, yorum 1. {{neden: Karesel modelin Sr ve St değerlerini belirlilik katsayısı formülüne yerleştir ¦ Doğrusal modelin Sr ve St değerlerini belirlilik katsayısı formülüne yerleştir}}
> Düşük r², ilişki olmadığı değil, seçilen model biçiminin yanlış olduğu anlamına gelebilir.

? klasik
x₁ = 0, 1, 0, 1, 2; x₂ = 0, 0, 1, 1, 1; y = 1, 3, 0, 2, 4 verisine y = a₀ + a₁x₁ + a₂x₂ çoklu regresyon modelini uydurunuz.
= Toplamlar: n = 5, Σx₁ = 4, Σx₂ = 3, Σx₁² = 6, Σx₂² = 3, Σx₁x₂ = 3, Σy = 10, Σx₁y = 13, Σx₂y = 6.
= Sistem: 5a₀ + 4a₁ + 3a₂ = 10; 4a₀ + 6a₁ + 3a₂ = 13; 3a₀ + 3a₁ + 3a₂ = 6.
= Çözüm: a₀ = **1**, a₁ = **2**, a₂ = **−1**. Tüm artıklar sıfırdır (y = 1 + 2x₁ − x₂). Puanlama: toplamlar 2, sistem 1, çözüm 2. {{neden: Çoklu doğrusal regresyon normal denklemleri için gereken toplamları oluştur ¦ Toplamları ilk normal denklemde yerine koy ¦ Toplamları ikinci normal denklemde yerine koy ¦ Toplamları üçüncü normal denklemde yerine koy ¦ Üç bilinmeyenli doğrusal denklem sistemini çözerek katsayıları bul ¦ Bulunan katsayılarla çoklu regresyon modelini yazıp artıkları kontrol et}}
> Üçüncü denklemden a₀ + a₁ + a₂ = 2 elde edilerek eleme kolaylaşır.

## zor

? coktan
x = 0, π/2, π, 3π/2 ve y = 1,2; 2,9; 1,0; −0,9 verisine y = a₀ + a₁ sin x modeli uydurulduğunda katsayılar nedir?
- a₀ = 1,2, a₁ = 1,7
* a₀ = 1,05, a₁ = 1,9
- a₀ = 1,05, a₁ = 3,8
- a₀ = 1,0, a₁ = 1,9
- a₀ = 4,2, a₁ = 3,8
> sin x = 0, 1, 0, −1: ZᵀZ = [[4, 0], [0, 2]], Zᵀy = [4,2; 3,8] ⇒ a₀ = 1,05, a₁ = 1,9. 3,8 bölme unutulduğunda çıkar. {{neden: Tasarım matrisi Z üzerinden normal denklem matris çarpımlarını oluştur ¦ Köşegen sistemin her satırını köşegen elemanına bölerek katsayıları bul}}

? coktan
Yüksek dereceli polinom regresyonunda normal denklemlerin (ZᵀZa = Zᵀy) sayısal sorunu nedir?
- Matris her zaman tekildir
* Matris kötü koşulludur; QR ayrışımı koşul sayısının karesinden kaçınır
- Matris simetrik değildir
- Matris üç köşegenlidir, Thomas gerekir
- Çözüm iteratif olmak zorundadır
> ZᵀZ Hilbert benzeri yapıdadır ve koşul sayısı Z'nin koşul sayısının karesidir; QR ya da SVD daha kararlıdır.

? coktan
Bir doğru uydurmada n = 7, Sr = 2,9911 ve St = 22,7143'tür. s_y/x ile s_y değerleri sırasıyla hangisidir? (4 ondalık)
- 0,6537 ve 1,8014
* 0,7734 ve 1,9457
- 0,7060 ve 1,9457
- 0,7734 ve 2,1314
- 0,6537 ve 2,1314
> s_y/x = √(2,9911/5) = 0,7734; s_y = √(22,7143/6) = 1,9457. 0,6537 ve 1,8014 n'ye bölünerek bulunur. {{neden: Sr'yi serbestlik derecesine bölüp karekök alarak standart tahmin hatasını bul ¦ St'yi serbestlik derecesine bölüp karekök alarak standart sapmayı bul}}

? coktan
Gerçek ilişkisi y = 3·2^x olan (0, 3), (1, 6), (2, 12) verisine ln y dönüşümüyle üstel model uydurulursa β kaç olur? (4 ondalık)
- 2,0000
- 0,5000
* 0,6931
- 1,0986
- 3,0000
> y = 3e^(x ln 2); ln y = ln 3 + 0,6931x tam doğrusaldır, β = ln 2 = 0,6931, α = 3. {{neden: Tabanı e olacak biçimde üstel ifadeyi yeniden yaz ¦ İki tarafın doğal logaritmasını alarak β ve α parametrelerini doğrudan oku}}

? coktan
Aynı veri için doğrusal model (2 parametre) Sr = 12, karesel model (3 parametre) Sr = 10 vermiştir, n = 8. Standart hatalar s_y/x açısından hangisi doğrudur? (3 ondalık)
- Doğrusal 1,225; karesel 1,118
* Doğrusal 1,414; karesel 1,414
- Doğrusal 1,414; karesel 1,291
- Doğrusal 1,225; karesel 1,291
- Karesel model Sr küçük olduğu için her zaman daha düşük standart hata verir
> √(12/6) = 1,414 ve √(10/5) = 1,414; ek parametre serbestlik derecesini azalttığı için Sr'deki düşüş standart hatayı iyileştirmemiştir.

? dy
Sr'yi azaltmak için polinom derecesini veri sayısının bir eksiğine kadar artırmak, gürültülü veride her zaman en iyi tahmin modelini verir.
= yanlış
> Derece n − 1'de regresyon interpolasyona dönüşür, Sr = 0 olur ama model gürültüyü uydurur ve noktalar arasında salınır.

? dy
Kuvvet modeli y = αx^β, log y ile log x arasında doğrusal bir ilişkiye dönüştüğü için, logaritmanın tabanı (10 ya da e) seçimi β tahminini değiştirmez.
= doğru
> Taban değişimi her iki ekseni aynı sabitle ölçekler; eğim β aynı kalır, yalnızca kesişimin geri dönüşümü tabana göre yapılır.

? klasik
x = 0, 1, 2, 3, 4 ve y = 1,0; 1,6; 2,8; 4,4; 7,6 verisine y = αe^(βx) modelini uydurunuz (α ve β 4 ondalık); x = 2,5 için tahmin yapınız (3 ondalık).
= Y = ln y: 0; 0,4700; 1,0296; 1,4816; 2,0281. ΣY = 5,00938; ΣxY = 15,08665; Σx = 10; Σx² = 30.
= β = (5·15,08665 − 10·5,00938)/(5·30 − 100) = 25,3395/50 = **0,5068**; ln α = 1,001876 − 0,5068·2 = −0,01170 ⇒ α = **0,9884**.
= y(2,5) = 0,9884·e^1,2670 ≈ **3,509**. Puanlama: dönüşüm 1, toplamlar 1, katsayılar 2, tahmin 1. {{neden: Üstel modeli doğrusallaştırmak için y değerlerinin doğal logaritmasını al ¦ Dönüştürülmüş Y değerlerinin toplamını oluştur ¦ x ile Y çarpımlarının toplamını oluştur ¦ x değerlerinin toplamını oluştur ¦ x karelerinin toplamını oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koyarak β'yı bul ¦ Ortalamalar ve eğim yardımıyla kesişim terimini bul ¦ Kesişimin üstelini alarak α parametresini geri dönüştür ¦ Bulunan üstel modelde istenen x değerini yerine koy}}
> Kesişimin geri dönüşümü e^(ln α) ile yapılır.

? klasik
x = 1, 2, 3, 4, 5 ve y = 0,5; 1,7; 3,4; 5,7; 8,4 verisine kuvvet modeli uydurunuz (log₁₀; α ve β 4 ondalık) ve log uzayında r²'yi yorumlayınız.
= X = log x: 0; 0,30103; 0,47712; 0,60206; 0,69897. Y = log y: −0,30103; 0,23045; 0,53148; 0,75587; 0,92428.
= ΣX = 2,07918; ΣY = 2,14105; ΣXY = 1,42408; ΣX² = 1,16930. β = (5·1,42408 − 2,07918·2,14105)/(5·1,16930 − 2,07918²) = **1,7517**; log α = −0,3002 ⇒ α = **0,5009**.
= Log uzayında r² ≈ 0,99997; kuvvet modeli veriyi çok iyi temsil eder. Ancak bu r² dönüştürülmüş uzaya aittir, orijinal y'deki uyum ayrıca kontrol edilmelidir. Puanlama: dönüşüm 1, katsayılar 3, yorum 1. {{neden: Kuvvet modelini doğrusallaştırmak için x değerlerinin logaritmasını al ¦ Kuvvet modelini doğrusallaştırmak için y değerlerinin logaritmasını al ¦ Dönüştürülmüş X değerlerinin toplamını oluştur ¦ Dönüştürülmüş Y değerlerinin toplamını oluştur ¦ X ile Y çarpımlarının toplamını oluştur ¦ X karelerinin toplamını oluştur ¦ En küçük kareler eğim formülünde toplamları yerine koyarak β'yı bul ¦ Ortalamalar ve eğim yardımıyla kesişim terimini bul ¦ Kesişimi tabanın üssü alarak α parametresini geri dönüştür}}
> Model y = 0,5009x^1,7517; x = 2,5'te yaklaşık 2,494 verir. {{neden: Bulunan α ve β parametreleriyle kuvvet modelini yaz ¦ Elde edilen modelde örnek x değerini yerine koy}}

? klasik
x = 0, 1, 2, 3, 4, 5 ve y = 2,1; 7,7; 13,6; 27,2; 40,9; 61,1 verisine ikinci derece polinom uydurunuz. Normal denklemleri yazıp çözünüz (4 ondalık), r² ve s_y/x'i hesaplayınız.
= Σx = 15, Σx² = 55, Σx³ = 225, Σx⁴ = 979, Σy = 152,6, Σxy = 585,6, Σx²y = 2488,8.
= 6a₀ + 15a₁ + 55a₂ = 152,6; 15a₀ + 55a₁ + 225a₂ = 585,6; 55a₀ + 225a₁ + 979a₂ = 2488,8.
= a₀ = **2,4786**, a₁ = **2,3593**, a₂ = **1,8607**. Sr = 3,7466; St = 2513,39 ⇒ r² = **0,9985**; s_y/x = √(3,7466/3) = **1,1175**. Puanlama: toplamlar 1, sistem 1, çözüm 2, ölçütler 1. {{neden: İkinci derece polinom normal denklemleri için gereken toplamları oluştur ¦ Toplamları ilk normal denklemde yerine koy ¦ Toplamları ikinci normal denklemde yerine koy ¦ Toplamları üçüncü normal denklemde yerine koy ¦ Üç bilinmeyenli normal denklem sistemini çözerek katsayıları bul ¦ Polinom tahminlerinden artıkları bulup karelerini toplayarak Sr'yi elde et ¦ Ortalamadan sapmaların karelerini toplayarak St değerini elde et ¦ Belirlilik katsayısı tanımında St ve Sr değerlerini yerine koy ¦ Sr'yi serbestlik derecesine bölüp karekök alarak standart hatayı bul}}
> Paydada n − 3 = 3 kullanılır, çünkü üç katsayı tahmin edilmiştir.

? klasik
y = a₀ + a₁x + a₂x² modeli için normal denklemleri, Sr'nin kısmi türevlerinden türetiniz ve matris biçiminde (ZᵀZa = Zᵀy) gösteriniz.
= ∂Sr/∂a₀ = 0 ⇒ na₀ + Σx·a₁ + Σx²·a₂ = Σy; ∂Sr/∂a₁ = 0 ⇒ Σx·a₀ + Σx²·a₁ + Σx³·a₂ = Σxy; ∂Sr/∂a₂ = 0 ⇒ Σx²·a₀ + Σx³·a₁ + Σx⁴·a₂ = Σx²y.
= Z'nin i. satırı [1, xᵢ, xᵢ²]'dir. ZᵀZ'nin (j, k) elemanı Σxᵢ^(j+k) olur; Zᵀy'nin j. elemanı Σxᵢʲyᵢ'dir. Böylece yukarıdaki sistem ZᵀZa = Zᵀy biçimindedir ve ZᵀZ simetriktir. Puanlama: türevler 3, matris biçimi 2. {{neden: Hata kareleri toplamının a₀'a göre kısmi türevini sıfıra eşitle ¦ Türevi düzenleyip terimleri ayırarak ilk normal denklemi elde et ¦ Hata kareleri toplamının a₁'e göre kısmi türevini sıfıra eşitle ¦ Türevi düzenleyip terimleri ayırarak ikinci normal denklemi elde et ¦ Hata kareleri toplamının a₂'ye göre kısmi türevini sıfıra eşitle ¦ Türevi düzenleyip terimleri ayırarak üçüncü normal denklemi elde et}}
> Aynı yapı herhangi bir zⱼ(x) fonksiyon kümesi için genellenir.

? klasik
x₁ = 0; 2; 2,5; 1; 4; 7, x₂ = 0; 1; 2; 3; 6; 2 ve y = 5; 10; 9; 0; 3; 27 verisine y = a₀ + a₁x₁ + a₂x₂ modelini uydurunuz.
= Toplamlar: n = 6, Σx₁ = 16,5, Σx₂ = 14, Σx₁² = 76,25, Σx₁x₂ = 48, Σx₂² = 54, Σy = 54, Σx₁y = 243,5, Σx₂y = 100.
= Sistem: 6a₀ + 16,5a₁ + 14a₂ = 54; 16,5a₀ + 76,25a₁ + 48a₂ = 243,5; 14a₀ + 48a₁ + 54a₂ = 100.
= Çözüm a₀ = **5**, a₁ = **4**, a₂ = **−3**. Kontrol: (2, 1) için 5 + 8 − 3 = 10 doğru; tüm artıklar sıfırdır. Puanlama: toplamlar 2, sistem 1, çözüm 2. {{neden: Çoklu doğrusal regresyon normal denklemleri için gereken toplamları oluştur ¦ Toplamları ilk normal denklemde yerine koy ¦ Toplamları ikinci normal denklemde yerine koy ¦ Toplamları üçüncü normal denklemde yerine koy ¦ Üç bilinmeyenli normal denklem sistemini çözerek katsayıları bul ¦ Bir veri noktasını modelde yerine koyarak çözümü doğrula}}
> Çoklu regresyonun normal denklemleri de simetrik bir sistemdir.

? klasik
Bir öğrenci, doğrusal regresyonda r² = 0,95 bulduğu için modelin doğru olduğunu söylüyor. Artıklar sırasıyla +, +, −, −, −, −, +, + işaretli ve büyüklükleri uçlarda en fazla. Bu yorumu değerlendiriniz; ne önerirsiniz?
= Yüksek r² modelin biçiminin doğru olduğunu kanıtlamaz. Artıklar rastgele değil, sistematik bir desen (uçlarda pozitif, ortada negatif) gösteriyor; bu, verinin eğrisel (örneğin karesel) olduğunu ve doğrunun bunu yakalayamadığını gösterir.
= Öneri: ikinci derece polinom ya da uygun bir doğrusallaştırma denenmeli, yeni modelin artıkları sıfır etrafında rastgele dağılmalı, s_y/x karşılaştırılmalıdır. Puanlama: eleştiri 3, öneri 2.
> Artık grafiği, r²'nin gösteremediği model biçimi hatasını ortaya çıkarır.

? klasik
Fiziksel olarak orijinden geçmesi gereken F = kx (yay) ilişkisi için en küçük kareler formülünü türetiniz ve (1, 2), (2, 3), (3, 5), (4, 6) verisi için k'yı bulunuz (4 ondalık). Serbest doğru (y = 0,5 + 1,4x) ile farkı yorumlayınız.
= Sr = Σ(yᵢ − kxᵢ)²; dSr/dk = −2Σ(yᵢ − kxᵢ)xᵢ = 0 ⇒ k = Σxᵢyᵢ/Σxᵢ².
= k = 47/30 = **1,5667**. Serbest doğrunun eğimi 1,4'tür; kesişim sıfıra zorlandığı için eğim artmıştır ve artıkların toplamı artık sıfır değildir (Σe = 16 − 1,5667·10 = 0,333). Puanlama: türetme 2, k 2, yorum 1. {{neden: Orijinden geçen doğru için artık kareleri toplamını yaz ¦ Sr'nin k'ya göre türevini alıp sıfıra eşitle ¦ Türev denkleminden k parametresini yalnız bırak ¦ Verilen noktalardan elde edilen toplamları formülde yerine koy}}
> Model fiziksel bir kısıt içeriyorsa kısıtlı model tercih edilir; aksi halde serbest doğru daha küçük Sr verir.

? klasik
Doğrusallaştırma ile bulunan üstel model katsayılarının neden orijinal uzayda en iyi uyumu vermediğini açıklayınız. Daha iyi katsayılar için izlenecek yolu anlatınız.
= ln y'ye doğru uydurmak Σ(ln yᵢ − ln α − βxᵢ)²'yi küçültür. ln dönüşümü büyük y'lerdeki farkları sıkıştırır, küçük y'lerdekileri büyütür; dolayısıyla küçük y değerlerine görece fazla ağırlık verilir ve orijinal Σ(yᵢ − αe^(βxᵢ))² en küçük olmaz.
= Yol: doğrusallaştırmadan bulunan α, β başlangıç tahmini alınır; orijinal model Gauss–Newton gibi doğrusal olmayan regresyonla iteratif olarak iyileştirilir (her adımda model Taylor ile doğrusallaştırılıp düzeltme çözülür). Ağırlıklı en küçük kareler (ağırlık yᵢ²) de bir ara çözümdür. Puanlama: neden 3, yöntem 2.
> Doğrusallaştırma hızlı ve çoğu zaman yeterlidir, ancak hata yapısı orijinal uzayda tanımlıysa düzeltme gerekir.
