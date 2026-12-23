# 13. Hafta: Yapay Zekâ ve Güncel Teknolojiler

## kolay

? coktan
Etiketli verilerle (girdi ve doğru çıktı) eğitilen öğrenme türü hangisidir?
* Denetimli öğrenme
- Denetimsiz öğrenme
- Pekiştirmeli öğrenme
- Kümeleme
- Boyut azaltma
> Sınıflandırma ve regresyon denetimlidir.

? coktan
Müşterileri satın alma davranışlarına göre etiket kullanmadan gruplara ayırmak hangi görevdir?
- Regresyon
* Kümeleme
- Sınıflandırma
- Pekiştirmeli öğrenme
- Dijital imza
> Denetimsiz öğrenmenin tipik görevidir.

? coktan
Bir evin metrekaresinden fiyatını (sayısal değer) tahmin etmek hangi tür problemdir?
- Sınıflandırma
- Kümeleme
* Regresyon
- Arama
- Sıralama
> Çıktı sürekli bir sayıdır.

? coktan
Gmail, Outlook gibi tarayıcıdan kullanılan hazır e-posta hizmetleri hangi bulut modeline örnektir?
- IaaS
- PaaS
- On-premise
* SaaS
- Edge
> Yazılım hizmet olarak sunulur.

? coktan
TP = 40, FP = 10, FN = 20, TN = 130 olan bir sınıflandırıcının doğruluğu nedir?
- 0,80
- 0,67
- 0,93
- 0,73
* 0,85
> (40 + 130) / 200.

? dy
Derin öğrenme, makine öğrenmesinin bir alt alanıdır.
= doğru
> YZ ⊃ ML ⊃ DL.

? klasik
Yapay zekâ, makine öğrenmesi ve derin öğrenme kavramlarını tanımlayınız ve aralarındaki ilişkiyi açıklayınız. Kural tabanlı bir satranç programı ile verilerden öğrenen bir yüz tanıma sistemini bu kavramlara göre sınıflandırınız.
= YZ: insan zekâsı gerektiren görevleri (algılama, akıl yürütme, karar verme) yerine getiren sistemlerin genel adı. ML: kuralları açıkça programlamak yerine örnek verilerden örüntü öğrenen yöntemler; YZ'nin alt kümesidir. DL: çok katmanlı yapay sinir ağlarıyla öğrenen ML yöntemleri; ML'nin alt kümesidir (YZ ⊃ ML ⊃ DL). Kural tabanlı satranç programı (elle yazılmış değerlendirme kuralları ve arama) YZ'dir ama ML değildir. Yüz tanıma sistemi verilerden öğrendiği için ML'dir; modern sistemler derin sinir ağları kullandığından DL'dir. Puanlama: üç tanım 2'şer, ilişki 2, iki örnek 1'er.
> Her YZ sistemi öğrenmez; her öğrenen sistem de derin öğrenme değildir.

? klasik
Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi veri türü ve amaç açısından açıklayınız. Aşağıdakileri sınıflandırınız: (a) e-postanın spam olup olmadığını öğrenmek, (b) bir robotun düşmeden yürümeyi deneme-yanılmayla öğrenmesi, (c) haber metinlerini konularına göre etiketsiz gruplamak, (d) yarınki elektrik tüketimini tahmin etmek.
= Denetimli: etiketli verilerden girdi → çıktı eşlemesi öğrenilir (sınıflandırma, regresyon). Denetimsiz: etiketsiz verideki yapıyı bulmak (kümeleme). Pekiştirmeli: ajan ortamda eylem yapar, ödül/ceza ile en iyi davranışı öğrenir. (a) Denetimli, sınıflandırma. (b) Pekiştirmeli. (c) Denetimsiz, kümeleme. (d) Denetimli, regresyon. Puanlama: üç tanım 2'şer, dört örnek 1'er.
> Etiket varsa denetimli, ödül varsa pekiştirmeli, hiçbiri yoksa denetimsiz.

? klasik
Bir hastalık tarama testinin sonuçları: TP = 40, FP = 10, FN = 20, TN = 130. Karışıklık matrisini çiziniz; doğruluk, kesinlik, duyarlılık ve F1 değerlerini hesaplayınız.
= Matris: gerçek + satırı (TP 40, FN 20), gerçek − satırı (FP 10, TN 130); toplam 200. Doğruluk = 170/200 = 0,85. Kesinlik = 40/50 = 0,80. Duyarlılık = 40/60 ≈ 0,667. F1 = 2 · 0,8 · 0,667 / (0,8 + 0,667) ≈ 0,727. Puanlama: matris 2, dört ölçüt 2'şer. {{neden: Doğru pozitifleri tüm pozitif tahminlere böl ¦ Doğru pozitifleri tüm gerçek pozitiflere böl ¦ Kesinlik ve duyarlılığın harmonik ortalamasını al}}
> Bu test hastaların üçte birini (20 kişi) kaçırmaktadır.

