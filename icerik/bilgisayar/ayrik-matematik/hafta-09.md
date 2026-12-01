# 9. Hafta: Permütasyon ve Kombinasyon

## kolay

? coktan
10 kişilik bir kulüpte başkan, başkan yardımcısı ve sayman kaç farklı biçimde seçilebilir?
- 120
* 720
- 1000
- 30
- 210
> Sıra (görev) önemli: P(10, 3) = 10 · 9 · 8.

? coktan
10 kişiden 3 kişilik bir komite kaç farklı biçimde seçilebilir?
* 120
- 720
- 30
- 1000
- 210
> Sıra önemsiz: C(10, 3).

? coktan
7 kişi yuvarlak bir masaya (dönmeler aynı sayılırsa) kaç farklı biçimde oturabilir?
- 5040
* 720
- 120
- 49
- 360
> (7 − 1)! = 720.

? coktan
ANKARA kelimesinin harfleriyle kaç farklı 6 harfli dizilim yazılabilir?
- 720
- 360
* 120
- 60
- 24
> 6!/3! (üç A özdeş).

? coktan
x + y + z = 10 denkleminin negatif olmayan tam sayı çözümlerinin sayısı kaçtır?
- 36
- 55
* 66
- 120
- 1000
> C(12, 2) = 66.

? dy
C(n, r) = C(n, n − r) eşitliği her 0 ≤ r ≤ n için doğrudur.
= doğru
> r eleman seçmek, dışarıda kalacak n − r elemanı seçmekle aynıdır.

? klasik
P(n, r) ile C(n, r) arasındaki ilişkiyi yazınız ve sayma mantığıyla açıklayınız. P(10, 3) ve C(10, 3) değerlerini hesaplayınız.
= P(n, r) = C(n, r) · r!. Sıralı seçim iki aşamada yapılabilir: önce r kişi sırasız seçilir (C(n, r)), sonra bu r kişi r! biçimde sıralanır. P(10, 3) = 720, C(10, 3) = 720/6 = 120. Puanlama: ilişki 3, açıklama 4, hesaplar 3.
> Her komiteye 3! = 6 farklı görev dağılımı karşılık gelir.

? klasik
Uzunluğu 10 olan bit dizilerinden (a) tam 3 tane 1 içerenlerin, (b) en az 8 tane 1 içerenlerin, (c) en fazla 2 tane 1 içerenlerin sayısını bulunuz.
= (a) 1'lerin konumu seçilir: C(10, 3) = 120. (b) C(10, 8) + C(10, 9) + C(10, 10) = 45 + 10 + 1 = 56. (c) C(10, 0) + C(10, 1) + C(10, 2) = 1 + 10 + 45 = 56. Puanlama: (a) 3, (b) 4, (c) 3.
> (b) ile (c)'nin eşit çıkması C(n, k) = C(n, n − k) simetrisindendir (1 ↔ 0).

? klasik
MISSISSIPPI kelimesinin harfleriyle kaç farklı dizilim yazılabilir? Formülü açıklayınız.
= Harfler: M 1, I 4, S 4, P 2 (toplam 11). 11!/(1! 4! 4! 2!) = 39.916.800/(24 · 24 · 2) = 34.650. Açıklama: 11 harfin tüm dizilimleri 11!'dir; ancak özdeş harflerin kendi aralarındaki yer değiştirmeleri yeni dizilim oluşturmadığından her grup için kendi faktöriyeline bölünür. Puanlama: harf sayımı 2, formül 3, hesap 3, açıklama 2.
> Alternatif: C(11, 4) · C(7, 4) · C(3, 2) · C(1, 1) = 330 · 35 · 3 = 34.650.

? klasik
(x + 2y)⁷ açılımında x⁴y³ teriminin katsayısını bulunuz.
= Genel terim C(7, k) x⁷⁻ᵏ (2y)ᵏ. x⁴y³ için k = 3: C(7, 3) · 2³ = 35 · 8 = 280. Puanlama: genel terim 4, k'nin bulunması 3, sonuç 3.
> Katsayının içine 2'nin kuvvetini katmak sık unutulur.

