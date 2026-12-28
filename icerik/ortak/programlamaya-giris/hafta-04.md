# 4. Hafta: Girdi-Çıktı İşlemleri

## kolay

? coktan
`scanf("%d", &x);` deyiminde `&` işaretinin görevi nedir?
- x'in değerini okur
- x'i sıfırlar
- Mantıksal VE işlemidir
- Değeri ekrana yazar
* x'in bellek adresini scanf'e verir
> scanf, okuduğu değeri yazabilmek için değişkenin adresine ihtiyaç duyar.

? coktan
double tipindeki bir değişkeni scanf ile okumak için hangi belirteç kullanılır?
* %lf
- %d
- %f
- %c
- %s
> scanf'te float için %f, double için %lf kullanılır.

? coktan
`printf("%.2f", 3.14159);` deyiminin çıktısı nedir?
- 3.14159
* 3.14
- 3.1
- 3.15
- 3
> .2 noktadan sonra iki basamak yazdırır (yuvarlayarak).

? coktan
`printf("%d%%", 50);` deyiminin çıktısı nedir?
- 50
- 50%%
* 50%
- %50
- 50 %
> %% bir tane yüzde işareti yazdırır.

? coktan
`printf("%f", 3.5);` deyiminin çıktısı nedir?
- 3.5
- 3.50
- 3
* 3.500000
- 4
> %f varsayılan olarak noktadan sonra 6 basamak yazar.

? coktan
Tek bir karakteri ekrana yazdıran standart fonksiyon hangisidir?
- getchar
- scanf
- puts
- getc
* putchar
> putchar bir karakter yazar, getchar bir karakter okur.

? dy
printf ile double bir değer yazdırırken %f belirteci kullanılabilir.
= doğru
> printf'te float ve double ikisi de %f ile yazılır; %lf printf'te de kabul edilir ama gerekli değildir.

? dy
scanf ile int okurken değişken adının önüne & konmazsa derleyici her zaman hata verip derlemeyi durdurur.
= yanlış
> Çoğu derleyici yalnızca uyarı verir; program derlenir ama çalışırken çökebilir veya yanlış davranır.

? klasik
Kullanıcıdan iki tam sayı okuyup toplamlarını, farklarını ve çarpımlarını yazdıran bir C programı yazınız.
=
```c
#include <stdio.h>
int main(void) {
    int a, b;
    printf("Iki sayi girin: ");
    scanf("%d %d", &a, &b);
    printf("Toplam: %d\nFark: %d\nCarpim: %d\n", a + b, a - b, a * b);
    return 0;
}
```
Puanlama: tanım 2, scanf ve & 3, işlemler 3, çıktı 2.
> Kullanıcıya ne girmesi gerektiğini söyleyen bir istem (prompt) yazmak iyi bir alışkanlıktır.

? klasik
Aşağıdaki deyimlerin çıktılarını alan sınırlarıyla (köşeli parantez içinde) yazınız.
```c
printf("[%5d]\n", 42);
printf("[%-5d]\n", 42);
printf("[%05d]\n", 42);
```
= `[   42]` (3 boşluk + 42, sağa hizalı) / `[42   ]` (sola hizalı) / [00042] (sıfırla doldurulmuş). Puanlama: her satır 3, açıklama 1.
> Genişlik en az karakter sayısını, - sola hizalamayı, 0 sıfırla doldurmayı belirtir.

? klasik
Kullanıcıdan bir dairenin yarıçapını double olarak okuyup alanını iki ondalık basamakla yazdıran programı yazınız.
=
```c
#include <stdio.h>
int main(void) {
    double r;
    printf("Yaricap: ");
    scanf("%lf", &r);
    printf("Alan: %.2f\n", 3.14159 * r * r);
    return 0;
}
```
Puanlama: double ve %lf 4, & 2, formül 2, %.2f 2.
> double okurken %f yazmak yanlış değer okunmasına yol açar.

