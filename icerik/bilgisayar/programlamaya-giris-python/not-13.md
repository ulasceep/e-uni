# Modüller ve Hata Yönetimi

Python'un gücünün büyük kısmı hazır **modüllerden** gelir: matematik, rastgele sayı, tarih, dosya, internet… Ayrıca gerçek programlar
kullanıcı yanlış veri girdiğinde, dosya bulunamadığında veya sıfıra bölündüğünde **çökmemelidir**. Bu hafta `import` ile modül
kullanmayı, `math` ve `random` modüllerini, kendi modülümüzü yazmayı ve `try / except / else / finally` ile **hataları yakalamayı**
öğreneceğiz.

## 1. Modül kullanma

```python
import math
math.sqrt(16)          # 4.0

from math import sqrt, pi
sqrt(25)               # 5.0

from math import sqrt as kok
kok(25)                # 5.0

import random as r     # takma ad
```

> 💡 `from modul import *` tüm adları içeri alır; ad çakışmalarına yol açabildiği için önerilmez.

## 2. math modülü

| Fonksiyon / sabit | Örnek | Sonuç |
|---|---|---|
| `math.sqrt(x)` | `math.sqrt(16)` | 4.0 |
| `math.pi`, `math.e` | | 3.14159…, 2.71828… |
| `math.floor(x)`, `math.ceil(x)` | `floor(3.7)`, `ceil(3.2)`, `floor(-3.7)` | 3, 4, **−4** |
| `math.trunc(x)` / `int(x)` | `trunc(-3.7)` | −3 (sıfıra doğru) |
| `math.pow(x, y)` | `math.pow(2, 3)` | 8.0 (float) |
| `math.factorial(n)`, `math.gcd(a, b)` | `factorial(5)`, `gcd(12, 18)` | 120, 6 |
| `math.sin/cos/tan` (radyan) | `sin(pi / 2)` | 1.0 |
| `math.log(x)`, `math.log10(x)` | `log10(1000)` | 3.0 |
| `math.hypot(a, b)` | `hypot(3, 4)` | 5.0 |

`math.sqrt(-1)` → **ValueError: math domain error**.

## 3. random modülü

```python
import random
random.randint(1, 6)        # 1–6 arası tam sayı (6 dahil!)
random.random()             # [0, 1) aralığında float
random.choice(["a", "b"])   # listeden rastgele eleman
random.shuffle(L)           # listeyi yerinde karıştırır
random.sample(range(1, 50), 6)   # tekrarsız 6 sayı
random.seed(42)             # aynı tohumla aynı "rastgele" dizi (test için)
```

## 4. Kendi modülünü yazmak

`geometri.py` dosyası:

```python
PI = 3.14159

def daire_alan(r):
    return PI * r ** 2

if __name__ == "__main__":
    print(daire_alan(2))   # yalnızca dosya doğrudan çalıştırılınca çalışır
```

Başka bir dosyada: `import geometri` → `geometri.daire_alan(3)`.

- Bir dosya doğrudan çalıştırılınca `__name__` değeri `"__main__"`, import edilince modülün adıdır. Bu sayede test kodu import
  sırasında çalışmaz.

## 5. Hatalar (istisnalar)

| Hata | Ne zaman? | Örnek |
|---|---|---|
| `ValueError` | Uygun tipte ama geçersiz değer | `int("abc")`, `int("3.5")`, `math.sqrt(-1)` |
| `ZeroDivisionError` | Sıfıra bölme | `1 / 0` |
| `IndexError` | Liste/string sınır dışı | `[1, 2][5]` |
| `KeyError` | Sözlükte olmayan anahtar | `{"a": 1}["b"]` |
| `TypeError` | Uyumsuz tip | `"a" + 1` |
| `NameError` | Tanımsız ad | `pritn(1)` |
| `FileNotFoundError` | Dosya yok | `open("yok.txt")` |

## 6. try / except / else / finally

```python
try:
    x = int(input("Sayı: "))       # hata çıkabilecek kod
    print(10 / x)
except ValueError:
    print("Lütfen sayı girin")     # ValueError olursa
except ZeroDivisionError:
    print("Sıfır girilemez")       # ZeroDivisionError olursa
else:
    print("Hata olmadı")           # try bloğu HATASIZ bittiyse
finally:
    print("Her durumda çalışır")   # hata olsa da olmasa da
```

Çalışma sırası:

- Hata olursa: try'ın hatadan **sonraki** satırları atlanır → uygun `except` → `finally`.
- Hata olmazsa: try'ın tamamı → `else` → `finally`.

```python
try:
    print("a"); x = 1 / 0; print("b")
except ZeroDivisionError:
    print("c")
else:
    print("d")
finally:
    print("e")
# çıktı: a, c, e
```

- Hata nesnesine erişmek: `except IndexError as e: print(e)` → "list index out of range".
- Birden fazla hata tek blokta: `except (ValueError, TypeError):`.
- `finally`, fonksiyon `return` ile çıkarken bile çalışır.

> ⚠️ Her şeyi yakalayan çıplak `except:` hataların sebebini gizler; mümkün olduğunca **belirli** hata türlerini yakalayın.

### Geçerli giriş alana kadar sorma

```python
while True:
    try:
        n = int(input("Yaşınız: "))
        break
    except ValueError:
        print("Geçersiz, tekrar deneyin")
```

## 7. Hata fırlatmak: raise

```python
def karekok(x):
    if x < 0:
        raise ValueError("negatif olamaz")
    return math.sqrt(x)

try:
    karekok(-4)
except ValueError as e:
    print("Hata:", e)       # Hata: negatif olamaz
```

## Sınavda nasıl çıkar?

- `math.floor/ceil/trunc` farkı, `math.sqrt` sonucu float, `randint`'in uçları dahil etmesi.
- import biçimleri ve `__name__ == "__main__"`.
- Verilen koddan hangi hatanın çıkacağı.
- try/except/else/finally çıktı sırası.
- Geçersiz girişte tekrar soran program, güvenli bölme fonksiyonu, raise kullanımı.
