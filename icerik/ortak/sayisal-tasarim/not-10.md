# Tutucular (Latch) ve Flip-Floplar

Şimdiye kadarki devreler belleksizdi. Sayıcılar, saklayıcılar, işlemcinin durum makinesi ve tüm bellek, **bir biti saklayabilen**
elemanlara dayanır. Bu hafta geri beslemeyle oluşturulan **SR tutucuyu**, **kapılı D tutucuyu**, **kenar tetiklemeli flip-flopları**
(D, JK, T), karakteristik tabloları/denklemleri, uyarma tablolarını ve flip-flop dönüşümlerini işliyoruz. Ardışıl devre tasarımının
(11–13. haftalar) tüm temeli buradadır.

## 1. Ardışıl devre ve bellek

**Ardışıl devre**: çıkışlar o anki girişlere **ve devrenin durumuna** (geçmişine) bağlıdır. Durum, bellek elemanlarında saklanır.
- **Asenkron**: durum girişler değiştiği anda değişebilir.
- **Senkron**: durum yalnızca **saat (clock)** sinyalinin belirli anlarında değişir — tasarım ve analiz kolaylığı sağlar.

## 2. SR tutucu (NOR ile)

İki çapraz bağlı NOR: Q = (R + Q̄)', Q̄ = (S + Q)'.

