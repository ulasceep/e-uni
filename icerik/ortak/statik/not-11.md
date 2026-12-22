# Kirişlerde İç Kuvvetler: Kesme Kuvveti ve Eğilme Momenti

Önceki haftalarda yapıların dış tepkilerini ve elemanlar arasındaki mafsal kuvvetlerini bulduk. Bir elemanın güvenle boyutlandırılabilmesi için ise elemanın **içinde** hangi kuvvetlerin oluştuğunu bilmek gerekir. Bu hafta kirişlerin herhangi bir kesitindeki iç kuvvetleri (normal kuvvet, kesme kuvveti, eğilme momenti) bulmayı, bunların kiriş boyunca değişimini gösteren diyagramları çizmeyi, yük ile kesme ve moment arasındaki diferansiyel bağıntıları ve tekil yük taşıyan kabloları öğreniyoruz.

## 1. Kiriş ve iç kuvvet kavramı

**Kiriş**, ekseni boyunca uzun olan ve yükleri çoğunlukla eksenine dik olarak taşıyan yapı elemanıdır. Mesnet türüne göre başlıca kiriş tipleri:

- **Basit mesnetli kiriş**: Bir ucu sabit mafsal, diğer ucu kayıcı mesnet.
- **Konsol kiriş**: Bir ucu ankastre (dönmesi ve yer değiştirmesi engellenmiş), diğer ucu serbest.
- **Çıkmalı (konsollu) kiriş**: Basit mesnetli kirişin bir veya iki ucu mesnetin ötesine uzanır.

Bu üç kiriş de **statikçe belirlidir**: tepkiler yalnızca denge denklemleriyle bulunur.

Kirişi hayalî bir kesitle ikiye ayırdığımızı düşünelim. Her iki parça da dengede olmalıdır. Bu nedenle kesit yüzünde, bir parçanın diğerine uyguladığı iç kuvvetler ortaya çıkar. Düzlemde bunlar üç tanedir:

- **N (normal kuvvet)**: Kiriş eksenine paralel; çekme veya basınç.
- **V (kesme kuvveti)**: Kiriş eksenine dik; kesiti kaydırmaya çalışır.
- **M (eğilme momenti)**: Kesit düzlemine dik eksen etrafında; kirişi büker.

Sol parçanın sağ yüzündeki iç kuvvetler ile sağ parçanın sol yüzündeki iç kuvvetler eşit büyüklükte ve zıt yönlüdür (etki-tepki).

## 2. İşaret kuralı

İç kuvvetlerin işareti, koordinat eksenine değil, **elemanın deformasyonuna** göre tanımlanır. Bu derste kullanılan yaygın kural şöyledir:

- **N pozitif**: Çekme (kesit yüzünden dışarı doğru).
- **V pozitif**: Kesme kuvveti, ayırdığı küçük kiriş parçasını **saat yönünde** döndürmeye çalışır. Sol parçanın sağ yüzünde V aşağı doğru, sağ parçanın sol yüzünde yukarı doğrudur.
- **M pozitif**: Kirişi **çukur yukarı** (gülümser biçimde) büker; üst lifler basınç, alt lifler çekme altındadır. Sol parçanın sağ yüzünde M saatin tersi yönündedir.

Pratik bir kısayol: Kesitin solundaki parçaya bakıyorsak

```
V(x) = kesitin solundaki yukarı kuvvetlerin toplamı − aşağı kuvvetlerin toplamı
M(x) = kesitin solundaki kuvvetlerin kesite göre momentleri
       (yukarı kuvvetler pozitif moment yapar) + soldaki saat yönlü kuvvet çiftleri
```

> ⚠️ İşaret kuralını derste ve sınavda tutarlı kullanın. Farklı kitaplar farklı kurallar kullanabilir; önemli olan bir kuralı seçip sonuna kadar uygulamaktır.

## 3. Kesim yöntemi ile iç kuvvet bulma

