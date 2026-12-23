# 5. Hafta: Verinin Temsili

## kolay

? coktan
8 bitlik 2'ye tümleyen gösterimde temsil edilebilen sayı aralığı hangisidir?
* −128 … 127
- −127 … 127
- 0 … 255
- −127 … 128
- −256 … 255
> −2⁷ … 2⁷ − 1.

? coktan
−45 sayısının 8 bitlik 2'ye tümleyen gösterimi nedir?
- 10101101
* 11010011
- 11010010
- 00101101
- 11010100
> 00101101 → ters çevir 11010010 → +1.

? coktan
'A' karakterinin ASCII kodu 65 ise 'D' karakterinin kodu kaçtır?
- 67
- 69
* 68
- 100
- 72
> Harfler ardışık kodlanır.

? coktan
Türkçe 'ğ' karakteri UTF-8 ile kaç bayt yer kaplar?
- 1
- 3
- 4
* 2
- Karaktere göre değişmez, her zaman 1
> U+011F, 0x80–0x7FF aralığındadır.

? coktan
IEEE 754 tek duyarlıklı sayıda üs alanı kaç bittir?
- 7
- 11
- 23
- 16
* 8
> 1 + 8 + 23 = 32. {{neden: İşaret, üs ve kesir alanlarının bit dağılımını yaz}}

? dy
İşaret-büyüklük gösteriminde sıfırın iki farklı temsili (+0 ve −0) vardır.
= doğru
> 00000000 ve 10000000.

? klasik
−45 sayısını 8 bitle işaret-büyüklük, 1'e tümleyen ve 2'ye tümleyen gösterimlerinde yazınız. Her gösterimin temsil aralığını belirtiniz ve hangisinin donanımda neden tercih edildiğini açıklayınız.
= 45 = 00101101. İşaret-büyüklük: 10101101 (−127…127). 1'e tümleyen: 11010010 (−127…127). 2'ye tümleyen: 11010011 (−128…127). 2'ye tümleyen tercih edilir çünkü tek sıfır vardır ve çıkarma işlemi toplayıcıyla yapılabilir (a − b = a + (−b)); ek işaret kontrolüne gerek kalmaz. Puanlama: her gösterim 2, aralıklar 2, gerekçe 2.
> 2'ye tümleyende en soldaki bitin ağırlığı −2ⁿ⁻¹'dir.

? klasik
8 bitlik 2'ye tümleyen gösterimde verilen 11010011, 01111111, 10000000 ve 11111111 bit dizilerinin onlu değerlerini bulunuz. Aynı diziler işaretsiz yorumlanırsa değerler ne olur?
= 2'ye tümleyen: 11010011 = −128 + 83 = −45; 01111111 = 127; 10000000 = −128; 11111111 = −1. İşaretsiz: 211, 127, 128, 255. Puanlama: her dizi için iki yorum toplam 2,5. {{neden: En sol biti negatif ağırlıkla, diğerlerini pozitif ağırlıkla topla ¦ İşaret biti sıfır olduğundan pozitif ikili değerini oku ¦ Yalnızca en sol işaret bitinin negatif ağırlığını al ¦ Tüm bitleri bir olan dizinin değerini yaz}}
> Aynı bitler farklı türlerle farklı anlam taşır; tür bilgisi programdadır.

? klasik
'A' = 65 ve 'a' = 97 olduğuna göre ASCII'de büyük ve küçük harfler arasındaki farkı ikili düzeyde açıklayınız. 'G' harfini küçük harfe çeviren bit işlemini yazınız.
= Fark 97 − 65 = 32 = 2⁵; yani yalnızca 5. bit (sağdan 0'dan sayarak) farklıdır: 'A' = 01000001, 'a' = 01100001. 'G' = 71 = 01000111; 5. biti 1 yapmak için 0x20 ile OR: 01000111 OR 00100000 = 01100111 = 103 = 'g'. Puanlama: fark 4, ikili gösterim 2, işlem 4. {{neden: -}}
> Küçükten büyüğe çevirmek için ilgili bit AND 11011111 ile sıfırlanır.

? klasik
800 × 600 çözünürlüklü bir görüntünün (a) 1 bit siyah-beyaz, (b) 8 bit gri tonlamalı, (c) 24 bit renkli olarak sıkıştırılmadan saklanması için gereken boyutları bayt cinsinden bulunuz.
= Piksel sayısı 480.000. (a) 480.000 bit / 8 = 60.000 B. (b) 480.000 B. (c) 480.000 · 3 = 1.440.000 B ≈ 1,44 MB. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Toplam piksel sayısını piksel başına üç baytla çarp}}
> Renk derinliği k bit ise 2ᵏ renk gösterilebilir.

