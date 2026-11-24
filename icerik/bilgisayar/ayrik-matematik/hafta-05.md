# 5. Hafta: Kümeler

## kolay

? coktan
A = {1, 2, 3}, B = {2, 3, 4} ise A ∩ B nedir?
- {1, 2, 3, 4}
* {2, 3}
- {1}
- {4}
- ∅
> Kesişim, iki kümede de bulunan elemanlardır.

? coktan
A = {1, 2, 3}, B = {2, 3, 4} ise A − B nedir?
* {1}
- {4}
- {2, 3}
- {1, 4}
- ∅
> A − B, A da olup B de olmayan elemanlardır.

? coktan
3 elemanlı bir kümenin kuvvet kümesinde (tüm alt kümeleri) kaç eleman vardır?
- 3
- 6
* 8
- 9
- 27
> |P(A)| = 2^|A| = 2³ = 8.

? coktan
Boş küme hangi kümenin alt kümesidir?
- Yalnızca kendisinin
- Yalnızca boş olmayan kümelerin
* Her kümenin
- Hiçbir kümenin
- Yalnızca sonlu kümelerin
> ∅ ⊆ A her A için doğrudur (boşluk gereği).

? coktan
A = {a, b}, B = {1, 2, 3} ise A × B kümesinin eleman sayısı nedir?
- 5
* 6
- 8
- 9
- 2
> |A × B| = |A| · |B| = 2 · 3 = 6.

? dy
{1, 2, 2, 3} kümesinin eleman sayısı 3 tür.
= doğru
> Kümelerde tekrar eden elemanlar bir kez sayılır.

? dy
{1, 2} ∈ {1, 2, 3} ifadesi doğrudur.
= yanlış
> {1, 2}, {1, 2, 3} ün alt kümesidir (⊆) ama elemanı (∈) değildir.

? klasik
Evrensel küme U = {1, 2, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7} ise A ∪ B, A ∩ B, A − B, B − A ve A' (tümleyen) kümelerini bulunuz.
= A ∪ B = {1, 2, 3, 4, 5, 6, 7}; A ∩ B = {4, 5}; A − B = {1, 2, 3}; B − A = {6, 7}; A' = {6, 7, 8, 9, 10}. Puanlama: her doğru küme 2 puan.
> Tümleyen evrensel kümeye göre alınır.

## orta

? coktan
A ∪ (A ∩ B) ifadesi neye eşittir?
* A
- B
- A ∩ B
- A ∪ B
- ∅
> Yutma özdeşliği.

? coktan
(A ∪ B)' ifadesi neye eşittir?
- A' ∪ B'
* A' ∩ B'
- A ∩ B
- (A ∩ B)'
- A − B
> Kümeler için De Morgan kuralı.

? coktan
|A| = 20, |B| = 15, |A ∩ B| = 7 ise |A ∪ B| kaçtır?
- 35
* 28
- 22
- 13
- 42
> İçerme-dışlama: 20 + 15 − 7 = 28.

? coktan
A = {∅, {∅}} kümesi için aşağıdakilerden hangisi YANLIŞTIR?
- ∅ ∈ A
- ∅ ⊆ A
- {∅} ∈ A
- {∅} ⊆ A
* {{∅}, ∅, {1}} ⊆ A
> {1}, A nın elemanı olmadığından son küme A nın alt kümesi değildir.

? coktan
A = {1, 2} ise P(A) (kuvvet kümesi) nedir?
- {1, 2}
- {{1}, {2}}
* {∅, {1}, {2}, {1, 2}}
- {∅, 1, 2, {1, 2}}
- {{1, 2}}
> Tüm alt kümeler: boş küme, tek elemanlılar ve kümenin kendisi.

? dy
A ⊆ B ise A ∩ B = A dır.
= doğru
> A nın tüm elemanları B de olduğundan kesişim A nın kendisidir.

? dy
A × B = B × A her zaman doğrudur.
= yanlış
> Sıralı ikililerde sıra önemlidir; A ≠ B ve ikisi de boş değilse (a, b) ≠ (b, a) olabilir.

