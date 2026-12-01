# String İşlemleri

Ad, e-posta, şifre, cümle, dosya içeriği… Programların çoğu metinle çalışır. Python'da metin **str** tipindedir ve çok zengin bir metot
koleksiyonuna sahiptir. Bu hafta string indisleme ve dilimlemeyi, **string'lerin değiştirilemezliğini**, en çok kullanılan metotları
(upper, lower, strip, replace, find, count, split, join…) ve klasik metin algoritmalarını (palindrom, sesli harf sayma, kelime sayma, Sezar
şifresi) öğreneceğiz.

## 1. İndisleme ve dilimleme

`s = "Merhaba"`:

| İfade | Değer |
|---|---|
| `s[0]`, `s[-1]` | "M", "a" |
| `s[1:4]` | "erh" |
| `s[3:]`, `s[:-3]` | "haba", "Merh" |
| `s[::2]` | "Mraa" |
| `s[::-1]` | "abahreM" (ters) |
| `len(s)` | 7 |

Listelerdeki kurallar aynen geçerlidir; dilimleme sınırları aşsa da hata vermez (`"Hello"[10:]` → "").

## 2. String'ler değiştirilemez

```python
s = "Merhaba"
s[0] = "m"          # TypeError!
s = "m" + s[1:]     # yeni bir string oluşturup değişkene atanır → "merhaba"
```

Tüm string metotları orijinali değiştirmez, **yeni bir string döndürür**: `s.upper()` tek başına yazılırsa s değişmez; `s = s.upper()` gerekir.

## 3. Sık kullanılan metotlar

| Metot | Örnek | Sonuç |
|---|---|---|
| `upper()`, `lower()` | `"Ali Veli".upper()` | "ALI VELI" |
| `title()`, `capitalize()` | `"ali veli".title()` | "Ali Veli" |
| `strip()`, `lstrip()`, `rstrip()` | `"  ali  ".strip()` | "ali" |
| `count(alt)` | `"banana".count("a")` | 3 |
| `find(alt)` | `"banana".find("n")`, `find("z")` | 2, **−1** |
| `index(alt)` | bulamazsa **ValueError** | |
| `replace(eski, yeni[, n])` | `"banana".replace("a", "o")` | "bonono" |
| `startswith`, `endswith` | `"dosya.txt".endswith(".txt")` | True |
| `isdigit`, `isalpha`, `isalnum`, `isupper`, `isspace` | `"123".isdigit()` | True |
| `center`, `zfill` | `"7".zfill(3)` | "007" |

### split ve join

```python
"bir  iki uc".split()            # ['bir', 'iki', 'uc']  (boşluklara göre; fazla boşlukları yok sayar)
"a,b,,c".split(",")              # ['a', 'b', '', 'c']
"a-b-c".split("-", 1)            # ['a', 'b-c']
"-".join(["2024", "01", "05"])   # '2024-01-05'
" ".join("merhaba dunya".split()[::-1])   # 'dunya merhaba' (kelimeleri ters çevir)
```

`split` bir string'i listeye, `join` bir listeyi string'e çevirir. Tarih ayırma: `g, a, y = map(int, "15/06/2000".split("/"))`.

### in operatörü

`"ali" in "kalinlik"` → True (alt dize araması).

## 4. Karakter kodları

- `ord("A")` = 65, `chr(66)` = "B", `ord("a") − ord("A")` = 32.
- String'ler Unicode kodlarına göre karşılaştırılır: `"abc" < "abd"`, `"Zeynep" < "ali"` (büyük harfler önce), `"10" < "9"` (karakter karakter!).
- Python 3'te Türkçe karakterler sorunsuz kullanılır: `len("çğü")` = 3. Ancak `"I".lower()` Türkçe "ı" değil "i" verir.

## 5. Klasik metin algoritmaları

### Palindrom

```python
temiz = s.lower().replace(" ", "")
palindrom = temiz == temiz[::-1]       # "kayak" → True
```

### Sesli harf sayma

```python
sum(1 for c in s if c in "aeiouAEIOU")     # "Programlama" → 4
```

### Kelime sayma

`len(s.split())` — `"  bir  iki uc  "` → 3 (split() fazla boşlukları kendisi halleder).

### Her kelimenin ilk harfi büyük

`"hello world".title()` veya `" ".join(k.capitalize() for k in s.split())` → "Hello World".

### Sezar şifresi

```python
def sezar(s, k):
    r = ""
    for c in s:
        if c.islower():
            r += chr((ord(c) - ord("a") + k) % 26 + ord("a"))
        elif c.isupper():
            r += chr((ord(c) - ord("A") + k) % 26 + ord("A"))
        else:
            r += c
    return r
# sezar("Sezar", 3) → "Vhcdu",  sezar("xyz", 3) → "abc",  çözmek için k = −3
```

> 💡 Python'da `%` negatif sayılarda da 0–25 arası sonuç verdiği için çözme işlemi `sezar(s, -3)` ile yapılabilir.

### Rakam toplamı, anagram

- `sum(int(c) for c in "a1b2c3" if c.isdigit())` → 6
- Anagram: `sorted("listen") == sorted("silent")` → True

## 6. String birleştirme verimliliği

Döngü içinde `r += c` küçük metinlerde sorun değildir; çok sayıda parça birleştirilecekse parçaları bir listeye toplayıp sonunda
`"".join(parcalar)` kullanmak daha hızlıdır.

## Sınavda nasıl çıkar?

- İndis/dilim sonuçları; `s[::-1]`.
- Değiştirilemezlik: `s[0] = …` hatası, metotların yeni string döndürmesi.
- find/index farkı, count, replace, split/join sonuçları.
- Palindrom, sesli harf, kelime sayma, Sezar, e-posta kontrolü, kelimeleri ters çevirme programları.
