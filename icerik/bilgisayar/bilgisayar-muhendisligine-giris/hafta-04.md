# 4. Hafta: Sayı Sistemleri ve Dönüşümler

## kolay

? coktan
(11001101)₂ sayısının onlu karşılığı nedir?
* 205
- 201
- 213
- 197
- 225
> 128 + 64 + 8 + 4 + 1.

? coktan
200 sayısının onaltılı karşılığı nedir?
- B8
* C8
- C0
- 8C
- D8
> 12 · 16 + 8 = 200. {{neden: Sayının onaltıya bölümünden bölüm ve kalanı basamak yap}}

? coktan
8 bit ile kaç farklı değer gösterilebilir?
- 8
- 128
* 256
- 255
- 64
> 2⁸.

? coktan
1 KiB kaç bayttır?
- 1000
- 1048
- 8192
* 1024
- 100
> 2¹⁰.

? coktan
Unix dosya izni rwxr-xr-x hangi sekizli sayıyla gösterilir?
- 644
- 777
- 711
- 555
* 755
> 111 101 101.

? dy
100 Mbit/s bir internet bağlantısı saniyede 12,5 MB veri aktarabilir.
= doğru
> 100 / 8 = 12,5. {{neden: Biti bayta çevirmek için sekize böl}}

? klasik
Aşağıdaki sayıları onlu sisteme çeviriniz: (a) (11001101)₂ (b) (7F3)₁₆ (c) (357)₈ (d) (101,101)₂.
= (a) 128 + 64 + 8 + 4 + 1 = 205. (b) 7 · 256 + 15 · 16 + 3 = 1792 + 240 + 3 = 2035. (c) 3 · 64 + 5 · 8 + 7 = 239. (d) 4 + 1 + 0,5 + 0,125 = 5,625. Puanlama: her şık 2,5. {{neden: İkili basamakları ikinin kuvvetleriyle çarpıp topla ¦ Onaltılı basamakları onaltının kuvvetleriyle çarpıp topla ¦ Sekizli basamakları sekizin kuvvetleriyle çarpıp topla ¦ Tam ve kesirli basamakları ikinin uygun kuvvetleriyle çarpıp topla}}
> Kesirli basamakların ağırlıkları 2⁻¹, 2⁻², 2⁻³…

? klasik
200 sayısını ardışık bölme yöntemiyle ikiliye çeviriniz; sonucu sekizli ve onaltılı sistemlere gruplama yöntemiyle dönüştürünüz.
= 200/2 = 100 k0, 50 k0, 25 k0, 12 k1, 6 k0, 3 k0, 1 k1, 0 k1 ⇒ kalanlar sondan başa (11001000)₂. Sekizli: 011 001 000 = (310)₈. Onaltılı: 1100 1000 = (C8)₁₆. Puanlama: ikili 5, sekizli 2,5, onaltılı 2,5. {{neden: Sayıyı sıfır olana kadar ardışık ikiye bölüp kalanları kaydet ¦  ¦ İkili bitleri sağdan üçerli gruplayıp sekizli rakamlara çevir ¦ İkili bitleri sağdan dörderli gruplayıp onaltılı rakamlara çevir}}
> Kontrol: 3 · 64 + 1 · 8 = 200 ✓.

? klasik
n bit ile kaç farklı değer gösterilebileceğini ve N farklı değeri kodlamak için gereken en az bit sayısını veren formülleri yazınız. 26 harf, 1000 öğrenci numarası ve 150 ürün kodu için gerekli bit sayılarını bulunuz.
= n bit ⇒ 2ⁿ değer; N değer ⇒ ⌈log₂ N⌉ bit. 26 harf: 2⁴ = 16 < 26 ≤ 32 = 2⁵ ⇒ 5 bit. 1000: 2⁹ = 512 < 1000 ≤ 1024 ⇒ 10 bit. 150: 2⁷ = 128 < 150 ≤ 256 ⇒ 8 bit. Puanlama: formüller 4, hesaplar 2 + 2 + 2. {{neden:  ¦ Her bit iki olasılık sunduğundan toplam değer sayısını yaz ¦ Üstel ifadeyi tersine çevirip yukarı yuvarla ¦ Değeri ikinin ardışık iki kuvveti arasına yerleştir ¦ Üstteki kuvvetin üssünü gereken bit sayısı olarak al ¦ Değeri ikinin ardışık iki kuvveti arasına yerleştir ¦ Üstteki kuvvetin üssünü gereken bit sayısı olarak al ¦ Değeri ikinin ardışık iki kuvveti arasına yerleştir ¦ Üstteki kuvvetin üssünü gereken bit sayısı olarak al}}
> Bir bit eklemek gösterilebilen değer sayısını iki katına çıkarır.

