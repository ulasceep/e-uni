# 9. Hafta: İkili Arama Ağaçları

## kolay

? coktan
İkili arama ağacında (BST) bir düğümün sol alt ağacındaki değerler için hangisi doğrudur?
- Tümü düğümün değerinden büyüktür
- Yalnızca sol çocuk küçüktür
- Herhangi bir değer olabilir
- Tümü eşittir
* Tümü düğümün değerinden küçüktür
> BST özelliği tüm alt ağaç için geçerlidir.

? coktan
BST'nin hangi gezinmesi değerleri küçükten büyüğe sıralı verir?
* Inorder
- Preorder
- Postorder
- Seviye sıralı
- Hiçbiri
> Sol (küçükler) → kök → sağ (büyükler).

? coktan
BST'de en küçük değer nerededir?
- Kökte
* En soldaki düğümde
- En sağdaki düğümde
- Herhangi bir yaprakta
- Kökün sağ çocuğunda
> Sola gidilebildiği kadar gidilir.

? coktan
50, 30, 70, 20, 40, 60, 80 sırasıyla boş bir BST'ye eklenirse ağacın yüksekliği (kenar sayısı) kaçtır?
- 1
- 3
* 2
- 6
- 7
> Mükemmel bir ağaç oluşur: kök 50, iki seviye altında yapraklar.

? coktan
Dengeli bir BST'de arama işleminin karmaşıklığı nedir?
- O(1)
- O(n)
- O(n log n)
* O(log n)
- O(n²)
> Yükseklik ≈ log n olduğu için.

? coktan
BST'ye yeni bir değer eklendiğinde bu değer ağaçta nereye yerleşir?
- Her zaman köke
- Her zaman en sola
- Rastgele bir yere
- Kökün yerine
* Arama yolunun sonunda yeni bir yaprak olarak
> Arama NULL'a ulaştığı yere eklenir.

? dy
BST'de her düğümü yalnızca doğrudan sol ve sağ çocuğuyla karşılaştırmak, ağacın BST olduğunu kanıtlamaya yeter.
= yanlış
> Daha derindeki bir düğüm, üstteki bir atanın kuralını bozabilir; tüm alt ağaç kontrol edilmelidir.

? dy
Aynı değerler farklı sıralarla eklendiğinde farklı şekilli BST'ler oluşabilir.
= doğru
> Ekleme sırası ağacın şeklini ve yüksekliğini belirler.

? klasik
50, 30, 70, 20, 40, 60, 80 değerlerini sırasıyla boş bir BST'ye ekleyiniz; ağacı tarif ediniz ve preorder, inorder, postorder sıralarını yazınız.
= Kök 50; sol 30 (çocuklar 20, 40); sağ 70 (çocuklar 60, 80). Preorder: 50 30 20 40 70 60 80. Inorder: 20 30 40 50 60 70 80. Postorder: 20 40 30 60 80 70 50. Puanlama: ağaç 4, üç sıra 2'şer.
> Inorder'ın sıralı çıkması ağacın doğru kurulduğunu gösterir.

? klasik
BST'de arama yapan fonksiyonu (döngüyle) C ile yazınız ve karmaşıklığını ağacın yüksekliği cinsinden belirtiniz.
=
```c
Dugum *ara(Dugum *k, int x) {
    while (k && k->veri != x)
        k = (x < k->veri) ? k->sol : k->sag;
    return k;
}
```
Karmaşıklık O(h): dengeli ağaçta O(log n), dejenere ağaçta O(n). Puanlama: döngü 4, yön seçimi 3, NULL dönüşü 1, karmaşıklık 2.
> Her adımda ağacın bir seviyesi aşağı inilir.

? klasik
BST'ye ekleme yapan özyinelemeli fonksiyonu yazınız; tekrarlı değerlerin nasıl ele alındığını belirtiniz.
=
```c
Dugum *ekle(Dugum *k, int x) {
    if (!k)
        return yeni(x);
    if (x < k->veri)
        k->sol = ekle(k->sol, x);
    else if (x > k->veri)
        k->sag = ekle(k->sag, x);
    return k;
}
```
Eşit değer bulunduğunda hiçbir şey yapılmaz (tekrar eklenmez). Puanlama: temel durum 3, özyinelemeli ekleme 4, dönüş 1, tekrar açıklaması 2.
> Fonksiyon alt ağacın (değişmiş olabilecek) kökünü döndürür.

