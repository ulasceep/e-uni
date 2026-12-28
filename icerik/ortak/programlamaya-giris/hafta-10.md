# 10. Hafta: Çok Boyutlu Diziler

## kolay

? coktan
`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};` için a[1][2] kaçtır?
- 2
- 3
* 6
- 5
- 4
> 1 numaralı satır (ikinci satır) {4, 5, 6}, 2 numaralı sütun 6'dır.

? coktan
`int m[4][5];` dizisinde toplam kaç eleman vardır?
- 9
- 4
- 5
* 20
- 30
> 4 satır · 5 sütun = 20.

? coktan
`int b[3][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9};` için b[1][1] kaçtır?
- 2
- 4
- 1
- 9
* 5
> Satır satır doldurulur: ikinci satır {4, 5, 6}.

? coktan
2B bir dizinin tüm elemanlarını gezmek için genellikle hangi yapı kullanılır?
* İç içe iki döngü
- Tek bir for döngüsü
- switch
- Özyineleme zorunludur
- do-while yasaktır
> Dış döngü satırları, iç döngü sütunları gezer.

? coktan
3×3'lük bir matriste ana köşegen elemanları hangi koşulu sağlar?
- i < j
* i == j
- i > j
- i + j == 2
- j == 0
> Ana köşegen: a[0][0], a[1][1], a[2][2].

? coktan
`int c[2][3] = {{1}, {4, 5}};` için c[0][2] ve c[1][1] nedir?
- 1 ve 4
- 0 ve 0
* 0 ve 5
- Çöp değer ve 5
- 3 ve 5
> Eksik elemanlar 0 olur: {1, 0, 0}, {4, 5, 0}.

? dy
C'de 2B diziler bellekte satır satır ardışık olarak saklanır.
= doğru
> Önce 0. satırın tüm elemanları, sonra 1. satır gelir (row-major).

? dy
2B diziyi parametre olarak alan bir fonksiyonda hem satır hem sütun sayısı boş bırakılabilir: void f(int m[][]).
= yanlış
> Sütun sayısı zorunludur: void f(int m[][3], int satir).

? klasik
3×3'lük bir matrisi kullanıcıdan okuyup tablo biçiminde (her eleman 4 karakter genişliğinde) yazdıran programı yazınız.
=
```c
int m[3][3];
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
        scanf("%d", &m[i][j]);
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++)
        printf("%4d", m[i][j]);
    printf("\n");
}
```
Puanlama: okuma döngüsü 4, yazma döngüsü 4, satır sonu 2.
> Her satırın sonunda \n yazılarak tablo görünümü elde edilir.

? klasik
2×3'lük `{{1, 2, 3}, {4, 5, 6}}` matrisinin satır toplamlarını ve sütun toplamlarını hesaplayan kodu yazınız ve sonuçları veriniz.
= Satır:
```c
for (i) {
    t = 0;
    for (j)
        t += a[i][j];
}
```
⇒ 6, 15. Sütun:
```c
for (j) {
    t = 0;
    for (i)
        t += a[i][j];
}
```
⇒ 5, 7, 9. Puanlama: satır kodu 3, sütun kodu 3, sonuçlar 4.
> Sütun toplamında dış döngü sütunlar üzerinde döner.

? klasik
n×n'lik bir matrisin ana köşegen ve yan köşegen toplamlarını bulan kodu yazınız. {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} için sonuçları veriniz.
=
```c
int ana = 0, yan = 0;
for (int i = 0; i < n; i++) {
    ana += a[i][i];
    yan += a[i][n - 1 - i];
}
```
Ana: 1 + 5 + 9 = 15; yan: 3 + 5 + 7 = 15. Puanlama: ana köşegen 4, yan köşegen 4, sonuçlar 2.
> Yan köşegende i + j = n − 1'dir.

? klasik
Aynı boyutlu (2×3) iki matrisi toplayıp üçüncü bir matrise yazan kodu yazınız. Toplama işleminin boyutlarla ilgili koşulunu belirtiniz.
=
```c
for (int i = 0; i < 2; i++)
    for (int j = 0; j < 3; j++)
        c[i][j] = a[i][j] + b[i][j];
```
Matrisler toplanabilmek için aynı satır ve sütun sayısına sahip olmalıdır. Puanlama: kod 7, koşul 3.
> Karşılık gelen elemanlar toplanır.

