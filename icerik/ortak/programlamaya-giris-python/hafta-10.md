# 10. Hafta: Demetler, Kümeler ve Sözlükler

## kolay

? coktan
Aşağıdakilerden hangisi değiştirilemez (immutable) bir veri yapısıdır?
- list
- dict
* tuple
- set
- Hepsi değiştirilebilir
> Demetin elemanları oluşturulduktan sonra değiştirilemez.

? coktan
`s = {3, 1, 3, 2}` için `len(s)` kaçtır?
- 4
- 2
- 1
* 3
- Hata
> Kümeler tekrar eden elemanları tutmaz.

? coktan
`d = {"ali": 70, "ayse": 90}` için `d["ayse"]` nedir?
- "ayse"
- 70
- KeyError
- ("ayse", 90)
* 90
> Anahtarla karşılık gelen değere erişilir.

? coktan
Boş bir küme nasıl oluşturulur?
* set()
- {}
- []
- ()
- set{}
> {} boş sözlük oluşturur.

? coktan
`A = {1, 2, 3, 4}; B = {3, 4, 5}` için `A & B` nedir?
- {1, 2, 3, 4, 5}
* {3, 4}
- {1, 2}
- {5}
- {1, 2, 5}
> & kesişimdir.

? coktan
Sözlükte anahtar-değer çiftleri üzerinde gezinmek için hangi metot kullanılır?
- keys()
- values()
* items()
- pairs()
- get()
> for k, v in d.items():

? dy
`(5)` ifadesi tek elemanlı bir demettir.
= yanlış
> (5) sadece parantez içindeki int'tir; tek elemanlı demet (5,) şeklinde yazılır.

? dy
Python 3.7 ve sonrasında sözlükler anahtarların eklenme sırasını korur.
= doğru
> Gezinme sırası ekleme sırasıdır.

? klasik
Bir öğrencinin adını, numarasını ve bölümünü tutan bir demet oluşturup demet açma (unpacking) ile üç değişkene alan ve yazdıran kodu yazınız. Demetin bir elemanını değiştirmeye çalışırsak ne olur?
=
```python
ogr = ("Ali", 101, "Bilgisayar")
ad, no, bolum = ogr
print(ad, no, bolum)
ogr[0] = "Veli"
```
→ TypeError: 'tuple' object does not support item assignment. Puanlama: demet 2, açma 4, çıktı 1, hata 3.
> Değişmemesi gereken kayıtlar için demet güvenli bir seçimdir.

? klasik
Bir listedeki farklı elemanların sayısını ve sıralı listesini küme kullanarak bulan kodu yazınız. [3, 1, 3, 2, 1] için sonucu veriniz.
=
```python
print(len(set(L)), sorted(set(L)))
```
→ 3 [1, 2, 3]. Puanlama: set 4, len 2, sorted 2, sonuç 2.
> Küme tekrarları atar ama sıra tutmaz; sorted ile sıralanır.

? klasik
Üç öğrencinin adını ve notunu bir sözlükte tutunuz; yeni bir öğrenci ekleyip birinin notunu güncelleyiniz ve tüm öğrencileri "ad: not" biçiminde yazdırınız.
=
```python
d = {"ali": 70, "ayse": 90, "can": 50}
d["deniz"] = 80
d["ali"] = 75
for ad, n in d.items():
    print(f"{ad}: {n}")
```
Puanlama: sözlük 2, ekleme 2, güncelleme 2, gezinme 4.
> Aynı anahtara atama değeri günceller; yeni anahtar ekler.

? klasik
`A = {1, 2, 3, 4}` ve `B = {3, 4, 5}` için birleşim, kesişim, A − B, B − A ve simetrik farkı yazınız.
= A | B = {1, 2, 3, 4, 5}; A & B = {3, 4}; A − B = {1, 2}; B − A = {5}; A ^ B = {1, 2, 5}. Puanlama: her işlem 2. {{neden: İki kümenin tüm elemanlarını tekrarsız birleştir ¦ İki kümenin ortak elemanlarını al ¦ Yalnızca A kümesinde bulunan elemanları seç ¦ Yalnızca B kümesinde bulunan elemanları seç ¦ Yalnızca tek kümede bulunan elemanları seç}}
> Simetrik fark, yalnızca birinde bulunan elemanlardır.

