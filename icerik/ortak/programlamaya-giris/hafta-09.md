# 9. Hafta: Diziler

## kolay

? coktan
`int a[10];` olarak tanımlanan dizinin geçerli indisleri hangileridir?
- 1–10
- 0–10
- 1–9
- −1–9
* 0–9
> İndisler 0'dan başlar; son indis n − 1'dir.

? coktan
`int a[5] = {1, 2, 3};` tanımından sonra a[4] kaçtır?
* 0
- 3
- Çöp değer
- 1
- Derleme hatası
> İlk değer listesi eksikse kalan elemanlar 0 olur.

? coktan
`int b[] = {4, 8, 15, 16, 23, 42};` dizisinin eleman sayısını veren ifade hangisidir?
- sizeof(b)
* sizeof(b) / sizeof(b[0])
- strlen(b)
- b.length
- sizeof(int)
> Toplam bayt sayısı bir elemanın bayt sayısına bölünür: 6.

? coktan
`int c[5]; for (int i = 0; i < 5; i++) c[i] = i * i;` sonrasında c[3] kaçtır?
- 3
- 6
* 9
- 16
- 4
> c[3] = 3 · 3 = 9.

? coktan
Sıralı olmayan bir dizide bir elemanı aramak için kullanılabilecek yöntem hangisidir?
- İkili arama
- Yalnızca sıralama
- Hiçbiri
* Doğrusal arama
- Özyineleme zorunludur
> İkili arama sıralı dizi gerektirir; doğrusal arama her dizide çalışır.

? coktan
`int e[6] = {2, 7, 1, 8, 2, 8}; int s = 0; for (int i = 0; i < 6; i += 2) s += e[i];` sonrasında s kaçtır?
- 28
- 23
- 10
- 4
* 5
> Çift indisler: e[0] + e[2] + e[4] = 2 + 1 + 2 = 5.

? dy
C, dizi indisinin sınırlar içinde olup olmadığını çalışma zamanında otomatik olarak kontrol eder.
= yanlış
> C sınır kontrolü yapmaz; sınır dışı erişim tanımsız davranıştır.

? dy
Bir dizinin tüm elemanları aynı veri tipinde olmalıdır.
= doğru
> Dizi aynı tipteki elemanların ardışık bir koleksiyonudur.

? klasik
10 elemanlı bir diziye kullanıcıdan notlar okuyup ortalamayı ve ortalamanın üstündeki not sayısını bulan programı yazınız.
=
```c
int a[10], s = 0;
for (int i = 0; i < 10; i++) {
    scanf("%d", &a[i]);
    s += a[i];
}
double ort = (double)s / 10;
int ust = 0;
for (int i = 0; i < 10; i++)
    if (a[i] > ort)
        ust++;
printf("%.2f %d\n", ort, ust);
```
Puanlama: okuma 3, ortalama 3, ikinci döngü 3, çıktı 1.
> Ortalamayı bilmeden "üstündekileri" sayamayız; bu yüzden değerleri dizide saklamak gerekir.

? klasik
Bir dizideki en büyük elemanı ve indisini bulan kodu yazınız. {5, 3, 8, 1, 9} için sonucu veriniz.
=
```c
int enb = a[0], idx = 0;
for (int i = 1; i < n; i++)
    if (a[i] > enb) {
        enb = a[i];
        idx = i;
    }
```
Sonuç: en büyük 9, indis 4. Puanlama: başlangıç 2, döngü ve koşul 5, sonuç 3.
> enb'yi a[0] ile başlatmak negatif sayılı dizilerde de doğru çalışır.

? klasik
Bir dizide verilen bir değerin kaç kez geçtiğini sayan `int say(int a[], int n, int x)` fonksiyonunu yazınız. {4, 2, 7, 2, 9, 2} dizisinde 2 için sonucu veriniz.
=
```c
int say(int a[], int n, int x) {
    int c = 0;
    for (int i = 0; i < n; i++)
        if (a[i] == x)
            c++;
    return c;
}
```
Sonuç: 3. Puanlama: fonksiyon 7, sonuç 3.
> Dizi fonksiyona gönderilirken eleman sayısı da ayrı bir parametreyle verilir.

? klasik
Doğrusal arama yapan `int ara(int a[], int n, int x)` fonksiyonunu yazınız; bulursa indisi, bulamazsa −1 döndürsün. En kötü durumda kaç karşılaştırma yaptığını belirtiniz.
=
```c
int ara(int a[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x)
            return i;
    return -1;
}
```
En kötü durumda (eleman sonda veya yok) n karşılaştırma yapılır. Puanlama: fonksiyon 6, −1 dönüşü 2, en kötü durum 2.
> −1 geçerli bir indis olmadığı için "bulunamadı" işareti olarak kullanılır.

