# 11. Hafta: Bağıntılar

## kolay

? coktan
A = {1, 2, 3} üzerinde R = {(1, 1), (2, 2), (3, 3), (1, 2)} bağıntısı hangi özelliğe kesinlikle sahiptir?
* Yansıyan (reflexive)
- Simetrik
- Hiçbir özelliğe sahip değildir
- Denklik bağıntısıdır
- Boş bağıntıdır
> Her a için (a, a) ∈ R. (1, 2) var ama (2, 1) yok; simetrik değildir.

? coktan
Bir bağıntının simetrik olması ne demektir?
- (a, a) her a için bağıntıdadır
* (a, b) ∈ R ise (b, a) ∈ R dir
- (a, b) ve (b, c) ∈ R ise (a, c) ∈ R dir
- (a, b) ve (b, a) ∈ R ise a = b dir
- Hiçbir (a, a) bağıntıda değildir
> Simetri: ilişki her iki yönde de geçerlidir.

? coktan
Tam sayılarda "a ≤ b" bağıntısı hangi özelliğe sahip DEĞİLDİR?
- Yansıma
- Ters simetri
- Geçişme
* Simetri
- Hepsine sahiptir
> 1 ≤ 2 doğru ama 2 ≤ 1 yanlıştır.

? coktan
Denklik bağıntısı hangi üç özelliği sağlar?
- Yansıma, ters simetri, geçişme
* Yansıma, simetri, geçişme
- Simetri, ters simetri, geçişme
- Yansımama, simetri, geçişme
- Yalnızca geçişme
> Kısmi sıralama ise yansıma, ters simetri ve geçişme özelliklerini sağlar.

? coktan
Tam sayılarda "a ≡ b (mod 3)" bağıntısının kaç denklik sınıfı vardır?
- 1
- 2
* 3
- Sonsuz
- 9
> Kalanlar 0, 1, 2: [0], [1], [2].

? dy
"Aynı doğum yılına sahip olmak" insanlar üzerinde bir denklik bağıntısıdır.
= doğru
> Yansıyan, simetrik ve geçişkendir; denklik sınıfları doğum yıllarıdır.

? dy
Tam sayılarda "a böler b" bağıntısı simetriktir.
= yanlış
> 2 | 4 doğru ama 4 | 2 yanlıştır.

? klasik
A = {1, 2, 3, 4} üzerinde R = {(a, b) : a + b çift} bağıntısının denklik bağıntısı olduğunu gösteriniz ve denklik sınıflarını yazınız.
= Yansıma: a + a = 2a çift. Simetri: a + b çift ise b + a çift. Geçişme: a + b ve b + c çift ise a + c = (a + b) + (b + c) − 2b çift. Denklik sınıfları: [1] = {1, 3} (tekler), [2] = {2, 4} (çiftler). Puanlama: üç özelliğin ispatı (her biri 2), denklik sınıfları (4).
> a + b nin çift olması a ve b nin aynı paritede olmasına denktir.

## orta

? coktan
A = {1, 2, 3} üzerinde R = {(1, 2), (2, 3)} bağıntısını geçişken yapmak için en az hangi ikili eklenmelidir?
* (1, 3)
- (3, 1)
- (2, 1)
- (1, 1)
- (3, 3)
> (1, 2) ve (2, 3) varken (1, 3) de olmalıdır.

? coktan
n elemanlı bir küme üzerinde kaç yansıyan bağıntı vardır?
- 2ⁿ
- 2^(n²)
* 2^(n² − n)
- n²
- 2^(n(n+1)/2)
> Köşegendeki n ikili zorunlu, kalan n² − n ikili serbesttir.

? coktan
n elemanlı bir küme üzerinde kaç simetrik bağıntı vardır?
- 2^(n²)
* 2^(n(n+1)/2)
- 2^(n²−n)
- 2ⁿ
- n!
> Köşegen (n) ve köşegen dışı sırasız çiftler (n(n−1)/2) serbest seçilir.

? coktan
{1, 2, 3, 4, 6, 12} kümesinde "böler" kısmi sıralamasının Hasse şemasında 12 nin hemen altındaki (örttüğü) elemanlar hangileridir?
- 1, 2, 3
* 4 ve 6
- 2 ve 3
- 6
- 1
> 4 | 12 ve 6 | 12; aralarında başka bölen yoktur. 2 ve 3 araya giren elemanlar yüzünden örtülmez.

? coktan
Hangisi bir kısmi sıralama DEĞİLDİR?
- Tam sayılarda ≤
- Pozitif tam sayılarda "böler"
- Kümelerde ⊆
* Tam sayılarda <
- Kelimelerde sözlük sırası (≤)
> < yansıyan değildir (a < a yanlış).

? dy
Bir denklik bağıntısının denklik sınıfları kümenin bir parçalanışını (partition) oluşturur.
= doğru
> Sınıflar ayrıktır, boş değildir ve birleşimleri tüm kümedir.

