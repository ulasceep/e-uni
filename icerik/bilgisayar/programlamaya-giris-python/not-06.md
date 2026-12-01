# Döngüler (while, for, range)

Bilgisayarın asıl gücü aynı işi binlerce kez yorulmadan tekrarlamasıdır. Bu hafta Python'un iki döngüsünü (`while` ve `for`), `range`
fonksiyonunu, `break` ve `continue` deyimlerini, Python'a özgü **döngü-else** yapısını, iç içe döngüleri ve klasik döngü algoritmalarını
öğreneceğiz.

## 1. while döngüsü

```python
i = 0
while i < 3:
    print(i, end=" ")
    i += 1
# 0 1 2
```

- Koşul **her turdan önce** kontrol edilir; ilk seferde yanlışsa döngü hiç çalışmaz.
- Koşulu değiştiren bir adım unutulursa **sonsuz döngü** oluşur (Ctrl+C ile durdurulur).
- Tekrar sayısı önceden bilinmiyorsa uygundur: "kullanıcı 0 girene kadar".

Python'da **do-while yoktur**; en az bir kez çalışması gereken durumlar `while True` + `break` ile yazılır:

```python
while True:
    n = int(input("1-5 arası: "))
    if 1 <= n <= 5:
        break
```

## 2. for döngüsü ve range

Python'un `for`'u bir **dizinin elemanları üzerinde** gezer:

```python
for harf in "abc":
    print(harf.upper(), end="")     # ABC
```

Sayılar üzerinde dönmek için `range`:

| İfade | Ürettiği değerler |
|---|---|
| `range(5)` | 0, 1, 2, 3, 4 (5 dahil değil!) |
| `range(2, 10, 3)` | 2, 5, 8 |
| `range(10, 0, -3)` | 10, 7, 4, 1 |
| `range(5, 1)` | (boş) |
| `range(1, 100, 2)` | 1, 3, …, 99 → 50 değer |

- `range(başlangıç, bitiş, adım)`: **bitiş dahil değildir**.
- 1'den n'e kadar: `range(1, n + 1)`.

```python
s = 0
for i in range(1, 101):
    s += i
print(s)            # 5050   (veya sum(range(1, 101)))
```

> ⚠️ `for i in range(5)` bittikten sonra i = **4**'tür (son atanan değer). C'deki `for (i = 0; i < 5; i++)` sonrası i = 5 idi.

### enumerate

İndis ve değeri birlikte almak için: `for i, h in enumerate("xyz", start=1): print(i, h)` → 1 x, 2 y, 3 z.

## 3. break ve continue

```python
for i in range(1, 11):
    if i == 5:
        break            # döngüden tamamen çık
    print(i, end=" ")    # 1 2 3 4

for i in range(1, 7):
    if i % 3 == 0:
        continue         # bu turu atla
    print(i, end=" ")    # 1 2 4 5
```

`break` yalnızca **içinde bulunduğu** döngüden çıkar.

## 4. Döngülerde else (Python'a özgü)

Döngü **break ile kesilmeden** normal biterse `else` bloğu çalışır:

```python
for n in range(2, 10):
    for d in range(2, n):
        if n % d == 0:
            break          # bölen bulundu → else çalışmaz
    else:
        print(n, end=" ")  # bölen bulunamadı → asal: 2 3 5 7
```

Bu yapı "arandı ama bulunamadı" durumunu bayrak değişkenine gerek kalmadan ifade eder.

## 5. İç içe döngüler

```python
for a in range(1, 4):
    print("*" * a)
```

```
*
**
***
```

- 4 × 3'lük iç içe döngüde gövde **12** kez çalışır.
- `for a in range(5): for b in range(a, 5)` gövdesi 5 + 4 + 3 + 2 + 1 = **15** kez çalışır.

## 6. Döngü kalıpları

| Kalıp | Kod |
|---|---|
| Toplam | `s = 0` → `s += x` |
| Çarpım | `f = 1` → `f *= i` |
| Sayaç | `if koşul: sayac += 1` |
| Basamak gezme | `while n > 0: d = n % 10; n //= 10` |
| Ters çevirme | `r = r * 10 + n % 10` (1234 → 4321) |
| Fibonacci | `a, b = b, a + b` |
| En büyük | `enb = ilk; if x > enb: enb = x` |
| Nöbetçi değer | `while (x := int(input())) != 0:` veya `while True` + `break` |

Fibonacci: `a, b = 0, 1` ile 10 tur → 0 1 1 2 3 5 8 13 21 34.

## 7. Döngü izleme

`x = 100; cnt = 0; while x > 1: x //= 3; cnt += 1`

| tur | x | cnt |
|---|---|---|
| başlangıç | 100 | 0 |
| 1 | 33 | 1 |
| 2 | 11 | 2 |
| 3 | 3 | 3 |
| 4 | 1 | 4 |

## Sınavda nasıl çıkar?

- `range` ifadesinin ürettiği değerler; bitişin dahil olmaması.
- Döngü kaç kez döner, çıktı ne, döngü sonrası sayaç kaç?
- `break` / `continue` / döngü-`else` içeren kodun çıktısı.
- Desen (yıldız üçgeni), toplam, faktöriyel, asal, basamak, EBOB, Fibonacci programları.
