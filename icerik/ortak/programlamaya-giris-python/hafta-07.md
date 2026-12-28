# 7. Hafta: Fonksiyonlar

## kolay

? coktan
Python'da fonksiyon tanımlamak için kullanılan anahtar kelime hangisidir?
- function
- func
- define
* def
- fn
> def fonksiyon_adi(parametreler): biçiminde tanımlanır.

? coktan
`def kare(x): return x * x` için `kare(3) + kare(4)` kaçtır?
- 7
- 49
- 14
- 12
* 25
> 9 + 16 = 25. {{neden: Fonksiyonu iki değer için ayrı çağırıp dönen kareleri topla}}

? coktan
return deyimi olmayan bir fonksiyon ne döndürür?
* None
- 0
- ""
- False
- Hata verir
> Python'da değer döndürmeyen fonksiyon None döndürür.

? coktan
`def selam(ad, mesaj="Merhaba"): return f"{mesaj}, {ad}"` için `selam("Ali")` ne döndürür?
- Ali, Merhaba
* Merhaba, Ali
- Hata: eksik argüman
- None
- , Ali
> mesaj verilmediği için varsayılan değer kullanılır.

? coktan
`def bol(a, b): return a // b, a % b` için `q, r = bol(17, 5)` sonrasında q ve r nedir?
- 3.4 ve 2
- 2 ve 3
* 3 ve 2
- 17 ve 5
- Hata
> Fonksiyon bir demet döndürür; değerler q ve r'ye açılır.

? coktan
`def maks(a, b): return a if a > b else b` için `maks(maks(3, 9), maks(7, 2))` kaçtır?
- 3
- 7
- 2
* 9
- 16
> İç çağrılar 9 ve 7 verir; maks(9, 7) = 9.

? dy
Python'da bir fonksiyon birden fazla değer döndürebilir.
= doğru
> return a, b yazımı bir demet döndürür.

? dy
Bir fonksiyon, dosyada tanımından önce çağrılabilir.
= yanlış
> Python satır satır çalıştığı için fonksiyon çağrılmadan önce def satırı çalışmış olmalıdır; aksi hâlde NameError oluşur.

? klasik
İki sayının büyüğünü döndüren maks fonksiyonunu yazınız ve kullanıcıdan alınan üç sayının en büyüğünü bu fonksiyonla bulunuz.
=
```python
def maks(a, b):
    return a if a > b else b

x, y, z = map(int, input().split())
print(maks(maks(x, y), z))
```
Puanlama: fonksiyon 5, iç içe çağrı 3, okuma/yazma 2.
> Yerleşik max(x, y, z) aynı işi yapar; amaç fonksiyon yazmayı öğrenmektir.

? klasik
N faktöriyeli döndüren fakt(n) fonksiyonunu yazınız ve 1–5 arası faktöriyelleri yazdırınız.
=
```python
def fakt(n):
    f = 1
    for i in range(2, n + 1):
        f *= i
    return f

for i in range(1, 6):
    print(i, fakt(i))
```
Çıktı: 1, 2, 6, 24, 120. Puanlama: fonksiyon 6, döngü 2, çıktı 2.
> math.factorial hazır olarak bulunur.

? klasik
Fonksiyon kullanmanın dört faydasını yazınız.
= Kod tekrarını önler; programı küçük, yönetilebilir parçalara böler; anlamlı adlarla okunabilirliği artırır; her parçanın ayrı test edilmesini kolaylaştırır; başka programlarda yeniden kullanılabilir. Puanlama: her fayda 2,5.
> İyi bir fonksiyon tek bir işi yapar.

? klasik
Bir sayının işaretini döndüren isaret(x) fonksiyonunu yazınız: pozitifse 1, negatifse −1, sıfırsa 0. isaret(−5), isaret(0), isaret(8) değerlerini veriniz.
=
```python
def isaret(x):
    if x > 0:
        return 1
    if x < 0:
        return -1
    return 0
```
Değerler: −1, 0, 1. Puanlama: fonksiyon 7, değerler 3.
> Birden fazla return ile erken çıkış yapılabilir.

