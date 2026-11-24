# 2. Hafta: Değişkenler ve Veri Tipleri

## kolay

? coktan
C dilinde ondalıklı bir sayıyı (ör. 3.75) saklamak için hangi veri tipi uygundur?
- int
- char
* double
- unsigned int
- short
> float veya double ondalıklı sayıları saklar; double daha yüksek hassasiyetlidir.

? coktan
Aşağıdakilerden hangisi C de GEÇERLİ bir değişken adıdır?
- 2sayi
- int
* toplam_2
- ad soyad
- not#1
> Değişken adı harf veya _ ile başlamalı, boşluk ve özel karakter içermemeli, anahtar kelime olmamalıdır.

? coktan
C dilinde tek bir karakteri saklamak için hangi tip kullanılır?
- string
* char
- float
- bool
- byte
> char tipi tek bir karakteri (aslında küçük bir tam sayı olarak) saklar.

? coktan
`int x = 7 / 2;` ifadesinden sonra x in değeri nedir?
- 3.5
* 3
- 4
- 2
- 0
> İki tam sayının bölümü tam sayı bölmesidir; ondalık kısım atılır.

? coktan
Değeri program boyunca değişmeyecek bir sabit tanımlamak için hangisi kullanılır?
- static
* const
- volatile
- extern
- auto
> const ile tanımlanan değişkene sonradan değer atanamaz; #define ile de sabit tanımlanabilir.

? dy
C dilinde değişkenler kullanılmadan önce tanımlanmalıdır.
= doğru
> Derleyici değişkenin tipini bilmeden onu kullanamaz.

? dy
C dilinde `Sayi` ve `sayi` aynı değişkeni ifade eder.
= yanlış
> C büyük/küçük harfe duyarlıdır; bunlar iki ayrı değişkendir.

? klasik
int, float, double ve char veri tiplerini; sakladıkları değer türü ve tipik bellek boyutları açısından karşılaştırınız, her biri için bir örnek tanım yazınız.
= int: tam sayı, genellikle 4 bayt; int yas = 20;. float: tek hassasiyetli ondalıklı sayı (~7 basamak), 4 bayt; float boy = 1.75f;. double: çift hassasiyetli ondalıklı sayı (~15 basamak), 8 bayt; double pi = 3.14159265;. char: tek karakter, 1 bayt; char harf = 'A';. Puanlama: her tip için doğru açıklama ve örnek 2,5 puan.
> Boyutlar derleyici ve platforma göre değişebilir; sizeof ile öğrenilebilir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 5, b = 2;
double c = a / b;
printf("%.1f", c);
```
- 2.5
* 2.0
- 3.0
- 2
- Derleme hatası
> a / b tam sayı bölmesidir (2); sonuç sonra double a çevrilir: 2.0.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 5, b = 2;
double c = (double)a / b;
printf("%.1f", c);
```
* 2.5
- 2.0
- 3.0
- 2
- 0.4
> a açıkça double a çevrildiği için bölme ondalıklı yapılır.

? coktan
`char c = 'A' + 2;` ifadesinden sonra `printf("%c", c);` ne yazdırır?
- A2
- 67
* C
- B
- Derleme hatası
> char değerleri ASCII kodlarıdır: 'A' = 65, 65 + 2 = 67 = 'C'.

? coktan
32 bitlik `int` tipinin (işaretli) alabileceği en büyük değer yaklaşık kaçtır?
- 32.767
- 65.535
* 2.147.483.647
- 4.294.967.295
- 9,2 × 10¹⁸
> 2³¹ − 1 = 2.147.483.647; işaretsiz (unsigned) için 2³² − 1 dir.

? coktan
`int x = 3.99;` ataması sonrası x in değeri nedir?
- 4
* 3
- 3.99
- 0
- Derleme hatası
> Ondalıklı değer tam sayıya atanırken kesirli kısım atılır (yuvarlanmaz).

? dy
`printf("%d", sizeof(char));` ifadesi C standardına göre her zaman 1 yazdırır.
= doğru
> C standardı sizeof(char) değerini 1 olarak tanımlar.

? dy
`unsigned int` tipindeki bir değişken negatif değer saklayabilir.
= yanlış
> İşaretsiz tipler yalnızca 0 ve pozitif değerleri saklar; negatif atama büyük bir pozitif değere dönüşür.

