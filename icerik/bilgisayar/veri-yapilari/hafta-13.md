# 13. Hafta: Graflar

## kolay

? coktan
Bir graf hangi iki kümeden oluşur?
- Düğümler ve yapraklar
* Düğümler (köşeler) ve kenarlar
- Kökler ve dallar
- Diziler ve listeler
- Anahtarlar ve değerler
> G = (V, E): V düğüm kümesi, E düğüm çiftlerini bağlayan kenar kümesidir.

? coktan
Yönsüz bir grafta bir düğümün derecesi neyi ifade eder?
- Düğümün kökten uzaklığını
* Düğüme bağlı kenar sayısını
- Düğümün numarasını
- Graf içindeki döngü sayısını
- Düğümün ağırlığını
> Derece, düğüme değen kenar sayısıdır.

? coktan
n düğümlü bir graf komşuluk matrisi ile saklanırsa ne kadar bellek gerekir?
- O(n)
- O(n log n)
* O(n²)
- O(n + e)
- O(e)
> n×n bir matris tutulur; kenar sayısından bağımsızdır.

? coktan
Genişlik öncelikli arama (BFS) hangi veri yapısını kullanır?
- Yığın
* Kuyruk
- Heap
- İkili arama ağacı
- Hash tablosu
> BFS düğümleri keşfedildikleri sırayla işler: FIFO.

? coktan
Derinlik öncelikli arama (DFS) özyinelemesiz yazılırsa hangi veri yapısı kullanılır?
* Yığın
- Kuyruk
- Öncelikli kuyruk
- Dizi üzerinde ikili arama
- Hash tablosu
> DFS bir yolda olabildiğince derine iner; geri dönüş LIFO yapıyla yapılır.

? dy
Yönsüz bir grafta tüm düğümlerin derecelerinin toplamı kenar sayısının iki katıdır.
= doğru
> Her kenar iki uç düğümün derecesine birer katkı yapar (el sıkışma lemması).

? dy
Seyrek graflar (e ≪ n²) için komşuluk matrisi, komşuluk listesinden daha az bellek kullanır.
= yanlış
> Komşuluk listesi O(n + e), matris O(n²) bellek kullanır; seyrek grafta liste çok daha verimlidir.

? klasik
Komşuluk matrisi ve komşuluk listesi gösterimlerini; bellek, iki düğüm arasında kenar kontrolü ve bir düğümün tüm komşularını dolaşma açısından karşılaştırınız.
= Bellek: matris O(n²), liste O(n + e). Kenar kontrolü (u, v): matris O(1), liste O(derece(u)). Komşuları dolaşma: matris O(n), liste O(derece(u)). Sonuç: yoğun graflarda ve sık kenar sorgusunda matris, seyrek graflarda ve gezinme algoritmalarında (BFS/DFS) liste tercih edilir. Puanlama: her doğru karşılaştırma 3 puan, sonuç 1 puan.
> BFS/DFS komşuluk listesiyle O(n + e), matrisle O(n²) sürer.

## orta

? coktan
Aşağıdaki yönsüz grafta A dan başlayan BFS ziyaret sırası nedir? (Komşular alfabetik sırada işlenir)
```
A: B, C
B: A, D, E
C: A, F
D: B
E: B, F
F: C, E
```
* A B C D E F
- A B D E C F
- A C F E B D
- A B E F C D
- A B C E D F
> Önce A nın komşuları (B, C), sonra B nin yeni komşuları (D, E), sonra C nin (F).

? coktan
Aynı grafta A dan başlayan özyinelemeli DFS ziyaret sırası nedir? (Komşular alfabetik sırada)
- A B C D E F
* A B D E F C
- A C F E B D
- A B E D F C
- A B D F E C
> A → B → D (çıkmaz, geri) → E → F → C.

? coktan
BFS ve DFS nin komşuluk listesiyle zaman karmaşıklığı nedir?
- O(n)
- O(e)
* O(n + e)
- O(n · e)
- O(n²)
> Her düğüm bir kez kuyruğa/yığına girer ve her kenar bir (yönsüzde iki) kez incelenir.

? coktan
Ağırlıksız bir grafta iki düğüm arasındaki en kısa yolu (kenar sayısı olarak) bulmak için hangi algoritma kullanılır?
* BFS
- DFS
- Heap sort
- İkili arama
- Topolojik sıralama
> BFS düğümleri kaynaktan uzaklık sırasına göre keşfeder.

? coktan
Yönlü döngüsüz bir grafta (DAG) düğümleri, her kenar u → v için u, v den önce gelecek şekilde sıralamaya ne ad verilir?
- BFS sıralaması
* Topolojik sıralama
- Inorder sıralama
- Kruskal sıralaması
- Ağırlık sıralaması
> Ders ön koşulları gibi bağımlılık sıralamalarında kullanılır.

? dy
Bağlantılı ve döngüsüz yönsüz bir graf bir ağaçtır.
= doğru
> Ağacın tanımlarından biri budur; n düğümlü böyle bir grafta n − 1 kenar vardır.

