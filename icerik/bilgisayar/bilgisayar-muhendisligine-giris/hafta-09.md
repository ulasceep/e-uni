# 9. Hafta: Programlama Dillerine Genel Bakış

## kolay

? coktan
Assembly dilini makine diline çeviren program hangisidir?
* Assembler
- Derleyici
- Yorumlayıcı
- Bağlayıcı
- Ön işlemci
> Simgesel komutlar birebir makine koduna dönüşür.

? coktan
Aşağıdakilerden hangisi genellikle yorumlanan bir dildir?
- C
* Python
- C++
- Rust
- Go
> Python kaynak kodu yorumlayıcı tarafından çalıştırılır (önce bayt koda çevrilir).

? coktan
C'de `int x = 7 / 2;` ifadesinden sonra x'in değeri nedir?
- 3,5
- 4
* 3
- 3,0
- Hata verir
> Tam sayı bölmesi kesirli kısmı atar.

? coktan
Programın çalıştığı ama yanlış sonuç ürettiği hata türü hangisidir?
- Sözdizimi hatası
- Derleme hatası
- Bağlama hatası
* Mantık hatası
- Çalışma zamanı hatası
> Derleyici bu hatayı yakalayamaz.

? coktan
SQL hangi programlama paradigmasına örnektir?
- Yordamsal
- Nesne yönelimli
- Mantıksal
- Assembly
* Bildirimsel
> Ne istendiği yazılır, nasıl bulunacağı veritabanına bırakılır.

? dy
Derlenen bir programın her farklı işlemci mimarisi/işletim sistemi için yeniden derlenmesi gerekir.
= doğru
> Makine kodu mimariye özgüdür.

? klasik
Makine dili, assembly ve yüksek seviyeli dilleri okunabilirlik, taşınabilirlik ve donanım denetimi açısından karşılaştırınız. Her biri için bir kullanım alanı örneği veriniz.
= Makine dili: ikili kodlar, okunması çok zor, işlemciye özgü (taşınamaz), tam denetim; doğrudan işlemcinin çalıştırdığı kod. Assembly: simgesel komutlar (MOV, ADD), biraz okunabilir, yine işlemciye özgü, tam denetim; gömülü sistemlerde zaman kritik kodlar, işletim sistemi önyükleyicisi. Yüksek seviyeli: insana yakın, taşınabilir (derleyici/yorumlayıcı ile), donanım ayrıntıları gizli; uygulama geliştirme (Python ile veri analizi, Java ile kurumsal yazılım). Puanlama: her düzey 3, genel değerlendirme 1.
> Düzey yükseldikçe programcı verimliliği artar, donanım üzerindeki ince denetim azalır.

? klasik
Derleyici ile yorumlayıcıyı çeviri biçimi, çalışma hızı, hata bildirimi ve taşınabilirlik açısından karşılaştırınız. Java'nın neden "karma" yaklaşım kullandığını açıklayınız.
= Derleyici programın tamamını bir kez makine koduna çevirir; çalıştırma hızlıdır; tüm sözdizimi hataları derlemede bildirilir; her platform için yeniden derlemek gerekir. Yorumlayıcı kodu her çalıştırmada satır satır çevirip çalıştırır; daha yavaştır; hata, hatalı satıra gelince bildirilir; yorumlayıcısı olan her platformda kod değiştirilmeden çalışır. Java kaynak kodu platformdan bağımsız bayt koda derler; bayt kodu her platformdaki JVM çalıştırır (yorumlar veya JIT ile makine koduna çevirir). Böylece hem taşınabilirlik ("bir kez yaz, her yerde çalıştır") hem de iyi performans sağlanır. Puanlama: dört karşılaştırma 6, Java 4.
> JIT (tam zamanında) derleme, sık çalışan kodu çalışma sırasında makine koduna çevirir.

