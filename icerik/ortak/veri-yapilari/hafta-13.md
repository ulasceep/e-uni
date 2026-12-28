# 13. Hafta: Graflar ve Gösterimleri; BFS ve DFS

## kolay

? coktan
Genişlik öncelikli arama (BFS) hangi yardımcı veri yapısını kullanır?
- Yığın
* Kuyruk
- Heap
- Hash tablosu
- İkili ağaç
> Düğümler keşfedildikleri sırayla (FIFO) işlenir.

? coktan
Derinlik öncelikli arama (DFS) tipik olarak hangi yapıyla gerçeklenir?
- Kuyruk
- Heap
* Yığın (veya özyineleme)
- Sıralı dizi
- Hash tablosu
> Son keşfedilen düğümden devam edilir (LIFO).

? coktan
n düğümlü bir grafın komşuluk matrisi ne kadar bellek kullanır?
- O(n)
- O(n + m)
- O(m)
* O(n²)
- O(log n)
> n × n hücre.

? coktan
Yönsüz bir grafta 7 kenar varsa düğümlerin dereceleri toplamı kaçtır?
- 7
- 21
- 49
- 3,5
* 14
> Her kenar iki düğümün derecesine katkı yapar: 2m.

? coktan
Ağırlıksız bir grafta iki düğüm arasındaki en kısa yolu (en az kenar) bulmak için hangi algoritma kullanılır?
* BFS
- DFS
- Topolojik sıralama
- Heap sort
- İkili arama
> BFS düğümleri başlangıca uzaklık sırasıyla keşfeder.

? coktan
Yönsüz bir grafın komşuluk matrisi için hangisi doğrudur?
- Her zaman köşegen 1'dir
* Simetriktir: M[i][j] = M[j][i]
- Her satırda tek 1 vardır
- Üst üçgen sıfırdır
- Tersinirdir
> Kenar iki yönde de geçerlidir.

? dy
Ağaç, döngü içermeyen bağlantılı bir graftır.
= doğru
> n düğümlü ağaçta n − 1 kenar vardır.

? dy
Komşuluk listesi gösteriminde "u ile v arasında kenar var mı?" sorusu her zaman O(1)'de cevaplanır.
= yanlış
> u'nun listesinde arama gerekir: O(derece(u)); matris gösteriminde O(1)'dir.

? klasik
Yönsüz graf A–B, A–C, B–D, C–D, C–E, D–F, E–F için her düğümün derecesini bulunuz ve el sıkışma lemmasını doğrulayınız.
= A 2, B 2, C 3, D 3, E 2, F 2. Toplam 14 = 2 · 7 (kenar sayısı) ⇒ lemma doğrulanır. Puanlama: dereceler 6, toplam ve doğrulama 4. {{neden: Her düğümün kenar sayısını toplayıp iki kat kenar sayısıyla karşılaştır ¦ İki değer eşit olduğundan el sıkışma lemmasını onayla}}
> Dereceler toplamı her zaman çifttir; tek dereceli düğüm sayısı da çifttir.

? klasik
Yönsüz graf A–B, A–C, B–D, C–D, C–E, D–F, E–F için komşuluk listesini yazınız.
= A: B, C; B: A, D; C: A, D, E; D: B, C, F; E: C, F; F: D, E. Puanlama: her düğüm yaklaşık 1,5, düzen 1.
> Yönsüz grafta her kenar iki listede görünür.

? klasik
Komşuluk matrisi ile komşuluk listesini bellek, kenar sorgusu ve bir düğümün komşularını gezme açısından karşılaştırınız; hangisinin hangi graflarda tercih edileceğini belirtiniz.
= Matris: bellek O(n²), kenar sorgusu O(1), komşuları gezme O(n). Liste: bellek O(n + m), kenar sorgusu O(derece), komşuları gezme O(derece). Seyrek graflarda (m ≪ n²) liste, yoğun graflarda veya sık kenar sorgusunda matris tercih edilir. Puanlama: üç ölçüt 2'şer, tercih 4.
> Sosyal ağlar gibi büyük gerçek graflar genellikle seyrektir.

? klasik
Yönsüz graf A–B, A–C, B–D, C–D, C–E, D–F, E–F'de A'dan başlayarak BFS uygulayınız (komşular alfabetik sırayla); ziyaret sırasını, her adımda kuyruğu ve A'ya uzaklıkları yazınız.
= Kuyruk: [A] → A çıkar, B, C ekle [B C] → B çıkar, D ekle [C D] → C çıkar, E ekle (D zaten işaretli) [D E] → D çıkar, F ekle [E F] → E çıkar [F] → F çıkar. Sıra: A B C D E F. Uzaklıklar: A 0, B 1, C 1, D 2, E 2, F 3. Puanlama: kuyruk adımları 5, sıra 3, uzaklıklar 2.
> Düğümler kuyruğa eklenirken işaretlenir; böylece D iki kez eklenmez.

