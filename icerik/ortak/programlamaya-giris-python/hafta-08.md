# 8. Hafta: Özyinelemeli Fonksiyonlar

## kolay

? coktan
Özyinelemeli bir fonksiyonun sonsuza kadar kendini çağırmasını engelleyen kısım hangisidir?
- Özyinelemeli adım
* Temel durum (base case)
- return tipi
- global değişken
- import satırı
> Temel durum özyinelemesiz bir değer döndürür.

? coktan
`def fakt(n): return 1 if n <= 1 else n * fakt(n - 1)` için fakt(5) kaçtır?
- 24
- 15
* 120
- 720
- 5
> 5 · 4 · 3 · 2 · 1 = 120. {{neden: Taban duruma ulaşana kadar özyinelemeli çarpımları aç}}

? coktan
`def topla(n): return 0 if n == 0 else n + topla(n - 1)` için topla(10) kaçtır?
- 45
- 10
- 100
* 55
- 50
> 10 + 9 + … + 1 = 55. {{neden: Taban durum sıfıra kadar özyinelemeli toplamları aç}}

? coktan
Temel durumu olmayan özyinelemeli bir fonksiyon Python'da çalıştırılınca ne olur?
- Sonsuza kadar çalışır
- SyntaxError oluşur
- None döndürür
- 0 döndürür
* Yaklaşık 1000 derinlikten sonra RecursionError oluşur
> Python özyineleme derinliğini sınırlar (varsayılan 1000).

? coktan
`def us(b, e): return 1 if e == 0 else b * us(b, e - 1)` için us(2, 5) kaçtır?
* 32
- 10
- 25
- 16
- 64
> 2⁵ = 32. {{neden: Üs sıfırlanana kadar tabanı kendisiyle özyinelemeli çarp}}

? coktan
`def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)` için fib(6) kaçtır?
- 5
* 8
- 13
- 6
- 21
> 0, 1, 1, 2, 3, 5, 8.

? dy
Her özyinelemeli fonksiyon döngü kullanılarak da yazılabilir.
= doğru
> Gerekirse açık bir yığın (liste) kullanılarak özyineleme yinelemeye çevrilebilir.

? dy
Özyinelemeli çağrıların her biri kendi yerel değişkenlerine sahiptir.
= doğru
> Her çağrı yığında ayrı bir çerçeve açar.

? klasik
fakt(n) fonksiyonunu özyinelemeli yazınız ve fakt(4) çağrısının çağrı ve dönüş adımlarını gösteriniz.
=
```python
def fakt(n):
    if n <= 1:
        return 1
    return n * fakt(n - 1)
```
fakt(4) → 4 · fakt(3) → 3 · fakt(2) → 2 · fakt(1) = 1; dönüş: 2, 6, 24. Puanlama: fonksiyon 5, izleme 5.
> Önce çağrılar derinleşir, sonra sonuçlar geri hesaplanır.

? klasik
1'den n'e kadar toplamı özyinelemeli hesaplayan fonksiyonu yazınız ve temel durumunu belirtiniz.
=
```python
def topla(n):
    if n == 0:
        return 0
    return n + topla(n - 1)
```
Temel durum: n = 0 → 0. topla(5) = 15. Puanlama: temel durum 4, özyineleme 4, örnek 2.
> sum(range(1, n + 1)) veya n * (n + 1) // 2 aynı sonucu verir.

