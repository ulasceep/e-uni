# Koşul Yapıları (if, switch)

Şimdiye kadar yazdığımız programlar her satırı sırayla çalıştırdı. Gerçek programlar ise **karar verir**: not 50'nin altındaysa "Kaldı",
değilse "Geçti". Bu hafta ilişkisel ve mantıksal operatörleri, `if`, `if-else`, `else if` zincirini, iç içe if'leri, `switch-case`
yapısını ve koşul operatörünü (`?:`) öğreneceğiz.

## 1. Doğru ve yanlış C'de nedir?

C'de (klasik C'de ayrı bir bool tipi yoktur):

- **0 → yanlış**, **0 dışındaki her değer → doğru** (−1 dahil).
- Karşılaştırma ve mantıksal operatörler sonuç olarak **1 (doğru)** veya **0 (yanlış)** üretir.

> 💡 C99'dan itibaren `#include <stdbool.h>` ile `bool`, `true`, `false` kullanılabilir; arka planda yine 1 ve 0'dır.

## 2. İlişkisel operatörler

| Operatör | Anlamı | Örnek (a = 5, b = 10) | Sonuç |
|---|---|---|---|
| `==` | Eşit mi | `a == b` | 0 |
| `!=` | Eşit değil mi | `a != b` | 1 |
| `<` `>` | Küçük / büyük | `a < b` | 1 |
| `<=` `>=` | Küçük eşit / büyük eşit | `a >= 5` | 1 |

> ⚠️ **`=` atama, `==` karşılaştırmadır.** `if (x = 0)` x'e 0 atar ve koşul her zaman yanlış olur; `if (x = 5)` her zaman doğrudur.
> Derleyici çoğunlukla yalnızca uyarı verir.

> ⚠️ Matematikteki `1 < x < 10` C'de böyle yazılmaz: `3 < 2 < 1` önce `3 < 2` = 0, sonra `0 < 1` = **1 (doğru!)** olur. Doğrusu: `x > 1 && x < 10`.

## 3. Mantıksal operatörler

| Operatör | Anlamı | Doğru olduğu durum |
|---|---|---|
| `&&` | VE | İki taraf da doğruysa |
| `\|\|` | VEYA | En az bir taraf doğruysa |
| `!` | DEĞİL | İfade yanlışsa |

Öncelik: `!` > aritmetik > ilişkisel > `&&` > `||` > atama. Örnek: `2 > 1 && 3 > 4 || 5 > 4` = (1 && 0) || 1 = **1**.

### Kısa devre değerlendirme

- `A && B`: A yanlışsa B **hiç hesaplanmaz**.
- `A || B`: A doğruysa B **hiç hesaplanmaz**.

```c
int i = 0, j = 0;
if (i++ && j++) { }   // i++ değeri 0 (yanlış) → j++ çalışmaz: i = 1, j = 0
```

Bu özellik güvenlik kontrolü için kullanılır: `if (b != 0 && a / b > 2)` — b sıfırsa bölme hiç yapılmaz.

## 4. if, if-else, else if

```c
if (not >= 50)
    printf("Gecti\n");
else
    printf("Kaldi\n");
```

```c
if (not >= 85)      printf("AA\n");
else if (not >= 70) printf("BB\n");
else if (not >= 50) printf("CC\n");
else                printf("FF\n");
```

- `else if` zincirinde **ilk doğru koşulun** bloğu çalışır, diğerleri atlanır.
- Birden fazla deyim varsa **süslü parantez** şarttır:

```c
if (u > 3) {
    u = u * 2;
    printf("buyuk\n");
}
```

> ⚠️ `if (g > 5);` — koşuldan sonraki **noktalı virgül** boş bir deyimdir; alttaki satır koşuldan bağımsız her zaman çalışır.

### Ayrı if'ler ile else if farkı

```c
int t = 15;
if (t > 10) printf("K");
if (t > 5)  printf("L");     // ayrı if: bu da kontrol edilir → "KL"

if (t > 10) printf("K");
else if (t > 5) printf("L"); // ilk doğru olunca durur → "K"
```

## 5. İç içe if ve "sarkan else"

```c
if (n > 5)
    if (n > 10) printf("C\n");
    else printf("D\n");
```

`else` **en yakın eşleşmemiş if**'e bağlanır (girintiye bakılmaz). n = 7 ise "D" yazılır; n = 3 ise hiçbir şey yazılmaz.
Karışıklığı önlemek için süslü parantez kullanın. {{neden:  ¦ Dış koşul sağlanmadığı için içteki else dalı da çalışmaz}}

## 6. switch-case

Bir tam sayı (veya karakter) ifadesinin değerine göre dallanma:

```c
switch (secim) {
    case 1:
        printf("Toplama\n");
        break;
    case 2:
        printf("Cikarma\n");
        break;
    default:
        printf("Gecersiz\n");
}
```

- `case` değerleri **sabit tam sayı / karakter** olmalı; aralık (`case 1..5`) veya ondalıklı sayı yazılamaz.
- **`break` unutulursa** eşleşen case'den sonra gelen tüm case'ler de çalışır (**fall-through**).
- `default` hiçbir case eşleşmezse çalışır; yeri herhangi bir yerde olabilir.

Fall-through örneği (k = 2):

```c
switch (k) {
    case 1: printf("bir ");
    case 2: printf("iki ");
    case 3: printf("uc "); break;
    default: printf("diger");
}
// çıktı: "iki uc "
```

Bilinçli fall-through: aynı işi yapan değerleri gruplamak.

```c
switch (c) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
        printf("unlu\n"); break;
    default:
        printf("unsuz\n");
}
```

## 7. Koşul operatörü (?:)

`koşul ? değer1 : değer2` — koşul doğruysa değer1, değilse değer2.

```c
int mutlak = (p >= 0) ? p : -p;
int enb = (a > b) ? a : b;
```

## 8. Ondalıklı sayıları karşılaştırma

`0.1 + 0.2 == 0.3` C'de **0 (yanlış)** verir; ondalıklı sayılar ikili sistemde tam gösterilemez. Bunun yerine farkın çok küçük olup olmadığına
bakın: `fabs(x - 0.3) < 1e-9`.

## Sınavda nasıl çıkar?

- `=` / `==` karışıklığı içeren kodun çıktısı.
- break'siz switch çıktısı.
- Kısa devre sonrası değişken değerleri.
- else'in hangi if'e ait olduğu.
- Not harfi, artık yıl, en büyük sayı, hesap makinesi (switch) programları.