? klasik
BST'de en küçük ve en büyük değeri bulan iki fonksiyon yazınız; 50, 30, 70, 20, 40, 60, 80 ağacı için sonuçları veriniz.
=
```c
int enKucuk(Dugum *k) {
    while (k->sol)
        k = k->sol;
    return k->veri;
}
int enBuyuk(Dugum *k) {
    while (k->sag)
        k = k->sag;
    return k->veri;
}
```
Sonuçlar 20 ve 80. Puanlama: iki fonksiyon 4+4, sonuçlar 2.
> İkisi de O(h)'dir.

? klasik
BST'de silme işleminin üç durumunu açıklayınız ve her biri için ne yapıldığını yazınız.
= 1) Yaprak: düğüm doğrudan silinir, ebeveynin işaretçisi NULL yapılır. 2) Tek çocuk: düğüm silinir, çocuğu ebeveyne bağlanır. 3) İki çocuk: değeri inorder ardılı (sağ alt ağacın en küçüğü) veya öncülü (sol alt ağacın en büyüğü) ile değiştirilir, sonra ardıl/öncül kendi yerinden silinir (bu düğümün en fazla bir çocuğu olduğundan durum 1 ya da 2'ye iner). Puanlama: her durum 3, genel 1.
> Ardılın sol çocuğu olamaz; aksi hâlde daha küçük bir ardıl olurdu.

## orta

? coktan
50, 30, 70, 20, 40, 60, 80 BST'sinden önce 20, sonra 30, sonra 50 silinirse (iki çocuklu durumda inorder ardılı kullanılarak) son ağacın preorder sırası nedir?
* 60 40 70 80
- 50 40 70 60 80
- 40 60 70 80
- 60 70 40 80
- 70 40 60 80
> 20 yaprak; 30'un tek çocuğu 40; 50'nin ardılı 60.

? coktan
45, 15, 79, 90, 10, 55, 12, 20, 50 sırasıyla eklenen BST'nin postorder sırası nedir?
- 10 12 15 20 45 50 55 79 90
* 12 10 20 15 50 55 90 79 45
- 45 15 10 12 20 79 55 50 90
- 12 10 15 20 50 55 79 90 45
- 10 12 20 15 50 55 90 79 45
> Kök 45; sol alt ağaç 15 (10 → sağ 12, 20); sağ alt ağaç 79 (55 → sol 50, 90).

? coktan
1, 2, 3, 4, 5 sırasıyla boş bir BST'ye eklenirse yükseklik kaç olur?
- 2
- 3
* 4
- 5
- 1
> Her değer bir öncekinin sağına eklenir; ağaç zincire dönüşür.

? coktan
Dejenere (zincir hâline gelmiş) bir BST'de aramanın en kötü durum karmaşıklığı nedir?
- O(1)
- O(log n)
- O(n log n)
* O(n)
- O(√n)
> Yükseklik n − 1'dir.

? coktan
8, 3, 10, 1, 6, 14, 4, 7, 13 BST'sinde 4 ile 7'nin en yakın ortak atası (LCA) hangisidir?
- 3
- 8
- 4
- 7
* 6
> 4 ve 7, 6'nın farklı alt ağaçlarındadır (6'nın sol çocuğu 4, sağ çocuğu 7).

? coktan
Bir düğümün sağ alt ağacı varsa, inorder ardılı nerededir?
* Sağ alt ağacın en soldaki (en küçük) düğümünde
- Sol alt ağacın en sağındaki düğümde
- Ebeveyninde
- Kökte
- Sağ çocuğun kendisinde, her zaman
> Kendisinden büyük değerlerin en küçüğü sağ alt ağaçtadır.

? dy
BST'den iki çocuklu bir düğüm silinirken inorder ardılı yerine inorder öncülü de kullanılabilir.
= doğru
> Sol alt ağacın en büyüğü de BST özelliğini korur.

? dy
Rastgele sırada eklenen n elemanlı bir BST'nin ortalama yüksekliği O(n)'dir.
= yanlış
> Rastgele eklemede beklenen yükseklik O(log n)'dir; O(n) en kötü durumdur.

? klasik
45, 15, 79, 90, 10, 55, 12, 20, 50 değerlerini sırasıyla boş bir BST'ye ekleyiniz; ağacı tarif ediniz, inorder ve preorder sıralarını ve yüksekliği yazınız.
= Kök 45; sol 15 (sol 10 → sağ 12; sağ 20); sağ 79 (sol 55 → sol 50; sağ 90). Inorder: 10 12 15 20 45 50 55 79 90. Preorder: 45 15 10 12 20 79 55 50 90. Yükseklik 3 (45 → 15 → 10 → 12 veya 45 → 79 → 55 → 50). Puanlama: ağaç 4, inorder 2, preorder 2, yükseklik 2.
> 12, 10'un sağ çocuğudur (10 < 12 < 15).

