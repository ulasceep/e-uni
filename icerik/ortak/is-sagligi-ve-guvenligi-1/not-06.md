# Risk Değerlendirmesi II: Yöntemler ve Uygulamalar

Geçen hafta risk değerlendirmesinin "ne" olduğunu ve "hangi adımlarla" yapıldığını gördük. Bu hafta "nasıl" sorusuna, yani
risklerin analiz edilip derecelendirilmesinde kullanılan **yöntemlere** odaklanacağız. Risk Değerlendirmesi Yönetmeliği belirli
bir yöntemi zorunlu tutmaz; işyerinin büyüklüğüne, tehlikelerin niteliğine ve elde bulunan veriye göre uygun yöntem seçilir.
Türkiye'de en yaygın kullanılan yöntemler **5×5 L tipi matris** ve **Fine-Kinney** yöntemleridir. Proses endüstrisinde ise
**HAZOP**, **FMEA**, **hata ağacı** ve **olay ağacı** gibi daha yapısal yöntemler kullanılır. Bu hafta hem bu yöntemlerin
mantığını hem de sayısal uygulamalarını göreceğiz.

## 1. Yöntemlerin sınıflandırılması

Risk analiz yöntemleri, riski ifade etme biçimine göre üç gruba ayrılır:

| Grup | Özellik | Örnekler |
|---|---|---|
| Nitel (kalitatif) | Risk sözel kategorilerle ifade edilir (düşük, orta, yüksek); uzman yargısına dayanır | Kontrol listeleri, ön tehlike analizi, "ya olursa" (what-if) analizi, HAZOP |
| Yarı nicel | Olasılık ve şiddete puan verilir, risk sayısal bir skorla derecelendirilir; ancak puanlar gerçek olasılık değildir | L tipi matris, Fine-Kinney, FMEA |
| Nicel (kantitatif) | Olasılıklar ve sonuçlar gerçek sayısal değerlerle (ör. yılda olay sıklığı) hesaplanır | Hata ağacı analizi (FTA), olay ağacı analizi (ETA), nicel risk analizi |

Ayrıca yöntemler yaklaşım biçimine göre de ayrılabilir:

- **Tümevarımsal (ileriye doğru)**: Bir başlangıç olayından ya da bileşen arızasından yola çıkarak olası sonuçları araştırır
  (FMEA, olay ağacı, HAZOP).
- **Tümdengelimsel (geriye doğru)**: İstenmeyen bir sonuçtan (tepe olay) yola çıkarak buna yol açabilecek nedenleri araştırır
  (hata ağacı).

> 💡 Yöntem seçerken sorulacak soru şudur: "Bu işyerindeki tehlikelerin niteliğine ve elimdeki veriye en uygun yöntem hangisi?"
> Bir büro için ayrıntılı hata ağacı gereksiz, bir rafineri için yalnızca kontrol listesi ise yetersizdir.

## 2. Kontrol listeleri ve ön tehlike analizi

### 2.1. Kontrol listeleri (checklist)

Kontrol listeleri, mevzuat, standartlar ve deneyime dayanarak hazırlanmış soru listeleridir: "Makinenin acil durdurma butonu
var mı ve çalışıyor mu?", "Elektrik panosu kilitli mi?", "Yangın söndürücülerin kontrol tarihi geçerli mi?" gibi. Avantajları
basit, hızlı ve sistemli olmalarıdır. Dezavantajları ise listede olmayan tehlikeleri yakalayamamaları ve yalnızca "var/yok"
düzeyinde bilgi vermeleridir; risklerin büyüklüğünü sıralamazlar. Bu nedenle genellikle başka yöntemlerle birlikte, tehlikelerin
tanımlanması aşamasında kullanılır.

### 2.2. Ön tehlike analizi (PHA)

