# 14. Hafta: Bellek ve Programlanabilir Mantık

## kolay

? coktan
1K × 8 boyutundaki bir bellekte kaç adres hattı vardır?
- 8
* 10
- 12
- 16
- 1024
> 2¹⁰ = 1024 kelime.

? coktan
64K × 16 belleğin kapasitesi kaç bayttır?
- 64 KB
- 256 KB
* 128 KB
- 1 MB
- 16 KB
> 2¹⁶ · 16 bit = 2²⁰ bit = 2¹⁷ bayt. {{neden: Kelime sayısıyla kelime genişliğini çarpıp bayta çevir}}

? coktan
Hangi bellek türü periyodik tazeleme (refresh) gerektirir?
- SRAM
- ROM
- EEPROM
* DRAM
- Flash
> Kondansatördeki yük zamanla boşalır.

? coktan
PLA ve PAL arasındaki temel fark nedir?
- PAL'de her iki dizi programlanabilir
- PLA kalıcı değildir
- PAL'de AND dizisi sabittir
- İkisi aynıdır
* PLA'da hem AND hem OR dizisi programlanabilir; PAL'de yalnızca AND dizisi
> ROM'da AND dizisi sabit, OR programlanabilir.

? coktan
3 girişli ve 4 çıkışlı bir kombinasyonel devreyi gerçeklemek için gereken ROM boyutu nedir?
* 8 × 4
- 3 × 4
- 4 × 3
- 16 × 4
- 8 × 3
> 2³ kelime, her biri 4 bit.

? dy
SRAM uçucu olmayan (kalıcı) bir bellektir.
= yanlış
> SRAM ve DRAM uçucudur; güç kesilince içerik kaybolur.

? klasik
k adres hattı ve m veri hattı olan bir belleğin kelime sayısını ve kapasitesini yazınız. 1K × 8, 4K × 16 ve 64K × 8 bellekler için adres hattı sayısını, veri hattı sayısını ve kapasiteyi (bit ve bayt) bulunuz.
= Kelime sayısı 2ᵏ, kapasite 2ᵏ · m bit. 1K × 8: 10 adres, 8 veri, 8192 bit = 1 KB. 4K × 16: 12 adres, 16 veri, 65536 bit = 8 KB. 64K × 8: 16 adres, 8 veri, 524288 bit = 64 KB. Puanlama: formül 1, her bellek 3. {{neden: Kelime sayısının iki tabanında logaritmasından adres hattını, çarpımdan kapasiteyi bul ¦ Aynı bağıntılarla ikinci belleğin hat sayılarını ve kapasitesini belirle ¦ Üçüncü bellek için adres hattı, veri hattı ve kapasiteyi çıkar}}
> 1K = 1024 = 2¹⁰ (ikili önek).

? klasik
SRAM ve DRAM'i yapı, hız, yoğunluk, maliyet ve kullanım alanı açısından karşılaştırınız.
= SRAM: her bit bir tutucu (~6 transistör), tazeleme gerekmez, çok hızlı, düşük yoğunluk, pahalı; önbellek (cache) ve saklayıcı dosyalarında. DRAM: her bit bir kondansatör + bir transistör, periyodik tazeleme gerekir, daha yavaş, yüksek yoğunluk, ucuz; ana bellekte. Puanlama: her ölçüt 2.
> İkisi de uçucudur.

? klasik
ROM, PROM, EPROM, EEPROM ve Flash bellek türlerini programlanma ve silinme yöntemlerine göre açıklayınız.
= ROM (maske ROM): üretimde programlanır, değiştirilemez. PROM: kullanıcı tarafından bir kez programlanır (sigortalar yakılır). EPROM: elektrikle programlanır, morötesi ışıkla tümüyle silinir. EEPROM: elektrikle programlanır ve bayt düzeyinde elektrikle silinir. Flash: elektrikle bloklar hâlinde silinir; yüksek yoğunluk (USB bellek, SSD). Puanlama: her tür 2.
> Hepsi kalıcıdır (uçucu değildir).

