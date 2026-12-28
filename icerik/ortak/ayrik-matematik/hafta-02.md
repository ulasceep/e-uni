# 2. Hafta: Yüklem Mantığı ve Niceleyiciler

## kolay

? coktan
∀x P(x) ifadesi nasıl okunur?
- Bazı x'ler için P(x)
- Hiçbir x için P(x)
- Yalnızca bir x için P(x)
* Her x için P(x)
- P(x) yanlıştır
> ∀ evrensel niceleyicidir.

? coktan
∃x P(x) ifadesinin doğru olması için ne yeterlidir?
- Tüm x'ler için P(x)'in doğru olması
- Hiçbir x için P(x)'in doğru olmaması
- P(x)'in bir totoloji olması
- Tanım kümesinin sonsuz olması
* P(x)'i doğru yapan en az bir x bulunması
> Varlıksal ifade için tek örnek yeterlidir.

? coktan
¬∀x P(x) ifadesinin denki hangisidir?
* ∃x ¬P(x)
- ∀x ¬P(x)
- ∃x P(x)
- ¬∃x P(x)
- ∀x P(x)
> "Herkes için doğru değil" = "doğru olmadığı en az bir durum var".

? coktan
Tanım kümesi tam sayılar olmak üzere ∀x (x² ≥ 0) ifadesi nedir?
- Yanlış
* Doğru
- Önerme değil
- Tanım kümesine bağlı değil
- Belirsiz
> Her tam sayının karesi negatif değildir.

? coktan
P(x): "x > 3" yüklemi için P(2) nedir?
- Doğru
- Önerme değil
* Yanlış
- Belirsiz
- 3
> 2 > 3 yanlıştır.

? coktan
"Her öğrenci ödevini yaptı" önermesinin değili hangisidir?
- Hiçbir öğrenci ödevini yapmadı.
- Bazı öğrenciler ödevini yaptı.
- Her öğrenci ödevini yapmadı (hiçbiri).
* Ödevini yapmayan en az bir öğrenci var.
- Öğrenci yok.
> ¬∀x P(x) ≡ ∃x ¬P(x).

? dy
∀x ifadesini çürütmek için tek bir karşı örnek yeterlidir.
= doğru
> Tek bir x için yanlışsa "her x için" iddiası yanlıştır.

? dy
∃x ifadesini doğru yapan birkaç örnek bulmak, ∀x ifadesini kanıtlamak için de yeterlidir.
= yanlış
> Evrensel iddia için genel bir ispat gerekir; örnekler yeterli değildir.

? klasik
P(x): "x² < 10" yüklemi için tanım kümesi {1, 2, 3, 4} olsun. ∀x P(x) ve ∃x P(x) ifadelerinin doğruluk değerlerini gerekçesiyle bulunuz.
= P(1): 1 < 10 D; P(2): 4 < 10 D; P(3): 9 < 10 D; P(4): 16 < 10 Y. ∀x P(x) ≡ P(1) ∧ … ∧ P(4) = Y (karşı örnek x = 4). ∃x P(x) = D (ör. x = 1). Puanlama: değerler 4, ∀ 3, ∃ 3. {{neden: Tanım kümesindeki ilk elemanı yüklemde yerine koy ¦ İkinci elemanın karesini koşulla karşılaştır ¦ Üçüncü elemanın karesini koşulla karşılaştır ¦ Tek bir yanlış değer evrensel niceleyiciyi yanlışlar ¦ En az bir doğru değer varlıksal niceleyiciyi doğrular}}
> Sonlu tanım kümesinde ∀ büyük bir "ve", ∃ büyük bir "veya"dır.

? klasik
Niceleyicilerin değili için De Morgan kurallarını yazınız ve "Bazı öğrenciler sınavdan kaldı" önermesinin değilini hem sembolik hem Türkçe olarak yazınız.
= ¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x). Önerme: ∃x (Ö(x) ∧ K(x)). Değili: ∀x ¬(Ö(x) ∧ K(x)) ≡ ∀x (Ö(x) → ¬K(x)): "Hiçbir öğrenci sınavdan kalmadı" / "Her öğrenci sınavı geçti". Puanlama: kurallar 4, sembolik değil 3, Türkçe 3.
> ¬(A ∧ B) ≡ A → ¬B dönüşümü burada kullanılır.