? klasik
(101101111010)₂ sayısını onaltılı ve sekizli sistemlere çeviriniz; (3AF)₁₆ sayısını ikili sisteme çeviriniz.
= Onaltılı: 1011 0111 1010 = (B7A)₁₆. Sekizli: 101 101 111 010 = (5572)₈. (3AF)₁₆ = 0011 1010 1111 = (1110101111)₂. Puanlama: her dönüşüm yaklaşık 3,3. {{neden: Bitleri sağdan dörderli gruplayıp onaltılı karşılıklarını yaz ¦ Bitleri sağdan üçerli gruplayıp sekizli karşılıklarını yaz ¦ Her onaltılı basamağı dört bitlik ikili karşılığıyla değiştir}}
> Her onaltılı basamak tam olarak 4 bite karşılık gelir.

? klasik
Bilgi miktarı birimlerinde SI (kB, MB, GB) ve IEC (KiB, MiB, GiB) öneklerinin farkını açıklayınız. 500 GB'lık bir diskin işletim sisteminde neden yaklaşık 465 GiB olarak göründüğünü hesapla gösteriniz.
= SI önekleri 10'un kuvvetleridir (1 GB = 10⁹ B); IEC önekleri 2'nin kuvvetleridir (1 GiB = 2³⁰ = 1.073.741.824 B). Üretici 500 GB = 500 · 10⁹ B satar; işletim sistemi 2³⁰'a böler: 500 · 10⁹ / 1.073.741.824 ≈ 465,66 GiB. Disk eksik değildir; aynı miktar farklı birimle ifade edilmektedir. Puanlama: fark 4, hesap 4, yorum 2. {{neden: -}}
> 1 TB ≈ 0,909 TiB; fark büyük birimlerde artar.

? klasik
Web'de kullanılan #FF8800 renk kodunun kırmızı, yeşil ve mavi bileşenlerini onlu olarak bulunuz. Her bileşen kaç bitle gösterilir ve toplam kaç farklı renk tanımlanabilir?
= FF = 255 (kırmızı), 88 = 8 · 16 + 8 = 136 (yeşil), 00 = 0 (mavi) ⇒ turuncu. Her bileşen 2 onaltılı basamak = 8 bit; toplam 24 bit ⇒ 2²⁴ = 16.777.216 renk. Puanlama: bileşenler 6, bit sayısı 2, renk sayısı 2. {{neden: Onaltılı renk çiftlerini onlu değerlere çevir ¦ Kırmızı ve yeşil ağırlıklı karışımın rengini belirle ¦ Üç renk bileşeninin bit sayılarını topla ¦ Toplam bit sayısını ikinin üssü yap}}
> "24 bit renk" veya "gerçek renk" olarak adlandırılır.

## orta

? coktan
0,625 sayısının ikili karşılığı nedir?
* 0,101
- 0,110
- 0,011
- 0,1001
- 0,111
> 0,5 + 0,125.

? coktan
2 GiB'lık bir dosya 100 Mbit/s hızla yaklaşık kaç saniyede indirilir?
- 20
* 172
- 80
- 1372
- 2
> 2 · 2³⁰ · 8 / 10⁸.

? coktan
1920 × 1080 çözünürlüklü, piksel başına 24 bit renkli sıkıştırılmamış bir görüntü yaklaşık kaç MB'tır?
- 2,1
- 3,1
* 6,2
- 49,8
- 24
> 1920 · 1080 · 3 B.

? coktan
0,1 onlu sayısının ikili gösterimi için doğru ifade hangisidir?
- 0,1
- 0,0001
- 0,01
* Sonsuz tekrarlı bir kesirdir (0,000110011…)
- Tam olarak 0,0011
> Paydası 2'nin kuvveti olmayan kesirler ikilide sonlu değildir.

? coktan
1 TB'lık (10¹² B) bir disk yaklaşık kaç TiB'dir?
- 1,1
- 1
- 0,82
- 1,024
* 0,91
> 10¹² / 2⁴⁰.

? dy
Bir sayının onaltılı gösterimindeki her basamak tam olarak 4 bite karşılık gelir.
= doğru
> 16 = 2⁴. {{neden: Onaltı tabanını ikinin kuvveti olarak yaz}}

