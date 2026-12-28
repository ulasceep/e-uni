# 4. Hafta: Girdi-Çıktı ve String Biçimlendirme

## kolay

? coktan
Kullanıcıdan klavyeyle veri almak için kullanılan Python fonksiyonu hangisidir?
- scanf
- read
- get
- print
* input
> input kullanıcının yazdığı satırı döndürür.

? coktan
`input()` fonksiyonu kullanıcı 25 yazdığında hangi tipte değer döndürür?
* str
- int
- float
- bool
- Kullanıcının yazdığına göre değişir
> input her zaman metin (str) döndürür: "25".

? coktan
Kullanıcıdan tam sayı almak için doğru ifade hangisidir?
- n = input(int)
* n = int(input())
- n = input().int()
- int n = input()
- n = integer(input())
> Önce metin okunur, sonra int() ile tam sayıya çevrilir.

? coktan
`print(f"[{3.14159:.2f}]")` deyiminin çıktısı nedir?
- [3.14159]
- [3.1]
* [3.14]
- [3.15]
- [3]
> .2f iki ondalık basamağa yuvarlar.

? coktan
`ad = "Ali"; yas = 20; print(f"{ad} {yas + 1}")` çıktısı nedir?
- {ad} {yas + 1}
- Ali 20+1
- Ali 201
* Ali 21
- Hata
> f-string içindeki ifadeler hesaplanıp yerine yazılır.

? coktan
`print("a", "b", sep="")` deyiminin çıktısı nedir?
- a b
- a,b
- "a""b"
- a-b
* ab
> sep boş olduğu için değerler bitişik yazılır.

? dy
Kullanıcı 5 ve 3 girdiğinde `a = input(); b = input(); print(a + b)` kodu 8 yazar.
= yanlış
> İki değer de str olduğu için birleştirilir: 53.

? dy
f-string'lerde süslü parantez içine yalnızca değişken adı değil, ifade de yazılabilir.
= doğru
> Örneğin f"{x * 2}" veya f"{len(ad)}".

? klasik
Kullanıcıdan iki tam sayı alıp toplamlarını, farklarını ve çarpımlarını yazdıran Python programını yazınız.
=
```python
a = int(input("Birinci sayi: "))
b = int(input("Ikinci sayi: "))
print("Toplam:", a + b)
print("Fark:", a - b)
print("Carpim:", a * b)
```
Puanlama: int(input()) 4, işlemler 3, çıktı 3.
> int() dönüşümü yapılmazsa + metinleri birleştirir, - ise TypeError verir.

? klasik
Kullanıcı adını isteyip "Merhaba, <ad>! Hoş geldin." mesajını f-string ile yazdıran programı yazınız. Aynı mesajı + ile birleştirerek de yazınız.
=
```python
ad = input("Adınız: ")
print(f"Merhaba, {ad}! Hoş geldin.")
print("Merhaba, " + ad + "! Hoş geldin.")
```
Puanlama: input 2, f-string 4, + ile birleştirme 4.
> f-string daha okunaklıdır ve sayılarla birlikte str() dönüşümü gerektirmez.

? klasik
Aşağıdaki f-string'lerin çıktılarını köşeli parantezlerle birlikte yazınız: f"[{42:5d}]", f"[{42:<5d}]", f"[{42:05d}]"
= `[   42]` (3 boşluk + 42, sağa hizalı) / `[42   ]` (sola hizalı) / [00042] (sıfırla doldurulmuş). Puanlama: her biri 3, açıklama 1.
> Genişlik en az karakter sayısını belirtir.

? klasik
Kullanıcıdan dairenin yarıçapını (ondalıklı) alıp alanını iki ondalık basamakla yazdıran programı yazınız.
=
```python
r = float(input("Yaricap: "))
alan = 3.14159 * r ** 2
print(f"Alan: {alan:.2f}")
```
Puanlama: float(input()) 4, formül 3, biçimli çıktı 3.
> int(input()) kullanılırsa 2.5 gibi ondalıklı girişlerde ValueError oluşur.

? klasik
input fonksiyonunun neden her zaman str döndürdüğünü ve bunun programcıya getirdiği sorumluluğu açıklayınız. Bir örnekle gösteriniz.
= Klavyeden girilen her şey karakterlerden oluşan bir metindir; Python kullanıcının ne amaçladığını bilemez. Bu yüzden programcı gerekirse int() veya float() ile dönüştürmelidir. Örnek: yas = input() ile yas + 1 → TypeError; doğrusu yas = int(input()). Puanlama: neden 4, sorumluluk 3, örnek 3.
> Dönüşüm sırasında geçersiz giriş ValueError'a yol açar.

