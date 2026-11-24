# 6. Hafta: Çok Biçimlilik (Polimorfizm)

## kolay

? coktan
Çok biçimlilik en iyi hangi örnekle açıklanır?
- Bir sınıfın birden fazla alanı olması
* Aynı metot çağrısının (ör. hayvan.sesCikar()) nesnenin gerçek tipine göre farklı davranış göstermesi
- Bir metodun birçok kez çağrılması
- Bir nesnenin kopyalanması
- Bir sınıfın birden fazla yapıcısı olması
> Kedi "miyav", Köpek "hav" der; çağrı aynıdır.

? coktan
`Hayvan h = new Kedi();` satırı neden geçerlidir? (Kedi extends Hayvan)
- Kedi ve Hayvan aynı sınıftır
* Alt sınıf nesnesi üst sınıf referansıyla gösterilebilir (yukarı dönüşüm)
- new her tipe atanabilir
- Hayvan soyut olduğu için
- Geçerli değildir
> Her Kedi bir Hayvandır.

? coktan
Aynı sınıfta aynı adlı fakat farklı parametreli metotlar tanımlamaya ne denir?
* Aşırı yükleme (overloading)
- Geçersiz kılma (overriding)
- Kalıtım
- Kapsülleme
- Gizleme (hiding)
> Hangi metodun çağrılacağı derleme zamanında parametrelere göre seçilir.

? coktan
Çalışma zamanında, nesnenin gerçek tipine göre hangi metodun çağrılacağının belirlenmesine ne ad verilir?
- Statik bağlama
* Dinamik (geç) bağlama
- Derleme
- Aşırı yükleme
- Tip silme
> Override edilmiş metotlar dinamik bağlama ile çağrılır.

? coktan
Bir nesnenin belirli bir tipten olup olmadığını kontrol eden operatör hangisidir?
- typeof
* instanceof
- isType
- equals
- ==
> if (h instanceof Kedi k) { … } (Java 16+ desen eşleştirmesi).

? dy
Override edilmiş bir metodun hangi sürümünün çalışacağı referans değişkeninin tipine göre belirlenir.
= yanlış
> Nesnenin gerçek (çalışma zamanı) tipine göre belirlenir.

? dy
Aşırı yüklenmiş metotlar yalnızca dönüş tipleri farklıysa ayırt edilebilir.
= yanlış
> Dönüş tipi tek başına yeterli değildir; parametre listesi farklı olmalıdır.

? klasik
Bir `Sekil` üst sınıfı (alan() metodu) ve `Daire`, `Kare` alt sınıflarını yazınız. Farklı şekillerden oluşan bir diziyi dolaşıp toplam alanı hesaplayan kodu, şeklin tipini kontrol etmeden (if/instanceof kullanmadan) yazınız.
= abstract class Sekil { abstract double alan(); } class Daire extends Sekil { double r; Daire(double r) { this.r = r; } double alan() { return Math.PI * r * r; } } class Kare extends Sekil { double a; Kare(double a) { this.a = a; } double alan() { return a * a; } } main: Sekil[] s = { new Daire(1), new Kare(2) }; double t = 0; for (Sekil x : s) t += x.alan();. Puanlama: üst sınıf (2), alt sınıflarda override (4), tip kontrolsüz döngü (4).
> Yeni bir şekil eklemek, toplama kodunu değiştirmeyi gerektirmez (açık-kapalı ilkesi).

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { void f(int x) { System.out.print("int "); }
          void f(double x) { System.out.print("double "); } }
// main:
A a = new A();
a.f(5); a.f(5.0); a.f('c');
```
- int double double
* int double int
- int int int
- double double double
- Derleme hatası
> 'c' char dır; en yakın genişletme int e yapılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class Hayvan { String s() { return "H"; } }
class Kopek extends Hayvan { String s() { return "K"; } }
class Kedi extends Hayvan { }
// main:
Hayvan[] d = { new Hayvan(), new Kopek(), new Kedi() };
for (Hayvan h : d) System.out.print(h.s());
```
- HHH
* HKH
- HKK
- KKK
- Derleme hatası
> Kedi s() yi override etmediği için Hayvan sürümü çalışır.

? coktan
Aşağıdaki aşağı dönüşüm (downcast) çalışma zamanında ne olur?
```java
Hayvan h = new Kedi();
Kopek k = (Kopek) h;
```
- Başarılı olur
* ClassCastException fırlatılır
- Derleme hatası
- k null olur
- h Kopek e dönüşür
> Nesnenin gerçek tipi Kopek değildir; derleyici Hayvan → Kopek dönüşümüne izin verir ama çalışma zamanı reddeder.

