# Döngüler (for, while, do-while)

Bilgisayarın asıl gücü aynı işi **binlerce kez yorulmadan** tekrarlamasıdır. Bu hafta C'nin üç döngü yapısını (`while`, `for`, `do-while`),
döngüyü erken bitiren `break` ve bir turu atlayan `continue` deyimlerini, iç içe döngüleri ve döngülerle yazılan klasik algoritmaları
(toplam, faktöriyel, basamak işlemleri, asal sayılar, desenler) öğreneceğiz.

## 1. while döngüsü

```c
int i = 0;
while (i < 3) {
    printf("%d ", i);
    i++;
}
// 0 1 2
```

- Koşul **her turdan önce** kontrol edilir; ilk seferde yanlışsa döngü **hiç çalışmaz**.
- Döngü içinde koşulu etkileyen bir değişiklik olmalıdır; yoksa **sonsuz döngü** oluşur.
- Tekrar sayısı **önceden bilinmediğinde** tercih edilir (ör. "kullanıcı 0 girene kadar").

## 2. for döngüsü

```c
for (başlangıç; koşul; güncelleme) {
    gövde
}
```

```c
for (i = 0; i < 5; i++) printf("%d ", i);   // 0 1 2 3 4, döngüden sonra i = 5
for (i = 10; i > 0; i -= 3) printf("%d ", i); // 10 7 4 1
```

Çalışma sırası: başlangıç (bir kez) → koşul → gövde → güncelleme → koşul → gövde → …

- Tekrar sayısı **belli** olduğunda tercih edilir.
- `for (int i = 0; …)` biçiminde tanımlanan i yalnızca döngü içinde geçerlidir (C99).
- Virgül operatörüyle birden çok değişken: `for (i = 1, s = 0; i <= 5; i++, s += 2)`.

> ⚠️ `for (i = 0; i < 3; i++);` — sondaki **noktalı virgül** döngünün gövdesidir (boş deyim). Alttaki blok döngüden sonra **bir kez** çalışır.

## 3. do-while döngüsü

```c
int i = 5;
do {
    printf("%d ", i);
    i++;
} while (i < 3);      // noktalı virgül zorunlu
// çıktı: 5  (koşul yanlış olsa bile bir kez çalıştı)
```

- Koşul **turdan sonra** kontrol edilir ⇒ gövde **en az bir kez** çalışır.
- Menü ve girdi doğrulama için idealdir:

```c
do {
    printf("1-5 arasi bir sayi girin: ");
    scanf("%d", &n);
} while (n < 1 || n > 5);
```

## 4. Hangi döngü ne zaman?

| Durum | Uygun döngü |
|---|---|
| Tekrar sayısı belli (1'den N'e kadar) | `for` |
| Bir koşul sağlanana kadar, belki hiç çalışmayabilir | `while` |
| En az bir kez çalışması gereken (menü, girdi kontrolü) | `do-while` |

Üç döngü birbirine dönüştürülebilir; seçim okunabilirlik içindir.

## 5. break ve continue

```c
for (i = 1; i <= 10; i++) {
    if (i == 5) break;      // döngüden tamamen çık
    printf("%d ", i);
}
// 1 2 3 4

for (i = 1; i <= 6; i++) {
    if (i % 3 == 0) continue;  // bu turun kalanını atla
    printf("%d ", i);
}
// 1 2 4 5
```

- `break` yalnızca **içinde bulunduğu** döngüden (veya switch'ten) çıkar; iç içe döngülerde dıştaki devam eder.
- `continue` for döngüsünde **güncelleme** adımına, while'da **koşula** atlar.

## 6. İç içe döngüler

```c
for (int a = 1; a <= 3; a++) {
    for (int b = 1; b <= a; b++) printf("*");
    printf("\n");
}
```

```
*
**
***
```

- Dış döngünün her turunda iç döngü **baştan sona** çalışır. 4 × 3 iç içe döngüde gövde **12** kez çalışır.
- `for (a = 0; a < 5; a++) for (b = a; b < 5; b++)` gövdesi 5 + 4 + 3 + 2 + 1 = **15** kez çalışır.

Piramit deseni (4 satır): satır r için `4 − r` boşluk ve `2r − 1` yıldız.

```
   *
  ***
 *****
*******
```

## 7. Döngü kalıpları

| Kalıp | Kod |
|---|---|
| Toplam | `s = 0; for (i = 1; i <= n; i++) s += i;` (n = 100 ⇒ 5050) |
| Çarpım (faktöriyel) | `f = 1; for (i = 1; i <= n; i++) f *= i;` (10! = 3 628 800) |
| Sayaç | `if (koşul) sayac++;` |
| Basamak gezme | `while (n > 0) { d = n % 10; n /= 10; }` |
| Sayıyı ters çevirme | `r = r * 10 + n % 10; n /= 10;` (1234 ⇒ 4321) |
| Fibonacci | `t = a + b; a = b; b = t;` |
| Asal kontrolü | `for (j = 2; j * j <= n; j++) if (n % j == 0) { asal = 0; break; }` |
| Nöbetçi (sentinel) | `while (scanf("%d", &x) == 1 && x != 0) { … }` |

> 💡 Faktöriyel hızla büyür: 13! int'e sığmaz. `long long` kullanın.

## 8. Döngü izleme

`int x = 100, cnt = 0; while (x > 1) { x /= 3; cnt++; }`

| tur | x | cnt |
|---|---|---|
| başlangıç | 100 | 0 |
| 1 | 33 | 1 |
| 2 | 11 | 2 |
| 3 | 3 | 3 |
| 4 | 1 | 4 |

Sonuç: x = 1, cnt = 4.

## Sınavda nasıl çıkar?

- Döngü kaç kez döner, çıktısı ne olur, döngüden sonra sayaç kaçtır?
- break/continue içeren kodun çıktısı.
- do-while ile while farkı (koşul baştan yanlışsa).
- Desen (yıldız/sayı üçgeni) yazdırma.
- Toplam, ortalama, en büyük, asal, mükemmel sayı, basamak işlemleri, EBOB programları.
