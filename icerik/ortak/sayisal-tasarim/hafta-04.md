# 4. Hafta: Kanonik Biçimler

## kolay

? coktan
Üç değişkenli (A, B, C) bir fonksiyonda m₅ minterimi hangisidir?
- A'BC'
* AB'C
- A + B' + C
- ABC'
- A'B'C
> 5 = 101: A = 1, B = 0, C = 1. {{neden: Beşin ikili karşılığında sıfır olan değişkeni tümleyenli yaz}}

? coktan
Üç değişkenli bir fonksiyonda M₃ maksterimi hangisidir?
- A'BC
- A' + B + C
* A + B' + C'
- A + B + C
- A'B'C'
> 3 = 011: maksterimde 1 olan değişkenler tümlenir.

? coktan
F(A, B, C) = Σm(1, 3, 5, 6, 7) ise F'nin maksterimlerin çarpımı biçimi hangisidir?
- ΠM(1, 3, 5, 6, 7)
- ΠM(0, 1, 2)
- ΠM(2, 4, 6)
* ΠM(0, 2, 4)
- ΠM(0, 2, 4, 6)
> Σm'de olmayan indisler.

? coktan
mᵢ ile Mᵢ arasındaki ilişki hangisidir?
- Mᵢ = mᵢ
- Mᵢ = mᵢ₊₁
- Mᵢ + mᵢ = 0
- Mᵢ · mᵢ = 1
* Mᵢ = mᵢ'
> De Morgan ile minterimin tümleyeni aynı indisli maksterimdir.

? coktan
4 değişkenli bir fonksiyonun kaç minterimi vardır?
* 16
- 4
- 8
- 32
- 256
> 2⁴ = 16. {{neden: Dört değişkenin tüm giriş kombinasyon sayısını ikinin kuvvetiyle bul}}

? dy
Kanonik SOP biçiminde fonksiyonun 0 olduğu satırların minterimleri toplanır.
= yanlış
> Kanonik SOP'de 1 olan satırların minterimleri; POS'ta 0 olan satırların maksterimleri kullanılır.

? klasik
Üç değişkenli (A, B, C) fonksiyonlar için 0–7 indisli tüm minterim ve maksterimleri tablo hâlinde yazınız.
= m₀ = A'B'C', M₀ = A + B + C; m₁ = A'B'C, M₁ = A + B + C'; m₂ = A'BC', M₂ = A + B' + C; m₃ = A'BC, M₃ = A + B' + C'; m₄ = AB'C', M₄ = A' + B + C; m₅ = AB'C, M₅ = A' + B + C'; m₆ = ABC', M₆ = A' + B' + C; m₇ = ABC, M₇ = A' + B' + C'. Puanlama: minterimler 5, maksterimler 5. {{neden: Sıfır indisi için minterim ve tümleyen maksterimi yaz ¦ Bir indisi için minterim ve tümleyen maksterimi yaz ¦ İki indisi için minterim ve tümleyen maksterimi yaz ¦ Üç indisi için minterim ve tümleyen maksterimi yaz ¦ Dört indisi için minterim ve tümleyen maksterimi yaz ¦ Beş indisi için minterim ve tümleyen maksterimi yaz ¦ Altı indisi için minterim ve tümleyen maksterimi yaz ¦ Yedi indisi için minterim ve tümleyen maksterimi yaz}}
> Minterimde 0'lar tümlenir, maksterimde 1'ler tümlenir.

