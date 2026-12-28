# 12. Hafta: Hipotez Testleri

## kolay

? coktan
I. tip hata nedir?
* H₀ doğruyken H₀'ı reddetmek
- H₀ yanlışken H₀'ı reddetmemek
- H₁ doğruyken H₁'i kabul etmek
- Örneklemi yanlış seçmek
- p-değerini yanlış hesaplamak
> Olasılığı α'dır.

? coktan
p-değeri 0,03 ve α = 0,05 ise karar nedir?
- H₀ reddedilmez
* H₀ reddedilir
- H₁ reddedilir
- Karar verilemez
- α küçültülmelidir
> p ≤ α. {{neden: p-değerini anlamlılık düzeyiyle karşılaştır}}

? coktan
α = 0,05 düzeyinde iki taraflı z testinde kritik değerler nedir?
- ±1,645
- ±2,326
* ±1,96
- ±2,576
- ±1,282
> Her kuyrukta 0,025.

? coktan
"Yeni yöntem ortalama süreyi azaltır" iddiası için doğru hipotezler hangisidir (eski ortalama 30)?
- H₀: μ < 30, H₁: μ = 30
- H₀: μ = 30, H₁: μ ≠ 30
- H₀: μ > 30, H₁: μ ≤ 30
* H₀: μ = 30, H₁: μ < 30
- H₀: μ = 30, H₁: μ > 30
> İddia alternatif hipotezdir.

? coktan
Testin gücü neye eşittir?
- α
- β
- 1 − α
- p-değeri
* 1 − β
> H₁ doğruyken H₀'ı reddetme olasılığı.

? dy
H₀'ın reddedilmemesi H₀'ın doğru olduğunu kanıtlar.
= yanlış
> Yalnızca karşı kanıt yetersizdir.

? klasik
Bir dolum makinesi ortalama 500 ml dolduracak şekilde ayarlıdır; σ = 10 ml. 25 şişelik örneklemde x̄ = 504 ml. α = 0,05 ile makinenin ayarından kayıp kaymadığını test ediniz; p-değerini bulunuz.
= H₀: μ = 500, H₁: μ ≠ 500. Z = (504 − 500)/(10/5) = 2. |Z| = 2 > 1,96 ⇒ H₀ reddedilir. p = 2(1 − Φ(2)) = 2·0,0228 = 0,0455 < 0,05. Yorum: makinenin ayarından kaydığına dair yeterli kanıt var. Puanlama: hipotezler 2, Z 3, karar 3, p 2. {{neden: İki yönlü sıfır ve alternatif hipotezleri kur ¦ Bilinen σ ile z test istatistiğini bul ¦ Test istatistiğinin mutlak değerini iki yönlü z kritik değeriyle karşılaştır ¦ Kritik değer aşıldığı için sıfır hipotezini reddet ¦ İki kuyruk olasılığı olarak p-değerini standart normal tablodan bul}}
> α = 0,01 seçilseydi (kritik 2,576) H₀ reddedilemezdi.

? klasik
Bir üretici ampullerin ortalama ömrünün en az 1000 saat olduğunu iddia ediyor; σ = 60 saat. 36 ampulde x̄ = 985 saat. α = 0,05 ile iddiayı test ediniz.
= H₀: μ = 1000 (≥), H₁: μ < 1000. Z = (985 − 1000)/(60/6) = −1,5. Kritik −1,645; −1,5 > −1,645 ⇒ H₀ reddedilmez. p = Φ(−1,5) = 0,0668 > 0,05. Yorum: ortalamanın 1000'in altında olduğuna dair yeterli kanıt yok (iddia çürütülemedi). Puanlama: hipotezler 3, Z 3, karar 2, yorum 2. {{neden: Sol kuyruklu sıfır ve alternatif hipotezleri kur ¦ Bilinen σ ile z test istatistiğini bul ¦ Test istatistiğini sol kuyruk z kritik değeriyle karşılaştır ¦ İstatistik red bölgesine düşmediği için sıfır hipotezini reddetme ¦ Sol kuyruk olasılığı olarak p-değerini standart normal tablodan bul}}
> Örneklem ortalaması 1000'in altında olsa da fark şansla açıklanabilir.

