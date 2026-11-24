# 13. Hafta: Minimum Kapsayan Ağaç ve Ağ Akışı

## kolay

? coktan
V düğümlü bağlantılı bir grafın kapsayan ağacında kaç kenar vardır?
- V
* V − 1
- V + 1
- 2V
- V(V − 1)/2
> Ağaç, döngüsüz ve bağlantılıdır.

? coktan
Kruskal algoritması kenarları hangi sırayla işler?
* Ağırlığa göre artan sırada; döngü oluşturmayan kenarı ekler
- Ağırlığa göre azalan sırada
- Rastgele
- Bir düğümden başlayıp komşulara yayılarak
- Alfabetik
> Döngü kontrolü union-find ile yapılır.

? coktan
Prim algoritması nasıl çalışır?
- Tüm kenarları sıralar ve tek tek ekler
* Bir düğümden başlar; her adımda ağaca bağlı en hafif kenarı ekleyerek ağacı büyütür
- Her düğümden en kısa yolları bulur
- Kenarları ağır olandan başlayarak siler
- BFS ağacını döndürür
> Dijkstra ya benzer şekilde öncelik kuyruğu kullanır.

? coktan
Union-find (ayrık kümeler) yapısı Kruskal da ne için kullanılır?
- Kenarları sıralamak için
* Bir kenarın iki ucunun aynı bileşende olup olmadığını (döngü oluşup oluşmayacağını) hızlıca kontrol etmek için
- En kısa yolu bulmak için
- Akışı hesaplamak için
- Düğümleri renklendirmek için
> find ve union işlemleri yol sıkıştırma ve rank ile neredeyse sabit sürelidir.

? coktan
Maksimum akış minimum kesim teoremi neyi söyler?
- Maksimum akış her zaman sıfırdır
* Bir ağdaki maksimum akış değeri, s-t kesimlerinin en küçük kapasitesine eşittir
- Minimum kesim kenar sayısına eşittir
- Akış yalnızca bir yoldan gider
- Maksimum akış toplam kapasitenin yarısıdır
> Ford-Fulkerson yöntemi bu teoreme dayanır.

? dy
Tüm kenar ağırlıkları farklı olan bağlantılı bir grafın minimum kapsayan ağacı tektir.
= doğru
> Eşit ağırlıklar varsa birden çok MST olabilir.

? dy
Bir akış ağında bir kenardaki akış kapasitesini aşabilir, yeter ki toplam akış korunsun.
= yanlış
> Kapasite kısıtı: 0 ≤ f(u, v) ≤ c(u, v).

? klasik
Yönsüz graf: A-B 4, A-C 3, B-C 1, B-D 2, C-D 4, C-E 5, D-E 6, D-F 7, E-F 8. Kruskal algoritmasıyla MST yi bulunuz; her kenar için eklenme veya reddedilme gerekçesini ve toplam ağırlığı veriniz.
= Sıralı kenarlar: B-C 1 (ekle), B-D 2 (ekle), A-C 3 (ekle), A-B 4 (red: A ve B aynı bileşende, döngü), C-D 4 (red: döngü), C-E 5 (ekle), D-E 6 (red: döngü), D-F 7 (ekle; 5 kenar = V − 1, dur). MST: {B-C, B-D, A-C, C-E, D-F}, toplam 1 + 2 + 3 + 5 + 7 = 18. Puanlama: sıralama (2), kenar kararları ve gerekçeleri (5), toplam ağırlık (3).
> Prim algoritması A dan başlatılırsa aynı ağacı bulur (ağırlıklar eşit olmayan kenarlarla belirlenir).

## orta

? coktan
İkili heap ile Prim algoritmasının ve sıralamayla Kruskal algoritmasının karmaşıklıkları nedir?
- Θ(V²) ve Θ(E²)
* Θ(E log V) ve Θ(E log E) (= Θ(E log V))
- Θ(V + E) ve Θ(V + E)
- Θ(VE) ve Θ(V³)
- Θ(V log V) ve Θ(E)
> log E ≤ 2 log V olduğundan iki ifade asimptotik olarak aynıdır.

? coktan
MST algoritmalarının doğruluğu hangi özelliğe dayanır?
- Döngü özelliği: her döngüdeki en hafif kenar MST de değildir
* Kesim özelliği: herhangi bir kesimi geçen en hafif kenar bir MST ye aittir
- Optimal alt yapı olmadığına
- Negatif kenar olmamasına
- BFS sırasına
> Döngü özelliğinin doğrusu: her döngüdeki tek en ağır kenar MST de bulunmaz.

? coktan
Ford-Fulkerson yönteminde artık graf (residual graph) ne gösterir?
- Yalnızca dolu kenarları
* Her kenarda kalan kapasiteyi ve gönderilen akışın geri alınabileceği ters kenarları
- Minimum kapsayan ağacı
- En kısa yolları
- Kesimi oluşturan düğümleri
> Ters kenarlar yanlış seçilmiş akışların düzeltilmesini sağlar.

? coktan
Edmonds-Karp algoritması Ford-Fulkerson dan nasıl ayrılır?
- DFS ile rastgele yol seçer
* Artırma yollarını BFS ile (en az kenarlı yol) seçer; Θ(VE²) süre garantisi verir
- Yalnızca tam sayı kapasitelerde çalışır
- Akışı azaltarak ilerler
- Kesimi doğrudan bulur
> Ford-Fulkerson un süresi akış değerine bağlıdır; Edmonds-Karp polinomdur.

