# Eğri Yüzeyler, Kaldırma Kuvveti ve Kararlılık

Geçen hafta düzlem yüzeylere etkiyen hidrostatik kuvvetleri hesapladık. Gerçek yapılarda ise sıkça eğri yüzeylerle karşılaşırız:
radyal (segment) baraj kapakları, silindirik tanklar, boru ve küresel basınçlı kaplar, denizaltı gövdeleri. Bu hafta eğri
yüzeylere etkiyen kuvveti iki bileşene ayırarak hesaplamayı, ardından aynı fikirden doğan **Arşimet ilkesini** ve yüzen
cisimlerin **kararlılığını** inceliyoruz. Bir geminin neden devrilmediği, bir buzdağının ne kadarının su altında kaldığı ya da
bir sıcak hava balonunun ne kadar yük taşıyabildiği bu haftanın sorularıdır.

## 1. Eğri yüzeylere etkiyen hidrostatik kuvvet

Eğri bir yüzeyin her noktasında basınç yüzeye diktir, fakat yüzey eğri olduğu için bu kuvvetlerin yönleri noktadan noktaya değişir.
Bu nedenle doğrudan integral almak yerine kuvvet **yatay (F_H)** ve **düşey (F_V)** bileşenlerine ayrılır. En pratik yol,
eğri yüzeyin üstündeki (ya da altındaki) sıvı bloğunu serbest cisim diyagramı olarak ele almaktır.

### 1.1 Yatay bileşen

Eğri yüzey ile onun düşey düzlem üzerindeki izdüşümü arasında kalan sıvı bloğunu düşünelim. Bloğun yatay kuvvet dengesinden:

**F_H = eğri yüzeyin düşey izdüşümüne etkiyen kuvvet = ρg h_C A_izdüşüm**

Etki çizgisi, düşey izdüşüm alanının basınç merkezinden geçer. Böylece yatay bileşen problemi geçen haftaki düzlem yüzey problemine
dönüşür.

### 1.2 Düşey bileşen

Düşey dengeden:

**F_V = eğri yüzeyin üstünde, serbest yüzeye (ya da hayali uzantısına) kadar uzanan sıvı sütununun ağırlığı**

- Sıvı yüzeyin üstündeyse F_V aşağı doğrudur.
- Sıvı yüzeyin altındaysa (yüzey sıvıyı aşağıdan "kapatmıyorsa"), F_V, yüzeyin üstünde sıvı varmış gibi hesaplanan **hayali sıvı sütununun ağırlığına** eşittir ve yukarı doğrudur.
- Etki çizgisi bu sıvı hacminin ağırlık merkezinden geçer.

Yüzeyin üstünde basınçlı bir gaz varsa ya da sıvı yüzeyine P₀ etkiyorsa, F_V'ye P₀·A_yatay izdüşüm eklenir.

### 1.3 Bileşke kuvvet

**F_R = √(F_H² + F_V²)**, yatayla yaptığı açı **tan α = F_V / F_H**.

Dairesel (silindirik ya da küresel) yüzeylerde her basınç kuvveti yüzeye dik olduğundan merkezden geçer; dolayısıyla **bileşke
kuvvet de dairenin merkezinden geçer**. Bu özellik radyal kapakların menteşesinin merkeze yerleştirilmesinin nedenidir: su kuvveti
menteşe etrafında moment oluşturmaz ve kapak az kuvvetle açılır.

### Örnek 1: Çeyrek daire kapak

Yarıçapı R = 2 m, genişliği b = 3 m olan çeyrek daire biçimli bir kapak suyu tutuyor; su yüzeyi kapağın üst kenarında ve su,
kapağın üst (iç bükey) tarafındadır.
- Düşey izdüşüm: 2 m × 3 m dikdörtgen, ağırlık merkezi 1 m derinde. F_H = 9810·1·6 = **58,9 kN**.
- Kapağın üstündeki su hacmi (çeyrek daire × genişlik): (π·2²/4)·3 = 3π m³. F_V = 9810·3π ≈ **92,5 kN** (aşağı).
- F_R = √(58,86² + 92,46²) ≈ **109,6 kN**; tan α = 92,46/58,86 ⇒ α ≈ **57,5°**. Kuvvet daire merkezinden geçer. {{neden: Yatay ve düşey bileşenlerin kareleri toplamının karekökünü al ¦ Düşey bileşeni yatay bileşene bölerek eğimi bul ¦ Arktanjant alarak bileşke kuvvetin açısını bul}}

### Örnek 2: Suyu bir tarafta tutan silindir