? klasik
CD kalitesinde ses 44,1 kHz örnekleme frekansı, 16 bit örnek ve 2 kanal (stereo) kullanır. Bit hızını ve 3 dakikalık bir şarkının sıkıştırılmamış boyutunu hesaplayınız.
= Bit hızı = 44.100 · 16 · 2 = 1.411.200 bit/s = 1.411,2 kbit/s. 3 dk = 180 s ⇒ 1.411.200 · 180 = 254.016.000 bit = 31.752.000 B ≈ 31,75 MB (≈ 30,3 MiB). Puanlama: bit hızı 5, boyut 5. {{neden: Örnekleme hızı, örnek biti ve kanal sayısını çarp ¦ Süreyi saniyeye çevir ¦ Bit hızını süreyle çarpıp sekize bölerek bayta çevir}}
> Boyut = frekans × bit derinliği × kanal × süre.

## orta

? coktan
8 bitlik 2'ye tümleyen gösterimde 100 + 50 işleminin sonucu nedir?
* −106
- 150
- 127
- −128
- 22
> 150 − 256 = −106; taşma oluşur.

? coktan
IEEE 754 tek duyarlıkta 0x41200000 hangi sayıyı gösterir?
- 2,5
* 10,0
- 5,0
- 20,0
- 1,25
> 0 10000010 0100… = 1,01 × 2³. {{neden: Onaltılıyı ikili alanlara ayırıp gizli bit ve yanlı üssü uygula}}

? coktan
"Ağaç" kelimesi UTF-8 ile kaç bayt tutar?
- 4
- 5
* 6
- 8
- 12
> A(1) + ğ(2) + a(1) + ç(2).

? coktan
44,1 kHz örneklemeyle kaydedilen bir seste teorik olarak kaydedilebilecek en yüksek frekans yaklaşık kaçtır?
- 44,1 kHz
- 88,2 kHz
- 11 kHz
* 22,05 kHz
- 20 Hz
> Nyquist: örnekleme frekansının yarısı.

? coktan
8 bitlik −3 (11111101) sayısı işaret genişletmeyle 16 bite çevrilirse onaltılı karşılığı nedir?
- 0x00FD
- 0x80FD
- 0xFD00
- 0x8003
* 0xFFFD
> İşaret biti (1) sola kopyalanır.

? dy
İki farklı işaretli sayının 2'ye tümleyen toplamında taşma oluşabilir.
= yanlış
> Sonucun büyüklüğü işlenenlerden büyük olamaz; taşma yalnızca aynı işaretlilerde olur.

? klasik
8 bitlik 2'ye tümleyen aritmetiğiyle aşağıdaki işlemleri yapınız ve her birinde taşma olup olmadığını gerekçesiyle belirtiniz: (a) 25 − 40 (b) 100 + 50 (c) −80 + (−60) (d) −100 + 60.
= (a) 00011001 + 11011000 = 11110001 = −15; işaretler farklı ⇒ taşma yok. (b) 01100100 + 00110010 = 10010110 = −106; iki pozitifin toplamı negatif ⇒ taşma. (c) 10110000 + 11000100 = (1)01110100 = 116; iki negatifin toplamı pozitif ⇒ taşma (doğru sonuç −140 aralık dışı). (d) 10011100 + 00111100 = 11011000 = −40; işaretler farklı ⇒ taşma yok. Puanlama: her şık 2,5. {{neden: Sayıları ikiye tümleyene çevirip ikili topla ¦ Farklı işaretli sayıların toplamında taşma oluşmaz ¦ İki pozitif sayıyı ikili olarak topla ¦ Aynı işaretli toplamda işaret değişimi taşma gösterir ¦ İki negatif sayıyı toplayıp dokuzuncu elde bitini at ¦ Aynı işaretli toplamda işaret değişimi taşma gösterir ¦ Negatif ve pozitif sayıları ikiye tümleyenle topla ¦ Farklı işaretli sayıların toplamında taşma oluşmaz}}
> Taşma kuralı: işaret bitine giren elde ile çıkan elde farklıysa taşma vardır.

