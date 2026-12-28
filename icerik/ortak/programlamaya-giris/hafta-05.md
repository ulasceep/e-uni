# 5. Hafta: Koşul Yapıları (if, switch)

## kolay

? coktan
C'de iki değerin eşit olup olmadığını kontrol eden operatör hangisidir?
- =
- !=
* ==
- ===
- :=
> = atama, == karşılaştırma operatörüdür.

? coktan
`int a = 5, b = 10;` için `a < b` ifadesinin değeri nedir?
- 0
- 5
- 10
* 1
- -1
> Karşılaştırma doğruysa 1, yanlışsa 0 üretilir.

? coktan
Aşağıdaki mantıksal operatörlerden hangisi "VE" anlamına gelir?
- ||
- !
- &
- ==
* &&
> && iki koşulun da doğru olmasını ister.

? coktan
C'de bir koşul ifadesinin değeri hangi durumda yanlış kabul edilir?
* 0 olduğunda
- Negatif olduğunda
- 1 olduğunda
- Çift sayı olduğunda
- Hiçbir zaman
> 0 yanlış, 0 dışındaki her değer (negatifler dahil) doğrudur.

? coktan
switch yapısında hiçbir case eşleşmediğinde hangi bölüm çalışır?
- İlk case
* default
- Son case
- else
- Hiçbiri, hata oluşur
> default bölümü eşleşme olmadığında çalışır.

? coktan
`int m = 8; int y = m > 5 ? m * 2 : m / 2;` sonrasında y kaçtır?
- 4
- 8
* 16
- 10
- 2
> Koşul doğru olduğundan ilk değer (m · 2) seçilir.

? dy
switch yapısında break yazılmazsa eşleşen case'den sonraki case'ler de çalışır.
= doğru
> Bu duruma fall-through denir.

? dy
`if (x > 0 && x < 10)` koşulu, x 0 ile 10 arasında (uçlar hariç) olduğunda doğrudur.
= doğru
> && iki koşulun da sağlanmasını gerektirir.

? klasik
Kullanıcıdan bir tam sayı okuyup sayının pozitif, negatif veya sıfır olduğunu yazan C programını yazınız.
=
```c
int n;
scanf("%d", &n);
if (n > 0)
    printf("Pozitif\n");
else if (n < 0)
    printf("Negatif\n");
else
    printf("Sifir\n");
```
Puanlama: okuma 2, else if zinciri 6, çıktılar 2.
> Üç durumu ayırmak için else if zinciri kullanılır.

? klasik
Kullanıcıdan alınan sayının tek mi çift mi olduğunu if-else ile, ardından aynı işi koşul operatörü (?:) ile yapan deyimleri yazınız.
=
```c
if (n % 2 == 0)
    printf("Cift\n");
else
    printf("Tek\n");
```
— `printf("%s\n", n % 2 == 0 ? "Cift" : "Tek");` Puanlama: if-else 5, ?: 5.
> ?: kısa iki seçenekli kararlar için uygundur.

? klasik
0–100 arası notu okuyup 85 ve üstüne "AA", 70–84'e "BB", 50–69'a "CC", 50 altına "FF" yazan; aralık dışı girişte "Gecersiz" yazan programı yazınız.
=
```c
int not ;
scanf("%d", &not );
if (not < 0 || not > 100)
    printf("Gecersiz\n");
else if (not >= 85)
    printf("AA\n");
else if (not >= 70)
    printf("BB\n");
else if (not >= 50)
    printf("CC\n");
else
    printf("FF\n");
```
Puanlama: geçersiz kontrolü 2, zincir 6, sınırlar 2.
> else if zincirinde ilk doğru koşulun bloğu çalıştığından alt sınırları tekrar yazmaya gerek yoktur.

? klasik
İki sayıdan büyük olanı yazan programı (a) if-else ile, (b) koşul operatörüyle yazınız.
= (a)
```c
if (a > b)
    printf("%d\n", a);
else
    printf("%d\n", b);
```
(b) `printf("%d\n", a > b ? a : b);` Puanlama: her yöntem 5.
> Sayılar eşitse iki yöntem de b'yi yazar; sonuç yine doğrudur.

