# 12. Hafta: Hash Tabloları

## kolay

? coktan
Hash tablosunda ortalama durumda arama, ekleme ve silmenin karmaşıklığı nedir?
* O(1)
- O(log n)
- O(n)
- O(n log n)
- O(√n)
> İyi bir hash fonksiyonu ve uygun yük faktörüyle işlemler ortalamada sabit zamanlıdır.

? coktan
İki farklı anahtarın aynı hash değerine sahip olmasına ne denir?
- Taşma
* Çakışma (collision)
- Yeniden boyutlandırma
- Yoklama
- Kümelenme
> Çakışmalar kaçınılmazdır; zincirleme veya açık adreslemeyle çözülür.

? coktan
Tablo boyutu 10 ve h(k) = k mod 10 ise 47 anahtarı hangi indekse yerleşir?
- 4
* 7
- 47
- 0
- 3
> 47 mod 10 = 7.

? coktan
Zincirleme (chaining) yönteminde çakışan anahtarlar nasıl saklanır?
- Bir sonraki boş hücreye yazılır
* Aynı hücreye bağlı bir listede tutulur
- Tablo iki katına çıkarılır
- Eski anahtar silinir
- İkinci bir hash fonksiyonu ile başka hücreye yazılır
> Her hücre bir liste başı tutar; aynı hücreye düşen anahtarlar bu listeye eklenir.

? coktan
Yük faktörü (load factor) nasıl tanımlanır?
* Tablodaki eleman sayısı / tablo boyutu
- Tablo boyutu / eleman sayısı
- Çakışma sayısı / eleman sayısı
- Boş hücre sayısı
- En uzun zincirin uzunluğu
> α = n / m; açık adreslemede α < 1 olmalıdır.

? dy
Hash tablosu, anahtarları sıralı şekilde gezmek için uygun bir veri yapısıdır.
= yanlış
> Hash fonksiyonu anahtarları dağıtır; sıralı gezinme için BST gibi yapılar uygundur.

? dy
Açık adresleme (open addressing) yönteminde tüm anahtarlar tablonun kendi hücrelerinde saklanır.
= doğru
> Çakışmada tablo içinde başka bir boş hücre aranır; harici liste kullanılmaz.

? klasik
İyi bir hash fonksiyonunun sahip olması gereken özellikleri açıklayınız.
= 1) Deterministik olmalı: aynı anahtar her zaman aynı değeri vermeli. 2) Hızlı hesaplanmalı (O(1) veya anahtar uzunluğunda). 3) Anahtarları tabloya düzgün (uniform) dağıtmalı, böylece çakışmalar azalsın. 4) Anahtarın tüm parçalarını kullanmalı (ör. metinde tüm karakterler), benzer anahtarlar farklı hücrelere düşmeli. Puanlama: her doğru özellik 2,5 puan.
> Mod ile hash te tablo boyutunun asal seçilmesi dağılımı iyileştirir.

## orta

? coktan
Tablo boyutu 7, h(k) = k mod 7 ve doğrusal yoklama (linear probing) kullanılıyor. 10, 17, 24 sırasıyla eklenirse 24 hangi indekse yerleşir?
- 3
- 4
* 5
- 6
- 0
> 10 → 3; 17 → 3 dolu, 4; 24 → 3 dolu, 4 dolu, 5.

? coktan
Doğrusal yoklamanın temel sorunu nedir?
- Silme imkansızdır
* Birincil kümelenme (primary clustering): dolu hücreler ardışık bloklar oluşturur ve büyür
- Tablo hiç dolmaz
- Hash fonksiyonu kullanılamaz
- Sadece tam sayılarla çalışır
> Bir kümeye düşen her anahtar kümenin sonuna eklenir ve kümeyi büyütür.

? coktan
Karesel yoklamada (quadratic probing) i. denemede bakılan hücre hangisidir?
- (h(k) + i) mod m
* (h(k) + i²) mod m
- (h(k) · i) mod m
- (h(k) + 2i) mod m
- h(k)^i mod m
> Atlama miktarı karesel arttığı için birincil kümelenme azalır.

? coktan
Açık adreslemeli bir tablodan bir anahtar silinirken hücre neden sadece "boş" yapılmaz?
- Bellek sızıntısı olur
* Bu hücreden geçen yoklama zincirleri kopar ve sonraki anahtarlar bulunamaz; "silindi" (tombstone) işareti kullanılır
- Hash fonksiyonu değişir
- Yük faktörü negatif olur
- Silme her zaman tablonun yeniden oluşturulmasını gerektirir
> Arama boş hücrede durur; silinen konum boş görünürse arkasındaki anahtarlara ulaşılamaz.

? coktan
Zincirlemede yük faktörü α iken başarısız bir aramanın beklenen maliyeti nedir? (basit düzgün hash varsayımı)
- O(1)
* Θ(1 + α)
- Θ(log α)
- Θ(α²)
- Θ(n)
> Hash hesaplama O(1) ve ortalama uzunluğu α olan bir zincir taranır.

? dy
Zincirlemede yük faktörü 1 den büyük olabilir.
= doğru
> Zincirler istenildiği kadar uzayabildiği için eleman sayısı tablo boyutunu aşabilir.