? klasik
Sözlükte olmayan bir anahtara d["x"] ile ve d.get("x") ile erişmenin farkını açıklayınız; d.get("x", 0)'ın ne döndürdüğünü belirtiniz.
= d["x"]: anahtar yoksa KeyError hatası verir. d.get("x"): hata vermez, None döndürür. d.get("x", 0): anahtar yoksa verilen varsayılan değeri (0) döndürür. Puanlama: [] 4, get 3, varsayılan 3.
> Sayma işlemlerinde d.get(k, 0) + 1 kalıbı çok kullanılır.

? klasik
list, tuple, set ve dict yapılarını sıralılık, değiştirilebilirlik ve tekrar eden eleman açısından karşılaştırınız; her birine bir kullanım örneği veriniz.
= list: sıralı, değiştirilebilir, tekrar olabilir (not listesi). tuple: sıralı, değiştirilemez, tekrar olabilir (koordinat (x, y)). set: sırasız, değiştirilebilir, tekrar yok (bir metindeki farklı kelimeler). dict: ekleme sıralı, değiştirilebilir, anahtarlar tekil (öğrenci → not). Puanlama: her yapı 2,5.
> Doğru yapı seçimi kodu hem kısaltır hem hızlandırır.

## orta

? coktan
`d = {"ali": 70}` için `print("ali" in d, 70 in d)` çıktısı nedir?
- True True
- False True
- False False
* True False
- KeyError
> in sözlükte anahtarlarda arar.

? coktan
Aşağıdaki kodun sonunda f nedir?
```python
f = {}
for h in "banana":
    f[h] = f.get(h, 0) + 1
```
- {'b': 1, 'a': 1, 'n': 1}
- {'banana': 1}
- {'a': 3}
- KeyError
* {'b': 1, 'a': 3, 'n': 2}
> Her harfin kaç kez geçtiği sayılır.

? coktan
`x, *y = [1, 2, 3, 4]` sonrasında y nedir?
* [2, 3, 4]
- 2
- (2, 3, 4)
- [1, 2, 3, 4]
- Hata
> Yıldızlı ad kalan elemanları liste olarak alır.

? coktan
`print(len(set("merhaba")))` çıktısı nedir?
- 7
* 6
- 5
- 1
- 4
> m, e, r, h, a, b ⇒ 6 farklı harf.

? coktan
`notlar = {"ali": 70, "ayse": 90, "can": 50}` için `max(notlar, key=notlar.get)` nedir?
- 90
- 'can'
* 'ayse'
- ('ayse', 90)
- 'ali'
> En büyük değere sahip anahtar döndürülür.

? coktan
Aşağıdakilerden hangisi sözlük anahtarı olarak kullanılamaz?
- "ad"
- 42
- (0, 0)
* [1, 2]
- 3.5
> Listeler değiştirilebilir (hashable değil) olduğundan anahtar olamaz.

? dy
Bir küme elemanlarına indisle (s[0]) erişilebilir.
= yanlış
> Kümeler sırasızdır; indisleme desteklenmez.

? dy
`{1, 2} == {2, 1}` ifadesi True, `[1, 2] == [2, 1]` ifadesi False verir.
= doğru
> Kümelerde sıra önemsizdir; listelerde önemlidir.

? klasik
Bir cümledeki kelimelerin kaç kez geçtiğini sözlükle sayan programı yazınız. "bir iki bir uc iki bir" için sonucu veriniz ve en sık geçen kelimeyi bulunuz.
=
```python
s = {}
for k in cumle.split():
    s[k] = s.get(k, 0) + 1
```
→ {'bir': 3, 'iki': 2, 'uc': 1}. En sık: max(s, key=s.get) → 'bir'. Puanlama: split 2, sayma 5, en sık 2, sonuç 1.
> collections.Counter aynı işi hazır olarak yapar.

