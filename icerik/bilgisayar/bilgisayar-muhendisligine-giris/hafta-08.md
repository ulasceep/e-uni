# 8. Hafta: Algoritma ve Problem Çözme

## kolay

? coktan
Akış diyagramında karar (koşul) adımı hangi şekille gösterilir?
* Eşkenar dörtgen
- Dikdörtgen
- Oval
- Paralelkenar
- Daire
> İki çıkışı vardır: Evet ve Hayır.

? coktan
Algoritmanın "sonlu sayıda adımda bitmesi" özelliğine ne ad verilir?
- Belirlilik
* Sonluluk
- Etkinlik
- Genellik
- Girdi
> Sonsuz döngüye giren yöntem algoritma değildir.

? coktan
1000 elemanlı sıralı bir dizide ikili arama en kötü durumda kaç karşılaştırma yapar?
- 1000
- 500
* 10
- 100
- 32
> ⌊log₂ 1000⌋ + 1 = 10. {{neden: İkili aramanın en kötü durum karşılaştırma formülünü uygula}}

? coktan
3n² + 5n + 7 adım yapan bir algoritmanın karmaşıklığı nedir?
- O(n)
- O(3n²)
- O(n³)
* O(n²)
- O(1)
> Sabitler ve küçük dereceli terimler atılır.

? coktan
İkili aramanın uygulanabilmesi için dizinin hangi özelliği taşıması gerekir?
- Eleman sayısı çift olmalı
- Tekrarlı eleman olmamalı
- Elemanlar pozitif olmalı
- Eleman sayısı 2'nin kuvveti olmalı
* Sıralı olmalı
> Ortadaki elemana göre yarıyı atmak sıralılık gerektirir.

? dy
Doğrusal arama sıralı olmayan dizilerde de kullanılabilir.
= doğru
> Elemanlara tek tek bakar.

? klasik
Bir algoritmanın beş temel özelliğini (giriş, çıkış, belirlilik, sonluluk, etkinlik) açıklayınız. "Bir sayı al, 1 ekle, tekrarla" talimatının hangi özelliği sağlamadığını belirtiniz.
= Giriş: sıfır veya daha fazla veri alır. Çıkış: en az bir sonuç üretir. Belirlilik: her adım açık ve tek anlamlıdır. Sonluluk: sonlu adımda biter. Etkinlik: her adım temel işlemlerle yapılabilir. Verilen talimat hiç durmaz ⇒ sonluluk özelliğini sağlamaz; ayrıca çıkış üretmez. Puanlama: beş özellik 2'şer (toplam 8), örnek 2.
> Durma koşulu olmayan döngü, algoritmanın en sık görülen tasarım hatasıdır.

? klasik
Kullanıcıdan n sayı alıp en büyüğünü ve ortalamasını bulan algoritmanın sözde kodunu yazınız ve akış diyagramında kullanılacak şekilleri belirtiniz.
= OKU n; OKU x; enb ← x; toplam ← x; i ← 2; iken i ≤ n: OKU x; toplam ← toplam + x; eğer x > enb ise enb ← x; i ← i + 1; YAZ enb, toplam / n. Şekiller: Başla/Bitir oval, OKU/YAZ paralelkenar, atamalar dikdörtgen, i ≤ n ve x > enb koşulları eşkenar dörtgen. Puanlama: sözde kod 7, şekiller 3.
> enb'yi 0 ile başlatmak tüm sayılar negatifse hatalı sonuç verir; ilk elemanla başlatmak doğrudur.

? klasik
Öklid algoritmasıyla EBOB(252, 105) ve EBOB(1071, 462) değerlerini adım adım bulunuz. Algoritmanın neden mutlaka sonlandığını açıklayınız.
= 252 mod 105 = 42; 105 mod 42 = 21; 42 mod 21 = 0 ⇒ EBOB = 21. 1071 mod 462 = 147; 462 mod 147 = 21; 147 mod 21 = 0 ⇒ EBOB = 21. Her adımda kalan, bölenden küçük ve negatif olmayan bir tam sayıdır; ikinci sayı her adımda kesin olarak azalır ve 0'ın altına inemez ⇒ sonlu adımda 0'a ulaşır. Puanlama: iki hesap 3 + 3, sonlanma 4. {{neden: Büyük sayının küçük sayıya bölümünden kalanı bul ¦ Önceki böleni yeni kalana bölerek kalanı bul ¦ Kalan sıfır olana dek mod işlemini sürdür ¦ Kalanı sıfır yapan son böleni EBOB olarak al ¦ İkinci çift için ilk bölme kalanını bul ¦ Önceki böleni yeni kalana bölerek kalanı bul ¦ Kalan sıfır olana dek mod işlemini sürdür ¦ Kalanı sıfır yapan son böleni EBOB olarak al ¦ }}
> Öklid algoritması bilinen en eski algoritmalardandır (MÖ 300 civarı).

