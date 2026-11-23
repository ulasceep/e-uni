# 4. Hafta: Koşullu Yapılar

## kolay

? coktan
Aşağıdaki kod x = 7 için ne yazdırır?
```c
if (x % 2 == 0) printf("Cift");
else printf("Tek");
```
- Cift
* Tek
- CiftTek
- Hiçbir şey
- 7
> 7 % 2 = 1 olduğundan koşul yanlıştır; else çalışır.

? coktan
switch yapısında her case sonunda genellikle hangi deyim kullanılır?
- continue
* break
- return 0
- goto
- exit
> break kullanılmazsa çalışma bir sonraki case e devam eder (fall-through).

? coktan
Koşul operatörü `(a > b) ? a : b` ne döndürür?
* a ve b den büyük olanı
- a ve b den küçük olanı
- Her zaman a yı
- Her zaman b yi
- a ile b nin farkını
> Koşul doğruysa a, değilse b döndürülür.

? coktan
switch ifadesinde case etiketlerinde hangi tür değerler kullanılabilir?
- Ondalıklı sayılar
- Metinler (string)
* Tam sayı ve karakter sabitleri
- Değişkenler
- Aralıklar (1..5)
> C de case etiketleri tam sayı sabit ifadeleri olmalıdır; char da bir tam sayıdır.

? coktan
Hiçbir case eşleşmediğinde switch içinde hangi bölüm çalışır?
- İlk case
- Son case
* default
- else
- Hiçbiri, derleme hatası olur
> default, eşleşme olmadığında çalışan isteğe bağlı bölümdür.

? dy
if bloğunda tek bir deyim varsa süslü parantez kullanmak zorunlu değildir.
= doğru
> Tek deyimlik bloklarda {} isteğe bağlıdır; ancak okunabilirlik ve hata önleme için önerilir.

? dy
`if (x = 5)` ifadesi x in 5 e eşit olup olmadığını kontrol eder.
= yanlış
> Bu bir atamadır: x e 5 atanır ve ifadenin değeri 5 (doğru) olur; karşılaştırma için == kullanılmalıdır.

? klasik
Kullanıcıdan 0-100 arası bir not alıp harf notunu (90-100 AA, 80-89 BA, 70-79 BB, 60-69 CB, 50-59 CC, 0-49 FF) yazdıran programı else-if zinciriyle yazınız; geçersiz not girişini de kontrol ediniz.
= int n; scanf("%d", &n); if (n < 0 || n > 100) printf("Gecersiz"); else if (n >= 90) printf("AA"); else if (n >= 80) printf("BA"); else if (n >= 70) printf("BB"); else if (n >= 60) printf("CB"); else if (n >= 50) printf("CC"); else printf("FF");. Puanlama: geçersiz giriş kontrolü (2), doğru sıralanmış koşullar (6), giriş/çıkış (2).
> Koşullar büyükten küçüğe sıralandığında alt sınır kontrolü yeterlidir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir (x = 2)?
```c
switch (x) {
    case 1: printf("A");
    case 2: printf("B");
    case 3: printf("C");
    default: printf("D");
}
```
- B
- BC
* BCD
- ABCD
- D
> break olmadığı için case 2 den başlayarak sonraki tüm bloklar çalışır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 10;
if (a > 5)
    if (a > 20) printf("X");
else printf("Y");
```
- X
* Y
- XY
- Hiçbir şey
- Derleme hatası
> else en yakın if e bağlanır (dangling else): a > 20 yanlış olduğundan "Y" yazılır.

? coktan
Bir yılın artık yıl olma koşulu hangisidir?
- yil % 4 == 0
* (yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0
- yil % 100 == 0
- yil % 4 == 0 || yil % 100 == 0
- yil % 400 == 0 && yil % 4 != 0
> 4 e bölünen yıllar artıktır; 100 e bölünenler değildir, ama 400 e bölünenler yine artıktır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 0;
if (x) printf("A");
else if (!x) printf("B");
else printf("C");
```
- A
* B
- C
- BC
- Hiçbir şey
> C de 0 yanlış, sıfırdan farklı her değer doğrudur; !0 = 1.

? coktan
`int m = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);` ifadesi ne hesaplar?
- a, b, c nin en küçüğünü
* a, b, c nin en büyüğünü
- a ile b nin farkını
- Ortanca değeri
- a + b + c yi
> İç içe koşul operatörleriyle üç sayının en büyüğü bulunur.

