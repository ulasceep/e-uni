# 14. Hafta: Dosya İşlemleri ve Final Tekrarı

## kolay

? coktan
Var olan bir dosyanın içeriğini silmeden sonuna veri eklemek için hangi kip kullanılır?
- "r"
- "w"
- "x"
- "rb"
* "a"
> "a" (append) sona ekler.

? coktan
Okuma kipinde açılan dosya yoksa ne olur?
* FileNotFoundError oluşur
- Boş dosya oluşturulur
- None döner
- Program sessizce devam eder
- Boş string okunur
> "r" kipi dosyanın var olmasını gerektirir.

? coktan
`with open("a.txt") as f:` yapısının en önemli faydası nedir?
- Dosyayı daha hızlı okur
* Blok bitince (hata olsa bile) dosyayı otomatik kapatır
- Dosyayı şifreler
- Dosyayı yedekler
- Dosyayı salt okunur yapar
> close() çağrısını unutma riskini ortadan kaldırır.

? coktan
Dosyanın tamamını tek bir string olarak okuyan metot hangisidir?
- readline()
- readlines()
* read()
- readall()
- get()
> read() tüm içeriği döndürür.

? coktan
`f.write("Ali")` çağrısından sonra dosyaya ne yazılır?
- Ali ve satır sonu
- "Ali"
- Ali ve boşluk
* Yalnızca Ali (satır sonu eklenmez)
- Hiçbir şey; print gerekir
> write satır sonu eklemez; "\n" ayrıca yazılmalıdır.

? coktan
Var olan bir dosya "w" kipiyle açılırsa ne olur?
- Hata verir
- Sonuna eklenir
- Salt okunur açılır
- Yedeği alınır
* İçeriği silinir
> "w" dosyayı sıfırlar.

? dy
Dosyadan okunan sayılar otomatik olarak int tipine dönüştürülür.
= yanlış
> Dosyadan okunan her şey string'tir; int() veya float() ile dönüştürülmelidir.

? dy
`for satir in f:` biçimiyle bir dosya satır satır gezilebilir.
= doğru
> Bu yöntem büyük dosyalarda tüm içeriği belleğe almadığı için verimlidir.

? klasik
"notlar.txt" dosyasına üç öğrencinin adını ve notunu ("Ali 70", "Ayse 90", "Can 50") her satıra bir kayıt olacak şekilde with kullanarak yazan programı yazınız.
=
```python
with open("notlar.txt", "w", encoding="utf-8") as f:
    f.write("Ali 70\n")
    f.write("Ayse 90\n")
    f.write("Can 50\n")
```
Puanlama: with ve kip 4, write ve \n 4, encoding 2.
> Liste kullanılabilir: for ad, n in kayitlar: f.write(f"{ad} {n}\n").

? klasik
"notlar.txt" dosyasındaki ("ad not" satırları) kayıtları okuyup öğrenci sayısını ve ortalamayı yazan programı yazınız. Ali 70, Ayse 90, Can 50 için sonucu veriniz.
=
```python
toplam = adet = 0
with open("notlar.txt", encoding="utf-8") as f:
    for satir in f:
        ad, n = satir.split()
        toplam += int(n)
        adet += 1
print(adet, toplam / adet)
```
→ 3 70.0. Puanlama: with 2, satır döngüsü 3, split ve int 3, sonuç 2.
> split() satır sonundaki \n'yi de ayırıcı olarak kabul eder.

? klasik
"r", "w" ve "a" kiplerini dosyanın var olup olmamasına göre karşılaştırınız.
= "r": okuma; dosya yoksa FileNotFoundError, varsa baştan okunur. "w": yazma; yoksa oluşturulur, varsa içeriği silinir. "a": ekleme; yoksa oluşturulur, varsa sonuna eklenir. Puanlama: her kip 3, düzen 1.
> Kayıt tutan programlarda yanlışlıkla "w" kullanmak eski verileri siler.