? klasik
scanf ve printf'te float ile double için kullanılan biçim belirteçlerini karşılaştırınız. Neden scanf'te ayrım yapılması gerektiğini açıklayınız.
= printf: float ve double ikisi de %f (float, fonksiyona aktarılırken otomatik double'a yükseltilir). scanf: float %f, double %lf. scanf değeri adrese yazdığı için yazacağı alanın boyutunu (4 veya 8 bayt) bilmek zorundadır; yanlış belirteç belleğe yanlış boyutta yazılmasına ve hatalı değere yol açar. Puanlama: belirteçler 4, açıklama 6.
> Bu ayrım, scanf'in değer değil adres almasından kaynaklanır.

? klasik
Kullanıcıdan Celsius cinsinden sıcaklığı okuyup Fahrenheit karşılığını bir ondalık basamakla yazan programı yazınız. 36.6 girilirse çıktı ne olur?
=
```c
double c;
scanf("%lf", &c);
double f = c * 9.0 / 5 + 32;
printf("%.1f F\n", f);
```
36.6 için 97.88 → 97.9 F. Puanlama: okuma 3, formül 4, biçimli çıktı 2, örnek 1.
> 9 / 5 yazmak tam sayı bölmesi nedeniyle 1 verir; 9.0 kullanılmalıdır.

? klasik
getchar ve putchar fonksiyonlarını kullanarak kullanıcının girdiği tek bir küçük harfi büyük harfe çevirip yazan programı yazınız.
=
```c
int c = getchar();
putchar(c - 32);
putchar('\n');
```
(veya c - 'a' + 'A'). 'b' girilirse B yazılır. Puanlama: getchar 3, dönüşüm 4, putchar 3.
> ASCII'de küçük ve büyük harf arasındaki fark 32'dir; ctype.h'deki toupper fonksiyonu da kullanılabilir.

## orta

? coktan
`printf("[%8.3f]", 3.14159);` deyiminin çıktısı nedir?
* `[   3.142]`
- `[3.142]`
- `[3.14159 ]`
- `[3.142   ]`
- `[00003.142]`
> Toplam genişlik 8, noktadan sonra 3 basamak: "3.142" 5 karakterdir, önüne 3 boşluk eklenir.

? coktan
`printf("[%3d]", 12345);` deyiminin çıktısı nedir?
- `[123]`
* `[12345]`
- `[345]`
- `[  12345]`
- `Derleme hatası`
> Genişlik en az değerdir; sayı daha uzunsa kesilmeden tamamı yazılır.

? coktan
`printf("%x", 255);` deyiminin çıktısı nedir?
- 255
- 377
* ff
- 11111111
- FF
> %x küçük harfli 16'lık gösterimdir: 255 = 0xff. (%X büyük harf, %o 8'lik.)

? coktan
Kullanıcı "12/03/2025" girdiğinde gün, ay ve yılı ayrı değişkenlere okumak için hangi deyim doğrudur?
- scanf("%d %d %d", &g, &a, &y);
- scanf("%s", tarih);
- scanf("%d/%d/%d", g, a, y);
* scanf("%d/%d/%d", &g, &a, &y);
- scanf("%f/%f/%f", &g, &a, &y);
> Biçim dizisindeki / karakterleri girdide aynen beklenir ve atlanır.

? coktan
`printf("%c%c", 72, 105);` deyiminin çıktısı nedir?
- 72105
- HI
- 72 105
- hi
* Hi
> ASCII 72 = 'H', 105 = 'i'.

? coktan
`int n = printf("abc\n");` sonrasında n kaçtır?
* 4
- 3
- 1
- 0
- 5
> printf yazdığı karakter sayısını döndürür: a, b, c ve \n.

? dy
`scanf("%d %d", &a, &b);` ile iki sayı okurken kullanıcı sayıların arasında Enter tuşuna basabilir.
= doğru
> %d baştaki boşluk, sekme ve yeni satırları atlar; sayılar farklı satırlarda girilebilir.

? dy
`printf("%-6s|", "ab");` çıktısı `"    ab|"` şeklindedir.
= yanlış
> - sola hizalar: `"ab    |"` (ab ve dört boşluk).

