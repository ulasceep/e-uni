# 1. Hafta: Önermeler Mantığı

## kolay

? coktan
Aşağıdakilerden hangisi bir önermedir?
* 2 + 3 = 7
- Saat kaç?
- Kapıyı kapat.
- x + 1 = 5
- Ne güzel bir gün!
> Önerme, doğru ya da yanlış olan bir bildirim cümlesidir; 2 + 3 = 7 yanlış bir önermedir.

? coktan
p → q önermesi hangi durumda yanlıştır?
- p yanlış, q doğru
* p doğru, q yanlış
- p yanlış, q yanlış
- p doğru, q doğru
- Hiçbir zaman
> Koşullu önerme yalnızca "doğru ⇒ yanlış" durumunda yanlıştır.

? coktan
p ∧ q hangi durumda doğrudur?
- En az biri doğruysa
- Tam olarak biri doğruysa
* İkisi de doğruysa
- İkisi de yanlışsa
- p doğruysa
> "Ve" bağlacı her iki önermenin de doğru olmasını ister.

? coktan
3 önerme içeren bir ifadenin doğruluk tablosunda kaç satır vardır?
- 3
- 6
- 9
* 8
- 16
> 2³ = 8. {{neden: Her önermenin iki değeri olduğundan satır sayısı üssel artar}}

? coktan
¬(p ∧ q) ifadesinin De Morgan kuralına göre denki hangisidir?
- ¬p ∧ ¬q
- p ∨ q
- ¬p ∧ q
- p ∧ ¬q
* ¬p ∨ ¬q
> "Ve"nin değili, değillerin "veya"sıdır.

? coktan
p ∨ ¬p ifadesi nedir?
* Totoloji
- Çelişki
- Olumsallık
- Önerme değildir
- p'ye denktir
> Her durumda doğrudur.

? dy
p yanlış olduğunda p → q önermesi q'nun değeri ne olursa olsun doğrudur.
= doğru
> Öncül yanlışsa koşullu önerme "boş yere doğru"dur.

? dy
p → q ile q → p mantıksal olarak denktir.
= yanlış
> q → p karşıt önermedir ve denk değildir (p doğru, q yanlış veya p yanlış, q doğru durumlarında farklılaşır).

? klasik
p ve q için ¬p, p ∧ q, p ∨ q, p → q ve p ↔ q önermelerinin doğruluk tablosunu kurunuz.
= Satırlar (p, q): (D, D): ¬p Y, ∧ D, ∨ D, → D, ↔ D. (D, Y): Y, Y, D, Y, Y. (Y, D): D, Y, D, D, Y. (Y, Y): D, Y, Y, D, D. Puanlama: her sütun 2.
> → yalnızca (D, Y) satırında yanlıştır.

? klasik
Aşağıdaki cümlelerin önerme olup olmadığını gerekçesiyle belirtiniz: (a) İstanbul Türkiye'nin başkentidir. (b) Lütfen sessiz olun. (c) 7 asal bir sayıdır. (d) x > 3. (e) Bu cümle yanlıştır.
= (a) Önerme (yanlış). (b) Değil (emir). (c) Önerme (doğru). (d) Değil; x bilinmeden doğruluk değeri yok (yüklemdir). (e) Değil; doğru dersek yanlış, yanlış dersek doğru olur (paradoks). Puanlama: her şık 2.
> Önerme kesin olarak doğru ya da yanlış olmalıdır.

? klasik
p: "Yağmur yağıyor", q: "Şemsiye alırım" olsun. Şu ifadeleri Türkçeye çeviriniz: (a) p → q (b) ¬p ∧ q (c) ¬q → ¬p (d) p ↔ q
= (a) Yağmur yağıyorsa şemsiye alırım. (b) Yağmur yağmıyor ve şemsiye alırım. (c) Şemsiye almıyorsam yağmur yağmıyordur. (d) Yağmur yağıyorsa ve ancak öyleyse şemsiye alırım (yağmur yağması şemsiye almamın gerek ve yeter koşuludur). Puanlama: her şık 2,5.
> (c), (a)'nın karşıt tersidir ve ona denktir.

