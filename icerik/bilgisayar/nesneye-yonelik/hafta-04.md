# 4. Hafta: static Üyeler ve Nesne Yaşam Döngüsü

## kolay

? coktan
static bir alan hakkında hangisi doğrudur?
- Her nesnenin kendi kopyası vardır
* Sınıfa aittir ve tüm nesneler tarafından paylaşılır
- Değeri değiştirilemez
- Yalnızca main içinde kullanılabilir
- Nesne oluşturulmadan erişilemez
> static alanlar sınıf yüklendiğinde bir kez oluşturulur.

? coktan
static bir metoda nasıl erişilir?
- Yalnızca nesne üzerinden
* Sınıf adı üzerinden (ör. Math.sqrt(4))
- Yalnızca this ile
- Yalnızca alt sınıflardan
- Erişilemez
> Nesne oluşturmaya gerek yoktur.

? coktan
final ile tanımlanan bir değişken için hangisi doğrudur?
- Her yerden erişilebilir
* İlk değer atandıktan sonra yeniden atanamaz
- static olmak zorundadır
- Değeri her zaman 0 dır
- Sadece metot parametresi olabilir
> Sabitler genellikle static final olarak tanımlanır: static final double PI = 3.14159;.

? coktan
İki String in içeriğini karşılaştırmak için hangisi kullanılmalıdır?
- ==
* equals
- compareTo == 1
- =
- instanceof
> == referansları (aynı nesne mi) karşılaştırır.

? coktan
Java da artık hiçbir referansın göstermediği nesnelere ne olur?
- Program hata verir
* Çöp toplayıcı (garbage collector) tarafından uygun bir zamanda bellekten temizlenir
- Hemen silinir
- Diske yazılır
- Sonsuza kadar bellekte kalır
> Temizlemenin zamanı garanti edilmez.

? dy
static bir metot içinden this anahtar kelimesi kullanılamaz.
= doğru
> static metot belirli bir nesneye bağlı değildir.

? dy
final bir metot alt sınıflarda geçersiz kılınabilir (override).
= yanlış
> final metotlar override edilemez; final sınıflar ise alt sınıflanamaz.

? klasik
Oluşturulan her `Ogrenci` nesnesine 1 den başlayan benzersiz bir numara veren sınıfı static bir sayaç kullanarak yazınız ve neden static gerektiğini açıklayınız.
= class Ogrenci { private static int sonNo = 0; private final int no; private String ad; Ogrenci(String ad) { this.ad = ad; no = ++sonNo; } int getNo() { return no; } } Sayaç tüm nesneler arasında paylaşılmalıdır; static olmasaydı her nesnenin kendi sayacı 0 dan başlar ve hepsi 1 numarayı alırdı. Puanlama: static sayaç (3), yapıcıda artırma ve atama (4), açıklama (3).
> no alanının final olması numaranın sonradan değiştirilmesini engeller.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
String a = new String("ali");
String b = new String("ali");
System.out.println((a == b) + " " + a.equals(b));
```
- true true
* false true
- true false
- false false
- Derleme hatası
> new ile iki ayrı nesne oluşturulur; içerikleri aynıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
String a = "ali";
String b = "ali";
System.out.println(a == b);
```
* true
- false
- Derleme hatası
- null
- Çalışma zamanı hatası
> String sabitleri String havuzunda (string pool) tek bir nesne olarak tutulur.

