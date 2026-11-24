# 6. Hafta: İç İçe Döngüler, break ve continue

## kolay

? coktan
break deyimi döngü içinde çalıştığında ne olur?
- Döngünün o adımı atlanır, döngü devam eder
* Döngüden tamamen çıkılır
- Program sonlanır
- Döngü baştan başlar
- Bir üst fonksiyona dönülür
> break, içinde bulunduğu en içteki döngüyü (veya switch i) sonlandırır.

? coktan
continue deyimi döngü içinde çalıştığında ne olur?
* O adımın kalan kısmı atlanır, döngü sonraki adımdan devam eder
- Döngüden çıkılır
- Program durur
- Bir önceki adıma dönülür
- Dış döngü sonlanır
> continue sonraki tekrarın koşul kontrolüne (for da artırıma) geçer.

? coktan
Aşağıdaki iç içe döngüde "*" kaç kez yazdırılır?
```c
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 4; j++)
        printf("*");
```
- 7
* 12
- 3
- 4
- 16
> Dış döngü 3, iç döngü her seferinde 4 kez: 3 × 4 = 12.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) break;
    printf("%d", i);
}
```
* 12
- 1245
- 123
- 12345
- 3
> i = 3 olunca döngüden çıkılır; yalnızca 1 ve 2 yazılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    printf("%d", i);
}
```
- 12
* 1245
- 123
- 12345
- 345
> i = 3 adımı atlanır, diğerleri yazılır.

? dy
İç içe döngülerde iç döngüdeki break, dış döngüyü de sonlandırır.
= yanlış
> break yalnızca içinde bulunduğu en içteki döngüyü sonlandırır.

? dy
Çarpım tablosu (1-10 × 1-10) iki iç içe döngüyle yazdırılabilir.
= doğru
> Dış döngü satırları, iç döngü sütunları üretir.

? klasik
Aşağıdaki deseni (n = 4 için) yazdıran programı iç içe döngülerle yazınız.
```
*
**
***
****
```
= for (int i = 1; i <= n; i++) { for (int j = 1; j <= i; j++) printf("*"); printf("\n"); }. Dış döngü satır sayısını, iç döngü her satırdaki yıldız sayısını (satır numarası kadar) belirler. Puanlama: doğru dış döngü (3), iç döngünün i ye bağlı sınırı (5), satır sonu (2).
> Satır sonu printf("\n") iç döngünün dışında olmalıdır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (j == 2) break;
        printf("%d%d ", i, j);
    }
}
```
- 11 12 13
* 11 21 31
- 11
- 11 12 21 22 31 32
- 11 13 21 23 31 33
> İç döngü her seferinde j = 2 de kırılır; yalnızca j = 1 yazılır.

? coktan
Aşağıdaki kod n = 4 için hangi deseni üretir?
```c
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n - i; j++) printf(" ");
    for (int j = 1; j <= 2 * i - 1; j++) printf("*");
    printf("\n");
}
```
- Sola yaslı dik üçgen
* Ortalanmış piramit (1, 3, 5, 7 yıldız)
- Ters üçgen
- Kare
- Elmas
> Her satırda n − i boşluk ve 2i − 1 yıldız: ortalanmış piramit.

? coktan
Aşağıdaki kodda "X" kaç kez yazdırılır?
```c
for (int i = 0; i < 5; i++)
    for (int j = i; j < 5; j++)
        printf("X");
```
- 25
* 15
- 10
- 5
- 20
> 5 + 4 + 3 + 2 + 1 = 15.

? coktan
İç içe iki döngüden, iç döngüde bir koşul gerçekleşince her ikisinden birden çıkmanın en temiz yolu hangisidir?
- İç döngüde iki kez break yazmak
* Bir bayrak (flag) değişkeni kullanıp dış döngüde de kontrol etmek ya da döngüyü bir fonksiyona taşıyıp return etmek
- continue kullanmak
- exit(0) çağırmak
- Mümkün değildir
> C de etiketli break yoktur; bayrak, fonksiyon içinde return veya (önerilmese de) goto kullanılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int s = 0;
for (int i = 1; i <= 3; i++)
    for (int j = 1; j <= 3; j++)
        if (i == j) s += i * j;
printf("%d", s);
```
- 6
* 14
- 36
- 9
- 3
> Yalnızca köşegen: 1·1 + 2·2 + 3·3 = 14.

