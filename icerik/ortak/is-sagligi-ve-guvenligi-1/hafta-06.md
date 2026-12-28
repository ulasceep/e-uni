# 6. Hafta: Risk Değerlendirmesi II: Yöntemler

## kolay

? coktan
5×5 L tipi matris yönteminde olasılık 3, şiddet 4 olarak puanlanan bir riskin skoru ve düzeyi nedir?
- 7, düşük
* 12, orta
- 12, yüksek
- 15, yüksek
- 20, tolere edilemez
> R = 3 × 4 = 12; 8-12 aralığı orta risktir.

? coktan
Fine-Kinney yönteminde risk skoru hangi faktörlerin çarpımıyla bulunur?
- Olasılık × Şiddet
* Olasılık × Frekans × Şiddet
- Şiddet × Saptanabilirlik
- Frekans × Maliyet
- Olasılık × Çalışan sayısı
> Frekans, tehlikeye maruz kalma sıklığını ifade eder.

? coktan
Proses parametreleri ile "yok, daha fazla, daha az, ters" gibi kılavuz kelimeleri birleştirerek sapmaları inceleyen yöntem hangisidir?
- Fine-Kinney
- L tipi matris
* HAZOP
- Kontrol listesi
- FMEA
> HAZOP özellikle proses endüstrisinde kullanılır.

? coktan
FMEA yönteminde risk öncelik sayısı (RPN) nasıl hesaplanır?
- Olasılık × Frekans × Şiddet
* Şiddet × Oluşma × Saptanabilirlik
- Olasılık + Şiddet
- Şiddet × Maliyet
- Oluşma × Çalışan sayısı
> RPN = S × O × D; her biri genellikle 1-10 arasında puanlanır.

? dy
Hata ağacı analizi, istenmeyen bir tepe olaydan başlayarak nedenlere doğru geriye giden tümdengelimsel bir yöntemdir.
= doğru
> Olay ağacı ise başlangıç olayından sonuçlara doğru ileriye gider.

? dy
Kontrol listeleri, listede yer almayan tehlikeleri de kendiliğinden ortaya çıkarır.
= yanlış
> Kontrol listelerinin temel sınırlılığı, listede olmayan tehlikeleri yakalayamamasıdır.

? dy
Fine-Kinney yönteminde O = 1, F = 2, Ş = 7 için risk skoru 14'tür ve kabul edilebilir sınıftadır.
= doğru
> 1 × 2 × 7 = 14 < 20. {{neden: Olasılık, frekans ve şiddeti çarpıp kabul edilebilir eşikle karşılaştır}}

? dy
Risk Değerlendirmesi Yönetmeliği, yalnızca Fine-Kinney yönteminin kullanılmasını zorunlu tutar.
= yanlış
> Yönetmelik belirli bir yöntemi zorunlu tutmaz.

? klasik
5×5 L tipi matriste risk skorlarına göre risk düzeylerini ve yapılacak işlemleri yazınız.
= 1: önemsiz, kayıt. 2-6: düşük (katlanılabilir), mevcut önlemler sürdürülür ve izlenir. 8-12: orta, önlemler planlanıp belirli sürede uygulanır. 15-16: yüksek (önemli), acil önlem, risk azaltılıncaya kadar işe başlanmaz veya iş kısıtlanır. 20-25: tolere edilemez, risk kabul edilebilir düzeye inene kadar iş başlamaz veya durdurulur. Puanlama: her düzey 1,2.
> Kullanılan ölçek raporda belirtilmelidir.

? klasik
Fine-Kinney yönteminde kullanılan risk sınıflarını skor aralıklarıyla birlikte yazınız.
= R < 20: kabul edilebilir; 20 ≤ R < 70: olası risk (dikkat); 70 ≤ R < 200: önemli risk; 200 ≤ R < 400: yüksek (esaslı) risk; R ≥ 400: tolerans gösterilemez risk. Puanlama: her sınıf 1,2. {{neden: -}}
> Sınırlar kaynaklara göre küçük farklılıklar gösterebilir.