? klasik
13,375 ve 0,1 sayılarını ikiliye çeviriniz; 0,1'in bilgisayarda neden tam olarak saklanamadığını açıklayınız.
= 13 = 1101; 0,375 × 2 = 0,75 (0), 1,5 (1), 1,0 (1) ⇒ 0,011 ⇒ 13,375 = (1101,011)₂. 0,1: 0,2 (0), 0,4 (0), 0,8 (0), 1,6 (1), 1,2 (1), 0,4 (0), 0,8 (0), 1,6 (1), 1,2 (1) … ⇒ 0,0001100110011… (0011 tekrar eder). Sonlu bit sayısıyla kesildiği için bilgisayardaki değer 0,1'e çok yakın ama eşit değildir; bu yüzden örneğin 0,1 + 0,2 == 0,3 karşılaştırması yanlış çıkabilir. Puanlama: 13,375 4, 0,1 4, açıklama 2.
> Para hesaplarında bu yüzden ondalık (decimal) veya tam sayı (kuruş) türleri kullanılır.

? klasik
100 Mbit/s hızındaki bir bağlantıyla 2 GiB'lık bir dosyanın indirilme süresini hesaplayınız. Aynı dosya 1 Gbit/s ile ne kadar sürede iner?
= 2 GiB = 2 · 2³⁰ B = 2.147.483.648 B = 17.179.869.184 bit. 100 Mbit/s = 10⁸ bit/s ⇒ 171,8 s ≈ 2,86 dk. 1 Gbit/s = 10⁹ bit/s ⇒ 17,2 s. Puanlama: bit dönüşümü 4, iki süre 3 + 3. {{neden: Dosya boyutunu önce bayta, sonra sekizle çarpıp bite çevir ¦ Bağlantı hızını bit/s birimine dönüştür ¦ Toplam bit sayısını bağlantı hızına bölüp dakikaya çevir ¦ Bağlantı hızını bit/s birimine dönüştür ¦ Toplam bit sayısını yeni bağlantı hızına böl}}
> Gerçek indirme süresi protokol ek yükleri nedeniyle biraz daha uzundur.

? klasik
1920 × 1080 çözünürlüklü, saniyede 30 kare ve piksel başına 24 bit renk içeren sıkıştırılmamış bir videonun 1 dakikasının boyutunu GB cinsinden hesaplayınız. Bu video 5 Mbit/s hızla aktarılabilecek biçimde sıkıştırılırsa sıkıştırma oranı yaklaşık kaçtır?
= Kare: 1920 · 1080 · 3 = 6.220.800 B. 1 dk: × 30 × 60 = 11.197.440.000 B ≈ 11,2 GB. Ham bit hızı: 6.220.800 · 8 · 30 ≈ 1,493 · 10⁹ bit/s ≈ 1493 Mbit/s. Sıkıştırma oranı ≈ 1493/5 ≈ 299 (yaklaşık 300 : 1). Puanlama: kare boyutu 3, dakika boyutu 3, oran 4. {{neden: Piksel sayısını renk baytıyla, ardından kare hızı ve saniyeyle çarp ¦ Kare boyutunu bite çevirip saniyedeki kare sayısıyla çarp ¦ Ham bit hızını sıkıştırılmış aktarım hızına böl}}
> Video kodlayıcılar (H.264, H.265) kareler arası benzerliği kullanarak bu oranlara ulaşır.

? klasik
Bir bellekte 2³² farklı adres vardır ve her adreste 1 bayt saklanmaktadır. Bellek kapasitesini GiB ve GB cinsinden bulunuz. Her adres onaltılı gösterimle kaç basamakla yazılır? En büyük adres nedir?
= 2³² B = 4 GiB = 4.294.967.296 B ≈ 4,29 GB. 32 bit / 4 = 8 onaltılı basamak. En büyük adres: (FFFFFFFF)₁₆ = 2³² − 1 = 4.294.967.295. Puanlama: kapasite 4, basamak sayısı 3, en büyük adres 3. {{neden: Adres sayısını bayt cinsinden GiB ve GB birimlerine çevir ¦ Her onaltılı basamak dört bit olduğundan toplam biti dörde böl ¦ Adresleme sıfırdan başladığı için toplam adres sayısından bir çıkar}}
> 32 bitlik sistemlerin 4 GiB bellek sınırı bu yüzdendir.

