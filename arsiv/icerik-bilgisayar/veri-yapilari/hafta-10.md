# 10. Hafta: Dengeli Ağaçlar (AVL)

## kolay

? coktan
AVL ağacında bir düğümün denge faktörü nasıl tanımlanır?
* Sol alt ağaç yüksekliği − sağ alt ağaç yüksekliği
- Sol alt ağaçtaki düğüm sayısı − sağdaki düğüm sayısı
- Düğümün derinliği
- Düğümün anahtarı − kökün anahtarı
- Yaprak sayısı
> Denge faktörü, iki alt ağacın yükseklik farkıdır.

? coktan
AVL ağacında her düğümün denge faktörü hangi değerleri alabilir?
- Yalnızca 0
* −1, 0 veya +1
- −2 ile +2 arası
- Yalnızca pozitif değerler
- Herhangi bir tam sayı
> Bu koşul bozulursa (±2) döndürme ile denge yeniden sağlanır.

? coktan
AVL ağacında arama, ekleme ve silmenin en kötü durum karmaşıklığı nedir?
- O(1)
* O(log n)
- O(n)
- O(n log n)
- O(√n)
> AVL nin yüksekliği her zaman O(log n) olduğundan tüm işlemler O(log n) dir.

? coktan
Dengeli ağaç kullanmanın temel amacı nedir?
- Bellek kullanımını azaltmak
* BST nin zincir haline gelip O(n) işlem süresine düşmesini önlemek
- Anahtarları ters sırada saklamak
- Tekrarlanan anahtarlara izin vermek
- Ağacı diziye çevirmek
> Dengesiz BST en kötü durumda bağlı listeye dönüşür.

? coktan
Bir düğümün sol çocuğunun sol alt ağacına ekleme yapılması sonucu oluşan dengesizlik hangi döndürmeyle düzeltilir?
* Tek sağa döndürme (LL durumu)
- Tek sola döndürme
- Sol-sağ çift döndürme
- Sağ-sol çift döndürme
- Döndürme gerekmez
> LL durumunda dengesiz düğüm etrafında sağa döndürme yapılır.

? dy
AVL ağacı da bir ikili arama ağacıdır.
= doğru
> AVL, BST özelliğine ek olarak yükseklik dengesi koşulunu sağlayan bir BST dir.

? dy
AVL ağacında döndürme işlemi inorder sırasını değiştirir.
= yanlış
> Döndürmeler yerel yeniden bağlamalardır ve BST sıralamasını (inorder sırasını) korur.

? klasik
AVL ağaçlarında dört dengesizlik durumunu (LL, RR, LR, RL) ve her biri için uygulanacak döndürmeyi açıklayınız.
= LL: dengesiz düğümün sol çocuğunun sol alt ağacına ekleme; tek sağa döndürme. RR: sağ çocuğun sağ alt ağacına ekleme; tek sola döndürme. LR: sol çocuğun sağ alt ağacına ekleme; önce sol çocukta sola, sonra dengesiz düğümde sağa döndürme (çift döndürme). RL: sağ çocuğun sol alt ağacına ekleme; önce sağ çocukta sağa, sonra dengesiz düğümde sola döndürme. Puanlama: her doğru durum 2,5 puan.
> Durum adı, dengesiz düğümden yeni eklenen düğüme giden ilk iki adımın yönünü belirtir.

## orta

? coktan
Boş bir AVL ağacına sırasıyla 10, 20, 30 eklenirse hangi döndürme yapılır ve kök ne olur?
- Sağa döndürme, kök 10
* Sola döndürme, kök 20
- Sol-sağ döndürme, kök 30
- Döndürme yapılmaz, kök 10
- Sağ-sol döndürme, kök 20
> 30 eklenince 10 un denge faktörü −2 olur (RR durumu); sola döndürme ile 20 kök olur.

? coktan
Boş bir AVL ağacına sırasıyla 30, 10, 20 eklenirse hangi durum oluşur?
- LL
- RR
* LR
- RL
- Dengesizlik oluşmaz
> 20, kökün (30) sol çocuğunun (10) sağına eklenir: LR → önce 10 da sola, sonra 30 da sağa döndürme; kök 20 olur.

? coktan
Yüksekliği h olan bir AVL ağacındaki en az düğüm sayısı N(h) hangi bağıntıyla verilir?
- N(h) = 2N(h − 1)
* N(h) = N(h − 1) + N(h − 2) + 1
- N(h) = N(h − 1) + 1
- N(h) = 2^h
- N(h) = h²
> En seyrek AVL ağacında bir alt ağaç h − 1, diğeri h − 2 yüksekliğindedir; Fibonacci benzeri bir büyüme verir.

? coktan
AVL ağacına bir ekleme sonrasında en fazla kaç döndürme (çift döndürme 1 işlem sayılırsa) gerekir?
* 1
- 2
- log n
- n
- Sınırsız
> Eklemede ilk dengesiz atanın düzeltilmesi, o alt ağacın yüksekliğini eski haline getirir; daha yukarıda dengesizlik kalmaz.

? coktan
Bir AVL ağacından silme sonrasında en fazla kaç döndürme gerekebilir?
- 1
- 2
* O(log n)
- O(n)
- Hiç gerekmez
> Silmede bir düzeltme alt ağacın yüksekliğini azaltabilir; bu da yukarıdaki atalarda yeni dengesizliklere yol açabilir.