? klasik
Aynı grafta (A–B, A–C, B–D, C–D, C–E, D–F, E–F) A'dan başlayarak özyinelemeli DFS uygulayınız (komşular alfabetik); ziyaret sırasını ve özyineleme yolunu açıklayınız.
= dfs(A) → B → dfs(B): A ziyaretli, D → dfs(D): B ziyaretli, C → dfs(C): A, D ziyaretli, E → dfs(E): C ziyaretli, F → dfs(F): D, E ziyaretli; geri dönülür. Sıra: A B D C E F. Puanlama: özyineleme yolu 6, sıra 4.
> DFS önce derine iner; BFS ile karşılaştırıldığında C çok daha geç ziyaret edilir.

? klasik
BFS ve DFS'i kullandıkları yapı, ziyaret sırası ve tipik uygulamalar açısından karşılaştırınız.
= BFS: kuyruk; katman katman (başlangıca yakın düğümler önce); ağırlıksız en kısa yol, seviye bulma, iki parçalı graf kontrolü. DFS: yığın/özyineleme; bir yolda derine inip geri döner; döngü tespiti, topolojik sıralama, bağlantılı bileşenler, labirent/geri izleme. İkisi de liste gösteriminde O(n + m). Puanlama: yapı 2, sıra 3, uygulamalar 4, karmaşıklık 1.
> İkisi de bağlantılılık kontrolü için kullanılabilir.

## orta

? coktan
A–B, A–C, B–D, C–D, C–E, D–F, E–F grafında A'dan BFS ile (komşular alfabetik) F'nin A'ya uzaklığı kaçtır?
- 2
- 4
* 3
- 1
- 5
> A → B → D → F veya A → C → E → F.

? coktan
Yönsüz grafta kenarlar A–B, A–C, B–D, C–D, C–E, D–F, E–F'dir. A'dan özyinelemeli DFS (komşular alfabetik) sırası nedir?
- A B C D E F
- A C E F D B
- A B D F E C
* A B D C E F
- A C D B F E
> A → B → D → C → E → F.

? coktan
Komşuluk listesiyle temsil edilen bir grafta BFS'in karmaşıklığı nedir (n düğüm, m kenar)?
- O(n²)
- O(n · m)
- O(m log n)
- O(n log n)
* O(n + m)
> Her düğüm ve kenar sabit sayıda kez işlenir.

? coktan
10 düğümlü basit yönsüz bir grafta en fazla kaç kenar olabilir?
* 45
- 10
- 90
- 100
- 20
> n(n − 1)/2 = 45. {{neden: Tam graf kenar sayısı formülünde n değerini yerine koy}}

? coktan
DAG A → C, B → C, B → D, C → E, D → F, E → F için aşağıdakilerden hangisi geçerli bir topolojik sıra DEĞİLDİR?
- A B C D E F
* A C B D E F
- B A D C E F
- B D A C E F
- B A C E D F
> C, B'den önce gelemez (B → C kenarı var).

? coktan
Topolojik sıralama hangi graflarda tanımlıdır?
- Tüm yönsüz graflarda
- Ağırlıklı graflarda
* Yönlü döngüsüz graflarda (DAG)
- Tam graflarda
- Bağlantılı her grafta
> Döngü varsa döngüdeki düğümler arasında tutarlı bir sıra kurulamaz.

? dy
BFS'te bir düğüm kuyruktan çıkarıldığında değil, kuyruğa eklendiğinde ziyaret edildi olarak işaretlenmelidir.
= doğru
> Aksi hâlde aynı düğüm kuyruğa birden fazla kez girebilir.

? dy
Bir DAG'ın topolojik sırası her zaman tektir.
= yanlış
> Birbirine bağımlı olmayan düğümler farklı sıralarda yer alabilir.

? klasik
Kenarları 1–2, 1–3, 2–3, 3–4 olan yönsüz grafın komşuluk matrisini yazınız; 3 numaralı düğümün derecesini matristen nasıl bulacağınızı açıklayınız.
= Satır/sütun 1–4: [0 1 1 0], [1 0 1 0], [1 1 0 1], [0 0 1 0]. 3'ün derecesi 3. satırdaki 1'lerin sayısıdır: 3. Puanlama: matris 6, derece 4.
> Matris simetriktir ve basit grafta köşegen 0'dır.