? klasik
−5,75 sayısını IEEE 754 tek duyarlıklı biçimde yazınız; sonucu onaltılı olarak veriniz.
= 5,75 = 101,11₂ = 1,0111 × 2². İşaret s = 1. Üs = 2 + 127 = 129 = 10000001. Kesir = 0111 ardından 19 sıfır. 1 10000001 01110000000000000000000 ⇒ 1100 0000 1011 1000 0000 … = 0xC0B80000. Puanlama: ikili ve normalleştirme 3, üs 3, kesir 2, onaltılı 2. {{neden: Mutlak değeri ikiliye çevirip bilimsel biçimde normalleştir ¦ Sayı negatif olduğundan işaret bitini belirle ¦ Gerçek üsse yanlılık değerini ekleyip ikiliye çevir ¦ İşaret, üs ve kesir bitlerini sırayla birleştir ¦ Bit dizisini dörderli gruplayıp onaltılıya çevir}}
> Normalleştirilmiş sayılarda baştaki 1 saklanmaz (gizli bit).

? klasik
IEEE 754 tek duyarlıklı 0xC1480000 ve 0x42F60000 değerlerini onlu sayıya çeviriniz.
= 0xC1480000 = 1 10000010 1001000… ⇒ s = 1, üs = 130 − 127 = 3, anlamlı = 1,1001₂ ⇒ −1100,1₂ = −12,5. 0x42F60000 = 0 10000101 1110110… ⇒ üs = 133 − 127 = 6, anlamlı = 1,111011₂ ⇒ 1111011₂ = 123. Puanlama: her değer 5. {{neden: Onaltılıyı ikiliye çevirip işaret, üs ve kesir alanlarına ayır ¦ Üsten yanlılığı çıkar ve kesre gizli biti ekle ¦ Virgülü üs kadar kaydırıp onlu değere çevir ¦ Onaltılıyı ikiliye çevirip işaret, üs ve kesir alanlarına ayır ¦ Üsten yanlılığı çıkar ve kesre gizli biti ekle ¦ Virgülü üs kadar kaydırıp onlu değere çevir}}
> Önce onaltılıyı ikiliye açıp 1 + 8 + 23 bit olarak ayırın.

? klasik
UTF-8 kodlamanın kuralını (bayt sayısı ve önek bitleri) açıklayınız. 'ğ' (U+011F) karakterinin UTF-8 baytlarını onaltılı olarak bulunuz. "İstanbul" kelimesi UTF-8'de kaç bayttır?
= 1 bayt: 0xxxxxxx (U+0000–007F); 2 bayt: 110xxxxx 10xxxxxx (–07FF); 3 bayt: 1110xxxx 10xxxxxx 10xxxxxx (–FFFF); 4 bayt: 11110xxx + üç devam baytı. 0x11F = 00100 011111 (11 bit) ⇒ 110 00100, 10 011111 ⇒ 11000100 10011111 = C4 9F. "İstanbul": İ (U+0130) 2 bayt + 7 ASCII harf = 9 bayt. Puanlama: kural 4, 'ğ' 4, kelime 2. {{neden: Kod noktasını ikiliye çevirip iki baytlık şablona göre böl ¦ İki baytlık UTF-8 önek bitlerini parçaların başına ekle ¦ Baytları onaltılıya çevir; kelimedeki karakterlerin baytlarını topla}}
> ASCII metin UTF-8 ile değişmeden aynı kalır; bu geriye uyumluluk UTF-8'in yaygınlığının sebebidir.