? klasik
Bir beton karışımının dayanımının 50 MPa'yı aştığı iddia ediliyor. n = 16, x̄ = 52,3, s = 4,8. α = 0,05 ile test ediniz (t₀,₀₅;₁₅ = 1,753).
= H₀: μ = 50, H₁: μ > 50. σ bilinmiyor ⇒ t testi: T = (52,3 − 50)/(4,8/4) = 2,3/1,2 ≈ 1,917. 1,917 > 1,753 ⇒ H₀ reddedilir; dayanımın 50 MPa'yı aştığına dair kanıt var (p ≈ 0,037). Puanlama: hipotezler 2, test seçimi 2, T 3, karar 3. {{neden: Sağ kuyruklu hipotezleri kur ve σ bilinmediğini belirt ¦ Örneklem standart sapmasıyla tek örneklem t test istatistiğini bul ¦ Bulunan T değerini tek yönlü t kritik değeriyle karşılaştır ¦ Kritik değer aşıldığından sıfır hipotezini reddedip sonucu yorumla}}
> 11. haftadaki %95 alt güven sınırı (50,20 > 50) ile aynı sonuç.

? klasik
I. tip hata, II. tip hata, anlamlılık düzeyi ve güç kavramlarını bir mahkeme benzetmesiyle açıklayınız. α küçültülürse β'ya ne olur?
= H₀: "sanık suçsuz". I. tip hata: suçsuzu mahkûm etmek (α). II. tip hata: suçluyu serbest bırakmak (β). Anlamlılık düzeyi: kabul edilen en yüksek I. tip hata olasılığı. Güç: suçluyu mahkûm edebilme olasılığı (1 − β). α küçültülürse (daha güçlü kanıt istenirse) suçluları serbest bırakma riski, yani β, artar (n sabitken). Puanlama: dört kavram 8, α–β ilişkisi 2.
> İkisini birden azaltmanın yolu daha fazla kanıt (büyük n) toplamaktır.

? klasik
Bir süreçte kusur oranının %5 olması bekleniyor. 200 parçalık örneklemde 16 kusurlu bulundu. α = 0,05 ile kusur oranının arttığını test ediniz.
= H₀: p = 0,05, H₁: p > 0,05. p̂ = 0,08. Z = (0,08 − 0,05)/√(0,05·0,95/200) = 0,03/0,01541 ≈ 1,947 > 1,645 ⇒ H₀ reddedilir; p ≈ 0,026. Yorum: kusur oranının arttığına dair kanıt var, süreç incelenmeli. Puanlama: hipotezler 2, SH (p₀ ile) 3, Z 2, karar 3. {{neden: Sağ kuyruklu oran hipotezlerini kur ¦ Kusurlu sayısını örneklem büyüklüğüne bölerek örneklem oranını bul ¦ Sıfır hipotezi oranıyla standart hatayı kurup z istatistiğini kritik değerle karşılaştır ¦ Kritik değer aşıldığı için sıfır hipotezini reddet}}
> Oran testinde SH, H₀ altındaki p₀ ile hesaplanır (güven aralığında p̂ kullanılır).

? klasik
p-değerinin tanımını yazınız. Bir testte z = 2,2 (iki taraflı) bulunduğunda p-değerini hesaplayınız ve α = 0,05 ve α = 0,01 için kararları veriniz. "p = 0,028, H₀'ın doğru olma olasılığı %2,8'dir" ifadesi neden yanlıştır?
= p-değeri: H₀ doğruyken, gözlenen kadar veya daha uç bir test istatistiği elde etme olasılığı. p = 2(1 − Φ(2,2)) = 2·0,0139 = 0,0278. α = 0,05: reddet; α = 0,01: reddetme. İfade yanlıştır: p-değeri H₀ varsayılarak hesaplanan veri olasılığıdır, H₀'ın olasılığı değildir. Puanlama: tanım 3, hesap 3, kararlar 2, yanılgı 2. {{neden: İki taraflı test için p-değerini standart normal tablodan iki kuyruk olarak bul ¦ p-değeri α'dan küçük olduğu için sıfır hipotezini reddet ¦ p-değeri α'dan büyük olduğu için sıfır hipotezini reddetme}}
> p-değeri, verinin H₀ ile ne kadar uyumsuz olduğunu ölçer.

