# 3. Hafta: Doğrusal Olmayan Denklemler I: Kapalı Yöntemler

## kolay

? coktan
f(x) = x² − 3 fonksiyonunun kökü [1, 2] aralığında ikiye bölme yöntemiyle aranıyor. İlk tahmin (orta nokta) kaçtır?
- 1,25
* 1,5
- 1,732
- 1,75
- 1,666667
> c = (a + b)/2 = (1 + 2)/2 = 1,5. {{neden: İkiye bölme için aralığın orta noktasını al}}

? coktan
Sürekli bir f fonksiyonunun [a, b] aralığında en az bir kökü olduğunu garanti eden koşul hangisidir?
- f(a) + f(b) = 0
- f(a)·f(b) > 0
* f(a)·f(b) < 0
- f′(a)·f′(b) < 0
- |f(a)| < |f(b)|
> Ara değer teoremi: uçlarda işaret değişimi varsa aralıkta en az bir kök vardır.

? coktan
Başlangıç aralığı genişliği 1 olan bir problemde ikiye bölme yöntemiyle aralığı 0,001'in altına indirmek için en az kaç iterasyon gerekir?
- 7
- 9
* 10
- 11
- 1000
> n ≥ log₂(1/0,001) = 9,97 ⇒ n = 10. {{neden: İkiye bölme iterasyon sayısı formülünde değerleri yerine koy ¦ İterasyon sayısı tam sayı olduğundan yukarı yuvarla}}

? coktan
Aşağıdaki köklerden hangisi kapalı (bracketing) yöntemlerle bulunamaz?
- Basit kök
- Negatif kök
- Sıfıra eşit kök
* Çift katlı kök
- İrrasyonel kök
> Çift katlı kökte fonksiyon x eksenine teğettir ve işaret değiştirmez; f(a)·f(b) < 0 olan aralık kurulamaz.

? coktan
Regula falsi yönteminde yeni tahmin c nasıl hesaplanır?
- c = (a + b)/2
- c = a − f(a)/f′(a)
* c = b − f(b)(a − b)/(f(a) − f(b))
- c = (a·f(a) + b·f(b))/(f(a) + f(b))
- c = √(a·b)
> (a, f(a)) ve (b, f(b)) noktalarından geçen kirişin x eksenini kestiği nokta kullanılır.

? dy
Başlangıç aralığında f(a)·f(b) < 0 ve f sürekli ise ikiye bölme yöntemi her zaman bir köke yakınsar.
= doğru
> Kök her adımda aralığın içinde tutulur ve aralık sürekli yarıya iner.

? dy
f(a) ve f(b) aynı işaretli ise [a, b] aralığında kesinlikle kök yoktur.
= yanlış
> Aynı işaret, aralıkta hiç kök olmadığı ya da çift sayıda kök olduğu anlamına gelir.

? klasik
f(x) = x² − 2 denkleminin [1, 2] aralığındaki kökünü ikiye bölme yöntemiyle 4 iterasyon ilerleterek bulunuz (6 ondalık).
= f(1) = −1, f(2) = 2. c₁ = 1,5, f = 0,25 > 0 ⇒ b = 1,5. c₂ = 1,25, f = −0,4375 ⇒ a = 1,25. c₃ = 1,375, f = −0,109375 ⇒ a = 1,375. c₄ = **1,4375**, f = 0,066406 ⇒ b = 1,4375. Yeni aralık [1,375; 1,4375]. Gerçek kök √2 = 1,414214. Puanlama: her iterasyon 1, aralık güncellemesi 1. {{neden: Başlangıç aralığının uçlarındaki işaretleri kontrol et ¦ İlk orta noktayı ve fonksiyon değerini bul ¦ İşaret sağ uçla aynı olduğundan üst sınırı güncelle ¦ Yeni aralığın orta noktasında fonksiyonu değerlendir ¦ İşaret sol uçla aynı olduğundan alt sınırı güncelle ¦ Üçüncü orta noktada fonksiyon işaretini belirle ¦ Negatif işaret yüzünden alt sınırı yine güncelle ¦ Dördüncü orta noktayı ve fonksiyon değerini çıkar ¦ Pozitif işaret yüzünden üst sınırı güncelle ¦ Son güncellenen alt ve üst sınırları aralık olarak yaz ¦ }}
> Her adımda f(a)·f(c) işaretine göre hangi ucun değişeceğine karar verilir.