1. Tüm kirişin SCD'sini çizip mesnet tepkilerini bulun.
2. İç kuvvetin istendiği noktadan kirişi kesin.
3. Daha az yük içeren parçayı seçin ve SCD'sini çizin. Kesit yüzünde N, V ve M'yi **pozitif yönleriyle** gösterin.
4. ΣF_x = 0, ΣF_y = 0 ve kesite göre ΣM = 0 yazarak N, V, M'yi bulun. Negatif çıkan sonuç, iç kuvvetin pozitif kabulün tersi olduğunu gösterir.

> 💡 Yayılı yük kesitle bölünürse, yalnızca seçilen parçanın üzerindeki kısım bileşkeye dönüştürülür. Bütün yayılı yükün bileşkesini kesimden önce yerine koymak yanlış sonuç verir.

### Çözümlü örnek 1: Eğik yük ve normal kuvvet

4 m açıklıklı yatay bir kiriş A'da (x = 0) sabit mafsal, B'de (x = 4 m) kayıcı mesnet ile tutulur. x = 1 m noktasına 10 kN büyüklüğünde, düşeyle 30° açı yapan ve aşağı-sağa yönelen bir kuvvet etkiyor. Kuvvetin bileşenleri: yatay 10·sin 30° = 5 kN (sağa), düşey 10·cos 30° = 8,660 kN (aşağı).

- Kayıcı mesnet yatay kuvvet taşımaz; ΣF_x ⇒ A_x = 5 kN (sola). {{neden:  ¦ Eğik yükün yatay bileşenini dengeleyecek şekilde A_x tepkisini çek}}
- ΣM_A: 4B − 8,660·1 = 0 ⇒ B = 2,165 kN; ΣF_y ⇒ A_y = 6,495 kN. {{neden: A mesnedine göre moment alarak B tepkisini içeren denklemi kur ¦ Moment denkleminden B tepkisini çekip düşey kuvvet dengesine geç ¦ Eğik yükün düşey bileşeninden B tepkisini çıkararak A_y tepkisini bul}}

x = 0,5 m'deki kesit (yükün solunda), sol parça: N − 5 = 0 ⇒ **N = 5 kN (çekme)**; V = **6,495 kN**; M = 6,495·0,5 = **3,248 kN·m**. {{neden: Sol parçada A_x tepkisiyle eksenel kuvvet dengesini yaz ¦ Denklemden N normal kuvvetini çek; artı işareti çekmeyi gösterir ¦ Sol parçada düşey kuvvet dengesinden V kesme kuvvetini A_y tepkisine eşitle ¦ Kesit noktasına göre A_y tepkisinin momentini alarak M eğilme momentini bul}}

x = 2,5 m'deki kesit (yükün sağında), sol parça: N = 5 − 5 = **0**; V = 6,495 − 8,660 = **−2,165 kN**; M = 6,495·2,5 − 8,660·1,5 = **3,248 kN·m**. Sağ parçadan sağlama: M = B·1,5 = 2,165·1,5 = 3,248 kN·m. {{neden: Yükün yatay bileşeni A_x tepkisini dengelediğinden eksenel kuvvet sıfırlanır ¦ Sol parçadaki A_y tepkisinden eğik yükün düşey bileşenini çıkararak V kesmesini bul ¦ Kesit noktasına göre A_y ve yük düşey bileşeninin momentlerini topla ¦ Sağ parçada yalnızca B tepkisinin kesite göre momentiyle M değerini doğrula}}

Bu örnek, eğik yüklerde normal kuvvetin yalnızca sabit mafsal ile yük arasındaki bölgede oluştuğunu gösterir; kayıcı mesnet tarafında N sıfırdır.

## 4. Kesme kuvveti ve eğilme momenti diyagramları

İç kuvvetlerin kiriş boyunca nasıl değiştiğini gösteren grafiklere **kesme kuvveti diyagramı (V diyagramı)** ve **eğilme momenti diyagramı (M diyagramı)** denir. Bu diyagramlar, en büyük kesme kuvvetinin ve en büyük momentin nerede ve ne büyüklükte oluştuğunu gösterir; kiriş boyutlandırması bu değerlere göre yapılır.

