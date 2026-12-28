# 4. Hafta: Çift Yönlü ve Dairesel Bağlı Listeler

## kolay

? coktan
Çift yönlü bağlı listede bir düğüm kaç işaretçi alanı içerir?
- 0
- 1
- 3
- Değişken
* 2
> önceki ve sonraki işaretçileri.

? coktan
Dairesel bağlı listede son düğümün sonraki alanı neyi gösterir?
* İlk düğümü
- NULL
- Kendisini
- Önceki düğümü
- Rastgele adresi
> Liste bir halka oluşturur.

? coktan
Çift yönlü listenin tek yönlü listeye göre avantajı hangisidir?
- Daha az bellek kullanması
* Her iki yönde gezilebilmesi ve verilen düğümün O(1)'de silinebilmesi
- İndisle O(1) erişim
- İkili arama yapılabilmesi
- Hiç işaretçi kullanmaması
> Önceki işaretçi sayesinde geriye gidilebilir.

? coktan
Çift yönlü listede ilk düğümün onceki alanının değeri nedir (dairesel değilse)?
- Son düğüm
- Kendisi
* NULL
- İkinci düğüm
- 0 değerli düğüm
> Listenin başından önce düğüm yoktur.

? coktan
Dairesel listede `while (p != NULL) p = p->sonraki;` döngüsü ne olur?
- Bir tur atıp durur
- Hiç çalışmaz
- Derleme hatası verir
* Sonsuz döngüye girer
- Son düğümde durur
> Dairesel listede NULL yoktur.

? coktan
İşletim sisteminde süreçlere sırayla zaman dilimi verilmesi (round-robin) için en uygun yapı hangisidir?
- Yığın
- İkili arama ağacı
- Hash tablosu
- Sıralı dizi
* Dairesel liste (veya dairesel kuyruk)
> Son süreçten sonra başa dönülür.

? dy
Çift yönlü listede düğüm başına bellek ek yükü tek yönlü listeden fazladır.
= doğru
> Her düğümde iki işaretçi bulunur.

? dy
Dairesel listede bir son (tail) işaretçisi tutulursa baş düğüme de O(1)'de erişilebilir.
= doğru
> bas = son->sonraki.

? klasik
Çift yönlü bağlı liste düğümünü C'de tanımlayınız ve listeyi önce baştan sona, sonra sondan başa yazdıran fonksiyonu yazınız.
=
```c
typedef struct D {
    int veri;
    struct D *onceki, *sonraki;
} D;
void yaz(D *b) {
    D *son = NULL;
    for (; b; b = b->sonraki) {
        printf("%d ", b->veri);
        son = b;
    }
    for (; son; son = son->onceki)
        printf("%d ", son->veri);
}
```
10 ⇄ 20 ⇄ 30 için: "10 20 30 30 20 10". Puanlama: struct 3, ileri gezme 3, geri gezme 4.
> Geri gezmek için önce son düğüme ulaşılır.

? klasik
Çift yönlü listenin başına eleman ekleyen fonksiyonu yazınız; boş liste durumunu ele alınız.
=
```c
void basaEkle(D **bas, int x) {
    D *d = yeni(x);
    d->sonraki = *bas;
    if (*bas)
        (*bas)->onceki = d;
    *bas = d;
}
```
Puanlama: sonraki bağlantısı 3, eski başın öncekisi (boş kontrolü ile) 4, baş güncelleme 3.
> Liste boşken (*bas)->onceki erişimi NULL hatası olurdu.

? klasik
Tek yönlü, çift yönlü ve dairesel listeleri (a) geriye gezme, (b) verilen düğümü silme, (c) düğüm başına işaretçi sayısı açısından karşılaştırınız.
= (a) Tek yönlü: yok; çift yönlü: var; dairesel (tek yönlü): yok (ama halka sayesinde başa dönülür). (b) Tek yönlü: O(n) (öncekini bulmak gerekir); çift yönlü: O(1); dairesel tek yönlü: O(n). (c) 1, 2, 1. Puanlama: her ölçüt 3, genel 1.
> Hız ile bellek arasında bir takas vardır.

? klasik
Dairesel bir listeyi bir tur gezip elemanlarını yazdıran fonksiyonu yazınız; boş liste durumunu ele alınız.
=
```c
void yaz(D *bas) {
    if (!bas)
        return;
    D *p = bas;
    do {
        printf("%d ", p->veri);
        p = p->sonraki;
    } while (p != bas);
}
```
Puanlama: boş kontrol 2, do-while 4, durma koşulu 4.
> do-while, baş düğümün de yazdırılmasını sağlar; while (p != bas) baştan hiç çalışmazdı.

