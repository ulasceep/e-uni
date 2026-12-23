# 13. Hafta: İki Örneklem Testleri ve Ki-Kare Testleri

## kolay

? coktan
Aynı 10 öğrencinin bir kurstan önce ve sonra aldığı puanları karşılaştırmak için hangi test uygundur?
* Eşleştirilmiş t testi
- Bağımsız iki örneklem t testi
- Ki-kare bağımsızlık testi
- Tek oran z testi
- Varyans testi
> Aynı birimler iki kez ölçülmüştür.

? coktan
Ki-kare uyum iyiliği testinde 6 kategori varsa (parametre tahmini yok) serbestlik derecesi kaçtır?
- 6
* 5
- 4
- 7
- 1
> k − 1.

? coktan
3 × 4'lük bir olasılık tablosunda bağımsızlık testinin serbestlik derecesi kaçtır?
- 12
- 7
* 6
- 11
- 5
> (3 − 1)(4 − 1).

? coktan
Bağımsızlık testinde satır toplamı 50, sütun toplamı 70, genel toplam 100 olan hücrenin beklenen frekansı kaçtır?
- 50
- 70
- 3500
* 35
- 15
> 50·70/100.

? coktan
İki oran testinde H₀ altında standart hata hesaplanırken hangi oran kullanılır?
- p̂₁
- p̂₂
- 0,5
- p̂₁ − p̂₂
* Birleştirilmiş oran p̄
> H₀: p₁ = p₂ = p. {{neden: Sıfır hipotezinde iki anakütle oranının ortak p değerine eşitliğini yaz}}

? dy
Ki-kare testinde her hücrenin beklenen frekansının en az 5 olması istenir.
= doğru
> Ki-kare yaklaşımının geçerliliği için.

? klasik
İki farklı katkı maddesiyle üretilen numunelerin dayanımları: A: 12, 15, 11, 14, 13; B: 16, 14, 17, 15, 18. Varyansların eşit olduğu varsayımıyla α = 0,05'te ortalama dayanımların farklı olup olmadığını test ediniz (t₀,₀₂₅;₈ = 2,306).
= x̄_A = 13, s_A² = 2,5; x̄_B = 16, s_B² = 2,5. s_p² = (4·2,5 + 4·2,5)/8 = 2,5, s_p ≈ 1,581. SH = 1,581·√(1/5 + 1/5) = 1,0. T = (13 − 16)/1,0 = −3,0. |T| > 2,306 ⇒ H₀ reddedilir (p ≈ 0,017). B katkı maddesi daha yüksek dayanım veriyor. Puanlama: ortalama/varyans 3, s_p 2, T 3, karar 2. {{neden: İlk grubun örneklem ortalamasını ve varyansını bul ¦ İkinci grubun örneklem ortalamasını ve varyansını bul ¦ Eşit varyans varsayımıyla birleştirilmiş varyansı ve standart sapmayı bul ¦ Birleştirilmiş standart sapmayla iki ortalama farkının standart hatasını bul ¦ İki örneklem t test istatistiğini bul ¦ Test istatistiğinin mutlak değerini iki yönlü t kritik değeriyle karşılaştır ¦ Kritik değer aşıldığı için sıfır hipotezini reddet}}
> μ_A − μ_B için %95 aralık: −3 ± 2,306 = (−5,31; −0,69), 0'ı içermez.

