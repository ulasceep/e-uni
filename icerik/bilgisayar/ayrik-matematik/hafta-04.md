# 4. Hafta: İspat Yöntemleri

## kolay

? coktan
"n tek ise n² tek tir" önermesinin doğrudan ispatında ilk adım ne olur?
* n = 2k + 1 olacak şekilde bir k tam sayısı vardır
- n² nin çift olduğunu varsaymak
- n nin çift olduğunu varsaymak
- n = 2k yazmak
- Bir karşı örnek bulmak
> Doğrudan ispatta hipotezden başlanır: n tek ise n = 2k + 1.

? coktan
p → q yu ispatlarken ¬q → ¬p yi ispatlamaya hangi yöntem denir?
- Doğrudan ispat
* Karşıt ters (contrapositive) ile ispat
- Olmayana ergi
- Tümevarım
- Karşı örnek
> Karşıt ters orijinal önermeye denk olduğundan ispatlamak yeterlidir.

? coktan
"Tüm asal sayılar tektir" önermesini çürütmek için ne yeterlidir?
- Doğrudan ispat
- Tümevarım
* Bir karşı örnek: 2 asal ve çifttir
- Olmayana ergi
- Hiçbir şey, önerme doğrudur
> Evrensel bir önermeyi çürütmek için tek bir karşı örnek yeterlidir.

? coktan
Olmayana ergi (çelişki ile ispat) yönteminde ne varsayılır?
- Önermenin doğru olduğu
* İspatlanmak istenen önermenin yanlış olduğu
- Karşıt tersin yanlış olduğu
- Taban durumun doğru olduğu
- Hiçbir şey
> Yanlış varsayılıp bir çelişkiye ulaşılırsa önerme doğru olmak zorundadır.

? coktan
İki çift sayının toplamının çift olduğunun ispatında hangi gösterim kullanılır?
- a = 2k + 1, b = 2m + 1
* a = 2k, b = 2m → a + b = 2(k + m)
- a = k², b = m²
- a = 3k, b = 3m
- a + b = 2
> k + m tam sayı olduğundan toplam 2 nin katıdır.

? dy
Bir önermenin birçok örnekte doğru olduğunu göstermek, onun genel olarak doğru olduğunu ispatlar.
= yanlış
> Örnekler ispat değildir; genel bir argüman gerekir. (Sonlu bir küme için tüm durumların incelenmesi istisnadır.)

? dy
Karşıt ters ile ispat, ¬q varsayılıp ¬p nin türetilmesidir.
= doğru
> ¬q → ¬p, p → q ya denktir.

? klasik
İki tek sayının çarpımının tek olduğunu doğrudan ispat yöntemiyle gösteriniz.
= a ve b tek olsun: a = 2k + 1, b = 2m + 1 (k, m tam sayı). a·b = (2k + 1)(2m + 1) = 4km + 2k + 2m + 1 = 2(2km + k + m) + 1. t = 2km + k + m bir tam sayı olduğundan a·b = 2t + 1 tektir. Puanlama: tek sayıların tanımla yazılması (3), çarpımın açılması (3), 2t + 1 biçiminde ifade ve sonuç (4).
> t nin tam sayı olduğunun belirtilmesi ispatın tamlığı için önemlidir.

## orta

? coktan
"n² çift ise n çifttir" önermesini ispatlamak için en uygun yöntem hangisidir?
- Doğrudan ispat: n² = 2k ⇒ n = √(2k)
* Karşıt ters: n tek ise n² tek tir
- Karşı örnek
- Tümevarım
- Önerme yanlıştır
> Doğrudan yaklaşım karekökle zorlaşır; karşıt ters kolayca ispatlanır.

? coktan
√2 nin irrasyonel olduğunun klasik ispatı hangi yöntemi kullanır?
- Doğrudan ispat
- Karşıt ters
* Olmayana ergi: √2 = a/b (sadeleşmiş) varsayılıp a ve b nin ikisinin de çift olduğu çelişkisine ulaşılır
- Tümevarım
- Karşı örnek
> a² = 2b² ⇒ a çift ⇒ b çift; bu sadeleşmiş kesir varsayımıyla çelişir.

? coktan
"Her n pozitif tam sayısı için n² + n + 41 asaldır" önermesi hakkında hangisi doğrudur?
- n = 1 ile 39 arası doğru olduğu için doğrudur
* Yanlıştır; n = 40 için 40² + 40 + 41 = 41² asal değildir
- Tümevarımla ispatlanabilir
- Hiçbir n için doğru değildir
- Sadece çift n için doğrudur
> Birçok örnekte doğru olan bir önerme genel olarak yanlış olabilir.

? coktan
"a ve b gerçel sayılar ve a + b ≥ 20 ise a ≥ 10 veya b ≥ 10" önermesinin karşıt tersi hangisidir?
- a ≥ 10 veya b ≥ 10 ise a + b ≥ 20
* a < 10 ve b < 10 ise a + b < 20
- a + b < 20 ise a < 10 ve b < 10
- a < 10 veya b < 10 ise a + b < 20
- a ≥ 10 ve b ≥ 10 ise a + b ≥ 20
> ¬(a ≥ 10 ∨ b ≥ 10) ≡ a < 10 ∧ b < 10; karşıt ters bu durumda a + b < 20 der ve kolayca ispatlanır.

