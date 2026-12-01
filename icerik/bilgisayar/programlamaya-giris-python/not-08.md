# Özyinelemeli Fonksiyonlar

Bir fonksiyon **kendini çağırabilir**: buna **özyineleme** (recursion) denir. Büyük bir problemi aynı problemin daha küçük bir hâline
indirger: n! = n · (n − 1)!. Bu hafta özyinelemeli fonksiyon yazmayı, **temel durumun** önemini, çağrı yığınını, Python'un özyineleme
sınırını, listeler ve string'ler üzerinde özyinelemeyi ve özyineleme ile yinelemenin karşılaştırmasını öğreneceğiz.

## 1. İki temel parça

1. **Temel durum (base case)**: Özyinelemesiz cevaplanan en küçük durum — **durma koşulu**.
2. **Özyinelemeli adım**: Problemi küçültüp fonksiyonu yeniden çağırma; her çağrı temel duruma **yaklaşmalıdır**.

```python
def fakt(n):
    if n <= 1:              # temel durum
        return 1
    return n * fakt(n - 1)  # özyinelemeli adım
```

> ⚠️ Temel durum yoksa fonksiyon kendini durmadan çağırır. Python varsayılan olarak yaklaşık **1000** iç içe çağrıdan sonra
> **RecursionError: maximum recursion depth exceeded** verir (`sys.getrecursionlimit()`).

## 2. Çağrı yığını

```
fakt(4) = 4 * fakt(3)
             fakt(3) = 3 * fakt(2)
                          fakt(2) = 2 * fakt(1)
                                       fakt(1) = 1      ← temel durum
                          fakt(2) = 2
             fakt(3) = 6
fakt(4) = 24
```

Her çağrı kendi yerel değişkenleriyle yığında bir **çerçeve** açar. Önce çağrılar derinleşir, temel duruma varınca sonuçlar geriye doğru hesaplanır.

## 3. Yazdırma sırası

```python
def geri(n):
    if n == 0: return
    print(n, end=" ")   # önce yaz
    geri(n - 1)
# geri(3) → 3 2 1

def ileri(n):
    if n == 0: return
    ileri(n - 1)        # önce çağır
    print(n, end=" ")   # dönüşte yaz
# ileri(3) → 1 2 3
```

Çağrıdan **sonra** yapılan işler ters sırayla çalışır: `yaz(n)` = yaz, `yaz(n − 2)`, yaz ⇒ `yaz(5)` → `5 3 1 1 3 5`.

## 4. Klasik örnekler

| Problem | Temel durum | Özyineleme |
|---|---|---|
| 1..n toplamı | n = 0 → 0 | n + topla(n − 1) |
| Üs | e = 0 → 1 | b · us(b, e − 1) |
| Fibonacci | n < 2 → n | fib(n − 1) + fib(n − 2) |
| Basamak toplamı | n < 10 → n | n % 10 + bt(n // 10) |
| EBOB | b = 0 → a | ebob(b, a % b) |
| İkili gösterim | n < 2 → str(n) | ikili(n // 2) + str(n % 2) |

ikili(13) = "1101", bt(4721) = 14, ebob(252, 105) = 21.

## 5. Listeler ve string'ler üzerinde özyineleme

Python'da dilimleme sayesinde "ilk eleman + geri kalanı" biçiminde doğal yazılır:

```python
def toplam(L):
    if not L:                 # boş liste: temel durum
        return 0
    return L[0] + toplam(L[1:])

def ters(s):
    if len(s) <= 1:
        return s
    return ters(s[1:]) + s[0]     # ters("abc") = "cba"

def palindrom(s):
    return len(s) < 2 or (s[0] == s[-1] and palindrom(s[1:-1]))
```

İç içe listeleri düzleştirme: `[1, [2, [3, 4]], 5]` → `[1, 2, 3, 4, 5]` — iç içe yapılarda özyineleme en doğal çözümdür.

## 6. Fibonacci, verimsizlik ve memoization

```python
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

fib(5) toplam **15** çağrı yapar; aynı değerler tekrar tekrar hesaplanır, çağrı sayısı üstel büyür. fib(40) saniyeler sürer.

**Memoization** (hesaplananı hatırlama):

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(50)   # 12586269025 — anında
```

Hızlı üs: `h = hus(b, e // 2)`; e çiftse `h * h`, tekse `h * h * b` → yaklaşık log₂e çağrı.

## 7. Hanoi kuleleri

n diski A'dan C'ye (B yardımcı) taşımak: n − 1 diski A→B, en büyüğü A→C, n − 1 diski B→C.

```python
def hanoi(n, kay, hedef, yard):
    if n == 0:
        return
    hanoi(n - 1, kay, yard, hedef)
    print(kay, "->", hedef)
    hanoi(n - 1, yard, hedef, kay)
```

Hamle sayısı **2ⁿ − 1** (3 disk: 7 hamle: A→C, A→B, C→B, A→C, B→A, B→C, A→C).

## 8. Özyineleme mi yineleme mi?

| | Özyineleme | Döngü |
|---|---|---|
| Kod | Kısa, tanıma yakın | Bazen daha uzun |
| Bellek | Her çağrı yığında yer kaplar; Python'da derinlik sınırı var | Sabit |
| Hız | Çağrı maliyeti; tekrar hesap olabilir | Genellikle daha hızlı |
| Uygun olduğu yer | Ağaçlar, iç içe yapılar, Hanoi, permütasyon | Basit tekrarlar |

> 💡 Python kuyruk özyinelemesini optimize etmez; çok derin (ör. 10 000 adımlık) işlemler için döngü kullanın.

## Sınavda nasıl çıkar?

- Özyinelemeli fonksiyonun değeri: fakt(5), us(2, 5), bt(4721), ikili(13).
- print'in çağrıdan önce/sonra olmasına göre çıktı.
- fib çağrı sayısı; Hanoi hamle sayısı ve listesi.
- Temel durumu eksik fonksiyon → RecursionError.
- Liste/string özyinelemesi: toplam, ters çevirme, palindrom, en büyük.