? klasik
Bir belleğin iç yapısında adres kod çözücünün rolünü açıklayınız. 1K kelimelik bir bellekte tek boyutlu ve iki boyutlu (satır-sütun) kod çözmeyi kapı/çıkış sayısı açısından karşılaştırınız.
= Kod çözücü, k adres bitinden tam bir kelime satırını seçer. Tek boyutlu: 10 × 1024 decoder ⇒ 1024 adet 10 girişli AND. İki boyutlu: adresin 5 biti satır, 5 biti sütun; iki adet 5 × 32 decoder ⇒ 64 adet 5 girişli AND; hücre satır ve sütun seçiminin kesişimiyle seçilir. İki boyutlu yapı çok daha az kapı gerektirir. Puanlama: rol 3, tek boyutlu 3, iki boyutlu 3, karşılaştırma 1.
> Büyük bellekler her zaman satır-sütun yapısındadır.

? klasik
ROM'un neden "sabit AND dizisi + programlanabilir OR dizisi" olarak düşünülebileceğini açıklayınız. 3 girişli bir ROM'da F = Σm(1, 2, 4, 7) nasıl programlanır?
= ROM'un adres kod çözücüsü tüm 2ᵏ minterimi üretir (sabit AND dizisi); her çıkış biti, kendisine bağlanan minterimlerin OR'udur (programlanabilir OR). F = Σm(1, 2, 4, 7) için ilgili çıkış sütununa 1, 2, 4 ve 7. adreslerde 1, diğerlerinde 0 yazılır (doğruluk tablosu = ROM içeriği). Puanlama: açıklama 5, programlama 5.
> Her kombinasyonel fonksiyon sadeleştirme yapmadan ROM'a yazılabilir.

? klasik
1K × 4 bellek yongalarından 1K × 8 bir bellek kurmak için kaç yonga gerekir? Bağlantıyı açıklayınız.
= 1K × 8 / 1K × 4 ⇒ 2 yonga (bit genişletme). Her iki yongaya aynı 10 adres hattı ve aynı CS, R/W' sinyalleri bağlanır; birinci yonga veri hatlarının D₀–D₃'ünü, ikinci yonga D₄–D₇'yi sağlar. Puanlama: yonga sayısı 4, bağlantı 6.
> Kelime uzunluğu artırılırken adres hattı sayısı değişmez.

## orta

? coktan
1K × 8 yongalardan 4K × 8 bellek kurmak için kaç yonga ve hangi boyutta decoder gerekir?
- 2 yonga, 1 × 2 decoder
* 4 yonga, 2 × 4 decoder
- 4 yonga, 3 × 8 decoder
- 8 yonga, 2 × 4 decoder
- 16 yonga, 4 × 16 decoder
> En üst 2 adres biti 4 yongadan birini seçer.

? coktan
256 × 4 yongalardan 2K × 8 bellek kurmak için kaç yonga gerekir?
- 8
- 4
* 16
- 32
- 2
> (2048/256) · (8/4) = 16. {{neden: Kelime oranı ile bit genişliği oranını çarp}}

? coktan
BCD'den 7 parçalı gösterge kodunu üreten devre bir ROM ile gerçeklenirse ROM boyutu ne olmalıdır?
- 10 × 7
- 7 × 16
- 16 × 4
* 16 × 7
- 128 × 1
> 4 adres biti (2⁴ = 16 kelime), 7 çıkış biti.

? coktan
Bir PLA'nın PAL'e göre avantajı hangisidir?
- Daha hızlıdır
- Daha ucuzdur
- Programlanamaz
- OR dizisi sabittir
* Çarpım terimleri çıkışlar arasında paylaşılabilir
> PAL'de her çıkışın kendi terimleri vardır.

? coktan
4 girişli bir LUT (arama tablosu) kaç bitlik bellek içerir ve kaç farklı fonksiyonu gerçekleyebilir?
* 16 bit, 2¹⁶ fonksiyon
- 4 bit, 16 fonksiyon
- 16 bit, 16 fonksiyon
- 8 bit, 256 fonksiyon
- 4 bit, 4 fonksiyon
> 2⁴ satırlık doğruluk tablosu; 4 değişkenli her fonksiyon.

? dy
Bir PLA'da çıkışlarda programlanabilir XOR kapıları varsa fonksiyonun tümleyeni de gerçeklenebilir.
= doğru
> XOR'un bir girişi 1 yapılırsa çıkış terslenir.

