# 11. Hafta: Generic Yapılar

## kolay

? coktan
Generic (genel) yapıların temel faydası nedir?
- Programı hızlandırmak
* Derleme zamanında tip güvenliği sağlamak ve tip dönüşümlerini (cast) ortadan kaldırmak
- Belleği azaltmak
- Çoklu kalıtım sağlamak
- İstisnaları engellemek
> List<String> içine yanlışlıkla Integer eklemek derleme hatası verir.

? coktan
`List<String> liste = new ArrayList<>();` satırındaki `<>` ne olarak adlandırılır?
- Joker
* Elmas (diamond) operatörü
- Cast operatörü
- Tip silme
- Varargs
> Tip argümanı sol taraftan çıkarılır (Java 7+).

? coktan
Generic tiplerde tip argümanı olarak ilkel tipler (int, double) kullanılabilir mi?
- Evet, doğrudan
* Hayır; sarmalayıcı sınıflar (Integer, Double) kullanılır
- Yalnızca int kullanılabilir
- Yalnızca dizilerde
- Yalnızca static metotlarda
> List<int> geçersizdir; List<Integer> kullanılır ve otomatik kutulama (autoboxing) yapılır.

? coktan
Aşağıdaki generic sınıfta T neyi temsil eder?
```java
class Kutu<T> { private T icerik; T al() { return icerik; } }
```
- Belirli bir sınıfı
* Kullanım sırasında belirlenecek bir tip parametresini
- Sabit bir değeri
- Bir metodu
- Bir istisnayı
> Kutu<String>, Kutu<Integer> gibi farklı tiplerle kullanılır.

? coktan
Generic bir metot nasıl tanımlanır?
- static void yaz(T x)
* static <T> void yaz(T x)
- static void <T> yaz(T x)
- static void yaz<T>(T x)
- generic static void yaz(x)
> Tip parametresi dönüş tipinden önce bildirilir.

? dy
`Kutu<String>` ve `Kutu<Integer>` çalışma zamanında aynı sınıfa (Kutu) karşılık gelir.
= doğru
> Tip silme (type erasure) nedeniyle tip bilgisi çalışma zamanında bulunmaz.

? dy
`List<Object>` tipindeki bir değişkene `List<String>` atanabilir.
= yanlış
> Generic tipler değişmezdir (invariant); String, Object in alt tipi olsa bile List<String>, List<Object> in alt tipi değildir.

? klasik
İki değer tutan generic bir `Cift<A, B>` sınıfı yazınız (ilk ve ikinci alanları, yapıcı ve getter lar). `Cift<String, Integer>` ile bir öğrencinin adını ve notunu saklayan kullanım örneği veriniz.
= class Cift<A, B> { private final A ilk; private final B ikinci; Cift(A ilk, B ikinci) { this.ilk = ilk; this.ikinci = ikinci; } A getIlk() { return ilk; } B getIkinci() { return ikinci; } } Kullanım: Cift<String, Integer> c = new Cift<>("Ayse", 85); String ad = c.getIlk(); int not = c.getIkinci();. Puanlama: iki tip parametresi (3), alanlar ve yapıcı (3), getter lar (2), kullanım örneği (cast gerekmemesi) (2).
> getIkinci() Integer döndürür; int e otomatik açılır (unboxing).

## orta

? coktan
`<T extends Comparable<T>>` sınırı ne anlama gelir?
- T, Comparable sınıfının alt sınıfı olmalıdır ve başka şart yoktur
* T, kendi tipiyle karşılaştırılabilir olmalıdır (compareTo metodu kullanılabilir)
- T ilkel bir tip olmalıdır
- T yalnızca String olabilir
- T soyut olmalıdır
> Generic sınırlarda arayüzler için de extends kullanılır.

? coktan
Aşağıdaki generic metot ne döndürür?
```java
static <T extends Comparable<T>> T enBuyuk(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }
// main:
System.out.println(enBuyuk("elma", "armut") + " " + enBuyuk(3, 7));
```
- armut 3
* elma 7
- elma 3
- armut 7
- Derleme hatası
> "elma" > "armut" (sözlük sırası), 7 > 3.

? coktan
`List<? extends Number>` tipindeki bir listeye hangi işlem güvenle yapılabilir?
* Elemanları Number olarak okumak
- Integer eklemek
- Double eklemek
- Herhangi bir Number eklemek
- Elemanları String olarak okumak
> Listenin gerçek tipi List<Integer> veya List<Double> olabilir; bu yüzden (null hariç) ekleme yapılamaz.

? coktan
`List<? super Integer>` tipindeki bir listeye ne eklenebilir?
- Yalnızca Number
* Integer (ve alt tipleri)
- Herhangi bir Object
- Hiçbir şey
- Yalnızca Double
> Liste Integer, Number veya Object listesi olabilir; hepsi Integer kabul eder.

? coktan
PECS kuralı neyi ifade eder?
- Bir tasarım deseninin adıdır
* Producer Extends, Consumer Super: veri okunan (üretici) parametre için extends, veri yazılan (tüketici) parametre için super kullan
- Public Extends, Class Super
- Polimorfizm Extends Comparable Super
- Bir koleksiyon türüdür
> Örnek: Collections.copy(List<? super T> hedef, List<? extends T> kaynak).

