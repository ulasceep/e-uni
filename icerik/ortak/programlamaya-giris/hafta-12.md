# 12. Hafta: İşaretçiler (Pointer)

## kolay

? coktan
İşaretçi (pointer) nedir?
- Bir değişkenin değerini iki katına çıkaran fonksiyon
- Bir dizinin son elemanı
- Bir döngü sayacı
* Bir değişkenin bellek adresini tutan değişken
- Bir veri tipi dönüşümü
> İşaretçi, başka bir değişkenin adresini saklar.

? coktan
x değişkeninin adresini veren operatör hangisidir?
- *x
- #x
- x&
- @x
* &x
> & adres operatörüdür.

? coktan
`int x = 10; int *p = &x; *p = 20;` sonrasında x kaçtır?
* 20
- 10
- Adres değeri
- 0
- Tanımsız
> *p, p'nin gösterdiği yer olan x'tir.

? coktan
Hiçbir geçerli yeri göstermeyen bir işaretçiye atanması önerilen değer hangisidir?
- 0xFFFF
* NULL
- -1
- '\0'
- void
> NULL işaretçisi "hiçbir yeri göstermiyor" anlamına gelir ve kontrol edilebilir.

? coktan
`int arr[5] = {10, 20, 30, 40, 50}; int *q = arr;` için *(q + 2) kaçtır?
- 12
- 20
* 30
- 40
- Adres değeri
> q + 2, arr[2]'nin adresidir.

? coktan
İşaretçileri printf ile yazdırmak için kullanılan biçim belirteci hangisidir?
- %d
- %a
- %x zorunlu
* %p
- %s
> %p adres (pointer) değerini yazdırır.

? dy
`arr[i]` ifadesi `*(arr + i)` ile aynı anlama gelir.
= doğru
> Dizi indisleme, işaretçi aritmetiğiyle tanımlanır.

? dy
İşaretçiye ilk değer verilmeden `*p = 5;` yazmak güvenlidir.
= yanlış
> Başlatılmamış işaretçi rastgele bir adresi gösterir; oraya yazmak programı çökertebilir.

? klasik
İki tam sayıyı takas eden fonksiyonu işaretçi kullanarak yazınız ve main'de nasıl çağrılacağını gösteriniz. x = 3, y = 7 için sonucu veriniz.
=
```c
void takas(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}
```
main:
```c
takas(&x, &y);
printf("%d %d", x, y);
```
⇒ 7 3. Puanlama: parametre tipleri 2, gövde 4, & ile çağrı 2, sonuç 2.
> Fonksiyon adresleri aldığı için main'deki değişkenleri değiştirebilir.

? klasik
& ve * operatörlerinin işaretçilerle kullanımını `int x = 10; int *p = &x;` örneği üzerinden açıklayınız: p, *p, &x ve &p neyi gösterir?
= &x: x'in adresi. p: x'in adresini tutar (p == &x). *p: p'nin gösterdiği yerdeki değer, yani x (10). &p: p işaretçisinin kendi adresi (p de bir değişkendir). Puanlama: her ifade 2,5.
> Tanımdaki int *p'deki * tipin parçasıdır; ifadede *p ise dolaylama operatörüdür.

? klasik
Bir sayının değerini iki katına çıkaran `void ikiKat(int *p)` fonksiyonunu yazınız. y = 5 iken fonksiyon iki kez çağrılırsa y'nin son değerini bulunuz.
=
```c
void ikiKat(int *p) {
    *p *= 2;
}
ikiKat(&y);
ikiKat(&y);
```
⇒ y = 20. Puanlama: fonksiyon 5, çağrı 2, sonuç 3.
> *p *= 2, *p = *p * 2 ile aynıdır.

