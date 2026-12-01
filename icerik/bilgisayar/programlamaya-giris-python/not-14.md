# Dosya İşlemleri ve Final Tekrarı

Şimdiye kadar programlarımızın verisi program kapanınca kayboluyordu. **Dosyalar** veriyi kalıcı olarak saklar: öğrenci kayıtları,
ayarlar, raporlar, oyun skorları… Bu hafta `open` ile dosya açmayı, kipleri, **`with` ile güvenli kullanımı**, okuma (`read`, `readline`,
`readlines`, satır satır döngü) ve yazma (`write`, `print(file=…)`) yöntemlerini, CSV dosyalarını ve dosya hatalarını öğreneceğiz. Sonda
dönemin tamamını kapsayan bir **final tekrarı** var.

## 1. Dosya açma ve kipler

```python
f = open("notlar.txt", "r", encoding="utf-8")
icerik = f.read()
f.close()
```

| Kip | Anlamı | Dosya yoksa | Dosya varsa |
|---|---|---|---|
| `"r"` (varsayılan) | Okuma | **FileNotFoundError** | Baştan okunur |
| `"w"` | Yazma | Oluşturulur | **İçeriği silinir** |
| `"a"` | Sona ekleme | Oluşturulur | Sonuna eklenir |
| `"r+"` | Okuma + yazma | Hata | Korunur |
| `"x"` | Yalnızca yeni dosya | Oluşturulur | **FileExistsError** |

İkili dosyalar için `"rb"`, `"wb"`. Türkçe karakterler için `encoding="utf-8"` vermek iyi bir alışkanlıktır.

> ⚠️ `"w"` ile açmak dosyayı **anında boşaltır**. Veri eklemek için `"a"` kullanın.

## 2. with: güvenli dosya kullanımı

```python
with open("notlar.txt", "w", encoding="utf-8") as f:
    f.write("Ali 70\n")
    f.write("Ayse 90\n")
    print("Can 50", file=f)      # print ile de yazılabilir
# with bloğundan çıkınca dosya OTOMATİK kapanır (hata olsa bile)
```

`with` kullanmak `close()`'u unutma riskini ortadan kaldırır; kapatılmayan dosyada yazılanlar diske ulaşmayabilir.

- `write` yalnızca **string** alır ve **satır sonu eklemez**; `"\n"` sizin eklemeniz gerekir. Yazılan karakter sayısını döndürür.
- `f.writelines(["a\n", "b\n"])` bir listeyi yazar (yine satır sonu eklemez).

## 3. Okuma yöntemleri

Dosyada `"Ali 70\nAyse 90\nCan 50\n"` varken:

| Yöntem | Sonuç |
|---|---|
| `f.read()` | Tüm içerik tek string: `'Ali 70\nAyse 90\nCan 50\n'` |
| `f.readline()` | Bir satır (sonundaki `\n` dahil): `'Ali 70\n'` |
| `f.readlines()` | Satır listesi: `['Ali 70\n', 'Ayse 90\n', 'Can 50\n']` |
| `for satir in f:` | Satır satır gezme (büyük dosyalar için en verimlisi) |
| `f.read().splitlines()` | `\n`'siz satır listesi |

Satırlardaki `\n`'yi atmak için `satir.strip()`.

### Dosyadan veri işleme

```python
toplam = adet = 0
with open("notlar.txt", encoding="utf-8") as f:
    for satir in f:
        ad, notu = satir.split()
        toplam += int(notu)
        adet += 1
print(adet, toplam, toplam / adet)    # 3 210 70.0
```

> ⚠️ Dosyadan okunan her şey **string**'tir; sayı olarak kullanmak için `int()`/`float()` gerekir.

## 4. Dosya hataları

```python
try:
    with open("veri.txt", encoding="utf-8") as f:
        veri = f.read()
except FileNotFoundError:
    print("Dosya bulunamadı")
```

