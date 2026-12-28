# 14. Hafta: Sıralama Algoritmaları ve Final Tekrarı

## kolay

? coktan
Birleştirmeli sıralamanın (merge sort) en kötü durum karmaşıklığı nedir?
- O(n²)
- O(n)
- O(log n)
- O(n² log n)
* O(n log n)
> Her durumda O(n log n)'dir.

? coktan
Hızlı sıralamanın (quicksort) en kötü durum karmaşıklığı nedir?
* O(n²)
- O(n log n)
- O(n)
- O(log n)
- O(n³)
> Pivot hep en küçük veya en büyük eleman seçilirse.

? coktan
Zaten sıralı bir dizide eklemeli sıralamanın (insertion sort) karmaşıklığı nedir?
- O(n log n)
* O(n)
- O(n²)
- O(log n)
- O(1)
> Her eleman yalnızca solundakiyle bir kez karşılaştırılır.

? coktan
Kararlı (stable) sıralama ne demektir?
- Her zaman aynı sürede biter
- Ek bellek kullanmaz
* Eşit anahtarlı elemanların ilk sıradaki göreli yerini korur
- En kötü durumda O(n log n)'dir
- Rastgele pivot kullanır
> Örneğin aynı notlu öğrencilerin alfabetik sırası korunur.

? coktan
Aşağıdaki algoritmalardan hangisi kararlı DEĞİLDİR?
- Birleştirmeli sıralama
- Eklemeli sıralama
- Kabarcık sıralama
* Seçmeli sıralama
- Sayma sıralaması (kararlı sürüm)
> Uzak elemanlarla yapılan takaslar eşitlerin sırasını bozabilir.

? coktan
Dizilerde birleştirmeli sıralamanın ek bellek ihtiyacı nedir?
- O(1)
- O(log n)
- O(n²)
- O(n log n)
* O(n)
> Birleştirme için yardımcı dizi gerekir.

? dy
Karşılaştırma tabanlı hiçbir sıralama algoritması en kötü durumda O(n log n)'den daha az karşılaştırmayla sıralayamaz.
= doğru
> n! olası sıralamayı ayırt etmek için log₂(n!) ≈ n log n karşılaştırma gerekir.

? dy
Hızlı sıralama her girdide birleştirmeli sıralamadan daha hızlıdır.
= yanlış
> En kötü durumda O(n²)'dir; ayrıca kararlılık gerekiyorsa merge sort tercih edilir.

? klasik
[5, 2, 4, 6, 1, 3] dizisine eklemeli sıralama uygulayınız; her geçişten sonra diziyi yazınız.
= i = 1: [2, 5, 4, 6, 1, 3]; i = 2: [2, 4, 5, 6, 1, 3]; i = 3: [2, 4, 5, 6, 1, 3] (6 zaten yerinde); i = 4: [1, 2, 4, 5, 6, 3]; i = 5: [1, 2, 3, 4, 5, 6]. Puanlama: her geçiş 2. {{neden: İkinci elemanı sıralı alt dizideki doğru yerine yerleştir ¦ Üçüncü elemanı sola kaydırarak doğru konuma ekle ¦ Eleman soldakilerden büyük olduğundan yerini koru ¦ Sıradaki elemanı tüm büyük elemanların soluna taşı ¦ Son elemanı sola kaydırarak sıralamayı tamamla}}
> Her geçişte soldaki kısım sıralıdır.

? klasik
Eklemeli sıralama fonksiyonunu C ile yazınız; en iyi ve en kötü durumlarını ve bunların hangi girdilerde oluştuğunu belirtiniz.
=
```c
void ekleme(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int k = a[i], j = i - 1;
        while (j >= 0 && a[j] > k) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = k;
    }
}
```
En iyi: sıralı dizi, O(n). En kötü: ters sıralı dizi, O(n²). Puanlama: kod 6, en iyi 2, en kötü 2.
> Neredeyse sıralı dizilerde çok hızlıdır.

