# Fonksiyonlar

Program büyüdükçe aynı kodu tekrar tekrar yazmak hem yorucu hem de hataya açıktır. **Fonksiyon**, belirli bir işi yapan, adı olan ve
istenildiği kadar çağrılabilen kod bloğudur. Bu hafta `def` ile fonksiyon tanımlamayı, parametre ve `return`'ü, varsayılan ve isimli
parametreleri, birden fazla değer döndürmeyi, **değiştirilebilir/değiştirilemez nesnelerin fonksiyona gönderilmesini** ve kapsam
(yerel/global) kurallarını öğreneceğiz.

## 1. Tanımlama ve çağırma

```python
def kare(x):
    return x * x

print(kare(3) + kare(4))   # 25
```

- `def ad(parametreler):` satırı ve **girintili** gövde.
- `return` fonksiyonu **hemen bitirir** ve değeri döndürür.
- `return` yoksa (veya değer verilmezse) fonksiyon **`None`** döndürür: `print(print("x"))` önce x, sonra None yazar.
- Fonksiyon **çağrılmadan önce tanımlanmış** olmalıdır (dosyada yukarıda).

```python
def yildiz(n):
    print("*" * n)      # bir iş yapar, değer döndürmez (None)
```

## 2. Parametre türleri

### Varsayılan değerli parametre

```python
def selam(ad, mesaj="Merhaba"):
    return f"{mesaj}, {ad}"

selam("Ali")                   # Merhaba, Ali
selam("Ayşe", "Selam")         # Selam, Ayşe
selam(mesaj="Hey", ad="Can")   # isimli argüman: sıra önemli değil → Hey, Can
```

- Varsayılan değerli parametreler, varsayılansızlardan **sonra** gelmelidir.

### Değişken sayıda argüman

```python
def topla(*sayilar):     # sayilar bir demettir (tuple)
    return sum(sayilar)

topla(1, 2, 3)   # 6
topla()          # 0
```

## 3. Birden fazla değer döndürme

```python
def bol(a, b):
    return a // b, a % b      # bir demet döndürür

q, r = bol(17, 5)             # 3, 2
```

C'de bunun için işaretçi gerekirdi; Python'da demet ile doğrudan yapılır.

## 4. Argümanlar nasıl gönderilir?

Python'da fonksiyona **nesneye bir başvuru** (referans) gönderilir. Sonuç, nesnenin **değiştirilebilir** olup olmadığına bağlıdır:

```python
def arttir(x):
    x += 1          # int değiştirilemez → yeni nesne; dışarıdaki a etkilenmez
a = 5
arttir(a)
print(a)            # 5

def ekle(L):
    L.append(4)     # liste değiştirilebilir → aynı liste değişir
l = [1, 2, 3]
ekle(l)
print(l)            # [1, 2, 3, 4]

def degistir(L):
    L = [9]         # yerel ada yeni liste atanır; dışarıdaki l etkilenmez
```

| Tür | Örnekler | Fonksiyon içinde değiştirilince dışarısı |
|---|---|---|
| Değiştirilemez (immutable) | int, float, str, tuple, bool | Etkilenmez |
| Değiştirilebilir (mutable) | list, dict, set | Metotla (append, [i] = …) değiştirilirse **etkilenir** |

> ⚠️ Varsayılan değer olarak değiştirilebilir nesne kullanmayın: `def say(n=[])` her çağrıda **aynı** listeyi kullanır
> (`say(); say(); say()` → 1, 2, 3). Doğrusu `def say(n=None): if n is None: n = []`.

## 5. Kapsam: yerel ve global

```python
x = 1                 # global

def golge():
    x = 5             # yerel x (global x'i gölgeler)
    return x

def gdeg():
    global x          # global x'i değiştireceğimi bildiriyorum
    x += 10

print(golge(), x)     # 5 1
gdeg()
print(x)              # 11
```

- Fonksiyon içinde **atanan** ad, aksi belirtilmedikçe yereldir.
- Global değişkeni **okumak** için bir şey gerekmez; **değiştirmek** için `global` gerekir.
- Global değişkenler hata ayıklamayı zorlaştırır; parametre ve `return` tercih edin.

## 6. İç içe çağrılar ve lambda

```python
maks(maks(3, 9), maks(7, 2))   # 9
h(h(3))                        # h(x) = 2x + 1 → h(3) = 7, h(7) = 15
```

Kısa, tek ifadelik fonksiyonlar için **lambda**: `uc_kat = lambda x: x * 3`, `uc_kat(4)` → 12. (Sıralamada anahtar olarak sık kullanılır.)

## 7. Örnek fonksiyonlar

```python
def asal(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

def ebob(a, b):
    while b:
        a, b = b, a % b
    return a
# ekok = a * b // ebob(a, b);  math.gcd da kullanılabilir
```

1–50 arasında 15 asal sayı vardır; EBOB(84, 36) = 12, EKOK = 252.

### Belge dizisi (docstring)

```python
def alan(r):
    """Yarıçapı r olan dairenin alanını döndürür."""
    return 3.14159 * r ** 2
```

`help(alan)` bu açıklamayı gösterir.

## Sınavda nasıl çıkar?

- Fonksiyonun döndürdüğü değer; return'süz fonksiyonun None döndürmesi.
- int / liste gönderildiğinde dışarıdaki değişkenin değişip değişmediği.
- Varsayılan ve isimli parametreler; birden fazla değer döndürme.
- global ve yerel değişken çıktıları.
- asal, faktöriyel, ebob, üs, mutlak değer, Fibonacci fonksiyonlarını yazma.
