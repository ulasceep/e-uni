# 13. Hafta: Tasarım İlkeleri ve Desenleri I

## kolay

? coktan
SOLID ilkelerindeki "S" neyi ifade eder?
* Tek Sorumluluk İlkesi (Single Responsibility)
- Statik Bağlama İlkesi
- Güvenlik İlkesi
- Alt Sınıf İlkesi
- Sıralama İlkesi
> Bir sınıfın değişmek için yalnızca tek bir nedeni olmalıdır.

? coktan
Açık-Kapalı İlkesi (Open-Closed Principle) ne der?
- Sınıflar her zaman public olmalıdır
* Yazılım varlıkları genişletmeye açık, değiştirmeye kapalı olmalıdır
- Kapalı sınıflar açılmamalıdır
- Tüm metotlar final olmalıdır
- Dosyalar okunduktan sonra kapatılmalıdır
> Yeni davranış mevcut kodu değiştirmeden (ör. yeni alt sınıfla) eklenmelidir.

? coktan
Bir sınıftan yalnızca tek bir nesne oluşturulmasını garanti eden desen hangisidir?
- Factory
* Singleton
- Observer
- Adapter
- Strategy
> Yapıcı private yapılır ve tek örneğe static bir metotla erişilir.

? coktan
Nesne oluşturma mantığını tek bir yerde toplayan ve istemciyi somut sınıflardan ayıran desen hangisidir?
* Factory (Fabrika)
- Singleton
- Decorator
- Observer
- Iterator
> Örnek: SekilFabrikasi.olustur("daire").

? coktan
"Kalıtım yerine kompozisyonu tercih et" ilkesinde kompozisyon ne demektir?
- Bir sınıfın başka sınıftan türemesi
* Bir sınıfın başka nesneleri alan olarak içerip işi onlara devretmesi
- Metotların aşırı yüklenmesi
- Arayüzlerin birleştirilmesi
- Sınıfların aynı pakete konması
> "has-a" ilişkisi; davranış çalışma zamanında değiştirilebilir.

? dy
Bağımlılıkların Tersine Çevrilmesi İlkesi (DIP), üst seviye modüllerin somut sınıflara değil soyutlamalara bağımlı olmasını önerir.
= doğru
> Örneğin SiparisServisi, MySqlVeritabani yerine Veritabani arayüzüne bağımlı olmalıdır.

? dy
Singleton deseni her durumda en iyi uygulamadır ve test edilebilirliği artırır.
= yanlış
> Global durum yaratır, sınıflar arasında gizli bağımlılık oluşturur ve testleri zorlaştırabilir.

? klasik
Aşağıdaki sınıfın Tek Sorumluluk İlkesini neden ihlal ettiğini açıklayınız ve nasıl bölünmesi gerektiğini gösteriniz.
```java
class Fatura {
    double tutarHesapla() { … }
    void veritabaninaKaydet() { … }
    void pdfOlustur() { … }
    void epostaGonder() { … }
}
```
= Sınıfın birden fazla değişme nedeni vardır: vergi kuralları (hesaplama), veritabanı teknolojisi (kayıt), PDF kütüphanesi/biçimi (çıktı), e-posta altyapısı (gönderim). Biri değişince ilgisiz kodlar da etkilenir. Bölme: Fatura (veri ve tutarHesapla), FaturaDeposu (kaydet), FaturaPdfYazici (pdfOlustur), FaturaBildirici (epostaGonder). Puanlama: ihlalin değişme nedenleriyle açıklanması (4), doğru sınıflara ayırma (4), faydanın belirtilmesi (2).
> Her yeni sınıf tek bir nedenle değişir ve ayrı ayrı test edilebilir.

## orta

? coktan
Aşağıdaki Singleton gerçeklemesinin sorunu nedir?
```java
class Ayar {
    private static Ayar ornek;
    private Ayar() { }
    static Ayar get() {
        if (ornek == null) ornek = new Ayar();
        return ornek;
    }
}
```
- Yapıcı private olamaz
* Çok iş parçacıklı ortamda iki iş parçacığı aynı anda null görüp iki nesne oluşturabilir
- static metot nesne döndüremez
- ornek final olmalıdır
- Sorun yoktur
> Çözümler: synchronized, erken başlatma (static final), holder sınıfı veya enum Singleton.

