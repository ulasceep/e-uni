# Kanonik Biçimler

Bir Boole fonksiyonu sonsuz farklı ifadeyle yazılabilir; ama **tek** ve standart bir yazılışı vardır: minterimlerin toplamı veya
maksterimlerin çarpımı. Bu biçimler doğruluk tablosuyla birebir örtüşür, K-map'in ve programlanabilir mantığın (ROM, PLA) temelidir.
Bu hafta minterim/maksterim kavramlarını, Σm ve ΠM gösterimlerini, aralarındaki dönüşümleri, standart ve kanonik biçim farkını ve bir
ifadeyi kanonik biçime genişletmeyi işliyoruz.

## 1. Minterim ve maksterim

n değişkenli bir **minterim** (mᵢ): her değişkenin (düz veya tümlenmiş) **tam bir kez** geçtiği **çarpım** terimi; yalnızca bir satırda 1 olur.
**Maksterim** (Mᵢ): her değişkenin tam bir kez geçtiği **toplam** terimi; yalnızca bir satırda 0 olur.

Kural: minterimde 0 olan değişken tümlenir; maksterimde 1 olan değişken tümlenir.

| i | ABC | Minterim mᵢ | Maksterim Mᵢ |
|---|---|---|---|
| 0 | 000 | A'B'C' | A + B + C |
| 1 | 001 | A'B'C | A + B + C' |
| 2 | 010 | A'BC' | A + B' + C |
| 3 | 011 | A'BC | A + B' + C' |
| 4 | 100 | AB'C' | A' + B + C |
| 5 | 101 | AB'C | A' + B + C' |
| 6 | 110 | ABC' | A' + B' + C |
| 7 | 111 | ABC | A' + B' + C' |

**Mᵢ = mᵢ'** (De Morgan): örn. m₅' = (AB'C)' = A' + B + C' = M₅. {{neden: Minterimin tümleyenini De Morgan ile alarak karşılık gelen maksterimi bul}}

## 2. Kanonik SOP ve POS

- **Kanonik SOP** (minterimlerin toplamı): F'nin **1** olduğu satırların minterimleri toplanır. F = Σm(…).
- **Kanonik POS** (maksterimlerin çarpımı): F'nin **0** olduğu satırların maksterimleri çarpılır. F = ΠM(…).

**Örnek**: F(A, B, C) = 1 satırları 1, 4, 5, 6, 7.
- F = Σm(1, 4, 5, 6, 7) = A'B'C + AB'C' + AB'C + ABC' + ABC. {{neden: Her minterim indisini ikiliye çevirip çarpım terimi olarak topla}}
- F = ΠM(0, 2, 3) = (A + B + C)(A + B' + C)(A + B' + C'). {{neden: Her maksterim indisini ikiliye çevirip toplam terimi olarak çarp}}

## 3. Dönüşümler

| Elinde | İstenen | Yöntem |
|---|---|---|
| F = Σm(S) | F = ΠM | **Kalan indisler**: ΠM(tümleyen küme) |
| F = Σm(S) | F' = Σm | F' = Σm(kalan indisler) |
| F = Σm(S) | F' = ΠM | F' = ΠM(S) |

Örnek (n = 3): F = Σm(1, 3, 5, 6, 7) ⇒ F = ΠM(0, 2, 4); F' = Σm(0, 2, 4) = ΠM(1, 3, 5, 6, 7). {{neden:  ¦ Eksik minterim indislerini alarak fonksiyonun maksterim çarpımını yaz ¦ Tümleyen fonksiyon için minterim ve maksterim kümelerini yer değiştir}}

> ⚠️ Kalan indisler, toplam 2ⁿ satıra göre bulunur; 4 değişkende 0–15.

## 4. İfadeyi kanonik biçime genişletme

**SOP'yi minterimlere**: eksik değişkeni (x + x') ile çarp.
F = A + B'C = A(B + B')(C + C') + (A + A')B'C = ABC + ABC' + AB'C + AB'C' + AB'C + A'B'C
= Σm(1, 4, 5, 6, 7) (tekrar eden AB'C bir kez yazılır). {{neden: Terimleri eksik değişkenlerin tümleyenli toplamıyla çarpıp dağıtarak minterimleri elde et}}

Hızlı yol: A ⇒ 1xx ⇒ 4, 5, 6, 7; B'C ⇒ x01 ⇒ 1, 5. Birleşim {1, 4, 5, 6, 7}.

**POS'u maksterimlere**: eksik değişkeni xx' olarak ekle ve ikinci dağılma kuralını kullan.
F = (A + B)(B' + C) ⇒ (A + B) = (A + B + CC') = (A + B + C)(A + B + C') = M₀M₁;
(B' + C) = (AA' + B' + C) = (A + B' + C)(A' + B' + C) = M₂M₆ ⇒ F = ΠM(0, 1, 2, 6) = Σm(3, 4, 5, 7). {{neden:  ¦ Eksik C değişkenini çarpım olarak ekleyip ikinci dağılmayla maksterimlere ayır ¦ Eksik A değişkenini çarpım olarak ekleyip ikinci dağılmayla maksterimlere ayır ¦ Bulunan maksterimleri birleştirip kalan indislerden minterim biçimini yaz}}

Hızlı yol (maksterim için): (A + B) 0 olur ⇔ A = 0, B = 0 ⇒ 00x ⇒ 0, 1; (B' + C) 0 ⇔ B = 1, C = 0 ⇒ x10 ⇒ 2, 6. {{neden: Toplam terimini sıfır yapan değişken değerlerini belirle ¦ Eksik değişkenin hem sıfır hem bir olabileceğini göster ¦ İlk terimin indislerini yazıp ikinci terimi sıfırlayan değerleri bul ¦ Eksik A değişkenini serbest bırakarak ikili kalıbı yaz ¦ Serbest bitin iki değeri için oluşan maksterim indislerini oku}}

## 5. Standart ve kanonik biçim farkı

- **Standart SOP**: çarpım terimlerinin toplamı; terimlerde tüm değişkenler bulunmak zorunda değil (F = A + B'C).
- **Kanonik SOP**: her terim minterim.
- Standart biçim daha ucuzdur; kanonik biçim tektir (iki fonksiyonun eşitliği kanonik biçimleriyle kontrol edilir).
- Ne SOP ne POS olan ifadeler (F = A(B + CD)) iki biçime dönüştürülebilir.

**İki seviyeli gerçekleme**: SOP → AND-OR; POS → OR-AND.

## 6. Doğruluk tablosundan fonksiyon

Sözel problem → tablo → Σm. Örnek: 3 bitlik sayı (ABC) asal sayı (2, 3, 5, 7) ise F = 1 ⇒ F = Σm(2, 3, 5, 7) = ΠM(0, 1, 4, 6). {{neden:  ¦ Asal indisleri minterim, kalan indisleri maksterim kümesi olarak yaz}}

## 7. Diğer iki değişkenli fonksiyonlar

n değişkenli 2^(2ⁿ) fonksiyon vardır; 2 değişkende 16. Bunların içinde AND, OR, XOR, NAND, NOR, XNOR, ima (x' + y), yasaklama (xy'),
sabitler ve aktarma (x, y, x', y') bulunur.

## Sınavda nasıl çıkar?

- Doğruluk tablosundan Σm ve ΠM yazma; minterim/maksterim ifadeleri.
- Standart ifadeyi kanonik biçime genişletme.
- Σm ↔ ΠM, F ↔ F' dönüşümleri.
- Sözel problemden (asal sayı, çoğunluk, karşılaştırma) kanonik biçim.
