# 2. Hafta: Diziler ve Soyut Veri Tipleri

## kolay

? coktan
Soyut veri tipi (ADT) neyi tanımlar?
- Verinin bellekteki adresini
- Yalnızca bir C struct'ını
- Programlama dilinin sözdizimini
* Veriyi ve üzerinde yapılabilecek işlemleri, nasıl gerçekleştirildiğinden bağımsız olarak
- Derleyicinin çalışma şeklini
> ADT "ne" yapıldığını, veri yapısı "nasıl" yapıldığını belirler.

? coktan
n elemanlı bir dizide i'nci elemana erişmenin karmaşıklığı nedir?
- O(log n)
- O(n)
- O(i)
- O(n²)
* O(1)
> Adres = başlangıç + i · elemanBoyutu.

? coktan
n elemanlı bir dizinin başına yeni eleman eklemenin karmaşıklığı nedir?
* O(n)
- O(1)
- O(log n)
- O(n²)
- O(n log n)
> Tüm elemanlar bir sağa kaydırılmalıdır.

? coktan
C'de dinamik olarak ayrılan belleği geri veren fonksiyon hangisidir?
- delete
* free
- malloc
- release
- dispose
> malloc/calloc/realloc ile alınan bellek free ile geri verilir.

? coktan
malloc ile calloc arasındaki fark nedir?
- malloc daha fazla bellek ayırır
- calloc yalnızca char için kullanılır
* calloc ayırdığı belleği sıfırlar, malloc sıfırlamaz
- malloc hata vermez
- Fark yoktur
> malloc'un ayırdığı bellek çöp değer içerir.

? coktan
malloc bellek ayıramazsa ne döndürür?
- 0 boyutlu dizi
- -1
- Program otomatik sonlanır
* NULL
- Rastgele adres
> Dönüş değeri her zaman NULL'a karşı kontrol edilmelidir.

? dy
Dizinin elemanları bellekte ardışık olarak tutulur.
= doğru
> Bu sayede indisle O(1) erişim mümkündür.

? dy
Aynı soyut veri tipi yalnızca tek bir veri yapısıyla gerçeklenebilir.
= yanlış
> Örneğin yığın hem dizi hem bağlı listeyle gerçeklenebilir.

? klasik
Soyut veri tipi (ADT) ile veri yapısı arasındaki farkı açıklayınız; yığın (stack) ADT'si için işlemleri ve iki farklı gerçekleme yolunu yazınız.
= ADT, verinin ve işlemlerin mantıksal tanımıdır (ne yapılır); veri yapısı bu tanımın bellekte somut gerçeklemesidir (nasıl yapılır). Yığın ADT işlemleri: push, pop, peek (top), bos_mu. Gerçeklemeler: dizi + tepe indisi; bağlı liste (başa ekle/baştan sil). Puanlama: fark 4, işlemler 3, iki gerçekleme 3.
> Kullanıcı yalnızca arayüzü bilir; içyapı değişse de kod değişmez.

? klasik
Dizide (a) i'nci elemana erişim, (b) sona ekleme (yer varken), (c) başa ekleme, (d) ortadan silme, (e) sıralı dizide arama işlemlerinin karmaşıklıklarını gerekçeleriyle yazınız.
= (a) O(1): adres hesaplanır. (b) O(1): kaydırma yok. (c) O(n): tüm elemanlar sağa kaydırılır. (d) O(n): sonraki elemanlar sola kaydırılır. (e) O(log n): ikili arama. Puanlama: her şık 2.
> Kaydırma gerektiren işlemler doğrusal maliyetlidir.

? klasik
n elemanlı bir diziye k konumuna x elemanını ekleyen fonksiyonu C ile yazınız. {10, 20, 30, 40, 50} dizisine k = 2, x = 25 için sonucu veriniz.
=
```c
void ekle(int a[], int *n, int k, int x) {
    for (int i = *n; i > k; i--)
        a[i] = a[i - 1];
    a[k] = x;
    (*n)++;
}
```
Sonuç: {10, 20, 25, 30, 40, 50}, n = 6. Puanlama: sondan kaydırma 4, atama 2, n güncelleme 2, sonuç 2.
> Dizide en az n + 1 elemanlık yer olmalıdır.

