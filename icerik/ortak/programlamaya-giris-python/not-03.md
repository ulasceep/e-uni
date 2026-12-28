# Değişkenler, Veri Tipleri ve Operatörler

Bir program verileri **değişkenlerde** saklar ve onları **operatörlerle** işler. Bu hafta Python'un temel veri tiplerini (int, float,
str, bool), değişken atamayı, aritmetik operatörleri (özellikle **`/` ile `//` farkı**, `%` ve `**`), işlem önceliğini ve tür dönüşümünü
öğreneceğiz. Sınavlarda en çok "çıktı ne olur?" sorusu bu konudan gelir.

## 1. Değişken ve atama

```python
yas = 19
ad = "Ayşe"
ortalama = 82.5
```

- Python'da değişkenin **tipi bildirilmez**; atanan değere göre belirlenir (**dinamik tipleme**). Aynı değişkene sonra başka tipte değer
  atanabilir: `x = 5` sonra `x = "beş"`.
- `type(x)` değişkenin o anki tipini verir.
- **Çoklu atama**: `a, b = 3, 7`; **takas**: `a, b = b, a` (geçici değişkene gerek yok!).

### Adlandırma kuralları

- Harf veya `_` ile başlar; harf, rakam ve `_` içerebilir. Boşluk ve `-` olmaz.
- Anahtar kelimeler (`if`, `for`, `while`, `def`, `class`, `True`, `None`…) ad olamaz.
- Büyük-küçük harf duyarlı: `toplam` ≠ `Toplam`.
- Gelenek: küçük harf ve alt çizgi (`ogrenci_sayisi`).

## 2. Temel veri tipleri

| Tip | Örnek | Açıklama |
|---|---|---|
| `int` | `42`, `-7`, `10**20` | Tam sayı; **sınırsız** büyüklükte olabilir (taşma yok) |
| `float` | `3.14`, `1e3` (= 1000.0), `2.5e-2` | Ondalıklı sayı (çift duyarlıklı) |
| `str` | `"merhaba"`, `'a'` | Metin; Python'da ayrı char tipi yoktur |
| `bool` | `True`, `False` | Mantıksal; aslında 1 ve 0 gibi davranır: `True + True` = 2 |
| `NoneType` | `None` | "Değer yok" |

## 3. Aritmetik operatörler

| Operatör | Anlamı | Örnek | Sonuç |
|---|---|---|---|
| `+ - *` | Toplama, çıkarma, çarpma | `3 * 4` | 12 |
| `/` | **Gerçek bölme** (her zaman float) | `7 / 2`, `6 / 3` | 3.5, **2.0** |
| `//` | **Tam bölme** (aşağı yuvarlar) | `7 // 2` | 3 |
| `%` | Kalan (mod) | `7 % 2` | 1 |
| `**` | Üs | `2 ** 10` | 1024 |

> ⚠️ C'den farklı olarak Python'da `/` **her zaman** ondalıklı sonuç verir: `7 / 7` = 1.0. Tam sayı bölmesi için `//` kullanılır.

### Negatif sayılarda // ve %

`//` sonucu **aşağıya** (−∞ yönüne) yuvarlar: `-7 // 2` = **−4**, `-7 % 2` = **1** (kalanın işareti bölenle aynıdır).
Her zaman `(a // b) * b + a % b == a` sağlanır. (C'de `-7 / 2` = −3 idi.)

### Bölme ve mod ile basamak ayırma

```python
t = 1234
t // 100   # 12
t % 100    # 34
t % 10     # 4 (birler basamağı)
divmod(17, 5)   # (3, 2) — bölüm ve kalan birlikte
```

3725 saniye: `3725 // 3600` = 1 saat, `3725 % 3600 // 60` = 2 dakika, `3725 % 60` = 5 saniye.

## 4. İşlem önceliği

| Öncelik | Operatörler |
|---|---|
| 1 (en yüksek) | `()` |
| 2 | `**` (**sağdan sola**) |
| 3 | tekli `-`, `+` |
| 4 | `* / // %` (soldan sağa) |
| 5 | `+ -` (soldan sağa) |
| 6 | karşılaştırmalar, sonra `not`, `and`, `or` |

Örnekler:

- `2 + 3 * 4 - 6 / 2` = 2 + 12 − 3.0 = **11.0** (bir `/` varsa sonuç float)
- `2 ** 3 ** 2` = 2 ** 9 = **512** (sağdan sola)
- `-2 ** 2` = −(2²) = **−4**; `(-2) ** 2` = 4 {{neden: Üs alma tekli eksiden önceliklidir; parantez tabanı birlikte gruplar}}
- `17 % 5 * 2` = 2 · 2 = **4** {{neden: Mod ve çarpma eş öncelikli olduğundan soldan sağa uygulanır}}

## 5. Bileşik atama

```python
x = 5
x += 3    # 8
x *= 2    # 16
x %= 5    # 1
x //= 2   # 0
x **= 2   # 0
```

> 💡 Python'da `++` ve `--` operatörleri **yoktur**; `x += 1` yazılır.

## 6. Tür dönüşümü

| Fonksiyon | Örnek | Sonuç |
|---|---|---|
| `int(x)` | `int(3.99)`, `int(-3.99)`, `int("42")` | 3, −3, 42 (ondalık **atılır**, sıfıra doğru) |
| `float(x)` | `float(7)`, `float("2.5")` | 7.0, 2.5 |
| `str(x)` | `str(4) + "2"` | "42" |
| `round(x, n)` | `round(81.6666, 2)` | 81.67 |

- `int("3.5")` hata verir (`ValueError`); önce `float` sonra `int` gerekir.
- `"7" * 2` = "77" ama `int("7") * 2` = 14.
- `round(2.5)` = **2**, `round(3.5)` = 4: Python yarımları **en yakın çift sayıya** yuvarlar.

### Ondalıklı sayı hassasiyeti

`0.1 + 0.2` = 0.30000000000000004 ve `0.1 + 0.2 == 0.3` → **False**. Ondalıklı sayılar ikili sistemde tam gösterilemez; karşılaştırırken
`abs(x - y) < 1e-9` veya `math.isclose` kullanın.

## 7. Faydalı yerleşik fonksiyonlar

`abs(-4)` = 4, `len("merhaba")` = 7, `max(3, 9, 2)` = 9, `min(...)`, `type(x)`, `divmod(a, b)`, `round(x, n)`.

## Sınavda nasıl çıkar?

- `/`, `//`, `%`, `**` içeren ifadelerin değeri; sonucun int mi float mı olduğu.
- Negatif sayılarda `//` ve `%`.
- Öncelik: `**`'nın sağdan sola olması, `-2 ** 2`.
- `int()`, `float()`, `str()`, `round()` dönüşümleri; `"7" * 2` ile `int("7") * 2` farkı.
- Basamak ayırma, saniye → saat/dakika, ortalama gibi kısa hesaplar.