Dosya işlemleri dış dünyaya bağlıdır (dosya silinmiş, izin yok, disk dolu); `try/except` ile korunmalıdır.

## 5. Klasik dosya programları

- **Satır / kelime / karakter sayma**: `len(s.splitlines())`, `len(s.split())`, `len(s)`.
- **Kopyalama ve dönüştürme**: `b.write(a.read().upper())` (iki dosya aynı `with` içinde açılabilir).
- **Arama**: belirli bir kelimenin geçtiği satır sayısı: `sum(1 for s in f if "hata" in s)`.
- **Sayılar**: `[int(x) for x in f.read().split()]` → toplam, en büyük. 1–10 karelerinin toplamı 385.
- **Kayıt ekleme**: `"a"` kipi.

## 6. CSV dosyaları

Virgülle ayrılmış değerler (Excel'den dışa aktarılabilir):

```python
toplam = 0
with open("urunler.csv", encoding="utf-8") as f:
    for satir in f:
        urun, adet, fiyat = satir.strip().split(",")
        toplam += int(adet) * float(fiyat)
# kalem,3,12.50 ve defter,2,40.00 → 117.5

import csv
with open("urunler.csv", newline="", encoding="utf-8") as f:
    for satir in csv.reader(f):      # tırnaklı alanları da doğru ayırır
        print(satir)                 # ['kalem', '3', '12.50']
```

## 7. Final tekrarı: dönemin özeti

| Hafta | Konu | Anahtar noktalar |
|---|---|---|
| 1 | Algoritma | Sonluluk, akış diyagramı, izleme tablosu |
| 2 | Python'a giriş | Yorumlayıcı, print (sep, end), girinti, hata türleri |
| 3 | Tipler, operatörler | **`/` float, `//` tam bölme**, `%`, `**` sağdan sola, `int()` keser |
| 4 | Girdi-çıktı | **input str döndürür**, `int(input())`, f-string `:.2f`, `:5d` |
| 5 | Koşullar | elif zinciri, `and/or/not`, **zincirleme karşılaştırma**, doğruluk değeri |
| 6 | Döngüler | `range` (bitiş dahil değil), break/continue, **döngü-else** |
| 7 | Fonksiyonlar | return/None, varsayılan parametre, **mutable/immutable**, global |
| 8 | Özyineleme | Temel durum, RecursionError, lru_cache, Hanoi |
| 9 | Listeler | Negatif indis, **dilimleme**, append/pop, sort/sorted, `b = a` tuzağı |
| 10 | tuple/set/dict | `(5,)`, küme işlemleri, `d.get(k, 0) + 1` ile sayma |
| 11 | String | **Değiştirilemez**, find/index, split/join, `[::-1]` |
| 12 | Üreteçler | `[ifade for x in L if k]`, zip, matris, **`[[0]*n]*m` tuzağı** |
| 13 | Modüller, hatalar | import, math/random, try/except/else/finally, raise |
| 14 | Dosyalar | **with**, kipler ("w" siler, "a" ekler), satır satır okuma, strip |

> 💡 Final stratejisi: Çıktı sorularında her satırı **izleme tablosuyla** takip edin; özellikle int/float/str tiplerine, dilim
> sınırlarına ve listelerin paylaşılıp paylaşılmadığına dikkat edin. Kod yazma sorularında önce girdi–işlem–çıktıyı belirleyin, sonra sınır
> durumlarını (boş liste, 0, geçersiz giriş, dosya yok) ekleyin.

## Sınavda nasıl çıkar?

- Kiplerin farkı; `write`'ın satır sonu eklemediği; `read/readline/readlines` sonuçları.
- Dosyadan kayıt okuyup toplam/ortalama/en büyük hesaplama; dosyaya rapor yazma.
- Satır/kelime sayma, büyük harfe çevirerek kopyalama, CSV toplamı.
- FileNotFoundError'ı yakalama; with'in faydası.
- Final: dönemin tüm konularını birleştiren program ve çıktı soruları.
