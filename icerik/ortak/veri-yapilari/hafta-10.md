# 10. Hafta: Dengeli Ağaçlar: AVL Ağaçları

## kolay

? coktan
AVL ağacında her düğümün denge faktörü hangi değerleri alabilir?
- Yalnızca 0
- −2 ile +2 arası
* −1, 0, +1
- Herhangi bir tam sayı
- 0 ve 1
> |DF| ≤ 1 AVL koşuludur.

? coktan
Denge faktörü nasıl hesaplanır?
- Sol düğüm sayısı − sağ düğüm sayısı
- Düğümün derinliği − yüksekliği
- Sol çocuk değeri − sağ çocuk değeri
* Sol alt ağacın yüksekliği − sağ alt ağacın yüksekliği
- Yaprak sayısı − iç düğüm sayısı
> Yükseklik farkıdır (bazı kaynaklar sağ − sol kullanır; işaret yorumu değişir).

? coktan
AVL ağacında arama, ekleme ve silmenin en kötü durum karmaşıklığı nedir?
- O(1)
- O(n)
- O(n log n)
- O(√n)
* O(log n)
> Yükseklik her zaman O(log n)'dir.

? coktan
Boş bir AVL ağacına 30, 20, 10 sırasıyla eklenirse hangi dönme yapılır?
* 30'da sağa tek dönme (LL)
- 30'da sola tek dönme (RR)
- 10'da sağa dönme
- Çift dönme (LR)
- Dönme gerekmez
> 10, 30'un solunun soluna eklenmiştir.

? coktan
Bir dönme işleminin karmaşıklığı nedir?
- O(log n)
* O(1)
- O(n)
- O(h)
- O(n log n)
> Sabit sayıda işaretçi değiştirilir.

? coktan
Boş bir AVL ağacına 10, 20, 30 eklendikten sonra kök hangisidir?
- 10
- 30
* 20
- Ağaç zincir olarak kalır
- Belirsiz
> RR durumu sola dönmeyle düzeltilir; ortanca değer köke çıkar.

? dy
Dönme işlemleri ağacın inorder sırasını (BST özelliğini) korur.
= doğru
> Yalnızca yapı değişir; sıralama ilişkileri aynı kalır.

? dy
Düz bir BST'ye sıralı olarak 1, 2, …, 7 eklemek ile AVL ağacına eklemek aynı yükseklikte ağaç verir.
= yanlış
> Düz BST'de yükseklik 6 (zincir), AVL'de 2 olur.

? klasik
Denge faktörünü tanımlayınız; AVL koşulunu yazınız ve bir düğümün DF'si +2 veya −2 olduğunda ne anlama geldiğini açıklayınız.
= DF = yükseklik(sol) − yükseklik(sağ) (boş ağaç −1). AVL koşulu: her düğümde DF ∈ {−1, 0, 1}. DF = +2: sol alt ağaç sağdan iki fazla yüksek (sol ağır); DF = −2: sağ ağır. Bu durumda dönme ile dengeleme gerekir. Puanlama: tanım 4, koşul 3, ±2 yorumu 3.
> Dengesizlik yalnızca ekleme/silme yolundaki atalarda oluşabilir.

? klasik
AVL ağacındaki dört dengesizlik durumunu (LL, RR, LR, RL) tanımlayınız ve her birinin çözümünü yazınız.
= LL: dengesiz düğümün solunun soluna ekleme → sağa tek dönme. RR: sağının sağına → sola tek dönme. LR: solunun sağına → önce sol çocukta sola, sonra düğümde sağa (çift dönme). RL: sağının soluna → önce sağ çocukta sağa, sonra düğümde sola. Puanlama: her durum 2,5.
> Çift dönme, LR/RL durumunu LL/RR durumuna çevirip öyle çözer.

