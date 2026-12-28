# 5. Hafta: Koşul Yapıları (if, elif, else)

## kolay

? coktan
Python'da iki değerin eşitliğini kontrol eden operatör hangisidir?
- =
- ===
* ==
- eq
- :=
> = atama, == karşılaştırmadır.

? coktan
Python'da "değilse eğer" anlamına gelen anahtar kelime hangisidir?
- else if
- elseif
- ifelse
* elif
- otherwise
> if-elif-else zinciri kurulur.

? coktan
Python'da if satırının sonunda hangi karakter zorunludur?
- ;
- {
- )
- .
* :
> Koşuldan sonra iki nokta üst üste gelir, blok alt satırda girintili yazılır.

? coktan
`a, b = 5, 10` için `print(a < b and b < 20)` çıktısı nedir?
* True
- False
- 1
- 10
- None
> İki koşul da doğrudur.

? coktan
`m = 8; y = m * 2 if m > 5 else m / 2` sonrasında y kaçtır?
- 4.0
* 16
- 8
- 10
- 2
> Koşul doğru olduğundan ilk değer seçilir.

? coktan
Aşağıdakilerden hangisinin doğruluk değeri False'tur?
- -1
- "0"
* ""
- [0]
- " "
> Boş string yanlıştır; "0", " " ve [0] boş olmadığı için doğrudur.

? dy
Python'da koşul bloğuna ait satırlar girintiyle belirlenir.
= doğru
> Aynı girintiye sahip ardışık satırlar aynı bloktadır.

? dy
Python'da `if x = 5:` yazımı x'e 5 atar ve koşulu doğru kabul eder.
= yanlış
> Python bu yazımı SyntaxError olarak reddeder; karşılaştırma için == gerekir.

? klasik
Kullanıcıdan alınan tam sayının pozitif, negatif veya sıfır olduğunu yazan Python programını yazınız.
=
```python
n = int(input())
if n > 0:
    print("Pozitif")
elif n < 0:
    print("Negatif")
else:
    print("Sıfır")
```
Puanlama: okuma 2, if-elif-else 6, girinti ve çıktılar 2.
> Üç durumu ayırmak için elif kullanılır.

? klasik
Kullanıcıdan alınan sayının tek mi çift mi olduğunu (a) if-else ile, (b) koşul ifadesiyle (tek satır) yazınız.
= (a)
```python
if n % 2 == 0:
    print("Çift")
else:
    print("Tek")
```
(b) `print("Çift" if n % 2 == 0 else "Tek")`. Puanlama: her yöntem 5.
> Koşul ifadesi iki seçenekli kısa kararlar için uygundur.

? klasik
0–100 arası notu okuyup 85+ "AA", 70–84 "BB", 50–69 "CC", 50 altı "FF" yazan; aralık dışında "Geçersiz" yazan programı yazınız.
=
```python
p = int(input())
if p < 0 or p > 100:
    print("Geçersiz")
elif p >= 85:
    print("AA")
elif p >= 70:
    print("BB")
elif p >= 50:
    print("CC")
else:
    print("FF")
```
Puanlama: geçersiz kontrolü 2, zincir 6, sınırlar 2.
> Aralık kontrolü zincirleme karşılaştırmayla da yazılabilir: if not (0 <= p <= 100).

? klasik
İki sayıdan büyük olanı (a) if-else ile, (b) koşul ifadesiyle, (c) yerleşik max fonksiyonuyla bulan kodları yazınız.
= (a)
```python
if a > b:
    print(a)
else:
    print(b)
```
(b) `print(a if a > b else b)`. (c) `print(max(a, b))`. Puanlama: (a) 4, (b) 3, (c) 3.
> Python'un yerleşik fonksiyonları çoğu zaman en kısa çözümdür.

? klasik
Aşağıdaki ifadelerin değerlerini yazınız (a = 5, b = 10): (a) a == b (b) a != b (c) not a (d) not (a > b) (e) a < b < 20
= (a) False (b) True (c) False (5 doğru, değili False) (d) True (e) True. Puanlama: her şık 2.
> Zincirleme karşılaştırma a < b and b < 20 anlamına gelir.

? klasik
Kullanıcıdan 1–7 arası bir sayı alıp haftanın gününü yazan programı if-elif ile yazınız. Daha kısa bir çözüm için bir liste kullanılabileceğini gösteriniz.
= if-elif ile:
```python
if g == 1:
    print("Pazartesi")
elif g == 2:
    print("Salı")
# 3, 4, 5 ve 6 aynı biçimde
elif g == 7:
    print("Pazar")
else:
    print("Geçersiz")
```
Liste ile:
```python
gunler = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]
print(gunler[g - 1] if 1 <= g <= 7 else "Geçersiz")
```
Puanlama: if-elif çözümü 6, liste çözümü 4.
> Listeler 9. haftada ayrıntılı işlenecek.

