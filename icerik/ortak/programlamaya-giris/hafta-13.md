# 13. Hafta: Yapılar (struct)

## kolay

? coktan
Farklı veri tiplerindeki ilişkili verileri tek bir tip altında toplamak için C'de ne kullanılır?
- Dizi
* struct (yapı)
- Döngü
- switch
- #define
> Dizi yalnızca aynı tipteki elemanları tutar; struct farklı tipleri birleştirir.

? coktan
`struct Nokta p = {3, 4};` için p'nin x üyesine nasıl erişilir?
- p->x
- p[x]
* p.x
- p::x
- x.p
> Yapı değişkeninin üyesine nokta operatörüyle erişilir.

? coktan
Yapı işaretçisi `ps` ile bir üyeye erişmek için hangi operatör kullanılır?
- .
- ::
- *.
* ->
- &
> ps->uye, (*ps).uye ile aynıdır.

? coktan
`typedef struct { int pay, payda; } Kesir;` tanımından sonra bir değişken nasıl tanımlanır?
- struct Kesir k;
- typedef k;
- Kesir.k;
- new Kesir k;
* Kesir k;
> typedef yapıya kısa bir tip adı verir.

? coktan
Bir struct tanımının sonunda hangi karakter zorunludur?
* ;
- :
- }
- .
- Hiçbiri
> struct Nokta { int x, y; }; — kapanış süslü parantezinden sonra noktalı virgül gerekir.

? coktan
`struct Nokta p = {3, 4}; struct Nokta q = p; q.x = 100;` sonrasında p.x kaçtır?
- 100
* 3
- 4
- 0
- Tanımsız
> Atama tüm üyeleri kopyalar; q ayrı bir değişkendir.

? dy
Aynı tipteki iki yapı değişkeni = operatörüyle birbirine atanabilir.
= doğru
> Tüm üyeler (içindeki diziler dahil) kopyalanır.

? dy
İki yapı değişkeni == operatörüyle doğrudan karşılaştırılabilir.
= yanlış
> == yapılar için tanımlı değildir; üyeler tek tek karşılaştırılmalıdır.

? klasik
Ad (en fazla 19 karakter), numara ve ortalama içeren bir Ogrenci yapısını typedef ile tanımlayınız; bir öğrenci değişkeni oluşturup bilgilerini yazdırınız.
=
```c
typedef struct {
    char ad[20];
    int no;
    double ort;
} Ogrenci;
Ogrenci s = {"Ali", 101, 72.5};
printf("%s %d %.1f\n", s.ad, s.no, s.ort);
```
Puanlama: yapı tanımı 4, değişken ve ilk değer 3, yazdırma 3.
> İlk değerler üyelerin tanım sırasına göre verilir.

? klasik
Bir yapı ile bir dizi arasındaki farkları üç madde hâlinde yazınız.
= Dizi aynı tipteki elemanları, yapı farklı tipteki üyeleri tutar. Diziye indisle (a[i]), yapıya adla (s.ad) erişilir. Yapılar = ile atanabilir ve fonksiyona değer ile (kopyalanarak) gönderilir; diziler atanamaz ve adresle gönderilir. Puanlama: her fark 3, düzen 1.
> Yapı içinde dizi, dizi içinde yapı kullanılabilir.

? klasik
İki noktanın koordinatlarını tutan `struct Nokta { double x, y; };` yapısını kullanarak iki nokta arasındaki uzaklığı döndüren fonksiyonu yazınız. (0, 0) ile (3, 4) için sonucu veriniz.
=
```c
double uzaklik(struct Nokta a, struct Nokta b) {
    double dx = a.x - b.x, dy = a.y - b.y;
    return sqrt(dx * dx + dy * dy);
}
```
⇒ 5.0. Puanlama: fonksiyon 6, math.h/sqrt 2, sonuç 2.
> Yapılar ilgili verileri tek parametrede toplar.

? klasik
Ogrenci yapısında ad üyesine (char ad[20]) yeni bir isim atamak için neden `s.ad = "Veli";` yazılamayacağını açıklayınız ve doğru kodu yazınız.
= ad bir dizidir; dizi adları değiştirilemez adres olduğundan = ile atanamaz. Doğrusu: `strcpy(s.ad, "Veli");` (string.h). Puanlama: açıklama 5, doğru kod 5.
> Tanım sırasında ilk değer vermek ({"Ali", …}) ise geçerlidir.