## orta

? coktan
n = 16, s = 4,8, x̄ = 52,3, H₀: μ = 50 için t istatistiği yaklaşık kaçtır?
* 1,92
- 0,48
- 1,20
- 2,30
- 7,67
> 2,3/1,2.

? coktan
Hangi durumda t testi yerine z testi kullanılır?
- n küçük ve σ bilinmiyor
* σ biliniyor
- Veri kategorik
- İki ortalama eşleştirilmiş
- Varyans test ediliyor
> σ bilinirken Z = (x̄ − μ₀)/(σ/√n).

? coktan
Bir para 100 kez atılıyor ve 61 tura geliyor. İki taraflı oran testinin z istatistiği kaçtır?
- 1,1
- 1,96
* 2,2
- 6,1
- 0,11
> (0,61 − 0,5)/0,05.

? coktan
n sabitken α = 0,05'ten α = 0,01'e geçilirse testin gücü nasıl değişir?
- Artar
- Değişmez
- 1 olur
* Azalır
- α'ya eşit olur
> Red bölgesi daralır.

? coktan
α = 0,05 iki taraflı testte H₀: μ = μ₀ reddedildiyse, μ için %95 güven aralığı hakkında ne söylenir?
- μ₀'ı içerir
- 0'ı içerir
- Genişliği sıfırdır
- x̄'yi içermez
* μ₀'ı içermez
> Test–aralık ikiliği.

? dy
Örneklem büyüklüğü artırılırsa, aynı α ile testin gücü artar.
= doğru
> SH küçülür, gerçek fark daha kolay görülür.

? klasik
Bir ölçüm sisteminin kalibrasyonu kontrol ediliyor; referans değer 12,2. Sekiz ölçüm: 12,1; 11,8; 12,4; 12,0; 11,7; 12,3; 12,2; 11,5. α = 0,05 ile ortalamanın referanstan farklı olup olmadığını test ediniz (t₀,₀₂₅;₇ = 2,365).
= x̄ = 12,0, s ≈ 0,3117, SH ≈ 0,1102. H₀: μ = 12,2, H₁: μ ≠ 12,2. T = (12,0 − 12,2)/0,1102 ≈ −1,815. |T| < 2,365 ⇒ H₀ reddedilmez (p ≈ 0,112). Kalibrasyon hatasına dair yeterli kanıt yok. Puanlama: x̄/s 3, T 3, karar 2, yorum 2. {{neden: Verilen ölçümlerden ortalama, standart sapma ve standart hatayı bul ¦ İki yönlü sıfır ve alternatif hipotezleri kur ¦ Tek örneklem t test istatistiğini bul ¦ Test istatistiğinin mutlak değerini iki yönlü t kritik değeriyle karşılaştır ¦ Kritik değer aşılmadığından sıfır hipotezini reddetme}}
> 11. haftadaki %95 aralığı (11,74; 12,26) 12,2'yi içeriyordu: aynı karar.

? klasik
Bir aday seçmenlerin %55'inin kendisini desteklediğini iddia ediyor. 500 kişilik ankette 255 kişi destekliyor. α = 0,05 ile iddianın abartılı olduğunu test ediniz.
= H₀: p = 0,55, H₁: p < 0,55. p̂ = 0,51. SH = √(0,55·0,45/500) ≈ 0,02225. Z = −0,04/0,02225 ≈ −1,798 < −1,645 ⇒ H₀ reddedilir (p ≈ 0,036). Destek oranının %55'ten düşük olduğuna dair kanıt var. Puanlama: hipotezler 2, SH 3, Z 2, karar 3. {{neden: Sol kuyruklu oran hipotezlerini kur ¦ Destekleyen sayısını örneklem büyüklüğüne bölerek örneklem oranını bul ¦ Sıfır hipotezi oranıyla standart hatayı bul ¦ z test istatistiğini bulup sol kuyruk kritik değeriyle karşılaştır ¦ İstatistik red bölgesine düştüğü için sıfır hipotezini reddet}}
> α = 0,01 seçilseydi (kritik −2,326) reddedilemezdi.

