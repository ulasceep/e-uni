# 10. Hafta: Açgözlü Algoritmalar

## kolay

? coktan
Açgözlü (greedy) algoritma nasıl karar verir?
- Tüm olasılıkları dener
* Her adımda o an en iyi görünen seçimi yapar ve geri dönmez
- Alt problemleri tabloya kaydeder
- Rastgele seçim yapar
- Problemi ikiye böler
> Yerel en iyi seçimlerin global optimuma ulaşması her problemde garanti değildir.

? coktan
Etkinlik seçimi probleminde (en çok örtüşmeyen etkinlik) açgözlü olarak hangi etkinlik seçilir?
- En uzun süren
- En erken başlayan
* En erken biten
- En geç başlayan
- Rastgele
> En erken biten etkinlik, geri kalanlar için en fazla zaman bırakır.

? coktan
Huffman kodlaması ne için kullanılır?
- Şifreleme
* Kayıpsız veri sıkıştırma (değişken uzunluklu önek kodları)
- Sıralama
- Arama
- Hata düzeltme
> Sık geçen karakterlere kısa kodlar atanır.

? coktan
Kesirli sırt çantası problemi nasıl optimal çözülür?
- DP ile
* Eşyalar değer/ağırlık oranına göre azalan sırada alınır; sığmayan son eşyanın kesri alınır
- Kaba kuvvetle
- En ağır eşyalar önce alınır
- En hafif eşyalar önce alınır
> Θ(n log n) (sıralama).

? coktan
Önek kodu (prefix code) ne demektir?
- Tüm kodlar aynı uzunluktadır
* Hiçbir kod başka bir kodun ön eki değildir; bu yüzden ayırıcı olmadan tek şekilde çözülür
- Kodlar alfabetik sıradadır
- Kodlar yalnızca 0 ile başlar
- Kodlar tersten okunur
> Örneğin {0, 10, 11} bir önek kodudur; {0, 01} değildir.

? dy
Açgözlü algoritmalar her zaman optimal çözüm verir.
= yanlış
> Yalnızca açgözlü seçim özelliği ve optimal alt yapı olan problemlerde (ör. etkinlik seçimi, Huffman, MST) optimaldir.

? dy
Huffman algoritması her adımda en düşük frekanslı iki düğümü birleştirir.
= doğru
> Min-heap ile Θ(n log n) sürede uygulanır.

? klasik
Etkinlikler (başlangıç, bitiş): (1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16). En çok örtüşmeyen etkinliği açgözlü yöntemle seçiniz.
= Bitiş zamanına göre zaten sıralı. (1,4) seç; sonraki başlangıcı ≥ 4 ve en erken biten: (5,7) seç; ≥ 7: (8,11) seç; ≥ 11: (12,16) seç. Sonuç: 4 etkinlik {(1,4), (5,7), (8,11), (12,16)}. Puanlama: bitişe göre sıralama ilkesi (3), seçim adımları (5), sonuç (2).
> Değişim (exchange) argümanı: optimal çözümün ilk etkinliği en erken bitenle değiştirilirse çözüm bozulmaz.

## orta

? coktan
Frekanslar a:5, b:9, c:12, d:13, e:16, f:45 ise Huffman ağacında f nin kod uzunluğu kaçtır?
* 1
- 2
- 3
- 4
- 6
> f diğer tüm karakterlerin toplamından (55) küçük olsa da son birleştirmede tek başına bir dal olur.

? coktan
Frekanslar a:5, b:9, c:12, d:13, e:16, f:45 (toplam 100 karakter) ise Huffman kodlamasının toplam bit sayısı nedir?
- 300
* 224
- 250
- 200
- 180
> Kod uzunlukları: f 1, c 3, d 3, e 3, a 4, b 4: 45 + 36 + 39 + 48 + 20 + 36 = 224.

? coktan
Kapasite 50, eşyalar (ağırlık, değer): (10, 60), (20, 100), (30, 120). Kesirli sırt çantasının en büyük değeri nedir?
- 160
- 220
* 240
- 280
- 180
> Oranlar 6, 5, 4: ilk ikisi tam (160), üçüncünün 20/30 u (80): 240.

? coktan
Etkinlik seçiminde "en kısa süren etkinliği seç" açgözlü stratejisi neden optimal değildir?
- Her zaman optimaldir
* Kısa bir etkinlik, birbirine çakışmayan iki uzun etkinliğin ikisiyle birden çakışabilir
- Kısa etkinlik yoktur
- Sıralama yapılamaz
- Θ(n²) sürer
> Örnek: (1,5), (4,7), (6,10): kısa olan (4,7) ikisiyle de çakışır; optimal 2 etkinliktir.

? coktan
Para üstü problemi (1, 5, 10, 25 kuruş) için açgözlü yöntem neden optimal sonuç verir?
- Her para sisteminde optimal olduğu için
* Bu kanonik bir para sistemidir; büyük parayı almak hiçbir zaman daha az para gerektiren bir çözümü engellemez
- DP ile aynı olduğu için
- Paralar asal olduğu için
- Rastgele doğru çıkar
> {1, 3, 4} gibi sistemlerde açgözlü yöntem başarısız olur.

