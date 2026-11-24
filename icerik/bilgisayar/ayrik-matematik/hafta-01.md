# 1. Hafta: Önermeler Mantığı

## kolay

? coktan
Aşağıdakilerden hangisi bir önermedir?
- x + 2 = 5
* 7 bir asal sayıdır.
- Kapıyı kapat.
- Bugün hava nasıl?
- Bu cümle yanlıştır.
> Önerme doğru ya da yanlış kesin bir değeri olan ifadedir; x + 2 = 5 değişkene bağlıdır, emir ve soru cümleleri önerme değildir.

? coktan
p doğru, q yanlış ise p ∧ q nun doğruluk değeri nedir?
- Doğru
* Yanlış
- Belirsiz
- p ye bağlıdır
- q ya bağlıdır
> "Ve" bağlacı ancak iki önerme de doğruysa doğrudur.

? coktan
p doğru, q yanlış ise p ∨ q nun doğruluk değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- q ya bağlıdır
- Hiçbiri
> "Veya" bağlacı önermelerden en az biri doğruysa doğrudur.

? coktan
p → q koşullu önermesi hangi durumda yanlıştır?
- p yanlış, q doğru
- p yanlış, q yanlış
* p doğru, q yanlış
- p doğru, q doğru
- Hiçbir durumda
> "p ise q" yalnızca hipotez doğru, sonuç yanlışken yanlıştır.

? coktan
3 farklı önerme değişkeni içeren bir bileşik önermenin doğruluk tablosunda kaç satır vardır?
- 3
- 6
* 8
- 9
- 16
> Her değişken 2 değer alır: 2³ = 8.

? dy
p ↔ q önermesi, p ve q aynı doğruluk değerine sahipse doğrudur.
= doğru
> "Ancak ve ancak" bağlacı iki önerme denkken doğrudur.

? dy
p ∨ ¬p bir çelişkidir.
= yanlış
> p ∨ ¬p her durumda doğrudur; bu bir totolojidir. p ∧ ¬p ise çelişkidir.

? klasik
(p → q) ∧ p önermesinin doğruluk tablosunu oluşturunuz.
= p q | p → q | (p → q) ∧ p: D D | D | D; D Y | Y | Y; Y D | D | Y; Y Y | D | Y. Puanlama: 4 satır doğru (her biri 2), sütun düzeni (2).
> Tablo yalnızca p ve q doğruyken doğru verir; bu modus ponens çıkarımının temelidir.

## orta

? coktan
p: "Yağmur yağıyor", q: "Yer ıslak" ise "Yağmur yağıyorsa yer ıslaktır" önermesinin devriği (converse) nedir?
- Yağmur yağmıyorsa yer ıslak değildir.
* Yer ıslaksa yağmur yağıyordur.
- Yer ıslak değilse yağmur yağmıyordur.
- Yağmur yağıyor ve yer ıslak değildir.
- Yer ıslak ve yağmur yağıyor.
> p → q nun devriği q → p dir.

? coktan
¬(p ∧ q) ifadesinin denki hangisidir?
- ¬p ∧ ¬q
* ¬p ∨ ¬q
- p ∨ q
- ¬p ∧ q
- p → q
> De Morgan kuralı.

? coktan
p → q ifadesine denk olan hangisidir?
- q → p
- ¬p → ¬q
* ¬p ∨ q
- p ∧ ¬q
- p ∨ q
> p → q yalnızca p ∧ ¬q iken yanlış; bunun olumsuzu ¬p ∨ q dur.

? coktan
Aşağıdakilerden hangisi bir totolojidir?
- p → ¬p
* (p ∧ q) → p
- p ∧ ¬p
- p → (p ∧ q)
- (p ∨ q) → p
> p ∧ q doğruysa p mutlaka doğrudur; sonuç asla yanlış olmaz.

? coktan
p ⊕ q (dışlayan veya) hangi durumda doğrudur?
- İkisi de doğruysa
- İkisi de yanlışsa
* Tam olarak biri doğruysa
- p doğruysa
- Her zaman
> XOR, değerler farklıyken doğrudur.

? dy
Bir koşullu önerme ile karşıt tersi (contrapositive) mantıksal olarak denktir.
= doğru
> p → q ≡ ¬q → ¬p.