? klasik
Bir sınama kuralı: hilesiz olduğu varsayılan para 10 kez atılıyor; 8 veya daha fazla tura gelirse "paranın turaya meyilli olduğu" sonucuna varılıyor. (a) α'yı, (b) gerçekte P(tura) = 0,7 ise β'yı ve gücü hesaplayınız.
= (a) α = P(X ≥ 8 | p = 0,5) = (45 + 10 + 1)/1024 = 56/1024 ≈ 0,0547. (b) β = P(X ≤ 7 | p = 0,7) ≈ 0,6172; güç ≈ 0,3828. Küçük n'de test zayıftır. Puanlama: (a) 4, (b) β 4, güç 2. {{neden: H₀ altında binom dağılımıyla red bölgesinin olasılığını toplayarak α'yı bul ¦ Alternatif p altında reddedilmeme olasılığı β'yı ve tümleyeni olan gücü bul}}
> Kesikli testlerde α tam 0,05 yapılamayabilir.

? klasik
H₀: μ = 50, H₁: μ > 50 testinde σ = 5, n = 25, α = 0,05. (a) x̄ cinsinden red bölgesini bulunuz. (b) Gerçek ortalama 52 ise II. tip hata olasılığını ve gücü hesaplayınız.
= (a) SH = 1 ⇒ x̄ > 50 + 1,645 = 51,645. (b) β = P(X̄ ≤ 51,645 | μ = 52) = Φ((51,645 − 52)/1) = Φ(−0,355) ≈ 0,361. Güç ≈ 0,639. Puanlama: (a) 4, (b) β 4, güç 2. {{neden: Anakütle standart sapmasını kök n'ye bölerek standart hatayı bul ¦ Sağ kuyruk z kritik değeriyle x̄ cinsinden red sınırını belirle ¦ Gerçek ortalama altında red sınırını standartlaştırıp normal tablodan β'yı bul}}
> Güç, gerçek fark büyüdükçe 1'e yaklaşır.

? klasik
Normal anakütlede varyansın 16'dan büyük olduğu iddia ediliyor. n = 10, s² = 25. α = 0,05 ile test ediniz (χ²₀,₀₅;₉ = 16,919).
= H₀: σ² = 16, H₁: σ² > 16. χ² = (n − 1)s²/σ₀² = 9·25/16 = 14,06 < 16,919 ⇒ H₀ reddedilmez (p ≈ 0,12). Örneklem varyansı büyük görünse de küçük n'de bu fark şansla açıklanabilir. Puanlama: hipotezler 2, istatistik 4, karar 2, yorum 2. {{neden: Sağ kuyruklu varyans hipotezlerini kur ¦ Ki-kare test istatistiğini bulup tablo kritik değeriyle karşılaştır ¦ İstatistik kritik değerin altında kaldığından sıfır hipotezini reddetme}}
> Varyans testleri normallik varsayımına çok duyarlıdır.

## zor

? coktan
z testi için tek taraflı, α = 0,05, güç 0,90, σ = 5, saptanacak fark δ = 2 ise gerekli n yaklaşık kaçtır?
* 54
- 27
- 43
- 68
- 100
> ((1,645 + 1,282)·5/2)² ≈ 53,5. {{neden: Tek taraflı z testi örneklem büyüklüğü formülünde verilenleri yerine koy}}

? coktan
Aynı veriyle iki taraflı test p = 0,08 verdiyse, aynı yöndeki tek taraflı testin p-değeri kaçtır?
- 0,16
* 0,04
- 0,08
- 0,92
- 0,02
> Tek kuyruk yarısıdır (gözlenen yön H₁ yönündeyse).

? coktan
20 bağımsız test, hepsinde H₀ doğru ve α = 0,05 ise en az birinde H₀'ın yanlışlıkla reddedilme olasılığı yaklaşık kaçtır?
- 0,05
- 0,36
* 0,64
- 1
- 0,95
> 1 − 0,95²⁰.

