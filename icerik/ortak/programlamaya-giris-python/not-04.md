# Girdi-Çıktı ve String Biçimlendirme

Program kullanıcıyla **girdi** (klavyeden okuma) ve **çıktı** (ekrana yazma) üzerinden konuşur. Bu hafta `input` ile veri almayı,
**input'un her zaman metin döndürdüğünü** ve bunun yol açtığı hataları, `print`'in `sep`/`end` parametrelerini ve en önemlisi
**f-string** ile biçimli çıktı üretmeyi (ondalık basamak, hizalama, alan genişliği) öğreneceğiz.

## 1. input ile veri alma

```python
ad = input("Adınız: ")      # istem (prompt) yazılır, kullanıcı Enter'a basana kadar beklenir
print("Merhaba", ad)
```

> ⚠️ `input` **her zaman str döndürür**. Kullanıcı 5 yazsa bile değişkenin değeri `"5"` metnidir.

```python
a = input()        # "5"
b = input()        # "3"
print(a + b)       # 53   (metin birleştirme!)

a = int(input())   # 5
b = int(input())   # 3
print(a + b)       # 8
```

- Tam sayı için `int(input())`, ondalıklı sayı için `float(input())`.
- Kullanıcı sayı yerine harf girerse `int("abc")` → **ValueError** (13. haftada `try/except` ile yakalayacağız).
- `int(" 42 ")` baştaki/sondaki boşlukları yok sayar → 42.

### Bir satırda birden çok değer

```python
a, b = input().split()            # "3 7" → "3", "7" (str)
a, b = map(int, input().split())  # 3, 7 (int)
```

`split()` metni boşluklardan böler; `map(int, …)` her parçaya `int` uygular.

## 2. print ayrıntıları

```python
print("a", "b", sep="")              # ab
print("1", "2", "3", sep=", ", end=".\n")   # 1, 2, 3.
print("Toplam: " + str(3 + 4))       # birleştirmek için str() gerekir
print("Toplam:", 3 + 4)              # virgülle vermek daha kolaydır
```

## 3. f-string (biçimli string)

Python 3.6'dan beri en okunaklı yöntem: stringin önüne `f` konur, `{}` içine değişken veya ifade yazılır.

```python
ad, yas = "Ali", 20
print(f"{ad} {yas + 1} yaşına girecek")   # Ali 21 yaşına girecek
x = 5
print(f"{x=}")                             # x=5  (hata ayıklamada kullanışlı)
```

### Biçim belirteçleri: `{değer:biçim}`

| Biçim | Değer | Çıktı | Açıklama |
|---|---|---|---|
| `{x:.2f}` | 3.14159 | `3.14` | 2 ondalık basamak (yuvarlar) |
| `{x:8.3f}` | 3.14159 | `   3.142` | Toplam 8 karakter |
| `{n:5d}` | 42 | `   42` | Tam sayı, 5 karakter, sağa hizalı |
| `{n:<5d}` | 42 | `42   ` | Sola hizalı |
| `{n:^6d}` | 42 | `  42  ` | Ortalı |
| `{n:05d}` | 42 | `00042` | Sıfırla doldur |
| `{n:+d}` | 5 | `+5` | İşareti her zaman göster |
| `{s:>5}` | "ab" | `   ab` | Metni sağa hizala |
| `{x:,.2f}` | 1234567.891 | `1,234,567.89` | Binlik ayırıcı |
| `{x:.1%}` | 0.256 | `25.6%` | Yüzde (100 ile çarpar) |
| `{n:x}` / `{n:b}` / `{n:o}` | 255 / 255 / 8 | `ff` / `11111111` / `10` | 16'lık / 2'lik / 8'lik |

- Sayılar varsayılan olarak **sağa**, metinler **sola** hizalanır.
- Genişlik **en az** değerdir: `{12345:3d}` → `12345` (kesilmez).

Tablo örneği:

```python
print(f"{'Ders':<10}{'Not':>6}")
print(f"{'Fizik':<10}{87.5:>6.1f}")
```

```
Ders         Not
Fizik       87.5
```

Saat biçimi: `f"{9:02d}:{5:02d}"` → `09:05`.

### Diğer yöntemler (eski kodlarda görürsünüz)

```python
"{} {}".format(ad, yas)    # str.format
"%s %d" % (ad, yas)        # C'deki printf'e benzer % biçimlendirme
```

## 4. Örnek: kullanıcıdan veri alıp hesaplama

```python
fiyat = float(input("Birim fiyat: "))
adet = int(input("Adet: "))
tutar = fiyat * adet
print(f"Tutar: {tutar:.2f} TL")
print(f"KDV (%20): {tutar * 0.20:.2f} TL")
print(f"Toplam: {tutar * 1.20:.2f} TL")
```

12.50 ve 3 girilirse: Tutar 37.50, KDV 7.50, Toplam 45.00 TL.

## Sınavda nasıl çıkar?

- `input` sonrası `+` işleminin sonucu (metin birleştirme mi toplama mı?).
- `int()`/`float()` dönüşümü ve `ValueError`.
- f-string biçimli çıktıyı karakter karakter yazma: `:.2f`, `:5d`, `:<10`, `:05d`, `:^6`.
- `split()` ve `map(int, …)` ile tek satırda çok değer okuma.
- Kullanıcıdan veri alıp hesap yapan kısa programlar.