? klasik
Kullanıcıdan Celsius sıcaklığı alıp Fahrenheit karşılığını bir ondalık basamakla yazdıran programı yazınız. 36.6 girilirse çıktı ne olur?
=
```python
c = float(input())
f = c * 9 / 5 + 32
print(f"{f:.1f} F")
```
36.6 için 97.88 → 97.9 F. Puanlama: okuma 3, formül 4, çıktı 3.
> f-string içinde değişken adı olarak f kullanılabilir; f"..." öneki ile karışmaz ama okunurluk için farklı ad seçmek daha iyidir.

## orta

? coktan
`print(f"[{3.14159:8.3f}]")` çıktısı nedir?
* `[   3.142]`
- `[3.142]`
- `[3.14159 ]`
- `[3.142   ]`
- `[00003.142]`
> Toplam 8 karakter: "3.142" 5 karakter, önüne 3 boşluk.

? coktan
`print(f"[{'ab':>5}]", f"[{'ab':^6}]")` çıktısı nedir?
- `[ab   ] [  ab  ]`
* `[   ab] [  ab  ]`
- `[   ab] [ab    ]`
- `[ab] [ab]`
- `[  ab ] [   ab ]`
> > sağa hizalar, ^ ortalar.

? coktan
Kullanıcının bir satıra "3 7" yazdığı durumda iki tam sayıyı okuyan doğru ifade hangisidir?
- a, b = int(input())
- a, b = input().split(int)
* a, b = map(int, input().split())
- a = b = int(input())
- a, b = int(input().split())
> split() metni böler, map(int, …) her parçayı int'e çevirir.

? coktan
`print("1", "2", "3", sep=", ", end=".\n")` çıktısı nedir?
- 1 2 3
- 1,2,3.
- 1, 2, 3
* 1, 2, 3.
- "1", "2", "3".
> Değerler ", " ile ayrılır, sonuna "." ve yeni satır eklenir.

? coktan
`print(f"[{12345:3d}]")` çıktısı nedir?
- `[123]`
- `[345]`
- `[  12345]`
- `ValueError`
* `[12345]`
> Genişlik en az değerdir; sayı kesilmez.

? coktan
`print(f"{9:02d}:{5:02d}")` çıktısı nedir?
* 09:05
- 9:5
- 92:52
- 09:5
- 9:05
> 02d iki basamak, eksikse başa 0.

? dy
Kullanıcı "abc" yazdığında int(input()) ifadesi ValueError hatasına yol açar.
= doğru
> "abc" bir tam sayıya dönüştürülemez.

? dy
f"{42:<5d}" ifadesi sayıyı 5 karakterlik alanda sağa hizalar.
= yanlış
> < sola hizalar: `"42   "`.

? klasik
Aşağıdaki f-string'lerin çıktılarını yazınız: f"[{2.567:.2f}]", f"[{-1.5:6.2f}]", f"[{5:+d}]", f"[{'merhaba':.2}]", f"[{'ab':>5}]"
= [2.57] / [ -1.50] / [+5] / [me] / `[   ab]`. Puanlama: her biri 2.
> Metinlerde .2 en fazla 2 karakter alır.

? klasik
Kullanıcıdan tek satırda boşlukla ayrılmış üç not alıp ortalamasını iki ondalıkla yazdıran programı yazınız.
=
```python
n1, n2, n3 = map(float, input().split())
print(f"Ortalama: {(n1 + n2 + n3) / 3:.2f}")
```
"70 85 90" için 81.67. Puanlama: split ve map 4, hesap 3, biçimli çıktı 3.
> Girilen değer sayısı üç değilse ValueError oluşur.

? klasik
Üç dersin adını ve notunu aşağıdaki gibi hizalı bir tablo hâlinde f-string ile yazdıran kodu yazınız (ad 10 karakter sola, not 6 karakter sağa ve bir ondalıkla).
```
Ders         Not
Fizik       87.5
Kimya       92.0
Matematik   78.3
```
=
```python
print(f"{'Ders':<10}{'Not':>6}")
print(f"{'Fizik':<10}{87.5:>6.1f}")
print(f"{'Kimya':<10}{92.0:>6.1f}")
print(f"{'Matematik':<10}{78.3:>6.1f}")
```
Puanlama: başlık 2, :<10 3, :>6.1f 3, satırlar 2.
> Genişlik belirteçleri, değerlerin uzunluğu farklı olsa da sütunları hizalı tutar.

