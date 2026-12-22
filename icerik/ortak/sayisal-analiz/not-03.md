# Doğrusal Olmayan Denklemler I: Kapalı Yöntemler

Mühendislikte çok sık karşılaşılan bir soru şudur: "Hangi x değeri için f(x) = 0 olur?" Bu x değerine denklemin **kökü**
ya da fonksiyonun **sıfırı** denir. İkinci derece denklem için formülümüz var, ama x³ − x − 2 = 0, e^(−x) = x ya da bir
boru akışındaki sürtünme katsayısını veren Colebrook denklemi için kapalı formül yoktur ya da kullanışsızdır. Bu hafta
kökü **iki uç nokta arasında hapseden** ve aralığı adım adım daraltan **kapalı (bracketing) yöntemleri** öğreneceğiz:
grafik yöntem, ikiye bölme (bisection) ve regula falsi (yanlış konum).

## 1. Kök kavramı ve grafik yöntem

Her denklem f(x) = 0 biçimine getirilebilir. Örneğin e^(−x) = x denklemi f(x) = e^(−x) − x = 0 olarak yazılır. Kök,
y = f(x) grafiğinin x eksenini kestiği noktadır. {{neden:  ¦ Tüm terimleri bir tarafa toplayıp f(x) oluştur ¦ }}

**Grafik yöntem** en basit yaklaşımdır: fonksiyon çizilir ve eksenin kesildiği yer okunur. Kaba bir tahmin (genellikle
1-2 anlamlı basamak) verir, ancak çok değerlidir:

- Kaç kök olduğunu ve yaklaşık nerede olduklarını gösterir.
- Daha hassas yöntemlere **başlangıç tahmini** ya da **başlangıç aralığı** sağlar.
- Katlı kök, süreksizlik, birbirine çok yakın kökler gibi sorunlu durumları önceden fark ettirir.

Bilgisayarda grafik yöntemin karşılığı **artımlı arama (incremental search)**dır: x ekseni Δx genişliğinde alt aralıklara
bölünür ve f'nin işaret değiştirdiği alt aralıklar kaydedilir. Δx çok büyük seçilirse birbirine yakın iki kök kaçırılabilir;
çok küçük seçilirse arama pahalılaşır.

## 2. Ara değer teoremi ve kök aralığı

Kapalı yöntemlerin dayanağı şu teoremdir:

**f, [a, b] aralığında sürekli ve f(a)·f(b) < 0 ise (a, b) aralığında en az bir kök vardır.**

Grafik yorumlarla şu durumlar akılda tutulmalıdır:

- f(a) ve f(b) **farklı işaretli** ise aralıkta **tek sayıda** kök vardır (1, 3, 5…).
- f(a) ve f(b) **aynı işaretli** ise aralıkta **hiç kök yoktur ya da çift sayıda** kök vardır.
- **Çift katlı kökler** (ör. f(x) = (x − 2)²) fonksiyonu işaret değiştirmeden ekseni sadece teğet geçtiği için kapalı
  yöntemlerle **bulunamaz**.
- **Süreksizlikler** yanıltabilir: f(x) = 1/(x − 1) fonksiyonu [0, 2] aralığında işaret değiştirir, ama kök yoktur; işaret
  değişimi bir asimptottan kaynaklanır.

## 3. İkiye bölme (bisection) yöntemi

İkiye bölme yönteminin fikri son derece basittir: kökü içeren aralığı her adımda **ortadan ikiye** böl ve kökün hangi
yarıda kaldığını işaret kontrolüyle belirle.

### Algoritma

1. f(a)·f(b) < 0 olacak biçimde a ve b seç.
2. Orta noktayı hesapla: **c = (a + b)/2**.
3. Kontrol et:
   - f(a)·f(c) < 0 ise kök sol yarıdadır: **b = c**.
   - f(a)·f(c) > 0 ise kök sağ yarıdadır: **a = c**.
   - f(a)·f(c) = 0 ise kök c'dir, dur.
