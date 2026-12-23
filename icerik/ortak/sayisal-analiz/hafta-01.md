# 1. Hafta: Sayısal Analize Giriş ve Hata Kavramı

## kolay

? coktan
Sonucun en az 4 anlamlı basamağa kadar doğru olması için Scarborough ölçütüne göre durdurma toleransı εₛ kaç olmalıdır?
- %0,5
- %0,05
* %0,005
- %0,0005
- %5
> εₛ = 0,5×10^(2−n) % = 0,5×10^(−2) % = %0,005. {{neden: Scarborough formülünde istenen anlamlı basamak sayısını yerine koy}}

? coktan
25 onluk sayısının ikili (binary) karşılığı hangisidir?
- 10011
- 11010
* 11001
- 10101
- 11100
> 25 = 16 + 8 + 1 = 1·2⁴ + 1·2³ + 0·2² + 0·2¹ + 1·2⁰ ⇒ 11001₂. {{neden: Sayıyı ikinin kuvvetlerinin toplamı biçiminde ayrıştır ¦ Kuvvetlerin katsayılarını büyükten küçüğe yan yana yaz}}

? coktan
IEEE 754 tek duyarlık (32 bit) biçiminde üs için kaç bit ayrılır?
- 1
- 11
- 23
* 8
- 52
> Tek duyarlık: 1 işaret, 8 üs, 23 kesir biti.

? coktan
Sonsuz bir serinin yalnızca ilk birkaç teriminin kullanılmasından doğan hataya ne ad verilir?
- Yuvarlama hatası
* Kesme hatası
- Model hatası
- Kaba hata
- Veri belirsizliği
> Kesin matematiksel işlem (sonsuz seri) yaklaşık bir işlemle (sonlu toplam) değiştirildiği için kesme hatası oluşur.

? coktan
π = 3,14159265… sayısı 5 anlamlı basamağa yuvarlanırsa hangi değer elde edilir?
- 3,1415
- 3,1410
- 3,14159
- 3,1420
* 3,1416
> Beşinci basamaktan sonraki ilk basamak 9 olduğu için son basamak 5'ten 6'ya yükselir: 3,1416. Kesme uygulansaydı 3,1415 olurdu.

? dy
Çift duyarlıkta (double) makine epsilonu, tek duyarlıktakinden küçüktür.
= doğru
> Çift duyarlıkta ε ≈ 2,22×10⁻¹⁶, tek duyarlıkta ε ≈ 1,19×10⁻⁷'dir; daha çok mantis biti daha küçük epsilon demektir.

? dy
Kesinlik (precision), hesaplanan değerin gerçek değere ne kadar yakın olduğunu ifade eder.
= yanlış
> Gerçek değere yakınlık doğruluktur (accuracy). Kesinlik, tekrarlanan sonuçların birbirine yakınlığıdır.

? klasik
Bir büyüklüğün gerçek değeri 50, yaklaşık değeri 49,5'tir. Gerçek hatayı ve gerçek bağıl hatayı (yüzde olarak) bulunuz.
= Eₜ = 50 − 49,5 = **0,5**. εₜ = 0,5/50 × %100 = **%1**. Puanlama: Eₜ 2 puan, εₜ 2 puan, birim/yüzde gösterimi 1 puan. {{neden: Gerçek değerden yaklaşık değeri çıkararak gerçek hatayı bul ¦ Gerçek hatayı gerçek değere bölüp yüzdeye çevir}}
> Bağıl hata, hatanın büyüklüğünü gerçek değere oranlayarak ölçekten bağımsız hale getirir.

