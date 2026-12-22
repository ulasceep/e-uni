# Rijit Cisim Dengesi (Düzlemde)

Şimdiye kadar öğrendiğimiz her şey bu haftada birleşiyor: kuvvet vektörleri, serbest cisim diyagramı, moment ve eşdeğer sistemler. Bir kirişin mesnet tepkilerini, bir vinç kolunu tutan halatın kuvvetini ya da bir kapı menteşesine gelen yükü bulmak, mühendislik tasarımının ilk adımıdır; çünkü elemanların boyutları ancak bu kuvvetler bilindikten sonra seçilebilir. Bu hafta düzlemde (iki boyutta) rijit cisimlerin dengesini inceliyoruz.

## 1. Rijit cisim için denge koşulları

Bir rijit cismin dengede olması için yalnızca ötelenmemesi değil, **dönmemesi** de gerekir. Bu nedenle iki vektör koşulu birlikte sağlanmalıdır:

**ΣF = 0** ve **ΣM_O = 0** {{neden: Rijit cisim dengesi için kuvvet ve moment toplamları sıfırdır}}

Burada O herhangi bir noktadır. Geçen hafta gördüğümüz gibi her kuvvet sistemi bir noktada F_R ve (M_R)_O'ya indirgenebilir; denge, bu ikisinin de sıfır olması demektir.

Düzlemde (kuvvetler xy düzleminde) bu koşullar üç skaler denkleme iner:

**ΣF_x = 0, ΣF_y = 0, ΣM_O = 0** {{neden: Düzlemsel rijit cisim için üç skaler denge denklemi}}

Yani düzlemde tek bir rijit cisim için **en fazla üç bilinmeyen** bulunabilir.

### Alternatif denklem takımları

Üç denklem farklı biçimlerde de seçilebilir:

- **ΣF_x = 0, ΣM_A = 0, ΣM_B = 0**: A ve B'yi birleştiren doğru x eksenine dik olmamalıdır.
- **ΣM_A = 0, ΣM_B = 0, ΣM_C = 0**: A, B ve C aynı doğru üzerinde olmamalıdır.

Moment denklemlerini, **bilinmeyenlerin çoğunun geçtiği noktalara** göre yazmak, her denklemde tek bilinmeyen bırakarak çözümü büyük ölçüde hızlandırır.

## 2. Düzlemde mesnet tipleri

Mesnet (destek), cismin belirli bir yönde ötelenmesini veya dönmesini engeller; engellediği her hareket için bir tepki oluşturur. Kural basittir: **bir mesnet bir yöndeki ötelemeyi engelliyorsa o yönde bir tepki kuvveti, dönmeyi engelliyorsa bir tepki momenti oluşturur.**

| Mesnet | Engellenen | Tepkiler | Bilinmeyen sayısı |
|---|---|---|---|
| Kablo, ip | Kablo doğrultusunda uzaklaşma | Kablo boyunca çekme kuvveti | 1 |
| Ağırlıksız bağlantı çubuğu (iki kuvvet elemanı) | Çubuk doğrultusunda hareket | Çubuk doğrultusunda kuvvet (çekme veya basınç) | 1 |
| Kayıcı (hareketli) mesnet, silindir, düzgün yüzey | Yüzeye dik hareket | Yüzeye dik kuvvet | 1 |
| Kılavuz içinde kayan pim veya bilezik | Kılavuza dik hareket | Kılavuza dik kuvvet | 1 |
| Sabit mafsal (pim) | Her yönde öteleme | F_x ve F_y (veya F ve açısı) | 2 |
| Pürüzlü yüzey | Dik ve teğet hareket | Normal ve sürtünme kuvveti | 2 |
| Ankastre (gömme) mesnet | Öteleme ve dönme | F_x, F_y ve M | 3 |

Eğik bir yüzeyde duran kayıcı mesnedin tepkisi **eğik yüzeye diktir**; düşey değildir. Bu, sınavlarda sık yapılan bir hatadır.

## 3. Rijit cisim için serbest cisim diyagramı

