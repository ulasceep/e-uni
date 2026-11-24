# 13. Hafta: Yapılar (struct)

## kolay

? coktan
struct (yapı) ne için kullanılır?
- Aynı tipteki verileri saklamak için
* Farklı tiplerdeki ilişkili verileri tek bir isim altında gruplamak için
- Fonksiyon tanımlamak için
- Döngü kurmak için
- Bellek serbest bırakmak için
> Örneğin bir öğrencinin adı (char[]), numarası (int) ve ortalaması (double) bir yapıda toplanır.

? coktan
`struct Ogrenci o;` tanımlıysa numara alanına nasıl erişilir?
- o->numara
* o.numara
- o[numara]
- *o.numara
- o::numara
> Yapı değişkeninin alanlarına nokta (.) operatörüyle erişilir.

? coktan
Yapıyı gösteren bir işaretçi (`struct Ogrenci *p`) üzerinden alana nasıl erişilir?
- p.numara
* p->numara
- *p->numara
- p[numara]
- &p.numara
> p->numara, (*p).numara nın kısaltmasıdır.

? coktan
`typedef struct { int x, y; } Nokta;` tanımının faydası nedir?
- Yapıyı daha hızlı yapar
* Değişken tanımlarken `struct` kelimesini yazmadan `Nokta n;` şeklinde kullanmayı sağlar
- Yapıyı global yapar
- Belleği sıfırlar
- Yapıyı diziye çevirir
> typedef bir tipe yeni bir ad verir.

? coktan
`struct Nokta { int x; int y; };` için `struct Nokta n = {3, 4};` sonrası n.y kaçtır?
- 3
* 4
- 7
- 0
- Tanımsız
> İlk değerler alanlara sırasıyla atanır.

? dy
Aynı tipteki iki yapı değişkeni `a = b;` ile tüm alanlarıyla kopyalanabilir.
= doğru
> Dizilerin aksine yapılar doğrudan atanabilir; tüm alanlar (içindeki diziler dahil) kopyalanır.

? dy
İki yapı `if (a == b)` ile karşılaştırılabilir.
= yanlış
> C de yapılar için == tanımlı değildir; alanlar tek tek karşılaştırılmalıdır.

? klasik
Bir öğrencinin adını, numarasını ve vize-final notlarını tutan bir yapı tanımlayınız. Ortalamayı (vize %40, final %60) hesaplayan bir fonksiyon yazınız.
= typedef struct { char ad[50]; int numara; double vize, final; } Ogrenci; double ortalama(Ogrenci o) { return o.vize * 0.4 + o.final * 0.6; }. Kullanım: Ogrenci a = {"Ali", 123, 60, 80}; printf("%.1f", ortalama(a)); → 72.0. Puanlama: doğru yapı tanımı ve tipler (4), fonksiyon (4), örnek kullanım (2).
> Büyük yapıları işaretçiyle (const Ogrenci *o) göndermek kopyalama maliyetini önler.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
typedef struct { int a; int b; } S;
void f(S s) { s.a = 100; }
int main(void) {
    S x = {1, 2};
    f(x);
    printf("%d", x.a);
}
```
* 1
- 100
- 2
- 0
- Derleme hatası
> Yapılar değerle geçirilir; fonksiyon kopyayı değiştirir.

? coktan
Önceki sorudaki fonksiyon x.a yı değiştirecek şekilde nasıl yazılmalıdır?
- void f(S s) { s->a = 100; }
* void f(S *s) { s->a = 100; } ve çağrı f(&x)
- void f(S &s) { s.a = 100; }
- void f(S s) { *s.a = 100; }
- Mümkün değildir
> Adres göndererek orijinal yapı değiştirilir (C de referans & yoktur).

? coktan
Aşağıdaki yapı dizisinde ortalaması en yüksek öğrenciyi bulmak için hangi alan karşılaştırılır?
```c
typedef struct { char ad[20]; double ort; } Ogr;
Ogr d[30];
```
- d.ort[i]
* d[i].ort
- d->ort[i]
- ort[d[i]]
- d[i]->ort
> Dizinin i. elemanı bir yapıdır; alanına nokta ile erişilir.

? coktan
`struct Dugum { int veri; struct Dugum *sonraki; };` tanımı neden geçerlidir?
- Yapı kendini içerebilir
* Yapı kendi tipinden bir nesne değil, bir işaretçi içerir; işaretçinin boyutu bilindiği için tanım tamamlanabilir
- sonraki alanı int tir
- C bu tür tanımları her zaman kabul eder
- Geçerli değildir
> Bu öz-referanslı yapı, bağlı listelerin temelidir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
typedef struct { int x, y; } P;
P a = {1, 2}, b;
b = a;
b.x = 9;
printf("%d %d", a.x, b.x);
```
* 1 9
- 9 9
- 1 1
- 9 1
- 2 9
> Atama kopya oluşturur; b değişince a etkilenmez.