? klasik
scanf("%d", &x) çağrısında & işaretinin neden gerektiğini işaretçiler ve değer ile çağırma kavramlarıyla açıklayınız.
= C'de argümanlar değer ile gönderilir; scanf'e x'in değeri gönderilseydi okunan sayıyı x'e yazamazdı. &x ile x'in adresi gönderilir; scanf bu adrese okuduğu değeri yazar ve main'deki x değişir. Puanlama: değer ile çağırma 4, adres gönderme 4, sonuç 2.
> Dizi adları zaten adres olduğu için scanf("%s", ad) yazılır.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```c
int arr[5] = {10, 20, 30, 40, 50};
int *q = arr;
printf("%d %d %d\n", *q, *(q + 2), q[3]);
q++;
printf("%d\n", *q);
```
= 10 30 40 / 20. q dizinin başını gösterir; q + 2 ve q[3] indisleme ile aynıdır. q++ ile q bir int ilerler ve arr[1]'i gösterir. Puanlama: ilk satır 6, ikinci satır 4.
> İşaretçi aritmetiği tipin boyutu kadar ilerler.

? klasik
Bir bölme işleminin hem bölümünü hem kalanını döndüren `void bol(int a, int b, int *q, int *r)` fonksiyonunu yazınız ve bol(17, 5, …) sonuçlarını veriniz.
=
```c
void bol(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}
```
main:
```c
int q, r;
bol(17, 5, &q, &r);
```
⇒ 3 ve 2. Puanlama: fonksiyon 5, çağrı 3, sonuçlar 2.
> return yalnızca bir değer döndürebilir; işaretçi parametreleri birden fazla sonuç döndürmeyi sağlar.

## orta

? coktan
`int v = 5; int *pv = &v; int w = *pv + 1; (*pv)++;` sonrasında v ve w nedir?
- 5 ve 6
- 6 ve 5
- 7 ve 6
- 5 ve 5
* 6 ve 6
> w = 5 + 1 = 6; sonra v 6 olur.

? coktan
`int c[3] = {1, 2, 3}; int *pc = c; int t = *pc++;` sonrasında t ve *pc nedir?
* 1 ve 2
- 2 ve 2
- 1 ve 1
- 2 ve 3
- 1 ve 3
> *pc++: önce *pc (1) kullanılır, sonra işaretçi bir sonraki elemana geçer.

? coktan
`int d[3] = {1, 2, 3}; int *pd = d; int u = (*pd)++;` sonrasında u, d[0] ve *pd nedir?
- 2 2 2
* 1 2 2
- 1 1 2
- 1 2 3
- 2 1 1
> Gösterilen değer artırılır: u = 1, d[0] = 2, pd yerinde kalır.

? coktan
`int arr[5]; int *r = &arr[4];` için `r − &arr[1]` kaçtır?
- 12
- 4
* 3
- 16
- 1
> İşaretçi farkı bayt değil eleman sayısıdır.

? coktan
`int m = 1, *pm = &m, **pp = &pm; **pp = 9;` sonrasında m kaçtır?
- 1
- pm'nin adresi
- 0
* 9
- Tanımsız
> *pp = pm, **pp = *pm = m. {{neden: Çift yıldızla iki kez adres izleyip m değişkenine ulaş}}

? coktan
64 bit bir sistemde `sizeof(int*)` ve `sizeof(char*)` tipik olarak kaçtır?
- 4 ve 1
- 4 ve 4
- 8 ve 1
- 2 ve 2
* 8 ve 8
> İşaretçinin boyutu gösterdiği tipten bağımsızdır; adres genişliğine bağlıdır.

? dy
`int topla(int a[], int n)` ile `int topla(int *a, int n)` prototipleri derleyici için aynıdır.
= doğru
> Dizi parametresi işaretçiye dönüşür.

? dy
Dizi adı bir işaretçi değişkeni gibi artırılabilir: `arr++;`
= yanlış
> Dizi adı sabit bir adrestir; değiştirilemez. İşaretçi değişkeni (int *p = arr) artırılabilir.

? klasik
Bir dizinin en küçük ve en büyük elemanını işaretçi parametreleri aracılığıyla döndüren `void minmax(int a[], int n, int *mn, int *mx)` fonksiyonunu yazınız. {4, −2, 9, 0, 7} için sonuçları veriniz.
=
```c
void minmax(int a[], int n, int *mn, int *mx) {
    *mn = *mx = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *mn)
            *mn = a[i];
        if (a[i] > *mx)
            *mx = a[i];
    }
}
```
⇒ −2 ve 9. Puanlama: başlangıç 2, döngü 5, sonuçlar 3.
> Çağrı: int mn, mx; minmax(h, 5, &mn, &mx);