? klasik
Bir dükkânda 3 çeşit simit vardır (sade, susamlı, peynirli). 5 simit kaç farklı biçimde alınabilir? Yıldız-çubuk yöntemiyle açıklayınız.
= Tekrarlı kombinasyon: 5 yıldız (simit) ve 2 çubuk (çeşit ayracı) dizilir: C(5 + 2, 2) = C(7, 2) = 21. Örn. ★★|★|★★ = 2 sade, 1 susamlı, 2 peynirli. Puanlama: model 5, hesap 5.
> n çeşit için n − 1 çubuk gerekir: C(n + r − 1, n − 1).

? klasik
Pascal üçgeninin ilk 6 satırını (n = 0'dan 5'e) yazınız ve C(n + 1, k) = C(n, k − 1) + C(n, k) özdeşliğini bir örnekle gösteriniz.
= 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1. Örnek: C(5, 2) = 10 = C(4, 1) + C(4, 2) = 4 + 6. Puanlama: satırlar 6, örnek 4.
> Her eleman, üstündeki iki elemanın toplamıdır.

## orta

? coktan
6 erkek ve 5 kadından en az 2 kadın içeren 4 kişilik kaç komite kurulabilir?
- 150
- 330
* 215
- 205
- 225
> 150 + 60 + 5.

? coktan
x + y + z = 10 denkleminin pozitif tam sayı çözümlerinin sayısı kaçtır?
- 66
* 36
- 45
- 28
- 55
> Her değişkene 1 verilir: x' + y' + z' = 7 ⇒ C(9, 2).

? coktan
(2x − 1)⁶ açılımında x³ teriminin katsayısı kaçtır?
- 160
* −160
- 20
- −20
- 120
> C(6, 3) · 2³ · (−1)³.

? coktan
6 kişi bir sıraya diziliyor; A ile B yan yana olmayacaktır. Kaç dizilim vardır?
- 720
- 240
* 480
- 600
- 360
> 6! − 2 · 5!.

? coktan
Izgarada (0, 0)'dan (5, 3)'e yalnızca sağa ve yukarı birer adımla giden kaç yol vardır?
- 15
- 40
* 56
- 120
- 28
> 8 adımdan 3'ü yukarı: C(8, 3).

? dy
Σₖ₌₀ⁿ C(n, k) = 2ⁿ eşitliği binom teoreminde x = y = 1 alınarak elde edilir.
= doğru
> (1 + 1)ⁿ = Σ C(n, k).

? klasik
6 erkek ve 5 kadından oluşan bir gruptan 4 kişilik bir komite seçilecektir. (a) Kısıt yoksa, (b) tam 2 kadın varsa, (c) en az 2 kadın varsa kaç komite kurulabilir?
= (a) C(11, 4) = 330. (b) C(5, 2) · C(6, 2) = 10 · 15 = 150. (c) 2 kadın: 150; 3 kadın: C(5, 3) · C(6, 1) = 60; 4 kadın: C(5, 4) = 5. Toplam 215. (Kontrol, tümleyen: 330 − [0 kadın C(6,4) = 15] − [1 kadın 5 · C(6,3) = 100] = 215.) Puanlama: (a) 2, (b) 3, (c) 5.
> "En az" sorularını iki yoldan çözüp karşılaştırmak hatayı yakalar.

? klasik
10 kişiden 4 kişilik bir komite seçilecektir. A ve B kişileri birlikte komitede olmak istemiyor. Kaç komite kurulabilir? Sonucu iki farklı yöntemle bulunuz.
= Yöntem 1 (tümleyen): tüm komiteler C(10, 4) = 210; A ve B'nin birlikte olduğu komiteler: kalan 8 kişiden 2: C(8, 2) = 28. 210 − 28 = 182. Yöntem 2 (durumlar): ikisi de yok C(8, 4) = 70; yalnız A: C(8, 3) = 56; yalnız B: 56. 70 + 56 + 56 = 182. Puanlama: her yöntem 5.
> İki yöntemin aynı sonucu vermesi çözümün doğrulamasıdır.

