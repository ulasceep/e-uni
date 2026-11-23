# 3. Hafta: Operatörler, İfadeler, Giriş/Çıkış

## kolay

? coktan
`17 % 5` ifadesinin değeri nedir?
- 3
* 2
- 3.4
- 5
- 0
> % kalan operatörüdür: 17 = 3·5 + 2.

? coktan
`2 + 3 * 4` ifadesinin değeri nedir?
- 20
* 14
- 24
- 9
- 11
> Çarpmanın önceliği toplamadan yüksektir: 2 + 12 = 14.

? coktan
C de "eşit mi" karşılaştırması için hangi operatör kullanılır?
- =
* ==
- ===
- :=
- equals
> = atama, == karşılaştırma operatörüdür.

? coktan
Bir tam sayıyı ekrana yazdırmak için printf te hangi biçim belirteci kullanılır?
* %d
- %f
- %c
- %s
- %lf
> %d işaretli tam sayı, %f ondalıklı, %c karakter, %s metin içindir.

? coktan
Kullanıcıdan bir tam sayı okumak için doğru scanf çağrısı hangisidir?
- scanf("%d", x);
* scanf("%d", &x);
- scanf(x);
- scanf("%f", &x);
- scanf("%d", *x);
> scanf değişkenin adresine (&x) ihtiyaç duyar.

? dy
`&&` (VE) operatöründe her iki koşul da doğruysa sonuç doğru (1) olur.
= doğru
> VE işlemi ancak tüm işlenenler doğruysa doğrudur.

? dy
C de `x += 3` ifadesi `x = 3` ile aynı anlamdadır.
= yanlış
> x += 3, x = x + 3 demektir.

? klasik
Kullanıcıdan bir dairenin yarıçapını okuyup alanını ve çevresini iki ondalık basamakla yazdıran bir C programı yazınız.
= #include <stdio.h> ile başlanır. main içinde double r; printf("Yaricap: "); scanf("%lf", &r); double alan = 3.14159 * r * r; double cevre = 2 * 3.14159 * r; printf("Alan: %.2f\nCevre: %.2f\n", alan, cevre); return 0;. Puanlama: doğru okuma (scanf, %lf, &) (3), doğru formüller (4), iki basamaklı çıktı (3).
> double okurken %lf, yazdırırken %f (veya %.2f) kullanılır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 5;
int y = x++ + 2;
printf("%d %d", x, y);
```
- 5 7
* 6 7
- 6 8
- 5 8
- 7 7
> x++ önce mevcut değeri (5) kullanır, sonra x i 6 yapar: y = 5 + 2 = 7.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 5;
int y = ++x + 2;
printf("%d %d", x, y);
```
- 5 7
- 6 7
* 6 8
- 5 8
- 7 8
> ++x önce artırır (6), sonra kullanır: y = 6 + 2 = 8.

? coktan
`10 - 4 - 3` ifadesinin değeri nedir?
* 3
- 9
- 11
- -3
- 1
> Çıkarma soldan sağa birleşir: (10 − 4) − 3 = 3.

? coktan
`!(5 > 3) || (2 == 2)` ifadesinin değeri nedir?
- 0
* 1
- 2
- 5
- Derleme hatası
> !(1) = 0, (2 == 2) = 1; 0 || 1 = 1.

? coktan
`printf("%5.2f|", 3.14159);` çıktısı nedir? (boşluklar · ile gösterilmiştir)
- 3.14|
* ·3.14|
- 3.14159|
- ···3.1|
- 00003.14|
> Toplam genişlik 5, iki ondalık: "3.14" 4 karakterdir, başına bir boşluk eklenir.

? dy
`int a = 10; a = a++ ;` gibi bir değişkeni aynı ifadede birden fazla değiştiren kodlar C de tanımsız davranıştır.
= doğru
> Sıra noktası (sequence point) olmadan aynı nesneyi iki kez değiştirmek tanımsızdır.

? dy
`5 / 2 * 2` ifadesinin değeri 5 tir.
= yanlış
> Soldan sağa: 5 / 2 = 2 (tam sayı bölmesi), 2 * 2 = 4.

? klasik
Aşağıdaki kodun çıktısını adım adım açıklayarak bulunuz.
```c
int a = 3, b = 4, c;
c = a++ * --b;
printf("%d %d %d", a, b, c);
```
= a++ işlemde 3 değerini kullanır, sonra a = 4 olur. --b önce azaltır: b = 3 ve 3 kullanılır. c = 3 * 3 = 9. Çıktı: 4 3 9. Puanlama: a++ (3), --b (3), c ve çıktı (4).
> Sonek (postfix) operatör eski değeri, önek (prefix) operatör yeni değeri döndürür.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 0, b = 5;
if (a != 0 && b / a > 1) printf("A");
else printf("B");
```
- A
* B
- Çalışma zamanı hatası (sıfıra bölme)
- AB
- Derleme hatası
> && kısa devre yapar: a != 0 yanlış olduğundan b / a hiç hesaplanmaz.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 7;
printf("%d", x & 3);
```
- 7
- 4
* 3
- 1
- 0
> Bit düzeyinde VE: 0111 & 0011 = 0011 = 3.

? coktan
`int x = 1 << 4;` sonrası x kaçtır?
- 4
- 5
- 8
* 16
- 32
> 1 sola 4 bit kaydırılır: 2⁴ = 16.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 5, b = 3;
int m = (a > b) ? a - b : b - a;
printf("%d", m * (a == 5));
```
- 0
* 2
- -2
- 5
- 8
> a > b olduğundan m = 2; (a == 5) değeri 1; 2 * 1 = 2.

? coktan
`scanf("%d %d", &a, &b);` çağrısına kullanıcı "12 abc" girerse scanf ne döndürür?
- 0
* 1
- 2
- -1
- 12
> scanf başarıyla okunan öğe sayısını döndürür; yalnızca ilk sayı okunabilmiştir.

? dy
`x = y = 5;` ifadesi sağdan sola değerlendirilir ve hem x hem y yi 5 yapar.
= doğru
> Atama operatörü sağdan sola birleşir: x = (y = 5).

? dy
`a & b` ile `a && b` her zaman aynı sonucu verir.
= yanlış
> & bitlerle VE yapar, && mantıksal VE dir. Örneğin 1 & 2 = 0 ama 1 && 2 = 1.

? klasik
Kullanıcıdan saniye cinsinden bir süre alıp bunu saat, dakika ve saniyeye çeviren programı yazınız (ör. 3725 → 1 saat 2 dakika 5 saniye). Kullandığınız operatörleri açıklayınız.
= int t; scanf("%d", &t); int saat = t / 3600; int dakika = (t % 3600) / 60; int saniye = t % 60; printf("%d saat %d dakika %d saniye", saat, dakika, saniye);. Tam sayı bölmesi (/) tam kısmı, kalan operatörü (%) artan kısmı verir. 3725 / 3600 = 1, 3725 % 3600 = 125, 125 / 60 = 2, 3725 % 60 = 5. Puanlama: doğru giriş (2), doğru / ve % kullanımı (6), örnek doğrulaması (2).
> Aynı mantık para üstü hesaplama gibi birçok problemde kullanılır.
