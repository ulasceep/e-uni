# 13. Hafta: Modüller ve Hata Yönetimi

## kolay

? coktan
Python'da bir modülü kullanmak için hangi anahtar kelime kullanılır?
- include
* import
- using
- require
- load
> import math gibi.

? coktan
`import math; print(math.sqrt(16))` çıktısı nedir?
- 4
- 16
* 4.0
- 256
- 8.0
> math.sqrt her zaman float döndürür.

? coktan
1 ile 6 arasında (ikisi de dahil) rastgele tam sayı üreten ifade hangisidir?
- random.random(1, 6)
- random.range(1, 6)
- random.choice(1, 6)
* random.randint(1, 6)
- math.random(6)
> randint iki ucu da dahil eder.

? coktan
`int("abc")` hangi hatayı verir?
- TypeError
- NameError
- IndexError
- KeyError
* ValueError
> Tip doğru (str) ama değer tam sayıya çevrilemez.

? coktan
Hata yakalamak için kullanılan yapı hangisidir?
* try / except
- if / else
- catch / throw
- error / handle
- do / while
> Hata çıkabilecek kod try bloğuna yazılır.

? coktan
`[1, 2][5]` ifadesi hangi hatayı verir?
- KeyError
* IndexError
- ValueError
- TypeError
- ZeroDivisionError
> Liste sınırı dışında indis.

? dy
finally bloğu, try bloğunda hata olsa da olmasa da çalışır.
= doğru
> Dosya kapatma gibi temizlik işleri için kullanılır.

? dy
except bloğu yalnızca try bloğunda hata oluşmadığında çalışır.
= yanlış
> except hata oluştuğunda çalışır; hata oluşmadığında çalışan bloğun adı else'tir.

? klasik
Kullanıcıdan iki sayı alıp birinciyi ikinciye bölen ve sıfıra bölme ile geçersiz girişte uygun mesaj veren programı yazınız.
=
```python
try:
    a = float(input())
    b = float(input())
    print(a / b)
except ValueError:
    print("Lütfen sayı girin")
except ZeroDivisionError:
    print("Sıfıra bölünemez")
```
Puanlama: try bloğu 3, iki except 3+3, mesajlar 1.
> Her hata türü için ayrı except yazılabilir.

? klasik
math modülünü kullanarak dik kenarları 3 ve 4 olan dik üçgenin hipotenüsünü (a) sqrt ile, (b) hypot ile hesaplayınız. Yarıçapı 2 olan dairenin alanını math.pi ile bulunuz.
= (a) math.sqrt(3 ** 2 + 4 ** 2) = 5.0. (b) math.hypot(3, 4) = 5.0. Alan: math.pi * 2 ** 2 ≈ 12.566. Puanlama: (a) 3, (b) 3, alan 4.
> math.pi, 3.14 yerine daha hassas bir değerdir.

? klasik
import math, from math import sqrt ve from math import sqrt as kok biçimlerini açıklayınız; her biriyle 25'in karekökünü nasıl yazacağınızı gösteriniz.
= import math: modül içeri alınır, adlar math. önekiyle kullanılır: math.sqrt(25). from math import sqrt: yalnızca sqrt doğrudan kullanılır: sqrt(25). from math import sqrt as kok: takma adla: kok(25). Hepsi 5.0. Puanlama: her biçim 3, sonuç 1.
> Takma ad uzun modül adlarını kısaltmak için kullanılır (import numpy as np).

? klasik
Bir zar atma simülasyonu yazınız: zarı 1000 kez atıp her yüzün kaç kez geldiğini bir listede sayınız.
=
```python
import random
say = [0] * 7
for _ in range(1000):
    say[random.randint(1, 6)] += 1
for y in range(1, 7):
    print(y, say[y])
```
Her yüz yaklaşık 166 kez gelir. Puanlama: import 1, randint 3, sayma 4, yazdırma 2.
> Rastgele sonuçlar her çalıştırmada farklıdır; random.seed ile sabitlenebilir.

