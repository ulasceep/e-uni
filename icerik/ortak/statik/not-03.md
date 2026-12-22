# Maddesel Noktanın (Parçacığın) Dengesi

İlk iki haftada kuvvetleri toplamayı öğrendik. Bu hafta tersini yapıyoruz: bileşkenin **sıfır** olması gerektiğini bildiğimiz durumlarda bilinmeyen kuvvetleri buluyoruz. Kablolarla asılmış bir lamba, bir vincin kancası, bir halkaya bağlanmış gergi halatları ya da bir eğik düzlemde tutulan sandık; hepsi "parçacık dengesi" problemidir. Bu haftanın en önemli becerisi **serbest cisim diyagramı (SCD)** çizmektir. Statiğin geri kalanı bu beceri üzerine kurulur.

## 1. Denge koşulu

Bir parçacık, başlangıçta durgun kalıyorsa ya da sabit hızla doğrusal hareket ediyorsa **dengededir**. Newton'un birinci yasasına göre bunun gerek ve yeter koşulu, parçacığa etkiyen kuvvetlerin bileşkesinin sıfır olmasıdır:

**ΣF = 0** {{neden: Parçacık dengesi için net kuvvet toplamı sıfırdır}}

Bu vektör denklemi bileşenlere ayrılır:

- **Düzlemde**: ΣF_x = 0, ΣF_y = 0 → en fazla **2 bilinmeyen** bulunabilir.
- **Uzayda**: ΣF_x = 0, ΣF_y = 0, ΣF_z = 0 → en fazla **3 bilinmeyen** bulunabilir.

Parçacıkta bütün kuvvetler aynı noktadan geçtiği için moment denklemi ek bilgi vermez; dengede yalnızca kuvvet denklemleri kullanılır.

## 2. Serbest cisim diyagramı (SCD)

SCD, incelenen parçacığın çevresinden **yalıtılmış** olarak çizildiği ve ona etkiyen **bütün dış kuvvetlerin** gösterildiği çizimdir. Çizim adımları:

1. **Parçacığı seçin ve ayırın.** Kabloların, yayların, yüzeylerin "kesildiğini" hayal edin.
2. **Bütün kuvvetleri gösterin.** Bilinen kuvvetler (ağırlıklar, uygulanan yükler) ve bilinmeyen kuvvetler (kablo gerilmeleri, tepkiler). Kesilen her bağ yerine bir kuvvet konur.
3. **Kuvvetleri adlandırın ve yönlendirin.** Bilinen kuvvetleri doğru büyüklük ve yönle, bilinmeyenleri ise varsayılan yönle çizin. Çözümde negatif çıkan bilinmeyen, varsayılanın ters yönündedir.
4. **Koordinat eksenlerini ve gerekli açıları yazın.**

SCD'de **iç kuvvetler** (parçacığın kendi parçaları arasındaki kuvvetler) gösterilmez; yalnızca dış kuvvetler gösterilir. Ağırlık her zaman düşey aşağı, ağırlık merkezinden etkir.

> ⚠️ En sık yapılan hata, SCD'de bir kuvveti unutmaktır. Ayırdığınız sınırı dolaşın: sınırı kesen her kablo, yay ya da temas yüzeyi bir kuvvet demektir.

## 3. Bağlantı elemanları

### Kablolar ve ipler

Kablo ağırlıksız ve uzamaz kabul edilir. Kablo **yalnızca çekme** taşır ve kuvvet her zaman **kablo doğrultusunda, parçacıktan dışarı doğru** yönelir. Basınç çıkarsa (negatif gerilme), kablo gevşemiştir ve varsayım yanlıştır.

### Sürtünmesiz makara

Sürtünmesiz bir makaranın üzerinden geçen sürekli bir kablonun gerilmesi **makaranın her iki tarafında aynıdır**. Makara yalnızca kuvvetin yönünü değiştirir. Hareketli makaralarda bir yük iki kablo kolu tarafından taşındığından her kolda yükün yarısı kadar kuvvet oluşur (W/2).

Örnek: 100 kg'lık bir kütle, sabit bir makaradan geçen ipe asılmıştır; ipin diğer kolu yatay çekilmektedir. İpteki gerilme her iki kolda da 981 N'dur. Makara aksına etkiyen kuvvet iki gerilmenin bileşkesidir: düşey 981 N ve yatay 981 N ⇒ √2·981 = 1387 N.

### Lineer yaylar