? klasik
45 onluk sayısını art arda 2'ye bölme yöntemiyle ikili tabana çeviriniz ve sonucu kontrol ediniz.
= 45/2 = 22 kalan 1; 22/2 = 11 kalan 0; 11/2 = 5 kalan 1; 5/2 = 2 kalan 1; 2/2 = 1 kalan 0; 1/2 = 0 kalan 1. Kalanlar sondan başa: **101101₂**. Kontrol: 32 + 8 + 4 + 1 = 45. Puanlama: bölme adımları 3, sonuç 1, kontrol 1. {{neden: Sayıyı ikiye böl, bölüm ve kalanı kaydet ¦ Önceki bölümü ikiye bölüp yeni kalanı al ¦ Bölümü yine ikiye bölüp kalanı yaz ¦ Önceki bölümü ikiye bölüp yeni kalanı kaydet ¦ Bölümü ikiye bölüp kalanı kaydet ¦ Son bölme ile bölüm sıfırlanır ve işlem biter ¦ İkili basamak değerlerini toplayarak onluk karşılığı doğrula}}
> Kalanlar son bölmeden ilk bölmeye doğru okunur.

? klasik
0,375 onluk kesrini ikili tabana çeviriniz.
= 0,375·2 = 0,75 → 0; 0,75·2 = 1,5 → 1; 0,5·2 = 1,0 → 1. Tam kısımlar baştan sona: **0,011₂**. Kontrol: 1/4 + 1/8 = 0,375. Puanlama: çarpma adımları 3, sonuç 2. {{neden: Kesri ikiyle çarp ve tam kısmı bit olarak al ¦ Kalan kesir kısmını ikiyle çarpıp tam kısmı kaydet ¦ Kesir kısmı sıfırlanınca çarpmayı sonlandır ¦ İkili kesir basamaklarının değerlerini toplayarak sonucu doğrula}}
> Kesirli kısım 2 ile çarpılır, her adımdaki tam kısım bir ikili basamak verir.

? klasik
Doğruluk (accuracy) ve kesinlik (precision) kavramlarını tanımlayınız; aralarındaki farkı bir örnekle açıklayınız.
= Doğruluk, sonucun gerçek değere yakınlığıdır; tersi sapmadır. Kesinlik, tekrarlanan sonuçların birbirine yakınlığıdır; dağılımın darlığıdır. Örnek: bir terazi aynı 1 kg'lık kütleyi beş kez 1,10; 1,10; 1,11; 1,10; 1,11 kg ölçüyorsa kesinliği yüksek, doğruluğu düşüktür (sistematik sapma vardır). Puanlama: her tanım 2, örnek 1.
> Hedef tahtası benzetmesi de kabul edilir: sıkı ama merkez dışında küme yüksek kesinlik, düşük doğruluk demektir.

? klasik
Sayısal hesaplamalarda karşılaşılan hata kaynaklarını sayınız ve her birini bir cümleyle açıklayınız.
= (1) Yuvarlama hatası: sayıların sınırlı basamakla saklanmasından. (2) Kesme hatası: kesin işlemin yaklaşık işlemle değiştirilmesinden (seriyi kesmek, türevi sonlu farkla almak). (3) Model (formülasyon) hatası: fiziksel modelin eksik olmasından. (4) Veri belirsizliği: ölçüm cihazlarının sınırlı hassasiyetinden. (5) Kaba hata: yanlış formül, birim ya da kodlama hatasından. Puanlama: her kaynak 1 puan.
> Sayısal yöntemin kontrol edebildiği hatalar kesme ve yuvarlama hatalarıdır.

? klasik
Sonucun 2, 3 ve 5 anlamlı basamak doğrulukta olması için gereken durdurma ölçütlerini Scarborough formülüyle hesaplayınız.
= εₛ = 0,5×10^(2−n) %. n = 2: **%0,5**; n = 3: **%0,05**; n = 5: **%0,0005**. Puanlama: formül 2, her değer 1. {{neden: Scarborough durdurma ölçütü formülünü yaz ¦ İstenen anlamlı basamak sayısını formülde yerine koy ¦ Bir sonraki basamak sayısı için formülü yinele ¦ Son basamak sayısı için toleransı aynı formülle belirle}}
> Her ek anlamlı basamak toleransı 10 kat küçültür.