? klasik
"Bir sayı 4'e bölünürse çifttir" önermesinin karşıtını, tersini ve karşıt tersini yazınız; her birinin doğru olup olmadığını belirtiniz.
= Karşıt (q → p): "Bir sayı çiftse 4'e bölünür" — yanlış (6). Ters (¬p → ¬q): "4'e bölünmüyorsa çift değildir" — yanlış (6). Karşıt ters (¬q → ¬p): "Çift değilse 4'e bölünmez" — doğru. Puanlama: üç önerme 2'şer, doğruluklar 4.
> Karşıt ters her zaman asıl önermeye denktir; karşıt ve ters birbirine denktir.

? klasik
p ∨ ¬p, p ∧ ¬p ve p → q ifadelerinin her birinin totoloji, çelişki veya olumsallık olduğunu doğruluk tablosuyla gösteriniz.
= p ∨ ¬p: p = D → D, p = Y → D ⇒ totoloji. p ∧ ¬p: her iki durumda Y ⇒ çelişki. p → q: (D, Y) satırında Y, diğerlerinde D ⇒ olumsallık. Puanlama: her ifade 3, tanımlar 1. {{neden: p'nin iki doğruluk değeri için ifadeyi dene ¦ Her satır doğru olduğundan totoloji; şimdi p ∧ ¬p'yi dene ¦ Her satır yanlış olduğundan çelişki; şimdi p → q'yu incele ¦ Hem doğru hem yanlış satır olduğundan olumsallık}}
> Totoloji tüm satırlarda doğru, çelişki tüm satırlarda yanlıştır.

? klasik
p → q ≡ ¬p ∨ q denkliğini doğruluk tablosuyla gösteriniz.
= (D, D): p → q = D, ¬p ∨ q = Y ∨ D = D. (D, Y): Y, Y ∨ Y = Y. (Y, D): D, D ∨ D = D. (Y, Y): D, D ∨ Y = D. Son sütunlar aynı ⇒ denk. Puanlama: tablo 8, sonuç 2. {{neden: Tüm doğruluk değeri çiftleri için iki ifadeyi karşılaştır ¦ Doğruluk tabloları özdeş olduğundan mantıksal denklik kurulur}}
> Bu denklik, koşullu önermeleri sadeleştirmede en çok kullanılan kuraldır.

## orta

? coktan
p → q'nun karşıt tersi (contrapositive) hangisidir?
- q → p
* ¬q → ¬p
- ¬p → ¬q
- ¬q → p
- p → ¬q
> Karşıt ters asıl önermeye denktir.

? coktan
¬(p → q) ifadesinin denki hangisidir?
- ¬p → ¬q
- ¬p ∨ q
* p ∧ ¬q
- ¬p ∧ q
- p ∨ ¬q
> ¬(¬p ∨ q) ≡ p ∧ ¬q.

? coktan
(p ∨ q) ∧ ¬r ifadesi kaç satırda doğrudur (p, q, r)?
- 1
- 2
- 4
* 3
- 6
> r yanlış olmalı (4 satır) ve p ∨ q doğru olmalı (bunların 3'ü).

? coktan
[p ∧ (p → q)] → q ifadesi nedir?
- Çelişki
- Olumsallık
- p'ye denk
- q'ya denk
* Totoloji (modus ponens)
> p ve "p ise q" doğruysa q da doğrudur.

? coktan
p ⊕ q (özel veya) hangi durumda doğrudur?
* Tam olarak biri doğruysa
- İkisi de doğruysa
- İkisi de yanlışsa
- En az biri doğruysa
- Hiçbir zaman
> XOR, değerler farklıysa doğrudur.

? coktan
p ∨ (p ∧ q) ifadesi neye denktir?
- q
* p
- p ∧ q
- p ∨ q
- D (doğru)
> Yutma kuralı.

? dy
(p → q) → r ile p → (q → r) mantıksal olarak denktir.
= yanlış
> "→" birleşme özelliğine sahip değildir; örneğin p = q = r = Y için birincisi Y, ikincisi D'dir.

? dy
p → (q → r) ≡ (p ∧ q) → r denkliği doğrudur.
= doğru
> İhraç (exportation) kuralıdır.

? klasik
De Morgan kurallarını yazınız ve ¬(p ∨ q) ≡ ¬p ∧ ¬q kuralını doğruluk tablosuyla kanıtlayınız.
= ¬(p ∧ q) ≡ ¬p ∨ ¬q ve ¬(p ∨ q) ≡ ¬p ∧ ¬q. Tablo: (D, D): ¬(D) = Y, Y ∧ Y = Y. (D, Y): Y, Y ∧ D = Y. (Y, D): Y, D ∧ Y = Y. (Y, Y): ¬(Y) = D, D ∧ D = D. Sütunlar aynı. Puanlama: kurallar 2, tablo 7, sonuç 1. {{neden: De Morgan kurallarını yaz ¦ Her doğruluk çiftinde sol ve sağ tarafı karşılaştır}}
> Programlamada !(a || b) ≡ !a && !b olarak sık kullanılır.

? klasik
¬(p ∨ (¬p ∧ q)) ifadesini mantıksal denklik kurallarıyla sadeleştiriniz; her adımda kullandığınız kuralı belirtiniz.
= ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬(¬p ∧ q) (De Morgan) ≡ ¬p ∧ (p ∨ ¬q) (De Morgan + çift değil) ≡ (¬p ∧ p) ∨ (¬p ∧ ¬q) (dağılma) ≡ Y ∨ (¬p ∧ ¬q) (çelişki) ≡ ¬p ∧ ¬q (etkisizlik). Puanlama: her adım 2.
> Sonuç tabloyla da doğrulanabilir.

? klasik
(p → q) ∧ (q → r) → (p → r) ifadesinin totoloji olduğunu (geçişme / hipotetik kıyas) doğruluk tablosuyla veya akıl yürütmeyle gösteriniz.
= Akıl yürütme: ifade ancak öncül doğru ve sonuç (p → r) yanlışsa yanlış olabilir; p → r yanlışsa p = D, r = Y. O zaman q → r'nin doğru olması için q = Y olmalı; ama p → q = D → Y = Y olur ve öncül yanlışlanır. Çelişki ⇒ ifade hiçbir zaman yanlış değildir ⇒ totoloji. (8 satırlık tablo da aynı sonucu verir.) Puanlama: yöntem 4, gerekçe 5, sonuç 1. {{neden: p ve q değerlerini p → q'da yerine koy ¦ Öncülün hem doğru hem yanlış olması çelişki doğurur ¦ Yanlışlama varsayımı çeliştiğinden ifade daima doğrudur ¦ Her durumda doğru olan önerme totolojidir}}
> Yanlış olabileceği tek durumu arayıp çelişki bulmak, büyük tablolardan daha hızlıdır.

? klasik
(p → q) ∧ ¬q → ¬p (modus tollens) ifadesinin totoloji, (p → q) ∧ q → p ifadesinin ise totoloji olmadığını gösteriniz.
= Modus tollens: yanlış olabilmesi için ¬p = Y (p = D) ve öncül D olmalı; ¬q = D ⇒ q = Y; p → q = D → Y = Y, öncül yanlışlanır ⇒ totoloji. İkinci ifade: p = Y, q = D için öncül (D ∧ D) = D, sonuç p = Y ⇒ ifade yanlış ⇒ totoloji değildir ("sonucu doğrulama" safsatası). Puanlama: modus tollens 5, karşı örnek 5. {{neden: Öncülün doğru olması için ¬q doğru seçilir ¦ Değili doğru olan önermenin kendisi yanlıştır ¦ p ve q değerlerini koşul önermesinde yerine koy ¦ Yanlışlama varsayımı çeliştiğinden ifade totolojidir ¦ İfadeyi yanlış kılan bir karşı örnek seç ¦ Doğru öncülden yanlış sonuç çıktığından koşul yanlıştır ¦ Tek bir yanlış satır totoloji olmasını engeller}}
> "Yağmur yağarsa yol ıslanır; yol ıslak ⇒ yağmur yağdı" geçersiz bir çıkarımdır.

? klasik
p ↔ q ≡ (p → q) ∧ (q → p) denkliğini doğruluk tablosuyla gösteriniz ve "ancak ve ancak" ifadesinin anlamını açıklayınız.
= (D, D): D, D ∧ D = D. (D, Y): Y, Y ∧ D = Y. (Y, D): Y, D ∧ Y = Y. (Y, Y): D, D ∧ D = D. Sütunlar aynı. "p ancak ve ancak q": p, q için hem gerek hem yeter koşuldur; ikisi her zaman aynı doğruluk değerini alır. Puanlama: tablo 7, açıklama 3.
> Matematikte tanımlar genellikle "ancak ve ancak" biçimindedir.

## zor

? coktan
4 önermeli bir ifadenin doğruluk tablosunda kaç satır vardır?
- 8
- 4
* 16
- 32
- 12
> 2⁴ = 16. {{neden: Her önerme için iki olasılık olduğundan üssel çarpım kuralını uygula}}

? coktan
İki önermeli (p, q) birbirinden farklı kaç Boole fonksiyonu (doğruluk tablosu son sütunu) vardır?
- 4
- 8
- 2
* 16
- 32
> 4 satırın her biri D veya Y: 2⁴ = 16.

? coktan
Aşağıdakilerden hangisi bir totoloji DEĞİLDİR?
- (p ∧ q) → p
- p → (p ∨ q)
- [(p ∨ q) ∧ ¬p] → q
- (p → q) ↔ (¬q → ¬p)
* (p → q) → (q → p)
> p = Y, q = D için (D) → (Y) = Y.

? coktan
C dilinde `!(a > 0 && b > 0)` ifadesinin De Morgan ile denki hangisidir?
* a <= 0 || b <= 0
- a <= 0 && b <= 0
- a < 0 || b < 0
- !(a > 0) && b > 0
- a > 0 || b > 0
> ¬(P ∧ Q) ≡ ¬P ∨ ¬Q ve ¬(a > 0) ≡ a ≤ 0.

? coktan
p: "Sınavı geçtim", q: "Ödevi yaptım" olsun. "Ödevi yapmadıysam sınavı geçemem" cümlesinin sembolik gösterimi hangisidir?
- p → q
* ¬q → ¬p
- q → p
- ¬p → ¬q
- p ∧ ¬q
> "Ödevi yapmamak ⇒ sınavı geçmemek". (Bu, p → q'nun karşıt tersidir.)

? coktan
"p yalnızca q ise" (p only if q) ifadesinin sembolik karşılığı nedir?
- q → p
- p ↔ q
* p → q
- ¬p → q
- p ∧ q
> "Yalnızca … ise" gerek koşulu belirtir: p doğruysa q mutlaka doğrudur.

? dy
Bir ifadenin denkliğini kanıtlamak için doğruluk tablosu yerine denklik kurallarıyla adım adım dönüşüm yapılabilir.
= doğru
> Özellikle çok değişkenli ifadelerde (2ⁿ satır) bu yöntem daha pratiktir.

? klasik
¬[(p → q) ∧ (p → ¬q)] ifadesinin p'ye denk olduğunu denklik kurallarıyla gösteriniz.
= (p → q) ∧ (p → ¬q) ≡ (¬p ∨ q) ∧ (¬p ∨ ¬q) ≡ ¬p ∨ (q ∧ ¬q) (dağılma) ≡ ¬p ∨ Y ≡ ¬p. Değili: ¬(¬p) ≡ p. Puanlama: koşullu dönüşümü 3, dağılma 3, sadeleştirme 2, sonuç 2.
> Anlamı: "p ise q ve p ise q değil" ancak p yanlışsa mümkündür.

? klasik
"Hava güzelse ve izinliysem pikniğe giderim. Pikniğe gitmedim. Hava güzeldi." öncüllerinden "İzinli değildim" sonucunun geçerli olup olmadığını sembolik olarak inceleyiniz.
= p: hava güzel, q: izinliyim, r: pikniğe giderim. Öncüller (p ∧ q) → r, ¬r, p. Modus tollens: ¬r ve (p ∧ q) → r ⇒ ¬(p ∧ q) ≡ ¬p ∨ ¬q. p doğru olduğundan ¬q. Sonuç "izinli değildim" geçerlidir. Puanlama: sembolleştirme 3, modus tollens 3, ayrık kıyas 3, sonuç 1.
> Geçerli çıkarım: öncüller doğruysa sonuç kesinlikle doğrudur.

? klasik
Yalnızca ¬ ve ∨ bağlaçlarını kullanarak p ∧ q, p → q ve p ↔ q ifadelerini yazınız. Bu durumun ne anlama geldiğini açıklayınız.
= p ∧ q ≡ ¬(¬p ∨ ¬q). p → q ≡ ¬p ∨ q. p ↔ q ≡ (p → q) ∧ (q → p) ≡ ¬(¬(¬p ∨ q) ∨ ¬(¬q ∨ p)). {¬, ∨} bağlaç kümesi işlevsel olarak tamdır: her mantık ifadesi yalnızca bu iki bağlaçla yazılabilir. Puanlama: üç ifade 2'şer, açıklama 4.
> NAND veya NOR tek başına da tamdır; bu, Sayısal Tasarım dersinde NAND ile tüm devrelerin kurulabilmesinin temelidir.

? klasik
(p ∧ q) → (p ∨ q) ifadesinin totoloji olduğunu denklik kurallarıyla gösteriniz.
= (p ∧ q) → (p ∨ q) ≡ ¬(p ∧ q) ∨ (p ∨ q) ≡ (¬p ∨ ¬q) ∨ (p ∨ q) (De Morgan) ≡ (¬p ∨ p) ∨ (¬q ∨ q) (değişme, birleşme) ≡ D ∨ D ≡ D. Puanlama: koşullu dönüşüm 2, De Morgan 2, yeniden düzenleme 3, sonuç 3.
> Doğruluk tablosuyla da tüm satırların D olduğu görülür.

? klasik
p, q, r için (p ∨ q) → r ifadesinin doğruluk tablosunu kurup kaç satırda yanlış olduğunu bulunuz.
= Yanlış olması için p ∨ q = D ve r = Y olmalı. r = Y olan 4 satırdan p ∨ q'nun doğru olduğu 3 satır: (D, D, Y), (D, Y, Y), (Y, D, Y). Toplam 3 satırda yanlış, 5 satırda doğru. Puanlama: tablo 6, sayım 4. {{neden: Koşul önermesinin tek yanlış olduğu durumu yaz ¦ p veya q'dan en az birinin doğru olduğu satırları seç}}
> Koşullu ifadenin yanlış olduğu satırları bulmak, tüm tabloyu kurmaktan hızlıdır.

