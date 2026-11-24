# 5. Hafta: Kalıtım

## kolay

? coktan
Java da bir sınıfın başka bir sınıftan kalıtım alması için hangi anahtar kelime kullanılır?
- implements
* extends
- inherits
- super
- import
> class Kedi extends Hayvan { … }

? coktan
Java da bir sınıf en fazla kaç sınıftan doğrudan kalıtım alabilir?
* 1
- 2
- Sınırsız
- 0
- 3
> Java sınıflarda çoklu kalıtımı desteklemez; birden fazla arayüz ise uygulanabilir.

? coktan
Alt sınıfta üst sınıfın yapıcısını çağırmak için ne kullanılır?
- this()
* super()
- parent()
- base()
- extends()
> super(...) alt sınıf yapıcısının ilk deyimi olmalıdır.

? coktan
Java da tüm sınıfların ortak atası hangi sınıftır?
- Class
* Object
- Main
- System
- Base
> extends yazılmayan her sınıf örtük olarak Object ten türer.

? coktan
Kalıtım hangi ilişkiyi modeller?
* "bir türüdür" (is-a)
- "sahiptir" (has-a)
- "kullanır" (uses)
- "bağlıdır" (depends-on)
- "içerir" (contains)
> Kedi bir Hayvandır; Araba ise bir Motora sahiptir (kompozisyon).

? dy
Alt sınıf, üst sınıfın private alanlarına doğrudan erişebilir.
= yanlış
> private üyeler kalıtımla gelir ama doğrudan erişilemez; protected veya getter kullanılır.

? dy
Alt sınıf, üst sınıftaki bir metodu aynı imzayla yeniden tanımlayarak geçersiz kılabilir (override).
= doğru
> @Override açıklaması derleyicinin imzayı doğrulamasını sağlar.

? klasik
`Calisan` (ad, maas) üst sınıfını ve ondan türeyen `Yonetici` (ek olarak prim) alt sınıfını yazınız. Yonetici nin toplamMaas() metodu maas + prim döndürsün; yapıcılar super kullanılarak zincirlensin.
= class Calisan { protected String ad; protected double maas; Calisan(String ad, double maas) { this.ad = ad; this.maas = maas; } double toplamMaas() { return maas; } } class Yonetici extends Calisan { private double prim; Yonetici(String ad, double maas, double prim) { super(ad, maas); this.prim = prim; } @Override double toplamMaas() { return maas + prim; } }. Puanlama: üst sınıf (2), extends ve super çağrısı (4), override edilen metot (3), @Override kullanımı (1).
> toplamMaas() içinde super.toplamMaas() + prim yazmak da doğru ve tekrar kullanıma daha uygundur.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }
// main:
new C();
```
- C
- CBA
* ABC
- AC
- BC
> Yapıcılar üstten alta doğru çalışır: her yapıcı önce örtük super() çağırır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { String ad() { return "A"; } }
class B extends A { String ad() { return "B" + super.ad(); } }
// main:
System.out.println(new B().ad());
```
- A
- B
* BA
- AB
- Derleme hatası
> super.ad() üst sınıfın sürümünü çağırır.

? coktan
Aşağıdaki kod neden derlenmez?
```java
class A { A(int x) { } }
class B extends A { B() { } }
```
- B nin yapıcısı public değildir
* B nin yapıcısı örtük super() çağırır ama A nın parametresiz yapıcısı yoktur
- A soyut olmalıdır
- B, A dan kalıtım alamaz
- Derlenir
> B() { super(0); } gibi açık bir çağrı gerekir.

? coktan
Geçersiz kılma (override) kuralı hangisidir?
- Alt sınıftaki metot daha kısıtlı erişime sahip olabilir
* Alt sınıftaki metot daha kısıtlı erişime sahip olamaz (ör. public metot protected yapılamaz)
- Dönüş tipi tamamen farklı olabilir
- Parametre sayısı değişebilir
- static metot override edilebilir
> Erişim genişletilebilir ama daraltılamaz; dönüş tipi aynı veya alt tip (kovaryant) olabilir.

? coktan
Object sınıfının toString metodu geçersiz kılınmazsa `System.out.println(nesne)` ne yazdırır?
- Nesnenin alanlarını
* Sınıf adı + "@" + hash kodu (onaltılık)
- null
- Boş satır
- Derleme hatası
> Örneğin Ogrenci@1b6d3586.

? dy
protected üyeler alt sınıflardan erişilebilir.
= doğru
> protected, alt sınıflar ve aynı paket için erişim sağlar.

? dy
Bir alt sınıf nesnesi oluşturulurken üst sınıfın yapıcısı çalışmaz.
= yanlış
> Her nesne oluşumunda yapıcı zinciri Object e kadar çalışır.

