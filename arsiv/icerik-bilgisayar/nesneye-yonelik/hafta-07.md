# 7. Hafta: Vize Tekrarı

## kolay

? coktan
Aşağıdakilerden hangisi kapsüllemeye örnektir?
- Bir sınıfın başka bir sınıftan türemesi
* Alanların private yapılıp getter/setter ile erişilmesi
- Aynı metodun farklı sınıflarda farklı çalışması
- Bir metodun aşırı yüklenmesi
- static metot kullanmak
> Kapsülleme veri gizleme ve kontrollü erişimdir.

? coktan
`Ogrenci o = new Ogrenci("Ali");` satırında `o` nedir?
- Sınıf
- Nesne
* Nesneyi gösteren bir referans değişkeni
- Yapıcı
- Metot
> Nesne heap tedir; o yalnızca ona referans tutar.

? coktan
Hangisi bir "sahiptir" (has-a) ilişkisidir?
- Kedi – Hayvan
- Öğrenci – Kişi
* Araba – Motor
- Kare – Şekil
- Yönetici – Çalışan
> Araba bir motora sahiptir; bu kompozisyondur.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
int[] a = {1, 2, 3};
int[] b = a;
b[1] = 20;
System.out.println(a[1]);
```
- 2
* 20
- 0
- Derleme hatası
- null
> a ve b aynı diziyi gösterir.

? coktan
`super` anahtar kelimesi ne için kullanılmaz?
- Üst sınıf yapıcısını çağırmak
- Üst sınıfın override edilmiş metodunu çağırmak
- Üst sınıfın gizlenmiş alanına erişmek
* static bir metot içinden üst sınıf nesnesine erişmek
- Yapıcı zincirinde ilk satırda kullanılmak
> static bağlamda super ve this kullanılamaz.

? dy
Bir sınıf hem extends hem implements kullanabilir.
= doğru
> class Kedi extends Hayvan implements Comparable<Kedi> { … }

? dy
Aynı paketteki bir sınıf, başka bir sınıfın private alanına erişebilir.
= yanlış
> private yalnızca tanımlandığı sınıf içinden erişilebilir.

? klasik
Bir `Kitap` sınıfı yazınız: baslik ve sayfaSayisi private alanları, sayfa sayısının pozitif olmasını garanti eden bir yapıcı, getter lar ve "Baslik (N sayfa)" biçiminde çıktı veren toString metodu olsun.
= class Kitap { private final String baslik; private final int sayfaSayisi; Kitap(String b, int s) { if (s <= 0) throw new IllegalArgumentException("Sayfa sayisi pozitif olmali"); baslik = b; sayfaSayisi = s; } String getBaslik() { return baslik; } int getSayfaSayisi() { return sayfaSayisi; } @Override public String toString() { return baslik + " (" + sayfaSayisi + " sayfa)"; } }. Puanlama: private alanlar (2), doğrulamalı yapıcı (3), getter lar (2), toString override (3).
> Alanların final olması, setter olmadığı için sınıfı değişmez yapar.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { A() { System.out.print("1"); } A(int x) { this(); System.out.print("2"); } }
class B extends A { B() { super(5); System.out.print("3"); } }
// main:
new B();
```
- 3
- 23
* 123
- 213
- 13
> B() → super(5) → A(int) → this() → A(): "1", sonra "2", sonra "3".

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Sekil { double alan() { return 0; } }
class Kare extends Sekil { double a = 2; double alan() { return a * a; } }
// main:
Sekil s = new Kare();
System.out.println(s.alan());
```
- 0.0
* 4.0
- 2.0
- Derleme hatası
- ClassCastException
> Dinamik bağlama Kare.alan() ı çalıştırır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class N { static int sayi; int id; N() { id = ++sayi; } }
// main:
N a = new N(), b = new N();
N c = b;
System.out.println(a.id + " " + c.id + " " + N.sayi);
```
- 1 3 3
* 1 2 2
- 1 2 3
- 2 2 2
- 1 1 2
> c yeni nesne değil, b ile aynı nesnedir; yalnızca iki nesne oluşturulmuştur.

