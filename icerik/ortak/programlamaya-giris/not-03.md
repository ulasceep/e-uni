# Değişkenler, Veri Tipleri ve Operatörler

Bir program verileri **değişkenlerde** saklar ve onları **operatörlerle** işler. Bu hafta C'nin temel veri tiplerini, değişken tanımlama
kurallarını, aritmetik operatörleri (özellikle **tam sayı bölmesi** ve **mod**), işlem önceliğini, artırma/azaltma operatörlerini ve tür
dönüşümünü öğreneceğiz. Sınavlarda en çok "çıktı ne olur?" sorusu bu konudan gelir.

## 1. Değişken tanımlama

```c
int yas;            // tanımlama
yas = 19;           // atama
int not1 = 85;      // tanımlarken ilk değer verme
double ort = 0.0, toplam = 0.0;
```

### Adlandırma kuralları

- Harf veya `_` ile başlar; harf, rakam ve `_` içerebilir.
- Boşluk, `-`, Türkçe karakter (ç, ğ, ı, ö, ş, ü) kullanılmamalıdır.
- Anahtar kelimeler (`int`, `return`, `if`, `while`…) ad olamaz.
- **Büyük-küçük harf duyarlı**: `toplam` ve `Toplam` farklıdır.

Geçerli: `sayi1`, `_gecici`, `ogrenciSayisi` · Geçersiz: `1sayi`, `ogrenci sayisi`, `int`, `not-ort`

> ⚠️ İlk değer verilmemiş yerel değişkenin içinde **rastgele (çöp) değer** vardır. Toplam/sayaç değişkenlerine mutlaka başlangıç değeri verin.

## 2. Temel veri tipleri

| Tip | Tipik boyut | Ne saklar | printf |
|---|---|---|---|
| `char` | 1 bayt | Tek karakter (aslında küçük tam sayı) | `%c` |
| `int` | 4 bayt | Tam sayı (≈ ±2,1 milyar) | `%d` |
| `float` | 4 bayt | Ondalıklı sayı (~7 basamak hassasiyet) | `%f` |
| `double` | 8 bayt | Ondalıklı sayı (~15 basamak) | `%f` (printf), `%lf` (scanf) |

- `sizeof(tip)` bir tipin bayt cinsinden boyutunu verir.
- `short`, `long`, `long long`, `unsigned` niteleyicileri aralığı değiştirir. `unsigned char` 0–255 arası değer alır.
- Karakterler **ASCII** kodlarıyla saklanır: `'A'` = 65, `'a'` = 97, `'0'` = 48.

### Sabitler

```c
const double PI = 3.14159;   // değiştirilemez değişken
#define KDV 0.20             // ön işlemci sabiti
```

## 3. Aritmetik operatörler

| Operatör | Anlamı | Örnek | Sonuç |
|---|---|---|---|
| `+ - *` | Toplama, çıkarma, çarpma | `3 * 4` | 12 |
| `/` | Bölme | `7 / 2` | **3** (iki tam sayı ⇒ tam sayı bölmesi) |
| `/` | Bölme | `7 / 2.0` | 3.5 |
| `%` | Kalan (mod) — yalnızca tam sayılar | `7 % 2` | 1 |

> ⚠️ İki **int**'in bölümü **ondalık kısmı atılmış** int'tir. `1 / 3` = 0. Bu, sınavlarda en sık yapılan hatadır.

Negatif sayılarda C, bölümü **sıfıra doğru** keser: `-7 / 2` = −3, `-7 % 2` = −1.

### Bölme ve mod ile basamak ayırma

```c
int t = 1234;
t / 100   // 12  (ilk iki basamak)
t % 100   // 34  (son iki basamak)
t % 10    // 4   (birler basamağı)
```

Saniyeyi saat-dakika-saniyeye çevirme (3725 s): `3725 / 3600` = 1 saat, `3725 % 3600 / 60` = 2 dakika, `3725 % 60` = 5 saniye.

## 4. İşlem önceliği

| Öncelik | Operatörler | Yön |
|---|---|---|
| 1 (en yüksek) | `()` | |
| 2 | `++ --` (önek), `-` (tekli), `(tip)` | sağdan sola |
| 3 | `* / %` | soldan sağa |
| 4 | `+ -` | soldan sağa |
| 5 (en düşük) | `= += -= *= /= %=` | sağdan sola |

Örnekler:

- `2 + 3 * 4 - 6 / 2` = 2 + 12 − 3 = **11** {{neden: Önce çarpma ve bölme, sonra soldan sağa toplama ve çıkarma yapılır}}
- `10 - 4 - 3` = (10 − 4) − 3 = **3** (soldan sağa)
- `17 % 5 * 2` = 2 · 2 = **4** (aynı öncelik, soldan sağa)
- `(2 + 3) * (4 - 6) / 2` = 5 · (−2) / 2 = **−5** {{neden: Önce parantez içleri, sonra soldan sağa çarpma ve bölme yapılır}}

## 5. Atama ve bileşik atama

```c
int x = 5;
x += 3;   // x = x + 3 → 8
x *= 2;   // x = x * 2 → 16
x %= 5;   // x = x % 5 → 1
```

## 6. Artırma ve azaltma (++ / --)

| İfade | Anlamı |
|---|---|
| `a++` (sonek) | Önce **eski değeri kullan**, sonra artır |
| `++a` (önek) | Önce **artır**, sonra yeni değeri kullan |

```c
int a = 5, b;
b = a++;   // b = 5, a = 6
a = 5;
b = ++a;   // b = 6, a = 6
```

> ⚠️ Aynı değişkeni bir ifadede birden fazla kez değiştirmek (`x = x++`, `a++ + a++`) **tanımsız davranıştır**; derleyiciye göre farklı sonuç verir. Böyle kod yazmayın.

## 7. Tür dönüşümü

### Otomatik (örtük) dönüşüm

- Bir işlemde int ile double birlikte varsa int **double'a yükseltilir**: `7 / 2.0` = 3.5.
- Ondalıklı bir değer int değişkene atanırsa ondalık kısım **atılır** (yuvarlanmaz): `int k = 3.7;` → 3.

### Açık dönüşüm (cast)

```c
int a = 10, b = 3;
(float)a / b      // 3.333333  (önce a float'a çevrilir)
(float)(a / b)    // 3.000000  (önce tam sayı bölmesi, sonra çevirme)
(int)9.99         // 9
```

> 💡 Ortalama hesaplarken `toplam / adet` yerine `(double)toplam / adet` yazın.

### Karakter aritmetiği

- `'A' + 2` = 67, `printf("%c", 'A' + 2)` → **C**
- Rakam karakterini sayıya çevirme: `'7' - '0'` = 7
- Küçük–büyük harf farkı: `'a' - 'A'` = 32

## Sınavda nasıl çıkar?

- Tam sayı bölmesi ve mod içeren ifadelerin değeri.
- `a++` / `++a` sonrası değişken değerleri.
- Cast'in yerine göre değişen sonuç: `(float)a / b` ile `(float)(a / b)`.
- Geçerli/geçersiz değişken adları; uygun veri tipini seçme.
- Basamak ayırma, saniye → saat/dakika gibi `/` ve `%` uygulamaları.
