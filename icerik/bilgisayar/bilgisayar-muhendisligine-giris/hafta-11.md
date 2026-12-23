# 11. Hafta: Veritabanlarına Giriş

## kolay

? coktan
Bir tablodaki her satırı benzersiz biçimde tanımlayan sütuna ne ad verilir?
* Birincil anahtar
- Yabancı anahtar
- İndeks
- Öznitelik
- Etki alanı
> NULL olamaz ve tekrar edemez.

? coktan
SQL'de sonuçları azalan sırada sıralamak için hangi ifade kullanılır?
- SORT DESC
* ORDER BY … DESC
- GROUP BY … DESC
- ORDER … DOWN
- WHERE DESC
> Varsayılan ASC'dir.

? coktan
Aşağıdakilerden hangisi bir toplama (aggregate) fonksiyonu değildir?
- COUNT
- AVG
* LIKE
- MAX
- SUM
> LIKE bir desen karşılaştırma işlecidir.

? coktan
Öğrenci ile ders arasındaki çoka çok (N–N) ilişki ilişkisel modelde nasıl gösterilir?
- Öğrenci tablosuna ders sütunları eklenir
- Tek bir tabloda birleştirilir
- Yalnızca yabancı anahtar olmadan
* Her iki tablonun anahtarlarını içeren bir ara tabloyla
- Gösterilemez
> Kayit(no, kod, notu) gibi.

? coktan
"Havale sırasında bir hesaptan para düşüp diğerine eklenmezse işlem tamamen geri alınmalıdır" kuralı ACID'in hangi özelliğidir?
- Tutarlılık
- Yalıtım
- Kalıcılık
- Bütünlük
* Atomiklik
> Hep ya da hiç.

? dy
DELETE FROM Ogrenci; komutu (WHERE olmadan) tablodaki tüm satırları siler.
= doğru
> WHERE unutulması en tehlikeli SQL hatalarındandır.

? klasik
Veri ile bilgi arasındaki farkı örnekle açıklayınız. Verileri ayrı dosyalarda tutmak yerine bir veritabanı yönetim sistemi kullanmanın dört üstünlüğünü yazınız.
= Veri işlenmemiş gerçeklerdir (ör. 85, "Ayşe", "BM101"); bilgi verinin işlenip anlam kazanmış hâlidir (ör. "Ayşe BM101 dersinden 85 alarak sınıf ortalamasının üstünde kaldı"). VTYS üstünlükleri: (1) veri tekrarının azaltılması ve tutarlılık (adres tek yerde güncellenir), (2) birden çok kullanıcının eşzamanlı ve güvenli erişimi, (3) yetkilendirme ve güvenlik, (4) yedekleme ve hata sonrası kurtarma, (5) SQL gibi güçlü sorgu dili ve bütünlük kısıtları. Puanlama: veri–bilgi 4, dört üstünlük 1,5'er.
> Dosya tabanlı sistemlerde aynı veri farklı dosyalarda farklı değerlerle kalabilir (tutarsızlık).

? klasik
Birincil anahtar, yabancı anahtar ve bileşik anahtar kavramlarını açıklayınız. Ogrenci(no, ad, bolum), Ders(kod, ad, kredi) ve Kayit(no, kod, notu) tablolarında anahtarları belirleyip gerekçelendiriniz.
= Birincil anahtar (PK): satırı benzersiz tanımlar, NULL ve tekrar içermez. Yabancı anahtar (FK): başka tablonun PK'sine başvurur, var olmayan bir kayda başvuruyu engeller (başvuru bütünlüğü). Bileşik anahtar: birden çok sütunun birlikte oluşturduğu anahtar. Ogrenci: PK = no. Ders: PK = kod. Kayit: no → Ogrenci.no ve kod → Ders.kod yabancı anahtarlardır; bir öğrenci bir dersi bir kez alacağı için PK = (no, kod) bileşik anahtardır. Puanlama: üç tanım 2'şer, tablolar 4.
> Öğrenci bir dersi tekrar alabiliyorsa anahtara dönem sütunu da eklenmelidir.