? klasik
Eğitim ve test verisi ayrımının amacını açıklayınız. 5000 örneklik bir veri kümesi %80–%20 bölünürse her kümede kaç örnek olur? Aşırı öğrenme (overfitting) nedir, nasıl fark edilir?
= Model, eğitimde görmediği yeni veride ne kadar başarılı olacağını ölçmek için eğitimde kullanılmayan test verisinde değerlendirilir; aynı veriyle ölçmek başarıyı olduğundan yüksek gösterir. Eğitim 4000, test 1000 örnek. Aşırı öğrenme: modelin eğitim verisindeki gürültüyü ve ayrıntıları ezberleyip genelleme yapamaması; eğitim başarısı çok yüksekken (ör. %99) test başarısının belirgin biçimde düşük olmasıyla (ör. %70) fark edilir. Önlemler: daha fazla veri, daha basit model, düzenlileştirme, çapraz doğrulama. Puanlama: amaç 3, sayılar 2, aşırı öğrenme 3, belirti/önlem 2.
> Test verisi bir kez "kullanılıp" model ona göre ayarlanırsa artık bağımsız bir ölçüt değildir.

? klasik
IaaS, PaaS ve SaaS bulut hizmet modellerini kullanıcının yönettiği ve sağlayıcının yönettiği katmanlar açısından karşılaştırınız. Her biri için bir örnek veriniz. Bulut bilişimin iki avantajını ve iki riskini yazınız.
= IaaS: sağlayıcı donanım, ağ ve sanallaştırmayı; kullanıcı işletim sistemi, çalışma ortamı, uygulama ve veriyi yönetir (sanal sunucu kiralama). PaaS: sağlayıcı ayrıca işletim sistemi ve çalışma ortamını yönetir; kullanıcı yalnızca uygulama ve veriden sorumludur (kodu yükleyip yayına alma platformları). SaaS: her şey sağlayıcıdadır; kullanıcı yalnızca yazılımı kullanır (web tabanlı e-posta, ofis uygulamaları). Avantajlar: ihtiyaca göre hızlı ölçeklenme, kullandıkça öde (başlangıç maliyeti düşük), bakım ve yedekleme yükünün azalması. Riskler: sağlayıcıya bağımlılık, verinin üçüncü tarafta bulunması (gizlilik, KVKK), internet bağlantısı kesilince erişim kaybı. Puanlama: üç model 2'şer, avantajlar 2, riskler 2.
> Kullanıcının sorumluluğu IaaS'tan SaaS'a doğru azalır.

? klasik
Bir e-posta servisinde 1000 e-postanın 10'u spam'dir. Model A hiçbir e-postayı spam olarak işaretlememektedir. Model B 8 spam'i yakalamakta, ancak 40 normal e-postayı da spam olarak işaretlemektedir. Her model için doğruluk, kesinlik ve duyarlılığı hesaplayınız ve hangisinin daha iyi olduğunu tartışınız.
= Model A: TP = 0, FP = 0, FN = 10, TN = 990 ⇒ doğruluk 0,99; kesinlik tanımsız (pozitif tahmin yok, 0 kabul edilir); duyarlılık 0. Model B: TP = 8, FP = 40, FN = 2, TN = 950 ⇒ doğruluk 958/1000 = 0,958; kesinlik 8/48 ≈ 0,167; duyarlılık 8/10 = 0,8. A'nın yüksek doğruluğu yanıltıcıdır; hiç spam yakalamaz. B spam'lerin çoğunu yakalar ama işaretlediklerinin yalnızca %17'si spam'dir; 40 önemli e-posta spam klasörüne düşer. Spam filtresinde yanlış pozitif maliyeti yüksek olduğundan B'nin kesinliği artırılmalıdır; ikisi de iyi değildir. Puanlama: A 3, B 4, tartışma 3. {{neden: Doğru tahminlerin toplamını tüm e-posta sayısına böl ¦ Yakalanan spam sayısını toplam spam tahminine böl ¦ Yakalanan spam sayısını gerçek spam sayısına böl}}
> Dengesiz veride doğruluk yerine kesinlik, duyarlılık ve F1 birlikte incelenmelidir.

## orta

? coktan
Bir kanser tarama testinde en önemli ölçüt genellikle hangisidir?
* Duyarlılık
- Kesinlik
- Doğruluk
- Özgüllük
- Eğitim süresi
> Hastayı kaçırmamak (düşük FN) önceliklidir.

? coktan
TP = 90, FP = 30, FN = 10, TN = 870 için kesinlik nedir?
- 0,90
* 0,75
- 0,96
- 0,82
- 0,97
> 90 / (90 + 30).

