# 6. Hafta: Döngüler (for, while, do-while)

## kolay

? coktan
`for (i = 0; i < 5; i++) printf("%d ", i);` deyiminin çıktısı nedir?
* 0 1 2 3 4
- 1 2 3 4 5
- 0 1 2 3 4 5
- 1 2 3 4
- 5
> i = 0'dan başlar, i < 5 olduğu sürece (0–4) yazılır.

? coktan
Gövdesi en az bir kez çalışması garanti olan döngü hangisidir?
- for
* do-while
- while
- Hiçbiri
- Hepsi
> do-while'da koşul turdan sonra kontrol edilir.

? coktan
Döngüden tamamen çıkmak için kullanılan deyim hangisidir?
- continue
- return 0
* break
- exit
- skip
> break içinde bulunduğu döngüyü sonlandırır.

? coktan
`s = 0; for (i = 1; i <= 100; i++) s += i;` sonrasında s kaçtır?
- 100
- 4950
- 10100
* 5050
- 5000
> 1 + 2 + … + 100 = 100 · 101 / 2 = 5050. {{neden: Ardışık tam sayıların toplam formülünü uygula}}

? coktan
`for (i = 10; i > 0; i -= 3) printf("%d ", i);` deyiminin çıktısı nedir?
- 10 7 4 1 -2
- 10 7 4
- 9 6 3
- 10 8 6 4 2
* 10 7 4 1
> i: 10, 7, 4, 1 için koşul doğru; −2'de durur.

? coktan
`for (i = 0; i < 5; i++) { }` döngüsünden sonra i kaçtır?
* 5
- 4
- 0
- 6
- Tanımsız
> i = 5 olunca koşul yanlış olur ve döngü biter; i 5 olarak kalır.

? dy
while döngüsünün koşulu ilk kontrolde yanlışsa döngü gövdesi hiç çalışmaz.
= doğru
> while koşulu her turdan önce kontrol eder.

? dy
continue deyimi döngüyü tamamen sonlandırır.
= yanlış
> continue yalnızca o turun kalanını atlar ve bir sonraki tura geçer.

? klasik
1'den N'e kadar olan çift sayıların toplamını for döngüsüyle hesaplayan programı yazınız. N = 10 için sonucu veriniz.
=
```c
int n, s = 0;
scanf("%d", &n);
for (int i = 2; i <= n; i += 2)
    s += i;
printf("%d\n", s);
```
N = 10: 2 + 4 + 6 + 8 + 10 = 30. Puanlama: başlangıç değeri 2, döngü 5, sonuç 3.
> Alternatif: i++ ile her sayıyı gezip if (i % 2 == 0) kontrolü yapmak.

? klasik
Kullanıcıdan alınan N için N! değerini hesaplayan programı yazınız. Hangi veri tipini seçtiğinizi gerekçelendiriniz ve 10! değerini veriniz.
=
```c
long long f = 1;
for (int i = 1; i <= n; i++)
    f *= i;
printf("%lld\n", f);
```
10! = 3 628 800. long long seçilir çünkü faktöriyel hızla büyür; 13! = 6 227 020 800 int sınırını (≈ 2,1 milyar) aşar. Puanlama: döngü 4, başlangıç değeri 1, 2, tip gerekçesi 2, sonuç 2.
> Çarpım için başlangıç değeri 1, toplam için 0'dır.

? klasik
while, for ve do-while döngülerini karşılaştırınız: koşulun ne zaman kontrol edildiğini ve her birinin en uygun olduğu birer kullanım durumunu yazınız.
= while: koşul turdan önce; tekrar sayısı bilinmeyen, belki hiç çalışmayacak durumlar (dosya sonuna kadar okumak). for: koşul turdan önce, başlangıç ve güncelleme tek satırda; tekrar sayısı belli (1'den N'e). do-while: koşul turdan sonra, en az bir kez çalışır; menü ve girdi doğrulama. Puanlama: her döngü 3, düzen 1.
> Üçü birbirine dönüştürülebilir; seçim okunabilirliğe göre yapılır.