? klasik
0,1 sayısının IEEE 754 tek duyarlıkta tam olarak saklanamamasının nedenini açıklayınız. Bir programda `if (a + b == 0.3)` yerine hangi karşılaştırma kullanılmalıdır? Tek duyarlıkta 16.777.217 sayısının neden tam saklanamadığını açıklayınız.
= 0,1 ikilide 0,000110011… şeklinde sonsuz tekrarlıdır; 23 bitlik kesirde yuvarlanır (saklanan değer ≈ 0,100000001490). Bu yüzden 0,1 + 0,2 tam 0,3 çıkmayabilir; |a + b − 0,3| < ε (ör. ε = 10⁻⁶) karşılaştırması kullanılmalıdır. 16.777.217 = 2²⁴ + 1; anlamlı kısım gizli bit dahil 24 bit olduğundan 2²⁴'ten büyük tam sayılarda son bit tutulamaz ve sayı 16.777.216'ya yuvarlanır. Puanlama: 0,1 açıklaması 4, karşılaştırma 3, 2²⁴ + 1 açıklaması 3.
> Para gibi kesin hesaplarda tam sayı (kuruş) veya ondalık türler kullanılır.

? klasik
Bir görüntü 1024 × 768 çözünürlüklüdür ve 256 renkli bir palet kullanmaktadır (paletteki her renk 24 bit). Görüntü verisi ve palet dahil toplam boyutu bulunuz. Aynı görüntü 24 bit doğrudan renkle saklansaydı boyut kaç kat olurdu?
= Piksel başına 8 bit (2⁸ = 256) ⇒ 1024 · 768 = 786.432 B. Palet 256 · 3 = 768 B. Toplam 787.200 B (≈ 768,75 KiB). 24 bit: 786.432 · 3 = 2.359.296 B ⇒ 2.359.296 / 787.200 ≈ 3,0 kat. Puanlama: görüntü verisi 4, palet 3, oran 3. {{neden: Palet boyutuna göre piksel başına gereken bit sayısını bul ¦ Görüntü verisi ile palet boyutunu ayrı ayrı bulup topla ¦ Piksel sayısını doğrudan renk baytıyla çarp ¦ Doğrudan renkli boyutu paletli toplam boyuta böl}}
> Paletli biçimler (ör. GIF) az renkli görüntülerde etkilidir.

## zor

? coktan
IEEE 754 tek duyarlıkta −0,75 sayısının onaltılı gösterimi nedir?
* 0xBF400000
- 0x3F400000
- 0xBF000000
- 0xC0400000
- 0xBEC00000
> −1,1 × 2⁻¹; üs 126 = 01111110.

? coktan
12 bitlik 2'ye tümleyen bir saklayıcıda saklanabilecek en küçük sayı kaçtır?
- −4096
* −2048
- −2047
- −1024
- 0
> −2¹¹.

? coktan
48 kHz, 24 bit, 6 kanallı (5.1) sıkıştırılmamış 1 dakikalık ses yaklaşık kaç MB'tır?
- 8,6
- 17,3
* 51,8
- 103,7
- 414,7
> 48.000 · 24 · 6 · 60 / 8.

? coktan
128 kbit/s MP3 dosyası CD kalitesine (1.411,2 kbit/s) göre yaklaşık kaç kat sıkıştırılmıştır?
- 2
- 5
- 44
* 11
- 128
> 1411,2 / 128 ≈ 11. {{neden: CD bit hızını MP3 bit hızına böl}}

? coktan
1011001 verisine çift eşlik (even parity) biti eklendiğinde eşlik biti ne olur ve aktarımda iki bit birden bozulursa ne olur?
- 1; iki bitlik hata düzeltilir
- 0; iki bitlik hata düzeltilir
- 1; iki bitlik hata fark edilir
- 0; her hata fark edilir
* 0; iki bitlik hata fark edilemez
> Dört tane 1 var (çift); iki bit değişince 1 sayısının paritesi değişmez.

? dy
IEEE 754'te üs alanının tüm bitleri 1 ve kesir alanı 0 ise değer sonsuzdur (±∞).
= doğru
> Kesir sıfırdan farklıysa NaN'dir.

