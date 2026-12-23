# 12. Hafta: Hash Tabloları ve Çakışma Çözümü

## kolay

? coktan
Hash tablosunda ekleme ve aramanın ortalama karmaşıklığı nedir?
- O(log n)
- O(n)
- O(n log n)
* O(1)
- O(√n)
> İyi bir hash fonksiyonu ve uygun yük faktörüyle sabit zamanlıdır.

? coktan
h(k) = k mod 10 ile 43 anahtarı hangi indise yerleşir (çakışma yoksa)?
- 4
- 43
- 0
- 1
* 3
> 43 mod 10 = 3. {{neden: Anahtarı tablo boyutuna göre mod işlemine sok}}

? coktan
İki farklı anahtarın aynı hash değerini almasına ne denir?
* Çakışma (collision)
- Taşma
- Kümelenme
- Yeniden hash'leme
- Dönme
> Çakışmalar kaçınılmazdır ve bir çözüm yöntemi gerekir.

? coktan
Her tablo hücresinde bir bağlı liste tutarak çakışmayı çözen yönteme ne denir?
- Doğrusal yoklama
* Zincirleme (chaining)
- Karesel yoklama
- Çift hash
- Kova sıralaması
> Aynı indise düşen anahtarlar aynı listeye eklenir.

? coktan
Yük faktörü (α) nasıl tanımlanır?
- m / n
- n · m
* n / m (eleman sayısı / tablo boyutu)
- n − m
- log n / m
> α büyüdükçe çakışmalar artar.

? coktan
Hash tablosu boyutunun genellikle asal sayı seçilmesinin nedeni nedir?
- Bellek tasarrufu
- Hash fonksiyonunu hızlandırmak
- Silmeyi kolaylaştırmak
* Anahtarların tabloya daha düzgün dağılmasını sağlamak
- Zorunlu bir standart olması
> Örüntülü anahtarlar (ör. hep çift sayılar) asal modülde daha iyi dağılır.

? dy
Açık adresleme yönteminde tablodaki eleman sayısı tablo boyutunu geçebilir.
= yanlış
> Tüm anahtarlar tablonun kendisinde tutulduğundan n ≤ m olmalıdır; zincirlemede geçebilir.

? dy
Hash tablosu, elemanları sıralı gezinme veya en küçük elemanı bulma gibi işlemleri verimli biçimde desteklemez.
= doğru
> Hash sırayı korumaz; bu tür sorgular için BST uygundur.

? klasik
m = 10 ve h(k) = k mod 10 kullanan, zincirlemeli bir hash tablosuna 23, 43, 13, 27, 14, 9 anahtarlarını sırasıyla ekleyiniz; tabloyu gösteriniz.
= İndis 3: 23 → 43 → 13 (sona ekleme varsayımıyla); 4: 14; 7: 27; 9: 9; diğerleri boş. Puanlama: indis hesapları 4, zincirler 4, düzen 2.
> Başa ekleme yapılırsa zincir 13 → 43 → 23 olur; ikisi de doğrudur, kullanılan kural belirtilmelidir.

? klasik
Aynı anahtarları (23, 43, 13, 27, 14, 9) m = 10 tabloya doğrusal yoklamayla ekleyiniz; son tabloyu ve her anahtarın kaç yoklamada yerleştiğini yazınız.
= 23 → 3 (1); 43 → 3 dolu, 4 (2); 13 → 3, 4 dolu, 5 (3); 27 → 7 (1); 14 → 4, 5 dolu, 6 (3); 9 → 9 (1). Tablo: 3:23, 4:43, 5:13, 6:14, 7:27, 9:9. Puanlama: yerleşimler 6, yoklama sayıları 3, tablo 1.
> 3–7 arası dolu bir blok oluştu: birincil kümelenme.

? klasik
İyi bir hash fonksiyonunun dört özelliğini yazınız. String anahtarlarda karakter kodlarını toplamanın neden kötü bir hash fonksiyonu olduğunu bir örnekle gösteriniz.
= Hızlı hesaplanır; anahtarları düzgün dağıtır; deterministiktir (aynı anahtar → aynı değer); anahtarın tüm parçalarını kullanır (az çakışma). Karakter toplamı sırayı yok sayar: "abc" ve "cab" (ve tüm permütasyonlar) aynı toplamı (294) alır ve çakışır. Polinom hash (h = h · 31 + c) sırayı hesaba katar. Puanlama: özellikler 4, örnek 4, çözüm 2.
> Java'nın String.hashCode fonksiyonu 31 tabanlı polinom hash kullanır.