? klasik
Aşağıdaki ilişkilerin türünü (1–1, 1–N, N–N) belirleyiniz ve tablolarla nasıl gerçekleneceğini açıklayınız: (a) bölüm – öğrenci, (b) öğrenci – ders, (c) kişi – TC kimlik kartı, (d) müşteri – sipariş.
= (a) 1–N: bir bölümde çok öğrenci, her öğrenci bir bölümde ⇒ Ogrenci tablosuna bolum_id yabancı anahtarı. (b) N–N ⇒ ara tablo Kayit(ogrenci_no, ders_kod, …). (c) 1–1 ⇒ kimlik bilgileri aynı tabloda ya da birine benzersiz (UNIQUE) yabancı anahtar. (d) 1–N ⇒ Siparis tablosunda musteri_id yabancı anahtarı. Puanlama: her şık 2,5.
> 1–N ilişkide yabancı anahtar her zaman "çok" tarafındaki tabloya konur.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre BM bölümündeki ve genel not ortalaması 3'ten büyük öğrencilerin adlarını not ortalamasına göre büyükten küçüğe listeleyen SQL sorgusunu yazınız ve sonucunu veriniz.
= `SELECT ad FROM Ogrenci WHERE bolum = 'BM' AND gno > 3 ORDER BY gno DESC;` BM öğrencileri: Ayşe 3.40, Mehmet 2.75, Elif 3.10; gno > 3 olanlar Ayşe ve Elif ⇒ sonuç: Ayşe, Elif. Puanlama: SELECT/FROM 2, WHERE 4, ORDER BY 2, sonuç 2.
> Metin sabitleri tek tırnakla yazılır.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre (a) öğrenci sayısını, (b) en yüksek ve en düşük not ortalamasını, (c) tüm öğrencilerin ortalama gno değerini bulan SQL sorgularını yazınız ve sonuçlarını veriniz.
= (a) `SELECT COUNT(*) FROM Ogrenci;` ⇒ 6. (b) `SELECT MAX(gno), MIN(gno) FROM Ogrenci;` ⇒ 3.85 ve 2.10. (c) `SELECT AVG(gno) FROM Ogrenci;` ⇒ (3.40 + 2.75 + 3.85 + 2.10 + 3.10 + 2.95) / 6 = 18.15 / 6 = 3.025. Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Tüm satırları saymak için COUNT fonksiyonunu kullan ¦  ¦ En büyük ve en küçük gno için MAX ve MIN kullan ¦  ¦ Ortalama gno için AVG kümeleme fonksiyonunu kullan ¦ Tüm gno değerlerini toplayıp öğrenci sayısına böl}}
> Toplama fonksiyonları birden çok satırdan tek bir değer üretir.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre aşağıdaki sorguların sonuçlarını bulunuz: (a) `SELECT ad, gno FROM Ogrenci WHERE gno BETWEEN 2.5 AND 3.2 ORDER BY ad;` (b) `SELECT ad FROM Ogrenci WHERE bolum IN ('EE', 'MAK');` (c) `SELECT ad FROM Ogrenci ORDER BY gno DESC LIMIT 3;`
= (a) gno 2.5 ile 3.2 arasında (sınırlar dahil): Mehmet 2.75, Elif 3.10, Burak 2.95; ada göre: Burak 2.95, Elif 3.10, Mehmet 2.75. (b) Zeynep, Can, Burak. (c) En yüksek üç gno: Zeynep (3.85), Ayşe (3.40), Elif (3.10). Puanlama: (a) 4, (b) 3, (c) 3.
> BETWEEN her iki sınırı da kapsar.

## orta

? coktan
WHERE ile HAVING arasındaki temel fark nedir?
* WHERE gruplamadan önce satırları, HAVING gruplamadan sonra grupları süzer
- İkisi aynıdır
- HAVING yalnızca metin sütunlarında kullanılır
- WHERE yalnızca JOIN ile kullanılır
- HAVING sıralama yapar
> Toplama fonksiyonlu koşullar HAVING'de yazılır.

? coktan
6 satırlı Ogrenci ve 4 satırlı Ders tablosu JOIN koşulu olmadan `SELECT * FROM Ogrenci, Ders;` ile birleştirilirse kaç satır döner?
- 6
* 24
- 10
- 4
- 0
> Kartezyen çarpım: 6 × 4.