Çapı 2 m, boyu 1 m olan bir silindir, bir tarafında silindirin tepesine kadar su olacak biçimde yatay duruyor.
Islanan yüzey yarım silindirdir.
- F_H: düşey izdüşüm 2 m × 1 m, ağırlık merkezi 1 m derinde ⇒ F_H = 9810·1·2 = **19,6 kN**. {{neden:  ¦ İzdüşüm alanını ağırlık merkezi basıncıyla çarp}}
- F_V: alt çeyrekte su yüzeyin altındadır (yukarı iter), üst çeyrekte yüzeyin üstündedir (aşağı iter). Net etki yarım dairelik hacmin ağırlığı kadar yukarı yönlü kuvvettir:
  F_V = 9810·(π·1²/2)·1 ≈ **15,4 kN** (yukarı).

## 2. Kaldırma kuvveti ve Arşimet ilkesi

Akışkana batırılmış bir cismin alt yüzüne etkiyen basınç, üst yüzüne etkiyen basınçtan büyüktür. Bu farkın bileşkesi yukarı doğru
bir kuvvettir: **kaldırma kuvveti**. Kalınlığı s olan yatay bir plaka için F_B = ρg(s + h)A − ρghA = ρg·sA = ρgV.
Herhangi bir şekil için aynı sonuç, eğri yüzey bileşenleri ya da cismin yerini aynı şekildeki bir akışkan parçasının aldığı düşüncesiyle gösterilir. {{neden: Alt ve üst yüz basınç kuvvetlerinin farkını alıp sadeleştir}}

**Arşimet ilkesi:** Akışkana batırılmış bir cisme etkiyen kaldırma kuvveti, cismin yerini değiştirdiği akışkanın ağırlığına eşittir:

**F_B = ρ_akışkan·g·V_batık** {{neden: Kaldırma kuvvetini taşırılan akışkanın ağırlığı olarak yaz}}

Kuvvet, batık hacmin ağırlık merkezinden geçer; bu noktaya **kaldırma merkezi (B)** denir.

- Kaldırma kuvveti cismin yoğunluğuna değil, **akışkanın yoğunluğuna** ve **batık hacme** bağlıdır.
- Kaldırma kuvveti derinlikten bağımsızdır (akışkan yoğunluğu sabitse).

### 2.1 Yüzen, askıda kalan ve batan cisimler

Ortalama yoğunluğu ρ_c olan ve yalnızca kendi ağırlığı ile kaldırma kuvvetinin etkidiği bir cisim için:
- ρ_c < ρ_akışkan: cisim **yüzer**; denge durumunda ağırlık = kaldırma kuvveti ⇒ **V_batık / V_toplam = ρ_c / ρ_akışkan**. {{neden:  ¦ Ağırlık ve kaldırma kuvveti eşitliğinden hacim oranını çek}}
- ρ_c = ρ_akışkan: cisim **askıda** kalır (nötr yüzerlik, denizaltının hedeflediği durum).
- ρ_c > ρ_akışkan: cisim **batar**.

**Örnek:** Kenarı 0,5 m olan küp biçimli bir tahta bloğun yoğunluğu 600 kg/m³'tür. Suda (1000 kg/m³) batma oranı 0,6'dır;
batma derinliği 0,6·0,5 = **0,3 m**.

**Örnek (buzdağı):** Buzun yoğunluğu 917 kg/m³, deniz suyunun yoğunluğu 1025 kg/m³ ise batık oran 917/1025 ≈ **0,895**;
buzdağının yaklaşık %89,5'i su altındadır.

### 2.2 Su içinde ağırlık ve yoğunluk ölçümü

Suya tamamen batırılmış bir cismi taşımak için gereken kuvvet (görünür ağırlık) W − F_B'dir.

**Örnek:** 1 m³ hacmindeki beton blok (ρ = 2300 kg/m³) havada 2300·9,81 ≈ **22,6 kN** ağırlığındadır. Suyun içinde görünür ağırlığı
22,56 − 9,81 ≈ **12,75 kN**'a düşer; yani vincin taşıdığı yük neredeyse yarıya iner.

**Örnek:** Bir cisim havada 50 N, suya tamamen batırıldığında 30 N çekiyor. Kaldırma kuvveti 20 N ⇒ V = 20/9810 ≈ 2,04×10⁻³ m³.
Yoğunluk ρ = W/(gV) = 50/(9,81·2,04×10⁻³) ≈ **2500 kg/m³**. Arşimet'in kronun saflığını sınadığı yöntem budur. {{neden: Havadaki ağırlıktan su içindeki ağırlığı çıkar ¦ Kaldırma kuvvetini suyun özgül ağırlığına bölerek hacmi bul ¦ Cismin kütlesini bulduğun hacme böl}}

