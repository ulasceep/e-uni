# 14. Hafta: Basit Doğrusal Regresyon ve Final Tekrarı

## kolay

? coktan
EKK regresyon doğrusunun eğimi hangi formülle bulunur?
* b₁ = Sxy/Sxx
- b₁ = Sxx/Sxy
- b₁ = Syy/Sxx
- b₁ = ȳ − x̄
- b₁ = Sxy/Syy
> Eğim, x ile y'nin birlikte değişiminin x'in değişimine oranıdır.

? coktan
EKK doğrusu her zaman hangi noktadan geçer?
- (0, 0)
* (x̄, ȳ)
- (0, b₁)
- (x_max, y_max)
- (medyan x, medyan y)
> b₀ = ȳ − b₁x̄ olduğundan x = x̄ için ŷ = ȳ.

? coktan
Korelasyon katsayısı r için hangisi her zaman doğrudur?
- 0 ≤ r ≤ 1
- r > 0 ise neden-sonuç ilişkisi vardır
* −1 ≤ r ≤ 1
- r birimlere bağlıdır
- r = 0 ise değişkenler arasında hiçbir ilişki yoktur
> r birimsizdir; yalnızca doğrusal ilişkiyi ölçer.

? coktan
Basit regresyonda r = −0,8 ise R² kaçtır?
- −0,8
- −0,64
- 0,8
* 0,64
- 0,2
> R² = r². {{neden: Basit regresyonda belirtme katsayısı korelasyonun karesidir}}

? coktan
n gözlemli basit doğrusal regresyonda s² = SSE/(…) paydası nedir?
- n
- n − 1
- n + 1
- n − 3
* n − 2
> İki parametre (b₀, b₁) tahmin edilir.

? coktan
ŷ = 3 + 2,5x modelinde eğimin yorumu nedir?
* x bir birim artınca y ortalama 2,5 birim artar
- x = 0'da y = 2,5'tir
- y bir birim artınca x 2,5 birim artar
- x ile y arasındaki korelasyon 2,5'tir
- y'nin %2,5'i x ile açıklanır
> Eğim, birim x başına ortalama değişimdir.

? dy
EKK doğrusunun artıklarının toplamı her zaman sıfırdır.
= doğru
> Σeᵢ = Σ(yᵢ − b₀ − b₁xᵢ) = nȳ − nb₀ − b₁nx̄ = 0. {{neden: Birinci normal denklemi artık toplamında yerine koy}}

? dy
Korelasyon katsayısı sıfıra yakınsa iki değişken arasında hiçbir ilişki olamaz.
= yanlış
> r yalnızca doğrusal ilişkiyi ölçer; örneğin y = x² (simetrik x) için r = 0 olabilir.

? dy
R² = 0,85 ise y'deki değişkenliğin %85'i x ile doğrusal olarak açıklanır.
= doğru
> R² = SSR/SST. {{neden: Belirtme katsayısı açıklanan varyansın toplam varyansa oranıdır}}

? dy
Veri aralığının çok dışındaki bir x için regresyon tahmini güvenilirdir.
= yanlış
> Dış kestirim; ilişkinin aralık dışında da doğrusal kaldığı bilinmez.

? klasik
x: 1, 2, 3, 4, 5 ve y: 2, 4, 5, 4, 5 verileri için EKK regresyon doğrusunu bulunuz ve x = 6 için tahmin yapınız.
= x̄ = 3, ȳ = 4; Sxx = 10, Sxy = (−2)(−2) + (−1)(0) + 0 + (1)(0) + (2)(1) = 6. b₁ = 0,6; b₀ = 4 − 1,8 = 2,2 ⇒ ŷ = 2,2 + 0,6x. x = 6: ŷ = 5,8 (veri aralığının hemen dışında, dikkatli yorumlanmalı). Puanlama: ortalamalar 2, Sxx/Sxy 4, doğru 3, tahmin 1. {{neden: x ve y verilerinin aritmetik ortalamalarını al ¦ Ortalamadan sapmaların kareler ve çarpımlar toplamını al ¦ Sxy değerini Sxx değerine bölerek eğimi bul ¦ Kesişim formülünde ortalama ve eğimi yerine koy ¦ Bulunan katsayılarla EKK regresyon doğrusunu yaz ¦ Verilen x değerini regresyon denkleminde yerine koy}}
> Hesaplarda sapmalar tablosu kurmak hata riskini azaltır.