? klasik
f(x) = cos x − x denkleminin [0, 1] aralığındaki kökü için ikiye bölme yönteminin ilk üç iterasyonunu yapınız (x radyan, 6 ondalık).
= f(0) = 1 > 0, f(1) = −0,459698 < 0. c₁ = 0,5, f = 0,377583 > 0 ⇒ a = 0,5. c₂ = 0,75, f = −0,018311 < 0 ⇒ b = 0,75. c₃ = **0,625**, f = 0,185963 > 0 ⇒ a = 0,625. Kök [0,625; 0,75] aralığındadır (gerçek kök 0,739085). Puanlama: her iterasyon 1,5, sonuç aralığı 0,5. {{neden: Aralık uçlarında işaret değişimini doğrula ¦ İlk orta noktayı ve fonksiyon değerini bul ¦ Pozitif değer sol uçla aynı işaretli olduğundan a'yı güncelle ¦ İkinci orta noktada fonksiyon değerini çıkar ¦ Negatif değer sağ uçla aynı işaretli olduğundan b'yi güncelle ¦ Üçüncü orta noktada fonksiyon işaretini kontrol et ¦ Pozitif işaret nedeniyle alt sınırı güncelle ¦ }}
> Hesap makinesinin radyan modunda olduğundan emin olunmalıdır.

? klasik
Başlangıç aralığı [0, 2] olan bir kök için ikiye bölme yöntemiyle 10⁻⁴ mutlak hata garantilemek amacıyla gereken iterasyon sayısını bulunuz.
= n ≥ log₂(Δx⁰/E_ad) = log₂(2/10⁻⁴) = log₂(20 000) ≈ 14,29 ⇒ **n = 15**. Puanlama: formül 2, logaritma 2, tam sayıya yukarı yuvarlama 1. {{neden: Başlangıç genişliği ve hata sınırını iterasyon formülüne koy ¦ Gereken en küçük tam sayıya yukarı yuvarla}}
> Iterasyon sayısı tam sayı olduğundan her zaman yukarı yuvarlanır.

? klasik
f(x) = x² − 3 için [1, 2] aralığında regula falsi yönteminin ilk iterasyonunu yapınız ve yeni aralığı belirtiniz.
= f(1) = −2, f(2) = 1. c = 2 − 1·(1 − 2)/(−2 − 1) = 2 − 1/3 = **1,666667**. f(c) = 2,777778 − 3 = −0,222222 < 0; f(a)·f(c) > 0 ⇒ a = c. Yeni aralık **[1,666667; 2]**. Puanlama: formül 1, c 2, f(c) 1, aralık 1. {{neden: Aralık uçlarındaki fonksiyon değerlerini bul ¦ Uç değerleri regula falsi formülünde yerine koy ¦ Yeni tahmin noktasında fonksiyonun işaretini belirle ¦ Kökün hangi alt aralıkta kaldığını çarpımla test et ¦ Aynı işaretli sol ucu yeni tahminle değiştir}}
> İkiye bölme aynı adımda 1,5 verirdi; regula falsi gerçek köke (1,732051) daha yakındır.

? klasik
Grafik yöntemin kök bulmada sağladığı yararları ve sınırlılıklarını açıklayınız.
= Yararları: kök sayısını ve yaklaşık yerlerini gösterir; diğer yöntemler için başlangıç tahmini veya aralığı verir; katlı kök, süreksizlik ve yakın kökler gibi sorunlu durumları fark ettirir. Sınırlılıkları: duyarlığı düşüktür (genellikle 1-2 anlamlı basamak), okuma kişiye bağlıdır, çok değişkenli problemlerde kullanışsızdır. Puanlama: yararlar 3, sınırlılıklar 2.
> Bilgisayardaki karşılığı artımlı aramadır.

? klasik
f(x) = x³ − 6x² + 11x − 6 fonksiyonu için f(0), f(4), f(1,5) ve f(2,5) değerlerini hesaplayınız. [0, 4] ve [1,5; 2,5] aralıklarındaki kök sayısı hakkında ne söylenebilir?
= f(0) = −6, f(4) = 6, f(1,5) = 0,375, f(2,5) = −0,375. [0, 4]'te işaret değişiyor ⇒ **tek sayıda** kök (gerçekte 3 kök: 1, 2, 3). [1,5; 2,5]'te işaret değişiyor ⇒ tek sayıda kök (x = 2). İkiye bölme [0, 4]'te başlarsa ilk orta nokta 2 olur ve f(2) = 0 doğrudan kökü verir; ama genel olarak hangi köke gidileceği önceden bilinmez. Puanlama: değerler 2, yorumlar 3. {{neden: Verilen noktalarda fonksiyon değerlerini ve işaretleri kontrol et ¦ Ara değer teoremine göre işaret değişimi tek sayıda kök gösterir ¦ İkinci aralığın uçlarındaki işaretleri karşılaştır ¦ İşaret değişimi bu aralıkta da tek sayıda kök verir}}
> İşaret değişimi yalnızca tek sayıda kök olduğunu söyler, kaç tane olduğunu söylemez.

