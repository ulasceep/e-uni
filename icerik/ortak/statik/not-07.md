# Rijit Cisim Dengesi (Uzayda)

Geçen hafta düzlemdeki rijit cisimleri inceledik. Ancak gerçek yapıların önemli bir kısmı üç boyutludur: üç kabloyla asılmış bir levha, bilyalı mafsalla duvara bağlanıp iki kabloyla tutulan bir vinç bomu, iki yatakla taşınan bir dişli mili, menteşeli bir kapak ya da üç ayaklı bir masa. Bu hafta denge denklemlerini üç boyuta genişletiyor, uzaydaki mesnet tiplerini tanıyor ve problemleri vektörel olarak çözüyoruz. İkinci ve dördüncü haftalarda öğrendiğimiz konum vektörü, birim vektör, vektörel çarpım ve eksene göre moment araçlarının hepsi burada kullanılacak.

## 1. Denge denklemleri

Uzayda bir rijit cisim için denge koşulları yine iki vektör denklemidir:

**ΣF = 0, ΣM_O = 0**

Bunlar altı skaler denkleme karşılık gelir:

- ΣF_x = 0, ΣF_y = 0, ΣF_z = 0
- ΣM_x = 0, ΣM_y = 0, ΣM_z = 0

Dolayısıyla uzayda tek bir rijit cisim için **en fazla altı bilinmeyen** bulunabilir. Moment denklemleri yalnızca koordinat eksenlerine göre değil, **herhangi bir eksene** göre de yazılabilir; bu, çözümü kolaylaştırmanın en güçlü yoludur.

## 2. Uzayda mesnet tipleri

Düzlemdeki kural aynen geçerlidir: mesnet hangi ötelemeyi engelliyorsa o yönde kuvvet, hangi dönmeyi engelliyorsa o eksen etrafında moment tepkisi oluşturur.

| Mesnet | Tepkiler | Bilinmeyen |
|---|---|---|
| Kablo | Kablo boyunca çekme | 1 |
| Düzgün yüzey, bilye, kayıcı mesnet | Yüzeye dik kuvvet | 1 |
| Raydaki tekerlek | Raya dik iki kuvvet | 2 |
| Bilyalı (küresel) mafsal | F_x, F_y, F_z | 3 |
| Radyal yatak (tek başına, düzgün hizalı) | Mile dik iki kuvvet | 2 |
| Eksenel + radyal yatak (baskı yatağı) | Üç kuvvet | 3 |
| Menteşe (tek başına) | Üç kuvvet + mile dik iki moment | 5 |
| Ankastre mesnet | Üç kuvvet + üç moment | 6 |

**Önemli uygulama notu**: Bir mil **iki veya daha fazla** düzgün hizalanmış yatakla, bir kapak **iki veya daha fazla** menteşeyle taşınıyorsa, cismin dönmesini mesnetlerin kuvvet tepkileri birlikte engeller. Bu durumda yatak ve menteşelerdeki **moment tepkileri ihmal edilir** ve her biri yalnızca kuvvet tepkisi verir. Ayrıca genellikle yalnızca birinin eksenel (mil doğrultusunda) kuvvet taşıdığı kabul edilir; böylece sistem statikçe belirli kalır.

## 3. Serbest cisim diyagramı ve çözüm stratejisi

1. Cismi ayırın; bütün yükleri ve tablodaki mesnet tepkilerini çizin.
2. Koordinat sistemini, mesnetlerin çoğu eksenler üzerinde kalacak biçimde seçin.
3. Kablo kuvvetlerini **T·u** biçiminde yazın.
4. Bilinmeyen sayısını sayın (≤ 6 olmalı).
5. **Moment denklemini, en çok bilinmeyenin geçtiği noktaya veya eksene göre yazın.** Bir bilinmeyen kuvvet bir ekseni keserse ya da ona paralelse o eksene göre momenti sıfırdır.
6. Vektörel yazımda: ΣF = 0 ve ΣM_A = Σ(r × F) + ΣM = 0; i, j, k katsayılarını sıfıra eşitleyin.

## 4. Paralel kuvvet sistemleri: üç noktadan taşınan levhalar

Bütün kuvvetler z eksenine paralelse yalnızca üç denklem anlamlıdır: ΣF_z = 0, ΣM_x = 0, ΣM_y = 0. Diğer üçü kendiliğinden sağlanır. Bu nedenle üç düşey kablo, üç ayak ya da üç kolonla taşınan levhalar statikçe belirlidir.

