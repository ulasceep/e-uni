# CLAUDE.md · e-üni

Bu dosya her oturumda otomatik okunur.

## Proje
- e-üni: üniversite öğrencileri için vize/final hazırlık sitesi. Next.js 15 (App Router) + Supabase + Vercel + PayTR + NVİ.
- Canlı adres: https://www.euni.com.tr (Vercel). Açılış öncesi modda ziyaretçi "Çok yakında" görür; ekip `/onizleme` ile girer.
- Dersler: her bölümün tek ders kataloğu (`src/lib/tohum.ts` + yönetimden eklenenler). Öğrenci kendi derslerini `/dersler/sec` ekranında seçer (`ders_secimleri`); okul planları (`okulMufredatlari.json`) yalnızca ilk öneri.
- Veritabanı değişiklikleri: `supabase/migrations/` + kullanıcının Supabase SQL Editor'da elle çalıştırdığı `supabase/kurulum/NN-*.sql`.
- Yerel test: `service postgresql start`, `node scripts/test/sahte-servisler.mjs` (sahte NVİ/Resend/Anthropic/PayTR), `npx next build && npx next start -p 3100`.

## Kurallar
- Kullanıcıyla **Türkçe** konuş. Kullanıcı teknik değil; kısa, adım adım anlat.
- Marka: lacivert/mavi/şeftali paleti, logo ve Plus Jakarta Sans korunur.
- Sahte öğrenci yorumu, uydurma sayı veya başarı istatistiği **asla** üretme.
- `.env.local` ve gizli anahtarlar commit edilmez; anahtarlar sohbette istenmez.
- Arayüz cilası: `.claude/skills/unslop` (heydamir/unslop, CC BY 4.0). Kullanırken marka paleti (lacivert/mavi/şeftali), logo ve Plus Jakarta Sans **değiştirilmez**; kullanıcı onayı olmadan düzenleme yapılmaz, beğenilmezse geri alınır.
- **Değişmez yazım kuralı (kullanıcı onayladı: "bu yazımı asla unutma, benimse").** Yazılan ve düzeltilen her derste, her notta ve her soru çözümünde uygulanır:
  - Formül ve çözüm asla tek paragrafa sıkıştırılmaz; tahtada, her satırda tek adım olarak yazılır.
  - Her adımın üstünde ne yapıldığını ve nedenini anlatan kısa bir satır bulunur: ```` ```tahta ```` bloğunda `açıklama :: formül`, diğer metinde sondaki `{{neden: … ¦ …}}`. Açıklamasız içerik yayınlanmaz; eksikleri `scripts/neon/neden.mjs` tamamlar.
  - Tahta temaya uyar: aydınlık temada beyaz tahta siyah yazı, karanlık temada siyah tahta beyaz yazı (`--tahta-*`, `globals.css`).
  - Ayrıntı: `icerik/README.md` → "Formül ve çözüm yazımı". Gösterim: `src/lib/formul.ts` + `src/components/Formul.tsx`.
- **Yeni ders standardı (kullanıcı istedi: "artık dersleri böyle yazacaksın, bize daha sorma").** Ders yazımı istenince soru sorulmadan, 14 haftanın tamamı şu ölçüde hazırlanır; iş alt ajanlara bölünebilir. Örnek: `icerik/ortak/biyomekanik-ve-kinezyoloji`.
  - **Önce sınav araştırması (kullanıcı istedi: "yazmadan önce vize ve final çıkmışı buluyorsun … özet geçmiyorsun, dersi tamamen anlatman lazım").** Yazmadan önce dersin vize/final çıkmışları, örnek sınavları ve üniversitelerin haftalık planları aranır; en çok sorulan konular listelenir ve notta en ayrıntılı yeri alır. Çıkmış sorular kopyalanmaz, yalnız konu ağırlığı için kullanılır; bulunamazsa ders planı ve ders kitabı ağırlığı esas alınır ve kullanıcıya söylenir. "Çıkmış soru" etiketi kaynaksız kullanılmaz.
  - **Özet geçilmez.** Her konu tanım, neden/mekanizma, türleri, ölçme ya da hesap, örnek/vaka, sık yapılan hata ve sınav sorusuyla tamamen anlatılır; önemli kavram tek paragrafta bırakılmaz, tablo ya da liste anlatımın yerine geçmez. Bitince her başlık "yalnız bu notla sınava giren öğrenci tam cevap yazabilir mi?" diye denetlenir, eksik kalan yayından önce tamamlanır.
  - **Görsel yalnız işe yarayan derste.** Görselle anlatılan derslerde (anatomi, biyomekanik, histoloji, statik, devre …) haftada en az 5 görsel (```` ```sekil ````, `public/sekil/not/<ders>/`) konur; görsel gerektirmeyen derste süs için eklenmez, not düz bırakılır.
  - Adım adım tahtada çözümlü örnekler, mesleğe özgü vakalar ve 45 soru (21'i klasik).
  - Haftada en az bir etkileşimli uygulama (`src/lib/arac`). Uygulamalar notun içine değil, Uygulamalar menüsüne konur.
  - Yayından önce yazmayan bir ajan bilgileri, hesapları ve görselleri denetler. Emin olunmayan sayı yazılmaz; görsellerin lisansı belirtilir.
- **Sade arayüz (kullanıcı istedi: "her yerden yazı fırlıyor, sadeleştir").** Ekrana açıklama paragrafı, üst başlık etiketi, ipucu ve tekrar eden bilgi eklenmez; bir ekranda tek ana düğme olur, ikincil bilgi `details` içinde kapalı durur. Yasal metinler kısaltılmaz.
- **Canlı ofis (kullanıcı istedi).** Ekip, "e-üni ofisi" adlı özel artifact sayfasında 3B ofiste izlenir. Kullanıcının **her komutu**, iş gerektirmese de, turun ilk işi olarak yazılır ("her verdiğim komutu ofise ekle"). `claude-artifacts` `db_write` ile: komut gelince (`siz` → `mudur`, kullanıcının kendi sözüyle; şifre, anahtar ve kişisel bilgi yazılmaz) ve iş bir odaya verilince `olay/o<ms>` (`t`, `kimden`, `kime`, `metin`), oda çalışmaya başlayınca ve bitince `ekip/<oda>` (`durum`: calisiyor/bosta, `adet`, `is`). Yalnız gerçekten yapılan iş yazılır; tur bitince bütün odalar boşta kalır. Odalar: mudur, arastirmaci, yazar, uygulamaci, denetci, eksik, guvenlik, ogrenci, panel, yasal, altyapi, katalog; ayrıca `siz` ve `site`.
- Canlı Tahta (`src/components/CanliTahta.tsx`): en az üç açıklamalı adımı olan çözümde kendiliğinden çalışır; seçenekler adım açıklamalarından gelir.
- Instagram işleri: `.claude/skills/ig-*` ve `marka/instagram/voice.md`. Videolar: `marka/video` (Remotion).

---

<!-- Kaynak: github.com/multica-ai/andrej-karpathy-skills (MIT) -->
# Kodlama ilkeleri (Karpathy)
Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
