# Fonksiyonlar

Program büyüdükçe her şeyi `main` içine yazmak hem okunmaz hem de aynı kodu tekrar tekrar yazmaya yol açar. **Fonksiyon**, belirli bir işi
yapan, adı olan ve tekrar tekrar çağrılabilen kod bloğudur. Bu hafta fonksiyon tanımlamayı, prototipi, parametre ve dönüş değerini,
**değer ile çağırmayı**, yerel/global değişkenleri ve `static` değişkenleri öğreneceğiz.

## 1. Neden fonksiyon?

- **Tekrarı önler**: Aynı işlemi bir kez yaz, istediğin kadar çağır.
- **Böl ve yönet**: Büyük problemi küçük, test edilebilir parçalara ayır.
- **Okunabilirlik**: `if (asal(n))` kodu kendini açıklar.
- Hazır kütüphane fonksiyonları: `printf`, `scanf`, `sqrt`, `pow`, `abs`…

## 2. Fonksiyon tanımı

```c
dönüş_tipi fonksiyon_adı(parametre_listesi) {
    gövde
    return değer;
}
```

```c
int kare(int x) {
    return x * x;
}

int main(void) {
    printf("%d\n", kare(3) + kare(4));   // 25
    return 0;
}
```

- **Parametre** (biçimsel parametre): tanımdaki `x`. **Argüman** (gerçek parametre): çağrıdaki `3`.
- `return` fonksiyonu **hemen sonlandırır** ve değeri çağırana döndürür.
- Değer döndürmeyen fonksiyon: **`void`**. Parametre almayan: `(void)`.

```c
void yildizYaz(int n) {
    for (int i = 0; i < n; i++) printf("*");
    printf("\n");
}
```

## 3. Prototip (bildirim)

Fonksiyon `main`'den **sonra** tanımlanacaksa, derleyiciye önceden tanıtılmalıdır:

```c
#include <stdio.h>

int maks(int a, int b);        // prototip: ad, dönüş tipi, parametre tipleri

int main(void) {
    printf("%d\n", maks(3, 9));
    return 0;
}

int maks(int a, int b) {       // tanım
    return a > b ? a : b;
}
```

> 💡 `#include <stdio.h>` aslında `printf` gibi fonksiyonların **prototiplerini** ekler.

## 4. Değer ile çağırma (call by value)

C'de argümanların **kopyası** fonksiyona gönderilir. Fonksiyon parametreyi değiştirse de çağırandaki değişken **değişmez**:

```c
void arttir(int x) {
    x++;
    printf("ic %d\n", x);   // ic 6
}

int main(void) {
    int a = 5;
    arttir(a);
    printf("dis %d\n", a);  // dis 5
}
```

> ⚠️ İki değişkeni takas eden `void takas(int a, int b)` fonksiyonu çağırandaki değerleri **değiştirmez**. Bunun için işaretçi
> (adres ile çağırma) gerekir; 12. haftada göreceğiz.

### Dönüş tipi ve dönüşüm

```c
double ort(int a, int b) { return (a + b) / 2; }   // ort(3, 4) = 3.000000 !
```

`(a + b) / 2` tam sayı bölmesidir (3); sonra double'a çevrilir. Doğrusu `(a + b) / 2.0`.

## 5. Kapsam: yerel ve global değişkenler

| Tür | Nerede tanımlanır | Nerede geçerli | Ömrü |
|---|---|---|---|
| **Yerel** | Fonksiyon/blok içinde | Yalnızca o blokta | Blok bitince yok olur |
| **Global** | Tüm fonksiyonların dışında | Dosyanın her yerinde | Program boyunca |
| **static yerel** | Fonksiyon içinde `static` ile | Yalnızca o fonksiyonda | Program boyunca; değerini korur |

```c
int g = 10;                 // global
void gdeg(void) { g += 5; }
// gdeg(); gdeg(); → g = 20
```

- Aynı adlı yerel değişken global olanı **gölgeler** (o blok içinde yereli kullanılır).
- Global değişkenler kullanışlı görünse de her fonksiyon değiştirebildiği için hata bulmayı zorlaştırır; **parametre ve dönüş değeri** tercih edin.

### static değişken

```c
int sayac(void) {
    static int c = 0;   // yalnızca ilk çağrıda 0 yapılır
    c++;
    return c;
}
// sayac(); sayac(); sayac() → 3
```

`static` olmadan her çağrıda `c = 0` yapılır ve fonksiyon hep 1 döndürür.

## 6. Fonksiyonların birbirini çağırması

```c
maks(maks(3, 9), maks(7, 2))   // maks(9, 7) = 9
topla(kare(2), topla(1, 2))    // topla(4, 3) = 7
```

İç çağrılar **önce** değerlendirilir; sonuçları dıştaki fonksiyona argüman olur.

## 7. Sık kullanılan kütüphane fonksiyonları

| Başlık | Fonksiyonlar |
|---|---|
| `math.h` | `sqrt`, `pow`, `fabs`, `sin`, `cos`, `floor`, `ceil`, `round` (gcc'de `-lm`) |
| `stdlib.h` | `abs`, `rand`, `srand`, `exit` |
| `ctype.h` | `isdigit`, `isalpha`, `toupper`, `tolower` |

## 8. Örnek fonksiyonlar

```c
int asal(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int ebob(int a, int b) {
    while (b != 0) { int t = a % b; a = b; b = t; }
    return a;
}
// ekok(a, b) = a / ebob(a, b) * b
```

## Sınavda nasıl çıkar?

- Değer ile çağırma: fonksiyon parametreyi değiştirince çağırandaki değişken ne olur?
- static ve global değişkenli çıktı soruları.
- İç içe fonksiyon çağrılarının değeri.
- Prototip nedir, neden gerekir?
- asal, faktöriyel, ebob, üs, mutlak değer, ters çevirme gibi fonksiyonları yazma.