? klasik
Risk analiz yöntemlerini nitel, yarı nicel ve nicel olarak sınıflandırınız; her gruba iki örnek veriniz.
= Nitel: risk sözel kategorilerle ifade edilir; kontrol listesi, ön tehlike analizi, what-if, HAZOP. Yarı nicel: puanlarla risk skoru hesaplanır; L tipi matris, Fine-Kinney, FMEA. Nicel: gerçek olasılık ve sonuç değerleri kullanılır; hata ağacı, olay ağacı, nicel risk analizi. Puanlama: her grup tanım 1, örnekler 1.
> Yöntem seçimi işyerinin niteliğine bağlıdır.

? klasik
Hata ağacında VE ve VEYA kapılarının anlamını ve bağımsız olaylar için olasılık hesaplama kurallarını yazınız.
= VE kapısı: üst olay için tüm alt olayların birlikte gerçekleşmesi gerekir; P = P₁ × P₂ × … VEYA kapısı: alt olaylardan herhangi biri yeterlidir; P = 1 − (1 − P₁)(1 − P₂)…; küçük olasılıklarda P ≈ P₁ + P₂ + … Puanlama: her kapı anlam 1,5 ve formül 1,5. {{neden: Hiçbir alt olayın gerçekleşmeme olasılığını birden çıkar ¦ Çarpım terimlerini ihmal ederek alt olasılıkları doğrudan topla}}
> VE kapısı olasılığı küçültür, VEYA kapısı büyütür.

? klasik
L tipi matris yönteminin avantaj ve sınırlılıklarını yazınız.
= Avantajlar: basit, hızlı, anlaşılır, görsel sunuma ve çalışan katılımına uygun. Sınırlılıklar: puanlar özneldir; maruziyet sıklığını ayrıca dikkate almaz; beş kademeli ölçek ayrıntıyı sınırlar; aynı skor (ör. 5×2 ve 2×5) farklı nitelikteki riskleri eşitleyebilir, yüksek şiddetli düşük olasılıklı riskler gözden kaçabilir. Puanlama: avantajlar 2, sınırlılıklar 4.
> Basitliği yaygınlığının nedenidir.

? klasik
İş güvenliği analizi (İGA/JSA) yöntemini kısaca açıklayınız.
= Bir iş, ardışık adımlarına ayrılır; her adımda ortaya çıkabilecek tehlikeler belirlenir ve her tehlike için önlemler yazılır. Rutin işlerin güvenli çalışma talimatlarına dönüştürülmesinde, yeni çalışanların eğitiminde ve kaza sonrası işin yeniden düzenlenmesinde kullanılır. Puanlama: adımlar 2, tehlike-önlem eşlemesi 2, kullanım alanı 2.
> İGA, işi en iyi bilen çalışanlarla birlikte yapılmalıdır.

## orta

? coktan
Fine-Kinney yöntemine göre O = 6, F = 3, Ş = 7 olan bir riskin skoru ve sınıfı nedir?
- 16, kabul edilebilir
- 63, olası risk
* 126, önemli risk
- 210, yüksek risk
- 420, tolerans gösterilemez
> 6 × 3 × 7 = 126; 70 ≤ R < 200 önemli risk. {{neden: Fine-Kinney risk skoru için O, F ve Ş değerlerini çarp ¦ Skoru Fine-Kinney risk sınıfı aralığıyla eşleştir}}

? coktan
Bağımsız iki temel olay VEYA kapısıyla birleşmektedir: P₁ = 0,05 ve P₂ = 0,10. Üst olayın olasılığı nedir?
- 0,005
- 0,050
- 0,100
* 0,145
- 0,150
> P = 1 − (0,95 × 0,90) = 1 − 0,855 = 0,145. Yaklaşık toplam 0,15 küçük bir fazlalık verir. {{neden: VEYA kapısı için gerçekleşmeme olasılıklarını çarpıp birden çıkar}}

? coktan
Bir FMEA çalışmasında bir hata türü için S = 6, O = 6, D = 6 verilmiştir. RPN kaçtır?
- 18
- 36
- 108
* 216
- 600
> 6 × 6 × 6 = 216. {{neden: RPN değerini bulmak için S, O ve D puanlarını çarp}}

? coktan
Fine-Kinney yönteminde O = 0,5, F = 10, Ş = 40 olan bir risk hangi sınıftadır?
- Kabul edilebilir
- Olası risk
- Önemli risk
* Yüksek (esaslı) risk
- Tolerans gösterilemez
> R = 0,5 × 10 × 40 = 200; 200 ≤ R < 400 aralığındadır. {{neden: Fine-Kinney risk skoru için O, F ve Ş değerlerini çarp ¦ Skorun düştüğü Fine-Kinney risk sınıfını belirle}}

