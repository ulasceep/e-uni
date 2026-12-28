# 12. Hafta: Liste Üreteçleri ve İç İçe Listeler

## kolay

? coktan
`print([x * x for x in range(1, 6)])` çıktısı nedir?
- [1, 2, 3, 4, 5]
- [0, 1, 4, 9, 16]
- [2, 4, 6, 8, 10]
* [1, 4, 9, 16, 25]
- 55
> Her x için x * x hesaplanır.

? coktan
`print([x for x in range(10) if x % 3 == 0])` çıktısı nedir?
- [3, 6, 9]
- [0, 3, 6, 9, 12]
- [1, 4, 7]
- [3, 6]
* [0, 3, 6, 9]
> 0'dan 9'a kadar 3'e tam bölünenler.

? coktan
`m = [[1, 2, 3], [4, 5, 6]]` için `m[1][0]` nedir?
* 4
- 1
- 2
- 5
- [4, 5, 6]
> 1. satır [4, 5, 6], 0. sütun 4.

? coktan
`m = [[1, 2, 3], [4, 5, 6]]` için `len(m)` ve `len(m[0])` nedir?
- 6 ve 3
* 2 ve 3
- 3 ve 2
- 2 ve 2
- 6 ve 6
> 2 satır, her satırda 3 eleman.

? coktan
`print([c.upper() for c in "abc"])` çıktısı nedir?
- "ABC"
- ['abc']
* ['A', 'B', 'C']
- ['ABC']
- ('A', 'B', 'C')
> Liste üreteci her karakter için büyük harfini listeye koyar.

? coktan
`print(list(zip([1, 2, 3], "abc")))` çıktısı nedir?
- [1, 2, 3, 'a', 'b', 'c']
- [[1, 'a'], [2, 'b'], [3, 'c']]
- {1: 'a', 2: 'b', 3: 'c'}
* [(1, 'a'), (2, 'b'), (3, 'c')]
- ['1a', '2b', '3c']
> zip eş elemanlardan demetler oluşturur.

? dy
Liste üreteçleri, aynı işi yapan for döngüsü + append yapısının daha kısa yazılmış hâlidir.
= doğru
> [ifade for x in dizi if koşul] biçimindedir.

? dy
`m[i][j]` ifadesinde i sütun, j satır numarasıdır.
= yanlış
> İlk indis satır, ikinci indis sütundur.

? klasik
1'den 20'ye kadar çift sayıların karelerinden oluşan listeyi (a) for döngüsü ve append ile, (b) liste üreteciyle oluşturunuz.
= (a)
```python
L = []
for x in range(1, 21):
    if x % 2 == 0:
        L.append(x * x)
```
(b) `L = [x * x for x in range(1, 21) if x % 2 == 0]`. Sonuç: [4, 16, 36, …, 400]. Puanlama: (a) 4, (b) 4, sonuç 2.
> Filtreleme koşulu üretecin sonuna yazılır.

? klasik
Bir cümledeki kelimelerin uzunluklarından oluşan listeyi liste üreteciyle oluşturunuz. "bir iki uc" için sonucu veriniz.
=
```python
[len(k) for k in cumle.split()]
```
→ [3, 3, 2]. Puanlama: split 3, üreteç 5, sonuç 2.
> Üreteçler herhangi bir dizi (liste, string, range) üzerinde çalışır.

? klasik
3×3'lük bir matrisi kullanıcıdan satır satır (her satır boşlukla ayrılmış üç sayı) okuyup tablo biçiminde yazdıran programı yazınız.
=
```python
m = [list(map(int, input().split())) for _ in range(3)]
for satir in m:
    print(" ".join(f"{x:4d}" for x in satir))
```
Puanlama: okuma (üreteç + map) 5, yazdırma 5.
> Her satır ayrı bir liste olarak okunur.

