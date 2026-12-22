# Kafes Sistemler

Köprüler, çatı makasları, elektrik iletim direkleri, vinç bomları ve sahne iskeleleri; hepsi ince, düz çubukların uçlarından birleştirilmesiyle oluşturulan **kafes sistemlerdir**. Kafesler malzemeyi çok verimli kullanır: her çubuk yalnızca eksenel kuvvet (çekme ya da basınç) taşır, eğilmez. Bu hafta düzlem kafeslerde eleman kuvvetlerini bulmanın iki temel yöntemini, **düğüm noktası yöntemini** ve **kesim (Ritter) yöntemini** öğreniyoruz. Altıncı haftadaki iki kuvvet elemanı kavramı bu haftanın temelidir.

## 1. Kafes nedir? Temel varsayımlar

**Kafes (truss)**, uçlarından birbirine bağlanmış düz çubuklardan oluşan bir yapıdır. Çubukların birleştiği noktalara **düğüm** denir. Analizde şu idealleştirmeler yapılır:

1. **Çubuklar uçlarından sürtünmesiz mafsallarla birleşir.** Gerçekte çubuklar bir bağlantı levhasına (guse levhası) cıvatalanır veya kaynaklanır; ancak çubuk eksenleri tek bir noktada kesiştiği sürece mafsal kabulü iyi sonuç verir.
2. **Bütün yükler düğümlere uygulanır.** Döşeme ya da çatı yükleri, ikincil kirişler (aşıklar) aracılığıyla düğümlere aktarılır.
3. **Çubukların ağırlığı ihmal edilir** ya da yarısı her iki uç düğüme dağıtılır.

Bu varsayımlar altında her çubuk bir **iki kuvvet elemanıdır**: uçlarındaki kuvvetler eşit, zıt ve çubuk ekseni boyuncadır. Çubuk ya **çekme (T)** ya da **basınç (C)** taşır.

**İşaret kuralı**: Çubuk kuvvetini düğümden **uzaklaşan** yönde (çubuğu çeken) varsayıp çekmeyi pozitif alırız. Sonuç negatif çıkarsa çubuk basınçtadır. Bu kural, büyük kafeslerde işaret karmaşasını önler.

## 2. Basit kafes ve statikçe belirlilik

En temel rijit kafes **üçgendir**: üç çubuk ve üç düğüm. Bir üçgene iki yeni çubuk ve bir yeni düğüm eklenerek büyütülen kafeslere **basit kafes** denir. Basit kafeste çubuk sayısı m ile düğüm sayısı j arasında **m = 2j − 3** ilişkisi vardır.

Düzlem kafeste her düğüm için iki denge denklemi (ΣF_x = 0, ΣF_y = 0) yazılır; toplam 2j denklem. Bilinmeyenler m çubuk kuvveti ve r mesnet tepkisidir. Buna göre:

- **m + r = 2j**: statikçe belirli (koşul olarak; mesnetler ve geometri de uygun olmalı).
- **m + r > 2j**: statikçe belirsiz (fazla çubuk veya mesnet).
- **m + r < 2j**: kararsız (mekanizma); kafes çöker.

Örnek: 6 düğümlü, 9 çubuklu, bir mafsal (2) ve bir kayıcı (1) mesnetli bir köprü kafesinde 9 + 3 = 12 = 2·6; statikçe belirlidir.

> ⚠️ m + r = 2j koşulu gerekli ama yeterli değildir. Çubuklar uygun dizilmemişse (örneğin üçgenler yerine dörtgen bir göz varsa) kafes bir yerde fazla, başka bir yerde eksik bağlı olabilir.

## 3. Düğüm noktası yöntemi

Her düğüm, kuvvetleri tek noktada kesişen bir **parçacık** gibidir. Bu nedenle 3. haftadaki parçacık dengesi aynen uygulanır:

1. Gerekirse önce tüm kafesin SCD'sinden **mesnet tepkilerini** bulun.
2. **En fazla iki bilinmeyen** içeren bir düğümden başlayın.
3. Her düğümün SCD'sini çizin; bilinmeyen çubuk kuvvetlerini düğümden dışarı doğru (çekme) varsayın.
4. ΣF_x = 0 ve ΣF_y = 0 ile iki bilinmeyeni bulun.
5. Bulunan kuvvetleri komşu düğümlere taşıyarak devam edin (bir çubuğun her iki ucundaki kuvvet aynı işaretlidir).
6. Son düğümlerde fazladan kalan denklemler sağlama olarak kullanılır.