? klasik
1K × 8 bellek yongalarından 4K × 8 bir bellek tasarlayınız: adres hattı sayısını, yonga seçimi için gereken decoder'ı ve hangi adres aralığının hangi yongada olduğunu belirtiniz.
= 4K ⇒ 12 adres hattı (A₁₁–A₀). Yonga başına 1K ⇒ A₉–A₀ tüm yongalara ortak. A₁₁A₁₀ bir 2 × 4 decoder'a girer; çıkışları yongaların CS girişlerine. Aralıklar: yonga 0: 000–3FF (0–1023), yonga 1: 400–7FF (1024–2047), yonga 2: 800–BFF (2048–3071), yonga 3: C00–FFF (3072–4095). Veri hatları tüm yongalarda ortaktır (üç durumlu çıkışlar). Puanlama: adres hatları 2, decoder 3, aralıklar 4, veri yolu 1.
> Aynı anda yalnızca bir yonga seçilir; diğerlerinin çıkışları yüksek empedanstadır.

? klasik
256 × 4 yongalardan 2K × 8 bellek kurulacaktır. Gereken yonga sayısını, toplam adres hattını, yonga içi adres hattını ve decoder boyutunu bulunuz.
= Yonga sayısı: (2048/256) · (8/4) = 8 · 2 = 16 (8 satır, her satırda 2 yonga). Toplam adres: 2K ⇒ 11 hat. Yonga içi: 256 ⇒ 8 hat (A₇–A₀). Satır seçimi: A₁₀A₉A₈ ⇒ 3 × 8 decoder; her decoder çıkışı bir satırdaki 2 yongayı birlikte seçer. Puanlama: yonga sayısı 3, adres hatları 3, decoder 4. {{neden: Derinlik ve genişlik oranlarını çarparak toplam yonga sayısını bul ¦  ¦ Toplam kelime sayısını adreslemek için gereken bit sayısını belirle ¦  ¦ Tek yonganın kelime sayısından yonga içi adres hattı sayısını çıkar}}
> Bit ve kelime genişletme birlikte uygulanmıştır.

? klasik
3 bitlik bir sayının (A₂A₁A₀) karesini veren devre ROM ile gerçeklenecektir. Doğrudan gereken ROM boyutunu bulunuz; çıkışların bazılarını doğrudan girişten alarak ROM'u nasıl küçültebileceğinizi açıklayınız.
= Kare en fazla 49 ⇒ 6 bit çıkış ⇒ doğrudan 8 × 6 ROM. Gözlem: P₀ = A₀ (tek sayının karesi tektir), P₁ = 0 (karelerde bit 1 hep 0). Bu iki çıkış ROM dışında üretilir ⇒ yalnızca P₂–P₅ için 8 × 4 ROM yeterlidir. ROM içeriği (adres 0–7 → P₅P₄P₃P₂): 0 → 0000, 1 → 0000, 2 → 0001, 3 → 0010, 4 → 0100, 5 → 0110, 6 → 1001, 7 → 1100. Puanlama: boyut 3, küçültme 3, içerik 4. {{neden: En büyük giriş değerinin karesini alarak çıkış aralığını belirle ¦ En büyük kareyi ikili göstermek için gereken bit sayısını seç ¦ Giriş kombinasyon sayısı ile çıkış bit sayısından ROM boyutunu yaz ¦  ¦ Sabit veya doğrudan bağlı çıkışlar çıkarılınca ROM genişliği azalır}}
> Kontrol: 6² = 36 = 100100 ⇒ P₅P₄P₃P₂ = 1001 ✓. {{neden: Örnek girişin karesini ikili tabana çevir ¦ Üst dört bitin ROM içeriğiyle eşleştiğini doğrula}}

? klasik
F₁ = AB' + AC + A'BC' ve F₂ = (AC + BC)' fonksiyonları 3 girişli, 4 çarpım terimli ve 2 çıkışlı bir PLA ile gerçeklenecektir. PLA programlama tablosunu yazınız.
= Çarpım terimleri: 1: AB' (A = 1, B = 0, C = –), 2: AC (1, –, 1), 3: BC (–, 1, 1), 4: A'BC' (0, 1, 0). F₁ = terim 1 + 2 + 4 (çıkışta düz). F₂' = AC + BC ⇒ terim 2 + 3, çıkışta tümleme (XOR = 1). Tablo: terim | A B C | F₁ F₂: 1 | 1 0 – | 1 –; 2 | 1 – 1 | 1 1; 3 | – 1 1 | – 1; 4 | 0 1 0 | 1 –; çıkış polaritesi: F₁ düz (T), F₂ tümlenmiş (C). Puanlama: terimler 4, bağlantılar 4, polarite 2. {{neden: Çıkış tümlemesini kullanmak için F₂ ifadesinin tümleyenini yaz ¦ İlgili çarpım terimlerini toplayıp çıkış XOR kapısıyla tümle}}
> AC terimi iki çıkış arasında paylaşılmıştır.

