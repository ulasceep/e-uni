# Algoritma ve Problem Çözme

Program yazmadan önce problemi çözmek gerekir. **Algoritma**, bir problemi çözmek için izlenen, açık ve sonlu adımlar dizisidir. Bu hafta
algoritmanın özelliklerini, **akış diyagramı** ve **sözde kod** ile ifade etmeyi, temel algoritmaları (en büyük bulma, toplam, arama,
sıralama) ve algoritmaların verimliliğini **Big-O** gösterimiyle karşılaştırmayı öğreniyoruz.

## 1. Algoritmanın özellikleri

1. **Giriş**: sıfır veya daha fazla girdi.
2. **Çıkış**: en az bir sonuç.
3. **Belirlilik (kesinlik)**: her adım açık ve tek anlamlı.
4. **Sonluluk**: sonlu adımda biter.
5. **Etkinlik (yapılabilirlik)**: her adım temel işlemlerle gerçekleştirilebilir.

**Problem çözme adımları**: problemi anla (girdi/çıktı/kısıtlar) → çözüm tasarla → algoritmayı yaz → izle/test et → kodla.

## 2. Akış diyagramı ve sözde kod

| Şekil | Anlamı |
|---|---|
| Oval | Başla / Bitir |
| Paralelkenar | Giriş / Çıkış |
| Dikdörtgen | İşlem (atama, hesap) |
| Eşkenar dörtgen | Karar (koşul; Evet/Hayır) |
| Ok | Akış yönü |

**Sözde kod örneği — n sayının en büyüğü**:
```
OKU n
OKU x;  enb ← x
i ← 2
iken i ≤ n:
    OKU x
    eğer x > enb ise enb ← x
    i ← i + 1
YAZ enb
```

**İzleme tablosu (trace)**: her adımda değişkenlerin değeri tablo hâlinde yazılır; sınavda en sık istenen beceridir.

## 3. Temel algoritmalar

- **Toplam/ortalama**: toplam ← 0; her eleman için toplam ← toplam + x.
- **Öklid (EBOB)**: EBOB(a, b) = EBOB(b, a mod b), b = 0 ise a. EBOB(252, 105): 252 mod 105 = 42 → 105 mod 42 = 21 → 42 mod 21 = 0 ⇒ **21**. {{neden: Kalan sıfır olana kadar böleni kalana bölerek Öklid algoritmasını yinele ¦ Sıfırdan önceki son kalanı EBOB olarak al}}
- **Doğrusal arama**: baştan sona tek tek bak. En kötü n, ortalama (n + 1)/2 karşılaştırma. Sıralı olma şartı yok.
- **İkili arama** (sıralı dizi): ortadaki elemana bak, yarısını at. En kötü **⌊log₂ n⌋ + 1** karşılaştırma (1000 eleman ⇒ 10; 10⁶ ⇒ 20).

İkili arama örneği: [3, 8, 12, 17, 23, 31, 42, 56, 64, 77, 85, 91] dizisinde 64: orta = 5 (31) < 64 ⇒ sağ yarı [6..11], orta = 8 (64) ⇒ **2 adımda** bulundu. {{neden: Ortadaki elemanı aranan değerle karşılaştır ¦ Aranan değer büyük olduğu için sağ yarıda yeni ortayı kontrol et ¦ Ortadaki eleman aranan değere eşit olduğundan aramayı sonlandır}}

## 4. Sıralamaya giriş

**Kabarcık (bubble)**: komşuları karşılaştır, yanlış sıradaysa yer değiştir; her geçişte en büyük sona "kabarcık gibi" çıkar.
[5, 1, 4, 2, 8] → 1. geçiş [1, 4, 2, 5, 8] → 2. geçiş [1, 2, 4, 5, 8] → 3. geçişte değişim yok ⇒ dur.

**Seçmeli (selection)**: kalan kısmın en küçüğünü bul, başa koy. [29, 10, 14, 37, 13] → [10, 29, 14, 37, 13] → [10, 13, 14, 37, 29]
→ [10, 13, 14, 37, 29] → [10, 13, 14, 29, 37]. Her zaman n(n − 1)/2 karşılaştırma, en fazla n − 1 yer değiştirme.

**Araya sokma (insertion)**: elemanı soldaki sıralı kısımda doğru yere yerleştir; neredeyse sıralı dizilerde çok hızlıdır.

| Algoritma | En iyi | Ortalama | En kötü |
|---|---|---|---|
| Kabarcık (erken durmalı) | O(n) | O(n²) | O(n²) |
| Seçmeli | O(n²) | O(n²) | O(n²) |
| Araya sokma | O(n) | O(n²) | O(n²) |
| Birleştirme (merge) | O(n log n) | O(n log n) | O(n log n) |

## 5. Verimlilik ve Big-O

Algoritmanın **adım sayısının** girdi boyutu n ile nasıl büyüdüğü önemlidir; sabitler ve küçük terimler atılır:
3n² + 5n + 7 = **O(n²)**.

| Sınıf | Örnek | n = 10⁶ için (10⁸ işlem/s) |
|---|---|---|
| O(1) | Dizide indisle erişim | anında |
| O(log n) | İkili arama | ~20 işlem |
| O(n) | Doğrusal arama, toplam | 0,01 s |
| O(n log n) | Birleştirme sıralaması | ~0,2 s |
| O(n²) | Kabarcık sıralaması | 10⁴ s ≈ **2,8 saat** |
| O(2ⁿ) | Tüm alt kümeleri deneme | pratikte imkânsız |

**Döngü sayma**:
- `i = 1..n` içinde `j = 1..n` ⇒ n² ; `j = i..n` ⇒ n(n + 1)/2 ⇒ O(n²).
- `i ← 1; iken i < n: i ← 2i` ⇒ ⌈log₂ n⌉ tur ⇒ O(log n).

## Sınavda nasıl çıkar?

- Bir problem için akış diyagramı/sözde kod yazma; verilen sözde kodun izleme tablosu ve çıktısı.
- İkili ve doğrusal aramayı adım adım uygulama, karşılaştırma sayısı.
- Kabarcık/seçmeli/araya sokma sıralamasının geçiş geçiş durumu.
- Döngü sayarak Big-O bulma; büyüme hızlarını sıralama ve süre tahmini.
