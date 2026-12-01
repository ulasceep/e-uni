# Listeler

100 öğrencinin notunu ayrı değişkenlerde tutamayız. **Liste**, birden fazla değeri sıralı olarak tek bir ad altında saklayan Python'un
en çok kullanılan veri yapısıdır. Bu hafta liste oluşturmayı, indisleme ve **dilimlemeyi**, liste metotlarını (append, insert, remove, pop,
sort…), listelerle temel algoritmaları (toplam, en büyük, arama, sıralama) ve **listelerin kopyalanması** tuzağını öğreneceğiz.

## 1. Oluşturma ve indisleme

```python
notlar = [70, 85, 90]
bos = []
karisik = [1, "iki", 3.0, True]   # farklı tipler bir arada olabilir
sayilar = list(range(5))          # [0, 1, 2, 3, 4]
harfler = list("abc")             # ['a', 'b', 'c']
```

`L = [10, 20, 30, 40, 50]` için:

| İfade | Değer | Açıklama |
|---|---|---|
| `L[0]` | 10 | İlk eleman (indis 0'dan başlar) |
| `L[-1]` | 50 | **Son** eleman (negatif indis sondan sayar) |
| `L[-2]` | 40 | Sondan ikinci |
| `len(L)` | 5 | Eleman sayısı |
| `L[5]` | **IndexError** | Sınır dışı |

Listeler **değiştirilebilir**: `L[0] = 99`.

## 2. Dilimleme: `L[başlangıç:bitiş:adım]`

| İfade | Sonuç |
|---|---|
| `L[1:3]` | [20, 30] (bitiş dahil değil) |
| `L[:2]` | [10, 20] |
| `L[3:]` | [40, 50] |
| `L[1:-1]` | [20, 30, 40] |
| `L[::2]` | [10, 30, 50] |
| `L[::-1]` | [50, 40, 30, 20, 10] (ters) |
| `L[5:]` | [] (dilimleme hata vermez) |

Dilimleme **yeni bir liste** döndürür. Sola döndürme: `L[1:] + L[:1]` → [20, 30, 40, 50, 10].

## 3. Liste metotları ve işlemleri

| Metot / işlem | Etki | Örnek (`a = [1, 2, 3]`) |
|---|---|---|
| `a.append(x)` | Sona ekler | `a.append(4)` → [1, 2, 3, 4] |
| `a.insert(i, x)` | i konumuna ekler | `a.insert(0, 0)` → [0, 1, 2, 3] |
| `a.extend(L)` | Bir listenin elemanlarını ekler | `a.extend([4, 5])` → [1, 2, 3, 4, 5] |
| `a.remove(x)` | İlk x'i siler (yoksa ValueError) | `a.remove(2)` → [1, 3] |
| `a.pop()` / `a.pop(i)` | Sondaki / i'deki elemanı **çıkarıp döndürür** | `a.pop()` → 3 |
| `del a[i]` | i'deki elemanı siler | |
| `a.index(x)`, `a.count(x)` | Konum, adet | `[1,2,2,3].count(2)` → 2 |
| `a.sort()`, `a.reverse()` | **Yerinde** sıralar/ters çevirir, **None** döndürür | |
| `sorted(a)` | **Yeni** sıralı liste döndürür | `sorted([3,1,2], reverse=True)` → [3, 2, 1] |
| `x in a` | Üyelik | `3 in a` → True |
| `a + b`, `a * 3` | Birleştirme, tekrar | `[0] * 3` → [0, 0, 0] |

> ⚠️ `append([4, 5])` listeyi **tek eleman** olarak ekler: [1, 2, 3, [4, 5]] (uzunluk 4). `extend([4, 5])` elemanları ekler (uzunluk 5).

> ⚠️ `b = a.sort()` yazmak b'yi **None** yapar. Sıralı kopya için `b = sorted(a)`.

Yerleşik fonksiyonlar: `len`, `sum`, `max`, `min`, `sorted`, `list`.

## 4. Kopyalama tuzağı

```python
e = [1, 2]
f = e            # kopya DEĞİL: aynı listeye ikinci ad
f.append(3)
print(e)         # [1, 2, 3]  — e de değişti!

g = e.copy()     # (veya e[:] veya list(e)) gerçek kopya
g.append(9)
print(e, g)      # [1, 2, 3] [1, 2, 3, 9]
```

Atama yeni liste oluşturmaz; iki ad **aynı nesneyi** gösterir.

## 5. Listelerle algoritmalar

### Gezinme

```python
for x in L:              # elemanlar
    ...
for i in range(len(L)):  # indisler (elemanı değiştirmek gerekirse)
    L[i] *= 2
for i, x in enumerate(L):
    ...
```

### Toplam, ortalama, en büyük

```python
ort = sum(v) / len(v)
ust = len([x for x in v if x > ort])     # ortalama üstü sayısı
enb, idx = max(m), m.index(max(m))
```

### Kaydırma

Sağa kaydırma sondan başa yapılmalıdır: `for i in range(n - 1, 0, -1): L[i] = L[i - 1]` → [10, 10, 20, 30, 40].
Baştan sona yapılırsa ilk değer her yere kopyalanır: [10, 10, 10, 10, 10].

### Arama

- **Doğrusal**: `x in L`, `L.index(x)` veya döngü; en kötü n karşılaştırma.
- **İkili arama** (sıralı listede): ortadaki elemana bak, yarıyı ele; ≈ log₂n adım.

```python
lo, hi = 0, len(a) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == x: return mid
    elif a[mid] < x: lo = mid + 1
    else: hi = mid - 1
```

### Kabarcık sıralama

```python
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]     # Python takası
```

[5, 1, 4, 2, 8] ilk geçişten sonra [1, 4, 2, 5, 8]. Gerçek programlarda `sort()`/`sorted()` kullanılır (çok daha hızlı).

## 6. Listeler ve fonksiyonlar

Listeler değiştirilebilir olduğu için fonksiyon içinde `L.append(...)` veya `L[i] = ...` yapılırsa **dışarıdaki liste değişir**
(7. hafta). İstenmiyorsa `L.copy()` gönderin.

## Sınavda nasıl çıkar?

- İndis, negatif indis ve dilim sonuçları (`L[::-1]`, `L[1:-1]`).
- append/insert/remove/pop/extend sonrası liste; pop'un döndürdüğü değer.
- `sort()` ile `sorted()` farkı; `b = a` ile `b = a.copy()` farkı.
- Kaydırma, önek toplamı, kabarcık sıralama geçişleri, ikili arama adımları.
- Ortalama üstü sayısı, ikinci en büyük, iki sıralı listeyi birleştirme programları.