? klasik
*p++, (*p)++ ve *++p ifadelerinin farkını `int d[3] = {1, 2, 3}; int *p = d;` başlangıcıyla, her biri ayrı ayrı uygulandığında dönen değeri, dizinin ve p'nin son durumunu belirterek açıklayınız.
= *p++: değer 1, dizi değişmez, p → d[1] (sonek ++ işaretçiye uygulanır, * eski adresi kullanır). (*p)++: değer 1, d[0] = 2, p yerinde. *++p: p önce d[1]'e geçer, değer 2, dizi değişmez. Puanlama: her ifade 3, genel açıklama 1.
> Sonek ++, * operatöründen daha yüksek önceliğe sahiptir.

? klasik
Bir dizinin elemanlarının toplamını indis kullanmadan, yalnızca işaretçi aritmetiğiyle hesaplayan fonksiyonu yazınız. {10, 20, 30, 40, 50} için sonucu veriniz.
=
```c
int topla(int *a, int n) {
    int s = 0;
    for (int *p = a; p < a + n; p++)
        s += *p;
    return s;
}
```
⇒ 150. Puanlama: işaretçi döngüsü 5, toplama 3, sonuç 2.
> a + n, dizinin son elemanından bir sonraki adresi gösterir ve döngünün bitiş sınırıdır.

? klasik
Aşağıdaki fonksiyon neden çağırandaki işaretçiyi NULL yapmaz? Açıklayınız.
```c
void f(int *p) { p = NULL; }
int main(void) { int k = 1; int *pk = &k; f(pk); /* pk hâlâ &k */ }
```
= İşaretçinin kendisi de değer ile gönderilir: f, pk'nin kopyası olan p'yi alır ve yalnızca kopyayı NULL yapar. pk değişmez ve k'yi göstermeye devam eder. Çağırandaki işaretçiyi değiştirmek için işaretçinin adresi (int **pp) gönderilmelidir:
```c
void f(int **pp) {
    *pp = NULL;
}
f(&pk);
```
Puanlama: açıklama 6, çözüm 4.
> *p = … verinin kendisini, p = … ise yalnızca yerel kopyayı değiştirir.

? klasik
Bir diziyi iki işaretçi (baş ve son) kullanarak ters çeviren kodu yazınız. {1, 2, 3, 4} için sonucu veriniz.
=
```c
int *lo = B, *hi = B + n - 1;
while (lo < hi) {
    int t = *lo;
    *lo = *hi;
    *hi = t;
    lo++;
    hi--;
}
```
⇒ 4 3 2 1. Puanlama: işaretçilerin başlatılması 3, döngü koşulu 2, takas ve ilerletme 3, sonuç 2.
> İşaretçiler karşılaştırma operatörleriyle karşılaştırılabilir.

? klasik
Bir stringin uzunluğunu işaretçiyle bulan `int uzunluk(const char *s)` fonksiyonunu yazınız. "kedi" için sonucu veriniz.
=
```c
int uzunluk(const char *s) {
    const char *p = s;
    while (*p)
        p++;
    return p - s;
}
```
⇒ 4. (Alternatif:
```c
int n = 0;
while (*s++)
    n++;
return n;
```
) Puanlama: döngü 5, fark ile uzunluk 3, sonuç 2.
> İki işaretçinin farkı aralarındaki eleman sayısını verir.

? klasik
Aşağıdaki kodun çıktısını bulunuz.
```c
int n1 = 4, n2 = 9;
int *p1 = &n1, *p2 = &n2;
*p1 = *p1 + *p2;
p1 = p2;
*p1 = 0;
printf("%d %d\n", n1, n2);
```
= *p1 = 4 + 9 ⇒ n1 = 13. p1 = p2 ile p1 artık n2'yi gösterir. *p1 = 0 ⇒ n2 = 0. Çıktı: 13 0. Puanlama: ilk atama 3, işaretçi ataması 3, son atama 2, çıktı 2. {{neden: İşaretçilerin gösterdiği n1 ve n2 değerlerini topla ¦ Toplamı p1 aracılığıyla n1 değişkenine yaz ¦  ¦ Güncel p1 işaretçisinin gösterdiği belleğe sıfır yaz ¦ p1 artık n2'yi gösterdiğinden n2 sıfırlanır}}
> p1 = p2 işaretçiyi, *p1 = … gösterilen değeri değiştirir.