? klasik
BCD'den Excess-3 koduna dönüştürücüyü (a) ROM ile, (b) PLA ile gerçeklemek için gereken boyutları karşılaştırınız. (Sade ifadeler: w = A + BC + BD, x = B'C + B'D + BC'D', y = CD + C'D', z = D'.)
= (a) ROM: 4 giriş ⇒ 16 × 4 ROM (64 bit); 10–15 adresleri kullanılmaz. (b) PLA: farklı çarpım terimleri: A, BC, BD, B'C, B'D, BC'D', CD, C'D', D' ⇒ 9 terim (z = D' de bir terim olarak) ⇒ 4 giriş × 9 terim × 4 çıkış PLA. Alternatif: y = (C ⊕ D)' ve z = D' gibi çıkışlar PLA dışında da üretilebilir. ROM sadeleştirme gerektirmez; PLA'da terim sayısı sadeleştirmeye bağlıdır. Puanlama: ROM 4, PLA 4, karşılaştırma 2. {{neden:  ¦ Dört girişin tüm kombinasyonları ve dört çıkış için ROM boyutunu yaz ¦ Verilen ifadelerdeki farklı çarpım terimlerini say ¦ Giriş, benzersiz terim ve çıkış sayılarıyla PLA boyutunu belirle}}
> Az sayıda terimli fonksiyonlarda PLA, ROM'dan daha az alan kaplar.

