# 8. Hafta: Ağaçlar ve İkili Ağaçlar

## kolay

? coktan
Örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) içinde yaprak düğümler hangileridir?
- A, B, C
* D, G, F
- D, E, F
- G
- B, C, E
> Çocuğu olmayan düğümler yapraktır.

? coktan
Örnek ağacın (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) yüksekliği (kenar sayısıyla) kaçtır?
- 2
- 4
* 3
- 7
- 1
> En uzun yol A → B → E → G (3 kenar).

? coktan
Örnek ağacın (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) preorder gezinme sırası nedir?
- D B G E A C F
- D G E B F C A
- A B C D E F G
* A B D E G C F
- A C F B E G D
> Kök → sol → sağ.

? coktan
İkili ağaçta bir düğümün en fazla kaç çocuğu olabilir?
- 1
- 3
- Sınırsız
- log n
* 2
> Sol ve sağ çocuk.

? coktan
n düğümlü bir ağaçta kaç kenar vardır?
* n − 1
- n
- n + 1
- 2n
- n/2
> Kök hariç her düğümün ebeveynine giden bir kenarı vardır.

? coktan
Seviye sıralı (level-order) gezinme hangi yardımcı yapıyla yapılır?
- Yığın
* Kuyruk
- Hash tablosu
- Heap
- Bağlı liste zorunlu değil, dizi şart
> Düğümler keşfedildikleri sırayla işlenir (BFS).

? dy
Inorder gezinmede kök, sol alt ağaçtan sonra ve sağ alt ağaçtan önce ziyaret edilir.
= doğru
> Sol → kök → sağ.

? dy
Her ikili ağaç aynı zamanda tam (complete) ikili ağaçtır.
= yanlış
> Tam ağaçta son seviye hariç tüm seviyeler dolu ve son seviye soldan sağa doludur.

? klasik
Örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) için inorder, postorder ve seviye sıralı gezinme sıralarını yazınız.
= Inorder: D B G E A C F. Postorder: D G E B F C A. Seviye sıralı: A B C D E F G. Puanlama: inorder 4, postorder 4, seviye 2.
> E'nin sol çocuğu G olduğu için inorder'da G, E'den önce gelir.

? klasik
Örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) için şu kavramları belirleyiniz: kök, B'nin çocukları, D'nin kardeşi, G'nin derinliği, C'nin derecesi, iç düğümler, B'nin alt ağacındaki düğümler.
= Kök A; B'nin çocukları D, E; D'nin kardeşi E; G'nin derinliği 3; C'nin derecesi 1; iç düğümler A, B, C, E; B'nin alt ağacı B, D, E, G. Puanlama: her kavram yaklaşık 1,5.
> Derinlik kökten aşağı, yükseklik düğümden aşağı ölçülür.

? klasik
İkili ağaç düğümünü C'de tanımlayınız ve preorder, inorder, postorder gezinme fonksiyonlarını yazınız.
=
```c
typedef struct Dugum {
    int veri;
    struct Dugum *sol, *sag;
} Dugum;
void pre(Dugum *k) {
    if (!k)
        return;
    printf("%d ", k->veri);
    pre(k->sol);
    pre(k->sag);
}
void in(Dugum *k) {
    if (!k)
        return;
    in(k->sol);
    printf("%d ", k->veri);
    in(k->sag);
}
void post(Dugum *k) {
    if (!k)
        return;
    post(k->sol);
    post(k->sag);
    printf("%d ", k->veri);
}
```
Puanlama: struct 1, her gezinme 3.
> Üç fonksiyon yalnızca printf satırının yeriyle ayrılır.

? klasik
Dolu, tam ve mükemmel ikili ağaçları tanımlayınız; her biri için küçük bir örnek çiziniz veya tarif ediniz.
= Dolu: her düğümün 0 veya 2 çocuğu vardır (ör. kök ve iki yaprak; ya da kök, iki çocuk, birinin iki çocuğu). Tam: son seviye hariç tüm seviyeler dolu, son seviye soldan sağa doldurulmuş (ör. 6 düğümlü heap). Mükemmel: tüm iç düğümler 2 çocuklu ve tüm yapraklar aynı seviyede (ör. 7 düğüm, yükseklik 2). Puanlama: her tür 3, örnekler 1.
> Mükemmel ağaç hem dolu hem tamdır.

