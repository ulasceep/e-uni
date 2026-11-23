# 8. Hafta: Fonksiyonlar

## kolay

? coktan
Geriye değer döndürmeyen bir fonksiyonun dönüş tipi nedir?
- int
- null
* void
- empty
- none
> void, fonksiyonun değer döndürmediğini belirtir.

? coktan
Aşağıdaki fonksiyon kare(4) için ne döndürür?
```c
int kare(int x) { return x * x; }
```
- 4
- 8
* 16
- 2
- 64
> 4 × 4 = 16.

? coktan
Fonksiyon prototipi (bildirimi) ne işe yarar?
- Fonksiyonun gövdesini tanımlar
* Derleyiciye fonksiyonun adını, dönüş tipini ve parametre tiplerini, tanımından önce bildirir
- Fonksiyonu çalıştırır
- Fonksiyonu bir kütüphaneye ekler
- Fonksiyonun hızını artırır
> Fonksiyon main den sonra tanımlanacaksa önce prototipi yazılmalıdır.

? coktan
Bir fonksiyon içinde tanımlanan değişkenin kapsamı nedir?
* Yalnızca o fonksiyon (blok) içi
- Tüm program
- Tüm dosya
- Yalnızca main
- Fonksiyon çağrıldıktan sonraki tüm kod
> Yerel değişkenler yalnızca tanımlandıkları blokta geçerlidir.

? coktan
Aşağıdaki fonksiyon çağrısında 3 ve 5 e ne ad verilir?
```c
int t = topla(3, 5);
```
- Parametre
* Argüman (gerçek parametre)
- Dönüş değeri
- Prototip
- Yerel değişken
> Çağrıda verilen değerler argümandır; fonksiyon tanımındaki değişkenler parametredir.

? dy
C de bir fonksiyon return ile en fazla bir değer döndürebilir.
= doğru
> Birden fazla sonuç için işaretçiler veya yapılar kullanılır.

? dy
Fonksiyona değerle (by value) gönderilen bir değişken, fonksiyon içinde değiştirilirse çağıran taraftaki değişken de değişir.
= yanlış
> Değerle çağırmada fonksiyon argümanın bir kopyasıyla çalışır; orijinal değişkene dokunmaz.