? klasik
Bir regresyon analizinde Syy = 6 ve SSE = 2,4 bulunmuştur (eğim pozitif). R² ve r'yi hesaplayıp yorumlayınız.
= SSR = 6 − 2,4 = 3,6. R² = 3,6/6 = 0,60: y'deki değişkenliğin %60'ı x ile açıklanır, %40'ı açıklanamaz. r = +√0,6 ≈ 0,775 (eğim pozitif): orta-güçlü pozitif doğrusal ilişki. Puanlama: SSR 2, R² 3, r 3, yorum 2.
> r'nin işareti eğimin işaretiyle aynıdır.

? klasik
Bir regresyon doğrusunda b₁ = 1,9 ve b₀ = 1,2 bulunmuştur. x = 4'teki gözlem y = 9 ise artığı hesaplayınız ve modelin bu noktayı fazla mı eksik mi tahmin ettiğini belirtiniz.
= ŷ = 1,2 + 1,9·4 = 8,8. e = y − ŷ = 9 − 8,8 = 0,2 > 0: model bu noktayı 0,2 birim eksik tahmin etmiştir (gözlem doğrunun üstünde). Puanlama: ŷ 4, artık 3, yorum 3.
> Pozitif artık: nokta doğrunun üstünde.

## orta

? coktan
x: 1, 2, 3, 4 ve y: 3, 5, 6, 10 için EKK eğimi kaçtır?
- 1,8
* 2,2
- 2,0
- 2,5
- 2,75
> Sxx = 5, Sxy = 11 ⇒ b₁ = 2,2. {{neden: Ortalamadan sapmaların kareler ve çarpımlar toplamını al ¦ Sxy değerini Sxx değerine bölerek eğimi bul}}

? coktan
Sxx = 80, Sxy = 90, Syy = 160 ise r yaklaşık kaçtır?
- 0,56
- 0,63
* 0,80
- 0,71
- 0,89
> 90/√(80·160) = 90/113,1 ≈ 0,795. {{neden: Pearson korelasyon katsayısı formülünde verilenleri yerine koy}}

? coktan
Bir modelde SSE = 4,8, n = 8 ise σ² kestirimi s² kaçtır?
- 0,6
- 0,69
- 1,2
* 0,8
- 4,8
> s² = 4,8/(8 − 2). {{neden: Hata kareleri toplamını regresyon serbestlik derecesine böl}}

