# 3. Hafta: Değişkenler, Veri Tipleri ve Operatörler

## kolay

? coktan
`printf("%d %d", 7 / 2, 7 % 2);` deyiminin çıktısı nedir?
- 3.5 1
* 3 1
- 3 0
- 4 1
- 3.5 0
> İki int bölünürse sonuç int'tir (3); 7'nin 2'ye bölümünden kalan 1'dir.

? coktan
Aşağıdakilerden hangisi geçerli bir C değişken adıdır?
- 1sayi
- ogrenci sayisi
* _toplam2
- int
- not-ort
> Değişken adı harf veya _ ile başlar; boşluk, tire içermez ve anahtar kelime olamaz.

? coktan
Ondalıklı bir sayıyı (ör. 3.75) saklamak için en uygun veri tipi hangisidir?
- int
- char
- unsigned int
* double
- short
> Ondalıklı sayılar float veya double ile saklanır; double daha hassastır.

? coktan
`2 + 3 * 4 - 6 / 2` ifadesinin değeri nedir?
- 7
- 17
- 14
- 8
* 11
> Önce çarpma ve bölme: 2 + 12 − 3 = 11.

? coktan
`int x = 5; x += 3; x *= 2;` deyimlerinden sonra x kaçtır?
* 16
- 13
- 10
- 11
- 8
> x = 5 + 3 = 8, sonra 8 · 2 = 16.

? coktan
Tek bir karakteri printf ile yazdırmak için hangi biçim belirteci kullanılır?
- %d
* %c
- %f
- %s
- %x
> %c karakter, %d tam sayı, %f ondalıklı sayı, %s karakter dizisi içindir.

? dy
C dilinde `toplam` ve `Toplam` aynı değişkeni ifade eder.
= yanlış
> C büyük-küçük harfe duyarlıdır; bunlar iki farklı değişkendir.

? dy
`%` (mod) operatörü iki tam sayının bölümünden kalanı verir.
= doğru
> Örneğin 17 % 5 = 2. % operatörü float/double ile kullanılamaz.

? klasik
Aşağıdaki ifadelerin değerlerini bulunuz: (a) 17 / 5 (b) 17 % 5 (c) 17 / 5.0 (d) 10 - 4 - 3 (e) 100 / 10 / 5
= (a) 3 (b) 2 (c) 3.4 (d) 3 (e) 2. Puanlama: her şık 2.
> Aynı öncelikteki operatörler soldan sağa değerlendirilir: (10 − 4) − 3 ve (100 / 10) / 5.

