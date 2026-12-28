# 3. Hafta: Tek Yönlü Bağlı Listeler

## kolay

? coktan
Tek yönlü bağlı listede son düğümün sonraki alanı neyi gösterir?
- İlk düğümü
* NULL
- Kendisini
- Rastgele bir adresi
- Önceki düğümü
> Liste sonu NULL ile belirtilir.

? coktan
Tek yönlü bağlı listenin başına eleman eklemenin karmaşıklığı nedir?
- O(log n)
- O(n)
* O(1)
- O(n²)
- O(n log n)
> Yalnızca iki işaretçi güncellenir.

? coktan
Tek yönlü bağlı listede i'nci elemana erişmenin karmaşıklığı nedir?
- O(1)
- O(log n)
- O(n²)
* O(n)
- O(i²)
> Baştan başlayıp i düğüm gezilmelidir.

? coktan
Boş bir bağlı liste nasıl anlaşılır?
- bas->veri == 0
- bas->sonraki == NULL
- uzunluk(bas) == 1
- bas == 0xFFFF
* bas == NULL
> Hiç düğüm yoksa baş işaretçisi NULL'dır.

? coktan
Boş bir listeye sırasıyla basaEkle(10), basaEkle(20), sonaEkle(30), basaEkle(40) uygulanırsa liste nasıl olur?
* 40 20 10 30
- 10 20 30 40
- 40 30 20 10
- 20 10 40 30
- 30 10 20 40
> Başa eklenenler öne geçer; 30 sona eklenir.

? coktan
Bağlı listenin diziye göre temel avantajı hangisidir?
- İndisle O(1) erişim
* Başa ekleme ve silmenin O(1) olması, boyutun dinamik büyümesi
- Daha az bellek kullanması
- İkili aramanın yapılabilmesi
- Önbellek dostu olması
> Bağlı liste kaydırma gerektirmez.

? dy
Bağlı listede düğümler bellekte ardışık olarak tutulmak zorundadır.
= yanlış
> Düğümler bellekte herhangi bir yerde olabilir; işaretçilerle birbirine bağlanır.

? dy
Sıralı bir bağlı listede ikili arama O(log n) sürede yapılabilir.
= yanlış
> Ortadaki düğüme erişmek O(n) sürdüğü için ikili arama verimli değildir.

? klasik
Tek yönlü bağlı liste düğümünü C'de tanımlayınız ve yeni bir düğüm oluşturan fonksiyonu yazınız.
=
```c
typedef struct Dugum {
    int veri;
    struct Dugum *sonraki;
} Dugum;
Dugum *yeni(int x) {
    Dugum *d = malloc(sizeof(Dugum));
    if (!d)
        return NULL;
    d->veri = x;
    d->sonraki = NULL;
    return d;
}
```
Puanlama: struct (öz-başvurulu işaretçi) 4, malloc 3, alanların ilk değerleri 2, NULL kontrolü 1.
> Yapı kendini değil, kendine işaretçiyi içerebilir.

? klasik
Listenin başına eleman ekleyen basaEkle fonksiyonunu yazınız. Fonksiyonun neden Dugum ** parametresi aldığını açıklayınız.
=
```c
void basaEkle(Dugum **bas, int x) {
    Dugum *d = yeni(x);
    d->sonraki = *bas;
    *bas = d;
}
```
Fonksiyon çağırandaki baş işaretçisini değiştirmelidir; C'de argümanlar değer ile gittiği için işaretçinin adresi (Dugum **) gönderilir. (Alternatif: yeni başı döndürmek.) Puanlama: kod 6, açıklama 4.
> Önce yeni düğüm eski başa bağlanır, sonra baş güncellenir.

? klasik
Bir bağlı listenin elemanlarını yazdıran ve uzunluğunu döndüren iki fonksiyon yazınız.
=
```c
void yaz(Dugum *p) {
    while (p) {
        printf("%d ", p->veri);
        p = p->sonraki;
    }
    printf("\n");
}
int uzunluk(Dugum *p) {
    int n = 0;
    while (p) {
        n++;
        p = p->sonraki;
    }
    return n;
}
```
Puanlama: yaz 5, uzunluk 5.
> Gezinme için ayrı bir işaretçi kullanılır; baş kaybolmaz (p yerel kopyadır).

