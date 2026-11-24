# 1. Hafta: Nesneye Yönelik Programlamaya Giriş

## kolay

? coktan
Sınıf (class) ile nesne (object) arasındaki ilişki en iyi hangisiyle açıklanır?
- İkisi aynı şeydir
* Sınıf bir şablondur; nesne bu şablondan oluşturulmuş somut bir örnektir
- Nesne sınıfın bir metodudur
- Sınıf nesnenin bir alanıdır
- Sınıf yalnızca statik verileri tutar
> Örneğin "Araba" sınıfı, "34ABC123 plakalı araba" ise bir nesnedir.

? coktan
Java kaynak kodu derlendiğinde ne üretilir?
- Doğrudan makine kodu
* Bytecode (.class dosyası)
- C kodu
- HTML dosyası
- Yürütülebilir .exe dosyası
> Bytecode JVM (Java Virtual Machine) tarafından çalıştırılır; bu platform bağımsızlığı sağlar.

? coktan
Nesneye yönelik programlamanın dört temel ilkesi hangisinde doğru verilmiştir?
- Döngü, koşul, fonksiyon, dizi
* Kapsülleme, kalıtım, çok biçimlilik, soyutlama
- Derleme, bağlama, yükleme, çalıştırma
- Sınıf, nesne, metot, değişken
- Girdi, işlem, çıktı, depolama
> Bu dört ilke nesneye yönelik tasarımın temelidir.

? coktan
Java da bir programın başlangıç noktası olan metodun imzası nedir?
- void main()
- static int main(String args)
* public static void main(String[] args)
- public void start()
- main(void)
> JVM bu imzaya sahip metodu arayıp çalıştırır.

? coktan
Aşağıdakilerden hangisi Java da bir ilkel (primitive) tiptir?
- String
* int
- Integer
- ArrayList
- Object
> İlkel tipler: byte, short, int, long, float, double, char, boolean.

? dy
Java da String bir ilkel tip değil, bir sınıftır.
= doğru
> String nesneleri referans tipindedir.

? dy
Bir sınıftan yalnızca bir nesne oluşturulabilir.
= yanlış
> Bir sınıftan istenildiği kadar nesne oluşturulabilir (Singleton gibi özel tasarımlar hariç).

