# 14. Hafta: Ağaçlar ve Graf Uygulamaları

## kolay

? coktan
n düğümlü bir ağaçta kaç kenar vardır?
- n
* n − 1
- n + 1
- 2n
- n(n − 1)/2
> Ağaç bağlantılı ve döngüsüzdür; n − 1 kenarı vardır.

? coktan
Bir grafın kapsayan ağacı (spanning tree) nedir?
* Tüm düğümleri içeren ve ağaç olan bir alt graf
- En uzun yol
- Tüm kenarları içeren alt graf
- Yalnızca yaprak düğümler
- Bir döngü
> Bağlantılı her grafın en az bir kapsayan ağacı vardır.

? coktan
Minimum kapsayan ağaç bulmak için kullanılan algoritmalardan biri hangisidir?
- Dijkstra
* Kruskal
- BFS
- Topolojik sıralama
- Floyd
> Kruskal ve Prim minimum kapsayan ağaç algoritmalarıdır.

? coktan
Kruskal algoritması kenarları hangi sırada inceler?
* Ağırlıklarına göre küçükten büyüğe
- Büyükten küçüğe
- Rastgele
- Düğüm numarasına göre
- BFS sırasına göre
> Döngü oluşturmayan en küçük kenar her adımda eklenir.

? coktan
Bir grafın kromatik sayısı (χ) neyi ifade eder?
- Kenar sayısını
* Komşular farklı renkte olacak şekilde gereken en az renk sayısını
- En büyük dereceyi
- Döngü sayısını
- Bileşen sayısını
> Örneğin χ(K₄) = 4, iki parçalı graflar için χ = 2.

? dy
Bir ağaca herhangi bir kenar eklenirse tam olarak bir döngü oluşur.
= doğru
> Eklenen kenarın uç noktaları arasında ağaçta tek bir yol vardır.

? dy
Bir grafın minimum kapsayan ağacı her zaman tektir.
= yanlış
> Eşit ağırlıklı kenarlar varsa birden fazla minimum kapsayan ağaç olabilir; ağırlıklar farklıysa tektir.

? klasik
Kenar ağırlıkları AB = 4, AC = 1, BC = 2, BD = 5, CD = 8, CE = 10, DE = 3 olan grafın minimum kapsayan ağacını Kruskal algoritmasıyla bulunuz ve toplam ağırlığını hesaplayınız.
= Sıralı kenarlar: AC 1, BC 2, DE 3, AB 4, BD 5, CD 8, CE 10. AC ekle; BC ekle; DE ekle; AB atla (A-C-B ile döngü); BD ekle (iki bileşeni birleştirir). 5 düğüm için 4 kenar tamam: {AC, BC, DE, BD}. Toplam: 1 + 2 + 3 + 5 = 11. Puanlama: doğru sıralama (2), döngü kontrolüyle seçim (5), sonuç ağırlığı (3).
> Kenar sayısı n − 1 e ulaşınca algoritma durdurulabilir.

## orta

? coktan
Prim algoritmasının Kruskal dan temel farkı nedir?
- Maksimum ağaç bulur
* Tek bir ağacı büyütür; her adımda ağaca bağlı en hafif kenarı ekler
- Kenarları büyükten küçüğe sıralar
- Yalnızca ağırlıksız graflarda çalışır
- Döngülere izin verir
> Kruskal bir orman büyütüp birleştirir; Prim tek bir ağaçtan başlar.

? coktan
Tam ikili (full binary) bir ağaçta 10 iç düğüm varsa kaç yaprak vardır?
- 10
* 11
- 20
- 21
- 9
> Full ikili ağaçta L = I + 1.

? coktan
Kₙ tam grafında kaç kapsayan ağaç vardır? (Cayley formülü)
- n!
- 2ⁿ
* nⁿ⁻²
- n(n − 1)/2
- (n − 1)!
> K₄ için 4² = 16 kapsayan ağaç vardır.

? coktan
C₅ (5 düğümlü döngü) grafının kromatik sayısı kaçtır?
- 2
* 3
- 4
- 5
- 1
> Tek uzunluklu döngüler 2 renkle boyanamaz.

? coktan
Bir sınav takvimi probleminde dersler düğüm, ortak öğrencisi olan dersler kenarla bağlanırsa, gereken en az sınav oturumu sayısı neye eşittir?
- Kenar sayısına
- Maksimum dereceye
* Grafın kromatik sayısına
- Düğüm sayısına
- Bileşen sayısına
> Aynı renkteki dersler çakışmadan aynı oturumda yapılabilir.

? dy
n düğümlü, n − 1 kenarlı ve bağlantılı her graf bir ağaçtır.
= doğru
> Bu üç özellikten herhangi ikisi ağaç olmayı garanti eder.

