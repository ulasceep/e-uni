# Senkron Ardışıl Devre Analizi

Flip-floplar ve kombinasyonel devre bir araya gelince **ardışıl devre** (sonlu durum makinesi) oluşur. Bu hafta verilen bir senkron
ardışıl devrenin ne yaptığını bulmayı öğreniyoruz: **giriş denklemleri → durum denklemleri → durum tablosu → durum diyagramı → zamanlama**.
Mealy ve Moore modellerinin farkını ve saat frekansını sınırlayan zamanlama koşullarını da işliyoruz. Vize/final sorularının en az
biri "bu devrenin durum tablosunu ve diyagramını çıkarın"dır.

## 1. Model

- **Durum**: flip-flop çıkışlarının birlikte oluşturduğu değer; n flip-flop ⇒ en fazla 2ⁿ durum.
- **Giriş denklemleri**: flip-flop girişlerini (D, J, K, T) mevcut durum ve dış girişler cinsinden veren kombinasyonel ifadeler.
- **Durum denklemleri**: bir sonraki durum (A⁺, B⁺, …) ifadeleri; flip-flopun karakteristik denkleminden elde edilir.
- **Çıkış denklemleri**: dış çıkışlar.

## 2. Mealy ve Moore

| | Moore | Mealy |
|---|---|---|
| Çıkış | yalnızca **duruma** bağlı | duruma **ve girişe** bağlı |
| Diyagramda çıkış | düğümün içinde (durum/çıkış) | okun üzerinde (giriş/çıkış) |
| Tepki | bir saat gecikmeli, kararlı | girişle hemen değişir; daha az durum |

## 3. Analiz adımları

1. Flip-flop giriş denklemlerini devreden yaz.
2. Karakteristik denklemi kullanarak durum denklemlerini çıkar:
   D: Q⁺ = D; JK: Q⁺ = JQ' + K'Q; T: Q⁺ = T ⊕ Q. {{neden: D flip-flopta sonraki durum doğrudan D girişine eşittir ¦ JK flip-flopun karakteristik denklemini sonraki durum için yaz ¦ T flip-flopun karakteristik denklemini sonraki durum için yaz}}
3. **Durum tablosu**: mevcut durum + giriş → sonraki durum + çıkış.
4. **Durum diyagramı** çiz.
5. Gerekirse belirli bir giriş dizisi için durumları ve çıkışları izle; devrenin işlevini yorumla.

## 4. Örnek 1 — D flip-floplu Mealy devresi

Giriş denklemleri: D_A = Ax + Bx, D_B = A'x; çıkış y = (A + B)x'. {{neden: -}}

| AB | x = 0: A⁺B⁺ / y | x = 1: A⁺B⁺ / y |
|---|---|---|
| 00 | 00 / 0 | 01 / 0 |
| 01 | 00 / 1 | 11 / 0 |
| 10 | 00 / 1 | 10 / 0 |
| 11 | 00 / 1 | 10 / 0 |

Yorum: x = 0 geldiğinde devre hep 00'a döner; x = 1'ler arka arkaya geldikçe 00 → 01 → 11 → 10 → 10 … ilerler. y, en az bir 1'den sonra
0 geldiğinde 1 olur (Mealy: çıkış okun üzerinde).

**İzleme** (başlangıç 00, x = 1, 1, 0, 1, 0): durumlar 01, 11, 00, 01, 00; çıkışlar (her saat öncesi) 0, 0, 1, 0, 1.

## 5. Örnek 2 — JK flip-floplu devre

J_A = B, K_A = Bx', J_B = x', K_B = A ⊕ x. {{neden: -}}

Durum denklemleri: A⁺ = J_A A' + K_A' A = BA' + (Bx')'A; B⁺ = x'B' + (A ⊕ x)'B. {{neden: JK karakteristik denklemine J_A ve K_A girişlerini yerleştir ¦ Aynı karakteristik denkleme J_B ve K_B ifadelerini yerleştir}}

| AB | x = 0 | x = 1 |
|---|---|---|
| 00 | 01 | 00 |
| 01 | 11 | 10 |
| 10 | 11 | 10 |
| 11 | 00 | 11 |

> 💡 JK devrelerinde her satır için önce J, K değerlerini hesaplayıp sonra JK tablosunu (00 koru, 01 sıfırla, 10 kur, 11 tersle)
> uygulamak denklem açmaktan daha az hatalıdır.

## 6. Örnek 3 — T flip-floplu Moore devresi

T_A = Bx, T_B = x, çıkış y = AB.

| AB (y) | x = 0 | x = 1 |
|---|---|---|
| 00 (0) | 00 | 01 |
| 01 (0) | 01 | 10 |
| 10 (0) | 10 | 11 |
| 11 (1) | 11 | 00 |

Yorum: x = 1 iken 2 bitlik **yukarı sayıcı**, x = 0 iken durur; y = 1 sayıcı 3'teyken (Moore çıkışı).

## 7. Zamanlama

- **En küçük saat periyodu**: T ≥ t_pd(FF) + t_comb(max) + t_setup. {{neden: Kritik yoldaki yayılma ve kurulum gecikmelerini topla}}
- **Tutma koşulu**: t_pd(FF) + t_comb(min) ≥ t_hold. {{neden: En kısa yol gecikmesinin tutma süresinden küçük olmamasını sağla}}
- **Saat kayması (skew)** bu sınırları daraltır.

Örnek: t_pd = 4 ns, t_comb = 10 ns, t_setup = 2 ns ⇒ T_min = 16 ns ⇒ f_max = 62,5 MHz. {{neden:  ¦ En küçük periyot için gecikme sürelerini topla ¦ En büyük frekansı bulmak için periyodun tersini al}}

## 8. Durum indirgemeye ön bakış

İki durum, **her giriş için aynı çıkışı** veriyor ve **eşdeğer sonraki durumlara** gidiyorsa eşdeğerdir ve birleştirilebilir (12. hafta).
Örnek 1'de 10 ve 11 durumları her iki girişte aynı sonraki durumu (00, 10) ve aynı çıkışı veriyor ⇒ eşdeğer. Birleştirince 01 de aynı satırı verir ⇒ devre 2 duruma iner.

## Sınavda nasıl çıkar?

- Verilen devreden giriş/durum/çıkış denklemleri.
- Durum tablosu ve durum diyagramı (Mealy veya Moore gösterimiyle).
- Verilen bir giriş dizisi için durum ve çıkış dizisi.
- Devrenin işlevinin sözel yorumu (sayıcı, dizi sezici …).
- Saat frekansı hesabı.
