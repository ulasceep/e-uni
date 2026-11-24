# 12. Hafta: Sanal Bellek

## kolay

? coktan
Sanal belleğin temel faydası nedir?
- Diski hızlandırmak
* Programların fiziksel bellekten büyük olabilmesi ve yalnızca gerekli kısımlarının bellekte tutulması
- Sayfa tablosunu kaldırmak
- Önbelleği büyütmek
- CPU yu hızlandırmak
> Daha fazla proses aynı anda bellekte tutulabilir.

? coktan
Talep sayfalama (demand paging) ne demektir?
* Bir sayfa yalnızca ihtiyaç duyulduğunda (ilk erişildiğinde) belleğe yüklenir
- Tüm sayfalar program başlarken yüklenir
- Sayfalar rastgele yüklenir
- Sayfalar asla diske yazılmaz
- Sayfa boyutu talebe göre değişir
> Hiç kullanılmayan sayfalar hiç yüklenmez.

? coktan
Sayfa hatası (page fault) ne zaman oluşur?
- TLB ıskasında her zaman
* Erişilen sayfa geçerli ama fiziksel bellekte bulunmadığında
- Sayfa tablosu dolduğunda
- Disk dolduğunda
- Proses sonlandığında
> İşletim sistemi sayfayı diskten boş bir çerçeveye yükler.

? coktan
Belady anomalisi hangi algoritmada görülür?
* FIFO
- LRU
- OPT
- LFU olmayan yığın (stack) algoritmalarında
- Hiçbirinde
> Çerçeve sayısı arttığı hâlde sayfa hatası sayısı artabilir.

? coktan
Thrashing nedir?
- Diskin bozulması
* Proseslerin çalışmaktan çok sayfa değiştirme ile meşgul olması ve CPU kullanımının çökmesi
- Belleğin sıkıştırılması
- Sayfa tablosunun silinmesi
- TLB nin dolması
> Proseslerin çalışma kümeleri belleğe sığmadığında ortaya çıkar.

? dy
OPT (optimal) sayfa değiştirme algoritması gelecekte en uzun süre kullanılmayacak sayfayı değiştirir ve pratikte uygulanamaz.
= doğru
> Geleceği bilmeyi gerektirir; diğer algoritmaları değerlendirmek için ölçüt olarak kullanılır.

? dy
LRU algoritmasında Belady anomalisi görülebilir.
= yanlış
> LRU bir yığın (stack) algoritmasıdır; çerçeve artınca hata sayısı artmaz.

? klasik
Referans dizisi 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 ve 3 çerçeve için FIFO, OPT ve LRU algoritmalarının sayfa hatası sayılarını bulunuz (başlangıçta çerçeveler boş).
= FIFO: 15 sayfa hatası. OPT: 9 sayfa hatası. LRU: 12 sayfa hatası. (İlk 3 erişim her algoritmada zorunlu hatadır.) Örnek LRU izi: 7, 0, 1 (3 hata); 2 → 7 çıkar; 0 isabet; 3 → 1 çıkar; 0 isabet; 4 → 2 çıkar; 2 → 3 çıkar; 3 → 0 çıkar; 0 → 4 çıkar; 3, 2 isabet; 1 → 0 çıkar; 2 isabet; 0 → 3 çıkar; 1 isabet; 7 → 2 çıkar; 0, 1 isabet: toplam 12. Puanlama: FIFO (3), OPT (3), LRU (3), çerçeve izinin gösterilmesi (1).
> Sıralama OPT ≤ LRU ≤ FIFO bu dizide gözlenir ama her dizide garanti değildir (LRU ve FIFO arasında).

## orta

? coktan
Referans dizisi 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 için FIFO ile 3 ve 4 çerçevede sayfa hatası sayıları nedir?
- 10 ve 9
* 9 ve 10
- 9 ve 8
- 12 ve 10
- 7 ve 6
> Çerçeve artarken hata sayısının artması Belady anomalisidir.

? coktan
Referans dizisi 0, 1, 2, 3, 0, 1, 4, 0, 1, 2, 3, 4 ve 3 çerçeve için LRU kaç sayfa hatası verir?
- 7
- 9
* 10
- 8
- 12
> FIFO 9, OPT 7, LRU 10: bu dizide LRU, FIFO dan kötüdür.

? coktan
Bellek erişimi 200 ns, sayfa hatası servis süresi 8 ms ve sayfa hatası olasılığı 0,001 ise etkin erişim süresi yaklaşık nedir?
- 200 ns
- 1 µs
* 8,2 µs
- 8 ms
- 80 µs
> 0,999·200 + 0,001·8.000.000 ≈ 8199,8 ns: bellek 40 kat yavaşlar.

? coktan
Saat (clock / ikinci şans) algoritması nasıl çalışır?
- En eski sayfayı koşulsuz atar
* Dairesel listede kullanım (reference) biti 1 olan sayfanın bitini 0 yapıp geçer; biti 0 olan ilk sayfayı atar
- En az kullanılan sayfayı sayaçla bulur
- Rastgele sayfa atar
- Geleceğe bakar
> LRU nun düşük maliyetli bir yaklaşımıdır.

? coktan
Çalışma kümesi (working set) modeli thrashing i nasıl önler?
- Tüm prosesleri belleğe alarak
* Her prosesin son Δ referansta kullandığı sayfaları tahmin eder; toplam talep fiziksel belleği aşarsa bazı prosesleri askıya alır
- Sayfa boyutunu büyüterek
- LRU yu kapatarak
- TLB yi büyüterek
> Sayfa hatası frekansı (PFF) yöntemi de benzer amaçla çerçeve sayısını ayarlar.