? klasik
Kabarcık, seçmeli ve eklemeli sıralamayı en iyi/en kötü karmaşıklık, takas sayısı ve kararlılık açısından karşılaştırınız.
= Kabarcık: en iyi O(n) (erken çıkışla), en kötü O(n²), takas O(n²), kararlı. Seçmeli: her durumda O(n²), takas en fazla n − 1, kararlı değil. Eklemeli: en iyi O(n), en kötü O(n²), kaydırma O(n²), kararlı. Puanlama: her algoritma 3, genel 1.
> Takas pahalıysa seçmeli, veri neredeyse sıralıysa eklemeli tercih edilir.

? klasik
[38, 27, 43, 3, 9, 82, 10] dizisine birleştirmeli sıralama uygulayınız (bölmede sol parça ⌊n/2⌋ elemanlı); bölme ve birleştirme adımlarını gösteriniz.
= Bölme: [38, 27, 43] | [3, 9, 82, 10] → [38] | [27, 43] ve [3, 9] | [82, 10] → tek elemanlılar. Birleştirme: [27, 43]; [27, 38, 43]; [3, 9]; [10, 82]; [3, 9, 10, 82]; son: [3, 9, 10, 27, 38, 43, 82]. Puanlama: bölme 4, birleştirmeler 5, sonuç 1.
> Asıl iş birleştirme adımında yapılır.

? klasik
İki sıralı diziyi tek sıralı dizide birleştiren merge fonksiyonunu C ile yazınız; karmaşıklığını belirtiniz ve kararlılığın nasıl korunduğunu açıklayınız.
=
```c
void birlestir(int a[], int n, int b[], int m, int c[]) {
    int i = 0, j = 0, k = 0;
    while (i < n && j < m)
        c[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
    while (i < n)
        c[k++] = a[i++];
    while (j < m)
        c[k++] = b[j++];
}
```
O(n + m). Eşitlikte (<=) soldaki diziden alınır; böylece eşit elemanların göreli sırası korunur. Puanlama: kod 6, karmaşıklık 2, kararlılık 2.
> < kullanılsaydı sıralama kararlı olmazdı.

? klasik
Sıralama algoritmalarında "yerinde (in-place)" ve "kararlı (stable)" kavramlarını açıklayınız; her biri için bir örnek algoritma veriniz ve kararlılığın önemli olduğu bir senaryo yazınız.
= Yerinde: O(1) (veya küçük, ör. O(log n)) ek bellekle sıralar — heap sort, quicksort, eklemeli. Kararlı: eşit anahtarların sırasını korur — merge sort, eklemeli, kabarcık. Senaryo: öğrenciler önce ada göre sıralı; sonra nota göre kararlı sıralanırsa aynı notlu öğrenciler alfabetik kalır. Puanlama: iki tanım 2+2, örnekler 3, senaryo 3.
> Çok anahtarlı sıralama, kararlı sıralamayla en önemsiz anahtardan başlanarak yapılabilir.

## orta

? coktan
[10, 80, 30, 90, 40, 50, 70] dizisine Lomuto bölme (pivot = son eleman) uygulanırsa sonuç ve pivot indisi nedir?
* [10, 30, 40, 50, 70, 90, 80], 4
- [10, 30, 40, 50, 80, 90, 70], 6
- [10, 30, 40, 50, 70, 80, 90], 4
- [70, 10, 30, 40, 50, 80, 90], 0
- [10, 30, 40, 70, 50, 90, 80], 3
> 70'ten küçükler (10, 30, 40, 50) sola toplanır, pivot 4. indise yerleşir.

? coktan
[64, 25, 12, 22, 11] dizisine seçmeli sıralamanın ilk iki geçişi uygulanırsa dizi nasıl olur?
- [11, 25, 12, 22, 64]
* [11, 12, 25, 22, 64]
- [11, 12, 22, 25, 64]
- [12, 11, 25, 22, 64]
- [11, 22, 12, 25, 64]
> 1. geçiş 11 ile 64 takas; 2. geçiş 12 ile 25 takas.

? coktan
Zaten sıralı bir diziye son elemanı pivot seçen hızlı sıralama uygulanırsa karmaşıklık nedir?
- O(n)
- O(n log n)
* O(n²)
- O(log n)
- O(n log² n)
> Her bölmede pivot en büyüktür; parçalar n − 1 ve 0 elemanlı olur.