? klasik
Bir programda `if (!(x < 0 || x > 100))` koşulu yazılmıştır. De Morgan kuralıyla daha okunaklı hâle getiriniz ve koşulun matematiksel anlamını belirtiniz.
= ¬(x < 0 ∨ x > 100) ≡ ¬(x < 0) ∧ ¬(x > 100) ≡ (x ≥ 0) ∧ (x ≤ 100). C: if (x >= 0 && x <= 100). Anlamı: x, [0, 100] kapalı aralığındadır. Puanlama: De Morgan 4, karşılaştırmaların değili 3, anlam 3.
> Olumsuzlamaları içeri dağıtmak kodun okunurluğunu artırır.

## kolay

? klasik
p: "Bugün pazartesi", q: "Ders var" olsun. Aşağıdaki Türkçe cümleleri sembolik olarak yazınız: (a) Bugün pazartesi ve ders var. (b) Bugün pazartesi değilse ders yoktur. (c) Ya bugün pazartesi ya da ders var (ikisi birden değil). (d) Ders var ancak ve ancak bugün pazartesi.
= (a) p ∧ q (b) ¬p → ¬q (c) p ⊕ q (d) q ↔ p. Puanlama: her şık 2,5.
> "Ya … ya da" genellikle özel veya (⊕) anlamında kullanılır.

## orta

? klasik
p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) dağılma kuralını 8 satırlık doğruluk tablosuyla doğrulayınız (yalnızca iki tarafın sonuç sütunlarını yazmanız yeterlidir).
= Satırlar (p, q, r) sırasıyla DDD, DDY, DYD, DYY, YDD, YDY, YYD, YYY: sol taraf D, D, D, Y, Y, Y, Y, Y; sağ taraf D, D, D, Y, Y, Y, Y, Y. Sütunlar aynı ⇒ denk. Puanlama: satırlar 8, sonuç 2.
> p yanlış olduğunda iki taraf da yanlıştır; p doğruysa iki taraf da q ∨ r'ye eşittir.

? klasik
(p → q) ∧ (p → r) ≡ p → (q ∧ r) denkliğini denklik kurallarıyla kanıtlayınız.
= (p → q) ∧ (p → r) ≡ (¬p ∨ q) ∧ (¬p ∨ r) (koşullu) ≡ ¬p ∨ (q ∧ r) (dağılma) ≡ p → (q ∧ r) (koşullu). Puanlama: her adım 3, sonuç 1.
> "p ise q ve p ise r" ile "p ise hem q hem r" aynı şeyi söyler.