? coktan
Çok büyük bir örneklemde (n = 1 000 000) çok küçük bir fark bile anlamlı çıkabilir. Bu durumda dikkat edilmesi gereken nedir?
- p-değeri her zaman yanlıştır
- α büyütülmelidir
- t testi kullanılmalıdır
* İstatistiksel anlamlılık pratik önem anlamına gelmez
- Test geçersizdir
> Etki büyüklüğü ayrıca değerlendirilmelidir.

? coktan
z testinde gerçek fark δ = 5, σ = 10, n = 25, α = 0,05 iki taraflı ise güç yaklaşık kaçtır?
- 0,05
- 0,50
- 0,90
- 0,98
* 0,71
> 1 − Φ((3,92 − 5)/2) + Φ((−3,92 − 5)/2).

? dy
α = 0,05'te H₀ reddedilmişse, α = 0,10'da da reddedilir.
= doğru
> p ≤ 0,05 ⇒ p ≤ 0,10. {{neden: İlk düzeyde red koşulunu p-değeri cinsinden yaz ¦ Geçişlilikle daha büyük anlamlılık düzeyinde de koşulun sağlandığını göster}}

? klasik
Tek taraflı z testi (H₁: μ > μ₀) için güç 1 − β'yı sağlayacak örneklem büyüklüğü formülü n = ((z_α + z_β)σ/δ)²'yi türetiniz. σ = 5, δ = 2, α = 0,05, güç 0,90 için n'i bulunuz.
= Red sınırı c = μ₀ + z_α σ/√n. μ = μ₀ + δ iken güç: P(X̄ > c) = 1 − β ⇒ (c − μ₀ − δ)/(σ/√n) = −z_β ⇒ z_α σ/√n − δ = −z_β σ/√n ⇒ δ = (z_α + z_β)σ/√n ⇒ n = ((z_α + z_β)σ/δ)². Sayısal: ((1,645 + 1,282)·5/2)² = (7,317)² ≈ 53,5 ⇒ n = 54. Puanlama: türetme 6, hesap 4. {{neden: Sağ kuyruklu z testi için x̄ cinsinden red sınırını yaz ¦ Alternatif ortalama altında testin gücü tanımını olasılık olarak kur ¦ Olasılık ifadesini standartlaştırıp ilgili z kritik değerine eşitle ¦ Red sınırı ifadesini yerine koyup paydadan kurtul ¦ Fark δ'yı yalnız bırakarak z terimlerini topla ¦ Denklemden örneklem büyüklüğü n'yi çek ¦ Verilen sayısal değerleri türetilen formülde yerine koy ¦ Bulunan örneklem büyüklüğünü bir üst tam sayıya yuvarla}}
> δ yarıya inerse gereken n 4 katına çıkar.

? klasik
μ₀ = 500, σ = 10, n = 25, α = 0,05 iki taraflı z testi. Gerçek ortalama 505 ise testin gücünü hesaplayınız. n = 100 olsaydı güç ne olurdu?
= n = 25: SH = 2; red: x̄ < 496,08 veya x̄ > 503,92. Güç = P(X̄ > 503,92 | 505) + P(X̄ < 496,08 | 505) = 1 − Φ(−0,54) + Φ(−4,46) ≈ 0,7054 + 0,0000 ≈ 0,705. n = 100: SH = 1; red: |x̄ − 500| > 1,96 ⇒ güç ≈ 1 − Φ(1,96 − 5) = Φ(3,04) ≈ 0,9988. Puanlama: red bölgesi 3, n = 25 gücü 4, n = 100 gücü 3. {{neden: İlk örneklem büyüklüğü için standart hatayı bul ¦ İki yönlü red sınırlarını belirleyip alternatif ortalama altında gücü normal tablodan bul ¦ İkinci örneklem büyüklüğü için standart hatayı bul ¦ Yeni standart hatayla iki yönlü red bölgesini yaz ¦ Alternatif ortalama altında baskın kuyruk olasılığından gücü bul}}
> Örneklemi 4 katına çıkarmak gücü %70'ten %99,9'a taşıdı.