1. Cismi mesnetlerinden ve diğer cisimlerden **ayırın**.
2. Bütün bilinen yükleri (tekil kuvvetler, yayılı yükler, çiftler, ağırlık) gösterin. Ağırlık ağırlık merkezinden etkir.
3. Her mesnedin yerine **tablodaki tepkileri** koyun. Yönü bilinmeyen tepkileri varsayılan yönle çizin.
4. Boyutları ve açıları yazın.
5. Bilinmeyen sayısını sayın: düzlemde üçten fazlaysa ya statikçe belirsiz bir sistem vardır ya da cismi parçalara ayırmanız gerekir (9. hafta).

> 💡 İç kuvvetler (cismin parçaları arasındaki kuvvetler) SCD'de gösterilmez. Yayılı yükler SCD'de olduğu gibi çizilebilir; denklemlere ise eşdeğer tekil kuvvet olarak (alan ve alan merkezi) girer.

## 4. Çözümlü örnekler

### Çözümlü örnek 1: basit kiriş

6 m uzunluğundaki AB kirişi A'da (x = 0) sabit mafsal, B'de (x = 6 m) kayıcı mesnetle taşınmaktadır. Kirişe x = 2 m'de 12 kN düşey aşağı tekil yük ve x = 3 m ile x = 6 m arasında 3 kN/m düzgün yayılı yük etkimektedir. Mesnet tepkilerini bulunuz.

**SCD**: A'da A_x, A_y; B'de B_y. Yayılı yükün eşdeğeri 3·3 = 9 kN, x = 4,5 m'de.

- ΣF_x = 0: **A_x = 0** {{neden: Başka yatay dış yük olmadığından A_x tepkisi sıfırdır}}
- ΣM_A = 0: B_y·6 − 12·2 − 9·4,5 = 0 ⇒ B_y = (24 + 40,5)/6 = **10,75 kN** {{neden: A noktasına göre moment toplamını sıfıra eşitle ¦ Moment denkleminden B_y mesnet tepkisini yalnız bırak}}
- ΣF_y = 0: A_y + 10,75 − 12 − 9 = 0 ⇒ **A_y = 10,25 kN** {{neden: Bulunan B_y ile düşey kuvvetler toplamını sıfıra eşitle ¦ Düşey denge denkleminden A_y tepkisini yalnız bırak}}

**Sağlama** (ΣM_B = 0): −A_y·6 + 12·4 + 9·1,5 = −61,5 + 48 + 13,5 = 0 ✓. {{neden: B noktasına göre moment alıp sonucun sıfır olduğunu doğrula}}

### Çözümlü örnek 2: konsol kiriş

4 m uzunluğundaki bir konsol kiriş A'da ankastredir. Kirişin tamamına 2 kN/m düzgün yayılı yük, serbest ucuna 5 kN düşey aşağı yük ve 6 kN·m'lik saat yönünde bir çift etkimektedir. Ankastre mesnet tepkilerini bulunuz.

**Çözüm**: Yayılı yük 8 kN, x = 2 m'de.

- ΣF_x = 0: A_x = 0 {{neden: Yatay dış yük olmadığından ankastre yatay tepkisi sıfırdır}}
- ΣF_y = 0: A_y = 8 + 5 = **13 kN** {{neden: Düşey kuvvet dengesinden A_y tepkisini aşağı yüklere eşitle}}
- ΣM_A = 0: M_A − 8·2 − 5·4 − 6 = 0 ⇒ **M_A = 42 kN·m** (saat yönünün tersine) {{neden: Ankastre A noktasına göre moment toplamını sıfıra eşitle ¦ Moment denkleminden M_A ankastre momentini yalnız bırak}}

Çiftin kiriş üzerindeki yeri önemsizdir (serbest vektör); ama işareti önemlidir.

### Çözümlü örnek 3: eğik kayıcı mesnet

5 m uzunluğundaki yatay AB kirişi A'da sabit mafsalla, B'de 30° eğimli bir yüzeyde duran kayıcı mesnetle taşınmaktadır. B'deki tepki, yüzeye dik olduğundan düşeyle 30° açı yapar ve sola yatıktır: B = B(−sin 30° i + cos 30° j). Kirişe x = 3 m'de, yatayla 60° açı yapan ve sol aşağıya yönelen 10 kN'luk bir kuvvet etkimektedir. Tepkileri bulunuz.

**Çözüm**: Yük: F = 10(cos 240° i + sin 240° j) = (−5 i − 8,660 j) kN. {{neden: Eğik yükü açısının kosinüs ve sinüsüyle dik bileşenlerine ayır}}