? klasik
12 kişilik bir sınıftan 5 kişilik bir proje ekibi seçilecektir. Sınıftaki 5 kız öğrenciden en az birinin ekipte olması isteniyor. (a) Ekip sayısını bulunuz. (b) "Önce 1 kız seç, sonra kalan 11 kişiden 4 seç: 5 · C(11, 4) = 1650" çözümünün neden yanlış olduğunu açıklayınız.
= (a) Tümleyen: C(12, 5) − C(7, 5) = 792 − 21 = 771. (b) Bu yöntem birden fazla kız içeren ekipleri birden çok kez sayar. Örn. {K1, K2, E1, E2, E3} ekibi hem "önce K1 seçildi" hem "önce K2 seçildi" olarak iki kez sayılır. Bu yüzden 1650 > 792 (toplam ekip sayısından bile büyük) çıkar. Puanlama: (a) 5, (b) 5.
> "En az bir" sorularında doğrudan çarpım hemen her zaman çift sayım yapar.

? klasik
4 matematik, 3 fizik ve 2 kimya kitabı (hepsi farklı) bir rafa diziliyor. (a) Kısıt yoksa, (b) aynı dersin kitapları yan yana olacaksa, (c) yalnızca matematik kitapları yan yana olacaksa kaç dizilim vardır?
= (a) 9! = 362.880. (b) Ders blokları 3! sırada; blok içleri 4!, 3!, 2!: 6 · 24 · 6 · 2 = 1728. (c) Matematik bloğu + 5 diğer kitap = 6 birim: 6!; blok içi 4!: 720 · 24 = 17.280. Puanlama: (a) 2, (b) 4, (c) 4.
> "Yan yana" kısıtında grup tek bir nesne gibi düşünülür, sonra iç dizilim çarpılır.

? klasik
x + y + z = 10 denkleminin (a) negatif olmayan, (b) pozitif, (c) x ≥ 2, y ≥ 1, z ≥ 0 koşullu tam sayı çözümlerinin sayısını bulunuz.
= (a) C(10 + 3 − 1, 2) = C(12, 2) = 66. (b) x = x' + 1 vb.: x' + y' + z' = 7 ⇒ C(9, 2) = 36. (c) x = x' + 2, y = y' + 1: x' + y' + z = 7 ⇒ C(9, 2) = 36. Puanlama: (a) 3, (b) 3, (c) 4.
> Alt sınırlar, önce o kadar birim dağıtılıp denklemden çıkarılarak kaldırılır.

? klasik
ANKARA kelimesinin harfleriyle oluşturulan 6 harfli dizilimlerden (a) kaç tanesinde üç A yan yana bulunur? (b) kaç tanesinde hiçbir iki A yan yana değildir?
= (a) AAA bir blok; blok + N, K, R = 4 farklı birim: 4! = 24. (b) Önce N, K, R dizilir: 3! = 6. Aralarında ve uçlarda 4 boşluk oluşur (_N_K_R_); 3 A, farklı 3 boşluğa yerleştirilir: C(4, 3) = 4. Toplam 6 · 4 = 24. Puanlama: (a) 4, (b) 6.
> "Yan yana olmasın" sorularında boşluk yöntemi tümleyenden daha güvenlidir.

? klasik
Σₖ₌₀ⁿ (−1)ᵏ C(n, k) = 0 (n ≥ 1) olduğunu binom teoremiyle gösteriniz. Bu eşitliğin "n elemanlı bir kümenin çift elemanlı alt kümeleri ile tek elemanlı alt kümelerinin sayısı eşittir" anlamına geldiğini açıklayınız.
= (x + y)ⁿ'de x = 1, y = −1: 0 = (1 − 1)ⁿ = Σ C(n, k)(−1)ᵏ. Çift k terimleri +, tek k terimleri − işaretlidir; toplam 0 olduğundan Σ_{k çift} C(n, k) = Σ_{k tek} C(n, k) = 2ⁿ⁻¹. Örnek n = 3: çift: 1 + 3 = 4, tek: 3 + 1 = 4. Puanlama: binom 4, yorum 4, örnek 2.
> Toplam 2ⁿ olduğundan her biri 2ⁿ⁻¹'dir.

## zor

