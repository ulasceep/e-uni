# 14. Hafta: Dosya İşlemleri

## kolay

? coktan
C de bir dosyayı açmak için hangi fonksiyon kullanılır?
- open
* fopen
- fileopen
- read
- fcreate
> fopen bir FILE * döndürür; açılamazsa NULL döner.

? coktan
Var olan bir dosyanın sonuna eklemek için hangi kip kullanılır?
- "r"
- "w"
* "a"
- "x"
- "e"
> "a" (append) kipi yazmaları dosyanın sonuna ekler.

? coktan
"w" kipi ile açılan mevcut bir dosyaya ne olur?
- Sonuna eklenir
* İçeriği silinir (dosya sıfırlanır), dosya yoksa oluşturulur
- Sadece okunabilir
- Açılamaz
- Yedeği alınır
> "w" kipi dosyayı yazmak için sıfırdan açar.

? coktan
Dosyaya biçimlendirilmiş metin yazmak için hangi fonksiyon kullanılır?
- printf
* fprintf
- fputc
- fread
- scanf
> fprintf(dosya, "%d\n", x); printf gibi çalışır ama dosyaya yazar.

? coktan
İşi biten dosya hangi fonksiyonla kapatılır?
- close
- end
* fclose
- free
- fend
> fclose tamponları boşaltır ve dosyayı kapatır.

? dy
fopen ile açılan dosyanın NULL olup olmadığı kontrol edilmelidir.
= doğru
> Dosya yoksa, izin yoksa veya disk hatası varsa fopen NULL döndürür.

? dy
"r" kipiyle açılan bir dosyaya fprintf ile yazılabilir.
= yanlış
> "r" yalnızca okuma kipidir; okuma ve yazma için "r+" gerekir.

? klasik
Kullanıcıdan 5 sayı okuyup bunları "sayilar.txt" dosyasına her satıra bir sayı gelecek şekilde yazan programı yazınız. Hata kontrolünü unutmayınız.
= FILE *f = fopen("sayilar.txt", "w"); if (f == NULL) { printf("Dosya acilamadi"); return 1; } for (int i = 0; i < 5; i++) { int x; scanf("%d", &x); fprintf(f, "%d\n", x); } fclose(f);. Puanlama: doğru fopen ve kip (3), NULL kontrolü (2), fprintf döngüsü (3), fclose (2).
> perror("fopen") kullanmak hatanın sebebini de yazdırır.

## orta

? coktan
Bir metin dosyasındaki tüm sayıları dosya sonuna kadar okumak için en doğru döngü hangisidir?
- while (!feof(f)) { fscanf(f, "%d", &x); … }
* while (fscanf(f, "%d", &x) == 1) { … }
- for (;;) fscanf(f, "%d", &x);
- while (fscanf(f, "%d", &x) != 0) { … }
- do { … } while (f != NULL);
> fscanf başarılı okunan öğe sayısını döndürür; EOF ta −1 döner. feof kontrolü son değeri iki kez işleme hatasına yol açar.

? coktan
fgets(buf, 100, f) fonksiyonu hakkında hangisi doğrudur?
- En fazla 100 karakter okur ve '\n' i atar
* En fazla 99 karakter okur, satır sonu karakterini (varsa) buf a dahil eder ve '\0' ekler
- Tüm dosyayı okur
- Boşlukta durur
- Bellek ayırır
> Satır sonundaki '\n' gerekiyorsa ayrıca silinmelidir.

? coktan
İkili (binary) bir dosyaya bir yapı dizisini yazmak için hangi fonksiyon uygundur?
- fprintf
- fputs
* fwrite
- fgets
- putchar
> fwrite(dizi, sizeof(dizi[0]), n, f); bellekteki baytları doğrudan yazar.

? coktan
Aşağıdaki kodun amacı nedir?
```c
int c, n = 0;
while ((c = fgetc(f)) != EOF)
    if (c == '\n') n++;
```
- Karakter sayısını bulur
* Dosyadaki satır sonu karakterlerini (satır sayısını) sayar
- Kelime sayısını bulur
- Dosyayı kopyalar
- Boş satırları siler
> fgetc tek karakter okur; c nin int olması EOF un ayırt edilebilmesi için gereklidir.

? coktan
Dosya konum göstergesini dosyanın başına almak için hangisi kullanılır?
- fclose
* rewind(f) veya fseek(f, 0, SEEK_SET)
- fflush
- ftell
- fopen
> fseek ile istenen konuma gidilir; ftell mevcut konumu verir.

? dy
fgetc nin dönüş değerini char tipinde bir değişkende saklamak, EOF kontrolü için sorun yaratabilir.
= doğru
> EOF (−1) ile 255 değerli bir bayt char a sığdırılınca ayırt edilemeyebilir; int kullanılmalıdır.

? dy
fclose çağrılmadan program sonlanırsa, tampondaki veriler her durumda kaybolur.
= yanlış
> Program exit veya main den return ile normal sonlanırsa açık dosyalar kapatılır ve tamponlar boşaltılır; ancak çökme durumunda veri kaybolabilir. fclose çağırmak yine de doğru uygulamadır.

