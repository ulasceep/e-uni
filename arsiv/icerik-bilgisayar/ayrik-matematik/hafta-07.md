# 7. Hafta: Vize Tekrarı

## kolay

? coktan
p yanlış, q doğru ise p → q nun değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- q ya bağlı
- p ye bağlı
> Hipotez yanlışsa koşullu önerme doğrudur.

? coktan
¬∃x P(x) ifadesi neye denktir?
- ∃x ¬P(x)
* ∀x ¬P(x)
- ∀x P(x)
- ¬∀x P(x)
- ∃x P(x)
> Niceleyiciler için De Morgan kuralı.

? coktan
A = {1, 2, 3, 4} ve B = {3, 4, 5} için |A ∪ B| kaçtır?
- 7
* 5
- 2
- 4
- 3
> {1, 2, 3, 4, 5}.

? coktan
f(x) = x² − 1 için f(f(2)) kaçtır?
- 3
* 8
- 9
- 15
- 24
> f(2) = 3, f(3) = 8.

? coktan
"Bazı kuşlar uçamaz" önermesinin olumsuzu hangisidir?
- Bazı kuşlar uçar
* Bütün kuşlar uçar
- Hiçbir kuş uçmaz
- Bütün kuşlar uçamaz
- Kuş olmayanlar uçar
> ¬∃x (K(x) ∧ ¬U(x)) ≡ ∀x (K(x) → U(x)).

? dy
Her totolojinin olumsuzu bir çelişkidir.
= doğru
> Her zaman doğru olanın olumsuzu her zaman yanlıştır.

? dy
A ⊆ B ve B ⊆ A ise A = B dir.
= doğru
> Küme eşitliği iki yönlü kapsama ile tanımlanır.

? klasik
"Bir tam sayı 6 ya bölünüyorsa 3 e de bölünür" önermesini doğrudan ispatlayınız. Devriğinin doğru olup olmadığını belirtiniz.
= İspat: n 6 ya bölünüyorsa n = 6k (k tam sayı). n = 3(2k) ve 2k tam sayı olduğundan n 3 e bölünür. Devrik: "3 e bölünüyorsa 6 ya bölünür" yanlıştır; karşı örnek n = 3. Puanlama: doğrudan ispat (6), devriğin karşı örnekle çürütülmesi (4).
> Bir önermenin doğruluğu devriğinin doğruluğunu garanti etmez.

## orta

? coktan
(p → q) ∧ ¬q ifadesinden ne çıkar?
- p
* ¬p
- q
- p ∨ q
- Hiçbir şey
> Modus tollens.

? coktan
|A| = 5 ise A nın 2 elemanlı alt küme sayısı kaçtır?
- 5
* 10
- 20
- 25
- 32
> C(5, 2) = 10.

? coktan
f: {1, 2, 3} → {a, b, c}, f = {(1, b), (2, c), (3, a)} ise f⁻¹(a) nedir?
- 1
- 2
* 3
- b
- Tanımsız
> f(3) = a olduğundan f⁻¹(a) = 3.

? coktan
Tanım kümesi gerçel sayılar olmak üzere ∀x ∃y (y > x) ifadesinin doğruluk değeri nedir?
* Doğru
- Yanlış
- Belirsiz
- x e bağlı
- y ye bağlı
> Her x için y = x + 1 seçilir.

? coktan
(A ∩ B)' ∩ A ifadesi neye eşittir?
* A − B
- B − A
- A ∩ B
- A'
- ∅
> (A' ∪ B') ∩ A = (A' ∩ A) ∪ (B' ∩ A) = ∅ ∪ (A − B).

? dy
p → q ile ¬p → ¬q denktir.
= yanlış
> ¬p → ¬q, p → q nun tersidir (inverse); devrikle denktir, orijinalle denk değildir.

? dy
f: ℝ → ℝ, f(x) = eˣ fonksiyonu örtendir.
= yanlış
> eˣ > 0 olduğundan negatif sayılar ve 0 görüntü kümesinde değildir.

