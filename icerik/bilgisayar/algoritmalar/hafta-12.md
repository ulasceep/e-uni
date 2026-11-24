# 12. Hafta: En Kısa Yollar

## kolay

? coktan
Dijkstra algoritmasının çalışması için kenar ağırlıklarında hangi koşul gerekir?
- Tüm ağırlıklar tam sayı olmalıdır
* Negatif ağırlıklı kenar olmamalıdır
- Tüm ağırlıklar eşit olmalıdır
- Graf yönsüz olmalıdır
- Graf DAG olmalıdır
> Kesinleşmiş bir düğümün uzaklığı negatif kenarla sonradan azalabilir.

? coktan
Bellman-Ford algoritmasının karmaşıklığı nedir?
- Θ(V + E)
- Θ(E log V)
* Θ(V·E)
- Θ(V³)
- Θ(V²)
> V − 1 tur, her turda tüm kenarlar gevşetilir.

? coktan
Gevşetme (relaxation) işlemi nedir?
* d[v] > d[u] + w(u, v) ise d[v] yi d[u] + w(u, v) ye düşürmek
- Kenarı graftan silmek
- Düğümü kuyruğa eklemek
- Tüm uzaklıkları sıfırlamak
- Ağırlıkları normalleştirmek
> Tüm tek kaynaklı en kısa yol algoritmaları bu işlemi kullanır.

? coktan
Tüm düğüm çiftleri arasındaki en kısa yolları bulan algoritma hangisidir?
- Dijkstra (tek çalıştırma)
- BFS
* Floyd-Warshall
- Kruskal
- Prim
> Θ(V³) sürede çalışır, negatif kenarlara izin verir (negatif döngüye değil).

? coktan
Bellman-Ford V. turda hâlâ bir uzaklık azalırsa ne sonuç çıkar?
- Algoritma hatalıdır
* Kaynaktan ulaşılabilen negatif ağırlıklı bir döngü vardır
- Graf bağlantılı değildir
- Tüm ağırlıklar pozitiftir
- En kısa yollar bulunmuştur
> Negatif döngü varsa en kısa yol tanımsızdır.

? dy
İkili heap ile uygulanan Dijkstra algoritması Θ((V + E) log V) sürede çalışır.
= doğru
> Her decrease-key ve extract-min Θ(log V).

? dy
Floyd-Warshall algoritması negatif döngü içeren graflarda doğru en kısa yolları bulur.
= yanlış
> Negatif döngüde en kısa yol tanımsızdır; d[i][i] < 0 çıkması negatif döngüyü gösterir.

? klasik
Yönlü graf: s→t 10, s→y 5, t→x 1, t→y 2, y→t 3, y→x 9, y→z 2, x→z 4, z→x 6, z→s 7. s kaynağından Dijkstra algoritmasını uygulayınız; düğümlerin kesinleşme sırasını ve son uzaklıkları veriniz.
= Başlangıç: s 0, diğerleri ∞. s kesinleşir: t 10, y 5. y (5) kesinleşir: t = min(10, 8) = 8, x 14, z 7. z (7) kesinleşir: x = min(14, 13) = 13. t (8) kesinleşir: x = min(13, 9) = 9. x (9) kesinleşir. Sıra: s, y, z, t, x. Uzaklıklar: s 0, y 5, z 7, t 8, x 9. Puanlama: gevşetme adımları (5), kesinleşme sırası (3), son uzaklıklar (2).
> s→y→t→x yolu doğrudan s→t den kısadır.

## orta

? coktan
Bir DAG da tek kaynaklı en kısa yollar en hızlı nasıl bulunur?
- Dijkstra ile, Θ(E log V)
* Topolojik sırayla her düğümün çıkan kenarları gevşetilerek, Θ(V + E)
- Bellman-Ford ile, Θ(VE)
- Floyd-Warshall ile, Θ(V³)
- BFS ile, yalnızca pozitif ağırlıkta
> Negatif ağırlıklar da sorun yaratmaz çünkü döngü yoktur.