? klasik
k konumundaki elemanı silen fonksiyonu C ile yazınız. {10, 20, 25, 30, 40, 50} dizisinden k = 0 silinince sonucu veriniz.
=
```c
void sil(int a[], int *n, int k) {
    for (int i = k; i < *n - 1; i++)
        a[i] = a[i + 1];
    (*n)--;
}
```
Sonuç: {20, 25, 30, 40, 50}, n = 5. Puanlama: baştan kaydırma 4, n güncelleme 3, sonuç 3.
> Silmede kaydırma soldan sağa yapılır.

? klasik
malloc ile n elemanlık bir int dizisi ayırıp 1'den n'e kadar sayılarla dolduran, toplamını yazdıran ve belleği geri veren C programını yazınız; NULL kontrolünü unutmayınız.
=
```c
int *a = malloc(n * sizeof(int));
if (a == NULL) {
    printf("Bellek yok\n");
    return 1;
}
for (int i = 0; i < n; i++)
    a[i] = i + 1;
long s = 0;
for (int i = 0; i < n; i++)
    s += a[i];
printf("%ld\n", s);
free(a);
```
Puanlama: malloc ve sizeof 3, NULL kontrolü 2, doldurma/toplam 3, free 2.
> sizeof(int) kullanmak programı farklı sistemlere taşınabilir kılar.

? klasik
Bellek sızıntısı (memory leak) nedir? Bir örnek kod parçasıyla gösterip nasıl önleneceğini açıklayınız.
= Dinamik olarak ayrılan belleğin free edilmeden adresinin kaybedilmesidir; program çalıştıkça kullanılamayan bellek birikir. Örnek:
```c
for (i = 0; i < 1000; i++) {
    int *p = malloc(100 * sizeof(int));
}
```
— her turda yeni bellek alınır, hiçbiri geri verilmez. Önleme: işi biten bellek free edilmeli; işaretçi üzerine yazılmadan önce eski bellek serbest bırakılmalı; valgrind gibi araçlarla kontrol edilmelidir. Puanlama: tanım 3, örnek 4, önleme 3.
> Uzun süre çalışan programlarda (sunucular) sızıntı sonunda belleği tüketir.

## orta

? coktan
Kapasitesi 1'den başlayıp her dolduğunda iki katına çıkarılan dinamik diziye 1000 eleman eklenirse toplam kaç eleman kopyalaması yapılır?
- 1000
- 2000
- 500500
- 10
* 1023
> 1 + 2 + 4 + … + 512 = 1023. {{neden: Kapasite her ikiye katlandığında yapılan kopyalamaları topla}}

? coktan
Dinamik dizide kapasiteyi her dolduğunda iki katına çıkarmanın sona ekleme için amortize karmaşıklığı nedir?
* O(1)
- O(log n)
- O(n)
- O(n log n)
- O(n²)
> n ekleme için toplam kopyalama < 2n.

? coktan
Kapasite her dolduğunda yalnızca 10 artırılırsa (başlangıç 10), n ekleme için toplam kopyalama hangi mertebededir?
- O(n)
* O(n²)
- O(n log n)
- O(log n)
- O(1)
> 10 + 20 + 30 + … ≈ n²/20 ⇒ O(n²). {{neden: Sabit artışlı her genişlemedeki kopyalamaları aritmetik seriyle topla ¦ Sabit çarpanı atıp baskın terimi yaz}}

? coktan
`int *p = calloc(3, sizeof(int));` sonrasında p[1] nedir?
- Çöp değer
- 3
* 0
- NULL
- 1
> calloc belleği sıfırlar.

