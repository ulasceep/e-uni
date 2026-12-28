# 7. Hafta: Fonksiyonlar

## kolay

? coktan
Değer döndürmeyen bir fonksiyonun dönüş tipi ne olmalıdır?
- int
- null
- empty
* void
- char
> void "değer yok" anlamına gelir.

? coktan
`int kare(int x) { return x * x; }` için `kare(3) + kare(4)` ifadesinin değeri nedir?
- 7
- 49
- 14
- 12
* 25
> 9 + 16 = 25. {{neden: Her iki çağrının döndürdüğü kare değerlerini topla}}

? coktan
Fonksiyon tanımındaki `int topla(int a, int b)` ifadesinde a ve b'ye ne ad verilir?
* Parametre
- Argüman
- Dönüş değeri
- Global değişken
- Prototip
> Tanımdaki değişkenler parametredir; çağrıda gönderilen değerler argümandır.

? coktan
`return` deyimi çalıştığında ne olur?
- Program tamamen sonlanır
* Fonksiyon sonlanır ve değer çağırana döner
- Döngü başa döner
- Bir sonraki satıra geçilir
- Fonksiyon yeniden başlar
> return fonksiyondan çıkar; main içindeki return ise programı bitirir.

? coktan
Fonksiyonun main'den sonra tanımlanması durumunda main'den önce yazılan `int maks(int a, int b);` satırına ne denir?
- Tanım
- Makro
* Prototip (bildirim)
- Çağrı
- Yorum
> Prototip, derleyiciye fonksiyonun adını, dönüş tipini ve parametre tiplerini önceden bildirir.

? coktan
`int maks(int a, int b) { return a > b ? a : b; }` için `maks(maks(3, 9), maks(7, 2))` değeri nedir?
- 3
- 7
- 2
* 9
- 16
> İç çağrılar önce: maks(3, 9) = 9, maks(7, 2) = 7; maks(9, 7) = 9.

? dy
C'de argümanlar fonksiyona varsayılan olarak değer ile (kopyası alınarak) gönderilir.
= doğru
> Fonksiyon parametreyi değiştirse de çağırandaki değişken değişmez.

? dy
Bir fonksiyon içinde tanımlanan yerel değişkene başka bir fonksiyondan doğrudan erişilebilir.
= yanlış
> Yerel değişkenler yalnızca tanımlandıkları blok içinde geçerlidir.

? klasik
İki tam sayının büyüğünü döndüren `maks` fonksiyonunu yazınız ve main'de kullanıcıdan alınan üç sayının en büyüğünü bu fonksiyonla bulunuz.
=
```c
int maks(int a, int b) {
    return a > b ? a : b;
}
```
main:
```c
scanf("%d %d %d", &x, &y, &z);
printf("%d\n", maks(maks(x, y), z));
```
Puanlama: fonksiyon 5, iç içe çağrı 3, okuma/yazma 2.
> Küçük fonksiyonlar birleştirilerek daha büyük işler yapılır.

? klasik
Bir sayının faktöriyelini döndüren `long long fakt(int n)` fonksiyonunu yazınız ve 1'den 5'e kadar sayıların faktöriyellerini yazdırınız.
=
```c
long long fakt(int n) {
    long long f = 1;
    for (int i = 2; i <= n; i++)
        f *= i;
    return f;
}
```
main:
```c
for (int i = 1; i <= 5; i++)
    printf("%d! = %lld\n", i, fakt(i));
```
Çıktı: 1, 2, 6, 24, 120. Puanlama: fonksiyon 6, çağrı döngüsü 2, çıktı 2.
> Fonksiyon bir kez yazılır, döngü içinde tekrar tekrar çağrılır.

? klasik
Fonksiyon kullanmanın dört faydasını yazınız.
= Kod tekrarını önler; programı küçük, yönetilebilir parçalara böler (böl ve yönet); okunabilirliği artırır (anlamlı adlar); her parçanın ayrı test edilmesini ve hata ayıklamayı kolaylaştırır; başka programlarda yeniden kullanılabilir. Puanlama: her fayda 2,5.
> Kütüphaneler, başkalarının yazdığı yeniden kullanılabilir fonksiyon koleksiyonlarıdır.

? klasik
n tane yıldızı tek satırda yazdıran `void yildiz(int n)` fonksiyonunu yazınız ve bu fonksiyonu kullanarak 1'den 4'e kadar artan bir yıldız üçgeni çiziniz.
=
```c
void yildiz(int n) {
    for (int i = 0; i < n; i++)
        printf("*");
    printf("\n");
}
```
main:
```c
for (int i = 1; i <= 4; i++)
    yildiz(i);
```
Çıktı: *, **, ***, ****. Puanlama: fonksiyon 5, main'de kullanım 3, çıktı 2.
> void fonksiyonlar bir iş yapar ama değer döndürmez.