? coktan
w = (0,5; −0,4), b = 0,1 olan bir algılayıcıya x = (3, 1) girdisi verilirse (eşik: toplam > 0 ise 1) çıktı nedir?
- 0
- −1
* 1
- 1,2
- 0,5
> 1,5 − 0,4 + 0,1 = 1,2 > 0. {{neden: Girdi ve ağırlıkların iç çarpımına sapmayı ekleyip eşikle karşılaştır}}

? coktan
Eğitim doğruluğu %99, test doğruluğu %65 olan bir model için en olası durum hangisidir?
- Eksik öğrenme
- Model mükemmeldir
- Veri dengelidir
* Aşırı öğrenme
- Test verisi eğitimde kullanılmıştır
> Model eğitim verisini ezberlemiştir.

? coktan
1000 sensör her 10 saniyede 100 baytlık ölçüm gönderirse günlük veri miktarı yaklaşık nedir?
- 8,64 MB
- 86,4 MB
- 8,64 GB
- 100 MB
* 864 MB
> 1000 · 100 · 8640.

? dy
Aynı veri kümesinde kesinliği artırmak için eşik yükseltildiğinde duyarlılık genellikle azalır.
= doğru
> Model daha az pozitif tahmin yapar; bazı gerçek pozitifler kaçar.

? klasik
Eğitim verisi: A sınıfı (1,1), (2,1), (1,2), (3,3); B sınıfı (5,5), (6,5), (5,6), (4,4). Yeni nokta (4,3) için k = 3 ile k-en yakın komşu sınıflandırması yapınız; uzaklıkları Öklid ile hesaplayınız. k = 1 seçilseydi ne sorunla karşılaşılırdı?
= Uzaklıklar (4,3)'e: (3,3) A: 1; (4,4) B: 1; (5,5) B: √5 ≈ 2,24; (2,1) A: √8 ≈ 2,83; (6,5) B: √8 ≈ 2,83; (1,2) A: √10 ≈ 3,16; (5,6) B: √10 ≈ 3,16; (1,1) A: √13 ≈ 3,61. En yakın 3: A (1), B (1), B (2,24) ⇒ çoğunluk B ⇒ sınıf B. k = 1'de en yakın iki nokta eşit uzaklıkta (1) ve farklı sınıfta olduğundan eşitlik çıkar; bir eşitlik bozma kuralı gerekir. Puanlama: uzaklıklar 4, sınıf 4, k = 1 yorumu 2. {{neden: Koordinat farklarının kareleri toplamının kareköküyle Öklid uzaklığını bul ¦ Yeni nokta ile bu A noktası arasındaki Öklid uzaklığını bul ¦ Yeni nokta ile bu B noktası arasındaki Öklid uzaklığını bul ¦ Yeni nokta ile bu A noktası arasındaki Öklid uzaklığını bul ¦ Yeni nokta ile bu B noktası arasındaki Öklid uzaklığını bul ¦ Yeni nokta ile bu A noktası arasındaki Öklid uzaklığını bul ¦ En küçük uzaklığa sahip üç komşuyu seç ¦ Seçilen komşular arasında çoğunluk sınıfını belirle}}
> İki sınıflı problemlerde eşitlikten kaçınmak için k genellikle tek sayı seçilir.

? klasik
(1,2), (2,4), (3,5), (4,4), (5,5) noktalarına en küçük kareler yöntemiyle ŷ = a + bx doğrusunu uydurunuz. x = 6 için tahmini ve eğitim verisi üzerindeki ortalama kare hatayı (MSE) hesaplayınız.
= x̄ = 3, ȳ = 4. Σ(x − x̄)(y − ȳ) = (−2)(−2) + (−1)(0) + 0 · 1 + 1 · 0 + 2 · 1 = 4 + 0 + 0 + 0 + 2 = 6. Σ(x − x̄)² = 4 + 1 + 0 + 1 + 4 = 10. b = 0,6; a = 4 − 0,6 · 3 = 2,2. ŷ = 2,2 + 0,6x; x = 6 ⇒ 5,8. Tahminler: 2,8; 3,4; 4,0; 4,6; 5,2. Hatalar: −0,8; 0,6; 1,0; −0,6; −0,2; kareler toplamı 0,64 + 0,36 + 1 + 0,36 + 0,04 = 2,4 ⇒ MSE = 0,48. Puanlama: b ve a 5, tahmin 2, MSE 3. {{neden: x ve y değerlerinin aritmetik ortalamalarını al ¦ Her nokta için ortalamadan farkların çarpımlarını topla ¦ x değerlerinin ortalamadan farklarının karelerini topla ¦ Eğim b için çapraz çarpımlar toplamını kareler toplamına böl ¦ Kesişim a için ortalama noktayı doğru denkleminde yerine koy ¦ Bulunan a ve b değerleriyle regresyon doğrusunu yaz ¦  ¦ Doğru denkleminde x değerlerini yerine koyup hata karelerini topla ¦ Hata kareler toplamını veri sayısına böl}}
> Regresyon denetimli öğrenmedir: x girdi, y etikettir.

