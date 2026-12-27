import type { Dil, KodGorevi } from "./kod/sorular";

/** Kod izleyici görevleri, `dil/hafta`. Programlar ders notundaki örneklerle aynı adları kullanır; cevapları yorumlayıcı üretir. */
const g = (metin: string, sor: string, kod: string, girdi?: string): KodGorevi => ({ metin, sor: sor.split(" "), kod: kod.replace(/^\n|\n$/g, ""), girdi });

const C: Record<number, KodGorevi[]> = {
  1: [
    g("1'den 4'e kadar topla.", "satır toplam çıktı", `
int main() {
    int n = 4, i = 1, toplam = 0;
    while (i <= n) {
        toplam = toplam + i;
        i = i + 1;
    }
    printf("%d", toplam);
}`),
    g("Üç sayının en büyüğünü bul.", "satır çıktı", `
int main() {
    int a = 7, b = 12, c = 9;
    int enb = a;
    if (b > enb)
        enb = b;
    if (c > enb)
        enb = c;
    printf("%d", enb);
}`),
    g("Kalanla ilerleyerek EBOB'u bul.", "kalan a b çıktı", `
int main() {
    int a = 48, b = 36, kalan;
    while (b != 0) {
        kalan = a % b;
        a = b;
        b = kalan;
    }
    printf("EBOB = %d", a);
}`),
  ],
  3: [
    g("Önce mi artar, sonra mı? Her satırda değeri söyle.", "b c a", `
int main() {
    int a = 5, b, c;
    b = a++;
    c = ++a;
    a = b-- + c;
    b = a - b;
}`),
    g("Tam bölme, kalan ve ondalık bölmeyi ayır.", "t k x y", `
int main() {
    int t, k;
    double x, y;
    t = 17 / 5;
    k = 17 % 5;
    x = 17 / 5;
    y = 17 / 5.0;
}`),
    g("Bileşik atamaları sırayla uygula.", "x", `
int main() {
    int x = 7;
    x += 3;
    x *= 2;
    x -= 5;
    x /= 4;
    x %= 2;
}`),
  ],
  5: [
    g("break olmayınca ne olur?", "satır çıktı", `
int main() {
    int gun = 2;
    switch (gun) {
        case 1:
            printf("Pazartesi ");
        case 2:
            printf("Salı ");
        case 3:
            printf("Çarşamba ");
            break;
        default:
            printf("Diğer ");
    }
    printf("bitti");
}`),
    g("Hangi dal çalışır?", "satır çıktı", `
int main() {
    int not1 = 74;
    char harf;
    if (not1 >= 90)
        harf = 'A';
    else if (not1 >= 80)
        harf = 'B';
    else if (not1 >= 70)
        harf = 'C';
    else
        harf = 'F';
    printf("%c", harf);
}`),
    g("Koşulları değerlendir.", "satır k m", `
int main() {
    int x = 6, y = 0, k, m;
    k = x > 5 && y > 0;
    m = x > 5 || y > 0;
    if (!k && m) {
        y = x % 4;
    }
    if (x % y == 0) {
        x = x / y;
    }
    k = x + y;
}`),
  ],
  6: [
    g("İç içe döngünün yazdıklarını söyle.", "çıktı", `
int main() {
    int i, j;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++) {
            printf("%d ", i * j);
        }
        printf("\\n");
    }
}`),
    g("continue atlar, break bitirir.", "satır çıktı", `
int main() {
    int i;
    for (i = 1; i <= 9; i++) {
        if (i % 2 == 0)
            continue;
        if (i > 4)
            break;
        printf("%d ", i);
    }
    printf("i = %d", i);
}`),
    g("Sayının basamaklarını topla.", "b toplam n çıktı", `
int main() {
    int n = 527, b, toplam = 0;
    do {
        b = n % 10;
        toplam += b;
        n = n / 10;
    } while (n > 0);
    printf("%d", toplam);
}`),
  ],
  7: [
    g("Fonksiyon main'deki x'i değiştirir mi?", "x çıktı", `
void arttir(int x) {
    x = x + 10;
    printf("%d ", x);
}

int main() {
    int x = 5;
    arttir(x);
    printf("%d", x);
}`),
    g("Önce içteki çağrı çalışır.", "dönüş s", `
int kare(int x) {
    return x * x;
}

int topla(int a, int b) {
    return a + b;
}

int main() {
    int s;
    s = topla(kare(3), kare(2));
    s = kare(topla(1, 2)) - s;
}`),
    g("return görünce fonksiyon biter.", "satır dönüş çıktı", `
int asal(int n) {
    int d;
    for (d = 2; d * d <= n; d++) {
        if (n % d == 0)
            return 0;
    }
    return 1;
}

int main() {
    printf("%d ", asal(9));
    printf("%d", asal(7));
}`),
  ],
  8: [
    g("Çağrılar geri dönerken çarpım oluşur.", "dönüş çıktı", `
int fakt(int n) {
    if (n <= 1)
        return 1;
    return n * fakt(n - 1);
}

int main() {
    printf("%d", fakt(4));
}`),
    g("Yazdırma çağrıdan önce ve sonra: sırayı söyle.", "çıktı", `
void yaz(int n) {
    if (n == 0)
        return;
    printf("%d ", n);
    yaz(n - 1);
    printf("(%d) ", n);
}

int main() {
    yaz(3);
}`),
    g("Sayıyı ikilik tabanda yazdır.", "satır çıktı", `
void ikili(int n) {
    if (n > 1)
        ikili(n / 2);
    printf("%d", n % 2);
}

int main() {
    ikili(13);
}`),
    g("Hanoi: diskler hangi sırayla taşınır?", "çıktı", `
void hanoi(int n, char a, char c, char b) {
    if (n == 0)
        return;
    hanoi(n - 1, a, b, c);
    printf("%d: %c-%c\\n", n, a, c);
    hanoi(n - 1, b, c, a);
}

int main() {
    hanoi(2, 'A', 'C', 'B');
}`),
  ],
  9: [
    g("En büyüğü ve yerini bul.", "satır enb idx", `
int main() {
    int a[5] = {4, 9, 2, 11, 7};
    int enb = a[0], idx = 0, i;
    for (i = 1; i < 5; i++) {
        if (a[i] > enb) {
            enb = a[i];
            idx = i;
        }
    }
}`),
    g("Diziyi yerinde ters çevir.", "t a", `
int main() {
    int a[5] = {1, 2, 3, 4, 5};
    int i, t;
    for (i = 0; i < 5 / 2; i++) {
        t = a[i];
        a[i] = a[4 - i];
        a[4 - i] = t;
    }
}`),
    g("İkili arama: 23 nerede?", "orta lo hi satır", `
int main() {
    int a[8] = {2, 5, 8, 12, 16, 23, 38, 56};
    int lo = 0, hi = 7, x = 23, orta;
    while (lo <= hi) {
        orta = (lo + hi) / 2;
        if (a[orta] == x)
            break;
        if (a[orta] < x)
            lo = orta + 1;
        else
            hi = orta - 1;
    }
}`),
    g("Kabarcık sıralamanın ilk turu.", "satır a", `
int main() {
    int a[4] = {7, 3, 9, 1};
    int j, t;
    for (j = 0; j < 3; j++) {
        if (a[j] > a[j + 1]) {
            t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
        }
    }
}`),
  ],
  10: [
    g("Köşegendeki sayıları topla.", "toplam", `
int main() {
    int a[3][3] = {{2, 7, 6}, {9, 5, 1}, {4, 3, 8}};
    int i, j, toplam = 0;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            if (i == j)
                toplam += a[i][j];
}`),
    g("Her satırın toplamını yaz.", "s çıktı", `
int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int i, j, s;
    for (i = 0; i < 2; i++) {
        s = 0;
        for (j = 0; j < 3; j++)
            s += a[i][j];
        printf("%d ", s);
    }
}`),
    g("Matrisin devriğini doldur.", "t", `
int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int t[3][2] = {0}, i, j;
    for (i = 0; i < 2; i++)
        for (j = 0; j < 3; j++)
            t[j][i] = a[i][j];
}`),
  ],
  11: [
    g("Metnin uzunluğunu say.", "satır n çıktı", `
int main() {
    char s[] = "Vize";
    int n = 0;
    while (s[n] != '\\0')
        n++;
    printf("%d", n);
}`),
    g("Metni ters çevir.", "s çıktı", `
int main() {
    char s[] = "kitap", t;
    int i = 0, j = strlen(s) - 1;
    while (i < j) {
        t = s[i];
        s[i] = s[j];
        s[j] = t;
        i++;
        j--;
    }
    printf("%s", s);
}`),
    g("Harfleri 3 ileri kaydır (Sezar).", "s çıktı", `
int main() {
    char s[] = "yaz";
    int i;
    for (i = 0; s[i] != '\\0'; i++)
        s[i] = 'a' + (s[i] - 'a' + 3) % 26;
    printf("%s", s);
}`),
  ],
  12: [
    g("İşaretçi üzerinden değiştir.", "x y p", `
int main() {
    int x = 5, y = 8;
    int *p = &x;
    *p = *p + 1;
    p = &y;
    *p = x * 2;
    x = *p - y;
}`),
    g("Adresle çağırınca main'dekiler değişir.", "t x y", `
void takas(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 3, y = 7;
    takas(&x, &y);
}`),
    g("İşaretçiyle dizide gez.", "p toplam", `
int main() {
    int a[4] = {10, 20, 30, 40};
    int *p = a, toplam = 0;
    toplam += *p;
    p++;
    toplam += *p;
    p += 2;
    toplam += *(p - 1);
    *p = toplam;
    toplam = a[3] + a[0];
}`),
  ],
  13: [
    g("Yapı dizisinde ortalama al.", "toplam çıktı", `
typedef struct {
    char ad[10];
    int puan;
} Ogrenci;

int main() {
    Ogrenci s[3] = {{"Ali", 60}, {"Ece", 90}, {"Can", 75}};
    int i, toplam = 0;
    for (i = 0; i < 3; i++)
        toplam += s[i].puan;
    printf("%.1f", toplam / 3.0);
}`),
    g("Yapının kopyası mı, kendisi mi değişir?", "k çıktı", `
typedef struct {
    int x, y;
} Nokta;

void kopya(Nokta n) {
    n.x = 100;
}

void kendisi(Nokta *n) {
    n->x = n->y * 10;
}

int main() {
    Nokta k = {1, 2};
    kopya(k);
    printf("%d ", k.x);
    kendisi(&k);
    printf("%d", k.x);
}`),
    g("En yüksek puanlı öğrenci kim?", "satır en çıktı", `
typedef struct {
    char ad[10];
    int puan;
} Ogrenci;

int main() {
    Ogrenci s[3] = {{"Ali", 60}, {"Ece", 90}, {"Can", 75}};
    int i, en = 0;
    for (i = 1; i < 3; i++)
        if (s[i].puan > s[en].puan)
            en = i;
    printf("%s", s[en].ad);
}`),
  ],
};