? coktan
Aşağıdaki kod derlenir mi?
```java
Hayvan h = new Kedi();
h.tirmala();   // tirmala() yalnızca Kedi de tanımlı
```
- Evet, Kedi nin metodu çağrılır
* Hayır; derleyici referans tipine (Hayvan) bakar ve tirmala() orada yoktur
- Evet ama çalışma zamanında hata verir
- Evet, null döner
- Hayır, çünkü Kedi soyuttur
> Kullanılabilir metotlar derleme zamanı tipine göre belirlenir; ((Kedi) h).tirmala() yazılmalıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
static void yaz(Object o) { System.out.print("Object "); }
static void yaz(String s) { System.out.print("String "); }
// main:
Object o = "merhaba";
yaz(o); yaz("merhaba");
```
- String String
* Object String
- Object Object
- String Object
- Derleme hatası
> Aşırı yükleme derleme zamanında, argümanın derleme zamanı tipine göre seçilir.

? dy
Çok biçimlilik sayesinde, yeni bir alt sınıf eklendiğinde üst sınıf tipiyle çalışan mevcut kodu değiştirmeye gerek kalmaz.
= doğru
> Açık-kapalı ilkesinin uygulanmasıdır.

? dy
private metotlar override edilebilir.
= yanlış
> private metotlar alt sınıfa görünmez; alt sınıfta aynı adlı metot bağımsız yeni bir metottur.

? klasik
Aşırı yükleme (overloading) ile geçersiz kılma (overriding) arasındaki farkları; nerede tanımlandıkları, imza, bağlama zamanı ve amaç açısından karşılaştırınız. Her biri için kısa bir örnek veriniz.
= Aşırı yükleme: aynı sınıfta (veya kalıtımla gelenle) aynı ad, farklı parametre listesi; derleme zamanında (statik) bağlanır; aynı işi farklı girdilerle yapmak için. Örnek: topla(int, int) ve topla(double, double). Geçersiz kılma: alt sınıfta, aynı imza (ad + parametreler), uyumlu dönüş tipi; çalışma zamanında (dinamik) bağlanır; alt sınıfa özgü davranış sağlamak için. Örnek: Kedi.ses() Hayvan.ses() i override eder. Puanlama: her karşılaştırma ölçütü 2 puan (8), örnekler (2).
> Aşırı yükleme "derleme zamanı çok biçimliliği", geçersiz kılma "çalışma zamanı çok biçimliliği" olarak da adlandırılır.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { void f(A a) { System.out.print("AA "); } }
class B extends A {
    void f(A a) { System.out.print("BA "); }
    void f(B b) { System.out.print("BB "); }
}
// main:
A x = new B();
B y = new B();
x.f(y); y.f(y); y.f(x);
```
- BB BB BA
* BA BB BA
- AA BB BA
- BA BA BA
- BB BB BB
> x.f(y): derleme zamanında A sınıfında yalnızca f(A) vardır; çalışma zamanında B.f(A) çalışır → BA. y.f(y): B tipi üzerinden en özel f(B) → BB. y.f(x): x in derleme tipi A → f(A) → BA.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
static void m(int x)     { System.out.print("int "); }
static void m(long x)    { System.out.print("long "); }
static void m(Integer x) { System.out.print("Integer "); }
static void m(int... x)  { System.out.print("varargs "); }
// main:
byte b = 1;
m(b);
```
- Integer
- varargs
* int
- long
- Derleme hatası
> Öncelik sırası: genişletme (widening) > kutulama (boxing) > değişken argüman (varargs). byte → int en yakın genişletmedir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
Object o = new int[]{1, 2};
if (o instanceof int[] a && a.length > 1) System.out.print(a[1]);
else System.out.print("yok");
```
* 2
- 1
- yok
- Derleme hatası
- ClassCastException
> Diziler de nesnedir; desen eşleştirmeli instanceof değişkeni && sonrasında kullanılabilir.

? coktan
Java da çift dağıtım (double dispatch) problemi hangi tasarım deseniyle tipik olarak çözülür?
- Singleton
* Visitor
- Factory
- Adapter
- Observer
> Java tek dağıtımlıdır (yalnızca alıcının çalışma zamanı tipine bakar); Visitor ikinci bir çağrıyla argümanın tipini de devreye sokar.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class P { public String toString() { return "P"; } }
class Q extends P { public String toString() { return "Q" + super.toString(); } }
// main:
P p = new Q();
System.out.println("" + p);
```
- P
- Q
* QP
- PQ
- Derleme hatası
> String birleştirme toString() i çağırır; dinamik bağlama Q.toString() i seçer, o da super.toString() i çağırır.

? dy
Java da alanlar (field) da metotlar gibi dinamik olarak bağlanır.
= yanlış
> Alan erişimi referansın derleme zamanı tipine göre statik olarak çözülür.

? dy
Bir arayüz referansı, o arayüzü uygulayan herhangi bir sınıfın nesnesini gösterebilir.
= doğru
> List<String> l = new ArrayList<>(); bunun yaygın bir örneğidir.

? klasik
Aşağıdaki kodun çıktısını açıklayınız.
```java
class Arac {
    String tip() { return "Arac"; }
    void bilgi() { System.out.println(tip() + " " + tekerlek()); }
    static int tekerlek() { return 4; }
}
class Bisiklet extends Arac {
    String tip() { return "Bisiklet"; }
    static int tekerlek() { return 2; }
}
// main:
Arac a = new Bisiklet();
a.bilgi();
```
= bilgi() kalıtımla Arac tan gelir. İçindeki tip() çağrısı override edilmiş bir örnek metodudur; dinamik bağlamayla Bisiklet.tip() çalışır: "Bisiklet". tekerlek() ise static tir; static metotlar override edilmez, bilgi() Arac sınıfında tanımlı olduğu için Arac.tekerlek() bağlanır: 4. Çıktı: "Bisiklet 4". Puanlama: dinamik bağlama (4), static metodun gizlenmesi ve statik bağlama (4), doğru çıktı (2).
> Statik metotlarda çok biçimlilik beklemek yaygın bir hatadır.
