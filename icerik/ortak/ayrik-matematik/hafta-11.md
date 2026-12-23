# 11. Hafta: Bağıntılar ve Özellikleri

## kolay

? coktan
|A| = 3 ise A üzerinde kaç farklı bağıntı tanımlanabilir?
- 9
- 8
- 64
- 27
* 512
> 2^(3²) = 2⁹. {{neden: Kartezyen çarpımın alt küme sayısını bağıntı sayısı olarak yaz}}

? coktan
ℤ üzerindeki ≤ bağıntısı için hangisi YANLIŞTIR?
* Simetriktir
- Yansıyandır
- Ters simetriktir
- Geçişmelidir
- Bir kısmi sıralamadır
> 1 ≤ 2 ama 2 ≤ 1 değil.

? coktan
Bir bağıntının matrisinde köşegenin tamamı 1 ise bağıntı hangi özelliğe sahiptir?
- Simetrik
* Yansıyan
- Ters simetrik
- Geçişmeli
- Fonksiyon
> Her a için (a, a) ∈ R.

? coktan
Bağıntı matrisi M için M = Mᵀ olması hangi özelliği gösterir?
- Yansıma
- Ters simetri
* Simetri
- Geçişme
- Yansımasızlık
> (i, j) ve (j, i) girdileri eşittir.

? coktan
R = {(1, 2), (2, 3), (3, 4)} ise R² nedir?
- {(1, 2), (2, 3)}
- {(1, 4)}
- {(1, 3), (2, 4), (1, 4)}
* {(1, 3), (2, 4)}
- ∅
> İki adımda ulaşılanlar.

? dy
Boş bağıntı (A ≠ ∅ üzerinde) simetrik ve geçişmelidir ama yansıyan değildir.
= doğru
> Simetri ve geçişme koşulları boş yere doğrudur; yansıma için (a, a) gerekir.