? klasik
Bir üniversite 30.000 öğrenciye benzersiz kimlik kodu atayacaktır. (a) İkili kodlama için en az kaç bit gerekir? (b) Yalnızca büyük harfler (26) kullanılırsa en az kaç karakter gerekir? (c) Harf ve rakam (36 sembol) kullanılırsa?
= (a) 2¹⁴ = 16.384 < 30.000 ≤ 32.768 = 2¹⁵ ⇒ 15 bit. (b) 26² = 676, 26³ = 17.576 < 30.000 ≤ 26⁴ = 456.976 ⇒ 4 karakter. (c) 36² = 1296, 36³ = 46.656 ≥ 30.000 ⇒ 3 karakter. Puanlama: (a) 4, (b) 3, (c) 3. {{neden: Öğrenci sayısını ikinin ardışık iki kuvveti arasına yerleştir ¦ Üstteki kuvvetin üssünü gereken bit sayısı olarak al ¦ Öğrenci sayısını alfabe boyutunun ardışık kuvvetleri arasına yerleştir ¦ Üstteki kuvvetin üssünü gereken karakter sayısı olarak al ¦ Öğrenci sayısını aşan en küçük sembol sayısı kuvvetini bul ¦ Bulunan kuvvetin üssünü gereken karakter sayısı olarak al}}
> Genel olarak ⌈log_k N⌉ sembol gerekir (k: alfabe büyüklüğü).

## zor

? coktan
Bir sistemde 7F onaltılı sayısı 8 bitlik işaretsiz tam sayıdır. Buna 1 eklenince sonuç onaltılı olarak nedir?
* 80
- 7G
- 70
- 100
- 7E
> 127 + 1 = 128 = 0x80. {{neden: Onaltılı sayıyı onluya çevirip bir ekle, tekrar onaltılıya dön}}

? coktan
Bir veri tabanında 2 milyon kayıt vardır ve her kayıt 512 bayttır. Toplam boyut yaklaşık nedir?
- 100 MB
* 1,024 GB (≈ 0,95 GiB)
- 512 MB
- 10 GB
- 2 GB
> 2·10⁶ · 512 = 1,024·10⁹ B. {{neden: Kayıt sayısını her kaydın bayt boyutuyla çarp}}

? coktan
(1023)₁₀ sayısının ikili gösteriminde kaç tane 1 vardır?
- 9
- 11
* 10
- 8
- 1
> 1023 = 2¹⁰ − 1 = 1111111111. {{neden: Sayıyı ikinin kuvvetinden bir eksik biçimde yazıp ikiliye çevir}}

? coktan
Tabanı bilinmeyen bir sistemde (121)ᵣ = 49 ise r kaçtır?
- 5
- 7
- 8
* 6
- 4
> r² + 2r + 1 = (r + 1)² = 49. {{neden: Basamak çözümlemesi yapıp tam kare biçiminde yaz}}

? coktan
Bir IPv6 adresi 128 bittir. Bu adres onaltılı olarak kaç basamakla yazılır?
- 16
- 64
- 128
- 8
* 32
> 128 / 4.

? dy
İkili sayı sisteminde bir sayının sonuna 0 eklemek (sola kaydırmak) sayıyı 2 ile çarpar.
= doğru
> Onlu sistemde 0 eklemek 10 ile çarpmak gibidir.

? klasik
Tabanı bilinmeyen bir sistemde (121)ᵣ = 49 ve (34)ᵣ + (25)ᵣ = (103)ᵣ eşitlikleri verilmiştir. Her iki eşitlik için r'yi bulunuz.
= (a) r² + 2r + 1 = (r + 1)² = 49 ⇒ r = 6 (rakam 2 < 6 ✓). (b) (3r + 4) + (2r + 5) = r² + 3 ⇒ 5r + 9 = r² + 3 ⇒ r² − 5r − 6 = 0 ⇒ (r − 6)(r + 1) = 0 ⇒ r = 6 (rakamlar < 6 ✓). Puanlama: (a) 5, (b) 5. {{neden: r tabanında basamak çözümlemesi yapıp tam kareye dönüştür ¦ Pozitif karekökü alıp taban koşulunu kontrol et ¦ Tüm sayıları r tabanında basamak değerleriyle aç ¦ Sol taraftaki benzer terimleri topla ¦ Tüm terimleri bir tarafa toplayıp ikinci dereceden denklem kur ¦ İfadeyi çarpanlarına ayır ¦ Pozitif kökü seçip rakamlardan büyük olduğunu doğrula}}
> Kontrol (b): 22 + 17 = 39 = 36 + 3 ✓.

