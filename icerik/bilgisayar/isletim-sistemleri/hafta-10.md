# 10. Hafta: Bellek Yönetimi

## kolay

? coktan
Mantıksal (sanal) adres ile fiziksel adres arasındaki fark nedir?
* Mantıksal adres CPU nun ürettiği adrestir; fiziksel adres bellek biriminin gördüğü gerçek adrestir
- İkisi her zaman aynıdır
- Fiziksel adres diskteki adrestir
- Mantıksal adres yalnızca çekirdekte kullanılır
- Mantıksal adres bayt cinsinden değildir
> Dönüşümü donanımdaki bellek yönetim birimi (MMU) yapar.

? coktan
Sayfalamada (paging) fiziksel bellek hangi birimlere bölünür?
- Sayfalara
* Çerçevelere (frame)
- Segmentlere
- Bloklara
- Sektörlere
> Mantıksal bellek aynı boyutta sayfalara (page) bölünür.

? coktan
Dış parçalanma (external fragmentation) nedir?
- Tahsis edilen bloğun içinde kullanılmayan alan
* Toplam boş bellek yeterli olduğu hâlde bitişik olmadığı için bir isteğin karşılanamaması
- Disk üzerindeki parçalanma
- Sayfa tablosunun büyümesi
- Önbellek ıskası
> Sayfalama dış parçalanmayı ortadan kaldırır.

? coktan
Sayfa boyutu 4 KB ise 20000 mantıksal adresinin sayfa numarası ve ofseti nedir?
- Sayfa 5, ofset 0
* Sayfa 4, ofset 3616
- Sayfa 4, ofset 4000
- Sayfa 3, ofset 7712
- Sayfa 2, ofset 3616
> 20000 = 4·4096 + 3616.

? coktan
Bitişik tahsiste "best fit" stratejisi hangi boşluğu seçer?
- İlk uygun boşluğu
* İsteği karşılayan en küçük boşluğu
- En büyük boşluğu
- Rastgele bir boşluğu
- Son kullanılan boşluğu
> Worst fit ise en büyük boşluğu seçer.

? dy
Sayfalamada iç parçalanma (internal fragmentation) oluşabilir.
= doğru
> Prosesin son sayfası tam dolmayabilir.

? dy
Sayfalama, prosesin fiziksel bellekte bitişik yerleşmesini gerektirir.
= yanlış
> Sayfalar herhangi bir boş çerçeveye yerleştirilebilir.

? klasik
Bellekteki boşluklar sırasıyla 100, 500, 200, 300 ve 600 KB dır. 212, 417, 112 ve 426 KB lık istekler sırayla gelmektedir. First fit, best fit ve worst fit stratejileriyle her isteğin nereye yerleştiğini gösteriniz ve hangisinin en verimli olduğunu belirtiniz.
= First fit: 212 → 500 (288 kalır), 417 → 600 (183 kalır), 112 → 288 (176 kalır), 426 yerleşemez (bekler). Best fit: 212 → 300 (88), 417 → 500 (83), 112 → 200 (88), 426 → 600 (174). Worst fit: 212 → 600 (388), 417 → 500 (83), 112 → 388 (276), 426 yerleşemez. Bu örnekte yalnızca best fit tüm istekleri karşılar; en verimli odur. Puanlama: her strateji (3 × 3), sonuç (1).
> Genel olarak first fit ve best fit benzer kullanım verir; first fit daha hızlıdır.

## orta

? coktan
Sayfa boyutu 4 bayt, sayfa tablosu: sayfa 0 → çerçeve 5, 1 → 6, 2 → 1, 3 → 2 ise mantıksal adres 13 hangi fiziksel adrese karşılık gelir?
- 21
* 9
- 13
- 25
- 5
> 13 = sayfa 3, ofset 1 → çerçeve 2: 2·4 + 1 = 9.

? coktan
32 bit mantıksal adres, 4 KB sayfa ve 4 baytlık sayfa tablosu girdisiyle tek seviyeli sayfa tablosunun boyutu nedir?
- 4 KB
- 1 MB
* 4 MB
- 4 GB
- 16 KB
> 2³²/2¹² = 2²⁰ girdi × 4 bayt = 4 MB.

? coktan
2048 baytlık sayfalarla 72.766 baytlık bir proses kaç çerçeve kullanır ve iç parçalanma ne kadardır?
- 35 çerçeve, 0 bayt
* 36 çerçeve, 962 bayt
- 36 çerçeve, 1086 bayt
- 35 çerçeve, 1086 bayt
- 37 çerçeve, 962 bayt
> 72.766 = 35·2048 + 1086; son çerçevede 2048 − 1086 = 962 bayt boşa gider.

? coktan
Segmentasyonda segment tablosu: segment 2 (taban 4300, sınır 400), segment 3 (taban 3200, sınır 1100). (3, 852) mantıksal adresinin fiziksel karşılığı nedir?
- 4352
* 4052
- 852
- 5152
- Adresleme hatası
> 852 < 1100; 3200 + 852 = 4052.

? coktan
Sıkıştırma (compaction) neyi çözmek için kullanılır ve hangi koşulu gerektirir?
- İç parçalanmayı; statik bağlama
* Dış parçalanmayı; çalışma anında (dinamik) adres bağlama
- Sayfa hatalarını; TLB
- Deadlock u; Banker algoritması
- Thrashing i; çalışma kümesi
> Prosesler taşındığında adresleri güncellenebilmelidir.

? dy
Sayfa boyutu büyüdükçe sayfa tablosu küçülür ama ortalama iç parçalanma artar.
= doğru
> Ortalama iç parçalanma proses başına yaklaşık yarım sayfadır.

