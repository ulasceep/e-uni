# Lineer Denklem Sistemleri ve Gauss Eliminasyonu

Lineer cebirin çıkış noktası, birden çok bilinmeyenli **lineer denklem sistemlerini** düzenli bir yöntemle çözmektir. Devre analizi,
trafik akışı, kimyasal denklem denkleştirme, eğri uydurma, ekonomi modelleri ve bilgisayar grafikleri — hepsi sonunda bir lineer
sisteme döner. Bu hafta sistemleri **matrisle** yazmayı, **elementer satır işlemlerini**, **Gauss** ve **Gauss–Jordan eliminasyonunu**
ve bir sistemin **kaç çözümü olduğunu** nasıl anlayacağımızı öğreniyoruz.

## 1. Lineer denklem ve sistem

a₁x₁ + a₂x₂ + … + aₙxₙ = b biçimindeki denkleme **lineer** denir: bilinmeyenler yalnızca birinci kuvvetten, çarpımları yok
(xy, x², sin x, √x içeren denklemler lineer değildir).

Birden çok lineer denklem birlikte bir **sistem** oluşturur. Sistemin **çözümü**, tüm denklemleri aynı anda sağlayan değerlerdir.

**Her lineer sistemin ya tek çözümü, ya sonsuz çözümü vardır, ya da hiç çözümü yoktur.** (İki çözüm varsa, aralarındaki doğrunun her noktası çözümdür.)

Geometrik yorum: iki bilinmeyenli iki denklem = düzlemde iki doğru. Kesişiyorlarsa tek çözüm, çakışıksa sonsuz, paralelse yok.
Üç bilinmeyende her denklem bir **düzlem**dir.

## 2. Genişletilmiş matris ve elementer satır işlemleri

x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2 sistemi katsayılar ve sağ taraf yazılarak **genişletilmiş matris** olur:

```
[ 1   1   1 |  6 ]
[ 2  −1   1 |  3 ]
[ 1   2  −1 |  2 ]
```

Çözümü değiştirmeyen **üç elementer satır işlemi**:
1. İki satırın yerini değiştirmek (Rᵢ ↔ Rⱼ),
2. Bir satırı sıfırdan farklı bir sayıyla çarpmak (cRᵢ, c ≠ 0),
3. Bir satıra başka bir satırın katını eklemek (Rᵢ + cRⱼ).

Bu işlemlerle birbirinden elde edilen matrislere **satır denk** denir; temsil ettikleri sistemlerin çözümleri aynıdır.

## 3. Satır basamak biçimleri

**Satır basamak biçim (SBB)**:
- Tamamen sıfır olan satırlar en alttadır.
- Her sıfır olmayan satırın ilk sıfırdan farklı elemanı (**öncü / pivot**) bir üstteki satırın öncüsünün **sağındadır**.

**İndirgenmiş satır basamak biçim (İSBB)**: ek olarak her öncü **1**'dir ve öncünün bulunduğu sütunda başka tüm elemanlar **0**'dır.
Her matrisin İSBB'si **tektir**.

## 4. Gauss ve Gauss–Jordan eliminasyonu

- **Gauss**: SBB'ye getir, sonra **geriye yerine koyma** ile çöz.
- **Gauss–Jordan**: İSBB'ye kadar devam et; çözüm doğrudan okunur.

**Örnek** (yukarıdaki sistem):
R₂ − 2R₁, R₃ − R₁ ⇒ [0 −3 −1 | −9], [0 1 −2 | −4]. R₂ ↔ R₃ ⇒ [0 1 −2 | −4], [0 −3 −1 | −9]. R₃ + 3R₂ ⇒ [0 0 −7 | −21].
z = 3, y = −4 + 2·3 = 2, x = 6 − 2 − 3 = 1 ⇒ **(1, 2, 3)**. Kontrol: 2 − 2 + 3 = 3 ✓, 1 + 4 − 3 = 2 ✓. {{neden: İlk sütunda pivotun altını sıfırlamak için satır işlemleri uygula ¦ Satır işlemlerinin ardından yeni ikinci ve üçüncü satırları yaz ¦ İkinci sütunda kolay pivot elde etmek için iki satırı yer değiştir ¦ Yer değiştirme sonrası satırları yeni sırasıyla yaz ¦ İkinci sütunda pivotun altını sıfırlamak için satır işlemi uygula ¦ Üst üçgen biçime ulaşan son satırı yaz ¦ Üst üçgen sistemde geriye yerine koyma ile bilinmeyenleri bul ¦ Çözümü sıralı üçlü biçiminde yaz ¦ Bulunan değerleri özgün denklemlerde yerine koyarak doğrula}}