Ön tehlike analizi, özellikle bir sistemin **tasarım aşamasında** başlıca tehlikeleri ve bunların olası sonuçlarını belirlemek
için kullanılan nitel bir yöntemdir. Ayrıntılı bilgi henüz yokken hangi bölümlerin daha ayrıntılı analiz gerektirdiğini ortaya
koyar.

### 2.3. "Ya olursa" (what-if) analizi

Deneyimli bir ekibin "Pompa durursa ne olur?", "Operatör vanayı yanlış açarsa ne olur?" gibi sorular sorarak olası sapmaları ve
sonuçlarını tartıştığı serbest yapılı bir yöntemdir. Kontrol listesiyle birlikte kullanılabilir.

## 3. 5×5 L tipi matris yöntemi

### 3.1. Mantık

L tipi matris yönteminde risk, **olasılık** ve **şiddet** puanlarının çarpımıyla bulunur:

**Risk skoru (R) = Olasılık (O) × Şiddet (Ş)**

Her iki faktör 1 ile 5 arasında puanlanır. Yaygın kullanılan ölçek şöyledir (ifadeler kaynaktan kaynağa küçük farklılıklar gösterebilir):

| Puan | Olasılık | Şiddet |
|---|---|---|
| 1 | Çok küçük: hemen hemen hiç | Çok hafif: iş saati kaybı yok, ilk yardım gerektirir |
| 2 | Küçük: çok az, yılda bir gibi | Hafif: iş günü kaybı yok, ayakta tedavi |
| 3 | Orta: az, yılda birkaç kez | Orta: hafif yaralanma, yatarak tedavi |
| 4 | Yüksek: sıklıkla, ayda bir gibi | Ciddi: ciddi yaralanma, uzuv kaybı, meslek hastalığı |
| 5 | Çok yüksek: hemen hemen kesin, haftada bir veya daha sık | Çok ciddi: ölüm, sürekli iş göremezlik |

### 3.2. Matris ve risk düzeyleri

Çarpım 1 ile 25 arasında bir değer verir. Mümkün değerler 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20 ve 25'tir. Yaygın kullanılan
derecelendirme şöyledir:

| Risk skoru | Risk düzeyi | Yapılacak işlem |
|---|---|---|
| 1 | Önemsiz | Önlem gerekmeyebilir, kayıt tutulur |
| 2-6 | Düşük (katlanılabilir) | Mevcut önlemler sürdürülür, izlenir |
| 8-12 | Orta | Önlemler planlanır ve belirli bir süre içinde uygulanır |
| 15-16 | Yüksek (önemli) | Risk azaltılıncaya kadar işe başlanmamalı veya iş kısıtlanmalı, acil önlem alınır |
| 20-25 | Tolere edilemez | Risk kabul edilebilir düzeye indirilinceye kadar işe başlanmaz, devam eden iş durdurulur |

> 💡 Bazı tablolar 15-16-20'yi "önemli", yalnızca 25'i "tolere edilemez" sayar; sınavda dersinizde verilen tabloyu kullanın.

### 3.3. Örnek

Bir şantiyede iskele üzerinde korkuluk olmadan çalışılmaktadır. Ekip olasılığı 4 (sıklıkla), şiddeti 5 (ölüm) olarak
değerlendirmiştir.

R = 4 × 5 = **20** → **Tolere edilemez.** Korkuluklar takılıncaya kadar iskelede çalışma durdurulmalıdır. Korkuluk, ara korkuluk ve
topuk levhası takıldıktan sonra olasılık 1'e iner: R = 1 × 5 = **5** → düşük risk.

Bu örnek önemli bir noktayı da gösterir: önlemler çoğu zaman **olasılığı** düşürür; şiddet (düşme sonucunda ölüm olasılığı) aynı
kalabilir. Şiddeti düşüren önlemler de vardır (ör. yükseklik azaltılırsa veya güvenlik ağı kurulursa).

### 3.4. Avantaj ve sınırlılıklar

