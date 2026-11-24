# 8. Hafta: Ağaçlar ve İkili Ağaçlar

## kolay

? coktan
Bir ağaçta hiç çocuğu olmayan düğüme ne ad verilir?
- Kök
* Yaprak
- İç düğüm
- Ata
- Kardeş
> Çocuğu olmayan düğümler yapraktır.

? coktan
İkili ağaçta bir düğümün en fazla kaç çocuğu olabilir?
- 1
* 2
- 3
- 4
- Sınırsız
> İkili (binary) ağaçta her düğümün en fazla sol ve sağ olmak üzere iki çocuğu vardır.

? coktan
n düğümlü bir ağaçta kaç kenar vardır?
- n
* n − 1
- n + 1
- 2n
- n / 2
> Kök hariç her düğüm ebeveynine tek bir kenarla bağlıdır.

? coktan
Inorder (ortadan) gezinmenin sırası hangisidir?
- Kök, sol, sağ
* Sol, kök, sağ
- Sol, sağ, kök
- Sağ, kök, sol
- Seviye seviye
> Inorder: önce sol alt ağaç, sonra kök, sonra sağ alt ağaç.

? coktan
Preorder (önden) gezinmenin sırası hangisidir?
* Kök, sol, sağ
- Sol, kök, sağ
- Sol, sağ, kök
- Sağ, sol, kök
- Seviye seviye
> Preorder da kök önce ziyaret edilir.

? dy
Bir düğümün derinliği, kökten o düğüme kadar olan kenar sayısıdır.
= doğru
> Kökün derinliği 0 dır.

? dy
Seviye sıralı (level-order) gezinme, yığın kullanılarak gerçeklenir.
= yanlış
> Level-order gezinme kuyruk kullanır (BFS mantığı).

? klasik
Ağaçlarda kullanılan şu terimleri tanımlayınız: kök, yaprak, derinlik, yükseklik, alt ağaç.
= Kök: ebeveyni olmayan en üstteki düğüm. Yaprak: çocuğu olmayan düğüm. Derinlik: kökten düğüme kadar olan yoldaki kenar sayısı. Yükseklik: bir düğümden en uzak yaprağa kadar olan kenar sayısı; ağacın yüksekliği kökün yüksekliğidir. Alt ağaç: bir düğüm ve onun tüm torunlarından oluşan ağaç. Puanlama: her doğru tanım 2 puan.
> Bazı kaynaklar yüksekliği düğüm sayısıyla tanımlar; tutarlı kullanıldığı sürece kabul edilir.

## orta

? coktan
Aşağıdaki ikili ağacın postorder gezinmesi nedir?
```
        A
       / \
      B   C
     / \   \
    D   E   F
```
- A B D E C F
- D B E A C F
* D E B F C A
- A B C D E F
- D E F B C A
> Postorder: sol, sağ, kök → D E B, F C, A.

? coktan
Yukarıdaki ağacın (A kök; B: D, E; C: sağ çocuk F) inorder gezinmesi nedir?
- A B D E C F
* D B E A C F
- D E B F C A
- A B C D E F
- B D E A F C
> Inorder: sol alt ağaç (D B E), kök (A), sağ alt ağaç (C F; C nin solu yok).

? coktan
Yüksekliği h olan bir ikili ağaçta (kökün yüksekliği h, tek düğümlü ağacın yüksekliği 0) en fazla kaç düğüm olabilir?
- 2^h
* 2^(h+1) − 1
- 2h + 1
- h²
- 2^(h−1)
> Her seviyede en fazla 2^i düğüm vardır: 1 + 2 + … + 2^h = 2^(h+1) − 1.

? coktan
n düğümlü bir ikili ağacın en küçük olası yüksekliği nedir?
- n − 1
* ⌊log₂ n⌋
- n / 2
- √n
- log₂ n + 1
> Tam (complete) ikili ağaç en kısa olandır; yüksekliği ⌊log₂ n⌋ dir.

? coktan
n düğümlü bir ikili ağacın en büyük olası yüksekliği nedir?
- log₂ n
- n
* n − 1
- n / 2
- 2n
> Her düğümün tek çocuğu olursa ağaç bir zincire dönüşür; yükseklik n − 1 olur.

? dy
Tam (full) bir ikili ağaçta (her iç düğümün tam iki çocuğu vardır) yaprak sayısı, iç düğüm sayısından bir fazladır.
= doğru
> Full ikili ağaçta L = I + 1 dir.

? dy
Bir ikili ağacın yalnızca preorder gezinmesi verilirse ağaç tek biçimde yeniden oluşturulabilir.
= yanlış
> Tek başına preorder yetmez; inorder ile birlikte verilirse ağaç tek biçimde belirlenir.