## zor

? coktan
`int e[3] = {1, 2, 3}; int *pe = e; int z = *++pe;` sonrasında z ve *pe nedir?
* 2 ve 2
- 1 ve 2
- 2 ve 3
- 1 ve 1
- 3 ve 3
> Önce işaretçi artar (e[1]), sonra değer okunur.

? coktan
`int g[4] = {5, 6, 7, 8}; int *pg = g + 1;` için pg[1] ve *(pg − 1) nedir?
- 6 ve 5
* 7 ve 5
- 7 ve 6
- 8 ve 6
- 6 ve 4
> pg g[1]'i gösterir: pg[1] = g[2] = 7, *(pg − 1) = g[0] = 5.

? coktan
`int A[3] = {2, 4, 6}; int *pa = A; *(pa + 1) = *pa + *(pa + 2);` sonrasında dizi nedir?
- 2 4 6
- 8 4 6
* 2 8 6
- 2 4 8
- 2 6 6
> A[1] = A[0] + A[2] = 8.

? coktan
Aşağıdakilerden hangisi "sarkan işaretçi" (dangling pointer) hatasına örnektir?
- int *p = NULL;
- int x; int *p = &x;
- int a[3]; int *p = a;
* Fonksiyonun yerel değişkeninin adresini döndürmek: int *f(void) { int y = 5; return &y; }
- int *p = &a[0];
> Fonksiyon bitince y yok olur; dönen adres artık geçersiz bir bölgeyi gösterir.

? coktan
`int s2[4] = {1, 2, 3, 4}; for (int *it = s2 + 3; it >= s2; it--) printf("%d ", *it);` çıktısı nedir?
- 1 2 3 4
- 4 3 2
- 3 2 1
- Sonsuz döngü
* 4 3 2 1
> İşaretçi sondan başa ilerler.

? coktan
`char str[] = "kedi"; char *cs = str; int len = 0; while (*cs++) len++;` sonrasında len kaçtır?
* 4
- 5
- 3
- 0
- Tanımsız
> Null'a kadar 4 karakter sayılır.

? dy
Bir int işaretçisine 1 eklemek, adresi 1 bayt değil sizeof(int) bayt ilerletir.
= doğru
> İşaretçi aritmetiği gösterilen tipin boyutuyla ölçeklenir.

? klasik
Değer ile çağırma ve adres ile çağırmayı karşılaştırınız. Her biri için bir C örneği yazınız ve hangi durumda hangisinin tercih edileceğini belirtiniz.
= Değer ile: fonksiyon argümanın kopyasını alır; çağırandaki değişken değişmez (void f(int x) { x++; }). Adres ile: değişkenin adresi gönderilir, fonksiyon *p ile asıl değişkeni değiştirebilir (void f(int *p) { (*p)++; }, f(&a)). Değer ile: fonksiyon yalnızca okuyacaksa, güvenli. Adres ile: değişkeni değiştirmek, birden fazla sonuç döndürmek veya büyük verileri kopyalamadan göndermek gerektiğinde. Puanlama: iki tanım 2+2, örnekler 2+2, tercih 2.
> Değiştirilmeyecek büyük veriler için const işaretçi (const int *p) kullanılır.

? klasik
Bir dizideki elemanları işaretçiyle gezerek negatif sayıları 0 yapan ve kaç eleman değiştirildiğini döndüren fonksiyonu yazınız. {3, −1, 4, −5, 0} için sonucu veriniz.
=
```c
int negSifirla(int *a, int n) {
    int c = 0;
    for (int *p = a; p < a + n; p++)
        if (*p < 0) {
            *p = 0;
            c++;
        }
    return c;
}
```
Sonuç: dizi {3, 0, 4, 0, 0}, dönüş 2. Puanlama: işaretçi döngüsü 4, değiştirme 3, sayma 1, sonuç 2.
> Dizi adresle gönderildiğinden değişiklikler çağırana yansır.