? coktan
Bir başlangıç olayından yola çıkarak güvenlik sistemlerinin başarılı veya başarısız olmasına göre sonuç senaryolarını dallandıran yöntem hangisidir?
- Hata ağacı analizi
* Olay ağacı analizi
- Kontrol listesi
- L tipi matris
- HAZOP
> Olay ağacı tümevarımsal bir yöntemdir.

? dy
20-25 aralığını tolere edilemez sayan 5×5 L tipi matriste olasılığı 5, şiddeti 4 olan bir risk tolere edilemez düzeydedir.
= doğru
> 5 × 4 = 20; 20-25 aralığı tolere edilemez.

? dy
HAZOP çalışması tek bir kişinin masa başında hızlıca yapabileceği bir yöntemdir.
= yanlış
> HAZOP çok disiplinli bir ekip, deneyimli bir lider ve ayrıntılı tasarım bilgisi gerektirir.

? dy
FMEA'da saptanabilirlik puanı, hatanın fark edilmesi zorlaştıkça yükselir.
= doğru
> Zor fark edilen hata türleri daha yüksek D puanı alır ve RPN'i artırır.

? klasik
Bir pres makinesinde ışık perdesi arızalıdır; operatör günde birçok kez elini kalıp bölgesine sokmaktadır. O = 3, F = 6, Ş = 15 alınarak Fine-Kinney skorunu hesaplayınız ve yorumlayınız. Işık perdesi onarılıp iki el kumandası eklendiğinde O = 1 olursa yeni skor nedir?
= Önce: R = 3 × 6 × 15 = **270** → yüksek risk (200-400); makine onarılıncaya kadar çalıştırılmamalı. Sonra: R = 1 × 6 × 15 = **90** → önemli risk; ek önlem (ör. otomatik besleme) değerlendirilmelidir. Puanlama: iki hesap 2+2, yorumlar 2.
> Önlemler çoğunlukla olasılığı düşürür; şiddet aynı kalır.

? klasik
HAZOP yönteminde kullanılan kılavuz kelimeleri yazınız ve her biri için bir sapma örneği veriniz.
= Yok: akış yok. Daha fazla: daha yüksek basınç/sıcaklık. Daha az: daha düşük akış/seviye. Ayrıca: akışta ayrıca su veya kirletici var. Kısmen: bileşimde bir bileşen eksik. Ters: ters akış. Başka: yanlış madde beslenmesi. Puanlama: her kelime ve örnek yaklaşık 0,85.
> Her sapma için neden, sonuç, mevcut koruma ve öneri yazılır.

? klasik
Tümevarımsal ve tümdengelimsel risk analizi yaklaşımlarını açıklayınız; her birine iki yöntem örneği veriniz.
= Tümevarımsal: bir başlangıç olayından veya bileşen arızasından ileriye, olası sonuçlara doğru ilerler; FMEA, olay ağacı, HAZOP. Tümdengelimsel: istenmeyen bir sonuçtan (tepe olay) geriye, nedenlere doğru ilerler; hata ağacı (ayrıca papyonun sol tarafı). Puanlama: her yaklaşım tanım 2, örnek 1.
> Papyon analizi iki yaklaşımı birleştirir.

? klasik
Bir FMEA tablosunda iki hata türü vardır: A (S = 9, O = 3, D = 7) ve B (S = 8, O = 5, D = 4). RPN'leri hesaplayınız, önceliği belirleyiniz ve A için önerilebilecek bir önlemin RPN'e etkisini açıklayınız.
= A: 9 × 3 × 7 = **189**; B: 8 × 5 × 4 = **160**. Öncelik A'dadır. A'nın saptanması zordur (D = 7); periyodik muayenenin sıklaştırılması veya izleme sensörü eklenmesi saptanabilirliği artırır, D düşer ve RPN azalır (ör. D = 3 için 81). Şiddet yüksek olduğundan her iki hata türü de ayrıca izlenmelidir. Puanlama: hesaplar 2, öncelik 1, önlem ve etki 3. {{neden: A hata türü için S, O ve D değerlerini çarp ¦ B hata türü için S, O ve D değerlerini çarp}}
> Yüksek şiddetli hatalar düşük RPN'de bile göz ardı edilmemelidir.

