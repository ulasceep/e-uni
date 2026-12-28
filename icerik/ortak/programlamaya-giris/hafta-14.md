# 14. Hafta: Dosya İşlemleri ve Final Tekrarı

## kolay

? coktan
Var olan bir dosyanın içeriğini silmeden sonuna veri eklemek için hangi kip kullanılır?
- "r"
- "w"
- "rb"
- "x"
* "a"
> "a" (append) yazma konumunu dosyanın sonuna getirir.

? coktan
fopen dosyayı açamazsa ne döndürür?
* NULL
- 0 ile dolu bir FILE
- -1
- EOF
- Program otomatik sonlanır
> fopen başarısızlıkta NULL döndürür; her zaman kontrol edilmelidir.

? coktan
Metin dosyasına biçimli yazmak için hangi fonksiyon kullanılır?
- printf
* fprintf
- fscanf
- fgets
- fopen
> fprintf printf gibidir; ilk parametresi FILE işaretçisidir.

? coktan
Açık bir dosyayı kapatan fonksiyon hangisidir?
- fend
- close
* fclose
- fstop
- free
> fclose tampondaki veriyi diske yazar ve dosyayı kapatır.

? coktan
Var olan bir dosya "w" kipiyle açılırsa ne olur?
- Hata verir
- Sonuna eklenir
- Salt okunur açılır
* İçeriği silinir ve baştan yazılır
- Yedeği alınır
> "w" kipi dosyayı sıfırlar.

? coktan
Bir dosyadan satır satır okumak için en uygun fonksiyon hangisidir?
- fgetc
- fprintf
- fputs
- fseek
* fgets
> fgets bir satırı (en fazla verilen boyut − 1 karakter) okur.

? dy
fopen ile "r" kipinde açılmaya çalışılan dosya yoksa yeni bir dosya oluşturulur.
= yanlış
> "r" kipinde dosya yoksa fopen NULL döndürür; "w" ve "a" kipleri dosyayı oluşturur.

? dy
fgetc fonksiyonu dosya sonuna ulaşıldığında EOF değerini döndürür.
= doğru
> EOF genellikle −1'dir; bu yüzden fgetc'nin sonucu int değişkende tutulur.

? klasik
"notlar.txt" dosyasını yazma kipinde açıp üç öğrencinin adını ve notunu ("Ali 70", "Ayse 90", "Can 50") her satıra bir öğrenci gelecek şekilde yazan programı yazınız; dosyanın açılıp açılmadığını kontrol ediniz.
=
```c
FILE *f = fopen("notlar.txt", "w");
if (f == NULL) {
    printf("Acilamadi\n");
    return 1;
}
fprintf(f, "Ali 70\n");
fprintf(f, "Ayse 90\n");
fprintf(f, "Can 50\n");
fclose(f);
```
Puanlama: fopen 2, NULL kontrolü 3, fprintf 3, fclose 2.
> Kontrol, olmayan klasör veya izin sorunlarında programın çökmesini önler.

? klasik
"notlar.txt" dosyasındaki (her satırda ad ve not) kayıtları okuyup öğrenci sayısını ve not ortalamasını yazan programı yazınız. Ali 70, Ayse 90, Can 50 için sonucu veriniz.
=
```c
FILE *f = fopen("notlar.txt", "r");
if (!f)
    return 1;
char ad[20];
int n, top = 0, say = 0;
while (fscanf(f, "%19s %d", ad, &n) == 2) {
    top += n;
    say++;
}
fclose(f);
if (say)
    printf("%d %.2f\n", say, (double)top / say);
```
⇒ 3 öğrenci, ortalama 70.00. Puanlama: açma ve kontrol 2, fscanf döngüsü 4, ortalama 2, sonuç 2.
> fscanf'in dönüş değeri, kaç değerin başarıyla okunduğunu gösterir.