? klasik
Kullanıcıdan saati "SS:DD" biçiminde (ör. 09:05) alıp gece yarısından beri geçen dakikayı ve saati tekrar iki basamaklı biçimde yazdıran programı yazınız.
=
```python
s, d = map(int, input().split(":"))
print("Toplam dakika:", s * 60 + d)
print(f"{s:02d}:{d:02d}")
```
09:05 → 545 ve 09:05. Puanlama: split(":") 4, hesap 2, :02d 4.
> split'e ayırıcı karakter verilebilir.

? klasik
Bir ürünün birim fiyatını ve adedini kullanıcıdan alıp tutar, %20 KDV ve toplamı iki ondalıkla ve "TL" birimiyle yazan programı yazınız. 12.50 ve 3 için çıktıyı veriniz.
=
```python
fiyat = float(input())
adet = int(input())
tutar = fiyat * adet
print(f"Tutar: {tutar:.2f} TL")
print(f"KDV: {tutar * 0.2:.2f} TL")
print(f"Toplam: {tutar * 1.2:.2f} TL")
```
Çıktı: 37.50, 7.50, 45.00 TL. Puanlama: dönüşümler 3, hesaplar 4, biçim 3.
> Fiyat float, adet int olarak okunur.

? klasik
Aşağıdaki f-string'lerin çıktılarını yazınız: f"{255:x}", f"{255:b}", f"{8:o}", f"{0.256:.1%}", f"{1234567.891:,.2f}"
= ff / 11111111 / 10 / 25.6% / 1,234,567.89. Puanlama: her biri 2.
> % biçimi değeri 100 ile çarpıp yüzde işareti ekler.

## zor

? coktan
Kullanıcı sırasıyla "5" ve "3" girdiğinde aşağıdaki kodun çıktısı nedir?
```python
a = input()
b = input()
print(a * 2, int(a) * int(b))
```
- 10 15
* 55 15
- 55 53
- 10 53
- TypeError
> a str olduğu için a * 2 = "55"; int'e çevrilenlerin çarpımı 15.

? coktan
Kullanıcı "4" girdiğinde `x = input(); print(x + 1)` ne yapar?
- 5 yazar
- 41 yazar
* TypeError verir
- ValueError verir
- 4 yazar
> str ile int toplanamaz: can only concatenate str (not "int") to str.

? coktan
`x = 5; print(f"{x=}")` çıktısı nedir?
- 5
- {x=}
- x = 5
* x=5
- SyntaxError
> Python 3.8+ ile gelen = belirteci adı ve değeri birlikte yazar.

? coktan
`print(f"{2.5:.0f}", f"{7/3:.3f}")` çıktısı nedir?
- 3 2.333
- 2.5 2.333
- 3 2.334
- 2 2.33
* 2 2.333
> Python yarımları çift sayıya yuvarlar (2); 7/3 = 2.3333… → 2.333.

? coktan
`print(len(f"{3.0:8.2f}"))` çıktısı nedir?
* 8
- 4
- 3
- 6
- 10
> Alan genişliği 8 karakterdir: `"    3.00"`.

? coktan
Aşağıdakilerden hangisi "Ali 20" çıktısını vermez (ad = "Ali", yas = 20)?
- print(f"{ad} {yas}")
* print(ad + " " + yas)
- print("{} {}".format(ad, yas))
- print("%s %d" % (ad, yas))
- print(ad, yas)
> str ile int + ile birleştirilemez; TypeError verir.

? dy
`a, b = map(int, input().split())` satırında kullanıcı üç sayı girerse ValueError oluşur.
= doğru
> Açılacak değer sayısı (3) değişken sayısıyla (2) uyuşmaz: too many values to unpack.

? klasik
Aşağıdaki programdaki hataları bulup düzeltiniz.
```python
yas = input("Yasiniz: ")
print("Gelecek yil " + yas + 1 + " yasinda olacaksiniz")
boy = int(input("Boyunuz (m): "))
print(f"Boy: {boy:.2}")
```
= 1) yas str'dir; yas + 1 TypeError verir: yas = int(input(...)). 2) Metin birleştirmede int kullanılamaz: str(yas + 1) veya f-string. 3) Boy 1.75 gibi ondalıklı girilir; int() ValueError verir: float(input(...)). 4) Biçim belirteci :.2f olmalıdır (iki ondalık). Düzeltilmiş: print(f"Gelecek yil {yas + 1} yasinda olacaksiniz"); print(f"Boy: {boy:.2f}"). Puanlama: her hata 2, düzeltilmiş kod 2.
> f-string kullanmak dönüşüm hatalarının çoğunu ortadan kaldırır.