? klasik
Dizi ve tek yönlü bağlı listeyi (a) i'nci elemana erişim, (b) başa ekleme, (c) sona ekleme, (d) bellek kullanımı açısından karşılaştırınız.
= (a) Dizi O(1), liste O(n). (b) Dizi O(n), liste O(1). (c) Dizi O(1) (yer varsa), liste O(n) (kuyruk işaretçisiyle O(1)). (d) Dizi ardışık ve ek yüksüz; liste her düğümde işaretçi ek yükü taşır ve dağınıktır. Puanlama: her ölçüt 2,5.
> Erişim ağırlıklı işlerde dizi, sık başa ekleme/silmede liste tercih edilir.

? klasik
Listede bir değerin olup olmadığını arayan ve bulduğu düğümün adresini (yoksa NULL) döndüren fonksiyonu yazınız; karmaşıklığını belirtiniz.
=
```c
Dugum *ara(Dugum *p, int x) {
    while (p && p->veri != x)
        p = p->sonraki;
    return p;
}
```
Karmaşıklık O(n). Puanlama: fonksiyon 6, NULL dönüşü 2, karmaşıklık 2.
> Koşulda önce p'nin NULL olmadığı kontrol edilmelidir (kısa devre).

? klasik
Listenin sonuna eleman ekleyen sonaEkle fonksiyonunu boş liste durumunu da ele alarak yazınız.
=
```c
void sonaEkle(Dugum **bas, int x) {
    Dugum *d = yeni(x);
    if (*bas == NULL) {
        *bas = d;
        return;
    }
    Dugum *p = *bas;
    while (p->sonraki)
        p = p->sonraki;
    p->sonraki = d;
}
```
Puanlama: boş liste 3, son düğümü bulma 4, bağlama 3.
> Boş listede p->sonraki erişimi NULL işaretçi hatasına yol açardı.

## orta

? coktan
`40 → 20 → 10 → 30` listesinden önce 20, sonra 40 silinirse liste nasıl olur?
- 40 10 30
- 20 10 30
* 10 30
- 10 20 30
- 30
> 20 atlanır, sonra baş (40) silinir.

? coktan
p düğümünden sonra yeni d düğümünü eklemenin doğru sırası hangisidir?
- p->sonraki = d; d->sonraki = p->sonraki;
- d->sonraki = p; p->sonraki = d;
- p = d; d->sonraki = p;
* d->sonraki = p->sonraki; p->sonraki = d;
- d->sonraki = NULL; p->sonraki = d;
> Ters sırada yazılırsa listenin geri kalanı kaybolur (d kendini gösterir).

? coktan
Yavaş/hızlı işaretçi yöntemiyle 1 → 2 → 3 → 4 → 5 → 6 listesinde (hızlı iki adım; hızlı ve hızlı->sonraki NULL değilken) yavaş hangi düğümde durur?
- 3
- 2
- 5
- 6
* 4
> Çift uzunlukta yöntem ikinci ortancayı verir.

? coktan
Kuyruk (tail) işaretçisi tutulan tek yönlü listede son düğümü silmenin karmaşıklığı nedir?
* O(n)
- O(1)
- O(log n)
- O(1), amortize
- O(n²)
> Son düğümden öncekini bulmak için baştan gezmek gerekir.

? coktan
Tek yönlü listede silme fonksiyonu neden silinecek düğümün öncekini de takip eder?
- Hız için
* Önceki düğümün sonraki işaretçisini silinen düğümün sonrasına bağlamak için
- free fonksiyonu gerektirdiği için
- Listeyi sıralamak için
- Bellek ayırmak için
> Tek yönlü listede geriye gidilemez.

? coktan
`10 → 30 → 50 → 60` listesi ters çevrilip yazdırılırsa çıktı nedir?
- 10 30 50 60
- 60 10 30 50
* 60 50 30 10
- 30 10 60 50
- 10 60 50 30
> Bağlantıların yönü tersine çevrilir.

? dy
Bağlı listenin baş düğümünü silmek, ortadaki bir düğümü silmekten farklı bir özel durum gerektirir.
= doğru
> Baş silinince baş işaretçisi güncellenmelidir; öncesinde düğüm yoktur.

? dy
free(p) çağrısından sonra p->sonraki değerine erişmek güvenlidir.
= yanlış
> Serbest bırakılmış belleğe erişmek tanımsız davranıştır; sonraki önce saklanmalıdır.

? klasik
Değeri x olan ilk düğümü silen fonksiyonu yazınız; baş düğüm, ortadaki düğüm ve bulunamama durumlarını ele alınız.
=
```c
int sil(Dugum **bas, int x) {
    Dugum *p = *bas, *o = NULL;
    while (p && p->veri != x) {
        o = p;
        p = p->sonraki;
    }
    if (!p)
        return 0;
    if (o)
        o->sonraki = p->sonraki;
    else
        *bas = p->sonraki;
    free(p);
    return 1;
}
```
Puanlama: arama ve önceki 3, bulunamadı 2, baş durumu 2, bağlama 2, free 1.
> Fonksiyon başarılı olup olmadığını dönüş değeriyle bildirir.