- **Avantajlar**: Basit, hızlı, anlaşılır; görsel olarak kolay sunulur; çalışanların katılımına uygundur.
- **Sınırlılıklar**: Puanlar özneldir, farklı kişiler farklı puan verebilir; maruziyet sıklığını ayrıca dikkate almaz; 5 kademeli
  ölçek ayrıntıyı sınırlar; aynı skor (ör. 5 × 2 = 10 ve 2 × 5 = 10) farklı nitelikteki riskleri eşitleyebilir. Bu son nokta
  önemlidir: yüksek şiddetli ama düşük olasılıklı riskler gözden kaçırılmamalıdır.

## 4. Fine-Kinney yöntemi

### 4.1. Mantık

Fine-Kinney yöntemi, riski üç faktörün çarpımıyla hesaplar:

**R = Olasılık (O) × Frekans (F) × Şiddet (Ş)**

Buradaki **frekans**, tehlikeye **maruz kalma sıklığını** ifade eder. Bu üçüncü faktör, L matrisine göre daha ayrıntılı bir
değerlendirme sağlar. Yaygın kullanılan ölçek şöyledir:

| Olasılık (O) | Değer | Frekans (F) | Değer | Şiddet (Ş) | Değer |
|---|---|---|---|---|---|
| Pratik olarak imkânsız | 0,2 | Çok seyrek (yılda bir veya daha az) | 0,5 | Önemsiz (ilk yardım) | 1 |
| Zayıf ihtimal | 0,5 | Oldukça seyrek (yılda birkaç kez) | 1 | Önemli (iş günü kaybı yok, dış tedavi) | 3 |
| Oldukça düşük ihtimal | 1 | Seyrek (ayda bir) | 2 | Ciddi (iş günü kaybı, yaralanma) | 7 |
| Nadir fakat olabilir | 3 | Ara sıra (haftada bir) | 3 | Çok ciddi (uzuv kaybı, kalıcı hasar) | 15 |
| Kuvvetle muhtemel | 6 | Sıklıkla (günde bir veya birkaç) | 6 | Çok kötü (ölüm) | 40 |
| Çok kuvvetli ihtimal (beklenir) | 10 | Hemen hemen sürekli (saatte birkaç) | 10 | Felaket (birden fazla ölüm) | 100 |

### 4.2. Risk sınıfları

Yaygın kullanılan derecelendirme şöyledir:

| Risk skoru (R) | Risk sınıfı | Eylem |
|---|---|---|
| R < 20 | Kabul edilebilir (katlanılabilir) | Önlem öncelikli değildir, izlenir |
| 20 ≤ R < 70 | Olası risk (dikkat edilmeli) | Gözetim altında uygulanmalı, uzun vadede önlem alınmalı |
| 70 ≤ R < 200 | Önemli risk | Kısa dönemde (birkaç ay içinde) önlem alınmalı |
| 200 ≤ R < 400 | Yüksek (esaslı) risk | Kısa sürede iyileştirme yapılmalı, gerekirse iş durdurulmalı |
| R ≥ 400 | Tolerans gösterilemez risk | Hemen önlem alınmalı, iş derhal durdurulmalı |

> ⚠️ Ölçek değerleri ve sınıf sınırları, farklı kaynaklarda ve kurum içi prosedürlerde küçük farklılıklar gösterebilir. Bir
> risk değerlendirmesinde kullanılan ölçek raporda açıkça belirtilmelidir.

### 4.3. Örnekler

**Örnek 1.** Bir pres makinesinin ışık perdesi arızalı ve operatör günde birçok kez elini kalıp bölgesine sokmaktadır. Kaza
"nadir fakat olabilir" (O = 3), maruziyet "sıklıkla" (F = 6), olası sonuç uzuv kaybı (Ş = 15) olarak değerlendirilmiştir.

R = 3 × 6 × 15 = **270** → **Yüksek risk** (200 ≤ R < 400). Işık perdesi onarılıncaya kadar makine çalıştırılmamalıdır.