? klasik
Kök bulma yöntemlerinde kullanılan durdurma ölçütlerini sayınız ve |f(c)| < δ ölçütünün tek başına neden yetersiz olabileceğini açıklayınız.
= Ölçütler: (1) bağıl yaklaşık hata |εₐ| < εₛ; (2) mutlak fark |c_yeni − c_eski| < E; (3) |f(c)| < δ; (4) iterasyon sınırı. |f(c)| küçük olduğu halde fonksiyon kök çevresinde çok yatıksa c kökten uzak olabilir; çok dikse c köke çok yakınken bile |f(c)| büyük kalabilir. Puanlama: ölçütler 3, açıklama 2.
> Kök sıfıra yakınsa bağıl hata yerine mutlak hata kullanılmalıdır.

## orta

? coktan
f(x) = x³ + 4x² − 10 için [1, 2] aralığında ikiye bölme uygulanıyor. Üçüncü iterasyondaki orta nokta c₃ kaçtır?
- 1,25
- 1,3125
* 1,375
- 1,4375
- 1,5
> c₁ = 1,5 (f = 2,375 > 0 ⇒ b = 1,5); c₂ = 1,25 (f = −1,797 < 0 ⇒ a = 1,25); c₃ = 1,375. {{neden: İlk orta noktayı bul ve işarete göre üst sınırı güncelle ¦ İkinci orta noktayı bul ve işarete göre alt sınırı güncelle ¦ Güncellenen son aralığın orta noktasını al}}

? coktan
f(x) = x³ − 2x − 5 için [2, 3] aralığında regula falsi yönteminin ilk tahmini kaçtır (6 ondalık)?
- 2,5
- 2,094551
* 2,058824
- 2,062500
- 2,081264
> f(2) = −1, f(3) = 16; c = 3 − 16·(2 − 3)/(−1 − 16) = 3 − 16/17 = 2,058824. {{neden: Aralık uçlarındaki fonksiyon değerlerini belirle ¦ Uç değerleri regula falsi formülünde yerine koy}}

? coktan
f(x) = e^x − 3x için [0, 1] aralığında ikiye bölme uygulanıyor. Dördüncü orta nokta c₄ kaçtır?
- 0,5
- 0,625
* 0,5625
- 0,59375
- 0,6875
> c₁ = 0,5 (f > 0 ⇒ a = 0,5); c₂ = 0,75 (f < 0 ⇒ b = 0,75); c₃ = 0,625 (f = −0,0068 < 0 ⇒ b = 0,625); c₄ = 0,5625. {{neden: İlk orta noktada işaret pozitif olduğundan alt sınırı güncelle ¦ İkinci orta noktada işaret negatif olduğundan üst sınırı güncelle ¦ Üçüncü orta noktada işaret negatif olduğundan üst sınırı yine güncelle ¦ Son güncellenen aralığın orta noktasını al}}

? coktan
f(x) = ln x + x − 2 için [1, 2] aralığında ikiye bölmenin 3. iterasyonundaki yaklaşık bağıl hata εₐ yüzde kaçtır? (c₂ = 1,75, c₃ = 1,625)
- %14,29
- %4,00
* %7,69
- %12,50
- %7,14
> εₐ = |1,625 − 1,75|/1,625 × 100 ≈ %7,69. {{neden: Ardışık tahmin farkını yeni tahmine bölüp yüzdeye çevir}}

? coktan
Genişliği 1 olan başlangıç aralığını ikiye bölme ile 10⁻⁶'nın altına indirmek için en az kaç iterasyon gerekir?
- 6
- 10
- 14
* 20
- 1 000 000
> log₂(10⁶) ≈ 19,93 ⇒ 20 iterasyon. Her 3,3 iterasyon yaklaşık bir ondalık basamak kazandırır. {{neden: Aralık genişliği ve hedef toleransı logaritma formülüne koy ¦ Tam sayı iterasyon için sonucu yukarı yuvarla}}

? dy
Regula falsi yönteminde iterasyonlar ilerledikçe aralık genişliği (b − a) her zaman sıfıra gider.
= yanlış
> Fonksiyon aralıkta dışbükey ya da içbükeyse bir uç takılı kalır ve aralık genişliği sıfıra gitmez; yalnızca tahminler köke yaklaşır.

? dy
İkiye bölme yöntemi yeni tahmini belirlerken fonksiyon değerlerinin büyüklüğünü kullanmaz, yalnızca işaretini kullanır.
= doğru
> Orta nokta f(a) ve f(b)'nin büyüklüğünden bağımsızdır; bu yöntemin yavaş olmasının nedenidir.