? klasik
1'den 10'a kadar sayıların karelerini "sayi kare" biçiminde iki sütun hâlinde yazdıran programı yazınız.
=
```c
for (int i = 1; i <= 10; i++)
    printf("%2d %4d\n", i, i *i);
```
Çıktı 1 1, 2 4, …, 10 100. Puanlama: döngü 5, kare hesabı 2, biçimli çıktı 3.
> Alan genişliği sütunları hizalar.

? klasik
Kullanıcı 0 girene kadar sayı okuyup girilen sayıların toplamını ve adedini yazan programı while döngüsüyle yazınız (0 toplama katılmasın).
=
```c
int x, s = 0, adet = 0;
scanf("%d", &x);
while (x != 0) {
    s += x;
    adet++;
    scanf("%d", &x);
}
printf("Toplam: %d, Adet: %d\n", s, adet);
```
Puanlama: ilk okuma 2, koşul 3, gövde 3, çıktı 2.
> Sonlandırmayı belirten özel değere nöbetçi (sentinel) değer denir.

? klasik
Kullanıcıdan 1 ile 5 arasında bir sayı girmesini isteyen ve geçersiz girişte tekrar soran kodu do-while ile yazınız. Neden do-while'ın uygun olduğunu açıklayınız.
=
```c
int n;
do {
    printf("1-5 arasi bir sayi: ");
    scanf("%d", &n);
} while (n < 1 || n > 5);
```
Kullanıcıya en az bir kez sormak gerektiğinden koşulun sonradan kontrol edildiği do-while doğal seçimdir; while ile yazılırsa n'ye geçersiz bir başlangıç değeri vermek gerekir. Puanlama: kod 6, açıklama 4.
> while (n < 1 || n > 5) koşulu "geçersiz olduğu sürece tekrar" anlamına gelir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int i = 5;
do {
    printf("%d ", i);
    i++;
} while (i < 3);
```
- Hiçbir şey
* 5
- 5 6
- 3 4
- Sonsuz döngü
> do-while koşul yanlış olsa da gövdeyi bir kez çalıştırır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
for (i = 1; i <= 6; i++) {
    if (i % 3 == 0) continue;
    printf("%d ", i);
}
```
- 1 2
- 3 6
* 1 2 4 5
- 1 2 3 4 5 6
- 1 2 4 5 6
> 3 ve 6'da continue ile printf atlanır.

? coktan
`for (i = 0; i < 3; i++); printf("%d", i);` deyiminin çıktısı nedir?
- 012
- 0 1 2
- 333
* 3
- 2
> Sondaki ; döngünün boş gövdesidir; printf döngüden sonra bir kez çalışır ve i = 3'tür.

? coktan
Aşağıdaki iç içe döngüde gövde kaç kez çalışır?
```c
for (a = 0; a < 4; a++)
    for (b = 0; b < 3; b++)
        c++;
```
- 7
- 3
- 4
- 16
* 12
> 4 · 3 = 12. {{neden: Dış ve iç döngünün tekrar sayılarını çarp}}

? coktan
`int n = 1234, r = 0; while (n > 0) { r = r * 10 + n % 10; n /= 10; }` sonrasında r kaçtır?
* 4321
- 1234
- 10
- 0
- 1
> Her turda son basamak alınıp r'nin sonuna eklenir: sayı ters çevrilir.

? coktan
`int k = 0; while (k < 10) k += 3;` sonrasında k kaçtır?
- 9
* 12
- 10
- 3
- 13
> k: 0, 3, 6, 9 için koşul doğru; 12 olunca durur.

? dy
İç içe döngülerde içteki döngüde çalıştırılan break, dıştaki döngüyü de sonlandırır.
= yanlış
> break yalnızca içinde bulunduğu en yakın döngüden çıkar.