? klasik
0,15625 ve −0,75 sayılarını IEEE 754 tek duyarlıklı biçimde yazınız. Bu biçimde temsil edilebilen en büyük sonlu sayının yaklaşık değerini ve neden üs alanının 255 değerinin normal sayılar için kullanılmadığını açıklayınız.
= 0,15625 = 0,00101₂ = 1,01 × 2⁻³ ⇒ s = 0, üs = 124 = 01111100, kesir 0100… ⇒ 0x3E200000. −0,75 = −0,11₂ = −1,1 × 2⁻¹ ⇒ s = 1, üs = 126 = 01111110, kesir 1000… ⇒ 0xBF400000. En büyük sonlu: üs 254 (gerçek 127), anlamlı ≈ 2 − 2⁻²³ ⇒ ≈ 3,4 · 10³⁸. Üs = 255 sonsuz ve NaN için ayrılmıştır (üs = 0 da sıfır ve alt normaller için). Puanlama: iki kodlama 3 + 3, en büyük değer 2, açıklama 2. {{neden: Onlu sayıyı ikiliye çevirip bilimsel biçimde normalleştir ¦ İşaret bitini, yanlı üssü ve kesir alanını belirle ¦ Alanları onaltılıya çevir; ikinci sayıyı ikili normalleştir ¦ İşaret bitini, yanlı üssü ve kesir alanını belirle ¦ Alanları onaltılıya çevir; en büyük normal üs ve kesri seç ¦ Anlamlı ile ikinin en büyük üssünü çarp}}
> Çift duyarlıkta en büyük değer ≈ 1,8 · 10³⁰⁸'dir.

? klasik
8 bitlik bir işlemcide 118 + 100 işlemi yapılmaktadır. Toplamayı ikili olarak yapınız; sonucu işaretsiz ve 2'ye tümleyen olarak yorumlayınız. Her yorumda hata (elde/taşma) olup olmadığını ve işlemcinin bunu hangi bayraklarla bildirdiğini açıklayınız.
= 118 = 01110110, 100 = 01100100; toplam 11011010 (en soldan elde çıkmaz). İşaretsiz: 218 doğru (218 ≤ 255), elde bayrağı C = 0. 2'ye tümleyen: 11011010 = −38; iki pozitifin toplamı negatif ⇒ taşma bayrağı V = 1 (doğru sonuç 218 > 127). Aynı toplayıcı her iki yorum için çalışır; işaretsiz için C, işaretli için V bayrağına bakılır. Puanlama: toplama 3, işaretsiz yorum 3, işaretli yorum 3, bayraklar 1. {{neden: Sayıları sekiz bitlik ikiliye çevirip topla ¦ En soldan elde çıkmadığı için işaretsiz sonucu doğrula ¦ En sol bit bir olduğundan sonucu işaretli yorumla ¦ İşaret değiştiği için taşma bayrağını bir yap}}
> Elde (carry) işaretsiz taşmayı, taşma (overflow) işaretli taşmayı gösterir.

? klasik
Bir telefon görüşmesi 8 kHz örnekleme ve 8 bit mono kayıtla sayısallaştırılmaktadır. (a) Bit hızını bulunuz. (b) 10 dakikalık bir görüşme kaç MB'tır? (c) İnsan sesinin önemli kısmı 3,4 kHz'e kadardır; bu örnekleme frekansının yeterliliğini Nyquist ölçütüyle değerlendiriniz.
= (a) 8000 · 8 · 1 = 64.000 bit/s = 64 kbit/s. (b) 64.000 · 600 = 38.400.000 bit = 4.800.000 B = 4,8 MB. (c) Nyquist: en az 2 · 3,4 = 6,8 kHz gerekir; 8 kHz > 6,8 kHz olduğundan yeterlidir, ancak 4 kHz üstü frekanslar kaybolur (müzik için uygun değildir). Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Örnekleme hızı, bit derinliği ve kanal sayısını çarp ¦ Bit hızını saniye cinsinden süreyle çarpıp bayta çevir ¦ En yüksek ses frekansının iki katını al}}
> 64 kbit/s, klasik sayısal telefon hattının (DS0) hızıdır.