? klasik
Aşağıdaki ifadelerin değerlerini (1 veya 0) bulunuz (a = 5, b = 10): (a) a == b (b) a != b (c) !a (d) !(a > b) (e) a < b && b < 20
= (a) 0 (b) 1 (c) 0 (5 doğru, değili 0) (d) 1 (e) 1. Puanlama: her şık 2.
> ! sıfırdan farklı bir değeri 0'a, 0'ı 1'e çevirir.

? klasik
Kullanıcıdan 1–7 arası bir sayı alıp haftanın gününü (1: Pazartesi … 7: Pazar) yazan programı switch ile yazınız.
=
```c
switch (g) {
    case 1: printf("Pazartesi\n"); break;
    case 2:
        printf("Sali\n");
        break;
    … case 7:
        printf("Pazar\n");
        break;
    default: printf("Gecersiz\n");
}
```
Puanlama: switch yapısı 3, case'ler ve break 5, default 2.
> Her case'in sonunda break unutulmamalıdır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 5;
if (x = 0) printf("A");
else printf("B");
printf(" %d", x);
```
- A 5
- B 5
- A 0
* B 0
- Derleme hatası
> x = 0 bir atamadır; ifadenin değeri 0 (yanlış) olduğundan else çalışır ve x artık 0'dır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int k = 2;
switch (k) {
    case 1: printf("bir ");
    case 2: printf("iki ");
    case 3: printf("uc "); break;
    default: printf("diger");
}
```
- iki
- iki uc diger
- bir iki uc
- diger
* iki uc
> case 2'den başlanır; break olmadığından case 3 de çalışır, sonra break ile çıkılır.

? coktan
`int t = 15;` için aşağıdaki kodun çıktısı nedir?
```c
if (t > 10) printf("K");
if (t > 5) printf("L");
else printf("M");
```
* KL
- K
- KLM
- L
- KM
> İki ayrı if vardır; ikisinin koşulu da doğrudur.

? coktan
`2 > 1 && 3 > 4 || 5 > 4` ifadesinin değeri nedir?
- 0
* 1
- 2
- 5
- Derleme hatası
> && önce: (1 && 0) = 0; sonra 0 || 1 = 1.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int g = 10;
if (g > 50);
printf("N");
```
- Hiçbir şey
- NN
* N
- Derleme hatası
- 10
> Koşuldan sonraki ; boş deyimdir; printf koşuldan bağımsız her zaman çalışır.

? coktan
`printf("%d", 3 < 2 < 1);` deyiminin çıktısı nedir?
- 0
- 3
- Derleme hatası
* 1
- -1
> Soldan sağa: 3 < 2 = 0, sonra 0 < 1 = 1. Matematikteki gibi değerlendirilmez.

? dy
else her zaman girinti olarak hizalandığı if'e bağlanır.
= yanlış
> else, girintiye bakılmaksızın en yakın eşleşmemiş if'e bağlanır.

? dy
switch'te case etiketi olarak ondalıklı sayı (ör. case 2.5:) kullanılamaz.
= doğru
> case değerleri tam sayı veya karakter sabiti olmalıdır.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```c
int i = 0, j = 0;
if (i++ || j++) printf("E\n");
printf("%d %d\n", i, j);
i = 0; j = 0;
if (i++ && j++) printf("F\n");
printf("%d %d\n", i, j);
```
= İlk if: i++ değeri 0 (yanlış) → || ikinci tarafı değerlendirir, j++ değeri 0 → koşul yanlış, E yazılmaz; i = 1, j = 1 ⇒ "1 1". İkinci if: i++ değeri 0 → && kısa devre yapar, j++ çalışmaz; F yazılmaz ⇒ "1 0". Puanlama: ilk kısım 5, ikinci kısım 5.
> Kısa devre değerlendirme, yan etkili ifadelerde sonucu değiştirir.

? klasik
Bir yılın artık yıl olup olmadığını tek bir if koşuluyla belirleyen programı yazınız (4'e bölünüp 100'e bölünmeyen veya 400'e bölünen yıllar artıktır). 1900, 2000 ve 2024 için sonuçları veriniz.
=
```c
if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)
    printf("Artik\n");