? klasik
3 öğrencilik bir yapı dizisinde en yüksek ortalamalı öğrencinin adını ve numarasını bulan kodu yazınız. {"Ali", 101, 72.5}, {"Ayse", 102, 88.0}, {"Can", 103, 65.0} için sonucu veriniz.
=
```c
int en = 0;
for (int i = 1; i < 3; i++)
    if (s[i].ort > s[en].ort)
        en = i;
printf("%s %d\n", s[en].ad, s[en].no);
```
⇒ Ayse 102. Puanlama: döngü 4, karşılaştırma 3, sonuç 3.
> En büyüğün değeri yerine indisini tutmak, tüm bilgilerine erişmeyi sağlar.

? klasik
Gün, ay ve yıl üyelerinden oluşan bir Tarih yapısı tanımlayınız ve bir tarihi "gg.aa.yyyy" biçiminde (gün ve ay iki basamaklı) yazdıran fonksiyonu yazınız. 5 Mart 2024 için çıktıyı veriniz.
=
```c
typedef struct {
    int g, a, y;
} Tarih;
void yaz(Tarih t) {
    printf("%02d.%02d.%04d\n", t.g, t.a, t.y);
}
```
⇒ 05.03.2024. Puanlama: yapı 3, fonksiyon 5, çıktı 2.
> %02d tek basamaklı değerlerin önüne 0 ekler.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
void kaydir(struct Nokta n) { n.x += 10; }
// main: struct Nokta p = {3, 4}; kaydir(p); printf("%d", p.x);
```
- 13
- 10
* 3
- 4
- Tanımsız
> Yapı değer ile gönderildi; fonksiyon kopyayı değiştirdi.

? coktan
`void kaydirP(struct Nokta *n) { n->x += 10; }` fonksiyonu `kaydirP(&p)` ile çağrılırsa (p.x = 3) p.x ne olur?
- 3
- 10
- 30
* 13
- Derleme hatası
> Adres gönderildiği için fonksiyon asıl yapıyı değiştirir.

? coktan
`Ogrenci *ps = &s[1];` iken `(*ps).no` yerine hangisi yazılabilir?
- *ps.no
- ps.no
- &ps->no
- ps[no]
* ps->no
> *ps.no önce ps.no'yu dener ve hatalıdır; ps->no doğru kısaltmadır.

? coktan
Kesir toplama fonksiyonu sadeleştirme yaparak 1/2 + 1/3 için ne döndürür?
* 5/6
- 2/5
- 2/6
- 1/6
- 5/5
> (1 · 3 + 1 · 2) / (2 · 3) = 5/6; EBOB 1 olduğu için sadeleşmez.

? coktan
`typedef struct { int saat, dk; } Zaman;` ile 23:45'e 30 dakika ekleyen (24 saatlik) fonksiyon hangi sonucu vermelidir?
- 23:75
* 00:15
- 24:15
- 00:75
- 01:15
> Toplam dakika 1455 → (1455 / 60) % 24 = 0 saat, 1455 % 60 = 15 dakika.

? coktan
`typedef struct { char ad[20]; struct { int g, a, y; } dogum; } Kisi; Kisi k = {"Deniz", {15, 6, 2003}};` için doğum yılına nasıl erişilir?
- k.y
- k->dogum->y
* k.dogum.y
- dogum.k.y
- k[dogum].y
> İç içe yapılarda nokta operatörü zincirlenir.

? dy
Bir yapıyı fonksiyona değer ile göndermek, yapının tüm üyelerinin kopyalanmasına yol açar; büyük yapılarda bu yavaş olabilir.
= doğru
> Büyük yapılar genellikle (const) işaretçiyle gönderilir.

? dy
Fonksiyonlar dönüş değeri olarak bir struct döndüremez.
= yanlış
> Yapılar fonksiyondan döndürülebilir; böylece birden fazla değer tek seferde döner.

? klasik
Pay ve paydadan oluşan Kesir yapısını ve iki kesri toplayıp sadeleştirerek döndüren fonksiyonu (EBOB kullanarak) yazınız. 1/4 + 1/4 ve 1/2 + 1/3 sonuçlarını veriniz.
=
```c
typedef struct {
    int pay, payda;
} Kesir;
Kesir topla(Kesir a, Kesir b) {
    Kesir c = {a.pay * b.payda + b.pay * a.payda, a.payda * b.payda};
    int g = ebob(c.pay, c.payda);
    c.pay /= g;
    c.payda /= g;
    return c;
}
```
1/4 + 1/4 = 8/16 → 1/2; 1/2 + 1/3 = 5/6. Puanlama: yapı 2, toplama 4, sadeleştirme 2, sonuçlar 2.
> Fonksiyon yeni bir yapı döndürür; parametreler değişmez.

? klasik
Değer ile ve adres ile yapı gönderen iki fonksiyon yazınız (bir noktanın x'ini 10 artıran). p = {3, 4} ile sırasıyla çağrıldığında p.x'in her adımdaki değerini açıklayınız.
=
```c
void kaydir(struct Nokta n) {
    n.x += 10;
}
void kaydirP(struct Nokta *n) {
    n->x += 10;
}
```
kaydir(p) sonrası p.x = 3 (kopya değişti). kaydirP(&p) sonrası p.x = 13 (asıl yapı değişti). Puanlama: iki fonksiyon 2+2, değerler 2+2, açıklama 2.
> Yapılar diziler gibi otomatik olarak adresle gitmez.

? klasik
Ogrenci yapılarından oluşan bir diziyi ortalamaya göre büyükten küçüğe kabarcık sıralamasıyla sıralayan kodu yazınız. {Ali 72.5, Ayse 88.0, Can 65.0} için sonucu veriniz.
=
```c
for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (s[j].ort < s[j + 1].ort) {
            Ogrenci t = s[j];
            s[j] = s[j + 1];
            s[j + 1] = t;
        }