? coktan
Yalnızca x değişkeninin birimi değiştirilirse (°C → K, yani x' = x + 273) hangisi değişir?
- Eğim b₁
- Korelasyon r
- R²
- Artıklar
* Kesim noktası b₀
> Kaydırma eğimi ve r'yi değiştirmez; doğru yatayda kaydığından b₀ değişir.

? coktan
Eğim testi için H₀: β₁ = 0 reddedilirse hangi sonuç çıkar?
* x ile y arasında anlamlı bir doğrusal ilişki vardır
- x, y'nin nedenidir
- R² = 1'dir
- Model tüm noktalardan geçer
- Artıklar normal dağılmaz
> Anlamlı eğim doğrusal ilişkiyi gösterir; nedensellik ayrı bir sorudur.

? coktan
Bir tanı testinin duyarlılığı 0,95, özgüllüğü 0,90 ve hastalık yaygınlığı %2 ise pozitif sonuç alan birinin hasta olma olasılığı yaklaşık kaçtır?
- 0,02
* 0,16
- 0,50
- 0,90
- 0,95
> 0,019/(0,019 + 0,098) ≈ 0,162. {{neden: Bayes teoremini ve toplam olasılık kuralını uygula}}

? coktan
X ~ Poisson(λ = 3) için P(X ≥ 2) yaklaşık kaçtır?
- 0,199
- 0,423
* 0,801
- 0,577
- 0,950
> 1 − e⁻³(1 + 3) = 1 − 4e⁻³. {{neden: Tümleyen kuralıyla sıfır ve bir olay olasılıklarını birden çıkar}}

? dy
Basit regresyonda eğim için t testi ile korelasyon için H₀: ρ = 0 testi aynı sonucu verir.
= doğru
> İki test istatistiği aynıdır: T = r√(n − 2)/√(1 − r²).

? dy
Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 2 ise Var(2X − Y) = 17'dir.
= doğru
> 4·4 + 9 − 2·2·2 = 17. {{neden: Doğrusal bileşim varyans formülünde verilenleri yerine koy}}

? klasik
x: 2, 4, 6, 8, 10 (saat) ve y: 5, 9, 12, 17, 20 (üretilen parça, yüz adet) verileri için EKK doğrusunu, R²'yi bulunuz ve x = 7 saat için tahmin yapınız (Syy = 145,2).
= x̄ = 6, ȳ = 12,6. Sxx = 16 + 4 + 0 + 4 + 16 = 40. Sxy = (−4)(−7,6) + (−2)(−3,6) + 0 + 2(4,4) + 4(7,4) = 30,4 + 7,2 + 8,8 + 29,6 = 76. b₁ = 1,9; b₀ = 12,6 − 11,4 = 1,2 ⇒ ŷ = 1,2 + 1,9x. SSR = 1,9·76 = 144,4 ⇒ R² = 144,4/145,2 ≈ 0,9945. x = 7: ŷ = 14,5 (yüz adet). Puanlama: Sxx/Sxy 4, doğru 2, R² 2, tahmin 2. {{neden: x ve y verilerinin aritmetik ortalamalarını al ¦ x değerlerinin ortalamadan sapmalarının karelerini topla ¦ x ve y sapmalarının çarpımlarını topla ¦ Sxy değerini Sxx değerine bölerek eğimi bul ¦ Kesişim formülünde ortalama ve eğimi yerine koy ¦ Bulunan katsayılarla EKK regresyon doğrusunu yaz ¦ Eğim ile Sxy çarpımından regresyon kareleri toplamını bul ¦ Regresyon kareleri toplamını toplam kareler toplamına böl ¦ Verilen x değerini regresyon denkleminde yerine koy}}
> Çok yüksek R²: doğrusal model veriye çok iyi uyuyor.

? klasik
n = 10 gözlem için Σx = 50, Σy = 120, Σx² = 330, Σxy = 690, Σy² = 1600 veriliyor. EKK doğrusunu, r'yi ve R²'yi hesaplayınız.
= Sxx = Σx² − (Σx)²/n = 330 − 250 = 80. Sxy = Σxy − ΣxΣy/n = 690 − 600 = 90. Syy = 1600 − 1440 = 160. b₁ = 90/80 = 1,125; b₀ = 12 − 1,125·5 = 6,375 ⇒ ŷ = 6,375 + 1,125x. r = 90/√(80·160) = 90/113,14 ≈ 0,795; R² ≈ 0,633. Puanlama: kısa formüller 4, doğru 3, r ve R² 3. {{neden: Sxx için kısa hesaplama formülünü uygula ¦ Sxy için kısa hesaplama formülünü uygula ¦ Syy için kısa hesaplama formülünü uygula ¦ Sxy değerini Sxx değerine bölerek eğimi bul ¦ Kesişim formülünde ortalama ve eğimi yerine koy ¦ Bulunan katsayılarla EKK regresyon doğrusunu yaz ¦ Pearson korelasyon katsayısı formülünü uygula ¦ Korelasyon katsayısının karesini al}}
> Toplamlardan hesap için kısa formüller: Sxy = Σxy − nx̄ȳ.

? klasik
x: 1, 2, 3, 4 ve y: 3, 5, 6, 10 verileri için H₀: β₁ = 0'ı H₁: β₁ ≠ 0'a karşı α = 0,05 ile test ediniz (t₀,₀₂₅;₂ = 4,303).
= x̄ = 2,5, ȳ = 6; Sxx = 5, Sxy = 11, Syy = 26. b₁ = 2,2, b₀ = 0,5. SSR = 2,2·11 = 24,2 ⇒ SSE = 1,8 (artıklar 0,3; 0,1; −1,1; 0,7). s² = 1,8/2 = 0,9; SH(b₁) = √(0,9/5) ≈ 0,424. T = 2,2/0,424 ≈ 5,19 > 4,303 ⇒ H₀ reddedilir (p ≈ 0,035): anlamlı doğrusal ilişki var. Puanlama: katsayılar 3, SSE ve s² 3, SH ve T 2, karar 2. {{neden: Ortalamaları ve sapma kareler çarpımlar toplamlarını elde et ¦ EKK eğim ve kesişim formüllerini uygula ¦ Eğim ile Sxy çarpımından regresyon kareleri toplamını bul ¦ Toplam karelerden regresyon karelerini çıkararak hata karelerini bul ¦ Hata kareleri toplamını serbestlik derecesine böl ¦ Hata varyansını Sxx değerine bölüp karekökünü al ¦ Eğim t istatistiğini kritik değerle karşılaştır ¦ }}
> Küçük n'de kritik t değeri büyüktür; buna rağmen eğim anlamlı.

? klasik
Bir ürünün kusur oranı p = 0,1 iken 10 parçalık örneklemde en fazla 1 kusurlu çıkma olasılığını ve kusurlu sayısının beklenen değerini ve varyansını bulunuz.
= X ~ Binom(10; 0,1). P(X ≤ 1) = 0,9¹⁰ + 10·0,1·0,9⁹ = 0,3487 + 0,3874 = 0,7361. E[X] = np = 1; Var(X) = np(1 − p) = 0,9. Puanlama: dağılım tanımı 2, olasılık 5, E ve Var 3.
> Bağımsız, aynı p'li denemeler ⇒ binom.

? klasik
Bir sınavın puanları N(μ = 100, σ = 15) dağılımlıdır. (a) P(85 < X < 130), (b) en üst %10'a girmek için gereken puanı bulunuz (z₀,₉₀ = 1,2816).
= (a) Z: (85 − 100)/15 = −1, (130 − 100)/15 = 2. P = Φ(2) − Φ(−1) = 0,9772 − 0,1587 = 0,8186. (b) x = 100 + 1,2816·15 ≈ 119,2. Puanlama: (a) standartlaştırma 3, olasılık 3; (b) 4. {{neden: Sınır değerlerinden ortalamayı çıkarıp standart sapmaya böl ¦ Standart normal dağılım tablosundan kümülatif olasılık farkını al ¦ Ters standartlaştırma formülüyle yüzdelik sınır puanını bul}}
> Ters problemde önce z bulunur, sonra x = μ + zσ.

? klasik
Bir kablonun kopma dayanımı ortalaması μ = 50 kN, standart sapması σ = 12 kN'dur (dağılım bilinmiyor). 36 kablonun ortalamasının 53 kN'u aşma olasılığını bulunuz.
= MLT: X̄ ≈ N(50, 12²/36) ⇒ σ_X̄ = 2. P(X̄ > 53) = P(Z > 1,5) = 1 − 0,9332 = 0,0668. Puanlama: MLT gerekçesi 3, σ_X̄ 3, olasılık 4. {{neden: Merkezi limit teoremiyle örneklem ortalamasının dağılımını yaz ¦ Örneklem ortalamasının standart hatasını karekök alarak bul ¦ Standartlaştırıp tümleyen kuralıyla üst kuyruk olasılığını bul}}
> n = 36 yeterince büyük olduğundan anakütle dağılımı bilinmese de MLT uygulanır.

## zor

? coktan
x: 10, 20, 30, 40, 50, 60 için b₁ ≈ 0,577 ve SH(b₁) ≈ 0,0251 ise eğimin %95 güven aralığı yaklaşık nedir (t₀,₀₂₅;₄ = 2,776)?
- (0,527; 0,627)
- (0,552; 0,602)
- (0,488; 0,666)
* (0,507; 0,647)
- (0,530; 0,624)
> 0,577 ± 2,776·0,0251 = 0,577 ± 0,070. {{neden: Eğime kritik t çarpı standart hatayı ekle ve çıkar}}

? coktan
20 parçalık bir partide 4 kusurlu vardır. İadesiz 3 parça çekilirse hiç kusurlu çıkmama olasılığı yaklaşık kaçtır?
- 0,410
- 0,512
- 0,600
- 0,729
* 0,491
> Hipergeometrik: C(16, 3)/C(20, 3) = 560/1140.

? coktan
Ömrü ortalaması 200 saat olan üstel dağılımlı bir bileşen 100 saat çalışmıştır. En az 300 saate kadar çalışma olasılığı kaçtır?
* e⁻¹
- e⁻³ᐟ²
- e⁻¹ᐟ²
- 1 − e⁻¹
- 2/3
> Belleksizlik: P(T > 300 | T > 100) = P(T > 200) = e^(−200/200). {{neden: Üstel dağılımın belleksizlik ve sağkalım formülünü uygula}}

? dy
R² yüksek bir regresyon modelinde artık grafiğinde belirgin bir eğrilik görülse de doğrusal model her zaman yeterlidir.
= yanlış
> Artıklarda desen, doğrusallık varsayımının bozulduğunu gösterir; dönüşüm veya eğrisel model gerekebilir.

? klasik
x: 10, 20, 30, 40, 50, 60 (°C) ve y: 12, 18, 25, 28, 36, 41 (% verim) verileri için Sxx = 1750, Sxy = 1010, Syy ≈ 587,33'tür. (a) EKK doğrusunu bulunuz. (b) SSE, s² ve SH(b₁)'i hesaplayınız. (c) Eğim için %95 güven aralığını kurunuz (t₀,₀₂₅;₄ = 2,776). (d) 45 °C için verimi tahmin ediniz.
= (a) x̄ = 35, ȳ = 160/6 ≈ 26,667. b₁ = 1010/1750 ≈ 0,5771; b₀ = 26,667 − 0,5771·35 ≈ 6,467 ⇒ ŷ ≈ 6,467 + 0,577x. (b) SSR = 0,5771·1010 ≈ 582,91 ⇒ SSE ≈ 4,42; s² = 4,42/4 ≈ 1,105; SH(b₁) = √(1,105/1750) ≈ 0,0251. (c) 0,5771 ± 2,776·0,0251 ⇒ (0,507; 0,647): sıcaklık 1 °C artınca verim ortalama %0,51–%0,65 artar. (d) ŷ ≈ 6,467 + 0,5771·45 ≈ 32,4 (%). Puanlama: (a) 3, (b) 3, (c) 2, (d) 2. {{neden: x ve y verilerinin aritmetik ortalamalarını al ¦ Sxy değerini Sxx değerine bölerek eğimi bul ¦ Kesişim formülünde ortalama ve eğimi yerine koy ¦ Bulunan katsayılarla EKK regresyon doğrusunu yaz ¦ Eğim ile Sxy çarpımından regresyon kareleri toplamını bul ¦ Syy değerinden SSR değerini çıkar ¦ Hata kareleri toplamını serbestlik derecesine böl ¦ Hata varyansını Sxx değerine bölüp karekökünü al ¦ Eğime kritik t çarpı standart hatayı ekle ve çıkar ¦  ¦ Verilen sıcaklığı regresyon denkleminde yerine koy}}
> Aralık 0'ı içermediğinden eğim α = 0,05'te anlamlıdır.

? klasik
EKK katsayılarını türetiniz: Q(b₀, b₁) = Σ(yᵢ − b₀ − b₁xᵢ)²'yi en küçük yapan b₀ ve b₁'in b₁ = Sxy/Sxx ve b₀ = ȳ − b₁x̄ olduğunu gösteriniz.
= ∂Q/∂b₀ = −2Σ(yᵢ − b₀ − b₁xᵢ) = 0 ⇒ Σyᵢ = nb₀ + b₁Σxᵢ ⇒ b₀ = ȳ − b₁x̄. ∂Q/∂b₁ = −2Σxᵢ(yᵢ − b₀ − b₁xᵢ) = 0. b₀'ı yerine koyunca Σxᵢ(yᵢ − ȳ) = b₁Σxᵢ(xᵢ − x̄). Σxᵢ(yᵢ − ȳ) = Σ(xᵢ − x̄)(yᵢ − ȳ) = Sxy ve Σxᵢ(xᵢ − x̄) = Sxx olduğundan b₁ = Sxy/Sxx. (İkinci türevler pozitif ⇒ minimum.) Puanlama: normal denklemler 4, b₀ 2, b₁ 4. {{neden: Hata kareleri toplamının b₀ parametresine göre kısmi türevini sıfırla ¦ Toplamı dağıtarak birinci normal denklemi düzenle ¦ Denklemi örneklem büyüklüğüne bölüp b₀ parametresini çek ¦ b₁ parametresine göre türevi sıfırlayıp b₀ ifadesini yerine koy}}
> İlk normal denklem aynı zamanda Σeᵢ = 0 olduğunu gösterir.

? klasik
Bir tanı testinin duyarlılığı P(+ | H) = 0,95, özgüllüğü P(− | H') = 0,90'dır ve hastalık yaygınlığı %2'dir. (a) Pozitif sonuç alan birinin hasta olma olasılığını bulunuz. (b) Sonucu yorumlayınız.
= (a) P(+) = 0,02·0,95 + 0,98·0,10 = 0,019 + 0,098 = 0,117. P(H | +) = 0,019/0,117 ≈ 0,162. (b) Test oldukça iyi görünse de hastalık nadir olduğundan pozitiflerin çoğu yanlış pozitiftir (%84). Bu yüzden pozitif sonuç ikinci bir testle doğrulanmalıdır. Puanlama: toplam olasılık 4, Bayes 4, yorum 2. {{neden: Toplam olasılık kuralıyla pozitif sonuç olasılığını bul ¦ Bayes teoremiyle koşullu hastalık olasılığını bul}}
> Taban oranı ihmal etmek sık yapılan hatadır.

? klasik
X kesikli rasgele değişkeni 0, 1, 2 değerlerini 0,2; 0,5; 0,3 olasılıklarıyla alıyor. Y = 3X − 1 için E[Y] ve Var(Y)'yi bulunuz.
= E[X] = 0,5 + 0,6 = 1,1. E[X²] = 0,5 + 1,2 = 1,7 ⇒ Var(X) = 1,7 − 1,21 = 0,49. E[Y] = 3·1,1 − 1 = 2,3; Var(Y) = 9·0,49 = 4,41. Puanlama: E[X] 2, Var(X) 4, E[Y] 2, Var(Y) 2.
> Var(aX + b) = a²Var(X); sabit varyansı etkilemez.

? klasik
Bir kalite kontrol mühendisi kusur oranının %10'u aştığını iddia ediyor. 400 parçalık örneklemde 52 kusurlu bulunmuştur. α = 0,05 ile test ediniz ve p-değerini veriniz.
= H₀: p = 0,10, H₁: p > 0,10. p̂ = 0,13. SH = √(0,1·0,9/400) = 0,015. Z = 0,03/0,015 = 2,0 > 1,645 ⇒ H₀ reddedilir; p = P(Z > 2) ≈ 0,0228. Kusur oranının %10'u aştığına dair yeterli kanıt vardır. Puanlama: hipotezler 2, SH 2, Z 3, karar ve p 3. {{neden: Sağ kuyruk iddiasına göre hipotezleri kur ¦ Kusurlu sayısını örneklem büyüklüğüne böl ¦ Sıfır hipotezi oranıyla standart hatayı yaz ¦ Tek oran z istatistiğini kritik değerle karşılaştır ¦ Test istatistiği kritik değeri aştığı için sıfır hipotezini reddet}}
> Oran testinde SH, p₀ ile hesaplanır.

? klasik
Bağımsız 16 ölçümde x̄ = 25, s = 4 bulunmuştur (anakütle normal). μ için %95 güven aralığını kurunuz ve H₀: μ = 28'in α = 0,05'te reddedilip reddedilmeyeceğini aralıktan söyleyiniz (t₀,₀₂₅;₁₅ = 2,131).
= SH = 4/√16 = 1. Aralık: 25 ± 2,131 ⇒ (22,87; 27,13). 28 aralığın dışında olduğundan iki taraflı test H₀: μ = 28'i reddeder (T = −3, |T| > 2,131). Puanlama: SH 2, aralık 4, test bağlantısı 4. {{neden: Standart sapmayı örneklem büyüklüğünün kareköküne böl ¦ Ortalamaya kritik t çarpı standart hatayı ekle ve çıkar ¦ Alt ve üst güven sınırlarını yaz}}
> %95 güven aralığı ile α = 0,05 iki taraflı test aynı kararı verir.

? klasik
X ve Y için Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 2'dir. (a) ρ(X, Y)'yi, (b) Var(2X − Y)'yi bulunuz. (c) X ile Y bağımsız olsaydı Var(2X − Y) ne olurdu?
= (a) ρ = 2/(2·3) ≈ 0,333. (b) Var(2X − Y) = 4·4 + 9 − 2·2·1·2 = 16 + 9 − 8 = 17. (c) Cov = 0 ⇒ 16 + 9 = 25. Puanlama: (a) 3, (b) 5, (c) 2. {{neden: Kovaryansı iki değişkenin standart sapmaları çarpımına böl ¦ Doğrusal bileşim varyans formülünü uygula ¦ Bağımsız değişkenlerin kovaryansı sıfırdır ¦ Kovaryans terimi düşünce kalan varyansları topla}}
> Var(aX + bY) = a²Var X + b²Var Y + 2ab Cov(X, Y). {{neden: Doğrusal bileşimin genel varyans formülünü yaz}}

? klasik
5 bileşenin ömürleri (saat) 120, 80, 200, 150, 50'dir. Ömrün üstel dağıldığı varsayılıyor (f(t) = λe^(−λt)). λ'nın en çok olabilirlik kestiricisini türetip hesaplayınız ve 100 saatten uzun çalışma olasılığını tahmin ediniz.
= L(λ) = λⁿe^(−λΣtᵢ) ⇒ ln L = n ln λ − λΣtᵢ. d/dλ: n/λ − Σtᵢ = 0 ⇒ λ̂ = n/Σtᵢ = 1/t̄. Σt = 600 ⇒ λ̂ = 5/600 ≈ 0,00833 /saat (ortalama 120 saat). P(T > 100) ≈ e^(−100/120) ≈ 0,435. Puanlama: olabilirlik 3, türev 3, λ̂ 2, olasılık 2. {{neden: Bağımsız üstel yoğunlukları çarparak olabilirlik fonksiyonunu kur ¦ Log-olabilirlik fonksiyonunun λ parametresine göre türevini sıfırla ¦ Denklemden λ kestiricisini çek ¦ Verilen bileşen ömürlerini topla ¦ Kestirici formülünde gözlem sayısı ve toplamı yerine koy ¦ Üstel dağılım sağkalım fonksiyonunu uygula}}
> EÇO'nun (en çok olabilirlik) değişmezlik özelliği: g(λ̂), g(λ)'nın EÇO'sudur.

## orta

? klasik
x: −2, −1, 0, 1, 2 ve y = x² (yani 4, 1, 0, 1, 4) verileri için r'yi hesaplayınız. Sonuç iki değişken arasında ilişki olmadığını mı gösterir? Açıklayınız.
= x̄ = 0, ȳ = 2. Sxy = Σx(y − 2) = (−2)(2) + (−1)(−1) + 0 + (1)(−1) + (2)(2) = 0 ⇒ r = 0. Hayır: y, x tarafından tam olarak belirlenir (y = x²), ama ilişki doğrusal değil, simetrik bir paraboldür. r yalnızca doğrusal ilişkiyi ölçer; bu yüzden önce saçılım grafiği çizilmelidir. Puanlama: Sxy 4, r 2, yorum 4. {{neden: x ve y verilerinin aritmetik ortalamalarını al ¦ Ortalamadan sapmaların çarpımlarını topla ¦ Pay sıfır olduğu için korelasyon katsayısı sıfırdır}}
> r = 0 "doğrusal ilişki yok" demektir, "ilişki yok" değil.

? klasik
Bir makinedeki arıza sayısı saatte ortalama 3 olan Poisson dağılımına uyuyor. (a) Bir saatte tam 2 arıza, (b) en az 2 arıza olasılığını, (c) iki saatte hiç arıza olmama olasılığını bulunuz.
= (a) P(X = 2) = e⁻³·3²/2! = 4,5e⁻³ ≈ 0,224. (b) P(X ≥ 2) = 1 − e⁻³(1 + 3) ≈ 1 − 0,199 = 0,801. (c) İki saatte λ = 6 ⇒ P(0) = e⁻⁶ ≈ 0,00248. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Poisson olasılık kütle fonksiyonunu uygula ¦ Tümleyen kuralıyla sıfır ve bir arıza olasılıklarını birden çıkar ¦ Süre iki katına çıkınca Poisson parametresini ikiyle çarp ¦ Yeni parametreyle sıfır arıza için Poisson formülünü uygula}}
> Zaman aralığı ölçeklenince λ da orantılı ölçeklenir.

## zor

? klasik
n = 27 çiftlik bir örneklemde r = 0,60 bulunmuştur. H₀: ρ = 0'ı α = 0,05 ile test ediniz (t₀,₀₂₅;₂₅ = 2,060). Bu testin eğim testiyle ilişkisini açıklayınız ve "x, y'ye neden olur" sonucunun çıkarılıp çıkarılamayacağını tartışınız.
= T = r√(n − 2)/√(1 − r²) = 0,6·5/0,8 = 3,75 > 2,060 ⇒ H₀ reddedilir (p ≈ 0,001); anlamlı pozitif doğrusal ilişki var. Basit regresyonda bu T, eğim testindeki b₁/SH(b₁) ile aynıdır; iki test aynı kararı verir. Nedensellik çıkarılamaz: ilişki ortak bir üçüncü değişkenden (karıştırıcı), ters yönlü etkiden veya rastlantıdan kaynaklanabilir. Nedensellik ancak kontrollü deneyle desteklenir. Puanlama: T 4, karar 2, eşdeğerlik 2, nedensellik tartışması 2. {{neden: Korelasyon t istatistiğini kritik değerle karşılaştır ¦ }}
> Gözlemsel veride korelasyon ≠ nedensellik.