- ΣM_A = 0: B cos 30°·5 − 8,660·3 = 0 ⇒ B = 25,98/4,330 = **6,0 kN** {{neden: A noktasına göre moment toplamını sıfıra eşitle ¦ Moment denkleminden B mesnet tepkisini yalnız bırak}}
- ΣF_x = 0: A_x − 6,0 sin 30° − 5 = 0 ⇒ **A_x = 8,0 kN** {{neden: Bulunan B ile yatay kuvvetler toplamını sıfıra eşitle ¦ Yatay denge denkleminden A_x tepkisini yalnız bırak}}
- ΣF_y = 0: A_y + 6,0 cos 30° − 8,660 = 0 ⇒ **A_y = 3,46 kN** {{neden: Bulunan B ile düşey kuvvetler toplamını sıfıra eşitle ¦ Düşey denge denkleminden A_y tepkisini yalnız bırak}}

### Çözümlü örnek 4: kabloyla tutulan kol

4 m uzunluğundaki yatay AB kolu, A'da duvara mafsallıdır ve B ucu, A'nın 3 m yukarısındaki C noktasına bir kabloyla bağlıdır. B'ye 2 kN yük asılıdır; kolun ağırlığı 0,5 kN'dur ve ortasından etkir. Kablo kuvvetini ve A'daki tepkiyi bulunuz.

**Çözüm**: Kablo B'den C'ye: (−4, 3)/5 ⇒ T(−0,8 i + 0,6 j).

- ΣM_A = 0: 0,6T·4 − 2·4 − 0,5·2 = 0 ⇒ 2,4T = 9 ⇒ **T = 3,75 kN** {{neden: A noktasına göre moment toplamını sıfıra eşitle ¦ Çarpımları düzenleyip bilinen terimleri karşı tarafa geçir ¦ Katsayıya bölerek T kablo gerilmesini yalnız bırak}}
- ΣF_x = 0: A_x − 0,8·3,75 = 0 ⇒ **A_x = 3,0 kN** (duvardan dışarı doğru, kola basınç) {{neden: Bulunan T ile yatay kuvvetler toplamını sıfıra eşitle ¦ Yatay denklemden A_x tepkisini yalnız bırak}}
- ΣF_y = 0: A_y + 0,6·3,75 − 2,5 = 0 ⇒ **A_y = 0,25 kN** {{neden: Bulunan T ile düşey kuvvetler toplamını sıfıra eşitle ¦ Düşey denklemden A_y tepkisini yalnız bırak}}

Kablonun yatay bileşeni kolu duvara doğru bastırır; bu nedenle mafsal tepkisinin yatay bileşeni büyüktür.

## 5. İki kuvvet ve üç kuvvet elemanları

Bazı elemanlar, denge koşullarının özel bir sonucu sayesinde çok kolay çözülür.

### İki kuvvet elemanı

Yalnızca **iki noktadan** kuvvet alan (ve ağırlığı ihmal edilen) bir eleman dengede ise bu iki kuvvet **eşit büyüklükte, zıt yönlü ve iki noktayı birleştiren doğru üzerindedir**. Kanıt: kuvvetlerin bileşkesi sıfır olmalı (eşit ve zıt), birine göre moment sıfır olmalı (diğeri o noktadan geçmeli).

Sonuç: Her iki ucundan mafsallı, arada yük almayan ağırlıksız bir çubuk, kuvveti **yalnızca kendi ekseni boyunca** iletir. Böylece iki bilinmeyen (F_x, F_y) yerine tek bilinmeyen (F) kalır. Kafes sistemlerin (8. hafta) bütün elemanları iki kuvvet elemanıdır.

### Çözümlü örnek 5: dikmeyle desteklenen kiriş

3 m uzunluğundaki yatay AB kirişi A'da duvara mafsallıdır. B ucu, duvardaki bir C noktasından gelen ve kirişle 60° açı yapan ağırlıksız bir BC dikmesiyle desteklenmektedir (C, A'nın altındadır). Kirişin ortasına 6 kN yük etkimektedir. Dikme kuvvetini ve A tepkisini bulunuz.

**Çözüm**: BC iki kuvvet elemanıdır; kirişe C'den B'ye doğru (basınç varsayımıyla) etki eder: yön (cos 60°, sin 60°) = (0,5; 0,866).

