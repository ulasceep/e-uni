# Algoritma Kavramı ve Akış Diyagramları

Programlamanın ilk adımı kod yazmak değil, **problemi çözmek için ne yapılacağını adım adım düşünmektir**. Bu adımların düzenli listesine
**algoritma** denir. Bu hafta algoritma yazmayı, sözde kodla (pseudocode) ifade etmeyi, akış diyagramı çizmeyi ve bir algoritmayı elle
**izlemeyi** (trace) öğreneceğiz. Dönem boyunca yazacağımız her Python programı bir algoritmanın koda dökülmüş hâli olacak.

## 1. Problem çözme adımları

1. **Problemi anla**: Girdiler neler, istenen çıktı ne?
2. **Çözüm yolunu bul**: Elle küçük bir örnek çöz.
3. **Algoritmayı yaz**: Sözde kod veya akış diyagramı.
4. **İzle (trace)**: Algoritmayı örnek değerlerle adım adım çalıştır.
5. **Kodla ve test et**: Programlama diline çevir, farklı girdilerle dene.

## 2. Algoritma ve özellikleri

Algoritma, bir problemi çözmek için izlenen **sonlu**, **açık** ve **sıralı** adımlar dizisidir.

| Özellik | Anlamı |
|---|---|
| Sonluluk | Belirli sayıda adımdan sonra mutlaka biter |
| Kesinlik (belirlilik) | Her adım açık, tek anlamlıdır |
| Girdi | Sıfır veya daha fazla girdi alır |
| Çıktı | En az bir sonuç üretir |
| Etkinlik | Her adım yapılabilir, temel işlemlerden oluşur |

> 💡 Yemek tarifi gündelik bir algoritmadır; ama "biraz tuz ekle" gibi belirsiz adımlar bilgisayar için kabul edilemez.

## 3. Sözde kod (pseudocode)

Herhangi bir programlama dilinin sözdizimine bağlı olmadan, Türkçe/İngilizce kalıplarla yazılan algoritmadır.

Örnek: iki sayının ortalaması

```
1. Başla
2. a ve b sayılarını oku
3. ort ← (a + b) / 2
4. ort değerini yaz
5. Bitir
```

- **←** atama demektir: sağdaki değer soldaki değişkene konur.
- Değişken: değeri değişebilen, adı olan bir bellek gözüdür.

### Karar ve tekrar

```
EĞER sayi mod 2 = 0 İSE
    "Çift" yaz
DEĞİLSE
    "Tek" yaz
```

```
toplam ← 0
i ← 1
i ≤ N OLDUĞU SÜRECE
    toplam ← toplam + i
    i ← i + 1
toplam değerini yaz
```

## 4. Akış diyagramı sembolleri

| Sembol | Şekil | Kullanım |
|---|---|---|
| Başla / Bitir | Oval (elips) | Algoritmanın başı ve sonu |
| Giriş / Çıkış | Paralelkenar | Veri okuma, sonuç yazma |
| İşlem | Dikdörtgen | Hesaplama, atama |
| Karar | Eşkenar dörtgen (baklava) | Koşul; Evet/Hayır dalları |
| Akış çizgisi | Ok | Adımların sırası |
| Bağlantı | Küçük daire | Diyagramın parçalarını birleştirme |

> ⚠️ Karar sembolünden **iki** çıkış (Evet/Hayır) olmalıdır. Döngü, akış çizgisinin bir karar sembolüne **geri dönmesiyle** oluşur.

## 5. Algoritma izleme (trace)

Değişkenlerin her adımdaki değerini bir tabloda takip ederiz. Örnek: `s ← 0`, `i ← 1`; `i ≤ 10` olduğu sürece `s ← s + i`, `i ← i + 3`.

| Adım | i | s |
|---|---|---|
| Başlangıç | 1 | 0 |
| 1. tur | 4 | 1 |
| 2. tur | 7 | 5 |
| 3. tur | 10 | 12 |
| 4. tur | 13 | 22 |

i = 13 olunca koşul yanlış olur; çıktı **s = 22**. {{neden: Koşul sağlanmayınca döngü sona erer ¦ Döngü bittikten sonra biriken s değeri yazdırılır}}

### Değer takası (swap)

İki değişkenin değerini değiştirmek için **geçici** bir değişken gerekir:

```
gecici ← a
a ← b
b ← gecici
```

> ⚠️ `a ← b` ve `b ← a` yazmak işe yaramaz: ilk atamada a'nın eski değeri kaybolur.

## 6. Klasik algoritmalar

- **En büyüğü bulma**: enb ← ilk sayı; diğer her sayı için, sayı > enb ise enb ← sayı.
- **Rakam toplamı**: sayı > 0 olduğu sürece toplam ← toplam + sayı mod 10, sayı ← sayı div 10.
- **Öklid algoritması (EBOB)**: b ≠ 0 olduğu sürece (a, b) ← (b, a mod b); sonuç a. Örnek: EBOB(48, 18): (48,18) → (18,12) → (12,6) → (6,0) ⇒ **6**.
- **Asallık**: 2'den √n'e kadar hiçbir sayıya tam bölünmüyorsa n asaldır.

## 7. Sözde koddan Python'a ilk bakış

Python'un sözdizimi sözde koda çok yakındır; bu yüzden algoritmayı koda çevirmek kolaydır:

| Sözde kod | Python |
|---|---|
| `toplam ← 0` | `toplam = 0` |
| `a ve b'yi oku` | `a = int(input())` |
| `EĞER x mod 2 = 0 İSE` | `if x % 2 == 0:` |
| `i ≤ N OLDUĞU SÜRECE` | `while i <= n:` |
| `toplam'ı yaz` | `print(toplam)` |

```python
n = int(input())
toplam = 0
i = 1
while i <= n:
    toplam = toplam + i
    i = i + 1
print(toplam)
```

> 💡 Python'da blokları süslü parantez değil **girinti** (genellikle 4 boşluk) belirler. Bunu gelecek hafta ayrıntılı göreceğiz.

## Sınavda nasıl çıkar?

- Akış diyagramı sembolünün anlamı.
- Verilen algoritmanın çıktısını bulma (izleme tablosu çizin!).
- Basit problem için sözde kod / akış diyagramı yazma: ortalama, en büyük, tek-çift, faktöriyel, toplam.
- Döngünün kaç kez döndüğünü bulma.