? klasik
Yüksekliği h olan bir ikili ağaçta en fazla kaç düğüm bulunabileceğini türetiniz; h = 3 için hesaplayınız. 100 düğümlü bir ikili ağacın en küçük ve en büyük yüksekliğini bulunuz.
= i. seviyede en fazla 2ⁱ düğüm ⇒ toplam 2⁰ + 2¹ + … + 2ʰ = 2^(h+1) − 1. h = 3 → 15. 100 düğüm: en küçük yükseklik ⌊log₂100⌋ = 6 (2⁷ − 1 = 127 ≥ 100, 2⁶ − 1 = 63 < 100); en büyük 99 (dejenere). Puanlama: türetme 4, h = 3 2, en küçük 2, en büyük 2. {{neden: İkili ağaçta her seviyedeki en büyük düğüm sayısını yaz ¦ Tüm seviyeleri geometrik seri formülüyle topla ¦ Verilen yüksekliği toplam formülünde yerine koy}}
> Dengeli ağaçların değeri, yüksekliği log n düzeyinde tutmalarından gelir.

? klasik
Bir ikili ağaçtaki düğüm sayısını ve yaprak sayısını özyinelemeli olarak hesaplayan iki fonksiyon yazınız; örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) için sonuçları veriniz.
=
```c
int dugum(Dugum *k) {
    return k ? 1 + dugum(k->sol) + dugum(k->sag) : 0;
}
int yaprak(Dugum *k) {
    if (!k)
        return 0;
    if (!k->sol && !k->sag)
        return 1;
    return yaprak(k->sol) + yaprak(k->sag);
}
```
Örnek ağaç: 7 düğüm, 3 yaprak (D, G, F). Puanlama: dugum 4, yaprak 4, sonuçlar 2.
> İkisi de her düğümü bir kez ziyaret eder: O(n).

## orta

? coktan
Preorder A B D E C F ve inorder D B E A C F verilen ikili ağacın postorder sırası nedir?
- D B E F C A
- D E B C F A
* D E B F C A
- E D B F C A
- A C F B E D
> Kök A; sol alt ağaç B (D, E), sağ alt ağaç C (sağında F).

? coktan
Yüksekliği 4 olan bir ikili ağaçta en fazla kaç düğüm olabilir?
- 15
- 16
- 32
* 31
- 63
> 2^(4+1) − 1 = 31. {{neden: En fazla düğüm sayısı formülünde h değerini yerine koy}}

? coktan
Dolu bir ikili ağaçta 10 iç düğüm varsa kaç yaprak vardır?
- 10
- 9
- 20
- 21
* 11
> Dolu ikili ağaçta yaprak = iç düğüm + 1.

? coktan
Tam ikili ağacın 0'dan indisli dizi gösteriminde indis 4'teki düğümün sol çocuğu, sağ çocuğu ve ebeveyni hangi indislerdedir?
* 9, 10, 1
- 8, 9, 2
- 5, 6, 2
- 9, 10, 2
- 8, 10, 1
> Sol 2i + 1 = 9, sağ 2i + 2 = 10, ebeveyn ⌊(i − 1)/2⌋ = 1.

? coktan
(3 + 4) * (5 − 2) ifade ağacının postorder gezinmesi nedir?
- * + 3 4 − 5 2
* 3 4 + 5 2 − *
- 3 + 4 * 5 − 2
- + 3 4 * − 5 2
- 3 4 5 2 + − *
> Postorder postfix gösterimi verir.

? coktan
Bir klasördeki tüm dosyaların toplam boyutunu (alt klasörler dahil) hesaplamak için hangi gezinme doğaldır?
- Preorder
- Inorder
* Postorder
- Seviye sıralı
- Hiçbiri
> Önce alt klasörlerin boyutları bulunur, sonra klasörün toplamı hesaplanır.

? dy
Preorder ve inorder gezinme sıraları birlikte verildiğinde (elemanlar farklıysa) ikili ağaç tek şekilde belirlenir.
= doğru
> Preorder kökü, inorder sol/sağ ayrımını verir.

? dy
Yalnızca preorder ve postorder sıraları verilen her ikili ağaç tek şekilde belirlenebilir.
= yanlış
> Örneğin tek çocuklu bir düğümün çocuğunun sol mu sağ mı olduğu bu iki sıradan anlaşılamaz.

