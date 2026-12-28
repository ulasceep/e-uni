# 8. Hafta: Sayma İlkeleri ve Güvercin Yuvası

## kolay

? coktan
3 gömleği ve 4 pantolonu olan biri kaç farklı kombin yapabilir?
- 7
* 12
- 64
- 81
- 24
> Çarpma kuralı: 3 · 4.

? coktan
8 bitlik kaç farklı ikili dizi vardır?
- 8
- 16
* 256
- 64
- 512
> 2⁸ = 256. {{neden: Her bitin iki seçeneği olduğundan çarpma kuralını uygula}}

? coktan
Bir kulüp başkanı 12 kız veya 15 erkek öğrenciden biri olarak seçilecektir. Kaç seçenek vardır?
- 180
- 12
- 15
* 27
- 3
> Ayrık kümeler: toplama kuralı.

? coktan
Bir yılda 366 gün olabileceği düşünülürse, ikisinin aynı gün doğduğunu garanti etmek için bir grupta en az kaç kişi olmalıdır?
- 365
- 366
- 183
- 732
* 367
> Güvercin yuvası: 366 kutu, 367 nesne.

? coktan
100 kişiden en az kaçının aynı ayda doğduğu garantidir?
* 9
- 8
- 10
- 12
- 7
> ⌈100/12⌉ = 9. {{neden: Genelleştirilmiş güvercin yuvası ilkesini kişi ve ay sayısıyla uygula}}

? coktan
Aşağıdaki iç içe döngülerde sayac kaç olur?
```c
int sayac = 0;
for (int i = 0; i < 5; i++)
    for (int j = 0; j < 4; j++)
        sayac++;
```
- 9
* 20
- 25
- 16
- 4
> Çarpma kuralı: 5 · 4.

? dy
Toplama kuralı yalnızca seçenekler ayrık (ortak elemansız) olduğunda doğrudan uygulanabilir.
= doğru
> Ortak eleman varsa çıkarma kuralı (içerme-dışlama) gerekir.

? dy
Güvercin yuvası ilkesi hangi kutuda iki nesne olduğunu da söyler.
= yanlış
> Yalnızca böyle bir kutunun var olduğunu garanti eder.

? klasik
Bir plaka 3 harf ve ardından 3 rakamdan oluşmaktadır (26 harf, 10 rakam). (a) Kaç farklı plaka vardır? (b) Harfler ve rakamlar tekrar etmezse kaç plaka vardır?
= (a) 26³ · 10³ = 17.576 · 1000 = 17.576.000. (b) 26 · 25 · 24 · 10 · 9 · 8 = 15.600 · 720 = 11.232.000. Puanlama: (a) 5, (b) 5. {{neden: Tekrarlı seçimde her konumun seçenek sayısını çarpma kuralıyla çarp ¦ Tekrarsız seçimde her adımda seçenek sayısını bir azaltarak çarp}}
> Tekrar yoksa her aşamada seçenek bir azalır.

? klasik
Çarpma kuralını ve toplama kuralını tanımlayınız; her biri için programlamadan bir döngü örneği veriniz.
= Çarpma: iş art arda iki aşamada yapılıyorsa ve aşamalar n₁ ve n₂ yolla yapılabiliyorsa n₁ · n₂ yol vardır. Örnek: iç içe döngü for(i<n1) for(j<n2) → n₁ · n₂ işlem. Toplama: iş ayrık iki yoldan biriyle yapılıyorsa n₁ + n₂ yol. Örnek: ardışık iki döngü for(i<n1){…} for(j<n2){…} → n₁ + n₂ işlem. Puanlama: tanımlar 3+3, örnekler 2+2.
> Algoritma analizinde iç içe döngüler çarpılır, ardışık döngüler toplanır.