? klasik
Ö(x): "x öğrenci", S(x): "x sınava girdi" olmak üzere şu cümleleri sembolik olarak yazınız: (a) Her öğrenci sınava girdi. (b) Bazı öğrenciler sınava girdi. (c) Hiçbir öğrenci sınava girmedi. (d) Bazı öğrenciler sınava girmedi.
= (a) ∀x (Ö(x) → S(x)) (b) ∃x (Ö(x) ∧ S(x)) (c) ∀x (Ö(x) → ¬S(x)) (d) ∃x (Ö(x) ∧ ¬S(x)). Puanlama: her şık 2,5.
> Evrensel niceleyiciyle →, varlıksal niceleyiciyle ∧ kullanılır.

? klasik
Tanım kümesi tam sayılar olmak üzere ∃x (x² = 2) ifadesinin doğruluğunu bulunuz. Tanım kümesi gerçek sayılar olursa sonuç nasıl değişir? Bu örnekten çıkarılacak dersi yazınız.
= Tam sayılarda x² = 2'yi sağlayan sayı yok (1² = 1, 2² = 4) ⇒ yanlış. Gerçek sayılarda x = √2 ⇒ doğru. Ders: niceleyicili ifadenin doğruluğu tanım kümesine bağlıdır; tanım kümesi her zaman belirtilmelidir. Puanlama: tam sayılar 4, gerçek sayılar 3, ders 3. {{neden: Ardışık tam sayı kareleri arasında kök kalmadığını göster ¦ Tanım kümesinde sağlayan eleman olmadığından varlıksal önerme yanlıştır ¦ Denklemi sağlayan gerçek sayı örneğini ver ¦ Sağlayan bir gerçek sayı bulunduğundan önerme doğrudur}}
> Aynı yüklem farklı evrenlerde farklı doğruluk değeri alabilir.

? klasik
Python'da `all()` ve `any()` fonksiyonlarının ∀ ve ∃ niceleyicileriyle ilişkisini açıklayınız. `all([])` ve `any([])` neden sırasıyla True ve False döndürür?
= all(P(x) for x in L) ≡ ∀x ∈ L P(x); any(...) ≡ ∃x ∈ L P(x). Boş kümede ∀ ifadesini yanlışlayacak karşı örnek olmadığından ∀ doğrudur ("boş yere doğru"); ∃ için de doğru yapan bir örnek olmadığından ∃ yanlıştır. Puanlama: eşleştirme 4, boş küme açıklaması 6.
> Bu kural, döngüyle "hepsi mi?" kontrolünde başlangıç değerinin True, "herhangi biri mi?" kontrolünde False olmasıyla aynıdır.

## orta

? coktan
Tanım kümesi tam sayılar olmak üzere ∀x ∃y (x + y = 0) ifadesi nedir?
- Yanlış
- Önerme değil
- Yalnızca pozitifler için doğru
- Belirsiz
* Doğru
> Her x için y = −x seçilebilir.

? coktan
Tanım kümesi tam sayılar olmak üzere ∃y ∀x (x + y = 0) ifadesi nedir?
* Yanlış
- Doğru
- Önerme değil
- y = 0 için doğru
- Belirsiz
> Tek bir y'nin tüm x'ler için x + y = 0 yapması mümkün değildir.

? coktan
"Her pozitif x için x² > 0" önermesinin doğru sembolik gösterimi hangisidir?
- ∀x (x > 0 ∧ x² > 0)
* ∀x (x > 0 → x² > 0)
- ∃x (x > 0 ∧ x² > 0)
- ∃x (x > 0 → x² > 0)
- ∀x (x² > 0 → x > 0)
> Kısıtlı evrensel niceleyicide koşul → ile bağlanır.

? coktan
¬∃x (P(x) ∧ Q(x)) ifadesinin denki hangisidir?
- ∃x (¬P(x) ∧ ¬Q(x))
- ∀x (P(x) ∧ ¬Q(x))
* ∀x (P(x) → ¬Q(x))
- ∃x (P(x) → Q(x))
- ∀x (¬P(x) ∧ ¬Q(x))
> ∀x ¬(P ∧ Q) ≡ ∀x (¬P ∨ ¬Q) ≡ ∀x (P → ¬Q).

