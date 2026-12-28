# 9. Hafta: Listeler

## kolay

? coktan
`L = [10, 20, 30, 40, 50]` için `L[-1]` nedir?
- 10
- 40
- IndexError
- -1
* 50
> Negatif indis sondan sayar; −1 son elemandır.

? coktan
`L = [10, 20, 30, 40, 50]` için `L[1:3]` nedir?
* [20, 30]
- [10, 20, 30]
- [20, 30, 40]
- [10, 20]
- 20
> Başlangıç dahil, bitiş dahil değil.

? coktan
Listenin sonuna eleman ekleyen metot hangisidir?
- add
* append
- push
- insert
- extend_one
> append(x) x'i sona ekler.

? coktan
`print(len([3, 1, 4, 1, 5]))` çıktısı nedir?
- 4
- 14
* 5
- 3
- 1
> Eleman sayısı 5'tir.

? coktan
`L = [10, 20, 30, 40, 50]` için `L[::-1]` nedir?
- [10, 20, 30, 40, 50]
- [50]
- [10, 30, 50]
* [50, 40, 30, 20, 10]
- []
> Adım −1 listeyi ters çevirir.

? coktan
`m = [5, 3, 8, 1, 9]` için `print(max(m), min(m), sum(m))` çıktısı nedir?
- 9 1 25
- 8 1 26
- 9 3 26
- 5 9 26
* 9 1 26
> 5 + 3 + 8 + 1 + 9 = 26. {{neden: sum çağrısı için listedeki tüm elemanları topla}}

? dy
Python listeleri farklı tipte elemanlar içerebilir.
= doğru
> [1, "iki", 3.0, True] geçerli bir listedir.

? dy
`L = [1, 2, 3]` için `L[5]` ifadesi None döndürür.
= yanlış
> Sınır dışı indis IndexError verir; dilimleme (L[5:]) ise boş liste döndürür.

? klasik
Kullanıcıdan 10 not alıp bir listeye ekleyen, ortalamayı ve ortalamanın üstündeki not sayısını bulan programı yazınız.
=
```python
notlar = []
for _ in range(10):
    notlar.append(int(input()))
ort = sum(notlar) / len(notlar)
ust = 0
for n in notlar:
    if n > ort:
        ust += 1
print(f"{ort:.2f} {ust}")
```
Puanlama: okuma ve append 3, ortalama 3, sayma 3, çıktı 1.
> Ortalamayı bilmeden "üstündekileri" sayamayız; değerler listede saklanır.

? klasik
Bir listedeki en büyük elemanı ve indisini (a) yerleşik fonksiyonlarla, (b) döngüyle bulan kodları yazınız. [5, 3, 8, 1, 9] için sonucu veriniz.
= (a)
```python
enb = max(m)
idx = m.index(enb)
```
(b)
```python
enb, idx = m[0], 0
for i in range(1, len(m)):
    if m[i] > enb:
        enb, idx = m[i], i
```
Sonuç: 9, indis 4. Puanlama: (a) 3, (b) 5, sonuç 2.
> Algoritmayı döngüyle yazabilmek sınavlarda istenir.

? klasik
`a = [1, 2, 3]` listesine sırasıyla a.append(4), a.insert(0, 0), a.remove(2), x = a.pop() işlemleri uygulanıyor. Her adımdan sonra listeyi ve x'i yazınız.
= [1, 2, 3, 4] → [0, 1, 2, 3, 4] → [0, 1, 3, 4] → x = 4, [0, 1, 3]. Puanlama: her adım 2, x 2. {{neden: Sona ekleme, başa yerleştirme, değer silme ve sondan çıkarma uygula}}
> pop elemanı listeden çıkarır ve döndürür.

? klasik
Bir listede verilen değerin kaç kez geçtiğini (a) count ile, (b) döngüyle bulan kodları yazınız. [4, 2, 7, 2, 9, 2] ve 2 için sonucu veriniz.
= (a) `L.count(2)`. (b)
```python
c = 0
for x in L:
    if x == 2:
        c += 1
```
Sonuç: 3. Puanlama: (a) 3, (b) 5, sonuç 2.
> Hazır metotları bilmek kodu kısaltır.

? klasik
Doğrusal arama yapan ara(L, x) fonksiyonunu yazınız: bulursa indisi, bulamazsa −1 döndürsün. En kötü durumda kaç karşılaştırma yaptığını belirtiniz.
=
```python
def ara(L, x):
    for i in range(len(L)):
        if L[i] == x:
            return i
    return -1
```
En kötü durumda n karşılaştırma. (L.index(x) bulamazsa ValueError verir.) Puanlama: fonksiyon 6, −1 2, en kötü durum 2.
> enumerate ile de yazılabilir: for i, v in enumerate(L).

