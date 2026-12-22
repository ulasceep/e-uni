# Sayma İlkeleri ve Güvercin Yuvası

Kaç farklı şifre oluşturulabilir? Bir algoritma en kötü durumda kaç olasılığı dener? Bir hash tablosunda çakışma kaçınılmaz mı? Bu
soruların hepsi **sayma** sorusudur. Bu hafta toplama ve çarpma kurallarını, çıkarma kuralını (iki küme içerme-dışlama), ağaç
diyagramlarını ve **güvercin yuvası ilkesini** öğreneceğiz.

## 1. Çarpma kuralı

Bir iş art arda iki aşamada yapılıyorsa ve birinci aşama n₁, (her durumda) ikinci aşama n₂ yolla yapılabiliyorsa toplam **n₁ · n₂** yol.

- 3 gömlek, 4 pantolon ⇒ 12 kombin.
- Plaka biçimi "3 harf + 3 rakam" (26 harf): 26³ · 10³ = 17.576.000.
- n bitlik ikili diziler: 2ⁿ. 8 bit ⇒ 256.
- |A| = m, |B| = n ⇒ A'dan B'ye fonksiyon sayısı nᵐ; birebir fonksiyon n(n − 1)…(n − m + 1). {{neden:  ¦ Her eleman için seçenek sayılarını çarpma kuralıyla çarp}}
- n elemanlı kümenin alt küme sayısı 2ⁿ (her eleman var/yok).

Kod karşılığı — iç içe döngüler:
```c
for (i = 0; i < n1; i++)
    for (j = 0; j < n2; j++)
        sayac++;          /* sayac = n1 * n2 */
```

## 2. Toplama kuralı

İş, **ayrık** (ortak elemanı olmayan) iki yoldan biriyle yapılabiliyorsa: n₁ + n₂ yol.

- Bir proje 23 öğretim üyesinden veya 37 öğrenciden biri tarafından yönetilecekse (kimse ikisi birden değilse): 60 seçenek.
- Ardışık döngüler: `for(n1) {...} for(n2) {...}` ⇒ n₁ + n₂ işlem.

**Birlikte kullanım**: Bir değişken adı 1 veya 2 karakter; ilk karakter harf (26), ikinci karakter harf veya rakam (36):
26 + 26 · 36 = 962.

## 3. Çıkarma kuralı (iki küme içerme-dışlama)

Yollar ayrık değilse: |A ∪ B| = |A| + |B| − |A ∩ B|.

**Örnek**: 1 ile başlayan **veya** 00 ile biten 8 bitlik dizi sayısı: 2⁷ + 2⁶ − 2⁵ = 128 + 64 − 32 = **160**.

**Tümleyen sayma**: "en az bir" sorularında toplamdan "hiç" durumunu çıkar.
- En az bir 1 içeren 10 bitlik dizi: 2¹⁰ − 1 = 1023.
- Büyük harf ve rakamlardan oluşan, 6–8 karakter uzunluğunda, **en az bir rakam** içeren şifreler: Σₙ₌₆⁸ (36ⁿ − 26ⁿ).

## 4. Rakam problemleri (kısıtlı yerleştirme)

> 💡 Kısıtlı basamaktan başla.

- Rakamları farklı 4 basamaklı sayı: ilk basamak 9 (0 olamaz), sonra 9, 8, 7 ⇒ 9 · 9 · 8 · 7 = **4536**. {{neden:  ¦ Basamak seçeneklerini çarpma kuralıyla çarp}}
- Rakamları farklı 3 basamaklı **çift** sayı: son basamak 0 ise 9 · 8 = 72; son basamak 2, 4, 6, 8 ise 4 · 8 · 8 = 256 ⇒ **328**. {{neden: Son, ilk ve orta basamak seçeneklerini çarp ¦ Ayrık iki durumun sonuçlarını toplama kuralıyla topla}}
  (Durumlara ayırmak gerekir, çünkü 0'ın son basamakta olması ilk basamağın seçeneğini etkiler.)

## 5. Ağaç diyagramları

Seçenekler birbirine bağlıysa olasılıklar ağaçla listelenir.

**Örnek**: Ardışık iki 1 içermeyen 4 bitlik diziler: 0000, 0001, 0010, 0100, 0101, 1000, 1001, 1010 ⇒ **8** (Fibonacci ile ilişkili;
n bit için fₙ₊₂).

**Örnek**: Bir seri 5 maçta, ilk 3 galibiyeti alan kazanır; olası seyirler ağacı 20 yaprak verir.

## 6. Güvercin yuvası ilkesi

**k + 1 (veya daha fazla) nesne k kutuya konursa en az bir kutuda en az 2 nesne vardır.**

- 367 kişiden ikisi aynı gün doğmuştur (366 gün).
- İngilizce alfabeyle (26 harf) yazılmış 27 harfli bir kelimede en az bir harf tekrarlanır.
- n'den büyük boyutta veri n kovaya hash'lenirse çakışma kaçınılmazdır.
- Kayıpsız sıkıştırma her dosyayı küçültemez: n bitlik 2ⁿ dosya, daha kısa 2ⁿ − 1 diziye birebir eşlenemez.

**Genelleştirilmiş ilke**: N nesne k kutuya konursa en az bir kutuda **⌈N/k⌉** nesne vardır.

- 100 kişiden en az ⌈100/12⌉ = **9**'u aynı ayda doğmuştur.
- 30 öğrenci 7 gruba ayrılırsa bir grupta en az ⌈30/7⌉ = 5 kişi vardır.
- **Ters soru**: "en az r nesnenin aynı kutuda olması için en az kaç nesne gerekir?" ⇒ k(r − 1) + 1.
  4 renk çorap varken aynı renkten 3 çorap garantisi: 4 · 2 + 1 = 9 çorap.

**Klasik uygulamalar**:
- {1, …, 2n}'den n + 1 sayı seçilirse ikisi ardışıktır (kutular {1,2}, {3,4}, …).
- 5 nokta 2 × 2 karede ⇒ ikisinin arası en fazla √2 (4 adet 1 × 1 kare kutu).
- Herhangi n + 1 tam sayıdan ikisinin farkı n'ye bölünür (n kalan kutusu).

## Sınavda nasıl çıkar?

- Plaka, şifre, rakam problemleri (çarpma + toplama kuralı).
- "veya" sorularında içerme-dışlama; "en az bir" sorularında tümleyen.
- Ağaç diyagramıyla listeleme.
- Güvercin yuvası: kutu ve nesneleri doğru belirleyip ispat yazma; ⌈N/k⌉ ve k(r − 1) + 1 hesapları.