? klasik
A = {1, 2, 3, 4} üzerinde R = {(a, b) | a, b'yi böler} bağıntısını sıralı ikililerle, matrisle ve yönlü grafın tarifiyle gösteriniz.
= R = {(1,1), (1,2), (1,3), (1,4), (2,2), (2,4), (3,3), (4,4)}. Matris (satır = a, sütun = b): 1: [1 1 1 1], 2: [0 1 0 1], 3: [0 0 1 0], 4: [0 0 0 1]. Graf: her düğümde döngü; 1 → 2, 1 → 3, 1 → 4, 2 → 4 okları. Puanlama: küme 4, matris 3, graf 3. {{neden: Bölünebilme koşulunu sağlayan tüm sıralı ikilileri listele}}
> Matrisin köşegen altının sıfır olması, ters simetriyi ve "küçük böler büyüğü" yapısını gösterir.

? klasik
Yansıma, simetri, ters simetri ve geçişme özelliklerini mantık sembolleriyle tanımlayınız; her biri için yönlü grafta nasıl tanınacağını yazınız.
= Yansıma: ∀a (a, a) ∈ R — her düğümde döngü. Simetri: ∀a∀b ((a, b) ∈ R → (b, a) ∈ R) — her okun ters yönlüsü de var. Ters simetri: ∀a∀b ((a, b) ∈ R ∧ (b, a) ∈ R → a = b) — farklı iki düğüm arasında çift yönlü ok yok. Geçişme: ∀a∀b∀c ((a, b) ∈ R ∧ (b, c) ∈ R → (a, c) ∈ R) — a → b → c yolu varsa a → c oku da var. Puanlama: her özellik 2,5.
> Özelliği bozan tek bir örnek, özelliğin olmadığını göstermek için yeterlidir.

? klasik
ℤ üzerindeki şu bağıntıların yansıma, simetri, ters simetri ve geçişme özelliklerini belirleyiniz: (a) a < b (b) a = b (c) a ≤ b.
= (a) <: yansıyan değil (1 < 1 yanlış); simetrik değil (1 < 2, 2 < 1 değil); ters simetrik (a < b ve b < a hiç olmaz, boş yere doğru); geçişmeli. (b) =: dört özelliğin hepsi. (c) ≤: yansıyan, simetrik değil, ters simetrik (a ≤ b ve b ≤ a ⇒ a = b), geçişmeli. Puanlama: (a) 4, (b) 2, (c) 4. {{neden: Karşı örnekle yansıma özelliğinin sağlanmadığını göster ¦ Karşı örnekle simetri özelliğinin sağlanmadığını göster}}
> = bağıntısı hem simetrik hem ters simetrik olabilen nadir örneklerdendir.

? klasik
A = {1, 2, 3} üzerinde R = {(1, 2), (2, 3), (3, 1)} için ters bağıntı R⁻¹'i ve R⁻¹ ∘ R bileşkesini bulunuz.
= R⁻¹ = {(2, 1), (3, 2), (1, 3)}. R⁻¹ ∘ R: önce R, sonra R⁻¹. 1 →R 2 →R⁻¹ 1 ⇒ (1, 1); 2 →R 3 →R⁻¹ 2 ⇒ (2, 2); 3 →R 1 →R⁻¹ 3 ⇒ (3, 3). R⁻¹ ∘ R = {(1, 1), (2, 2), (3, 3)} (birim bağıntı). Puanlama: ters 4, bileşke 6. {{neden: Bileşke için önce R ardından ters bağıntı yolunu izle ¦ İlk çifti yaz ve ikinci eleman için yolu izle ¦ İkinci çifti yaz ve üçüncü eleman için yolu izle ¦ Üçüncü elemanın görüntüsünü çift olarak yaz ¦ Elde edilen tüm çiftleri toplayıp birim bağıntıyı belirt}}
> R bir birebir-örten fonksiyon olduğundan bileşke birim bağıntı çıkar.

? klasik
R = {(1, 2), (2, 3), (3, 4)} (A = {1, 2, 3, 4}) için R², R³, R⁴'ü bulunuz ve her birinin anlamını yönlü grafta açıklayınız.
= R² = {(1, 3), (2, 4)}: tam 2 adımda ulaşılan çiftler. R³ = {(1, 4)}: tam 3 adımda. R⁴ = ∅: 4 adımlık yol yok. Puanlama: R² 4, R³ 3, R⁴ 1, yorum 2. {{neden: İki adımlık geçişleri birleştirerek bileşkeyi oluştur ¦ Üç adımlık geçişleri izleyerek bileşkeyi oluştur ¦ Dört adımlık yol bulunmadığından boş küme yaz}}
> Rⁿ, n uzunluğunda yolların uç noktalarıdır.

## orta

? coktan
A = {1, 2, 3, 4} üzerinde R = {(1,1), (1,2), (2,1), (2,2), (3,4), (4,1), (4,4)} bağıntısı hangi özelliğe sahiptir?
- Yansıyan
- Simetrik
- Ters simetrik
- Geçişmeli
* Bu dört özellikten hiçbirine
> (3,3) yok; (3,4) var (4,3) yok; (1,2),(2,1); (3,4),(4,1) var (3,1) yok.

? coktan
|A| = 3 ise A üzerindeki simetrik bağıntıların sayısı kaçtır?
* 64
- 512
- 8
- 216
- 27
> Köşegen (3) + üst üçgen (3) serbest: 2⁶.

? coktan
R = {(1, 2), (2, 1), (2, 3)} bağıntısının (A = {1, 2, 3}) geçişmeli kapanışı kaç eleman içerir?
- 3
* 6
- 4
- 5
- 9
> {(1,1), (1,2), (1,3), (2,1), (2,2), (2,3)}.

? coktan
R ve S simetrik ise aşağıdakilerden hangisi her zaman simetriktir?
- R ∪ {(1, 2)}
- S ∘ R
* R ∩ S
- R ∘ S
- R × S
> (a, b) ∈ R ∩ S ⇒ (b, a) her ikisinde de vardır. Bileşke simetrik olmayabilir.

? coktan
Bir bağıntının yansımalı kapanışı nasıl elde edilir?
- R ∪ R⁻¹
- R ∪ R²
- R ∩ R⁻¹
* R ∪ {(a, a) | a ∈ A}
- R ∘ R
> Eksik döngüler eklenir.

? dy
Bir bağıntı hem simetrik hem ters simetrik olabilir.
= doğru
> Örneğin eşitlik bağıntısı veya boş bağıntı.

? klasik
A = {1, 2, 3, 4} üzerinde R = {(1,1), (1,2), (2,1), (2,2), (3,4), (4,1), (4,4)} bağıntısının yansıma, simetri, ters simetri ve geçişme özelliklerini karşı örneklerle inceleyiniz.
= Yansıyan değil: (3, 3) ∉ R. Simetrik değil: (3, 4) ∈ R, (4, 3) ∉ R. Ters simetrik değil: (1, 2), (2, 1) ∈ R ve 1 ≠ 2. Geçişmeli değil: (3, 4), (4, 1) ∈ R ama (3, 1) ∉ R. Puanlama: her özellik 2,5.
> Her "değil" yanıtı somut bir karşı örnekle desteklenmelidir.

? klasik
ℤ üzerinde a R b ⇔ a − b çift sayıdır bağıntısının yansıyan, simetrik ve geçişmeli olduğunu ispatlayınız. Ters simetrik midir?
= Yansıma: a − a = 0 = 2 · 0 çift. Simetri: a − b = 2k ⇒ b − a = 2(−k) çift. Geçişme: a − b = 2k, b − c = 2m ⇒ a − c = 2(k + m) çift. Ters simetrik değil: 0 R 2 ve 2 R 0 ama 0 ≠ 2. Puanlama: her özellik 2,5. {{neden: Farkın çift olduğunu göstererek yansımayı kanıtla ¦ Çift sayı tanımını a ve b farkı için yaz ¦ Denklemi eksiyle çarpıp simetriyi kanıtla ¦ İki çift için çift sayı tanımını yaz ¦ İki denklemi taraf tarafa toplayarak geçişmeyi kanıtla ¦ Karşı örnekle ters simetrinin bozulduğunu göster}}
> Bu bağıntı bir denklik bağıntısıdır (mod 2); sınıfları çiftler ve teklerdir.

? klasik
|A| = n olan bir küme üzerinde (a) yansıyan, (b) simetrik, (c) hem yansıyan hem simetrik bağıntıların sayısını bulunuz; n = 3 için değerleri hesaplayınız.
= Matris n × n. (a) Köşegen 1'e sabit, kalan n² − n girdi serbest: 2^(n² − n); n = 3: 2⁶ = 64. (b) Köşegen (n) ve üst üçgen (n(n − 1)/2) girdileri serbest, alt üçgen bunlarla belirlenir: 2^(n(n + 1)/2); n = 3: 64. (c) Köşegen sabit, yalnızca üst üçgen serbest: 2^(n(n − 1)/2); n = 3: 8. Puanlama: (a) 3, (b) 4, (c) 3. {{neden: Verilen n değerini simetrik bağıntı formülünde yerine koy ¦ Sabit köşegen dışında yalnız üst üçgen seçimlerini say ¦ Verilen n değerini bu formülde yerine koy}}
> Bağıntı saymak, matristeki serbest girdileri saymaktır.

? klasik
R = {(1, 2), (2, 1), (2, 3)} (A = {1, 2, 3}) bağıntısının yansımalı, simetrik ve geçişmeli kapanışlarını bulunuz.
= Yansımalı: R ∪ {(1,1), (2,2), (3,3)} = {(1,1), (1,2), (2,1), (2,2), (2,3), (3,3)}. Simetrik: R ∪ R⁻¹ = {(1,2), (2,1), (2,3), (3,2)}. Geçişmeli: R² = {(1,1), (1,3), (2,2)}, R³ = {(1,2), (2,1), (2,3)} ⊆ öncekiler. R* = {(1,1), (1,2), (1,3), (2,1), (2,2), (2,3)}. Puanlama: yansımalı 3, simetrik 3, geçişmeli 4. {{neden: Eksik köşegen ikililerini bağıntıya ekleyerek yansımalı kapanışı kur ¦ Her ikilinin tersini ekleyerek simetrik kapanışı kur ¦ Yeni ikili kalmayana dek bağıntı kuvvetlerini oluştur ¦ Tüm kuvvetlerin birleşimini geçişmeli kapanış olarak yaz}}
> 3'ten çıkan ok olmadığı için (3, x) çiftleri geçişmeli kapanışa girmez.

? klasik
R ve S, A üzerinde geçişmeli bağıntılar ise R ∩ S'nin geçişmeli olduğunu ispatlayınız. R ∪ S'nin geçişmeli olmayabileceğini bir örnekle gösteriniz.
= (a, b), (b, c) ∈ R ∩ S ⇒ ikisi de R'de ⇒ (a, c) ∈ R (R geçişmeli); ikisi de S'de ⇒ (a, c) ∈ S. Dolayısıyla (a, c) ∈ R ∩ S. ∎ Karşı örnek: A = {1, 2, 3}, R = {(1, 2)}, S = {(2, 3)} (ikisi de geçişmeli). R ∪ S = {(1, 2), (2, 3)} geçişmeli değil: (1, 3) yok. Puanlama: ispat 6, karşı örnek 4. {{neden: Kesişimden geçişme hipotezine uygun iki ikili al ¦ Kesişim tanımından ikililerin R kümesinde olduğunu belirt ¦ R geçişmeli olduğundan sonucu yaz ve S için aynı adımı başlat ¦ S geçişmeli olduğundan sonucu kesişime taşıyıp karşı örneği kur ¦ Birleşimde eksik ikiliyi göstererek geçişmesizliği kanıtla}}
> Geçişmeli kapanış, R'yi içeren tüm geçişmeli bağıntıların kesişimidir.

? klasik
R ⊆ A × B ve S ⊆ B × C bağıntıları için S ∘ R bileşkesini tanımlayınız. A = {1, 2, 3}, B = {x, y}, C = {p, q} için R = {(1, x), (2, x), (3, y)} ve S = {(x, q), (y, p), (y, q)} ise S ∘ R'yi bulunuz.
= S ∘ R = {(a, c) | ∃b ∈ B: (a, b) ∈ R ∧ (b, c) ∈ S}. 1 → x → q ⇒ (1, q); 2 → x → q ⇒ (2, q); 3 → y → p, q ⇒ (3, p), (3, q). S ∘ R = {(1, q), (2, q), (3, p), (3, q)}. Puanlama: tanım 4, hesap 6. {{neden: Bileşke bağıntının küme kurucu tanımını yaz ¦ İlk eleman için R ve S üzerinden geçiş yolunu izle ¦ İlk çifti yaz ve ikinci eleman için yolu izle ¦ İkinci çifti yaz ve üçüncü eleman için yolları izle ¦ Üçüncü elemandan elde edilen çiftleri yaz ¦ Bulunan tüm çiftleri bileşke kümesinde topla}}
> Veritabanında bileşke, iki tablonun ortak sütun üzerinden birleştirilmesine (JOIN) karşılık gelir.

## zor

? coktan
|A| = 3 ise A üzerindeki ters simetrik bağıntıların sayısı kaçtır?
- 64
- 27
- 512
- 8
* 216
> Köşegen 2³; her {i, j} çifti için 3 seçenek (hiçbiri, yalnız (i,j), yalnız (j,i)): 3³.

? coktan
R = {(1, 4), (2, 1), (2, 3), (3, 1), (4, 3)} (A = {1, 2, 3, 4}) bağıntısının geçişmeli kapanışında hangi çift YOKTUR?
* (1, 2)
- (1, 1)
- (2, 4)
- (4, 4)
- (3, 3)
> 2'ye gelen ok yok; hiçbir düğümden 2'ye ulaşılamaz.

? coktan
Warshall algoritmasının zaman karmaşıklığı nedir (n düğüm)?
- O(n)
* O(n³)
- O(n²)
- O(n⁴)
- O(2ⁿ)
> Üç iç içe döngü.

? coktan
Bir R bağıntısı için "R geçişmelidir ⇔ R² ⊆ R" ifadesi için doğru olan hangisidir?
- Yalnızca simetrik bağıntılarda doğrudur
- Yalnızca yansıyan bağıntılarda doğrudur
* Her zaman doğrudur
- Yanlıştır
- Yalnızca sonlu kümelerde doğrudur
> (a, c) ∈ R² ⇔ ∃b: (a, b), (b, c) ∈ R.

? coktan
R simetrik ve geçişmeli ise ve her a için (a, b) ∈ R olan bir b varsa, R için hangisi doğrudur?
- Ters simetriktir
- Boş bağıntıdır
- Tümel bağıntıdır (A × A)
* Yansıyandır
- Fonksiyondur
> (a, b) ∈ R ⇒ (b, a) ∈ R (simetri) ⇒ (a, a) ∈ R (geçişme).

? dy
Simetrik ve geçişmeli her bağıntı yansıyandır.
= yanlış
> A = {1, 2}, R = {(1, 1)}: simetrik ve geçişmeli ama (2, 2) ∉ R.

? klasik
|A| = n olan bir küme üzerindeki ters simetrik bağıntıların sayısının 2ⁿ · 3^(n(n − 1)/2) olduğunu gösteriniz; n = 3 için hesaplayınız.
= Köşegen girdileri (a, a) ters simetriyi etkilemez: her biri serbest ⇒ 2ⁿ. Her farklı {i, j} çifti için (i, j) ve (j, i) ikisi birden olamaz: seçenekler {hiçbiri, yalnız (i, j), yalnız (j, i)} = 3. Çift sayısı C(n, 2) = n(n − 1)/2 ⇒ 3^(n(n − 1)/2). Çarpma kuralı: 2ⁿ · 3^(n(n − 1)/2). n = 3: 8 · 27 = 216. Puanlama: köşegen 3, çiftler 4, sonuç 3. {{neden: Köşegen ikililerinin ters simetriyi kısıtlamadığını belirt ¦ Her köşegen girdisi için iki seçenekten çarpma kuralıyla sayıyı yaz ¦ Köşegen dışı farklı eleman çiftlerinin sayısını kombinasyonla yaz ¦ Her çift için üç seçenek olduğundan çarpımı üs olarak yaz ¦ Bağımsız köşegen ve çift seçimlerini çarpma kuralıyla birleştir ¦ Verilen n değerini formülde yerine koy}}
> Kontrol: 216 < 512 (tüm bağıntılar).

? klasik
A = {1, 2, 3, 4} üzerinde R = {(1, 4), (2, 1), (2, 3), (3, 1), (4, 3)} bağıntısının geçişmeli kapanışını Warshall algoritmasını adım adım uygulayarak bulunuz.
= W₀ (satır→sütun): 1: {4}, 2: {1, 3}, 3: {1}, 4: {3}. k = 1 (1'e gelenler 2, 3; 1'den çıkan 4): (2, 4), (3, 4) eklenir. k = 2 (2'ye gelen yok): değişiklik yok. k = 3 (3'e gelenler 2, 4; 3'ten çıkanlar 1, 4): (4, 1), (4, 4) eklenir; (2, 1), (2, 4) zaten var. k = 4 (4'e gelenler 1, 2, 3, 4; 4'ten çıkanlar 1, 3, 4): (1, 1), (1, 3), (1, 4), (3, 1), (3, 3), (3, 4), (2, 1), (2, 3), (2, 4), (4, 1), (4, 3), (4, 4). Sonuç: R* = {(1,1), (1,3), (1,4), (2,1), (2,3), (2,4), (3,1), (3,3), (3,4), (4,1), (4,3), (4,4)} (12 çift; 2. sütun boş). Puanlama: her k adımı 2, sonuç 2. {{neden: İlk düğüm üzerinden geçen yeni geçişli yolları ekle ¦ İkinci düğüme gelen ok olmadığından matrisi koru ¦ Dördüncü düğüm üzerinden geçen tüm yeni yolları ekle ¦ Son adımda oluşan tüm ikilileri geçişmeli kapanış olarak topla}}
> 2'ye gelen ok olmadığı için 2. sütun her adımda sıfır kalır.

? klasik
R, A üzerinde bir bağıntı olsun. "R geçişmelidir ⇔ R² ⊆ R" önermesini ispatlayınız.
= (⇒) (a, c) ∈ R² ⇒ ∃b: (a, b) ∈ R ve (b, c) ∈ R ⇒ geçişmeden (a, c) ∈ R. Dolayısıyla R² ⊆ R. (⇐) (a, b), (b, c) ∈ R ⇒ tanımdan (a, c) ∈ R² ⊆ R ⇒ (a, c) ∈ R; R geçişmelidir. ∎ Puanlama: ⇒ 5, ⇐ 5.
> Tümevarımla R² ⊆ R'den her n için Rⁿ ⊆ R elde edilir.

? klasik
"Simetrik ve geçişmeli her bağıntı yansıyandır. İspat: (a, b) ∈ R ⇒ (b, a) ∈ R ⇒ geçişmeden (a, a) ∈ R." Bu akıl yürütmedeki hatayı bulunuz ve karşı örnek veriniz. Hangi ek koşul altında sonuç doğru olur?
= Hata: ispat, her a için (a, b) ∈ R olan bir b'nin var olduğunu varsayar. Hiçbir elemanla ilişkili olmayan bir a için (a, a) elde edilemez. Karşı örnek: A = {1, 2}, R = {(1, 1)}; simetrik ve geçişmeli ama (2, 2) ∉ R. Ek koşul: ∀a ∃b (a, b) ∈ R (her eleman en az bir elemanla ilişkili). Puanlama: hata 4, karşı örnek 3, koşul 3.
> Niceleyici hatası: "∃b" varsayımı gizlice yapılmıştır.

? klasik
|A| = 4 olan bir kümede, A üzerindeki bir R bağıntısının geçişmeli kapanışını hesaplamak için R ∪ R² ∪ R³ ∪ R⁴ yeterlidir. Neden R⁵ ve üstünün gerekmediğini yol kavramıyla açıklayınız.
= (a, b) ∈ R* ⇔ grafta a'dan b'ye bir yol vardır. a'dan b'ye bir yol varsa, tekrar eden düğümler içeren döngüler çıkarılarak en fazla n = 4 kenarlı bir yol elde edilir (a ≠ b ise en fazla n − 1 kenar; a = b döngüsü için en fazla n kenar). Bu yüzden n'den uzun yolların uç noktaları daha kısa bir yolla zaten Rᵏ'de (k ≤ n) bulunur. Puanlama: yol yorumu 3, döngü çıkarma 5, sonuç 2.
> Güvercin yuvası: n'den fazla kenarlı yolda bir düğüm tekrar eder.

? klasik
Bağıntıların Boole matrisleri M_R ve M_S ile S ∘ R bileşkesinin matrisinin M_R ⊙ M_S (Boole çarpımı) olduğunu açıklayınız. A = {1, 2, 3} üzerinde M_R satırları [0 1 0], [0 0 1], [1 0 0] için M_R ⊙ M_R'yi hesaplayınız ve R²'yi yazınız.
= (M_R ⊙ M_S)[i][j] = ⋁ₖ (M_R[i][k] ∧ M_S[k][j]): bir k ara elemanı varsa ve (i, k) ∈ R, (k, j) ∈ S ise 1 olur; bu tam olarak (i, j) ∈ S ∘ R tanımıdır. R = {(1,2), (2,3), (3,1)}. M_R ⊙ M_R: satır 1: 1→2→3 ⇒ [0 0 1]; satır 2: 2→3→1 ⇒ [1 0 0]; satır 3: 3→1→2 ⇒ [0 1 0]. R² = {(1, 3), (2, 1), (3, 2)}. Puanlama: açıklama 4, hesap 4, R² 2.
> R³ = birim bağıntı olur (döngü 3 adımda başa döner).

## kolay

? klasik
A = {1, 2, 3} üzerinde R = {(1,1), (1,3), (2,2), (3,1), (3,3)} bağıntısının matrisini yazınız ve yansıma, simetri, geçişme özelliklerini matristen okuyarak belirleyiniz.
= Matris: 1: [1 0 1], 2: [0 1 0], 3: [1 0 1]. Köşegen tamamen 1 ⇒ yansıyan. M = Mᵀ ⇒ simetrik. Geçişme: (1,3), (3,1) ⇒ (1,1) var; (3,1), (1,3) ⇒ (3,3) var; diğer zincirler de içeride ⇒ geçişmeli. Bağıntı {1, 3} ve {2} sınıflı bir denklik bağıntısıdır. Puanlama: matris 3, her özellik 2, yorum 1. {{neden: Matrisin ana köşegen girdilerini incele ¦ Köşegen kuralından yansıma özelliğini çıkar ¦ Matrisin devriğine eşitliğini denetle ¦ Simetrik matris kuralından simetri özelliğini çıkar ¦ Geçişme için uygun bir ikili zinciri seç ¦ Zincirin kapandığını doğrula ve diğer zincire geç ¦ İkinci zinciri ve kalan tüm zincirleri doğrula ¦ Tüm zincirler kapandığından geçişme sonucunu yaz}}
> Geçişme matristen M ⊙ M ≤ M kontrolüyle de doğrulanır.

## orta

? klasik
A = {a, b, c} ve B = {1, 2} için A'dan B'ye kaç bağıntı vardır? Bunlardan kaç tanesi fonksiyondur? Bağıntı ile fonksiyon arasındaki farkı açıklayınız.
= Bağıntılar A × B'nin alt kümeleri: |A × B| = 6 ⇒ 2⁶ = 64. Fonksiyonlar: her a ∈ A tam bir elemana eşlenmeli ⇒ 2³ = 8. Fark: bağıntıda bir eleman hiçbir elemanla veya birden çok elemanla ilişkili olabilir; fonksiyonda tanım kümesinin her elemanı tam olarak bir elemanla ilişkilidir. Puanlama: bağıntı sayısı 3, fonksiyon sayısı 4, açıklama 3. {{neden: Kartezyen çarpımın eleman sayısını çarpma kuralıyla bul ¦ Alt küme sayısı formülüyle bağıntı sayısını yaz ¦ Fonksiyon tanımındaki tekil eşleme koşulunu belirt ¦ Her eleman için seçenekleri çarparak fonksiyon sayısını yaz}}
> Her fonksiyon bir bağıntıdır; 64 bağıntıdan yalnızca 8'i fonksiyondur.

## zor

? klasik
R, A üzerinde yansıyan ve geçişmeli bir bağıntı olsun. R² = R olduğunu ispatlayınız.
= (R² ⊆ R) Geçişmelilikten: (a, c) ∈ R² ⇒ ∃b: (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. (R ⊆ R²) (a, b) ∈ R ise yansımadan (b, b) ∈ R; (a, b) ∈ R ve (b, b) ∈ R ⇒ (a, b) ∈ R². İki kapsama birlikte R² = R verir. ∎ Puanlama: R² ⊆ R 4, R ⊆ R² 5, sonuç 1. {{neden: İlk kapsama için kareden bir ikili al ¦ Bağıntı bileşkesi tanımını uygulayarak ara elemanı yaz ¦ Geçişmeyle ilk kapsamayı bitirip ikinci kapsama için yansımayı kullan ¦ Bileşke tanımından ikilinin karede olduğunu çıkar ¦ Karşılıklı iki kapsamadan küme eşitliğini sonuçlandır}}
> Yansıma olmadan R ⊆ R² sağlanmayabilir: R = {(1, 2)} için R² = ∅.