? klasik
`m = [[1, 2, 3], [4, 5, 6]]` matrisinin satır toplamlarını ve sütun toplamlarını liste üreteçleriyle bulunuz.
= Satır: [sum(r) for r in m] → [6, 15]. Sütun: [sum(r[j] for r in m) for j in range(3)] → [5, 7, 9] (veya [sum(c) for c in zip(*m)]). Puanlama: satır 4, sütun 4, sonuçlar 2.
> zip(*m) sütunları demet olarak verir.

? klasik
3×3 birim matrisi liste üreteciyle oluşturup yazdırınız.
=
```python
I = [[1 if i == j else 0 for j in range(3)] for i in range(3)]
```
→ [[1, 0, 0], [0, 1, 0], [0, 0, 1]]. Puanlama: iç içe üreteç 5, koşul ifadesi 3, sonuç 2.
> Değer seçimi (if-else) üretecin başında yazılır.

? klasik
İki listenin karşılık gelen elemanlarını çarpıp yeni liste oluşturan kodu zip ve liste üreteciyle yazınız. [1, 2, 3] ve [4, 5, 6] için sonucu ve bu listelerin skaler çarpımını veriniz.
=
```python
[a * b for a, b in zip(x, y)]
```
→ [4, 10, 18]; skaler çarpım sum(...) → 32. Puanlama: zip 4, üreteç 3, sonuçlar 3.
> zip en kısa liste bitince durur.

## orta

? coktan
`print([x if x > 0 else 0 for x in [3, -1, 4, -5]])` çıktısı nedir?
- [3, 4]
- [0, -1, 0, -5]
- [3, -1, 4, -5]
- SyntaxError
* [3, 0, 4, 0]
> Koşul ifadesi her eleman için bir değer seçer.

? coktan
`bad = [[0] * 3] * 2; bad[0][0] = 1; print(bad)` çıktısı nedir?
* [[1, 0, 0], [1, 0, 0]]
- [[1, 0, 0], [0, 0, 0]]
- [[1, 1, 1], [0, 0, 0]]
- [[0, 0, 0], [0, 0, 0]]
- IndexError
> Dış liste aynı iç listeye iki başvuru içerir.

? coktan
`b = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]` için `sum(b[i][i] for i in range(3))` kaçtır?
- 6
* 15
- 45
- 12
- 24
> 1 + 5 + 9.

? coktan
`[[1, 2], [3, 4]] × [[5, 6], [7, 8]]` matris çarpımının sonucu nedir?
- [[5, 12], [21, 32]]
- [[6, 8], [10, 12]]
* [[19, 22], [43, 50]]
- [[19, 43], [22, 50]]
- [[23, 34], [31, 46]]
> C[0][0] = 1·5 + 2·7 = 19 vb.

? coktan
`print([(i, j) for i in range(2) for j in range(2)])` çıktısı nedir?
- [(0, 0), (1, 1)]
- [(0, 0), (1, 0), (0, 1), (1, 1)]
- [[0, 0], [1, 1]]
* [(0, 0), (0, 1), (1, 0), (1, 1)]
- [(0, 1), (1, 0)]
> İki for iç içe döngü gibidir; önce dış (i) yazılır.

? coktan
`m = [[1, 2, 3], [4, 5, 6]]` için `[list(r) for r in zip(*m)]` nedir?
- [[1, 2, 3], [4, 5, 6]]
- [[1, 2], [3, 4], [5, 6]]
- [[4, 5, 6], [1, 2, 3]]
- [(1, 4), (2, 5), (3, 6)]
* [[1, 4], [2, 5], [3, 6]]
> zip(*m) matrisin devriğini verir.

? dy
`a = [[1, 2], [3, 4]]; c = a.copy(); c[0][0] = 99` sonrasında a[0][0] de 99 olur.
= doğru
> copy sığ kopyadır; iç listeler paylaşılır. copy.deepcopy gerekir.

? dy
`sum(x * x for x in range(4))` ifadesi önce bir liste oluşturur, sonra toplar.
= yanlış
> Köşeli parantez olmadığı için üreteç ifadesidir; elemanları tek tek üretir, liste oluşturmaz.

