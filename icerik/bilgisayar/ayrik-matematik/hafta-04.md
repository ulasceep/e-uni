# 4. Hafta: Kümeler ve Küme İşlemleri

## kolay

? coktan
A = {1, 2, 3} kümesinin kuvvet kümesinin eleman sayısı kaçtır?
- 3
- 6
* 8
- 9
- 4
> |P(A)| = 2³ = 8.

? coktan
A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7} ise A ∩ B nedir?
- {1, 2, 3}
* {4, 5}
- {1, 2, 3, 4, 5, 6, 7}
- {6, 7}
- ∅
> Her iki kümede de bulunan elemanlar 4 ve 5'tir.

? coktan
A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7} ise A − B nedir?
* {1, 2, 3}
- {6, 7}
- {4, 5}
- {1, 2, 3, 6, 7}
- {1, 2, 3, 4, 5}
> A'da olup B'de olmayanlar.

? coktan
|A| = 3 ve |B| = 4 ise |A × B| kaçtır?
- 7
* 12
- 81
- 64
- 1
> |A × B| = |A| · |B|.

? coktan
|∅| ve |{∅}| değerleri sırasıyla nedir?
* 0 ve 1
- 0 ve 0
- 1 ve 1
- 1 ve 0
- Tanımsız ve 1
> {∅}, elemanı boş küme olan bir elemanlı kümedir.

? coktan
De Morgan kuralına göre (A ∪ B)' neye eşittir?
- A' ∪ B'
* A' ∩ B'
- A ∩ B
- A − B
- (A ∩ B)'
> Birleşimin tümleyeni, tümleyenlerin kesişimidir.

? dy
{1, 2, 3} = {3, 2, 1, 1} eşitliği doğrudur.
= doğru
> Kümede sıra ve tekrar önemsizdir.

? dy
Boş küme her kümenin alt kümesidir.
= doğru
> ∀x (x ∈ ∅ → x ∈ A) boş yere doğrudur.

? klasik
U = {1, 2, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7} için A ∪ B, A ∩ B, A − B, B − A, A △ B ve A' kümelerini yazınız.
= A ∪ B = {1, 2, 3, 4, 5, 6, 7}; A ∩ B = {4, 5}; A − B = {1, 2, 3}; B − A = {6, 7}; A △ B = {1, 2, 3, 6, 7}; A' = {6, 7, 8, 9, 10}. Puanlama: her küme yaklaşık 1,5 puan.
> A △ B = (A ∪ B) − (A ∩ B) olarak da hesaplanabilir.

? klasik
A = {a, b, c} kümesinin kuvvet kümesini yazınız ve eleman sayısını genel formülle doğrulayınız.
= P(A) = {∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}}. |P(A)| = 2³ = 8. Puanlama: elemanlar 7, formül 3.
> Her eleman bir alt kümede ya vardır ya yoktur: 2 · 2 · 2 seçenek.

? klasik
A = {1, 2} ve B = {x, y, z} için A × B ve B × A kümelerini yazınız. A × B = B × A midir? Açıklayınız.
= A × B = {(1,x), (1,y), (1,z), (2,x), (2,y), (2,z)}; B × A = {(x,1), (y,1), (z,1), (x,2), (y,2), (z,2)}. Eşit değildir; çünkü sıralı ikililerde (1, x) ≠ (x, 1). Her ikisinin eleman sayısı 6'dır. Puanlama: A × B 4, B × A 4, açıklama 2.
> Kartezyen çarpım değişmeli değildir.

? klasik
A = {1, {2}, {1, 2}} kümesi için aşağıdakilerin doğru mu yanlış mı olduğunu belirtiniz: (a) 1 ∈ A (b) 2 ∈ A (c) {2} ∈ A (d) {1} ⊆ A (e) {2} ⊆ A (f) |A| = 3.
= (a) Doğru. (b) Yanlış; 2, A'nın elemanı değildir ({2} elemandır). (c) Doğru. (d) Doğru; 1 ∈ A. (e) Yanlış; {2} ⊆ A için 2 ∈ A gerekirdi. (f) Doğru; elemanlar 1, {2}, {1, 2}. Puanlama: her şık yaklaşık 1,7.
> ∈ eleman ilişkisi, ⊆ alt küme ilişkisidir.

? klasik
40 kişilik bir sınıfta 25 öğrenci Python, 18 öğrenci C biliyor; 7 öğrenci ikisini de biliyor. (a) En az birini bilen, (b) yalnızca Python bilen, (c) hiçbirini bilmeyen kaç öğrenci vardır?
= (a) |P ∪ C| = 25 + 18 − 7 = 36. (b) 25 − 7 = 18. (c) 40 − 36 = 4. Puanlama: (a) 4, (b) 3, (c) 3.
> İki küme için içerme-dışlama: ortak kısım iki kez sayıldığından bir kez çıkarılır.