? klasik
Bir C programının kaynak koddan çalıştırılabilir dosyaya dönüşme aşamalarını (ön işlemci, derleyici, assembler, bağlayıcı) sırayla açıklayınız. `printf` fonksiyonunun kodu hangi aşamada programa eklenir?
= (1) Ön işlemci: #include dosyalarını ekler, #define makrolarını açar, yorumları siler. (2) Derleyici: C kodunu sözdizimi ve tip denetiminden geçirip assembly'ye çevirir. (3) Assembler: assembly'yi nesne koduna (.o, makine kodu ama henüz eksik adresli) çevirir. (4) Bağlayıcı: nesne dosyalarını ve kütüphaneleri birleştirip adresleri çözer, çalıştırılabilir dosyayı üretir. printf'in kodu standart C kütüphanesindedir; bağlayıcı aşamasında (statik veya dinamik olarak) bağlanır; stdio.h yalnızca bildirimini içerir. Puanlama: dört aşama 2'şer, printf 2.
> printf tanımsız olsaydı hata derleme değil bağlama (linker) aşamasında görülürdü.

? klasik
Yordamsal, nesne yönelimli, fonksiyonel ve mantıksal paradigmaları temel fikirleri ve birer dil örneğiyle açıklayınız.
= Yordamsal: program, durumu değiştiren adım adım komutlar ve fonksiyonlardan oluşur (C, Pascal). Nesne yönelimli: veri ve onu işleyen davranış nesnelerde birleşir; sınıf, kalıtım, kapsülleme ve çok biçimlilik kullanılır (Java, C++). Fonksiyonel: hesaplama fonksiyonların uygulanmasıdır; yan etkiden kaçınılır, veri değişmezdir, fonksiyonlar değer gibi aktarılır (Haskell, Lisp). Mantıksal: gerçekler ve kurallar tanımlanır, sistem sorguları çıkarımla yanıtlar (Prolog). Puanlama: her paradigma 2,5.
> Python ve JavaScript gibi diller birden çok paradigmayı destekler (çok paradigmalı).

? klasik
Aşağıdaki hataları sözdizimi, çalışma zamanı ve mantık hatası olarak sınıflandırıp düzeltiniz: (a) `printf("Merhaba")` satırının sonunda `;` yok; (b) n sayının ortalaması için `ort = toplam / (n - 1);` yazılmış; (c) kullanıcı bölen olarak 0 girince program çöküyor; (d) 1'den 10'a toplam için `for (i = 1; i < 10; i++)` kullanılmış.
= (a) Sözdizimi: `printf("Merhaba");`. (b) Mantık: `ort = toplam / n;` (tam sayıysa (double) dönüşümü de gerekebilir). (c) Çalışma zamanı: bölmeden önce `if (b != 0)` denetimi eklenmeli. (d) Mantık (bir eksik döngü, "off-by-one"): `i <= 10`. Puanlama: her şık için sınıf 1,5 + düzeltme 1.
> Sınır koşulları (<, <=) en sık yapılan mantık hatalarındandır.

? klasik
Aşağıdaki C kodunun çıktısını bulunuz ve her satırı açıklayınız.
```c
int x = 7 / 2;
double y = 7 / 2;
double z = 7.0 / 2;
printf("%d %.1f %.1f\n", x, y, z);
```
= Çıktı: `3 3.0 3.5`. x: iki tam sayının bölmesi tam sayıdır, kesir atılır ⇒ 3. y: sağ taraf önce tam sayı bölmesiyle 3 olarak hesaplanır, sonra double'a çevrilir ⇒ 3.0. z: 7.0 gerçel olduğu için bölme gerçel yapılır ⇒ 3.5. Puanlama: çıktı 4, üç açıklama 2'şer.
> Atanan değişkenin tipi, sağ taraftaki işlemin tipini değiştirmez.

? klasik
Aşağıdaki C kodunun çıktısını bulunuz; döngünün kaç kez çalıştığını ve döngüden çıkıldığında i'nin değerini açıklayınız.
```c
int s = 0, i;
for (i = 1; i <= 10; i += 3)
    s += i;
printf("%d %d\n", s, i);
```
= i = 1, 4, 7, 10 değerleri için gövde çalışır (4 kez): s = 1 + 4 + 7 + 10 = 22. i = 13 olunca koşul (13 ≤ 10) yanlış ⇒ döngü biter. Çıktı: `22 13`. Puanlama: değerler 4, çıktı 4, i'nin son değeri açıklaması 2. {{neden: i değerini üçer artırarak s toplamına ekle ¦ Son artırmadan sonra döngü koşulunu denetle ¦ }}
> Döngü değişkeni, koşulu ilk kez sağlamayan değerde kalır.