? dy
Topolojik sıralama, döngü içeren yönlü graflarda da yapılabilir.
= yanlış
> Döngü varsa döngüdeki düğümlerin hiçbiri ötekilerden önce gelemez; topolojik sıra yoktur.

? klasik
Kahn algoritması ile topolojik sıralamayı açıklayınız ve şu ders ön koşul grafına uygulayınız: Mat1 → Mat2, Mat1 → Fizik2, Fizik1 → Fizik2, Mat2 → Diferansiyel.
= Kahn: her düğümün giriş derecesi hesaplanır; giriş derecesi 0 olanlar kuyruğa konur. Kuyruktan çıkan düğüm sıraya yazılır ve çıkış kenarları silinir; giriş derecesi 0 a düşen komşular kuyruğa eklenir. Sonunda tüm düğümler sıralanmadıysa graf döngülüdür. Uygulama: giriş dereceleri Mat1=0, Fizik1=0, Mat2=1, Fizik2=2, Diferansiyel=1. Kuyruk [Mat1, Fizik1]. Mat1 çıkar → Mat2 (0) ve Fizik2 (1); kuyruk [Fizik1, Mat2]. Fizik1 çıkar → Fizik2 (0); kuyruk [Mat2, Fizik2]. Mat2 çıkar → Diferansiyel (0). Sonuç: Mat1, Fizik1, Mat2, Fizik2, Diferansiyel. Puanlama: algoritma (5), giriş dereceleri (2), doğru geçerli bir sıra (3).
> Topolojik sıra tek olmak zorunda değildir; ön koşulları sağlayan her sıra doğrudur.

## zor

? coktan
n düğümlü yönsüz basit bir grafta en fazla kaç kenar olabilir?
- n − 1
- n
* n(n − 1)/2
- n²
- 2ⁿ
> Her düğüm çifti en fazla bir kenarla bağlanır: C(n, 2).

? coktan
Yönsüz bir grafta DFS sırasında, ziyaret edilmiş ve ebeveyn olmayan bir düğüme giden bir kenar bulunursa bu neyi gösterir?
- Graf bağlantılı değildir
* Grafta döngü vardır
- Graf bir ağaçtır
- Graf iki parçalıdır
- Graf tam graftır
> Bu bir geri kenardır (back edge); geri kenar döngü demektir.

? coktan
Bir grafın iki parçalı (bipartite) olup olmadığı nasıl kontrol edilir?
- DFS ile döngü sayısı sayılarak
* BFS/DFS ile düğümler iki renge boyanarak; aynı renkli komşu bulunursa iki parçalı değildir
- Kenarlar ağırlığa göre sıralanarak
- Topolojik sıralama yapılarak
- Derece toplamı kontrol edilerek
> Bir graf ancak ve ancak tek uzunlukta döngü içermiyorsa iki parçalıdır.

? coktan
DFS tabanlı topolojik sıralamada sonuç nasıl elde edilir?
- Düğümler keşfedildikleri sırayla yazılır
* Düğümler bitiş (tüm torunları işlendikten sonra) sırasının tersiyle yazılır
- Düğümler numara sırasıyla yazılır
- Düğümler derece sırasıyla yazılır
- Sadece yapraklar yazılır
> u → v kenarında v, u dan önce biter; ters bitiş sırası u yu v den önce koyar.

? coktan
Bağlantılı bileşen sayısını bulmak için ziyaret edilmemiş her düğümden BFS/DFS başlatılırsa toplam karmaşıklık nedir? (komşuluk listesi)
- O(n²)
* O(n + e)
- O(n · e)
- O(e log n)
- O(n log n)
> Her düğüm ve kenar toplamda bir kez işlenir; dış döngü sadece başlatma yapar.

? dy
Ağırlıklı (pozitif ağırlıklı) bir grafta en kısa yolu bulmak için BFS doğrudan kullanılabilir.
= yanlış
> BFS kenar sayısını minimize eder; farklı ağırlıklarda Dijkstra gibi algoritmalar gerekir.

? dy
Bir yönlü grafın DFS ağacında geri kenar (back edge) bulunmuyorsa graf döngüsüzdür (DAG).
= doğru
> Yönlü grafta döngü olması ile DFS de geri kenar bulunması denktir.

? klasik
Yönsüz, ağırlıksız ve bağlantılı bir grafta bir kaynak düğümden tüm düğümlere en kısa yol uzunluklarını bulan algoritmayı yazınız; neden doğru sonuç verdiğini ve karmaşıklığını açıklayınız.
= BFS: mesafe[kaynak] = 0, diğerleri ∞; kaynak kuyruğa konur. Kuyruktan çıkan u nun her komşusu v için mesafe[v] = ∞ ise mesafe[v] = mesafe[u] + 1 yapılır ve v kuyruğa eklenir. Doğruluk: BFS düğümleri mesafe katmanları halinde işler; kuyruk her an mesafe değerleri en fazla 1 farklı olan düğümler içerir, bu yüzden bir düğüm ilk keşfedildiğinde bulunan mesafe en kısasıdır. Karmaşıklık O(n + e). Puanlama: algoritma (5), doğruluk gerekçesi (3), karmaşıklık (2).
> Ebeveyn dizisi tutularak yolların kendisi de geri izlenebilir.