? klasik
L tipi matris ile Fine-Kinney yöntemini karşılaştırınız. Hangi durumda Fine-Kinney daha ayırt edici sonuç verir?
= L matrisi iki faktör (olasılık, şiddet) ve 1-5 ölçeği kullanır; basit ve hızlıdır. Fine-Kinney üç faktör kullanır; frekans (maruziyet sıklığı) ayrıca ele alınır ve ölçekler daha geniştir. Aynı olasılık ve şiddete sahip ama maruziyet sıklığı farklı iki iş (ör. günde birçok kez yapılan ile yılda bir yapılan bakım) L matrisinde aynı skoru alabilirken Fine-Kinney'de frekans farkı skora yansır. Her iki yöntem de özneldir. Puanlama: karşılaştırma 3, örnek durum 3.
> Yöntem seçimi rapor içinde gerekçelendirilmelidir.

? klasik
Papyon (bow-tie) analizinin yapısını açıklayınız. Hangi yöntemlerle ilişkilidir?
= Merkezde tehlikeli olay (ör. kontrol kaybı, sızıntı) bulunur. Sol tarafta olaya yol açan nedenler ve bunları önleyen bariyerler (hata ağacı mantığı), sağ tarafta olayın olası sonuçları ve sonuçları azaltan bariyerler (olay ağacı mantığı) gösterilir. Bariyerlerin bozulma faktörleri de eklenebilir. Yönetime ve çalışanlara görsel bir özet sunar. Puanlama: yapı 4, ilişkili yöntemler 2.
> Önleyici ve azaltıcı bariyer ayrımı önemlidir.

? klasik
Bir kimya tesisinde genel işyeri riskleri ile proses güvenliği risklerinin değerlendirilmesinde hangi yöntemlerin birlikte kullanılabileceğini gerekçesiyle açıklayınız.
= Genel işyeri riskleri (düşme, elle taşıma, elektrik, KKD gerektiren işler) için Fine-Kinney veya L matrisi pratik ve yeterlidir; İGA ile işler adım adım incelenebilir. Proses güvenliği (reaktör, basınçlı kaplar, tehlikeli kimyasallar) için HAZOP ile sapmalar sistemli taranmalı; kritik senaryolar hata ağacı ile olasılık açısından, olay ağacı veya papyon ile sonuçlar ve bariyerler açısından incelenmelidir. Yöntemler birbirini dışlamaz; risk düzeyi ve karmaşıklık arttıkça daha ayrıntılı yöntem seçilir. Puanlama: genel riskler 2, proses riskleri 3, gerekçe 1.
> Büyük endüstriyel kaza riskleri olan tesislerde ayrıntılı yöntemler zorunludur.

## zor

? coktan
Bir tankta patlama için "basıncın yükselmesi VE emniyet ventilinin açılmaması" gerekir. Basıncın yükselmesi "kontrol vanası arızası (0,2) VEYA operatör hatası (0,1)" ile olur; ventilin açılmama olasılığı 0,05'tir. Olaylar bağımsızdır. Patlama olasılığı nedir?
- 0,001
- 0,0100
* 0,0140
- 0,0150
- 0,2800
> VEYA: 1 − 0,8 × 0,9 = 0,28; VE: 0,28 × 0,05 = 0,014. {{neden: Basınç yükselmesi için gerçekleşmeme olasılıklarını çarpıp birden çıkar ¦ Patlama için basınç yükselmesi ve ventil arızası olasılıklarını çarp}}

? coktan
Bir tesiste yangın başlama sıklığı yılda 0,02'dir. Algılama sisteminin çalışma olasılığı 0,95, söndürme sisteminin (algılama çalışırsa) çalışma olasılığı 0,8'dir. "Algılama çalışır, söndürme çalışmaz" senaryosunun yıllık sıklığı nedir?
- 0,0010
- 0,0152
* 0,0038
- 0,0160
- 0,0190
> 0,02 × 0,95 × 0,2 = 0,0038. {{neden: Başlama sıklığı, algılama başarısı ve söndürme başarısızlığı olasılıklarını çarp}}

