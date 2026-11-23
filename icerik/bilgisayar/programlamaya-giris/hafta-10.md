# 10. Hafta: Çok Boyutlu Diziler ve Karakter Dizileri

## kolay

? coktan
C de bir karakter dizisinin (string) sonunu ne belirtir?
- Boşluk karakteri
- '\n'
* '\0' (null karakter)
- EOF
- '.'
> String fonksiyonları '\0' görene kadar çalışır.

? coktan
`char s[] = "kedi";` dizisi bellekte kaç bayt yer kaplar?
- 4
* 5
- 6
- 8
- 1
> 4 harf + sonlandırıcı '\0' = 5.

? coktan
İki string i karşılaştırmak için hangi fonksiyon kullanılır?
- strcpy
- strcat
* strcmp
- strlen
- ==
> strcmp eşitse 0, ilk fark eden karakter küçükse negatif, büyükse pozitif döndürür.

? coktan
`int m[3][4];` matrisinde kaç eleman vardır?
- 7
* 12
- 3
- 4
- 16
> 3 satır × 4 sütun = 12.

? coktan
`strlen("Merhaba")` ne döndürür?
- 8
* 7
- 6
- 0
- 1
> strlen sonlandırıcı '\0' ı saymaz.

? dy
`char s[10]; s = "ali";` ataması C de geçerlidir.
= yanlış
> Dizilere atama yapılamaz; strcpy(s, "ali") kullanılmalıdır.

? dy
`int m[2][3] = {{1,2,3},{4,5,6}};` tanımında m[1][0] elemanının değeri 4 tür.
= doğru
> İkinci satırın (indeks 1) ilk elemanıdır.

? klasik
3×3 bir matrisin köşegen elemanlarının toplamını hesaplayan programı yazınız.
= int m[3][3]; iç içe döngüyle okunur: for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &m[i][j]); int t = 0; for (i = 0; i < 3; i++) t += m[i][i]; printf("%d", t);. Köşegen elemanlarda satır ve sütun indeksi eşittir. Puanlama: matris okuma (4), köşegen toplamı (4), çıktı (2).
> Ters köşegen için m[i][2 − i] kullanılır.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int s = 0;
for (int j = 0; j < 3; j++) s += m[1][j];
printf("%d", s);
```
- 6
* 15
- 21
- 12
- 5
> İkinci satır: 4 + 5 + 6 = 15.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
char s[20] = "Ana";
strcat(s, "kara");
printf("%s %zu", s, strlen(s));
```
- Ana 3
- kara 4
* Anakara 7
- Ana kara 8
- Anakara 8
> strcat ikinci string i birincinin sonuna ekler.

? coktan
`strcmp("elma", "armut")` ifadesinin işareti nedir?
- Negatif
- Sıfır
* Pozitif
- Tanımsız
- Her zaman 1
> İlk karakterler 'e' (101) ve 'a' (97); 'e' > 'a' olduğundan pozitif değer döner.

? coktan
Aşağıdaki kod "merhaba" için ne yazdırır?
```c
char s[] = "merhaba";
int c = 0;
for (int i = 0; s[i] != '\0'; i++)
    if (s[i] == 'a') c++;
printf("%d", c);
```
- 1
* 2
- 3
- 7
- 0
> 'a' harfi iki kez geçer.

? coktan
Kullanıcıdan boşluk içeren bir satır okumak için hangisi daha güvenlidir?
- scanf("%s", s);
* fgets(s, sizeof(s), stdin);
- gets(s);
- getchar();
- scanf("%c", s);
> scanf("%s") boşlukta durur; gets taşma kontrolü yapmadığı için standarttan kaldırılmıştır.

? dy
`toupper('k')` fonksiyonu 'K' döndürür.
= doğru
> ctype.h içindeki toupper küçük harfi büyük harfe çevirir.

? dy
`char s[5] = "Merhaba";` tanımı güvenlidir.
= yanlış
> "Merhaba" 8 bayt gerektirir; 5 baytlık diziye sığmaz.

