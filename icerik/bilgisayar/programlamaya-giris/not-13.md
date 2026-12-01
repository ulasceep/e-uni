# Yapılar (struct)

Bir öğrencinin adı (string), numarası (int) ve ortalaması (double) birbirine aittir. Bunları ayrı ayrı dizilerde tutmak hem karışıktır
hem de hata yapmaya açıktır. **Yapı (struct)**, farklı tipteki ilişkili verileri tek bir **yeni veri tipi** altında toplar. Bu hafta
struct tanımlamayı, `typedef`'i, üyelere erişimi (`.` ve `->`), yapı dizilerini, yapıların fonksiyonlara aktarılmasını ve iç içe yapıları
öğreneceğiz.

## 1. Tanımlama

```c
struct Nokta {
    int x;
    int y;
};                         // noktalı virgül zorunlu!

struct Nokta p = {3, 4};   // değişken tanımı ve ilk değer
printf("%d %d\n", p.x, p.y);
```

- `struct Nokta` bir **tip**tir; bellekte yer kaplamaz. `p` ise o tipte bir **değişkendir**.
- Üyelere **nokta operatörüyle** erişilir: `p.x`.

### typedef ile kısa ad

```c
typedef struct {
    char ad[20];
    int no;
    double ort;
} Ogrenci;

Ogrenci s = {"Ali", 101, 72.5};
strcpy(s.ad, "Veli");      // string üyeye = ile atanamaz
s.ort = 80.0;
```

## 2. Atama ve karşılaştırma

```c
struct Nokta q = p;   // tüm üyeler kopyalanır (diziler de dahil!)
q.x = 100;            // p.x değişmez (3 kalır)
```

- Aynı tipteki yapılar `=` ile **atanabilir** (dizilerin aksine).
- Ama `==` ile **karşılaştırılamaz**: üyeleri tek tek karşılaştırın: `a.x == b.x && a.y == b.y`.

## 3. Yapı dizileri

```c
Ogrenci s[3] = {
    {"Ali", 101, 72.5},
    {"Ayse", 102, 88.0},
    {"Can", 103, 65.0}
};

int en = 0;
for (int i = 1; i < 3; i++)
    if (s[i].ort > s[en].ort) en = i;
printf("%s\n", s[en].ad);   // Ayse
```

Sınıf ortalaması: (72.5 + 88 + 65) / 3 ≈ 75.17. Yapı dizileri ortalamaya, isme göre sıralanabilir; sıralamada **tüm yapı** takas edilir:

```c
if (s[j].ort < s[j + 1].ort) { Ogrenci t = s[j]; s[j] = s[j + 1]; s[j + 1] = t; }
```

İsme göre sıralama için `strcmp(s[j].ad, s[j + 1].ad) > 0`.

## 4. Yapılar ve işaretçiler: -> operatörü

```c
Ogrenci *ps = &s[1];
printf("%s\n", ps->ad);     // Ayse
printf("%d\n", (*ps).no);   // 102 — ps->no ile aynı
```

- `ps->uye` ≡ `(*ps).uye`. Parantez şarttır: `*ps.no` yanlış (önce `.` uygulanır).

## 5. Yapıları fonksiyonlara aktarma

### Değer ile

```c
void kaydir(struct Nokta n) { n.x += 10; }   // kopya değişir
kaydir(p);   // p.x değişmez
```

Yapı **kopyalanır**; büyük yapılarda bu maliyetlidir.

### Adres ile

```c
void kaydirP(struct Nokta *n) { n->x += 10; }
kaydirP(&p);   // p.x 10 artar
```

Yalnızca okunacaksa `const Ogrenci *s` ile göndermek hem hızlı hem güvenlidir.

### Yapı döndürme

```c
struct Nokta topla(struct Nokta a, struct Nokta b) {
    struct Nokta c = {a.x + b.x, a.y + b.y};
    return c;
}
```

Fonksiyonlar yapı döndürebilir; böylece birden fazla değer tek seferde döner.

## 6. Örnek: kesir ve zaman yapıları

```c
typedef struct { int pay, payda; } Kesir;

Kesir topla(Kesir a, Kesir b) {
    Kesir c = {a.pay * b.payda + b.pay * a.payda, a.payda * b.payda};
    int g = ebob(c.pay, c.payda);
    c.pay /= g; c.payda /= g;
    return c;
}
// 1/2 + 1/3 = 5/6,  1/4 + 1/4 = 1/2
```

```c
typedef struct { int saat, dk; } Zaman;
// 23:45'e 30 dakika eklemek: toplam dakika → (t / 60) % 24 ve t % 60 → 00:15
```

## 7. İç içe yapılar

```c
typedef struct { int g, a, y; } Tarih;
typedef struct { char ad[20]; Tarih dogum; } Kisi;

Kisi k = {"Deniz", {15, 6, 2003}};
printf("%d\n", k.dogum.y);   // 2003
```

## 8. Bellekteki boyut

`sizeof(struct)` üyelerin boyutları toplamından **büyük** olabilir. Derleyici hizalama (alignment) için araya **dolgu baytı** (padding)
ekler: `struct { char c; int i; }` tipik olarak 1 + 4 = 5 değil **8** bayttır.

## Sınavda nasıl çıkar?

- Üye erişimi (`.` ve `->`), yapı ataması sonrası değerler.
- Değer ile / adres ile gönderilen yapının değişip değişmediği.
- Yapı dizisinde en yüksek ortalama, ortalama üstü sayısı, sıralama.
- Kesir, karmaşık sayı, zaman, nokta/mesafe gibi yapılarla fonksiyon yazma.
- Neden `==` ile karşılaştırılamaz; string üyeye neden `strcpy`.