```
Sonuç: Ayse, Ali, Can. Puanlama: karşılaştırma 3, tüm yapının takası 4, sonuç 3.
> Yalnızca ortalamaları takas etmek isimleri yanlış öğrenciyle eşleştirir; tüm yapı takas edilmelidir.

? klasik
`ad` ve `ort` alanlı `Ogrenci s[]` dizisi `if (s[j].ort < s[j + 1].ort)` karşılaştırmasıyla ortalamaya göre sıralanmış ve Ayse, Ali, Can sırası elde edilmiştir. Diziyi isme göre alfabetik sıralamak için kodda neyin değişmesi gerektiğini yazınız ve sonucu veriniz.
= Karşılaştırma koşulu strcmp(s[j].ad, s[j + 1].ad) > 0 olur (takas kısmı aynı kalır). {Ayse, Ali, Can} → Ali, Ayse, Can. Puanlama: koşul 5, strcmp açıklaması 2, sonuç 3.
> Stringler < ile karşılaştırılamaz; strcmp kullanılır.

? klasik
Karmaşık sayıyı (reel ve sanal kısım) temsil eden bir yapı tanımlayınız ve iki karmaşık sayıyı çarpan fonksiyonu yazınız. (1 + 2i)(3 + 4i) sonucunu veriniz.
=
```c
typedef struct {
    double re, im;
} Karmasik;
Karmasik carp(Karmasik a, Karmasik b) {
    Karmasik c = {a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re};
    return c;
}
```
(1 + 2i)(3 + 4i) = 3 − 8 + (4 + 6)i = −5 + 10i. Puanlama: yapı 2, formül 5, sonuç 3.
> i² = −1 olduğu için reel kısımda çıkarma yapılır.

? klasik
Bir yapı dizisindeki öğrencilerin ortalamasını ve ortalaması 70 ve üstü olan öğrenci sayısını bulan fonksiyonu yazınız (yapı dizisi const işaretçiyle gönderilsin). {72.5, 88.0, 65.0} için sonuçları veriniz.
=
```c
double sinifOrt(const Ogrenci *s, int n, int *gecen) {
    double t = 0;
    *gecen = 0;
    for (int i = 0; i < n; i++) {
        t += s[i].ort;
        if (s[i].ort >= 70)
            (*gecen)++;
    }
    return t / n;
}
```
Sonuç: 75.17 ve 2. Puanlama: const parametre 2, toplama 3, sayaç işaretçisi 3, sonuçlar 2.
> (*gecen)++ parantezsiz yazılırsa işaretçi artırılır.

## zor

? coktan
`struct { char c; int i; } x;` için tipik bir sistemde sizeof(x) kaçtır?
- 5
- 4
- 6
* 8
- 1
> Derleyici int'i 4'ün katı adrese hizalamak için c'den sonra 3 dolgu baytı ekler.

? coktan
`Ogrenci s[3]; Ogrenci *ps = s;` için `(ps + 2)->no` ifadesi neye eşittir?
- s[0].no + 2
- s.no[2]
- ps->no + 2
- Tanımsız
* s[2].no
> ps + 2, dizinin 2 numaralı elemanını gösterir.

? coktan
Aşağıdakilerden hangisi geçersizdir (derleme hatası verir)?
* if (a == b) …
- struct Nokta a = {1, 2}, b = a;
- a.x = b.x + 1;
- struct Nokta *p = &a; p->y = 5;
- struct Nokta d[2] = {{1, 2}, {3, 4}};
> Yapılar == ile karşılaştırılamaz.

? coktan
Bir yapı içinde dizi bulunuyorsa (char ad[20]) yapı ataması `t = s;` sonrasında ne olur?
- Yalnızca adres kopyalanır
* ad dizisinin tüm elemanları da kopyalanır
- Derleme hatası olur
- ad boş kalır
- Yalnızca ilk karakter kopyalanır
> Yapı ataması üyeleri bayt bayt kopyalar; içteki diziler de dahildir.

? coktan
`struct Nokta dizi[3] = {{0, 0}, {3, 4}, {6, 8}};` noktalarını sırayla birleştiren yolun toplam uzunluğu nedir?
- 5
- 14
* 10
- 7
- 12
> (0,0)→(3,4): 5, (3,4)→(6,8): 5 ⇒ 10.

? coktan
Kendi tipinde bir üye içeren `struct Dugum { int veri; struct Dugum sonraki; };` tanımı için doğru ifade hangisidir?
- Geçerlidir, bağlı liste böyle yapılır
- Geçerlidir ama yavaştır
- Yalnızca typedef ile geçerlidir
* Geçersizdir; yapı kendini içeremez, ama kendine işaretçi (struct Dugum *sonraki) içerebilir
- Geçersizdir; yapılar işaretçi içeremez
> Kendini içeren yapının boyutu sonsuz olurdu; işaretçinin boyutu ise sabittir. Bağlı listeler bu yolla kurulur.

? dy
`Ogrenci *ps` için `*ps.no` ifadesi `ps->no` ile aynı anlama gelir.
= yanlış
> . operatörü *'tan önceliklidir; *ps.no, *(ps.no) olarak yorumlanır ve hatalıdır. Doğrusu (*ps).no veya ps->no.

? klasik
Saat ve dakikadan oluşan Zaman yapısını ve bir zamana dakika ekleyen (24 saat biçiminde, gece yarısını geçince başa saran) fonksiyonu yazınız. 23:45 + 30 dk ve 10:20 + 135 dk sonuçlarını veriniz.
=
```c
typedef struct {
    int saat, dk;
} Zaman;
Zaman ekle(Zaman z, int m) {
    int t = z.saat * 60 + z.dk + m;
    Zaman r = {(t / 60) % 24, t % 60};
    return r;
}
```
23:45 + 30 → 00:15; 10:20 + 135 → 12:35. Puanlama: toplam dakika 3, saat/dakika ayırma 3, % 24 2, sonuçlar 2.
> Zamanı tek bir birime (dakika) çevirip sonra geri ayırmak işlemi basitleştirir.

? klasik
Bir kütüphane için Kitap yapısı (ad, yazar, yıl, ödünçte mi) tanımlayınız. Kitap dizisinde belirli bir yazarın kitaplarını listeleyen ve ödünçte olmayanların sayısını döndüren fonksiyonu yazınız.
=
```c
typedef struct {
    char ad[50], yazar[30];
    int yil;
    int oduncte;
} Kitap;
int yazarKitaplari(const Kitap *k, int n, const char *yazar) {
    int musait = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(k[i].yazar, yazar) == 0) {
            printf("%s (%d)\n", k[i].ad, k[i].yil);
            if (!k[i].oduncte)
                musait++;
        }
    return musait;
}
```
Puanlama: yapı 3, strcmp ile filtreleme 3, listeleme 2, sayma 2.
> Gerçek uygulamalarda veriler yapı dizilerinde tutulup dosyaya kaydedilir.

? klasik
Bir dikdörtgeni sol-alt ve sağ-üst köşe noktalarıyla (iç içe yapı) tanımlayınız. Alanını hesaplayan ve verilen bir noktanın dikdörtgenin içinde olup olmadığını döndüren fonksiyonları yazınız. Köşeler (1, 1)–(5, 4) ve nokta (3, 2) için sonuçları veriniz.
=
```c
typedef struct {
    double x, y;
} Nokta;
typedef struct {
    Nokta sa, su;
} Dikdortgen;
double alan(Dikdortgen d) {
    return (d.su.x - d.sa.x) * (d.su.y - d.sa.y);
}
int icinde(Dikdortgen d, Nokta p) {
    return p.x >= d.sa.x && p.x <= d.su.x && p.y >= d.sa.y && p.y <= d.su.y;
}
```
Alan = 4 · 3 = 12; (3, 2) içinde ⇒ 1. Puanlama: iç içe yapı 3, alan 3, içinde 3, sonuçlar 1.
> İç içe yapılarda erişim d.su.x gibi zincirlenir.

? klasik
Yapılarda dolgu baytlarının (padding) neden eklendiğini açıklayınız. `struct A { char c1; int i; char c2; };` ve `struct B { int i; char c1; char c2; };` yapılarının tipik boyutlarını bulup üye sırasının önemini belirtiniz.
= İşlemciler verilere kendi boyutlarının katı olan adreslerden daha hızlı (bazı mimarilerde yalnızca böyle) erişir; derleyici üyeleri hizalamak için araya boş bayt ekler. A: c1 (1) + 3 dolgu + i (4) + c2 (1) + 3 dolgu = 12. B: i (4) + c1 (1) + c2 (1) + 2 dolgu = 8. Üyeleri büyükten küçüğe sıralamak dolguyu azaltır. Puanlama: neden 3, A 3, B 3, sonuç 1.
> Toplam boyut da en büyük üyenin hizalamasının katına yuvarlanır.

? klasik
Bir bağlı liste düğümünü `struct Dugum { int veri; struct Dugum *sonraki; };` olarak tanımlayınız. Üç düğümü (10 → 20 → 30) yerel değişkenlerle oluşturup bağlayan ve listeyi baştan sona dolaşarak yazdıran kodu yazınız.
=
```c
struct Dugum c = {30, NULL}, b = {20, &c}, a = {10, &b};
for (struct Dugum *p = &a; p != NULL; p = p->sonraki)
    printf("%d ", p->veri);