? coktan
Fine-Kinney ile üç risk hesaplanmıştır: A (O = 3, F = 10, Ş = 15), B (O = 10, F = 3, Ş = 7), C (O = 1, F = 6, Ş = 40). Risklerin büyükten küçüğe sıralaması hangisidir?
* A, C, B
- A, B, C
- C, A, B
- B, C, A
- C, B, A
> A = 450, C = 240, B = 210. {{neden: Her risk için O, F ve Ş değerlerini çarpıp sırala}}

? coktan
L tipi matriste "olasılık 5, şiddet 2" ve "olasılık 2, şiddet 5" riskleri aynı skoru (10) alır. Bu durumla ilgili en doğru yorum hangisidir?
- İki risk her bakımdan eşdeğerdir ve aynı önlemler yeterlidir.
* Skorlar aynı olsa da ikincisi ölüm veya sürekli iş göremezlik içerdiğinden yüksek şiddetli risklerin ayrıca ele alınması gerekir.
- Birincisi her zaman daha önemlidir, çünkü olasılık yüksektir.
- Matris bu tür riskleri değerlendiremez, yöntem geçersizdir.
- Her iki risk de önemsiz sınıfındadır.
> Aynı skorun farklı nitelikteki riskleri eşitlemesi L matrisinin bilinen bir sınırlılığıdır.

? coktan
Bir hata ağacında tepe olay, üç bağımsız temel olaydan herhangi birinin gerçekleşmesiyle oluşmaktadır: 0,01, 0,02 ve 0,03. Tam formül ile hesaplanan olasılık ve yaklaşık toplam formülünün sonucu sırasıyla hangisidir?
- 0,000006 ve 0,06
* Yaklaşık 0,0589 ve 0,06
- 0,06 ve 0,0589
- 0,0300 ve 0,06
- 0,0100 ve 0,0300
> 1 − 0,99 × 0,98 × 0,97 ≈ 0,0589; yaklaşık toplam 0,06 küçük olasılıklarda iyi bir tahmindir.

? dy
Bir hata ağacında VE kapısıyla bağlı iki bağımsız olaydan birinin olasılığı yarıya indirilirse üst olayın olasılığı da yarıya iner.
= doğru
> VE kapısında olasılıklar çarpıldığından etki doğrusaldır.

? dy
Olay ağacında tüm senaryoların sıklıkları toplandığında başlangıç olayının sıklığından daha büyük bir değer elde edilir.
= yanlış
> Dallar başarılı/başarısız olarak ikiye ayrıldığından senaryoların toplamı başlangıç olayının sıklığına eşittir.

? dy
Fine-Kinney skoru 400 olan bir risk "yüksek risk" sınıfındadır ve işin durdurulmasına gerek yoktur.
= yanlış
> R ≥ 400 tolerans gösterilemez sınıfıdır; hemen önlem alınmalı ve iş durdurulmalıdır.

? klasik
Bir fabrikada kalıp değiştirme sırasında enerji izolasyonu yapılmadan çalışılmaktadır. Ekip O = 6, F = 6, Ş = 15 değerlerini vermiştir. (a) Fine-Kinney skorunu ve sınıfını bulunuz. (b) Kilitleme-etiketleme prosedürü uygulandıktan sonra O = 1 olursa yeni skoru ve sınıfı bulunuz. (c) Kalan riski daha da azaltmak için ne önerirsiniz?
= (a) R = 6 × 6 × 15 = **540** → tolerans gösterilemez; iş derhal durdurulmalı. (b) R = 1 × 6 × 15 = **90** → önemli risk. (c) Hızlı kalıp değiştirme sistemleri veya kalıp bölgesine girmeyi gerektirmeyen tasarım (olasılık ve frekansı düşürür), kilitlemeli koruyucular, kilitleme-etiketleme eğitimi ve denetimi; frekans azaltılırsa (ör. F = 2) R = 1 × 2 × 15 = 30 olur. Puanlama: (a) 2, (b) 2, (c) 2. {{neden: Mevcut O, F ve Ş değerlerini çarpıp risk sınıfını belirle ¦ Azalan yeni olasılık değeriyle skoru yeniden hesaplayıp sınıflandır}}
> Frekansı ve olasılığı birlikte düşüren tasarım önlemleri en etkilidir.

