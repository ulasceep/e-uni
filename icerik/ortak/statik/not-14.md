# Virtüel İş, Denge Kararlılığı ve Genel Tekrar

Dönem boyunca bütün denge problemlerini aynı yolla çözdük: serbest cisim diyagramı çizdik, ΣF = 0 ve ΣM = 0 denklemlerini yazdık. Bu yöntem her zaman geçerlidir; ancak birbirine bağlı birçok elemandan oluşan mekanizmalarda (makas krikolar, kaldıraç düzenleri, pistonlu mekanizmalar) çok sayıda iç bağ kuvveti hesaba girer ve çözüm uzar. Bu hafta, iç bağ kuvvetlerini hiç hesaplamadan dengeyi kuran **virtüel iş yöntemini**, ardından dengenin **kararlı** olup olmadığını belirleyen **potansiyel enerji yöntemini** öğreniyoruz. Haftanın son bölümü dönemin genel tekrarıdır.

## 1. İş kavramı

Bir F kuvvetinin, uygulama noktasının dr kadar yer değiştirmesi sırasında yaptığı iş:

```
dU = F · dr = F ds cos α
```

Burada α, kuvvet ile yer değiştirme arasındaki açıdır. Kuvvet hareket yönündeyse iş pozitif, ters yöndeyse negatif, dik ise sıfırdır.

Bir M kuvvet çiftinin, cisim dθ kadar döndüğünde yaptığı iş:

```
dU = M dθ
```

Çiftin yönü ile dönme yönü aynıysa iş pozitiftir.

## 2. Virtüel yer değiştirme ve virtüel iş

**Virtüel yer değiştirme**, gerçekte olması gerekmeyen, sistemin **kısıtlarıyla uyumlu**, sonsuz küçük ve hayalî bir yer değiştirmedir. Gerçek bir yer değiştirmeden ayırmak için d yerine δ ile gösterilir: δx, δθ.

Virtüel yer değiştirme sırasında kuvvetlerin yaptığı işe **virtüel iş** denir: δU = F·δr veya δU = M δθ. Virtüel yer değiştirme hayalî olduğu için kuvvetlerin bu sırada değişmediği kabul edilir.

"Kısıtlarla uyumlu" ifadesi önemlidir: Mafsallı bir uç yalnızca mafsal etrafında dönebilir, kayıcı bir mesnet yalnızca yüzeye paralel hareket edebilir, uzamayan bir ip uzayamaz. Virtüel yer değiştirmeler bu koşullara uyacak biçimde seçilir.

## 3. Virtüel iş ilkesi

**İlke**: İdeal bağlantılı bir sistem dengede ise, sisteme verilen kısıtlarla uyumlu her virtüel yer değiştirme için bütün dış kuvvetlerin yaptığı toplam virtüel iş sıfırdır:

```
δU = 0
```

**İdeal bağlantı**, sürtünmesiz mafsallar, sürtünmesiz yüzeyler ve uzamayan bağlantı elemanları demektir. Bu tür bağlantılarda tepki kuvvetleri ya hareket etmeyen noktalara etkir ya da hareket yönüne diktir; dolayısıyla **iş yapmaz**. Ayrıca iki eleman arasındaki iç kuvvetler eşit ve zıt olduğundan toplam işleri sıfırdır.

Bu, yöntemin en büyük üstünlüğüdür: Denklemde yalnızca **iş yapan kuvvetler** (uygulanan yükler, yaylar, ağırlıklar ve sürtünme) bulunur. Mafsal tepkileri ve iç bağ kuvvetleri denklemde hiç yer almaz.

> 💡 Tek serbestlik dereceli bir sistemde (konumu tek bir koordinatla, örneğin θ ile tanımlanan) virtüel iş ilkesi tek bir denklem verir ve bu denklem doğrudan istenen kuvvet ile konum arasındaki ilişkiyi kurar.

### Çözüm adımları

1. Sistemin konumunu tanımlayan bir **genelleştirilmiş koordinat** seçin (çoğunlukla bir açı θ).
2. İş yapan her kuvvetin uygulama noktasının konumunu, sabit bir noktaya göre θ cinsinden yazın (x = L cos θ gibi).
3. Bu ifadelerin diferansiyelini alarak virtüel yer değiştirmeleri bulun (δx = −L sin θ δθ).
4. δU = Σ F·δr = 0 yazın; δθ ortak çarpan olarak sadeleşir.
5. İstenen kuvveti çözün.