? dy
Her ağaç iki parçalı bir graftır.
= doğru
> Ağaçta döngü olmadığından tek uzunlukta döngü de yoktur.

? klasik
Önceki kolay sorudaki grafın (AB = 4, AC = 1, BC = 2, BD = 5, CD = 8, CE = 10, DE = 3) minimum kapsayan ağacını A dan başlayarak Prim algoritmasıyla bulunuz; Kruskal ile aynı sonucu verdiğini gösteriniz.
= Ağaç {A}. Aday kenarlar AB 4, AC 1 → AC ekle. {A, C}: AB 4, BC 2, CD 8, CE 10 → BC ekle. {A, B, C}: BD 5, CD 8, CE 10 → BD ekle. {A, B, C, D}: DE 3, CE 10 → DE ekle. Ağaç: {AC, BC, BD, DE}, ağırlık 11; Kruskal ile aynı kenar kümesi. Puanlama: her doğru adım 2 puan (8), karşılaştırma (2).
> Kenar ağırlıkları farklı olduğundan minimum kapsayan ağaç tektir; bu yüzden iki algoritma aynı sonucu verir.

## zor

? coktan
Kesim özelliği (cut property) neyi ifade eder?
* Bir kesimi geçen en hafif kenar bir minimum kapsayan ağaçta yer alır
- En ağır kenar her zaman ağaçtadır
- Döngüdeki en hafif kenar ağaçta yer almaz
- Her kesim tek bir kenar içerir
- Minimum kapsayan ağaç her kesimde iki kenar içerir
> Kruskal ve Prim in doğruluk ispatı bu özelliğe dayanır.

? coktan
Kruskal algoritmasının birleşim-bulma (union-find) yapısıyla karmaşıklığı nedir?
- O(V²)
* O(E log E)
- O(V + E)
- O(E · V)
- O(log V)
> Kenarların sıralanması baskındır; union-find işlemleri neredeyse sabit zamanlıdır.

? coktan
Bir ağacın merkezi (eksantrikliği en küçük düğüm/düğümler) hakkında hangisi doğrudur?
- Her ağacın tek bir merkezi vardır
* Her ağacın bir veya iki (komşu) merkezi vardır
- Merkez her zaman bir yapraktır
- Merkezin derecesi en büyüktür
- Merkez sayısı yaprak sayısına eşittir
> Yapraklar katman katman silindiğinde geriye bir veya iki düğüm kalır.

? coktan
Düzlemsel bir grafın kromatik sayısı için en sıkı genel üst sınır hangisidir?
- 3
* 4
- 5
- 6
- Sınır yoktur
> Dört renk teoremi; K₄ düzlemsel olduğundan 4 sınırı sıkıdır.

? coktan
Maksimum derecesi Δ olan bir grafın kromatik sayısı için açgözlü boyama hangi üst sınırı garanti eder?
- Δ
* Δ + 1
- 2Δ
- Δ²
- n
> Her düğümün en fazla Δ komşusu vardır; Δ + 1 renkten biri her zaman boştur.

? dy
Ağırlıklı bir grafta, bir döngüdeki tek en ağır kenar hiçbir minimum kapsayan ağaçta bulunmaz.
= doğru
> Döngü özelliği: o kenar çıkarılıp döngünün başka bir kenarıyla değiştirilirse daha hafif bir ağaç elde edilir.

? dy
Minimum kapsayan ağaç, iki düğüm arasındaki en kısa yolu her zaman içerir.
= yanlış
> MST toplam ağırlığı minimize eder; düğüm çiftleri arasındaki en kısa yollar farklı olabilir.

? klasik
Bir bilgisayar ağında 5 şehri bağlamak için kablo maliyetleri (birim) şöyledir: A-B 7, A-C 5, A-D 9, B-C 6, B-E 8, C-D 4, C-E 10, D-E 3. Tüm şehirleri en düşük maliyetle bağlayan ağı Kruskal ile bulunuz. Ayrıca neden döngü içeren bir çözümün hiçbir zaman en ucuz olamayacağını açıklayınız.
= Sıralı: DE 3, CD 4, AC 5, BC 6, AB 7, BE 8, AD 9, CE 10. DE ekle, CD ekle, AC ekle, BC ekle → 4 kenar (5 düğüm). Maliyet: 3 + 4 + 5 + 6 = 18. Döngü içeren bir çözümde döngüdeki herhangi bir kenar çıkarıldığında bağlantılılık bozulmaz ve maliyet azalır (pozitif ağırlıklar); dolayısıyla en ucuz bağlantılı ağ bir ağaçtır. Puanlama: sıralama ve seçim (5), maliyet (2), döngü gerekçesi (3).
> Bu problem MST nin klasik uygulamasıdır (ağ tasarımı).