? klasik
Sağa dönme (LL durumu için) fonksiyonunu C ile yazınız; yüksekliklerin hangi sırayla güncellenmesi gerektiğini açıklayınız.
=
```c
Dugum *sagaDon(Dugum *z) {
    Dugum *y = z->sol;
    z->sol = y->sag;
    y->sag = z;
    guncelle(z);
    guncelle(y);
    return y;
}
```
Önce z güncellenir, çünkü dönmeden sonra z, y'nin çocuğu olmuştur ve y'nin yüksekliği z'nin yeni yüksekliğine bağlıdır. Puanlama: işaretçi değişiklikleri 5, güncelleme sırası 3, dönüş 2.
> Fonksiyon yeni alt ağaç kökünü döndürür; çağıran ebeveyn bağlantısını günceller.

? klasik
Boş bir AVL ağacına 30, 10, 20 sırasıyla ekleniyor. Dengesizliğin türünü belirleyip uygulanan dönmeleri adım adım gösteriniz.
= 30 kök; 10 solunda; 20, 10'un sağına eklenir. 30'da DF = +2, ekleme solunun sağına ⇒ LR. Önce 10'da sola dönme: 30'un solu 20 olur (20'nin solu 10). Sonra 30'da sağa dönme: kök 20, sol 10, sağ 30. Puanlama: durum 3, ilk dönme 3, ikinci dönme 3, sonuç 1. {{neden: Denge faktörünü ve ekleme yönünü belirle ¦ Sol alt ağacın sağına ekleme yapıldığından dönme türünü seç}}
> Dört durumun hepsinde üç düğüm için sonuç aynıdır: ortanca kök olur.

? klasik
Bir ikili ağacın AVL olup olmadığını belirlemek için her düğümde hangi iki koşulun kontrol edilmesi gerektiğini yazınız. Kök 10, sol 5 (sol 2), sağ 15 olan ağaç AVL midir?
= 1) BST özelliği (sol < düğüm < sağ, tüm alt ağaçta). 2) Her düğümde |DF| ≤ 1. Örnek: 10'da sol yükseklik 1, sağ 0 ⇒ DF 1; 5'te DF 1 (sol 2); 2 ve 15'te 0 ⇒ tüm DF'ler ≤ 1 ve BST özelliği sağlanıyor ⇒ AVL'dir. Puanlama: iki koşul 4, DF hesapları 4, sonuç 2. {{neden: AVL denge koşulunu yaz ve kökte alt ağaç yüksekliklerini bul ¦ Her düğümde sol ve sağ yükseklik farkını bul ¦ İki AVL koşulunun da sağlandığını kontrol et ¦ Koşullar sağlandığından sonucu belirt}}
> Yalnızca denge koşulunu sağlayan ama BST olmayan ağaç AVL değildir.

? klasik
Düz BST ile AVL ağacını arama, ekleme ve silme karmaşıklıkları ile yer kullanımı açısından karşılaştırınız.
= Düz BST: ortalama O(log n), en kötü (sıralı ekleme) O(n). AVL: her zaman O(log n) (yükseklik ≤ 1,44 log n). AVL her düğümde yükseklik (veya DF) bilgisi tutar ve dönmeler için ek işlem yapar; bu küçük bir sabit maliyettir. Puanlama: BST 3, AVL 4, ek maliyet 3.
> Garanti edilen O(log n), veri sırasından bağımsız performans sağlar.

## orta

? coktan
Boş bir AVL ağacına 10, 20, 30, 40, 50, 25 sırasıyla eklenirse son ağacın kökü nedir?
- 20
- 40
- 25
* 30
- 10
> Son eklemede 20'de RL dönmesi yapılır ve 30 köke çıkar.

? coktan
Aynı sırayla (10, 20, 30, 40, 50, 25) ekleme sırasında toplam kaç dengeleme (tekli veya çiftli) yapılır?
- 1
- 2
- 4
- 6
* 3
> 30 eklenince RR (10), 50 eklenince RR (30), 25 eklenince RL (20).

? coktan
Boş bir AVL ağacına 20, 4, 26, 3, 9, 15 eklenirse son eklemede hangi durum oluşur ve yeni kök ne olur?
* LR, kök 9
- LL, kök 4
- RL, kök 15
- RR, kök 26
- Dönme yok, kök 20
> 15, 20'nin solunun (4) sağına (9'un sağına) eklenir.