? klasik
Örtük (implicit) ve açık (explicit, cast) tip dönüşümünü açıklayınız. `int a = 7, b = 2;` için `a / b`, `(float)a / b` ve `(float)(a / b)` ifadelerinin değerlerini gerekçesiyle yazınız.
= Örtük dönüşüm derleyicinin otomatik yaptığı dönüşümdür (ör. int ile double işlemde int double a yükseltilir). Açık dönüşüm programcının (tip) ile yaptığıdır. a / b = 3 (tam sayı bölmesi). (float)a / b = 3.5 (a önce float olur, b örtük olarak float a yükseltilir). (float)(a / b) = 3.0 (bölme önce tam sayı olarak yapılır, sonuç float a çevrilir). Puanlama: iki kavramın açıklanması (4), her ifade için doğru değer ve gerekçe (2'şer).
> Dönüşümün parantezin içinde mi dışında mı uygulandığı sonucu değiştirir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir? (32 bitlik int)
```c
unsigned int u = 0;
u = u - 1;
printf("%u", u);
```
- -1
- 0
* 4294967295
- 2147483647
- Tanımsız davranış
> İşaretsiz aritmetik mod 2³² yapılır; 0 − 1 = 2³² − 1 olur. İşaretsiz taşma tanımlıdır.

? coktan
Aşağıdaki karşılaştırma neden yanlış (0) sonuç verebilir?
```c
float f = 0.1f;
if (f == 0.1) printf("esit");
```
- float ve double karşılaştırılamaz
* 0.1 ikili sistemde tam gösterilemez; float ve double daki yaklaşık değerler farklıdır
- f nin değeri 0 dır
- == operatörü ondalıklı sayılarda çalışmaz
- printf hatalıdır
> Ondalıklı sayılar genellikle bir tolerans (|a − b| < ε) ile karşılaştırılmalıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = -7;
printf("%d %d", i / 2, i % 2);
```
- -4 1
* -3 -1
- -3 1
- -4 -1
- 3 1
> C99 dan itibaren tam sayı bölmesi sıfıra doğru keser: −7/2 = −3; kalan bölünenin işaretini alır: −7 − (−3·2) = −1.

? coktan
`char c = 200;` (char işaretli ve 8 bit kabul edilirse) sonrası `printf("%d", c);` ne yazdırır?
- 200
* -56
- 56
- -200
- 0
> İşaretli 8 bit −128..127 aralığındadır; 200 − 256 = −56 olarak saklanır (uygulamaya bağlı ama yaygın davranış).

? coktan
Aşağıdakilerden hangisinin sonucu `double` tiptedir?
- 5 / 2
- 'a' + 1
* 5 / 2.0
- 10 % 3
- (int)3.7
> İşlenenlerden biri double olduğunda diğeri double a yükseltilir ve sonuç double olur.

? dy
İşaretli int taşması (ör. INT_MAX + 1) C standardında tanımsız davranıştır.
= doğru
> İşaretsiz taşma mod aritmetiğiyle tanımlıdır; işaretli taşma ise tanımsızdır.

? dy
`double` tipi tüm ondalıklı sayıları tam olarak (hatasız) saklayabilir.
= yanlış
> double sınırlı sayıda bit kullanır; 0.1 gibi birçok ondalık değer yalnızca yaklaşık olarak saklanabilir.

? klasik
Bir sıcaklık dönüşüm programında `double c = 5 / 9 * (f - 32);` yazılmıştır. Bu ifade f = 212 için hangi değeri verir ve neden hatalıdır? Düzeltilmiş ifadeyi yazınız.
= 5 / 9 tam sayı bölmesidir ve 0 verir; bu yüzden c = 0 * 180 = 0 olur (beklenen 100). Düzeltme: işlenenlerden en az birini ondalıklı yapmak: double c = 5.0 / 9 * (f - 32); veya (f - 32) * 5 / 9 (f double ise). f = 212 için 100.0 bulunur. Puanlama: hatalı sonucun bulunması (3), tam sayı bölmesi gerekçesi (4), doğru düzeltme (3).
> Sabitlerin 5.0 gibi ondalıklı yazılması bu tür hataları önlemenin en basit yoludur.