? klasik
Josephus problemini tanımlayınız ve n = 5, k = 2 için çıkarılma sırasını ve kazananı elle bulunuz.
= n kişi çemberde; 1'den başlanarak her k'inci kişi çıkarılır, son kalan kazanır. n = 5, k = 2: çıkarılma sırası 2, 4, 1, 5; kazanan 3. Puanlama: tanım 3, sıra 5, kazanan 2.
> Çıkarılan kişiden sonraki kişiden saymaya devam edilir.

? klasik
Nöbetçi (kukla) düğüm nedir? Çift yönlü dairesel listede boş listenin nasıl göründüğünü açıklayınız.
= Veri taşımayan, listenin başını/sonunu temsil eden sabit bir düğümdür. Boş listede nöbetçinin onceki ve sonraki işaretçileri kendisini gösterir. Böylece hiçbir işaretçi NULL olmaz; ekleme ve silmede boş liste, baş ve son için özel durum gerekmez. Puanlama: tanım 4, boş liste 3, fayda 3.
> Bedeli bir düğümlük ek bellektir.

## orta

? coktan
10 ⇄ 20 ⇄ 30 çift yönlü listesinden 20 silinirse hangi işaretçiler güncellenmelidir?
* 10'un sonrakisi ve 30'un öncekisi
- Yalnızca 10'un sonrakisi
- Yalnızca 30'un öncekisi
- Baş işaretçisi
- Hiçbiri
> Her iki komşunun bağlantıları birbirine yönlendirilir.

? coktan
Çift yönlü listede, işaretçisi verilen bir düğümü silmenin karmaşıklığı nedir?
- O(log n)
* O(1)
- O(n)
- O(n²)
- Silme yapılamaz
> Önceki düğüm doğrudan bilinir.

? coktan
n = 7, k = 3 Josephus probleminde kazanan kimdir?
- 3
- 1
* 4
- 7
- 5
> Çıkarılma sırası 3, 6, 2, 7, 5, 1; kalan 4.

? coktan
Çift yönlü listede p'den sonra d eklenirken kaç işaretçi ataması gerekir (p son düğüm değilken)?
- 1
- 2
- 3
* 4
- 5
> d->onceki, d->sonraki, p->sonraki->onceki, p->sonraki.