? klasik
Bağlı listeyi yerinde (yeni düğüm oluşturmadan) ters çeviren fonksiyonu yazınız ve 10 → 30 → 50 listesi için adımları gösteriniz.
=
```c
Dugum *ters(Dugum *b) {
    Dugum *o = NULL;
    while (b) {
        Dugum *s = b->sonraki;
        b->sonraki = o;
        o = b;
        b = s;
    }
    return o;
}
```
Adımlar: 10 → NULL; 30 → 10; 50 → 30; yeni baş 50: 50 → 30 → 10. Puanlama: üç işaretçi 4, döngü 3, dönüş 1, izleme 2.
> s değişkeni, bağlantı değiştirilmeden önce listenin kalanını kaybetmemek için tutulur.

? klasik
Bir listenin ortanca düğümünü tek geçişte bulan fonksiyonu yavaş/hızlı işaretçi yöntemiyle yazınız. 1 → 2 → 3 → 4 → 5 için sonucu veriniz.
=
```c
Dugum *orta(Dugum *b) {
    Dugum *y = b, *h = b;
    while (h && h->sonraki) {
        y = y->sonraki;
        h = h->sonraki->sonraki;
    }
    return y;
}
```
1..5 → 3. Puanlama: iki işaretçi 4, döngü koşulu 4, sonuç 2.
> Hızlı iki kat hızla gittiği için sona vardığında yavaş ortadadır.

? klasik
Listedeki sondan k'inci elemanı tek geçişte bulan fonksiyonu yazınız. 60 → 55 → 50 → 30 → 10 listesinde k = 2 için sonucu veriniz.
=
```c
int sondanK(Dugum *b, int k) {
    Dugum *a = b, *c = b;
    for (int i = 0; i < k; i++)
        c = c->sonraki;
    while (c) {
        a = a->sonraki;
        c = c->sonraki;
    }
    return a->veri;
}
```
Sonuç: 30 (sondan 1. 10, 2. 30). Puanlama: k adım ileri alma 4, birlikte ilerletme 4, sonuç 2.
> Liste k'den kısaysa c NULL olur; gerçek kodda kontrol edilmelidir.

? klasik
Bir bağlı listenin tüm düğümlerini serbest bırakan fonksiyonu yazınız. `while (p) { free(p); p = p->sonraki; }` yazımının neden hatalı olduğunu açıklayınız.
=
```c
void temizle(Dugum **bas) {
    Dugum *p = *bas;
    while (p) {
        Dugum *s = p->sonraki;
        free(p);
        p = s;
    }
    *bas = NULL;
}
```
Hatalı kodda free'den sonra p->sonraki okunur; serbest bırakılmış belleğe erişim tanımsız davranıştır. Puanlama: doğru kod 6, baş NULL 1, açıklama 3.
> Sonraki düğüm her zaman free'den önce saklanmalıdır.

? klasik
Bir bağlı listedeki çift değerlerin toplamını (a) döngüyle, (b) özyinelemeyle bulan fonksiyonlar yazınız. 1 → 2 → 3 → 4 → 5 → 6 için sonucu veriniz.
= (a)
```c
int ciftTop(Dugum *p) {
    int s = 0;
    for (; p; p = p->sonraki)
        if (p->veri % 2 == 0)
            s += p->veri;
    return s;
}
```
(b)
```c
int ciftTopR(Dugum *p) {
    if (!p)
        return 0;
    return (p->veri % 2 == 0 ? p->veri : 0) + ciftTopR(p->sonraki);
}
```
Sonuç: 2 + 4 + 6 = 12. Puanlama: (a) 4, (b) 4, sonuç 2.
> Liste doğal olarak özyinelemelidir: düğüm + listenin geri kalanı.

## zor

? coktan
Floyd'un döngü bulma algoritmasında yavaş bir, hızlı iki adım ilerler. Listede döngü varsa ne olur?
- Hızlı işaretçi NULL'a ulaşır
- Yavaş işaretçi durur
- Algoritma sonsuz döngüye girer
* İki işaretçi döngü içinde bir noktada karşılaşır
- Döngü tespit edilemez
> Döngü yoksa hızlı NULL'a ulaşır; varsa sonunda yavaşı yakalar.

