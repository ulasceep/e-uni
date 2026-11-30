# Dış kaynaklı yardımcı rehberler (asistan için)

Bu klasördeki iki rehber Vercel'in açık kaynak deposundan alınmıştır; siteye dahil değildir,
yalnızca kodlama asistanının başvuru kaynağıdır.

- Kaynak: https://github.com/vercel-labs/agent-skills (commit 5a37a6329fbad3666c3207392a6a7c0110e92efb, 2026-11-20)
- Rehberler: `web-design-guidelines` (arayüz/erişilebilirlik), `react-best-practices` (Next.js performansı)
- Lisans: MIT (react-best-practices/SKILL.md başlığında belirtildiği üzere)

## Instagram skill paketi (ig-*)

- Kaynak: https://github.com/Jakeschincariol/instagram-agent-skill (commit d03c56bb598be770c60b201f94237e5d1a4268a6)
- Lisans: MIT (`.claude/instagram-agent/LICENSE`), özgün README ve voice şablonu da aynı klasörde
- 13 skill: /ig-reel, /ig-viral, /ig-caption, /ig-carousel, /ig-story, /ig-profile, /ig-plan, /ig-human,
  /ig-comment, /ig-reply, /ig-dm, /ig-repurpose, /ig-audit
- Python araçları yalnızca standart kütüphane kullanır, ağa bağlanmaz (kurulumdan önce incelendi)
- Tek değişiklik: `~/.claude/instagram/*.md` yolları önce proje içindeki `marka/instagram/` klasörüne bakacak şekilde
  düzenlendi (bulut oturumlarında ev dizini her seferinde silinir). Hesabın ses tonu: `marka/instagram/voice.md`
- Not: kanca puanlayıcı (hookscore.py) ve insanlaştırıcı İngilizce kelime listeleriyle çalışır; Türkçe metinde
  biçim/uzunluk/tipografi kontrolleri doğru, "somutluk/gerilim" puanları yalnızca yol göstericidir

## task-observer ("One Skill to Rule Them All")
- Kaynak: https://github.com/rebelytics/one-skill-to-rule-them-all (commit 48a5ee904be716bdee89d26af64917e663a5f172), lisans CC-BY-4.0
- Oturumlarda yapılan düzeltmeleri gözlem olarak kaydeder ve skill güncellemesi önerir; değişiklikler onaysız uygulanmaz.
- Oturum başlatma kancası (hook) ve CLAUDE.md etkinleştirme bloğu EKLENMEDİ; yalnızca skill olarak duruyor.
