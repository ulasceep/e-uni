# 10. Hafta: İstisna Yönetimi

## kolay

? coktan
Hata oluşabilecek kod hangi bloğa yazılır?
* try
- catch
- finally
- throw
- throws
> Oluşan istisna, uygun catch bloğunda yakalanır.

? coktan
finally bloğu ne zaman çalışır?
- Yalnızca istisna oluşursa
- Yalnızca istisna oluşmazsa
* İstisna oluşsun ya da oluşmasın (neredeyse) her zaman
- Hiçbir zaman
- Yalnızca return olursa
> Kaynakları kapatmak gibi temizlik işleri için kullanılır.

? coktan
Bir tam sayıyı sıfıra bölmek hangi istisnayı fırlatır?
- NullPointerException
* ArithmeticException
- IOException
- NumberFormatException
- ClassCastException
> int / 0 → ArithmeticException.

? coktan
`Integer.parseInt("abc")` hangi istisnayı fırlatır?
- ArithmeticException
- NullPointerException
* NumberFormatException
- IllegalStateException
- IOException
> Metin geçerli bir sayı değildir.

? coktan
Bir istisnayı bilerek fırlatmak için hangi anahtar kelime kullanılır?
- throws
* throw
- catch
- raise
- try
> throw new IllegalArgumentException("Negatif olamaz");

? dy
Bir dizinin sınırları dışına erişim ArrayIndexOutOfBoundsException fırlatır.
= doğru
> Java dizi erişimlerini çalışma zamanında kontrol eder.

? dy
Bir try bloğu catch veya finally olmadan tek başına kullanılabilir.
= yanlış
> try en az bir catch veya finally ile (ya da try-with-resources olarak) kullanılmalıdır.

? klasik
Kullanıcıdan alınan iki metni tam sayıya çevirip bölen bir metot yazınız. Geçersiz sayı girişini ve sıfıra bölmeyi ayrı ayrı yakalayıp anlamlı mesajlar yazdırınız.
= static void bol(String a, String b) { try { int x = Integer.parseInt(a); int y = Integer.parseInt(b); System.out.println(x / y); } catch (NumberFormatException e) { System.out.println("Gecersiz sayi: " + e.getMessage()); } catch (ArithmeticException e) { System.out.println("Sifira bolunemez"); } }. Puanlama: try bloğu (2), NumberFormatException yakalama (3), ArithmeticException yakalama (3), anlamlı mesajlar (2).
> Her istisna türünü ayrı yakalamak kullanıcıya doğru geri bildirim vermeyi sağlar.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
try {
    System.out.print("A");
    int x = 1 / 0;
    System.out.print("B");
} catch (ArithmeticException e) {
    System.out.print("C");
} finally {
    System.out.print("D");
}
System.out.print("E");
```
- ABDE
* ACDE
- ACD
- ABCDE
- AE
> İstisna sonrası try in kalanı atlanır; catch, finally ve sonraki kod çalışır.

? coktan
Denetlenen (checked) istisna için hangisi doğrudur?
- RuntimeException tan türer
* Derleyici bu istisnanın yakalanmasını veya throws ile bildirilmesini zorunlu tutar
- Hiçbir zaman yakalanamaz
- Yalnızca Error sınıfından türer
- Program hatasını (bug) ifade eder
> Örnek: IOException. RuntimeException ve alt sınıfları denetlenmez.

? coktan
Aşağıdaki catch sıralaması neden derleme hatası verir?
```java
try { … }
catch (Exception e) { … }
catch (ArithmeticException e) { … }
```
- Exception yakalanamaz
* İkinci catch erişilemezdir; ArithmeticException zaten ilk catch tarafından yakalanır
- İki catch bloğu olamaz
- ArithmeticException denetlenen bir istisnadır
- Derlenir
> Özel istisnalar genel olanlardan önce yakalanmalıdır.

? coktan
try-with-resources yapısının avantajı nedir?
- Daha hızlı çalışır
* AutoCloseable kaynakları (dosya, bağlantı) blok bitince otomatik ve güvenli şekilde kapatır
- İstisnaları bastırır
- finally bloğunu zorunlu kılar
- Yalnızca dosyalarla çalışır
> try (BufferedReader r = new BufferedReader(…)) { … } — close() otomatik çağrılır.

? coktan
Aşağıdaki metot ne döndürür?
```java
static int f() {
    try { return 1; }
    finally { System.out.print("F"); }
}
```
- Hiçbir şey; finally return u engeller
* "F" yazdırılır ve 1 döndürülür
- 1 döndürülür, F yazdırılmaz
- Derleme hatası
- 0 döndürülür
> finally, return değerinden sonra ama metot dönmeden önce çalışır.

? dy
Aynı catch bloğunda birden fazla istisna türü | ile yakalanabilir (Java 7+).
= doğru
> catch (IOException | SQLException e) { … }

? dy
Error sınıfından türeyen istisnalar (ör. OutOfMemoryError) genellikle yakalanıp programa devam edilmesi gereken durumlardır.
= yanlış
> Error, uygulamanın genellikle kurtaramayacağı ciddi sorunları ifade eder; yakalanması önerilmez.

? klasik
Bir banka uygulaması için `YetersizBakiyeException` adında denetlenen (checked) özel bir istisna sınıfı yazınız; eksik tutarı saklasın. paraCek metodunun bu istisnayı fırlatmasını ve çağıran kodun yakalamasını gösteriniz.
= class YetersizBakiyeException extends Exception { private final double eksik; YetersizBakiyeException(double eksik) { super("Yetersiz bakiye, eksik: " + eksik); this.eksik = eksik; } double getEksik() { return eksik; } } class Hesap { double bakiye; void paraCek(double m) throws YetersizBakiyeException { if (m > bakiye) throw new YetersizBakiyeException(m - bakiye); bakiye -= m; } } Çağıran: try { h.paraCek(500); } catch (YetersizBakiyeException e) { System.out.println(e.getMessage()); }. Puanlama: Exception tan türeme ve ek alan (3), throws bildirimi (2), throw (2), yakalama (3).
> RuntimeException tan türetilirse denetlenmez; throws ve try-catch zorunlu olmaz.

## zor

? coktan
Aşağıdaki metot ne döndürür?
```java
static int f() {
    int x = 1;
    try { return x; }
    finally { x = 99; }
}
```
* 1
- 99
- 0
- Derleme hatası
- 100
> return değeri finally çalışmadan önce hesaplanıp saklanır; finally deki atama döndürülen değeri değiştirmez.

? coktan
Aşağıdaki metot ne döndürür?
```java
static int g() {
    try { return 1; }
    finally { return 2; }
}
```
- 1
* 2
- Derleme hatası
- 3
- İstisna
> finally deki return, try daki return u geçersiz kılar (kötü uygulama; istisnaları da yutar).

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
try {
    try { throw new RuntimeException("ic"); }
    finally { System.out.print("F1 "); }
} catch (RuntimeException e) {
    System.out.print(e.getMessage() + " ");
} finally {
    System.out.print("F2");
}
```
- ic F1 F2
* F1 ic F2
- F1 F2
- ic F2
- F1 ic
> İç finally önce çalışır, sonra istisna dış catch e ulaşır.