? klasik
Bir yapay nöron (algılayıcı) w = (0,5; −0,4), b = 0,1 ağırlıklarına sahiptir; çıktı w₁x₁ + w₂x₂ + b > 0 ise 1, değilse 0'dır. x = (1, 2), (3, 1) ve (0, 0) girdileri için çıktıları bulunuz. Karar sınırının denklemini yazınız ve tek bir algılayıcının neden XOR problemini çözemediğini açıklayınız.
= (1,2): 0,5 − 0,8 + 0,1 = −0,2 ⇒ 0. (3,1): 1,5 − 0,4 + 0,1 = 1,2 ⇒ 1. (0,0): 0,1 ⇒ 1. Karar sınırı: 0,5x₁ − 0,4x₂ + 0,1 = 0 (bir doğru). Tek algılayıcı düzlemi bir doğruyla ikiye ayırır; XOR'da (0,1) ve (1,0) 1, (0,0) ve (1,1) 0'dır; bu noktaları tek doğruyla ayırmak mümkün değildir (doğrusal ayrılabilir değil). Çözüm: gizli katmanlı çok katmanlı ağ. Puanlama: üç çıktı 2'şer, sınır 2, XOR 2. {{neden: İlk girdi bileşenlerini ağırlıklarla çarpıp eşik b ile topla ¦ Negatif toplamda çıktıyı belirle, ikinci girdi için ağırlıklı toplamı al ¦ Pozitif toplamda çıktıyı belirle, üçüncü girdi için yalnızca b kalır ¦ Pozitif toplamda çıktıyı belirle, ağırlıklı toplamı sıfırlayarak karar sınırını yaz}}
> Bu sınırlama 1969'da gösterilmiş, çok katmanlı ağlar ve geri yayılım ile aşılmıştır.

? klasik
Bir hastalık testinde 100 kişinin 10'u gerçekten hastadır. Test 6 hastayı doğru tespit etmiş, 4 sağlıklı kişiyi de hasta olarak işaretlemiştir. Karışıklık matrisini oluşturup doğruluk, kesinlik, duyarlılık, özgüllük ve F1 değerlerini hesaplayınız. Bu test tarama için uygun mudur?
= TP = 6, FN = 10 − 6 = 4, FP = 4, TN = 90 − 4 = 86. Doğruluk = 92/100 = 0,92. Kesinlik = 6/10 = 0,6. Duyarlılık = 6/10 = 0,6. Özgüllük = 86/90 ≈ 0,956. F1 = 0,6. Doğruluk yüksek görünse de hastaların %40'ı kaçırılmaktadır; tarama testinde düşük duyarlılık kabul edilemez, eşik düşürülerek duyarlılık artırılmalıdır (pozitif çıkanlar ikinci bir testle doğrulanabilir). Puanlama: matris 3, beş ölçüt 5, yorum 2. {{neden: Toplam hasta ve sağlıklı sayılarından karışıklık matrisi hücrelerini çıkar ¦ Doğru tahminlerin toplamını tüm kişi sayısına böl ¦ Doğru pozitifleri tüm pozitif tahminlere böl ¦ Doğru pozitifleri gerçek hasta sayısına böl ¦ Doğru negatifleri gerçek sağlıklı sayısına böl ¦ Kesinlik ve duyarlılığın harmonik ortalamasını al}}
> Taramada önce yüksek duyarlılıklı ucuz test, sonra yüksek kesinlikli doğrulama testi kullanılır.

? klasik
Nesnelerin interneti (IoT) kavramını tanımlayınız. Bir akıllı tarım sisteminde 500 toprak nem sensörü her 30 saniyede 200 baytlık veri göndermektedir. Günlük ve yıllık veri miktarını hesaplayınız. IoT cihazlarının iki güvenlik sorununu ve uç bilişimin (edge computing) faydasını açıklayınız.
= IoT: algılayıcı ve eyleyicilerle donatılmış, internete bağlı fiziksel cihazların veri toplayıp paylaşması. Günlük mesaj sayısı: 86.400 / 30 = 2880 ⇒ 500 · 200 · 2880 = 288.000.000 B = 288 MB/gün. Yıllık: 288 · 365 ≈ 105.120 MB ≈ 105 GB. Güvenlik sorunları: değiştirilmeyen varsayılan parolalar (botnetlere katılma), güncellenmeyen yazılımlar, şifrelenmemiş iletişim. Uç bilişim: veriyi sensöre yakın cihazda işleyip yalnızca özet veya alarmı buluta göndermek; bant genişliğini ve gecikmeyi azaltır, bağlantı kesildiğinde de çalışmayı sürdürür. Puanlama: tanım 2, hesaplar 4, güvenlik 2, uç bilişim 2. {{neden: Bir gündeki saniye sayısını gönderim aralığına böl ¦ Sensör sayısı, paket boyutu ve günlük mesaj sayısını çarp ¦ Günlük veri miktarını bir yıldaki gün sayısıyla çarp}}
> Tüm ham veriyi buluta göndermek yerine yerinde ön işleme çoğu IoT sisteminde zorunludur.