? klasik
[3, 8, 12, 17, 23, 31, 42, 56, 64, 77, 85, 91] dizisinde (indisler 0'dan başlar) ikili aramayla 64 ve 20 değerlerini arayınız. Her adımda alt sınır, üst sınır, orta indis ve ortadaki değeri tablo hâlinde veriniz.
= 64: (0, 11, orta 5, 31) 31 < 64 ⇒ alt = 6; (6, 11, orta 8, 64) bulundu ⇒ 2 karşılaştırma. 20: (0, 11, 5, 31) 31 > 20 ⇒ üst = 4; (0, 4, 2, 12) 12 < 20 ⇒ alt = 3; (3, 4, 3, 17) 17 < 20 ⇒ alt = 4; (4, 4, 4, 23) 23 > 20 ⇒ üst = 3; alt > üst ⇒ bulunamadı (4 karşılaştırma). Puanlama: her arama 5. {{neden: Orta elemanı aranan değerle karşılaştır ¦ Sağ yarıya geçip yeni orta elemanı kontrol et ¦  ¦ Orta elemanı aranan değerle karşılaştır ¦ Sol yarıya geçip yeni orta elemanı karşılaştır ¦ Sağ yarıya daraltıp orta elemanı karşılaştır ¦ Tek elemanlı aralığı aranan değerle karşılaştır ¦ Üst sınırı azaltınca arama aralığı boşalır ¦ }}
> orta = ⌊(alt + üst)/2⌋ kullanılmıştır.

? klasik
[5, 1, 4, 2, 8] dizisini kabarcık sıralamasıyla (erken durmalı) sıralayınız. Her geçişin sonundaki diziyi, toplam karşılaştırma ve yer değiştirme sayısını veriniz.
= 1. geçiş (4 karşılaştırma): 5↔1, 5↔4, 5↔2 ⇒ [1, 4, 2, 5, 8] (3 değişim). 2. geçiş (3 karşılaştırma): 4↔2 ⇒ [1, 2, 4, 5, 8] (1 değişim). 3. geçiş (2 karşılaştırma): değişim yok ⇒ dur. Toplam 9 karşılaştırma, 4 yer değiştirme. Puanlama: geçişler 6, sayılar 4.
> Erken durma bayrağı sayesinde sıralı dizide yalnızca bir geçişle (O(n)) biter.

? klasik
Aşağıdaki sözde kodun çıktısını izleme tablosu çıkararak bulunuz ve ne hesapladığını açıklayınız.
```
s ← 0
i ← 1
iken i ≤ 5:
    eğer i mod 2 = 1 ise s ← s + i * i
    i ← i + 1
YAZ s
```
= İzleme: i = 1 (tek) s = 1; i = 2 s = 1; i = 3 s = 1 + 9 = 10; i = 4 s = 10; i = 5 s = 10 + 25 = 35; i = 6 döngü biter. Çıktı 35. Algoritma 1'den 5'e kadar tek sayıların karelerinin toplamını (1² + 3² + 5²) hesaplar. Puanlama: izleme tablosu 6, çıktı 2, açıklama 2. {{neden: i tek olduğundan karesini s toplamına ekle ¦ i çift olduğundan toplam değişmeden ilerle ¦ i tek olduğundan karesini s toplamına ekle ¦ i çift olduğundan toplam değişmeden ilerle ¦ i tek olduğundan karesini s toplamına ekle ¦ Koşul bozulduğundan döngüden çık}}
> İzleme tablosunda her döngü turu bir satırdır.

? klasik
Doğrusal arama ile ikili aramayı (a) ön koşul, (b) en kötü durum karşılaştırma sayısı, (c) 10⁶ elemanlı dizi için karşılaştırma sayısı açısından karşılaştırınız. Dizi sık değişiyor ve az aranıyorsa hangisi tercih edilmelidir?
= (a) Doğrusal: koşul yok; ikili: dizi sıralı olmalı. (b) Doğrusal n, ikili ⌊log₂ n⌋ + 1. (c) Doğrusal 10⁶, ikili 20. Dizi sık değişip nadiren aranıyorsa her değişiklikte sıralı tutmanın maliyeti (ekleme O(n) veya yeniden sıralama O(n log n)) arama kazancını aşar; doğrusal arama tercih edilebilir. Puanlama: (a) 2, (b) 2, (c) 2, yorum 4.
> Algoritma seçimi yalnızca tek işlemin hızına değil kullanım biçimine bağlıdır.

## orta

? coktan
[29, 10, 14, 37, 13] dizisine seçmeli sıralamanın 2. geçişinden sonra dizi nasıldır?
* [10, 13, 14, 37, 29]
- [10, 29, 14, 37, 13]
- [10, 13, 14, 29, 37]
- [10, 14, 29, 37, 13]
- [10, 13, 29, 14, 37]
> 1. geçiş 10'u, 2. geçiş 13'ü yerine koyar (29 ile yer değiştirir).

? coktan
Aşağıdaki döngü n = 100 için kaç kez çalışır? `i ← 1; iken i < n: i ← 2i`
- 100
* 7
- 50
- 6
- 10
> 1, 2, 4, …, 64 → 128'de durur: 7 tur.

? coktan
`i = 1..n` için `j = i..n` iç içe döngüsünde iç gövde n = 10 için kaç kez çalışır?
- 100
- 45
* 55
- 10
- 50
> n(n + 1)/2.

? coktan
10⁶ elemanı O(n²) bir algoritmayla sıralayan, saniyede 10⁸ işlem yapan bir bilgisayar yaklaşık ne kadar sürer?
- 0,01 s
- 0,2 s
- 10 s
* Yaklaşık 2,8 saat
- 1 gün
> 10¹² / 10⁸ = 10⁴ s. {{neden: Toplam işlem sayısını saniyedeki işlem hızına böl}}

? coktan
Hangi sıralama algoritması neredeyse sıralı dizilerde en hızlı çalışır?
- Seçmeli
- Kabarcık (erken durmasız)
- Rastgele
- Hepsi aynı
* Araya sokma
> Her eleman birkaç kaydırmayla yerine oturur; O(n)'e yaklaşır.

? dy
Seçmeli sıralama, dizinin başlangıç düzeninden bağımsız olarak her zaman n(n − 1)/2 karşılaştırma yapar.
= doğru
> Her geçişte kalan tüm elemanlara bakar.

? klasik
[29, 10, 14, 37, 13] dizisini seçmeli sıralama ve araya sokma sıralamasıyla sıralayınız; her adımdan sonraki diziyi yazınız. Her iki algoritmanın bu dizi için yaptığı yer değiştirme/kaydırma sayısını karşılaştırınız.
= Seçmeli: [10, 29, 14, 37, 13] → [10, 13, 14, 37, 29] → [10, 13, 14, 37, 29] (14 yerinde) → [10, 13, 14, 29, 37]; 3 gerçek yer değiştirme, 10 karşılaştırma. Araya sokma: 10 eklenir [10, 29, 14, 37, 13] → 14 [10, 14, 29, 37, 13] → 37 [10, 14, 29, 37, 13] → 13 [10, 13, 14, 29, 37]; toplam 5 kaydırma (10 için 1, 14 için 1, 13 için 3). Puanlama: seçmeli 4, araya sokma 4, karşılaştırma 2.
> Seçmeli sıralama yazma işlemi pahalı olan belleklerde (az yer değiştirdiği için) avantajlıdır.

? klasik
Aşağıdaki kod parçalarının adım sayısını n cinsinden bulunuz ve Big-O sınıflarını belirtiniz: (a) `i = 1..n` için `j = 1..n` için `k = 1..5` içte bir işlem; (b) `i = 1..n` için `j = i..n` içte bir işlem; (c) `i ← n; iken i > 1: i ← i / 2`; (d) `i = 1..n` için tek işlem, ardından ayrı bir `j = 1..n` döngüsü.
= (a) 5n² ⇒ O(n²) (n = 10 için 500). (b) n + (n − 1) + … + 1 = n(n + 1)/2 ⇒ O(n²). (c) Her turda i yarıya iner ⇒ yaklaşık log₂ n tur ⇒ O(log n). (d) n + n = 2n ⇒ O(n) (ardışık döngüler toplanır, iç içe döngüler çarpılır). Puanlama: her şık 2,5. {{neden: İç içe döngülerin tekrar sayılarını çarp ¦ Sabit katsayıyı atarak asimptotik sınıfı yaz ¦ İç döngünün azalan adım sayılarını Gauss toplamıyla birleştir ¦ En yüksek dereceli terimi alıp sabitleri at ¦  ¦ Bire inene dek bölme sayısını logaritmayla ifade et ¦ Logaritma tabanını atarak asimptotik sınıfı yaz ¦ Ardışık döngülerin adım sayılarını topla ¦ Sabit katsayıyı atarak asimptotik sınıfı yaz}}
> İç içe döngüler çarpılır, art arda döngüler toplanır.

? klasik
Saniyede 10⁸ işlem yapan bir bilgisayarda n = 10⁶ için O(log n), O(n), O(n log n) ve O(n²) algoritmaların yaklaşık sürelerini hesaplayınız (log tabanı 2). Sonuçları yorumlayınız.
= log₂ 10⁶ ≈ 20 işlem ⇒ 2 · 10⁻⁷ s. n = 10⁶ ⇒ 0,01 s. n log n ≈ 2 · 10⁷ ⇒ 0,2 s. n² = 10¹² ⇒ 10⁴ s ≈ 2,8 saat. Algoritma seçimi donanımdan çok daha etkilidir: O(n²)'den O(n log n)'e geçmek 50.000 kat hız kazandırırken 10 kat hızlı işlemci yalnızca 10 kat kazandırır. Puanlama: dört süre 2'şer, yorum 2. {{neden: n değerini logaritmik karmaşıklık ifadesine yerleştir ¦ İşlem sayısını işlemci hızına böl ¦ Doğrusal süreyi bul, ardından n ile log n değerini çarp ¦ İşlem sayısını hıza böl ve n² işlem sayısını bul ¦ Toplam işlem sayısını işlemci hızına bölüp saate çevir}}
> Büyük veride önce algoritmanın karmaşıklık sınıfına bakılır.

? klasik
Bir dizide verilen bir x değerinin kaç kez geçtiğini sayan algoritmanın sözde kodunu yazınız. [4, 7, 4, 2, 4, 9] dizisinde x = 4 için izleme tablosunu çıkarınız ve karmaşıklığını belirtiniz.
= sayac ← 0; i = 0..n − 1 için: eğer A[i] = x ise sayac ← sayac + 1; YAZ sayac. İzleme: i = 0 (4) sayac 1; i = 1 (7) 1; i = 2 (4) 2; i = 3 (2) 2; i = 4 (4) 3; i = 5 (9) 3 ⇒ çıktı 3. Tüm elemanlara bir kez bakılır ⇒ O(n). Puanlama: sözde kod 4, izleme 4, karmaşıklık 2.
> Sayma problemlerinde erken çıkış yapılamaz; dizinin tamamı taranmalıdır.

? klasik
Bir sayının asal olup olmadığını bulan iki algoritma düşünülmektedir: (A) 2'den n − 1'e kadar tüm sayılarla bölmeyi denemek, (B) yalnızca 2'den ⌊√n⌋'e kadar denemek. B'nin neden doğru olduğunu açıklayınız; n = 1.000.003 (asal) için her algoritmanın en kötü bölme sayısını yaklaşık olarak bulunuz ve karmaşıklıklarını yazınız.
= n bileşikse n = a · b ve a ≤ b olacak şekilde yazılırsa a ≤ √n olur; dolayısıyla √n'e kadar bir bölen yoksa daha büyük bir bölen de olamaz. A: n − 2 ≈ 10⁶ bölme ⇒ O(n). B: ⌊√1.000.003⌋ − 1 = 1000 − 1 = 999 bölme ⇒ O(√n). Puanlama: gerekçe 4, sayılar 2 + 2, karmaşıklıklar 2. {{neden: İkiden n eksi bire kadar denenen bölenleri say ¦ Sabit terimi atarak doğrusal karmaşıklığı yaz ¦ İkiden karekök tabanına kadar denenen bölenleri say ¦ Sabit terimi atarak karekök karmaşıklığı yaz}}
> Yalnızca 2 ve tek sayıları denemek sayıyı yaklaşık yarıya indirir ama sınıfı değiştirmez.

? klasik
Bir sınıftaki öğrencilerin notlarına göre harf notu veren (90+ AA, 80–89 BA, 70–79 BB, 60–69 CB, 50–59 CC, altı FF) algoritmanın akış diyagramını tarif ediniz ve sözde kodunu yazınız. Kaç karar adımı gerekir? 0–100 dışındaki girişleri nasıl ele alırsınız?
= OKU not; eğer not < 0 veya not > 100 ise YAZ "geçersiz"; değilse eğer not ≥ 90 ise AA, değilse eğer not ≥ 80 ise BA, değilse eğer ≥ 70 BB, ≥ 60 CB, ≥ 50 CC, değilse FF. Altı harf için 5 karar (ardışık eşkenar dörtgenler) + 1 geçerlilik kararı = 6 karar. Akış: Başla → OKU (paralelkenar) → geçerlilik (eşkenar dörtgen) → zincir kararlar → her dalda YAZ → Bitir. Puanlama: sözde kod 5, karar sayısı 2, geçerlilik denetimi 3.
> Koşullar büyükten küçüğe sıralandığında her kararda tek karşılaştırma yeterlidir.

## zor

? coktan
Kabarcık sıralamasının (erken durmalı) en iyi durum karmaşıklığı nedir?
* O(n)
- O(log n)
- O(n log n)
- O(n²)
- O(1)
> Sıralı dizide bir geçişte değişim olmaz ve durur.

? coktan
10⁶ elemanlı sıralı bir dizide ikili arama en kötü durumda kaç karşılaştırma yapar?
- 10
* 20
- 19
- 1000
- 500.000
> ⌊log₂ 10⁶⌋ + 1 = 20. {{neden: İkili aramanın en kötü durum karşılaştırma formülünü uygula}}

? coktan
Bir algoritma n = 1000 için 1 saniye sürüyor ve O(n²) karmaşıklıktadır. n = 4000 için yaklaşık ne kadar sürer?
- 4 s
- 8 s
* 16 s
- 64 s
- 2 s
> (4000/1000)² = 16. {{neden: Girdi boyutundaki artış oranının karesini al}}

? coktan
Hangi büyüme sıralaması doğrudur (yavaştan hızlıya)?
- n, log n, n², 2ⁿ
- log n, n log n, n, 2ⁿ, n²
- 1, n², n, log n
* log n, n, n log n, n², 2ⁿ
- n log n, n, log n, 1
> 2ⁿ en hızlı büyüyendir.

? coktan
İkili arama hangi algoritma tasarım yaklaşımının örneğidir?
- Açgözlü
- Dinamik programlama
- Kaba kuvvet
- Geri izleme
* Böl ve yönet
> Problemi her adımda yarıya böler.

? dy
O(n log n) karmaşıklıklı bir algoritma her girdi boyutunda O(n²) olandan daha hızlı çalışır.
= yanlış
> Küçük n'lerde sabit çarpanlar nedeniyle O(n²) daha hızlı olabilir.

? klasik
O(n²) bir algoritma n = 1000 için 0,5 s, O(n log₂ n) bir algoritma aynı n için 0,1 s sürmektedir. Her ikisinin n = 10⁶ için süresini tahmin ediniz. Ayrıca O(n²) algoritma ile 1 saatte işlenebilecek en büyük n'yi bulunuz.
= O(n²): (10⁶/10³)² = 10⁶ kat ⇒ 5 · 10⁵ s ≈ 5,8 gün. O(n log n): oran = (10⁶ · log₂ 10⁶)/(10³ · log₂ 10³) = 1000 · 20/10 ≈ 2000 kat ⇒ ≈ 200 s. 1 saat = 3600 s: n² oranı 3600/0,5 = 7200 ⇒ n = 1000 · √7200 ≈ 84.850. Puanlama: iki tahmin 3 + 3, en büyük n 4. {{neden: Girdi artış oranının karesiyle süre çarpanını bul ¦ Başlangıç süresini artış çarpanıyla çarpıp güne çevir ¦ Yeni ve eski n log n değerlerinin oranını al ¦ Süreyi oranla çarp ve bir saati başlangıç süresine böl ¦ Süre oranının karekökünü başlangıç n değeriyle çarp}}
> Ölçüm tabanlı tahminlerde karmaşıklık formülüyle oranlamak en güvenli yöntemdir.

? klasik
Aşağıdaki sözde kodun ne yaptığını izleme tablosuyla açıklayınız (n = 1234 için) ve karmaşıklığını sayının basamak sayısı cinsinden belirtiniz.
```
t ← 0
iken n > 0:
    t ← t * 10 + n mod 10
    n ← n div 10
YAZ t
```
= n = 1234, t = 0 → t = 4, n = 123 → t = 43, n = 12 → t = 432, n = 1 → t = 4321, n = 0 ⇒ çıktı 4321. Algoritma sayının basamaklarını ters çevirir. Döngü basamak sayısı d kadar döner ⇒ O(d) = O(log₁₀ n). Puanlama: izleme 5, açıklama 2, karmaşıklık 3. {{neden: Her adımda t'yi onla çarpıp son basamağı ekle, n'yi ona böl ¦  ¦  ¦ Basamak sayısını on tabanında logaritmayla ilişkilendir}}
> Bir sayının palindrom olup olmadığı t = n karşılaştırmasıyla kontrol edilebilir.

? klasik
Kabarcık sıralamasının (erken durmalı) en iyi, en kötü durum karşılaştırma ve yer değiştirme sayılarını n cinsinden bulunuz. n = 5 için [1, 2, 3, 4, 5] ve [5, 4, 3, 2, 1] dizilerinde bu sayıları hesaplayınız.
= En iyi (sıralı): tek geçiş, n − 1 karşılaştırma, 0 yer değiştirme ⇒ O(n). En kötü (ters sıralı): n − 1 geçiş, (n − 1) + … + 1 = n(n − 1)/2 karşılaştırma ve aynı sayıda yer değiştirme ⇒ O(n²). n = 5: sıralı dizide 4 karşılaştırma, 0 değişim; ters dizide 10 karşılaştırma, 10 değişim. Puanlama: genel formüller 6, sayısal örnekler 4. {{neden: Değişim olmayınca erken durma kuralıyla tek geçişte bitir ¦ Sabit terimi atarak asimptotik sınıfı yaz}}
> Ters sıralı dizide her eleman çifti bir kez ters durumdadır (10 ters çift).

? klasik
Bir sözlükte 1.000.000 sözcük alfabetik olarak sıralıdır. (a) Bir sözcüğü doğrusal ve ikili aramayla bulmak için en kötü karşılaştırma sayılarını bulunuz. (b) Günde 10⁵ arama yapılmaktadır ve her karşılaştırma 1 µs sürmektedir; iki yöntemin günlük toplam arama sürelerini hesaplayınız. (c) Yeni sözcük eklemenin sıralı dizide neden pahalı olduğunu açıklayınız.
= (a) Doğrusal 10⁶, ikili 20. (b) Doğrusal (en kötü): 10⁵ · 10⁶ · 10⁻⁶ s = 10⁵ s ≈ 27,8 saat (ortalama yarısı ≈ 13,9 saat); ikili: 10⁵ · 20 · 10⁻⁶ = 2 s. (c) Sıralılığı korumak için yeni sözcükten sonraki tüm elemanlar bir kaydırılmalıdır ⇒ O(n) (ortalama 500.000 kaydırma). Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Kaydırma sayısı dizi boyutuyla orantılı olduğundan doğrusal sınıfı yaz}}
> Hem hızlı arama hem hızlı ekleme için ikili arama ağaçları ve karma tablolar kullanılır (Veri Yapıları dersi).