? klasik
Aşağıdaki deyimlerin çıktılarını köşeli parantezlerle birlikte yazınız.
```c
printf("[%.2f]\n", 2.567);
printf("[%6.2f]\n", -1.5);
printf("[%+d]\n", 5);
printf("[%.2s]\n", "merhaba");
printf("[%5s]\n", "ab");
```
= [2.57] / [ -1.50] / [+5] / [me] / `[   ab]`. Puanlama: her satır 2.
> Dizilerde .2 en fazla iki karakter yazdırır; sayılarda ondalık basamak sayısıdır.

? klasik
Aşağıdaki programda kullanıcı önce 5 yazıp Enter'a, sonra X yazıp Enter'a basıyor. c değişkenine ne okunur? Sorunu açıklayıp düzeltiniz.
```c
int a; char c;
scanf("%d", &a);
scanf("%c", &c);
```
= %d 5'i okur, Enter'ın ürettiği '\n' girdide kalır; %c onu okur, c = '\n' (ASCII 10) olur, X okunmaz. Düzeltme: `scanf(" %c", &c);` — baştaki boşluk tüm boşluk karakterlerini atlar. Puanlama: c'nin değeri 4, açıklama 3, düzeltme 3.
> Bu, C'de girdi okumanın en sık karşılaşılan tuzağıdır.

? klasik
Kullanıcıdan bir tam sayı isteyen ve harf girilirse "Gecersiz giris" yazan programı scanf'in dönüş değerini kullanarak yazınız.
=
```c
int x;
if (scanf("%d", &x) != 1)
    printf("Gecersiz giris\n");
else
    printf("Girilen: %d\n", x);
```
scanf başarıyla okunan değer sayısını döndürür; "abc" girilirse 0 döner ve x değişmez. Puanlama: dönüş değeri kontrolü 5, iki dal 3, açıklama 2.
> Girdi doğrulaması gerçek programlarda çok önemlidir.

? klasik
Üç dersin adını ve notunu sabit değerlerle kullanarak aşağıdaki biçimde hizalı bir tablo yazdıran printf deyimlerini yazınız (ders adı 10 karakter sola hizalı, not 6 karakter sağa hizalı ve bir ondalık basamaklı).
```
Ders         Not
Fizik       87.5
Kimya       92.0
Matematik   78.3
```
=
```c
printf("%-10s%6s\n", "Ders", "Not");
printf("%-10s%6.1f\n", "Fizik", 87.5);
printf("%-10s%6.1f\n", "Kimya", 92.0);
printf("%-10s%6.1f\n", "Matematik", 78.3);
```
Puanlama: başlık 2, %-10s 3, %6.1f 3, tüm satırlar 2.
> Genişlik belirteçleri, değerlerin uzunluğu ne olursa olsun sütunların hizalı kalmasını sağlar.

? klasik
Kullanıcıdan saat ve dakikayı "SS:DD" biçiminde (ör. 09:05) okuyup gece yarısından itibaren geçen toplam dakikayı ve aynı saati her zaman iki basamaklı olarak tekrar yazdıran programı yazınız.
=
```c
int s, d;
scanf("%d:%d", &s, &d);
printf("Toplam dakika: %d\n", s * 60 + d);
printf("%02d:%02d\n", s, d);
```
09:05 için 545 ve 09:05. Puanlama: biçimli scanf 4, hesap 2, %02d ile çıktı 4.
> %02d tek basamaklı değerlerin önüne 0 ekler.

? klasik
Bir ürünün birim fiyatını (double) ve adedini (int) okuyup toplam tutarı, %20 KDV'yi ve KDV dahil tutarı iki ondalıkla ve TL birimiyle yazan programı yazınız. Birim fiyat 12.50 ve adet 3 için çıktıyı veriniz.
=
```c
double fiyat;
int adet;
scanf("%lf %d", &fiyat, &adet);
double tutar = fiyat * adet;
double kdv = tutar * 0.20;
printf("Tutar: %.2f TL\nKDV: %.2f TL\nToplam: %.2f TL\n", tutar, kdv, tutar + kdv);
```
Çıktı: Tutar: 37.50 TL, KDV: 7.50 TL, Toplam: 45.00 TL. Puanlama: okuma (%lf, %d) 3, hesap 4, biçimli çıktı 3.
> Farklı tipteki değerler tek scanf ile okunabilir; her biri kendi belirtecini alır.