? coktan
0–8 aralığındaki [4, 2, 2, 8, 3, 3, 1] dizisini sayma sıralamasıyla sıralamanın karmaşıklığı nedir (n = 7, k = 8)?
- O(n log n)
- O(n²)
- O(k²)
* O(n + k)
- O(n · k)
> Sayma O(n), sayaç dizisini gezme O(k).

? coktan
Hızlı sıralamada en kötü durumu önlemek için yaygın yöntem hangisidir?
- Pivotu her zaman ilk eleman seçmek
- Diziyi önce sıralamak
- Pivot kullanmamak
- Yalnızca tek sayıda eleman sıralamak
* Rastgele pivot veya üçün ortancası (ilk, orta, son) seçmek
> Böylece sıralı girdiler kötü bölmeye yol açmaz.

? coktan
5 elemanlı bir diziyi karşılaştırmalı sıralamayla sıralamak için en kötü durumda en az kaç karşılaştırma gerekir (⌈log₂ 5!⌉)?
* 7
- 5
- 10
- 25
- 120
> 5! = 120 sıralama; ⌈log₂120⌉ = 7. {{neden: Tüm olası permütasyon sayısını faktöriyel ile bul ¦ Karar ağacı alt sınır formülünü uygulayıp yukarı yuvarla}}

? dy
Birleştirmeli sıralama bağlı listeleri sıralamak için uygundur ve bu durumda O(n) ek dizi gerektirmez.
= doğru
> Birleştirme işaretçileri yeniden bağlayarak yapılabilir.

? dy
Seçmeli sıralamada yapılan karşılaştırma sayısı girdinin sıralı olup olmamasına bağlı değildir.
= doğru
> Her geçişte kalan kısmın tamamı taranır: n(n − 1)/2.

? klasik
Hızlı sıralamanın Lomuto bölme fonksiyonunu yazınız ve [3, 8, 2, 5, 1, 4, 7, 6] dizisine (pivot = son eleman, 6) uygulayıp sonucu ve pivot indisini veriniz.
=
```c
int bol(int a[], int lo, int hi) {
    int p = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= p) {
            i++;
            takas(&a[i], &a[j]);
        }
    takas(&a[i + 1], &a[hi]);
    return i + 1;
}
```
Sonuç: [3, 2, 5, 1, 4, 6, 7, 8], pivot indisi 5. Puanlama: fonksiyon 6, sonuç 3, indis 1.
> Pivotun solundakiler ≤ 6, sağındakiler > 6.

? klasik
Hızlı sıralamanın en iyi, ortalama ve en kötü durum karmaşıklıklarını yineleme bağıntılarıyla açıklayınız.
= En iyi: pivot diziyi tam ikiye böler: T(n) = 2T(n/2) + O(n) ⇒ O(n log n). Ortalama: rastgele bölmelerde beklenen O(n log n). En kötü: pivot hep en uçta: T(n) = T(n − 1) + O(n) ⇒ O(n²) (ör. sıralı dizi ve son eleman pivot). Puanlama: üç durum 3'er, genel 1. {{neden: Eşit bölünmeye göre yineleme bağıntısını kur ¦ Ana teoremi uygulayarak en iyi durum karmaşıklığını bul ¦ Dengesiz bölünmeye göre yineleme bağıntısını kur ¦ Bağıntıyı aritmetik seriyle çözerek en kötü durumu bul}}
> Bölme işlemi her seviyede O(n) sürer; seviye sayısı belirleyicidir.

? klasik
Sayma sıralamasını açıklayınız ve [4, 2, 2, 8, 3, 3, 1] dizisine uygulayınız (değerler 0–8). Neden karşılaştırmalı sıralamaların n log n sınırına tabi olmadığını belirtiniz.
= Her değerin kaç kez geçtiği bir sayaç dizisinde tutulur, sonra sayaç dizisi gezilerek her değer sayısı kadar yazılır. Sayaçlar: 1:1, 2:2, 3:2, 4:1, 8:1 ⇒ [1, 2, 2, 3, 3, 4, 8]. Elemanları birbiriyle karşılaştırmaz; değerleri doğrudan indis olarak kullanır; bu yüzden O(n + k) olabilir. k çok büyükse (ör. 10⁹) verimsizdir. Puanlama: açıklama 3, uygulama 4, sınır yorumu 3.
> Radix sort, sayma sıralamasını basamak basamak uygular.