? klasik
Aşağıdaki programın çıktısını gerekçesiyle bulunuz.
```java
class Hayvan {
    String ses() { return "..."; }
    String tanit() { return "Ben " + ses(); }
}
class Kedi extends Hayvan {
    String ses() { return "miyav"; }
}
// main:
System.out.println(new Hayvan().tanit());
System.out.println(new Kedi().tanit());
```
= Hayvan nesnesi için tanit() içindeki ses() çağrısı Hayvan.ses() i çalıştırır: "Ben ...". Kedi nesnesi için tanit() kalıtımla gelir, ancak içindeki ses() çağrısı nesnenin gerçek tipine göre (dinamik bağlama) Kedi.ses() i çalıştırır: "Ben miyav". Puanlama: birinci satır (3), ikinci satır (4), dinamik bağlama gerekçesi (3).
> Üst sınıftaki bir metot, override edilmiş alt sınıf metodunu çağırabilir; şablon metot deseninin temeli budur.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A {
    A() { yaz(); }
    void yaz() { System.out.print("A"); }
}
class B extends A {
    int x = 5;
    void yaz() { System.out.print(x); }
}
// main:
new B();
```
- A
- 5
* 0
- A5
- Derleme hatası
> A nın yapıcısı override edilmiş B.yaz() ı çağırır; bu anda B nin alanları henüz ilk değerlerini almamıştır (x = 0). Yapıcıdan override edilebilir metot çağırmak bu yüzden tehlikelidir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { int v = 1; int getV() { return v; } }
class B extends A { int v = 2; int getV() { return v; } }
// main:
A a = new B();
System.out.println(a.v + " " + a.getV());
```
- 2 2
* 1 2
- 1 1
- 2 1
- Derleme hatası
> Alanlar override edilmez, gizlenir; alan erişimi referansın derleme zamanı tipine (A) göre, metot çağrısı gerçek tipe (B) göre çözülür.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
class A { static String f() { return "A"; } }
class B extends A { static String f() { return "B"; } }
// main:
A a = new B();
System.out.println(a.f());
```
* A
- B
- AB
- Derleme hatası
- null
> static metotlar override edilmez (gizlenir); çağrı referans tipine (A) göre bağlanır.

? coktan
Kovaryant dönüş tipi kuralına göre hangisi geçerli bir override dur?
```java
class Hayvan { Hayvan dogur() { return new Hayvan(); } }
```
- class Kedi extends Hayvan { Object dogur() { … } }
* class Kedi extends Hayvan { Kedi dogur() { … } }
- class Kedi extends Hayvan { void dogur() { … } }
- class Kedi extends Hayvan { int dogur() { … } }
- class Kedi extends Hayvan { static Hayvan dogur() { … } }
> Override eden metot, dönüş tipi olarak orijinal tipin alt tipini döndürebilir.

? coktan
"Kalıtım yerine kompozisyonu tercih et" önerisinin temel gerekçesi nedir?
- Kompozisyon daha hızlıdır
* Kalıtım üst sınıfın iç gerçeklemesine sıkı bağlılık yaratır ve üst sınıftaki değişiklikler alt sınıfları bozabilir (kırılgan temel sınıf)
- Java kalıtımı desteklemez
- Kompozisyon çoklu kalıtım sağlar
- Kalıtım bellek sızıntısına yol açar
> Kompozisyon, davranışı başka bir nesneye devrederek daha gevşek bağlılık sağlar.

? dy
Bir sınıf final olarak tanımlanırsa ondan kalıtım alınamaz.
= doğru
> Örneğin String final bir sınıftır.

? dy
Alt sınıftaki bir metot, üst sınıftaki metodun fırlatmadığı yeni bir denetlenen (checked) istisnayı throws ile bildirerek onu geçersiz kılabilir.
= yanlış
> Override eden metot daha geniş denetlenen istisna bildiremez; yalnızca aynı, daha dar veya hiç bildirmez.

? klasik
"Kare bir Dikdörtgendir" ilişkisini kalıtımla (class Kare extends Dikdortgen) modellemenin neden sorunlu olabileceğini Liskov Yerine Geçme İlkesi ile açıklayınız.
= Dikdortgen setEn ve setBoy metotlarıyla bağımsız olarak değiştirilebilir; bu davranışa güvenen kod, örneğin d.setEn(5); d.setBoy(4); assert d.alan() == 20 yazabilir. Kare, en ve boyun eşit kalması için setEn çağrıldığında boyu da değiştirmek zorundadır. Bu durumda Kare nesnesi Dikdortgen beklenen yerde kullanılınca alan 16 olur ve beklenti bozulur. Liskov ilkesine göre alt tip, üst tipin yerine konduğunda programın doğruluğu bozulmamalıdır; bozulduğu için bu kalıtım yanlıştır. Çözümler: ikisini ortak bir Sekil arayüzünden türetmek veya değişmez (immutable) şekiller kullanmak. Puanlama: davranış farkının açıklanması (4), LSP tanımı (3), çözüm önerisi (3).
> Matematikteki "bir türüdür" ilişkisi, değiştirilebilir nesnelerde davranışsal alt tip ilişkisi anlamına gelmeyebilir.
