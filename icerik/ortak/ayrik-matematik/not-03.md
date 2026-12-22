# İspat Yöntemleri

Bir programın doğru çalıştığını, bir algoritmanın her zaman durduğunu veya bir şifreleme yönteminin güvenli olduğunu "birkaç örnekle
denedim" diyerek gösteremeyiz; **ispat** gerekir. Bu hafta geçerli çıkarım kurallarını ve en sık kullanılan ispat yöntemlerini öğreneceğiz:
**doğrudan ispat**, **karşıt tersle (kontrapozitif) ispat**, **olmayana ergi (çelişki)**, **durum incelemesi**, "ancak ve ancak"
ispatları ve **karşı örnekle çürütme**.

## 1. Temel tanımlar

- **Teorem**: doğru olduğu ispatlanmış önerme. **Lemma**: yardımcı teorem. **Sonuç (corollary)**: teoremden doğrudan çıkan önerme.
- **Aksiyom**: ispatsız kabul edilen temel önerme.
- Tanımlar: n **çifttir** ⇔ ∃k ∈ ℤ, n = 2k. n **tektir** ⇔ ∃k ∈ ℤ, n = 2k + 1. a | b (a, b'yi böler) ⇔ ∃k, b = a·k.
  r **rasyoneldir** ⇔ r = p/q (p, q tam sayı, q ≠ 0).

## 2. Çıkarım kuralları

| Kural | Öncüller | Sonuç |
|---|---|---|
| Modus ponens | p, p → q | q |
| Modus tollens | ¬q, p → q | ¬p |
| Hipotetik kıyas | p → q, q → r | p → r |
| Ayrık kıyas | p ∨ q, ¬p | q |
| Toplama | p | p ∨ q |
| Sadeleştirme | p ∧ q | p |

**Safsatalar** (geçersiz çıkarımlar):

- Sonucu doğrulama: q, p → q ⇒ p (✗) — "Yol ıslak, demek ki yağmur yağdı."
- Öncülü reddetme: ¬p, p → q ⇒ ¬q (✗).

## 3. Doğrudan ispat (p → q)

p'yi doğru varsay, tanımlar ve bilinen sonuçlarla q'ya ulaş.

**Teorem**: n tek ise n² tektir.
**İspat**: n tek ⇒ n = 2k + 1. n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 ⇒ n² tektir. ∎ {{neden:  ¦ Tek sayı tanımını yaz ¦ Kareyi aç ve çift kat artı bir biçiminde düzenle ¦ Tek sayı tanımına ulaştığın için sonucu yaz}}

**Teorem**: İki çift sayının toplamı çifttir. a = 2k, b = 2m ⇒ a + b = 2(k + m). ∎ {{neden: Çift sayı tanımını iki sayı için yaz ¦ Taraf tarafa toplayıp ortak çarpan parantezine al}}

## 4. Karşıt tersle (kontrapozitif) ispat

p → q ≡ ¬q → ¬p olduğundan ¬q'yu varsayıp ¬p'ye ulaşmak yeterlidir. Doğrudan yol zorsa kullanılır.

**Teorem**: n² çift ise n çifttir.
**İspat** (karşıt ters): n çift değilse (tek ise) n² tektir (yukarıda ispatlandı) ⇒ n² çift değildir. ∎

**Teorem**: 3n + 2 tek ise n tektir. Karşıt ters: n çift ⇒ n = 2k ⇒ 3n + 2 = 6k + 2 = 2(3k + 1) çift. ∎ {{neden: Karşıt tersin hipotezini varsay ¦ Çift sayı tanımını yaz ¦ n yerine koyup çift sayı biçiminde çarpanlara ayır}}

## 5. Olmayana ergi (çelişki ile ispat)

p'yi ispatlamak için ¬p'yi varsay ve bir **çelişkiye** (r ∧ ¬r) ulaş.

**Teorem**: √2 rasyonel değildir.
**İspat**: √2 = a/b, a ve b ortak böleni olmayan tam sayılar olsun. 2 = a²/b² ⇒ a² = 2b² ⇒ a² çift ⇒ a çift (yukarıdaki teorem),
a = 2c ⇒ 4c² = 2b² ⇒ b² = 2c² ⇒ b çift. a ve b'nin ikisi de çift: "ortak böleni yok" varsayımıyla çelişki. ∎ {{neden: İki tarafın karesini al ¦ İki tarafı payda ile çarp ¦ Çift sayı tanımından bu sonuca var ¦ Önceki teoremden a çift çıkar, tanımını yaz ¦ a yerine yazıp karesini al ¦ İki tarafı sadeleştir}}

**Teorem** (Öklid): Sonsuz sayıda asal vardır.
**İspat**: Sonlu olsun: p₁, …, pₙ. N = p₁·p₂·…·pₙ + 1. N hiçbir pᵢ'ye bölünmez (kalan 1). O hâlde N ya asaldır ya da listede olmayan
bir asala bölünür — çelişki. ∎ (Not: N'nin kendisi asal olmak zorunda değildir: 2·3·5·7·11·13 + 1 = 30031 = 59 · 509.)

## 6. Durum incelemesi (case analysis)

Olası tüm durumlar ayrı ayrı incelenir.

**Teorem**: Her n tam sayısı için n² + n çifttir.
- n çift: n = 2k ⇒ n² + n = 4k² + 2k = 2(2k² + k). {{neden: Çift sayı tanımını yaz ¦ Yerine koyup çift sayı biçiminde paranteze al}}
- n tek: n = 2k + 1 ⇒ n² + n = (2k + 1)(2k + 2) = 2(2k + 1)(k + 1). ∎ {{neden: Tek sayı tanımını yaz ¦ Ortak çarpan parantezine alıp çift olduğunu göster}}
(Alternatif: n² + n = n(n + 1), ardışık iki sayının biri çifttir.)

**Teorem**: Her tam sayının karesi 4'e bölündüğünde kalan 0 veya 1'dir. (n = 2k ⇒ 4k²; n = 2k + 1 ⇒ 4(k² + k) + 1.)

## 7. "Ancak ve ancak" ispatı

p ↔ q için **iki yön** ispatlanır: p → q ve q → p.

**Teorem**: n çifttir ⇔ n² çifttir. (→: n = 2k ⇒ n² = 2(2k²). ←: karşıt tersle, yukarıda.)

## 8. Varlık ispatları ve karşı örnek

- **Yapıcı varlık ispatı**: örnek gösterilir. "İki küpün toplamı olarak iki farklı biçimde yazılabilen bir sayı vardır": 1729 = 1³ + 12³ = 9³ + 10³.
- **Karşı örnek**: ∀ iddiasını çürütür. "Her asal sayı tektir" → 2.
  "2ⁿ − 1 biçimindeki sayılar n asalken her zaman asaldır" → n = 11: 2047 = 23 · 89.

## 9. Sık yapılan hatalar

- Sonuçtan başlayıp öncüle varmak (q → p'yi ispatlamak).
- Örneklerle evrensel iddiayı "ispatlamak".
- İspat edilecek şeyi varsaymak (döngüsel akıl yürütme).
- Aynı harfi farklı sayılar için kullanmak: "a = 2k ve b = 2k" yazmak a = b varsayımı yapar; doğrusu a = 2k, b = 2m.

## Sınavda nasıl çıkar?

- Verilen önermeyi doğrudan, karşıt ters veya çelişkiyle ispatlama.
- √2 veya √3'ün irrasyonelliği; sonsuz asal sayı.
- Durum incelemesiyle tek/çift, kalan ispatları.
- Çıkarımın geçerli mi safsata mı olduğunu belirleme.
- Karşı örnek bulma; hatalı ispattaki hatayı bulma.