4. |εₐ| = |(c_yeni − c_eski)/c_yeni|·%100 < εₛ ise dur, değilse 2. adıma dön.

### Çözümlü örnek: x³ − x − 2 = 0

f(1) = −2 < 0, f(2) = 4 > 0 olduğundan [1, 2] aralığında kök vardır. Gerçek kök 1,5213797'dir.

| i | a | b | c | f(c) | εₐ (%) |
|---|---|---|---|---|---|
| 1 | 1 | 2 | 1,5 | −0,125 | – |
| 2 | 1,5 | 2 | 1,75 | 1,609375 | 14,29 |
| 3 | 1,5 | 1,75 | 1,625 | 0,666016 | 7,69 |
| 4 | 1,5 | 1,625 | 1,5625 | 0,252197 | 4,00 |
| 5 | 1,5 | 1,5625 | 1,53125 | 0,059113 | 2,04 |
| 6 | 1,5 | 1,53125 | 1,515625 | −0,034054 | 1,03 |
| 7 | 1,515625 | 1,53125 | 1,5234375 | 0,012250 | 0,513 |

Okuma örneği: 1. adımda f(1)·f(1,5) = (−2)(−0,125) > 0 olduğundan kök sağ yarıdadır ve a = 1,5 olur. 2. adımda
f(1,5)·f(1,75) < 0 olduğundan b = 1,75 olur. Yedi adımda εₐ yaklaşık %0,5'e inmiştir; gerçek hata
|1,5213797 − 1,5234375| ≈ 0,00206'dır.

### Gereken iterasyon sayısı

İkiye bölmenin büyük avantajı, hatanın **önceden** hesaplanabilmesidir. Başlangıç aralığı Δx⁰ = b − a ise n iterasyondan
sonra aralık Δx⁰/2ⁿ olur. n. iterasyonda hesaplanan orta nokta cₙ bu yeni aralığın bir ucudur ve kök de aralığın
içindedir; bu yüzden **|kök − cₙ| ≤ Δx⁰/2ⁿ** sağlanır. Bir sonraki orta nokta kullanılırsa sınır yarıya iner. Yaygın
kullanılan biçim, aralığın genişliğinin istenen mutlak hata E_ad'nin altına inmesini şart koşar:

