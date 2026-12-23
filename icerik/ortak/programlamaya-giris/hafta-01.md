# 1. Hafta: Algoritma Kavramı ve Akış Diyagramları

## kolay

? coktan
Akış diyagramında karar (koşul) adımı hangi sembolle gösterilir?
* Eşkenar dörtgen (baklava)
- Dikdörtgen
- Oval
- Paralelkenar
- Küçük daire
> Karar sembolünden Evet/Hayır olmak üzere iki çıkış vardır.

? coktan
Akış diyagramında veri okuma ve sonuç yazma hangi sembolle gösterilir?
- Dikdörtgen
* Paralelkenar
- Oval
- Eşkenar dörtgen
- Altıgen
> Giriş/çıkış işlemleri paralelkenar ile gösterilir.

? coktan
Bir algoritmanın belirli sayıda adımdan sonra mutlaka bitmesi hangi özelliğidir?
- Kesinlik
- Etkinlik
* Sonluluk
- Genellik
- Girdi
> Sonsuza kadar süren bir adım dizisi algoritma sayılmaz.

? coktan
a ← 5, b ← 3 iken sırasıyla a ← a + b ve b ← a − b işlemleri yapılıyor. Son durumda a ve b nedir?
- a = 8, b = 3
- a = 5, b = 3
- a = 3, b = 5
* a = 8, b = 5
- a = 8, b = 2
> a = 8 olur; sonra b = 8 − 3 = 5. {{neden: İlk atamada a ile b değerlerini toplayıp a'ya yaz ¦ İkinci atamada güncellenen a değerinden b'yi çıkar}}

? coktan
Sözde kodda "x ← x + 1" ifadesi ne anlama gelir?
- x ile x + 1 eşit midir diye sorar
- x'i sıfırlar
- x'i ekrana yazar
- Hata verir
* x'in değerini bir artırır
> ← atamadır: sağdaki x + 1 hesaplanır ve x'e yazılır.

? coktan
Akış diyagramında başla ve bitir adımları hangi sembolle gösterilir?
* Oval (elips)
- Dikdörtgen
- Paralelkenar
- Eşkenar dörtgen
- Ok
> Oval sembol algoritmanın başını ve sonunu belirtir.

? dy
Akış diyagramındaki karar sembolünden yalnızca bir çıkış oku çıkar.
= yanlış
> Karar sembolünden koşulun doğru (Evet) ve yanlış (Hayır) olduğu durumlar için iki çıkış vardır.

? dy
Bir algoritmanın her adımı açık ve tek anlamlı olmalıdır.
= doğru
> Bu özelliğe kesinlik (belirlilik) denir.

? klasik
Kullanıcıdan iki sayı alıp ortalamasını yazan algoritmayı sözde kodla yazınız.
= 1. Başla 2. a ve b'yi oku 3. ort ← (a + b) / 2 4. ort'u yaz 5. Bitir. Puanlama: başla/bitir 2, okuma 2, doğru işlem (parantezli) 4, yazma 2.
> Parantez önemlidir: a + b / 2 yazılırsa yalnızca b ikiye bölünür.

? klasik
Bir dikdörtgenin kısa ve uzun kenarını okuyup alanını ve çevresini yazan algoritmanın akış diyagramını tarif ediniz (hangi adımda hangi sembol kullanılır).
= Oval: Başla → Paralelkenar: kisa, uzun oku → Dikdörtgen: alan ← kisa · uzun, cevre ← 2 · (kisa + uzun) → Paralelkenar: alan, cevre yaz → Oval: Bitir. Puanlama: semboller 5, işlemler 3, sıra 2.
> Hesaplama adımları dikdörtgen, giriş/çıkış paralelkenar sembolüyle gösterilir.

? klasik
Bir sayının tek mi çift mi olduğunu bulan algoritmayı sözde kodla yazınız.
= Başla; sayi'yı oku; EĞER sayi mod 2 = 0 İSE "Çift" yaz DEĞİLSE "Tek" yaz; Bitir. Puanlama: okuma 2, mod kullanımı 4, iki dal 3, bitiş 1.
> mod, bölümden kalanı verir; 2'ye bölümünden kalan 0 olan sayılar çifttir.

