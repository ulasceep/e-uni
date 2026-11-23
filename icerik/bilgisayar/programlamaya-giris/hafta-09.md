# 9. Hafta: Diziler

## kolay

? coktan
`int a[5] = {1, 2, 3};` tanımından sonra a[4] ün değeri nedir?
- 3
* 0
- Belirsiz (çöp değer)
- 1
- Derleme hatası
> İlk değer listesi kısa kalırsa kalan elemanlar 0 ile doldurulur.

? coktan
10 elemanlı bir dizinin geçerli indeks aralığı nedir?
- 1 – 10
* 0 – 9
- 0 – 10
- 1 – 9
- −1 – 9
> C de indeksler 0 dan başlar.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[] = {4, 7, 1, 9};
printf("%d", a[1] + a[3]);
```
- 5
- 11
* 16
- 13
- 8
> a[1] = 7, a[3] = 9; 7 + 9 = 16.

? coktan
`int a[] = {3, 6, 9};` dizisinin eleman sayısını kodda hesaplamanın doğru yolu hangisidir?
- sizeof(a)
* sizeof(a) / sizeof(a[0])
- strlen(a)
- a.length
- sizeof(a[0])
> sizeof(a) toplam bayt sayısını verir; bir elemanın boyutuna bölünür.

? coktan
Bir dizinin tüm elemanlarını yazdırmak için en uygun yapı hangisidir?
* for döngüsü
- switch
- if-else
- do-while ile koşulsuz
- goto
> İndeks 0 dan n − 1 e kadar for döngüsüyle dolaşılır.

? dy
C dilinde dizi sınırları dışına erişim (ör. a[10] için 10 elemanlı dizi) derleyici tarafından her zaman engellenir.
= yanlış
> C sınır kontrolü yapmaz; bu tanımsız davranıştır ve bellek bozulmasına yol açabilir.

? dy
Bir dizinin tüm elemanları aynı veri tipindedir.
= doğru
> Dizi, aynı tipteki elemanların ardışık bellekte saklandığı yapıdır.

? klasik
10 elemanlı bir tam sayı dizisini kullanıcıdan okuyup elemanların toplamını, ortalamasını ve en büyük elemanını yazdıran programı yazınız.
= int a[10]; for (int i = 0; i < 10; i++) scanf("%d", &a[i]); int top = 0, enb = a[0]; for (int i = 0; i < 10; i++) { top += a[i]; if (a[i] > enb) enb = a[i]; } printf("Toplam: %d Ortalama: %.2f En buyuk: %d", top, top / 10.0, enb);. Puanlama: dizi okuma (2), toplam (2), ortalamada ondalıklı bölme (2), en büyüğün a[0] ile başlatılması ve bulunması (4).
> En büyük değişkenini 0 ile başlatmak, tüm elemanlar negatifse yanlış sonuç verir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[5] = {1, 2, 3, 4, 5};
for (int i = 0; i < 5; i++) a[i] = a[4 - i];
for (int i = 0; i < 5; i++) printf("%d", a[i]);
```
- 54321
* 54345
- 12345
- 55555
- 54312
> Yerinde kopyalama yapıldığı için i = 3 ve 4 te değişmiş değerler okunur: a = 5,4,3,4,5.

? coktan
Bir diziyi fonksiyona gönderdiğimizde fonksiyon içinde yapılan değişiklikler için hangisi doğrudur?
- Değişiklikler kopya üzerinde yapılır, orijinal değişmez
* Dizinin adresi gönderildiği için orijinal dizi değişir
- Dizi fonksiyona gönderilemez
- Yalnızca ilk eleman değişir
- Derleyici hata verir
> Dizi adı ilk elemanın adresine dönüşür; fonksiyon aynı belleği kullanır.