? klasik
0,03070 ve 2,500×10³ sayılarının kaçar anlamlı basamağı vardır? Gerekçesiyle açıklayınız.
= 0,03070: baştaki sıfırlar yalnızca virgülün yerini belirler, anlamlı değildir; 3, 0, 7, 0 anlamlıdır ⇒ **4 anlamlı basamak** (sondaki sıfır ölçüm hassasiyetini gösterdiği için sayılır). 2,500×10³: 2, 5, 0, 0 ⇒ **4 anlamlı basamak**. Puanlama: her sayı 2 puan, gerekçe 1.
> Bilimsel gösterim sondaki sıfırların anlamlı olup olmadığı konusundaki belirsizliği giderir.

## orta

? coktan
sin x = x − x³/3! + x⁵/5! − … serisiyle sin(0,5) hesaplanmak isteniyor. Sonucun 3 anlamlı basamak doğru olması (εₛ = %0,05) için en az kaç terim gerekir? (Terim ekledikçe εₐ: 2 terimde %4,35; 3 terimde %0,0543; 4 terimde %0,000323.)
- 1
- 2
- 3
* 4
- 5
> 3 terimde εₐ = %0,0543 > %0,05 olduğundan yetmez; 4 terimde εₐ = %0,000323 < %0,05 olur. {{neden:  ¦ Yaklaşık bağıl hata durdurma toleransının altına iner}}

? coktan
−12,0 sayısının IEEE 754 tek duyarlık gösteriminin onaltılık (hex) karşılığı hangisidir?
- 41400000
- C1200000
* C1400000
- C0C00000
- 41C00000
> 12 = 1100₂ = 1,1₂×2³; s = 1, E = 3 + 127 = 130 = 10000010₂, kesir 1000…0. Bitler 1100 0001 0100 0… ⇒ C1400000. {{neden: Sayının mutlak değerini ikili tabana çevirip normalize et ¦ Negatif işaret, önyargılı üs ve kesir bitlerini belirle ¦ İşaret, üs ve kesir bitlerini dörtlü gruplara ayır ¦ Her dörtlü bit grubunu onaltılık rakama çevir}}

? coktan
IEEE 754 tek duyarlıkta onaltılık 40490000 bit dizisi hangi sayıyı gösterir?
- 3,14159
- 3,125
* 3,140625
- 2,140625
- 6,28125
> 0 | 10000000 | 1001001 0… ⇒ s = 0, E = 128, üs 1; mantis 1,1001001₂ = 1,5703125; değer 1,5703125·2 = 3,140625. {{neden: Onaltılık diziyi ikiliye çevirip işaret, üs ve kesre ayır ¦ İşaret bitini oku ve üsten önyargıyı çıkar ¦ Gizli biri ekleyerek mantisi onluk sayıya çevir ¦ Mantisi ikinin üs kuvvetiyle çarpıp değeri oluştur}}

