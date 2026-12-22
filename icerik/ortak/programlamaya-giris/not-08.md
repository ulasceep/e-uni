# Özyinelemeli Fonksiyonlar

Bir fonksiyon **kendini çağırabilir**. Buna **özyineleme** (recursion) denir. Büyük bir problemi, aynı problemin daha küçük bir hâline
indirgeyerek çözer: n! = n · (n − 1)!. Bu hafta özyinelemeli fonksiyon yazmayı, **temel durumun** önemini, çağrı yığınını, özyinelemeli
kodu izlemeyi ve özyinelemeyi döngüyle (yineleme) karşılaştırmayı öğreneceğiz.

## 1. İki temel parça

Her özyinelemeli fonksiyonda:

1. **Temel durum (base case)**: Özyinelemesiz, doğrudan cevabı verilen en küçük durum. **Durma koşuludur.**
2. **Özyinelemeli adım**: Problemi **küçültüp** fonksiyonu yeniden çağırma; her çağrı temel duruma yaklaşmalıdır.

```c
long fakt(int n) {
    if (n <= 1) return 1;          // temel durum
    return n * fakt(n - 1);        // özyinelemeli adım
}
```

> ⚠️ Temel durum yoksa veya çağrılar ona yaklaşmıyorsa (ör. `fakt(n + 1)`) fonksiyon kendini durmadan çağırır; yığın taşar
> (**stack overflow**) ve program çöker.

## 2. Çağrı yığını

Her fonksiyon çağrısı bellekte kendi parametre ve yerel değişkenleriyle bir **çerçeve** (stack frame) açar. `fakt(4)`:

```
fakt(4) = 4 * fakt(3)
             fakt(3) = 3 * fakt(2)
                          fakt(2) = 2 * fakt(1)
                                       fakt(1) = 1        ← temel durum
                          fakt(2) = 2 * 1 = 2
             fakt(3) = 3 * 2 = 6
fakt(4) = 4 * 6 = 24
```

Önce çağrılar **derinleşir** (iniş), temel duruma varınca sonuçlar **geriye doğru** hesaplanır (dönüş).

## 3. Yazdırma sırası: çağrıdan önce mi sonra mı?

```c
void geri(int n) {
    if (n == 0) return;
    printf("%d ", n);   // önce yaz
    geri(n - 1);        // sonra çağır
}
// geri(3) → 3 2 1

void ileri(int n) {
    if (n == 0) return;
    ileri(n - 1);       // önce çağır
    printf("%d ", n);   // dönüşte yaz
}
// ileri(3) → 1 2 3
```

Çağrıdan **sonra** yapılan işler, iç çağrılar bittikten sonra **ters sırayla** çalışır. Bu yüzden şu fonksiyon `yaz(5)` için
`5 3 1 1 3 5` yazar:

```c
void yaz(int n) {
    if (n > 0) { printf("%d ", n); yaz(n - 2); printf("%d ", n); }
}
```

## 4. Klasik özyinelemeli fonksiyonlar

| Problem | Temel durum | Özyineleme |
|---|---|---|
| Faktöriyel | n ≤ 1 → 1 | n · fakt(n − 1) |
| 1..n toplamı | n = 0 → 0 | n + topla(n − 1) |
| Üs (bᵉ) | e = 0 → 1 | b · us(b, e − 1) |
| Fibonacci | n < 2 → n | fib(n − 1) + fib(n − 2) |
| Basamak toplamı | n < 10 → n | n % 10 + bt(n / 10) |
| EBOB (Öklid) | b = 0 → a | ebob(b, a % b) |
| İkili yazdırma | n ≤ 1 → yaz | ikili(n / 2), sonra n % 2 yaz |

```c
void ikili(int n) {
    if (n > 1) ikili(n / 2);
    printf("%d", n % 2);
}
// ikili(13) → 1101
```

## 5. Fibonacci ve verimsizlik

```c
int fib(int n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}
```

fib(5) toplam **15** çağrı yapar, fib(6) **25** çağrı. Aynı değerler (fib(3), fib(2)…) tekrar tekrar hesaplanır; çağrı sayısı üstel büyür.
Döngüyle (yineleme) aynı sonuç n adımda bulunur.

> 💡 Hızlı üs: bᵉ = (b^(e/2))² (e çiftse), b · (b^(e/2))² (e tekse) ⇒ çağrı sayısı log₂e mertebesinde.

## 6. Hanoi kuleleri

n diski A'dan C'ye (B yardımcı) taşımak için:

1. Üstteki n − 1 diski A'dan B'ye taşı (C yardımcı),
2. En büyük diski A'dan C'ye taşı,
3. n − 1 diski B'den C'ye taşı (A yardımcı).

```c
void hanoi(int n, char kay, char hedef, char yard) {
    if (n == 0) return;
    hanoi(n - 1, kay, yard, hedef);
    printf("%c->%c ", kay, hedef);
    hanoi(n - 1, yard, hedef, kay);
}
// hanoi(2, 'A', 'C', 'B') → A->B A->C B->C
```

Hamle sayısı: H(n) = 2H(n − 1) + 1 ⇒ **H(n) = 2ⁿ − 1** (4 disk: 15 hamle). {{neden: Üstteki diskleri yardımcı çubuğa, tabanı hedefe, üsttekileri tekrar hedefe taşı ¦ Özyinelemeli bağıntı açılarak kapalı biçime indirgenir}}

## 7. Özyineleme mi yineleme mi?

| | Özyineleme | Yineleme (döngü) |
|---|---|---|
| Kod | Kısa, tanıma yakın | Bazen daha uzun |
| Bellek | Her çağrı yığında yer kaplar | Sabit bellek |
| Hız | Çağrı maliyeti var, tekrar hesap olabilir | Genellikle daha hızlı |
| Uygun olduğu yer | Ağaçlar, Hanoi, böl-ve-yönet | Basit sayma, toplam |

Her özyinelemeli çözüm döngüyle de yazılabilir (gerekirse yığın kullanarak).

## Sınavda nasıl çıkar?

- Özyinelemeli fonksiyonun değeri: fakt(5), us(2, 5), bt(4721), ebob(252, 105).
- printf'in çağrıdan önce/sonra olmasına göre çıktı sırası.
- fib(n) çağrı sayısı; Hanoi hamle sayısı ve hamle listesi.
- Temel durumu eksik/yanlış fonksiyondaki hata.
- Verilen döngüyü özyinelemeye (veya tersine) çevirme.