else
    printf("Artik degil\n");
```
1900: değil; 2000: artık; 2024: artık. Puanlama: koşul 6, örnekler 4.
> && önceliği || önceliğinden yüksektir; parantez okunabilirliği artırır.

? klasik
İki sayı ve bir işlem karakteri (+, −, *, /) okuyup sonucu yazan basit hesap makinesini switch ile yazınız; sıfıra bölmeyi kontrol ediniz.
=
```c
double a, b;
char op;
scanf("%lf %c %lf", &a, &op, &b);
switch (op) {
    case '+': printf("%.2f\n", a + b); break;
    case '-': printf("%.2f\n", a - b); break;
    case '*': printf("%.2f\n", a * b); break;
    case '/':
        if (b != 0)
            printf("%.2f\n", a / b);
        else
            printf("Sifira bolme!\n");
        break;
    default: printf("Gecersiz islem\n");
}
```
Puanlama: okuma 2, switch ve break 4, sıfıra bölme 2, default 2.
> Karakter sabitleri case etiketinde tek tırnakla yazılır.

? klasik
Aşağıdaki kodun n = 7 ve n = 3 için çıktılarını bulunuz. else'in hangi if'e ait olduğunu açıklayınız ve kodu, n ≤ 5 için "D" yazacak şekilde süslü parantezle düzeltiniz.
```c
if (n > 5)
    if (n > 10) printf("C\n");
    else printf("D\n");
```
= else iç if'e (n > 10) bağlıdır. n = 7: dış koşul doğru, iç koşul yanlış ⇒ "D". n = 3: dış koşul yanlış ⇒ hiçbir şey yazılmaz. Düzeltme:
```c
if (n > 5) {
    if (n > 10)
        printf("C\n");
} else
    printf("D\n");
```
Puanlama: n = 7 2, n = 3 2, açıklama 3, düzeltme 3.
> Bu duruma "sarkan else" (dangling else) problemi denir.

? klasik
Bir karakterin büyük harf, küçük harf, rakam veya diğer olduğunu bulan programı ilişkisel operatörlerle (ctype.h kullanmadan) yazınız.
=
```c
char c;
scanf(" %c", &c);
if (c >= 'A' && c <= 'Z')
    printf("Buyuk harf\n");
else if (c >= 'a' && c <= 'z')
    printf("Kucuk harf\n");
else if (c >= '0' && c <= '9')
    printf("Rakam\n");
else
    printf("Diger\n");
```
Puanlama: her aralık koşulu 3, diğer 1.
> Harfler ve rakamlar ASCII tablosunda ardışık olduğundan aralık karşılaştırması yapılabilir.

? klasik
Üç kenar uzunluğu okuyup bunların bir üçgen oluşturup oluşturmadığını, oluşturuyorsa eşkenar, ikizkenar veya çeşitkenar olduğunu yazan programı yazınız.
= if (a + b > c && a + c > b && b + c > a) { if (a == b && b == c) "Eskenar"; else if (a == b || b == c || a == c) "Ikizkenar"; else "Cesitkenar"; } else "Ucgen olmaz". Puanlama: üçgen eşitsizliği 4, eşkenar 2, ikizkenar 2, çeşitkenar ve diğer 2.
> Eşkenar kontrolü ikizkenardan önce yapılmalıdır; aksi hâlde eşkenar üçgen ikizkenar olarak raporlanır.

? klasik
Bir kargo şirketi ağırlığa göre ücret alıyor: 1 kg'a kadar 30 TL, 1–5 kg arası 50 TL, 5–20 kg arası kg başına 12 TL, 20 kg üstü gönderilmiyor. Ağırlığı (double) okuyup ücreti yazan programı yazınız; 3,5 kg ve 10 kg için ücretleri veriniz.
=
```c
if (w <= 0)
    "Gecersiz";
else if (w <= 1)
    u = 30;
else if (w <= 5)
    u = 50;
else if (w <= 20)
    u = 12 * w;
else
    "Gonderilemez";