? klasik
Algoritmanın beş temel özelliğini yazarak her birini kısaca açıklayınız.
= Sonluluk (belirli adımda biter), kesinlik (her adım tek anlamlı), girdi (sıfır ya da daha fazla), çıktı (en az bir sonuç), etkinlik (her adım yapılabilir temel işlem). Puanlama: her özellik 2.
> Bu özellikler algoritmayı belirsiz bir talimat listesinden ayırır.

? klasik
Üç sayıdan en büyüğünü bulan algoritmayı sözde kodla yazınız.
= Başla; a, b, c'yi oku; enb ← a; EĞER b > enb İSE enb ← b; EĞER c > enb İSE enb ← c; enb'yi yaz; Bitir. Puanlama: başlangıç değeri 3, karşılaştırmalar 5, çıktı 2.
> enb'ye ilk sayıyı atayıp diğerlerini sırayla karşılaştırmak, sayı adedi arttığında da işe yarar.

? klasik
İki değişkenin (a ve b) değerlerini değiştiren (takas) algoritmayı yazınız. "a ← b, b ← a" yazmanın neden yanlış olduğunu açıklayınız.
= gecici ← a; a ← b; b ← gecici. "a ← b" yapıldığında a'nın eski değeri kaybolur; ardından "b ← a" b'ye kendi değerini geri yazar, iki değişken de b'nin değerini alır. Puanlama: doğru algoritma 6, açıklama 4.
> Takas için üçüncü bir geçici değişken kullanılır.

## orta

? coktan
toplam ← 0, i ← 1; i ≤ 5 olduğu sürece toplam ← toplam + i, i ← i + 1. Döngü bitince toplam kaçtır?
- 10
* 15
- 5
- 21
- 6
> 1 + 2 + 3 + 4 + 5 = 15. {{neden: Döngü i değerini birer artırarak toplam değişkenine ekler}}

? coktan
s ← 0, i ← 1; i ≤ 10 olduğu sürece s ← s + i, i ← i + 3. Döngü bitince s kaçtır?
- 12
- 35
* 22
- 13
- 18
> i = 1, 4, 7, 10 değerlerini alır: 1 + 4 + 7 + 10 = 22.

? coktan
f ← 1, i ← 1; i ≤ 4 olduğu sürece f ← f · i, i ← i + 1. Sonuçta f kaçtır?
- 4
- 10
- 120
* 24
- 6
> f = 1 · 1 · 2 · 3 · 4 = 24 (4!). {{neden: Döngü boyunca her i değerini f ile çarp}}

? coktan
x ← 20, sayac ← 0; x > 1 olduğu sürece x ← x div 2 (tam bölme), sayac ← sayac + 1. Sonuçta sayac kaçtır?
- 3
- 5
- 10
- 2
* 4
> x: 20 → 10 → 5 → 2 → 1; dört kez bölünür.

? coktan
s ← 1234, t ← 0; s > 0 olduğu sürece t ← t + s mod 10, s ← s div 10. Sonuçta t kaçtır?
* 10
- 4
- 1234
- 24
- 4321
> Rakamlar sırayla 4, 3, 2, 1 alınır: toplam 10.

? coktan
Öklid algoritmasıyla EBOB(48, 18) kaçtır?
- 3
* 6
- 9
- 12
- 18
> (48, 18) → (18, 12) → (12, 6) → (6, 0) ⇒ 6.

? dy
Akış diyagramında döngü, akış çizgisinin daha önceki bir karar sembolüne geri dönmesiyle oluşturulur.
= doğru
> Koşul doğru olduğu sürece akış aynı adımlara geri döner.

? dy
Bir algoritma girdi almak zorundadır.
= yanlış
> Algoritma sıfır veya daha fazla girdi alabilir (ör. 1'den 100'e kadar sayıları yazan algoritma girdi almaz); ama en az bir çıktı üretir.

? klasik
Kullanıcıdan N değerini alıp 1'den N'e kadar sayıların toplamını hesaplayan algoritmayı sözde kodla yazınız ve N = 4 için izleme tablosu oluşturunuz.
= toplam ← 0; i ← 1; i ≤ N olduğu sürece toplam ← toplam + i, i ← i + 1; toplam'ı yaz. İzleme: (i, toplam): (1,0) → (2,1) → (3,3) → (4,6) → (5,10); çıktı 10. Puanlama: algoritma 6, izleme 4.
> Toplam değişkenine başlangıçta 0 atanmalıdır.