? klasik
Altı kişinin bir diyet programından önce ve sonra kiloları: önce 72, 80, 65, 90, 78, 85; sonra 70, 76, 66, 84, 75, 80. α = 0,05 ile programın kilo kaybettirdiğini (tek taraflı) test ediniz (t₀,₀₅;₅ = 2,015).
= d = önce − sonra: 2, 4, −1, 6, 3, 5. d̄ = 19/6 ≈ 3,167. s_d: sapma kareleri toplamı = Σd² − 6d̄² = 91 − 60,17 = 30,83 ⇒ s_d² = 6,167, s_d ≈ 2,483. T = 3,167/(2,483/√6) ≈ 3,124 > 2,015 ⇒ H₀ (μ_d = 0) reddedilir; program kilo kaybettiriyor (tek taraflı p ≈ 0,013). Puanlama: farklar 2, d̄ ve s_d 3, T 3, karar 2. {{neden: Farkların aritmetik ortalamasını al ¦ Kısa kareler toplamı formülünü uygula ¦ Serbestlik derecesine bölüp karekökünü al ¦ Eşleştirilmiş t istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet ¦ }}
> Bu veriyi bağımsız örneklem gibi analiz etmek, kişiler arası büyük farklar yüzünden etkiyi gizlerdi.

? klasik
Bir zar 120 kez atılıyor; gelen sayılar: 1: 15, 2: 22, 3: 18, 4: 25, 5: 17, 6: 23. α = 0,05 ile zarın hilesiz olup olmadığını ki-kare uyum iyiliği testiyle sınayınız (χ²₀,₀₅;₅ = 11,07).
= H₀: her yüz 1/6 olasılıklı ⇒ E = 20. χ² = (25 + 4 + 4 + 25 + 9 + 9)/20 = 76/20 = 3,8. s.d. = 5. 3,8 < 11,07 ⇒ H₀ reddedilmez (p ≈ 0,58). Zarın hileli olduğuna dair kanıt yok. Puanlama: E 2, χ² 4, s.d. 2, karar 2. {{neden: Hilesiz zar varsayımını sıfır hipotezi olarak kur ¦ Toplam atış sayısını eşit yüz olasılığıyla çarp ¦ Ki-kare uyum iyiliği formülünü uygula ve serbestlik derecesini yaz ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır ¦ Değer kritik eşikten küçük kaldığı için sıfır hipotezini reddetme}}
> Gözlenen dalgalanmalar 120 atış için olağandır.

? klasik
Bir fabrikada 100 çalışanın vardiyası ve iş memnuniyeti: Gündüz: 40 memnun, 10 memnun değil; Gece: 30 memnun, 20 memnun değil. α = 0,05 ile memnuniyetin vardiyadan bağımsız olup olmadığını test ediniz (χ²₀,₀₅;₁ = 3,841).
= Satır toplamları 50, 50; sütun toplamları 70, 30. E: 35, 15, 35, 15. χ² = 25/35 + 25/15 + 25/35 + 25/15 = 0,714 + 1,667 + 0,714 + 1,667 ≈ 4,762. s.d. = 1. 4,762 > 3,841 ⇒ H₀ reddedilir (p ≈ 0,029); memnuniyet vardiyaya bağlı (gece vardiyası daha az memnun). Puanlama: E 3, χ² 4, s.d. 1, karar 2. {{neden: Beklenen frekanslardan ki-kare bağımsızlık istatistiğini elde et ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır}}
> 2 × 2 tabloda bu test, iki oran z testinin karesine eşdeğerdir.