? klasik
Bir e-ticaret sitesinde 10 milyon ürün fiyata göre sıralanacak; aynı fiyattaki ürünlerin önceki (popülerlik) sırası korunmalı. Hangi algoritmayı seçersiniz, neden? Heap sort ve quicksort'un neden uygun olmadığını açıklayınız.
= Kararlılık gerektiği için birleştirmeli sıralama (veya Timsort gibi kararlı hibrit) seçilir: O(n log n) garanti ve kararlı. Heap sort ve quicksort kararlı değildir; aynı fiyatlı ürünlerin popülerlik sırası bozulabilir. Bellek kısıtı yoksa merge sort'un O(n) ek belleği kabul edilebilir. Puanlama: seçim 4, gerekçe 3, diğerlerinin uygunsuzluğu 3.
> Python'un sort() ve Java'nın nesne sıralaması kararlı Timsort kullanır.

? klasik
[5, 1, 4, 2, 8] dizisine kabarcık sıralama uygulayınız; her geçişten sonra diziyi yazınız ve erken çıkışlı sürümde kaçıncı geçişte durulacağını belirtiniz.
= 1. geçiş: [1, 4, 2, 5, 8]; 2. geçiş: [1, 2, 4, 5, 8]; 3. geçiş: takas yok ⇒ erken çıkışlı sürüm 3. geçişten sonra durur (dizi sıralı). Puanlama: geçişler 6, erken çıkış 4.
> Erken çıkış, sıralı dizide kabarcık sıralamayı O(n) yapar.

## zor

? coktan
[1, 2, 3, 4, 5] dizisi (son eleman pivot) hızlı sıralandığında bölme fonksiyonu kaç kez çağrılır?
- 2
* 4
- 3
- 5
- 10
> Her seferinde pivot en büyüktür; boyutlar 5, 4, 3, 2 için bölme yapılır.

? coktan
Eklemeli sıralama ters sıralı 5 elemanlı dizide toplam kaç karşılaştırma yapar?
- 4
- 5
* 10
- 15
- 25
> 1 + 2 + 3 + 4 = 10. {{neden: Her geçişteki en kötü durum karşılaştırmalarını topla}}

? coktan
Gerçek kütüphanelerde (ör. Timsort, introsort) küçük alt diziler için genellikle hangi algoritmaya geçilir?
- Heap sort
- Kabarcık sıralama
- Sayma sıralaması
* Eklemeli sıralama
- Seçmeli sıralama
> Küçük n'de düşük sabitleri sayesinde en hızlısıdır.

? coktan
Introsort'un (C++ std::sort) hızlı sıralamanın en kötü durumuna karşı önlemi nedir?
- Her zaman merge sort kullanmak
- Pivotu her zaman ortanca seçmek (O(n²) maliyetle)
- Diziyi önce karıştırmamak
- Özyinelemeyi kaldırmak
* Özyineleme derinliği belli bir sınırı (≈ 2 log n) aşarsa heap sort'a geçmek
> Böylece en kötü durum O(n log n)'e iner.

? coktan
Sıralı iki dizide ortak elemanları bulmanın en verimli yolu hangisidir (boyutlar n ve m)?
* İki işaretçiyle birleştirme benzeri tarama, O(n + m) ve ek bellek gerektirmez
- Her eleman için diğer dizide doğrusal arama, O(n · m)
- Hash kümesi, O(n + m) ortalama
- İkisini birleştirip yeniden sıralamak, O((n + m) log(n + m))
- İkili ağaç kurmak
> Diziler zaten sıralıysa merge adımı kullanılır.

? coktan
Hangi senaryoda O(n²) olan eklemeli sıralama, O(n log n) algoritmalardan daha hızlı olabilir?
- Rastgele sıralı 10 milyon elemanda
* Neredeyse sıralı veya çok küçük dizilerde
- Ters sıralı büyük dizilerde
- Tüm elemanları farklı büyük dizilerde
- Hiçbir zaman
> Az sayıda "ters çift" varsa O(n + ters çift sayısı) sürer.