### Çözümlü örnek 1: üçgen kafes

ABC üçgen kafesi A(0, 0)'da sabit mafsal, B(4, 0)'da kayıcı mesnetle taşınmaktadır. Tepe düğümü C(2, 3) m'dedir ve C'ye 10 kN düşey aşağı yük etkimektedir. Çubuk kuvvetlerini bulunuz.

**Mesnet tepkileri**: Simetriden A_y = B_y = 5 kN, A_x = 0.

**A düğümü**: AC çubuğunun doğrultusu (2, 3)/√13 = (0,5547; 0,8321).
- ΣF_y: 5 + 0,8321 F_AC = 0 ⇒ **F_AC = −6,01 kN** (basınç) {{neden: Düğümde düşey kuvvet dengesini F_AC kuvvetinin düşey bileşeniyle kur ¦ F_AC kuvvetini çek; negatif sonuç çubuğun basınçta olduğunu gösterir}}
- ΣF_x: F_AB + 0,5547·(−6,01) = 0 ⇒ **F_AB = 3,33 kN** (çekme) {{neden: Bulunan F_AC değerinin yatay bileşeniyle düğümde x dengesini yaz ¦ F_AB kuvvetini çek; pozitif sonuç çubuğun çekmede olduğunu gösterir}}

**B düğümü** (simetri): **F_BC = −6,01 kN** (basınç).

**C düğümü (sağlama)**: AC ve BC'nin düşey bileşenleri: 2·6,01·0,8321 = 10,0 kN ✓.

Eğik çubuklar basınçta, alt başlık çekmededir; bu, aşağı yüklü üçgen kafeslerin tipik davranışıdır.

### Çözümlü örnek 2: köprü kafesi

Alt başlık düğümleri A(0, 0), B(3, 0), C(6, 0), D(9, 0); üst başlık düğümleri E(3, 3) ve F(6, 3) m'dir. Çubuklar: AB, BC, CD (alt başlık), EF (üst başlık), AE ve FD (uç eğik çubuklar), BE ve CF (dikmeler), EC (diyagonal). A sabit mafsal, D kayıcı mesnettir. E düğümüne 10 kN, C düğümüne 20 kN düşey aşağı yük etkimektedir. Düğüm yöntemiyle çubuk kuvvetlerini bulunuz.

**Kontrol**: j = 6, m = 9, r = 3 ⇒ 12 = 12 ✓. {{neden: Düğüm, çubuk ve mesnet tepkisi sayılarını sayarak yaz ¦ İzostatiklik koşulunun sağlandığını iki tarafı karşılaştırarak doğrula}}

**Tepkiler**: ΣM_A: 9D_y = 10·3 + 20·6 = 150 ⇒ **D_y = 16,67 kN**; **A_y = 13,33 kN**; A_x = 0. {{neden: A mesnedine göre dış yüklerin momentlerini D_y momentine eşitle ¦ Moment denkleminden D_y mesnet tepkisini çek ¦ Toplam düşey yükten D_y tepkisini çıkararak A_y tepkisini bul ¦ Yatay dış yük olmadığından A_x tepkisi sıfır olur}}

**A düğümü** (AE doğrultusu (1, 1)/√2):
- ΣF_y: 13,33 + 0,7071F_AE = 0 ⇒ **F_AE = −18,86 kN (C)** {{neden: A düğümünde düşey dengeyi A_y ve F_AE düşey bileşeniyle kur ¦ F_AE kuvvetini çek; eksi işareti basınç olduğunu gösterir}}
- ΣF_x: F_AB + 0,7071·(−18,86) = 0 ⇒ **F_AB = 13,33 kN (T)** {{neden: A düğümünde F_AE yatay bileşeniyle x dengesini yaz ¦ F_AB kuvvetini çek; artı işareti çekme olduğunu gösterir}}

**B düğümü** (yük yok): ΣF_y: **F_BE = 0**; ΣF_x: **F_BC = F_AB = 13,33 kN (T)**. {{neden: B düğümünde başka düşey kuvvet olmadığından F_BE sıfır kuvvet çubuğudur ¦ Yatay dengede aynı doğrultudaki iki çubuğun kuvvetini eşitle}}