## orta

? coktan
Python'da `-7 // 2` ifadesinin değeri nedir?
* −4
- −3
- −3,5
- 3
- 4
> // aşağı (−∞ yönüne) yuvarlar.

? coktan
C'de `int a = 5, b, c; b = a++; c = ++a;` sonrasında a, b, c nedir?
- 6, 5, 6
* 7, 5, 7
- 7, 6, 7
- 6, 6, 7
- 7, 5, 6
> b eski değeri (5) alır; ++a önce 7 yapar.

? coktan
Python'da `x = [1, 2, 3]; y = x; y.append(4); print(x)` çıktısı nedir?
- [1, 2, 3]
- [4]
* [1, 2, 3, 4]
- Hata
- [1, 2, 3, [4]]
> y ve x aynı listeyi gösterir.

? coktan
Java kaynak kodu derlendiğinde ne üretilir?
- Doğrudan x86 makine kodu
- Assembly kodu
- C kodu
* JVM'nin çalıştırdığı bayt kodu
- HTML
> .class dosyaları platformdan bağımsızdır.

? coktan
Tanımsız bir fonksiyon çağrıldığında (bildirimi var, tanımı hiçbir dosyada yok) C'de hata hangi aşamada görülür?
- Ön işlemci
- Derleme
- Çalışma zamanı
- Hiç görülmez
* Bağlama (linker)
> "undefined reference" bağlayıcı hatasıdır.

? dy
Python dinamik tiplidir; aynı değişkene önce tam sayı sonra metin atanabilir.
= doğru
> Tip değere bağlıdır.

? klasik
Aşağıdaki C kodunun çıktısını bulunuz ve `switch` yapısındaki "düşme (fall-through)" davranışını açıklayınız. Yalnızca "iki" yazdırması için kodu düzeltiniz.
```c
int k = 2;
switch (k) {
    case 1: printf("bir ");
    case 2: printf("iki ");
    case 3: printf("uc "); break;
    default: printf("diger");
}
```
= Çıktı: `iki uc `. k = 2 ile case 2'ye atlanır; break olmadığı için case 3'ün komutları da çalışır, oradaki break ile çıkılır; default çalışmaz. Düzeltme: case 2 satırını `case 2: printf("iki "); break;` yapmak (her durumun sonuna break koymak). Puanlama: çıktı 4, açıklama 3, düzeltme 3.
> Fall-through bilinçli kullanıldığında birden çok durum aynı kodu paylaşabilir (case 'a': case 'A': …).