? klasik
Yukarıdaki BST'den (45, 15, 79, 90, 10, 55, 12, 20, 50) kök 45 silinirse (inorder ardılıyla) ağaç nasıl olur? Preorder sırasını yazınız.
= 45 iki çocuklu; ardıl sağ alt ağacın en küçüğü 50'dir. Kökün değeri 50 olur; 50 eski yerinden (55'in sol yaprağı) silinir. Preorder: 50 15 10 12 20 79 55 90. Puanlama: ardılın bulunması 4, değiştirme ve silme 4, preorder 2.
> Silme sonrası inorder: 10 12 15 20 50 55 79 90 (hâlâ sıralı).

? klasik
BST'den silme yapan özyinelemeli fonksiyonu C ile yazınız (iki çocuklu durumda inorder ardılını kullanınız).
=
```c
Dugum *sil(Dugum *k, int x) {
    if (!k)
        return NULL;
    if (x < k->veri)
        k->sol = sil(k->sol, x);
    else if (x > k->veri)
        k->sag = sil(k->sag, x);
    else {
        if (!k->sol) {
            Dugum *s = k->sag;
            free(k);
            return s;
        }
        if (!k->sag) {
            Dugum *s = k->sol;
            free(k);
            return s;
        }
        Dugum *a = k->sag;
        while (a->sol)
            a = a->sol;
        k->veri = a->veri;
        k->sag = sil(k->sag, a->veri);
    }
    return k;
}
```
Puanlama: arama 2, yaprak/tek çocuk 3, iki çocuk 4, free 1.
> Yaprak durumu "sol NULL" dalına düşer ve NULL döndürülür.

? klasik
Bir ikili ağacın BST olup olmadığını kontrol eden fonksiyonu yazınız; sadece çocuklarla karşılaştırmanın neden yetersiz olduğunu bir örnekle gösteriniz.
=
```c
int bstMi(Dugum *k, long alt, long ust) {
    if (!k)
        return 1;
    if (k->veri <= alt || k->veri >= ust)
        return 0;
    return bstMi(k->sol, alt, k->veri) && bstMi(k->sag, k->veri, ust);
}
```
İlk çağrı bstMi(kok, LONG_MIN, LONG_MAX). Karşı örnek: kök 50, sol 30, 30'un sağ çocuğu 55: her düğüm çocuklarıyla uyumlu (30 < 55) ama 55 > 50 olduğundan sol alt ağaçta olamaz. (Alternatif: inorder sıralı mı kontrolü.) Puanlama: fonksiyon 6, karşı örnek 4.
> Her düğüm, atalarından gelen bir aralığa uymalıdır.

? klasik
Ekleme sırasının BST yüksekliğine etkisini 1, 2, 3, 4, 5 ve 3, 1, 4, 2, 5 sıraları üzerinden gösteriniz; arama maliyetlerini karşılaştırınız.
= 1, 2, 3, 4, 5: her değer öncekinin sağına eklenir, zincir oluşur, yükseklik 4; 5'i aramak 5 karşılaştırma (O(n)). 3, 1, 4, 2, 5: kök 3, sol 1 (sağ 2), sağ 4 (sağ 5); yükseklik 2; her arama en fazla 3 karşılaştırma. Puanlama: iki ağaç 3+3, yükseklikler 2, karşılaştırma 2.
> Sıralı veri BST'nin en kötü girdisidir; dengeleyen ağaçlar bu sorunu çözer.

? klasik
8, 3, 10, 1, 6, 14, 4, 7, 13 BST'sinde 5 ile 12 arasındaki (dahil) değerleri artan sırada yazdıran aralık sorgusu fonksiyonunu yazınız ve sonucu veriniz.
=
```c
void aralik(Dugum *k, int a, int b) {
    if (!k)
        return;
    if (a < k->veri)
        aralik(k->sol, a, b);
    if (a <= k->veri && k->veri <= b)
        printf("%d ", k->veri);
    if (k->veri < b)
        aralik(k->sag, a, b);
}
```
Sonuç: 6 7 8 10. Puanlama: budama koşulları 4, inorder sırası 3, sonuç 3.
> Aralık dışındaki alt ağaçlar ziyaret edilmez; maliyet O(h + k) (k: çıktı sayısı).

## zor

? coktan
8, 3, 10, 1, 6, 14, 4, 7, 13 BST'sinde 3. en küçük değer nedir?
- 3
* 4
- 6
- 1
- 7
> Inorder: 1 3 4 6 7 8 10 13 14.