? dy
Tüm anahtarlar aynı hücreye düşerse zincirleme ile arama en kötü durumda yine O(1) dir.
= yanlış
> Tek bir zincirde n eleman olur; arama O(n) e düşer.

? klasik
Tablo boyutu 11, h(k) = k mod 11 ve doğrusal yoklama kullanılarak sırasıyla 22, 1, 13, 11, 24, 33 anahtarlarını ekleyiniz. Son tablo durumunu gösteriniz.
= 22 mod 11 = 0 → 0. 1 → 1. 13 mod 11 = 2 → 2. 11 mod 11 = 0 → 0 dolu, 1 dolu, 2 dolu → 3. 24 mod 11 = 2 → 2 dolu, 3 dolu → 4. 33 mod 11 = 0 → 0,1,2,3,4 dolu → 5. Tablo: [0]=22, [1]=1, [2]=13, [3]=11, [4]=24, [5]=33, diğerleri boş. Puanlama: her doğru yerleşim yaklaşık 1,5 puan, son tablo 1 puan.
> Örnek, doğrusal yoklamada kümelenmenin nasıl büyüdüğünü gösterir.

## zor

? coktan
Çift hash (double hashing) ile yoklama dizisi (h₁(k) + i·h₂(k)) mod m dir. h₂(k) için hangi koşul gereklidir?
- h₂(k) = 0 olabilir
* h₂(k) asla 0 olmamalı ve m ile aralarında asal olmalıdır (ör. m asal seçilir)
- h₂(k) = h₁(k) olmalıdır
- h₂(k) her zaman 1 olmalıdır
- h₂(k) m den büyük olmalıdır
> h₂(k) = 0 olursa hep aynı hücreye bakılır; m ile ortak böleni olursa tüm hücreler ziyaret edilemez.

? coktan
Açık adreslemede (düzgün hash varsayımı) yük faktörü α iken başarısız aramanın beklenen yoklama sayısı en fazla nedir?
- α
- 1 + α
* 1 / (1 − α)
- log(1/α)
- α / (1 − α)²
> α = 0,9 için yaklaşık 10 yoklama; α 1 e yaklaştıkça maliyet hızla artar.

? coktan
Karesel yoklamada tablo boyutu m asal ve yük faktörü ≤ 1/2 ise ne garanti edilir?
- Hiç çakışma olmaz
* Boş bir hücre varsa ekleme her zaman başarılı olur (ilk ⌈m/2⌉ yoklama farklı hücrelere bakar)
- Arama her zaman 1 yoklama sürer
- İkincil kümelenme tamamen ortadan kalkar
- Silme işaretine gerek kalmaz
> m asal iken i² mod m değerleri i = 0 … ⌊m/2⌋ için birbirinden farklıdır.

? coktan
Yük faktörü eşiği aşıldığında tablo iki katına büyütülür ve tüm anahtarlar yeniden hash lenir (rehash). n ekleme için toplam maliyet nedir?
- O(n²)
- O(n log n)
* O(n) (amortize O(1))
- O(n log² n)
- O(n √n)
> Dinamik dizideki gibi yeniden boyutlandırmaların toplam maliyeti geometrik seridir.

? coktan
Kullanıcıdan gelen anahtarlarla çalışan bir web sunucusunda sabit bir hash fonksiyonu kullanmanın riski nedir?
- Bellek tükenmesi her zaman olur
* Saldırgan aynı hücreye düşen anahtarlar üreterek işlemleri O(n) e düşürebilir (hash flooding); rastgele tohumlu (seeded) hash kullanılmalıdır
- Hash tablosu sıralı hale gelir
- Anahtarlar kaybolur
- Risk yoktur
> Bu tür hizmet aksatma saldırılarına karşı birçok dil rastgele tohumlu hash fonksiyonları kullanır.

? dy
Hash tablosunda en kötü durum karmaşıklığını O(log n) e düşürmek için her hücredeki zincir yerine dengeli bir ağaç kullanılabilir.
= doğru
> Örneğin Java HashMap, uzun zincirleri kırmızı-siyah ağaca dönüştürür.

? dy
Kusursuz hash (perfect hashing), anahtar kümesi önceden biliniyorsa en kötü durumda O(1) arama sağlayabilir.
= doğru
> İki seviyeli kusursuz hash ile statik bir anahtar kümesi için çakışmasız tablo kurulabilir.

? klasik
İki tamsayı dizisi verildiğinde, birinci dizide olup ikincide olmayan elemanları bulan O(n + m) beklenen sürede çalışan bir algoritma veriniz. Sıralama tabanlı yaklaşımla karşılaştırınız.
= İkinci dizinin tüm elemanları bir hash kümesine eklenir: O(m) beklenen. Birinci dizi dolaşılır; kümede olmayan elemanlar sonuca eklenir: O(n) beklenen. Toplam O(n + m) beklenen, O(m) ek alan. Sıralama yaklaşımı: iki dizi sıralanıp iki işaretçiyle karşılaştırılır: O(n log n + m log m), ek alan O(1)–O(log n). Hash daha hızlıdır ama ek bellek kullanır ve en kötü durumda O(n·m) e düşebilir. Puanlama: hash çözümü (5), karmaşıklık (2), sıralama ile karşılaştırma (3).
> Tekrarlanan elemanların nasıl ele alınacağının belirtilmesi ek artıdır.