? klasik
Preorder 1 2 4 5 3 6 7 ve inorder 4 2 5 1 6 3 7 verilen ikili ağacı adım adım kurunuz ve postorder sırasını yazınız.
= Preorder'ın ilk elemanı 1 köktür; inorder'da 1'in solu {4, 2, 5}, sağı {6, 3, 7}. Sol: preorder 2 4 5 → kök 2, sol 4, sağ 5. Sağ: preorder 3 6 7 → kök 3, sol 6, sağ 7. Postorder: 4 5 2 6 7 3 1. Puanlama: kök ve bölme 4, alt ağaçlar 4, postorder 2.
> Bu ağaç yüksekliği 2 olan mükemmel bir ikili ağaçtır.

? klasik
Bir ikili ağacın yüksekliğini hesaplayan özyinelemeli fonksiyonu yazınız (boş ağaç −1); yineleme bağıntısını ve karmaşıklığını belirtiniz. Örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) için sonucu veriniz.
=
```c
int yuk(Dugum *k) {
    if (!k)
        return -1;
    int a = yuk(k->sol), b = yuk(k->sag);
    return 1 + (a > b ? a : b);
}
```
T(n) = T(sol) + T(sağ) + O(1) ⇒ O(n). Örnek ağaç: 3. Puanlama: fonksiyon 5, bağıntı/karmaşıklık 3, sonuç 2.
> Boş ağaç için −1 seçimi, tek düğümlü ağacın yüksekliğini 0 yapar.

? klasik
Seviye sıralı gezinmeyi kuyruk kullanarak yapan algoritmayı yazınız (sözde kod veya C) ve örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) içinde kuyruğun her adımdaki durumunu gösteriniz.
= Kuyruğa kökü ekle; kuyruk boşalana kadar: düğümü çıkar, yazdır, sol ve sağ çocuklarını (varsa) ekle. Adımlar: [A] → A yaz, [B C] → B yaz, [C D E] → C yaz, [D E F] → D yaz, [E F] → E yaz, [F G] → F yaz, [G] → G yaz, []. Çıktı: A B C D E F G. Puanlama: algoritma 5, adımlar 4, çıktı 1.
> Yığın kullanılsaydı derinlik öncelikli bir sıra elde edilirdi.

? klasik
(3 + 4) * (5 − 2) ifadesinin ifade ağacını çiziniz (tarif ediniz); preorder ve postorder gezinmelerini yazıp ağacı postorder ile değerlendiriniz.
= Kök *, sol çocuk + (yapraklar 3, 4), sağ çocuk − (yapraklar 5, 2). Preorder: * + 3 4 − 5 2. Postorder: 3 4 + 5 2 − *. Değerlendirme: 3 + 4 = 7, 5 − 2 = 3, 7 · 3 = 21. Puanlama: ağaç 3, preorder 2, postorder 2, değer 3.
> Derleyiciler ifadeleri bu tür ağaçlarla temsil eder.

? klasik
Tam ikili ağacın dizi gösterimini açıklayınız. [A, B, C, D, E, F] dizisiyle temsil edilen ağacı çiziniz (tarif ediniz) ve inorder sırasını yazınız.
= 0'dan indisli: i'nin sol çocuğu 2i + 1, sağ çocuğu 2i + 2. A (0) → B (1), C (2); B → D (3), E (4); C → F (5). Inorder: D B E A F C. Puanlama: kurallar 4, ağaç 3, inorder 3.
> Tam ağaçta dizide boşluk kalmaz; heap'ler bu gösterimi kullanır.

## zor

? coktan
Postorder D E B F C A ve inorder D B E A C F verilen ağacın preorder sırası nedir?
- A C F B E D
- D B E A C F
- A B C D E F
* A B D E C F
- B D E A C F
> Postorder'ın son elemanı köktür (A); inorder bölümlemesi aynı ağacı verir.

? coktan
n düğümlü bir ikili ağacın gezinmesinin özyinelemeli gerçeklemesinin en kötü durumdaki ek bellek kullanımı nedir?
- O(1)
- O(log n)
- O(n²)
- O(n log n)
* O(n)
> Dejenere ağaçta özyineleme derinliği n'dir.