? coktan
8 bitlik ikiye tümleyen (two's complement) işaretli tamsayı aritmetiğinde 127 + 1 işleminin sonucu ne olur?
- 128
- 0
- 127
* −128
- −1
> 8 bitlik işaretli tamsayı aralığı −128…127'dir; 01111111 + 1 = 10000000 = −128 olur (taşma).

? coktan
Bir iterasyonda önceki tahmin 2,708333, yeni tahmin 2,716667'dir. Yaklaşık bağıl hata εₐ yaklaşık yüzde kaçtır?
- %0,833
- %0,308
* %0,307
- %3,07
- %0,0307
> εₐ = (2,716667 − 2,708333)/2,716667 × 100 ≈ %0,307. Paydada yeni (şimdiki) tahmin kullanılır; eski tahmin kullanılırsa %0,308 bulunur. {{neden: Tahmin farkını yeni tahmine bölüp yüzdeye çevir}}

? dy
0,1 onluk sayısı ikili tabanda sonlu sayıda basamakla tam olarak gösterilebilir.
= yanlış
> 0,1₁₀ = 0,000110011…₂ sonsuz devirli bir kesirdir; bilgisayarda yaklaşık saklanır.

? dy
Kesme (chopping) kullanan bir makinede bağıl temsil hatasının üst sınırı ε_mak, yuvarlama kullanan makinede ε_mak/2'dir.
= doğru
> Yuvarlamada hata en fazla son basamağın yarım birimi, kesmede bir birimidir.

? klasik
e = e¹ değerini e^x = Σ xⁿ/n! serisiyle 3 anlamlı basamak doğrulukla hesaplayınız. Her adımda εₜ ve εₐ değerlerini veren tabloyu kurunuz (e = 2,718281828).
= εₛ = %0,05. Tablo (terim sayısı: sonuç, εₜ, εₐ): 1: 1, %63,2, –; 2: 2, %26,4, %50; 3: 2,5, %8,03, %20; 4: 2,666667, %1,90, %6,25; 5: 2,708333, %0,366, %1,54; 6: 2,716667, %0,0594, %0,307; 7: 2,718056, %0,00832, %0,0511; 8: 2,718254, %0,00102, %0,00730. 7. terimde εₐ = %0,0511 > %0,05, 8. terimde %0,0073 < %0,05 ⇒ **8 terim**, sonuç **≈ 2,71825**. Puanlama: εₛ 1, tablo 3, durma kararı ve sonuç 1. {{neden: Scarborough ölçütüyle durdurma toleransını belirle ¦ Her yeni terimde kısmi toplamı ve hataları güncelle ¦ Yaklaşık bağıl hata toleransın altına inince iterasyonu durdur}}
> 7. terimde εₐ ölçütün hemen üstünde kalır; bu yüzden bir terim daha eklemek gerekir.

? klasik
2,5 sayısını IEEE 754 tek duyarlık biçimine çeviriniz; bit dizisini ve onaltılık karşılığını yazınız.
= 2,5 = 10,1₂ = 1,01₂×2¹. s = 0; E = 1 + 127 = 128 = 10000000₂; kesir = 0100…0 (23 bit). Bit dizisi: 0 | 10000000 | 01000000000000000000000 ⇒ **40200000₁₆**. Puanlama: normalize gösterim 2, üs 1, kesir 1, hex 1. {{neden: Sayıyı ikili tabana çevirip normalize biçimde yaz ¦ Sayı pozitif olduğundan işaret bitini sıfır seç ¦ Üsse önyargı ekle ve virgülden sonraki kesri sıfırla doldur ¦ İşaret, üs ve kesir alanlarını sırayla birleştir ¦ Bit dizisini dörtlü gruplarla onaltılık biçime dönüştür}}
> Gizli bit (baştaki 1) saklanmaz.

? klasik
0,15625 sayısını IEEE 754 tek duyarlık biçiminde yazınız.
= 0,15625 = 5/32 = 0,00101₂ = 1,01₂×2⁻³. s = 0; E = −3 + 127 = 124 = 01111100₂; kesir 0100…0. Bitler: 0 | 01111100 | 0100…0 ⇒ **3E200000₁₆**. Puanlama: ikili dönüşüm 2, normalize 1, üs 1, hex 1. {{neden: Ondalık kesri ikili tabana çevirip normalize et ¦ Sayı pozitif olduğu için işaret bitini sıfır al ¦ Üsse önyargı ekleyip ikiliye çevir, kesir bitlerini yaz ¦ İşaret, üs ve kesir bitlerini yan yana getir ¦ Dörtlü bit gruplarını onaltılık rakamlara çevir}}
> Negatif üsler sapma (bias) eklenerek pozitif bir alana taşınır.

? klasik
IEEE 754 tek duyarlıkta C1100000₁₆ bit dizisinin gösterdiği onluk sayıyı bulunuz.
= C1100000 = 1100 0001 0001 0000 … ⇒ s = 1; E = 10000010₂ = 130 ⇒ üs = 3; kesir = 001 0… ⇒ mantis 1,001₂ = 1,125. Değer: −1,125×2³ = **−9**. Puanlama: bit ayırma 2, üs 1, mantis 1, sonuç 1. {{neden: Onaltılık her rakamı dört bitlik ikili karşılığına aç ¦ İlk bit bir olduğundan sayının negatif olduğunu belirle ¦ Üs alanındaki sekiz biti onluk sayıya çevir ¦ Önyargıyı çıkarıp gerçek üssü bul, kesir bitlerini ayır ¦ Gizli bir ekleyerek mantisin onluk değerini yaz ¦ İşaret, mantis ve ikinin üs kuvvetini çarp}}
> Değer = (−1)^s × 1,f × 2^(E − 127).

? klasik
Üç anlamlı basamakla çalışan (her ara sonucu 3 basamağa yuvarlayan) onluk bir makinede 1,00×10³ sayısına dört kez ayrı ayrı 3 eklenmesi ile önce 3'lerin toplanıp sonra 1,00×10³'e eklenmesini karşılaştırınız.
= Ayrı ayrı: 1000 + 3 = 1003 → 1,00×10³; her adımda aynı şey olur, sonuç **1,00×10³**. Önce toplama: 3+3+3+3 = 12; 1000 + 12 = 1012 → **1,01×10³**. Gerçek değer 1012'dir. Küçük sayılar büyük sayıya tek tek eklendiğinde katkıları kaybolur; küçükler önce toplanmalıdır. Puanlama: iki hesap 2+2, yorum 1. {{neden: Yuvarlama kaybını önlemek için önce küçük sayıları topla ¦ Küçük toplamı büyük sayıya ekleyip üç basamağa yuvarla}}
> Kayan nokta toplamı birleşme özelliğine tam uymaz; toplama sırası sonucu değiştirir.

? klasik
Makine epsilonunu bulan basit bir algoritmayı adım adım yazınız ve sonucun anlamını açıklayınız.
= eps = 1; 1 + eps > 1 olduğu sürece eps = eps/2; döngü bittiğinde eps = 2·eps. Döngü, 1'e eklendiğinde artık fark yaratmayan ilk değerde durur; bir önceki değer makine epsilonudur. Anlamı: 1 ile ondan büyük ilk temsil edilebilir sayı arasındaki uzaklıktır; yuvarlamalı makinede bir sayının saklanmasındaki bağıl hata en fazla ε/2'dir. Çift duyarlıkta sonuç 2⁻⁵² ≈ 2,22×10⁻¹⁶ olur. Puanlama: algoritma 3, anlam 2.
> Epsilon, kullanılabilecek en küçük bağıl tolerans hakkında fikir verir; daha küçük tolerans istemek anlamsızdır.

? klasik
Pek çok programlama dilinde 0,1 + 0,2 == 0,3 karşılaştırması neden "yanlış" sonuç verir? Bu tür karşılaştırmalar nasıl yapılmalıdır?
= 0,1, 0,2 ve 0,3 ikili tabanda sonsuz devirli kesirlerdir ve her biri en yakın temsil edilebilir sayıya yuvarlanarak saklanır. Toplamdaki yuvarlama hataları 0,3'ün saklanan değeriyle aynı olmaz; çift duyarlıkta sonuç 0,30000000000000004 çıkar. Doğru yöntem |a − b| < tol (ör. tol = 10⁻¹² ya da bağıl olarak tol·|b|) karşılaştırmasıdır. Puanlama: neden 3, çözüm 2.
> İteratif yöntemlerin durdurma koşulları da bu yüzden eşitlik yerine tolerans ile yazılır.

## zor

? coktan
IEEE 754 yarım duyarlık (16 bit: 1 işaret, 5 üs, 10 kesir biti) biçiminde makine epsilonu kaçtır?
- 2⁻⁵
- 2⁻¹¹
- 2⁻¹⁶
* 2⁻¹⁰
- 2⁻¹⁵
> ε = 2^(−kesir bit sayısı) = 2⁻¹⁰ ≈ 9,77×10⁻⁴ (gizli bit dahil 11 bitlik mantis: 2^(1−11)). {{neden: -}}

? coktan
ln(1 + x) = x − x²/2 + x³/3 − … serisiyle ln(1,2) hesaplanıyor (x = 0,2). εₛ = %0,05 için kaç terim gerekir? (εₐ değerleri: 2 terim %11,1; 3 terim %1,46; 4 terim %0,219; 5 terim %0,0351.)
- 2
- 3
- 4
* 5
- 6
> 4 terimde εₐ = %0,219 > %0,05; 5 terimde εₐ = %0,0351 < %0,05 olur; sonuç 0,182331. {{neden: Yaklaşık bağıl hata toleranstan büyük olduğundan devam et ¦ Hata toleransın altına inince durma ölçütü sağlanır}}

? coktan
IEEE 754 tek duyarlıkta [1024, 2048) aralığındaki ardışık iki sayı arasındaki uzaklık nedir?
- 2⁻²³
- 2⁻¹⁰
* 2⁻¹³
- 2¹⁰
- 2⁻³³
> Bu aralıkta üs 10'dur; ardışık sayı farkı 2¹⁰·2⁻²³ = 2⁻¹³ ≈ 1,22×10⁻⁴ olur.

? coktan
Onluk tabanda 4 anlamlı basamaklı mantis kullanan ve yuvarlama yapan bir makinede bir sayının saklanmasındaki bağıl hatanın üst sınırı nedir?
- 10⁻⁴
- 5×10⁻⁵
- 10⁻³
* 5×10⁻⁴
- 5×10⁻³
> Bağıl hata sınırı (1/2)·b^(1−t) = 0,5×10⁻³ = 5×10⁻⁴. {{neden: Yuvarlama bağıl hata sınırında taban ve basamak sayısını yerine koy}}

? coktan
Bir seri hesabında son iterasyonda εₐ = %0,0042 bulunmuştur. Scarborough ölçütüne göre sonucun en az kaç anlamlı basamağı doğrudur?
- 2
- 3
* 4
- 5
- 6
> n = 4 için εₛ = %0,005 ≥ %0,0042 sağlanır; n = 5 için εₛ = %0,0005 < %0,0042 sağlanmaz. {{neden: Scarborough sınırını verilen yaklaşık bağıl hatayla karşılaştır ¦ Bir üst basamak sayısı için koşulun bozulduğunu doğrula}}

? dy
Kayan nokta aritmetiğinde (a + b) + c ile a + (b + c) her zaman aynı sonucu verir.
= yanlış
> Her ara sonuç yuvarlandığı için toplama sırası sonucu değiştirebilir; kayan nokta toplamı birleşme özelliğine tam uymaz.

? dy
Çift duyarlıklı (64 bit) kayan nokta sayıları yaklaşık 15-16 anlamlı onluk basamak taşır.
= doğru
> 53 bitlik mantis (gizli bit dahil) 2⁻⁵³ ≈ 1,1×10⁻¹⁶ bağıl hata sınırı verir; bu da yaklaşık 15-16 onluk basamağa karşılık gelir.

? klasik
ln(1,2) değerini ln(1 + x) serisiyle (x = 0,2) 3 anlamlı basamak doğrulukla hesaplayınız. Tablo kurunuz ve gerçek değer 0,1823215568 ile karşılaştırınız.
= εₛ = %0,05. Terimler: 0,2; −0,02; 0,0026667; −0,0004; 0,000064. Kısmi toplamlar (εₜ, εₐ): 0,2 (%9,70, –); 0,18 (%1,27, %11,1); 0,182667 (%0,189, %1,46); 0,182267 (%0,0301, %0,219); 0,182331 (%0,00500, %0,0351). 5. terimde εₐ < %0,05 ⇒ **5 terim**, sonuç **0,182331**. Gerçek hata %0,005 kadardır. Puanlama: terimler 1, tablo 3, sonuç ve karşılaştırma 1. {{neden: Yaklaşık bağıl hatanın durdurma ölçütünü sağladığını gör ¦ Koşulun sağlandığı adımdaki kısmi toplamı sonuç olarak al}}
> Alterne serilerde kesme hatası atılan ilk terimden (x⁶/6 ≈ 1,07×10⁻⁵) küçüktür; bu da sonucu doğrular.

? klasik
Tek duyarlıkla 0,1 sayısı 10 000 kez toplandığında sonuç 1000 yerine yaklaşık 999,9029 çıkar. Bu farkın nedenlerini açıklayınız ve en az iki çare öneriniz.
= Nedenler: (1) 0,1 tam temsil edilemez, saklanan değer 0,100000001490116'dır (temsil hatası). (2) Toplam büyüdükçe toplamın kayan nokta aralığı büyür; 0,1 her eklendiğinde sonuç en yakın temsil edilebilir sayıya yuvarlanır ve bu yuvarlama hataları birikir. Toplam 512-1024 arasındayken ardışık sayı farkı 2⁻¹⁴ ≈ 6×10⁻⁵ olduğundan her adımda bu mertebede hata eklenir. Çareler: çift duyarlık kullanmak; Kahan (telafili) toplama; çarpma ile hesaplamak (10 000·0,1); ikili ağaç (çiftler halinde) toplama. Puanlama: nedenler 3, çareler 2.
> Hata birikimi, uzun döngülerde yuvarlama hatasının neden önemli olduğunu gösteren klasik örnektir.

? klasik
IEEE 754 yarım duyarlık biçimi 1 işaret, 5 üs (bias 15) ve 10 kesir biti kullanır. Bu biçimde makine epsilonunu ve temsil edilebilen en büyük sonlu sayıyı bulunuz (üs alanının tümü 1 olan değer özel değerlere ayrılmıştır).
= ε = 2⁻¹⁰ ≈ **9,77×10⁻⁴** (yaklaşık 3 anlamlı onluk basamak). En büyük üs alanı (özel değer hariç) 11110₂ = 30 ⇒ üs 30 − 15 = 15. En büyük mantis 1,1111111111₂ = 2 − 2⁻¹⁰. En büyük sayı (2 − 2⁻¹⁰)·2¹⁵ = **65 504**. Puanlama: epsilon 2, üs 1, mantis 1, sonuç 1. {{neden: Makine epsilonunu kesir bit sayısından belirle ¦ Özel değer hariç tümü bir olmayan en büyük üssü al ¦ Üs alanından önyargıyı çıkararak gerçek üssü bul ¦ Tüm kesir bitleri birken geometrik toplamla mantisi yaz ¦ En büyük mantisi ikinin en büyük üssüyle çarp}}
> Aynı mantık tek duyarlıkta (2 − 2⁻²³)·2¹²⁷ ≈ 3,4×10³⁸ verir.

? klasik
−0,75 sayısını IEEE 754 tek duyarlık biçimine çeviriniz; ardından elde ettiğiniz bit dizisini geri çözerek doğrulayınız.
= 0,75 = 0,11₂ = 1,1₂×2⁻¹. s = 1; E = −1 + 127 = 126 = 01111110₂; kesir 1000…0. Bitler: 1 | 01111110 | 1000…0 = 1011 1111 0100 0000 … ⇒ **BF400000₁₆**. Geri çözme: s = 1, E = 126 ⇒ üs −1, mantis 1,1₂ = 1,5 ⇒ −1,5×2⁻¹ = −0,75. Puanlama: dönüşüm 3, doğrulama 2. {{neden: Sayının mutlak değerini ikiliye çevirip normalize et ¦ Sayı negatif olduğundan işaret bitini bir al ¦ Üsse önyargı ekle ve kesir bitlerini sıfırla tamamla ¦ Alanları birleştirip dörtlü bit gruplarına ayır ¦ Her dörtlü bit grubunu onaltılık rakama çevir ¦ Bit dizisinden işaret ve önyargılı üs değerlerini oku ¦ Önyargıyı çıkarıp üssü bul, gizli birle mantisi çevir ¦ İşaret, mantis ve ikinin üssünü çarparak sayıyı doğrula}}
> Üs alanı tümüyle 1 (255) olsaydı sayı ±∞ ya da NaN olurdu.

? klasik
Yinelemeli yöntemlerde gerçek bağıl hata εₜ yerine neden yaklaşık bağıl hata εₐ kullanılır? εₐ ile εₜ arasındaki ilişkiyi e^0,5 serisi örneğinden (5. terimde εₜ = %0,0172, εₐ = %0,158; 6. terimde εₜ = %0,00142, εₐ = %0,0158) yararlanarak tartışınız.
= Gerçek değer bilinseydi sayısal yönteme gerek kalmazdı; εₜ pratikte hesaplanamaz. εₐ yalnızca ardışık tahminlerden hesaplanır. Yakınsayan yöntemlerde εₐ, εₜ'den büyük kalır (örnekte yaklaşık 10 kat); bu yüzden |εₐ| < εₛ koşulu sağlandığında gerçek hata da εₛ'nin altındadır, yani ölçüt güvenli taraftadır. Ancak yakınsama çok yavaşsa ya da yöntem ıraksıyorsa εₐ küçük çıkıp yanıltabilir; bu yüzden iterasyon sınırı da konur. Puanlama: neden 2, ilişki 2, sınırlılık 1.
> εₐ, aslında bir önceki tahminin hatası için iyi bir kestirimdir.

? klasik
IEEE 754 tek duyarlıkta 1024 ile 2048 arasındaki sayılar hangi aralıklarla temsil edilir? 1024,00001 sayısı bu biçimde saklanmak istendiğinde ne olur?
= Bu aralıkta üs 10'dur, ardışık sayı farkı 2¹⁰·2⁻²³ = 2⁻¹³ ≈ **1,22×10⁻⁴**. 1024,00001 ile 1024 arasındaki fark 10⁻⁵ olup bu aralığın yarısından (6,1×10⁻⁵) küçüktür; sayı **1024'e yuvarlanır** ve 0,00001 bilgisi kaybolur. Bağıl hata ≈ 9,8×10⁻⁹ olup ε/2 ≈ 6×10⁻⁸ sınırının altındadır. Puanlama: aralık 2, yuvarlama sonucu 2, bağıl hata yorumu 1.
> Kayan nokta sayıları eşit aralıklı değildir; mutlak aralık sayının büyüklüğüyle orantılı büyür.

? klasik
Paraşütçü modelinde dv/dt = g − (c/m)v denkleminin türevini sonlu farkla değiştirerek hızı adım adım hesaplayan bağıntıyı türetiniz. g = 9,81 m/s², c/m = 0,2 s⁻¹, v(0) = 0 ve Δt = 2 s için v(2) ve v(4)'ü hesaplayınız (4 ondalık).
= dv/dt ≈ (vᵢ₊₁ − vᵢ)/Δt ⇒ vᵢ₊₁ = vᵢ + [g − (c/m)vᵢ]Δt. v(2) = 0 + (9,81 − 0)·2 = **19,6200** m/s. v(4) = 19,62 + (9,81 − 0,2·19,62)·2 = 19,62 + 5,886·2 = **31,3920** m/s. Analitik çözüm v(t) = (g·m/c)(1 − e^(−0,2t)) ile v(4) = 49,05·(1 − e^(−0,8)) ≈ 27,0104 m/s; fark kesme hatasıdır. Puanlama: türetme 2, iki adım 2, yorum 1. {{neden: Türevi ileri sonlu fark yaklaşımıyla değiştir ¦ Denklemde bir sonraki hızı yalnız bırak ¦ Başlangıç hızıyla ilk zaman adımındaki hızı bul ¦ Önceki adımdaki hızı kullanarak ikinci adımı ilerlet ¦ }}
> Adım küçültülürse sayısal sonuç analitik çözüme yaklaşır; bu Euler yönteminin temelidir.