? klasik
İki matrisi çarpan kodu liste üreteciyle yazınız. A = [[1, 2, 3], [4, 5, 6]] ve B = [[7, 8], [9, 10], [11, 12]] için sonucu bulunuz.
=
```python
C = [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]
```
→ [[58, 64], [139, 154]] (ör. 1·7 + 2·9 + 3·11 = 58). Puanlama: üreteç yapısı 5, boyutlar 2, sonuç 3.
> A'nın sütun sayısı B'nin satır sayısına eşit olmalıdır.

? klasik
`[[0] * 3] * 2` ile `[[0] * 3 for _ in range(2)]` arasındaki farkı, [0][0] elemanına 1 atandıktan sonraki sonuçlarla açıklayınız.
= İlki aynı iç listeyi iki kez içerir (iki başvuru, tek nesne): atama sonrası [[1, 0, 0], [1, 0, 0]]. İkincisi her tur için yeni bir [0, 0, 0] oluşturur: [[1, 0, 0], [0, 0, 0]]. 2B liste oluştururken her zaman üreteç kullanılmalıdır. Puanlama: iki sonuç 3+3, açıklama 4.
> Sınavlarda ve gerçek kodda çok sık yapılan bir hatadır.

? klasik
3 öğrencinin 4 dersten notları [[70, 80, 90, 60], [50, 65, 75, 85], [100, 90, 80, 70]] matrisinde tutuluyor. Her öğrencinin ve her dersin ortalamasını liste üreteçleriyle bulunuz.
= Öğrenci: [sum(r) / len(r) for r in n] → [75.0, 68.75, 85.0]. Ders: [sum(c) / len(c) for c in zip(*n)] → [73.33, 78.33, 81.67, 71.67]. Puanlama: öğrenci 4, ders 4, sonuçlar 2.
> zip(*n) ders sütunlarını verir.

? klasik
Bir matrisin sihirli kare olup olmadığını (tüm satır, sütun ve iki köşegen toplamı eşit) kontrol eden fonksiyonu yazınız. [[2, 7, 6], [9, 5, 1], [4, 3, 8]] için sonucu veriniz.
=
```python
def sihirli(m):
    n = len(m)
    h = sum(m[0])
    return all(sum(r) == h for r in m) and all(sum(c) == h for c in zip(*m)) and sum(m[i][i] for i in range(n)) == h and sum(m[i][n - 1 - i] for i in range(n)) == h
```
Sonuç: True (hepsi 15). Puanlama: satırlar 2, sütunlar 3, köşegenler 3, sonuç 2.
> all, tüm elemanlar koşulu sağlıyorsa True döndürür.

? klasik
Bir matristeki en büyük elemanı ve konumunu (satır, sütun) bulan kodu yazınız. [[3, 8, 1, 9], [4, 2, 7, 6], [5, 0, 11, 2]] için sonucu veriniz.
=
```python
mx = max(max(r) for r in e)
konum = [(i, r.index(mx)) for i, r in enumerate(e) if mx in r][0]
```
→ 11, (2, 2). (Ya da iç içe döngüyle mx, mi, mj güncellenerek.) Puanlama: en büyük 4, konum 4, sonuç 2.
> enumerate satır indisini verir.

? klasik
Pascal üçgeninin ilk 5 satırını liste üreteciyle oluşturan kodu yazınız ve 5. satırı veriniz.
=
```python
p = [[1]]
for i in range(1, 5):
    p.append([1] + [p[-1][j - 1] + p[-1][j] for j in range(1, i)] + [1])
```
5. satır: [1, 4, 6, 4, 1]. Puanlama: başlangıç 2, üreteç 5, sonuç 3.
> Her eleman üstündeki iki elemanın toplamıdır.

## zor

? coktan
`print([x for r in [[1, 2], [3]] for x in r])` çıktısı nedir?
* [1, 2, 3]
- [[1, 2], [3]]
- [1, 2]
- [3, 1, 2]
- SyntaxError
> Önce dış for (r), sonra iç for (x): düzleştirme.