? coktan
A(x, y): "x, y'yi tanıyor" olmak üzere "Herkesin tanıdığı biri var" cümlesinin gösterimi hangisidir?
- ∀x ∃y A(x, y)
- ∀x ∀y A(x, y)
- ∃x ∃y A(x, y)
* ∃y ∀x A(x, y)
- ∀y ∃x A(x, y)
> Tek bir y kişisi var ve herkes onu tanıyor.

? coktan
Pozitif tam sayılarda ∃x ∀y (x ≤ y) ifadesi nedir?
- Yanlış
- Önerme değil
- Yalnızca sonlu kümelerde doğru
- Belirsiz
* Doğru (x = 1)
> 1 tüm pozitif tam sayılardan küçük veya eşittir.

? dy
∀x ∀y P(x, y) ile ∀y ∀x P(x, y) her zaman denktir.
= doğru
> Aynı türden niceleyiciler yer değiştirebilir.

? dy
∀x ∃y P(x, y) ile ∃y ∀x P(x, y) her zaman denktir.
= yanlış
> Farklı türler yer değiştirince anlam değişir; ∃y ∀x daha güçlü bir iddiadır.

? klasik
Tanım kümesi tam sayılar olmak üzere ∀x ∃y (x + y = 0) ve ∃y ∀x (x + y = 0) ifadelerinin anlamlarını ve doğruluk değerlerini açıklayınız.
= ∀x ∃y: her x için ona bağlı bir y bulunabilir; y = −x seçilir ⇒ doğru (her sayının toplamsal tersi var). ∃y ∀x: tüm x'ler için aynı tek y çalışmalı; x = 0 için y = 0, x = 1 için y = −1 gerekir ⇒ tek y yok ⇒ yanlış. Puanlama: iki anlam 3+3, doğruluklar 2+2. {{neden: Farklı x değerleri farklı y gerektirdiğinden ortak y bulunamaz ¦ Tüm x'ler için geçerli tek y olmadığından önerme yanlıştır}}
> ∀x∃y'de y, x'in fonksiyonu olabilir; ∃y∀x'te olamaz.

? klasik
∀x ∃y (x < y) ifadesinin değilini niceleyicileri içeri iterek adım adım yazınız; tanım kümesi doğal sayılar olmak üzere asıl ifadenin ve değilinin doğruluğunu belirtiniz.
= ¬∀x ∃y (x < y) ≡ ∃x ¬∃y (x < y) ≡ ∃x ∀y ¬(x < y) ≡ ∃x ∀y (x ≥ y). Asıl ifade ∀x ∃y (x < y): her doğal sayıdan büyük bir doğal sayı vardır ⇒ doğru. Dolayısıyla değili (∃x ∀y (x ≥ y), "en büyük doğal sayı vardır") yanlıştır. Puanlama: adımlar 6, doğruluklar 4.
> Her niceleyici çevrilir, en sonda yüklem olumsuzlanır.

? klasik
A(x, y): "x, y'yi sever" olmak üzere şu cümleleri sembolik yazınız: (a) Herkes birini sever. (b) Herkesin sevdiği biri vardır. (c) Herkesi seven biri vardır. (d) Hiç kimse herkesi sevmez.
= (a) ∀x ∃y A(x, y) (b) ∃y ∀x A(x, y) (c) ∃x ∀y A(x, y) (d) ¬∃x ∀y A(x, y) ≡ ∀x ∃y ¬A(x, y). Puanlama: her şık 2,5.
> (a) ve (b) arasındaki fark yalnızca niceleyici sırasıdır.

? klasik
"Her n doğal sayısı için n² + n + 41 asaldır" iddiasını değerlendiriniz. n = 0, 1, 2 için değerleri hesaplayıp bir karşı örnek bulunuz.
= n = 0: 41; n = 1: 43; n = 2: 47 (asal). n = 0…39 için asal çıkar, ancak n = 40: 1600 + 40 + 41 = 1681 = 41² asal değil ⇒ iddia yanlış. (n = 41 de karşı örnek: 41 · 43.) Puanlama: üç değer 3, karşı örnek ve hesap 5, sonuç 2. {{neden: İlk doğal sayıyı ifadede yerine koy ¦ Sıradaki doğal sayıyı ifadede yerine koy ¦ Sonraki değeri yerine koyup asallığını kontrol et ¦ Asallığı bozan karşı örneği tam kare olarak çarpanlara ayır ¦ Tek bir karşı örnek evrensel iddiayı çürütür ¦ }}
> Çok sayıda doğru örnek, evrensel bir iddiayı kanıtlamaz.