? klasik
Bir ikili ağacın yüksekliğini hesaplayan özyinelemeli fonksiyonu yazınız ve karmaşıklığını belirtiniz.
= yukseklik(dugum): dugum NULL ise −1 döndür (boş ağaç; tek düğümlü ağacın yüksekliği 0 olsun diye). Değilse 1 + max(yukseklik(dugum->sol), yukseklik(dugum->sag)) döndür. Her düğüm bir kez ziyaret edilir: zaman O(n), çağrı yığını O(h). Puanlama: doğru taban durum (3), doğru özyineleme (4), karmaşıklık (3).
> Boş ağaç için 0 döndürmek de kabul edilir; bu durumda yükseklik düğüm sayısıyla ölçülmüş olur.

## zor

? coktan
Bir ikili ağacın preorder gezinmesi "A B D E C F" ve inorder gezinmesi "D B E A F C" dir. Postorder gezinmesi nedir?
- D E B C F A
* D E B F C A
- E D B F C A
- D B E F C A
- A C F B E D
> Preorder un ilki A köktür; inorder da A nın solu D B E, sağı F C. Sol alt ağacın kökü B (D, E çocukları); sağ alt ağaçta kök C, F onun sol çocuğu. Postorder: D E B F C A.

? coktan
Tam (complete) bir ikili ağaç dizide (indeks 0 dan) saklanıyorsa, i indeksli düğümün sol çocuğu, sağ çocuğu ve ebeveyni hangi indekslerdedir?
* 2i + 1, 2i + 2, ⌊(i − 1)/2⌋
- 2i, 2i + 1, ⌊i/2⌋
- i + 1, i + 2, i − 1
- 2i − 1, 2i, ⌊i/2⌋
- 2i + 2, 2i + 1, i − 1
> 0 tabanlı gösterimde formüller budur; 1 tabanlı gösterimde 2i, 2i + 1 ve ⌊i/2⌋ olur.

? coktan
n düğümlü kaç farklı yapıda ikili ağaç vardır? (n = 3 için)
- 3
* 5
- 6
- 8
- 4
> Farklı ikili ağaç sayısı n. Catalan sayısıdır: C₃ = 5.

? coktan
Özyineleme kullanmadan inorder gezinme yapmak için hangi yapı ve yaklaşım kullanılır?
- Kuyruk; seviye seviye ilerleme
* Yığın; sola gidilebildiği kadar gidip düğümleri yığına koyma, çıkarınca ziyaret edip sağa geçme
- Hash tablosu
- İki kuyruk
- Yığın; önce sağa gitme
> Açık yığın, özyinelemenin çağrı yığınını taklit eder.

? coktan
Morris inorder gezinmesinin ek alan karmaşıklığı nedir?
* O(1)
- O(log n)
- O(h)
- O(n)
- O(n log n)
> Morris algoritması geçici "thread" bağlantıları kurarak yığın veya özyineleme olmadan gezinir.

? dy
Bir ikili ağacın inorder ve postorder gezinmeleri biliniyorsa ağaç tek biçimde oluşturulabilir.
= doğru
> Postorder un son elemanı köktür; inorder da kök sol ve sağ alt ağaçları ayırır.

? dy
Her ikili ağaçta yaprak sayısı en fazla ⌈n/2⌉ dir (n: düğüm sayısı).
= doğru
> Yaprak sayısı L, iki çocuklu düğüm sayısı + 1 e eşittir; L = n2 + 1 ve n ≥ L + n2 = 2L − 1 olduğundan L ≤ (n + 1)/2.

? klasik
Bir ikili ağacın çapını (herhangi iki düğüm arasındaki en uzun yolun kenar sayısı) O(n) sürede hesaplayan algoritmayı açıklayınız.
= Tek bir postorder gezinmede her düğüm için sol ve sağ alt ağaç yükseklikleri hesaplanır. Düğümden geçen en uzun yol = (sol yükseklik + 1) + (sağ yükseklik + 1) (boş alt ağaç yüksekliği −1 alınırsa). Global bir en büyük değer bu toplamla güncellenir; fonksiyon ebeveyne 1 + max(sol, sağ) döndürür. Her düğüm bir kez işlendiği için O(n). Puanlama: çapın kökten geçmek zorunda olmadığının belirtilmesi (2), yükseklik ile çapın aynı gezinmede hesaplanması (5), karmaşıklık (3).
> Her düğüm için yüksekliği ayrı ayrı hesaplamak O(n²) e çıkar.