? coktan
Aşağıdaki fonksiyon 10 → 30 → 50 listesi için ne yazdırır?
```c
void f(Dugum *p) {
    if (!p) return;
    f(p->sonraki);
    printf("%d ", p->veri);
}
```
- 10 30 50
- 10
- 50
- 30 50 10
* 50 30 10
> Yazdırma özyinelemeli çağrıdan sonra yapıldığı için ters sırada çıkar.

? coktan
64 bit bir sistemde `struct { int veri; struct Dugum *sonraki; }` düğümünün tipik boyutu nedir?
* 16
- 8
- 12
- 4
- 24
> 4 (int) + 4 (hizalama dolgusu) + 8 (işaretçi).

? coktan
İki sıralı bağlı listeyi yeni düğüm oluşturmadan birleştirmenin karmaşıklığı nedir (uzunluklar m ve n)?
- O(m · n)
* O(m + n)
- O(log(m + n))
- O((m + n) log(m + n))
- O(1)
> Her adımda bir düğüm bağlanır.

? coktan
Tek yönlü listede yalnızca silinecek düğümün işaretçisi verildiğinde (son düğüm değil) onu silmenin hilesi nedir?
- Baştan başlayıp öncekini bulmak (O(1))
- Düğümü NULL yapmak
* Sonraki düğümün verisini bu düğüme kopyalayıp sonraki düğümü silmek
- free(p) çağırmak yeterli
- Mümkün değildir
> O(1)'dir ama son düğüm için çalışmaz.

? coktan
Baş işaretçisi değer olarak alınıp fonksiyon içinde `bas = yeniDugum;` yapılırsa ne olur?
- Çağırandaki liste güncellenir
- Derleme hatası
- Bellek sızıntısı olmaz, liste silinir
* Yalnızca yerel kopya değişir; çağırandaki baş işaretçisi değişmez
- Program çöker
> Baş değişecekse `Dugum **` gönderilmeli veya yeni baş döndürülmelidir.

? dy
Kuyruk işaretçisi tutan tek yönlü bağlı listede sona ekleme O(1) sürede yapılabilir.
= doğru
> Son düğüm doğrudan bilindiği için gezmeye gerek kalmaz.

? klasik
Floyd'un döngü tespit algoritmasını yazınız ve neden çalıştığını açıklayınız.
=
```c
int donguVar(Dugum *b) {
    Dugum *y = b, *h = b;
    while (h && h->sonraki) {
        y = y->sonraki;
        h = h->sonraki->sonraki;
        if (y == h)
            return 1;
    }
    return 0;
}
```
Döngü yoksa hızlı işaretçi NULL'a ulaşır. Döngü varsa ikisi de döngüye girer; hızlı her adımda yavaşa bir düğüm yaklaşır, bu yüzden en fazla döngü uzunluğu kadar adımda karşılaşırlar. O(n) zaman, O(1) ek bellek. Puanlama: kod 5, açıklama 4, karmaşıklık 1.
> Ziyaret edilen düğümleri bir kümede tutmak da işe yarar ama O(n) ek bellek ister.

? klasik
İki sıralı bağlı listeyi tek bir sıralı listede (yeni düğüm oluşturmadan) birleştiren fonksiyonu yazınız. 1 → 4 → 7 ve 2 → 3 → 8 için sonucu veriniz.
=
```c
Dugum *birlestir(Dugum *a, Dugum *b) {
    Dugum kukla, *s = &kukla;
    kukla.sonraki = NULL;
    while (a && b) {
        if (a->veri <= b->veri) {
            s->sonraki = a;
            a = a->sonraki;
        } else {
            s->sonraki = b;
            b = b->sonraki;
        }
        s = s->sonraki;
    }
    s->sonraki = a ? a : b;
    return kukla.sonraki;
}
```
Sonuç: 1 → 2 → 3 → 4 → 7 → 8. Puanlama: kukla düğüm 2, döngü 5, kalanın eklenmesi 2, sonuç 1.
> Kukla (dummy) baş düğüm, boş liste özel durumlarını ortadan kaldırır.

? klasik
Sıralı bir bağlı listeye, sırayı bozmadan eleman ekleyen fonksiyonu yazınız. 10 → 30 → 50 listesine sırasıyla 5, 40, 60 eklenince sonucu veriniz.
=
```c
void siraliEkle(Dugum **bas, int x) {
    Dugum *d = yeni(x);
    if (!*bas || (*bas)->veri >= x) {
        d->sonraki = *bas;
        *bas = d;
        return;
    }
    Dugum *p = *bas;
    while (p->sonraki && p->sonraki->veri < x)
        p = p->sonraki;
    d->sonraki = p->sonraki;
    p->sonraki = d;
}
```
Sonuç: 5 → 10 → 30 → 40 → 50 → 60. Puanlama: başa ekleme durumu 3, konum bulma 4, bağlama 2, sonuç 1.
> Ekleme noktası bulunduktan sonra bağlama O(1)'dir; toplam O(n).

