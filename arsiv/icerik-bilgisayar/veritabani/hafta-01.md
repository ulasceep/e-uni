# 1. Hafta: Veritabanı Sistemlerine Giriş

## kolay

? coktan
Veritabanı yönetim sistemi (VTYS) nedir?
- Bir işletim sistemi
* Veritabanını tanımlamayı, oluşturmayı, sorgulamayı ve paylaşmayı sağlayan yazılım sistemi
- Bir programlama dili
- Bir dosya biçimi
- Bir donanım bileşeni
> Örnekler: PostgreSQL, MySQL, Oracle, SQL Server.

? coktan
Dosya tabanlı sistemlere göre VTYS nin avantajlarından biri hangisidir?
- Her uygulamanın kendi veri dosyalarını tutması
* Veri tekrarının ve tutarsızlığın azaltılması
- Daha az güvenlik
- Eşzamanlı erişimin engellenmesi
- Verilerin programa gömülmesi
> Merkezî denetim sayesinde aynı veri tek yerde tutulur.

? coktan
Üst veri (metadata) veya veri sözlüğü (catalog) ne içerir?
- Kullanıcıların kişisel verilerini
* Tabloların, sütunların, veri tiplerinin ve kısıtların tanımlarını
- Yalnızca yedekleri
- Uygulama kaynak kodunu
- Ağ ayarlarını
> VTYS kendini tanımlayan (self-describing) bir yapıdadır.

? coktan
Üç şema mimarisinin katmanları hangileridir?
* Dış (görünüm), kavramsal (mantıksal) ve iç (fiziksel) seviye
- Sunucu, istemci ve ağ
- Tablo, satır ve sütun
- Donanım, işletim sistemi ve uygulama
- Giriş, işlem ve çıkış
> ANSI/SPARC mimarisi olarak da bilinir.

? coktan
Veritabanı yöneticisinin (DBA) temel görevi nedir?
- Yalnızca web sayfası tasarlamak
* Veritabanına erişimi yetkilendirmek, performansı izlemek, yedekleme ve kurtarmayı yönetmek
- Yalnızca veri girmek
- Donanım üretmek
- Derleyici yazmak
> Son kullanıcılar ise veritabanını sorgulayan ve güncelleyen kişilerdir.

? dy
VTYS, birden çok kullanıcının aynı veriye eşzamanlı ve tutarlı biçimde erişmesini sağlar.
= doğru
> Eşzamanlılık denetimi (concurrency control) bunu sağlar.

? dy
Veritabanı şeması (schema) sık sık değişir, veritabanı örneği (instance) ise nadiren değişir.
= yanlış
> Tersidir: şema yapıdır ve nadiren değişir; örnek (anlık veri) sürekli değişir.

? klasik
Bir üniversitenin öğrenci işleri, kütüphane ve muhasebe birimlerinin kendi ayrı dosya sistemlerini kullandığını düşününüz. Bu yaklaşımın doğurduğu en az dört sorunu örneklerle açıklayınız ve VTYS nin bu sorunları nasıl çözdüğünü belirtiniz.
= Veri tekrarı ve tutarsızlık: öğrencinin adresi üç birimde ayrı tutulur; biri güncellenip diğerleri güncellenmezse tutarsızlık olur. VTYS: veri tek yerde tutulur. Veriye erişim güçlüğü: "borcu olan ve kitap iade etmeyen öğrenciler" sorgusu için yeni program yazmak gerekir. VTYS: SQL gibi sorgu dilleri. Bütünlük sorunları: "not 0–100 arasında olmalı" kuralı her programa gömülür. VTYS: kısıtlar merkezî tanımlanır. Eşzamanlı erişim ve tutarlılık: iki memur aynı anda harç kaydını güncellerse biri kaybolabilir. VTYS: transaction ve eşzamanlılık denetimi. Güvenlik: kütüphane personeli maaş verilerini görmemeli. VTYS: kullanıcı yetkilendirme. Puanlama: her sorun örnek ve çözümüyle (4 × 2,5).
> Atomiklik ve çökme sonrası kurtarma da VTYS nin önemli katkılarıdır.

## orta