Lineer elastik bir yayın kuvveti, yayın **serbest (yüksüz) boyundan** itibaren uzama ya da kısalmasıyla orantılıdır:

**F = k·s**, s = l − l₀ {{neden: Hooke yasasıyla yay kuvvetini ve boy değişimini tanımla}}

Burada k yay sabiti (N/m), l yayın yüklü boyu, l₀ serbest boyudur. s > 0 ise yay çekilmiştir ve parçacığı kendine doğru çeker; s < 0 ise sıkışmıştır ve iter. Örnek: k = 800 N/m olan bir yay 0,25 m uzatılırsa F = 200 N'dur. {{neden:  ¦ Yay sabiti k ile uzama miktarını çarparak F kuvvetini bul}}

### Düzgün (sürtünmesiz) yüzeyler

Düzgün bir yüzeyle temas eden parçacığa yüzey, **temas yüzeyine dik** bir normal kuvvet uygular. Bu kuvvet yalnızca itebilir (çekemez).

## 4. Düzlemde parçacık dengesi

### Çözümlü örnek 1: iki kabloyla asılmış kütle

80 kg kütleli bir kasa A halkasına asılıdır. Halka, sol yukarıya doğru yatayla 30° açı yapan AB kablosu ve sağ yukarıya doğru yatayla 45° açı yapan AC kablosu tarafından tutulmaktadır. Kablo kuvvetlerini bulunuz.

**SCD**: A halkasında üç kuvvet: W = 80·9,81 = 784,8 N (aşağı), T_AB (sol yukarı, +x ekseninden 150°), T_AC (sağ yukarı, 45°).

**Denge**:

- ΣF_x = 0: −T_AB cos 30° + T_AC cos 45° = 0 {{neden: Kablo gerilmelerinin yatay bileşenlerini toplayıp sıfıra eşitle}}
- ΣF_y = 0: T_AB sin 30° + T_AC sin 45° − 784,8 = 0 {{neden: Düşey kablo bileşenleri ile ağırlığın toplamını sıfıra eşitle}}

Birinci denklemden T_AC = T_AB·cos 30°/cos 45° = 1,2247 T_AB. İkinciye koyarsak T_AB (0,5 + 0,8660) = 784,8 ⇒ **T_AB = 574,5 N**, **T_AC = 703,6 N**. {{neden: Yatay denge denkleminden T_AC gerilmesini T_AB cinsinden çek ¦ T_AC ifadesini düşey denkleme yazıp T_AB parantezine al ¦ Katsayıya bölerek T_AB değerini, ardından oranla T_AC değerini bul}}

Yorum: Daha dik olan kablo (AC, 45°) yükün daha büyük kısmını taşır.

**Kuvvet üçgeniyle kontrol**: Üç kuvvet dengede ise kuvvet üçgeni kapanır. Üçgenin açıları: W ile T_AB arası 60°, W ile T_AC arası 45°, T_AB ile T_AC arası 75°. Sinüs teoremi: T_AB = 784,8·sin 45°/sin 75° = 574,5 N. Sonuç aynıdır. {{neden: Kuvvet üçgeninde sinüs teoremini kurup T_AB gerilmesini çek}}

### Çözümlü örnek 2: yay ve ip

10 kg kütleli bir lamba A noktasından asılıdır. Lambayı yatay bir AB yayı ile yatayla 30° açı yapan (sol yukarı) bir AC ipi tutmaktadır. Yay sabiti k = 500 N/m ve yayın yüklü boyu 2 m'dir. Yaydaki kuvveti, ipteki gerilmeyi ve yayın serbest boyunu bulunuz.

**Çözüm**: W = 98,1 N.
ΣF_y = 0: T_AC sin 30° = 98,1 ⇒ **T_AC = 196,2 N**.
ΣF_x = 0: F_AB = T_AC cos 30° = **169,9 N**.
Yay uzaması s = F/k = 169,9/500 = 0,340 m. Serbest boy l₀ = 2 − 0,340 = **1,660 m**. {{neden: Kütleyi yerçekimi ivmesiyle çarparak ağırlığı bul ¦ Düşey denge koşulundan ip bileşenini ağırlığa eşitle ¦ Düşey denklemden T_AC gerilmesini yalnız bırak ¦ Yatay denge koşuluyla yay kuvvetini ipin yatay bileşenine eşitle ¦ Hooke yasasından uzamayı bul, yüklü boydan çıkararak serbest boya geç}}

### Çözümlü örnek 3: düzgün eğik düzlem

