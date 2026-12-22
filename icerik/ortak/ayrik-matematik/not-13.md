# Graf Teorisine Giriş

Yol haritaları, bilgisayar ağları, sosyal ağlar, ders çakışma tabloları, devre kartları — hepsi **graf** ile modellenir. Bu hafta graf
terminolojisini, derece ve el sıkışma teoremini, özel grafları (tam, çevre, tekerlek, küp, iki parçalı), graf gösterimlerini, Euler ve
Hamilton yollarını, düzlemsel grafları ve graf boyamayı öğreneceğiz. (Grafların bilgisayarda gösterimi ve BFS/DFS Veri Yapıları dersinde
işlendi; burada matematiksel özelliklere odaklanıyoruz.)

## 1. Temel kavramlar

**Graf** G = (V, E): V düğümler (köşeler), E kenarlar.

| Tür | Kenar | Paralel kenar | Döngü |
|---|---|---|---|
| Basit graf | yönsüz | yok | yok |
| Çoklu graf | yönsüz | var | yok |
| Pseudograf | yönsüz | var | var |
| Yönlü graf | yönlü | — | var |

- u ile v bir kenarla bağlıysa **komşu**dur; kenar u ve v'ye **bitişik**tir.
- **Derece** deg(v): v'ye bitişik kenar sayısı (döngü 2 sayılır). Derecesi 0 olan **yalıtılmış**, 1 olan **sarkık** düğüm.
- Yönlü grafta **iç derece** deg⁻(v) ve **dış derece** deg⁺(v); Σ deg⁻ = Σ deg⁺ = |E|.

## 2. El sıkışma teoremi

**Σ deg(v) = 2|E|** (her kenar iki uca birer derece katar).

**Sonuç**: Tek dereceli düğümlerin sayısı **çifttir**.

- Dereceleri 3, 3, 2, 2, 2 olan graf: toplam 12 ⇒ 6 kenar.
- Dereceleri 3, 3, 3, 2 olan graf **yoktur** (toplam 11, tek).
- 10 düğümlü, her düğümün derecesi 4 olan grafın kenar sayısı: 10 · 4 / 2 = 20.

> ⚠️ Toplamın çift olması yetmez; basit graf için her derece ≤ n − 1 olmalıdır. Dereceleri 4, 4, 4, 1, 1 (n = 5): toplam 14 çift,
> ama üç düğüm derece 4 ise her biri diğer 4 düğüme bağlıdır; derece 1'li düğümler 3 komşuya sahip olur — çelişki, yoktur.

## 3. Özel graflar

| Graf | Tanım | Düğüm | Kenar |
|---|---|---|---|
| Kₙ (tam) | Her iki düğüm bağlı | n | n(n − 1)/2 |
| Cₙ (çevre, n ≥ 3) | Halka | n | n |
| Wₙ (tekerlek) | Cₙ + merkez | n + 1 | 2n |
| Qₙ (n-küp) | n bitlik diziler, bir bit farkı | 2ⁿ | n · 2ⁿ⁻¹ |
| K_{m,n} (tam iki parçalı) | Her soldaki her sağdakine bağlı | m + n | m · n |

**İki parçalı graf**: V = V₁ ∪ V₂, her kenar V₁ ile V₂ arasında. **Teorem**: Graf iki parçalıdır ⇔ tek uzunlukta çevre içermez
⇔ 2 renkle boyanabilir. C₆ iki parçalı, C₅ değil; K₃ değil.

**Alt graf**, **tümleyen** Ḡ (kenar olmayanlar kenar olur: |E(G)| + |E(Ḡ)| = n(n − 1)/2).

**İzomorfizm**: Düğümler arasında kenarları koruyan birebir-örten eşleme. **Değişmezler** (eşit olmalı): düğüm sayısı, kenar sayısı,
derece dizisi, çevre uzunlukları, bağlantılılık. Değişmezlerden biri farklıysa izomorf **değillerdir**; hepsi aynıysa bile eşleme
gösterilmelidir.

## 4. Gösterimler

- **Komşuluk matrisi** A (n × n): A[i][j] = i–j kenar sayısı. Yönsüz grafta simetrik; satır toplamı = derece.
  **Aᵏ[i][j]** = i'den j'ye **k uzunluklu yol (yürüyüş) sayısı**.
- **Komşuluk listesi**: seyrek graflarda bellek O(n + m).
- **Geliş (incidence) matrisi**: n × m, düğüm-kenar.

## 5. Bağlantılılık