? dy
AVL ağacında her düğümün yüksekliği (veya denge faktörü) saklanır ve ekleme/silmeden sonra yol boyunca güncellenir.
= doğru
> Denge kontrolü için yükseklik bilgisi düğümlerde tutulur; yalnızca değişen yol güncellenir.

? dy
Kırmızı-siyah ağaçlar, AVL ağaçlarına göre daha sıkı dengelenir ve bu yüzden aramada her zaman daha hızlıdır.
= yanlış
> AVL daha sıkı dengelidir (yükseklik ≤ ~1,44 log n); kırmızı-siyah ağaç daha gevşektir (≤ 2 log n) ama daha az döndürme yapar.

? klasik
Boş bir AVL ağacına sırasıyla 40, 20, 10, 25, 30 ekleyiniz. Her dengesizlikte hangi döndürmenin yapıldığını belirterek son ağacı çiziniz.
= 40, 20, 10: 10 eklenince 40 ın denge faktörü +2 (LL) → 40 da sağa döndürme; kök 20, sol 10, sağ 40. 25: 40 ın sol çocuğu olur; dengeli (20 nin BF = −1). 30: 25 in sağ çocuğu olur; 40 ın BF = +2, durum LR (40 → sol 25 → sağ 30): önce 25 te sola döndürme (30 un solu 25), sonra 40 ta sağa döndürme. Son ağaç: kök 20; sol 10; sağ 30 (sol 25, sağ 40). Puanlama: ilk LL döndürme (3), LR nin doğru tespiti (3), doğru son ağaç (4).
> İlk dengesiz düğüm, eklenen düğümden köke doğru giderken BF si ±2 olan ilk atadır.

## zor

? coktan
Yüksekliği 4 olan (tek düğümün yüksekliği 0) bir AVL ağacındaki en az düğüm sayısı kaçtır?
- 7
- 10
* 12
- 15
- 20
> N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7, N(4) = 7 + 4 + 1 = 12.

? coktan
n düğümlü bir AVL ağacının yüksekliği için en sıkı üst sınır yaklaşık nedir?
- log₂ n
* 1,44 log₂ n
- 2 log₂ n
- √n
- n / 2
> N(h) Fibonacci gibi büyüdüğünden h ≤ log_φ n ≈ 1,44 log₂ n.

? coktan
Sola döndürmede (x düğümü ve sağ çocuğu y) hangi alt ağaç ebeveyn değiştirir?
- x in sol alt ağacı
- y nin sağ alt ağacı
* y nin sol alt ağacı; x in sağ alt ağacı olur
- Hiçbir alt ağaç ebeveyn değiştirmez
- x in sol alt ağacı y nin solu olur
> y yukarı çıkar, x y nin sol çocuğu olur; y nin eski sol alt ağacı (x ile y arasındaki değerler) x in sağına bağlanır.

? coktan
Kırmızı-siyah ağacın özelliklerinden hangisi YANLIŞTIR?
- Her düğüm kırmızı ya da siyahtır
- Kök siyahtır
- Kırmızı bir düğümün çocukları siyahtır
- Bir düğümden yapraklara giden her yolda aynı sayıda siyah düğüm vardır
* Her yaprak kırmızıdır
> NIL yaprakların siyah olduğu kabul edilir; kırmızı-siyah ağaçta yapraklar kırmızı değildir.

? coktan
Aşağıdaki AVL ağacına 27 eklenirse hangi döndürme(ler) yapılır?
```
       20
      /  \
    10    30
         /  \
       25    40
```
- 20 de tek sola döndürme
* 20 de önce 30 etrafında sağa, sonra 20 etrafında sola döndürme (RL)
- 30 da tek sağa döndürme
- 25 te tek sola döndürme
- Döndürme gerekmez
> 27, 25 in sağına eklenir; 20 nin BF = −2 olur ve yol sağ (30) → sol (25): RL durumu.

? dy
AVL ağacında ekleme sırasında çift döndürme, iki tek döndürmenin art arda uygulanmasına eşdeğerdir.
= doğru
> LR = alt çocukta sola + dengesiz düğümde sağa; RL simetriğidir.

? dy
AVL ağacına anahtarlar sıralı (artan) eklenirse ağaç zincire dönüşür.
= yanlış
> AVL her eklemeden sonra dengeyi korur; sıralı eklemede bile yükseklik O(log n) kalır.

? klasik
Bir AVL ağacının n düğümle O(log n) yüksekliğe sahip olduğunu, en az düğüm sayısı bağıntısı N(h) = N(h − 1) + N(h − 2) + 1 üzerinden gösteriniz.
= N(h) ≥ N(h − 1) + N(h − 2) olduğundan N(h), Fibonacci sayıları gibi büyür: N(h) ≥ F(h + 2) (veya kabaca N(h) > 2N(h − 2)). İkinci eşitsizlikten N(h) > 2^(h/2) çıkar; n ≥ N(h) > 2^(h/2) ⇒ h < 2 log₂ n. Daha sıkı olarak F(k) ≈ φ^k/√5 kullanılarak h ≤ ~1,44 log₂ n bulunur. Sonuç: h = O(log n). Puanlama: bağıntının açıklanması (3), üstel alt sınırın çıkarılması (4), log n sonucuna varılması (3).
> N(h) > 2N(h − 2) yolu basit ve yeterli bir kanıttır.