? klasik
Öğrenci adı → not sözlüğünde sınıf ortalamasını, en yüksek ve en düşük notlu öğrenciyi ve notu 60 ve üstü olanları içeren yeni bir sözlüğü bulan kodu yazınız. {"ali": 70, "ayse": 90, "can": 50} için sonuçları veriniz.
=
```python
ort = sum(d.values()) / len(d)
```
→ 70.0; en_yuksek = max(d, key=d.get) → 'ayse'; en_dusuk = min(d, key=d.get) → 'can'; gecen = {k: v for k, v in d.items() if v >= 60} → {'ali': 70, 'ayse': 90}. Puanlama: ortalama 2, max/min 4, sözlük üreteci 3, sonuçlar 1.
> key=d.get sözlüğün değerlerine göre karşılaştırma yapar.

? klasik
İki kursa kayıtlı öğrenci listelerini kümelerle karşılaştırınız: Python = {"Ali", "Ayşe", "Can"}, C = {"Can", "Deniz", "Ali"}. Her iki kursa da kayıtlı, yalnızca Python'a kayıtlı ve en az bir kursa kayıtlı öğrencileri bulunuz.
= İkisi de: Python & C = {"Ali", "Can"}. Yalnızca Python: Python − C = {"Ayşe"}. En az biri: Python | C = {"Ali", "Ayşe", "Can", "Deniz"}. Puanlama: her işlem 3, operatörler 1.
> Küme işlemleri bu tür soruları tek satırda çözer.

? klasik
Bir sözlüğü notlara göre büyükten küçüğe sıralayıp "1. ayse 90" biçiminde sıralama listesi yazdıran kodu yazınız.
=
```python
for i, (ad, n) in enumerate(sorted(d.items(), key=lambda kv: kv[1], reverse=True), start=1):
    print(f"{i}. {ad} {n}")
```
{"ali": 70, "ayse": 90, "can": 50} → 1. ayse 90, 2. ali 70, 3. can 50. Puanlama: items ve sorted 4, key 3, enumerate ve çıktı 3.
> Sözlüğün kendisi sıralanmaz; items() listesinin sıralı kopyası oluşturulur.

? klasik
İsimleri baş harflerine göre gruplayan programı sözlük ve setdefault (veya get) ile yazınız. ["Ali", "Ayse", "Can", "Ahmet"] için sonucu veriniz.
=
```python
g = {}
for ad in isimler:
    g.setdefault(ad[0], []).append(ad)
```
→ {'A': ['Ali', 'Ayse', 'Ahmet'], 'C': ['Can']}. (Alternatif: if ad[0] not in g: g[ad[0]] = []; g[ad[0]].append(ad).) Puanlama: sözlük ve liste değerler 4, ekleme 4, sonuç 2.
> Değerleri liste olan sözlükler gruplama için standarttır.

? klasik
İki listeden (["a", "b", "c"] anahtarlar ve [1, 2, 3] değerler) bir sözlük oluşturan ve sonra bu sözlüğün anahtar ile değerlerini yer değiştiren (ters çeviren) kodu yazınız.
=
```python
d = dict(zip(anahtarlar, degerler))
```
→ {'a': 1, 'b': 2, 'c': 3}; ters = {v: k for k, v in d.items()} → {1: 'a', 2: 'b', 3: 'c'}. Puanlama: zip ve dict 4, sözlük üreteci 4, sonuçlar 2.
> Değerler tekrar ediyorsa ters çevirmede bazı anahtarlar kaybolur.

## zor

? coktan
`d = {"ali": 70, "ayse": 90}; d["can"] = 50; d["ali"] = 75; del d["can"]; v = d.pop("ali")` sonrasında v ve d nedir?
- 70 ve {'ayse': 90}
- 75 ve {'ayse': 90, 'can': 50}
- 50 ve {'ali': 75, 'ayse': 90}
- KeyError
* 75 ve {'ayse': 90}
> ali önce 75'e güncellenir, can silinir, ali çıkarılıp 75 döndürülür.

