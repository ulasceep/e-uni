# Demir–Karbon Sistemi ve Faz Dönüşümleri

Çelikler ve dökme demirler en çok kullanılan mühendislik malzemeleridir. Özelliklerinin bu kadar geniş aralıkta
ayarlanabilmesinin nedeni, **demir–karbon faz diyagramı** ve soğuma hızına bağlı **faz dönüşümleridir**. Bu hafta
Fe–Fe₃C diyagramını, perlitin oluşumunu, dönüşüm kinetiğini ve TTT/CCT diyagramlarını inceliyoruz.

## 1. Demirin fazları ve Fe–Fe₃C diyagramı

| Faz | Kristal yapı | Karbon çözünürlüğü | Not |
|---|---|---|---|
| **α-ferrit** | HMK (BCC) | en çok **%0,022** (727 °C) | Yumuşak, sünek, manyetik (770 °C altında) |
| **γ-östenit** | YMK (FCC) | en çok **%2,14** (1147 °C) | 727 °C altında kararlı değil (sade karbonlu çelikte) |
| **δ-ferrit** | HMK | küçük | Yalnız yüksek sıcaklıkta |
| **Sementit Fe₃C** | ortorombik | **%6,70 C** | Çok sert, gevrek; metallerarası bileşik |

FCC'deki oktaedral boşluklar daha büyük olduğu için östenit, ferritten çok daha fazla karbon çözer.

Diyagramdaki önemli tepkimeler:
- **Ötektik** (1147 °C, %4,30 C): L → γ + Fe₃C (ledeburit).
- **Ötektoid** (727 °C, **%0,76 C**): **γ → α + Fe₃C** (perlit).
- Peritektik (1493 °C): L + δ → γ.

Sınıflandırma: **%0,008 C'ye kadar demir**, **%0,008–2,14 C çelik**, **%2,14–6,70 C dökme demir** (pratikte %3–4,5).

## 2. Ötektoid, ötektoid altı ve ötektoid üstü çelikler

**Perlit**: ötektoid dönüşümde oluşan, ferrit ve sementitin ardışık ince **lamelleri**. Karbonun kısa mesafelerde
difüzyonuyla oluşur. Perlit içinde: W_α = (6,70 − 0,76)/(6,70 − 0,022) ≈ **0,89**, W_Fe₃C ≈ **0,11** (lamel kalınlık
oranı yaklaşık 8:1). {{neden: Ötektoid bileşiminde ferrit ve sementit sınırlarıyla kaldıraç kuralını uygula}}

- **Ötektoid çelik (%0,76 C)**: tamamen perlit.
- **Ötektoid altı (< %0,76 C)**: 727 °C üstünde α + γ bölgesinde **ötektoid öncesi (proötektoid) ferrit**, eski östenit tane
  sınırlarında oluşur; kalan γ, 727 °C'de perlite dönüşür. Yapı: ferrit + perlit.
  - Örnek %0,40 C: W_α' = (0,76 − 0,40)/(0,76 − 0,022) ≈ **0,49**, W_perlit ≈ **0,51**. {{neden: Ötektoid sıcaklığının hemen üstünde kaldıraç kuralını uygula}}
  - Toplam ferrit (727 °C hemen altı): (6,70 − 0,40)/(6,70 − 0,022) ≈ **0,94**; toplam Fe₃C ≈ 0,06. {{neden: Ferrit ve sementit sınır bileşimleriyle kaldıraç kuralını uygula ¦ Toplam ferrit kesrini birden çıkar}}
- **Ötektoid üstü (> %0,76 C)**: γ + Fe₃C bölgesinde **proötektoid sementit** tane sınırlarında oluşur; yapı sementit + perlit.
  - Örnek %1,2 C: W_Fe₃C' = (1,2 − 0,76)/(6,70 − 0,76) ≈ **0,074**, W_perlit ≈ **0,93**. {{neden: Ötektoid ve sementit bileşimleri arasında kaldıraç kuralını uygula}}

Kaldıraç kuralını uygularken: proötektoid faz oranı için bağ çizgisi **ötektoid sıcaklığın hemen üstünde** (α–γ ya da
γ–Fe₃C), toplam faz oranı için **hemen altında** (α–Fe₃C) alınır.

## 3. Faz dönüşüm kinetiği

Katı hal dönüşümleri anında olmaz: **çekirdeklenme** ve **büyüme** gerekir; ikisi de difüzyona bağlıdır.

- **Avrami denklemi**: dönüşmüş oran **y = 1 − exp(−k·tⁿ)**. Eğri S biçimlidir: başta yavaş (çekirdeklenme), ortada hızlı,
  sonda yavaş.
