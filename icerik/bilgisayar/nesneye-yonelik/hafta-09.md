# 9. Hafta: Arayüzler (Interface)

## kolay

? coktan
Bir sınıfın bir arayüzü uygulaması için hangi anahtar kelime kullanılır?
- extends
* implements
- uses
- interface
- inherits
> class Kus implements Ucabilir { … }

? coktan
Java da bir sınıf kaç arayüzü uygulayabilir?
- Yalnızca 1
- En fazla 2
* Birden fazla (sınırsız)
- Hiç
- Sınıf sayısı kadar
> class Ordek implements Ucabilir, Yuzebilir { … }

? coktan
Arayüzde tanımlanan bir alan varsayılan olarak hangi özelliklere sahiptir?
- private
* public static final (sabit)
- protected
- Değiştirilebilir örnek alanı
- abstract
> Arayüzler örnek durumu (instance state) tutamaz.

? coktan
Arayüzdeki gövdesiz bir metot varsayılan olarak nasıldır?
* public abstract
- private
- static
- final
- protected
> Uygulayan sınıf bu metodu public olarak gerçeklemelidir.

? coktan
Java 8 ile arayüzlere gövdeli metot eklemek için hangi anahtar kelime getirildi?
- abstract
* default
- final
- native
- synchronized
> default metotlar mevcut uygulayıcıları bozmadan arayüze yeni davranış eklemeyi sağlar.

? dy
Arayüzden new ile doğrudan nesne oluşturulabilir.
= yanlış
> Arayüz örneklenemez; ancak uygulayan bir sınıfın (veya anonim sınıf/lambda nın) nesnesi oluşturulabilir.

? dy
Bir arayüz başka bir arayüzü extends ile genişletebilir.
= doğru
> interface A extends B, C { … } şeklinde birden fazla arayüzü bile genişletebilir.

? klasik
`Odenebilir` adında, double tutarHesapla() metodu olan bir arayüz tanımlayınız. Bu arayüzü `Fatura` (sabit tutar) ve `Maas` (gün × günlük ücret) sınıflarına uygulayınız ve farklı nesnelerden oluşan bir listenin toplam tutarını hesaplayınız.
= interface Odenebilir { double tutarHesapla(); } class Fatura implements Odenebilir { double tutar; Fatura(double t) { tutar = t; } public double tutarHesapla() { return tutar; } } class Maas implements Odenebilir { int gun; double ucret; Maas(int g, double u) { gun = g; ucret = u; } public double tutarHesapla() { return gun * ucret; } } main: List<Odenebilir> l = List.of(new Fatura(250), new Maas(20, 500)); double t = 0; for (Odenebilir o : l) t += o.tutarHesapla();. Puanlama: arayüz (2), iki sınıfta public gerçekleme (4), çok biçimli toplam (4).
> Fatura ve Maas arasında kalıtım ilişkisi yoktur; arayüz ilişkisiz sınıflara ortak bir yetenek kazandırır.

## orta

? coktan
Aşağıdaki kod neden derlenmez?
```java
interface Sesli { void ses(); }
class Kedi implements Sesli { void ses() { System.out.println("miyav"); } }
```
- Arayüz metodu void olamaz
* Kedi.ses() public değil; arayüz metodu public olduğu için erişim daraltılamaz
- implements yerine extends yazılmalı
- Kedi abstract olmalı
- Derlenir
> Arayüz metotları örtük public tir; gerçekleme de public olmalıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
interface Selam { default String selam() { return "Merhaba"; } }
class Turk implements Selam { }
class Ingiliz implements Selam { public String selam() { return "Hello"; } }
// main:
Selam a = new Turk(), b = new Ingiliz();
System.out.println(a.selam() + " " + b.selam());
```
- Hello Hello
* Merhaba Hello
- Merhaba Merhaba
- Derleme hatası
- null Hello
> Turk default metodu kullanır, Ingiliz override eder.

? coktan
Soyut sınıf ile arayüz arasındaki farklardan hangisi DOĞRUDUR?
- Arayüzlerin yapıcısı olabilir
* Bir sınıf yalnızca bir soyut sınıftan türeyebilir ama birden çok arayüz uygulayabilir
- Soyut sınıflar static metot içeremez
- Arayüzler alan (değişken) tutabilir ve değiştirilebilir
- İkisi arasında fark yoktur
> Soyut sınıflar yapıcı ve örnek alanı içerebilir; arayüzler içeremez.

? coktan
Yalnızca tek bir soyut metodu olan arayüze ne ad verilir?
- İşaret (marker) arayüzü
* Fonksiyonel arayüz (lambda ile kullanılabilir)
- Soyut arayüz
- Genel arayüz
- Final arayüz
> Örneğin Runnable, Comparator; @FunctionalInterface ile işaretlenebilir.

? coktan
Aşağıdaki lambda ifadesi hangi arayüzü gerçekler?
```java
Comparator<String> c = (a, b) -> a.length() - b.length();
```
- String leri alfabetik sıralar
* String leri uzunluğa göre artan sırada karşılaştırır
- String leri birleştirir
- Derleme hatası verir
- String leri uzunluğa göre azalan sırada karşılaştırır
> Negatif sonuç a nın önce gelmesi demektir.

? dy
Bir arayüz private metotlar içerebilir (Java 9+).
= doğru
> default metotlar arasında ortak kodu paylaşmak için private yardımcı metotlar yazılabilir.

? dy
Serializable gibi hiç metodu olmayan arayüzler anlamsızdır.
= yanlış
> İşaret (marker) arayüzleri, nesnenin belirli bir yeteneğe sahip olduğunu tip sistemi üzerinden bildirir.

? klasik
Bir sınıf, aynı imzalı default metoda sahip iki arayüzü uygularsa ne olur? Örnekle açıklayınız ve çözümünü yazınız.
= interface A { default String ad() { return "A"; } } interface B { default String ad() { return "B"; } } class C implements A, B { }. Bu kod derlenmez: C hangi ad() yi kalıtım alacağını bilemez (elmas problemi). Çözüm: C, metodu override etmek zorundadır ve isterse belirli bir arayüzün sürümünü çağırabilir: class C implements A, B { public String ad() { return A.super.ad() + B.super.ad(); } }. Puanlama: çakışmanın açıklanması (4), override zorunluluğu (3), X.super.metot() sözdizimi (3).
> Sınıfta tanımlı bir metot her zaman arayüzdeki default metottan önceliklidir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
interface I { default String f() { return "I"; } }
class P { public String f() { return "P"; } }
class Q extends P implements I { }
// main:
System.out.println(new Q().f());
```
* P
- I
- PI
- Derleme hatası
- null
> "Sınıf kazanır" kuralı: üst sınıftaki somut metot, arayüzün default metoduna tercih edilir.