? klasik
Zincirleme ile açık adreslemeyi bellek, tablo dolması ve silme kolaylığı açısından karşılaştırınız.
= Zincirleme: her eleman için düğüm/işaretçi ek yükü; tablo dolmaz (α > 1 olabilir); silme listeden düğüm çıkarmak kadar kolaydır. Açık adresleme: ek işaretçi yok, önbellek dostu; n ≤ m, α yükseldikçe performans hızla düşer; silme için "silindi" işareti (tombstone) gerekir. Puanlama: bellek 3, dolma 3, silme 3, genel 1.
> Python dict açık adresleme, Java HashMap zincirleme kullanır.

? klasik
m = 7 olan bir tabloya 5 anahtar eklenmiştir. Yük faktörünü hesaplayınız. Doğrusal yoklama kullanılan bir tabloda yük faktörü 0,7'yi aştığında ne yapılmalıdır?
= α = 5/7 ≈ 0,71. Eşik aşıldığında tablo yaklaşık iki katı büyüklükte (tercihen asal, ör. 17) yeni bir tabloya taşınır ve tüm anahtarlar yeni m ile yeniden hash'lenerek yerleştirilir. Puanlama: α 3, büyütme 4, yeniden hash'leme 3.
> Anahtarlar eski indislerine kopyalanamaz; m değiştiği için h(k) değişir.

? klasik
Hash tablosunun dengeli BST'ye göre avantajlarını ve dezavantajlarını yazınız; her biri için uygun bir kullanım örneği veriniz.
= Hash: ortalama O(1) ekleme/arama/silme (BST O(log n)); ama sıra yok, aralık sorgusu ve en küçük/en büyük verimsiz; en kötü durumda O(n). BST: O(log n) garanti, sıralı gezinme, aralık sorguları. Örnek: kullanıcı adına göre oturum bilgisi → hash; belirli tarih aralığındaki kayıtları sıralı listeleme → BST. Puanlama: hash 4, BST 3, örnekler 3.
> Seçim, hangi sorguların yapılacağına bağlıdır.

## orta

? coktan
m = 10 tabloya 23, 43, 13, 27, 14, 9 karesel yoklamayla (h + i²) eklenirse 13 hangi indise yerleşir?
- 5
- 4
- 6
- 8
* 7
> 13 → 3 dolu, 3 + 1 = 4 dolu, 3 + 4 = 7 boş.

? coktan
m = 7 tabloya h(k) = k mod 7 ve doğrusal yoklamayla 50, 700, 76, 85, 92, 73, 101 eklenirse 92 hangi indise yerleşir?
* 3
- 1
- 2
- 4
- 5
> 92 mod 7 = 1; 1 (50) ve 2 (85) dolu, 3 boş.

? coktan
Doğrusal yoklamada dolu hücrelerin bitişik bloklar oluşturup yoklamaları uzatmasına ne denir?
- İkincil kümelenme
* Birincil kümelenme
- Taşma
- Yeniden boyutlandırma
- Zincirleme
> Blok büyüdükçe bloğa düşen yeni anahtarlar onu daha da büyütür.

? coktan
Açık adreslemede bir anahtar silinirken hücreyi doğrudan boş yapmanın sorunu nedir?
- Bellek sızıntısı
- Tablo küçülür
* Bu hücreden geçen yoklama zincirleri kopar; sonraki aramalar anahtarları bulamaz
- Hash fonksiyonu değişir
- Sorun yoktur
> Silinen hücre "silindi" olarak işaretlenmelidir.

? coktan
Çift hash'te ikinci hash fonksiyonu h₂(k) için hangi koşul zorunludur?
- h₂(k) = h₁(k) olmalıdır
- h₂(k) tablo boyutundan büyük olmalıdır
- h₂(k) negatif olmalıdır
* h₂(k) hiçbir zaman 0 olmamalıdır
- Koşul yoktur
> 0 olursa yoklama aynı hücrede döner durur.

