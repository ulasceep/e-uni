# 9. Hafta: İkili Arama Ağacı (BST)

## kolay

? coktan
İkili arama ağacında (BST) bir düğümün sol alt ağacındaki tüm anahtarlar için ne söylenebilir?
* Düğümün anahtarından küçüktür
- Düğümün anahtarından büyüktür
- Düğümün anahtarına eşittir
- Rastgeledir
- Yaprak sayısına eşittir
> BST özelliği: sol alt ağaç < düğüm < sağ alt ağaç.

? coktan
BST de en küçük anahtar nerede bulunur?
- Kökte
* Kökten sürekli sola gidilerek ulaşılan en sol düğümde
- En sağ düğümde
- Herhangi bir yaprakta
- Kökün sağ çocuğunda
> Daha küçük değerler hep soldadır; sol çocuğu olmayan en sol düğüm minimumdur.

? coktan
BST nin inorder gezinmesi anahtarları hangi sırada verir?
* Artan sırada
- Azalan sırada
- Ekleme sırasında
- Rastgele
- Seviye sırasında
> Sol, kök, sağ sırası BST de küçükten büyüğe sıralı çıktı üretir.

? coktan
Boş bir BST ye sırasıyla 50, 30, 70, 20, 40 eklenirse 40 hangi düğümün çocuğu olur?
- 50 nin sol çocuğu
* 30 un sağ çocuğu
- 70 in sol çocuğu
- 20 nin sağ çocuğu
- 70 in sağ çocuğu
> 40 < 50 → sola (30), 40 > 30 → 30 un sağına.

? coktan
Dengeli bir BST de aramanın karmaşıklığı nedir?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> Arama ağacın yüksekliği kadar adım sürer; dengeli ağaçta yükseklik O(log n) dir.

? dy
BST de yeni bir anahtar her zaman bir yaprak olarak eklenir.
= doğru
> Arama yolu boş bir konuma ulaşana kadar ilerlenir ve yeni düğüm oraya yaprak olarak bağlanır.

? dy
Her ikili ağaç bir ikili arama ağacıdır.
= yanlış
> BST olabilmesi için sol < düğüm < sağ sıralama özelliği her düğümde sağlanmalıdır.

? klasik
BST de bir anahtarı arayan algoritmayı (özyinelemeli veya döngülü) yazınız ve en iyi/en kötü durum karmaşıklığını belirtiniz.
= ara(dugum, x): dugum NULL ise bulunamadı. x == dugum->anahtar ise dugum döndür. x < dugum->anahtar ise ara(dugum->sol, x), değilse ara(dugum->sag, x). En iyi durum: aranan kökte, O(1). En kötü durum: O(h); dengeli ağaçta O(log n), dengesiz (zincir) ağaçta O(n). Puanlama: doğru algoritma (6), karmaşıklıklar (4).
> Her adımda yalnızca bir alt ağaca inildiği için bakılan düğüm sayısı yükseklikle sınırlıdır.

## orta

? coktan
Boş bir BST ye 1, 2, 3, 4, 5 sırasıyla eklenirse ağacın yüksekliği ne olur?
- 2
- 3
* 4
- 5
- 1
> Her eleman bir öncekinin sağ çocuğu olur; zincir şeklinde 5 düğüm → yükseklik 4.

? coktan
BST de iki çocuklu bir düğüm silinirken yerine genellikle hangi düğüm konur?
- Sol çocuğu
- Sağ çocuğu
* Inorder ardılı (sağ alt ağacın en küçüğü) veya inorder öncülü (sol alt ağacın en büyüğü)
- Kök
- Herhangi bir yaprak
> Ardıl/öncül konunca BST sıralama özelliği korunur.

? coktan
Aşağıdaki BST den 50 silinirse ve yerine inorder ardılı konursa yeni kök ne olur?
```
        50
       /  \
     30    70
    /  \   / \
   20  40 60  80
```
- 40
* 60
- 70
- 30
- 80
> Ardıl, sağ alt ağacın en küçüğüdür: 70 → sol → 60.

? coktan
BST ye anahtarlar rastgele sırada eklenirse beklenen yükseklik nedir?
- O(1)
* O(log n)
- O(√n)
- O(n)
- O(n log n)
> Rastgele ekleme sırasında beklenen yükseklik yaklaşık 4,3 ln n dir; yani O(log n).

? coktan
Aşağıdaki dizilerden hangisi bir BST nin preorder gezinmesi OLAMAZ?
- 50 30 20 40 70 60 80
- 10 5 1 7 40 50
* 40 30 35 20 80 100
- 8 5 1 7 10 12
- 3 2 1 5 4 6
> 40 köktür; 30 ve 35 soldadır, 35 > 30 olduğundan 30 un sağ alt ağacına girilmiştir. Ardından gelen 20 < 30 olduğu için 30 un sol alt ağacına geri dönülemez.

? dy
BST de yaprak bir düğümü silmek için ebeveyninin ilgili işaretçisini NULL yapmak yeterlidir.
= doğru
> Yaprak silmek en basit durumdur; yapıyı başka hiçbir şekilde etkilemez.