? klasik
Bir 3×4 matristeki en büyük elemanı ve bulunduğu satır-sütun konumunu bulan kodu yazınız. {{3, 8, 1, 9}, {4, 2, 7, 6}, {5, 0, 11, 2}} için sonucu veriniz.
=
```c
int mx = e[0][0], mi = 0, mj = 0;
for (i)
    for (j)
        if (e[i][j] > mx) {
            mx = e[i][j];
            mi = i;
            mj = j;
        }
```
Sonuç: 11, satır 2, sütun 2. Puanlama: başlangıç 2, döngü ve koşul 5, sonuç 3.
> Konum bilgisi için iki indis ayrı değişkenlerde tutulur.

? klasik
3×3 birim matrisi (köşegen 1, diğerleri 0) iç içe döngüyle oluşturup yazdıran kodu yazınız.
=
```c
int id[3][3];
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
        id[i][j] = (i == j);
```
Çıktı: 1 0 0 / 0 1 0 / 0 0 1. Puanlama: döngüler 4, koşul 4, çıktı 2.
> (i == j) ifadesi doğruysa 1, yanlışsa 0 verir.

## orta

? coktan
`{{1, 2}, {3, 4}} × {{5, 6}, {7, 8}}` matris çarpımının sonucu nedir?
- {{5, 12}, {21, 32}}
- {{6, 8}, {10, 12}}
- {{23, 34}, {31, 46}}
* {{19, 22}, {43, 50}}
- {{19, 43}, {22, 50}}
> C[0][0] = 1·5 + 2·7 = 19, C[0][1] = 1·6 + 2·8 = 22, C[1][0] = 3·5 + 4·7 = 43, C[1][1] = 3·6 + 4·8 = 50.

? coktan
3×4'lük bir A matrisi ile çarpılabilmesi için B matrisinin boyutu ne olmalıdır (A × B)?
- 3×4
- n×3
- 3×3
- 4×3 olması zorunlu
* 4×n (herhangi n)
> A'nın sütun sayısı (4), B'nin satır sayısına eşit olmalıdır.

? coktan
`int p[4][4]; for (i) for (j) p[i][j] = i * 4 + j;` için p[2][3] kaçtır?
* 11
- 9
- 10
- 14
- 5
> 2 · 4 + 3 = 11. {{neden: Atama formülünde i ve j indekslerini yerine koy}}

? coktan
`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};` için t[j][i] = a[i][j] ile oluşturulan devrik matrisin boyutu ve t[2][0] değeri nedir?
- 2×3, 3
* 3×2, 3
- 3×2, 4
- 2×3, 6
- 3×3, 3
> Devrik 3×2'dir; t[2][0] = a[0][2] = 3.

? coktan
{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} matrisinde köşegenin üstündeki (i < j) elemanların toplamı kaçtır?
- 15
- 19
* 11
- 6
- 45
> a[0][1] + a[0][2] + a[1][2] = 2 + 3 + 6 = 11.

? coktan
n×n iki matrisin standart algoritmayla çarpımında toplam kaç çarpma işlemi yapılır?
- n
- n²
- 2n
* n³
- n² + n
> Sonuçtaki n² elemanın her biri için n çarpma yapılır.

? dy
`void yaz(int m[][3], int satir)` fonksiyonu içinde m'nin elemanları değiştirilirse main'deki matris de değişir.
= doğru
> Diziler adresle aktarıldığından fonksiyon orijinal matris üzerinde çalışır.

? dy
Matris çarpımı değişmelidir; yani her zaman A × B = B × A'dır.
= yanlış
> Matris çarpımı genellikle değişmeli değildir; boyutlar uysa bile sonuçlar farklı olabilir.

? klasik
İki matrisi çarpan fonksiyonun ana bölümünü (üç iç içe döngü) yazınız. A = {{1, 2, 3}, {4, 5, 6}} (2×3) ve B = {{7, 8}, {9, 10}, {11, 12}} (3×2) için sonucu bulunuz.
=
```c
for (i < 2)
    for (j < 2) {
        C[i][j] = 0;
        for (k < 3)
            C[i][j] += A[i][k] * B[k][j];
    }
```
C = {{58, 64}, {139, 154}} (ör. C[0][0] = 7 + 18 + 33 = 58). Puanlama: döngüler 4, sıfırlama 1, sonuç 4, boyut 1.
> Sonuç matrisi A'nın satır sayısı × B'nin sütun sayısı (2×2) boyutundadır.