const PY: Record<number, KodGorevi[]> = {
  1: [
    g("1'den 4'e kadar topla.", "satır toplam çıktı", `
n = 4
i = 1
toplam = 0
while i <= n:
    toplam = toplam + i
    i = i + 1
print(toplam)`),
    g("Üç sayının en büyüğünü bul.", "satır çıktı", `
a = 7
b = 12
c = 9
enb = a
if b > enb:
    enb = b
if c > enb:
    enb = c
print(enb)`),
    g("Kalanla ilerleyerek EBOB'u bul.", "kalan a b çıktı", `
a = 48
b = 36
while b != 0:
    kalan = a % b
    a = b
    b = kalan
print("EBOB =", a)`),
  ],
  3: [
    g("Bileşik atamaları sırayla uygula.", "x", `
x = 7
x += 3
x *= 2
x //= 3
x **= 2
x %= 10`),
    g("Bölmenin üç türünü ayır.", "a b c d", `
a = 17 / 5
b = 17 // 5
c = 17 % 5
d = -17 // 5
a = b * 5 + c`),
    g("Metin mi, sayı mı?", "c d e", `
a = "12"
b = "3"
c = a + b
d = int(a) + int(b)
e = b * 4
c = float(b) + d`),
    g("İki değişkeni yer değiştir.", "a b t", `
a = 5
b = 9
t = a
a = b
b = t
a, b = b, a + b`),
  ],
  5: [
    g("Hangi dal çalışır?", "satır çıktı", `
puan = 74
if puan >= 90:
    harf = "A"
elif puan >= 80:
    harf = "B"
elif puan >= 70:
    harf = "C"
else:
    harf = "F"
print(harf)`),
    g("Koşulları değerlendir.", "satır k m x", `
x = 6
y = 0
k = x > 5 and y > 0
m = x > 5 or y > 0
if not k and m:
    y = x % 4
if x % y == 0:
    x = x // y`),
    g("elif ile ayrı if'lerin farkı.", "satır çıktı", `
n = 15
if n % 3 == 0:
    print("üç", end=" ")
elif n % 5 == 0:
    print("beş", end=" ")
if n % 5 == 0:
    print("beş yine", end=" ")
if n > 20:
    print("büyük")
else:
    print("küçük")`),
  ],
  6: [
    g("İç içe döngünün yazdıklarını söyle.", "çıktı", `
for i in range(1, 4):
    for j in range(1, i + 1):
        print(i * j, end=" ")
    print()`),
    g("continue atlar, break bitirir.", "satır çıktı", `
for i in range(1, 10):
    if i % 2 == 0:
        continue
    if i > 4:
        break
    print(i, end=" ")
print("i =", i)`),
    g("Döngü break ile bitmezse else çalışır.", "satır çıktı", `
for n in [9, 7]:
    for d in range(2, 4):
        if n % d == 0:
            print(n, "bölünür")
            break
    else:
        print(n, "asal")`),
    g("Sayının basamaklarını topla.", "b toplam n çıktı", `
n = 527
toplam = 0
while n > 0:
    b = n % 10
    toplam += b
    n = n // 10
print(toplam)`),
  ],
  7: [
    g("Fonksiyon dışarıdaki x'i değiştirir mi?", "x çıktı", `
x = 5

def golge():
    x = 10
    x = x + 1
    print(x, end=" ")

def degistir():
    global x
    x = x + 1

golge()
print(x, end=" ")
degistir()
print(x)`),
    g("Önce içteki çağrı çalışır.", "dönüş s", `
def kare(x):
    return x * x

def topla(a, b=1):
    return a + b

s = topla(kare(3), kare(2))
s = kare(topla(2)) - s`),
    g("Fonksiyon iki değer döndürür.", "b k çıktı", `
def bol(a, b):
    return a // b, a % b

b, k = bol(17, 5)
print(b, k)
b, k = bol(b * 10, k + 2)
print(b + k)`),
    g("Listeyi fonksiyona verince asıl liste değişir mi?", "a çıktı", `
def ekle(l):
    l.append(len(l))

def yeni(l):
    l = [0]
    l.append(9)

a = [5, 6]
ekle(a)
print(a)
yeni(a)
print(len(a))`),
  ],
  8: [
    g("Çağrılar geri dönerken çarpım oluşur.", "dönüş çıktı", `
def fakt(n):
    if n <= 1:
        return 1
    return n * fakt(n - 1)

print(fakt(4))`),
    g("Yazdırma çağrıdan önce ve sonra: sırayı söyle.", "çıktı", `
def yaz(n):
    if n == 0:
        return
    print(n, end=" ")
    yaz(n - 1)
    print(f"({n})", end=" ")

yaz(3)`),
    g("Fibonacci çağrılarını izle.", "dönüş", `
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

s = fib(4)`),
    g("Listeyi özyinelemeyle topla.", "dönüş", `
def topla(l):
    if l == []:
        return 0
    return l[0] + topla(l[1:])

t = topla([4, 1, 7])`),
  ],
  9: [
    g("b = a kopya mı?", "a b c çıktı", `
a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
c[0] = 99
print(len(a), len(c))
a = [0]
print(b[-1])`),
    g("Liste yöntemlerini sırayla uygula.", "x l", `
l = [5, 2, 8]
l.append(1)
x = l.pop(0)
l.insert(1, x)
l.sort()
x = l[-1] + l.index(5)`),
    g("Dilimleri oku.", "a b c d e", `
l = [10, 20, 30, 40, 50]
a = l[1:3]
b = l[::2]
c = l[::-1][0]
d = l[-2]
e = sum(l[:2])`),
  ],
  10: [
    g("Harfleri say.", "frek", `
frek = {}
for harf in "banana":
    frek[harf] = frek.get(harf, 0) + 1`),
    g("Sözlükte ekle, değiştir, sil.", "x s çıktı", `
s = {"elma": 3, "armut": 5}
s["elma"] = s["elma"] + 4
s["kiraz"] = 2
x = s.get("muz", 0)
x = s.pop("armut")
print(len(s), "armut" in s)`),
    g("Kümeler tekrar tutmaz.", "a b c çıktı", `
l = [3, 1, 3, 2, 1]
a = len(set(l))
b = {1, 2, 3} & {2, 3, 4}
c = {1, 2, 3} - {2, 3, 4}
print(len(b | c))`),
  ],
  11: [
    g("Harfleri 3 ileri kaydır (Sezar).", "sonuc", `
metin = "yaz"
sonuc = ""
for h in metin:
    k = (ord(h) - ord("a") + 3) % 26
    sonuc += chr(ord("a") + k)`),
    g("Palindrom mu?", "satır çıktı", `
s = "kapak"
i = 0
j = len(s) - 1
ayni = True
while i < j:
    if s[i] != s[j]:
        ayni = False
        break
    i += 1
    j -= 1
print(ayni)`),
    g("Metin yöntemlerini uygula.", "p n t çıktı", `
s = "  Vize ve Final "
t = s.strip().lower()
p = t.split()
n = len(p)
t = "-".join(p)
print(t.replace("e", "a"))`),
  ],
  12: [
    g("Üreteçleri oku.", "a b c", `
l = [1, 2, 3, 4]
a = [x * x for x in l]
b = [x for x in l if x % 2 == 0]
c = sum(x for x in a if x > 3)`),
    g("[[0] * 2] * 2 tuzağı", "a b çıktı", `
a = [[0] * 2] * 2
a[0][1] = 7
print(a[1][1])
b = [[0] * 2 for _ in range(2)]
b[0][1] = 7
print(b[1][1])`),
    g("Matrisin devriğini doldur.", "t", `
m = [[1, 2, 3], [4, 5, 6]]
t = [[0] * 2 for _ in range(3)]
for i in range(2):
    for j in range(3):
        t[j][i] = m[i][j]`),
  ],
  13: [
    g("Hata çıkınca hangi satır çalışır?", "satır çıktı", `
for d in [2, 0]:
    try:
        x = 10 // d
        print(x)
    except ZeroDivisionError:
        print("sıfıra bölünmez")
    else:
        print("hata yok")
    finally:
        print("bitti")`),
    g("Hata fonksiyondan dışarı taşar.", "satır çıktı", `
def cevir(s):
    x = int(s)
    return x * 2

for s in ["4", "a"]:
    try:
        print(cevir(s))
    except ValueError:
        print("sayı değil:", s)`),
    g("Hangi except yakalar?", "satır çıktı", `
notlar = {"Ali": 70}
for ad in ["Ali", "Ece"]:
    try:
        print(notlar[ad] + 5)
    except TypeError:
        print("tür")
    except KeyError:
        print(ad, "yok")`),
  ],
};

export const KOD_GOREVLERI: Record<string, { dil: Dil; gorevler: KodGorevi[] }> = Object.fromEntries(
  ([["c", C], ["py", PY]] as const).flatMap(([dil, h]) => Object.entries(h).map(([n, gorevler]) => [`${dil}/${n}`, { dil, gorevler }])),
);