? dy
BST de tek çocuklu bir düğüm silinirken o çocuk, silinen düğümün yerine (ebeveynine) bağlanır.
= doğru
> Çocuğun alt ağacındaki tüm anahtarlar silinen düğümün ebeveyni açısından aynı tarafta kalır; özellik bozulmaz.

? klasik
Boş bir BST ye sırasıyla 45, 25, 65, 15, 35, 55, 75, 30 ekleyiniz. Ağacı çiziniz, ardından 25 i silip (inorder ardılı kullanarak) son durumu çiziniz.
= Ekleme sonrası: 45 kök; sol 25 (sol 15, sağ 35; 35 in solu 30); sağ 65 (sol 55, sağ 75). 25 iki çocukludur; inorder ardılı sağ alt ağacının en küçüğü olan 30 dur. 25 in yerine 30 yazılır, 30 eski yerinden (35 in sol çocuğu, yaprak) silinir. Son durum: 45 kök; sol 30 (sol 15, sağ 35); sağ 65 (sol 55, sağ 75). Puanlama: doğru ekleme ağacı (4), doğru ardıl seçimi (3), doğru son ağaç (3).
> Inorder öncül (15) ile silme de doğru kabul edilir; son ağaç farklı olur.

## zor

? coktan
Bir ağacın geçerli BST olup olmadığını kontrol etmek için yalnızca her düğümün çocuklarıyla karşılaştırılması neden yetmez?
- Çünkü yapraklar kontrol edilmez
* Çünkü torunlar da atalara göre doğru tarafta olmalıdır; doğru yöntem her düğüme (min, max) aralığı taşımaktır
- Çünkü kök karşılaştırılmaz
- Çünkü inorder gezinme kullanılamaz
- Yeterlidir, ek kontrol gerekmez
> Örneğin kökün sol alt ağacının derinlerindeki bir düğüm kökten büyük olabilir; sadece ebeveyn kontrolü bunu yakalamaz.

? coktan
n düğümlü BST de k. en küçük elemanı bulmak, her düğümde alt ağaç boyutu tutulursa hangi karmaşıklıkta yapılabilir?
- O(1)
* O(h)
- O(n)
- O(k log n)
- O(n log n)
> Sol alt ağaç boyutuna bakarak her adımda doğru tarafa inilir; yol uzunluğu en fazla h dir.

? coktan
Sıralı n elemanlı bir diziden en dengeli BST yi oluşturmanın karmaşıklığı nedir?
- O(log n)
* O(n)
- O(n log n)
- O(n²)
- O(n log² n)
> Ortadaki eleman kök yapılıp iki yarı özyinelemeli işlenir; her eleman bir kez kullanılır: T(n) = 2T(n/2) + O(1) = O(n).

? coktan
BST de bir düğümün inorder ardılını, ebeveyn işaretçisi olmadan bulmak için düğümün sağ alt ağacı boşsa ne yapılır?
- Ardıl yoktur
* Kökten başlanıp aranan değere inilirken, sola dönülen son ata ardıl olarak kaydedilir
- Düğümün sol çocuğuna gidilir
- En sağ yaprak ardıldır
- Kökün sağ çocuğu ardıldır
> Sağ alt ağaç boşsa ardıl, düğümün sol alt ağacında yer aldığı en yakın atadır.

? coktan
Ardışık olarak artan n anahtar boş bir BST ye eklenirse toplam ekleme maliyeti ne olur?
- O(n)
- O(n log n)
* O(n²)
- O(log n)
- O(n² log n)
> i. ekleme i − 1 düğüm geçer; toplam 0 + 1 + … + (n − 1) = Θ(n²).

? dy
İki farklı ekleme sırası aynı anahtar kümesi için aynı BST yi üretebilir.
= doğru
> Örneğin 2, 1, 3 ve 2, 3, 1 sıraları aynı ağacı verir; kök aynıysa ve alt ağaçlar uyumlu sıralandıysa sonuç değişmez.

? dy
BST de en büyük elemanı silmek her zaman bir yaprağı silmek demektir.
= yanlış
> En büyük eleman en sağ düğümdür; sağ çocuğu yoktur ama sol çocuğu olabilir. Bu durumda tek çocuklu silme yapılır.

? klasik
Bir ikili ağacın geçerli bir BST olup olmadığını O(n) sürede kontrol eden algoritmayı yazınız.
= gecerli(dugum, alt, ust): dugum NULL ise doğru. dugum->anahtar ≤ alt veya ≥ ust ise yanlış. Değilse gecerli(dugum->sol, alt, dugum->anahtar) VE gecerli(dugum->sag, dugum->anahtar, ust) döndür. İlk çağrı gecerli(kok, −∞, +∞). Her düğüm bir kez ziyaret edilir: O(n). Alternatif: inorder gezinmede her elemanın bir öncekinden büyük olduğu kontrol edilir. Puanlama: aralık (veya inorder) mantığı (6), başlangıç değerleri (2), karmaşıklık (2).
> Yalnızca ebeveyn-çocuk karşılaştırması yapan çözümler eksik kabul edilir.
