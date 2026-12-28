# Graflar ve Gösterimleri; BFS ve DFS

Şehirler ve aralarındaki yollar, sosyal ağdaki arkadaşlıklar, web sayfaları ve bağlantılar, bir projedeki görevlerin önkoşulları…
Hepsi bir **graf**tır. Ağaç da bir graftır (döngüsüz ve bağlantılı). Bu hafta graf terminolojisini, iki temel gösterimi (**komşuluk
matrisi** ve **komşuluk listesi**), iki temel gezinme algoritmasını (**BFS** ve **DFS**) ve uygulamalarını (en kısa yol, bağlantılılık,
döngü tespiti, **topolojik sıralama**) öğreneceğiz.

## 1. Terminoloji

**G = (V, E)**: V düğümler (köşeler), E kenarlar. |V| = n, |E| = m. {{neden: -}}

| Terim | Anlamı |
|---|---|
| Yönsüz graf | Kenarın yönü yok: A–B |
| Yönlü graf | Kenar tek yönlü: A → B |
| Ağırlıklı graf | Kenarların bir değeri (mesafe, maliyet) var |
| Komşu | Bir kenarla bağlı düğümler |
| Derece | Bir düğüme bağlı kenar sayısı (yönlüde giriş/çıkış derecesi) |
| Yol | Ardışık kenarlarla düğüm dizisi |
| Döngü (çevrim) | Başladığı yerde biten yol |
| Bağlantılı graf | Her düğüm çiftinin arasında yol var |
| DAG | Yönlü döngüsüz graf |

- Yönsüz grafta **derecelerin toplamı = 2m** (her kenar iki düğüme sayılır — el sıkışma lemması).
- Basit yönsüz grafta en fazla **n(n − 1)/2** kenar vardır.

Bu haftanın örnek grafı (yönsüz): A–B, A–C, B–D, C–D, C–E, D–F, E–F.

```
    A
   / \
  B   C
   \ / \
    D   E
     \ /
      F
```

Dereceler: A 2, B 2, C 3, D 3, E 2, F 2 → toplam 14 = 2 · 7.

## 2. Gösterimler

### Komşuluk matrisi

n × n matris; `M[i][j] = 1` ⇔ i ile j arasında kenar var (ağırlıklıda ağırlık). Yönsüz grafta matris **simetriktir**.

| | Bellek | Kenar var mı? | Komşuları gezme |
|---|---|---|---|
| Matris | **O(n²)** | **O(1)** | O(n) |
| Liste | **O(n + m)** | O(derece) | O(derece) |

### Komşuluk listesi

Her düğüm için komşularının listesi:

```
A: B, C        D: B, C, F
B: A, D        E: C, F
C: A, D, E     F: D, E
```

- **Seyrek** graflarda (m ≪ n²) liste, **yoğun** graflarda veya sık "kenar var mı?" sorgusunda matris tercih edilir.

## 3. Genişlik öncelikli arama (BFS)

Başlangıçtan itibaren **katman katman** gezer: önce tüm komşular, sonra komşuların komşuları… **Kuyruk** kullanır.

```
BFS(s):
    ziyaret[s] = true; kuyruğa s ekle
    kuyruk boş değilken:
        u = kuyruktan çıkar; u'yu işle
        u'nun her komşusu v için:
            ziyaret edilmemişse: ziyaret[v] = true; uzaklik[v] = uzaklik[u] + 1; kuyruğa ekle
```

Örnek graf, A'dan (komşular alfabetik): **A B C D E F**; uzaklıklar A 0, B 1, C 1, D 2, E 2, F 3.

- **Ağırlıksız grafta en kısa yolu** (en az kenar) bulur.
- Düğüm kuyruğa eklenirken işaretlenir; aksi hâlde aynı düğüm birden çok kez kuyruğa girer.

## 4. Derinlik öncelikli arama (DFS)

Bir yolda **gidebildiği kadar derine** iner, çıkmaza girince geri döner (backtracking). **Özyineleme** veya **yığın** kullanır.

```c
void dfs(int u) {
    ziyaret[u] = 1;
    isle(u);
    for (her komşu v) if (!ziyaret[v]) dfs(v);
}
```

Örnek graf, A'dan: **A B D C E F** (A → B → D → C → E → F).

> 💡 Komşuların gezilme sırası değişirse BFS/DFS sırası da değişir; sınavda genellikle "komşular alfabetik/küçükten büyüğe" denir.

### Karmaşıklık

Her düğüm bir kez, her kenar (liste gösteriminde) iki kez (yönsüzde) incelenir:

- Komşuluk listesiyle **O(n + m)**
- Komşuluk matrisiyle **O(n²)**

## 5. Uygulamalar

| Problem | Yöntem |
|---|---|
| Ağırlıksız en kısa yol | BFS |
| Bağlantılılık / bağlantılı bileşen sayısı | BFS veya DFS'i ziyaret edilmemiş her düğümden başlatmak |
| Yönsüz grafta döngü | DFS'te ebeveyn olmayan ziyaret edilmiş komşu |
| Yönlü grafta döngü | DFS'te o anda yığında (aktif) olan düğüme kenar |
| Labirent çözme | DFS (bir çözüm) / BFS (en kısa çözüm) |
| Görev sıralaması | Topolojik sıralama |
| İki parçalı (bipartite) kontrol | BFS ile iki renge boyama |

## 6. Topolojik sıralama

Bir **DAG**'ın düğümlerini, her u → v kenarı için u'nun v'den **önce** geleceği şekilde sıralamak (ör. ders önkoşulları, derleme sırası).

**Kahn algoritması** (giriş derecesiyle):

1. Giriş derecesi 0 olan düğümleri kuyruğa koy.
2. Kuyruktan düğüm çıkar, sıraya ekle, çıkan kenarlarını sil (komşuların giriş derecesini azalt); 0'a düşenleri kuyruğa ekle.
3. Sıradaki düğüm sayısı n'den azsa grafta **döngü** vardır.

Örnek DAG: A → C, B → C, B → D, C → E, D → F, E → F. Giriş dereceleri: A 0, B 0, C 2, D 1, E 1, F 2.
Bir topolojik sıra (eşitlikte alfabetik): **A B C D E F**. (B A D C E F de geçerlidir; topolojik sıra **tek olmak zorunda değildir**.)

DFS ile: her düğüm **bittiğinde** (tüm torunları işlendikten sonra) bir yığına eklenir; yığından çıkarma sırası topolojik sıradır.

## Sınavda nasıl çıkar?

- Derece hesabı, kenar sayısı, el sıkışma lemması.
- Grafın komşuluk matrisi ve listesini yazma; bellek karşılaştırması.
- Verilen başlangıçtan BFS ve DFS sırası; BFS ile uzaklıklar; kuyruk/yığın durumu.
- Bağlantılı bileşen sayısı; döngü tespiti.
- Topolojik sıralama (Kahn adımları); geçerli/geçersiz sıra kontrolü.
