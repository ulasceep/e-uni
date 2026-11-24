# 8. Hafta: Soyut Sınıflar

## kolay

? coktan
Soyut (abstract) bir sınıf için hangisi doğrudur?
- new ile nesnesi oluşturulabilir
* new ile doğrudan nesnesi oluşturulamaz
- Hiç metodu olamaz
- final olmak zorundadır
- Yapıcısı olamaz
> Soyut sınıflar alt sınıflar için ortak bir taban sağlar.

? coktan
Gövdesi olmayan ve alt sınıflar tarafından yazılması gereken metoda ne denir?
- static metot
- final metot
* Soyut (abstract) metot
- private metot
- Yapıcı
> abstract double alan(); şeklinde, gövdesiz bildirilir.

? coktan
Bir sınıfta en az bir soyut metot varsa sınıf nasıl tanımlanmalıdır?
- final
* abstract
- static
- private
- public olmak yeterlidir
> Soyut metodu olan sınıf soyut olmak zorundadır.

? coktan
Soyut bir sınıftan türeyen somut (abstract olmayan) bir alt sınıf ne yapmak zorundadır?
- Hiçbir şey
* Tüm soyut metotları gerçeklemek (override etmek)
- Yalnızca yapıcıyı yazmak
- Tüm alanları yeniden tanımlamak
- final olmak
> Aksi halde alt sınıf da abstract olarak tanımlanmalıdır.

? coktan
Soyut bir sınıf tipinde referans değişkeni tanımlanabilir mi?
* Evet; alt sınıf nesnelerini gösterebilir (Sekil s = new Daire(1);)
- Hayır, hiçbir zaman
- Yalnızca null değeriyle
- Yalnızca static bağlamda
- Yalnızca dizi olarak
> Soyut tipler çok biçimli referanslar için idealdir.

? dy
Soyut bir sınıf hem soyut hem somut (gövdeli) metotlar içerebilir.
= doğru
> Ortak davranış somut metotlarla, değişen kısım soyut metotlarla ifade edilir.

? dy
Soyut sınıfların yapıcısı olamaz.
= yanlış
> Soyut sınıfların yapıcısı olabilir; alt sınıf yapıcıları super(...) ile onu çağırır.

? klasik
Bir `Calisan` soyut sınıfı tasarlayınız: ad alanı, soyut double maasHesapla() metodu ve "ad: maas" yazdıran somut bilgiYaz() metodu olsun. `TamZamanli` (sabit aylık) ve `SaatlikCalisan` (saat × ücret) alt sınıflarını yazınız.
= abstract class Calisan { protected String ad; Calisan(String ad) { this.ad = ad; } abstract double maasHesapla(); void bilgiYaz() { System.out.println(ad + ": " + maasHesapla()); } } class TamZamanli extends Calisan { double aylik; TamZamanli(String ad, double aylik) { super(ad); this.aylik = aylik; } double maasHesapla() { return aylik; } } class SaatlikCalisan extends Calisan { double saat, ucret; SaatlikCalisan(String ad, double s, double u) { super(ad); saat = s; ucret = u; } double maasHesapla() { return saat * ucret; } }. Puanlama: soyut sınıf ve soyut metot (3), somut bilgiYaz (2), iki alt sınıf ve override (4), super çağrıları (1).
> bilgiYaz içindeki maasHesapla() çağrısı dinamik olarak doğru alt sınıf sürümünü çalıştırır.

## orta

? coktan
Aşağıdaki kod neden derlenmez?
```java
abstract class Sekil { abstract double alan(); }
class Kare extends Sekil { double a; }
```
- Sekil in yapıcısı yok
* Kare somut bir sınıftır ama soyut alan() metodunu gerçeklememiştir
- a alanı private değil
- abstract metot public olmalı
- Derlenir
> Ya alan() yazılmalı ya da Kare abstract tanımlanmalıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
abstract class A {
    A() { System.out.print("A"); }
    abstract void f();
}
class B extends A {
    B() { System.out.print("B"); }
    void f() { System.out.print("f"); }
}
// main:
A a = new B();
a.f();
```
- Bf
* ABf
- Af
- Derleme hatası
- BAf
> Soyut sınıfın yapıcısı alt sınıf nesnesi oluşturulurken çalışır.

? coktan
Şablon metot (template method) deseninde soyut sınıfın rolü nedir?
- Tüm adımları alt sınıfa bırakmak
* Algoritmanın iskeletini (adımların sırasını) final bir metotta tanımlayıp bazı adımları soyut metotlarla alt sınıflara bırakmak
- Nesne oluşturmayı yönetmek
- Tek bir nesne oluşmasını garanti etmek
- Arayüzleri birbirine uyarlamak
> Örnek: hazirla() { suyuKaynat(); demle(); bardagaDok(); ekle(); } — demle() ve ekle() alt sınıfa bırakılır.

? coktan
abstract ve final anahtar kelimeleri bir metotta birlikte kullanılabilir mi?
- Evet, her zaman
* Hayır; abstract metot override edilmek zorundadır, final ise override edilemez
- Yalnızca static metotlarda
- Yalnızca private metotlarda
- Yalnızca yapıcılarda
> Benzer şekilde abstract ve private, abstract ve static birlikte kullanılamaz.

? coktan
Aşağıdaki kodda hangi satır derleme hatasıdır?
```java
abstract class Hayvan { abstract String ses(); }
Hayvan h1 = new Hayvan();                               // (1)
Hayvan h2 = new Hayvan() { String ses() { return "x"; } }; // (2)
Hayvan[] dizi = new Hayvan[3];                           // (3)
```
* (1)
- (2)
- (3)
- (1) ve (3)
- Hiçbiri
> (2) anonim bir alt sınıf oluşturur; (3) yalnızca referans dizisi ayırır, nesne oluşturmaz.

? dy
Hiç soyut metodu olmayan bir sınıf da abstract olarak tanımlanabilir.
= doğru
> Bu, sınıfın doğrudan örneklenmesini engellemek için yapılabilir.

? dy
Soyut sınıftan türeyen bir alt sınıf da soyut olabilir ve soyut metotların yalnızca bir kısmını gerçekleyebilir.
= doğru
> Kalan soyut metotlar zincirin daha aşağısındaki somut bir sınıfta gerçeklenir.

? klasik
Bir rapor üretme sürecini şablon metot deseniyle tasarlayınız: `Rapor` soyut sınıfında final olan uret() metodu sırasıyla baslik(), icerik() ve altBilgi() metotlarını çağırsın; baslik() ve altBilgi() somut, icerik() soyut olsun. `SatisRaporu` alt sınıfını yazınız.
= abstract class Rapor { public final String uret() { return baslik() + icerik() + altBilgi(); } protected String baslik() { return "=== RAPOR ===\n"; } protected abstract String icerik(); protected String altBilgi() { return "\n--- son ---"; } } class SatisRaporu extends Rapor { protected String icerik() { return "Toplam satis: 1500 TL"; } }. uret() final olduğundan adımların sırası alt sınıflarca değiştirilemez. Puanlama: final şablon metot (4), soyut ve somut adımlar (3), alt sınıf (2), final in gerekçesi (1).
> Alt sınıflar isterse baslik() veya altBilgi() yi override ederek bu "kanca" adımları özelleştirebilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
abstract class A {
    abstract int deger();
    int ikiKat() { return deger() * 2; }
}
class B extends A { int deger() { return 7; } }
class C extends B { int deger() { return super.deger() + 1; } }
// main:
A a = new C();
System.out.println(a.ikiKat());
```
- 14
* 16
- 8
- 15
- Derleme hatası
> C.deger() = B.deger() + 1 = 8; ikiKat() = 16.