? klasik
BFS algoritmasını komşuluk listesi gösterimiyle C veya sözde kodla yazınız; her düğümün başlangıca uzaklığını hesaplayacak şekilde düzenleyiniz.
= ziyaret[] = 0, uzak[] = −1; kuyruğa s ekle, ziyaret[s] = 1, uzak[s] = 0. Kuyruk boş değilken: u = çıkar; u'nun her komşusu v için: if (!ziyaret[v]) { ziyaret[v] = 1; uzak[v] = uzak[u] + 1; kuyruğa ekle(v); } Karmaşıklık O(n + m). Puanlama: başlatma 2, döngü 4, uzaklık güncellemesi 3, karmaşıklık 1.
> uzak[v] = −1 kalan düğümlere başlangıçtan ulaşılamaz.

? klasik
Bir yönsüz grafın bağlantılı bileşen sayısını bulan algoritmayı yazınız. Kenarları 1–2, 2–3, 4–5 olan ve 6 düğümlü (1–6) grafta bileşen sayısını bulunuz.
= sayac = 0; her düğüm u için: if (!ziyaret[u]) { sayac++; dfs(u); } (veya BFS). Bileşenler: {1, 2, 3}, {4, 5}, {6} ⇒ 3. Puanlama: algoritma 6, bileşenler 3, sayı 1.
> Yalnız düğüm (kenarı olmayan) de bir bileşendir.

? klasik
DAG A → C, B → C, B → D, C → E, D → F, E → F için Kahn algoritmasını uygulayınız; giriş derecelerini ve her adımı gösteriniz (eşitlikte alfabetik).
= Giriş dereceleri: A 0, B 0, C 2, D 1, E 1, F 2. Kuyruk [A, B]. A çıkar → C 1. B çıkar → C 0 (ekle), D 0 (ekle). C çıkar → E 0 (ekle). D çıkar → F 1. E çıkar → F 0 (ekle). F çıkar. Sıra: A B C D E F. Puanlama: dereceler 3, adımlar 5, sonuç 2.
> Sıraya giren düğüm sayısı n'den az olsaydı grafta döngü olduğu anlaşılırdı.

? klasik
Yönlü bir grafta döngü olup olmadığını DFS ile nasıl tespit edeceğinizi açıklayınız; neden yönsüz graftaki yöntemden farklı olduğunu belirtiniz.
= Her düğüm için üç durum tutulur: beyaz (ziyaret edilmemiş), gri (DFS yığınında, işleniyor), siyah (bitmiş). DFS sırasında gri bir düğüme kenar bulunursa (geri kenar) döngü vardır. Yönsüz grafta ise ebeveyn dışındaki herhangi bir ziyaret edilmiş komşu döngü gösterir; yönlü grafta siyah bir düğüme kenar döngü anlamına gelmez (ör. iki yoldan aynı düğüme ulaşmak). Puanlama: üç renk 4, geri kenar 3, fark 3.
> Kahn algoritması da yönlü grafta döngü tespiti için kullanılabilir.

## zor

? coktan
Yönsüz bir grafın iki parçalı (bipartite) olup olmadığını kontrol etmek için hangi yöntem uygundur?
- Topolojik sıralama
- Heap sort
- Hash tablosu
* BFS ile düğümleri iki renge boyamak; aynı renkli komşu bulunursa iki parçalı değildir
- AVL dönmeleri
> Tek uzunluklu döngü varsa iki parçalı değildir.

? coktan
n düğümlü bir grafta DFS özyinelemeli yapılırsa en kötü durumda ek bellek nedir?
- O(1)
- O(log n)
- O(n²)
- O(m)
* O(n)
> Bir yol tüm düğümleri içerebilir; özyineleme derinliği n olur.

? coktan
Komşuluk matrisiyle temsil edilen bir grafta BFS'in karmaşıklığı nedir?
* O(n²)
- O(n + m)
- O(m)
- O(n log n)
- O(n³)
> Her düğümün komşularını bulmak için tüm satır taranır.

? coktan
Tam graf K₅'te (5 düğüm, her çift bağlı) kaç kenar vardır ve her düğümün derecesi kaçtır?
- 5 ve 2
* 10 ve 4
- 20 ve 4
- 10 ve 5
- 25 ve 5
> n(n − 1)/2 = 10; her düğüm diğer 4 düğüme bağlı.