? coktan
Tam ikili ağaçta n = 12 düğüm varsa yaprak sayısı kaçtır?
* 6
- 5
- 7
- 4
- 8
> 0'dan indisli dizide ⌊n/2⌋ = 6 iç düğüm (indis 0–5), kalan 6 yaprak.

? coktan
Bir ikili ağaçta iki düğümün en yakın ortak atasını (LCA) bulmanın genel ikili ağaçlardaki zaman karmaşıklığı nedir (ön işlem yok)?
- O(1)
* O(n)
- O(log n)
- O(n²)
- O(n log n)
> En kötü durumda tüm ağacın gezilmesi gerekir.

? coktan
3 düğümlü kaç farklı ikili ağaç şekli vardır?
- 3
- 6
* 5
- 8
- 4
> Catalan sayısı C₃ = 5.

? coktan
Preorder gezinmeyi özyinelemesiz yapmak için hangi yapı kullanılır ve çocuklar hangi sırayla eklenir?
- Kuyruk; önce sol
- Yığın; önce sol
- Kuyruk; önce sağ
* Yığın; önce sağ çocuk push edilir ki sol önce işlensin
- Hash tablosu
> Yığın LIFO olduğu için son eklenen (sol) önce çıkar.

? dy
Yaprak dışındaki her düğümün tam olarak bir çocuğu olduğu n düğümlü bir ikili ağaçta arama O(n) sürer.
= doğru
> Dejenere ağaç bağlı liste gibidir.

? klasik
İkili ağacı özyinelemesiz (yığınla) preorder geziniz: algoritmayı yazınız ve örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) için yığının durumunu adım adım gösteriniz.
= Kökü push et; yığın boşalana kadar: pop, yazdır, önce sağ sonra sol çocuğu push et. [A] → A, push C, B → [C B] → B, push E, D → [C E D] → D → [C E] → E, push G → [C G] → G → [C] → C, push F → [F] → F. Çıktı: A B D E G C F. Puanlama: algoritma 4, adımlar 5, çıktı 1.
> Özyinelemeli sürümün çağrı yığını açıkça yönetilmiş olur.

? klasik
İki ikili ağacın yapı ve değer olarak aynı olup olmadığını kontrol eden özyinelemeli fonksiyonu yazınız; karmaşıklığını belirtiniz.
=
```c
int ayni(Dugum *a, Dugum *b) {
    if (!a && !b)
        return 1;
    if (!a || !b)
        return 0;
    return a->veri == b->veri && ayni(a->sol, b->sol) && ayni(a->sag, b->sag);
}
```
O(min(n₁, n₂)) — her düğüm çifti en fazla bir kez karşılaştırılır. Puanlama: temel durumlar 4, özyinelemeli koşul 4, karmaşıklık 2.
> && kısa devre yaptığı için ilk farkta durulur.

? klasik
Bir ikili ağacı aynasına çeviren (her düğümde sol ve sağ çocuğu takas eden) fonksiyonu yazınız; örnek ağacın (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) aynasının preorder sırasını veriniz.
=
```c
void ayna(Dugum *k) {
    if (!k)
        return;
    Dugum *t = k->sol;
    k->sol = k->sag;
    k->sag = t;
    ayna(k->sol);
    ayna(k->sag);
}
```
Ayna ağaç: A'nın sol C (sol F), sağ B; B'nin sol E (sağ G), sağ D. Preorder: A C F B E G D. Puanlama: fonksiyon 6, ayna preorder 4.
> Aynanın inorder sırası, orijinal inorder'ın tersidir.

? klasik
Postorder D G E B F C A ve inorder D B G E A C F sıralarından ağacı yeniden kurunuz ve preorder sırasını bulunuz.
= Postorder'ın son elemanı A köktür; inorder'da solu {D, B, G, E}, sağı {C, F}. Sol alt ağacın postorder'ı D G E B → kök B; inorder D | B | G E ⇒ sol D, sağ alt ağaç {G, E} (postorder G E → kök E, inorder G E ⇒ G sol çocuk). Sağ: postorder F C → kök C, inorder C F ⇒ F sağ çocuk. Preorder: A B D E G C F. Puanlama: kök ve bölmeler 5, alt ağaçlar 3, preorder 2.
> Postorder'da kök sondadır; preorder'da başta.