? dy
sizeof(struct) her zaman alanların boyutlarının toplamına eşittir.
= yanlış
> Derleyici hizalama (alignment) için alanlar arasına doldurma (padding) baytları ekleyebilir.

? dy
Bir fonksiyon bir yapıyı değer olarak döndürebilir.
= doğru
> Örneğin Nokta topla(Nokta a, Nokta b) { … return c; } geçerlidir.

? klasik
5 ürünün adını ve fiyatını tutan bir yapı dizisi oluşturup fiyatı en yüksek ürünün adını yazdıran ve tüm ürünleri fiyata göre artan sırada listeleyen programın ana kısımlarını yazınız.
= typedef struct { char ad[30]; double fiyat; } Urun; Urun u[5]; (okuma döngüsü). En pahalı: int e = 0; for (i = 1; i < 5; i++) if (u[i].fiyat > u[e].fiyat) e = i; printf("%s", u[e].ad);. Sıralama (kabarcık): for (i = 0; i < 4; i++) for (j = 0; j < 4 - i; j++) if (u[j].fiyat > u[j + 1].fiyat) { Urun t = u[j]; u[j] = u[j + 1]; u[j + 1] = t; }. Puanlama: yapı ve dizi (2), en büyüğün bulunması (3), yapıların bütün olarak takas edildiği sıralama (4), listeleme (1).
> Yapıların doğrudan atanabilmesi, tüm alanların tek seferde takas edilmesini sağlar.

## zor

? coktan
Aşağıdaki yapının tipik bir 64 bit sistemde (int 4, double 8 bayt, 8 bayt hizalama) sizeof değeri nedir?
```c
struct S { char c; double d; int i; };
```
- 13
- 16
* 24
- 32
- 20
> c (1) + 7 doldurma + d (8) + i (4) + 4 sondaki doldurma = 24.

? coktan
Önceki yapıda alanlar `double d; int i; char c;` sırasıyla tanımlanırsa sizeof ne olur?
- 13
* 16
- 24
- 20
- 32
> d (8) + i (4) + c (1) + 3 doldurma = 16; alanları büyükten küçüğe sıralamak doldurmayı azaltır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
typedef struct { int v[3]; } A;
A x = {{1, 2, 3}}, y;
y = x;
y.v[0] = 7;
printf("%d %d", x.v[0], y.v[0]);
```
* 1 7
- 7 7
- 1 1
- Derleme hatası
- 7 1
> Yapı ataması içindeki diziyi de kopyalar; iki ayrı dizi oluşur.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
typedef struct { char *ad; } K;
char isim[] = "Ali";
K a = {isim}, b;
b = a;
b.ad[0] = 'V';
printf("%s", a.ad);
```
- Ali
* Vli
- V
- Derleme hatası
- Tanımsız
> Yapı kopyalanınca yalnızca işaretçi kopyalanır (yüzeysel kopya); ikisi de aynı diziyi gösterir.

? coktan
Bir union ile struct arasındaki temel fark nedir?
- Union alanları farklı tipte olamaz
* Union un tüm alanları aynı bellek alanını paylaşır; boyutu en büyük alan kadardır
- Union fonksiyon içerebilir
- Union daha fazla bellek kullanır
- Fark yoktur
> Union da aynı anda yalnızca bir alan anlamlı değer taşır.

? dy
Yapı işaretçisi p için `p->ad` ifadesi `*p.ad` ile aynıdır.
= yanlış
> . operatörünün önceliği * dan yüksektir; *p.ad, *(p.ad) olarak yorumlanır. Doğrusu (*p).ad dır.

? dy
Büyük bir yapıyı fonksiyona `const` işaretçi ile göndermek, hem kopyalama maliyetini önler hem de fonksiyonun yapıyı değiştirmesini engeller.
= doğru
> void yazdir(const Ogrenci *o) şeklindeki imzalar bu nedenle yaygındır.

? klasik
Bir yapının içinde işaretçi (ör. dinamik ayrılmış char *ad) bulunduğunda yüzeysel (shallow) ve derin (deep) kopya arasındaki farkı açıklayınız. Derin kopya yapan bir fonksiyon yazınız.
= Yüzeysel kopya (b = a) sadece işaretçinin değerini kopyalar; iki yapı aynı belleği paylaşır, birinde yapılan değişiklik diğerini etkiler ve ikisini de free etmek double free a yol açar. Derin kopya, işaretçinin gösterdiği veri için yeni bellek ayırıp içeriği kopyalar. typedef struct { char *ad; int yas; } Kisi; Kisi derinKopya(const Kisi *k) { Kisi y = *k; y.ad = malloc(strlen(k->ad) + 1); if (y.ad) strcpy(y.ad, k->ad); return y; }. Puanlama: iki kavramın açıklanması (4), paylaşım/double free riskinin belirtilmesi (2), doğru derin kopya fonksiyonu (4).
> Derin kopya ile oluşturulan her yapı kendi belleğinden sorumludur ve ayrı ayrı free edilmelidir.