? klasik
Kullanıcıdan geçerli bir tam sayı girene kadar tekrar soran programı while True ve try/except ile yazınız.
=
```python
while True:
    try:
        n = int(input("Sayı: "))
        break
    except ValueError:
        print("Geçersiz, tekrar deneyin")
print("Girilen:", n)
```
Puanlama: döngü 3, try/except 4, break 2, mesaj 1.
> break yalnızca dönüşüm başarılı olursa çalışır.

? klasik
Aşağıdaki kodların hangi hatayı vereceğini yazınız: (a) 1 / 0 (b) {"a": 1}["b"] (c) "a" + 1 (d) int("3.5") (e) pritn("x")
= (a) ZeroDivisionError (b) KeyError (c) TypeError (d) ValueError (e) NameError. Puanlama: her şık 2.
> int("3.5") hata verir; int(float("3.5")) = 3 çalışır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
try:
    print("a")
    x = 1 / 0
    print("b")
except ZeroDivisionError:
    print("c")
else:
    print("d")
finally:
    print("e")
```
- a b c d e
- a c d e
* a c e
- a b e
- c e
> Hata sonrası "b" atlanır; except ve finally çalışır, else çalışmaz.

? coktan
Hata oluşmadığında `try → except → else → finally` yapısında hangi bloklar çalışır?
- try ve except
- try ve finally
- yalnızca try
* try, else ve finally
- try, except ve finally
> else yalnızca hata olmazsa çalışır.

? coktan
`print(math.floor(-3.7), math.ceil(3.2), int(-3.7))` çıktısı nedir?
- -3 3 -3
- -4 3 -4
- -3 4 -4
- -4 4 -4
* -4 4 -3
> floor aşağı, ceil yukarı yuvarlar; int sıfıra doğru keser.

? coktan
`math.sqrt(-1)` ne yapar?
* ValueError: math domain error verir
- 0 döndürür
- 1j döndürür
- None döndürür
- -1 döndürür
> Gerçel sayılarda negatifin karekökü tanımsızdır (karmaşık için cmath modülü).

? coktan
Aşağıdaki fonksiyon ne döndürür ve ne yazdırır?
```python
def g():
    try:
        return 1
    finally:
        print("finally g")
```
- 1 döndürür, hiçbir şey yazdırmaz
* "finally g" yazdırır ve 1 döndürür
- Hata verir
- None döndürür
- "finally g" yazar, None döndürür
> finally, return sırasında da çalışır.

? coktan
Bir dosya doğrudan `python dosya.py` ile çalıştırıldığında `__name__` değişkeninin değeri nedir?
- "dosya"
- "dosya.py"
* "__main__"
- None
- "main"
> İçeri aktarıldığında ise modülün adı olur.

? dy
`except Exception as e:` yazımında e değişkeni hata nesnesini tutar ve print(e) hata mesajını yazar.
= doğru
> Örneğin IndexError için "list index out of range".

? dy
Tüm hataları yakalayan çıplak `except:` kullanmak, hataların kaynağını bulmayı kolaylaştırdığı için önerilir.
= yanlış
> Çıplak except, beklenmeyen hataları da gizler; belirli hata türleri yakalanmalıdır.

? klasik
Aşağıdaki fonksiyonun "21" ve "abc" argümanlarıyla çağrıldığında ekrana ne yazdıracağını ve ne döndüreceğini açıklayınız.
```python
def cevir(s):
    try:
        x = int(s)
    except ValueError:
        return "gecersiz"
    else:
        return x * 2
    finally:
        print("bitti", end=" ")
