# Python Ortamı ve İlk Program

Geçen hafta algoritmaları sözde kodla yazdık. Bu hafta onları bilgisayarın çalıştırabileceği hâle getiriyoruz: **Python**. Python'un nasıl
çalıştığını (yorumlayıcı), programı nerede yazıp çalıştıracağımızı, `print` ile çıktı almayı, **girintinin** önemini ve hata türlerini
öğreneceğiz.

## 1. Neden Python?

- Sözdizimi sade ve okunaklıdır; sözde koda çok yakındır.
- Veri bilimi, yapay zekâ, web, otomasyon, bilimsel hesaplama gibi çok geniş bir alanda kullanılır.
- Zengin hazır kütüphaneleri vardır ("pilleri dahil" dil).
- Bellek yönetimi otomatiktir; yeni başlayan biri algoritmaya odaklanabilir.

## 2. Yorumlayıcı ve derleyici

| | Derleyici (C gibi) | Yorumlayıcı (Python) |
|---|---|---|
| Çalışma şekli | Tüm programı önce makine diline çevirir | Kodu satır satır okuyup çalıştırır |
| Çıktı | Ayrı bir çalıştırılabilir dosya | Ayrı dosya yok; `python dosya.py` ile çalışır |
| Hatalar | Sözdizimi hataları derlemede yakalanır | Hata, o satıra gelindiğinde ortaya çıkar (sözdizimi hataları hariç) |
| Hız | Genellikle daha hızlı | Genellikle daha yavaş ama geliştirmesi hızlı |

> 💡 Python aslında kodu önce **bayt koda** (.pyc) çevirir, sonra sanal makinede yorumlar. Ders kapsamında "yorumlanan dil" demek yeterlidir.

## 3. Python'u çalıştırmanın yolları

- **Etkileşimli kabuk (REPL)**: Komut satırında `python` (veya `python3`) yazınca `>>>` istemi çıkar; yazdığınız her satır anında çalışır.
  Hızlı denemeler için idealdir.
- **Betik (script)**: Kodu `ilk.py` dosyasına yazıp `python ilk.py` ile çalıştırmak.
- **IDE / düzenleyici**: IDLE (Python ile gelir), VS Code, PyCharm, Thonny; Jupyter defterleri.

## 4. İlk program

```python
print("Merhaba Dünya!")
```

Bu kadar! C'deki gibi `main`, `#include`, noktalı virgül gerekmez.

### print fonksiyonu

```python
print("Toplam:", 2 * 3 + 1)     # Toplam: 7   (değerler arasına boşluk koyar)
print(1, 2, sep="")             # 12          (ayırıcıyı değiştir)
print("Ad", "Soyad", sep="-")   # Ad-Soyad
print("A", end="")              # sonunda alt satıra geçmez
print("B")                      # → AB
print()                         # boş satır
print("a" * 3)                  # aaa
```

- `print` varsayılan olarak değerleri **boşlukla** ayırır (`sep=" "`) ve sonunda **alt satıra geçer** (`end="\n"`).
- Kaçış dizileri: `\n` yeni satır, `\t` sekme, `\\` ters eğik çizgi, `\"` çift tırnak.
- Stringler tek (`'...'`) veya çift (`"..."`) tırnakla yazılabilir: `print('Dosya yolu: "C:\\Belgeler"')`.

> ⚠️ `print(3 + 4)` → 7, ama `print("3" + "4")` → **34** (iki metin birleştirilir).

## 5. Yorumlar ve girinti

```python
# Bu bir yorum satırıdır; Python çalıştırmaz
"""
Üç tırnaklı metin çok satırlı açıklama
(belge dizisi) için kullanılır.
"""
```

**Girinti (indentation)** Python'da süs değildir, **sözdiziminin parçasıdır**. C'de bloklar `{ }` ile, Python'da girintiyle belirlenir:

```python
if 5 > 3:
    print("buyuk")     # 4 boşluk içeride: if bloğunun parçası
print("bitti")         # girintisiz: bloğun dışında
```

Girinti hatalıysa `IndentationError` alınır. Standart: **4 boşluk**; sekme ile boşluk karıştırılmamalıdır.

## 6. Hata türleri

| Tür | Ne zaman? | Örnek | Mesaj |
|---|---|---|---|
| **Sözdizimi hatası** | Program hiç çalışmadan | `print("x"` | `SyntaxError` |
| **Girinti hatası** | Program çalışmadan | if'ten sonra girintisiz satır | `IndentationError` |
| **Çalışma zamanı hatası** (istisna) | O satır çalıştığında | `print(5 / 0)` | `ZeroDivisionError` |
| | | `pritn("x")` | `NameError` |
| | | `"a" + 5` | `TypeError` |
| **Mantık hatası** | Program çalışır, sonuç yanlış | Ortalamada `a + b / 2` | Mesaj yok! |

Hata mesajı (**traceback**) hatanın türünü ve **satır numarasını** gösterir; en alt satırını okuyarak başlayın.

> ⚠️ a = 4, b = 6 iken `a + b / 2` = 7.0 (yanlış), `(a + b) / 2` = 5.0 (doğru). Mantık hatalarını yalnızca test ederek bulabilirsiniz.

## 7. Python sürümü

Günümüzde **Python 3** kullanılır. Eski Python 2'de `print "x"` yazılırdı; Python 3'te `print` bir fonksiyondur ve parantez zorunludur.

## Sınavda nasıl çıkar?

- Yorumlayıcı/derleyici farkı; Python'u çalıştırma yolları.
- `print` çıktısı: virgül (boşluk), `sep`, `end`, `\n`, `\t`, string birleştirme.
- Verilen koddaki hatanın türü (SyntaxError, NameError, TypeError, ZeroDivisionError, IndentationError, mantık hatası).
- Girintinin rolü.