? klasik
`L = [10, 20, 30, 40, 50]` için şu dilimlerin sonuçlarını yazınız: (a) L[:2] (b) L[3:] (c) L[1:-1] (d) L[::2] (e) L[5:]
= (a) [10, 20] (b) [40, 50] (c) [20, 30, 40] (d) [10, 30, 50] (e) []. Puanlama: her şık 2.
> Dilimleme sınırları aşsa bile hata vermez.

## orta

? coktan
`b = [3, 1, 2]; c = b.sort(); print(b, c)` çıktısı nedir?
* [1, 2, 3] None
- [1, 2, 3] [1, 2, 3]
- [3, 1, 2] [1, 2, 3]
- None None
- [3, 1, 2] None
> sort yerinde sıralar ve None döndürür.

? coktan
`e = [1, 2]; f = e; f.append(3); print(e)` çıktısı nedir?
- [1, 2]
* [1, 2, 3]
- [3]
- [1, 2, [3]]
- Hata
> f = e kopya oluşturmaz; ikisi aynı listeyi gösterir.

? coktan
`L = [1, 2, 3]; L.append([4, 5]); print(len(L))` çıktısı nedir?
- 5
- 3
* 4
- 2
- Hata
> append listeyi tek bir eleman olarak ekler.

? coktan
Aşağıdaki kod bitince L nedir?
```python
L = [10, 20, 30, 40, 50]
for i in range(1, 5):
    L[i] += L[i - 1]
```
- [10, 30, 50, 70, 90]
- [10, 20, 30, 40, 50]
- [30, 50, 70, 90, 50]
* [10, 30, 60, 100, 150]
- [10, 30, 60, 90, 120]
> Önek toplamları.

? coktan
[5, 1, 4, 2, 8] listesine kabarcık sıralamanın yalnızca ilk geçişi uygulanırsa sonuç nedir?
- [1, 2, 4, 5, 8]
- [1, 5, 4, 2, 8]
- [1, 4, 5, 2, 8]
- [5, 1, 4, 2, 8]
* [1, 4, 2, 5, 8]
> Her komşu çift karşılaştırılıp gerekirse takas edilir.

