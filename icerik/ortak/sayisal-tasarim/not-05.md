# Karnaugh Haritaları ile Sadeleştirme

Cebirsel sadeleştirme hangi kuralın ne zaman uygulanacağını bilmeyi gerektirir ve en sade sonuca ulaşıldığını garanti etmez.
**Karnaugh haritası (K-map)**, doğruluk tablosunu komşu hücreleri yalnızca bir bitte farklı olacak şekilde dizer; böylece xy + xy' = x
birleştirmesi göz ile yapılır. Vizelerin en çok puan taşıyan sorusu K-map ile en sade SOP/POS bulmaktır. Bu hafta 2, 3, 4 değişkenli
haritaları, gruplama kurallarını, asal ve esas asal implikantları, POS sadeleştirmeyi ve önemsiz durumları işliyoruz.

## 1. Harita yapısı

Satır ve sütunlar **Gray sırasıyla** dizilir: 00, 01, **11**, 10. Böylece yan yana hücreler bir bitte farklıdır; ayrıca harita
**kenarlardan sarılır** (en sol sütun en sağ sütunla, üst satır alt satırla komşudur).

3 değişken (A satır; BC sütun) — hücrelerdeki sayılar minterim indisleri:

```
        BC=00  01  11  10
A=0  |   0    1   3   2
A=1  |   4    5   7   6
```

4 değişken (AB satır; CD sütun):

```
         CD=00  01  11  10
AB=00 |    0    1   3   2
AB=01 |    4    5   7   6
AB=11 |   12   13  15  14
AB=10 |    8    9  11  10
```

> ⚠️ Sütun sırası 0, 1, 3, 2 ve satır sırası 0, 1, 3, 2'dir — 2 ile 3'ün yeri sık karıştırılır.

## 2. Gruplama kuralları (SOP)

1. Yalnızca **1**'ler gruplanır (POS'ta 0'lar).
2. Grup boyutu **2'nin kuvveti** olmalıdır: 1, 2, 4, 8, 16; grup dikdörtgen olmalıdır (sarma dahil).
3. Gruplar **mümkün olduğunca büyük** olmalıdır (büyük grup = az literal).
4. **Mümkün olduğunca az** grup kullanılmalıdır; her 1 en az bir gruba girmelidir.
5. Gruplar örtüşebilir.

Bir grubun terimi: grupta değeri **değişmeyen** değişkenler (1 ise düz, 0 ise tümlenmiş).
- n değişkende 2ᵏ hücreli grup **n − k** literal içerir. 4 değişkende 8'li grup → 1 literal, 4'lü → 2, 2'li → 3.

**Örnek 1** (3 değişken): F = Σm(1, 3, 5, 6, 7). {{neden: -}}
- C = 1 sütunları (1, 3, 5, 7) → 4'lü grup: **C**.
- 6 ve 7 → 2'li grup: **AB**.
- **F = C + AB**. {{neden: Karnaugh haritasındaki en büyük gruplardan sade çarpım toplamını oku}}

**Örnek 2**: F = Σm(0, 2, 4, 5, 6). C = 0 sütunları (0, 2, 4, 6) sarma ile 4'lü: **C'**; 4, 5: **AB'** ⇒ **F = C' + AB'**. {{neden:  ¦ Haritada kenardan sarmayla dörtlü ve ikili grupların terimlerini çıkar ¦ Bulunan grup terimlerini toplayarak en sade SOP ifadesini yaz}}

**Örnek 3** (dört köşe): F(A, B, C, D) = Σm(0, 2, 8, 10) — dört köşe sarma ile tek grup: **B'D'**.

## 3. Asal ve esas asal implikant

- **İmplikant**: fonksiyonun 1'lerini kapsayan herhangi bir grup.
- **Asal implikant (PI)**: daha büyük bir gruba genişletilemeyen grup.
- **Esas asal implikant (EPI)**: başka hiçbir asal implikantın kapsamadığı **en az bir 1**'i kapsayan asal implikant. EPI'ler sonuçta
  **mutlaka** bulunur.

**Sistematik yöntem**:
1. Tüm asal implikantları bul.
2. Esas olanları seç.
3. Kalan 1'leri en az sayıda (ve en büyük) asal implikantla kapsa.