? klasik
İki vardiyada kusur oranları: 1. vardiya 200 parçada 60 kusurlu, 2. vardiya 250 parçada 45 kusurlu. α = 0,05 ile kusur oranlarının farklı olup olmadığını test ediniz.
= p̂₁ = 0,30, p̂₂ = 0,18, p̄ = 105/450 ≈ 0,2333. SH = √(0,2333·0,7667·(1/200 + 1/250)) = √(0,17889·0,009) ≈ 0,04012. Z = 0,12/0,04012 ≈ 2,99 > 1,96 ⇒ H₀ reddedilir (p ≈ 0,003). Puanlama: oranlar 2, p̄ 2, SH 3, Z ve karar 3. {{neden: Örneklem kusur oranlarını ve birleştirilmiş oranı yaz ¦ Birleştirilmiş oranla standart hata formülünü uygula ¦ İki oran z istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}
> 11. haftadaki güven aralığı (0,041; 0,199) da 0'ı içermiyordu.

? klasik
Bağımsız iki örneklem ile eşleştirilmiş örneklem tasarımlarını karşılaştırınız. Her biri için bir mühendislik örneği veriniz ve eşleştirmenin neden daha güçlü olabileceğini açıklayınız.
= Bağımsız: iki grup farklı birimlerden oluşur (ör. A ve B tedarikçisinden rastgele seçilen parçaların dayanımı). Eşleştirilmiş: her birim iki koşulda ölçülür (ör. aynı 10 parçanın iki farklı ölçüm cihazıyla ölçülmesi; aynı araçların iki lastik tipiyle yakıt tüketimi). Eşleştirmede analiz farklar üzerinden yapılır; birimler arası değişkenlik (parçadan parçaya fark) farklarda sadeleşir, böylece s_d küçülür ve test gücü artar. Puanlama: tanımlar 4, örnekler 3, açıklama 3.
> Eşleştirilmiş veriye bağımsız test uygulamak yaygın bir hatadır.

## orta

? coktan
İki bağımsız örneklem t testinde (eşit varyans) n₁ = 8 ve n₂ = 10 ise serbestlik derecesi kaçtır?
* 16
- 18
- 17
- 9
- 7
> n₁ + n₂ − 2.

? coktan
Eşleştirilmiş t testinde test istatistiği nedir?
- (x̄₁ − x̄₂)/s_p
* d̄/(s_d/√n)
- (x̄₁ − x̄₂)/√(s₁² + s₂²)
- Σ(O − E)²/E
- d̄/s_d
> Farklar üzerinde tek örneklem t testi.

? coktan
Gözlenen 80, 80, 40 ve beklenen 100, 60, 40 frekansları için ki-kare istatistiği kaçtır?
- 4
- 6,67
* 10,67
- 2,67
- 0
> 400/100 + 400/60 + 0.

? coktan
Birleştirilmiş varyans s_p² hangi varsayıma dayanır?
- Örneklemler eşleştirilmiştir
- Örneklem büyüklükleri eşittir
- Ortalamalar eşittir
* İki anakütle varyansı eşittir
- Veriler kategoriktir
> σ₁² = σ₂². {{neden: Eşit anakütle varyansı varsayımını sembolle göster}}

? coktan
Ki-kare istatistiği hangi durumda 0 olur?
- Tüm gözlenen frekanslar 0 ise
- s.d. 0 ise
- n çok büyükse
- H₀ yanlışsa
* Tüm gözlenen frekanslar beklenenlere eşitse
> Σ(O − E)²/E = 0. {{neden: Gözlenen ve beklenen frekanslar eşitse pay sıfırlanır}}

? dy
Ki-kare bağımsızlık testinde H₀ reddedilirse iki değişken arasında neden-sonuç ilişkisi kanıtlanmış olur.
= yanlış
> Yalnızca ilişki (bağımlılık) gösterilir; nedensellik değil.

? klasik
Bir ürünün tercih edilen rengi hakkında H₀: kırmızı %50, mavi %30, yeşil %20. 200 kişide 80 kırmızı, 80 mavi, 40 yeşil tercih edildi. α = 0,05 ile test ediniz (χ²₀,₀₅;₂ = 5,991).
= E = 100, 60, 40. χ² = (80 − 100)²/100 + (80 − 60)²/60 + 0 = 4 + 6,667 = 10,667. s.d. = 2. 10,667 > 5,991 ⇒ H₀ reddedilir (p ≈ 0,005); tercihler varsayılan oranlara uymuyor (mavi beklenenden fazla). Puanlama: E 3, χ² 4, karar 3. {{neden: Örneklem büyüklüğünü kuramsal renk oranlarıyla çarp ¦ Ki-kare uyum iyiliği formülünü uygula ve serbestlik derecesini yaz ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır ¦ }}
> Hangi hücrelerin katkısı büyük ((O − E)²/E) incelenerek farkın kaynağı bulunur.

? klasik
Bir makine parkında 3 makinenin ürettiği kusurların türü: M1: 20 boyut, 30 yüzey; M2: 25 boyut, 25 yüzey; M3: 45 boyut, 15 yüzey. α = 0,05 ile kusur türünün makineden bağımsız olup olmadığını test ediniz (χ²₀,₀₅;₂ = 5,991).
= Satır toplamları 50, 50, 60; sütun toplamları 90, 70; n = 160. E: M1 (28,125; 21,875), M2 (28,125; 21,875), M3 (33,75; 26,25). χ² = 8,125²/28,125 + 8,125²/21,875 + 3,125²/28,125 + 3,125²/21,875 + 11,25²/33,75 + 11,25²/26,25 = 2,347 + 3,018 + 0,347 + 0,446 + 3,75 + 4,821 ≈ 14,73. s.d. = 2. 14,73 > 5,991 ⇒ reddedilir (p ≈ 0,0006); M3 belirgin şekilde daha çok boyut kusuru üretiyor. Puanlama: E 4, χ² 4, karar 2. {{neden: Gözlenen ve beklenen farklarından ki-kare istatistiğini elde et ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır ¦ }}
> En büyük katkılar M3 hücrelerinden geliyor.

? klasik
Yeni bir algoritmanın eski algoritmadan daha hızlı olduğu iddia ediliyor. Yeni: n = 40, x̄ = 12,4 ms, s = 2,0; eski: n = 45, x̄ = 13,5 ms, s = 2,5. α = 0,05 ile test ediniz.
= H₀: μ_Y = μ_E, H₁: μ_Y < μ_E. Büyük örneklemler ⇒ Z = (12,4 − 13,5)/√(4/40 + 6,25/45) = −1,1/√(0,1 + 0,1389) = −1,1/0,4888 ≈ −2,25 < −1,645 ⇒ H₀ reddedilir (p ≈ 0,012). Yeni algoritma daha hızlı. Puanlama: hipotezler 2, SH 3, Z 3, karar 2. {{neden: Tek taraflı hız iddiasına göre hipotezleri kur ¦ Merkezi limit teoremiyle normal yaklaşım kullan ¦ İki ortalama z istatistiğini sol kuyruk kritik değeriyle karşılaştır ¦ Test istatistiği ret bölgesine düştüğü için sıfır hipotezini reddet}}
> Büyük n'de t ve z neredeyse aynı sonucu verir.

? klasik
İki malzeme için çekme dayanımı: A: n = 8, x̄ = 25,2, s = 1,8; B: n = 10, x̄ = 23,6, s = 2,1. Eşit varyans varsayımıyla α = 0,05'te farkı test ediniz (t₀,₀₂₅;₁₆ = 2,120).
= s_p² = (7·3,24 + 9·4,41)/16 = (22,68 + 39,69)/16 = 3,898, s_p ≈ 1,974. SH = 1,974·√(1/8 + 1/10) = 1,974·0,4743 ≈ 0,9365. T = 1,6/0,9365 ≈ 1,708 < 2,120 ⇒ H₀ reddedilmez (p ≈ 0,107). Puanlama: s_p 4, SH 2, T 2, karar 2. {{neden: Serbestlik dereceleriyle ağırlıklı birleştirilmiş varyansı ve karekökünü al ¦ Birleştirilmiş standart sapmayla farkın standart hatasını yaz ¦ İki örneklem t istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değerden küçük olduğu için sıfır hipotezini reddetme}}
> Gözlenen 1,6 birimlik fark, bu örneklem büyüklüklerinde şansla açıklanabilir.

? klasik
Diyet örneğinde (d̄ ≈ 3,167, s_d ≈ 2,483, n = 6) ortalama kilo kaybı için %95 güven aralığını kurunuz (t₀,₀₂₅;₅ = 2,571) ve iki taraflı testle ilişkisini açıklayınız.
= SH = 2,483/√6 ≈ 1,014. E = 2,571·1,014 ≈ 2,607. Aralık (0,56; 5,77) kg. 0'ı içermediğinden α = 0,05 iki taraflı testte H₀: μ_d = 0 reddedilir (T = 3,124 > 2,571 ile tutarlı). Puanlama: SH 2, E 3, aralık 3, ilişki 2. {{neden: Standart sapmayı örneklem büyüklüğünün kareköküne böl ¦ Kritik t değeriyle standart hatayı çarpıp hata payını bul}}
> Aralık, etkinin büyüklüğü hakkında testten fazla bilgi verir.

## zor

? coktan
Mendel'in bezelye deneyinde beklenen oranlar 9:3:3:1, gözlenen 315, 108, 101, 32 (n = 556). Ki-kare istatistiği yaklaşık kaçtır ve karar nedir (χ²₀,₀₅;₃ = 7,815)?
* 0,47; H₀ reddedilmez
- 7,9; H₀ reddedilir
- 3,2; H₀ reddedilmez
- 12,4; H₀ reddedilir
- 0; tam uyum
> Gözlenenler beklenene çok yakın.

? coktan
2 × 2 tabloda ki-kare istatistiği 4,762 ise karşılık gelen iki oran z istatistiğinin mutlak değeri yaklaşık kaçtır?
- 4,762
* 2,18
- 1,96
- 22,68
- 3,84
> χ² = z², √4,762 ≈ 2,18. {{neden: Ki-kare değerinin karekökünü alarak z istatistiğine geç}}

? coktan
Poisson uyumu için ki-kare testinde 5 kategori varsa ve λ veriden tahmin edildiyse serbestlik derecesi kaçtır?
- 5
- 4
* 3
- 2
- 1
> k − 1 − (tahmin edilen parametre sayısı).

? coktan
Varyansları çok farklı olan iki bağımsız örneklemde ortalama karşılaştırması için hangisi uygundur?
- Birleştirilmiş t testi
- Eşleştirilmiş t testi
- Ki-kare uyum testi
* Welch t testi
- z testi (n küçükken)
> Eşit varyans varsayımı gerektirmez.

? coktan
Bir ki-kare testinde bazı beklenen frekanslar 5'in altındaysa ne yapılabilir?
- Test olduğu gibi uygulanır
- Gözlenen frekanslar 5'e yükseltilir
- s.d. artırılır
- α büyütülür
* Komşu kategoriler birleştirilir
> Beklenen frekansları yükseltmek için.

? dy
Eşleştirilmiş veriler bağımsız örneklem t testiyle analiz edilirse genellikle testin gücü düşer.
= doğru
> Birimler arası değişkenlik hataya eklenir.

? klasik
Diyet verisini (önce 72, 80, 65, 90, 78, 85; sonra 70, 76, 66, 84, 75, 80) yanlışlıkla iki bağımsız örneklem gibi analiz ediniz (birleştirilmiş t, t₀,₀₂₅;₁₀ = 2,228) ve eşleştirilmiş test sonucuyla (T ≈ 3,12) karşılaştırınız.
= x̄_önce = 78,33, s² = 80,27; x̄_sonra = 75,17, s² = 42,57. s_p² = (80,27 + 42,57)/2 = 61,42, s_p ≈ 7,837. SH = 7,837·√(1/3) ≈ 4,525. T = 3,167/4,525 ≈ 0,70 < 2,228 ⇒ fark anlamlı değil. Eşleştirilmiş testte T ≈ 3,12 ve anlamlıydı. Kişiler arası büyük farklar (65–90 kg) bağımsız analizde hatayı şişirir; eşleştirme bunu ortadan kaldırır. Puanlama: bağımsız analiz 6, karşılaştırma ve yorum 4. {{neden: Önceki ölçümlerin ortalamasını ve örneklem varyansını elde et ¦ Sonraki ölçümlerin ortalamasını ve örneklem varyansını elde et ¦ Eşit örneklem büyüklüğünde iki varyansın ortalamasını ve karekökünü al ¦ Birleştirilmiş standart sapmayla farkın standart hatasını yaz ¦ Bağımsız örneklem t istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değerin altında kaldığı için fark anlamsız ¦ }}
> Tasarım, analiz yöntemini belirler.

? klasik
2 × 2 tabloda (Gündüz 40/10, Gece 30/20) ki-kare istatistiğinin iki oran z istatistiğinin karesine eşit olduğunu sayısal olarak gösteriniz.
= Oranlar: p̂₁ = 40/50 = 0,8, p̂₂ = 30/50 = 0,6, p̄ = 0,7. SH = √(0,7·0,3·(1/50 + 1/50)) = √(0,21·0,04) = √0,0084 ≈ 0,09165. Z = 0,2/0,09165 ≈ 2,182. Z² ≈ 4,762 = χ² ✓. Puanlama: oranlar 2, SH 3, Z 3, eşitlik 2. {{neden: Vardiya memnuniyet oranlarını ve birleştirilmiş oranı yaz ¦ Birleştirilmiş oranla standart hata formülünü uygula ¦ Oran farkını standart hataya bölerek z istatistiğini bul ¦ z istatistiğinin karesini ki-kare değeriyle karşılaştır}}
> 2 × 2 tablo için χ²₁ = Z².

? klasik
Bir çağrı merkezinde 100 dakikadaki çağrı sayıları: 0 çağrı: 30 dakika, 1: 38, 2: 20, 3 ve üzeri: 12. λ = 1,1 tahmin edilmiştir (veriden). Poisson(1,1) beklenen frekanslarını bulunuz ve α = 0,05 ile uyumu test ediniz (χ²₀,₀₅;₂ = 5,991).
= P(0) = e^(−1,1) ≈ 0,3329; P(1) ≈ 0,3662; P(2) ≈ 0,2014; P(≥3) ≈ 0,0995. E = 33,29; 36,62; 20,14; 9,95. χ² = 3,29²/33,29 + 1,38²/36,62 + 0,14²/20,14 + 2,05²/9,95 ≈ 0,325 + 0,052 + 0,001 + 0,422 ≈ 0,80. s.d. = 4 − 1 − 1 = 2. 0,80 < 5,991 ⇒ Poisson modeli reddedilmez. Puanlama: olasılıklar 3, E 2, χ² 3, s.d. ve karar 2. {{neden: Poisson olasılık kütle fonksiyonunu sıfır çağrı için uygula ¦ Poisson formülünü tek çağrı için uygula ¦ Poisson formülünü iki çağrı için uygula ¦ Tümleyen kuralıyla önceki olasılıkların toplamını birden çıkar ¦ Toplam dakika sayısını Poisson olasılıklarıyla çarp ¦ Ki-kare istatistiğini ve tahmin edilen parametreyle serbestlik derecesini yaz ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır ¦ Değer kritik eşikten küçük kaldığı için model reddedilmez}}
> λ veriden tahmin edildiği için bir serbestlik derecesi daha düşülür.

? klasik
Bir ilaç denemesinde tedavi grubunda 120 hastadan 84'ü, plasebo grubunda 100 hastadan 55'i iyileşti. (a) İki oran testiyle (α = 0,05, iki taraflı) farkı sınayınız. (b) Aynı sonucu ki-kare bağımsızlık testiyle doğrulayınız.
= (a) p̂₁ = 0,70, p̂₂ = 0,55, p̄ = 139/220 ≈ 0,6318. SH = √(0,6318·0,3682·(1/120 + 1/100)) ≈ √(0,23263·0,018333) ≈ 0,06531. Z = 0,15/0,06531 ≈ 2,297 > 1,96 ⇒ reddedilir (p ≈ 0,022). (b) Tablo: (84, 36; 55, 45). E: tedavi 120·139/220 = 75,82 ve 44,18; plasebo 63,18 ve 36,82. χ² = 8,18²(1/75,82 + 1/44,18 + 1/63,18 + 1/36,82) ≈ 66,9·0,0788 ≈ 5,27 ≈ 2,297² ✓ > 3,841 ⇒ aynı karar. Puanlama: (a) 6, (b) 4. {{neden: Grup iyileşme oranlarını ve birleştirilmiş oranı yaz ¦ Birleştirilmiş oranla standart hata formülünü uygula ¦ İki oran z istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet ¦ Satır ve sütun toplamlarından beklenen frekansları elde et ¦ Ki-kare bağımsızlık istatistiğini kritik değerle karşılaştır ¦ }}
> 2 × 2 tabloda tüm hücrelerde |O − E| aynıdır.

? klasik
Mendel'in bezelye deneyinde fenotip sayıları 315, 108, 101, 32 (n = 556); kuramsal oran 9:3:3:1. α = 0,05 ile kuramı test ediniz (χ²₀,₀₅;₃ = 7,815). Çok küçük bir ki-kare değerinin de şüphe uyandırabileceğini tartışınız.
= E = 312,75; 104,25; 104,25; 34,75. χ² = 2,25²/312,75 + 3,75²/104,25 + 3,25²/104,25 + 2,75²/34,75 ≈ 0,016 + 0,135 + 0,101 + 0,218 = 0,47. s.d. 3 ⇒ reddedilmez (p ≈ 0,93). Tartışma: χ² değerinin aşırı küçük olması (verinin beklenene "fazla iyi" uyması) da şanstan beklenmeyen bir durumdur; tarihte Mendel'in verilerinin fazla mükemmel olduğu (ör. Fisher'ın analizi) tartışılmıştır. Puanlama: E 2, χ² 4, karar 2, tartışma 2. {{neden: Toplam gözlem sayısını kuramsal Mendel oranlarına göre dağıt ¦ Ki-kare uyum iyiliği formülünü uygula ve serbestlik derecesini yaz ¦ Test istatistiği kritik değerden çok küçük olduğu için reddetme}}
> Sol kuyruk olasılığı da (χ²'nin çok küçük olması) incelenebilir.

## kolay

? klasik
Aşağıdaki araştırma soruları için uygun testi belirtiniz: (a) iki fabrikanın ortalama ürün ağırlıkları farklı mı (küçük örneklemler), (b) aynı 15 aracın iki farklı yakıtla tüketimi farklı mı, (c) iki bölgede internet kullanım oranları farklı mı, (d) bir rulet çarkı hilesiz mi, (e) kan grubu ile hastalık durumu ilişkili mi?
= (a) Bağımsız iki örneklem t testi (varyanslar eşitse birleştirilmiş, değilse Welch). (b) Eşleştirilmiş t testi. (c) İki oran z testi. (d) Ki-kare uyum iyiliği testi. (e) Ki-kare bağımsızlık testi. Puanlama: her biri 2.
> Önce veri türü (nicel/kategorik), sonra tasarım (bağımsız/eşleştirilmiş) belirlenir.

## orta

? klasik
İki ölçüm cihazı aynı 5 parçayı ölçüyor: Cihaz 1: 10,2; 9,8; 10,5; 10,1; 9,9. Cihaz 2: 10,0; 9,7; 10,2; 10,0; 9,8. α = 0,05 ile cihazlar arasında sistematik fark olup olmadığını test ediniz (t₀,₀₂₅;₄ = 2,776).
= Farklar d = 0,2; 0,1; 0,3; 0,1; 0,1. d̄ = 0,16; s_d² = (0,0016 + 0,0036 + 0,0196 + 0,0036 + 0,0036)/4 = 0,008 ⇒ s_d ≈ 0,0894. T = 0,16/(0,0894/√5) = 0,16/0,04 = 4,0 > 2,776 ⇒ H₀ reddedilir (p ≈ 0,016). Cihaz 1 sistematik olarak yaklaşık 0,16 birim yüksek ölçüyor (kalibrasyon farkı). Puanlama: farklar 2, d̄/s_d 3, T 3, karar 2. {{neden: Her parça için iki cihaz ölçümünün farkını al ¦ Farkların aritmetik ortalamasını al ¦ Ortalamadan sapmaların kareleri toplamını serbestlik derecesine böl ¦ Örneklem varyansının karekökünü al ¦ Eşleştirilmiş t istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}
> Parçalar arası farklar (9,8–10,5) eşleştirmeyle elimine edilir.

? klasik
Bir ankette 120 kişinin yaş grubu ve tercih ettiği ulaşım: Genç (n = 60): 30 metro, 20 otobüs, 10 araba; Yetişkin (n = 60): 20 metro, 25 otobüs, 15 araba. α = 0,05 ile ulaşım tercihinin yaş grubundan bağımsız olup olmadığını test ediniz (χ²₀,₀₅;₂ = 5,991).
= Sütun toplamları 50, 45, 25; n = 120. E: her satır için 25; 22,5; 12,5. Her hücrede |O − E| = 5; 2,5; 2,5 ⇒ χ² = 2·(5²/25 + 2,5²/22,5 + 2,5²/12,5) = 2·(1 + 0,278 + 0,5) = 3,556. s.d. = 2. 3,556 < 5,991 ⇒ H₀ reddedilmez (p ≈ 0,17); tercihin yaşa bağlı olduğuna dair yeterli kanıt yok. Puanlama: E 3, χ² 4, karar 3. {{neden: Her ulaşım türünün gözlenen frekanslarını topla ¦ Satır ve sütun toplamlarından beklenen frekansları ve farkları yaz ¦ Ki-kare bağımsızlık formülünü uygula ve serbestlik derecesini yaz ¦ Test istatistiğini kritik ki-kare değeriyle karşılaştır}}
> Görünür farklar bu örneklem büyüklüğünde şansla açıklanabilir.

## zor

? klasik
İki bağımsız örneklem t testinin birleştirilmiş varyans formülünü gerekçelendiriniz: neden s_p² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²)/(n₁ + n₂ − 2) kullanılır? A: 12, 15, 11, 14, 13 ve B: 16, 14, 17, 15, 18 için μ_A − μ_B'nin %95 güven aralığını kurunuz (t₀,₀₂₅;₈ = 2,306).
= Eşit varyans varsayımı altında iki s² aynı σ²'yi tahmin eder; serbestlik dereceleriyle ağırlıklı ortalamaları yansız ve daha hassas bir tahmindir (paydadaki n₁ + n₂ − 2, iki ortalamanın tahmin edilmesiyle kaybedilen 2 s.d.'yi yansıtır). Aralık: x̄_A − x̄_B = −3; s_p² = 2,5; SH = √(2,5·(2/5)) = 1 ⇒ −3 ± 2,306 ⇒ (−5,31; −0,69). Puanlama: gerekçe 4, SH 3, aralık 3. {{neden: İki grubun örneklem ortalamalarının farkını al ¦ Eşit örneklem büyüklüğünde iki örneklem varyansının ortalamasını al ¦ Birleştirilmiş varyansla ortalama farkının standart hatasını yaz ¦ Ortalama farkına kritik t çarpı standart hatayı ekle ve çıkar ¦ Alt ve üst güven sınırlarını yaz}}
> Aralık 0'ı içermez ⇒ iki taraflı test H₀'ı reddeder (T = −3). {{neden:  ¦ Sıfır güven aralığı dışında kaldığı için hipotez reddedilir}}