**E düğümü** (bilinmeyenler F_EF, F_EC; EC doğrultusu (1, −1)/√2; EA doğrultusu E'den A'ya (−1, −1)/√2):
- ΣF_y: −0,7071·(−18,86) − 0,7071F_EC − 10 = 0 ⇒ 13,33 − 10 = 0,7071F_EC ⇒ **F_EC = 4,71 kN (T)** {{neden: E düğümünde F_AE, F_EC düşey bileşenleri ve yükle dengeyi yaz ¦ Bilinmeyen F_EC terimini eşitliğin karşı tarafına al ¦ İki tarafı katsayıya bölerek F_EC çekme kuvvetini çek}}
- ΣF_x: F_EF − 0,7071·(−18,86) + 0,7071·4,71 = 0 ⇒ F_EF = −13,33 − 3,33 ⇒ **F_EF = −16,67 kN (C)** {{neden: E düğümünde bilinen F_AE ve F_EC yatay bileşenleriyle dengeyi yaz ¦ Bilinen yatay bileşenleri karşı tarafa geçirerek F_EF terimini yalnız bırak ¦ Toplamla F_EF çubuğunun basınç kuvvetini belirle}}

**D düğümü** (DF doğrultusu (−1, 1)/√2):
- ΣF_y: 16,67 + 0,7071F_DF = 0 ⇒ **F_DF = −23,57 kN (C)** {{neden: D düğümünde D_y tepkisi ve F_DF düşey bileşeniyle dengeyi kur ¦ Denklemden F_DF basınç kuvvetini çek}}
- ΣF_x: −F_CD − 0,7071·(−23,57) = 0 ⇒ **F_CD = 16,67 kN (T)** {{neden: D düğümünde F_DF yatay bileşeniyle x dengesini yaz ¦ Denklemden F_CD çekme kuvvetini çek}}

**F düğümü**: FD çubuğu basınçta olduğundan F düğümünü D'den uzağa doğru, yani sol yukarı iter; bu itmenin düşey bileşeni 0,7071·23,57 = 16,67 kN (yukarı) ve yatay bileşeni 16,67 kN (sola) olur. Yatay bileşen EF'deki 16,67 kN'luk basınçla dengelenir. Düşey dengede CF çubuğu F'yi aşağı çekmelidir: **F_CF = 16,67 kN (T)**.

**C düğümü (sağlama)**: ΣF_x: −13,33 + 16,67 − 0,7071·4,71 = 0 ✓; ΣF_y: 16,67 + 0,7071·4,71 − 20 = 0 ✓. {{neden: Bulunan kuvvetleri C düğümü yatay dengesinde yerine koyarak doğrula ¦ Bulunan kuvvetleri C düğümü düşey dengesinde yerine koyarak doğrula}}

## 4. Sıfır kuvvet elemanları

Bazı çubuklar belirli bir yükleme altında hiç kuvvet taşımaz. Bunları önceden tanımak, işlemi kısaltır. İki kural vardır:

1. **Yüksüz bir düğümde yalnızca iki çubuk birleşiyorsa ve bu çubuklar aynı doğrultuda değilse, her ikisi de sıfır kuvvet elemanıdır.**
2. **Yüksüz bir düğümde üç çubuk birleşiyor ve bunlardan ikisi aynı doğru üzerindeyse, üçüncü çubuk sıfır kuvvet elemanıdır.**

Örnek 2'deki B düğümü ikinci kurala uyar: AB ve BC aynı doğru üzerinde, B'ye yük yok ⇒ BE = 0.

Sıfır kuvvet elemanları gereksiz değildir: kafesin geometrisini korur, basınç çubuklarının burkulma boyunu kısaltır ve farklı yükleme durumlarında kuvvet taşır.

## 5. Kesim (Ritter) yöntemi

Büyük bir kafeste yalnızca birkaç çubuğun kuvveti isteniyorsa her düğümü tek tek çözmek gereksizdir. **Kesim yönteminde** kafes, istenen çubuklardan geçen hayalî bir kesitle ikiye ayrılır; parçalardan biri rijit cisim olarak dengeye getirilir. Kesilen çubukların kuvvetleri bu parçanın dış kuvvetleri olur.

Düzlemde bir parça için üç denklem olduğundan **en fazla üç bilinmeyen çubuk kesilmelidir** (ve bu üç çubuk aynı noktada kesişmemelidir).

Pratik ipuçları:

- **Moment noktasını, iki bilinmeyenin kesiştiği nokta seçin**: üçüncü bilinmeyen doğrudan bulunur. Bu nokta kafesin dışında bile olabilir.
- Kesilen iki çubuk paralelse, üçüncüsünü bulmak için bu çubuklara dik doğrultuda kuvvet denklemi yazın.
- Daha az dış kuvvet içeren parçayı seçin.

### Çözümlü örnek 3