? klasik
Özyinelemeli bir fonksiyonun iki temel parçasını açıklayıp bir örnekte gösteriniz.
= Temel durum: özyinelemesiz çözülen en küçük durum (fakt'ta n ≤ 1 → 1). Özyinelemeli adım: problemi küçültüp tekrar çağırma (n · fakt(n − 1)); her çağrı temel duruma yaklaşmalıdır. Puanlama: iki parça 3+3, örnek 4.
> Biri eksikse ya sonsuz çağrı ya da yanlış sonuç oluşur.

? klasik
Üs alan özyinelemeli fonksiyonu yazınız; us(3, 4) değerini adımlarıyla bulunuz.
=
```python
def us(b, e):
    if e == 0:
        return 1
    return b * us(b, e - 1)
```
us(3, 4) = 3 · 3 · 3 · 3 · 1 = 81. Puanlama: fonksiyon 6, adımlar 3, sonuç 1.
> b⁰ = 1 temel durumdur.

? klasik
Aşağıdaki fonksiyonların geri(3) ve ileri(3) çıktılarını bulunuz ve farkı açıklayınız.
```python
def geri(n):
    if n == 0: return
    print(n, end=" ")
    geri(n - 1)

def ileri(n):
    if n == 0: return
    ileri(n - 1)
    print(n, end=" ")
```
= geri(3): 3 2 1. ileri(3): 1 2 3. geri'de yazdırma çağrıdan önce (inişte), ileri'de sonra (dönüşte) yapılır; en içteki çağrı önce biter. Puanlama: çıktılar 3+3, açıklama 4.
> Çağrıdan sonraki işler ters sırayla çalışır.

? klasik
Basamak toplamını özyinelemeli bulan bt(n) fonksiyonunu yazınız; bt(4721) değerini adımlarıyla bulunuz.
=
```python
def bt(n):
    if n < 10:
        return n
    return n % 10 + bt(n // 10)
```
bt(4721) = 1 + bt(472) = 1 + 2 + bt(47) = 1 + 2 + 7 + 4 = 14. Puanlama: fonksiyon 6, adımlar 3, sonuç 1.
> Tek basamaklı sayı temel durumdur.

## orta

? coktan
fib(n) = fib(n − 1) + fib(n − 2) (n < 2 için n) fonksiyonu fib(5) çağrıldığında toplam kaç kez çağrılır (ilk çağrı dahil)?
- 5
- 8
* 15
- 25
- 10
> C(n) = C(n − 1) + C(n − 2) + 1: 1, 1, 3, 5, 9, 15. {{neden: Her çağrı için iki alt çağrıya kendisini ekleyerek ilerle}}

? coktan
Aşağıdaki fonksiyonun yaz(5) çıktısı nedir?
```python
def yaz(n):
    if n > 0:
        print(n, end=" ")
        yaz(n - 2)
        print(n, end=" ")
```
- 5 3 1
- 1 3 5
- 5 3 1 3 5
* 5 3 1 1 3 5
- 5 4 3 2 1
> İnişte 5 3 1, dönüşte 1 3 5.

? coktan
`def ikili(n): return str(n) if n < 2 else ikili(n // 2) + str(n % 2)` için ikili(13) nedir?
- "1011"
- "13"
- "0110"
- "1110"
* "1101"
> 13 = 8 + 4 + 1. {{neden: Sayıyı ikinin kuvvetlerinin toplamı olarak yazarak ikili gösterimi doğrula}}

? coktan
`def ters(s): return s if len(s) <= 1 else ters(s[1:]) + s[0]` için ters("abc") nedir?
* "cba"
- "abc"
- "bca"
- "cab"
- "a"
> ters("bc") + "a" = (ters("c") + "b") + "a" = "cba".

? coktan
3 diskli Hanoi kulesinin çözümü en az kaç hamle gerektirir?
- 3
* 7
- 6
- 8
- 9
> 2³ − 1 = 7. {{neden: Hanoi kulesi en az hamle formülünü uygula}}

? coktan
`def f(n): return 0 if n <= 0 else n % 2 + f(n // 2)` için f(13) kaçtır?
- 4
- 13
* 3
- 1
- 6
> 13 = 1101₂; fonksiyon 1 bitlerini sayar.

? dy
Python, kuyruk özyinelemesini otomatik olarak döngüye çevirerek derinlik sınırını ortadan kaldırır.
= yanlış
> Python kuyruk özyinelemesi optimizasyonu yapmaz; derin işlemler için döngü kullanılmalıdır.

? dy
functools.lru_cache ile süslenmiş özyinelemeli Fibonacci fonksiyonu, daha önce hesaplanan değerleri hatırladığı için çok daha hızlı çalışır.
= doğru
> Memoization tekrar hesaplamaları ortadan kaldırır.

? klasik
Öklid algoritmasını özyinelemeli yazınız ve ebob(252, 105) çağrısını izleyiniz.
=
```python
def ebob(a, b):
    return a if b == 0 else ebob(b, a % b)
```
ebob(252, 105) → ebob(105, 42) → ebob(42, 21) → ebob(21, 0) → 21. Puanlama: fonksiyon 5, izleme 4, sonuç 1.
> Bu bir kuyruk özyinelemesidir.

? klasik
Bir listenin elemanları toplamını özyinelemeli bulan fonksiyonu dilimleme ile yazınız ve [3, 9, 2, 7] için çağrıları gösteriniz.
=
```python
def toplam(L):
    if not L:
        return 0
    return L[0] + toplam(L[1:])
```
toplam([3, 9, 2, 7]) = 3 + toplam([9, 2, 7]) = 3 + 9 + toplam([2, 7]) = 3 + 9 + 2 + toplam([7]) = 3 + 9 + 2 + 7 + toplam([]) = 21. Puanlama: temel durum 3, özyineleme 4, izleme 3.
> Her dilimleme yeni bir liste oluşturur; çok uzun listelerde verimsizdir ama kavramı gösterir.

? klasik
Fibonacci'nin basit özyinelemeli sürümünün neden yavaş olduğunu açıklayınız; lru_cache ile hızlandırılmış sürümünü yazınız ve fib(50) değerini veriniz.
= Basit sürüm aynı alt problemleri defalarca çözer (fib(5) için 15 çağrı, fib(3) iki kez, fib(2) üç kez); çağrı sayısı üstel artar. Sonuçları saklayan sürüm:
```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```
fib(50) = 12586269025. Puanlama: açıklama 4, kod 4, değer 2.
> Memoization dinamik programlamanın temel fikridir.

? klasik
3 diskli Hanoi kulesi için hamleleri sırayla yazınız ve hamle sayısını formülle doğrulayınız.
= A→C, A→B, C→B, A→C, B→A, B→C, A→C (7 hamle = 2³ − 1). İlk üç hamle 2 diski B'ye, 4. hamle en büyük diski C'ye, son üç hamle 2 diski C'ye taşır. Puanlama: hamleler 6, yapı 2, sayı 2.
> H(n) = 2H(n − 1) + 1 ⇒ 2ⁿ − 1. {{neden: Üst diskleri taşıma, taban diski taşıma ve geri getirmeyi topla ¦ Özyineleme bağıntısının kapalı form çözümünü yaz}}

? klasik
Bir string'in palindrom olup olmadığını özyinelemeli kontrol eden fonksiyonu yazınız ve "kayak" için çağrıları izleyiniz.
=
```python
def palindrom(s):
    if len(s) < 2:
        return True
    if s[0] != s[-1]:
        return False
    return palindrom(s[1:-1])
```
"kayak" → "aya" → "y" → True. Puanlama: iki temel durum 4, özyineleme 3, izleme 3.
> s[1:-1] ilk ve son karakteri atar.

? klasik
Aşağıdaki fonksiyondaki hatayı bulunuz, ne olacağını açıklayınız ve düzeltiniz.
```python
def topla(n):
    return n + topla(n - 1)
```
= Temel durum yok: topla(3) → topla(2) → … → topla(−1) … sonsuza gider; Python ~1000 derinlikte RecursionError verir. Düzeltme:
```python
def topla(n):
    if n <= 0:
        return 0
    return n + topla(n - 1)
```
Puanlama: tespit 3, sonuç açıklaması 3, düzeltme 4.
> Temel durum özyinelemenin olmazsa olmazıdır.

## zor

? coktan
`def g(n): return 1 if n <= 1 else g(n - 1) + g(n - 2) + 1` için g(4) kaçtır?
- 5
- 7
- 11
* 9
- 15
> g(2) = 3, g(3) = 5, g(4) = 9. {{neden: Taban değerlerden başlayarak özyineleme bağıntısını sırayla uygula}}

? coktan
`def h(n): return n - 10 if n > 100 else h(h(n + 11))` için h(99) kaçtır?
- 89
- 100
- 99
- 110
* 91
> McCarthy 91 fonksiyonu: n ≤ 100 için her zaman 91.

? coktan
Hızlı üs fonksiyonunda (h = hus(b, e // 2); e tekse h * h * b, çiftse h * h) hus(2, 10) kaçtır?
* 1024
- 20
- 100
- 512
- 2048
> 2¹⁰ = 1024; e: 10 → 5 → 2 → 1 → 0. {{neden: Üssü her adımda yarılayarak sonucu kare alma ve çarpmayla oluştur}}

? coktan
Aşağıdaki fonksiyon [1, [2, [3, 4]], 5] için ne döndürür?
```python
def d(L):
    s = []
    for x in L:
        if isinstance(x, list):
            s += d(x)
        else:
            s.append(x)
    return s
```
- [1, [2, [3, 4]], 5]
* [1, 2, 3, 4, 5]
- [1, 5]
- [[2, [3, 4]]]
- 15
> İç içe listeler özyinelemeyle düzleştirilir.

? coktan
`def say(n): return 0 if n == 0 else 1 + say(n // 10)` için say(98765) kaçtır?
- 4
- 6
* 5
- 35
- 98765
> Her çağrı bir basamak atar; 5 basamak.

? coktan
Aşağıdaki permütasyon fonksiyonu "abc" için kaç sonuç üretir?
```python
def perm(s):
    if len(s) <= 1:
        return [s]
    return [s[i] + p for i in range(len(s)) for p in perm(s[:i] + s[i+1:])]
```
- 3
- 9
- 27
* 6
- 1
> 3! = 6: abc, acb, bac, bca, cab, cba.

? dy
lsum(L) = L[0] + lsum(L[1:]) biçimindeki özyinelemeli toplam, 5000 elemanlı bir listede varsayılan ayarlarla RecursionError verebilir.
= doğru
> Her eleman bir çağrı derinliği ekler; varsayılan sınır yaklaşık 1000'dir.

? klasik
fib(n) çağrısındaki toplam çağrı sayısı C(n) için bağıntı yazınız (C(0) = C(1) = 1) ve C(5), C(6)'yı hesaplayınız; neden üstel büyüdüğünü açıklayınız.
= C(n) = C(n − 1) + C(n − 2) + 1. C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15, C(6) = 25. Her çağrı iki yeni çağrı açar ve aynı alt problemler tekrar çözülür; çağrı sayısı ≈ 1,618ⁿ ile büyür. Puanlama: bağıntı 3, hesaplar 4, açıklama 3. {{neden: İki özyinelemeli çağrıya mevcut çağrıyı ekleyerek bağıntıyı kur ¦ Taban değerlerden başlayarak bağıntıyı sırayla uygula}}
> Memoization çağrı sayısını n'e indirir.

? klasik
Hızlı üs alma fonksiyonunu özyinelemeli yazınız ve hus(3, 5) çağrısını izleyiniz; basit sürüme göre avantajını belirtiniz.
=
```python
def hus(b, e):
    if e == 0:
        return 1
    h = hus(b, e // 2)
    return h * h * b if e % 2 else h * h
```
hus(3, 5) → hus(3, 2) → hus(3, 1) → hus(3, 0) = 1; hus(3, 1) = 3; hus(3, 2) = 9; hus(3, 5) = 81 · 3 = 243. Basit sürüm e çağrı, hızlı sürüm ≈ log₂e çağrı yapar. Puanlama: fonksiyon 5, izleme 3, avantaj 2.
> h bir kez hesaplanıp iki kez kullanılmalıdır.

? klasik
İç içe listeleri düzleştiren özyinelemeli fonksiyonu yazınız. Bu problemin neden döngüyle yazılmasının zor olduğunu açıklayınız.
=
```python
def duzlestir(L):
    s = []
    for x in L:
        if isinstance(x, list):
            s += duzlestir(x)
        else:
            s.append(x)
    return s
```
[1, [2, [3, 4]], 5] → [1, 2, 3, 4, 5]. İç içelik derinliği önceden bilinmediği için sabit sayıda iç içe döngüyle yazılamaz; özyineleme her seviyede kendini çağırarak derinliğe uyum sağlar (döngüyle yazmak için açık bir yığın gerekir). Puanlama: fonksiyon 6, açıklama 4.
> Ağaç ve iç içe veri yapılarında özyineleme en doğal yaklaşımdır.

? klasik
Bir listedeki en büyük elemanı özyinelemeli bulan fonksiyonu yazınız; [3, 9, 2, 7] için çağrıları açıklayınız.
=
```python
def enb(L):
    if len(L) == 1:
        return L[0]
    m = enb(L[1:])
    return L[0] if L[0] > m else m
```
enb([3, 9, 2, 7]) → enb([9, 2, 7]) → enb([2, 7]) → enb([7]) = 7; enb([2, 7]) = 7; enb([9, 2, 7]) = 9; enb([3, 9, 2, 7]) = 9. Puanlama: temel durum 3, özyineleme 4, izleme 3.
> "İlk eleman ile geri kalanın en büyüğünü karşılaştır" fikri.

? klasik
Bir string'in tüm permütasyonlarını üreten özyinelemeli fonksiyonu yazınız ve "abc" için sonuçları veriniz. n karakterli bir string için kaç permütasyon üretildiğini belirtiniz.
=
```python
def perm(s):
    if len(s) <= 1:
        return [s]
    sonuc = []
    for i in range(len(s)):
        for p in perm(s[:i] + s[i+1:]):
            sonuc.append(s[i] + p)
    return sonuc
```
"abc" → abc, acb, bac, bca, cab, cba. n karakter için n! permütasyon. Puanlama: temel durum 2, özyineleme 5, sonuç 2, n! 1.
> itertools.permutations hazır olarak bulunur.

? klasik
Aşağıdaki döngülü fonksiyonu özyinelemeli hâle getiriniz ve f(4) değerini bulunuz.
```python
def f(n):
    s = 0
    for i in range(1, n + 1):
        s += i * i
    return s
```
= Fonksiyon 1² + … + n² toplamını hesaplar.
```python
def f(n):
    return 0 if n == 0 else n * n + f(n - 1)
```
f(4) = 16 + 9 + 4 + 1 = 30. Puanlama: amaç 2, temel durum 3, özyineleme 3, sonuç 2.
> Döngünün başlangıç değeri temel durumun dönüş değeri olur.

? klasik
Özyineleme ile yinelemeyi Python özelinde karşılaştırınız: derinlik sınırı, bellek, hız ve okunabilirlik. Hangi durumlarda hangisini seçersiniz?
= Özyineleme: kısa ve tanıma yakın, iç içe yapılarda (ağaç, düzleştirme, permütasyon, Hanoi) doğal; ancak her çağrı yığında yer kaplar, Python'da ~1000 derinlik sınırı vardır ve kuyruk özyinelemesi optimize edilmez, çağrı maliyeti nedeniyle daha yavaştır. Yineleme: sabit bellek, derinlik sınırı yok, genellikle daha hızlı; basit sayma/toplama işlemleri için uygundur. Seçim: yapı doğası gereği özyinelemeliyse ve derinlik küçükse özyineleme, aksi hâlde döngü. Puanlama: dört ölçüt 2'şer, seçim ölçütü 2.
> sys.setrecursionlimit ile sınır artırılabilir ama çözüm değil, geçici önlemdir.

## kolay

? klasik
Bir sayıyı ikili (2 tabanında) string'e çeviren özyinelemeli ikili(n) fonksiyonunu yazınız ve ikili(45) değerini açıklayınız. Sonucu bin() ile doğrulayınız.
=
```python
def ikili(n):
    if n < 2:
        return str(n)
    return ikili(n // 2) + str(n % 2)
```
45 → 22 → 11 → 5 → 2 → 1; kalanlar dönüşte sırayla eklenir: "101101". bin(45) = "0b101101". Puanlama: temel durum 3, özyineleme 4, sonuç ve doğrulama 3.
> Kalanların ters sırada birleşmesini özyineleme kendiliğinden sağlar.