? coktan
`b = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]` için `[[b[2 - j][i] for j in range(3)] for i in range(3)]` sonucunun ilk satırı nedir?
- [1, 2, 3]
* [7, 4, 1]
- [3, 6, 9]
- [9, 8, 7]
- [1, 4, 7]
> Saat yönünde 90° döndürme.

? coktan
`print([i * j for i in range(1, 4) for j in range(1, 4) if i < j])` çıktısı nedir?
- [1, 2, 3, 2, 4, 6, 3, 6, 9]
- [2, 3, 4, 6]
* [2, 3, 6]
- [1, 4, 9]
- [6]
> (1,2)=2, (1,3)=3, (2,3)=6. {{neden: Koşulu sağlayan i ve j çiftlerini bulup çarp}}

? coktan
`g = (x * x for x in range(4))` için `type(g).__name__` ve `sum(g)` nedir?
- list 14
- tuple 14
- generator 30
* generator 14
- list 30
> Parantezli üreteç ifadesi bir generator nesnesidir; 0 + 1 + 4 + 9 = 14.

? coktan
`print({x % 3 for x in range(10)})` çıktısı nedir?
- [0, 1, 2, 0, 1, 2, 0, 1, 2, 0]
- {0: 0, 1: 1, 2: 2}
- (0, 1, 2)
- {3}
* {0, 1, 2}
> Küme üreteci tekrarları atar.

? coktan
`import copy; a = [[1, 2], [3, 4]]; d = copy.deepcopy(a); d[0][0] = 99; print(a[0][0])` çıktısı nedir?
* 1
- 99
- [1, 2]
- None
- Hata
> Derin kopya iç listeleri de kopyalar.

? dy
`[x for x in L if x > 0 else 0]` yazımı geçerli bir liste üretecidir.
= yanlış
> if-else ifadesi başta yazılmalıdır: [x if x > 0 else 0 for x in L]. Sondaki if yalnızca filtredir ve else alamaz.

? klasik
Kare bir matrisi saat yönünde 90° döndüren fonksiyonu (a) indislerle, (b) zip ve ters çevirme ile yazınız. [[1, 2, 3], [4, 5, 6], [7, 8, 9]] için sonucu veriniz.
= (a) `[[m[n - 1 - j][i] for j in range(n)] for i in range(n)]`. (b) [list(r)[::-1] for r in zip(*m)] (devrik + her satırı ters çevir). Sonuç: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]. Puanlama: (a) 4, (b) 4, sonuç 2.
> Devrik + satır tersi = saat yönünde döndürme.

? klasik
Bir sinema salonunun oturma düzeni 5×8'lik bir listeyle tutuluyor ('.' boş, 'X' dolu). Salonu doğru şekilde oluşturan kodu, boş koltuk sayısını sayan üreteci ve verilen sıra/koltuk boşsa rezerve eden (doluysa uyarı veren) fonksiyonu yazınız.
=
```python
salon = [["."] * 8 for _ in range(5)]
bos = sum(r.count(".") for r in salon)

def rezerve(s, k):
    if not (0 <= s < 5 and 0 <= k < 8):
        return "Geçersiz"
    if salon[s][k] == "X":
        return "Dolu"
    salon[s][k] = "X"
    return "Rezerve edildi"
```
Puanlama: doğru oluşturma (üreteç) 3, sayma 3, rezervasyon 4.
> [["."] * 8] * 5 yazılsaydı bir koltuk rezerve edilince tüm sıralarda aynı koltuk dolu görünürdü.

