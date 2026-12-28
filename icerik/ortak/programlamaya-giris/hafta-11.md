# 11. Hafta: Karakter Dizileri (String)

## kolay

? coktan
C'de bir karakter dizisinin (string) sonunu gösteren karakter hangisidir?
* '\0'
- '\n'
- ' '
- EOF
- '.'
> Null karakter ('\0', değeri 0) dizinin bittiğini gösterir.

? coktan
`char s[] = "merhaba";` için strlen(s) ve sizeof(s) değerleri nedir?
- 7 ve 7
* 7 ve 8
- 8 ve 8
- 8 ve 7
- 7 ve 4
> strlen null'u saymaz (7); dizi null dahil 8 bayttır.

? coktan
İki stringin içeriğinin aynı olup olmadığını doğru biçimde kontrol eden ifade hangisidir?
- s1 == s2
- s1 = s2
* strcmp(s1, s2) == 0
- strcpy(s1, s2)
- strlen(s1) == strlen(s2)
> strcmp eşit stringler için 0 döndürür.

? coktan
`char a[10]; strcpy(a, "kedi"); strcat(a, "ler");` sonrasında a nedir?
- kedi
- ler
- lerkedi
* kediler
- kedi ler
> strcat ikinci stringi birincinin sonuna ekler.

? coktan
Bir karakteri büyük harfe çeviren ctype.h fonksiyonu hangisidir?
- upper
- isupper
- strupr
- capital
* toupper
> toupper harf değilse karakteri değiştirmeden döndürür.

? coktan
`char g[] = "hello"; g[0] = 'j'; printf("%s", g);` çıktısı nedir?
* jello
- hello
- j
- jhello
- Derleme hatası
> Dizinin ilk elemanı değiştirilir.

? dy
'a' ve "a" C'de aynı şeyi ifade eder.
= yanlış
> 'a' tek bir karakterdir; "a" iki elemanlı bir dizidir ('a' ve '\0').

? dy
scanf("%s", ad) ile okunan bir string, ilk boşluk karakterinde okumayı durdurur.
= doğru
> Boşluk içeren satırlar için fgets kullanılır.

? klasik
Kullanıcıdan alınan bir kelimenin uzunluğunu strlen kullanmadan bulan fonksiyonu yazınız. "bilgisayar" için sonucu veriniz.
=
```c
int uzun(const char *s) {
    int n = 0;
    while (s[n] != '\0')
        n++;
    return n;
}
```
"bilgisayar" → 10. Puanlama: döngü koşulu 5, sayaç 3, sonuç 2.
> Null karaktere ulaşana kadar sayılır.

? klasik
Bir cümledeki sesli harflerin (a, e, ı, i, o, ö, u, ü değil, yalnızca İngilizce a, e, i, o, u; büyük/küçük) sayısını bulan kodu yazınız. "Programlama" için sonucu veriniz.
=
```c
int u = 0;
for (int i = 0; s[i]; i++)
    if (strchr("aeiouAEIOU", s[i]))
        u++;
```
"Programlama" → o, a, a, a ⇒ 4. Puanlama: döngü 3, sesli kontrolü 5, sonuç 2.
> strchr karakter listede yoksa NULL döndürür.

? klasik
strlen ve sizeof arasındaki farkı `char t[20] = "abc";` örneğiyle açıklayınız.
= strlen(t) = 3: null'a kadar olan karakter sayısı (çalışma zamanında sayılır). sizeof(t) = 20: dizi için ayrılan bayt miktarı (derleme zamanında belirlenir), içeriğe bağlı değildir. Puanlama: strlen 4, sizeof 4, örnek 2.
> Dizi, içindeki metinden daha büyük olabilir.

? klasik
Bir stringi tamamen büyük harfe çeviren kodu yazınız. "Ankara 06" için sonucu veriniz.
=
```c
for (int i = 0; s[i]; i++)
    s[i] = toupper(s[i]);
```
Sonuç: "ANKARA 06" (rakam ve boşluk değişmez). Puanlama: döngü 4, toupper 4, sonuç 2.
> toupper harf olmayan karakterleri olduğu gibi döndürür.