? coktan
`WHERE ad LIKE 'A%'` koşulu hangi adları seçer?
- İçinde A geçen
- A ile biten
* A ile başlayan
- Yalnızca "A"
- İki harfli
> % herhangi uzunlukta dizgiyi temsil eder.

? coktan
Kayit tablosunda var olmayan bir öğrenci numarasıyla satır eklenmesini engelleyen kısıt hangisidir?
- Birincil anahtar
- UNIQUE
- CHECK
* Yabancı anahtar (başvuru bütünlüğü)
- DEFAULT
> FK, Ogrenci.no'da bulunmayan değeri reddeder.

? coktan
LEFT JOIN ile INNER JOIN arasındaki fark nedir?
- Fark yoktur
- LEFT JOIN yalnızca eşleşmeyenleri getirir
- INNER JOIN Kartezyen çarpım yapar
- LEFT JOIN sağdaki tüm satırları getirir
* LEFT JOIN soldaki tablonun eşleşmeyen satırlarını da (NULL ile) getirir
> INNER yalnızca eşleşenleri getirir.

? dy
`SELECT bolum, COUNT(*) FROM Ogrenci GROUP BY bolum;` sorgusu her bölüm için bir satır döndürür.
= doğru
> Gruplama sütunundaki her farklı değer bir gruptur.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre her bölümdeki öğrenci sayısını ve ortalama gno'yu bulan sorguyu yazınız ve sonucunu veriniz. Yalnızca en az 2 öğrencisi olan bölümleri listelemek için sorguyu nasıl değiştirirsiniz?
= `SELECT bolum, COUNT(*), AVG(gno) FROM Ogrenci GROUP BY bolum;` ⇒ BM: 3 öğrenci, (3.40 + 2.75 + 3.10)/3 ≈ 3.083; EE: 2, (3.85 + 2.10)/2 = 2.975; MAK: 1, 2.95. Değişiklik: sonuna `HAVING COUNT(*) >= 2` eklenir ⇒ BM ve EE. Bu koşul WHERE'e yazılamaz çünkü COUNT grup üzerinde hesaplanır. Puanlama: sorgu 3, sonuçlar 4, HAVING 3. {{neden: Bölüme göre gruplayıp her grubun sayısını ve ortalamasını al ¦ BM öğrencilerinin gno değerlerini toplayıp üçe böl ¦ EE ve MAK bölümlerinin ortalama gno değerlerini bul ¦ Grupları öğrenci sayısına göre süzmek için HAVING kullan ¦ Koşulu sağlayan bölümleri listele}}
> SELECT'te gruplanmamış bir sütun (ör. ad) toplama fonksiyonu olmadan yazılmamalıdır.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre herhangi bir dersten 60'ın altında not almış öğrencilerin adlarını, ders kodlarını ve notlarını listeleyen JOIN sorgusunu yazınız ve sonucunu veriniz.
= `SELECT o.ad, k.kod, k.notu FROM Ogrenci o JOIN Kayit k ON o.no = k.no WHERE k.notu < 60;` 60'ın altındaki kayıtlar: (2, BM201, 55), (4, FIZ101, 45) ⇒ Mehmet BM201 55, Can FIZ101 45. (Elif'in 60'ı dahil değildir.) Puanlama: JOIN ve ON 5, WHERE 2, sonuç 3.
> ON koşulu tabloları birleştirir, WHERE sonucu süzer.