? dy
for döngüsünde continue kullanıldığında artırım bölümü (i++) atlanmaz.
= doğru
> for da continue, artırım ifadesine gider; while da ise artırım gövdenin içindeyse atlanabilir.

? dy
while döngüsünde continue, artırım satırından önce kullanılırsa döngü her zaman doğru çalışır.
= yanlış
> Artırım continue tan sonra geliyorsa atlanır ve sonsuz döngü oluşabilir.

? klasik
1 den 9 a kadar çarpım tablosunu "3 x 4 = 12" biçiminde yazdıran programı yazınız. Sonra programı, çarpım sonucu 50 den büyük olan satırları yazdırmayacak şekilde continue ile değiştiriniz.
= for (int i = 1; i <= 9; i++) for (int j = 1; j <= 9; j++) printf("%d x %d = %d\n", i, j, i * j);. Değiştirilmiş: iç döngüde printf ten önce if (i * j > 50) continue; eklenir. Puanlama: iç içe döngüler (4), doğru biçim (2), continue nin doğru konumu (4).
> Sonuç 50 yi aşınca iç döngüden tamamen çıkmak (break) da kabul edilir, çünkü j arttıkça çarpım büyür.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i, j;
for (i = 0; i < 3; i++) {
    for (j = 0; j < 3; j++) {
        if (j == i) continue;
        if (j > i) break;
        printf("%d%d ", i, j);
    }
}
```
- 00 11 22
* 10 20 21
- 01 02 12
- 10 21
- Hiçbir şey
> j < i olan çiftler yazılır: (1,0), (2,0), (2,1).

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 0, j = 0;
while (i < 3) {
    j = 0;
    while (j < 3) {
        j++;
        if (j == 2) continue;
        printf("%d", j);
    }
    i++;
}
```
- 123123123
* 131313
- 121212
- 13
- Sonsuz döngü
> j artırımı continue dan önce olduğu için döngü ilerler; her dış adımda 1 ve 3 yazılır.

? coktan
n×n bir kare matrisin üst üçgenini (köşegen dahil) dolaşan iç içe döngüde iç döngünün başlangıcı ne olmalıdır?
```c
for (i = 0; i < n; i++)
    for (j = ?; j < n; j++)
```
- 0
* i
- i + 1
- n − i
- 1
> Üst üçgen j ≥ i olan elemanlardır.

? coktan
Aşağıdaki kodda "*" kaç kez yazdırılır?
```c
for (int i = 1; i <= 16; i *= 2)
    for (int j = 1; j <= i; j++)
        printf("*");
```
- 16
- 5
* 31
- 32
- 80
> i = 1, 2, 4, 8, 16: 1 + 2 + 4 + 8 + 16 = 31.

? coktan
Aşağıdaki kod n = 3 için ne yazdırır?
```c
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n; j++)
        printf("%d", (i + j) % 2);
    printf("\n");
}
```
* 010 / 101 / 010 (satır satır)
- 101 / 010 / 101
- 111 / 000 / 111
- 012 / 120 / 201
- 000 / 111 / 000
> (i + j) çift ise 0, tek ise 1: satır 1 → 0 1 0, satır 2 → 1 0 1, satır 3 → 0 1 0 (dama tahtası).

? dy
İç içe üç döngü, her biri n kez dönüyorsa en içteki gövde n³ kez çalışır.
= doğru
> Her seviye çarpımsal olarak katkı yapar.

? dy
`for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) if (j == 2) break;` kodunda dış döngü 2 kez döner.
= yanlış
> break yalnızca iç döngüyü kırar; dış döngü 5 kez döner.

? klasik
Kullanıcıdan alınan n (tek sayı) için aşağıdaki elmas desenini (n = 5) yazdıran programı yazınız.
```
  *
 ***
*****
 ***
  *
```
= int m = n / 2; Üst yarı (orta satır dahil): for (int i = 0; i <= m; i++) { for (int s = 0; s < m - i; s++) printf(" "); for (int k = 0; k < 2 * i + 1; k++) printf("*"); printf("\n"); }. Alt yarı: for (int i = m - 1; i >= 0; i--) aynı iç döngüler. Puanlama: boşluk sayısının doğru formülü (3), yıldız sayısının doğru formülü (3), üst/alt yarının doğru ayrılması (3), satır sonları (1).
> Alternatif çözüm: i = −m … m için boşluk |i|, yıldız n − 2|i|.