? coktan
Kahn algoritması uygulanırken hiçbir düğümün giriş derecesi 0 değilse ne sonucuna varılır?
- Graf boştur
- Graf bağlantısızdır
* Grafta döngü vardır
- Topolojik sıra tektir
- Graf yönsüzdür
> Her DAG'da giriş derecesi 0 olan en az bir düğüm vardır.

? coktan
Bir labirentte çıkışa giden EN KISA yolu bulmak için hangisi tercih edilir?
- DFS
- Topolojik sıralama
- Rastgele yürüyüş
* BFS
- Heap sort
> Her adımın maliyeti eşitse BFS en kısa yolu garanti eder; DFS herhangi bir yol bulur.

? dy
Yönsüz bir grafta DFS sırasında ebeveyni olmayan, daha önce ziyaret edilmiş bir komşuya rastlanması döngü olduğunu gösterir.
= doğru
> Bu bir geri kenardır.

? klasik
Ders önkoşulları: Programlama → Veri Yapıları, Matematik → Ayrık Matematik, Veri Yapıları → Algoritmalar, Ayrık Matematik → Algoritmalar, Algoritmalar → Yapay Zekâ. Bu ilişkiyi graf olarak modelleyip bir topolojik sıra bulunuz ve Kahn algoritmasının adımlarını yazınız.
= Düğümler: P, M, VY, AM, AL, YZ; kenarlar P → VY, M → AM, VY → AL, AM → AL, AL → YZ. Giriş dereceleri: P 0, M 0, VY 1, AM 1, AL 2, YZ 1. Kuyruk [M, P] (alfabetik). M → AM 0 ekle; P → VY 0 ekle; AM → AL 1; VY → AL 0 ekle; AL → YZ 0 ekle; YZ. Bir sıra: M, P, AM, VY, AL, YZ (P, VY, M, AM, AL, YZ da geçerlidir). Puanlama: modelleme 3, adımlar 5, sıra 2.
> Topolojik sıralama ders planlama, derleme bağımlılıkları ve görev zamanlamada kullanılır.

? klasik
BFS'in ağırlıksız grafta en kısa yolu neden bulduğunu, ağırlıklı grafta neden bulamayabileceğini bir örnekle açıklayınız.
= BFS düğümleri başlangıca uzaklık (kenar sayısı) sırasıyla keşfeder; bir düğüm ilk kez keşfedildiğinde daha az kenarlı bir yol olamaz. Ağırlıklı grafta kenar sayısı az olan yol daha pahalı olabilir: A–B (10) ve A–C (1), C–B (1) ise BFS A → B'yi (1 kenar, maliyet 10) bulur; oysa A → C → B (2 kenar, maliyet 2) daha kısadır. Ağırlıklı graflarda Dijkstra kullanılır. Puanlama: BFS açıklaması 4, örnek 4, Dijkstra 2.
> Dijkstra, kuyruk yerine öncelik kuyruğu (heap) kullanan bir BFS genellemesidir.

? klasik
DFS ile topolojik sıralama yapmanın yöntemini açıklayınız ve DAG A → C, B → C, B → D, C → E, D → F, E → F üzerinde (düğümler ve komşular alfabetik sırayla) uygulayınız.
= DFS'te bir düğümün tüm komşuları bittikten sonra düğüm bir listenin başına eklenir (ya da yığına push edilir; sonunda ters çevrilir). dfs(A): C → E → F; F biter, E biter, C biter, A biter ⇒ bitiş sırası F, E, C, A. dfs(B): C ziyaretli, D → F ziyaretli; D biter, B biter ⇒ F, E, C, A, D, B. Ters: B D A C E F. Puanlama: yöntem 4, DFS izleme 4, sonuç 2.
> B D A C E F, Kahn'ın verdiği A B C D E F'den farklıdır ama ikisi de geçerlidir.

? klasik
Bir sosyal ağda (yönsüz graf) iki kişinin "kaç adım uzaklıkta" olduğunu ve aralarındaki bağlantı zincirini bulmak için BFS'i nasıl değiştirirsiniz? Ebeveyn dizisini kullanarak yolu yeniden kurmayı açıklayınız.
= BFS'te her düğüm keşfedildiğinde ebeveyn[v] = u kaydedilir ve uzak[v] = uzak[u] + 1 yapılır. Hedef bulunduğunda (veya BFS bittiğinde) uzak[hedef] adım sayısıdır. Yol, hedeften başlanıp ebeveyn zinciri boyunca başlangıca kadar geri gidilerek bulunur ve ters çevrilir. Hedefe ulaşınca BFS erken durdurulabilir. Puanlama: ebeveyn kaydı 3, uzaklık 2, yolu kurma 4, erken durma 1.
> "Altı derece ayrılık" kuramı bu tür hesaplarla incelenir.