? klasik
Bir şirket geçmiş 10 yılın işe alım verileriyle özgeçmiş değerlendiren bir model eğitmiştir; geçmişte teknik pozisyonlara çoğunlukla erkek adaylar alınmıştır. Modelin hangi etik sorunu taşıyabileceğini açıklayınız. Bu sorunu tespit etmek ve azaltmak için üç öneri yazınız; açıklanabilirliğin bu durumdaki önemini belirtiniz.
= Model geçmiş verideki önyargıyı öğrenir: kadın adaylarla ilişkili özellikleri (ör. kadın okulu, belirli dernekler) düşük puanlarla ilişkilendirip ayrımcılığı otomatikleştirir ve büyütür; cinsiyet sütunu çıkarılsa bile dolaylı göstergeler aracılığıyla önyargı sürebilir. Öneriler: (1) modelin kararlarını farklı gruplar için ayrı ayrı ölçmek (eşit başarı/hata oranları denetimi); (2) eğitim verisini dengelemek, önyargılı özellikleri ve dolaylı göstergeleri ayıklamak; (3) son kararı insanın vermesi ve düzenli bağımsız denetim. Açıklanabilirlik: modelin hangi özelliklere dayanarak karar verdiğinin anlaşılması, önyargının fark edilmesini ve adayın kararın gerekçesini öğrenme hakkını sağlar. Puanlama: sorun 3, öneriler 2'şer (6), açıklanabilirlik 1.
> "Veri tarafsızdır" varsayımı yanlıştır; veri onu üreten toplumun önyargılarını taşır.

## zor

? coktan
TP = 45, FP = 5, FN = 5, TN = 45 için F1 skoru nedir?
* 0,90
- 0,45
- 0,50
- 0,95
- 1,00
> Kesinlik = duyarlılık = 0,9 ⇒ F1 = 0,9. {{neden: TP değerini sırasıyla pozitif tahmin ve gerçek pozitif toplamına böl ¦ Kesinlik ve duyarlılık eşit olduğundan harmonik ortalama aynı değerdedir}}

? coktan
Kesinlik 0,8 ve duyarlılık 0,5 ise F1 yaklaşık kaçtır?
- 0,65
* 0,62
- 0,40
- 0,80
- 0,50
> 2 · 0,8 · 0,5 / 1,3 ≈ 0,615. {{neden: Kesinlik ve duyarlılığın harmonik ortalamasını uygula}}

? coktan
k-ortalamalar algoritmasında bir yinelemede yapılan iki adım hangisidir?
- Eğitim ve test
- Etiketleri tahmin etme ve ödül verme
* Noktaları en yakın merkeze atama ve merkezleri küme ortalamasına güncelleme
- Ağırlıkları rastgele seçme ve sıralama
- Uzaklıkları toplama ve bölme
> Atama → güncelleme, değişim kalmayana dek.

? coktan
Bir modelin eşiği düşürüldüğünde hangisi beklenir?
- Kesinlik artar, duyarlılık azalır
- İkisi de artar
- İkisi de azalır
* Duyarlılık artar, kesinlik genellikle azalır
- Doğruluk her zaman artar
> Daha fazla örnek pozitif denir: FN azalır, FP artar.

? coktan
Büyük dil modellerinin gerçekte olmayan kaynakları güvenle uydurmasına ne ad verilir?
- Aşırı öğrenme
- Önyargı
- Kümeleme
- Pekiştirme
* Halüsinasyon
> Çıktıların doğrulanması gerekir.

? dy
Dengesiz bir veri kümesinde %99 doğruluk, modelin azınlık sınıfını iyi tanıdığını gösterir.
= yanlış
> Model hep çoğunluk sınıfını söyleyerek de %99 alabilir.

