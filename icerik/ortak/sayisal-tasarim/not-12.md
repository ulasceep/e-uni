# Ardışıl Devre Tasarımı

Geçen hafta verilen bir devrenin ne yaptığını bulduk; bu hafta tersini yapıyoruz: **sözel bir tanımdan** (ör. "girişte 101 dizisi
görüldüğünde 1 ver") **devreye** ulaşmak. Adımlar: durum diyagramı → durum tablosu → (durum indirgeme) → durum atama → flip-flop seçimi
ve uyarma tablosu → K-map ile giriş/çıkış denklemleri → devre. Dizi seziciler ve özel sayıcılar vize ve finallerin en yüksek puanlı
sorularıdır.

## 1. Tasarım adımları

1. **Sözel tanımı** anla; giriş/çıkışları belirle; **Mealy mi Moore mu** karar ver.
2. **Durum diyagramı**: her durumun "neyi hatırladığını" yaz.
3. **Durum tablosu**: mevcut durum, giriş → sonraki durum, çıkış.
4. **Durum indirgeme**: eşdeğer durumları birleştir.
5. **Durum atama**: her duruma ikili kod ver (n durum ⇒ ⌈log₂ n⌉ flip-flop). Kullanılmayan kodlar d olur.
6. **Flip-flop seçimi ve uyarma tablosu**: her FF için gereken girişler (D, JK, T).
7. **K-map** ile FF giriş denklemleri ve çıkış denklemleri.
8. **Devre** ve kullanılmayan durumların kontrolü (kilitlenme var mı?).

## 2. Örnek 1 — "101" dizi sezici (Mealy, örtüşmeli)

Durumlar: **S0** (başlangıç / yararlı bir şey yok), **S1** (son giriş 1), **S2** (son iki giriş 10).

| Durum | x = 0 | x = 1 |
|---|---|---|
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S0 / 0 | S1 / **1** |

(S2'de 1 gelince "101" tamamlanır; son 1, yeni bir "101"in başlangıcı olabileceği için **S1**'e gidilir — örtüşmeli sezim.)

Atama: S0 = 00, S1 = 01, S2 = 10, 11 kullanılmıyor (d). Değişkenler A, B, x.

**D flip-flop ile**: D_A = 1 yalnızca (S1, x = 0) ⇒ **D_A = Bx'**; D_B = 1 ⇒ x = 1 olan tüm geçişler ⇒ **D_B = x**; **y = Ax**. {{neden: D_A için aktif geçiş koşulunu durum tablosundan oku ¦ Koşulu durum bitleri ve girişle Boole ifadesine çevir ¦  ¦ D_B için aktif tüm geçişleri durum tablosundan belirle ¦ Koşul yalnız girişe bağlı olduğundan ifadeyi sadeleştir ¦ Çıkışın aktif olduğu geçişi durum ve girişle yaz}}

**JK flip-flop ile** (uyarma tablosundan): **J_A = Bx', K_A = 1, J_B = x, K_B = x'**.

İzleme: x = 1 0 1 0 1 1 ⇒ y = 0 0 1 0 1 0. {{neden:  ¦ Her giriş bitinde örtüşmeli hedef dizi yakalandığında çıkışı yükselt}}

## 3. Örnek 2 — "011" dizi sezici (Moore)

Durumlar: S0 (hiç), S1 ("0"), S2 ("01"), S3 ("011", **çıkış 1**).

| Durum (y) | x = 0 | x = 1 |
|---|---|---|
| S0 (0) | S1 | S0 |
| S1 (0) | S1 | S2 |
| S2 (0) | S1 | S3 |
| S3 (1) | S1 | S0 |

Atama S0 = 00, S1 = 01, S2 = 10, S3 = 11; çıkış **y = AB**. {{neden:  ¦ Yalnız S3 durumunda yüksek olan Moore çıkışını yaz}}
- D ile: **D_A = A'Bx + AB'x** = x(A ⊕ B), **D_B = x' + AB'**.
- JK ile: **J_A = Bx, K_A = B + x', J_B = A + x', K_B = x**.

> 💡 Moore çıkışı bir saat geç gelir (S3'e girildikten sonra); Mealy çıkışı son giriş geldiği saatte verilir.

## 4. Örnek 3 — 2 bitlik yukarı/aşağı sayıcı

x = 0 ⇒ yukarı (00 → 01 → 10 → 11 → 00), x = 1 ⇒ aşağı.
T flip-flop ile: B her saatte terslenir ⇒ **T_B = 1**; A, yukarı sayarken B = 1, aşağı sayarken B = 0 iken terslenir ⇒ **T_A = B ⊕ x**. {{neden:  ¦  ¦  ¦  ¦ Her saat darbesinde durum değiştirmek için T girişini aktif tut ¦  ¦ Terslenme koşullarını XOR kapısıyla tek ifadede birleştir}}

## 5. Durum indirgeme

İki durum **eşdeğerdir** ⇔ her giriş için **aynı çıkışı** verir ve **eşdeğer sonraki durumlara** gider.

**Satır eşleme yöntemi**: aynı çıkış ve aynı sonraki durumlara sahip satırları bul, birini sil, tabloda ona yapılan referansları
diğeriyle değiştir; değişiklik kalmayana kadar tekrarla.

**Örnek**:

| Durum | x = 0 | x = 1 |
|---|---|---|
| a | a / 0 | b / 0 |
| b | c / 0 | d / 0 |
| c | a / 0 | d / 0 |
| d | e / 0 | f / 1 |
| e | a / 0 | f / 1 |
| f | g / 0 | f / 1 |
| g | a / 0 | f / 1 |

- e ve g eşdeğer (a/0, f/1) ⇒ g yerine e.
- f: e/0, f/1 = d: e/0, f/1 ⇒ f yerine d. {{neden: Aynı sonraki durum ve çıkışlara sahip denk durumları belirle ¦ Denk durumlardan birini kaldırıp tabloda diğerini kullan}}
- Kalan: a, b, c, d, e (7 → 5 durum; 3 FF yine gerekir ama denklemler sadeleşir).

**İmplikasyon tablosu** yöntemi büyük tablolarda sistematik çözüm verir.

## 6. Durum atama

- Farklı atamalar farklı maliyetler verir. Kurallar: (1) aynı sonraki duruma giden durumlar komşu kod alsın, (2) aynı durumun sonraki
  durumları komşu kod alsın, (3) aynı çıkışa sahip durumlar komşu kod alsın.
- **Tek-sıcak (one-hot)**: her durum için bir FF (n durum ⇒ n FF); denklemler basit, FPGA'larda yaygın.
- **Gray kod ataması**: ardışık durumlar bir bitte farklı ⇒ sayıcı benzeri yapılarda sade denklemler.

## 7. Kullanılmayan durumlar

Kodlanmayan durumlar d alınarak sadeleştirme yapılır; ama sonra bu durumlardan nereye gidildiği kontrol edilmelidir. Bir kullanılmayan
durumdan normal döngüye dönülemiyorsa devre **kilitlenir**; gerekirse ilgili d'ler belirli değerlere sabitlenir.

## Sınavda nasıl çıkar?

- Bir dizi sezici (101, 110, 1001 …) için Mealy/Moore durum diyagramı ve tablosu; örtüşmeli/örtüşmesiz.
- Durum atama ve D/JK/T ile giriş denklemleri (uyarma tablosu + K-map).
- Özel sayıcı (yukarı/aşağı, belirli dizi) tasarımı.
- Durum indirgeme tablosu.
- Kullanılmayan durumların analizi.