? klasik
"r", "w" ve "a" dosya açma kiplerini, dosyanın var olup olmamasına göre davranışlarıyla karşılaştırınız.
= "r": okuma; dosya yoksa NULL, varsa baştan okunur. "w": yazma; dosya yoksa oluşturulur, varsa içeriği silinir. "a": ekleme; dosya yoksa oluşturulur, varsa yazılanlar sonuna eklenir. Puanlama: her kip 3, düzen 1.
> Kayıt tutan programlarda yanlışlıkla "w" kullanmak tüm eski verileri siler.

? klasik
Bir dosyadaki satır sayısını fgets ile sayan programı yazınız.
=
```c
FILE *f = fopen("veri.txt", "r");
if (!f)
    return 1;
char s[256];
int n = 0;
while (fgets(s, sizeof(s), f) != NULL)
    n++;
fclose(f);
printf("%d\n", n);
```
Puanlama: açma/kontrol 2, döngü 5, kapatma 1, çıktı 2.
> 255 karakterden uzun satırlar birden fazla fgets çağrısında okunacağından bu yöntem kısa satırlar içindir; kesin sayım için '\n' karakterleri sayılır.

? klasik
Kullanıcıdan alınan bir cümleyi "gunluk.txt" dosyasının sonuna, eski kayıtları silmeden ekleyen programı yazınız.
=
```c
char s[200];
fgets(s, sizeof(s), stdin);
FILE *f = fopen("gunluk.txt", "a");
if (!f)
    return 1;
fputs(s, f);
fclose(f);
```
Puanlama: girdi 2, "a" kipi 4, yazma 2, kapatma ve kontrol 2.
> fgets satır sonunu da okuduğu için her kayıt ayrı satıra yazılır.

? klasik
Dosyayla çalışan bir programda fclose çağırmanın neden önemli olduğunu iki maddeyle açıklayınız.
= 1) Yazılan veriler önce bellekteki tampona yazılır; fclose tamponu diske boşaltır. Kapatılmazsa son yazılanlar kaybolabilir. 2) İşletim sistemi aynı anda açık tutulabilecek dosya sayısını sınırlar; kapatılmayan dosyalar kaynak sızıntısına yol açar ve diğer programların dosyaya erişimini engelleyebilir. Puanlama: her madde 5.
> fflush(f) tamponu dosyayı kapatmadan boşaltır.

## orta

? coktan
Dosyadan karakter karakter okurken `c` değişkeni neden int olarak tanımlanmalıdır? `int c; while ((c = fgetc(f)) != EOF)`
* EOF (−1) ile 255 değerli bir karakterin ayırt edilebilmesi için
- char yeterlidir, fark yoktur
- fgetc yalnızca sayı okur
- int daha hızlıdır
- Derleyici zorunlu tutar
> char ile 255 karakteri ve EOF karışabilir ya da EOF hiç yakalanamayabilir.

? coktan
Dosyada "Ali 70\nAyse 90\nCan 50\nDeniz 80\n" yazıyorsa fgetc ile okunan toplam karakter sayısı kaçtır?
- 27
* 31
- 4
- 35
- 22
> 7 + 8 + 7 + 9 = 31 ('\n'ler dahil).

? coktan
`while (fscanf(f, "%d", &x) == 1) { s += x; }` döngüsü dosyada "1 4 9 16 25" varken s'yi kaç yapar (s = 0'dan başlayarak)?
- 25
- 5
* 55
- 30
- 50
> 1 + 4 + 9 + 16 + 25 = 55. {{neden: Dosyadan okunan tüm tam sayıları s toplamına ekle}}

? coktan
`while (!feof(f)) { fscanf(f, "%d", &x); toplam += x; }` kalıbıyla ilgili doğru ifade hangisidir?
- En güvenli okuma yöntemidir
- feof dosyayı kapatır
- Derleme hatası verir
* feof ancak okuma başarısız olduktan sonra doğru döndüğü için son değer iki kez eklenebilir
- Dosya boşsa sonsuz döngüye girer ama doğru sonuç verir
> Okuma fonksiyonunun dönüş değeri kontrol edilmelidir.