? dy
Segmentasyonda dış parçalanma oluşmaz.
= yanlış
> Segmentler değişken boyutlu olduğundan dış parçalanma oluşabilir.

? klasik
Segment tablosu: segment 0 (taban 219, sınır 600), segment 1 (taban 2300, sınır 14), segment 2 (taban 90, sınır 100), segment 3 (taban 1327, sınır 580), segment 4 (taban 1952, sınır 96). Aşağıdaki mantıksal adreslerin fiziksel karşılıklarını bulunuz: (a) (0, 430), (b) (1, 10), (c) (2, 500), (d) (3, 400), (e) (4, 112).
= Ofset < sınır ise fiziksel = taban + ofset; değilse adresleme hatası (trap). (a) 430 < 600 → 219 + 430 = 649. (b) 10 < 14 → 2300 + 10 = 2310. (c) 500 ≥ 100 → hata. (d) 400 < 580 → 1327 + 400 = 1727. (e) 112 ≥ 96 → hata. Puanlama: kural (2), her adres (5 × 1,6).
> Sınır kontrolü koruma sağlar; hatalı erişim işletim sistemine trap üretir.

## zor

? coktan
Mantıksal adres alanı her biri 1024 kelimelik 64 sayfa, fiziksel bellek 32 çerçeveden oluşuyorsa mantıksal ve fiziksel adres kaç bittir?
- 15 ve 16
* 16 ve 15
- 16 ve 16
- 10 ve 5
- 6 ve 5
> Mantıksal: 6 + 10 = 16 bit; fiziksel: 5 + 10 = 15 bit.

? coktan
Proses başına sayfa tablosu taban yazmacı (PTBR) kullanılmasının bağlam değiştirmeye etkisi nedir?
* Bağlam değiştirmede yalnızca PTBR değiştirilir; sayfa tablosunun tamamını donanıma yüklemek gerekmez
- Bağlam değiştirme imkânsız hâle gelir
- Her bağlam değiştirmede tüm bellek kopyalanır
- Sayfa tablosu diske yazılır
- Etkisi yoktur
> Ancak her bellek erişimi iki erişim gerektirir; bu yüzden TLB kullanılır.

? coktan
Takas (swapping) ile ilgili hangisi doğrudur?
- Takas hiçbir maliyet getirmez
* Bir prosesin tamamı (veya sayfaları) geçici olarak diske yazılır ve sonra geri yüklenir; disk aktarım süresi nedeniyle maliyetlidir
- Takas yalnızca CPU yazmaçlarını kaydeder
- Takas deadlock u çözer
- Takas yalnızca mobil sistemlerde kullanılır
> Mobil sistemler genellikle takas yerine uygulamayı sonlandırmayı tercih eder.

? coktan
50 % kuralı (fifty-percent rule) first fit için ne söyler?
- Belleğin yarısı her zaman boştur
* N blok tahsis edildiğinde dış parçalanma nedeniyle yaklaşık 0,5N blok kaybedilir; belleğin yaklaşık üçte biri kullanılamaz olabilir
- Proseslerin yarısı bekler
- Sayfa hatalarının yarısı TLB ıskasıdır
- İç parçalanma %50 dir
> İstatistiksel bir gözlemdir.

? coktan
Paylaşılan kod (ör. bir metin düzenleyicinin kodu) sayfalamayla nasıl paylaşılır?
- Her proses kodun kendi kopyasını yükler
* Yeniden girilebilir (salt okunur) kod sayfaları, farklı proseslerin sayfa tablolarında aynı fiziksel çerçevelere eşlenir
- Kod diskte bırakılır
- Paylaşım segmentasyon olmadan mümkün değildir
- Yalnızca çekirdek kodu paylaşılabilir
> Her prosesin veri sayfaları ise ayrıdır.

? dy
Sayfalamada mantıksal adres sayfa numarası ve sayfa ofseti olarak ikiye ayrılır; ofset bitleri adres dönüşümünde değişmeden fiziksel adrese aktarılır.
= doğru
> Yalnızca sayfa numarası çerçeve numarasıyla değiştirilir.

? dy
Derleme zamanı bağlama (compile-time binding) kullanan bir proses bellekte farklı bir konuma taşınabilir.
= yanlış
> Mutlak adresler üretildiği için yeniden derleme gerekir; taşınabilirlik çalışma anı bağlama ile sağlanır.

? klasik
16 bitlik mantıksal adresler ve 1 KB sayfalarla çalışan bir sistemde sayfa tablosu: sayfa 0 → çerçeve 3, sayfa 1 → çerçeve 7, sayfa 2 → çerçeve 0, sayfa 3 → geçersiz. (a) Adres kaç bit sayfa, kaç bit ofsettir? (b) 0x0412 ve 0x0A2C adreslerini fiziksel adrese çeviriniz. (c) 0x0C00 adresine erişildiğinde ne olur?
= (a) 1 KB = 2¹⁰: 10 bit ofset, 6 bit sayfa numarası. (b) 0x0412 = 1042 = 1·1024 + 18: sayfa 1, ofset 18 → çerçeve 7: 7·1024 + 18 = 7186 = 0x1C12. 0x0A2C = 2604 = 2·1024 + 556: sayfa 2, ofset 556 → çerçeve 0: 556 = 0x022C. (c) 0x0C00 = 3072: sayfa 3, ofset 0. Sayfa geçersiz olduğundan MMU trap üretir (sayfa hatası veya koruma hatası); işletim sistemi sayfanın geçerli olup olmadığına göre sayfayı yükler veya prosesi sonlandırır. Puanlama: (a) 2, (b) 5, (c) 3.
> Onaltılık gösterimde ofset ilk 10 bit olduğundan dönüşüm bit işlemleriyle de yapılabilir.