Işık perdesi onarılıp iki el kumandası eklendikten sonra olasılık "oldukça düşük ihtimal"e (O = 1) inerse:
R = 1 × 6 × 15 = **90** → **Önemli risk.** Hâlâ ek önlem (ör. otomatik besleme ile elin kalıp bölgesine girme ihtiyacını ortadan
kaldırmak) değerlendirilmelidir. Otomatik besleme ile O = 0,5'e düşerse R = 0,5 × 6 × 15 = 45 → olası risk.

**Örnek 2.** Bir depoda haftada bir yapılan raf üstü stok sayımında (F = 3) korkuluksuz bir platformdan düşme olasılığı
"nadir fakat olabilir" (O = 3), sonucu ölüm (Ş = 40) olarak değerlendirilmiştir.

R = 3 × 3 × 40 = **360** → **Yüksek risk.**

**Örnek 3.** Bir ofiste ayda bir kullanılan basamaklı merdivenden düşme: O = 1, F = 2, Ş = 7 → R = 1 × 2 × 7 = **14** →
**Kabul edilebilir.**

### 4.4. Avantaj ve sınırlılıklar

- **Avantajlar**: Maruziyet sıklığını dikkate alır; geniş ölçek aralığı sayesinde riskler arasında daha iyi ayrım sağlar; özellikle
  sanayide yaygın kullanılır.
- **Sınırlılıklar**: Puanlama yine özneldir; ölçeklerin doğrusal olmaması yorumlamayı zorlaştırabilir; büyük skorlar yanıltıcı bir
  kesinlik izlenimi verebilir.

## 5. HAZOP (Tehlike ve İşletilebilirlik Çalışması)

**HAZOP**, özellikle kimya, petrokimya, ilaç ve enerji gibi **proses endüstrilerinde** kullanılan, sistemli ve ekip çalışmasına
dayalı nitel bir yöntemdir. Proses, borulama ve enstrümantasyon diyagramları (P&ID) üzerinde **düğüm** adı verilen bölümlere
ayrılır. Her düğüm için proses **parametreleri** (akış, basınç, sıcaklık, seviye, bileşim) ile **kılavuz kelimeler** birleştirilerek
olası **sapmalar** üretilir:

| Kılavuz kelime | Anlamı | Örnek sapma |
|---|---|---|
| Yok (no / none) | Tasarım amacının tamamen olumsuzlanması | Akış yok |
| Daha fazla (more) | Niceliksel artış | Daha yüksek basınç |
| Daha az (less) | Niceliksel azalma | Daha düşük sıcaklık |
| Ayrıca (as well as) | Niteliksel artış | Akışta ayrıca su var (kirlilik) |
| Kısmen (part of) | Niteliksel azalma | Bileşimde bir bileşen eksik |
| Ters (reverse) | Mantıksal tersi | Ters akış |
| Başka (other than) | Tamamen farklı durum | Yanlış madde beslenmesi |

Her sapma için **nedenler**, **sonuçlar**, **mevcut korumalar** ve **öneriler** tabloya yazılır. Örneğin bir reaktörün soğutma
suyu hattında "akış yok" sapmasının nedeni pompa arızası veya kapalı unutulmuş vana olabilir; sonucu reaktörde sıcaklık artışı ve
kontrolsüz reaksiyondur; mevcut koruma yüksek sıcaklık alarmıdır; öneri ise yedek pompa ve otomatik besleme kesme sistemidir.

HAZOP; çok disiplinli bir ekip (proses, mekanik, enstrümantasyon, işletme, İSG), deneyimli bir lider ve ayrıntılı tasarım bilgisi
gerektirir. Zaman alıcıdır ancak karmaşık proseslerde tasarım hatalarını ortaya çıkarmada çok etkilidir.

## 6. FMEA (Hata Türleri ve Etkileri Analizi)

**FMEA**, bir sistemin her **bileşeni** için olası **hata türlerini**, bunların **etkilerini** ve **nedenlerini** sistemli biçimde
inceleyen tümevarımsal bir yöntemdir. Otomotiv, havacılık ve imalat sanayiinde yaygındır. Her hata türü için üç puan verilir
(genellikle 1-10):