? coktan
`fwrite(a, sizeof(int), 3, f);` ile 4 baytlık int'lerden oluşan bir dizi yazılırsa dosyaya kaç bayt yazılır?
- 3
- 4
- 7
- Sayıların basamak sayısı kadar
* 12
> İkili yazmada bellekteki 3 · 4 = 12 bayt aynen yazılır.

? coktan
Bir dosyanın boyutunu bayt cinsinden bulmak için hangi fonksiyon ikilisi kullanılır?
* fseek(f, 0, SEEK_END) ve ftell(f)
- fopen ve fclose
- fgets ve strlen
- fread ve fwrite
- feof ve fgetc
> Dosyanın sonuna gidip konum okunur.

? dy
fscanf, dosya sonuna ulaşıldığında ve hiçbir değer okunamadığında EOF döndürür.
= doğru
> Bu nedenle döngü koşulu beklenen değer sayısıyla (== 2 gibi) karşılaştırılarak yazılmalıdır.

? dy
Metin dosyaları ikili dosyalardan genellikle daha küçüktür ve daha hızlı okunur.
= yanlış
> İkili dosyalar genellikle daha küçük ve hızlıdır; metin dosyaları ise insan tarafından okunabilir ve taşınabilir.

? klasik
Bir metin dosyasının karakter sayısını, satır sayısını ve kelime sayısını (boşluk, sekme veya yeni satırla ayrılmış) fgetc ile tek geçişte sayan programı yazınız.
=
```c
int c, kar = 0, sat = 0, kel = 0, ic = 0;
while ((c = fgetc(f)) != EOF) {
    kar++;
    if (c == '\n')
        sat++;
    if (isspace(c))
        ic = 0;
    else if (!ic) {
        ic = 1;
        kel++;
    }
}
printf("%d %d %d\n", sat, kel, kar);
```
Puanlama: karakter 2, satır 2, kelime (durum değişkeni) 4, int c ve EOF 2.
> Bu program Unix'teki wc komutunun yaptığı işi yapar.

? klasik
"kaynak.txt" dosyasını "hedef.txt" dosyasına küçük harfleri büyük harfe çevirerek kopyalayan programı yazınız. Kaynakta "merhaba\ndunya\n" varsa hedefin içeriğini veriniz.
=
```c
FILE *in = fopen("kaynak.txt", "r"), *out = fopen("hedef.txt", "w");
if (!in || !out)
    return 1;
int c;
while ((c = fgetc(in)) != EOF)
    fputc(toupper(c), out);
fclose(in);
fclose(out);
```
Hedef: "MERHABA\nDUNYA\n". Puanlama: iki dosya ve kontrol 3, döngü 4, dönüştürme 2, kapatma 1.
> Dosyalar okunurken dönüştürülerek başka dosyaya yazılabilir.

? klasik
Bir dosyadaki tam sayıları (boşlukla ayrılmış) okuyup toplamını, ortalamasını ve en büyüğünü bulan programı yazınız. "1 4 9 16 25" için sonuçları veriniz. Dosya boşsa ne yapılmalıdır?
=
```c
int x, s = 0, n = 0, mx;
while (fscanf(f, "%d", &x) == 1) {
    s += x;
    if (n == 0 || x > mx)
        mx = x;
    n++;
}
if (n == 0)
    printf("Dosya bos\n");
else
    printf("%d %.2f %d\n", s, (double)s / n, mx);
```
⇒ 55, 11.00, 25. Puanlama: okuma döngüsü 3, toplam/ortalama 3, en büyük 2, boş dosya 2.
> Boş dosyada n = 0 olduğundan sıfıra bölme önlenmelidir.