? coktan
Aşağıdaki kod neden derlenmez?
```java
class A {
    int x;
    static void f() { x = 5; }
}
```
- x tanımlı değildir
* static metot, nesneye ait (static olmayan) x alanına doğrudan erişemez
- f void olmamalıdır
- x final değildir
- Derlenir
> Hangi nesnenin x i olduğu belirsizdir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class S {
    static int a = 0;
    int b = 0;
    S() { a++; b++; }
}
// main:
S s1 = new S(); S s2 = new S(); S s3 = new S();
System.out.println(S.a + " " + s3.b);
```
- 1 1
* 3 1
- 3 3
- 1 3
- 0 0
> a paylaşılır (3), b her nesnede ayrıdır (1).

? coktan
static başlatma bloğu (static { … }) ne zaman çalışır?
- Her nesne oluşturulduğunda
* Sınıf ilk kez yüklendiğinde, bir kez
- main bittikten sonra
- Her metot çağrısında
- Hiç çalışmaz
> static alanların karmaşık ilk değerlendirmesi için kullanılır.

? dy
`Integer a = 127, b = 127; a == b` ifadesi true, `Integer c = 128, d = 128; c == d` ifadesi genellikle false verir.
= doğru
> −128..127 arasındaki Integer değerleri önbelleklenir; dışındakiler ayrı nesnelerdir. Bu yüzden sarmalayıcılar equals ile karşılaştırılmalıdır.

? dy
equals metodu geçersiz kılınırsa hashCode metodunun da tutarlı şekilde geçersiz kılınması gerekmez.
= yanlış
> Eşit nesnelerin hashCode u eşit olmalıdır; aksi halde HashMap ve HashSet doğru çalışmaz.

? klasik
`Matematik` adında, nesne oluşturulmasına izin vermeyen ve yalnızca static yardımcı metotlar içeren bir yardımcı (utility) sınıf yazınız: kare(int) ve enBuyuk(int[]) metotları olsun. Nesne oluşturmayı nasıl engellediğinizi açıklayınız.
= public final class Matematik { private Matematik() { } public static int kare(int x) { return x * x; } public static int enBuyuk(int[] a) { int m = a[0]; for (int v : a) if (v > m) m = v; return m; } }. private yapıcı dışarıdan new Matematik() çağrısını engeller; final ile alt sınıflama da engellenir. Puanlama: private yapıcı ve gerekçe (4), static metotlar (4), final (2).
> java.lang.Math ve java.util.Collections bu tasarıma örnektir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class T {
    static int x = 10;
    static { x += 5; }
    T() { x *= 2; }
}
// main:
System.out.println(T.x);
new T();
System.out.println(T.x);
```
- 10 20
* 15 30
- 15 15
- 20 40
- 10 15
> Sınıf yüklenirken 10 + 5 = 15; nesne oluşturulunca 30.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
String s1 = "Merhaba";
String s2 = "Mer" + "haba";
String s3 = "Mer";
String s4 = s3 + "haba";
System.out.println((s1 == s2) + " " + (s1 == s4));
```
* true false
- true true
- false false
- false true
- Derleme hatası
> "Mer" + "haba" derleme zamanında birleştirilir (sabit); s3 + "haba" çalışma zamanında yeni nesne oluşturur.

? coktan
equals metodunun sağlaması gereken özelliklerden hangisi YANLIŞ verilmiştir?
- Yansıma: x.equals(x) true
- Simetri: x.equals(y) ⇔ y.equals(x)
- Geçişme: x.equals(y) ve y.equals(z) ise x.equals(z)
- x.equals(null) false
* x.equals(y) true ise x == y true olmalıdır
> equals içerik eşitliğidir; farklı nesneler eşit olabilir.

? coktan
Aşağıdaki kod hangi çıktıyı verir?
```java
class Sayi {
    int v;
    Sayi(int v) { this.v = v; }
    public boolean equals(Sayi o) { return v == o.v; }
}
// main:
Object a = new Sayi(5);
Object b = new Sayi(5);
System.out.println(a.equals(b));
```
- true
* false
- Derleme hatası
- ClassCastException
- null
> equals(Sayi) metodu equals(Object) yi geçersiz kılmaz, aşırı yükler; Object referansı üzerinden Object.equals (referans karşılaştırması) çağrılır. @Override kullanmak bu hatayı yakalar.

? coktan
Çöp toplayıcı ile ilgili hangisi doğrudur?
- System.gc() çağrısı belleğin hemen temizlenmesini garanti eder
* Döngüsel olarak birbirini gösteren ama köklerden erişilemeyen nesneler de toplanabilir
- Referansı null yapılan nesne hemen silinir
- finalize metodu her nesne için garantili çağrılır
- Java da bellek sızıntısı asla olmaz
> Java GC erişilebilirliğe bakar, referans sayımına değil; ancak gereksiz referans tutan koleksiyonlarla yine sızıntı oluşabilir.

? dy
static bir metot, alt sınıfta aynı imzayla yeniden tanımlanırsa bu geçersiz kılma (override) değil gizlemedir (hiding).
= doğru
> Hangi metodun çalışacağı referansın derleme zamanındaki tipine göre belirlenir.

? dy
final bir dizi referansının elemanları değiştirilemez.
= yanlış
> final int[] a = {1, 2}; a[0] = 9; geçerlidir; yalnızca a = new int[3]; yasaktır.

? klasik
Bir `Para` sınıfı (miktar: long kuruş, birim: String) için equals ve hashCode metotlarını doğru şekilde yazınız. Bu iki metodun neden birlikte yazılması gerektiğini HashSet örneğiyle açıklayınız.
= @Override public boolean equals(Object o) { if (this == o) return true; if (!(o instanceof Para)) return false; Para p = (Para) o; return miktar == p.miktar && birim.equals(p.birim); } @Override public int hashCode() { return Objects.hash(miktar, birim); } HashSet önce hashCode ile kovayı bulur, sonra equals ile karşılaştırır. hashCode geçersiz kılınmazsa iki eşit Para farklı hash değerleri alır, farklı kovalara düşer ve set aynı değeri iki kez içerir veya contains yanlış false döner. Puanlama: equals (parametre Object, tip kontrolü, alan karşılaştırması) (4), tutarlı hashCode (3), HashSet açıklaması (3).
> Ondalıklı para miktarları için double yerine kuruş cinsinden long veya BigDecimal kullanmak yuvarlama hatalarını önler.