? coktan
Floyd-Warshall algoritmasının bağıntısı hangisidir?
- d[i][j] = d[i][j] + d[j][i]
* d[i][j] = min(d[i][j], d[i][k] + d[k][j]), k dıştaki döngüde
- d[i][j] = max(d[i][k], d[k][j])
- d[i][j] = d[i][k] · d[k][j]
- d[i][j] = min(d[i][j], w(i, j))
> k, ara düğüm olarak kullanılabilecek düğümlerin sınırıdır; döngü sırası önemlidir.

? coktan
Yönlü graf: s→a 4, s→b 2, b→a −1, a→c 3, b→c 6. s den c ye en kısa yol uzunluğu nedir?
- 7
* 4
- 8
- 5
- 3
> s→b→a→c: 2 − 1 + 3 = 4.

? coktan
Yönlü graf: s→a 4, s→b 2, b→a −1, a→c 3, b→c 6. Bu grafta Dijkstra algoritması (kesinleşen düğüm bir daha güncellenmez) çalıştırılırsa ne olur?
- Negatif kenar olduğu için kesinlikle yanlış sonuç verir
* Bu örnekte b (2) a dan (4) önce kesinleştiği için a 1 e güncellenir ve sonuç doğru çıkar; ama genelde negatif kenarla doğruluk garanti değildir
- Dijkstra negatif kenarları otomatik atlar
- Graf DAG olduğu için Dijkstra her zaman doğrudur
- Sonuç 8 çıkar
> Negatif kenar, kaynağı kesinleşmiş bir düğüme gidiyorsa hata oluşur.

? coktan
Johnson algoritması seyrek graflarda tüm çiftler en kısa yollarını nasıl bulur?
- Floyd-Warshall ı paralel çalıştırarak
* Bellman-Ford ile ağırlıkları yeniden ağırlıklandırıp negatifliği kaldırır, sonra her düğümden Dijkstra çalıştırır
- Her düğümden BFS çalıştırarak
- Matris çarpımıyla
- Kruskal ile
> Θ(VE log V); seyrek graflarda Θ(V³) ten iyidir.

? dy
Dijkstra algoritmasında her kenarın ağırlığına aynı pozitif sabit eklemek en kısa yolları değiştirmeyebilir ama genel olarak değiştirebilir.
= doğru
> Çok kenarlı yollar daha fazla cezalandırılır; en kısa yol değişebilir.

? dy
Bellman-Ford algoritması, kenarları gevşetme sırası ne olursa olsun V − 1 turda doğru sonuca ulaşır (negatif döngü yoksa).
= doğru
> i. turdan sonra en fazla i kenarlı en kısa yollar doğrudur; en kısa yol en fazla V − 1 kenarlıdır.

? klasik
Düğümler 1, 2, 3; kenarlar 1→2 3, 2→3 −2, 1→3 4, 3→1 1. Floyd-Warshall algoritmasını uygulayarak k = 1, 2, 3 için uzaklık matrislerini veriniz.
= D⁰ (satır = kaynak): [0, 3, 4; ∞, 0, −2; 1, ∞, 0]. k = 1: d[3][2] = min(∞, 1 + 3) = 4 → [0, 3, 4; ∞, 0, −2; 1, 4, 0]. k = 2: d[1][3] = min(4, 3 − 2) = 1 → [0, 3, 1; ∞, 0, −2; 1, 4, 0]. k = 3: d[2][1] = min(∞, −2 + 1) = −1; d[1][1], d[2][2] vb. değişmez (d[1][3] + d[3][1] = 2 > 0) → [0, 3, 1; −1, 0, −2; 1, 4, 0]. Puanlama: D⁰ (2), k = 1 (2), k = 2 (3), k = 3 (3).
> Köşegende negatif değer çıkmadığından negatif döngü yoktur.