? klasik
Dosyada "Ali 70\nAyse 90\nCan 50\n" varken read(), readline() ve readlines() metotlarının (her biri dosya yeni açılmışken) döndürdüğü değerleri yazınız.
= read() → 'Ali 70\nAyse 90\nCan 50\n'. readline() → 'Ali 70\n'. readlines() → ['Ali 70\n', 'Ayse 90\n', 'Can 50\n']. Puanlama: her metot 3, \n'nin korunduğunun belirtilmesi 1.
> Satır sonlarını atmak için strip() veya read().splitlines() kullanılır.

? klasik
Kullanıcıdan alınan bir cümleyi "gunluk.txt" dosyasının sonuna, eski kayıtları silmeden ekleyen programı yazınız.
=
```python
s = input()
with open("gunluk.txt", "a", encoding="utf-8") as f:
    f.write(s + "\n")
```
Puanlama: input 2, "a" kipi 4, \n 2, with 2.
> Her çalıştırmada yeni satır sona eklenir.

? klasik
Dosya işlemlerinde FileNotFoundError hatasını yakalayan, dosya varsa satır sayısını yazan programı yazınız.
=
```python
ad = input()
try:
    with open(ad, encoding="utf-8") as f:
        print(len(f.readlines()))
except FileNotFoundError:
    print("Dosya bulunamadı")
```
Puanlama: try/except 4, with 2, satır sayısı 3, mesaj 1.
> Dosya işlemleri dış koşullara bağlı olduğundan hata yönetimi önemlidir.

## orta

? coktan
Dosyada "Ali 70\nAyse 90\nCan 50\nDeniz 80\n" varsa `s = f.read()` sonrasında `len(s)`, `s.count("\n")` ve `len(s.split())` değerleri nedir?
* 31 4 8
- 27 4 4
- 31 3 8
- 35 4 4
- 31 4 4
> 7 + 8 + 7 + 9 = 31 karakter; 4 satır sonu; 8 kelime.

? coktan
`f = open("x.txt", "w"); print(f.write("abc"))` çıktısı nedir?
- None
* 3
- abc
- True
- 1
> write yazılan karakter sayısını döndürür.

? coktan
Dosyada "1 4 9 16 25" varsa `L = [int(x) for x in f.read().split()]` sonrasında `sum(L), max(L)` nedir?
- 55 16
- 25 25
* 55 25
- 15 5
- TypeError
> String bölünüp int'e çevrilir.

? coktan
`print("Can 50", file=f)` ifadesi (f yazma kipinde açık) ne yapar?
- Ekrana yazar
- Dosyaya satır sonu olmadan yazar
- Hata verir
* Dosyaya "Can 50" ve satır sonu yazar
- Dosyayı okur
> print file parametresiyle dosyaya yazar ve varsayılan olarak \n ekler.

? coktan
Dosyada "bir hata\niki\nhata hata\n" varsa `sum(1 for s in f if "hata" in s)` kaçtır?
- 3
- 1
- 0
- 4
* 2
> "hata" geçen satır sayısı: 1. ve 3. satır.

? coktan
`"kalem,3,12.50".strip().split(",")` sonucu nedir?
* ['kalem', '3', '12.50']
- ['kalem', 3, 12.5]
- ('kalem', '3', '12.50')
- ['kalem,3,12.50']
- ['kalem', '312.50']
> split string listesi döndürür; sayılar hâlâ str'dir.

? dy
with bloğu içinde bir hata oluşursa dosya kapatılmadan açık kalır.
= yanlış
> with, hata olsa bile dosyayı kapatır.

? dy
Bir dosya "x" kipiyle açılmak istendiğinde dosya zaten varsa FileExistsError oluşur.
= doğru
> "x" kipi yalnızca yeni dosya oluşturmak içindir; mevcut dosyanın üzerine yazmayı önler.

? klasik
Bir metin dosyasının satır, kelime ve karakter sayısını bulan programı yazınız.
=
```python
with open(ad, encoding="utf-8") as f:
    s = f.read()
    print(len(s.splitlines()), len(s.split()), len(s))
```
Puanlama: read 2, satır 3, kelime 3, karakter 2.
> Bu program Unix'teki wc komutunun yaptığı işi yapar.