? coktan
Mantıksal veri bağımsızlığı ne demektir?
* Kavramsal şema değiştiğinde (ör. yeni sütun eklendiğinde) dış şemaların ve uygulamaların değiştirilmesine gerek kalmaması
- Disk değiştiğinde verilerin korunması
- Fiziksel dosya düzeni değiştiğinde kavramsal şemanın değişmemesi
- Verilerin şifrelenmesi
- Verilerin farklı sunuculara dağıtılması
> Fiziksel veri bağımsızlığı ise iç şemadaki değişikliklerin kavramsal şemayı etkilememesidir.

? coktan
Bir tabloya yeni bir indeks eklemek, uygulama sorgularını değiştirmeyi gerektirmiyorsa bu hangi bağımsızlığın örneğidir?
- Mantıksal veri bağımsızlığı
* Fiziksel veri bağımsızlığı
- Program-veri bağımlılığı
- Dış şema bağımsızlığı
- Ağ bağımsızlığı
> İndeks iç (fiziksel) seviyededir.

? coktan
DDL ve DML arasındaki fark nedir?
- DDL veri sorgular, DML yapı tanımlar
* DDL şema yapısını tanımlar (CREATE, ALTER); DML verileri işler (SELECT, INSERT, UPDATE, DELETE)
- İkisi aynıdır
- DML yalnızca yönetici tarafından kullanılır
- DDL yalnızca indeksleri tanımlar
> DCL (GRANT, REVOKE) ise yetkilendirme komutlarıdır.

? coktan
VTYS de sorgu işlemcisinin (query processor) görevi nedir?
- Disk bloklarını biçimlendirmek
* Sorguyu ayrıştırmak, en uygun yürütme planını seçmek (optimizasyon) ve yürütmek
- Kullanıcı şifrelerini saklamak
- Ağ bağlantılarını yönetmek
- Yedek almak
> Depolama yöneticisi ise verilerin diskteki saklanmasından sorumludur.

? coktan
Hangisi VTYS kullanmanın uygun olmayabileceği bir durumdur?
- Çok kullanıcılı bankacılık sistemi
- Üniversite öğrenci bilgi sistemi
* Çok küçük, tek kullanıcılı ve gerçek zamanlı kısıtları olan gömülü bir uygulama
- E-ticaret sitesi
- Hastane kayıt sistemi
> VTYS nin ek maliyeti (yazılım, donanım, yönetim) bu durumda gereksiz olabilir.

? dy
Görünümler (views), üç şema mimarisinde dış seviyeye karşılık gelir.
= doğru
> Her kullanıcı grubu verinin kendine uygun bir görünümünü görür.

? dy
Fiziksel veri bağımsızlığını sağlamak, mantıksal veri bağımsızlığını sağlamaktan daha zordur.
= yanlış
> Mantıksal bağımsızlık daha zordur; çünkü uygulamalar veri yapısına daha sıkı bağlıdır.

? klasik
Üç şema mimarisini çizerek açıklayınız. Mantıksal ve fiziksel veri bağımsızlığını bu mimari üzerinden birer örnekle gösteriniz.
= Dış seviye: kullanıcı gruplarına özel görünümler (ör. öğrenci kendi notlarını görür). Kavramsal seviye: tüm veritabanının mantıksal yapısı (tablolar, ilişkiler, kısıtlar). İç seviye: verilerin fiziksel saklanması (dosya düzeni, indeksler, sıkıştırma). Seviyeler arasındaki eşlemeler (dış/kavramsal ve kavramsal/iç) VTYS tarafından tutulur. Mantıksal bağımsızlık örneği: ogrenci tablosuna e_posta sütunu eklenir; bu sütunu kullanmayan görünümler ve uygulamalar değişmez (yalnızca dış/kavramsal eşleme güncellenir). Fiziksel bağımsızlık örneği: ogrenci tablosu için B+ ağaç indeksi eklenir veya tablo başka bir diske taşınır; kavramsal şema ve sorgular değişmez (yalnızca kavramsal/iç eşleme güncellenir). Puanlama: üç seviye (4), eşlemeler (2), iki örnek (4).
> Veri bağımsızlığı, eşlemelerin VTYS tarafından yönetilmesi sayesinde sağlanır.

## zor