? klasik
A − (B ∪ C) = (A − B) ∩ (A − C) özdeşliğini eleman yöntemiyle (x ∈ sol taraf ⇔ x ∈ sağ taraf) ispatlayınız.
= x ∈ A − (B ∪ C) ⇔ x ∈ A ∧ x ∉ (B ∪ C) ⇔ x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C) ⇔ x ∈ A ∧ x ∉ B ∧ x ∉ C (De Morgan) ⇔ (x ∈ A ∧ x ∉ B) ∧ (x ∈ A ∧ x ∉ C) (∧ nin tekrarlanabilirliği) ⇔ x ∈ (A − B) ∧ x ∈ (A − C) ⇔ x ∈ (A − B) ∩ (A − C). Puanlama: küme tanımlarının mantık ifadesine çevrilmesi (4), De Morgan adımı (3), sonucun kümelere geri çevrilmesi (3).
> Her adımın denklik (⇔) olması iki yönlü kapsamayı birlikte ispatlar.

## zor

? coktan
|A ∪ B ∪ C| için içerme-dışlama formülü hangisidir?
- |A| + |B| + |C|
- |A| + |B| + |C| − |A ∩ B ∩ C|
* |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|
- |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C|
- |A ∩ B ∩ C| − |A| − |B| − |C|
> Üçlü kesişim çıkarma sırasında üç kez çıkarıldığı için bir kez geri eklenir.

? coktan
1 ile 100 arasında (dahil) 2 veya 3 e bölünen kaç sayı vardır?
- 83
* 67
- 50
- 33
- 16
> 50 + 33 − 16 = 67 (6 ya bölünenler iki kez sayılmıştır).

? coktan
|A| = n ise A dan A ya kaç farklı bağıntı (A × A nın alt kümesi) tanımlanabilir?
- n²
- 2ⁿ
* 2^(n²)
- n!
- nⁿ
> |A × A| = n² olduğundan alt küme sayısı 2^(n²).

? coktan
A ⊕ B (simetrik fark) aşağıdakilerden hangisine eşittir?
- A ∩ B
* (A − B) ∪ (B − A)
- (A ∪ B) ∩ (A ∩ B)
- A' ∩ B'
- A − B
> İki kümeden yalnızca birinde bulunan elemanlar; (A ∪ B) − (A ∩ B) olarak da yazılır.

? coktan
Hangi küme sayılamaz (sayılabilir sonsuz değil) bir kümedir?
- Doğal sayılar
- Tam sayılar
- Rasyonel sayılar
* [0, 1] aralığındaki gerçel sayılar
- Sonlu bit dizilerinin kümesi
> Cantor un köşegen yöntemiyle [0, 1] in sayılamaz olduğu gösterilir.

? dy
Sonlu bir A kümesi için |P(A)| > |A| dır; Cantor teoremine göre bu sonsuz kümeler için de geçerlidir.
= doğru
> Hiçbir A → P(A) fonksiyonu örten olamaz.

? dy
A ∪ B = A ∪ C ise B = C dir.
= yanlış
> Karşı örnek: A = {1, 2}, B = {1}, C = {2}: A ∪ B = A ∪ C = {1, 2} ama B ≠ C.

? klasik
Bir sınıftaki 40 öğrenciden 25 i Python, 18 i Java, 12 si C bilmektedir. 9 öğrenci Python ve Java, 6 öğrenci Python ve C, 5 öğrenci Java ve C, 3 öğrenci üçünü de bilmektedir. Hiçbir dili bilmeyen kaç öğrenci vardır?
= |P ∪ J ∪ C| = 25 + 18 + 12 − 9 − 6 − 5 + 3 = 38. Hiçbir dili bilmeyen: 40 − 38 = 2. Puanlama: doğru formül (4), doğru hesap (4), sonuç (2).
> Venn şeması ile her bölgenin eleman sayısı bulunarak da aynı sonuca ulaşılır.