```
= cevir("21"): dönüşüm başarılı, else'teki return 42 hazırlanır; dönmeden önce finally "bitti " yazar; 42 döner. cevir("abc"): ValueError, except "gecersiz" hazırlar; finally "bitti " yazar; "gecersiz" döner. print(cevir(…)) ile çıktılar: "bitti 42" ve "bitti gecersiz". Puanlama: her çağrı 4, finally açıklaması 2.
> finally her durumda, return'den önce çalışır.

? klasik
Bir karekök fonksiyonu yazınız: negatif sayı verilirse raise ile ValueError("negatif olamaz") fırlatsın. Fonksiyonu −4 ile çağırıp hatayı yakalayarak mesajı yazdıran kodu yazınız.
=
```python
def karekok(x):
    if x < 0:
        raise ValueError("negatif olamaz")
    return math.sqrt(x)

try:
    karekok(-4)
except ValueError as e:
    print("Hata:", e)
```
→ "Hata: negatif olamaz". Puanlama: raise 4, try/except 4, çıktı 2.
> Kendi fonksiyonlarımız da hatalı girdiyi hata fırlatarak bildirebilir.

? klasik
Bir listedeki string'lerden yalnızca tam sayıya çevrilebilenleri toplayan kodu try/except ile yazınız. ["10", "x", "20", "3.5"] için sonucu veriniz.
=
```python
s = 0
for t in L:
    try:
        s += int(t)
    except ValueError:
        pass
```
Sonuç: 30 ("x" ve "3.5" atlanır). Puanlama: döngü 2, try/except 5, pass 1, sonuç 2.
> pass "hiçbir şey yapma" anlamına gelir.

? klasik
Kendi modülünüzü yazınız: geometri.py dosyasında daire alanı ve çevresi fonksiyonları olsun; dosya doğrudan çalıştırılınca bir test yazdırsın, import edilince yazdırmasın. Başka bir dosyadan nasıl kullanılacağını gösteriniz.
= geometri.py:
```python
import math

def alan(r):
    return math.pi * r ** 2

def cevre(r):
    return 2 * math.pi * r

if __name__ == "__main__":
    print(alan(1), cevre(1))
```
Kullanım:
```python
import geometri
print(geometri.alan(3))
```
Puanlama: fonksiyonlar 4, __name__ kontrolü 4, kullanım 2.
> Bu yapı modülü hem kütüphane hem bağımsız program olarak kullanmayı sağlar.

? klasik
Bir sözlükte anahtar arayan güvenli_getir(d, k) fonksiyonunu (a) try/except KeyError ile, (b) get ile yazınız. Anahtar yoksa "yok" döndürsün.
= (a)
```python
def g1(d, k):
    try:
        return d[k]
    except KeyError:
        return "yok"
```
(b)
```python
def g2(d, k):
    return d.get(k, "yok")
```
Puanlama: (a) 5, (b) 3, karşılaştırma 2.
> Python'da "önce dene, sonra hatayı yakala" (EAFP) yaygın bir yaklaşımdır.

? klasik
random modülüyle 1–49 arasından tekrarsız 6 sayı seçen bir piyango programı yazınız ve sayıları sıralı yazdırınız. Neden randint ile 6 kez seçmenin doğru olmayabileceğini belirtiniz.
=
```python
import random
sayilar = sorted(random.sample(range(1, 50), 6))
print(sayilar)
```
randint ile 6 kez seçimde aynı sayı birden fazla gelebilir; sample tekrarsız seçim yapar. Puanlama: sample 4, range sınırı 2, sıralama 2, açıklama 2.
> Alternatif: küme kullanıp 6 eleman olana kadar randint ile eklemek.

## zor

? coktan
`print(math.floor(-3.7), math.trunc(-3.7))` çıktısı nedir?
- -3 -3
- -4 -4
- -3 -4
* -4 -3
- 3 3
> floor −∞ yönüne, trunc sıfıra doğru yuvarlar.

? coktan
Aşağıdaki kodda kullanıcı "0" girerse çıktı nedir?
```python
try:
    x = int(input())
    print(10 / x)
except ValueError:
    print("sayi degil")
except ZeroDivisionError:
    print("sifir")
else:
    print("tamam")
```
- sayi degil
- tamam
- sifir ve tamam
- inf
* sifir
> int("0") başarılı; 10 / 0 ZeroDivisionError verir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```python
try:
    print("a2")