? klasik
"kaynak.txt" dosyasını "hedef.txt" dosyasına küçük harfleri büyük harfe çevirerek kopyalayan programı tek bir with ifadesiyle yazınız. Kaynakta "merhaba\ndunya\n" varsa hedefin içeriğini veriniz.
=
```python
with open("kaynak.txt", encoding="utf-8") as a, open("hedef.txt", "w", encoding="utf-8") as b:
    b.write(a.read().upper())
```
Hedef: "MERHABA\nDUNYA\n". Puanlama: iki dosya 4, dönüşüm 3, sonuç 3.
> Büyük dosyalarda satır satır kopyalamak bellek açısından daha uygundur.

? klasik
Bir dosyadaki sayıları (boşluk veya satırla ayrılmış) okuyup toplamını, ortalamasını ve en büyüğünü bulan programı yazınız; dosya boşsa uygun mesaj veriniz. "1 4 9 16 25" için sonuçları veriniz.
=
```python
with open(ad) as f:
    L = [int(x) for x in f.read().split()]
    if not L:
        print("Dosya boş")
    else:
        print(sum(L), sum(L) / len(L), max(L))
```
→ 55 11.0 25. Puanlama: okuma ve dönüşüm 4, istatistikler 3, boş dosya 3.
> Boş dosyada len(L) = 0 olduğundan bölme yapılmamalıdır.

? klasik
Öğrenci kayıtlarını (ad, no, ortalama) içeren bir listeyi "kayit.txt" dosyasına her satıra bir kayıt yazan ve tekrar okuyup sözlük listesine çeviren iki fonksiyon yazınız.
=
```python
def kaydet(L):
    with open("kayit.txt", "w", encoding="utf-8") as f:
        for o in L:
            f.write(f"{o['ad']} {o['no']} {o['ort']}\n")

def yukle():
    sonuc = []
    with open("kayit.txt", encoding="utf-8") as f:
        for s in f:
            ad, no, ort = s.split()
            sonuc.append({"ad": ad, "no": int(no), "ort": float(ort)})
    return sonuc
```
Puanlama: kaydet 4, yukle 4, tip dönüşümleri 2.
> Okurken her alan uygun tipe çevrilmelidir.

? klasik
"urunler.csv" dosyasında her satır "urun,adet,birimFiyat" biçimindedir. Toplam tutarı hesaplayan programı (a) split ile, (b) csv modülüyle yazınız. "kalem,3,12.50" ve "defter,2,40.00" için sonucu veriniz.
= (a)
```python
for s in f:
    u, a, p = s.strip().split(",")
    t += int(a) * float(p)
```
(b)
```python
import csv
for u, a, p in csv.reader(f):
    t += int(a) * float(p)
```
Sonuç: 37.5 + 80.0 = 117.5. Puanlama: (a) 4, (b) 4, sonuç 2.
> csv modülü tırnak içindeki virgülleri de doğru işler.

? klasik
1'den 10'a kadar sayıların karelerini her satıra bir sayı olacak şekilde "kareler.txt" dosyasına yazan, ardından dosyayı okuyup toplamı hesaplayan programı yazınız.
=
```python
with open("kareler.txt", "w") as f:
    for i in range(1, 11):
        f.write(f"{i * i}\n")
with open("kareler.txt") as f:
    print(sum(int(s) for s in f))
```
→ 385. Puanlama: yazma 4, okuma ve toplama 4, sonuç 2.
> int(" 9\n") gibi baştaki/sondaki boşluklar int tarafından yok sayılır.

## zor

? coktan
"notlar.txt" (31 karakter içeren) "w" kipiyle açılıp yalnızca "x" yazılıp kapatılırsa dosyanın yeni içeriği nedir?
- Eski içerik + x
* x
- x + eski içerik
- Boş
- Hata
> "w" eski içeriği siler.

? coktan
`with open("t.txt", "w") as f: f.writelines(["a\n", "b\n"])` sonrasında `open("t.txt").read().splitlines()` nedir?
- ['a\n', 'b\n']
- ['ab']
* ['a', 'b']
- 'a\nb\n'
- ['a', 'b', '']
> splitlines satır sonlarını atarak satır listesi döndürür.