? klasik
U = {1, 2, 3, 4, 5} evreninde kümeleri bit dizisiyle gösteriniz: A = {1, 3, 4}, B = {2, 3, 5}. Bit işlemleriyle A ∪ B, A ∩ B ve A' kümelerini bulunuz.
= A = 10110, B = 01101. A ∪ B = A OR B = 11111 = {1, 2, 3, 4, 5}. A ∩ B = A AND B = 00100 = {3}. A' = NOT A = 01001 = {2, 5}. Puanlama: gösterim 2, her işlem yaklaşık 2,7.
> Bilgisayarda küçük evrenli kümeler bu şekilde çok hızlı işlenir.

## orta

? coktan
1'den 100'e kadar (dâhil) 2 veya 3'e bölünen kaç sayı vardır?
- 83
* 67
- 50
- 66
- 33
> 50 + 33 − 16 = 67.

? coktan
A − B kümesi aşağıdakilerden hangisine eşittir?
- A ∪ B'
* A ∩ B'
- A' ∩ B
- (A ∩ B)'
- B − A
> x ∈ A ∧ x ∉ B.

? coktan
A ∪ (A ∩ B) neye eşittir?
* A
- B
- A ∩ B
- A ∪ B
- ∅
> Yutma kuralı.

? coktan
P(∅) kümesi nedir?
- ∅
* {∅}
- {∅, {∅}}
- Tanımsız
- {0}
> Boş kümenin tek alt kümesi kendisidir; 2⁰ = 1 eleman.

? coktan
|A| = 10, |B| = 15, |A ∪ B| = 20 ise |A ∩ B| kaçtır?
- 0
* 5
- 10
- 25
- 15
> 20 = 10 + 15 − |A ∩ B|.

? coktan
A ⊆ B ise aşağıdakilerden hangisi her zaman doğrudur?
- A ∪ B = A
* A ∩ B = A
- B − A = ∅
- A' ⊆ B'
- A = B
> A'nın tüm elemanları B'dedir; ortak kısım A'nın kendisidir. (Ayrıca A ∪ B = B ve B' ⊆ A'.)

? dy
Her A, B kümesi için A × B = B × A'dır.
= yanlış
> A = {1}, B = {2} için (1, 2) ≠ (2, 1).

? dy
A △ B = (A ∪ B) − (A ∩ B) eşitliği her zaman doğrudur.
= doğru
> Simetrik fark, kümelerden yalnızca birinde olan elemanlardır.

? klasik
De Morgan kuralı (A ∩ B)' = A' ∪ B' özdeşliğini eleman ispatıyla kanıtlayınız.
= x ∈ (A ∩ B)' ⇔ x ∉ A ∩ B ⇔ ¬(x ∈ A ∧ x ∈ B) ⇔ (x ∉ A) ∨ (x ∉ B) (mantıkta De Morgan) ⇔ x ∈ A' ∨ x ∈ B' ⇔ x ∈ A' ∪ B'. Her adım iki yönlü olduğundan iki küme eşittir. ∎ Puanlama: tanımlar 4, mantık adımı 4, sonuç 2.
> Küme özdeşlikleri mantık eşdeğerliklerinden türetilir.

? klasik
A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) özdeşliğini üyelik tablosuyla doğrulayınız.
= A, B, C için 8 satır: (A,B,C) = 000: 0, 0 | 001: 0, 0 | 010: 0, 0 | 011: 0, 0 | 100: B ∪ C = 0 ⇒ 0; A∩B=0, A∩C=0 ⇒ 0 | 101: 1; A∩C=1 ⇒ 1 | 110: 1; A∩B=1 ⇒ 1 | 111: 1; 1. Her satırda iki taraf aynı değeri aldığından özdeşlik doğrudur. Puanlama: tablo kurulumu 4, satırlar 4, sonuç 2.
> Üyelik tablosu, doğruluk tablosunun küme karşılığıdır.

? klasik
1'den 100'e kadar (dâhil) tam sayılardan kaç tanesi 2, 3 veya 5'ten en az birine bölünür? Kaç tanesi hiçbirine bölünmez?
= |A₂| = 50, |A₃| = 33, |A₅| = 20, |A₆| = 16, |A₁₀| = 10, |A₁₅| = 6, |A₃₀| = 3. |A₂ ∪ A₃ ∪ A₅| = 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74. Hiçbirine bölünmeyen: 100 − 74 = 26. Puanlama: tekli sayılar 3, ikili 3, üçlü 2, sonuç 2.
> ⌊100/k⌋ ile k'ya bölünenler sayılır.