? klasik
Bir dizinin elemanlarının hepsinin farklı olup olmadığını kontrol eden iki yöntem öneriniz: (A) her eleman çiftini karşılaştırma, (B) önce sıralayıp komşuları karşılaştırma. Her birinin sözde kodunu kısaca yazınız, karşılaştırma sayılarını n cinsinden bulunuz ve karmaşıklıklarını belirtiniz.
= (A) i = 0..n − 2, j = i + 1..n − 1: eğer A[i] = A[j] ise "tekrar var". Karşılaştırma n(n − 1)/2 ⇒ O(n²). (B) A'yı O(n log n) bir yöntemle sırala; i = 0..n − 2: eğer A[i] = A[i + 1] ise "tekrar var". Sıralama O(n log n) + n − 1 karşılaştırma ⇒ O(n log n). n = 10⁶ için A ≈ 5 · 10¹¹, B ≈ 2 · 10⁷ işlem. Puanlama: iki sözde kod 3 + 3, sayılar ve karmaşıklıklar 4.
> Ön işleme (sıralama) yaparak problemi kolaylaştırmak sık kullanılan bir tasarım tekniğidir.

? klasik
Bir problem için üç algoritmanın adım sayıları T₁(n) = 100n, T₂(n) = 2n², T₃(n) = 2ⁿ'dir. n = 10, 50 ve 100 için adım sayılarını karşılaştırınız. Hangi n değerinden sonra T₁ her zaman T₂'den küçüktür?
= n = 10: T₁ = 1000, T₂ = 200, T₃ = 1024. n = 50: T₁ = 5000, T₂ = 5000, T₃ ≈ 1,13 · 10¹⁵. n = 100: T₁ = 10⁴, T₂ = 2 · 10⁴, T₃ ≈ 1,27 · 10³⁰. 100n < 2n² ⇔ n > 50 ⇒ n > 50 için T₁ daha iyidir (n = 50'de eşit). Küçük n'de T₂, hatta n = 10'da T₃ bile T₁ ile yarışabilir; ancak büyüme hızı uzun vadede belirleyicidir. Puanlama: tablo 6, eşik 4. {{neden: İlk n değerini üç adım fonksiyonuna yerleştir ¦ İkinci n değerini üç adım fonksiyonuna yerleştir ¦ Üçüncü n değerini üç adım fonksiyonuna yerleştir ¦ İki tarafı pozitif n ve ikiye bölerek sadeleştir ¦ }}
> Big-O, "yeterince büyük n için" davranışı anlatır.

## orta

? klasik
1'den n'e kadar sayıların toplamını hesaplayan iki algoritma yazınız: (A) döngüyle tek tek toplama, (B) Gauss formülü n(n + 1)/2. Her birinin karmaşıklığını belirtiniz. Saniyede 10⁸ işlem yapan bir bilgisayarda n = 10¹⁰ için iki yöntemin sürelerini karşılaştırınız ve n = 100 için sonucu bulunuz.
= (A) toplam ← 0; i = 1..n için toplam ← toplam + i ⇒ n toplama ⇒ O(n). (B) toplam ← n · (n + 1) / 2 ⇒ sabit sayıda işlem ⇒ O(1). n = 10¹⁰: A ≈ 10¹⁰ / 10⁸ = 100 s; B anında (birkaç işlem). n = 100: 100 · 101 / 2 = 5050. Not: n = 10¹⁰ için sonuç ≈ 5 · 10¹⁹ olup 64 bitlik işaretli tam sayı sınırını (≈ 9,2 · 10¹⁸) aşar; daha büyük bir tür gerekir. Puanlama: iki algoritma 2 + 2, karmaşıklıklar 2, süreler 2, 5050 ve taşma notu 2. {{neden: Birikimli toplam için döngü algoritmasını yaz ¦  ¦ İşlem sayısı n ile orantılı olduğundan doğrusal sınıfı yaz ¦ Gauss toplam formülünü doğrudan uygula ¦  ¦ İşlem sayısı n'den bağımsız olduğundan sabit sınıfı yaz ¦ Döngü işlem sayısını işlemci hızına böl ¦ Verilen n değerini Gauss formülüne yerleştir}}
> Matematiksel bir kapalı formül, algoritmanın karmaşıklık sınıfını tamamen değiştirebilir.