? coktan
x + y + z = 10 denkleminin 0 ≤ x, y, z ≤ 4 koşulunu sağlayan tam sayı çözümlerinin sayısı kaçtır?
- 3
* 6
- 15
- 66
- 9
> 66 − 3 · 21 + 3 · 1 = 6.

? coktan
(x + 1/x²)⁹ açılımındaki sabit terim kaçtır?
- 36
* 84
- 126
- 9
- 1
> 9 − 3k = 0 ⇒ k = 3 ⇒ C(9, 3).

? coktan
Σₖ₌₀ⁿ k · C(n, k) toplamı neye eşittir?
- 2ⁿ
* n · 2ⁿ⁻¹
- n²
- 2ⁿ − 1
- n · 2ⁿ
> k · C(n, k) = n · C(n − 1, k − 1).

? coktan
Izgarada (0, 0)'dan (5, 3)'e sağ ve yukarı adımlarla giden yollardan kaç tanesi (2, 1) noktasından geçer?
- 56
* 30
- 26
- 10
- 15
> C(3, 1) · C(5, 2) = 3 · 10.

? coktan
Dört zar atılıyor. Üst yüzlerin toplamının 12 olduğu sıralı sonuçların (z₁, z₂, z₃, z₄) sayısı, 1 ≤ zᵢ ≤ 6 için kaçtır?
- 165
- 85
* 125
- 120
- 56
> yᵢ = zᵢ − 1: y₁ + … + y₄ = 8, yᵢ ≤ 5: C(11, 3) − 4 · C(5, 3) = 165 − 40 = 125.

? dy
C(m + n, r) = Σₖ₌₀ʳ C(m, k) C(n, r − k) (Vandermonde özdeşliği) doğrudur.
= doğru
> m erkek ve n kadından r kişi seçmek, k erkek ve r − k kadın seçimlerinin toplamıdır.

? klasik
x + y + z = 10 denkleminin 0 ≤ x, y, z ≤ 4 koşulunu sağlayan tam sayı çözümlerinin sayısını içerme-dışlama ile bulunuz.
= Kısıtsız: C(12, 2) = 66. Aᵢ: i. değişken ≥ 5. |A₁|: x' + y + z = 5 ⇒ C(7, 2) = 21; üç değişken için 63. |A₁ ∩ A₂|: x' + y' + z = 0 ⇒ 1; üç çift için 3. |A₁ ∩ A₂ ∩ A₃|: toplam ≥ 15 > 10 ⇒ 0. Sonuç: 66 − 63 + 3 − 0 = 6. (Çözümler: (4,4,2) ve (4,3,3)'ün permütasyonları: 3 + 3 = 6.) Puanlama: kısıtsız 2, tekli 3, ikili 3, sonuç ve kontrol 2.
> Üst sınırlı denklemlerde "sınırı aşanlar" çıkarılır.

? klasik
Dört zar atılıyor. Üst yüzlerin toplamının 12 olduğu sıralı sonuç sayısını bulunuz.
= zᵢ ∈ {1, …, 6}. yᵢ = zᵢ − 1 ∈ {0, …, 5}: y₁ + y₂ + y₃ + y₄ = 8. Kısıtsız: C(11, 3) = 165. Bir yᵢ ≥ 6: yᵢ' + … = 2 ⇒ C(5, 3) = 10; dört değişken için 40. İki yᵢ ≥ 6: toplam ≥ 12 > 8 ⇒ 0. Sonuç: 165 − 40 = 125. Puanlama: dönüşüm 3, kısıtsız 2, içerme-dışlama 4, sonuç 1.
> Olasılık: 125/6⁴ = 125/1296.

? klasik
Pascal özdeşliğini C(n + 1, k) = C(n, k − 1) + C(n, k) (a) cebirsel olarak, (b) kombinatoryal olarak ispatlayınız.
= (a) C(n, k − 1) + C(n, k) = n!/((k − 1)!(n − k + 1)!) + n!/(k!(n − k)!) = n! [k + (n − k + 1)] / (k!(n − k + 1)!) = (n + 1)!/(k!(n + 1 − k)!) = C(n + 1, k). (b) n + 1 kişilik bir gruptan k kişi seçilir. Belirli bir A kişisi seçilirse kalan n kişiden k − 1 kişi seçilir: C(n, k − 1); seçilmezse n kişiden k kişi: C(n, k). Durumlar ayrık ve tümü kapsadığından toplam C(n + 1, k). ∎ Puanlama: (a) 5, (b) 5.
> Kombinatoryal ispat: aynı kümeyi iki farklı yoldan saymak.

