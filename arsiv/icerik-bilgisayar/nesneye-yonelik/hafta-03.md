# 3. Hafta: Kapsülleme ve Erişim Belirleyiciler

## kolay

? coktan
Kapsüllemenin (encapsulation) temel amacı nedir?
- Kodun daha hızlı çalışması
* Nesnenin iç verisini gizleyip yalnızca kontrollü metotlarla erişime açmak
- Birden fazla sınıftan kalıtım almak
- Sınıfları paketlere ayırmak
- Bellek kullanımını azaltmak
> Veri tutarlılığı, örneğin negatif bakiye girilmesini engellemek, bu sayede sağlanır.

? coktan
Yalnızca tanımlandığı sınıf içinden erişilebilen erişim belirleyici hangisidir?
* private
- public
- protected
- default (paket)
- static
> private üyeler sınıf dışından doğrudan görülemez.

? coktan
Hiçbir erişim belirleyici yazılmayan bir üyeye nereden erişilebilir?
- Her yerden
- Yalnızca sınıf içinden
* Aynı paketteki sınıflardan
- Yalnızca alt sınıflardan
- Hiçbir yerden
> Varsayılan (package-private) erişim.

? coktan
private bir alanın değerini okumak için genellikle hangi metot yazılır?
- setter
* getter
- constructor
- toString
- main
> Örneğin getBakiye(); değer değiştirmek için ise setter kullanılır.

? coktan
Hangi erişim belirleyici en geniş erişimi sağlar?
- private
- default
- protected
* public
- final
> public üyelere her yerden erişilebilir.

? dy
Bir setter metodu, gelen değeri doğrulayıp geçersizse reddedebilir.
= doğru
> Kapsüllemenin faydalarından biri bu doğrulama imkanıdır.

? dy
Kapsüllemede tüm alanların public yapılması önerilir.
= yanlış
> Alanlar genellikle private yapılır; erişim metotlarla sağlanır.

? klasik
Bir `BankaHesabi` sınıfını kapsüllemeye uygun şekilde tasarlayınız: bakiye alanı dışarıdan doğrudan değiştirilemesin; paraYatir(miktar) ve paraCek(miktar) metotları geçersiz işlemleri (negatif miktar, yetersiz bakiye) reddetsin.
= class BankaHesabi { private double bakiye; public double getBakiye() { return bakiye; } public void paraYatir(double m) { if (m <= 0) throw new IllegalArgumentException("Gecersiz miktar"); bakiye += m; } public void paraCek(double m) { if (m <= 0 || m > bakiye) throw new IllegalArgumentException("Gecersiz islem"); bakiye -= m; } }. setBakiye yazılmaz; bakiye yalnızca işlemlerle değişir. Puanlama: private alan ve getter (3), paraYatir doğrulaması (3), paraCek doğrulaması (3), setter olmamasının gerekçesi (1).
> Hata durumunda istisna fırlatmak veya boolean döndürmek kabul edilir.

## orta

? coktan
protected üyeye nereden erişilebilir?
- Yalnızca sınıfın kendisinden
* Aynı paketteki sınıflardan ve farklı paketteki alt sınıflardan
- Yalnızca alt sınıflardan
- Her yerden
- Yalnızca aynı dosyadan
> protected, paket erişimine ek olarak alt sınıf erişimi verir.

? coktan
Aşağıdaki kodda hangi satır derleme hatası verir? (Ana sınıf farklı bir sınıftır)
```java
class Kisi {
    private String ad;
    public String getAd() { return ad; }
}
// başka bir sınıfta:
Kisi k = new Kisi();
k.ad = "Ali";          // (1)
String s = k.getAd(); // (2)
```
* (1)
- (2)
- İkisi de
- Hiçbiri
- class Kisi satırı
> private alana sınıf dışından doğrudan erişilemez.

? coktan
Değişmez (immutable) bir sınıf tasarlarken hangisi YAPILMAZ?
- Alanları private final yapmak
- Setter metodu yazmamak
- Sınıfı final yapmak
* Değiştirilebilir alanların referansını getter ile doğrudan döndürmek
- Değiştirilebilir girdilerin kopyasını saklamak
> İçerideki bir listenin referansını döndürmek, dışarıdan değiştirilmesine izin verir; kopya döndürülmelidir.

? coktan
Aşağıdakilerden hangisi değişmez (immutable) bir sınıftır?
- ArrayList
- StringBuilder
* String
- int[]
- HashMap
> String nesneleri oluşturulduktan sonra değiştirilemez.

? coktan
Paket (package) kullanmanın temel faydası nedir?
- Kodun daha hızlı çalışması
* Sınıfları mantıksal gruplara ayırmak ve isim çakışmalarını önlemek
- Kalıtımı zorunlu kılmak
- Belleği azaltmak
- Tüm sınıfları public yapmak
> Örneğin java.util.List ile java.awt.List farklı paketlerdedir.

? dy
Bir sınıfın private üyelerine, aynı sınıftan oluşturulmuş başka bir nesnenin metodu içinden erişilebilir.
= doğru
> Erişim kontrolü nesne değil sınıf düzeyindedir: equals(Object o) içinde diger.ad okunabilir.

? dy
Üst düzey (top-level) bir sınıf private olarak tanımlanabilir.
= yanlış
> Üst düzey sınıflar yalnızca public veya varsayılan (paket) erişimli olabilir; private iç sınıflar için geçerlidir.