50 kg kütleli bir blok, yatayla 30° açı yapan düzgün (sürtünmesiz) bir eğik düzlem üzerinde **yatay** bir P kuvvetiyle tutulmaktadır. P'yi ve normal kuvveti bulunuz.

**Çözüm**: Eğik düzleme paralel ve dik eksenler seçmek denklemleri kolaylaştırabilir; ancak burada yatay-düşey eksenler de uygundur. W = 490,5 N.

- ΣF_x = 0 (yatay): P − N sin 30° = 0
- ΣF_y = 0 (düşey): N cos 30° − 490,5 = 0

N = 490,5/cos 30° = **566,4 N**; P = 566,4·sin 30° = 490,5·tan 30° = **283,2 N**. {{neden: Düşey denge denkleminden N normal kuvvetini yalnız bırak ¦ Yatay denge koşulunda N değerini yerine koyup P kuvvetini bul}}

> 💡 Eksenleri, bilinmeyenlerden birine dik olacak biçimde seçerseniz her denklemde tek bilinmeyen kalabilir. Örneğin eğik düzleme paralel eksen seçilseydi, N bu eksende hiç görünmezdi: P cos 30° = W sin 30°.

### Kuvvet üçgeni ve Lami teoremi

Üç kuvvetin etkisindeki bir parçacık dengede ise kuvvetlerin oluşturduğu üçgen kapanır. Bu durumda **Lami teoremi** kullanılabilir: her kuvvet, diğer iki kuvvet arasındaki açının sinüsüyle orantılıdır:

**F₁/sin θ₂₃ = F₂/sin θ₁₃ = F₃/sin θ₁₂** {{neden: Dengedeki üç kuvvet için Lami teoremi bağıntısı}}

Burada θ₂₃, F₂ ve F₃ arasındaki açıdır. Örnek 1'de T_AB ile T_AC arasındaki açı 105°, W ile T_AC arasındaki açı 135°, W ile T_AB arasındaki açı 120°'dir: 784,8/sin 105° = 574,5/sin 135° = 703,6/sin 120° = 812,5. Lami teoremi yalnızca **tam üç kuvvet** olduğunda geçerlidir.

## 5. Uzayda parçacık dengesi

Uzay problemlerinde her kuvvet kartezyen biçimde yazılır ve üç skaler denklem çözülür:

1. SCD'yi çizin; her kablonun uç koordinatlarını belirleyin.
2. Her kablo kuvvetini **F = T·u** biçiminde yazın (u: parçacıktan kablonun bağlandığı noktaya giden birim vektör).
3. ΣF_x = 0, ΣF_y = 0, ΣF_z = 0 denklemlerini kurun ve çözün.

### Çözümlü örnek 4: üç kabloyla asılı yük

1300 N ağırlığındaki bir yük orijindeki A halkasına asılıdır. Halka üç kabloyla tavana bağlanmıştır: AB kablosu B(3, 4, 12) m, AC kablosu C(−4, 3, 12) m, AD kablosu D(0, −5, 12) m noktasına gider. Kablo kuvvetlerini bulunuz.

**Çözüm**: Üç kablonun da uzunluğu 13 m'dir (örneğin √(9 + 16 + 144) = 13).

- u_AB = (3, 4, 12)/13, u_AC = (−4, 3, 12)/13, u_AD = (0, −5, 12)/13 {{neden: Her kablonun konum vektörünü kendi uzunluğuna bölerek birim vektörleri kur}}

Denge denklemleri (13 ile çarpılmış):

- x: 3T_B − 4T_C = 0 {{neden: x yönü kuvvet toplamını sıfıra eşitleyip ortak paydayı sadeleştir}}
- y: 4T_B + 3T_C − 5T_D = 0 {{neden: y yönü kuvvet toplamını sıfıra eşitleyip ortak paydayı sadeleştir}}
- z: 12T_B + 12T_C + 12T_D = 1300·13 ⇒ T_B + T_C + T_D = 1408,3 {{neden: z yönü denge denkleminde her iki tarafı ortak payda ile çarp ¦ İki tarafı ortak katsayıya bölerek denklemi sadeleştir}}

Birinciden T_C = 0,75 T_B. İkinciden 5T_D = 4T_B + 2,25T_B = 6,25T_B ⇒ T_D = 1,25 T_B. Üçüncüden T_B(1 + 0,75 + 1,25) = 1408,3 ⇒ **T_B = 469,4 N**, **T_C = 352,1 N**, **T_D = 586,8 N**. {{neden: x denkleminden T_C gerilmesini T_B cinsinden çek ¦ T_C ifadesini y denklemine yerleştirip benzer terimleri topla ¦ Katsayıya bölerek T_D gerilmesini T_B cinsinden yaz ¦ T_C ve T_D ifadelerini z denkleminde yerine koyup paranteze al ¦ Önce T_B değerini çek, ardından oranlarla T_C ve T_D değerlerini bul}}