## zor

? coktan
Fibonacci heap ile uygulanan Dijkstra algoritmasının karmaşıklığı nedir?
- Θ((V + E) log V)
* Θ(E + V log V)
- Θ(V²)
- Θ(VE)
- Θ(E log E)
> decrease-key amortize Θ(1), extract-min amortize Θ(log V).

? coktan
Yoğun bir grafta (E ≈ V²) Dijkstra için hangi uygulama daha iyidir?
- İkili heap: Θ(V² log V)
* Basit dizi: Θ(V²)
- Bağlı liste: Θ(V³)
- Hash tablosu: Θ(V)
- BFS: Θ(V + E)
> Dizide min bulma Θ(V), toplam Θ(V² + E) = Θ(V²).

? coktan
Döviz kurları grafında bir arbitraj fırsatı (kur çarpımı > 1 olan döngü) nasıl tespit edilir?
- Dijkstra ile en uzun yol bulunarak
* Ağırlıklar −log(kur) yapılır ve Bellman-Ford ile negatif döngü aranır
- Floyd-Warshall ile pozitif döngü aranarak
- Kruskal ile
- BFS ile
> Π kur > 1 ⇔ Σ −log(kur) < 0.

? coktan
En kısa yolların "optimal alt yapı" özelliği neyi ifade eder?
* En kısa yolun her alt yolu da kendi uç noktaları arasında en kısa yoldur
- En kısa yol her zaman tektir
- En kısa yol en az kenarlı yoldur
- En kısa yol en uzun yolun tersidir
- Alt yollar birbirinden bağımsızdır
> Hem Dijkstra hem DP tabanlı algoritmalar bu özelliğe dayanır.

? coktan
Genel bir grafta basit en uzun yolu bulmak neden zordur?
- Negatif ağırlıklar yüzünden
* Optimal alt yapı yoktur ve problem NP-zordur (DAG larda ise doğrusal zamanda çözülür)
- Dijkstra ile kolayca çözülür
- Graf çok büyük olduğu için
- Floyd-Warshall Θ(V³) olduğu için
> Hamilton yolu probleminden indirgenir.

? dy
Kenar ağırlıklarının hepsi 1 ise Dijkstra ve BFS aynı uzaklıkları verir.
= doğru
> BFS ağırlıksız (birim ağırlıklı) en kısa yolları bulur.

? dy
A* algoritması herhangi bir sezgisel fonksiyonla optimal yolu garanti eder.
= yanlış
> Optimallik için sezgiselin kabul edilebilir (gerçek maliyeti asla aşmayan) olması gerekir.

? klasik
Yönlü graf: s→a 6, s→b 7, a→b 8, a→c 5, a→d −4, b→c −3, b→d 9, c→a −2, d→s 2, d→c 7. Kenarlar her turda bu sırayla gevşetilerek s kaynaklı Bellman-Ford algoritmasını uygulayınız; her turdan sonraki uzaklıkları ve sonucu veriniz.
= Başlangıç: s 0, diğerleri ∞. Tur 1: a 6, b 7, c = min(6 + 5, 7 − 3) → önce 11 sonra 4, d = 6 − 4 = 2; c→a: 4 − 2 = 2 → a 2 (d→s, d→c değiştirmez). Tur 1 sonu: s 0, a 2, b 7, c 4, d 2. Tur 2: a→d: 2 − 4 = −2 → d −2; diğerleri değişmez. Tur 2 sonu: s 0, a 2, b 7, c 4, d −2. Tur 3 ve 4 değişiklik yok. 5. kontrol turunda azalma olmadığından negatif döngü yoktur. Sonuç: s 0, a 2, b 7, c 4, d −2. Puanlama: tur 1 (4), tur 2 (3), negatif döngü kontrolü (2), sonuç (1).
> Gevşetme sırası ara değerleri etkiler ama son sonucu etkilemez.