? klasik
FPGA'daki bir mantık bloğunun (LUT + D flip-flop) yapısını açıklayınız. F(A, B, C, D) = Σm(0, 3, 5, 6, 9, 10, 12, 15) fonksiyonu bir 4 girişli LUT'ta nasıl saklanır?
= LUT, k girişli bir arama tablosudur: 2ᵏ bitlik küçük bir bellek; girişler adres, çıkış o adresteki bittir. Blok ayrıca bir D FF ve FF'yi atlayan (kombinasyonel çıkış) bir MUX içerir; böylece kombinasyonel veya ardışıl mantık kurulur. F için LUT'ın 16 bitlik içeriği (adres 0–15): 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1 (bu fonksiyon A ⊕ B ⊕ C ⊕ D'nin tersidir: çift eşlik). Puanlama: yapı 5, içerik 5.
> LUT'ta fonksiyonun sadeleşmiş olup olmaması maliyeti değiştirmez.

## zor

? coktan
8K × 8 bellek, 2K × 4 yongalarla kurulursa kaç yonga ve hangi decoder gerekir?
- 4 yonga, 2 × 4
* 8 yonga, 2 × 4
- 8 yonga, 3 × 8
- 16 yonga, 2 × 4
- 16 yonga, 4 × 16
> (8K/2K) · (8/4) = 4 · 2 = 8; 4 satır ⇒ 2 × 4 decoder. {{neden: Derinlik ve genişlik oranlarından yonga ve satır sayısını bul ¦ Dört satırdan birini seçmek için uygun kod çözücüyü belirle}}

? coktan
32 bit adres hattına sahip bayt adreslemeli bir sistemin adresleyebileceği en büyük bellek ne kadardır?
- 32 MB
- 1 GB
* 4 GB
- 4 MB
- 32 GB
> 2³² bayt = 4 GiB.

? coktan
İki 4 bitlik sayıyı toplayıp 5 bitlik sonuç veren bir toplayıcı ROM ile gerçeklenirse ROM boyutu ne olur?
- 16 × 5
- 32 × 5
- 128 × 5
* 256 × 5
- 256 × 8
> 8 adres biti (2⁸ = 256), 5 çıkış biti.

? coktan
Bir PAL aygıtında her çıkış en fazla 3 çarpım terimi alabiliyorsa, F = A'B + AC' + BC + A'D' fonksiyonu için ne yapılmalıdır?
- Fonksiyon gerçeklenemez
- AND dizisi değiştirilmelidir
- OR dizisi programlanmalıdır
- ROM kullanılmalıdır, başka yol yok
* Fonksiyon sadeleştirilmeli veya bir çıkış geri beslenerek iki çıkışa bölünmelidir
> PAL'de terim sınırı aşılırsa ara çıkış kullanılır.

? coktan
Bir bellek yongasında 12 adres hattı ve 8 veri hattı varsa, yonga içinde iki boyutlu kod çözme için 6 satır + 6 sütun biti kullanılırsa kaç satır ve sütun seçme hattı oluşur?
* 64 ve 64
- 12 ve 12
- 4096 ve 1
- 32 ve 128
- 6 ve 6
> 2⁶ = 64 satır, 64 sütun.

? dy
4 girişli bir LUT, 4 değişkenli herhangi bir Boole fonksiyonunu tek başına gerçekleyebilir.
= doğru
> LUT içeriği doğruluk tablosunun kendisidir.

? klasik
8K × 8 bir bellek 2K × 4 yongalardan kurulacaktır. Yonga sayısını, adres hatlarının dağılımını, decoder boyutunu ve veri hatlarının bağlantısını açıklayınız.
= Yonga sayısı: (8K/2K) · (8/4) = 4 · 2 = 8 (4 satır × 2 sütun). Adres: 8K ⇒ 13 hat (A₁₂–A₀); yonga içi 2K ⇒ 11 hat (A₁₀–A₀) tüm yongalara ortak. A₁₂A₁₁ ⇒ 2 × 4 decoder ⇒ her çıkış bir satırdaki iki yongayı seçer. Veri: her satırda bir yonga D₃–D₀'ı, diğeri D₇–D₄'ü sağlar; satırlar arası veri hatları ortak (üç durumlu). Puanlama: yonga sayısı 2, adres 3, decoder 3, veri 2. {{neden: Kelime ve bit genişliği oranlarını çarparak yonga düzenini çıkar ¦  ¦ Toplam kelime sayısının iki tabanında logaritmasından adres hattı sayısını bul ¦ Tek yonga derinliğinden yonga içi adres hatlarını belirle ¦ Kalan en anlamlı iki adres bitini satır seçimine ayır ¦ İki seçim bitiyle dört satırı sürecek kod çözücüyü seç ¦ Aynı satırdaki iki yonga birlikte seçilerek sekiz bitlik kelimeyi oluşturur}}
> Bit genişletme sütunlar, kelime genişletme satırlar oluşturur.

? klasik
İki 4 bitlik sayının toplamını (5 bit) ROM ile gerçeklemeyi bir dalgalı toplayıcıyla karşılaştırınız. 8 bitlik iki sayının toplamı ROM ile gerçeklenseydi ROM boyutu ne olurdu? Sonucu yorumlayınız.
= 4 bit: 8 adres biti ⇒ 256 × 5 ROM (1280 bit); dalgalı toplayıcı 4 tam toplayıcı (~20 kapı). 8 bit: 16 adres biti ⇒ 65536 × 9 ROM (589.824 bit); dalgalı toplayıcı 8 tam toplayıcı. ROM boyutu giriş sayısıyla üstel (2ⁿ) büyür; aritmetik devreler gibi düzenli yapılarda kapı tabanlı (veya PLA) çözüm çok daha verimlidir. ROM, düzensiz ve az girişli fonksiyonlarda (kod dönüştürücüler) uygundur. Puanlama: 4 bit 3, 8 bit 3, yorum 4.
> Bu, LUT tabanlı FPGA'larda büyük toplayıcılar için özel elde zincirlerinin bulunma nedenidir.

? klasik
F₁(A, B, C) = Σm(0, 1, 2, 4), F₂(A, B, C) = Σm(0, 5, 6, 7) fonksiyonlarını en az çarpım terimi kullanan bir PLA ile gerçekleyiniz. Her çıkışın düz veya tümlenmiş gerçeklenebileceğini (çıkış XOR'u) göz önüne alınız.
= F₁ = A'B' + A'C' + B'C' (3 terim); F₁' = Σm(3, 5, 6, 7) = AB + AC + BC (3 terim). F₂ = A'B'C' + AB + AC (3 terim); F₂' = Σm(1, 2, 3, 4) = A'C + A'B + AB'C' (3 terim). Ortak terim arayışı: F₁' ve F₂ birlikte AB, AC terimlerini paylaşır ⇒ seçim: F₁ = (AB + AC + BC)' (tümlenmiş çıkış), F₂ = AB + AC + A'B'C' (düz) ⇒ farklı terimler: AB, AC, BC, A'B'C' = 4 terim (ayrı gerçeklemede 6). Puanlama: dört ifadenin bulunması 4, paylaşım analizi 4, sonuç 2. {{neden: F₁ mintermlerini K-map ile sadeleştir ¦ Kalan mintermlerden F₁ tümleyenini sadeleştir ¦ F₂ mintermlerini K-map ile en aza indirge ¦ Kalan mintermlerden F₂ tümleyenini sadeleştir ¦ En çok ortak terim paylaşan gerçekleme çiftini seç ¦ Seçilen ifadelerdeki benzersiz çarpım terimlerini say}}
> PLA tasarımında hedef toplam farklı çarpım terimi sayısını en aza indirmektir.

? klasik
Bir bilgisayarda 16 bitlik adres yolu vardır. Belleğin alt yarısına (0000–7FFF) 32K × 8 RAM, 8000–BFFF arasına 16K × 8 ROM yerleştirilecek, C000–FFFF boş kalacaktır. Her yonganın CS (seçim) ifadesini adres bitleriyle yazınız.
= RAM (32K): adres 0000–7FFF ⇔ A₁₅ = 0 ⇒ CS_RAM = A₁₅'. ROM (16K): 8000–BFFF ⇔ A₁₅ = 1, A₁₄ = 0 ⇒ CS_ROM = A₁₅A₁₄'. Boş bölge: A₁₅A₁₄ = 11. RAM içi adres: A₁₄–A₀ (15 hat); ROM içi adres: A₁₃–A₀ (14 hat). Puanlama: RAM CS 3, ROM CS 3, iç adresler 2, boş bölge 2. {{neden: Verilen onaltılı adres aralığını belirleyen en anlamlı biti oku ¦ Aktif seçim koşulunu adres bitinin tümleyeni olarak yaz ¦ ROM adres aralığını ayıran en anlamlı iki biti belirle ¦ İki bitin aktif koşulunu AND ifadesiyle yaz ¦ Kullanılmayan üst adres aralığının üst bit kombinasyonunu belirt}}
> Bellek haritası (memory map) tasarımı, adres kod çözmenin uygulamasıdır.

? klasik
Bir 8 × 4 ROM'un içeriği adres 0–7 için sırasıyla 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100'dür. ROM'un hangi dönüşümü yaptığını belirleyiniz ve her çıkış bitinin ifadesini kapılarla yazınız.
= Adres (A₂A₁A₀) ⇒ çıkış: 0 → 000, 1 → 001, 2 → 011, 3 → 010, 4 → 110, 5 → 111, 6 → 101, 7 → 100 (en anlamlı çıkış biti 0). Bu, 3 bitlik ikili → Gray dönüştürücüdür. Çıkışlar: G₃ = 0, G₂ = A₂, G₁ = A₂ ⊕ A₁, G₀ = A₁ ⊕ A₀. Puanlama: dönüşümün tanınması 5, ifadeler 5. {{neden:  ¦ Verilen ROM içeriğini adreslere göre eşleştirip ardışık tek bit değişimini gör ¦ İkiliden Gray koda dönüşüm bağıntılarını XOR kapılarıyla yaz}}
> Aynı işlev ROM yerine yalnızca 2 XOR ile yapılabilir.

? klasik
Final tekrarı: Bir 4 bitlik senkron sayıcının çıkışı (Q₃…Q₀) bir 16 × 7 ROM'a adres olarak verilerek 7 parçalı göstergede 0–F onaltılı rakamları gösterilecektir. Sistemi (sayıcı tipi, ROM içeriğinin nasıl belirleneceği, gerekli saat) tarif ediniz; 0 ve A rakamları için ROM içeriklerini (abcdefg) yazınız.
= Sayıcı: 4 bitlik senkron ikili yukarı sayıcı (T₀ = 1, T₁ = Q₀, T₂ = Q₀Q₁, T₃ = Q₀Q₁Q₂), saat örneğin 1 Hz (bölücüyle). ROM: adres = sayım (0–15); her kelimenin 7 biti o rakamda yanacak parçalar (ortak katotlu gösterge, 1 = yanar). 0: a, b, c, d, e, f yanar, g sönük ⇒ 1111110. A: a, b, c, e, f, g yanar, d sönük ⇒ 1110111. Puanlama: sayıcı 3, ROM düzeni 3, 0 kodu 2, A kodu 2. {{neden: Sıfır rakamını oluşturan yedi parça durumlarını belirle ¦ Yanan parçaları bir yazıp A rakamının parçalarını belirle ¦ A rakamı için parça durumlarını ikili koda dönüştür}}
> Ders boyunca görülen sayıcı, ROM ve kod çözme konularını birleştiren tipik bir final sorusudur.

## orta

? klasik
(Final tekrarı) F(A, B, C, D) = Σm(1, 3, 7, 11, 15) + d(0, 2, 5) fonksiyonunu (a) K-map ile sadeleştiriniz, (b) 8'e 1 MUX ile (seçmeler A, B, C) gerçekleyiniz (d'leri 0 kabul ederek).
= (a) CD (3, 7, 11, 15) esas; m1 için A'B' (d0, d2 ile) veya A'D (d5 ile) ⇒ F = CD + A'B' (veya CD + A'D). (b) d = 0 ile F = Σm(1, 3, 7, 11, 15). ABC = 000: m0 = 0, m1 = 1 ⇒ D; 001: m2 = 0, m3 = 1 ⇒ D; 010: m4 = 0, m5 = 0 ⇒ 0; 011: m6 = 0, m7 = 1 ⇒ D; 100: 0; 101: m10 = 0, m11 = 1 ⇒ D; 110: 0; 111: m14 = 0, m15 = 1 ⇒ D. Puanlama: (a) 5, (b) 5. {{neden: K-map üzerinde esas asal çarpanı ve önemsizlerle kapsanan grupları seç ¦ Seçilen asal çarpanları toplayarak en sade ifadeyi yaz ¦ Önemsiz durumları sıfır kabul ederek fonksiyon mintermlerini güncelle ¦ İlk seçme kombinasyonu için D değişkenine göre çıkış değerlerini oku ¦ Çıkış D ile eşleştiğinden MUX girişini D yap ve sıradakine geç ¦ Çıkış D olduğundan girişi yaz ve sonraki kombinasyonu incele ¦ Her iki minterm sıfır olduğundan girişi sıfır yap ve devam et ¦ Sıradaki MUX girişlerini minterm değerlerinden D veya sıfır olarak belirle ¦ Kalan seçme kombinasyonları için D bağımlılığını tablodan oku ¦ Son kombinasyonda çıkış D değerine eşit olduğundan MUX girişi D olur}}
> MUX çözümünde d'lerin değeri serbestçe seçilebilir.