? dy
switch yapısında aynı değere sahip iki case etiketi bulunabilir.
= yanlış
> Yinelenen case değeri derleme hatasıdır.

? dy
Birden fazla case aynı kodu çalıştıracaksa break kullanmadan alt alta yazılabilir.
= doğru
> Örneğin case 'a': case 'e': case 'i': … printf("sesli"); break; şeklinde gruplanabilir.

? klasik
Kullanıcıdan iki sayı ve bir işlem karakteri (+, −, *, /) alarak sonucu yazdıran basit bir hesap makinesini switch ile yazınız. Sıfıra bölme durumunu ele alınız.
= double a, b; char op; scanf("%lf %c %lf", &a, &op, &b); switch (op) { case '+': printf("%g", a + b); break; case '-': printf("%g", a - b); break; case '*': printf("%g", a * b); break; case '/': if (b == 0) printf("Sifira bolme!"); else printf("%g", a / b); break; default: printf("Gecersiz islem"); }. Puanlama: doğru giriş (2), case lar ve break ler (5), sıfıra bölme kontrolü (2), default (1).
> %c den önce boşluk bırakmak, önceki girdiden kalan boşluk karakterlerini atlar.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 3;
switch (x) {
    default: printf("D");
    case 1: printf("A"); break;
    case 2: printf("B");
}
```
- D
* DA
- DAB
- A
- Hiçbir şey
> Eşleşme olmadığı için default çalışır; break olmadığından case 1 e düşer ve break e kadar devam eder.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a = 5;
if (a = 0) printf("X");
else printf("Y%d", a);
```
- X
- Y5
* Y0
- X0
- Derleme hatası
> a = 0 ataması yapılır ve ifadenin değeri 0 (yanlış) olur; else kolunda a artık 0 dır.

? coktan
Aşağıdaki ifadelerden hangisi `if (!(a < 10 || b >= 5))` ile eşdeğerdir?
- if (a >= 10 || b < 5)
* if (a >= 10 && b < 5)
- if (a < 10 && b >= 5)
- if (a > 10 && b < 5)
- if (!(a < 10) || !(b >= 5))
> De Morgan: ¬(P ∨ Q) = ¬P ∧ ¬Q; ¬(a < 10) = a ≥ 10, ¬(b ≥ 5) = b < 5.

? coktan
Aşağıdaki kod hangi x değerleri için "OK" yazdırır?
```c
if (x > 0 && x < 10 || x == 20) printf("OK");
```
- Sadece 1-9
* 1-9 ve 20
- Sadece 20
- 0-10 ve 20
- 1-20
> && nin önceliği || den yüksektir: (x > 0 && x < 10) || x == 20.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 0;
if (i++ == 0 && i++ == 1) printf("%d", i);
else printf("Hayir %d", i);
```
- 0
- 1
* 2
- Hayir 1
- Hayir 2
> i++ == 0 doğru (i = 1), sonra i++ == 1 doğru (i = 2); && in sıra noktası olduğu için davranış tanımlıdır.

? dy
`if (0.1 + 0.2 == 0.3)` koşulu double aritmetiğiyle yanlış (0) değerlendirilir.
= doğru
> 0.1 + 0.2 ikili kayan noktada 0.30000000000000004 olur; tam eşitlik sağlanmaz.

? dy
switch ifadesinin kontrol değişkeni double tipinde olabilir.
= yanlış
> switch yalnızca tam sayı türündeki (char, int, enum vb.) ifadelerle çalışır.

? klasik
Kullanıcıdan alınan üç kenar uzunluğunun bir üçgen oluşturup oluşturmadığını ve oluşturuyorsa üçgenin eşkenar, ikizkenar veya çeşitkenar olduğunu bulan programı yazınız.
= int a, b, c; scanf("%d %d %d", &a, &b, &c); if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) printf("Ucgen degil"); else if (a == b && b == c) printf("Eskenar"); else if (a == b || b == c || a == c) printf("Ikizkenar"); else printf("Cesitkenar");. Puanlama: üçgen eşitsizliği (her iki kenarın toplamı üçüncüden büyük) (4), pozitiflik kontrolü (1), türlerin doğru sırayla kontrolü (4), çıktı (1).
> Eşkenar kontrolü ikizkenardan önce yapılmalıdır; aksi halde eşkenar üçgen ikizkenar olarak raporlanır.
