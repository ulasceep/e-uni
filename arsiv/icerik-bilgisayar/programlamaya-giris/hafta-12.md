# 12. Hafta: Dinamik Bellek Yönetimi

## kolay

? coktan
Çalışma zamanında bellek ayırmak için kullanılan standart fonksiyon hangisidir?
- alloc
* malloc
- new
- create
- reserve
> malloc, stdlib.h içinde bildirilir ve istenen bayt kadar bellek ayırır.

? coktan
malloc ile ayrılan bellek işi bitince hangi fonksiyonla serbest bırakılır?
- delete
- release
* free
- clear
- dispose
> Her malloc/calloc/realloc karşılığında bir free yapılmalıdır.

? coktan
10 tam sayılık dinamik dizi ayırmanın doğru yolu hangisidir?
- int *p = malloc(10);
* int *p = malloc(10 * sizeof(int));
- int p[10] = malloc();
- int *p = malloc(sizeof(10));
- int *p = free(10);
> malloc bayt sayısı ister; eleman sayısı × eleman boyutu verilmelidir.

? coktan
malloc yeterli bellek bulamazsa ne döndürür?
- 0 boyutlu blok
* NULL
- -1
- Programı sonlandırır
- Rastgele bir adres
> Dönüş değeri her zaman NULL için kontrol edilmelidir.

? coktan
calloc un malloc tan farkı nedir?
- Daha hızlıdır
* Ayırdığı belleği sıfırlarla doldurur ve eleman sayısı ile boyutu ayrı parametre olarak alır
- Belleği otomatik serbest bırakır
- Sadece char için kullanılır
- Yığında (stack) bellek ayırır
> calloc(n, boyut) n × boyut bayt ayırır ve sıfırlar.

? dy
malloc ile ayrılan bellek fonksiyon bittiğinde otomatik olarak serbest bırakılır.
= yanlış
> Heap bellek açıkça free edilene kadar (veya program bitene kadar) ayrılmış kalır.

? dy
Ayrılan belleğin serbest bırakılmamasına bellek sızıntısı (memory leak) denir.
= doğru
> Uzun çalışan programlarda sızıntılar belleği tüketebilir.

? klasik
Kullanıcıdan n alıp n elemanlı bir diziyi dinamik olarak ayıran, elemanları okuyup toplamını yazdıran ve belleği serbest bırakan programı yazınız.
= int n; scanf("%d", &n); int *a = malloc(n * sizeof(int)); if (a == NULL) { printf("Bellek yok"); return 1; } long t = 0; for (int i = 0; i < n; i++) { scanf("%d", &a[i]); t += a[i]; } printf("%ld", t); free(a);. Puanlama: doğru malloc (3), NULL kontrolü (2), okuma ve toplam (3), free (2).
> free(a) dan sonra a = NULL yapmak sarkan işaretçi hatalarını önler.

## orta

? coktan
realloc ne işe yarar?
- Belleği serbest bırakır
* Daha önce ayrılmış bir bloğun boyutunu değiştirir (gerekirse yeni yere taşıyıp içeriği kopyalar)
- Belleği sıfırlar
- İki bloğu birleştirir
- Yığından bellek ayırır
> realloc yeni adres döndürebilir; eski işaretçi artık geçersiz olabilir.

? coktan
Aşağıdaki kodda hata nedir?
```c
int *p = malloc(5 * sizeof(int));
free(p);
p[0] = 10;
```
- malloc yanlış çağrılmıştır
* Serbest bırakılmış bellek kullanılmıştır (use-after-free)
- free iki kez çağrılmalıydı
- p[0] geçersiz indekstir
- Hata yoktur
> free sonrası p sarkan işaretçidir; erişim tanımsız davranıştır.

? coktan
Aşağıdaki kullanımın riski nedir?
```c
p = realloc(p, yeniBoyut);
```
- Hiçbir risk yoktur
* realloc başarısız olup NULL dönerse eski bloğun adresi kaybolur ve bellek sızar
- realloc her zaman eski bloğu siler
- p nin tipi değişir
- Bellek iki katına çıkar
> Doğrusu: int *t = realloc(p, yeni); if (t) p = t; else hata işle.

? coktan
Aşağıdaki fonksiyonda bellek sızıntısı nerede oluşur?
```c
void f(int n) {
    int *a = malloc(n * sizeof(int));
    if (n > 100) return;
    /* ... */
    free(a);
}
```
- malloc satırında
* n > 100 olduğunda free yapılmadan fonksiyondan çıkılır
- free satırında
- Fonksiyon sonunda her zaman
- Sızıntı yoktur
> Erken dönüş yollarında da belleğin serbest bırakılması gerekir.

? coktan
Yığın (stack) ve heap bellek için hangisi doğrudur?
- Yerel değişkenler heap te tutulur
* Yerel değişkenler yığında otomatik yönetilir; malloc ile ayrılan bellek heap tedir ve elle yönetilir
- Heap her zaman yığından küçüktür
- Yığındaki bellek free ile serbest bırakılır
- malloc yığından bellek ayırır
> Yığın fonksiyon çağrılarıyla birlikte büyüyüp küçülür; heap programcı denetimindedir.