? klasik
Bir sayının işaretini döndüren `int isaret(int x)` fonksiyonunu yazınız: pozitifse 1, negatifse −1, sıfırsa 0 döndürsün. isaret(−5), isaret(0), isaret(8) değerlerini veriniz.
=
```c
int isaret(int x) {
    if (x > 0)
        return 1;
    if (x < 0)
        return -1;
    return 0;
}
```
Değerler: −1, 0, 1. Puanlama: fonksiyon 7, değerler 3.
> Birden fazla return kullanmak, else gerektirmeden erken çıkış sağlar.

? klasik
Prototip nedir? Prototip yazılmadan main'den sonra tanımlanan bir fonksiyon main'de çağrılırsa ne olur? Bir örnekle açıklayınız.
= Prototip fonksiyonun adını, dönüş tipini ve parametre tiplerini gövdesiz olarak bildiren satırdır: `double ort(int a, int b);`. Prototip yoksa derleyici fonksiyonla ilk çağrıda karşılaşır; modern C'de "implicit declaration" uyarısı/hatası verir, eski C'de int döndürdüğünü varsayar ve double döndüren bir fonksiyonda yanlış sonuç oluşabilir. Puanlama: tanım 3, örnek 3, sonuç açıklaması 4.
> Fonksiyonlar main'den önce tanımlanırsa ayrıca prototip gerekmez.

## orta

? coktan
Aşağıdaki programın çıktısı nedir?
```c
void arttir(int x) { x++; }
int main(void) {
    int a = 5;
    arttir(a);
    printf("%d", a);
}
```
- 6
- 0
- Tanımsız
- Derleme hatası
* 5
> Değer ile çağırmada fonksiyon a'nın kopyasını değiştirir; a 5 kalır.

? coktan
Aşağıdaki kodda üçüncü çağrı ne döndürür?
```c
int sayac(void) {
    static int c = 0;
    c++;
    return c;
}
// sayac(); sayac(); printf("%d", sayac());
```
* 3
- 1
- 0
- 2
- Tanımsız
> static değişken çağrılar arasında değerini korur: 1, 2, 3.

? coktan
`double ort(int a, int b) { return (a + b) / 2; }` için `ort(3, 4)` ne döndürür?
- 3.5
* 3.0
- 4.0
- 3
- 7.0
> (3 + 4) / 2 tam sayı bölmesi: 3; dönüşte double'a çevrilir: 3.0.

? coktan
`int g = 10; void gdeg(void) { g += 5; }` tanımlarından sonra main'de `gdeg(); gdeg();` çağrılırsa g kaçtır?
- 10
- 15
* 20
- 25
- 5
> g global olduğu için her çağrı aynı değişkeni artırır.

? coktan
Global x = 1 iken `void f(void) { int x = 5; printf("%d", x); }` çağrısından sonra main'de `printf("%d", x);` ne yazar?
- 5
- 6
- 0
* 1
- Derleme hatası
> f içindeki x yerel bir değişkendir ve globali yalnızca f içinde gölgeler.

? coktan
`int h(int x) { x = x * 2; return x + 1; }` için `int y = 4; int z = h(y);` sonrasında y ve z nedir?
- y = 8, z = 9
- y = 4, z = 5
- y = 9, z = 9
- y = 8, z = 8
* y = 4, z = 9
> y'nin kopyası 8 yapılır, 9 döndürülür; y 4 kalır.

? dy
static anahtar kelimesiyle tanımlanan yerel değişken, fonksiyondan çıkıldığında yok olmaz ve bir sonraki çağrıda eski değerini korur.
= doğru
> static yerel değişkenin ömrü program boyuncadır; kapsamı ise yalnızca o fonksiyondur.

? dy
Bir fonksiyonda birden fazla return deyimi bulunamaz.
= yanlış
> Birden fazla return olabilir; ilk çalışan return fonksiyonu sonlandırır.

? klasik
Bir sayının asal olup olmadığını döndüren `int asal(int n)` fonksiyonunu yazınız ve 1–50 arasındaki asal sayıları bu fonksiyonla yazdırınız. Kaç tane olduğunu belirtiniz.
=
```c
int asal(int n) {
    if (n < 2)
        return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0)
            return 0;
    return 1;
}
```
main:
```c
for (int i = 1; i <= 50; i++)
    if (asal(i))
        printf("%d ", i);
```
2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 ⇒ 15 asal. Puanlama: fonksiyon 6, kullanım 2, sonuç 2.
> Bölen bulunduğunda return 0 ile erken çıkmak döngüyü kısaltır.

