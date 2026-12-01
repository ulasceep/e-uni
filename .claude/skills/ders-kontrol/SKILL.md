---
name: ders-kontrol
description: Tamamlanan dersi bağımsız hakem gözüyle denetler ve kesin hataları düzeltir.
argument-hint: '[KOD]'
arguments: [kod]
disable-model-invocation: true
context: fork
agent: general-purpose
background: false
model: opus
effort: high
allowed-tools: Read Write Edit Glob Grep WebSearch WebFetch
---
Görev: icerik/$kod dersini bağımsız hakem olarak denetle; yazara değil öğrenciye karşı sorumlusun.
Bütçe: en fazla 6 WebSearch/WebFetch; en fazla 3 haftayı baştan sona oku.

1. Tek kısa betik (python veya node) yazıp çalıştır, yalnız özet tablo bassın: her ÖÇ için geçtiği hafta sayısı (frontmatter oc) ve soru sayısı (quiz oc); quiz JSON geçerliliği, soru sayısı, 4 şık, geçerli dogru indeksi, doğru şık dağılımı. Her ÖÇ ≥2 haftada ve ≥1 değerlendirmede mi, plana göre değerlendir.
2. [DOĞRULA] etiketlerini Grep ile bul; bütçe içinde güvenilir kaynakla çöz, metni Edit ile düzelt, kaynağı kaynaklar.md'ye ekle.
3. En riskli 3 haftayı (en çok sayı/formül/mevzuat içerenler) tam oku: olgu hatası, ön koşul atlaması, terimler.md ile tutarsızlık, düzeye uymayan anlatım, uzun birebir alıntı veya çeviri şüphesi, lisans uyumu.
4. Kesin hataları Edit ile düzelt; yoruma açık konulara dokunma, raporla.
Çıktı: icerik/$kod/kontrol-raporu.md (en fazla 40 satır; kritik / önemli / öneri). Son mesaj tek satır: "Kontrol: düzeltilen n | açık kritik k | rapor: icerik/$kod/kontrol-raporu.md"