```
Çıktı: 10 20 30. Puanlama: düğüm tanımı 2, bağlama 3, dolaşma döngüsü 4, çıktı 1.
> Son düğümün sonraki işaretçisi NULL'dur; dolaşma NULL'a ulaşınca biter. Dinamik listeler malloc ile kurulur (Veri Yapıları dersi).

? klasik
Bir yapının fonksiyona değer ile, işaretçi ile ve const işaretçi ile gönderilmesini performans ve güvenlik açısından karşılaştırınız. Her biri için bir prototip örneği veriniz.
= Değer ile (void yaz(Ogrenci s)): tüm yapı kopyalanır; büyük yapılarda yavaştır ama orijinal güvendedir. İşaretçi ile (void guncelle(Ogrenci *s)): yalnızca adres (8 bayt) gönderilir, hızlıdır; fonksiyon orijinali değiştirebilir. const işaretçi ile (void yaz(const Ogrenci *s)): hızlıdır ve derleyici değiştirme girişimini engeller; salt okunur işlemler için en iyi seçimdir. Puanlama: her yöntem 3, özet 1.
> "Değiştirecekse işaretçi, yalnızca okuyacaksa const işaretçi" iyi bir kuraldır.

? klasik
Bir yapı dizisinde numarası verilen öğrenciyi arayıp bulursa ortalamasını güncelleyen, bulamazsa 0 döndüren `int guncelle(Ogrenci *s, int n, int no, double yeniOrt)` fonksiyonunu yazınız. Neden işaretçi parametre kullanıldığını açıklayınız.
=
```c
int guncelle(Ogrenci *s, int n, int no, double y) {
    for (int i = 0; i < n; i++)
        if (s[i].no == no) {
            s[i].ort = y;
            return 1;
        }
    return 0;
}
```
Dizi adresle gönderildiği için yapılan değişiklik çağırandaki diziye yansır; ayrıca büyük dizinin kopyalanması önlenir. Puanlama: arama 4, güncelleme 2, dönüş değerleri 2, açıklama 2.
> s[i].ort ile (s + i)->ort aynı şeydir.

## kolay

? klasik
Bir dikdörtgeni en ve boy üyeleriyle temsil eden `typedef struct { double en, boy; } Dikdortgen;` yapısını kullanarak alanı ve çevreyi döndüren iki fonksiyon yazınız. En 4, boy 2,5 için sonuçları veriniz.
=
```c
double alan(Dikdortgen d) {
    return d.en * d.boy;
}
double cevre(Dikdortgen d) {
    return 2 * (d.en + d.boy);
}
```
Alan = 10, çevre = 13. Puanlama: alan 4, çevre 4, sonuçlar 2.
> Yapı parametresi, birbirine ait iki değeri tek argümanda taşır.