? klasik
Σₖ₌₀ⁿ k · C(n, k) = n · 2ⁿ⁻¹ eşitliğini ispatlayınız; n = 5 için doğrulayınız.
= k · C(n, k) = k · n!/(k!(n − k)!) = n · (n − 1)!/((k − 1)!(n − k)!) = n · C(n − 1, k − 1). Σₖ₌₁ⁿ n · C(n − 1, k − 1) = n · Σⱼ₌₀ⁿ⁻¹ C(n − 1, j) = n · 2ⁿ⁻¹. ∎ Kombinatoryal: n kişiden bir komite ve onun başkanı seçilir; önce başkan (n), sonra kalan n − 1 kişinin her biri var/yok (2ⁿ⁻¹). n = 5: 0 + 5 + 20 + 30 + 20 + 5 = 80 = 5 · 16. Puanlama: cebirsel 5, yorum 3, doğrulama 2.
> Aynı sonuç (1 + x)ⁿ'nin türevi alınıp x = 1 konularak da bulunur.

? klasik
Vandermonde özdeşliği C(m + n, r) = Σₖ₌₀ʳ C(m, k) C(n, r − k)'yi kombinatoryal olarak ispatlayınız ve m = 5, n = 4, r = 3 için doğrulayınız.
= m erkek ve n kadından oluşan gruptan r kişi seçilir: C(m + n, r). Diğer yol: tam k erkek ve r − k kadın içeren seçimler C(m, k) C(n, r − k); k = 0, …, r durumları ayrıktır ve toplamı tüm seçimleri verir. ∎ m = 5, n = 4, r = 3: C(5,0)C(4,3) + C(5,1)C(4,2) + C(5,2)C(4,1) + C(5,3)C(4,0) = 4 + 30 + 40 + 10 = 84 = C(9, 3). Puanlama: ispat 6, doğrulama 4.
> Özel durum m = n = r: C(2n, n) = Σ C(n, k)².

? klasik
10 özdeş şeker 4 çocuğa dağıtılıyor. (a) Kısıt yoksa, (b) her çocuk en az bir şeker alacaksa, (c) her çocuk en az bir ve en fazla 4 şeker alacaksa kaç dağıtım vardır?
= (a) C(10 + 3, 3) = C(13, 3) = 286. (b) Önce her çocuğa 1: kalan 6 şeker: C(9, 3) = 84. (c) yᵢ = xᵢ − 1 ∈ {0, …, 3}, Σ yᵢ = 6. Kısıtsız C(9, 3) = 84; bir yᵢ ≥ 4: kalan 2 ⇒ C(5, 3) = 10, dört çocuk için 40; iki yᵢ ≥ 4: toplam ≥ 8 > 6 ⇒ 0. Sonuç 84 − 40 = 44. Puanlama: (a) 2, (b) 3, (c) 5.
> Şekerler özdeş, çocuklar farklı: yıldız-çubuk modeli.

? klasik
Bir futbol takımı 11 oyuncudan oluşur. 15 kişilik kadroda 2 kaleci, 6 defans, 7 hücum oyuncusu vardır. 1 kaleci, 4 defans ve 6 hücum oyuncusundan oluşan bir ilk 11 kaç farklı biçimde seçilebilir? Seçilen 11 oyuncudan bir kaptan ve bir kaptan yardımcısı da belirlenecekse sayı ne olur?
= İlk 11: C(2, 1) · C(6, 4) · C(7, 6) = 2 · 15 · 7 = 210. Kaptan ve yardımcı (sıralı, farklı kişiler): P(11, 2) = 110. Toplam 210 · 110 = 23.100. Puanlama: ilk 11 6, görevler 3, toplam 1.
> Mevkiler ayrık olduğundan seçimler çarpılır; görevler sıralı olduğu için permütasyondur.