## zor

? klasik
(Final tekrarı) Örtüşmeli "11" dizi sezicisinin Mealy çıkışını bir D flip-flop ve bir AND kapısıyla gerçekleyiniz; ardından bu devreyi bir 4 × 2 ROM ve bir D flip-flopla (ROM girişleri: durum Q ve giriş x; çıkışları: D ve y) yeniden tasarlayıp ROM içeriğini yazınız.
= Kapı tasarımı: D = x (durum = son giriş), y = Qx. ROM: adres Qx (2 bit) ⇒ 4 kelime, 2 çıkış (D, y). İçerik: Qx = 00 ⇒ D = 0, y = 0; 01 ⇒ D = 1, y = 0; 10 ⇒ D = 0, y = 0; 11 ⇒ D = 1, y = 1. Puanlama: kapı tasarımı 4, ROM düzeni 3, içerik 3. {{neden: Flip-flop son girişi tutar, çıkış önceki ve şimdiki giriş birken aktiftir ¦  ¦ İki adres biti dört kelime, iki fonksiyon iki çıkış gerektirir ¦  ¦ İlk adres için D ve y denklemlerini değerlendir ¦ İkinci adres için D ve y çıkışlarını belirle ¦ Üçüncü adres için D ve y değerlerini yaz ¦ Son adres için her iki çıkışın bir olduğunu yaz}}
> Her sonlu durum makinesi "ROM + saklayıcı" yapısıyla kurulabilir (mikroprogramlı denetleyicilerin temeli).