Örnek 2'deki kafeste EF, EC ve BC çubuklarının kuvvetlerini kesim yöntemiyle doğrudan bulunuz.

**Çözüm**: Kesit EF, EC ve BC'yi keser. Sol parçayı (A, B, E düğümleri) alalım. Dış kuvvetler: A_y = 13,33 kN, E'deki 10 kN yük, kesilen üç çubuk kuvveti (çekme varsayımıyla kesitten dışarı).

- **F_EF için C'ye göre moment** (EC ve BC, C'de kesişir): A_y'nin kolu 6 m, E'deki yükün kolu 3 m, EF'nin kolu 3 m (yükseklik).
  −13,33·6 + 10·3 − 3F_EF = 0 ⇒ **F_EF = −16,67 kN (C)** {{neden: Kesilen parçada C noktasına göre moment alarak diğer bilinmeyenleri ele ¦ Moment denkleminden F_EF basınç kuvvetini çek}}
- **F_BC için E'ye göre moment** (EF ve EC, E'de kesişir):
  −13,33·3 + 3F_BC = 0 ⇒ **F_BC = 13,33 kN (T)** {{neden: Kesilen parçada E noktasına göre moment alarak F_EF ve F_EC kuvvetlerini ele ¦ Moment denkleminden F_BC çekme kuvvetini çek}}
- **F_EC için ΣF_y**: 13,33 − 10 − 0,7071F_EC = 0 ⇒ **F_EC = 4,71 kN (T)** {{neden: Kesilen parçada düşey kuvvet dengesini yaz ¦ Düşey denge denkleminden F_EC çekme kuvvetini çek}}

Sonuçlar düğüm yöntemiyle aynıdır; ancak yalnızca üç denklemle bulunmuştur.

> 💡 Çekme varsayımı kesim yönteminde de kullanılır: kesilen çubuk kuvvetini parçadan dışarı doğru çizin. Negatif sonuç basınç demektir.

### Çözümlü örnek 4: dört gözlü Pratt kafesi ve sıfır kuvvet elemanı

Alt başlık düğümleri A(0, 0), B(4, 0), C(8, 0), D(12, 0), E(16, 0); üst başlık düğümleri F(4, 4), G(8, 4), H(12, 4) m'dir. Çubuklar: alt başlık AB, BC, CD, DE; üst başlık FG, GH; uç çubuklar AF ve HE; dikmeler BF, CG, DH; diyagonaller FC ve HC. A sabit mafsal, E kayıcı mesnettir. B, C ve D düğümlerine 10'ar kN düşey aşağı yük etkimektedir. (a) Sıfır kuvvet elemanını belirleyiniz. (b) FG, FC ve BC çubuklarının kuvvetlerini kesim yöntemiyle bulunuz.

**(a)** G düğümünde FG, GH ve CG çubukları birleşir; FG ile GH aynı doğru üzerindedir ve G'ye yük yoktur. İkinci kurala göre **F_CG = 0**. (Kontrol: m = 13, j = 8, r = 3 ⇒ 16 = 16 ✓.) {{neden: Aynı doğrultulu iki çubuk ve yüksüz düğümde üçüncü çubuk sıfır kuvvetlidir ¦ Çubuk, düğüm ve tepki sayılarıyla kafesin izostatikliğini doğrula}}

**(b)** Tepkiler simetriden: A_y = E_y = 15 kN. Kesit FG, FC ve BC'yi keser; sol parça A, B, F düğümlerini içerir.

- **C'ye göre moment** (FC ve BC, C'de kesişir): −15·8 + 10·4 − 4F_FG = 0 ⇒ **F_FG = −20 kN (C)** {{neden: F_FC ve F_BC bilinmeyenlerini elemek için kesiştikleri C noktasına göre moment al ¦ Moment denkleminden F_FG basınç kuvvetini çek}}
- **F'ye göre moment** (FG ve FC, F'de kesişir): −15·4 + 4F_BC = 0 ⇒ **F_BC = 15 kN (T)** (B'deki yük F'nin tam altında olduğundan kolu sıfırdır) {{neden: F_FG ve F_FC bilinmeyenlerini elemek için F noktasına göre moment al ¦ Moment denkleminden F_BC çekme kuvvetini çek}}
- **ΣF_y**: 15 − 10 − 0,7071F_FC = 0 ⇒ **F_FC = 7,07 kN (T)** {{neden: Kesilen parçada yalnızca F_FC düşey bileşenini içeren ΣF_y dengesini yaz ¦ Düşey denge denkleminden F_FC çekme kuvvetini çek}}