except:
    print("c2")
else:
    print("d2")
finally:
    print("e2")
```
* a2 d2 e2
- a2 c2 e2
- a2 e2
- d2 e2
- a2 c2 d2 e2
> Hata olmadığı için else ve finally çalışır.

? coktan
`random.seed(42)` çağrısının amacı nedir?
- Sayıları daha rastgele yapmak
* Aynı tohumla her çalıştırmada aynı rastgele dizinin üretilmesini sağlamak
- 42'ye kadar sayı üretmek
- Rastgele üreteci kapatmak
- Güvenli şifre üretmek
> Testlerde tekrarlanabilir sonuç için kullanılır.

? coktan
`except (ValueError, TypeError) as e:` yazımı ne anlama gelir?
- Yalnızca ikisi birlikte oluşursa yakalar
- Sözdizimi hatasıdır
* ValueError veya TypeError'dan hangisi oluşursa yakalar
- Yalnızca ValueError'ı yakalar
- Hataları yeniden fırlatır
> Birden fazla hata türü demetle tek blokta yakalanabilir.

? coktan
Bir hata except bloğunda yakalanmazsa ne olur?
- Program sessizce devam eder
- finally çalışmaz
- else çalışır
* Hata dışarıdaki çağırana iletilir; hiçbir yerde yakalanmazsa program traceback ile durur
- Hata otomatik olarak düzeltilir
> İstisnalar çağrı yığını boyunca yukarı doğru ilerler.

? dy
`math.pow(2, 3)` ifadesi 8.0, `2 ** 3` ifadesi 8 sonucunu verir.
= doğru
> math.pow her zaman float döndürür.

? klasik
Kullanıcıdan alınan bir dosya adındaki sayıları satır satır okuyup toplayan; dosya yoksa ve geçersiz satır varsa uygun mesaj veren bir program yazınız (dosya işlemlerinin ayrıntısı gelecek hafta).
=
```python
try:
    with open(ad) as f:
        toplam = 0
        for i, satir in enumerate(f, 1):
            try:
                toplam += float(satir)
            except ValueError:
                print(f"{i}. satır geçersiz, atlandı")
        print("Toplam:", toplam)
except FileNotFoundError:
    print("Dosya bulunamadı")
```
Puanlama: FileNotFoundError 3, iç try/except 4, toplam 2, satır numarası 1.
> İç içe try blokları farklı düzeydeki hataları ayrı ayrı ele alır.

? klasik
Bir banka hesabından para çeken cek(bakiye, tutar) fonksiyonunu yazınız: tutar negatifse ValueError, bakiyeden büyükse ValueError("Yetersiz bakiye") fırlatsın; aksi hâlde yeni bakiyeyi döndürsün. 100 TL bakiyeden 150 ve −10 çekme denemelerini hatayı yakalayarak gösteriniz.
=
```python
def cek(b, t):
    if t < 0:
        raise ValueError("Tutar negatif olamaz")
    if t > b:
        raise ValueError("Yetersiz bakiye")
    return b - t

for t in (150, -10):
    try:
        print(cek(100, t))
    except ValueError as e:
        print("Hata:", e)
```
→ "Hata: Yetersiz bakiye", "Hata: Tutar negatif olamaz". Puanlama: iki raise 4, try/except 4, çıktılar 2.
> raise, iş kurallarının ihlalini çağırana bildirmenin standart yoludur.

? klasik
Bir sayı tahmin oyunu yazınız: program 1–100 arası rastgele bir sayı tutar; kullanıcı tahmin eder, program "büyük/küçük" ipucu verir; geçersiz girişte uyarır; bilinince deneme sayısını yazar.
=
```python
import random
hedef = random.randint(1, 100)
deneme = 0
while True:
    try:
        t = int(input("Tahmin: "))
    except ValueError:
        print("Sayı girin")
        continue
    deneme += 1
    if t < hedef:
        print("Daha büyük")
    elif t > hedef:
        print("Daha küçük")
    else:
        print(f"Bildiniz! {deneme} deneme")
        break