? dy
Hem simetrik hem ters simetrik olan bir bağıntı yalnızca boş bağıntı olabilir.
= yanlış
> Köşegenin herhangi bir alt kümesi (ör. {(1, 1)}) hem simetrik hem ters simetriktir.

? klasik
A = {1, 2, 3} üzerinde R = {(1, 2), (2, 1), (2, 3)} bağıntısının yansıyan, simetrik ve geçişken kapanışlarını bulunuz.
= Yansıyan kapanış: R ∪ {(1,1), (2,2), (3,3)}. Simetrik kapanış: R ∪ {(3, 2)} = {(1,2), (2,1), (2,3), (3,2)}. Geçişken kapanış: (1,2),(2,1) → (1,1); (2,1),(1,2) → (2,2); (1,2),(2,3) → (1,3). Yeni ikililerle tekrar: (2,1),(1,3) → (2,3) zaten var; (1,1),… yeni çıkmaz. Sonuç: {(1,1), (1,2), (1,3), (2,1), (2,2), (2,3)}. Puanlama: yansıyan (2), simetrik (3), geçişken kapanış ve adımlar (5).
> Geçişken kapanış, yeni ikili eklenmeyene kadar tekrarlanarak (veya Warshall algoritmasıyla) bulunur.

## zor

? coktan
4 elemanlı bir kümenin kaç farklı denklik bağıntısı vardır?
- 4
- 8
* 15
- 16
- 24
> Denklik bağıntıları parçalanışlarla birebir eşleşir; Bell sayısı B₄ = 15.

? coktan
R, A üzerinde bir bağıntı ise R ∘ R ⊆ R koşulu neye denktir?
- Yansımaya
- Simetriye
* Geçişmeye
- Ters simetriye
- Denkliğe
> (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R⁽²⁾ ⊆ R.

? coktan
Tam sayılarda R = {(a, b) : |a − b| ≤ 1} bağıntısı hangi özelliğe sahip DEĞİLDİR?
- Yansıma
- Simetri
* Geçişme
- Hepsine sahiptir
- Hiçbirine sahip değildir
> (1, 2) ve (2, 3) ∈ R ama |1 − 3| = 2 olduğundan (1, 3) ∉ R.

? coktan
Bir kısmi sıralı kümede (poset) en büyük (greatest) eleman ile maksimal eleman arasındaki fark nedir?
* En büyük eleman tüm elemanlardan büyük veya eşittir; maksimal elemandan büyük eleman yoktur ama karşılaştırılamayan elemanlar olabilir
- İkisi aynıdır
- Maksimal eleman her zaman tektir
- En büyük eleman her zaman vardır
- Maksimal eleman sonsuz kümede bulunmaz
> Örneğin {2, 3} üzerinde "böler" sıralamasında 2 ve 3 maksimaldir ama en büyük eleman yoktur.

? coktan
n elemanlı bir küme üzerinde kaç ters simetrik bağıntı vardır?
- 2^(n²)
* 2ⁿ · 3^(n(n−1)/2)
- 2^(n(n+1)/2)
- 3ⁿ
- n!
> Köşegen ikilileri serbest (2ⁿ); her sırasız {a, b} çifti için 3 seçenek: hiçbiri, (a,b), (b,a).

? dy
Boş küme üzerindeki boş bağıntı yansıyan, simetrik ve geçişkendir.
= doğru
> Tüm özellikler boşluk gereği sağlanır.

? dy
Yansıyan ve simetrik her bağıntı geçişkendir.
= yanlış
> Örnek: {1,2,3} üzerinde R = köşegen ∪ {(1,2), (2,1), (2,3), (3,2)}; (1,3) yoktur.

? klasik
ℤ × (ℤ − {0}) üzerinde (a, b) R (c, d) ⇔ ad = bc bağıntısının denklik bağıntısı olduğunu ispatlayınız. Bu bağıntının denklik sınıfları neyi temsil eder?
= Yansıma: ab = ba. Simetri: ad = bc ⇒ cb = da. Geçişme: ad = bc ve cf = de olsun (b, d, f ≠ 0). İki eşitliği çarparsak ad·cf = bc·de ⇒ af·(cd) = be·(cd). c ≠ 0 ise cd ≠ 0 ile bölünür: af = be. c = 0 ise ad = 0 ⇒ a = 0 ve de = 0 ⇒ e = 0; bu durumda af = 0 = be. Dolayısıyla (a, b) R (e, f). Denklik sınıfları rasyonel sayılardır: (a, b) sınıfı a/b kesrini temsil eder. Puanlama: yansıma ve simetri (2), geçişme ispatı c = 0 durumu dahil (5), rasyonel sayı yorumu (3).
> c = 0 durumu sıkça unutulan bir ayrıntıdır.