? klasik
İki tam sayının en büyüğünü döndüren `enBuyuk` fonksiyonunu yazınız ve main içinde üç sayının en büyüğünü bu fonksiyonu kullanarak bulunuz.
= int enBuyuk(int a, int b) { return a > b ? a : b; } main içinde: int x, y, z; scanf("%d %d %d", &x, &y, &z); printf("%d", enBuyuk(enBuyuk(x, y), z));. Puanlama: doğru fonksiyon tanımı (4), return kullanımı (2), üç sayı için iç içe çağrı (4).
> Fonksiyonların yeniden kullanılabilirliği iç içe çağrıyla gösterilir.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
void artir(int x) { x = x + 1; }
int main(void) {
    int a = 5;
    artir(a);
    printf("%d", a);
}
```
* 5
- 6
- 0
- Tanımsız
- Derleme hatası
> Değerle çağırma: fonksiyondaki x, a nın kopyasıdır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int f(void) {
    static int c = 0;
    c++;
    return c;
}
int main(void) {
    f(); f();
    printf("%d", f());
}
```
- 1
- 0
* 3
- 2
- Tanımsız
> static yerel değişken çağrılar arasında değerini korur ve yalnızca bir kez ilk değer alır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int x = 10;
void g(void) { x = 20; }
int main(void) {
    int x = 5;
    g();
    printf("%d", x);
}
```
* 5
- 10
- 20
- 25
- Derleme hatası
> main deki yerel x, global x i gölgeler; g global x i değiştirir.

? coktan
Aşağıdaki fonksiyon f(5) için ne döndürür?
```c
int f(int n) {
    if (n <= 1) return n;
    return f(n - 1) + f(n - 2);
}
```
- 3
* 5
- 8
- 13
- 2
> Fibonacci: f(0)=0, f(1)=1, f(2)=1, f(3)=2, f(4)=3, f(5)=5.

? coktan
Hangisi bir fonksiyonun yan etkisi (side effect) olarak kabul edilir?
- Bir değer döndürmesi
* Global bir değişkeni değiştirmesi veya ekrana yazdırması
- Parametre alması
- Yerel değişken kullanması
- Özyinelemeli olması
> Fonksiyonun dönüş değeri dışında dış dünyayı etkilemesi yan etkidir.

? dy
Bir fonksiyon, prototipi yazılmadan ve main den sonra tanımlanırsa C99 ve sonrası standartlarda main içinden çağrılması hata veya uyarı üretir.
= doğru
> Örtük fonksiyon bildirimi C99 da kaldırılmıştır; önce prototip yazılmalıdır.

? dy
Global değişkenlerin kullanımı her zaman programları daha anlaşılır hale getirir.
= yanlış
> Global değişkenler her yerden değiştirilebildiği için hata ayıklamayı zorlaştırır; parametre kullanmak tercih edilir.

? klasik
Bir sayının asal olup olmadığını döndüren `int asalMi(int n)` fonksiyonunu yazınız ve main içinde 1-50 arasındaki asal sayıları bu fonksiyonla yazdırınız.
= int asalMi(int n) { if (n < 2) return 0; for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0; return 1; } main: for (int k = 1; k <= 50; k++) if (asalMi(k)) printf("%d ", k);. Çıktı: 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47. Puanlama: n < 2 durumu (2), döngü ve erken return (4), main de kullanım (3), çıktı (1).
> Fonksiyonun yazdırmak yerine değer döndürmesi onu tekrar kullanılabilir yapar.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int f(int n) {
    if (n == 0) return 0;
    return n % 10 + f(n / 10);
}
int main(void) { printf("%d", f(9045)); }
```
- 9045
- 5409
* 18
- 4
- 0
> Basamakları özyinelemeli toplar: 5 + 4 + 0 + 9 = 18.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
void yaz(int n) {
    if (n == 0) return;
    printf("%d", n % 2);
    yaz(n / 2);
}
int main(void) { yaz(6); }
```
- 110
* 011
- 6
- 101
- 0110
> 6 % 2 = 0, 3 % 2 = 1, 1 % 2 = 1: ikili gösterimin tersi yazılır (6 = 110).

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int sayac = 0;
int f(int n) {
    sayac++;
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 2);
}
int main(void) { f(5); printf("%d", sayac); }
```
- 5
- 8
* 15
- 9
- 31
> Çağrı sayısı C(n) = C(n−1) + C(n−2) + 1, C(0)=C(1)=1: C(2)=3, C(3)=5, C(4)=9, C(5)=15.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int f(int x) { return x * 2; }
int g(int x) { return x + 3; }
int main(void) { printf("%d", f(g(f(2)))); }
```
- 10
- 11
* 14
- 7
- 13
> f(2) = 4, g(4) = 7, f(7) = 14.

? coktan
Değerle çağırma kullanılan C de iki değişkenin değerini fonksiyonla takas etmek için ne gerekir?
- Fonksiyonun int döndürmesi
- Global değişkenler zorunludur
* Değişkenlerin adreslerinin (işaretçi) gönderilmesi
- static değişkenler
- Fonksiyonun void olması
> swap(&a, &b) ile adresler gönderilir ve fonksiyon *x, *y üzerinden değiştirir.

? dy
Özyinelemeli her fonksiyonun en az bir taban durumu olmalıdır, aksi halde yığın taşması oluşabilir.
= doğru
> Taban durum özyinelemeyi durdurur.

? dy
static anahtar kelimesiyle tanımlanan bir global değişken diğer kaynak dosyalarından erişilebilir hale gelir.
= yanlış
> Global bir değişkende static, erişimi yalnızca tanımlandığı dosyayla sınırlar (iç bağlama).

? klasik
EBOB(a, b) yi özyinelemeli Öklid algoritmasıyla hesaplayan bir fonksiyon yazınız; EKOK(a, b) yi bu fonksiyonu kullanarak hesaplayınız. EBOB(84, 36) için çağrı zincirini gösteriniz.
= int ebob(int a, int b) { if (b == 0) return a; return ebob(b, a % b); } int ekok(int a, int b) { return a / ebob(a, b) * b; }. Çağrı zinciri: ebob(84, 36) → ebob(36, 12) → ebob(12, 0) → 12. EKOK(84, 36) = 84 / 12 · 36 = 252. Puanlama: taban durum (2), özyinelemeli adım (3), EKOK formülü (2), çağrı zinciri (3).
> a / ebob · b sırası, a · b nin taşmasını önlemek için tercih edilir.