Düzlemde (x, y) noktasındaki düşey F_z kuvveti için momentler: **M_x = y·F_z**, **M_y = −x·F_z**.

### Çözümlü örnek 1: üç kabloyla asılı döşeme

Yatay bir döşeme A(0, 0), B(4, 0) ve C(0, 3) m noktalarından üç düşey kabloyla asılıdır. Döşemenin ağırlığı 900 N olup (2; 1,5) m'den etkir; ayrıca (1,5; 1) m noktasında 600 N'luk bir yük vardır. Kablo kuvvetlerini bulunuz.

**Çözüm**:

- ΣM_x = 0 (x eksenine göre; A ve B bu eksen üzerinde): 3T_C − 600·1 − 900·1,5 = 0 ⇒ **T_C = 650 N**
- ΣM_y = 0 (y eksenine göre; A ve C bu eksen üzerinde): −4T_B + 600·1,5 + 900·2 = 0 ⇒ **T_B = 675 N**
- ΣF_z = 0: T_A = 1500 − 650 − 675 = **175 N**

Moment eksenlerinin akıllıca seçimi sayesinde her denklemde tek bilinmeyen kaldı.

### Çözümlü örnek 1b: üç ayaklı masa ve devrilme

Ağırlığı 300 N olan yuvarlak bir masanın ağırlık merkezi tablanın merkezindedir (orijin). Üç ayak, merkezden 0,6 m uzaklıkta 120° aralıklarla yerleşmiştir: L₁(0; 0,6), L₂(−0,520; −0,3), L₃(0,520; −0,3) m. Tablanın (0,2; 0,2) m noktasına 450 N'luk bir yük konmuştur. Ayak tepkilerini bulunuz. Ardından, (0; −0,5) m noktasına konabilecek en büyük yükü (masa devrilmeden) hesaplayınız.

**Çözüm**: L₂ ve L₃ aynı y = −0,3 m doğrusundadır; bu doğruya göre moment alınırsa yalnızca N₁ kalır:

- Bu doğru etrafında (y = −0,3 ekseni): N₁·0,9 − 300·0,3 − 450·0,5 = 0 ⇒ **N₁ = 350 N**
- y eksenine göre moment (x kolları): −0,520N₂ + 0,520N₃ − 450·0,2 = 0 ⇒ N₃ − N₂ = 173,2 N
- ΣF_z: N₂ + N₃ = 750 − 350 = 400 N

Buradan **N₂ = 113,4 N**, **N₃ = 286,6 N**.

**Devrilme**: (0; −0,5) noktası L₂L₃ doğrusunun (y = −0,3) dışında kalır. Devrilmenin eşiğinde N₁ = 0 olur. L₂L₃ doğrusuna göre moment: P·0,2 = 300·0,3 ⇒ **P_max = 450 N**. Üç ayaklı masalar, yük ayakları birleştiren üçgenin dışına çıktığında devrilme riski taşır; dört ayaklı masalar ise statikçe belirsizdir (dört bilinmeyen, üç denklem) ve zemin düz değilse "topallar".

## 5. Bilyalı mafsal ve kablolarla tutulan bom

### Çözümlü örnek 2

4 m uzunluğundaki yatay AB bomu A(0, 0, 0)'da bilyalı mafsalla duvara bağlıdır ve x ekseni boyunca B(4, 0, 0)'a uzanır. B ucu iki kabloyla duvardaki C(0, −2, 3) m ve D(0, 2, 3) m noktalarına bağlıdır. B'ye 2 kN yük asılıdır; bomun ağırlığı 0,4 kN olup ortasından etkir. Kablo kuvvetlerini ve mafsal tepkilerini bulunuz.

**Çözüm**: r_BC = (−4, −2, 3), r_BD = (−4, 2, 3); ikisinin uzunluğu √29 = 5,385 m.
u_BC = (−0,7428; −0,3714; 0,5571), u_BD = (−0,7428; 0,3714; 0,5571).

Bilinmeyenler: A_x, A_y, A_z, T_C, T_D (5 tane). Dikkat: bütün kuvvetler bomun ekseni olan x eksenini kestiğinden ΣM_x = 0 kendiliğinden sağlanır; bom kendi ekseni etrafında serbestçe dönebilir ama yükler bu dönmeyi zorlamaz.