? klasik
Bir diziyi başka bir diziye kopyalayan kodu yazınız. Neden `b = a;` yazılamadığını açıklayınız.
=
```c
for (int i = 0; i < n; i++)
    b[i] = a[i];
```
Dizi adı, dizinin ilk elemanının sabit adresini temsil eder; değiştirilemeyen bir değer olduğu için atama yapılamaz ve derleyici hata verir. Elemanlar tek tek kopyalanmalıdır. Puanlama: kod 5, açıklama 5.
> string.h'deki memcpy de bayt bayt kopyalama yapar.

? klasik
Aşağıdaki dizi tanımlarının her birinden sonra dizinin içeriğini yazınız: (a) int a[5] = {1, 2, 3}; (b) int b[] = {7, 7}; (c) int c[4] = {0}; (d) int d[3]; (yerel)
= (a) 1 2 3 0 0 (b) 2 elemanlı: 7 7 (c) 0 0 0 0 (d) ilk değer verilmediğinden çöp (belirsiz) değerler. Puanlama: her şık 2,5.
> Yerel dizilere ilk değer verilmezse içerik belirsizdir; global ve static diziler 0 ile başlar.

## orta

? coktan
`int f[5] = {1, 2, 3, 4, 5}; for (int i = 0; i < 5 / 2; i++) { int t = f[i]; f[i] = f[4 - i]; f[4 - i] = t; }` sonrasında dizi nedir?
* 5 4 3 2 1
- 1 2 3 4 5
- 5 2 3 4 1
- 2 1 4 3 5
- 5 4 3 4 5
> İlk iki eleman sondaki iki elemanla takas edilir; ortadaki 3 yerinde kalır.

? coktan
`int g[5] = {10, 20, 30, 40, 50}; for (int i = 1; i < 5; i++) g[i] += g[i - 1];` sonrasında dizi nedir?
- 10 30 50 70 90
* 10 30 60 100 150
- 10 20 30 40 50
- 30 50 70 90 50
- 10 30 60 90 120
> Her eleman kendisiyle önceki elemanların toplamı olur (önek toplamı).

? coktan
`int h[5] = {10, 20, 30, 40, 50}; for (int i = 4; i > 0; i--) h[i] = h[i - 1];` sonrasında dizi nedir?
- 10 10 10 10 10
- 20 30 40 50 50
* 10 10 20 30 40
- 0 10 20 30 40
- 50 10 20 30 40
> Sondan başa doğru her eleman bir sağa kayar; h[0] olduğu gibi kalır.

? coktan
{5, 1, 4, 2, 8} dizisine kabarcık sıralamanın yalnızca ilk geçişi uygulanırsa dizi ne olur?
- 1 2 4 5 8
- 1 5 4 2 8
- 1 4 5 2 8
* 1 4 2 5 8
- 5 1 4 2 8
> (5,1) takas, (5,4) takas, (5,2) takas, (5,8) takas yok.

? coktan
8 elemanlı sıralı {1, 3, 5, 7, 9, 11, 13, 15} dizisinde ikili aramayla 11 aranıyor (mid = (lo + hi) / 2). Kaçıncı adımda bulunur?
- 1
- 3
- 4
- 6
* 2
> 1. adım: mid = 3, a[3] = 7 < 11 ⇒ lo = 4. 2. adım: mid = 5, a[5] = 11 bulundu.

? coktan
Aşağıdaki fonksiyon çağrıldıktan sonra main'deki m dizisi nasıl olur?
```c
void sifirla(int a[], int n) { for (int i = 0; i < n; i++) a[i] = 0; }
// main: int m[4] = {3, 1, 4, 1}; sifirla(m, 2);
```
* 0 0 4 1
- 3 1 4 1
- 0 0 0 0
- 3 1 0 0
- 0 1 4 1
> Dizi adresiyle gönderilir; fonksiyon ilk iki elemanı sıfırlar ve değişiklik main'e yansır.

? dy
Bir dizi fonksiyona gönderildiğinde dizinin tüm elemanlarının bir kopyası oluşturulur.
= yanlış
> Dizinin adresi gönderilir; fonksiyon aynı elemanlar üzerinde çalışır.

? dy
İkili arama yalnızca sıralı dizilerde doğru çalışır.
= doğru
> Ortadaki elemana göre yarıyı eleme mantığı sıralamaya dayanır.