? klasik
Sıralı bir bağlı listedeki tekrar eden değerleri silen fonksiyonu yazınız. 1 → 1 → 2 → 3 → 3 → 3 için sonucu veriniz.
=
```c
void tekrarSil(Dugum *p) {
    while (p && p->sonraki) {
        if (p->veri == p->sonraki->veri) {
            Dugum *t = p->sonraki;
            p->sonraki = t->sonraki;
            free(t);
        } else
            p = p->sonraki;
    }
}
```
Sonuç: 1 → 2 → 3. Puanlama: karşılaştırma 3, atlama ve free 4, ilerleme koşulu 2, sonuç 1.
> Silme yapıldığında p ilerletilmez; çünkü yeni komşu da aynı değerde olabilir.

? klasik
Bir bağlı listenin palindrom olup olmadığını (1 → 2 → 2 → 1 gibi) O(n) zamanda kontrol eden bir yöntem tarif ediniz; ek bellek kullanan ve kullanmayan iki yaklaşımı karşılaştırınız.
= Yaklaşım 1: elemanları bir diziye/yığına kopyalayıp baştan ve sondan karşılaştırmak: O(n) zaman, O(n) ek bellek. Yaklaşım 2: yavaş/hızlı işaretçiyle ortayı bulmak, ikinci yarıyı yerinde ters çevirmek, iki yarıyı karşılaştırmak (isteğe bağlı olarak geri çevirmek): O(n) zaman, O(1) ek bellek. Puanlama: yaklaşım 1 3, yaklaşım 2 5, karşılaştırma 2.
> Bu soru, bu haftanın tekniklerini (orta bulma, ters çevirme) birleştirir.

? klasik
Aşağıdaki program parçasının çıktısını bulunuz.
```c
Dugum *b = NULL;
basaEkle(&b, 10); basaEkle(&b, 20); sonaEkle(&b, 30); basaEkle(&b, 40);
sil(&b, 20); sil(&b, 40);
sonaEkle(&b, 50); sonaEkle(&b, 60);
b = ters(b);
yaz(b);
printf("%d\n", uzunluk(b));
```
= 40 20 10 30 → 20 silinir: 40 10 30 → 40 silinir: 10 30 → 10 30 50 60 → ters: 60 50 30 10. Çıktı: "60 50 30 10" ve "4". Puanlama: ara adımlar 6, çıktı 4.
> İzleme tablosu, bağlı liste sorularında hata yapmayı önler.

? klasik
Kukla (dummy/sentinel) baş düğüm kullanmanın bağlı liste kodunu nasıl sadeleştirdiğini, başa ekleme ve silme örnekleriyle açıklayınız.
= Kukla düğüm her zaman listenin başında bulunan, veri taşımayan bir düğümdür; gerçek ilk eleman kukla->sonraki'dir. Böylece liste hiçbir zaman "boş işaretçi" değildir: başa ekleme ve baş silme, ortadaki herhangi bir konuma ekleme/silmeyle aynı koda dönüşür (önceki = kukla). Baş işaretçisi hiç değişmediği için `Dugum **` de gerekmez. Bedeli bir düğümlük ek bellektir. Puanlama: tanım 3, sadeleşme örnekleri 5, bedel 2.
> Birleştirme gibi algoritmalarda geçici kukla düğüm çok kullanışlıdır.

## kolay

? klasik
Belirli bir p düğümünden sonra yeni bir x değeri ekleyen fonksiyonu yazınız. Bağlantıların hangi sırayla değiştirilmesi gerektiğini ve sıra ters olursa ne olacağını açıklayınız.
=
```c
void araya(Dugum *p, int x) {
    Dugum *d = yeni(x);
    d->sonraki = p->sonraki;
    p->sonraki = d;
}
```
Önce yeni düğüm p'nin sonrakine bağlanır, sonra p yeni düğüme bağlanır. Sıra ters olursa (p->sonraki = d önce) p'nin eski sonrakinin adresi kaybolur, d->sonraki = p->sonraki ifadesi d'yi kendisine bağlar ve listenin geri kalanı kaybolur. Puanlama: kod 5, doğru sıra 2, ters sıranın sonucu 3.
> Bu işlem O(1)'dir; dizide aynı iş O(n) kaydırma gerektirir.