- ΣM_A = 0: 0,866·F_BC·3 − 6·1,5 = 0 ⇒ **F_BC = 3,46 kN** (basınç) {{neden: A noktasına göre moment toplamını sıfıra eşitle ¦ Moment denkleminden F_BC dikme kuvvetini yalnız bırak}}
- ΣF_x = 0: A_x + 0,5·3,46 = 0 ⇒ **A_x = −1,73 kN** (yani 1,73 kN sola) {{neden: Bulunan F_BC ile yatay kuvvetler toplamını sıfıra eşitle ¦ Yatay denklemden A_x tepkisini yalnız bırak}}
- ΣF_y = 0: A_y + 3,0 − 6 = 0 ⇒ **A_y = 3,0 kN** {{neden: F_BC düşey bileşeniyle düşey kuvvetler toplamını sıfıra eşitle ¦ Düşey denklemden A_y tepkisini yalnız bırak}}

### Üç kuvvet elemanı

Yalnızca **üç kuvvetin** etkisindeki bir eleman dengede ise bu kuvvetler ya **paraleldir** ya da **tek bir noktada kesişir (ortak noktalıdır)**. Nedeni: iki kuvvetin kesişme noktasına göre moment alınırsa üçüncü kuvvetin momenti de sıfır olmalıdır; bu ancak üçüncü kuvvet o noktadan geçerse mümkündür.

Bu özellik, bilinmeyen bir mafsal tepkisinin **doğrultusunu** grafik olarak bulmayı sağlar. Örnek 4'te kolun ağırlığı ihmal edilirse kol üç kuvvetlidir (B'deki yük, kablo, A tepkisi): A tepkisi, kablo doğrultusu ile B'den geçen düşey doğrunun kesiştiği noktadan geçmek zorundadır.

### Çözümlü örnek 6: merdiven

6,5 m uzunluğundaki bir merdivenin alt ucu A düzgün (sürtünmesiz) zemin üzerinde, üst ucu B düzgün düşey duvara dayalıdır. A ucu duvardan 2,5 m uzaktadır (B, zeminden 6 m yüksektir). Alt uç, duvara doğru çeken yatay bir iple kaymaya karşı tutulmaktadır. Merdivenin ağırlığı 250 N (ortasında), üzerindeki kişinin ağırlığı 750 N'dur ve kişi merdiven boyunca alttan 2/3 uzaklıktadır. Duvar tepkisini, zemin tepkisini ve ipteki kuvveti bulunuz.

**Çözüm**: A'yı orijin alalım; duvar x = −2,5 m'dedir. Merdivenin ağırlık merkezi (−1,25; 3), kişi (−1,667; 4) m'dedir. Bilinmeyenler: duvar tepkisi N_B (yatay, duvardan dışarı, +x), zemin tepkisi N_A (düşey), ip kuvveti T (yatay, −x).

- ΣM_A = 0: −6N_B + 250·1,25 + 750·1,667 = 0 ⇒ 6N_B = 312,5 + 1250 ⇒ **N_B = 260,4 N** {{neden: A noktasına göre moment toplamını sıfıra eşitle ¦ Çarpımları düzenleyip N_B terimini karşı tarafa geçir ¦ Katsayıya bölerek N_B duvar tepkisini yalnız bırak}}
- ΣF_y = 0: **N_A = 250 + 750 = 1000 N** {{neden: Düşey kuvvet dengesinden N_A tepki kuvvetini çek}}
- ΣF_x = 0: N_B − T = 0 ⇒ **T = 260,4 N** {{neden: Yatay kuvvetlerin toplamını sıfıra eşitle ¦ Önceden bulunan N_B değerini yerine koyup T gerilmesini çek}}

Kişi yukarı çıktıkça ağırlığının A'ya göre kolu büyür; duvar tepkisi ve dolayısıyla ip kuvveti artar. Sürtünmeli zeminde ip yerine sürtünme kuvveti bu görevi üstlenir (12. hafta).

### Çözümlü örnek 7: devrilme ve en büyük yük

Bir mobil vincin ön tekerlekleri A'da (x = 0), arka tekerlekleri B'de (x = −3 m) bulunmaktadır. Vincin ağırlığı 40 kN olup x = −1,5 m'den, karşı ağırlık 10 kN olup x = −4 m'den etkimektedir. Bom ucundaki yük x = +5 m'dedir. Vinç devrilmeden kaldırılabilecek en büyük yükü bulunuz.

