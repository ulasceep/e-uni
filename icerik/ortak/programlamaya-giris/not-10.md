# Çok Boyutlu Diziler

Tablolar, matrisler, oyun tahtaları, resimler (piksel ızgarası), sınıftaki öğrencilerin ders notları… Bunlar satır ve sütundan oluşan
verilerdir. C'de bunları **iki boyutlu dizilerle** saklarız. Bu hafta 2B dizi tanımlamayı, satır-sütun erişimini, iç içe döngülerle
gezmeyi, matris toplama, çarpma ve devriğini, köşegen işlemlerini ve 2B dizilerin fonksiyonlara aktarılmasını öğreneceğiz.

## 1. Tanımlama

```c
int a[2][3] = {{1, 2, 3},
               {4, 5, 6}};     // 2 satır, 3 sütun
int b[3][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9};   // satır satır doldurulur
int c[2][3] = {{1}, {4, 5}};   // {1,0,0}, {4,5,0}
int s[3][4] = {0};             // hepsi 0
```

- `a[i][j]`: **i. satır, j. sütun** (ikisi de 0'dan başlar). `a[0][2]` = 3, `a[1][0]` = 4.
- Satır sayısı: `sizeof(a) / sizeof(a[0])` = 2; sütun sayısı: `sizeof(a[0]) / sizeof(a[0][0])` = 3.
- İlk değer verilirken **satır sayısı** atlanabilir, sütun sayısı atlanamaz: `int m[][3] = {{1,2,3},{4,5,6}};`

## 2. Bellekte yerleşim

C'de 2B diziler bellekte **satır satır** (row-major) ardışık saklanır:

```
a[0][0] a[0][1] a[0][2] a[1][0] a[1][1] a[1][2]
   1       2       3       4       5       6
```

`a[i][j]` elemanı, başlangıçtan itibaren **i · sütunSayısı + j**'inci konumdadır. Bu yüzden 4×4'lük `p[i][j] = i * 4 + j` matrisinde
`p[2][3]` = 11'dir.

## 3. İç içe döngüyle gezme

```c
for (int i = 0; i < SATIR; i++) {        // her satır
    for (int j = 0; j < SUTUN; j++)      // o satırdaki her sütun
        printf("%4d", a[i][j]);
    printf("\n");
}
```

### Satır ve sütun toplamları

```c
for (int i = 0; i < 2; i++) {            // satır toplamı
    int t = 0;
    for (int j = 0; j < 3; j++) t += a[i][j];
}
for (int j = 0; j < 3; j++) {            // sütun toplamı: döngülerin sırası değişir
    int t = 0;
    for (int i = 0; i < 2; i++) t += a[i][j];
}
```

`a = {{1,2,3},{4,5,6}}` için satır toplamları 6, 15; sütun toplamları 5, 7, 9.

## 4. Kare matris işlemleri

n×n matriste:

| Bölge | Koşul | Örnek (3×3) |
|---|---|---|
| Ana köşegen | `i == j` | a[0][0], a[1][1], a[2][2] |
| Yan köşegen | `i + j == n − 1` | a[0][2], a[1][1], a[2][0] |
| Üst üçgen (köşegen hariç) | `i < j` | |
| Alt üçgen (köşegen hariç) | `i > j` | |

```c
int iz = 0;
for (int i = 0; i < n; i++) iz += a[i][i];   // köşegen toplamı (iz)
```

`b = {{1,2,3},{4,5,6},{7,8,9}}` için ana köşegen toplamı 1 + 5 + 9 = 15, yan köşegen 3 + 5 + 7 = 15.

Birim matris: `id[i][j] = (i == j);`

## 5. Matris toplama ve devrik

```c
c[i][j] = a[i][j] + b[i][j];      // aynı boyutlu matrisler
t[j][i] = a[i][j];                // devrik: m×n → n×m
```

Kare matrisi **yerinde** devirmek için yalnızca köşegenin üstündeki elemanlar alttakilerle takas edilir:

```c
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) { int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t; }
```

> ⚠️ `j` 0'dan başlarsa her çift iki kez takas edilir ve matris değişmeden kalır.

## 6. Matris çarpımı

A (m×p) ile B (p×n) çarpılabilir; sonuç C (m×n):

**C[i][j] = Σₖ A[i][k] · B[k][j]**

```c
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++) {
        C[i][j] = 0;
        for (int k = 0; k < p; k++)
            C[i][j] += A[i][k] * B[k][j];
    }
```

Örnek: `{{1,2},{3,4}} × {{5,6},{7,8}}` = `{{19,22},{43,50}}`.

- A'nın **sütun sayısı** B'nin **satır sayısına** eşit olmalıdır.
- Üç iç içe döngü: n×n matrislerde yaklaşık **n³** çarpma.

## 7. Fonksiyonlara aktarma

```c
void yaz(int m[][3], int satir) {   // sütun sayısı zorunlu
    for (int i = 0; i < satir; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", m[i][j]);
        printf("\n");
    }
}
```

- Derleyici `m[i][j]`'nin adresini hesaplayabilmek için **sütun sayısını** bilmek zorundadır; ilk boyut boş bırakılabilir.
- Tek boyutlu dizilerde olduğu gibi fonksiyon **orijinal matrisi** değiştirir.

## 8. Üç boyut ve ötesi

`int d[2][2][2];` → 8 eleman. Örneğin bir okulda `not[sinif][ogrenci][ders]`. Mantık aynıdır; her boyut için bir döngü.

## Sınavda nasıl çıkar?

- Kısmi ilk değerli matrisin içeriği; `a[i][j]` değerleri.
- Satır/sütun/köşegen toplamları, en büyük elemanın konumu.
- Matris çarpımı sonucu ve boyut uyumu.
- Devrik, döndürme, sihirli kare kontrolü, Pascal üçgeni.
- 2B diziyi fonksiyona gönderirken sütun sayısının neden gerektiği.