? klasik
EBOB'u Öklid algoritmasıyla bulan `int ebob(int a, int b)` ve bunu kullanan `int ekok(int a, int b)` fonksiyonlarını yazınız. 84 ve 36 için sonuçları veriniz.
=
```c
int ebob(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
int ekok(int a, int b) {
    return a / ebob(a, b) * b;
}
```
84, 36: EBOB = 12, EKOK = 252. Puanlama: ebob 5, ekok 3, sonuçlar 2.
> a / ebob · b sırası, a · b'nin taşmasını önler.

? klasik
Aşağıdaki programın çıktısını açıklayarak bulunuz.
```c
int sayac(void) { static int c = 0; c++; return c; }
int sayac2(void) { int c = 0; c++; return c; }
int main(void) {
    sayac(); sayac();
    printf("%d\n", sayac());
    sayac2();
    printf("%d\n", sayac2());
}
```
= 3 / 1. sayac'taki static c bir kez 0 yapılır ve her çağrıda artar (1, 2, 3). sayac2'deki c her çağrıda yeniden 0 yapılır, hep 1 döner. Puanlama: iki çıktı 3+3, açıklama 4.
> static ile yerel değişkenin ömrü değişir, kapsamı değişmez.

? klasik
Değer ile çağırmayı açıklayınız. Aşağıdaki takas fonksiyonunun neden çalışmadığını gösteriniz.
```c
void takas(int a, int b) { int t = a; a = b; b = t; }
int main(void) { int x = 3, y = 7; takas(x, y); printf("%d %d", x, y); }
```
= Değer ile çağırmada fonksiyona x ve y'nin kopyaları gönderilir. takas kopyaları değiştirir; main'deki x ve y etkilenmez. Çıktı: 3 7. Çözüm: adresleri göndermek (void takas(int *a, int *b) ve takas(&x, &y)). Puanlama: açıklama 4, çıktı 3, çözüm 3.
> Fonksiyonun çağırandaki değişkeni değiştirmesi için işaretçi gerekir.

? klasik
Tam sayı üs hesaplayan `long us(int taban, int ust)` fonksiyonunu döngüyle yazınız (ust ≥ 0). us(3, 4) ve us(2, 0) değerlerini veriniz. math.h'deki pow ile farkını belirtiniz.
=
```c
long us(int t, int u) {
    long r = 1;
    for (int i = 0; i < u; i++)
        r *= t;
    return r;
}
```
us(3, 4) = 81, us(2, 0) = 1. pow double döndürür ve ondalıklı üsleri destekler; büyük tam sayılarda yuvarlama hatası olabilir; kendi fonksiyonumuz kesin tam sayı sonucu verir. Puanlama: fonksiyon 5, değerler 2, pow farkı 3.
> Başlangıç değeri 1 olduğu için ust = 0 durumunda döngü hiç çalışmaz ve 1 döner.

? klasik
Global değişkenlerin iki avantajını ve iki dezavantajını yazınız. Neden mümkün olduğunca parametre ve dönüş değeri kullanılması önerilir?
= Avantaj: tüm fonksiyonlardan erişilebilir; çok sayıda fonksiyonun paylaştığı veriyi her çağrıda göndermeye gerek kalmaz. Dezavantaj: her fonksiyon değiştirebildiği için hatanın kaynağını bulmak zorlaşır; fonksiyonlar birbirine bağımlı olur ve yeniden kullanılması/test edilmesi zorlaşır; isim çakışmaları olur. Parametre/dönüş değeri, fonksiyonun hangi veriyi kullandığını ve ürettiğini açıkça gösterir. Puanlama: avantajlar 3, dezavantajlar 4, öneri 3.
> İyi tasarlanmış fonksiyonlar yalnızca parametrelerine bağlıdır.

? klasik
Bir sayının basamaklarını ters çeviren `int ters(int n)` fonksiyonunu yazınız. ters(1234) ve ters(ters(1200)) değerlerini bularak sonuçlarını açıklayınız.
=
```c
int ters(int n) {
    int r = 0;
    while (n > 0) {
        r = r * 10 + n % 10;
        n /= 10;
    }
    return r;
}
```
ters(1234) = 4321. ters(1200) = 21 (baştaki sıfırlar kaybolur), ters(21) = 12 ⇒ ters(ters(1200)) = 12 ≠ 1200. Puanlama: fonksiyon 5, ters(1234) 2, ters(ters(1200)) ve açıklama 3.
> Sayının sonundaki sıfırlar ters çevrilince başa geçer ve kaybolur.