Diyagram çizmenin iki yolu vardır:

1. **Fonksiyon yöntemi**: Yükün değiştiği her bölge için ayrı kesim yapılır ve V(x), M(x) fonksiyonları yazılır.
2. **Alan (grafik) yöntemi**: Aşağıda göreceğimiz diferansiyel bağıntılar kullanılarak diyagramlar soldan sağa adım adım çizilir.

### Çözümlü örnek 2: Tekil yüklü basit kiriş

6 m açıklıklı basit mesnetli bir kirişte (A: x = 0, B: x = 6 m) x = 2 m'de 12 kN düşey aşağı tekil yük vardır.

- ΣM_A: 6B − 12·2 = 0 ⇒ **B = 4 kN**; ΣF_y ⇒ **A = 8 kN**. {{neden: A mesnedine göre tekil yük ve B tepkisinin momentlerini sıfıra eşitle ¦ Moment denkleminden B tepkisini çekip düşey kuvvet dengesine geç ¦ Tekil yükten B tepkisini çıkararak A mesnet tepkisini bul}}
- 0 < x < 2: V = 8 kN; M = 8x. {{neden: Yükün solundaki bölgede kesme kuvvetini A mesnet tepkisine eşitle ¦ Kesme kuvvetini x mesafesiyle çarparak ya da integre ederek momenti yaz}}
- 2 < x < 6: V = 8 − 12 = −4 kN; M = 8x − 12(x − 2) = 24 − 4x. {{neden: Yük geçildikten sonra A tepkisinden tekil yükü çıkararak V kesmesini bul ¦ Kesit noktasına göre A tepkisi ve tekil yük momentlerini toplayıp sadeleştir}}

V diyagramı x = 2 m'de +8'den −4'e, yani yük büyüklüğü kadar (12 kN) atlar. M diyagramı iki doğrudan oluşur ve tepe noktası yükün altındadır: **M_maks = 8·2 = 16 kN·m**.

Genel olarak, L açıklıklı kirişin a uzaklığındaki P yükü için M_maks = P·a·b/L olur (b = L − a). Kontrol: 12·2·4/6 = 16 kN·m.

### Çözümlü örnek 3: Düzgün yayılı yüklü basit kiriş

8 m açıklıklı basit kirişin tamamına 5 kN/m düzgün yayılı yük etkiyor.

- Toplam yük 40 kN; simetriden **A = B = 20 kN**.
- V(x) = 20 − 5x (doğrusal); x = 4 m'de sıfır. {{neden: A mesnet tepkisinden x uzunluğundaki yayılı yük toplamını çıkararak V(x) fonksiyonunu yaz ¦ V(x) ifadesini sıfıra eşitleyerek kesme kuvvetinin sıfırlandığı konumu bul}}
- M(x) = 20x − 5x²/2 (parabol); M_maks = M(4) = 80 − 40 = **40 kN·m**. {{neden: V(x) kesme kuvvetini x boyunca integre ederek M(x) moment fonksiyonunu bul ¦ Kesmenin sıfırlandığı x konumunu M(x) fonksiyonunda yerine koyarak en büyük momenti bul}}

Bu, iyi bilinen **M_maks = wL²/8** sonucudur: 5·64/8 = 40 kN·m.

### Çözümlü örnek 4: Konsol kiriş

3 m uzunluğundaki bir konsol kiriş sol ucundan (x = 0) ankastredir. Kirişin tamamına 4 kN/m düzgün yayılı yük ve serbest ucuna (x = 3 m) 5 kN tekil yük etkiyor.

Sağ parçaya bakmak, tepkileri bulmadan çözüm sağlar. x kesitinin sağında kalan uzunluk (3 − x):