? klasik
p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) denkliğini doğruluk tablosuyla gösteriniz (8 satır).
= p q r | q∨r | p∧(q∨r) | p∧q | p∧r | (p∧q)∨(p∧r): DDD | D | D | D | D | D; DDY | D | D | D | Y | D; DYD | D | D | Y | D | D; DYY | Y | Y | Y | Y | Y; YDD | D | Y | Y | Y | Y; YDY | D | Y | Y | Y | Y; YYD | D | Y | Y | Y | Y; YYY | Y | Y | Y | Y | Y. İki sütun tüm satırlarda aynıdır. Puanlama: her doğru satır 1 puan, sonuç 2 puan.
> ∧ nin ∨ üzerine dağılma kuralıdır.

## zor

? coktan
Aşağıdakilerden hangisi geçerli bir çıkarım DEĞİLDİR?
- ∀x (P(x) → Q(x)), P(a) ⊢ Q(a)
- ∀x (P(x) → Q(x)), ¬Q(a) ⊢ ¬P(a)
* ∀x (P(x) → Q(x)), Q(a) ⊢ P(a)
- ∀x P(x) ⊢ P(a)
- P(a) ⊢ ∃x P(x)
> Sonucu onaylama safsatasının yüklem mantığındaki halidir.

? coktan
|A| = 3 ise A dan kendisine kaç bijektif fonksiyon vardır?
- 3
* 6
- 9
- 27
- 8
> 3! = 6 permütasyon.

? coktan
Hangisi her A, B kümesi için doğrudur?
- P(A ∪ B) = P(A) ∪ P(B)
* P(A ∩ B) = P(A) ∩ P(B)
- P(A − B) = P(A) − P(B)
- |P(A ∪ B)| = |P(A)| + |P(B)|
- P(A) ⊆ A
> Bir küme A ∩ B nin alt kümesidir ⇔ hem A nın hem B nin alt kümesidir. Birleşim için eşitlik genelde sağlanmaz.

? coktan
"n² + 1 tek ise n çifttir" önermesinin karşıt tersi hangisidir ve hangi yöntemle kolayca ispatlanır?
- n çift ise n² + 1 tek tir; doğrudan
* n tek ise n² + 1 çifttir; doğrudan (n = 2k + 1 ⇒ n² + 1 = 4k² + 4k + 2)
- n² + 1 çift ise n tek tir; olmayana ergi
- n tek ise n² + 1 tek tir; karşı örnek
- Önerme yanlıştır
> Karşıt ters ile ispat burada en doğal yöntemdir.

? coktan
f: ℝ → ℝ, f(x) = |x| ve g(x) = x − 3 için (f ∘ g)(x) = 2 denkleminin çözümleri nedir?
- 5
* 1 ve 5
- −1 ve 5
- 2 ve −2
- 3
> |x − 3| = 2 ⇒ x = 5 veya x = 1.

? dy
∃x ∀y P(x, y) doğruysa ∀y ∃x P(x, y) de doğrudur.
= doğru
> Tüm y ler için çalışan tek bir x, her y için ayrı ayrı bir x seçimi olarak kullanılabilir.

? dy
Her fonksiyonun bir tersi vardır.
= yanlış
> Yalnızca bijektif fonksiyonların (değer kümesi üzerinde) tersi fonksiyondur.

? klasik
Tek bir n tam sayısı için n² − 1 in 8 e bölündüğünü ispatlayınız.
= n tek ⇒ n = 2k + 1. n² − 1 = 4k² + 4k = 4k(k + 1). k ve k + 1 ardışık tam sayılar olduğundan biri çifttir; k(k + 1) = 2m. Dolayısıyla n² − 1 = 4 · 2m = 8m, 8 e bölünür. Puanlama: tek sayının yazılması (2), çarpanlara ayırma (3), ardışık sayılardan birinin çift olması (3), sonuç (2).
> Örnekler: 3² − 1 = 8, 5² − 1 = 24, 7² − 1 = 48.