? dy
Bir sıralama algoritmasının kararlı olup olmadığı, eşit anahtarlı elemanları farklı ayırt edici bilgilerle etiketleyip sonucu kontrol ederek test edilebilir.
= doğru
> Örneğin (2, a), (1, x), (2, b) sıralandığında (2, a) (2, b)'den önce kalmalıdır.

? klasik
Bir dizideki "ters çift" (i < j ve a[i] > a[j]) sayısını birleştirmeli sıralamayı değiştirerek O(n log n)'de sayan yöntemi açıklayınız. [2, 4, 1, 3, 5] dizisindeki ters çift sayısını bulunuz.
= Birleştirmede sağ yarıdan bir eleman alındığında, sol yarıda kalan tüm elemanlar ondan büyüktür ve her biri bir ters çift oluşturur: sayaç += (sol yarıda kalan eleman sayısı). Özyinelemeli toplam = sol + sağ + birleştirmedeki çiftler. [2, 4, 1, 3, 5]: (2, 1), (4, 1), (4, 3) ⇒ 3. Puanlama: yöntem 6, sonuç 4.
> Ters çift sayısı, eklemeli sıralamanın yaptığı kaydırma sayısına eşittir.

? klasik
Final tekrarı: Aşağıdaki işlemlerin her biri için en uygun veri yapısını ve işlemin karmaşıklığını yazınız: (a) kelimelerin anlamlarını kelimeyle hızlı bulmak, (b) en yüksek öncelikli işi sürekli çıkarmak, (c) geri al (undo), (d) yazıcı kuyruğu, (e) verileri sıralı tutup aralık sorgusu yapmak.
= (a) Hash tablosu — ortalama O(1). (b) Heap (öncelik kuyruğu) — çıkarma O(log n). (c) Yığın — push/pop O(1). (d) Kuyruk — enqueue/dequeue O(1). (e) Dengeli BST (AVL) — ekleme/arama O(log n), aralık O(log n + k). Puanlama: her şık 2.
> Doğru yapı seçimi, algoritma tasarımının yarısıdır.

? klasik
Final tekrarı: Aşağıdaki veri yapılarında arama, ekleme ve en küçük elemanı bulma işlemlerinin karmaşıklıklarını tablo hâlinde yazınız: sırasız dizi, sıralı dizi, bağlı liste, dengeli BST, min-heap, hash tablosu.
= Sırasız dizi: arama O(n), ekleme O(1), en küçük O(n). Sıralı dizi: O(log n), O(n), O(1). Bağlı liste: O(n), O(1) (başa), O(n). Dengeli BST: O(log n), O(log n), O(log n). Min-heap: O(n), O(log n), O(1). Hash: ortalama O(1), O(1), O(n). Puanlama: her yapı 1,5, düzen 1.
> Hiçbir yapı her işlemde en iyi değildir.

? klasik
Final tekrarı: Boş bir AVL ağacına 3, 2, 1 eklenip ardından aynı değerler (3, 2, 1) boş bir min-heap'e ve m = 5 doğrusal yoklamalı (h(k) = k mod 5) hash tablosuna ekleniyor. Üç yapının son hâlini yazınız.
= AVL: 3, 2, 1 → 3'te LL → kök 2 (1, 3). Min-heap: [3] → [2, 3] → 1 eklenir, 2 ile yer değiştirir ⇒ [1, 3, 2]. Hash (m = 5): 3 → 3, 2 → 2, 1 → 1 ⇒ indis 1:1, 2:2, 3:3. Puanlama: AVL 4, heap 4, hash 2. {{neden: Elemanları sırayla ekleyip min-heap özelliği için yukarı taşı ¦ Son yer değiştirmeden sonraki dizi hâlini yaz ¦ Her anahtarın mod değerini bularak indisini belirle ¦ Çakışma olmadığından anahtarları doğrudan indislerine yerleştir}}
> Aynı veri farklı yapılarda farklı biçimlerde düzenlenir.