? klasik
Aşağıdaki programın çıktısını bulunuz.
```c
printf("%d %o %x %X\n", 255, 8, 255, 255);
printf("%e\n", 12345.678);
printf("%c\n", 'a' - 32);
```
= 255 10 ff FF / 1.234568e+04 / A. Puanlama: ilk satır 4 (her değer 1), ikinci satır 3, üçüncü satır 3.
> %e bilimsel gösterimdir: 1.234568 × 10⁴.

## zor

? coktan
Kullanıcı "abc" yazdığında aşağıdaki kodun çıktısı nedir?
```c
int x = -1;
int m = scanf("%d", &x);
printf("m=%d x=%d", m, x);
```
- m=1 x=0
* m=0 x=-1
- m=3 x=-1
- m=-1 x=-1
- Program çöker
> Harf sayı olarak okunamaz; scanf 0 döndürür ve x değişmez.

? coktan
`printf("[%.3d]", 7);` deyiminin çıktısı nedir?
- `[7]`
- `[  7]`
* `[007]`
- `[7.000]`
- `[0.007]`
> Tam sayılarda hassasiyet, yazılacak en az basamak sayısıdır; eksikler sıfırla doldurulur.

? coktan
`printf("%d\n", printf("Merhaba"));` deyiminin ekran çıktısı nedir?
- 7Merhaba
- Merhaba
- 7
* Merhaba7
- Merhaba 7
> Önce içteki printf çalışır ve "Merhaba" yazıp 7 döndürür; sonra dıştaki printf 7 ve \n yazar.

? coktan
Aşağıdakilerden hangisi kullanıcının girdiği bir ondalıklı sayıyı double değişkene doğru biçimde okur?
- scanf("%f", &d);
- scanf("%d", &d);
- scanf("%lf", d);
- scanf("%e", d);
* scanf("%lf", &d);
> double için %lf ve adres operatörü (&) gerekir.

? coktan
Kullanıcı "5 X" girdiğinde `scanf("%d%c", &a, &c);` sonrasında c'nin değeri nedir?
* ' ' (boşluk)
- 'X'
- '\n'
- '5'
- Değişmez
> %c boşlukları atlamaz; 5'ten sonraki ilk karakter boşluktur.

? coktan
`printf("%5.1f|%-5.1f|", 2.567, 2.567);` deyiminin çıktısı hangisidir?
- `  2.5|2.5  |`
* `  2.6|2.6  |`
- `2.6  |  2.6|`
- `2.567|2.567|`
- `  2.6|  2.6|`
> .1 bir ondalık basamağa yuvarlar (2.6); ilki 5 karakter sağa, ikincisi sola hizalıdır.

? dy
printf ile yazılan bir ondalıklı sayının ekranda görünen değeri, bellekte saklanan değerin yuvarlanmış hâli olabilir.
= doğru
> Örneğin 0.1 ikili sistemde tam gösterilemez; %.20f ile yazdırıldığında 0.10000000000000000555 görülür.

? klasik
Aşağıdaki programdaki tüm hataları bulup düzeltiniz.
```c
#include <stdio.h>
int main(void) {
    int yas;
    double boy;
    scanf("%d", yas);
    scanf("%f", &boy);
    printf("Yas: %f, Boy: %d\n", yas, boy);
    return 0;
}
```
= 1) scanf("%d", yas) → &yas (adres eksik). 2) double için scanf'te %f değil %lf. 3) printf'te belirteçler yer değiştirmiş: yas için %d, boy için %f olmalı: `printf("Yas: %d, Boy: %.2f\n", yas, boy);`. Puanlama: her hata 3, düzeltilmiş kod 1.
> Belirteç–tip uyuşmazlıkları derleyici uyarısıyla (-Wall) yakalanabilir.

