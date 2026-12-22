# Koşullu Olasılık, Bağımsızlık ve Bayes Teoremi

Yeni bilgi geldikçe olasılıklarımızı güncelleriz: "Test pozitif çıktı, hasta olma olasılığım ne?", "Bu parça kusurlu, hangi
makineden gelmiş olabilir?", "E-postada 'kazan' kelimesi var, spam mı?". Bu hafta **koşullu olasılık**, **çarpma kuralı**,
**bağımsızlık**, **toplam olasılık** ve **Bayes teoremini** öğreniyoruz — mühendislikte güvenilirlik, tanı ve makine öğrenmesinin
temeli.

## 1. Koşullu olasılık

B gerçekleştiği bilindiğinde A'nın olasılığı: **P(A | B) = P(A ∩ B) / P(B)**, P(B) > 0.
Örnek uzay B'ye "daralır".

**Örnek**: İki zar, toplam 8 olduğu biliniyor (5 sonuç). En az bir 6 gelme: (2, 6), (6, 2) ⇒ P = 2/5.
**Örnek**: İki çocuklu ailede en az biri kız ⇒ ikisinin de kız olma olasılığı: {KK, KE, EK} içinde 1/3. {{neden: Koşulu sağlayan sonuçlar içinden istenen ikilileri seç ¦ İstenen durum sayısını koşullu örnek uzay sayısına böl}}

## 2. Çarpma kuralı ve ağaç diyagramı

**P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B)**. Zincir: P(A ∩ B ∩ C) = P(A)P(B | A)P(C | A ∩ B). {{neden: Koşullu olasılık tanımından içler dışlar çarpımı yap ¦ Çarpma kuralını üç olaya ardışık uygula}}

Kutuda 5 kırmızı, 3 mavi; iade etmeden 2 çekiliş: P(K₁ ∩ K₂) = (5/8)(4/7) = 5/14.
**P(K₂)** = (5/8)(4/7) + (3/8)(5/7) = **5/8** (ilk çekilişi bilmeden ikinci de 5/8!). {{neden: İadesiz çekimde çarpma kuralını uygula ¦ İlk çekilişin iki durumuna göre toplam olasılık kuralını uygula}}

## 3. Bağımsızlık

A ve B **bağımsız** ⇔ **P(A ∩ B) = P(A) P(B)** ⇔ P(A | B) = P(A).
- Bağımsızsa Aᶜ ile B, Aᶜ ile Bᶜ de bağımsızdır.
- **Ayrık ≠ bağımsız**: P(A), P(B) > 0 ve ayrıklarsa P(A ∩ B) = 0 ≠ P(A)P(B) ⇒ bağımlıdırlar. {{neden: Ayrıklıkta kesişim olasılığı sıfırdır ama çarpım pozitiftir ¦ Bağımsızlık eşitliği sağlanmadığı için olaylar bağımlıdır}}
- Örnek: İki zar, A = "ilk zar 6", B = "toplam 7": P(A ∩ B) = 1/36 = (1/6)(1/6) ⇒ bağımsız (şaşırtıcı ama doğru). {{neden: Kesişim olasılığını ayrı olasılıkların çarpımıyla karşılaştır ¦ Çarpım eşitliği sağlandığı için olaylar bağımsızdır}}

**Güvenilirlik**: bileşenler bağımsız, her biri 0,9 olasılıkla çalışıyor.
- **Seri** (hepsi çalışmalı): 0,9³ = **0,729**.
- **Paralel** (biri yeter): 1 − 0,1³ = **0,999**.
- Karma (1 bileşen seri, ardından 2 paralel): 0,9·(1 − 0,1²) = **0,891**.

## 4. Toplam olasılık teoremi

B₁, …, Bₖ S'nin bir **parçalanışı** (ayrık, birleşimi S) ise: **P(A) = Σ P(A | Bᵢ) P(Bᵢ)**.

**Örnek**: Üç makine üretimin %50, %30, %20'sini yapıyor; kusur oranları %2, %3, %5.
P(kusurlu) = 0,5·0,02 + 0,3·0,03 + 0,2·0,05 = 0,010 + 0,009 + 0,010 = **0,029**.

## 5. Bayes teoremi

**P(Bᵢ | A) = P(A | Bᵢ) P(Bᵢ) / Σⱼ P(A | Bⱼ) P(Bⱼ)**.
P(Bᵢ): **önsel (prior)**; P(Bᵢ | A): **sonsal (posterior)**. {{neden: Koşullu olasılık tanımında paydaya toplam olasılık kuralını yaz}}

**Makineler**: kusurlu parça çıktı ⇒ P(M₁ | K) = 0,010/0,029 = 10/29 ≈ 0,345, P(M₂ | K) = 9/29 ≈ 0,310, P(M₃ | K) = 10/29 ≈ 0,345. {{neden:  ¦ Her makinenin kusurlu üretme payını toplam kusurlu olasılığına böl}}

**Tanı testi**: hastalık yaygınlığı %1, duyarlılık P(+ | H) = 0,95, özgüllük P(− | Hᶜ) = 0,90.
P(+) = 0,01·0,95 + 0,99·0,10 = 0,1085. **P(H | +) = 0,0095/0,1085 ≈ 0,088** — test pozitif olsa bile hasta olma olasılığı
yalnızca %8,8! Nedeni: nadir hastalıkta yanlış pozitifler gerçek pozitiflerden çok daha fazladır.
İkinci (bağımsız) test de pozitifse: ≈ 0,477. {{neden:  ¦ Hasta ve sağlıklı durumlar için toplam olasılık kuralını uygula}}

**Spam filtresi**: e-postaların %40'ı spam; "kazan" kelimesi spamlerin %30'unda, normal e-postaların %2'sinde geçiyor.
P(spam | kazan) = 0,4·0,3 / (0,4·0,3 + 0,6·0,02) = 0,12/0,132 = **10/11 ≈ 0,909**. {{neden: Bayes teoreminde önsel ve koşullu olasılıkları yerine koy}}

## Sınavda nasıl çıkar?

- Tablodan veya tanımdan koşullu olasılık.
- Ağaç diyagramı ile çarpma kuralı ve toplam olasılık.
- Bağımsızlık testi; ayrık ile bağımsızın farkı; seri/paralel sistem güvenilirliği.
- Bayes: makine/tedarikçi, tanı testi, iletişim kanalı, spam soruları.