? klasik
C'nin dört temel veri tipini (char, int, float, double) tipik bayt boyutları, sakladıkları veri türü ve printf biçim belirteçleriyle birlikte tablo hâlinde yazınız.
= char: 1 bayt, tek karakter, %c. int: 4 bayt, tam sayı, %d. float: 4 bayt, tek duyarlıklı ondalıklı, %f. double: 8 bayt, çift duyarlıklı ondalıklı, %f (scanf'te %lf). Puanlama: her tip 2,5.
> Boyutlar derleyiciye ve sisteme göre değişebilir; sizeof ile öğrenilir.

? klasik
Bir dairenin yarıçapını r değişkeninde tutup alanını ve çevresini hesaplayıp yazdıran bir C programı yazınız (PI sabitini const ile tanımlayınız, r = 2.5 alınız).
=
```c
#include <stdio.h>
int main(void) {
    const double PI = 3.14159;
    double r = 2.5;
    double alan = PI * r * r;
    double cevre = 2 * PI * r;
    printf("Alan: %f\nCevre: %f\n", alan, cevre);
    return 0;
}
```
Çıktı: Alan ≈ 19.634937, Çevre ≈ 15.707950. Puanlama: const 2, double kullanımı 2, formüller 4, çıktı 2.
> Ondalıklı hesaplarda double kullanmak hassasiyet kaybını önler.

? klasik
Aşağıdaki değişken adlarının geçerli olup olmadığını gerekçesiyle belirtiniz: (a) sayi_1 (b) 2sayi (c) ortalama (d) ogrenci-no (e) return (f) _x
= (a) geçerli (b) geçersiz: rakamla başlıyor (c) geçerli (d) geçersiz: tire içeriyor (e) geçersiz: anahtar kelime (f) geçerli: _ ile başlayabilir. Puanlama: her biri yaklaşık 1,5, gerekçeler 1.
> Anlamlı adlar (ortalama, ogrenciSayisi) kodu okunur kılar.

? klasik
`int a = 5, b;` tanımından sonra (a) `b = a++;` ve (b) ayrı bir denemede `b = ++a;` deyimleri çalıştırılıyor. Her durumda a ve b'nin değerlerini açıklayarak bulunuz.
= (a) Sonek: önce eski değer b'ye atanır, sonra a artar ⇒ b = 5, a = 6. (b) Önek: önce a artar, sonra b'ye atanır ⇒ a = 6, b = 6. Puanlama: her şık 4, açıklama 2. {{neden:  ¦ Atama eski değerle yapılır, ardından a bir artar ¦  ¦ Önce a bir artar, sonra yeni değer b'ye atanır}}
> Tek başına satırda a++ ile ++a aynı etkiyi yapar; fark ifadenin içinde kullanıldığında ortaya çıkar.

? klasik
Bir öğrencinin üç sınav notu int değişkenlerde 70, 85 ve 90 olarak tutuluyor. Ortalamayı ondalıklı olarak doğru hesaplayan C deyimlerini yazınız. `(70 + 85 + 90) / 3` yazılırsa sonuç ne olur, neden?
=
```c
double ort = (n1 + n2 + n3) / 3.0;
```
veya (double)(n1 + n2 + n3) / 3; ⇒ 81.666667. (70 + 85 + 90) / 3 = 245 / 3 = 81 olur; iki int bölündüğünden ondalık kısım atılır. Puanlama: doğru deyim 5, hatalı sonucun değeri 2, açıklama 3.
> Bölenlerden birini double yapmak yeterlidir.

## orta

? coktan
`int a = 10, b = 3;` için `printf("%f", (float)(a / b));` çıktısı nedir?
- 3.333333
- 3
* 3.000000
- 3.33
- 0.000000
> Önce parantez içi tam sayı bölmesi yapılır (3), sonra float'a çevrilir.

? coktan
`int k = 3.7;` tanımından sonra k'nin değeri nedir?
- 4
- 3.7
- Derleme hatası
* 3
- 0
> Ondalıklı değer int'e atanırken ondalık kısım atılır (yuvarlanmaz).

? coktan
`printf("%c", 'A' + 2);` deyiminin çıktısı nedir?
- 67
- A2
- B
- 'A'+2
* C
> 'A' = 65, 65 + 2 = 67 = 'C'. {{neden: Karakterin ASCII koduna ekleme yapıp yeni karaktere çevir}}

? coktan
`17 % 5 * 2` ifadesinin değeri nedir?
* 4
- 1
- 7
- 2
- 0
> % ve * aynı önceliktedir, soldan sağa: (17 % 5) · 2 = 2 · 2 = 4.

? coktan
`int a = 3, b; b = a++ + 2;` sonrasında a ve b nedir?
- a = 3, b = 5
* a = 4, b = 5
- a = 4, b = 6
- a = 3, b = 6
- a = 5, b = 5
> a++ ifadede eski değeri (3) verir: b = 3 + 2 = 5; sonra a = 4.

? coktan
`float f = 1 / 3;` sonrasında `printf("%f", f);` ne yazar?
- 0.333333
- 0.330000
* 0.000000
- 1.000000
- Derleme hatası
> 1 / 3 iki int bölmesidir ve 0 verir; 0 sonra float'a atanır.

? dy
`(float)a / b` ifadesinde önce a float'a çevrilir, ardından ondalıklı bölme yapılır.
= doğru
> Cast operatörünün önceliği bölmeden yüksektir; b de otomatik olarak float'a yükseltilir.

? dy
İlk değer verilmemiş yerel bir int değişkenin değeri her zaman 0'dır.
= yanlış
> Yerel değişkenler ilk değer verilmezse bellekte o an bulunan rastgele (çöp) değeri taşır.

? klasik
Aşağıdaki programın çıktısını bulunuz.
```c
int a = 10, b = 3;
printf("%d\n", a / b);
printf("%d\n", a % b);
printf("%f\n", (float)a / b);
printf("%f\n", (float)(a / b));
```
= 3 / 1 / 3.333333 / 3.000000. Puanlama: her satır 2,5.
> Cast'in nereye uygulandığı sonucu değiştirir.

? klasik
Saniye cinsinden verilen bir süreyi (ör. 3725) saat, dakika ve saniyeye çeviren C deyimlerini yazınız ve 3725 için sonucu veriniz.
=
```c
saat = sure / 3600;
dakika = sure % 3600 / 60;
saniye = sure % 60;
```
3725 için 1 saat 2 dakika 5 saniye. Puanlama: üç ifade 2+3+2, sonuç 3.
> sure % 3600 / 60 ifadesinde önce mod, sonra bölme yapılır (aynı öncelik, soldan sağa).

? klasik
Dört basamaklı bir tam sayının (ör. 1234) basamaklarını ayıran deyimleri / ve % kullanarak yazınız; binler, yüzler, onlar ve birler basamağını bulunuz.
= binler = n / 1000 (1); yuzler = n / 100 % 10 (2); onlar = n / 10 % 10 (3); birler = n % 10 (4). Puanlama: her basamak 2, örnek sonuçlar 2.
> / 10ᵏ sağdaki k basamağı atar, % 10 son basamağı alır.

? klasik
Aşağıdaki programın çıktısını açıklayarak bulunuz.
```c
int x = 5;
x += 3;
x *= 2;
x %= 5;
printf("%d\n", x);
```
= x = 8, sonra 16, sonra 16 % 5 = 1. Çıktı: 1. Puanlama: her adım 3, sonuç 1.
> Bileşik atama x op= y, x = x op y ile aynıdır.

? klasik
Bir karakter değişkeninde tutulan rakamı ('7') sayıya (7), küçük harfi ('b') büyük harfe ('B') çeviren deyimleri yazınız ve ASCII mantığıyla açıklayınız.
=
```c
int s = c - '0';
```
('7' = 55, '0' = 48 ⇒ 7). char b = k - 'a' + 'A'; veya k - 32; ('b' = 98 ⇒ 66 = 'B'). Rakam ve harfler ASCII tablosunda ardışık olduğundan fark alınarak dönüşüm yapılır. Puanlama: rakam dönüşümü 4, harf dönüşümü 4, açıklama 2.
> 'a' − 'A' = 32 olduğu için büyük/küçük harf arasında 32 fark vardır.

? klasik
`2.0 * 5 / 2` ve `5 / 2 * 2.0` ifadelerinin değerlerini bulup neden farklı olduklarını açıklayınız.
= 2.0 * 5 / 2: 2.0 · 5 = 10.0, 10.0 / 2 = 5.0. 5 / 2 * 2.0: önce 5 / 2 = 2 (tam sayı bölmesi), 2 · 2.0 = 4.0. Soldan sağa değerlendirmede tam sayı bölmesinin double'a yükseltmeden önce yapılıp yapılmamasına göre sonuç değişir. Puanlama: iki sonuç 3+3, açıklama 4. {{neden: Soldan sağa giderken ondalıklı çarpım sonraki bölmeyi ondalıklı yapar ¦ İlk bölme iki tam sayı arasında yapıldığından kesir atılır}}
> İfadeye ondalıklı bir sayının ne zaman girdiği önemlidir.

? klasik
Kilogram cinsinden ağırlığı ve metre cinsinden boyu alınan bir kişinin vücut kitle indeksini (VKİ = kilo / boy²) hesaplayan C deyimlerini uygun veri tipleriyle yazınız; 72 kg ve 1,80 m için sonucu veriniz.
=
```c
double kilo = 72, boy = 1.80;
double vki = kilo / (boy * boy);
printf("%.2f\n", vki);
```
⇒ 22.22. Puanlama: veri tipleri 3, parantezli formül 4, sonuç 3.
> kilo / boy * boy yazmak, (kilo / boy) · boy = kilo sonucunu verir; parantez şarttır.

## zor

? coktan
`printf("%d %d", -7 / 2, -7 % 2);` deyiminin çıktısı nedir?
- -4 1
- -3 1
- -4 -1
* -3 -1
- -3.5 -1
> C'de tam sayı bölmesi sıfıra doğru keser (−3); kalanın işareti bölünenle aynıdır (−1). (−3) · 2 + (−1) = −7.

? coktan
`(2 + 3) * (4 - 6) / 2` ifadesinin değeri nedir?
- 5
- -10
- 0
- -4
* -5
> 5 · (−2) = −10, −10 / 2 = −5. {{neden: Önce parantez içlerini bul, sonra soldan sağa çarp ve böl}}

? coktan
`unsigned char uc = 255; uc = uc + 1;` sonrasında `printf("%d", uc);` ne yazar?
* 0
- 256
- 255
- -1
- Derleme hatası
> unsigned char 0–255 aralığındadır; 256 sığmaz ve değer 256'ya göre mod alınarak 0'a döner (taşma).

? coktan
`int p = 4, q = 7; p = p + q; q = p - q; p = p - q;` sonrasında p ve q nedir?
- p = 4, q = 7
* p = 7, q = 4
- p = 11, q = 4
- p = 7, q = 11
- p = 3, q = 4
> p = 11; q = 11 − 7 = 4; p = 11 − 4 = 7. Geçici değişkensiz takas. {{neden: İlk atamada p ile q değerlerini topla ¦ Yeni p değerinden eski q değerini çıkarıp q'ya yaz ¦ Yeni p değerinden güncel q değerini çıkarıp p'ye yaz}}

? coktan
`9 / 2 * 2 + 9 % 2` ifadesinin değeri nedir?
- 8
- 10
* 9
- 9.5
- 1
> 9 / 2 = 4, 4 · 2 = 8, 9 % 2 = 1 ⇒ 9. Genel olarak (a / b) · b + a % b = a. {{neden: Tam sayı bölmesi, çarpma ve kalan işlemlerini ayrı ayrı uygula ¦ Bölümün katı ile kalanı toplayarak bölüneni elde et}}

? coktan
Aşağıdakilerden hangisi C'de tanımsız davranışa yol açar?
- x = x + 1;
- y = x++;
- x += 2;
* x = x++ + ++x;
- y = (x > 3) ? 1 : 0;
> Aynı değişkeni bir ifadede birden fazla kez değiştirmek tanımsız davranıştır; sonuç derleyiciye göre değişir.

? dy
(a / b) * b + a % b ifadesi, b sıfırdan farklı olduğu sürece her int a için a'ya eşittir.
= doğru
> C standardı bölme ve kalan işlemlerini bu eşitlik her zaman sağlanacak şekilde tanımlar (negatif sayılar dahil).

? klasik
Aşağıdaki programın çıktısını satır satır bulunuz.
```c
int a = 5, b;
b = a++;
printf("%d %d\n", a, b);
a = 5;
b = ++a;
printf("%d %d\n", a, b);
printf("%d\n", 'a' - 'A');
printf("%d\n", 5 / 2 + 5 % 2);
```
= 6 5 / 6 6 / 32 / 3. Puanlama: satır başına 2,5.
> 5 / 2 + 5 % 2 = 2 + 1 = 3. {{neden: Tam sayı bölmesi ile mod kalanını ayrı bulup topla}}

? klasik
int tipinin 4 bayt olduğu bir sistemde işaretli int'in alabileceği en büyük ve en küçük değerleri hesaplayınız. 2 147 483 647 değerine 1 eklenirse ne olur? Bu durumu önlemek için ne yapılabilir?
= 4 bayt = 32 bit; işaretli aralık −2³¹ … 2³¹ − 1 = −2 147 483 648 … 2 147 483 647. Üst sınıra 1 eklemek taşmaya (overflow) yol açar; işaretli taşma C'de tanımsız davranıştır, pratikte çoğu sistemde en küçük negatif değere döner. Önlem: daha geniş tip (long long) kullanmak veya işlemden önce sınır kontrolü yapmak. Puanlama: aralık 4, taşma açıklaması 4, önlem 2. {{neden: Bayt sayısını bite çevirip işaretli ikinin tümleyeni sınırlarını yaz}}
> Faktöriyel gibi hızla büyüyen hesaplarda int çabuk taşar (13! int'e sığmaz).

? klasik
Kullanıcıdan alınan Celsius sıcaklığını Fahrenheit'a çeviren deyimi yazınız (F = 9/5 · C + 32). `F = 9 / 5 * C + 32;` yazmanın neden yanlış olduğunu C = 100 için göstererek açıklayınız.
= Doğru: `F = 9.0 / 5 * C + 32;` (veya 9 * C / 5.0 + 32). Yanlış ifadede 9 / 5 = 1 (tam sayı bölmesi) olduğundan F = 1 · 100 + 32 = 132 bulunur; doğru sonuç 212'dir. Puanlama: doğru deyim 4, hatalı sonucun hesabı 3, açıklama 3.
> Sabit kesirleri ondalıklı yazmak (9.0 / 5) tam sayı bölmesini önler.

? klasik
Aşağıdaki programın çıktısını bulunuz ve her satırda hangi dönüşümün yapıldığını açıklayınız.
```c
double d = 9.99;
int i = (int)d;
int k = 3.7;
printf("%d %d\n", i, k);
printf("%.2f\n", 7 / 2.0);
printf("%.2f\n", (double)(7 / 2));
```
= 9 3 / 3.50 / 3.00. (int)d açık dönüşüm ve ondalık kısım atılır (9). k = 3.7 örtük dönüşüm, yine atılır (3). 7 / 2.0: 7 double'a yükseltilir, 3.5. (double)(7 / 2): önce tam sayı bölmesi 3, sonra double 3.00. Puanlama: çıktılar 6, açıklamalar 4.
> Dönüşüm yuvarlama yapmaz, keser; yuvarlama için round() kullanılır.

? klasik
Geçici değişken kullanmadan iki tam sayıyı takas eden (p = p + q; q = p − q; p = p − q;) yöntemi p = 4, q = 7 için adım adım izleyiniz. Bu yöntemin geçici değişkenli yönteme göre bir sakıncasını belirtiniz.
=
```c
p = 4 + 7 = 11;
q = 11 - 7 = 4;
```
p = 11 − 4 = 7 ⇒ p = 7, q = 4. Sakınca: p + q toplamı int sınırını aşarsa taşma olur; ayrıca kod daha az okunurdur. Geçici değişkenli takas her zaman güvenlidir. Puanlama: izleme 6, sakınca 4.
> Okunabilirlik çoğu zaman küçük bellek kazancından daha değerlidir.

? klasik
Bir markette ürünün KDV hariç fiyatı int olarak kuruş cinsinden (ör. 12345 kuruş) tutuluyor. %20 KDV eklenmiş fiyatı TL ve kuruş olarak ayrı ayrı yazdıran deyimleri yazınız. Neden paranın kuruş cinsinden int ile tutulmasının tercih edildiğini açıklayınız.
=
```c
int toplam = fiyat * 120 / 100;
```
⇒ 12345 · 120 / 100 = 14814 kuruş. TL = toplam / 100 = 148, kuruş = toplam % 100 = 14 ⇒ "148 TL 14 kuruş". float/double ondalık değerleri (0.1 gibi) ikili sistemde tam gösteremez; para hesaplarında yuvarlama hataları birikir. Kuruş cinsinden int ile hesap kesin sonuç verir. Puanlama: hesap 4, TL/kuruş ayırma 3, açıklama 3.
> Önce çarpıp sonra bölmek (fiyat · 120 / 100), tam sayı bölmesindeki kaybı azaltır.

? klasik
`sizeof` operatörünü kullanarak char, int, float ve double tiplerinin boyutlarını yazdıran bir program yazınız. Tipik bir 64 bit sistemde beklenen çıktıyı veriniz.
=
```c
printf("%zu %zu %zu %zu\n", sizeof(char), sizeof(int), sizeof(float), sizeof(double));
```
Tipik çıktı: 1 4 4 8. sizeof derleme zamanında hesaplanan bir operatördür; sonucu size_t tipindedir (%zu). Puanlama: kod 5, çıktı 3, size_t/%zu açıklaması 2.
> sizeof(char) standart gereği her zaman 1'dir.

? klasik
Aşağıdaki ifadelerin değerlerini bulunuz (her biri bağımsız; int a = 7, b = 2; double c = 2.0;): (a) a / b * b (b) a / c (c) a % b + a / b (d) (double)a / b (e) a / b / 2.0
= (a) 7 / 2 = 3, 3 · 2 = 6 (b) 3.5 (c) 1 + 3 = 4 (d) 3.5 (e) 3 / 2.0 = 1.5. Puanlama: her şık 2. {{neden: Önce tam sayı bölmesini yap, sonra sonucu ondalıklı sayıya böl}}
> İfadedeki her bölmenin int mi double mı olduğuna ayrı ayrı bakılmalıdır.