? klasik
Bir kare matrisi yerinde (ek matris kullanmadan) devrik hâline getiren kodu yazınız. İç döngü j = 0'dan başlarsa neden yanlış sonuç elde edileceğini açıklayınız.
=
```c
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j];
        a[i][j] = a[j][i];
        a[j][i] = t;
    }
```
j = 0'dan başlanırsa her (i, j) çifti iki kez — bir kez (i, j)'de bir kez (j, i)'de — takas edilir ve matris eski hâline döner. Puanlama: kod 6, açıklama 4.
> {{1,2,3},{4,5,6},{7,8,9}} devriği {{1,4,7},{2,5,8},{3,6,9}}'dur.

? klasik
3 öğrencinin 4 dersten aldığı notlar 3×4'lük bir dizide tutuluyor: {{70, 80, 90, 60}, {50, 65, 75, 85}, {100, 90, 80, 70}}. Her öğrencinin ortalamasını ve her dersin sınıf ortalamasını hesaplayan kodu yazınız; öğrenci ortalamalarını veriniz.
= Öğrenci:
```c
for (i) {
    s = 0;
    for (j)
        s += n[i][j];
    printf("%.2f", s / 4.0);
}
```
⇒ 75.00, 68.75, 85.00. Ders:
```c
for (j) {
    s = 0;
    for (i)
        s += n[i][j];
    printf("%.2f", s / 3.0);
}
```
⇒ 73.33, 78.33, 81.67, 71.67. Puanlama: öğrenci kodu 3, ders kodu 3, sonuçlar 4.
> Satırlar öğrencileri, sütunlar dersleri temsil eder.

? klasik
Bir 3×3 matrisin "sihirli kare" olup olmadığını (tüm satır ve sütun toplamları eşit) kontrol eden kodu yazınız. {{2, 7, 6}, {9, 5, 1}, {4, 3, 8}} için sonucu veriniz.
=
```c
int hedef = m[0][0] + m[0][1] + m[0][2], ok = 1;
for (i) {
    int r = 0, c = 0;
    for (j) {
        r += m[i][j];
        c += m[j][i];
    }
    if (r != hedef || c != hedef)
        ok = 0;
}
```
Sonuç: tüm toplamlar 15 ⇒ sihirli kare (köşegenler de 15). Puanlama: hedef 2, satır/sütun kontrolü 5, sonuç 3.
> Tam tanımda iki köşegen toplamı da aynı olmalıdır.

? klasik
2B bir diziyi fonksiyona gönderirken neden sütun sayısının belirtilmesi gerektiğini bellek yerleşimiyle açıklayınız.
= 2B dizi bellekte satır satır ardışık saklanır. m[i][j] elemanının adresi başlangıç + (i · sütunSayısı + j) · elemanBoyutu formülüyle hesaplanır. Derleyici sütun sayısını bilmezse i. satırın nerede başladığını hesaplayamaz; satır sayısı ise adres hesabına girmediğinden boş bırakılabilir. Puanlama: bellek yerleşimi 3, adres formülü 4, satır sayısının gereksizliği 3.
> Bu nedenle prototip void f(int m[][3], int satir) biçimindedir.

? klasik
Pascal üçgeninin ilk 5 satırını 2B dizi kullanarak oluşturan kodu yazınız (p[i][0] = 1, p[i][j] = p[i−1][j−1] + p[i−1][j]). 5. satırı veriniz.
=
```c
int p[5][5] = {0};
for (int i = 0; i < 5; i++) {
    p[i][0] = 1;
    for (int j = 1; j <= i; j++)
        p[i][j] = p[i - 1][j - 1] + p[i - 1][j];
}
```
5. satır (i = 4): 1 4 6 4 1. Puanlama: başlangıç 2, bağıntı 5, sonuç 3.
> {0} ile sıfırlanan dizide p[i−1][i] = 0 olduğundan her satırın son elemanı da 1 çıkar.

## zor

? coktan
`int q[2][3] = {{1, 2, 3}, {4, 5, 6}}; int *pp = &q[0][0];` için pp[4] kaçtır?
- 4
- 3
- 6
- Tanımsız
* 5
> Satır satır yerleşimde 4. konum (0'dan) q[1][1] = 5'tir.

? coktan
3×3 matris b = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} için r[j][2 − i] = b[i][j] ile oluşturulan r matrisinin ilk satırı nedir?
* 7 4 1
- 1 2 3
- 3 6 9
- 9 8 7
- 1 4 7
> Bu dönüşüm matrisi saat yönünde 90° döndürür: ilk satır 7 4 1.