? coktan
Aşağıdakilerden hangisi geçerli bir aşırı yükleme DEĞİLDİR?
- int topla(int a, int b) ve double topla(double a, double b)
- int topla(int a, int b) ve int topla(int a, int b, int c)
* int topla(int a, int b) ve double topla(int x, int y)
- void yaz(String s) ve void yaz(int i)
- void yaz(int a, double b) ve void yaz(double a, int b)
> Yalnızca dönüş tipi ve parametre adları farklıdır; imza aynıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
String s = "abc";
s.toUpperCase();
System.out.println(s);
```
* abc
- ABC
- Abc
- Derleme hatası
- null
> String değişmezdir; toUpperCase yeni bir String döndürür, sonuç atanmamıştır.

? dy
Bir metodun parametresi olarak verilen nesnenin alanları metot içinde değiştirilirse, değişiklik çağıran tarafta da görülür.
= doğru
> Referansın kopyası aynı nesneyi gösterir.

? dy
Bir yapıcı protected olabilir.
= doğru
> Yapıcılar herhangi bir erişim belirleyiciye sahip olabilir; private yapıcı Singleton gibi desenlerde kullanılır.

? klasik
Aşağıdaki kodun çıktısını adım adım açıklayınız.
```java
class Ata { String ad = "ata"; String getAd() { return ad; } }
class Cocuk extends Ata { String ad = "cocuk"; String getAd() { return ad; } }
// main:
Ata x = new Cocuk();
Cocuk y = (Cocuk) x;
System.out.println(x.ad + " " + x.getAd() + " " + y.ad);
```
= x.ad: alanlar statik bağlanır, x in tipi Ata olduğundan Ata.ad = "ata". x.getAd(): metotlar dinamik bağlanır, nesne Cocuk olduğundan Cocuk.getAd() → "cocuk". y.ad: y nin tipi Cocuk → "cocuk". Çıktı: "ata cocuk cocuk". Puanlama: her doğru değer ve gerekçesi 3 puan, çıktı 1 puan.
> Aynı adlı alan tanımlamak (alan gizleme) kafa karıştırıcıdır ve kaçınılması önerilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class X {
    static String s = "";
    X() { s += "X"; }
    { s += "i"; }
    static { s += "s"; }
}
// main:
new X(); new X();
System.out.println(X.s);
```
- XiXi
* siXiX
- sXiXi
- iXiX
- ssiXiX
> static blok bir kez (s), her nesnede önce örnek bloğu (i) sonra yapıcı (X).

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { String f() { return "A"; } String g() { return f(); } }
class B extends A { String f() { return "B"; } String g() { return "G" + super.g(); } }
// main:
A a = new B();
System.out.println(a.g());
```
- GA
* GB
- B
- A
- GAB
> B.g() çağrılır; super.g() A.g() yi çalıştırır, oradaki f() çağrısı yine dinamik olarak B.f() dir.

? coktan
Aşağıdaki kod hangi satırda derleme hatası verir?
```java
class Hayvan { }
class Kedi extends Hayvan { void miyavla() { } }
Hayvan h = new Kedi();          // (1)
Kedi k = h;                      // (2)
Kedi k2 = (Kedi) h;              // (3)
k2.miyavla();                    // (4)
```
- (1)
* (2)
- (3)
- (4)
- Hiçbiri
> Üst tipten alt tipe örtük dönüşüm yapılamaz; açık cast gerekir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Sayac {
    private int v;
    Sayac artir() { v++; return this; }
    int get() { return v; }
}
// main:
System.out.println(new Sayac().artir().artir().artir().get());
```
- 1
* 3
- 0
- Derleme hatası
- 4
> artir() this döndürdüğü için çağrılar zincirlenir (fluent arayüz).

? coktan
equals metodunu geçersiz kılarken parametre tipi neden Object olmalıdır?
- Performans için
* Aksi halde Object.equals(Object) override edilmez, aşırı yüklenir ve koleksiyonlar (List.contains, HashSet) yanlış metodu çağırır
- Derleyici zorunlu tuttuğu için
- null karşılaştırması yapabilmek için
- Kalıtımı engellemek için
> @Override eklemek bu hatayı derleme zamanında yakalar.

? dy
Bir alt sınıf, üst sınıfın public bir metodunu private yaparak override edebilir.
= yanlış
> Override eden metodun erişimi daraltılamaz; derleme hatası verir.

? dy
`Object o = "abc"; String s = (String) o;` dönüşümü çalışma zamanında başarılıdır.
= doğru
> Nesnenin gerçek tipi String olduğundan aşağı dönüşüm geçerlidir.

? klasik
Bir hayvanat bahçesi uygulamasında `Hayvan` sınıfından `Aslan`, `Kus` ve `Balik` türetilmiştir. Her hayvanın hareket() metodu farklı yazı yazdırmaktadır. Yeni bir `Yilan` eklenmesi gerektiğinde, (a) if-else ile tip kontrolü yapan tasarımı ve (b) çok biçimliliği kullanan tasarımı karşılaştırınız.
= (a) Tip kontrolü: void hareketEttir(Hayvan h) { if (h instanceof Aslan) … else if (h instanceof Kus) … }. Yilan eklenince bu metot (ve benzer tüm yerler) değiştirilmelidir; unutulan bir yer hataya yol açar; açık-kapalı ilkesini ihlal eder. (b) Çok biçimlilik: Hayvan da abstract void hareket(); her alt sınıf kendi sürümünü yazar; çağıran kod yalnızca h.hareket() der. Yilan eklenince sadece yeni sınıf yazılır, mevcut kod değişmez. Puanlama: (a) nın sorunları (4), (b) nin yapısı (4), açık-kapalı ilkesine atıf (2).
> Tip kontrolü zincirleri genellikle çok biçimlilikle ortadan kaldırılabilecek bir tasarım kokusudur.