? coktan
Final tekrarı: `a = [1, 2, 3]; b = a; b += [4]; print(a)` çıktısı nedir?
- [1, 2, 3]
- [4]
- [[1, 2, 3], 4]
* [1, 2, 3, 4]
- Hata
> b ve a aynı listedir; += listeyi yerinde genişletir.

? coktan
Final tekrarı: `print(7 // 2, 7 / 2, "ab" * 2, [1, 2][::-1], {"a": 1}.get("b", 0))` çıktısı nedir?
- 3.5 3.5 abab [2, 1] None
- 3 3 ab2 [1, 2] 0
- 4 3.5 abab [2, 1] 0
- 3 3.5 abab [1, 2] KeyError
* 3 3.5 abab [2, 1] 0
> // tam bölme, / gerçek bölme, string tekrarı, ters dilim, get varsayılanı.

? coktan
Final tekrarı: `f = open("x.txt", "w"); f.write("abc"); f.close(); print(f.closed)` çıktısı nedir?
* True
- False
- None
- abc
- Hata
> close sonrası closed özelliği True olur.

? coktan
Final tekrarı: Aşağıdakilerden hangisi kendi başına çalıştırıldığında hata VERMEZ?
- int("3.5")
* "abc"[5:]
- [1, 2][2]
- {"a": 1}["b"]
- "a" + 1
> Dilimleme sınır dışında hata vermez, boş string döndürür.

? dy
Bir dosyayı "a+" kipinde açmak, dosya yoksa oluşturur ve yazılanları sona ekler.
= doğru
> "a+" ekleme ve okuma kipidir.

? klasik
Bir not dosyasını ("ad not" satırları) okuyup ortalamanın üstündeki öğrencileri "basarili.txt" dosyasına yazan programı yazınız. Neden verilerin önce bir listeye okunması gerektiğini açıklayınız.
=
```python
with open("notlar.txt", encoding="utf-8") as f:
    kayitlar = [(a, int(n)) for a, n in (s.split() for s in f)]
ort = sum(n for _, n in kayitlar) / len(kayitlar)
with open("basarili.txt", "w", encoding="utf-8") as g:
    for a, n in kayitlar:
        if n > ort:
            g.write(f"{a} {n}\n")
```
Ortalama tüm veriler okunmadan bilinemez; ikinci geçiş için veriler bellekte tutulmalıdır (veya dosya iki kez okunur). Puanlama: okuma 3, ortalama 2, yazma 3, açıklama 2.
> Ali 70, Ayse 90, Can 50 için ortalama 70; yalnızca Ayse yazılır.

? klasik
Bir log dosyasında her satır "SEVİYE: mesaj" biçimindedir (ör. "HATA: disk dolu", "BILGI: başladı"). Her seviyenin kaç kez geçtiğini sözlükle sayan ve en sık seviyeyi yazan programı yazınız.
=
```python
sayac = {}
with open("log.txt", encoding="utf-8") as f:
    for s in f:
        if ":" in s:
            sev = s.split(":", 1)[0].strip()
            sayac[sev] = sayac.get(sev, 0) + 1
print(sayac, max(sayac, key=sayac.get))
```
Puanlama: satır gezme 2, split(":", 1) 3, sözlükle sayma 3, en sık 2.
> split(":", 1) mesajın içinde ":" olsa bile yalnızca ilk iki noktadan böler.

? klasik
Final tekrarı: Aşağıdaki programın çıktısını açıklayarak bulunuz.
```python
def f(L):
    if not L:
        return 0
    return (L[0] if L[0] % 2 == 0 else 0) + f(L[1:])
d = [3, 8, 5, 6, 2]
print(f(d))
```
= f, listedeki çift sayıların toplamını özyinelemeli hesaplar: 8 + 6 + 2 = 16. Çıktı: 16. Puanlama: amaç 4, izleme 4, sonuç 2.
> Liste, dilimleme, koşul ifadesi ve özyineleme birlikte kullanılmıştır.