? klasik
Ders(kod, ad, kredi) tablosu: (BM101, Programlama, 4), (MAT101, Matematik I, 5), (FIZ101, Fizik I, 4), (BM201, Veri Yapıları, 3). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre her dersin adını, kayıtlı öğrenci sayısını, ortalama notunu ve en yüksek notunu veren sorguyu yazınız; sonucu ders adına göre sıralı veriniz.
= `SELECT d.ad, COUNT(*), AVG(k.notu), MAX(k.notu) FROM Ders d JOIN Kayit k ON d.kod = k.kod GROUP BY d.kod, d.ad ORDER BY d.ad;` Fizik I: 2 öğrenci, (88 + 45)/2 = 66.5, en yüksek 88. Matematik I: 4, (72 + 95 + 60 + 70)/4 = 74.25, 95. Programlama: 3, (85 + 64 + 78)/3 ≈ 75.67, 85. Veri Yapıları: 1, 55, 55. Puanlama: sorgu 4, dört satır 1,5'er. {{neden: Tabloları ders koduyla birleştirip grupla ve Fizik I istatistiklerini bul ¦ Matematik I kayıtlarının sayısını, ortalamasını ve en yükseğini bul ¦ Programlama kayıtlarının sayısını, ortalamasını ve en yükseğini bul}}
> Gruplama ders koduna göre yapılır; ad da SELECT'te olduğu için GROUP BY'a eklenir.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre not ortalaması tüm öğrencilerin ortalamasından yüksek olan öğrencileri alt sorgu ile listeleyiniz ve sonucu veriniz. Bu sorgunun neden `WHERE gno > AVG(gno)` biçiminde yazılamadığını açıklayınız.
= `SELECT ad FROM Ogrenci WHERE gno > (SELECT AVG(gno) FROM Ogrenci);` Ortalama 3.025 ⇒ Ayşe (3.40), Zeynep (3.85), Elif (3.10). WHERE satır satır değerlendirilir; AVG tüm satırlar üzerinde hesaplanan bir toplama fonksiyonu olduğundan WHERE içinde doğrudan kullanılamaz; önce alt sorguyla tek bir değer olarak hesaplanmalıdır. Puanlama: sorgu 4, sonuç 3, açıklama 3.
> Alt sorgu önce çalışır ve tek bir sayı döndürür.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre MAT101 dersini almamış öğrencilerin adlarını bulan sorguyu NOT IN ile yazınız ve sonucunu veriniz.
= `SELECT ad FROM Ogrenci WHERE no NOT IN (SELECT no FROM Kayit WHERE kod = 'MAT101');` MAT101 alanlar: 1, 3, 5, 6 ⇒ almayanlar no 2 ve 4 ⇒ Mehmet, Can. Puanlama: alt sorgu 4, NOT IN 3, sonuç 3.
> Aynı sonuç LEFT JOIN ve IS NULL ile de elde edilebilir.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu için aşağıdaki işlemleri yapan SQL komutlarını yazınız: (a) 7 numaralı, adı Deniz, bölümü BM, 1. sınıf, gno 3.25 olan öğrenciyi ekleme; (b) 4 numaralı öğrencinin sınıfını 2 yapma; (c) MAK bölümündeki öğrencileri silme. (c) komutunda WHERE unutulursa ne olur?
= (a) `INSERT INTO Ogrenci (no, ad, bolum, sinif, gno) VALUES (7, 'Deniz', 'BM', 1, 3.25);` (b) `UPDATE Ogrenci SET sinif = 2 WHERE no = 4;` (c) `DELETE FROM Ogrenci WHERE bolum = 'MAK';` WHERE unutulursa tablodaki tüm öğrenciler silinir (UPDATE'te de tüm satırlar güncellenir). Ayrıca silinen öğrenciye Kayit tablosunda başvuru varsa yabancı anahtar kısıtı silmeyi engelleyebilir. Puanlama: (a) 3, (b) 3, (c) 2, uyarı 2.
> Önemli değişikliklerden önce aynı WHERE koşuluyla SELECT çalıştırıp etkilenecek satırları görmek iyi bir alışkanlıktır.

## zor

? coktan
Ogrenci tablosunda gno değerleri 3.40, 2.75, 3.85, 2.10, 3.10, 2.95 ise `SELECT COUNT(*) FROM Ogrenci WHERE gno > (SELECT AVG(gno) FROM Ogrenci);` kaç döndürür?
* 3
- 2
- 4
- 6
- 1
> Ortalama 3.025; üç değer üstünde.

? coktan
Kayit tablosunda 10 satır ve 4 farklı ders kodu varsa `SELECT COUNT(*), COUNT(DISTINCT kod) FROM Kayit;` ne döndürür?
- 4, 10
* 10, 4
- 10, 10
- 4, 4
- 1, 4
> DISTINCT tekrar edenleri bir kez sayar.

? coktan
Hiç kaydı olmayan dersleri bulmak için en uygun yöntem hangisidir?
- Ders INNER JOIN Kayit
- Kayit LEFT JOIN Ders
* Ders LEFT JOIN Kayit … WHERE Kayit.no IS NULL
- Kartezyen çarpım
- GROUP BY Ders.kod HAVING COUNT(*) > 0
> Eşleşmeyen sol satırlarda sağ sütunlar NULL olur.

? coktan
Bir SQL sorgusunun mantıksal işlenme sırası hangisidir?
- SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY
- WHERE, FROM, SELECT, ORDER BY
- FROM, SELECT, WHERE, GROUP BY
* FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY
- ORDER BY, FROM, WHERE, SELECT
> Bu yüzden SELECT'teki takma ad WHERE'de kullanılamaz.

? coktan
Kullanıcı girdisini doğrudan SQL metnine ekleyen bir giriş formunda `' OR '1'='1` yazılması hangi saldırıya örnektir?
- Kaba kuvvet
- Oltalama
- Hizmet engelleme
- Ortadaki adam
* SQL enjeksiyonu
> Parametreli sorgular bu saldırıyı engeller.

? dy
Bir sütunda NULL değeri olan satırlar `WHERE sutun = NULL` koşuluyla seçilebilir.
= yanlış
> NULL karşılaştırması `IS NULL` ile yapılır.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Ders(kod, ad, kredi) tablosu: (BM101, Programlama, 4), (MAT101, Matematik I, 5), (FIZ101, Fizik I, 4), (BM201, Veri Yapıları, 3). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre her öğrencinin aldığı derslerin toplam kredisini bulan üç tablolu JOIN sorgusunu yazınız ve sonucu toplam krediye göre azalan sırada veriniz.
= `SELECT o.ad, SUM(d.kredi) FROM Ogrenci o JOIN Kayit k ON o.no = k.no JOIN Ders d ON d.kod = k.kod GROUP BY o.no, o.ad ORDER BY SUM(d.kredi) DESC;` Ayşe: BM101 4 + MAT101 5 = 9; Elif: 4 + 5 = 9; Zeynep: MAT101 5 + FIZ101 4 = 9; Mehmet: BM101 4 + BM201 3 = 7; Burak: MAT101 5; Can: FIZ101 4. Sonuç: Ayşe 9, Elif 9, Zeynep 9, Mehmet 7, Burak 5, Can 4. Puanlama: iki JOIN 4, gruplama 2, sonuç 4. {{neden: Üç tabloyu birleştirip öğrenciye göre grupla ve Ayşe'nin kredilerini topla ¦ Elif'in aldığı derslerin kredilerini topla ¦ Zeynep'in aldığı derslerin kredilerini topla ¦ Kalan öğrencilerin aldığı derslerin kredilerini topla}}
> Eşit değerlerin sırası için ek bir ORDER BY sütunu (ör. ad) verilmelidir.

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Ders(kod, ad, kredi) tablosu: (BM101, Programlama, 4), (MAT101, Matematik I, 5), (FIZ101, Fizik I, 4), (BM201, Veri Yapıları, 3). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre her öğrencinin kredi ağırlıklı not ortalamasını (Σ notu · kredi / Σ kredi) hesaplayan sorguyu yazınız. Ayşe, Mehmet ve Zeynep için sonucu elle hesaplayınız.
= `SELECT o.ad, SUM(k.notu * d.kredi) * 1.0 / SUM(d.kredi) FROM Ogrenci o JOIN Kayit k ON o.no = k.no JOIN Ders d ON d.kod = k.kod GROUP BY o.no, o.ad;` Ayşe: (85 · 4 + 72 · 5)/9 = (340 + 360)/9 = 700/9 ≈ 77.78. Mehmet: (64 · 4 + 55 · 3)/7 = (256 + 165)/7 = 421/7 ≈ 60.14. Zeynep: (95 · 5 + 88 · 4)/9 = (475 + 352)/9 = 827/9 ≈ 91.89. Puanlama: sorgu 4, üç hesap 2'şer. {{neden: Not ve kredi çarpımlarının toplamını toplam krediye böl ¦ Mehmet için ağırlıklı not toplamını toplam kredisine böl ¦ Zeynep için ağırlıklı not toplamını toplam kredisine böl}}
> 1.0 ile çarpmak, bazı VTYS'lerde tam sayı bölmesini önler.

? klasik
Ders(kod, ad, kredi) tablosu: (BM101, Programlama, 4), (MAT101, Matematik I, 5), (FIZ101, Fizik I, 4), (BM201, Veri Yapıları, 3). Kayit(no, kod, notu) tablosu: (1, BM101, 85), (1, MAT101, 72), (2, BM101, 64), (2, BM201, 55), (3, MAT101, 95), (3, FIZ101, 88), (4, FIZ101, 45), (5, BM101, 78), (5, MAT101, 60), (6, MAT101, 70). Bu tablolara göre yalnızca bir öğrencinin kayıtlı olduğu dersleri bulan sorguyu yazınız. Kayıtsız derslerin de (0 öğrenci) listelenmesini sağlamak için hangi JOIN türünü kullanmak gerekir? Sonucu veriniz.
= `SELECT d.ad, COUNT(k.no) FROM Ders d LEFT JOIN Kayit k ON d.kod = k.kod GROUP BY d.kod, d.ad HAVING COUNT(k.no) = 1;` ⇒ Veri Yapıları (yalnızca Mehmet). Kayıtsız dersleri görmek için LEFT JOIN kullanılır ve COUNT(*) yerine COUNT(k.no) sayılır; COUNT(k.no) NULL'ları saymadığından kayıtsız ders 0 olarak görünür (bu veride her dersin en az bir kaydı vardır). Puanlama: sorgu 5, LEFT JOIN ve COUNT açıklaması 3, sonuç 2.
> COUNT(*) satır sayar, COUNT(sütun) yalnızca NULL olmayan değerleri sayar.

? klasik
Bir e-ticaret sitesinde Musteri, Urun ve Siparis bilgileri tek bir tabloda tutulmaktadır: Siparis(siparis_no, musteri_ad, musteri_adres, urun_ad, urun_fiyat, adet). Bu tasarımın üç sorununu (güncelleme, ekleme, silme anomalileri) örnekle açıklayınız ve tabloları anahtarlarıyla birlikte daha iyi bir yapıya ayırınız.
= Güncelleme anomalisi: müşteri adresi her siparişte tekrarlanır; adres değişince tüm satırlar güncellenmezse tutarsızlık oluşur. Ekleme anomalisi: hiç siparişi olmayan bir ürün veya müşteri kaydedilemez. Silme anomalisi: bir müşterinin tek siparişi silinince müşteri bilgisi de kaybolur. İyi yapı: Musteri(musteri_id PK, ad, adres), Urun(urun_id PK, ad, fiyat), Siparis(siparis_no PK, musteri_id FK, tarih), SiparisKalemi(siparis_no FK, urun_id FK, adet; PK = (siparis_no, urun_id)). Puanlama: üç anomali 2'şer, yeni yapı 4.
> Bu ayrıştırma işlemine normalleştirme denir (Veritabanı Yönetim Sistemleri dersi).

? klasik
Bir web sitesinin giriş formu kullanıcı adı ve parolayı `"SELECT * FROM Kullanici WHERE ad = '" + ad + "' AND parola = '" + parola + "'"` biçiminde birleştirerek sorgu oluşturmaktadır. Parola alanına `' OR '1'='1` yazılırsa oluşan sorguyu yazınız ve neden tüm kullanıcıları döndürdüğünü açıklayınız. Bu açığı kapatmanın iki yolunu belirtiniz.
= Oluşan sorgu: `SELECT * FROM Kullanici WHERE ad = 'x' AND parola = '' OR '1'='1'`. AND, OR'dan önce değerlendirilir: (ad = 'x' AND parola = '') OR ('1' = '1'); ikinci kısım her zaman doğru olduğundan tüm satırlar döner ve saldırgan parolasız giriş yapar (SQL enjeksiyonu). Çözümler: (1) parametreli/hazırlanmış sorgular (`WHERE ad = ? AND parola = ?`), girdinin kod olarak değil veri olarak işlenmesi; (2) girdi doğrulama ve en az yetki ilkesi; ayrıca parolaların düz metin değil özet (hash) olarak saklanması. Puanlama: sorgu 3, açıklama 4, çözümler 3.
> SQL enjeksiyonu, web uygulamalarının en bilinen güvenlik açıklarından biridir (12. hafta).

## kolay

? klasik
Bir bankada A hesabından B hesabına 500 TL havale yapılmaktadır. Veritabanı işlemlerinin ACID özelliklerini (atomiklik, tutarlılık, yalıtım, kalıcılık) bu örnek üzerinden açıklayınız.
= Atomiklik: A'dan düşme ve B'ye ekleme birlikte ya tamamen yapılır ya hiç yapılmaz; arada elektrik kesilirse işlem geri alınır. Tutarlılık: işlem öncesi ve sonrası kurallar korunur (toplam para değişmez, bakiye negatif olamaz kuralı varsa ihlal edilmez). Yalıtım: aynı anda yapılan başka bir işlem (ör. A'dan para çekme) bu havalenin yarım kalmış ara durumunu görmez. Kalıcılık: işlem onaylandıktan (commit) sonra sistem çökse bile sonuç kaybolmaz. Puanlama: her özellik 2,5.
> İşlemler SQL'de BEGIN … COMMIT (veya hata durumunda ROLLBACK) ile gruplanır.

## orta

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Bu tabloya göre aşağıdaki sorguların sonuçlarını bulunuz: (a) `SELECT ad FROM Ogrenci WHERE ad LIKE '%e%';` (karşılaştırmada büyük-küçük harf ayrımı yapılmadığını varsayınız) (b) `SELECT sinif, COUNT(*) FROM Ogrenci GROUP BY sinif;` (c) `SELECT bolum, MAX(gno) FROM Ogrenci GROUP BY bolum;`
= (a) Büyük-küçük harf ayrımı yapılmadığı için adında e veya E geçenler: Ayşe, Mehmet, Zeynep, Elif (Can ve Burak elenir). (b) 1. sınıf 2 (Can, Elif), 2. sınıf 2 (Ayşe, Zeynep), 3. sınıf 2 (Mehmet, Burak). (c) BM 3.40, EE 3.85, MAK 2.95. Puanlama: (a) 4, (b) 3, (c) 3.
> LIKE'ın büyük-küçük harf davranışı veritabanına göre değişir; PostgreSQL'de duyarsız arama için ILIKE kullanılır.

## zor

? klasik
Ogrenci(no, ad, bolum, sinif, gno) tablosu: (1, Ayşe, BM, 2, 3.40), (2, Mehmet, BM, 3, 2.75), (3, Zeynep, EE, 2, 3.85), (4, Can, EE, 1, 2.10), (5, Elif, BM, 1, 3.10), (6, Burak, MAK, 3, 2.95). Ders(kod, ad, kredi) tablosu: (BM101, Programlama, 4), (MAT101, Matematik I, 5), (FIZ101, Fizik I, 4), (BM201, Veri Yapıları, 3). Bu iki tablo `SELECT * FROM Ogrenci, Ders;` ile JOIN koşulu olmadan birleştirilirse kaç satır ve kaç sütun döner? Bu sonucun neden genellikle hatalı olduğunu açıklayınız. Ogrenci tablosu 20.000, Ders tablosu 500 satır olsaydı satır sayısı ne olurdu?
= Kartezyen çarpım: her öğrenci her dersle eşleşir ⇒ 6 · 4 = 24 satır; sütun sayısı 5 + 3 = 8. Satırlar arasında anlamlı bir ilişki yoktur (öğrencinin almadığı derslerle de eşleşir); doğru sonuç için Kayit tablosu üzerinden ON koşuluyla birleştirme gerekir. 20.000 · 500 = 10.000.000 satır ⇒ hem yanlış hem çok maliyetli bir sorgu olur. Puanlama: satır ve sütun 4, açıklama 3, büyük örnek 3. {{neden:  ¦ İki tablonun satır sayılarını çarp ¦ İki tablonun sütun sayılarını topla ¦ Büyük tabloların satır sayılarını çarp ¦ }}
> JOIN koşulunu unutmak, üretim veritabanlarını yavaşlatan klasik bir hatadır.