? klasik
Bir sensör saniyede 1000 örnek almaktadır; her örnek 12 bitlik bir değerdir ve verinin her saniyesi 16 bitlik bir zaman damgasıyla birlikte kaydedilir. Bir günlük veri kaç MB yer kaplar? Veriler 2 bayt sınırlarına hizalanarak (her örnek 16 bit) saklanırsa boyut yüzde kaç artar?
= Saniye başı bit: 1000 · 12 + 16 = 12.016 bit. Gün: × 86.400 = 1.038.182.400 bit = 129.772.800 B ≈ 129,8 MB. Hizalı: 1000 · 16 + 16 = 16.016 bit/s ⇒ 172.972.800 B ≈ 173,0 MB. Artış: 16.016/12.016 − 1 ≈ %33,3. Puanlama: sıkışık boyut 5, hizalı boyut 3, artış 2. {{neden: Örnek sayısını örnek bitiyle çarpıp zaman damgasını ekle ¦ Gündeki saniye sayısıyla çarpıp bayta ve MB birimine çevir ¦ Hizalı örnek bit sayısıyla saniyelik bit hızını yeniden bul ¦ Gündeki saniye sayısıyla çarpıp bayta ve MB birimine çevir ¦ Yeni hızı eski hıza oranlayıp yüzde artışı bul}}
> Hizalama işlemeyi hızlandırır ama yer harcar: tipik bir ödünleşim.

? klasik
Bir bilgisayar oyunu 4 GB'lık güncelleme indiriyor. Kullanıcı bağlantısının 50 Mbit/s olduğunu biliyor ancak indirme yöneticisi "6,25 MB/s" gösteriyor. Bu iki değerin aynı hız olduğunu gösteriniz ve indirme süresini dakika cinsinden hesaplayınız.
= 50 Mbit/s ÷ 8 = 6,25 MB/s (aynı hız, farklı birim: bit ↔ bayt). Süre: 4 · 10⁹ B / 6,25 · 10⁶ B/s = 640 s ≈ 10,7 dk. Puanlama: birim dönüşümü 4, süre 4, yorum 2. {{neden: Dosya boyutunu bayt cinsinden indirme hızına bölüp dakikaya çevir}}
> Büyük "B" bayt, küçük "b" bit için kullanılır (MB/s ↔ Mb/s).

? klasik
(1023)₁₀ ve (1024)₁₀ sayılarını ikili ve onaltılı sistemlerde yazınız. 2ⁿ − 1 biçimindeki sayıların ikili gösterimi için genel bir kural çıkarınız.
= 1023 = 2¹⁰ − 1 = (1111111111)₂ (on tane 1) = (3FF)₁₆. 1024 = 2¹⁰ = (10000000000)₂ (1 ve on sıfır) = (400)₁₆. Kural: 2ⁿ − 1 ikilide n tane 1'den oluşur; 2ⁿ ise 1'in ardından n sıfırdır. Puanlama: 1023 3, 1024 3, kural 4. {{neden: İkinin kuvvetinden bir eksik yazıp dörderli gruplayarak onaltılıya çevir ¦ İkinin kuvveti olarak yazıp dörderli gruplayarak onaltılıya çevir}}
> 2ⁿ − 1, n bitlik işaretsiz sayının en büyük değeridir.

? klasik
(3A7)₁₆ + (1F9)₁₆ toplamını doğrudan onaltılı sistemde, elde kullanarak hesaplayınız; sonucu onlu sistemde doğrulayınız. Ayrıca (1011)₂ + (0111)₂ toplamını ikili sistemde yapınız.
= Sağdan: 7 + 9 = 16 = (10)₁₆ ⇒ 0 yaz, elde 1. A + F + 1 = 10 + 15 + 1 = 26 = (1A)₁₆ ⇒ A yaz, elde 1. 3 + 1 + 1 = 5. Sonuç (5A0)₁₆. Doğrulama: 935 + 505 = 1440 = 5 · 256 + 10 · 16 = 1440 ✓. İkili: 1011 + 0111 = 10010 (11 + 7 = 18 ✓). Puanlama: onaltılı toplama 5, doğrulama 2, ikili toplama 3. {{neden: Birler basamağını toplayıp onaltılı tabana çevir ¦ Elde ile sonraki basamağı toplayıp onaltılıya çevir ¦ Elde ile en sol basamağı topla ¦ Toplananları ve sonucu onluya çevirip eşitliği kontrol et ¦ İkili tabanda elde aktararak topla ve onlu karşılıkla doğrula}}
> Her tabanda elde, toplam tabana ulaştığında oluşur.