? klasik
Altı nokta (1,1), (1,2), (2,1), (8,8), (9,8), (8,9) k = 2 ile k-ortalamalar algoritmasıyla kümelenecektir. Başlangıç merkezleri c₁ = (1,1) ve c₂ = (2,1) seçilmiştir. İki yinelemeyi adım adım uygulayınız. Başlangıç merkezlerinin seçiminin sonucu nasıl etkilediğini yorumlayınız.
= 1. yineleme, atama: (1,1) → c₁ (0); (1,2) → c₁ (1, c₂'ye √2); (2,1) → c₂ (0); (8,8), (9,8), (8,9) → c₂ (c₂'ye daha yakın). Küme 1 = {(1,1), (1,2)}, küme 2 = {(2,1), (8,8), (9,8), (8,9)}. Güncelleme: c₁ = (1; 1,5), c₂ = ((2 + 8 + 9 + 8)/4; (1 + 8 + 8 + 9)/4) = (6,75; 6,5). 2. yineleme, atama: (2,1)'in c₁'e uzaklığı √(1 + 0,25) ≈ 1,12, c₂'ye ≈ 7,3 ⇒ c₁. Küme 1 = {(1,1), (1,2), (2,1)}, küme 2 = {(8,8), (9,8), (8,9)}. Güncelleme: c₁ = (4/3; 4/3) ≈ (1,33; 1,33), c₂ = (25/3; 25/3) ≈ (8,33; 8,33). Sonraki yinelemede atama değişmez ⇒ yakınsama. Kötü başlangıç (iki merkez aynı gruptan) ek yineleme gerektirdi; bazı veri kümelerinde yerel olarak kötü bir çözümde takılmaya yol açabilir; bu yüzden farklı başlangıçlarla birkaç kez çalıştırılır. Puanlama: 1. yineleme 4, 2. yineleme 4, yorum 2. {{neden: Her noktayı Öklid uzaklığına göre en yakın merkeze ata ¦ Her kümenin yeni merkezini noktaların koordinat ortalamasıyla belirle ¦ Noktanın güncellenen merkezlere Öklid uzaklıklarını karşılaştır ¦ Daha küçük uzaklığa sahip olan ilk merkeze ata ¦ Yeni atamalara göre küme elemanlarını güncelle ¦  ¦ Atamalar sabit kaldığından algoritma sonlanır}}
> k-means++ başlangıç yöntemi merkezleri birbirinden uzak seçerek bu sorunu azaltır.

? klasik
Bir sınıflandırıcı 1000 örneklik dengeli bir test kümesinde (500 pozitif, 500 negatif) iki farklı eşikle denenmiştir. Eşik 0,5'te TP = 450, FP = 100; eşik 0,8'de TP = 350, FP = 20. Her eşik için doğruluk, kesinlik, duyarlılık ve F1'i hesaplayınız. (a) Hastalık taraması, (b) mahkeme kararlarına destek gibi yanlış pozitifin çok pahalı olduğu bir uygulama için hangi eşiği önerirsiniz?
= Eşik 0,5: FN = 50, TN = 400 ⇒ doğruluk 850/1000 = 0,85; kesinlik 450/550 ≈ 0,818; duyarlılık 0,9; F1 = 2 · 0,818 · 0,9 / 1,718 ≈ 0,857. Eşik 0,8: FN = 150, TN = 480 ⇒ doğruluk 830/1000 = 0,83; kesinlik 350/370 ≈ 0,946; duyarlılık 0,7; F1 = 2 · 0,946 · 0,7 / 1,646 ≈ 0,805. (a) Tarama: hastayı kaçırmamak için yüksek duyarlılık ⇒ 0,5. (b) Yanlış pozitif pahalı: yüksek kesinlik ⇒ 0,8. Puanlama: iki eşik için ölçütler 3 + 3, öneriler 2 + 2. {{neden: Gerçek pozitif ve negatif toplamlarından TP ve FP değerlerini çıkar ¦ TP ve TN toplamını tüm örnek sayısına böl ¦ TP değerini önce pozitif tahminlere, sonra gerçek pozitiflere böl ¦ Kesinlik ve duyarlılığın harmonik ortalamasını uygula ¦ Yeni eşik için gerçek sınıf toplamlarından TP ve FP değerlerini çıkar ¦ TP ve TN toplamını tüm örnek sayısına böl ¦ TP değerini önce pozitif tahminlere, sonra gerçek pozitiflere böl ¦ Kesinlik ve duyarlılığın harmonik ortalamasını uygula ¦  ¦ Daha yüksek duyarlılık veren eşiği seç ¦  ¦ Daha yüksek kesinlik veren eşiği seç}}
> Tek bir "en iyi" model yoktur; eşik uygulamanın hata maliyetlerine göre seçilir.