? coktan
Tüm anahtarlar aynı indise düşerse zincirlemeli hash tablosunda aramanın karmaşıklığı nedir?
- O(1)
- O(log n)
- O(n²)
- O(α)
* O(n)
> Tek bir uzun bağlı liste oluşur.

? dy
Karesel yoklama birincil kümelenmeyi azaltır ama aynı başlangıç indisine sahip anahtarlar aynı yoklama dizisini izler (ikincil kümelenme).
= doğru
> Çift hash bu sorunu da azaltır.

? dy
Tablo büyütüldüğünde anahtarlar eski indisleriyle yeni tabloya aynen kopyalanabilir.
= yanlış
> m değiştiği için her anahtarın indisi yeniden hesaplanmalıdır.

? klasik
m = 7 ve h(k) = k mod 7 olan tabloya 50, 700, 76, 85, 92, 73, 101 anahtarlarını (a) zincirleme, (b) doğrusal yoklama ile ekleyiniz.
= Hash değerleri: 50→1, 700→0, 76→6, 85→1, 92→1, 73→3, 101→3. (a) 0: 700; 1: 50 → 85 → 92; 3: 73 → 101; 6: 76. (b) 700 → 0; 50 → 1; 76 → 6; 85 → 2; 92 → 3; 73 → 3 dolu → 4; 101 → 3, 4 dolu → 5. Tablo: [700, 50, 85, 92, 73, 101, 76]. Puanlama: hash değerleri 2, (a) 4, (b) 4.
> Doğrusal yoklamada tablo tamamen doldu (α = 1); sonraki ekleme mümkün değildir.

? klasik
m = 10 tabloya 23, 43, 13, 27, 14, 9 anahtarlarını karesel yoklamayla (hᵢ = (h + i²) mod 10) ekleyiniz ve sonucu doğrusal yoklamayla karşılaştırınız.
= 23 → 3; 43 → 3 dolu → 4; 13 → 3, 4 dolu → 7; 27 → 7 dolu → 8; 14 → 4 dolu → 5; 9 → 9. Tablo: 3:23, 4:43, 5:14, 7:13, 8:27, 9:9. Doğrusal yoklamada 3–7 tek blok oluşmuştu; karesel yoklama anahtarları daha geniş aralığa yayar. Puanlama: yerleşimler 7, karşılaştırma 3.
> Karesel yoklamada 13 için yoklama dizisi 3, 4, 7, 2, 9… şeklindedir.

? klasik
Zincirlemeli bir hash tablosunda ekleme, arama ve silme fonksiyonlarının sözde kodunu yazınız ve ortalama karmaşıklıklarını α cinsinden belirtiniz.
= ekle(k): i = h(k); tablo[i] listesinin başına düğüm ekle — O(1). ara(k): i = h(k); tablo[i] listesinde k'yi doğrusal ara — O(1 + α). sil(k): ara ve listeden çıkar — O(1 + α). Puanlama: üç işlem 2'şer, karmaşıklıklar 4.
> α sabit tutulursa (yeniden boyutlandırmayla) hepsi O(1)'dir.

? klasik
Açık adreslemede silme sorununu bir örnekle gösteriniz ve "silindi" (tombstone) işaretinin aramada ve eklemede nasıl ele alındığını açıklayınız.
= m = 10, doğrusal yoklama: 23 → 3, 43 → 4, 13 → 5. 43 silinip hücre 4 boş yapılırsa 13 aranırken 3 (23), 4 (boş) ⇒ arama durur ve 13 "bulunamadı" denir — yanlış. Tombstone: silinen hücre özel bir işaretle doldurulur. Aramada tombstone dolu gibi geçilir (aramaya devam edilir); eklemede boş gibi kullanılabilir. Puanlama: örnek 5, arama kuralı 3, ekleme kuralı 2. {{neden: Çakışan anahtarları doğrusal yoklamayla sıradaki boş hücrelere yerleştir ¦ Aramayı başlangıç indisinden başlatıp boş hücreye rastla ¦ Boş hücre aramayı erken kestiği için hatayı göster}}
> Çok sayıda tombstone performansı düşürür; yeniden hash'leme ile temizlenir.