- ΣM_z = 0 (A'ya göre): yalnızca kabloların y bileşenleri katkı verir: 4·(−0,3714T_C + 0,3714T_D) = 0 ⇒ **T_C = T_D = T** (simetri)
- ΣM_y = 0 (A'ya göre): z yönündeki kuvvetlerin x kolları: −4·(0,5571·2T) + 4·2 + 2·0,4 = 0 ⇒ 4,457T = 8,8 ⇒ **T = 1,975 kN**

(İşaret: (x, 0, 0) × (0, 0, F_z) = (0, −xF_z, 0) olduğundan M_y = −x·F_z.)

- ΣF_x = 0: A_x − 2·0,7428·1,975 = 0 ⇒ **A_x = 2,93 kN**
- ΣF_y = 0: A_y = **0**
- ΣF_z = 0: A_z + 2·0,5571·1,975 − 2,4 = 0 ⇒ **A_z = 0,20 kN**

Kabloların yatay bileşenleri bomu duvara doğru bastırır; mafsal büyük bir eksenel tepki taşır.

## 6. Yataklarla taşınan miller

### Çözümlü örnek 3: dişli ve kasnaklı mil

x ekseni boyunca uzanan bir mil, A (x = 0) ve B (x = 0,8 m) noktalarında iki yatakla taşınmaktadır. A yatağı eksenel kuvvet de taşır (A_x, A_y, A_z), B yalnızca radyaldir (B_y, B_z). Mil üzerinde:

- x = 0,3 m'de yarıçapı 0,1 m olan bir dişli; dişliye (0,3; 0,1; 0) m noktasında düşey aşağı bir P kuvveti etkir.
- x = 1,0 m'de yarıçapı 0,15 m olan bir kasnak; kayış kolları −y yönünde, üst kol (z = +0,15 m) T₁ = 500 N, alt kol (z = −0,15 m) T₂ = 200 N.

Mil dengedeyken P'yi ve yatak tepkilerini bulunuz.

**Çözüm**: Önce mil ekseni (x) etrafındaki moment, yatak tepkilerinin hiçbiri bu momente katkı vermediği için doğrudan P'yi verir:

ΣM_x = 0: M_x = yF_z − zF_y.
- P: 0,1·(−P) = −0,1P
- T₁: −0,15·(−500) = +75
- T₂: −(−0,15)·(−200) = −30

−0,1P + 75 − 30 = 0 ⇒ **P = 450 N**.

Sonra A'ya göre diğer eksenlerde momentler:

- ΣM_y = 0 (M_y = zF_x − xF_z): B_z ve P'nin katkısı: −0,8B_z − 0,3·(−450) = 0 ⇒ **B_z = 168,75 N**
- ΣM_z = 0 (M_z = xF_y − yF_x): 0,8B_y + 1,0·(−500) + 1,0·(−200) = 0 ⇒ **B_y = 875 N**
- ΣF_y = 0: A_y + 875 − 700 = 0 ⇒ **A_y = −175 N**
- ΣF_z = 0: A_z + 168,75 − 450 = 0 ⇒ **A_z = 281,25 N**
- ΣF_x = 0: **A_x = 0**

Kasnak yatakların dışında (konsolda) olduğu için B yatağı kayış kuvvetlerinden daha büyük bir tepki taşır ve A'da ters yönde tepki oluşur.

## 7. Menteşeli kapaklar ve eksene göre moment

### Çözümlü örnek 4

2 m × 1,5 m boyutlarında, 400 N ağırlığındaki yatay dikdörtgen bir kapak (xy düzleminde) x ekseni boyunca A(0,2; 0; 0) ve B(1,8; 0; 0) m'deki iki menteşeyle taşınır. A menteşesi eksenel kuvvet de taşır; B yalnızca B_y ve B_z verir. Kapağın C(2; 1,5; 0) köşesi, D(1; 0; 2) m noktasına bir kabloyla bağlıdır. Kablo kuvvetini ve menteşe tepkilerini bulunuz.

**Çözüm**: r_CD = (−1; −1,5; 2), uzunluk √7,25 = 2,693 m; u = (−0,3714; −0,5571; 0,7428).

**x eksenine (menteşe eksenine) göre moment**: menteşe tepkilerinin tümü bu ekseni kestiği için denklemde yer almaz.
- Kablo: M_x = yF_z − zF_y = 1,5·0,7428T = 1,1142T
- Ağırlık (1; 0,75; 0)'da: 0,75·(−400) = −300

1,1142T = 300 ⇒ **T = 269,3 N**. Kablo kuvveti: (−100; −150; 200) N.

Kalan denklemler (A'ya göre momentler ve kuvvetler):

- ΣF_x: A_x − 100 = 0 ⇒ **A_x = 100 N**
- ΣM_z (A'ya göre) ve ΣM_y (A'ya göre) birlikte çözülürse **B_y = 75 N**, **B_z = −25 N** (yani 25 N aşağı)
- ΣF_y: A_y + 75 − 150 = 0 ⇒ **A_y = 75 N**
- ΣF_z: A_z − 25 + 200 − 400 = 0 ⇒ **A_z = 225 N**

Ayrıntı (B_z için): A'ya göre M_y = zF_x − (x − 0,2)F_z toplamı: kablo C'de: −(1,8)(200) = −360; ağırlık: −(0,8)(−400) = +320; B_z: −(1,6)B_z. −360 + 320 − 1,6B_z = 0 ⇒ B_z = −25 N.

> 💡 Menteşe, mil ya da iki mafsal noktası gibi bir **eksen** bulunduğunda, önce o eksene göre moment yazın: çoğu zaman tek bilinmeyenli bir denklem elde edersiniz.

## 8. Ankastre mesnetli uzay elemanları

Bir direk, tabela ya da konsol boru zemine ankastre ise tepkiler üç kuvvet ve üç momenttir. Bu durumda doğrudan ΣF = 0 ve ΣM_A = 0 vektör denklemleri yazılır:

**R_A = −ΣF**, **M_A = −Σ(r × F) − ΣM**

Örnek: z ekseni boyunca 6 m yükseklikteki bir direğin tepesine F = 500 i N etkiyor; direğin 4 m yüksekliğindeki noktasından zemindeki (0, −3, 0) m noktasına gerilmiş kablo 1000 N kuvvet taşıyor: T = 1000·(0, −3, −4)/5 = (0, −600, −800) N. Momentler: (0, 0, 6) × (500, 0, 0) = (0, 3000, 0); (0, 0, 4) × (0, −600, −800) = (2400, 0, 0). Tepkiler: **R_A = (−500, 600, 800) N**, **M_A = (−2400, −3000, 0) N·m**.

## 9. Statikçe belirlilik ve uygun mesnetlenme

Düzlemdeki gibi bilinmeyen sayısı tek başına yeterli değildir. Uzayda mesnetlenme uygun değilse:

- Bütün tepki doğruları **aynı eksenle kesişiyorsa**, o eksen etrafındaki moment karşılanamaz.
- Bütün tepkiler **paralelse**, onlara dik kuvvet karşılanamaz.

Örnek 2'deki bom, x ekseni etrafında dönmeye karşı tutulmamıştır (bütün tepkiler x eksenini keser); ancak yükler de x eksenini kestiği için denge mümkündür. Bomun ucuna x ekseni etrafında burulma yaratan bir yük gelseydi sistem dengede kalamazdı. Bu tür sistemlere **kısmen bağlı** denir.

## 10. Sık yapılan hatalar

- İki yatakla taşınan milde yatak momentlerini de bilinmeyen almak (iki yatak varken ihmal edilir).
- Kablo birim vektörünü cisimden kabloya doğru değil, tersine yazmak.
- M = r × F'de r'yi moment noktasından değil başka bir noktadan başlatmak.
- Eksene göre moment yazmak varken altı denklemi aynı anda çözmeye çalışmak (cebir hatası riski artar).
- Kendiliğinden sağlanan bir denklemi (örneğin ΣM_x ≡ 0) bilinmeyen bulmak için kullanmaya çalışmak.

## Özet

- Uzayda denge: ΣF = 0, ΣM = 0; altı skaler denklem, en fazla altı bilinmeyen.
- Mesnetler: kablo 1, yüzey 1, bilyalı mafsal 3, radyal yatak 2, baskı yatağı 3, ankastre 6.
- Birden çok hizalı yatak ya da menteşe varsa bunlardaki moment tepkileri ihmal edilir.
- Paralel kuvvetli sistemlerde yalnızca üç denklem (ΣF_z, ΣM_x, ΣM_y) kullanılır.
- Bilinmeyenlerin çoğunun kestiği bir eksene göre moment almak çözümü sadeleştirir.

Gelecek hafta, yalnızca iki kuvvet elemanlarından oluşan yapıları, yani **kafes sistemleri** inceleyeceğiz.