? coktan
Yüksekliği 3 olan bir AVL ağacında en az kaç düğüm bulunur?
- 4
* 7
- 8
- 15
- 12
> N(h) = N(h − 1) + N(h − 2) + 1: 1, 2, 4, 7. {{neden: AVL en az düğüm bağıntısını tabandan istenen yüksekliğe yürüt}}

? coktan
AVL ağacına bir eklemeden sonra en fazla kaç dengeleme işlemi (tekli veya çiftli dönme) gerekir?
- 2
- log n
* 1
- n
- Sınırsız
> Dengeleme, alt ağacın yüksekliğini eklemeden önceki hâline döndürür; üst atalar etkilenmez.

? coktan
1, 2, 3, 4, 5, 6, 7 sırayla boş bir AVL ağacına eklenirse kök ve yükseklik nedir?
- 1 ve 6
- 4 ve 3
- 3 ve 2
* 4 ve 2
- 7 ve 2
> Mükemmel bir ağaç oluşur: kök 4; 2 (1, 3); 6 (5, 7).

? dy
AVL ağacından silmede de en fazla bir dönme yeterlidir.
= yanlış
> Silmede dengeleme yüksekliği azaltabilir; köke kadar O(log n) dönme gerekebilir.

? dy
LR durumunda önce dengesiz düğümün sol çocuğunda sola dönme, sonra dengesiz düğümde sağa dönme yapılır.
= doğru
> İlk dönme durumu LL'ye çevirir.

? klasik
Boş bir AVL ağacına 10, 20, 30, 40, 50, 25 değerlerini sırasıyla ekleyiniz; her dengelemenin yerini ve türünü belirtip son ağacın preorder sırasını yazınız.
= 10, 20, 30: 10'da RR → 20 (10, 30). 40: 30'un sağına, dengeli. 50: 30'da RR → 20 (10, 40 (30, 50)). 25: 20 → 40 → 30 → sol; 20'de DF = −2 ve 25 < 40 ⇒ RL: 40'ta sağa, 20'de sola. Son ağaç: 30 (20 (10, 25), 40 (−, 50)). Preorder: 30 20 10 25 40 50. Puanlama: üç dengeleme 2'şer, ara ağaçlar 2, preorder 2. {{neden: Yeni değeri yerleştirip bozulan denge faktörünü bul ¦ Sağ alt ağacın soluna ekleme yapıldığından çift dönme uygula}}
> Her eklemeden sonra yalnızca eklenen düğümün ataları kontrol edilir.