? klasik
Bir fonksiyon F(A, B, C), 1, 4, 5, 6 ve 7 satırlarında 1'dir. F'yi kanonik SOP ve kanonik POS biçimlerinde yazınız.
= SOP: F = Σm(1, 4, 5, 6, 7) = A'B'C + AB'C' + AB'C + ABC' + ABC. POS: F = ΠM(0, 2, 3) = (A + B + C)(A + B' + C)(A + B' + C'). Puanlama: SOP 5, POS 5. {{neden: Çıkışı bir olan satırların minterimlerini topla ¦ Çıkışı sıfır olan kalan satırların maksterimlerini çarp}}
> Bu fonksiyonun sade biçimi F = A + B'C'dir.

? klasik
F(A, B, C) = Σm(1, 3, 5, 6, 7) için (a) F'nin ΠM biçimini, (b) F''nün Σm biçimini, (c) F''nün ΠM biçimini yazınız.
= Tüm indisler 0–7. (a) F = ΠM(0, 2, 4). (b) F' = Σm(0, 2, 4). (c) F' = ΠM(1, 3, 5, 6, 7). Puanlama: (a) 3, (b) 3, (c) 4. {{neden: Minterim listesinde olmayan indislerle maksterim çarpımını yaz ¦ F'nin sıfır olduğu indisleri F' için minterim yap ¦ F'nin bir olduğu indisleri F' için maksterim yap}}
> F' için indis kümesi değişmeden sembol değişir: Σm(S) → ΠM(S).

? klasik
Standart SOP ile kanonik SOP arasındaki farkı açıklayınız. F = A + B'C ifadesinin hangi biçimde olduğunu belirtiniz.
= Standart SOP, çarpım terimlerinin toplamıdır; terimlerde değişkenlerin hepsinin bulunması gerekmez. Kanonik SOP'de her terim, tüm değişkenleri içeren bir minterimdir ve fonksiyon başına tektir. F = A + B'C standart SOP'dir (terimlerde eksik değişkenler var), kanonik değildir. Kanonik biçimi Σm(1, 4, 5, 6, 7)'dir. Puanlama: farkın açıklanması 6, sınıflandırma 2, kanonik biçim 2.
> Standart biçim gerçeklemede ucuz, kanonik biçim karşılaştırmada kullanışlıdır.

? klasik
3 bitlik bir sayı ABC (A en anlamlı bit) asal ise (2, 3, 5, 7) F = 1 olsun. F'yi Σm ve ΠM biçimlerinde yazınız ve minterimleri açık olarak gösteriniz.
= F = Σm(2, 3, 5, 7) = A'BC' + A'BC + AB'C + ABC. F = ΠM(0, 1, 4, 6) = (A + B + C)(A + B + C')(A' + B + C)(A' + B' + C). Puanlama: Σm 3, minterimler 4, ΠM 3. {{neden: Asal indislerin minterimlerini topla ¦ Asal olmayan kalan indislerin maksterimlerini çarp}}
> 0 ve 1 asal değildir.

? klasik
m₅ minterimiyle M₅ maksteriminin birbirinin tümleyeni olduğunu De Morgan kuralıyla gösteriniz.
= m₅ = AB'C. m₅' = (AB'C)' = A' + (B')' + C' = A' + B + C' = M₅. Puanlama: m₅ 3, De Morgan 5, sonuç 2. {{neden: Beşin ikili karşılığından minterimi yaz ¦ De Morgan kuralını uygulayıp çift tümleyeni sadeleştir}}
> Bu ilişki F = Σm(S) ⇔ F' = ΠM(S) dönüşümünün temelidir.

## orta

? coktan
F = A + B'C ifadesinin kanonik SOP biçimi hangisidir?
- Σm(1, 5, 6, 7)
* Σm(1, 4, 5, 6, 7)
- Σm(4, 5, 6, 7)
- Σm(1, 3, 5, 7)
- Σm(0, 1, 4, 5)
> A: 4–7; B'C: 1, 5.

? coktan
F = (A + B)(B' + C) ifadesinin maksterim biçimi hangisidir?
- ΠM(0, 1, 2, 3)
- ΠM(0, 2, 6)
* ΠM(0, 1, 2, 6)
- ΠM(3, 4, 5, 7)
- ΠM(1, 2, 6)
> (A + B): 0, 1; (B' + C): 2, 6.

? coktan
F(A, B, C, D) = AB + C'D ifadesinin minterim indisleri hangileridir?
- 12, 13, 14, 15
- 1, 5, 9, 13
- 3, 7, 11, 12, 13, 14, 15
* 1, 5, 9, 12, 13, 14, 15
- 1, 5, 12, 13
> AB: 12–15; C'D: xx01 ⇒ 1, 5, 9, 13.

? coktan
F = A ⊕ B ⊕ C fonksiyonunun kanonik SOP gösterimi hangisidir?
- Σm(0, 3, 5, 6)
- Σm(1, 3, 5, 7)
- Σm(3, 5, 6, 7)
- Σm(0, 7)
* Σm(1, 2, 4, 7)
> Tek sayıda 1 içeren satırlar.

? coktan
F(A, B, C) = ΠM(0, 1, 3, 4, 5) ise F = Σm(…) hangisidir?
* Σm(2, 6, 7)
- Σm(0, 1, 3, 4, 5)
- Σm(2, 6)
- Σm(6, 7)
- Σm(2, 3, 6, 7)
> Kalan indisler.

? dy
Kanonik biçim tek olduğundan, iki ifadenin aynı fonksiyonu gösterip göstermediği kanonik biçimleri karşılaştırılarak anlaşılabilir.
= doğru
> Aynı fonksiyonun minterim kümesi aynıdır.

? klasik
F = A + B'C ifadesini (x + x') çarpanlarıyla cebirsel olarak genişleterek kanonik SOP biçimine getiriniz.
= A = A(B + B')(C + C') = ABC + ABC' + AB'C + AB'C'. B'C = (A + A')B'C = AB'C + A'B'C. Toplam: ABC + ABC' + AB'C + AB'C' + A'B'C (AB'C bir kez). F = Σm(1, 4, 5, 6, 7). Puanlama: A'nın açılımı 4, B'C'nin açılımı 3, birleştirme 3. {{neden: Eksik B ve C değişkenlerini tümleme çarpanlarıyla ekleyip aç ¦ Eksik A değişkenini tümleme çarpanıyla ekleyip aç ¦ Tekrarlanan terimi teke indirip minterim indislerini yaz}}
> Tekrar eden minterimler x + x = x ile bir kez yazılır.

? klasik
F = (A + B)(B' + C) ifadesini kanonik POS ve kanonik SOP biçimlerine dönüştürünüz.
= A + B = A + B + CC' = (A + B + C)(A + B + C') = M₀M₁. B' + C = AA' + B' + C = (A + B' + C)(A' + B' + C) = M₂M₆. F = ΠM(0, 1, 2, 6) = Σm(3, 4, 5, 7). Puanlama: ilk çarpan 3, ikinci çarpan 3, POS 2, SOP 2. {{neden: Eksik C değişkenini CC' ekleyip ikinci dağılma kuralıyla aç ¦ Eksik A değişkenini AA' ekleyip ikinci dağılma kuralıyla aç ¦ Maksterimleri birleştir, kalan indislerden minterim toplamını yaz}}
> Kontrol: (A, B, C) = (0, 1, 1): (0 + 1)(0 + 1) = 1 ⇒ m₃ ✓. {{neden: Örnek girişi orijinal ifadede yerine koy ¦ Çıkış bir olduğundan m₃ minterimi doğrulandı}}

? klasik
F(A, B, C, D) = AB + C'D fonksiyonunu kanonik SOP (Σm) biçiminde yazınız. Kaç minterim vardır? Neden toplam 8 değil 7 minterim çıktığını açıklayınız.
= AB ⇒ 11xx ⇒ 12, 13, 14, 15. C'D ⇒ xx01 ⇒ 1, 5, 9, 13. Birleşim: Σm(1, 5, 9, 12, 13, 14, 15) ⇒ 7 minterim. m₁₃ = ABC'D her iki terimde de bulunur (AB = 1 ve C'D = 1); bir kez sayılır. Puanlama: AB 3, C'D 3, birleşim 2, açıklama 2. {{neden:  ¦ C ve D serbest olduğundan son iki biti x yaz ¦ x yerine sıfır ve bir koyarak indisleri bul ¦ A ve B serbest olduğundan ilk iki biti x yaz ¦ İki terimin indis kümelerini tekrarsız birleştir ¦ }}
> İki terim kesişiyorsa ortak minterimler tekrar etmez.

? klasik
F(A, B, C) = A(B + C') ifadesi ne SOP ne de kanonik biçimdedir. Bu fonksiyonu Σm ve ΠM biçimlerinde yazınız.
= F = AB + AC'. AB ⇒ 11x ⇒ 6, 7. AC' ⇒ 1x0 ⇒ 4, 6. F = Σm(4, 6, 7). F = ΠM(0, 1, 2, 3, 5). Puanlama: SOP'ye açma 3, Σm 4, ΠM 3. {{neden: Dağılma kuralıyla parantezi aç ¦  ¦ Eksik C değişkeni için son biti x yaz ¦ x yerine sıfır ve bir koyarak indisleri bul ¦ Eksik B değişkeni için orta biti x yaz ¦ İndisleri bulup iki terimin minterimlerini birleştir ¦ Kalan indislerle kanonik POS biçimini yaz}}
> A = 0 olan tüm satırlar (0–3) maksterim kümesindedir.

? klasik
Üç girişli çoğunluk fonksiyonu M(A, B, C) için Σm, ΠM ve M'' (tümleyen) için Σm biçimlerini yazınız. M ile M' arasındaki simetriyi yorumlayınız.
= M = Σm(3, 5, 6, 7) = ΠM(0, 1, 2, 4). M' = Σm(0, 1, 2, 4) (en fazla bir giriş 1). Simetri: M'(A, B, C) = M(A', B', C'); girişlerin hepsi terslenince çoğunluk da tersine döner (kendi kendinin duali). Puanlama: Σm 3, ΠM 3, M' 2, yorum 2. {{neden: En az iki biti bir olan indisleri minterim, kalanları maksterim yap ¦ M'nin sıfır olduğu indisleri M' için minterim yap}}
> Çoğunluk fonksiyonu öz-dual (self-dual) bir fonksiyondur.

? klasik
Bir fonksiyonun SOP biçimiyle AND-OR, POS biçimiyle OR-AND devresi kurulduğunu açıklayınız. F = ΠM(0, 2, 3) için OR-AND devresinde kaç kapı ve kaç kapı girişi gerekir?
= SOP: her çarpım terimi bir AND, terimler bir OR'da toplanır. POS: her toplam terimi bir OR, terimler bir AND'de çarpılır. F = (A + B + C)(A + B' + C)(A + B' + C'): 3 adet 3 girişli OR + 1 adet 3 girişli AND ⇒ 4 kapı, 12 kapı girişi (tümleyenler hazır kabul). Puanlama: açıklama 4, kapı sayısı 3, giriş sayısı 3. {{neden: Her maksterimi üç girişli OR, tümünü bir AND kapısıyla eşle ¦ Toplam kapı ve giriş sayılarını topla}}
> Sadeleştirilirse (A + C)(A + B') gibi daha ucuz POS elde edilebilir (5. hafta).

? klasik
4 bitlik bir BCD rakamı (ABCD, A en anlamlı) giriş olarak veriliyor. Rakam 5 veya daha büyükse F = 1 olsun. 10–15 arası girişler geçersizdir ve hiç gelmeyecektir. F'yi Σm biçiminde, geçersiz girişleri önemsiz (d) olarak belirterek yazınız.
= Geçerli 1'ler: 5, 6, 7, 8, 9. Önemsiz: 10–15. F = Σm(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15). Puanlama: minterimler 6, önemsizler 4. {{neden: Beşten dokuza kadar minterim, ondan on beşe kadar önemsiz ekle}}
> Önemsiz durumlar K-map'te sadeleştirmeyi kolaylaştırır (5. hafta): F = A + BD + BC.

## zor

? coktan
n değişkenli bir fonksiyonun hem Σm hem ΠM biçimindeki toplam terim sayısı (minterim + maksterim) kaçtır?
- n
* 2ⁿ
- 2n
- 2^(2ⁿ)
- n²
> Her satır ya minterim ya maksterim kümesindedir.

? coktan
F(A, B, C) = (A + C')B ifadesinin Σm gösterimi hangisidir?
- Σm(2, 3, 6, 7)
- Σm(6, 7)
* Σm(2, 6, 7)
- Σm(3, 6, 7)
- Σm(2, 6)
> B = 1 ve (A = 1 veya C = 0): 010, 110, 111.

? coktan
F(A, B, C, D) = A + BC'D ifadesinin kaç minterimi vardır?
- 8
- 10
- 7
* 9
- 16
> A: 8 minterim (8–15); BC'D = 0101 = 5 ek minterim.

? coktan
F = Σm(0, 2, 5, 7) ve G = ΠM(1, 3, 4, 6) (üç değişkenli) için doğru ifade hangisidir?
- F = G'
- F ve G'nin ortak minterimi yoktur
- F = G'nin duali
- F'nin 0'ları G'nin 1'leridir
* F = G
> ΠM(1, 3, 4, 6) = Σm(0, 2, 5, 7). {{neden: Maksterim dışındaki kalan indisler fonksiyonun minterimlerini verir}}

? coktan
F(A, B, C) = Σm(1, 2, 4, 7) fonksiyonunun duali Fᴰ için doğru ifade hangisidir?
* Fᴰ = Σm(1, 2, 4, 7)
- Fᴰ = Σm(0, 3, 5, 6)
- Fᴰ = ΠM(1, 2, 4, 7)
- Fᴰ = 0
- Fᴰ = F'
> XOR3 öz-dualdir: Fᴰ(A, B, C) = F'(A', B', C') ve tek eşlik bu dönüşümde korunur.

? dy
Her minterim, doğruluk tablosunun tam olarak bir satırında 1 değerini alır.
= doğru
> mᵢ yalnızca i. satırdaki giriş kombinasyonunda 1'dir.

? klasik
F(A, B, C, D) = A + BC'D ifadesini kanonik SOP biçiminde yazınız. Ardından F'nin kanonik POS biçimini yazınız.
= A ⇒ 1xxx ⇒ 8–15 (8 minterim). BC'D ⇒ 0101 (A = 0 iken) ⇒ 5 (A = 1 durumu zaten 13'te). F = Σm(5, 8, 9, 10, 11, 12, 13, 14, 15). POS: kalan indisler F = ΠM(0, 1, 2, 3, 4, 6, 7). Puanlama: minterimler 5, POS 5. {{neden:  ¦ Eksik üç değişkeni x ile göster ¦ A'nın bir olduğu tüm indisleri listele ¦  ¦ A'nın sıfır olduğu eksik durumu belirle ¦ İkili dizinin onlu indisini yaz ¦ Tüm minterim indislerini birleştir ¦ }}
> Kontrol: 9 minterim + 7 maksterim = 16 ✓.

? klasik
F(A, B, C) = (A + B')(A' + C)(B + C') ifadesinin Σm ve ΠM biçimlerini bulunuz.
= Maksterim yöntemi: (A + B') = 0 ⇔ A = 0, B = 1 ⇒ 01x ⇒ M₂, M₃. (A' + C) = 0 ⇔ A = 1, C = 0 ⇒ 1x0 ⇒ M₄, M₆. (B + C') = 0 ⇔ B = 0, C = 1 ⇒ x01 ⇒ M₁, M₅. F = ΠM(1, 2, 3, 4, 5, 6) = Σm(0, 7). Yani F = A'B'C' + ABC (tüm girişler eşitse 1). Puanlama: her çarpan 2, POS 2, SOP 2. {{neden: Toplam terimini sıfır yapan değişken değerlerini belirle ¦ Eksik C değişkenini x ile göster ¦ x yerine sıfır ve bir koyarak maksterim indislerini bul ¦ İkinci çarpanı sıfır yapan değişken değerlerini belirle ¦ Eksik B değişkenini x ile göster ¦ x yerine sıfır ve bir koyarak maksterim indislerini bul ¦ Üçüncü çarpanı sıfır yapan değişken değerlerini belirle ¦ Eksik A değişkenini x ile göster ¦ x yerine sıfır ve bir koyarak maksterim indislerini bul ¦ Maksterimleri birleştir, kalan indislerle SOP biçimini yaz ¦ Kalan iki minterimi değişkenler cinsinden açık yaz}}
> Bu fonksiyon "üç giriş eşit mi?" sorusunu yanıtlar.

? klasik
Bir fonksiyonun duali ile tümleyeni arasındaki ilişkiyi Fᴰ(x₁, …, xₙ) = F'(x₁', …, xₙ') olarak açıklayınız. F(A, B, C) = AB + C için Fᴰ'yi iki yoldan bulunuz.
= Dual: + ↔ · değiştir: Fᴰ = (A + B)C. İkinci yol: F' = (AB + C)' = (A' + B')C'; değişkenleri tersle: F'(A', B', C') = (A + B)C ✓. Puanlama: ilişki 3, doğrudan dual 3, ikinci yol 4. {{neden:  ¦ De Morgan kuralıyla fonksiyonun tümleyenini al ¦ }}
> Fᴰ = F ise fonksiyon öz-dualdir (ör. çoğunluk, XOR3).

? klasik
F(A, B, C, D) fonksiyonu, 4 bitlik sayı (A en anlamlı) 3'e tam bölünüyorsa 1'dir (0 dahil). F'yi Σm ve ΠM biçimlerinde yazınız.
= 3'ün katları (0–15): 0, 3, 6, 9, 12, 15. F = Σm(0, 3, 6, 9, 12, 15). F = ΠM(1, 2, 4, 5, 7, 8, 10, 11, 13, 14). Puanlama: katlar 4, Σm 3, ΠM 3. {{neden: Sıfırdan on beşe üçe bölünen indisleri minterim yap ¦ Kalan indislerle kanonik POS biçimini yaz}}
> Bu fonksiyon K-map'te hiçbir komşu 1 içermez; sadeleşmez.

? klasik
F = A'B + AC ve G = (A + B)(A' + C) ifadelerinin aynı fonksiyon olup olmadığını kanonik biçimleriyle karşılaştırarak gösteriniz.
= F: A'B ⇒ 01x ⇒ 2, 3; AC ⇒ 1x1 ⇒ 5, 7 ⇒ F = Σm(2, 3, 5, 7). G: (A + B) = 0 ⇔ 00x ⇒ M₀, M₁; (A' + C) = 0 ⇔ 1x0 ⇒ M₄, M₆ ⇒ G = ΠM(0, 1, 4, 6) = Σm(2, 3, 5, 7). Kanonik biçimler aynı ⇒ F = G. Puanlama: F 4, G 4, sonuç 2. {{neden:  ¦ Eksik C değişkenini x ile göster ¦ İndisleri bulup ikinci terime geç ¦ Eksik B değişkenini x ile göster ¦ x yerine sıfır ve bir koyarak indisleri bul ¦ İki terimin minterim indislerini birleştir ¦ İlk çarpanı sıfır yapan bit desenini yaz ¦ İlk maksterimleri bulup ikinci çarpanın desenini yaz ¦ İkinci çarpanın maksterim indislerini bul ¦ Maksterimleri birleştirip kalan indislerle SOP'ye çevir ¦  ¦ Aynı minterim kümesine sahip fonksiyonlar eşittir}}
> (x + y)(x' + z) = xz + x'y özdeşliğinin bir örneğidir.

? klasik
Bir sistemde iki 2 bitlik sayı A = A₁A₀ ve B = B₁B₀ veriliyor. A > B ise G = 1 olsun. G(A₁, A₀, B₁, B₀)'ı Σm biçiminde yazınız.
= Giriş sırası A₁A₀B₁B₀, indis = 4A + B. A > B durumları: A = 1, B = 0 ⇒ 4; A = 2, B = 0, 1 ⇒ 8, 9; A = 3, B = 0, 1, 2 ⇒ 12, 13, 14. G = Σm(4, 8, 9, 12, 13, 14). Puanlama: indis kuralı 3, durumlar 5, sonuç 2. {{neden: Minterim indisini tanımla ve ilk koşulu sağlayan çifti yaz ¦ İndis formülünü uygula ve sonraki çiftleri listele ¦ İndisleri bul ve son çiftleri listele ¦ Tüm geçerli indisleri minterim toplamı olarak birleştir}}
> Sadeleştirilmiş hâli: G = A₁B₁' + A₀B₁'B₀' + A₁A₀B₀'.

? klasik
Bir fonksiyonun Σm biçiminde k minterimi varsa, ΠM biçiminde kaç maksterimi olur? 4 değişkenli bir fonksiyon için Σm(0, 1, 2, …, 9) (BCD geçerli rakamlar) verildiğinde F'yi en kısa yoldan ΠM biçiminde yazınız ve sade hâlini bulunuz.
= Maksterim sayısı 2ⁿ − k. F = Σm(0–9) ⇒ F = ΠM(10, 11, 12, 13, 14, 15). Sade hâli: geçersizler 1010, 1011 (A B' C) ve 11xx (AB) ⇒ F' = AB + AC ⇒ F = (AB + AC)' = A' + B'C'. Kontrol: 9 = 1001 ⇒ A' = 0, B'C' = 1 ⇒ F = 1 ✓; 10 = 1010 ⇒ 0 + 0 = 0 ✓. Puanlama: sayı 2, ΠM 3, sadeleştirme 3, kontrol 2. {{neden: Toplam durumdan minterim sayısını çıkararak maksterim sayısını yaz ¦ Minterim listesinde olmayan indisleri maksterim çarpımı yap ¦ Geçersiz BCD kodlarını ikili biçimde yazıp grupla ¦ Tümleyen ifadeyi yazıp dağılma kuralıyla sadeleştir ¦ İki tarafın tümleyenini alıp De Morgan kuralını uygula ¦ Geçerli bir rakamı ikili koda çevir ¦ Bit değerlerini sade ifadede yerine koy ¦ Çıkışın geçerli durumla uyuştuğunu doğrula ¦ Geçersiz bir kodu ikili biçimde yaz ¦ Çıkışın sıfır verdiğini doğrula}}
> F = 1 ⇔ giriş geçerli bir BCD rakamıdır.