? klasik
Aşağıdaki fonksiyonun neden hatalı olduğunu açıklayınız ve iki farklı doğru çözüm öneriniz.
```c
int *kareAl(int x) {
    int sonuc = x * x;
    return &sonuc;
}
```
= sonuc yerel bir değişkendir; fonksiyon bitince yığındaki yeri serbest kalır. Dönen adres geçersiz (sarkan) bir bölgeyi gösterir; *p okunduğunda çöp değer veya çökme olur. Çözüm 1: değeri döndürmek:
```c
int kareAl(int x) {
    return x * x;
}
```
Çözüm 2: sonucu çağıranın verdiği adrese yazmak:
```c
void kareAl(int x, int *s) {
    *s = x * x;
}
```
(Ya da malloc ile ayrılan bellek; çağıran free etmelidir.) Puanlama: hata açıklaması 4, iki çözüm 3+3.
> Yerel değişkenlerin adresi fonksiyon dışına taşınmamalıdır.

? klasik
İki işaretçi parametresi alıp gösterdikleri değerleri sıralayan (küçük olan ilkinde kalacak şekilde) `void sirala2(int *a, int *b)` fonksiyonunu ve bu fonksiyonu kullanarak üç sayıyı sıralayan kodu yazınız. 9, 2, 5 için sonucu veriniz.
=
```c
void sirala2(int *a, int *b) {
    if (*a > *b) {
        int t = *a;
        *a = *b;
        *b = t;
    }
}
```
main:
```c
sirala2(&x, &y);
sirala2(&y, &z);
sirala2(&x, &y);
```
9, 2, 5 → (2, 9, 5) → (2, 5, 9) → (2, 5, 9). Puanlama: fonksiyon 4, üç çağrı 4, sonuç 2.
> Küçük, tek işlevli fonksiyonlar birleştirilerek daha büyük işler yapılır.

? klasik
İşaretçiyi gösteren işaretçi (int **) kavramını açıklayınız. Bir fonksiyonun çağırandaki işaretçiyi başka bir değişkeni gösterecek şekilde değiştirmesini sağlayan kodu yazınız.
= int **pp, bir int işaretçisinin adresini tutar; *pp işaretçinin kendisi, **pp gösterilen int'tir. Örnek:
```c
void yonlendir(int **pp, int *yeni) {
    *pp = yeni;
}
```
main:
```c
int a = 1, b = 2;
int *p = &a;
yonlendir(&p, &b);
printf("%d", *p);
```
⇒ 2. Puanlama: kavram 4, fonksiyon 4, çağrı ve sonuç 2.
> Dinamik bellek ve bağlı listelerde sık kullanılır.

? klasik
Bir dizide verilen değeri arayıp bulursa o elemanın adresini, bulamazsa NULL döndüren `int *bul(int *a, int n, int x)` fonksiyonunu yazınız. Dönen işaretçi kullanılarak bulunan elemanın değiştirilmesini gösteriniz.
=
```c
int *bul(int *a, int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x)
            return &a[i];
    return NULL;
}
```
main:
```c
int *p = bul(d, 5, 30);
if (p != NULL)
    *p = 99;
```
Bulunan eleman dizide doğrudan değişir. Puanlama: fonksiyon 5, NULL dönüşü 2, NULL kontrolü ve kullanım 3.
> Dönen adres dizinin içini gösterdiği için geçerlidir (yerel değişken değildir).

? klasik
Aşağıdaki kodun çıktısını adım adım açıklayarak bulunuz.
```c
int a[5] = {1, 2, 3, 4, 5};
int *p = a + 1;
int *q = a + 4;
*p += *q;
p++;
*p = q - p;
printf("%d %d %d %ld\n", a[1], a[2], *q, q - a);
```
= p → a[1], q → a[4]. *p += *q ⇒ a[1] = 2 + 5 = 7. p++ ⇒ p → a[2]. q − p = 4 − 2 = 2 ⇒ a[2] = 2. *q = 5; q − a = 4. Çıktı: 7 2 5 4. Puanlama: her adım 2, çıktı 2.
> İşaretçi farkı eleman sayısıdır ve long (ptrdiff_t) tipindedir.