? klasik
Ogrenci yapısı (ad, no, ort) dizisini "kayit.txt" dosyasına her satıra bir öğrenci yazacak şekilde kaydeden ve tekrar diziye okuyan iki fonksiyon yazınız.
=
```c
void kaydet(const Ogrenci *s, int n) {
    FILE *f = fopen("kayit.txt", "w");
    if (!f)
        return;
    for (int i = 0; i < n; i++)
        fprintf(f, "%s %d %.2f\n", s[i].ad, s[i].no, s[i].ort);
    fclose(f);
}
int yukle(Ogrenci *s, int max) {
    FILE *f = fopen("kayit.txt", "r");
    if (!f)
        return 0;
    int n = 0;
    while (n < max && fscanf(f, "%19s %d %lf", s[n].ad, &s[n].no, &s[n].ort) == 3)
        n++;
    fclose(f);
    return n;
}
```
Puanlama: kaydet 4, yukle 4, sınır ve kontroller 2.
> Okurken dizinin kapasitesi (max) aşılmamalıdır; double için %lf kullanılır.

? klasik
Bir dosyada belirli bir kelimenin (ör. "hata") kaç satırda geçtiğini bulan programı fgets ve strstr kullanarak yazınız.
=
```c
char s[256];
int n = 0;
while (fgets(s, sizeof(s), f))
    if (strstr(s, "hata") != NULL)
        n++;
printf("%d\n", n);
```
Puanlama: satır döngüsü 4, strstr 4, sayaç ve çıktı 2.
> Bir satırda kelime birden çok kez geçse de bu kod satırı bir kez sayar.

? klasik
Metin dosyası ile ikili dosya arasındaki farkları üç madde hâlinde yazınız ve her biri için uygun kullanım örneği veriniz.
= 1) Metin dosyası karakterlerden oluşur ve bir metin düzenleyiciyle okunabilir; ikili dosya verileri bellekteki hâliyle (bayt olarak) saklar. 2) İkili dosya genellikle daha küçüktür ve dönüşüm gerektirmediği için daha hızlı okunur/yazılır; metin dosyasında sayılar karakterlere çevrilir. 3) Metin dosyaları farklı sistemler arasında daha taşınabilirdir; ikili dosyalar bayt sırası ve tip boyutlarına bağlıdır. Örnekler: metin — ayar, log, CSV; ikili — resim, ses, büyük sayısal veri. Puanlama: her fark 3, örnekler 1.
> İkili dosyalar fread/fwrite, metin dosyaları fprintf/fscanf/fgets ile işlenir.

## zor

? coktan
"notlar.txt" önce "w" kipiyle açılıp yalnızca "x" yazılıp kapatılırsa, eski içeriği 31 karakter olan dosyanın yeni boyutu kaç karakterdir?
- 32
* 1
- 31
- 0
- 2
> "w" kipi eski içeriği siler; yalnızca "x" kalır.

? coktan
Aşağıdaki kodda dosya "abc" içeriyorsa n kaç olur?
```c
int n = 0;
while (!feof(f)) { fgetc(f); n++; }
```
- 3
- 2
* 4
- 0
- Sonsuz döngü
> Üç karakter okunduktan sonra feof henüz doğru değildir; 4. fgetc EOF döndürür ve feof ancak bundan sonra doğru olur.

? coktan
`fread(b, sizeof(int), 3, f)` çağrısı dosyada yalnızca 2 int varsa ne döndürür?
- 3
- 8
- 0
* 2
- EOF
> fread başarıyla okunan eleman sayısını döndürür.

? coktan
Bir programda `FILE *f = fopen("veri.txt", "r"); fscanf(f, "%d", &x);` yazılmış ve dosya mevcut değil. Ne olur?
- x = 0 olur
- fscanf EOF döndürür ve sorun yoktur
- Dosya otomatik oluşturulur
- Derleme hatası
* f NULL olduğu için fscanf tanımsız davranışa yol açar; program büyük olasılıkla çöker
> fopen'ın dönüş değeri kontrol edilmelidir.

? coktan
Final tekrarı: `int a[3] = {1, 2, 3}; int *p = a; printf("%d", *p++ + *p);` için doğru ifade hangisidir?
* p aynı ifadede hem değiştirilip hem okunduğu için davranış tanımsızdır; böyle kod yazılmamalıdır
- Çıktı 3'tür
- Çıktı 2'dir
- Çıktı 4'tür
- Derleme hatası
> p++ ile p'nin ikinci kullanımı arasında sıralama noktası yoktur.