? klasik
Bir diziyi yerinde (ek dizi kullanmadan) ters çeviren `void tersCevir(int a[], int n)` fonksiyonunu yazınız. Döngü n/2 yerine n'e kadar giderse ne olacağını açıklayınız.
=
```c
void tersCevir(int a[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int t = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = t;
    }
}
```
n'e kadar gidilirse ilk yarıda yapılan takaslar ikinci yarıda geri alınır ve dizi eski hâline döner. Puanlama: fonksiyon 6, açıklama 4.
> Her takas iki elemanı yerleştirdiği için n/2 takas yeterlidir.

? klasik
Kabarcık sıralama fonksiyonunu yazınız ve {64, 34, 25, 12, 22, 11, 90} dizisinin sıralanmış hâlini veriniz. Bir geçişte hiç takas olmazsa algoritmanın erken bitirilebileceğini kodla gösteriniz.
=
```c
void kabarcik(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int takas = 0;
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                takas = 1;
            }
        if (!takas)
            break;
    }
}
```
Sonuç: 11 12 22 25 34 64 90. Puanlama: temel algoritma 5, erken çıkış 3, sonuç 2.
> Zaten sıralı bir dizide erken çıkışlı sürüm tek geçişte biter.

? klasik
Seçmeli sıralama algoritmasını yazınız ve {29, 10, 14, 37, 13} dizisinin her adımdan sonraki hâlini gösteriniz.
=
```c
for (int i = 0; i < n - 1; i++) {
    int mi = i;
    for (int j = i + 1; j < n; j++)
        if (a[j] < a[mi])
            mi = j;
    takas(a[i], a[mi]);
}
```
Adımlar: {10, 29, 14, 37, 13} → {10, 13, 14, 37, 29} → {10, 13, 14, 37, 29} → {10, 13, 14, 29, 37}. Puanlama: algoritma 5, adımlar 4, sonuç 1.
> Seçmeli sıralama en fazla n − 1 takas yapar.

? klasik
Sıralı bir dizide ikili arama yapan fonksiyonu yazınız. 1000 elemanlı bir dizide en fazla kaç karşılaştırma gerektiğini ve doğrusal aramayla karşılaştırmasını açıklayınız.
=
```c
int ikili(int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x)
            return mid;
        if (a[mid] < x)
            lo = mid + 1;
        else
            hi = mid - 1;
    }
    return -1;
}
```
Her adımda arama aralığı yarıya iner: 2¹⁰ = 1024 ≥ 1000 olduğundan en fazla yaklaşık 10 karşılaştırma. Doğrusal aramada en kötü 1000 karşılaştırma gerekir. Puanlama: fonksiyon 6, adım sayısı 2, karşılaştırma 2.
> Dizi bir kez sıralanıp çok kez aranacaksa ikili arama büyük kazanç sağlar.

? klasik
0–9 arasında 8 not içeren {3, 5, 3, 9, 5, 3, 1, 9} dizisinde her notun kaç kez geçtiğini bir frekans dizisiyle bulan kodu yazınız ve sıfırdan farklı frekansları veriniz.
=
```c
int frek[10] = {0};
for (int i = 0; i < 8; i++)
    frek[not [i]]++;
for (int k = 0; k < 10; k++)
    if (frek[k])
        printf("%d: %d\n", k, frek[k]);
```
Sonuç: 1:1, 3:3, 5:2, 9:2. Puanlama: frekans dizisi 3, sayma döngüsü 4, sonuç 3.
> Değerin kendisini indis olarak kullanmak, sayma işlemini tek geçişte yapar.

? klasik
Bir diziyi bir adım sola döndüren (ilk eleman sona geçen) kodu yazınız. {1, 2, 3, 4, 5} için sonucu veriniz.
=
```c
int t = a[0];
for (int i = 0; i < n - 1; i++)
    a[i] = a[i + 1];
a[n - 1] = t;
```
Sonuç: 2 3 4 5 1. Puanlama: geçici değişken 3, kaydırma 4, sonuç 3.
> İlk eleman kaybolmasın diye önce geçici değişkene alınır.

## zor

? coktan
`int k[5] = {10, 20, 30, 40, 50}; for (int i = 1; i < 5; i++) k[i] = k[i - 1];` sonrasında dizi nedir?
- 10 10 20 30 40
* 10 10 10 10 10
- 20 30 40 50 50
- 10 20 30 40 50
- 0 10 20 30 40
> Baştan sona kaydırıldığı için her eleman bir önceki (zaten 10 olmuş) elemanı alır.