? klasik
Güvercin yuvası ilkesini ifade ediniz ve olmayana ergiyle ispatlayınız.
= İlke: k + 1 veya daha fazla nesne k kutuya konursa en az bir kutuda en az iki nesne vardır. İspat: Hiçbir kutuda birden fazla nesne olmasın. O hâlde her kutuda en fazla 1 nesne vardır ve toplam nesne sayısı en fazla k'dır. Bu, en az k + 1 nesne olmasıyla çelişir. ∎ Puanlama: ifade 4, ispat 6.
> Kutu ve nesneleri doğru belirlemek uygulamada en kritik adımdır.

? klasik
Bir değişken adı 1 veya 2 karakter uzunluğundadır. İlk karakter bir harf (26 seçenek), ikinci karakter (varsa) bir harf veya rakam (36 seçenek) olmalıdır. Kaç farklı değişken adı vardır?
= 1 karakterli: 26. 2 karakterli: 26 · 36 = 936. Toplam (toplama kuralı, uzunluklar ayrık): 26 + 936 = 962. Puanlama: 1 karakterli 2, 2 karakterli 4, toplam 4. {{neden: İki uzunluk için ayrı ayrı çarpma kuralını uygula ¦ }}
> Uzunluklara göre ayrık durumlara ayırmak toplama kuralını uygulanabilir kılar.

? klasik
10 bitlik ikili dizilerden kaç tanesi en az bir 1 içerir? Kaç tanesi en az bir 0 ve en az bir 1 içerir?
= Toplam 2¹⁰ = 1024. Hiç 1 içermeyen tek dizi 0000000000 ⇒ en az bir 1: 1023. Hem 0 hem 1 içeren: tümü 0 ve tümü 1 dizileri çıkarılır: 1024 − 2 = 1022. Puanlama: birinci 5, ikinci 5.
> "En az bir" sorularında tümleyen sayma çok pratiktir.

? klasik
30 öğrenci 7 çalışma grubuna ayrılıyor. En az bir grupta en az kaç öğrenci olduğu garantidir? Genelleştirilmiş güvercin yuvası ilkesini kullanarak açıklayınız.
= N nesne k kutuya konursa bir kutuda en az ⌈N/k⌉ nesne vardır. ⌈30/7⌉ = ⌈4,28…⌉ = 5. Her grupta en fazla 4 kişi olsaydı toplam en fazla 28 olurdu; 30 > 28 olduğundan bir grupta en az 5 kişi vardır. Puanlama: ilke 3, hesap 4, açıklama 3.
> 7 · 4 = 28 < 30. {{neden: En fazla dört kişilik grupların toplamının öğrenci sayısından az olduğunu göster}}

? klasik
4 farklı renkte çorap bulunan karanlık bir çekmeceden (a) aynı renkten 2 çorap, (b) aynı renkten 3 çorap çekmeyi garantilemek için en az kaç çorap çekilmelidir?
= Kutular renkler (k = 4). (a) 4 + 1 = 5 çorap (her renkten birer tane çekilebilir, beşincisi tekrar eder). (b) k(r − 1) + 1 = 4 · 2 + 1 = 9 çorap. Puanlama: (a) 4, (b) 6. {{neden: En kötü senaryoda her renkten bir eksik çekip bir ekle}}
> En kötü durumu (her renkten eşit dağılım) düşünmek sınırı verir.

## orta

? coktan
1 ile başlayan veya 00 ile biten 8 bitlik kaç dizi vardır?
- 192
- 128
* 160
- 96
- 176
> 2⁷ + 2⁶ − 2⁵ = 160. {{neden: İki kümenin birleşimi için içerme-dışlama ilkesini uygula}}

? coktan
Rakamları birbirinden farklı kaç tane 4 basamaklı sayı vardır?
- 5040
- 9000
- 3024
* 4536
- 4032
> 9 · 9 · 8 · 7.

? coktan
Rakamları birbirinden farklı kaç tane 3 basamaklı çift sayı vardır?
- 360
- 288
- 320
- 450
* 328
> Son basamak 0: 72; son basamak 2, 4, 6, 8: 256.

? coktan
4 bitlik ikili dizilerden kaç tanesi ardışık iki 1 içermez?
* 8
- 5
- 7
- 9
- 16
> 0000, 0001, 0010, 0100, 0101, 1000, 1001, 1010.

