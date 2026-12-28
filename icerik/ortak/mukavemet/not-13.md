# Kirişlerde Sehim II: Süperpozisyon, Moment–Alan ve Hiperstatik Kirişler

Geçen hafta elastik eğriyi integrasyonla bulduk. Bu hafta pratikte daha hızlı iki yöntemi, **süperpozisyonu** ve
**moment–alan** yöntemini öğreniyor; sehim hesabını, statik denge denklemleriyle çözülemeyen **hiperstatik
kirişlerin** mesnet tepkilerini bulmak için kullanıyoruz.

## 1. Süperpozisyon yöntemi

Doğrusal elastik ve küçük şekil değiştirmeli bir kirişte **birden çok yükün oluşturduğu sehim, her yükün ayrı ayrı
oluşturduğu sehimlerin toplamıdır**. Tablolardaki (12. hafta) temel durumlar birleştirilir.

Örnek: 6 m basit kiriş (EI = 2×10¹³ N·mm²), 10 kN/m düzgün yük + ortada 20 kN:
v = 5wL⁴/(384EI) + PL³/(48EI) = 8,44 + 4,50 = **12,94 mm**. {{neden: Düzgün yük ve tekil yükün orta sehimlerini topla}}

İpuçları:
- **Rijit uzatma**: yüksüz bir bölüm doğru olarak kalır; uç sehimi = kendi sehim + eğim × uzunluk.
- **Çıkmalı kirişler**: çıkma ucundaki yük mesnette moment oluşturur; mesnet dönmesi × çıkma boyu + konsol sehimi.
- Yük konumları ve işaretler tutarlı olmalıdır (aşağı sehimi negatif alın ya da hep büyüklükle çalışın).

## 2. Moment–alan yöntemi

M/EI diyagramının geometrik özelliklerinden sehim ve eğim bulunur.

**Birinci teorem**: A ve B noktalarındaki teğetler arasındaki açı, A–B arasındaki M/EI diyagramının **alanına** eşittir:
**θ_B − θ_A = ∫(M/EI)dx**.

**İkinci teorem**: B'nin A'daki teğete göre düşey uzaklığı (teğet sapması), A–B arasındaki M/EI alanının **B'ye göre
momentidir**: **t_B/A = ∫(M/EI)·x̄_B dx** (x̄_B: alan ağırlık merkezinin B'ye uzaklığı).

Örnek (konsol, uçta P): ankastrede teğet yatay. M/EI üçgen: alan = −PL²/(2EI) ⇒ θ_uç = PL²/(2EI). Ağırlık merkezi
uçtan 2L/3 ⇒ v_uç = (PL²/2EI)(2L/3) = **PL³/(3EI)** ✓.
Yöntem, ankastre konsollarda ve simetrik kirişlerde (ortada teğet yatay) özellikle hızlıdır. Parabol alanları:
tepe noktası tabana teğet olan parabolik alan bh/3, ağırlık merkezi büyük ordinatlı kenardan (konsolda ankastreden) b/4; tepesi üstte olan yarım parabolün alanı 2bh/3. {{neden: Üçgen diyagramın alanını taban ve yükseklikten bul ¦ Birinci moment–alan teoremiyle uçtaki eğim değişimini al ¦ Üçgenin ağırlık merkezinin serbest uca uzaklığını belirle ¦ İkinci moment–alan teoremiyle alanı uzaklıkla çarp}}

## 3. Hiperstatik kirişler

Bilinmeyen tepki sayısı denge denklemi sayısından (düzlemde 3) fazlaysa kiriş **hiperstatiktir**. Fazla tepkiler
("**gereksiz**" tepkiler) **uyumluluk** (geometrik) koşullarıyla bulunur.

**Süperpozisyonla çözüm:**
1. Gereksiz tepki(ler)i seç ve kaldır ⇒ izostatik "esas sistem".
2. Esas sistemde gerçek yüklerden o noktadaki sehimi (veya eğimi) bul.
3. Gereksiz tepkiyi bilinmeyen yük olarak uygula ve sehimini bul.
4. **Uyumluluk**: toplam sehim mesnet koşuluna eşit (genellikle 0) ⇒ gereksiz tepki.
5. Kalan tepkiler denge denklemlerinden.

**Örnek: bir ucu ankastre, diğeri basit mesnetli (ucu mesnetli konsol), düzgün w**
Gereksiz: B mesnet tepkisi R_B. Konsolun uç sehimi wL⁴/(8EI) aşağı; R_B'nin sehimi R_BL³/(3EI) yukarı.
wL⁴/(8EI) = R_BL³/(3EI) ⇒ **R_B = 3wL/8**, R_A = 5wL/8, **M_A = wL²/8**.
Sayısal (w = 10 kN/m, L = 6 m): R_B = 22,5 kN, M_A = 45 kN·m; açıklıkta en büyük pozitif moment 9wL²/128 ≈ 25,3 kN·m
(basit mesnetten 3L/8 = 2,25 m uzakta). {{neden: B mesnedinde toplam sehimin sıfır olma uyumluluk koşulunu yaz ¦ Önce R_B'yi çek, sonra statik dengeyle R_A ve M_A'yı bul ¦ Verilen w ve L değerlerini bulunan tepki formüllerine koy}}

**Standart sonuçlar:**
| Kiriş | Uç momenti | Açıklık momenti | En büyük sehim |
|---|---|---|---|
| Ankastre–mafsal, düzgün w | wL²/8 (ankastrede) | 9wL²/128 | wL⁴/(185EI) |
| Ankastre–mafsal, ortada P | 3PL/16 | 5PL/32 | — |
| İki ucu ankastre, düzgün w | wL²/12 | wL²/24 | wL⁴/(384EI) |
| İki ucu ankastre, ortada P | PL/8 | PL/8 | PL³/(192EI) |
| İki eşit açıklıklı sürekli kiriş, düzgün w | wL²/8 (orta mesnette) | — | — |

İki eşit açıklıklı sürekli kirişte tepkiler 3wL/8, **10wL/8**, 3wL/8.

**Hiperstatik kirişlerin özellikleri:**
- Momentler daha dengeli dağılır; en büyük moment ve sehim izostatik kirişe göre küçüktür (iki ucu ankastre düzgün
  yüklü kirişte orta sehim basit kirişinkinin 1/5'i).
- **Mesnet çökmesi ve sıcaklık değişimi** ek iç kuvvetler doğurur (izostatik kirişte doğurmaz). Örnek: ankastre–mafsal
  kirişte mafsal δ kadar çökerse R_B = 3EIδ/L³.
- Yaylı mesnet: uyumluluk denklemine yay uzaması R/k eklenir.

## Özet

- Süperpozisyon: tablo durumlarını topla.
- Moment–alan: θ farkı = M/EI alanı; teğet sapması = alanın momenti.
- Hiperstatik: gereksiz tepkiyi kaldır, uyumluluk denklemi yaz.
- Ankastre–mafsal düzgün yük: R_B = 3wL/8, M_A = wL²/8; iki ucu ankastre: wL²/12, wL²/24.