? klasik
Final tekrarı: Kullanıcıdan N ve N tane sayı alıp listeye koyan, listeyi sıralayan, medyanı hesaplayan ve sıralı listeyi "sirali.txt" dosyasına her satıra bir sayı yazan programı yazınız. [7, 1, 9, 3, 5] için medyanı veriniz.
=
```python
n = int(input())
L = [int(input()) for _ in range(n)]
L.sort()
med = L[n // 2] if n % 2 else (L[n // 2 - 1] + L[n // 2]) / 2
print(med)
with open("sirali.txt", "w") as f:
    f.write("\n".join(map(str, L)) + "\n")
```
[7, 1, 9, 3, 5] → [1, 3, 5, 7, 9], medyan 5. Puanlama: okuma 2, sıralama 2, medyan (tek/çift) 3, dosya 3.
> Çift sayıda elemanda medyan ortadaki iki değerin ortalamasıdır.

? klasik
Final tekrarı: Aşağıdaki programdaki hataları bulup düzeltiniz.
```python
toplam = 0
f = open("sayi.txt", "w")
for satir in f:
    toplam += satir
print("Ortalama: " + toplam / len(f))
```
= 1) Okumak için "r" kipi gerekir ("w" dosyayı siler). 2) with kullanılmamış/dosya kapatılmamış. 3) satir str'dir: int(satir) gerekir. 4) len(f) geçersiz; sayılar sayılmalı (adet değişkeni). 5) str ile sayı + ile birleştirilemez: f-string kullanılmalı. Düzeltilmiş:
```python
toplam = adet = 0
with open("sayi.txt") as f:
    for s in f:
        toplam += int(s)
        adet += 1
print(f"Ortalama: {toplam / adet}")
```
Puanlama: her hata 2.
> Bu kısa programda dönemin en sık yapılan beş hatası bir arada bulunuyor.

? klasik
Final tekrarı: Bir sözlük listesi (ürün adı, stok, fiyat) üzerinde liste üreteçleri kullanarak stokta olmayan ürünlerin adlarını, toplam stok değerini (stok · fiyat) bulan ve sonucu "rapor.txt" dosyasına yazan programı yazınız.
=
```python
tukenen = [u["ad"] for u in urunler if u["stok"] == 0]
deger = sum(u["stok"] * u["fiyat"] for u in urunler)
with open("rapor.txt", "w", encoding="utf-8") as f:
    f.write(f"Tükenen: {', '.join(tukenen)}\n")
    f.write(f"Stok değeri: {deger:.2f} TL\n")
```
Puanlama: tükenen listesi 3, toplam 3, dosyaya yazma 3, biçim 1.
> Sözlük, liste üreteci, f-string ve dosya bir arada kullanılmıştır.

? klasik
Final tekrarı: Python'da dönem boyunca karşılaşılan üç "beklenmedik paylaşım" durumunu örnekleriyle açıklayınız: (a) b = a ataması, (b) fonksiyona liste göndermek, (c) [[0] * n] * m.
= (a) b = a listeyi kopyalamaz; b.append(4) a'yı da değiştirir. Çözüm: a.copy(). (b) Fonksiyona gönderilen liste aynı nesnedir; içinde L.append(...) dışarıdaki listeyi değiştirir. Çözüm: L.copy() göndermek veya yeni liste döndürmek. (c) [[0] * 3] * 2 aynı iç listeyi iki kez içerir; bir hücreyi değiştirmek iki satırı da değiştirir. Çözüm: [[0] * 3 for _ in range(2)]. Puanlama: her durum 3, genel ilke 1.
> Genel ilke: Python'da değişkenler nesnelere başvurudur; değiştirilebilir nesneler paylaşılınca değişiklikler her yerden görünür.

## orta

? klasik
Bir dosyadaki boş satırları atlayarak dolu satırları numaralandırıp "numarali.txt" dosyasına "1: satır" biçiminde yazan programı yazınız. Kaynakta "elma\n\narmut\n" varsa hedefin içeriğini veriniz.
=
```python
with open("kaynak.txt", encoding="utf-8") as a, open("numarali.txt", "w", encoding="utf-8") as b:
    n = 0
    for s in a:
        s = s.strip()
        if not s:
            continue
        n += 1
        b.write(f"{n}: {s}\n")
```
Hedef: "1: elma\n2: armut\n". Puanlama: strip ve boş satır kontrolü 4, sayaç 2, biçimli yazma 3, sonuç 1.
> Boş satırı strip sonrası boş string olmasından anlarız.