? klasik
Kullanıcı önce yaşını (int), sonra cinsiyetini tek harfle (E/K) giriyor. Doğru çalışan okuma kodunu yazınız ve `scanf("%c", ...)` ile `scanf(" %c", ...)` arasındaki farkı açıklayınız.
=
```c
int yas;
char c;
scanf("%d", &yas);
scanf(" %c", &c);
```
"%c" girdideki ilk karakteri — Enter'dan kalan '\n' dahil — okur. " %c" ise baştaki boşluk sayesinde tüm boşluk karakterlerini (boşluk, sekme, yeni satır) atlar ve ilk görünür karakteri okur. Puanlama: doğru kod 5, fark açıklaması 5.
> %d, %f, %s gibi belirteçler baştaki boşlukları zaten atlar; %c atlamaz.

? klasik
Kullanıcıdan alınan saniye cinsinden süreyi "SS:DD:ss" biçiminde, her bölüm iki basamaklı olacak şekilde yazdıran programı yazınız. 3725 için çıktıyı veriniz.
=
```c
int t;
scanf("%d", &t);
printf("%02d:%02d:%02d\n", t / 3600, t % 3600 / 60, t % 60);
```
3725 → 01:02:05. Puanlama: hesap 5, %02d biçimi 4, örnek 1.
> %02d genişliği 2, eksik basamakları 0 ile doldurur.

? klasik
getchar kullanarak kullanıcının girdiği bir satırdaki karakter sayısını (Enter hariç) sayan programı yazınız. EOF'nin ne olduğunu ve getchar'ın neden int döndürdüğünü açıklayınız.
=
```c
int c, n = 0;
while ((c = getchar()) != '\n' && c != EOF)
    n++;
printf("%d\n", n);
```
EOF (End Of File) girdinin bittiğini gösteren özel bir değerdir (genellikle −1). getchar tüm karakter değerlerini (0–255) ve ayrıca EOF'u döndürebilmesi için char'dan geniş olan int tipini kullanır. Puanlama: döngü 5, EOF açıklaması 3, int açıklaması 2.
> c'yi char tanımlamak EOF kontrolünü bozabilir.

? klasik
Bir öğrencinin adını (tek kelime), numarasını ve üç notunu okuyup ortalamasını hesaplayan ve sonucu "Ad (No): Ortalama" biçiminde iki ondalıkla yazan programı yazınız.
=
```c
char ad[30];
int no;
double n1, n2, n3;
scanf("%29s %d %lf %lf %lf", ad, &no, &n1, &n2, &n3);
printf("%s (%d): %.2f\n", ad, no, (n1 + n2 + n3) / 3);
```
Puanlama: dizi okuma (& yok, genişlik sınırı) 3, sayıların okunması 3, hesap 2, biçimli çıktı 2.
> Dizi adı zaten adres olduğundan %s ile okurken & kullanılmaz; %29s taşmayı önler.

? klasik
printf'te alan genişliği ve hassasiyetin değişkenle verilebildiğini (`%*.*f`) gösteren bir örnek yazınız: genişlik 8 ve hassasiyet 3 değişkenlerde tutulup 3.14159 yazdırılsın. Çıktıyı veriniz.
=
```c
int g = 8, h = 3;
printf("[%*.*f]\n", g, h, 3.14159);
```
Çıktı: `[   3.142]`. * yerine sırasıyla argüman listesindeki int değerler kullanılır. Puanlama: deyim 5, çıktı 3, açıklama 2.
> Bu yöntem, sütun genişliği çalışma anında belirlenen tablolar için kullanışlıdır.

? klasik
Kullanıcıdan "gg.aa.yyyy" biçiminde doğum tarihi okuyup kaç gün yaşadığını yaklaşık olarak (her yıl 365, her ay 30 gün sayarak) bugünün tarihi 01.12.2026 kabul edilerek hesaplayan programı yazınız. 15.06.2000 için sonucu bulunuz.
=
```c
int g, a, y;
scanf("%d.%d.%d", &g, &a, &y);
int gun = (2026 - y) * 365 + (12 - a) * 30 + (1 - g);
printf("%d\n", gun);
```
15.06.2000: 26 · 365 + 6 · 30 + (1 − 15) = 9490 + 180 − 14 = 9656 gün. Puanlama: biçimli okuma 4, formül 4, sonuç 2.
> Gerçek tarih farkı için artık yıllar ve ayların gün sayıları dikkate alınmalıdır.