? klasik
f(x) = x³ + 4x² − 10 denkleminin [1, 2] aralığındaki kökünü ikiye bölme yöntemiyle 5 iterasyonda bulunuz. Tabloda a, b, c, f(c) ve εₐ değerlerini veriniz (6 ondalık).
= i=1: a=1, b=2, c=1,5, f=2,375000, εₐ –. i=2: a=1, b=1,5, c=1,25, f=−1,796875, %20,00. i=3: a=1,25, b=1,5, c=1,375, f=0,162109, %9,09. i=4: a=1,25, b=1,375, c=1,3125, f=−0,848389, %4,76. i=5: a=1,3125, b=1,375, c=**1,34375**, f=−0,350983, %2,33. Gerçek kök 1,365230. Puanlama: her satır 1. {{neden: İlk orta noktayı bul; önceki tahmin olmadığından hata tanımsız ¦ Üst sınırı güncelleyip yeni orta nokta ve bağıl hatayı çıkar ¦ Alt sınırı güncelleyip üçüncü iterasyon değerlerini yaz ¦ Üst sınırı güncelleyip dördüncü orta nokta ve hatayı bul ¦ Alt sınırı güncelleyip son iterasyonu tamamla}}
> 5. iterasyon sonunda kök [1,34375; 1,375] aralığındadır.