? coktan
`int z[5] = {2, 4, 6, 8, 10};` için `z[z[0]]` ifadesinin değeri nedir?
- 2
- 4
* 6
- 8
- Tanımsız
> z[0] = 2, z[2] = 6.

? coktan
`int y[6] = {1, 2, 2, 3, 3, 3}; int u = 1; for (int i = 1; i < 6; i++) if (y[i] != y[i - 1]) u++;` sonrasında u neyi gösterir ve kaçtır?
- Toplam eleman sayısı, 6
- En sık geçen değer, 3
- Tekrar sayısı, 3
* Sıralı dizideki farklı değer sayısı, 3
- Değerlerin toplamı, 14
> Sıralı dizide değer değiştiğinde sayaç artar: 1, 2, 3 ⇒ 3 farklı değer.

? coktan
`int a[5] = {1, 2, 3, 4, 5}; for (int i = 0; i <= 5; i++) printf("%d ", a[i]);` için doğru ifade hangisidir?
- Çıktı 1 2 3 4 5'tir
- Derleme hatası oluşur
- Çıktı 1 2 3 4 5 0'dır
- Program her zaman çöker
* Son turda a[5] okunur; bu sınır dışı erişimdir ve tanımsız davranıştır
> i <= 5 koşulu dizinin sonundan bir fazla eleman okur; değer öngörülemez.

? coktan
n elemanlı bir dizide kabarcık sıralama (erken çıkışsız) toplam kaç karşılaştırma yapar?
* n(n − 1)/2
- n
- n − 1
- n²
- log₂n
> (n − 1) + (n − 2) + … + 1 = n(n − 1)/2. {{neden: Her geçişteki karşılaştırma sayılarını ardışık toplam formülüyle topla}}

