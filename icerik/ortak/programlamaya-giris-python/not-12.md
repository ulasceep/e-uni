# Liste Üreteçleri ve İç İçe Listeler

Python'u diğer dillerden ayıran en güzel özelliklerden biri **liste üreteçleridir** (list comprehension): birkaç satırlık döngüyü tek,
okunaklı bir satırda yazmayı sağlar. Bu hafta liste/sözlük/küme üreteçlerini, `zip`, iç içe listelerle **matris** işlemlerini (satır/sütun
toplamı, köşegen, devrik, çarpım) ve iç içe listeleri kopyalarken düşülen **`[[0] * n] * m` tuzağını** öğreneceğiz.

## 1. Liste üreteci

```python
kareler = []
for x in range(1, 6):
    kareler.append(x * x)

kareler = [x * x for x in range(1, 6)]     # aynı iş, tek satır → [1, 4, 9, 16, 25]
```

Genel biçim: **`[ifade for eleman in dizi if koşul]`**

| Üreteç | Sonuç |
|---|---|
| `[x for x in range(10) if x % 3 == 0]` | [0, 3, 6, 9] |
| `[c.upper() for c in "abc"]` | ['A', 'B', 'C'] |
| `[len(k) for k in "bir iki uc".split()]` | [3, 3, 2] |
| `[x if x > 0 else 0 for x in [3, -1, 4, -5]]` | [3, 0, 4, 0] (koşul ifadesi başta) |
| `[(i, j) for i in range(2) for j in range(2)]` | [(0,0), (0,1), (1,0), (1,1)] |

> ⚠️ Filtreleme için `if` sonda (`… for x in L if x > 0`), değer seçimi için `if … else` başta (`x if x > 0 else 0 for x in L`) yazılır.

### Sözlük ve küme üreteçleri, üreteç ifadeleri

```python
{x: x ** 2 for x in range(4)}     # {0: 0, 1: 1, 2: 4, 3: 9}
{x % 3 for x in range(10)}         # {0, 1, 2}
sum(x * x for x in range(4))       # 14 — köşeli parantezsiz: üreteç ifadesi, liste oluşturmaz
```

## 2. zip

Birden fazla diziyi eş eleman gruplarıyla gezer:

```python
list(zip([1, 2, 3], "abc"))                    # [(1, 'a'), (2, 'b'), (3, 'c')]
[a * b for a, b in zip([1, 2, 3], [4, 5, 6])]  # [4, 10, 18]
```

## 3. İç içe listeler (matrisler)

```python
m = [[1, 2, 3],
     [4, 5, 6]]       # 2 satır, 3 sütun
m[0][2]   # 3  (0. satır, 2. sütun)
m[1]      # [4, 5, 6] (bir satırın tamamı)
len(m), len(m[0])     # 2, 3
```

### Gezme

```python
for satir in m:
    for x in satir:
        print(x, end=" ")
    print()

for i in range(len(m)):
    for j in range(len(m[0])):
        m[i][j] *= 2
```

### Satır, sütun ve köşegen toplamları

```python
[sum(r) for r in m]                          # satır toplamları: [6, 15]
[sum(r[j] for r in m) for j in range(3)]     # sütun toplamları: [5, 7, 9]
sum(b[i][i] for i in range(n))               # ana köşegen
sum(b[i][n - 1 - i] for i in range(n))       # yan köşegen
```

`b = [[1,2,3],[4,5,6],[7,8,9]]` için iki köşegen toplamı da 15'tir.

### Devrik ve döndürme

```python
t = [[m[i][j] for i in range(len(m))] for j in range(len(m[0]))]   # [[1, 4], [2, 5], [3, 6]]
t = [list(r) for r in zip(*m)]                                       # aynı sonuç (zip ile)
```

Saat yönünde 90° döndürme: `[[b[n-1-j][i] for j in range(n)] for i in range(n)]` → [[7,4,1], [8,5,2], [9,6,3]].

### Matris çarpımı

A (m×p) · B (p×n) = C (m×n), **C[i][j] = Σₖ A[i][k] · B[k][j]**

```python
C = [[sum(A[i][k] * B[k][j] for k in range(p)) for j in range(n)] for i in range(m)]
```

`[[1,2],[3,4]] × [[5,6],[7,8]]` = [[19, 22], [43, 50]].

Birim matris: `[[1 if i == j else 0 for j in range(n)] for i in range(n)]`.

## 4. Kopyalama tuzakları

### `[[0] * 3] * 2` tuzağı

```python
bad = [[0] * 3] * 2      # aynı iç listeye İKİ başvuru!
bad[0][0] = 1
print(bad)               # [[1, 0, 0], [1, 0, 0]]  — iki satır birden değişti

good = [[0] * 3 for _ in range(2)]   # her satır ayrı liste
good[0][0] = 1
print(good)              # [[1, 0, 0], [0, 0, 0]]
```

### Sığ ve derin kopya

```python
a = [[1, 2], [3, 4]]
c = a.copy()           # sığ kopya: dış liste yeni, iç listeler ORTAK
c[0][0] = 99           # a da değişir: [[99, 2], [3, 4]]

import copy
d = copy.deepcopy(a)   # derin kopya: iç listeler de kopyalanır
```

## 5. Düzleştirme ve filtreleme

```python
[x for r in matris for x in r]           # [[1, 2], [3]] → [1, 2, 3]
[x for r in e for x in r if x > 5]       # 5'ten büyük tüm elemanlar
sum(sum(r) for r in e)  # veya sum(map(sum, e))
```

Üreteçte birden fazla `for`, **iç içe döngülerle aynı sırada** yazılır (önce dış).

## Sınavda nasıl çıkar?

- Liste üreteci sonuçları (filtreli, if-else'li, iki for'lu).
- `m[i][j]` erişimi, satır/sütun/köşegen toplamları, en büyük elemanın konumu.
- Devrik, döndürme, matris çarpımı.
- `[[0] * n] * m` tuzağı ve sığ/derin kopya.
- zip kullanımı; sihirli kare, Pascal üçgeni programları.