### Çözümlü örnek 5: yay içeren uzay problemi

40 kg kütleli bir sandık orijindeki A noktasına asılıdır. A noktası; +x yönünde yatay bir AB yayı (k = 1500 N/m), C(−1, 2, 2) m'ye giden AC kablosu ve D(−1, −2, 2) m'ye giden AD kablosuyla tutulmaktadır. Kablo kuvvetlerini ve yayın uzamasını bulunuz.

**Çözüm**: W = 392,4 N. u_AC = (−1, 2, 2)/3, u_AD = (−1, −2, 2)/3, yay kuvveti F_s i.

- y: (2/3)T_C − (2/3)T_D = 0 ⇒ T_C = T_D (simetri). {{neden: y ekseni boyunca kuvvet bileşenleri toplamını sıfıra eşitle ¦ Ortak katsayıları sadeleştirerek iki gerilmenin eşitliğini gör}}
- z: (2/3)(T_C + T_D) = 392,4 ⇒ T_C = T_D = **294,3 N**. {{neden: z ekseninde kablo bileşenleri toplamını ağırlığa eşitle ¦ Simetri eşitliğini z denkleminde yerine koyup gerilmeleri çöz}}
- x: F_s − (1/3)(294,3 + 294,3) = 0 ⇒ **F_s = 196,2 N**. {{neden: Bulunan gerilmeleri x ekseni denge denklemine yerleştir ¦ x denkleminden F_s yay kuvvetini yalnız bırak}}

Uzama s = 196,2/1500 = **0,131 m**.

## 6. Birden çok parçacıktan oluşan sistemler

Bazı problemlerde tek bir düğüm yetmez: bir kablo üzerinde birkaç yük noktası, birbirine bağlı halkalar ya da makara düzenleri vardır. Bu durumda **her düğüm ayrı bir parçacık** olarak ele alınır, her biri için SCD çizilir ve denklemler birlikte çözülür. İki düğümü bağlayan bir kablo parçası, üçüncü yasa gereği her iki düğüme eşit ve zıt kuvvet uygular; bu yüzden aynı bilinmeyen (örneğin T_BC) iki düğümün denklemlerinde de görünür.

Toplam bilinmeyen sayısı, toplam denklem sayısına (düzlemde düğüm başına 2) eşit olmalıdır. Çözüme genellikle **en az bilinmeyenli düğümden** başlanır.

### Çözümlü örnek 7: iki yüklü kablo

ABCD kablosu A(0, 0) ve D(7, 0) m noktalarına bağlıdır. Yükler altında B noktası (2; −1,5) m, C noktası (5; −2) m konumundadır. C'ye 600 N'luk bir yük asılmıştır. Bu biçimin oluşması için B'ye asılması gereken yükü ve kablo parçalarındaki kuvvetleri bulunuz.

**Çözüm**: Birim vektörler (düğümden dışarı doğru):

- B'den A'ya: (−2; 1,5)/2,5 = (−0,8; 0,6)
- B'den C'ye: (3; −0,5)/3,041 = (0,9864; −0,1644)
- C'den D'ye: (2; 2)/2,828 = (0,7071; 0,7071)

**C düğümü** (bilinmeyenler T_BC, T_CD):

- x: −0,9864 T_BC + 0,7071 T_CD = 0 {{neden: Düğümün x ekseni denge denklemini kur}}
- y: 0,1644 T_BC + 0,7071 T_CD − 600 = 0 {{neden: Düğümün y ekseni denge denklemini kur}}

Çıkarırsak 1,1508 T_BC = 600 ⇒ **T_BC = 521,4 N**, **T_CD = 727,3 N**. {{neden: T_CD terimini yok etmek için iki denklemi taraf tarafa çıkar ¦ T_BC değerini çek, ilk denklemde yerine koyarak T_CD değerini bul}}

**B düğümü** (bilinmeyenler T_AB, W_B):