? klasik
Basınçlı bir tank için hata ağacı kurulmuştur: Patlama = (Basınç yükselmesi) VE (Ventil açılmaz). Basınç yükselmesi = (Kontrol vanası arızası, 0,1) VEYA (Operatör hatası, 0,05). Ventil açılmama olasılığı 0,02. (a) Patlama olasılığını bulunuz. (b) Minimal kesim kümelerini yazınız. (c) Ventil yerine iki bağımsız ventil paralel konursa (her biri 0,02) yeni olasılık nedir?
= (a) P(basınç) = 1 − 0,9 × 0,95 = 0,145; P(patlama) = 0,145 × 0,02 = **0,0029**. (b) {kontrol vanası arızası, ventil arızası} ve {operatör hatası, ventil arızası}. (c) İki ventilin birlikte açılmaması: 0,02 × 0,02 = 0,0004; P = 0,145 × 0,0004 = **0,000058**. Puanlama: (a) 2, (b) 2, (c) 2. {{neden: VEYA kapısı için tümleyen olasılıkları çarpıp birden çıkar ¦ VE kapısı için basınç yükselmesi ve ventil arızası olasılıklarını çarp ¦ Paralel iki bağımsız ventilin arızalanma olasılıklarını çarp ¦ Basınç yükselmesi ile iki ventilin birlikte arızalanma olasılığını çarp}}
> Yedeklilik (redundancy) VE kapısı mantığıyla olasılığı çok azaltır; ortak neden arızaları ayrıca değerlendirilmelidir.

? klasik
Bir depoda yangın başlama sıklığı yılda 0,01'dir. Sprinkler çalışma olasılığı 0,9, alarm çalışma olasılığı 0,95'tir. Olay ağacını kurarak (sprinkler çalışmazsa yangın büyür kabul ediniz) senaryoları ve sıklıklarını bulunuz; sonuçları yorumlayınız.
= Sprinkler ve alarm çalışır: 0,01 × 0,9 × 0,95 = **0,00855**. Sprinkler çalışır, alarm çalışmaz: 0,01 × 0,9 × 0,05 = **0,00045**. Sprinkler çalışmaz: 0,01 × 0,1 = **0,001**. Toplam 0,01'dir. En ağır senaryo (yangının büyümesi) yılda 0,001 sıklıkla, yani ortalama bin yılda bir beklenir; sprinkler güvenilirliğinin artırılması (bakım, test) bu senaryoyu doğrudan azaltır. Puanlama: senaryolar 3, toplam kontrolü 1, yorum 2. {{neden: Yangın sıklığını sprinkler ve alarmın çalışma olasılıklarıyla çarp ¦ Yangın sıklığını sprinkler çalışma ve alarm çalışmama olasılıklarıyla çarp ¦ Yangın başlama sıklığını sprinklerin çalışmama olasılığıyla çarp}}
> Olay ağacı hangi bariyerin kritik olduğunu gösterir.

? klasik
Bir işyerinde aynı tehlike için iki farklı ekip L tipi matrisle sırasıyla 8 ve 15 skorlarını vermiştir. Bu farklılığın nedenlerini ve yöntemin güvenilirliğini artırmak için yapılabilecekleri tartışınız.
= Nedenler: puanlamanın öznelliği; ölçek tanımlarının belirsizliği; ekiplerin deneyim ve bilgi farkı; kaza ve ramak kala verilerinin kullanılmaması; mevcut önlemlerin farklı değerlendirilmesi. Öneriler: ölçek tanımlarının işyerine özgü, somut ve sayısal ölçütlerle (ör. "yılda bir", "iş günü kaybı") yazılması; ekiplerin birlikte kalibrasyon çalışması yapması; geçmiş olay verilerine dayanma; sahada çalışanların katılımı; sınırda kalan skorlarda temkinli (yüksek) değerin seçilmesi; gerekiyorsa daha ayrıntılı yöntem kullanılması. Puanlama: nedenler 3, öneriler 3.
> Yarı nicel yöntemler gerçek olasılık değil, sıralama aracıdır.

