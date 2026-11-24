# 11. Hafta: Graf Gezinme Algoritmaları

## kolay

? coktan
Komşuluk listesiyle gösterilen bir grafta BFS nin karmaşıklığı nedir? (V düğüm, E kenar)
- Θ(V²)
* Θ(V + E)
- Θ(V·E)
- Θ(E log V)
- Θ(V log V)
> Her düğüm bir kez kuyruğa girer, her kenar sabit sayıda incelenir.

? coktan
BFS hangi veri yapısını kullanır?
* Kuyruk (FIFO)
- Yığın (LIFO)
- Öncelik kuyruğu
- Hash tablosu
- İkili arama ağacı
> Düğümler keşfedilme sırasıyla işlenir.

? coktan
Ağırlıksız bir grafta kaynaktan diğer düğümlere en az kenarlı yolları hangi algoritma bulur?
- DFS
* BFS
- Topolojik sıralama
- Kruskal
- Prim
> BFS düğümleri kaynağa uzaklık sırasıyla katman katman keşfeder.

? coktan
Topolojik sıralama hangi graflarda tanımlıdır?
- Tüm yönsüz graflarda
* Yönlü döngüsüz graflarda (DAG)
- Ağırlıklı graflarda
- Tam graflarda
- Döngü içeren yönlü graflarda
> Döngü varsa döngüdeki düğümleri sıraya koymak imkânsızdır.

? coktan
Komşuluk matrisiyle gösterilen bir grafta DFS nin karmaşıklığı nedir?
- Θ(V + E)
* Θ(V²)
- Θ(E)
- Θ(V log V)
- Θ(V³)
> Her düğüm için matrisin tüm satırı taranır.

? dy
DFS özyinelemeyle ya da açık bir yığınla uygulanabilir.
= doğru
> Özyineleme çağrı yığınını kullanır.

? dy
Yönsüz bir graf bağlantılı ise BFS ağacı ile DFS ağacı her zaman aynıdır.
= yanlış
> İkisi de kapsayan ağaç üretir ama genellikle farklı ağaçlardır.

? klasik
Yönlü graf: A→C, B→C, B→D, C→E, D→E, E→F. Kahn algoritmasıyla (giriş derecesi 0 olan düğümlerden alfabetik olanı önce seçerek) topolojik sırayı bulunuz; her adımda giriş derecelerini gösteriniz.
= Başlangıç giriş dereceleri: A 0, B 0, C 2, D 1, E 2, F 1. Kuyruk {A, B}. A çıkar → C: 1. B çıkar → C: 0, D: 0; kuyruk {C, D}. C çıkar → E: 1. D çıkar → E: 0. E çıkar → F: 0. F çıkar. Sıra: A, B, C, D, E, F. Puanlama: giriş dereceleri (3), adımlar (5), sonuç (2).
> Kuyruk boşaldığında işlenmemiş düğüm kalırsa graf döngü içerir.

## orta

? coktan
Yönlü bir grafta döngü olup olmadığını DFS ile nasıl anlarız?
- Çapraz kenar bulunursa
* Geri kenar (gri/aktif bir düğüme giden kenar) bulunursa
- İleri kenar bulunursa
- Ağaç kenarı bulunursa
- Yaprak düğüm bulunursa
> Geri kenar, DFS yığınındaki bir ataya dönüş demektir.

? coktan
DFS tabanlı topolojik sıralamada düğümler hangi sıraya göre dizilir?
- Keşif zamanı artan
* Bitiş zamanı azalan
- Bitiş zamanı artan
- Derece azalan
- Alfabetik
> Bir düğüm, ondan ulaşılabilen tüm düğümlerden sonra biter.

? coktan
Kenarlar 1→2, 2→3, 3→1, 3→4, 4→5, 5→6, 6→4, 6→7 olan yönlü grafın kaç güçlü bağlı bileşeni (SCC) vardır?
- 1
- 2
* 3
- 4
- 7
> {1, 2, 3}, {4, 5, 6}, {7}.

? coktan
Kosaraju algoritması SCC leri nasıl bulur?
- Tek bir BFS ile
* DFS ile bitiş sıralarını bulur, sonra ters çevrilmiş grafta bitiş zamanı azalan sırayla DFS yapar
- Kruskal ile
- Topolojik sıralamayı iki kez uygular
- Tüm çiftler için yol kontrol eder
> Toplam Θ(V + E).

? coktan
Yönsüz bir grafın iki parçalı (bipartite) olup olmadığı nasıl test edilir?
- DFS ile döngü sayılarak
* BFS ile katmanlar iki renkle boyanır; aynı renkli iki komşu varsa iki parçalı değildir
- Topolojik sıralamayla
- Dijkstra ile
- Kenar sayısına bakılarak
> Graf ancak ve ancak tek uzunlukta döngü içermiyorsa iki parçalıdır.

? dy
Yönsüz bir grafta DFS sırasında yalnızca ağaç kenarları ve geri kenarlar oluşur.
= doğru
> İleri ve çapraz kenarlar yalnızca yönlü graflarda ortaya çıkar.