- x: −0,8 T_AB + 0,9864·521,4 = 0 ⇒ **T_AB = 642,9 N** {{neden: Bulunan T_BC ile diğer düğümün x denge denklemini yaz ¦ x denkleminden T_AB gerilmesini yalnız bırak}}
- y: 0,6·642,9 − 0,1644·521,4 − W_B = 0 ⇒ **W_B = 300 N** {{neden: Bilinen gerilmeleri y denge denkleminde yerine koy ¦ y denkleminden W_B ağırlığını yalnız bırak}}

**Kontrol**: Kablo yalnızca düşey yük taşıdığından kuvvetlerin yatay bileşeni her parçada aynı olmalıdır: 642,9·0,8 = 521,4·0,9864 = 727,3·0,7071 = 514,3 N. Bu, kablo problemlerinin genel bir özelliğidir ve 11. haftada yeniden kullanılacaktır.

### Makara düzenleri

Bir yük, bir sabit ve bir hareketli makaradan oluşan bir palangayla kaldırılıyorsa, hareketli makarayı taşıyan ip kollarının sayısı n ise sürtünmesiz durumda gereken kuvvet **P = W/n** olur. Bu sonuç, hareketli makaranın SCD'sinden doğrudan çıkar: makarayı n tane eşit gerilmeli ip kolu yukarı çeker, toplam nT = W. Örneğin 60 kg'lık bir yük, iki kolu düşey olan tek bir hareketli makaraya asılırsa ip gerilmesi 588,6/2 = 294,3 N'dur. Makaraların kendi ağırlıkları varsa onlar da W'ye eklenir.

## 7. Problem çözme stratejisi ve kontroller

- **Bilinmeyen sayısı ≤ denklem sayısı** olmalıdır (düzlemde 2, uzayda 3). Fazla bilinmeyen varsa ek bir bağıntı (yay kuvveti, makara eşitliği, geometri) aranır.
- Negatif çıkan kablo kuvveti, kablonun gevşek olacağını (yani varsayılan dengenin mümkün olmadığını) gösterir.
- **En büyük yük** soruları: her kablonun taşıyabileceği en büyük kuvvet verilir. Önce kuvvetleri W cinsinden bulun (T_i = c_i·W), sonra her kablo için W_i = T_max,i/c_i hesaplayın; **en küçük W_i** cevaptır.
- Simetri varsa kullanın: simetrik kablolar eşit kuvvet taşır.
- Sonucu kuvvet üçgeni ya da kaba bir sezgiyle kontrol edin: daha dik kablo daha çok yük taşır; neredeyse yatay kablolar çok büyük kuvvetler taşır.

### Çözümlü örnek 6: en büyük yük

Örnek 1'deki düzende (AB yatayla 30°, AC yatayla 45°) her kablo en fazla 5 kN taşıyabiliyorsa asılabilecek en büyük ağırlık nedir?

**Çözüm**: Örnek 1'deki oranlardan T_AB = 0,7321 W ve T_AC = 0,8966 W. AB için W ≤ 5000/0,7321 = 6830 N; AC için W ≤ 5000/0,8966 = 5577 N. Küçük olan geçerlidir: **W_max = 5577 N** (AC kablosu önce sınıra ulaşır).

## 8. Sık yapılan hatalar

- Kablo kuvvetini parçacığa doğru (itme) çizmek.
- Makaranın iki tarafındaki gerilmeleri farklı almak (sürtünmesiz makarada eşittir).
- Yay kuvvetinde uzama yerine yayın toplam boyunu kullanmak.
- Kütleyi (kg) ağırlık yerine yazmak.
- Uzayda konum vektörünü yanlış noktadan başlatmak: vektör her zaman **incelenen parçacıktan** başlar.
- Lami teoremini dört kuvvetli sistemlere uygulamak.

## Özet

- Parçacık dengesi: ΣF = 0; düzlemde 2, uzayda 3 skaler denklem.
- SCD, statiğin temel aracıdır: parçacık yalıtılır, bütün dış kuvvetler gösterilir.
- Kablo yalnızca çeker; sürtünmesiz makarada gerilme her iki tarafta aynıdır; yay kuvveti F = k(l − l₀).
- Düzgün yüzey, yüzeye dik normal kuvvet uygular.
- Üç kuvvetli dengede kuvvet üçgeni kapanır; sinüs teoremi (Lami teoremi) kullanılabilir.
- Uzayda her kuvvet F = T·u biçiminde yazılır; birim vektör parçacıktan dışarı doğrudur.
- En büyük yük sorularında her eleman için sınır yük bulunur ve en küçüğü seçilir.

Gelecek hafta parçacıktan rijit cisme geçebilmek için gerekli olan **moment** kavramını öğreneceğiz.
