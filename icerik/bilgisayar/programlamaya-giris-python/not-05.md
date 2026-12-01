# Koşul Yapıları (if, elif, else)

Gerçek programlar **karar verir**: not 50'nin altındaysa "Kaldı", değilse "Geçti". Bu hafta karşılaştırma ve mantıksal operatörleri
(`and`, `or`, `not`), `if`, `elif`, `else` yapılarını, **girintiyle** blok oluşturmayı, iç içe koşulları, tek satırlık koşul ifadesini ve
Python'un **zincirleme karşılaştırma** gibi pratik özelliklerini öğreneceğiz.

## 1. bool tipi ve doğruluk değeri

- Karşılaştırmalar `True` veya `False` üretir.
- Python'da her değerin bir doğruluk değeri vardır. **Yanlış sayılanlar**: `False`, `0`, `0.0`, `""` (boş string), `[]`, `{}`, `None`.
  Diğer her şey doğrudur (`-1`, `"0"`, `[0]` dahil).

```python
if 0: ...        # çalışmaz
if -1: ...       # çalışır
if "": ...       # çalışmaz (boş string)
if "0": ...      # çalışır (boş değil)
```

## 2. Karşılaştırma operatörleri

| Operatör | Anlamı | Örnek (a = 5, b = 10) | Sonuç |
|---|---|---|---|
| `==` | Eşit mi | `a == b` | False |
| `!=` | Eşit değil mi | `a != b` | True |
| `<` `>` `<=` `>=` | Büyüklük | `a < b` | True |

> ⚠️ `=` atama, `==` karşılaştırmadır. Python'da `if x = 5:` yazmak **SyntaxError** verir (C'deki sinsi hatayı Python baştan engeller).

### Zincirleme karşılaştırma

Python matematikteki gibi yazmaya izin verir: `1 < x < 10` ≡ `1 < x and x < 10`.

- `1 < 3 < 5` → True, `3 < 2 < 1` → **False** (C'de bu 1 çıkıyordu!), `5 > 3 > 2` → True.

Metinler sözlük (Unicode) sırasıyla karşılaştırılır: `"abc" < "abd"` True; büyük harfler küçüklerden önce gelir: `"Z" < "a"` True.

## 3. Mantıksal operatörler

| Operatör | Doğru olduğu durum |
|---|---|
| `and` | İki taraf da doğruysa |
| `or` | En az biri doğruysa |
| `not` | İfade yanlışsa |

Öncelik: `not` > `and` > `or`. `2 > 1 and 3 > 4 or 5 > 4` = (True and False) or True = **True**.

### Kısa devre

- `A and B`: A yanlışsa B **hesaplanmaz**. `A or B`: A doğruysa B hesaplanmaz.
- `if b != 0 and a / b > 2:` → b sıfırsa bölme yapılmaz, hata oluşmaz.

> 💡 `and`/`or` aslında operandlardan birini **döndürür**: `0 or 5` → 5, `3 and 7` → 7, `"" or "boş"` → "boş". Varsayılan değer vermek için
> kullanılır: `ad = girdi or "Misafir"`.

## 4. if, elif, else

```python
if not_ >= 50:
    print("Geçti")
else:
    print("Kaldı")
```

```python
if puan >= 85:
    harf = "AA"
elif puan >= 70:
    harf = "BB"
elif puan >= 50:
    harf = "CC"
else:
    harf = "FF"
```

- Koşuldan sonra **iki nokta üst üste** (`:`) zorunludur; blok **girintiyle** belirlenir.
- `elif` zincirinde **ilk doğru** koşulun bloğu çalışır, diğerleri atlanır (puan = 73 → "BB").
- Boş bir blok gerekiyorsa `pass` yazılır.

### Ayrı if'ler ile elif farkı

```python
t = 15
if t > 10: print("K")
if t > 5: print("L")      # ayrı if → ikisi de yazılır: K, L

if t > 10: print("K")
elif t > 5: print("L")    # ilk doğru olunca durur → yalnızca K
```

## 5. İç içe if

```python
if n > 5:
    if n > 10:
        print("C")
    else:
        print("D")
```

Python'da `else`'in hangi `if`'e ait olduğunu **girinti** belirler; C'deki "sarkan else" belirsizliği yoktur. n = 7 → "D".

## 6. Koşul ifadesi (tek satırlık if)

`değer1 if koşul else değer2`

```python
y = m * 2 if m > 5 else m / 2      # m = 8 → 16
mutlak = p if p >= 0 else -p        # p = −3 → 3
print("unlu" if c in "aeiou" else "unsuz")
```

`in` operatörü bir değerin bir dizide/metinde olup olmadığını sınar: `"a" in "aeiou"` → True.

## 7. match-case (Python 3.10+)

C'deki switch'e benzer; `break` gerekmez, eşleşen ilk durum çalışır:

```python
match secim:
    case 1:
        print("Toplama")
    case 2 | 3:
        print("Çıkarma veya çarpma")
    case _:
        print("Geçersiz")      # _ : varsayılan (default)
```

Pek çok okulda `if/elif` ile aynı işi yapmak yeterlidir; match-case daha yeni sürümlerde vardır.

## 8. Ondalıklı sayı karşılaştırma

`0.1 + 0.2 == 0.3` → False. Bunun yerine `abs(x - 0.3) < 1e-9` veya `math.isclose(x, 0.3)`.

## Sınavda nasıl çıkar?

- Ayrı if'ler / elif zinciri çıktı farkı.
- Doğruluk değeri: `if 0`, `if ""`, `if "0"`, `if []`.
- Zincirleme karşılaştırma (`3 < 2 < 1`), `and`/`or` öncelik ve kısa devre, `0 or 5`.
- Koşul ifadesi (`x if k else y`), `in` operatörü.
- Not harfi, artık yıl, üçgen türü, hesap makinesi, en büyük sayı programları.