? dy
Kirli (değiştirilmiş) bir sayfayı atmak, temiz bir sayfayı atmaktan daha maliyetlidir.
= doğru
> Kirli sayfa önce diske yazılmalıdır; iki disk G/Ç işlemi gerekebilir.

? dy
Global sayfa değiştirmede bir proses yalnızca kendi çerçevelerinden kurban seçebilir.
= yanlış
> Bu yerel (local) değiştirmedir; global değiştirmede tüm çerçevelerden seçilebilir.

? klasik
Referans dizisi 1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6 için 4 çerçevede FIFO, LRU ve OPT sayfa hatası sayılarını bulunuz ve sonuçları yorumlayınız.
= FIFO: 14 hata. LRU: 10 hata. OPT: 8 hata. Yorum: OPT alt sınırı verir; LRU, yakın geçmişin yakın geleceği tahmin ettiği yerellik (locality) özelliği sayesinde FIFO dan belirgin şekilde iyidir; FIFO sık kullanılan sayfaları da sırf eski oldukları için atar. (3 çerçeve için sırasıyla 16, 15, 11.) Puanlama: her algoritma (3 × 3), yorum (1).
> Gerçek sistemler LRU yu donanım desteğiyle (kullanım biti) yaklaşık olarak uygular.

## zor

? coktan
Bellek erişimi 200 ns ve sayfa hatası servisi 8 ms iken yavaşlamanın %10 un altında kalması için sayfa hatası olasılığı en fazla ne olmalıdır?
- 0,001
- 0,0001
* Yaklaşık 2,5·10⁻⁶ (400.000 erişimde 1)
- 0,01
- 10⁻⁹
> 220 > 200 + p·7.999.800 ⇒ p < 2,5·10⁻⁶.

? coktan
Yığın (stack) algoritması özelliği neyi garanti eder?
* n çerçeveyle bellekte bulunan sayfalar kümesi her zaman n + 1 çerçeveyle bulunan kümenin alt kümesidir; bu yüzden Belady anomalisi oluşmaz
- Sayfaların yığında saklanmasını
- Sayfa hatalarının sıfır olmasını
- Algoritmanın FIFO olmasını
- Kirli sayfaların yazılmamasını
> LRU ve OPT yığın algoritmalarıdır.

? coktan
Bir sistemde CPU kullanımı %15, disk (sayfalama) kullanımı %97 ise en uygun eylem hangisidir?
- Çoklu programlama derecesini artırmak
* Çoklu programlama derecesini azaltmak (bazı prosesleri askıya almak)
- Daha hızlı CPU takmak
- Daha büyük disk takmak
- Hiçbir şey yapmamak
> Sistem thrashing durumundadır.

? coktan
Kopyala-yaz (copy-on-write) ve talep sayfalamanın fork + exec örüntüsüne katkısı nedir?
- fork u yavaşlatır
* Ebeveynin sayfaları kopyalanmadan paylaşıldığından ve exec hemen yeni görüntüyü yüklediğinden gereksiz kopyalama neredeyse hiç yapılmaz
- exec i gereksiz kılar
- Sayfa hatalarını artırır
- Belleği iki katına çıkarır
> vfork ise adres alanını hiç kopyalamaz, ebeveyni askıya alır.

? coktan
Bir program 2 boyutlu int dizi[128][128] üzerinde dolaşıyor; sayfa boyutu 128 int (her satır bir sayfa) ve prosese 1 veri çerçevesi verilmiş. Sütun sütun dolaşan (iç döngü satır indeksi) kod kaç sayfa hatası üretir?
- 128
* 16.384
- 1
- 256
- 64
> Her erişim farklı bir satıra (sayfaya) gider: 128 × 128. Satır satır dolaşmak yalnızca 128 hata üretirdi.

? dy
Ön sayfalama (prepaging), yüklenen sayfaların çoğu kullanılmazsa performansı düşürebilir.
= doğru
> Kazanç, ön yüklenen sayfaların kullanılan oranına bağlıdır.

? dy
Sayfa boyutunu küçültmek her zaman sayfa hatası sayısını azaltır.
= yanlış
> Küçük sayfalar daha hassas yerellik sağlar ama daha fazla sayfa hatası ve daha büyük sayfa tablosu demektir.

? klasik
Thrashing in nedenini, CPU kullanımı ile çoklu programlama derecesi arasındaki ilişki üzerinden açıklayınız. Çalışma kümesi modeli ve sayfa hatası frekansı (PFF) yöntemleriyle nasıl önlenebileceğini anlatınız.
= Çoklu programlama derecesi arttıkça CPU kullanımı önce artar. Proseslerin toplam çalışma kümesi fiziksel belleği aştığında prosesler sürekli birbirinin sayfalarını atar; sayfa hataları artar, prosesler G/Ç beklerken CPU boşalır. İşletim sistemi düşük CPU kullanımını görüp daha fazla proses eklerse durum kötüleşir ve CPU kullanımı çöker: thrashing. Çalışma kümesi: her prosesin son Δ referanstaki farklı sayfaları WSS_i hesaplanır; D = Σ WSS_i, çerçeve sayısı m yi aşarsa bir proses askıya alınır, yeterli bellek varsa yeni proses alınır. PFF: her prosesin sayfa hatası oranı izlenir; üst eşiği aşarsa prosese çerçeve verilir, alt eşiğin altına düşerse çerçeve alınır; boş çerçeve yoksa proses askıya alınır. Puanlama: neden ve CPU kullanımı grafiği açıklaması (4), çalışma kümesi (3), PFF (3).
> Yerellik ilkesi her iki yöntemin de temelidir.