## 5. Çözüm sayısını okumak

SBB'ye getirdikten sonra:
- **[0 0 … 0 | c], c ≠ 0** satırı varsa ⇒ **çözüm yok** (tutarsız sistem: 0 = c). {{neden:  ¦ Sıfır katsayılı satırda sıfır olmayan sabit çelişki doğurur}}
- Tutarlıysa ve **her bilinmeyenin sütununda öncü** varsa ⇒ **tek çözüm**.
- Tutarlıysa ve öncüsü olmayan sütun (**serbest değişken**) varsa ⇒ **sonsuz çözüm**; serbest değişkenlere parametre (t, s, …) verilir.

**Örnek (sonsuz)**: x + 2y − z = 1, 2x + 5y + z = 7, x + 3y + 2z = 6 ⇒ İSBB'de üçüncü satır sıfırlanır; z = t serbest:
**x = 7t − 9, y = 5 − 3t, z = t**. {{neden:  ¦ İndirgenmiş satır basamak biçiminden serbest değişkeni seçip diğerlerini ifade et}}

**Örnek (çözümsüz)**: x − y + 2z = 3, 2x + y − z = 1, 3x + z = 5. İlk iki denklemin toplamı 3x + z = 4 verir; üçüncüyle çelişir.

**Parametreli sistem**: x + y + kz = 1, x + ky + z = 1, kx + y + z = 1. Katsayı determinantı −(k − 1)²(k + 2).
k ≠ 1 ve k ≠ −2 ⇒ tek çözüm x = y = z = 1/(k + 2); k = 1 ⇒ sonsuz; k = −2 ⇒ çözüm yok. {{neden: Katsayı determinantının sıfırdan farklı olduğu durumu incele ¦ Determinant sıfır olmadığından Cramer veya simetriyle tek çözümü bul ¦ Determinantı sıfırlayan ilk parametre değerini incele ¦ Üç denklem özdeşleştiğinden sonsuz çözüm çıkar, diğer kritik değeri incele ¦ Denklemleri toplayınca çelişki çıktığından sistem tutarsız olur}}

## 6. Homojen sistemler

Sağ tarafı tamamen sıfır olan sisteme (Ax = 0) **homojen** denir.
- Her zaman **x = 0 (aşikâr çözüm)** vardır ⇒ homojen sistem asla tutarsız olmaz. {{neden:  ¦ En az bir çözüm daima bulunduğundan tutarsızlık oluşamaz}}
- **Bilinmeyen sayısı denklem sayısından fazlaysa** mutlaka sonsuz (aşikâr olmayan) çözüm vardır.
- Ax = b'nin iki çözümünün farkı Ax = 0'ın çözümüdür: **genel çözüm = özel çözüm + homojen çözüm**.

## 7. Uygulamalar

- **Kimyasal denkleştirme**: aC₃H₈ + bO₂ → cCO₂ + dH₂O ⇒ 3a = c, 8a = 2d, 2b = 2c + d ⇒ (1, 5, 3, 4). {{neden:  ¦ Her elementin atom sayısını tepkimenin iki yanında eşitle ¦ Homojen sistemin en küçük pozitif tam sayılı çözümünü seç}}
- **Eğri uydurma**: y = ax² + bx + c'nin (1, 2), (2, 3), (3, 6)'dan geçmesi ⇒ a = 1, b = −2, c = 3. {{neden:  ¦ Verilen noktaları parabol denkleminde yerine koyup oluşan sistemi çöz}}
- **Ağ akışı**: her kavşakta giren = çıkan; trafik ve boru akışları.

## Sınavda nasıl çıkar?

- 3×3 (bazen 4×4) sistemi Gauss veya Gauss–Jordan ile adım adım çözme.
- Bir matrisin SBB/İSBB olup olmadığı; İSBB'ye getirme.
- Sonsuz çözümü parametreyle yazma; tutarsızlığı gösterme.
- Parametreye (k, a, b) göre tek/sonsuz/çözümsüz tartışması.
- Homojen sistem özellikleri; uygulama problemlerinden sistem kurma.