? klasik
Kenarları 1–2, 1–3, 2–4, 3–4, 4–5 olan yönsüz grafın iki parçalı olup olmadığını BFS boyamasıyla belirleyiniz; ardından 2–3 kenarı eklenirse sonucun nasıl değiştiğini açıklayınız.
= BFS 1'den: 1 kırmızı; 2, 3 mavi; 4 (2'nin komşusu) kırmızı; 3–4: mavi-kırmızı uyumlu; 5 mavi. Hiçbir kenar aynı renkli iki düğümü bağlamaz ⇒ iki parçalıdır ({1, 4}, {2, 3, 5}). 2–3 kenarı eklenirse ikisi de mavi ⇒ çakışma ⇒ iki parçalı değildir (1–2–3 tek uzunluklu döngü). Puanlama: boyama 5, sonuç 2, ek kenar analizi 3.
> Bir graf ancak ve ancak tek uzunluklu döngü içermiyorsa iki parçalıdır.

## kolay

? klasik
Yönlü ve yönsüz graf ile ağırlıklı graf kavramlarını açıklayınız; her biri için gerçek hayattan bir örnek veriniz.
= Yönsüz: kenarın yönü yoktur, ilişki karşılıklıdır (Facebook arkadaşlığı). Yönlü: kenar tek yönlüdür (Instagram takip ilişkisi, tek yönlü sokaklar, web bağlantıları). Ağırlıklı: kenarların bir değeri vardır (şehirler arası mesafe, ağ gecikmesi, uçuş fiyatı). Puanlama: üç tanım 2'şer, örnekler 4.
> Bir graf hem yönlü hem ağırlıklı olabilir (ör. tek yönlü yollar ve süreleri).

? klasik
Bir grafın ağaç olması için gereken koşulları yazınız. 6 düğümlü ve 5 kenarlı bir graf her zaman ağaç mıdır? Açıklayınız.
= Ağaç: bağlantılı ve döngüsüz yönsüz graf; eşdeğer olarak bağlantılı ve n − 1 kenarlı ya da döngüsüz ve n − 1 kenarlı. 6 düğüm 5 kenar her zaman ağaç değildir: örneğin 4 düğümlü bir döngü (4 kenar) + bir kenarla bağlı 2 düğüm (1 kenar) olabilir — bağlantısız ve döngülü. Ek olarak bağlantılı (veya döngüsüz) olduğu bilinirse ağaçtır. Puanlama: koşullar 5, karşı örnek ve açıklama 5.
> n − 1 kenar tek başına yetmez; ikinci bir koşul gerekir.

## orta

? klasik
Yönsüz graf A–B, A–C, B–D, C–D, C–E, D–F, E–F'de A'dan yığın tabanlı (özyinelemesiz) DFS uygulayınız. Komşular alfabetik sırayla ziyaret edilecek şekilde yığına ters sırada eklensin; her adımda yığını ve ziyaret sırasını yazınız.
= [A] → A ziyaret, C, B push (B tepede) [C B] → B ziyaret, D push [C D] → D ziyaret, F, C push [C F C] → C ziyaret, E push (A, D ziyaretli) [C F E] → E ziyaret, F push [C F F] → F ziyaret [C F] → F ziyaretli atla → C ziyaretli atla. Sıra: A B D C E F. Puanlama: yığın adımları 6, sıra 4.
> Yığın tabanlı DFS, özyinelemeli DFS ile aynı sırayı vermesi için komşular ters sırada push edilir ve ziyaretli düğümler pop edilince atlanır.

? klasik
Komşuluk listesiyle temsil edilen bir grafta BFS'in neden O(n + m) sürdüğünü açıklayınız; komşuluk matrisiyle neden O(n²) olduğunu belirtiniz.
= Her düğüm kuyruğa en fazla bir kez girer ve çıkar: O(n). Her düğüm çıkarıldığında komşu listesi gezilir; tüm listelerin toplam uzunluğu yönsüz grafta 2m: O(m). Toplam O(n + m). Matriste bir düğümün komşularını bulmak için n uzunluğundaki satırın tamamı taranır: n düğüm × n = O(n²). Puanlama: liste analizi 6, matris analizi 4.
> Seyrek graflarda (m ≈ n) liste gösterimi büyük fark yaratır.