? coktan
Arayüzdeki static bir metot nasıl çağrılır?
```java
interface Yardimci { static int iki() { return 2; } }
class K implements Yardimci { }
```
* Yardimci.iki()
- new K().iki()
- K.iki()
- iki()
- super.iki()
> Arayüz static metotları uygulayan sınıflara kalıtımla geçmez; arayüz adıyla çağrılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
interface Sekil { double alan(); default String bilgi() { return "Alan: " + alan(); } }
// main:
Sekil s = () -> 3.0;
System.out.println(s.bilgi());
```
- Derleme hatası; lambda default metodu olan arayüzle kullanılamaz
* Alan: 3.0
- Alan: 3
- 3.0
- null
> Sekil yalnızca bir soyut metot içerdiği için fonksiyonel arayüzdür; default metotlar bunu bozmaz.

? coktan
Arayüz ayrımı ilkesi (Interface Segregation Principle) ne önerir?
- Tüm metotları tek büyük bir arayüzde toplamayı
* İstemcileri kullanmadıkları metotlara bağımlı kılmamak için büyük arayüzleri küçük, amaca özgü arayüzlere bölmeyi
- Arayüz yerine soyut sınıf kullanmayı
- Arayüzlere alan eklemeyi
- Her sınıfın tek bir arayüz uygulamasını
> Örneğin Yazici, Tarayici, Faks arayüzleri ayrı tanımlanır; basit bir yazıcı yalnızca Yazici yı uygular.

? coktan
Aşağıdaki kod derlenir mi ve çıktısı nedir?
```java
interface Sayac { int SINIR = 10; }
class S implements Sayac { void f() { SINIR = 20; } }
```
- Derlenir, SINIR 20 olur
* Derlenmez; arayüz alanları örtük final dır
- Derlenir, ama çalışma zamanı hatası verir
- Derlenir, SINIR 10 kalır
- Derlenmez; f public olmalıdır
> Arayüz alanları public static final dır; yeniden atanamaz.

? dy
Bir lambda ifadesi, dış kapsamdaki yerel bir değişkeni yalnızca o değişken etkin olarak final (effectively final) ise kullanabilir.
= doğru
> Lambda gövdesinde veya sonrasında değiştirilen yerel değişkenler yakalanamaz.

? dy
Comparable<T> arayüzü, nesneler arasında birden çok farklı sıralama tanımlamak için idealdir.
= yanlış
> Comparable tek bir "doğal sıralama" tanımlar; farklı sıralamalar için birden çok Comparator kullanılır.

? klasik
`Ogrenci` sınıfı için (ad, ortalama) (a) Comparable ile ortalamaya göre azalan doğal sıralamayı, (b) Comparator ile ada göre alfabetik sıralamayı yazınız. Bir listeyi her iki yöntemle sıralayan kodu gösteriniz.
= (a) class Ogrenci implements Comparable<Ogrenci> { String ad; double ort; public int compareTo(Ogrenci o) { return Double.compare(o.ort, this.ort); } } Collections.sort(liste); (b) liste.sort(Comparator.comparing(o -> o.ad)); veya liste.sort((x, y) -> x.ad.compareTo(y.ad));. Puanlama: Comparable gerçeklemesi ve azalan sıra (4), Double.compare kullanımı (1), Comparator ile ad sıralaması (4), sıralama çağrıları (1).
> Ondalıklı sayıları çıkarıp int e çevirmek (int)(o.ort − this.ort) küçük farklarda yanlış sonuç verir; Double.compare kullanılmalıdır.
