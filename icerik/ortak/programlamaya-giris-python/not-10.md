# Demetler, Kümeler ve Sözlükler

Liste tek veri yapısı değildir. Python'da her biri farklı bir işe uygun üç yapı daha vardır: **demet** (tuple) — değiştirilemeyen sıralı
dizi; **küme** (set) — tekrarsız, sırasız topluluk; **sözlük** (dict) — anahtar-değer eşleşmeleri. Bu hafta bu yapıları, işlemlerini ve
özellikle **sözlükle sayma ve gruplama** gibi sınavlarda sık çıkan kalıpları öğreneceğiz.

## 1. Demet (tuple)

```python
t = (1, 2, 3)
t[0], t[-1], len(t)     # 1, 3, 3
t + (4,)                # (1, 2, 3, 4)
t[0] = 9                # TypeError! Demetler değiştirilemez
```

- Parantezle (veya parantezsiz, virgülle) yazılır: `t = 1, 2, 3`.
- **Tek elemanlı demet** için virgül şarttır: `(5)` bir int'tir, `(5,)` bir demettir.
- **Açma (unpacking)**: `a, b, c = t`; yıldızlı açma: `x, *y = [1, 2, 3, 4]` → x = 1, y = [2, 3, 4].
- Kullanım: fonksiyondan birden fazla değer döndürmek, değişmemesi gereken veriler (koordinat, tarih), sözlük anahtarı olarak kullanmak.

## 2. Küme (set)

```python
s = {3, 1, 3, 2}        # {1, 2, 3} — tekrarlar atılır, sıra garanti değildir
s.add(5)
s.discard(9)            # yoksa hata vermez (remove hata verir)
bos = set()             # DİKKAT: {} boş sözlüktür!
```

| İşlem | Operatör | A = {1,2,3,4}, B = {3,4,5} |
|---|---|---|
| Birleşim | `A \| B` | {1, 2, 3, 4, 5} |
| Kesişim | `A & B` | {3, 4} |
| Fark | `A - B` | {1, 2} |
| Simetrik fark | `A ^ B` | {1, 2, 5} |
| Üyelik | `3 in A` | True (listeden çok daha hızlı) |
| Alt küme | `A <= B` | False |

- Tekrarları atmak: `len(set(L))` farklı eleman sayısı; `sorted(set(L))` sıralı benzersizler.
- `set("merhaba")` → 6 farklı harf.
- Kümeler indislenemez (`s[0]` hata verir); elemanları değiştirilemez (hashable) olmalıdır.

## 3. Sözlük (dict)

Anahtar → değer eşleşmesi. Anahtarla **doğrudan ve hızlı** erişim sağlar.

```python
d = {"ali": 70, "ayse": 90}
d["can"] = 50           # yeni anahtar ekle
d["ali"] = 75           # var olanı güncelle
d["ayse"]               # 90
d["deniz"]              # KeyError!
d.get("deniz")          # None
d.get("deniz", 0)       # 0 (varsayılan)
"ali" in d              # True  — anahtarlarda arar
70 in d                 # False — değerlerde aramaz
del d["can"]            # sil
v = d.pop("ali")        # sil ve değeri döndür
```

### Gezinme

```python
for k in d:                 # anahtarlar
    print(k)
for v in d.values():        # değerler
    print(v)
for k, v in d.items():      # anahtar-değer çiftleri
    print(k, v)
```

- `d.keys()`, `d.values()`, `d.items()`; `len(d)` anahtar sayısı.
- Python 3.7+'da sözlükler **ekleme sırasını korur**.
- Anahtar değiştirilemez bir tip olmalıdır: str, int, tuple olur; **liste olamaz** (TypeError: unhashable).

## 4. Sözlükle sayma (frekans)

```python
f = {}
for h in "banana":
    f[h] = f.get(h, 0) + 1
# {'b': 1, 'a': 3, 'n': 2}
```

Kelime sayma: `"bir iki bir uc iki bir".split()` → `{'bir': 3, 'iki': 2, 'uc': 1}`.

Hazır araç: `from collections import Counter`; `Counter("banana").most_common(1)` → [('a', 3)].

## 5. Sözlükle gruplama ve sıralama

```python
gruplar = {}
for ad in ["Ali", "Ayse", "Can", "Ahmet"]:
    gruplar.setdefault(ad[0], []).append(ad)
# {'A': ['Ali', 'Ayse', 'Ahmet'], 'C': ['Can']}
```

```python
notlar = {"ali": 70, "ayse": 90, "can": 50}
max(notlar, key=notlar.get)                               # 'ayse'
sum(notlar.values()) / len(notlar)                        # 70.0
sorted(notlar.items(), key=lambda kv: kv[1], reverse=True)
# [('ayse', 90), ('ali', 70), ('can', 50)]
```

Sözlük üreteci: `{k: v for k, v in notlar.items() if v >= 60}`; ters çevirme: `{v: k for k, v in notlar.items()}`.
İki listeden sözlük: `dict(zip(["a", "b"], [1, 2]))` → {'a': 1, 'b': 2}.

## 6. Hangi yapıyı ne zaman?

| Yapı | Sıralı mı | Değiştirilebilir mi | Tekrar | Tipik kullanım |
|---|---|---|---|---|
| list | Evet | Evet | Var | Sıralı veriler, sıralama |
| tuple | Evet | Hayır | Var | Sabit kayıtlar, çoklu dönüş, anahtar |
| set | Hayır | Evet | Yok | Tekrar atma, üyelik, küme işlemleri |
| dict | Ekleme sırası | Evet | Anahtar tekil | Ad → değer eşleme, sayma, gruplama |

## Sınavda nasıl çıkar?

- `(5)` ile `(5,)`, demet değiştirme hatası, açma.
- Küme işlemleri sonuçları; `{}` ile `set()` farkı; `len(set(...))`.
- Sözlükte ekleme/güncelleme/silme sonrası içerik; `get` ile `[]` farkı (KeyError).
- Harf/kelime frekansı, en yüksek notlu öğrenci, gruplama programları.