? coktan
Aşağıdaki realloc kullanımının riski nedir? `a = realloc(a, yeniBoyut);`
- Hiçbir risk yoktur
- realloc veriyi her zaman siler
- realloc yalnızca küçültme yapar
* realloc başarısız olursa NULL döner ve eski belleğin adresi kaybolur (sızıntı)
- Derleme hatası verir
> Sonuç önce geçici bir işaretçiye alınıp kontrol edilmelidir.

? coktan
Hangi işlem dizide O(1), bağlı listede O(n) maliyetlidir?
- Başa ekleme
- Baştan silme
- Sona ekleme (kuyruk işaretçisi varken)
- Boş olup olmadığını kontrol
* i'nci elemana erişim
> Bağlı listede i'nci elemana ulaşmak için baştan gezmek gerekir.

? dy
Dinamik dizide tek bir sona ekleme işlemi bazen O(n) sürebilir; ancak çok sayıda eklemenin ortalama maliyeti O(1)'dir.
= doğru
> Büyütme anında tüm elemanlar kopyalanır; bu maliyet sonraki eklemelere yayılır.

? dy
free edilen bir işaretçi otomatik olarak NULL olur.
= yanlış
> free işaretçinin değerini değiştirmez; işaretçi hâlâ eski adresi gösterir (dangling pointer). Gerekirse elle NULL yapılmalıdır.

? klasik
Dinamik dizi yapısını (veri, boyut, kapasite) C struct'ıyla tanımlayınız ve sona ekleme fonksiyonunu kapasiteyi iki katına çıkararak yazınız. Kapasite 4 ile başlayıp 10 eleman eklenince son kapasiteyi bulunuz.
=
```c
typedef struct {
    int *veri;
    int boyut, kapasite;
} DinamikDizi;
void sonaEkle(DinamikDizi *d, int x) {
    if (d->boyut == d->kapasite) {
        int *y = realloc(d->veri, 2 * d->kapasite * sizeof(int));
        if (!y)
            return;
        d->veri = y;
        d->kapasite *= 2;
    }
    d->veri[d->boyut++] = x;
}
```
Kapasite: 4 → 8 → 16 ⇒ 16. Puanlama: struct 2, büyütme 4, güvenli realloc 2, sonuç 2.
> Bu yapı C++ vector ve Python list'in temelidir.

? klasik
Amortize analizi açıklayınız. Kapasitesi 1'den başlayıp iki katına çıkan dinamik dizide n ekleme için toplam kopyalama sayısının 2n'den az olduğunu gösteriniz.
= Amortize analiz, bir işlem dizisinin toplam maliyetini işlem sayısına bölerek "işlem başına ortalama maliyeti" verir (tek işlemin en kötü maliyeti yerine). Kopyalamalar kapasite 1, 2, 4, …, 2ᵏ olduğunda yapılır (2ᵏ < n): toplam 1 + 2 + … + 2ᵏ = 2ᵏ⁺¹ − 1 < 2n. n ekleme + < 2n kopyalama ⇒ toplam O(n) ⇒ ekleme başına amortize O(1). Puanlama: tanım 3, geometrik seri 5, sonuç 2. {{neden: Genişleme kopyalamalarını geometrik seriyle toplayıp eklemelerle birleştir ¦ Sabit çarpanları atarak toplam maliyeti belirle ¦ Toplam maliyeti ekleme sayısı n ile böl}}
> Olasılık kullanılmaz; garanti edilen bir ortalamadır.

? klasik
Kapasiteyi iki katına çıkarmak ile sabit miktar (ör. +10) artırmayı 100 ve 1000 ekleme için toplam kopyalama sayısı bakımından karşılaştırınız (iki katında başlangıç 1, sabitte başlangıç 10).
= İki katı: 100 ekleme → 1 + 2 + … + 64 = 127; 1000 ekleme → 1023. Sabit +10: 100 ekleme → 10 + 20 + … + 90 = 450; 1000 ekleme → 10 + 20 + … + 990 = 49 500. İki katına çıkarma O(n), sabit artış O(n²) toplam maliyet verir. Puanlama: dört sayı 2'şer, sonuç 2. {{neden: İkinin kuvvetlerindeki kopyalamaları geometrik seriyle topla ¦ Sabit artışlı kopyalamaları aritmetik seriyle topla ¦ Aynı aritmetik seri toplamını daha büyük boyut için uygula}}
> Bu fark, büyük veride performansı belirler.

