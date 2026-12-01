# İşaretçiler (Pointer)

İşaretçiler C'nin en güçlü ve öğrencilerin en çok zorlandığı konusudur. **İşaretçi, bir değişkenin bellek adresini tutan değişkendir.**
Bu hafta adres kavramını, `&` ve `*` operatörlerini, fonksiyonların çağırandaki değişkenleri değiştirmesini sağlayan **adres ile
çağırmayı**, işaretçi aritmetiğini ve diziler ile işaretçiler arasındaki yakın ilişkiyi öğreneceğiz. 7. haftada çözemediğimiz takas
problemini de sonunda çözeceğiz.

## 1. Bellek ve adres

Her değişken bellekte bir yerde durur ve o yerin bir **adresi** vardır.

```c
int x = 10;
printf("%d\n", x);     // değeri: 10
printf("%p\n", &x);    // adresi: ör. 0x7ffd5e8c (her çalıştırmada değişebilir)
```

- `&x`: x'in **adresi** (adres operatörü).
- `%p` adresleri yazdırmak için kullanılır.

## 2. İşaretçi tanımlama ve kullanma

```c
int x = 10;
int *p = &x;    // p, bir int'in adresini tutar; şimdi x'i gösteriyor
*p = 20;        // p'nin gösterdiği yere 20 yaz → x = 20
printf("%d %d\n", x, *p);   // 20 20
```

| İfade | Anlamı |
|---|---|
| `int *p;` | p bir **int işaretçisidir** (tanımdaki `*` tip parçasıdır) |
| `p = &x;` | p'ye x'in adresini ata |
| `*p` | p'nin gösterdiği yerdeki **değer** (dolaylama / dereference) |
| `p` | adresin kendisi |

> 💡 `&` ve `*` birbirinin tersidir: `*&x` = x.

> ⚠️ İlk değer verilmemiş işaretçi rastgele bir adresi gösterir; `*p = 5` programı çökertebilir. Hiçbir yeri göstermeyen işaretçiye
> **`NULL`** atayın ve kullanmadan önce `if (p != NULL)` kontrolü yapın.

- İşaretçinin kendi boyutu, gösterdiği tipten bağımsızdır (64 bit sistemde genellikle **8 bayt**): `sizeof(int*)` = `sizeof(char*)` = 8.

## 3. Adres ile çağırma (call by reference)

C'de argümanlar değer ile gider; ama **adres** gönderilirse fonksiyon o adresteki değişkeni değiştirebilir:

```c
void takas(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 3, y = 7;
    takas(&x, &y);           // adresleri gönder
    printf("%d %d\n", x, y); // 7 3
}
```

Kullanım alanları:

- Çağırandaki değişkeni değiştirmek: `void ikiKat(int *p) { *p *= 2; }`
- **Birden fazla sonuç döndürmek**: `void bol(int a, int b, int *bolum, int *kalan)`, `void minmax(int a[], int n, int *mn, int *mx)`
- `scanf("%d", &x)` — scanf'in neden `&` istediği artık açık: değeri x'e yazabilmesi için adresi gerekir.

> ⚠️ İşaretçinin kendisi de değer ile gönderilir. Fonksiyon içinde `p = NULL;` yapmak çağırandaki işaretçiyi değiştirmez; yalnızca `*p = …`
> çağırandaki **veriyi** değiştirir.

## 4. İşaretçi aritmetiği

`int *p` için `p + 1`, adresi **1 bayt değil, 1 int (4 bayt)** ilerletir.

```c
int arr[5] = {10, 20, 30, 40, 50};
int *q = arr;          // arr == &arr[0]
*q        // 10
*(q + 2)  // 30
q[3]      // 40  (q[i] ≡ *(q + i))
q++;      // şimdi arr[1]'i gösteriyor → *q = 20
q += 2;   // arr[3] → *q = 40;  q − arr = 3
```

- İki işaretçinin farkı aralarındaki **eleman** sayısıdır: `&arr[4] − &arr[1]` = 3.
- İşaretçiler `<`, `>`, `==` ile karşılaştırılabilir (aynı dizi içinde).

### ++ ve * birlikte

| İfade | Anlamı | `int d[3] = {1, 2, 3}; int *p = d;` sonrası |
|---|---|---|
| `t = *p++;` | Önce *p kullanılır, sonra **p** artar | t = 1, p → d[1] |
| `t = (*p)++;` | *p kullanılır, sonra **gösterilen değer** artar | t = 1, d[0] = 2, p yerinde |
| `t = *++p;` | Önce p artar, sonra *p | t = 2, p → d[1] |

## 5. Diziler ve işaretçiler

- Dizi adı, ilk elemanın adresi gibi davranır: `arr` ≡ `&arr[0]`, `arr[i]` ≡ `*(arr + i)`.
- Fonksiyona dizi göndermek aslında **işaretçi** göndermektir: `int topla(int a[], int n)` ile `int topla(int *a, int n)` aynıdır.
  Bu yüzden fonksiyon içinde `sizeof(a)` işaretçinin boyutunu verir.
- Fark: dizi adı **sabit** bir adrestir; `arr++` veya `arr = q` yazılamaz, işaretçi değişkeni ise değiştirilebilir.

İşaretçiyle dizi gezme ve ters çevirme:

```c
for (int *it = s + 3; it >= s; it--) printf("%d ", *it);   // sondan başa

int *lo = B, *hi = B + 3;
while (lo < hi) { int t = *lo; *lo = *hi; *hi = t; lo++; hi--; }
```

String uzunluğu: `while (*cs++) len++;`

## 6. İşaretçiyi gösteren işaretçi

```c
int m = 1;
int *pm = &m;
int **pp = &pm;   // pm'nin adresini tutar
**pp = 9;         // m = 9
```

## Sınavda nasıl çıkar?

- `*p` ve `&x` içeren kodun çıktısı; `*p++`, `(*p)++`, `*++p` farkı.
- İşaretçi aritmetiği: `*(p + 2)`, `p − arr`, iki adres farkı.
- Adres ile çağırma: takas, ikiKat, birden fazla değer döndürme (bölüm/kalan, min/max).
- Değer ile çağırmayla karşılaştırma; scanf'te & neden gerekir?
- Dizi adı ile işaretçi farkı; NULL ve başlatılmamış işaretçi tehlikesi.