? coktan
`A = {1, 2, 3, 4}; B = {3, 4, 5}` için `A ^ B` nedir?
* {1, 2, 5}
- {3, 4}
- {1, 2, 3, 4, 5}
- {1, 2}
- {5}
> Simetrik fark: yalnızca birinde bulunanlar.

? coktan
`print(type((5)), type((5,)))` çıktısı nedir?
- <class 'tuple'> <class 'tuple'>
* <class 'int'> <class 'tuple'>
- <class 'int'> <class 'int'>
- <class 'tuple'> <class 'int'>
- Hata
> Tek elemanlı demet için virgül gerekir.

? coktan
`ogr = {"ad": "Ali", "notlar": [70, 80]}; ogr["notlar"].append(90)` sonrasında ogr nedir?
- {'ad': 'Ali', 'notlar': [70, 80]}
- {'ad': 'Ali', 'notlar': 90}
* {'ad': 'Ali', 'notlar': [70, 80, 90]}
- TypeError
- {'ad': 'Ali', 'notlar': [70, 80], 90: None}
> Sözlükteki liste değeri yerinde değiştirilir.

? coktan
Bir listede bir elemanın olup olmadığını çok sayıda kez kontrol etmek gerekiyorsa listeyi kümeye çevirmenin avantajı nedir?
- Bellek tasarrufu
- Sıranın korunması
- Tekrarların saklanması
* Küme üyelik testi ortalama sabit zamanda, liste ise eleman sayısıyla orantılı zamanda yapılır
- Avantajı yoktur
> Kümeler ve sözlükler hash tablosu kullanır.

? coktan
`{1, 2} <= {1, 2, 3}` ve `{1, 2}.isdisjoint({3})` ifadelerinin değerleri nedir?
- False True
- True False
- False False
- Hata
* True True
> İlki alt küme, ikincisi ortak eleman yok kontrolüdür.

? dy
Sözlükte aynı anahtar iki kez kullanılarak {"a": 1, "a": 2} yazılırsa sözlükte iki ayrı "a" anahtarı bulunur.
= yanlış
> Anahtarlar tekildir; sonraki değer öncekini ezer: {'a': 2}.

? klasik
Bir metindeki harflerin frekansını sözlükle bulup en sık geçen üç harfi, sayılarıyla birlikte azalan sırada yazdıran programı (a) sözlük ve sorted ile, (b) Counter ile yazınız. "programlama" için sonucu veriniz.
= (a)
```python
f = {}
for h in s:
    f[h] = f.get(h, 0) + 1
print(sorted(f.items(), key=lambda kv: kv[1], reverse=True)[:3])
```
(b)
```python
from collections import Counter
print(Counter(s).most_common(3))
```
"programlama": a 3, r 2, m 2. Puanlama: (a) 5, (b) 3, sonuç 2.
> Eşit sayılı harflerde sıra ilk görülme sırasına göredir.

? klasik
İki kelimenin anagram olup olmadığını (a) sorted ile, (b) sözlükle sayarak kontrol eden fonksiyonlar yazınız. "listen" / "silent" ve "kedi" / "kede" için sonuçları veriniz.
= (a)
```python
def anagram(a, b):
    return sorted(a) == sorted(b)
```
(b) İki frekans sözlüğünü karşılaştırmak:
```python
from collections import Counter

def anagram2(a, b):
    return Counter(a) == Counter(b)
```
listen/silent → True; kedi/kede → False. Puanlama: (a) 4, (b) 4, sonuçlar 2.
> İki sözlük == ile içerik bakımından karşılaştırılabilir.

? klasik
Bir telefon rehberi programının çekirdeğini yazınız: sözlükte ad → numara tutulsun; kişi ekleme, arama (yoksa "bulunamadı"), silme ve tüm rehberi alfabetik sırayla listeleme fonksiyonları olsun.
=
```python
rehber = {}

def ekle(ad, no):
    rehber[ad] = no

def ara(ad):
    return rehber.get(ad, "bulunamadı")

def sil(ad):
    rehber.pop(ad, None)

def listele():
    for ad in sorted(rehber):
        print(ad, rehber[ad])
```
Puanlama: ekle 2, ara (get) 3, sil (pop varsayılanlı) 2, sıralı listeleme 3.
> pop(ad, None) anahtar yoksa hata vermez.