? klasik
Sıralı bir diziye, sıralamayı bozmadan yeni bir eleman ekleyen fonksiyonu yazınız. {10, 20, 30, 40} dizisine 25 eklenince sonucu ve fonksiyonun karmaşıklığını veriniz.
=
```c
void sirali_ekle(int a[], int *n, int x) {
    int i = *n - 1;
    while (i >= 0 && a[i] > x) {
        a[i + 1] = a[i];
        i--;
    }
    a[i + 1] = x;
    (*n)++;
}
```
Sonuç: {10, 20, 25, 30, 40}. Karmaşıklık O(n) (en kötü durumda tüm elemanlar kayar). Puanlama: döngü 5, yerleştirme 2, sonuç 1, karmaşıklık 2.
> Bu, eklemeli sıralamanın (insertion sort) temel adımıdır.

? klasik
Bir dizideki tüm x değerlerini silen fonksiyonu O(n) zamanda, ek dizi kullanmadan yazınız. {3, 1, 3, 2, 3} dizisinden 3'ler silinince sonucu veriniz.
=
```c
int hepsini_sil(int a[], int n, int x) {
    int k = 0;
    for (int i = 0; i < n; i++)
        if (a[i] != x)
            a[k++] = a[i];
    return k;
}
```
Sonuç: {1, 2}, yeni boyut 2. Her x için ayrı sil() çağırmak O(n²) olurdu. Puanlama: iki indis yöntemi 5, dönüş değeri 2, sonuç 1, karmaşıklık yorumu 2.
> Okuma ve yazma indisleri ayrı tutulur.

? klasik
Statik dizi ile dinamik diziyi boyut, bellek yeri (yığın/stack ve heap), ömür ve esneklik açısından karşılaştırınız.
= Statik (int a[100]): boyut derleme zamanında sabit; yerelse yığında (stack) tutulur; fonksiyon bitince yok olur; büyütülemez, büyük boyutlar yığını taşırabilir. Dinamik (malloc): boyut çalışma zamanında belirlenir; heap'te tutulur; free edilene kadar yaşar; realloc ile büyütülebilir ama free sorumluluğu programcıdadır. Puanlama: her ölçüt 2,5.
> Fonksiyondan dizi döndürmek gerekiyorsa dinamik bellek kullanılır.

## zor

? coktan
Aşağıdaki kodun sorunu nedir?
```c
int *f(void) {
    int a[10];
    for (int i = 0; i < 10; i++) a[i] = i;
    return a;
}
```
* Yerel dizi fonksiyon bitince yok olur; dönen adres geçersizdir
- Derlenmez
- a[9] tanımsızdır
- Döngü sınırı yanlıştır
- Sorun yoktur
> Kalıcı olması için malloc ile ayrılmalı veya diziyi çağıran sağlamalıdır.

? coktan
Kapasitesi 4 olan bir dinamik diziye 17 eleman ekleniyor (iki katına çıkarma). Son kapasite kaçtır ve kaç kez büyütme yapılmıştır?
- 17 ve 4
* 32 ve 3
- 32 ve 4
- 64 ve 4
- 20 ve 4
> 4 → 8 → 16 → 32: üç büyütme.

? coktan
Dinamik dizide eleman sayısı kapasitenin dörtte birine düştüğünde kapasiteyi yarıya indirmenin (yarıda değil) nedeni nedir?
- Bellek hızını artırmak
- Kopyalamayı tamamen önlemek
* Ekleme-silme sınırında art arda büyütme/küçültme salınımını (thrashing) önleyerek amortize O(1)'i korumak
- Dizinin sıralı kalmasını sağlamak
- C standardı bunu gerektirir
> Yarıda küçültülseydi tam sınırda ekle/sil art arda O(n) maliyet doğurabilirdi.