Diyagonal çekmede çıktı; Pratt kafesinin beklenen davranışı budur. Üst başlık (−20 kN) basınçta, alt başlık (+15 kN) çekmededir.

### Çözümlü örnek 5: çatı makası

Bir çatı makasının düğümleri A(0, 0), B(4, 0), C(8, 0), D(2, 2), E(4, 4), F(6, 2) m'dir. Çubuklar: AB, BC (alt başlık), AD, DE, EF, FC (üst başlık), DB, BF ve BE. A sabit mafsal, C kayıcı mesnettir. D, E ve F düğümlerine 5'er kN düşey yük etkir. Sonuçlar (çözümü düğüm yöntemiyle yapınız ve karşılaştırınız):

| Çubuk | Kuvvet (kN) | Durum |
|---|---|---|
| AB, BC | 7,50 | çekme |
| AD, FC | −10,61 | basınç |
| DE, EF | −7,07 | basınç |
| DB, BF | −3,54 | basınç |
| BE | 5,00 | çekme |

İpucu: A düğümünden başlayın (A_y = 7,5 kN; AD doğrultusu (1, 1)/√2): 7,5 + 0,7071F_AD = 0 ⇒ F_AD = −10,61 kN; F_AB = 7,5 kN. Ardından D, sonra E düğümüne geçin. E düğümünde düşey denge: DE ve EF'nin düşey bileşenleri (2·7,07·0,7071 = 10 kN yukarı) − 5 kN yük − F_BE = 0 ⇒ F_BE = 5 kN. {{neden: A düğümünde düşey dengeyi A_y ve F_AD düşey bileşeniyle yaz ¦ Düşey denge denkleminden F_AD basınç kuvvetini çek ¦ A düğümü yatay dengesinden F_AB kuvvetini F_AD yatay bileşenine eşitle}}

## 6. Tipik kafes davranışı

Basit mesnetli ve aşağı yüklü kafeslerde genel eğilim şöyledir:

- **Üst başlık** basınçta, **alt başlık** çekmededir (kafes bir kiriş gibi eğilir).
- Başlık kuvvetleri açıklığın ortasına doğru büyür (eğilme momenti ortada en büyüktür).
- Diyagonallerin işareti, eğim yönüne ve kesme kuvvetinin işaretine bağlıdır. **Pratt kafesinde** diyagonaller çekmede, dikmeler basınçta; **Howe kafesinde** tersine olacak biçimde düzenlenir.

Bu sezgi, hesap sonuçlarınızı kontrol etmek için çok değerlidir. Basınç çubukları burkulma tehlikesi nedeniyle daha kalın, çekme çubukları daha ince seçilebilir.

## 7. Uzay kafesleri (kısa bilgi)

Üç boyutlu kafeslerde en temel rijit birim **dörtyüzlüdür** (6 çubuk, 4 düğüm). Her düğümde üç denklem (ΣF_x, ΣF_y, ΣF_z) yazılır; statikçe belirlilik koşulu **m + r = 3j** olur. Çözüm, uzayda parçacık dengesinin her düğüme uygulanmasıdır; çubuk kuvvetleri F·u biçiminde kartezyen vektör olarak yazılır.

## 8. Sık yapılan hatalar

- Mesnet tepkilerini bulmadan, üç bilinmeyenli bir düğümden başlamak.
- Bir çubuğun iki ucunda kuvvet yönünü tutarsız almak (çekme varsayımı bu hatayı önler).
- Kesim yönteminde dördüncü bir çubuğu da kesmek.
- Moment kolunu çubuğun boyuyla karıştırmak; kol, moment noktasından çubuk eksenine dik uzaklıktır.
- Sıfır kuvvet elemanlarını "gereksiz" sanıp kafesten çıkarmak.

## Özet

- Kafes çubukları iki kuvvet elemanıdır; yalnızca eksenel çekme veya basınç taşır.
- Statikçe belirlilik: m + r = 2j (düzlem), m + r = 3j (uzay).
- Düğüm yöntemi: her düğüm bir parçacıktır; en fazla iki bilinmeyenli düğümden başlanır.
- Sıfır kuvvet elemanları iki kuralla önceden belirlenir.
- Kesim yöntemi: en fazla üç çubuk kesilir; moment noktası iki bilinmeyenin kesiştiği yerde seçilir.
- Çekme pozitif varsayılır; negatif sonuç basınçtır.

Gelecek hafta, kafeslerden farklı olarak **çok kuvvet elemanları** içeren çerçeve ve makineleri inceleyeceğiz.