? klasik
Bir reaktörün soğutma suyu hattı için HAZOP tablosunun "akış yok" ve "daha yüksek sıcaklık" sapmalarına ait satırlarını (neden, sonuç, mevcut koruma, öneri) doldurunuz.
= Akış yok: nedenler pompa arızası, kapalı unutulmuş vana, boru tıkanması; sonuç reaktörde soğutma kaybı, sıcaklık artışı, kontrolsüz reaksiyon; mevcut koruma düşük akış veya yüksek sıcaklık alarmı; öneriler yedek pompa ve otomatik devreye girme, vana konum göstergesi, akış düşüşünde besleme kesme kilitlemesi. Daha yüksek sıcaklık: nedenler soğutma suyu giriş sıcaklığının yüksek olması, ısı değiştirici kirlenmesi, aşırı besleme; sonuç reaksiyon hızlanması, basınç artışı; koruma sıcaklık alarmı, emniyet ventili; öneriler bağımsız yüksek sıcaklık kesme sistemi, ısı değiştirici bakım planı, besleme hızı sınırlaması. Puanlama: her sapma 3.
> HAZOP önerileri bağımsız koruma katmanları eklemeyi hedefler.

? klasik
Fine-Kinney yönteminde frekans faktörünün eklenmesinin risk önceliklendirmesine etkisini, aynı olasılık ve şiddete sahip iki iş üzerinden sayısal olarak gösteriniz.
= Örnek: O = 3, Ş = 40 olan iki iş. İş 1 günde bir yapılıyor (F = 6): R = 3 × 6 × 40 = **720** → tolerans gösterilemez. İş 2 yılda birkaç kez yapılıyor (F = 1): R = 3 × 1 × 40 = **120** → önemli. L matrisinde iki iş aynı olasılık ve şiddet puanını alırsa aynı skoru alırdı. Frekans faktörü sık yapılan işlerin önceliğini yükseltir; ancak seyrek yapılan işlerde de olasılık puanı maruziyet anındaki koşullara göre ayrıca değerlendirilmelidir. Puanlama: iki hesap 2+2, yorum 2. {{neden:  ¦ Yüksek frekans değeriyle Fine-Kinney skorunu bulup sınıflandır ¦ Düşük frekans değeriyle Fine-Kinney skorunu bulup sınıflandır}}
> Frekans, maruziyet süresi ve sıklığını risk skoruna taşır.

? klasik
Bir otomotiv yan sanayi firmasında yeni bir robotlu kaynak hücresi tasarlanmaktadır. Tasarım aşamasından işletmeye kadar hangi risk analiz yöntemlerini hangi sırayla kullanırdınız? Gerekçelendiriniz.
= Kavramsal tasarım: ön tehlike analizi ile başlıca tehlikeler (robot hareket alanı, kaynak dumanı, ark ışını, elektrik, yangın) belirlenir. Ayrıntılı tasarım: FMEA ile güvenlik bileşenlerinin (kapı kilidi, ışık perdesi, acil durdurma) hata türleri incelenir; kritik bir tepe olay (robot alanına girişte robotun durmaması) için hata ağacı ile güvenlik fonksiyonunun güvenilirliği değerlendirilir. Devreye alma ve bakım: iş güvenliği analizi ile programlama, kalıp-tel değiştirme ve bakım işleri adım adım incelenir. İşletme: Fine-Kinney veya L matrisi ile hücrenin genel işyeri risk değerlendirmesine entegrasyonu, değişikliklerde güncelleme. Puanlama: aşamalara uygun yöntem 4, gerekçe 2.
> Tasarım aşamasındaki analizler sonradan alınacak önlemlerden daha etkilidir.

? klasik
Hata ağacında "ortak neden arızası" kavramını açıklayınız. Paralel iki emniyet ventilinin bağımsız varsayılmasıyla hesaplanan olasılık neden gerçekte iyimser olabilir?
= Ortak neden arızası, birden fazla bileşenin aynı neden (aynı üretim hatası, aynı bakım hatası, korozyon, ortam koşulu, aynı kalibrasyon) ile aynı anda arızalanmasıdır. Bağımsızlık varsayımıyla iki ventilin birlikte açılmama olasılığı P × P bulunur (ör. 0,02 × 0,02 = 0,0004); ancak ventiller aynı tipte, aynı ekipçe bakımı yapılan ve aynı ortamdaysa birlikte arızalanma olasılığı bunun çok üzerinde olabilir. Bu nedenle çeşitlilik (farklı tip/üretici), ayrı bakım prosedürleri ve test aralıklarının ayarlanması gibi önlemler alınır ve analizde ortak neden payı ayrıca modellenir. Puanlama: tanım 2, iyimserlik gerekçesi 2, önlemler 2.
> Yedeklilik ancak bileşenler gerçekten bağımsızsa beklenen faydayı sağlar.
