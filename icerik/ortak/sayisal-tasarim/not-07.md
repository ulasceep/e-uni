# Kombinasyonel Devre Tasarımı

**Kombinasyonel devre**, çıkışları yalnızca **o anki** girişlere bağlı olan (belleksiz) devredir. Toplayıcılar, kod dönüştürücüler,
karşılaştırıcılar, çoklayıcılar hep kombinasyonel devrelerdir. Bu hafta tasarım adımlarını, sözel problemden doğruluk tablosuna geçişi,
kod dönüştürücüleri (BCD → Excess-3, ikili → Gray), 7 parçalı gösterge sürücüsünü, 2 bitlik çarpıcıyı ve verilen bir devrenin analizini
işliyoruz. Vize ve finallerde "bu sözel tanıma uyan devreyi tasarlayın" soruları en yüksek puanlı sorulardır.

## 1. Tasarım adımları

1. **Problemi anla**: girişler ve çıkışlar nelerdir, kaç bit? Değişkenlere ad ver.
2. **Doğruluk tablosu**: tüm giriş kombinasyonları için çıkışlar; oluşmayacak girişler **d** (önemsiz).
3. **Sadeleştirme**: her çıkış için K-map (d'leri kullanarak).
4. **Gerçekleme**: kapı devresi (AND-OR, NAND-NAND…); ortak terimleri paylaş.
5. **Doğrulama**: birkaç girişle kontrol, gerekirse simülasyon.

## 2. Analiz adımları (verilen devreden fonksiyona)

1. Her kapı çıkışına bir ad ver (T1, T2, …).
2. Girişten çıkışa doğru ifadeleri yaz.
3. Çıkış ifadesini sadeleştir veya doğruluk tablosunu çıkar.
4. Devrenin ne yaptığını sözel olarak yorumla.

## 3. Kod dönüştürücü: BCD → Excess-3

Giriş: BCD rakamı ABCD (0–9), çıkış: wxyz = ABCD + 3. Girişler 10–15 önemsiz.

| ABCD | wxyz |
|---|---|
| 0000 (0) | 0011 |
| 0001 (1) | 0100 |
| 0010 (2) | 0101 |
| 0011 (3) | 0110 |
| 0100 (4) | 0111 |
| 0101 (5) | 1000 |
| 0110 (6) | 1001 |
| 0111 (7) | 1010 |
| 1000 (8) | 1011 |
| 1001 (9) | 1100 |

K-map sonuçları (d(10–15) ile):
- **w = A + BC + BD** {{neden: Doğruluk tablosundan w çıkışı için Karnaugh sadeleştirmesi yap}}
- **x = B'C + B'D + BC'D'** {{neden: Doğruluk tablosundan x çıkışı için Karnaugh sadeleştirmesi yap}}
- **y = CD + C'D'** = (C ⊕ D)' {{neden: Karnaugh sonucunu XNOR özdeşliğiyle daha kompakt yaz}}
- **z = D'** {{neden: Doğruluk tablosundan z çıkışının D'nin tümleyeni olduğunu gör}}

Ortak terim kullanımı: x = B'(C + D) + B(C + D)' ⇒ x = B ⊕ (C + D); w = A + B(C + D). (C + D) bir kez üretilip paylaşılır. {{neden: De Morgan ile ortak paranteze alarak paylaşılan alt ifadeyi çıkar ¦ XOR tanımını uygulayarak ifadeyi tek kapıya indirge ¦ B ortak parantezine alarak aynı alt ifadeyi w için de kullan}}

## 4. İkili → Gray ve Gray → ikili

- İkili B₃B₂B₁B₀ → Gray: **G₃ = B₃, G₂ = B₃ ⊕ B₂, G₁ = B₂ ⊕ B₁, G₀ = B₁ ⊕ B₀** (3 XOR).
- Gray → ikili: B₃ = G₃, B₂ = B₃ ⊕ G₂, B₁ = B₂ ⊕ G₁, B₀ = B₁ ⊕ G₀ (zincirleme; gecikme daha uzun).

## 5. 7 parçalı gösterge kod çözücüsü

Parçalar a (üst), b (sağ üst), c (sağ alt), d (alt), e (sol alt), f (sol üst), g (orta). BCD girişte (ABCD), d(10–15):

| Parça | Yandığı rakamlar | Sade ifade |
|---|---|---|
| a | 0, 2, 3, 5, 6, 7, 8, 9 | A + C + BD + B'D' |
| b | 0, 1, 2, 3, 4, 7, 8, 9 | B' + C'D' + CD |
| c | 0, 1, 3, 4, 5, 6, 7, 8, 9 | B + C' + D |
| d | 0, 2, 3, 5, 6, 8, 9 | A + CD' + B'C + B'D' + BC'D |
| e | 0, 2, 6, 8 | B'D' + CD' |
| f | 0, 4, 5, 6, 8, 9 | A + BC' + BD' + C'D' |
| g | 2, 3, 4, 5, 6, 8, 9 | A + B'C + BC' + CD' |

(Ortak katotlu gösterge varsayılmıştır: 1 = parça yanar. Ortak anotlu göstergede çıkışlar terslenir.)

## 6. 2 bitlik çarpıcı

A = A₁A₀, B = B₁B₀, çarpım P = P₃P₂P₁P₀ (en büyük 3 · 3 = 9 = 1001).
- **P₀ = A₀B₀** {{neden: En düşük anlamlı çarpım bitini doğrudan AND kapısıyla üret}}
- **P₁ = A₁B₀ ⊕ A₀B₁** (kısmi çarpımların toplamı; yarım toplayıcı toplamı)
- **P₂ = A₁B₁ ⊕ (A₁B₀ · A₀B₁)** (elde) {{neden: Kısmi çarpımla önceki basamaktan gelen eldeyi XOR ile topla}}
- **P₃ = A₁A₀B₁B₀** {{neden: En yüksek bit yalnızca önceki basamaktan gelen eldeyle bir olur}}

Dizi çarpıcı: 4 AND (kısmi çarpımlar) + 2 yarım toplayıcı.

## 7. Diğer sözel örnekler

- **4 bitlik sayı asal mı?** (2, 3, 5, 7, 11, 13) ⇒ F = A'B'C + B'CD + A'BD + BC'D (veya eşdeğer bir çözüm). {{neden:  ¦ Asal minterimleri Karnaugh haritasında gruplayarak SOP ifadesini çıkar}}
- **Oylama devresi**: 3 kişiden çoğunluk ⇒ M = AB + AC + BC. {{neden:  ¦ En az iki girişin bir olduğu tüm ikili çarpımları topla}}
- **Güvenlik sistemi**: kapı açık (K) ve sistem kurulu (S) ve gece (N) veya pencere açık (W) ve S ⇒ Alarm = S(KN + W).

> 💡 Sözel problemde "ve/veya/değil" ifadelerini önce doğruluk tablosuna dökmek, doğrudan ifade yazmaktan daha güvenlidir.

## Sınavda nasıl çıkar?

- Verilen kapı devresinin analizi (ifade, tablo, sözel yorum).
- Kod dönüştürücü tasarımı (BCD → Excess-3, BCD → 7 parça, ikili → Gray).
- Sözel bir problemden doğruluk tablosu + K-map + devre.
- Önemsiz durumları doğru kullanma; çıkışlar arası ortak terim paylaşımı.