? klasik
Bir ajan 3 × 1 bir koridorda (durumlar S₁, S₂, S₃) hareket etmektedir; S₃ hedef olup ulaşınca +10 ödül alır, her adım −1 ceza verir. Ajan S₁'den başlayıp sağa veya sola gidebilir (S₁'de sola gitmek yerinde kalmaktır). Pekiştirmeli öğrenmedeki ajan, durum, eylem, ödül ve politika kavramlarını bu örnek üzerinden açıklayınız. En iyi politikanın toplam ödülünü ve rastgele bir denemede (sağ, sol, sağ, sağ) toplam ödülü hesaplayınız.
= Ajan: hareket eden program; durum: bulunduğu kare (S₁, S₂, S₃); eylem: sağ/sol; ödül: her adımda −1, hedefe varınca +10; politika: her durumda hangi eylemin seçileceği kuralı. En iyi politika: her durumda sağ ⇒ S₁ → S₂ (−1) → S₃ (−1 + 10) ⇒ toplam 8. Rastgele deneme: sağ (S₂, −1), sol (S₁, −1), sağ (S₂, −1), sağ (S₃, −1 + 10) ⇒ toplam 6. Ajan deneyimlerle daha yüksek toplam ödül veren politikayı öğrenir. Puanlama: kavramlar 5, en iyi politika 3, deneme 2.
> Adım cezası, ajanı hedefe en kısa yoldan gitmeye yönlendirir.

? klasik
Bir hastane, hasta röntgenlerinden zatürre tespit eden bir derin öğrenme modelini bulut üzerinde çalıştırmayı planlamaktadır. Model test kümesinde %95 doğruluk göstermiştir. Sistemi kullanıma almadan önce değerlendirilmesi gereken teknik ve etik konuları (veri dengesi ve ölçütler, farklı hastanelerden gelen veride genelleme, kişisel sağlık verilerinin gizliliği, açıklanabilirlik ve sorumluluk) açıklayınız.
= Ölçütler: zatürre vakaları azınlık olabilir; %95 doğruluk tek başına yeterli değildir; duyarlılık (hastaları kaçırmamak) ve kesinlik ayrı raporlanmalıdır. Genelleme: model tek bir hastanenin cihazlarıyla eğitildiyse farklı röntgen cihazları, hasta profilleri veya görüntü ayarlarında başarısı düşebilir; farklı kurumlardan bağımsız test verisi gerekir. Gizlilik: sağlık verisi özel nitelikli kişisel veridir; anonimleştirme, şifreleme, verinin hangi ülkede saklandığı, açık rıza ve KVKK yükümlülükleri değerlendirilmelidir. Açıklanabilirlik ve sorumluluk: hekim modelin görüntünün hangi bölgesine baktığını görebilmeli (ör. ısı haritası); son karar hekimde olmalı, hatalı teşhiste sorumluluk zinciri tanımlanmalıdır. Puanlama: her konu 2,5.
> Klinik kullanım için ayrıca sağlık otoritelerinin onayı ve sahada izleme gerekir.

? klasik
Bir sosyal medya platformu kullanıcılara daha uzun süre kalacakları içerikleri öneren bir pekiştirmeli öğrenme sistemi kullanmaktadır (ödül: ekranda kalma süresi). Bu ödül tasarımının olası istenmeyen sonuçlarını açıklayınız ve daha sorumlu bir ödül tasarımı için iki öneri getiriniz. Bu durumu "ödül hacklemesi / yanlış hedef" kavramıyla ilişkilendiriniz.
= Sistem yalnızca süreyi en çoklamayı öğrendiği için öfke uyandıran, aşırı uç, yanıltıcı veya bağımlılık yaratan içerikleri öne çıkarabilir; kullanıcıyı "yankı odalarına" hapsedebilir, ruh sağlığını olumsuz etkileyebilir. Model istenen asıl amacı (kullanıcı memnuniyeti, faydalı bilgi) değil, ölçülen vekil hedefi (süre) en iyi duruma getirmektedir; buna yanlış tanımlanmış hedef veya ödül hacklemesi denir. Öneriler: (1) ödüle kullanıcı memnuniyeti anketleri, içerik çeşitliliği ve güvenilirlik puanı gibi bileşenler eklemek; zararlı içerik için ceza tanımlamak; (2) kullanıcıya öneri algoritması üzerinde denetim (zaman sınırı, kronolojik akış seçeneği) vermek ve bağımsız denetim yapmak. Puanlama: sonuçlar 4, kavram 3, öneriler 3.
> "Ölçüt hedef hâline gelince iyi bir ölçüt olmaktan çıkar" (Goodhart yasası).

