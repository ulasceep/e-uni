# Batık Düzlem Yüzeylere Etkiyen Hidrostatik Kuvvetler

Bir barajın gövdesi, bir su deposunun kapağı, bir geminin dibindeki lumbar kapağı ya da göle düşmüş bir otomobilin kapısı...
Hepsinde aynı soru sorulur: durgun sıvı bu yüzeye **ne kadar büyük** bir kuvvet uygular ve bu kuvvet yüzeyin **hangi noktasına**
etkir? Kuvvetin büyüklüğü yapının dayanımını, etki noktası ise menteşe, kilit ve dayanak tasarımını belirler. Bu hafta düzlem
(düz) yüzeyleri, gelecek hafta eğri yüzeyleri ele alıyoruz.

## 1. Problemin tanımı

Bir düzlem yüzey, serbest yüzeyi yatay olan bir sıvıya batırılmış olsun. Yüzeyin düzlemi yatayla θ açısı yapsın. Yüzeyin
düzleminin serbest yüzeyi kestiği çizgiyi O ekseni (x ekseni) olarak alalım ve yüzey düzlemi boyunca aşağı doğru y koordinatını
tanımlayalım. Yüzey üzerindeki herhangi bir noktanın derinliği **h = y sin θ**'dır.

Yüzeyin her noktasında basınç **P = P₀ + ρgh = P₀ + ρg·y·sin θ** olur. Basınç derinlikle doğrusal arttığından yüzey üzerindeki
basınç dağılımı üniform değildir. Bu dağılımın etkisini tek bir bileşke kuvvetle ve onun etki noktasıyla temsil edeceğiz. {{neden: Derinliği eğik eksen koordinatı y cinsinden yaz}}

## 2. Bileşke kuvvetin büyüklüğü

Küçük bir alan elemanı dA'ya etkiyen kuvvet dF = P dA'dır ve tüm elemanlarda yüzeye diktir (paralel kuvvetler). Toplam kuvvet:

F_R = ∫ P dA = ∫ (P₀ + ρg y sin θ) dA = P₀A + ρg sin θ ∫ y dA {{neden: Basıncı alan üzerinde integre et, sabitleri dışarı al}}

∫ y dA, alanın x eksenine göre birinci momentidir ve **y_C·A**'ya eşittir (y_C: alanın ağırlık merkezinin y koordinatı). Ayrıca
h_C = y_C sin θ ağırlık merkezinin derinliğidir. Böylece:

**F_R = (P₀ + ρg h_C)·A = P_C·A** {{neden: Alan momentini ağırlık merkezi koordinatıyla değiştir}}

Yani **bileşke kuvvetin büyüklüğü, yüzeyin ağırlık merkezindeki basınç ile alanın çarpımıdır**. Ağırlık merkezindeki basınç,
yüzey üzerindeki ortalama basınçtır.

- Yüzeyin iki tarafına da atmosfer basıncı etkiyorsa (örneğin bir kapağın bir tarafında su, diğer tarafında hava) P₀ = P_atm etkisi iki taraftan birbirini götürür ve **F_R = ρg h_C A** kullanılır.
- Kuvvet yüzeyin eğim açısından bağımsızdır; yalnızca ağırlık merkezinin derinliği ve alana bağlıdır.

## 3. Basınç merkezi

Bileşke kuvvetin etki noktasına **basınç merkezi** denir. Konumu, bileşke kuvvetin x eksenine göre momentinin dağılı kuvvetlerin
momentine eşit olması koşulundan bulunur (P₀ = 0, yani gösterge basıncıyla):

y_P·F_R = ∫ y·P dA = ρg sin θ ∫ y² dA = ρg sin θ·I_xx,O {{neden: Bileşke kuvvetin momentini basınç momentleri integraline eşitle}}

I_xx,O alanın O eksenine göre ikinci momentidir (alan atalet momenti). Paralel eksen teoremiyle I_xx,O = I_xx,C + y_C²A yazılırsa:

**y_P = y_C + I_xx,C / (y_C·A)** {{neden: Paralel eksen teoremini uygulayıp F_R'ye böl}}

Sonuçlar:
- I_xx,C / (y_C A) her zaman pozitiftir; **basınç merkezi ağırlık merkezinin altındadır**.
- Derinlik arttıkça (y_C büyüdükçe) bu fark küçülür; çok derindeki bir yüzeyde basınç merkezi ağırlık merkezine yaklaşır.
- Yüzey simetri eksenine sahipse basınç merkezi bu eksen üzerindedir (x_P = x_C). Simetrik olmayan yüzeylerde x_P için çarpım atalet momenti I_xy,C gerekir: x_P = x_C + I_xy,C/(y_C A).

Yüzey basıncı P₀ atmosfer basıncından farklıysa (örneğin kapalı, basınçlı bir tank), P₀'ı eşdeğer bir sıvı yüksekliğine çevirmek
pratik bir yoldur: hayali serbest yüzey gerçek yüzeyden P₀,gösterge/(ρg) kadar yukarıda kabul edilir ve formüller bu hayali yüzeye göre uygulanır.

### 3.1 Sık kullanılan alanların ağırlık merkezi atalet momentleri

| Şekil | Alan A | I_xx,C |
|---|---|---|
| Dikdörtgen (genişlik b, yükseklik a) | ab | b a³ / 12 |
| Daire (yarıçap R) | πR² | πR⁴ / 4 |
| Yarım daire (yarıçap R, ağırlık merkezi tabandan 4R/(3π)) | πR²/2 | 0,1098 R⁴ |
| Üçgen (taban b, yükseklik h) | bh/2 | b h³ / 36 |
| Elips (yarı eksenler a, b; a düşey yönde) | πab | π b a³ / 4 |

## 4. Düşey dikdörtgen yüzey ve basınç prizması

### 4.1 Doğrudan formülle

Genişliği b = 2 m, yüksekliği a = 3 m olan düşey dikdörtgen bir kapağın üst kenarı su yüzeyinin 1 m altındadır (ρ = 1000 kg/m³).
- h_C = 1 + 3/2 = 2,5 m; A = 6 m². {{neden: Üst kenar derinliğine kapağın yarı yüksekliğini ekle ¦ Dikdörtgen kapağın eni ile boyunu çarp}}
- F_R = ρg h_C A = 1000·9,81·2,5·6 = **147,15 kN**. {{neden: Ağırlık merkezi derinliği ve alanı bileşke kuvvet formülüne koy}}
- I_xx,C = 2·3³/12 = 4,5 m⁴; y_P = 2,5 + 4,5/(2,5·6) = **2,8 m** (yüzeyden). Basınç merkezi ağırlık merkezinin 0,3 m altındadır. {{neden: Dikdörtgenin ağırlık merkezinden geçen atalet momentini yaz ¦ Basınç merkezi formülünde I_xx,C, y_C ve A'yı yerine koy}}

Kapak üst kenarındaki bir menteşeyle bağlıysa ve alt kenarından yatay bir kuvvetle kapalı tutuluyorsa, menteşeye göre moment dengesi:
F_alt·3 = F_R·(2,8 − 1) ⇒ F_alt = 147,15·1,8/3 ≈ **88,3 kN**.

### 4.2 Basınç prizması yöntemi

Düşey dikdörtgen bir yüzeyde basınç derinlikle doğrusal artar. Yüzey boyunca basıncın grafiği bir **basınç prizması** (yamuk ya
da üçgen kesitli bir hacim) oluşturur.
- **Bileşke kuvvetin büyüklüğü prizmanın hacmine** eşittir.
- **Etki çizgisi prizmanın ağırlık merkezinden** geçer.

Serbest yüzeyden başlayan, yüksekliği h ve genişliği b olan düşey bir duvarda basınç dağılımı üçgendir:
F_R = (1/2)·ρgh·h·b = **ρgbh²/2**, etki noktası tabandan **h/3** yukarıda (yüzeyden 2h/3 derinlikte).

Yamuk dağılımlarda prizma, bir dikdörtgen ve bir üçgene ayrılır; her parçanın kuvveti ve etki noktası ayrı bulunup momentlerle birleştirilir.
Bu yöntem özellikle dikdörtgen yüzeylerde formülden hızlıdır ve fiziksel olarak sezgiseldir.

## 5. Çözümlü örnekler

### Örnek 1: Göle düşen otomobil

Bir otomobil göle düşmüş ve dibe oturmuştur. Kapı 1,1 m yüksekliğinde, 0,9 m genişliğindedir; kapının üst kenarı yüzeyden 6 m derindedir.
Araç içindeki hava basıncının atmosfer basıncında kaldığını kabul edelim.
- h_C = 6 + 0,55 = 6,55 m; A = 0,99 m². {{neden: Üst kenar derinliğine kapı yüksekliğinin yarısını ekle ¦ Kapı genişliği ile yüksekliğini çarp}}
- F_R = 1000·9,81·6,55·0,99 ≈ **63,6 kN**. Bu, yaklaşık 6,5 ton kütlenin ağırlığına eşdeğerdir; kapıyı içeriden itmek mümkün değildir. {{neden: Ağırlık merkezi basıncını kapı alanıyla çarp}}
- y_P = 6,55 + (0,9·1,1³/12)/(6,55·0,99) ≈ **6,565 m**. Derin olduğu için basınç merkezi ağırlık merkezine çok yakındır. {{neden: Dikdörtgen atalet momentini basınç merkezi formülünde yerine koy}}

Pratik sonuç: araç dolmadan pencereyi açmak ya da kırmak gerekir; içerisi suyla dolduğunda iç ve dış basınç eşitlenir ve kapı açılabilir.

### Örnek 2: Eğik dikdörtgen kapak

Uzunluğu 4 m, genişliği 2 m olan dikdörtgen bir kapak yatayla 60° açı yapmaktadır; üst kenarı 2 m derinlikte ve menteşelidir.
- Üst kenarın eğik koordinatı: y_üst = 2/sin 60° ≈ 2,309 m. {{neden: Düşey derinliği eğim açısının sinüsüne böl}}
- y_C = 2,309 + 2 = 4,309 m; h_C = y_C sin 60° ≈ 3,732 m. {{neden: Üst kenar koordinatına kapak boyunun yarısını ekle ¦ Eğik koordinatı açının sinüsüyle çarpıp düşey derinliği bul}}
- F_R = 1000·9,81·3,732·8 ≈ **292,9 kN**. {{neden: Ağırlık merkezi basıncını kapak alanıyla çarp}}
- I_xx,C = 2·4³/12 ≈ 10,667 m⁴; y_P = 4,309 + 10,667/(4,309·8) ≈ **4,619 m**. {{neden: Dikdörtgen kesitin merkezsel atalet momentini yaz ¦ Basınç merkezi formülünde y_C, I_xx,C ve A'yı yerine koy}}
- Menteşeden uzaklık: 4,619 − 2,309 ≈ 2,309 m.
- Kapağı alt kenarından, kapağa dik bir kuvvetle kapalı tutmak için: F_tut·4 = 292,9·2,309 ⇒ F_tut ≈ **169,1 kN** (kapak ağırlığı ihmal).

### Örnek 3: Dairesel kapak

Bir tankın düşey duvarında çapı 1 m olan dairesel bir kapak vardır; merkezi su yüzeyinden 3 m derindedir.
- A = π·0,5² ≈ 0,785 m²; F_R = 1000·9,81·3·0,785 ≈ **23,1 kN**. {{neden: Daire alan formülünü yarıçapla uygula ¦ Ağırlık merkezi basıncını daire alanıyla çarp}}
- I_xx,C = π·0,5⁴/4 ≈ 0,0491 m⁴; y_P = 3 + 0,0491/(3·0,785) ≈ **3,021 m**. {{neden: Dairenin merkezsel atalet momentini yaz ¦ Basınç merkezi formülünde değerleri yerine koy}}

### Örnek 4: Üçgen kapak

Düşey bir duvarda, tabanı (2 m) yatay ve üstte, tepe noktası aşağıda olan, yüksekliği 3 m olan bir üçgen kapak var. Üst kenar 1 m derindedir.
- Üçgenin ağırlık merkezi tabandan h/3 = 1 m uzaklıktadır ⇒ h_C = 1 + 1 = 2 m; A = 3 m². {{neden:  ¦ Üst derinliğe ağırlık merkezi uzaklığını ekle ¦ Üçgenin taban ve yüksekliğinin çarpımını ikiye böl}}
- F_R = 1000·9,81·2·3 = **58,86 kN**. {{neden: Ağırlık merkezi basıncını üçgen alanıyla çarp}}
- I_xx,C = 2·3³/36 = 1,5 m⁴; y_P = 2 + 1,5/(2·3) = **2,25 m**. {{neden: Üçgenin merkezsel atalet momentini yaz ¦ Basınç merkezi formülünde değerleri yerine koy}}

### Örnek 5: Ağırlık barajı

Düşey memba yüzlü bir beton barajın arkasında su derinliği 10 m'dir. Birim genişlik (1 m) için:
- F_R = ρgh²/2 = 1000·9,81·100/2 = **490,5 kN/m**. {{neden: Birim genişlikteki üçgen basınç prizmasının alanını al}}
- Etki noktası tabandan 10/3 ≈ 3,33 m yukarıdadır.
- Barajın topuğuna göre devirme momenti: 490,5·3,333 ≈ **1635 kN·m/m**.

Ağırlık barajı tasarımında bu devirme momentinin barajın kendi ağırlığından gelen düzeltici momentle karşılanması, ayrıca
yatay kuvvetin tabandaki sürtünmeyle karşılanması (kayma güvenliği) denetlenir. Taban altına sızan suyun yukarı doğru uyguladığı
**taban basıncı (kaldırma)** da hesaba katılır.

## 6. Kendiliğinden açılan kapaklar

Bazı kapaklar su belirli bir seviyeyi aştığında kendiliğinden açılacak biçimde tasarlanır. Örneğin düşey bir kapak, ağırlık
merkezinin biraz altından bir mil üzerinde dönebiliyor olsun. Su seviyesi düşükken basınç merkezi milin altındadır ve kapak
dayanağa bastırılır. Su yükseldikçe basınç merkezi ağırlık merkezine yaklaşır (yukarı çıkar). Basınç merkezi milin üzerine
çıktığında moment yön değiştirir ve kapak açılır.

Bu davranış doğrudan **y_P − y_C = I_xx,C/(y_C A)** ifadesinden gelir: y_C büyüdükçe fark küçülür. Bu nedenle sınavlarda
"Kapağın açılacağı su yüksekliğini bulunuz" sorusu, y_P'nin mil konumuna eşitlenmesiyle çözülür.

### Örnek 6: Kritik su derinliğinin hesabı

Yüksekliği a = 1,2 m olan düşey dikdörtgen bir kapağın alt kenarı kanal tabanındadır; kapak, alt kenarın d = 0,45 m yukarısındaki
yatay bir mil etrafında dönebilmektedir. Tabandan ölçülen su derinliği H olsun (H ≥ a).

1. Ağırlık merkezinin derinliği: h_C = H − a/2.
2. Düşey dikdörtgende I_xx,C/(y_C A) = (b a³/12)/(h_C·b a) = a²/(12 h_C); dolayısıyla y_P = h_C + a²/(12 h_C). {{neden: Atalet momenti ve alanı yerine koyup sadeleştir ¦ Sadeleşen terimi basınç merkezi formülüne yerleştir}}
3. Milin derinliği H − d'dir. Açılma koşulu y_P = H − d: a²/(12 h_C) = a/2 − d.
4. h_C = a²/(12(a/2 − d)) = 1,44/(12·0,15) = 0,8 m ⇒ **H = 0,8 + 0,6 = 1,4 m**. {{neden: Kritik koşuldan h_C'yi çekip verilenleri yerine koy ¦ Ağırlık merkezi derinliğine kapağın yarı boyunu ekle}}

Su 1,4 m'nin altındayken basınç merkezi milin altında kalır ve kapak dayanağa bastırılır; 1,4 m aşıldığında kapak döner ve su boşalır.
Dikkat: mil ağırlık merkezinin altında olmalıdır (d < a/2); aksi hâlde basınç merkezi hiçbir zaman mile ulaşmaz.

### Örnek 7: Yarım daire biçimli kapak

Yarıçapı R = 1 m olan yarım daire biçimli düşey bir kapağın düz kenarı (çapı) su yüzeyindedir. Yarım dairenin ağırlık merkezi
çaptan 4R/(3π) ≈ 0,424 m uzaklıktadır.
- F_R = ρg·(4R/3π)·(πR²/2) = (2/3)ρgR³ = **6,54 kN**. {{neden: Yarım dairenin ağırlık merkezi basıncını alanıyla çarpıp sadeleştir}}
- Çap eksenine (O eksenine) göre atalet momenti doğrudan πR⁴/8 olduğundan y_P = I_O/(y_C A) = 3πR/16 ≈ **0,589 m**.

Bu örnek, eksen serbest yüzeyde olduğunda I_xx,O'nun doğrudan kullanılmasının paralel eksen teoremine göre daha kısa olduğunu gösterir.

### Örnek 8: Kaldırma basıncının baraj güvenliğine etkisi

Dikdörtgen kesitli bir beton blok baraj 6 m yüksekliğinde, 4 m tabanlıdır (ρ_beton = 2400 kg/m³), su derinliği 5 m'dir.
Birim genişlik için su kuvveti 122,6 kN/m, devirici moment 204,4 kN·m/m; baraj ağırlığı 565,1 kN/m, düzeltici moment 1130 kN·m/m'dir.
Devrilme güvenlik katsayısı ≈ 5,5, taban sürtünme katsayısı 0,5 ile kayma güvenlik katsayısı ≈ 2,3 olur. Tabana sızan suyun
yukarı doğru basıncı memba tarafında ρgH'den mansap tarafında sıfıra doğrusal azalıyor kabul edilirse kaldırma kuvveti
(1/2)·9810·5·4 ≈ 98,1 kN/m olur ve bu kuvvet barajın etkin ağırlığını azaltarak her iki güvenlik katsayısını da düşürür.
Bu nedenle gerçek barajlarda drenaj galerileri ve perde enjeksiyonu ile kaldırma basıncı azaltılır.

### Örnek 9: Üstten menteşeli kapağı kapalı tutan kuvvet

Yüksekliği 2 m, genişliği 1 m olan düşey dikdörtgen kapak üst kenarından menteşelidir; üst kenar su yüzeyi hizasındadır. Kapağı kapalı tutmak için alt kenara uygulanması gereken yatay kuvvet nedir?

F_R = ρgh_c A = 1000·9,81·1·2 = 19 620 N. Basınç merkezi yüzeyden 2h/3 ≈ 1,333 m derinliktedir. Menteşeye göre moment dengesi: {{neden: Düşey kapak için bileşke kuvveti ve üçgen dağılımdan etki noktasını yaz}}

F·2 = 19 620·1,333 ⇒ F ≈ **13 080 N** {{neden: Kuvvetlerin menteşeye göre momentlerini eşitle ¦ Eşitliği moment koluna bölerek F'yi çek}}

Kuvvet menteşeden en uzak noktaya uygulandığı için bileşke hidrostatik kuvvetten küçüktür.

## 7. Yüzeyin iki tarafında sıvı bulunması

Bir kapağın iki tarafında farklı seviyelerde sıvı varsa her taraf için bileşke kuvvet ve etki noktası ayrı bulunur; net kuvvet
farktır, net moment de momentlerin farkıdır. Örneğin bir kanal kapağının bir tarafında 3 m, diğer tarafında 1 m su varsa (kapak
genişliği b), net kuvvet ρgb(3² − 1²)/2 olur. Etki noktası ise iki kuvvetin moment dengesinden bulunur.

## 8. Basınçlı tanklarda yüzey basıncının etkisi

Kapalı bir tankta sıvı yüzeyine P₀,g gösterge basıncı etkiyorsa, yüzeydeki basınç sıfırdan başlamaz. Bu durumda:
- F_R = (P₀,g + ρg h_C)A. {{neden: Yüzey gösterge basıncını ağırlık merkezi hidrostatik basıncına ekleyip alanla çarp}}
- Basınç merkezi hesabında hayali serbest yüzey P₀,g/(ρg) kadar yukarıya alınır; y_C bu hayali yüzeyden ölçülür.
- Yüzey basıncı büyüdükçe dağılım daha üniform hâle gelir ve basınç merkezi ağırlık merkezine yaklaşır.

## 9. Sık yapılan hatalar

- **Eğik koordinat ile derinliği karıştırmak:** h_C derinliktir (düşey), y_C ise yüzey düzlemi boyunca serbest yüzeyden ölçülen uzaklıktır. Basınç merkezi formülünde y değerleri kullanılır.
- **I_xx,C yerine I_xx,O kullanmak:** Formüldeki atalet momenti ağırlık merkezinden geçen eksene göredir.
- **Atmosfer basıncını bir tarafta eklemek:** Kapağın her iki yüzüne de atmosfer etkiyorsa P_atm hesaba katılmaz.
- **Üçgende ağırlık merkezini yanlış yerleştirmek:** Ağırlık merkezi tabandan h/3, tepeden 2h/3 uzaklıktadır.

## Özet

- Düzlem yüzeye etkiyen bileşke kuvvet F_R = P_C·A = (P₀ + ρg h_C)A; açık kapta F_R = ρg h_C A. {{neden: -}}
- Basınç merkezi y_P = y_C + I_xx,C/(y_C A); daima ağırlık merkezinin altındadır ve derinlik arttıkça ona yaklaşır.
- Dikdörtgen yüzeylerde basınç prizması: kuvvet = prizma hacmi, etki çizgisi prizmanın ağırlık merkezinden geçer. Yüzeye kadar uzanan düşey duvarda F = ρgbh²/2, tabandan h/3.
- Kapak problemlerinde menteşe veya dayanak noktasına göre moment dengesi kurulur.
- Basınçlı tankta yüzey basıncı eşdeğer sıvı yüksekliğine çevrilerek hayali serbest yüzey kullanılır.

## Sınavda nasıl çıkar?

- Düşey ve eğik dikdörtgen kapaklarda kuvvet, basınç merkezi ve tutma kuvveti.
- Dairesel ve üçgen kapaklar.
- Kendiliğinden açılan kapakta kritik su yüksekliği.
- Barajda yatay kuvvet ve devirme momenti.
- İki tarafında sıvı bulunan kapaklar ve basınçlı tank yüzeyleri.