? klasik
"abc" string'i için polinom hash değerini h = h · 31 + ord(c) (h başlangıçta 0) ile hesaplayınız ve 100 boyutlu tablodaki indisini bulunuz. Karakter toplamı yönteminin "abc" ve "cab" için verdiği sonuçla karşılaştırınız.
= ord: a = 97, b = 98, c = 99. h = 97 → 97 · 31 + 98 = 3105 → 3105 · 31 + 99 = 96354. İndis 96354 mod 100 = 54. Karakter toplamı: "abc" = "cab" = 294 ⇒ çakışır; polinom hash sırayı hesaba kattığı için farklı değer verir. Puanlama: hesap 5, indis 2, karşılaştırma 3. {{neden: Karakterlerin ASCII kodlarını yaz ¦ Verilen polinom hash kuralını her karakter için sırayla uygula ¦ Hash değerinin tablo boyutuna göre modunu al}}
> Horner yöntemi polinomu az sayıda çarpmayla hesaplar.

## zor

? coktan
m = 13, h₁(k) = k mod 13, h₂(k) = 7 − (k mod 7) olan çift hash tablosuna 18, 41, 22, 44 eklenirse 44 hangi indise yerleşir?
* 10
- 5
- 6
- 9
- 12
> h₁(44) = 5 dolu (18); h₂(44) = 7 − 2 = 5; (5 + 5) mod 13 = 10 boş. {{neden: İlk hash fonksiyonuyla başlangıç indisini bul ve çakışmayı gör ¦ İkinci hash fonksiyonuyla adım büyüklüğünü bul ¦ Başlangıç indisine adım büyüklüğünü ekleyip mod al}}

? coktan
Doğrusal yoklamalı tabloda yük faktörü 0,9 iken başarılı bir aramanın beklenen yoklama sayısı yaklaşık kaçtır (½(1 + 1/(1 − α)))?
- 1,5
* 5,5
- 2
- 10
- 50
> ½(1 + 1/0,1) = 5,5. {{neden: Verilen yük faktörünü beklenen yoklama formülünde yerine koy}}

? coktan
Hash tablosunun boyutunu iki katına çıkararak yeniden boyutlandırmanın, ekleme başına amortize maliyeti nedir?
- O(log n)
- O(n)
* O(1)
- O(n log n)
- O(n²)
> Tek bir yeniden boyutlandırma O(n) sürse de seyrek yapıldığı için ortalama sabittir.

? coktan
m = 10 tabloda h(k) = k mod 10 ise ve tüm anahtarlar 10'un katlarıysa ne olur?
- Anahtarlar düzgün dağılır
- Tablo otomatik büyür
- Hash fonksiyonu hata verir
* Tümü 0. indise düşer; performans O(n)'e iner
- Yalnızca çift indisler kullanılır
> Bu, m'nin asal seçilmesinin önemini gösterir.

? coktan
Karesel yoklamada m asal ve yük faktörü 0,5'ten küçükse ne garanti edilir?
- Hiç çakışma olmayacağı
- Tüm aramaların 1 yoklama süreceği
- Tablonun sıralı kalacağı
- İkincil kümelenmenin olmayacağı
* Yeni bir anahtar için mutlaka boş bir hücre bulunacağı
> İlk ⌈m/2⌉ yoklama farklı hücrelere düşer.

? coktan
Bir dizide iki elemanın toplamı hedef değere eşit mi diye kontrol etmek için hash kümesi kullanmanın karmaşıklığı nedir?
* O(n) ortalama
- O(n²)
- O(n log n)
- O(log n)
- O(1)
> Her eleman için (hedef − eleman) kümede aranır.

? dy
Çift hash, doğrusal ve karesel yoklamaya göre kümelenmeyi en çok azaltan açık adresleme yöntemidir.
= doğru
> Adım boyu anahtara bağlı olduğu için aynı başlangıç indisli anahtarlar farklı yollar izler.