? coktan
Final tekrarı: `char s[] = "abc"; int x = 7 / 2; double y = 7 / 2.0;` için `printf("%zu %d %.1f", strlen(s), x, y);` çıktısı nedir?
- 4 3 3.5
* 3 3 3.5
- 3 3.5 3.5
- 3 3 3.0
- 4 4 3.5
> strlen null'u saymaz; 7 / 2 tam sayı bölmesi; 7 / 2.0 ondalıklı.

? dy
Bir dosya hem okuma hem yazma için "r+" kipiyle açılabilir; bu kipte dosya yoksa oluşturulur.
= yanlış
> "r+" dosyanın var olmasını gerektirir; yoksa NULL döner. Oluşturmak için "w+" veya "a+" kullanılır.

? klasik
Bir sınıfın not dosyasını ("ad not" satırları) okuyup ortalamanın üstündeki öğrencileri "basarili.txt" dosyasına yazan programı yazınız (en fazla 100 öğrenci). Neden verilerin önce bir diziye okunması gerektiğini açıklayınız.
=
```c
typedef struct {
    char ad[20];
    int n;
} K;
K k[100];
int say = 0, top = 0;
while (say < 100 && fscanf(f, "%19s %d", k[say].ad, &k[say].n) == 2)
    top += k[say++].n;
double ort = (double)top / say;
FILE *o = fopen("basarili.txt", "w");
for (int i = 0; i < say; i++)
    if (k[i].n > ort)
        fprintf(o, "%s %d\n", k[i].ad, k[i].n);
fclose(o);
```
Ortalama ancak tüm veriler okunduktan sonra bilinir; ikinci geçiş için veriler bellekte tutulmalıdır (ya da dosya iki kez okunur). Puanlama: okuma 3, ortalama 2, yazma 3, açıklama 2.
> rewind(f) ile dosya başa sarılıp ikinci kez okunabilir.

? klasik
Bir CSV dosyasında her satır "urun,adet,birimFiyat" biçimindedir (ör. "kalem,3,12.50"). Tüm ürünlerin toplam tutarını hesaplayan programı yazınız. "kalem,3,12.50" ve "defter,2,40.00" satırları için sonucu veriniz.
=
```c
char ad[30];
int adet;
double fiyat, toplam = 0;
while (fscanf(f, "%29[^,],%d,%lf\n", ad, &adet, &fiyat) == 3)
    toplam += adet * fiyat;
printf("%.2f\n", toplam);
```
⇒ 37.50 + 80.00 = 117.50. Puanlama: biçim dizisi (%[^,]) 4, döngü 3, hesap 2, sonuç 1.
> %[^,] virgüle kadar olan karakterleri okur; böylece boşluklu ürün adları da okunabilir.

? klasik
Final tekrarı: Aşağıdaki programın çıktısını açıklayarak bulunuz.
```c
int f(int *a, int n) {
    if (n == 0) return 0;
    return a[n - 1] % 2 == 0 ? a[n - 1] + f(a, n - 1) : f(a, n - 1);
}
int main(void) {
    int d[] = {3, 8, 5, 6, 2};
    printf("%d\n", f(d, 5));
}
```
= f, dizinin ilk n elemanındaki çift sayıların toplamını özyinelemeli hesaplar (sondan başlayarak): 2 + 6 + 8 = 16. Çıktı: 16. Puanlama: fonksiyonun amacı 4, özyineleme izlemesi 4, sonuç 2.
> Dizi, işaretçi ve özyineleme birlikte kullanılmıştır.