```
3,5 kg → 50 TL; 10 kg → 120 TL. Puanlama: zincir 6, örnekler 4.
> Sınır değerlerin (1, 5, 20) hangi aralığa dahil olduğu açıkça belirtilmelidir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int k = 9;
switch (k) {
    case 1: printf("bir ");
    default: printf("diger ");
    case 2: printf("iki ");
}
```
- diger
- bir diger iki
- Hiçbir şey
- Derleme hatası
* diger iki
> Eşleşme yok → default'a gidilir; break olmadığından alttaki case 2 de çalışır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
double d = 0.1 + 0.2;
printf("%d", d == 0.3);
```
* 0
- 1
- 0.3
- Derleme hatası
- Tanımsız
> 0.1 ve 0.2 ikili sistemde tam gösterilemez; toplam 0.30000000000000004'tür ve 0.3'e tam eşit değildir.

? coktan
`printf("%d", !0 + !5);` deyiminin çıktısı nedir?
- 0
* 1
- 2
- 5
- 6
> !0 = 1, !5 = 0 ⇒ 1 + 0 = 1. {{neden: Mantıksal değil operatörü sıfırı doğru, sıfır dışındakini yanlış yapar ¦ Elde edilen mantıksal doğruluk değerlerini topla}}

? coktan
`int h = 1; int r = (h == 1) ? 10 : (h == 2) ? 20 : 30;` sonrasında r kaçtır?
- 20
- 30
* 10
- 1
- Derleme hatası
> İç içe koşul operatörü sağdan gruplanır; h == 1 doğru olduğu için 10 seçilir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int w = 5;
if (w == 5 || w++) ;
printf("%d", w);
```
- 6
- 4
- 0
* 5
- Derleme hatası
> İlk koşul doğru olduğundan || kısa devre yapar; w++ çalışmaz.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int u = 5;
if (u > 3) { u = u * 2; }
if (u > 8) u = u - 1;
printf("%d", u);
```
- 5
- 10
- 4
- 8
* 9
> u = 10 olur; ikinci if de doğrudur: 10 − 1 = 9. {{neden: İlk koşul sağlandığı için u ikiyle çarpılır ¦ Güncel u ikinci koşulu da sağladığından bir azaltılır}}

? dy
`if (b != 0 && a / b > 2)` koşulunda b sıfır olsa bile sıfıra bölme hatası oluşmaz.
= doğru
> b != 0 yanlışsa && kısa devre yapar ve bölme hiç hesaplanmaz.

? klasik
Aşağıdaki programın k = 2, k = 4 ve k = 7 için çıktılarını bulunuz.
```c
switch (k) {
    case 1: printf("bir ");
    case 2: printf("iki ");
    case 3: printf("uc "); break;
    case 4: printf("dort ");
    default: printf("diger");
}
```
= k = 2: "iki uc ". k = 4: "dort diger" (break yok, default'a düşer). k = 7: "diger". Puanlama: k = 2 için 3, k = 4 için 4, k = 7 için 3. {{neden: İkinci dalda break olmadığından üçüncü dala geçip orada durur ¦  ¦ Hiçbir case eşleşmediği için doğrudan default dalı çalışır}}
> Fall-through, break görülene veya switch bitene kadar sürer.

? klasik
ax² + bx + c = 0 denkleminin köklerini bulan programı yazınız (a = 0 durumunu da ele alınız). Diskriminantın üç durumunu if-else ile ayırınız; 1, −3, 2 katsayıları için sonucu veriniz.
=
```c
if (a == 0) {
    if (b != 0)
        x = -c / b;
    else
        "Denklem degil";
} else {
    D = b * b - 4 * a * c;
    if (D > 0)
        x1 = (-b + sqrt(D)) / (2 * a), x2 = (-b - sqrt(D)) / (2 * a);
    else if (D == 0)
        x = -b / (2 * a);
    else
        "Gercek kok yok";
}
```
math.h eklenmeli. (1, −3, 2): D = 1 ⇒ x1 = 2, x2 = 1. Puanlama: a = 0 durumu 2, D'nin üç durumu 5, formüller 2, örnek 1.
> sqrt için #include <math.h> ve bazı sistemlerde derlerken -lm gerekir.

? klasik
Kullanıcıdan alınan bir karakterin ünlü mü ünsüz mü olduğunu (yalnızca küçük İngilizce harfler için) switch ile ve case gruplamasıyla yazınız. Bu yöntemin if ile yazılmış hâline göre avantajını belirtiniz.
=
```c
switch (c) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u': printf("Unlu\n"); break;
    default:
        if (c >= 'a' && c <= 'z')
            printf("Unsuz\n");
        else
            printf("Harf degil\n");
}
```
Avantaj: if ile uzun bir c == 'a' || c == 'e' || c == 'i' … koşulu yazmaktan daha okunaklı bir liste oluşur; yeni değer eklemek kolaydır. Puanlama: case gruplaması 5, default'ta harf kontrolü 2, avantaj 3.
> Bilinçli fall-through, aynı işi yapan değerleri gruplamanın standart yoludur.

? klasik
Aşağıdaki programın her satırının çıktısını bulunuz.
```c
int z = 0;
if (z) printf("dogru\n"); else printf("yanlis\n");
if (-1) printf("neg dogru\n");
int p = -3;
printf("%d\n", p >= 0 ? p : -p);
printf("%d\n", 5 > 3 > 2);
```
= yanlis / neg dogru / 3 / 0. Açıklama: z = 0 yanlıştır; −1 sıfırdan farklı olduğu için doğrudur; ?: mutlak değeri verir; 5 > 3 = 1, 1 > 2 = 0. Puanlama: her satır 2, açıklamalar 2.
> Zincirleme karşılaştırma matematikteki anlamını taşımaz.

? klasik
Bir otoparkta ilk 1 saat 20 TL, sonraki her saat (başlayan saat tam sayılır) 15 TL; günlük üst sınır 120 TL'dir. Dakika cinsinden süreyi okuyup ücreti hesaplayan programı yazınız ve 50, 130 ve 600 dakika için ücretleri bulunuz.
=
```c
saat = (dk + 59) / 60;
if (dk <= 0)
    u = 0;