**Örnek 4**: F = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14). {{neden: -}}
- Asal implikantlar: B'C' (0, 1, 8, 9), B'D' (0, 2, 8, 10), CD' (2, 6, 10, 14), A'C'D (1, 5), A'BD (5, 7), A'BC (6, 7).
- Esas: **B'C'** (9'u yalnızca o kapsar), **CD'** (14'ü yalnızca o kapsar).
- Kalan: 5 ve 7 ⇒ ikisini birden **A'BD** kapsar.
- **F = B'C' + CD' + A'BD** (7 literal). B'D' asal ama gereksizdir. {{neden: Tüm birleri kapsayan en az terimli esas asal implikantları topla}}

**Örnek 5** (birden çok en sade çözüm): F = Σm(0, 1, 2, 5, 6, 7) (3 değişken) — esas implikant yoktur;
A'B' + BC' + AC ve A'C' + B'C + AB eşit derecede sadedir.

## 4. POS sadeleştirme

**0**'lar gruplanır ⇒ F' için SOP bulunur ⇒ De Morgan ile F = (F')'.
Kısayol: her 0 grubu bir **toplam terimi** verir; grupta sabit kalan değişken **0 ise düz, 1 ise tümlenmiş** yazılır. {{neden: Karnaugh haritasında sıfır hücrelerinden en büyük grupları oluştur ¦ Sıfır gruplarının çarpım toplamını tümleyen fonksiyon olarak yaz ¦ Tümleyeni yeniden tümleyip De Morgan ile POS biçimine çevir}}

**Örnek 6**: F = Σm(0, 1, 2, 3, 4, 6) (3 değişken) ⇒ 0'lar: 5, 7 ⇒ grup (AC = 11) ⇒ F' = AC ⇒ **F = A' + C'**. {{neden:  ¦ Minterim listesinde yer almayan sıfır hücrelerini belirle ¦ Sıfır hücrelerini tek ikili grupta birleştirip sabit değişkenleri oku ¦ Sıfır grubunun çarpım terimini tümleyen fonksiyon olarak yaz ¦ De Morgan kuralıyla tümleyeni alarak POS sonucunu elde et}}

**Örnek 7**: F(A, B, C, D) = Σm(0, 1, 2, 8, 9, 10) ⇒ 0'lardan: **F = B'(C' + D')**. Aynı fonksiyonun SOP'si B'C' + B'D'
(4 literal); POS 3 literal ⇒ POS daha ucuz. {{neden:  ¦ Sıfır hücrelerini gruplayıp De Morgan ile POS ifadesini çıkar ¦ İki biçimdeki toplam literal sayılarını karşılaştır ¦ Daha az literal daha az kapı girişi gerektirir}}

> 💡 Hem SOP hem POS bulunup daha az literal veren seçilir.

## 5. Önemsiz (don't care) durumlar

Hiç oluşmayacak girişler (ör. BCD'de 10–15) veya çıkışın önemsiz olduğu durumlar **d** (veya X) ile işaretlenir. d'ler **işe yarıyorsa
1 gibi**, yaramıyorsa 0 gibi kullanılır; gruplanmak zorunda değildir, tek başına grup oluşturmaz.

**Örnek 8**: BCD rakamı ≥ 5 ise 1: F = Σm(5, 6, 7, 8, 9) + d(10–15).
- 8, 9, (10–15) ⇒ 8'li grup: **A**.
- 5, 7, (13, 15) ⇒ **BD**; 6, 7, (14, 15) ⇒ **BC**.
- **F = A + BD + BC** (d olmadan: AB'C' + A'BD + A'BC — çok daha pahalı).

**Örnek 9**: F = Σm(1, 3, 7, 11, 15) + d(0, 2, 5) ⇒ **CD + A'B'** veya **CD + A'D** (iki eşdeğer çözüm). {{neden:  ¦ Önemsiz hücreleri grupları büyütmek için kullanarak iki farklı kaplama oluştur}}

## 6. Sınavda dikkat

- Hücre numaralarını haritaya Gray sırasına göre yerleştir.
- Sarma ve dört köşe gruplarını unutma.
- Tek başına kalan 1'i en büyük mümkün grupla al (komşularına bak).
- Önce esas implikantları seç; sonra kalanları.
- Sonucu birkaç minterimle kontrol et.

## Sınavda nasıl çıkar?

- 3 veya 4 değişkenli Σm verilip en sade SOP isteme (en sık).
- Aynı fonksiyonun en sade POS'u; SOP ile karşılaştırma.
- Önemsiz durumlarla sadeleştirme (BCD girişli devreler).
- Asal ve esas asal implikantları listeleme.