? coktan
Son işaretçisi tutulan tek yönlü dairesel listede başa ekleme nasıl yapılır?
- d->sonraki = NULL; son = d;
- son->sonraki = NULL;
- bas = d; (son'a dokunulmaz, bağlantı yok)
- Başa ekleme yapılamaz
* d->sonraki = son->sonraki; son->sonraki = d; (son değişmez)
> Yeni düğüm son ile eski baş arasına girer; son aynı kalır.

? coktan
Son düğümü `son` ile tutulan tek yönlü dairesel listede `d->sonraki = son->sonraki; son->sonraki = d;` satırlarından sonra ayrıca `son = d;` yapılırsa ne elde edilir?
* Sona ekleme
- Baştan silme
- Listeyi ters çevirme
- Listeyi boşaltma
- Hata
> Dairesel listede başa ve sona ekleme yalnızca son işaretçisinin güncellenmesiyle ayrışır.

? dy
Nöbetçi düğüm kullanılan çift yönlü dairesel listede ekleme ve silme kodu boş liste için özel durum gerektirmez.
= doğru
> Her durumda komşular gerçek düğümlerdir (nöbetçi dahil).

? dy
Josephus probleminin dairesel listeyle simülasyonu O(log n) sürede çalışır.
= yanlış
> n − 1 çıkarma ve her birinde k adım ilerleme gerektiği için O(n · k)'dir.

? klasik
Çift yönlü listede işaretçisi verilen düğümü silen fonksiyonu yazınız; baş ve son düğüm durumlarını ele alınız.
=
```c
void sil(D **bas, D *p) {
    if (p->onceki)
        p->onceki->sonraki = p->sonraki;
    else
        *bas = p->sonraki;
    if (p->sonraki)
        p->sonraki->onceki = p->onceki;
    free(p);
}
```
Puanlama: önceki bağlantısı ve baş durumu 4, sonraki bağlantısı ve son durumu 4, free 2.
> İki koşul birbirinden bağımsızdır; tek elemanlı listede ikisi de NULL'dır.

? klasik
Çift yönlü listede p düğümünden sonra x değerini ekleyen fonksiyonu yazınız. İşaretçi atamalarının sırasının önemini açıklayınız.
=
```c
void araya(D *p, int x) {
    D *d = yeni(x);
    d->onceki = p;
    d->sonraki = p->sonraki;
    if (p->sonraki)
        p->sonraki->onceki = d;
    p->sonraki = d;
}
```
p->sonraki, diğer atamalar yapılmadan değiştirilirse eski sonraki düğümün adresi kaybolur; bu yüzden p->sonraki en son güncellenir. Puanlama: dört atama 6, son düğüm kontrolü 2, sıra açıklaması 2.
> Çizim yaparak işaretçileri takip etmek hataları önler.

? klasik
Josephus problemini dairesel bağlı listeyle simüle eden kodu yazınız ve n = 7, k = 3 için çıkarılma sırasını veriniz.
= Listeyi 1..n ile kur, son->sonraki = bas yap. p = son; while (kalan > 1) { for (i = 0; i < k − 1; i++) p = p->sonraki; x = p->sonraki; p->sonraki = x->sonraki; yazdır(x); free(x); kalan−−; } Sıra: 3, 6, 2, 7, 5, 1; kazanan 4. Puanlama: dairesel kurulum 2, sayma döngüsü 3, çıkarma 3, sonuç 2.
> p, çıkarılacak kişiden bir önceki düğümde tutulur; tek yönlü listede silme için önceki gerekir.

? klasik
Josephus probleminin özyinelemeli formülünü (J(1) = 0, J(n) = (J(n − 1) + k) mod n) kullanarak n = 7, k = 3 için kazananı hesaplayınız.
= J(1) = 0; J(2) = (0 + 3) mod 2 = 1; J(3) = (1 + 3) mod 3 = 1; J(4) = (1 + 3) mod 4 = 0; J(5) = (0 + 3) mod 5 = 3; J(6) = (3 + 3) mod 6 = 0; J(7) = (0 + 3) mod 7 = 3. 1'den numaralı kazanan J(7) + 1 = 4. Puanlama: adımlar 7, sonuç 3. {{neden: Taban koşulunu yaz ¦ Özyineleme formülünde önceki sonucu yerine koy ¦ Özyineleme formülünü bir sonraki n için uygula ¦ Önceki sonucu formülde yerine koyup mod al ¦ Önceki sonucu formülde yerine koyup mod al ¦ Önceki sonucu formülde yerine koyup mod al ¦ Son adım için formülü uygula ¦ Sıfır tabanlı indeksi bir tabanlı numaraya çevir}}
> Formül O(n) sürer; simülasyon O(n · k).

? klasik
Son işaretçisi tutulan tek yönlü dairesel listede başa ekleme ve sona ekleme fonksiyonlarını yazınız; boş liste durumunu ele alınız.
=
```c
void basaEkle(D **son, int x) {
    D *d = yeni(x);
    if (!*son) {
        d->sonraki = d;
        *son = d;
        return;
    }
    d->sonraki = (*son)->sonraki;
    (*son)->sonraki = d;
}
void sonaEkle(D **son, int x) {
    basaEkle(son, x);
    *son = (*son)->sonraki;
}
```
Puanlama: boş liste (kendini gösteren düğüm) 3, başa ekleme 4, sona ekleme 3.
> Sona ekleme = başa ekle + son işaretçisini bir ilerlet.

? klasik
Çift yönlü bir listeyi yerinde ters çeviren fonksiyonu yazınız.
=
```c
D *ters(D *bas) {
    D *p = bas, *t = NULL;
    while (p) {
        t = p->onceki;
        p->onceki = p->sonraki;
        p->sonraki = t;
        p = p->onceki;
    }
    return t ? t->onceki : bas;
}
```
Her düğümde önceki ve sonraki takas edilir; döngü bittiğinde t, eski sondan bir önceki düğümün (yeni ikinci düğüm) işaretçilerini tutar ve yeni baş t->onceki'dir. Puanlama: takas 5, ilerleme 2, yeni baş 3.
> Tek yönlü ters çevirmeden farklı olarak yeni düğüm/ek işaretçi zinciri gerekmez; yalnızca iki alan takas edilir.

## zor

? coktan
n = 10, k = 2 Josephus probleminde kazanan kimdir?
- 1
* 5
- 3
- 9
- 7
> k = 2 için n = 2ᵐ + l ⇒ 2l + 1; 10 = 8 + 2 ⇒ 5. {{neden: n sayısını en büyük iki kuvveti ve kalan olarak ayır ¦ Kapalı formülü yaz ve verilen n sayısını parçala ¦ Kalan l değerini kapalı formülde yerine koy}}

? coktan
Çift yönlü listede ekleme sırasında `p->sonraki->onceki = d;` satırı unutulursa ne olur?
- Hiçbir sorun olmaz
- İleri gezinmede sonsuz döngü olur
* İleri gezinme doğru çalışır ama geri gezinmede yeni düğüm atlanır
- Liste boşalır
- Derleme hatası
> Geri yöndeki bağlantı eski düğümü göstermeye devam eder.

? coktan
64 bit bir sistemde int veri ve iki işaretçi içeren çift yönlü düğümün tipik boyutu nedir?
- 12
- 16
- 20
* 24
- 32
> 4 (int) + 4 (dolgu) + 8 + 8.

? coktan
XOR bağlı liste fikri neyi amaçlar?
- Listeyi şifrelemeyi
- Silmeyi O(log n) yapmayı
- Bellekte ardışıklık sağlamayı
- Dairesel listeyi önlemeyi
* Önceki ve sonraki adreslerin XOR'unu tek alanda tutarak çift yönlü gezmeyi tek işaretçi alanıyla sağlamayı
> Bellek kazandırır ama kodu karmaşıklaştırır ve çöp toplayıcılı dillerde uygulanamaz.

? coktan
Nöbetçi düğümlü çift yönlü dairesel bir listede liste boş olduğunda `nobetci->sonraki` neyi gösterir?
* Nöbetçinin kendisini
- NULL
- Son elemanı
- İlk elemanı
- Tanımsızdır
> Boş listede hem önceki hem sonraki kendisidir.

? coktan
Bir müzik çalarda "önceki şarkı", "sonraki şarkı" ve "listeyi tekrarla" özellikleri için en uygun yapı hangisidir?
- Tek yönlü liste
* Çift yönlü dairesel liste
- Yığın
- İkili ağaç
- Hash tablosu
> Her iki yönde gezinme ve sondan başa dönme gerekir.

? dy
Tek yönlü dairesel listede yalnızca son işaretçisi tutulursa, son düğümü silmek O(1) sürede yapılabilir.
= yanlış
> Yeni son, eski sondan önceki düğümdür; onu bulmak için tüm halkayı gezmek gerekir (O(n)).

? klasik
Nöbetçi düğümlü çift yönlü dairesel listede sona ekleme ve verilen düğümü silme fonksiyonlarını yazınız; özel durum kontrolü gerekmediğini gösteriniz.
= Başlangıç: nob->onceki = nob->sonraki = nob.
```c
void sonaEkle(D *nob, int x) {
    D *d = yeni(x);
    d->onceki = nob->onceki;
    d->sonraki = nob;
    nob->onceki->sonraki = d;
    nob->onceki = d;
}
void sil(D *p) {
    p->onceki->sonraki = p->sonraki;
    p->sonraki->onceki = p->onceki;
    free(p);
}
```
Komşular her zaman gerçek düğümdür (nöbetçi dahil); NULL kontrolü, baş/son ayrımı yoktur. Puanlama: başlangıç 2, sonaEkle 4, sil 3, açıklama 1.
> Bu, en sade ve en az hataya açık liste gerçeklemesidir.

? klasik
Dairesel listede döngünün uzunluğunu (eleman sayısını) bulan fonksiyonu yazınız. Ayrıca tek yönlü bir listenin "dairesel olup olmadığını" (son düğüm başa bağlanmış mı) kontrol eden basit bir yöntem öneriniz.
=
```c
int uzunluk(D *bas) {
    if (!bas)
        return 0;
    int n = 1;
    for (D *p = bas->sonraki; p != bas; p = p->sonraki)
        n++;
    return n;
}
```
Dairesellik kontrolü: baştan ilerle; NULL'a ulaşırsan dairesel değil, başa geri dönersen daireseldir (genel döngüler için Floyd algoritması kullanılır). Puanlama: uzunluk 5, kontrol yöntemi 5.
> Döngü başa değil ortadaki bir düğüme bağlanıyorsa basit kontrol sonsuz döngüye girer; Floyd güvenlidir.

? klasik
k = 2 için Josephus probleminin kapalı formülünü (n = 2ᵐ + l, 0 ≤ l < 2ᵐ ise kazanan 2l + 1) n = 6, 10 ve 41 için uygulayınız ve n = 6 için simülasyonla doğrulayınız.
= n = 6 = 4 + 2 ⇒ 2 · 2 + 1 = 5. n = 10 = 8 + 2 ⇒ 5. n = 41 = 32 + 9 ⇒ 19. Simülasyon n = 6, k = 2: çıkarılanlar 2, 4, 6, 3, 1 ⇒ kalan 5. Puanlama: üç formül uygulaması 6, simülasyon 4. {{neden: n sayısını en büyük iki kuvveti ve kalan olarak yaz ¦ Bulunan l değerini kapalı formülde yerine koy ¦ n sayısını en büyük iki kuvveti ve kalan olarak ayır ¦ Formülü uygula ve sıradaki n değerini parçala ¦ Formülü uygula ve her ikinci kişiyi sırayla ele ¦ Son kalan kişiyi kazanan olarak belirle}}
> İkinin kuvveti kadar kişi varsa (l = 0) kazanan her zaman 1'dir.

? klasik
Bir metin düzenleyicide imleç hareketini (sola/sağa, araya karakter ekleme, imleçten önceki karakteri silme) desteklemek için çift yönlü listenin neden uygun olduğunu açıklayınız; her işlemin karmaşıklığını yazınız.
= Metin karakter düğümlerinden oluşan çift yönlü liste olarak tutulur; imleç bir düğüm işaretçisidir. Sola/sağa: imleç = imleç->onceki/sonraki, O(1). Araya ekleme: imleçten sonra yeni düğüm, O(1). Silme (backspace): imleçteki düğüm O(1)'de silinir, imleç öncekine geçer. Dizide araya ekleme/silme O(n) kaydırma gerektirirdi. Puanlama: model 3, dört işlem 1,5'er, karşılaştırma 1.
> Gerçek düzenleyiciler daha gelişmiş yapılar (gap buffer, rope) kullanır.

? klasik
Aşağıdaki işlemler boş bir çift yönlü listeye uygulanıyor: basaEkle(30), basaEkle(20), basaEkle(10), sil(ikinci düğüm), sil(baş). Her adımdan sonra listeyi ileri ve geri yönde yazınız.
= 30 | 30 → 20 30 | 30 20 → 10 20 30 | 30 20 10 → 20 silinir: 10 30 | 30 10 → baş (10) silinir: 30 | 30. Puanlama: her adım 2.
> Her adımda iki yönün de tutarlı olduğunu kontrol etmek bağlantı hatalarını ortaya çıkarır.

? klasik
LRU (en uzun süredir kullanılmayan) önbelleği için çift yönlü liste ile hash tablosunun birlikte nasıl kullanıldığını açıklayınız; erişim ve çıkarma işlemlerinin neden O(1) olduğunu belirtiniz.
= Çift yönlü liste öğeleri kullanım sırasına göre tutar (baş: en yeni, son: en eski). Hash tablosu anahtardan liste düğümüne işaretçi tutar. Erişimde: hash ile düğüm O(1) bulunur, listeden O(1) çıkarılıp başa O(1) taşınır. Önbellek dolunca: sondaki düğüm O(1) çıkarılır ve hash'ten silinir. Çift yönlü liste olmasaydı ortadaki düğümü çıkarmak için öncekini bulmak O(n) olurdu. Puanlama: iki yapının rolü 4, erişim 3, çıkarma 2, çift yönlülüğün önemi 1.
> Bu yapı tarayıcı, veritabanı ve işletim sistemi önbelleklerinde kullanılır.

## kolay

? klasik
Çift yönlü bir listenin son düğümünü (baştan başlayarak) bulup listeyi sondan başa yazdıran fonksiyonu yazınız. Tek yönlü listede bu işlemin neden doğrudan yapılamadığını ve hangi yollarla yapılabileceğini açıklayınız.
=
```c
void geriYaz(D *b) {
    if (!b)
        return;
    while (b->sonraki)
        b = b->sonraki;
    for (; b; b = b->onceki)
        printf("%d ", b->veri);
}
```
Tek yönlü listede geriye işaretçi olmadığından sondan başa gitmek için ya özyineleme (çağrı yığını, O(n) bellek), ya ek bir yığın/dizi, ya da listeyi ters çevirmek gerekir. Puanlama: kod 6, açıklama 4.
> Çift yönlülük bu işlemi doğal hâle getirir.

## orta

? klasik
Bir çift yönlü listede iki komşu düğümü (p ve p->sonraki) yalnızca bağlantıları değiştirerek yer değiştiren fonksiyonun adımlarını yazınız (p'nin baş olabileceğini, q'nun son olabileceğini dikkate alınız).
= q = p->sonraki; a = p->onceki; b = q->sonraki. Bağlantılar: if (a) a->sonraki = q; else *bas = q; q->onceki = a; q->sonraki = p; p->onceki = q; p->sonraki = b; if (b) b->onceki = p. Sonuç a ⇄ q ⇄ p ⇄ b. Puanlama: komşuların saklanması 2, altı bağlantı 6, baş/son durumları 2.
> Önce a ve b saklanmazsa bağlantılar değiştirilirken adresler kaybolur.