? klasik
Boş bir AVL ağacına 20, 4, 26, 3, 9, 15 değerlerini ekleyiniz; son eklemede dengesizliği ve uygulanan dönmeleri ayrıntılı gösteriniz.
= İlk beş eklemede ağaç: 20 (4 (3, 9), 26) — dengeli. 15 eklenir: 20 → 4 → 9 → sağ. 9'da DF −1, 4'te DF −1, 20'de sol yükseklik 2, sağ 0 ⇒ DF +2. Ekleme 20'nin solunun (4) sağına ⇒ LR. 4'te sola dönme: 20'nin solu 9 olur (9'un solu 4 (sol 3), sağı 15). 20'de sağa dönme: kök 9; sol 4 (3); sağ 20 (15, 26). Preorder: 9 4 3 20 15 26. Puanlama: DF hesapları 3, durum 2, iki dönme 4, sonuç 1.
> 9'un sağ çocuğu 15, dönme sırasında 20'nin sol çocuğu olur (T3 aktarımı).

? klasik
Yüksekliği h olan AVL ağacının en az düğüm sayısı için yineleme bağıntısını yazınız ve h = 0, …, 5 için değerleri hesaplayınız. Buradan AVL yüksekliğinin neden O(log n) olduğunu açıklayınız.
= N(h) = N(h − 1) + N(h − 2) + 1 (kök + bir alt ağaç h − 1, diğeri h − 2 yüksekliğinde), N(0) = 1, N(1) = 2. Değerler: 1, 2, 4, 7, 12, 20. N(h) Fibonacci sayıları gibi üstel büyür (≈ 1,618ʰ); yani n ≥ N(h) olduğundan h ≤ ≈ 1,44 log₂n ⇒ O(log n). Puanlama: bağıntı 3, değerler 4, açıklama 3. {{neden: En az düğümlü AVL ağacı için yineleme bağıntısını kur ¦ Bağıntıdan değerleri üret ve üstel büyümeden logaritmik sınırı çıkar ¦ Sabit çarpanı atıp yükseklik karmaşıklığını yaz}}
> En seyrek AVL ağaçları "Fibonacci ağaçları" olarak adlandırılır.

? klasik
AVL ekleme fonksiyonunu dört durumu kontrol edecek şekilde C ile yazınız (sagaDon, solaDon, yuk ve guncelle hazır kabul edilsin).
=
```c
Dugum *ekle(Dugum *k, int x) {
    if (!k)
        return yeni(x);
    if (x < k->veri)
        k->sol = ekle(k->sol, x);
    else if (x > k->veri)
        k->sag = ekle(k->sag, x);
    else
        return k;
    guncelle(k);
    int df = yuk(k->sol) - yuk(k->sag);
    if (df > 1 && x < k->sol->veri)
        return sagaDon(k);
    if (df < -1 && x > k->sag->veri)
        return solaDon(k);
    if (df > 1 && x > k->sol->veri) {
        k->sol = solaDon(k->sol);
        return sagaDon(k);
    }
    if (df < -1 && x < k->sag->veri) {
        k->sag = sagaDon(k->sag);
        return solaDon(k);
    }
    return k;
}
```
Puanlama: BST ekleme 2, yükseklik/DF 2, dört durum 1,5'er.
> Özyinelemenin dönüşünde her ata kontrol edilir.

? klasik
5, 10, 15, 20, 25, 30, 35 sırayla (a) düz BST'ye, (b) AVL ağacına eklenirse oluşan ağaçların yüksekliklerini ve 35'i aramanın karşılaştırma sayısını bulunuz.
= (a) Zincir: yükseklik 6, 35 için 7 karşılaştırma. (b) AVL: dönmelerle mükemmel ağaç oluşur, kök 20; 10 (5, 15), 30 (25, 35); yükseklik 2, 35 için 3 karşılaştırma (20 → 30 → 35). Puanlama: (a) 4, (b) 4, karşılaştırma 2.
> Sıralı veride AVL'nin kazancı en belirgin hâlini alır.

## zor

? coktan
Yüksekliği 5 olan bir AVL ağacındaki en az düğüm sayısı kaçtır?
- 12
- 31
- 33
- 16
* 20
> 1, 2, 4, 7, 12, 20.

? coktan
1 000 000 düğümlü bir AVL ağacının yüksekliği en fazla yaklaşık kaçtır?
* 28
- 10
- 20
- 1000
- 500 000
> h < 1,44 log₂(n + 2) ≈ 28,7. {{neden: AVL yükseklik üst sınır formülünde n değerini yerine koy}}

? coktan
Sağa dönmede (z'nin sol çocuğu y) y'nin sağ alt ağacı (T3) nereye taşınır?
- y'nin sol alt ağacına
* z'nin sol alt ağacına
- z'nin sağ alt ağacına
- Köke
- Silinir
> z->sol = y->sag.

? coktan
Kırmızı-siyah ağaçların AVL ağaçlarına göre tipik avantajı nedir?
- Daha kısa ağaç
- Daha hızlı arama
* Ekleme/silmede daha az dönme gerektirmesi
- Sıralı gezinme yapabilmesi
- Daha az bellek kullanması
> Daha gevşek denge, güncellemeleri ucuzlatır; AVL ise aramada biraz daha hızlıdır.

? coktan
Boş bir AVL ağacına 50, 40, 30, 20, 10 eklenirse son ağacın preorder sırası nedir?
- 50 40 30 20 10
- 30 20 10 40 50
- 40 30 20 10 50
* 40 20 10 30 50
- 20 10 40 30 50
> 30 eklenince 50'de LL; 10 eklenince 30'da LL.

? coktan
Veritabanı indekslerinde AVL yerine genellikle B+ ağacı kullanılmasının temel nedeni nedir?
- B+ ağacı daha basittir
- AVL silme desteklemez
- B+ ağacı sıralı değildir
- AVL'de arama O(n)'dir
* Düğüm başına çok anahtar tutarak disk erişim sayısını (ağaç yüksekliğini) çok küçük tutar
> Disk erişimi bellek erişiminden çok pahalıdır; düşük yükseklik kritik önemdedir.

? dy
AVL ağacında bir eklemeden sonra dengesizlik, eklenen düğümün atalarından başka bir düğümde ortaya çıkamaz.
= doğru
> Yükseklikler yalnızca ekleme yolu üzerindeki düğümlerde değişir.

? klasik
Boş bir AVL ağacına 50, 40, 30, 20, 10 değerlerini sırasıyla ekleyiniz; her dengelemeyi ve son ağacı gösteriniz. Aynı sıra düz BST'ye eklenseydi yükseklik ne olurdu?
= 50, 40, 30: 50'de LL → 40 (30, 50). 20: 30'un solu, dengeli. 10: 20'nin solu; 30'da DF +2 ⇒ LL → 30'un yerine 20 (10, 30). Son ağaç: 40 (20 (10, 30), 50); preorder 40 20 10 30 50, yükseklik 2. Düz BST'de zincir: yükseklik 4. Puanlama: iki dengeleme 3+3, son ağaç 2, BST karşılaştırması 2.
> Dengeleme ağacın en alttaki dengesiz düğümünde yapılır.

? klasik
AVL ağacından silme işleminin eklemeden farkını açıklayınız. Silme sonrası dengesiz düğümde hangi dönmenin yapılacağı nasıl belirlenir?
= Silme BST gibi yapılır; köke doğru tüm atalarda DF kontrol edilir. Eklemede tek dengeleme alt ağacın eski yüksekliğini geri getirdiğinden yeterlidir; silmede dengeleme alt ağacın yüksekliğini bir azaltabilir ve dengesizlik üst atalara yayılabilir, bu yüzden O(log n) dönme gerekebilir. Durum, dengesiz düğümün daha yüksek çocuğunun DF'sine göre seçilir: DF(z) = +2 ve DF(sol) ≥ 0 ⇒ LL; DF(sol) < 0 ⇒ LR; simetrik olarak −2 için RR/RL. Puanlama: fark 4, birden çok dönme 3, durum seçimi 3. {{neden: Tek dönme durumunu yaz ve negatif sol dengeye geç ¦ Çift dönme durumunu yaz, sağ ağırlıklı durumları simetrik belirle}}
> Silmede "eklenen değer" olmadığı için durum çocukların denge faktörlerinden belirlenir.

? klasik
Sola dönme fonksiyonunu yazınız ve RL durumunu iki dönmeyle çözen kodu bu fonksiyon ve sagaDon ile ifade ediniz. Neden tek bir sola dönmenin RL durumunu çözmediğini 10, 30, 20 örneğiyle gösteriniz.
=
```c
Dugum *solaDon(Dugum *x) {
    Dugum *y = x->sag;
    x->sag = y->sol;
    y->sol = x;
    guncelle(x);
    guncelle(y);
    return y;
}
```
RL:
```c
k->sag = sagaDon(k->sag);
return solaDon(k);
```
Örnek: 10 (sağ 30 (sol 20)). Yalnızca 10'da sola dönme: kök 30, sol 10 (sağ 20) — 30'da DF +2 olur, ağaç yine dengesizdir. Önce 30'da sağa dönme 10 (sağ 20 (sağ 30)) yapar (RR durumu); sonra 10'da sola dönme kök 20 (10, 30) verir. Puanlama: solaDon 4, RL kodu 2, örnek 4.
> Çift dönme, "zikzak" yapıyı önce düz bir çizgiye çevirir.

? klasik
Bir AVL ağacında her düğümde yükseklik yerine yalnızca denge faktörü (−1, 0, +1) saklamanın avantajını ve dezavantajını tartışınız.
= Avantaj: denge faktörü 2 bitle saklanabilir; büyük ağaçlarda bellek tasarrufu sağlar. Dezavantaj: ekleme/silme ve dönmelerde DF'lerin güncellenmesi durum analizine dayalı daha karmaşık kurallar gerektirir; yükseklik saklandığında DF her seferinde iki yükseklik farkıyla basitçe hesaplanır. Pratikte yükseklik (bir int) saklamak kodu basitleştirir. Puanlama: avantaj 4, dezavantaj 4, pratik yorum 2.
> Mühendislikte basit ve doğru kod çoğu zaman küçük bellek kazancından değerlidir.

? klasik
Bir AVL ağacına sıralı n eleman eklemenin toplam maliyetini ve bu elemanları inorder gezerek çıkarmanın maliyetini bulunuz. Bu yöntem (AVL sıralaması) ne kadar sürede sıralar ve neden pratikte tercih edilmez?
= Her ekleme O(log n) ⇒ n ekleme O(n log n). Inorder gezinme O(n). Toplam O(n log n) sıralama. Pratikte tercih edilmez çünkü her düğüm için ayrı bellek ayırma, işaretçi ve yükseklik ek yükü ile dönmelerin sabit maliyeti vardır; quicksort, mergesort gibi dizi tabanlı algoritmalar aynı karmaşıklıkta çok daha hızlıdır. Puanlama: ekleme maliyeti 3, gezinme 2, toplam 2, pratik yorum 3.
> Asimptotik olarak eşit algoritmalar sabit çarpanlar ve bellek davranışıyla ayrışır.

? klasik
1, 2, 3, 4, 5, 6, 7 değerleri sırayla boş bir AVL ağacına ekleniyor. Her dengelemeyi (yer ve tür) belirtip son ağacı yazınız.
= 3 eklenince 1'de RR → 2 (1, 3). 5 eklenince 3'te RR → 2 (1, 4 (3, 5)). 6 eklenince 2'de RR → 4 (2 (1, 3), 5 (−, 6)). 7 eklenince 5'te RR → 4 (2 (1, 3), 6 (5, 7)). Son ağaç: kök 4; 2 (1, 3); 6 (5, 7); yükseklik 2; preorder 4 2 1 3 6 5 7. Puanlama: dört dengeleme 2'şer, son ağaç 2.
> Sıralı ekleme yalnızca RR dönmeleri üretir.

## kolay

? klasik
Kök 20, sol 10 (sol 5), sağ yok olan ağaçta her düğümün denge faktörünü hesaplayınız; ağaç AVL midir? Değilse hangi dönme yapılmalıdır ve sonuç ne olur?
= 5: DF 0; 10: sol yükseklik 0, sağ −1 ⇒ DF +1; 20: sol yükseklik 1, sağ −1 ⇒ DF +2. AVL değildir. 5, 20'nin solunun soluna bağlı ⇒ LL ⇒ 20'de sağa dönme: kök 10 (5, 20). Puanlama: DF'ler 4, karar 2, dönme ve sonuç 4.
> Boş alt ağacın yüksekliği −1 alınır.

? klasik
Boş bir AVL ağacına 10, 30, 20 sırasıyla ekleniyor. Durumun türünü belirleyip dönmeleri adım adım gösteriniz.
= 10 kök, 30 sağında, 20, 30'un soluna eklenir. 10'da DF −2; ekleme sağının soluna ⇒ RL. Önce 30'da sağa dönme: 10'un sağı 20 (20'nin sağı 30). Sonra 10'da sola dönme: kök 20 (10, 30). Puanlama: durum 3, iki dönme 3+3, sonuç 1.
> RL, LR'nin ayna görüntüsüdür.

## orta

? klasik
Bir AVL ağacındaki yükseklik bilgisinin dönme sonrası neden güncellenmesi gerektiğini ve güncellenmezse ne olacağını açıklayınız.
= Dönme, düğümlerin ebeveyn-çocuk ilişkilerini değiştirir; eski yükseklikler artık doğru değildir. Güncellenmezse sonraki eklemelerde DF yanlış hesaplanır: gereken dönmeler yapılmaz veya gereksiz dönmeler yapılır; ağaç dengesizleşir ve O(log n) garantisi kaybolur. Önce alta inen düğüm (eski kök), sonra yeni kök güncellenir. Puanlama: neden 4, sonuç 4, sıra 2.
> Yükseklik yalnızca çocukların yüksekliklerinden O(1)'de hesaplanır.
