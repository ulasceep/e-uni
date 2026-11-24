# 11. Hafta: Sayfa Tabloları ve TLB

## kolay

? coktan
TLB (Translation Lookaside Buffer) nedir?
- Diskte bir önbellek
* Son kullanılan sayfa-çerçeve eşlemelerini tutan küçük, hızlı, ilişkisel (associative) donanım önbelleği
- Bir sayfa değiştirme algoritması
- Sayfa tablosunun diskteki kopyası
- Bir kesme işleyicisi
> TLB isabeti olursa sayfa tablosuna gitmeye gerek kalmaz.

? coktan
TLB olmadan sayfalamalı bir sistemde her bellek erişimi kaç fiziksel bellek erişimi gerektirir?
- 1
* 2
- 3
- 0
- Sayfa sayısı kadar
> Biri sayfa tablosu girdisi, biri verinin kendisi için.

? coktan
TLB isabet oranı %80, bellek erişimi 100 ns (TLB arama süresi ihmal) ise etkin erişim süresi nedir?
- 100 ns
* 120 ns
- 140 ns
- 180 ns
- 200 ns
> 0,8·100 + 0,2·200 = 120 ns.

? coktan
Çok seviyeli sayfa tablolarının temel amacı nedir?
- Erişimi hızlandırmak
* Büyük ve çoğu kullanılmayan adres alanları için sayfa tablosunun tamamını bitişik bellekte tutma gereğini ortadan kaldırmak
- TLB yi kaldırmak
- Sayfa boyutunu büyütmek
- Segmentasyonu desteklemek
> Kullanılmayan bölgeler için iç tablolar oluşturulmaz.

? coktan
Sayfa tablosu girdisindeki geçerli-geçersiz (valid-invalid) bit ne işe yarar?
- Sayfanın değiştirilip değiştirilmediğini gösterir
* Sayfanın prosesin adres alanında olup olmadığını (veya bellekte bulunup bulunmadığını) gösterir
- Sayfanın kaç kez kullanıldığını sayar
- Sayfanın boyutunu gösterir
- Sayfanın sahibini gösterir
> Geçersiz sayfaya erişim trap üretir.

? dy
Bağlam değiştirmede TLB ya temizlenmeli ya da girdiler adres alanı tanıtıcısı (ASID) ile etiketlenmelidir.
= doğru
> Aksi hâlde yeni proses eski prosesin eşlemelerini kullanır.

? dy
TLB, sayfa tablosunun tamamını içerecek kadar büyüktür.
= yanlış
> Genellikle 32–1024 girdi arasındadır.

? klasik
32 bit mantıksal adres ve 4 KB sayfa kullanan bir sistemde iki seviyeli sayfa tablosu kullanılmaktadır; dış ve iç tablolar eşit sayıda bitle indekslenmektedir. (a) Adres bitlerinin bölünüşünü gösteriniz. (b) 0x00403004 adresinin dış indeks, iç indeks ve ofsetini bulunuz. (c) Tek seviyeli tabloya göre bellek kazancının nedenini açıklayınız.
= (a) Ofset 12 bit (4 KB); kalan 20 bit: dış 10, iç 10. (b) 0x00403004 = 0000 0000 0100 0000 0011 0000 0000 0100. Üst 10 bit: 0000000001 = 1; sonraki 10 bit: 0000000011 = 3; ofset 0x004 = 4. Dış indeks 1, iç indeks 3, ofset 4. (c) Tek seviyeli tablo her zaman 2²⁰ girdi (4 MB) ister; iki seviyede dış tablo (4 KB) tutulur ve yalnızca kullanılan 4 MB lık bölgeler için iç tablolar (her biri 4 KB) oluşturulur. Seyrek adres alanlarında büyük kazanç sağlar. Puanlama: (a) 3, (b) 4, (c) 3.
> Her TLB ıskasında bir yerine iki tablo erişimi gerekir.

## orta

? coktan
TLB arama 20 ns, bellek erişimi 100 ns, TLB isabet oranı %80 ise etkin erişim süresi nedir?
- 120 ns
* 140 ns
- 122 ns
- 160 ns
- 100 ns
> İsabet: 120 ns, ıska: 20 + 100 + 100 = 220 ns. 0,8·120 + 0,2·220 = 140 ns.

? coktan
TLB arama 20 ns, bellek erişimi 100 ns ve TLB isabet oranı %98 ise etkin erişim süresi nedir?
- 120 ns
* 122 ns
- 140 ns
- 102 ns
- 118 ns
> 0,98·120 + 0,02·220 = 117,6 + 4,4 = 122 ns.

? coktan
Ters (inverted) sayfa tablosunun özelliği nedir?
- Her proses için ayrı tablo vardır
* Fiziksel belleğin her çerçevesi için bir girdi vardır; sistemde tek tablo bulunur
- Her sanal sayfa için bir girdi vardır
- TLB nin yerini alır
- Yalnızca 16 bit sistemlerde kullanılır
> Girdi (PID, sayfa numarası) tutar; arama hash tablosuyla hızlandırılır.

? coktan
64 bit adres alanında hiyerarşik sayfa tablolarının sorunu nedir?
- Hiç sorun yoktur
* Çok fazla seviye gerekir; her TLB ıskasında çok sayıda bellek erişimi yapılır
- Sayfa boyutu küçülür
- TLB kullanılamaz
- Adresler 32 bite indirgenir
> Bu yüzden pratikte 48 bit sanal adres ve 4 seviye (x86-64) kullanılır.

