# 6. Hafta: Döngüler (while, for, range)

## kolay

? coktan
`print(list(range(5)))` çıktısı nedir?
* [0, 1, 2, 3, 4]
- [1, 2, 3, 4, 5]
- [0, 1, 2, 3, 4, 5]
- [5]
- [1, 2, 3, 4]
> range(5) 0'dan başlar, 5 dahil değildir.

? coktan
1'den 10'a kadar (10 dahil) sayıları üreten range ifadesi hangisidir?
- range(10)
* range(1, 11)
- range(1, 10)
- range(0, 10)
- range(1, 10, 1)
> Bitiş değeri dahil olmadığı için 11 yazılır.

? coktan
Döngüden tamamen çıkmak için kullanılan deyim hangisidir?
- continue
- pass
* break
- return
- exit
> break içinde bulunduğu döngüyü sonlandırır.

? coktan
`print(sum(range(1, 101)))` çıktısı nedir?
- 100
- 4950
- 10100
* 5050
- 5000
> 1 + 2 + … + 100 = 5050. {{neden: Üst sınır hariç olduğundan birden yüze kadar sayıları topla}}

? coktan
`print(list(range(2, 10, 3)))` çıktısı nedir?
- [2, 5, 8, 11]
- [2, 3, 4, 5, 6, 7, 8, 9]
- [3, 6, 9]
- [2, 10, 3]
* [2, 5, 8]
> 2'den başlayıp 3'er artar; 10'a ulaşmadan durur.

? coktan
Python'da gövdesi en az bir kez çalışacak döngü genellikle nasıl yazılır?
* while True ve içinde koşullu break
- do-while
- for … until
- repeat … until
- loop
> Python'da do-while yoktur.

? dy
while döngüsünün koşulu ilk kontrolde yanlışsa döngü gövdesi hiç çalışmaz.
= doğru
> Koşul her turdan önce kontrol edilir.

? dy
continue deyimi döngüyü tamamen sonlandırır.
= yanlış
> continue yalnızca o turun kalanını atlar.

? klasik
1'den N'e kadar olan çift sayıların toplamını for ve range ile hesaplayan programı yazınız. N = 10 için sonucu veriniz.
=
```python
n = int(input())
s = 0
for i in range(2, n + 1, 2):
    s += i
print(s)
```
N = 10: 30. (Alternatif: sum(range(2, n + 1, 2)).) Puanlama: range parametreleri 5, toplama 3, sonuç 2.
> range'in adım parametresiyle yalnızca çift sayılar üretilir.

? klasik
Kullanıcıdan N alıp N! değerini hesaplayan programı yazınız. 10! ve 25! değerlerinin Python'da taşma olmadan hesaplanabildiğini açıklayınız.
=
```python
n = int(input())
f = 1
for i in range(2, n + 1):
    f *= i
print(f)
```
10! = 3628800. Python'un int tipi keyfi büyüklükte olduğu için 25! = 15511210043330985984000000 de taşmadan hesaplanır (C'de long long bile yetmez). Puanlama: döngü 5, başlangıç 1, 2, açıklama 3.
> math.factorial(n) aynı işi yapar.