? klasik
Kısıtlı niceleyicilerde neden ∀ ile "→", ∃ ile "∧" kullanıldığını açıklayınız. ∀x (Ö(x) ∧ S(x)) ve ∃x (Ö(x) → S(x)) ifadelerinin yanlış anlamlarını gösteriniz.
= ∀x (Ö(x) → S(x)): yalnızca öğrenciler için S istenir; öğrenci olmayanlar için koşul boş yere doğrudur. ∀x (Ö(x) ∧ S(x)) ise "herkes öğrencidir ve sınava girdi" der — çok güçlü ve yanlış bir iddia. ∃x (Ö(x) ∧ S(x)): sınava giren bir öğrenci var. ∃x (Ö(x) → S(x)) ise öğrenci olmayan herhangi biri (Ö yanlış) tarafından doğru yapılır — neredeyse hiçbir şey söylemez. Puanlama: doğru kullanım 4, iki yanlış anlam 3+3.
> Bu, mantık çevirilerinde en sık yapılan hatadır.

## zor

? coktan
Tanım kümesi gerçek sayılar olmak üzere ∀x ∃y (y² = x) ifadesi nedir?
* Yanlış (negatif x için y yok)
- Doğru
- Önerme değil
- Yalnızca tam sayılarda doğru
- Belirsiz
> x = −1 için y² = −1'i sağlayan gerçek y yoktur.

? coktan
¬∀x ∃y ∀z P(x, y, z) ifadesinin denki hangisidir?
- ∀x ∃y ∀z ¬P(x, y, z)
* ∃x ∀y ∃z ¬P(x, y, z)
- ∃x ∃y ∃z ¬P(x, y, z)
- ∀x ∀y ∀z ¬P(x, y, z)
- ∃x ∀y ∀z ¬P(x, y, z)
> Her niceleyici çevrilir, yüklem olumsuzlanır.

? coktan
Bir f fonksiyonunun limitinin tanımında "∀ε > 0 ∃δ > 0 …" ifadesindeki niceleyici sırası değiştirilip "∃δ > 0 ∀ε > 0 …" yazılırsa ne olur?
- Anlam değişmez
- İfade her zaman doğru olur
* δ artık ε'a bağlı seçilemez; ifade çok daha güçlü (genellikle farklı) bir iddiaya dönüşür
- İfade önerme olmaktan çıkar
- Yalnızca sürekli fonksiyonlar için anlam değişir
> ∀∃ sırası, ikinci değişkenin birincisine bağlı seçilmesine izin verir.

? coktan
Tanım kümesi boş küme ise ∀x P(x) ve ∃x P(x) ifadelerinin değerleri nedir?
- İkisi de doğru
- İkisi de yanlış
- ∀ yanlış, ∃ doğru
* ∀ doğru, ∃ yanlış
- İkisi de önerme değil
> Boş kümede karşı örnek de örnek de yoktur.

? coktan
"Bir sayı asal ise ve 2'den büyükse tektir" önermesinin sembolik gösterimi hangisidir (A(x): asal, T(x): tek)?
- ∃x (A(x) ∧ x > 2 ∧ T(x))
- ∀x (A(x) ∧ x > 2 ∧ T(x))
- ∀x (T(x) → A(x) ∧ x > 2)
- ∃x ((A(x) ∧ x > 2) → T(x))
* ∀x ((A(x) ∧ x > 2) → T(x))
> Genel bir kural evrensel niceleyici ve koşulla yazılır.

? coktan
Tanım kümesi {1, 2, 3} olmak üzere ∃x ∀y (x · y = y) ifadesi nedir?
* Doğru (x = 1)
- Yanlış
- Önerme değil
- Yalnızca y = 1 için doğru
- Belirsiz
> 1, çarpmanın etkisiz elemanıdır.

? dy
∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x) denkliği her zaman doğrudur.
= doğru
> ∃ ile ∨ dağılır (∀ ile ∧ dağıldığı gibi); ancak ∃ ∧ üzerine, ∀ ∨ üzerine dağılmaz.