? coktan
x86-64 sisteminde 48 bit sanal adres, 4 KB sayfa ve 8 baytlık girdilerle 4 seviyeli sayfa tablosunda her seviye kaç bit ile indekslenir?
- 10
* 9
- 12
- 8
- 16
> 4 KB / 8 B = 512 = 2⁹ girdi; 4·9 + 12 = 48.

? dy
Hash sayfa tabloları, adres alanı 32 bitten büyük olan sistemlerde seyrek adres alanları için kullanılır.
= doğru
> Sanal sayfa numarası hash lenir; çakışmalar zincirle çözülür.

? dy
Ters sayfa tablosu paylaşılan bellek uygulamasını kolaylaştırır.
= yanlış
> Her çerçeve için tek girdi olduğundan bir çerçeveyi birden çok sanal adrese eşlemek zordur.

? klasik
Bellek erişim süresi 100 ns, TLB arama süresi 10 ns dir. (a) TLB isabet oranı %90 iken etkin erişim süresini, (b) etkin erişim süresinin 115 ns i geçmemesi için gereken en düşük isabet oranını hesaplayınız (tek seviyeli sayfa tablosu).
= İsabet: 10 + 100 = 110 ns; ıska: 10 + 100 + 100 = 210 ns. (a) EAT = 0,9·110 + 0,1·210 = 99 + 21 = 120 ns. (b) h·110 + (1 − h)·210 ≤ 115 ⇒ 210 − 100h ≤ 115 ⇒ h ≥ 0,95. En az %95 isabet gerekir. Puanlama: isabet/ıska süreleri (3), (a) 3, (b) 4.
> İki seviyeli tabloda ıska maliyeti 310 ns olurdu.

## zor

? coktan
İki seviyeli sayfa tablosunda TLB 10 ns, bellek 100 ns ve isabet oranı %95 ise etkin erişim süresi nedir?
- 115 ns
* 120 ns
- 125 ns
- 110 ns
- 130 ns
> İsabet 110 ns, ıska 10 + 3·100 = 310 ns. 0,95·110 + 0,05·310 = 104,5 + 15,5 = 120 ns.

? coktan
32 bit sistemde sayfa boyutu 4 KB den 4 MB a çıkarılırsa (huge page) ne olur?
- TLB kapsamı küçülür
* Aynı TLB girdi sayısıyla çok daha geniş bir bellek alanı kapsanır (TLB reach artar), ancak iç parçalanma artar
- Sayfa tablosu büyür
- Sayfa hataları artar
- Hiçbir şey değişmez
> TLB reach = girdi sayısı × sayfa boyutu.

? coktan
64 girdili bir TLB ve 4 KB sayfa için TLB kapsamı (reach) nedir?
- 64 KB
* 256 KB
- 4 MB
- 1 MB
- 16 KB
> 64 × 4 KB = 256 KB.

? coktan
Sayfa tablosu girdisindeki "kirli (dirty/modified)" bit neden kullanılır?
- Sayfanın geçerli olduğunu belirtmek için
* Sayfa bellekte değiştirildiyse değiştirme sırasında diske geri yazılması gerektiğini belirtmek için
- Sayfanın paylaşıldığını belirtmek için
- Erişim izinlerini belirtmek için
- TLB isabetini belirtmek için
> Kirli olmayan sayfa diske yazılmadan atılabilir.

? coktan
Sayfa tablosu girdisindeki koruma bitleri (okuma/yazma/çalıştırma) ihlal edildiğinde ne olur?
- Erişim sessizce yapılır
* Donanım bir koruma hatası (trap) üretir ve işletim sistemi genellikle prosese sinyal gönderir (ör. SIGSEGV)
- Sayfa diske yazılır
- TLB temizlenir
- Sistem yeniden başlatılır
> NX (çalıştırılamaz) biti yığın taşması saldırılarını zorlaştırır.

? dy
Bir TLB ıskası her zaman sayfa hatası (page fault) demektir.
= yanlış
> TLB ıskasında eşleme sayfa tablosunda bulunabilir; sayfa hatası ancak sayfa bellekte değilse oluşur.

? dy
Bazı mimarilerde TLB ıskaları donanım yerine işletim sistemi tarafından yazılımla ele alınır.
= doğru
> Örneğin MIPS ve bazı SPARC işlemcileri.

? klasik
Bir sistemde 36 bit sanal adres, 32 bit fiziksel adres, 8 KB sayfa ve 4 baytlık sayfa tablosu girdileri vardır. (a) Sanal ve fiziksel sayfa/çerçeve sayısını bulunuz. (b) Tek seviyeli sayfa tablosunun boyutunu hesaplayınız. (c) Sayfa tablosunun her parçası bir sayfaya sığacak şekilde çok seviyeli tablo kaç seviye gerektirir?
= (a) Ofset: 8 KB = 2¹³ → 13 bit. Sanal sayfa: 2³⁶/2¹³ = 2²³ sayfa. Fiziksel çerçeve: 2³²/2¹³ = 2¹⁹ çerçeve. (b) 2²³ girdi × 4 B = 2²⁵ B = 32 MB. (c) Bir sayfaya 8 KB/4 B = 2¹¹ girdi sığar → her seviye 11 bit. Sayfa numarası 23 bit: ⌈23/11⌉ = 3 seviye (11 + 11 + 1 veya 1 + 11 + 11). Puanlama: (a) 3, (b) 3, (c) 4.
> En üst seviye yalnızca 2 girdi içerir.