? coktan
Bir fonksiyonda `void f(int a[]) { printf("%zu", sizeof(a)); }` yazılırsa 64 bit bir sistemde ne yazdırılır (main'de 10 elemanlı int dizisi gönderildiğinde)?
- 40
* 8
- 10
- 4
- 80
> Parametre olarak a aslında bir işaretçidir; sizeof işaretçinin boyutunu (8 bayt) verir.

? dy
`void f(int x)` fonksiyonuna `f(a[0])` biçiminde dizinin bir elemanı gönderilip fonksiyon içinde x değiştirilirse a[0] de değişir.
= yanlış
> Tek bir eleman değer ile gönderilir; yalnızca kopyası değişir.

? klasik
Bir dizideki ikinci en büyük (farklı) elemanı tek geçişte bulan kodu yazınız. {12, 35, 1, 10, 34, 1} ve {7, 7, 7} için sonuçları açıklayınız.
=
```c
int b1 = INT_MIN, b2 = INT_MIN;
for (int i = 0; i < n; i++) {
    if (a[i] > b1) {
        b2 = b1;
        b1 = a[i];
    } else if (a[i] > b2 && a[i] != b1)
        b2 = a[i];
}
```
{12, 35, 1, 10, 34, 1}: b1 = 35, b2 = 34. {7, 7, 7}: b2 değişmez (INT_MIN) ⇒ ikinci en büyük yoktur. Puanlama: iki değişkenin güncellenmesi 5, eşitlik durumu 2, örnekler 3.
> Sıralamak O(n log n), tek geçiş O(n) zamanda çalışır.

? klasik
İki sıralı diziyi (ör. {1, 4, 7} ve {2, 3, 8, 9}) tek bir sıralı dizide birleştiren kodu yazınız ve sonucu veriniz.
=
```c
int i = 0, j = 0, k = 0;
while (i < n && j < m)
    c[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
while (i < n)
    c[k++] = a[i++];
while (j < m)
    c[k++] = b[j++];
```
Sonuç: 1 2 3 4 7 8 9. Puanlama: ana döngü 5, kalanların kopyalanması 3, sonuç 2.
> Bu işlem birleştirme sıralamasının (merge sort) temel adımıdır.

? klasik
Bir dizideki tekrar eden elemanları silip benzersiz elemanları dizinin başında toplayan ve yeni eleman sayısını döndüren fonksiyonu yazınız (dizi sıralı). {1, 2, 2, 3, 3, 3, 5} için sonucu veriniz.
=
```c
int tekil(int a[], int n) {
    if (n == 0)
        return 0;
    int k = 1;
    for (int i = 1; i < n; i++)
        if (a[i] != a[k - 1])
            a[k++] = a[i];
    return k;
}
```
Sonuç: dizinin başı 1 2 3 5, dönüş 4. Puanlama: fonksiyon 6, boş dizi kontrolü 1, sonuç 3.
> Sıralı dizide tekrarlar yan yanadır; yalnızca son eklenenle karşılaştırmak yeterlidir.

? klasik
Bir diziyi k adım sağa döndüren (sondaki k eleman başa geçen) bir yöntem yazınız. Ters çevirme kullanarak bunu ek dizi olmadan yapan "üç ters çevirme" yöntemini {1, 2, 3, 4, 5, 6, 7} ve k = 3 için gösteriniz.
= Yöntem: tüm diziyi ters çevir, sonra ilk k elemanı ve kalan n − k elemanı ayrı ayrı ters çevir. Tümü: {7, 6, 5, 4, 3, 2, 1}; ilk 3: {5, 6, 7, 4, 3, 2, 1}; son 4: {5, 6, 7, 1, 2, 3, 4}. Puanlama: yöntem 4, adımlar 4, sonuç 2.
> k > n ise önce k = k % n alınmalıdır.

? klasik
Aşağıdaki programın çıktısını bulunuz ve her adımı açıklayınız.
```c
int a[6] = {3, 1, 4, 1, 5, 9};
int s = 0;
for (int i = 0; i < 6; i++)
    if (a[i] % 2 == 1) s += a[i];
    else a[i] = 0;
for (int i = 0; i < 6; i++) printf("%d ", a[i]);
printf("| %d\n", s);
```
= Tek elemanlar (3, 1, 1, 5, 9) toplanır: s = 19. Çift eleman (4) 0 yapılır. Çıktı: 3 1 0 1 5 9 | 19. Puanlama: dizi 5, toplam 5.
> Tek bir döngüde hem okuma hem değiştirme yapılabilir.

? klasik
Bir sınıftaki 30 öğrencinin notlarının harf dağılımını (AA ≥ 85, BB ≥ 70, CC ≥ 50, FF < 50) bir sayaç dizisiyle bulan ve her harfin yanına sayısı kadar yıldız basan (histogram) programın ana bölümünü yazınız.
=
```c
char *harf[4] = {"AA", "BB", "CC", "FF"};
int say[4] = {0};
for (int i = 0; i < 30; i++) {
    int k = notlar[i] >= 85 ? 0 : notlar[i] >= 70 ? 1 : notlar[i] >= 50 ? 2 : 3;
    say[k]++;
}
for (int k = 0; k < 4; k++) {
    printf("%s: ", harf[k]);
    for (int j = 0; j < say[k]; j++)
        printf("*");
    printf("\n");
}
```
Puanlama: sayaç dizisi 3, sınıflandırma 3, histogram 4.
> Dizi indisleri kategorileri temsil ettiğinde sayma işlemi basitleşir.

? klasik
Seçmeli sıralama ile kabarcık sıralamayı karşılaştırma sayısı, takas sayısı ve zaten sıralı bir dizideki davranış açısından karşılaştırınız.
= İkisi de en kötü durumda yaklaşık n(n − 1)/2 karşılaştırma yapar. Takas: seçmeli sıralama en fazla n − 1 takas yapar; kabarcık sıralama en kötü durumda n(n − 1)/2 takas yapabilir. Sıralı dizide erken çıkışlı kabarcık sıralama tek geçişte (n − 1 karşılaştırma) biter; seçmeli sıralama yine tüm karşılaştırmaları yapar. Puanlama: karşılaştırma 3, takas 4, sıralı dizi 3.
> Takas maliyetli olduğunda seçmeli, dizi neredeyse sıralıysa kabarcık sıralama avantajlıdır.

## orta

? klasik
Aşağıdaki iki döngüden sonra {10, 20, 30, 40, 50} dizisinin son hâlini ayrı ayrı bulunuz ve neden farklı olduklarını açıklayınız.
```c
for (int i = 4; i > 0; i--) a[i] = a[i - 1];   /* (1) */
for (int i = 1; i < 5; i++) b[i] = b[i - 1];   /* (2) */
```
= (1) 10 10 20 30 40 — sondan başa gidildiği için her eleman, henüz değişmemiş solundaki değeri alır (sağa kaydırma). (2) 10 10 10 10 10 — baştan sona gidildiğinde b[1] = 10 olur, b[2] bu yeni 10'u alır ve aynı değer tüm diziye yayılır. Puanlama: (1) 3, (2) 3, açıklama 4.
> Sağa kaydırmada döngü sondan, sola kaydırmada baştan başlamalıdır.