? klasik
Bir sensör −40 °C ile +85 °C arasını 0,1 °C çözünürlükle ölçmektedir. Değerler ondalık çarpanla tam sayıya çevrilip (ör. 23,5 °C → 235) 2'ye tümleyen olarak saklanacaktır. En az kaç bit gerekir? 16 bitlik bir tam sayı türü seçilirse kaç bit boşa harcanır ve −12,3 °C'nin onaltılı gösterimi ne olur?
= Aralık −400 … 850. 2'ye tümleyen n bit: −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1. n = 11 ⇒ −1024 … 1023 ⇒ yeterli (n = 10 ⇒ 511 < 850 yetersiz). 16 bit seçilirse 5 bit fazladır. −12,3 → −123; 123 = 0x007B ⇒ ters çevir 0xFF84, +1 ⇒ 0xFF85. Puanlama: bit sayısı 5, boşa giden 2, onaltılı 3. {{neden: Sıcaklık sınırlarını tam sayıya ölçekleyip işaretli aralık formülünü dene ¦ Seçilen n değerini aralık formülünde yerine koy ¦ Aralığın istenen tüm değerleri kapsadığını doğrula ¦ Sıcaklığı ölçekleyip mutlak değeri onaltılıya çevir ¦ İkiye tümleyen için bitleri tersleyip bir ekle ¦ Terslenmiş onaltılı değere bir ekleyip toplamı yaz}}
> Bellek kısıtlı gömülü sistemlerde veri tipleri böyle hesaplanarak seçilir.

? klasik
Bir metin dosyası 10.000 karakter içermektedir; karakterlerin %80'i ASCII harf, %18'i Türkçeye özgü harf (ç, ğ, ı, ö, ş, ü ve büyükleri), %2'si emojidir. Dosyanın UTF-8 boyutunu bulunuz. Tüm karakterler UTF-32 (karakter başına 4 bayt) ile saklansaydı boyut ne olurdu ve UTF-8'in avantajı yüzde kaçtır?
= ASCII 8000 · 1 = 8000 B; Türkçe harfler (U+00C7–U+015F aralığı) 1800 · 2 = 3600 B; emoji 200 · 4 = 800 B ⇒ UTF-8 toplam 12.400 B. UTF-32: 10.000 · 4 = 40.000 B. Tasarruf: 1 − 12.400/40.000 = %69. Puanlama: UTF-8 boyutu 5, UTF-32 2, oran 3. {{neden: ASCII karakter sayısını bir baytla çarp ¦ Türkçe karakter sayısını iki baytla çarp ¦ Emoji sayısını dört baytla çarp ¦ Baytları topla; UTF-32 boyutuyla oranlayıp tasarruf yüzdesini bul}}
> Ağırlıklı olarak Latin harfli metinlerde UTF-8 en verimli Unicode kodlamasıdır.