? coktan
Sıralı [1, 3, 5, 7, 9, 11, 13, 15] listesinde ikili aramayla 11 aranıyor (mid = (lo + hi) // 2). Kaçıncı adımda bulunur?
* 2
- 1
- 3
- 4
- 6
> mid = 3 (7 < 11) → lo = 4; mid = 5 (11) bulundu.

? dy
`sorted(L)` ifadesi L'yi değiştirmeden yeni bir sıralı liste döndürür.
= doğru
> L.sort() ise yerinde sıralar.

? dy
`L.remove(x)` listede x yoksa sessizce hiçbir şey yapmaz.
= yanlış
> x yoksa ValueError oluşur.

? klasik
Bir listeyi (a) dilimlemeyle, (b) reverse metoduyla, (c) döngü ve takasla (yerinde) ters çeviren kodları yazınız ve aralarındaki farkı belirtiniz.
= (a) `T = L[::-1]` — yeni liste, L değişmez. (b) `L.reverse()` — yerinde, None döndürür. (c)
```python
for i in range(len(L) // 2):
    L[i], L[-1 - i] = L[-1 - i], L[i]
```
— yerinde. Puanlama: her yöntem 3, fark 1.
> Döngü len(L) // 2'ye kadar gitmelidir; sonuna kadar giderse liste eski hâline döner.

? klasik
Kabarcık sıralama fonksiyonunu yazınız (Python takasıyla) ve [64, 34, 25, 12, 22, 11, 90] için sonucu veriniz. Bir geçişte takas olmazsa erken çıkışı ekleyiniz.
=
```python
def kabarcik(a):
    n = len(a)
    for i in range(n - 1):
        takas = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                takas = True
        if not takas:
            break
```
Sonuç: [11, 12, 22, 25, 34, 64, 90]. Puanlama: algoritma 5, erken çıkış 3, sonuç 2.
> Pratikte sort() kullanılır; bu algoritma sıralama mantığını öğretmek içindir.

? klasik
Sıralı bir listede ikili arama yapan fonksiyonu yazınız. 1000 elemanlı listede en fazla kaç karşılaştırma gerektiğini açıklayınız.
=
```python
def ikili(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        elif a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```
Her adımda aralık yarıya iner; 2¹⁰ = 1024 ≥ 1000 ⇒ en fazla ≈ 10 karşılaştırma. Puanlama: fonksiyon 6, açıklama 4.
> bisect modülü hazır ikili arama sağlar.

? klasik
Liste kopyalamada `b = a`, `b = a.copy()` ve `b = a[:]` arasındaki farkı açıklayınız. a = [1, 2] iken her biri için b.append(3) sonrasında a'nın değerini yazınız.
= b = a: aynı nesneye ikinci ad; b.append(3) a'yı da değiştirir → `a = [1, 2, 3]`. b = a.copy() ve b = a[:]: yeni bir liste (sığ kopya); a değişmez → `a = [1, 2]`. Puanlama: atama 4, copy 3, dilim 3.
> İç içe listelerde sığ kopya iç listeleri paylaşır (12. hafta).

? klasik
Bir listeyi bir adım sola döndüren (ilk eleman sona geçen) kodu (a) dilimlemeyle, (b) pop ve append ile yazınız. [1, 2, 3, 4, 5] için sonucu veriniz.
= (a) `L = L[1:] + L[:1]`. (b) `L.append(L.pop(0))`. Sonuç: [2, 3, 4, 5, 1]. Puanlama: (a) 4, (b) 4, sonuç 2.
> pop(0) baştaki elemanı çıkarıp döndürür.

? klasik
0–9 arası notlardan oluşan [3, 5, 3, 9, 5, 3, 1, 9] listesinde her notun kaç kez geçtiğini 10 elemanlı bir sayaç listesiyle bulunuz.
=
```python
frek = [0] * 10
for n in notlar:
    frek[n] += 1
for k in range(10):
    if frek[k]:
        print(k, frek[k])
```
Sonuç: 1:1, 3:3, 5:2, 9:2. Puanlama: [0] * 10 3, sayma 4, sonuç 3.
> Değerin kendisini indis olarak kullanmak sayımı tek geçişte yapar; sözlüklerle (10. hafta) daha genel yapılır.

## zor

? coktan
Aşağıdaki kod bitince L nedir?
```python
L = [10, 20, 30, 40, 50]
for i in range(1, 5):
    L[i] = L[i - 1]
```
- [10, 10, 20, 30, 40]
* [10, 10, 10, 10, 10]
- [20, 30, 40, 50, 50]
- [10, 20, 30, 40, 50]
- [0, 10, 20, 30, 40]
> Baştan sona kaydırıldığı için ilk değer tüm listeye yayılır.

? coktan
`print([2, 4, 6][[2, 4, 6][0]])` çıktısı nedir?
- 2
- 4
* 6
- IndexError
- [6]
> İç ifade 2 verir; [2, 4, 6][2] = 6.

? coktan
`L = [1, 2, 3]; L[1:2] = [7, 8]; del L[0]; print(L)` çıktısı nedir?
- [7, 8]
- [1, 7, 8, 3]
- [2, 7, 8, 3]
* [7, 8, 3]
- [7, 3]
> Dilim ataması [1, 7, 8, 3] yapar; del L[0] ilk elemanı siler.

? coktan
`s = [12, 35, 1, 10, 34, 1]` için `sorted(set(s))[-2]` nedir?
- 1
- 12
- 35
- 10
* 34
> Tekrarlar atılıp sıralanır: [1, 10, 12, 34, 35]; sondan ikinci 34.

? coktan
n elemanlı bir listede kabarcık sıralama (erken çıkışsız) kaç karşılaştırma yapar?
* n(n − 1)/2
- n
- n − 1
- n²
- log₂n
> (n − 1) + (n − 2) + … + 1.

? coktan
`w = [3, 1, 4, 1, 5, 9]; print(sum(x for x in w if x % 2 == 1))` çıktısı nedir?
- 23
* 19
- 4
- 14
- 9
> Tekler: 3 + 1 + 1 + 5 + 9 = 19.

? dy
Bir döngü içinde üzerinde gezilen listeden eleman silmek, bazı elemanların atlanmasına yol açabilir.
= doğru
> Silme sonrası indisler kayar; yeni bir liste oluşturmak (liste üreteci) daha güvenlidir.

? klasik
Bir listedeki ikinci en büyük farklı değeri (a) set ve sorted ile, (b) tek geçişte iki değişkenle bulan kodları yazınız. [12, 35, 1, 10, 34, 1] için sonucu veriniz.
= (a) sorted(set(L))[-2] → 34. (b)
```python
b1 = b2 = float("-inf")
for x in L:
    if x > b1:
        b1, b2 = x, b1
    elif b1 > x > b2:
        b2 = x
```
→ 34. Puanlama: (a) 3, (b) 5, sonuç 2.
> float("-inf") her sayıdan küçük bir başlangıç değeridir.

? klasik
İki sıralı listeyi ([1, 4, 7] ve [2, 3, 8, 9]) sort kullanmadan tek bir sıralı listede birleştiren kodu yazınız.
=
```python
i = j = 0
r = []
while i < len(x) and j < len(y):
    if x[i] <= y[j]:
        r.append(x[i])
        i += 1
    else:
        r.append(y[j])
        j += 1
r += x[i:] + y[j:]
```
Sonuç: [1, 2, 3, 4, 7, 8, 9]. Puanlama: ana döngü 5, kalanlar 3, sonuç 2.
> Birleştirme sıralamasının (merge sort) temel adımıdır.

? klasik
Sıralı bir listedeki tekrarları (sırayı koruyarak) kaldıran kodu yazınız. [1, 2, 2, 3, 3, 3, 5] için sonucu veriniz. set kullanmanın sıralı olmayan bir listede sırayı neden bozabileceğini belirtiniz.
=
```python
sonuc = [L[0]] if L else []
for x in L[1:]:
    if x != sonuc[-1]:
        sonuc.append(x)
```
→ [1, 2, 3, 5]. set sıra garantisi vermez; sırayı korumak için dict.fromkeys(L) kullanılabilir: list(dict.fromkeys(L)). Puanlama: kod 5, sonuç 2, set açıklaması 3.
> Sıralı listede tekrarlar yan yanadır.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
a = [3, 1, 4, 1, 5, 9]
s = 0
for i in range(len(a)):
    if a[i] % 2 == 1:
        s += a[i]
    else:
        a[i] = 0
print(a, s)
```
= Tek sayılar toplanır: 3 + 1 + 1 + 5 + 9 = 19; çift olan 4 sıfırlanır. Çıktı: [3, 1, 0, 1, 5, 9] 19. Puanlama: liste 5, toplam 5.
> Elemanı değiştirmek için indisle gezmek gerekir; for x in a ile x'e atama listeyi değiştirmez.

? klasik
Bir sınıfın notlarından oluşan listede harf dağılımını (AA ≥ 85, BB ≥ 70, CC ≥ 50, FF < 50) bulan ve her harfin yanına sayısı kadar yıldız basan programı yazınız.
=
```python
harfler = ["AA", "BB", "CC", "FF"]
say = [0] * 4
for n in notlar:
    k = 0 if n >= 85 else 1 if n >= 70 else 2 if n >= 50 else 3
    say[k] += 1
for h, c in zip(harfler, say):
    print(h, "*" * c)
```
Puanlama: sayaç 3, sınıflandırma 3, histogram 4.
> zip iki listeyi eş eleman çiftleri olarak gezer.

? klasik
Bir döngü içinde listeden çift sayıları silmeye çalışan aşağıdaki kodun neden hatalı sonuç verdiğini açıklayınız ve doğru iki çözüm yazınız.
```python
L = [2, 4, 5, 6]
for x in L:
    if x % 2 == 0:
        L.remove(x)
print(L)
```
= Çıktı [4, 5] olur (beklenen [5]). 2 silinince elemanlar sola kayar; döngü bir sonraki indise geçtiğinde 4 atlanır.
1) Yeni liste oluşturmak: `L = [x for x in L if x % 2 != 0]`.
2) Kopya üzerinde gezmek:
```python
for x in L[:]:
    if x % 2 == 0:
        L.remove(x)
```
Puanlama: çıktı 2, neden 4, iki çözüm 2+2.
> Gezilen koleksiyonu döngü içinde değiştirmekten kaçının.

? klasik
Seçmeli sıralama algoritmasını Python ile yazınız ve [29, 10, 14, 37, 13] listesinin her adımdan sonraki hâlini gösteriniz.
=
```python
for i in range(n - 1):
    mi = i
    for j in range(i + 1, n):
        if a[j] < a[mi]:
            mi = j
    a[i], a[mi] = a[mi], a[i]
```
Adımlar: [10, 29, 14, 37, 13] → [10, 13, 14, 37, 29] → [10, 13, 14, 37, 29] → [10, 13, 14, 29, 37]. Puanlama: algoritma 5, adımlar 4, sonuç 1.
> Seçmeli sıralama en fazla n − 1 takas yapar.

? klasik
Python'un sort() / sorted() fonksiyonlarının key ve reverse parametrelerini açıklayınız. ["elma", "kivi", "ananas", "üzüm"] listesini uzunluğa göre ve uzunluğa göre ters sıralayan kodları ve sonuçları yazınız.
= key, her elemandan karşılaştırmada kullanılacak değeri üreten fonksiyondur; reverse=True büyükten küçüğe sıralar. sorted(L, key=len) → ['elma', 'kivi', 'üzüm', 'ananas'] (eşit uzunluklar orijinal sırasını korur). sorted(L, key=len, reverse=True) → ['ananas', 'elma', 'kivi', 'üzüm']. Puanlama: key 3, reverse 2, iki sonuç 5.
> Python'un sıralaması kararlıdır: eşit anahtarlı elemanların sırası korunur.
