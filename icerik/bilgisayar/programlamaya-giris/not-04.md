# Girdi-Çıktı İşlemleri

Program kullanıcıyla **girdi** (klavyeden okuma) ve **çıktı** (ekrana yazma) üzerinden konuşur. Bu hafta `printf`'in biçimlendirme
yeteneklerini (alan genişliği, hassasiyet, hizalama), `scanf` ile veri okumayı ve sık yapılan hataları, ayrıca karakter tabanlı
`getchar`/`putchar` fonksiyonlarını öğreneceğiz.

## 1. printf ve biçim belirteçleri

```c
printf("biçim dizisi", değer1, değer2, ...);
```

Biçim dizisindeki her `%...` belirteci sırayla bir değerle eşleşir.

| Belirteç | Tür | Örnek | Çıktı |
|---|---|---|---|
| `%d` / `%i` | int | `printf("%d", 42)` | 42 |
| `%u` | unsigned int | `printf("%u", 10u)` | 10 |
| `%f` | double/float | `printf("%f", 3.5)` | 3.500000 |
| `%e` | Bilimsel gösterim | `printf("%e", 12345.678)` | 1.234568e+04 |
| `%c` | Karakter | `printf("%c", 72)` | H |
| `%s` | Karakter dizisi | `printf("%s", "ab")` | ab |
| `%x` / `%X` | 16'lık taban | `printf("%x", 255)` | ff |
| `%o` | 8'lik taban | `printf("%o", 8)` | 10 |
| `%%` | Yüzde işareti | `printf("%d%%", 50)` | 50% |

> 💡 `%f` varsayılan olarak noktadan sonra **6 basamak** yazar.

## 2. Alan genişliği, hassasiyet ve hizalama

Genel biçim: `%[bayrak][genişlik][.hassasiyet]tür`

| Biçim | Değer | Çıktı (köşeli parantez alan sınırı) |
|---|---|---|
| `%5d` | 42 | `[   42]` (sağa hizalı) |
| `%-5d` | 42 | `[42   ]` (sola hizalı) |
| `%05d` | 42 | `[00042]` (sıfırla doldur) |
| `%+d` | 5 | `[+5]` (işareti her zaman yaz) |
| `%.2f` | 3.14159 | `[3.14]` |
| `%8.3f` | 3.14159 | `[   3.142]` (toplam 8 karakter) |
| `%6.2f` | −1.5 | `[ -1.50]` |
| `%3d` | 12345 | `[12345]` (genişlik küçükse kesilmez) |
| `%.2s` | "merhaba" | `[me]` |

- Genişlik **en az** karakter sayısıdır; değer daha uzunsa tamamı yazılır.
- `.2f` hassasiyeti yuvarlayarak yazar: 3.14159 → 3.14, 2.567 → 2.57.

Tablo çıktısı örneği:

```c
printf("%-10s%6s\n", "Ders", "Not");
printf("%-10s%6.1f\n", "Fizik", 87.5);
printf("%-10s%6.1f\n", "Kimya", 92.0);
```

```
Ders         Not
Fizik       87.5
Kimya       92.0
```

## 3. scanf ile girdi

```c
int yas;
double boy;
scanf("%d", &yas);       // & : değişkenin adresi
scanf("%lf", &boy);      // double için %lf!
```

| Tür | scanf belirteci |
|---|---|
| int | `%d` |
| float | `%f` |
| double | **`%lf`** |
| char | `%c` (önceki satır sonunu atlamak için `" %c"`) |
| dizi (string) | `%s` (& gerekmez, boşlukta durur) |

- **`&` unutulursa** scanf değeri rastgele bir adrese yazmaya çalışır: program çökebilir veya yanlış çalışır.
- Birden çok değer: `scanf("%d %d", &a, &b);` boşluk, sekme veya Enter ile ayrılabilir.
- Biçim dizisindeki diğer karakterler girdide **aynen** beklenir: `scanf("%d/%d/%d", &g, &a, &y);` → `12/03/2025`.
- scanf **başarıyla okunan değer sayısını** döndürür; harf girilen yere sayı beklenirse 0 döner ve değişken değişmez.

```c
if (scanf("%d", &x) != 1) {
    printf("Gecersiz giris\n");
}
```

### Satır sonu tuzağı

```c
scanf("%d", &a);   // kullanıcı 5 yazıp Enter'a basar
scanf("%c", &c);   // c = '\n' olur!
```

`%d` sayıyı okur ama Enter'ın ürettiği `'\n'` girdide kalır; `%c` onu okur. Çözüm: **`scanf(" %c", &c);`** — baştaki boşluk tüm
boşluk karakterlerini (boşluk, sekme, yeni satır) atlar.

> ⚠️ `printf` için float ve double'ın ikisi de `%f` ile yazılır, ama `scanf` ile double okurken **`%lf`** gerekir.

## 4. Kaçış karakterleri (tekrar)

`\n` yeni satır, `\t` sekme, `\\` ters eğik çizgi, `\"` çift tırnak, `\'` tek tırnak, `\0` dizi sonu (null) karakteri.

## 5. getchar ve putchar

```c
int c = getchar();   // girdiden tek karakter okur (int döndürür; dosya sonunda EOF)
putchar(c);          // tek karakter yazar
putchar('\n');
```

- `printf("%c", 'a' - 32)` ve `putchar('a' - 32)` ikisi de **A** yazar.
- getchar her seferinde **bir karakter** (Enter dahil) okur.

## 6. printf'in dönüş değeri

printf yazdığı karakter sayısını döndürür: `printf("abc\n")` → 4 (a, b, c ve \n).

## Sınavda nasıl çıkar?

- Biçimli çıktıyı karakter karakter yazma: `%5d`, `%-5d`, `%05d`, `%.2f`, `%8.3f`.
- scanf'te `&` ve `%lf` hataları.
- `scanf("%d")` sonrası `%c` okuma tuzağı.
- scanf'in dönüş değeriyle girdi kontrolü.
- Kullanıcıdan veri alıp hesap yapan kısa programlar.