## zor

? coktan
`int h(int x) { x = x * 2; return x + 1; }` için `h(h(3))` kaçtır?
* 15
- 7
- 13
- 14
- 9
> h(3) = 7, h(7) = 15. {{neden: Önce iç fonksiyon çağrısını değerlendir, sonucunu dış çağrıya ver}}

? coktan
`int kare(int x) { return x * x; }` için `kare(kare(2))` kaçtır?
- 4
* 16
- 8
- 32
- 64
> kare(2) = 4, kare(4) = 16.

? coktan
Aşağıdaki fonksiyonun `f(10)` çağrısı ne döndürür?
```c
int f(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2) continue;
        s += i;
        if (s > 10) return s;
    }
    return -1;
}
```
- 30
- 6
* 12
- -1
- 20
> Çiftler toplanır: 2, 6, 12; 12 > 10 olunca return 12.

? coktan
Aşağıdaki kod için doğru ifade hangisidir?
```c
int f(int x) {
    if (x > 0) return 1;
}
```
- f(−3) her zaman 0 döndürür
- Derleyici kodu reddeder
- f(−3) −1 döndürür
* f(−3) çağrısının dönüş değeri tanımsızdır (çöp değer)
- f(−3) programı sonlandırır
> Bir yolda return yoksa dönen değer tanımsızdır; -Wall "control reaches end of non-void function" uyarısı verir.

? coktan
`int ebob(int a, int b)` Öklid fonksiyonu için `ebob(ebob(12, 18), 30)` kaçtır?
- 3
- 12
- 2
- 30
* 6
> ebob(12, 18) = 6, ebob(6, 30) = 6.

? coktan
Aşağıdaki programın çıktısı nedir?
```c
int t = 0;
int f(void) { t += 2; return t; }
int main(void) {
    int a = f();
    int b = f();
    printf("%d %d %d", a, b, t);
}
```
* 2 4 4
- 2 2 2
- 2 4 2
- 0 2 4
- 4 4 4
> Her çağrı global t'yi 2 artırır: a = 2, b = 4, t = 4.

? dy
Bir fonksiyonun parametre adları ile çağrıda kullanılan değişken adlarının aynı olması zorunludur.
= yanlış
> Eşleşme sıraya göredir; adlar farklı olabilir.

? klasik
Aşağıdaki programın çıktısını açıklayarak bulunuz.
```c
int x = 1;
void golge(void) { int x = 5; x++; printf("%d\n", x); }
void degis(void) { x += 10; }
int main(void) {
    golge();
    degis();
    printf("%d\n", x);
    { int x = 100; printf("%d\n", x); }
    printf("%d\n", x);
}
```
= 6 / 11 / 100 / 11. golge'deki x yereldir (5 → 6), globali gölgeler. degis global x'i 11 yapar. İç bloktaki x = 100 yalnızca o blokta geçerlidir; bloktan çıkınca global x (11) görünür. Puanlama: her satır 2, açıklama 2.
> Kapsam, bir adın hangi değişkeni gösterdiğini belirler.

? klasik
Bir dizi istatistik hesaplayan programı fonksiyonlara bölünüz: kullanıcıdan N sayı okuyup toplamı, ortalamayı ve en büyüğü bulan üç ayrı fonksiyonun prototiplerini yazınız ve main'in bunları nasıl kullanacağını açıklayınız (diziler henüz kullanılmadan, sayılar okunurken güncellenebilir).
= Örnek tasarım:
```c
int enBuyuk(int eskiEnb, int x, int ilk);
long topla(long toplam, int x);
double ortalama(long toplam, int n);
```
main bir döngüde sayıları okur, toplam = topla(toplam, x); enb = enBuyuk(enb, x, i == 0); döngü bitince printf("%.2f", ortalama(toplam, n)); Her fonksiyon tek bir iş yapar ve sonucunu döndürür; main yalnızca akışı yönetir. Puanlama: prototipler 4, main akışı 4, tasarım gerekçesi 2.
> Farklı doğru tasarımlar olabilir; önemli olan her fonksiyonun tek ve açık bir görevi olmasıdır.