? klasik
Bir matrisin simetrik olup olmadığını (m == devriği) iki farklı yolla kontrol ediniz: (a) iç içe döngüyle yalnızca üst üçgeni karşılaştırarak, (b) zip ile.
= (a)
```python
def simetrik(m):
    n = len(m)
    for i in range(n):
        for j in range(i + 1, n):
            if m[i][j] != m[j][i]:
                return False
    return True
```
(b)
```python
def simetrik2(m):
    return [list(r) for r in zip(*m)] == m
```
Puanlama: (a) 5, (b) 3, karşılaştırma yorumu 2.
> (a) gereksiz karşılaştırmaları atlar ve uyumsuzlukta erken döner.

? klasik
5×5'lik mayın tarlasında (1 mayın, 0 boş) her boş hücrenin komşu mayın sayısını hesaplayan kodu sınır kontrolü yaparak yazınız.
=
```python
def komsu(t):
    n = len(t)
    return [[-1 if t[i][j] else sum(t[a][b] for a in range(max(0, i - 1), min(n, i + 2)) for b in range(max(0, j - 1), min(n, j + 2)) if (a, b) != (i, j)) for j in range(n)] for i in range(n)]
```
Puanlama: sınırlar (max/min) 4, komşu toplamı 4, mayın hücresi 2.
> range sınırlarını max/min ile kırpmak indis hatasını önler.

? klasik
Spiral sırayla (dıştan içe, saat yönünde) bir matrisi gezen fonksiyonu yazınız ve [[1, 2, 3], [4, 5, 6], [7, 8, 9]] için çıktıyı veriniz.
=
```python
def spiral(m):
    s = []
    while m:
        s += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return s
```
(İlk satırı al, kalan matrisi saat yönünün tersine döndür, tekrarla.) Çıktı: [1, 2, 3, 6, 9, 8, 7, 4, 5]. Puanlama: algoritma 6, çıktı 3, bitiş koşulu 1.
> Bu kısa çözüm orijinal matrisi tükettiği için gerekirse önce kopyası alınmalıdır.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
a = [[1, 2], [3, 4]]
b = a
c = a.copy()
c.append([5, 6])
c[0][0] = 9
print(a)
print(len(a), len(c))
```
= [[9, 2], [3, 4]] / 2 3. b = a aynı nesnedir. c sığ kopyadır: c.append dış listeyi değiştirir, a'yı etkilemez (uzunluk 2 kalır). Ama c[0] ile a[0] aynı iç listedir; c[0][0] = 9 a'ya da yansır. Puanlama: ilk satır 5, ikinci satır 3, açıklama 2.
> Sığ kopya: dış kap yeni, içerik ortak.

? klasik
Bir sınıfın not listesinden (sözlük listesi) liste üreteçleri kullanarak: (a) 50 ve üstü alanların adlarını, (b) not → harf ("G" geçti / "K" kaldı) sözlüğünü, (c) sınıf ortalamasını hesaplayınız. [{"ad": "Ali", "not": 70}, {"ad": "Can", "not": 40}, {"ad": "Ece", "not": 90}] için sonuçları veriniz.
= (a) `[o["ad"] for o in L if o["not"] >= 50]` → ['Ali', 'Ece']. (b) `{o["ad"]: "G" if o["not"] >= 50 else "K" for o in L}` → {'Ali': 'G', 'Can': 'K', 'Ece': 'G'}. (c) sum(o["not"] for o in L) / len(L) → 66.67. Puanlama: (a) 3, (b) 4, (c) 3.
> Sözlük listeleri tablo biçimindeki verileri temsil etmenin yaygın yoludur.

## kolay

? klasik
Aynı boyutlu iki matrisi (A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]) toplayan kodu (a) iç içe döngüyle, (b) liste üreteci ve zip ile yazınız; sonucu veriniz.
= (a)
```python
C = [[0] * 2 for _ in range(2)]
for i in range(2):
    for j in range(2):
        C[i][j] = A[i][j] + B[i][j]
```
(b) `C = [[a + b for a, b in zip(ra, rb)] for ra, rb in zip(A, B)]`. Sonuç: [[6, 8], [10, 12]]. Puanlama: (a) 4, (b) 4, sonuç 2.
> Toplama için matrislerin boyutları aynı olmalıdır.
