# 11. Hafta: İşaretçiler (Pointer)

## kolay

? coktan
İşaretçi (pointer) nedir?
- Bir sayının karesini tutan değişken
* Başka bir değişkenin bellek adresini tutan değişken
- Bir fonksiyonun dönüş değeri
- Bir dizinin eleman sayısı
- Bir karakter sabiti
> İşaretçinin değeri bir adrestir.

? coktan
`int x = 5; int *p = &x;` tanımlarından sonra `*p` ifadesinin değeri nedir?
- x in adresi
* 5
- p nin adresi
- 0
- Tanımsız
> * (içerik/dereference) operatörü, işaretçinin gösterdiği adresteki değeri verir.

? coktan
Bir değişkenin adresini almak için hangi operatör kullanılır?
- *
* &
- ->
- %
- #
> &x, x in bellek adresidir.

? coktan
Hiçbir yeri göstermeyen işaretçiye hangi değer atanır?
- 0xFFFF
* NULL
- -1
- '\0'
- void
> NULL (veya C23 te nullptr) geçerli bir nesneyi göstermediğini belirtir.

? coktan
`int *p; *p = 10;` kodundaki sorun nedir?
- Sözdizimi hatasıdır
* p ilk değer verilmeden (belirsiz bir adresi gösterirken) kullanılmıştır; tanımsız davranıştır
- * işareti yanlış yerdedir
- 10 int değildir
- Sorun yoktur
> İşaretçi kullanılmadan önce geçerli bir adres göstermelidir.

? dy
`int *p = &x; *p = 20;` işlemi sonrası x in değeri 20 olur.
= doğru
> p, x in adresini tuttuğundan *p üzerinden yapılan atama x i değiştirir.

? dy
`int *p, q;` tanımında hem p hem q işaretçidir.
= yanlış
> * yalnızca p ye uygulanır; q sıradan bir int tir.

? klasik
İki tam sayının değerlerini yer değiştiren `void swap(int *a, int *b)` fonksiyonunu yazınız ve main de nasıl çağrılacağını gösteriniz. Neden işaretçi gerektiğini açıklayınız.
= void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; } main: int x = 3, y = 7; swap(&x, &y);. C de argümanlar değerle geçirilir; fonksiyon kopyaları değiştirirse orijinaller etkilenmez. Adresler gönderildiğinde fonksiyon *a, *b üzerinden orijinal değişkenlere erişir. Puanlama: doğru fonksiyon (4), doğru çağrı (&) (3), gerekçe (3).
> swap(x, y) şeklinde çağırmak derleme uyarısı/hatası verir veya çalışmaz.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[] = {10, 20, 30, 40};
int *p = a;
printf("%d", *(p + 2));
```
- 10
- 20
* 30
- 12
- Adres
> p + 2, a[2] nin adresidir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[] = {5, 6, 7};
int *p = a;
p++;
printf("%d %d", *p, *p + 1);
```
- 5 6
* 6 7
- 6 8
- 7 8
- 5 7
> p++ işaretçiyi bir sonraki elemana (a[1] = 6) taşır; *p + 1 = 7.

? coktan
32 bit int kullanan bir sistemde `int *p` 1000 adresini gösteriyorsa `p + 3` hangi adresi gösterir?
- 1003
- 1006
* 1012
- 1024
- 3000
> İşaretçi aritmetiği eleman boyutuyla çarpılır: 1000 + 3 × 4 = 1012.