? coktan
Aşağıdaki kod derlenir mi?
```java
abstract class A { abstract void f(); }
abstract class B extends A { }
class C extends B { }
```
- Evet
* Hayır; C somuttur ama A dan gelen f() gerçeklenmemiştir
- Hayır; B soyut olamaz
- Hayır; B gövdesiz olamaz
- Evet, f() varsayılan olarak boş gövde alır
> Soyut metot zincirin ilk somut sınıfında gerçeklenmelidir.

? coktan
Soyut bir sınıfın yapıcısının erişimi neden çoğunlukla protected seçilir?
- Derleyici zorunlu tuttuğu için
* Yalnızca alt sınıfların çağırması anlamlı olduğu için (soyut sınıf zaten doğrudan örneklenemez)
- private olamayacağı için
- public yapıcı derleme hatası verdiği için
- static olması gerektiği için
> public yapıcı da geçerlidir; protected niyeti daha açık ifade eder.

? coktan
Hangi durumda soyut sınıf, arayüze göre daha uygun bir seçimdir?
- Birbiriyle ilişkisiz sınıfların ortak bir yeteneği tanımlanacaksa
* Yakından ilişkili sınıfların ortak durumu (alanları) ve kısmi gerçeklemesi paylaşılacaksa
- Çoklu kalıtım gerekiyorsa
- Sadece sabitler tanımlanacaksa
- Lambda ifadesiyle kullanılacaksa
> Arayüzler alan (durum) tutamaz; soyut sınıflar tutabilir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
abstract class Kahve {
    final String hazirla() { return "su-" + demle() + "-" + (sutEklensinMi() ? "sut" : "sade"); }
    abstract String demle();
    boolean sutEklensinMi() { return false; }
}
class Latte extends Kahve {
    String demle() { return "espresso"; }
    boolean sutEklensinMi() { return true; }
}
// main:
System.out.println(new Latte().hazirla());
```
- su-espresso-sade
* su-espresso-sut
- espresso-sut
- su--sut
- Derleme hatası
> sutEklensinMi() bir "kanca" (hook) metottur; alt sınıf isteğe bağlı olarak değiştirir.

? dy
Soyut bir sınıf, main metodu içerebilir ve çalıştırılabilir.
= doğru
> main static tir; nesne oluşturmayı gerektirmez.

? dy
Anonim iç sınıflar soyut bir sınıfın nesnesini, tüm soyut metotları yerinde gerçekleyerek oluşturabilir.
= doğru
> new Sekil() { double alan() { return 1; } } aslında Sekil in isimsiz bir alt sınıfının nesnesidir.

? klasik
Bir oyunda `Karakter` soyut sınıfı vardır: can alanı, saldir() soyut metodu ve hasarAl(int) somut metodu. hasarAl, canı azaltıp 0 ın altına düşürmesin. `Savasci` (saldırı gücü 10) ve `Buyucu` (saldırı gücü 15, her saldırıda 5 mana harcar, manası yoksa 0 hasar) alt sınıflarını yazınız.
= abstract class Karakter { protected int can = 100; abstract int saldir(); void hasarAl(int h) { can = Math.max(0, can - h); } } class Savasci extends Karakter { int saldir() { return 10; } } class Buyucu extends Karakter { private int mana = 20; int saldir() { if (mana < 5) return 0; mana -= 5; return 15; } }. Puanlama: soyut sınıf ve hasarAl (3), Savasci (2), Buyucu mana mantığı (4), override (1).
> Ortak davranış (hasar alma) bir kez yazılır; farklı davranış (saldırı) alt sınıflara bırakılır.