## orta

? coktan
`t = 15` için aşağıdaki kodun çıktısı nedir?
```python
if t > 10:
    print("K")
if t > 5:
    print("L")
else:
    print("M")
```
- K
- K, L ve M
- L
* K ve L
- K ve M
> İki ayrı if vardır; ikisinin de koşulu doğrudur.

? coktan
`print(3 < 2 < 1)` çıktısı nedir?
- True
- 1
- 0
- SyntaxError
* False
> Zincirleme: 3 < 2 and 2 < 1 → False. (C'de bu ifade 1 verirdi.)

? coktan
`print(0 or 5, 3 and 0, 3 and 7)` çıktısı nedir?
* 5 0 7
- True False True
- 5 3 7
- 0 0 7
- True 0 True
> or ilk doğru değeri, and ilk yanlış değeri (ya da sonuncuyu) döndürür.

? coktan
`print(2 > 1 and 3 > 4 or 5 > 4)` çıktısı nedir?
- False
* True
- None
- 1
- SyntaxError
> and önce: True and False = False; False or True = True.

? coktan
`n = 7` için aşağıdaki kodun çıktısı nedir?
```python
if n > 5:
    if n > 10:
        print("C")
    else:
        print("D")
```
- C
- Hiçbir şey
* D
- C ve D
- SyntaxError
> else, girintisine göre iç if'e aittir; n > 10 yanlış olduğu için D yazılır.

? coktan
`print("Z" < "a", "abc" < "abd")` çıktısı nedir?
- False True
- True False
- False False
* True True
- TypeError
> Karakter kodları karşılaştırılır: 'Z' (90) < 'a' (97).

? dy
`b != 0 and a / b > 2` ifadesinde b sıfır olsa bile ZeroDivisionError oluşmaz.
= doğru
> İlk koşul yanlış olunca and kısa devre yapar.

? dy
Python'da elif zincirinde koşulu doğru olan tüm bloklar sırayla çalıştırılır.
= yanlış
> Yalnızca ilk doğru koşulun bloğu çalışır.

? klasik
Bir yılın artık yıl olup olmadığını tek bir if koşuluyla bulan programı yazınız. 1900, 2000 ve 2024 için sonuçları veriniz.
=
```python
y = int(input())
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    print("Artık yıl")
else:
    print("Artık yıl değil")
```
1900: değil; 2000: artık; 2024: artık. Puanlama: koşul 6, örnekler 4.
> and önceliği or'dan yüksektir; parantez okunurluğu artırır.

? klasik
İki sayı ve bir işlem işareti (+, -, *, /) alan basit bir hesap makinesini if-elif ile yazınız; sıfıra bölmeyi kontrol ediniz.
=
```python
a = float(input())
op = input()
b = float(input())
if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    print(a / b if b != 0 else "Sıfıra bölünemez")
else:
    print("Geçersiz işlem")
```
Puanlama: okuma 2, zincir 4, sıfır kontrolü 2, geçersiz durum 2.
> Python 3.10+ sürümlerinde aynı yapı match-case ile de yazılabilir.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
x = 0
if x:
    print("dogru")
else:
    print("yanlis")
if -1:
    print("neg dogru")
s = ""
print("bos" if not s else "dolu")
```
= yanlis / neg dogru / bos. 0 yanlış kabul edilir; −1 sıfır olmadığı için doğrudur; boş string yanlıştır, not s True olur. Puanlama: her satır 3, açıklama 1.
> Boş koleksiyonlar ve sıfır değerleri yanlış sayılır.

? klasik
Bir karakterin büyük harf, küçük harf, rakam veya diğer olduğunu zincirleme karşılaştırmayla bulan programı yazınız.
=
```python
c = input()[0]
if "A" <= c <= "Z":
    print("Büyük harf")
elif "a" <= c <= "z":
    print("Küçük harf")
elif "0" <= c <= "9":
    print("Rakam")
else:
    print("Diğer")
```
Puanlama: her aralık 3, diğer 1.
> Alternatif: c.isupper(), c.islower(), c.isdigit() metotları (11. hafta).

? klasik
Üç kenar uzunluğu alıp üçgen olup olmadığını, oluyorsa eşkenar, ikizkenar veya çeşitkenar olduğunu yazan programı yazınız.
=
```python
if a + b > c and a + c > b and b + c > a:
    if a == b == c:
        print("Eşkenar")
    elif a == b or b == c or a == c:
        print("İkizkenar")
    else:
        print("Çeşitkenar")
else:
    print("Üçgen olmaz")
```
Puanlama: üçgen eşitsizliği 4, eşkenar (a == b == c) 2, ikizkenar 2, diğer 2.
> a == b == c zincirleme karşılaştırması üç değerin eşitliğini tek ifadede sınar.

? klasik
Bir kargo şirketi 1 kg'a kadar 30 TL, 1–5 kg arası 50 TL, 5–20 kg arası kg başına 12 TL ücret alıyor; 20 kg üstü gönderilmiyor. Ağırlığı alıp ücreti yazan programı yazınız; 3.5 kg ve 10 kg için ücretleri veriniz.
=
```python
w = float(input())
if w <= 0:
    print("Geçersiz")
elif w <= 1:
    print(30)
elif w <= 5:
    print(50)
elif w <= 20:
    print(12 * w)
else:
    print("Gönderilemez")
```
3.5 kg → 50 TL; 10 kg → 120.0 TL. Puanlama: zincir 6, örnekler 4.
> Sınır değerlerinin hangi aralığa dahil olduğu açıkça belirlenmelidir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
i = 0
def f():
    global i
    i += 1
    return True
print(False and f(), i)
print(True or f(), i)
```
- False 1 / True 2
- False 1 / True 1
- None 0 / True 0
- False 0 / True 1
* False 0 / True 0
> Kısa devre nedeniyle f() hiç çağrılmaz.

? coktan
`print(bool([]), bool([0]), 3 == 3.0)` çıktısı nedir?
* False True True
- False False False
- True True True
- False True False
- True False True
> Boş liste yanlış, tek elemanlı liste doğru; 3 ile 3.0 sayısal olarak eşittir.

? coktan
`print(1 < 5 > 3)` çıktısı nedir?
- False
* True
- SyntaxError
- 1
- 3
> 1 < 5 and 5 > 3 → True.

? coktan
Aşağıdaki kodun çıktısı nedir (k = 2)?
```python
match k:
    case 1:
        print("bir")
    case 2 | 3:
        print("iki-uc")
    case _:
        print("diger")
```
- bir
- iki-uc ve diger
* iki-uc
- diger
- Hiçbir şey
> | birden çok değeri gruplar; eşleşen ilk durum çalışır ve break gerekmez.

? coktan
`ad = "" ; kullanici = ad or "Misafir"; print(kullanici)` çıktısı nedir?
- ""
- False
- None
* Misafir
- True
> Boş string yanlış olduğu için or ikinci değeri döndürür.

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
u = 5
if u > 3:
    u = u * 2
if u > 8:
    u = u - 1
print(u)
```
- 5
- 10
- 4
- 8
* 9
> u = 10 olur; ikinci if de doğrudur: 9.

? dy
Python'da `if x:` yazımı x boş bir liste, 0, None veya boş string olduğunda bloğu çalıştırmaz.
= doğru
> Bu değerlerin hepsi yanlış (falsy) kabul edilir.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
a, b = 0, 7
print(a or b, a and b, not a)
print(b > 5 and "büyük" or "küçük")
print([] or [1, 2])
```
= 7 0 True / büyük / [1, 2]. a or b: a yanlış, b döner (7). a and b: a yanlış, a döner (0). not 0 → True. b > 5 doğru → and "büyük" döner; or onu döndürür. [] yanlış olduğundan [1, 2] döner. Puanlama: ilk satır 4, ikinci 3, üçüncü 3.
> and/or her zaman bool değil, operandlardan birini döndürür.

? klasik
ax² + bx + c = 0 denkleminin köklerini bulan programı yazınız; a = 0 durumunu ve diskriminantın üç durumunu ele alınız. 1, −3, 2 katsayıları için sonucu veriniz.
=
```python
if a == 0:
    print(-c / b if b != 0 else "Denklem değil")
else:
    D = b*b - 4*a*c
    if D > 0:
        print((-b + D ** 0.5) / (2*a), (-b - D ** 0.5) / (2*a))
    elif D == 0:
        print(-b / (2*a))
    else:
        print("Gerçek kök yok")
```
(1, −3, 2): D = 1 → 2.0 ve 1.0. Puanlama: a = 0 durumu 2, üç durum 5, formüller 2, örnek 1.
> Karekök için D ** 0.5 veya math.sqrt(D) kullanılabilir.

? klasik
Bir otoparkta ilk saat 20 TL, sonraki her başlayan saat 15 TL; günlük üst sınır 120 TL. Dakika cinsinden süreyi alıp ücreti hesaplayan programı yazınız ve 50, 130, 600 dakika için ücretleri bulunuz.
=
```python
dk = int(input())
saat = (dk + 59) // 60
if dk <= 0:
    u = 0
elif saat <= 1:
    u = 20
else:
    u = 20 + (saat - 1) * 15
u = min(u, 120)
print(u)
```
50 dk → 20; 130 dk → 3 saat → 50; 600 dk → 10 saat → 155 → 120. Puanlama: yukarı yuvarlama 3, formül 3, üst sınır 2, örnekler 2.
> min fonksiyonu üst sınırı uygulamanın kısa yoludur.

? klasik
Python'da koşul yazarken C'ye göre sağlanan üç kolaylığı (veya farkı) örnekle açıklayınız.
= 1) Zincirleme karşılaştırma: 1 < x < 10 matematikteki gibi çalışır (C'de yanlış sonuç verir). 2) if x = 5 yazımı SyntaxError'dur; = / == karışıklığı derleme anında yakalanır. 3) Bloklar girintiyle belirlenir; sarkan else belirsizliği yoktur. Ek: and/or/not okunaklı anahtar kelimelerdir; boş koleksiyonlar doğrudan yanlış kabul edilir. Puanlama: her fark 3, örnek kalitesi 1.
> Bu farklar C bilen öğrencilerin Python'da yaptığı hataları azaltır.