| S | R | Q⁺ | Durum |
|---|---|---|---|
| 0 | 0 | Q | Değişmez (bellek) |
| 0 | 1 | 0 | Sıfırla (reset) |
| 1 | 0 | 1 | Kur (set) |
| 1 | 1 | — | **Yasak** (Q = Q̄ = 0; ardından 00'a geçilirse sonuç belirsiz) |

**NAND ile S'R' tutucu**: girişler aktif-düşüktür; S' = 0 ⇒ kur, R' = 0 ⇒ sıfırla, S' = R' = 0 yasak, 11 bellek. {{neden:  ¦ S' sıfırken çıkış bir olur, R' sıfır durumuna geç ¦ R' sıfırken çıkış sıfırlanır, iki giriş birden sıfır yasaktır}}

Karakteristik denklem (SR = 0 koşuluyla): **Q⁺ = S + R'Q**.

## 3. Kapılı (gated) tutucular

- **Kapılı SR**: SR tutucunun girişlerine bir **enable (C)** ile AND eklenir; C = 0 ⇒ değişmez. {{neden:  ¦ AND çıkışları sıfır kaldığından tutucu önceki durumunu korur}}
- **Kapılı D tutucu**: S = D, R = D' ⇒ yasak durum ortadan kalkar. **C = 1 iken Q = D (şeffaf)**, C = 0 iken son değer tutulur. {{neden: R girişini D'nin tümleyeni yaparak S ve R'nin aynı anda bir olmasını engelle ¦  ¦ }}

> ⚠️ Tutucu **seviye duyarlıdır**: C = 1 süresince D'deki tüm değişimler çıkışa geçer. Geri besleme olan devrelerde bu, durumun bir saat
> darbesi içinde birçok kez değişmesine yol açabilir (yarış). Bu yüzden senkron devrelerde **flip-flop** kullanılır.

## 4. Kenar tetiklemeli flip-flop

Çıkış yalnızca saatin **yükselen (pozitif) kenarında** (veya düşen kenarında) değişir.
- **Ana-köle (master-slave) D flip-flop**: iki D tutucu; ana C = 1'de, köle C = 0'da şeffaf ⇒ çıkış düşen kenarda değişir (C' ile tersi {{neden:  ¦ Saat birden sıfıra inerken ana değer köleye aktarılır}}
  yükselen kenar).
- Sembolde saat girişindeki **üçgen** kenar tetiklemeyi, önündeki kabarcık düşen kenarı gösterir.
- **Asenkron girişler**: PRESET (kur) ve CLEAR (sil) saatten bağımsız çalışır; başlangıç durumu vermek için kullanılır.

## 5. Flip-flop türleri

| FF | Karakteristik tablo | Karakteristik denklem |
|---|---|---|
| **D** | D = 0 ⇒ 0; D = 1 ⇒ 1 | **Q⁺ = D** |
| **JK** | 00: Q; 01: 0; 10: 1; 11: **Q'** (tersle) | **Q⁺ = JQ' + K'Q** |
| **T** | T = 0: Q; T = 1: Q' | **Q⁺ = T ⊕ Q** |
| SR | 00: Q; 01: 0; 10: 1; 11: yasak | Q⁺ = S + R'Q |

JK, SR'nin yasak durumunu "tersleme"ye dönüştürür; T, J = K = T bağlanmış JK'dır.

## 6. Uyarma (excitation) tabloları

Q → Q⁺ geçişi için gereken girişler (tasarımda kullanılır; X = önemsiz):

| Q → Q⁺ | D | J K | T | S R |
|---|---|---|---|---|
| 0 → 0 | 0 | 0 X | 0 | 0 X |
| 0 → 1 | 1 | 1 X | 1 | 1 0 |
| 1 → 0 | 0 | X 1 | 1 | 0 1 |
| 1 → 1 | 1 | X 0 | 0 | X 0 |

> 💡 JK'da çok sayıda X olduğu için tasarımda en sade giriş denklemlerini çoğunlukla JK verir; D ise en kolay tasarımı verir.

## 7. Zamanlama örnekleri

**JK** (Q₀ = 0), her yükselen kenarda JK = 10, 00, 11, 11, 01, 11 ⇒ Q: 1, 1, 0, 1, 0, 1.
**T** (Q₀ = 0), T = 1, 1, 0, 1, 1 ⇒ Q: 1, 0, 0, 1, 0.
**SR tutucu** (Q₀ = 1), SR = 00, 01, 00, 10, 00 ⇒ Q: 1, 0, 0, 1, 1. {{neden:  ¦ Her kenarda JK kuralıyla Q'yu güncelle, sonra T girişlerini al ¦ T birken çıkışı tersle, sıfırken önceki değeri koru ¦  ¦ Her adımda SR tutucu kurallarıyla kur, sıfırla veya koru}}

**Zamanlama parametreleri**:
- **Kurulma süresi (t_setup)**: kenardan önce girişin kararlı olması gereken süre.
- **Tutma süresi (t_hold)**: kenardan sonra girişin kararlı kalması gereken süre.
- **Yayılma gecikmesi (t_pd)**: kenardan çıkışın değişmesine kadar geçen süre.
- İhlal edilirse **yarı kararlılık (metastability)** oluşabilir.

## 8. Flip-flop dönüşümleri

Hedef FF'nin karakteristik denklemini, eldeki FF'nin girişleriyle sağla (uyarma tablosu kullanılır).
- **D'den T**: D = T ⊕ Q. {{neden: T flip-flop karakteristik denklemini D girişine bağla}}
- **D'den JK**: D = JQ' + K'Q. {{neden: JK flip-flop karakteristik denklemini D girişine bağla}}
- **JK'dan D**: J = D, K = D'. {{neden: JK girişlerini ters bağlayarak D davranışını elde et}}
- **JK'dan T**: J = K = T. {{neden: J ve K'yı birlikte T'ye bağlayarak koruma ve tersleme sağla}}
- **T'den D**: T = D ⊕ Q. {{neden: D ile Q farklıysa tersleme yapacak biçimde T girişini sür}}

## Sınavda nasıl çıkar?

- SR tutucu (NOR/NAND) çalışması, yasak durum.
- Tutucu ile flip-flop farkı (seviye–kenar), zamanlama diyagramı üzerinde.
- JK/T/D karakteristik tablo, denklem; verilen giriş dizisi için çıkış dalga biçimi.
- Uyarma tabloları; flip-flop dönüşümü.
- Kurulma/tutma süresi ve en yüksek saat frekansı.