? klasik
(725)₈ sayısını önce ikiliye, sonra onaltılıya çeviriniz ve onlu değerini bulunuz. Sekizliden onaltılıya geçişte neden doğrudan bir rakam eşlemesi yapılamadığını açıklayınız.
= (725)₈ = 111 010 101 = (111010101)₂. Sağdan 4'lü gruplama: 1 1101 0101 = (1D5)₁₆. Onlu: 7 · 64 + 2 · 8 + 5 = 469 (= 1 · 256 + 13 · 16 + 5 ✓). Sekizli basamak 3 bit, onaltılı basamak 4 bittir; grup sınırları çakışmadığı için ara adım olarak ikili kullanılır. Puanlama: ikili 3, onaltılı 3, onlu 2, açıklama 2. {{neden: Her sekizli rakamı üç bitlik ikili karşılığıyla değiştir ¦ Bitleri sağdan dörderli gruplayıp onaltılı rakamlara çevir ¦ Sekizli basamakları sekizin kuvvetleriyle çarpıp topla ve onaltılıyla doğrula}}
> Gruplama her zaman virgülden (sayının sağından) başlanarak yapılır.

? klasik
25,6875 sayısını ikiliye çeviriniz; sonucu onaltılı sisteme gruplama ile dönüştürünüz. (2A,C)₁₆ sayısının onlu karşılığını bulunuz.
= Tam kısım: 25 = (11001)₂. Kesir: 0,6875 × 2 = 1,375 (1); 0,375 × 2 = 0,75 (0); 0,75 × 2 = 1,5 (1); 0,5 × 2 = 1,0 (1) ⇒ 0,1011. 25,6875 = (11001,1011)₂ = 0001 1001 , 1011 = (19,B)₁₆. (2A,C)₁₆ = 2 · 16 + 10 + 12/16 = 42,75. Puanlama: ikili 5, onaltılı 2, (2A,C) 3. {{neden: Tam kısmı ikinin kuvvetleri toplamı olarak ikiliye çevir ¦ Kesir kısmını ikiyle çarpıp tam kısmı ilk bit al ¦ Kalan kesir kısmını ikiyle çarpıp tam kısmı bit al ¦ Kalan kesir kısmını ikiyle çarpıp tam kısmı bit al ¦ Kalan kesir kısmını ikiyle çarpıp sıfırlanınca dur ¦ Tam ve kesir bitlerini birleştirip virgülden dörderli grupla ¦ Basamakları onaltının pozitif ve negatif kuvvetleriyle çarpıp topla}}
> Kesirli kısımda gruplama virgülden sağa doğru yapılır, eksik bitler sağa 0 eklenerek tamamlanır.

? klasik
Unix'te izinler sahip-grup-diğer için rwx bitleriyle tutulur. (a) rw-r----- izninin sekizli kodunu bulunuz. (b) chmod 751 komutunun verdiği izinleri yazınız. (c) Bir dosyanın sahibi dışında kimsenin okuyamaması ama sahibinin okuyup yazabilmesi için gereken kodu yazınız.
= (a) rw- = 110 = 6, r-- = 100 = 4, --- = 0 ⇒ 640. (b) 7 = 111 = rwx, 5 = 101 = r-x, 1 = 001 = --x ⇒ rwxr-x--x. (c) rw------- ⇒ 600. Puanlama: (a) 3, (b) 4, (c) 3.
> Her sekizli basamak tam 3 bite karşılık geldiği için izinler sekizli yazılır.

? klasik
12 megapiksellik bir telefon kamerası piksel başına 24 bit renk kullanmaktadır. (a) Sıkıştırılmamış bir fotoğraf kaç MB'tır? (b) JPEG ile 10 : 1 sıkıştırılırsa kaç MB olur? (c) 256 GB'lık depolamaya yaklaşık kaç sıkıştırılmış fotoğraf sığar?
= (a) 12 · 10⁶ piksel · 3 B = 36 · 10⁶ B = 36 MB. (b) 36 / 10 = 3,6 MB. (c) 256 · 10⁹ / 3,6 · 10⁶ ≈ 71.111 fotoğraf (işletim sistemi ve uygulamaların yer kapladığı göz ardı edilmiştir). Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Piksel sayısını piksel başına bayt miktarıyla çarp ¦ Ham boyutu sıkıştırma oranına böl}}
> Gerçek JPEG boyutları sahnenin ayrıntısına göre değişir; 10 : 1 tipik bir varsayımdır.