? klasik
Özdeşlikleri kullanarak (A ∩ B) ∪ (A ∩ B') = A olduğunu gösteriniz; her adımın adını yazınız.
= (A ∩ B) ∪ (A ∩ B') = A ∩ (B ∪ B') (dağılma) = A ∩ U (tümleme) = A (etkisiz eleman). ∎ Puanlama: her adım 3, sonuç 1.
> Mantıktaki (p ∧ q) ∨ (p ∧ ¬q) ≡ p ile aynıdır.

? klasik
A ⊆ B ise A ∪ B = B olduğunu ispatlayınız.
= (⊇) B ⊆ A ∪ B tanım gereği. (⊆) x ∈ A ∪ B ⇒ x ∈ A veya x ∈ B. x ∈ A ise A ⊆ B'den x ∈ B. Her iki durumda x ∈ B. Dolayısıyla A ∪ B = B. ∎ Puanlama: iki yön 4+4, sonuç 2.
> Küme eşitliği iki yönlü alt küme ispatıyla gösterilir.

? klasik
1'den 1000'e kadar (dâhil) 3 veya 5'e bölünen sayıların sayısını bulunuz.
= ⌊1000/3⌋ = 333, ⌊1000/5⌋ = 200, ⌊1000/15⌋ = 66. 333 + 200 − 66 = 467. Puanlama: tekli sayılar 4, kesişim 4, sonuç 2.
> 3 ve 5'e birlikte bölünmek 15'e bölünmektir.

? klasik
Python'da A = {1, 2, 3, 4} ve B = {3, 4, 5} için A | B, A & B, A - B ve A ^ B ifadelerinin sonuçlarını yazınız; her işlemin küme karşılığını belirtiniz.
= A | B = {1, 2, 3, 4, 5} (birleşim); A & B = {3, 4} (kesişim); A - B = {1, 2} (fark); A ^ B = {1, 2, 5} (simetrik fark). Puanlama: her işlem 2,5.
> SQL'de karşılıkları UNION, INTERSECT, EXCEPT'tir.

## zor

? coktan
1'den 1000'e kadar (dâhil) 2, 3 veya 5'ten en az birine bölünen kaç sayı vardır?
- 700
- 750
* 734
- 766
- 733
> 500 + 333 + 200 − 166 − 100 − 66 + 33 = 734.

? coktan
|A| = 5 ise A'nın en az 1 elemanlı kaç alt kümesi vardır?
- 32
* 31
- 25
- 30
- 16
> 2⁵ − 1 (boş küme hariç).

? coktan
|A| = 4 ise P(A) × P(A) kümesinin eleman sayısı kaçtır?
- 16
- 64
* 256
- 32
- 8
> |P(A)| = 16 ⇒ 16 · 16 = 256.

? coktan
Hangi özdeşlik YANLIŞTIR?
- A − (B ∪ C) = (A − B) ∩ (A − C)
- A − (B ∩ C) = (A − B) ∪ (A − C)
* A − (B − C) = (A − B) − C
- (A')' = A
- A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)
> A = B = C = {1}: A − (B − C) = {1}, (A − B) − C = ∅.

? coktan
Bir ankette 100 kişiden 60'ı çay, 50'si kahve, 30'u meyve suyu içiyor; 20'si çay ve kahve, 15'i çay ve meyve suyu, 10'u kahve ve meyve suyu, 5'i üçünü de içiyor. Hiçbirini içmeyen kaç kişidir?
* 0
- 20
- 10
- 5
- 15
> |Ç ∪ K ∪ M| = 60 + 50 + 30 − 20 − 15 − 10 + 5 = 100 ⇒ hiçbirini içmeyen 0.

? coktan
{x ∈ ℤ | x² < 10} kümesinin eleman sayısı kaçtır?
- 3
- 6
* 7
- 4
- 10
> x ∈ {−3, −2, −1, 0, 1, 2, 3}.

? dy
P(A ∪ B) = P(A) ∪ P(B) eşitliği her A, B için doğrudur.
= yanlış
> A = {1}, B = {2}: {1, 2} ∈ P(A ∪ B) ama P(A) ∪ P(B)'de yok. (P(A ∩ B) = P(A) ∩ P(B) ise doğrudur.)

? klasik
Bir ankette 100 kişiden 60'ı çay, 50'si kahve, 30'u meyve suyu içiyor; 20'si çay ve kahve, 15'i çay ve meyve suyu, 10'u kahve ve meyve suyu içiyor; 5'i üçünü de içiyor. (a) En az birini içen kaç kişidir? (b) Yalnızca çay içen kaç kişidir? (c) Tam olarak iki içecek içen kaç kişidir?
= (a) 60 + 50 + 30 − 20 − 15 − 10 + 5 = 100. (b) Yalnız çay = 60 − 20 − 15 + 5 = 30. (c) Yalnız Ç∩K: 20 − 5 = 15; yalnız Ç∩M: 15 − 5 = 10; yalnız K∩M: 10 − 5 = 5; toplam 30. Puanlama: (a) 4, (b) 3, (c) 3.
> Venn şemasını içten dışa (önce üçlü kesişim) doldurmak hatayı önler.

? klasik
A − (B ∪ C) = (A − B) ∩ (A − C) özdeşliğini bilinen özdeşliklerle ispatlayınız.
= A − (B ∪ C) = A ∩ (B ∪ C)' (fark tanımı) = A ∩ (B' ∩ C') (De Morgan) = (A ∩ A) ∩ (B' ∩ C') (A ∩ A = A) = (A ∩ B') ∩ (A ∩ C') (değişme, birleşme) = (A − B) ∩ (A − C) (fark tanımı). ∎ Puanlama: her adım 2.
> A ∩ A = A (sabit kuvvet) kuralı A'yı iki kez kullanmayı sağlar.

? klasik
A − (B − C) = (A − B) − C özdeşliğinin genelde yanlış olduğunu karşı örnekle gösteriniz; A − (B − C)'nin doğru açılımını yazınız.
= A = B = C = {1}: B − C = ∅ ⇒ A − (B − C) = {1}; A − B = ∅ ⇒ (A − B) − C = ∅. {1} ≠ ∅. Doğru açılım: A − (B − C) = A ∩ (B ∩ C')' = A ∩ (B' ∪ C) = (A − B) ∪ (A ∩ C). Puanlama: karşı örnek 5, açılım 5.
> Küme farkı birleşme özelliğine sahip değildir.

? klasik
P(A ∩ B) = P(A) ∩ P(B) olduğunu ispatlayınız; P(A ∪ B) = P(A) ∪ P(B) eşitliğinin neden genelde yanlış olduğunu gösteriniz.
= X ∈ P(A ∩ B) ⇔ X ⊆ A ∩ B ⇔ X ⊆ A ∧ X ⊆ B ⇔ X ∈ P(A) ∧ X ∈ P(B) ⇔ X ∈ P(A) ∩ P(B). ∎ Birleşim için: A = {1}, B = {2}. {1, 2} ∈ P(A ∪ B), ama {1, 2} ne A'nın ne B'nin alt kümesidir. Yalnızca P(A) ∪ P(B) ⊆ P(A ∪ B) doğrudur. Puanlama: ispat 6, karşı örnek 4.
> Ortadaki adım: X ⊆ A ∩ B ⇔ X'in her elemanı hem A'da hem B'de.

? klasik
1'den 500'e kadar (dâhil) 3'e veya 7'ye bölünen ama 21'e bölünmeyen kaç sayı vardır?
= |A₃| = 166, |A₇| = 71, |A₂₁| = 23. 3 veya 7'ye bölünen: 166 + 71 − 23 = 214. Bunlardan 21'e bölünenler (23 tane) çıkarılır: 214 − 23 = 191. (Bu, 3 ve 7'den yalnızca birine bölünenler = A₃ △ A₇.) Puanlama: tekli 3, birleşim 3, sonuç 4.
> |A △ B| = |A| + |B| − 2|A ∩ B| = 166 + 71 − 46 = 191.

? klasik
|A| = m ve |B| = n olan sonlu A ve B kümeleri için |P(A × B)| ifadesini bulunuz. A = {0, 1}, B = {a, b, c} için sayısal değeri hesaplayınız.
= |A × B| = m · n ⇒ |P(A × B)| = 2^(mn). m = 2, n = 3 ⇒ 2⁶ = 64. Puanlama: genel formül 6, sayısal değer 4.
> A × B'nin her alt kümesi A'dan B'ye bir bağıntıdır; dolayısıyla 64 farklı bağıntı vardır (11. hafta).

? klasik
Üç küme için içerme-dışlama formülünü yazınız ve neden üçlü kesişimin geri eklendiğini, A ∩ B ∩ C'deki bir elemanın kaç kez sayıldığını takip ederek açıklayınız.
= |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. Üç kümede de bulunan bir x: tekli terimlerde 3 kez eklenir, ikili kesişimlerde 3 kez çıkarılır (toplam 0), üçlü kesişimde 1 kez eklenir ⇒ toplam 1. Yalnızca iki kümedeki bir eleman: 2 − 1 = 1; yalnız bir kümede: 1. Her eleman tam bir kez sayılır. Puanlama: formül 4, üçlü eleman 4, diğerleri 2.
> Genel formül: işaretler +, −, +, … şeklinde değişir.