? coktan
`int *p = malloc(5 * sizeof(int)); free(p); p[0] = 3;` için doğru ifade hangisidir?
- p[0] = 3 güvenlidir
- Derleme hatası olur
- p otomatik NULL olduğu için çöker
* free edilmiş belleğe yazmak tanımsız davranıştır (use-after-free)
- Bellek yeniden ayrılır
> free sonrası işaretçi kullanılmamalı, gerekirse NULL yapılmalıdır.

? coktan
n elemanlı sıralı dizide ikili aramayla konum bulunup araya ekleme yapılırsa toplam karmaşıklık nedir?
- O(log n)
- O(n log n)
- O(1)
- O(log² n)
* O(n)
> Arama O(log n) olsa da kaydırma O(n) sürer.

? coktan
Bir 2B dizinin (int m[R][C]) m[i][j] elemanının adresi başlangıçtan kaç eleman sonradır?
* i · C + j
- j · R + i
- i + j
- i · R + j
- (i + 1)(j + 1)
> Satır öncelikli yerleşim.

? dy
Python list ve C++ vector yapıları, kapasite dolduğunda yeniden ayırma yapan dinamik dizilerdir.
= doğru
> Bu yüzden sona ekleme amortize O(1)'dir.

? klasik
Bir dizide döndürme (rotate) işlemini üç farklı yolla karşılaştırınız: (a) k kez bir adım kaydırma, (b) ek dizi kullanma, (c) üç ters çevirme. Her birinin zaman ve alan karmaşıklığını yazınız.
= (a) Her adım O(n) ⇒ toplam O(n · k), ek alan O(1). (b) Elemanları (i + k) % n konumuna kopyalama ⇒ O(n) zaman, O(n) ek alan. (c) Tümünü, sonra iki parçayı ters çevirme ⇒ O(n) zaman, O(1) ek alan (en iyisi). Puanlama: her yöntem 3, sonuç 1.
> Algoritma seçimi zaman ve bellek arasında bir dengedir.

? klasik
Güvenli realloc kullanımını açıklayan bir fonksiyon yazınız: diziyi yeni boyuta büyütsün, başarısız olursa eski diziyi koruyup −1 döndürsün. `a = realloc(a, n)` yazımının neden tehlikeli olduğunu açıklayınız.
=
```c
int buyut(int **a, int yeni) {
    int *t = realloc(*a, yeni * sizeof(int));
    if (t == NULL)
        return -1;
    *a = t;
    return 0;
}
```
realloc başarısız olursa NULL döner ama eski blok serbest bırakılmaz; a = realloc(…) yazılırsa a NULL olur, eski bloğun adresi kaybolur (sızıntı) ve veriye erişilemez. Puanlama: fonksiyon 5, int ** kullanımı 2, açıklama 3.
> Çağıranın işaretçisini değiştirmek için adres (`int **`) gönderilir.

? klasik
Bir dinamik diziye eklenen elemanları tutan programda kapasitenin 1, 2, 4, 8, … şeklinde arttığını varsayın. 17 eleman eklendiğinde kapasite ve toplam kopyalanan eleman sayısı nedir? Boşa ayrılmış (kullanılmayan) bellek oranı en fazla ne olabilir?
= Kapasite: 1 → 2 → 4 → 8 → 16 → 32 ⇒ 32. Kopyalama: 1 + 2 + 4 + 8 + 16 = 31. Kullanılmayan oran: kapasitenin yarısından biraz azı boş kalabilir (17/32 dolu, 15/32 boş ≈ %47); genel olarak en fazla ≈ %50. Puanlama: kapasite 3, kopyalama 4, oran 3. {{neden: Eleman sayısını aşana dek kapasiteyi ikiye katla ¦ Her genişlemeden önceki eleman sayılarını topla}}
> İki katına çıkarma zaman kazandırır ama bellekte boşluk bırakır; bu bir takastır.