? klasik
Bir sınava ait puanı alıp hem harf notunu hem de "geçti/kaldı" bilgisini yazan programı yazınız: AA (≥ 90), BA (≥ 85), BB (≥ 75), CB (≥ 65), CC (≥ 55), DC (≥ 50), FF (< 50); DC ve üstü geçer.
=
```python
p = float(input())
if p >= 90:
    h = "AA"
elif p >= 85:
    h = "BA"
elif p >= 75:
    h = "BB"
elif p >= 65:
    h = "CB"
elif p >= 55:
    h = "CC"
elif p >= 50:
    h = "DC"
else:
    h = "FF"
print(h, "geçti" if h != "FF" else "kaldı")
```
Puanlama: elif zinciri 6, geçti/kaldı 3, okuma 1.
> Harf notu sınırları okullara göre değişebilir.

? klasik
Üç sayıyı küçükten büyüğe sıralayıp yazan programı yalnızca if ve Python'un çoklu atamasıyla (takas) yazınız. 9, 2, 5 için adımları gösteriniz.
=
```python
if a > b:
    a, b = b, a
if b > c:
    b, c = c, b
if a > b:
    a, b = b, a
print(a, b, c)
```
9, 2, 5 → (2, 9, 5) → (2, 5, 9) → değişmez ⇒ 2 5 9. Puanlama: üç karşılaştırma 6, takas 2, izleme 2.
> Python'da sorted([a, b, c]) aynı işi tek satırda yapar.