> ⚠️ Konum koordinatlarını **sabit bir noktadan** ölçün ve kuvvetin yönü ile koordinatın pozitif yönünü karşılaştırarak işaret verin. Konumu doğrudan ölçmeden yer değiştirmeyi "gözle" yazmak, işaret hatalarının ana kaynağıdır.

### Çözümlü örnek 1: Kaldıraç

Bir kaldıraç O mafsalı etrafında döner. Mafsalın bir yanında 0,4 m uzakta 600 N yük, diğer yanında 1,2 m uzakta P kuvveti vardır. Kaldıraca küçük bir δθ dönmesi verilirse yük 0,4δθ yükselir, P'nin uygulama noktası 1,2δθ alçalır:

δU = P·1,2δθ − 600·0,4δθ = 0 ⇒ **P = 200 N**. {{neden: Virtüel iş ilkesi gereği kuvvetlerin virtüel işleri toplamını sıfıra eşitle ¦ Ortak δθ çarpanını sadeleştirip P kuvvetini çek}}

Mafsal tepkisi hareket etmeyen bir noktaya etkidiği için denklemde yer almaz. Sonuç, moment dengesiyle bulunacak sonuçla aynıdır.

### Çözümlü örnek 2: Makas mekanizması

Eşit uzunlukta (L) iki çubuk AB ve BC, B'de birbirine mafsallıdır. A ucu zemindeki sabit bir mafsala bağlıdır; C ucu yatay ve sürtünmesiz zemin üzerinde kayabilen bir tekerdir. Çubuklar yatayla θ açısı yapar. B mafsalına W = 400 N düşey aşağı yük, C ucuna ise A'ya doğru yatay P kuvveti etkiyor. θ = 30° konumunda dengeyi sağlayan P nedir?

Konumlar (A orijin): y_B = L sin θ, x_C = 2L cos θ.

Virtüel yer değiştirmeler: δy_B = L cos θ δθ, δx_C = −2L sin θ δθ.

İşler: W aşağı yönde, y_B yukarı pozitif ⇒ δU_W = −W δy_B. P, −x yönünde ⇒ δU_P = −P δx_C. {{neden:  ¦ Kuvvet ve yer değiştirme zıt yönlü olduğundan işi negatif yaz ¦  ¦ Kuvvet ve pozitif x yönü zıt olduğundan işi negatif yaz}}

```
δU = −W L cos θ δθ + 2 P L sin θ δθ = 0   ⇒   P = W / (2 tan θ)
```

θ = 30° için **P = 400/(2·0,577) = 346,4 N**. {{neden: Virtüel iş denkleminden elde edilen P ifadesinde θ açısını yerine koy}}

Aynı problem denge denklemleriyle çözülseydi iki çubuğun ayrı ayrı SCD'si, B mafsalındaki iki bileşen ve A'daki tepkiler hesaba girerdi. Virtüel iş ilkesi tek bir denklemle sonuca ulaştı. Sonuç ayrıca θ küçüldükçe gereken P'nin büyüdüğünü gösterir: makas kriko çok kapalıyken kaldırmaya başlamak zordur.

### Çözümlü örnek 3: Palanga

Bir palangada hareketli alt makara bloğu dört ip parçasıyla asılıdır ve bloğa 2000 N yük bağlıdır. Makaralar sürtünmesiz, ip uzamaz kabul ediliyor. İpin serbest ucunu çeken kuvvet P'dir.

Yük δy kadar yükselirse dört ip parçasının her biri δy kadar kısalmalıdır. İp uzamadığı için bu toplam kısalma serbest uçtan çekilir: serbest uç 4δy kadar hareket eder.

δU = P·4δy − 2000·δy = 0 ⇒ **P = 500 N**. {{neden: Kuvvet ve yükün virtüel işleri toplamını sıfıra eşitle ¦ Ortak δy çarpanını sadeleştirip P kuvvetini çek}}