? klasik
Bir öğrenci, ödevinde büyük bir dil modelinin ürettiği metni olduğu gibi kullanmış, metindeki iki kaynak ise gerçekte var olmayan makalelere atıf yapmaktadır. Bu durumu (a) teknik açıdan (modelin neden böyle davrandığı), (b) akademik etik açısından değerlendiriniz. Yapay zekâ araçlarının sorumlu kullanımı için üç ilke yazınız.
= (a) Dil modelleri eğitim verisindeki örüntülere göre olası kelime dizilerini üretir; bilgiyi bir veritabanından doğrulayarak getirmez. Bu yüzden akıcı ama yanlış ya da uydurma (halüsinasyon) içerik, var olmayan kaynaklar üretebilir. (b) Başkasının (aracın) ürettiği metni kendi eseri gibi sunmak ve kontrol edilmemiş, sahte kaynak kullanmak akademik dürüstlüğü ihlal eder; kurum kurallarına göre intihal/aldatma sayılabilir. İlkeler: (1) aracın kullanımını ve kapsamını açıkça belirtmek, kurum kurallarına uymak; (2) tüm bilgileri ve kaynakları birincil kaynaklardan doğrulamak; (3) aracı düşünmeyi ve öğrenmeyi destekleyen bir yardımcı olarak kullanmak, nihai içeriğin sorumluluğunu üstlenmek; kişisel veya gizli bilgileri araçlara girmemek. Puanlama: (a) 4, (b) 3, ilkeler 3.
> Yapay zekâ araçları üretkenliği artırır, ancak doğruluk ve dürüstlük sorumluluğu kullanıcıdadır.

## orta

? klasik
Bir girişim, web uygulaması için iki seçeneği karşılaştırmaktadır. (A) Kendi sunucusu: 60.000 TL'ye alınacak, 3 yıl kullanılacak; aylık elektrik ve bakım 1.000 TL. (B) Bulut (IaaS): eş değer sanal sunucu saatlik 4 TL. (a) A'nın aylık ortalama maliyetini bulunuz. (b) Sunucu 7/24 (ayda 720 saat) çalışırsa B'nin aylık maliyetini bulunuz. (c) Uygulama yalnızca günde 8 saat (ayda 240 saat) çalıştırılıyorsa B'nin maliyetini bulunuz. (d) Sonuçları yorumlayınız.
= (a) 60.000 / 36 + 1.000 ≈ 1.666,7 + 1.000 = 2.666,7 TL/ay. (b) 4 · 720 = 2.880 TL/ay ⇒ sürekli çalışmada A biraz daha ucuz. (c) 4 · 240 = 960 TL/ay ⇒ B çok daha ucuz. (d) Bulutun "kullandıkça öde" modeli değişken ve düşük yüklerde avantajlıdır; ayrıca başlangıç yatırımı gerektirmez, ani yük artışında hızla ölçeklenir. Sürekli ve öngörülebilir yüklerde kendi sunucusu uzun vadede ucuz olabilir, ancak yedekleme, güvenlik ve personel maliyetleri de hesaba katılmalıdır. Puanlama: (a) 3, (b) 2, (c) 2, (d) 3. {{neden: Sunucu bedelini toplam ay sayısına bölüp aylık işletme giderini ekle ¦ Saatlik bulut ücretini aylık toplam çalışma saatiyle çarp ¦ İki seçeneğin aylık maliyetlerini karşılaştır ¦ Saatlik bulut ücretini azaltılmış aylık çalışma saatiyle çarp ¦ Yeni bulut maliyetini kendi sunucu maliyetiyle karşılaştır}}
> Gerçek kararlarda toplam sahip olma maliyeti (TCO) karşılaştırılır.

## zor

? klasik
Tek ağırlıklı bir model ŷ = w · x ile eğitilmektedir; kayıp fonksiyonu L = (ŷ − y)². Tek bir örnek x = 2, y = 6 ve başlangıç ağırlığı w = 1'dir. Öğrenme oranı η = 0,05 ile bir adım gradyan inişi (w ← w − η · dL/dw) uygulayınız. Adım öncesi ve sonrası kaybı hesaplayınız. Öğrenme oranı çok büyük seçilirse (ör. η = 0,5) ne olacağını hesapla gösteriniz.
= ŷ = 2 ⇒ L = (2 − 6)² = 16. dL/dw = 2(wx − y) · x = 2(−4)(2) = −16. w ← 1 − 0,05 · (−16) = 1,8. Yeni ŷ = 3,6 ⇒ L = (3,6 − 6)² = 5,76 (kayıp azaldı). η = 0,5: w ← 1 − 0,5 · (−16) = 9 ⇒ ŷ = 18, L = (18 − 6)² = 144; kayıp arttı, adım hedefi (w = 3) aştı ve tekrarlandıkça ıraksar. Puanlama: türev 3, güncelleme ve yeni kayıp 4, büyük η 3. {{neden: Başlangıç ağırlığı w ile girdi x değerini çarp ¦ Tahmin ile gerçek y farkının karesini al ¦ Zincir kuralıyla türevi al ve gradyan inişiyle w ağırlığını güncelle ¦ Güncellenen w ağırlığı ile x girdisini çarp ¦ Yeni tahmin hatasının karesiyle güncel kaybı belirle ¦ Büyük öğrenme oranı η ile gradyan inişi adımını uygula ¦ Yeni ağırlıkla tahmini ve kare kaybı tekrar belirle}}
> Sinir ağları milyonlarca ağırlığı bu kuralın çok boyutlu hâliyle (geri yayılım) günceller.
