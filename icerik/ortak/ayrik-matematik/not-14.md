# Ağaçlar

Ağaçlar, grafların en çok kullanılan türüdür: dosya sistemleri, karar ağaçları, ikili arama ağaçları, Huffman kodlaması, ağ yönlendirme
ve **en küçük yayılan ağaçlar** (en ucuz kablo/yol ağı). Bu hafta ağaçların karakterizasyonunu, köklü ve m-li ağaçların sayma
formüllerini, yayılan ağaçları ve Kruskal/Prim algoritmalarını işliyor, sonunda dönemin final tekrarını yapıyoruz.

## 1. Tanım ve temel özellikler

**Ağaç**: bağlantılı ve çevre (döngü) içermeyen yönsüz graf. **Orman**: çevre içermeyen graf (bileşenleri ağaç).

n düğümlü bir T grafı için aşağıdakiler **eşdeğerdir**:
1. T bir ağaçtır (bağlantılı + çevresiz).
2. Her iki düğüm arasında **tek** bir basit yol vardır.
3. T bağlantılıdır ve **n − 1 kenarı** vardır.
4. T çevresizdir ve n − 1 kenarı vardır.
5. T bağlantılıdır ama herhangi bir kenar silinince bağlantısız olur (her kenar köprüdür).
6. T çevresizdir ama herhangi bir kenar eklenince tam bir çevre oluşur.

- n ≥ 2 düğümlü her ağaçta en az **2 yaprak** (derece 1) vardır.
- k bileşenli n düğümlü ormanda **n − k** kenar vardır.
- Ağaç iki parçalıdır ⇒ χ = 2 (n ≥ 2); düzlemseldir (f = 1). {{neden:  ¦ İki parçalı grafların kromatik sayısı ikidir ¦ Çevre içermediği için tek dış yüzü vardır}}

**Örnek**: Bir ağaçta derece 3 olan 4, derece 2 olan 3 düğüm var, diğerleri yaprak. Kaç yaprak vardır?
L yaprak: n = 7 + L, Σ deg = 12 + 6 + L = 2(n − 1) = 2(6 + L) ⇒ 18 + L = 12 + 2L ⇒ **L = 6**. {{neden: Ağaçta derece toplamını kenar sayısının iki katına eşitle ¦ Parantezi aç ve sabit terimleri topla ¦ Denklemi L için çöz}}

## 2. Köklü ağaçlar ve terminoloji

Bir düğüm **kök** seçilip kenarlar kökten uzağa yönlendirilir.

- **Ebeveyn, çocuk, kardeş, ata, torun**; **yaprak** (çocuksuz), **iç düğüm** (en az bir çocuk).
- **Seviye** (derinlik): kökten uzaklık (kök 0). **Yükseklik** h: en büyük seviye.
- **m-li ağaç**: her iç düğümün en fazla m çocuğu var. **Tam m-li ağaç**: her iç düğümün tam m çocuğu var. m = 2: ikili ağaç.
- **Dengeli**: tüm yapraklar h veya h − 1 seviyesinde.

## 3. Tam m-li ağaç formülleri

i iç düğüm, l yaprak, n toplam düğüm:

| Verilen | n | i | l |
|---|---|---|---|
| i | mi + 1 | — | (m − 1)i + 1 |
| l | (ml − 1)/(m − 1) | (l − 1)/(m − 1) | — |
| n | — | (n − 1)/m | ((m − 1)n + 1)/m |

(Kökü hariç her düğüm bir iç düğümün çocuğudur: n = mi + 1.)

**Örnekler**:
- Tam 3-lü ağaç, 10 iç düğüm ⇒ n = 31, l = 21. {{neden:  ¦ Tam m-li ağaçta düğüm ve yaprak formüllerini uygula}}
- Zincir mektup: her alan 4 kişiye gönderiyor ya da hiç göndermiyor; 100 kişi göndermiş ⇒ toplam 401 kişi, 301 kişi göndermemiş.
- Tek eleme turnuvası, 64 takım: ikili ağaç, l = 64 ⇒ i = 63 maç. {{neden:  ¦ Tam ikili ağaçta iç düğüm sayısını yapraktan bir eksik al}}

**Yükseklik sınırları**: Yüksekliği h olan m-li ağaçta en fazla **mʰ** yaprak ⇒ l yapraklı m-li ağaç için **h ≥ ⌈log_m l⌉**.
İkili ağaçta en fazla 2ʰ⁺¹ − 1 düğüm. (Karşılaştırmalı sıralamanın Ω(n log n) alt sınırı buradan gelir: n! yapraklı karar ağacı.) {{neden:  ¦ Eşitsizliğin iki tarafının m tabanında logaritmasını alıp yukarı yuvarla}}