? coktan
İki parçalı bir grafta maksimum eşleme (bipartite matching) nasıl bulunabilir?
- Kruskal ile
* Kaynaktan sol tarafa ve sağ taraftan hedefe birim kapasiteli kenarlar eklenip maksimum akış hesaplanarak
- Dijkstra ile
- Topolojik sıralamayla
- Floyd-Warshall ile
> Tam sayı akış teoremi gereği akış 0/1 değerli seçilebilir.

? dy
Ford-Fulkerson yöntemi tam sayı kapasitelerle her zaman sonlanır.
= doğru
> Her artırma akışı en az 1 artırır; kapasiteler irrasyonel ise sonlanmayabilir.

? dy
MST, herhangi iki düğüm arasındaki en kısa yolu içerir.
= yanlış
> MST toplam ağırlığı en aza indirir; iki düğüm arasındaki ağaç yolu en kısa yol olmayabilir.

? klasik
Akış ağı: s→a 10, s→c 10, a→c 2, a→b 4, a→d 8, c→d 9, d→b 6, b→t 10, d→t 10. Maksimum akışı Ford-Fulkerson (veya Edmonds-Karp) ile bulunuz; artırma yollarını ve bir minimum kesimi gösteriniz.
= Örnek artırma yolları: s→a→b→t 4; s→a→d→t 6 (a→d de 2 kalır); s→c→d→b→t 6 (d→b doldu); s→c→d→t 3 (c→d doldu, d→t de 1 kalır). Toplam 4 + 6 + 6 + 3 = 19. Artık grafta s den ulaşılabilen düğümler {s, c}; kesim (S = {s, c}, T = {a, b, d, t}) kenarları s→a 10 ve c→d 9: kapasite 19. Akış = kesim olduğundan akış maksimumdur. Puanlama: artırma yolları (5), toplam akış (2), minimum kesim ve teoremle doğrulama (3).
> Farklı yol seçimleri aynı maksimum değere ulaşır.

## zor

? coktan
Union-find yapısında yol sıkıştırma (path compression) ve rütbeye göre birleştirme (union by rank) birlikte kullanılırsa m işlemin toplam süresi nedir?
- Θ(m log n)
* Θ(m·α(n)) (α ters Ackermann fonksiyonu, pratikte ≤ 4)
- Θ(m²)
- Θ(m n)
- Θ(m)
> α(n) çok yavaş büyür; neredeyse doğrusaldır.

? coktan
Yönsüz bir grafta en az kaç kenar silinirse s ve t bağlantısız kalır? Bu problem nasıl çözülür?
- BFS ile, cevap s nin derecesi
* Her kenar iki yönde kapasite 1 alınır ve s-t maksimum akışı hesaplanır (Menger teoremi)
- Kruskal ile
- Dijkstra ile
- Topolojik sıralama ile
> Kenar ayrık s-t yollarının en büyük sayısı, en küçük s-t kenar kesimine eşittir.

? coktan
Bir grafta tüm kenar ağırlıkları negatif ise MST algoritmaları ne yapar?
- Çalışmaz
* Normal şekilde çalışır; MST yalnızca kenarların göreli sırasına bağlıdır
- Maksimum kapsayan ağaç bulur
- Döngüye girer
- Bellman-Ford gerektirir
> Ağırlıklara sabit eklemek MST yi değiştirmez çünkü her kapsayan ağacın kenar sayısı aynıdır.

? coktan
Bir MST nin ağırlıkları değişmeden yeni bir kenar (u, v, w) eklendiğinde MST nasıl güncellenir?
- Baştan Kruskal çalıştırılır, başka yolu yoktur
* Ağaçta u-v yolundaki en ağır kenar bulunur; w ondan küçükse o kenar çıkarılıp yeni kenar eklenir: Θ(V)
- Yeni kenar her zaman eklenir
- Yeni kenar hiçbir zaman eklenmez
- Prim yeni kenardan başlatılır
> Döngü özelliği: oluşan döngünün en ağır kenarı MST den çıkar.

? coktan
Ford-Fulkerson yönteminin tam sayı kapasitelerde süresi nedir (f* maksimum akış değeri)?
- Θ(VE²)
* O(E·f*)
- Θ(V³)
- Θ(E log V)
- O(f* log E)
> Her artırma en az 1 birim ekler ve Θ(E) sürer; f* büyükse yavaştır.

? dy
Kruskal algoritmasının çalışma süresine genellikle kenarların sıralanması hâkimdir.
= doğru
> Union-find işlemleri neredeyse doğrusaldır; sıralama Θ(E log E).

? dy
Maksimum akış problemi her zaman tek bir artırma yoluyla çözülebilir.
= yanlış
> Genellikle birden çok artırma yolu ve bazen ters kenarlar üzerinden akış iptali gerekir.

? klasik
Kesim özelliğini (cut property) ifade edip ispatlayınız ve Prim algoritmasının doğruluğunu bu özellikle açıklayınız.
= İfade: (S, V − S) herhangi bir kesim ve e = (u, v) bu kesimi geçen en hafif kenar olsun (ağırlıklar farklı varsayılır); e her MST de bulunur. İspat (değişim): T, e yi içermeyen bir MST olsun. T de u dan v ye giden yol kesimi en az bir kez geçer; bu kenar e' olsun. T' = T − {e'} ∪ {e} yine kapsayan ağaçtır (döngü kırılır, bağlantı korunur) ve w(e) < w(e') olduğundan w(T') < w(T): çelişki. Prim: her adımda S = ağaçtaki düğümler için kesimi geçen en hafif kenarı ekler; kesim özelliği gereği bu kenar MST dedir; tümevarımla tüm eklenen kenarlar MST ye aittir. Puanlama: ifade (2), değişim ispatı (5), Prim e uygulanması (3).
> Kruskal için de eklenen kenar, iki bileşeni ayıran kesimin en hafif kenarıdır.