? coktan
`a[i]` ifadesi aşağıdakilerden hangisine eşdeğerdir?
- &a + i
* *(a + i)
- *a + i
- a + *i
- &(a[i])
> Dizi indeksleme, işaretçi aritmetiği ve içerik alma işleminin kısaltmasıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 3, y = 8;
int *p = &x, *q = &y;
*p = *q;
q = p;
*q = 1;
printf("%d %d", x, y);
```
- 8 1
* 1 8
- 3 8
- 1 1
- 8 8
> *p = *q → x = 8; q = p → q da x i gösterir; *q = 1 → x = 1. y değişmez: 8.

? dy
Aynı diziyi gösteren iki işaretçinin farkı (q − p), aralarındaki eleman sayısını verir.
= doğru
> İşaretçi farkı bayt değil eleman cinsindendir.

? dy
`printf("%d", sizeof(int *))` ifadesi her sistemde 4 yazdırır.
= yanlış
> İşaretçi boyutu mimariye bağlıdır; 64 bit sistemlerde genellikle 8 bayttır.

? klasik
Bir dizinin en küçük ve en büyük elemanını tek bir fonksiyonla bulup çağıran tarafa iki değeri birden döndüren `void minMax(int a[], int n, int *enk, int *enb)` fonksiyonunu yazınız.
= void minMax(int a[], int n, int *enk, int *enb) { *enk = *enb = a[0]; for (int i = 1; i < n; i++) { if (a[i] < *enk) *enk = a[i]; if (a[i] > *enb) *enb = a[i]; } } Çağrı: int k, b; minMax(dizi, 5, &k, &b);. Puanlama: çıkış parametresi olarak işaretçi kullanımı (4), doğru döngü ve başlatma (4), doğru çağrı (2).
> Fonksiyon return ile tek değer döndürebildiği için birden çok sonuç işaretçi parametrelerle verilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[] = {1, 2, 3, 4, 5};
int *p = a + 4;
while (p > a) {
    printf("%d", *p);
    p -= 2;
}
```
- 54321
* 53
- 531
- 5
- 42
> p: a[4] (5) → a[2] (3) → a; p > a yanlış olduğundan a[0] yazdırılmaz.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 10;
int *p = &x;
int **pp = &p;
**pp = 25;
printf("%d", x);
```
- 10
* 25
- Adres
- 0
- Derleme hatası
> pp, p nin adresini tutar; **pp, p nin gösterdiği x tir.

? coktan
`const int *p` ile `int *const p` arasındaki fark nedir?
- Fark yoktur
* İlkinde gösterilen değer değiştirilemez (p başka yeri gösterebilir); ikincisinde p başka yeri gösteremez (değer değiştirilebilir)
- İlki derleme hatasıdır
- İkisinde de hiçbir şey değiştirilemez
- İlkinde p değiştirilemez, ikincisinde değer değiştirilemez
> const, solundakine (yoksa sağındakine) uygulanır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
char s[] = "Bilgisayar";
char *p = s;
while (*p) p++;
printf("%ld", (long)(p - s));
```
- 9
* 10
- 11
- 0
- Adres
> p sonlandırıcıya kadar ilerler; fark string uzunluğudur (strlen gibi).

? coktan
Aşağıdaki kodda hangi satır hatalıdır?
```c
int *f(void) {
    int x = 5;
    return &x;
}
```
- int x = 5;
* return &x; — yerel değişkenin adresi döndürülüyor, fonksiyon bitince geçersiz olur
- int *f(void)
- Hata yoktur
- Fonksiyon void döndürmelidir
> Dönen işaretçi sarkan (dangling) olur; kullanmak tanımsız davranıştır.

? dy
`*p++` ifadesi önce p nin gösterdiği değeri verir, sonra işaretçiyi bir sonraki elemana ilerletir.
= doğru
> Sonek ++, * dan daha yüksek önceliklidir ama eski değeri döndürür: *(p++).

? dy
`int a[5]; a++;` ifadesi geçerlidir çünkü dizi adı bir işaretçidir.
= yanlış
> Dizi adı değiştirilebilir bir işaretçi değişkeni değildir; artırılamaz.

? klasik
Aşağıdaki programın çıktısını adım adım açıklayınız.
```c
int a[] = {3, 6, 9, 12};
int *p = a, *q = a + 3;
while (p < q) {
    int t = *p; *p = *q; *q = t;
    p++; q--;
}
for (int i = 0; i < 4; i++) printf("%d ", a[i]);
```
= Başlangıç p = a[0], q = a[3]. 1. adım: 3 ile 12 yer değiştirir → [12, 6, 9, 3]; p = a[1], q = a[2]. 2. adım: 6 ile 9 yer değiştirir → [12, 9, 6, 3]; p = a[2], q = a[1]; p < q yanlış, döngü biter. Çıktı: 12 9 6 3. Puanlama: işaretçilerin hareketi (4), takaslar (4), çıktı (2).
> Bu, işaretçilerle dizi ters çevirme algoritmasıdır.