? klasik
N sayısının faktöriyelini (N!) hesaplayan algoritmanın akış diyagramını tarif ediniz. N = 0 için sonucun ne olması gerektiğini belirtiniz.
= Başla → N oku → f ← 1, i ← 1 → Karar: i ≤ N? Evet: f ← f · i, i ← i + 1, karara geri dön; Hayır: f yaz → Bitir. N = 0 için döngü hiç çalışmaz, f = 1 olur (0! = 1). Puanlama: başlangıç değerleri 3, döngü yapısı 4, çıktı 1, N = 0 yorumu 2.
> Çarpım değişkeninin başlangıç değeri 1, toplam değişkeninin 0'dır.

? klasik
Pozitif bir tam sayının rakamları toplamını bulan algoritmayı yazınız ve 3507 için izleyiniz.
= t ← 0; s > 0 olduğu sürece t ← t + s mod 10, s ← s div 10. İzleme: s = 3507, t = 0 → (350, 7) → (35, 7) → (3, 12) → (0, 15). Sonuç 15. Puanlama: algoritma 6, izleme 4. {{neden: Her adımda son basamağı mod ile alıp t'ye ekle, div ile sil}}
> mod 10 son rakamı verir, div 10 son rakamı atar.

? klasik
Bir sayının asal olup olmadığını bulan algoritmayı sözde kodla yazınız. Neden yalnızca √n'e kadar denemenin yeterli olduğunu açıklayınız.
= n < 2 ise "asal değil". asal ← doğru; i ← 2; i · i ≤ n olduğu sürece: n mod i = 0 ise asal ← yanlış ve döngüden çık; i ← i + 1. Sonucu yaz. n = a · b ise çarpanlardan biri mutlaka √n'den küçük veya eşittir; bu yüzden √n'e kadar bölen bulunamazsa sayı asaldır. Puanlama: algoritma 6, √n açıklaması 4.
> i · i ≤ n koşulu karekök hesaplamadan aynı sınırı sağlar.

? klasik
Öklid algoritmasını yazınız ve EBOB(252, 105)'i adım adım bulunuz.
= b ≠ 0 olduğu sürece: k ← a mod b, a ← b, b ← k; sonuç a. (252, 105): 252 mod 105 = 42 → (105, 42): 105 mod 42 = 21 → (42, 21): 42 mod 21 = 0 → (21, 0). EBOB = 21. Puanlama: algoritma 5, adımlar 4, sonuç 1. {{neden: Kalan sıfır olana dek böleni bölünen, kalanı bölen yap ¦ Kalan sıfırlandığında son bölünen a değeri sonucu verir}}
> Öklid algoritması çok büyük sayılarda bile birkaç adımda sonuca ulaşır.

? klasik
Klavyeden girilen 10 sayının en büyüğünü bulan algoritmayı sözde kodla yazınız.
= İlk sayıyı oku, enb ← sayi; i ← 2; i ≤ 10 olduğu sürece: sayi'yı oku; sayi > enb ise enb ← sayi; i ← i + 1. enb'yi yaz. Puanlama: enb'nin ilk sayıyla başlatılması 3, döngü 4, karşılaştırma 3.
> enb'yi 0 ile başlatmak, tüm sayılar negatifse yanlış sonuç verir.

? klasik
0–100 arası bir notu okuyup 85 ve üstü için "AA", 70–84 için "BB", 50–69 için "CC", 50 altı için "FF" yazan algoritmayı sözde kodla yazınız.
= notu oku; EĞER not < 0 veya not > 100 İSE "Geçersiz"; DEĞİLSE EĞER not ≥ 85 "AA"; DEĞİLSE EĞER not ≥ 70 "BB"; DEĞİLSE EĞER not ≥ 50 "CC"; DEĞİLSE "FF". Puanlama: geçersiz kontrolü 2, sıralı koşullar 6, doğru sınırlar 2.
> Koşullar büyükten küçüğe sıralanınca alt sınırı tekrar yazmaya gerek kalmaz.

## zor

? coktan
a ← 252, b ← 105; b ≠ 0 olduğu sürece k ← a mod b, a ← b, b ← k. Döngü kaç kez çalışır?
- 2
- 4
* 3
- 5
- 21
> (252,105) → (105,42) → (42,21) → (21,0): üç tur.

? coktan
Onluk 13 sayısının ikili (2 tabanında) karşılığı nedir?
- 1011
- 1110
- 1001
* 1101
- 1100
> 13 = 8 + 4 + 1 ⇒ 1101. {{neden: Sayıyı ikinin kuvvetlerinin toplamı biçiminde parçala ¦ Var olan kuvvetlere bir, olmayanlara sıfır yazarak ikili diziyi oluştur}}

? coktan
5 elemanlı [5, 1, 4, 2, 8] dizisinde kabarcık sıralamanın ilk geçişi (komşu elemanları karşılaştırıp gerekirse takas etme) sonunda dizi nasıl olur?
- [1, 2, 4, 5, 8]
- [1, 5, 4, 2, 8]
- [5, 1, 4, 2, 8]
- [1, 4, 5, 2, 8]
* [1, 4, 2, 5, 8]
> (5,1) takas → (5,4) takas → (5,2) takas → (5,8) takas yok: [1, 4, 2, 5, 8].

? coktan
i ← 1; i ≤ 100 olduğu sürece i ← i · 2 döngüsü kaç kez çalışır?
* 7
- 6
- 8
- 50
- 100
> i: 1, 2, 4, 8, 16, 32, 64 değerleriyle koşul doğru (7 tur); 128 olunca durur.

? coktan
Aşağıdakilerden hangisi bir algoritma olarak kabul edilemez?
- Bir dizinin elemanlarını toplayan adımlar
* "Sayıyı 1 artır ve başa dön" adımlarından oluşan, hiçbir durma koşulu olmayan dizi
- İki sayının EBOB'unu bulan Öklid yöntemi
- Bir sayının tek/çift olduğunu söyleyen adımlar
- 1'den 10'a kadar sayıları yazan adımlar
> Durma koşulu olmayan adım dizisi sonluluk özelliğini sağlamaz.

? coktan
x ← 1, y ← 1; 5 kez tekrarla: z ← x + y, x ← y, y ← z. Sonunda y kaçtır?
- 8
- 21
* 13
- 5
- 11
> (x, y): (1,1) → (1,2) → (2,3) → (3,5) → (5,8) → (8,13); Fibonacci.

? dy
Aynı problemi çözen birden fazla doğru algoritma olabilir.
= doğru
> Örneğin 1'den N'e kadar toplam döngüyle ya da N(N + 1)/2 formülüyle bulunabilir; algoritmalar hız ve bellek bakımından karşılaştırılır.

? klasik
Onluk tabandaki pozitif bir tam sayıyı ikili tabana çeviren algoritmayı yazınız ve 45 sayısını adım adım çeviriniz.
= Sayı > 0 olduğu sürece kalan ← sayı mod 2'yi kaydet, sayı ← sayı div 2; kalanları tersten yaz. 45: 45 mod 2 = 1 (22), 22 → 0 (11), 11 → 1 (5), 5 → 1 (2), 2 → 0 (1), 1 → 1 (0). Tersten: 101101. Kontrol: 32 + 8 + 4 + 1 = 45. Puanlama: algoritma 5, adımlar 3, sonuç ve kontrol 2. {{neden: Bölüm sıfır olana dek ikiye bölüp kalanları sırayla not et ¦ Kalanları sondan başa yaz ve basamak değerleriyle doğrula}}
> Kalanlar en düşük basamaktan başlayarak üretildiği için tersten okunur.

? klasik
N elemanlı bir diziyi küçükten büyüğe sıralayan kabarcık sıralama algoritmasını sözde kodla yazınız ve [5, 1, 4, 2, 8] dizisinin ilk iki geçişini gösteriniz.
= Her geçişte j = 1..N−1 için A[j] > A[j+1] ise takas et; N−1 geçiş yap. 1. geçiş: [1, 4, 2, 5, 8]. 2. geçiş: (1,4) yok, (4,2) takas, (4,5) yok, (5,8) yok ⇒ [1, 2, 4, 5, 8]. Puanlama: algoritma 5, 1. geçiş 2,5, 2. geçiş 2,5.
> Her geçiş sonunda en büyük eleman dizinin sonuna "kabarcık gibi" yükselir.

? klasik
İlk N Fibonacci sayısını (1, 1, 2, 3, 5, …) yazan algoritmayı sözde kodla yazınız ve N = 7 için çıktıyı veriniz.
= x ← 1, y ← 1; x ve y'yi yaz; N − 2 kez: z ← x + y, z'yi yaz, x ← y, y ← z. N = 7: 1, 1, 2, 3, 5, 8, 13. Puanlama: başlangıç 2, döngü 5, çıktı 3.
> Her terim önceki iki terimin toplamıdır; yalnızca son iki terimi tutmak yeterlidir.

? klasik
Kendisi hariç pozitif bölenlerinin toplamı kendisine eşit olan sayılara mükemmel sayı denir. Bir sayının mükemmel olup olmadığını bulan algoritmayı yazınız ve 1–500 arasındaki mükemmel sayıları belirtiniz.
= t ← 0; i = 1'den n − 1'e kadar: n mod i = 0 ise t ← t + i. t = n ise "mükemmel". 1–500 arası: 6 (1+2+3), 28 (1+2+4+7+14), 496. Puanlama: algoritma 6, sayılar 4.
> Bölenleri n/2'ye kadar aramak yeterlidir; n/2'den büyük (n hariç) bölen yoktur.

? klasik
ax² + bx + c = 0 denkleminin köklerini bulan algoritmayı a ≠ 0 kabulüyle sözde kodla yazınız; diskriminantın üç durumunu ele alınız.
= a, b, c oku; D ← b² − 4ac. EĞER D > 0: x1 ← (−b + √D)/(2a), x2 ← (−b − √D)/(2a), ikisini yaz. DEĞİLSE EĞER D = 0: x ← −b/(2a), "çakışık kök" yaz. DEĞİLSE "gerçek kök yok" yaz. Puanlama: D hesabı 2, üç dal 6, formüllerde parantez 2. {{neden: Pozitif diskriminant durumunda iki farklı gerçek kökü bul ¦ Sıfır diskriminant durumunda tek çakışık kökü yazdır}}
> −b + √D / 2a yazmak (parantezsiz) yanlış sonuç verir.

? klasik
Bir yılın artık yıl olup olmadığını bulan algoritmayı yazınız (4'e bölünen yıllar artıktır; ancak 100'e bölünüp 400'e bölünmeyenler artık değildir). 1900, 2000 ve 2024 için sonuçları veriniz.
= EĞER (yil mod 4 = 0 VE yil mod 100 ≠ 0) VEYA yil mod 400 = 0 İSE "artık" DEĞİLSE "artık değil". 1900: 100'e bölünür, 400'e bölünmez ⇒ artık değil. 2000: 400'e bölünür ⇒ artık. 2024: 4'e bölünür, 100'e bölünmez ⇒ artık. Puanlama: koşul 6, üç örnek 4. {{neden:  ¦ İstisna kuralı nedeniyle artık yıl koşulu sağlanmaz ¦  ¦ İkinci veya dalı sağlandığından artık yıl kabul edilir ¦  ¦ Birinci ve dalı sağlandığından artık yıl kabul edilir}}
> Bileşik koşullarda VE/VEYA önceliğine dikkat edilmeli, parantez kullanılmalıdır.

? klasik
Bir kasiyer 1 TL, 5 TL, 10 TL ve 50 TL'lik banknotlarla para üstü veriyor. En az sayıda banknotla para üstünü veren algoritmayı yazınız ve 78 TL için uygulayınız.
= Büyükten küçüğe her değer d için: adet ← tutar div d, tutar ← tutar mod d, adet'i yaz. 78: 50 → 1 (kalan 28); 10 → 2 (kalan 8); 5 → 1 (kalan 3); 1 → 3. Toplam 7 banknot. Puanlama: algoritma 5, uygulama 4, toplam 1.
> Bu "açgözlü" (greedy) yaklaşım bu banknot sisteminde en az adedi verir.