? dy
`free(NULL);` çağrısı güvenlidir ve hiçbir şey yapmaz.
= doğru
> C standardı NULL için free in etkisiz olduğunu belirtir.

? dy
Aynı bloğu iki kez free etmek (double free) zararsızdır.
= yanlış
> Double free tanımsız davranıştır ve heap yapısını bozabilir; güvenlik açıklarına yol açabilir.

? klasik
Kullanıcı -1 girene kadar sayı okuyup bunları kapasitesi gerektiğinde iki katına çıkan dinamik bir dizide saklayan programın ana kısmını yazınız. realloc u güvenli kullanınız.
= int kap = 4, n = 0, x; int *a = malloc(kap * sizeof(int)); if (!a) return 1; while (scanf("%d", &x) == 1 && x != -1) { if (n == kap) { int *t = realloc(a, 2 * kap * sizeof(int)); if (!t) { free(a); return 1; } a = t; kap *= 2; } a[n++] = x; } … free(a);. Puanlama: başlangıç ayırma ve kontrol (2), dolulukta büyütme (3), realloc un geçici işaretçiyle güvenli kullanımı (3), sonda free (2).
> Kapasitenin iki katına çıkarılması eklemelerin amortize O(1) olmasını sağlar.

## zor

? coktan
n satır ve m sütunlu iki boyutlu dinamik bir matris için doğru ayırma hangisidir?
- int **m = malloc(n * m);
* int **mat = malloc(n * sizeof(int *)); her satır için mat[i] = malloc(m * sizeof(int));
- int mat[n][m] = malloc(n * m);
- int *mat = malloc(n);
- int **mat = calloc(n);
> Satır işaretçileri dizisi ve her satır için ayrı blok ayrılır; free ters sırayla yapılır.

? coktan
Önceki sorudaki matris doğru biçimde nasıl serbest bırakılır?
- free(mat);
* Önce her satır için free(mat[i]), sonra free(mat)
- Önce free(mat), sonra her satır
- free(mat[0]);
- Serbest bırakmaya gerek yoktur
> Önce mat serbest bırakılırsa satır adreslerine erişim kaybolur ve satırlar sızar.

? coktan
Aşağıdaki kodun sorunu nedir?
```c
char *kopya(const char *s) {
    char *t = malloc(strlen(s));
    strcpy(t, s);
    return t;
}
```
- strcpy yanlış kullanılmıştır
* '\0' için yer ayrılmamıştır; strlen(s) + 1 bayt gerekir
- malloc dönüşü char * a çevrilmelidir
- const kaldırılmalıdır
- Sorun yoktur
> Tek baytlık taşma (off-by-one) heap bozulmasına yol açar.

? coktan
Aşağıdaki kod kaç baytlık bellek sızdırır? (int 4 bayt)
```c
int *p = malloc(10 * sizeof(int));
p = malloc(20 * sizeof(int));
free(p);
```
- 0
* 40
- 80
- 120
- 20
> İlk blok (40 bayt) adresi kaybedildiği için serbest bırakılamaz.

? coktan
Bellek hatalarını (sızıntı, use-after-free, taşma) tespit etmek için yaygın kullanılan araç hangisidir?
- gcc -O3
* Valgrind veya AddressSanitizer (-fsanitize=address)
- printf
- make
- gdb nin print komutu tek başına
> Bu araçlar çalışma zamanında bellek erişimlerini izler.

? dy
`int *p = malloc(n * sizeof *p);` yazımı, p nin tipi değişse bile doğru boyutu hesapladığı için önerilir.
= doğru
> sizeof *p, p nin gösterdiği tipin boyutudur; tip adını tekrar yazmaya gerek kalmaz.

? dy
C de malloc un dönüş değerini `(int *)` ile dönüştürmek zorunludur.
= yanlış
> C de void * örtük olarak diğer işaretçi tiplerine dönüşür; C++ ta ise dönüşüm zorunludur.

? klasik
Bir string i tersine çevrilmiş yeni bir kopya olarak dinamik bellekte döndüren `char *tersKopya(const char *s)` fonksiyonunu yazınız. Belleğin kimin sorumluluğunda olduğunu açıklayınız.
= char *tersKopya(const char *s) { size_t n = strlen(s); char *t = malloc(n + 1); if (!t) return NULL; for (size_t i = 0; i < n; i++) t[i] = s[n - 1 - i]; t[n] = '\0'; return t; } Fonksiyon heap te bellek ayırdığı için dönen string i serbest bırakmak çağıranın sorumluluğundadır: char *r = tersKopya("abc"); … free(r);. Puanlama: n + 1 bayt ayırma (3), NULL kontrolü (1), doğru ters kopyalama ve sonlandırıcı (4), sahiplik açıklaması (2).
> Bu sorumluluk fonksiyonun belgelendirmesinde açıkça belirtilmelidir.