? klasik
strcpy ve strcat fonksiyonlarının görevini açıklayınız. Hedef dizinin boyutunun yetersiz olması durumunda ne olacağını belirtiniz.
= strcpy(h, k): k'yi null dahil h'ye kopyalar (h'nin eski içeriği silinir). strcat(h, k): k'yi h'nin null'unun olduğu yerden başlayarak ekler. İkisi de hedefin boyutunu kontrol etmez; yer yetmezse dizinin dışına yazılır (tampon taşması), diğer değişkenler bozulur, program çökebilir veya güvenlik açığı oluşur. Puanlama: strcpy 3, strcat 3, taşma 4.
> Güvenli sürümler: strncpy, strncat veya snprintf.

? klasik
Bir string içinde belirli bir karakterin kaç kez geçtiğini sayan `int say(const char *s, char c)` fonksiyonunu yazınız. "banana" içinde 'a' için sonucu veriniz.
=
```c
int say(const char *s, char c) {
    int n = 0;
    for (int i = 0; s[i]; i++)
        if (s[i] == c)
            n++;
    return n;
}
```
"banana" → 3. Puanlama: fonksiyon 7, sonuç 3.
> const, fonksiyonun stringi değiştirmeyeceğini belirtir.

## orta

? coktan
`char h[] = "abcdef"; h[3] = '\0'; printf("%s %zu", h, strlen(h));` çıktısı nedir?
- abcdef 6
* abc 3
- abc 6
- ab 2
- abcd 4
> Null 3. indise yazıldığı için dizi orada biter.

? coktan
`strcmp("Zeynep", "ali")` için doğru ifade hangisidir?
- Pozitif döndürür; Z alfabede sondadır
- 0 döndürür
* Negatif bir değer döndürür; 'Z' (90) 'a'dan (97) küçüktür
- Uzunluklar karşılaştırılır
- Derleme hatası
> strcmp ASCII kodlarını karşılaştırır; büyük harfler küçüklerden önce gelir.

? coktan
`char cmp1[] = "abc", cmp2[] = "abc"; printf("%d %d", cmp1 == cmp2, strcmp(cmp1, cmp2) == 0);` çıktısı nedir?
- 1 1
- 1 0
- 0 0
* 0 1
- Derleme hatası
> == iki farklı dizinin adreslerini karşılaştırır (farklıdır); strcmp içerikleri karşılaştırır.

? coktan
`char r[] = "Merhaba"; printf("%s", r + 3);` çıktısı nedir?
- Mer
- rhaba
- h
- Merhaba3
* haba
> r + 3, 3 numaralı karakterin adresidir; yazdırma oradan başlar.

? coktan
`char m[] = "12345"; int v = 0; for (int i = 0; m[i]; i++) v = v * 10 + (m[i] - '0');` sonrasında v + 1 kaçtır?
* 12346
- 123451
- 6
- 16
- 50
> String sayıya çevrilir (12345); 1 eklenir.

? coktan
`char nn[10] = "ab"; strncat(nn, "cdefgh", 3);` sonrasında nn nedir?
- abcdefgh
* abcde
- abc
- cde
- abcd
> En fazla 3 karakter ("cde") eklenir ve sonuna null konur.

? dy
`char s[5] = "kitap";` tanımı null karakter için yer bırakmadığından s güvenli bir string olarak kullanılamaz.
= doğru
> "kitap" 5 harf + '\0' = 6 bayt gerektirir; null eklenmez ve string fonksiyonları dizinin dışını okur.

? dy
toupper('5') çağrısı bir hata oluşturur.
= yanlış
> Harf olmayan karakterler değiştirilmeden döndürülür: '5'.

? klasik
Bir stringi yerinde ters çeviren `void ters(char s[])` fonksiyonunu yazınız. "abc" ve "kayak" için sonuçları veriniz.
=
```c
void ters(char s[]) {
    for (int i = 0, j = strlen(s) - 1; i < j; i++, j--) {
        char t = s[i];
        s[i] = s[j];
        s[j] = t;
    }
}
```
"abc" → "cba"; "kayak" → "kayak" (palindrom). Puanlama: iki indis 3, takas 4, sonuçlar 3.
> Null karakter yerinde kalmalıdır; bu yüzden j strlen − 1'den başlar.

? klasik
Bir kelimenin palindrom olup olmadığını döndüren fonksiyonu yazınız (büyük/küçük harf duyarsız). "Kayak" ve "kayik" için sonuçları veriniz.
=
```c
int pal(const char *s) {
    int n = strlen(s);
    for (int i = 0; i < n / 2; i++)
        if (tolower(s[i]) != tolower(s[n - 1 - i]))
            return 0;
    return 1;
}
```
"Kayak" → 1, "kayik" → 0. Puanlama: karşılaştırma döngüsü 5, tolower 3, sonuçlar 2.
> tolower ile karşılaştırma büyük/küçük harf farkını ortadan kaldırır.

? klasik
Bir cümledeki kelime sayısını bulan kodu yazınız; kelimeler arasında birden fazla boşluk ve baştaki/sondaki boşluklar olabilir. `"  bir  iki uc  "` için sonucu veriniz.
=
```c
int k = 0, ic = 0;
for (int i = 0; s[i]; i++) {
    if (s[i] != ' ' && !ic) {
        k++;
        ic = 1;
    } else if (s[i] == ' ')
        ic = 0;
}
```
Sonuç: 3. Puanlama: durum değişkeni 4, koşullar 4, sonuç 2.
> Yalnızca boşlukları sayıp 1 eklemek, fazladan boşluklarda yanlış sonuç verir.

? klasik
Kendi strcmp fonksiyonunuzu yazınız: `int karsilastir(const char *a, const char *b)` eşitse 0, a önce gelirse negatif, sonra gelirse pozitif döndürsün.
=
```c
int karsilastir(const char *a, const char *b) {
    int i = 0;
    while (a[i] && a[i] == b[i])
        i++;
    return (unsigned char)a[i] - (unsigned char)b[i];
}
```
İlk farklı karakterin kod farkı döndürülür; biri bittiyse null (0) ile karşılaştırılır, kısa olan önce gelir ("ab" < "abc"). Puanlama: döngü 5, dönüş değeri 3, kısa string durumu 2.
> unsigned char dönüşümü, 127'den büyük kodlu karakterlerde doğru sıralamayı sağlar.

? klasik
fgets ile boşluk içeren bir ad-soyad okuyup sondaki '\n' karakterini silen ve "Merhaba, Ad Soyad!" yazan kodu yazınız. gets'in neden kullanılmaması gerektiğini açıklayınız.
=
```c
char ad[50];
fgets(ad, sizeof(ad), stdin);
ad[strcspn(ad, "\n")] = '\0';
printf("Merhaba, %s!\n", ad);
```
gets dizinin boyutunu bilmez; kullanıcı uzun bir satır girerse dizinin dışına yazar (tampon taşması); bu nedenle C11'de standarttan kaldırılmıştır. Puanlama: fgets 3, '\n' silme 3, çıktı 1, gets açıklaması 3.
> fgets en fazla boyut − 1 karakter okur ve her zaman null ekler.

? klasik
Bir stringdeki rakamların toplamını bulan kodu yazınız. "a1b2c3" için sonucu veriniz.
=
```c
int t = 0;
for (int i = 0; s[i]; i++)
    if (isdigit(s[i]))
        t += s[i] - '0';
```
Sonuç: 6. Puanlama: isdigit 3, karakter → sayı dönüşümü 4, sonuç 3.
> '0' çıkarılarak rakam karakteri sayısal değerine çevrilir.

## zor

? coktan
`"ankara"[2]` ve `"ankara"[6]` ifadelerinin değerleri nedir?
- 'n' ve 'a'
- 'k' ve tanımsız
* 'k' ve '\0' (0)
- 'a' ve '\0'
- Derleme hatası
> String sabiti de bir dizidir; 6. indis sondaki null karakterdir.

? coktan
Sezar şifresiyle (3 kaydırma, küçük harfler için (c − 'a' + 3) % 26 + 'a') "xyz" ne olur?
- bcd
- yza
- {|}
* abc
- xyz
> 23 + 3 = 26 % 26 = 0 → 'a'; mod işlemi alfabenin başına döndürür.

? coktan
`printf("%d", (int)strlen("a\tb\n"));` çıktısı nedir?
- 6
- 3
- 5
- 2
* 4
> Kaçış dizileri tek karakterdir: a, \t, b, \n.

? coktan
`char sp[] = "a,b,,c";` stringi strtok(sp, ",") ile parçalanırsa kaç parça elde edilir?
* 3
- 4
- 5
- 2
- 6
> strtok art arda gelen ayırıcıları tek ayırıcı gibi atlar: "a", "b", "c".

? coktan
`char frek[26] = {0}; char z[] = "programlama"; for (i) frek[z[i] − 'a']++;` sonrasında frek['a' − 'a'], frek['m' − 'a'], frek['r' − 'a'] nedir?
- 2 2 2
* 3 2 2
- 3 1 2
- 4 2 1
- 3 2 1
> p-r-o-g-r-a-m-l-a-m-a: a 3 kez, m 2 kez, r 2 kez.

? coktan
Aşağıdakilerden hangisi tampon taşmasına (buffer overflow) yol açabilir?
- fgets(s, sizeof(s), stdin)
- scanf("%19s", s) (s 20 baytlık)
* strcpy(s, kullaniciGirdisi) (girdinin uzunluğu kontrol edilmeden)
- strncpy(s, k, sizeof(s) − 1)
- snprintf(s, sizeof(s), "%s", k)
> strcpy hedefin boyutunu bilmez; uzun girdi dizinin dışına yazılır.

? dy
İki kelime aynı harflerden aynı sayıda içeriyorsa birbirinin anagramıdır; bu, 26 elemanlı frekans dizileri karşılaştırılarak kontrol edilebilir.
= doğru
> "listen" ve "silent" frekansları aynıdır.

? klasik
Bir cümlede her kelimenin ilk harfini büyük harf yapan kodu yazınız. "hello world" için sonucu veriniz.
=
```c
if (s[0])
    s[0] = toupper(s[0]);
for (int i = 1; s[i]; i++)
    if (s[i - 1] == ' ')
        s[i] = toupper(s[i]);
```
Sonuç: "Hello World". Puanlama: ilk karakter 3, boşluk sonrası kontrol 5, sonuç 2.
> Bir karakterin kelime başı olması, solundaki karakterin boşluk olmasıyla anlaşılır.

? klasik
Sezar şifreleme fonksiyonunu büyük ve küçük harfleri ayrı ayrı ele alarak (diğer karakterler değişmesin) yazınız. "Sezar" kelimesini 3 kaydırmayla şifreleyiniz ve çözme işleminin nasıl yapılacağını belirtiniz.
=
```c
void sezar(char s[], int k) {
    for (int i = 0; s[i]; i++) {
        if (islower(s[i]))
            s[i] = (s[i] - 'a' + k) % 26 + 'a';
        else if (isupper(s[i]))
            s[i] = (s[i] - 'A' + k) % 26 + 'A';
    }
}
```
"Sezar" → "Vhcdu". Çözme: sezar(s, 26 − k) (k = 3 için 23 kaydırma). Puanlama: küçük harf 3, büyük harf 3, örnek 2, çözme 2.
> Negatif kaydırmada % sonucu negatif olabileceği için 26 − k kullanmak güvenlidir.

? klasik
İki kelimenin anagram olup olmadığını frekans dizisiyle kontrol eden fonksiyonu yazınız. "listen" / "silent" ve "kedi" / "kede" için sonuçları veriniz.
=
```c
int anagram(const char *a, const char *b) {
    int f[26] = {0};
    for (int i = 0; a[i]; i++)
        f[a[i] - 'a']++;
    for (int i = 0; b[i]; i++)
        f[b[i] - 'a']--;
    for (int i = 0; i < 26; i++)
        if (f[i])
            return 0;
    return 1;
}
```
listen/silent → 1; kedi/kede → 0. Puanlama: artırma/azaltma 5, kontrol 3, sonuçlar 2.
> Tek bir dizi kullanıp birinde artırıp diğerinde azaltmak, iki dizi karşılaştırmaktan daha kısadır.

? klasik
Bir stringdeki tüm boşlukları (ek dizi kullanmadan) silen fonksiyonu yazınız. `"a b  c"` için sonucu veriniz.
=
```c
void bosluksuz(char s[]) {
    int k = 0;
    for (int i = 0; s[i]; i++)
        if (s[i] != ' ')
            s[k++] = s[i];
    s[k] = '\0';
}
```
Sonuç: "abc". Puanlama: iki indis yöntemi 5, null ekleme 3, sonuç 2.
> Okuma indisi (i) her zaman yazma indisinden (k) önde veya eşit olduğu için aynı dizi üzerinde güvenle çalışılır.

? klasik
Kendi strcat fonksiyonunuzu (`void ekle(char hedef[], const char kaynak[])`) yazınız ve hedef dizinin yeterli boyutta olması gerektiğini neden fonksiyonun kontrol edemediğini açıklayınız.
=
```c
void ekle(char h[], const char k[]) {
    int i = 0, j = 0;
    while (h[i])
        i++;
    while (k[j])
        h[i++] = k[j++];
    h[i] = '\0';
}
```
Fonksiyona yalnızca dizinin adresi gelir; dizinin ne kadar yer ayrıldığı bilgisi aktarılmaz (sizeof işaretçinin boyutunu verir). Bu yüzden boyutu ayrı bir parametre olarak almak gerekir (strncat gibi). Puanlama: sona gitme 3, kopyalama 3, null 1, açıklama 3.
> Güvenli API'ler her zaman hedef boyutunu da parametre olarak alır.

? klasik
"gg/aa/yyyy" biçimindeki bir tarih stringinden (ör. "15/06/2000") gün, ay ve yılı tam sayı olarak ayıklayan kodu, sscanf kullanmadan karakter işlemleriyle yazınız.
=
```c
int g = (s[0] - '0') * 10 + (s[1] - '0');
int a = (s[3] - '0') * 10 + (s[4] - '0');
int y = 0;
for (int i = 6; i < 10; i++)
    y = y * 10 + (s[i] - '0');
```
"15/06/2000" → 15, 6, 2000. Puanlama: gün 3, ay 3, yıl 3, sonuç 1.
> Aynı iş sscanf(s, "%d/%d/%d", &g, &a, &y) ile tek satırda da yapılabilir.

? klasik
Bir stringde en sık geçen küçük harfi ve kaç kez geçtiğini bulan kodu yazınız. "programlama" için sonucu veriniz.
=
```c
int f[26] = {0};
for (i)
    if (islower(s[i]))
        f[s[i] - 'a']++;
int en = 0;
for (int k = 1; k < 26; k++)
    if (f[k] > f[en])
        en = k;
printf("%c %d\n", 'a' + en, f[en]);
```
Sonuç: a, 3 kez. Puanlama: frekans 4, en büyüğü bulma 4, sonuç 2.
> Eşitlikte alfabede önce gelen harf seçilir (> kullanıldığı için).

? klasik
Kullanıcının girdiği bir şifrenin güçlü olup olmadığını kontrol eden fonksiyonu yazınız: en az 8 karakter, en az bir büyük harf, bir küçük harf ve bir rakam içermeli. "Abc12345" ve "abc12345" için sonuçları veriniz.
=
```c
int guclu(const char *s) {
    int b = 0, k = 0, r = 0;
    if (strlen(s) < 8)
        return 0;
    for (int i = 0; s[i]; i++) {
        if (isupper(s[i]))
            b = 1;
        else if (islower(s[i]))
            k = 1;
        else if (isdigit(s[i]))
            r = 1;
    }
    return b && k && r;
}
```
"Abc12345" → 1; "abc12345" → 0 (büyük harf yok). Puanlama: uzunluk 2, bayraklar 5, sonuç ifadesi 1, örnekler 2.
> Bayrak değişkenleri, bir özelliğin en az bir kez görülüp görülmediğini tutar.