? dy
Bir koşullu önerme ile devriği her zaman denktir.
= yanlış
> p → q ile q → p denk değildir; örneğin p yanlış, q doğruysa ilki doğru, ikincisi yanlıştır.

? klasik
(p → q) ∧ (q → r) → (p → r) önermesinin totoloji olduğunu doğruluk tablosuyla veya mantıksal akıl yürütmeyle gösteriniz.
= Akıl yürütme: Önerme yalnızca hipotez doğru, sonuç yanlışken yanlış olabilir. Sonuç p → r yanlışsa p doğru, r yanlıştır. Hipotezin doğru olması için p → q doğru olmalı; p doğru olduğundan q doğrudur. Sonra q → r doğru olmalı; q doğru olduğundan r doğru olmalıdır. Bu r nin yanlış olmasıyla çelişir. Dolayısıyla önerme hiçbir zaman yanlış olamaz: totolojidir. (8 satırlık doğruluk tablosu da tam puan alır.) Puanlama: yöntem (3), çelişkiye/tüm satırlara doğru ulaşma (5), sonuç (2).
> Bu totoloji "hipotetik kıyas" (geçişme) çıkarım kuralının temelidir.

## zor

? coktan
p ↔ q ifadesine denk olan hangisidir?
- (p ∧ q) ∨ ¬p
* (p ∧ q) ∨ (¬p ∧ ¬q)
- (p ∨ q) ∧ ¬p
- p ⊕ q
- (p → q) ∨ (q → p)
> İki önerme ya birlikte doğru ya da birlikte yanlıştır.

? coktan
Yalnızca ¬ ve ∧ bağlaçları kullanılarak p ∨ q nasıl yazılır?
- ¬p ∧ ¬q
* ¬(¬p ∧ ¬q)
- ¬(p ∧ q)
- ¬p ∧ q
- p ∧ ¬q
> De Morgan: p ∨ q ≡ ¬(¬p ∧ ¬q).

? coktan
n önerme değişkeniyle kaç farklı doğruluk tablosu (mantıksal fonksiyon) tanımlanabilir?
- 2ⁿ
- n²
* 2^(2ⁿ)
- n!
- 2n
> Tablonun 2ⁿ satırının her biri bağımsız olarak D veya Y olabilir.

? coktan
p → (q → r) ifadesine denk olan hangisidir?
- (p → q) → r
* (p ∧ q) → r
- (p ∨ q) → r
- p → (q ∧ r)
- (q → p) → r
> p → (q → r) ≡ ¬p ∨ ¬q ∨ r ≡ ¬(p ∧ q) ∨ r ≡ (p ∧ q) → r.

? coktan
NAND (↑) bağlacı tek başına hangi özelliğe sahiptir?
- Yalnızca ∧ ifade edebilir
* Fonksiyonel olarak tamdır; her mantıksal ifade yalnızca NAND ile yazılabilir
- Yalnızca ¬ ifade edebilir
- Totolojileri ifade edemez
- XOR ile aynıdır
> Örneğin ¬p ≡ p ↑ p ve p ∧ q ≡ (p ↑ q) ↑ (p ↑ q).

? dy
(p → q) → r ile p → (q → r) ifadeleri mantıksal olarak denktir.
= yanlış
> Karşı örnek: p, q, r hepsi yanlış. (p → q) doğru olduğundan (p → q) → r yanlış; p yanlış olduğundan p → (q → r) doğrudur.

? dy
¬(p ↔ q) ifadesi p ⊕ q ya denktir.
= doğru
> İki önerme farklı değerdeyken her ikisi de doğrudur.

? klasik
"Ali sınava çalışırsa geçer. Ali sınavı geçmedi." öncüllerinden hangi sonuç çıkarılır? Kullandığınız çıkarım kuralını adlandırınız ve sembolik olarak gösteriniz.
= p: Ali sınava çalışır, q: Ali sınavı geçer. Öncüller: p → q, ¬q. Sonuç: ¬p (Ali sınava çalışmadı). Kural: Modus tollens: ((p → q) ∧ ¬q) → ¬p bir totolojidir. Puanlama: önermelerin sembolleştirilmesi (3), doğru sonuç (4), kuralın adı ve sembolik gösterimi (3).
> "Ali geçmediyse çalışmamıştır" sonucu karşıt ters ile de elde edilir; "Ali çalışmadıysa geçmez" ise geçersiz bir çıkarımdır.