? coktan
5 farklı renkte bilyeden aynı renkten 4 bilye çekmeyi garantilemek için en az kaç bilye çekilmelidir?
- 20
* 16
- 15
- 21
- 5
> k(r − 1) + 1 = 5 · 3 + 1. {{neden: En kötü durumda her renkten üçer bilye çekip bir ekle}}

? coktan
{1, 2, …, 10} kümesinden en az kaç sayı seçilirse ikisinin ardışık olduğu garanti edilir?
- 5
- 7
* 6
- 10
- 4
> Kutular {1,2}, {3,4}, …, {9,10}: 5 kutu.

? dy
n elemanlı bir kümenin alt küme sayısı çarpma kuralıyla 2ⁿ olarak bulunur.
= doğru
> Her eleman için "var" veya "yok" olmak üzere 2 seçenek.

? dy
13 kişilik bir grupta en az ikisinin doğum ayı aynıdır.
= doğru
> 12 kutu, 13 nesne.

? klasik
1 ile başlayan veya 00 ile biten 8 bitlik ikili dizilerin sayısını bulunuz.
= A: 1 ile başlayanlar, kalan 7 bit serbest: 2⁷ = 128. B: 00 ile bitenler, kalan 6 bit serbest: 2⁶ = 64. A ∩ B: 1 ile başlayıp 00 ile biten, kalan 5 bit: 2⁵ = 32. |A ∪ B| = 128 + 64 − 32 = 160. Puanlama: |A| 2, |B| 2, |A ∩ B| 3, sonuç 3. {{neden: İlk bit sabitken kalan bitler için çarpma kuralını uygula ¦ Son iki bit sabitken kalan bitler için çarpma kuralını uygula ¦ İki koşul birlikte sağlanırken kalan bitler için çarpma kuralını uygula ¦ İki kümenin birleşimi için içerme-dışlama ilkesini uygula}}
> Ortak dizileri iki kez saymamak için çıkarma kuralı kullanılır.

? klasik
Rakamları birbirinden farklı 3 basamaklı çift sayıların sayısını durum incelemesiyle bulunuz. Neden durumlara ayırmak gerektiğini açıklayınız.
= Son basamak 0: ilk basamak 9 seçenek (1–9), orta 8 ⇒ 72. Son basamak 2, 4, 6 veya 8 (4 seçenek): ilk basamak 0 ve son basamak hariç 8 seçenek, orta basamak kalan 8 (0 dahil) ⇒ 4 · 8 · 8 = 256. Toplam 328. Gerekçe: 0'ın son basamakta kullanılıp kullanılmadığı ilk basamağın seçenek sayısını değiştirir; tek bir çarpımla yazılamaz. Puanlama: durum 1 3, durum 2 4, gerekçe 3.
> Kısıtlı basamaklar (ilk ve son) önce yerleştirilir.

? klasik
Büyük harf (26) ve rakamlardan (10) oluşan, 6 ile 8 karakter arasında, en az bir rakam içeren şifre sayısını ifade ediniz. Tek bir uzunluk (6) için sayısal değeri hesaplayınız.
= n uzunluğu için: toplam 36ⁿ, hiç rakam içermeyen 26ⁿ ⇒ 36ⁿ − 26ⁿ. Toplam: Σₙ₌₆⁸ (36ⁿ − 26ⁿ). n = 6: 36⁶ − 26⁶ = 2.176.782.336 − 308.915.776 = 1.867.866.560. Puanlama: tümleyen fikri 4, toplam ifadesi 3, sayısal değer 3. {{neden: Tüm şifrelerden hiç rakam içermeyenleri çıkarmak için sayıları belirle ¦ Tümleyen yöntemiyle en az bir rakam içerenleri bul ¦ Verilen uzunluk için üsleri açıp farkı al}}
> Uzunluklar ayrık olduğundan toplanır; her uzunlukta tümleyen kullanılır.