## 4. Ağaç gezinmeleri (kısa tekrar)

**Preorder** (kök-sol-sağ), **inorder** (sol-kök-sağ), **postorder** (sol-sağ-kök). İfade ağaçlarında prefix/infix/postfix gösterimleri
verir. (Ayrıntılar Veri Yapıları dersinde.)

## 5. Yayılan ağaçlar

Bağlantılı G grafının **yayılan ağacı**: G'nin tüm düğümlerini içeren ve ağaç olan alt grafı.

- **Teorem**: Graf bağlantılıdır ⇔ yayılan ağacı vardır (çevrelerden kenar silerek elde edilir).
- DFS ve BFS yayılan ağaç üretir.
- n düğümlü grafın yayılan ağacında n − 1 kenar; |E| − (n − 1) kenar silinmelidir.
- **Cayley formülü**: Kₙ'nin farklı (etiketli) yayılan ağaç sayısı **nⁿ⁻²** (K₃: 3, K₄: 16, K₅: 125).

## 6. En küçük yayılan ağaç (MST)

Ağırlıklı bağlantılı grafta toplam ağırlığı en küçük yayılan ağaç.

**Kruskal** (kenar odaklı): kenarları ağırlığa göre sırala; çevre oluşturmayan en hafif kenarı ekle; n − 1 kenar olunca dur.
Çevre kontrolü birleşim-bulma (union-find) ile; O(m log m).

**Prim** (düğüm odaklı): bir düğümden başla; her adımda ağaçtaki bir düğümü ağaç dışındaki bir düğüme bağlayan en hafif kenarı ekle.
Öncelik kuyruğu ile O(m log n).

**Örnek**: Kenarlar A–B 4, A–C 2, B–C 5, B–D 10, C–E 3, E–D 4, D–F 11, E–F 8.

Kruskal: A–C (2) ✓, C–E (3) ✓, A–B (4) ✓, E–D (4) ✓, B–C (5) ✗ çevre (A–B–C), E–F (8) ✓ → 5 kenar, dur.
**Toplam: 2 + 3 + 4 + 4 + 8 = 21.** {{neden: Çevre oluşturmadan seçilen kenarların ağırlıklarını topla}}

Prim (A'dan): A–C 2 → C–E 3 → A–B 4 → E–D 4 → E–F 8. Aynı ağaç, toplam 21.

**Kesme özelliği**: Grafın düğümleri iki kümeye ayrılırsa, aradaki en hafif kenar bir MST'de bulunur. (İki algoritmanın doğruluğunun temeli.)
Ağırlıklar farklıysa MST tektir.

> ⚠️ Prim ve Kruskal **en kısa yol** bulmaz; en kısa yol için Dijkstra kullanılır. MST'deki iki düğüm arası yol en kısa yol olmayabilir.

## 7. Final tekrarı — dönem haritası

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1–2 | Mantık, niceleyiciler | Doğruluk tablosu, eşdeğerlikler, ∀/∃ değili |
| 3 | İspat yöntemleri | Doğrudan, karşıt ters, çelişki, durum |
| 4–5 | Kümeler, fonksiyonlar | İçerme-dışlama, birebir/örten ispatı, sayma |
| 6–7 | Toplamlar, tümevarım | Σ formülleri, teleskopik, tümevarım şablonu |
| 8–9 | Sayma | Çarpma/toplama, güvercin yuvası, C(n, r), yıldız-çubuk, binom |
| 10 | Yineleme | Modelleme, karakteristik denklem, özel çözüm |
| 11–12 | Bağıntılar | 4 özellik, kapanış, denklik sınıfları, Hasse |
| 13–14 | Graf ve ağaç | El sıkışma, Euler/Hamilton, düzlemsellik, boyama, n − 1, Kruskal/Prim |

## Sınavda nasıl çıkar?

- Ağacın eşdeğer tanımları; n − 1 kenar ispatı; yaprak sayısı hesabı.
- Tam m-li ağaç formülleri (zincir mektup, turnuva).
- Yükseklik alt sınırı (⌈log_m l⌉).
- Kruskal ve Prim'i adım adım uygulama (sıra ve atlanan kenarlar gösterilerek), toplam ağırlık.
- Cayley formülü; bir grafın yayılan ağaç sayısı (küçük graflarda).