? klasik
while ve for döngülerini karşılaştırınız; her birinin en uygun olduğu birer kullanım durumunu yazınız.
= for, bir dizinin (range, string, liste) elemanları üzerinde gezer; tekrar sayısı veya gezilecek elemanlar belli olduğunda kullanılır (1'den N'e toplam, bir metindeki harfler). while, bir koşul doğru olduğu sürece döner; tekrar sayısı bilinmediğinde kullanılır (kullanıcı 0 girene kadar okuma, sayı 1'e inene kadar bölme). Puanlama: for 4, while 4, örnekler 2.
> Python'da do-while olmadığından while True + break kalıbı kullanılır.

? klasik
1'den 10'a kadar sayıları ve karelerini iki hizalı sütun hâlinde yazdıran programı yazınız.
=
```python
for i in range(1, 11):
    print(f"{i:2d} {i * i:4d}")
```
Puanlama: döngü 5, kare 2, biçim 3.
> f-string genişlik belirteçleri sütunları hizalar.

? klasik
Kullanıcı 0 girene kadar sayı okuyup girilen sayıların toplamını ve adedini yazan programı while ile yazınız (0 toplama katılmasın).
=
```python
s = 0
adet = 0
x = int(input())
while x != 0:
    s += x
    adet += 1
    x = int(input())
print("Toplam:", s, "Adet:", adet)
```
Puanlama: ilk okuma 2, koşul 3, gövde 3, çıktı 2.
> Sonlandırmayı belirten özel değere nöbetçi değer denir.

? klasik
Kullanıcıdan 1–5 arasında bir sayı isteyen ve geçersiz girişte tekrar soran kodu while True ve break ile yazınız.
=
```python
while True:
    n = int(input("1-5 arası: "))
    if 1 <= n <= 5:
        break
    print("Geçersiz, tekrar deneyin")
```
Puanlama: sonsuz döngü 3, koşul 3, break 3, mesaj 1.
> Bu kalıp diğer dillerdeki do-while'ın Python karşılığıdır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
for i in range(1, 7):
    if i % 3 == 0:
        continue
    print(i, end=" ")
```
- 1 2
* 1 2 4 5
- 3 6
- 1 2 3 4 5 6
- 1 2 4 5 6
> 3 ve 6'da continue ile print atlanır.

? coktan
`for i in range(5): pass` döngüsünden sonra `print(i)` ne yazar?
- 5
- 0
* 4
- NameError
- None
> Python'da döngü değişkeni son atanan değeri (4) korur.

? coktan
Aşağıdaki iç içe döngüde gövde kaç kez çalışır?
```python
for a in range(4):
    for b in range(3):
        c += 1
```
- 7
- 3
- 16
* 12
- 4
> 4 · 3 = 12. {{neden: Bağımsız dış ve iç döngü yineleme sayılarını çarp}}

? coktan
`n = 1234; r = 0` başlangıcıyla `while n > 0: r = r * 10 + n % 10; n //= 10` sonrasında r kaçtır?
- 1234
- 10
- 0
- 1
* 4321
> Sayı ters çevrilir.

? coktan
`print(list(range(10, 0, -3)))` çıktısı nedir?
* [10, 7, 4, 1]
- [10, 7, 4, 1, -2]
- [10, 7, 4]
- []
- [9, 6, 3]
> Negatif adımla geriye sayılır; 0'a ulaşmadan durur.

? coktan
Aşağıdaki kod bitince k kaçtır?
```python
k = 0
while k < 10:
    k += 3
```
- 9
* 12
- 10
- 3
- 13
> k: 0, 3, 6, 9 için koşul doğru; 12'de durur.

? dy
Bir for döngüsünün else bloğu, döngü break ile kesilmeden normal biterse çalışır.
= doğru
> break ile çıkılırsa else atlanır.

? dy
`range(5, 1)` ifadesi 5, 4, 3, 2 değerlerini üretir.
= yanlış
> Adım varsayılan olarak +1'dir; başlangıç bitişten büyük olduğu için boş bir aralık üretilir. Geriye saymak için range(5, 1, -1).

? klasik
Aşağıdaki kodun çıktısını bulunuz. Ardından aynı deseni ters (ilk satırda 3 yıldız) yazdıracak şekilde değiştiriniz.
```python
for a in range(1, 4):
    print("*" * a)
```
= Çıktı: "*", "**", "***". Ters: for a in range(3, 0, -1): print("*" * a). Puanlama: çıktı 4, ters desen 6.
> Python'da string çarpımı iç döngü ihtiyacını ortadan kaldırır.

? klasik
Pozitif bir tam sayının basamak sayısını ve basamakları toplamını while döngüsüyle bulan programı yazınız. 9875 için sonuçları veriniz.
=
```python
n = int(input())
adet = 0
top = 0
while True:
    top += n % 10
    adet += 1
    n //= 10
    if n == 0:
        break
```
9875 → 4 basamak, toplam 29. (Alternatif: len(str(n)) ve sum(int(c) for c in str(n)).) Puanlama: döngü 5, sonuçlar 3, n = 0 durumu 2.
> while True kalıbı n = 0 için de 1 basamak verir.

? klasik
İlk 10 Fibonacci sayısını (0, 1, 1, 2, …) çoklu atama kullanarak yazdıran programı yazınız ve çıktıyı veriniz.
=
```python
a, b = 0, 1
for _ in range(10):
    print(a, end=" ")
    a, b = b, a + b
```
Çıktı: 0 1 1 2 3 5 8 13 21 34. Puanlama: çoklu atama 4, döngü 3, çıktı 3.
> a, b = b, a + b sağ tarafı önce hesapladığı için geçici değişken gerekmez. _ kullanılmayan döngü değişkenini belirtir.

? klasik
Bir sayının asal olup olmadığını for-else yapısıyla bulan programı yazınız ve 2–30 arasındaki asal sayıları listeleyiniz.
=
```python
for n in range(2, 31):
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            break
    else:
        print(n, end=" ")
```
Asallar: 2 3 5 7 11 13 17 19 23 29. Puanlama: iç döngü sınırı 3, break 2, else 3, sonuç 2.
> else bloğu yalnızca hiç bölen bulunamazsa çalışır.

? klasik
Öklid algoritmasıyla iki sayının EBOB'unu bulan programı while ve çoklu atamayla yazınız. EBOB(48, 18) için her turdaki değerleri gösteriniz.
=
```python
while b != 0:
    a, b = b, a % b
print(a)
```
(48, 18) → (18, 12) → (12, 6) → (6, 0) ⇒ 6. Puanlama: döngü 5, izleme 3, sonuç 2.
> math.gcd(48, 18) aynı sonucu verir.

? klasik
Aşağıdaki kodun çıktısını izleme tablosuyla bulunuz.
```python
x = 100
cnt = 0
while x > 1:
    x //= 3
    cnt += 1
print(x, cnt)
```
= x: 100 → 33 → 11 → 3 → 1; cnt: 1, 2, 3, 4. Çıktı: 1 4. Puanlama: izleme tablosu 6, çıktı 4.
> //= tam bölme ile atamadır.

? klasik
N satırlık bir piramidi (satır r'de N − r boşluk ve 2r − 1 yıldız) yazdıran programı string çarpımı kullanarak yazınız. N = 4 için çıktıyı veriniz.
=
```python
for r in range(1, n + 1):
    print(" " * (n - r) + "*" * (2 * r - 1))
```
N = 4: `"   *"`, `"  ***"`, " *****", "*******". Puanlama: boşluk 3, yıldız 3, döngü 2, çıktı 2.
> Python'da desenler tek bir döngü ve string çarpımıyla yazılabilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
t = 0
for i in range(1, 6):
    for j in range(1, 6):
        if j > i:
            break
        t += j
print(t)
```
- 15
- 75
* 35
- 55
- 25
> Her i için 1'den i'ye toplanır: 1 + 3 + 6 + 10 + 15 = 35.

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
for i in range(3):
    if i == 1:
        break
else:
    print("bitti")
print(i)
```
- bitti ve 1
- bitti ve 2
- 2
* 1
- bitti
> break ile çıkıldığı için else çalışmaz; i = 1.

? coktan
Aşağıdaki kod bitince z kaçtır?
```python
z = 10
while True:
    z -= 4
    if z <= 0:
        break
```
- 2
- 0
- 6
- 10
* -2
> z: 6, 2, −2.

? coktan
Aşağıdaki kod bitince cnt kaçtır?
```python
i = 1
cnt = 0
while i <= 1000:
    i *= 2
    cnt += 1
```
* 10
- 9
- 11
- 500
- 1000
> i: 1, 2, …, 512 için koşul doğru (10 tur); 1024'te durur.

? coktan
`print(len(range(1, 100, 2)))` çıktısı nedir?
- 49
* 50
- 99
- 100
- 51
> 1, 3, …, 99 ⇒ 50 tek sayı.

? coktan
`i = 10` atamasından sonra `for i in range(3): pass` çalıştırılıp `print(i)` yazılırsa çıktı nedir?
- 10
- 3
* 2
- 0
- NameError
> for döngüsü i'ye sırayla 0, 1, 2 atar; dıştaki eski değerin üzerine yazar.

? dy
for a in range(5): for b in range(a, 5): biçimindeki iç içe döngüde içteki gövde 15 kez çalışır.
= doğru
> 5 + 4 + 3 + 2 + 1 = 15. {{neden: Her dış adımda azalan iç döngü yineleme sayılarını topla}}

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
s = 0
for i in range(10, 0, -2):
    s += i
print(s)
for i, h in enumerate("xyz", start=1):
    print(i, h, end=" ")
```
= range(10, 0, −2): 10, 8, 6, 4, 2 ⇒ s = 30. enumerate 1'den başlayan indisler üretir: "1 x 2 y 3 z ". Çıktı: 30 / 1 x 2 y 3 z. Puanlama: s 5, enumerate çıktısı 5. {{neden: Bitiş hariç tutularak ikişer azalan diziyi üret ¦ Üretilen sayıları topla ve karakterleri başlangıç indisiyle eşleştir}}
> enumerate, indis için ayrı bir sayaç tutma ihtiyacını ortadan kaldırır.

? klasik
1–10000 arasındaki mükemmel sayıları (kendisi hariç bölenleri toplamı kendisine eşit) bulan programı yazınız ve çıktıyı veriniz.
=
```python
for n in range(2, 10001):
    t = 0
    for d in range(1, n // 2 + 1):
        if n % d == 0:
            t += d
    if t == n:
        print(n, end=" ")
```
Çıktı: 6 28 496 8128. Puanlama: dış döngü 2, bölen toplamı 5, karşılaştırma 1, çıktı 2.
> Bölenleri √n'e kadar çift çift toplamak programı çok hızlandırır.

? klasik
Kullanıcı 0 girene kadar sayılar okuyup en büyüğünü, en küçüğünü ve ortalamasını yazan programı yazınız; hiç sayı girilmezse uygun mesaj veriniz.
=
```python
enb = enk = None
top = 0
adet = 0
while (x := int(input())) != 0:
    if enb is None or x > enb:
        enb = x
    if enk is None or x < enk:
        enk = x
    top += x
    adet += 1
if adet == 0:
    print("Sayı girilmedi")
else:
    print(enb, enk, f"{top / adet:.2f}")
```
Puanlama: döngü (nöbetçi) 3, enb/enk 3, ortalama 2, boş durum 2.
> := (walrus) operatörü atama ve karşılaştırmayı tek ifadede yapar (Python 3.8+); while True + break da kullanılabilir.

? klasik
Yıllık %40 bileşik faizle 10 000 TL'nin kaç yıl sonra en az iki katına çıkacağını while ile hesaplayınız.
=
```python
para = 10000
yil = 0
while para < 20000:
    para *= 1.40
    yil += 1
print(yil, round(para, 2))
```
1. yıl 14000, 2. yıl 19600, 3. yıl 27440 ⇒ 3 yıl. Puanlama: koşul 4, güncelleme 3, sonuç 3.
> Tekrar sayısı bilinmediğinden while uygundur.

? klasik
1–5 çarpım tablosunu iç içe döngüyle, her değer 4 karakterlik alana sağa hizalı olacak şekilde yazdıran programı yazınız.
=
```python
for i in range(1, 6):
    for j in range(1, 6):
        print(f"{i * j:4d}", end="")
    print()
```
Puanlama: iç içe döngü 5, f-string genişliği 3, satır sonu 2.
> İç döngüden sonraki boş print() satırı bitirir.

? klasik
İkili (2 tabanında) yazılmış bir sayıyı (ör. "101101" string olarak) onluk tabana çeviren programı döngüyle yazınız; int(…, 2) ile sonucu doğrulayınız.
=
```python
s = "101101"
d = 0
for ch in s:
    d = d * 2 + int(ch)
print(d)
```
→ 45. Doğrulama: int("101101", 2) = 45. Puanlama: döngü 5, Horner yöntemi 3, doğrulama 2.
> Her adımda önceki değeri 2 ile çarpıp yeni biti eklemek (Horner yöntemi) üs hesabı gerektirmez.

? klasik
Bir döngü içinde sayaç kullanmak yerine Python'un sum, max, min ve len fonksiyonlarıyla 1–100 arasındaki 7'nin katlarının toplamını, sayısını ve en büyüğünü bulan kısa kodu yazınız; sonuçları veriniz.
=
```python
katlar = range(7, 101, 7)
print(sum(katlar), len(katlar), max(katlar))
```
→ 735, 14, 98. Puanlama: range 4, üç fonksiyon 4, sonuçlar 2.
> Python'da birçok döngü kalıbı yerleşik fonksiyonlarla tek satırda yazılabilir.
