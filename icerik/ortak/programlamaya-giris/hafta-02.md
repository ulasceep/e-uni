# 2. Hafta: Programlama Ortamı ve İlk Program

## kolay

? coktan
Her C programında bulunması gereken ve programın çalışmaya başladığı fonksiyon hangisidir?
- printf
- start
- include
* main
- begin
> Program main fonksiyonundan başlar.

? coktan
printf fonksiyonunu kullanabilmek için programın başına hangi satır eklenir?
- #include <math.h>
- #include <stdlib.h>
- #define printf
- import stdio
* #include <stdio.h>
> printf'in bildirimi stdio.h (standart girdi-çıktı) başlık dosyasındadır.

? coktan
C'de bir deyimin (komutun) sonuna hangi karakter konur?
* ;
- .
- :
- ,
- }
> Her deyim noktalı virgülle biter.

? coktan
Aşağıdaki kaçış dizilerinden hangisi yeni satıra geçer?
- \t
* \n
- \\
- \"
- \0
> \n imleci bir alt satırın başına taşır.

? coktan
Kaynak kodu makine diline (nesne koduna) çeviren program hangisidir?
- Bağlayıcı
- Yükleyici
* Derleyici
- Ön işlemci
- Metin düzenleyici
> Derleyici kaynak kodu makine diline çevirir ve sözdizimi hatalarını raporlar.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
printf("Toplam: %d\n", 2 * 3 + 1);
```
- Toplam: 2 * 3 + 1
- Toplam: 8
- Toplam: %d
* Toplam: 7
- Toplam: 9
> Önce çarpma yapılır: 6 + 1 = 7; %d yerine bu değer yazılır.

? dy
printf fonksiyonu her çağrıldığında çıktı otomatik olarak yeni satıra geçer.
= yanlış
> printf yeni satıra kendiliğinden geçmez; \n yazılmalıdır.

? dy
Yorum satırları derleyici tarafından dikkate alınmaz.
= doğru
> // ve /* */ arasındaki metin derlenmez; yalnızca açıklama içindir.

? klasik
Ekrana adınızı ve bir alt satıra bölümünüzü yazan tam bir C programı yazınız.
=
```c
#include <stdio.h>
int main(void) {
    printf("Ayşe Yılmaz\n");
    printf("Bilgisayar Mühendisliği\n");
    return 0;
}
```
Puanlama: include 2, main 2, printf ve \n 4, return 2.
> Program iskeleti: include, main, süslü parantezler, return 0.

? klasik
Bir C kaynak dosyasının çalıştırılabilir programa dönüşene kadar geçtiği aşamaları sırayla yazınız ve her aşamanın görevini açıklayınız.
= Ön işlemci: # satırlarını işler (include, define). Derleyici: C kodunu nesne koduna çevirir, sözdizimi hatalarını bulur. Bağlayıcı: nesne kodunu kütüphanelerle birleştirip çalıştırılabilir dosya üretir. Yükleyici: programı belleğe yükleyip çalıştırır. Puanlama: sıra 2, her aşama 2.
> gcc komutu bu aşamaları sırayla otomatik yapar.

? klasik
Aşağıdaki programın her satırının görevini açıklayınız.
```c
#include <stdio.h>
int main(void) {
    printf("Merhaba\n");
    return 0;
}
```
= 1. satır: stdio.h başlığını ekler (printf bildirimi). 2. satır: programın başladığı main fonksiyonu, int döndürür, parametre almaz; { bloğu açar. 3. satır: ekrana Merhaba yazar ve alt satıra geçer. 4. satır: işletim sistemine 0 (başarılı) döndürür. 5. satır: bloğu kapatır. Puanlama: her satır 2.
> return 0 programın sorunsuz bittiğini belirtir.

? klasik
Derleyici ile yorumlayıcı arasındaki farkı açıklayınız; her biri için bir dil örneği veriniz.
= Derleyici programın tamamını çalıştırmadan önce makine diline çevirir ve bağımsız çalışan bir dosya üretir (C, C++). Yorumlayıcı kodu satır satır okuyup anında çalıştırır, ayrı bir dosya üretmez (Python, JavaScript). Derlenmiş programlar genellikle daha hızlı çalışır; yorumlanan diller daha hızlı denenir. Puanlama: tanımlar 6, örnekler 2, karşılaştırma 2.
> Bazı diller (Java) önce ara koda derlenip sonra sanal makinede çalıştırılır.

? klasik
Aşağıdaki kodun ekran çıktısını tam olarak (satır satır) yazınız.
```c
printf("A");
printf("B\n");
printf("C\n");
printf("x=%d, y=%d\n", 3, 3 * 3);
```
= AB / C / x=3, y=9 (üç satır). Puanlama: ilk satırın AB olması 4, C 2, son satır 4.
> İlk printf'te \n olmadığı için B aynı satıra yazılır.

? klasik
C'de tek satırlık ve çok satırlık yorumların nasıl yazıldığını gösteriniz. Yorumların neden kullanıldığını iki maddeyle açıklayınız.
= Tek satır: // açıklama. Çok satır: /* ... */. Kullanım amaçları: kodun ne yaptığını başkalarına ve ileride kendimize açıklamak; bir kod satırını silmeden geçici olarak devre dışı bırakmak. Puanlama: sözdizimi 5, amaçlar 5.
> Yorum, "ne" yapıldığını değil "neden" yapıldığını anlatırsa daha değerlidir.

## orta

? coktan
Aşağıdaki kodda hangi tür hata vardır?
```c
int main(void) {
    printf("Merhaba")
    return 0;
}
```
- Mantık hatası
- Çalışma zamanı hatası
- Hata yoktur
- Yalnızca uyarı
* Sözdizimi (derleme) hatası
> printf satırının sonunda ; eksik olduğundan derleyici hata verir (ayrıca #include eksiktir).

? coktan
a = 4 ve b = 6 iken ortalamayı bulmak için `printf("%d", a + b / 2);` yazılmıştır. Ekrana ne yazılır ve hata türü nedir?
* 7, mantık hatası
- 5, hata yok
- 5, sözdizimi hatası
- 7, sözdizimi hatası
- Program çöker
> Önce b / 2 = 3 hesaplanır, 4 + 3 = 7 yazılır; program çalışır ama sonuç yanlıştır.

? coktan
Nesne kodlarını kütüphane fonksiyonlarıyla birleştirerek çalıştırılabilir dosyayı oluşturan program hangisidir?
- Ön işlemci
* Bağlayıcı (linker)
- Derleyici
- Yükleyici
- Hata ayıklayıcı
> printf gibi kütüphane fonksiyonlarının kodu bağlama aşamasında eklenir.

? coktan
`#include` satırını işleyen aşama hangisidir?
- Derleyici
- Bağlayıcı
* Ön işlemci
- Yükleyici
- İşletim sistemi
> # ile başlayan satırlar derlemeden önce ön işlemci tarafından işlenir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
printf("%d%d\n", 1, 2);
```
- 1 2
- 3
- %d%d
* 12
- 1,2
> Biçim belirteçleri arasında boşluk olmadığı için değerler bitişik yazılır.

? coktan
Programı çalışırken sıfıra bölme nedeniyle çöken bir kodda hangi tür hata vardır?
- Sözdizimi hatası
- Bağlama hatası
- Ön işlemci hatası
- Mantık hatası
* Çalışma zamanı hatası
> Derleme başarılıdır; hata çalışma sırasında ortaya çıkar.

? dy
Bir program derleyici hatası vermeden çalışıyorsa doğru sonuç üretiyor demektir.
= yanlış
> Mantık hataları derleyici tarafından fark edilmez; program yanlış sonuç üretebilir.

? dy
gcc ile `gcc ilk.c -o ilk` komutu ilk.c dosyasını derleyip ilk adında çalıştırılabilir bir dosya üretir.
= doğru
> -o seçeneği çıktı dosyasının adını belirler.

? klasik
Aşağıdaki programdaki hataları bulunuz, türlerini belirtiniz ve düzeltilmiş hâlini yazınız.
```c
#include <stdio.h>
int main(void) {
    printf("Sonuc: %d\n", 10 + 20)
    return 0;
```
= Hata 1: printf satırının sonunda ; eksik (sözdizimi). Hata 2: main bloğunu kapatan } eksik (sözdizimi). Düzeltilmiş:
```c
printf("Sonuc: %d\n", 10 + 20);
return 0;
```
} Çıktı: Sonuc: 30. Puanlama: her hata 3, düzeltilmiş kod 3, çıktı 1.
> Derleyici çoğu zaman hatayı bir sonraki satırda raporlar; hata mesajının satır numarasının bir üstüne de bakın.

? klasik
Sözdizimi hatası, çalışma zamanı hatası ve mantık hatasını tanımlayıp her birine bir C örneği veriniz.
= Sözdizimi: dil kurallarına aykırı, derlenmez; ör. ; unutulması. Çalışma zamanı: derlenir ama çalışırken çöker; ör. sıfıra bölme. Mantık: çalışır ama sonuç yanlış; ör. ortalama için a + b / 2 yazmak. Puanlama: her tür için tanım 2 + örnek 1, düzen 1.
> Hataların en kolay bulunanı sözdizimi, en zor bulunanı mantık hatasıdır.

? klasik
Aşağıdaki kodun çıktısını yazınız; \t'nin etkisini açıklayınız.
```c
printf("Ad\tNot\n");
printf("Ali\t85\n");
```
= Ad[sekme]Not / Ali[sekme]85 — iki satır; \t imleci bir sonraki sekme durağına (genellikle 8 karakterlik sütun) taşır, böylece değerler hizalı sütunlar oluşturur. Puanlama: çıktı 6, açıklama 4.
> Sekme, tablo biçiminde çıktı üretmenin basit bir yoludur.

? klasik
Ekrana tırnak işaretleri ve ters eğik çizgi içeren şu satırı yazdıran printf deyimini yazınız: Dosya yolu: "C:\Belgeler"
=
```c
printf("Dosya yolu: \"C:\\Belgeler\"\n");
```
Puanlama: \" kullanımı 4, \\ kullanımı 4, genel doğruluk 2.
> Tırnak ve ters eğik çizgi, dize içinde kaçış dizisiyle yazılır.

? klasik
IDE (tümleşik geliştirme ortamı) nedir? Bir IDE'nin sağladığı dört temel aracı yazınız.
= Kod yazma, derleme, çalıştırma ve hata ayıklamayı tek arayüzde birleştiren yazılım (Code::Blocks, Dev-C++, Visual Studio, VS Code). Araçlar: metin düzenleyici (renklendirme, otomatik tamamlama), derleyici/bağlayıcı bağlantısı, çalıştırma düğmesi/konsol, hata ayıklayıcı (adım adım çalıştırma, kesme noktası, değişken izleme). Puanlama: tanım 2, dört araç 8.
> Hata ayıklayıcı mantık hatalarını bulmanın en etkili aracıdır.

? klasik
a = 4 ve b = 6 iken aşağıdaki iki satırın çıktılarını bulunuz ve hangisinin ortalamayı doğru hesapladığını açıklayınız.
```c
printf("%d\n", a + b / 2);
printf("%d\n", (a + b) / 2);
```
= Birinci: 4 + 6/2 = 4 + 3 = 7. İkinci: (4 + 6)/2 = 5. Bölme toplama işleminden önceliklidir; ortalama için parantez gerekir, ikinci satır doğrudur. Puanlama: iki çıktı 3+3, öncelik açıklaması 4. {{neden: İşlem önceliği gereği bölmeyi toplamadan önce uygula ¦ Parantez içindeki toplamayı bölmeden önce uygula}}
> Operatör önceliğini gelecek hafta ayrıntılı göreceğiz.

? klasik
`return 0;` deyiminin main fonksiyonundaki görevini açıklayınız. main'in dönüş tipinin neden int olduğunu belirtiniz.
= main, programı çalıştıran işletim sistemine bir durum kodu döndürür. 0 başarılı bitişi, sıfırdan farklı değerler hata durumunu gösterir. Bu kod bir tam sayı olduğundan main int döndürür; betik ve diğer programlar bu kodu okuyarak programın başarılı olup olmadığını anlar. Puanlama: görev 4, 0/sıfırdan farklı anlamı 3, int açıklaması 3.
> Linux'ta son programın dönüş kodu `echo $?` ile görülebilir.

## zor

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
printf("Son\n");
/* printf("gizli\n"); */
// printf("gizli2\n");
printf("Bitti\n");
```
* Son / Bitti
- Son / gizli / gizli2 / Bitti
- Son / gizli2 / Bitti
- Derleme hatası
- Son / gizli / Bitti
> Yorum içindeki printf deyimleri derlenmez.

? coktan
`prinft("Merhaba");` (printf yanlış yazılmış) içeren bir program eski bir derleyicide varsayılan ayarlarla derlenince hata hangi aşamada oluşur?
- Ön işlemci
* Bağlama (linker): prinft tanımı bulunamaz
- Yalnızca derleme, program yine çalışır
- Çalışma zamanı
- Hiçbir aşamada
> Derleyici bildirim olmadığı için uyarı verir; prinft adında bir fonksiyonun kodu hiçbir kütüphanede olmadığından bağlayıcı "tanımsız başvuru" hatası verir.

? coktan
Aşağıdaki kodun çıktısı nedir?
```c
printf("%d\n", 10 + 4 / 2);
```
- 7
- 14
* 12
- 10
- 2
> 4 / 2 = 2 önce hesaplanır; 10 + 2 = 12. {{neden: Bölme işlemi toplamaya göre önceliklidir ¦ Bulunan bölümü ilk terimle topla}}

? coktan
Aşağıdakilerden hangisi C'de geçerli bir yorum DEĞİLDİR?
- // açıklama
- /* açıklama */
- /* çok satırlı açıklama */
* # açıklama
- // printf("x");
> # ile başlayan satırlar ön işlemci yönergesidir; yorum değildir (Python'daki gibi değil).

? coktan
Aşağıdaki printf deyiminin çıktısı nedir?
```c
printf("100\\2 = %d\n", 50);
```
- 100\\2 = 50
- 1002 = 50
- 100/2 = 50
- Derleme hatası
* 100\2 = 50
> \\ kaçış dizisi tek bir ters eğik çizgi yazdırır.

? coktan
Bir C programında main fonksiyonu hiç yazılmazsa ne olur?
* Bağlama aşamasında "main için tanımsız başvuru" hatası alınır
- Program çalışır ama çıktı vermez
- Derleyici main'i otomatik ekler
- Çalışma zamanında çöker
- İlk fonksiyondan başlar
> Başlangıç kodu main'i çağırır; bulunamazsa bağlayıcı hata verir.

? dy
C dilinde büyük-küçük harf ayrımı vardır; Main ile main farklı adlardır.
= doğru
> C büyük-küçük harfe duyarlıdır; Printf veya Main yazılırsa derleme/bağlama hatası alınır.

? klasik
Aşağıdaki çıktıyı veren bir C programı yazınız (sütunlar sekme ile hizalı olsun).
```
Ders     Kredi
Fizik    4
Kimya    3
```
=
```c
#include <stdio.h>
int main(void) {
    printf("Ders\tKredi\n");
    printf("Fizik\t4\n");
    printf("Kimya\t3\n");
    return 0;
}
```
Puanlama: program iskeleti 3, \t kullanımı 4, \n kullanımı 3.
> Sekme sütunları otomatik hizalar; boşluklarla hizalamaya göre daha pratiktir.

? klasik
Bir öğrenci programının derleme sırasında "expected ';' before 'return'" mesajı aldığını söylüyor. Hatanın büyük olasılıkla nerede olduğunu ve neden derleyicinin hatayı return satırında gösterdiğini açıklayınız.
= Hata return'den önceki satırın sonunda unutulan ;'dür. Derleyici bir önceki deyimin bittiğini ancak bir sonraki anlamlı sözcüğü (return) görünce anlayabilir; bu yüzden hatayı return satırında/öncesinde raporlar. Çözüm: bir önceki satırın sonuna ; eklemek. Puanlama: hata yeri 4, açıklama 4, çözüm 2.
> Hata mesajındaki satır numarası, hatanın fark edildiği yeri gösterir; gerçek hata çoğu zaman bir üst satırdadır.

? klasik
Derleme sırasında alınan bir uyarı (warning) ile bir hata (error) arasındaki farkı açıklayınız. `gcc -Wall` seçeneğinin neden kullanılması gerektiğini bir örnekle belirtiniz.
= Hata programın derlenmesini engeller; uyarıda program derlenir ama şüpheli bir durum vardır. -Wall tüm yaygın uyarıları açar: ör. #include <stdio.h> unutulduğunda "implicit declaration of printf" uyarısı veya printf'te %d ile double yazdırmak gibi biçim uyuşmazlıkları gösterilir. Bunlar çalışma zamanında yanlış sonuçlara yol açabilir. Puanlama: fark 4, -Wall açıklaması 3, örnek 3.
> Uyarısız derlenen kod, iyi bir alışkanlıktır.

? klasik
Kaynak kodda `#define PI 3.14159` satırı bulunuyor ve kodda `printf("%f\n", PI * 2);` yazıyor. Ön işlemcinin bu satırlara ne yaptığını ve derleyicinin gördüğü kodu açıklayınız.
= Ön işlemci #define satırını kaldırır ve kodda geçen her PI sözcüğünü 3.14159 ile değiştirir. Derleyici printf("%f\n", 3.14159 * 2); satırını görür; çıktı 6.283180 olur. Puanlama: değiştirme açıklaması 5, derleyicinin gördüğü kod 3, çıktı 2.
> #define bir metin değiştirme işlemidir; değişken değildir ve bellekte yer kaplamaz.

? klasik
Aşağıdaki programın çıktısını satır satır yazınız.
```c
#include <stdio.h>
int main(void) {
    printf("1");
    printf("2\n3");
    printf("\t4\n");
    printf("%d\n", 5 + 5 * 2);
    return 0;
}
```
= 1. satır: 12. 2. satır: 3[sekme]4. 3. satır: 15. Puanlama: ilk satır 3, ikinci satır 4, üçüncü satır 3.
> \n'nin dize içindeki konumu satır kırılmalarını belirler; 5 * 2 önce hesaplanır.

? klasik
Bir programın kaynak dosyasından çalıştırılmasına kadar hangi dosyaların oluştuğunu gcc örneğiyle açıklayınız (ilk.c → ? → ?). `gcc -c ilk.c` ve `gcc ilk.o -o ilk` komutlarının ne yaptığını belirtiniz.
= ilk.c (kaynak) → ilk.o (nesne kodu, derleyici çıktısı) → ilk (çalıştırılabilir, bağlayıcı çıktısı). gcc -c ilk.c yalnızca derler ve ilk.o üretir, bağlama yapmaz. gcc ilk.o -o ilk nesne dosyasını kütüphanelerle bağlayıp ilk programını oluşturur. Puanlama: dosya zinciri 4, -c açıklaması 3, bağlama komutu 3.
> Büyük projelerde yalnızca değişen dosyalar yeniden derlenir, sonra hepsi birlikte bağlanır.

? klasik
Aşağıdaki programı derlemeye çalışan bir öğrenci hata alıyor. Hataları bulunuz, her birinin hangi aşamada (ön işlemci, derleme, bağlama) ortaya çıkacağını belirtiniz ve düzeltiniz.
```c
#include <stdio.h>
int Main(void) {
    printf("Merhaba\n");
    return 0;
}
```
= Kod sözdizimi bakımından doğrudur ve derlenir; ancak fonksiyonun adı Main yazıldığı için main bulunamaz. Bağlama aşamasında "undefined reference to main" hatası alınır. Düzeltme: int main(void). Puanlama: hatanın bulunması 4, aşamanın doğru belirtilmesi 4, düzeltme 2.
> C büyük-küçük harfe duyarlıdır; Main ile main farklı adlardır.
