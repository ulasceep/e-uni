# 7. Hafta: Vize Tekrarı

## kolay

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 10, b = 3;
printf("%d %d", a / b, a % b);
```
- 3.33 1
* 3 1
- 3 0
- 1 3
- 3.3 0.1
> Tam sayı bölmesi 3, kalan 1.

? coktan
Hangisi C de geçerli bir yorum satırıdır?
- # yorum
* // yorum
- -- yorum
- ' yorum
- <!-- yorum -->
> C de // tek satır, /* … */ çok satırlı yorumdur.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 4;
if (x > 3 && x < 5) printf("A");
else printf("B");
```
* A
- B
- AB
- Hiçbir şey
- 4
> 4, 3 ile 5 arasındadır.

? coktan
Bir programın her C dosyasında bulunması gereken ve çalışmanın başladığı fonksiyon hangisidir?
- start
- begin
* main
- init
- run
> Programın çalışması main fonksiyonundan başlar.

? coktan
Aşağıdaki döngü kaç kez çalışır?
```c
int i = 5;
while (i > 0) i -= 2;
```
- 2
* 3
- 4
- 5
- Sonsuz
> i: 5 → 3 → 1 → −1; üç kez çalışır.

? dy
`printf` fonksiyonunu kullanmak için `#include <stdio.h>` satırı gereklidir.
= doğru
> printf ve scanf standart giriş/çıkış kütüphanesinde bildirilir.

? dy
C de `if (x == 1 || 2)` ifadesi "x, 1 veya 2 ise" anlamına gelir.
= yanlış
> İfade (x == 1) || 2 olarak değerlendirilir ve 2 her zaman doğru olduğundan koşul her zaman sağlanır; doğrusu x == 1 || x == 2.

? klasik
Kullanıcıdan alınan bir tam sayının basamak sayısını bulan programı yazınız (negatif sayılar ve 0 da doğru sonuç vermeli).
= int n; scanf("%d", &n); if (n < 0) n = -n; int b = 0; do { b++; n /= 10; } while (n > 0); printf("%d", b);. do-while kullanıldığı için 0 için de 1 basamak bulunur; negatif sayı önce pozitife çevrilir. Puanlama: döngü ile 10 a bölme (5), 0 durumu (2), negatif durum (2), çıktı (1).
> while ile yazılırsa n = 0 için ayrıca kontrol gerekir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i, s = 1;
for (i = 1; i <= 4; i++) s *= i;
printf("%d %d", i, s);
```
- 4 24
* 5 24
- 5 120
- 4 6
- 5 10
> Döngüden çıkınca i = 5 tir; s = 1·2·3·4 = 24.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 15;
switch (x % 4) {
    case 0: printf("A"); break;
    case 3: printf("B");
    case 1: printf("C"); break;
    default: printf("D");
}
```
- B
* BC
- BCD
- C
- D
> 15 % 4 = 3; case 3 te break olmadığı için case 1 e düşer.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 2, b = 3;
a = a + b;
b = a - b;
a = a - b;
printf("%d %d", a, b);
```
- 2 3
* 3 2
- 5 2
- 5 3
- 0 0
> Geçici değişken olmadan iki değeri yer değiştirme yöntemidir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int k = 0;
for (int i = 0; i < 4; i++)
    for (int j = 0; j < i; j++)
        k++;
printf("%d", k);
```
- 4
* 6
- 10
- 16
- 3
> 0 + 1 + 2 + 3 = 6.

? coktan
`printf("%d", 7 > 3 > 1);` ne yazdırır?
* 0
- 1
- 7
- 3
- Derleme hatası
> Soldan sağa: (7 > 3) = 1, sonra 1 > 1 = 0. Matematiksel zincir karşılaştırma C de çalışmaz.

? dy
`int x; printf("%d", x);` kodu her zaman 0 yazdırır.
= yanlış
> İlk değer verilmemiş yerel değişkenin değeri belirsizdir (çöp değer).