- Dönüşüm hızı genellikle **r = 1/t₀,₅** (yarısının dönüştüğü süre) ile tanımlanır.
  Örnek: n = 2,5, t₀,₅ = 100 s ⇒ k = ln2/100^2,5 ≈ 6,9×10⁻⁶; %90 dönüşüm için t = (ln10/k)^(1/n) ≈ **162 s**. {{neden:  ¦ Avrami denkleminde yarılanma süresini yazıp k sabitini çek ¦ Avrami denkleminde dönüşüm oranını yazıp t değerini çek}}
- Sıcaklığın etkisi: dönüşüm sıcaklığının hemen altında **itici güç** (aşırı soğuma) azdır, çekirdeklenme yavaş; çok düşük
  sıcaklıkta da **difüzyon** yavaştır. Bu yüzden hız ara bir sıcaklıkta en yüksektir ⇒ TTT diyagramındaki "**burun**".

## 4. İzotermal dönüşüm (TTT) diyagramları

Ötektoid çelik östenitlenip hızla belirli bir sıcaklığa indirilir ve orada tutulursa dönüşümün başlama ve bitiş süreleri
logaritmik zaman ekseninde çizilir.

- **Burnun üstünde** (~540–727 °C): **perlit**. Yüksek sıcaklıkta **kaba perlit** (kalın lamel, daha yumuşak), düşük
  sıcaklıkta **ince perlit** (ince lamel, daha sert ve dayanımlı).
- **Burnun altında** (~215–540 °C): **beynit**: ince iğneli/tabakalı ferrit ve sementit; üst ve alt beynit. Perlitten sert,
  tokluğu iyi.
- **Martenzit**: östenit, difüzyona fırsat vermeden **M_s** (başlama) sıcaklığının altına hızla soğutulursa **difüzyonsuz,
  kayma türü** dönüşümle oluşur. Karbon atomları yerinde kalır, yapı **HMT (BCT)** olur; çok sert ve gevrek. Dönüşüm
  zamana değil **sıcaklığa** bağlıdır (atermal); M_s ile M_f arasında ilerler, TTT diyagramında yatay çizgilerle gösterilir.
- **Küreselleşmiş sementit (spheroidite)**: perlit ya da beynit ötektoid altında uzun süre (ör. 700 °C'de 18–24 saat)
  tutulursa sementit küreler hâline gelir; arayüz alanı azalır. En yumuşak ve en sünek yapı; talaşlı işlemeyi kolaylaştırır.

Alaşım elementleri (Cr, Ni, Mo, W…) burnu **sağa kaydırır** (dönüşüm gecikir) ⇒ daha yavaş soğutmada da martenzit elde
edilebilir.

## 5. Sürekli soğuma dönüşümü (CCT)

Gerçek ısıl işlemlerde parça sürekli soğur; bu durumda **CCT diyagramları** kullanılır. TTT'ye göre eğriler **aşağı ve
sağa** kayar. Sade karbonlu ötektoid çelikte sürekli soğumada beynit oluşmaz (perlit bölgesi beynit burnunu örter).

- **Kritik soğuma hızı**: tamamen martenzit elde etmek için gereken en düşük soğuma hızı; burnu teğet geçen eğri.
- Soğuma hızı arttıkça: kaba perlit → ince perlit → perlit + martenzit → **martenzit**.

## 6. Mikroyapı–özellik ilişkisi

| Yapı | Sertlik/dayanım | Süneklik |
|---|---|---|
| Küreselleşmiş sementit | en düşük | en yüksek |
| Kaba perlit | ↑ | ↓ |
| İnce perlit | ↑ | ↓ |
| Beynit | ↑ | ↓ |
| Martenzit | **en yüksek** | **en düşük** (gevrek) |
| Temperlenmiş martenzit | martenzitten biraz düşük | çok daha iyi tokluk |

Karbon oranı arttıkça perlitik çeliklerin sertliği ve dayanımı artar, sünekliği azalır (Fe₃C sert ve gevrektir).
Martenzitin sertliği de esas olarak **karbon oranına** bağlıdır.

## Özet

- Fe–Fe₃C: α (%0,022 C), γ (%2,14 C), Fe₃C (%6,70 C); ötektoid 727 °C, %0,76 C: γ → α + Fe₃C (perlit).
- Ötektoid altı: proötektoid ferrit + perlit; ötektoid üstü: proötektoid sementit + perlit; oranlar kaldıraç kuralıyla.
- Kinetik: Avrami y = 1 − exp(−ktⁿ); TTT burnu itici güç–difüzyon dengesinden doğar.
- Perlit (kaba/ince), beynit, martenzit (difüzyonsuz, BCT, sert), küreselleşmiş sementit (yumuşak).
- CCT: sürekli soğuma; kritik soğuma hızı martenzit için sınırdır.