? coktan
`int d3[2][2][2] = {{{1, 2}, {3, 4}}, {{5, 6}, {7, 8}}};` için d3[1][0][1] kaçtır?
- 2
* 6
- 4
- 7
- 3
> İkinci blok {{5, 6}, {7, 8}}, onun ilk satırı {5, 6}, ikinci elemanı 6.

? coktan
`int a[3][4];` dizisinde a[2][1] elemanı bellekte dizinin başından itibaren kaçıncı int konumundadır (0'dan sayarak)?
- 7
- 6
* 9
- 10
- 3
> i · sütunSayısı + j = 2 · 4 + 1 = 9.

? coktan
Kare bir matrisi yerinde devirmek için iç döngü `for (j = 0; j < n; j++)` ile yazılırsa sonuç ne olur?
- Doğru devrik elde edilir
- Yalnızca köşegen değişir
- Matris 90° döner
* Matris değişmeden kalır
- Program çöker
> Her çift iki kez takas edildiği için değişiklikler geri alınır.

? coktan
1000×1000'lik bir int matrisini satır satır gezmek, sütun sütun gezmekten genellikle daha hızlıdır. Bunun nedeni nedir?
- Satır sayısının daha az olması
- Derleyicinin sütunları desteklememesi
- int'in 4 bayt olması
- Hiçbir fark yoktur
* Satır satır gezinin bellekte ardışık adreslere erişmesi ve önbelleği (cache) verimli kullanması
> Row-major yerleşimde aynı satırdaki elemanlar yan yanadır; önbelleğe birlikte yüklenirler.

? dy
`int m[][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};` tanımı geçerlidir ve derleyici satır sayısını 3 olarak belirler.
= doğru
> İlk değer verilirken yalnızca ilk boyut atlanabilir.

? klasik
Bir kare matrisi saat yönünde 90° döndüren kodu yazınız. {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} için sonucu veriniz ve döndürmenin "devrik + her satırı ters çevirme" ile de yapılabildiğini gösteriniz.
=
```c
for (i)
    for (j)
        r[j][n - 1 - i] = a[i][j];
```
Sonuç: {{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}. Devrik: {{1, 4, 7}, {2, 5, 8}, {3, 6, 9}}; her satır ters çevrilince {{7, 4, 1}, {8, 5, 2}, {9, 6, 3}} — aynı sonuç. Puanlama: kod 4, sonuç 3, ikinci yöntem 3.
> İkinci yöntem ek matris gerektirmez.

? klasik
Bir n×n matrisin simetrik olup olmadığını (a[i][j] == a[j][i]) kontrol eden fonksiyonu yazınız. Gereksiz karşılaştırmalardan kaçınmak için döngü sınırlarını nasıl seçtiğinizi açıklayınız.
=
```c
int simetrik(int a[][N], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i][j] != a[j][i])
                return 0;
    return 1;
}
```
Köşegen kendisiyle her zaman eşittir; (i, j) ile (j, i) aynı çifti oluşturduğundan yalnızca üst üçgen (j > i) kontrol edilir: n(n − 1)/2 karşılaştırma. Puanlama: fonksiyon 6, döngü sınırı açıklaması 4.
> Uyumsuzluk bulunur bulunmaz return 0 ile erken çıkılır.

? klasik
Bir sinema salonunun oturma düzeni 5×8'lik bir char dizisiyle tutuluyor ('.' boş, 'X' dolu). Boş koltuk sayısını sayan ve verilen sıra/koltuk numarası boşsa rezerve eden (doluysa uyarı veren) kodu yazınız.
= Sayma:
```c
int bos = 0;
for (i < 5)
    for (j < 8)
        if (s[i][j] == '.')
            bos++;
```
Rezervasyon:
```c
if (r < 0 || r >= 5 || k < 0 || k >= 8)
    printf("Gecersiz\n");
else if (s[r][k] == 'X')
    printf("Dolu\n");
else {
    s[r][k] = 'X';
    printf("Rezerve edildi\n");
}
```
Puanlama: sayma 4, sınır kontrolü 2, rezervasyon 4.
> Kullanıcı 1'den başlayan numara girerse indisler r − 1, k − 1 olarak çevrilmelidir.

? klasik
Bir matrisin "eyer noktası"nı (bulunduğu satırın en küçüğü ve sütununun en büyüğü olan eleman) bulan algoritmayı yazınız. {{3, 8, 4}, {9, 11, 10}, {7, 5, 6}} için sonucu bulunuz.
= Her satır i için satırın en küçük elemanını ve sütununu (mj) bul; sonra o elemanın mj sütununun en büyüğü olup olmadığını kontrol et. Satır 0: min 3 (sütun 0), sütun 0 = {3, 9, 7} max 9 → değil. Satır 1: min 9 (sütun 0), sütun 0 max 9 → eyer noktası 9 (1, 0). Satır 2: min 5 (sütun 1), sütun 1 = {8, 11, 5} max 11 → değil. Puanlama: algoritma 5, adımlar 4, sonuç 1. {{neden: Satır en küçüğünü sütununun en büyüğüyle karşılaştır}}
> Bu kavram oyun kuramında kullanılır.

? klasik
Spiral sırayla (dıştan içe, saat yönünde) bir 3×3 matrisi yazdıran algoritmayı açıklayınız ve {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} için çıktıyı veriniz.
= Dört sınır tutulur: ust = 0, alt = 2, sol = 0, sag = 2. Döngüde: üst satırı soldan sağa yaz, ust++; sağ sütunu yukarıdan aşağı, sag−−; alt satırı sağdan sola, alt−−; sol sütunu aşağıdan yukarı, sol++; sınırlar kesişene kadar tekrarla. Çıktı: 1 2 3 6 9 8 7 4 5. Puanlama: sınır mantığı 5, çıktı 3, bitiş koşulu 2.
> Her kenar yazıldıktan sonra ilgili sınır içeri çekilir.

? klasik
5×5'lik bir "mayın tarlası" tahtasında mayınlar 1, boş hücreler 0 ile gösteriliyor. Her boş hücre için komşu (8 yön) mayın sayısını hesaplayıp ikinci bir matrise yazan kodu, kenar hücrelerde dizi sınırını aşmadan yazınız.
=
```c
for (i < 5)
    for (j < 5) {
        if (t[i][j] == 1) {
            s[i][j] = -1;
            continue;
        }
        int c = 0;
        for (int di = -1; di <= 1; di++)
            for (int dj = -1; dj <= 1; dj++) {
                int ni = i + di, nj = j + dj;
                if ((di || dj) && ni >= 0 && ni < 5 && nj >= 0 && nj < 5)
                    c += t[ni][nj];
            }
        s[i][j] = c;
    }
```
Puanlama: komşu döngüsü 4, sınır kontrolü 4, kendisini hariç tutma 2.
> Sınır kontrolü yapılmazsa kenar hücrelerde dizi dışına erişilir.

? klasik
Bir matris çarpımında A (m×p) ve B (p×n) boyutları için yapılan toplam çarpma ve toplama sayısını bulunuz. 100×200 ile 200×50 matrislerin çarpımında kaç çarpma yapılır?
= Sonuçta m · n eleman vardır; her biri p çarpma ve p − 1 toplama (sıfırdan başlanırsa p toplama) gerektirir. Çarpma: m · n · p. 100 · 50 · 200 = 1 000 000 çarpma. Puanlama: genel formül 5, sayısal sonuç 3, açıklama 2.
> Çok sayıda matris çarpılırken çarpma sırası toplam maliyeti büyük ölçüde değiştirir.

## orta

? klasik
Bir matrisin her satırını kendi içinde küçükten büyüğe sıralayan kodu (satır başına kabarcık sıralama) yazınız. {{3, 1, 2}, {9, 7, 8}} için sonucu veriniz.
=
```c
for (int i = 0; i < R; i++)
    for (int a = 0; a < C - 1; a++)
        for (int b = 0; b < C - 1 - a; b++)
            if (m[i][b] > m[i][b + 1]) {
                int t = m[i][b];
                m[i][b] = m[i][b + 1];
                m[i][b + 1] = t;
            }
```
Sonuç: {{1, 2, 3}, {7, 8, 9}}. Puanlama: satır döngüsü 3, sıralama 5, sonuç 2.
> Her satır, m[i] tek boyutlu dizisi gibi ele alınabilir.
