# 3. Hafta: İspat Yöntemleri

## kolay

? coktan
Bir tam sayının çift olmasının tanımı hangisidir?
- ∃k ∈ ℤ, n = 2k + 1
* ∃k ∈ ℤ, n = 2k
- n > 2
- n²'nin 4'e bölünmesi
- n'nin son basamağının 2 olması
> Çift sayı, 2'nin tam katıdır.

? coktan
p → q önermesini karşıt tersle ispatlamak için ne yapılır?
- q varsayılıp p gösterilir
- ¬p varsayılıp ¬q gösterilir
* ¬q varsayılıp ¬p gösterilir
- p ∧ ¬q'dan çelişki elde edilir
- Bir örnek verilir
> p → q ≡ ¬q → ¬p.

? coktan
"p ve p → q öncüllerinden q sonucu" hangi çıkarım kuralıdır?
- Modus tollens
- Hipotetik kıyas
- Ayrık kıyas
* Modus ponens
- Sonucu doğrulama
> En temel çıkarım kuralıdır.

? coktan
"Her asal sayı tektir" iddiasını çürüten karşı örnek hangisidir?
- 3
- 9
- 1
- 15
* 2
> 2 hem asal hem çifttir.

? coktan
Olmayana ergi (çelişki) yönteminde ne yapılır?
* İspatlanacak önermenin değili varsayılıp bir çelişkiye ulaşılır
- Önerme doğrudan ispatlanır
- Birkaç örnek denenir
- Karşıt önerme ispatlanır
- Tümevarım kullanılır
> Değil varsayımı çelişki doğurursa önerme doğrudur.

? coktan
"Yol ıslaksa yağmur yağmıştır; çünkü yağmur yağarsa yol ıslanır" akıl yürütmesindeki hata nedir?
- Modus ponens
* Sonucu doğrulama safsatası
- Modus tollens
- Hipotetik kıyas
- Hata yoktur
> q ve p → q'dan p çıkarılamaz; yol başka nedenle de ıslanabilir.

? dy
Bir evrensel önermeyi ispatlamak için çok sayıda doğru örnek göstermek yeterlidir.
= yanlış
> Genel bir ispat gerekir; örnekler yalnızca varlıksal önermeleri ispatlar.

? dy
"p ancak ve ancak q" önermesini ispatlamak için hem p → q hem q → p ispatlanmalıdır.
= doğru
> İki yönlü ispat gerekir.

? klasik
"n tek ise n² tektir" önermesini doğrudan ispatla kanıtlayınız.
= n tek ⇒ ∃k: n = 2k + 1. n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. m = 2k² + 2k tam sayı olduğundan n² = 2m + 1 tektir. ∎ Puanlama: tanım 3, hesap 4, sonuç 3. {{neden: Doğrudan ispat için hipotezi varsay ¦ Tek sayı tanımını yaz ¦ Kareyi aç ve tek sayı biçiminde grupla ¦ Tam sayıların kapalılığıyla tek sayı tanımına ulaş}}
> Tanımı yazmak ispatın ilk adımıdır.

? klasik
İki tek sayının toplamının çift olduğunu ispatlayınız. Neden iki sayı için aynı k harfinin kullanılmaması gerektiğini açıklayınız.
= a = 2k + 1, b = 2m + 1 ⇒ a + b = 2k + 2m + 2 = 2(k + m + 1) çift. ∎ İkisi için de 2k + 1 yazılırsa a = b varsayılmış olur; ispat yalnızca eşit sayılar için geçerli olur. Puanlama: ispat 6, açıklama 4.
> Farklı nesnelere farklı değişken adları verilmelidir.

? klasik
Modus ponens, modus tollens, hipotetik kıyas ve ayrık kıyas kurallarını öncül ve sonuçlarıyla yazınız; her birine Türkçe bir örnek veriniz.
= Modus ponens: p, p → q ⇒ q (Yağmur yağıyor; yağarsa yol ıslanır ⇒ yol ıslak). Modus tollens: ¬q, p → q ⇒ ¬p (Yol ıslak değil ⇒ yağmur yağmadı). Hipotetik kıyas: p → q, q → r ⇒ p → r (Çalışırsam geçerim; geçersem mezun olurum ⇒ çalışırsam mezun olurum). Ayrık kıyas: p ∨ q, ¬p ⇒ q (Çay veya kahve içerim; çay içmedim ⇒ kahve içtim). Puanlama: her kural 2,5.
> Geçerli kurallar, öncüller doğruysa sonucun doğru olmasını garanti eder.