? dy
for döngüsünde continue çalıştığında güncelleme ifadesi (ör. i++) yine de yürütülür.
= doğru
> continue for döngüsünde güncelleme adımına atlar; bu yüzden sonsuz döngü oluşmaz.

? klasik
Aşağıdaki kodun çıktısını bulunuz.
```c
for (int a = 1; a <= 3; a++) {
    for (int b = 1; b <= a; b++)
        printf("*");
    printf("\n");
}
```
Ardından aynı deseni ters (ilk satırda 3 yıldız) yazdıracak şekilde kodu değiştiriniz.
= Çıktı: "*", "**", "***" (üç satır). Ters desen:
```c
for (int a = 3; a >= 1; a--) {
    for (int b = 1; b <= a; b++)
        printf("*");
    printf("\n");
}
```
Puanlama: çıktı 4, ters desen kodu 6.
> İç döngünün sınırı dış döngünün değişkenine bağlıdır.

? klasik
Pozitif bir tam sayının basamak sayısını ve basamaklarının toplamını bulan programı yazınız. 9875 için sonuçları veriniz.
=
```c
int n, adet = 0, top = 0;
scanf("%d", &n);
do {
    top += n % 10;
    adet++;
    n /= 10;
} while (n > 0);
```
9875: 4 basamak, toplam 29. Puanlama: döngü 5, iki sonuç 3, do-while seçimi gerekçesi (0 girişinde 1 basamak) 2.
> while kullanılırsa n = 0 için basamak sayısı 0 bulunur; do-while 1 verir.

? klasik
İlk 10 Fibonacci sayısını (0, 1, 1, 2, …) yazdıran programı for döngüsüyle yazınız ve çıktıyı veriniz.
=
```c
int a = 0, b = 1, t;
for (int i = 0; i < 10; i++) {
    printf("%d ", a);
    t = a + b;
    a = b;
    b = t;
}
```
Çıktı: 0 1 1 2 3 5 8 13 21 34. Puanlama: değişkenler 2, döngü ve güncelleme 5, çıktı 3.
> Yalnızca son iki terimi tutmak yeterlidir.

? klasik
Kullanıcıdan alınan bir sayının asal olup olmadığını bulan programı yazınız; j · j ≤ n koşulunu ve break'i kullanınız. 2–30 arasında kaç asal sayı olduğunu belirtiniz.
=
```c
int asal = (n >= 2);
for (int j = 2; j * j <= n; j++)
    if (n % j == 0) {
        asal = 0;
        break;
    }
printf(asal ? "Asal\n" : "Asal degil\n");
```
2–30 arası asallar: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 ⇒ 10 tane. Puanlama: n < 2 kontrolü 2, döngü sınırı 3, break 2, sonuç 3.
> Bölen bulunduğu anda break ile çıkmak gereksiz denemeleri önler.

? klasik
Öklid algoritmasıyla iki sayının EBOB'unu bulan programı while döngüsüyle yazınız. EBOB(48, 18) için her turdaki değerleri gösteriniz.
=
```c
while (b != 0) {
    int t = a % b;
    a = b;
    b = t;
}
printf("%d\n", a);
```
(48, 18) → (18, 12) → (12, 6) → (6, 0) ⇒ 6. Puanlama: döngü 5, izleme 3, sonuç 2.
> EKOK = a · b / EBOB ile bulunabilir: 48 · 18 / 6 = 144.

? klasik
Aşağıdaki kodun çıktısını izleme tablosuyla bulunuz.
```c
int x = 100, cnt = 0;
while (x > 1) {
    x /= 3;
    cnt++;
}
printf("%d %d\n", x, cnt);
```
= x: 100 → 33 → 11 → 3 → 1; cnt: 1, 2, 3, 4. Çıktı: 1 4. Puanlama: izleme tablosu 6, çıktı 4.
> Tam sayı bölmesinde kesirli kısım atılır.