? coktan
Liskov Yerine Geçme İlkesi (LSP) ne der?
- Alt sınıf üst sınıftan daha fazla metot içermemelidir
* Alt sınıf nesneleri, programın doğruluğunu bozmadan üst sınıf nesnelerinin yerine kullanılabilmelidir
- Her sınıf bir arayüz uygulamalıdır
- Üst sınıf alt sınıfa bağımlı olmalıdır
- Sınıflar final olmalıdır
> Örneğin override edilen bir metot üst sınıfın sözleşmesini (ön/son koşullar) bozmamalıdır.

? coktan
Aşağıdaki kod hangi ilkeyi ihlal eder?
```java
double alanHesapla(Object s) {
    if (s instanceof Daire d) return Math.PI * d.r * d.r;
    if (s instanceof Kare k) return k.a * k.a;
    return 0;
}
```
- Tek Sorumluluk
* Açık-Kapalı: yeni bir şekil eklemek bu metodu değiştirmeyi gerektirir
- Liskov
- Arayüz Ayrımı
- Hiçbiri
> Çözüm: Sekil arayüzünde alan() metodu ve çok biçimlilik.

? coktan
Kompozisyonun kalıtıma göre avantajı hangisidir?
- Daha az sınıf yazılır
* Davranış çalışma zamanında değiştirilebilir ve sınıflar arasındaki bağlılık daha gevşektir
- Kod her zaman daha kısa olur
- Çok biçimlilik gerekmez
- private alanlara erişim kolaylaşır
> Örneğin bir Araba nın Motor alanı çalışma zamanında ElektrikliMotor ile değiştirilebilir.

? coktan
Statik fabrika metotlarının (ör. List.of, Integer.valueOf) yapıcılara göre avantajı hangisi DEĞİLDİR?
- Anlamlı isimleri olabilir
- Her çağrıda yeni nesne oluşturmak zorunda değildir (önbellek)
- Dönüş tipinin alt tipini döndürebilir
* Alt sınıflanmayı kolaylaştırırlar
- Parametrelere göre farklı gerçeklemeler seçebilirler
> Yalnızca statik fabrika ve private yapıcısı olan sınıflar alt sınıflanamaz; bu bir dezavantajdır.

? dy
enum ile yazılan Singleton (enum Ayar { ORNEK; }) serileştirme ve yansıma (reflection) saldırılarına karşı dayanıklıdır.
= doğru
> JVM enum sabitlerinin tekliğini garanti eder.

? dy
Arayüz Ayrımı İlkesi (ISP), tüm metotların tek büyük bir arayüzde toplanmasını önerir.
= yanlış
> Tam tersine, istemcilerin kullanmadıkları metotlara bağımlı olmaması için arayüzler küçük ve amaca özgü tutulmalıdır.

? klasik
Bir bildirim sisteminde "sms", "eposta" ve "push" türlerinde bildirim nesneleri oluşturan bir Factory tasarlayınız. Bildirim arayüzünü, iki somut sınıfı ve fabrikayı yazınız; istemcinin somut sınıfları bilmediğini gösteriniz.
= interface Bildirim { void gonder(String mesaj); } class SmsBildirim implements Bildirim { public void gonder(String m) { System.out.println("SMS: " + m); } } class EpostaBildirim implements Bildirim { public void gonder(String m) { System.out.println("E-posta: " + m); } } class BildirimFabrikasi { static Bildirim olustur(String tur) { return switch (tur) { case "sms" -> new SmsBildirim(); case "eposta" -> new EpostaBildirim(); default -> throw new IllegalArgumentException("Bilinmeyen tur: " + tur); }; } } İstemci: Bildirim b = BildirimFabrikasi.olustur("sms"); b.gonder("Merhaba");. Puanlama: arayüz (2), somut sınıflar (2), fabrika ve hata durumu (4), istemcinin yalnızca arayüze bağımlılığı (2).
> Yeni bir tür eklenirken yalnızca fabrika ve yeni sınıf değişir; istemci kodu değişmez.

## zor

? coktan
Holder (tembel başlatma) Singleton deseninin iş parçacığı güvenliği neye dayanır?
```java
class S {
    private S() { }
    private static class Tutucu { static final S ORNEK = new S(); }
    static S get() { return Tutucu.ORNEK; }
}
```
- synchronized anahtar kelimesine
* JVM in sınıf başlatmayı (class initialization) iş parçacığı güvenli yapmasına; Tutucu yalnızca get() ilk çağrıldığında yüklenir
- volatile alana
- Kilit nesnesine
- Güvenli değildir
> Senkronizasyon maliyeti olmadan tembel ve güvenli başlatma sağlar.