? klasik
"3n + 2 tek ise n tektir" önermesini karşıt tersle ispatlayınız.
= Karşıt ters: n tek değilse (çiftse) 3n + 2 tek değildir (çifttir). n = 2k ⇒ 3n + 2 = 6k + 2 = 2(3k + 1) çift. ∎ Puanlama: karşıt tersin doğru kurulması 4, hesap 4, sonuç 2. {{neden: Karşıt ters hipotezinden çift sayı tanımını yaz ¦ n'yi yerine koyup çift çarpan parantezine al}}
> Doğrudan ispatta "3n + 2 = 2k + 1 ⇒ n = (2k − 1)/3" ile ilerlemek zordur. {{neden: Tek sayı tanımını doğrudan hipoteze uygula ¦ n'yi yalnız bırakınca kesirli ifade oluşur}}

? klasik
"Her n tam sayısı için n² + n çifttir" önermesini durum incelemesiyle ispatlayınız.
= n çift: n = 2k ⇒ n² + n = 4k² + 2k = 2(2k² + k) çift. n tek: n = 2k + 1 ⇒ n² + n = 4k² + 4k + 1 + 2k + 1 = 4k² + 6k + 2 = 2(2k² + 3k + 1) çift. Her iki durumda çift. ∎ Puanlama: iki durum 4+4, sonuç 2. {{neden: İlk durum için çift sayı tanımını yaz ¦ Yerine koyup ortak çarpan parantezine al; sonra tek durumu yaz ¦ Tek tanımını yerine koy, sadeleştir ve ortak çarpan parantezine al}}
> Kısa yol: n(n + 1) ardışık iki sayının çarpımıdır, biri mutlaka çifttir.

? klasik
Teorem, lemma, sonuç (corollary) ve aksiyom kavramlarını açıklayınız.
= Teorem: doğruluğu ispatlanmış önemli önerme. Lemma: bir teoremin ispatında kullanılan yardımcı önerme. Sonuç: bir teoremden kolayca çıkan önerme. Aksiyom: ispatsız doğru kabul edilen temel önerme (ör. Öklid aksiyomları). Puanlama: her kavram 2,5.
> Matematik, aksiyomlardan çıkarım kurallarıyla teoremler türetir.

## orta

? coktan
"n² çift ise n çifttir" önermesini ispatlamak için en uygun yöntem hangisidir?
- Doğrudan ispat
- Karşı örnek
* Karşıt tersle ispat (n tek ⇒ n² tek)
- Tümevarım
- Yapıcı varlık ispatı
> Doğrudan yolda n² = 2k'dan n'ye geçmek zordur.

? coktan
√2'nin irrasyonel olduğunun klasik ispatı hangi yöntemi kullanır?
- Doğrudan ispat
- Durum incelemesi
- Tümevarım
* Olmayana ergi (çelişki)
- Karşı örnek
> √2 = a/b (sadeleşmiş) varsayımı a ve b'nin ikisinin de çift olduğu çelişkisine götürür.

? coktan
"p ∨ q, ¬p ⇒ q" hangi çıkarım kuralıdır?
- Modus ponens
- Modus tollens
- Hipotetik kıyas
- Sadeleştirme
* Ayrık kıyas
> Seçeneklerden biri elenince diğeri kalır.

? coktan
"¬p, p → q ⇒ ¬q" çıkarımı için doğru ifade hangisidir?
* Geçersizdir (öncülü reddetme safsatası)
- Geçerli bir çıkarımdır (modus tollens)
- Hipotetik kıyastır
- Ayrık kıyastır
- Totolojidir
> p yanlışken q doğru olabilir.

? coktan
Öklid'in ispatında N = 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 için doğru ifade hangisidir?
- N asaldır
* N asal değildir (59 · 509), ama listede olmayan asallara bölünür
- N, 13'e bölünür
- N çifttir
- İspat bu örnekte çöker
> İspat N'nin asal olduğunu değil, listedeki asallara bölünmediğini kullanır.

? coktan
"2ⁿ − 1, n asal ise asaldır" iddiasının karşı örneği hangisidir?
- n = 2
- n = 3
* n = 11
- n = 5
- n = 7
> 2¹¹ − 1 = 2047 = 23 · 89. {{neden: Asal üs için bileşik çıkan karşı örneği çarpanlarına ayır}}

? dy
Bir önermeyi çelişki yöntemiyle ispatlarken varılan çelişki, varsayımın (önermenin değilinin) yanlış olduğunu gösterir.
= doğru
> Doğru öncüllerden geçerli kurallarla çelişkiye ulaşılamaz; hatalı olan varsayımdır.

? dy
Karşıt tersle ispat ile olmayana ergi tamamen aynı yöntemdir.
= yanlış
> Karşıt terste ¬q'dan ¬p'ye doğrudan ulaşılır; olmayana ergide önermenin değili varsayılıp herhangi bir çelişki aranır.

? klasik
√2'nin irrasyonel olduğunu olmayana ergi yöntemiyle ispatlayınız.
= √2 rasyonel olsun: √2 = a/b, a, b tam sayı, b ≠ 0 ve kesir sadeleşmiş (ortak böleni yok). 2 = a²/b² ⇒ a² = 2b² ⇒ a² çift ⇒ a çift: a = 2c. 4c² = 2b² ⇒ b² = 2c² ⇒ b² çift ⇒ b çift. a ve b'nin ikisi de çift ⇒ ortak bölenleri 2'dir; sadeleşmiş olma varsayımıyla çelişki. ∎ Puanlama: varsayım 2, a çift 3, b çift 3, çelişki 2. {{neden: Eşitliğin iki tarafının karesini al ¦ İki tarafı b'nin karesiyle çarp ¦ Çift sayı tanımından a'nın karesinin çift olduğunu çıkar ¦ Karesi çift olan tam sayı da çifttir; tanımı yaz ¦ a yerine yeni ifadesini önceki denklemde koy ¦ İki tarafı sadeleştir ¦ Çift sayı tanımından b'nin karesinin çift olduğunu çıkar ¦ Karesi çift olduğundan b de çifttir ¦ Ortak bölen bulunması en sade kesir varsayımını çürütür}}
> "a² çift ⇒ a çift" lemması karşıt tersle ispatlanır.

? klasik
Sonsuz sayıda asal sayı olduğunu (Öklid) olmayana ergiyle ispatlayınız.
= Asallar sonlu olsun: p₁, …, pₙ. N = p₁p₂…pₙ + 1. Her pᵢ için N mod pᵢ = 1, yani N hiçbir pᵢ'ye bölünmez. 1'den büyük her tam sayı en az bir asala bölünür; N'nin bölündüğü asal listede değildir. Bu, tüm asalların listelendiği varsayımıyla çelişir. ∎ Puanlama: varsayım 2, N'nin kurulması 3, bölünmeme 3, çelişki 2.
> N'nin kendisinin asal olması gerekmez.

? klasik
"n çifttir ⇔ n² çifttir" önermesini her iki yönü ispatlayarak kanıtlayınız.
= (→) n = 2k ⇒ n² = 4k² = 2(2k²) çift. (←) Karşıt tersle: n tek ⇒ n = 2k + 1 ⇒ n² = 2(2k² + 2k) + 1 tek ⇒ n² çift değil. İki yön ispatlandı. ∎ Puanlama: → yönü 4, ← yönü 5, sonuç 1. {{neden: Gidiş yönü için çift sayı tanımını yaz ¦ Kareyi alıp çift çarpan parantezine al ¦ Dönüş yönünde karşıt ters hipotezini varsay ¦ Tek sayı tanımını yaz ¦ Kareyi açıp tek sayı biçimine getir ¦ Tek olan tam sayı çift olamaz}}
> "Ancak ve ancak" ispatında yönleri açıkça belirtmek gerekir.

? klasik
Her tam sayının karesinin 4'e bölümünden kalanın 0 veya 1 olduğunu durum incelemesiyle ispatlayınız. Buradan 4k + 3 biçimindeki hiçbir sayının tam kare olmadığını çıkarınız.
= n = 2k: n² = 4k² ⇒ kalan 0. n = 2k + 1: n² = 4k² + 4k + 1 = 4(k² + k) + 1 ⇒ kalan 1. Sonuç: 4k + 3'ün 4'e bölümünden kalan 3'tür; karelerin kalanı yalnızca 0 veya 1 olabileceğinden tam kare olamaz (ör. 3, 7, 11, 15, 19). Puanlama: iki durum 3+3, sonuç 4. {{neden: Çift sayı durumunda karesini al ¦ Tam bölündüğünden kalan sıfır; tek durumda kareyi açıp grupla}}
> Modüler aritmetikte durum incelemesi çok güçlü bir araçtır.

? klasik
Aşağıdaki çıkarımların geçerli mi safsata mı olduğunu belirtiniz: (a) "Çalışırsam geçerim. Geçtim. O hâlde çalıştım." (b) "Çalışırsam geçerim. Geçmedim. O hâlde çalışmadım." (c) "Çalışırsam geçerim. Çalışmadım. O hâlde geçmedim."
= (a) q, p → q ⇒ p: sonucu doğrulama safsatası (geçersiz). (b) ¬q, p → q ⇒ ¬p: modus tollens (geçerli). (c) ¬p, p → q ⇒ ¬q: öncülü reddetme safsatası (geçersiz). Puanlama: (a) 3, (b) 4, (c) 3.
> Geçerlilik, öncüllerin doğruluğundan bağımsız olarak çıkarımın biçimine bağlıdır.

## zor

? coktan
"a ve b tam sayılarıyla a · b çift ise a veya b çifttir" önermesini ispatlamak için en uygun yöntem hangisidir?
- Doğrudan ispat
- Karşı örnek
- Yapıcı varlık ispatı
* Karşıt tersle ispat (a ve b tek ise a · b tek)
- Tümevarım
> Karşıt ters: ¬(a çift ∨ b çift) ≡ a tek ∧ b tek ⇒ a · b tek.

? coktan
1729 sayısı neden önemli bir yapıcı varlık örneğidir?
- En küçük asal sayıdır
- Tam karedir
- 2ⁿ − 1 biçiminde bir asaldır
- Mükemmel sayıdır
* İki farklı biçimde iki küpün toplamı olarak yazılabilen en küçük pozitif sayıdır (1³ + 12³ = 9³ + 10³)
> Var olduğunu göstermek için örneği vermek yeterlidir.

? coktan
Aşağıdaki "ispat"taki hata nedir? "a = b olsun. a² = ab ⇒ a² − b² = ab − b² ⇒ (a + b)(a − b) = b(a − b) ⇒ a + b = b ⇒ 2b = b ⇒ 2 = 1."
* a − b = 0 olduğu hâlde her iki taraf (a − b)'ye bölünmüştür
- Çarpanlara ayırma yanlış
- a² = ab yanlış
- 2b = b'den 2 = 1 doğru
- Hata yoktur
> Sıfıra bölme geçersiz bir adımdır.

? coktan
√3'ün irrasyonel olduğunun ispatında hangi lemma gereklidir?
- n² çift ise n çifttir
* n² 3'e bölünüyorsa n de 3'e bölünür
- n² tek ise n tektir
- Her sayı asallara ayrılır
- n² ≥ 0
> a² = 3b² ⇒ 3 | a² ⇒ 3 | a. {{neden: Rasyonel varsayımın karesini alıp paydadan kurtul ¦ Bölünebilme tanımından a'nın karesinin bölündüğünü yaz ¦ Gerekli lemmayı uygulayarak a'nın bölündüğünü çıkar}}

? coktan
"Hiçbir tam sayı hem çift hem tek değildir" önermesini ispatlamak için hangi yöntem doğaldır?
- Karşı örnek
- Durum incelemesi
* Olmayana ergi: n = 2k = 2m + 1 varsayılırsa 2(k − m) = 1 çelişkisi
- Yapıcı varlık
- Tümevarım
> 1'in çift olmadığı bilinir.

? coktan
"Bazı x için P(x)" önermesinin yapıcı olmayan (constructive olmayan) varlık ispatı ne demektir?
- x'i açıkça bulup göstermek
- Tüm x'ler için P'yi ispatlamak
- Karşı örnek bulmak
* x'in varlığını, x'i belirtmeden (ör. çelişkiyle) kanıtlamak
- Tümevarım kullanmak
> Örneğin "√2^√2 ya rasyoneldir ya da (√2^√2)^√2 = 2 kullanılarak" gösterilen ispat.

? dy
Döngüsel akıl yürütme (ispat edilecek önermeyi ispatın içinde varsaymak) geçerli bir ispat yöntemidir.
= yanlış
> Sonucu öncül olarak kullanmak hiçbir şeyi kanıtlamaz.

? klasik
"a · b çift ise a veya b çifttir" önermesini karşıt tersle ispatlayınız.
= Karşıt ters: a ve b'nin ikisi de tek ise a · b tektir. a = 2k + 1, b = 2m + 1 ⇒ ab = 4km + 2k + 2m + 1 = 2(2km + k + m) + 1 tek. ∎ Puanlama: karşıt tersin De Morgan ile kurulması 4, hesap 4, sonuç 2. {{neden: İki tek sayı için tek sayı tanımlarını yaz ¦ Çarpımı aç ve tek sayı biçiminde grupla}}
> ¬(a çift ∨ b çift) ≡ (a tek ∧ b tek).

? klasik
√3'ün irrasyonel olduğunu ispatlayınız; gerekli lemmayı (3 | n² ⇒ 3 | n) durum incelemesiyle kanıtlayınız.
= Lemma (karşıt ters): 3 ∤ n ⇒ n = 3k + 1 veya 3k + 2. (3k + 1)² = 3(3k² + 2k) + 1; (3k + 2)² = 3(3k² + 4k + 1) + 1 ⇒ 3 ∤ n². Teorem: √3 = a/b sadeleşmiş ⇒ a² = 3b² ⇒ 3 | a² ⇒ 3 | a, a = 3c ⇒ 9c² = 3b² ⇒ b² = 3c² ⇒ 3 | b. a ve b'nin ortak böleni 3 ⇒ çelişki. ∎ Puanlama: lemma 4, teorem 6. {{neden: Lemmayı karşıt tersle ispatlamak için bölünmeme hipotezini varsay ¦ Bölme algoritmasına göre olası kalan durumlarını yaz ¦ İlk durumun karesini açıp kalanını belirle ¦ İkinci durumun karesini açıp kalanını belirle ¦ Her iki durumda kalan sıfırdan farklı olduğundan bölünmez ¦ Olmayana ergi için sadeleşmiş rasyonel varsayımı yap ¦ İki tarafın karesini alıp paydadan kurtul ¦ Bölünebilme tanımını uygula ¦ Kanıtlanan lemmayı uygula ve kat tanımını yaz ¦ a'nın yeni ifadesini önceki denklemde yerine koy ¦ İki tarafı sadeleştir ¦ Aynı lemmadan b'nin de bölündüğünü çıkar ¦ Ortak bölen bulunması sadeleşmiş kesir varsayımını çürütür}}
> Aynı yöntem 4 için çalışmaz (√4 = 2); çünkü 4 | n² ⇒ 4 | n doğru değildir (n = 2). {{neden:  ¦ Karşı örnek bu çıkarımın her zaman geçerli olmadığını gösterir}}

? klasik
"1 = 2" sonucuna varan aşağıdaki hatalı ispattaki hatayı bulunuz ve açıklayınız: a = b ⇒ a² = ab ⇒ a² − b² = ab − b² ⇒ (a + b)(a − b) = b(a − b) ⇒ a + b = b ⇒ 2b = b ⇒ 2 = 1.
= a = b olduğundan a − b = 0'dır. "(a + b)(a − b) = b(a − b) ⇒ a + b = b" adımında her iki taraf (a − b)'ye, yani 0'a bölünmüştür; bu geçersizdir. 0 · x = 0 · y'den x = y çıkmaz. Puanlama: hatalı adım 5, açıklama 5. {{neden: Sıfırla sadeleştirme yapılamayacağını genel biçimde belirt}}
> Bölme yapmadan önce bölenin sıfırdan farklı olduğu gösterilmelidir.

? klasik
"Herhangi 3 ardışık tam sayının çarpımı 6'ya bölünür" önermesini ispatlayınız.
= n(n + 1)(n + 2) için: ardışık iki sayıdan biri çift olduğundan çarpım 2'ye bölünür. n mod 3 için durum incelemesi: kalan 0 ise n, kalan 2 ise n + 1, kalan 1 ise n + 2, 3'e bölünür ⇒ çarpım 3'e bölünür. 2 ve 3 aralarında asal olduğundan çarpım 6'ya bölünür. ∎ Puanlama: 2'ye bölünme 3, 3'e bölünme (durumlar) 5, birleştirme 2.
> Kombinasyon açısından: n(n + 1)(n + 2)/6 = C(n + 2, 3) bir tam sayıdır.

? klasik
"x ve y gerçek sayılar ve x + y ≥ 2 ise x ≥ 1 veya y ≥ 1" önermesini karşıt tersle ispatlayınız.
= Karşıt ters: ¬(x ≥ 1 ∨ y ≥ 1) ≡ x < 1 ∧ y < 1 ⇒ x + y < 2 (yani ¬(x + y ≥ 2)). x < 1 ve y < 1'i toplarsak x + y < 2. ∎ Puanlama: karşıt tersin kurulması (De Morgan) 5, ispat 4, sonuç 1. {{neden: Sonucun değilini De Morgan kuralıyla aç ¦ Hipotezin değilini yazarak karşıt ters hedefini belirle ¦ Aynı yönlü eşitsizlikleri taraf tarafa topla}}
> "veya" içeren sonuçlarda karşıt ters çoğu zaman en kolay yoldur.

? klasik
Bir algoritmanın her zaman durduğunu (sonlu adımda bittiğini) ispatlamak için sık kullanılan "azalan nicelik" yöntemini Öklid algoritması (b ≠ 0 iken (a, b) → (b, a mod b)) üzerinden açıklayınız.
= Her adımda ikinci bileşen kesin olarak azalır: 0 ≤ a mod b < b. Doğal sayılarda sonsuz kesin azalan dizi olamaz (iyi sıralama ilkesi); dolayısıyla b sonlu adımda 0 olur ve algoritma durur. Bu, olmayana ergiyle de ifade edilebilir: algoritma durmasaydı sonsuz azalan bir doğal sayı dizisi olurdu — çelişki. Puanlama: azalan nicelik 4, iyi sıralama 4, sonuç 2.
> Program doğrulamada döngülerin sonlanması bu tür "varyant" niceliklerle ispatlanır.

## kolay

? klasik
"İki çift sayının çarpımı 4'e bölünür" önermesini doğrudan ispatla kanıtlayınız.
= a = 2k, b = 2m ⇒ a · b = 4km. km tam sayı olduğundan a · b, 4'ün katıdır. ∎ Puanlama: tanımlar 4, hesap 4, sonuç 2. {{neden: İki çift sayı için çift sayı tanımını yaz ¦ İki ifadeyi çarpıp tam sayıların kapalılığını kullan}}
> Farklı sayılar için farklı değişkenler (k, m) kullanılmalıdır.

## orta

? klasik
"Her asal sayı p > 3 için p² − 1, 3'e bölünür" önermesini durum incelemesiyle ispatlayınız.
= p > 3 asal olduğundan 3'e bölünmez: p = 3k + 1 veya p = 3k + 2. p = 3k + 1 ⇒ p² − 1 = 9k² + 6k = 3(3k² + 2k). p = 3k + 2 ⇒ p² − 1 = 9k² + 12k + 3 = 3(3k² + 4k + 1). Her iki durumda 3 | p² − 1. ∎ Puanlama: durumların belirlenmesi 3, iki durum 3+3, sonuç 1. {{neden: Bölme algoritmasıyla olası kalan durumlarını yaz ¦ İlk kalan durumunu seç ¦ Yerine koy, aç ve ortak çarpan parantezine al ¦ İkinci kalan durumunu seç ¦ Yerine koy, aç ve ortak çarpan parantezine al}}
> Örnek: p = 5 ⇒ 24, p = 7 ⇒ 48. {{neden: İlk örnek asal sayıyı seç ¦ İfadeyi değerlendir; sonraki asal örneğe geç ¦ Yeni asal için ifadeyi değerlendir}}

## zor

? klasik
"n bir tam sayı ve n² + 5 tek ise n çifttir" önermesini hem karşıt tersle hem olmayana ergiyle ispatlayınız; iki yöntemin farkını belirtiniz.
= Karşıt ters: n tek ⇒ n = 2k + 1 ⇒ n² + 5 = 4k² + 4k + 6 = 2(2k² + 2k + 3) çift, yani n² + 5 tek değil. ∎ Olmayana ergi: n² + 5 tek ve n tek olsun. Aynı hesapla n² + 5 çift çıkar; "n² + 5 tek" ile çelişki. ∎ Fark: karşıt terste ¬q'dan doğrudan ¬p hedeflenir; olmayana ergide p ∧ ¬q birlikte varsayılıp herhangi bir çelişki aranır. Puanlama: karşıt ters 4, olmayana ergi 4, fark 2. {{neden: Karşıt ters hipotezini varsay ¦ Tek sayı tanımını yaz}}
> Bu tür önermelerde iki ispat neredeyse aynı hesabı kullanır.