? klasik
Bir araştırmacı 20 farklı gen için birbirinden bağımsız 20 test yapıyor (α = 0,05) ve aslında hiçbir gerçek etki yok. (a) Beklenen yanlış pozitif sayısını, (b) en az bir yanlış pozitif olasılığını bulunuz. (c) Bonferroni düzeltmesiyle her test için α ne olmalıdır ve bu durumda (b) ne olur?
= (a) 20·0,05 = 1. (b) 1 − 0,95²⁰ ≈ 0,642. (c) α' = 0,05/20 = 0,0025; 1 − 0,9975²⁰ ≈ 0,0488 ≤ 0,05. Puanlama: (a) 2, (b) 4, (c) 4. {{neden: Test sayısını α ile çarparak beklenen yanlış pozitif sayısını bul ¦ Bağımsızlık altında tüm testlerin doğru çıkma olasılığını birden çıkar ¦ Bonferroni düzeltmesiyle α'yı test sayısına böl ¦ Düzeltilmiş α ile en az bir yanlış pozitif olasılığını yeniden bul}}
> Çoklu test sorunu, "p-hacking" ve tekrarlanamayan bulguların temel nedenlerindendir.

? klasik
Hilesiz olduğu varsayılan bir zarda 60 atışta 15 kez 6 geldi. α = 0,05 ile zarın 6 için hileli olup olmadığını (iki taraflı) test ediniz. Tek taraflı test (6 daha sık) yapılsaydı sonuç ne olurdu?
= H₀: p = 1/6. p̂ = 0,25. SH = √((1/6)(5/6)/60) ≈ 0,0481. Z = (0,25 − 0,1667)/0,0481 ≈ 1,732. İki taraflı: |Z| < 1,96 ⇒ reddedilmez (p ≈ 0,083). Tek taraflı: Z > 1,645 ⇒ reddedilir (p ≈ 0,042). Hipotez yönü veriyi görmeden önce belirlenmelidir; veriye bakıp tek taraflı teste geçmek α'yı şişirir. Puanlama: Z 4, iki karar 4, yorum 2. {{neden: Hilesiz zar için sıfır hipotezini yaz ¦ Gözlenen oranı başarı sayısını atış sayısına bölerek bul ¦ Sıfır hipotezi oranıyla standart hatayı bul ¦ Örneklem oranını standartlaştırarak z test istatistiğini bul ¦ İki taraflı test için mutlak Z değerini kritik değerle karşılaştır ¦ Kritik değer aşılmadığından sıfır hipotezini reddetme ¦ Tek taraflı test için Z değerini tek kuyruk kritik değeriyle karşılaştır ¦ Kritik değer aşıldığından sıfır hipotezini reddet}}
> Yön, araştırma sorusundan gelir, veriden değil.

? klasik
"İstatistiksel anlamlılık" ile "pratik önem" arasındaki farkı açıklayınız. Bir web sitesinde tıklama oranı uzun süredir %10,0'dır. Yeni tasarım n = 1 000 000 ziyaretçiye gösterilmiş, oran %10,1 çıkmış ve p < 0,001 bulunmuş. Karar vericiye ne önerirsiniz?
= Anlamlılık: gözlenen farkın şansla açıklanamayacağı; pratik önem: farkın büyüklüğünün gerçek dünyada değerli olup olmadığı. Çok büyük n'de 0,1 puanlık küçük fark bile anlamlı çıkar. Öneri: etki büyüklüğünü ve güven aralığını raporla (ör. fark ≈ 0,1 puan ± ~0,06); tasarım değişikliğinin maliyeti bu kazançla karşılaştırılarak karar verilmeli. Puanlama: iki kavram 4, örnek yorumu 4, öneri 2.
> p-değeri etkinin büyüklüğünü söylemez.

## kolay

? klasik
Bir hipotez testinin beş adımını yazınız ve "Bir kahve makinesi bardaklara ortalama 200 ml dolduruyor mu?" sorusuna (σ = 6, n = 36, x̄ = 198, α = 0,05) uygulayınız.
= (1) H₀: μ = 200, H₁: μ ≠ 200. (2) α = 0,05. (3) Z = (198 − 200)/(6/6) = −2. (4) |Z| = 2 > 1,96 ⇒ H₀ reddedilir (p = 0,0455). (5) Yorum: makinenin ortalama 200 ml doldurmadığına (daha az doldurduğuna) dair kanıt var. Puanlama: adımlar 5, uygulama 5. {{neden: İki yönlü sıfır ve alternatif hipotezleri kur ¦ Anlamlılık düzeyini belirle ¦ Bilinen σ ile z test istatistiğini bul ¦ Test istatistiğinin mutlak değerini iki yönlü z kritik değeriyle karşılaştır ¦ Kritik değer aşıldığı için sıfır hipotezini reddet}}
> Yorum her zaman problemin bağlamında yazılmalıdır.