? klasik
Kullanıcı adı ve şifre kontrolü yapan programı yazınız: kullanıcı adı "admin" ve şifre "1234" ise "Giriş başarılı", kullanıcı adı doğru şifre yanlışsa "Şifre hatalı", kullanıcı adı yanlışsa "Kullanıcı bulunamadı" yazsın.
=
```python
k = input()
s = input()
if k == "admin":
    print("Giriş başarılı" if s == "1234" else "Şifre hatalı")
else:
    print("Kullanıcı bulunamadı")
```
Puanlama: iç içe karar 6, üç mesaj 3, okuma 1.
> Gerçek sistemlerde şifreler düz metin olarak saklanmaz; özet (hash) değerleri karşılaştırılır.

## orta

? klasik
Kullanıcıdan alınan bir harfin sesli mi sessiz mi olduğunu (Türkçe sesli harfler: a, e, ı, i, o, ö, u, ü) in operatörüyle bulan programı yazınız; büyük harf girişini de doğru işleyiniz.
=
```python
c = input().lower()
if len(c) != 1 or not c.isalpha():
    print("Tek bir harf girin")
elif c in "aeıioöuü":
    print("Sesli")
else:
    print("Sessiz")
```
Puanlama: lower 2, in ile kontrol 4, geçersiz giriş 2, çıktılar 2.
> in operatörü, uzun bir c == "a" or c == "e" or c == "ı" … zinciri yazma ihtiyacını ortadan kaldırır. (Not: "I".lower() Türkçe "ı" değil "i" verir; Türkçe büyük harflerde dikkatli olunmalıdır.)