? klasik
Aşağıdaki işlemlerin sonuçlarını C ve Python için ayrı ayrı bulunuz ve farkları açıklayınız: (a) 7 / 2 (b) −7 / 2 (C) ve −7 // 2 (Python) (c) −7 % 3.
= (a) C: 3 (tam sayı bölmesi); Python: 3.5 (/ her zaman gerçel bölme). (b) C: −3 (sıfıra doğru keser); Python: −4 (aşağı, −∞'a yuvarlar). (c) C: −1 (işaret bölünenle aynı, (−7) = (−3)(3) + (−1)); Python: 2 (işaret bölenle aynı, (−7) = (−4)(3) + 2). Her iki dilde de bölüm · bölen + kalan = bölünen eşitliği korunur. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: C'deki sıfıra kesen bölümden kalanı bul ¦ Python'daki aşağı yuvarlayan bölümden kalanı bul}}
> Negatif sayılarla mod alırken dilin kuralını bilmek gerekir; dizi indisi hesaplarında hata kaynağıdır.

? klasik
Aşağıdaki Python kodunun çıktısını bulunuz ve iki listenin neden farklı davrandığını açıklayınız.
```python
x = [1, 2, 3]
y = x
y.append(4)
a = [1, 2, 3]
b = a[:]
b.append(4)
print(x)
print(a)
```
= Çıktı: `[1, 2, 3, 4]` ve `[1, 2, 3]`. `y = x` yeni liste oluşturmaz; y aynı nesneye ikinci bir addır (referans), bu yüzden y üzerinden yapılan ekleme x'te görünür. `b = a[:]` dilimleme ile yeni bir kopya oluşturur; b'ye ekleme a'yı etkilemez. Puanlama: çıktı 4, açıklama 6.
> `id(x) == id(y)` True, `id(a) == id(b)` False olur.

? klasik
Aşağıdaki C kodunun çıktısını bulunuz. İkinci if ifadesinde kısa devre değerlendirmesinin rolünü açıklayınız; koşulların sırası değiştirilirse ne olur?
```c
int m = 10;
if (m > 5) { if (m > 20) printf("A\n"); else printf("B\n"); }
int e = 3, f = 0;
if (f != 0 && e / f > 1) printf("x\n");
else printf("guvenli\n");
```
= Çıktı: `B` ve `guvenli`. m = 10: m > 5 doğru, m > 20 yanlış ⇒ else ⇒ B. İkinci if: f != 0 yanlış olduğu için && kısa devre yapar, e / f hiç hesaplanmaz ⇒ else ⇒ guvenli. Sıra `e / f > 1 && f != 0` olsaydı önce sıfıra bölme yapılır, çalışma zamanı hatası (program çökmesi) oluşurdu. Puanlama: çıktı 4, kısa devre 3, sıra değişimi 3.
> && ilk yanlışta, || ilk doğruda durur.

? klasik
Bir program her çalıştırmada aynı işi yapmaktadır. Derlenen sürümde derleme 20 s, her çalıştırma 0,5 s; yorumlanan sürümde her çalıştırma 3 s sürmektedir. Kaç çalıştırmadan sonra derleme yaklaşımı toplam sürede avantajlı olur? Yorumlamanın hangi durumlarda yine de tercih edildiğini açıklayınız.
= Derlenen: 20 + 0,5n; yorumlanan: 3n. 20 + 0,5n < 3n ⇔ 20 < 2,5n ⇔ n > 8 ⇒ 9. çalıştırmadan itibaren derleme avantajlıdır (n = 8'de eşit: 24 s). Yorumlama; sık değiştirilip denenen kodlarda (geliştirme aşaması, betikler), etkileşimli kullanımda (REPL, veri analizi) ve taşınabilirlik önemli olduğunda tercih edilir. Puanlama: denklem 3, eşik 4, yorum 3. {{neden: Derlenen süreyi yorumlanandan küçük tutup n'yi yalnız bırak ¦ Sınırı aşan ilk tam sayı çalıştırmayı seç}}
> Gerçek sistemlerde JIT derleyiciler bu iki yaklaşımın avantajlarını birleştirir.

? klasik
Statik tipli (C, Java) ve dinamik tipli (Python) dilleri karşılaştırınız. Aşağıdaki Python kodunun hangi satırda, ne zaman ve hangi tür hata verdiğini açıklayınız; aynı hatanın C'de ne zaman yakalanacağını belirtiniz.
```python
yas = input("Yaş: ")
print("Gelecek yıl:", yas + 1)
```
= Statik tipte değişken tipleri derleme zamanında bilinir, tip hataları derlemede yakalanır, kod genellikle daha hızlıdır. Dinamik tipte tip değere bağlıdır, daha esnek ve kısa kod yazılır ama tip hataları ancak çalışırken ortaya çıkar. Kodda input() metin (str) döndürür; ikinci satır çalışırken str + int işlemi TypeError (çalışma zamanı hatası) verir. Düzeltme: `int(yas) + 1`. C'de tip uyuşmazlığı derleme sırasında hata/uyarı olarak yakalanırdı. Puanlama: karşılaştırma 4, hata analizi 4, düzeltme ve C 2.
> Python'da tip ipuçları (type hints) ve mypy gibi araçlar bu hataları önceden bulmaya yardım eder.

## zor

? coktan
C'de `unsigned char c = 250; c += 10;` işleminden sonra c'nin değeri nedir?
* 4
- 260
- 255
- −6
- 10
> 8 bit: 260 mod 256 = 4.

? coktan
Aşağıdaki C döngüsünden sonra t'nin değeri nedir? `int t = 0; for (int p = 0; p < 4; p++) for (int q = p; q < 4; q++) t += q;`
- 16
* 20
- 24
- 10
- 14
> p = 0: 6, p = 1: 6, p = 2: 5, p = 3: 3. {{neden: Her p değeri için iç döngüdeki q değerlerini topla}}