? coktan
Çift kontrollü kilitleme (double-checked locking) ile yazılan Singleton da ornek alanı neden volatile olmalıdır?
- Daha hızlı okunması için
* Nesne tam olarak oluşturulmadan referansın diğer iş parçacıklarına görünmesini (yeniden sıralama) önlemek için
- static alanlar volatile olmak zorunda olduğu için
- Çöp toplayıcının silmemesi için
- Gerek yoktur
> volatile, yazma ile okuma arasında happens-before ilişkisi kurar.

? coktan
Aşağıdaki tasarımda hangi SOLID ilkesi ihlal edilmektedir?
```java
interface Calisan { void calis(); void yemekYe(); }
class Robot implements Calisan {
    public void calis() { … }
    public void yemekYe() { throw new UnsupportedOperationException(); }
}
```
- Tek Sorumluluk
- Açık-Kapalı
* Arayüz Ayrımı (ve dolaylı olarak Liskov)
- Bağımlılıkların Tersine Çevrilmesi
- Hiçbiri
> Robot kullanmadığı bir metodu uygulamaya zorlanır; Calisabilir ve YemekYiyebilir arayüzlerine bölünmelidir.

? coktan
Soyut Fabrika (Abstract Factory) desenini Factory Method dan ayıran temel özellik nedir?
* Birbiriyle ilişkili nesne ailelerini (ör. AçıkTema butonu + AçıkTema menüsü) tutarlı biçimde oluşturan bir arayüz sağlaması
- Tek bir nesne oluşturması
- Nesne oluşturmaması
- Yalnızca Singleton döndürmesi
- static metot kullanmaması
> Ailedeki ürünlerin birbiriyle uyumlu olması garanti edilir.

? coktan
Bağımlılık enjeksiyonu (dependency injection) hangi ilkenin pratik uygulamasıdır?
- Tek Sorumluluk
- Açık-Kapalı
- Liskov
- Arayüz Ayrımı
* Bağımlılıkların Tersine Çevrilmesi
> Sınıf bağımlılığını kendisi oluşturmaz; dışarıdan (genellikle yapıcıyla) soyut tip olarak alır.

? dy
Kompozisyonla yazılan bir sınıf, içerdiği nesnenin arayüzünü uygulayıp çağrıları ona yönlendirerek (delegation) kalıtımın sağladığı yeniden kullanımı elde edebilir.
= doğru
> Bu yaklaşım "forwarding" olarak da bilinir; Decorator ve Proxy desenlerinin temelidir.

? dy
Bağımlılıkların Tersine Çevrilmesi İlkesi, alt seviye modüllerin üst seviye modüllerin kodunu doğrudan çağırması gerektiğini söyler.
= yanlış
> İki seviye de soyutlamalara bağımlı olmalıdır; soyutlamalar ayrıntılara bağımlı olmamalıdır.

? klasik
Aşağıdaki kodu Bağımlılıkların Tersine Çevrilmesi İlkesine uygun olacak şekilde yeniden tasarlayınız ve test edilebilirliğe etkisini açıklayınız.
```java
class SiparisServisi {
    private MySqlVeritabani db = new MySqlVeritabani();
    void siparisVer(Siparis s) { db.kaydet(s); }
}
```
= interface SiparisDeposu { void kaydet(Siparis s); } class MySqlSiparisDeposu implements SiparisDeposu { public void kaydet(Siparis s) { … } } class SiparisServisi { private final SiparisDeposu depo; SiparisServisi(SiparisDeposu depo) { this.depo = depo; } void siparisVer(Siparis s) { depo.kaydet(s); } }. Servis artık somut MySQL sınıfına değil arayüze bağımlıdır; bağımlılık yapıcıyla enjekte edilir. Testte gerçek veritabanı yerine bellekte çalışan sahte bir SiparisDeposu verilebilir; veritabanı değişirse servis kodu değişmez. Puanlama: arayüz çıkarımı (3), yapıcı enjeksiyonu (3), test edilebilirlik ve değiştirilebilirlik açıklaması (4).
> new MySqlVeritabani() satırı sıkı bağlılığın en açık işaretidir.