**Δx⁰/2ⁿ ≤ E_ad ⇒ n ≥ log₂(Δx⁰/E_ad) = ln(Δx⁰/E_ad)/ln 2** {{neden: İkiye bölme hata sınırını hedeflenen toleransla kısıtla ¦ İki tarafın logaritmasını alarak iterasyon sayısı n'yi çek}}

| Δx⁰ | E_ad | log₂(Δx⁰/E_ad) | n |
|---|---|---|---|
| 1 | 0,01 | 6,64 | 7 |
| 1 | 0,001 | 9,97 | 10 |
| 1 | 10⁻⁴ | 13,29 | 14 |
| 2 | 10⁻⁶ | 20,93 | 21 |

Her iterasyon hatayı yarıya indirdiğinden, her **yaklaşık 3,3 iterasyon** bir ondalık basamak kazandırır (log₂10 ≈ 3,32).

### Avantaj ve sınırlılıklar

- **Her zaman yakınsar** (aralık doğru seçildiyse). Bu, açık yöntemlerde olmayan bir güvencedir.
- Hata sınırı önceden bilinir.
- Yalnızca f'nin işaretini kullanır; türev gerektirmez.
- Ancak **yavaştır** (doğrusal yakınsama, oran 1/2). f'nin büyüklüğündeki bilgiyi kullanmaz: f(a) = −0,001 ve
  f(b) = 100 olsa bile orta noktayı seçer.

### Uygulama notu: işlem sayısını azaltmak

Her adımda f(a) yeniden hesaplanmaz; f(a) ve f(b) değerleri saklanır, yalnızca f(c) yeni hesaplanır. Ayrıca çarpım
f(a)·f(c) çok küçük sayılarda alttan taşma yapabileceğinden işaretleri karşılaştırmak (sign(f(a)) ≠ sign(f(c))) daha
güvenlidir.

## 4. Regula falsi (yanlış konum) yöntemi

Regula falsi, ikiye bölmenin "kör" orta nokta seçimini akıllı bir seçimle değiştirir: (a, f(a)) ile (b, f(b)) noktalarını
birleştiren **kirişin x eksenini kestiği nokta** yeni tahmin olarak alınır. Fonksiyon değerlerinin büyüklüğü hesaba
katıldığından kök, |f|'si küçük olan uca daha yakın aranır.

Benzer üçgenlerden:

f(a)/(c − a) = f(b)/(c − b) ⇒ **c = b − f(b)(a − b)/(f(a) − f(b))** {{neden: Benzer üçgenlerden kirişin x eksenini kestiği oranı kur ¦ Eşitlikten yeni kök tahmini c'yi yalnız bırak}}

Eşdeğer biçim: c = [a·f(b) − b·f(a)]/[f(b) − f(a)]. Aralığın güncellenmesi ikiye bölmedeki gibidir.

### Çözümlü örnek: e^(−x) − x = 0

[0, 1] aralığında f(0) = 1 > 0, f(1) = −0,632121 < 0. Gerçek kök 0,5671433'tür.

| i | a | b | f(a) | f(b) | c | f(c) | εₐ (%) |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | −0,632121 | 0,612700 | −0,070814 | – |
| 2 | 0 | 0,612700 | 1 | −0,070814 | 0,572181 | −0,007888 | 7,08 |
| 3 | 0 | 0,572181 | 1 | −0,007888 | 0,567703 | −0,000877 | 0,789 |
| 4 | 0 | 0,567703 | 1 | −0,000877 | 0,567206 | −0,000098 | 0,0877 |
| 5 | 0 | 0,567206 | 1 | −0,000098 | 0,567150 | −0,000011 | 0,0098 |

İlk adımın hesabı: c = 1 − (−0,632121)(0 − 1)/(1 − (−0,632121)) = 1 − 0,632121/1,632121 = 0,612700. {{neden: Aralık uç değerlerini regula falsi formülünde yerine koy}}

Karşılaştırma için aynı problemde ikiye bölme 7. iterasyonda 0,570312 değerinde ve εₐ = %1,37'dedir. Regula falsi 5
iterasyonda 0,567150'ye (gerçek hata 7×10⁻⁶) ulaşmıştır.

Tabloda dikkat çeken bir durum vardır: **a = 0 ucu hiç değişmemektedir**. Fonksiyon aralıkta dışbükey (konveks) olduğu
için kiriş hep kökün aynı tarafına düşer ve bir uç "takılı kalır". Bu, regula falsinin yakınsamasını doğrusal yapar.

### Regula falsinin zayıf noktası

Bir ucun takılı kaldığı durumlar, fonksiyonun aralıkta belirgin biçimde eğri olduğu hallerde çok yavaş yakınsamaya yol
açabilir. Klasik örnek f(x) = x¹⁰ − 1, [0; 1,3] aralığıdır (kök x = 1):

| i | İkiye bölme c | Regula falsi c |
|---|---|---|
| 1 | 0,65 | 0,0943 |
| 2 | 0,975 | 0,1818 |
| 3 | 1,1375 | 0,2629 |
| 4 | 1,05625 | 0,3381 |
| 5 | 1,015625 | 0,4079 |

Beş iterasyonda ikiye bölme köke %1,6 yaklaşmışken regula falsi hâlâ 0,41'dedir. f(1,3) ≈ 12,79 çok büyük, f(0) = −1
küçük olduğundan kiriş hep sol uca yakın kesişir ve sağ uç hiç güncellenmez.

### Değiştirilmiş (modified) regula falsi

Çözüm basittir: bir uç **iki kez art arda** takılı kalırsa o uçtaki fonksiyon değeri **yarıya bölünür** (Illinois yöntemi).
Böylece kiriş takılı uca doğru çekilir ve yöntem çoğu durumda süperdoğrusal hızla yakınsar. Programlarda sayaçlarla
(iu, il) hangi ucun kaç kez değişmediği izlenir.

Aynı x¹⁰ − 1 örneğinde, bir uç ikinci kez değişmediğinde o uçtaki f değeri yarıya bölünerek uygulanan değiştirilmiş
yöntemin tahminleri şöyledir:

| i | a | b | c | f(c) |
|---|---|---|---|---|
| 1 | 0 | 1,3 | 0,0943 | −1,0000 |
| 2 | 0,0943 | 1,3 | 0,1818 | −1,0000 |
| 3 | 0,1818 | 1,3 | 0,3330 | −1,0000 |
| 4 | 0,3330 | 1,3 | 0,5634 | −0,9968 |
| 5 | 0,5634 | 1,3 | 0,8464 | −0,8114 |
| 6 | 0,8464 | 1,3 | 1,0749 | 1,0593 |
| 7 | 0,8464 | 1,0749 | 0,9455 | −0,4291 |
| 8 | 0,9455 | 1,0749 | 0,9828 | −0,1593 |
| 9 | 0,9828 | 1,0749 | 1,0041 | 0,0417 |
| 10 | 0,9828 | 1,0041 | 0,99968 | −0,0032 |

İkinci iterasyondan sonra b = 1,3 ucundaki f değeri her adımda yarıya bölünür (12,79 → 6,39 → 3,20 → …); kiriş sağa
doğru dönerek kesişimi köke taşır. Altıncı adımda b nihayet değişir ve 10. adımda tahmin 0,99968'e ulaşır. Klasik regula
falsi ise aynı sayıda adımda hâlâ 0,6 civarında kalır.

### Sözde kod

```
fonksiyon regula_falsi(f, a, b, es, maxit):
    fa = f(a); fb = f(b); c = a
    i = 0
    tekrarla:
        c_eski = c
        c = b - fb*(a - b)/(fa - fb)
        fc = f(c); i = i + 1
        eğer c ≠ 0 ise ea = |(c - c_eski)/c|*100
        eğer fa*fc < 0 ise: b = c; fb = fc
        değilse eğer fa*fc > 0 ise: a = c; fa = fc
        değilse: ea = 0
        eğer ea < es veya i ≥ maxit ise dur
    döndür c
```

İkiye bölmenin sözde kodu, yalnızca c satırının c = (a + b)/2 ile değiştirilmesiyle elde edilir. Her iki programda da
fonksiyon değerleri saklanarak her iterasyonda yalnızca bir yeni f hesabı yapılır; f'nin hesabı pahalıysa (örneğin her
değerlendirme bir benzetim gerektiriyorsa) bu önemli bir tasarruftur.

## 5. İki yöntemin karşılaştırılması

| Özellik | İkiye bölme | Regula falsi |
|---|---|---|
| Yeni tahmin | Orta nokta (a + b)/2 | Kirişin kesişimi |
| Kullanılan bilgi | Yalnızca f'nin işareti | f'nin işareti ve büyüklüğü |
| Yakınsama garantisi | Var | Var |
| Hata sınırı önceden | Biliniyor: (b − a)/2ⁿ | Bilinmiyor |
| Hız | Doğrusal, oran 1/2 | Genellikle daha hızlı, ama bir uç takılırsa çok yavaş |
| Aralık genişliği | Sıfıra gider | Sıfıra gitmeyebilir (takılı uç) |

Regula falsi'de aralık genişliği (b − a) sıfıra gitmeyebileceği için durdurma ölçütü aralık genişliğine değil, ardışık
tahminlerin farkına (εₐ) ya da |f(c)| değerine dayandırılmalıdır.

## 6. Durdurma ölçütleri

Pratikte şu ölçütlerden biri ya da birkaçı birlikte kullanılır:

1. **Bağıl yaklaşık hata**: |εₐ| < εₛ. Kök sıfıra yakınsa kullanılmamalıdır.
2. **Mutlak yaklaşık hata**: |c_yeni − c_eski| < E.
3. **Fonksiyon değeri**: |f(c)| < δ. Fonksiyon kök yakınında çok yatıksa (küçük eğim) |f(c)| küçük olduğu halde c kökten
   uzak olabilir; çok dikse tersi olabilir. Bu yüzden tek başına güvenilir değildir.
4. **İterasyon sınırı**: i ≥ i_maks. {{neden: Sonsuz döngüyü önlemek için üst adım sınırını denetle}}

## 7. Mühendislik uygulaması

Paraşütçü hız denklemi v(t) = (gm/c)(1 − e^(−ct/m))'den, belirli bir sürede belirli bir hıza ulaşması için gereken
sürükleme katsayısı c analitik olarak çözülemez. f(c) = (gm/c)(1 − e^(−ct/m)) − v = 0 biçiminde yazılır ve kapalı bir
yöntemle çözülür. Benzer biçimde:

- Bir kirişin sehiminin sıfır olduğu ya da en büyük olduğu nokta,
- Bir RLC devresinde akımın belirli bir değere düştüğü an,
- Gerçek gaz hal denklemlerinden (van der Waals) özgül hacim,
- Bir kanaldaki normal akış derinliği (Manning denklemi)

hep f(x) = 0 problemine dönüşür.

## 8. Kapalı yöntemler için kontrol listesi

Sınavda ya da programlamada hata yapmamak için şu adımlar izlenmelidir:

1. Fonksiyonu f(x) = 0 biçimine getir ve aralığın uçlarında **işaret kontrolü** yap.
2. Fonksiyonun aralıkta **sürekli** olduğundan emin ol.
3. Her satırda a, b, f(a), f(b), c, f(c) ve εₐ değerlerini yaz; f(a) ve f(b)'yi bir önceki satırdan taşı.
4. **Hangi ucun değiştiğini** f(a)·f(c) işaretine göre belirle.
5. Durdurma ölçütünü (εₛ ya da iterasyon sayısı) soruda verilen biçimde uygula ve sonucu istenen ondalığa yuvarla.

## Özet

- Kök, f(x) = 0'ı sağlayan x'tir. Grafik yöntem ve artımlı arama, kök sayısı ve başlangıç aralığı için kullanılır.
- f sürekli ve f(a)f(b) < 0 ise (a, b)'de en az bir kök vardır. Çift katlı kökler ve süreksizlikler kapalı yöntemleri yanıltır.
- **İkiye bölme**: c = (a + b)/2; her zaman yakınsar; n ≥ log₂(Δx⁰/E_ad) iterasyonla istenen hataya ulaşılır; her 3,3 {{neden: -}}
  iterasyon bir ondalık basamak kazandırır.
- **Regula falsi**: c = b − f(b)(a − b)/(f(a) − f(b)); genellikle ikiye bölmeden hızlıdır, ama bir uç takılı kalırsa
  (f eğri ise) çok yavaşlayabilir. Değiştirilmiş regula falsi bu sorunu giderir.
- Durdurma: εₐ, mutlak fark, |f(c)| ve iterasyon sınırı birlikte kullanılmalıdır.

## Sınavda nasıl çıkar?

- Verilen fonksiyon ve aralıkta 3-5 iterasyonluk ikiye bölme veya regula falsi tablosu kurma.
- Belirli bir hata için gereken ikiye bölme iterasyon sayısını hesaplama.
- İki yöntemi karşılaştırma; regula falsinin yavaş kaldığı durumu açıklama.
- Ara değer teoremi, çift katlı kök ve süreksizlik üzerine doğru/yanlış soruları.