? coktan
Python'da `def f(l=[]): l.append(1); return len(l)` tanımından sonra `f()` iki kez çağrılırsa dönen değerler nedir?
- 1, 1
- 0, 1
* 1, 2
- 2, 2
- Hata
> Varsayılan liste bir kez oluşturulur ve çağrılar arasında paylaşılır.

? coktan
Aşağıdakilerden hangisi nesne yönelimli programlamanın dört temel ilkesinden biri değildir?
- Kapsülleme
- Kalıtım
- Çok biçimlilik
* Özyineleme
- Soyutlama
> Özyineleme bir algoritma tekniğidir.

? coktan
C'de `int arr[5] = {1, 2, 3};` tanımından sonra `arr[4]` nedir?
- Tanımsız (çöp değer)
- 3
- Derleme hatası
- 1
* 0
> Başlatıcı listesi eksikse kalan elemanlar sıfırlanır.

? dy
C'de `double d = 0.1 + 0.2; printf("%d", d == 0.3);` ifadesi 1 yazdırır.
= yanlış
> Kayan nokta yuvarlaması nedeniyle 0 yazdırır.

? klasik
Aşağıdaki C kodunun çıktısını bulunuz; while(1) döngüsünün nasıl sonlandığını açıklayınız ve aynı işi break kullanmadan yapan bir while döngüsü yazınız.
```c
int n = 0;
while (1) {
    n++;
    if (n * n > 50) break;
}
printf("%d\n", n);
```
= n = 1, 2, …, 7 için n² ≤ 49 ≤ 50; n = 8'de 64 > 50 ⇒ break ⇒ çıktı `8`. while(1) koşulu her zaman doğrudur; döngüden yalnızca break ile çıkılır. Break'siz: `int n = 1; while (n * n <= 50) n++;` (çıkışta n = 8). Puanlama: çıktı 4, açıklama 2, yeni döngü 4.
> Program, karesi 50'yi aşan en küçük pozitif tam sayıyı bulur.

? klasik
8 bitlik `unsigned char` ve `signed char` tipleriyle aşağıdaki işlemlerin sonuçlarını bulunuz ve nedenini açıklayınız: (a) unsigned char c = 250; c += 10; (b) signed char s = 127; s = s + 1; (dönüşümde sarma kabul ediniz) (c) Bir sayaç değişkeni olarak unsigned char kullanılan `for (unsigned char i = 0; i < 300; i++)` döngüsünün davranışı nedir?
= (a) 260 mod 256 = 4 (işaretsiz taşmada değer modüler sarar). (b) 128 temsil edilemez; 8 bit 2'ye tümleyende 10000000 = −128 olur. (c) i en fazla 255 olabilir; 255'ten sonra 0'a sarar, i < 300 hep doğrudur ⇒ sonsuz döngü. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Sekiz bit sınırını aşan toplamın modunu al ¦ En yüksek bit işarete dönünce ikiye tümleyen değerini oku ¦ }}
> Veri tipi aralıkları (5. hafta) gerçek programlarda böyle sessiz hatalara yol açar.

? klasik
Aşağıdaki Python fonksiyonu sınıfın ortalamasını hesaplamak için yazılmıştır ama yanlış sonuç vermektedir. Hataları bulup türlerini belirtiniz ve düzeltilmiş kodu yazınız.
```python
def ortalama(notlar):
    toplam = 0
    for i in range(1, len(notlar)):
        toplam += notlar[i]
    return toplam / len(notlar)
```
= Mantık hatası: range(1, len(notlar)) 0. indisi atlar; ilk not toplama katılmaz. Çalışma zamanı hatası riski: boş liste verilirse len = 0 ⇒ ZeroDivisionError. Düzeltme: `def ortalama(notlar): if not notlar: return 0` (veya hata fırlat); `toplam = 0; for n in notlar: toplam += n; return toplam / len(notlar)` (ya da `sum(notlar) / len(notlar)`). Örnek: [80, 90, 70] için hatalı kod 53,3, doğrusu 80 verir. Puanlama: iki hata 3 + 3, düzeltme 4. {{neden:  ¦ Sıfıra bölme gerçekleşince istisna oluşur}}
> Sınır durumlarını (boş liste, tek eleman) test etmek bu tür hataları ortaya çıkarır.