Sonuç, ip parçalarındaki gerilmelerin eşit olduğunu düşünerek de bulunabilir; ancak virtüel iş yöntemi makara mafsallarındaki tepkileri hiç hesaba katmadan doğrudan sonuca ulaşır. Aynı zamanda önemli bir genel sonucu gösterir: ideal bir makinede **kuvvetten kazanılan, yoldan kaybedilir**. Mekanik avantaj 4 ise giriş noktası çıkış noktasından 4 kat daha fazla yol alır. Gerçek sistemlerde sürtünme nedeniyle gereken kuvvet bundan biraz büyüktür; bu fark verim kavramıyla ifade edilir.

### Mesnet tepkisinin bulunması

Virtüel iş ilkesi tepki kuvvetlerini de bulabilir. Bunun için istenen tepkinin kısıtı kaldırılır ve tepki bir dış kuvvet gibi gösterilir; sistem bir mekanizmaya dönüşür. Örneğin 6 m açıklıklı basit kirişte (A sabit mafsal, B kayıcı mesnet) x = 2 m'de 12 kN yük varsa, B mesnedini kaldırıp kirişi A etrafında δθ döndürelim: B, 6δθ yukarı; yük noktası 2δθ yukarı hareket eder. δU = B·6δθ − 12·2δθ = 0 ⇒ B = 4 kN. Bu yaklaşım Gerber kirişlerinde ve çok parçalı sistemlerde özellikle hızlıdır. {{neden: Kaldırılan B tepkisi ile dış yükün virtüel işlerini toplayıp sıfıra eşitle ¦ Ortak δθ çarpanını sadeleştirip B mesnet tepkisini çek}}

## 4. Korunumlu kuvvetler ve potansiyel enerji

Yaptığı iş yalnızca başlangıç ve bitiş konumlarına bağlı olan (izlenen yoldan bağımsız olan) kuvvetlere **korunumlu kuvvet** denir. Statikte iki önemli korunumlu kuvvet vardır:

- **Ağırlık**: Potansiyel enerjisi V_g = W·y (y, sabit bir referanstan yukarı ölçülen yükseklik).
- **Doğrusal yay**: Potansiyel enerjisi V_e = ½ k s² (s, yayın serbest boyuna göre uzaması ya da kısalması). Yay her iki durumda da enerji depolar; V_e her zaman pozitiftir.

Korunumlu bir kuvvetin yaptığı iş, potansiyel enerjideki azalmaya eşittir: δU = −δV.

Sistemdeki bütün iş yapan kuvvetler korunumluysa virtüel iş ilkesi şu biçimi alır:

```
δU = −δV = 0   ⇒   dV/dq = 0
```

Yani **denge konumlarında toplam potansiyel enerjinin genelleştirilmiş koordinata göre türevi sıfırdır**. Denge konumları V(q) fonksiyonunun durağan (yatay teğetli) noktalarıdır.

## 5. Dengenin kararlılığı

Denge konumunu bulmak yetmez; bu konumun **kararlı** olup olmadığı da önemlidir. Dengedeki bir sisteme küçük bir dürtü verildiğinde:

- **Kararlı denge**: Sistem eski konumuna geri döner. Çukurun dibindeki bir bilye gibi. V minimumdur: **d²V/dq² > 0**.
- **Kararsız denge**: Sistem konumundan giderek uzaklaşır. Tepenin üstündeki bir bilye gibi. V maksimumdur: **d²V/dq² < 0**.
- **Nötr (kayıtsız) denge**: Sistem yeni konumunda da dengede kalır. Düz zemindeki bir bilye gibi. V sabittir: bütün türevler sıfır.

Kararlılık mühendislikte doğrudan güvenlik anlamına gelir: Kararsız bir denge konumunda duran bir yapı, rüzgâr, titreşim ya da küçük bir montaj kusuru gibi kaçınılmaz etkilerle dengesini kaybeder. Bu nedenle tasarımda yalnızca dengenin varlığı değil, kararlı olduğu da gösterilmelidir.

d²V/dq² = 0 çıkarsa karar için daha yüksek mertebeden türevlere bakılır: sıfırdan farklı ilk türev çift mertebedense ve pozitifse denge kararlı, negatifse kararsızdır; tek mertebedense denge kararsızdır.