? klasik
Bir ikili ağacın "dengeli" olup olmadığını (her düğümde sol ve sağ alt ağaç yükseklik farkı ≤ 1) O(n) zamanda kontrol eden fonksiyonu tasarlayınız. Her düğümde ayrı ayrı yükseklik hesaplamanın neden O(n²) olabileceğini açıklayınız.
=
```c
int kontrol(Dugum *k) {
    if (!k)
        return 0;
    int a = kontrol(k->sol);
    if (a < 0)
        return -1;
    int b = kontrol(k->sag);
    if (b < 0)
        return -1;
    if (abs(a - b) > 1)
        return -1;
    return 1 + max(a, b);
}
```
(−1: dengesiz; diğer değerler: düğüm sayısıyla yükseklik.) Her düğüm bir kez ziyaret edilir ⇒ O(n). Her düğümde yukseklik() ayrıca çağrılırsa alt ağaçlar defalarca gezilir; dejenere ağaçta O(n²). Puanlama: fonksiyon 6, açıklama 4.
> Bu "dengeli" tanımı gelecek haftaların AVL ağaçlarının temelidir.

? klasik
Örnek ağaç (kök A; A'nın sol çocuğu B, sağ çocuğu C; B'nin çocukları D ve E; E'nin sol çocuğu G; C'nin sağ çocuğu F) içinde kökten her yaprağa giden tüm yolları yazdıran özyinelemeli algoritmayı açıklayınız ve çıktıyı veriniz.
= Bir yol dizisi ve uzunluk tutulur: düğüm yola eklenir; yapraksa yol yazdırılır; değilse sol ve sağ çocuk için özyinelemeli çağrı yapılır (dönüşte yol uzunluğu bir azalır). Çıktı: A B D / A B E G / A C F. Puanlama: algoritma 6, çıktı 4.
> Yaprak sayısı kadar yol vardır (burada 3).

## kolay

? klasik
Ağaç veri yapısının doğrusal yapılardan (dizi, liste) farkını açıklayınız ve ağaçla modellenebilecek dört gerçek hayat örneği veriniz.
= Doğrusal yapılarda her elemandan sonra en fazla bir eleman gelir; ağaçta bir düğümün birden çok çocuğu olabilir ve elemanlar hiyerarşik (ebeveyn-çocuk) ilişkiyle bağlanır. Örnekler: dosya/klasör sistemi, şirket organizasyon şeması, soy ağacı, HTML/XML belgesi (DOM), turnuva eşleşmeleri, karar ağaçları. Puanlama: fark 4, örnekler 6.
> Ağaçta döngü yoktur ve kökten her düğüme tek bir yol vardır.

? klasik
Yüksekliği 2 olan mükemmel bir ikili ağaçta kaç düğüm, kaç yaprak ve kaç iç düğüm bulunur? Genel formülleri yazınız.
= Düğüm: 2^(h+1) − 1 = 7. Yaprak: 2ʰ = 4. İç düğüm: 2ʰ − 1 = 3 (yaprak = iç + 1). Puanlama: düğüm 3, yaprak 3, iç düğüm 2, formüller 2. {{neden: Mükemmel ikili ağaç toplam düğüm formülünü uygula ¦ En alt seviyedeki yaprak sayısı formülünü uygula ¦ Toplam düğümden yaprak sayısını çıkar}}
> Mükemmel ağaçta düğümlerin yaklaşık yarısı yapraktır.

## orta

? klasik
Bir ikili ağaçtaki tüm değerlerin toplamını ve en büyük değerini bulan iki özyinelemeli fonksiyon yazınız; her birinin karmaşıklığını belirtiniz.
=
```c
int toplam(Dugum *k) {
    return k ? k->veri + toplam(k->sol) + toplam(k->sag) : 0;
}
int enb(Dugum *k) {
    if (!k)
        return INT_MIN;
    int a = enb(k->sol), b = enb(k->sag);
    int m = a > b ? a : b;
    return k->veri > m ? k->veri : m;
}
```
İkisi de her düğümü bir kez ziyaret eder: O(n). Puanlama: toplam 4, enb (boş ağaç için INT_MIN) 4, karmaşıklık 2.
> Genel ikili ağaçta en büyük değer her yerde olabilir; arama ağacında (gelecek hafta) en sağdaki düğümdür.