? klasik
∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x) denkliğinin doğru, ∀x (P(x) ∨ Q(x)) ≡ ∀x P(x) ∨ ∀x Q(x) denkliğinin ise yanlış olduğunu bir karşı örnekle gösteriniz.
= Birinci: her x için hem P hem Q doğruysa P her x için, Q her x için doğrudur; tersi de geçerlidir ⇒ denk. İkinci için karşı örnek: tanım kümesi tam sayılar, P(x): x çift, Q(x): x tek. Her tam sayı çift veya tektir ⇒ ∀x (P ∨ Q) doğru; ama ∀x P(x) (her sayı çift) ve ∀x Q(x) (her sayı tek) yanlış ⇒ sağ taraf yanlış. Puanlama: birinci gerekçe 4, karşı örnek 6.
> ∀ yalnızca ∧ üzerine, ∃ yalnızca ∨ üzerine dağılır.

? klasik
Bir fonksiyonun birebir olmasının tanımı "∀a ∀b (f(a) = f(b) → a = b)" şeklindedir. Bu tanımın değilini adım adım yazıp Türkçe olarak ifade ediniz; f(x) = x² (tam sayılarda) için değilin doğru olduğunu gösteriniz.
= ¬∀a ∀b (f(a) = f(b) → a = b) ≡ ∃a ∃b ¬(f(a) = f(b) → a = b) ≡ ∃a ∃b (f(a) = f(b) ∧ a ≠ b). Türkçe: "Görüntüleri aynı olan iki farklı eleman vardır." f(x) = x²: a = 2, b = −2 için f(2) = f(−2) = 4 ve 2 ≠ −2 ⇒ değil doğrudur, f birebir değildir. Puanlama: adımlar 5, Türkçe 2, örnek 3. {{neden: Niceleyici değilleme ve koşul değilleme kurallarını sırayla uygula ¦ Karşı örnek değil önermesini doğruladığından birebirlik bozulur}}
> ¬(p → q) ≡ p ∧ ¬q dönüşümü niceleyicili ifadelerde de kullanılır.

? klasik
Tanım kümesi bir sınıftaki öğrenciler, C(x): "x'in bilgisayarı var", A(x, y): "x ile y arkadaştır" olsun. Şu cümleleri sembolik yazınız: (a) Her öğrencinin bilgisayarı var ya da bilgisayarı olan bir arkadaşı var. (b) Sınıfta herkesle arkadaş olan bir öğrenci var. (c) Bütün arkadaşlarının bilgisayarı olan bir öğrenci yoktur.
= (a) ∀x (C(x) ∨ ∃y (A(x, y) ∧ C(y))) (b) ∃x ∀y (x ≠ y → A(x, y)) (c) ¬∃x ∀y (A(x, y) → C(y)) ≡ ∀x ∃y (A(x, y) ∧ ¬C(y)). Puanlama: (a) 4, (b) 3, (c) 3.
> (b)'de "kendisiyle arkadaş olmak" durumunu dışlamak için x ≠ y koşulu eklenir.

? klasik
"Her ε > 0 için öyle bir N vardır ki her n > N için |aₙ − L| < ε" (dizinin L'ye yakınsaması) ifadesini sembolik yazınız ve değilini (dizinin L'ye yakınsamaması) niceleyicileri çevirerek yazınız.
= ∀ε > 0 ∃N ∀n > N (|aₙ − L| < ε). Değil: ∃ε > 0 ∀N ∃n > N (|aₙ − L| ≥ ε). Türkçe: öyle bir ε vardır ki ne kadar büyük N seçilse de N'den sonra L'ye ε'dan uzak kalan bir terim bulunur. Puanlama: sembolik ifade 4, değil 4, Türkçe 2. {{neden: Yakınsama tanımını evrensel ve varlıksal niceleyicilerle yaz ¦ Niceleyicileri tersine çevir ve içteki eşitsizliğin değilini al}}
> Kısıtlı niceleyiciler (ε > 0, n > N) değil alınırken koşulları korunur; yalnızca niceleyici türü değişir.