- **Şiddet (S)**: Hatanın etkisinin büyüklüğü,
- **Olasılık / oluşma (O)**: Hatanın ortaya çıkma sıklığı,
- **Saptanabilirlik (D)**: Hatanın, etkisini göstermeden önce fark edilme güçlüğü (fark edilmesi zorsa puan yüksektir).

**Risk öncelik sayısı (RÖS veya RPN) = S × O × D**

RPN 1 ile 1000 arasında değişir. Yüksek RPN'li hata türlerine öncelik verilir. Ayrıca şiddeti çok yüksek olan hata türleri, RPN
düşük olsa bile ayrıca ele alınmalıdır.

**Örnek.** Bir vincin halat sistemi için iki hata türü değerlendirilmiş olsun:

| Hata türü | S | O | D | RPN |
|---|---|---|---|---|
| Halatın tel kopması nedeniyle zayıflaması | 9 | 3 | 7 | 189 |
| Sınır şalterinin arızalanması | 8 | 5 | 4 | 160 |

Halat zayıflamasının saptanması zor olduğundan (D = 7) RPN daha yüksektir. Önlem olarak periyodik halat muayenesi sıklaştırılırsa
saptanabilirlik puanı düşer ve RPN azalır.

## 7. Hata ağacı analizi (FTA)

**Hata ağacı analizi**, istenmeyen bir **tepe olaydan** (ör. "tankta patlama") başlayarak bu olaya yol açabilecek nedenleri
**mantık kapıları** ile geriye doğru dallandıran tümdengelimsel bir yöntemdir. En alttaki olaylara **temel olaylar** denir.

- **VE kapısı**: Üst olayın gerçekleşmesi için alt olayların **hepsinin** birlikte gerçekleşmesi gerekir. Bağımsız olaylar için:
  **P = P₁ × P₂ × …**
- **VEYA kapısı**: Alt olaylardan **herhangi birinin** gerçekleşmesi yeterlidir. Bağımsız olaylar için:
  **P = 1 − (1 − P₁)(1 − P₂)…** Olasılıklar küçükse yaklaşık olarak **P ≈ P₁ + P₂ + …** alınabilir.

**Örnek.** Bir basınçlı tankta aşırı basınç sonucu patlama (tepe olay) için iki koşulun birlikte gerçekleşmesi gerektiği
varsayılsın: basıncın yükselmesi **VE** emniyet ventilinin açılmaması.

- Basıncın yükselmesi: basınç kontrol vanası arızası (P = 0,1) **VEYA** operatör hatası (P = 0,05).
  P(basınç yükselmesi) = 1 − (1 − 0,1)(1 − 0,05) = 1 − 0,9 × 0,95 = 1 − 0,855 = **0,145** {{neden: VEYA kapısı için tümleyen olasılıkların çarpımını birden çıkar}}
- Emniyet ventilinin açılmaması: P = 0,02
- P(patlama) = 0,145 × 0,02 = **0,0029**

Bu sonuç, emniyet ventilinin güvenilirliğinin ne kadar kritik olduğunu gösterir: ventilin arıza olasılığı yarıya indirilirse
patlama olasılığı da yarıya iner. Hata ağacı, hangi bileşene yatırım yapılmasının en etkili olacağını gösteren güçlü bir araçtır.
**Minimal kesim kümeleri**, tepe olayı tek başına oluşturmaya yeten en küçük temel olay kombinasyonlarıdır; bu örnekte
{kontrol vanası arızası, ventil arızası} ve {operatör hatası, ventil arızası} kümeleridir.

## 8. Olay ağacı analizi (ETA)