? klasik
Bir sınavda öğrencilerin cevap listeleri sözlükte tutuluyor: {"ali": ["A", "B", "C"], "ayse": ["A", "C", "C"]}, cevap anahtarı ["A", "C", "C"]. Her öğrencinin doğru sayısını hesaplayıp yeni bir sözlükte döndüren kodu yazınız.
=
```python
sonuc = {ad: sum(1 for c, d in zip(cev, anahtar) if c == d) for ad, cev in cevaplar.items()}
```
→ {'ali': 2, 'ayse': 3}. Puanlama: items ile gezinme 3, zip ile eşleştirme 4, sayma 2, sonuç 1.
> zip iki listeyi eşleştirir; üreteç ifadesi koşulu sağlayanları sayar.

? klasik
Koordinat noktalarını sözlük anahtarı olarak kullanan bir ızgara örneği yazınız: (0, 0), (1, 2) ve (3, 1) noktalarında "X" bulunan 4×3'lük bir ızgarayı (diğer yerler ".") satır satır yazdırınız. Neden liste değil demet anahtar kullanıldığını açıklayınız.
=
```python
izgara = {(0, 0): "X", (1, 2): "X", (3, 1): "X"}
for y in range(3):
    print("".join(izgara.get((x, y), ".") for x in range(4)))
```
Çıktı: "X...", "...X", ".X..". Demetler değiştirilemez (hashable) olduğu için anahtar olabilir; listeler olamaz. Puanlama: sözlük 2, gezinme ve get 5, açıklama 3.
> Seyrek ızgaralarda sözlük, büyük bir 2B listeden daha az yer kaplar.

? klasik
Aşağıdaki kodun çıktısını açıklayarak bulunuz.
```python
d = {}
for x in [3, 1, 3, 2, 1, 3]:
    d[x] = d.get(x, 0) + 1
print(d)
print(sorted(d, key=d.get, reverse=True))
print({k for k, v in d.items() if v > 1})
```
= {3: 3, 1: 2, 2: 1} / [3, 1, 2] / {1, 3}. Sayma sözlüğü ekleme sırasını korur; değerlere göre azalan sıralama anahtarları verir; küme üreteci birden fazla geçenleri toplar. Puanlama: her satır 3, açıklama 1.
> Küme üreteci {…} ile sözlük üreteci {k: v …} arasındaki fark iki noktadır.

? klasik
Bir e-ticaret sepeti sözlükle tutuluyor: {"kalem": (3, 12.5), "defter": (2, 40.0)} (ürün → (adet, birim fiyat)). Toplam tutarı hesaplayan, adedi 0'a düşen ürünü sepetten silen ve sepeti "ürün x adet = tutar" biçiminde yazdıran kodu yazınız.
=
```python
toplam = sum(a * f for a, f in sepet.values())
```
→ 117.5. Azaltma:
```python
a, f = sepet[u]
if a - 1 == 0:
    del sepet[u]
else:
    sepet[u] = (a - 1, f)
```
Yazdırma:
```python
for u, (a, f) in sepet.items():
    print(f"{u} x {a} = {a * f:.2f}")
```
Puanlama: toplam 3, silme/güncelleme 4, yazdırma 3.
> Demet değiştirilemediği için adedi güncellemek için yeni demet atanır.

## kolay

? klasik
Bir fonksiyondan bir listenin en küçük ve en büyük elemanını demet olarak döndürüp sonucu iki değişkene açan kodu yazınız. [4, -2, 9, 0, 7] için sonucu veriniz.
=
```python
def minmax(L):
    return min(L), max(L)

enk, enb = minmax([4, -2, 9, 0, 7])
```
→ −2 ve 9. Puanlama: demet döndürme 4, açma 4, sonuç 2.
> return a, b ifadesi aslında (a, b) demetini döndürür.
