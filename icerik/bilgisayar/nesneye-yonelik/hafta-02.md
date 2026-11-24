# 2. Hafta: Sınıflar, Nesneler ve Yapıcılar

## kolay

? coktan
Java da yeni bir nesne oluşturmak için hangi anahtar kelime kullanılır?
- create
* new
- make
- alloc
- this
> Örnek: Araba a = new Araba();

? coktan
Yapıcı (constructor) hakkında hangisi doğrudur?
- Dönüş tipi void olmalıdır
* Sınıfla aynı adı taşır ve dönüş tipi yoktur
- Her sınıfta en fazla bir tane olabilir
- static olmak zorundadır
- Elle çağrılması gerekir
> Yapıcı new ile nesne oluşturulurken otomatik çağrılır.

? coktan
Bir sınıfa hiç yapıcı yazılmazsa ne olur?
- Derleme hatası olur
* Derleyici parametresiz bir varsayılan (default) yapıcı ekler
- Nesne oluşturulamaz
- Tüm alanlar null olur ve nesne oluşturulamaz
- Sınıf soyut olur
> Herhangi bir yapıcı yazıldığında varsayılan yapıcı artık eklenmez.

? coktan
`this` anahtar kelimesi neyi ifade eder?
- Üst sınıfı
* Metodu çağıran (mevcut) nesneyi
- Sınıfın kendisini (static bağlam)
- Bir sonraki nesneyi
- Ana metodu
> this.ad = ad; ile parametre ile alan ayırt edilir.

? coktan
Bir sınıfın int tipindeki alanı ilk değer verilmezse varsayılan değeri nedir?
* 0
- null
- Belirsiz (çöp değer)
- -1
- Derleme hatası
> Alanlar varsayılan değer alır: sayılar 0, boolean false, referanslar null.

? dy
Aynı sınıfta parametre listeleri farklı olan birden fazla yapıcı tanımlanabilir.
= doğru
> Yapıcı aşırı yükleme (constructor overloading).

? dy
Yapıcı bir değer döndürebilir.
= yanlış
> Yapıcının dönüş tipi yoktur; void bile yazılırsa sıradan bir metot olur.

? klasik
Bir dikdörtgeni temsil eden `Dikdortgen` sınıfını yazınız: en ve boy alanları, iki parametreli bir yapıcı, alan() ve cevre() metotları olsun. main içinde 3×4 lük bir dikdörtgen oluşturup alanını ve çevresini yazdırınız.
= class Dikdortgen { double en, boy; Dikdortgen(double en, double boy) { this.en = en; this.boy = boy; } double alan() { return en * boy; } double cevre() { return 2 * (en + boy); } } main: Dikdortgen d = new Dikdortgen(3, 4); System.out.println(d.alan() + " " + d.cevre()); → 12.0 14.0. Puanlama: alanlar ve yapıcı (this kullanımı) (4), metotlar (4), nesne oluşturma ve çağrı (2).
> Parametre adları alan adlarıyla aynıysa this kullanmak zorunludur; aksi halde atama parametrenin kendisine yapılır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Sayac {
    int deger;
    Sayac() { this(10); }
    Sayac(int d) { deger = d; }
}
// main:
System.out.println(new Sayac().deger);
```
- 0
* 10
- null
- Derleme hatası
- 1
> this(10) diğer yapıcıyı çağırır (yapıcı zinciri).

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Nokta {
    int x;
    Nokta(int x) { x = x; }
}
// main:
System.out.println(new Nokta(5).x);
```
* 0
- 5
- null
- Derleme hatası
- Tanımsız
> x = x; parametreyi kendisine atar; alan değişmez. this.x = x; yazılmalıydı.