? coktan
"Program-veri bağımsızlığı" kavramı neyi ifade eder?
- Programların veri olmadan çalışması
* Veri yapısının tanımının katalogda tutulması sayesinde, depolama yapısı değiştiğinde programların değiştirilmemesi
- Programların veritabanından ayrı sunucuda çalışması
- Verilerin program koduna gömülmesi
- Programların derlenmemesi
> Dosya sistemlerinde kayıt yapısı programın içinde tanımlandığından bu bağımsızlık yoktur.

? coktan
İki katmanlı (istemci-sunucu) mimariye göre üç katmanlı mimaride ek olarak ne bulunur?
- Bir ikinci veritabanı
* İstemci ile veritabanı sunucusu arasında iş kurallarını işleyen uygulama (ara katman) sunucusu
- Yalnızca bir yedek disk
- Doğrudan dosya erişimi
- Ağ olmaz
> Web uygulamaları genellikle üç katmanlıdır: tarayıcı, uygulama sunucusu, veritabanı.

? coktan
NoSQL sistemlerin geleneksel ilişkisel VTYS lere göre tercih edilme nedenlerinden biri hangisidir?
- Daha güçlü ACID garantileri
* Yatay ölçeklenebilirlik ve esnek (şemasız veya yarı yapılı) veri modelleri
- SQL in daha zengin kullanımı
- Daha katı şema
- Join işlemlerinde daha iyi performans
> Çoğu NoSQL sistem tutarlılığı ölçeklenebilirlik için gevşetir (ör. nihai tutarlılık).

? coktan
Bir VTYS de "veri soyutlama" hangi amaçla kullanılır?
* Kullanıcılardan karmaşık depolama ayrıntılarını gizleyip onlara ihtiyaç duydukları düzeyde basit bir görünüm sunmak
- Verileri silmek
- Verileri sıkıştırmak
- Verileri şifrelemek
- Verileri çoğaltmak
> Üç şema mimarisi soyutlamanın seviyelerini tanımlar.

? coktan
Hangisi VTYS nin sağladığı "atomiklik" özelliğine örnektir?
- Sorgunun hızlı çalışması
* Bir hesaptan para çekilip diğerine yatırılırken çökme olursa işlemlerin ya ikisinin de yapılması ya da hiçbirinin yapılmaması
- Verinin şifrelenmesi
- Tablonun indekslenmesi
- Kullanıcının giriş yapması
> Transaction ya tamamen gerçekleşir ya hiç gerçekleşmez.

? dy
Bir VTYS katalogu da tablolar biçiminde saklanır ve SQL ile sorgulanabilir.
= doğru
> Örneğin information_schema veya pg_catalog.

? dy
İlişkisel modelde verilerin diskte hangi sırayla saklandığı sorgu sonuçlarının sırasını her zaman belirler.
= yanlış
> İlişkiler sırasız kümelerdir; sıra ancak ORDER BY ile garanti edilir.

? klasik
Bir e-ticaret şirketi müşteri, ürün ve sipariş verilerini ayrı CSV dosyalarında tutmaktadır. Aynı anda iki müşterinin stokta kalan son ürünü satın almaya çalıştığı bir senaryoyu düşününüz. (a) Dosya tabanlı yaklaşımda ortaya çıkabilecek sorunu açıklayınız. (b) VTYS bu sorunu hangi mekanizmalarla önler? (c) Sipariş kaydedilirken sistem çökerse ne olur?
= (a) İki proses stok değerini (1) aynı anda okur, ikisi de satışı onaylar ve stoğu 0 yazar: ürün iki kez satılır (kayıp güncelleme / yarış durumu). (b) VTYS transaction ve eşzamanlılık denetimi (kilitleme veya MVCC) kullanır: stok okuma ve güncelleme tek transaction içinde yapılır; ikinci transaction ilkinin bitmesini bekler ve stoğu 0 görüp siparişi reddeder. Ayrıca CHECK (stok >= 0) kısıtı negatif stoğu engeller. (c) VTYS atomiklik ve dayanıklılık sağlar: transaction tamamlanmadan çökme olursa günlük (log) kullanılarak yarım kalan değişiklikler geri alınır (undo); onaylanmış (commit) transaction lar ise kaybolmaz (redo). Dosya tabanlı sistemde ise stok düşülmüş ama sipariş yazılmamış olabilir. Puanlama: (a) 3, (b) 4, (c) 3.
> Bu senaryo ACID özelliklerinin pratikteki önemini gösterir.