? klasik
Basit bir akümülatör makinesinde komutlar şunlardır: LOAD x (ACC ← M[x]), ADD x (ACC ← ACC + M[x]), SUB x, STORE x (M[x] ← ACC). Başlangıçta M[10] = 7, M[11] = 5, M[12] = 0. Aşağıdaki programın her adımında ACC ve belleği izleyiniz; hangi yüksek seviyeli ifadeye karşılık geldiğini yazınız.
```
LOAD 10
ADD 11
ADD 11
SUB 10
STORE 12
```
= LOAD 10 ⇒ ACC = 7. ADD 11 ⇒ 12. ADD 11 ⇒ 17. SUB 10 ⇒ 10. STORE 12 ⇒ M[12] = 10. Değişkenler a = M[10], b = M[11], c = M[12] ise program `c = a + b + b - a` (= 2b) ifadesine karşılık gelir; sonuç c = 10. Puanlama: izleme 6, yüksek seviyeli karşılık 4.
> Derleyicinin görevi tam olarak bu dönüşümü (yüksek seviye → komut dizisi) ters yönde yapmaktır; iyi bir derleyici bunu `c = 2 * b` olarak sadeleştirir.

? klasik
Aynı problemi (bir listedeki çift sayıların karelerinin toplamı) yordamsal ve fonksiyonel paradigmayla Python'da yazınız. [1, 2, 3, 4, 5, 6] için sonucu bulunuz ve iki yaklaşımın farkını açıklayınız.
= Yordamsal: `t = 0` ; `for x in L:` `if x % 2 == 0: t += x * x` ; `print(t)`. Fonksiyonel: `t = sum(map(lambda x: x * x, filter(lambda x: x % 2 == 0, L)))` (veya `sum(x * x for x in L if x % 2 == 0)`). Sonuç: 4 + 16 + 36 = 56. Yordamsal çözüm değişkenin durumunu adım adım değiştirir (nasıl); fonksiyonel çözüm dönüşümleri (filtrele, eşle, topla) birleştirir, ara durumu değiştirmez (ne). Puanlama: iki kod 3 + 3, sonuç 2, açıklama 2.
> Yan etkisiz fonksiyonlar paralel çalıştırmaya ve test etmeye daha uygundur.

? klasik
Python'da aşağıdaki ifadelerin değerlerini bulup açıklayınız: (a) `True + True` (b) `3 > 2 > 1` (c) `1 < 3 < 2` (d) `bool('')` ve `bool('0')` (e) `'7' * 3` ve `int('7') + 3`.
= (a) 2: bool, int'in alt tipidir (True = 1). (b) True: zincirli karşılaştırma `3 > 2 and 2 > 1` demektir. (c) False: `1 < 3 and 3 < 2`. (d) False ve True: boş dizgi yanlış sayılır, '0' boş olmayan dizgidir ⇒ doğru. (e) '777' (dizgi tekrarı) ve 10 (sayıya çevrilip toplama). Puanlama: her şık 2.
> C'de `3 > 2 > 1` ifadesi `(3 > 2) > 1` yani `1 > 1` ⇒ 0 (yanlış) olur; diller arası anlam farkına dikkat.

## orta

? klasik
Aşağıdaki Python kodunun çıktısını bulunuz. range(1, 10, 2) ifadesinin ürettiği değerleri yazınız ve döngü bittikten sonra i'nin değerinin C'deki eşdeğer for döngüsünden neden farklı olduğunu açıklayınız.
```python
s = 0
for i in range(1, 10, 2):
    s += i
print(s, i)
```
= range(1, 10, 2) = 1, 3, 5, 7, 9 (10 dahil değil). s = 1 + 3 + 5 + 7 + 9 = 25. Çıktı: `25 9`. Python'da i, range'in ürettiği son değerde (9) kalır; C'deki `for (i = 1; i < 10; i += 2)` döngüsünde ise i, koşulu bozan değere (11) artırıldıktan sonra döngü biter, yani çıkışta i = 11'dir. Puanlama: değerler 3, çıktı 3, fark açıklaması 4. {{neden: range tarafından üretilen tek sayıları topla}}
> Python'un for döngüsü bir dizideki elemanları tek tek dolaşır; C'nin for'u ise koşul denetimli bir while döngüsüdür.