```
Puanlama: randint 2, try/except + continue 3, ipuçları 3, sayaç ve bitiş 2.
> İkili aramayla en fazla 7 denemede bulunabilir (2⁷ = 128 ≥ 100).

? klasik
Aşağıdaki programın "5", "0" ve "a" girişleri için çıktılarını yazınız.
```python
def islem(s):
    try:
        x = int(s)
        sonuc = 100 / x
    except ValueError:
        return "V"
    except ZeroDivisionError:
        return "Z"
    else:
        return sonuc
    finally:
        print("F", end=" ")
for g in ["5", "0", "a"]:
    print(islem(g))
```
= "5": F 20.0. "0": F Z. "a": F V. Her çağrıda finally önce "F " yazar, sonra dıştaki print dönen değeri yazar. Puanlama: her giriş 3, finally sırası 1.
> Dönüş değeri, finally çalıştıktan sonra çağırana ulaşır.

? klasik
Python'da hata yönetiminde iki yaklaşımı karşılaştırınız: "atlamadan önce bak" (if ile önceden kontrol, LBYL) ve "izin değil af dile" (try/except, EAFP). Bir sözlükten değer okuma örneğiyle her ikisini yazınız.
= LBYL: if k in d: v = d[k] else: v = None — önce koşul kontrol edilir. EAFP: try: v = d[k] except KeyError: v = None — işlem denenir, hata yakalanır. EAFP Python'da yaygındır; özellikle kontrol ile işlem arasında durum değişebiliyorsa (dosya silinmesi gibi) daha güvenlidir; LBYL ise hatanın sık beklendiği durumlarda okunaklı olabilir. Puanlama: iki kod 3+3, karşılaştırma 4.
> Sözlükler için en kısa yol d.get(k).

? klasik
Bir sınav notu girişi programı yazınız: kullanıcıdan 5 not alınsın; her not 0–100 arası tam sayı olmalı, değilse kendi tanımladığınız bir kontrolle raise ValueError ile reddedilip tekrar sorulsun; sonunda ortalama yazdırılsın.
=
```python
def not_al():
    while True:
        try:
            n = int(input())
            if not 0 <= n <= 100:
                raise ValueError("0-100 arası olmalı")
            return n
        except ValueError as e:
            print("Geçersiz:", e)

notlar = [not_al() for _ in range(5)]
print(sum(notlar) / 5)
```
Puanlama: aralık kontrolü ve raise 4, döngü/tekrar 3, liste ve ortalama 3.
> Aynı except bloğu hem int dönüşüm hatasını hem kendi fırlattığımız hatayı yakalar.

## kolay

? klasik
math modülünü kullanarak kullanıcıdan alınan bir açının (derece) sinüs ve kosinüsünü 4 ondalıkla yazan programı yazınız. 30° için sonuçları veriniz.
=
```python
import math
d = float(input())
r = math.radians(d)
print(f"{math.sin(r):.4f} {math.cos(r):.4f}")
```
30° → 0.5000 0.8660. Puanlama: radians dönüşümü 4, sin/cos 4, biçim 2.
> math'in trigonometri fonksiyonları radyan bekler.

## orta

? klasik
Aşağıdaki kodun çıktısını yazınız ve her satırda hangi hata türünün yakalandığını belirtiniz.
```python
for ifade in ["10/2", "10/0", "[1][3]", "int('x')"]:
    try:
        print(eval(ifade))
    except ZeroDivisionError:
        print("Z")
    except (IndexError, ValueError) as e:
        print(type(e).__name__)
```
= 5.0 (hata yok) / Z (ZeroDivisionError) / IndexError / ValueError. Puanlama: her satır 2,5.
> eval bir string'i Python ifadesi olarak çalıştırır; güvenilmeyen girdilerde kullanılmamalıdır.