**Olay ağacı analizi**, bir **başlangıç olayından** (ör. yangın çıkması) yola çıkarak güvenlik sistemlerinin çalışıp çalışmamasına
göre olası **sonuç senaryolarını** ileriye doğru dallandıran tümevarımsal bir yöntemdir. Her dal "başarılı/başarısız" olarak ikiye
ayrılır; bir senaryonun olasılığı, yol üzerindeki olasılıkların çarpımıdır.

**Örnek.** Bir depoda yangın başlama sıklığı yılda 0,01 olsun. Sprinkler sisteminin çalışma olasılığı 0,9, yangın alarmının çalışma
olasılığı 0,95'tir.

| Senaryo | Hesap | Yıllık sıklık |
|---|---|---|
| Sprinkler çalışır, alarm çalışır (yangın kontrol altında, tahliye başarılı) | 0,01 × 0,9 × 0,95 | 0,00855 |
| Sprinkler çalışır, alarm çalışmaz | 0,01 × 0,9 × 0,05 | 0,00045 |
| Sprinkler çalışmaz (yangın büyür) | 0,01 × 0,1 | 0,001 |

Senaryoların toplamı başlangıç olayının sıklığına (0,01) eşittir. Olay ağacı, hangi güvenlik katmanının başarısızlığının en ağır
sonuçlara yol açtığını görmeyi sağlar.

## 9. Diğer yöntemler

- **Papyon (bow-tie) analizi**: Merkezde bir tehlikeli olay bulunur; sol tarafta nedenler ve önleyici bariyerler (hata ağacına
  benzer), sağ tarafta sonuçlar ve azaltıcı bariyerler (olay ağacına benzer) gösterilir. Yönetime görsel bir özet sunar.
- **İş güvenliği analizi (İGA / JSA)**: Bir iş adım adım ayrılır; her adımın tehlikeleri ve önlemleri belirlenir. Rutin işlerin
  güvenli çalışma talimatlarına dönüştürülmesinde yararlıdır.
- **Risk değerlendirme karar matrisi, X tipi matris, SWIFT** gibi başka yöntemler de literatürde yer alır.

## 10. Yöntem seçimi

| Durum | Uygun yöntem(ler) |
|---|---|
| Küçük işyeri, basit tehlikeler | Kontrol listesi + L tipi matris |
| Genel imalat, atölye, şantiye | L tipi matris veya Fine-Kinney, İş güvenliği analizi |
| Kimyasal proses tasarımı | HAZOP, hata ağacı, olay ağacı |
| Makine ve ürün tasarımı | FMEA, hata ağacı |
| Büyük kaza senaryoları | Papyon, olay ağacı, nicel risk analizi |

Yöntemler birbirini dışlamaz. Örneğin bir kimya tesisinde genel işyeri riskleri Fine-Kinney ile, proses güvenliği ise HAZOP ve
hata ağacı ile değerlendirilebilir.

## Özet

- Yöntemler nitel, yarı nicel ve nicel olarak; yaklaşım bakımından tümevarımsal ve tümdengelimsel olarak sınıflandırılır.
- L tipi matris: R = O × Ş (1-5); 1 önemsiz, 2-6 düşük, 8-12 orta, 15-16 yüksek, 20-25 tolere edilemez.
- Fine-Kinney: R = O × F × Ş; R < 20 kabul edilebilir, 20-70 olası, 70-200 önemli, 200-400 yüksek, 400 ve üzeri tolerans
  gösterilemez. Frekans maruziyet sıklığıdır.
- HAZOP, kılavuz kelimelerle proses parametrelerindeki sapmaları sistemli olarak inceler.
- FMEA'da RPN = Şiddet × Oluşma × Saptanabilirlik.
- Hata ağacında VE kapısı olasılıkları çarpar, VEYA kapısı 1 − Π(1 − Pᵢ) ile birleştirir. Olay ağacında senaryo olasılığı yol
  üzerindeki olasılıkların çarpımıdır.
- Yöntem; işyerinin niteliğine, tehlikelere ve eldeki veriye göre seçilir; kullanılan ölçek raporda belirtilir.