? klasik
Bir `Tarih` sınıfında gün, ay, yıl alanları vardır. Kapsüllemenin bu sınıfta neden önemli olduğunu açıklayınız ve geçersiz tarihleri (ör. 31 Şubat) engelleyen bir setGun metodu yazınız (artık yıl dahil).
= Alanlar public olursa t.gun = 31; t.ay = 2; gibi geçersiz durumlar oluşabilir; kapsülleme sınıfın her zaman geçerli bir tarihi temsil etmesini (invaryant) sağlar. private int ayinGunSayisi() { switch (ay) { case 2: return (yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0 ? 29 : 28; case 4: case 6: case 9: case 11: return 30; default: return 31; } } public void setGun(int g) { if (g < 1 || g > ayinGunSayisi()) throw new IllegalArgumentException(); gun = g; }. Puanlama: kapsüllemenin gerekçesi (3), ay uzunluğu hesabı (4), doğrulama ve atama (3).
> Gerçek uygulamalarda java.time.LocalDate gibi hazır değişmez sınıflar tercih edilir.

## zor

? coktan
Aşağıdaki "değişmez" sınıfın açığı nedir?
```java
final class Ders {
    private final List<String> ogrenciler;
    Ders(List<String> o) { ogrenciler = o; }
    List<String> getOgrenciler() { return ogrenciler; }
}
```
- final sınıf alt sınıflanamaz
* Dışarıdaki liste referansı saklanıp aynen döndürüldüğü için liste dışarıdan değiştirilebilir
- private final alanlar değiştirilemez
- getter olmamalıdır
- Açık yoktur
> Savunmacı kopya: ogrenciler = List.copyOf(o); ve getter da değiştirilemez liste döndürmelidir.

? coktan
Farklı paketteki bir alt sınıf, üst sınıfın protected alanına hangi yolla erişebilir?
- Üst sınıf tipindeki herhangi bir nesne üzerinden
* Kendi (alt sınıf) tipi üzerinden, kalıtımla gelen alan olarak
- Hiçbir şekilde
- Yalnızca static yolla
- Yalnızca yansıma (reflection) ile
> Farklı paketteki alt sınıf, protected üyeye yalnızca kendisi veya kendi alt tiplerindeki nesneler üzerinden erişebilir.

? coktan
Aşağıdaki sınıfta getter ın Date nesnesini kopyalayarak döndürmesinin sebebi nedir?
```java
public Date getBaslangic() { return new Date(baslangic.getTime()); }
```
- Performans
* Date değiştirilebilir (mutable) bir sınıftır; asıl referansı vermek iç durumun dışarıdan bozulmasına izin verir
- Date serileştirilemez
- Derleyici zorunlu tutar
- Çöp toplayıcıyı tetiklemek için
> Savunmacı kopyalama (defensive copying).

? coktan
"Tell, don't ask" (sor değil söyle) ilkesi kapsüllemeyle nasıl ilişkilidir?
- Getter sayısını artırmayı önerir
* Nesnenin verisini dışarı çekip karar vermek yerine, kararı veriyi tutan nesneye bırakmayı önerir
- Tüm alanların public olmasını önerir
- Metotların static olmasını önerir
- Kalıtım yerine arayüz kullanmayı önerir
> Örneğin if (hesap.getBakiye() >= m) … yerine hesap.paraCek(m) çağrılır.

? coktan
Java 16 ile gelen `record` yapısı neyi kolaylaştırır?
- Değiştirilebilir sınıflar yazmayı
* Değişmez veri taşıyıcı sınıfları (final alanlar, yapıcı, erişimciler, equals/hashCode/toString otomatik) yazmayı
- Çoklu kalıtımı
- Soyut sınıf yazmayı
- Thread güvenliğini
> record Nokta(int x, int y) {} tek satırda değişmez bir sınıf tanımlar.

? dy
Bir alanı `final` yapmak, alanın gösterdiği nesnenin içeriğinin de değişmeyeceğini garanti eder.
= yanlış
> final referansın başka nesneye yönlendirilmesini engeller; nesnenin kendisi değiştirilebilir olabilir.

? dy
Kapsülleme, sınıfın iç gerçeklemesini değiştirmeyi (ör. alan tipini) dış kodu bozmadan mümkün kılar.
= doğru
> Dış kod yalnızca public arayüze bağımlıdır.

? klasik
Bir `Sepet` sınıfı içinde `private List<Urun> urunler` tutulmaktadır. Sınıfın kapsüllemesini bozmadan dışarıya ürünleri okuma imkanı veren iki farklı yaklaşım yazınız ve her birinin avantajını belirtiniz.
= (1) Değiştirilemez görünüm: public List<Urun> getUrunler() { return Collections.unmodifiableList(urunler); } Avantaj: kopya yok, ucuz; dışarıdan değişiklik UnsupportedOperationException fırlatır, ancak sepet değişince görünüm de değişir. (2) Kopya: public List<Urun> getUrunler() { return new ArrayList<>(urunler); } veya List.copyOf(urunler). Avantaj: dışarıya verilen liste sepetten tamamen bağımsızdır. Ek seçenek: urunSayisi(), urunEkle(Urun) gibi amaca yönelik metotlarla listeyi hiç açmamak. Puanlama: iki doğru yaklaşım (3'er), avantajlar (3), ek değerlendirme (1).
> Listeyi doğrudan döndürmek, dışarıdan sepet.getUrunler().clear() yapılmasına izin verir.