? klasik
"giris.txt" dosyasının içeriğini "cikis.txt" dosyasına kopyalayan programı yazınız ve kaç karakter kopyalandığını ekrana yazdırınız.
= FILE *g = fopen("giris.txt", "r"); if (!g) { perror("giris"); return 1; } FILE *c = fopen("cikis.txt", "w"); if (!c) { perror("cikis"); fclose(g); return 1; } int ch; long n = 0; while ((ch = fgetc(g)) != EOF) { fputc(ch, c); n++; } fclose(g); fclose(c); printf("%ld karakter kopyalandi", n);. Puanlama: iki dosyanın doğru kiplerle açılması ve kontrolü (3), int ch ile EOF döngüsü (4), sayaç (1), iki dosyanın kapatılması (2).
> İkinci dosya açılamazsa birincinin de kapatılması kaynak sızıntısını önler.

## zor

? coktan
Aşağıdaki kodun hatası nedir?
```c
FILE *f = fopen("a.txt", "r");
int x;
while (!feof(f)) {
    fscanf(f, "%d", &x);
    printf("%d ", x);
}
```
- feof yanlış parametre alır
* feof ancak bir okuma başarısız olduktan sonra doğru döner; son değer iki kez yazdırılabilir (ve fopen NULL kontrolü yoktur)
- fscanf dosyadan okuyamaz
- printf dosyaya yazar
- Hata yoktur
> Okuma fonksiyonunun dönüş değeri döngü koşulu olarak kullanılmalıdır.

? coktan
Bir ikili dosyada her kayıt 40 bayt ise 10. kayda (0 dan sayılırsa) doğrudan gitmek için hangi çağrı kullanılır?
- fseek(f, 10, SEEK_SET)
* fseek(f, 10 * 40L, SEEK_SET)
- fseek(f, 40, SEEK_CUR)
- rewind(f); fseek(f, 10, SEEK_END)
- fread(f, 40, 10)
> Konum bayt cinsindendir: kayıt numarası × kayıt boyutu.

? coktan
Bir dosyanın boyutunu (bayt) bulmanın standart C yolu hangisidir?
- strlen(f)
* fseek(f, 0, SEEK_END); long boyut = ftell(f);
- sizeof(f)
- feof(f) ile saymak
- fclose(f) dönüş değeri
> Dosya sonuna gidilip konum okunur (ikili kipte güvenilirdir).

? coktan
Windows ta metin kipinde ("r") ve ikili kipte ("rb") açılan bir dosyayı okumak arasındaki fark nedir?
- Fark yoktur
* Metin kipinde "\r\n" satır sonları "\n" e dönüştürülür; ikili kipte baytlar olduğu gibi okunur
- İkili kipte sadece sayı okunabilir
- Metin kipinde dosya şifrelenir
- İkili kip daha yavaştır
> Bu yüzden resim gibi ikili veriler "rb"/"wb" ile açılmalıdır.

? coktan
Aşağıdaki kod "veri.bin" dosyasına kaç bayt yazar? (int 4 bayt)
```c
int a[5] = {1, 2, 3, 4, 5};
FILE *f = fopen("veri.bin", "wb");
fwrite(a, sizeof(int), 3, f);
fclose(f);
```
- 5
- 3
* 12
- 20
- 15
> 3 eleman × 4 bayt = 12 bayt.

? dy
fwrite ile bir yapıyı ikili dosyaya yazıp başka bir derleyici/mimaride fread ile okumak her zaman aynı sonucu verir.
= yanlış
> Hizalama (padding), bayt sırası (endianness) ve tip boyutları farklı olabileceğinden taşınabilir değildir.

? dy
fscanf(f, "%s", buf) boyut sınırı verilmezse buf taşabilir; "%99s" gibi bir genişlik kullanmak güvenlidir.
= doğru
> Genişlik belirteci, buf in boyutundan bir eksik olacak şekilde verilmelidir.

? klasik
Her satırında "ad not" (ör. "Ayse 85") bulunan "notlar.txt" dosyasını okuyup sınıf ortalamasını ve en yüksek not alan öğrenciyi yazdıran programı yazınız.
= FILE *f = fopen("notlar.txt", "r"); if (!f) { perror("notlar"); return 1; } char ad[50], enAd[50] = ""; int not, en = -1, n = 0; long top = 0; while (fscanf(f, "%49s %d", ad, &not) == 2) { top += not; n++; if (not > en) { en = not; strcpy(enAd, ad); } } fclose(f); if (n == 0) printf("Kayit yok"); else printf("Ortalama: %.2f En yuksek: %s (%d)", (double)top / n, enAd, en);. Puanlama: dosya açma ve kontrol (2), fscanf dönüşüyle döngü (3), toplam/sayaç ve en yüksek takibi (3), boş dosya kontrolü ve ondalıklı ortalama (2).
> %49s genişliği ad dizisinin taşmasını önler.