? klasik
f(x) = x² − 2 denkleminin kökünü [1, 2] aralığında regula falsi yöntemiyle 3 iterasyonda bulunuz (6 ondalık) ve hangi ucun sabit kaldığını belirtiniz.
= f(1) = −1, f(2) = 2. c₁ = 2 − 2(1 − 2)/(−1 − 2) = **1,333333**, f = −0,222222 ⇒ a = c₁. c₂ = 2 − 2(1,333333 − 2)/(−0,222222 − 2) = **1,4**, f = −0,04 ⇒ a = c₂ (εₐ = %4,76). c₃ = 2 − 2(1,4 − 2)/(−0,04 − 2) = **1,411765**, f = −0,006920 (εₐ = %0,833). Sağ uç **b = 2 sabit** kalmıştır. Puanlama: her iterasyon 1,5, gözlem 0,5. {{neden: Başlangıç uçlarındaki fonksiyon değerlerini bul ¦ Regula falsi formülüyle ilk tahmini ve fonksiyon değerini çıkar ¦ Negatif işaret sol uçla aynı olduğundan a'yı güncelle ¦ Yeni alt sınırla ikinci regula falsi tahminini bul ¦ Alt sınırı yine güncelle ve yaklaşık bağıl hatayı çıkar ¦ Üçüncü tahmini ve yeni yaklaşık bağıl hatayı bul ¦ }}
> x² − 2 aralıkta dışbükey olduğundan kiriş hep kökün solunda kesişir.

? klasik
f(x) = cos x − x denkleminin [0, 1] aralığındaki kökünü regula falsi yöntemiyle 3 iterasyonda bulunuz (radyan, 6 ondalık).
= f(0) = 1, f(1) = −0,459698. c₁ = 1 − (−0,459698)(0 − 1)/(1 + 0,459698) = **0,685073**, f = 0,089299 > 0 ⇒ a = c₁. c₂ = **0,736299**, f = 0,004660 ⇒ a = c₂ (εₐ = %6,96). c₃ = **0,738945**, f = 0,000234 (εₐ = %0,358). Gerçek kök 0,739085. Puanlama: her iterasyon 1,5, sonuç 0,5. {{neden: Başlangıç uçlarında fonksiyon değerlerini çıkar ¦ Regula falsi formülüyle ilk tahmini ve işaretini bul ¦ Pozitif işaret sol uçla aynı olduğundan a'yı güncelle ¦ Güncellenen aralıkla ikinci regula falsi tahminini çıkar ¦ Alt sınırı güncelle ve yaklaşık bağıl hatayı belirle ¦ Üçüncü tahmini ve son yaklaşık bağıl hatayı çıkar}}
> Aynı problemde ikiye bölme 3 iterasyonda yalnızca 0,625'e ulaşır.

? klasik
f(x) = ln x + x − 2 denkleminin [1, 2] aralığındaki kökünü ikiye bölme yöntemiyle 4 iterasyonda bulunuz; her adımda εₐ'yı hesaplayınız.
= f(1) = −1, f(2) = 0,693147. c₁ = 1,5, f = −0,094535 ⇒ a = 1,5. c₂ = 1,75, f = 0,309616 ⇒ b = 1,75 (εₐ = %14,29). c₃ = 1,625, f = 0,110508 ⇒ b = 1,625 (%7,69). c₄ = **1,5625**, f = 0,008787 ⇒ b = 1,5625 (%4,00). Gerçek kök 1,557146. Puanlama: her iterasyon 1, εₐ değerleri 1. {{neden: Aralık uçlarındaki fonksiyon değerlerini ve işaretleri bul ¦ İlk orta noktayı ve fonksiyon değerini çıkar ¦ Negatif işaret nedeniyle alt sınırı güncelle ¦ İkinci orta noktayı ve fonksiyon değerini bul ¦ Pozitif işaret nedeniyle üst sınırı güncelle, bağıl hatayı yaz ¦ Üçüncü orta noktada fonksiyon değerini çıkar ¦ Üst sınırı yine güncelle ve bağıl hatayı belirle ¦ Dördüncü orta noktada fonksiyon değerini çıkar ¦ Üst sınırı güncelle ve son bağıl hatayı yaz}}
> εₐ her adımda yaklaşık yarıya inmektedir; bu ikiye bölmenin doğrusal yakınsamasının göstergesidir.

? klasik
f(x) = x³ − 2x − 5 denkleminin [2, 3] aralığındaki kökünü regula falsi ile 3 iterasyonda bulunuz (6 ondalık).
= f(2) = −1, f(3) = 16. c₁ = **2,058824**, f = −0,390800 ⇒ a = c₁. c₂ = 3 − 16(2,058824 − 3)/(−0,390800 − 16) = **2,081264**, f = −0,147204 ⇒ a = c₂ (εₐ = %1,08). c₃ = **2,089639**, f = −0,054677 (εₐ = %0,401). Gerçek kök 2,094551. Puanlama: her iterasyon 1,5, yorum 0,5. {{neden: Başlangıç aralığının uç değerlerini çıkar ¦ Regula falsi ile ilk tahmini ve fonksiyon değerini bul ¦ Negatif işaret sol uçla aynı olduğundan a'yı güncelle ¦ Yeni alt sınırla ikinci regula falsi tahminini çıkar ¦ Alt sınırı güncelle ve yaklaşık bağıl hatayı belirle ¦ Üçüncü tahmini ve son yaklaşık bağıl hatayı çıkar}}
> f(3) = 16 büyük olduğu için sağ uç sabit kalır ve yakınsama yavaşlar.

? klasik
Paraşütçü hız formülü v = (gm/c)(1 − e^(−ct/m)) ile g = 9,81 m/s², m = 68,1 kg, t = 10 s'de v = 40 m/s olması için gereken c sürükleme katsayısı aranıyor. f(c) = (gm/c)(1 − e^(−ct/m)) − 40 için [12, 16] aralığında ikiye bölmenin ilk 3 iterasyonunu yapınız (4 ondalık).
= f(12) = 6,1139, f(16) = −2,2303. c₁ = 14, f = 1,6111 > 0 ⇒ a = 14. c₂ = 15, f = −0,3845 < 0 ⇒ b = 15. c₃ = **14,5**, f = 0,5937 > 0 ⇒ a = 14,5. Kök [14,5; 15] aralığındadır (gerçek değer ≈ 14,8011 kg/s). Puanlama: uç değerler 1, her iterasyon 1,3. {{neden: Başlangıç uçlarında fonksiyon değerlerini ve işaretleri bul ¦ İlk orta noktayı ve fonksiyon değerini çıkar ¦ Pozitif işaret sol uçla aynı olduğundan alt sınırı güncelle ¦ İkinci orta noktada fonksiyon değerini belirle ¦ Negatif işaret sağ uçla aynı olduğundan üst sınırı güncelle ¦ Üçüncü orta noktada fonksiyon işaretini kontrol et ¦ Pozitif işaret nedeniyle alt sınırı güncelle}}
> Fiziksel parametrenin hesaplanması tipik bir mühendislik kök bulma problemidir.

? klasik
f(x) = 1/(x − 1) fonksiyonu [0, 2] aralığında f(0)·f(2) < 0 koşulunu sağlar. Bu aralıkta ikiye bölme uygulanırsa ne olur? Kapalı yöntemleri yanıltan bu tür durumlardan nasıl korunulur?
= f(0) = −1, f(2) = 1; ilk orta nokta x = 1'de fonksiyon tanımsızdır. Başka bir aralıkta da olsa yöntem x = 1'e (asimptota) yakınsar, çünkü işaret değişimi kökten değil süreksizlikten kaynaklanır; f'nin değeri sıfıra gitmek yerine sonsuza büyür. Korunma: önce grafik çizmek, |f(c)|'nin küçüldüğünü kontrol etmek, f'nin aralıkta sürekli olduğunu doğrulamak. Puanlama: davranış 3, önlem 2. {{neden: Uç noktalarda fonksiyon değerlerinin zıt işaretli olduğunu gör ¦ }}
> Ara değer teoreminin süreklilik koşulu ihmal edilmemelidir.

## zor

? coktan
f(x) = x⁴ − x − 10 için [1, 2] aralığında regula falsi uygulanıyor. İkinci iterasyonun tahmini c₂ kaçtır (6 ondalık)?
- 1,714286
* 1,838531
- 1,853636
- 1,875000
- 1,855585
> c₁ = 2 − 4(1 − 2)/(−10 − 4) = 1,714286, f(c₁) = −3,077884 ⇒ a = c₁; c₂ = 2 − 4(1,714286 − 2)/(−3,077884 − 4) = 1,838531. {{neden: Regula falsi formülüyle ilk tahmini ve fonksiyon değerini bul ¦ Negatif işaret sol uçla aynı olduğundan alt sınırı güncelle ¦ Güncellenen alt sınırla ikinci regula falsi tahminini çıkar}}

? coktan
f(x) = e^x − 3x için [0, 1] aralığında regula falsi uygulandığında (f(0) = 1, f(1) = −0,281718) iterasyonlar boyunca hangi uç sabit kalır?
* a = 0 (sol uç)
- b = 1 (sağ uç)
- Uçlar sırayla değişir
- Her iki uç da her adımda değişir
- İlk adımda yöntem durur
> İlk tahmin 0,780203 ve sonrakiler hep f < 0 verir; her adımda b güncellenir, a = 0 değişmez. {{neden: Regula falsi tahminlerinde fonksiyon değerinin işaretini izle ¦ Sağ uçla aynı işaret çıktığından sol uç sabit kalır}}

? coktan
Başlangıç aralığı [0, 4] olan bir kök için ikiye bölme ile aralığı 10⁻⁶'nın altına indirmek için en az kaç iterasyon gerekir?
- 20
- 21
* 22
- 23
- 4 000 000
> log₂(4/10⁻⁶) = log₂(4×10⁶) ≈ 21,93 ⇒ 22. {{neden: Aralık genişliği ve toleransı ikiye bölme formülüne koy ¦ İterasyon sayısını bir üst tam sayıya yuvarla}}

? coktan
Değiştirilmiş (Illinois) regula falsi yönteminde bir uç art arda iki iterasyon boyunca değişmezse ne yapılır?
- O uç orta noktaya taşınır
- Yöntem ikiye bölmeye geçer
* O uçtaki fonksiyon değeri yarıya bölünür
- Diğer uçtaki fonksiyon değeri iki katına çıkarılır
- Aralık yeniden seçilir
> Takılı uçtaki f değeri yarıya bölünerek kiriş o uca doğru çekilir ve yakınsama hızlanır.

? coktan
[2, 3] aralığında ikiye bölme uygulanıyor ve c₁₀, 10. iterasyonda hesaplanan orta noktadır. |kök − c₁₀| için garanti edilen üst sınır nedir?
- 1/10
- 1/512
* 1/1024
- 1/2048
- 10⁻³
> n. iterasyondan sonra aralık (b − a)/2ⁿ genişliğindedir ve cₙ bu aralığın bir ucudur: |kök − c₁₀| ≤ 1/2¹⁰ = 1/1024 ≈ 9,77×10⁻⁴.

? dy
|f(c)| değeri çok küçükse c her zaman köke çok yakındır.
= yanlış
> Fonksiyon kök çevresinde çok yatıksa |f(c)| küçükken c kökten uzak olabilir.

? dy
İkiye bölme yönteminde her yaklaşık 3,3 iterasyon kök tahminine bir ondalık basamak doğruluk kazandırır.
= doğru
> Hata her adımda yarıya indiğinden 10 kat azalma için log₂10 ≈ 3,32 iterasyon gerekir.

? klasik
Benzer üçgenleri kullanarak regula falsi formülünü türetiniz ve formülün ikiye bölmeye göre hangi bilgiyi ek olarak kullandığını açıklayınız.
= (a, f(a)) ve (b, f(b)) noktalarını birleştiren doğrunun ekseni kestiği nokta c olsun. Benzer üçgenlerden f(a)/(c − a) = f(b)/(c − b). İçler dışlar çarpımı: f(a)(c − b) = f(b)(c − a) ⇒ c[f(a) − f(b)] = b·f(a) − a·f(b) ⇒ c = [b·f(a) − a·f(b)]/[f(a) − f(b)] = **b − f(b)(a − b)/(f(a) − f(b))**. İkiye bölme yalnızca işareti kullanırken regula falsi f'nin uçlardaki **büyüklüğünü** de kullanır; kök |f|'si küçük uca daha yakın aranır. Puanlama: türetme 3, son biçim 1, yorum 1. {{neden: Eğriyi kesen doğrunun oluşturduğu dik üçgenlerin benzerliğini kur ¦  ¦ c içeren terimleri sol tarafta toplayıp ortak paranteze al ¦ c'yi yalnız bırak ve b terimini ayırarak standart biçime getir}}
> Formül, iki noktadan geçen doğrunun x-kesişimidir; Newton'un sekant yöntemiyle aynı yapıdadır.

? klasik
f(x) = x¹⁰ − 1 fonksiyonunun [0; 1,3] aralığındaki kökü için ikiye bölme ve regula falsi yöntemlerinin ilk beş tahmini sırasıyla 0,65; 0,975; 1,1375; 1,05625; 1,015625 ve 0,0943; 0,1818; 0,2629; 0,3381; 0,4079'dur. Regula falsinin bu kadar yavaş kalmasının nedenini açıklayınız ve bir çözüm öneriniz.
= f(0) = −1 iken f(1,3) ≈ 12,79'dur; fonksiyon x = 1'e kadar neredeyse yatay (−1'e yakın), sonra çok dik yükselir. Kiriş eğimi küçük olduğundan kesişim hep sol uca yakın çıkar ve f(c) ≈ −1 olduğundan her adımda yalnızca a güncellenir; b = 1,3 takılı kalır. Tahminler küçük adımlarla ilerler. Çözüm: değiştirilmiş (Illinois) regula falsi; bir uç art arda iki kez değişmezse o uçtaki f değeri yarıya bölünür. Alternatif olarak birkaç ikiye bölme adımıyla aralığı daraltıp sonra regula falsiye geçilebilir. Puanlama: neden 3, çözüm 2.
> Eğriliği yüksek fonksiyonlarda kiriş fonksiyonu iyi temsil etmez.

? klasik
İkiye bölme yönteminde n ≥ log₂(Δx⁰/E_ad) bağıntısını türetiniz. Başlangıç aralığı [1, 4] ve istenen mutlak hata 0,5×10⁻⁵ için gereken iterasyon sayısını hesaplayınız.
= Her iterasyonda aralık yarıya iner: n iterasyon sonra genişlik Δx⁰/2ⁿ. Bunun E_ad'den küçük olması istenirse Δx⁰/2ⁿ ≤ E_ad ⇒ 2ⁿ ≥ Δx⁰/E_ad ⇒ n ≥ log₂(Δx⁰/E_ad). Sayısal: Δx⁰ = 3; log₂(3/(0,5×10⁻⁵)) = log₂(6×10⁵) ≈ 19,19 ⇒ **n = 20**. Puanlama: türetme 2, hesap 2, yuvarlama 1. {{neden:  ¦ Eşitsizlikte ikinin kuvvetini yalnız bırak ¦ İki tarafın iki tabanında logaritmasını al ¦ Başlangıç aralığının genişliğini uçların farkından bul ¦ Aralık genişliği ve hata sınırını türetilen formüle koy ¦ Gereken en küçük tam sayıya yukarı yuvarla}}
> ln(6×10⁵)/ln 2 = 13,305/0,6931 ≈ 19,19. {{neden: Taban değiştirme kuralıyla iki tabanındaki logaritmayı doğal logaritmayla yaz}}

? klasik
f(x) = x⁴ − x − 10 denkleminin [1, 2] aralığındaki kökünü regula falsi ile 4 iterasyonda bulunuz; her adımda εₐ'yı hesaplayınız (6 ondalık).
= f(1) = −10, f(2) = 4. c₁ = **1,714286**, f = −3,077884 ⇒ a = c₁. c₂ = **1,838531**, f = −0,412799 ⇒ a = c₂, εₐ = %6,76. c₃ = **1,853636**, f = −0,047772 ⇒ a = c₃, εₐ = %0,815. c₄ = **1,855363**, f = −0,005430, εₐ = %0,0931. Gerçek kök 1,855585. Puanlama: her iterasyon 1, εₐ 1. {{neden: Başlangıç aralığının uçlarındaki fonksiyon değerlerini bul ¦ Regula falsi ile ilk tahmini ve fonksiyon değerini çıkar ¦ Negatif işaret sol uçla aynı olduğundan a'yı güncelle ¦ Yeni alt sınırla ikinci regula falsi tahminini bul ¦ Alt sınırı güncelle ve yaklaşık bağıl hatayı çıkar ¦ Üçüncü regula falsi tahminini ve fonksiyon değerini bul ¦ Alt sınırı yine güncelle ve bağıl hatayı belirle ¦ Dördüncü tahmini, fonksiyon değerini ve son bağıl hatayı çıkar}}
> Sağ uç b = 2 boyunca sabit kalmıştır.

? klasik
(x − 2)² = 0 ve f(x) = 1/(x − 1) örneklerini kullanarak kapalı yöntemlerin başarısız olabileceği iki durumu açıklayınız.
= (1) Çift katlı kök: (x − 2)² ≥ 0 olduğundan x = 2 çevresinde işaret değişmez; f(a)·f(b) < 0 olan bir aralık bulunamaz ve kapalı yöntemler başlatılamaz. Grafikte eğri eksene teğettir. (2) Süreksizlik: 1/(x − 1) için f(0) = −1, f(2) = 1 işaret değiştirir, ama aralıkta kök yoktur; yöntem asimptota (x = 1) yakınsar ve |f| büyür. İlkinde kök var ama bulunamaz; ikincisinde kök yok ama varmış gibi görünür. Puanlama: her durum 2, karşılaştırma 1.
> Her iki durum da önceden grafik çizilerek fark edilebilir.

? klasik
f(x) = x³ − 3x + 1 fonksiyonunun köklerini artımlı arama ile [−2, 2] aralığında Δx = 0,5 kullanarak yerelleştiriniz. Bulduğunuz aralıkların birinde ikiye bölmenin ilk iki adımını yapınız.
= Değerler: f(−2) = −1; f(−1,5) = 2,125; f(−1) = 3; f(−0,5) = 2,375; f(0) = 1; f(0,5) = −0,375; f(1) = −1; f(1,5) = −0,125; f(2) = 3. İşaret değişimleri: **[−2; −1,5]**, **[0; 0,5]**, **[1,5; 2]** ⇒ üç kök. [0; 0,5] için: c₁ = 0,25, f = 0,265625 > 0 ⇒ a = 0,25; c₂ = 0,375, f = −0,072266 < 0 ⇒ b = 0,375. Gerçek kökler −1,879; 0,347; 1,532. Puanlama: tablo 2, aralıklar 1, ikiye bölme 2. {{neden: İlk aralık ucunu fonksiyonda yerine koy ¦ Δx kadar ilerleyip fonksiyonda yerine koy ¦  ¦  ¦  ¦  ¦  ¦  ¦  ¦ Ardışık zıt işaretli değerlerin aralıklarını belirle ¦ Sürekli fonksiyonda her işaret değişimi kök gösterir ¦ Aralığın orta noktasını alıp fonksiyon değerine bak ¦ Pozitif değer sol uçla aynı işaretli olduğundan sol ucu güncelle ¦ Yeni aralığın orta noktasında fonksiyon değerine bak ¦ Negatif değer sağ uçla aynı işaretli olduğundan sağ ucu güncelle}}
> Δx büyük seçilseydi birbirine yakın kökler aynı alt aralıkta kalıp kaçırılabilirdi.

? klasik
e^x − 3x = 0 denkleminin [0, 1] aralığındaki kökü için regula falsi ile 3 iterasyon yapınız. Sonucu, aynı sayıda ikiye bölme iterasyonunun sonucuyla (c₃ = 0,625) karşılaştırınız (gerçek kök 0,619061).
= f(0) = 1, f(1) = −0,281718. c₁ = **0,780203**, f = −0,158694 ⇒ b = c₁. c₂ = 0,780203 − (−0,158694)(0 − 0,780203)/(1 + 0,158694) = **0,673347**, f = −0,059252 ⇒ b = c₂. c₃ = **0,635682**, f = −0,018736. Regula falsi hata ≈ 0,0166; ikiye bölme c₃ = 0,625 hatası ≈ 0,0059. Bu örnekte **ikiye bölme daha iyidir**, çünkü fonksiyon dışbükeydir ve sol uç a = 0 takılı kalmaktadır. Puanlama: iterasyonlar 3, karşılaştırma 2. {{neden: Aralık uçlarındaki fonksiyon değerlerini belirle ¦ Regula falsi kiriş formülünü uygulayıp f değerine bak ¦ Negatif değer sağ uçla aynı işaretli olduğundan b ucunu güncelle ¦ Yeni uçlarla regula falsi formülünü tekrar uygula ¦ f yine negatif olduğundan sağ ucu güncelle ¦ Güncellenen aralıkta üçüncü regula falsi adımını uygula ¦ Gerçek kökten farkları alarak mutlak hataları karşılaştır}}
> Regula falsinin her zaman daha hızlı olduğu varsayımı yanlıştır.