? klasik
Final tekrarı: Kullanıcıdan N (≤ 50) ve N tane tam sayı okuyup bunları bir diziye alan; diziyi kabarcık sıralamayla sıralayan; ortanca değeri (medyan) hesaplayan ve sıralı diziyi "sirali.txt" dosyasına yazan programı yazınız. 5 sayı {7, 1, 9, 3, 5} için medyanı veriniz.
=
```c
int a[50], n;
scanf("%d", &n);
for (i < n)
    scanf("%d", &a[i]);
```
kabarcık sıralama; double med = (n % 2) ? a[n / 2] : (a[n / 2 − 1] + a[n / 2]) / 2.0; FILE *f = fopen("sirali.txt", "w"); if (f) { for (i < n) fprintf(f, "%d\n", a[i]); fclose(f); } {7, 1, 9, 3, 5} → {1, 3, 5, 7, 9}, medyan 5. Puanlama: okuma 2, sıralama 3, medyan (tek/çift) 3, dosya 2.
> Çift sayıda elemanda medyan ortadaki iki değerin ortalamasıdır.

? klasik
Final tekrarı: Aşağıdaki programdaki tüm hataları bulup düzeltiniz.
```c
#include <stdio.h>
int main(void) {
    FILE *f = fopen("sayi.txt", "r");
    int x, toplam;
    while (!feof(f)) {
        fscanf(f, "%d", x);
        toplam += x;
    }
    printf("%d\n", toplam);
}
```
= 1) fopen'dan sonra NULL kontrolü yok. 2) toplam'a ilk değer verilmemiş (toplam = 0). 3) fscanf'te & eksik (&x). 4) while (!feof(f)) kalıbı son değeri iki kez ekleyebilir; doğrusu while (fscanf(f, "%d", &x) == 1). 5) fclose(f) eksik (ve return 0). Puanlama: her hata 2.
> Bu kısa programda dönemin en sık yapılan beş hatası bir arada bulunuyor.

? klasik
Final tekrarı: Bir yapı (struct Urun { char ad[20]; int stok; double fiyat; }) dizisini işaretçiyle gezerek stokta olmayan ürünleri ekrana yazan ve toplam stok değerini (stok · fiyat) döndüren fonksiyonu yazınız.
=
```c
double stokDegeri(const struct Urun *u, int n) {
    double t = 0;
    for (const struct Urun *p = u; p < u + n; p++) {
        if (p->stok == 0)
            printf("%s tukendi\n", p->ad);
        t += p->stok * p->fiyat;
    }
    return t;
}
```
Puanlama: işaretçiyle gezme 3, -> kullanımı 3, tükenen ürünler 2, toplam 2.
> Yapı, dizi, işaretçi ve const bir arada kullanılmıştır.

? klasik
Final tekrarı: Dönem boyunca öğrenilen üç "parametre gönderme" durumunu karşılaştırınız: (a) int değişken, (b) dizi, (c) struct. Her biri fonksiyona nasıl gider ve fonksiyon içinde yapılan değişiklik çağırana yansır mı?
= (a) int: değer ile gider (kopya); değişiklik yansımaz. Yansıması için adresi (int *) gönderilir. (b) Dizi: ilk elemanın adresi gider (işaretçiye dönüşür); elemanlarda yapılan değişiklik yansır; boyut ayrıca gönderilir. (c) struct: değer ile gider (tüm üyeler kopyalanır); değişiklik yansımaz. Yansıması veya kopyalama maliyetinden kaçınmak için struct * gönderilir. Puanlama: her durum 3, genel ilke 1.
> Kural: C'de her şey değer ile gider; dizilerde giden "değer" bir adrestir.

## kolay

? klasik
1'den 10'a kadar sayıların karelerini her satıra bir sayı olacak şekilde "kareler.txt" dosyasına yazan, ardından dosyayı tekrar açıp sayıların toplamını hesaplayan programı yazınız. Toplamı veriniz.
=
```c
FILE *f = fopen("kareler.txt", "w");
if (!f)
    return 1;
for (int i = 1; i <= 10; i++)
    fprintf(f, "%d\n", i *i);
fclose(f);
f = fopen("kareler.txt", "r");
if (!f)
    return 1;
int x, s = 0;
while (fscanf(f, "%d", &x) == 1)
    s += x;
fclose(f);
printf("%d\n", s);
```
Toplam: 385. Puanlama: yazma 4, okuma ve toplama 4, sonuç 2.
> Aynı dosya önce "w" ile yazılıp kapatılır, sonra "r" ile yeniden açılır.