? klasik
"Seyrek dizi" problemi: 1 000 000 elemanlı bir dizide yalnızca 1000 eleman sıfırdan farklıdır. Bu veriyi saklamak için daha verimli bir ADT/yapı öneriniz ve bellek kullanımını karşılaştırınız (int 4 bayt).
= Düz dizi: 10⁶ · 4 = 4 MB. Öneri: yalnızca (indis, değer) çiftlerini tutmak — sıralı çift dizisi (2 · 1000 · 4 = 8 KB, arama O(log m) ikili arama ile) veya hash tablosu (≈ 8 KB + ek yük, ortalama O(1) erişim). ADT aynıdır (i'nci elemanı oku/yaz), gerçekleme değişir. Puanlama: düz dizi maliyeti 2, öneri 4, bellek karşılaştırması 2, ADT yorumu 2.
> ADT'yi değiştirmeden gerçeklemeyi değiştirmek, kapsüllemenin gücünü gösterir.

? klasik
Bir dizideki elemanları sırasını koruyarak tekrarlardan arındıran iki yöntemi karmaşıklıklarıyla karşılaştırınız: (a) her eleman için önceki elemanlarda doğrusal arama, (b) sıralama sonrası komşu karşılaştırma (sıra bozulur), (c) hash kümesi.
= (a) Her eleman için O(n) arama ⇒ O(n²), ek alan O(1), sıra korunur. (b) O(n log n) sıralama + O(n) tarama, sıra bozulur. (c) Ortalama O(n), ek alan O(n), sıra korunur. Puanlama: her yöntem 3, sonuç 1.
> Gereksinim (sıra korunmalı mı, bellek sınırı var mı) yöntemi belirler.

? klasik
Aşağıdaki programın çıktısını bulunuz ve bellek yönetimi hatası olup olmadığını belirtiniz.
```c
int *d = malloc(4 * sizeof(int));
int cap = 4, m = 0;
for (int i = 1; i <= 10; i++) {
    if (m == cap) { cap *= 2; d = realloc(d, cap * sizeof(int)); }
    d[m++] = i * i;
}
printf("%d %d %d\n", m, cap, d[9]);
free(d);
```
= m = 10, kapasite 4 → 8 → 16, d[9] = 10² = 100 ⇒ "10 16 100". free çağrılmış; ancak realloc sonucu doğrudan d'ye atandığı için realloc başarısızlığında sızıntı riski vardır ve malloc NULL kontrolü yoktur. Puanlama: çıktı 5, hata analizi 5.
> Çalışan kod her zaman doğru kod değildir; hata yollarını da düşünün.

## kolay

? klasik
Bir dizide verilen bir x değerinin ilk geçtiği konumu bulan ve bulamazsa −1 döndüren doğrusal arama fonksiyonunu C ile yazınız; en iyi ve en kötü durum karşılaştırma sayılarını belirtiniz.
=
```c
int ara(const int a[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x)
            return i;
    return -1;
}
```
En iyi durum 1 karşılaştırma (ilk elemanda), en kötü n karşılaştırma (sonda veya yok). Puanlama: fonksiyon 6, en iyi 2, en kötü 2.
> const, fonksiyonun diziyi değiştirmeyeceğini belirtir.

## orta

? klasik
Kapasitesi 4 olan boş bir dinamik diziye (iki katına çıkarma kuralıyla) 10 eleman ekleniyor. Her büyütme anını, yeni kapasiteyi ve o anda kopyalanan eleman sayısını tablo hâlinde gösteriniz; toplam kopyalama sayısını bulunuz.
= 5. eklemede: 4 eleman kopyalanır, kapasite 8. 9. eklemede: 8 eleman kopyalanır, kapasite 16. Toplam kopyalama 4 + 8 = 12, son kapasite 16. Puanlama: büyütme anları 4, kopyalama sayıları 4, toplam 2.
> Büyütme, dizi dolu iken yeni eleman eklenmek istendiğinde yapılır.