? coktan
Aynı BST'de (8, 3, 10, 1, 6, 14, 4, 7, 13) 12'nin tabanı (12'den küçük veya eşit en büyük değer) nedir?
- 8
- 13
* 10
- 14
- 7
> 10 ≤ 12 < 13. {{neden: Aranan değerden küçük veya eşit en büyük düğümü seç}}

? coktan
3 farklı anahtarla kaç farklı BST oluşturulabilir?
- 3
- 6
- 8
* 5
- 1
> Catalan sayısı C₃ = 5.

? coktan
Postorder sırası 1 4 7 6 3 13 14 10 8 olan BST'nin kökü ve kökün sağ çocuğu nedir?
- 1 ve 4
- 8 ve 14
- 10 ve 14
- 3 ve 6
* 8 ve 10
> Postorder'ın son elemanı köktür; 8'den büyüklerin postorder'daki sonuncusu (10) sağ alt ağacın köküdür.

? coktan
Bir BST'de n eleman sıralı biçimde (artan) eklenirse toplam ekleme maliyeti nedir?
* O(n²)
- O(n)
- O(n log n)
- O(log n)
- O(1)
> i'nci ekleme i − 1 karşılaştırma yapar: toplam ≈ n²/2.

? coktan
BST'de x'in ardılını bulmak için x'in sağ alt ağacı yoksa ne yapılır?
- Ardıl yoktur
* x'in sol alt ağacında bulunduğu (sola dönülerek inilen) en yakın ataya çıkılır
- Kök ardıldır
- Sol çocuğa gidilir
- En sağdaki düğüm ardıldır
> Ebeveyn işaretçisi yoksa kökten arayarak bulunur.

? dy
Bir BST'nin preorder sırası verilirse ağaç tek şekilde belirlenir.
= doğru
> Inorder zaten sıralı değerlerdir; preorder + inorder ağacı belirler.

? klasik
Preorder sırası 8 3 1 6 4 7 10 14 13 olan BST'yi kurunuz ve postorder sırasını yazınız.
= İlk değer 8 köktür; 8'den küçükler (3 1 6 4 7) sol, büyükler (10 14 13) sağ alt ağaçtır. Sol: 3 kök, 1 sol, 6 sağ (6'nın çocukları 4, 7). Sağ: 10 kök, 14 sağ (14'ün sol çocuğu 13). Postorder: 1 4 7 6 3 13 14 10 8. Puanlama: bölümleme 4, alt ağaçlar 4, postorder 2.
> BST'de inorder bilinmeden de preorder yeterlidir.

? klasik
BST'de iki düğümün en yakın ortak atasını (LCA) bulan O(h) fonksiyonu yazınız. 8, 3, 10, 1, 6, 14, 4, 7, 13 ağacında (4, 7), (1, 7) ve (13, 4) çiftleri için sonuçları veriniz.
=
```c
int lca(Dugum *k, int a, int b) {
    while (k) {
        if (a < k->veri && b < k->veri)
            k = k->sol;
        else if (a > k->veri && b > k->veri)
            k = k->sag;
        else
            return k->veri;
    }
    return -1;
}
```
(4, 7) → 6; (1, 7) → 3; (13, 4) → 8. Puanlama: fonksiyon 6, üç sonuç 4.
> İki değer bir düğümün farklı taraflarına düştüğünde o düğüm LCA'dır.

? klasik
BST'de k'inci en küçük elemanı bulmanın iki yolunu karşılaştırınız: (a) inorder gezip k'inci elemanda durmak, (b) her düğümde alt ağaç boyutunu tutmak. Karmaşıklıklarını yazınız.
= (a) Inorder gezinme k'inci düğümde durdurulur: O(h + k). (b) Her düğümde sol alt ağaç boyutu s tutulur: k = s + 1 ise kök; k ≤ s ise sola; değilse sağa, k − s − 1 ile: O(h). Bedeli: ekleme/silmede boyutların güncellenmesi. Puanlama: (a) 4, (b) 4, karşılaştırma 2.
> Ek bilgiyle zenginleştirilmiş ağaçlar (augmented tree) birçok sorguyu hızlandırır.

? klasik
Sıralı bir diziden (ör. 1..7) yüksekliği en küçük olan BST'yi oluşturan algoritmayı yazınız ve 1..7 için ağacın preorder sırasını veriniz.
=
```c
Dugum *olustur(int a[], int l, int r) {
    if (l > r)
        return NULL;
    int m = (l + r) / 2;
    Dugum *k = yeni(a[m]);
    k->sol = olustur(a, l, m - 1);
    k->sag = olustur(a, m + 1, r);
    return k;
}
```
1..7: kök 4; sol 2 (1, 3); sağ 6 (5, 7). Preorder: 4 2 1 3 6 5 7. Yükseklik 2, O(n) zaman. Puanlama: algoritma 6, preorder 4.
> Ortadaki eleman kök seçilerek her iki tarafa eşit sayıda eleman düşer.

? klasik
Sıralı dizi, dengeli BST ve hash tablosunu arama, ekleme ve elemanları sıralı listeleme işlemleri açısından karşılaştırınız; hangi senaryoda dengeli BST'nin en uygun olduğunu açıklayınız.
= Sıralı dizi: arama O(log n), ekleme O(n), sıralı listeleme O(n). Dengeli BST: arama O(log n), ekleme O(log n), sıralı listeleme O(n). Hash tablosu: arama/ekleme ortalama O(1), sıralı listeleme O(n log n) (sıralama gerekir). Sık ekleme/silme yapılan ve aynı zamanda sıralı gezinme, aralık sorgusu, en küçük/en büyük, taban/tavan gibi sıralama gerektiren sorguların istendiği durumlarda dengeli BST en uygunudur. Puanlama: tablo 6, senaryo 4.
> C++ std::map ve Java TreeMap dengeli BST (kırmızı-siyah ağaç) kullanır.

## kolay

? klasik
50, 30, 70, 20, 40, 60, 80 BST'sinde 60 ve 65 değerleri aranıyor. Her aramada ziyaret edilen düğümleri ve sonucu yazınız.
= 60: 50 → (60 > 50) 70 → (60 < 70) 60 bulundu; 3 düğüm. 65: 50 → 70 → 60 → (65 > 60) sağ çocuk NULL ⇒ bulunamadı; 3 düğüm ziyaret edildi. Puanlama: 60 araması 5, 65 araması 5.
> Bulunamayan bir değerin aranması da bir yaprağa kadar sürer.

? klasik
İkili arama ağacının sıralı diziye ve bağlı listeye göre avantajını ekleme ve arama işlemleri üzerinden açıklayınız.
= Sıralı dizi: arama O(log n) ama ekleme kaydırma nedeniyle O(n). Bağlı liste: ekleme O(1) ama arama O(n). Dengeli BST: hem arama hem ekleme (ve silme) O(log n); ayrıca inorder ile sıralı gezinme O(n). BST iki yapının iyi yanlarını birleştirir. Puanlama: dizi 3, liste 3, BST 4.
> Avantaj ancak ağaç dengeli kaldığında geçerlidir.

## orta

? klasik
BST'de verilen bir düğümün inorder ardılını bulma kuralını iki durum için açıklayınız. 8, 3, 10, 1, 6, 14, 4, 7, 13 ağacında 6, 7 ve 13'ün ardıllarını bulunuz.
= Durum 1: düğümün sağ alt ağacı varsa ardıl, sağ alt ağacın en soldaki düğümüdür. Durum 2: sağ alt ağaç yoksa, düğümün sol alt ağacında bulunduğu en yakın atadır. 6 → sağ alt ağaç {7} ⇒ 7. 7 → sağ çocuk yok; 7, 3'ün sağ alt ağacında, 8'in sol alt ağacında ⇒ 8. 13 → sağ çocuk yok; 13, 14'ün sol alt ağacında ⇒ 14. Puanlama: kurallar 4, üç sonuç 2'şer.
> Inorder sıra 1 3 4 6 7 8 10 13 14 ile doğrulanabilir.

? klasik
8, 3, 10, 1, 6, 14, 4, 7, 13 BST'sinden sırasıyla 1, 14 ve 3 silindiğinde (iki çocuklu durumda inorder ardılı kullanılarak) her adımdan sonra preorder sırasını yazınız ve her silmenin hangi durum olduğunu belirtiniz.
= Başlangıç preorder: 8 3 1 6 4 7 10 14 13. 1 yapraktır, doğrudan silinir: 8 3 6 4 7 10 14 13. 14'ün tek çocuğu (13) vardır; 13 yerine geçer: 8 3 6 4 7 10 13. 3'ün sol çocuğu (1) silindiği için artık yalnızca sağ çocuğu (6) vardır; tek çocuklu durumdur, 6 yerine geçer: 8 6 4 7 10 13. Puanlama: her silme 3, durumların doğru belirlenmesi 1.
> Önceki silmeler bir düğümün çocuk sayısını değiştirebilir; her silmede durum yeniden belirlenmelidir.