? klasik
Bir sayının mükemmel sayı olup olmadığını döndüren `int mukemmel(int n)` fonksiyonunu ve bir sayının basamakları toplamını döndüren `int basamakTop(int n)` fonksiyonunu yazınız. 1–10000 arasındaki mükemmel sayıları ve basamakları toplamlarını yazdırınız.
=
```c
int mukemmel(int n) {
    int t = 0;
    for (int d = 1; d <= n / 2; d++)
        if (n % d == 0)
            t += d;
    return n > 1 && t == n;
}
int basamakTop(int n) {
    int s = 0;
    while (n) {
        s += n % 10;
        n /= 10;
    }
    return s;
}
```
Sonuç: 6 (6), 28 (10), 496 (19), 8128 (19). Puanlama: mukemmel 4, basamakTop 3, sonuçlar 3.
> Fonksiyonlar bağımsız yazılıp birlikte kullanılabilir.

? klasik
Global, yerel ve static yerel değişkenleri kapsam (nerede erişilebilir) ve ömür (ne kadar yaşar) bakımından karşılaştıran bir tablo hazırlayınız. Her biri için kısa bir kod örneği veriniz.
= Global: dosyanın her yerinden erişilir, program boyunca yaşar (int g = 0; tüm fonksiyonların dışında). Yerel: yalnızca tanımlandığı blokta, blok bitince yok olur (void f(void) { int a = 0; }). Static yerel: yalnızca tanımlandığı fonksiyonda, program boyunca yaşar ve ilk değer yalnızca bir kez verilir (void f(void) { static int c = 0; c++; }). Global ve static değişkenler başlangıçta 0'dır; yerel değişkenler ilk değer verilmezse çöp değer taşır. Puanlama: her tür için kapsam 1, ömür 1, örnek 1; başlangıç değeri notu 1.
> Ömür ve kapsam farklı kavramlardır: static yerelin kapsamı dar, ömrü uzundur.

? klasik
Bir sayının "Armstrong sayısı" (basamak sayısı k olmak üzere her basamağın k'inci kuvvetleri toplamı kendisine eşit, ör. 153 = 1³ + 5³ + 3³) olup olmadığını döndüren fonksiyonu, yardımcı fonksiyonlarla (basamak sayısı, tam sayı üs) yazınız. 100–999 arasındaki Armstrong sayılarını veriniz.
=
```c
int basamakSay(int n) {
    int k = 0;
    do {
        k++;
        n /= 10;
    } while (n);
    return k;
}
int us(int b, int e) {
    int r = 1;
    while (e--)
        r *= b;
    return r;
}
int armstrong(int n) {
    int k = basamakSay(n), t = 0, m = n;
    while (m) {
        t += us(m % 10, k);
        m /= 10;
    }
    return t == n;
}
```
100–999: 153, 370, 371, 407. Puanlama: yardımcı fonksiyonlar 4, armstrong 4, sonuçlar 2.
> Problemi küçük fonksiyonlara bölmek, her parçanın ayrı test edilmesini sağlar.

? klasik
Kullanıcıya menü gösteren (1: kare, 2: küp, 3: çıkış) ve seçime göre ilgili fonksiyonu çağıran programı yazınız. Menü do-while ile tekrar etsin; kare ve küp ayrı fonksiyonlar olsun.
=
```c
int kare(int x) {
    return x * x;
}
int kup(int x) {
    return x * x * x;
}
int main(void) {
    int s, n;
    do {
        printf("1-Kare 2-Kup 3-Cikis: ");
        scanf("%d", &s);
        if (s == 1 || s == 2) {
            scanf("%d", &n);
            printf("%d\n", s == 1 ? kare(n) : kup(n));
        } else if (s != 3)
            printf("Gecersiz\n");
    } while (s != 3);
    return 0;
}
```
Puanlama: fonksiyonlar 3, do-while menü 4, seçim mantığı 3.
> Menü programları fonksiyon, döngü ve koşul yapılarını birlikte kullanmanın tipik örneğidir.

? klasik
Aşağıdaki fonksiyonun ne hesapladığını bulunuz ve f(5) için izleme yaparak değerini hesaplayınız.
```c
int f(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        int t = a + b;
        a = b;
        b = t;
    }
    return a;
}
```
= Fonksiyon n'inci Fibonacci sayısını (F0 = 0, F1 = 1) döndürür. İzleme (a, b): (0,1) → (1,1) → (1,2) → (2,3) → (3,5) → (5,8). f(5) = 5. Puanlama: amaç 3, izleme 5, sonuç 2. {{neden: Döngü bitiminde a değişkenindeki son değeri döndür}}
> Döngü her turda (a, b) çiftini bir sonraki Fibonacci çiftine kaydırır.