? dy
Tip silme nedeniyle `new T()` ifadesi generic bir sınıf içinde doğrudan kullanılamaz.
= doğru
> Çalışma zamanında T nin hangi sınıf olduğu bilinmez; Supplier<T> veya Class<T> gibi yollar kullanılır.

? dy
Generic tip parametreleri static alanlarda kullanılabilir: `class K<T> { static T deger; }`.
= yanlış
> static alanlar tüm parametrelenmiş tipler arasında paylaşılır; T ye bağlı olamaz.

? klasik
Bir listedeki sayıların toplamını döndüren generic bir metot yazınız; metot hem List<Integer> hem List<Double> ile çalışmalıdır. Neden List<Number> yerine joker karakter kullanılması gerektiğini açıklayınız.
= static double topla(List<? extends Number> liste) { double t = 0; for (Number n : liste) t += n.doubleValue(); return t; } Parametre List<Number> olsaydı List<Integer> argümanı kabul edilmezdi, çünkü generic tipler değişmezdir. ? extends Number, Number un herhangi bir alt tipinin listesini kabul eder ve elemanların Number olarak okunmasına izin verir. Puanlama: doğru imza (4), doubleValue ile toplama (3), değişmezlik açıklaması (3).
> Metot listeye yazma yapmadığı için (yalnızca üretici) extends uygundur.

## zor

? coktan
Aşağıdaki kod neden derlenmez?
```java
List<Integer> li = new ArrayList<>();
List<Number> ln = li;
ln.add(3.14);
```
- add metodu yoktur
* İkinci satır derlenmez; izin verilseydi üçüncü satır Integer listesine Double eklerdi
- Üçüncü satır derlenmez
- ArrayList generic değildir
- Derlenir ve çalışır
> Değişmezlik (invariance) tam olarak bu tür tip hatalarını önlemek içindir.

? coktan
Diziler ile generic koleksiyonlar arasındaki fark nedir?
* Diziler kovaryanttır (Integer[] bir Object[] dir) ve hata çalışma zamanında ArrayStoreException ile yakalanır; generic ler değişmezdir ve hata derleme zamanında yakalanır
- İkisi de kovaryanttır
- İkisi de değişmezdir
- Generic ler kovaryant, diziler değişmezdir
- Fark yoktur
> Object[] o = new Integer[2]; o[0] = "x"; → ArrayStoreException.

? coktan
Aşağıdaki iki metot aynı sınıfta neden birlikte tanımlanamaz?
```java
void f(List<String> l) { }
void f(List<Integer> l) { }
```
- Dönüş tipleri aynı olduğu için
* Tip silme sonrası ikisinin de imzası f(List) olur; çakışırlar
- List soyut olduğu için
- Generic metot olmadıkları için
- Tanımlanabilir
> "name clash: have the same erasure" hatası verilir.

? coktan
`static <T> void takas(T[] a, int i, int j)` metodu `int[]` dizisiyle çağrılabilir mi?
- Evet
* Hayır; T bir referans tipi olmalıdır, int[] bir T[] değildir (Integer[] olmalıdır)
- Evet, otomatik kutulama yapılır
- Yalnızca i ve j aynıysa
- Yalnızca static bağlamda
> Diziler topluca kutulanmaz.

? coktan
Aşağıdaki metot imzasında `<T extends Number & Comparable<T>>` ne anlama gelir?
- T, Number veya Comparable olabilir
* T hem Number ın alt tipi olmalı hem de Comparable<T> yi uygulamalıdır
- T ilkel bir sayı tipidir
- Derleme hatasıdır
- T yalnızca Integer olabilir
> Çoklu sınırda en fazla bir sınıf (önce yazılır) ve birden çok arayüz olabilir.

? dy
`List<?>` tipindeki bir listeye null dışında eleman eklenemez.
= doğru
> Bilinmeyen tipe hangi değerin uygun olduğu derleyici tarafından garanti edilemez.

? dy
Ham tip (raw type) kullanımı (ör. List l = new ArrayList();) yeni kodlarda önerilir.
= yanlış
> Ham tipler tip güvenliğini ortadan kaldırır; yalnızca eski kodla uyumluluk için vardır.

? klasik
Generic, sınırlı bir `Yigin<T>` sınıfını ArrayList kullanarak yazınız (push, pop, bosMu). Ardından, yığındaki en büyük elemanı döndüren static generic bir enBuyuk metodu yazınız; metot yalnızca karşılaştırılabilir tiplerle çalışmalıdır.
= class Yigin<T> { private final List<T> l = new ArrayList<>(); void push(T x) { l.add(x); } T pop() { if (l.isEmpty()) throw new RuntimeException("Bos yigin"); return l.remove(l.size() - 1); } boolean bosMu() { return l.isEmpty(); } List<T> elemanlar() { return Collections.unmodifiableList(l); } } static <T extends Comparable<? super T>> T enBuyuk(Yigin<T> y) { T m = null; for (T x : y.elemanlar()) if (m == null || x.compareTo(m) > 0) m = x; return m; }. Puanlama: generic yığın ve işlemler (4), boş yığın kontrolü (1), sınırlı tip parametresi (3), en büyük algoritması (2).
> Comparable<? super T> daha esnektir: üst sınıfında Comparable tanımlanan alt tipleri de kabul eder.
