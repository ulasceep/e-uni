# Diziler

100 öğrencinin notunu saklamak için 100 ayrı değişken tanımlamak mümkün değildir. **Dizi** (array), aynı tipteki çok sayıda değeri tek bir
ad altında, bellekte **ardışık** olarak saklar. Bu hafta dizi tanımlamayı, indislemeyi, diziyle temel algoritmaları (toplam, en büyük,
ters çevirme, sayma), doğrusal ve ikili aramayı, kabarcık ve seçmeli sıralamayı ve dizilerin fonksiyonlara aktarılmasını öğreneceğiz.

## 1. Tanımlama ve ilk değer verme

```c
int notlar[5];                    // 5 elemanlı int dizisi (değerler çöp)
int a[5] = {1, 2, 3};             // 1 2 3 0 0 — eksikler 0 olur
int b[] = {4, 8, 15, 16, 23, 42}; // boyut ilk değerlerden: 6
int sayac[10] = {0};              // tüm elemanlar 0
```

- Boyut **sabit** bir tam sayı olmalıdır (C99'da değişken boyutlu diziler de vardır ama ders kapsamında sabit kullanılır).
- Eleman sayısı: `sizeof(b) / sizeof(b[0])` → 6.

## 2. İndisleme

- İndisler **0'dan başlar**: n elemanlı dizide geçerli indisler **0 … n − 1**.
- `a[0]` ilk eleman, `a[n - 1]` son elemandır.

> ⚠️ C **sınır kontrolü yapmaz**. `a[5]` (5 elemanlı dizide) derlenir ama başka bir bellek alanını okur/yazar: yanlış sonuç veya çökme.
> En yaygın hata: `for (i = 0; i <= n; i++)` — doğrusu `i < n`.

```c
int c[5];
for (int i = 0; i < 5; i++) c[i] = i * i;   // 0 1 4 9 16
```

> 💡 Dizi değişkenleri doğrudan atanamaz: `b = a;` derleme hatası verir. Kopyalamak için elemanları döngüyle tek tek kopyalayın.

## 3. Temel dizi algoritmaları

### Toplam ve ortalama

```c
int s = 0;
for (int i = 0; i < n; i++) s += a[i];
double ort = (double)s / n;
```

### En büyük eleman ve indisi

```c
int enb = a[0], idx = 0;
for (int i = 1; i < n; i++)
    if (a[i] > enb) { enb = a[i]; idx = i; }
```

### Ters çevirme (yerinde)

```c
for (int i = 0; i < n / 2; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}
// {1,2,3,4,5} → {5,4,3,2,1}
```

> ⚠️ Döngü `n / 2`'ye kadar gitmeli; `n`'e kadar giderse elemanlar iki kez takas edilir ve dizi eski hâline döner.

### Kaydırma

```c
for (int i = n - 1; i > 0; i--) a[i] = a[i - 1];   // sağa kaydır: {10,20,30,40,50} → {10,10,20,30,40}
```

Sağa kaydırırken döngü **sondan başa** gitmelidir; baştan gidilirse aynı değer tüm diziye kopyalanır: {10,10,10,10,10}.

### Sayma ve frekans

```c
int frek[10] = {0};
for (int i = 0; i < n; i++) frek[not[i]]++;   // her değerin kaç kez geçtiği
```

## 4. Arama

### Doğrusal arama

Baştan sona her elemana bakar; sıralı olmayan dizide çalışır. En kötü durumda **n** karşılaştırma.

```c
int ara(int a[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x) return i;
    return -1;      // bulunamadı
}
```

### İkili arama (sıralı dizide)

Ortadaki elemana bakar; aranan küçükse sol yarıda, büyükse sağ yarıda aramaya devam eder. En kötü durumda yaklaşık **log₂n** adım
(1000 elemanda ~10).

```c
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] == x) return mid;
    else if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
return -1;
```

## 5. Sıralama

### Kabarcık (bubble) sıralama

Komşu elemanları karşılaştırır, sıra yanlışsa takas eder. Her geçişte en büyük eleman sona yerleşir.

```c
for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
```

{5, 1, 4, 2, 8} ilk geçişten sonra: {1, 4, 2, 5, 8}.

### Seçmeli (selection) sıralama

Her adımda kalan kısmın **en küçüğünü** bulup başa takas eder.

{29, 10, 14, 37, 13} → 1. adım: {10, 29, 14, 37, 13} → … → {10, 13, 14, 29, 37}

İki algoritma da yaklaşık **n²/2** karşılaştırma yapar.

## 6. Dizileri fonksiyonlara aktarma

```c
int topla(int a[], int n) {          // boyut ayrıca gönderilir
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}

void sifirla(int a[], int n) {
    for (int i = 0; i < n; i++) a[i] = 0;
}
```

- Dizi fonksiyona **adresiyle** gider (kopyalanmaz): fonksiyonun yaptığı değişiklikler **çağırandaki diziyi değiştirir**.
- Tek bir eleman (`degis(a[0])`) ise **değer ile** gider; fonksiyon onu değiştiremez.
- Fonksiyon içinde `sizeof(a)` dizinin değil işaretçinin boyutunu verir; bu yüzden eleman sayısı **parametre olarak** gönderilir.

## Sınavda nasıl çıkar?

- Kısmi ilk değer, indis ve döngü sınırı soruları.
- Ters çevirme, kaydırma, önek toplamı gibi döngülerden sonra dizinin son hâli.
- Kabarcık/seçmeli sıralamada belirli bir geçişten sonraki dizi.
- İkili aramada kaç adımda bulunur, hangi elemanlara bakılır?
- Diziyi fonksiyona gönderip değiştirme; ortalama üstü sayısı, frekans, tekrar eden eleman programları.