- V(x) = 4(3 − x) + 5 (sağ parçadaki aşağı yükler, sağ parçanın sol yüzünde yukarı pozitif V'yi dengeler)
- M(x) = −4(3 − x)²/2 − 5(3 − x) {{neden: Serbest uçtan kesite kalan yayılı ve tekil yüklerin kesite göre momentlerini topla}}

Ankastre uçta (x = 0): **V = 17 kN**, **M = −18 − 15 = −33 kN·m**. x = 1,5 m'de V = 11 kN, M = −12 kN·m. Serbest uçta V = 5 kN, M = 0. {{neden: Ankastre uçta düşey yükleri ve bunların mesnete göre momentlerini topla ¦  ¦ Serbest uçta kesme kuvveti uçtaki yüke eşittir, eğilme momenti sıfırdır}}

Negatif moment, kirişin çukur aşağı (kambur) büküldüğünü gösterir: konsolda üst lifler çekme altındadır.

## 5. Yük, kesme ve moment arasındaki bağıntılar

Kirişten dx uzunluğunda küçük bir eleman çıkarıp üzerine w(x) yayılı yükü (aşağı pozitif) etkitirsek, düşey denge ve moment dengesinden şu bağıntılar elde edilir:

```
dV/dx = −w(x)          dM/dx = V(x)
```

İntegral biçiminde:

```
V₂ − V₁ = −(iki nokta arasındaki yük diyagramının alanı)
M₂ − M₁ = (iki nokta arasındaki V diyagramının alanı)
```

Tekil etkiler için:

- Aşağı doğru P tekil yükü: V diyagramı P kadar **aşağı atlar**; M diyagramında kırılma (eğim değişimi) olur.
- Saat yönünde M₀ kuvvet çifti: M diyagramı M₀ kadar **yukarı atlar**; V diyagramı etkilenmez.

Bu bağıntılardan çıkan pratik kurallar:

| Yük durumu | V diyagramı | M diyagramı |
|---|---|---|
| Yük yok (w = 0) | Sabit (yatay) | Doğrusal |
| Düzgün yayılı yük | Doğrusal | İkinci derece parabol |
| Doğrusal değişen yük | İkinci derece parabol | Üçüncü derece eğri |
| Tekil yük | Sıçrama | Kırılma |
| Kuvvet çifti | Değişmez | Sıçrama |

> 💡 dM/dx = V olduğundan **M'nin en büyük ya da en küçük değeri V'nin sıfır olduğu (veya işaret değiştirdiği) noktada** oluşur. En büyük momenti ararken önce V'nin sıfırlandığı yeri bulun.

### Çözümlü örnek 5: Çıkmalı kiriş

Bir kiriş A (x = 0) sabit mafsalı ve B (x = 6 m) kayıcı mesnedi üzerine oturur ve B'den sağa 2 m çıkma yapar (serbest uç C, x = 8 m). A ile B arasında 4 kN/m düzgün yayılı yük, C ucunda 6 kN aşağı tekil yük vardır.

Tepkiler: ΣM_A: 6B − 24·3 − 6·8 = 0 ⇒ **B = 20 kN**; **A = 30 − 20 = 10 kN**. {{neden: A mesnedine göre moment dengesini yaz ¦ Moment denkleminden B mesnet tepkisini çek ¦ Düşey kuvvet dengesinden A tepkisini belirle}}

Kesme kuvveti diyagramı (alan yöntemi):

- x = 0'da V = +10 kN (A tepkisi kadar yukarı sıçrama).
- 0–6 m arasında eğim −4: B'nin hemen solunda V = 10 − 24 = −14 kN.
- B'de 20 kN yukarı sıçrama: V = +6 kN.
- 6–8 m arasında yük yok: V = 6 kN sabit; C'de 6 kN aşağı sıçrama ile sıfıra döner.

V, A–B arasında 10 − 4x = 0 ⇒ **x = 2,5 m**'de sıfırdır. {{neden: En büyük moment yerini bulmak için kesme kuvvetini sıfıra eşitle ¦ Denklemden x uzaklığını çek}}

Moment diyagramı:

- M(0) = 0. {{neden: Mafsallı uç mesnette eğilme momenti sıfırdır}}
- M(2,5) = 0 + (V diyagramında 0–2,5 arasındaki üçgenin alanı) = ½·10·2,5 = **12,5 kN·m** (en büyük pozitif moment).
- M(6) = 12,5 − ½·14·3,5 = 12,5 − 24,5 = **−12 kN·m** (en büyük negatif moment, mesnet üzerinde). {{neden: Önceki momente kesme diyagramındaki negatif üçgen alanını ekle}}
- M(8) = −12 + 6·2 = 0. Serbest uçta moment sıfır olmalıdır; bu bir sağlamadır.

Momentin işaret değiştirdiği nokta (M = 0): 10x − 2x² = 0 ⇒ x = 5 m. Bu noktaya **dönüm noktası (büküm noktası)** denir. {{neden: Kesme fonksiyonunun integralinden elde edilen moment ifadesini sıfıra eşitle ¦ Denklemin sıfırdan farklı kökünü çek}}

### Çözümlü örnek 6: Kuvvet çifti etkisi

5 m açıklıklı basit kirişin x = 2 m noktasına 20 kN·m saat yönünde kuvvet çifti uygulanıyor.

- ΣM_A: 5B − 20 = 0 ⇒ B = 4 kN (yukarı). ΣF_y ⇒ A = −4 kN, yani A tepkisi 4 kN aşağı yöndedir. {{neden: A noktasına göre moment dengesini yaz ¦ Moment denkleminden B tepkisini çek ¦ Düşey kuvvet dengesini yaz ¦ Düşey dengeden A tepkisini çek; eksi işaret yönün tersliğini gösterir}}
- V bütün kiriş boyunca −4 kN sabittir.
- M(2⁻) = −4·2 = −8 kN·m; kuvvet çiftinde 20 kN·m yukarı sıçrama: M(2⁺) = +12 kN·m; sonra doğrusal olarak B'de sıfıra iner.

### Çözümlü örnek 7: Üçgen yayılı yük

6 m açıklıklı basit kirişe A'da 0, B'de 12 kN/m olan üçgen yük etkiyor. Toplam yük 36 kN, A'dan 4 m'de etkir: B = 36·4/6 = 24 kN, A = 12 kN.

V(x) = 12 − x²; V = 0 ⇒ x = √12 = 3,464 m. M(x) = 12x − x³/3 ⇒ **M_maks = 27,7 kN·m**. En büyük moment, yükün büyük ucuna doğru, kiriş ortasının sağında oluşur. {{neden: Yük şiddetinin integralini alarak kesme kuvveti ifadesini yaz ¦ En büyük moment noktasını bulmak için kesmeyi sıfıra eşitle ¦ Denklemden x değerini çek ve V(x) fonksiyonunun integralini alarak M(x) ifadesini yaz ¦ Bulunan x değerini M(x) moment ifadesinde yerine koy}}

## 6. Tekil yük taşıyan kablolar

Kablolar esnektir; eğilme ve basınç taşıyamaz, yalnızca **çekme** taşır. Bu nedenle kablonun her kesitinde eğilme momenti sıfırdır. Ağırlığı ihmal edilen bir kabloya tekil yükler asılırsa kablo, yükler arasında düz parçalardan oluşan bir çokgen biçimi alır.

Çözüm yöntemi:

1. Mesnet tepkileri dört bilinmeyendir (A_x, A_y, D_x, D_y); üç denge denklemi yetmez.
2. Kablonun bir noktasındaki **sarkma (düşey konum)** verilirse, o noktadan kesip sol parçaya moment denklemi yazmak dördüncü denklemi sağlar (kablo momentsizdir).
3. Kabloya yalnızca düşey yükler etkiyorsa çekme kuvvetinin **yatay bileşeni H her parçada aynıdır**.
4. En büyük çekme kuvveti, eğimi en büyük olan parçadadır: T = √(H² + V²).

### Çözümlü örnek 8: İki tekil yüklü kablo

Bir kablo aynı yükseklikteki A (x = 0) ve D (x = 9 m) mesnetleri arasına gerilmiştir. x = 3 m'deki B noktasına 4 kN, x = 6 m'deki C noktasına 6 kN düşey yük asılmıştır. B noktası mesnet seviyesinin 1,5 m altındadır.

- Tüm kablo, ΣM_D: −9A_y + 4·6 + 6·3 = 0 ⇒ **A_y = 4,667 kN**; **D_y = 10 − 4,667 = 5,333 kN**. {{neden: Tüm kabloyu serbest cisim alıp D mesnedine göre moment dengesini yaz ¦ Moment denkleminden A_y düşey tepkisini çek ¦ Toplam düşey kuvvet dengesinden D_y tepkisini belirle}}
- B'den kesilen sol parça, ΣM_B: A_y·3 − H·1,5 = 0 ⇒ **H = 9,333 kN**. {{neden: Sol parçada B noktasına göre moment dengesini yaz ¦ Moment denkleminden H yatay kablo kuvvetini çek}}
- C'den kesilen sol parça, ΣM_C: A_y·6 − 4·3 − H·y_C = 0 ⇒ 28 − 12 = 9,333·y_C ⇒ **y_C = 1,714 m** (mesnet seviyesinin altında). {{neden: Sol parçada C noktasına göre moment dengesini yaz ¦ A_y ve H değerlerini yerine koyup bilinmeyen terimi karşıya al ¦ Denklemden y_C sarkma mesafesini çek}}
- En büyük çekme D tarafındaki CD parçasındadır: T_CD = √(9,333² + 5,333²) = **10,75 kN**. AB parçasında T_AB = √(9,333² + 4,667²) = 10,43 kN. {{neden: Yatay H ve düşey D_y bileşenlerinin Pisagor bileşkesini al ¦ Yatay H ve düşey A_y bileşenlerinin Pisagor bileşkesini al}}

Daha ağır olan yük C'de olduğu için kablo C'de daha fazla sarkar.

## 7. Sık yapılan hatalar

- Tepkileri bulmadan kesim yapmak (konsolda serbest uçtan bakmak hariç).
- Yayılı yükün tamamının bileşkesini kesimden önce yerine koymak.
- Tekil yük noktasında V'nin tek bir değer olduğunu sanmak: yükün solunda ve sağında iki ayrı değer vardır.
- M_maks'ı yalnızca orta noktada aramak; doğru yer V'nin sıfır olduğu noktadır, ayrıca tekil yük altları ve mesnetler de kontrol edilmelidir.
- Kuvvet çiftinin V diyagramını değiştirdiğini sanmak.
- Serbest uçta ve mafsallı uçta momentin sıfır olması gerektiğini sağlama olarak kullanmamak.

## Özet

- Kiriş kesitinde üç iç kuvvet vardır: normal kuvvet N, kesme kuvveti V ve eğilme momenti M.
- İşaret kuralı deformasyona göredir: V küçük parçayı saat yönünde döndürüyorsa, M kirişi çukur yukarı büküyorsa pozitiftir.
- Kesim yönteminde kesitin bir yanı serbest cisim olarak alınır ve üç denge denklemi yazılır.
- dV/dx = −w ve dM/dx = V; V'deki değişim yük alanına, M'deki değişim V diyagramının alanına eşittir.
- Tekil yük V'de sıçrama, kuvvet çifti M'de sıçrama oluşturur.
- En büyük moment V'nin sıfır olduğu ya da işaret değiştirdiği noktadadır.
- Basit kirişte orta tekil yük için PL/4, düzgün yük için wL²/8 akılda tutulmalıdır.
- Tekil yüklü kablolar çokgen biçim alır; yatay çekme bileşeni sabittir; bilinen bir sarkma dördüncü denklemi verir.