? klasik
Tanım kümesi {1, 2, 3, 4} olmak üzere aşağıdaki ifadelerin doğruluk değerlerini bulunuz: (a) ∀x (x + 1 > x) (b) ∀x (x² > x) (c) ∃x (x² = x) (d) ∀x ∃y (y > x) (e) ∃x ∀y (y ≤ x)
= (a) Doğru. (b) Yanlış (x = 1: 1 > 1 değil). (c) Doğru (x = 1). (d) Yanlış (x = 4 için kümede daha büyük y yok). (e) Doğru (x = 4 en büyük eleman). Puanlama: her şık 2. {{neden: Evrensel önermeyi çürüten karşı örneği göster ¦ Varlıksal önermeyi sağlayan bir örnek ver ¦ En büyük eleman için daha büyük y bulunamadığını göster ¦ Tüm elemanlardan büyük veya eşit olan elemanı seç}}
> (d) doğal sayılarda doğrudur ama sonlu kümede yanlıştır: tanım kümesinin etkisi.

## kolay

? klasik
Yüklem ile önerme arasındaki farkı açıklayınız. P(x): "x asal sayıdır" yüklemi için P(7), P(9) ve ∃x P(x) (tanım kümesi doğal sayılar) ifadelerinin doğruluk değerlerini yazınız.
= Önerme kendi başına doğru ya da yanlıştır; yüklem değişken içerir ve ancak değişkene değer verilince (veya niceleyiciyle bağlanınca) önerme olur. P(7) doğru, P(9) yanlış (9 = 3 · 3), ∃x P(x) doğru (ör. 2). Puanlama: fark 4, üç değer 2'şer.
> P(x) tek başına önerme değildir; P(7) ve ∃x P(x) önermedir.

? klasik
Tanım kümesi {−1, 0, 1} olmak üzere ∀x (x² = x) ve ∃x (x² = x) ifadelerini, ∀'ı "ve", ∃'yi "veya" zinciri olarak açıp değerlendiriniz.
= ∀x (x² = x) ≡ ((−1)² = −1) ∧ (0² = 0) ∧ (1² = 1) ≡ Y ∧ D ∧ D = Y. ∃x (x² = x) ≡ Y ∨ D ∨ D = D. Puanlama: açılımlar 3+3, değerler 2+2.
> Sonlu tanım kümelerinde niceleyiciler bağlaçlara dönüştürülebilir.

## orta

? klasik
"Her bilgisayar mühendisliği öğrencisi en az bir programlama dili bilir" cümlesini B(x): "x bilgisayar mühendisliği öğrencisi", D(y): "y bir programlama dili", K(x, y): "x, y'yi bilir" yüklemleriyle yazınız; değilini sembolik ve Türkçe olarak ifade ediniz.
= ∀x (B(x) → ∃y (D(y) ∧ K(x, y))). Değil: ∃x (B(x) ∧ ∀y (D(y) → ¬K(x, y))). Türkçe: "Hiçbir programlama dilini bilmeyen bir bilgisayar mühendisliği öğrencisi vardır." Puanlama: ifade 4, değil 4, Türkçe 2.
> ¬(A → B) ≡ A ∧ ¬B ve ¬∃y (C ∧ D) ≡ ∀y (C → ¬D) dönüşümleri birlikte kullanılır.

? klasik
Tanım kümesi gerçek sayılar olmak üzere ∀x ∃y (x · y = 1) ve ∀x (x ≠ 0 → ∃y (x · y = 1)) ifadelerinin doğruluk değerlerini bulunuz ve farkı açıklayınız.
= Birinci yanlış: x = 0 için 0 · y = 1'i sağlayan y yoktur (karşı örnek). İkinci doğru: sıfırdan farklı her x için y = 1/x vardır. Fark, sıfırın kısıtlı niceleyiciyle dışlanmasıdır. Puanlama: birinci 4, ikinci 4, açıklama 2.
> Kısıtlı niceleyiciler matematiksel ifadelerin doğru kapsamla yazılmasını sağlar.

? klasik
Bir programda `all(x > 0 for x in L)` ifadesi False döndürdü. Bu sonuçtan L hakkında ne söylenebilir? `not any(x <= 0 for x in L)` ifadesinin aynı sonucu verip vermeyeceğini niceleyici kurallarıyla açıklayınız.
= all False ⇒ ¬∀x (x > 0) ≡ ∃x (x ≤ 0): L'de en az bir pozitif olmayan eleman vardır. not any(x <= 0) ≡ ¬∃x (x ≤ 0) ≡ ∀x (x > 0) — bu all(x > 0) ile aynı ifadedir, dolayısıyla o da False döndürür (boş listede ikisi de True). Puanlama: çıkarım 4, denklik 4, boş liste notu 2.
> all ve any, De Morgan kurallarıyla birbirine dönüştürülebilir.