? klasik
Prosedürel programlama ile nesneye yönelik programlama arasındaki temel farkları açıklayınız ve nesneye yönelik yaklaşımın iki avantajını örnekle belirtiniz.
= Prosedürel programlamada program, veriler üzerinde işlem yapan fonksiyonlar dizisidir; veri ve fonksiyonlar ayrıdır. Nesneye yönelik programlamada veri ve o veri üzerinde çalışan davranışlar (metotlar) sınıflar içinde birleştirilir. Avantajlar: (1) Kapsülleme ile veri gizlenir, örneğin banka hesabının bakiyesine yalnızca para yatırma/çekme metotlarıyla erişilir. (2) Kalıtım ve çok biçimlilikle kod yeniden kullanılır, örneğin Hayvan sınıfından Kedi ve Köpek türetilir. Puanlama: temel farkın açıklanması (4), iki avantaj (2'şer), örnekler (2).
> Bakım kolaylığı, gerçek dünyayı modelleme ve modülerlik de kabul edilen avantajlardır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
int a = 7, b = 2;
System.out.println(a / b + " " + a % b);
```
- 3.5 1
* 3 1
- 3 1.0
- 3.5 0
- 31
> İki int bölümü tam sayıdır; + " " ile string birleştirme yapılır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
System.out.println(1 + 2 + "3" + 4 + 5);
```
- 15
- 12345
* 3345
- 339
- 1239
> Soldan sağa: 1 + 2 = 3, sonra "3" + "3" = "33", sonra "334", "3345".

? coktan
Java da `double d = 10 / 4;` sonrası d nin değeri nedir?
- 2.5
* 2.0
- 2
- 3.0
- Derleme hatası
> 10 / 4 tam sayı bölmesidir (2), sonra double a çevrilir.

? coktan
JVM in "bir kez yaz, her yerde çalıştır" (write once, run anywhere) ilkesini sağlayan özelliği nedir?
- Java nın derlenmemesi
* Bytecode un her platformda o platforma özgü JVM tarafından çalıştırılması
- Java kodunun otomatik C ye çevrilmesi
- İşletim sisteminin Java yı içermesi
- Java nın yalnızca Windows ta çalışması
> Platforma özgü olan JVM dir, bytecode değil.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
char c = 'A';
c += 2;
System.out.println(c);
```
- A2
- 67
* C
- B
- Derleme hatası
> Bileşik atama örtük dönüşüm yapar: 'A' (65) + 2 = 67 = 'C'.

? dy
Java da bir int değişkenine long değer doğrudan (cast etmeden) atanabilir.
= yanlış
> Daraltıcı dönüşüm açık cast gerektirir: int x = (int) uzunDeger;.

? dy
Java da ilk değer verilmemiş yerel bir değişken kullanılırsa derleme hatası alınır.
= doğru
> Derleyici "variable might not have been initialized" hatası verir; alanlar ise varsayılan değer alır.

? klasik
Java da ilkel tipler ile referans tipleri arasındaki farkı bellekte saklanma ve atama davranışı açısından açıklayınız; `int` ve `int[]` örnekleriyle gösteriniz.
= İlkel tip değişkeni değerin kendisini tutar; atama değeri kopyalar: int a = 5; int b = a; b = 7; → a hâlâ 5. Referans tipi değişkeni heap teki nesnenin adresini (referansını) tutar; atama yalnızca referansı kopyalar ve iki değişken aynı nesneyi gösterir: int[] x = {1, 2}; int[] y = x; y[0] = 9; → x[0] da 9 olur. Puanlama: iki kavramın açıklanması (4), int örneği (3), dizi örneği (3).
> Referans tiplerinde içerik kopyası için clone, Arrays.copyOf gibi yöntemler gerekir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
int x = 5;
x = x++ + ++x;
System.out.println(x);
```
- 10
- 11
* 12
- 13
- Tanımsız davranış
> Java da değerlendirme sırası soldan sağa tanımlıdır: x++ 5 verir (x = 6), ++x 7 verir; 5 + 7 = 12.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
System.out.println(0.1 + 0.2 == 0.3);
```
- true
* false
- 0.3
- Derleme hatası
- 0.30000000000000004
> Kayan nokta gösterimi nedeniyle toplam tam olarak 0.3 değildir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
int i = Integer.MAX_VALUE;
i++;
System.out.println(i == Integer.MIN_VALUE);
```
* true
- false
- Çalışma zamanında ArithmeticException
- Derleme hatası
- Tanımsız
> Java da int taşması tanımlıdır ve sarar (wrap-around); C deki gibi tanımsız değildir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
byte b = (byte) 200;
System.out.println(b);
```
- 200
* -56
- 56
- 127
- Derleme hatası
> byte −128..127 aralığındadır; 200 − 256 = −56.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
System.out.println('a' + 'b');
```
- ab
* 195
- a+b
- 'ab'
- Derleme hatası
> char değerleri int e yükseltilip toplanır: 97 + 98 = 195.

? dy
Java da `long x = 10_000_000_000;` satırı derlenir.
= yanlış
> Sabit int aralığını aştığı için L eki gerekir: 10_000_000_000L.

? dy
Java da tam sayıyı sıfıra bölmek ArithmeticException fırlatır, ama ondalıklı sayıyı sıfıra bölmek Infinity veya NaN üretir.
= doğru
> 1 / 0 istisna fırlatır; 1.0 / 0 Infinity, 0.0 / 0 NaN dır.

? klasik
Aşağıdaki programın çıktısını açıklayarak bulunuz.
```java
String s = "Java";
int n = s.length();
String t = "";
for (int i = n - 1; i >= 0; i--) t += s.charAt(i);
System.out.println(t + n + 1);
System.out.println(n + 1 + t);
```
= Döngü s yi tersten okur: t = "avaJ". Birinci satır: t + n + 1 → "avaJ" + 4 = "avaJ4", sonra + 1 = "avaJ41". İkinci satır: n + 1 + t → 4 + 1 = 5 (sayısal toplama, soldan sağa), sonra 5 + "avaJ" = "5avaJ". Çıktı: avaJ41 ve 5avaJ. Puanlama: ters çevirme (3), birinci satır (3), ikinci satır ve soldan sağa değerlendirme (4).
> + operatörü, işlenenlerden biri String olduktan sonra birleştirme yapar.
