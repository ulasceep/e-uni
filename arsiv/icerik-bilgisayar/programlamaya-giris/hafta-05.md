# 5. Hafta: Döngüler

## kolay

? coktan
Aşağıdaki döngü kaç kez çalışır?
```c
for (int i = 0; i < 5; i++) printf("*");
```
- 4
* 5
- 6
- 0
- Sonsuz
> i = 0, 1, 2, 3, 4 için çalışır: 5 kez.

? coktan
Gövdesi en az bir kez çalışması garanti olan döngü hangisidir?
- for
- while
* do-while
- Hiçbiri
- Hepsi
> do-while da koşul gövdeden sonra kontrol edilir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 1;
while (i <= 3) {
    printf("%d ", i);
    i++;
}
```
- 0 1 2
* 1 2 3
- 1 2 3 4
- 1 2
- 3 2 1
> i = 1, 2, 3 yazılır; i = 4 olunca koşul yanlış olur.

? coktan
1 den 100 e kadar sayıların toplamını hesaplayan döngüde toplam değişkeninin başlangıç değeri ne olmalıdır?
* 0
- 1
- 100
- −1
- Başlangıç değeri gerekmez
> Toplayıcı değişkenler toplama işleminin etkisiz elemanı olan 0 dan başlar; çarpım için 1 dir.

? coktan
Aşağıdaki döngüde i nin son değeri (döngüden çıktıktan sonra) kaçtır?
```c
int i;
for (i = 0; i < 10; i += 3);
```
- 9
* 12
- 10
- 3
- 0
> i: 0, 3, 6, 9 → 12 olunca koşul yanlış olur; döngü gövdesi boştur (;).

? dy
for döngüsünün üç bölümü (başlangıç; koşul; artırım) isteğe bağlıdır; `for (;;)` sonsuz döngüdür.
= doğru
> Koşul bölümü boşsa her zaman doğru kabul edilir.

? dy
while döngüsünde koşul baştan yanlışsa gövde bir kez çalışır.
= yanlış
> while koşulu baştan kontrol eder; yanlışsa gövde hiç çalışmaz.

? klasik
Kullanıcıdan pozitif bir n alıp n! (faktöriyel) değerini for döngüsüyle hesaplayan programı yazınız. Hangi veri tipini seçtiğinizi gerekçelendiriniz.
= int n; scanf("%d", &n); unsigned long long f = 1; for (int i = 2; i <= n; i++) f *= i; printf("%llu", f);. Faktöriyel çok hızlı büyüdüğü için int (en fazla 12!) yerine 64 bitlik unsigned long long (en fazla 20!) seçilir. Puanlama: doğru döngü ve başlangıç değeri 1 (5), veri tipi gerekçesi (3), giriş/çıkış (2).
> 0! = 1 durumu da bu kodla doğru hesaplanır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int n = 1234, s = 0;
while (n > 0) {
    s += n % 10;
    n /= 10;
}
printf("%d", s);
```
- 1234
- 4321
* 10
- 4
- 24
> Basamaklar toplanır: 4 + 3 + 2 + 1 = 10.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 10;
do {
    printf("%d ", i);
    i++;
} while (i < 5);
```
- Hiçbir şey
* 10
- 10 11 12 13 14
- 5 6 7 8 9
- Sonsuz döngü
> do-while gövdesi bir kez çalışır, sonra i < 5 yanlış olduğundan çıkılır.

? coktan
Aşağıdaki döngü kaç kez çalışır?
```c
for (int i = 100; i > 0; i /= 2) printf("*");
```
- 6
* 7
- 50
- 100
- Sonsuz
> i: 100, 50, 25, 12, 6, 3, 1 → 7 kez; sonra i = 0 olur.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 0, b = 1, t;
for (int i = 0; i < 6; i++) {
    printf("%d ", a);
    t = a + b; a = b; b = t;
}
```
* 0 1 1 2 3 5
- 1 1 2 3 5 8
- 0 1 2 3 4 5
- 0 1 1 2 3 5 8
- 1 2 3 5 8 13
> İlk 6 Fibonacci sayısı yazdırılır.

? coktan
Aşağıdaki döngüde hata nedir?
```c
int i = 0;
while (i < 10)
    printf("%d", i);
    i++;
```
- Sözdizimi hatası vardır
* Süslü parantez olmadığı için i++ döngüye dahil değildir; sonsuz döngü oluşur
- i 10 dan başlamalıdır
- printf döngüde kullanılamaz
- Hata yoktur
> Girinti C için anlamsızdır; sadece ilk deyim döngü gövdesidir.