? klasik
Kullanıcıdan saniye cinsinden süre alıp "SS:DD:ss" biçiminde (her bölüm iki basamaklı) yazdıran programı yazınız. 3725 için çıktıyı veriniz.
=
```python
t = int(input())
print(f"{t // 3600:02d}:{t % 3600 // 60:02d}:{t % 60:02d}")
```
→ 01:02:05. Puanlama: hesap 5, biçim 4, sonuç 1.
> f-string'in içinde hesap yapılabilir.

? klasik
Kullanıcının girdiği metnin uzunluğunu, büyük harfli hâlini ve ilk karakterini f-string ile yazdıran programı yazınız. "python" girilirse çıktıyı veriniz.
=
```python
s = input()
print(f"Uzunluk: {len(s)}")
print(f"Buyuk: {s.upper()}")
print(f"Ilk: {s[0]}")
```
"python" → 6, PYTHON, p. Puanlama: len 3, upper 3, indeks 2, çıktılar 2.
> f-string içinde fonksiyon ve metot çağrıları yapılabilir.

? klasik
Bir kredi hesaplayıcı için kullanıcıdan anapara, yıllık faiz oranı (%) ve yıl sayısı alıp bileşik faizle vade sonu tutarını (A = P · (1 + r/100)^n) binlik ayırıcılı ve iki ondalıkla yazan programı yazınız. 10000, 40, 3 için sonucu veriniz.
=
```python
P = float(input())
r = float(input())
n = int(input())
A = P * (1 + r / 100) ** n
print(f"{A:,.2f} TL")
```
10000 · 1.4³ = 27,440.00 TL. Puanlama: okuma 3, formül 4, biçim 3.
> :, binlik ayırıcı ekler.

? klasik
Aşağıdaki üç biçimlendirme yönteminin aynı çıktıyı ürettiğini gösteriniz ve hangisinin neden tercih edildiğini açıklayınız: % biçimlendirme, str.format ve f-string ("Ali 20 yaşında, ortalaması 81.67").
= "%s %d yaşında, ortalaması %.2f" % (ad, yas, ort); "{} {} yaşında, ortalaması {:.2f}".format(ad, yas, ort); f"{ad} {yas} yaşında, ortalaması {ort:.2f}". f-string tercih edilir: değişkenler metnin içinde göründüğü için okunaklıdır, hata yapmak zordur ve daha hızlıdır. Puanlama: üç yöntem 2+2+2, tercih gerekçesi 4.
> Eski kodlarda % ve format yöntemleri sık görülür.

? klasik
Kullanıcıdan tek satırda virgülle ayrılmış sayılar (ör. "3,8,1,9") alıp toplamlarını ve ortalamalarını yazan programı yazınız.
=
```python
sayilar = list(map(int, input().split(",")))
print(f"Toplam: {sum(sayilar)}")
print(f"Ortalama: {sum(sayilar) / len(sayilar):.2f}")
```
"3,8,1,9" → 21 ve 5.25. Puanlama: split(",") 3, map/list 3, sum/len 2, biçim 2.
> Listeleri ve sum, len fonksiyonlarını 9. haftada ayrıntılı göreceğiz.

? klasik
Kullanıcıdan doğum yılını alıp yaşını hesaplayan bir programda kullanıcı "iki bin" yazıyor. Ne olur? Bu tür hataları önlemek için girdiyi önce kontrol etmenin basit bir yolunu (isdigit) gösteriniz.
= int("iki bin") ValueError verir ve program durur. Kontrol:
```python
g = input()
if g.isdigit():
    yas = 2026 - int(g)
    print(yas)
else:
    print("Lütfen yılı rakamla girin")
```
Puanlama: hatanın açıklaması 4, isdigit kontrolü 4, mesaj 2.
> Daha genel çözüm try/except'tir (13. hafta).

? klasik
Aşağıdaki kodun kullanıcı "7" girdiğinde çıktısını satır satır yazınız.
```python
x = input()
print(x * 3)
print(int(x) * 3)
print(float(x) / 2)
print(f"{int(x):03d}|{x:>3}|")
```
= 777 / 21 / 3.5 / 007|  7|. Puanlama: her satır 2, son satırın iki parçası 2.
> Aynı girdi, dönüşüme göre metin ya da sayı gibi davranır.