? coktan
Aşağıdaki kodda derleme hatası nerede oluşur?
```java
class A {
    A(int x) { }
}
// main:
A a = new A();
```
- class A satırında
* new A() satırında: parametresiz yapıcı yoktur
- A(int x) satırında
- Hata yoktur
- Çalışma zamanında hata olur
> Parametreli bir yapıcı yazıldığı için varsayılan yapıcı eklenmez.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Kutu { int v; }
// main:
Kutu a = new Kutu();
Kutu b = a;
b.v = 7;
System.out.println(a.v);
```
- 0
* 7
- null
- Derleme hatası
- 1
> a ve b aynı nesneyi gösterir.

? coktan
`this(...)` çağrısı bir yapıcıda nerede yer almalıdır?
- Herhangi bir yerde
* İlk deyim olarak
- Son deyim olarak
- Yalnızca static bloklarda
- Bir metodun içinde
> this(...) ve super(...) yapıcının ilk deyimi olmak zorundadır.

? dy
Bir metot içinde tanımlanan yerel değişken, aynı adlı bir alanı gölgeler (shadowing).
= doğru
> Alana erişmek için this.ad kullanılır.

? dy
Java da nesneler `delete` ile elle serbest bırakılır.
= yanlış
> Erişilemeyen nesneler çöp toplayıcı (garbage collector) tarafından otomatik temizlenir.

? klasik
Bir `Ogrenci` sınıfı için üç yapıcı yazınız: (1) parametresiz (ad "Bilinmiyor", no 0), (2) yalnızca ad alan, (3) ad ve no alan. Kod tekrarını önlemek için this(...) zincirini kullanınız.
= class Ogrenci { String ad; int no; Ogrenci() { this("Bilinmiyor"); } Ogrenci(String ad) { this(ad, 0); } Ogrenci(String ad, int no) { this.ad = ad; this.no = no; } }. Tüm atamalar tek bir yapıcıda yapılır, diğerleri ona yönlendirir. Puanlama: üç yapıcı (3), doğru this(...) zinciri (5), alan atamaları (2).
> this(...) ilk satırda olmalıdır; aksi halde derleme hatası alınır.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A {
    int x = 1;
    A() { x = 2; }
    { x = 3; }
}
// main:
System.out.println(new A().x);
```
- 1
* 2
- 3
- 0
- Derleme hatası
> Sıra: alan ilk değeri (1), örnek başlatma bloğu (3), yapıcı gövdesi (2).

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class B {
    static int sayac = 0;
    B() { sayac++; }
}
// main:
new B(); new B(); B b = new B();
System.out.println(B.sayac);
```
- 1
- 0
* 3
- 2
- Derleme hatası
> static alan tüm nesneler arasında paylaşılır.

? coktan
Aşağıdaki metot çağrısından sonra p.x kaçtır?
```java
class P { int x; }
static void degistir(P p) { p = new P(); p.x = 99; }
// main:
P p = new P(); p.x = 1;
degistir(p);
```
* 1
- 99
- 0
- null
- Derleme hatası
> Java da referanslar değerle geçirilir; metot içindeki p yeni nesneyi gösterir, dışarıdaki değişmez.

? coktan
Aşağıdaki metot çağrısından sonra p.x kaçtır?
```java
static void degistir(P p) { p.x = 99; }
// main:
P p = new P(); p.x = 1;
degistir(p);
```
- 1
* 99
- 0
- null
- Derleme hatası
> Referansın kopyası aynı nesneyi gösterdiği için nesnenin alanı değişir.

? coktan
Kopyalama yapıcısı (copy constructor) yazılırken dizi tipindeki bir alan için doğru yaklaşım hangisidir?
- this.dizi = diger.dizi;
* this.dizi = diger.dizi.clone(); (veya Arrays.copyOf)
- this.dizi = null;
- dizi alanı kopyalanamaz
- this.dizi = new int[0];
> Yalnızca referansı kopyalamak iki nesnenin aynı diziyi paylaşmasına yol açar (yüzeysel kopya).

? dy
Java da tüm argümanlar değerle (pass-by-value) geçirilir; nesneler için geçirilen değer referansın kendisidir.
= doğru
> Bu yüzden metot nesneyi değiştirebilir ama çağıranın referans değişkenini başka nesneye yönlendiremez.

? dy
Bir yapıcı içinde hem this(...) hem super(...) çağrısı yapılabilir.
= yanlış
> İkisi de ilk deyim olmak zorunda olduğu için aynı yapıcıda birlikte kullanılamaz.

? klasik
Aşağıdaki programın çıktısını gerekçesiyle bulunuz.
```java
class Hesap {
    int bakiye;
    Hesap(int b) { bakiye = b; }
}
static void islem(Hesap h, int miktar) {
    h.bakiye += miktar;
    miktar = 0;
    h = new Hesap(500);
}
// main:
Hesap a = new Hesap(100);
int m = 50;
islem(a, m);
System.out.println(a.bakiye + " " + m);
```
= h, a ile aynı nesneyi gösterir; h.bakiye += 50 → a.bakiye = 150. miktar = 0 yalnızca yerel kopyayı değiştirir; m hâlâ 50. h = new Hesap(500) yerel referansı değiştirir; a etkilenmez. Çıktı: 150 50. Puanlama: nesne alanının değişmesi (4), ilkel parametrenin değişmemesi (3), referans yeniden atamanın etkisizliği (3).
> Bu soru "Java pass-by-value" kuralının üç yönünü birlikte gösterir.