## orta

? klasik
Bir yazılımın yanıt süresinin ortalama 100 ms'nin altına düştüğü iddia ediliyor. 9 ölçümde x̄ = 98 ms, s = 3 ms. α = 0,05 ile test ediniz (t₀,₀₅;₈ = 1,860).
= H₀: μ = 100, H₁: μ < 100. T = (98 − 100)/(3/3) = −2. −2 < −1,860 ⇒ H₀ reddedilir (p ≈ 0,040). Yanıt süresinin azaldığına dair kanıt var. Puanlama: hipotezler 2, T 3, kritik değer 2, karar 3. {{neden: Sol kuyruklu sıfır ve alternatif hipotezleri kur ¦ Örneklem standart sapmasıyla tek örneklem t test istatistiğini bul ¦ Bulunan T değerini sol kuyruk t kritik değeriyle karşılaştır ¦ İstatistik red bölgesine düştüğünden sıfır hipotezini reddet}}
> Sol kuyruk testinde kritik değer negatiftir.

? klasik
Bir para 100 kez atılıyor ve 61 tura geliyor. α = 0,05 ile paranın hilesiz olup olmadığını test ediniz; p-değerini bulunuz ve sonucu %95 güven aralığıyla doğrulayınız.
= H₀: p = 0,5, H₁: p ≠ 0,5. Z = (0,61 − 0,5)/√(0,25/100) = 0,11/0,05 = 2,2 > 1,96 ⇒ reddedilir; p = 0,0278. Güven aralığı: 0,61 ± 1,96√(0,61·0,39/100) = 0,61 ± 0,0956 ⇒ (0,514; 0,706); 0,5 aralığın dışında ✓. Puanlama: Z 3, karar ve p 3, aralık 3, tutarlılık 1. {{neden: İki yönlü oran hipotezlerini kur ¦ Sıfır hipotezi oranıyla z test istatistiğini bulup kritik değerle karşılaştır ¦ Kritik değer aşıldığı için red kararını ve p-değerini yaz ¦ Örneklem oranıyla %95 güven aralığını kur ¦ Aralık sınırlarını yazıp sıfır hipotezi değerinin dışarıda kaldığını doğrula}}
> Aralıkta SH p̂ ile, testte p₀ ile hesaplanır; sonuçlar sınırda farklılaşabilir.

## zor

? klasik
n = 21 gözlemle yapılan iki taraflı t testinde T = 2,5 bulunmuştur. (a) p-değerini t(20) tablosundan (t₀,₀₂₅ = 2,086; t₀,₀₁ = 2,528) aralık olarak belirtiniz. (b) α = 0,05 ve α = 0,01 için kararları veriniz. (c) Aynı T, n = ∞ (z) için p-değeri nedir?
= (a) 2,086 < 2,5 < 2,528 ⇒ tek kuyruk 0,01 < P < 0,025 ⇒ iki taraflı 0,02 < p < 0,05 (kesin ≈ 0,021). (b) α = 0,05: reddet; α = 0,01: reddetme. (c) 2(1 − Φ(2,5)) = 2·0,0062 = 0,0124. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Gözlenen T istatistiğini verilen t tablosu kritik değerleri arasına yerleştir ¦ Kritik değerlerin kuyruk olasılıklarından tek kuyruk olasılık aralığını yaz ¦ İki taraflı test olduğu için olasılık sınırlarını ikiyle çarp ¦ p-değeri aralığı α'nın altında kaldığından sıfır hipotezini reddet ¦ p-değeri aralığı α'nın üstünde kaldığından sıfır hipotezini reddetme ¦ Büyük n için standart normal tablodan iki kuyruk p-değerini bul}}
> t'nin kalın kuyrukları, aynı istatistik için z'ye göre daha büyük p verir.