? klasik
Bir string in palindrom (tersten okunuşu aynı) olup olmadığını kontrol eden `int palindromMu(const char *s)` fonksiyonunu yazınız.
= int palindromMu(const char *s) { int i = 0, j = strlen(s) - 1; while (i < j) { if (s[i] != s[j]) return 0; i++; j--; } return 1; }. Örnek: "kayak" → 1, "kitap" → 0. Puanlama: iki uçtan karşılaştırma (5), doğru durma koşulu (2), dönüş değerleri (2), örnek (1).
> Büyük/küçük harf duyarsız kontrol için tolower ile karşılaştırma yapılabilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
int m[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
int s = 0;
for (int i = 0; i < 3; i++) s += m[i][2 - i];
printf("%d", s);
```
* 15
- 12
- 18
- 9
- 24
> m[0][2] + m[1][1] + m[2][0] = 3 + 5 + 7 = 15.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
char s[] = "abcdef";
s[3] = '\0';
printf("%s %zu", s, sizeof(s));
```
- abcdef 7
* abc 7
- abc 4
- abc 3
- abcdef 6
> printf ilk '\0' da durur; sizeof dizinin tanımlandığı boyutu (7) verir.

? coktan
İki n×n matrisin çarpımını hesaplayan standart algoritmanın karmaşıklığı nedir?
- O(n)
- O(n²)
* O(n³)
- O(n log n)
- O(2ⁿ)
> Her n² sonuç elemanı için n çarpma toplamı yapılır.

? coktan
Aşağıdaki fonksiyon ne yapar?
```c
void f(char *s) {
    int j = 0;
    for (int i = 0; s[i]; i++)
        if (s[i] != ' ') s[j++] = s[i];
    s[j] = '\0';
}
```
- Boşlukları alt çizgiye çevirir
* String deki tüm boşlukları siler
- String i ters çevirir
- İlk boşlukta kesip bırakır
- Kelime sayısını bulur
> Boşluk olmayan karakterler başa kaydırılır ve yeni sonlandırıcı eklenir.

? coktan
`int m[3][4];` dizisinde m[1][2] elemanı, dizinin başından itibaren kaçıncı int tir? (0 dan sayılırsa)
- 5
* 6
- 7
- 9
- 3
> Satır öncelikli: 1 × 4 + 2 = 6.

? dy
Fonksiyona iki boyutlu dizi gönderilirken ikinci (sütun) boyutun belirtilmesi zorunludur: `void f(int m[][4], int satir)`.
= doğru
> Derleyici adres hesabı için satır uzunluğunu bilmelidir.

? dy
`strcpy(hedef, kaynak)` hedef dizinin yeterli büyüklükte olup olmadığını kontrol eder.
= yanlış
> strcpy boyut kontrolü yapmaz; taşma riskine karşı strncpy veya snprintf gibi sınırlı fonksiyonlar tercih edilir.

? klasik
Bir cümledeki kelime sayısını bulan fonksiyonu yazınız. Kelimeler arasında birden fazla boşluk ve cümlenin başında/sonunda boşluk olabileceğini hesaba katınız.
= int kelimeSay(const char *s) { int sayi = 0, icinde = 0; for (int i = 0; s[i]; i++) { if (s[i] == ' ' || s[i] == '\t' || s[i] == '\n') icinde = 0; else if (!icinde) { icinde = 1; sayi++; } } return sayi; }. Bir kelimeye boşluk olmayan bir karaktere geçişte başlandığı kabul edilir; böylece fazla boşluklar sayıyı etkilemez. Örnek: "  Bugun  hava guzel " → 3. Puanlama: durum (içinde/dışında) mantığı (5), çoklu boşluk ve uç durumlar (3), örnek (2).
> Sadece boşlukları sayıp 1 eklemek, çoklu boşlukta yanlış sonuç verir.