**Çözüm**: Devrilme ön tekerlekler (A) etrafında olur. Devrilmenin eşiğinde arka tekerlekler yerden kalkar: **B_y = 0**. A'ya göre moment:

P·5 − 40·1,5 − 10·4 = 0 ⇒ **P_max = 20 kN**. {{neden: Devrilme noktasına göre moment toplamını sıfıra eşitle ¦ Moment denkleminden en büyük P_max yükünü çek}}

Bu durumda A tepkisi 40 + 10 + 20 = 70 kN olur. Yük yokken geriye devrilme de kontrol edilmelidir: B'ye göre vincin ağırlığı 40·1,5 = 60 kN·m öne, karşı ağırlık 10·1 = 10 kN·m geriye döndürür; A tepkisi pozitif kalır, geriye devrilme olmaz.

> 💡 Devrilme sorularında mantık her zaman aynıdır: devrilme hangi nokta etrafında olacaksa, diğer mesnedin tepkisi sıfır alınır ve o noktaya göre moment yazılır.

## 6. Statikçe belirlilik ve uygun mesnetlenme

- **Statikçe belirli**: bilinmeyen sayısı = bağımsız denge denklemi sayısı (düzlemde 3) ve mesnetler uygun yerleştirilmiş. Tüm tepkiler statikle bulunur.
- **Statikçe belirsiz (hiperstatik)**: bilinmeyen sayısı > 3. Fazla (redundant) mesnetler vardır; çözüm için malzemenin şekil değiştirmesini hesaba katan ek denklemler gerekir (mukavemet dersinde).
- **Kısmen bağlı (labil)**: bilinmeyen sayısı < 3; cisim bazı yüklerde hareket eder.
- **Uygun olmayan mesnetlenme**: bilinmeyen sayısı 3 olsa bile, tepkilerin hepsi **paralelse** (örneğin üç düşey kayıcı mesnet) ya da hepsi **tek bir noktadan geçiyorsa** cisim dengede kalamaz. Paralel tepkiler yatay yükü, ortak noktalı tepkiler o nokta etrafındaki momenti karşılayamaz.

Örnek: İki ucu kayıcı mesnetli (iki düşey tepki) bir kirişe eğik bir yük uygulanırsa yükün yatay bileşenini karşılayacak tepki yoktur; kiriş kayar.

## 7. Çözüm stratejisi

1. SCD çizin; bilinmeyenleri sayın.
2. İki bilinmeyenin kesiştiği bir noktaya göre **moment denklemiyle** başlayın; tek bilinmeyen kalır.
3. Kuvvet denklemleriyle kalanları bulun.
4. Kullanmadığınız bir denklemle (örneğin başka bir noktaya göre moment) sağlama yapın.
5. Negatif çıkan sonuç, varsayılan yönün tersini gösterir; ancak kayıcı mesnet ya da kablo için negatif sonuç, mesnedin o yükü taşıyamayacağı (kalkma, gevşeme) anlamına gelir.

## 8. Sık yapılan hatalar

- Eğik kayıcı mesnedin tepkisini düşey almak.
- Ankastre mesnette tepki momentini unutmak.
- Yayılı yükü, eşdeğer kuvvetin konumunu almadan momente sokmak.
- Çifti moment denkleminde kola çarpmak (çift zaten bir momenttir).
- İki kuvvet elemanında iki bilinmeyen kullanmak.

## Özet

- Rijit cisim dengesi: ΣF = 0 ve ΣM_O = 0; düzlemde 3 skaler denklem.
- Mesnetler engelledikleri hareket kadar tepki oluşturur: kayıcı 1, mafsal 2, ankastre 3.
- Moment denklemini bilinmeyenlerin kesiştiği noktaya göre yazmak çözümü hızlandırır.
- İki kuvvet elemanında kuvvetler eşit, zıt ve iki noktayı birleştiren doğru üzerindedir.
- Üç kuvvet elemanında kuvvetler paraleldir veya ortak noktalıdır.
- Statikçe belirlilik için bilinmeyen sayısı 3 olmalı ve tepkiler paralel ya da ortak noktalı olmamalıdır.

Gelecek hafta aynı ilkeleri üç boyuta taşıyacağız: altı denklem ve uzaydaki mesnet tipleri.