? klasik
Ardışık iki 1 içermeyen 4 bitlik ikili dizileri ağaç diyagramı mantığıyla listeleyiniz ve sayınız. n bitlik bu tür dizilerin sayısı aₙ için bir yineleme bağıntısı yazınız.
= Diziler: 0000, 0001, 0010, 0100, 0101, 1000, 1001, 1010 ⇒ 8. Yineleme: dizi 0 ile biterse önceki n − 1 bit herhangi geçerli dizi (aₙ₋₁); 1 ile biterse sondan bir önceki 0 olmalı, öncesi geçerli n − 2 bitlik dizi (aₙ₋₂). aₙ = aₙ₋₁ + aₙ₋₂, a₁ = 2, a₂ = 3 ⇒ a₃ = 5, a₄ = 8. Puanlama: liste 4, yineleme 4, kontrol 2. {{neden: Son bite göre ayrık durumları toplayıp başlangıç koşullarını yaz ¦ Yineleme bağıntısını sırayla uygulayarak sonraki terimleri bul}}
> Fibonacci dizisi sayma problemlerinde sık ortaya çıkar (10. hafta).

? klasik
{1, 2, …, 2n} kümesinden n + 1 sayı seçilirse, seçilen sayılardan ikisinin ardışık olduğunu güvercin yuvası ilkesiyle ispatlayınız.
= Kutular: {1, 2}, {3, 4}, …, {2n − 1, 2n} — n kutu. Seçilen n + 1 sayı bu kutulara yerleşir; ilkeye göre bir kutuda iki sayı vardır. Aynı kutudaki iki sayı 2k − 1 ve 2k'dır, yani ardışıktır. ∎ Puanlama: kutuların seçimi 5, ilkenin uygulanması 3, sonuç 2.
> n sayı (ör. tüm tekler) seçilerek ardışık olmama sağlanabilir; n + 1 sınırı en iyisidir.