? klasik
Varsayılan değerli parametre ve isimli argüman kavramlarını `def us(t, u=2): return t ** u` fonksiyonu üzerinden açıklayınız; us(3), us(2, 10) ve us(u=3, t=2) değerlerini veriniz.
= Varsayılan değer: u verilmezse 2 kabul edilir. İsimli argüman: parametre adıyla verilir, sıra önemli olmaz. us(3) = 9, us(2, 10) = 1024, us(u=3, t=2) = 8. Puanlama: kavramlar 4, değerler 6.
> Varsayılan değerli parametreler varsayılansızlardan sonra yazılmalıdır.

? klasik
Bir dairenin alanını ve çevresini birlikte döndüren daire(r) fonksiyonunu yazınız ve sonuçları iki değişkene alarak yazdırınız (r = 2).
=
```python
def daire(r):
    return 3.14159 * r ** 2, 2 * 3.14159 * r

alan, cevre = daire(2)
print(f"{alan:.2f} {cevre:.2f}")
```
→ 12.57 12.57. Puanlama: iki değer döndürme 5, açma 3, çıktı 2.
> r = 2 için alan ve çevre sayısal olarak eşittir (πr² = 2πr ⇔ r = 2).

## orta

? coktan
Aşağıdaki programın çıktısı nedir?
```python
def arttir(x):
    x += 1
a = 5
arttir(a)
print(a)
```
- 6
- None
- 0
- Hata
* 5
> int değiştirilemez; fonksiyon içindeki x += 1 yerel bir yeni değer oluşturur.

? coktan
Aşağıdaki programın çıktısı nedir?
```python
def ekle(L):
    L.append(4)
l = [1, 2, 3]
ekle(l)
print(l)
```
* [1, 2, 3, 4]
- [1, 2, 3]
- [4]
- None
- Hata
> Liste değiştirilebilir; fonksiyon aynı listeye eleman ekler.

? coktan
`x = 1` global iken `def golge(): x = 5; return x` tanımından sonra `print(golge(), x)` çıktısı nedir?
- 5 5
* 5 1
- 1 1
- 1 5
- UnboundLocalError
> golge içindeki x yereldir; global x değişmez.

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
x = 1

def gdeg():
    global x
    x += 10

