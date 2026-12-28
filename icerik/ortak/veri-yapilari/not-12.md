# Hash Tabloları ve Çakışma Çözümü

Bir öğrencinin bilgilerine numarasıyla, bir kelimenin anlamına kelimeyle **anında** ulaşmak istiyoruz. Dengeli ağaçlar bile O(log n) sürer.
**Hash tablosu**, anahtarı bir **hash fonksiyonuyla** doğrudan dizi indisine çevirerek ekleme, arama ve silmeyi **ortalama O(1)** sürede
yapar. Python'un `dict`'i, Java'nın `HashMap`'i, veritabanı indeksleri ve önbellekler hash tablosudur. Bu hafta hash fonksiyonlarını,
**çakışma** kavramını ve iki ana çözüm ailesini (zincirleme ve açık adresleme: doğrusal, karesel yoklama, çift hash), yük faktörünü ve
yeniden boyutlandırmayı öğreneceğiz.

## 1. Temel fikir

- m boyutlu bir dizi (tablo) ve **h(k) → 0 … m − 1** hash fonksiyonu.
- Anahtar k, `tablo[h(k)]` konumuna yerleştirilir; arama da aynı yere bakar.
- En basit hash fonksiyonu: **h(k) = k mod m** (bölme yöntemi).

Örnek, m = 10: h(23) = 3, h(43) = 3, h(27) = 7.

## 2. İyi bir hash fonksiyonu

- **Hızlı** hesaplanır.
- Anahtarları tabloya **düzgün (eşit) dağıtır**.
- Aynı anahtar için **her zaman aynı** sonucu verir.
- m genellikle **asal sayı** seçilir (ör. 7, 11, 13); 10 veya 2'nin kuvveti seçilirse yalnızca son basamaklar/bitler kullanılır,
  dağılım bozulabilir.

### String anahtarlar

- Karakter kodlarını toplamak kötüdür: "abc" ve "cab" aynı hash'i alır (294).
- **Polinom hash** (Horner yöntemi): `h = h * 31 + c` → sıra önemlidir. "abc" → 96354; mod 100 ⇒ 54.

## 3. Çakışma (collision)

Farklı anahtarlar aynı indise düşebilir (h(23) = h(43) = 3). Anahtar uzayı tablodan büyük olduğu için **çakışmalar kaçınılmazdır**
(güvercin yuvası ilkesi). İki çözüm ailesi vardır.

## 4. Zincirleme (ayrı zincirleme, chaining)

Her tablo hücresi bir **bağlı liste** tutar; aynı indise düşen anahtarlar listeye eklenir.

m = 10, anahtarlar 23, 43, 13, 27, 14, 9:

| İndis | Zincir |
|---|---|
| 3 | 23 → 43 → 13 |
| 4 | 14 |
| 7 | 27 |
| 9 | 9 |

- Ekleme O(1) (listenin başına), arama/silme O(1 + α).
- Tablo dolmaz; eleman sayısı m'yi geçebilir.
- Ek bellek: işaretçiler.

## 5. Açık adresleme (open addressing)

Tüm anahtarlar tablonun **kendi içinde** tutulur; hücre doluysa bir **yoklama dizisiyle** (probe sequence) başka boş hücre aranır.
Eleman sayısı m'yi geçemez.

### Doğrusal yoklama (linear probing)

hᵢ(k) = (h(k) + i) mod m, i = 0, 1, 2, … {{neden: Çakışma durumunda tablo içinde birer birer ilerleyerek boş göz ara}}

Aynı örnek (m = 10): 23 → 3; 43 → 3 dolu → 4; 13 → 3, 4 dolu → 5; 27 → 7; 14 → 4, 5 dolu → 6; 9 → 9.

| İndis | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Değer | | | | 23 | 43 | 13 | 14 | 27 | | 9 |

Sorun: **birincil kümelenme (primary clustering)** — dolu hücreler bitişik bloklar oluşturur, bloklar büyüdükçe yoklama uzar.

### Karesel yoklama (quadratic probing)

hᵢ(k) = (h(k) + i²) mod m {{neden: Çakışma durumunda karesel kayma uygulayarak birincil kümelenmeyi azalt}}

Aynı örnek: 13 → 3, 4 (3 + 1), 7 (3 + 4) → 7; 27 → 7 dolu → 8; 14 → 4 dolu → 5.

| İndis | 3 | 4 | 5 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|
| Değer | 23 | 43 | 14 | 13 | 27 | 9 |

Birincil kümelenmeyi azaltır; ama aynı başlangıç indisine sahip anahtarlar aynı yolu izler (**ikincil kümelenme**). m asal ve tablo yarıdan
az doluysa boş yer bulunması garantilidir.

### Çift hash (double hashing)

hᵢ(k) = (h₁(k) + i · h₂(k)) mod m; örneğin h₂(k) = R − (k mod R), R < m asal. h₂(k) **asla 0 olmamalıdır**.
Adım boyu anahtara bağlı olduğu için kümelenme en azdır. {{neden: Çakışma durumunda ikinci hash fonksiyonunun belirlediği sabit adımla ilerle ¦ Sıfır adım döngüsünü önlemek için asal tabanlı ikinci hash seç}}

### Açık adreslemede silme

Bir hücreyi doğrudan boşaltmak, o hücreden geçen yoklama zincirlerini **koparır** (aramalar erken durur). Bunun yerine hücre
**"silindi" (tombstone)** olarak işaretlenir: aramada geçilir, eklemede yeniden kullanılır.

## 6. Yük faktörü ve yeniden boyutlandırma

**α = n / m** (eleman sayısı / tablo boyutu)

| Yöntem | Beklenen başarılı arama | Önerilen α |
|---|---|---|
| Zincirleme | ≈ 1 + α/2 | α ≤ 1 (daha fazlası da olur) |
| Doğrusal yoklama | ≈ ½(1 + 1/(1 − α)) | α ≤ 0,5–0,7 |

α eşiği aşınca tablo **yaklaşık iki katı büyüklükte (asal) yeni bir tabloya** taşınır ve **tüm anahtarlar yeniden hash'lenir**
(m değiştiği için indisler değişir). Tek bir yeniden boyutlandırma O(n)'dir ama amortize maliyet O(1)'dir (dinamik dizide olduğu gibi).

## 7. Karmaşıklık ve karşılaştırma

| İşlem | Hash (ortalama) | Hash (en kötü) | Dengeli BST |
|---|---|---|---|
| Ekleme / arama / silme | **O(1)** | O(n) (hepsi çakışırsa) | O(log n) |
| Sıralı gezinme, en küçük, aralık | **Desteklemez** (sıralı gezinme O(n log n), en küçük O(n)) | | O(n), O(log n) |

Hash tablosu, sıra gerekmeyen anahtar-değer erişimi için en hızlı yapıdır; sıra gerektiren sorgularda BST tercih edilir.

## Sınavda nasıl çıkar?

- Verilen anahtarları zincirleme / doğrusal / karesel / çift hash ile tabloya yerleştirme ve son tablo.
- Bir anahtarın kaç yoklamada yerleştiği veya bulunduğu.
- Yük faktörü hesabı; yeniden boyutlandırma ve yeniden hash'leme.
- Kümelenme türleri; açık adreslemede silme sorunu.
- Hash tablosu ile BST karşılaştırması; iyi hash fonksiyonunun özellikleri.