? dy
Huffman kodlaması optimal bir önek kodu üretir.
= doğru
> Karakter başına ortalama bit sayısını önek kodları arasında en aza indirir.

? dy
Açgözlü yöntemin doğruluğu genellikle "değişim argümanı" (exchange argument) ile ispatlanır.
= doğru
> Optimal bir çözümün açgözlü seçimi içerecek şekilde dönüştürülebileceği gösterilir.

? klasik
Frekansları A:15, B:7, C:6, D:6, E:5 olan karakterler için Huffman ağacını oluşturunuz, kodları ve toplam bit sayısını bulunuz.
= Birleştirmeler: E(5)+C(6) = 11 (veya E+D); D(6)+B(7) = 13; 11+13 = 24; A(15)+24 = 39. Kod uzunlukları: A 1; B, C, D, E 3. Örnek kodlar: A = 0, E = 100, C = 101, D = 110, B = 111. Toplam bit: 15·1 + (7 + 6 + 6 + 5)·3 = 15 + 72 = 87. Puanlama: birleştirme adımları (4), kod uzunlukları (3), toplam bit (3).
> Eşit frekanslarda farklı birleştirme sıraları farklı kodlar ama aynı toplam bit sayısını verir.

## zor

? coktan
İşleri en erken bitiş süresine (deadline) göre sıralayarak (EDF) çizelgelemek hangi amacı optimal sağlar?
- Toplam tamamlanma süresini en aza indirmek
* En büyük gecikmeyi (maximum lateness) en aza indirmek
- İş sayısını en aza indirmek
- Ortalama bekleme süresini artırmak
- Makine sayısını en aza indirmek
> Değişim argümanıyla ispatlanır; ters sıradaki komşu işleri değiştirmek gecikmeyi artırmaz.

? coktan
Toplam (ortalama) tamamlanma süresini en aza indirmek için tek makinede işler hangi sırayla yapılmalıdır?
- En uzun iş önce
* En kısa iş önce (SPT)
- Rastgele
- Geliş sırasıyla
- Son tarihe göre
> Kısa işlerin önce bitmesi sonraki tüm işlerin bekleme süresini azaltır.

? coktan
Matroid teorisi açgözlü algoritmalarla nasıl ilişkilidir?
* Bir matroid üzerinde en ağır bağımsız kümeyi bulmak için açgözlü algoritma her zaman optimaldir
- Matroidler yalnızca DP ile çözülür
- Matroidlerde açgözlü yöntem başarısız olur
- Matroid bir sıralama algoritmasıdır
- İlişkisizdir
> Kruskal algoritması graf matroidi üzerinde çalışan açgözlü bir algoritmadır.

? coktan
Aralık çizelgeleme (interval partitioning): tüm dersleri çakışmadan yerleştirmek için gereken en az sınıf sayısı neye eşittir?
- Ders sayısına
* Herhangi bir anda çakışan ders sayısının en büyüğüne (derinlik)
- En uzun dersin süresine
- Ders sayısının yarısına
- Bir
> Dersler başlangıca göre sıralanıp boş sınıfa açgözlü yerleştirilir.

? coktan
Huffman algoritmasının n karakter için karmaşıklığı nedir?
- Θ(n)
* Θ(n log n)
- Θ(n²)
- Θ(log n)
- Θ(2ⁿ)
> n − 1 birleştirme, her biri min-heap te Θ(log n).

? dy
0/1 sırt çantasında değer/ağırlık oranına göre açgözlü seçim en kötü durumda optimalin yarısından daha az değer verebilir, ama bu yöntem en iyi tekil eşyayla karşılaştırılırsa 1/2 yaklaşım garantisi elde edilir.
= doğru
> max(açgözlü, en değerli tek eşya) ≥ OPT/2.

? dy
Dijkstra algoritması açgözlü bir algoritma değildir.
= yanlış
> Her adımda en küçük geçici uzaklıklı düğümü kesinleştirir; açgözlüdür.

? klasik
Etkinlik seçiminde "en erken biten etkinliği seç" stratejisinin optimal olduğunu değişim argümanıyla ispatlayınız.
= a₁ en erken biten etkinlik olsun; O herhangi bir optimal çözüm, o₁ ise O daki en erken biten etkinlik. bitiş(a₁) ≤ bitiş(o₁) dir. O' = O − {o₁} ∪ {a₁} kümesi de çakışmasızdır: O daki diğer etkinlikler o₁ bittikten sonra başlar, dolayısıyla a₁ bittikten sonra da başlar. |O'| = |O| olduğundan O' de optimaldir ve a₁ i içerir. Kalan problem a₁ den sonra başlayan etkinliklerle aynı yapıdadır (optimal alt yapı); tümevarımla açgözlü çözüm optimaldir. Puanlama: değişimin kurulması (4), çakışmazlığın gösterilmesi (3), optimal alt yapı ve tümevarım (3).
> Bu iskelet birçok açgözlü algoritmanın doğruluk ispatında kullanılır.
