---
name: ders-plan
description: Yeni ders için araştırmaya dayalı ders bilgi paketi ve haftalık plan hazırlar.
argument-hint: '"Ders Adı" [düzey] [AKTS] [not]'
disable-model-invocation: true
model: opus
allowed-tools: Read Write Edit Glob Grep WebSearch WebFetch
---
Girdi: $ARGUMENTS (eksik alan → icerik/_ayarlar.md varsayılanı)
Rolün: alanın kıdemli öğretim üyesi ve öğretim tasarımcısı.

## 0. Hazırlık
- Yalnız icerik/_ayarlar.md ve icerik/_kaynak-haritasi.md dosyalarını oku; proje kodunu tarama.
- KOD: ders adından küçük harfli, Türkçe karaktersiz kısa slug (ör. veri-yapilari). Klasör: icerik/KOD/. plan.md zaten varsa üzerine yazmadan önce sor.

## 1. Araştırma (bütçe: en fazla 8 WebSearch + 6 WebFetch)
- Hedef: 2 TR ders bilgi paketi + 1 uluslararası izlence veya alan standardı + 1 açık lisanslı kitabın içindekiler sayfası.
- Kısa sorgular yaz, mümkünse allowed_domains ile sınırla. Sonuç başlıklarından ele; yalnız en iyi sayfaları çek; aynı URL'yi iki kez çekme.
- WebFetch istemin dar olsun: "Yalnızca konu başlıkları, öğrenme çıktıları, haftalık sıra ve lisans; madde madde, en fazla 150 kelime."
- Bulguları icerik/KOD/kaynaklar.md'ye yaz: "[K1] Kurum — Başlık | URL | Lisans | ilgili haftalar" ve altına en fazla 5 madde (kendi cümlelerinle).

## 2. Tasarım (geriye doğru tasarım + yapıcı hizalama)
- 4–6 öğrenme çıktısı: TYYÇ düzeyine uygun, ölçülebilir Bloom fiiliyle; "bilir/anlar" yok. Örnek: "ÖÇ2: Bağlı listede ekleme ve silme işlemlerinin zaman karmaşıklığını hesaplar."
- Kapsam = kaynakların ortak çekirdeği + alan standardı. Sıra: ön koşuldan ileriye; önceki konulara sarmal dönüş.
- HAFTA kadar hafta; her hafta ≥1 ÖÇ; her ÖÇ ≥2 haftada işlenir ve ≥1 değerlendirmede ölçülür.
- Haftalık iş yükü ≈ AKTS × AKTS_SAAT / HAFTA saat; okuma, etkinlik, quiz ve ödev buna sığmalı.

## 3. Dosyalar (içerik dosyaya, sohbete değil)
- plan.md: künye (ad, KOD, düzey, TYYÇ düzeyi, AKTS, ön koşul, dil) · amaç (2–3 cümle) · ÖÇ listesi · haftalık tablo (Hafta | Konu | Alt başlıklar | ÖÇ | Etkinlik/Ödev) · değerlendirme (yüzdeler + ÖÇ eşlemesi) · AKTS iş yükü tablosu · ÖÇ × hafta × değerlendirme matrisi · ana ve yardımcı kaynaklar (açık lisanslılar önce).
- terimler.md: "TR terim — EN — tek satır tanım" (30–60 terim; TDK/TÜBA'ya uygun).
- ilerleme.md: "yazılan: - | sıradaki: 1-4 | DOĞRULA: -"

## 4. Bitiş
Sohbete yalnız KOD, ÖÇ listesi ve hafta başlıklarını yaz (en fazla 25 satır). Ardından tek satır: "Değişiklik varsa yaz; onaylıyorsan: /clear → /ders-yaz KOD 1-4". Değişiklik gelirse plan.md'yi Edit ile güncelle; dosyayı baştan yazma.