? dy
Aşağıdaki iki kod aynı çıktıyı üretir: `for (i = 0; i < 3; i++) printf("%d", i);` ve `i = 0; while (i < 3) { printf("%d", i); i++; }`.
= doğru
> for döngüsü, başlangıç-koşul-artırım bölümleri olan bir while döngüsüne denktir.

? dy
`for (int i = 0; i < 10; i++)` döngüsünde tanımlanan i, döngüden sonra da kullanılabilir.
= yanlış
> For başlığında tanımlanan değişkenin kapsamı döngüyle sınırlıdır (C99).

? klasik
Kullanıcı 0 girene kadar sayı okuyan, ardından girilen sayıların (0 hariç) adedini, toplamını ve ortalamasını yazdıran programı yazınız. Hiç sayı girilmemesi durumunu ele alınız.
= int x, adet = 0; long toplam = 0; scanf("%d", &x); while (x != 0) { toplam += x; adet++; scanf("%d", &x); } if (adet == 0) printf("Sayi girilmedi"); else printf("Adet: %d Toplam: %ld Ortalama: %.2f", adet, toplam, (double)toplam / adet);. Puanlama: nöbetçi (sentinel) döngü mantığı (4), sayaç ve toplayıcı (2), ortalamada ondalıklı bölme (2), boş giriş kontrolü (2).
> do-while ile de yazılabilir; ancak 0 değerinin toplama eklenmemesine dikkat edilmelidir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i, s = 0;
for (i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    s += i;
}
printf("%d", s);
```
- 55
* 37
- 18
- 45
- 40
> 3, 6, 9 atlanır: 55 − 18 = 37.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 0;
for (int i = 0; i < 5; i++)
    x += i % 2 ? i : -i;
printf("%d", x);
```
- 0
* -2
- 2
- 4
- 10
> i = 0: −0; 1: +1; 2: −2; 3: +3; 4: −4 → 0 + 1 − 2 + 3 − 4 = −2.

? coktan
Aşağıdaki döngü kaç kez "*" yazdırır?
```c
int n = 27;
while (n != 1) {
    printf("*");
    n = (n % 2 == 0) ? n / 2 : 3 * n + 1;
}
```
- 27
- 41
* 111
- 112
- Sonsuz
> Collatz dizisi: 27 den başlayarak 1 e 111 adımda ulaşılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
unsigned char c = 250;
int sayac = 0;
for (; c != 4; c++) sayac++;
printf("%d", sayac);
```
- Sonsuz döngü
* 10
- 246
- 4
- 254
> unsigned char 255 ten sonra 0 a döner: 250…255 (6 adım) + 0…3 (4 adım) = 10.

? coktan
Bir sayının asal olup olmadığını kontrol eden döngüde en verimli bitiş koşulu hangisidir?
- i < n
- i <= n / 2
* i * i <= n
- i <= n
- i < 10
> Bir bölen varsa √n den küçük veya eşit bir bölen mutlaka vardır.

? dy
Aşağıdaki döngü sonsuz döngüdür: `for (float f = 0.0f; f != 1.0f; f += 0.1f);`
= doğru
> 0.1 tam gösterilemediği için toplam tam 1.0 a eşit olmayabilir ve koşul hiç sağlanmaz; ondalıklı sayılarla != kullanmak tehlikelidir.

? dy
`while (1)` döngüsünden yalnızca programı sonlandırarak çıkılabilir.
= yanlış
> Döngü içinde break veya return ile çıkılabilir.

? klasik
Kullanıcıdan alınan bir n için n e kadar olan tüm asal sayıları yazdıran programı iç içe döngülerle yazınız ve bir sayıyı kontrol ederken neden √n e kadar gitmenin yettiğini açıklayınız.
= for (int a = 2; a <= n; a++) { int asal = 1; for (int b = 2; b * b <= a; b++) if (a % b == 0) { asal = 0; break; } if (asal) printf("%d ", a); }. Gerekçe: a = x·y ise x ve y den en az biri √a dan küçük veya eşittir; √a ya kadar bölen bulunamazsa daha büyük bir bölen de yoktur. Puanlama: doğru iç içe döngü (4), bayrak ve break kullanımı (2), √n sınırı (2), gerekçe (2).
> Daha verimli bir yöntem Eratosthenes kalburudur.