gdeg()
print(x)
```
- 1
- 10
* 11
- None
- NameError
> global bildirimi sayesinde global x değişir.

? coktan
`def h(x): x = x * 2; return x + 1` için `h(h(3))` kaçtır?
- 7
- 13
- 14
* 15
- 9
> h(3) = 7, h(7) = 15. {{neden: Önce içteki çağrıyı değerlendir, dönen sonucu dış çağrıya ver}}

? coktan
`def topla(*sayilar): return sum(sayilar)` için `topla(1, 2, 3)` ve `topla()` nedir?
- 6 ve hata
- 6 ve None
- (1, 2, 3) ve ()
- 3 ve 0
* 6 ve 0
> *sayilar değişken sayıda argümanı demet olarak toplar; boş demetin toplamı 0'dır.

? dy
Fonksiyon içinde global bir değişkenin değerini okumak için global anahtar kelimesi gerekir.
= yanlış
> Okumak için gerekmez; yalnızca atama ile değiştirmek için global bildirimi gerekir.

? dy
`print(print("x"))` deyimi önce x yazar, sonra None yazar.
= doğru
> İçteki print x'i yazar ve None döndürür; dıştaki print None'u yazar.

? klasik
asal(n) fonksiyonunu yazınız ve 1–50 arasındaki asal sayıları bu fonksiyonla bulunuz; kaç tane olduğunu belirtiniz.
=
```python
def asal(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print([i for i in range(1, 51) if asal(i)])
```
→ 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 ⇒ 15 tane. Puanlama: fonksiyon 6, kullanım 2, sonuç 2.
> Bölen bulunduğunda return False ile erken çıkılır.

? klasik
EBOB'u Öklid algoritmasıyla bulan ebob(a, b) ve onu kullanan ekok(a, b) fonksiyonlarını yazınız; 84 ve 36 için sonuçları veriniz.
=
```python
def ebob(a, b):
    while b:
        a, b = b, a % b
    return a

def ekok(a, b):
    return a * b // ebob(a, b)
```
84, 36: EBOB 12, EKOK 252. Puanlama: ebob 5, ekok 3, sonuçlar 2.
> math.gcd ve (Python 3.9+) math.lcm hazır fonksiyonlardır.

? klasik
Değiştirilebilir ve değiştirilemez nesnelerin fonksiyona gönderilmesini açıklayınız. Aşağıdaki kodun çıktısını bulunuz.
```python
def f(sayi, liste):
    sayi += 1
    liste.append(sayi)
a = 5
b = [1]
f(a, b)
print(a, b)
```
= Python'da fonksiyona nesneye başvuru gönderilir. int değiştirilemez: sayi += 1 yerel olarak yeni bir nesne oluşturur, a değişmez. Liste değiştirilebilir: append aynı listeyi değiştirir. Çıktı: 5 [1, 6]. Puanlama: açıklama 5, çıktı 5.
> Fonksiyonun aldığı listeyi değiştirmesi istenmiyorsa liste.copy() gönderilebilir.

? klasik
Aşağıdaki programın çıktısını açıklayınız ve sorunu düzeltiniz.
```python
def say(n=[]):
    n.append(1)
    return len(n)
print(say(), say(), say())
```
= Çıktı: 1 2 3. Varsayılan değer (boş liste) fonksiyon tanımlanırken bir kez oluşturulur ve tüm çağrılarda aynı liste kullanılır; her çağrı ona eleman ekler. Düzeltme:
```python
def say(n=None):
    if n is None:
        n = []
    n.append(1)
    return len(n)
```
→ 1 1 1. Puanlama: çıktı 3, açıklama 4, düzeltme 3.
> Değiştirilebilir nesneler varsayılan değer olarak kullanılmamalıdır.

? klasik
Bir listedeki sayıların ortalamasını, en büyüğünü ve en küçüğünü tek seferde döndüren istatistik(liste) fonksiyonunu yazınız. [4, 8, 15, 16, 23, 42] için sonuçları veriniz.
=
```python
def istatistik(L):
    return sum(L) / len(L), max(L), min(L)

ort, enb, enk = istatistik([4, 8, 15, 16, 23, 42])
```
→ 18.0, 42, 4. Puanlama: fonksiyon 5, açma 2, sonuçlar 3.
> Birden çok sonucu demetle döndürmek C'deki işaretçi parametrelerinin yerini tutar.

? klasik
Tam sayı üs hesaplayan us(taban, ust) fonksiyonunu döngüyle yazınız (ust ≥ 0); us(3, 4) ve us(2, 0) değerlerini veriniz. ** operatörüyle karşılaştırınız.
=
```python
def us(t, u):
    r = 1
    for _ in range(u):
        r *= t
    return r
```
us(3, 4) = 81, us(2, 0) = 1. ** operatörü aynı sonucu verir (3 ** 4 = 81) ve negatif/kesirli üsleri de destekler. Puanlama: fonksiyon 5, değerler 2, karşılaştırma 3.
> Başlangıç değeri 1 olduğu için ust = 0'da döngü çalışmaz ve 1 döner.

? klasik
Bir sayının basamaklarını ters çeviren ters(n) fonksiyonunu yazınız; ters(1234) ve ters(ters(1200)) değerlerini bulup açıklayınız.
=
```python
def ters(n):
    return int(str(n)[::-1])
```
(Veya döngüyle `r = r * 10 + n % 10`.) ters(1234) = 4321. ters(1200) = 21 (int("0021") = 21), ters(21) = 12 ⇒ 12 ≠ 1200; sondaki sıfırlar kaybolur. Puanlama: fonksiyon 5, ters(1234) 2, açıklama 3.
> [::-1] dilimlemesi string'i ters çevirir (11. hafta).

## zor

? coktan
Aşağıdaki fonksiyonun ff(10) çağrısı ne döndürür?
```python
def ff(n):
    s = 0
    for i in range(1, n + 1):
        if i % 2:
            continue
        s += i
        if s > 10:
            return s
    return -1
```
* 12
- 30
- 6
- -1
- 20
> Çiftler toplanır: 2, 6, 12; 12 > 10 olunca döner.

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
def g(x):
    if x > 0:
        return 1

print(g(-3))
```
- 0
* None
- -1
- Hata
- 1
> Hiçbir return çalışmadığında fonksiyon None döndürür.

? coktan
Aşağıdaki programın çıktısı nedir?
```python
t = 0
def inc():
    global t
    t += 2
    return t
a = inc()
b = inc()
print(a, b, t)
```
- 2 2 2
- 2 4 2
* 2 4 4
- 0 2 4
- 4 4 4
> Her çağrı global t'yi 2 artırır.

? coktan
Aşağıdaki kod çalıştırılınca ne olur?
```python
x = 1
def f():
    print(x)
    x = 2
f()
```
- 1 yazar
- 2 yazar
- None yazar
* UnboundLocalError oluşur
- 1 ve 2 yazar
> x fonksiyonda atandığı için tüm fonksiyon boyunca yerel kabul edilir; atamadan önce okunması hatadır.

? coktan
`print((lambda x: x * 3)(4))` çıktısı nedir?
- lambda
- 4
- 7
- 444
* 12
> lambda tek ifadelik isimsiz bir fonksiyon oluşturur ve hemen çağrılır.

? coktan
`def degistir(L): L = [9]` için `l = [1, 2]; degistir(l); print(l)` çıktısı nedir?
* [1, 2]
- [9]
- [1, 2, 9]
- None
- Hata
> L'ye yeni bir liste atanması yalnızca yerel adı değiştirir; dışarıdaki liste etkilenmez.

? dy
Fonksiyon içinde bir listeye L[0] = 99 ataması yapılırsa, fonksiyona gönderilen dışarıdaki liste de değişir.
= doğru
> Eleman ataması aynı liste nesnesini değiştirir.

? klasik
Aşağıdaki programın çıktısını açıklayarak bulunuz.
```python
x = 1
def golge():
    x = 5
    x += 1
    print(x)
def degis():
    global x
    x += 10
golge()
degis()
print(x)
```
= 6 / 11. golge'deki x yereldir (5 → 6) ve global x'i gölgeler. degis global bildirimiyle global x'i 11 yapar. Puanlama: her çıktı 4, açıklama 2.
> Kapsam kuralı: atanan ad aksi belirtilmedikçe yereldir.

? klasik
1–10000 arasındaki mükemmel sayıları bulmak için mukemmel(n) ve basamak toplamını döndüren basamak_top(n) fonksiyonlarını yazınız; mükemmel sayıları ve basamak toplamlarını veriniz.
=
```python
def mukemmel(n):
    return n > 1 and sum(d for d in range(1, n // 2 + 1) if n % d == 0) == n

def basamak_top(n):
    return sum(int(c) for c in str(n))
```
Sonuç: 6 (6), 28 (10), 496 (19), 8128 (19). Puanlama: mukemmel 4, basamak_top 3, sonuçlar 3.
> Fonksiyonlar bağımsız yazılıp birlikte kullanılabilir.

? klasik
Bir sayının Armstrong sayısı (k basamaklı sayıda her basamağın k'inci kuvvetleri toplamı kendisine eşit, ör. 153) olup olmadığını döndüren fonksiyonu yazınız; 100–999 arasındaki Armstrong sayılarını veriniz.
=
```python
def armstrong(n):
    s = str(n)
    k = len(s)
    return sum(int(c) ** k for c in s) == n

[n for n in range(100, 1000) if armstrong(n)]
```
→ 153, 370, 371, 407. Puanlama: fonksiyon 6, liste 2, sonuçlar 2.
> String'e çevirmek basamaklara erişmeyi kolaylaştırır.

? klasik
Kullanıcıya menü gösteren (1: kare, 2: küp, 3: çıkış) ve seçime göre ilgili fonksiyonu çağıran programı while döngüsüyle yazınız.
=
```python
def kare(x):
    return x * x

def kup(x):
    return x ** 3

while True:
    s = input("1-Kare 2-Kup 3-Cikis: ")
    if s == "3":
        break
    if s in ("1", "2"):
        n = int(input("Sayi: "))
        print(kare(n) if s == "1" else kup(n))
    else:
        print("Geçersiz")
```
Puanlama: fonksiyonlar 3, menü döngüsü 4, seçim mantığı 3.
> Menü programları fonksiyon, döngü ve koşulları bir arada kullanır.

? klasik
Aşağıdaki fonksiyonun ne hesapladığını bulunuz ve f(5), f(10) değerlerini izleme yaparak hesaplayınız.
```python
def f(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```
= n'inci Fibonacci sayısını döndürür (F0 = 0, F1 = 1). (a, b): (0,1) → (1,1) → (1,2) → (2,3) → (3,5) → (5,8) ⇒ f(5) = 5; f(10) = 55. Puanlama: amaç 3, izleme 4, değerler 3. {{neden:  ¦ Her adımda a ve b değerlerini eşzamanlı güncelle ¦ Beş yineleme sonunda oluşan a değerini döndür ¦ Aynı güncellemeyi on yineleme boyunca sürdür}}
> Çoklu atama Fibonacci'yi geçici değişkensiz yazmayı sağlar.

? klasik
Bir listeyi değiştirmeden sıralanmış yeni bir kopyasını döndüren ve bir listeyi yerinde sıralayan iki yaklaşımı karşılaştırınız: sorted(L) ve L.sort(). Hangisinin None döndürdüğünü ve bunun fonksiyon tasarımı açısından anlamını açıklayınız.
= sorted(L) yeni bir sıralı liste döndürür, L değişmez. L.sort() listeyi yerinde sıralar ve None döndürür; bu nedenle x = L.sort() yazmak x'i None yapar. Python'da nesneyi yerinde değiştiren metotlar genellikle None döndürerek "yan etki" yaptıklarını belirtir; saf fonksiyonlar ise yeni değer döndürür. Puanlama: sorted 3, sort 3, None tuzağı 2, tasarım yorumu 2.
> Fonksiyon yazarken ya değer döndürmek ya da girdiyi değiştirmek tercih edilmeli; ikisini birden yapmak kafa karıştırır.

? klasik
Varsayılan, isimli ve değişken sayıda (*args) parametreleri birlikte kullanan bir `ortalama(*notlar, yuvarla=2)` fonksiyonu yazınız: notların ortalamasını yuvarla basamağa yuvarlayarak döndürsün, hiç not verilmezse None döndürsün. ortalama(70, 85, 90) ve ortalama(70, 85, 90, yuvarla=0) değerlerini veriniz.
=
```python
def ortalama(*notlar, yuvarla=2):
    if not notlar:
        return None
    return round(sum(notlar) / len(notlar), yuvarla)
```
ortalama(70, 85, 90) = 81.67; yuvarla=0 ile 82.0. Puanlama: *notlar 3, isimli parametre 3, boş kontrol 2, değerler 2.
> *args'tan sonra gelen parametreler yalnızca isimle verilebilir.