? klasik
8, 16, 32 ve 64 bitlik işaretli (2'ye tümleyen) tam sayı türlerinin aralıklarını yazınız. Aşağıdaki veriler için en küçük uygun türü gerekçesiyle seçiniz: (a) bir kişinin yaşı, (b) Türkiye nüfusu (~85 milyon), (c) kuruş cinsinden en fazla 10 milyar TL olabilen banka bakiyesi.
= 8 bit: −128 … 127; 16 bit: −32.768 … 32.767; 32 bit: −2.147.483.648 … 2.147.483.647; 64 bit: ≈ ±9,22 · 10¹⁸. (a) Yaş 0–150 ⇒ 8 bit yeterlidir (işaretli 127'yi aşma ihtimali için işaretsiz 8 bit veya 16 bit güvenlidir). (b) 85 · 10⁶ < 2,1 · 10⁹ ⇒ 32 bit. (c) 10¹⁰ TL = 10¹² kuruş > 2,1 · 10⁹ ⇒ 32 bit yetmez, 64 bit gerekir. Puanlama: aralıklar 4, seçimler 2 + 2 + 2. {{neden: Nüfusu işaretli türlerin üst sınırlarıyla karşılaştır ¦ Değeri kapsayan en küçük türü seç ¦ Bakiyeyi kuruşa çevirip üst sınırla karşılaştır ¦ }}
> Tür seçimi hem bellek kullanımını hem taşma riskini belirler.

? klasik
Unix sistemlerinde zaman, 1 Ocak 1970 00:00 UTC'den itibaren geçen saniye sayısı olarak tutulur. Bu değer 32 bitlik işaretli tam sayıda saklanırsa hangi tarihte taşma olur? Taşma anında değer neye döner ve çözüm nedir?
= En büyük değer 2³¹ − 1 = 2.147.483.647 s ≈ 2.147.483.647 / (365,2425 · 86.400) ≈ 68,05 yıl ⇒ 19 Ocak 2038, 03:14:07 UTC. Bir saniye sonra değer 10000…0 = −2³¹ olur; bu da 13 Aralık 1901'i gösterir (2038 problemi). Çözüm: 64 bitlik zaman damgası (yaklaşık 292 milyar yıl yeter). Puanlama: tarih hesabı 5, taşma sonucu 3, çözüm 2. {{neden: İşaretli en büyük değeri bir yıldaki saniye sayısına böl ¦ Bulunan süreyi başlangıç tarihine ekle}}
> 2'ye tümleyen taşmasının gerçek dünyadaki en bilinen örneklerinden biridir.

? klasik
IEEE 754 tek duyarlıkta 1,0 ve −2,0 sayılarını kodlayınız. "Gizli bit" kavramını açıklayınız ve bu kodlamada neden bir bit kazanıldığını belirtiniz.
= 1,0 = 1,0 × 2⁰ ⇒ s = 0, üs = 127 = 01111111, kesir 0 ⇒ 0 01111111 000… = 0x3F800000. −2,0 = −1,0 × 2¹ ⇒ s = 1, üs = 128 = 10000000, kesir 0 ⇒ 1 10000000 000… = 0xC0000000. Normalleştirilmiş ikili sayılarda virgülden önceki basamak daima 1 olduğundan saklanmaz; 23 bitlik kesir alanıyla 24 bitlik duyarlık elde edilir. Puanlama: 1,0 kodlaması 3, −2,0 kodlaması 3, gizli bit açıklaması 4. {{neden: Sayıyı bilimsel ikili biçimde normalleştir ¦ İşaret bitini, yanlı üssü ve kesir alanını belirle ¦ Alanları birleştirip dörderli gruplayarak onaltılıya çevir ¦ Sayıyı bilimsel ikili biçimde normalleştir ¦ İşaret bitini, yanlı üssü ve kesir alanını belirle ¦ Alanları birleştirip dörderli gruplayarak onaltılıya çevir}}
> Alt normal sayılarda (üs alanı 0) gizli bit 0 kabul edilir.

? klasik
İkili kodlu onlu (BCD) gösterimde her onlu basamak 4 bitle ayrı ayrı kodlanır. 59 sayısını BCD ve saf ikili olarak yazınız. 0–9999 aralığındaki sayılar için iki gösterimin gerektirdiği bit sayılarını karşılaştırınız; BCD'nin hangi uygulamalarda tercih edildiğini belirtiniz.
= 59: BCD 0101 1001; ikili 111011. 0–9999: BCD 4 basamak × 4 = 16 bit; ikili ⌈log₂ 10.000⌉ = 14 bit (2¹⁴ = 16.384). BCD yaklaşık %14 daha fazla bit harcar ve 1010–1111 kodları kullanılmaz; ancak onlu gösterime dönüşüm kolaydır. Dijital saatler, yedi parçalı göstergeler ve finansal hesaplarda (ondalık yuvarlama hatasını önlemek için) tercih edilir. Puanlama: gösterimler 4, bit karşılaştırması 4, uygulamalar 2. {{neden: Her onlu rakamı ayrı kodla; basamak sayısını dörtle çarp ¦ Toplam değer sayısının ikili logaritmasını yukarı yuvarla}}
> 16 bitlik BCD ile 10.000, ikili ile 65.536 değer gösterilebilir.