? klasik
N satırlık bir piramidi (satır r'de N − r boşluk ve 2r − 1 yıldız) iç içe döngülerle yazdıran programı yazınız. N = 4 için çıktıyı veriniz.
=
```c
for (int r = 1; r <= n; r++) {
    for (int s = 0; s < n - r; s++)
        printf(" ");
    for (int y = 0; y < 2 * r - 1; y++)
        printf("*");
    printf("\n");
}
```
N = 4: `"   *"`, `"  ***"`, " *****", "*******". Puanlama: boşluk döngüsü 3, yıldız döngüsü 3, satır sonu 1, çıktı 3.
> Desen sorularında önce satır numarasına göre boşluk ve yıldız sayısının formülünü bulun.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int sum = 0;
for (i = 1; i <= 5; i++)
    for (int j = 1; j <= 5; j++) {
        if (j > i) break;
        sum += j;
    }
printf("%d", sum);
```
- 15
- 75
* 35
- 55
- 25
> Her i için 1'den i'ye toplanır: 1 + 3 + 6 + 10 + 15 = 35.

? coktan
`i = 0; while (i++ < 5); printf("%d", i);` deyiminin çıktısı nedir?
- 5
- 4
- 0
* 6
- Sonsuz döngü
> i = 5 iken 5 < 5 yanlıştır ama i++ yine de artırır: i = 6.

? coktan
`i = 0; while (++i < 5); printf("%d", i);` deyiminin çıktısı nedir?
- 6
- 4
- 0
- 1
* 5
> Önce artırılır, sonra karşılaştırılır: i = 5 olunca 5 < 5 yanlış ve döngü biter.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
for (i = 1; i <= 3; i++)
    for (int j = 1; j <= 3; j++) {
        if (j == 2) continue;
        if (i == 3) break;
        printf("%d%d ", i, j);
    }
```
* 11 13 21 23
- 11 12 13 21 22 23
- 11 13 21 23 31 33
- 11 21
- 11 13
> j = 2 atlanır; i = 3'te iç döngü ilk turda break ile biter.

? coktan
`int z = 10; do { z -= 4; } while (z > 0); printf("%d", z);` çıktısı nedir?
- 2
* -2
- 0
- 6
- 10
> z: 6, 2, −2; −2 > 0 yanlış olunca durur.

? coktan
`for (i = 1; i <= 1000; i *= 2) sayac++;` döngüsü (sayac = 0'dan başlayarak) kaç kez döner?
- 9
- 11
* 10
- 500
- 1000
> i: 1, 2, 4, …, 512 (2⁰–2⁹) ⇒ 10 tur; 1024'te durur.

? dy
`for (a = 0; a < 5; a++) for (b = a; b < 5; b++)` iç içe döngüsünde içteki gövde 15 kez çalışır.
= doğru
> a = 0'da 5, a = 1'de 4, … a = 4'te 1 kez: 5 + 4 + 3 + 2 + 1 = 15.

? klasik
Aşağıdaki kodun çıktısını bulunuz ve her döngünün kaç tur döndüğünü açıklayınız.
```c
int i, s;
for (i = 1, s = 0; i <= 5; i++, s += 2);
printf("%d %d\n", i, s);
i = 0;
while (i++ < 5);
printf("%d\n", i);
```
= for: gövde boştur (;). i = 1…5 için 5 tur; her turda s += 2 ⇒ s = 10; çıkışta i = 6. while: i = 0…4 için koşul doğru (5 tur), 6. kontrolde 5 < 5 yanlış ama i yine artar ⇒ i = 6. Çıktı: "6 10" ve "6". Puanlama: for 5, while 5.
> Sonek artırma koşul yanlış olsa da değişkeni artırır.

? klasik
1–1000 arasındaki mükemmel sayıları (kendisi hariç bölenlerinin toplamı kendisine eşit) iç içe döngüyle bulan programı yazınız ve çıktıyı veriniz.
=
```c
for (int n = 2; n <= 1000; n++) {
    int t = 0;
    for (int d = 1; d <= n / 2; d++)
        if (n % d == 0)
            t += d;
    if (t == n)
        printf("%d ", n);
}
```
Çıktı: 6 28 496. Puanlama: dış döngü 2, bölen toplamı 5, karşılaştırma 1, çıktı 2.
> Bölenleri n/2'ye kadar aramak yeterlidir.

? klasik
Kullanıcıdan sayılar okuyup (0 girilince durarak) en büyüğünü, en küçüğünü ve ortalamasını (iki ondalıkla) yazan programı yazınız. Hiç sayı girilmezse uygun mesaj veriniz.
=
```c
int x, enb, enk, adet = 0;
long toplam = 0;
while (scanf("%d", &x) == 1 && x != 0) {
    if (adet == 0 || x > enb)
        enb = x;
    if (adet == 0 || x < enk)
        enk = x;
    toplam += x;
    adet++;
}
if (adet == 0)
    printf("Sayi girilmedi\n");
else
    printf("%d %d %.2f\n", enb, enk, (double)toplam / adet);
```
Puanlama: döngü ve nöbetçi 3, enb/enk başlatma 3, ortalama (cast) 2, boş durum 2.
> enb/enk'yi ilk sayıyla başlatmak, sabit bir başlangıç değerinden (ör. 0) daha güvenlidir.

? klasik
Bir bankada yıllık %40 bileşik faiz uygulanıyor. Başlangıç parasının (ör. 10 000 TL) kaç yıl sonra en az iki katına çıkacağını while döngüsüyle hesaplayan programı yazınız ve sonucu bulunuz.
=
```c
double para = 10000;
int yil = 0;
while (para < 20000) {
    para *= 1.40;
    yil++;
}
printf("%d yil, %.2f TL\n", yil, para);
```
1. yıl 14 000, 2. yıl 19 600, 3. yıl 27 440 ⇒ 3 yıl. Puanlama: döngü koşulu 4, güncelleme 3, sonuç 3.
> Tekrar sayısı önceden bilinmediği için while uygundur.

? klasik
Aşağıdaki çarpım tablosunu (1–5) iç içe döngülerle, sütunlar hizalı olacak şekilde yazdıran programı yazınız.
```
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25
```
=
```c
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++)
        printf("%4d", i * j);
    printf("\n");
}
```
Puanlama: iç içe döngü 5, %4d 3, satır sonu 2.
> Her değer 4 karakterlik alana sağa hizalı yazılır.

? klasik
İkili tabanda verilen bir sayıyı (int olarak, ör. 101101) onluk tabana çeviren programı döngüyle yazınız. 101101 için sonucu bulunuz.
=
```c
int b, ondalik = 0, us = 1;
scanf("%d", &b);
while (b > 0) {
    ondalik += (b % 10) * us;
    us *= 2;
    b /= 10;
}
printf("%d\n", ondalik);
```
101101 ⇒ 1 + 0 + 4 + 8 + 0 + 32 = 45. Puanlama: basamak alma 3, üs güncelleme 3, toplama 2, sonuç 2.
> Her basamak, 2'nin konumuna karşılık gelen kuvvetiyle çarpılır.

? klasik
Aşağıdaki programın amacını açıklayınız ve 2 ile 10 için çıktısını bulunuz. Bu programın üs negatif olduğunda neden yanlış çalıştığını belirtiniz.
```c
int p, e;
long pw = 1;
scanf("%d %d", &p, &e);
for (int i = 0; i < e; i++) pw *= p;
printf("%ld\n", pw);
```
= Program p üssü e'yi (p^e) hesaplar: 2 ve 10 için 1024. e negatifse döngü hiç çalışmaz ve sonuç 1 olur; oysa 2⁻³ = 0,125'tir. Negatif üs için double kullanıp 1/p^|e| hesaplanmalıdır. Puanlama: amaç 3, sonuç 3, negatif üs açıklaması 4.
> Kodun hangi girdilerde doğru çalıştığını belirtmek iyi programlamanın parçasıdır.