else if (saat <= 1)
    u = 20;
else
    u = 20 + (saat - 1) * 15;
if (u > 120)
    u = 120;
```
50 dk: 1 saat → 20 TL. 130 dk: 3 saat → 20 + 30 = 50 TL. 600 dk: 10 saat → 20 + 135 = 155 → üst sınır 120 TL. Puanlama: yukarı yuvarlama 3, ücret formülü 3, üst sınır 2, örnekler 2.
> (dk + 59) / 60 tam sayı bölmesiyle yukarı yuvarlama yapar.

? klasik
Üç sayıyı küçükten büyüğe sıralayıp yazan programı yalnızca if ve takas kullanarak yazınız. 7, 2, 5 için adımları gösteriniz.
=
```c
if (a > b)
    takas(a, b);
if (b > c)
    takas(b, c);
if (a > b)
    takas(a, b);
```
7, 2, 5: a > b → 2, 7, 5; b > c → 2, 5, 7; a > b değil ⇒ 2 5 7. Puanlama: üç karşılaştırma 6, takas kodu 2, izleme 2.
> Üç karşılaştırma–takas üç elemanı her durumda sıralar (küçük bir kabarcık sıralama).

? klasik
Aşağıdaki kodun neden a ile b farklıyken de (b ≠ 0) "Esit" yazdığını açıklayınız ve düzeltiniz. Derleyicinin bu hatayı nasıl gösterebileceğini belirtiniz.
```c
int a, b;
scanf("%d %d", &a, &b);
if (a = b) printf("Esit\n");
else printf("Farkli\n");
```
= a = b atamadır: b'nin değeri a'ya yazılır ve ifadenin değeri b olur. b sıfırdan farklıysa koşul her zaman doğrudur ve "Esit" yazılır (b = 0 ise "Farkli" yazılır, a da 0 olur). Düzeltme: if (a == b). gcc -Wall "suggest parentheses around assignment used as truth value" uyarısı verir. Puanlama: açıklama 5, düzeltme 3, uyarı 2.
> Bazı programcılar sabiti sola yazar (if (5 == x)); yanlışlıkla = yazılırsa derleme hatası alınır.