- **Yol** (walk/path): ardışık bitişik kenarlar. **Çevre**: başladığı yere dönen yol.
- **Bağlantılı graf**: her iki düğüm arasında yol var. **Bileşenler**: maksimal bağlantılı alt graflar.
- **Kesme düğümü** (articulation point) / **köprü**: silinince bileşen sayısını artıran düğüm/kenar.

## 6. Euler ve Hamilton

**Euler devresi**: her **kenardan** tam bir kez geçip başa dönen devre. **Euler yolu**: her kenardan bir kez (başa dönmek zorunlu değil).

**Teorem** (bağlantılı çoklu graf):
- Euler devresi var ⇔ **tüm dereceler çift**.
- Euler yolu var (devre değil) ⇔ **tam 2 tek dereceli düğüm** (yol bu ikisinde başlar/biter).

Königsberg köprüleri: 4 bölge, dereceler 3, 3, 3, 5 ⇒ 4 tek ⇒ ne devre ne yol. Kₙ Euler devresine sahiptir ⇔ n tek.

**Hamilton devresi**: her **düğümden** tam bir kez geçip başa dönen devre. Genel bir "ancak ve ancak" koşulu bilinmez (NP-tam).
- **Dirac**: n ≥ 3 ve her deg(v) ≥ n/2 ⇒ Hamilton devresi var. {{neden:  ¦ Dirac teoreminin yeter koşulu sağlandığından sonuca var}}
- **Ore**: n ≥ 3 ve komşu olmayan her u, v için deg(u) + deg(v) ≥ n ⇒ var. {{neden:  ¦ Ore teoreminin yeter koşulu sağlandığından Hamilton devresi vardır}}
- Kₙ (n ≥ 3) Hamilton'dur. K_{m,n} Hamilton devresine sahiptir ⇔ m = n ≥ 2. {{neden:  ¦ İki parçalı grafta devre iki küme arasında sırayla gider}}
- Kesme düğümü olan graf Hamilton devresine sahip olamaz.

## 7. Düzlemsel graflar

Kenarları kesişmeden düzleme çizilebilen graf. **Euler formülü** (bağlantılı düzlemsel): **v − e + f = 2** (f: bölge sayısı, dış bölge dahil).

Sonuçlar (basit, bağlantılı, v ≥ 3):
- **e ≤ 3v − 6**. K₅: e = 10 > 3 · 5 − 6 = 9 ⇒ **düzlemsel değil**. {{neden:  ¦ K₅ kenar ve düğüm sayılarını eşitsizlikte yerine koy ¦ Düzlemsellik eşitsizliği bozulduğundan graf düzlemsel olamaz}}
- Üçgen içermiyorsa **e ≤ 2v − 4**. K₃,₃: e = 9 > 2 · 6 − 4 = 8 ⇒ **düzlemsel değil**. {{neden:  ¦ Üçgensiz K₃,₃ grafının verilerini eşitsizlikte yerine koy ¦ Üçgensiz düzlemsellik sınırı aşıldığından graf düzlemsel olamaz}}
- Derecesi ≤ 5 olan bir düğüm vardır.
- **Kuratowski**: Graf düzlemseldir ⇔ K₅ veya K₃,₃'ün alt bölünmesini içermez.

## 8. Graf boyama

Komşu düğümler farklı renk alacak şekilde boyama; gereken en az renk **kromatik sayı** χ(G).

| Graf | χ |
|---|---|
| Kₙ | n |
| Cₙ, n çift | 2 |
| Cₙ, n tek | 3 |
| İki parçalı (en az bir kenar) | 2 |
| Wₙ, n çift | 3 |
| Wₙ, n tek | 4 |
| Ağaç (n ≥ 2) | 2 |

- **Dört renk teoremi**: her düzlemsel grafın χ ≤ 4.
- χ(G) ≥ en büyük klik (tam alt graf) boyutu; χ(G) ≤ Δ + 1 (Δ en büyük derece; açgözlü boyama).
- **Uygulama**: sınav takvimi (düğüm = ders, kenar = ortak öğrenci, renk = oturum), derleyicide yazmaç atama, frekans atama.

## Sınavda nasıl çıkar?

- El sıkışma ile kenar sayısı; derece dizisinin graf olup olmadığı.
- Kₙ, K_{m,n}, Qₙ, Wₙ kenar sayıları; iki parçalılık kontrolü.
- İki grafın izomorf olup olmadığı (değişmezlerle).
- Euler yolu/devresi var mı, varsa bulma; Hamilton devresi (Dirac/Ore).
- v − e + f = 2 ile bölge sayısı; K₅ ve K₃,₃'ün düzlemsel olmadığının ispatı.
- Kromatik sayı ve sınav takvimi problemi.