### Çözümlü örnek 4: Yaylı ters sarkaç

Uzunluğu L = 1 m ve ağırlığı W = 200 N olan homojen bir çubuk, alt ucu A'dan zemine mafsallıdır ve düşey konumda durabilir. Çubuğun üst ucuna, çubuk düşeyken gerilmesiz olan yatay bir yay (k = 150 N/m) bağlıdır. Yay, çubuğun üst ucu yana kaydıkça uzar ve uzaması L sin θ kabul edilir (θ, çubuğun düşeyle açısı).

Potansiyel enerji (referans A):

```
V = W (L/2) cos θ + ½ k (L sin θ)²
dV/dθ = −W (L/2) sin θ + k L² sin θ cos θ = sin θ (k L² cos θ − W L/2)
```

Denge konumları:

- **θ = 0** (düşey konum).
- cos θ = W/(2kL) = 200/300 ⇒ **θ = 48,2°**. {{neden: Potansiyel enerjinin birinci türevini sıfırlayan denge denkleminden cos θ değerini çek ¦ Arkkosinüs alarak denge açısı θ değerini belirle}}

Kararlılık: d²V/dθ² = −W(L/2) cos θ + kL² cos 2θ.

- θ = 0'da: −100 + 150 = **50 > 0 ⇒ kararlı**. {{neden: Denge açısını potansiyel enerjinin ikinci türevinde yerine koy ¦ İkinci türev pozitif olduğundan potansiyel enerji minimumdur ve denge kararlıdır}}
- θ = 48,2°'de: −100·0,667 + 150·(−0,111) = **−83,3 < 0 ⇒ kararsız**. {{neden: Denge açısını potansiyel enerjinin ikinci türevinde yerine koy ¦ İkinci türev negatif olduğundan potansiyel enerji maksimumdur ve denge kararsızdır}}

θ = 0 konumunun kararlı olma koşulu kL² > WL/2, yani **k > W/(2L) = 100 N/m**'dir. Bu sınıra **kritik yay sabiti** denir. Yay bundan yumuşaksa çubuk düşey konumda duramaz ve devrilir. Bu basit model, kolonların burkulması ve yapıların devrilme kararlılığı için temel fikri verir.

### Çözümlü örnek 5: Asılı kütle ve yay

Bir yayın (k) ucuna W ağırlığı asılıdır. Yayın serbest ucundan aşağı doğru ölçülen uzaması y olsun. Ağırlığın potansiyel enerjisi −W y (aşağı inince azalır), yayınki ½k y²'dir:

V = −W y + ½ k y²; dV/dy = −W + k y = 0 ⇒ y = W/k. d²V/dy² = k > 0 olduğundan denge **kararlıdır**. Sonuç, yay kuvvetinin ağırlığa eşit olması koşuluyla aynıdır. {{neden: Kütleçekim ve yay potansiyel enerjilerini toplayarak toplam potansiyel enerjiyi yaz ¦ Denge konumunu bulmak için potansiyel enerjinin y'ye göre türevini sıfıra eşitle ¦ Türev denkleminden y denge uzamasını çek ¦ }}

## 6. Virtüel iş yönteminin sınırları

- Sürtünme kuvvetleri iş yapar ve korunumlu değildir; sürtünmeli sistemlerde sürtünmenin virtüel işi denkleme eklenmelidir.
- Çok serbestlik dereceli sistemlerde her bağımsız virtüel yer değiştirme için ayrı bir denklem yazılır.
- Yöntem iç kuvvetleri doğrudan vermez; bir iç kuvvet isteniyorsa ilgili bağ kesilip kuvvet dışarıdan uygulanmış gibi gösterilmelidir.

Bu sınırlar yöntemin değerini azaltmaz. Pratikte virtüel iş ilkesi en çok, tek serbestlik dereceli mekanizmalarda giriş ve çıkış kuvvetleri arasındaki ilişkiyi kurmak, statikçe belirli yapılarda tek bir tepkiyi hızla bulmak ve sonraki derslerde (mukavemet, yapı statiği, sonlu elemanlar) enerji yöntemlerinin temelini oluşturmak için kullanılır.

## 7. Dönemin genel tekrarı

Statik dersinin bütün konuları tek bir ilkeye dayanır: **dengedeki bir cisme etkiyen kuvvetlerin bileşkesi ve bileşke momenti sıfırdır.** Haftalara göre özet:

| Hafta | Konu | Anahtar fikir |
|---|---|---|
| 1–2 | Kuvvet vektörleri | Bileşenlere ayırma, birim vektör, skaler çarpım ile açı ve izdüşüm |
| 3 | Parçacık dengesi | ΣF = 0; düzlemde 2, uzayda 3 denklem |
| 4 | Moment ve kuvvet çifti | M = r × F; çiftin momenti noktadan bağımsızdır |
| 5 | Eşdeğer sistemler | Bir kuvvet sistemi tek kuvvet + çifte indirgenir; yayılı yükün bileşkesi |
| 6–7 | Rijit cisim dengesi | Mesnet tepkileri, SCD, iki ve üç kuvvet elemanı, statik belirlilik |
| 8 | Kafesler | Düğüm ve kesim yöntemleri, sıfır kuvvet çubukları |
| 9 | Çerçeve ve makineler | Elemanlara ayırma, etki-tepki, mekanik avantaj |
| 10 | Sentroid | x̄ = Σ xA / ΣA, Pappus-Guldinus |
| 11 | İç kuvvetler | V ve M diyagramları, dV/dx = −w, dM/dx = V |
| 12 | Sürtünme | F ≤ μs N, kayma ve devrilme, kama, vida, kayış |
| 13 | Atalet momentleri | I = ∫ y² dA, Steiner I = I_c + A d² |
| 14 | Virtüel iş | δU = 0, dV/dq = 0, kararlılık d²V/dq² |

### Sınavda izlenecek genel strateji

1. **Problemi okuyup bir şekil çizin**; verilenleri ve istenenleri şekil üzerine yazın.
2. **Doğru cismi seçin** ve eksiksiz bir serbest cisim diyagramı çizin. Her mesnet türünün hangi tepkileri verdiğini hatırlayın.
3. **Bilinmeyen sayısını denklem sayısıyla karşılaştırın**; gerekiyorsa yapıyı parçalara ayırın.
4. **Moment noktasını akıllıca seçin**: En çok bilinmeyenin geçtiği noktaya göre moment almak denklemi tek bilinmeyenli yapar.
5. **Birimleri ve işaretleri kontrol edin**; negatif sonuç, varsayılan yönün ters olduğunu gösterir.
6. **Sağlama yapın**: Kullanılmayan bir denge denklemi sonucun doğruluğunu sınar.

> ⚠️ Dönem boyunca en çok puan kaybettiren hatalar: eksik SCD (özellikle ağırlığın ya da bir tepki bileşeninin unutulması), birim karışıklığı (mm ile m), yayılı yükün bileşkesini yanlış noktaya koymak ve sürtünme kuvvetini kayma eşiğinde olmayan durumlar için μs N almaktır.

## Özet

- Virtüel yer değiştirme, kısıtlarla uyumlu, hayalî ve sonsuz küçük bir yer değiştirmedir.
- Virtüel iş ilkesi: ideal bağlantılı bir sistem dengedeyse her uyumlu virtüel yer değiştirme için δU = 0'dır.
- İdeal mafsalların ve sürtünmesiz yüzeylerin tepkileri ile iç bağ kuvvetleri iş yapmaz; bu nedenle denklemde yer almaz.
- Konumlar sabit bir noktadan genelleştirilmiş koordinat cinsinden yazılır, türev alınarak virtüel yer değiştirmeler bulunur.
- Ağırlığın potansiyel enerjisi W y, yayınki ½ k s²'dir; korunumlu sistemlerde denge koşulu dV/dq = 0'dır.
- d²V/dq² > 0 kararlı, < 0 kararsız, bütün türevler sıfırsa nötr dengedir.
- Yaylı ters sarkaçta düşey konum k > W/(2L) iken kararlıdır.
- Dersin tamamı ΣF = 0 ve ΣM = 0 ilkesine dayanır; doğru SCD her çözümün başlangıcıdır.