? dy
Bir DAG ın yalnızca bir tane topolojik sırası vardır.
= yanlış
> Genellikle birden çok geçerli sıra vardır; sıra yalnızca DAG bir Hamilton yolu içeriyorsa tektir.

? klasik
Yönsüz graf: kenarlar 1-2, 1-3, 2-4, 3-4, 4-5, 5-6. 1 numaralı düğümden başlayarak BFS uygulayınız (komşular küçükten büyüğe). Kuyruk durumlarını, her düğümün uzaklığını ve ebeveynini veriniz.
= Kuyruk: [1] → 1 çıkar, 2 ve 3 eklenir [2, 3] → 2 çıkar, 4 eklenir [3, 4] → 3 çıkar (4 zaten keşfedildi) [4] → 4 çıkar, 5 eklenir [5] → 5 çıkar, 6 eklenir [6] → 6 çıkar. Uzaklıklar/ebeveynler: 1: 0/–, 2: 1/1, 3: 1/1, 4: 2/2, 5: 3/4, 6: 4/5. Puanlama: kuyruk adımları (4), uzaklıklar (3), ebeveynler (3).
> Ebeveyn işaretçileri izlenerek en kısa yol (ör. 1-2-4-5-6) elde edilir.

## zor

? coktan
Tarjan algoritması SCC leri bulmak için hangi değerleri kullanır?
- Uzaklık ve ebeveyn
* Keşif indeksi (index) ve ulaşılabilen en küçük indeks (low-link)
- Giriş ve çıkış dereceleri
- Kenar ağırlıkları
- Renkler ve katmanlar
> low[v] == index[v] ise v bir SCC nin köküdür; tek DFS geçişiyle çalışır.

? coktan
Yönsüz bir grafta bir köprü (bridge) kenarı (u, v) için (v, u nun DFS çocuğu) hangi koşul geçerlidir?
- low[v] ≤ disc[u]
* low[v] > disc[u]
- disc[v] < disc[u]
- low[u] > disc[v]
- low[v] = 0
> v nin alt ağacından u ya veya atalarına geri kenar yoktur.

? coktan
Bir grafın SCC lerinin her biri tek bir düğüme indirgendiğinde oluşan grafın (bileşen grafı) özelliği nedir?
- Tam graftır
* DAG dır
- Ağaçtır
- Her zaman tek düğümlüdür
- Döngü içerir
> Bileşenler arasında döngü olsaydı bu bileşenler aynı SCC de olurdu.

? coktan
Yönlü bir grafta DFS sırasında (u, v) kenarı incelendiğinde v siyah (bitmiş) ve keşif(u) > keşif(v) ise bu kenar hangi türdür?
- Ağaç kenarı
- Geri kenar
- İleri kenar
* Çapraz kenar
- Belirlenemez
> v, u dan önce keşfedilip bitmiştir; ata-torun ilişkisi yoktur.

? coktan
Ağırlıksız, yönsüz bir grafın çapını (en uzun en kısa yol) hesaplamanın basit yöntemi ve karmaşıklığı nedir?
- Bir DFS, Θ(V + E)
* Her düğümden BFS, Θ(V(V + E))
- Dijkstra, Θ(E log V)
- Topolojik sıra, Θ(V + E)
- Kruskal, Θ(E log E)
> Ağaçlarda iki BFS yeterlidir; genel graflarda yeterli değildir.

? dy
Kahn algoritmasında kuyruk boşaldığında işlenen düğüm sayısı V den azsa graf en az bir yönlü döngü içerir.
= doğru
> Döngüdeki düğümlerin giriş derecesi hiçbir zaman 0 olmaz.

? dy
DFS ile ağırlıksız bir grafta en kısa yollar her zaman bulunur.
= yanlış
> DFS ilk bulduğu uzun bir yoldan da düğüme ulaşabilir; en kısa yollar için BFS gerekir.

? klasik
Yönlü bir grafta güçlü bağlı bileşenleri bulan Kosaraju algoritmasını adım adım açıklayınız, doğruluğunun temel fikrini ve karmaşıklığını belirtiniz.
= 1) G üzerinde DFS uygulanır, düğümler bitiş zamanına göre bir yığına konur. 2) Tüm kenarlar ters çevrilerek Gᵀ elde edilir. 3) Yığından (bitiş zamanı azalan) düğümler alınır; ziyaret edilmemiş her düğümden Gᵀ de DFS başlatılır; her DFS ağacı bir SCC dir. Fikir: bitiş zamanı en büyük düğüm, bileşen grafının bir kaynak bileşenindedir; Gᵀ de bu bileşenden başka bileşene çıkış yoktur, bu yüzden DFS tam olarak o bileşeni dolaşır. Sonraki aramalar da aynı mantıkla sırayla bileşenleri ayırır. Karmaşıklık: iki DFS ve ters çevirme, Θ(V + E). Puanlama: adımlar (5), doğruluk fikri (3), karmaşıklık (2).
> Tarjan algoritması aynı işi tek DFS geçişiyle yapar.