? coktan
Aşağıdaki fonksiyon içinde `sizeof(a)` neden dizinin boyutunu vermez?
```c
void f(int a[]) { printf("%zu", sizeof(a)); }
```
- a[] boş tanımlandığı için
* Parametre olarak alınan dizi aslında bir işaretçidir; sizeof işaretçi boyutunu verir
- sizeof fonksiyon içinde çalışmaz
- %zu yanlış belirteçtir
- Dizi kopyalanmadığı için 0 verir
> Bu yüzden diziyle birlikte eleman sayısı da ayrı bir parametre olarak gönderilir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[6] = {5, 3, 8, 3, 1, 3};
int c = 0;
for (int i = 0; i < 6; i++) if (a[i] == 3) c++;
printf("%d", c);
```
- 1
- 2
* 3
- 4
- 0
> 3 değeri üç kez geçiyor.

? coktan
Kabarcık sıralamada (bubble sort) [5, 1, 4, 2] dizisinin ilk geçişten sonraki hali nedir?
- [1, 2, 4, 5]
* [1, 4, 2, 5]
- [1, 5, 4, 2]
- [5, 4, 2, 1]
- [1, 4, 5, 2]
> Komşular karşılaştırılıp yer değiştirir: (5,1)→1,5; (5,4)→4,5; (5,2)→2,5. En büyük eleman sona taşınır.

? dy
`int a[n];` şeklinde, boyutu çalışma zamanında belirlenen dizi (VLA) C99 standardında desteklenir.
= doğru
> Değişken uzunluklu diziler C99 ile geldi; C11 de isteğe bağlı hale getirildi.

? dy
İki diziyi `a = b;` şeklinde atayarak kopyalayabiliriz.
= yanlış
> Dizi adlarına atama yapılamaz; elemanlar döngüyle veya memcpy ile kopyalanır.

? klasik
Bir dizideki elemanları ek dizi kullanmadan ters çeviren `void tersCevir(int a[], int n)` fonksiyonunu yazınız ve [1, 2, 3, 4, 5] için çalışmasını adım adım gösteriniz.
= void tersCevir(int a[], int n) { for (int i = 0; i < n / 2; i++) { int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t; } }. Adımlar: i = 0: 1↔5 → [5,2,3,4,1]; i = 1: 2↔4 → [5,4,3,2,1]; döngü n/2 = 2 de biter, ortadaki 3 yerinde kalır. Puanlama: doğru döngü sınırı n/2 (3), takas (4), adımların gösterilmesi (3).
> Döngü n kez çalıştırılırsa dizi iki kez ters çevrilip eski haline döner.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[] = {2, 4, 6, 8};
int s = 0;
for (int i = 0; i < 4; i += 2) s += a[i] * a[i + 1];
printf("%d", s);
```
- 20
* 56
- 48
- 64
- 384
> 2·4 + 6·8 = 8 + 48 = 56.

? coktan
Sıralı bir dizide ikili aramanın en kötü durumda yaptığı karşılaştırma sayısı 1000 elemanlı dizi için yaklaşık kaçtır?
- 1000
- 500
- 100
* 10
- 1
> log₂ 1000 ≈ 10.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int a[5] = {0};
for (int i = 1; i < 5; i++) a[i] = a[i - 1] + i;
printf("%d", a[4]);
```
- 4
* 10
- 15
- 0
- 5
> a = 0, 1, 3, 6, 10 (birikimli toplam).

? coktan
Aşağıdaki kod ne yapar?
```c
int j = 0;
for (int i = 0; i < n; i++)
    if (a[i] != 0) a[j++] = a[i];
while (j < n) a[j++] = 0;
```
- Diziyi sıralar
* Sıfır olmayan elemanları sırayı koruyarak başa toplar, sıfırları sona taşır
- Sıfırları siler ve diziyi kısaltır
- Diziyi ters çevirir
- Tekrarlanan elemanları siler
> İki işaretçi tekniği; O(n) zamanda yerinde çalışır.

? coktan
Seçmeli sıralama ile n elemanlı dizi sıralanırken kaç karşılaştırma yapılır?
- n
- n log n
* n(n − 1)/2
- n²
- 2n
> (n − 1) + (n − 2) + … + 1 = n(n − 1)/2; girdi sıralı olsa bile değişmez.

? dy
C de bir fonksiyon yerel bir diziyi `return a;` ile döndürürse, çağıran tarafta güvenle kullanılabilir.
= yanlış
> Yerel dizi fonksiyon bitince yok olur; dönen adres geçersizdir (sarkan işaretçi).

? dy
`int a[3][4];` dizisi bellekte satır satır, ardışık 12 int olarak saklanır.
= doğru
> C de çok boyutlu diziler satır öncelikli (row-major) yerleşir.

? klasik
Sıralı iki diziyi (a: n eleman, b: m eleman) tek bir sıralı c dizisinde birleştiren fonksiyonu yazınız ve karmaşıklığını belirtiniz.
= int i = 0, j = 0, k = 0; while (i < n && j < m) { if (a[i] <= b[j]) c[k++] = a[i++]; else c[k++] = b[j++]; } while (i < n) c[k++] = a[i++]; while (j < m) c[k++] = b[j++];. Her eleman bir kez kopyalanır: O(n + m). Puanlama: iki işaretçili karşılaştırma döngüsü (5), kalan elemanların kopyalanması (3), karmaşıklık (2).
> <= kullanılması eşit elemanlarda a dan gelenlerin önce gelmesini sağlar (kararlılık).