### 2.3 Gazlarda kaldırma kuvveti

Arşimet ilkesi gazlar için de geçerlidir. 500 m³ hacimli bir helyum balonu (ρ_He ≈ 0,166 kg/m³) havada (ρ ≈ 1,2 kg/m³) net olarak
500·(1,2 − 0,166)·9,81 ≈ **5,07 kN** kaldırma kuvveti sağlar; balon zarı ve yük bu değeri aşmamalıdır.

## 3. Batık ve yüzen cisimlerin kararlılığı

Bir denge konumunun **kararlı** olması, küçük bir sapmadan sonra cismin kendiliğinden o konuma geri dönmesi demektir.
- **Kararlı:** Sapma sonrası düzeltici moment oluşur.
- **Kararsız:** Sapma büyür (devrilme).
- **Nötr:** Cisim yeni konumda da dengededir.

### 3.1 Tamamen batık cisimler

Tamamen batık bir cisimde (denizaltı, balon) kaldırma merkezi B, cisim döndüğünde cisme göre yer değiştirmez. Bu nedenle:
- Ağırlık merkezi G, B'nin **altındaysa** cisim kararlıdır (sarkaç gibi).
- G, B'nin üstündeyse kararsızdır; G ile B çakışıksa nötrdür.

### 3.2 Yüzen cisimler ve metasantr