? coktan
Bir istisnayı yakalayıp daha anlamlı bir istisnaya sarmalarken (exception chaining) orijinal istisna nasıl korunur?
- Orijinal istisna loglanır ve atılır
* Yeni istisnanın yapıcısına cause olarak verilir: throw new VeriHatasi("…", e);
- e.printStackTrace() çağrılır
- Orijinal istisna yeniden fırlatılır
- Korunması gerekmez
> getCause() ile orijinal hataya ulaşılabilir; yığın izi kaybolmaz.

? coktan
try-with-resources içinde iki kaynak açıldıysa (A sonra B) kapanma sırası nedir?
- A, B
* B, A
- Rastgele
- Yalnızca A kapanır
- Yalnızca B kapanır
> Kaynaklar açılış sırasının tersiyle kapatılır.

? dy
NullPointerException denetlenmeyen (unchecked) bir istisnadır.
= doğru
> RuntimeException tan türer; derleyici yakalanmasını zorunlu tutmaz.

? dy
catch (Exception e) {} gibi boş bir catch bloğuyla tüm istisnaları sessizce yutmak iyi bir uygulamadır.
= yanlış
> Hatalar gizlenir ve hata ayıklama zorlaşır; en azından loglanmalı veya uygun şekilde işlenmelidir.

? klasik
Bir dosyanın satırlarını okuyup her satırı tam sayıya çevirerek toplamını döndüren bir metodu try-with-resources kullanarak yazınız. Dosya bulunamazsa IOException ı çağırana iletin; sayıya çevrilemeyen satırları atlayıp atlanan satır sayısını yazdırın.
= static long topla(String yol) throws IOException { long t = 0; int atlanan = 0; try (BufferedReader r = new BufferedReader(new FileReader(yol))) { String satir; while ((satir = r.readLine()) != null) { try { t += Integer.parseInt(satir.trim()); } catch (NumberFormatException e) { atlanan++; } } } System.out.println("Atlanan satir: " + atlanan); return t; }. Puanlama: try-with-resources (3), throws IOException (2), satır döngüsü (2), iç try-catch ile atlama (3).
> Dış hatayı (dosya yok) çağırana bırakmak, iç hatayı (bozuk satır) yerinde işlemek doğru sorumluluk ayrımıdır.