? klasik
m = 13, h₁(k) = k mod 13 ve h₂(k) = 7 − (k mod 7) kullanarak 18, 41, 22, 44, 59, 32, 31, 73 anahtarlarını çift hash ile ekleyiniz; son tabloyu gösteriniz.
= 18 → 5. 41 → 2. 22 → 9. 44 → 5 dolu, h₂ = 5 → 10. 59 → 7. 32 → 6. 31 → 5 dolu, h₂ = 7 − 3 = 4 → 9 dolu → 13 mod 13 = 0 → 0. 73 → 8. Tablo: 0:31, 2:41, 5:18, 6:32, 7:59, 8:73, 9:22, 10:44. Puanlama: her yerleşim 1, düzen 2. {{neden: İlk dört anahtarı yerleştir, çakışmada ikinci hash adımıyla ilerle ¦ Sıradaki üç anahtarı yerleştir, çakışmada boş hücre bulana dek ilerle}}
> Doğrusal yoklamada 31 altı yoklamada yerleşirdi; çift hash ile üç yoklama yeter.

? klasik
m = 11, h(k) = k mod 11 ile 12, 44, 13, 88, 23, 94, 11, 39, 20, 16, 5 anahtarlarını doğrusal yoklamayla ekleyiniz; son tabloyu ve en çok yoklama yapılan anahtarları belirtiniz.
= Hash: 12→1, 44→0, 13→2, 88→0, 23→1, 94→6, 11→0, 39→6, 20→9, 16→5, 5→5. Yerleşim: 12 → 1; 44 → 0; 13 → 2; 88 → 0, 1, 2 dolu → 3; 23 → 1, 2, 3 dolu → 4; 94 → 6; 11 → 0–4 dolu → 5; 39 → 6 dolu → 7; 20 → 9; 16 → 5, 6, 7 dolu → 8; 5 → 5–9 dolu → 10. Tablo: [44, 12, 13, 88, 23, 11, 94, 39, 16, 20, 5]. En çok yoklama: 11 ve 5 (6'şar). Puanlama: hash değerleri 2, yerleşimler 6, en çok yoklama 2.
> Tablo tamamen dolduğunda (α = 1) doğrusal yoklama çok uzun zincirler üretir.

? klasik
Bir hash tablosunu, yük faktörü 0,75'i aşınca iki katına büyütecek şekilde tasarlayınız. 8 boyutlu boş tabloya 7 anahtar eklenirken kaç kez büyütme yapılır ve son boyut ne olur? Büyütme anında yapılan işi açıklayınız.
= 6. ekleme sonrası α = 6/8 = 0,75 (aşmadı); 7. eklemede α = 7/8 = 0,875 > 0,75 ⇒ büyütme: tablo 16'ya çıkar (tercihen asal, ör. 17). Bir büyütme yapılır, son boyut 16 (veya 17). Büyütmede yeni tablo ayrılır, eski tablodaki her anahtar yeni m ile yeniden hash'lenip yerleştirilir (O(n)), eski tablo serbest bırakılır. Puanlama: büyütme anı 3, sayı/boyut 3, işlem açıklaması 4. {{neden: Her eklemede yük faktörünü eşik değerle karşılaştır ¦ Eşik aşıldığından tablo boyutunu iki katına çıkar}}
> Eşik "ekleme öncesi" veya "sonrası" kontrol edilebilir; kuralın tutarlı uygulanması önemlidir.

? klasik
Bir metindeki her kelimenin kaç kez geçtiğini hash tablosu (sözlük) ile sayan algoritmayı açıklayınız; karmaşıklığını BST ve sıralama tabanlı yöntemlerle karşılaştırınız (n kelime, d farklı kelime).
= Her kelime için tabloda aranır; varsa sayacı artırılır, yoksa 1 ile eklenir. Hash: ortalama O(n). Dengeli BST: O(n log d), ama sonuçlar alfabetik sıralı çıkar. Sıralama + sayma: O(n log n). Sonuçlar sıralı istenmiyorsa hash en hızlısıdır. Puanlama: algoritma 4, üç karmaşıklık 2'şer.
> Python'da collections.Counter tam olarak bunu yapar.

? klasik
Hash tablosunun en kötü durumda O(n)'e düşmesine yol açan "hash çakışma saldırısı"nı (kötü niyetli kullanıcının özel olarak çakışan anahtarlar göndermesi) açıklayınız ve iki savunma yöntemi öneriniz.
= Saldırgan, hash fonksiyonunu bildiği bir sunucuya aynı indise düşen çok sayıda anahtar (ör. HTTP parametreleri) gönderir; tüm anahtarlar tek zincire/kümeye girer, her işlem O(n), toplam O(n²) olur ve sunucu kilitlenir (DoS). Savunmalar: rastgele tohumlu (her çalıştırmada farklı) hash fonksiyonu (ör. SipHash); zincirler uzayınca bağlı liste yerine dengeli ağaca geçmek (Java 8 HashMap); anahtar sayısını sınırlamak. Puanlama: saldırı 5, iki savunma 5.
> Ortalama O(1) bir "garanti" değil, beklentidir; güvenlik kritik sistemlerde en kötü durum da düşünülmelidir.

## kolay

? klasik
Hash tablosunun temel çalışma fikrini açıklayınız. m = 7 ve h(k) = k mod 7 için 15, 22 ve 30 anahtarlarının indislerini bulunuz; hangi ikisinin çakıştığını belirtiniz.
= Anahtar bir hash fonksiyonuyla dizi indisine çevrilir; eleman o indiste saklanır ve aranırken aynı indise doğrudan bakılır (ortalama O(1)). 15 mod 7 = 1, 22 mod 7 = 1, 30 mod 7 = 2 ⇒ 15 ve 22 çakışır. Puanlama: fikir 4, indisler 4, çakışma 2. {{neden: Her anahtara verilen mod hash fonksiyonunu uygula ¦ Aynı indise düşen anahtarları belirle}}
> Çakışma bir hata değil, çözülmesi gereken olağan bir durumdur.

? klasik
Hash tablolarının dört gerçek hayat kullanımını yazınız.
= Programlama dillerindeki sözlük/map yapıları (Python dict, Java HashMap); veritabanı indeksleri ve önbellekler (cache); derleyicilerde sembol tabloları; parola özetlerinin saklanması ve doğrulanması; tekrar eden kayıtların tespiti; DNS önbelleği. Puanlama: her kullanım 2,5.
> Ortak nokta: anahtarla çok hızlı erişim ihtiyacı.

## orta

? klasik
m = 10 tablosunda doğrusal yoklamayla 23 → 3, 43 → 4, 13 → 5, 27 → 7, 14 → 6, 9 → 9 yerleşimi yapılmıştır. 33 anahtarı eklenmek istense kaç yoklama gerekir ve nereye yerleşir? Ardından 13 aranırken kaç hücreye bakılır?
= 33 mod 10 = 3: 3, 4, 5, 6, 7 dolu, 8 boş ⇒ 6 yoklamada 8'e yerleşir. 13 araması: 3 (23), 4 (43), 5 (13) ⇒ 3 hücreye bakılır. Puanlama: 33 yerleşimi 6, 13 araması 4. {{neden: Başlangıç indisinden itibaren boş hücre bulana dek doğrusal yokla ¦ Bakılan toplam hücre sayısını ve yerleşim indisini yaz ¦ Başlangıç indisinden başlayıp aranan anahtara kadar sırayla bak ¦ Arama sırasında incelenen hücreleri say}}
> Kümelenme hem eklemeyi hem aramayı yavaşlatır.

? klasik
Zincirlemeli bir hash tablosunda n = 20 anahtar ve m = 10 hücre vardır. Yük faktörünü, başarısız bir aramanın beklenen karşılaştırma sayısını ve tablo 23 hücreye büyütüldüğündeki yeni yük faktörünü bulunuz.
= α = 20/10 = 2. Başarısız arama ortalama bir zincirin tamamını gezer: ≈ α = 2 karşılaştırma (hash hesabıyla birlikte O(1 + α)). Büyütme sonrası α = 20/23 ≈ 0,87. Puanlama: α 3, başarısız arama 4, yeni α 3. {{neden: Anahtar sayısını yeni tablo boyutuna böl}}
> Zincirlemede α > 1 mümkündür ama performans α ile doğrusal kötüleşir.