Yüzen bir cisim yan yattığında batık hacmin şekli değişir ve kaldırma merkezi yeni batık hacmin ağırlık merkezine (B') kayar.
Yeni kaldırma kuvvetinin etki çizgisinin, cismin eski simetri eksenini kestiği noktaya **metasantr (M)** denir. Küçük açılar için
M sabit bir nokta kabul edilir.

- **G'den M'ye uzaklık GM'ye metasantr yüksekliği** denir.
- **GM > 0 (M, G'nin üstünde): kararlı.** Ağırlık ve kaldırma kuvveti düzeltici bir kuvvet çifti oluşturur.
- GM < 0: kararsız; GM = 0: nötr. {{neden: -}}

Böylece yüzen bir cisim, G kaldırma merkezinin üstünde olsa bile kararlı olabilir. Gemiler bu şekilde kararlıdır.

Metasantr yüksekliği:

**BM = I_su hattı / V_batık**  ve  **GM = BM − BG**  (G, B'nin üstündeyse BG pozitif)

I_su hattı, su hattı kesit alanının dönme eksenine göre ikinci momentidir. Dikdörtgen su hattı (boy L, genişlik B) için I = L B³/12.
Düzeltici moment küçük θ için yaklaşık **M_düz = W·GM·sin θ**'dır. {{neden: -}}

### Örnek 3: Mavna kararlılığı

Boyu 10 m, genişliği 4 m olan dikdörtgen kesitli bir mavna 1 m su çekiyor (draft); ağırlık merkezi omurgadan 1,5 m yüksekte.
- Kaldırma merkezi batık hacmin ortasında: KB = 0,5 m.
- BM = (L B³/12)/(L B T) = B²/(12T) = 16/12 ≈ **1,333 m**. {{neden: Su hattı atalet momentini batık hacme bölüp sadeleştir}}
- KM = KB + BM ≈ 1,833 m; GM = KM − KG = 1,833 − 1,5 ≈ **0,333 m > 0** ⇒ mavna kararlıdır. {{neden: Kaldırma merkezi yüksekliğine metasantr yarıçapını ekle ¦ Metasantrın tabandan yüksekliği KM'den ağırlık merkezi yüksekliği KG'yi çıkar ¦ GM pozitif olduğu için kararlılık koşulu sağlanır}}
- Mavnanın kütlesi = yerini değiştirdiği su kütlesi = 10·4·1·1000 = **40 000 kg**.

Bu örnek, geniş ve sığ gövdelerin neden kararlı olduğunu gösterir: BM ∝ B², genişlik artınca metasantr hızla yükselir.
Yükü yukarı yerleştirmek (KG'yi artırmak) ise GM'yi azaltır ve devrilme riskini büyütür.

### 3.3 Yatırma deneyi

Bir geminin metasantr yüksekliği deneyle bulunabilir: güverte üzerinde kütlesi w olan bir ağırlık enine x kadar kaydırılır ve
geminin yattığı açı θ ölçülür. Moment dengesi w·x = W·GM·tan θ ⇒ **GM = w·x/(W tan θ)** (W ve w aynı birimde). {{neden: Kaydırılan ağırlığın yatırma momentini düzeltici momente eşitle ¦ Moment denkleminden metasantr yüksekliği GM'yi çek}}

**Örnek:** 40 000 kg'lık bir tekne üzerinde 500 kg'lık yük 3 m kaydırıldığında 2° yatıyorsa GM = 500·3/(40 000·tan 2°) ≈ **1,07 m**.

### 3.4 Ekseni düşey yüzen silindir

Boyu L, çapı D olan dolu ve homojen bir silindirin bağıl yoğunluğu s olsun. Ekseni düşey olarak yüzerken draft T = sL'dir.
- KB = T/2 (batık silindirin ortası), KG = L/2 (silindirin ortası).
- Su hattı dairedir: I = πD⁴/64; V_batık = πD²T/4 ⇒ BM = D²/(16T). {{neden:  ¦ Daire kesit alanını su çekimi T ile çarp ¦ Atalet momentini batık hacme bölüp sadeleştir}}
- **GM = T/2 + D²/(16T) − L/2.** {{neden: KB ve BM toplamından ağırlık merkezi yüksekliği KG'yi çıkar}}

L = 1 m, D = 0,6 m, s = 0,6 için T = 0,6 m ve GM = 0,3 + 0,0375 − 0,5 ≈ **−0,16 m**: silindir dik duramaz, yan yatar.
GM = 0 koşulundan kararlılık için gereken en küçük çap D² = 8T(L − T) ⇒ D ≈ **1,39 m** bulunur. Bu sonuç, kütüklerin ve
uzun şamandıraların neden yatay yüzdüğünü açıklar; dik durması istenen şamandıraların altına ağırlık (safra) konarak KG düşürülür. {{neden: GM ifadesini sıfıra eşitleyip D²'yi yalnız bırak ¦ Değerleri yerine koyup karekök alarak D'yi bul}}

## 4. Ek çözümlü örnekler

### Örnek 4: İki sıvı katmanında yüzen blok

Kenarı 0,2 m, yoğunluğu 900 kg/m³ olan küp bir blok, su üzerinde duran kalın bir yağ tabakasında (SG = 0,8) yüzüyor.
Bloğun su içindeki yüksekliği x, yağ içindeki yüksekliği 0,2 − x olsun. Kaldırma kuvveti her sıvının yerini değiştirdiği hacimden
ayrı hesaplanır:

900·0,2 = 1000·x + 800·(0,2 − x) ⇒ 180 = 160 + 200x ⇒ **x = 0,1 m**. {{neden: Blok ağırlığını iki sıvının kaldırma kuvvetleri toplamına eşitle ¦ Parantezi açıp benzer terimleri topla ¦ Bilinmeyen batma derinliği x'i yalnız bırak}}

Blok yarısı suda, yarısı yağda olacak biçimde tamamen sıvıların içindedir. Yalnızca su olsaydı batma derinliği 0,18 m olurdu.

### Örnek 5: Sıcak hava balonu

Hacmi 2000 m³ olan bir balonda dış hava 290 K ve 1,2 kg/m³'tür; içerideki hava aynı basınçta 370 K'e ısıtılıyor.
Aynı basınçta ideal gaz için ρT sabittir: ρ_iç = 1,2·290/370 ≈ 0,941 kg/m³. Net kaldırma kuvveti
(1,2 − 0,941)·9,81·2000 ≈ **5,09 kN**; bu kuvvet yaklaşık 519 kg kütle taşımaya yeter. İç sıcaklık düştükçe taşınabilecek yük azalır.

### Örnek 6: Küresel tankın cıvata kuvveti

Yarıçapı R = 1 m olan küresel bir tank suyla doludur ve tepesindeki küçük bir delikle atmosfere açıktır. Tank ekvator düzleminde
flanşla birleştirilmiş iki yarım küreden oluşur. Üst yarım küreye su aşağıdan basınç uygular; düşey kuvvet, üst yarım küre ile
serbest yüzey (tankın tepesi) arasındaki hayali sıvı hacminin ağırlığına eşittir: V = πR²·R − (2/3)πR³ = πR³/3.
F = 9810·π/3 ≈ **10,3 kN** (yukarı). Flanş cıvataları bu kuvveti taşımalıdır. Alt yarım küreye ise (5/3)πR³ρg ≈ 51,4 kN
aşağı yönlü kuvvet etkir; iki kuvvetin farkı suyun ağırlığına, (4/3)πR³ρg ≈ 41,1 kN'a eşittir.

### Örnek 7: Hidrometre

Kütlesi 30 g, gövde çapı 6 mm olan bir hidrometre saf suda belirli bir işarete kadar batıyor. Bağıl yoğunluğu 1,1 olan bir sıvıda
batık hacim 30/1,1 ≈ 27,3 cm³'e düşer; fark olan 2,73 cm³ ince gövdeden çıkar ve hidrometre Δh = 2,73×10⁻⁶/(π·0,003²) ≈ **9,6 cm**
yükselir. Gövdenin ince yapılması, küçük yoğunluk farklarının büyük okuma farklarına dönüşmesini sağlar.

### Örnek 8: Buzdağının görünen kısmı

Buzun yoğunluğu 917 kg/m³, deniz suyununki 1025 kg/m³ olsun. Yüzen cisimde ağırlık kaldırma kuvvetine eşittir: ρ_buz V g = ρ_deniz V_batık g. Buna göre batık hacim oranı V_batık/V = 917/1025 ≈ **0,895**; buzdağının yalnızca yaklaşık **yüzde 10,5**'i su yüzeyinin üstündedir.

### Örnek 9: Suda beton blok kaldırma

Hacmi 0,5 m³, yoğunluğu 2400 kg/m³ olan beton blok vinçle suyun içinde yavaşça kaldırılıyor. Ağırlık W = 2400·9,81·0,5 = 11 772 N, kaldırma kuvveti F_B = 1000·9,81·0,5 = 4905 N. Halattaki kuvvet blok tamamen suyun içindeyken T = W − F_B = **6867 N**, blok sudan çıktığında ise 11 772 N olur. Ağır cisimlerin su altında daha kolay taşınabilmesinin nedeni budur.

### Örnek 10: Dubanın su çekimi

Tabanı 4 m × 2 m olan dikdörtgen prizma biçimli bir dubanın kütlesi 2000 kg'dır. Tatlı suda yüzerken batma derinliği (su çekimi) d, ağırlığın kaldırma kuvvetine eşitliğinden bulunur:

m g = ρ g (4·2·d) ⇒ d = 2000/(1000·8) = **0,25 m** {{neden: Dubanın ağırlığını batık hacmin kaldırma kuvvetine eşitle ¦ g'leri sadeleştirip su çekimi d'yi yalnız bırak}}

Dubaya 500 kg yük konulursa d = 2500/8000 ≈ **0,313 m** olur; yani her 100 kg yük su çekimini 1,25 cm artırır. Su çekimi duba yüksekliğine yaklaştıkça güverteye su gelir; tasarımda yeterli serbest borda bırakılır.

## 5. Sık yapılan hatalar

- Eğri yüzeyde F_H için yüzeyin gerçek alanını kullanmak. Doğrusu **düşey izdüşüm** alanıdır.
- F_V'de sıvı sütununun yüksekliğini serbest yüzeye kadar almamak. Sütun her zaman serbest yüzeye (ya da hayali uzantısına) kadar uzanır.
- Kaldırma kuvvetinde cismin yoğunluğunu kullanmak. Doğrusu **akışkanın** yoğunluğudur.
- Yüzen cisimde tüm hacmi batık kabul etmek. Batık hacim denge koşulundan bulunur.
- Kararlılıkta yalnızca G ile B'yi karşılaştırmak. Yüzen cisimlerde ölçüt **GM** işaretidir.

## Özet

- Eğri yüzeyde F_H = düşey izdüşüme etkiyen kuvvet; F_V = yüzey üstündeki (gerçek ya da hayali) sıvı sütununun ağırlığı.
- Dairesel yüzeylerde bileşke kuvvet merkezden geçer.
- Arşimet: F_B = ρ_akışkan g V_batık; kaldırma merkezinden etkir. Yüzen cisimde V_batık/V = ρ_c/ρ_akışkan. {{neden: -}}
- Batık cisim: G, B'nin altındaysa kararlı. Yüzen cisim: GM = BM − BG > 0 ise kararlı; BM = I/V_batık. {{neden: -}}
- Yatırma deneyi: GM = w x/(W tan θ).

## Sınavda nasıl çıkar?

- Çeyrek daire, yarım silindir ve radyal kapaklarda F_H, F_V, bileşke ve yön.
- Yüzen blok, buzdağı, hidrometre ve balon problemleri; havada ve suda tartımla yoğunluk bulma.
- Dikdörtgen kesitli mavna ve silindirik şamandıralarda metasantr yüksekliği ve kararlılık.