? klasik
Final tekrarı: Bir sosyal ağ uygulaması için şu ihtiyaçlara uygun yapıları seçip gerekçelendiriniz: (a) kullanıcı adından profile hızlı erişim, (b) arkadaşlık ilişkileri ve "ortak arkadaş" önerileri, (c) zaman sırasına göre en yeni gönderiler, (d) beğeni sayısına göre en popüler 10 gönderi.
= (a) Hash tablosu: ad → profil, ortalama O(1). (b) Graf (komşuluk listesi; seyrek ağ): arkadaşın arkadaşları BFS ile 2 adım uzaklıkta bulunur. (c) Zaman damgasına göre sıralı yapı: yeni gönderiler başa eklenen liste/deque veya dengeli BST (aralık sorgusu için). (d) Boyutu 10 olan min-heap ile O(n log 10) veya beğeniye göre heap/sıralama. Puanlama: her şık 2,5.
> Gerçek sistemler birçok veri yapısını birlikte kullanır.

? klasik
Final tekrarı: Aşağıdaki kodun yaptığı işi ve karmaşıklığını belirleyiniz; daha verimli bir yöntem öneriniz.
```c
int f(int a[], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] == a[j]) return 1;
    return 0;
}
```
= Dizide tekrar eden eleman olup olmadığını kontrol eder; tüm çiftler karşılaştırılır: n(n − 1)/2 ⇒ O(n²). Daha verimli: (1) sıralayıp komşuları karşılaştırmak O(n log n), O(1) ek bellek (heap sort ile); (2) hash kümesi ile tek geçişte ortalama O(n), O(n) ek bellek. Puanlama: amaç 2, karmaşıklık 3, iki alternatif 5.
> Dönemin konuları — Big-O, sıralama ve hash — tek bir soruda birleşir.

## kolay

? klasik
[64, 25, 12, 22, 11] dizisine seçmeli sıralama uygulayınız; her geçişten sonra diziyi ve yapılan takası yazınız.
= 1. geçiş: en küçük 11, 64 ile takas → [11, 25, 12, 22, 64]. 2. geçiş: 12, 25 ile takas → [11, 12, 25, 22, 64]. 3. geçiş: 22, 25 ile takas → [11, 12, 22, 25, 64]. 4. geçiş: 25 yerinde, takas yok (veya kendisiyle) → [11, 12, 22, 25, 64]. Puanlama: her geçiş 2,5.
> Seçmeli sıralama en fazla n − 1 takas yapar.

? klasik
Birleştirmeli ve hızlı sıralamayı böl-ve-yönet açısından karşılaştırınız: hangisinde asıl iş bölme, hangisinde birleştirme aşamasında yapılır?
= Merge sort: bölme basittir (ortadan ikiye), asıl iş birleştirmede (iki sıralı diziyi O(n)'de birleştirme) yapılır. Quicksort: asıl iş bölmede (pivot etrafında partition) yapılır; birleştirme gerekmez, çünkü bölmeden sonra pivot yerindedir ve parçalar sırayla dizilidir. Merge sort her zaman dengeli böler (O(n log n) garanti); quicksort'ta bölme dengesi pivota bağlıdır. Puanlama: merge 4, quick 4, denge yorumu 2.
> İkisi de T(n) = 2T(n/2) + O(n) (dengeli durumda) bağıntısına uyar.

## orta

? klasik
Eklemeli sıralamada [3, 1, 2] dizisi için yapılan karşılaştırma ve kaydırma sayılarını adım adım bulunuz; ters çift sayısıyla ilişkisini açıklayınız.
= i = 1: k = 1; 3 > 1 (1 karşılaştırma, 1 kaydırma), j = −1 → [1, 3, 2]. i = 2: k = 2; 3 > 2 (karşılaştırma, kaydırma), 1 > 2 değil (karşılaştırma) → [1, 2, 3]. Toplam 3 karşılaştırma, 2 kaydırma. Ters çiftler (3, 1) ve (3, 2): 2 ⇒ kaydırma sayısı ters çift sayısına eşittir. Puanlama: adımlar 5, sayılar 3, ilişki 2. {{neden: İlk adımda yerleştirilecek anahtar elemanı seç ¦ Büyük elemanı sağa kaydırıp anahtarı başa yerleştir ¦ İkinci adımda yerleştirilecek anahtar elemanı seç ¦ Büyük elemanı kaydır, küçük elemanda durup anahtarı yerleştir ¦ Sırası bozuk ikilileri say ¦ Toplam kaydırma sayısını ters çift sayısıyla karşılaştır}}
> Bu nedenle eklemeli sıralama O(n + ters çift sayısı) sürede çalışır.