? klasik
Herhangi n + 1 tam sayıdan ikisinin farkının n'ye bölündüğünü ispatlayınız.
= Kutular: n'ye bölümden kalanlar 0, 1, …, n − 1 (n kutu). n + 1 sayıdan ikisi aynı kalana sahiptir: a ≡ b (mod n), yani a = qn + r, b = q'n + r ⇒ a − b = (q − q')n ⇒ n | a − b. ∎ Puanlama: kutular 4, ilke 3, sonuç 3. {{neden: Aynı kalana sahip iki sayının farkında kalanlar birbirini götürür ¦ Fark n sayısının tam katı olduğundan bölünebilme sağlanır}}
> Kalan sınıfları güvercin yuvası ilkesinde çok sık kullanılan kutulardır.

? klasik
Kayıpsız bir sıkıştırma algoritmasının her n bitlik dosyayı daha kısa bir dosyaya dönüştüremeyeceğini güvercin yuvası ilkesiyle açıklayınız.
= n bitlik 2ⁿ farklı dosya vardır. n'den kısa (0 … n − 1 bit) dizilerin sayısı 2⁰ + 2¹ + … + 2ⁿ⁻¹ = 2ⁿ − 1'dir. 2ⁿ dosya 2ⁿ − 1 kutuya yerleştirilirse iki dosya aynı çıktıya sıkıştırılır; geri açılırken hangisinin olduğu ayırt edilemez, kayıpsızlık bozulur. Puanlama: dosya sayısı 3, kısa dizi sayısı 4, sonuç 3.
> Kayıpsız sıkıştırma fonksiyonu birebir olmalıdır.

## zor

? coktan
Bir kenarı 2 birim olan kare içine 5 nokta yerleştiriliyor. Hangisi her zaman doğrudur?
- İki nokta arası en az 2 birimdir
- Tüm noktalar bir doğru üzerindedir
- İki nokta arası en fazla 1 birim olan bir çift vardır
* İki nokta arası en fazla √2 birim olan bir çift vardır
- Hiçbir şey söylenemez
> Kare 4 birim kareye bölünür; 5 noktadan ikisi aynı küçük karede, aradaki uzaklık en fazla köşegen √2.

? coktan
Bir seride ilk 3 galibiyeti alan takım kazanır (en fazla 5 maç). Seri kaç farklı biçimde (galibiyet sırasıyla) sonuçlanabilir?
- 10
- 32
- 16
- 6
* 20
> 3 maçta 2, 4 maçta 6, 5 maçta 12.

? coktan
1'den 200'e kadar sayılardan en az kaç tane seçilirse, birinin diğerini böldüğü iki sayı bulunması garanti edilir?
* 101
- 100
- 150
- 200
- 51
> Her sayı 2ᵏ · m (m tek) yazılır; 100 tek m değeri kutudur.

? coktan
6 kişilik bir grupta her iki kişi ya arkadaş ya yabancıdır. Hangisi her zaman doğrudur?
- Herkes birbirini tanır
* Birbirini tanıyan 3 kişi veya birbirine yabancı 3 kişi vardır
- Tam 3 arkadaşlık vardır
- 5 kişilik grupta da aynı sonuç geçerlidir
- Kimse kimseyi tanımaz
> Ramsey sayısı R(3, 3) = 6.

? coktan
50 kişilik bir sınıfta öğrenciler 1–10 arası tam puanlarla değerlendiriliyor. En az kaç öğrencinin aynı puanı aldığı garantidir?
- 4
- 6
* 5
- 10
- 50
> ⌈50/10⌉ = 5. {{neden: Genelleştirilmiş güvercin yuvası ilkesini öğrenci ve puan sayısıyla uygula}}

? coktan
Bir şirkette çalışan kimlik kodu 2 büyük harf (26) ve ardından 4 rakamdan oluşuyor; iki harf birbirinden farklı olmalı ("AA" olamaz), rakamlar tekrar edebilir. Kaç kod üretilebilir?
- 6.760.000
- 6.250.000
- 6.760.026
* 6.500.000
- 650.000
> Harfler: 26 · 25 = 650; rakamlar 10⁴ ⇒ 6.500.000. {{neden: Farklı harfler ve tekrarlı rakamlar için seçenek sayılarını belirle ¦ Çarpma kuralıyla harf ve rakam seçeneklerini çarp}}

? dy
Ramsey sayısı R(3, 3) = 6 olduğundan 5 kişilik bir grupta da üç karşılıklı arkadaş ya da üç karşılıklı yabancı her zaman bulunur.
= yanlış
> 5 kişi bir beşgen üzerinde komşular arkadaş, diğerleri yabancı olacak şekilde düzenlenirse ikisi de yoktur.

? klasik
Kenar uzunluğu 2 birim olan bir karenin içine 5 nokta yerleştiriliyor. Aralarındaki uzaklık en fazla √2 olan iki nokta bulunduğunu ispatlayınız.
= Kareyi orta çizgilerle kenarı 1 olan 4 küçük kareye bölelim (kutular). 5 nokta 4 kutuya yerleştiğinden bir küçük karede en az 2 nokta vardır. Kenarı 1 olan karede iki nokta arasındaki en büyük uzaklık köşegendir: √(1² + 1²) = √2. ∎ Puanlama: bölme 4, ilke 3, köşegen 3.
> Geometrik güvercin yuvası problemlerinde bölgeler kutu olarak seçilir.

? klasik
{1, 2, …, 200} kümesinden 101 sayı seçilirse, seçilenlerden birinin diğerini böldüğünü ispatlayınız.
= Her sayı tek biçimde 2ᵏ · m yazılır (m tek). m ∈ {1, 3, …, 199}: 100 farklı değer (kutu). 101 sayıdan ikisi aynı m'ye sahiptir: a = 2ⁱ · m, b = 2ʲ · m, i < j ⇒ a | b. ∎ Puanlama: 2ᵏ · m yazımı 4, kutu sayısı 3, bölünme 3. {{neden: Güvercin yuvası ilkesiyle aynı tek çarpanlı iki sayı bulunur ¦ Küçük üslü sayı büyük üslü sayıyı tam böler}}
> 100 sayı (101, …, 200) seçilirse hiçbiri diğerini bölmez; sınır kesindir.

? klasik
6 kişilik herhangi bir grupta ya birbirini karşılıklı tanıyan 3 kişi ya da birbirine karşılıklı yabancı 3 kişi bulunduğunu ispatlayınız.
= Bir A kişisini seçelim. Kalan 5 kişi "A'nın arkadaşı" ve "A'ya yabancı" kutularına ayrılır; ⌈5/2⌉ = 3 olduğundan bir kutuda en az 3 kişi vardır. Diyelim B, C, D A'nın arkadaşı. Bunlardan ikisi arkadaşsa, A ile birlikte üç arkadaş oluşur. Hiçbiri arkadaş değilse B, C, D karşılıklı yabancıdır. Yabancı kutusu için simetrik akıl yürütme geçerlidir. ∎ Puanlama: kutular 3, genelleştirilmiş ilke 3, iki durum 4.
> Bu, Ramsey teorisinin en basit örneğidir: R(3, 3) = 6.

? klasik
İlk 3 galibiyeti alan takımın kazandığı (en fazla 5 maçlık) bir seride, galibiyet sıralarına göre kaç farklı seri sonucu olduğunu ağaç/sayma yöntemiyle bulunuz.
= Kazanan X olsun. 3 maç: XXX (1). 4 maç: son maç X; ilk 3 maçta X'in 2 galibiyeti: C(3, 2) = 3. 5 maç: son maç X; ilk 4'te X 2 galibiyet: C(4, 2) = 6. X için 1 + 3 + 6 = 10; iki takım için 2 · 10 = 20. Puanlama: durumlar 3+3+3, sonuç 1. {{neden: Son maçı sabitleyip önceki galibiyet konumlarını kombinasyonla seç ¦ Ayrık maç uzunluklarındaki durumları toplama kuralıyla topla ¦ Simetriden dolayı iki takım için sonucu ikiyle çarp}}
> Son maçı kazananın alması gerektiğine dikkat; aksi hâlde seri daha önce biterdi.

? klasik
Bir hash tablosunda 1000 anahtar 128 kovaya yerleştiriliyor. (a) Bir kovada en az kaç anahtar olacağı garantidir? (b) Her kovada en fazla 5 anahtar olması isteniyorsa en az kaç kova gerekir?
= (a) ⌈1000/128⌉ = ⌈7,8125⌉ = 8. (b) k · 5 ≥ 1000 ⇒ k ≥ 200 kova (200 · 5 = 1000; 199 kovada ⌈1000/199⌉ = 6 olurdu). Puanlama: (a) 5, (b) 5. {{neden: Genelleştirilmiş güvercin yuvası ilkesini anahtar ve kova sayısıyla uygula ¦ Kova kapasitelerinin toplamının anahtar sayısını karşılaması koşulunu yaz ¦ Eşitsizliği k için çözerek en az kova sayısını bul}}
> Hash fonksiyonu ne kadar iyi olursa olsun güvercin yuvası sınırı aşılamaz.

? klasik
Rakamları birbirinden farklı ve 5'e bölünebilen 4 basamaklı sayıların sayısını bulunuz.
= Son basamak 0 veya 5. Son 0: ilk 9 seçenek, sonra 8, 7 ⇒ 9 · 8 · 7 = 504. Son 5: ilk basamak 0 ve 5 olamaz ⇒ 8; sonraki iki basamak kalan 8 ve 7 ⇒ 8 · 8 · 7 = 448. Toplam 952. Puanlama: son 0 durumu 4, son 5 durumu 4, toplam 2. {{neden: Son basamağı sıfır alıp kalan basamakların tekrarsız seçeneklerini belirle ¦ Çarpma kuralıyla bu durumdaki sayıları çarp ¦ İlk basamakta sıfır ve son rakam kısıtını belirt ¦ Kalan basamaklar için tekrarsız seçenek sayılarını belirle ¦ Çarpma kuralıyla bu durumdaki sayıları çarp}}
> Kısıtlı basamaklar (ilk ve son) önce yerleştirilir.