? coktan
Durum incelemesi (proof by cases) ile ispat hangi tür önermeler için uygundur?
- Yalnızca varlık önermeleri
* Hipotezin birkaç alt duruma ayrılabildiği önermeler (ör. n çift veya tek)
- Yalnızca eşitsizlikler
- Yalnızca karşı örnekle çürütülebilenler
- Hiçbiri
> Her durum ayrı ayrı ispatlanır ve durumlar tüm olasılıkları kapsamalıdır.

? dy
Bir varlık önermesini (∃x P(x)) ispatlamak için P yi sağlayan bir örnek göstermek yeterlidir.
= doğru
> Yapıcı varlık ispatı budur.

? dy
p → q yu ispatlamak için q → p yi ispatlamak yeterlidir.
= yanlış
> Devrik orijinal önermeye denk değildir.

? klasik
Her n tam sayısı için n² + n nin çift olduğunu durum incelemesiyle ispatlayınız.
= Durum 1: n çift, n = 2k. n² + n = 4k² + 2k = 2(2k² + k): çift. Durum 2: n tek, n = 2k + 1. n² + n = (2k + 1)² + 2k + 1 = 4k² + 6k + 2 = 2(2k² + 3k + 1): çift. Her tam sayı çift veya tek olduğundan iddia tüm n için doğrudur. (Alternatif: n² + n = n(n + 1), ardışık iki sayıdan biri çifttir.) Puanlama: iki durumun doğru kurulması (4), cebirsel işlemler (4), sonuç (2).
> n(n + 1) çarpanlarına ayırma yöntemi tam puan alan kısa bir ispattır.

## zor

? coktan
Sonsuz sayıda asal sayı olduğunun Öklid ispatında kullanılan sayı hangisidir?
- p₁ + p₂ + … + pₙ
* p₁ · p₂ · … · pₙ + 1
- p₁ · p₂ · … · pₙ − 2
- pₙ²
- 2^pₙ
> Bu sayı listedeki hiçbir asala bölünmez; ya kendisi asaldır ya da listede olmayan bir asal böleni vardır.

? coktan
"Herhangi 3 ardışık tam sayıdan biri 3 e bölünür" önermesinin ispatı için en uygun yöntem hangisidir?
- Karşı örnek
* n nin 3 e bölümünden kalana göre (0, 1, 2) durum incelemesi
- Doğrudan, n = 3k varsayarak
- Olmayana ergi ile √3 kullanarak
- İspatlanamaz
> Kalan 0 ise n, 2 ise n + 1, 1 ise n + 2 üçe bölünür.

? coktan
Aşağıdaki "ispat"ın hatası nedir? "a = b olsun. a² = ab ⇒ a² − b² = ab − b² ⇒ (a − b)(a + b) = b(a − b) ⇒ a + b = b ⇒ 2b = b ⇒ 2 = 1."
- a² = ab adımı
* (a − b) ile bölünmüştür; a = b olduğundan a − b = 0 dır ve sıfıra bölme yapılmıştır
- Çarpanlara ayırma hatalıdır
- 2b = b ⇒ 2 = 1 adımı tek hatadır
- Hata yoktur
> Sıfıra bölme, geçersiz çıkarımların klasik kaynağıdır.

? coktan
Yapıcı olmayan (non-constructive) varlık ispatının özelliği nedir?
- Hiçbir zaman geçerli değildir
* Nesnenin var olduğunu gösterir ama nesnenin kendisini açıkça vermez
- Karşı örnek verir
- Tümevarım kullanır
- Yalnızca sonlu kümelerde çalışır
> Örnek: a^b rasyonel olacak irrasyonel a, b vardır: √2^√2 rasyonelse ondur, değilse (√2^√2)^√2 = 2.

? coktan
"n tam sayı ve 3n + 2 tek ise n tek tir" önermesinin ispatı için en doğal yöntem hangisidir?
- Doğrudan ispat
* Karşıt ters: n çift ise 3n + 2 = 3(2k) + 2 = 2(3k + 1) çifttir
- Karşı örnek
- Durum incelemesi gerekmez, önerme yanlıştır
- Tümevarım
> Karşıt ters ispat birkaç satırda tamamlanır.

? dy
Olmayana ergi yöntemiyle p → q ispatlanırken p ∧ ¬q varsayılıp bir çelişki elde edilir.
= doğru
> p ∧ ¬q, p → q nun olumsuzudur.

? dy
√6 rasyonel bir sayıdır.
= yanlış
> √6 = a/b varsayımı a² = 6b² verir; 2 ve 3 asal bölenleri üzerinden √2 ispatına benzer bir çelişkiye ulaşılır.

? klasik
log₂ 3 ün irrasyonel olduğunu olmayana ergi ile ispatlayınız.
= log₂ 3 rasyonel olsun: log₂ 3 = a/b (a, b pozitif tam sayı, çünkü log₂ 3 > 0). O zaman 2^(a/b) = 3 ⇒ 2^a = 3^b. Sol taraf çift (a ≥ 1), sağ taraf tek bir sayıdır; çift bir sayı tek bir sayıya eşit olamaz. Çelişki: log₂ 3 irrasyoneldir. Puanlama: doğru varsayım (2), üstel forma dönüşüm (3), çift/tek çelişkisi (4), sonuç (1).
> Aynı yaklaşım aritmetiğin temel teoremiyle de (asal çarpanlara ayrılışın tekliği) ifade edilebilir.
