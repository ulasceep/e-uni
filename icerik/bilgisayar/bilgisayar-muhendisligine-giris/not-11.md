# Veritabanlarına Giriş

Bir üniversitenin öğrenci bilgi sistemi, bir bankanın hesapları, e-üni'deki sorular ve deneme sonuçları… Hepsi **veritabanlarında**
saklanır. Bu hafta veri–bilgi ayrımını, dosya sistemlerine göre veritabanının üstünlüklerini, **ilişkisel modeli** (tablo, satır,
sütun, anahtar) ve temel **SQL** sorgularını (SELECT, WHERE, ORDER BY, toplama fonksiyonları, GROUP BY, JOIN) öğreniyoruz.

## 1. Veri, bilgi, veritabanı

- **Veri**: işlenmemiş gerçekler (85, "Ayşe", "BM101"). **Bilgi**: işlenmiş, anlamlı veri ("Ayşe BM101'den 85 aldı, sınıf ortalamasının üstünde").
- **Veritabanı**: ilişkili verilerin düzenli topluluğu. **VTYS** (DBMS): veritabanını yöneten yazılım (PostgreSQL, MySQL, SQLite, Oracle).
- Dosya sistemine göre üstünlükler: **veri tekrarının azalması**, **tutarlılık**, eşzamanlı erişim, güvenlik/yetkilendirme,
  yedekleme-kurtarma, sorgu dili.
- **ACID** (işlem/transaction özellikleri): **A**tomiklik (hep ya da hiç), **C**onsistency (tutarlılık), **I**solation (yalıtım),
  **D**urability (kalıcılık). Örnek: havalede bir hesaptan düşüp diğerine eklenmeme durumu atomiklikle önlenir.

## 2. İlişkisel model

**Tablo (ilişki)** = satırlar (**kayıt**, tuple) × sütunlar (**alan**, öznitelik). Her sütunun bir **veri tipi/etki alanı** vardır.

- **Birincil anahtar (PK)**: her satırı benzersiz tanımlayan sütun(lar); NULL olamaz, tekrar edemez (öğrenci no, TC kimlik no).
- **Aday anahtar**: PK olabilecek her sütun. **Bileşik anahtar**: birden çok sütundan oluşan anahtar ((no, kod)).
- **Yabancı anahtar (FK)**: başka tablonun PK'sine başvuran sütun; **başvuru bütünlüğü** sağlar (var olmayan öğrenciye kayıt yapılamaz).
- **İlişki türleri**: 1–1 (kişi–pasaport), 1–N (bölüm–öğrenci), N–N (öğrenci–ders; ara tablo **Kayit** ile çözülür).

**Örnek veritabanı** (bu haftanın soruları bunu kullanır):

**Ogrenci**(no PK, ad, bolum, sinif, gno)

| no | ad | bolum | sinif | gno |
|---|---|---|---|---|
| 1 | Ayşe | BM | 2 | 3.40 |
| 2 | Mehmet | BM | 3 | 2.75 |
| 3 | Zeynep | EE | 2 | 3.85 |
| 4 | Can | EE | 1 | 2.10 |
| 5 | Elif | BM | 1 | 3.10 |
| 6 | Burak | MAK | 3 | 2.95 |

**Ders**(kod PK, ad, kredi): BM101 Programlama 4 · MAT101 Matematik I 5 · FIZ101 Fizik I 4 · BM201 Veri Yapıları 3

**Kayit**(no FK, kod FK, notu), PK = (no, kod):
(1, BM101, 85) (1, MAT101, 72) (2, BM101, 64) (2, BM201, 55) (3, MAT101, 95) (3, FIZ101, 88) (4, FIZ101, 45) (5, BM101, 78)
(5, MAT101, 60) (6, MAT101, 70)

## 3. Temel SQL

```sql
SELECT sütunlar FROM tablo
WHERE koşul           -- satır süzme
GROUP BY sütun        -- gruplama
HAVING grup_koşulu    -- grup süzme
ORDER BY sütun DESC   -- sıralama (varsayılan ASC)
LIMIT n;
```

- `SELECT ad FROM Ogrenci WHERE bolum = 'BM' AND gno > 3 ORDER BY gno DESC;` ⇒ Ayşe, Elif.
- Koşul işleçleri: `=, <>, <, >, BETWEEN 2.5 AND 3.2, IN ('BM','EE'), LIKE 'A%'` (% herhangi dizgi, _ tek karakter), `IS NULL`.
- **Toplama fonksiyonları**: `COUNT, SUM, AVG, MIN, MAX`. `SELECT AVG(gno) FROM Ogrenci;` ⇒ 3,025.
- **GROUP BY**: `SELECT bolum, COUNT(*), AVG(gno) FROM Ogrenci GROUP BY bolum;` ⇒ BM 3 · 3,083; EE 2 · 2,975; MAK 1 · 2,95.
- **WHERE – HAVING farkı**: WHERE gruplamadan önce satırları, HAVING gruplamadan sonra grupları süzer
  (`HAVING COUNT(*) >= 2` ⇒ BM, EE).
- **Alt sorgu**: `SELECT ad FROM Ogrenci WHERE gno > (SELECT AVG(gno) FROM Ogrenci);` ⇒ Ayşe, Zeynep, Elif.

## 4. JOIN'e giriş

```sql
SELECT o.ad, k.kod, k.notu
FROM Ogrenci o JOIN Kayit k ON o.no = k.no
WHERE k.notu < 60;        -- Mehmet BM201 55, Can FIZ101 45
```

- **INNER JOIN**: iki tabloda eşleşen satırlar. **LEFT JOIN**: soldaki tüm satırlar, eşleşme yoksa NULL.
- JOIN koşulu unutulursa **Kartezyen çarpım** oluşur: 6 öğrenci × 4 ders = 24 satır.
- Üç tablo: `Ogrenci JOIN Kayit ON … JOIN Ders ON …` ⇒ öğrenci başına toplam kredi, ağırlıklı ortalama.

**Diğer komutlar**: `INSERT INTO`, `UPDATE … SET … WHERE`, `DELETE FROM … WHERE` (WHERE unutulursa **tüm** satırlar etkilenir!),
`CREATE TABLE`.

**SQL enjeksiyonu:** kullanıcı girdisi sorguya metin olarak eklenirse girdi SQL kodu gibi çalışabilir (ör. `' OR '1'='1`). Önlem: parametreli sorgu (`WHERE ad = ? AND parola = ?`).

## Sınavda nasıl çıkar?

- Veri/bilgi, VTYS üstünlükleri, ACID.
- PK, FK, bileşik anahtar; ilişki türleri ve N–N ara tablosu.
- Verilen tablolar üzerinde sorgu yazma ve sorgunun sonucunu bulma.
- GROUP BY/HAVING, toplama fonksiyonları, JOIN sonucu.