? dy
Aşağıdaki iki koşul eşdeğerdir: `if (!(x > 5))` ve `if (x <= 5)`.
= doğru
> > operatörünün olumsuzu <= dir.

? klasik
Aşağıdaki programın çıktısını adım adım izleyerek bulunuz.
```c
int n = 6, i = 1, s = 0;
while (i <= n) {
    if (i % 2 == 0) s += i;
    else s -= i;
    i++;
}
printf("%d", s);
```
= i = 1: s = −1; i = 2: s = 1; i = 3: s = −2; i = 4: s = 2; i = 5: s = −3; i = 6: s = 3. Çıktı: 3. Puanlama: her doğru adım 1,5 puan (9), sonuç 1 puan.
> Çift sayılar eklenip tekler çıkarıldığı için sonuç n/2 = 3 tür.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 0, s = 0;
while (i++ < 5) s += i;
printf("%d %d", i, s);
```
- 5 10
* 6 15
- 5 15
- 6 10
- 6 21
> Koşulda i önce karşılaştırılıp sonra artar: gövde i = 1..5 ile çalışır (s = 15); son kontrol 5 < 5 yanlış olurken i 6 olur.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 5, y = 0;
y = x++ + x++;
```
- y = 10
- y = 11
- y = 12
* Tanımsız davranış: x aynı ifadede sıra noktası olmadan iki kez değiştirilmektedir
- Derleme hatası
> Derleyiciler farklı sonuç üretebilir; böyle ifadelerden kaçınılmalıdır.

? coktan
Aşağıdaki kod hangi sayıyı yazdırır?
```c
int n = 100, c = 0;
for (int i = 1; i <= n; i++)
    if (n % i == 0) c++;
printf("%d", c);
```
- 4
- 8
* 9
- 10
- 12
> 100 ün bölenleri: 1, 2, 4, 5, 10, 20, 25, 50, 100 → 9.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 1;
for (int i = 0; i < 3; i++) {
    int a = 10;
    a++;
}
printf("%d", a);
```
* 1
- 11
- 13
- 4
- Derleme hatası
> Döngü içindeki a ayrı bir yerel değişkendir ve dışarıdaki a yı gölgeler; dış a değişmez.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 10;
int y = (x > 5) + (x > 8) + (x > 12);
printf("%d", y);
```
- 0
- 1
* 2
- 3
- 10
> Karşılaştırmalar 1 veya 0 döndürür: 1 + 1 + 0 = 2.

? dy
`for (int i = 0; i < 10; i++); { printf("X"); }` kodu "X" i bir kez yazdırır.
= doğru
> for satırının sonundaki ; boş gövdedir; süslü parantezli blok döngüden sonra bir kez çalışır.

? dy
`char c = '7'; int d = c - '0';` sonrası d nin değeri 7 dir.
= doğru
> Rakam karakterlerinin ASCII kodları ardışıktır; '7' − '0' = 7.

? klasik
Kullanıcıdan bir n alıp n basamaklı tüm Armstrong sayılarını (basamaklarının n. kuvvetleri toplamı kendisine eşit olan; ör. 153 = 1³ + 5³ + 3³) bulan programı tasarlayınız. Döngüleri ve kullandığınız yardımcı değişkenleri açıklayınız.
= Alt sınır 10^(n−1), üst sınır 10^n − 1 döngüyle hesaplanır (n = 1 için 1..9 veya 0..9). Her sayı x için: t = x, toplam = 0; t > 0 olduğu sürece d = t % 10, toplam += d^n (iç döngüyle veya pow ile, tam sayı olarak), t /= 10. toplam == x ise yazdır. n = 3 için 153, 370, 371, 407 bulunur. Puanlama: aralığın doğru belirlenmesi (2), basamak ayırma döngüsü (3), kuvvet hesabı (2), karşılaştırma ve çıktı (2), örnek sonuçlar (1).
> pow() double döndürdüğü için yuvarlama hatalarına karşı tam sayı ile kuvvet hesaplamak daha güvenlidir.
